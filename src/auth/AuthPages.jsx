// /activate (first sign-in for staff HR or IT added) and /reset-password, /careers/reset-password (ask for a reset
// link, or choose a new password after opening one).
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { activateStaff, requestPasswordReset, setNewPassword, startPage, useAuth } from '../lib/auth.js';
import { linkError } from '../lib/supabase.js';
import { AuthShell, Field, Message, PasswordInput, SubmitButton, TextInput, careersWelcome, newStaffWelcome, usePageTitle } from './AuthShell.jsx';

export function Activate() {
  usePageTitle('Activate your staff account');
  const navigate = useNavigate();
  const [f, setF] = useState({ email: '', password: '', confirm: '' });
  const [message, setMessage] = useState(null);
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => {
    setMessage(null);
    setF({ ...f, [k]: e.target.value });
  };
  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    const result = await activateStaff(f);
    setBusy(false);
    if (result.error) return setMessage({ tone: 'error', text: result.error });
    if (result.confirm) {
      navigate('/', {
        state: {
          tone: 'success',
          info: `Almost done: we sent a confirmation link to ${result.confirm}. Open it, then sign in here. Your portal opens with the role HR or IT gave you.`,
        },
      });
    }
  };
  return (
    <AuthShell welcome={newStaffWelcome} footer={<BackToSignIn />}>
      <form onSubmit={submit} noValidate>
        <h1 className="auth-title">Activate your staff account</h1>
        <p className="auth-sub">For new Zebrold IHL staff. Use the work email HR or IT added for you, and choose your password.</p>
        <Message message={message} />
        <Field id="email" label="Work email" required>
          <TextInput id="email" required type="email" name="email" autoComplete="email" autoCapitalize="none" spellCheck="false" value={f.email} onChange={set('email')} />
        </Field>
        <Field id="new-password" label="Choose a password" required hint="At least 8 characters.">
          <PasswordInput id="new-password" hint required name="new-password" autoComplete="new-password" value={f.password} onChange={set('password')} />
        </Field>
        <Field id="confirm-password" label="Password again" required>
          <PasswordInput id="confirm-password" required name="confirm-password" autoComplete="new-password" value={f.confirm} onChange={set('confirm')} />
        </Field>
        <SubmitButton busy={busy} busyText="Activating…" chevron>
          Activate account
        </SubmitButton>
        <p className="auth-legal">
          Not added yet? Ask HR or IT to add your work email first. Applying for a job?{' '}
          <Link to="/careers/register" className="auth-link">
            Create a candidate account
          </Link>
          .
        </p>
      </form>
    </AuthShell>
  );
}

function BackToSignIn({ careers }) {
  return (
    <Link to={careers ? '/careers/login' : '/'} className="auth-link">
      Back to sign in
    </Link>
  );
}

export function ResetPassword({ careers = false }) {
  const navigate = useNavigate();
  const { state } = useLocation(); // { email } from the sign-in page
  const { user, recovery, status } = useAuth();
  const [initialError] = useState(linkError);
  // Opening the emailed link signs the person in a moment after the page loads.
  const [fromLink] = useState(() => /type=recovery|access_token|[?&]code=/.test(window.location.hash + window.location.search));
  const [email, setEmail] = useState(state?.email || '');
  const [pw, setPw] = useState({ next: '', again: '' });
  const [message, setMessage] = useState(initialError ? { tone: 'error', text: initialError } : null);
  const [busy, setBusy] = useState(false);
  const choosing = recovery || !!user || (fromLink && status === 'loading' && !initialError);
  usePageTitle(choosing ? 'Choose a new password' : 'Forgot your password?');
  const shell = { welcome: careers ? careersWelcome : undefined, tag: careers ? 'Careers' : undefined, home: careers ? '/careers/login' : '/', footer: <BackToSignIn careers={careers} /> };

  const ask = async (e) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    const result = await requestPasswordReset(email, { careers });
    setBusy(false);
    setMessage(
      result.error
        ? { tone: 'error', text: result.error }
        : { tone: 'success', text: `If ${result.sent} has an account, a link to choose a new password is on its way. Check your inbox and spam folder.` },
    );
  };
  const save = async (e) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    const result = await setNewPassword(pw.next, pw.again);
    setBusy(false);
    if (result.error) return setMessage({ tone: 'error', text: result.error });
    navigate(user ? startPage(user) : careers ? '/careers/login' : '/', { replace: true, state: { tone: 'success', info: 'Your new password is set.' } });
  };

  if (choosing) {
    return (
      <AuthShell {...shell}>
        <form onSubmit={save} noValidate>
          <h1 className="auth-title">Choose a new password</h1>
          <p className="auth-sub">{user ? `For ${user.email}.` : 'Opening your link…'}</p>
          <Message message={message} />
          <Field id="new-password" label="New password" required hint="At least 8 characters.">
            <PasswordInput id="new-password" hint required autoComplete="new-password" value={pw.next} onChange={(e) => setPw({ ...pw, next: e.target.value })} />
          </Field>
          <Field id="new-password-again" label="New password again" required>
            <PasswordInput id="new-password-again" required autoComplete="new-password" value={pw.again} onChange={(e) => setPw({ ...pw, again: e.target.value })} />
          </Field>
          <SubmitButton busy={busy} busyText="Saving…" chevron>
            Save new password
          </SubmitButton>
        </form>
      </AuthShell>
    );
  }

  return (
    <AuthShell {...shell}>
      <form onSubmit={ask} noValidate>
        <h1 className="auth-title">Forgot your password?</h1>
        <p className="auth-sub">
          Enter the email you sign in with. We will send you a link to choose a new password.
          {careers ? null : ' Signing in with a Zebrold ID? Use the work email that belongs to it.'}
        </p>
        <Message message={message} />
        <Field id="email" label="Email" required>
          <TextInput id="email" required type="email" autoComplete="email" autoCapitalize="none" spellCheck="false" value={email} onChange={(e) => setEmail(e.target.value)} />
        </Field>
        <SubmitButton busy={busy} busyText="Sending…" chevron>
          Send the link
        </SubmitButton>
      </form>
    </AuthShell>
  );
}
