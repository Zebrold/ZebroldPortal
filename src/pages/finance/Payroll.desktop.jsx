import { Component } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import { css } from '../../lib/css.js';
import { Rail, Sidebar, TopBar } from '../../components/shell/Finance.jsx';

export default class FinancePayrollDesktop extends Component {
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
    this.state = { m: 'December 2026', step: 2, q: '', sel: 0, hold: [] };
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
      ['Ananya Iyer', 'ZB-00142', 'Manufacturing & Assembly', 31000, 1934, 200, 0, 596],
      ['Vikram N.', 'ZB-00097', 'Manufacturing & Assembly', 38000, 2380, 200, 1250, 0],
      ['Leena F.', 'ZB-00152', 'Engineering & Design', 42000, 2620, 200, 2100, 0],
      ['Meera J.', 'ZB-00058', 'Quality & Testing', 64000, 3900, 200, 6400, 0],
      ['S. Prakash', 'ZB-00110', 'Manufacturing & Assembly', 29000, 1810, 200, 0, 1192],
      ['R. Kiran', 'ZB-00160', 'Manufacturing & Assembly', 18000, 1120, 0, 0, 149],
      ['K. Shah', 'ZB-00071', 'Finance', 52000, 3240, 200, 4100, 0],
      ['F. Khan', 'ZB-00133', 'IT & Systems', 46000, 2860, 200, 3300, 2384],
    ];
    const ST = [
      'Attendance locked',
      'Deductions checked',
      'HR review',
      'CFO approval',
      'Bank file sent',
      'Payslips published',
    ];
    const r = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
    const q = s.q.toLowerCase();
    const rows = P.map((p, i) => [p, i]).filter(([p]) => !q || (p[0] + p[1] + p[2]).toLowerCase().includes(q));
    const p = P[s.sel];
    const ded = p[4] + p[5] + p[6] + p[7];
    return {
      ms: ['October 2026', 'November 2026', 'December 2026'].map((x) => ({
        label: x,
        pick: () => this.setState({ m: x, step: x === 'December 2026' ? 2 : 6 }),
        style: chip(s.m === x),
      })),
      steps: ST.map((x, i) => ({
        label: (i < s.step ? '✓ ' : i + 1 + '. ') + x,
        style:
          'flex: 1 1 140px; padding: 10px; border-radius: 10px; font-size: 12.5px; font-weight: 700; ' +
          (i < s.step
            ? 'background: rgba(43,172,118,0.16); color: #5FD49B'
            : i === s.step
              ? 'background: #7B2D36; color: #FFFFFF'
              : 'background: rgba(255,255,255,0.065); color: #B3A0A4'),
      })),
      next: () => this.setState({ step: Math.min(6, s.step + 1) }),
      nextOn: s.step < 6,
      nextLabel: s.step < 6 ? 'Mark “' + ST[s.step] + '” done' : '',
      allDone: s.step >= 6,
      q: s.q,
      onQ: (e) => this.setState({ q: val(e) }),
      rows: rows.map(([p, i]) => ({
        n: p[0],
        id: p[1],
        d: p[2],
        g: r(p[3]),
        dd: r(p[4] + p[5] + p[6] + p[7]),
        cut: p[7] ? r(p[7]) : '—',
        net: r(p[3] - p[4] - p[5] - p[6] - p[7]),
        st: s.hold.includes(i) ? 'On hold' : 'Ready',
        sp: pill(s.hold.includes(i) ? 'Pending' : 'Active'),
        go: () => this.setState({ sel: i }),
      })),
      ps: p[0] + ' · ' + p[1] + ' · ' + s.m,
      psD: p[2],
      lines: [
        ['Gross pay', r(p[3])],
        ['PF (12% of basic)', '− ' + r(p[4])],
        ['Professional tax', '− ' + r(p[5])],
        ['Income tax (TDS)', '− ' + r(p[6])],
        ['Short hours and early logout', p[7] ? '− ' + r(p[7]) : '—'],
      ].map((l) => ({ a: l[0], b: l[1] })),
      net: r(p[3] - ded),
      cutNote: p[7]
        ? 'Includes ' + r(p[7]) + ' cut for short hours, from Attendance & Leave.'
        : 'No attendance deductions this month.',
      cutOn: p[7] > 0,
      holdIt: () =>
        this.setState({ hold: s.hold.includes(s.sel) ? s.hold.filter((x) => x !== s.sel) : s.hold.concat([s.sel]) }),
      holdLabel: s.hold.includes(s.sel) ? 'Release' : 'Put on hold',
      tot:
        r(P.reduce((a, p) => a + p[3], 0)) +
        ' gross · ' +
        r(P.reduce((a, p) => a + p[3] - p[4] - p[5] - p[6] - p[7], 0)) +
        ' net (this list)',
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
          <Rail active="Payroll" v={v} />
          <Sidebar active="Payroll" v={v} showPresence={false} />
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
                  <Icon name="payslip" size={17} />
                </span>
                <span style={{ fontSize: '22px', fontWeight: '900' }}>{'Payroll & Payslips'}</span>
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
                to="/finance/invoices"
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
                    {'Payroll & Payslips'}
                  </h1>
                  <div style={{ fontSize: '13px', color: '#B9A6AA', marginTop: '4px' }}>
                    Run monthly payroll step by step, check deductions and preview each payslip
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <Link
                    to="/finance/dashboard"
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
                    Finance dashboard
                  </Link>
                  <Link
                    to="/finance/expenses"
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
                    {'Expenses & claims'}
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
                  <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Payroll run</h2>
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '10px',
                    flexWrap: 'wrap',
                    marginBottom: '12px',
                  }}
                >
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {v.ms.map((x, ix) => (
                      <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                        {x.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {v.steps.map((x, ix) => (
                    <span key={ix} style={css(x.style)}>
                      {x.label}
                    </span>
                  ))}
                </div>
                <div style={{ marginTop: '12px' }}>
                  {v.nextOn ? (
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
                      {v.nextLabel}
                    </button>
                  ) : null}
                  {v.allDone ? (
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
                      Payroll complete · bank file sent and payslips published to every employee.
                    </div>
                  ) : null}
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Employees · {v.tot}</h2>
                  </div>
                  <input
                    placeholder="Search name, ID or department"
                    value={v.q ?? ''}
                    onInput={v.onQ}
                    style={{
                      height: '42px',
                      border: '1.5px solid rgba(255,255,255,0.12)',
                      borderRadius: '8px',
                      padding: '0 10px',
                      font: '14px Lato, sans-serif',
                      background: 'rgba(255,255,255,0.065)',
                      color: '#F5ECEE',
                      width: '100%',
                      boxSizing: 'border-box',
                      marginBottom: '8px',
                    }}
                  />
                  <div style={{ overflowX: 'auto' }}>
                    <div style={{ minWidth: '640px' }}>
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: '1.3fr 0.8fr 0.8fr 0.8fr 0.8fr 0.8fr 0.7fr',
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
                        <span>Employee</span>
                        <span>ID</span>
                        <span>Gross</span>
                        <span>Deductions</span>
                        <span>Short-hours cut</span>
                        <span>Net pay</span>
                        <span>Status</span>
                      </div>
                      {v.rows.map((r, ix) => (
                        <div
                          key={ix}
                          style={{
                            display: 'grid',
                            gridTemplateColumns: '1.3fr 0.8fr 0.8fr 0.8fr 0.8fr 0.8fr 0.7fr',
                            gap: '12px',
                            padding: '11px 4px',
                            borderBottom: '1px solid rgba(255,255,255,0.12)',
                            alignItems: 'center',
                            fontSize: '13px',
                          }}
                        >
                          <span onClick={r.go} style={{ fontWeight: '700', cursor: 'pointer', color: '#F2B8C1' }}>
                            {r.n}
                          </span>
                          <span style={{ minWidth: '0', overflowWrap: 'anywhere' }}>{r.id}</span>
                          <span style={{ minWidth: '0', overflowWrap: 'anywhere' }}>{r.g}</span>
                          <span style={{ minWidth: '0', overflowWrap: 'anywhere' }}>{r.dd}</span>
                          <span style={{ minWidth: '0', overflowWrap: 'anywhere' }}>{r.cut}</span>
                          <span style={{ minWidth: '0', overflowWrap: 'anywhere', fontWeight: '700' }}>{r.net}</span>
                          <span>
                            <span style={css(r.sp)}>{r.st}</span>
                          </span>
                        </div>
                      ))}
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Payslip preview</h2>
                  </div>
                  <div style={{ fontWeight: '900', fontSize: '15px' }}>{v.ps}</div>
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{v.psD}</div>
                  {v.lines.map((l, ix) => (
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
                      <span style={{ fontSize: '13.5px' }}>{l.a}</span>
                      <strong style={{ fontSize: '13.5px' }}>{l.b}</strong>
                    </div>
                  ))}
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '12px',
                      borderRadius: '10px',
                      background: 'rgba(255,255,255,0.065)',
                      marginTop: '10px',
                    }}
                  >
                    <strong>Net pay</strong>
                    <strong style={{ fontSize: '20px' }}>{v.net}</strong>
                  </div>
                  {v.cutOn ? (
                    <div
                      style={{
                        padding: '10px 12px',
                        borderRadius: '8px',
                        background: 'rgba(242,193,78,0.14)',
                        color: '#F2C14E',
                        fontSize: '13px',
                        fontWeight: '700',
                        marginTop: '8px',
                      }}
                    >
                      {v.cutNote}
                    </div>
                  ) : null}
                  <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
                    <a
                      href="data:text/plain;charset=utf-8,Zebrold%20International%20Holdings%20Limited%0ANet%20pay%0A%0AThis%20is%20a%20demo%20copy%20generated%20by%20the%20Zebrold%20IHL%20portal%20prototype."
                      download="Payslip_Dec2026.txt"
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
                      Download PDF
                    </a>
                    <button
                      type="button"
                      onClick={v.holdIt}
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
                      {v.holdLabel}
                    </button>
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
                  <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Unpaid interns · not on payroll</h2>
                </div>
                <div style={{ fontSize: '13.5px', lineHeight: '1.65', color: '#E9DCDE', marginBottom: '8px' }}>
                  Interns marked <strong>Unpaid intern</strong> by HR are left out of every payroll run: no gross pay,
                  PF, tax or attendance deductions are calculated for them. Finance pays only for their benefits,
                  charged to the department budget.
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
                    <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Kiran R. · ZB-INT-0031</div>
                    <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{'Quality & Testing · Jan – Mar 2027'}</div>
                  </div>
                  <span
                    style={{
                      fontSize: '12px',
                      fontWeight: '900',
                      color: '#F2B8C1',
                      background: 'rgba(255,255,255,0.065)',
                      border: '1px solid rgba(255,255,255,0.12)',
                      borderRadius: '999px',
                      padding: '4px 10px',
                    }}
                  >
                    Benefits only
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
                    <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Aditi S. · ZB-INT-0034</div>
                    <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{'Quality & Testing · Jan – Mar 2027'}</div>
                  </div>
                  <span
                    style={{
                      fontSize: '12px',
                      fontWeight: '900',
                      color: '#F2B8C1',
                      background: 'rgba(255,255,255,0.065)',
                      border: '1px solid rgba(255,255,255,0.12)',
                      borderRadius: '999px',
                      padding: '4px 10px',
                    }}
                  >
                    Benefits only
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
                    <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Mohammed Z. · ZB-INT-0029</div>
                    <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>
                      {'Engineering & Design · Nov 2026 – Jan 2027'}
                    </div>
                  </div>
                  <span
                    style={{
                      fontSize: '12px',
                      fontWeight: '900',
                      color: '#F2B8C1',
                      background: 'rgba(255,255,255,0.065)',
                      border: '1px solid rgba(255,255,255,0.12)',
                      borderRadius: '999px',
                      padding: '4px 10px',
                    }}
                  >
                    Benefits only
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
                  <span style={{ fontSize: '13.5px' }}>Benefits cost this month (food, cab, cover)</span>
                  <strong>₹10,350</strong>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Statutory · this month</h2>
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
                    <span style={{ fontSize: '13.5px' }}>PF (employee + company)</span>
                    <strong style={{ fontSize: '13.5px' }}>₹12.9 L</strong>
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
                    <span style={{ fontSize: '13.5px' }}>Professional tax</span>
                    <strong style={{ fontSize: '13.5px' }}>₹31,400</strong>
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
                    <span style={{ fontSize: '13.5px' }}>TDS</span>
                    <strong style={{ fontSize: '13.5px' }}>₹6.8 L</strong>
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
                    <span style={{ fontSize: '13.5px' }}>ESIC</span>
                    <strong style={{ fontSize: '13.5px' }}>₹0.4 L</strong>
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
                    <span style={{ fontSize: '13.5px' }}>Short-hours deductions</span>
                    <strong style={{ fontSize: '13.5px' }}>₹48,600 · 37 people</strong>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Bank transfer</h2>
                  </div>
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>HDFC Bank · salary account ••••0021</div>
                  <div style={{ fontSize: '26px', fontWeight: '900', margin: '8px 0' }}>₹78.6 L</div>
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>159 transfers · file ZB-PAY-1226.txt</div>
                  <div style={{ marginTop: '10px' }}>
                    <a
                      href="data:text/plain;charset=utf-8,Zebrold%20International%20Holdings%20Limited%0A159%20transfers%20%C2%B7%20file%20ZB-PAY-1226.txt%0A%0AThis%20is%20a%20demo%20copy%20generated%20by%20the%20Zebrold%20IHL%20portal%20prototype."
                      download="Salary_bank_file_Dec2026.txt"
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
                      Download bank file
                    </a>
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
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Payroll locked</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                        November · 159 employees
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
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Claim approved</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                        Vikram N. · ₹2,340 travel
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
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Invoice paid</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                        Bharat Steel · ₹18.4 lakh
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
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Budget alert</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                        Testing division at 92%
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
                      to="/finance/dashboard"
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
                      Finance Dashboard
                    </Link>
                    <Link
                      to="/finance/expenses"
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
                        <Icon name="receipt" size={14} />
                      </span>
                      {'Expenses & Claims'}
                    </Link>
                    <Link
                      to="/finance/budgets"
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
                        <Icon name="piggy-bank" size={14} />
                      </span>
                      Budgets by Division
                    </Link>
                    <Link
                      to="/finance/invoices"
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
                        <Icon name="bank" size={14} />
                      </span>
                      {'Invoices, Vendors & Payments'}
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
                      <div style={{ fontWeight: '700', fontSize: '14px' }}>Finance desk</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Payroll and payments · same day</div>
                    </div>
                  </div>
                  <div style={{ fontSize: '13px', color: '#D9C8CB', lineHeight: '1.55' }}>
                    {
                      'Ask a question about payroll & payslips and get an answer in the portal chat. Most questions are answered the same day.'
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
                      to="/finance/dashboard"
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
