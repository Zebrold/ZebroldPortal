import { Component } from 'react';
import { MeInitials } from '../../components/live/Me.jsx';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import { media } from '../../assets/media.js';
import { css } from '../../lib/css.js';
import { TabBar } from '../../components/shell/IT.jsx';

export default class ITHomeMobile extends Component {
  componentDidMount() {
    this.__last = Date.now();
    this.__timer = setInterval(() => {
      const away = Date.now() - this.__last > 300000;
      if (away !== !!(this.state && this.state.__away)) this.setState({ __away: away });
    }, 10000);
  }
  componentWillUnmount() {
    clearInterval(this.__timer);
  }

  constructor(p) {
    super(p);
    this.state = {};
  }
  __rv() {
    return {};
  }
  renderVals() {
    const v = this.__rv ? this.__rv() : {};
    const away = !!(this.state && this.state.__away);
    const dot = (size, border) =>
      'position: absolute; right: -3px; bottom: -3px; width: ' +
      size +
      'px; height: ' +
      size +
      'px; border-radius: 50%; border: 2px solid ' +
      border +
      '; background: ' +
      (away ? '#9A9A9A' : '#2BAC76');
    return Object.assign({}, v, {
      presenceText: away ? 'Away' : 'Active',
      presenceDot: dot(11, '#3B1117'),
      presenceDotTop: dot(10, '#3B1117'),
      presenceDotM: dot(10, '#7B2D36'),
      presenceDotInline:
        'width: 9px; height: 9px; border-radius: 50%; box-sizing: border-box; ' +
        (away ? 'border: 2px solid rgba(255,255,255,0.12)' : 'background: #2BAC76'),
      onActivity: () => {
        this.__last = Date.now();
        if (this.state && this.state.__away) this.setState({ __away: false });
      },
    });
  }

