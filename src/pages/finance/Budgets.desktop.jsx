import { Component } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import { css } from '../../lib/css.js';
import { Rail, Sidebar, TopBar } from '../../components/shell/Finance.jsx';

export default class FinanceBudgetsDesktop extends Component {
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
    this.state = { sel: 1, edit: {}, v: '', req: [], rq: '', rw: '' };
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

    const val = (e) => (e && e.target ? e.target.value : '');

    const D = [
      ['Engineering & Design', 'Dr. S. Menon', 240, 171],
      ['Manufacturing & Assembly', 'K. Raman', 520, 402],
      ['Quality & Testing', 'Meera J.', 130, 98],
      ['Testing (new division)', 'Meera J.', 60, 55],
      ['HR & Administration', 'Lakshmi Venkataraman', 90, 61],
      ['Finance', 'R. Agarwal', 45, 29],
      ['IT & Systems', 'S. Varma', 110, 84],
    ];
    const bud = (i) => (s.edit[i] !== undefined ? s.edit[i] : D[i][2]);
    const d = D[s.sel];
    const b0 = bud(s.sel);
    const pc = Math.round((d[3] / b0) * 100);
    return {
      divs: D.map((x, i) => {
        const p = Math.round((x[3] / bud(i)) * 100);
        return {
          n: x[0],
          h: 'Head · ' + x[1],
          t: '₹' + x[3] + ' L of ₹' + bud(i) + ' L',
          p: p + '%',
          bar:
            'height: 8px; border-radius: 999px; background: ' +
            (p >= 90 ? '#F38B99' : p >= 75 ? '#C98A00' : '#5FD49B') +
            '; width: ' +
            Math.min(100, p) +
            '%',
          go: () => this.setState({ sel: i, v: '' }),
          row:
            'padding: 12px; border-radius: 10px; cursor: pointer; border: 1.5px solid ' +
            (s.sel === i
              ? '#7B2D36; background: rgba(255,255,255,0.065)'
              : '#E5E5E5; background: rgba(255,255,255,0.065)'),
        };
      }),
      dT: d[0],
      dM: 'Head · ' + d[1] + ' · ' + pc + '% used',
      left: '₹' + (b0 - d[3]) + ' L left of ₹' + b0 + ' L',
      cats: [
        ['People', 0.58],
        ['Materials & parts', 0.22],
        ['Tools & equipment', 0.1],
        ['Travel & training', 0.06],
        ['Other', 0.04],
      ].map((c) => ({
        a: c[0],
        b: '₹' + Math.round(d[3] * c[1]) + ' L',
        bar: 'height: 6px; border-radius: 999px; background: #7B2D36; width: ' + Math.round(c[1] * 100) + '%',
      })),
      warn: pc >= 90,
      warnTxt: d[0] + ' has used ' + pc + '% of its budget. New purchase orders need CFO approval.',
      v: s.v,
      onV: (e) => this.setState({ v: val(e) }),
      setB: () =>
        Number(s.v) > 0 && this.setState({ edit: Object.assign({}, s.edit, { [s.sel]: Number(s.v) }), v: '' }),
      rq: s.rq,
      rw: s.rw,
      onRq: (e) => this.setState({ rq: val(e) }),
      onRw: (e) => this.setState({ rw: val(e) }),
      ask: () =>
        s.rq &&
        this.setState({
          req: [[d[0], '₹' + s.rq + ' L', s.rw.trim() || 'More work this quarter', 'Sent to executives']].concat(s.req),
          rq: '',
          rw: '',
        }),
      reqs: s.req
        .concat([['Testing (new division)', '₹8 L', 'Second test rig for H320 traction trials', 'Executive review']])
        .map((r) => ({ a: r[0] + ' · ' + r[1], b: r[2], st: r[3], sp: pill('Pending') })),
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
          <Rail active="Budgets" v={v} />
          <Sidebar active="Budgets" v={v} />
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
                  <Icon name="piggy-bank" size={17} />
                </span>
                <span style={{ fontSize: '22px', fontWeight: '900' }}>Budgets by Division</span>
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
                    Budgets by Division
                  </h1>
                  <div style={{ fontSize: '13px', color: '#B9A6AA', marginTop: '4px' }}>
                    Yearly budget, spend and requests for every division, including new divisions executives create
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
                    to="/finance/invoices"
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
                    {'Invoices & payments'}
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Total budget</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    ₹11.95 Cr
                  </div>
                  <div style={{ fontSize: '12px', color: '#B9A6AA', fontWeight: '700', marginTop: '4px' }}>
                    7 divisions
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Spent so far</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    ₹9.0 Cr
                  </div>
                  <div style={{ fontSize: '12px', color: '#B9A6AA', fontWeight: '700', marginTop: '4px' }}>75%</div>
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Over 90%</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    1
                  </div>
                  <div style={{ fontSize: '12px', color: '#F38B99', fontWeight: '700', marginTop: '4px' }}>
                    Testing (new division)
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Requests open</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    1
                  </div>
                  <div style={{ fontSize: '12px', color: '#F2C14E', fontWeight: '700', marginTop: '4px' }}>₹8 L</div>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Divisions · 2026–27</h2>
                  </div>
                  <div style={{ display: 'grid', gap: '8px' }}>
                    {v.divs.map((d, ix) => (
                      <div key={ix} onClick={d.go} style={css(d.row)}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                          <div>
                            <div style={{ fontWeight: '700', fontSize: '13.5px' }}>{d.n}</div>
                            <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>
                              {d.h} · {d.t}
                            </div>
                          </div>
                          <strong style={{ fontSize: '13.5px' }}>{d.p}</strong>
                        </div>
                        <div
                          style={{
                            height: '8px',
                            borderRadius: '999px',
                            background: 'rgba(255,255,255,0.065)',
                            marginTop: '8px',
                          }}
                        >
                          <div style={css(d.bar)} />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '10px' }}>
                    Divisions are created by executives in Divisions. New ones appear here with a starting budget.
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>{v.dT}</h2>
                  </div>
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{v.dM}</div>
                  <div style={{ fontSize: '26px', fontWeight: '900', margin: '8px 0' }}>{v.left}</div>
                  {v.warn ? (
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
                      {v.warnTxt}
                    </div>
                  ) : null}
                  <div style={{ fontWeight: '700', fontSize: '13.5px', marginTop: '12px' }}>Spent by category</div>
                  {v.cats.map((c, ix) => (
                    <div key={ix} style={{ padding: '7px 0' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                        <span>{c.a}</span>
                        <strong>{c.b}</strong>
                      </div>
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
                    </div>
                  ))}
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-end', marginTop: '12px' }}>
                    <label
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '6px',
                        fontSize: '13px',
                        fontWeight: '700',
                        flex: '1',
                      }}
                    >
                      Change yearly budget (₹ lakh)
                      <input
                        type="number"
                        value={v.v ?? ''}
                        onInput={v.onV}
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
                    <button
                      type="button"
                      onClick={v.setB}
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
                      Update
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
                  <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Ask executives for more budget</h2>
                </div>
                <div
                  style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '12px' }}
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
                    Amount (₹ lakh)
                    <input
                      type="number"
                      placeholder="0"
                      value={v.rq ?? ''}
                      onInput={v.onRq}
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
                    Reason
                    <input
                      type="text"
                      placeholder="What it is for"
                      value={v.rw ?? ''}
                      onInput={v.onRw}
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
                    Send request
                  </button>
                </div>
                {v.reqs.map((r, ix) => (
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
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>{r.a}</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{r.b}</div>
                    </div>
                    <span style={css(r.sp)}>{r.st}</span>
                  </div>
                ))}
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
                      to="/finance/payroll"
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
                        <Icon name="payslip" size={14} />
                      </span>
                      {'Payroll & Payslips'}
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
                    Ask a question about budgets by division and get an answer in the portal chat. Most questions are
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
