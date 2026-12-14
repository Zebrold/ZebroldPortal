import { Component } from 'react';
import { Link } from 'react-router-dom';
import { media } from '../../assets/media.js';

export default class EmployeeLoginMobile extends Component {
  constructor(p) {
    super(p);
    this.state = { email: '', pw: '', err: '' };
  }
  renderVals() {
    const s = this.state;
    const v = (e) => (e && e.target ? e.target.value : '');
    return {
      onActivity: () => {},
      presenceDotM: '',
      email: s.email,
      pw: s.pw,
      onEmail: (e) => this.setState({ email: v(e), err: '' }),
      onPw: (e) => this.setState({ pw: v(e), err: '' }),
      err: s.err,
      errOn: !!s.err,
      go: () => {
        if (!s.email || !s.pw) return this.setState({ err: 'Enter your email or ID and password.' });
        this.props.navigate('/employee/dashboard');
      },
    };
  }

  render() {
    const v = this.renderVals();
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
            style={{
              fontSize: '11.5px',
              fontWeight: '700',
              letterSpacing: '0.1em',
              color: '#F3E3E6',
              marginTop: '26px',
            }}
          >
            EMPLOYEES PORTAL
          </div>
          <h1
            style={{ fontSize: '26px', lineHeight: '1.2', fontWeight: '800', margin: '6px 0 14px', color: '#FFFFFF' }}
          >
            Your day, your team and your benefits.
          </h1>
          <div style={{ display: 'flex', gap: '8px', fontSize: '13.5px', color: '#F3E3E6', padding: '3px 0' }}>
            <span style={{ color: '#FFFFFF', fontWeight: '800' }}>✓</span>Clock in and out, attendance history
          </div>
          <div style={{ display: 'flex', gap: '8px', fontSize: '13.5px', color: '#F3E3E6', padding: '3px 0' }}>
            <span style={{ color: '#FFFFFF', fontWeight: '800' }}>✓</span>Projects, tasks and team chat
          </div>
          <div style={{ display: 'flex', gap: '8px', fontSize: '13.5px', color: '#F3E3E6', padding: '3px 0' }}>
            <span style={{ color: '#FFFFFF', fontWeight: '800' }}>✓</span>Lifestyle coupons and your digital ID card
          </div>
        </section>
        <main style={{ padding: '24px 20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <h2 style={{ fontSize: '22px', fontWeight: '800', margin: '0', color: '#F5ECEE' }}>Employee sign in</h2>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px', fontWeight: '700' }}>
            Employee ID or work email
            <input
              value={v.email ?? ''}
              onInput={v.onEmail}
              placeholder="name@zebrold.de"
              style={{
                height: '48px',
                border: '1.5px solid rgba(255,255,255,0.12)',
                borderRadius: '10px',
                padding: '0 14px',
                font: '15px Inter, sans-serif',
                background: 'rgba(255,255,255,0.065)',
                color: '#F5ECEE',
                boxSizing: 'border-box',
                width: '100%',
              }}
            />
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px', fontWeight: '700' }}>
            Password
            <input
              type="password"
              value={v.pw ?? ''}
              onInput={v.onPw}
              style={{
                height: '48px',
                border: '1.5px solid rgba(255,255,255,0.12)',
                borderRadius: '10px',
                padding: '0 14px',
                font: '15px Inter, sans-serif',
                background: 'rgba(255,255,255,0.065)',
                color: '#F5ECEE',
                boxSizing: 'border-box',
                width: '100%',
              }}
            />
          </label>
          {v.errOn ? (
            <div
              style={{
                padding: '10px 12px',
                borderRadius: '8px',
                background: 'rgba(201,71,90,0.18)',
                color: '#F38B99',
                fontSize: '13px',
                fontWeight: '700',
              }}
            >
              {v.err}
            </div>
          ) : null}
          <button
            type="button"
            onClick={v.go}
            style={{
              height: '50px',
              border: 'none',
              borderRadius: '10px',
              background: '#7B2D36',
              color: '#FFFFFF',
              font: '800 15px Lato, sans-serif',
              cursor: 'pointer',
              width: '100%',
            }}
          >
            Sign in
          </button>
          <Link
            to="/employee/dashboard"
            style={{ textAlign: 'center', fontSize: '13.5px', fontWeight: '700', color: '#F2B8C1' }}
          >
            Continue to the demo →
          </Link>
          <Link to="/" style={{ textAlign: 'center', fontSize: '13px', color: '#B9A6AA', marginTop: '10px' }}>
            Choose another portal
          </Link>
        </main>
      </div>
    );
  }
}
