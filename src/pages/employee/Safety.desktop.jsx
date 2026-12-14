import { Component } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import { css } from '../../lib/css.js';
import { Rail, Sidebar, TopBar } from '../../components/shell/Employee.jsx';

export default class EmployeeSafetyDesktop extends Component {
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
      bk: {},
      ack: [0, 3],
      op: -1,
      it: 'Near miss',
      sev: 'Low',
      loc: '',
      what: '',
      anon: false,
      iMsg: '',
      iOk: true,
      inc: [
        { t: 'INC-3302 · Near miss · Bay 4 crane path', d: 'Medium · 18 Nov', st: 'Closed' },
        { t: 'INC-3287 · Oil on floor near press 2', d: 'Low · 2 Nov', st: 'Closed' },
      ],
      talk: false,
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

    const box = (on) =>
      'width: 20px; height: 20px; flex: none; border-radius: 6px; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 900; ' +
      (on
        ? 'background: #7B2D36; color: #FFFFFF; border: 1px solid #F2B8C1'
        : 'background: rgba(255,255,255,0.06); color: transparent; border: 1px solid rgba(255,255,255,0.25)');

    const TR = [
      ['Shop-floor safety induction', '12 Mar 2027', 'Valid', ''],
      ['Fire safety and evacuation', '4 Jun 2027', 'Valid', ''],
      [
        'Working at height',
        '18 Dec 2026',
        'Due soon',
        'Your certificate runs out on 18 December. Book a half-day refresher before then to keep working on platforms and ladders.',
      ],
      [
        'Overhead crane operation',
        '2 Feb 2026',
        'Expired',
        'This expired in February, so you cannot operate or sign for crane lifts. The refresher is one day, with a practical test at the end.',
      ],
      ['First aid (St John)', '20 Aug 2027', 'Valid', ''],
    ];
    const BATCH = ['Mon 14 Dec · 09:00', 'Thu 17 Dec · 14:00', 'Tue 5 Jan · 09:00'];
    const POL = [
      [
        'Code of conduct',
        'Version 2026.2 · 8 pages',
        'How we treat colleagues, customers and suppliers: honesty, respect and no conflicts of interest. Report concerns to HR or the ethics line; nobody may be penalised for speaking up in good faith.',
      ],
      [
        'Prevention of sexual harassment (POSH)',
        'Version 2026.1 · 6 pages',
        'What counts as harassment, how to raise a complaint with the Internal Committee, and how complaints are handled confidentially and closed within 90 days.',
      ],
      [
        'Anti-bribery and gifts',
        'Version 2025.3 · 4 pages',
        'Never offer or accept anything that could influence a decision. Gifts worth more than ₹2,000 must be declared to your manager within seven days.',
      ],
      [
        'Data privacy and IT use',
        'Version 2026.1 · 5 pages',
        'Keep customer drawings and employee data inside company systems, lock your screen when you step away, and report a lost device to IT within an hour.',
      ],
      [
        'Environment, health and safety',
        'Version 2026.2 · 10 pages',
        'Everyone has the right to stop unsafe work. Wear the protective equipment your task needs, report every near miss, and keep walkways and fire exits clear at all times.',
      ],
    ];
    const need = (i) => TR[i][2] !== 'Valid' && !s.bk[i];
    const valid = TR.filter((t, i) => t[2] === 'Valid' || s.bk[i]).length;
    const openPol = 5 - s.ack.length;
    const openTr = TR.filter((t, i) => need(i)).length;
    const todo = openTr + openPol;
    const send = () => {
      if (!(s.loc || '').trim() || (s.what || '').trim().length < 10)
        return this.setState({ iMsg: 'Add where it happened and a short description.', iOk: false });
      const id = 'INC-' + (3303 + s.inc.length);
      this.setState({
        inc: [
          { t: id + ' · ' + s.it + ' · ' + s.loc, d: s.sev + (s.anon ? ' · anonymous' : '') + ' · today', st: 'Open' },
        ].concat(s.inc),
        iMsg:
          id +
          ' sent to R. Kumar. ' +
          (s.sev === 'High' ? 'He will call you within 15 minutes.' : 'You will hear back within 24 hours.'),
        iOk: true,
        loc: '',
        what: '',
      });
    };
    const ms = (ok) =>
      'padding: 10px 14px; border-radius: 12px; font-size: 13.5px; font-weight: 700; ' +
      (ok ? 'background: rgba(43,172,118,0.16); color: #5FD49B' : 'background: rgba(201,71,90,0.18); color: #F38B99');
    return {
      summary: todo
        ? 'You have ' +
          todo +
          ' item' +
          (todo === 1 ? '' : 's') +
          ' to clear: ' +
          (openTr ? openTr + ' training refresher' + (openTr === 1 ? '' : 's') : '') +
          (openTr && openPol ? ' and ' : '') +
          (openPol ? openPol + ' polic' + (openPol === 1 ? 'y' : 'ies') + ' to accept' : '') +
          '. Everything else is current, and the plant has now gone 214 days without a lost-time injury.'
        : 'You are fully up to date: every training is current and every policy is accepted. Thank you for helping the plant reach 214 days without a lost-time injury.',
      kp: [
        ['days without a lost-time injury', '214'],
        ['trainings current', valid + ' of 5'],
        ['policies accepted', s.ack.length + ' of 5'],
      ].map((k) => ({ a: k[0], b: k[1] })),
      trTxt: valid + ' of 5 current',
      polTxt: s.ack.length + ' of 5 accepted',
      tr: TR.map((t, i) => ({
        n: t[0],
        v: t[1],
        why: t[3],
        st: s.bk[i] ? 'Refresher booked' : t[2],
        sp: pill(t[2] === 'Valid' || s.bk[i] ? 'ok' : t[2] === 'Expired' ? 'bad' : 'warn'),
        need: need(i),
        booked: !!s.bk[i],
        bk: 'Booked for ' + s.bk[i] + ' · Training room 2. A calendar invite is on its way.',
        slots: BATCH.map((b) => ({
          label: b,
          style: chip(false),
          pick: () => this.setState({ bk: Object.assign({}, s.bk, { [i]: b }) }),
        })),
      })),
      pols: POL.map((p, i) => {
        const ok = s.ack.indexOf(i) >= 0;
        return {
          n: p[0],
          v: p[1],
          sum: p[2],
          st: ok ? 'Accepted' : 'Read and accept',
          sp: pill(ok ? 'ok' : 'warn'),
          open: s.op === i,
          can: !ok,
          tog: () => this.setState({ op: s.op === i ? -1 : i }),
          acc: () => this.setState({ ack: s.ack.concat([i]), op: -1 }),
        };
      }),
      kinds: ['Near miss', 'Injury', 'Unsafe condition', 'Fire or spill', 'Equipment damage'].map((k) => ({
        label: k,
        pick: () => this.setState({ it: k }),
        style: chip(s.it === k),
      })),
      sevs: ['Low', 'Medium', 'High'].map((k) => ({
        label: k,
        pick: () => this.setState({ sev: k }),
        style: chip(s.sev === k),
      })),
      loc: s.loc,
      what: s.what,
      setLoc: (e) => this.setState({ loc: val(e) }),
      setWhat: (e) => this.setState({ what: val(e) }),
      togAnon: () => this.setState({ anon: !s.anon }),
      AnonBox: box(s.anon),
      AnonMk: '✓',
      send,
      iMsgOn: !!s.iMsg,
      iMsg: s.iMsg,
      iMsgSt: ms(s.iOk),
      incs: s.inc.map((r) => ({ t: r.t, d: r.d, st: r.st, sp: pill(r.st === 'Closed' ? 'ok' : 'warn') })),
      readTalk: () => this.setState({ talk: true }),
      talkBtn: s.talk ? 'Marked as read ✓' : 'Mark as read',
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
          <Rail active="Safety" v={v} />
          <Sidebar active="Safety" v={v} />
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
                  <Icon name="shield" size={17} />
                </span>
                <span style={{ fontSize: '22px', fontWeight: '900' }}>{'Safety, Compliance & Labs'}</span>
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
                  <h1 style={{ fontFamily: 'Lato, sans-serif', fontSize: '30px', fontWeight: '900', margin: '0' }}>
                    {'Safety, Compliance & Labs'}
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
                    Everything that keeps you cleared to work on the shop floor: your training, the policies you accept
                    each year, how to report a hazard and what to do in an emergency.
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <Link
                    to="/employee/id-card"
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
                    Digital ID card
                  </Link>
                  <Link
                    to="/employee/tasks"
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
                    Task board
                  </Link>
                </div>
              </div>
              <section
                style={{
                  background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '20px',
                  minWidth: '0',
                  padding: '26px 28px',
                }}
              >
                <div style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '0.14em', color: '#F2B8C1' }}>
                  YOUR SAFETY STATUS
                </div>
                <p
                  style={{
                    fontSize: '18px',
                    lineHeight: '1.65',
                    color: '#FFFFFF',
                    margin: '10px 0 0',
                    maxWidth: '940px',
                  }}
                >
                  {v.summary}
                </p>
                <p
                  style={{
                    fontSize: '14.5px',
                    lineHeight: '1.75',
                    color: '#E3D3D6',
                    margin: '12px 0 0',
                    maxWidth: '900px',
                  }}
                >
                  Training and policy status is checked automatically when your supervisor assigns work. If a
                  certificate has expired, the Task Board will not let you be assigned to that kind of task until the
                  refresher is booked and completed, so clear anything marked below as soon as you can.
                </p>
                <div
                  style={{
                    display: 'flex',
                    gap: '36px',
                    flexWrap: 'wrap',
                    marginTop: '20px',
                    paddingTop: '18px',
                    borderTop: '1px solid rgba(255,255,255,0.1)',
                  }}
                >
                  {v.kp.map((k, ix) => (
                    <div key={ix}>
                      <div style={{ fontSize: '26px', fontWeight: '900', color: '#FFFFFF' }}>{k.b}</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>{k.a}</div>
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
                  TRAINING AND POLICIES
                </div>
                <h2 style={{ fontSize: '19px', fontWeight: '900', margin: '0', color: '#FFFFFF', marginTop: '6px' }}>
                  What keeps you cleared to work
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
                  Every certificate is valid for a fixed period and every policy has to be accepted once a year.
                  Anything that needs you is marked in amber or red. Book a refresher batch or open a policy right here;
                  the status updates straight away and your supervisor sees it on their side.
                </p>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
                    gap: '28px',
                    marginTop: '18px',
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
                      }}
                    >
                      Safety training · {v.trTxt}
                    </div>
                    {v.tr.map((t, ix) => (
                      <div key={ix} style={{ padding: '14px 0', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            gap: '10px',
                            alignItems: 'center',
                          }}
                        >
                          <div>
                            <div style={{ fontWeight: '800', fontSize: '14.5px' }}>{t.n}</div>
                            <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                              Valid until {t.v}
                            </div>
                          </div>
                          <span style={css(t.sp)}>{t.st}</span>
                        </div>
                        {t.need ? (
                          <>
                            <p style={{ fontSize: '13px', lineHeight: '1.6', color: '#D9C8CB', margin: '8px 0 0' }}>
                              {t.why}
                            </p>
                            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '10px' }}>
                              {t.slots.map((b, jx) => (
                                <button key={jx} type="button" onClick={b.pick} style={css(b.style)}>
                                  {b.label}
                                </button>
                              ))}
                            </div>
                          </>
                        ) : null}
                        {t.booked ? (
                          <div style={{ fontSize: '12.5px', color: '#5FD49B', marginTop: '8px', fontWeight: '700' }}>
                            {t.bk}
                          </div>
                        ) : null}
                      </div>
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
                      }}
                    >
                      Company policies · {v.polTxt}
                    </div>
                    {v.pols.map((p, ix) => (
                      <div key={ix} style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                        <button
                          type="button"
                          onClick={p.tog}
                          style={{
                            width: '100%',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '14px 0',
                            background: 'none',
                            border: 'none',
                            color: '#F5ECEE',
                            cursor: 'pointer',
                            textAlign: 'left',
                          }}
                        >
                          <span>
                            <span style={{ display: 'block', font: '800 14.5px Lato, sans-serif' }}>{p.n}</span>
                            <span style={{ display: 'block', fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                              {p.v}
                            </span>
                          </span>
                          <span style={css(p.sp)}>{p.st}</span>
                        </button>
                        {p.open ? (
                          <div style={{ padding: '0 0 16px' }}>
                            <p style={{ fontSize: '13.5px', lineHeight: '1.7', color: '#E3D3D6', margin: '0' }}>
                              {p.sum}
                            </p>
                            {p.can ? (
                              <button
                                type="button"
                                onClick={p.acc}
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
                                  marginTop: '12px',
                                }}
                              >
                                I have read this and accept
                              </button>
                            ) : null}
                          </div>
                        ) : null}
                      </div>
                    ))}
                  </div>
                </div>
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
                    REPORT
                  </div>
                  <h2 style={{ fontSize: '19px', fontWeight: '900', margin: '0', color: '#FFFFFF', marginTop: '6px' }}>
                    Report a hazard, near miss or incident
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
                    A near miss is anything that could have hurt someone but did not. Reporting it is how we stop the
                    next accident, and nobody is blamed for raising a concern. If anyone is hurt, call the plant
                    emergency line first and report here afterwards.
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
                    What happened
                  </label>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {v.kinds.map((x, ix) => (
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
                    How serious
                  </label>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {v.sevs.map((x, ix) => (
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
                    Where
                  </label>
                  <input
                    value={v.loc ?? ''}
                    onChange={v.setLoc}
                    placeholder="Bay, line or machine"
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
                    Describe it
                  </label>
                  <textarea
                    value={v.what ?? ''}
                    onChange={v.setWhat}
                    placeholder="What you saw, and anything done to make it safe"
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
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '12px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <button
                      type="button"
                      onClick={v.togAnon}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        marginTop: '14px',
                        padding: '0',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        font: '600 13.5px Lato, sans-serif',
                        color: '#E3D3D6',
                        textAlign: 'left',
                      }}
                    >
                      <span style={css(v.AnonBox)}>{v.AnonMk}</span>Report anonymously
                    </button>
                    <button
                      type="button"
                      onClick={v.send}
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
                        marginTop: '14px',
                      }}
                    >
                      Send report
                    </button>
                  </div>
                  {v.iMsgOn ? <div style={css(`${v.iMsgSt ?? ''}; margin-top: 12px`)}>{v.iMsg}</div> : null}
                  <div
                    style={{
                      marginTop: '18px',
                      fontSize: '12px',
                      fontWeight: '800',
                      letterSpacing: '0.06em',
                      color: '#B9A6AA',
                    }}
                  >
                    YOUR RECENT REPORTS
                  </div>
                  {v.incs.map((r, ix) => (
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
                        <div style={{ fontWeight: '800', fontSize: '13.5px' }}>{r.t}</div>
                        <div style={{ fontSize: '12px', color: '#B9A6AA' }}>{r.d}</div>
                      </div>
                      <span style={css(r.sp)}>{r.st}</span>
                    </div>
                  ))}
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
                    IN AN EMERGENCY
                  </div>
                  <h2 style={{ fontSize: '19px', fontWeight: '900', margin: '0', color: '#FFFFFF', marginTop: '6px' }}>
                    Stop, make safe, raise the alarm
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
                    Stop work and, only if you can do so without putting yourself at risk, isolate the machine or power.
                    Call the plant emergency line on 2222 from any desk phone, or +91 40 6600 2222 from a mobile; it
                    reaches the fire team, first aid and security at once. Leave by the nearest marked exit and go to
                    the assembly point at Gate 1 parking, where your supervisor counts the team.
                  </p>
                  <p
                    style={{
                      fontSize: '14.5px',
                      lineHeight: '1.75',
                      color: '#E3D3D6',
                      margin: '12px 0 0',
                      maxWidth: '900px',
                    }}
                  >
                    The first-aid room is on the ground floor of Block B and is staffed on every shift. Fire
                    extinguishers and eye-wash stations are beside every bay door, and each bay has trained first-aiders
                    whose names are on the board by the entrance. Ambulance 108 · Fire 101 · Safety officer R. Kumar +91
                    90000 22222.
                  </p>
                  <div style={{ marginTop: '22px', paddingTop: '18px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                    <div style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '0.14em', color: '#F2B8C1' }}>
                      TOOLBOX TALK · THIS WEEK
                    </div>
                    <div style={{ fontSize: '16px', fontWeight: '900', marginTop: '6px' }}>
                      Lifting with the overhead crane
                    </div>
                    <p
                      style={{
                        fontSize: '14.5px',
                        lineHeight: '1.75',
                        color: '#E3D3D6',
                        margin: '12px 0 0',
                        maxWidth: '900px',
                      }}
                    >
                      Before every lift, check the sling tag and its safe working load, clear the path and agree hand
                      signals with the operator. Never stand under a suspended load and never ride on the hook. If the
                      load starts to swing, stop and let it settle before you move again. Labs and test bays follow the
                      same discipline: book your slot through your supervisor, bring your ID card for the door, and
                      leave the bench as you found it.
                    </p>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '12px',
                        marginTop: '14px',
                        flexWrap: 'wrap',
                      }}
                    >
                      <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>
                        R. Kumar, safety officer · 3 min read
                      </span>
                      <button
                        type="button"
                        onClick={v.readTalk}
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
                          textDecoration: 'none',
                          display: 'inline-flex',
                          alignItems: 'center',
                        }}
                      >
                        {v.talkBtn}
                      </button>
                    </div>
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
