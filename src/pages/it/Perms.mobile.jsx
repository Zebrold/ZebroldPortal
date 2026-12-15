import { Component } from 'react';
import { MeInitials } from '../../components/live/Me.jsx';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import { media } from '../../assets/media.js';
import { css } from '../../lib/css.js';
import { TabBar } from '../../components/shell/IT.jsx';

export default class ITPermsMobile extends Component {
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
    this.state = { m: {}, own: true, saved: false };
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

    const R = ['CEO / Executive', 'Department Head', 'HR', 'Employee', 'Candidate'];
    const M = [
      ['Company dashboard & reports', ['Approve', 'View', 'View', 'None', 'None']],
      ['Departments, projects & teams', ['Approve', 'Edit', 'View', 'View', 'None']],
      ['Approvals queue', ['Approve', 'Approve', 'View', 'None', 'None']],
      ['Jobs & tests', ['View', 'View', 'Edit', 'None', 'View']],
      ['Candidates & reviews', ['View', 'View', 'Edit', 'None', 'View']],
      ['Offers & credentials', ['Approve', 'None', 'Approve', 'None', 'View']],
      ['Attendance logs', ['View', 'View', 'Approve', 'Edit', 'None']],
      ['Tasks & project boards', ['View', 'Edit', 'None', 'Edit', 'None']],
      ['Team chat & directory', ['Edit', 'Edit', 'Edit', 'Edit', 'None']],
      ['ID cards', ['View', 'None', 'Approve', 'Edit', 'None']],
      ['Food coupons & cabs', ['View', 'View', 'Approve', 'Edit', 'None']],
      ['Users, roles & audit', ['View', 'None', 'None', 'None', 'None']],
    ];
    const D = [
      ['Engineering & Design', 'Dr. S. Menon'],
      ['Manufacturing & Assembly', 'K. Raman'],
      ['Quality & Testing', 'Meera J.'],
      ['HR & Administration', 'Lakshmi Venkataraman'],
      ['Finance', 'R. Agarwal'],
      ['IT & Systems', 'S. Varma'],
    ];
    const L = ['None', 'View', 'Edit', 'Approve'];
    const lv = (i, j) => s.m[i + '-' + j] || M[i][1][j];
    const st = (v) =>
      'width: 100%; height: 32px; border-radius: 8px; cursor: pointer; font: 700 12px Lato, sans-serif; border: 1px solid ' +
      (v === 'None'
        ? '#E3E3E3; background: rgba(255,255,255,0.065); color: #9C878B'
        : v === 'View'
          ? '#D9D9D9; background: rgba(255,255,255,0.065); color: #E3D3D6'
          : v === 'Edit'
            ? '#E8C9A0; background: rgba(242,193,78,0.14); color: #F2C14E'
            : '#9FD2B4; background: rgba(43,172,118,0.16); color: #5FD49B');
    const changed = Object.keys(s.m).length;
    return {
      roles: R.map((r) => ({ r })),
      mods: M.map((m, i) => ({
        n: m[0],
        cells: R.map((r, j) => ({
          v: lv(i, j),
          style: st(lv(i, j)),
          go: () =>
            this.setState({
              m: Object.assign({}, s.m, { [i + '-' + j]: L[(L.indexOf(lv(i, j)) + 1) % 4] }),
              saved: false,
            }),
        })),
      })),
      own: s.own
        ? 'On · Department Heads see only their own department'
        : 'Off · Department Heads see every department',
      ownSp: pill(s.own ? 'On' : 'Off'),
      ownShort: s.own ? 'On' : 'Off',
      flip: () => this.setState({ own: !s.own, saved: false }),
      heads: D.map((d) => ({ d: d[0], h: d[1] })),
      changed: changed + ' change' + (changed === 1 ? '' : 's') + ' not saved',
      dirty: changed > 0 && !s.saved,
      save: () => this.setState({ saved: true }),
      saved: s.saved,
      reset: () => this.setState({ m: {}, saved: false }),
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
              to="/it/menu"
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
              {'Permission & Scope Matrix'}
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
                Role definitions for CEO / Executive, Department Head, HR, Employee and Candidate, with department scope
              </div>
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <Link
                to="/it/users"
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
                User directory
              </Link>
              <Link
                to="/it/schemas"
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
                Shared schemas
              </Link>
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
                <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>
                  Role permissions · click a cell to change it
                </h2>
              </div>
              <div style={{ overflowX: 'auto' }}>
                <div style={{ minWidth: '560px' }}>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1.6fr repeat(5, 1fr)',
                      gap: '8px',
                      padding: '8px 4px',
                      color: '#B9A6AA',
                      fontSize: '11px',
                      fontWeight: '700',
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      borderBottom: '1px solid rgba(255,255,255,0.12)',
                    }}
                  >
                    <span>Module</span>
                    <span style={{ textAlign: 'center' }}>CEO / Executive</span>
                    <span style={{ textAlign: 'center' }}>Department Head</span>
                    <span style={{ textAlign: 'center' }}>HR</span>
                    <span style={{ textAlign: 'center' }}>Employee</span>
                    <span style={{ textAlign: 'center' }}>Candidate</span>
                  </div>
                  {v.mods.map((m, ix) => (
                    <div
                      key={ix}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '1.6fr repeat(5, 1fr)',
                        gap: '8px',
                        padding: '6px 4px',
                        alignItems: 'center',
                        borderBottom: '1px solid rgba(255,255,255,0.12)',
                      }}
                    >
                      <span style={{ fontSize: '13px', fontWeight: '700' }}>{m.n}</span>
                      {m.cells.map((c, jx) => (
                        <button key={jx} type="button" onClick={c.go} style={css(c.style)}>
                          {c.v}
                        </button>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginTop: '12px', flexWrap: 'wrap' }}>
                {v.dirty ? <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{v.changed}</span> : null}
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
                  Save permissions
                </button>
                <button
                  type="button"
                  onClick={v.reset}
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
                  Reset
                </button>
                {v.saved ? (
                  <span
                    style={{
                      padding: '10px 12px',
                      borderRadius: '8px',
                      background: 'rgba(43,172,118,0.16)',
                      color: '#5FD49B',
                      fontSize: '13px',
                      fontWeight: '700',
                    }}
                  >
                    Saved · applied to all portals and written to the audit log.
                  </span>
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
                <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Department scope</h2>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '10px',
                  marginBottom: '10px',
                }}
              >
                <span style={{ fontSize: '13.5px', fontWeight: '700' }}>Own-department filter</span>
                <span style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <span style={css(v.ownSp)}>{v.ownShort}</span>
                  <button
                    type="button"
                    onClick={v.flip}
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
                    Switch
                  </button>
                </span>
              </div>
              <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginBottom: '10px' }}>{v.own}</div>
              <div style={{ fontSize: '12px', fontWeight: '700', color: '#B9A6AA', letterSpacing: '0.06em' }}>
                DEPARTMENT HEADS
              </div>
              {v.heads.map((h, ix) => (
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
                  <span style={{ fontSize: '13.5px' }}>{h.d}</span>
                  <strong style={{ fontSize: '13px' }}>{h.h}</strong>
                </div>
              ))}
              <div
                style={{
                  fontSize: '12px',
                  fontWeight: '700',
                  color: '#B9A6AA',
                  letterSpacing: '0.06em',
                  marginTop: '12px',
                }}
              >
                LEVELS
              </div>
              <div style={{ fontSize: '13px', lineHeight: '1.6' }}>
                None · View · Edit · Approve. Approve includes Edit and View.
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
                <h2 style={{ fontSize: '15px', fontWeight: '900', margin: '0' }}>Recent activity · Central Database</h2>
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
                  <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Handoff rule ran</div>
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                    Leena F. · all steps done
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
                  <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Presence sync</div>
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>1,214 events today</div>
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
                  <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Permission changed</div>
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>HR → ID cards: Approve</div>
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
                  <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Backup</div>
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>Nightly · 02:10</div>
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
              <h2 style={{ fontSize: '15px', fontWeight: '900', margin: '0 0 10px' }}>More in Central Database</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: '8px' }}>
                <Link
                  to="/it/database"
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
                  Database Overview
                </Link>
                <Link
                  to="/it/users"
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
                  Unified User Directory
                </Link>
                <Link
                  to="/it/schemas"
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
                    <Icon name="grid" size={14} />
                  </span>
                  Shared Schemas
                </Link>
                <Link
                  to="/it/sync-rules"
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
                  {'Handoff & Sync Rules'}
                </Link>
                <Link
                  to="/it/audit-logs"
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
                    <Icon name="log" size={14} />
                  </span>
                  Audit Logs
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
                  <div style={{ fontWeight: '700', fontSize: '14px' }}>IT service desk</div>
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>24 × 7 for sign-in problems</div>
                </div>
              </div>
              <div style={{ fontSize: '13px', color: '#D9C8CB', lineHeight: '1.55' }}>
                {
                  'Ask a question about permission & scope matrix and get an answer in the portal chat. Most questions are answered the same day.'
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
                  to="/it/audit-logs"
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
        <TabBar active="Perms" />
      </div>
    );
  }
}
