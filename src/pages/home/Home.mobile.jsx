import { Component } from 'react';
import { Link } from 'react-router-dom';
import { media } from '../../assets/media.js';

export default class HomeMobile extends Component {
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
      },
    };
  }

  render() {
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
        <section style={{ padding: '22px 20px 8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img
              src={media.zebroldLogo}
              alt="Zebrold logo"
              style={{ height: '24px', width: '36px', objectFit: 'contain' }}
            />
            <strong style={{ letterSpacing: '0.08em', color: '#F2B8C1' }}>ZEBROLD IHL</strong>
          </div>
          <div
            style={{
              fontSize: '11.5px',
              fontWeight: '700',
              letterSpacing: '0.1em',
              color: '#B9A6AA',
              marginTop: '22px',
            }}
          >
            ZEBROLD IHL PORTAL
          </div>
          <h1 style={{ fontSize: '27px', lineHeight: '1.2', fontWeight: '800', margin: '6px 0 8px', color: '#F5ECEE' }}>
            One platform for our executives, people, HR and future colleagues.
          </h1>
          <div style={{ fontSize: '14px', color: '#CDBBBE', lineHeight: '1.5' }}>
            Four portals connected to one central database and permission engine.
          </div>
        </section>
        <main style={{ padding: '14px 20px 28px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <Link
            to="/employee/login"
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              padding: '16px',
              border: '1px solid #EFE4E6',
              borderRadius: '12px',
              textDecoration: 'none',
              background: '#7B2D36',
              color: '#FFFFFF',
            }}
          >
            <strong style={{ fontSize: '16px' }}>Employees portal</strong>
            <span style={{ fontSize: '13px', lineHeight: '1.5', color: '#F3E3E6' }}>
              Clock in, tasks, team chat, lifestyle coupons and your ID card.
            </span>
            <span style={{ fontSize: '13px', fontWeight: '800', marginTop: '4px', color: '#FFFFFF' }}>Sign in →</span>
          </Link>
          <Link
            to="/manager/login"
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              padding: '16px',
              border: '1px solid #EFE4E6',
              borderRadius: '12px',
              textDecoration: 'none',
              color: '#F5ECEE',
            }}
          >
            <strong style={{ fontSize: '16px' }}>Manager portal</strong>
            <span style={{ fontSize: '13px', lineHeight: '1.5', color: '#CDBBBE' }}>
              Everything in the Employees portal, plus assigning work, attendance approvals, certifications and project
              files.
            </span>
            <span style={{ fontSize: '13px', fontWeight: '800', marginTop: '4px', color: '#F2B8C1' }}>Sign in →</span>
          </Link>
          <Link
            to="/careers/login"
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              padding: '16px',
              border: '1px solid #EFE4E6',
              borderRadius: '12px',
              textDecoration: 'none',
              color: '#F5ECEE',
            }}
          >
            <strong style={{ fontSize: '16px' }}>Careers portal</strong>
            <span style={{ fontSize: '13px', lineHeight: '1.5', color: '#CDBBBE' }}>
              Apply, take the test, accept your offer and get your Employee ID.
            </span>
            <span style={{ fontSize: '13px', fontWeight: '800', marginTop: '4px', color: '#F2B8C1' }}>Sign in →</span>
          </Link>
          <Link
            to="/executive/login"
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              padding: '16px',
              border: '1px solid #EFE4E6',
              borderRadius: '12px',
              textDecoration: 'none',
              color: '#F5ECEE',
            }}
          >
            <strong style={{ fontSize: '16px' }}>Executive portal</strong>
            <span style={{ fontSize: '13px', lineHeight: '1.5', color: '#CDBBBE' }}>
              Company KPIs, departments, approvals and reports. Department Heads see their own scope.
            </span>
            <span style={{ fontSize: '13px', fontWeight: '800', marginTop: '4px', color: '#F2B8C1' }}>Sign in →</span>
          </Link>
          <Link
            to="/hr/login"
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              padding: '16px',
              border: '1px solid #EFE4E6',
              borderRadius: '12px',
              textDecoration: 'none',
              color: '#F5ECEE',
            }}
          >
            <strong style={{ fontSize: '16px' }}>HR portal</strong>
            <span style={{ fontSize: '13px', lineHeight: '1.5', color: '#CDBBBE' }}>
              Jobs and tests, reviews, offers, document checks, attendance and benefits.
            </span>
            <span style={{ fontSize: '13px', fontWeight: '800', marginTop: '4px', color: '#F2B8C1' }}>Sign in →</span>
          </Link>
          <Link
            to="/finance/login"
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              padding: '16px',
              border: '1px solid #EFE4E6',
              borderRadius: '12px',
              textDecoration: 'none',
              color: '#F5ECEE',
            }}
          >
            <strong style={{ fontSize: '16px' }}>Finance portal</strong>
            <span style={{ fontSize: '13px', lineHeight: '1.5', color: '#CDBBBE' }}>
              Payroll, expense claims, division budgets, invoices and vendor payments.
            </span>
            <span style={{ fontSize: '13px', fontWeight: '800', marginTop: '4px', color: '#F2B8C1' }}>Sign in →</span>
          </Link>
          <Link
            to="/it/login"
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              padding: '16px',
              border: '1px solid #EFE4E6',
              borderRadius: '12px',
              textDecoration: 'none',
              color: '#F5ECEE',
            }}
          >
            <strong style={{ fontSize: '16px' }}>{'IT & Systems portal'}</strong>
            <span style={{ fontSize: '13px', lineHeight: '1.5', color: '#CDBBBE' }}>
              Helpdesk, devices, licences, users, permissions and audit logs.
            </span>
            <span style={{ fontSize: '13px', fontWeight: '800', marginTop: '4px', color: '#F2B8C1' }}>Sign in →</span>
          </Link>
          <div
            style={{
              fontSize: '11.5px',
              fontWeight: '700',
              letterSpacing: '0.1em',
              color: '#B9A6AA',
              marginTop: '12px',
            }}
          >
            HOW THE PORTALS CONNECT
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <div
              style={{
                padding: '9px 12px',
                borderRadius: '8px',
                textAlign: 'center',
                fontSize: '12px',
                fontWeight: '800',
                letterSpacing: '0.06em',
                background: '#7B2D36',
                color: '#FFFFFF',
              }}
            >
              GROUP CEO / EXECUTIVES
            </div>
            <div style={{ textAlign: 'center', color: '#9C878B' }}>↓</div>
            <div
              style={{
                padding: '9px 12px',
                borderRadius: '8px',
                textAlign: 'center',
                fontSize: '12px',
                fontWeight: '800',
                letterSpacing: '0.06em',
                border: '1px solid #EFE4E6',
              }}
            >
              HR PORTAL
            </div>
            <div style={{ textAlign: 'center', color: '#9C878B' }}>↓</div>
            <div
              style={{
                padding: '9px 12px',
                borderRadius: '8px',
                textAlign: 'center',
                fontSize: '12px',
                fontWeight: '800',
                letterSpacing: '0.06em',
                border: '1px solid #EFE4E6',
              }}
            >
              CAREERS PORTAL
            </div>
            <div style={{ textAlign: 'center', color: '#9C878B' }}>↓</div>
            <div
              style={{
                padding: '9px 12px',
                borderRadius: '8px',
                textAlign: 'center',
                fontSize: '12px',
                fontWeight: '800',
                letterSpacing: '0.06em',
                border: '1px solid #EFE4E6',
              }}
            >
              EMPLOYEES PORTAL
            </div>
            <div style={{ textAlign: 'center', color: '#9C878B' }}>↓</div>
            <div
              style={{
                padding: '9px 12px',
                borderRadius: '8px',
                textAlign: 'center',
                fontSize: '12px',
                fontWeight: '800',
                letterSpacing: '0.06em',
                background: '#7B2D36',
                color: '#FFFFFF',
              }}
            >
              {'CENTRAL DATABASE & PERMISSION ENGINE'}
            </div>
          </div>
        </main>
      </div>
    );
  }
}
