import { Component } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import { css } from '../../lib/css.js';
import { Rail, Sidebar, TopBar } from '../../components/shell/Employee.jsx';

export default class EmployeeTimeOffDesktop extends Component {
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
      lt: 'Earned',
      from: '2026-12-21',
      to: '2026-12-23',
      half: false,
      why: '',
      msg: '',
      msgOk: true,
      reqs: [
        { id: 'LV-0412', t: 'Casual', d: '2–3 Dec 2026', n: 2, st: 'Approved' },
        { id: 'LV-0398', t: 'Sick', d: '14 Nov 2026', n: 1, st: 'Approved' },
        { id: 'LV-0377', t: 'Earned', d: '20–24 Oct 2026', n: 5, st: 'Approved' },
      ],
      pol: -1,
      sk: 'Higher studies',
      sd: 3,
      sStart: '2027-06-01',
      sPlan: '',
      sApplied: false,
      sMsg: '',
      sOk: true,
      enc: 10,
      encSent: false,
      cwd: '2026-11-29',
      cwhy: '',
      co: [
        { w: 'Sunday dispatch of bogie frames', d: 'Worked 15 Nov 2026', st: 'Approved' },
        { w: 'Holiday shift · line 2 trial', d: 'Worked 2 Oct 2026', st: 'Approved' },
      ],
      opt: [],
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
    const inr = (n) => '₹' + Number(n).toLocaleString('en-IN');
    const bar = (pct, c) =>
      'height: 100%; border-radius: 999px; width: ' +
      Math.max(0, Math.min(100, pct)) +
      '%; background: ' +
      (c || 'linear-gradient(90deg, #7B2D36, #C9475A)');
    const box = (on) =>
      'width: 20px; height: 20px; flex: none; border-radius: 6px; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 900; ' +
      (on
        ? 'background: #7B2D36; color: #FFFFFF; border: 1px solid #F2B8C1'
        : 'background: rgba(255,255,255,0.06); color: transparent; border: 1px solid rgba(255,255,255,0.25)');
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

