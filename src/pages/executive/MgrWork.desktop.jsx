import { Component } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import { css } from '../../lib/css.js';
import { Rail, Sidebar, TopBar } from '../../components/shell/Executive.jsx';

export default class ExecutiveMgrWorkDesktop extends Component {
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
    this.state = {
      sel: 0,
      acc: [0, 1],
      add: {},
      tt: '',
      emp: 'Ananya Iyer',
      due: '2026-12-18',
      hrs: '8',
      warn: '',
      up: '',
      sent: false,
      sentTo: [],
    };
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

    const W = [
      [
        'EX-2041',
        'Fit up bogies for M100A car 2 and 3',
        'M100A bogie line',
        'K. Raman',
        '20 Dec',
        'High',
        'Split into 5 tasks',
        62,
        [
          ['Frame lowering · car 2', 'Ananya Iyer', 'In progress'],
          ['Torque check · car 2', 'Vikram N.', 'Done'],
          ['Gap gauge log · car 2', 'Ananya Iyer', 'Done'],
          ['Frame lowering · car 3', 'S. Prakash', 'To do'],
          ['Quality sign-off', 'Meera J.', 'To do'],
        ],
      ],
      [
        'EX-2044',
        'Set up Line 2 torque tooling and fixtures',
        'Line 2 tooling setup',
        'K. Raman',
        '28 Dec',
        'Medium',
        'Split into 3 tasks',
        35,
        [
          ['Calibrate 12 torque tools', 'Vikram N.', 'In progress'],
          ['Fixture trial run', 'Ananya Iyer', 'To do'],
          ['Tool register update', 'S. Prakash', 'Done'],
        ],
      ],
      [
        'EX-2047',
        'Release harness drawing rev D to the floor',
        'R160 harness',
        'Dr. S. Menon',
        '15 Dec',
        'High',
        'Received',
        10,
        [],
      ],
    ];
    const TEAM = [
      [
        'Ananya Iyer',
        'AI',
        'Assembly technician',
        31,
        ['Crane signalling', 'Torque and fastening', 'Lock-out / tag-out', 'ESD handling'],
      ],
      [
        'Vikram N.',
        'VN',
        'Senior fitter',
        36,
        ['Bogie fit-up', 'Crane signalling', 'Torque and fastening', 'Calibrated tools user', 'Lock-out / tag-out'],
      ],
      ['S. Prakash', 'SP', 'Assembly technician', 22, ['Torque and fastening', 'Lock-out / tag-out']],
      ['R. Kiran', 'RK', 'Trainee fitter', 12, ['Lock-out / tag-out']],
      [
        'Meera J.',
        'MJ',
        'Quality inspector',
        28,
        ['Bogie fit-up', 'Torque and fastening', 'Calibrated tools user', 'ESD handling', 'Harness routing'],
      ],
    ];
    const REQ = {
      'EX-2041': ['Bogie fit-up', 'Crane signalling'],
      'EX-2044': ['Calibrated tools user'],
      'EX-2047': ['Harness routing'],
    };
    const w = W[s.sel];
    const extra = s.add[s.sel] || [];
    const tasks = w[8].concat(extra);
    const emp = TEAM.find((x) => x[0] === s.emp);
    const req = REQ[w[0]] || [];
    const missing = req.filter((c) => !emp[4].includes(c));
    const hours = (n) => n[3] + extra.filter((t) => t[1] === n[0]).length * 8;
    const addT = () => {
      if (!s.tt.trim()) return this.setState({ warn: 'Name the task first.' });
      this.setState({
        add: Object.assign({}, s.add, { [s.sel]: extra.concat([[s.tt.trim(), s.emp, 'To do']]) }),
        tt: '',
        warn: '',
      });
    };
    return {
      inbox: W.map((x, i) => ({
        id: x[0],
        t: x[1],
        m: 'From the Group CEO office · ' + x[2] + ' · due ' + x[4],
        pr: x[5],
        prSp: pill(x[5]),
        acc: s.acc.includes(i),
        notAcc: !s.acc.includes(i),
        accept: () => this.setState({ acc: s.acc.concat([i]), sel: i }),
        go: () => this.setState({ sel: i }),
        row:
          'padding: 12px; border-radius: 10px; cursor: pointer; border: 1.5px solid ' +
          (s.sel === i
            ? '#7B2D36; background: rgba(255,255,255,0.065)'
            : '#E5E5E5; background: rgba(255,255,255,0.065)'),
      })),
      wT: w[0] + ' · ' + w[1],
      wM: w[2] + ' · due ' + w[4] + ' · needs: ' + (req.join(', ') || 'no special certificates'),
      isAcc: s.acc.includes(s.sel),
      notAccSel: !s.acc.includes(s.sel),
      tasks: tasks.map((t) => ({
        t: t[0],
        e: t[1],
        st: t[2],
        sp: pill(t[2] === 'Done' ? 'Completed' : t[2] === 'To do' ? 'Pending' : 'In progress'),
      })),
      nT: tasks.length + ' tasks',
      tt: s.tt,
      onTt: (e) => this.setState({ tt: val(e), warn: '' }),
      due: s.due,
      onDue: (e) => this.setState({ due: val(e) }),
      hrs: s.hrs,
      onHrs: (e) => this.setState({ hrs: val(e) }),
      emps: TEAM.map((x) => ({ label: x[0], pick: () => this.setState({ emp: x[0] }), style: chip(s.emp === x[0]) })),
      miss: missing.length > 0,
      missTxt:
        s.emp + ' does not hold: ' + missing.join(', ') + '. Set a test in Tests & Certifications before assigning.',
      addT,
      warn: s.warn,
      warnOn: !!s.warn,
      send: () => this.setState({ sent: true }),
      sentOn: s.sent,
      sentTxt: "Tasks sent · they now show on each employee's Task Board with " + w[0] + ' as the source.',
      team: TEAM.map((x) => ({
        n: x[0],
        i: x[1],
        r: x[2],
        h: hours(x) + ' h this week',
        bar:
          'height: 6px; border-radius: 999px; background: ' +
          (hours(x) > 40 ? '#F38B99' : '#7B2D36') +
          '; width: ' +
          Math.min(100, Math.round((hours(x) / 45) * 100)) +
          '%',
        c: x[4].length + ' certificates',
        over: hours(x) > 40,
      })),
      up: s.up,
      onUp: (e) => this.setState({ up: val(e) }),
      sendUp: () => s.up.trim() && this.setState({ sentTo: [[w[0], s.up.trim()]].concat(s.sentTo), up: '' }),
      ups: s.sentTo
        .concat([['EX-2041', 'Car 2 frame lowered and torqued. Car 3 starts Monday after crane test.']])
        .map((x) => ({ a: x[0], b: x[1] })),
    };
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
          <Rail active="MgrWork" v={v} />
          <Sidebar active="MgrWork" v={v} />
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
                  <Icon name="people" size={17} />
                </span>
                <span style={{ fontSize: '22px', fontWeight: '900' }}>Manager Desk</span>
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
                to="/executive/reports"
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
                    Manager Desk
                  </h1>
                  <div style={{ fontSize: '13px', color: '#B9A6AA', marginTop: '4px' }}>
                    Work packages from executives, split into tasks for your team, workload and progress updates
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <Link
                    to="/executive/tests"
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
                    {'Tests & Certifications'}
                  </Link>
                  <Link
                    to="/executive/assign-work"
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
                    Assign work
                  </Link>
                </div>
              </div>
              <section
                style={{
                  background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '18px',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
                  padding: '14px 18px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  flexWrap: 'wrap',
                }}
              >
                <span style={{ fontSize: '12.5px', color: '#B9A6AA', marginRight: '6px' }}>Work flow</span>
                <Link
                  to="/executive/assign-work"
                  style={{
                    textDecoration: 'none',
                    display: 'inline-flex',
                    gap: '8px',
                    alignItems: 'center',
                    padding: '8px 12px',
                    borderRadius: '10px',
                    background: 'rgba(255,255,255,0.065)',
                    color: '#D9C8CB',
                  }}
                >
                  <span
                    style={{
                      width: '22px',
                      height: '22px',
                      borderRadius: '50%',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '11px',
                      fontWeight: '900',
                      background: 'rgba(255,255,255,0.12)',
                      color: '#F2B8C1',
                    }}
                  >
                    1
                  </span>
                  <span>
                    <span style={{ display: 'block', fontSize: '13px', fontWeight: '700' }}>Executives assign</span>
                    <span style={{ display: 'block', fontSize: '11.5px', opacity: '0.8' }}>
                      Work packages to managers
                    </span>
                  </span>
                </Link>
                <span style={{ color: '#C9A9AF', fontWeight: '900' }}>→</span>
                <Link
                  to="/executive/manager-desk"
                  style={{
                    textDecoration: 'none',
                    display: 'inline-flex',
                    gap: '8px',
                    alignItems: 'center',
                    padding: '8px 12px',
                    borderRadius: '10px',
                    background: '#7B2D36',
                    color: '#FFFFFF',
                  }}
                >
                  <span
                    style={{
                      width: '22px',
                      height: '22px',
                      borderRadius: '50%',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '11px',
                      fontWeight: '900',
                      background: 'rgba(255,255,255,0.065)',
                      color: '#F2B8C1',
                    }}
                  >
                    2
                  </span>
                  <span>
                    <span style={{ display: 'block', fontSize: '13px', fontWeight: '700' }}>Managers split</span>
                    <span style={{ display: 'block', fontSize: '11.5px', opacity: '0.8' }}>
                      Tasks and tests for the team
                    </span>
                  </span>
                </Link>
                <span style={{ color: '#C9A9AF', fontWeight: '900' }}>→</span>
                <Link
                  to="/employee/tasks"
                  style={{
                    textDecoration: 'none',
                    display: 'inline-flex',
                    gap: '8px',
                    alignItems: 'center',
                    padding: '8px 12px',
                    borderRadius: '10px',
                    background: 'rgba(255,255,255,0.065)',
                    color: '#D9C8CB',
                  }}
                >
                  <span
                    style={{
                      width: '22px',
                      height: '22px',
                      borderRadius: '50%',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '11px',
                      fontWeight: '900',
                      background: 'rgba(255,255,255,0.12)',
                      color: '#F2B8C1',
                    }}
                  >
                    3
                  </span>
                  <span>
                    <span style={{ display: 'block', fontSize: '13px', fontWeight: '700' }}>Employees assigned</span>
                    <span style={{ display: 'block', fontSize: '11.5px', opacity: '0.8' }}>Task Board and tests</span>
                  </span>
                </Link>
                <span style={{ marginLeft: 'auto', fontSize: '12.5px', color: '#B9A6AA' }}>
                  {'Manager view · K. Raman, Manufacturing & Assembly'}
                </span>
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>New from executives</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    1
                  </div>
                  <div style={{ fontSize: '12px', color: '#F2C14E', fontWeight: '700', marginTop: '4px' }}>
                    EX-2047 waiting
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Packages in progress</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    2
                  </div>
                  <div style={{ fontSize: '12px', color: '#B9A6AA', fontWeight: '700', marginTop: '4px' }}>
                    8 tasks with the team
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Team members</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    5
                  </div>
                  <div style={{ fontSize: '12px', color: '#F2C14E', fontWeight: '700', marginTop: '4px' }}>
                    1 over 40 h this week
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Tests to review</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    3
                  </div>
                  <div style={{ fontSize: '12px', color: '#B9A6AA', fontWeight: '700', marginTop: '4px' }}>
                    Results this week
                  </div>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>From executives</h2>
                  </div>
                  <div style={{ display: 'grid', gap: '8px' }}>
                    {v.inbox.map((w, ix) => (
                      <div key={ix} onClick={w.go} style={css(w.row)}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                          <div style={{ fontWeight: '700', fontSize: '13.5px' }}>
                            {w.id} · {w.t}
                          </div>
                          <span style={css(w.prSp)}>{w.pr}</span>
                        </div>
                        <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{w.m}</div>
                        <div style={{ marginTop: '8px' }}>
                          {w.notAcc ? (
                            <button
                              type="button"
                              onClick={w.accept}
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
                              Accept
                            </button>
                          ) : null}
                          {w.acc ? (
                            <span style={{ fontSize: '12px', fontWeight: '700', color: '#5FD49B' }}>Accepted ✓</span>
                          ) : null}
                        </div>
                      </div>
                    ))}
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Split into tasks</h2>
                  </div>
                  <div style={{ fontWeight: '900', fontSize: '15px' }}>{v.wT}</div>
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{v.wM}</div>
                  {v.notAccSel ? (
                    <div
                      style={{
                        padding: '10px 12px',
                        borderRadius: '8px',
                        background: 'rgba(242,193,78,0.14)',
                        color: '#F2C14E',
                        fontSize: '13px',
                        fontWeight: '700',
                        marginTop: '10px',
                      }}
                    >
                      Accept this package first, then split it into tasks for your team.
                    </div>
                  ) : null}{' '}
                  {v.isAcc ? (
                    <>
                      <div style={{ marginTop: '10px' }}>
                        <div style={{ overflowX: 'auto' }}>
                          <div style={{ minWidth: '640px' }}>
                            <div
                              style={{
                                display: 'grid',
                                gridTemplateColumns: '1.6fr 1fr 0.8fr',
                                gap: '12px',
                                padding: '8px 4px',
                                color: '#B9A6AA',
                                fontSize: '11px',
                                fontWeight: '700',
                                letterSpacing: '0.06em',
                                textTransform: 'uppercase',
                                borderBottom: '1px solid rgba(255,255,255,0.12)',
                              }}
                            >
                              <span>Task</span>
                              <span>Assigned to</span>
                              <span>Status</span>
                            </div>
                            {v.tasks.map((r, ix) => (
                              <div
                                key={ix}
                                style={{
                                  display: 'grid',
                                  gridTemplateColumns: '1.6fr 1fr 0.8fr',
                                  gap: '12px',
                                  padding: '11px 4px',
                                  borderBottom: '1px solid rgba(255,255,255,0.12)',
                                  alignItems: 'center',
                                  fontSize: '13px',
                                }}
                              >
                                <span style={{ minWidth: '0', overflowWrap: 'anywhere', fontWeight: '700' }}>
                                  {r.t}
                                </span>
                                <span style={{ minWidth: '0', overflowWrap: 'anywhere' }}>{r.e}</span>
                                <span>
                                  <span style={css(r.sp)}>{r.st}</span>
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div
                        style={{
                          border: '1px solid rgba(255,255,255,0.12)',
                          borderRadius: '18px',
                          padding: '14px',
                          marginTop: '12px',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '10px',
                        }}
                      >
                        <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Add a task</div>
                        <div
                          style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                            gap: '12px',
                          }}
                        >
                          <label
                            style={{
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '6px',
                              fontSize: '13px',
                              fontWeight: '700',
                            }}
                          >
                            Task
                            <input
                              type="text"
                              placeholder="For example: Frame lowering · car 4"
                              value={v.tt ?? ''}
                              onInput={v.onTt}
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
                          <label
                            style={{
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '6px',
                              fontSize: '13px',
                              fontWeight: '700',
                            }}
                          >
                            Due
                            <input
                              type="date"
                              placeholder=""
                              value={v.due ?? ''}
                              onInput={v.onDue}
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
                          <label
                            style={{
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '6px',
                              fontSize: '13px',
                              fontWeight: '700',
                            }}
                          >
                            Hours
                            <input
                              type="number"
                              placeholder="8"
                              value={v.hrs ?? ''}
                              onInput={v.onHrs}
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
                        <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Assign to</div>
                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                          {v.emps.map((x, ix) => (
                            <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                              {x.label}
                            </button>
                          ))}
                        </div>
                        {v.miss ? (
                          <div
                            style={{
                              padding: '10px 12px',
                              borderRadius: '8px',
                              background: 'rgba(242,193,78,0.14)',
                              color: '#F2C14E',
                              fontSize: '13px',
                              fontWeight: '700',
                            }}
                          >
                            {v.missTxt}{' '}
                            <Link to="/executive/tests" style={{ color: '#F2C14E', fontWeight: '900' }}>
                              Set a test →
                            </Link>
                          </div>
                        ) : null}
                        {v.warnOn ? (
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
                            {v.warn}
                          </div>
                        ) : null}
                        <div>
                          <button
                            type="button"
                            onClick={v.addT}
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
                            Add task
                          </button>
                        </div>
                      </div>
                      <div style={{ marginTop: '12px' }}>
                        <button
                          type="button"
                          onClick={v.send}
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
                          Send tasks to employees
                        </button>
                      </div>
                      {v.sentOn ? (
                        <div
                          style={{
                            padding: '10px 12px',
                            borderRadius: '8px',
                            background: 'rgba(43,172,118,0.16)',
                            color: '#5FD49B',
                            fontSize: '13px',
                            fontWeight: '700',
                            marginTop: '8px',
                          }}
                        >
                          {v.sentTxt}
                        </div>
                      ) : null}
                    </>
                  ) : null}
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>My team · workload</h2>
                  </div>
                  {v.team.map((m, ix) => (
                    <div key={ix} style={{ padding: '9px 0', borderBottom: '1px solid rgba(255,255,255,0.12)' }}>
                      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                        <span
                          style={{
                            width: '30px',
                            height: '30px',
                            borderRadius: '8px',
                            background: 'rgba(255,255,255,0.065)',
                            color: '#F2B8C1',
                            fontSize: '11px',
                            fontWeight: '900',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          {m.i}
                        </span>
                        <div style={{ flex: '1' }}>
                          <div style={{ fontWeight: '700', fontSize: '13.5px' }}>{m.n}</div>
                          <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>
                            {m.r} · {m.c}
                          </div>
                        </div>
                        <strong style={{ fontSize: '12.5px' }}>{m.h}</strong>
                      </div>
                      <div
                        style={{
                          height: '6px',
                          borderRadius: '999px',
                          background: 'rgba(255,255,255,0.065)',
                          marginTop: '6px',
                        }}
                      >
                        <div style={css(m.bar)} />
                      </div>
                    </div>
                  ))}
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '8px' }}>
                    Red means over 40 hours this week.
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Progress update to executives</h2>
                  </div>
                  <label
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '6px',
                      fontSize: '13px',
                      fontWeight: '700',
                      gridColumn: '1 / -1',
                    }}
                  >
                    Update
                    <textarea
                      value={v.up ?? ''}
                      rows={3}
                      placeholder="What is done, what is blocked, what you need"
                      onInput={v.onUp}
                      style={{
                        border: '1.5px solid rgba(255,255,255,0.12)',
                        borderRadius: '8px',
                        padding: '10px',
                        font: '14px Lato, sans-serif',
                        background: 'rgba(255,255,255,0.065)',
                        color: '#F5ECEE',
                      }}
                    />
                  </label>
                  <div style={{ marginTop: '10px' }}>
                    <button
                      type="button"
                      onClick={v.sendUp}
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
                      Send update
                    </button>
                  </div>
                  {v.ups.map((u, ix) => (
                    <div
                      key={ix}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '10px 0',
                        borderBottom: '1px solid rgba(255,255,255,0.12)',
                      }}
                    >
                      <span style={{ fontSize: '13px' }}>
                        <strong>{u.a}</strong> · {u.b}
                      </span>
                    </div>
                  ))}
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
                    <h2 style={{ fontSize: '15px', fontWeight: '900', margin: '0' }}>
                      Recent activity · Group CEO / Executives
                    </h2>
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
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Approved</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                        PS-008 · interior fit-out stage · 7 Dec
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
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Escalation raised</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                        Bogie frames late · car 2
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
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Requisition sent</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                        JR-121 assembly technicians × 4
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
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Report ready</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                        November hiring and hours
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
                  <h2 style={{ fontSize: '15px', fontWeight: '900', margin: '0 0 10px' }}>
                    More in Group CEO / Executives
                  </h2>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '8px' }}>
                    <Link
                      to="/executive/dashboard"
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
                      Overview Dashboard
                    </Link>
                    <Link
                      to="/executive/departments"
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
                      Departments
                    </Link>
                    <Link
                      to="/executive/team-roster"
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
                        <Icon name="person" size={14} />
                      </span>
                      Team Roster
                    </Link>
                    <Link
                      to="/executive/projects"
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
                      Projects
                    </Link>
                    <Link
                      to="/executive/approvals"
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
                      {'Approvals & Workflows'}
                    </Link>
                    <Link
                      to="/executive/reports"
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
                        <Icon name="bar-chart" size={14} />
                      </span>
                      Reports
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
                      <div style={{ fontWeight: '700', fontSize: '14px' }}>Company secretary</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>
                        {'Board & access questions · same day'}
                      </div>
                    </div>
                  </div>
                  <div style={{ fontSize: '13px', color: '#D9C8CB', lineHeight: '1.55' }}>
                    Ask a question about manager desk and get an answer in the portal chat. Most questions are answered
                    the same day.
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
                      to="/executive/reports"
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
