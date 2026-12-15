import { Component } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import { hiringFlow } from '../../lib/hiringFlow.js';
import { Rail, Sidebar, TopBar } from '../../components/shell/Careers.jsx';

export default class CareersCredentialsDesktop extends Component {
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
    this.state = { unlocked: false, show: false, copied: '', note: '' };
  }
  __rv() {
    const s = this.state;

    return {
      locked: !s.unlocked,
      unlocked: s.unlocked,
      preview: () => this.setState({ unlocked: true }),
      pw: s.show ? 'Zb#7Rk-4qT' : '••••••••••',
      toggle: () => this.setState({ show: !s.show }),
      tl: s.show ? 'Hide' : 'Show',
      copyId: () => this.setState({ copied: 'Employee ID copied' }),
      copyPw: () => this.setState({ copied: 'Password copied' }),
      copied: s.copied,
      copiedOn: !!s.copied,
      relock: () => this.setState({ unlocked: false, show: false, copied: '' }),
      note: s.note,
      noteOn: !!s.note,
      dir: () => this.setState({ note: 'Directions opened in your maps app · about 45 min from Kukatpally.' }),
      cal: () => this.setState({ note: 'Added to your calendar: Joining day, Mon 4 Jan 2027, 09:00 IST.' }),
      pass: () => this.setState({ note: 'Joining pass downloaded (PDF with QR code).' }),
    };
  }
  renderVals() {
    const v = hiringFlow.hook(this, this.__rv ? this.__rv() : {}, 'CareersCredentials', false);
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
          <Rail active="Credentials" />
          <Sidebar active="Credentials" />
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
                  <Icon name="key" size={17} />
                </span>
                <span style={{ fontSize: '22px', fontWeight: '900' }}>{'Joining & System Access'}</span>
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
                    {'Joining & System Access'}
                  </h1>
                  <div style={{ fontSize: '13px', color: '#B9A6AA', marginTop: '4px' }}>
                    Where and when to report on your first day, your verification status, and the sign-in details you
                    will receive
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <Link
                    to="/careers/documents"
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
                    Onboarding documents
                  </Link>
                  <Link
                    to="/careers/status"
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
                    Application status
                  </Link>
                </div>
              </div>
              <section
                style={{
                  borderRadius: '16px',
                  overflow: 'hidden',
                  border: '1px solid rgba(255,255,255,0.12)',
                  background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                }}
              >
                <div
                  style={{
                    background:
                      'linear-gradient(120deg, rgba(94,30,39,0.85), rgba(123,45,54,0.62) 60%, rgba(164,74,85,0.45))',
                    color: '#FFFFFF',
                    padding: '22px 24px 0',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '12px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '12px', fontWeight: '900', letterSpacing: '0.14em', opacity: '0.85' }}>
                        YOUR REPORTING DETAILS
                      </div>
                      <div style={{ fontSize: '24px', fontWeight: '900', marginTop: '4px' }}>
                        Welcome to Zebrold IHL, Rahul
                      </div>
                    </div>
                    <span
                      style={{
                        background: 'rgba(255,255,255,0.16)',
                        border: '1px solid rgba(255,255,255,0.35)',
                        borderRadius: '999px',
                        padding: '6px 12px',
                        fontSize: '12.5px',
                        fontWeight: '900',
                      }}
                    >
                      Quality Engineer · Grade E1
                    </span>
                  </div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                      margin: '18px -24px 0',
                      borderTop: '1px solid rgba(255,255,255,0.18)',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        gap: '14px',
                        alignItems: 'flex-start',
                        padding: '18px 20px',
                        borderRight: '1px solid rgba(255,255,255,0.18)',
                      }}
                    >
                      <span
                        style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '50%',
                          background: 'rgba(255,255,255,0.14)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flex: 'none',
                        }}
                      >
                        <Icon name="calendar-alt" strokeWidth={2.2} />
                      </span>
                      <div>
                        <div
                          style={{
                            fontSize: '11.5px',
                            fontWeight: '900',
                            letterSpacing: '0.1em',
                            opacity: '0.8',
                            textTransform: 'uppercase',
                          }}
                        >
                          Date
                        </div>
                        <div style={{ fontSize: '20px', fontWeight: '900', marginTop: '4px' }}>
                          Monday, 4 January 2027
                        </div>
                        <div style={{ fontSize: '13px', opacity: '0.85', marginTop: '2px' }}>Your joining day</div>
                      </div>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        gap: '14px',
                        alignItems: 'flex-start',
                        padding: '18px 20px',
                        borderRight: '1px solid rgba(255,255,255,0.18)',
                      }}
                    >
                      <span
                        style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '50%',
                          background: 'rgba(255,255,255,0.14)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flex: 'none',
                        }}
                      >
                        <Icon name="clock-alt" strokeWidth={2.2} />
                      </span>
                      <div>
                        <div
                          style={{
                            fontSize: '11.5px',
                            fontWeight: '900',
                            letterSpacing: '0.1em',
                            opacity: '0.8',
                            textTransform: 'uppercase',
                          }}
                        >
                          Reporting time
                        </div>
                        <div style={{ fontSize: '20px', fontWeight: '900', marginTop: '4px' }}>09:00 AM IST</div>
                        <div style={{ fontSize: '13px', opacity: '0.85', marginTop: '2px' }}>
                          Please arrive by 08:45 for the gate pass
                        </div>
                      </div>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        gap: '14px',
                        alignItems: 'flex-start',
                        padding: '18px 20px',
                        borderRight: '1px solid rgba(255,255,255,0.18)',
                      }}
                    >
                      <span
                        style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '50%',
                          background: 'rgba(255,255,255,0.14)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flex: 'none',
                        }}
                      >
                        <Icon name="person-outline" strokeWidth={2.2} />
                      </span>
                      <div>
                        <div
                          style={{
                            fontSize: '11.5px',
                            fontWeight: '900',
                            letterSpacing: '0.1em',
                            opacity: '0.8',
                            textTransform: 'uppercase',
                          }}
                        >
                          Report to
                        </div>
                        <div style={{ fontSize: '20px', fontWeight: '900', marginTop: '4px' }}>
                          Lakshmi Venkataraman
                        </div>
                        <div style={{ fontSize: '13px', opacity: '0.85', marginTop: '2px' }}>
                          Director – Human Resources
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.3fr) minmax(0, 1fr)', gap: '0' }}>
                  <div style={{ padding: '22px 24px', display: 'flex', gap: '14px', borderRight: '1px solid #F0E6E8' }}>
                    <span
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        background: 'rgba(255,255,255,0.065)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flex: 'none',
                      }}
                    >
                      <Icon name="pin-small" strokeWidth={2.2} />
                    </span>
                    <div>
                      <div
                        style={{
                          fontSize: '11.5px',
                          fontWeight: '900',
                          letterSpacing: '0.1em',
                          color: '#F2B8C1',
                          textTransform: 'uppercase',
                        }}
                      >
                        Reporting address
                      </div>
                      <div style={{ fontSize: '15px', lineHeight: '1.65', marginTop: '6px', fontWeight: '700' }}>
                        Zebrold International Holdings Limited · Hyderabad Plant
                        <br />
                        {'Block A, HR & Administration, Ground Floor'}
                        <br />
                        Plot 14, TSIIC Industrial Park, Shamshabad
                        <br />
                        Hyderabad, Telangana 501218
                      </div>
                      <div style={{ fontSize: '13px', color: '#B9A6AA', marginTop: '6px' }}>
                        Landmark: 2 km from Rajiv Gandhi International Airport, opposite the TSIIC water tower. Visitor
                        parking at Gate 2.
                      </div>
                      <div style={{ display: 'flex', gap: '8px', marginTop: '12px', flexWrap: 'wrap' }}>
                        <button
                          type="button"
                          onClick={v.dir}
                          style={{
                            height: '34px',
                            padding: '0 12px',
                            border: '1px solid rgba(255,255,255,0.12)',
                            background: 'rgba(255,255,255,0.065)',
                            color: '#F5ECEE',
                            borderRadius: '8px',
                            font: '700 12.5px Lato, sans-serif',
                            cursor: 'pointer',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          Get directions
                        </button>
                        <button
                          type="button"
                          onClick={v.cal}
                          style={{
                            height: '34px',
                            padding: '0 12px',
                            border: '1px solid rgba(255,255,255,0.12)',
                            background: 'rgba(255,255,255,0.065)',
                            color: '#F5ECEE',
                            borderRadius: '8px',
                            font: '700 12.5px Lato, sans-serif',
                            cursor: 'pointer',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          Add to calendar
                        </button>
                        <button
                          type="button"
                          onClick={v.pass}
                          style={{
                            height: '34px',
                            padding: '0 12px',
                            border: '1px solid rgba(255,255,255,0.12)',
                            background: 'rgba(255,255,255,0.065)',
                            color: '#F5ECEE',
                            borderRadius: '8px',
                            font: '700 12.5px Lato, sans-serif',
                            cursor: 'pointer',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          Download joining pass
                        </button>
                      </div>
                      {v.noteOn ? (
                        <div
                          style={{
                            padding: '10px 12px',
                            borderRadius: '8px',
                            background: 'rgba(43,172,118,0.16)',
                            color: '#5FD49B',
                            fontSize: '13px',
                            fontWeight: '700',
                          }}
                        >
                          {v.note}
                        </div>
                      ) : null}
                    </div>
                  </div>
                  <div style={{ padding: '22px 24px' }}>
                    <div
                      style={{
                        fontSize: '11.5px',
                        fontWeight: '900',
                        letterSpacing: '0.1em',
                        color: '#F2B8C1',
                        textTransform: 'uppercase',
                      }}
                    >
                      On arrival
                    </div>
                    <p
                      style={{
                        margin: '0 0 12px',
                        fontSize: '14.5px',
                        lineHeight: '1.75',
                        color: '#F5ECEE',
                        marginTop: '8px',
                      }}
                    >
                      Show this page or your joining pass at Gate 2. Security will call Talent Acquisition, who will
                      collect you and take you to Block A. Your day starts with document checks, a photo for your ID
                      card and the plant safety induction.
                    </p>
                    <p style={{ fontSize: '14.5px', lineHeight: '1.75', color: '#F5ECEE', margin: '0' }}>
                      Your manager, <strong>Meera J.</strong>, will meet you after lunch to introduce your team and plan
                      your first week. The day ends at 17:30. A company cab drops you home on route R-01.
                    </p>
                  </div>
                </div>
              </section>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Access status</h2>
                  </div>
                  <div style={{ position: 'relative', display: 'flex', margin: '4px 0 16px' }}>
                    <div
                      style={{
                        position: 'absolute',
                        left: '10%',
                        right: '10%',
                        top: '12px',
                        height: '3px',
                        background: 'linear-gradient(90deg, #1E6B45 0 40%, #E8DEE0 40% 100%)',
                      }}
                    />
                    <div
                      style={{
                        flex: '1',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '6px',
                        position: 'relative',
                      }}
                    >
                      <span
                        style={{
                          width: '26px',
                          height: '26px',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '12px',
                          fontWeight: '900',
                          zIndex: '1',
                          background: '#1E6B45',
                          color: '#FFFFFF',
                        }}
                      >
                        ✓
                      </span>
                      <span style={{ fontSize: '12px', fontWeight: '700', textAlign: 'center', color: '#F5ECEE' }}>
                        Offer signed
                      </span>
                    </div>
                    <div
                      style={{
                        flex: '1',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '6px',
                        position: 'relative',
                      }}
                    >
                      <span
                        style={{
                          width: '26px',
                          height: '26px',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '12px',
                          fontWeight: '900',
                          zIndex: '1',
                          background: '#1E6B45',
                          color: '#FFFFFF',
                        }}
                      >
                        ✓
                      </span>
                      <span style={{ fontSize: '12px', fontWeight: '700', textAlign: 'center', color: '#F5ECEE' }}>
                        Documents uploaded
                      </span>
                    </div>
                    <div
                      style={{
                        flex: '1',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '6px',
                        position: 'relative',
                      }}
                    >
                      <span
                        style={{
                          width: '26px',
                          height: '26px',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '12px',
                          fontWeight: '900',
                          zIndex: '1',
                          background: 'rgba(255,255,255,0.065)',
                          border: '2.5px solid #C9475A',
                          color: '#F2B8C1',
                        }}
                      >
                        3
                      </span>
                      <span style={{ fontSize: '12px', fontWeight: '700', textAlign: 'center', color: '#F5ECEE' }}>
                        Talent Acquisition verification
                      </span>
                    </div>
                    <div
                      style={{
                        flex: '1',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '6px',
                        position: 'relative',
                      }}
                    >
                      <span
                        style={{
                          width: '26px',
                          height: '26px',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '12px',
                          fontWeight: '900',
                          zIndex: '1',
                          background: 'rgba(255,255,255,0.065)',
                          border: '2px solid #D9CED1',
                          color: '#A8969A',
                        }}
                      >
                        4
                      </span>
                      <span style={{ fontSize: '12px', fontWeight: '700', textAlign: 'center', color: '#A8969A' }}>
                        Access issued
                      </span>
                    </div>
                    <div
                      style={{
                        flex: '1',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '6px',
                        position: 'relative',
                      }}
                    >
                      <span
                        style={{
                          width: '26px',
                          height: '26px',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '12px',
                          fontWeight: '900',
                          zIndex: '1',
                          background: 'rgba(255,255,255,0.065)',
                          border: '2px solid #D9CED1',
                          color: '#A8969A',
                        }}
                      >
                        5
                      </span>
                      <span style={{ fontSize: '12px', fontWeight: '700', textAlign: 'center', color: '#A8969A' }}>
                        First sign-in
                      </span>
                    </div>
                  </div>
                  <p style={{ margin: '0 0 12px', fontSize: '14.5px', lineHeight: '1.75', color: '#F5ECEE' }}>
                    Your access is created the moment Talent Acquisition finishes verifying your documents. Four of six
                    checks are complete; one item needs a fresh upload. Once that is done, verification usually takes
                    one working day.
                  </p>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '12px 0',
                      borderBottom: '1px solid rgba(255,255,255,0.12)',
                    }}
                  >
                    <span
                      style={{
                        width: '30px',
                        height: '30px',
                        borderRadius: '50%',
                        background: 'rgba(43,172,118,0.16)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flex: 'none',
                      }}
                    >
                      <Icon name="check" size={15} color="#5FD49B" strokeWidth={2.2} />
                    </span>
                    <div style={{ flex: '1', minWidth: '0' }}>
                      <div style={{ fontWeight: '700', fontSize: '14px' }}>{'Offer & agreements'}</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '1px' }}>
                        Accepted and signed on 27 Nov 2026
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
                      Done
                    </span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '12px 0',
                      borderBottom: '1px solid rgba(255,255,255,0.12)',
                    }}
                  >
                    <span
                      style={{
                        width: '30px',
                        height: '30px',
                        borderRadius: '50%',
                        background: 'rgba(43,172,118,0.16)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flex: 'none',
                      }}
                    >
                      <Icon name="check" size={15} color="#5FD49B" strokeWidth={2.2} />
                    </span>
                    <div style={{ flex: '1', minWidth: '0' }}>
                      <div style={{ fontWeight: '700', fontSize: '14px' }}>{'Identity & KYC'}</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '1px' }}>
                        Aadhaar, PAN, address proof and photos verified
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
                      Verified
                    </span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '12px 0',
                      borderBottom: '1px solid rgba(255,255,255,0.12)',
                    }}
                  >
                    <span
                      style={{
                        width: '30px',
                        height: '30px',
                        borderRadius: '50%',
                        background: 'rgba(242,193,78,0.14)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flex: 'none',
                      }}
                    >
                      <Icon name="clock-alt" size={15} color="#F2C14E" strokeWidth={2.2} />
                    </span>
                    <div style={{ flex: '1', minWidth: '0' }}>
                      <div style={{ fontWeight: '700', fontSize: '14px' }}>Statutory forms</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '1px' }}>
                        Form 2 verified · Form 11 and Form F in review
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
                      alignItems: 'center',
                      gap: '12px',
                      padding: '12px 0',
                      borderBottom: '1px solid rgba(255,255,255,0.12)',
                    }}
                  >
                    <span
                      style={{
                        width: '30px',
                        height: '30px',
                        borderRadius: '50%',
                        background: 'rgba(242,193,78,0.14)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flex: 'none',
                      }}
                    >
                      <Icon name="clock-alt" size={15} color="#F2C14E" strokeWidth={2.2} />
                    </span>
                    <div style={{ flex: '1', minWidth: '0' }}>
                      <div style={{ fontWeight: '700', fontSize: '14px' }}>Education</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '1px' }}>
                        Degree verified · mark sheets in review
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
                      alignItems: 'center',
                      gap: '12px',
                      padding: '12px 0',
                      borderBottom: '1px solid rgba(255,255,255,0.12)',
                    }}
                  >
                    <span
                      style={{
                        width: '30px',
                        height: '30px',
                        borderRadius: '50%',
                        background: 'rgba(43,172,118,0.16)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flex: 'none',
                      }}
                    >
                      <Icon name="check" size={15} color="#5FD49B" strokeWidth={2.2} />
                    </span>
                    <div style={{ flex: '1', minWidth: '0' }}>
                      <div style={{ fontWeight: '700', fontSize: '14px' }}>Work experience</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '1px' }}>
                        Relieving and experience letters verified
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
                      Verified
                    </span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '12px 0',
                      borderBottom: '1px solid rgba(255,255,255,0.12)',
                    }}
                  >
                    <span
                      style={{
                        width: '30px',
                        height: '30px',
                        borderRadius: '50%',
                        background: 'rgba(201,71,90,0.18)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flex: 'none',
                      }}
                    >
                      <Icon name="alert" size={15} color="#F38B99" strokeWidth={2.2} />
                    </span>
                    <div style={{ flex: '1', minWidth: '0' }}>
                      <div style={{ fontWeight: '700', fontSize: '14px' }}>Bank details</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '1px' }}>
                        Cancelled cheque is blurred · upload a clear scan
                      </div>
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
                      }}
                    >
                      Re-upload
                    </Link>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Your sign-in details</h2>
                  </div>
                  <p style={{ margin: '0 0 12px', fontSize: '14.5px', lineHeight: '1.75', color: '#F5ECEE' }}>
                    These are the only details you need on day one. They open the Employees portal, your official email
                    and your digital ID card.
                  </p>
                  {v.locked ? (
                    <>
                      <div
                        style={{
                          background: 'rgba(255,255,255,0.065)',
                          border: '1px solid rgba(255,255,255,0.12)',
                          borderRadius: '8px',
                          boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
                          overflow: 'hidden',
                        }}
                      >
                        <div
                          style={{
                            background: '#2E2427',
                            color: '#FFFFFF',
                            padding: '14px 18px',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                          }}
                        >
                          <strong style={{ letterSpacing: '0.12em', fontSize: '13px' }}>ZEBROLD IHL</strong>
                          <span style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '0.1em', opacity: '0.8' }}>
                            SYSTEM ACCESS
                          </span>
                        </div>
                        <div style={{ padding: '4px 18px 16px' }}>
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              gap: '12px',
                              padding: '13px 0',
                              borderBottom: '1px solid rgba(255,255,255,0.12)',
                            }}
                          >
                            <span style={{ fontSize: '13px', color: '#B9A6AA' }}>Employee ID</span>
                            <span style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                              <span
                                style={{
                                  fontSize: '15px',
                                  fontWeight: '900',
                                  letterSpacing: '0.05em',
                                  color: '#A8969A',
                                }}
                              >
                                ZB-•••••
                              </span>
                            </span>
                          </div>
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              gap: '12px',
                              padding: '13px 0',
                              borderBottom: '1px solid rgba(255,255,255,0.12)',
                            }}
                          >
                            <span style={{ fontSize: '13px', color: '#B9A6AA' }}>Official email</span>
                            <span style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                              <span
                                style={{
                                  fontSize: '15px',
                                  fontWeight: '900',
                                  letterSpacing: '0.05em',
                                  color: '#A8969A',
                                }}
                              >
                                •••••@zebrold.in
                              </span>
                            </span>
                          </div>
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              gap: '12px',
                              padding: '13px 0',
                              borderBottom: '1px solid rgba(255,255,255,0.12)',
                            }}
                          >
                            <span style={{ fontSize: '13px', color: '#B9A6AA' }}>Temporary password</span>
                            <span style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                              <span
                                style={{
                                  fontSize: '15px',
                                  fontWeight: '900',
                                  letterSpacing: '0.05em',
                                  color: '#A8969A',
                                }}
                              >
                                ••••••••••
                              </span>
                            </span>
                          </div>
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '8px',
                              marginTop: '12px',
                              fontSize: '13px',
                              fontWeight: '700',
                              color: '#F2B8C1',
                            }}
                          >
                            <Icon name="lock" size={15} strokeWidth={2} />
                            Issued after Talent Acquisition verification · also sent by SMS
                          </div>
                        </div>
                      </div>
                      <div style={{ marginTop: '12px', textAlign: 'right' }}>
                        <button
                          type="button"
                          onClick={v.preview}
                          style={{
                            border: 'none',
                            background: 'transparent',
                            padding: '0',
                            cursor: 'pointer',
                            font: '700 13px Lato, sans-serif',
                            color: '#F2B8C1',
                            textDecoration: 'underline',
                          }}
                        >
                          Preview issued access
                        </button>
                      </div>
                    </>
                  ) : null}
                  {v.unlocked ? (
                    <>
                      <div
                        style={{
                          display: 'flex',
                          gap: '12px',
                          alignItems: 'center',
                          padding: '12px 14px',
                          borderRadius: '10px',
                          background: 'rgba(43,172,118,0.16)',
                          marginBottom: '12px',
                        }}
                      >
                        <Icon name="shield-check" color="#5FD49B" strokeWidth={2} />
                        <div style={{ fontWeight: '900', color: '#5FD49B', fontSize: '13.5px' }}>
                          Documents verified · your access is ready
                        </div>
                      </div>
                      <div
                        style={{
                          background: 'rgba(255,255,255,0.065)',
                          border: '1px solid rgba(255,255,255,0.12)',
                          borderRadius: '8px',
                          boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
                          overflow: 'hidden',
                        }}
                      >
                        <div
                          style={{
                            background: '#2E2427',
                            color: '#FFFFFF',
                            padding: '14px 18px',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                          }}
                        >
                          <strong style={{ letterSpacing: '0.12em', fontSize: '13px' }}>ZEBROLD IHL</strong>
                          <span style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '0.1em', opacity: '0.8' }}>
                            SYSTEM ACCESS
                          </span>
                        </div>
                        <div style={{ padding: '4px 18px 16px' }}>
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              gap: '12px',
                              padding: '13px 0',
                              borderBottom: '1px solid rgba(255,255,255,0.12)',
                            }}
                          >
                            <span style={{ fontSize: '13px', color: '#B9A6AA' }}>Employee ID</span>
                            <span style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                              <strong style={{ fontSize: '18px', letterSpacing: '0.05em' }}>ZB-00151</strong>
                              <button
                                type="button"
                                onClick={v.copyId}
                                style={{
                                  height: '34px',
                                  padding: '0 12px',
                                  border: '1px solid rgba(255,255,255,0.12)',
                                  background: 'rgba(255,255,255,0.065)',
                                  color: '#F5ECEE',
                                  borderRadius: '8px',
                                  font: '700 12.5px Lato, sans-serif',
                                  cursor: 'pointer',
                                  whiteSpace: 'nowrap',
                                }}
                              >
                                Copy
                              </button>
                            </span>
                          </div>
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              gap: '12px',
                              padding: '13px 0',
                              borderBottom: '1px solid rgba(255,255,255,0.12)',
                            }}
                          >
                            <span style={{ fontSize: '13px', color: '#B9A6AA' }}>Official email</span>
                            <span style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                              <strong style={{ fontSize: '14px' }}>rahul.kumar@zebrold.in</strong>
                            </span>
                          </div>
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              gap: '12px',
                              padding: '13px 0',
                              borderBottom: '1px solid rgba(255,255,255,0.12)',
                            }}
                          >
                            <span style={{ fontSize: '13px', color: '#B9A6AA' }}>Temporary password</span>
                            <span style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                              <strong style={{ fontSize: '16px', fontFamily: 'monospace' }}>{v.pw}</strong>
                              <button
                                type="button"
                                onClick={v.toggle}
                                style={{
                                  height: '34px',
                                  padding: '0 12px',
                                  border: '1px solid rgba(255,255,255,0.12)',
                                  background: 'rgba(255,255,255,0.065)',
                                  color: '#F5ECEE',
                                  borderRadius: '8px',
                                  font: '700 12.5px Lato, sans-serif',
                                  cursor: 'pointer',
                                  whiteSpace: 'nowrap',
                                }}
                              >
                                {v.tl}
                              </button>
                              <button
                                type="button"
                                onClick={v.copyPw}
                                style={{
                                  height: '34px',
                                  padding: '0 12px',
                                  border: '1px solid rgba(255,255,255,0.12)',
                                  background: 'rgba(255,255,255,0.065)',
                                  color: '#F5ECEE',
                                  borderRadius: '8px',
                                  font: '700 12.5px Lato, sans-serif',
                                  cursor: 'pointer',
                                  whiteSpace: 'nowrap',
                                }}
                              >
                                Copy
                              </button>
                            </span>
                          </div>
                          {v.copiedOn ? (
                            <div style={{ fontSize: '12.5px', fontWeight: '700', color: '#5FD49B', marginTop: '10px' }}>
                              {v.copied}
                            </div>
                          ) : null}
                        </div>
                      </div>
                      <div
                        style={{
                          display: 'flex',
                          gap: '10px',
                          alignItems: 'center',
                          marginTop: '14px',
                          flexWrap: 'wrap',
                        }}
                      >
                        <Link
                          to="/logout?next=/employee/dashboard"
                          style={{
                            height: '46px',
                            border: 'none',
                            background: '#7B2D36',
                            color: '#FFFFFF',
                            borderRadius: '8px',
                            font: '700 14px Lato, sans-serif',
                            cursor: 'pointer',
                            padding: '0 22px',
                            display: 'inline-flex',
                            alignItems: 'center',
                            textDecoration: 'none',
                          }}
                        >
                          Sign in to the Employees portal
                        </Link>
                        <span style={{ flex: '1' }} />
                        <button
                          type="button"
                          onClick={v.relock}
                          style={{
                            border: 'none',
                            background: 'transparent',
                            padding: '0',
                            cursor: 'pointer',
                            font: '700 13px Lato, sans-serif',
                            color: '#F2B8C1',
                            textDecoration: 'underline',
                          }}
                        >
                          Back to locked view
                        </button>
                      </div>
                    </>
                  ) : null}
                </section>
              </div>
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
                  <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>How to use your access</h2>
                </div>
                <div
                  style={{
                    display: 'flex',
                    gap: '14px',
                    padding: '14px 0',
                    borderBottom: '1px solid rgba(255,255,255,0.12)',
                  }}
                >
                  <span
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      background: '#7B2D36',
                      color: '#FFFFFF',
                      fontSize: '12.5px',
                      fontWeight: '900',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flex: 'none',
                    }}
                  >
                    1
                  </span>
                  <div>
                    <h3 style={{ margin: '0 0 4px', fontSize: '15px', fontWeight: '900' }}>Before your joining day</h3>
                    <p style={{ fontSize: '14.5px', lineHeight: '1.75', color: '#F5ECEE', margin: '0' }}>
                      Watch for an SMS and an update on this page once Talent Acquisition has verified your documents.
                      Your Employee ID, official email address and a temporary password will appear in the sign-in panel
                      above. Save your Employee ID somewhere safe; you will use it in every company system, on payslips
                      and on your ID card.
                    </p>
                  </div>
                </div>
                <div
                  style={{
                    display: 'flex',
                    gap: '14px',
                    padding: '14px 0',
                    borderBottom: '1px solid rgba(255,255,255,0.12)',
                  }}
                >
                  <span
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      background: '#7B2D36',
                      color: '#FFFFFF',
                      fontSize: '12.5px',
                      fontWeight: '900',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flex: 'none',
                    }}
                  >
                    2
                  </span>
                  <div>
                    <h3 style={{ margin: '0 0 4px', fontSize: '15px', fontWeight: '900' }}>Your first sign-in</h3>
                    <p style={{ fontSize: '14.5px', lineHeight: '1.75', color: '#F5ECEE', margin: '0' }}>
                      Open the Employees portal and sign in with your Employee ID and the temporary password. It works
                      for 72 hours only. You will be asked straight away to choose your own password of at least 10
                      characters with a number and a symbol, and to set up two-step sign-in with the authenticator app
                      on your phone.
                    </p>
                  </div>
                </div>
                <div
                  style={{
                    display: 'flex',
                    gap: '14px',
                    padding: '14px 0',
                    borderBottom: '1px solid rgba(255,255,255,0.12)',
                  }}
                >
                  <span
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      background: '#7B2D36',
                      color: '#FFFFFF',
                      fontSize: '12.5px',
                      fontWeight: '900',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flex: 'none',
                    }}
                  >
                    3
                  </span>
                  <div>
                    <h3 style={{ margin: '0 0 4px', fontSize: '15px', fontWeight: '900' }}>
                      Using the Employees portal
                    </h3>
                    <p style={{ fontSize: '14.5px', lineHeight: '1.75', color: '#F5ECEE', margin: '0' }}>
                      My Home shows your shifts, attendance and tasks for the day. Clock in from My Home when you reach
                      the plant, check your cab route under Cab Services, and find your food coupon balance, insurance
                      card and leave balance under Benefits. Your digital ID card, with its QR code, opens the gates and
                      the canteen.
                    </p>
                  </div>
                </div>
                <div
                  style={{
                    display: 'flex',
                    gap: '14px',
                    padding: '14px 0',
                    borderBottom: '1px solid rgba(255,255,255,0.12)',
                  }}
                >
                  <span
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      background: '#7B2D36',
                      color: '#FFFFFF',
                      fontSize: '12.5px',
                      fontWeight: '900',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flex: 'none',
                    }}
                  >
                    4
                  </span>
                  <div>
                    <h3 style={{ margin: '0 0 4px', fontSize: '15px', fontWeight: '900' }}>Getting more access</h3>
                    <p style={{ fontSize: '14.5px', lineHeight: '1.75', color: '#F5ECEE', margin: '0' }}>
                      You start with only what every employee needs. Project folders, CAD software, the quality system
                      and ERP are added by your manager or by IT after your induction, based on your role. Ask for them
                      through Team Chat or raise an IT ticket; requests are normally approved within one working day.
                    </p>
                  </div>
                </div>
              </section>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Keeping your account safe</h2>
                  </div>
                  <p style={{ margin: '0 0 12px', fontSize: '14.5px', lineHeight: '1.75', color: '#F5ECEE' }}>
                    Your Employee ID and password are personal. Everything done under them, from approving a test report
                    to opening a drawing, is recorded in your name, so never share them, not even with IT or Talent
                    Acquisition. Neither team will ever ask for your password by phone, email or chat.
                  </p>
                  <p style={{ margin: '0 0 12px', fontSize: '14.5px', lineHeight: '1.75', color: '#F5ECEE' }}>
                    Lock your screen whenever you step away, sign out on shared computers on the shop floor, and do not
                    open links in emails that ask you to sign in. If you lose your phone or ID card, report it to the IT
                    service desk within one hour so it can be blocked.
                  </p>
                  <p style={{ fontSize: '14.5px', lineHeight: '1.75', color: '#F5ECEE', margin: '0' }}>
                    Forgot your password after joining? Use “Forgot password” on the sign-in page and a reset code is
                    sent to your registered mobile. After five wrong attempts your account locks for 15 minutes.
                  </p>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Bring on your joining day</h2>
                  </div>
                  <p style={{ margin: '0 0 12px', fontSize: '14.5px', lineHeight: '1.75', color: '#F5ECEE' }}>
                    Please carry the originals of every document you uploaded (ID, education and experience
                    certificates), your relieving letter, two passport-size photographs and a cancelled cheque. Wear
                    full trousers and closed shoes; safety shoes, a helmet and your uniform are issued at the plant.
                  </p>
                  <p style={{ fontSize: '14.5px', lineHeight: '1.75', color: '#F5ECEE', margin: '0' }}>
                    If you cannot join on 4 January, tell Talent Acquisition at least three working days before through
                    Questions on your offer page. The joining date can be moved once, by up to two weeks.
                  </p>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Need help?</h2>
                  </div>
                  <p style={{ margin: '0 0 12px', fontSize: '14.5px', lineHeight: '1.75', color: '#F5ECEE' }}>
                    For your joining date, documents or reporting details, contact <strong>Lakshmi Venkataraman</strong>
                    , Director – Human Resources, through the portal or at talent@zebrold.in. For sign-in problems after
                    joining, call the IT service desk on extension 4400 or raise a ticket from the Employees portal.
                  </p>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <Link
                      to="/careers/reviews"
                      style={{
                        height: '34px',
                        padding: '0 12px',
                        border: '1px solid rgba(255,255,255,0.12)',
                        background: 'rgba(255,255,255,0.065)',
                        color: '#F5ECEE',
                        borderRadius: '8px',
                        font: '700 12.5px Lato, sans-serif',
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                        display: 'inline-flex',
                        alignItems: 'center',
                        textDecoration: 'none',
                      }}
                    >
                      Message Talent Acquisition
                    </Link>
                    <Link
                      to="/careers/documents"
                      style={{
                        height: '34px',
                        padding: '0 12px',
                        border: '1px solid rgba(255,255,255,0.12)',
                        background: 'rgba(255,255,255,0.065)',
                        color: '#F5ECEE',
                        borderRadius: '8px',
                        font: '700 12.5px Lato, sans-serif',
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                        display: 'inline-flex',
                        alignItems: 'center',
                        textDecoration: 'none',
                      }}
                    >
                      Onboarding documents
                    </Link>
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
                      to="/careers/status"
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
                        <Icon name="trend" size={14} />
                      </span>
                      Application Status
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
                    {
                      'Ask a question about joining & system access and get an answer in the portal chat. Most questions are answered the same day.'
                    }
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
