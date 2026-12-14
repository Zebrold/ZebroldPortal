import { Component } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import SmartLink from '../../components/SmartLink.jsx';
import { css } from '../../lib/css.js';
import { Rail, Sidebar, TopBar } from '../../components/shell/Employee.jsx';

export default class EmployeeInsuranceDesktop extends Component {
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
      ct: 'Reimbursement',
      pt: 'Ananya (Self)',
      hosp: '',
      amt: '',
      dt: '2026-12-08',
      why: '',
      docs: false,
      cMsg: '',
      cOk: true,
      cl: [
        { id: 'CLM-24118', f: 'Diya Iyer · fever, 2-day admission', t: 'Cashless', a: 38400, st: 'Settled', s: 4 },
        { id: 'CLM-23960', f: 'Self · dental OPD', t: 'OPD', a: 2150, st: 'Settled', s: 4 },
        { id: 'CLM-23702', f: 'S. Venkatesh · cataract surgery', t: 'Reimbursement', a: 46000, st: 'Approved', s: 3 },
        { id: 'CLM-23511', f: 'Self · eye test and glasses', t: 'OPD', a: 3900, st: 'Rejected', s: 2 },
      ],
      sel: 2,
      dn: '',
      dr: 'Mother',
      deps: [],
      hq: '',
      sp: 'All',
      hc: -1,
      hcDone: '',
      steps: 6420,
      eap: false,
      fq: -1,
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

