import { Component } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import { css } from '../../lib/css.js';
import { Rail, Sidebar, TopBar } from '../../components/shell/Employee.jsx';

export default class EmployeeMyProfileDesktop extends Component {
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
      phone: '+91 98xxx 21012',
      mail: 'ananya.iyer@gmail.com',
      addr: 'Plot 22, Kothaguda X Roads, Hyderabad 500084',
      emg: 'R. Iyer · +91 98xxx 44120',
      blood: 'B+',
      saved: false,
      dl: '',
      reg: 'New regime',
      lt: 'Employment verification letter',
      lwhy: '',
      letters: [],
      up: 'Updated address proof',
      ups: [],
      sk: ['Bogie fit-up', 'Torque tools', 'Reading drawings'],
      ns: '',
      ch: [],
      sal: false,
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

    const P = [
      ['Nov 2026', '₹31,000', '₹27,412', 'Paid 30 Nov'],
      ['Oct 2026', '₹31,000', '₹27,412', 'Paid 31 Oct'],
      ['Sep 2026', '₹31,000', '₹26,220', 'Paid 30 Sep'],
      ['Aug 2026', '₹31,000', '₹27,412', 'Paid 31 Aug'],
      ['Jul 2026', '₹29,500', '₹26,104', 'Paid 31 Jul'],
      ['Jun 2026', '₹29,500', '₹26,104', 'Paid 30 Jun'],
    ];
    const F = [
      ['Rohit Iyer', 'Spouse', '12 Feb 1990', '50%'],
      ['Diya Iyer', 'Daughter', '3 Sep 2020', '50%'],
      ['S. Venkatesh', 'Father', '9 Jan 1962', '—'],
    ];
    const E = [
      ['ITI · Fitter', 'Govt. ITI, Hyderabad', '2011', 'Verified'],
      ['Class XII', 'Telangana Board of Intermediate', '2009', 'Verified'],
      ['Assembly technician', 'Sri Venkateswara Engineering Works · 2018–2025', '7 years', 'Verified'],
    ];
    const HJ = [
      ['2 Jun 2025', 'Joined as Assembly technician (Grade T2)', 'Manufacturing & Assembly'],
      ['1 Jan 2026', 'Confirmed after probation', 'K. Raman'],
      ['1 Aug 2026', 'Salary revision · +5.1%', 'Annual review'],
      ['6 Dec 2026', 'Added to Line 2 tooling setup', 'Project access'],
    ];
    const on = (k) => (e) => this.setState({ [k]: val(e), saved: false });
    const fields = ['phone', 'mail', 'addr', 'emg', 'blood'];
    const filled = fields.filter((k) => String(s[k] || '').trim()).length + 6;
    return {
      phone: s.phone,
      mail: s.mail,
      addr: s.addr,
      emg: s.emg,
      blood: s.blood,
      onPhone: on('phone'),
      onMail: on('mail'),
      onAddr: on('addr'),
      onEmg: on('emg'),
      onBlood: on('blood'),
      save: () => this.setState({ saved: true, ch: [['Contact details updated', 'Pending HR check']].concat(s.ch) }),
      saved: s.saved,
      compTxt: Math.round((filled / 12) * 100) + '% complete',
      compBar:
        'height: 8px; border-radius: 999px; background: rgba(255,255,255,0.065); width: ' +
        Math.round((filled / 12) * 100) +
        '%',
      dlOffer: () => this.setState({ dl: 'Offer_OFF-2025-0188_signed.pdf downloaded.' }),
      dl: s.dl,
      dlOn: !!s.dl,
      pay: P.map((p) => ({
        m: p[0],
        g: p[1],
        n: p[2],
        st: p[3],
        go: () => this.setState({ dl: 'Payslip_' + p[0].replace(' ', '_') + '.pdf downloaded.' }),
      })),
      salShow: s.sal,
      salHide: !s.sal,
      togSal: () => this.setState({ sal: !s.sal }),
      salLabel: s.sal ? 'Hide breakup' : 'Show salary breakup',
      regs: ['New regime', 'Old regime'].map((x) => ({
        label: x,
        pick: () => this.setState({ reg: x }),
        style: chip(s.reg === x),
      })),
      regTxt:
        s.reg === 'New regime'
          ? 'Estimated tax this year ₹0 · rebate under section 87A applies'
          : 'Old regime: submit rent receipts, 80C and 80D proofs by 15 Jan to lower your TDS',
      fam: F.map((f) => ({ n: f[0], r: f[1], d: f[2], p: f[3] })),
      edu: E.map((e) => ({ a: e[0], b: e[1], c: e[2], st: e[3], sp: pill('Verified') })),
      lts: [
        'Employment verification letter',
        'Salary certificate',
        'Address proof letter',
        'Visa / NOC letter',
        'Experience letter',
      ].map((x) => ({ label: x, pick: () => this.setState({ lt: x }), style: chip(s.lt === x) })),
      lwhy: s.lwhy,
      onLwhy: (e) => this.setState({ lwhy: val(e) }),
      askL: () =>
        this.setState({ letters: [[s.lt, s.lwhy.trim() || 'Personal use', 'Requested']].concat(s.letters), lwhy: '' }),
      letters: s.letters
        .concat([['Salary certificate', 'Home loan · SBI', 'Ready']])
        .map((l) => ({ a: l[0] + ' · ' + l[1], st: l[2], sp: pill(l[2] === 'Ready' ? 'Completed' : 'Pending') })),
      ups: [
        'Updated address proof',
        'New education certificate',
        'Marriage certificate',
        'Birth certificate (child)',
        'PAN–Aadhaar link',
      ].map((x) => ({ label: x, pick: () => this.setState({ up: x }), style: chip(s.up === x) })),
      upIt: () => this.setState({ ups2: 1, ch: [[s.up + ' uploaded', 'Pending HR check']].concat(s.ch) }),
      skills: s.sk.map((k) => ({ k, x: () => this.setState({ sk: s.sk.filter((y) => y !== k) }) })),
      ns: s.ns,
      onNs: (e) => this.setState({ ns: val(e) }),
      addSk: () => s.ns.trim() && this.setState({ sk: s.sk.concat([s.ns.trim()]), ns: '' }),
      ch: s.ch
        .concat([
          ['Bank account changed to HDFC ••4471', 'Approved'],
          ['Emergency contact updated', 'Approved'],
        ])
        .map((c) => ({ a: c[0], st: c[1], sp: pill(c[1] === 'Approved' ? 'Approved' : 'Pending') })),
      hj: HJ.map((h) => ({ d: h[0], a: h[1], b: h[2] })),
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
          <Rail active="MyProfile" v={v} />
          <Sidebar active="MyProfile" v={v} />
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
                <span style={{ fontSize: '22px', fontWeight: '900' }}>{'Personal & HR Records'}</span>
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
                  <h1 style={{ fontFamily: 'Lato, sans-serif', fontSize: '28px', fontWeight: '700', margin: '0' }}>
                    {'Personal & HR Records'}
                  </h1>
                  <div style={{ fontSize: '13px', color: '#B9A6AA', marginTop: '4px' }}>
                    Profile, contact details, payslips, bank and tax, family and nominees, documents, letters and skills
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <Link
                    to="/employee/id-card"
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
                    Digital ID card
                  </Link>
                  <Link
                    to="/employee/attendance"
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
                    {'Attendance & leave'}
                  </Link>
                </div>
              </div>
              <section
                style={{
                  background:
                    'linear-gradient(120deg, rgba(94,30,39,0.85), rgba(123,45,54,0.62) 60%, rgba(164,74,85,0.45))',
                  color: '#FFFFFF',
                  borderRadius: '18px',
                  padding: '22px',
                  display: 'flex',
                  gap: '22px',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                }}
              >
                <span
                  style={{
                    width: '84px',
                    height: '84px',
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.065)',
                    color: '#F2B8C1',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '30px',
                    fontWeight: '900',
                    flex: 'none',
                  }}
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-label="Ananya Iyer">
                    <circle cx="12" cy="8.5" r="4.2" />
                    <path d="M3.5 22c0-4.8 3.8-7.8 8.5-7.8s8.5 3 8.5 7.8z" />
                  </svg>
                </span>
                <div style={{ flex: '1', minWidth: '220px' }}>
                  <div style={{ fontSize: '24px', fontWeight: '900' }}>Ananya Iyer</div>
                  <div style={{ fontSize: '14px', color: '#D6D6D6', marginTop: '2px' }}>
                    {'Assembly technician · Grade T2 · Manufacturing & Assembly'}
                  </div>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '10px' }}>
                    <span
                      style={{
                        fontSize: '12px',
                        fontWeight: '700',
                        padding: '4px 10px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.16)',
                      }}
                    >
                      ZB-00142
                    </span>
                    <span
                      style={{
                        fontSize: '12px',
                        fontWeight: '700',
                        padding: '4px 10px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.16)',
                      }}
                    >
                      Joined 2 Jun 2025
                    </span>
                    <span
                      style={{
                        fontSize: '12px',
                        fontWeight: '700',
                        padding: '4px 10px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.16)',
                      }}
                    >
                      1 yr 6 mo
                    </span>
                    <span
                      style={{
                        fontSize: '12px',
                        fontWeight: '700',
                        padding: '4px 10px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.16)',
                      }}
                    >
                      Hyderabad plant
                    </span>
                    <span
                      style={{
                        fontSize: '12px',
                        fontWeight: '700',
                        padding: '4px 10px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.16)',
                      }}
                    >
                      Morning shift
                    </span>
                  </div>
                </div>
                <div
                  style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(110px, 1fr))', gap: '14px 22px' }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: '11px',
                        fontWeight: '700',
                        letterSpacing: '0.08em',
                        color: 'rgba(255,255,255,0.3)',
                        textTransform: 'uppercase',
                      }}
                    >
                      Manager
                    </div>
                    <div style={{ fontSize: '15px', fontWeight: '700', marginTop: '3px' }}>K. Raman</div>
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: '11px',
                        fontWeight: '700',
                        letterSpacing: '0.08em',
                        color: 'rgba(255,255,255,0.3)',
                        textTransform: 'uppercase',
                      }}
                    >
                      HR partner
                    </div>
                    <div style={{ fontSize: '15px', fontWeight: '700', marginTop: '3px' }}>Lakshmi Venkataraman</div>
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: '11px',
                        fontWeight: '700',
                        letterSpacing: '0.08em',
                        color: 'rgba(255,255,255,0.3)',
                        textTransform: 'uppercase',
                      }}
                    >
                      Work email
                    </div>
                    <div style={{ fontSize: '15px', fontWeight: '700', marginTop: '3px' }}>ananya.iyer@zebrold.in</div>
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: '11px',
                        fontWeight: '700',
                        letterSpacing: '0.08em',
                        color: 'rgba(255,255,255,0.3)',
                        textTransform: 'uppercase',
                      }}
                    >
                      Blood group
                    </div>
                    <div style={{ fontSize: '15px', fontWeight: '700', marginTop: '3px' }}>B+</div>
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: '11px',
                        fontWeight: '700',
                        letterSpacing: '0.08em',
                        color: 'rgba(255,255,255,0.3)',
                        textTransform: 'uppercase',
                      }}
                    >
                      Probation
                    </div>
                    <div style={{ fontSize: '15px', fontWeight: '700', marginTop: '3px' }}>Confirmed</div>
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: '11px',
                        fontWeight: '700',
                        letterSpacing: '0.08em',
                        color: 'rgba(255,255,255,0.3)',
                        textTransform: 'uppercase',
                      }}
                    >
                      Next review
                    </div>
                    <div style={{ fontSize: '15px', fontWeight: '700', marginTop: '3px' }}>Jul 2027</div>
                  </div>
                </div>
                <div style={{ width: '220px' }}>
                  <div
                    style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px', color: '#D6D6D6' }}
                  >
                    <span>Profile</span>
                    <strong style={{ color: '#FFFFFF' }}>{v.compTxt}</strong>
                  </div>
                  <div
                    style={{
                      height: '8px',
                      borderRadius: '999px',
                      background: 'rgba(255,255,255,0.22)',
                      marginTop: '6px',
                    }}
                  >
                    <div style={css(v.compBar)} />
                  </div>
                  <div style={{ fontSize: '12px', color: '#D6D6D6', marginTop: '6px' }}>
                    Add skills and nominees to finish it.
                  </div>
                </div>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Contact details</h2>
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
                      Mobile
                      <input
                        type="text"
                        placeholder=""
                        value={v.phone ?? ''}
                        onInput={v.onPhone}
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
                      Personal email
                      <input
                        type="email"
                        placeholder=""
                        value={v.mail ?? ''}
                        onInput={v.onMail}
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
                      Emergency contact
                      <input
                        type="text"
                        placeholder=""
                        value={v.emg ?? ''}
                        onInput={v.onEmg}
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
                      Blood group
                      <input
                        type="text"
                        placeholder=""
                        value={v.blood ?? ''}
                        onInput={v.onBlood}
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
                        gridColumn: '1 / -1',
                      }}
                    >
                      Home address
                      <input
                        type="text"
                        placeholder=""
                        value={v.addr ?? ''}
                        onInput={v.onAddr}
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
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '12px' }}>
                    <button
                      type="button"
                      onClick={v.save}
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
                      Save changes
                    </button>
                    {v.saved ? (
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
                        Saved · HR verifies changes to your emergency contact and address.
                      </div>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Employment</h2>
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
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Employee ID</span>
                    <strong style={{ fontSize: '13.5px', textAlign: 'right' }}>ZB-00142</strong>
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
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Joining date</span>
                    <strong style={{ fontSize: '13.5px', textAlign: 'right' }}>2 June 2025</strong>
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
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Employment type</span>
                    <strong style={{ fontSize: '13.5px', textAlign: 'right' }}>Permanent · full time</strong>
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
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Department</span>
                    <strong style={{ fontSize: '13.5px', textAlign: 'right' }}>{'Manufacturing & Assembly'}</strong>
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
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Reporting manager</span>
                    <strong style={{ fontSize: '13.5px', textAlign: 'right' }}>K. Raman</strong>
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
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Location</span>
                    <strong style={{ fontSize: '13.5px', textAlign: 'right' }}>Hyderabad plant</strong>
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
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Shift</span>
                    <strong style={{ fontSize: '13.5px', textAlign: 'right' }}>Morning · 06:00–15:30</strong>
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
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Notice period</span>
                    <strong style={{ fontSize: '13.5px', textAlign: 'right' }}>30 days</strong>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Payslips</h2>
                  </div>
                  {v.pay.map((p, ix) => (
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
                      <div>
                        <div style={{ fontWeight: '700', fontSize: '13.5px' }}>{p.m}</div>
                        <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>
                          Gross {p.g} · {p.st}
                        </div>
                      </div>
                      <span style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                        <strong style={{ fontSize: '13.5px' }}>{p.n}</strong>
                        <button
                          type="button"
                          onClick={p.go}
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
                          PDF
                        </button>
                      </span>
                    </div>
                  ))}{' '}
                  {v.dlOn ? (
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
                      {v.dl}
                    </div>
                  ) : null}
                  <div style={{ marginTop: '10px' }}>
                    <button
                      type="button"
                      onClick={v.togSal}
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
                      {v.salLabel}
                    </button>
                  </div>
                  {v.salShow ? (
                    <>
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
                        <span style={{ fontSize: '13px' }}>Basic</span>
                        <strong style={{ fontSize: '13px' }}>₹16,120</strong>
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
                        <span style={{ fontSize: '13px' }}>HRA</span>
                        <strong style={{ fontSize: '13px' }}>₹6,448</strong>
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
                        <span style={{ fontSize: '13px' }}>Special allowance</span>
                        <strong style={{ fontSize: '13px' }}>₹6,232</strong>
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
                        <span style={{ fontSize: '13px' }}>Shift allowance</span>
                        <strong style={{ fontSize: '13px' }}>₹2,200</strong>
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
                        <span style={{ fontSize: '13px' }}>PF (12%)</span>
                        <strong style={{ fontSize: '13px' }}>− ₹1,934</strong>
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
                        <span style={{ fontSize: '13px' }}>Professional tax</span>
                        <strong style={{ fontSize: '13px' }}>− ₹200</strong>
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
                        <span style={{ fontSize: '13px' }}>Food coupon credit (not taxed)</span>
                        <strong style={{ fontSize: '13px' }}>₹2,200</strong>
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
                        <span style={{ fontSize: '13px' }}>Net pay</span>
                        <strong style={{ fontSize: '13px' }}>₹27,412</strong>
                      </div>
                    </>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>{'Bank & tax'}</h2>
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
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Salary account</span>
                    <strong style={{ fontSize: '13.5px' }}>HDFC Bank ••••4471</strong>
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
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>IFSC</span>
                    <strong style={{ fontSize: '13.5px' }}>HDFC0001234</strong>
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
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>PAN</span>
                    <strong style={{ fontSize: '13.5px' }}>•••••1234K</strong>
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
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>UAN (PF)</span>
                    <strong style={{ fontSize: '13.5px' }}>1012 4471 0142</strong>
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
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>ESIC</span>
                    <strong style={{ fontSize: '13.5px' }}>Not applicable</strong>
                  </div>
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '12px' }}>Tax regime for 2026–27</div>
                  <div style={{ margin: '8px 0' }}>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {v.regs.map((x, ix) => (
                        <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                          {x.label}
                        </button>
                      ))}
                    </div>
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
                    {v.regTxt}
                  </div>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '10px' }}>
                    <a
                      href="data:text/plain;charset=utf-8,Zebrold%20International%20Holdings%20Limited%0ATax%20regime%20for%202026%E2%80%9327%0A%0AThis%20is%20a%20demo%20copy%20generated%20by%20the%20Zebrold%20IHL%20portal%20prototype."
                      download="Form16_2025-26_ZB-00142.txt"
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
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                      }}
                    >
                      Form 16 (2025–26)
                    </a>
                    <a
                      href="data:text/plain;charset=utf-8,Zebrold%20International%20Holdings%20Limited%0AForm%2016%20%282025%E2%80%9326%29%0A%0AThis%20is%20a%20demo%20copy%20generated%20by%20the%20Zebrold%20IHL%20portal%20prototype."
                      download="Investment_declaration_2026-27.txt"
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
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                      }}
                    >
                      Investment declaration
                    </a>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Career history</h2>
                  </div>
                  {v.hj.map((h, ix) => (
                    <div
                      key={ix}
                      style={{
                        display: 'flex',
                        gap: '12px',
                        padding: '9px 0',
                        borderBottom: '1px solid rgba(255,255,255,0.12)',
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: '700', fontSize: '13.5px' }}>{h.a}</div>
                        <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>
                          {h.d} · {h.b}
                        </div>
                      </div>
                    </div>
                  ))}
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
                  <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>{'Family & nominees'}</h2>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <div style={{ minWidth: '640px' }}>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '1.2fr 0.8fr 1fr 1fr',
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
                      <span>Name</span>
                      <span>Relation</span>
                      <span>Date of birth</span>
                      <span>PF / gratuity nominee</span>
                    </div>
                    {v.fam.map((r, ix) => (
                      <div
                        key={ix}
                        style={{
                          display: 'grid',
                          gridTemplateColumns: '1.2fr 0.8fr 1fr 1fr',
                          gap: '12px',
                          padding: '11px 4px',
                          borderBottom: '1px solid rgba(255,255,255,0.12)',
                          alignItems: 'center',
                          fontSize: '13px',
                        }}
                      >
                        <span style={{ minWidth: '0', overflowWrap: 'anywhere', fontWeight: '700' }}>{r.n}</span>
                        <span style={{ minWidth: '0', overflowWrap: 'anywhere' }}>{r.r}</span>
                        <span style={{ minWidth: '0', overflowWrap: 'anywhere' }}>{r.d}</span>
                        <span style={{ minWidth: '0', overflowWrap: 'anywhere' }}>{r.p}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '8px' }}>
                  Nominees get your PF, gratuity and life cover. Update after marriage, birth or death in the family.
                </div>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Letters</h2>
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
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>
                        Offer OFF-2025-0188 · Assembly technician
                      </div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Signed 14 May 2025</div>
                    </div>
                    <button
                      type="button"
                      onClick={v.dlOffer}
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
                      Download
                    </button>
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
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Confirmation letter</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>1 Jan 2026</div>
                    </div>
                    <a
                      href="data:text/plain;charset=utf-8,Zebrold%20International%20Holdings%20Limited%0AConfirmation%20letter%0A%0AThis%20is%20a%20demo%20copy%20generated%20by%20the%20Zebrold%20IHL%20portal%20prototype."
                      download="Confirmation_letter.txt"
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
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                      }}
                    >
                      Download
                    </a>
                  </div>
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '12px' }}>
                    Request a letter from HR
                  </div>
                  <div style={{ margin: '8px 0' }}>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {v.lts.map((x, ix) => (
                        <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                          {x.label}
                        </button>
                      ))}
                    </div>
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
                      Purpose
                      <input
                        type="text"
                        placeholder="For example: bank loan, rental agreement"
                        value={v.lwhy ?? ''}
                        onInput={v.onLwhy}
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
                  <div style={{ marginTop: '10px' }}>
                    <button
                      type="button"
                      onClick={v.askL}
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
                      Request letter
                    </button>
                  </div>
                  {v.letters.map((l, ix) => (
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
                      <span style={{ fontSize: '13px' }}>{l.a}</span>
                      <span style={css(l.sp)}>{l.st}</span>
                    </div>
                  ))}
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '12px' }}>
                    Upload a new document to your records
                  </div>
                  <div style={{ margin: '8px 0' }}>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {v.ups.map((x, ix) => (
                        <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                          {x.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div
                    style={{
                      border: '1.5px dashed rgba(255,255,255,0.12)',
                      borderRadius: '10px',
                      padding: '12px',
                      fontSize: '13px',
                      color: '#B9A6AA',
                      marginBottom: '8px',
                    }}
                  >
                    ⬆ PDF or photo, up to 5 MB
                  </div>
                  <button
                    type="button"
                    onClick={v.upIt}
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
                    Upload
                  </button>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Documents</h2>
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
                    <span style={{ fontSize: '13.5px' }}>Aadhaar (masked)</span>
                    <span style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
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
                      <a
                        href="data:text/plain;charset=utf-8,Zebrold%20International%20Holdings%20Limited%0AAadhaar%20%28masked%29%0A%0AThis%20is%20a%20demo%20copy%20generated%20by%20the%20Zebrold%20IHL%20portal%20prototype."
                        download="Aadhaar_masked_.txt"
                        style={{ fontSize: '12px', fontWeight: '700', color: '#F2B8C1', textDecoration: 'none' }}
                      >
                        View
                      </a>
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
                    <span style={{ fontSize: '13.5px' }}>PAN card</span>
                    <span style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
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
                      <a
                        href="data:text/plain;charset=utf-8,Zebrold%20International%20Holdings%20Limited%0APAN%20card%0A%0AThis%20is%20a%20demo%20copy%20generated%20by%20the%20Zebrold%20IHL%20portal%20prototype."
                        download="PAN_card.txt"
                        style={{ fontSize: '12px', fontWeight: '700', color: '#F2B8C1', textDecoration: 'none' }}
                      >
                        View
                      </a>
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
                    <span style={{ fontSize: '13.5px' }}>Address proof</span>
                    <span style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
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
                      <a
                        href="data:text/plain;charset=utf-8,Zebrold%20International%20Holdings%20Limited%0AAddress%20proof%0A%0AThis%20is%20a%20demo%20copy%20generated%20by%20the%20Zebrold%20IHL%20portal%20prototype."
                        download="Address_proof.txt"
                        style={{ fontSize: '12px', fontWeight: '700', color: '#F2B8C1', textDecoration: 'none' }}
                      >
                        View
                      </a>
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
                    <span style={{ fontSize: '13.5px' }}>ITI certificate</span>
                    <span style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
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
                      <a
                        href="data:text/plain;charset=utf-8,Zebrold%20International%20Holdings%20Limited%0AITI%20certificate%0A%0AThis%20is%20a%20demo%20copy%20generated%20by%20the%20Zebrold%20IHL%20portal%20prototype."
                        download="ITI_certificate.txt"
                        style={{ fontSize: '12px', fontWeight: '700', color: '#F2B8C1', textDecoration: 'none' }}
                      >
                        View
                      </a>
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
                    <span style={{ fontSize: '13.5px' }}>Experience letter</span>
                    <span style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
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
                      <a
                        href="data:text/plain;charset=utf-8,Zebrold%20International%20Holdings%20Limited%0AExperience%20letter%0A%0AThis%20is%20a%20demo%20copy%20generated%20by%20the%20Zebrold%20IHL%20portal%20prototype."
                        download="Experience_letter.txt"
                        style={{ fontSize: '12px', fontWeight: '700', color: '#F2B8C1', textDecoration: 'none' }}
                      >
                        View
                      </a>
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
                    <span style={{ fontSize: '13.5px' }}>Form 2 · PF nomination</span>
                    <span style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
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
                      <a
                        href="data:text/plain;charset=utf-8,Zebrold%20International%20Holdings%20Limited%0AForm%202%20%C2%B7%20PF%20nomination%0A%0AThis%20is%20a%20demo%20copy%20generated%20by%20the%20Zebrold%20IHL%20portal%20prototype."
                        download="Form_2_PF_nomination.txt"
                        style={{ fontSize: '12px', fontWeight: '700', color: '#F2B8C1', textDecoration: 'none' }}
                      >
                        View
                      </a>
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
                    <span style={{ fontSize: '13.5px' }}>Form 11 · PF declaration</span>
                    <span style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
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
                      <a
                        href="data:text/plain;charset=utf-8,Zebrold%20International%20Holdings%20Limited%0AForm%2011%20%C2%B7%20PF%20declaration%0A%0AThis%20is%20a%20demo%20copy%20generated%20by%20the%20Zebrold%20IHL%20portal%20prototype."
                        download="Form_11_PF_declaration.txt"
                        style={{ fontSize: '12px', fontWeight: '700', color: '#F2B8C1', textDecoration: 'none' }}
                      >
                        View
                      </a>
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
                    <span style={{ fontSize: '13.5px' }}>Cancelled cheque</span>
                    <span style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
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
                      <a
                        href="data:text/plain;charset=utf-8,Zebrold%20International%20Holdings%20Limited%0ACancelled%20cheque%0A%0AThis%20is%20a%20demo%20copy%20generated%20by%20the%20Zebrold%20IHL%20portal%20prototype."
                        download="Cancelled_cheque.txt"
                        style={{ fontSize: '12px', fontWeight: '700', color: '#F2B8C1', textDecoration: 'none' }}
                      >
                        View
                      </a>
                    </span>
                  </div>
                </section>
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>{'Education & experience'}</h2>
                  </div>
                  {v.edu.map((e, ix) => (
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
                      <div>
                        <div style={{ fontWeight: '700', fontSize: '13.5px' }}>{e.a}</div>
                        <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>
                          {e.b} · {e.c}
                        </div>
                      </div>
                      <span style={css(e.sp)}>{e.st}</span>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Certifications</h2>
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
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Workplace safety induction</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Careers portal · 2 May 2025</div>
                    </div>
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
                      Valid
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
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Torque and fastening</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Plant training · 12 Aug 2025</div>
                    </div>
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
                      Valid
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
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Crane signalling</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Expires 31 Jan 2027</div>
                    </div>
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
                      Expiring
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
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>First aid</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>St John · 20 Aug 2025</div>
                    </div>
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
                      Valid
                    </span>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Skills</h2>
                  </div>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {v.skills.map((k, ix) => (
                      <span
                        key={ix}
                        style={{
                          display: 'inline-flex',
                          gap: '6px',
                          alignItems: 'center',
                          padding: '6px 10px',
                          borderRadius: '999px',
                          background: 'rgba(255,255,255,0.065)',
                          color: '#F2B8C1',
                          fontSize: '12.5px',
                          fontWeight: '700',
                        }}
                      >
                        <span>{k.k}</span>
                        <button
                          type="button"
                          onClick={k.x}
                          aria-label="Remove"
                          style={{
                            border: 'none',
                            background: 'transparent',
                            cursor: 'pointer',
                            color: '#F2B8C1',
                            fontSize: '14px',
                            padding: '0',
                          }}
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                    <input
                      placeholder="Add a skill"
                      value={v.ns ?? ''}
                      onInput={v.onNs}
                      style={{
                        height: '42px',
                        border: '1.5px solid rgba(255,255,255,0.12)',
                        borderRadius: '8px',
                        padding: '0 10px',
                        font: '14px Lato, sans-serif',
                        background: 'rgba(255,255,255,0.065)',
                        color: '#F5ECEE',
                        flex: '1',
                      }}
                    />
                    <button
                      type="button"
                      onClick={v.addSk}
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
                      Add
                    </button>
                  </div>
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '6px' }}>
                    Skills help managers staff new projects.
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>My change requests</h2>
                  </div>
                  {v.ch.map((c, ix) => (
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
                      <span style={{ fontSize: '13px' }}>{c.a}</span>
                      <span style={css(c.sp)}>{c.st}</span>
                    </div>
                  ))}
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
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Clocked in</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>Mon 7 Dec · 06:52</div>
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
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Task moved to review</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                        Jig trial readings · line 2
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
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Voucher used</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                        ₹120 · plant cafeteria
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
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Coupon revealed</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>Swiggy · ₹500 off</div>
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
                      to="/employee/dashboard"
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
                      My Home
                    </Link>
                    <Link
                      to="/employee/attendance"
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
                        <Icon name="clock" size={14} />
                      </span>
                      {'Attendance & Leave'}
                    </Link>
                    <Link
                      to="/employee/projects"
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
                        <Icon name="folder" size={14} />
                      </span>
                      Project Workspace
                    </Link>
                    <Link
                      to="/employee/tasks"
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
                        <Icon name="task" size={14} />
                      </span>
                      Task Board
                    </Link>
                    <Link
                      to="/employee/people"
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
                      {'People & Status'}
                    </Link>
                    <Link
                      to="/employee/chat"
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
                      Team Chat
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
                      <div style={{ fontWeight: '700', fontSize: '14px' }}>{'HR & payroll desk'}</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Mon–Sat · 09:00–18:00</div>
                    </div>
                  </div>
                  <div style={{ fontSize: '13px', color: '#D9C8CB', lineHeight: '1.55' }}>
                    {
                      'Ask a question about personal & hr records and get an answer in the portal chat. Most questions are answered the same day.'
                    }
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
                      to="/employee/hr-records"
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
