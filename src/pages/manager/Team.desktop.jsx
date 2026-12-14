import { Component } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import { css } from '../../lib/css.js';
import { Rail, Sidebar, TopBar } from '../../components/shell/Manager.jsx';

export default class ManagerTeamDesktop extends Component {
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
      nt: '',
      nd: '2026-12-14',
      shMsg: '',
      shOk: true,
      shift: { 0: 'Morning', 1: 'Evening', 2: 'General', 3: 'General', 4: 'Morning', 5: 'General' },
      days: {
        0: [0, 1, 2, 3, 4, 5],
        1: [0, 1, 2, 3, 4, 5],
        2: [0, 1, 2, 3, 4],
        3: [0, 1, 2, 3, 4],
        4: [0, 1, 2, 3, 4, 5],
        5: [0, 1, 2, 3, 4, 5],
      },
      tasks: {
        0: [
          ['Re-torque bogie mount 3 · SN-118', 'Due 9 Dec', 'To Do'],
          ['Jig trial readings · line 2', 'Due 10 Dec', 'In Review'],
        ],
        1: [['Calibrate TW-05 and TW-07', 'Due 14 Dec', 'To Do']],
        2: [['Receiving inspection, door modules', 'Due 8 Dec', 'Overdue']],
        3: [['Harness routing review notes', 'Done 5 Dec', 'Done']],
        4: [['Fit wheelset 2, car end B', 'Due 11 Dec', 'In Progress']],
        5: [],
      },
      leave: {
        0: [
          [
            'Earned leave · 21–23 Dec',
            'Family function in Vijayawada. Overlaps with your own leave on 21–24 Dec.',
            'Pending',
          ],
        ],
        3: [['Casual leave · 18 Dec', 'Visa appointment in Frankfurt.', 'Pending']],
      },
      notes: { 0: 'Strong on fit-up quality. Goal for Q1: lead the car end B fit-up and pass the harness re-test.' },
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
    const INFO = [
      [
        'ZB-00142',
        'Joined Mar 2025',
        '+91 90000 11421',
        'Ananya came from the Careers portal’s first graduate intake. She is your most reliable fitter on car 2 and is working towards the harness routing certificate.',
        41,
        [14.5, 4, 9],
      ],
      [
        'ZB-00131',
        'Joined Jan 2024',
        '+91 90000 11311',
        'Arun runs the evening shift on line 2 tooling. He is your go-to person for torque tools and needs the bogie fit-up certificate before he can cover car 2.',
        55,
        [9, 2, 10],
      ],
      [
        'ZB-00097',
        'Joined Aug 2023',
        '+91 90000 10971',
        'Meera owns quality on the M100A demo car: receiving inspections, snags and sign-offs. She deputises for you when you are away.',
        44,
        [16, 6, 12],
      ],
      [
        'ZB-00103',
        'Joined Oct 2023 · Frankfurt',
        '+49 69 5000 1030',
        'Vikram works on harness and software from the Frankfurt office and joins the bay calls remotely. He is on Frankfurt hours, five days a week.',
        38,
        [12, 5, 11],
      ],
      [
        'ZB-00118',
        'Joined Feb 2024',
        '+91 90000 11181',
        'Prakash is a senior fitter on wheelsets and frames. He is on sick leave today and back tomorrow.',
        30,
        [7, 3, 4],
      ],
      [
        'ZB-00121',
        'Joined May 2024',
        '+91 90000 11211',
        'Divya plans the bay: material calls, crane slots and the daily sequence. She was late today because of a bus breakdown.',
        42,
        [11, 6, 12],
      ],
    ];
    const STATUS = [
      ['Present', 'In since 06:52'],
      ['Later shift', 'Starts 14:00'],
      ['Present', 'In since 07:01'],
      ['Remote', 'Frankfurt · 08:42 local'],
      ['On leave', 'Sick leave today'],
      ['Late', 'In at 07:22'],
    ];
    const SH = {
      General: ['09:00', '18:00', 'G'],
      Morning: ['06:00', '15:00', 'M'],
      Evening: ['14:00', '23:00', 'E'],
      Night: ['22:00', '07:00', 'N'],
    };
    const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const i = s.sel,
      m = TEAM[i],
      inf = INFO[i];
    const dot = (st) =>
      'position: absolute; right: -3px; bottom: -3px; width: 10px; height: 10px; border-radius: 50%; border: 2px solid #2A0F14; background: ' +
      (st === 'Present' ? '#2BAC76' : st === 'On leave' ? '#C9475A' : st === 'Late' ? '#F2C14E' : '#8A7A7D');
    const tl = s.tasks[i] || [],
      lv = s.leave[i] || [];
    const pend = Object.keys(s.leave).reduce((a, k) => a + s.leave[k].filter((l) => l[2] === 'Pending').length, 0);
    const setLeave = (k, st) =>
      this.setState({ leave: Object.assign({}, s.leave, { [i]: lv.map((l, j) => (j === k ? [l[0], l[1], st] : l)) }) });
    const sh = SH[s.shift[i]],
      dl = s.days[i];
    return {
      summary:
        'Six people report to you: four on the bay floor today, one working from Frankfurt and one on sick leave. ' +
        (pend ? pend + ' leave request' + (pend === 1 ? ' is' : 's are') + ' waiting for you, ' : '') +
        'one task is overdue and Arun M. is over 54 hours this week.',
      kp: [
        ['people in your team', '6'],
        ['present today', '4'],
        [
          'open tasks',
          String(Object.keys(s.tasks).reduce((a, k) => a + s.tasks[k].filter((t) => t[2] !== 'Done').length, 0)),
        ],
        ['leave requests', String(pend)],
      ].map((k) => ({ a: k[0], b: k[1] })),
      members: TEAM.map((p, k) => ({
        n: p[0],
        r: p[1],
        ini: p[2],
        s: STATUS[k][0] + ' · ' + STATUS[k][1],
        av: 'position: relative; ' + av(p[2]).replace('width: 36px; height: 36px', 'width: 40px; height: 40px'),
        dot: dot(STATUS[k][0]),
        pick: () => this.setState({ sel: k, shMsg: '' }),
        row:
          'width: 100%; display: flex; align-items: center; gap: 12px; padding: 10px; margin-bottom: 4px; border-radius: 14px; cursor: pointer; ' +
          (k === i
            ? 'background: rgba(123,45,54,0.5); border: 1px solid rgba(242,184,193,0.4)'
            : 'background: transparent; border: 1px solid transparent'),
      })),
      pAv: av(m[2])
        .replace('width: 36px; height: 36px', 'width: 64px; height: 64px')
        .replace('border-radius: 11px', 'border-radius: 18px')
        .replace('font-size: 12.5px', 'font-size: 22px'),
      pIni: m[2],
      pName: m[0],
      pRole: m[1] + ' · Manufacturing & Assembly',
      pMeta: inf[0] + ' · ' + inf[1] + ' · ' + inf[2],
      pSt: STATUS[i][0],
      pSp: pill(
        STATUS[i][0] === 'Present' ? 'ok' : STATUS[i][0] === 'On leave' ? 'bad' : STATUS[i][0] === 'Late' ? 'warn' : '',
      ),
      pAbout: inf[3],
      shifts: Object.keys(SH).map((k) => ({
        label: k + ' · ' + SH[k][0] + '–' + SH[k][1],
        pick: () => this.setState({ shift: Object.assign({}, s.shift, { [i]: k }), shMsg: '' }),
        style: chip(s.shift[i] === k),
      })),
      days: DAYS.map((d, k) => ({
        label: d,
        pick: () =>
          this.setState({
            days: Object.assign({}, s.days, {
              [i]: dl.indexOf(k) >= 0 ? dl.filter((x) => x !== k) : dl.concat([k]).sort(),
            }),
            shMsg: '',
          }),
        style: chip(dl.indexOf(k) >= 0),
      })),
      hoursTxt: dl.length + ' days × 9 hours = ' + dl.length * 9 + ' hours a week · ' + sh[0] + ' to ' + sh[1],
      saveShift: () => {
        if (dl.length < 4) return this.setState({ shMsg: 'Choose at least four working days.', shOk: false });
        this.setState({
          shMsg:
            m[0] +
            '’s office hours are now ' +
            s.shift[i].toLowerCase() +
            ' (' +
            sh[0] +
            '–' +
            sh[1] +
            '), ' +
            dl.map((k) => DAYS[k]).join(', ') +
            ', from Monday 14 Dec. HR and ' +
            m[0].split(' ')[0] +
            ' have been notified.',
          shOk: true,
        });
      },
      shMsgOn: !!s.shMsg,
      shMsg: s.shMsg,
      shMsgSt: ms(s.shOk),
      taskCount: tl.filter((t) => t[2] !== 'Done').length + ' open',
      tasks: tl.map((t) => ({
        t: t[0],
        d: t[1],
        st: t[2],
        sp: pill(t[2] === 'Done' ? 'ok' : t[2] === 'Overdue' ? 'bad' : t[2] === 'In Review' ? 'warn' : ''),
      })),
      nt: s.nt,
      nd: s.nd,
      setNt: (e) => this.setState({ nt: val(e) }),
      setNd: (e) => this.setState({ nd: val(e) }),
      addTask: () => {
        if ((s.nt || '').trim().length < 4) return;
        this.setState({
          tasks: Object.assign({}, s.tasks, {
            [i]: tl.concat([[s.nt.trim(), 'Due ' + fmt(s.nd).replace(/ 20\d\d$/, ''), 'To Do']]),
          }),
          nt: '',
        });
      },
      bal: [
        ['earned', inf[5][0]],
        ['casual', inf[5][1]],
        ['sick', inf[5][2]],
      ].map((b) => ({ t: b[0] + ' days left', v: String(b[1]) })),
      leaves: lv.map((l, k) => ({
        t: l[0],
        d: l[1],
        st: l[2],
        sp: pill(l[2] === 'Approved' ? 'ok' : l[2] === 'Declined' ? 'bad' : 'warn'),
        open: l[2] === 'Pending',
        ok: () => setLeave(k, 'Approved'),
        no: () => setLeave(k, 'Declined'),
      })),
      noLeave: !lv.length,
      certs: ['Shop-floor safety', 'Bogie fit-up', 'Calibrated tools user', 'Crane signalling', 'Harness routing'].map(
        (c) => {
          const h = m[3].indexOf(c) >= 0;
          return { n: c, st: h ? 'Holds' : 'Not yet', sp: pill(h ? 'ok' : '') };
        },
      ),
      wkTxt: inf[4] + ' of 48 h',
      wkBar: bar(
        (inf[4] / 60) * 100,
        inf[4] > 54 ? '#F2C14E' : inf[4] < 35 ? '#C9475A' : 'linear-gradient(90deg, #7B2D36, #C9475A)',
      ),
      wkNote:
        inf[4] > 54
          ? 'Over 54 hours: approve overtime or rebalance the work.'
          : inf[4] < 35
            ? 'Under plan because of leave this week.'
            : 'On plan.',
      note: s.notes[i] || '',
      setNote: (e) => this.setState({ notes: Object.assign({}, s.notes, { [i]: val(e) }) }),
      noteMeta: 'Last check-in: 2 Dec · next due 16 Dec',
      saveNote: () => this.setState({ notes: Object.assign({}, s.notes) }),
      roster: TEAM.map((p, k) => ({
        n: p[0],
        d: DAYS.map((d, j) => {
          const off = s.days[k].indexOf(j) < 0;
          const lvd = k === 4 && j === 0;
          const t = lvd ? 'L' : off ? '–' : SH[s.shift[k]][2];
          return {
            t,
            st:
              'text-align: center; padding: 6px 0; border-radius: 8px; font-weight: 900; ' +
              (t === 'L'
                ? 'background: rgba(201,71,90,0.2); color: #F38B99'
                : t === '–'
                  ? 'color: #8C777B'
                  : 'background: rgba(255,255,255,0.06); color: #F5ECEE'),
          };
        }),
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
          <Rail active="Team" v={v} />
          <Sidebar active="Team" v={v} />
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
                <span style={{ fontSize: '22px', fontWeight: '900' }}>My Team</span>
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
                    My Team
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
                    Everyone who reports to you in one place: their profile, office hours, tasks, leave, certificates
                    and how their week is going. Changes you make here go to HR and the person’s own portal straight
                    away.
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <Link
                    to="/manager/assign-work"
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
                    Assign work
                  </Link>
                  <Link
                    to="/manager/approvals"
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
                    Attendance approvals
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
                  {'TEAM OVERVIEW · MANUFACTURING & ASSEMBLY · BAY 2'}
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
                <div
                  style={{
                    display: 'flex',
                    gap: '36px',
                    flexWrap: 'wrap',
                    marginTop: '18px',
                    paddingTop: '16px',
                    borderTop: '1px solid rgba(255,255,255,0.1)',
                  }}
                >
                  {v.kp.map((k, ix) => (
                    <div key={ix}>
                      <div style={{ fontSize: '24px', fontWeight: '900' }}>{k.b}</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>{k.a}</div>
                    </div>
                  ))}
                </div>
              </section>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'minmax(260px, 320px) minmax(0, 1fr)',
                  gap: '20px',
                  alignItems: 'start',
                }}
              >
                <section
                  style={{
                    background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '20px',
                    minWidth: '0',
                    padding: '14px',
                  }}
                >
                  <div
                    style={{
                      fontSize: '11px',
                      fontWeight: '900',
                      letterSpacing: '0.14em',
                      color: '#F2B8C1',
                      padding: '6px 8px 10px',
                    }}
                  >
                    TEAM MEMBERS
                  </div>
                  {v.members.map((m, ix) => (
                    <button key={ix} type="button" onClick={m.pick} style={css(m.row)}>
                      <span style={css(m.av)}>
                        <span>{m.ini}</span>
                        <span style={css(m.dot)} />
                      </span>
                      <span style={{ flex: '1', minWidth: '0', textAlign: 'left' }}>
                        <span style={{ display: 'block', font: '800 14px Lato, sans-serif', color: '#F5ECEE' }}>
                          {m.n}
                        </span>
                        <span
                          style={{
                            display: 'block',
                            font: '600 12px Lato, sans-serif',
                            color: '#B9A6AA',
                            marginTop: '2px',
                          }}
                        >
                          {m.r}
                        </span>
                        <span
                          style={{
                            display: 'block',
                            font: '600 11.5px Lato, sans-serif',
                            color: '#D9C8CB',
                            marginTop: '3px',
                          }}
                        >
                          {m.s}
                        </span>
                      </span>
                    </button>
                  ))}
                </section>
                <section
                  style={{
                    background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '20px',
                    minWidth: '0',
                    padding: '24px 26px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
                    <span style={css(v.pAv)}>{v.pIni}</span>
                    <div style={{ flex: '1', minWidth: '220px' }}>
                      <div style={{ fontSize: '22px', fontWeight: '900' }}>{v.pName}</div>
                      <div style={{ fontSize: '13.5px', color: '#D9C8CB', marginTop: '3px' }}>{v.pRole}</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '4px' }}>{v.pMeta}</div>
                    </div>
                    <span style={css(v.pSp)}>{v.pSt}</span>
                  </div>
                  <p
                    style={{
                      fontSize: '14px',
                      lineHeight: '1.65',
                      color: '#D9C8CB',
                      margin: '8px 0 0',
                      maxWidth: '860px',
                    }}
                  >
                    {v.pAbout}
                  </p>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '12px' }}>
                    <Link
                      to="/manager/chat"
                      style={{
                        padding: '0 16px',
                        border: '1px solid rgba(255,255,255,0.18)',
                        background: 'rgba(255,255,255,0.06)',
                        color: '#F5ECEE',
                        borderRadius: '999px',
                        font: '700 13px Lato, sans-serif',
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                        height: '34px',
                        fontSize: '12.5px',
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                      }}
                    >
                      Message
                    </Link>
                    <a
                      href="tel:+919000011111"
                      style={{
                        padding: '0 16px',
                        border: '1px solid rgba(255,255,255,0.18)',
                        background: 'rgba(255,255,255,0.06)',
                        color: '#F5ECEE',
                        borderRadius: '999px',
                        font: '700 13px Lato, sans-serif',
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                        height: '34px',
                        fontSize: '12.5px',
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                      }}
                    >
                      Call
                    </a>
                    <Link
                      to="/manager/certification-builder"
                      style={{
                        padding: '0 16px',
                        border: '1px solid rgba(255,255,255,0.18)',
                        background: 'rgba(255,255,255,0.06)',
                        color: '#F5ECEE',
                        borderRadius: '999px',
                        font: '700 13px Lato, sans-serif',
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                        height: '34px',
                        fontSize: '12.5px',
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                      }}
                    >
                      Assign a certification
                    </Link>
                  </div>
                  <div
                    style={{
                      fontSize: '13px',
                      fontWeight: '900',
                      color: '#FFFFFF',
                      paddingBottom: '8px',
                      borderBottom: '1px solid rgba(255,255,255,0.14)',
                      marginTop: '18px',
                    }}
                  >
                    Office hours and shift
                  </div>
                  <p style={{ fontSize: '13px', lineHeight: '1.6', color: '#B9A6AA', margin: '8px 0 0' }}>
                    Changes start from next Monday. The person is notified and the gate readers use the new hours for
                    late and early flags.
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
                    Shift
                  </label>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {v.shifts.map((x, ix) => (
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
                    Working days
                  </label>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {v.days.map((x, ix) => (
                      <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                        {x.label}
                      </button>
                    ))}
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '10px',
                      marginTop: '12px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <span style={{ fontSize: '13px', color: '#D9C8CB' }}>{v.hoursTxt}</span>
                    <button
                      type="button"
                      onClick={v.saveShift}
                      style={{
                        padding: '0 20px',
                        border: 'none',
                        background: '#7B2D36',
                        color: '#FFFFFF',
                        borderRadius: '999px',
                        font: '800 14px Lato, sans-serif',
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                        height: '36px',
                        fontSize: '13px',
                      }}
                    >
                      Save office hours
                    </button>
                  </div>
                  {v.shMsgOn ? <div style={css(`${v.shMsgSt ?? ''}; margin-top: 12px`)}>{v.shMsg}</div> : null}
                  <div
                    style={{
                      fontSize: '13px',
                      fontWeight: '900',
                      color: '#FFFFFF',
                      paddingBottom: '8px',
                      borderBottom: '1px solid rgba(255,255,255,0.14)',
                      marginTop: '18px',
                    }}
                  >
                    Tasks · {v.taskCount}
                  </div>
                  {v.tasks.map((t, ix) => (
                    <div
                      key={ix}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '12px 0',
                        borderBottom: '1px solid rgba(255,255,255,0.08)',
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: '800', fontSize: '13.5px' }}>{t.t}</div>
                        <div style={{ fontSize: '12px', color: '#B9A6AA' }}>{t.d}</div>
                      </div>
                      <span style={css(t.sp)}>{t.st}</span>
                    </div>
                  ))}
                  <div style={{ display: 'flex', gap: '8px', marginTop: '10px', flexWrap: 'wrap' }}>
                    <input
                      value={v.nt ?? ''}
                      onChange={v.setNt}
                      placeholder="Quick task for this person"
                      style={{
                        width: '100%',
                        boxSizing: 'border-box',
                        padding: '0 14px',
                        background: 'rgba(255,255,255,0.06)',
                        border: '1px solid rgba(255,255,255,0.16)',
                        borderRadius: '12px',
                        color: '#F5ECEE',
                        font: '14px Lato, sans-serif',
                        colorScheme: 'dark',
                        flex: '1',
                        minWidth: '200px',
                        height: '40px',
                      }}
                    />
                    <input
                      type="date"
                      value={v.nd ?? ''}
                      onChange={v.setNd}
                      style={{
                        boxSizing: 'border-box',
                        padding: '0 14px',
                        background: 'rgba(255,255,255,0.06)',
                        border: '1px solid rgba(255,255,255,0.16)',
                        borderRadius: '12px',
                        color: '#F5ECEE',
                        font: '14px Lato, sans-serif',
                        colorScheme: 'dark',
                        width: '160px',
                        height: '40px',
                      }}
                    />
                    <button
                      type="button"
                      onClick={v.addTask}
                      style={{
                        padding: '0 20px',
                        border: 'none',
                        background: '#7B2D36',
                        color: '#FFFFFF',
                        borderRadius: '999px',
                        font: '800 14px Lato, sans-serif',
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                        height: '36px',
                        fontSize: '13px',
                      }}
                    >
                      Assign
                    </button>
                  </div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                      gap: '24px',
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontSize: '13px',
                          fontWeight: '900',
                          color: '#FFFFFF',
                          paddingBottom: '8px',
                          borderBottom: '1px solid rgba(255,255,255,0.14)',
                          marginTop: '18px',
                        }}
                      >
                        Leave
                      </div>
                      <div style={{ display: 'flex', gap: '18px', marginTop: '10px', flexWrap: 'wrap' }}>
                        {v.bal.map((b, ix) => (
                          <div key={ix}>
                            <div style={{ fontSize: '20px', fontWeight: '900' }}>{b.v}</div>
                            <div style={{ fontSize: '12px', color: '#B9A6AA' }}>{b.t}</div>
                          </div>
                        ))}
                      </div>
                      {v.leaves.map((l, ix) => (
                        <div
                          key={ix}
                          style={{
                            marginTop: '12px',
                            padding: '12px',
                            borderRadius: '12px',
                            background: 'rgba(255,255,255,0.04)',
                            border: '1px solid rgba(255,255,255,0.1)',
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                            <span style={{ fontWeight: '800', fontSize: '13.5px' }}>{l.t}</span>
                            <span style={css(l.sp)}>{l.st}</span>
                          </div>
                          <div style={{ fontSize: '12.5px', color: '#D9C8CB', marginTop: '4px', lineHeight: '1.5' }}>
                            {l.d}
                          </div>
                          {l.open ? (
                            <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
                              <button
                                type="button"
                                onClick={l.ok}
                                style={{
                                  padding: '0 20px',
                                  border: 'none',
                                  background: '#7B2D36',
                                  color: '#FFFFFF',
                                  borderRadius: '999px',
                                  font: '800 14px Lato, sans-serif',
                                  cursor: 'pointer',
                                  whiteSpace: 'nowrap',
                                  height: '32px',
                                  fontSize: '12.5px',
                                }}
                              >
                                Approve
                              </button>
                              <button
                                type="button"
                                onClick={l.no}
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
                                  fontSize: '12.5px',
                                  height: '32px',
                                }}
                              >
                                Decline
                              </button>
                            </div>
                          ) : null}
                        </div>
                      ))}
                      {v.noLeave ? (
                        <p style={{ fontSize: '13px', color: '#B9A6AA', margin: '10px 0 0' }}>
                          No leave requests waiting.
                        </p>
                      ) : null}
                    </div>
                    <div>
                      <div
                        style={{
                          fontSize: '13px',
                          fontWeight: '900',
                          color: '#FFFFFF',
                          paddingBottom: '8px',
                          borderBottom: '1px solid rgba(255,255,255,0.14)',
                          marginTop: '18px',
                        }}
                      >
                        Certificates
                      </div>
                      {v.certs.map((c, ix) => (
                        <div
                          key={ix}
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            gap: '10px',
                            padding: '9px 0',
                            borderBottom: '1px solid rgba(255,255,255,0.08)',
                            fontSize: '13.5px',
                          }}
                        >
                          <span style={{ fontWeight: '700' }}>{c.n}</span>
                          <span style={css(c.sp)}>{c.st}</span>
                        </div>
                      ))}
                      <div
                        style={{
                          fontSize: '13px',
                          fontWeight: '900',
                          color: '#FFFFFF',
                          paddingBottom: '8px',
                          borderBottom: '1px solid rgba(255,255,255,0.14)',
                          marginTop: '18px',
                        }}
                      >
                        This week
                      </div>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          fontSize: '13px',
                          marginTop: '10px',
                        }}
                      >
                        <span style={{ color: '#D9C8CB' }}>Hours worked</span>
                        <strong>{v.wkTxt}</strong>
                      </div>
                      <div
                        style={{
                          height: '8px',
                          borderRadius: '999px',
                          background: 'rgba(255,255,255,0.08)',
                          marginTop: '8px',
                          overflow: 'hidden',
                        }}
                      >
                        <div style={css(v.wkBar)} />
                      </div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '8px' }}>{v.wkNote}</div>
                    </div>
                  </div>
                  <div
                    style={{
                      fontSize: '13px',
                      fontWeight: '900',
                      color: '#FFFFFF',
                      paddingBottom: '8px',
                      borderBottom: '1px solid rgba(255,255,255,0.14)',
                      marginTop: '18px',
                    }}
                  >
                    One-to-one notes · private to you
                  </div>
                  <textarea
                    value={v.note ?? ''}
                    onChange={v.setNote}
                    placeholder="Goals, feedback and anything you agreed in your last check-in"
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
                      marginTop: '10px',
                    }}
                  />
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '10px',
                      marginTop: '8px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{v.noteMeta}</span>
                    <button
                      type="button"
                      onClick={v.saveNote}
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
                      Save note
                    </button>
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
                  ROSTER
                </div>
                <h2 style={{ fontSize: '19px', fontWeight: '900', margin: '0', color: '#FFFFFF', marginTop: '6px' }}>
                  Shift roster · next week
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
                  Who works when, Monday to Sunday. G is the general shift (09:00–18:00), M morning (06:00–15:00), E
                  evening (14:00–23:00), L approved leave and a dash a weekly off. Edit a person’s hours above and their
                  row updates here.
                </p>
                <div style={{ marginTop: '14px', overflowX: 'auto' }}>
                  <div style={{ minWidth: '640px' }}>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '1.6fr repeat(7, 1fr)',
                        gap: '6px',
                        padding: '6px 0',
                        fontSize: '11px',
                        fontWeight: '800',
                        letterSpacing: '0.08em',
                        color: '#B9A6AA',
                      }}
                    >
                      <span>PERSON</span>
                      <span>MON</span>
                      <span>TUE</span>
                      <span>WED</span>
                      <span>THU</span>
                      <span>FRI</span>
                      <span>SAT</span>
                      <span>SUN</span>
                    </div>
                    {v.roster.map((r, ix) => (
                      <div
                        key={ix}
                        style={{
                          display: 'grid',
                          gridTemplateColumns: '1.6fr repeat(7, 1fr)',
                          gap: '6px',
                          padding: '8px 0',
                          borderBottom: '1px solid rgba(255,255,255,0.08)',
                          alignItems: 'center',
                          fontSize: '12.5px',
                        }}
                      >
                        <span style={{ fontWeight: '800', fontSize: '13.5px' }}>{r.n}</span>
                        {r.d.map((c, jx) => (
                          <span key={jx} style={css(c.st)}>
                            {c.t}
                          </span>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            </main>
          </div>
        </div>
      </div>
    );
  }
}
