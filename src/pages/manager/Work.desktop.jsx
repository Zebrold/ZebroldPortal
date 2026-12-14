import { Component } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import SmartLink from '../../components/SmartLink.jsx';
import { css } from '../../lib/css.js';
import { Rail, Sidebar, TopBar } from '../../components/shell/Manager.jsx';

export default class ManagerWorkDesktop extends Component {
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
      ft: 'All',
      q: {},
      rp: { 1: 45, 2: 70 },
      wMsg: '',
      wOk: true,
      pk: [
        {
          id: 'EX-2047',
          from: 'Head of Manufacturing',
          t: 'Car end B fit-up and quality walk before the Frankfurt demo',
          rec: '8 Dec',
          due: '23 Dec',
          hrs: 220,
          pr: 'High',
          st: 'New',
          done: 0,
          total: 0,
          scope:
            'Complete bogie fit-up on car end B of the M100A demo car, close every open snag on car 2 and run a joint quality walk with Meera J. before the car ships to Frankfurt on 28 December. Use the existing WI-BG-07 procedure; no design changes are expected.',
          del: [
            ['Car end B fitted, torqued and signed off on QC-14', false],
            ['All car 2 snags closed or accepted by quality', false],
            ['Quality walk report uploaded to Project Files', false],
          ],
          att: [
            ['EX-2047 scope letter.pdf', 'PDF'],
            ['Demo shipping plan.xlsx', 'XLS'],
          ],
          th: [
            [
              'H. Shah · Head of Manufacturing',
              '8 Dec 16:20',
              'Please confirm you can staff this alongside EX-2041. Overtime is approved up to 40 hours.',
            ],
          ],
        },
        {
          id: 'EX-2041',
          from: 'Group CEO office',
          t: 'M100A bogie line · car 2 assembly',
          rec: '2 Dec',
          due: '18 Dec',
          hrs: 360,
          pr: 'High',
          st: 'In progress',
          done: 9,
          total: 14,
          scope:
            'Assemble and fit both bogies of car 2 on the M100A demo line, including wheelset fit, frame fit-up, torque records and the pre-delivery inspection. The work package covers Bay 2 labour, crane time and calibrated tooling; materials are already issued.',
          del: [
            ['Car end A fitted and signed off', true],
            ['Car end B fitted and signed off', false],
            ['Torque and gap records complete on QC-14', false],
            ['Pre-delivery inspection passed', false],
          ],
          att: [
            ['EX-2041 work package.pdf', 'PDF'],
            ['M100A-ME-104 rev C.pdf', 'PDF'],
          ],
          th: [
            [
              'R. Iyengar · Group CEO office',
              '2 Dec 09:10',
              'This is the critical path for the Frankfurt demo. Weekly report every Friday please.',
            ],
            ['You', '5 Dec 16:55', 'Week 1: car end A done, torque low on mount 3, re-torque scheduled. 45% complete.'],
          ],
        },
        {
          id: 'EX-2033',
          from: 'Programme lead · R160',
          t: 'Line 2 tooling setup for R160 harness trials',
          rec: '18 Nov',
          due: '15 Dec',
          hrs: 120,
          pr: 'Medium',
          st: 'In progress',
          done: 6,
          total: 8,
          scope:
            'Set up line 2 with calibrated torque tooling and the new harness fixture plate L2-JIG-05, run three trial builds and hand over the line to the R160 harness team with a signed tooling checklist.',
          del: [
            ['Tooling calibrated and registered', true],
            ['Fixture plate L2-JIG-05 installed', true],
            ['Three trial builds recorded', false],
            ['Handover checklist signed', false],
          ],
          att: [['EX-2033 tooling brief.pdf', 'PDF']],
          th: [
            [
              'P. Nair · R160 programme',
              '18 Nov 11:00',
              'Trial builds can slip to 15 Dec if calibration takes longer.',
            ],
          ],
        },
        {
          id: 'EX-2019',
          from: 'Head of Manufacturing',
          t: 'Bay 2 safety refresh and crane signalling training',
          rec: '20 Oct',
          due: '30 Nov',
          hrs: 60,
          pr: 'Medium',
          st: 'Delivered',
          done: 5,
          total: 5,
          scope:
            'Refresh Bay 2 floor markings, replace damaged guards and make sure every crane user holds a current signalling certificate.',
          del: [
            ['Floor markings and guards replaced', true],
            ['Crane signalling certificates current for all users', true],
          ],
          att: [['EX-2019 close-out report.pdf', 'PDF']],
          th: [['H. Shah · Head of Manufacturing', '1 Dec 10:12', 'Thank you, accepted.']],
        },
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

    const ms = (ok) =>
      'padding: 10px 14px; border-radius: 12px; font-size: 13.5px; font-weight: 700; ' +
      (ok ? 'background: rgba(43,172,118,0.16); color: #5FD49B' : 'background: rgba(201,71,90,0.18); color: #F38B99');
    const now = () => new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    const upd = (i, o, m, ok) =>
      this.setState({
        pk: s.pk.map((x, j) => (j === i ? Object.assign({}, x, o) : x)),
        wMsg: m || '',
        wOk: ok !== false,
        q: Object.assign({}, s.q, { [i]: '' }),
      });
    const vis = s.pk
      .map((w, i) => ({ w, i }))
      .filter(
        ({ w }) =>
          s.ft === 'All' ||
          (s.ft === 'Needs action'
            ? w.st === 'New'
            : s.ft === 'In progress'
              ? w.st === 'In progress'
              : w.st === 'Delivered'),
      );
    const live = s.pk.filter((w) => w.st === 'In progress').length,
      nw = s.pk.filter((w) => w.st === 'New').length;
    return {
      summary:
        'You have ' +
        live +
        ' packages in progress' +
        (nw ? ' and ' + nw + ' new one waiting for you to accept' : '') +
        '. The nearest deadline is EX-2033 on 15 December; your next weekly report is due this Friday, 11 December.',
      fts: ['All', 'Needs action', 'In progress', 'Delivered'].map((x) => ({
        label: x,
        pick: () => this.setState({ ft: x }),
        style: chip(s.ft === x),
      })),
      pk: vis.map(({ w, i }) => {
        const pct = w.total ? Math.round((w.done / w.total) * 100) : 0;
        const rp = s.rp[i] !== undefined ? s.rp[i] : pct;
        return {
          id: w.id,
          from: w.from,
          t: w.t,
          rec: w.rec,
          due: w.due,
          hrs: w.hrs,
          pr: w.pr,
          st: w.st,
          scope: w.scope,
          sp: pill(w.st === 'Delivered' ? 'ok' : w.st === 'New' ? 'warn' : ''),
          del: w.del.map((d) => ({
            t: d[0],
            mk: d[1] ? '✓' : '',
            st:
              'width: 20px; height: 20px; flex: none; border-radius: 6px; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 900; ' +
              (d[1] ? 'background: #2BAC76; color: #FFFFFF' : 'border: 1px solid rgba(255,255,255,0.3)'),
          })),
          att: w.att.map((a) => ({
            n: a[0],
            x: a[1],
            h:
              'data:text/plain;charset=utf-8,' +
              encodeURIComponent('Zebrold IHL · ' + w.id + ' · ' + a[0] + ' (demo copy)'),
          })),
          pct: w.st === 'New' ? 'not started' : pct + '%',
          bar: bar(w.st === 'Delivered' ? 100 : pct, w.st === 'Delivered' ? '#2BAC76' : ''),
          tasks:
            w.st === 'New'
              ? 'Accept the package to start splitting it into tasks.'
              : w.done + ' of ' + w.total + ' tasks done on your team’s boards',
          th: w.th.map((m) => ({
            w: m[0],
            t: m[1],
            m: m[2],
            st:
              m[0] === 'You'
                ? 'background: rgba(123,45,54,0.35); border: 1px solid rgba(242,184,193,0.3)'
                : 'background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.1)',
          })),
          isNew: w.st === 'New',
          isLive: w.st === 'In progress',
          q: s.q[i] || '',
          setQ: (e) => this.setState({ q: Object.assign({}, s.q, { [i]: val(e) }) }),
          rp: String(rp),
          setRp: (e) => this.setState({ rp: Object.assign({}, s.rp, { [i]: Number(val(e)) }) }),
          ask: () => {
            const q = (s.q[i] || '').trim();
            if (!q) return;
            upd(
              i,
              { th: w.th.concat([['You', 'Today ' + now(), q]]) },
              'Question sent to ' + w.from + '. Their reply will appear in the conversation.',
            );
          },
          accept: () =>
            upd(
              i,
              {
                st: 'In progress',
                total: 6,
                done: 0,
                th: w.th.concat([
                  [
                    'You',
                    'Today ' + now(),
                    'Accepted. I will split this into tasks today and send the first report on Friday.',
                  ],
                ]),
              },
              w.id + ' accepted. Split it into tasks on Assign Work.',
            ),
          report: () => {
            const q = (s.q[i] || '').trim();
            if (!q) return this.setState({ wMsg: 'Write a short note for the report.', wOk: false });
            upd(
              i,
              { th: w.th.concat([['You', 'Today ' + now(), 'Progress ' + rp + '%: ' + q]]) },
              'Report sent to ' + w.from + '. It now shows on the executive dashboard.',
            );
          },
          done: () =>
            upd(
              i,
              {
                st: 'Delivered',
                done: w.total,
                del: w.del.map((d) => [d[0], true]),
                th: w.th.concat([
                  ['You', 'Today ' + now(), 'All deliverables complete. Marking as delivered for your acceptance.'],
                ]),
              },
              w.id + ' marked as delivered. ' + w.from + ' will confirm acceptance.',
            ),
        };
      }),
      wMsgOn: !!s.wMsg,
      wMsg: s.wMsg,
      wMsgSt: ms(s.wOk),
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
          <Rail active="Work" v={v} />
          <Sidebar active="Work" v={v} />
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
                <span style={{ fontSize: '22px', fontWeight: '900' }}>Work from Executives</span>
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
                    Work from Executives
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
                    Work packages the executive team has handed to you. Accept each one, ask questions if the scope is
                    unclear, split it into tasks for your team and report progress back. Executives see your updates on
                    their dashboard.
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
                    to="/manager/team"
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
                    My team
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
                  YOUR WORK PACKAGES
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
                  Packages come from the Group CEO office, the Head of Manufacturing or programme leads. Accept a new
                  package within two working days, or ask a question so the sender can clarify. Weekly progress reports
                  are due every Friday by 17:00.
                </p>
                <div style={{ marginTop: '16px' }}>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {v.fts.map((x, ix) => (
                      <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                        {x.label}
                      </button>
                    ))}
                  </div>
                </div>
              </section>
              {v.pk.map((w, ix) => (
                <section
                  key={ix}
                  style={{
                    background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '20px',
                    minWidth: '0',
                    padding: '24px 26px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: '14px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <div style={{ flex: '1', minWidth: '260px' }}>
                      <div style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '0.14em', color: '#F2B8C1' }}>
                        {w.id} · {w.from}
                      </div>
                      <h2 style={{ fontSize: '20px', fontWeight: '900', margin: '6px 0 0', color: '#FFFFFF' }}>
                        {w.t}
                      </h2>
                      <div style={{ fontSize: '13px', color: '#B9A6AA', marginTop: '6px' }}>
                        Received {w.rec} · due {w.due} · {w.hrs} budgeted hours · priority {w.pr}
                      </div>
                    </div>
                    <span style={css(w.sp)}>{w.st}</span>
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
                    {w.scope}
                  </p>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                      gap: '24px',
                      marginTop: '8px',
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
                        Deliverables
                      </div>
                      {w.del.map((d, jx) => (
                        <div
                          key={jx}
                          style={{
                            display: 'flex',
                            gap: '10px',
                            padding: '8px 0',
                            fontSize: '13.5px',
                            lineHeight: '1.5',
                            color: '#E3D3D6',
                          }}
                        >
                          <span style={css(d.st)}>{d.mk}</span>
                          <span>{d.t}</span>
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
                        Attachments
                      </div>
                      {w.att.map((a, jx) => (
                        <SmartLink
                          key={jx}
                          href={a.h}
                          download={a.n}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            padding: '8px 0',
                            textDecoration: 'none',
                            color: '#F5ECEE',
                            fontSize: '13.5px',
                          }}
                        >
                          <span
                            style={{
                              width: '34px',
                              height: '34px',
                              flex: 'none',
                              borderRadius: '9px',
                              background: '#7B2D36',
                              color: '#FFFFFF',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              font: '900 9.5px Lato, sans-serif',
                            }}
                          >
                            {a.x}
                          </span>
                          <span style={{ flex: '1', overflowWrap: 'anywhere' }}>{a.n}</span>
                          <span style={{ fontSize: '12px', color: '#F2B8C1', fontWeight: '800' }}>Download</span>
                        </SmartLink>
                      ))}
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
                        Progress · {w.pct}
                      </div>
                      <div
                        style={{
                          height: '8px',
                          borderRadius: '999px',
                          background: 'rgba(255,255,255,0.08)',
                          marginTop: '10px',
                          overflow: 'hidden',
                        }}
                      >
                        <div style={css(w.bar)} />
                      </div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '8px' }}>{w.tasks}</div>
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
                        Conversation with {w.from}
                      </div>
                      {w.th.map((m, jx) => (
                        <div
                          key={jx}
                          style={css(`padding: 10px 12px; margin-top: 8px; border-radius: 12px; ${m.st ?? ''}`)}
                        >
                          <div
                            style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', fontSize: '12px' }}
                          >
                            <strong>{m.w}</strong>
                            <span style={{ color: '#B9A6AA' }}>{m.t}</span>
                          </div>
                          <div style={{ fontSize: '13px', lineHeight: '1.55', marginTop: '4px' }}>{m.m}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  {w.isNew ? (
                    <div
                      style={{
                        marginTop: '18px',
                        paddingTop: '16px',
                        borderTop: '1px solid rgba(255,255,255,0.1)',
                        display: 'flex',
                        gap: '8px',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                      }}
                    >
                      <input
                        value={w.q ?? ''}
                        onChange={w.setQ}
                        placeholder="Ask a question about the scope or deadline"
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
                          minWidth: '240px',
                          height: '40px',
                        }}
                      />
                      <button
                        type="button"
                        onClick={w.ask}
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
                          height: '40px',
                        }}
                      >
                        Send question
                      </button>
                      <button
                        type="button"
                        onClick={w.accept}
                        style={{
                          padding: '0 20px',
                          border: 'none',
                          background: '#7B2D36',
                          color: '#FFFFFF',
                          borderRadius: '999px',
                          font: '800 14px Lato, sans-serif',
                          cursor: 'pointer',
                          whiteSpace: 'nowrap',
                          height: '40px',
                        }}
                      >
                        Accept package
                      </button>
                    </div>
                  ) : null}
                  {w.isLive ? (
                    <div
                      style={{ marginTop: '18px', paddingTop: '16px', borderTop: '1px solid rgba(255,255,255,0.1)' }}
                    >
                      <div style={{ display: 'flex', gap: '14px', alignItems: 'center', flexWrap: 'wrap' }}>
                        <span style={{ fontSize: '13px', fontWeight: '800' }}>Progress report · {w.rp}% complete</span>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          step="5"
                          value={w.rp ?? ''}
                          onChange={w.setRp}
                          style={{ flex: '1', minWidth: '180px', accentColor: '#C9475A' }}
                        />
                      </div>
                      <div style={{ display: 'flex', gap: '8px', marginTop: '10px', flexWrap: 'wrap' }}>
                        <input
                          value={w.q ?? ''}
                          onChange={w.setQ}
                          placeholder="What was done this week, risks, and what you need"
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
                            minWidth: '240px',
                            height: '40px',
                          }}
                        />
                        <Link
                          to="/manager/assign-work"
                          style={{
                            padding: '0 16px',
                            border: '1px solid rgba(255,255,255,0.18)',
                            background: 'rgba(255,255,255,0.06)',
                            color: '#F5ECEE',
                            borderRadius: '999px',
                            font: '700 13px Lato, sans-serif',
                            cursor: 'pointer',
                            whiteSpace: 'nowrap',
                            fontSize: '12.5px',
                            height: '40px',
                            textDecoration: 'none',
                            display: 'inline-flex',
                            alignItems: 'center',
                          }}
                        >
                          Split into tasks
                        </Link>
                        <button
                          type="button"
                          onClick={w.report}
                          style={{
                            padding: '0 20px',
                            border: 'none',
                            background: '#7B2D36',
                            color: '#FFFFFF',
                            borderRadius: '999px',
                            font: '800 14px Lato, sans-serif',
                            cursor: 'pointer',
                            whiteSpace: 'nowrap',
                            height: '40px',
                          }}
                        >
                          Send report
                        </button>
                        <button
                          type="button"
                          onClick={w.done}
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
                            height: '40px',
                          }}
                        >
                          Mark delivered
                        </button>
                      </div>
                    </div>
                  ) : null}
                </section>
              ))}
              {v.wMsgOn ? <div style={css(`${v.wMsgSt ?? ''}; margin-top: 12px`)}>{v.wMsg}</div> : null}
            </main>
          </div>
        </div>
      </div>
    );
  }
}
