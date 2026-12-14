import { Component } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import { media } from '../../assets/media.js';
import { css } from '../../lib/css.js';
import { hiringFlow } from '../../lib/hiringFlow.js';
import { Rail, Sidebar, TopBar } from '../../components/shell/HR.jsx';

export default class HROffersDesktop extends Component {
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
      f: {
        id: '',
        cand: 'Nisha P.',
        job: 'JB-1024',
        role: 'Quality engineer',
        dept: 'Quality & Testing',
        mgr: 'Meera J.',
        grade: 'E2',
        type: 'Full-time',
        loc: 'Chennai plant',
        mode: 'On-site',
        shift: 'General · 08:30–17:30',
        join: '2027-01-11',
        prob: '6',
        notice: '30',
        valid: '2026-12-15',
        basic: '272000',
        hra: '136000',
        special: '163200',
        pf: '32640',
        grat: '13090',
        bonus: '40000',
        joinb: '0',
        food: true,
        cab: true,
        health: true,
        reloc: false,
        terms: '',
        st: 'Draft',
      },
      list: [
        {
          id: 'OFF-2026-0412',
          cand: 'Rahul Kumar',
          job: 'JB-1024',
          role: 'Quality engineer',
          dept: 'Quality & Testing',
          mgr: 'Meera J.',
          grade: 'E2',
          type: 'Full-time',
          loc: 'Chennai plant',
          mode: 'On-site',
          shift: 'General · 08:30–17:30',
          join: '2027-01-04',
          prob: '6',
          notice: '30',
          valid: '2026-12-03',
          basic: '288000',
          hra: '144000',
          special: '172800',
          pf: '34560',
          grat: '13860',
          bonus: '50000',
          joinb: '0',
          food: true,
          cab: true,
          health: true,
          reloc: true,
          terms: 'Relocation support of ₹40,000 paid with the first salary.',
          st: 'Accepted',
        },
        {
          id: 'OFF-2026-0398',
          cand: 'Leena F.',
          job: 'JB-1025',
          role: 'CAD designer',
          dept: 'Engineering & Design',
          mgr: 'Dr. S. Menon',
          grade: 'E1',
          type: 'Full-time',
          loc: 'Hyderabad office',
          mode: 'Hybrid',
          shift: 'General · 09:00–18:00',
          join: '2026-12-15',
          prob: '6',
          notice: '30',
          valid: '2026-11-27',
          basic: '240000',
          hra: '120000',
          special: '170000',
          pf: '28800',
          grat: '11550',
          bonus: '30000',
          joinb: '0',
          food: true,
          cab: false,
          health: true,
          reloc: false,
          terms: '',
          st: 'Accepted',
        },
        {
          id: 'OFF-2026-0418',
          cand: 'Jonas M.',
          job: 'JB-1027',
          role: 'Electrical design engineer',
          dept: 'Engineering & Design',
          mgr: 'Dr. S. Menon',
          grade: 'E3',
          type: 'Full-time',
          loc: 'Hyderabad office',
          mode: 'Hybrid',
          shift: 'General · 09:00–18:00',
          join: '2027-02-01',
          prob: '6',
          notice: '60',
          valid: '2026-12-13',
          basic: '440000',
          hra: '220000',
          special: '262000',
          pf: '52800',
          grat: '21160',
          bonus: '100000',
          joinb: '50000',
          food: true,
          cab: false,
          health: true,
          reloc: true,
          terms: 'Visa and relocation from Germany handled by HR.',
          st: 'Sent',
        },
        {
          id: 'OFF-2026-0421',
          cand: 'Aditi S.',
          job: 'INT-2027-03',
          role: 'Quality intern',
          dept: 'Quality & Testing',
          mgr: 'Meera J.',
          grade: 'Intern',
          type: 'Unpaid intern',
          loc: 'Hyderabad plant',
          mode: 'On-site',
          shift: 'General · 09:00–17:30',
          join: '2027-01-04',
          prob: '3',
          notice: '7',
          valid: '2026-12-18',
          basic: '0',
          hra: '0',
          special: '0',
          pf: '0',
          grat: '0',
          bonus: '0',
          joinb: '0',
          food: true,
          cab: true,
          health: true,
          reloc: false,
          terms: 'College internship for credit · certificate on completion.',
          st: 'Sent',
        },
      ],
      editing: -1,
      msg: '',
      err: '',
      why: '',
      wd: -1,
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

