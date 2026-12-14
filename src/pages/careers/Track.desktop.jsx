import { Component } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import { css } from '../../lib/css.js';
import { hiringFlow } from '../../lib/hiringFlow.js';
import { Rail, Sidebar, TopBar } from '../../components/shell/Careers.jsx';

export default class CareersTrackDesktop extends Component {
  componentDidMount() {
    hiringFlow.listen(this);
    this.__last = Date.now();
    this.__timer = setInterval(() => {
      const away = Date.now() - this.__last > 300000;
      if (away !== !!(this.state && this.state.__away)) this.setState({ __away: away });
    }, 10000);
  }
  componentWillUnmount() {
    if (this.__zbOff) this.__zbOff();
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
    const v = hiringFlow.hook(this, this.__rv ? this.__rv() : {}, 'CareersTrack', false);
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
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          background: 'radial-gradient(1500px 760px at 55% 0%, #3A1219 0%, #1A0A0D 70%, #130709 100%)',
          fontFamily: 'Lato, system-ui, sans-serif',
          color: '#F5ECEE',
        }}
      >
        <TopBar />
        <div style={{ flex: '1', display: 'flex', flexWrap: 'wrap', padding: '0 8px 8px 0', minHeight: '0' }}>
          <Rail active="Track" />
          <Sidebar active="Track" />
          <div
            style={{
              flex: '999 1 560px',
              minWidth: '0',
              background: 'rgba(255,255,255,0.035)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '0 12px 12px 0',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                padding: '14px 24px 6px',
                flexWrap: 'wrap',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Icon name="star" />
                <span
                  style={{
                    width: '30px',
                    height: '30px',
                    borderRadius: '8px',
                    background: '#7B2D36',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon name="trend" size={17} />
                </span>
                <span style={{ fontSize: '22px', fontWeight: '900' }}>Application Status</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
                <Link
                  to="/careers/reviews"
                  aria-label="Start a call"
                  style={{ display: 'flex', gap: '4px', alignItems: 'center' }}
                >
                  <Icon name="headset" size={21} />
                  <Icon name="chevron-down" size={14} />
                </Link>
                <span style={{ display: 'flex' }}>
                  <Icon name="bell" size={21} />
                </span>
                <span style={{ display: 'flex' }}>
                  <Icon name="search" size={21} />
                </span>
                <span style={{ display: 'flex' }}>
                  <Icon name="more-vertical" size={21} />
                </span>
              </div>
            </div>
            <div
              role="tablist"
              style={{
                display: 'flex',
                gap: '6px',
                padding: '0 24px',
                borderBottom: '1px solid rgba(255,255,255,0.12)',
              }}
            >
              <span
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 12px',
                  borderBottom: '2px solid rgba(255,255,255,0.4)',
                  fontWeight: '700',
                  fontSize: '15px',
                }}
              >
                <Icon name="chat" size={16} />
                Overview
              </span>
              <Link
                to="/careers/reviews"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 12px',
                  fontSize: '15px',
                  color: '#D9C8CB',
                  textDecoration: 'none',
                }}
              >
                <Icon name="pencil" size={16} />
                Reviews
              </Link>
              <Link
                to="/careers/documents"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 12px',
                  fontSize: '15px',
                  color: '#D9C8CB',
                  textDecoration: 'none',
                }}
              >
                <Icon name="folder" size={16} />
                Files and links
              </Link>
              <span style={{ display: 'flex', alignItems: 'center', padding: '10px 12px' }}>
                <Icon name="plus" size={16} />
              </span>
            </div>
            <main
              style={{
                padding: '24px 32px 40px',
                boxSizing: 'border-box',
                display: 'flex',
                flexDirection: 'column',
                gap: '20px',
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
                  <h1 style={{ fontFamily: 'Lato, sans-serif', fontSize: '28px', fontWeight: '700', margin: '0' }}>
                    Application Status
                  </h1>
                  <div style={{ fontSize: '13px', color: '#B9A6AA', marginTop: '4px' }}>
                    Live progress for APP-2026-0412 · Quality engineer · Rahul Kumar
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <Link
                    to="/careers/reviews"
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
                    Reviews
                  </Link>
                  <Link
                    to="/careers/documents"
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
                    Upload documents
                  </Link>
                </div>
              </div>
              <section
                style={{
                  background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '20px',
                  padding: '18px 20px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '14px',
                  flex: 'none',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: '12px',
                    flexWrap: 'wrap',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span
                        style={{
                          width: '8px',
                          height: '8px',
                          borderRadius: '50%',
                          background: '#2BAC76',
                          boxShadow: '0 0 0 4px rgba(43,172,118,0.2)',
                        }}
                      />
                      <span style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '0.14em', color: '#F2B8C1' }}>
                        APPLICANT TRACKING · LIVE
                      </span>
                    </div>
                    <div style={{ fontSize: '15px', fontWeight: '800', color: '#F5ECEE', marginTop: '6px' }}>
                      {v.zbWho}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '28px', fontWeight: '900', color: '#FFFFFF', lineHeight: '1' }}>
                      {v.zbPctT}
                    </div>
                    <div style={{ fontSize: '12px', color: '#B9A6AA', marginTop: '4px' }}>{v.zbCount}</div>
                  </div>
                </div>
                <div
                  style={{
                    height: '8px',
                    borderRadius: '999px',
                    background: 'rgba(255,255,255,0.08)',
                    overflow: 'hidden',
                  }}
                >
                  <div style={css(v.zbPct)} />
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(62px, 1fr))',
                    gap: '14px 4px',
                  }}
                >
                  {v.zbSteps.map((z, ix) => (
                    <div
                      key={ix}
                      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px' }}
                    >
                      <span style={css(z.dot)}>{z.n}</span>
                      <span style={css(z.tc)}>{z.t}</span>
                      <span style={css(z.sc)}>{z.st}</span>
                    </div>
                  ))}
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '10px',
                    flexWrap: 'wrap',
                    paddingTop: '12px',
                    borderTop: '1px solid rgba(255,255,255,0.1)',
                  }}
                >
                  <span style={{ fontSize: '13.5px', fontWeight: '800', color: '#F5ECEE' }}>{v.zbNow}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <div style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '0.1em', color: '#B9A6AA' }}>
                    RECENT ACTIVITY
                  </div>
                  {v.zbNoLog ? <div style={{ fontSize: '12.5px', color: '#8C777B' }}>Nothing recorded yet</div> : null}
                  {v.zbLogs.map((l, ix) => (
                    <div
                      key={ix}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        fontSize: '12.5px',
                        color: '#D9C8CB',
                      }}
                    >
                      <span style={{ color: '#5FD49B' }}>✓</span>
                      <span>{l}</span>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={v.zbReset}
                  style={{
                    alignSelf: 'flex-start',
                    border: 'none',
                    background: 'none',
                    padding: '0',
                    cursor: 'pointer',
                    font: '700 11.5px Lato, sans-serif',
                    color: '#8C777B',
                    textDecoration: 'underline',
                  }}
                >
                  Restart demo journey
                </button>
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
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <div
                    style={{ flex: '1 1 0', minWidth: '90px', display: 'flex', flexDirection: 'column', gap: '6px' }}
                  >
                    <div style={{ height: '8px', borderRadius: '999px', background: '#7B2D36' }} />
                    <span style={{ fontSize: '12px', fontWeight: '700' }}>Applied</span>
                  </div>
                  <div
                    style={{ flex: '1 1 0', minWidth: '90px', display: 'flex', flexDirection: 'column', gap: '6px' }}
                  >
                    <div style={{ height: '8px', borderRadius: '999px', background: '#7B2D36' }} />
                    <span style={{ fontSize: '12px', fontWeight: '700' }}>Test Completed</span>
                  </div>
                  <div
                    style={{ flex: '1 1 0', minWidth: '90px', display: 'flex', flexDirection: 'column', gap: '6px' }}
                  >
                    <div style={{ height: '8px', borderRadius: '999px', background: '#7B2D36' }} />
                    <span style={{ fontSize: '12px', fontWeight: '700' }}>Under Review</span>
                  </div>
                  <div
                    style={{ flex: '1 1 0', minWidth: '90px', display: 'flex', flexDirection: 'column', gap: '6px' }}
                  >
                    <div style={{ height: '8px', borderRadius: '999px', background: '#7B2D36' }} />
                    <span style={{ fontSize: '12px', fontWeight: '700' }}>Certification Check</span>
                  </div>
                  <div
                    style={{ flex: '1 1 0', minWidth: '90px', display: 'flex', flexDirection: 'column', gap: '6px' }}
                  >
                    <div style={{ height: '8px', borderRadius: '999px', background: '#7B2D36' }} />
                    <span style={{ fontSize: '12px', fontWeight: '900' }}>Offer Issued</span>
                  </div>
                  <div
                    style={{ flex: '1 1 0', minWidth: '90px', display: 'flex', flexDirection: 'column', gap: '6px' }}
                  >
                    <div style={{ height: '8px', borderRadius: '999px', background: 'rgba(255,255,255,0.12)' }} />
                    <span style={{ fontSize: '12px', fontWeight: '700' }}>Hired</span>
                  </div>
                </div>
              </section>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Days in process</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    35
                  </div>
                  <div style={{ fontSize: '12px', color: '#B9A6AA', fontWeight: '700', marginTop: '4px' }}>
                    Since 3 Nov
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Test score</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    84%
                  </div>
                  <div style={{ fontSize: '12px', color: '#5FD49B', fontWeight: '700', marginTop: '4px' }}>
                    Pass mark 60%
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Interview rating</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    4.3 / 5
                  </div>
                  <div style={{ fontSize: '12px', color: '#5FD49B', fontWeight: '700', marginTop: '4px' }}>
                    Two interviews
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Joining date</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    4 Jan 2027
                  </div>
                  <div style={{ fontSize: '12px', color: '#B9A6AA', fontWeight: '700', marginTop: '4px' }}>
                    Chennai plant
                  </div>
                </div>
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'minmax(0, 1.6fr) minmax(300px, 1fr)',
                  gap: '16px',
                  alignItems: 'start',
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Progress</h2>
                  </div>
                  <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <span
                        style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '13px',
                          fontWeight: '900',
                          background: '#7B2D36',
                          color: '#FFFFFF',
                        }}
                      >
                        ✓
                      </span>
                      <span style={{ width: '2px', height: '40px', background: '#7B2D36' }} />
                    </div>
                    <div style={{ paddingBottom: '12px' }}>
                      <div style={{ fontWeight: '700', fontSize: '14.5px' }}>Applied</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>3 Nov</div>
                      <div style={{ fontSize: '13.5px', marginTop: '2px' }}>
                        Application APP-2026-0412 · Quality engineer
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <span
                        style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '13px',
                          fontWeight: '900',
                          background: '#7B2D36',
                          color: '#FFFFFF',
                        }}
                      >
                        ✓
                      </span>
                      <span style={{ width: '2px', height: '40px', background: '#7B2D36' }} />
                    </div>
                    <div style={{ paddingBottom: '12px' }}>
                      <div style={{ fontWeight: '700', fontSize: '14.5px' }}>Test Completed</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>4 Nov</div>
                      <div style={{ fontSize: '13.5px', marginTop: '2px' }}>Score 84% · above the 60% pass mark</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <span
                        style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '13px',
                          fontWeight: '900',
                          background: '#7B2D36',
                          color: '#FFFFFF',
                        }}
                      >
                        ✓
                      </span>
                      <span style={{ width: '2px', height: '40px', background: '#7B2D36' }} />
                    </div>
                    <div style={{ paddingBottom: '12px' }}>
                      <div style={{ fontWeight: '700', fontSize: '14.5px' }}>Under Review</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>6–12 Nov</div>
                      <div style={{ fontSize: '13.5px', marginTop: '2px' }}>
                        Talent Acquisition screening and technical interview · both passed
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <span
                        style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '13px',
                          fontWeight: '900',
                          background: '#7B2D36',
                          color: '#FFFFFF',
                        }}
                      >
                        ✓
                      </span>
                      <span style={{ width: '2px', height: '40px', background: '#7B2D36' }} />
                    </div>
                    <div style={{ paddingBottom: '12px' }}>
                      <div style={{ fontWeight: '700', fontSize: '14.5px' }}>Certification Check</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>13–25 Nov</div>
                      <div style={{ fontSize: '13.5px', marginTop: '2px' }}>
                        Safety induction completed · Six Sigma proof verified
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <span
                        style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '13px',
                          fontWeight: '900',
                          background: 'rgba(255,255,255,0.065)',
                          color: '#F2B8C1',
                          border: '2px solid #C9475A',
                        }}
                      >
                        5
                      </span>
                      <span style={{ width: '2px', height: '40px', background: 'rgba(255,255,255,0.12)' }} />
                    </div>
                    <div style={{ paddingBottom: '12px' }}>
                      <div style={{ fontWeight: '700', fontSize: '14.5px' }}>Offer Issued · current stage</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>26 Nov</div>
                      <div style={{ fontSize: '13.5px', marginTop: '2px' }}>
                        Offer accepted on 27 Nov · documents in progress
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <span
                        style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '13px',
                          fontWeight: '900',
                          background: 'rgba(255,255,255,0.065)',
                          color: '#8A7B7F',
                        }}
                      >
                        6
                      </span>
                    </div>
                    <div style={{ paddingBottom: '12px' }}>
                      <div style={{ fontWeight: '700', fontSize: '14.5px' }}>Hired</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>—</div>
                      <div style={{ fontSize: '13.5px', marginTop: '2px' }}>
                        After Talent Acquisition verifies your documents you get your Employee ID
                      </div>
                    </div>
                  </div>
                </section>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', minWidth: '0' }}>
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
                      <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Application summary</h2>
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
                      <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Role</span>
                      <strong style={{ fontSize: '13.5px', textAlign: 'right' }}>Quality engineer</strong>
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
                      <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Job ID</span>
                      <strong style={{ fontSize: '13.5px', textAlign: 'right' }}>JB-1024</strong>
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
                      <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Department</span>
                      <strong style={{ fontSize: '13.5px', textAlign: 'right' }}>{'Quality & Testing'}</strong>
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
                      <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Location</span>
                      <strong style={{ fontSize: '13.5px', textAlign: 'right' }}>Chennai plant · on-site</strong>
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
                      <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Reporting to</span>
                      <strong style={{ fontSize: '13.5px', textAlign: 'right' }}>Meera J.</strong>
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
                      <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Applied on</span>
                      <strong style={{ fontSize: '13.5px', textAlign: 'right' }}>3 Nov 2026</strong>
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
                      <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Your next steps</h2>
                    </div>
                    <Link
                      to="/careers/documents"
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '10px 0',
                        borderBottom: '1px solid rgba(255,255,255,0.12)',
                        textDecoration: 'none',
                        color: '#F5ECEE',
                      }}
                    >
                      <div>
                        <div style={{ fontSize: '13.5px', fontWeight: '700' }}>Re-upload bank / tax details</div>
                        <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                          Cheque image was blurred
                        </div>
                      </div>
                      <span
                        style={{
                          fontSize: '11px',
                          fontWeight: '700',
                          padding: '4px 9px',
                          borderRadius: '999px',
                          whiteSpace: 'nowrap',
                          background: 'rgba(201,71,90,0.18)',
                          color: '#F38B99',
                        }}
                      >
                        Action needed
                      </span>
                    </Link>
                    <Link
                      to="/careers/documents"
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '10px 0',
                        borderBottom: '1px solid rgba(255,255,255,0.12)',
                        textDecoration: 'none',
                        color: '#F5ECEE',
                      }}
                    >
                      <div>
                        <div style={{ fontSize: '13.5px', fontWeight: '700' }}>PF forms and mark sheets</div>
                        <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                          Talent Acquisition checks within 2 working days
                        </div>
                      </div>
                      <span
                        style={{
                          fontSize: '11px',
                          fontWeight: '700',
                          padding: '4px 9px',
                          borderRadius: '999px',
                          whiteSpace: 'nowrap',
                          background: 'rgba(242,193,78,0.14)',
                          color: '#F2C14E',
                        }}
                      >
                        Being verified
                      </span>
                    </Link>
                    <Link
                      to="/careers/joining"
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '10px 0',
                        borderBottom: '1px solid rgba(255,255,255,0.12)',
                        textDecoration: 'none',
                        color: '#F5ECEE',
                      }}
                    >
                      <div>
                        <div style={{ fontSize: '13.5px', fontWeight: '700' }}>{'Joining & system access'}</div>
                        <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                          Unlock after verification
                        </div>
                      </div>
                      <span
                        style={{
                          fontSize: '11px',
                          fontWeight: '700',
                          padding: '4px 9px',
                          borderRadius: '999px',
                          whiteSpace: 'nowrap',
                          background: 'rgba(255,255,255,0.065)',
                          color: '#CDBBBE',
                        }}
                      >
                        Locked
                      </span>
                    </Link>
                  </section>
                </div>
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Key dates</h2>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      gap: '12px',
                      alignItems: 'center',
                      padding: '9px 0',
                      borderBottom: '1px solid rgba(255,255,255,0.12)',
                    }}
                  >
                    <span
                      style={{
                        width: '44px',
                        textAlign: 'center',
                        border: '1px solid rgba(255,255,255,0.12)',
                        borderRadius: '8px',
                        padding: '4px 0',
                        flex: 'none',
                      }}
                    >
                      <span style={{ display: 'block', fontSize: '10px', fontWeight: '700', color: '#F2B8C1' }}>
                        DEC
                      </span>
                      <span style={{ display: 'block', fontSize: '16px', fontWeight: '900' }}>12</span>
                    </span>
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Documents due</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Upload the remaining files</div>
                    </div>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      gap: '12px',
                      alignItems: 'center',
                      padding: '9px 0',
                      borderBottom: '1px solid rgba(255,255,255,0.12)',
                    }}
                  >
                    <span
                      style={{
                        width: '44px',
                        textAlign: 'center',
                        border: '1px solid rgba(255,255,255,0.12)',
                        borderRadius: '8px',
                        padding: '4px 0',
                        flex: 'none',
                      }}
                    >
                      <span style={{ display: 'block', fontSize: '10px', fontWeight: '700', color: '#F2B8C1' }}>
                        DEC
                      </span>
                      <span style={{ display: 'block', fontSize: '16px', fontWeight: '900' }}>18</span>
                    </span>
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Pre-joining call</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>With Meera J. · 30 min · online</div>
                    </div>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      gap: '12px',
                      alignItems: 'center',
                      padding: '9px 0',
                      borderBottom: '1px solid rgba(255,255,255,0.12)',
                    }}
                  >
                    <span
                      style={{
                        width: '44px',
                        textAlign: 'center',
                        border: '1px solid rgba(255,255,255,0.12)',
                        borderRadius: '8px',
                        padding: '4px 0',
                        flex: 'none',
                      }}
                    >
                      <span style={{ display: 'block', fontSize: '10px', fontWeight: '700', color: '#F2B8C1' }}>
                        JAN
                      </span>
                      <span style={{ display: 'block', fontSize: '16px', fontWeight: '900' }}>04</span>
                    </span>
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Joining day</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Chennai plant · report at 08:30</div>
                    </div>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      gap: '12px',
                      alignItems: 'center',
                      padding: '9px 0',
                      borderBottom: '1px solid rgba(255,255,255,0.12)',
                    }}
                  >
                    <span
                      style={{
                        width: '44px',
                        textAlign: 'center',
                        border: '1px solid rgba(255,255,255,0.12)',
                        borderRadius: '8px',
                        padding: '4px 0',
                        flex: 'none',
                      }}
                    >
                      <span style={{ display: 'block', fontSize: '10px', fontWeight: '700', color: '#F2B8C1' }}>
                        JAN
                      </span>
                      <span style={{ display: 'block', fontSize: '16px', fontWeight: '900' }}>05</span>
                    </span>
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Induction week</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Safety, tools and quality system</div>
                    </div>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Scores at a glance</h2>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '6px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>Online test</span>
                      <strong>84%</strong>
                    </div>
                    <div style={{ height: '8px', borderRadius: '999px', background: 'rgba(255,255,255,0.065)' }}>
                      <div style={{ height: '8px', borderRadius: '999px', background: '#7B2D36', width: '84%' }} />
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '6px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>Talent Acquisition screening</span>
                      <strong>80%</strong>
                    </div>
                    <div style={{ height: '8px', borderRadius: '999px', background: 'rgba(255,255,255,0.065)' }}>
                      <div style={{ height: '8px', borderRadius: '999px', background: '#7B2D36', width: '80%' }} />
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '6px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>Technical interview</span>
                      <strong>90%</strong>
                    </div>
                    <div style={{ height: '8px', borderRadius: '999px', background: 'rgba(255,255,255,0.065)' }}>
                      <div style={{ height: '8px', borderRadius: '999px', background: '#7B2D36', width: '90%' }} />
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '6px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>Certifications</span>
                      <strong>100%</strong>
                    </div>
                    <div style={{ height: '8px', borderRadius: '999px', background: 'rgba(255,255,255,0.065)' }}>
                      <div style={{ height: '8px', borderRadius: '999px', background: '#7B2D36', width: '100%' }} />
                    </div>
                  </div>
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '6px' }}>
                    Interview ratings shown as a percentage of 5 stars.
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Joining documents</h2>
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
                      <div style={{ fontSize: '13.5px', fontWeight: '700' }}>{'Identity & KYC'}</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>5 of 5 verified</div>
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
                      Verified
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
                      <div style={{ fontSize: '13.5px', fontWeight: '700' }}>Statutory forms</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>
                        Form 2 verified · Form 11, Form F in review
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: '700',
                        padding: '4px 9px',
                        borderRadius: '999px',
                        whiteSpace: 'nowrap',
                        background: 'rgba(242,193,78,0.14)',
                        color: '#F2C14E',
                      }}
                    >
                      In review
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
                      <div style={{ fontSize: '13.5px', fontWeight: '700' }}>Education</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>3 of 4 verified</div>
                    </div>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: '700',
                        padding: '4px 9px',
                        borderRadius: '999px',
                        whiteSpace: 'nowrap',
                        background: 'rgba(242,193,78,0.14)',
                        color: '#F2C14E',
                      }}
                    >
                      In review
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
                      <div style={{ fontSize: '13.5px', fontWeight: '700' }}>Work experience</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>3 of 4 verified</div>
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
                      Verified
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
                      <div style={{ fontSize: '13.5px', fontWeight: '700' }}>{'Bank & other'}</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Cheque re-upload needed</div>
                    </div>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: '700',
                        padding: '4px 9px',
                        borderRadius: '999px',
                        whiteSpace: 'nowrap',
                        background: 'rgba(201,71,90,0.18)',
                        color: '#F38B99',
                      }}
                    >
                      Re-upload
                    </span>
                  </div>
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '8px' }}>
                    13 of 18 required documents verified
                  </div>
                  <Link
                    to="/careers/documents"
                    style={{
                      height: '34px',
                      padding: '0 12px',
                      border: 'none',
                      background: '#7B2D36',
                      color: '#FFFFFF',
                      borderRadius: '8px',
                      font: '700 12.5px Lato, sans-serif',
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                      display: 'inline-flex',
                      alignItems: 'center',
                      textDecoration: 'none',
                      marginTop: '10px',
                    }}
                  >
                    Open documents
                  </Link>
                </section>
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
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
                    gridColumn: 'span 2',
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Activity log</h2>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      gap: '12px',
                      padding: '9px 0',
                      borderBottom: '1px solid rgba(255,255,255,0.12)',
                    }}
                  >
                    <div style={{ flex: '1' }}>
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Re-upload requested</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>
                        Bank / tax details · cheque image blurred
                      </div>
                    </div>
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA', whiteSpace: 'nowrap' }}>8 Dec · 09:20</span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      gap: '12px',
                      padding: '9px 0',
                      borderBottom: '1px solid rgba(255,255,255,0.12)',
                    }}
                  >
                    <div style={{ flex: '1' }}>
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Document verified</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Address proof</div>
                    </div>
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA', whiteSpace: 'nowrap' }}>8 Dec · 09:14</span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      gap: '12px',
                      padding: '9px 0',
                      borderBottom: '1px solid rgba(255,255,255,0.12)',
                    }}
                  >
                    <div style={{ flex: '1' }}>
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Document verified</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>ID proof</div>
                    </div>
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA', whiteSpace: 'nowrap' }}>5 Dec · 16:02</span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      gap: '12px',
                      padding: '9px 0',
                      borderBottom: '1px solid rgba(255,255,255,0.12)',
                    }}
                  >
                    <div style={{ flex: '1' }}>
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Offer accepted</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>
                        Offer OFF-2026-0412 · signed in the portal
                      </div>
                    </div>
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA', whiteSpace: 'nowrap' }}>27 Nov · 11:45</span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      gap: '12px',
                      padding: '9px 0',
                      borderBottom: '1px solid rgba(255,255,255,0.12)',
                    }}
                  >
                    <div style={{ flex: '1' }}>
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Offer issued</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Quality engineer · ₹7,20,000 CTC</div>
                    </div>
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA', whiteSpace: 'nowrap' }}>26 Nov · 17:30</span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      gap: '12px',
                      padding: '9px 0',
                      borderBottom: '1px solid rgba(255,255,255,0.12)',
                    }}
                  >
                    <div style={{ flex: '1' }}>
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Certification verified</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Six Sigma Green Belt</div>
                    </div>
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA', whiteSpace: 'nowrap' }}>25 Nov · 10:05</span>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Your recruiter</h2>
                  </div>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <span
                      style={{
                        width: '46px',
                        height: '46px',
                        borderRadius: '12px',
                        background: '#7B2D36',
                        color: '#FFFFFF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: '900',
                      }}
                    >
                      LV
                    </span>
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '14.5px' }}>Lakshmi Venkataraman</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Director – Human Resources</div>
                    </div>
                  </div>
                  <div style={{ fontSize: '13.5px', lineHeight: '1.55', margin: '12px 0' }}>
                    Questions about your offer, documents or joining? Message Talent Acquisition here. Replies within 1
                    working day.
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
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Email</span>
                    <strong style={{ fontSize: '13.5px', textAlign: 'right' }}>careers@zebrold.in</strong>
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
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Office hours</span>
                    <strong style={{ fontSize: '13.5px', textAlign: 'right' }}>Mon–Sat · 09:00–18:00</strong>
                  </div>
                  <Link
                    to="/careers/reviews"
                    style={{
                      height: '34px',
                      padding: '0 12px',
                      border: 'none',
                      background: '#7B2D36',
                      color: '#FFFFFF',
                      borderRadius: '8px',
                      font: '700 12.5px Lato, sans-serif',
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                      display: 'inline-flex',
                      alignItems: 'center',
                      textDecoration: 'none',
                      marginTop: '12px',
                    }}
                  >
                    Message Talent Acquisition
                  </Link>
                </section>
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Common questions</h2>
                  </div>
                  <div style={{ padding: '9px 0', borderBottom: '1px solid rgba(255,255,255,0.12)' }}>
                    <div style={{ fontWeight: '700', fontSize: '13.5px' }}>When do I get my Employee ID?</div>
                    <div style={{ fontSize: '13px', color: '#D9C8CB', marginTop: '3px', lineHeight: '1.5' }}>
                      {
                        'As soon as Talent Acquisition verifies all 18 required documents. It appears on Joining & System Access.'
                      }
                    </div>
                  </div>
                  <div style={{ padding: '9px 0', borderBottom: '1px solid rgba(255,255,255,0.12)' }}>
                    <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Can I change my joining date?</div>
                    <div style={{ fontSize: '13px', color: '#D9C8CB', marginTop: '3px', lineHeight: '1.5' }}>
                      Ask Talent Acquisition before 18 Dec. Changes need your manager’s approval.
                    </div>
                  </div>
                  <div style={{ padding: '9px 0', borderBottom: '1px solid rgba(255,255,255,0.12)' }}>
                    <div style={{ fontWeight: '700', fontSize: '13.5px' }}>What should I bring on day one?</div>
                    <div style={{ fontSize: '13px', color: '#D9C8CB', marginTop: '3px', lineHeight: '1.5' }}>
                      Original ID proof, two photos and safety shoes. Uniform is provided.
                    </div>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Life at the Chennai plant</h2>
                  </div>
                  <div style={{ fontSize: '13.5px', lineHeight: '1.6' }}>
                    Our Chennai plant assembles the M100A metro car. Quality engineers work in bays next to the line,
                    with a canteen, shift cabs and a training room on site.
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
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Shift</span>
                    <strong style={{ fontSize: '13.5px', textAlign: 'right' }}>General · 08:30–17:30</strong>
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
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Cab</span>
                    <strong style={{ fontSize: '13.5px', textAlign: 'right' }}>Route R-01 · Tambaram</strong>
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
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Canteen</span>
                    <strong style={{ fontSize: '13.5px', textAlign: 'right' }}>Breakfast and lunch · coupons</strong>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Before you join</h2>
                  </div>
                  <div style={{ display: 'flex', gap: '10px', padding: '6px 0', fontSize: '13.5px' }}>
                    <span style={{ color: '#5FD49B', fontWeight: '900' }}>✓</span>Read the safety induction notes
                  </div>
                  <div style={{ display: 'flex', gap: '10px', padding: '6px 0', fontSize: '13.5px' }}>
                    <span style={{ color: '#5FD49B', fontWeight: '900' }}>✓</span>Set up your bank account details
                  </div>
                  <div style={{ display: 'flex', gap: '10px', padding: '6px 0', fontSize: '13.5px' }}>
                    <span style={{ color: '#5FD49B', fontWeight: '900' }}>✓</span>Book your cab route in the Employees
                    portal after joining
                  </div>
                  <div style={{ display: 'flex', gap: '10px', padding: '6px 0', fontSize: '13.5px' }}>
                    <span style={{ color: '#5FD49B', fontWeight: '900' }}>✓</span>Bring original documents on day one
                  </div>
                </section>
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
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
                    <h2 style={{ fontSize: '15px', fontWeight: '900', margin: '0' }}>Recent activity</h2>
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
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Offer accepted</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                        Quality engineer · 27 Nov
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
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Document verified</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                        Address proof · 8 Dec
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
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Re-upload requested</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>Bank / tax details</div>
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
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Review received</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                        Technical interview · Pass
                      </div>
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
                  <h2 style={{ fontSize: '15px', fontWeight: '900', margin: '0 0 10px' }}>More pages</h2>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '8px' }}>
                    <Link
                      to="/careers/jobs"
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
                        <Icon name="briefcase" size={14} />
                      </span>
                      Open Roles
                    </Link>
                    <Link
                      to="/careers/apply"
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
                      Apply
                    </Link>
                    <Link
                      to="/careers/test-room"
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
                        <Icon name="clipboard-check" size={14} />
                      </span>
                      Test Room
                    </Link>
                    <Link
                      to="/careers/reviews"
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
                        <Icon name="chat" size={14} />
                      </span>
                      Reviews
                    </Link>
                    <Link
                      to="/careers/certifications"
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
                        <Icon name="award" size={14} />
                      </span>
                      Certifications
                    </Link>
                    <Link
                      to="/careers/offer"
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
                        <Icon name="file" size={14} />
                      </span>
                      {'Offer & Joining Agreements'}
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
                      TA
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
                      <div style={{ fontWeight: '700', fontSize: '14px' }}>Talent Acquisition team</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Replies within 1 working day</div>
                    </div>
                  </div>
                  <div style={{ fontSize: '13px', color: '#D9C8CB', lineHeight: '1.55' }}>
                    Ask a question about application status and get an answer in the portal chat. Most questions are
                    answered the same day.
                  </div>
                  <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
                    <Link
                      to="/careers/reviews"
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
                      Message the team
                    </Link>
                    <Link
                      to="/careers/status"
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
          </div>
        </div>
      </div>
    );
  }
}
