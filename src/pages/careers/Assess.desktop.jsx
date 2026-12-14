import { Component } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import { css } from '../../lib/css.js';
import { hiringFlow } from '../../lib/hiringFlow.js';
import { Rail, Sidebar, TopBar } from '../../components/shell/Careers.jsx';

export default class CareersAssessDesktop extends Component {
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
    this.state = { view: 'wait', agree: false, start: 0, ans: {}, flag: {}, cur: 0, auto: false, sys: false };
  }
  __rv() {
    const s = this.state;

    const chip = (on) =>
      'height: 34px; padding: 0 12px; border-radius: 8px; cursor: pointer; font: 700 12.5px Lato, sans-serif; ' +
      (on
        ? 'background: #7B2D36; color: #FFFFFF; border: 1px solid rgba(255,255,255,0.4)'
        : 'background: rgba(255,255,255,0.065); color: #E3D3D6; border: 1px solid rgba(255,255,255,0.12)');

    const pad = (n) => String(n).padStart(2, '0');
    if (typeof window !== 'undefined' && !this.__tick)
      this.__tick = setInterval(() => this.setState({ __t: Date.now() }), 1000);
    const Q = [
      [
        'Which tool must be used to tighten a bogie mounting bolt?',
        ['Any spanner', 'Calibrated torque wrench', 'Impact gun', 'Pliers'],
        1,
      ],
      [
        'A measurement is outside its tolerance. What do you record?',
        ['Round it to the limit', 'A failed (non-conforming) result', 'Nothing', 'The average of 3 readings'],
        1,
      ],
      [
        'Which document tells you the correct revision of a part?',
        ['Purchase order', 'Drawing title block', 'Delivery note', 'Shift roster'],
        1,
      ],
      [
        'What does a paint line across a bolt and nut show?',
        ['Colour code', 'Whether it has moved since tightening', 'Supplier name', 'Nothing'],
        1,
      ],
      [
        'What is the first thing to check before using a measuring instrument?',
        ['Its colour', 'Its calibration status', 'Its price', 'Who used it last'],
        1,
      ],
      [
        'A supplier part arrives with a paint chip. What do you do first?',
        ['Fit it anyway', 'Quarantine it and raise a non-conformance', 'Repaint it yourself', 'Throw it away'],
        1,
      ],
      [
        'What does “first article inspection” check?',
        ['The last part of a batch', 'The first part made, against the drawing', 'Only packaging', 'The invoice'],
        1,
      ],
      ['Which of these is a root-cause tool?', ['5 Whys', 'Gantt chart', 'Pay slip', 'Org chart'], 0],
      ['GD&T symbol ⌖ stands for…', ['Flatness', 'Position', 'Roundness', 'Run-out'], 1],
      [
        'Who can stop the line for a safety or quality problem?',
        ['Only the plant head', 'Anyone who sees it', 'Only QA', 'Nobody'],
        1,
      ],
    ];
    const LIMIT = 1800;
    const left = s.view === 'test' ? Math.max(0, LIMIT - Math.floor((Date.now() - s.start) / 1000)) : LIMIT;
    const finish = (auto) => this.setState({ view: 'done', auto: !!auto });
    if (s.view === 'test' && left === 0) setTimeout(() => finish(true), 0);
    const got = Q.filter((q, i) => s.ans[i] === q[2]).length;
    const answered = Object.keys(s.ans).length;
    const q = Q[s.cur];
    return {
      vWait: s.view === 'wait',
      vReady: s.view === 'ready',
      vTest: s.view === 'test',
      vDone: s.view === 'done',
      notTest: s.view !== 'test',
      release: () => this.setState({ view: 'ready' }),
      agreeStyle: chip(s.agree),
      agreeL: (s.agree ? '✓ ' : '') + 'I have read the guidelines and will follow them',
      togAgree: () => this.setState({ agree: !s.agree }),
      sysStyle: chip(s.sys),
      sysL: s.sys ? '✓ Camera, microphone and internet OK' : 'Run system check',
      runSys: () => this.setState({ sys: true }),
      canStart: s.agree && s.sys,
      cantStart: !(s.agree && s.sys),
      begin: () => s.agree && s.sys && this.setState({ view: 'test', start: Date.now(), ans: {}, flag: {}, cur: 0 }),
      clock: pad(Math.floor(left / 60)) + ':' + pad(left % 60),
      clockSt:
        'font-size: 26px; font-weight: 900; font-variant-numeric: tabular-nums; color: ' +
        (left < 300 ? '#F38B99' : '#F5ECEE'),
      qNo: 'Question ' + (s.cur + 1) + ' of ' + Q.length,
      qText: q[0],
      opts: q[1].map((o, k) => ({
        label: String.fromCharCode(65 + k) + '.  ' + o,
        pick: () => this.setState({ ans: Object.assign({}, s.ans, { [s.cur]: k }) }),
        style:
          'text-align: left; padding: 14px 16px; border-radius: 10px; cursor: pointer; font: 700 14.5px Lato, sans-serif; border: 1.5px solid ' +
          (s.ans[s.cur] === k
            ? '#7B2D36; background: rgba(255,255,255,0.065); color: #F2B8C1'
            : '#D9D9D9; background: rgba(255,255,255,0.065); color: #F5ECEE'),
      })),
      pal: Q.map((x, i) => ({
        n: String(i + 1),
        go: () => this.setState({ cur: i }),
        style:
          'width: 40px; height: 40px; border-radius: 8px; cursor: pointer; font: 800 13px Lato, sans-serif; border: 2px solid ' +
          (i === s.cur ? '#F5ECEE' : 'transparent') +
          '; background: ' +
          (s.flag[i]
            ? '#FFF4E0; color: #F2C14E'
            : s.ans[i] !== undefined
              ? '#7B2D36; color: #FFFFFF'
              : '#F0F0F0; color: #B9A6AA'),
      })),
      prev: () => this.setState({ cur: Math.max(0, s.cur - 1) }),
      nextQ: () => this.setState({ cur: Math.min(Q.length - 1, s.cur + 1) }),
      hasPrev: s.cur > 0,
      hasNext: s.cur < Q.length - 1,
      flagIt: () => this.setState({ flag: Object.assign({}, s.flag, { [s.cur]: !s.flag[s.cur] }) }),
      flagL: s.flag[s.cur] ? 'Unmark review' : 'Mark for review',
      clear: () => {
        const a = Object.assign({}, s.ans);
        delete a[s.cur];
        this.setState({ ans: a });
      },
      progress:
        answered +
        ' of ' +
        Q.length +
        ' answered · ' +
        Object.keys(s.flag).filter((k) => s.flag[k]).length +
        ' marked for review',
      submit: () => finish(false),
      resultPct: Math.round((got / Q.length) * 100) + '%',
      result: got + ' of ' + Q.length + ' correct · pass mark 60%',
      pass: got / Q.length >= 0.6,
      fail: got / Q.length < 0.6,
      doneNote:
        (s.auto ? 'Time ran out, so your answers were submitted automatically. ' : 'Your answers are submitted. ') +
        'Talent Acquisition and the interviewer will review your result within 3–5 working days. You will see it on the Reviews page.',
    };
  }
  renderVals() {
    const v = hiringFlow.hook(this, this.__rv ? this.__rv() : {}, 'CareersAssess', false);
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
          <Rail active="Assess" />
          <Sidebar active="Assess" />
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
                <span style={{ fontSize: '22px', fontWeight: '900' }}>Test Room</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
                <Link
                  to="/careers/reviews"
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
                to="/careers/reviews"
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
                Reviews
              </Link>
              <Link
                to="/careers/documents"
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
                    Test Room
                  </h1>
                  <div style={{ fontSize: '13px', color: '#B9A6AA', marginTop: '4px' }}>
                    Your timed test opens only after Talent Acquisition releases it · read the guidelines before you
                    start
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <Link
                    to="/careers/status"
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
                    Application status
                  </Link>
                  <Link
                    to="/careers/reviews"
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
                    Reviews
                  </Link>
                </div>
              </div>
              {v.vWait ? (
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
                      <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Your test is not open yet</h2>
                    </div>
                    <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
                      <span
                        style={{
                          width: '56px',
                          height: '56px',
                          borderRadius: '14px',
                          background: 'rgba(242,193,78,0.14)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '26px',
                        }}
                      >
                        ⏳
                      </span>
                      <div style={{ flex: '1', minWidth: '220px' }}>
                        <div style={{ fontSize: '18px', fontWeight: '900' }}>
                          Waiting for Talent Acquisition to release your test
                        </div>
                        <div style={{ fontSize: '13.5px', color: '#B9A6AA', marginTop: '4px', lineHeight: '1.6' }}>
                          Talent Acquisition opens the test and starts your timer window after checking your
                          application. You will get an email, an SMS and a notification here. Nothing to do until then.
                        </div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '16px' }}>
                      <span
                        style={{
                          padding: '8px 12px',
                          borderRadius: '8px',
                          background: 'rgba(255,255,255,0.065)',
                          fontSize: '13px',
                        }}
                      >
                        <strong>Application</strong> APP-2026-0412 · submitted 8 Dec
                      </span>
                      <span
                        style={{
                          padding: '8px 12px',
                          borderRadius: '8px',
                          background: 'rgba(255,255,255,0.065)',
                          fontSize: '13px',
                        }}
                      >
                        <strong>Expected</strong> within 1 working day
                      </span>
                    </div>
                    <div style={{ marginTop: '14px' }}>
                      <button
                        type="button"
                        onClick={v.release}
                        style={{
                          border: 'none',
                          background: 'transparent',
                          padding: '0',
                          cursor: 'pointer',
                          font: '700 13px Lato, sans-serif',
                          color: '#F2B8C1',
                          textDecoration: 'underline',
                        }}
                      >
                        Demo: Talent Acquisition releases the test now →
                      </button>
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
                      <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>About this test</h2>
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
                      <span style={{ fontSize: '13.5px' }}>Role</span>
                      <strong style={{ fontSize: '13.5px' }}>Quality engineer · JB-1024</strong>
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
                      <span style={{ fontSize: '13.5px' }}>Questions</span>
                      <strong style={{ fontSize: '13.5px' }}>10 multiple choice</strong>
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
                      <span style={{ fontSize: '13.5px' }}>Marks</span>
                      <strong style={{ fontSize: '13.5px' }}>1 mark each · no negative marks</strong>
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
                      <span style={{ fontSize: '13.5px' }}>Time</span>
                      <strong style={{ fontSize: '13.5px' }}>30 minutes · one attempt</strong>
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
                      <span style={{ fontSize: '13.5px' }}>Pass mark</span>
                      <strong style={{ fontSize: '13.5px' }}>60%</strong>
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
                      <span style={{ fontSize: '13.5px' }}>Test window</span>
                      <strong style={{ fontSize: '13.5px' }}>
                        Opens when Talent Acquisition releases it · stays open 24 hours
                      </strong>
                    </div>
                  </section>
                </div>
              ) : null}
              {v.vReady ? (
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
                      <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Your test is open</h2>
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
                      Talent Acquisition released your test at 10:05 today. You can start any time before 10:05
                      tomorrow. The 30-minute timer starts only when you press Start test.
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '14px' }}>
                      <button
                        type="button"
                        onClick={v.runSys}
                        style={css(
                          `${v.sysStyle ?? ''}; height: auto; padding: 12px 14px; text-align: left; border-radius: 10px`,
                        )}
                      >
                        {v.sysL}
                      </button>
                      <button
                        type="button"
                        onClick={v.togAgree}
                        style={css(
                          `${v.agreeStyle ?? ''}; height: auto; padding: 12px 14px; text-align: left; border-radius: 10px`,
                        )}
                      >
                        {v.agreeL}
                      </button>
                      {v.canStart ? (
                        <button
                          type="button"
                          onClick={v.begin}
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
                          Start test
                        </button>
                      ) : null}
                      {v.cantStart ? (
                        <>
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
                              opacity: '0.5',
                              cursor: 'not-allowed',
                            }}
                          >
                            Start test
                          </button>
                          <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>
                            Run the system check and accept the guidelines to start.
                          </div>
                        </>
                      ) : null}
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
                      <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>About this test</h2>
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
                      <span style={{ fontSize: '13.5px' }}>Role</span>
                      <strong style={{ fontSize: '13.5px' }}>Quality engineer · JB-1024</strong>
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
                      <span style={{ fontSize: '13.5px' }}>Questions</span>
                      <strong style={{ fontSize: '13.5px' }}>10 multiple choice</strong>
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
                      <span style={{ fontSize: '13.5px' }}>Marks</span>
                      <strong style={{ fontSize: '13.5px' }}>1 mark each · no negative marks</strong>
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
                      <span style={{ fontSize: '13.5px' }}>Time</span>
                      <strong style={{ fontSize: '13.5px' }}>30 minutes · one attempt</strong>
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
                      <span style={{ fontSize: '13.5px' }}>Pass mark</span>
                      <strong style={{ fontSize: '13.5px' }}>60%</strong>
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
                      <span style={{ fontSize: '13.5px' }}>Test window</span>
                      <strong style={{ fontSize: '13.5px' }}>
                        Opens when Talent Acquisition releases it · stays open 24 hours
                      </strong>
                    </div>
                  </section>
                </div>
              ) : null}
              {v.vTest ? (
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
                      <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>{v.qNo}</h2>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Time left</span>
                        <span style={css(v.clockSt)}>{v.clock}</span>
                      </span>
                    </div>
                    <div style={{ fontSize: '19px', fontWeight: '700', lineHeight: '1.5', marginBottom: '16px' }}>
                      {v.qText}
                    </div>
                    <div style={{ display: 'grid', gap: '10px' }}>
                      {v.opts.map((o, ix) => (
                        <button key={ix} type="button" onClick={o.pick} style={css(o.style)}>
                          {o.label}
                        </button>
                      ))}
                    </div>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '18px' }}>
                      {v.hasPrev ? (
                        <button
                          type="button"
                          onClick={v.prev}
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
                          ← Previous
                        </button>
                      ) : null}
                      <button
                        type="button"
                        onClick={v.flagIt}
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
                        {v.flagL}
                      </button>
                      <button
                        type="button"
                        onClick={v.clear}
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
                        Clear answer
                      </button>
                      <span style={{ flex: '1' }} />
                      {v.hasNext ? (
                        <button
                          type="button"
                          onClick={v.nextQ}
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
                          Save and next →
                        </button>
                      ) : null}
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
                      <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Questions</h2>
                    </div>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      {v.pal.map((p, ix) => (
                        <button key={ix} type="button" onClick={p.go} style={css(p.style)}>
                          {p.n}
                        </button>
                      ))}
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        gap: '12px',
                        flexWrap: 'wrap',
                        margin: '12px 0',
                        fontSize: '12.5px',
                        color: '#B9A6AA',
                      }}
                    >
                      <span>
                        ■ <span style={{ color: '#F2B8C1' }}>answered</span>
                      </span>
                      <span>
                        ■ <span style={{ color: '#C98A00' }}>marked</span>
                      </span>
                      <span>■ not answered</span>
                    </div>
                    <div style={{ fontSize: '13px', marginBottom: '12px' }}>{v.progress}</div>
                    <button
                      type="button"
                      onClick={v.submit}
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
                      Submit test
                    </button>
                  </section>
                </div>
              ) : null}
              {v.vDone ? (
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Test submitted</h2>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div style={{ fontSize: '44px', fontWeight: '900' }}>{v.resultPct}</div>
                    <div style={{ fontWeight: '700' }}>{v.result}</div>
                    {v.pass ? (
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
                        You cleared the pass mark. Next: Talent Acquisition and interviewer review.
                      </div>
                    ) : null}
                    {v.fail ? (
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
                        Below the pass mark. Talent Acquisition may still invite you for an interview based on your
                        profile.
                      </div>
                    ) : null}
                    <div style={{ fontSize: '14px', lineHeight: '1.6' }}>{v.doneNote}</div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <Link
                        to="/careers/reviews"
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
                        Go to Reviews
                      </Link>
                      <Link
                        to="/careers/status"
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
                        Application status
                      </Link>
                    </div>
                  </div>
                </section>
              ) : null}
              {v.notTest ? (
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
                      <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Test guidelines</h2>
                    </div>
                    <div style={{ padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.12)' }}>
                      <div style={{ fontWeight: '900', fontSize: '14px' }}>Before you start</div>
                      <div style={{ fontSize: '13.5px', lineHeight: '1.7', color: '#E9DCDE', marginTop: '4px' }}>
                        Use a laptop or desktop with a working camera and a steady internet connection. Sit in a quiet,
                        well-lit room on your own. Keep your Aadhaar or college ID ready; you may be asked to show it to
                        the camera. Close all other tabs and apps before pressing Start.
                      </div>
                    </div>
                    <div style={{ padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.12)' }}>
                      <div style={{ fontWeight: '900', fontSize: '14px' }}>During the test</div>
                      <div style={{ fontSize: '13.5px', lineHeight: '1.7', color: '#E9DCDE', marginTop: '4px' }}>
                        The timer runs for 30 minutes from the moment you press Start and cannot be paused. Answer
                        questions in any order using the question grid. Use “Mark for review” for questions you want to
                        come back to. Your answers save automatically each time you pick an option.
                      </div>
                    </div>
                    <div style={{ padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.12)' }}>
                      <div style={{ fontWeight: '900', fontSize: '14px' }}>Fair play</div>
                      <div style={{ fontSize: '13.5px', lineHeight: '1.7', color: '#E9DCDE', marginTop: '4px' }}>
                        This is a closed-book test. Do not use phones, books, other websites, calculators or other
                        people. Switching tabs, copying text or leaving the camera view is recorded and shared with
                        Talent Acquisition. Anything that looks like copying can cancel your application.
                      </div>
                    </div>
                    <div style={{ padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.12)' }}>
                      <div style={{ fontWeight: '900', fontSize: '14px' }}>If something goes wrong</div>
                      <div style={{ fontSize: '13.5px', lineHeight: '1.7', color: '#E9DCDE', marginTop: '4px' }}>
                        If your internet or power drops, sign in again within 10 minutes; your answers and remaining
                        time are kept. If you cannot get back in, message the Talent Acquisition team straight away from
                        Need help. Do not start a second attempt yourself.
                      </div>
                    </div>
                    <div style={{ padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.12)' }}>
                      <div style={{ fontWeight: '900', fontSize: '14px' }}>Results</div>
                      <div style={{ fontSize: '13.5px', lineHeight: '1.7', color: '#E9DCDE', marginTop: '4px' }}>
                        Multiple-choice answers are marked automatically. There is no negative marking, so answer every
                        question. Talent Acquisition and the interviewer review your score together with your
                        application and share the outcome on the Reviews page within 3–5 working days.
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
                      <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Do and do not</h2>
                    </div>
                    <div style={{ marginBottom: '12px' }}>
                      <div style={{ fontWeight: '900', fontSize: '13.5px', color: '#5FD49B' }}>Do</div>
                      <div style={{ display: 'flex', gap: '8px', padding: '6px 0', fontSize: '13.5px' }}>
                        <span style={{ color: '#5FD49B', fontWeight: '900' }}>✓</span>Check camera and internet before
                        starting
                      </div>
                      <div style={{ display: 'flex', gap: '8px', padding: '6px 0', fontSize: '13.5px' }}>
                        <span style={{ color: '#5FD49B', fontWeight: '900' }}>✓</span>Read each question fully before
                        answering
                      </div>
                      <div style={{ display: 'flex', gap: '8px', padding: '6px 0', fontSize: '13.5px' }}>
                        <span style={{ color: '#5FD49B', fontWeight: '900' }}>✓</span>Answer every question (no negative
                        marks)
                      </div>
                      <div style={{ display: 'flex', gap: '8px', padding: '6px 0', fontSize: '13.5px' }}>
                        <span style={{ color: '#5FD49B', fontWeight: '900' }}>✓</span>Submit before the timer ends
                      </div>
                    </div>
                    <div style={{ marginBottom: '12px' }}>
                      <div style={{ fontWeight: '900', fontSize: '13.5px', color: '#F38B99' }}>Do not</div>
                      <div style={{ display: 'flex', gap: '8px', padding: '6px 0', fontSize: '13.5px' }}>
                        <span style={{ color: '#F38B99', fontWeight: '900' }}>✗</span>Open other tabs, apps or a second
                        screen
                      </div>
                      <div style={{ display: 'flex', gap: '8px', padding: '6px 0', fontSize: '13.5px' }}>
                        <span style={{ color: '#F38B99', fontWeight: '900' }}>✗</span>Use your phone or take help from
                        anyone
                      </div>
                      <div style={{ display: 'flex', gap: '8px', padding: '6px 0', fontSize: '13.5px' }}>
                        <span style={{ color: '#F38B99', fontWeight: '900' }}>✗</span>Copy, screenshot or share the
                        questions
                      </div>
                      <div style={{ display: 'flex', gap: '8px', padding: '6px 0', fontSize: '13.5px' }}>
                        <span style={{ color: '#F38B99', fontWeight: '900' }}>✗</span>Refresh the page during the test
                      </div>
                    </div>
                  </section>
                </div>
              ) : null}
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
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Offer accepted</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                        Quality engineer · 27 Nov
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
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Document verified</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                        Address proof · 8 Dec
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
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Re-upload requested</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>Bank / tax details</div>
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
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Review received</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                        Technical interview · Pass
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
                      to="/careers/jobs"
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
                        <Icon name="briefcase" size={14} />
                      </span>
                      Open Roles
                    </Link>
                    <Link
                      to="/careers/apply"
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
                        <Icon name="share" size={14} />
                      </span>
                      Apply
                    </Link>
                    <Link
                      to="/careers/status"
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
                      Application Status
                    </Link>
                    <Link
                      to="/careers/reviews"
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
                      Reviews
                    </Link>
                    <Link
                      to="/careers/certifications"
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
                      Certifications
                    </Link>
                    <Link
                      to="/careers/offer"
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
                      {'Offer & Joining Agreements'}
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
                      TA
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
                      <div style={{ fontWeight: '700', fontSize: '14px' }}>Talent Acquisition team</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Replies within 1 working day</div>
                    </div>
                  </div>
                  <div style={{ fontSize: '13px', color: '#D9C8CB', lineHeight: '1.55' }}>
                    Ask a question about test room and get an answer in the portal chat. Most questions are answered the
                    same day.
                  </div>
                  <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
                    <Link
                      to="/careers/reviews"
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
                      Message the team
                    </Link>
                    <Link
                      to="/careers/status"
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