    const f = s.f;
    const n = (k) => Number(String(f[k] || '').replace(/[^0-9.]/g, '')) || 0;
    const inr = (v) => '₹' + Math.round(v).toLocaleString('en-IN');
    const unpaid = f.type === 'Unpaid intern',
      intern = f.type.indexOf('intern') >= 0;
    const fixed = unpaid ? 0 : n('basic') + n('hra') + n('special');
    const ctc = unpaid ? 0 : fixed + n('pf') + n('grat') + n('bonus');
    const fmtDate = (d) => {
      if (!d) return '…';
      const p = d.split('-');
      const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      return p.length === 3 ? Number(p[2]) + ' ' + M[Number(p[1]) - 1] + ' ' + p[0] : d;
    };
    const set = (k) => (e) => this.setState({ f: Object.assign({}, f, { [k]: val(e) }), err: '', msg: '' });
    const tog = (k) => () => this.setState({ f: Object.assign({}, f, { [k]: !f[k] }), msg: '' });
    const opt = (k, opts) =>
      opts.map((x) => ({
        label: x,
        pick: () => this.setState({ f: Object.assign({}, f, { [k]: x }), msg: '' }),
        style: chip(f[k] === x),
      }));
    const save = (st) => {
      if (!f.cand.trim() || !f.role.trim() || !f.join || (!unpaid && !fixed))
        return this.setState({
          err: unpaid
            ? 'Fill candidate, role and joining date before saving.'
            : 'Fill candidate, role, joining date and salary before saving.',
        });
      const id = f.id || 'OFF-2026-04' + (20 + s.list.length);
      const rec = Object.assign({}, f, { id, st });
      const list = s.editing >= 0 ? s.list.map((o, i) => (i === s.editing ? rec : o)) : [rec].concat(s.list);
      this.setState({
        list,
        f: rec,
        editing: s.editing >= 0 ? s.editing : 0,
        err: '',
        msg:
          st === 'Draft'
            ? 'Draft saved · ' + id
            : s.editing >= 0 && f.st !== 'Draft'
              ? 'Revised offer sent to ' + f.cand + ' · the candidate must accept again.'
              : 'Offer ' + id + ' sent to ' + f.cand + ' · now on their Offer &amp; Joining Agreements page.',
      });
    };
    const benefits = [
      ['food', 'Food coupons · ₹2,200 / month'],
      ['cab', 'Shift cab to the plant'],
      ['health', 'Health insurance · family'],
      ['reloc', 'Relocation support'],
    ];
    return {
      cand: f.cand,
      job: f.job,
      role: f.role,
      dept: f.dept,
      mgr: f.mgr,
      grade: f.grade,
      loc: f.loc,
      shift: f.shift,
      join: f.join,
      prob: f.prob,
      notice: f.notice,
      valid: f.valid,
      basic: f.basic,
      hra: f.hra,
      special: f.special,
      pf: f.pf,
      grat: f.grat,
      bonus: f.bonus,
      joinb: f.joinb,
      terms: f.terms,
      onCand: set('cand'),
      onJob: set('job'),
      onRole: set('role'),
      onDept: set('dept'),
      onMgr: set('mgr'),
      onGrade: set('grade'),
      onLoc: set('loc'),
      onShift: set('shift'),
      onJoin: set('join'),
      onProb: set('prob'),
      onNotice: set('notice'),
      onValid: set('valid'),
      onBasic: set('basic'),
      onHra: set('hra'),
      onSpecial: set('special'),
      onPf: set('pf'),
      onGrat: set('grat'),
      onBonus: set('bonus'),
      onJoinb: set('joinb'),
      onTerms: set('terms'),
      types: opt('type', ['Full-time', 'Contract', 'Apprenticeship', 'Paid intern', 'Unpaid intern']),
      paid: !unpaid,
      unpaid,
      probL: intern ? 'Internship length (months)' : 'Probation (months)',
      pvTitle: intern ? 'Offer of internship' : 'Offer of employment',
      modes: opt('mode', ['On-site', 'Hybrid', 'Remote']),
      bens: benefits.map((b) => ({ label: (f[b[0]] ? '✓ ' : '') + b[1], pick: tog(b[0]), style: chip(!!f[b[0]]) })),
      fixedT: inr(fixed),
      ctcT: inr(ctc),
      monthT: inr(fixed / 12),
      joinbT: n('joinb') ? inr(n('joinb')) + ' one-time joining bonus (not part of CTC)' : 'No joining bonus',
      modeTitle: s.editing >= 0 ? 'Editing ' + (f.id || 'offer') + ' · ' + f.st : 'New offer',
      isEdit: s.editing >= 0,
      newOffer: () =>
        this.setState({
          f: {
            id: '',
            cand: 'Nisha P.',
            job: 'JB-1024',
            role: 'Quality engineer',
            dept: 'Quality & Testing',
            mgr: 'Meera J.',
            grade: 'E2',
            type: 'Full-time',
            loc: 'Chennai plant',
            mode: 'On-site',
            shift: 'General · 08:30–17:30',
            join: '2027-01-11',
            prob: '6',
            notice: '30',
            valid: '2026-12-15',
            basic: '272000',
            hra: '136000',
            special: '163200',
            pf: '32640',
            grat: '13090',
            bonus: '40000',
            joinb: '0',
            food: true,
            cab: true,
            health: true,
            reloc: false,
            terms: '',
            st: 'Draft',
          },
          editing: -1,
          err: '',
          msg: '',
        }),
      saveDraft: () => save('Draft'),
      send: () => save('Sent'),
      err: s.err,
      errOn: !!s.err,
      msg: s.msg,
      msgOn: !!s.msg,
      pvTo: f.cand || '…',
      pvRef: (f.id || 'OFF-2026-DRAFT') + ' · valid until ' + fmtDate(f.valid),
      pv1:
        'We are pleased to offer you the position of ' +
        (f.role || '…') +
        ' (grade ' +
        (f.grade || '…') +
        ') in our ' +
        (f.dept || '…') +
        ' department, reporting to ' +
        (f.mgr || '…') +
        '.',
      pv2:
        'This is a ' +
        f.type.toLowerCase() +
        ' role based at our ' +
        (f.loc || '…') +
        ' (' +
        f.mode.toLowerCase() +
        ', ' +
        (f.shift || '…') +
        '). Your joining date is ' +
        fmtDate(f.join) +
        '.',
      pv3: intern
        ? 'Your internship runs for ' +
          (f.prob || '…') +
          ' months from your joining date. Either side may end it with ' +
          (f.notice || '…') +
          ' days’ notice. On completion you receive an internship certificate and a letter of experience.'
        : 'You will be on probation for ' +
          (f.prob || '…') +
          ' months. After confirmation the notice period is ' +
          (f.notice || '…') +
          ' days.',
      pvUnpaid:
        'This is an unpaid internship undertaken for learning and work experience. No salary, stipend or allowance is paid, you are not on the company payroll, and no PF, tax or salary deductions apply. Your attendance is recorded every day and you must complete the work and reviews set by your manager; at least 85% attendance and all mandatory work are needed for your certificate.',
      rows: [
        ['Basic salary', n('basic')],
        ['House rent allowance', n('hra')],
        ['Special allowance', n('special')],
        ['Employer PF', n('pf')],
        ['Gratuity', n('grat')],
        ['Performance bonus (variable)', n('bonus')],
      ].map((r) => ({ k: r[0], v: inr(r[1]) })),
      pvBen:
        benefits
          .filter((b) => f[b[0]])
          .map((b) => b[1])
          .join(' · ') || 'Standard statutory benefits',
      pvTerms: f.terms,
      hasTerms: !!(f.terms || '').trim(),
      pvJb: n('joinb') ? 'In addition, you will receive a one-time joining bonus of ' + inr(n('joinb')) + '.' : '',
      hasJb: n('joinb') > 0,
      offers: s.list.map((o, i) => {
        const oc = ['basic', 'hra', 'special', 'pf', 'grat', 'bonus'].reduce((a, k) => a + (Number(o[k]) || 0), 0);
        return {
          id: o.id,
          n: o.cand,
          role: o.role + ' · ' + o.grade,
          ctc: o.type === 'Unpaid intern' ? 'Unpaid · benefits only' : inr(oc),
          join: fmtDate(o.join),
          st: o.st,
          sp: pill(o.st === 'Withdrawn' ? 'Cancelled' : o.st),
          acts:
            o.st === 'Withdrawn' || o.st === 'Declined'
              ? []
              : [
                  {
                    label: o.st === 'Draft' ? 'Edit' : 'Revise',
                    style:
                      'height: 34px; padding: 0 12px; border: 1px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.065); color: #F5ECEE; border-radius: 8px; font: 700 12.5px Lato, sans-serif; cursor: pointer; white-space: nowrap',
                    go: () => this.setState({ f: Object.assign({}, o), editing: i, msg: '', err: '' }),
                  },
                  {
                    label: 'Withdraw',
                    style:
                      'height: 34px; padding: 0 12px; border: 1px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.065); color: #F5ECEE; border-radius: 8px; font: 700 12.5px Lato, sans-serif; cursor: pointer; white-space: nowrap',
                    go: () => this.setState({ wd: i, why: '' }),
                  },
                ],
        };
      }),
      count: s.list.length + ' offers',
      wdOn: s.wd >= 0,
      wdName: s.wd >= 0 ? s.list[s.wd].cand + ' · ' + s.list[s.wd].id : '',
      why: s.why,
      onWhy: (e) => this.setState({ why: val(e) }),
      wdGo: () =>
        s.why.trim() &&
        this.setState({
          list: s.list.map((o, i) => (i === s.wd ? Object.assign({}, o, { st: 'Withdrawn' }) : o)),
          wd: -1,
          msg: 'Offer withdrawn · the candidate has been told.',
        }),
      wdCancel: () => this.setState({ wd: -1 }),
    };
  }
  renderVals() {
    const v = hiringFlow.hook(this, this.__rv ? this.__rv() : {}, 'HrOffers', false);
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
        <TopBar active="Offers" />
        <div style={{ flex: '1', display: 'flex', flexWrap: 'wrap', padding: '0 8px 8px 0', minHeight: '0' }}>
          <Rail active="Offers" v={v} />
          <Sidebar active="Offers" v={v} showPresence={false} />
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
                <span style={{ fontSize: '22px', fontWeight: '900' }}>Offer Letters</span>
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
                to="/hr/document-verification"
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
                    Offer Letters
                  </h1>
                  <div style={{ fontSize: '13px', color: '#B9A6AA', marginTop: '4px' }}>
                    Create, edit and revise offers · role, dates, full salary breakdown, benefits and terms go straight
                    to the candidate portal
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <Link
                    to="/hr/reviews"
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
                    {'Evaluation & reviews'}
                  </Link>
                  <Link
                    to="/hr/document-verification"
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
                    Document verification
                  </Link>
                </div>
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'minmax(0, 1.15fr) minmax(0, 1fr)',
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>{v.modeTitle}</h2>
                  </div>
                  <div
                    style={{
                      fontSize: '11.5px',
                      fontWeight: '700',
                      letterSpacing: '0.08em',
                      color: '#B9A6AA',
                      textTransform: 'uppercase',
                      margin: '16px 0 8px',
                      marginTop: '0',
                    }}
                  >
                    {'Candidate & role'}
                  </div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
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
                      Candidate
                      <input
                        type="text"
                        placeholder=""
                        value={v.cand ?? ''}
                        onInput={v.onCand}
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
                      Job ID
                      <input
                        type="text"
                        placeholder=""
                        value={v.job ?? ''}
                        onInput={v.onJob}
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
                      Role / designation
                      <input
                        type="text"
                        placeholder=""
                        value={v.role ?? ''}
                        onInput={v.onRole}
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
                      Department
                      <input
                        type="text"
                        placeholder=""
                        value={v.dept ?? ''}
                        onInput={v.onDept}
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
                      Reporting manager
                      <input
                        type="text"
                        placeholder=""
                        value={v.mgr ?? ''}
                        onInput={v.onMgr}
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
                      Grade / band
                      <input
                        type="text"
                        placeholder=""
                        value={v.grade ?? ''}
                        onInput={v.onGrade}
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
                  <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginTop: '12px' }}>
                    <div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginBottom: '6px' }}>Employment type</div>
                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                        {v.types.map((x, ix) => (
                          <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                            {x.label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginBottom: '6px' }}>Work mode</div>
                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                        {v.modes.map((x, ix) => (
                          <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                            {x.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      fontSize: '11.5px',
                      fontWeight: '700',
                      letterSpacing: '0.08em',
                      color: '#B9A6AA',
                      textTransform: 'uppercase',
                      margin: '16px 0 8px',
                    }}
                  >
                    {'Location & dates'}
                  </div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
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
                      Work location
                      <input
                        type="text"
                        placeholder=""
                        value={v.loc ?? ''}
                        onInput={v.onLoc}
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
                      Shift / hours
                      <input
                        type="text"
                        placeholder=""
                        value={v.shift ?? ''}
                        onInput={v.onShift}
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
                      Joining date
                      <input
                        type="date"
                        placeholder=""
                        value={v.join ?? ''}
                        onInput={v.onJoin}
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
                      Offer valid until
                      <input
                        type="date"
                        placeholder=""
                        value={v.valid ?? ''}
                        onInput={v.onValid}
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
                      <span>{v.probL}</span>
                      <input
                        type="number"
                        placeholder=""
                        value={v.prob ?? ''}
                        onInput={v.onProb}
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
                      Notice period (days)
                      <input
                        type="number"
                        placeholder=""
                        value={v.notice ?? ''}
                        onInput={v.onNotice}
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
                  {v.paid ? (
                    <>
                      <div
                        style={{
                          fontSize: '11.5px',
                          fontWeight: '700',
                          letterSpacing: '0.08em',
                          color: '#B9A6AA',
                          textTransform: 'uppercase',
                          margin: '16px 0 8px',
                        }}
                      >
                        Compensation (₹ per year)
                      </div>
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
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
                          Basic salary
                          <input
                            type="text"
                            placeholder=""
                            value={v.basic ?? ''}
                            onInput={v.onBasic}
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
                          House rent allowance
                          <input
                            type="text"
                            placeholder=""
                            value={v.hra ?? ''}
                            onInput={v.onHra}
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
                          Special allowance
                          <input
                            type="text"
                            placeholder=""
                            value={v.special ?? ''}
                            onInput={v.onSpecial}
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
                          Employer PF
                          <input
                            type="text"
                            placeholder=""
                            value={v.pf ?? ''}
                            onInput={v.onPf}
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
                          Gratuity
                          <input
                            type="text"
                            placeholder=""
                            value={v.grat ?? ''}
                            onInput={v.onGrat}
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
                          Performance bonus (variable)
                          <input
                            type="text"
                            placeholder=""
                            value={v.bonus ?? ''}
                            onInput={v.onBonus}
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
                          Joining bonus (one-time)
                          <input
                            type="text"
                            placeholder=""
                            value={v.joinb ?? ''}
                            onInput={v.onJoinb}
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
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                          gap: '10px',
                          marginTop: '12px',
                        }}
                      >
                        <div
                          style={{
                            border: '1px solid rgba(255,255,255,0.12)',
                            borderRadius: '10px',
                            padding: '10px 12px',
                          }}
                        >
                          <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Total CTC</div>
                          <div style={{ fontSize: '19px', fontWeight: '900', marginTop: '2px' }}>{v.ctcT}</div>
                        </div>
                        <div
                          style={{
                            border: '1px solid rgba(255,255,255,0.12)',
                            borderRadius: '10px',
                            padding: '10px 12px',
                          }}
                        >
                          <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Fixed pay</div>
                          <div style={{ fontSize: '19px', fontWeight: '900', marginTop: '2px' }}>{v.fixedT}</div>
                        </div>
                        <div
                          style={{
                            border: '1px solid rgba(255,255,255,0.12)',
                            borderRadius: '10px',
                            padding: '10px 12px',
                          }}
                        >
                          <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Monthly gross</div>
                          <div style={{ fontSize: '19px', fontWeight: '900', marginTop: '2px' }}>{v.monthT}</div>
                        </div>
                      </div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '6px' }}>{v.joinbT}</div>
                    </>
                  ) : null}
                  {v.unpaid ? (
                    <>
                      <div
                        style={{
                          fontSize: '11.5px',
                          fontWeight: '700',
                          letterSpacing: '0.08em',
                          color: '#B9A6AA',
                          textTransform: 'uppercase',
                          margin: '16px 0 8px',
                        }}
                      >
                        Compensation
                      </div>
                      <div
                        style={{
                          border: '1px solid rgba(255,255,255,0.12)',
                          background: 'rgba(255,255,255,0.065)',
                          borderRadius: '18px',
                          padding: '14px 16px',
                          fontSize: '13.5px',
                          lineHeight: '1.65',
                          color: '#E9DCDE',
                        }}
                      >
                        <div style={{ fontWeight: '900', color: '#F2B8C1', fontSize: '15px', marginBottom: '4px' }}>
                          Unpaid internship · no stipend
                        </div>
                        No salary is calculated and the intern is not added to payroll, so there are no PF, tax or
                        attendance deductions. Choose the benefits they receive below. Their attendance is still tracked
                        daily and their manager assigns mandatory work, both needed for the internship certificate.
                      </div>
                    </>
                  ) : null}
                  <div
                    style={{
                      fontSize: '11.5px',
                      fontWeight: '700',
                      letterSpacing: '0.08em',
                      color: '#B9A6AA',
                      textTransform: 'uppercase',
                      margin: '16px 0 8px',
                    }}
                  >
                    Benefits
                  </div>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {v.bens.map((x, ix) => (
                      <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                        {x.label}
                      </button>
                    ))}
                  </div>
                  <div
                    style={{
                      fontSize: '11.5px',
                      fontWeight: '700',
                      letterSpacing: '0.08em',
                      color: '#B9A6AA',
                      textTransform: 'uppercase',
                      margin: '16px 0 8px',
                    }}
                  >
                    Additional terms
                  </div>
                  <textarea
                    value={v.terms ?? ''}
                    rows={3}
                    placeholder="For example: relocation support, laptop, visa help"
                    onInput={v.onTerms}
                    style={{
                      border: '1.5px solid rgba(255,255,255,0.12)',
                      borderRadius: '8px',
                      padding: '10px',
                      font: '14px Lato, sans-serif',
                      background: 'rgba(255,255,255,0.065)',
                      color: '#F5ECEE',
                      width: '100%',
                      boxSizing: 'border-box',
                    }}
                  />
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '14px' }}>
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
                    {v.msgOn ? (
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
                        {v.msg}
                      </div>
                    ) : null}
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        onClick={v.saveDraft}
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
                        Save draft
                      </button>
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
                        Send to Careers portal
                      </button>
                      {v.isEdit ? (
                        <button
                          type="button"
                          onClick={v.newOffer}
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
                          Start a new offer
                        </button>
                      ) : null}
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>
                      Live preview · on company letterhead
                    </h2>
                  </div>
                  <div
                    style={{
                      border: '1px solid #E6DDDF',
                      boxShadow: '0 2px 10px rgba(60,20,30,0.08)',
                      background: 'rgba(255,255,255,0.065)',
                      overflow: 'hidden',
                    }}
                  >
                    <img
                      src={media.letterheadHeader}
                      alt="Zebrold IHL letterhead"
                      style={{ width: '100%', display: 'block' }}
                    />
                    <div
                      style={{
                        padding: '6px 28px 18px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '10px',
                        fontSize: '13.5px',
                        lineHeight: '1.6',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          fontSize: '12.5px',
                          color: '#B9A6AA',
                        }}
                      >
                        <span>{v.pvRef}</span>
                        <span>{'PRIVATE & CONFIDENTIAL'}</span>
                      </div>
                      <div style={{ fontSize: '16px', fontWeight: '900' }}>{v.pvTitle}</div>
                      <div>Dear {v.pvTo},</div>
                      <div>{v.pv1}</div>
                      <div>{v.pv2}</div>
                      <div>{v.pv3}</div>
                      {v.paid ? (
                        <>
                          <div
                            style={{
                              fontSize: '11.5px',
                              fontWeight: '700',
                              letterSpacing: '0.08em',
                              color: '#B9A6AA',
                              marginTop: '4px',
                            }}
                          >
                            ANNUAL COMPENSATION
                          </div>
                          <div>
                            {v.rows.map((r, ix) => (
                              <div
                                key={ix}
                                style={{
                                  display: 'flex',
                                  justifyContent: 'space-between',
                                  padding: '5px 0',
                                  borderBottom: '1px solid #F3EDEE',
                                  fontSize: '13px',
                                }}
                              >
                                <span>{r.k}</span>
                                <strong>{r.v}</strong>
                              </div>
                            ))}
                            <div
                              style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                padding: '7px 0',
                                fontSize: '14px',
                                fontWeight: '900',
                                color: '#F2B8C1',
                              }}
                            >
                              <span>Total cost to company</span>
                              <span>{v.ctcT}</span>
                            </div>
                          </div>
                        </>
                      ) : null}
                      {v.unpaid ? (
                        <div style={{ borderLeft: '3px solid #C9475A', paddingLeft: '12px' }}>
                          <div
                            style={{ fontSize: '11.5px', fontWeight: '700', letterSpacing: '0.08em', color: '#B9A6AA' }}
                          >
                            STIPEND
                          </div>
                          <div style={{ fontWeight: '900' }}>Unpaid internship · no stipend or salary</div>
                          <div>{v.pvUnpaid}</div>
                        </div>
                      ) : null}
                      {v.hasJb ? <div>{v.pvJb}</div> : null}
                      <div>
                        <strong>Benefits:</strong> {v.pvBen}
                      </div>
                      {v.hasTerms ? (
                        <div>
                          <strong>Additional terms:</strong> {v.pvTerms}
                        </div>
                      ) : null}
                      <div>
                        Please accept or decline this offer in your Careers portal. After you accept, upload your
                        joining documents there.
                      </div>
                      <div style={{ marginTop: '6px' }}>
                        Yours sincerely,
                        <br />
                        for <strong>Zebrold International Holdings Limited</strong>
                        <br />
                        <span
                          style={{
                            fontFamily: "'Brush Script MT', 'Segoe Script', cursive",
                            fontSize: '24px',
                            color: '#AFC3FF',
                          }}
                        >
                          Lakshmi Venkataraman
                        </span>
                        <br />
                        Lakshmi Venkataraman
                        <br />
                        <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Director – Human Resources</span>
                      </div>
                    </div>
                    <img
                      src={media.letterheadFooter}
                      alt="Zebrold International Holdings Limited · registered office and contact details"
                      style={{ width: '100%', display: 'block' }}
                    />
                  </div>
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
                  <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Offers issued · {v.count}</h2>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <div style={{ minWidth: '640px' }}>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '0.9fr 1fr 1.4fr 0.8fr 0.8fr 0.8fr auto',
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
                      <span>Offer</span>
                      <span>Candidate</span>
                      <span>Role · grade</span>
                      <span>CTC</span>
                      <span>Joining</span>
                      <span>Status</span>
                      <span />
                    </div>
                    {v.offers.map((r, ix) => (
                      <div
                        key={ix}
                        style={{
                          display: 'grid',
                          gridTemplateColumns: '0.9fr 1fr 1.4fr 0.8fr 0.8fr 0.8fr auto',
                          gap: '12px',
                          padding: '11px 4px',
                          borderBottom: '1px solid rgba(255,255,255,0.12)',
                          alignItems: 'center',
                          fontSize: '13px',
                        }}
                      >
                        <span style={{ minWidth: '0', overflowWrap: 'anywhere', fontWeight: '700' }}>{r.id}</span>
                        <span style={{ minWidth: '0', overflowWrap: 'anywhere', fontWeight: '700' }}>{r.n}</span>
                        <span style={{ minWidth: '0', overflowWrap: 'anywhere' }}>{r.role}</span>
                        <span style={{ minWidth: '0', overflowWrap: 'anywhere' }}>{r.ctc}</span>
                        <span style={{ minWidth: '0', overflowWrap: 'anywhere' }}>{r.join}</span>
                        <span>
                          <span style={css(r.sp)}>{r.st}</span>
                        </span>
                        <span style={{ display: 'flex', gap: '6px', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
                          {r.acts.map((a, jx) => (
                            <button key={jx} type="button" onClick={a.go} style={css(a.style)}>
                              {a.label}
                            </button>
                          ))}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                {v.wdOn ? (
                  <div
                    style={{
                      padding: '10px 12px',
                      borderRadius: '8px',
                      background: 'rgba(242,193,78,0.14)',
                      color: '#F2C14E',
                      fontSize: '13px',
                      fontWeight: '700',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                      marginTop: '12px',
                    }}
                  >
                    <span>Withdraw offer · {v.wdName}</span>
                    <textarea
                      value={v.why ?? ''}
                      rows={2}
                      placeholder="Reason (shown to the candidate)"
                      onInput={v.onWhy}
                      style={{
                        border: '1.5px solid rgba(255,255,255,0.12)',
                        borderRadius: '8px',
                        padding: '10px',
                        font: '14px Lato, sans-serif',
                        background: 'rgba(255,255,255,0.065)',
                        color: '#F5ECEE',
                      }}
                    />
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        type="button"
                        onClick={v.wdGo}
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
                        Withdraw offer
                      </button>
                      <button
                        type="button"
                        onClick={v.wdCancel}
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
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : null}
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
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Credentials issued</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>Leena F. → ZB-00152</div>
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
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Offer sent</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>Jonas M. · 6 Dec</div>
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
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Job published</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                        JB-1029 Assembly technician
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
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Cab request approved</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                        Night shift · Divya K.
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
                      to="/hr/dashboard"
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
                      HR Dashboard
                    </Link>
                    <Link
                      to="/hr/jobs"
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
                      Job Openings
                    </Link>
                    <Link
                      to="/hr/create-job"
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
                        <Icon name="plus" size={14} />
                      </span>
                      {'Create Job & Test'}
                    </Link>
                    <Link
                      to="/hr/candidates"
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
                      Candidate Pipeline
                    </Link>
                    <Link
                      to="/hr/reviews"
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
                      {'Evaluation & Reviews'}
                    </Link>
                    <Link
                      to="/hr/document-verification"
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
                        <Icon name="shield" size={14} />
                      </span>
                      Document Verification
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
                      <div style={{ fontWeight: '700', fontSize: '14px' }}>HR Director</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Escalations · same day</div>
                    </div>
                  </div>
                  <div style={{ fontSize: '13px', color: '#D9C8CB', lineHeight: '1.55' }}>
                    Ask a question about offer letters and get an answer in the portal chat. Most questions are answered
                    the same day.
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
                      to="/hr/dashboard"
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
