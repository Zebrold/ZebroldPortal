import { Component } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import { css } from '../../lib/css.js';
import { hiringFlow } from '../../lib/hiringFlow.js';
import { Rail, Sidebar, TopBar } from '../../components/shell/HR.jsx';

export default class HRCredentialsDesktop extends Component {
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
    this.state = { done: {}, rl: {}, tt: {} };
  }
  __rv() {
    const s = this.state;
    const tone = (v) => {
      const s = String(v).toLowerCase();
      const has = (a) => a.some((w) => s === w || s.indexOf(w) === 0);
      if (
        has([
          'rejected',
          'late',
          'failed',
          'blocked',
          'suspended',
          'overdue',
          'high',
          'critical',
          'expired',
          'declined',
          'down',
          'absent',
          'removed',
          'error',
          'major',
          'off',
          'not selected',
          'withdrawn',
          'cancelled',
          'at risk',
          're-upload',
          'lost',
          'fail',
          'busy',
          'exception',
          'escalated',
        ])
      )
        return 'background: rgba(201,71,90,0.18); color: #F38B99';
      if (
        has([
          'approved',
          'done',
          'active',
          'passed',
          'verified',
          'paid',
          'on track',
          'released',
          'completed',
          'accepted',
          'signed',
          'selected',
          'connected',
          'healthy',
          'ok',
          'up',
          'live',
          'published',
          'present',
          'granted',
          'closed',
          'resolved',
          'enabled',
          'shortlisted',
          'joined',
          'issued',
          'in stock',
          'valid',
          'sent',
          'read',
          'running',
          'success',
          'on',
          'hired',
          'online',
          'active',
          'driver assigned',
          'redeemed',
          'printed',
          'synced',
          'credentials issued',
          'pass',
        ])
      )
        return 'background: rgba(43,172,118,0.16); color: #5FD49B';
      if (
        has([
          'waiting',
          'pending',
          'review',
          'draft',
          'open',
          'due',
          'in progress',
          'scheduled',
          'medium',
          'minor',
          'new',
          'requested',
          'planned',
          'warning',
          'needs',
          'checking',
          'notice',
          'unread',
          'degraded',
          'partial',
          'queued',
          'to do',
          'on hold',
          'under review',
          'test completed',
          'certification check',
          'offer issued',
          'applied',
          'in review',
          'away',
          'half-day',
          'missing punch',
          'changes requested',
          'in meeting',
          'locked',
          'not started',
          'expiring',
        ])
      )
        return 'background: rgba(242,193,78,0.14); color: #F2C14E';
      return 'background: rgba(255,255,255,0.065); color: #CDBBBE';
    };
    const pill = (v) =>
      'font-size: 11px; font-weight: 700; padding: 4px 9px; border-radius: 999px; white-space: nowrap; ' + tone(v);
    const chip = (on) =>
      'height: 34px; padding: 0 12px; border-radius: 8px; cursor: pointer; font: 700 12.5px Lato, sans-serif; ' +
      (on
        ? 'background: #7B2D36; color: #FFFFFF; border: 1px solid rgba(255,255,255,0.4)'
        : 'background: rgba(255,255,255,0.065); color: #E3D3D6; border: 1px solid rgba(255,255,255,0.12)');
    const val = (e) => (e && e.target ? e.target.value : '');

    const C = [
      ['Leena F.', 'CAD designer', 'Engineering & Design', true, 18, 18, 'ZB-00152', 'Zb#2Lf-9mW'],
      ['Rahul Kumar', 'Quality engineer', 'Quality & Testing', true, 13, 18, 'ZB-00151', 'Zb#7Rk-4qT'],
      ['Jonas M.', 'Electrical design engineer', 'Engineering & Design', false, 1, 18, 'ZB-00153', 'Zb#5Jm-1xP'],
    ];
    const RO = ['Employee', 'Manager', 'Department Head', 'HR', 'Executive'];
    return {
      rows: C.map((c, i) => {
        const ready = c[3] && c[4] === c[5];
        const d = s.done[i];
        return {
          n: c[0],
          role: c[1] + ' · ' + c[2],
          offer: c[3] ? 'Offer accepted' : 'Offer not accepted yet',
          os: pill(c[3] ? 'Accepted' : 'Pending'),
          docs: c[4] + ' of ' + c[5] + ' required documents verified',
          ds: pill(c[4] === c[5] ? 'Verified' : 'Pending'),
          ready: ready && !d,
          notReady: !ready,
          why: !c[3]
            ? 'Waiting for the candidate to accept the offer.'
            : 'Waiting for ' + (c[5] - c[4]) + ' required document(s) to be verified.',
          go: () => this.setState({ done: Object.assign({}, s.done, { [i]: true }) }),
          done: !!d,
          id: c[6],
          pw: c[7],
          roles: RO.map((x) => ({
            label: x,
            pick: () => this.setState({ rl: Object.assign({}, s.rl, { [i]: x }) }),
            style: chip((s.rl[i] || 'Employee') === x),
          })),
          tt: s.tt[i] !== undefined ? s.tt[i] : c[1],
          onTt: (e) => this.setState({ tt: Object.assign({}, s.tt, { [i]: val(e) }) }),
          roleTxt: (s.rl[i] || 'Employee') + ' · ' + (s.tt[i] !== undefined ? s.tt[i] : c[1]),
        };
      }),
      issued: Object.keys(s.done).length + ' issued this session',
    };
  }
  renderVals() {
    const v = hiringFlow.hook(this, this.__rv ? this.__rv() : {}, 'HrCredentials', false);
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
        <TopBar active="Credentials" />
        <div style={{ flex: '1', display: 'flex', flexWrap: 'wrap', padding: '0 8px 8px 0', minHeight: '0' }}>
          <Rail active="Credentials" v={v} />
          <Sidebar active="Credentials" v={v} />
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
                <span style={{ fontSize: '22px', fontWeight: '900' }}>Employee Credentials</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
                <Link
                  to="/employee/chat"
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
                to="/employee/chat"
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
                Discuss
              </Link>
              <Link
                to="/hr/document-verification"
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
                    Employee Credentials
                  </h1>
                  <div style={{ fontSize: '13px', color: '#B9A6AA', marginTop: '4px' }}>
                    Final step: offer accepted + documents verified → approve and generate the Employee ID and password
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <Link
                    to="/hr/roles"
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
                    {'Roles & titles'}
                  </Link>
                  <Link
                    to="/hr/document-verification"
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
                    Document verification
                  </Link>
                </div>
              </div>
              {v.zbHere ? (
                <section
                  style={{
                    background: 'rgba(123,45,54,0.22)',
                    border: '1px solid rgba(242,184,193,0.3)',
                    borderRadius: '18px',
                    padding: '14px 18px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '12px',
                    flexWrap: 'wrap',
                    flex: 'none',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '0.12em', color: '#F2B8C1' }}>
                      HIRING TASK FOR YOU · {v.zbPctT} DONE
                    </div>
                    <div style={{ fontSize: '14px', fontWeight: '800', color: '#F5ECEE', marginTop: '4px' }}>
                      {v.zbWho}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={v.zbAct}
                    style={{
                      height: '38px',
                      padding: '0 16px',
                      border: 'none',
                      borderRadius: '999px',
                      background: '#7B2D36',
                      color: '#FFFFFF',
                      font: '800 13px Lato, sans-serif',
                      cursor: 'pointer',
                    }}
                  >
                    {v.zbActL}
                  </button>
                </section>
              ) : null}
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Ready</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    1
                  </div>
                  <div style={{ fontSize: '12px', color: '#5FD49B', fontWeight: '700', marginTop: '4px' }}>
                    Leena F.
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Waiting on documents</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    1
                  </div>
                  <div style={{ fontSize: '12px', color: '#F2C14E', fontWeight: '700', marginTop: '4px' }}>
                    Rahul Kumar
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Waiting on offer</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    1
                  </div>
                  <div style={{ fontSize: '12px', color: '#F2C14E', fontWeight: '700', marginTop: '4px' }}>
                    Jonas M.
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Issued this month</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    3
                  </div>
                  <div style={{ fontSize: '12px', color: '#B9A6AA', fontWeight: '700', marginTop: '4px' }} />
                </div>
              </div>
              <div
                style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}
              >
                {v.rows.map((r, ix) => (
                  <section
                    key={ix}
                    style={{
                      background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '18px',
                      boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
                      padding: '18px',
                      minWidth: '0',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '10px',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '15px' }}>{r.n}</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{r.role}</div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <span style={css(`${r.os ?? ''}; align-self: flex-start`)}>{r.offer}</span>
                      <span style={css(`${r.ds ?? ''}; align-self: flex-start`)}>{r.docs}</span>
                    </div>
                    <div
                      style={{
                        borderTop: '1px solid #F1E8EA',
                        paddingTop: '10px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '8px',
                      }}
                    >
                      <div style={{ fontSize: '12px', fontWeight: '700', color: '#B9A6AA' }}>Access role</div>
                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                        {r.roles.map((x, jx) => (
                          <button key={jx} type="button" onClick={x.pick} style={css(x.style)}>
                            {x.label}
                          </button>
                        ))}
                      </div>
                      <label
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '6px',
                          fontSize: '13px',
                          fontWeight: '700',
                        }}
                      >
                        Role title on their profile
                        <input
                          value={r.tt ?? ''}
                          onInput={r.onTt}
                          placeholder="For example: Junior Developer"
                          style={{
                            height: '42px',
                            border: '1.5px solid rgba(255,255,255,0.12)',
                            borderRadius: '8px',
                            padding: '0 10px',
                            font: '14px Lato, sans-serif',
                            background: 'rgba(255,255,255,0.065)',
                            color: '#F5ECEE',
                          }}
                        />
                      </label>
                    </div>
                    {r.notReady ? (
                      <>
                        <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{r.why}</div>
                        <button
                          type="button"
                          disabled
                          style={{
                            height: '46px',
                            border: 'none',
                            background: '#7B2D36',
                            color: '#FFFFFF',
                            borderRadius: '8px',
                            font: '700 14px Lato, sans-serif',
                            padding: '0 18px',
                            opacity: '0.45',
                            cursor: 'not-allowed',
                          }}
                        >
                          {'Approve & Generate Employee Credentials'}
                        </button>
                      </>
                    ) : null}
                    {r.ready ? (
                      <button
                        type="button"
                        onClick={r.go}
                        style={{
                          height: '46px',
                          border: 'none',
                          background: '#7B2D36',
                          color: '#FFFFFF',
                          borderRadius: '8px',
                          font: '700 14px Lato, sans-serif',
                          cursor: 'pointer',
                          padding: '0 18px',
                        }}
                      >
                        {'Approve & Generate Employee Credentials'}
                      </button>
                    ) : null}
                    {r.done ? (
                      <div
                        style={{
                          padding: '10px 12px',
                          borderRadius: '8px',
                          background: 'rgba(43,172,118,0.16)',
                          color: '#5FD49B',
                          fontSize: '13px',
                          fontWeight: '700',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '4px',
                        }}
                      >
                        <span>
                          Employee ID {r.id} · temporary password {r.pw}
                        </span>
                        <span style={{ fontWeight: '400' }}>
                          Role: {r.roleTxt} · shown on their profile · digital ID card issued · food coupon wallet
                          activated · credentials shown in the Careers portal.
                        </span>
                      </div>
                    ) : null}
                  </section>
                ))}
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
                  <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>What happens when you approve</h2>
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
                  <span style={{ fontSize: '13.5px' }}>Identity record converted from Candidate to Employee</span>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: '700',
                      padding: '4px 9px',
                      borderRadius: '999px',
                      background: 'rgba(255,255,255,0.065)',
                      color: '#CDBBBE',
                    }}
                  >
                    Central Database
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
                  <span style={{ fontSize: '13.5px' }}>Employee ID and temporary password generated</span>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: '700',
                      padding: '4px 9px',
                      borderRadius: '999px',
                      background: 'rgba(255,255,255,0.065)',
                      color: '#CDBBBE',
                    }}
                  >
                    Permission engine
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
                  <span style={{ fontSize: '13.5px' }}>Digital ID card issued</span>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: '700',
                      padding: '4px 9px',
                      borderRadius: '999px',
                      background: 'rgba(255,255,255,0.065)',
                      color: '#CDBBBE',
                    }}
                  >
                    ID cards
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
                  <span style={{ fontSize: '13.5px' }}>Food coupon wallet activated · ₹2,200 per month</span>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: '700',
                      padding: '4px 9px',
                      borderRadius: '999px',
                      background: 'rgba(255,255,255,0.065)',
                      color: '#CDBBBE',
                    }}
                  >
                    Benefits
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
                  <span style={{ fontSize: '13.5px' }}>Credentials card unlocked in the Careers portal</span>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: '700',
                      padding: '4px 9px',
                      borderRadius: '999px',
                      background: 'rgba(255,255,255,0.065)',
                      color: '#CDBBBE',
                    }}
                  >
                    Careers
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
                  <span style={{ fontSize: '13.5px' }}>Event written to the audit log</span>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: '700',
                      padding: '4px 9px',
                      borderRadius: '999px',
                      background: 'rgba(255,255,255,0.065)',
                      color: '#CDBBBE',
                    }}
                  >
                    Audit
                  </span>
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
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Credentials issued</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>Leena F. → ZB-00152</div>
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
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Offer sent</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>Jonas M. · 6 Dec</div>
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
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Job published</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                        JB-1029 Assembly technician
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
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Cab request approved</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                        Night shift · Divya K.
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
                      to="/hr/dashboard"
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
                        <Icon name="home" size={14} />
                      </span>
                      HR Dashboard
                    </Link>
                    <Link
                      to="/hr/jobs"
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
                      Job Openings
                    </Link>
                    <Link
                      to="/hr/create-job"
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
                        <Icon name="plus" size={14} />
                      </span>
                      {'Create Job & Test'}
                    </Link>
                    <Link
                      to="/hr/candidates"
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
                      Candidate Pipeline
                    </Link>
                    <Link
                      to="/hr/reviews"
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
                      {'Evaluation & Reviews'}
                    </Link>
                    <Link
                      to="/hr/offers"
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
                      Offer Letters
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
                      <div style={{ fontWeight: '700', fontSize: '14px' }}>HR Director</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Escalations · same day</div>
                    </div>
                  </div>
                  <div style={{ fontSize: '13px', color: '#D9C8CB', lineHeight: '1.55' }}>
                    Ask a question about employee credentials and get an answer in the portal chat. Most questions are
                    answered the same day.
                  </div>
                  <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
                    <Link
                      to="/employee/chat"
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
                      to="/hr/dashboard"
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
