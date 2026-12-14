import { Component } from 'react';
import { Link } from 'react-router-dom';
import { media } from '../../assets/media.js';

export default class FinanceLoginDesktop extends Component {
  constructor(p) {
    super(p);
    this.state = { fp: false };
  }
  renderVals() {
    return { forgot: () => this.setState({ fp: true }), fpOn: !!this.state.fp };
  }

  render() {
    const v = this.renderVals();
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
          <Link
            to="/"
            style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none', color: '#FFFFFF' }}
          >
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
          </Link>
          <div>
            <div
              style={{
                fontSize: '13px',
                fontWeight: '700',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: '#F3E3E6',
              }}
            >
              Finance
            </div>
            <h1
              style={{
                fontFamily: 'Lato, sans-serif',
                fontWeight: '900',
                fontSize: '46px',
                lineHeight: '1.08',
                margin: '14px 0 0',
              }}
            >
              Pay people and vendors on time, and keep every division within budget.
            </h1>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '32px', fontSize: '16px' }}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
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
                Payroll runs and payslips
              </div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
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
                Expense claims and approvals
              </div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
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
                Division budgets, invoices and vendor payments
              </div>
            </div>
          </div>
          <div style={{ fontSize: '13px', color: '#F3E3E6' }}>
            Finance accounts need two-step sign-in · info@zebrold.de
          </div>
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
          <form style={{ width: '100%', maxWidth: '420px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <h2 style={{ fontFamily: 'Lato, sans-serif', fontSize: '32px', fontWeight: '700', margin: '0' }}>
                Sign in
              </h2>
              <p style={{ margin: '8px 0 0', color: '#B9A6AA', fontSize: '15px' }}>For the Finance team.</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label htmlFor="eid" style={{ fontSize: '14px', fontWeight: '700' }}>
                Work email
              </label>
              <input
                id="eid"
                type="text"
                placeholder="name@zebrold.de"
                style={{
                  height: '48px',
                  border: '1.5px solid rgba(255,255,255,0.12)',
                  borderRadius: '8px',
                  padding: '0 14px',
                  fontSize: '15px',
                  fontFamily: 'inherit',
                }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <label htmlFor="pw" style={{ fontSize: '14px', fontWeight: '700' }}>
                  Password
                </label>
                <button
                  type="button"
                  onClick={v.forgot}
                  style={{
                    fontSize: '14px',
                    fontWeight: '400',
                    border: 'none',
                    background: 'none',
                    padding: '0',
                    color: 'inherit',
                    cursor: 'pointer',
                    textDecoration: 'underline',
                  }}
                >
                  Forgot password?
                </button>
              </div>
              {v.fpOn ? (
                <div
                  style={{
                    margin: '4px 0 8px',
                    padding: '10px 12px',
                    borderRadius: '8px',
                    background: 'rgba(255,255,255,0.065)',
                    borderLeft: '3px solid #C9475A',
                    color: '#F2B8C1',
                    fontSize: '13px',
                    fontWeight: '700',
                  }}
                >
                  A password reset link has been sent to your registered mobile and email.
                </div>
              ) : null}
              <input
                id="pw"
                type="password"
                placeholder="••••••••"
                style={{
                  height: '48px',
                  border: '1.5px solid rgba(255,255,255,0.12)',
                  borderRadius: '8px',
                  padding: '0 14px',
                  fontSize: '15px',
                  fontFamily: 'inherit',
                }}
              />
            </div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: '#CDBBBE' }}>
              <input type="checkbox" style={{ width: '18px', height: '18px', accentColor: '#111111' }} />
              Send a code to my authenticator app
            </label>
            <Link
              to="/finance/dashboard"
              style={{
                height: '50px',
                background: '#7B2D36',
                color: '#FFFFFF',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: '700',
                fontSize: '16px',
                textDecoration: 'none',
              }}
            >
              Sign in
            </Link>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#9C878B', fontSize: '13px' }}>
              <div style={{ flex: '1', height: '1px', background: 'rgba(255,255,255,0.12)' }} />
              or
              <div style={{ flex: '1', height: '1px', background: 'rgba(255,255,255,0.12)' }} />
            </div>
            <Link
              to="/finance/dashboard"
              style={{
                height: '50px',
                border: '1.5px solid rgba(255,255,255,0.12)',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                fontWeight: '700',
                fontSize: '15px',
                textDecoration: 'none',
                color: '#F5ECEE',
              }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <rect x="5" y="11" width="14" height="10" rx="2" />
                <path d="M8 11V7a4 4 0 0 1 8 0v4" />
              </svg>
              Sign in with company SSO
            </Link>
            <p style={{ textAlign: 'center', fontSize: '14px', color: '#B9A6AA', margin: '8px 0 0' }}>
              Not in Finance?{' '}
              <Link to="/" style={{ fontWeight: '700' }}>
                Back to the portal home
              </Link>
            </p>
          </form>
        </section>
      </div>
    );
  }
}
