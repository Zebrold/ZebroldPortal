import { Component } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import { css } from '../../lib/css.js';
import { Rail, Sidebar, TopBar } from '../../components/shell/Manager.jsx';

export default class ManagerAssignDesktop extends Component {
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
      t: '',
      proj: 'Car 2 bogie fit-up',
      who: 'Ananya Iyer',
      pr: 'Medium',
      due: '2026-12-12',
      ck: '',
      cMsg: '',
      cOk: true,
      tf: 'All',
      nudged: {},
      tasks: [
        {
          id: 'T-118',
          t: 'Re-torque bogie mount 3 · SN-118',
          w: 'Ananya Iyer',
          p: 'Car 2 bogie fit-up',
          d: '9 Dec',
          st: 'To Do',
        },
        {
          id: 'T-117',
          t: 'Jig trial readings · line 2',
          w: 'Ananya Iyer',
          p: 'Line 2 tooling setup',
          d: '10 Dec',
          st: 'In Review',
        },
        {
          id: 'T-116',
          t: 'Fit wheelset 2, car end B',
          w: 'S. Prakash',
          p: 'Car 2 bogie fit-up',
          d: '11 Dec',
          st: 'In Progress',
        },
        {
          id: 'T-115',
          t: 'Receiving inspection, door modules',
          w: 'Meera J.',
          p: 'M100A quality',
          d: '8 Dec',
          st: 'Overdue',
        },
        {
          id: 'T-114',
          t: 'Calibrate TW-05 and TW-07',
          w: 'Arun M.',
          p: 'Line 2 tooling setup',
          d: '14 Dec',
          st: 'To Do',
        },
        { id: 'T-112', t: 'Harness routing review notes', w: 'Vikram N.', p: 'M100A quality', d: '5 Dec', st: 'Done' },
      ],
    };
  }
  __rv() {
    const s = this.state;
    const chip = (on) =>
      'height: 36px; padding: 0 14px; border-radius: 999px; cursor: pointer; font: 700 13px Lato, sans-serif; ' +
      (on
        ? 'background: #7B2D36; color: #FFFFFF; border: 1px solid #F2B8C1'
        : 'background: rgba(255,255,255,0.05); color: #E3D3D6; border: 1px solid rgba(255,255,255,0.14)');
    const pill = (t) =>
      'font-size: 11.5px; font-weight: 800; padding: 4px 10px; border-radius: 999px; white-space: nowrap; ' +
      ({
        ok: 'background: rgba(43,172,118,0.16); color: #5FD49B',
        warn: 'background: rgba(242,193,78,0.14); color: #F2C14E',
        bad: 'background: rgba(201,71,90,0.18); color: #F38B99',
      }[t] || 'background: rgba(255,255,255,0.08); color: #D9C8CB');
    const val = (e) => (e && e.target ? e.target.value : '');

    const bar = (pct, c) =>
      'height: 100%; border-radius: 999px; width: ' +
      Math.max(0, Math.min(100, pct)) +
      '%; background: ' +
      (c || 'linear-gradient(90deg, #7B2D36, #C9475A)');

    const fmt = (d) => {
      try {
        return new Date(d + 'T00:00:00').toLocaleDateString('en-GB', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        });
      } catch {
        return d;
      }
    };

    const TEAM = [
      ['Ananya Iyer', 'Assembly technician', 'AI', ['Bogie fit-up', 'Shop-floor safety', 'Crane signalling']],
      ['Arun M.', 'Assembler', 'AM', ['Shop-floor safety', 'Calibrated tools user']],
      [
        'Meera J.',
        'Quality engineer',
        'MJ',
        ['Shop-floor safety', 'Bogie fit-up', 'Calibrated tools user', 'Harness routing'],
      ],
      ['Vikram N.', 'Software engineer', 'VN', ['Shop-floor safety', 'Harness routing']],
      ['S. Prakash', 'Fitter', 'SP', ['Shop-floor safety', 'Calibrated tools user', 'Crane signalling']],
      ['Divya K.', 'Production planner', 'DK', ['Shop-floor safety']],
    ];
    const AVC = { AI: '#7B2D36', AM: '#4F4F70', MJ: '#2F4F6F', VN: '#3F6F4F', SP: '#6A5A2A', DK: '#5A3F6A' };
    const av = (ini) =>
      'width: 36px; height: 36px; flex: none; border-radius: 11px; background: ' +
      (AVC[ini] || '#555') +
      '; color: #FFFFFF; font-size: 12.5px; font-weight: 900; display: flex; align-items: center; justify-content: center';

    const ms = (ok) =>
      'padding: 10px 14px; border-radius: 12px; font-size: 13.5px; font-weight: 700; ' +
      (ok ? 'background: rgba(43,172,118,0.16); color: #5FD49B' : 'background: rgba(201,71,90,0.18); color: #F38B99');
    const PROJ = {
      'Car 2 bogie fit-up': 'Bogie fit-up',
      'Line 2 tooling setup': 'Calibrated tools user',
      'M100A quality': 'Shop-floor safety',
      'R160 harness': 'Harness routing',
    };
    const person = TEAM.find((m) => m[0] === s.who);
    const need = PROJ[s.proj];
    const missing = person && person[3].indexOf(need) < 0;
    const open = (n) => s.tasks.filter((k) => k.w === n && k.st !== 'Done').length;
    const create = () => {
      if ((s.t || '').trim().length < 6) return this.setState({ cMsg: 'Give the task a clear title.', cOk: false });
      if (missing)
        return this.setState({
          cMsg: s.who + ' does not hold “' + need + '”. Assign the test first or choose someone else.',
          cOk: false,
        });
      const id = 'T-' + (119 + s.tasks.length - 6);
      const steps = (s.ck || '').split('\n').filter((x) => x.trim()).length;
      this.setState({
        tasks: [{ id, t: s.t.trim(), w: s.who, p: s.proj, d: fmt(s.due).replace(/ 20\d\d$/, ''), st: 'To Do' }].concat(
          s.tasks,
        ),
        t: '',
        ck: '',
        cMsg:
          id +
          ' assigned to ' +
          s.who +
          (steps ? ' with ' + steps + ' checklist steps' : '') +
          '. It is on their Task Board now.',
        cOk: true,
      });
    };
    const tone = (st) => (st === 'Done' ? 'ok' : st === 'Overdue' ? 'bad' : st === 'In Review' ? 'warn' : '');
    const fl = s.tasks.filter(
      (k) =>
        s.tf === 'All' ||
        (s.tf === 'Needs review' ? k.st === 'In Review' : s.tf === 'Overdue' ? k.st === 'Overdue' : k.st !== 'Done'),
    );
    return {
      summary:
        'Six people report to you. ' +
        s.tasks.filter((k) => k.st === 'In Review').length +
        ' task' +
        (s.tasks.filter((k) => k.st === 'In Review').length === 1 ? ' is' : 's are') +
        ' waiting for your review, ' +
        s.tasks.filter((k) => k.st === 'Overdue').length +
        ' is overdue, and ' +
        TEAM.filter((m) => open(m[0]) < 2)
          .map((m) => m[0])
          .slice(0, 2)
          .join(' and ') +
        ' have the most capacity this week.',
      t: s.t,
      setT: (e) => this.setState({ t: val(e), cMsg: '' }),
      due: s.due,
      setDue: (e) => this.setState({ due: val(e) }),
      ck: s.ck,
      setCk: (e) => this.setState({ ck: val(e) }),
      projs: Object.keys(PROJ).map((p) => ({
        label: p,
        pick: () => this.setState({ proj: p, cMsg: '' }),
        style: chip(s.proj === p),
      })),
      people: TEAM.map((m) => ({
        label: m[0] + ' · ' + open(m[0]),
        pick: () => this.setState({ who: m[0], cMsg: '' }),
        style: chip(s.who === m[0]),
      })),
      prs: ['Low', 'Medium', 'High'].map((p) => ({
        label: p,
        pick: () => this.setState({ pr: p }),
        style: chip(s.pr === p),
      })),
      certWarn: !!missing,
      certTxt: missing ? s.who + ' is not certified for “' + need + '”, which ' + s.proj + ' requires.' : '',
      create,
      cMsgOn: !!s.cMsg,
      cMsg: s.cMsg,
      cMsgSt: ms(s.cOk),
      load: TEAM.map((m) => {
        const n = open(m[0]);
        return {
          n: m[0],
          r: m[1],
          ini: m[2],
          av: av(m[2]),
          c: n + ' open',
          bar: bar((n / 6) * 100, n >= 6 ? '#C9475A' : n >= 4 ? '#F2C14E' : '#2BAC76'),
        };
      }),
      tfs: ['All', 'Open', 'Needs review', 'Overdue'].map((x) => ({
        label: x,
        pick: () => this.setState({ tf: x }),
        style: chip(s.tf === x),
      })),
      tasks: fl.map((k) => {
        const m = TEAM.find((x) => x[0] === k.w) || ['', '', '?'];
        const i = s.tasks.indexOf(k);
        return {
          id: k.id,
          t: k.t,
          w: k.w,
          p: k.p,
          d: k.d,
          st: k.st,
          sp: pill(tone(k.st)),
          ini: m[2],
          av: av(m[2]),
          canRev: k.st === 'In Review',
          accept: () =>
            this.setState({ tasks: s.tasks.map((x, j) => (j === i ? Object.assign({}, x, { st: 'Done' }) : x)) }),
          canNudge: k.st !== 'Done' && k.st !== 'In Review',
          nl: s.nudged[k.id] ? 'Reminder sent ✓' : 'Send reminder',
          nudge: () => this.setState({ nudged: Object.assign({}, s.nudged, { [k.id]: true }) }),
        };
      }),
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
          <Rail active="Assign" v={v} />
          <Sidebar active="Assign" v={v} />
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
                  <Icon name="task" size={17} />
                </span>
                <span style={{ fontSize: '22px', fontWeight: '900' }}>Assign Work</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
                <Link
                  to="/manager/chat"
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
                to="/manager/chat"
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
                to="/manager/hr-records"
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
                  <h1 style={{ fontFamily: 'Lato, sans-serif', fontSize: '30px', fontWeight: '900', margin: '0' }}>
                    Assign Work
                  </h1>
                  <div
                    style={{
                      fontSize: '14px',
                      color: '#B9A6AA',
                      marginTop: '6px',
                      maxWidth: '760px',
                      lineHeight: '1.55',
                    }}
                  >
                    Turn the work packages you receive from the executives into tasks for your team. The portal checks
                    each person’s certificates and current load before you assign, so nobody is given work they are not
                    cleared for.
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <Link
                    to="/manager/approvals"
                    style={{
                      height: '40px',
                      padding: '0 16px',
                      border: '1px solid rgba(255,255,255,0.18)',
                      background: 'rgba(255,255,255,0.06)',
                      color: '#F5ECEE',
                      borderRadius: '999px',
                      font: '700 13px Lato, sans-serif',
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                      display: 'inline-flex',
                      alignItems: 'center',
                      textDecoration: 'none',
                    }}
                  >
                    Attendance approvals
                  </Link>
                  <Link
                    to="/manager/chat"
                    style={{
                      height: '42px',
                      padding: '0 20px',
                      border: 'none',
                      background: '#7B2D36',
                      color: '#FFFFFF',
                      borderRadius: '999px',
                      font: '800 14px Lato, sans-serif',
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                      display: 'inline-flex',
                      alignItems: 'center',
                      textDecoration: 'none',
                    }}
                  >
                    Team chat
                  </Link>
                </div>
              </div>
              <section
                style={{
                  background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '20px',
                  padding: '22px 24px',
                  minWidth: '0',
                }}
              >
                <div style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '0.14em', color: '#F2B8C1' }}>
                  YOUR TEAM TODAY
                </div>
                <p
                  style={{
                    fontSize: '17px',
                    lineHeight: '1.6',
                    color: '#FFFFFF',
                    margin: '8px 0 0',
                    maxWidth: '920px',
                  }}
                >
                  {v.summary}
                </p>
                <p
                  style={{
                    fontSize: '14px',
                    lineHeight: '1.65',
                    color: '#D9C8CB',
                    margin: '8px 0 0',
                    maxWidth: '860px',
                  }}
                >
                  Work package EX-2041 (M100A bogie line, car 2) came from the Group CEO office on 2 December. Split it
                  into tasks below; each task appears on the person’s Task Board straight away and in the project
                  channel if you choose to share it.
                </p>
              </section>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
                  gap: '20px',
                  alignItems: 'start',
                }}
              >
                <section
                  style={{
                    background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '20px',
                    padding: '22px 24px',
                    minWidth: '0',
                  }}
                >
                  <div style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '0.14em', color: '#F2B8C1' }}>
                    NEW TASK
                  </div>
                  <h2 style={{ fontSize: '19px', fontWeight: '900', margin: '0', color: '#FFFFFF', marginTop: '6px' }}>
                    Create and assign a task
                  </h2>
                  <p
                    style={{
                      fontSize: '14px',
                      lineHeight: '1.65',
                      color: '#D9C8CB',
                      margin: '8px 0 0',
                      maxWidth: '860px',
                    }}
                  >
                    Give the task a clear title, choose the project and the person, and list the checks you expect. If
                    the project needs a certificate the person does not hold, the portal stops you and suggests
                    assigning the test first.
                  </p>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '12px',
                      fontWeight: '800',
                      color: '#B9A6AA',
                      letterSpacing: '0.04em',
                      margin: '14px 0 6px',
                    }}
                  >
                    Task title
                  </label>
                  <input
                    value={v.t ?? ''}
                    onChange={v.setT}
                    placeholder="For example: Re-torque bogie mount 4 and record on QC-14"
                    style={{
                      width: '100%',
                      height: '44px',
                      boxSizing: 'border-box',
                      padding: '0 14px',
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.16)',
                      borderRadius: '12px',
                      color: '#F5ECEE',
                      font: '14px Lato, sans-serif',
                      colorScheme: 'dark',
                    }}
                  />
                  <label
                    style={{
                      display: 'block',
                      fontSize: '12px',
                      fontWeight: '800',
                      color: '#B9A6AA',
                      letterSpacing: '0.04em',
                      margin: '14px 0 6px',
                    }}
                  >
                    Project
                  </label>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {v.projs.map((x, ix) => (
                      <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                        {x.label}
                      </button>
                    ))}
                  </div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '12px',
                      fontWeight: '800',
                      color: '#B9A6AA',
                      letterSpacing: '0.04em',
                      margin: '14px 0 6px',
                    }}
                  >
                    Assign to
                  </label>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {v.people.map((x, ix) => (
                      <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                        {x.label}
                      </button>
                    ))}
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    <div>
                      <label
                        style={{
                          display: 'block',
                          fontSize: '12px',
                          fontWeight: '800',
                          color: '#B9A6AA',
                          letterSpacing: '0.04em',
                          margin: '14px 0 6px',
                        }}
                      >
                        Priority
                      </label>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        {v.prs.map((x, ix) => (
                          <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                            {x.label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label
                        style={{
                          display: 'block',
                          fontSize: '12px',
                          fontWeight: '800',
                          color: '#B9A6AA',
                          letterSpacing: '0.04em',
                          margin: '14px 0 6px',
                        }}
                      >
                        Due date
                      </label>
                      <input
                        type="date"
                        value={v.due ?? ''}
                        onChange={v.setDue}
                        style={{
                          width: '100%',
                          height: '44px',
                          boxSizing: 'border-box',
                          padding: '0 14px',
                          background: 'rgba(255,255,255,0.06)',
                          border: '1px solid rgba(255,255,255,0.16)',
                          borderRadius: '12px',
                          color: '#F5ECEE',
                          font: '14px Lato, sans-serif',
                          colorScheme: 'dark',
                        }}
                      />
                    </div>
                  </div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '12px',
                      fontWeight: '800',
                      color: '#B9A6AA',
                      letterSpacing: '0.04em',
                      margin: '14px 0 6px',
                    }}
                  >
                    Checklist (one step per line)
                  </label>
                  <textarea
                    value={v.ck ?? ''}
                    onChange={v.setCk}
                    placeholder={'Collect calibrated wrench\nTorque in star sequence\nRecord values on QC-14'}
                    style={{
                      width: '100%',
                      height: '90px',
                      boxSizing: 'border-box',
                      padding: '12px 14px',
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.16)',
                      borderRadius: '12px',
                      color: '#F5ECEE',
                      font: '14px Lato, sans-serif',
                      colorScheme: 'dark',
                      resize: 'vertical',
                    }}
                  />
                  {v.certWarn ? (
                    <div
                      style={{
                        padding: '12px 14px',
                        borderRadius: '12px',
                        background: 'rgba(242,193,78,0.12)',
                        color: '#F2C14E',
                        fontSize: '13.5px',
                        lineHeight: '1.55',
                        marginTop: '12px',
                      }}
                    >
                      {v.certTxt}{' '}
                      <Link to="/manager/certification-builder" style={{ color: '#F2C14E', fontWeight: '800' }}>
                        Assign the test →
                      </Link>
                    </div>
                  ) : null}
                  <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '14px' }}>
                    <button
                      type="button"
                      onClick={v.create}
                      style={{
                        height: '42px',
                        padding: '0 20px',
                        border: 'none',
                        background: '#7B2D36',
                        color: '#FFFFFF',
                        borderRadius: '999px',
                        font: '800 14px Lato, sans-serif',
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      Assign task
                    </button>
                  </div>
                  {v.cMsgOn ? <div style={css(`${v.cMsgSt ?? ''}; margin-top: 12px`)}>{v.cMsg}</div> : null}
                </section>
                <section
                  style={{
                    background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '20px',
                    padding: '22px 24px',
                    minWidth: '0',
                  }}
                >
                  <div style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '0.14em', color: '#F2B8C1' }}>
                    WORKLOAD
                  </div>
                  <h2 style={{ fontSize: '19px', fontWeight: '900', margin: '0', color: '#FFFFFF', marginTop: '6px' }}>
                    Who has capacity
                  </h2>
                  <p
                    style={{
                      fontSize: '14px',
                      lineHeight: '1.65',
                      color: '#D9C8CB',
                      margin: '8px 0 0',
                      maxWidth: '860px',
                    }}
                  >
                    Open tasks per person this week. Try to keep everyone under five so urgent snags can still be picked
                    up; the bar turns amber at four and red at six.
                  </p>
                  <div style={{ marginTop: '10px' }}>
                    {v.load.map((p, ix) => (
                      <div
                        key={ix}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          padding: '12px 0',
                          borderBottom: '1px solid rgba(255,255,255,0.08)',
                        }}
                      >
                        <span style={css(p.av)}>{p.ini}</span>
                        <div style={{ flex: '1', minWidth: '0' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                            <span style={{ fontWeight: '800', fontSize: '14px' }}>{p.n}</span>
                            <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{p.c}</span>
                          </div>
                          <div style={{ fontSize: '12px', color: '#B9A6AA', marginTop: '2px' }}>{p.r}</div>
                          <div
                            style={{
                              height: '6px',
                              borderRadius: '999px',
                              background: 'rgba(255,255,255,0.08)',
                              marginTop: '6px',
                              overflow: 'hidden',
                            }}
                          >
                            <div style={css(p.bar)} />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
              <section
                style={{
                  background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '20px',
                  padding: '22px 24px',
                  minWidth: '0',
                }}
              >
                <div style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '0.14em', color: '#F2B8C1' }}>
                  ASSIGNED
                </div>
                <h2 style={{ fontSize: '19px', fontWeight: '900', margin: '0', color: '#FFFFFF', marginTop: '6px' }}>
                  Tasks you have assigned
                </h2>
                <p
                  style={{
                    fontSize: '14px',
                    lineHeight: '1.65',
                    color: '#D9C8CB',
                    margin: '8px 0 0',
                    maxWidth: '860px',
                  }}
                >
                  Everything your team is working on, newest first. Send a reminder when something is close to its due
                  date, or mark it accepted once you have reviewed the work.
                </p>
                <div style={{ marginTop: '10px' }}>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {v.tfs.map((x, ix) => (
                      <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                        {x.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div style={{ marginTop: '8px' }}>
                  {v.tasks.map((k, ix) => (
                    <div
                      key={ix}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '12px 0',
                        borderBottom: '1px solid rgba(255,255,255,0.08)',
                        flexWrap: 'wrap',
                      }}
                    >
                      <span style={css(k.av)}>{k.ini}</span>
                      <div style={{ flex: '1', minWidth: '220px' }}>
                        <div style={{ fontWeight: '800', fontSize: '14.5px' }}>
                          {k.id} · {k.t}
                        </div>
                        <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                          {k.w} · {k.p} · due {k.d}
                        </div>
                      </div>
                      <span style={css(k.sp)}>{k.st}</span>
                      {k.canRev ? (
                        <button
                          type="button"
                          onClick={k.accept}
                          style={{
                            padding: '0 20px',
                            border: 'none',
                            background: '#7B2D36',
                            color: '#FFFFFF',
                            borderRadius: '999px',
                            font: '800 14px Lato, sans-serif',
                            cursor: 'pointer',
                            whiteSpace: 'nowrap',
                            height: '34px',
                            fontSize: '12.5px',
                          }}
                        >
                          Accept work
                        </button>
                      ) : null}
                      {k.canNudge ? (
                        <button
                          type="button"
                          onClick={k.nudge}
                          style={{
                            padding: '0 16px',
                            border: '1px solid rgba(255,255,255,0.18)',
                            background: 'rgba(255,255,255,0.06)',
                            color: '#F5ECEE',
                            borderRadius: '999px',
                            font: '700 13px Lato, sans-serif',
                            cursor: 'pointer',
                            whiteSpace: 'nowrap',
                            textDecoration: 'none',
                            display: 'inline-flex',
                            alignItems: 'center',
                            height: '34px',
                            fontSize: '12.5px',
                          }}
                        >
                          {k.nl}
                        </button>
                      ) : null}
                    </div>
                  ))}
                </div>
              </section>
            </main>
          </div>
        </div>
      </div>
    );
  }
}
