import { Component } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import { media } from '../../assets/media.js';
import { TabBar } from '../../components/shell/HR.jsx';

export default class HRMoreMobile extends Component {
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
        <header style={{ background: 'transparent', color: '#FFFFFF', padding: '14px 16px 16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Link
              to="/hr/menu"
              style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: '#FFFFFF' }}
            >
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
              <span style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontWeight: '800', fontSize: '18px' }}>Zebrold IHL</span>
              </span>
            </Link>
            <span
              style={{
                position: 'relative',
                width: '36px',
                height: '36px',
                borderRadius: '9px',
                background: 'rgba(255,255,255,0.065)',
                color: '#F2B8C1',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: '800',
                fontSize: '12px',
              }}
            >
              LV
            </span>
          </div>
          <div style={{ marginTop: '14px' }}>
            <h1
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '21px',
                fontWeight: '800',
                margin: '0',
                color: '#FFFFFF',
              }}
            >
              All sections
            </h1>
            <div style={{ fontSize: '12.5px', color: '#F3E3E6', marginTop: '3px', lineHeight: '1.4' }}>
              12 pages in this portal
            </div>
          </div>
        </header>
        <main style={{ padding: '8px 16px 16px', display: 'flex', flexDirection: 'column' }}>
          <Link
            to="/hr/dashboard"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              minHeight: '52px',
              padding: '6px 4px',
              borderBottom: '1px solid rgba(255,255,255,0.12)',
              textDecoration: 'none',
              color: '#F5ECEE',
            }}
          >
            <span
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: 'rgba(201,71,90,0.14)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flex: 'none',
              }}
            >
              <Icon name="home" size={19} />
            </span>
            <span style={{ flex: '1', fontSize: '15px', fontWeight: '700' }}>HR Dashboard</span>
            <span style={{ color: '#9C878B', fontSize: '18px' }}>›</span>
          </Link>
          <Link
            to="/hr/jobs"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              minHeight: '52px',
              padding: '6px 4px',
              borderBottom: '1px solid rgba(255,255,255,0.12)',
              textDecoration: 'none',
              color: '#F5ECEE',
            }}
          >
            <span
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: 'rgba(201,71,90,0.14)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flex: 'none',
              }}
            >
              <Icon name="file" size={19} />
            </span>
            <span style={{ flex: '1', fontSize: '15px', fontWeight: '700' }}>Job Openings</span>
            <span style={{ color: '#9C878B', fontSize: '18px' }}>›</span>
          </Link>
          <Link
            to="/hr/create-job"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              minHeight: '52px',
              padding: '6px 4px',
              borderBottom: '1px solid rgba(255,255,255,0.12)',
              textDecoration: 'none',
              color: '#F5ECEE',
            }}
          >
            <span
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: 'rgba(201,71,90,0.14)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flex: 'none',
              }}
            >
              <Icon name="plus" size={19} />
            </span>
            <span style={{ flex: '1', fontSize: '15px', fontWeight: '700' }}>{'Create Job & Test'}</span>
            <span style={{ color: '#9C878B', fontSize: '18px' }}>›</span>
          </Link>
          <Link
            to="/hr/candidates"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              minHeight: '52px',
              padding: '6px 4px',
              borderBottom: '1px solid rgba(255,255,255,0.12)',
              textDecoration: 'none',
              color: '#F5ECEE',
            }}
          >
            <span
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: 'rgba(201,71,90,0.14)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flex: 'none',
              }}
            >
              <Icon name="people" size={19} />
            </span>
            <span style={{ flex: '1', fontSize: '15px', fontWeight: '700' }}>Candidate Pipeline</span>
            <span style={{ color: '#9C878B', fontSize: '18px' }}>›</span>
          </Link>
          <Link
            to="/hr/reviews"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              minHeight: '52px',
              padding: '6px 4px',
              borderBottom: '1px solid rgba(255,255,255,0.12)',
              textDecoration: 'none',
              color: '#F5ECEE',
            }}
          >
            <span
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: 'rgba(201,71,90,0.14)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flex: 'none',
              }}
            >
              <Icon name="clipboard-check" size={19} />
            </span>
            <span style={{ flex: '1', fontSize: '15px', fontWeight: '700' }}>{'Evaluation & Reviews'}</span>
            <span style={{ color: '#9C878B', fontSize: '18px' }}>›</span>
          </Link>
          <Link
            to="/hr/offers"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              minHeight: '52px',
              padding: '6px 4px',
              borderBottom: '1px solid rgba(255,255,255,0.12)',
              textDecoration: 'none',
              color: '#F5ECEE',
            }}
          >
            <span
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: 'rgba(201,71,90,0.14)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flex: 'none',
              }}
            >
              <Icon name="award" size={19} />
            </span>
            <span style={{ flex: '1', fontSize: '15px', fontWeight: '700' }}>Offer Letters</span>
            <span style={{ color: '#9C878B', fontSize: '18px' }}>›</span>
          </Link>
          <Link
            to="/hr/document-verification"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              minHeight: '52px',
              padding: '6px 4px',
              borderBottom: '1px solid rgba(255,255,255,0.12)',
              textDecoration: 'none',
              color: '#F5ECEE',
            }}
          >
            <span
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: 'rgba(201,71,90,0.14)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flex: 'none',
              }}
            >
              <Icon name="shield" size={19} />
            </span>
            <span style={{ flex: '1', fontSize: '15px', fontWeight: '700' }}>Document Verification</span>
            <span style={{ color: '#9C878B', fontSize: '18px' }}>›</span>
          </Link>
          <Link
            to="/hr/credentials"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              minHeight: '52px',
              padding: '6px 4px',
              borderBottom: '1px solid rgba(255,255,255,0.12)',
              textDecoration: 'none',
              color: '#F5ECEE',
            }}
          >
            <span
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: 'rgba(201,71,90,0.14)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flex: 'none',
              }}
            >
              <Icon name="key" size={19} />
            </span>
            <span style={{ flex: '1', fontSize: '15px', fontWeight: '700' }}>Employee Credentials</span>
            <span style={{ color: '#9C878B', fontSize: '18px' }}>›</span>
          </Link>
          <Link
            to="/hr/roles"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              minHeight: '52px',
              padding: '6px 4px',
              borderBottom: '1px solid rgba(255,255,255,0.12)',
              textDecoration: 'none',
              color: '#F5ECEE',
            }}
          >
            <span
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: 'rgba(201,71,90,0.14)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flex: 'none',
              }}
            >
              <Icon name="star" size={19} />
            </span>
            <span style={{ flex: '1', fontSize: '15px', fontWeight: '700' }}>{'Roles & Titles'}</span>
            <span style={{ color: '#9C878B', fontSize: '18px' }}>›</span>
          </Link>
          <Link
            to="/hr/attendance"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              minHeight: '52px',
              padding: '6px 4px',
              borderBottom: '1px solid rgba(255,255,255,0.12)',
              textDecoration: 'none',
              color: '#F5ECEE',
            }}
          >
            <span
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: 'rgba(201,71,90,0.14)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flex: 'none',
              }}
            >
              <Icon name="clock" size={19} />
            </span>
            <span style={{ flex: '1', fontSize: '15px', fontWeight: '700' }}>{'Attendance & Shift Logs'}</span>
            <span style={{ color: '#9C878B', fontSize: '18px' }}>›</span>
          </Link>
          <Link
            to="/hr/id-cards"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              minHeight: '52px',
              padding: '6px 4px',
              borderBottom: '1px solid rgba(255,255,255,0.12)',
              textDecoration: 'none',
              color: '#F5ECEE',
            }}
          >
            <span
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: 'rgba(201,71,90,0.14)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flex: 'none',
              }}
            >
              <Icon name="person" size={19} />
            </span>
            <span style={{ flex: '1', fontSize: '15px', fontWeight: '700' }}>ID Card Issuance</span>
            <span style={{ color: '#9C878B', fontSize: '18px' }}>›</span>
          </Link>
          <Link
            to="/hr/benefits"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              minHeight: '52px',
              padding: '6px 4px',
              borderBottom: '1px solid rgba(255,255,255,0.12)',
              textDecoration: 'none',
              color: '#F5ECEE',
            }}
          >
            <span
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: 'rgba(201,71,90,0.14)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flex: 'none',
              }}
            >
              <Icon name="dining" size={19} />
            </span>
            <span style={{ flex: '1', fontSize: '15px', fontWeight: '700' }}>{'Food Coupons & Cabs'}</span>
            <span style={{ color: '#9C878B', fontSize: '18px' }}>›</span>
          </Link>
          <div style={{ display: 'flex', gap: '10px', marginTop: '18px' }}>
            <Link
              to="/"
              style={{
                flex: '1',
                height: '46px',
                border: '1.5px solid rgba(255,255,255,0.12)',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textDecoration: 'none',
                color: '#F5ECEE',
                fontWeight: '700',
                fontSize: '14px',
              }}
            >
              Switch portal
            </Link>
            <Link
              to="/hr/login"
              style={{
                flex: '1',
                height: '46px',
                borderRadius: '10px',
                background: '#7B2D36',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textDecoration: 'none',
                color: '#FFFFFF',
                fontWeight: '700',
                fontSize: '14px',
              }}
            >
              Sign out
            </Link>
          </div>
        </main>
        <TabBar active="More" />
      </div>
    );
  }
}