    const USED = 84400,
      SUM = 500000;
    const FAM = [
      ['Ananya Iyer', 'Self · age 34', 'Covered'],
      ['Rohit Iyer', 'Spouse · age 36', 'Covered'],
      ['Diya Iyer', 'Daughter · age 6', 'Covered'],
      ['S. Venkatesh', 'Father · age 64 · parental top-up', 'Covered'],
    ].concat(s.deps);
    const CTN = {
      'Cashless pre-authorisation':
        'For planned treatment at a network hospital. The hospital sends this to the insurer; you just confirm the details here so HR can follow up.',
      Reimbursement:
        'You paid the hospital yourself. Upload the papers within 30 days of discharge; money reaches your salary account in about 10 working days.',
      OPD: 'Doctor visits, tests and medicines without admission, paid from your OPD wallet (₹8,950 left of ₹15,000).',
    };
    const HOSP = [
      ['Partner Multispeciality · Madhapur', '2.1 km · cashless · all specialities', 'General'],
      ['Rainbow Children’s Hospital · Kondapur', '4.1 km · cashless · paediatrics', 'Children'],
      ['Eye Care Centre · Hitech City', '3.0 km · cashless · OPD and surgery', 'Eye'],
      ['Heart & Ortho Institute · Gachibowli', '6.8 km · cashless · cardiac, ortho', 'Heart'],
      ['Smile Dental · Kondapur', '3.6 km · OPD wallet · dental', 'Dental'],
      ['Women & Maternity Clinic · Jubilee Hills', '9.2 km · cashless · maternity', 'Maternity'],
    ];
    const q = (s.hq || '').toLowerCase();
    const hl = HOSP.filter(
      (h) => (s.sp === 'All' || h[2] === s.sp) && (!q || (h[0] + h[1]).toLowerCase().indexOf(q) >= 0),
    );
    const TRK = ['Submitted', 'Documents checked', 'Approved', 'Paid / settled'];
    const c = s.cl[Math.min(s.sel, s.cl.length - 1)];
    const ms = (ok) =>
      'padding: 10px 14px; border-radius: 12px; font-size: 13.5px; font-weight: 700; ' +
      (ok ? 'background: rgba(43,172,118,0.16); color: #5FD49B' : 'background: rgba(201,71,90,0.18); color: #F38B99');
    const submit = () => {
      const a = Number(s.amt);
      if (!a || a <= 0) return this.setState({ cMsg: 'Enter the amount on the final bill.', cOk: false });
      if (!(s.hosp || '').trim() || !(s.why || '').trim())
        return this.setState({ cMsg: 'Add the hospital and what the treatment was for.', cOk: false });
      if (!s.docs)
        return this.setState({
          cMsg: 'Tick the box once your bill, discharge summary and prescriptions are ready.',
          cOk: false,
        });
      if (s.ct === 'OPD' && a > 8950)
        return this.setState({ cMsg: 'OPD claims are limited to your wallet balance of ₹8,950.', cOk: false });
      const id = 'CLM-' + (24119 + s.cl.length);
      this.setState({
        cl: [
          {
            id,
            f: s.pt.replace(/ \(.*\)/, '') + ' · ' + s.why,
            t: s.ct === 'Cashless pre-authorisation' ? 'Cashless' : s.ct,
            a,
            st: 'Submitted',
            s: 1,
          },
        ].concat(s.cl),
        sel: 0,
        cMsg: id + ' submitted. The TPA checks documents within 3 working days; track it below.',
        cOk: true,
        hosp: '',
        amt: '',
        why: '',
        docs: false,
      });
    };
    const FAQ = [
      [
        'Do I pay anything at a network hospital?',
        'No, as long as the treatment is covered. You only pay for non-medical items like toiletries, attendant food or a room above your eligibility (single private room).',
      ],
      [
        'How long does a reimbursement take?',
        'About 10 working days after all documents are received. You can see each step in the claim tracker above.',
      ],
      [
        'Can I add my parents?',
        'Yes, at renewal in March. Cover is ₹3,00,000 per parent, and the premium (about ₹14,000 a year per parent) is deducted from your salary in 12 instalments.',
      ],
      [
        'What if I leave Zebrold IHL?',
        'Cover continues until your last working day. You can then move to an individual policy with the same insurer without new waiting periods, if you apply within 30 days.',
      ],
      [
        'Is my counselling really confidential?',
        'Yes. The Employee Assistance Programme is run by an outside provider. Zebrold IHL only receives anonymous totals, never names.',
      ],
    ];
    const pctUsed = Math.round((USED / SUM) * 100);
    return {
      summary:
        'Your family is covered for ' +
        inr(SUM) +
        ' of hospital treatment this year, and ' +
        inr(SUM - USED) +
        ' is still available. You also have life cover of three times your annual salary and accident cover of ' +
        inr(1000000) +
        ', on and off duty, at no cost to you.',
      covers: [
        ['Health cover (family floater)', inr(SUM), 'Policy year Apr 2026 – Mar 2027'],
        ['Life cover', '3 × annual CTC', 'Group term life · nominee Rohit Iyer'],
        ['Accident cover', inr(1000000), '24x7, on and off duty'],
        ['OPD wallet', inr(8950), 'left of ₹15,000 this year'],
      ].map((x) => ({ a: x[0], b: x[1], c: x[2] })),
      usedTxt: inr(USED) + ' of ' + inr(SUM) + ' · ' + pctUsed + '%',
      usedBar: bar(pctUsed),
      benefits: [
        ['Room rent', 'Single private room'],
        ['Maternity', '₹75,000 · normal or C-section'],
        ['Pre-existing illness', 'Covered from day one'],
        ['Ambulance', 'Up to ₹3,000 a trip'],
        ['Day-care procedures', 'All covered, no admission needed'],
        ['Co-pay', 'None for you or your family'],
        ['Parents (optional)', '₹3,00,000 each · premium paid by you'],
      ].map((x) => ({ a: x[0], b: x[1] })),
      fam: FAM.map((f) => ({ n: f[0], r: f[1], st: f[2], sp: pill(f[2] === 'Covered' ? 'ok' : 'warn') })),
      rels: ['Mother', 'Father', 'Spouse', 'Son', 'Daughter'].map((r) => ({
        label: r,
        pick: () => this.setState({ dr: r }),
        style: chip(s.dr === r),
      })),
      dn: s.dn,
      setDn: (e) => this.setState({ dn: val(e) }),
      addFam: () => {
        if (!(s.dn || '').trim()) return;
        this.setState({ deps: s.deps.concat([[s.dn, s.dr + ' · waiting for HR check', 'Pending']]), dn: '' });
      },
      cts: Object.keys(CTN).map((k) => ({
        label: k,
        pick: () => this.setState({ ct: k, cMsg: '' }),
        style: chip(s.ct === k),
      })),
      ctNote: CTN[s.ct],
      pts: FAM.map((f) => f[0].split(' ')[0] + ' (' + f[1].split(' · ')[0] + ')').map((p) => ({
        label: p,
        pick: () => this.setState({ pt: p }),
        style: chip(s.pt === p),
      })),
      amt: s.amt,
      dt: s.dt,
      hosp: s.hosp,
      why: s.why,
      docs: s.docs,
      setAmt: (e) => this.setState({ amt: val(e) }),
      setDt: (e) => this.setState({ dt: val(e) }),
      setHosp: (e) => this.setState({ hosp: val(e) }),
      setWhy: (e) => this.setState({ why: val(e) }),
      togDocs: () => this.setState({ docs: !s.docs }),
      DocsBox: box(s.docs),
      DocsMk: '✓',
      submit,
      cMsgOn: !!s.cMsg,
      cMsg: s.cMsg,
      cMsgSt: ms(s.cOk),
      claims: s.cl.map((x, i) => ({
        id: x.id,
        f: x.f,
        t: x.t,
        a: inr(x.a),
        st: x.st,
        sp: pill(x.st === 'Settled' || x.st === 'Approved' ? 'ok' : x.st === 'Rejected' ? 'bad' : 'warn'),
        pick: () => this.setState({ sel: i }),
        row:
          'width: 100%; display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 12px 14px; margin-bottom: 6px; border-radius: 14px; cursor: pointer; ' +
          (i === s.sel
            ? 'background: rgba(123,45,54,0.35); border: 1px solid rgba(242,184,193,0.4)'
            : 'background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08)'),
      })),
      track: TRK.map((n, i) => {
        const rej = c.st === 'Rejected' && i === c.s;
        const done = i < c.s;
        return {
          n: rej ? 'Rejected' : n,
          d: rej ? 'Bill missing · re-submit' : done ? 'Done' : 'Waiting',
          st:
            'padding: 10px; border-radius: 12px; text-align: center; ' +
            (rej
              ? 'background: rgba(201,71,90,0.22); color: #F38B99'
              : done
                ? 'background: #7B2D36; color: #FFFFFF'
                : 'background: rgba(255,255,255,0.05); color: #B9A6AA'),
        };
      }),
      hq: s.hq,
      setHq: (e) => this.setState({ hq: val(e) }),
      specs: ['All', 'General', 'Children', 'Eye', 'Heart', 'Dental', 'Maternity'].map((k) => ({
        label: k,
        pick: () => this.setState({ sp: k }),
        style: chip(s.sp === k),
      })),
      hosps: hl.map((h) => ({
        n: h[0],
        m: h[1],
        map: 'https://www.google.com/maps/search/' + encodeURIComponent(h[0] + ' Hyderabad'),
      })),
      noHosp: hl.length === 0,
      hcs: ['Sat 12 Dec · 08:00', 'Sat 19 Dec · 08:00', 'Sat 9 Jan · 08:30'].map((t, i) => ({
        label: t,
        pick: () => this.setState({ hc: i, hcDone: '' }),
        style: chip(s.hc === i),
      })),
      hcBtn: s.hcDone ? 'Booked ✓ · ' + s.hcDone : 'Book health check',
      bookHc: () => {
        if (s.hc < 0) return;
        this.setState({ hcDone: ['Sat 12 Dec', 'Sat 19 Dec', 'Sat 9 Jan'][s.hc] });
      },
      stepTxt: s.steps.toLocaleString('en-IN') + ' of 8,000 a day',
      stepBar: bar((s.steps / 8000) * 100, s.steps >= 8000 ? '#2BAC76' : 'linear-gradient(90deg, #2BAC76, #5FD49B)'),
      sync: () => this.setState({ steps: Math.min(9500, s.steps + 940) }),
      eapBtn: s.eap ? 'Request sent ✓ · a counsellor will call you' : 'Ask for a call back',
      bookEap: () => this.setState({ eap: true }),
      faq: FAQ.map((f, i) => ({
        q: f[0],
        a: f[1],
        open: s.fq === i,
        ic: s.fq === i ? '−' : '+',
        tog: () => this.setState({ fq: s.fq === i ? -1 : i }),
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
          <Rail active="Insurance" v={v} />
          <Sidebar active="Insurance" v={v} />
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
                  <Icon name="heart" size={17} />
                </span>
                <span style={{ fontSize: '22px', fontWeight: '900' }}>{'Insurance & Wellbeing'}</span>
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
                    {'Insurance & Wellbeing'}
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
                    Your health, life and accident cover explained simply, how to make a claim, the hospitals you can
                    use without paying, and the support Zebrold IHL offers to keep you and your family well.
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <Link
                    to="/employee/time-off"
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
                    {'Leave & time-off'}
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
                    Make a claim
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
                  YOUR COVER IN ONE LINE
                </div>
                <p
                  style={{
                    fontSize: '17px',
                    lineHeight: '1.6',
                    color: '#F5ECEE',
                    margin: '8px 0 0',
                    maxWidth: '920px',
                  }}
                >
                  {v.summary}
                </p>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                    gap: '14px',
                    marginTop: '18px',
                  }}
                >
                  {v.covers.map((c, ix) => (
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
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{c.a}</div>
                      <div style={{ fontSize: '26px', fontWeight: '900', marginTop: '4px' }}>{c.b}</div>
                      <div style={{ fontSize: '12.5px', color: '#D9C8CB', marginTop: '4px', lineHeight: '1.45' }}>
                        {c.c}
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: '18px' }}>
                  <div
                    style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px', color: '#D9C8CB' }}
                  >
                    <span>Health cover used this policy year</span>
                    <strong style={{ color: '#F5ECEE' }}>{v.usedTxt}</strong>
                  </div>
                  <div
                    style={{
                      height: '10px',
                      borderRadius: '999px',
                      background: 'rgba(255,255,255,0.08)',
                      marginTop: '8px',
                      overflow: 'hidden',
                    }}
                  >
                    <div style={css(v.usedBar)} />
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '16px' }}>
                  <a
                    href="data:text/plain;charset=utf-8,Zebrold%20IHL%20Group%20Mediclaim%20e-card%0APolicy%20ZB-GMC-2026-0142%0AMember%3A%20Ananya%20Iyer%20(ZB-00142)%0ATPA%20helpdesk%3A%201800%20425%200142"
                    download="Zebrold_ecard_ZB-00142.txt"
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
                    Download e-card
                  </a>
                  <a
                    href="data:text/plain;charset=utf-8,Zebrold%20IHL%20Group%20Mediclaim%20policy%20document%20(demo%20copy)"
                    download="Zebrold_policy_2026.txt"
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
                    Policy document
                  </a>
                  <a
                    href="tel:18004250142"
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
                    Call TPA · 1800 425 0142
                  </a>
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
                    WHAT IS COVERED
                  </div>
                  <h2 style={{ fontSize: '19px', fontWeight: '900', margin: '0', color: '#FFFFFF', marginTop: '6px' }}>
                    Your health plan, simply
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
                    Everything below is paid by Zebrold IHL for you, your spouse and up to two children. Parents can be
                    added for a premium deducted from your salary.
                  </p>
                  <div style={{ marginTop: '10px' }}>
                    {v.benefits.map((b, ix) => (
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
                        <span style={{ fontSize: '14px', fontWeight: '700' }}>{b.a}</span>
                        <span style={{ fontSize: '13.5px', color: '#F5ECEE', textAlign: 'right' }}>{b.b}</span>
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
                    FAMILY
                  </div>
                  <h2 style={{ fontSize: '19px', fontWeight: '900', margin: '0', color: '#FFFFFF', marginTop: '6px' }}>
                    Who is covered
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
                    Add a new family member within 30 days of a marriage, birth or adoption, or during renewal in March.
                    HR checks the document and the insurer adds them within 3 working days.
                  </p>
                  <div style={{ marginTop: '10px' }}>
                    {v.fam.map((f, ix) => (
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
                          <div style={{ fontWeight: '800', fontSize: '14px' }}>{f.n}</div>
                          <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{f.r}</div>
                        </div>
                        <span style={css(f.sp)}>{f.st}</span>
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
                    Add a family member
                  </label>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {v.rels.map((x, ix) => (
                      <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                        {x.label}
                      </button>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
                    <input
                      value={v.dn ?? ''}
                      onChange={v.setDn}
                      placeholder="Full name as on Aadhaar"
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
                    <button
                      type="button"
                      onClick={v.addFam}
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
                        height: '44px',
                      }}
                    >
                      Send to HR
                    </button>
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
                  CLAIMS
                </div>
                <h2 style={{ fontSize: '19px', fontWeight: '900', margin: '0', color: '#FFFFFF', marginTop: '6px' }}>
                  Make a claim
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
                  At a network hospital show your e-card and the hospital claims directly (cashless): you pay nothing
                  covered by the policy. Anywhere else, pay first and claim back here within 30 days of discharge with
                  the final bill, discharge summary and prescriptions.
                </p>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '20px',
                    marginTop: '6px',
                  }}
                >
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
                      Claim type
                    </label>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      {v.cts.map((x, ix) => (
                        <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                          {x.label}
                        </button>
                      ))}
                    </div>
                    <p
                      style={{
                        lineHeight: '1.65',
                        color: '#D9C8CB',
                        margin: '8px 0 0',
                        maxWidth: '860px',
                        fontSize: '13px',
                      }}
                    >
                      {v.ctNote}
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
                      Patient
                    </label>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      {v.pts.map((x, ix) => (
                        <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                          {x.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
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
                          Amount (₹)
                        </label>
                        <input
                          type="number"
                          value={v.amt ?? ''}
                          onChange={v.setAmt}
                          placeholder="0"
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
                          Treatment date
                        </label>
                        <input
                          type="date"
                          value={v.dt ?? ''}
                          onChange={v.setDt}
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
                      Hospital or clinic
                    </label>
                    <input
                      value={v.hosp ?? ''}
                      onChange={v.setHosp}
                      placeholder="Name and area"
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
                    />{' '}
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
                      What was the treatment for?
                    </label>
                    <input
                      value={v.why ?? ''}
                      onChange={v.setWhy}
                      placeholder="For example: 2-day admission for viral fever"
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
                    />{' '}
                    <button
                      type="button"
                      onClick={v.togDocs}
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
                      <span style={css(v.DocsBox)}>{v.DocsMk}</span>I have the bill, discharge summary and prescriptions
                      ready to upload
                    </button>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '14px' }}>
                      <button
                        type="button"
                        onClick={v.submit}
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
                        Submit claim
                      </button>
                    </div>
                    {v.cMsgOn ? <div style={css(`${v.cMsgSt ?? ''}; margin-top: 12px`)}>{v.cMsg}</div> : null}
                  </div>
                </div>
                <div style={{ marginTop: '22px' }}>
                  <div style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '0.14em', color: '#F2B8C1' }}>
                    CLAIM TRACKER · SELECT A CLAIM
                  </div>
                  <div style={{ marginTop: '8px' }}>
                    {v.claims.map((c, ix) => (
                      <button key={ix} type="button" onClick={c.pick} style={css(c.row)}>
                        <span style={{ textAlign: 'left' }}>
                          <span style={{ display: 'block', fontWeight: '800', fontSize: '14px', color: '#F5ECEE' }}>
                            {c.id} · {c.f}
                          </span>
                          <span style={{ display: 'block', fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                            {c.t} · {c.a}
                          </span>
                        </span>
                        <span style={css(c.sp)}>{c.st}</span>
                      </button>
                    ))}
                  </div>
                  <div
                    style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', marginTop: '14px' }}
                  >
                    {v.track.map((t, ix) => (
                      <div key={ix} style={css(t.st)}>
                        <div style={{ fontSize: '12.5px', fontWeight: '800' }}>{t.n}</div>
                        <div style={{ fontSize: '11.5px', opacity: '0.8', marginTop: '2px' }}>{t.d}</div>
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
                    NETWORK HOSPITALS
                  </div>
                  <h2 style={{ fontSize: '19px', fontWeight: '900', margin: '0', color: '#FFFFFF', marginTop: '6px' }}>
                    Cashless hospitals near you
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
                    Show your e-card at the insurance desk. For planned treatment, ask the hospital to send a
                    pre-authorisation at least 48 hours ahead; emergencies are approved within 2 hours.
                  </p>
                  <input
                    value={v.hq ?? ''}
                    onChange={v.setHq}
                    placeholder="Search by name or area"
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
                      marginTop: '14px',
                    }}
                  />
                  <div style={{ marginTop: '10px' }}>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      {v.specs.map((x, ix) => (
                        <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                          {x.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div style={{ marginTop: '8px' }}>
                    {v.hosps.map((h, ix) => (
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
                          <div style={{ fontWeight: '800', fontSize: '14px' }}>{h.n}</div>
                          <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{h.m}</div>
                        </div>
                        <SmartLink
                          href={h.map}
                          target="_blank"
                          rel="noopener"
                          style={{
                            fontSize: '13px',
                            fontWeight: '800',
                            color: '#F2B8C1',
                            textDecoration: 'none',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          Directions ↗
                        </SmartLink>
                      </div>
                    ))}
                    {v.noHosp ? (
                      <p
                        style={{
                          fontSize: '14px',
                          lineHeight: '1.65',
                          color: '#D9C8CB',
                          margin: '8px 0 0',
                          maxWidth: '860px',
                        }}
                      >
                        No hospital matches that search.
                      </p>
                    ) : null}
                  </div>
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
                      WELLBEING
                    </div>
                    <h2
                      style={{ fontSize: '19px', fontWeight: '900', margin: '0', color: '#FFFFFF', marginTop: '6px' }}
                    >
                      Free annual health check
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
                      A full check-up for you and your spouse once a year at Apollo Clinic, Madhapur: blood tests, ECG,
                      eye and dental. Results come to you only, never to the company.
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
                      Pick a slot
                    </label>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      {v.hcs.map((x, ix) => (
                        <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                          {x.label}
                        </button>
                      ))}
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '12px' }}>
                      <button
                        type="button"
                        onClick={v.bookHc}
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
                        {v.hcBtn}
                      </button>
                    </div>
                    <div style={{ marginTop: '16px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                        <span style={{ fontWeight: '800' }}>Step challenge · December</span>
                        <span style={{ color: '#B9A6AA' }}>{v.stepTxt}</span>
                      </div>
                      <div
                        style={{
                          height: '8px',
                          borderRadius: '999px',
                          background: 'rgba(255,255,255,0.08)',
                          marginTop: '8px',
                          overflow: 'hidden',
                        }}
                      >
                        <div style={css(v.stepBar)} />
                      </div>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginTop: '10px',
                          gap: '10px',
                          flexWrap: 'wrap',
                        }}
                      >
                        <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>
                          Reach 8,000 a day on average to earn ₹500 in your fitness allowance.
                        </span>
                        <button
                          type="button"
                          onClick={v.sync}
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
                            height: '34px',
                            fontSize: '12px',
                          }}
                        >
                          Sync steps
                        </button>
                      </div>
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
                      EMPLOYEE ASSISTANCE PROGRAMME
                    </div>
                    <h2
                      style={{ fontSize: '19px', fontWeight: '900', margin: '0', color: '#FFFFFF', marginTop: '6px' }}
                    >
                      Someone to talk to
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
                      Free, confidential counselling for you and your family about stress, relationships, money or
                      health worries. Six sessions a year, in English, Telugu, Hindi or Tamil. HR and your manager never
                      see who uses it.
                    </p>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '14px' }}>
                      <a
                        href="tel:18001020142"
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
                        Call 1800 102 0142 · 24x7
                      </a>
                      <button
                        type="button"
                        onClick={v.bookEap}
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
                        {v.eapBtn}
                      </button>
                    </div>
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
                  QUESTIONS
                </div>
                <h2 style={{ fontSize: '19px', fontWeight: '900', margin: '0', color: '#FFFFFF', marginTop: '6px' }}>
                  Common questions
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
                  Quick answers to what employees ask the HR desk most often about insurance.
                </p>
                <div style={{ marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {v.faq.map((q, ix) => (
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
                        onClick={q.tog}
                        style={{
                          width: '100%',
                          display: 'flex',
                          justifyContent: 'space-between',
                          gap: '12px',
                          padding: '14px 18px',
                          background: 'none',
                          border: 'none',
                          color: '#F5ECEE',
                          cursor: 'pointer',
                          textAlign: 'left',
                          font: '800 14.5px Lato, sans-serif',
                        }}
                      >
                        <span>{q.q}</span>
                        <span style={{ color: '#F2B8C1' }}>{q.ic}</span>
                      </button>
                      {q.open ? (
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
                          {q.a}
                        </p>
                      ) : null}
                    </div>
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
