import { Component } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import { css } from '../../lib/css.js';
import { Rail, Sidebar, TopBar } from '../../components/shell/Executive.jsx';

export default class ExecutiveMgrTestsDesktop extends Component {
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
      n: '',
      p: 'M100A bogie line',
      c: 'Bogie fit-up',
      mins: 20,
      pm: 70,
      due: '2026-12-20',
      qs: [['What is the final torque for the M20 bogie frame bolts?', ['220 Nm', '410 Nm', '510 Nm', '650 Nm'], 2]],
      q: '',
      o1: '',
      o2: '',
      o3: '',
      o4: '',
      ok: 0,
      to: ['Ananya Iyer', 'S. Prakash'],
      tl: [],
      err: '',
      rt: [],
      qErr: '',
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

    const P = ['M100A bogie line', 'R160 harness', 'Line 2 tooling setup', 'H320 traction trials'];
    const C = [
      'Bogie fit-up',
      'Crane signalling',
      'Torque and fastening',
      'Calibrated tools user',
      'Harness routing',
      'ESD handling',
      'Lock-out / tag-out',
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
    const TL = [
      ['TST-311', 'Bogie fit-up procedure', 'M100A bogie line', 'Bogie fit-up', 3, 1, '86%', 'Live'],
      ['TST-318', 'Torque tool calibration', 'Line 2 tooling setup', 'Calibrated tools user', 4, 2, '79%', 'Live'],
      ['TST-296', 'Crane signalling refresher', 'M100A bogie line', 'Crane signalling', 5, 5, '84%', 'Closed'],
      ['TST-280', 'Harness routing basics', 'R160 harness', 'Harness routing', 4, 4, '66%', 'Closed'],
    ];
    const RES = [
      ['Ananya Iyer', 'Harness routing basics', '58%', 'Failed', 'Re-test requested'],
      ['S. Prakash', 'Torque tool calibration', '92%', 'Passed', '—'],
      ['Vikram N.', 'Bogie fit-up procedure', '100%', 'Passed', '—'],
      ['R. Kiran', 'Crane signalling refresher', '64%', 'Failed', '—'],
      ['Ananya Iyer', 'Crane signalling refresher', '86%', 'Passed', '—'],
    ];
    const addQ = () => {
      const o = [s.o1, s.o2, s.o3, s.o4].map((x) => x.trim());
      if (!s.q.trim() || o.some((x) => !x)) return this.setState({ qErr: 'Write the question and all four answers.' });
      this.setState({
        qs: s.qs.concat([[s.q.trim(), o, s.ok]]),
        q: '',
        o1: '',
        o2: '',
        o3: '',
        o4: '',
        ok: 0,
        qErr: '',
      });
    };
    const pub = () => {
      if (!s.n.trim()) return this.setState({ err: 'Give the test a name.' });
      if (s.qs.length < 3) return this.setState({ err: 'Add at least 3 questions.' });
      if (!s.to.length) return this.setState({ err: 'Pick who takes it.' });
      this.setState({
        tl: [['TST-' + (330 + s.tl.length), s.n.trim(), s.p, s.c, s.to.length, 0, '—', 'Live']].concat(s.tl),
        n: '',
        err: '',
      });
    };
    return {
      n: s.n,
      onN: (e) => this.setState({ n: val(e), err: '' }),
      due: s.due,
      onDue: (e) => this.setState({ due: val(e) }),
      ps: P.map((x) => ({ label: x, pick: () => this.setState({ p: x }), style: chip(s.p === x) })),
      cs: C.map((x) => ({ label: x, pick: () => this.setState({ c: x }), style: chip(s.c === x) })),
      minsL: [10, 15, 20, 30, 45].map((x) => ({
        label: x + ' min',
        pick: () => this.setState({ mins: x }),
        style: chip(s.mins === x),
      })),
      pms: [60, 70, 75, 80, 90].map((x) => ({
        label: x + '%',
        pick: () => this.setState({ pm: x }),
        style: chip(s.pm === x),
      })),
      qList: s.qs.map((q, i) => ({
        q: i + 1 + '. ' + q[0],
        a: 'Correct: ' + String.fromCharCode(65 + q[2]) + ' · ' + q[1][q[2]],
        all: q[1].map((o, k) => String.fromCharCode(65 + k) + ' ' + o).join('   ·   '),
        x: () => this.setState({ qs: s.qs.filter((y, j) => j !== i) }),
      })),
      nQ: s.qs.length + ' questions',
      q: s.q,
      o1: s.o1,
      o2: s.o2,
      o3: s.o3,
      o4: s.o4,
      onQ: (e) => this.setState({ q: val(e), qErr: '' }),
      on1: (e) => this.setState({ o1: val(e) }),
      on2: (e) => this.setState({ o2: val(e) }),
      on3: (e) => this.setState({ o3: val(e) }),
      on4: (e) => this.setState({ o4: val(e) }),
      oks: ['A', 'B', 'C', 'D'].map((x, k) => ({
        label: 'Correct: ' + x,
        pick: () => this.setState({ ok: k }),
        style: chip(s.ok === k),
      })),
      addQ,
      qErr: s.qErr,
      qErrOn: !!s.qErr,
      tos: TEAM.map((x) => ({
        label: x[0] + (x[4].includes(s.c) ? ' ✓' : ''),
        pick: () => this.setState({ to: s.to.includes(x[0]) ? s.to.filter((y) => y !== x[0]) : s.to.concat([x[0]]) }),
        style: chip(s.to.includes(x[0])),
      })),
      pub,
      err: s.err,
      errOn: !!s.err,
      sum:
        s.qs.length +
        ' questions · ' +
        s.mins +
        ' min · pass ' +
        s.pm +
        '% · earns “' +
        s.c +
        '” · ' +
        s.to.length +
        ' people',
      tl: s.tl.concat(TL).map((t) => ({
        id: t[0],
        n: t[1],
        p: t[2],
        c: t[3],
        d: t[5] + ' of ' + t[4],
        avg: t[6],
        st: t[7],
        sp: pill(t[7] === 'Live' ? 'Active' : 'Completed'),
      })),
      res: RES.map((r, i) => ({
        e: r[0],
        t: r[1],
        sc: r[2],
        st: r[3],
        sp: pill(r[3] === 'Passed' ? 'Completed' : 'Rejected'),
        note: s.rt.includes(i) ? 'Re-test opened' : r[4],
        can: r[3] === 'Failed' && !s.rt.includes(i),
        go: () => this.setState({ rt: s.rt.concat([i]) }),
      })),
      mx: TEAM.map((m) => ({
        n: m[0],
        cells: C.map((c) => ({
          v: m[4].includes(c) ? '✓' : '—',
          style:
            'text-align: center; font-weight: 900; font-size: 14px; padding: 6px 0; border-radius: 6px; ' +
            (m[4].includes(c)
              ? 'background: rgba(43,172,118,0.16); color: #5FD49B'
              : 'background: rgba(255,255,255,0.065); color: #C9A9AF'),
        })),
      })),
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
          <Rail active="MgrTests" v={v} />
          <Sidebar active="MgrTests" v={v} />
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
                  <Icon name="clipboard-check" size={17} />
                </span>
                <span style={{ fontSize: '22px', fontWeight: '900' }}>{'Tests & Certifications'}</span>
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
                    {'Tests & Certifications'}
                  </h1>
                  <div style={{ fontSize: '13px', color: '#B9A6AA', marginTop: '4px' }}>
                    Managers build tests for their projects, assign them to employees, review results and track
                    certificates
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <Link
                    to="/executive/manager-desk"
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
                    Manager Desk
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
                  Manager view · tests reach employees in step 3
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Live tests</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    2
                  </div>
                  <div style={{ fontSize: '12px', color: '#F2C14E', fontWeight: '700', marginTop: '4px' }}>
                    3 people still to take them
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Pass rate</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    78%
                  </div>
                  <div style={{ fontSize: '12px', color: '#B9A6AA', fontWeight: '700', marginTop: '4px' }}>
                    Last 30 days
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Re-test requests</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    1
                  </div>
                  <div style={{ fontSize: '12px', color: '#F38B99', fontWeight: '700', marginTop: '4px' }}>
                    Ananya Iyer · Harness routing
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Certificates issued</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    9
                  </div>
                  <div style={{ fontSize: '12px', color: '#5FD49B', fontWeight: '700', marginTop: '4px' }}>
                    This quarter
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Create a test</h2>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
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
                        Test name
                        <input
                          type="text"
                          placeholder="For example: Bogie fit-up procedure"
                          value={v.n ?? ''}
                          onInput={v.onN}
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
                        Due date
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
                    </div>
                    <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Project</div>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {v.ps.map((x, ix) => (
                        <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                          {x.label}
                        </button>
                      ))}
                    </div>
                    <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Certificate it awards when passed</div>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {v.cs.map((x, ix) => (
                        <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                          {x.label}
                        </button>
                      ))}
                    </div>
                    <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                      <div>
                        <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginBottom: '6px' }}>Time limit</div>
                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                          {v.minsL.map((x, ix) => (
                            <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                              {x.label}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginBottom: '6px' }}>Pass mark</div>
                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                          {v.pms.map((x, ix) => (
                            <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                              {x.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div style={{ fontWeight: '900', fontSize: '14px', marginTop: '6px' }}>Questions · {v.nQ}</div>
                    {v.qList.map((q, ix) => (
                      <div
                        key={ix}
                        style={{
                          border: '1px solid rgba(255,255,255,0.12)',
                          borderRadius: '10px',
                          padding: '12px',
                          display: 'flex',
                          justifyContent: 'space-between',
                          gap: '10px',
                        }}
                      >
                        <div>
                          <div style={{ fontWeight: '700', fontSize: '13.5px' }}>{q.q}</div>
                          <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '4px' }}>{q.all}</div>
                          <div style={{ fontSize: '12.5px', fontWeight: '700', color: '#5FD49B', marginTop: '4px' }}>
                            {q.a}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={q.x}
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
                          Remove
                        </button>
                      </div>
                    ))}
                    <div
                      style={{
                        background: 'rgba(255,255,255,0.065)',
                        borderRadius: '18px',
                        padding: '14px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '10px',
                      }}
                    >
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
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
                            gridColumn: '1 / -1',
                          }}
                        >
                          Question
                          <input
                            type="text"
                            placeholder="Write the question"
                            value={v.q ?? ''}
                            onInput={v.onQ}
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
                          Answer A
                          <input
                            type="text"
                            placeholder=""
                            value={v.o1 ?? ''}
                            onInput={v.on1}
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
                          Answer B
                          <input
                            type="text"
                            placeholder=""
                            value={v.o2 ?? ''}
                            onInput={v.on2}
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
                          Answer C
                          <input
                            type="text"
                            placeholder=""
                            value={v.o3 ?? ''}
                            onInput={v.on3}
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
                          Answer D
                          <input
                            type="text"
                            placeholder=""
                            value={v.o4 ?? ''}
                            onInput={v.on4}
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
                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                        {v.oks.map((x, ix) => (
                          <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                            {x.label}
                          </button>
                        ))}
                      </div>
                      {v.qErrOn ? (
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
                          {v.qErr}
                        </div>
                      ) : null}
                      <div>
                        <button
                          type="button"
                          onClick={v.addQ}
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
                          Add question
                        </button>
                      </div>
                    </div>
                    <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>
                      Who takes it (✓ already holds the certificate)
                    </div>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {v.tos.map((x, ix) => (
                        <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                          {x.label}
                        </button>
                      ))}
                    </div>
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
                      {v.sum}
                    </div>
                    {v.errOn ? (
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
                        {v.err}
                      </div>
                    ) : null}
                    <div>
                      <button
                        type="button"
                        onClick={v.pub}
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
                        Publish test to employees
                      </button>
                    </div>
                  </div>
                </section>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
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
                      <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>How tests work</h2>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        gap: '10px',
                        padding: '9px 0',
                        borderBottom: '1px solid rgba(255,255,255,0.12)',
                      }}
                    >
                      <span
                        style={{
                          width: '22px',
                          height: '22px',
                          borderRadius: '50%',
                          background: '#7B2D36',
                          color: '#FFFFFF',
                          fontSize: '11px',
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
                        <div style={{ fontWeight: '700', fontSize: '13.5px' }}>
                          Executive sets required certificates
                        </div>
                        <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>On each work package in Assign Work</div>
                      </div>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        gap: '10px',
                        padding: '9px 0',
                        borderBottom: '1px solid rgba(255,255,255,0.12)',
                      }}
                    >
                      <span
                        style={{
                          width: '22px',
                          height: '22px',
                          borderRadius: '50%',
                          background: '#7B2D36',
                          color: '#FFFFFF',
                          fontSize: '11px',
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
                        <div style={{ fontWeight: '700', fontSize: '13.5px' }}>You build and publish a test</div>
                        <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>
                          Questions, time limit, pass mark, who takes it
                        </div>
                      </div>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        gap: '10px',
                        padding: '9px 0',
                        borderBottom: '1px solid rgba(255,255,255,0.12)',
                      }}
                    >
                      <span
                        style={{
                          width: '22px',
                          height: '22px',
                          borderRadius: '50%',
                          background: '#7B2D36',
                          color: '#FFFFFF',
                          fontSize: '11px',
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
                        <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Employees take it</div>
                        <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{'In Certifications & Tests'}</div>
                      </div>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        gap: '10px',
                        padding: '9px 0',
                        borderBottom: '1px solid rgba(255,255,255,0.12)',
                      }}
                    >
                      <span
                        style={{
                          width: '22px',
                          height: '22px',
                          borderRadius: '50%',
                          background: '#7B2D36',
                          color: '#FFFFFF',
                          fontSize: '11px',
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
                        <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Pass = certificate issued</div>
                        <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>
                          Added to their HR records automatically
                        </div>
                      </div>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        gap: '10px',
                        padding: '9px 0',
                        borderBottom: '1px solid rgba(255,255,255,0.12)',
                      }}
                    >
                      <span
                        style={{
                          width: '22px',
                          height: '22px',
                          borderRadius: '50%',
                          background: '#7B2D36',
                          color: '#FFFFFF',
                          fontSize: '11px',
                          fontWeight: '900',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flex: 'none',
                        }}
                      >
                        5
                      </span>
                      <div>
                        <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Then assign project tasks</div>
                        <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>
                          Manager Desk warns if a certificate is missing
                        </div>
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
                      <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Latest results</h2>
                    </div>
                    {v.res.map((r, ix) => (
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
                        <div>
                          <div style={{ fontWeight: '700', fontSize: '13.5px' }}>
                            {r.e} · {r.sc}
                          </div>
                          <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>
                            {r.t} · {r.note}
                          </div>
                        </div>
                        <span style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                          <span style={css(r.sp)}>{r.st}</span>
                          {r.can ? (
                            <button
                              type="button"
                              onClick={r.go}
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
                              Allow re-test
                            </button>
                          ) : null}
                        </span>
                      </div>
                    ))}
                  </section>
                </div>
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
                  <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Tests</h2>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <div style={{ minWidth: '640px' }}>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '0.7fr 1.4fr 1.2fr 1.1fr 0.6fr 0.6fr 0.6fr',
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
                      <span>Test</span>
                      <span>Name</span>
                      <span>Project</span>
                      <span>Awards</span>
                      <span>Done</span>
                      <span>Avg score</span>
                      <span>Status</span>
                    </div>
                    {v.tl.map((r, ix) => (
                      <div
                        key={ix}
                        style={{
                          display: 'grid',
                          gridTemplateColumns: '0.7fr 1.4fr 1.2fr 1.1fr 0.6fr 0.6fr 0.6fr',
                          gap: '12px',
                          padding: '11px 4px',
                          borderBottom: '1px solid rgba(255,255,255,0.12)',
                          alignItems: 'center',
                          fontSize: '13px',
                        }}
                      >
                        <span style={{ minWidth: '0', overflowWrap: 'anywhere', fontWeight: '700' }}>{r.id}</span>
                        <span style={{ minWidth: '0', overflowWrap: 'anywhere' }}>{r.n}</span>
                        <span style={{ minWidth: '0', overflowWrap: 'anywhere' }}>{r.p}</span>
                        <span style={{ minWidth: '0', overflowWrap: 'anywhere' }}>{r.c}</span>
                        <span style={{ minWidth: '0', overflowWrap: 'anywhere' }}>{r.d}</span>
                        <span style={{ minWidth: '0', overflowWrap: 'anywhere' }}>{r.avg}</span>
                        <span>
                          <span style={css(r.sp)}>{r.st}</span>
                        </span>
                      </div>
                    ))}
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
                  <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Team certificate matrix</h2>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <div style={{ minWidth: '820px' }}>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '1.3fr repeat(7, 1fr)',
                        gap: '6px',
                        color: '#B9A6AA',
                        fontSize: '11.5px',
                        fontWeight: '700',
                        paddingBottom: '6px',
                      }}
                    >
                      <span>Employee</span>
                      <span style={{ textAlign: 'center' }}>Bogie fit-up</span>
                      <span style={{ textAlign: 'center' }}>Crane signalling</span>
                      <span style={{ textAlign: 'center' }}>Torque and fastening</span>
                      <span style={{ textAlign: 'center' }}>Calibrated tools user</span>
                      <span style={{ textAlign: 'center' }}>Harness routing</span>
                      <span style={{ textAlign: 'center' }}>ESD handling</span>
                      <span style={{ textAlign: 'center' }}>Lock-out / tag-out</span>
                    </div>
                    {v.mx.map((m, ix) => (
                      <div
                        key={ix}
                        style={{
                          display: 'grid',
                          gridTemplateColumns: '1.3fr repeat(7, 1fr)',
                          gap: '6px',
                          padding: '4px 0',
                          alignItems: 'center',
                        }}
                      >
                        <strong style={{ fontSize: '13px' }}>{m.n}</strong>
                        {m.cells.map((c, jx) => (
                          <span key={jx} style={css(c.style)}>
                            {c.v}
                          </span>
                        ))}
                      </div>
                    ))}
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
                    {
                      'Ask a question about tests & certifications and get an answer in the portal chat. Most questions are answered the same day.'
                    }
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
