// Sign-in for the whole portal, on Supabase Auth. One sign-in page for everyone; the role in the person's
// profile decides which portal opens, and every other portal stays closed to it. The database enforces the
// same rules (see supabase/migrations), so hiding a page here is only the visible half of the protection.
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
let state = { status: supabaseReady ? 'loading' : 'ready', user: null, recovery: false, notice: null };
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

let profileChannel = null;
let applied = 0;
async function applySession(session) {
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
  emit({ status: 'ready', user: toUser(data), notice: null });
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

/** Resolves to {} once signed in (the sign-in screen then moves on), or to { error }. */
export async function signIn(email, password, { remember = false } = {}) {
  if (!supabase) return notConnected;
  const mail = normal(email);
  if (!mail || !password) return { error: 'Enter your email and your password.' };
  if (!validEmail(mail)) return { error: 'Enter your full email address, for example name@zebrold.in.' };
  setRemember(remember);
  const { data, error } = await supabase.auth.signInWithPassword({ email: mail, password });
  if (error) return { error: friendlyError(error) };
  await applySession(data.session);
  return state.user ? {} : { error: state.notice || 'Signing in did not work. Try again.' };
}

async function createAccount(email, password, metadata) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: metadata, emailRedirectTo: appUrl('/') },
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
  if (String(mobile || '').replace(/\D/g, '').length < 10) return { error: 'Enter your 10-digit mobile number.' };
  if (String(password || '').length < 8) return { error: 'Choose a password of at least 8 characters.' };
  if (!agreed) return { error: 'Tick the box to agree before you create your account.' };
  setRemember(false);
  return createAccount(mail, password, { full_name: name.trim(), phone: mobile.trim(), candidate_profile: profile });
}

/** First sign-in for staff that HR or IT has added: choose a password for the invited email. */
export async function activateStaff({ email, password, confirm }) {
  if (!supabase) return notConnected;
  const mail = normal(email);
  if (!validEmail(mail)) return { error: 'Enter the work email that HR or IT added for you.' };
  if (String(password || '').length < 8) return { error: 'Choose a password of at least 8 characters.' };
  if (password !== confirm) return { error: 'The two passwords are not the same.' };
  setRemember(false);
  return createAccount(mail, password, {});
}

export async function requestPasswordReset(email) {
  if (!supabase) return notConnected;
  const mail = normal(email);
  if (!validEmail(mail)) return { error: 'Enter your email address first, then choose "Forgot password?".' };
  const { error } = await supabase.auth.resetPasswordForEmail(mail, { redirectTo: appUrl('/reset-password') });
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

export const clearNotice = () => emit({ notice: null });
