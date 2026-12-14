import { Component } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import { css } from '../../lib/css.js';
import { hiringFlow } from '../../lib/hiringFlow.js';
import { Rail, Sidebar, TopBar } from '../../components/shell/Careers.jsx';

export default class CareersApplyDesktop extends Component {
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
      step: 2,
      email: '',
      pw: '',
      pw2: '',
      job: 'Quality engineer · JB-1024',
      name: 'Rahul Kumar',
      dob: '1999-06-14',
      gen: 'Male',
      phone: '+91 98xxx 21088',
      alt: '',
      addr: 'Flat 302, Sai Residency, Kukatpally',
      city: 'Hyderabad',
      state: 'Telangana',
      pin: '500072',
      langs: 'English, Telugu, Hindi',
      li: '',
      edu: [
        [
          '10th · SSC',
          'Board of Secondary Education, Telangana',
          'Sri Chaitanya High School, Hyderabad',
          '2015',
          '9.2 CGPA',
          'SSC_Marksheet.pdf',
        ],
        [
          '12th · Intermediate (MPC)',
          'Telangana Board of Intermediate Education',
          'Narayana Junior College, Hyderabad',
          '2017',
          '94.1%',
          '',
        ],
        ['Graduation · B.Tech Mechanical', 'JNTU Hyderabad', 'CBIT, Hyderabad', '2021', '8.1 CGPA', ''],
        ['Post-graduation (optional)', '', '', '', '', ''],
      ],
      ek: 'Experienced',
      exp: [
        [
          'Precision Rail Components Pvt. Ltd.',
          'Quality Inspector',
          '2023-03',
          '',
          true,
          '4.8 LPA',
          'Incoming and in-process inspection of bogie parts; CMM reports; supplier NCRs.',
          '',
        ],
        [
          'Sri Venkateswara Engineering Works',
          'Graduate Engineer Trainee',
          '2021-08',
          '2023-02',
          false,
          '3.2 LPA',
          'Machining quality checks and first-article inspection.',
          'Better role in rail quality',
        ],
      ],
      np: '30 days',
      ctc: '4.8',
      ectc: '7.0',
      docs: { 0: 'Rahul_Kumar_Resume.pdf', 1: 'photo.jpg' },
      d1: false,
      d2: false,
      err: '',
      ok: false,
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

