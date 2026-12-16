import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { clearNotice, signIn, useAuth } from '../lib/auth.js';
import { linkError, supabaseReady } from '../lib/supabase.js';

const doors = {
  careers: { to: '/careers/login', label: 'Go to the Careers sign-in' },
  staff: { to: '/', label: 'Go to the staff sign-in' },
};

/**
 * Form state for a sign-in page. audience: 'staff' (/) or 'candidate' (/careers/login). After a good sign-in the
 * page's route sends the person to their own portal, so this only has to report problems.
 */
export function useSignInForm({ audience, rememberByDefault }) {
  const { notice, wrongDoor } = useAuth();
  const { state } = useLocation(); // { info, tone } after creating an account or setting a new password
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(rememberByDefault);
  const [message, setMessage] = useState(() =>
    !supabaseReady
      ? { tone: 'error', text: 'The portal is not connected to its database yet. Contact IT.' }
      : state?.info
        ? { tone: state.tone || 'info', text: state.info }
        : linkError()
          ? { tone: 'error', text: linkError() }
          : null,
  );
  const [busy, setBusy] = useState(false);

  // A "wrong sign-in page" note from the other page does not belong here.
  useEffect(() => {
    if (wrongDoor) clearNotice();
    // Only when the page opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const edit = (setter) => (value) => {
    setter(value);
    if (message?.tone === 'error') setMessage(null);
    if (notice) clearNotice();
  };

  return {
    login,
    password,
    remember,
    busy,
    message: message || (notice ? { tone: 'error', text: notice, link: doors[wrongDoor] } : null),
    onLogin: edit(setLogin),
    onPassword: edit(setPassword),
    onRemember: setRemember,
    // The reset page fills in the email if one was typed here.
    resetState: login.includes('@') ? { email: login.trim() } : null,
    submit: async (event) => {
      event.preventDefault();
      if (busy) return;
      setBusy(true);
      setMessage(null);
      const result = await signIn(login, password, { remember, audience });
      if (result.error) {
        setMessage({ tone: 'error', text: result.error, link: doors[result.wrongDoor] });
        setBusy(false);
      }
    },
  };
}