    const TOT = { Earned: 18, Casual: 12, Sick: 12, 'Comp-off': 2 },
      BASE = { Earned: 14.5, Casual: 4, Sick: 9, 'Comp-off': 2 };
    const NOTE = {
      Earned: 'Carry forward up to 45 days',
      Casual: 'Lapses on 31 Dec · use them',
      Sick: 'Certificate needed after 2 days',
      'Comp-off': 'Use by 28 Jan',
    };
    const pend = (t) =>
      s.reqs.filter((r) => r.t === t && r.st.indexOf('Waiting') === 0 && r.fresh).reduce((a, r) => a + r.n, 0);
    const left = (t) => BASE[t] - pend(t);
    const HOL = [
      ['New Year’s Day', '2027-01-01'],
      ['Sankranti', '2027-01-14'],
      ['Republic Day', '2027-01-26'],
      ['Maha Shivaratri', '2027-03-06'],
      ['Holi', '2027-03-22'],
      ['Ugadi', '2027-04-07'],
      ['Telangana Formation Day', '2027-06-02'],
      ['Independence Day', '2027-08-15'],
      ['Gandhi Jayanti', '2027-10-02'],
      ['Diwali', '2027-10-29'],
    ];
    const HSET = HOL.map((h) => h[1]);
    const countDays = () => {
      if (!s.from || !s.to) return 0;
      const a = new Date(s.from + 'T00:00:00'),
        b = new Date(s.to + 'T00:00:00');
      if (b < a) return -1;
      if (s.half) return s.from === s.to ? 0.5 : -2;
      let n = 0;
      for (let d = new Date(a); d <= b; d.setDate(d.getDate() + 1)) {
        const iso = d.toISOString().slice(0, 10);
        if (d.getDay() !== 0 && HSET.indexOf(iso) < 0) n++;
      }
      return n;
    };
    const days = countDays();
    const clash = s.from <= '2027-01-01' && s.to >= '2026-12-28';
    const apply = () => {
      if (days === -1) return this.setState({ msg: 'The end date is before the start date.', msgOk: false });
      if (days === -2) return this.setState({ msg: 'A half day can only be one date.', msgOk: false });
      if (days <= 0)
        return this.setState({ msg: 'Those dates are all Sundays or holidays, so no leave is needed.', msgOk: false });
      if (days > left(s.lt))
        return this.setState({
          msg: 'You only have ' + left(s.lt) + ' ' + s.lt.toLowerCase() + ' days left.',
          msgOk: false,
        });
      const id = 'LV-' + (413 + s.reqs.length);
      this.setState({
        reqs: [
          {
            id,
            t: s.lt,
            d: fmt(s.from) + (s.from !== s.to ? ' – ' + fmt(s.to) : '') + (s.half ? ' · half day' : ''),
            n: days,
            st: 'Waiting for K. Raman',
            fresh: true,
          },
        ].concat(s.reqs),
        msg: id + ' sent to K. Raman. You will see the answer here and in Notifications.',
        msgOk: true,
        why: '',
      });
    };
    const totalLeft = ['Earned', 'Casual', 'Sick', 'Comp-off'].reduce((a, t) => a + left(t), 0);
    const POL = [
      [
        'Casual leave',
        '12 days a year',
        'For short personal needs. Take up to 3 days at a time with a day’s notice. Unused casual leave lapses on 31 December, so plan your remaining days.',
      ],
      [
        'Sick leave',
        '12 days a year',
        'Tell your manager before your shift starts. If you are away for more than 2 days in a row, upload a medical certificate in Personal & HR records within a week of returning.',
      ],
      [
        'Earned leave',
        '18 days a year',
        'Builds up at 1.5 days a month. Apply at least 7 days ahead for planned holidays. You can carry forward up to 45 days and encash up to 10 days a year.',
      ],
      [
        'Compensatory off',
        'Per holiday worked',
        'A day back for working on a Sunday or a company holiday. Claim within 30 days; it must be used within 60 days of approval.',
      ],
      [
        'Maternity leave',
        '26 weeks',
        'Fully paid under the Maternity Benefit Act, for the first two children; 12 weeks after that. Apply through HR with the expected date of delivery.',
      ],
      ['Paternity leave', '10 days', 'Fully paid, to be taken within 3 months of the birth or adoption of your child.'],
      [
        'Bereavement leave',
        '5 days',
        'For the loss of an immediate family member. Tell your manager and apply when you are back; no documents are needed.',
      ],
      ['Marriage leave', '5 days', 'Once during your service, for your own wedding. Apply at least two weeks ahead.'],
    ];
    const SL = [1, 2, 3, 6],
      PAY = {
        'Higher studies': '50% of basic pay',
        'Caring for family': '25% of basic pay',
        'Personal break': 'unpaid',
        'Social work': 'unpaid',
      };
    const stp = (i, on) =>
      'text-align: center; padding: 8px 4px; border-radius: 10px; font-size: 11.5px; font-weight: 800; ' +
      (on ? 'background: #7B2D36; color: #FFFFFF' : 'background: rgba(255,255,255,0.05); color: #B9A6AA');
    const today = new Date('2026-12-09T00:00:00');
    const nh = HOL.find((h) => new Date(h[1] + 'T00:00:00') >= today);
    const OPT = [
      'Bonalu · Jul',
      'Raksha Bandhan · Aug',
      'Bathukamma · Oct',
      'Guru Nanak Jayanti · Nov',
      'Christmas · Dec',
    ];
    return {
      summary:
        'You have ' +
        totalLeft +
        ' days of leave available. ' +
        left('Casual') +
        ' casual days lapse on 31 December, so use them first, and your earned leave carries forward. Your next company holiday is ' +
        (nh ? nh[0] + ' on ' + fmt(nh[1]) : '—') +
        '.',
      bals: ['Earned', 'Casual', 'Sick', 'Comp-off'].map((t) => ({
        t: t + ' leave',
        tot: TOT[t],
        left: String(left(t)),
        bar: bar((left(t) / TOT[t]) * 100),
        note: NOTE[t],
        nc: t === 'Casual' || t === 'Comp-off' ? '#F2C14E' : '#B9A6AA',
      })),
      lts: ['Earned', 'Casual', 'Sick', 'Comp-off'].map((t) => ({
        label: t + ' · ' + left(t),
        pick: () => this.setState({ lt: t, msg: '' }),
        style: chip(s.lt === t),
      })),
      from: s.from,
      to: s.to,
      half: s.half,
      why: s.why,
      setFrom: (e) => this.setState({ from: val(e), to: s.to < val(e) ? val(e) : s.to, msg: '' }),
      setTo: (e) => this.setState({ to: val(e), msg: '' }),
      togHalf: () => this.setState({ half: !s.half, to: s.from, msg: '' }),
      HalfBox: box(s.half),
      HalfMk: '✓',
      setWhy: (e) => this.setState({ why: val(e) }),
      days: days > 0 ? days + (days === 1 ? ' day' : ' days') : '0 days',
      daysNote:
        days > 0
          ? 'off your ' + s.lt.toLowerCase() + ' balance · ' + (left(s.lt) - days) + ' left after this'
          : 'Pick working days to see the count',
      apply,
      clash,
      clashTxt:
        '2 of 6 people in your team are already away between 28 December and 1 January. K. Raman may ask you to move a day.',
      msgOn: !!s.msg,
      msg: s.msg,
      msgSt: s.msgOk
        ? 'padding: 10px 14px; border-radius: 12px; background: rgba(43,172,118,0.16); color: #5FD49B; font-size: 13.5px; font-weight: 700'
        : 'padding: 10px 14px; border-radius: 12px; background: rgba(201,71,90,0.18); color: #F38B99; font-size: 13.5px; font-weight: 700',
      reqs: s.reqs.map((r, i) => ({
        id: r.id,
        t: r.t,
        d: r.d,
        n: r.n + (r.n === 1 ? ' day' : ' days'),
        st: r.st,
        sp: pill(r.st === 'Approved' ? 'ok' : r.st === 'Cancelled' ? '' : 'warn'),
        can: r.st.indexOf('Waiting') === 0,
        cancel: () =>
          this.setState({ reqs: s.reqs.map((x, j) => (j === i ? Object.assign({}, x, { st: 'Cancelled' }) : x)) }),
      })),
      away: [
        ['K. Raman', 'Earned leave · your manager · Meera J. approves meanwhile', '21–24 Dec'],
        ['Meera J.', 'Earned leave', '28 Dec – 1 Jan'],
        ['Vikram N.', 'Comp-off', '14 Dec'],
        ['S. Prakash', 'Sick leave', '9 Dec'],
      ].map((a) => ({ n: a[0], t: a[1], d: a[2] })),
      pol: POL.map((p, i) => ({
        t: p[0],
        q: p[1],
        body: p[2],
        open: s.pol === i,
        ic: s.pol === i ? '−' : '+',
        tog: () => this.setState({ pol: s.pol === i ? -1 : i }),
      })),
      sks: Object.keys(PAY).map((k) => ({ label: k, pick: () => this.setState({ sk: k }), style: chip(s.sk === k) })),
      sls: SL.map((m) => ({
        label: m + (m === 1 ? ' month' : ' months'),
        pick: () => this.setState({ sd: m }),
        style: chip(s.sd === m),
      })),
      sStart: s.sStart,
      setStart: (e) => this.setState({ sStart: val(e) }),
      sPlan: s.sPlan,
      setPlan: (e) => this.setState({ sPlan: val(e) }),
      sPay:
        'Pay during the break: ' +
        PAY[s.sk] +
        ' for ' +
        s.sd +
        (s.sd === 1 ? ' month' : ' months') +
        '. Your job, grade, insurance and PF stay as they are.',
      sSteps: ['Submitted', 'Manager', 'HR', 'Executive'].map((t, i) => ({ t, st: stp(i, s.sApplied && i === 0) })),
      sBtn: s.sApplied ? 'Application sent' : 'Send application',
      sApply: () => {
        if (s.sApplied) return;
        if ((s.sPlan || '').trim().length < 20)
          return this.setState({
            sMsg: 'Write a short plan (at least a sentence) so your manager can arrange cover.',
            sOk: false,
          });
        if (s.sStart < '2027-03-09')
          return this.setState({ sMsg: 'Choose a start date at least 3 months from today.', sOk: false });
        this.setState({
          sApplied: true,
          sMsg: 'Sabbatical request SAB-0031 sent. K. Raman reviews it first, then HR and an executive.',
          sOk: true,
        });
      },
      sMsgOn: !!s.sMsg,
      sMsg: s.sMsg,
      sMsgSt: s.sOk
        ? 'padding: 10px 14px; border-radius: 12px; background: rgba(43,172,118,0.16); color: #5FD49B; font-size: 13.5px; font-weight: 700'
        : 'padding: 10px 14px; border-radius: 12px; background: rgba(201,71,90,0.18); color: #F38B99; font-size: 13.5px; font-weight: 700',
      enc: String(s.enc),
      setEnc: (e) => this.setState({ enc: Number(val(e)) || 1, encSent: false }),
      encAmt: inr(s.enc * 620),
      encBtn: s.encSent ? 'Request sent ✓' : 'Request encashment',
      encGo: () => this.setState({ encSent: true }),
      cwd: s.cwd,
      cwhy: s.cwhy,
      setCwd: (e) => this.setState({ cwd: val(e) }),
      setCwhy: (e) => this.setState({ cwhy: val(e) }),
      coGo: () => {
        if (!(s.cwhy || '').trim()) return;
        this.setState({ co: [{ w: s.cwhy, d: 'Worked ' + fmt(s.cwd), st: 'Waiting' }].concat(s.co), cwhy: '' });
      },
      cos: s.co.map((c) => ({ w: c.w, d: c.d, st: c.st, sp: pill(c.st === 'Approved' ? 'ok' : 'warn') })),
      nextHol: nh ? nh[0] : '—',
      nextIn: nh
        ? fmt(nh[1]) + ' · in ' + Math.round((new Date(nh[1] + 'T00:00:00') - today) / 86400000) + ' days'
        : '',
      hols: HOL.map((h) => ({
        n: h[0],
        d: new Date(h[1] + 'T00:00:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }),
      })),
      optCount: String(s.opt.length),
      opts: OPT.map((o) => ({
        label: o,
        style: chip(s.opt.indexOf(o) >= 0),
        pick: () =>
          this.setState({
            opt: s.opt.indexOf(o) >= 0 ? s.opt.filter((x) => x !== o) : s.opt.length < 2 ? s.opt.concat([o]) : s.opt,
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
          <Rail active="TimeOff" v={v} />
          <Sidebar active="TimeOff" v={v} />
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
                  <Icon name="plane" size={17} />
                </span>
                <span style={{ fontSize: '22px', fontWeight: '900' }}>{'Leave, Time-Off & Sabbaticals'}</span>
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
                    {'Leave, Time-Off & Sabbaticals'}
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
                    Check what you have left, apply in a minute and see who on your team is away. Your manager K. Raman
                    approves leave; HR keeps the balances.
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <Link
                    to="/employee/attendance"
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
                    Attendance
                  </Link>
                  <Link
                    to="/employee/insurance"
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
                    {'Insurance & wellbeing'}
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
                  YOUR LEAVE AT A GLANCE
                </div>
                <p
                  style={{
                    fontSize: '17px',
                    lineHeight: '1.6',
                    color: '#F5ECEE',
                    margin: '8px 0 0',
                    maxWidth: '900px',
                  }}
                >
                  {v.summary}
                </p>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '14px',
                    marginTop: '18px',
                  }}
                >
                  {v.bals.map((b, ix) => (
                    <div
                      key={ix}
                      style={{
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '16px',
                        padding: '16px 18px',
                        minWidth: '0',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                        <span style={{ fontSize: '13px', fontWeight: '800', color: '#F5ECEE' }}>{b.t}</span>
                        <span style={{ fontSize: '11.5px', color: '#B9A6AA' }}>of {b.tot}</span>
                      </div>
                      <div style={{ fontSize: '28px', fontWeight: '900', marginTop: '6px' }}>
                        {b.left}{' '}
                        <span style={{ fontSize: '13px', fontWeight: '700', color: '#B9A6AA' }}>days left</span>
                      </div>
                      <div
                        style={{
                          height: '6px',
                          borderRadius: '999px',
                          background: 'rgba(255,255,255,0.08)',
                          marginTop: '10px',
                          overflow: 'hidden',
                        }}
                      >
                        <div style={css(b.bar)} />
                      </div>
                      <div style={css(`font-size: 12px; color: ${b.nc ?? ''}; margin-top: 8px`)}>{b.note}</div>
                    </div>
                  ))}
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
                    APPLY
                  </div>
                  <h2 style={{ fontSize: '19px', fontWeight: '900', margin: '0', color: '#FFFFFF', marginTop: '6px' }}>
                    Apply for leave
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
                    Pick the type and dates. Sundays and company holidays are not counted, so the number of days below
                    is what comes off your balance. Your manager gets a notification straight away and usually replies
                    within a working day.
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
                    Leave type
                  </label>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {v.lts.map((x, ix) => (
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
                        From
                      </label>
                      <input
                        type="date"
                        value={v.from ?? ''}
                        onChange={v.setFrom}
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
                        To
                      </label>
                      <input
                        type="date"
                        value={v.to ?? ''}
                        onChange={v.setTo}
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
                  <button
                    type="button"
                    onClick={v.togHalf}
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
                    <span style={css(v.HalfBox)}>{v.HalfMk}</span>Half day (single date only)
                  </button>{' '}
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
                    Reason (optional)
                  </label>
                  <textarea
                    value={v.why ?? ''}
                    onChange={v.setWhy}
                    placeholder="For example: family function in Vijayawada"
                    style={{
                      width: '100%',
                      boxSizing: 'border-box',
                      padding: '12px 14px',
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.16)',
                      borderRadius: '12px',
                      color: '#F5ECEE',
                      font: '14px Lato, sans-serif',
                      colorScheme: 'dark',
                      resize: 'vertical',
                      height: '70px',
                    }}
                  />
                  <div
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '16px',
                      padding: '16px 18px',
                      minWidth: '0',
                      marginTop: '16px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '12px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '26px', fontWeight: '900' }}>{v.days}</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{v.daysNote}</div>
                    </div>
                    <button
                      type="button"
                      onClick={v.apply}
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
                      Send to K. Raman
                    </button>
                  </div>
                  {v.clash ? (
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
                      {v.clashTxt}
                    </div>
                  ) : null}{' '}
                  {v.msgOn ? <div style={css(`${v.msgSt ?? ''}; margin-top: 12px`)}>{v.msg}</div> : null}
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
                    My leave requests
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
                    Everything you have asked for this year. You can cancel a request while it is still waiting for
                    approval; approved leave has to be cancelled through your manager.
                  </p>
                  <div style={{ marginTop: '10px' }}>
                    {v.reqs.map((r, ix) => (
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
                          <div style={{ fontWeight: '800', fontSize: '14.5px' }}>
                            {r.t} leave · {r.n}
                          </div>
                          <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                            {r.id} · {r.d}
                          </div>
                        </div>
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                          <span style={css(r.sp)}>{r.st}</span>
                          {r.can ? (
                            <button
                              type="button"
                              onClick={r.cancel}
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
                                height: '32px',
                                fontSize: '12px',
                              }}
                            >
                              Cancel
                            </button>
                          ) : null}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div style={{ marginTop: '18px' }}>
                    <div style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '0.14em', color: '#F2B8C1' }}>
                      WHO IS AWAY ON YOUR TEAM
                    </div>
                    {v.away.map((a, ix) => (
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
                          <div style={{ fontWeight: '800', fontSize: '14px' }}>{a.n}</div>
                          <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{a.t}</div>
                        </div>
                        <span style={{ fontSize: '13px', fontWeight: '800', color: '#F5ECEE' }}>{a.d}</span>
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
                  POLICY IN PLAIN WORDS
                </div>
                <h2 style={{ fontSize: '19px', fontWeight: '900', margin: '0', color: '#FFFFFF', marginTop: '6px' }}>
                  What each type of leave means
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
                  Open a leave type to read how it works. These rules come from the Zebrold IHL leave policy (v2026.2);
                  HR can answer anything that is not covered here.
                </p>
                <div style={{ marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {v.pol.map((p, ix) => (
                    <div
                      key={ix}
                      style={{
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '16px',
                        minWidth: '0',
                        padding: '0',
                        overflow: 'hidden',
                      }}
                    >
                      <button
                        type="button"
                        onClick={p.tog}
                        style={{
                          width: '100%',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '12px',
                          padding: '14px 18px',
                          background: 'none',
                          border: 'none',
                          color: '#F5ECEE',
                          cursor: 'pointer',
                          textAlign: 'left',
                        }}
                      >
                        <span style={{ font: '800 15px Lato, sans-serif' }}>{p.t}</span>
                        <span style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                          <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{p.q}</span>
                          <span style={{ fontSize: '16px', color: '#F2B8C1' }}>{p.ic}</span>
                        </span>
                      </button>
                      {p.open ? (
                        <p
                          style={{
                            fontSize: '14px',
                            lineHeight: '1.65',
                            color: '#D9C8CB',
                            maxWidth: '860px',
                            margin: '0',
                            padding: '0 18px 16px',
                          }}
                        >
                          {p.body}
                        </p>
                      ) : null}
                    </div>
                  ))}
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
                    SABBATICAL
                  </div>
                  <h2 style={{ fontSize: '19px', fontWeight: '900', margin: '0', color: '#FFFFFF', marginTop: '6px' }}>
                    Take a career break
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
                    After five years with Zebrold IHL you can step away for one to six months, once every five years,
                    and come back to the same role and grade. Your insurance and PF continue throughout. Apply at least
                    three months before you want to start.
                  </p>
                  <div
                    style={{
                      padding: '10px 14px',
                      borderRadius: '12px',
                      background: 'rgba(43,172,118,0.16)',
                      color: '#5FD49B',
                      fontSize: '13.5px',
                      fontWeight: '700',
                      marginTop: '14px',
                    }}
                  >
                    You are eligible · 5 years 3 months of service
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
                    Why are you taking it?
                  </label>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {v.sks.map((x, ix) => (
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
                    How long?
                  </label>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {v.sls.map((x, ix) => (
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
                    Start date
                  </label>
                  <input
                    type="date"
                    value={v.sStart ?? ''}
                    onChange={v.setStart}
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
                  <div
                    style={{
                      padding: '12px 14px',
                      borderRadius: '12px',
                      background: 'rgba(242,193,78,0.12)',
                      color: '#F2C14E',
                      fontSize: '13.5px',
                      lineHeight: '1.55',
                      marginTop: '14px',
                    }}
                  >
                    {v.sPay}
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
                    Your plan
                  </label>
                  <textarea
                    value={v.sPlan ?? ''}
                    onChange={v.setPlan}
                    placeholder="What you will do, and how your work will be covered while you are away"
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
                    style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px', marginTop: '14px' }}
                  >
                    {v.sSteps.map((z, ix) => (
                      <div key={ix} style={css(z.st)}>
                        {z.t}
                      </div>
                    ))}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '14px' }}>
                    <button
                      type="button"
                      onClick={v.sApply}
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
                      {v.sBtn}
                    </button>
                  </div>
                  {v.sMsgOn ? <div style={css(`${v.sMsgSt ?? ''}; margin-top: 12px`)}>{v.sMsg}</div> : null}
                </section>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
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
                      ENCASHMENT
                    </div>
                    <h2
                      style={{ fontSize: '19px', fontWeight: '900', margin: '0', color: '#FFFFFF', marginTop: '6px' }}
                    >
                      Turn unused earned leave into pay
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
                      You can encash up to 10 earned-leave days a year. Each day is paid at your basic pay divided by 26
                      and added to the next salary; it is taxable like the rest of your pay.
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
                      Days to encash · {v.enc} of 10
                    </label>
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={v.enc ?? ''}
                      onChange={v.setEnc}
                      style={{ width: '100%', accentColor: '#C9475A' }}
                    />
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-end',
                        gap: '12px',
                        marginTop: '10px',
                        flexWrap: 'wrap',
                      }}
                    >
                      <div>
                        <div style={{ fontSize: '30px', fontWeight: '900' }}>{v.encAmt}</div>
                        <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>
                          {v.enc} days × ₹620 · paid with the January salary
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={v.encGo}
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
                        {v.encBtn}
                      </button>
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
                      COMP-OFF
                    </div>
                    <h2
                      style={{ fontSize: '19px', fontWeight: '900', margin: '0', color: '#FFFFFF', marginTop: '6px' }}
                    >
                      Claim a day back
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
                      Worked on a Sunday or a company holiday? Claim a compensatory day off within 30 days. It is valid
                      for 60 days once approved.
                    </p>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '12px' }}>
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
                          Date worked
                        </label>
                        <input
                          type="date"
                          value={v.cwd ?? ''}
                          onChange={v.setCwd}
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
                          What did you work on?
                        </label>
                        <input
                          value={v.cwhy ?? ''}
                          onChange={v.setCwhy}
                          placeholder="For example: Sunday dispatch"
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
                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '12px' }}>
                      <button
                        type="button"
                        onClick={v.coGo}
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
                        Send for approval
                      </button>
                    </div>
                    {v.cos.map((c, ix) => (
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
                          <div style={{ fontWeight: '700', fontSize: '13.5px' }}>{c.w}</div>
                          <div style={{ fontSize: '12px', color: '#B9A6AA' }}>{c.d}</div>
                        </div>
                        <span style={css(c.sp)}>{c.st}</span>
                      </div>
                    ))}
                  </section>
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
                  HOLIDAYS 2027 · HYDERABAD PLANT
                </div>
                <h2 style={{ fontSize: '19px', fontWeight: '900', margin: '0', color: '#FFFFFF', marginTop: '6px' }}>
                  Company holidays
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
                  Ten fixed holidays for everyone, plus two optional holidays you choose yourself. Pick your optional
                  holidays before 31 December so the shift plan can cover you.
                </p>
                <div
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '16px',
                    padding: '16px 18px',
                    minWidth: '0',
                    marginTop: '14px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '12px',
                    flexWrap: 'wrap',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '0.14em', color: '#F2B8C1' }}>
                      NEXT HOLIDAY
                    </div>
                    <div style={{ fontSize: '20px', fontWeight: '900', marginTop: '4px' }}>{v.nextHol}</div>
                  </div>
                  <div style={{ fontSize: '13px', color: '#B9A6AA' }}>{v.nextIn}</div>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: '10px',
                    marginTop: '14px',
                  }}
                >
                  {v.hols.map((h, ix) => (
                    <div
                      key={ix}
                      style={{
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '16px',
                        minWidth: '0',
                        padding: '12px 14px',
                      }}
                    >
                      <div style={{ fontWeight: '800', fontSize: '14px' }}>{h.n}</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>{h.d}</div>
                    </div>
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
                  Optional holidays · {v.optCount} of 2 chosen
                </label>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {v.opts.map((x, ix) => (
                    <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                      {x.label}
                    </button>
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