    const on = (k) => (e) => this.setState({ [k]: val(e), err: '' });
    const D = [
      ['Resume / CV', true, 'PDF or Word', 'all'],
      ['Passport-size photo', true, 'JPG or PNG, white background', 'all'],
      ['Aadhaar card', true, 'Both sides, masked number allowed', 'all'],
      ['PAN card', true, 'Clear scan', 'all'],
      ['10th marks memo', true, 'SSC / CBSE / ICSE', 'all'],
      ['12th or Diploma marks memo', true, 'Intermediate or Diploma', 'all'],
      ['Degree certificate and all semester marks', true, 'Provisional is fine if final is not issued', 'all'],
      ['Experience and relieving letters', true, 'From every past employer', 'exp'],
      ['Last 3 months payslips', true, 'From your current or last employer', 'exp'],
      ['Other certificates', false, 'Courses, ITI, apprenticeship, awards', 'all'],
    ];
    const ST = ['Login', 'Personal', 'Education', 'Experience', 'Documents', 'Review'];
    const isExp = s.ek === 'Experienced';
    const docsNeeded = D.map((d, i) => [d, i]).filter(([d]) => d[1] && (d[3] === 'all' || isExp));
    const docsOk = docsNeeded.filter(([d, i]) => s.docs[i]).length;
    const eduOk = s.edu.slice(0, 3).every((r) => r[1] && r[2] && r[3] && r[4]);
    const expOk = !isExp || s.exp.every((r) => r[0] && r[1] && r[2]);
    const loginOk = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s.email) && s.pw.length >= 8 && s.pw === s.pw2;
    const persOk = !!(s.name.trim() && s.phone.trim() && s.dob && s.city.trim() && s.pin.trim());
    const done = [loginOk, persOk, eduOk, expOk, docsOk === docsNeeded.length, s.d1 && s.d2];
    const pct = Math.round((done.filter(Boolean).length / done.length) * 100);
    const setEdu = (i, k) => (e) =>
      this.setState({ edu: s.edu.map((r, j) => (j === i ? r.map((c, m) => (m === k ? val(e) : c)) : r)) });
    const setExp = (i, k) => (e) =>
      this.setState({
        exp: s.exp.map((r, j) => (j === i ? r.map((c, m) => (m === k ? (k === 4 ? !c : val(e)) : c)) : r)),
      });
    const file = (i) => (e) => {
      const f = e && e.target && e.target.files && e.target.files[0];
      this.setState({ docs: Object.assign({}, s.docs, { [i]: f ? f.name : 'document.pdf' }), err: '' });
    };
    const eduFile = (i) => (e) => {
      const f = e && e.target && e.target.files && e.target.files[0];
      this.setState({ edu: s.edu.map((r, j) => (j === i ? r.slice(0, 5).concat([f ? f.name : 'marksheet.pdf']) : r)) });
    };
    const submit = () => {
      const bad = done.findIndex((x) => !x);
      if (bad >= 0) return this.setState({ err: 'Finish “' + ST[bad] + '” first.', step: bad });
      this.setState({ ok: true, err: '' });
    };
    const field = (l, v, onf, ph, type) => ({ l, v, on: onf, ph: ph || '', type: type || 'text' });
    return {
      stepper: ST.map((x, i) => ({
        label: (done[i] ? '✓ ' : i + 1 + ' · ') + x,
        go: () => this.setState({ step: i }),
        style:
          'flex: 1 1 110px; height: 40px; border-radius: 10px; cursor: pointer; font: 700 13px Lato, sans-serif; border: 1.5px solid ' +
          (s.step === i
            ? '#7B2D36; background: #7B2D36; color: #FFFFFF'
            : done[i]
              ? '#CFE6D7; background: rgba(43,172,118,0.16); color: #5FD49B'
              : '#D9D9D9; background: rgba(255,255,255,0.065); color: #B9A6AA'),
      })),
      s0: s.step === 0,
      s1: s.step === 1,
      s2: s.step === 2,
      s3: s.step === 3,
      s4: s.step === 4,
      s5: s.step === 5,
      back: () => this.setState({ step: Math.max(0, s.step - 1) }),
      next: () => this.setState({ step: Math.min(5, s.step + 1) }),
      notFirst: s.step > 0,
      notLast: s.step < 5,
      email: s.email,
      pw: s.pw,
      pw2: s.pw2,
      onEmail: on('email'),
      onPw: on('pw'),
      onPw2: on('pw2'),
      pwHint:
        s.pw && s.pw.length < 8 ? 'At least 8 characters' : s.pw2 && s.pw !== s.pw2 ? 'Passwords do not match' : '',
      pwHintOn: !!(s.pw && s.pw.length < 8) || !!(s.pw2 && s.pw !== s.pw2),
      jobs: [
        'Quality engineer · JB-1024',
        'CAD designer · JB-1025',
        'Electrical design engineer · JB-1027',
        'Assembly technician · JB-1029',
      ].map((x) => ({ label: x, pick: () => this.setState({ job: x }), style: chip(s.job === x) })),
      pers: [
        field('Full name (as on Aadhaar)', s.name, on('name')),
        field('Date of birth', s.dob, on('dob'), '', 'date'),
        field('Mobile', s.phone, on('phone'), '+91'),
        field('Alternate mobile', s.alt, on('alt'), 'Optional'),
        field('Current address', s.addr, on('addr')),
        field('City', s.city, on('city')),
        field('State', s.state, on('state')),
        field('PIN code', s.pin, on('pin')),
        field('Languages you speak', s.langs, on('langs')),
        field('LinkedIn profile', s.li, on('li'), 'https://linkedin.com/in/…'),
      ],
      gens: ['Male', 'Female', 'Other', 'Prefer not to say'].map((x) => ({
        label: x,
        pick: () => this.setState({ gen: x }),
        style: chip(s.gen === x),
      })),
      edu: s.edu.map((r, i) => ({
        lvl: r[0],
        b: r[1],
        c: r[2],
        y: r[3],
        g: r[4],
        f: r[5] || 'No marks memo attached',
        hasF: !!r[5],
        opt: i === 3 || i > 3,
        onB: setEdu(i, 1),
        onC: setEdu(i, 2),
        onY: setEdu(i, 3),
        onG: setEdu(i, 4),
        onF: eduFile(i),
        x: () => this.setState({ edu: s.edu.filter((z, j) => j !== i) }),
        canX: i > 3,
      })),
      addEdu: () =>
        this.setState({ edu: s.edu.concat([['Other · certification / ITI / diploma', '', '', '', '', '']]) }),
      eks: ['Fresher', 'Experienced'].map((x) => ({
        label: x === 'Fresher' ? 'I am a fresher' : 'I have work experience',
        pick: () => this.setState({ ek: x }),
        style: chip(s.ek === x),
      })),
      isExp,
      isFresh: !isExp,
      exp: s.exp.map((r, i) => ({
        n: 'Job ' + (i + 1),
        co: r[0],
        de: r[1],
        fr: r[2],
        to: r[3],
        cur: r[4],
        notCur: !r[4],
        ctc: r[5],
        res: r[6],
        why: r[7],
        onCo: setExp(i, 0),
        onDe: setExp(i, 1),
        onFr: setExp(i, 2),
        onTo: setExp(i, 3),
        togCur: setExp(i, 4),
        onCtc: setExp(i, 5),
        onRes: setExp(i, 6),
        onWhy: setExp(i, 7),
        curStyle: chip(r[4]),
        curLabel: r[4] ? '✓ I work here now' : 'I work here now',
        x: () => this.setState({ exp: s.exp.filter((z, j) => j !== i) }),
      })),
      addExp: () => this.setState({ exp: s.exp.concat([['', '', '', '', false, '', '', '']]) }),
      nps: ['Immediate', '15 days', '30 days', '60 days', '90 days'].map((x) => ({
        label: x,
        pick: () => this.setState({ np: x }),
        style: chip(s.np === x),
      })),
      ctc: s.ctc,
      ectc: s.ectc,
      onCtc: on('ctc'),
      onEctc: on('ectc'),
      totExp: isExp ? s.exp.length + ' jobs listed' : 'Fresher',
      docs: docsNeeded.concat(D.map((d, i) => [d, i]).filter(([d]) => !d[1])).map(([d, i]) => ({
        n: d[0] + (d[1] ? ' *' : ''),
        h: d[2],
        f: s.docs[i] || '',
        has: !!s.docs[i],
        none: !s.docs[i],
        on: file(i),
        st: s.docs[i] ? 'Uploaded' : d[1] ? 'Required' : 'Optional',
        sp: pill(s.docs[i] ? 'Completed' : d[1] ? 'Pending' : 'Draft'),
      })),
      docTxt: docsOk + ' of ' + docsNeeded.length + ' required documents uploaded',
      sum: ST.slice(0, 5).map((x, i) => ({
        t: x,
        st: done[i] ? 'Complete' : 'Missing details',
        sp: pill(done[i] ? 'Completed' : 'Pending'),
        go: () => this.setState({ step: i }),
      })),
      d1Style: chip(s.d1),
      d2Style: chip(s.d2),
      d1: () => this.setState({ d1: !s.d1 }),
      d2: () => this.setState({ d2: !s.d2 }),
      d1L: (s.d1 ? '✓ ' : '') + 'The details and documents I have given are true and complete',
      d2L: (s.d2 ? '✓ ' : '') + 'I agree to background verification of my education and past jobs',
      submit,
      err: s.err,
      errOn: !!s.err,
      ok: s.ok,
      notOk: !s.ok,
      pct: pct + '% complete',
      pctBar: 'height: 8px; border-radius: 999px; background: #7B2D36; width: ' + pct + '%',
      job: s.job,
      okText:
        'Application APP-2026-0412 submitted for ' +
        s.job +
        '. Talent Acquisition will open your timed test within 1 working day; you will get an email and a portal notification.',
    };
  }
  renderVals() {
    const v = hiringFlow.hook(this, this.__rv ? this.__rv() : {}, 'CareersApply', false);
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
          <Rail active="Apply" />
          <Sidebar active="Apply" />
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
                  <Icon name="share" size={17} />
                </span>
                <span style={{ fontSize: '22px', fontWeight: '900' }}>Apply</span>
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
                    Apply
                  </h1>
                  <div style={{ fontSize: '13px', color: '#B9A6AA', marginTop: '4px' }}>
                    Create your login, add personal details, education from 10th, work experience and upload every
                    document
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <Link
                    to="/careers/jobs"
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
                    Open roles
                  </Link>
                  <Link
                    to="/careers/test-room"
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
                    Test room
                  </Link>
                </div>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Application form</h2>
                  </div>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '18px' }}>
                    {v.stepper.map((x, ix) => (
                      <button key={ix} type="button" onClick={x.go} style={css(x.style)}>
                        {x.label}
                      </button>
                    ))}
                  </div>
                  {v.s0 ? (
                    <>
                      <div
                        style={{
                          fontSize: '12px',
                          fontWeight: '700',
                          color: '#B9A6AA',
                          letterSpacing: '0.06em',
                          marginBottom: '8px',
                          textTransform: 'uppercase',
                        }}
                      >
                        Role you are applying for
                      </div>
                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                        {v.jobs.map((x, ix) => (
                          <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                            {x.label}
                          </button>
                        ))}
                      </div>
                      <div
                        style={{
                          fontSize: '12px',
                          fontWeight: '700',
                          color: '#B9A6AA',
                          letterSpacing: '0.06em',
                          marginBottom: '8px',
                          textTransform: 'uppercase',
                          marginTop: '18px',
                        }}
                      >
                        Create your candidate login
                      </div>
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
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
                          Email
                          <input
                            type="email"
                            value={v.email ?? ''}
                            onInput={v.onEmail}
                            placeholder="you@example.com"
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
                          Password
                          <input
                            type="password"
                            value={v.pw ?? ''}
                            onInput={v.onPw}
                            placeholder="At least 8 characters"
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
                          Confirm password
                          <input
                            type="password"
                            value={v.pw2 ?? ''}
                            onInput={v.onPw2}
                            placeholder=""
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
                      </div>{' '}
                      {v.pwHintOn ? (
                        <div style={{ fontSize: '12.5px', fontWeight: '700', color: '#F38B99', marginTop: '6px' }}>
                          {v.pwHint}
                        </div>
                      ) : null}
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '8px' }}>
                        Use this email and password to sign in later and follow your application.
                      </div>
                    </>
                  ) : null}
                  {v.s1 ? (
                    <>
                      <div
                        style={{
                          fontSize: '12px',
                          fontWeight: '700',
                          color: '#B9A6AA',
                          letterSpacing: '0.06em',
                          marginBottom: '8px',
                          textTransform: 'uppercase',
                        }}
                      >
                        Personal details
                      </div>
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                          gap: '12px',
                        }}
                      >
                        {v.pers.map((f, ix) => (
                          <label
                            key={ix}
                            style={{
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '6px',
                              fontSize: '13px',
                              fontWeight: '700',
                            }}
                          >
                            <span>{f.l}</span>
                            <input
                              type={f.type}
                              value={f.v ?? ''}
                              onInput={f.on}
                              placeholder={f.ph}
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
                        ))}
                      </div>
                      <div
                        style={{
                          fontSize: '12px',
                          fontWeight: '700',
                          color: '#B9A6AA',
                          letterSpacing: '0.06em',
                          marginBottom: '8px',
                          textTransform: 'uppercase',
                          marginTop: '16px',
                        }}
                      >
                        Gender
                      </div>
                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                        {v.gens.map((x, ix) => (
                          <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                            {x.label}
                          </button>
                        ))}
                      </div>
                    </>
                  ) : null}
                  {v.s2 ? (
                    <>
                      <div
                        style={{
                          fontSize: '12px',
                          fontWeight: '700',
                          color: '#B9A6AA',
                          letterSpacing: '0.06em',
                          marginBottom: '8px',
                          textTransform: 'uppercase',
                        }}
                      >
                        Education · start from 10th
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {v.edu.map((r, ix) => (
                          <div
                            key={ix}
                            style={{
                              background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                              border: '1px solid rgba(255,255,255,0.1)',
                              borderRadius: '18px',
                              boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
                              padding: '14px',
                            }}
                          >
                            <div
                              style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                gap: '8px',
                                marginBottom: '10px',
                              }}
                            >
                              <strong style={{ fontSize: '14px' }}>{r.lvl}</strong>
                              {r.opt ? <span style={{ fontSize: '11.5px', color: '#B9A6AA' }}>Optional</span> : null}
                              {r.canX ? (
                                <button
                                  type="button"
                                  onClick={r.x}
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
                                  Remove
                                </button>
                              ) : null}
                            </div>
                            <div
                              style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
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
                                Board / university
                                <input
                                  value={r.b ?? ''}
                                  onInput={r.onB}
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
                                School / college name
                                <input
                                  value={r.c ?? ''}
                                  onInput={r.onC}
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
                                Year of passing
                                <input
                                  value={r.y ?? ''}
                                  onInput={r.onY}
                                  placeholder="YYYY"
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
                                Percentage / CGPA
                                <input
                                  value={r.g ?? ''}
                                  onInput={r.onG}
                                  placeholder="e.g. 82% or 8.1 CGPA"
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
                            <label
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                                marginTop: '10px',
                                fontSize: '12.5px',
                                color: '#B9A6AA',
                              }}
                            >
                              📎<span style={{ flex: '1' }}>{r.f}</span>
                              <input type="file" onChange={r.onF} style={{ fontSize: '12px' }} />
                            </label>
                          </div>
                        ))}
                      </div>
                      <div style={{ marginTop: '10px' }}>
                        <button
                          type="button"
                          onClick={v.addEdu}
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
                          + Add another qualification
                        </button>
                      </div>
                    </>
                  ) : null}
                  {v.s3 ? (
                    <>
                      <div
                        style={{
                          fontSize: '12px',
                          fontWeight: '700',
                          color: '#B9A6AA',
                          letterSpacing: '0.06em',
                          marginBottom: '8px',
                          textTransform: 'uppercase',
                        }}
                      >
                        Work experience
                      </div>
                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                        {v.eks.map((x, ix) => (
                          <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                            {x.label}
                          </button>
                        ))}
                      </div>{' '}
                      {v.isFresh ? (
                        <div
                          style={{
                            padding: '10px 12px',
                            borderRadius: '8px',
                            background: 'rgba(43,172,118,0.16)',
                            color: '#5FD49B',
                            fontSize: '13px',
                            fontWeight: '700',
                            marginTop: '12px',
                          }}
                        >
                          No problem · freshers can apply for trainee and apprentice roles. Add internships or projects
                          under Education as “Other”.
                        </div>
                      ) : null}{' '}
                      {v.isExp ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '12px' }}>
                          {v.exp.map((r, ix) => (
                            <div
                              key={ix}
                              style={{
                                background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                                border: '1px solid rgba(255,255,255,0.1)',
                                borderRadius: '18px',
                                boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
                                padding: '14px',
                              }}
                            >
                              <div
                                style={{
                                  display: 'flex',
                                  justifyContent: 'space-between',
                                  gap: '8px',
                                  marginBottom: '10px',
                                }}
                              >
                                <strong style={{ fontSize: '14px' }}>{r.n}</strong>
                                <span style={{ display: 'flex', gap: '6px' }}>
                                  <button type="button" onClick={r.togCur} style={css(r.curStyle)}>
                                    {r.curLabel}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={r.x}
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
                                    Remove
                                  </button>
                                </span>
                              </div>
                              <div
                                style={{
                                  display: 'grid',
                                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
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
                                  Company
                                  <input
                                    value={r.co ?? ''}
                                    onInput={r.onCo}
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
                                  Designation
                                  <input
                                    value={r.de ?? ''}
                                    onInput={r.onDe}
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
                                  From
                                  <input
                                    type="month"
                                    value={r.fr ?? ''}
                                    onInput={r.onFr}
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
                                {r.notCur ? (
                                  <label
                                    style={{
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '6px',
                                      fontSize: '13px',
                                      fontWeight: '700',
                                    }}
                                  >
                                    To
                                    <input
                                      type="month"
                                      value={r.to ?? ''}
                                      onInput={r.onTo}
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
                                ) : null}
                                <label
                                  style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '6px',
                                    fontSize: '13px',
                                    fontWeight: '700',
                                  }}
                                >
                                  Annual CTC
                                  <input
                                    value={r.ctc ?? ''}
                                    onInput={r.onCtc}
                                    placeholder="e.g. 4.8 LPA"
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
                                {r.notCur ? (
                                  <label
                                    style={{
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '6px',
                                      fontSize: '13px',
                                      fontWeight: '700',
                                    }}
                                  >
                                    Reason for leaving
                                    <input
                                      value={r.why ?? ''}
                                      onInput={r.onWhy}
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
                                ) : null}
                              </div>
                              <label
                                style={{
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '6px',
                                  fontSize: '13px',
                                  fontWeight: '700',
                                  marginTop: '10px',
                                }}
                              >
                                What you did
                                <textarea
                                  value={r.res ?? ''}
                                  rows={2}
                                  onInput={r.onRes}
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
                            </div>
                          ))}
                          <div>
                            <button
                              type="button"
                              onClick={v.addExp}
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
                              + Add another job
                            </button>
                          </div>
                          <div
                            style={{
                              fontSize: '12px',
                              fontWeight: '700',
                              color: '#B9A6AA',
                              letterSpacing: '0.06em',
                              marginBottom: '8px',
                              textTransform: 'uppercase',
                              marginTop: '6px',
                            }}
                          >
                            Notice period
                          </div>
                          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                            {v.nps.map((x, ix) => (
                              <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                                {x.label}
                              </button>
                            ))}
                          </div>
                          <div
                            style={{
                              display: 'grid',
                              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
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
                              Current CTC (₹ lakh a year)
                              <input
                                type="text"
                                value={v.ctc ?? ''}
                                onInput={v.onCtc}
                                placeholder=""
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
                              Expected CTC (₹ lakh a year)
                              <input
                                type="text"
                                value={v.ectc ?? ''}
                                onInput={v.onEctc}
                                placeholder=""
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
                        </div>
                      ) : null}
                    </>
                  ) : null}
                  {v.s4 ? (
                    <>
                      <div
                        style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', alignItems: 'center' }}
                      >
                        <div
                          style={{
                            fontSize: '12px',
                            fontWeight: '700',
                            color: '#B9A6AA',
                            letterSpacing: '0.06em',
                            marginBottom: '8px',
                            textTransform: 'uppercase',
                            margin: '0',
                          }}
                        >
                          Upload documents
                        </div>
                        <strong style={{ fontSize: '13px' }}>{v.docTxt}</strong>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '10px' }}>
                        {v.docs.map((d, ix) => (
                          <div
                            key={ix}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '12px',
                              flexWrap: 'wrap',
                              padding: '12px',
                              border: '1px solid rgba(255,255,255,0.12)',
                              borderRadius: '10px',
                            }}
                          >
                            <div style={{ flex: '1 1 220px' }}>
                              <div style={{ fontWeight: '700', fontSize: '13.5px' }}>{d.n}</div>
                              <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{d.h}</div>
                              {d.has ? (
                                <div
                                  style={{ fontSize: '12.5px', fontWeight: '700', color: '#5FD49B', marginTop: '3px' }}
                                >
                                  📎 {d.f}
                                </div>
                              ) : null}
                            </div>
                            <span style={css(d.sp)}>{d.st}</span>
                            <input type="file" onChange={d.on} style={{ fontSize: '12px', maxWidth: '200px' }} />
                          </div>
                        ))}
                      </div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '8px' }}>
                        * required · PDF, JPG or PNG, up to 5 MB each. Experience documents are asked only if you have
                        work experience.
                      </div>
                    </>
                  ) : null}
                  {v.s5 ? (
                    <>
                      <div
                        style={{
                          fontSize: '12px',
                          fontWeight: '700',
                          color: '#B9A6AA',
                          letterSpacing: '0.06em',
                          marginBottom: '8px',
                          textTransform: 'uppercase',
                        }}
                      >
                        Review and submit · {v.job}
                      </div>
                      {v.sum.map((x, ix) => (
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
                          <strong style={{ fontSize: '13.5px' }}>{x.t}</strong>
                          <span style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                            <span style={css(x.sp)}>{x.st}</span>
                            <button
                              type="button"
                              onClick={x.go}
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
                              Edit
                            </button>
                          </span>
                        </div>
                      ))}{' '}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '14px' }}>
                        <button
                          type="button"
                          onClick={v.d1}
                          style={css(
                            `${v.d1Style ?? ''}; height: auto; padding: 10px 14px; text-align: left; border-radius: 10px`,
                          )}
                        >
                          {v.d1L}
                        </button>
                        <button
                          type="button"
                          onClick={v.d2}
                          style={css(
                            `${v.d2Style ?? ''}; height: auto; padding: 10px 14px; text-align: left; border-radius: 10px`,
                          )}
                        >
                          {v.d2L}
                        </button>
                      </div>
                      <div style={{ marginTop: '14px' }}>
                        {v.notOk ? (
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
                            Submit application
                          </button>
                        ) : null}
                      </div>{' '}
                      {v.ok ? (
                        <div
                          style={{
                            padding: '10px 12px',
                            borderRadius: '8px',
                            background: 'rgba(43,172,118,0.16)',
                            color: '#5FD49B',
                            fontSize: '13px',
                            fontWeight: '700',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: '10px',
                            flexWrap: 'wrap',
                            marginTop: '10px',
                          }}
                        >
                          <span>{v.okText}</span>
                          <Link
                            to="/careers/test-room"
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
                            Go to Test Room
                          </Link>
                        </div>
                      ) : null}
                    </>
                  ) : null}
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '8px',
                      marginTop: '18px',
                      paddingTop: '14px',
                      borderTop: '1px solid #F1E8EA',
                    }}
                  >
                    {v.notFirst ? (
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
                        ← Back
                      </button>
                    ) : null}
                    <span />
                    {v.notLast ? (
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
                        Save and continue →
                      </button>
                    ) : null}
                  </div>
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
                </section>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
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
                      <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Your application</h2>
                    </div>
                    <div style={{ fontSize: '26px', fontWeight: '900' }}>{v.pct}</div>
                    <div
                      style={{
                        height: '8px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.065)',
                        margin: '8px 0 12px',
                      }}
                    >
                      <div style={css(v.pctBar)} />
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
                      <span style={{ fontSize: '13px' }}>Application ID</span>
                      <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>APP-2026-0412</span>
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
                      <span style={{ fontSize: '13px' }}>Saved</span>
                      <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Automatically, as you type</span>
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
                      <span style={{ fontSize: '13px' }}>Experience</span>
                      <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{v.totExp}</span>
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
                      <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>What happens next</h2>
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
                      <span style={{ fontSize: '13.5px' }}>Talent Acquisition opens your timed test</span>
                      <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Within 1 working day</span>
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
                      <span style={{ fontSize: '13.5px' }}>Talent Acquisition and interviewer review</span>
                      <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>3–5 working days</span>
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
                      <span style={{ fontSize: '13.5px' }}>Certifications</span>
                      <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>In this portal</span>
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
                      <span style={{ fontSize: '13.5px' }}>Offer letter</span>
                      <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>In this portal</span>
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
                      <span style={{ fontSize: '13.5px' }}>Documents and Employee ID</span>
                      <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>In this portal</span>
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
                      <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Tips</h2>
                    </div>
                    <div style={{ fontSize: '13px', lineHeight: '1.65', color: '#D9C8CB' }}>
                      Fill education from 10th onwards exactly as on your marks memos. Upload clear colour scans;
                      blurred or cut-off pages are sent back. List every past job, even short ones, because background
                      verification checks them. You can save and come back any time before submitting.
                    </div>
                  </section>
                </div>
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
                    Ask a question about apply and get an answer in the portal chat. Most questions are answered the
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
