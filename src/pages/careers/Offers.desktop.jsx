import { Component } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import { media } from '../../assets/media.js';
import { css } from '../../lib/css.js';
import { hiringFlow } from '../../lib/hiringFlow.js';
import { Rail, Sidebar, TopBar } from '../../components/shell/Careers.jsx';

export default class CareersOffersDesktop extends Component {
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
      zm: 70,
      doc: 0,
      sig: '',
      ag: false,
      signed: {},
      err: '',
      view: 'm',
      q: '',
      qs: [],
      ft: 'emp',
      fv: {
        emp: [
          ['Full name (as on Aadhaar)', 'Rahul Kumar'],
          ["Father's name", 'Suresh Kumar'],
          ['Date of birth', '14 Jun 1999'],
          ['Gender', 'Male'],
          ['Marital status', 'Single'],
          ['Blood group', 'B+'],
          ['Nationality', 'Indian'],
          ['PAN', 'ABCPK1234K'],
          ['Aadhaar (last 4 digits)', 'XXXX XXXX 4417'],
          ['Personal email', 'rahul.kumar@example.com'],
          ['Mobile', '+91 98xxx 21088'],
          ['Present address', 'Flat 302, Sai Residency, Kukatpally, Hyderabad 500072'],
          ['Permanent address', 'H.No 4-12, Gandhi Nagar, Warangal 506002'],
          ['Highest qualification', 'B.Tech Mechanical · CBIT · 2021'],
        ],
        bank: [
          ['Account holder name', 'Rahul Kumar'],
          ['Bank', 'HDFC Bank'],
          ['Branch', 'Kukatpally, Hyderabad'],
          ['Account number', '5010 0234 7781 44'],
          ['Confirm account number', '5010 0234 7781 44'],
          ['IFSC', 'HDFC0001234'],
          ['Account type', 'Savings'],
          ['UPI ID (optional)', 'rahulk@hdfcbank'],
        ],
        f2: [
          ['Member name', 'Rahul Kumar'],
          ['UAN', '1012 3344 5566'],
          ["Father's name", 'Suresh Kumar'],
          ['Date of birth', '14 Jun 1999'],
          ['Marital status', 'Single'],
          ['EPF nominee 1 · name', 'Sunita Kumar'],
          ['Relationship', 'Mother'],
          ['Date of birth', '3 Mar 1972'],
          ['Share', '50%'],
          ['EPF nominee 2 · name', 'Suresh Kumar'],
          ['Relationship', 'Father'],
          ['Share', '50%'],
          ['EPS (pension) family member', 'Sunita Kumar (mother) · Suresh Kumar (father)'],
          ['Nominee address', 'H.No 4-12, Gandhi Nagar, Warangal 506002'],
        ],
        f11: [
          ['Name', 'Rahul Kumar'],
          ['Earlier a member of EPF?', 'Yes'],
          ['Earlier a member of EPS?', 'Yes'],
          ['Previous UAN', '1012 3344 5566'],
          ['Previous PF account', 'AP/HYD/0012345/000/0001234'],
          ['Date of exit from previous job', '2 Jan 2027'],
          ['Scheme certificate number', 'Not applicable'],
          ['International worker?', 'No'],
          ['Educational qualification', 'Graduate'],
          ['Specially-abled?', 'No'],
          ['KYC linked to UAN', 'Bank · Aadhaar · PAN'],
        ],
        ff: [
          ['Employee name', 'Rahul Kumar'],
          ['Nominee name', 'Sunita Kumar'],
          ['Relationship', 'Mother'],
          ['Age', '54'],
          ['Share of gratuity', '100%'],
          ['Nominee address', 'H.No 4-12, Gandhi Nagar, Warangal 506002'],
          ['Witness 1', 'Anil Reddy · Hyderabad'],
          ['Witness 2', 'Kiran Rao · Hyderabad'],
        ],
        emg: [
          ['Emergency contact', 'Suresh Kumar (father)'],
          ['Emergency phone', '+91 98xxx 44120'],
          ['Second contact', 'Sunita Kumar (mother) · +91 98xxx 77201'],
          ['Allergies', 'None'],
          ['Long-term medicines', 'None'],
          ['Doctor / hospital preference', 'Partner Multispeciality, Madhapur'],
          ['Height · weight (for PPE)', '175 cm · 70 kg'],
          ['Shoe size · coverall size', '9 · L'],
        ],
      },
      fdone: {},
      chq: '',
      declined: false,
      why: '',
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

