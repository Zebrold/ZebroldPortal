import { Component } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import { media } from '../../assets/media.js';
import { TabBar } from '../../components/shell/Employee.jsx';

export default class EmployeeMoreMobile extends Component {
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
              to="/employee/menu"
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
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-label="Ananya Iyer">
                <circle cx="12" cy="8.5" r="4.2" />
                <path d="M3.5 22c0-4.8 3.8-7.8 8.5-7.8s8.5 3 8.5 7.8z" />
              </svg>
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
              15 pages in this portal
            </div>
          </div>
        </header>
        <main style={{ padding: '8px 16px 16px', display: 'flex', flexDirection: 'column' }}>
          <Link
            to="/employee/dashboard"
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
            <span style={{ flex: '1', fontSize: '15px', fontWeight: '700' }}>My Home</span>
            <span style={{ color: '#9C878B', fontSize: '18px' }}>›</span>
          </Link>
          <Link
            to="/employee/profile"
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
            <span style={{ flex: '1', fontSize: '15px', fontWeight: '700' }}>My Profile</span>
            <span style={{ color: '#9C878B', fontSize: '18px' }}>›</span>
          </Link>
          <Link
            to="/employee/attendance"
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
            <span style={{ flex: '1', fontSize: '15px', fontWeight: '700' }}>{'Attendance & Leave'}</span>
            <span style={{ color: '#9C878B', fontSize: '18px' }}>›</span>
          </Link>
          <Link
            to="/employee/projects"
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
              <Icon name="folder" size={19} />
            </span>
            <span style={{ flex: '1', fontSize: '15px', fontWeight: '700' }}>Project Workspace</span>
            <span style={{ color: '#9C878B', fontSize: '18px' }}>›</span>
          </Link>
          <Link
            to="/employee/tasks"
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
              <Icon name="task" size={19} />
            </span>
            <span style={{ flex: '1', fontSize: '15px', fontWeight: '700' }}>Task Board</span>
            <span style={{ color: '#9C878B', fontSize: '18px' }}>›</span>
          </Link>
          <Link
            to="/employee/certifications"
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
            <span style={{ flex: '1', fontSize: '15px', fontWeight: '700' }}>{'Certifications & Tests'}</span>
            <span style={{ color: '#9C878B', fontSize: '18px' }}>›</span>
          </Link>
          <Link
            to="/employee/people"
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
            <span style={{ flex: '1', fontSize: '15px', fontWeight: '700' }}>{'People & Status'}</span>
            <span style={{ color: '#9C878B', fontSize: '18px' }}>›</span>
          </Link>
          <Link
            to="/employee/chat"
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
              <Icon name="chat" size={19} />
            </span>
            <span style={{ flex: '1', fontSize: '15px', fontWeight: '700' }}>Team Chat</span>
            <span style={{ color: '#9C878B', fontSize: '18px' }}>›</span>
          </Link>
          <Link
            to="/employee/lifestyle"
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
            <span style={{ flex: '1', fontSize: '15px', fontWeight: '700' }}>Lifestyle</span>
            <span style={{ color: '#9C878B', fontSize: '18px' }}>›</span>
          </Link>
          <Link
            to="/employee/insurance"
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
              <Icon name="heart" size={19} />
            </span>
            <span style={{ flex: '1', fontSize: '15px', fontWeight: '700' }}>{'Insurance & Wellbeing'}</span>
            <span style={{ color: '#9C878B', fontSize: '18px' }}>›</span>
          </Link>
          <Link
            to="/employee/time-off"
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
              <Icon name="plane" size={19} />
            </span>
            <span style={{ flex: '1', fontSize: '15px', fontWeight: '700' }}>{'Leave, Time-Off & Sabbaticals'}</span>
            <span style={{ color: '#9C878B', fontSize: '18px' }}>›</span>
          </Link>
          <Link
            to="/employee/safety"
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
            <span style={{ flex: '1', fontSize: '15px', fontWeight: '700' }}>{'Safety, Compliance & Labs'}</span>
            <span style={{ color: '#9C878B', fontSize: '18px' }}>›</span>
          </Link>
          <Link
            to="/employee/id-card"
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
            <span style={{ flex: '1', fontSize: '15px', fontWeight: '700' }}>Digital ID Card</span>
            <span style={{ color: '#9C878B', fontSize: '18px' }}>›</span>
          </Link>
          <Link
            to="/employee/hr-records"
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
            <span style={{ flex: '1', fontSize: '15px', fontWeight: '700' }}>{'Personal & HR Records'}</span>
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
              to="/employee/login"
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