  render() {
    const v = this.renderVals();
    return (
      <div
        onPointerDown={v.onActivity}
        onPointerMove={v.onActivity}
        onKeyDown={v.onActivity}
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
              to="/it/menu"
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
              <span style={css(v.presenceDotM)} />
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
              Database Overview
            </h1>
          </div>
        </header>
        <main
          style={{
            padding: '16px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            minWidth: '0',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '16px',
              flexWrap: 'wrap',
            }}
          >
            <div>
              <div style={{ fontSize: '13px', color: '#B9A6AA', marginTop: '4px' }}>
                One database and one permission engine shared by every portal
              </div>
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <Link
                to="/it/users"
                style={{
                  padding: '10px 14px',
                  border: '1px solid rgba(255,255,255,0.12)',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: '700',
                  color: '#F5ECEE',
                  textDecoration: 'none',
                }}
              >
                User directory
              </Link>
              <Link
                to="/it/sync-rules"
                style={{
                  padding: '10px 16px',
                  background: '#7B2D36',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: '700',
                  color: '#FFFFFF',
                  textDecoration: 'none',
                }}
              >
                {'Handoff & sync rules'}
              </Link>
            </div>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
              gap: '16px',
              alignItems: 'stretch',
            }}
          >
            <div
              style={{
                background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '18px',
                boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
                padding: '16px 18px',
              }}
            >
              <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Identities</div>
              <div style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}>
                312
              </div>
              <div style={{ fontSize: '12px', color: '#B9A6AA', fontWeight: '700', marginTop: '4px' }}>
                159 employees · 148 candidates · 5 admins
              </div>
            </div>
            <div
              style={{
                background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '18px',
                boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
                padding: '16px 18px',
              }}
            >
              <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Shared tables</div>
              <div style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}>
                17
              </div>
              <div style={{ fontSize: '12px', color: '#B9A6AA', fontWeight: '700', marginTop: '4px' }}>
                One schema for all portals
              </div>
            </div>
            <div
              style={{
                background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '18px',
                boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
                padding: '16px 18px',
              }}
            >
              <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Sync events today</div>
              <div style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}>
                1,284
              </div>
              <div style={{ fontSize: '12px', color: '#5FD49B', fontWeight: '700', marginTop: '4px' }}>
                Clock-in, handoff, presence
              </div>
            </div>
            <div
              style={{
                background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '18px',
                boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
                padding: '16px 18px',
              }}
            >
              <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Audit entries today</div>
              <div style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}>
                2,416
              </div>
              <div style={{ fontSize: '12px', color: '#5FD49B', fontWeight: '700', marginTop: '4px' }}>
                Nothing deleted
              </div>
            </div>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '16px',
              alignItems: 'stretch',
            }}
          >
            <section
              style={{
                background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '18px',
                boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
                padding: '18px',
                minWidth: '0',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '10px',
                  flexWrap: 'wrap',
                  marginBottom: '10px',
                }}
              >
                <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Connected portals</h2>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 0',
                  borderBottom: '1px solid rgba(255,255,255,0.12)',
                }}
              >
                <div>
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>
                    Reads users, projects, attendance, approvals · scope by department
                  </div>
                </div>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: '700',
                    padding: '4px 9px',
                    borderRadius: '999px',
                    whiteSpace: 'nowrap',
                    background: 'rgba(43,172,118,0.16)',
                    color: '#5FD49B',
                  }}
                >
                  Connected
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 0',
                  borderBottom: '1px solid rgba(255,255,255,0.12)',
                }}
              >
                <div>
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>
                    Writes jobs, tests, reviews, offers, document checks, ID cards, benefits
                  </div>
                </div>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: '700',
                    padding: '4px 9px',
                    borderRadius: '999px',
                    whiteSpace: 'nowrap',
                    background: 'rgba(43,172,118,0.16)',
                    color: '#5FD49B',
                  }}
                >
                  Connected
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 0',
                  borderBottom: '1px solid rgba(255,255,255,0.12)',
                }}
              >
                <div>
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>
                    Writes applications, attempts, certifications, documents · reads credentials
                  </div>
                </div>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: '700',
                    padding: '4px 9px',
                    borderRadius: '999px',
                    whiteSpace: 'nowrap',
                    background: 'rgba(43,172,118,0.16)',
                    color: '#5FD49B',
                  }}
                >
                  Connected
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 0',
                  borderBottom: '1px solid rgba(255,255,255,0.12)',
                }}
              >
                <div>
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>
                    Writes attendance, tasks, chat, coupons, cabs · reads profile and ID card
                  </div>
                </div>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: '700',
                    padding: '4px 9px',
                    borderRadius: '999px',
                    whiteSpace: 'nowrap',
                    background: 'rgba(43,172,118,0.16)',
                    color: '#5FD49B',
                  }}
                >
                  Connected
                </span>
              </div>
            </section>
            <section
              style={{
                background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '18px',
                boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
                padding: '18px',
                minWidth: '0',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '10px',
                  flexWrap: 'wrap',
                  marginBottom: '10px',
                }}
              >
                <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Latest automated events</h2>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 0',
                  borderBottom: '1px solid rgba(255,255,255,0.12)',
                }}
              >
                <div>
                  <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Presence sync</div>
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Ananya Iyer clocked in → status Active</div>
                </div>
                <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>06:52</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 0',
                  borderBottom: '1px solid rgba(255,255,255,0.12)',
                }}
              >
                <div>
                  <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Document verified</div>
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Rahul Kumar · address proof</div>
                </div>
                <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>09:14</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 0',
                  borderBottom: '1px solid rgba(255,255,255,0.12)',
                }}
              >
                <div>
                  <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Credentials generated</div>
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Leena F. → ZB-00152 · wallet active</div>
                </div>
                <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Yesterday</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 0',
                  borderBottom: '1px solid rgba(255,255,255,0.12)',
                }}
              >
                <div>
                  <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Test submitted</div>
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Priya S. · JB-1029 · 72%</div>
                </div>
                <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Yesterday</span>
              </div>
            </section>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '16px',
              alignItems: 'stretch',
            }}
          >
            <section
              style={{
                background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '18px',
                boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
                padding: '18px',
                minWidth: '0',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '10px',
                  flexWrap: 'wrap',
                  marginBottom: '10px',
                }}
              >
                <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Records by table (thousands)</h2>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '6px 0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                  <span>Chat messages</span>
                  <strong>96.3k</strong>
                </div>
                <div style={{ height: '8px', borderRadius: '999px', background: 'rgba(255,255,255,0.065)' }}>
                  <div style={{ height: '8px', borderRadius: '999px', background: '#7B2D36', width: '96%' }} />
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '6px 0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                  <span>Attendance logs</span>
                  <strong>28.9k</strong>
                </div>
                <div style={{ height: '8px', borderRadius: '999px', background: 'rgba(255,255,255,0.065)' }}>
                  <div style={{ height: '8px', borderRadius: '999px', background: '#7B2D36', width: '29%' }} />
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '6px 0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                  <span>Cab bookings</span>
                  <strong>6.2k</strong>
                </div>
                <div style={{ height: '8px', borderRadius: '999px', background: 'rgba(255,255,255,0.065)' }}>
                  <div style={{ height: '8px', borderRadius: '999px', background: '#7B2D36', width: '6%' }} />
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '6px 0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                  <span>Food coupons</span>
                  <strong>4.9k</strong>
                </div>
                <div style={{ height: '8px', borderRadius: '999px', background: 'rgba(255,255,255,0.065)' }}>
                  <div style={{ height: '8px', borderRadius: '999px', background: '#7B2D36', width: '5%' }} />
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '6px 0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                  <span>Tasks</span>
                  <strong>1.5k</strong>
                </div>
                <div style={{ height: '8px', borderRadius: '999px', background: 'rgba(255,255,255,0.065)' }}>
                  <div style={{ height: '8px', borderRadius: '999px', background: '#7B2D36', width: '2%' }} />
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '6px 0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                  <span>Documents</span>
                  <strong>1.1k</strong>
                </div>
                <div style={{ height: '8px', borderRadius: '999px', background: 'rgba(255,255,255,0.065)' }}>
                  <div style={{ height: '8px', borderRadius: '999px', background: '#7B2D36', width: '2%' }} />
                </div>
              </div>
            </section>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '16px',
              alignItems: 'stretch',
            }}
          >
            <section
              style={{
                background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '18px',
                padding: '18px',
                minWidth: '0',
                boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <h2 style={{ fontSize: '15px', fontWeight: '900', margin: '0' }}>Recent activity · Central Database</h2>
                <span style={{ fontSize: '12px', color: '#B9A6AA' }}>Last 7 days</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  gap: '12px',
                  padding: '9px 0',
                  borderBottom: '1px solid rgba(255,255,255,0.12)',
                }}
              >
                <div>
                  <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Handoff rule ran</div>
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                    Leena F. · all steps done
                  </div>
                </div>
              </div>
              <div
                style={{
                  display: 'flex',
                  gap: '12px',
                  padding: '9px 0',
                  borderBottom: '1px solid rgba(255,255,255,0.12)',
                }}
              >
                <div>
                  <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Presence sync</div>
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>1,214 events today</div>
                </div>
              </div>
              <div
                style={{
                  display: 'flex',
                  gap: '12px',
                  padding: '9px 0',
                  borderBottom: '1px solid rgba(255,255,255,0.12)',
                }}
              >
                <div>
                  <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Permission changed</div>
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>HR → ID cards: Approve</div>
                </div>
              </div>
              <div
                style={{
                  display: 'flex',
                  gap: '12px',
                  padding: '9px 0',
                  borderBottom: '1px solid rgba(255,255,255,0.12)',
                }}
              >
                <div>
                  <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Backup</div>
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>Nightly · 02:10</div>
                </div>
              </div>
            </section>
            <section
              style={{
                background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '18px',
                padding: '18px',
                minWidth: '0',
                boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
              }}
            >
              <h2 style={{ fontSize: '15px', fontWeight: '900', margin: '0 0 10px' }}>More in Central Database</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: '8px' }}>
                <Link
                  to="/it/users"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '8px 10px',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    color: '#F5ECEE',
                    fontSize: '13px',
                    fontWeight: '700',
                  }}
                >
                  <span
                    style={{
                      width: '26px',
                      height: '26px',
                      borderRadius: '6px',
                      background: 'rgba(255,255,255,0.065)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flex: 'none',
                    }}
                  >
                    <Icon name="people" size={14} />
                  </span>
                  Unified User Directory
                </Link>
                <Link
                  to="/it/permissions"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '8px 10px',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    color: '#F5ECEE',
                    fontSize: '13px',
                    fontWeight: '700',
                  }}
                >
                  <span
                    style={{
                      width: '26px',
                      height: '26px',
                      borderRadius: '6px',
                      background: 'rgba(255,255,255,0.065)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flex: 'none',
                    }}
                  >
                    <Icon name="key" size={14} />
                  </span>
                  {'Permission & Scope Matrix'}
                </Link>
                <Link
                  to="/it/schemas"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '8px 10px',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    color: '#F5ECEE',
                    fontSize: '13px',
                    fontWeight: '700',
                  }}
                >
                  <span
                    style={{
                      width: '26px',
                      height: '26px',
                      borderRadius: '6px',
                      background: 'rgba(255,255,255,0.065)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flex: 'none',
                    }}
                  >
                    <Icon name="grid" size={14} />
                  </span>
                  Shared Schemas
                </Link>
                <Link
                  to="/it/sync-rules"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '8px 10px',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    color: '#F5ECEE',
                    fontSize: '13px',
                    fontWeight: '700',
                  }}
                >
                  <span
                    style={{
                      width: '26px',
                      height: '26px',
                      borderRadius: '6px',
                      background: 'rgba(255,255,255,0.065)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flex: 'none',
                    }}
                  >
                    <Icon name="share" size={14} />
                  </span>
                  {'Handoff & Sync Rules'}
                </Link>
                <Link
                  to="/it/audit-logs"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '8px 10px',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    color: '#F5ECEE',
                    fontSize: '13px',
                    fontWeight: '700',
                  }}
                >
                  <span
                    style={{
                      width: '26px',
                      height: '26px',
                      borderRadius: '6px',
                      background: 'rgba(255,255,255,0.065)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flex: 'none',
                    }}
                  >
                    <Icon name="log" size={14} />
                  </span>
                  Audit Logs
                </Link>
              </div>
            </section>
            <section
              style={{
                background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '18px',
                padding: '18px',
                minWidth: '0',
                boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              <h2 style={{ fontSize: '15px', fontWeight: '900', margin: '0' }}>Need help with this?</h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span
                  style={{
                    position: 'relative',
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    background: '#7B2D36',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: '900',
                  }}
                >
                  HR
                  <span
                    style={{
                      position: 'absolute',
                      right: '-3px',
                      bottom: '-3px',
                      width: '10px',
                      height: '10px',
                      borderRadius: '50%',
                      border: '2px solid rgba(255,255,255,0.12)',
                      background: '#2BAC76',
                    }}
                  />
                </span>
                <div>
                  <div style={{ fontWeight: '700', fontSize: '14px' }}>IT service desk</div>
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>24 × 7 for sign-in problems</div>
                </div>
              </div>
              <div style={{ fontSize: '13px', color: '#D9C8CB', lineHeight: '1.55' }}>
                Ask a question about database overview and get an answer in the portal chat. Most questions are answered
                the same day.
              </div>
              <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
                <Link
                  to="/chat"
                  style={{
                    padding: '9px 14px',
                    background: '#7B2D36',
                    color: '#FFFFFF',
                    borderRadius: '6px',
                    fontSize: '13px',
                    fontWeight: '700',
                    textDecoration: 'none',
                  }}
                >
                  Ask in chat
                </Link>
                <Link
                  to="/it/audit-logs"
                  style={{
                    padding: '9px 14px',
                    border: '1px solid rgba(255,255,255,0.12)',
                    color: '#F5ECEE',
                    borderRadius: '6px',
                    fontSize: '13px',
                    fontWeight: '700',
                    textDecoration: 'none',
                  }}
                >
                  Help articles
                </Link>
              </div>
            </section>
          </div>
        </main>
        <TabBar active="Home" />
      </div>
    );
  }
}