    const SAL = [
      ['Basic salary', 25000, 'Fixed'],
      ['House rent allowance (HRA)', 12500, 'Fixed'],
      ['Special allowance', 11300, 'Fixed'],
      ['Conveyance allowance', 1600, 'Fixed'],
      ['Employer PF contribution (12% of basic)', 3000, 'Retirals'],
      ['Gratuity (4.81% of basic)', 1203, 'Retirals'],
      ['Group medical insurance', 597, 'Benefits'],
      ['Performance bonus (paid yearly, up to)', 4800, 'Variable'],
    ];
    const DN = [
      ['Offer letter', 'Offer_ZB-TA-OFF-2026-0412.pdf', 3],
      ['Acknowledgement', 'Acknowledgement_ZB-TA-ACK-2026-0412.pdf', 1],
      ['No-Objection Declaration', 'NOC_ZB-TA-NOC-2026-0412.pdf', 1],
      ['Intellectual Property Agreement', 'IP_Agreement_ZB-LEGAL-IP-2026-0412.pdf', 2],
      ['Confidentiality & Privacy Agreement', 'NDA_ZB-LEGAL-NDA-2026-0412.pdf', 2],
    ];
    const FT = [
      ['emp', 'Employee information form'],
      ['bank', 'Bank account details'],
      ['f2', 'Form 2 · EPF & EPS nomination'],
      ['f11', 'Form 11 · EPF declaration'],
      ['ff', 'Form F · Gratuity nomination'],
      ['emg', 'Emergency & medical'],
    ];
    const FN = {
      emp: 'Used for your employee record, ID card and statutory registers.',
      bank: 'Your salary and claims are paid here. Upload a cancelled cheque or the first page of your passbook.',
      f2: 'Statutory EPFO form: who receives your Provident Fund and family pension if something happens to you. Shares must add up to 100%.',
      f11: 'Statutory EPFO declaration so your PF continues on the same UAN instead of a new one being created.',
      ff: 'Payment of Gratuity Act form: who receives your gratuity.',
      emg: 'Used only in an emergency and for issuing the right safety gear.',
    };
    const r = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
    const m = s.view === 'm';
    const fixed = SAL.filter((x) => x[2] === 'Fixed').reduce((a, x) => a + x[1], 0),
      tot = SAL.reduce((a, x) => a + x[1], 0);
    const isForms = s.doc === 5;
    const nSigned = Object.keys(s.signed).length;
    const nForms = Object.keys(s.fdone).length;
    const sign = () => {
      if (s.sig.trim().toLowerCase() !== 'rahul kumar')
        return this.setState({ err: 'Type your full name exactly as in the documents (Rahul Kumar).' });
      if (!s.ag) return this.setState({ err: 'Tick that you have read and agree to this document.' });
      const sd = Object.assign({}, s.signed, {
        [s.doc]: '8 Dec 2026, ' + (22 + Math.floor(s.doc / 3)) + ':' + (41 + s.doc * 3) + ' IST',
      });
      this.setState({ signed: sd, err: '', ag: false, doc: Math.min(5, s.doc + 1) });
    };
    const out = {
      zIn: () => this.setState({ zm: Math.min(150, s.zm + 10) }),
      zOut: () => this.setState({ zm: Math.max(40, s.zm - 10) }),
      zTxt: s.zm + '%',
      zoomSt: 'zoom: ' + s.zm / 100,
      views: [
        ['m', 'Monthly'],
        ['y', 'Yearly'],
      ].map((v) => ({ label: v[1], pick: () => this.setState({ view: v[0] }), style: chip(s.view === v[0]) })),
      sal: SAL.map((x) => ({ a: x[0], g: x[2], v: r(m ? x[1] : x[1] * 12) })),
      fixed: r(m ? fixed : fixed * 12),
      ctc: r(m ? tot : tot * 12),
      inhand: r((m ? 1 : 12) * (fixed - 3000 - 200 - 1150)),
      steps: DN.map((d, i) => [d[0], i])
        .concat([['Joining forms', 5]])
        .map(([t, i]) => {
          const done = i < 5 ? !!s.signed[i] : nForms === FT.length;
          return {
            label: (done ? '✓ ' : i + 1 + '. ') + t,
            go: () => this.setState({ doc: i, err: '' }),
            style:
              'flex: 1 1 150px; min-height: 42px; padding: 6px 10px; border-radius: 10px; cursor: pointer; font: 700 12.5px Lato, sans-serif; border: 1.5px solid ' +
              (s.doc === i
                ? '#7B2D36; background: #7B2D36; color: #FFFFFF'
                : done
                  ? '#CFE6D7; background: rgba(43,172,118,0.16); color: #5FD49B'
                  : '#D9D9D9; background: rgba(255,255,255,0.065); color: #B9A6AA'),
          };
        }),
      prog: nSigned + (nForms === FT.length ? 1 : 0) + ' of 6 steps done',
      progBar:
        'height: 8px; border-radius: 999px; background: #7B2D36; width: ' +
        Math.round(((nSigned + (nForms === FT.length ? 1 : 0)) / 6) * 100) +
        '%',
      isDoc: !isForms,
      isForms,
      fname: isForms ? 'Joining forms' : DN[s.doc][1],
      pages: isForms ? FT.length + ' forms' : DN[s.doc][2] + (DN[s.doc][2] > 1 ? ' pages' : ' page'),
      docTitle: isForms ? 'Joining forms' : DN[s.doc][0],
      curSigned: !isForms && !!s.signed[s.doc],
      curOpen: !isForms && !s.signed[s.doc] && !s.declined,
      declined: s.declined,
      curWhen: !isForms && s.signed[s.doc] ? 'Signed by Rahul Kumar on ' + s.signed[s.doc] : '',
      nextLabel: s.doc < 4 ? 'Next: ' + DN[s.doc + 1][0] + ' →' : 'Next: joining forms →',
      goNext: () => this.setState({ doc: Math.min(5, s.doc + 1) }),
      sig: s.sig,
      onSig: (e) => this.setState({ sig: val(e), err: '' }),
      agStyle: chip(s.ag),
      agL: (s.ag ? '✓ ' : '') + 'I have read this document and agree to its terms',
      togAg: () => this.setState({ ag: !s.ag, err: '' }),
      sign,
      signLabel: s.doc === 0 ? 'Accept offer and sign' : 'Sign ' + (isForms ? '' : DN[s.doc][0]),
      err: s.err,
      errOn: !!s.err,
      isOffer: s.doc === 0,
      why: s.why,
      onWhy: (e) => this.setState({ why: val(e) }),
      decline: () =>
        s.why.trim() ? this.setState({ declined: true }) : this.setState({ err: 'Tell us why you are declining.' }),
      undo: () => this.setState({ declined: false }),
      st: s.declined
        ? 'Declined'
        : nSigned === 0
          ? 'Awaiting your answer'
          : nSigned < 5 || nForms < FT.length
            ? 'In progress'
            : 'Complete',
      sp: pill(
        s.declined
          ? 'Rejected'
          : nSigned === 0
            ? 'Pending'
            : nSigned < 5 || nForms < FT.length
              ? 'In progress'
              : 'Completed',
      ),
      allDone: nSigned === 5 && nForms === FT.length,
      notAll: !(nSigned === 5 && nForms === FT.length),
      fts: FT.map((f) => ({
        label: (s.fdone[f[0]] ? '✓ ' : '') + f[1],
        pick: () => this.setState({ ft: f[0] }),
        style: chip(s.ft === f[0]),
      })),
      fTitle: FT.find((f) => f[0] === s.ft)[1],
      fNote: FN[s.ft],
      isBank: s.ft === 'bank',
      fields: s.fv[s.ft].map((x, i) => ({
        l: x[0],
        v: x[1],
        on: (e) =>
          this.setState({
            fv: Object.assign({}, s.fv, { [s.ft]: s.fv[s.ft].map((y, j) => (j === i ? [y[0], val(e)] : y)) }),
          }),
      })),
      bankWarn: s.ft === 'bank' && s.fv.bank[3][1].replace(/\s/g, '') !== s.fv.bank[4][1].replace(/\s/g, ''),
      chq: s.chq ? 'Attached: ' + s.chq : 'No file yet',
      onChq: (e) => {
        const f = e && e.target && e.target.files && e.target.files[0];
        this.setState({ chq: f ? f.name : 'cancelled_cheque.jpg' });
      },
      fSave: () =>
        this.setState({
          fdone: Object.assign({}, s.fdone, { [s.ft]: true }),
          ft: (FT.find((f) => !s.fdone[f[0]] && f[0] !== s.ft) || FT[0])[0],
        }),
      fIsDone: !!s.fdone[s.ft],
      fNotDone: !s.fdone[s.ft],
      fProg: nForms + ' of ' + FT.length + ' forms submitted',
      fNum: FT.findIndex((f) => f[0] === s.ft) + 1,
      flash:
        s.doc > 0 && s.signed[s.doc - 1] && (isForms || !s.signed[s.doc])
          ? '✓ ' +
            DN[s.doc - 1][0] +
            ' signed. ' +
            (isForms
              ? 'Now fill and sign your joining forms below.'
              : 'Now read the ' + DN[s.doc][0] + ' below and sign it under the viewer.')
          : '',
      flashOn: s.doc > 0 && !!s.signed[s.doc - 1] && (isForms || !s.signed[s.doc]),
      next: [
        ['Offer accepted', !!s.signed[0]],
        ['Acknowledgement, NOC, IP and confidentiality signed', nSigned === 5],
        ['Joining forms filled (employee form, bank, Form 2, Form 11, Form F)', nForms === FT.length],
        ['Upload joining documents', false],
        ['Talent Acquisition verification and Employee ID', false],
      ].map((x, i) => ({
        t: i + 1 + '. ' + x[0],
        dot:
          'width: 12px; height: 12px; border-radius: 50%; flex: none; ' +
          (x[1] ? 'background: #1E6B45' : 'background: rgba(255,255,255,0.065); border: 2px solid #C9BFC1'),
      })),
      q: s.q,
      onQ: (e) => this.setState({ q: val(e) }),
      ask: () => s.q.trim() && this.setState({ qs: s.qs.concat([s.q.trim()]), q: '' }),
      qs: s.qs.map((x) => ({ x })),
      hasQ: s.qs.length > 0,
      dl: () => this.setState({ err: '' }),
    };
    for (let i = 0; i < 5; i++) {
      out['d' + i] = s.doc === i;
      out['sig' + i + 'On'] = !!s.signed[i];
      out['sig' + i + 'Off'] = !s.signed[i];
      out['s' + i + 'Name'] = 'Rahul Kumar';
      out['s' + i + 'When'] = s.signed[i] ? 'Signed electronically · ' + s.signed[i] : '';
    }
    return out;
  }
  renderVals() {
    const v = hiringFlow.hook(this, this.__rv ? this.__rv() : {}, 'CareersOffers', false);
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
          <Rail active="Offers" />
          <Sidebar active="Offers" />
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
                  <Icon name="file" size={17} />
                </span>
                <span style={{ fontSize: '22px', fontWeight: '900' }}>{'Offer & Joining Agreements'}</span>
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
                    {'Offer & Joining Agreements'}
                  </h1>
                  <div style={{ fontSize: '13px', color: '#B9A6AA', marginTop: '4px' }}>
                    Read and sign your offer, acknowledgement, no-objection, IP and confidentiality agreements, then
                    fill your joining forms
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <Link
                    to="/careers/certifications"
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
                    Certifications
                  </Link>
                  <Link
                    to="/careers/documents"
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
                    Upload documents
                  </Link>
                </div>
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
                  <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>
                    Your offer and joining paperwork · {v.prog}
                  </h2>
                </div>
                <div
                  style={{
                    height: '8px',
                    borderRadius: '999px',
                    background: 'rgba(255,255,255,0.065)',
                    marginBottom: '12px',
                  }}
                >
                  <div style={css(v.progBar)} />
                </div>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {v.steps.map((x, ix) => (
                    <button key={ix} type="button" onClick={x.go} style={css(x.style)}>
                      {x.label}
                    </button>
                  ))}
                </div>
                <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '10px' }}>
                  Read each document in the viewer below, then sign it under the viewer. The next document opens as soon
                  as you sign.
                </div>
              </section>
              <section
                style={{
                  background: '#525659',
                  borderRadius: '10px',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '8px 14px',
                    background: '#323639',
                    color: '#FFFFFF',
                    fontSize: '13px',
                    flexWrap: 'wrap',
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: '1', minWidth: '200px' }}>
                    <span
                      style={{
                        background: '#E5252A',
                        color: '#FFFFFF',
                        fontSize: '9.5px',
                        fontWeight: '900',
                        padding: '3px 5px',
                        borderRadius: '3px',
                      }}
                    >
                      PDF
                    </span>
                    <strong>{v.fname}</strong>
                  </span>
                  <span style={{ color: 'rgba(255,255,255,0.3)' }}>{v.pages}</span>
                  <span style={{ width: '1px', height: '18px', background: '#5F6368' }} />
                  <button
                    type="button"
                    onClick={v.zOut}
                    aria-label="Zoom out"
                    style={{
                      width: '30px',
                      height: '30px',
                      border: 'none',
                      borderRadius: '6px',
                      background: 'transparent',
                      color: '#FFFFFF',
                      font: '700 16px Lato, sans-serif',
                      cursor: 'pointer',
                    }}
                  >
                    −
                  </button>
                  <span style={{ minWidth: '46px', textAlign: 'center', fontWeight: '700' }}>{v.zTxt}</span>
                  <button
                    type="button"
                    onClick={v.zIn}
                    aria-label="Zoom in"
                    style={{
                      width: '30px',
                      height: '30px',
                      border: 'none',
                      borderRadius: '6px',
                      background: 'transparent',
                      color: '#FFFFFF',
                      font: '700 16px Lato, sans-serif',
                      cursor: 'pointer',
                    }}
                  >
                    +
                  </button>
                  <span style={{ width: '1px', height: '18px', background: '#5F6368' }} />
                  <button
                    type="button"
                    onClick={v.dl}
                    style={{
                      height: '30px',
                      border: 'none',
                      borderRadius: '6px',
                      background: 'transparent',
                      color: '#FFFFFF',
                      font: '700 16px Lato, sans-serif',
                      cursor: 'pointer',
                      width: 'auto',
                      padding: '0 10px',
                      fontSize: '13px',
                    }}
                  >
                    ⬇ Download
                  </button>
                  <button
                    type="button"
                    onClick={v.dl}
                    style={{
                      height: '30px',
                      border: 'none',
                      borderRadius: '6px',
                      background: 'transparent',
                      color: '#FFFFFF',
                      font: '700 16px Lato, sans-serif',
                      cursor: 'pointer',
                      width: 'auto',
                      padding: '0 10px',
                      fontSize: '13px',
                    }}
                  >
                    🖨 Print
                  </button>
                </div>
                {v.flashOn ? (
                  <div
                    style={{
                      background: '#1E6B45',
                      color: '#FFFFFF',
                      padding: '10px 16px',
                      fontSize: '13.5px',
                      fontWeight: '700',
                    }}
                  >
                    {v.flash}
                  </div>
                ) : null}
                {v.d0 ? (
                  <div
                    style={{
                      height: '900px',
                      overflow: 'auto',
                      padding: '24px 16px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '24px',
                      boxSizing: 'border-box',
                    }}
                  >
                    <div
                      style={css(
                        `background: #FFFFFF url(${media.agreementPaper}) top center / 100% 100% no-repeat; width: 794px; height: 1123px; margin: 0 auto; box-shadow: 0 2px 10px rgba(0,0,0,0.35); position: relative; overflow: hidden; font-family: Lato, sans-serif; flex: none; ${v.zoomSt ?? ''}`,
                      )}
                    >
                      <div style={{ padding: '168px 68px 170px' }}>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            fontSize: '12px',
                            color: '#4A3A3E',
                            marginBottom: '14px',
                          }}
                        >
                          <span>
                            <strong>Ref:</strong> ZB/TA/OFF/2026/0412
                          </span>
                          <span>
                            <strong>Date:</strong> 26 November 2026
                          </span>
                        </div>
                        <div
                          style={{
                            fontSize: '11.5px',
                            fontWeight: '900',
                            letterSpacing: '0.14em',
                            color: '#7B2D36',
                            margin: '14px 0 8px',
                            marginTop: '0',
                          }}
                        >
                          {'PRIVATE & CONFIDENTIAL'}
                        </div>
                        <p style={{ margin: '0 0 10px', fontSize: '13px', lineHeight: '1.62', color: '#1F1A1B' }}>
                          Mr. Rahul Kumar
                          <br />
                          Flat 302, Sai Residency, Kukatpally
                          <br />
                          Hyderabad, Telangana 500072
                        </p>
                        <p
                          style={{
                            margin: '0 0 10px',
                            fontSize: '13px',
                            lineHeight: '1.62',
                            color: '#1F1A1B',
                            fontWeight: '900',
                          }}
                        >
                          Subject: Offer of employment · Quality Engineer
                        </p>
                        <p style={{ margin: '0 0 10px', fontSize: '13px', lineHeight: '1.62', color: '#1F1A1B' }}>
                          Dear Rahul,
                        </p>
                        <p style={{ margin: '0 0 10px', fontSize: '13px', lineHeight: '1.62', color: '#1F1A1B' }}>
                          Following your application, assessment and interviews, we are pleased to offer you the
                          position of <strong>Quality Engineer (Grade E1)</strong> in the{' '}
                          <strong>{'Quality & Testing'}</strong> department of Zebrold International Holdings Limited
                          (“Zebrold IHL”). You will report to <strong>Ms. Meera J., Quality Manager</strong>, and will
                          be based at our <strong>Hyderabad plant</strong>.
                        </p>
                        <p style={{ margin: '0 0 10px', fontSize: '13px', lineHeight: '1.62', color: '#1F1A1B' }}>
                          Your date of joining will be <strong>Monday, 4 January 2027</strong>. Please report at 09:00
                          to the Talent Acquisition desk, Block A, with the originals of the documents you upload in
                          this portal. Your normal working hours are 09:00 to 17:30, Monday to Saturday, with shift work
                          when production needs it.
                        </p>
                        <p style={{ margin: '0 0 10px', fontSize: '13px', lineHeight: '1.62', color: '#1F1A1B' }}>
                          Your total annual cost to company (CTC) will be <strong>₹7,20,000</strong> (Rupees Seven Lakh
                          Twenty Thousand only), as set out in Annexure A. Salary is paid on the last working day of
                          each month into your bank account, after statutory deductions.
                        </p>
                        <p style={{ margin: '0 0 10px', fontSize: '13px', lineHeight: '1.62', color: '#1F1A1B' }}>
                          You will be on probation for <strong>six months</strong>. On successful completion, your
                          employment will be confirmed in writing. During probation either side may end the employment
                          with 15 days' notice; after confirmation the notice period is 60 days.
                        </p>
                        <p style={{ margin: '0 0 10px', fontSize: '13px', lineHeight: '1.62', color: '#1F1A1B' }}>
                          {
                            'This offer depends on satisfactory background verification, a pre-employment medical check, Talent Acquisition verifying your joining documents, and your signing the Acknowledgement, No-Objection Declaration, Intellectual Property Agreement and Confidentiality & Privacy Agreement that follow this letter.'
                          }
                        </p>
                      </div>
                      <div
                        style={{
                          position: 'absolute',
                          right: '68px',
                          bottom: '168px',
                          fontSize: '10.5px',
                          color: '#8A7A7E',
                        }}
                      >
                        Page 1 of 3
                      </div>
                    </div>
                    <div
                      style={css(
                        `background: #FFFFFF url(${media.agreementPaper}) top center / 100% 100% no-repeat; width: 794px; height: 1123px; margin: 0 auto; box-shadow: 0 2px 10px rgba(0,0,0,0.35); position: relative; overflow: hidden; font-family: Lato, sans-serif; flex: none; ${v.zoomSt ?? ''}`,
                      )}
                    >
                      <div style={{ padding: '168px 68px 170px' }}>
                        <p style={{ margin: '0 0 10px', fontSize: '13px', lineHeight: '1.62', color: '#1F1A1B' }}>
                          Please accept this offer in the portal by <strong>3 December 2026</strong>, after which it
                          lapses. We look forward to welcoming you to Zebrold IHL and to building India's next
                          generation of trains together.
                        </p>
                        <p style={{ margin: '0 0 10px', fontSize: '13px', lineHeight: '1.62', color: '#1F1A1B' }}>
                          Yours sincerely,
                        </p>
                        <div
                          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginTop: '22px' }}
                        >
                          <div>
                            <div
                              style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '0.1em', color: '#7B2D36' }}
                            >
                              EMPLOYEE
                            </div>
                            {v.sig0On ? (
                              <div
                                style={{
                                  fontFamily: "'Brush Script MT', 'Segoe Script', cursive",
                                  fontSize: '26px',
                                  color: '#1E2A5A',
                                  height: '40px',
                                }}
                              >
                                {v.s0Name}
                              </div>
                            ) : null}
                            {v.sig0Off ? <div style={{ height: '40px', borderBottom: '1px solid #9A8A8E' }} /> : null}
                            <div style={{ fontSize: '12px', marginTop: '4px' }}>
                              <strong>Rahul Kumar</strong>
                            </div>
                            {v.sig0On ? (
                              <div style={{ fontSize: '11px', color: '#1E6B45', fontWeight: '700' }}>{v.s0When}</div>
                            ) : null}
                          </div>
                          <div>
                            <div
                              style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '0.1em', color: '#7B2D36' }}
                            >
                              FOR ZEBROLD INTERNATIONAL HOLDINGS LIMITED
                            </div>
                            <div
                              style={{
                                fontFamily: "'Brush Script MT', 'Segoe Script', cursive",
                                fontSize: '24px',
                                color: '#1E2A5A',
                                height: '40px',
                              }}
                            >
                              Lakshmi Venkataraman
                            </div>
                            <div style={{ fontSize: '12px', marginTop: '4px' }}>
                              <strong>Lakshmi Venkataraman</strong>
                              <br />
                              <span style={{ color: '#666666' }}>Director – Human Resources</span>
                            </div>
                          </div>
                        </div>
                        <div
                          style={{
                            fontSize: '11.5px',
                            fontWeight: '900',
                            letterSpacing: '0.14em',
                            color: '#7B2D36',
                            margin: '14px 0 8px',
                            marginTop: '26px',
                          }}
                        >
                          ANNEXURE B · BRING ON YOUR FIRST DAY
                        </div>
                        <ol style={{ margin: '0', paddingLeft: '18px', fontSize: '13px', lineHeight: '1.8' }}>
                          <li>This offer letter and all agreements, signed in the portal</li>
                          <li>Originals of every document uploaded in the portal (ID, education, experience)</li>
                          <li>Relieving letter from your last employer</li>
                          <li>Two passport-size photographs</li>
                          <li>Cancelled cheque of your salary account</li>
                          <li>Pre-employment medical certificate</li>
                        </ol>
                      </div>
                      <div
                        style={{
                          position: 'absolute',
                          right: '68px',
                          bottom: '168px',
                          fontSize: '10.5px',
                          color: '#8A7A7E',
                        }}
                      >
                        Page 2 of 3
                      </div>
                    </div>
                    <div
                      style={css(
                        `background: #FFFFFF url(${media.agreementPaper}) top center / 100% 100% no-repeat; width: 794px; height: 1123px; margin: 0 auto; box-shadow: 0 2px 10px rgba(0,0,0,0.35); position: relative; overflow: hidden; font-family: Lato, sans-serif; flex: none; ${v.zoomSt ?? ''}`,
                      )}
                    >
                      <div style={{ padding: '168px 68px 170px' }}>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: '10px',
                          }}
                        >
                          <div
                            style={{
                              fontSize: '11.5px',
                              fontWeight: '900',
                              letterSpacing: '0.14em',
                              color: '#7B2D36',
                              margin: '0',
                            }}
                          >
                            ANNEXURE A · SALARY AND COMPENSATION
                          </div>
                          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                            {v.views.map((x, ix) => (
                              <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                                {x.label}
                              </button>
                            ))}
                          </div>
                        </div>
                        <div
                          style={{
                            marginTop: '10px',
                            border: '1px solid #E5E5E5',
                            borderRadius: '6px',
                            overflow: 'hidden',
                          }}
                        >
                          <div
                            style={{
                              display: 'grid',
                              gridTemplateColumns: '2fr 1fr 1fr',
                              padding: '9px 12px',
                              background: '#FAF5F6',
                              fontSize: '11.5px',
                              fontWeight: '900',
                              color: '#666666',
                            }}
                          >
                            <span>Component</span>
                            <span>Type</span>
                            <span style={{ textAlign: 'right' }}>Amount</span>
                          </div>
                          {v.sal.map((x, ix) => (
                            <div
                              key={ix}
                              style={{
                                display: 'grid',
                                gridTemplateColumns: '2fr 1fr 1fr',
                                padding: '8px 12px',
                                borderTop: '1px solid #EBEBEB',
                                fontSize: '13px',
                              }}
                            >
                              <span>{x.a}</span>
                              <span style={{ color: '#666666' }}>{x.g}</span>
                              <span style={{ textAlign: 'right', fontWeight: '700' }}>{x.v}</span>
                            </div>
                          ))}
                          <div
                            style={{
                              display: 'grid',
                              gridTemplateColumns: '2fr 1fr 1fr',
                              padding: '9px 12px',
                              borderTop: '1px solid #E5E5E5',
                              fontSize: '13px',
                            }}
                          >
                            <strong>Fixed pay</strong>
                            <span />
                            <strong style={{ textAlign: 'right' }}>{v.fixed}</strong>
                          </div>
                          <div
                            style={{
                              display: 'grid',
                              gridTemplateColumns: '2fr 1fr 1fr',
                              padding: '11px 12px',
                              background: '#7B2D36',
                              color: '#FFFFFF',
                              fontSize: '14px',
                            }}
                          >
                            <strong>Total cost to company</strong>
                            <span />
                            <strong style={{ textAlign: 'right' }}>{v.ctc}</strong>
                          </div>
                        </div>
                        <p
                          style={{
                            margin: '0 0 10px',
                            fontSize: '13px',
                            lineHeight: '1.62',
                            marginTop: '12px',
                            color: '#4A3A3E',
                          }}
                        >
                          Estimated take-home pay: <strong>{v.inhand}</strong> after employee PF, professional tax and
                          estimated income tax. Also included: ₹2,200 monthly food coupon wallet (tax-free), company cab
                          on shift routes, group health cover of ₹5,00,000 for you and your family, and term life cover
                          of 3× CTC. The performance bonus depends on your and the company's results and is paid once a
                          year.
                        </p>
                      </div>
                      <div
                        style={{
                          position: 'absolute',
                          right: '68px',
                          bottom: '168px',
                          fontSize: '10.5px',
                          color: '#8A7A7E',
                        }}
                      >
                        Page 3 of 3
                      </div>
                    </div>
                    <div
                      style={{
                        textAlign: 'center',
                        color: 'rgba(255,255,255,0.3)',
                        fontSize: '12px',
                        paddingBottom: '6px',
                      }}
                    >
                      End of document
                    </div>
                  </div>
                ) : null}
                {v.d1 ? (
                  <div
                    style={{
                      height: '900px',
                      overflow: 'auto',
                      padding: '24px 16px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '24px',
                      boxSizing: 'border-box',
                    }}
                  >
                    <div
                      style={css(
                        `background: #FFFFFF url(${media.agreementPaper}) top center / 100% 100% no-repeat; width: 794px; height: 1123px; margin: 0 auto; box-shadow: 0 2px 10px rgba(0,0,0,0.35); position: relative; overflow: hidden; font-family: Lato, sans-serif; flex: none; ${v.zoomSt ?? ''}`,
                      )}
                    >
                      <div style={{ padding: '168px 68px 170px' }}>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            fontSize: '12px',
                            color: '#4A3A3E',
                            marginBottom: '14px',
                          }}
                        >
                          <span>
                            <strong>Ref:</strong> ZB/TA/ACK/2026/0412
                          </span>
                          <span>
                            <strong>Date:</strong> 26 November 2026
                          </span>
                        </div>
                        <div
                          style={{
                            fontSize: '16px',
                            fontWeight: '900',
                            textAlign: 'center',
                            letterSpacing: '0.06em',
                            color: '#1F1A1B',
                            margin: '0 0 4px',
                          }}
                        >
                          ACKNOWLEDGEMENT OF OFFER AND TERMS
                        </div>
                        <div style={{ textAlign: 'center', fontSize: '12px', color: '#666666', marginBottom: '18px' }}>
                          Offer ZB/TA/OFF/2026/0412 · Quality Engineer
                        </div>
                        <p style={{ margin: '0 0 10px', fontSize: '13px', lineHeight: '1.62', color: '#1F1A1B' }}>
                          I, <strong>Rahul Kumar</strong>, son of Mr. Suresh Kumar, residing at Flat 302, Sai Residency,
                          Kukatpally, Hyderabad 500072, acknowledge that:
                        </p>
                        <ol style={{ margin: '0 0 10px', paddingLeft: '18px', fontSize: '13px', lineHeight: '1.75' }}>
                          <li>
                            I have received and read the offer letter dated 26 November 2026 and its Annexures A and B.
                          </li>
                          <li>
                            I accept the position of Quality Engineer (Grade E1), the total annual CTC of ₹7,20,000 and
                            the joining date of 4 January 2027.
                          </li>
                          <li>
                            I understand the probation period of six months and the notice periods stated in the offer.
                          </li>
                          <li>
                            All information and documents I have given to Zebrold IHL are true and complete. If any of
                            it is found to be false, the offer or my employment may be ended without notice.
                          </li>
                          <li>
                            I consent to background verification of my identity, address, education, employment history
                            and criminal record through an agency chosen by the company.
                          </li>
                          <li>
                            I agree to follow the Code of Conduct, safety rules, attendance rules (including deductions
                            for short hours) and all policies published in the Employees portal.
                          </li>
                          <li>
                            {
                              'I will sign the No-Objection Declaration, Intellectual Property Agreement and Confidentiality & Privacy Agreement before my joining date.'
                            }
                          </li>
                        </ol>
                        <p style={{ margin: '0 0 10px', fontSize: '13px', lineHeight: '1.62', color: '#1F1A1B' }}>
                          Place: Hyderabad
                        </p>
                        <div
                          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginTop: '22px' }}
                        >
                          <div>
                            <div
                              style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '0.1em', color: '#7B2D36' }}
                            >
                              EMPLOYEE
                            </div>
                            {v.sig1On ? (
                              <div
                                style={{
                                  fontFamily: "'Brush Script MT', 'Segoe Script', cursive",
                                  fontSize: '26px',
                                  color: '#1E2A5A',
                                  height: '40px',
                                }}
                              >
                                {v.s1Name}
                              </div>
                            ) : null}
                            {v.sig1Off ? <div style={{ height: '40px', borderBottom: '1px solid #9A8A8E' }} /> : null}
                            <div style={{ fontSize: '12px', marginTop: '4px' }}>
                              <strong>Rahul Kumar</strong>
                            </div>
                            {v.sig1On ? (
                              <div style={{ fontSize: '11px', color: '#1E6B45', fontWeight: '700' }}>{v.s1When}</div>
                            ) : null}
                          </div>
                          <div />
                        </div>
                      </div>
                      <div
                        style={{
                          position: 'absolute',
                          right: '68px',
                          bottom: '168px',
                          fontSize: '10.5px',
                          color: '#8A7A7E',
                        }}
                      >
                        Page 1 of 1
                      </div>
                    </div>
                    <div
                      style={{
                        textAlign: 'center',
                        color: 'rgba(255,255,255,0.3)',
                        fontSize: '12px',
                        paddingBottom: '6px',
                      }}
                    >
                      End of document
                    </div>
                  </div>
                ) : null}
                {v.d2 ? (
                  <div
                    style={{
                      height: '900px',
                      overflow: 'auto',
                      padding: '24px 16px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '24px',
                      boxSizing: 'border-box',
                    }}
                  >
                    <div
                      style={css(
                        `background: #FFFFFF url(${media.agreementPaper}) top center / 100% 100% no-repeat; width: 794px; height: 1123px; margin: 0 auto; box-shadow: 0 2px 10px rgba(0,0,0,0.35); position: relative; overflow: hidden; font-family: Lato, sans-serif; flex: none; ${v.zoomSt ?? ''}`,
                      )}
                    >
                      <div style={{ padding: '168px 68px 170px' }}>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            fontSize: '12px',
                            color: '#4A3A3E',
                            marginBottom: '14px',
                          }}
                        >
                          <span>
                            <strong>Ref:</strong> ZB/TA/NOC/2026/0412
                          </span>
                          <span>
                            <strong>Date:</strong> 26 November 2026
                          </span>
                        </div>
                        <div
                          style={{
                            fontSize: '16px',
                            fontWeight: '900',
                            textAlign: 'center',
                            letterSpacing: '0.06em',
                            color: '#1F1A1B',
                            margin: '0 0 4px',
                          }}
                        >
                          NO-OBJECTION AND NO-CONFLICT DECLARATION
                        </div>
                        <div style={{ textAlign: 'center', fontSize: '12px', color: '#666666', marginBottom: '18px' }}>
                          Between the employee and Zebrold International Holdings Limited
                        </div>
                        <p style={{ margin: '0 0 10px', fontSize: '13px', lineHeight: '1.62', color: '#1F1A1B' }}>
                          I, <strong>Rahul Kumar</strong>, joining Zebrold International Holdings Limited as Quality
                          Engineer, declare that:
                        </p>
                        <ol style={{ margin: '0 0 10px', paddingLeft: '18px', fontSize: '13px', lineHeight: '1.75' }}>
                          <li>
                            <strong>No other employment.</strong> From my joining date I will not hold any other job,
                            consultancy, directorship or business interest without written permission from Zebrold IHL.
                          </li>
                          <li>
                            <strong>Released by my previous employer.</strong> I have resigned from Precision Rail
                            Components Pvt. Ltd. and will be relieved on or before 2 January 2027. I am not bound by any
                            notice period, bond, non-compete or other agreement that stops me from joining Zebrold IHL.
                          </li>
                          <li>
                            <strong>No dues or disputes.</strong> I have no unpaid dues, pending disciplinary action or
                            legal case with any previous employer that could affect my work at Zebrold IHL.
                          </li>
                          <li>
                            <strong>No conflict of interest.</strong> Neither I nor any close family member has a
                            financial interest in any supplier, customer or competitor of Zebrold IHL, except as
                            declared below.
                          </li>
                          <li>
                            <strong>No third-party material.</strong> I will not bring or use any confidential document,
                            drawing, software or data belonging to a previous employer or anyone else.
                          </li>
                        </ol>
                        <div
                          style={{
                            border: '1px solid #E5E5E5',
                            borderRadius: '6px',
                            padding: '10px 12px',
                            fontSize: '12.5px',
                            marginBottom: '10px',
                          }}
                        >
                          <strong>Interests declared:</strong> None
                        </div>
                        <p style={{ margin: '0 0 10px', fontSize: '13px', lineHeight: '1.62', color: '#1F1A1B' }}>
                          Zebrold IHL, having reviewed this declaration, has <strong>no objection</strong> to the
                          employee joining on 4 January 2027, subject to the relieving letter being submitted on the
                          first day.
                        </p>
                        <div
                          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginTop: '22px' }}
                        >
                          <div>
                            <div
                              style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '0.1em', color: '#7B2D36' }}
                            >
                              EMPLOYEE
                            </div>
                            {v.sig2On ? (
                              <div
                                style={{
                                  fontFamily: "'Brush Script MT', 'Segoe Script', cursive",
                                  fontSize: '26px',
                                  color: '#1E2A5A',
                                  height: '40px',
                                }}
                              >
                                {v.s2Name}
                              </div>
                            ) : null}
                            {v.sig2Off ? <div style={{ height: '40px', borderBottom: '1px solid #9A8A8E' }} /> : null}
                            <div style={{ fontSize: '12px', marginTop: '4px' }}>
                              <strong>Rahul Kumar</strong>
                            </div>
                            {v.sig2On ? (
                              <div style={{ fontSize: '11px', color: '#1E6B45', fontWeight: '700' }}>{v.s2When}</div>
                            ) : null}
                          </div>
                          <div>
                            <div
                              style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '0.1em', color: '#7B2D36' }}
                            >
                              FOR ZEBROLD INTERNATIONAL HOLDINGS LIMITED
                            </div>
                            <div
                              style={{
                                fontFamily: "'Brush Script MT', 'Segoe Script', cursive",
                                fontSize: '24px',
                                color: '#1E2A5A',
                                height: '40px',
                              }}
                            >
                              Lakshmi Venkataraman
                            </div>
                            <div style={{ fontSize: '12px', marginTop: '4px' }}>
                              <strong>Lakshmi Venkataraman</strong>
                              <br />
                              <span style={{ color: '#666666' }}>Director – Human Resources</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        style={{
                          position: 'absolute',
                          right: '68px',
                          bottom: '168px',
                          fontSize: '10.5px',
                          color: '#8A7A7E',
                        }}
                      >
                        Page 1 of 1
                      </div>
                    </div>
                    <div
                      style={{
                        textAlign: 'center',
                        color: 'rgba(255,255,255,0.3)',
                        fontSize: '12px',
                        paddingBottom: '6px',
                      }}
                    >
                      End of document
                    </div>
                  </div>
                ) : null}
                {v.d3 ? (
                  <div
                    style={{
                      height: '900px',
                      overflow: 'auto',
                      padding: '24px 16px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '24px',
                      boxSizing: 'border-box',
                    }}
                  >
                    <div
                      style={css(
                        `background: #FFFFFF url(${media.agreementPaper}) top center / 100% 100% no-repeat; width: 794px; height: 1123px; margin: 0 auto; box-shadow: 0 2px 10px rgba(0,0,0,0.35); position: relative; overflow: hidden; font-family: Lato, sans-serif; flex: none; ${v.zoomSt ?? ''}`,
                      )}
                    >
                      <div style={{ padding: '168px 68px 170px' }}>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            fontSize: '12px',
                            color: '#4A3A3E',
                            marginBottom: '14px',
                          }}
                        >
                          <span>
                            <strong>Ref:</strong> ZB/LEGAL/IP/2026/0412
                          </span>
                          <span>
                            <strong>Date:</strong> 26 November 2026
                          </span>
                        </div>
                        <div
                          style={{
                            fontSize: '16px',
                            fontWeight: '900',
                            textAlign: 'center',
                            letterSpacing: '0.06em',
                            color: '#1F1A1B',
                            margin: '0 0 4px',
                          }}
                        >
                          INTELLECTUAL PROPERTY ASSIGNMENT AGREEMENT
                        </div>
                        <div style={{ textAlign: 'center', fontSize: '12px', color: '#666666', marginBottom: '16px' }}>
                          Zebrold International Holdings Limited and Rahul Kumar
                        </div>
                        <p style={{ margin: '0 0 10px', fontSize: '13px', lineHeight: '1.62', color: '#1F1A1B' }}>
                          <strong>1. Work product.</strong> “Work Product” means every invention, design, drawing,
                          process, improvement, software, document, data, test method and know-how that you create,
                          alone or with others, during your employment, using company time, tools, information or
                          premises, or that relates to the company's business of rail vehicles, mobility and
                          engineering.
                        </p>
                        <p style={{ margin: '0 0 10px', fontSize: '13px', lineHeight: '1.62', color: '#1F1A1B' }}>
                          <strong>2. Ownership.</strong> All Work Product and all intellectual property rights in it,
                          including patents, designs, copyright and trade secrets, belong to Zebrold IHL from the moment
                          they are created. To the extent any right does not pass automatically, you assign it to
                          Zebrold IHL now, worldwide, for its full term, for no extra payment.
                        </p>
                        <p style={{ margin: '0 0 10px', fontSize: '13px', lineHeight: '1.62', color: '#1F1A1B' }}>
                          <strong>3. Disclosure.</strong> You will tell your manager promptly about any Work Product and
                          keep clear, dated records of it in company systems.
                        </p>
                        <p style={{ margin: '0 0 10px', fontSize: '13px', lineHeight: '1.62', color: '#1F1A1B' }}>
                          <strong>4. Moral rights.</strong> As far as law allows, you agree not to assert moral rights
                          that would stop Zebrold IHL from using, changing or publishing Work Product.
                        </p>
                        <p style={{ margin: '0 0 10px', fontSize: '13px', lineHeight: '1.62', color: '#1F1A1B' }}>
                          <strong>5. Help with filings.</strong> During and after your employment you will sign
                          documents and give reasonable help so Zebrold IHL can register and protect its rights. The
                          company pays any costs.
                        </p>
                      </div>
                      <div
                        style={{
                          position: 'absolute',
                          right: '68px',
                          bottom: '168px',
                          fontSize: '10.5px',
                          color: '#8A7A7E',
                        }}
                      >
                        Page 1 of 2
                      </div>
                    </div>
                    <div
                      style={css(
                        `background: #FFFFFF url(${media.agreementPaper}) top center / 100% 100% no-repeat; width: 794px; height: 1123px; margin: 0 auto; box-shadow: 0 2px 10px rgba(0,0,0,0.35); position: relative; overflow: hidden; font-family: Lato, sans-serif; flex: none; ${v.zoomSt ?? ''}`,
                      )}
                    >
                      <div style={{ padding: '168px 68px 170px' }}>
                        <p style={{ margin: '0 0 10px', fontSize: '13px', lineHeight: '1.62', color: '#1F1A1B' }}>
                          <strong>6. Prior inventions.</strong> Inventions you made before joining remain yours if
                          listed below. If you use one in your work, you give Zebrold IHL a free, permanent licence to
                          use it.
                        </p>
                        <div
                          style={{
                            border: '1px solid #E5E5E5',
                            borderRadius: '6px',
                            padding: '10px 12px',
                            fontSize: '12.5px',
                            marginBottom: '10px',
                          }}
                        >
                          <strong>Prior inventions declared:</strong> None
                        </div>
                        <p style={{ margin: '0 0 10px', fontSize: '13px', lineHeight: '1.62', color: '#1F1A1B' }}>
                          <strong>7. Open source and third-party code.</strong> You will not add open-source or
                          third-party material to company products without approval under the company's software policy.
                        </p>
                        <p style={{ margin: '0 0 10px', fontSize: '13px', lineHeight: '1.62', color: '#1F1A1B' }}>
                          <strong>8. Survival.</strong> This agreement continues after your employment ends, for
                          whatever reason.
                        </p>
                        <p style={{ margin: '0 0 10px', fontSize: '13px', lineHeight: '1.62', color: '#1F1A1B' }}>
                          <strong>9. Law.</strong> This agreement is governed by the laws of India. Courts at Hyderabad
                          have jurisdiction.
                        </p>
                        <div
                          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginTop: '22px' }}
                        >
                          <div>
                            <div
                              style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '0.1em', color: '#7B2D36' }}
                            >
                              EMPLOYEE
                            </div>
                            {v.sig3On ? (
                              <div
                                style={{
                                  fontFamily: "'Brush Script MT', 'Segoe Script', cursive",
                                  fontSize: '26px',
                                  color: '#1E2A5A',
                                  height: '40px',
                                }}
                              >
                                {v.s3Name}
                              </div>
                            ) : null}
                            {v.sig3Off ? <div style={{ height: '40px', borderBottom: '1px solid #9A8A8E' }} /> : null}
                            <div style={{ fontSize: '12px', marginTop: '4px' }}>
                              <strong>Rahul Kumar</strong>
                            </div>
                            {v.sig3On ? (
                              <div style={{ fontSize: '11px', color: '#1E6B45', fontWeight: '700' }}>{v.s3When}</div>
                            ) : null}
                          </div>
                          <div>
                            <div
                              style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '0.1em', color: '#7B2D36' }}
                            >
                              FOR ZEBROLD INTERNATIONAL HOLDINGS LIMITED
                            </div>
                            <div
                              style={{
                                fontFamily: "'Brush Script MT', 'Segoe Script', cursive",
                                fontSize: '24px',
                                color: '#1E2A5A',
                                height: '40px',
                              }}
                            >
                              Lakshmi Venkataraman
                            </div>
                            <div style={{ fontSize: '12px', marginTop: '4px' }}>
                              <strong>Lakshmi Venkataraman</strong>
                              <br />
                              <span style={{ color: '#666666' }}>Director – Human Resources</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        style={{
                          position: 'absolute',
                          right: '68px',
                          bottom: '168px',
                          fontSize: '10.5px',
                          color: '#8A7A7E',
                        }}
                      >
                        Page 2 of 2
                      </div>
                    </div>
                    <div
                      style={{
                        textAlign: 'center',
                        color: 'rgba(255,255,255,0.3)',
                        fontSize: '12px',
                        paddingBottom: '6px',
                      }}
                    >
                      End of document
                    </div>
                  </div>
                ) : null}
                {v.d4 ? (
                  <div
                    style={{
                      height: '900px',
                      overflow: 'auto',
                      padding: '24px 16px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '24px',
                      boxSizing: 'border-box',
                    }}
                  >
                    <div
                      style={css(
                        `background: #FFFFFF url(${media.agreementPaper}) top center / 100% 100% no-repeat; width: 794px; height: 1123px; margin: 0 auto; box-shadow: 0 2px 10px rgba(0,0,0,0.35); position: relative; overflow: hidden; font-family: Lato, sans-serif; flex: none; ${v.zoomSt ?? ''}`,
                      )}
                    >
                      <div style={{ padding: '168px 68px 170px' }}>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            fontSize: '12px',
                            color: '#4A3A3E',
                            marginBottom: '14px',
                          }}
                        >
                          <span>
                            <strong>Ref:</strong> ZB/LEGAL/NDA/2026/0412
                          </span>
                          <span>
                            <strong>Date:</strong> 26 November 2026
                          </span>
                        </div>
                        <div
                          style={{
                            fontSize: '16px',
                            fontWeight: '900',
                            textAlign: 'center',
                            letterSpacing: '0.06em',
                            color: '#1F1A1B',
                            margin: '0 0 4px',
                          }}
                        >
                          CONFIDENTIALITY, PRIVACY AND DATA PROTECTION AGREEMENT
                        </div>
                        <div style={{ textAlign: 'center', fontSize: '12px', color: '#666666', marginBottom: '16px' }}>
                          Zebrold International Holdings Limited and Rahul Kumar
                        </div>
                        <p style={{ margin: '0 0 10px', fontSize: '13px', lineHeight: '1.62', color: '#1F1A1B' }}>
                          <strong>1. Confidential information.</strong> This covers all non-public information about
                          Zebrold IHL, its group companies, customers, suppliers and employees, including drawings,
                          specifications, test results, prices, contracts, plans, source code, passwords and personal
                          data, in any form.
                        </p>
                        <p style={{ margin: '0 0 10px', fontSize: '13px', lineHeight: '1.62', color: '#1F1A1B' }}>
                          <strong>2. Your duties.</strong> You will use confidential information only for your work,
                          keep it secure, share it only with colleagues who need it, and never copy it to personal
                          devices, personal email or cloud storage, or post it on social media.
                        </p>
                        <p style={{ margin: '0 0 10px', fontSize: '13px', lineHeight: '1.62', color: '#1F1A1B' }}>
                          <strong>3. Exceptions.</strong> Information that is already public through no fault of yours,
                          or that the law or a court requires you to disclose (after telling the company where allowed),
                          is not covered.
                        </p>
                        <p style={{ margin: '0 0 10px', fontSize: '13px', lineHeight: '1.62', color: '#1F1A1B' }}>
                          <strong>4. Company property.</strong> When you leave, or whenever asked, you will return all
                          laptops, ID cards, documents and data, and delete any company information you hold, confirming
                          this in writing.
                        </p>
                      </div>
                      <div
                        style={{
                          position: 'absolute',
                          right: '68px',
                          bottom: '168px',
                          fontSize: '10.5px',
                          color: '#8A7A7E',
                        }}
                      >
                        Page 1 of 2
                      </div>
                    </div>
                    <div
                      style={css(
                        `background: #FFFFFF url(${media.agreementPaper}) top center / 100% 100% no-repeat; width: 794px; height: 1123px; margin: 0 auto; box-shadow: 0 2px 10px rgba(0,0,0,0.35); position: relative; overflow: hidden; font-family: Lato, sans-serif; flex: none; ${v.zoomSt ?? ''}`,
                      )}
                    >
                      <div style={{ padding: '168px 68px 170px' }}>
                        <p style={{ margin: '0 0 10px', fontSize: '13px', lineHeight: '1.62', color: '#1F1A1B' }}>
                          <strong>5. Your personal data.</strong> Under India's Digital Personal Data Protection Act,
                          2023, you consent to Zebrold IHL processing your personal data, including identity, contact,
                          bank, health and attendance details, for employment, payroll, statutory filings, insurance,
                          safety and security. Data is stored securely in India and Germany and kept only as long as the
                          law requires.
                        </p>
                        <p style={{ margin: '0 0 10px', fontSize: '13px', lineHeight: '1.62', color: '#1F1A1B' }}>
                          <strong>6. Monitoring.</strong> Company email, systems, portals, CCTV and access gates are
                          monitored for security and safety. Do not expect privacy on company systems.
                        </p>
                        <p style={{ margin: '0 0 10px', fontSize: '13px', lineHeight: '1.62', color: '#1F1A1B' }}>
                          <strong>7. Colleagues' and customers' data.</strong> You will handle other people's personal
                          data only as your role needs, and report any loss or leak to IT within 1 hour.
                        </p>
                        <p style={{ margin: '0 0 10px', fontSize: '13px', lineHeight: '1.62', color: '#1F1A1B' }}>
                          <strong>8. Duration.</strong> Your confidentiality duties last during employment and for 3
                          years after it ends; for trade secrets and personal data they last as long as the information
                          stays confidential.
                        </p>
                        <p style={{ margin: '0 0 10px', fontSize: '13px', lineHeight: '1.62', color: '#1F1A1B' }}>
                          <strong>9. Breach.</strong> A breach can lead to disciplinary action up to dismissal, and to
                          the company seeking damages and court orders.
                        </p>
                        <div
                          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginTop: '22px' }}
                        >
                          <div>
                            <div
                              style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '0.1em', color: '#7B2D36' }}
                            >
                              EMPLOYEE
                            </div>
                            {v.sig4On ? (
                              <div
                                style={{
                                  fontFamily: "'Brush Script MT', 'Segoe Script', cursive",
                                  fontSize: '26px',
                                  color: '#1E2A5A',
                                  height: '40px',
                                }}
                              >
                                {v.s4Name}
                              </div>
                            ) : null}
                            {v.sig4Off ? <div style={{ height: '40px', borderBottom: '1px solid #9A8A8E' }} /> : null}
                            <div style={{ fontSize: '12px', marginTop: '4px' }}>
                              <strong>Rahul Kumar</strong>
                            </div>
                            {v.sig4On ? (
                              <div style={{ fontSize: '11px', color: '#1E6B45', fontWeight: '700' }}>{v.s4When}</div>
                            ) : null}
                          </div>
                          <div>
                            <div
                              style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '0.1em', color: '#7B2D36' }}
                            >
                              FOR ZEBROLD INTERNATIONAL HOLDINGS LIMITED
                            </div>
                            <div
                              style={{
                                fontFamily: "'Brush Script MT', 'Segoe Script', cursive",
                                fontSize: '24px',
                                color: '#1E2A5A',
                                height: '40px',
                              }}
                            >
                              Lakshmi Venkataraman
                            </div>
                            <div style={{ fontSize: '12px', marginTop: '4px' }}>
                              <strong>Lakshmi Venkataraman</strong>
                              <br />
                              <span style={{ color: '#666666' }}>Director – Human Resources</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        style={{
                          position: 'absolute',
                          right: '68px',
                          bottom: '168px',
                          fontSize: '10.5px',
                          color: '#8A7A7E',
                        }}
                      >
                        Page 2 of 2
                      </div>
                    </div>
                    <div
                      style={{
                        textAlign: 'center',
                        color: 'rgba(255,255,255,0.3)',
                        fontSize: '12px',
                        paddingBottom: '6px',
                      }}
                    >
                      End of document
                    </div>
                  </div>
                ) : null}
                {v.isForms ? (
                  <div
                    style={{
                      height: '900px',
                      overflow: 'auto',
                      padding: '24px 16px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '24px',
                      boxSizing: 'border-box',
                    }}
                  >
                    <div
                      style={css(
                        `background: #FFFFFF url(${media.agreementPaper}) top center / 100% 100% no-repeat; width: 794px; height: 1123px; margin: 0 auto; box-shadow: 0 2px 10px rgba(0,0,0,0.35); position: relative; overflow: hidden; font-family: Lato, sans-serif; flex: none; ${v.zoomSt ?? ''}`,
                      )}
                    >
                      <div style={{ padding: '160px 64px 170px' }}>
                        <div
                          style={{
                            fontSize: '16px',
                            fontWeight: '900',
                            textAlign: 'center',
                            letterSpacing: '0.06em',
                            color: '#1F1A1B',
                            margin: '0 0 4px',
                          }}
                        >
                          JOINING FORMS
                        </div>
                        <div style={{ textAlign: 'center', fontSize: '12px', color: '#666666', marginBottom: '12px' }}>
                          Ref: ZB/TA/JF/2026/0412 · {v.fProg} · prefilled from your application, check and correct
                        </div>
                        <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap', marginBottom: '12px' }}>
                          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                            {v.fts.map((x, ix) => (
                              <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                                {x.label}
                              </button>
                            ))}
                          </div>
                        </div>
                        <div
                          style={{
                            fontSize: '14.5px',
                            fontWeight: '900',
                            color: '#7B2D36',
                            letterSpacing: '0.04em',
                            textTransform: 'uppercase',
                          }}
                        >
                          {v.fTitle}
                        </div>
                        <div style={{ fontSize: '12px', color: '#4A3A3E', margin: '2px 0 10px', lineHeight: '1.5' }}>
                          {v.fNote}
                        </div>
                        <div
                          style={{
                            display: 'grid',
                            gridTemplateColumns: '1fr 1fr',
                            gap: '8px 16px',
                            borderTop: '1px solid #E5E5E5',
                            paddingTop: '10px',
                          }}
                        >
                          {v.fields.map((f, ix) => (
                            <label
                              key={ix}
                              style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '2px',
                                fontSize: '10.5px',
                                fontWeight: '900',
                                color: '#666666',
                                letterSpacing: '0.04em',
                              }}
                            >
                              <span>{f.l}</span>
                              <input
                                value={f.v ?? ''}
                                onInput={f.on}
                                style={{
                                  border: 'none',
                                  borderBottom: '1px solid #B9AEB1',
                                  padding: '4px 0',
                                  font: '700 13px Lato, sans-serif',
                                  color: '#1E2A5A',
                                  background: 'transparent',
                                  outline: 'none',
                                }}
                              />
                            </label>
                          ))}
                        </div>
                        {v.bankWarn ? (
                          <div
                            style={{
                              padding: '10px 12px',
                              borderRadius: '8px',
                              background: '#FBE9E7',
                              color: '#A3261F',
                              fontSize: '13px',
                              fontWeight: '700',
                              marginTop: '10px',
                            }}
                          >
                            Account numbers do not match.
                          </div>
                        ) : null}{' '}
                        {v.isBank ? (
                          <label
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '10px',
                              border: '1.5px dashed #D9D9D9',
                              borderRadius: '8px',
                              padding: '10px',
                              fontSize: '12px',
                              color: '#666666',
                              marginTop: '12px',
                            }}
                          >
                            ⬆<span style={{ flex: '1' }}>Cancelled cheque or passbook first page · {v.chq}</span>
                            <input type="file" onChange={v.onChq} style={{ fontSize: '11px' }} />
                          </label>
                        ) : null}
                        <div style={{ marginTop: '16px', display: 'flex', gap: '10px', alignItems: 'center' }}>
                          {v.fNotDone ? (
                            <button
                              type="button"
                              onClick={v.fSave}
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
                              Save and sign form
                            </button>
                          ) : null}
                          {v.fIsDone ? (
                            <div
                              style={{
                                padding: '10px 12px',
                                borderRadius: '8px',
                                background: '#E7F4EC',
                                color: '#1E6B45',
                                fontWeight: '700',
                                fontSize: '12px',
                              }}
                            >
                              Submitted and signed electronically by Rahul Kumar. You can still correct it until Talent
                              Acquisition verifies it.
                            </div>
                          ) : null}
                        </div>
                      </div>
                      <div
                        style={{
                          position: 'absolute',
                          right: '68px',
                          bottom: '168px',
                          fontSize: '10.5px',
                          color: '#8A7A7E',
                        }}
                      >
                        Form {v.fNum} of 6
                      </div>
                    </div>
                    <div
                      style={{
                        textAlign: 'center',
                        color: 'rgba(255,255,255,0.3)',
                        fontSize: '12px',
                        paddingBottom: '6px',
                      }}
                    >
                      End of document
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Sign · {v.docTitle}</h2>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      gap: '8px',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      marginBottom: '10px',
                    }}
                  >
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Status</span>
                    <span style={css(v.sp)}>{v.st}</span>
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>· sign everything by 3 Dec 2026</span>
                  </div>
                  {v.curOpen ? (
                    <>
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                          gap: '12px',
                          alignItems: 'end',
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
                          Type your full name to sign
                          <input
                            value={v.sig ?? ''}
                            onInput={v.onSig}
                            placeholder="Rahul Kumar"
                            style={{
                              height: '42px',
                              border: '1.5px solid rgba(255,255,255,0.12)',
                              borderRadius: '8px',
                              padding: '0 10px',
                              font: '14px Lato, sans-serif',
                              background: 'rgba(255,255,255,0.065)',
                              color: '#F5ECEE',
                              fontFamily: "'Brush Script MT', 'Segoe Script', cursive",
                              fontSize: '22px',
                            }}
                          />
                        </label>
                        <button
                          type="button"
                          onClick={v.togAg}
                          style={css(
                            `${v.agStyle ?? ''}; height: auto; min-height: 44px; padding: 10px 12px; text-align: left; border-radius: 10px`,
                          )}
                        >
                          {v.agL}
                        </button>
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
                      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '12px' }}>
                        <button
                          type="button"
                          onClick={v.sign}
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
                          {v.signLabel}
                        </button>
                      </div>{' '}
                      {v.isOffer ? (
                        <details style={{ fontSize: '13px', marginTop: '10px' }}>
                          <summary style={{ cursor: 'pointer', fontWeight: '700', color: '#F2B8C1' }}>
                            Decline this offer
                          </summary>
                          <label
                            style={{
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '6px',
                              fontSize: '13px',
                              fontWeight: '700',
                              marginTop: '8px',
                            }}
                          >
                            Reason
                            <textarea
                              value={v.why ?? ''}
                              rows={2}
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
                          </label>
                          <div style={{ marginTop: '8px' }}>
                            <button
                              type="button"
                              onClick={v.decline}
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
                              Decline offer
                            </button>
                          </div>
                        </details>
                      ) : null}
                    </>
                  ) : null}{' '}
                  {v.curSigned ? (
                    <>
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
                        {v.curWhen}. A signed copy has been emailed to you and to Talent Acquisition.
                      </div>
                      <div style={{ marginTop: '10px' }}>
                        <button
                          type="button"
                          onClick={v.goNext}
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
                          {v.nextLabel}
                        </button>
                      </div>
                    </>
                  ) : null}{' '}
                  {v.isForms ? (
                    <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>
                      Fill and sign each joining form in the viewer above. {v.fProg}.
                    </div>
                  ) : null}{' '}
                  {v.declined ? (
                    <>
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
                        You declined this offer. Talent Acquisition has been told.
                      </div>
                      <div style={{ marginTop: '8px' }}>
                        <button
                          type="button"
                          onClick={v.undo}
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
                          Undo (demo)
                        </button>
                      </div>
                    </>
                  ) : null}{' '}
                  {v.allDone ? (
                    <div
                      style={{
                        padding: '10px 12px',
                        borderRadius: '8px',
                        background: 'rgba(43,172,118,0.16)',
                        color: '#5FD49B',
                        fontSize: '13px',
                        fontWeight: '700',
                        marginTop: '12px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '10px',
                        flexWrap: 'wrap',
                      }}
                    >
                      <span>All agreements are signed and joining forms submitted.</span>
                      <Link
                        to="/careers/documents"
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
                        Next: upload joining documents →
                      </Link>
                    </div>
                  ) : null}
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Overview</h2>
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
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Role</span>
                    <strong style={{ fontSize: '13px', textAlign: 'right' }}>Quality Engineer · E1</strong>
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
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>CTC</span>
                    <strong style={{ fontSize: '13px', textAlign: 'right' }}>₹7,20,000 a year</strong>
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
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Joining</span>
                    <strong style={{ fontSize: '13px', textAlign: 'right' }}>4 January 2027 · Hyderabad</strong>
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
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Reports to</span>
                    <strong style={{ fontSize: '13px', textAlign: 'right' }}>Meera J.</strong>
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
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Talent Acquisition contact</span>
                    <strong style={{ fontSize: '13px', textAlign: 'right' }}>Lakshmi Venkataraman</strong>
                  </div>
                </section>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Onboarding steps</h2>
                  </div>
                  {v.next.map((n, ix) => (
                    <div key={ix} style={{ display: 'flex', gap: '10px', alignItems: 'center', padding: '8px 0' }}>
                      <span style={css(n.dot)} />
                      <span style={{ fontSize: '13.5px' }}>{n.t}</span>
                    </div>
                  ))}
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Questions about your offer?</h2>
                  </div>
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>
                    Ask Talent Acquisition about salary, joining date, agreements or relocation. Answers come within 1
                    working day.
                  </div>
                  <textarea
                    value={v.q ?? ''}
                    rows={2}
                    onInput={v.onQ}
                    placeholder="Type your question"
                    style={{
                      border: '1.5px solid rgba(255,255,255,0.12)',
                      borderRadius: '8px',
                      padding: '10px',
                      font: '14px Lato, sans-serif',
                      background: 'rgba(255,255,255,0.065)',
                      color: '#F5ECEE',
                      marginTop: '8px',
                    }}
                  />
                  <div style={{ marginTop: '8px' }}>
                    <button
                      type="button"
                      onClick={v.ask}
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
                      Send to Talent Acquisition
                    </button>
                  </div>
                  {v.hasQ ? (
                    <>
                      {v.qs.map((x, ix) => (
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
                          <span style={{ fontSize: '13px' }}>{x.x}</span>
                          <span style={{ fontSize: '11.5px', fontWeight: '700', color: '#F2C14E' }}>Sent</span>
                        </div>
                      ))}
                    </>
                  ) : null}
                </section>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Note</h2>
                  </div>
                  <p style={{ margin: '0 0 12px', fontSize: '14px', lineHeight: '1.75', color: '#F5ECEE' }}>
                    Read every document in full before you sign it. Your typed name is a legally valid electronic
                    signature under the Information Technology Act, 2000, and each signed copy is emailed to you and to
                    Talent Acquisition. Sign the offer and all four agreements, and submit your joining forms, before 3
                    December 2026.
                  </p>
                  <p style={{ margin: '0 0 12px', fontSize: '14px', lineHeight: '1.75', color: '#F5ECEE' }}>
                    Check that the details in every form match your ID and bank records exactly. Upload clear copies of
                    your joining documents within seven days of accepting, and bring the originals on your first day. If
                    anything in these documents is wrong, tell Talent Acquisition at once through Questions about your
                    offer, before you sign.
                  </p>
                  <p style={{ fontSize: '14px', lineHeight: '1.75', color: '#F5ECEE', margin: '0' }}>
                    Please do not resign from your current job until Talent Acquisition has confirmed your documents,
                    unless you are comfortable with the conditions in the offer.
                  </p>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Warning</h2>
                  </div>
                  <div style={{ borderLeft: '4px solid #F38B99', paddingLeft: '14px' }}>
                    <p style={{ margin: '0 0 12px', fontSize: '14px', lineHeight: '1.75', color: '#F5ECEE' }}>
                      These documents are personal and confidential. Do not share them, or your salary details, on
                      social media or with anyone outside your family and advisers. Sign only with the name on your ID
                      documents, and give only a bank account in your own name for your salary.
                    </p>
                    <p style={{ margin: '0 0 12px', fontSize: '14px', lineHeight: '1.75', color: '#F5ECEE' }}>
                      Uploading edited, false or partial documents, or a serious mismatch found in the background check
                      or medical, can lead to the offer being withdrawn or your employment ending without notice.
                    </p>
                    <p style={{ fontSize: '14px', lineHeight: '1.75', color: '#F5ECEE', margin: '0' }}>
                      <strong style={{ color: '#F38B99' }}>Fraud warning:</strong> Zebrold IHL never asks candidates for
                      money. Offers and agreements are issued only through this portal and from an @zebrold.in or
                      @zebrold.de address. If anyone asks you for a fee, report it to info@zebrold.de.
                    </p>
                  </div>
                </section>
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
                    {
                      'Ask a question about offer & joining agreements and get an answer in the portal chat. Most questions are answered the same day.'
                    }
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
