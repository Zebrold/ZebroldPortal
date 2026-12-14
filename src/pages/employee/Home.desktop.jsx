import { Component } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import SmartLink from '../../components/SmartLink.jsx';
import { css } from '../../lib/css.js';
import { hiringFlow } from '../../lib/hiringFlow.js';
import { Rail, Sidebar, TopBar } from '../../components/shell/Employee.jsx';

export default class EmployeeHomeDesktop extends Component {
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
    this.state = { inAt: 0, acc: 0, log: [], read: {}, nf: 'All' };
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

    const now = () => new Date();
    const pad = (n) => String(n).padStart(2, '0');
    if (typeof window !== 'undefined' && !this.__tick)
      this.__tick = setInterval(() => this.setState({ __t: Date.now() }), 1000);
    const N = [
      [
        'Tasks',
        'New task assigned',
        'Re-torque bogie mount 3 · SN-118 · from K. Raman · due today',
        '07:42',
        '/employee/tasks',
      ],
      [
        'Messages',
        'K. Raman mentioned you in manufacturing-dept',
        '“please share the torque sheet template with the night shift”',
        '07:00',
        '/employee/chat',
      ],
      [
        'Approvals',
        'Missed-punch request approved',
        'Wed 2 Dec · logout 15:30 · approved by HR',
        'Yesterday',
        '/employee/attendance',
      ],
      [
        'Tasks',
        'Task returned for changes',
        'Jig trial readings · add photos of fixture 3',
        'Yesterday',
        '/employee/tasks',
      ],
      [
        'Projects',
        'Added to a project',
        'Line 2 tooling setup · access granted by K. Raman',
        '6 Dec',
        '/employee/projects',
      ],
      ['Messages', 'Meera J. sent you a file', 'QC-14_torque_template.xlsx', '5 Dec', '/employee/chat'],
      [
        'Benefits',
        'January food credit scheduled',
        '₹2,200 lands on 1 Jan · unused credit expires after 60 days',
        '5 Dec',
        '/employee/lifestyle',
      ],
    ];
    const NI = {
      Tasks: 'M9 11l3 3 8-8M20 12v7a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h11',
      Messages: 'M4 5h16v11H8l-4 4z',
      Approvals: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4',
      Projects: 'M3 7h6l2 2h10v10H3z',
      Benefits: 'M20 12v9H4v-9M2 7h20v5H2zM12 21V7M12 7c-2-4-6-4-6-1s6 1 6 1zm0 0c2-4 6-4 6-1s-6 1-6 1z',
    };
    const WEEK = 8 * 3600 + 10 * 60;
    const live = s.inAt ? Math.floor((Date.now() - s.inAt) / 1000) : 0;
    const today = s.acc + live;
    const hms = (t) => pad(Math.floor(t / 3600)) + ':' + pad(Math.floor(t / 60) % 60) + ':' + pad(t % 60);
    const hm = (t) => Math.floor(t / 3600) + ' h ' + pad(Math.floor(t / 60) % 60) + ' m';
    const clock = () => {
      const d = now();
      return pad(d.getHours()) + ':' + pad(d.getMinutes());
    };
    const unread = N.filter((n, i) => !s.read[i]).length;
    const icon = (d, c) =>
      'data:image/svg+xml;utf8,' +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="' +
          c +
          '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="' +
          d +
          '"/></svg>',
      );
    return {
      isIn: !!s.inAt,
      isOut: !s.inAt,
      clockIn: () => this.setState({ inAt: Date.now(), log: [['In', clock()]].concat(s.log) }),
      clockOut: () => this.setState({ inAt: 0, acc: today, log: [['Out', clock()]].concat(s.log) }),
      timer: hms(today),
      status: s.inAt ? 'Active' : 'Logged Out',
      statusSt: pill(s.inAt ? 'Active' : 'Logged Out'),
      punches: s.log.length ? s.log.map((l) => l[0] + ' ' + l[1]).join(' · ') : 'No punches yet today',
      k1: hm(today),
      k2: hm(WEEK + today),
      nfs: ['All', 'Tasks', 'Messages', 'Approvals', 'Projects', 'Benefits'].map((x) => ({
        label: x + (x === 'All' ? ' · ' + unread : ''),
        pick: () => this.setState({ nf: x }),
        style: chip(s.nf === x),
      })),
      notifs: N.map((n, i) => [n, i])
        .filter(([n]) => s.nf === 'All' || n[0] === s.nf)
        .map(([n, i]) => ({
          t: n[1],
          d: n[2],
          time: n[3],
          href: n[4],
          cat: n[0],
          ic: icon(NI[n[0]], '#FFFFFF'),
          unread: !s.read[i],
          st:
            'display: flex; gap: 12px; align-items: flex-start; padding: 11px 10px; border-radius: 10px; text-decoration: none; color: #F5ECEE; ' +
            (s.read[i] ? '' : 'background: rgba(255,255,255,0.065)'),
          mark: () => this.setState({ read: Object.assign({}, s.read, { [i]: true }) }),
        })),
      markAll: () => {
        const r = {};
        N.forEach((n, i) => {
          r[i] = true;
        });
        this.setState({ read: r });
      },
      unreadT: unread + ' unread',
    };
  }
  renderVals() {
    const v = hiringFlow.hook(this, this.__rv ? this.__rv() : {}, 'EmpHome', false);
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
          <Rail active="Home" v={v} />
          <Sidebar active="Home" v={v} />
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
                  <Icon name="home" size={17} />
                </span>
                <span style={{ fontSize: '22px', fontWeight: '900' }}>My Home</span>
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
                to="/employee/hr-records"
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
                    Dashboard
                  </h1>
                  <div style={{ fontSize: '13px', color: '#B9A6AA', marginTop: '4px' }}>
                    Your work at a glance · notifications, tasks, messages and schedule · Ananya Iyer · ZB-00142
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <Link
                    to="/employee/attendance"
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
                    {'Attendance & leave'}
                  </Link>
                  <Link
                    to="/employee/tasks"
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
                    Task board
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
                style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '12px' }}
              >
                <div
                  style={{
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '18px',
                    boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
                    padding: '14px 16px',
                    background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                  }}
                >
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Hours today</div>
                  <div style={{ fontSize: '22px', fontWeight: '900', color: '#F5ECEE', marginTop: '4px' }}>{v.k1}</div>
                  <div style={{ fontSize: '12px', color: '#B9A6AA', marginTop: '2px' }}>This week {v.k2}</div>
                </div>
                <div
                  style={{
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '18px',
                    boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
                    padding: '14px 16px',
                    background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                  }}
                >
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Tasks due today</div>
                  <div style={{ fontSize: '22px', fontWeight: '900', color: '#F38B99', marginTop: '4px' }}>2</div>
                  <div style={{ fontSize: '12px', color: '#B9A6AA', marginTop: '2px' }}>1 high priority</div>
                </div>
                <div
                  style={{
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '18px',
                    boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
                    padding: '14px 16px',
                    background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                  }}
                >
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Unread messages</div>
                  <div style={{ fontSize: '22px', fontWeight: '900', color: '#F5ECEE', marginTop: '4px' }}>5</div>
                  <div style={{ fontSize: '12px', color: '#B9A6AA', marginTop: '2px' }}>2 mentions</div>
                </div>
                <div
                  style={{
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '18px',
                    boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
                    padding: '14px 16px',
                    background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                  }}
                >
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Leave balance</div>
                  <div style={{ fontSize: '22px', fontWeight: '900', color: '#F5ECEE', marginTop: '4px' }}>10 days</div>
                  <div style={{ fontSize: '12px', color: '#B9A6AA', marginTop: '2px' }}>
                    Casual 5 · Sick 4 · Comp-off 1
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>
                      Work notifications · {v.unreadT}
                    </h2>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '10px',
                      flexWrap: 'wrap',
                      marginBottom: '8px',
                    }}
                  >
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {v.nfs.map((x, ix) => (
                        <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                          {x.label}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={v.markAll}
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
                      Mark all read
                    </button>
                  </div>
                  {v.notifs.map((n, ix) => (
                    <SmartLink key={ix} href={n.href} onClick={n.mark} style={css(n.st)}>
                      <span
                        style={{
                          width: '34px',
                          height: '34px',
                          borderRadius: '10px',
                          background: 'rgba(255,255,255,0.065)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flex: 'none',
                        }}
                      >
                        <img src={n.ic} alt="" style={{ width: '17px', height: '17px' }} />
                      </span>
                      <div style={{ flex: '1', minWidth: '0' }}>
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                          <strong style={{ fontSize: '13.5px' }}>{n.t}</strong>
                          {n.unread ? <></> : null}
                        </div>
                        <div style={{ fontSize: '12.5px', color: '#D9C8CB', marginTop: '2px' }}>{n.d}</div>
                        <div style={{ fontSize: '11.5px', color: '#8A7B7F', marginTop: '2px' }}>
                          {n.cat} · {n.time}
                        </div>
                      </div>
                      <span style={{ color: '#8A7B7F' }}>›</span>
                    </SmartLink>
                  ))}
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
                      <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Time clock</h2>
                    </div>
                    <div
                      style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}
                    >
                      <span style={{ fontSize: '30px', fontWeight: '900', fontVariantNumeric: 'tabular-nums' }}>
                        {v.timer}
                      </span>
                      <span style={css(v.statusSt)}>{v.status}</span>
                    </div>
                    <div style={{ fontSize: '12.5px', color: '#B9A6AA', margin: '4px 0 10px' }}>
                      Shift 06:00–15:30 · {v.punches}
                    </div>
                    {v.isOut ? (
                      <button
                        type="button"
                        onClick={v.clockIn}
                        style={{
                          padding: '0 12px',
                          border: 'none',
                          background: '#7B2D36',
                          color: '#FFFFFF',
                          borderRadius: '8px',
                          font: '700 12.5px Lato, sans-serif',
                          cursor: 'pointer',
                          whiteSpace: 'nowrap',
                          width: '100%',
                          height: '42px',
                        }}
                      >
                        Clock in
                      </button>
                    ) : null}
                    {v.isIn ? (
                      <button
                        type="button"
                        onClick={v.clockOut}
                        style={{
                          padding: '0 12px',
                          border: 'none',
                          color: '#FFFFFF',
                          borderRadius: '8px',
                          font: '700 12.5px Lato, sans-serif',
                          cursor: 'pointer',
                          whiteSpace: 'nowrap',
                          width: '100%',
                          height: '42px',
                          background: '#7B2D36',
                        }}
                      >
                        Clock out
                      </button>
                    ) : null}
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
                      <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Quick actions</h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                      <Link
                        to="/employee/attendance"
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          padding: '10px',
                          border: '1px solid rgba(255,255,255,0.12)',
                          borderRadius: '10px',
                          textDecoration: 'none',
                          color: '#F5ECEE',
                          fontSize: '13px',
                          fontWeight: '700',
                        }}
                      >
                        <Icon name="calendar" size={17} strokeWidth={2} />
                        Apply for leave
                      </Link>
                      <Link
                        to="/employee/lifestyle"
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          padding: '10px',
                          border: '1px solid rgba(255,255,255,0.12)',
                          borderRadius: '10px',
                          textDecoration: 'none',
                          color: '#F5ECEE',
                          fontSize: '13px',
                          fontWeight: '700',
                        }}
                      >
                        <Icon name="dining" size={17} strokeWidth={2} />
                        Meal voucher
                      </Link>
                      <Link
                        to="/employee/tasks"
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          padding: '10px',
                          border: '1px solid rgba(255,255,255,0.12)',
                          borderRadius: '10px',
                          textDecoration: 'none',
                          color: '#F5ECEE',
                          fontSize: '13px',
                          fontWeight: '700',
                        }}
                      >
                        <Icon name="plus" size={17} strokeWidth={2} />
                        New task update
                      </Link>
                      <Link
                        to="/employee/chat"
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          padding: '10px',
                          border: '1px solid rgba(255,255,255,0.12)',
                          borderRadius: '10px',
                          textDecoration: 'none',
                          color: '#F5ECEE',
                          fontSize: '13px',
                          fontWeight: '700',
                        }}
                      >
                        <Icon name="chat" size={17} strokeWidth={2} />
                        Message team
                      </Link>
                      <Link
                        to="/employee/id-card"
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          padding: '10px',
                          border: '1px solid rgba(255,255,255,0.12)',
                          borderRadius: '10px',
                          textDecoration: 'none',
                          color: '#F5ECEE',
                          fontSize: '13px',
                          fontWeight: '700',
                        }}
                      >
                        <Icon name="id-card" size={17} strokeWidth={2} />
                        My ID card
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
                      <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Your week</h2>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '6px 0' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                        <span>Mon 7 Dec</span>
                        <strong>7.9 h</strong>
                      </div>
                      <div style={{ height: '8px', borderRadius: '999px', background: 'rgba(255,255,255,0.065)' }}>
                        <div style={{ height: '8px', borderRadius: '999px', background: '#7B2D36', width: '79%' }} />
                      </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '6px 0' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                        <span>Tue 1 Dec</span>
                        <strong>8.1 h</strong>
                      </div>
                      <div style={{ height: '8px', borderRadius: '999px', background: 'rgba(255,255,255,0.065)' }}>
                        <div style={{ height: '8px', borderRadius: '999px', background: '#7B2D36', width: '81%' }} />
                      </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '6px 0' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                        <span>Sat 5 Dec</span>
                        <strong>4.1 h</strong>
                      </div>
                      <div style={{ height: '8px', borderRadius: '999px', background: 'rgba(255,255,255,0.065)' }}>
                        <div style={{ height: '8px', borderRadius: '999px', background: '#7B2D36', width: '41%' }} />
                      </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '6px 0' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                        <span>Mon 30 Nov</span>
                        <strong>7.6 h</strong>
                      </div>
                      <div style={{ height: '8px', borderRadius: '999px', background: 'rgba(255,255,255,0.065)' }}>
                        <div style={{ height: '8px', borderRadius: '999px', background: '#7B2D36', width: '76%' }} />
                      </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '6px 0' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                        <span>Sat 28 Nov</span>
                        <strong>7.2 h</strong>
                      </div>
                      <div style={{ height: '8px', borderRadius: '999px', background: 'rgba(255,255,255,0.065)' }}>
                        <div style={{ height: '8px', borderRadius: '999px', background: '#7B2D36', width: '72%' }} />
                      </div>
                    </div>
                    <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '6px' }}>
                      {'Target 8 h a day · see Attendance & Leave for details'}
                    </div>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>My tasks</h2>
                  </div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                      gap: '6px',
                      marginBottom: '10px',
                    }}
                  >
                    <div
                      style={{
                        textAlign: 'center',
                        borderRadius: '8px',
                        padding: '8px 4px',
                        background: 'rgba(255,255,255,0.065)',
                      }}
                    >
                      <div style={{ fontSize: '18px', fontWeight: '900' }}>2</div>
                      <div style={{ fontSize: '11px', color: '#B9A6AA' }}>To do</div>
                    </div>
                    <div
                      style={{
                        textAlign: 'center',
                        borderRadius: '8px',
                        padding: '8px 4px',
                        background: 'rgba(242,193,78,0.14)',
                      }}
                    >
                      <div style={{ fontSize: '18px', fontWeight: '900' }}>2</div>
                      <div style={{ fontSize: '11px', color: '#B9A6AA' }}>Doing</div>
                    </div>
                    <div
                      style={{
                        textAlign: 'center',
                        borderRadius: '8px',
                        padding: '8px 4px',
                        background: 'rgba(255,255,255,0.065)',
                      }}
                    >
                      <div style={{ fontSize: '18px', fontWeight: '900' }}>1</div>
                      <div style={{ fontSize: '11px', color: '#B9A6AA' }}>Review</div>
                    </div>
                    <div
                      style={{
                        textAlign: 'center',
                        borderRadius: '8px',
                        padding: '8px 4px',
                        background: 'rgba(43,172,118,0.16)',
                      }}
                    >
                      <div style={{ fontSize: '18px', fontWeight: '900' }}>11</div>
                      <div style={{ fontSize: '11px', color: '#B9A6AA' }}>Done</div>
                    </div>
                  </div>
                  <Link
                    to="/employee/tasks"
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
                      <div style={{ fontWeight: '700', fontSize: '13px' }}>Re-torque bogie mount 3</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Car 2 bogie fit-up</div>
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
                      Today
                    </span>
                  </Link>
                  <Link
                    to="/employee/tasks"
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
                      <div style={{ fontWeight: '700', fontSize: '13px' }}>Fit-up checklist car end B</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Car 2 bogie fit-up</div>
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
                      9 Dec
                    </span>
                  </Link>
                  <Link
                    to="/employee/tasks"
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
                      <div style={{ fontWeight: '700', fontSize: '13px' }}>Upload torque sheet QC-14</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Quality</div>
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
                      10 Dec
                    </span>
                  </Link>
                  <Link
                    to="/employee/tasks"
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
                      <div style={{ fontWeight: '700', fontSize: '13px' }}>Interior panel fit · bay 2</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Car 1 final assembly</div>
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
                      12 Dec
                    </span>
                  </Link>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Latest messages</h2>
                  </div>
                  <Link
                    to="/employee/chat"
                    style={{
                      display: 'flex',
                      gap: '10px',
                      padding: '9px 0',
                      borderBottom: '1px solid rgba(255,255,255,0.12)',
                      textDecoration: 'none',
                      color: '#F5ECEE',
                    }}
                  >
                    <span
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '8px',
                        background: '#4A4A4A',
                        color: '#FFFFFF',
                        fontSize: '11px',
                        fontWeight: '900',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flex: 'none',
                      }}
                    >
                      KR
                    </span>
                    <div style={{ minWidth: '0', flex: '1' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <strong style={{ fontSize: '13px' }}>K. Raman · manufacturing-dept</strong>
                        <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>07:00</span>
                      </div>
                      <div
                        style={{
                          fontSize: '12.5px',
                          color: '#D9C8CB',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        @Ananya please share the torque sheet template
                      </div>
                    </div>
                  </Link>
                  <Link
                    to="/employee/chat"
                    style={{
                      display: 'flex',
                      gap: '10px',
                      padding: '9px 0',
                      borderBottom: '1px solid rgba(255,255,255,0.12)',
                      textDecoration: 'none',
                      color: '#F5ECEE',
                    }}
                  >
                    <span
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '8px',
                        background: '#5A3F6A',
                        color: '#FFFFFF',
                        fontSize: '11px',
                        fontWeight: '900',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flex: 'none',
                      }}
                    >
                      DK
                    </span>
                    <div style={{ minWidth: '0', flex: '1' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <strong style={{ fontSize: '13px' }}>Divya K. · manufacturing-dept</strong>
                        <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>07:20</span>
                      </div>
                      <div
                        style={{
                          fontSize: '12.5px',
                          color: '#D9C8CB',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        Night shift cab exception is approved
                      </div>
                    </div>
                  </Link>
                  <Link
                    to="/employee/chat"
                    style={{
                      display: 'flex',
                      gap: '10px',
                      padding: '9px 0',
                      borderBottom: '1px solid rgba(255,255,255,0.12)',
                      textDecoration: 'none',
                      color: '#F5ECEE',
                    }}
                  >
                    <span
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '8px',
                        background: '#2F4F6F',
                        color: '#FFFFFF',
                        fontSize: '11px',
                        fontWeight: '900',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flex: 'none',
                      }}
                    >
                      MJ
                    </span>
                    <div style={{ minWidth: '0', flex: '1' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <strong style={{ fontSize: '13px' }}>Meera J.</strong>
                        <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Yesterday</span>
                      </div>
                      <div
                        style={{
                          fontSize: '12.5px',
                          color: '#D9C8CB',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        Sent QC-14_torque_template.xlsx
                      </div>
                    </div>
                  </Link>
                  <Link
                    to="/employee/chat"
                    style={{
                      display: 'flex',
                      gap: '10px',
                      padding: '9px 0',
                      borderBottom: '1px solid rgba(255,255,255,0.12)',
                      textDecoration: 'none',
                      color: '#F5ECEE',
                    }}
                  >
                    <span
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '8px',
                        background: '#4F4F70',
                        color: '#FFFFFF',
                        fontSize: '11px',
                        fontWeight: '900',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flex: 'none',
                      }}
                    >
                      AM
                    </span>
                    <div style={{ minWidth: '0', flex: '1' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <strong style={{ fontSize: '13px' }}>Arun M.</strong>
                        <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Yesterday</span>
                      </div>
                      <div
                        style={{
                          fontSize: '12.5px',
                          color: '#D9C8CB',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        Handover notes received, thanks
                      </div>
                    </div>
                  </Link>
                  <Link
                    to="/employee/chat"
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
                      marginTop: '10px',
                    }}
                  >
                    Open team chat
                  </Link>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Today's schedule</h2>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      gap: '12px',
                      padding: '8px 0',
                      borderBottom: '1px solid rgba(255,255,255,0.12)',
                    }}
                  >
                    <span
                      style={{ width: '46px', fontSize: '12.5px', fontWeight: '900', color: '#F2B8C1', flex: 'none' }}
                    >
                      06:00
                    </span>
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '13px' }}>Shift starts</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Bay 3 · bogie line</div>
                    </div>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      gap: '12px',
                      padding: '8px 0',
                      borderBottom: '1px solid rgba(255,255,255,0.12)',
                    }}
                  >
                    <span
                      style={{ width: '46px', fontSize: '12.5px', fontWeight: '900', color: '#F2B8C1', flex: 'none' }}
                    >
                      07:00
                    </span>
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '13px' }}>Safety toolbox talk</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Bay 3 · 15 min</div>
                    </div>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      gap: '12px',
                      padding: '8px 0',
                      borderBottom: '1px solid rgba(255,255,255,0.12)',
                    }}
                  >
                    <span
                      style={{ width: '46px', fontSize: '12.5px', fontWeight: '900', color: '#F2B8C1', flex: 'none' }}
                    >
                      10:00
                    </span>
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '13px' }}>QC-14 review</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>With Meera J. · quality room</div>
                    </div>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      gap: '12px',
                      padding: '8px 0',
                      borderBottom: '1px solid rgba(255,255,255,0.12)',
                    }}
                  >
                    <span
                      style={{ width: '46px', fontSize: '12.5px', fontWeight: '900', color: '#F2B8C1', flex: 'none' }}
                    >
                      13:30
                    </span>
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '13px' }}>Fit-up trial · car end A</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>With K. Raman</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '12px', padding: '9px 0' }}>
                    <span
                      style={{ width: '46px', fontSize: '12.5px', fontWeight: '900', color: '#F2B8C1', flex: 'none' }}
                    >
                      15:30
                    </span>
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '13px' }}>Shift ends</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Clock out at Gate 2</div>
                    </div>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>My projects</h2>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '6px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>Car 2 bogie fit-up</span>
                      <strong>46%</strong>
                    </div>
                    <div style={{ height: '8px', borderRadius: '999px', background: 'rgba(255,255,255,0.065)' }}>
                      <div style={{ height: '8px', borderRadius: '999px', background: '#7B2D36', width: '46%' }} />
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '6px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>Car 1 final assembly</span>
                      <strong>82%</strong>
                    </div>
                    <div style={{ height: '8px', borderRadius: '999px', background: 'rgba(255,255,255,0.065)' }}>
                      <div style={{ height: '8px', borderRadius: '999px', background: '#7B2D36', width: '82%' }} />
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '6px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>Line 2 tooling setup</span>
                      <strong>70%</strong>
                    </div>
                    <div style={{ height: '8px', borderRadius: '999px', background: 'rgba(255,255,255,0.065)' }}>
                      <div style={{ height: '8px', borderRadius: '999px', background: '#7B2D36', width: '70%' }} />
                    </div>
                  </div>
                  <Link
                    to="/employee/projects"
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
                      marginTop: '8px',
                    }}
                  >
                    Project workspace
                  </Link>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Team on shift</h2>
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
                    <span style={{ fontSize: '13px', fontWeight: '700' }}>K. Raman</span>
                    <span style={{ fontSize: '12px', fontWeight: '700' }}>
                      <span
                        style={{
                          width: '8px',
                          height: '8px',
                          borderRadius: '50%',
                          display: 'inline-block',
                          marginRight: '6px',
                          background: '#2BAC76',
                        }}
                      />
                      Active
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
                    <span style={{ fontSize: '13px', fontWeight: '700' }}>Divya K.</span>
                    <span style={{ fontSize: '12px', fontWeight: '700' }}>
                      <span
                        style={{
                          width: '8px',
                          height: '8px',
                          borderRadius: '50%',
                          display: 'inline-block',
                          marginRight: '6px',
                          background: '#E8A33D',
                        }}
                      />
                      In a meeting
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
                    <span style={{ fontSize: '13px', fontWeight: '700' }}>Arun M.</span>
                    <span style={{ fontSize: '12px', fontWeight: '700' }}>
                      <span
                        style={{
                          width: '8px',
                          height: '8px',
                          borderRadius: '50%',
                          display: 'inline-block',
                          marginRight: '6px',
                          background: '#C9A227',
                        }}
                      />
                      Away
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
                    <span style={{ fontSize: '13px', fontWeight: '700' }}>Meera J.</span>
                    <span style={{ fontSize: '12px', fontWeight: '700' }}>
                      <span
                        style={{
                          width: '8px',
                          height: '8px',
                          borderRadius: '50%',
                          display: 'inline-block',
                          marginRight: '6px',
                          background: '#2BAC76',
                        }}
                      />
                      Active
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
                    <span style={{ fontSize: '13px', fontWeight: '700' }}>Suresh P.</span>
                    <span style={{ fontSize: '12px', fontWeight: '700' }}>
                      <span
                        style={{
                          width: '8px',
                          height: '8px',
                          borderRadius: '50%',
                          display: 'inline-block',
                          marginRight: '6px',
                          background: '#9A9A9A',
                        }}
                      />
                      Logged out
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Company updates</h2>
                  </div>
                  <div style={{ padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.12)' }}>
                    <div style={{ fontWeight: '700', fontSize: '13px' }}>Safety week 7–12 Dec</div>
                    <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                      Toolbox talks at 07:00 in every bay
                    </div>
                  </div>
                  <div style={{ padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.12)' }}>
                    <div style={{ fontWeight: '700', fontSize: '13px' }}>New night-shift cab route</div>
                    <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                      Velachery → Plant from 14 Dec
                    </div>
                  </div>
                  <div style={{ padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.12)' }}>
                    <div style={{ fontWeight: '700', fontSize: '13px' }}>Town hall</div>
                    <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                      Fri 11 Dec · 16:00 · Hall A
                    </div>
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
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Clocked in</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>Mon 7 Dec · 06:52</div>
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
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Task moved to review</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                        Jig trial readings · line 2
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
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Voucher used</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                        ₹120 · plant cafeteria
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
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Coupon revealed</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>Swiggy · ₹500 off</div>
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
                      to="/employee/attendance"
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
                        <Icon name="clock" size={14} />
                      </span>
                      {'Attendance & Leave'}
                    </Link>
                    <Link
                      to="/employee/projects"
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
                        <Icon name="folder" size={14} />
                      </span>
                      Project Workspace
                    </Link>
                    <Link
                      to="/employee/tasks"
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
                        <Icon name="task" size={14} />
                      </span>
                      Task Board
                    </Link>
                    <Link
                      to="/employee/people"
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
                      {'People & Status'}
                    </Link>
                    <Link
                      to="/employee/chat"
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
                      Team Chat
                    </Link>
                    <Link
                      to="/employee/lifestyle"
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
                        <Icon name="dining" size={14} />
                      </span>
                      Lifestyle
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
                      <div style={{ fontWeight: '700', fontSize: '14px' }}>{'HR & payroll desk'}</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Mon–Sat · 09:00–18:00</div>
                    </div>
                  </div>
                  <div style={{ fontSize: '13px', color: '#D9C8CB', lineHeight: '1.55' }}>
                    Ask a question about dashboard and get an answer in the portal chat. Most questions are answered the
                    same day.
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
                      to="/employee/hr-records"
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
