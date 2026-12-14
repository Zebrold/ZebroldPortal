import { Component } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import { css } from '../../lib/css.js';
import { hiringFlow } from '../../lib/hiringFlow.js';
import { Rail, Sidebar, TopBar } from '../../components/shell/Careers.jsx';

export default class CareersDocsDesktop extends Component {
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
    this.state = { up: {}, f: 'All' };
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
      mine: [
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
    };
    const st = (i) => (s.up[i] ? ['Pending', s.up[i], 'Just now', ''] : D.mine[i]);
    const cnt = (v) => D.docs.filter((d, i) => st(i)[0] === v).length;
    const req = D.docs.map((d, i) => i).filter((i) => D.docs[i][2]);
    const reqV = req.filter((i) => st(i)[0] === 'Verified').length;
    const groups = [];
    D.docs.forEach((d, i) => {
      const x = st(i);
      if (s.f === 'Needs action' && !(x[0] === 'Not uploaded' || x[0] === 'Re-upload Required')) return;
      if (s.f === 'In review' && x[0] !== 'Pending') return;
      if (s.f === 'Verified' && x[0] !== 'Verified') return;
      let g = groups.find((y) => y.g === d[0]);
      if (!g) {
        g = { g: d[0], items: [] };
        groups.push(g);
      }
      g.items.push({
        name: d[1],
        hint: d[3],
        req: d[2] ? 'Required' : 'Optional',
        reqSt: d[2]
          ? 'font-size: 10.5px; font-weight: 900; letter-spacing: 0.06em; color: #F2B8C1'
          : 'font-size: 10.5px; font-weight: 900; letter-spacing: 0.06em; color: #8A7B7F',
        file: x[1] ? x[1] + (x[2] ? ' · ' + x[2] : '') : 'Not uploaded yet',
        st: x[0] === 'Pending' ? 'In review' : x[0],
        sp: pill(x[0] === 'Not uploaded' ? 'Not started' : x[0]),
        why: x[3],
        hasWhy: !!x[3],
        upL: x[1] ? 'Replace file' : 'Upload',
        canUp: x[0] !== 'Verified',
        on: (e) => {
          const f = e && e.target && e.target.files && e.target.files[0];
          this.setState({ up: Object.assign({}, s.up, { [i]: f ? f.name : d[1].split(' ')[0] + '_upload.pdf' }) });
        },
      });
    });
    groups.forEach((g) => {
      const all = D.docs.map((d, i) => i).filter((i) => D.docs[i][0] === g.g);
      g.n = all.filter((i) => st(i)[0] === 'Verified').length + ' / ' + all.length + ' verified';
    });
    return {
      prog: reqV + ' of ' + req.length + ' required documents verified',
      bar:
        'height: 10px; border-radius: 999px; background: #7B2D36; width: ' +
        Math.round((reqV / req.length) * 100) +
        '%',
      k1: String(cnt('Verified')),
      k2: String(cnt('Pending')),
      k3: String(cnt('Re-upload Required')),
      k4: String(cnt('Not uploaded')),
      filters: ['All', 'Needs action', 'In review', 'Verified'].map((v) => ({
        label: v,
        pick: () => this.setState({ f: v }),
        style: chip(s.f === v),
      })),
      groups,
      none: groups.length === 0,
    };
  }
  renderVals() {
    const v = hiringFlow.hook(this, this.__rv ? this.__rv() : {}, 'CareersDocs', false);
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
          <Rail active="Docs" />
          <Sidebar active="Docs" />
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
                  <Icon name="folder" size={17} />
                </span>
                <span style={{ fontSize: '22px', fontWeight: '900' }}>Onboarding Documents</span>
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
                    Onboarding Documents
                  </h1>
                  <div style={{ fontSize: '13px', color: '#B9A6AA', marginTop: '4px' }}>
                    Upload every joining document · status updates live as Talent Acquisition verifies each one
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <Link
                    to="/careers/offer"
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
                    Offer letter
                  </Link>
                  <Link
                    to="/careers/joining"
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
                    {'Joining & system access'}
                  </Link>
                </div>
              </div>
              {v.zbHere ? (
                <section
                  style={{
                    background: 'rgba(123,45,54,0.22)',
                    border: '1px solid rgba(242,184,193,0.3)',
                    borderRadius: '18px',
                    padding: '14px 18px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '12px',
                    flexWrap: 'wrap',
                    flex: 'none',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '0.12em', color: '#F2B8C1' }}>
                      HIRING TASK FOR YOU · {v.zbPctT} DONE
                    </div>
                    <div style={{ fontSize: '14px', fontWeight: '800', color: '#F5ECEE', marginTop: '4px' }}>
                      {v.zbWho}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={v.zbAct}
                    style={{
                      height: '38px',
                      padding: '0 16px',
                      border: 'none',
                      borderRadius: '999px',
                      background: '#7B2D36',
                      color: '#FFFFFF',
                      font: '800 13px Lato, sans-serif',
                      cursor: 'pointer',
                    }}
                  >
                    {v.zbActL}
                  </button>
                </section>
              ) : null}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'minmax(0, 1.7fr) minmax(280px, 1fr)',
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Your joining documents</h2>
                  </div>
                  <div style={{ fontWeight: '700', fontSize: '14px' }}>{v.prog}</div>
                  <div
                    style={{
                      height: '10px',
                      borderRadius: '999px',
                      background: 'rgba(255,255,255,0.065)',
                      margin: '8px 0 14px',
                    }}
                  >
                    <div style={css(v.bar)} />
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
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>In review</div>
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
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {v.filters.map((x, ix) => (
                      <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                        {x.label}
                      </button>
                    ))}
                  </div>
                  {v.none ? (
                    <div style={{ fontSize: '12.5px', color: '#B9A6AA', padding: '14px 0' }}>Nothing here.</div>
                  ) : null}{' '}
                  {v.groups.map((g, ix) => (
                    <div key={ix} style={{ marginTop: '16px' }}>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          padding: '7px 10px',
                          background: 'rgba(255,255,255,0.065)',
                          borderRadius: '8px',
                        }}
                      >
                        <strong style={{ fontSize: '13px' }}>{g.g}</strong>
                        <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{g.n}</span>
                      </div>
                      {g.items.map((d, jx) => (
                        <div
                          key={jx}
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            gap: '10px',
                            borderBottom: '1px solid rgba(255,255,255,0.12)',
                            flexWrap: 'wrap',
                            alignItems: 'flex-start',
                            padding: '12px 4px',
                          }}
                        >
                          <div style={{ flex: '1 1 260px', minWidth: '0' }}>
                            <div style={{ display: 'flex', gap: '8px', alignItems: 'baseline', flexWrap: 'wrap' }}>
                              <span style={{ fontWeight: '700', fontSize: '14px' }}>{d.name}</span>
                              <span style={css(d.reqSt)}>{d.req}</span>
                            </div>
                            <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>{d.hint}</div>
                            <div style={{ fontSize: '12.5px', marginTop: '4px', overflowWrap: 'anywhere' }}>
                              {d.file}
                            </div>
                            {d.hasWhy ? (
                              <div
                                style={{ fontSize: '12.5px', fontWeight: '700', color: '#F38B99', marginTop: '4px' }}
                              >
                                Talent Acquisition: {d.why}
                              </div>
                            ) : null}
                          </div>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-end' }}>
                            <span style={css(d.sp)}>{d.st}</span>
                            {d.canUp ? (
                              <label
                                style={{
                                  height: '34px',
                                  padding: '0 12px',
                                  border: '1px solid rgba(255,255,255,0.12)',
                                  background: 'rgba(255,255,255,0.065)',
                                  color: '#F5ECEE',
                                  borderRadius: '8px',
                                  font: '700 12.5px Lato, sans-serif',
                                  whiteSpace: 'nowrap',
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  cursor: 'pointer',
                                  position: 'relative',
                                  overflow: 'hidden',
                                }}
                              >
                                <span>{d.upL}</span>
                                <input
                                  type="file"
                                  aria-label="Upload file"
                                  onChange={d.on}
                                  style={{ position: 'absolute', inset: '0', opacity: '0', cursor: 'pointer' }}
                                />
                              </label>
                            ) : null}
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}
                </section>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', minWidth: '0' }}>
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
                      <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Status badges</h2>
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
                      <span
                        style={{
                          fontSize: '11px',
                          fontWeight: '700',
                          padding: '4px 9px',
                          borderRadius: '999px',
                          whiteSpace: 'nowrap',
                          background: 'rgba(255,255,255,0.065)',
                          color: '#CDBBBE',
                        }}
                      >
                        Not uploaded
                      </span>
                      <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Upload it here</span>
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
                      <span
                        style={{
                          fontSize: '11px',
                          fontWeight: '700',
                          padding: '4px 9px',
                          borderRadius: '999px',
                          whiteSpace: 'nowrap',
                          background: 'rgba(242,193,78,0.14)',
                          color: '#F2C14E',
                        }}
                      >
                        In review
                      </span>
                      <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>
                        Talent Acquisition is checking the file
                      </span>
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
                      <span
                        style={{
                          fontSize: '11px',
                          fontWeight: '700',
                          padding: '4px 9px',
                          borderRadius: '999px',
                          whiteSpace: 'nowrap',
                          background: 'rgba(43,172,118,0.16)',
                          color: '#5FD49B',
                        }}
                      >
                        Verified
                      </span>
                      <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Accepted by Talent Acquisition</span>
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
                      <span
                        style={{
                          fontSize: '11px',
                          fontWeight: '700',
                          padding: '4px 9px',
                          borderRadius: '999px',
                          whiteSpace: 'nowrap',
                          background: 'rgba(201,71,90,0.18)',
                          color: '#F38B99',
                        }}
                      >
                        Re-upload Required
                      </span>
                      <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Read the reason and upload again</span>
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
                      <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Before you upload</h2>
                    </div>
                    <div style={{ display: 'flex', gap: '10px', padding: '6px 0', fontSize: '13.5px' }}>
                      <span style={{ color: '#5FD49B', fontWeight: '900' }}>✓</span>PDF or JPG, up to 5 MB per file
                    </div>
                    <div style={{ display: 'flex', gap: '10px', padding: '6px 0', fontSize: '13.5px' }}>
                      <span style={{ color: '#5FD49B', fontWeight: '900' }}>✓</span>Scan in colour; every corner visible
                    </div>
                    <div style={{ display: 'flex', gap: '10px', padding: '6px 0', fontSize: '13.5px' }}>
                      <span style={{ color: '#5FD49B', fontWeight: '900' }}>✓</span>Sign Form 2, Form 11 and Form F
                      before scanning
                    </div>
                    <div style={{ display: 'flex', gap: '10px', padding: '6px 0', fontSize: '13.5px' }}>
                      <span style={{ color: '#5FD49B', fontWeight: '900' }}>✓</span>Name on every document must match
                      your Aadhaar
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
                      <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Download blank forms</h2>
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
                      <span style={{ fontSize: '13.5px' }}>Form 2 · PF nomination</span>
                      <span style={{ fontSize: '12.5px', fontWeight: '700', color: '#F2B8C1' }}>PDF ↓</span>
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
                      <span style={{ fontSize: '13.5px' }}>Form 11 · PF declaration</span>
                      <span style={{ fontSize: '12.5px', fontWeight: '700', color: '#F2B8C1' }}>PDF ↓</span>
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
                      <span style={{ fontSize: '13.5px' }}>Form F · Gratuity nomination</span>
                      <span style={{ fontSize: '12.5px', fontWeight: '700', color: '#F2B8C1' }}>PDF ↓</span>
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
                      <span style={{ fontSize: '13.5px' }}>Form 12BB · Tax declaration</span>
                      <span style={{ fontSize: '12.5px', fontWeight: '700', color: '#F2B8C1' }}>PDF ↓</span>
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
                      <span style={{ fontSize: '13.5px' }}>Background verification consent</span>
                      <span style={{ fontSize: '12.5px', fontWeight: '700', color: '#F2B8C1' }}>PDF ↓</span>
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
                      <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>After verification</h2>
                    </div>
                    <div style={{ fontSize: '13.5px', lineHeight: '1.6' }}>
                      {
                        'When every required document is verified, Talent Acquisition approves your joining. Your Employee ID and temporary password then appear on the Joining & System Access page.'
                      }
                    </div>
                    <Link
                      to="/careers/joining"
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
                        marginTop: '10px',
                      }}
                    >
                      {'Joining & system access'}
                    </Link>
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
                    Ask a question about onboarding documents and get an answer in the portal chat. Most questions are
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
