// Sign-in for the whole portal, on Supabase Auth. Staff sign in at / (work email or Zebrold ID), candidates at
// /careers/login. The role in the person's profile decides which portal opens, and every other portal stays
// closed to it. The database enforces the same rules (see supabase/migrations), so hiding a page here is only the
// visible half of the protection.
import { useSyncExternalStore } from 'react';
import { appUrl, friendlyError, setRemember, supabase, supabaseReady } from './supabase.js';

// Which portals each role may open, and where it lands after signing in.
export const roles = {
  executive: { label: 'Executive', portals: ['executive'], start: '/executive/dashboard' },
  manager: { label: 'Manager', portals: ['manager'], start: '/manager/dashboard' },
  employee: { label: 'Employee', portals: ['employee'], start: '/employee/dashboard' },
  hr: { label: 'HR', portals: ['hr'], start: '/hr/dashboard' },
  finance: { label: 'Finance', portals: ['finance'], start: '/finance/dashboard' },
  it: { label: 'IT and Systems', portals: ['it'], start: '/it/dashboard' },
  candidate: { label: 'Candidate', portals: ['careers'], start: '/careers/status' },
};
export const staffRoles = ['executive', 'manager', 'employee', 'hr', 'finance', 'it'];
export const isStaff = (user) => !!user && user.role !== 'candidate';

// status: 'loading' until Supabase has restored any saved session, then 'ready'.
// user: the signed-in person's profile, or null. recovery: true after opening a password-reset link.
let state = { status: supabaseReady ? 'loading' : 'ready', user: null, recovery: false, notice: null, wrongDoor: null };
const listeners = new Set();
const emit = (patch) => {
  state = { ...state, ...patch };
  listeners.forEach((listener) => listener());
};
const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

const toUser = (p) => ({
  id: p.id,
  email: p.email,
  role: p.role,
  name: p.full_name || p.email,
  title: p.title || '',
  department: p.department || '',
  employeeId: p.employee_id || '',
  managerId: p.manager_id || null,
  phone: p.phone || '',
  candidateProfile: p.candidate_profile || {},
});

// Which sign-in page the sign-in in progress came from: 'staff' (/) or 'candidate' (/careers/login). Someone who
// signs in on the other group's page is signed out again; `wrongDoor` then names the page they need.
let audience = null;
const wrongDoorNotice = {
  careers: 'This sign-in is for Zebrold IHL staff. Candidates sign in on the Careers page.',
  staff: 'This is the Careers sign-in for candidates. Zebrold IHL staff sign in on the staff sign-in page.',
};

let profileChannel = null;
let applied = 0;
let settling = Promise.resolve();
// The latest profile load. A sign-in reaches it twice (directly and through onAuthStateChange); the last one wins.
function applySession(session) {
  settling = loadSession(session);
  return settling;
}
async function loadSession(session) {
  const run = ++applied;
  if (!session) {
    if (profileChannel) supabase.removeChannel(profileChannel);
    profileChannel = null;
    emit({ status: 'ready', user: null });
    return;
  }
  const { data, error } = await supabase.from('profiles').select('*').eq('id', session.user.id).maybeSingle();
  if (run !== applied) return; // a newer sign-in or sign-out won
  if (error || !data) {
    emit({ status: 'ready', user: null, notice: error ? friendlyError(error) : 'Your account has no profile yet. Contact IT.' });
    return;
  }
  if (!data.active) {
    await supabase.auth.signOut();
    emit({ status: 'ready', user: null, notice: 'Your account is switched off. Contact HR or IT.' });
    return;
  }
  if (audience) {
    const door = audience === 'staff' && data.role === 'candidate' ? 'careers' : audience === 'candidate' && data.role !== 'candidate' ? 'staff' : null;
    audience = null;
    if (door) {
      await supabase.auth.signOut({ scope: 'local' });
      emit({ status: 'ready', user: null, notice: wrongDoorNotice[door], wrongDoor: door });
      return;
    }
  }
  emit({ status: 'ready', user: toUser(data), notice: null, wrongDoor: null });
  // Role and title changes (for example a candidate who is hired) take effect straight away.
  if (!profileChannel) {
    profileChannel = supabase
      .channel(`profile-${data.id}`)
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'profiles', filter: `id=eq.${data.id}` }, () =>
        supabase.auth.getSession().then(({ data: d }) => applySession(d.session)),
      )
      .subscribe();
  }
}

if (supabase) {
  supabase.auth.onAuthStateChange((event, session) => {
    if (event === 'PASSWORD_RECOVERY') emit({ recovery: true });
    // Supabase asks not to call it from inside this callback, so load the profile just after.
    setTimeout(() => applySession(session), 0);
  });
}

const getState = () => state;
/** { status, user, recovery, notice }. Re-renders when any of it changes. */
export const useAuth = () => useSyncExternalStore(subscribe, getState);
/** The signed-in person ({ id, email, role, name, title, department, employeeId, … }) or null. */
export const useSession = () => useAuth().user;

export const canOpen = (user, portal) => !!user && !!roles[user.role]?.portals.includes(portal);
export const startPage = (user) => roles[user.role]?.start || '/';

