import { Component } from 'react';
import { MeInitials } from '../../components/live/Me.jsx';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import { media } from '../../assets/media.js';
import { css } from '../../lib/css.js';
import { TabBar } from '../../components/shell/Finance.jsx';

export default class FinanceExpensesMobile extends Component {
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
    this.state = { f: 'Waiting', sel: 0, st: {}, why: '', err: '' };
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

    const C = [
      ['CLM-5521', 'Vikram N.', 'Travel', 'Vendor visit · Medchal', 2340, 'K. Raman', 'Waiting'],
      ['CLM-5518', 'Leena F.', 'Training', 'CAD course · 3 days', 12500, 'Dr. S. Menon', 'Waiting'],
      ['CLM-5515', 'Ananya Iyer', 'Phone & internet', 'November bill', 800, 'K. Raman', 'Waiting'],
      ['CLM-5510', 'F. Khan', 'Equipment', 'USB-C dock', 6200, 'S. Varma', 'Waiting'],
      ['CLM-5502', 'Meera J.', 'Travel', 'RDSO audit · Lucknow · flights', 18450, 'Dr. S. Menon', 'Approved'],
      ['CLM-5497', 'S. Prakash', 'Meals', 'Overtime dinner', 450, 'K. Raman', 'Rejected'],
    ];
    const stOf = (i) => s.st[i] || C[i][6];
    const c = C[s.sel];
    const decide = (v) => {
      if (v === 'Rejected' && !s.why.trim())
        return this.setState({ err: 'Write why it is rejected; the employee sees this.' });
      this.setState({ st: Object.assign({}, s.st, { [s.sel]: v }), why: '', err: '' });
    };
    const LIM = [
      ['Travel (domestic)', '₹25,000 a trip', 'Manager + Finance'],
      ['Training', '₹25,000 a year', 'Manager + Finance'],
      ['Phone & internet', '₹800 a month', 'Auto-approved with bill'],
      ['Equipment', '₹10,000', 'Manager + IT + Finance'],
      ['Meals', '₹300 a meal', 'Manager'],
    ];
    return {
      lim: LIM.map((l) => ({ a: l[0], b: l[1], c: l[2] })),
      fs: ['Waiting', 'Approved', 'Rejected', 'All'].map((x) => ({
        label: x + ' · ' + C.filter((y, i) => x === 'All' || stOf(i) === x).length,
        pick: () => this.setState({ f: x }),
        style: chip(s.f === x),
      })),
      rows: C.map((x, i) => [x, i])
        .filter(([x, i]) => s.f === 'All' || stOf(i) === s.f)
        .map(([x, i]) => ({
          id: x[0],
          n: x[1],
          t: x[2],
          a: '₹' + x[4].toLocaleString('en-IN'),
          st: stOf(i),
          sp: pill(stOf(i) === 'Waiting' ? 'Pending' : stOf(i)),
          go: () => this.setState({ sel: i }),
          row:
            'padding: 12px; border-radius: 10px; cursor: pointer; display: flex; justify-content: space-between; gap: 10px; border: 1.5px solid ' +
            (s.sel === i
              ? '#7B2D36; background: rgba(255,255,255,0.065)'
              : '#E5E5E5; background: rgba(255,255,255,0.065)'),
        })),
      cT: c[0] + ' · ' + c[1],
      cM: c[2] + ' · ' + c[3],
      cA: '₹' + c[4].toLocaleString('en-IN'),
      chain: [
        ['Submitted by ' + c[1], true],
        ['Approved by manager · ' + c[5], true],
        ['Finance check', stOf(s.sel) !== 'Waiting'],
        ['Paid with next salary', stOf(s.sel) === 'Approved'],
      ].map((x) => ({
        t: x[0],
        dot:
          'width: 12px; height: 12px; border-radius: 50%; flex: none; ' +
          (x[1] ? 'background: #1E6B45' : 'background: rgba(255,255,255,0.065); border: 2px solid #C9BFC1'),
      })),
      waiting: stOf(s.sel) === 'Waiting',
      decided: stOf(s.sel) !== 'Waiting',
      decTxt: 'Marked ' + stOf(s.sel).toLowerCase() + '. ' + c[1] + ' has been told.',
      why: s.why,
      onWhy: (e) => this.setState({ why: val(e), err: '' }),
      yes: () => decide('Approved'),
      no: () => decide('Rejected'),
      err: s.err,
      errOn: !!s.err,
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
        onPointerDown={v.onActivity}
        onPointerMove={v.onActivity}
        onKeyDown={v.onActivity}
        style={{
          width: '100%',
          minHeight: '100dvh',
          overflowX: 'clip',
          display: 'flex',
          flexDirection: 'column',
          background: 'radial-gradient(760px 560px at 50% 0%, #3A1219 0%, #1A0A0D 70%, #130709 100%)',
          fontFamily: 'Lato, system-ui, sans-serif',
          color: '#F5ECEE',
        }}
      >
        <header style={{ background: 'transparent', color: '#FFFFFF', padding: '14px 16px 16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Link
              to="/finance/menu"
              style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: '#FFFFFF' }}
            >
              <span
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '9px',
                  background: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <img
                  src={media.zebroldLogo}
                  alt="Zebrold logo"
                  style={{ height: '20px', width: '30px', objectFit: 'contain' }}
                />
              </span>
              <span style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontWeight: '800', fontSize: '18px' }}>Zebrold IHL</span>
              </span>
            </Link>
            <span
              style={{
                position: 'relative',
                width: '36px',
                height: '36px',
                borderRadius: '9px',
                background: 'rgba(255,255,255,0.065)',
                color: '#F2B8C1',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: '800',
                fontSize: '12px',
              }}
            >
              <MeInitials />
              <span style={css(v.presenceDotM)} />
            </span>
          </div>
          <div style={{ marginTop: '14px' }}>
            <h1
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '21px',
                fontWeight: '800',
                margin: '0',
                color: '#FFFFFF',
              }}
            >
              {'Expenses & Claims'}
            </h1>
          </div>
        </header>
        <main
          style={{
            padding: '16px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            minWidth: '0',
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
              <div style={{ fontSize: '13px', color: '#B9A6AA', marginTop: '4px' }}>
                Check receipts, follow the approval chain and approve or reject employee claims
              </div>
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <Link
                to="/finance/payroll"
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
                Payroll
              </Link>
              <Link
                to="/finance/budgets"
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
                Budgets
              </Link>
            </div>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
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
              <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Waiting</div>
              <div style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}>
                24
              </div>
              <div style={{ fontSize: '12px', color: '#F2C14E', fontWeight: '700', marginTop: '4px' }}>₹3.1 L</div>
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
              <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Approved this month</div>
              <div style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}>
                61
              </div>
              <div style={{ fontSize: '12px', color: '#5FD49B', fontWeight: '700', marginTop: '4px' }}>₹7.4 L</div>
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
              <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Average time to pay</div>
              <div style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}>
                3.2 days
              </div>
              <div style={{ fontSize: '12px', color: '#B9A6AA', fontWeight: '700', marginTop: '4px' }}>
                Target 5 days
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
              <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Rejected</div>
              <div style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}>
                4
              </div>
              <div style={{ fontSize: '12px', color: '#F38B99', fontWeight: '700', marginTop: '4px' }}>
                Missing or unclear receipts
              </div>
            </div>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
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
                <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Claims</h2>
              </div>
              <div style={{ marginBottom: '10px' }}>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {v.fs.map((x, ix) => (
                    <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                      {x.label}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ display: 'grid', gap: '8px' }}>
                {v.rows.map((r, ix) => (
                  <div key={ix} onClick={r.go} style={css(r.row)}>
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>
                        {r.n} · {r.t}
                      </div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{r.id}</div>
                    </div>
                    <span style={{ textAlign: 'right' }}>
                      <strong style={{ display: 'block', fontSize: '14px' }}>{r.a}</strong>
                      <span style={css(r.sp)}>{r.st}</span>
                    </span>
                  </div>
                ))}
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
                <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Claim details</h2>
              </div>
              <div style={{ fontWeight: '900', fontSize: '16px' }}>{v.cT}</div>
              <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{v.cM}</div>
              <div style={{ fontSize: '30px', fontWeight: '900', margin: '10px 0' }}>{v.cA}</div>
              <div
                style={{
                  border: '1.5px dashed rgba(255,255,255,0.12)',
                  borderRadius: '18px',
                  padding: '14px',
                  fontSize: '13px',
                  color: '#B9A6AA',
                }}
              >
                🧾 Receipt attached · bill.pdf · checked for duplicates
              </div>
              <div style={{ marginTop: '12px' }}>
                {v.chain.map((c, ix) => (
                  <div key={ix} style={{ display: 'flex', gap: '10px', alignItems: 'center', padding: '7px 0' }}>
                    <span style={css(c.dot)} />
                    <span style={{ fontSize: '13.5px' }}>{c.t}</span>
                  </div>
                ))}
              </div>
              {v.waiting ? (
                <>
                  <div style={{ marginTop: '10px' }}>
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
                      Note (needed to reject)
                      <textarea
                        value={v.why ?? ''}
                        rows={3}
                        placeholder="For example: receipt is not readable"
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
                  <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
                    <button
                      type="button"
                      onClick={v.yes}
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
                      Approve and pay
                    </button>
                    <button
                      type="button"
                      onClick={v.no}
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
                      Reject
                    </button>
                  </div>
                </>
              ) : null}{' '}
              {v.decided ? (
                <div
                  style={{
                    padding: '10px 12px',
                    borderRadius: '8px',
                    background: 'rgba(43,172,118,0.16)',
                    color: '#5FD49B',
                    fontSize: '13px',
                    fontWeight: '700',
                    marginTop: '10px',
                  }}
                >
                  {v.decTxt}
                </div>
              ) : null}
            </section>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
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
                <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Claim limits</h2>
              </div>
              <div style={{ overflowX: 'auto' }}>
                <div style={{ minWidth: '560px' }}>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1.2fr 1fr 1.3fr',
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
                    <span>Type</span>
                    <span>Limit</span>
                    <span>Approvals</span>
                  </div>
                  {v.lim.map((r, ix) => (
                    <div
                      key={ix}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '1.2fr 1fr 1.3fr',
                        gap: '12px',
                        padding: '11px 4px',
                        borderBottom: '1px solid rgba(255,255,255,0.12)',
                        alignItems: 'center',
                        fontSize: '13px',
                      }}
                    >
                      <span style={{ minWidth: '0', overflowWrap: 'anywhere', fontWeight: '700' }}>{r.a}</span>
                      <span style={{ minWidth: '0', overflowWrap: 'anywhere' }}>{r.b}</span>
                      <span style={{ minWidth: '0', overflowWrap: 'anywhere' }}>{r.c}</span>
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
                <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Claims by type · this year</h2>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '6px 0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                  <span>Travel</span>
                  <strong>6.4 L</strong>
                </div>
                <div style={{ height: '8px', borderRadius: '999px', background: 'rgba(255,255,255,0.065)' }}>
                  <div style={{ height: '8px', borderRadius: '999px', background: '#7B2D36', width: '80%' }} />
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '6px 0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                  <span>Training</span>
                  <strong>3.1 L</strong>
                </div>
                <div style={{ height: '8px', borderRadius: '999px', background: 'rgba(255,255,255,0.065)' }}>
                  <div style={{ height: '8px', borderRadius: '999px', background: '#7B2D36', width: '39%' }} />
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '6px 0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                  <span>{'Phone & internet'}</span>
                  <strong>1.5 L</strong>
                </div>
                <div style={{ height: '8px', borderRadius: '999px', background: 'rgba(255,255,255,0.065)' }}>
                  <div style={{ height: '8px', borderRadius: '999px', background: '#7B2D36', width: '19%' }} />
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '6px 0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                  <span>Equipment</span>
                  <strong>0.9 L</strong>
                </div>
                <div style={{ height: '8px', borderRadius: '999px', background: 'rgba(255,255,255,0.065)' }}>
                  <div style={{ height: '8px', borderRadius: '999px', background: '#7B2D36', width: '11%' }} />
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '6px 0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                  <span>Meals</span>
                  <strong>0.6 L</strong>
                </div>
                <div style={{ height: '8px', borderRadius: '999px', background: 'rgba(255,255,255,0.065)' }}>
                  <div style={{ height: '8px', borderRadius: '999px', background: '#7B2D36', width: '8%' }} />
                </div>
              </div>
            </section>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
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
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>November · 159 employees</div>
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
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>Testing division at 92%</div>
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
              <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: '8px' }}>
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
                  'Ask a question about expenses & claims and get an answer in the portal chat. Most questions are answered the same day.'
                }
              </div>
              <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
                <Link
                  to="/chat"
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
        <TabBar active="Expenses" />
      </div>
    );
  }
}
