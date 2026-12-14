import { Component } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import { css } from '../../lib/css.js';
import { hiringFlow } from '../../lib/hiringFlow.js';
import { Rail, Sidebar, TopBar } from '../../components/shell/HR.jsx';

export default class HRDocVerifyDesktop extends Component {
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
    this.state = { c: 0, d: 17, over: {}, why: '', err: '', f: 'All', note: '' };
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

    const D = {
      docs: [
        ['Identity & KYC', 'Aadhaar card', true, 'Front and back, clear colour scan'],
        ['Identity & KYC', 'PAN card', true, 'Needed for salary and tax'],
        ['Identity & KYC', 'Passport', false, 'If you have one'],
        ['Identity & KYC', 'Address proof', true, 'Utility bill or rent agreement, less than 3 months old'],
        ['Identity & KYC', 'Passport-size photographs', true, 'Two recent photos, white background'],
        ['Statutory forms', 'Form 2 · PF nomination & declaration', true, 'EPF nominee details, signed'],
        ['Statutory forms', 'Form 11 · PF declaration', true, 'Previous PF / UAN details, signed'],
        ['Statutory forms', 'Form F · Gratuity nomination', true, 'Signed by you and two witnesses'],
        ['Statutory forms', 'Form 12BB · Tax declaration', false, 'Rent, insurance and investment proofs'],
        ['Education', '10th certificate', true, 'Secondary school certificate'],
        ['Education', '12th / Diploma certificate', true, 'Higher secondary or diploma'],
        ['Education', 'Degree certificate', true, 'Provisional or final degree'],
        ['Education', 'Mark sheets · all semesters', true, 'One PDF with every semester'],
        ['Work experience', 'Relieving letter', true, 'From your last employer'],
        ['Work experience', 'Experience letters', true, 'All previous employers'],
        ['Work experience', 'Last 3 months payslips', true, 'From your last employer'],
        ['Work experience', 'Form 16 · last employer', false, 'For the current financial year'],
        ['Bank & other', 'Cancelled cheque / bank passbook', true, 'Account in your own name'],
        ['Bank & other', 'Medical fitness certificate', true, 'From a registered doctor'],
        ['Bank & other', 'Background verification consent', true, 'Signed consent form'],
        ['Bank & other', 'Signed offer letter', true, 'Every page signed'],
      ],
      cands: [
        {
          n: 'Rahul Kumar',
          role: 'Quality engineer · JB-1024',
          offer: 'Accepted 27 Nov',
          join: '4 Jan 2027',
          docs: [
            ['Verified', 'Aadhaar_RahulKumar.pdf', '5 Dec', ''],
            ['Verified', 'PAN_RahulKumar.pdf', '5 Dec', ''],
            ['Verified', 'Passport_RahulKumar.pdf', '5 Dec', ''],
            ['Verified', 'Electricity_bill_Nov.pdf', '5 Dec', ''],
            ['Verified', 'Photos_RahulKumar.jpg', '5 Dec', ''],
            ['Verified', 'Form2_PF_nomination.pdf', '6 Dec', ''],
            ['Pending', 'Form11_PF_declaration.pdf', '6 Dec', ''],
            ['Pending', 'FormF_gratuity.pdf', '6 Dec', ''],
            ['Not uploaded', '', '', ''],
            ['Verified', 'SSC_certificate.pdf', '5 Dec', ''],
            ['Verified', 'HSC_certificate.pdf', '5 Dec', ''],
            ['Verified', 'BTech_degree.pdf', '5 Dec', ''],
            ['Pending', 'BTech_marksheets.pdf', '5 Dec', ''],
            ['Verified', 'Relieving_letter_AutoParts.pdf', '6 Dec', ''],
            ['Verified', 'Experience_letters.pdf', '6 Dec', ''],
            ['Verified', 'Payslips_Sep_Nov.pdf', '6 Dec', ''],
            ['Not uploaded', '', '', ''],
            [
              'Re-upload Required',
              'Cancelled_cheque.jpg',
              '6 Dec',
              'The cheque image is blurred. Upload a clear scan of the cancelled cheque.',
            ],
            ['Pending', 'Medical_fitness.pdf', '7 Dec', ''],
            ['Verified', 'BGV_consent.pdf', '6 Dec', ''],
            ['Verified', 'Offer_signed.pdf', '27 Nov', ''],
          ],
        },
        {
          n: 'Leena F.',
          role: 'CAD designer · JB-1025',
          offer: 'Accepted 20 Nov',
          join: '15 Dec 2026',
          docs: [
            ['Verified', 'Aadhaar_LeenaF.pdf', '1 Dec', ''],
            ['Verified', 'PAN_LeenaF.pdf', '1 Dec', ''],
            ['Verified', 'Passport_LeenaF.pdf', '1 Dec', ''],
            ['Verified', 'Electricity_bill_Nov.pdf', '1 Dec', ''],
            ['Verified', 'Photos_LeenaF.jpg', '1 Dec', ''],
            ['Verified', 'Form2_PF_nomination.pdf', '1 Dec', ''],
            ['Verified', 'Form11_PF_declaration.pdf', '1 Dec', ''],
            ['Verified', 'FormF_gratuity.pdf', '1 Dec', ''],
            ['Verified', 'Form12BB_2026.pdf', '1 Dec', ''],
            ['Verified', 'SSC_certificate.pdf', '1 Dec', ''],
            ['Verified', 'HSC_certificate.pdf', '1 Dec', ''],
            ['Verified', 'BTech_degree.pdf', '1 Dec', ''],
            ['Verified', 'BTech_marksheets.pdf', '1 Dec', ''],
            ['Verified', 'Relieving_letter_AutoParts.pdf', '1 Dec', ''],
            ['Verified', 'Experience_letters.pdf', '1 Dec', ''],
            ['Verified', 'Payslips_Sep_Nov.pdf', '1 Dec', ''],
            ['Verified', 'Form16_FY26.pdf', '1 Dec', ''],
            ['Verified', 'Cancelled_cheque.jpg', '1 Dec', ''],
            ['Verified', 'Medical_fitness.pdf', '1 Dec', ''],
            ['Verified', 'BGV_consent.pdf', '1 Dec', ''],
            ['Verified', 'Offer_signed.pdf', '1 Dec', ''],
          ],
        },
        {
          n: 'Jonas M.',
          role: 'Electrical design engineer · JB-1027',
          offer: 'Sent 6 Dec',
          join: '1 Feb 2027',
          docs: [
            ['Verified', 'Aadhaar_JonasM.pdf', '7 Dec', ''],
            ['Pending', 'PAN_JonasM.pdf', '7 Dec', ''],
            ['Pending', 'Passport_JonasM.pdf', '7 Dec', ''],
            ['Pending', 'Electricity_bill_Nov.pdf', '7 Dec', ''],
            ['Pending', 'Photos_JonasM.jpg', '7 Dec', ''],
            ['Not uploaded', '', '', ''],
            ['Not uploaded', '', '', ''],
            ['Not uploaded', '', '', ''],
            ['Not uploaded', '', '', ''],
            ['Pending', 'SSC_certificate.pdf', '7 Dec', ''],
            ['Pending', 'HSC_certificate.pdf', '7 Dec', ''],
            ['Pending', 'BTech_degree.pdf', '7 Dec', ''],
            ['Pending', 'BTech_marksheets.pdf', '7 Dec', ''],
            ['Not uploaded', '', '', ''],
            ['Not uploaded', '', '', ''],
            ['Not uploaded', '', '', ''],
            ['Not uploaded', '', '', ''],
            ['Not uploaded', '', '', ''],
            ['Not uploaded', '', '', ''],
            ['Pending', 'BGV_consent.pdf', '7 Dec', ''],
            ['Not uploaded', '', '', ''],
          ],
        },
      ],
    };
    const st = (ci, di) => s.over[ci + '-' + di] || D.cands[ci].docs[di];
    const C = D.cands[s.c];
    const req = D.docs.map((d, i) => [d, i]).filter(([d]) => d[2]);
    const cnt = (ci, v) => D.docs.filter((d, i) => st(ci, i)[0] === v).length;
    const reqOk = (ci) => D.docs.every((d, i) => !d[2] || st(ci, i)[0] === 'Verified');
    const setDoc = (v, reason) => {
      const cur = st(s.c, s.d);
      this.setState({
        over: Object.assign({}, s.over, { [s.c + '-' + s.d]: [v, cur[1], cur[2], reason || ''] }),
        why: '',
        err: '',
        note:
          v === 'Verified' ? D.docs[s.d][1] + ' verified.' : 'Re-upload requested · the candidate sees your reason.',
      });
    };
    const groups = [];
    D.docs.forEach((d, i) => {
      const x = st(s.c, i);
      if (s.f !== 'All' && x[0] !== s.f) return;
      let g = groups.find((y) => y.g === d[0]);
      if (!g) {
        g = { g: d[0], items: [] };
        groups.push(g);
      }
      g.items.push({
        name: d[1],
        req: d[2] ? 'Required' : 'Optional',
        file: x[1] || 'Not uploaded yet',
        st: x[0],
        sp: pill(x[0] === 'Not uploaded' ? 'Not started' : x[0]),
        pick: () => this.setState({ d: i, why: '', err: '', note: '' }),
        rowSt:
          'display: grid; grid-template-columns: 1.5fr 1.3fr 0.9fr auto; gap: 10px; align-items: center; padding: 10px 8px; border-radius: 18px; cursor: pointer; ' +
          (i === s.d
            ? 'background: rgba(255,255,255,0.065); outline: 1.5px solid #7B2D36'
            : 'border-bottom: 1px solid #F4EEEF'),
        sel: i === s.d,
      });
    });
    groups.forEach((g) => {
      const all = D.docs.filter((d) => d[0] === g.g).map((d) => D.docs.indexOf(d));
      g.n = all.filter((i) => st(s.c, i)[0] === 'Verified').length + ' of ' + all.length + ' verified';
    });
    const x = st(s.c, s.d),
      dd = D.docs[s.d];
    const ver = cnt(s.c, 'Verified');
    return {
      cands: D.cands.map((c, i) => {
        const v = cnt(i, 'Verified');
        return {
          n: c.n,
          role: c.role,
          prog: v + ' of ' + D.docs.length + ' verified',
          bar:
            'height: 6px; border-radius: 999px; background: ' +
            (reqOk(i) ? '#2BAC76' : '#7B2D36') +
            '; width: ' +
            Math.round((v / D.docs.length) * 100) +
            '%',
          flag: reqOk(i)
            ? 'Ready for credentials'
            : cnt(i, 'Pending') +
              ' to check · ' +
              cnt(i, 'Re-upload Required') +
              ' re-upload · ' +
              cnt(i, 'Not uploaded') +
              ' missing',
          pick: () => this.setState({ c: i, d: 0, why: '', err: '', note: '' }),
          style:
            'text-align: left; cursor: pointer; border-radius: 18px; padding: 14px; font: inherit; color: inherit; background: linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16)); flex: 1 1 240px; display: flex; flex-direction: column; gap: 6px; border: ' +
            (i === s.c ? '2px solid #7B2D36' : '1px solid #E5E5E5'),
        };
      }),
      cName: C.n,
      cMeta: C.role + ' · offer ' + C.offer + ' · joining ' + C.join,
      k1: String(ver),
      k2: String(cnt(s.c, 'Pending')),
      k3: String(cnt(s.c, 'Re-upload Required')),
      k4: String(cnt(s.c, 'Not uploaded')),
      filters: ['All', 'Pending', 'Verified', 'Re-upload Required', 'Not uploaded'].map((v) => ({
        label: v,
        pick: () => this.setState({ f: v }),
        style: chip(s.f === v),
      })),
      groups,
      none: groups.length === 0,
      dName: dd[1],
      dGroup: dd[0] + ' · ' + (dd[2] ? 'Required' : 'Optional'),
      dHint: dd[3],
      dFile: x[1] || 'Nothing uploaded yet',
      dDate: x[2] ? 'Uploaded ' + x[2] : 'Waiting for the candidate',
      dSt: x[0],
      dSp: pill(x[0] === 'Not uploaded' ? 'Not started' : x[0]),
      hasFile: !!x[1],
      noFile: !x[1],
      hasWhy: !!x[3],
      dWhy: x[3],
      why: s.why,
      onWhy: (e) => this.setState({ why: val(e), err: '' }),
      verify: () => setDoc('Verified'),
      reup: () =>
        s.why.trim()
          ? setDoc('Re-upload Required', s.why.trim())
          : this.setState({ err: 'Tell the candidate why it must be re-uploaded.' }),
      remind: () => this.setState({ note: 'Reminder sent to ' + C.n + ' for ' + dd[1] + '.' }),
      verifyAll: () => {
        const o = Object.assign({}, s.over);
        D.docs.forEach((d, i) => {
          const y = st(s.c, i);
          if (y[0] === 'Pending') o[s.c + '-' + i] = ['Verified', y[1], y[2], ''];
        });
        this.setState({ over: o, note: 'All pending documents for ' + C.n + ' marked verified.' });
      },
      err: s.err,
      errOn: !!s.err,
      note: s.note,
      noteOn: !!s.note,
      ready: reqOk(s.c),
      notReady: !reqOk(s.c),
      readyText: 'All required documents for ' + C.n + ' are verified. You can now generate employee credentials.',
      left:
        req.filter(([d, i]) => st(s.c, i)[0] !== 'Verified').length +
        ' required documents still to clear before credentials',
    };
  }
  renderVals() {
    const v = hiringFlow.hook(this, this.__rv ? this.__rv() : {}, 'HrDocVerify', false);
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
        <TopBar active="DocVerify" />
        <div style={{ flex: '1', display: 'flex', flexWrap: 'wrap', padding: '0 8px 8px 0', minHeight: '0' }}>
          <Rail active="DocVerify" v={v} />
          <Sidebar active="DocVerify" v={v} />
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
                <span style={{ fontSize: '22px', fontWeight: '900' }}>Document Verification</span>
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
                    Document Verification
                  </h1>
                  <div style={{ fontSize: '13px', color: '#B9A6AA', marginTop: '4px' }}>
                    Open a candidate to check every joining document: KYC, PF forms, education, experience, bank and
                    more
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <Link
                    to="/hr/offers"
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
                    Offer letters
                  </Link>
                  <Link
                    to="/hr/credentials"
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
                    Employee credentials
                  </Link>
                </div>
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
                  gap: '16px',
                  alignItems: 'stretch',
                }}
              >
                <div
                  style={{
                    background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '18px',
                    boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
                    padding: '16px 18px',
                  }}
                >
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Candidates in onboarding</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    3
                  </div>
                  <div style={{ fontSize: '12px', color: '#B9A6AA', fontWeight: '700', marginTop: '4px' }} />
                </div>
                <div
                  style={{
                    background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '18px',
                    boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
                    padding: '16px 18px',
                  }}
                >
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Documents to check</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    13
                  </div>
                  <div style={{ fontSize: '12px', color: '#F2C14E', fontWeight: '700', marginTop: '4px' }}>
                    Across all candidates
                  </div>
                </div>
                <div
                  style={{
                    background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '18px',
                    boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
                    padding: '16px 18px',
                  }}
                >
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Re-upload requested</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    1
                  </div>
                  <div style={{ fontSize: '12px', color: '#F38B99', fontWeight: '700', marginTop: '4px' }}>
                    Rahul Kumar · bank
                  </div>
                </div>
                <div
                  style={{
                    background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '18px',
                    boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
                    padding: '16px 18px',
                  }}
                >
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Ready for credentials</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    1
                  </div>
                  <div style={{ fontSize: '12px', color: '#5FD49B', fontWeight: '700', marginTop: '4px' }}>
                    Leena F.
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                {v.cands.map((c, ix) => (
                  <button key={ix} type="button" onClick={c.pick} style={css(c.style)}>
                    <strong style={{ fontSize: '15px' }}>{c.n}</strong>
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{c.role}</span>
                    <div
                      style={{
                        height: '6px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.065)',
                        marginTop: '4px',
                      }}
                    >
                      <div style={css(c.bar)} />
                    </div>
                    <span style={{ fontSize: '12.5px', fontWeight: '700' }}>{c.prog}</span>
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{c.flag}</span>
                  </button>
                ))}
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'minmax(0, 1.6fr) minmax(300px, 1fr)',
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>{v.cName} · joining documents</h2>
                  </div>
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '-4px', marginBottom: '12px' }}>
                    {v.cMeta}
                  </div>
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '12px' }}>
                    <div
                      style={{
                        border: '1px solid rgba(255,255,255,0.12)',
                        borderRadius: '10px',
                        padding: '10px 12px',
                        flex: '1 1 120px',
                      }}
                    >
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Verified</div>
                      <div style={{ fontSize: '20px', fontWeight: '900', color: '#5FD49B', marginTop: '2px' }}>
                        {v.k1}
                      </div>
                    </div>
                    <div
                      style={{
                        border: '1px solid rgba(255,255,255,0.12)',
                        borderRadius: '10px',
                        padding: '10px 12px',
                        flex: '1 1 120px',
                      }}
                    >
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>To check</div>
                      <div style={{ fontSize: '20px', fontWeight: '900', color: '#F2C14E', marginTop: '2px' }}>
                        {v.k2}
                      </div>
                    </div>
                    <div
                      style={{
                        border: '1px solid rgba(255,255,255,0.12)',
                        borderRadius: '10px',
                        padding: '10px 12px',
                        flex: '1 1 120px',
                      }}
                    >
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Re-upload</div>
                      <div style={{ fontSize: '20px', fontWeight: '900', color: '#F38B99', marginTop: '2px' }}>
                        {v.k3}
                      </div>
                    </div>
                    <div
                      style={{
                        border: '1px solid rgba(255,255,255,0.12)',
                        borderRadius: '10px',
                        padding: '10px 12px',
                        flex: '1 1 120px',
                      }}
                    >
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Not uploaded</div>
                      <div style={{ fontSize: '20px', fontWeight: '900', color: '#CDBBBE', marginTop: '2px' }}>
                        {v.k4}
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '10px',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      marginBottom: '6px',
                    }}
                  >
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {v.filters.map((x, ix) => (
                        <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                          {x.label}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={v.verifyAll}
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
                      Verify all pending
                    </button>
                  </div>
                  {v.none ? (
                    <div style={{ fontSize: '12.5px', color: '#B9A6AA', padding: '14px 0' }}>
                      No documents with this status.
                    </div>
                  ) : null}{' '}
                  {v.groups.map((g, ix) => (
                    <div key={ix} style={{ marginTop: '14px' }}>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          padding: '6px 8px',
                          background: 'rgba(255,255,255,0.065)',
                          borderRadius: '8px',
                        }}
                      >
                        <strong style={{ fontSize: '12.5px', letterSpacing: '0.04em' }}>{g.g}</strong>
                        <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{g.n}</span>
                      </div>
                      {g.items.map((r, jx) => (
                        <div key={jx} onClick={r.pick} style={css(r.rowSt)}>
                          <div>
                            <div style={{ fontWeight: '700', fontSize: '13.5px' }}>{r.name}</div>
                            <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{r.req}</div>
                          </div>
                          <span style={{ fontSize: '12.5px', color: '#D9C8CB', overflowWrap: 'anywhere' }}>
                            {r.file}
                          </span>
                          <span>
                            <span style={css(r.sp)}>{r.st}</span>
                          </span>
                          <span style={{ fontSize: '12.5px', fontWeight: '700', color: '#F2B8C1' }}>Inspect ›</span>
                        </div>
                      ))}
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>{v.dName}</h2>
                  </div>
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '-4px' }}>{v.dGroup}</div>
                  <div style={{ fontSize: '12.5px', color: '#D9C8CB', margin: '4px 0 12px' }}>{v.dHint}</div>
                  <div
                    style={{
                      border: '1px dashed #D9C6CA',
                      borderRadius: '18px',
                      padding: '26px 16px',
                      textAlign: 'center',
                      background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                    }}
                  >
                    <div style={{ fontWeight: '700', overflowWrap: 'anywhere' }}>{v.dFile}</div>
                    <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '4px' }}>{v.dDate}</div>
                    {v.hasFile ? (
                      <div style={{ fontSize: '12.5px', fontWeight: '700', color: '#F2B8C1', marginTop: '8px' }}>
                        Open full preview
                      </div>
                    ) : null}
                  </div>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center', margin: '12px 0' }}>
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Status</span>
                    <span style={css(v.dSp)}>{v.dSt}</span>
                  </div>
                  {v.hasWhy ? (
                    <div
                      style={{
                        padding: '10px 12px',
                        borderRadius: '8px',
                        background: 'rgba(201,71,90,0.18)',
                        color: '#F38B99',
                        fontSize: '13px',
                        fontWeight: '700',
                        marginBottom: '10px',
                      }}
                    >
                      Reason sent: {v.dWhy}
                    </div>
                  ) : null}{' '}
                  {v.hasFile ? (
                    <>
                      <label
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '6px',
                          fontSize: '13px',
                          fontWeight: '700',
                        }}
                      >
                        Reason for re-upload (shown to the candidate)
                        <textarea
                          value={v.why ?? ''}
                          rows={2}
                          placeholder="For example: page 2 is missing"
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
                      <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
                        <button
                          type="button"
                          onClick={v.verify}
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
                          Mark verified
                        </button>
                        <button
                          type="button"
                          onClick={v.reup}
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
                          Re-upload required
                        </button>
                      </div>
                    </>
                  ) : null}{' '}
                  {v.noFile ? (
                    <>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginBottom: '8px' }}>
                        The candidate has not uploaded this document yet.
                      </div>
                      <button
                        type="button"
                        onClick={v.remind}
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
                        Send reminder
                      </button>
                    </>
                  ) : null}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '12px' }}>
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
                    {v.noteOn ? (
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
                        {v.note}
                      </div>
                    ) : null}
                  </div>
                  <div style={{ borderTop: '1px solid rgba(255,255,255,0.12)', marginTop: '14px', paddingTop: '12px' }}>
                    {v.ready ? (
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
                          {v.readyText}
                        </div>
                        <Link
                          to="/hr/credentials"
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
                            marginTop: '8px',
                          }}
                        >
                          Generate credentials
                        </Link>
                      </>
                    ) : null}
                    {v.notReady ? <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{v.left}</div> : null}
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
                      to="/hr/offers"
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
                      Offer Letters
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
                    Ask a question about document verification and get an answer in the portal chat. Most questions are
                    answered the same day.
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