/** A path inside this app to return to after signing in, or null for anything else. */
export const safeReturnPath = (path) =>
  typeof path === 'string' && path.startsWith('/') && !path.startsWith('//') ? path : null;

const normal = (value) => String(value || '').trim().toLowerCase();
const validEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const notConnected = { error: 'The portal is not connected to its database yet. Contact IT.' };

/**
 * Signs in from the staff page (audience 'staff': a work email or a Zebrold ID such as ZB-00012) or the Careers
 * page (audience 'candidate': an email). Resolves to {} once signed in (the sign-in screen then moves on), or to
 * { error, wrongDoor } where wrongDoor ('careers' or 'staff') names the sign-in page this person should use.
 */
export async function signIn(login, password, { remember = false, audience: from = null } = {}) {
  if (!supabase) return notConnected;
  const typed = String(login || '').trim();
  const staffPage = from === 'staff';
  if (!typed || !password) {
    return { error: staffPage ? 'Enter your work email or Zebrold ID, and your password.' : 'Enter your email and your password.' };
  }
  let mail = normal(typed);
  if (!typed.includes('@')) {
    if (!staffPage) return { error: 'Enter your full email address, for example name@gmail.com.' };
    const { data, error } = await supabase.rpc('email_for_employee_id', { login_id: typed, login_password: password });
    if (error) return { error: friendlyError(error) };
    if (!data) return { error: 'That Zebrold ID and password do not match. Check them and try again.' };
    mail = data;
  } else if (!validEmail(mail)) {
    return { error: 'Enter your full email address, for example name@zebrold.de.' };
  }
  setRemember(remember);
  emit({ notice: null, wrongDoor: null });
  const before = applied;
  audience = from;
  const { data, error } = await supabase.auth.signInWithPassword({ email: mail, password });
  if (error) {
    audience = null;
    return { error: friendlyError(error) };
  }
  await new Promise((resolve) => setTimeout(resolve, 0)); // onAuthStateChange starts loading the profile first
  if (applied === before) applySession(data.session);
  for (let run = settling; ; run = settling) {
    await run;
    if (run === settling) break;
  }
  return state.user ? {} : { error: state.notice || 'Signing in did not work. Try again.', wrongDoor: state.wrongDoor };
}

async function createAccount(email, password, metadata, landing) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: metadata, emailRedirectTo: appUrl(landing) },
  });
  if (error) return { error: friendlyError(error) };
  // Supabase answers this way when the email already has an account, so as not to reveal who has one.
  if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
    return { error: 'This email already has an account. Sign in, or use "Forgot password?" to set a new password.' };
  }
  if (data.session) {
    await applySession(data.session);
    return {};
  }
  return { confirm: email };
}

/** Candidate sign-up. Resolves to {} (signed in), { confirm: email } (check your inbox) or { error }. */
export async function registerCandidate({ name, email, mobile, password, agreed, profile }) {
  if (!supabase) return notConnected;
  const mail = normal(email);
  if (!String(name || '').trim()) return { error: 'Enter your full name.' };
  if (!validEmail(mail)) return { error: 'Enter a valid email address.' };
  if (String(mobile || '').replace(/\D/g, '').length < 10) return { error: 'Enter your mobile number: 10 digits, or with your country code.' };
  if (String(password || '').length < 8) return { error: 'Choose a password of at least 8 characters.' };
  if (!agreed) return { error: 'Tick the box to agree before you create your account.' };
  setRemember(false);
  // The confirmation link opens the Careers sign-in.
  return createAccount(mail, password, { full_name: name.trim(), phone: mobile.trim(), candidate_profile: profile }, '/careers/login');
}

/** First sign-in for staff that HR or IT has added: choose a password for the invited email. */
export async function activateStaff({ email, password, confirm }) {
  if (!supabase) return notConnected;
  const mail = normal(email);
  if (!validEmail(mail)) return { error: 'Enter the work email that HR or IT added for you.' };
  if (String(password || '').length < 8) return { error: 'Choose a password of at least 8 characters.' };
  if (password !== confirm) return { error: 'The two passwords are not the same.' };
  setRemember(false);
  return createAccount(mail, password, {}, '/');
}

/** Emails a reset link. careers: true sends candidates back to the Careers pages. */
export async function requestPasswordReset(email, { careers = false } = {}) {
  if (!supabase) return notConnected;
  const mail = normal(email);
  if (!validEmail(mail)) return { error: 'Enter your email address first, then choose "Forgot password?".' };
  const { error } = await supabase.auth.resetPasswordForEmail(mail, {
    redirectTo: appUrl(careers ? '/careers/reset-password' : '/reset-password'),
  });
  if (error) return { error: friendlyError(error) };
  return { sent: mail };
}

export async function setNewPassword(password, confirm) {
  if (!supabase) return notConnected;
  if (String(password || '').length < 8) return { error: 'Choose a password of at least 8 characters.' };
  if (password !== confirm) return { error: 'The two passwords are not the same.' };
  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { error: friendlyError(error) };
  emit({ recovery: false });
  return {};
}

export async function signOut() {
  emit({ user: null, recovery: false });
  if (supabase) await supabase.auth.signOut({ scope: 'local' });
}

export const clearNotice = () => emit({ notice: null, wrongDoor: null });
