import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

/** False until .env.local (or the Vercel project settings) has the Supabase URL and anon key. */
export const supabaseReady = Boolean(url && key);

// "Keep me signed in on this device" keeps the session in localStorage. Without it the session lives in
// sessionStorage and ends when the tab closes.
const REMEMBER = 'zebrold.remember';
const safe = (fn, fallback = null) => {
  try {
    return fn();
  } catch {
    return fallback; // storage blocked by the browser
  }
};
const remembered = () => safe(() => window.localStorage.getItem(REMEMBER) === '1', false);
const storage = {
  getItem: (k) => safe(() => window.sessionStorage.getItem(k) ?? window.localStorage.getItem(k)),
  setItem: (k, value) =>
    safe(() => {
      const [keep, drop] = remembered()
        ? [window.localStorage, window.sessionStorage]
        : [window.sessionStorage, window.localStorage];
      drop.removeItem(k);
      keep.setItem(k, value);
    }),
  removeItem: (k) =>
    safe(() => {
      window.sessionStorage.removeItem(k);
      window.localStorage.removeItem(k);
    }),
};
export const setRemember = (on) =>
  safe(() => (on ? window.localStorage.setItem(REMEMBER, '1') : window.localStorage.removeItem(REMEMBER)));

export const supabase = supabaseReady
  ? createClient(url, key, {
      auth: { storage, persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
    })
  : null;

/** Full address of a page in this app, for links in emails. */
export const appUrl = (path = '') => `${window.location.origin}${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

/** Supabase errors in plain words. */
export function friendlyError(error) {
  const text = String(error?.message || error || 'Something went wrong. Try again.');
  if (/invalid login credentials/i.test(text)) return 'That email and password do not match. Check them and try again.';
  if (/email not confirmed/i.test(text)) return 'Confirm your email first: open the link we sent to your inbox.';
  if (/Zebrold ID/.test(text)) return text.replace(/^.*?exception:\s*/i, ''); // the ID sign-in's own wording
  if (/rate limit|too many/i.test(text)) return 'Too many attempts. Wait a minute and try again.';
  if (/password should be at least|weak password/i.test(text)) return 'Choose a longer password: at least 8 characters.';
  if (/failed to fetch|networkerror|load failed/i.test(text)) return 'No connection to the server. Check your internet and try again.';
  if (/jwt expired/i.test(text)) return 'Your session ran out. Sign in again.';
  if (/row-level security|permission denied/i.test(text)) return 'You do not have permission to do that. Refresh the page; if it still fails, ask IT.';
  if (/duplicate key/i.test(text)) return 'That already exists.';
  if (/payload too large|exceeded the maximum allowed size/i.test(text)) return 'That file is too large. The limit is 10 MB.';
  return text.replace(/^.*?exception:\s*/i, '');
}

/** Supabase puts problems with an emailed link (for example an expired one) in the address after #. */
export function linkError() {
  const hash = new URLSearchParams(window.location.hash.replace(/^#/, ''));
  const query = new URLSearchParams(window.location.search);
  const text = hash.get('error_description') || query.get('error_description');
  if (!text) return '';
  return /expired|invalid/i.test(text) ? 'That link has expired or was already used. Ask for a new one.' : text.replace(/\+/g, ' ');
}
