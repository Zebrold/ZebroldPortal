import { Link } from 'react-router-dom';
import { media } from '../../assets/media.js';
import { messageStyle, useSignInForm } from './useSignInForm.js';

const field = {
  height: '48px',
  border: '1.5px solid rgba(255,255,255,0.12)',
  borderRadius: '10px',
  padding: '0 14px',
  font: '15px Lato, sans-serif',
  background: 'rgba(255,255,255,0.065)',
  color: '#F5ECEE',
  boxSizing: 'border-box',
  width: '100%',
};

const point = { display: 'flex', gap: '8px', fontSize: '13.5px', color: '#F3E3E6', padding: '3px 0' };
const tick = <span style={{ color: '#FFFFFF', fontWeight: '800' }}>✓</span>;

export default function SignInMobile() {
  const f = useSignInForm();
  return (
    <div
      style={{
        width: '100%',
        minHeight: '100dvh',
        overflowX: 'clip',
        display: 'flex',
        flexDirection: 'column',
        background: 'radial-gradient(760px 560px at 50% 0%, #3A1219 0%, #1A0A0D 70%, #130709 100%)',
        fontFamily: 'Lato, system-ui, sans-serif',
        color: '#F5ECEE',
      }}
    >
      <section style={{ background: '#7B2D36', color: '#FFFFFF', padding: '22px 20px 26px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '9px',
              background: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <img
              src={media.zebroldLogo}
              alt="Zebrold logo"
              style={{ height: '20px', width: '30px', objectFit: 'contain' }}
            />
          </span>
          <strong style={{ letterSpacing: '0.08em' }}>ZEBROLD IHL</strong>
        </div>
        <div
          style={{ fontSize: '11.5px', fontWeight: '700', letterSpacing: '0.1em', color: '#F3E3E6', marginTop: '26px' }}
        >
          ZEBROLD IHL PORTAL
        </div>
        <h1 style={{ fontSize: '26px', lineHeight: '1.2', fontWeight: '800', margin: '6px 0 14px', color: '#FFFFFF' }}>
          One sign-in for every role.
        </h1>
        <div style={point}>{tick}Your role opens your own portal</div>
        <div style={point}>{tick}Executive, Manager, Employee, HR, Finance and IT</div>
        <div style={point}>{tick}Candidates track applications and offers</div>
      </section>
      <main style={{ padding: '24px 20px' }}>
        <form onSubmit={f.submit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <h2 style={{ fontSize: '22px', fontWeight: '800', margin: '0', color: '#F5ECEE' }}>Sign in</h2>
            <p style={{ margin: '6px 0 0', color: '#B9A6AA', fontSize: '13.5px', lineHeight: '1.5' }}>
              Use your work email. Candidates use the email they registered with.
            </p>
          </div>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px', fontWeight: '700' }}>
            Email
            <input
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
          </label>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <label htmlFor="m-password" style={{ fontSize: '13px', fontWeight: '700' }}>
                Password
              </label>
              <button
                type="button"
                onClick={f.forgot}
                style={{
                  border: 'none',
                  background: 'none',
                  padding: '0',
                  color: '#F2B8C1',
                  cursor: 'pointer',
                  font: '700 13px Lato, sans-serif',
                }}
              >
                Forgot?
              </button>
            </div>
            <input
              id="m-password"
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
          <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13.5px', color: '#CDBBBE' }}>
            <input
              type="checkbox"
              checked={f.remember}
              onChange={f.onRemember}
              style={{ width: '18px', height: '18px', margin: '0', accentColor: '#7B2D36' }}
            />
            Keep me signed in on this device
          </label>
          <button
            type="submit"
            disabled={f.busy}
            style={{
              height: '50px',
              border: 'none',
              borderRadius: '10px',
              background: '#7B2D36',
              color: '#FFFFFF',
              font: '800 15px Lato, sans-serif',
              cursor: f.busy ? 'wait' : 'pointer',
              opacity: f.busy ? '0.7' : '1',
              width: '100%',
            }}
          >
            {f.busy ? 'Signing in…' : 'Sign in'}
          </button>
          <p style={{ textAlign: 'center', fontSize: '13.5px', color: '#B9A6AA', margin: '6px 0 0' }}>
            Applying for a job?{' '}
            <Link to="/register" style={{ fontWeight: '700' }}>
              Create a candidate account
            </Link>
          </p>
          <p style={{ textAlign: "center", fontSize: "13.5px", color: "#B9A6AA", margin: "0" }}>
            First day at Zebrold IHL?{" "}
            <Link to="/activate" style={{ fontWeight: "700" }}>
              Activate your staff account
            </Link>
          </p>
          <p style={{ textAlign: 'center', fontSize: '12.5px', color: '#9C878B', margin: '0' }}>
            Trouble signing in? Contact HR at info@zebrold.de
          </p>
        </form>
      </main>
    </div>
  );
}
