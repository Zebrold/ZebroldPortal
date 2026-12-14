import { Component } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import { css } from '../../lib/css.js';
import { Rail, Sidebar, TopBar } from '../../components/shell/Manager.jsx';

export default class ManagerApprovalsDesktop extends Component {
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
      ft: 'Pending',
      open: 0,
      notes: {},
      aMsg: '',
      aOk: true,
      reqs: [
        {
          w: 'Ananya Iyer',
          ty: 'Earned leave · 3 days',
          d: '21–23 Dec',
          when: '8 Dec',
          why: 'Family function in Vijayawada. Balance after this: 11.5 days. Overlaps with your own leave on 21–24 Dec; Meera J. would approve in your absence.',
          st: 'Pending',
        },
        {
          w: 'S. Prakash',
          ty: 'Missed punch',
          d: 'Tue 8 Dec · logout',
          when: '9 Dec',
          why: 'Gate reader at Block B was down between 15:20 and 15:45 (IT ticket TK-2214). He left at 15:32 with the shift.',
          st: 'Pending',
        },
        {
          w: 'Arun M.',
          ty: 'Overtime · 3 hours',
          d: 'Sun 6 Dec',
          when: '7 Dec',
          why: 'Sunday dispatch of bogie frames to Frankfurt. Comp-off or overtime pay at 2×; he has asked for pay.',
          st: 'Pending',
        },
        {
          w: 'Meera J.',
          ty: 'Comp-off',
          d: 'Fri 18 Dec',
          when: '9 Dec',
          why: 'For the holiday shift on 2 October (line 2 trial). Valid until 30 December.',
          st: 'Pending',
        },
        {
          w: 'Divya K.',
          ty: 'Late arrival',
          d: 'Wed 9 Dec · 07:22',
          when: 'today',
          why: 'Bus breakdown on the Gachibowli route; she informed the team chat at 06:40.',
          st: 'Pending',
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
    const ini = (n) => (TEAM.find((m) => m[0] === n) || ['', '', '?'])[2];
    const decide = (i, ok) => {
      const r = s.reqs[i];
      const note = (s.notes[i] || '').trim();
      if (!ok && !note)
        return this.setState({
          aMsg: 'Add a short note so ' + r.w + ' knows why it was rejected.',
          aOk: false,
          open: i,
        });
      this.setState({
        reqs: s.reqs.map((x, j) => (j === i ? Object.assign({}, x, { st: ok ? 'Approved' : 'Rejected' }) : x)),
        aMsg:
          r.w +
          ' · ' +
          r.ty +
          ' ' +
          (ok ? 'approved. Payroll and the leave balance are updated.' : 'rejected with your note.'),
        aOk: ok,
        open: s.reqs.findIndex((x, j) => j !== i && x.st === 'Pending'),
      });
    };
    const vis = s.reqs.map((r, i) => ({ r, i })).filter(({ r }) => s.ft === 'All' || r.st === s.ft);
    const pend = s.reqs.filter((r) => r.st === 'Pending').length;
    const TODAY = [
      ['Ananya Iyer', 'In 06:52 · Bay 2', 'Present'],
      ['Arun M.', 'Starts 14:00 · evening shift', 'Later shift'],
      ['Meera J.', 'In 07:01 · Quality lab', 'Present'],
      ['Vikram N.', 'Working from Frankfurt', 'Remote'],
      ['S. Prakash', 'Sick leave · approved', 'On leave'],
      ['Divya K.', 'In 07:22 · late, bus breakdown', 'Late'],
    ];
    const WEEK = [
      ['Ananya Iyer', 41],
      ['Arun M.', 55],
      ['Meera J.', 44],
      ['Vikram N.', 38],
      ['S. Prakash', 30],
      ['Divya K.', 42],
    ];
    return {
      summary: pend
        ? pend +
          ' request' +
          (pend === 1 ? ' is' : 's are') +
          ' waiting for you. The oldest is from ' +
          s.reqs.find((r) => r.st === 'Pending').when +
          '. Today 3 of 6 people are on the floor, one is remote and one is on sick leave.'
        : 'Your queue is clear. Everything is with payroll for tonight’s run.',
      fts: ['Pending', 'Approved', 'Rejected', 'All'].map((x) => ({
        label: x + (x === 'Pending' ? ' · ' + pend : ''),
        pick: () => this.setState({ ft: x }),
        style: chip(s.ft === x),
      })),
      reqs: vis.map(({ r, i }) => ({
        w: r.w,
        ty: r.ty,
        d: r.d,
        when: r.when,
        why: r.why,
        st: r.st,
        sp: pill(r.st === 'Approved' ? 'ok' : r.st === 'Rejected' ? 'bad' : 'warn'),
        ini: ini(r.w),
        av: av(ini(r.w)),
        open: r.st === 'Pending',
        note: s.notes[i] || '',
        setNote: (e) => this.setState({ notes: Object.assign({}, s.notes, { [i]: val(e) }) }),
        ok: () => decide(i, true),
        no: () => decide(i, false),
      })),
      empty: vis.length === 0,
      aMsgOn: !!s.aMsg,
      aMsg: s.aMsg,
      aMsgSt: ms(s.aOk),
      today: TODAY.map((t) => ({
        n: t[0],
        t: t[1],
        st: t[2],
        ini: ini(t[0]),
        av: av(ini(t[0])),
        sp: pill(t[2] === 'Present' ? 'ok' : t[2] === 'Late' || t[2] === 'On leave' ? 'warn' : ''),
      })),
      week: WEEK.map((w) => ({
        n: w[0],
        h: w[1] + ' h of 48' + (w[1] > 54 ? ' · overtime' : ''),
        bar: bar(
          (w[1] / 60) * 100,
          w[1] > 54 ? '#F2C14E' : w[1] < 35 ? '#C9475A' : 'linear-gradient(90deg, #7B2D36, #C9475A)',
        ),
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
          <Rail active="Approvals" v={v} />
          <Sidebar active="Approvals" v={v} />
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
                <span style={{ fontSize: '22px', fontWeight: '900' }}>Attendance Approvals</span>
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
                    Attendance Approvals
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
                    Approve your team’s leave, missed punches, overtime and comp-off claims. Decisions reach payroll
                    automatically at the end of each day, so try to clear the queue before 18:00.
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
                  WAITING FOR YOU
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
                  When you approve leave, the days come off the person’s balance straight away. Approving a missed punch
                  fixes their attendance for that day; rejecting it marks a half day unless they upload proof within 48
                  hours. Add a short note whenever you reject something, so the person knows what to do next.
                </p>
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
                  REQUESTS
                </div>
                <h2 style={{ fontSize: '19px', fontWeight: '900', margin: '0', color: '#FFFFFF', marginTop: '6px' }}>
                  Approval queue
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
                  Oldest first. Open a request to see the reason and the person’s balance, then approve or reject it
                  with a note.
                </p>
                <div style={{ marginTop: '10px' }}>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {v.fts.map((x, ix) => (
                      <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                        {x.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div style={{ marginTop: '8px' }}>
                  {v.reqs.map((r, ix) => (
                    <div key={ix} style={{ padding: '14px 0', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                        <span style={css(r.av)}>{r.ini}</span>
                        <div style={{ flex: '1', minWidth: '220px' }}>
                          <div style={{ fontWeight: '800', fontSize: '14.5px' }}>
                            {r.w} · {r.ty}
                          </div>
                          <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                            {r.d} · sent {r.when}
                          </div>
                        </div>
                        <span style={css(r.sp)}>{r.st}</span>
                      </div>
                      <p style={{ fontSize: '13.5px', lineHeight: '1.6', color: '#E3D3D6', margin: '8px 0 0 48px' }}>
                        {r.why}
                      </p>
                      {r.open ? (
                        <div
                          style={{
                            margin: '10px 0 0 48px',
                            display: 'flex',
                            gap: '8px',
                            flexWrap: 'wrap',
                            alignItems: 'center',
                          }}
                        >
                          <input
                            value={r.note ?? ''}
                            onChange={r.setNote}
                            placeholder="Note (needed if you reject)"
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
                              height: '38px',
                            }}
                          />
                          <button
                            type="button"
                            onClick={r.ok}
                            style={{
                              padding: '0 20px',
                              border: 'none',
                              background: '#7B2D36',
                              color: '#FFFFFF',
                              borderRadius: '999px',
                              font: '800 14px Lato, sans-serif',
                              cursor: 'pointer',
                              whiteSpace: 'nowrap',
                              height: '38px',
                            }}
                          >
                            Approve
                          </button>
                          <button
                            type="button"
                            onClick={r.no}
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
                              height: '38px',
                            }}
                          >
                            Reject
                          </button>
                        </div>
                      ) : null}
                    </div>
                  ))}
                  {v.empty ? (
                    <p
                      style={{
                        fontSize: '14px',
                        lineHeight: '1.65',
                        color: '#D9C8CB',
                        margin: '8px 0 0',
                        maxWidth: '860px',
                      }}
                    >
                      Nothing left in this view. Well done.
                    </p>
                  ) : null}
                </div>
                {v.aMsgOn ? <div style={css(`${v.aMsgSt ?? ''}; margin-top: 12px`)}>{v.aMsg}</div> : null}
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
                    TODAY
                  </div>
                  <h2 style={{ fontSize: '19px', fontWeight: '900', margin: '0', color: '#FFFFFF', marginTop: '6px' }}>
                    Who is in today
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
                    Live from the gate readers. People on approved leave are shown so you can plan cover without chasing
                    anyone.
                  </p>
                  <div style={{ marginTop: '10px' }}>
                    {v.today.map((p, ix) => (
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
                        <div style={{ flex: '1' }}>
                          <div style={{ fontWeight: '800', fontSize: '14px' }}>{p.n}</div>
                          <div style={{ fontSize: '12px', color: '#B9A6AA' }}>{p.t}</div>
                        </div>
                        <span style={css(p.sp)}>{p.st}</span>
                      </div>
                    ))}
                  </div>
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
                    THIS WEEK
                  </div>
                  <h2 style={{ fontSize: '19px', fontWeight: '900', margin: '0', color: '#FFFFFF', marginTop: '6px' }}>
                    Team attendance at a glance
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
                    Hours worked against the 48-hour shift plan, Monday to today. Anyone above 54 hours needs an
                    overtime approval; anyone well under may have unrecorded punches.
                  </p>
                  <div style={{ marginTop: '10px' }}>
                    {v.week.map((p, ix) => (
                      <div key={ix} style={{ padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13.5px' }}>
                          <span style={{ fontWeight: '800' }}>{p.n}</span>
                          <span style={{ color: '#D9C8CB' }}>{p.h}</span>
                        </div>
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
                    ))}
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
