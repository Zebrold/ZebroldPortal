import { Link } from 'react-router-dom';
import { media } from '../../assets/media.js';
import { messageStyle, useSignInForm } from './useSignInForm.js';

const tick = (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#fff"
    strokeWidth="2"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

const field = {
  height: '48px',
  border: '1.5px solid rgba(255,255,255,0.12)',
  borderRadius: '8px',
  padding: '0 14px',
  fontSize: '15px',
  fontFamily: 'inherit',
};

export default function SignInDesktop() {
  const f = useSignInForm();
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexWrap: 'wrap',
        fontFamily: 'Lato, system-ui, sans-serif',
        color: '#F5ECEE',
        background: 'radial-gradient(1500px 760px at 55% 0%, #3A1219 0%, #1A0A0D 70%, #130709 100%)',
      }}
    >
      <section
        style={{
          flex: '1 1 520px',
          background: '#7B2D36',
          color: '#FFFFFF',
          padding: '48px 56px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '48px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ background: '#FFFFFF', borderRadius: '10px', padding: '6px 8px', display: 'flex' }}>
            <img
              src={media.zebroldLogo}
              alt="Zebrold logo"
              style={{ height: '32px', width: '54px', objectFit: 'contain' }}
            />
          </span>
          <span
            style={{ fontFamily: 'Lato, sans-serif', fontWeight: '900', fontSize: '20px', letterSpacing: '0.06em' }}
          >
            ZEBROLD IHL
          </span>
        </div>
        <div>
          <h1
            style={{
              fontFamily: 'Lato, sans-serif',
              fontWeight: '900',
              fontSize: '46px',
              lineHeight: '1.08',
              margin: '14px 0 0',
            }}
          >
            One sign-in for everyone at Zebrold IHL.
          </h1>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '32px', fontSize: '16px' }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              {tick}
              Your role opens your own portal
            </div>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              {tick}
              Executive, Manager, Employee, HR, Finance and IT
            </div>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              {tick}
              Candidates track applications, tests and offers
            </div>
          </div>
        </div>
        <div style={{ fontSize: '13px', color: '#F3E3E6' }}>Trouble signing in? Contact HR at info@zebrold.de</div>
      </section>
      <section
        style={{
          flex: '1 1 520px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '48px 32px',
          boxSizing: 'border-box',
        }}
      >
        <form
          onSubmit={f.submit}
          noValidate
          style={{ width: '100%', maxWidth: '420px', display: 'flex', flexDirection: 'column', gap: '20px' }}
        >
          <div>
            <h2 style={{ fontFamily: 'Lato, sans-serif', fontSize: '32px', fontWeight: '700', margin: '0' }}>
              Sign in
            </h2>
            <p style={{ margin: '8px 0 0', color: '#B9A6AA', fontSize: '15px', lineHeight: '1.5' }}>
              Use your work email. Candidates use the email they registered with.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label htmlFor="login" style={{ fontSize: '14px', fontWeight: '700' }}>
              Email
            </label>
            <input
              id="login"
              name="email"
              type="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck="false"
              placeholder="name@zebrold.in"
              value={f.login}
              onChange={f.onLogin}
              style={field}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <label htmlFor="password" style={{ fontSize: '14px', fontWeight: '700' }}>
                Password
              </label>
              <button
                type="button"
                onClick={f.forgot}
                style={{
                  fontSize: '14px',
                  fontWeight: '400',
                  border: 'none',
                  background: 'none',
                  padding: '0',
                  color: 'inherit',
                  cursor: 'pointer',
                  textDecoration: 'underline',
                  fontFamily: 'inherit',
                }}
              >
                Forgot password?
              </button>
            </div>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={f.password}
              onChange={f.onPassword}
              style={field}
            />
          </div>
          {f.message ? (
            <div role={f.message.tone === 'error' ? 'alert' : 'status'} style={messageStyle(f.message.tone)}>
              {f.message.text}
            </div>
          ) : null}
          <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: '#CDBBBE' }}>
            <input
              type="checkbox"
              checked={f.remember}
              onChange={f.onRemember}
              style={{ width: '18px', height: '18px', accentColor: '#7B2D36' }}
            />
            Keep me signed in on this device
          </label>
          <button
            type="submit"
            disabled={f.busy}
            style={{
              height: '50px',
              background: '#7B2D36',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '8px',
              fontFamily: 'inherit',
              fontWeight: '700',
              fontSize: '16px',
              cursor: f.busy ? 'wait' : 'pointer',
              opacity: f.busy ? '0.7' : '1',
            }}
          >
            {f.busy ? 'Signing in…' : 'Sign in'}
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#9C878B', fontSize: '13px' }}>
            <div style={{ flex: '1', height: '1px', background: 'rgba(255,255,255,0.12)' }} />
            Applying for a job?
            <div style={{ flex: '1', height: '1px', background: 'rgba(255,255,255,0.12)' }} />
          </div>
          <Link
            to="/register"
            style={{
              height: '50px',
              border: '1.5px solid rgba(255,255,255,0.12)',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: '700',
              fontSize: '15px',
              textDecoration: 'none',
              color: '#F5ECEE',
            }}
          >
            Create a candidate account
          </Link>
          <p style={{ textAlign: "center", fontSize: "14px", color: "#B9A6AA", margin: "0" }}>
            First day at Zebrold IHL?{" "}
            <Link to="/activate" style={{ fontWeight: "700" }}>
              Activate your staff account
            </Link>
          </p>
        </form>
      </section>
    </div>
  );
}
