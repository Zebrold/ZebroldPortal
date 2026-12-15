// The two small sign-in helpers: /activate (first sign-in for staff HR or IT added) and /reset-password
// (ask for a reset link, or choose a new password after opening one).
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { media } from '../assets/media.js';
import { Button, Field, Input, Message, colors } from '../components/live/ui.jsx';
import { activateStaff, requestPasswordReset, setNewPassword, startPage, useAuth } from '../lib/auth.js';
import { linkError } from '../lib/supabase.js';

function AuthCard({ title, sub, children }) {
  useEffect(() => {
    document.title = `${title} · Zebrold IHL`;
  }, [title]);
  return (
    <div
      className="page-live"
      style={{
        minHeight: '100dvh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px 16px',
        boxSizing: 'border-box',
        background: 'radial-gradient(1200px 700px at 50% 0%, #3A1219 0%, #1A0A0D 70%, #130709 100%)',
        fontFamily: 'Lato, system-ui, sans-serif',
        color: colors.text,
      }}
    >
      <main
        style={{
          width: 'min(440px, 100%)',
          background: 'rgba(255,255,255,0.035)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '18px',
          padding: '28px 24px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
        }}
      >
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: '#FFFFFF' }}>
          <span style={{ width: '36px', height: '36px', borderRadius: '9px', background: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <img src={media.zebroldLogo} alt="Zebrold logo" style={{ height: '20px', width: '30px', objectFit: 'contain' }} />
          </span>
          <strong style={{ letterSpacing: '0.08em' }}>ZEBROLD IHL</strong>
        </Link>
        <div>
          <h1 style={{ margin: '0', fontSize: '24px', fontWeight: '900' }}>{title}</h1>
          {sub ? <p style={{ margin: '6px 0 0', fontSize: '14px', color: colors.muted, lineHeight: '1.5' }}>{sub}</p> : null}
        </div>
        {children}
        <Link to="/" style={{ fontSize: '14px', fontWeight: '700', color: colors.pink, alignSelf: 'center' }}>
          Back to sign in
        </Link>
      </main>
    </div>
  );
}

const form = { display: 'flex', flexDirection: 'column', gap: '14px' };

export function Activate() {
  const navigate = useNavigate();
  const [f, setF] = useState({ email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => {
    setError('');
    setF({ ...f, [k]: e.target.value });
  };
  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    const result = await activateStaff(f);
    setBusy(false);
    if (result.error) return setError(result.error);
    if (result.confirm) {
      navigate('/', {
        state: {
          info: `Almost done: we sent a confirmation link to ${result.confirm}. Open it, then sign in here. Your portal opens with the role HR or IT gave you.`,
        },
      });
    }
  };
  return (
    <AuthCard title="Activate your staff account" sub="For new Zebrold staff. Use the work email HR or IT added for you, and choose your password.">
      <form onSubmit={submit} style={form} noValidate>
        <Field label="Work email">
          <Input type="email" name="email" autoComplete="email" value={f.email} onChange={set('email')} placeholder="name@zebrold.in" />
        </Field>
        <Field label="Choose a password" hint="At least 8 characters.">
          <Input type="password" name="new-password" autoComplete="new-password" value={f.password} onChange={set('password')} />
        </Field>
        <Field label="Password again">
          <Input type="password" name="confirm-password" autoComplete="new-password" value={f.confirm} onChange={set('confirm')} />
        </Field>
        <Message>{error}</Message>
        <Button type="submit" busy={busy} style={{ height: '46px' }}>
          Activate account
        </Button>
        <div style={{ fontSize: '13px', color: colors.faint, lineHeight: '1.5' }}>
          Not added yet? Ask HR or IT to add your email first. Applying for a job? <Link to="/register" style={{ color: colors.pink, fontWeight: '700' }}>Create a candidate account</Link>.
        </div>
      </form>
    </AuthCard>
  );
}

export function ResetPassword() {
  const navigate = useNavigate();
  const { user, recovery, status } = useAuth();
  const [initialError] = useState(linkError);
  // Opening the emailed link signs the person in a moment after the page loads.
  const [fromLink] = useState(() => /type=recovery|access_token|[?&]code=/.test(window.location.hash + window.location.search));
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState({ next: '', again: '' });
  const [message, setMessage] = useState(initialError ? { tone: 'error', text: initialError } : null);
  const [busy, setBusy] = useState(false);
  const choosing = recovery || !!user || (fromLink && status === 'loading' && !initialError);

  const ask = async (e) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    const result = await requestPasswordReset(email);
    setBusy(false);
    setMessage(
      result.error
        ? { tone: 'error', text: result.error }
        : { tone: 'info', text: `If ${result.sent} has an account, a link to choose a new password is on its way. Check your inbox and spam folder.` },
    );
  };
  const save = async (e) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    const result = await setNewPassword(pw.next, pw.again);
    setBusy(false);
    if (result.error) return setMessage({ tone: 'error', text: result.error });
    navigate(user ? startPage(user) : '/', { replace: true, state: { info: 'Your new password is set.' } });
  };

  if (choosing) {
    return (
      <AuthCard title="Choose a new password" sub={user ? `For ${user.email}.` : 'Opening your link…'}>
        <form onSubmit={save} style={form} noValidate>
          <Field label="New password" hint="At least 8 characters.">
            <Input type="password" autoComplete="new-password" value={pw.next} onChange={(e) => setPw({ ...pw, next: e.target.value })} />
          </Field>
          <Field label="New password again">
            <Input type="password" autoComplete="new-password" value={pw.again} onChange={(e) => setPw({ ...pw, again: e.target.value })} />
          </Field>
          {message ? <Message tone={message.tone}>{message.text}</Message> : null}
          <Button type="submit" busy={busy} style={{ height: '46px' }}>
            Save new password
          </Button>
        </form>
      </AuthCard>
    );
  }

  return (
    <AuthCard title="Forgot your password?" sub="Enter the email you sign in with. We will send you a link to choose a new password.">
      <form onSubmit={ask} style={form} noValidate>
        <Field label="Email">
          <Input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </Field>
        {message ? <Message tone={message.tone}>{message.text}</Message> : null}
        <Button type="submit" busy={busy} style={{ height: '46px' }}>
          Send the link
        </Button>
      </form>
    </AuthCard>
  );
}
