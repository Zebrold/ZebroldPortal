import { Component } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import { css } from '../../lib/css.js';
import { Rail, Sidebar, TopBar } from '../../components/shell/Employee.jsx';

export default class EmployeeProjectsDesktop extends Component {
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
      p: 0,
      rt: 'Access to an existing project',
      rn: '',
      rw: '',
      reqs: [['Access to an existing project', 'Car 3 · underframe welding', 'Pending', 'Sent to K. Raman · 7 Dec']],
      err: '',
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

    const P = [
      {
        n: 'M100A car 2 · bogie fit-up',
        code: 'PRJ-M100A-C2-BF',
        phase: 'Execution',
        lead: 'K. Raman',
        pc: 46,
        dates: '16 Nov – 23 Dec 2026',
        by: 'Hemendrah Kumar Sadamsetty · Group CEO',
        on: '14 Nov 2026',
        budget: '1,240 h · 568 h used',
        env: [
          ['Project channel', 'm100a-bogie-fitup', true],
          ['Shared folder', '/Projects/M100A/Car2/BogieFitup', true],
          ['Drawing set', 'BOG-200 series · rev C', true],
          ['Task board', '24 tasks', true],
          ['Budget code', 'CC-4102', true],
          ['Quality plan', 'QP-C2-07', false],
        ],
        me: [
          'Fit bogie frames on car end A and B using the torque sequence in WI-118',
          'Record torque values on QC-14 for every bolt',
          'Raise a defect in Quality for any frame out of tolerance',
        ],
        team: [
          ['K. Raman', 'Project lead', 'Plan, approve work packages, sign off each stage', 6, 'Active'],
          [
            'Ananya Iyer',
            'Assembly technician (you)',
            'Bogie frame fit-up, torque recording, daily progress update',
            40,
            'Active',
          ],
          ['Arun M.', 'Assembler', 'Lifting and positioning frames, fastener prep', 40, 'Away'],
          ['Suresh P.', 'Welder', 'Bracket welds after fit-up, weld log', 24, 'Logged Out'],
          ['Meera J.', 'Quality', 'Stage inspection, sign-off of QC-14 sheets', 8, 'Active'],
        ],
        ms: [
          ['Bogies received', '20 Nov', 'Completed'],
          ['Frames delivered', '10 Dec', 'In progress'],
          ['Fit-up car end A', '14 Dec', 'Planned'],
          ['Fit-up car end B', '18 Dec', 'Planned'],
          ['Quality sign-off', '23 Dec', 'Planned'],
        ],
        files: [
          ['WI-118 Bogie fit-up work instruction.pdf', 'Updated 2 Dec'],
          ['QC-14 torque sheet template.xlsx', 'Updated 5 Dec'],
          ['BOG-200 drawing set rev C.zip', 'Updated 28 Nov'],
          ['Lifting plan · bay 3.pdf', 'Updated 20 Nov'],
        ],
        risks: [
          ['Frames from supplier 4 days late', 'K. Raman', 'High'],
          ['Torque wrench TW-07 due for calibration', 'Meera J.', 'Medium'],
          ['Night-shift staffing short by 1', 'Divya K.', 'Low'],
        ],
        meet: [
          ['Daily stand-up', 'Every day · 06:15 · bay 3'],
          ['Stage review', 'Mon · 11:00 · with Quality'],
          ['Weekly report to CEO', 'Fri · 16:00'],
        ],
      },
      {
        n: 'M100A car 1 · final assembly',
        code: 'PRJ-M100A-C1-FA',
        phase: 'Execution',
        lead: 'K. Raman',
        pc: 82,
        dates: '1 Oct – 18 Dec 2026',
        by: 'Hemendrah Kumar Sadamsetty · Group CEO',
        on: '28 Sep 2026',
        budget: '2,100 h · 1,722 h used',
        env: [
          ['Project channel', 'm100a-car1', true],
          ['Shared folder', '/Projects/M100A/Car1', true],
          ['Drawing set', 'CAR-100 series · rev F', true],
          ['Task board', '61 tasks', true],
          ['Budget code', 'CC-4101', true],
          ['Quality plan', 'QP-C1-03', true],
        ],
        me: ['Interior panel fit in bay 2', 'Help with static test set-up on 18 Dec'],
        team: [
          ['K. Raman', 'Project lead', 'Overall plan and sign-off', 4, 'Active'],
          ['Divya K.', 'Line supervisor', 'Daily allocation and shift plan', 30, 'In Meeting'],
          ['Ananya Iyer', 'Assembly technician (you)', 'Interior panel fit, bay 2', 8, 'Active'],
          ['Vikram N.', 'Electrical design', 'Harness checks before static tests', 10, 'Active'],
        ],
        ms: [
          ['Body-on-bogie', '27 Nov', 'Completed'],
          ['Interior fit-out', '8 Dec', 'In progress'],
          ['Static tests', '18 Dec', 'Planned'],
        ],
        files: [
          ['CAR-100 assembly sequence v4.pdf', 'Updated 1 Dec'],
          ['Static test plan.pdf', 'Updated 30 Nov'],
        ],
        risks: [['Two interior panels damaged in transit', 'Divya K.', 'Medium']],
        meet: [
          ['Daily stand-up', 'Every day · 06:30 · bay 1'],
          ['Static test readiness', 'Wed 16 Dec · 10:00'],
        ],
      },
      {
        n: 'Line 2 tooling setup',
        code: 'PRJ-L2-TOOL',
        phase: 'Commissioning',
        lead: 'Divya K.',
        pc: 70,
        dates: '9 Nov – 14 Dec 2026',
        by: 'K. Raman · Department Head (Manufacturing)',
        on: '6 Dec 2026',
        budget: '420 h · 296 h used',
        env: [
          ['Project channel', 'line2-tooling', true],
          ['Shared folder', '/Plant/Line2/Tooling', true],
          ['Drawing set', 'JIG-L2 series', true],
          ['Task board', '12 tasks', true],
          ['Budget code', 'CC-5203', true],
          ['Quality plan', 'Not needed', true],
        ],
        me: ['Record jig trial readings for fixtures 1–4', 'Photograph each fixture after trial'],
        team: [
          ['Divya K.', 'Project lead', 'Jig trial plan and acceptance', 12, 'In Meeting'],
          ['Ananya Iyer', 'Assembly technician (you)', 'Trial readings and photos', 6, 'Active'],
          ['Neha R.', 'CAD designer', 'Jig drawing updates', 6, 'Busy'],
        ],
        ms: [
          ['Jig drawings approved', '18 Nov', 'Completed'],
          ['Jig installed', '5 Dec', 'Completed'],
          ['Jig trial', '14 Dec', 'Planned'],
        ],
        files: [
          ['JIG-L2 drawings.pdf', 'Updated 18 Nov'],
          ['Trial readings template.xlsx', 'Updated 6 Dec'],
        ],
        risks: [['Fixture 3 alignment off by 0.4 mm', 'Neha R.', 'Medium']],
        meet: [['Trial briefing', 'Mon 14 Dec · 07:30']],
      },
    ];
    const p = P[s.p];
    const dot = (v) =>
      'width: 9px; height: 9px; border-radius: 50%; display: inline-block; margin-right: 6px; background: ' +
      ({ Active: '#2BAC76', 'In Meeting': '#E8A33D', Busy: '#F38B99', Away: '#C9A227' }[v] || '#9A9A9A');
    return {
      projs: P.map((x, i) => ({
        n: x.n,
        meta: x.code + ' · ' + x.pc + '%',
        pick: () => this.setState({ p: i }),
        style:
          'text-align: left; cursor: pointer; border-radius: 18px; padding: 14px; font: inherit; color: inherit; background: linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16)); flex: 1 1 240px; border: ' +
          (i === s.p ? '2px solid #7B2D36' : '1px solid #E5E5E5'),
        bar: 'height: 6px; border-radius: 999px; background: #7B2D36; width: ' + x.pc + '%',
      })),
      name: p.n,
      code: p.code,
      phase: p.phase,
      lead: p.lead,
      dates: p.dates,
      by: p.by,
      on: p.on,
      budget: p.budget,
      pc: p.pc + '%',
      pcBar: 'height: 8px; border-radius: 999px; background: #7B2D36; width: ' + p.pc + '%',
      env: p.env.map((e) => ({
        k: e[0],
        v: e[1],
        ok: e[2] ? '✓' : '…',
        st: e[2] ? 'color: #5FD49B; font-weight: 900' : 'color: #F2C14E; font-weight: 900',
      })),
      me: p.me.map((x) => ({ x })),
      team: p.team.map((t) => ({
        n: t[0],
        r: t[1],
        w: t[2],
        h: t[3] + ' h / week',
        st: t[4],
        dot: dot(t[4]),
        you: t[1].indexOf('(you)') >= 0,
        rowSt: t[1].indexOf('(you)') >= 0 ? 'background: rgba(255,255,255,0.065)' : '',
      })),
      ms: p.ms.map((m) => ({ a: m[0], d: m[1], st: m[2], sp: pill(m[2]) })),
      files: p.files.map((f) => ({ n: f[0], d: f[1] })),
      risks: p.risks.map((r) => ({ a: r[0], o: 'Owner ' + r[1], st: r[2], sp: pill(r[2]) })),
      meet: p.meet.map((m) => ({ a: m[0], d: m[1] })),
      rts: ['Access to an existing project', 'New project environment'].map((x) => ({
        label: x,
        pick: () => this.setState({ rt: x }),
        style: chip(s.rt === x),
      })),
      rn: s.rn,
      rw: s.rw,
      onRn: (e) => this.setState({ rn: val(e), err: '' }),
      onRw: (e) => this.setState({ rw: val(e), err: '' }),
      send: () =>
        s.rn.trim() && s.rw.trim()
          ? this.setState({
              reqs: [[s.rt, s.rn.trim(), 'Pending', 'Sent to K. Raman · just now']].concat(s.reqs),
              rn: '',
              rw: '',
              err: '',
            })
          : this.setState({ err: 'Add the project name and why you need it.' }),
      err: s.err,
      errOn: !!s.err,
      reqs: s.reqs.map((r) => ({ a: r[0] + ' · ' + r[1], b: r[3], st: r[2], sp: pill(r[2]) })),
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
          <Rail active="Projects" v={v} />
          <Sidebar active="Projects" v={v} />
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
                  <Icon name="folder" size={17} />
                </span>
                <span style={{ fontSize: '22px', fontWeight: '900' }}>Project Workspace</span>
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
                    Project Workspace
                  </h1>
                  <div style={{ fontSize: '13px', color: '#B9A6AA', marginTop: '4px' }}>
                    Project environments set up by executives · who does what, milestones, files, risks and meetings
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <Link
                    to="/employee/tasks"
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
                    Task board
                  </Link>
                  <Link
                    to="/employee/chat"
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
                    Team chat
                  </Link>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                {v.projs.map((x, ix) => (
                  <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                    <div style={{ fontWeight: '700', fontSize: '14.5px' }}>{x.n}</div>
                    <div style={{ fontSize: '12.5px', color: '#B9A6AA', margin: '4px 0 8px' }}>{x.meta}</div>
                    <div style={{ height: '6px', borderRadius: '999px', background: 'rgba(255,255,255,0.065)' }}>
                      <div style={css(x.bar)} />
                    </div>
                  </button>
                ))}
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>{v.name}</h2>
                    <span style={{ display: 'flex', gap: '8px' }}>
                      <Link
                        to="/employee/chat"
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
                        Project chat
                      </Link>
                      <Link
                        to="/employee/tasks"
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
                        Task board
                      </Link>
                    </span>
                  </div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
                      gap: '10px',
                    }}
                  >
                    <div
                      style={{ border: '1px solid rgba(255,255,255,0.12)', borderRadius: '10px', padding: '10px 12px' }}
                    >
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Project code</div>
                      <div style={{ fontWeight: '900', fontSize: '13.5px', marginTop: '3px' }}>{v.code}</div>
                    </div>
                    <div
                      style={{ border: '1px solid rgba(255,255,255,0.12)', borderRadius: '10px', padding: '10px 12px' }}
                    >
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Phase</div>
                      <div style={{ fontWeight: '900', fontSize: '13.5px', marginTop: '3px' }}>{v.phase}</div>
                    </div>
                    <div
                      style={{ border: '1px solid rgba(255,255,255,0.12)', borderRadius: '10px', padding: '10px 12px' }}
                    >
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Project lead</div>
                      <div style={{ fontWeight: '900', fontSize: '13.5px', marginTop: '3px' }}>{v.lead}</div>
                    </div>
                    <div
                      style={{ border: '1px solid rgba(255,255,255,0.12)', borderRadius: '10px', padding: '10px 12px' }}
                    >
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Dates</div>
                      <div style={{ fontWeight: '900', fontSize: '13.5px', marginTop: '3px' }}>{v.dates}</div>
                    </div>
                    <div
                      style={{ border: '1px solid rgba(255,255,255,0.12)', borderRadius: '10px', padding: '10px 12px' }}
                    >
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Hours budget</div>
                      <div style={{ fontWeight: '900', fontSize: '13.5px', marginTop: '3px' }}>{v.budget}</div>
                    </div>
                    <div
                      style={{ border: '1px solid rgba(255,255,255,0.12)', borderRadius: '10px', padding: '10px 12px' }}
                    >
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Complete</div>
                      <div style={{ fontWeight: '900', fontSize: '13.5px', marginTop: '3px' }}>{v.pc}</div>
                    </div>
                  </div>
                  <div
                    style={{
                      height: '8px',
                      borderRadius: '999px',
                      background: 'rgba(255,255,255,0.065)',
                      marginTop: '12px',
                    }}
                  >
                    <div style={css(v.pcBar)} />
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      gap: '10px',
                      alignItems: 'center',
                      padding: '10px 12px',
                      borderRadius: '10px',
                      background: 'rgba(255,255,255,0.065)',
                      marginTop: '12px',
                      fontSize: '13px',
                    }}
                  >
                    <Icon name="shield-check" size={18} strokeWidth={2} />
                    <span>
                      Environment set up and access granted by <strong>{v.by}</strong> on {v.on}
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Project environment</h2>
                  </div>
                  {v.env.map((e, ix) => (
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
                        <div style={{ fontWeight: '700', fontSize: '13px' }}>{e.k}</div>
                        <div style={{ fontSize: '12.5px', color: '#B9A6AA', overflowWrap: 'anywhere' }}>{e.v}</div>
                      </div>
                      <span style={css(e.st)}>{e.ok}</span>
                    </div>
                  ))}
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
                  <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Who does what</h2>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <div style={{ minWidth: '600px' }}>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1.1fr 2fr 0.7fr 0.8fr',
                        gap: '12px',
                        padding: '8px 6px',
                        color: '#B9A6AA',
                        fontSize: '11px',
                        fontWeight: '700',
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                        borderBottom: '1px solid rgba(255,255,255,0.12)',
                      }}
                    >
                      <span>Person</span>
                      <span>Role</span>
                      <span>Work assigned</span>
                      <span>Hours</span>
                      <span>Status</span>
                    </div>
                    {v.team.map((t, ix) => (
                      <div
                        key={ix}
                        style={css(
                          `display: grid; grid-template-columns: 1fr 1.1fr 2fr 0.7fr 0.8fr; gap: 12px; padding: 11px 6px; border-bottom: 1px solid rgba(255,255,255,0.12); font-size: 13px; align-items: center; border-radius: 8px; ${t.rowSt ?? ''}`,
                        )}
                      >
                        <strong>{t.n}</strong>
                        <span>{t.r}</span>
                        <span style={{ color: '#E9DCDE' }}>{t.w}</span>
                        <span>{t.h}</span>
                        <span style={{ fontWeight: '700', fontSize: '12.5px' }}>
                          <span style={css(t.dot)} />
                          {t.st}
                        </span>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Your work on this project</h2>
                  </div>
                  {v.me.map((m, ix) => (
                    <div
                      key={ix}
                      style={{ display: 'flex', gap: '10px', padding: '7px 0', fontSize: '13.5px', lineHeight: '1.5' }}
                    >
                      <span style={{ color: '#F2B8C1', fontWeight: '900' }}>→</span>
                      <span>{m.x}</span>
                    </div>
                  ))}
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Milestones</h2>
                  </div>
                  {v.ms.map((m, ix) => (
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
                      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                        <div>
                          <div style={{ fontWeight: '700', fontSize: '13px' }}>{m.a}</div>
                          <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{m.d}</div>
                        </div>
                      </div>
                      <span style={css(m.sp)}>{m.st}</span>
                    </div>
                  ))}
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>{'Files & resources'}</h2>
                  </div>
                  {v.files.map((f, ix) => (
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
                      <div style={{ minWidth: '0' }}>
                        <div style={{ fontWeight: '700', fontSize: '13px', overflowWrap: 'anywhere' }}>{f.n}</div>
                        <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{f.d}</div>
                      </div>
                      <span style={{ fontSize: '12.5px', fontWeight: '700', color: '#F2B8C1' }}>Open</span>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>{'Risks & issues'}</h2>
                  </div>
                  {v.risks.map((r, ix) => (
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
                        <div style={{ fontWeight: '700', fontSize: '13px' }}>{r.a}</div>
                        <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{r.o}</div>
                      </div>
                      <span style={css(r.sp)}>{r.st}</span>
                    </div>
                  ))}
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Meetings</h2>
                  </div>
                  {v.meet.map((m, ix) => (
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
                      <span style={{ fontWeight: '700', fontSize: '13px' }}>{m.a}</span>
                      <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{m.d}</span>
                    </div>
                  ))}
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Request project access</h2>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>
                      Executives and Department Heads create project environments and give access. Ask here if you need
                      to join a project or need a new one set up.
                    </div>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {v.rts.map((x, ix) => (
                        <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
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
                      Project name
                      <input
                        type="text"
                        placeholder="For example: Car 3 · underframe welding"
                        value={v.rn ?? ''}
                        onInput={v.onRn}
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
                        gridColumn: '1 / -1',
                      }}
                    >
                      Why you need it
                      <textarea
                        value={v.rw ?? ''}
                        rows={3}
                        placeholder="Your role and the work you will do"
                        onInput={v.onRw}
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
                    <button
                      type="button"
                      onClick={v.send}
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
                      }}
                    >
                      Send request
                    </button>
                    {v.reqs.map((r, ix) => (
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
                          <div style={{ fontWeight: '700', fontSize: '13px' }}>{r.a}</div>
                          <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{r.b}</div>
                        </div>
                        <span style={css(r.sp)}>{r.st}</span>
                      </div>
                    ))}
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
                      to="/employee/dashboard"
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
                      Dashboard
                    </Link>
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
                    Ask a question about project workspace and get an answer in the portal chat. Most questions are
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
