import { Component } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import { css } from '../../lib/css.js';
import { hiringFlow } from '../../lib/hiringFlow.js';
import { Rail, Sidebar, TopBar } from '../../components/shell/Careers.jsx';

export default class CareersCertificationsDesktop extends Component {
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
    this.state = {
      view: 'list',
      l: 0,
      ans: {},
      score: null,
      vou: { 1: true },
      book: { 1: true },
      up: { 1: 'SixSigma_GreenBelt_RahulKumar.pdf' },
      ver: { 1: true },
      fm: { 0: true },
      fol: {},
      folShot: '',
      liUrl: '',
      liShot: '',
      liSent: false,
      pUrl: '',
      pShot: '',
      pSent: false,
      copied: false,
      err: '',
    };
  }
  __rv() {
    const s = this.state;

    const chip = (on) =>
      'height: 34px; padding: 0 12px; border-radius: 8px; cursor: pointer; font: 700 12.5px Lato, sans-serif; ' +
      (on
        ? 'background: #7B2D36; color: #FFFFFF; border: 1px solid rgba(255,255,255,0.4)'
        : 'background: rgba(255,255,255,0.065); color: #E3D3D6; border: 1px solid rgba(255,255,255,0.12)');
    const val = (e) => (e && e.target ? e.target.value : '');

    const L = [
      [
        'Why safety comes first',
        'Rail vehicles are heavy and assembled with cranes, power tools and high-voltage equipment. Most injuries come from a few causes: falling loads, trapped hands and electrical contact. This induction covers the rules everyone follows from day one.',
      ],
      [
        'Lifting and moving loads',
        'Never stand or walk under a suspended load. Only trained operators use the crane. One person gives signals; everyone else stays outside the marked zone. Lift a few centimetres first and check balance.',
      ],
      [
        'PPE and stop-work',
        'Safety shoes, helmet, gloves and glasses are required on the shop floor. Anyone can stop work if they see danger, without blame. Report near misses so they can be fixed before someone is hurt.',
      ],
    ];
    const Q = [
      [
        'Where must you never stand?',
        ['Next to the office', 'Under a suspended load', 'In the canteen', 'At the gate'],
        1,
      ],
      ['Who may operate the crane?', ['Anyone on shift', 'Only trained operators', 'Visitors', 'The newest person'], 1],
      ['Who can stop work if they see danger?', ['Only managers', 'Anyone', 'Only safety staff', 'No one'], 1],
      [
        'Why report near misses?',
        ['To blame someone', 'So they get fixed before an injury', 'For overtime', 'It is not needed'],
        1,
      ],
    ];
    const C = [
      {
        t: 'Workplace Safety Induction',
        by: 'Zebrold IHL Safety Academy',
        mode: 'Online in this portal',
        dur: '3 lessons · 20 min',
        fee: 0,
        kind: 'int',
        why: 'Required for everyone who enters the plant. Covers lifting, PPE, stop-work and near-miss reporting, with a 4-question test (pass mark 75%).',
      },
      {
        t: 'Six Sigma Green Belt',
        by: 'Indian Statistical Institute (ISI) / IASSC',
        mode: 'Proctored online exam',
        dur: '3 hours · 100 questions',
        fee: 14999,
        kind: 'ext',
        why: 'Shows you can lead root-cause and defect-reduction projects with DMAIC. Used every week in quality reviews on the M100A line.',
      },
      {
        t: 'ISO 9001:2015 Internal Auditor',
        by: 'Bureau Veritas India',
        mode: '2-day virtual course + exam',
        dur: '16 hours · written exam',
        fee: 9500,
        kind: 'ext',
        why: 'Lets you take part in internal audits of our quality management system, which our rail customers inspect every year.',
      },
      {
        t: 'First Aid & Fire Safety',
        by: 'St John Ambulance India',
        mode: 'One-day classroom, Hyderabad',
        dur: '8 hours · practical test',
        fee: 2800,
        kind: 'ext',
        why: 'Every shop-floor team needs trained first responders. You learn CPR, burns and fire-extinguisher use in a hands-on session.',
      },
    ];
    const passed = s.score !== null && s.score >= 75;
    const right = Q.filter((q, i) => s.ans[i] === q[2]).length;
    const FM = [
      ['Candidate information form', 'Personal details, address, emergency contact', 'forms.zebrold.in/candidate-info'],
      [
        'Background verification consent',
        'Lets our partner check education and past jobs',
        'forms.zebrold.in/bgv-consent',
      ],
      ['Bank and PF details', 'Salary account, UAN and nominee (Form 2 and Form 11)', 'forms.zebrold.in/bank-pf'],
      ['Uniform and safety gear sizes', 'Shoes, coverall and gloves for your first day', 'forms.zebrold.in/ppe-sizes'],
    ];
    const FO = [
      ['Zebrold IHL', 'Company page · news, projects and jobs', 'ZI'],
      ['Zebrold Mobility', 'Electric intercity coaches', 'ZM'],
      ['Life at Zebrold', 'Showcase page · teams and culture', 'LZ'],
    ];
    const r = (n) => '₹' + n.toLocaleString('en-IN');
    const fileTo = (k) => (e) => {
      const f = e && e.target && e.target.files && e.target.files[0];
      this.setState({ [k]: f ? f.name : 'screenshot.png', err: '' });
    };
    const stage = (i) =>
      C[i].kind === 'int' ? (passed ? 4 : 0) : s.ver[i] ? 4 : s.up[i] ? 3 : s.book[i] ? 2 : s.vou[i] ? 1 : 0;
    const set = (k, i, v) => this.setState({ [k]: Object.assign({}, s[k], { [i]: v }) });
    const certDone = C.filter((c, i) => stage(i) === 4).length;
    const feeAll = C.reduce((a, c) => a + c.fee, 0),
      feeIssued = C.reduce((a, c, i) => a + (s.vou[i] ? c.fee : 0), 0);
    const formsOk = FM.every((f, i) => s.fm[i]),
      folOk = FO.every((f, i) => s.fol[i]) && !!s.folShot;
    const STEPS = [
      ['Joining forms', formsOk],
      ['Follow pages', folOk],
      ['Update role', s.liSent],
      ['Share post', s.pSent],
    ];
    const SN = ['Voucher', 'Exam booked', 'Uploaded', 'Verified'];
    const PILL = (k) =>
      'flex: none; font-size: 11.5px; font-weight: 900; letter-spacing: 0.02em; padding: 4px 10px; border-radius: 999px; ' +
      (k === 2
        ? 'background: #7B2D36; color: #FFFFFF'
        : k === 1
          ? 'background: rgba(255,255,255,0.065); color: #F2B8C1; border: 1px solid rgba(255,255,255,0.12)'
          : 'background: rgba(255,255,255,0.065); color: #B3A0A4; border: 1px solid #E4E4E4');
    const nd = STEPS.filter((x) => x[1]).length;
    const liN = [folOk, s.liSent, s.pSent].filter(Boolean).length;
    return {
      vList: s.view === 'list',
      vLesson: s.view === 'lesson',
      vQuiz: s.view === 'quiz',
      kDone: certDone + ' / ' + C.length,
      kFee: r(feeAll),
      kIssued: r(feeIssued),
      kBar:
        'height: 6px; border-radius: 999px; background: #7B2D36; width: ' +
        Math.round((certDone / C.length) * 100) +
        '%',
      certAll: certDone === C.length,
      certs: C.map((c, i) => {
        const st = stage(i),
          ext = c.kind === 'ext';
        const label =
          st === 4
            ? ext
              ? 'Verified'
              : 'Completed · ' + s.score + '%'
            : ext
              ? ['Not started', 'Voucher issued', 'Exam booked', 'In review'][st]
              : s.score !== null
                ? 'Retake · ' + s.score + '%'
                : 'Not started';
        return {
          t: c.t,
          by: c.by,
          mode: c.mode,
          dur: c.dur,
          why: c.why,
          ext,
          int: !ext,
          n: String(i + 1).padStart(2, '0'),
          st: label,
          sp: PILL(st === 4 ? 2 : st > 0 ? 1 : 0),
          feeOld: ext ? r(c.fee) : 'Free',
          feeNew: ext ? '₹0 with Zebrold voucher' : 'No fee · in portal',
          strike: ext ? 'text-decoration: line-through; color: #A8969A' : 'color: #F5ECEE',
          code: s.vou[i] ? 'ZB-VCH-' + (4120 + i * 37) + '-' + ['', 'SSGB', 'ISO9', 'FAFS'][i] : '',
          hasCode: ext && !!s.vou[i],
          noCode: ext && !s.vou[i],
          track: SN.map((x, k) => ({
            t: x,
            dot:
              'width: 22px; height: 22px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 900; position: relative; z-index: 1; ' +
              (st > k
                ? 'background: #7B2D36; color: #FFFFFF'
                : st === k
                  ? 'background: rgba(255,255,255,0.065); color: #F2B8C1; border: 2px solid #C9475A'
                  : 'background: rgba(255,255,255,0.065); color: #A8969A; border: 2px solid #E4E4E4'),
            mk: st > k ? '✓' : String(k + 1),
            tc:
              'font-size: 11px; font-weight: 700; margin-top: 5px; text-align: center; color: ' +
              (st >= k ? '#F5ECEE' : '#A8999D'),
          })),
          line:
            'position: absolute; left: 12.5%; top: 10px; height: 2px; background: linear-gradient(90deg, #7B2D36 0 ' +
            Math.min(100, Math.round((st / 3) * 100)) +
            '%, #E4E4E4 ' +
            Math.min(100, Math.round((st / 3) * 100)) +
            '% 100%); width: 75%',
          a0: ext && st === 0,
          a1: ext && st === 1,
          a2: ext && st === 2,
          a3: ext && st === 3,
          a4: ext && st === 4,
          reqV: () => set('vou', i, true),
          bookE: () => set('book', i, true),
          onUp: (e) => {
            const f = e && e.target && e.target.files && e.target.files[0];
            set('up', i, f ? f.name : 'certificate.pdf');
          },
          file: s.up[i] || '',
          verify: () => set('ver', i, true),
          iBtn: passed ? 'Review course' : s.score !== null ? 'Retake course' : 'Start course',
          open1: () => this.setState({ view: 'lesson', l: 0 }),
          iDone: passed,
          iTodo: !passed,
        };
      }),
      lTitle: L[s.l][0],
      lText: L[s.l][1],
      lPos: 'Lesson ' + (s.l + 1) + ' of ' + L.length,
      lessons: L.map((x, i) => ({
        label: i + 1 + '. ' + x[0],
        pick: () => this.setState({ l: i }),
        style: chip(s.l === i),
      })),
      hasNext: s.l < L.length - 1,
      isLast: s.l === L.length - 1,
      next: () => this.setState({ l: s.l + 1 }),
      toQuiz: () => this.setState({ view: 'quiz', ans: {} }),
      back: () => this.setState({ view: 'list' }),
      qa: Q.map((q, i) => ({
        text: i + 1 + '. ' + q[0],
        opts: q[1].map((o, k) => ({
          label: o,
          pick: () => this.setState({ ans: Object.assign({}, s.ans, { [i]: k }) }),
          style: chip(s.ans[i] === k),
        })),
      })),
      canSubmit: Object.keys(s.ans).length === Q.length,
      submitQ: () => this.setState({ view: 'list', score: Math.round((right / Q.length) * 100) }),
      forms: FM.map((f, i) => ({
        n: f[0],
        d: f[1],
        link: f[2],
        k: String(i + 1).padStart(2, '0'),
        done: !!s.fm[i],
        todo: !s.fm[i],
        go: () => this.setState({ fm: Object.assign({}, s.fm, { [i]: true }) }),
        ic:
          'width: 36px; height: 36px; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 900; flex: none; ' +
          (s.fm[i] ? 'background: #7B2D36; color: #FFFFFF' : 'background: rgba(255,255,255,0.065); color: #F2B8C1'),
      })),
      fols: FO.map((f, i) => ({
        n: f[0],
        d: f[1],
        ini: f[2],
        fl: ['12,480 followers', '3,215 followers', '1,904 followers'][i],
        done: !!s.fol[i],
        todo: !s.fol[i],
        go: () => this.setState({ fol: Object.assign({}, s.fol, { [i]: !s.fol[i] }) }),
      })),
      folShot: s.folShot,
      hasFolShot: !!s.folShot,
      onFolShot: fileTo('folShot'),
      liUrl: s.liUrl,
      onLiUrl: (e) => this.setState({ liUrl: val(e), err: '' }),
      liShot: s.liShot,
      hasLiShot: !!s.liShot,
      onLiShot: fileTo('liShot'),
      sendLi: () =>
        !s.liUrl.includes('linkedin.com') || !s.liShot
          ? this.setState({ err: 'li' })
          : this.setState({ liSent: true, err: '' }),
      liErr: s.err === 'li',
      liSent: s.liSent,
      liOpen: !s.liSent,
      pUrl: s.pUrl,
      onPUrl: (e) => this.setState({ pUrl: val(e), err: '' }),
      pShot: s.pShot,
      hasPShot: !!s.pShot,
      onPShot: fileTo('pShot'),
      sendP: () =>
        !s.pUrl.includes('linkedin.com') || !s.pShot
          ? this.setState({ err: 'p' })
          : this.setState({ pSent: true, err: '' }),
      pErr: s.err === 'p',
      pSent: s.pSent,
      pOpen: !s.pSent,
      copy: () => this.setState({ copied: true }),
      copyLbl: s.copied ? 'Copied ✓' : 'Copy post text',
      steps: STEPS.map((x, i) => ({
        label: (x[1] ? '✓  ' : i + 1 + '  ') + x[0],
        style:
          'padding: 7px 12px; border-radius: 999px; font-size: 12.5px; font-weight: 900; ' +
          (x[1]
            ? 'background: rgba(255,255,255,0.065); color: #F2B8C1'
            : 'background: rgba(255,255,255,0.12); color: #FFFFFF; border: 1px solid rgba(255,255,255,0.35)'),
      })),
      prog: nd + ' of ' + STEPS.length + ' done',
      progBar:
        'height: 6px; border-radius: 999px; background: rgba(255,255,255,0.065); width: ' +
        Math.round((nd / STEPS.length) * 100) +
        '%',
      liProg: liN + ' of 3',
      fOk: formsOk,
      fNo: !formsOk,
      folOk,
      folNo: !folOk,
    };
  }
  renderVals() {
    const v = hiringFlow.hook(this, this.__rv ? this.__rv() : {}, 'CareersCertifications', false);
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
          <Rail active="Certifications" />
          <Sidebar active="Certifications" />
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
                  <Icon name="award" size={17} />
                </span>
                <span style={{ fontSize: '22px', fontWeight: '900' }}>Certifications</span>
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
                    {'Certifications & Joining Checklist'}
                  </h1>
                  <div style={{ fontSize: '13px', color: '#B9A6AA', marginTop: '4px' }}>
                    Complete the certifications Zebrold IHL requires (fees covered by vouchers), then finish your
                    joining checklist
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <Link
                    to="/careers/reviews"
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
                    Reviews
                  </Link>
                  <Link
                    to="/careers/offer"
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
                    Offer letter
                  </Link>
                </div>
              </div>
              {v.vList ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                  <section
                    style={{
                      background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '16px',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        height: '5px',
                        background:
                          'linear-gradient(120deg, rgba(94,30,39,0.85), rgba(123,45,54,0.62) 60%, rgba(164,74,85,0.45))',
                      }}
                    />
                    <div
                      style={{
                        padding: '26px 28px',
                        display: 'grid',
                        gridTemplateColumns: 'minmax(0, 1.35fr) minmax(0, 1fr)',
                        gap: '28px',
                        alignItems: 'center',
                      }}
                    >
                      <div>
                        <div
                          style={{
                            fontSize: '11.5px',
                            fontWeight: '900',
                            letterSpacing: '0.12em',
                            color: '#F2B8C1',
                            textTransform: 'uppercase',
                          }}
                        >
                          Required before joining
                        </div>
                        <div
                          style={{
                            fontSize: '26px',
                            fontWeight: '900',
                            color: '#F5ECEE',
                            margin: '6px 0 12px',
                            letterSpacing: '-0.01em',
                          }}
                        >
                          Your certifications
                        </div>
                        <p style={{ margin: '0 0 10px', fontSize: '14px', lineHeight: '1.75', color: '#F5ECEE' }}>
                          Zebrold IHL asks every new joiner in your role to hold a small set of certifications. Your
                          joining is confirmed only when all of them are complete and verified by Talent Acquisition, so
                          please finish them before <strong>28 December 2026</strong>.
                        </p>
                        <p style={{ fontSize: '14px', lineHeight: '1.75', color: '#F5ECEE', margin: '0' }}>
                          You pay nothing. For paid exams, request a{' '}
                          <strong style={{ color: '#F2B8C1' }}>Zebrold voucher</strong>: the full fee is waived and the
                          provider bills the company directly.
                        </p>
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                        <div
                          style={{
                            padding: '14px 16px',
                            borderLeft: '3px solid #C9475A',
                            background: 'rgba(255,255,255,0.065)',
                            borderRadius: '0 10px 10px 0',
                          }}
                        >
                          <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Completed</div>
                          <div style={{ fontSize: '22px', fontWeight: '900', color: '#F2B8C1', marginTop: '2px' }}>
                            {v.kDone}
                          </div>
                          <div style={{ fontSize: '11.5px', color: '#B9A6AA' }}>certifications</div>
                        </div>
                        <div
                          style={{
                            padding: '14px 16px',
                            borderLeft: '3px solid #C9475A',
                            background: 'rgba(255,255,255,0.065)',
                            borderRadius: '0 10px 10px 0',
                          }}
                        >
                          <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Deadline</div>
                          <div style={{ fontSize: '22px', fontWeight: '900', color: '#F2B8C1', marginTop: '2px' }}>
                            28 Dec
                          </div>
                          <div style={{ fontSize: '11.5px', color: '#B9A6AA' }}>finish all by</div>
                        </div>
                        <div
                          style={{
                            padding: '14px 16px',
                            borderLeft: '3px solid #C9475A',
                            background: 'rgba(255,255,255,0.065)',
                            borderRadius: '0 10px 10px 0',
                          }}
                        >
                          <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Fees covered</div>
                          <div style={{ fontSize: '22px', fontWeight: '900', color: '#F2B8C1', marginTop: '2px' }}>
                            {v.kFee}
                          </div>
                          <div style={{ fontSize: '11.5px', color: '#B9A6AA' }}>by Zebrold IHL</div>
                        </div>
                        <div
                          style={{
                            padding: '14px 16px',
                            borderLeft: '3px solid #C9475A',
                            background: 'rgba(255,255,255,0.065)',
                            borderRadius: '0 10px 10px 0',
                          }}
                        >
                          <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Vouchers issued</div>
                          <div style={{ fontSize: '22px', fontWeight: '900', color: '#F2B8C1', marginTop: '2px' }}>
                            {v.kIssued}
                          </div>
                          <div style={{ fontSize: '11.5px', color: '#B9A6AA' }}>so far</div>
                        </div>
                        <div
                          style={{
                            gridColumn: 'span 2',
                            height: '6px',
                            borderRadius: '999px',
                            background: 'rgba(255,255,255,0.12)',
                          }}
                        >
                          <div style={css(v.kBar)} />
                        </div>
                      </div>
                    </div>
                    {v.certAll ? (
                      <div
                        style={{
                          margin: '0 28px 24px',
                          padding: '12px 16px',
                          borderRadius: '10px',
                          background: '#7B2D36',
                          color: '#FFFFFF',
                          fontWeight: '900',
                        }}
                      >
                        All certifications are complete. Talent Acquisition will confirm your joining.
                      </div>
                    ) : null}
                  </section>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '18px' }}>
                    {v.certs.map((c, ix) => (
                      <article
                        key={ix}
                        style={{
                          background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                          border: '1px solid rgba(255,255,255,0.1)',
                          borderRadius: '16px',
                          padding: '22px',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '14px',
                          position: 'relative',
                          overflow: 'hidden',
                        }}
                      >
                        <div
                          style={{
                            position: 'absolute',
                            left: '0',
                            top: '0',
                            bottom: '0',
                            width: '4px',
                            background: '#7B2D36',
                          }}
                        />
                        <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                          <span
                            style={{
                              fontSize: '30px',
                              fontWeight: '900',
                              color: '#E8D6DA',
                              lineHeight: '1',
                              letterSpacing: '-0.02em',
                              flex: 'none',
                            }}
                          >
                            {c.n}
                          </span>
                          <div style={{ flex: '1', minWidth: '0' }}>
                            <div style={{ fontSize: '17px', fontWeight: '900', color: '#F5ECEE' }}>{c.t}</div>
                            <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>{c.by}</div>
                          </div>
                          <span style={css(c.sp)}>{c.st}</span>
                        </div>
                        <p style={{ margin: '0', fontSize: '13.5px', lineHeight: '1.7', color: '#E9DCDE' }}>{c.why}</p>
                        <div
                          style={{
                            display: 'grid',
                            gridTemplateColumns: '1fr 1fr 1fr',
                            gap: '12px',
                            padding: '12px 0',
                            borderTop: '1px solid #F1E7E9',
                            borderBottom: '1px solid #F1E7E9',
                          }}
                        >
                          <div>
                            <div
                              style={{
                                fontSize: '11px',
                                fontWeight: '900',
                                letterSpacing: '0.08em',
                                color: '#B3A0A4',
                                textTransform: 'uppercase',
                              }}
                            >
                              Format
                            </div>
                            <div style={{ fontSize: '13.5px', fontWeight: '700', color: '#F5ECEE', marginTop: '3px' }}>
                              {c.mode}
                            </div>
                          </div>
                          <div>
                            <div
                              style={{
                                fontSize: '11px',
                                fontWeight: '900',
                                letterSpacing: '0.08em',
                                color: '#B3A0A4',
                                textTransform: 'uppercase',
                              }}
                            >
                              Duration
                            </div>
                            <div style={{ fontSize: '13.5px', fontWeight: '700', color: '#F5ECEE', marginTop: '3px' }}>
                              {c.dur}
                            </div>
                          </div>
                          <div>
                            <div
                              style={{
                                fontSize: '11px',
                                fontWeight: '900',
                                letterSpacing: '0.08em',
                                color: '#B3A0A4',
                                textTransform: 'uppercase',
                              }}
                            >
                              Fee
                            </div>
                            <div style={{ fontSize: '13.5px', fontWeight: '700', marginTop: '3px' }}>
                              <span style={css(c.strike)}>{c.feeOld}</span>
                            </div>
                            <div style={{ fontSize: '12px', fontWeight: '900', color: '#F2B8C1' }}>{c.feeNew}</div>
                          </div>
                        </div>
                        {c.ext ? (
                          <>
                            {c.hasCode ? (
                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'space-between',
                                  gap: '10px',
                                  border: '1.5px dashed #C9475A',
                                  borderRadius: '12px',
                                  padding: '10px 14px',
                                  background: 'rgba(255,255,255,0.065)',
                                }}
                              >
                                <div>
                                  <div
                                    style={{
                                      fontSize: '11px',
                                      fontWeight: '900',
                                      letterSpacing: '0.1em',
                                      color: '#B3A0A4',
                                    }}
                                  >
                                    VOUCHER CODE · FEE WAIVED
                                  </div>
                                  <div
                                    style={{
                                      fontFamily: 'ui-monospace, Menlo, monospace',
                                      fontSize: '15px',
                                      fontWeight: '900',
                                      color: '#F2B8C1',
                                      marginTop: '2px',
                                    }}
                                  >
                                    {c.code}
                                  </div>
                                </div>
                                <span
                                  style={{
                                    fontSize: '12px',
                                    fontWeight: '900',
                                    color: '#FFFFFF',
                                    background: '#7B2D36',
                                    borderRadius: '999px',
                                    padding: '4px 10px',
                                  }}
                                >
                                  ₹0
                                </span>
                              </div>
                            ) : null}
                            <div
                              style={{
                                position: 'relative',
                                display: 'grid',
                                gridTemplateColumns: 'repeat(4, 1fr)',
                                paddingTop: '2px',
                              }}
                            >
                              <div style={css(c.line)} />
                              {c.track.map((k, jx) => (
                                <div
                                  key={jx}
                                  style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
                                >
                                  <span style={css(k.dot)}>{k.mk}</span>
                                  <span style={css(k.tc)}>{k.t}</span>
                                </div>
                              ))}
                            </div>
                            <div
                              style={{
                                marginTop: 'auto',
                                display: 'flex',
                                gap: '8px',
                                flexWrap: 'wrap',
                                alignItems: 'center',
                              }}
                            >
                              {c.a0 ? (
                                <button
                                  type="button"
                                  onClick={c.reqV}
                                  style={{
                                    height: '40px',
                                    padding: '0 18px',
                                    border: 'none',
                                    borderRadius: '10px',
                                    background: '#7B2D36',
                                    color: '#FFFFFF',
                                    font: '800 13px Lato, sans-serif',
                                    cursor: 'pointer',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    textDecoration: 'none',
                                  }}
                                >
                                  Request voucher
                                </button>
                              ) : null}
                              {c.a1 ? (
                                <button
                                  type="button"
                                  onClick={c.bookE}
                                  style={{
                                    height: '40px',
                                    padding: '0 18px',
                                    border: 'none',
                                    borderRadius: '10px',
                                    background: '#7B2D36',
                                    color: '#FFFFFF',
                                    font: '800 13px Lato, sans-serif',
                                    cursor: 'pointer',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    textDecoration: 'none',
                                  }}
                                >
                                  Book exam with voucher ↗
                                </button>
                              ) : null}
                              {c.a2 ? (
                                <label
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '10px',
                                    border: '1.5px dashed rgba(255,255,255,0.12)',
                                    borderRadius: '12px',
                                    padding: '10px 12px',
                                    background: 'rgba(255,255,255,0.065)',
                                    fontSize: '13px',
                                    fontWeight: '700',
                                    color: '#F2B8C1',
                                    width: '100%',
                                    boxSizing: 'border-box',
                                  }}
                                >
                                  ↑<span style={{ flex: '1' }}>Upload your certificate (PDF)</span>
                                  <input
                                    type="file"
                                    accept=".pdf,image/*"
                                    onChange={c.onUp}
                                    style={{ fontSize: '12px', maxWidth: '190px' }}
                                  />
                                </label>
                              ) : null}
                              {c.a3 ? (
                                <div
                                  style={{
                                    width: '100%',
                                    boxSizing: 'border-box',
                                    padding: '10px 14px',
                                    borderRadius: '10px',
                                    background: 'rgba(255,255,255,0.065)',
                                    fontSize: '13px',
                                    color: '#D9C8CB',
                                  }}
                                >
                                  <strong style={{ color: '#F2B8C1' }}>{c.file}</strong> · Talent Acquisition verifies
                                  it within 2 working days.{' '}
                                  <button
                                    type="button"
                                    onClick={c.verify}
                                    style={{
                                      border: 'none',
                                      background: 'transparent',
                                      padding: '0',
                                      cursor: 'pointer',
                                      font: '700 12.5px Lato, sans-serif',
                                      color: '#F2B8C1',
                                      textDecoration: 'underline',
                                    }}
                                  >
                                    Demo: mark verified
                                  </button>
                                </div>
                              ) : null}
                              {c.a4 ? (
                                <div
                                  style={{
                                    width: '100%',
                                    boxSizing: 'border-box',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    padding: '10px 14px',
                                    borderRadius: '10px',
                                    background: '#7B2D36',
                                    color: '#FFFFFF',
                                    fontSize: '13px',
                                    fontWeight: '900',
                                  }}
                                >
                                  ✓ Verified · <span>{c.file}</span>
                                </div>
                              ) : null}
                            </div>
                          </>
                        ) : null}
                        {c.int ? (
                          <div style={{ marginTop: 'auto', display: 'flex', gap: '10px', alignItems: 'center' }}>
                            <button
                              type="button"
                              onClick={c.open1}
                              style={{
                                height: '40px',
                                padding: '0 18px',
                                border: 'none',
                                borderRadius: '10px',
                                background: '#7B2D36',
                                color: '#FFFFFF',
                                font: '800 13px Lato, sans-serif',
                                cursor: 'pointer',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '8px',
                                textDecoration: 'none',
                              }}
                            >
                              <span>{c.iBtn}</span> →
                            </button>
                            {c.iTodo ? (
                              <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Takes about 20 minutes</span>
                            ) : null}
                          </div>
                        ) : null}
                      </article>
                    ))}
                  </div>
                  <section
                    style={{
                      background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '16px',
                      padding: '24px 28px',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'baseline',
                        gap: '12px',
                        flexWrap: 'wrap',
                        marginBottom: '16px',
                      }}
                    >
                      <div style={{ fontSize: '18px', fontWeight: '900' }}>How Zebrold vouchers work</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>No payment from you, ever</div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0' }}>
                      <div style={{ padding: '0 22px', paddingLeft: '0' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                          <span
                            style={{
                              width: '30px',
                              height: '30px',
                              borderRadius: '50%',
                              background: '#7B2D36',
                              color: '#FFFFFF',
                              fontWeight: '900',
                              fontSize: '13px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            1
                          </span>
                          <strong style={{ fontSize: '15px' }}>Request</strong>
                        </div>
                        <p style={{ lineHeight: '1.75', color: '#F5ECEE', margin: '0', fontSize: '13.5px' }}>
                          Press Request voucher on a paid certification. A one-time code appears on the card and is
                          emailed to you. It works only for that exam and only in your name.
                        </p>
                      </div>
                      <div style={{ padding: '0 22px', borderLeft: '1px solid #F1E7E9' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                          <span
                            style={{
                              width: '30px',
                              height: '30px',
                              borderRadius: '50%',
                              background: '#7B2D36',
                              color: '#FFFFFF',
                              fontWeight: '900',
                              fontSize: '13px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            2
                          </span>
                          <strong style={{ fontSize: '15px' }}>Book</strong>
                        </div>
                        <p style={{ lineHeight: '1.75', color: '#F5ECEE', margin: '0', fontSize: '13.5px' }}>
                          Book the exam on the provider's site and enter the code at payment. The fee drops to ₹0 and
                          Zebrold IHL settles the invoice with the provider.
                        </p>
                      </div>
                      <div style={{ padding: '0 22px', borderLeft: '1px solid #F1E7E9' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                          <span
                            style={{
                              width: '30px',
                              height: '30px',
                              borderRadius: '50%',
                              background: '#7B2D36',
                              color: '#FFFFFF',
                              fontWeight: '900',
                              fontSize: '13px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            3
                          </span>
                          <strong style={{ fontSize: '15px' }}>Upload</strong>
                        </div>
                        <p style={{ lineHeight: '1.75', color: '#F5ECEE', margin: '0', fontSize: '13.5px' }}>
                          After you pass, upload the certificate here. Unused codes expire after 30 days; a retake after
                          a fail needs approval from Talent Acquisition.
                        </p>
                      </div>
                    </div>
                  </section>
                </div>
              ) : null}
              {v.vList ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', marginTop: '14px' }}>
                  <section
                    style={{
                      borderRadius: '16px',
                      overflow: 'hidden',
                      background:
                        'linear-gradient(120deg, rgba(94,30,39,0.85), rgba(123,45,54,0.62) 60%, rgba(164,74,85,0.45))',
                      color: '#FFFFFF',
                      padding: '26px 28px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-end',
                      gap: '24px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <div style={{ maxWidth: '680px' }}>
                      <div style={{ fontSize: '11.5px', fontWeight: '900', letterSpacing: '0.14em', opacity: '0.8' }}>
                        BEFORE YOUR FIRST DAY
                      </div>
                      <div style={{ fontSize: '26px', fontWeight: '900', margin: '6px 0 8px' }}>Joining checklist</div>
                      <p style={{ margin: '0', fontSize: '14px', lineHeight: '1.7', opacity: '0.92' }}>
                        Four quick tasks, separate from your certifications: fill the joining forms, follow our LinkedIn
                        pages, add Zebrold IHL to your profile and share the news. Talent Acquisition checks each one.
                      </p>
                    </div>
                    <div style={{ minWidth: '300px' }}>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          fontSize: '13px',
                          fontWeight: '900',
                          marginBottom: '8px',
                        }}
                      >
                        <span>Progress</span>
                        <span>{v.prog}</span>
                      </div>
                      <div
                        style={{
                          height: '6px',
                          borderRadius: '999px',
                          background: 'rgba(255,255,255,0.22)',
                          marginBottom: '12px',
                        }}
                      >
                        <div style={css(v.progBar)} />
                      </div>
                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                        {v.steps.map((x, ix) => (
                          <span key={ix} style={css(x.style)}>
                            {x.label}
                          </span>
                        ))}
                      </div>
                    </div>
                  </section>
                  <section
                    style={{
                      background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '16px',
                      padding: '24px 28px',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '10px',
                        marginBottom: '6px',
                      }}
                    >
                      <div>
                        <div
                          style={{
                            fontSize: '11.5px',
                            fontWeight: '900',
                            letterSpacing: '0.12em',
                            color: '#F2B8C1',
                            textTransform: 'uppercase',
                          }}
                        >
                          Step 1
                        </div>
                        <div style={{ fontSize: '18px', fontWeight: '900', marginTop: '4px' }}>Joining forms</div>
                      </div>
                      {v.fOk ? (
                        <span
                          style={{
                            fontSize: '12px',
                            fontWeight: '900',
                            color: '#FFFFFF',
                            background: '#7B2D36',
                            borderRadius: '999px',
                            padding: '5px 12px',
                          }}
                        >
                          All submitted
                        </span>
                      ) : null}
                    </div>
                    <p style={{ margin: '0 0 10px', lineHeight: '1.75', color: '#F5ECEE', fontSize: '13.5px' }}>
                      Open each form, complete it and mark it as submitted. Talent Acquisition reviews them with your
                      documents.
                    </p>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '12px' }}>
                      {v.forms.map((f, ix) => (
                        <div
                          key={ix}
                          style={{
                            display: 'flex',
                            gap: '12px',
                            alignItems: 'flex-start',
                            padding: '14px',
                            background: 'rgba(255,255,255,0.065)',
                            border: '1px solid rgba(255,255,255,0.12)',
                            borderRadius: '8px',
                            boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
                          }}
                        >
                          <span style={css(f.ic)}>{f.k}</span>
                          <div style={{ flex: '1', minWidth: '0' }}>
                            <div style={{ fontWeight: '900', fontSize: '14px' }}>{f.n}</div>
                            <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>{f.d}</div>
                            <div
                              style={{
                                display: 'flex',
                                gap: '8px',
                                alignItems: 'center',
                                marginTop: '10px',
                                flexWrap: 'wrap',
                              }}
                            >
                              <Link
                                to="/careers/offer"
                                style={{
                                  padding: '0 16px',
                                  border: '1.5px solid #C9475A',
                                  borderRadius: '10px',
                                  background: 'rgba(255,255,255,0.065)',
                                  color: '#F2B8C1',
                                  font: '800 13px Lato, sans-serif',
                                  cursor: 'pointer',
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '8px',
                                  textDecoration: 'none',
                                  height: '34px',
                                  fontSize: '12.5px',
                                }}
                              >
                                Open form ↗
                              </Link>
                              {f.todo ? (
                                <button
                                  type="button"
                                  onClick={f.go}
                                  style={{
                                    padding: '0 18px',
                                    border: 'none',
                                    borderRadius: '10px',
                                    background: '#7B2D36',
                                    color: '#FFFFFF',
                                    font: '800 13px Lato, sans-serif',
                                    cursor: 'pointer',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    textDecoration: 'none',
                                    height: '34px',
                                    fontSize: '12.5px',
                                  }}
                                >
                                  Mark as submitted
                                </button>
                              ) : null}
                              {f.done ? (
                                <span
                                  style={{
                                    display: 'inline-flex',
                                    gap: '6px',
                                    alignItems: 'center',
                                    fontSize: '12.5px',
                                    fontWeight: '900',
                                    color: '#F2B8C1',
                                  }}
                                >
                                  <span
                                    style={{
                                      width: '18px',
                                      height: '18px',
                                      borderRadius: '50%',
                                      background: '#7B2D36',
                                      color: '#FFFFFF',
                                      fontSize: '11px',
                                      fontWeight: '900',
                                      display: 'inline-flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                    }}
                                  >
                                    ✓
                                  </span>
                                  Submitted
                                </span>
                              ) : null}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                  <section
                    style={{
                      background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '16px',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '14px',
                        padding: '20px 28px',
                        background:
                          'linear-gradient(120deg, rgba(94,30,39,0.85), rgba(123,45,54,0.62) 60%, rgba(164,74,85,0.45))',
                        color: '#FFFFFF',
                        flexWrap: 'wrap',
                      }}
                    >
                      <span
                        style={{
                          width: '42px',
                          height: '42px',
                          borderRadius: '10px',
                          background: 'rgba(255,255,255,0.065)',
                          color: '#F2B8C1',
                          font: '900 20px Arial, sans-serif',
                          letterSpacing: '-0.04em',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        in
                      </span>
                      <div style={{ flex: '1', minWidth: '220px' }}>
                        <div
                          style={{ fontSize: '11.5px', fontWeight: '900', letterSpacing: '0.14em', color: '#F2D3D8' }}
                        >
                          STEPS 2 – 4
                        </div>
                        <div style={{ fontSize: '20px', fontWeight: '900' }}>Connect with Zebrold IHL on LinkedIn</div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '22px', fontWeight: '900' }}>{v.liProg}</div>
                        <div style={{ fontSize: '12px', opacity: '0.75' }}>LinkedIn tasks done</div>
                      </div>
                    </div>
                    <div style={{ padding: '24px 28px', borderBottom: '1px solid #F1E7E9' }}>
                      <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', marginBottom: '14px' }}>
                        <span
                          style={{
                            width: '30px',
                            height: '30px',
                            borderRadius: '50%',
                            background: '#7B2D36',
                            color: '#FFFFFF',
                            fontWeight: '900',
                            fontSize: '13px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flex: 'none',
                          }}
                        >
                          2
                        </span>
                        <div>
                          <div style={{ fontSize: '16px', fontWeight: '900' }}>Follow our pages</div>
                          <div style={{ fontSize: '13px', color: '#B9A6AA', marginTop: '2px', lineHeight: '1.55' }}>
                            Follow all three pages, then upload one screenshot that shows you are following them.
                          </div>
                        </div>
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '14px' }}>
                        {v.fols.map((f, ix) => (
                          <div
                            key={ix}
                            style={{
                              border: '1px solid rgba(255,255,255,0.12)',
                              borderRadius: '14px',
                              overflow: 'hidden',
                              background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                              display: 'flex',
                              flexDirection: 'column',
                            }}
                          >
                            <div
                              style={{
                                height: '54px',
                                background:
                                  'linear-gradient(120deg, rgba(94,30,39,0.85), rgba(123,45,54,0.62) 60%, rgba(164,74,85,0.45))',
                                position: 'relative',
                              }}
                            >
                              <span
                                style={{
                                  position: 'absolute',
                                  left: '16px',
                                  bottom: '-22px',
                                  width: '48px',
                                  height: '48px',
                                  borderRadius: '10px',
                                  background: 'rgba(255,255,255,0.065)',
                                  border: '3px solid rgba(255,255,255,0.12)',
                                  boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                }}
                              >
                                <span
                                  style={{
                                    width: '100%',
                                    height: '100%',
                                    borderRadius: '7px',
                                    background: 'rgba(255,255,255,0.065)',
                                    color: '#F2B8C1',
                                    fontWeight: '900',
                                    fontSize: '14px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                  }}
                                >
                                  {f.ini}
                                </span>
                              </span>
                            </div>
                            <div
                              style={{
                                padding: '30px 16px 16px',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '2px',
                                flex: '1',
                              }}
                            >
                              <div style={{ fontWeight: '900', fontSize: '15px' }}>{f.n}</div>
                              <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{f.d}</div>
                              <div style={{ fontSize: '12px', color: '#B3A0A4', marginTop: '2px' }}>{f.fl}</div>
                              <div style={{ marginTop: '12px' }}>
                                {f.todo ? (
                                  <button
                                    type="button"
                                    onClick={f.go}
                                    style={{
                                      padding: '0 18px',
                                      border: 'none',
                                      background: '#7B2D36',
                                      color: '#FFFFFF',
                                      font: '800 13px Lato, sans-serif',
                                      cursor: 'pointer',
                                      display: 'inline-flex',
                                      alignItems: 'center',
                                      gap: '8px',
                                      textDecoration: 'none',
                                      width: '100%',
                                      justifyContent: 'center',
                                      borderRadius: '999px',
                                      height: '36px',
                                    }}
                                  >
                                    + Follow
                                  </button>
                                ) : null}
                                {f.done ? (
                                  <button
                                    type="button"
                                    onClick={f.go}
                                    style={{
                                      padding: '0 16px',
                                      border: '1.5px solid #C9475A',
                                      background: 'rgba(255,255,255,0.065)',
                                      color: '#F2B8C1',
                                      font: '800 13px Lato, sans-serif',
                                      cursor: 'pointer',
                                      display: 'inline-flex',
                                      alignItems: 'center',
                                      gap: '8px',
                                      textDecoration: 'none',
                                      width: '100%',
                                      justifyContent: 'center',
                                      borderRadius: '999px',
                                      height: '36px',
                                    }}
                                  >
                                    ✓ Following
                                  </button>
                                ) : null}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div style={{ marginTop: '14px' }}>
                        <label
                          style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            alignItems: 'center',
                            gap: '12px',
                            border: '1.5px dashed rgba(255,255,255,0.12)',
                            borderRadius: '12px',
                            padding: '12px 14px',
                            background: 'rgba(255,255,255,0.065)',
                            cursor: 'pointer',
                          }}
                        >
                          <span
                            style={{
                              width: '32px',
                              height: '32px',
                              borderRadius: '8px',
                              background: 'rgba(255,255,255,0.065)',
                              border: '1px solid rgba(255,255,255,0.12)',
                              color: '#F2B8C1',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontWeight: '900',
                            }}
                          >
                            ↑
                          </span>
                          <span style={{ flex: '1', fontSize: '13px', color: '#D9C8CB' }}>
                            <strong style={{ color: '#F5ECEE' }}>Upload a screenshot of the pages you follow</strong>
                            <br />
                            PNG, JPG or PDF · max 5 MB
                          </span>
                          <input
                            type="file"
                            accept="image/*,.pdf"
                            onChange={v.onFolShot}
                            style={{ fontSize: '12px', maxWidth: '190px' }}
                          />
                        </label>
                        {v.hasFolShot ? (
                          <div
                            style={{
                              display: 'flex',
                              gap: '6px',
                              alignItems: 'center',
                              fontSize: '12.5px',
                              fontWeight: '700',
                              color: '#F2B8C1',
                              marginTop: '8px',
                            }}
                          >
                            <span
                              style={{
                                width: '18px',
                                height: '18px',
                                borderRadius: '50%',
                                background: '#7B2D36',
                                color: '#FFFFFF',
                                fontSize: '11px',
                                fontWeight: '900',
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              ✓
                            </span>
                            <span>{v.folShot}</span>
                          </div>
                        ) : null}
                      </div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                      <div
                        style={{
                          padding: '24px 28px',
                          borderRight: '1px solid #F1E7E9',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '14px',
                        }}
                      >
                        <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', marginBottom: '14px' }}>
                          <span
                            style={{
                              width: '30px',
                              height: '30px',
                              borderRadius: '50%',
                              background: '#7B2D36',
                              color: '#FFFFFF',
                              fontWeight: '900',
                              fontSize: '13px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flex: 'none',
                            }}
                          >
                            3
                          </span>
                          <div>
                            <div style={{ fontSize: '16px', fontWeight: '900' }}>Add your new role</div>
                            <div style={{ fontSize: '13px', color: '#B9A6AA', marginTop: '2px', lineHeight: '1.55' }}>
                              Before your joining date, add this experience to your profile, choosing the Zebrold IHL
                              company page.
                            </div>
                          </div>
                        </div>
                        <div
                          style={{
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '18px',
                            boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
                            padding: '16px',
                            background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                          }}
                        >
                          <div
                            style={{
                              fontSize: '11px',
                              fontWeight: '900',
                              letterSpacing: '0.1em',
                              color: '#B3A0A4',
                              marginBottom: '10px',
                            }}
                          >
                            PREVIEW · EXPERIENCE
                          </div>
                          <div style={{ display: 'flex', gap: '12px' }}>
                            <span
                              style={{
                                width: '46px',
                                height: '46px',
                                borderRadius: '8px',
                                background: '#7B2D36',
                                color: '#FFFFFF',
                                fontWeight: '900',
                                fontSize: '13px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flex: 'none',
                              }}
                            >
                              ZB
                            </span>
                            <div style={{ fontSize: '13.5px', lineHeight: '1.55' }}>
                              <div style={{ fontWeight: '900', fontSize: '15px' }}>Quality Engineer</div>
                              <div>Zebrold IHL · Full-time</div>
                              <div style={{ color: '#B9A6AA' }}>Jan 2027 – Present</div>
                              <div style={{ color: '#B9A6AA' }}>Hyderabad, Telangana, India · On-site</div>
                              <div style={{ marginTop: '6px', color: '#E9DCDE' }}>
                                Quality inspection and testing for the M100A metro car programme.
                              </div>
                            </div>
                          </div>
                        </div>
                        <label
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '6px',
                            fontSize: '12.5px',
                            fontWeight: '900',
                            color: '#D9C8CB',
                          }}
                        >
                          Your LinkedIn profile link
                          <input
                            value={v.liUrl ?? ''}
                            onInput={v.onLiUrl}
                            placeholder="https://www.linkedin.com/in/your-name"
                            style={{
                              height: '44px',
                              border: '1px solid rgba(255,255,255,0.12)',
                              borderRadius: '10px',
                              padding: '0 14px',
                              font: '14px Lato, sans-serif',
                              width: '100%',
                              boxSizing: 'border-box',
                              background: 'rgba(255,255,255,0.065)',
                              color: '#F5ECEE',
                            }}
                          />
                        </label>
                        <label
                          style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            alignItems: 'center',
                            gap: '12px',
                            border: '1.5px dashed rgba(255,255,255,0.12)',
                            borderRadius: '12px',
                            padding: '12px 14px',
                            background: 'rgba(255,255,255,0.065)',
                            cursor: 'pointer',
                          }}
                        >
                          <span
                            style={{
                              width: '32px',
                              height: '32px',
                              borderRadius: '8px',
                              background: 'rgba(255,255,255,0.065)',
                              border: '1px solid rgba(255,255,255,0.12)',
                              color: '#F2B8C1',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontWeight: '900',
                            }}
                          >
                            ↑
                          </span>
                          <span style={{ flex: '1', fontSize: '13px', color: '#D9C8CB' }}>
                            <strong style={{ color: '#F5ECEE' }}>Upload a screenshot of your updated profile</strong>
                            <br />
                            PNG, JPG or PDF · max 5 MB
                          </span>
                          <input
                            type="file"
                            accept="image/*,.pdf"
                            onChange={v.onLiShot}
                            style={{ fontSize: '12px', maxWidth: '190px' }}
                          />
                        </label>
                        {v.hasLiShot ? (
                          <div
                            style={{
                              display: 'flex',
                              gap: '6px',
                              alignItems: 'center',
                              fontSize: '12.5px',
                              fontWeight: '700',
                              color: '#F2B8C1',
                              marginTop: '8px',
                            }}
                          >
                            <span
                              style={{
                                width: '18px',
                                height: '18px',
                                borderRadius: '50%',
                                background: '#7B2D36',
                                color: '#FFFFFF',
                                fontSize: '11px',
                                fontWeight: '900',
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              ✓
                            </span>
                            <span>{v.liShot}</span>
                          </div>
                        ) : null}
                        {v.liErr ? (
                          <div
                            style={{
                              padding: '10px 14px',
                              borderRadius: '10px',
                              border: '1px solid #C9475A',
                              background: 'rgba(255,255,255,0.065)',
                              color: '#F2B8C1',
                              fontSize: '13px',
                              fontWeight: '700',
                            }}
                          >
                            Add your linkedin.com profile link and a screenshot of the updated role.
                          </div>
                        ) : null}
                        <div style={{ marginTop: 'auto' }}>
                          {v.liOpen ? (
                            <button
                              type="button"
                              onClick={v.sendLi}
                              style={{
                                height: '40px',
                                padding: '0 18px',
                                border: 'none',
                                borderRadius: '10px',
                                background: '#7B2D36',
                                color: '#FFFFFF',
                                font: '800 13px Lato, sans-serif',
                                cursor: 'pointer',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '8px',
                                textDecoration: 'none',
                              }}
                            >
                              Send to Talent Acquisition
                            </button>
                          ) : null}
                          {v.liSent ? (
                            <div
                              style={{
                                display: 'flex',
                                gap: '8px',
                                alignItems: 'center',
                                padding: '10px 14px',
                                borderRadius: '10px',
                                background: '#7B2D36',
                                color: '#FFFFFF',
                                fontSize: '13px',
                                fontWeight: '900',
                              }}
                            >
                              ✓ Sent · Talent Acquisition will check your profile within 1 working day.
                            </div>
                          ) : null}
                        </div>
                      </div>
                      <div style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                        <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', marginBottom: '14px' }}>
                          <span
                            style={{
                              width: '30px',
                              height: '30px',
                              borderRadius: '50%',
                              background: '#7B2D36',
                              color: '#FFFFFF',
                              fontWeight: '900',
                              fontSize: '13px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flex: 'none',
                            }}
                          >
                            4
                          </span>
                          <div>
                            <div style={{ fontSize: '16px', fontWeight: '900' }}>Share the news</div>
                            <div style={{ fontSize: '13px', color: '#B9A6AA', marginTop: '2px', lineHeight: '1.55' }}>
                              Post about joining and tag Zebrold IHL. Use this text and banner, or write your own.
                            </div>
                          </div>
                        </div>
                        <div
                          style={{
                            border: '1px solid rgba(255,255,255,0.12)',
                            borderRadius: '8px',
                            boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
                            background: 'rgba(255,255,255,0.065)',
                            overflow: 'hidden',
                          }}
                        >
                          <div style={{ display: 'flex', gap: '10px', alignItems: 'center', padding: '14px 16px 8px' }}>
                            <span
                              style={{
                                width: '42px',
                                height: '42px',
                                borderRadius: '50%',
                                background: 'rgba(255,255,255,0.065)',
                                color: '#F2B8C1',
                                fontWeight: '900',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              RK
                            </span>
                            <div style={{ lineHeight: '1.35' }}>
                              <div style={{ fontWeight: '900', fontSize: '14px' }}>Rahul Kumar</div>
                              <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Quality Engineer at Zebrold IHL</div>
                              <div style={{ fontSize: '11.5px', color: '#B3A0A4' }}>Now · 🌐</div>
                            </div>
                          </div>
                          <div
                            style={{
                              padding: '4px 16px 12px',
                              fontSize: '13.5px',
                              lineHeight: '1.6',
                              color: '#F5ECEE',
                            }}
                          >
                            Excited to share that I am joining <strong>Zebrold IHL</strong> as a Quality Engineer!
                            Looking forward to helping build the M100A metro and the next generation of trains made in
                            India.
                            <br />
                            <span style={{ color: '#F2B8C1', fontWeight: '700' }}>
                              #ZebroldIHL #NewBeginnings #RailwayEngineering #MakeInIndia
                            </span>
                          </div>
                          <div
                            style={{
                              height: '120px',
                              background:
                                'linear-gradient(120deg, rgba(94,30,39,0.85), rgba(123,45,54,0.62) 60%, rgba(164,74,85,0.45))',
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: '#FFFFFF',
                            }}
                          >
                            <div
                              style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '0.2em', opacity: '0.8' }}
                            >
                              I'M JOINING
                            </div>
                            <div style={{ fontSize: '24px', fontWeight: '900', letterSpacing: '0.04em' }}>
                              ZEBROLD IHL
                            </div>
                            <div style={{ fontSize: '12px', opacity: '0.85' }}>Quality Engineer · January 2027</div>
                          </div>
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-around',
                              padding: '10px',
                              borderTop: '1px solid #F1E7E9',
                              fontSize: '12.5px',
                              fontWeight: '700',
                              color: '#B9A6AA',
                            }}
                          >
                            <span>👍 Like</span>
                            <span>💬 Comment</span>
                            <span>↻ Repost</span>
                            <span>➤ Send</span>
                          </div>
                        </div>
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                          <button
                            type="button"
                            onClick={v.copy}
                            style={{
                              height: '40px',
                              padding: '0 16px',
                              border: '1.5px solid #C9475A',
                              borderRadius: '10px',
                              background: 'rgba(255,255,255,0.065)',
                              color: '#F2B8C1',
                              font: '800 13px Lato, sans-serif',
                              cursor: 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '8px',
                              textDecoration: 'none',
                            }}
                          >
                            {v.copyLbl}
                          </button>
                          <a
                            href="https://www.linkedin.com/feed/?shareActive=true"
                            target="_blank"
                            rel="noopener"
                            style={{
                              height: '40px',
                              padding: '0 18px',
                              border: 'none',
                              borderRadius: '10px',
                              background: '#7B2D36',
                              color: '#FFFFFF',
                              font: '800 13px Lato, sans-serif',
                              cursor: 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '8px',
                              textDecoration: 'none',
                            }}
                          >
                            <span
                              style={{
                                borderRadius: '6px',
                                background: 'rgba(255,255,255,0.065)',
                                color: '#F2B8C1',
                                width: '20px',
                                height: '20px',
                                fontSize: '12px',
                                font: '900 15px Arial, sans-serif',
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                letterSpacing: '-0.04em',
                              }}
                            >
                              in
                            </span>
                            Start a post
                          </a>
                        </div>
                        <label
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '6px',
                            fontSize: '12.5px',
                            fontWeight: '900',
                            color: '#D9C8CB',
                          }}
                        >
                          Link to your post
                          <input
                            value={v.pUrl ?? ''}
                            onInput={v.onPUrl}
                            placeholder="https://www.linkedin.com/posts/…"
                            style={{
                              height: '44px',
                              border: '1px solid rgba(255,255,255,0.12)',
                              borderRadius: '10px',
                              padding: '0 14px',
                              font: '14px Lato, sans-serif',
                              width: '100%',
                              boxSizing: 'border-box',
                              background: 'rgba(255,255,255,0.065)',
                              color: '#F5ECEE',
                            }}
                          />
                        </label>
                        <label
                          style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            alignItems: 'center',
                            gap: '12px',
                            border: '1.5px dashed rgba(255,255,255,0.12)',
                            borderRadius: '12px',
                            padding: '12px 14px',
                            background: 'rgba(255,255,255,0.065)',
                            cursor: 'pointer',
                          }}
                        >
                          <span
                            style={{
                              width: '32px',
                              height: '32px',
                              borderRadius: '8px',
                              background: 'rgba(255,255,255,0.065)',
                              border: '1px solid rgba(255,255,255,0.12)',
                              color: '#F2B8C1',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontWeight: '900',
                            }}
                          >
                            ↑
                          </span>
                          <span style={{ flex: '1', fontSize: '13px', color: '#D9C8CB' }}>
                            <strong style={{ color: '#F5ECEE' }}>Upload a screenshot of your post</strong>
                            <br />
                            PNG, JPG or PDF · max 5 MB
                          </span>
                          <input
                            type="file"
                            accept="image/*,.pdf"
                            onChange={v.onPShot}
                            style={{ fontSize: '12px', maxWidth: '190px' }}
                          />
                        </label>
                        {v.hasPShot ? (
                          <div
                            style={{
                              display: 'flex',
                              gap: '6px',
                              alignItems: 'center',
                              fontSize: '12.5px',
                              fontWeight: '700',
                              color: '#F2B8C1',
                              marginTop: '8px',
                            }}
                          >
                            <span
                              style={{
                                width: '18px',
                                height: '18px',
                                borderRadius: '50%',
                                background: '#7B2D36',
                                color: '#FFFFFF',
                                fontSize: '11px',
                                fontWeight: '900',
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              ✓
                            </span>
                            <span>{v.pShot}</span>
                          </div>
                        ) : null}
                        {v.pErr ? (
                          <div
                            style={{
                              padding: '10px 14px',
                              borderRadius: '10px',
                              border: '1px solid #C9475A',
                              background: 'rgba(255,255,255,0.065)',
                              color: '#F2B8C1',
                              fontSize: '13px',
                              fontWeight: '700',
                            }}
                          >
                            Add the linkedin.com link to your post and a screenshot.
                          </div>
                        ) : null}
                        <div style={{ marginTop: 'auto' }}>
                          {v.pOpen ? (
                            <button
                              type="button"
                              onClick={v.sendP}
                              style={{
                                height: '40px',
                                padding: '0 18px',
                                border: 'none',
                                borderRadius: '10px',
                                background: '#7B2D36',
                                color: '#FFFFFF',
                                font: '800 13px Lato, sans-serif',
                                cursor: 'pointer',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '8px',
                                textDecoration: 'none',
                              }}
                            >
                              Send to Talent Acquisition
                            </button>
                          ) : null}
                          {v.pSent ? (
                            <div
                              style={{
                                display: 'flex',
                                gap: '8px',
                                alignItems: 'center',
                                padding: '10px 14px',
                                borderRadius: '10px',
                                background: '#7B2D36',
                                color: '#FFFFFF',
                                fontSize: '13px',
                                fontWeight: '900',
                              }}
                            >
                              ✓ Sent · thank you for sharing! Talent Acquisition will mark it as checked.
                            </div>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </section>
                </div>
              ) : null}
              {v.vLesson ? (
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Workplace safety induction</h2>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {v.lessons.map((x, ix) => (
                        <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                          {x.label}
                        </button>
                      ))}
                    </div>
                    <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{v.lPos}</div>
                    <div style={{ fontSize: '20px', fontWeight: '700' }}>{v.lTitle}</div>
                    <div style={{ fontSize: '15px', lineHeight: '1.7', maxWidth: '760px' }}>{v.lText}</div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        type="button"
                        onClick={v.back}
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
                        All certifications
                      </button>
                      {v.hasNext ? (
                        <button
                          type="button"
                          onClick={v.next}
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
                          Next lesson
                        </button>
                      ) : null}
                      {v.isLast ? (
                        <button
                          type="button"
                          onClick={v.toQuiz}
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
                          Start the test
                        </button>
                      ) : null}
                    </div>
                  </div>
                </section>
              ) : null}
              {v.vQuiz ? (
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
                      Test · Workplace safety induction
                    </h2>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    {v.qa.map((q, ix) => (
                      <div
                        key={ix}
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '8px',
                          paddingBottom: '12px',
                          borderBottom: '1px solid rgba(255,255,255,0.12)',
                        }}
                      >
                        <div style={{ fontWeight: '700', fontSize: '14.5px' }}>{q.text}</div>
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                          {q.opts.map((o, jx) => (
                            <button key={jx} type="button" onClick={o.pick} style={css(o.style)}>
                              {o.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        type="button"
                        onClick={v.back}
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
                        Save and exit
                      </button>
                      {v.canSubmit ? (
                        <button
                          type="button"
                          onClick={v.submitQ}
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
                          Submit answers
                        </button>
                      ) : null}
                    </div>
                  </div>
                </section>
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
                      to="/careers/test-room"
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
                        <Icon name="clipboard-check" size={14} />
                      </span>
                      Test Room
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
                    Ask a question about certifications and get an answer in the portal chat. Most questions are
                    answered the same day.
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
