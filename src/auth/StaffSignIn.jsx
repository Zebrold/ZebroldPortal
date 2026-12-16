// The staff sign-in at /: executives, managers, employees, HR, finance and IT. Candidates use /careers/login.
import { Link } from 'react-router-dom';
import { AuthShell, Checkbox, Field, Message, OutLink, PRIVACY_URL, PasswordInput, SubmitButton, TextInput, usePageTitle } from './AuthShell.jsx';
import { useSignInForm } from './useSignInForm.js';

export default function StaffSignIn() {
  usePageTitle('Sign in');
  const f = useSignInForm({ audience: 'staff', rememberByDefault: true });
  return (
    <AuthShell
      footer={
        <>
          <Link to="/activate" className="auth-link">
            New staff? Activate your account
          </Link>
          <Link to="/careers/login" className="auth-link">
            Careers sign-in
          </Link>
        </>
      }
    >
      <form onSubmit={f.submit} noValidate>
        <h1 className="auth-title">Sign in to Zebrold IHL</h1>
        <Message message={f.message} />
        <Field id="login" label="Work Email or Zebrold ID" required>
          <TextInput
            id="login"
            name="email"
            type="text"
            inputMode="email"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck="false"
            required
            value={f.login}
            onChange={(e) => f.onLogin(e.target.value)}
          />
        </Field>
        <Field
          id="password"
          label="Password"
          required
          aside={
            <Link to="/reset-password" state={f.resetState} className="auth-link">
              Forgot password?
            </Link>
          }
        >
          <PasswordInput
            id="password"
            name="password"
            autoComplete="current-password"
            required
            value={f.password}
            onChange={(e) => f.onPassword(e.target.value)}
          />
        </Field>
        <Checkbox checked={f.remember} onChange={f.onRemember}>
          Keep me signed in on this trusted workstation
        </Checkbox>
        <SubmitButton busy={f.busy} busyText="Signing in…" chevron>
          Sign in
        </SubmitButton>
        <p className="auth-legal">
          By signing in, you agree to Zebrold IHL&apos;s{' '}
          <Link to="/legal/terms" className="auth-link">
            Enterprise Terms of Service
          </Link>
          , <OutLink href={PRIVACY_URL}>Privacy Statement</OutLink>, and{' '}
          <Link to="/legal/security" className="auth-link">
            Security Governance
          </Link>
          .
        </p>
      </form>
    </AuthShell>
  );
}
