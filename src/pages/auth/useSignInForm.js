import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { clearNotice, requestPasswordReset, signIn, useAuth } from '../../lib/auth.js';
import { linkError, supabaseReady } from '../../lib/supabase.js';

// Form state shared by the desktop and phone sign-in layouts. After a good sign-in the sign-in screen
// sends the person to their own portal, so this only has to report problems.
export function useSignInForm() {
  const { notice } = useAuth();
  const { state } = useLocation(); // { info } after creating an account or setting a new password
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [message, setMessage] = useState(
    !supabaseReady
      ? { tone: 'error', text: 'The portal is not connected to its database yet. Contact IT.' }
      : state?.info
        ? { tone: 'info', text: state.info }
        : linkError()
          ? { tone: 'error', text: linkError() }
          : null,
  );
  const [busy, setBusy] = useState(false);

  const edit = (setter) => (event) => {
    setter(event.target.value);
    if (message?.tone === 'error') setMessage(null);
    if (notice) clearNotice();
  };

  return {
    login,
    password,
    remember,
    message: message || (notice ? { tone: 'error', text: notice } : null),
    busy,
    onLogin: edit(setLogin),
    onPassword: edit(setPassword),
    onRemember: (event) => setRemember(event.target.checked),
    forgot: async () => {
      if (busy) return;
      setBusy(true);
      const result = await requestPasswordReset(login);
      setBusy(false);
      setMessage(
        result.error
          ? { tone: 'error', text: result.error }
          : {
              tone: 'info',
              text: `If ${result.sent} has an account, a link to choose a new password is on its way. Check your inbox and spam folder.`,
            },
      );
    },
    submit: async (event) => {
      event.preventDefault();
      if (busy) return;
      setBusy(true);
      const result = await signIn(login, password, { remember });
      if (result.error) {
        setMessage({ tone: 'error', text: result.error });
        setBusy(false);
      }
    },
  };
}

export const messageStyle = (tone) =>
  tone === 'error'
    ? {
        padding: '10px 12px',
        borderRadius: '8px',
        background: 'rgba(201,71,90,0.18)',
        color: '#F38B99',
        fontSize: '13px',
        fontWeight: '700',
        lineHeight: '1.45',
      }
    : {
        padding: '10px 12px',
        borderRadius: '8px',
        background: 'rgba(255,255,255,0.065)',
        borderLeft: '3px solid #C9475A',
        color: '#F2B8C1',
        fontSize: '13px',
        fontWeight: '700',
        lineHeight: '1.45',
      };
