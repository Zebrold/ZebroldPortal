import { Component } from 'react';
import { MeInitials } from '../../components/live/Me.jsx';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import { media } from '../../assets/media.js';
import { TabBar } from '../../components/shell/Careers.jsx';
import { CareerStep } from '../../lib/careerSteps.jsx';

export default class CareersMoreMobile extends Component {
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
              to="/careers/menu"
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
              <MeInitials />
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
              10 pages in this portal
            </div>
          </div>
        </header>
        <main style={{ padding: '8px 16px 16px', display: 'flex', flexDirection: 'column' }}>
          <Link
            to="/careers/profile"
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
            to="/careers/jobs"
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
              <Icon name="briefcase" size={19} />
            </span>
            <span style={{ flex: '1', fontSize: '15px', fontWeight: '700' }}>Open Roles</span>
            <span style={{ color: '#9C878B', fontSize: '18px' }}>›</span>
          </Link>
          <Link
            to="/careers/apply"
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
              <Icon name="share" size={19} />
            </span>
            <span style={{ flex: '1', fontSize: '15px', fontWeight: '700' }}>Apply</span>
            <span style={{ color: '#9C878B', fontSize: '18px' }}>›</span>
          </Link>
          <CareerStep slug="test-room">
            <Link
              to="/careers/test-room"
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
              <span style={{ flex: '1', fontSize: '15px', fontWeight: '700' }}>Test Room</span>
              <span style={{ color: '#9C878B', fontSize: '18px' }}>›</span>
            </Link>
          </CareerStep>
          <Link
            to="/careers/status"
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
              <Icon name="trend" size={19} />
            </span>
            <span style={{ flex: '1', fontSize: '15px', fontWeight: '700' }}>Application Status</span>
            <span style={{ color: '#9C878B', fontSize: '18px' }}>›</span>
          </Link>
          <CareerStep slug="reviews">
            <Link
              to="/careers/reviews"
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
              <span style={{ flex: '1', fontSize: '15px', fontWeight: '700' }}>Reviews</span>
              <span style={{ color: '#9C878B', fontSize: '18px' }}>›</span>
            </Link>
          </CareerStep>
          <CareerStep slug="certifications">
            <Link
              to="/careers/certifications"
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
              <span style={{ flex: '1', fontSize: '15px', fontWeight: '700' }}>Certifications</span>
              <span style={{ color: '#9C878B', fontSize: '18px' }}>›</span>
            </Link>
          </CareerStep>
          <CareerStep slug="offer">
            <Link
              to="/careers/offer"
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
              <span style={{ flex: '1', fontSize: '15px', fontWeight: '700' }}>{'Offer & Joining Agreements'}</span>
              <span style={{ color: '#9C878B', fontSize: '18px' }}>›</span>
            </Link>
          </CareerStep>
          <CareerStep slug="documents">
            <Link
              to="/careers/documents"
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
              <span style={{ flex: '1', fontSize: '15px', fontWeight: '700' }}>Onboarding Documents</span>
              <span style={{ color: '#9C878B', fontSize: '18px' }}>›</span>
            </Link>
          </CareerStep>
          <CareerStep slug="joining">
            <Link
              to="/careers/joining"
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
              <span style={{ flex: '1', fontSize: '15px', fontWeight: '700' }}>{'Joining & System Access'}</span>
              <span style={{ color: '#9C878B', fontSize: '18px' }}>›</span>
            </Link>
          </CareerStep>
          <div style={{ display: 'flex', gap: '10px', marginTop: '18px' }}>
            <Link
              to="/logout"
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
