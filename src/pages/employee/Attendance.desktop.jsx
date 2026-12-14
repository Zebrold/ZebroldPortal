import { Component } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import { css } from '../../lib/css.js';
import { Rail, Sidebar, TopBar } from '../../components/shell/Employee.jsx';

export default class EmployeeAttendanceDesktop extends Component {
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
      f: 'All',
      lt: 'Casual leave',
      from: '2026-12-14',
      to: '2026-12-14',
      half: false,
      why: '',
      ho: '',
      leaves: [['Casual leave', '3–4 Dec', '2 days', 'Family function in Madurai', 'Approved']],
      lerr: '',
      lok: '',
      d: 'Wed 2 Dec',
      t: '15:30',
      rwhy: '',
      reqs: [['Wed 2 Dec', 'Logout 15:30', 'Card reader at gate 2 was down', 'Approved']],
      rerr: '',
      ded: {},
      who: 'emp',
      mw: { 0: true },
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

    const A = [
      ['Mon 7 Dec', '06:52', '15:31', '45 min', '7 h 54 min', 'Present', ''],
      ['Sat 5 Dec', '06:48', '11:02', '10 min', '4 h 04 min', 'Half-Day', 'Logout 4 h 28 min early'],
      ['Fri 4 Dec', '—', '—', '—', '—', 'Leave', 'Casual leave'],
      ['Thu 3 Dec', '—', '—', '—', '—', 'Leave', 'Casual leave'],
      ['Wed 2 Dec', '06:55', '—', '—', '—', 'Missing punch', 'Regularization approved'],
      ['Tue 1 Dec', '06:50', '15:40', '45 min', '8 h 05 min', 'Present', ''],
      ['Mon 30 Nov', '07:21', '15:35', '40 min', '7 h 34 min', 'Late', 'Late login 21 min (3rd this month)'],
      ['Sat 28 Nov', '06:57', '14:40', '30 min', '7 h 13 min', 'Short hours', 'Logout 50 min early'],
    ];
    const DD = [
      ['Sat 5 Dec', 'Worked 4 h 04 min (under 4.5 h)', 'Half-day loss of pay', 596, 'Will be deducted', 'leave'],
      ['Sat 28 Nov', 'Logout 50 min early, no permission', 'Short hours · 1 h', 149, 'Will be deducted', 'perm'],
      ['Wed 2 Dec', 'Missing logout punch', 'Half-day loss of pay if not regularised', 596, 'Waived · regularised', ''],
      ['Mon 30 Nov', 'Late login 21 min (3rd this month)', 'Allowed · 3 late logins a month', 0, 'No deduction', ''],
    ];
    const inr = (v) => '₹' + Math.round(v).toLocaleString('en-IN');
    const list = A.filter((a) => s.f === 'All' || a[5] === s.f);
    const dst = (i) => s.ded[i] || DD[i][4];
    const total = DD.reduce((a, d, i) => a + (dst(i) === 'Will be deducted' ? d[3] : 0), 0);
    const days = (a, b) => {
      const x = new Date(a),
        y = new Date(b);
      return isNaN(x) || isNaN(y) ? 1 : Math.max(1, Math.round((y - x) / 86400000) + 1);
    };
    const apply = () => {
      if (!s.why.trim()) return this.setState({ lerr: 'Write a reason for your manager.', lok: '' });
      if (s.to < s.from) return this.setState({ lerr: 'The end date is before the start date.', lok: '' });
      const n = s.half ? 0.5 : days(s.from, s.to);
      this.setState({
        leaves: [
          [
            s.lt,
            s.from === s.to ? s.from : s.from + ' → ' + s.to,
            n + (n === 1 ? ' day' : ' days'),
            s.why.trim(),
            'Pending',
          ],
        ].concat(s.leaves),
        why: '',
        ho: '',
        lerr: '',
        lok: 'Leave request sent to K. Raman for approval.',
      });
    };
    const MW = [
      ['Daily inspection log for bay 3', 'Every working day · checked by Meera J.'],
      ['Weekly learning report', 'Fridays · one page on what you learned'],
      ['Safety induction and PPE training', 'Before your first week ends'],
      ['Mid-internship review with your manager', 'Week 6'],
      ['Final project presentation', 'Last week of the internship'],
    ];
    const isInt = s.who === 'int';
    return {
      isEmp: !isInt,
      isInt,
      whoL: isInt ? 'Kiran R. · Quality intern (unpaid) · ZB-INT-0031' : 'Ananya Iyer · Assembly technician · ZB-00142',
      whos: [
        ['emp', 'Employee'],
        ['int', 'Unpaid intern'],
      ].map((w) => ({ label: w[1], pick: () => this.setState({ who: w[0] }), style: chip(s.who === w[0]) })),
      mw: MW.map((m, i) => ({
        t: m[0],
        d: m[1],
        go: () => this.setState({ mw: Object.assign({}, s.mw, { [i]: !s.mw[i] }) }),
        box:
          'width: 22px; height: 22px; border-radius: 6px; flex: none; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 900; cursor: pointer; ' +
          (s.mw[i]
            ? 'background: #7B2D36; color: #FFFFFF; border: none'
            : 'background: rgba(255,255,255,0.065); border: 2px solid rgba(255,255,255,0.12); color: transparent'),
      })),
      mwN: MW.filter((m, i) => s.mw[i]).length + ' of ' + MW.length + ' done',
      filters: ['All', 'Present', 'Late', 'Short hours', 'Half-Day', 'Leave', 'Missing punch'].map((x) => ({
        label: x,
        pick: () => this.setState({ f: x }),
        style: chip(s.f === x),
      })),
      rows: list.map((a) => ({
        d: a[0],
        i: a[1],
        o: a[2],
        br: a[3],
        t: a[4],
        st: a[5],
        sp: pill(a[5] === 'Late' || a[5] === 'Short hours' ? 'At risk' : a[5]),
        note: a[6] || '—',
      })),
      types: ['Casual leave', 'Sick leave', 'Earned leave', 'Comp-off', 'Permission (2 h)'].map((x) => ({
        label: x,
        pick: () => this.setState({ lt: x }),
        style: chip(s.lt === x),
      })),
      from: s.from,
      to: s.to,
      why: s.why,
      ho: s.ho,
      onFrom: (e) => this.setState({ from: val(e) }),
      onTo: (e) => this.setState({ to: val(e) }),
      onWhy: (e) => this.setState({ why: val(e), lerr: '' }),
      onHo: (e) => this.setState({ ho: val(e) }),
      halfL: (s.half ? '✓ ' : '') + 'Half day',
      halfSt: chip(s.half),
      togHalf: () => this.setState({ half: !s.half }),
      apply,
      lerr: s.lerr,
      lerrOn: !!s.lerr,
      lok: s.lok,
      lokOn: !!s.lok,
      leaves: s.leaves.map((l, i) => ({
        a: l[0] + ' · ' + l[1] + ' · ' + l[2],
        b: l[3],
        st: l[4],
        sp: pill(l[4]),
        can: l[4] === 'Pending',
        cancel: () =>
          this.setState({ leaves: s.leaves.map((x, j) => (j === i ? x.slice(0, 4).concat(['Cancelled']) : x)) }),
      })),
      d: s.d,
      t: s.t,
      rwhy: s.rwhy,
      onD: (e) => this.setState({ d: val(e) }),
      onT: (e) => this.setState({ t: val(e) }),
      onRwhy: (e) => this.setState({ rwhy: val(e), rerr: '' }),
      sendReg: () =>
        s.rwhy.trim()
          ? this.setState({
              reqs: [[s.d, 'Logout ' + s.t, s.rwhy.trim(), 'Pending']].concat(s.reqs),
              rwhy: '',
              rerr: '',
            })
          : this.setState({ rerr: 'Add a reason for HR.' }),
      rerr: s.rerr,
      rerrOn: !!s.rerr,
      reqs: s.reqs.map((r) => ({ a: r[0] + ' · ' + r[1], b: r[2], st: r[3], sp: pill(r[3]) })),
      ded: DD.map((d, i) => ({
        day: d[0],
        what: d[1],
        rule: d[2],
        amt: d[3] ? inr(d[3]) : '₹0',
        st: dst(i),
        sp: pill(
          dst(i) === 'Will be deducted'
            ? 'Overdue'
            : dst(i).indexOf('Waived') === 0 || dst(i) === 'No deduction'
              ? 'Done'
              : 'Pending',
        ),
        canLeave: d[5] === 'leave' && dst(i) === 'Will be deducted',
        useLeave: () => this.setState({ ded: Object.assign({}, s.ded, { [i]: 'Waived · half-day leave applied' }) }),
        canPerm: d[5] === 'perm' && dst(i) === 'Will be deducted',
        usePerm: () => this.setState({ ded: Object.assign({}, s.ded, { [i]: 'Permission requested' }) }),
      })),
      total: inr(total),
      totalNote: total
        ? 'Will be cut from your December salary unless you act before 25 Dec'
        : 'Nothing will be cut this month',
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
          <Rail active="Attendance" v={v} />
          <Sidebar active="Attendance" v={v} />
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
                  <Icon name="clock" size={17} />
                </span>
                <span style={{ fontSize: '22px', fontWeight: '900' }}>{'Attendance & Leave'}</span>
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
                    {'Attendance & Leave'}
                  </h1>
                  <div style={{ fontSize: '13px', color: '#B9A6AA', marginTop: '4px' }}>
                    Daily log, leave requests with reasons, regularization, and how short hours affect your salary
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <Link
                    to="/employee/dashboard"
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
                    Dashboard
                  </Link>
                  <Link
                    to="/employee/tasks"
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
                    Task board
                  </Link>
                </div>
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  flexWrap: 'wrap',
                  padding: '12px 16px',
                  border: '1px dashed rgba(255,255,255,0.12)',
                  borderRadius: '12px',
                  background: 'rgba(255,255,255,0.065)',
                }}
              >
                <span style={{ fontSize: '12px', fontWeight: '900', letterSpacing: '0.08em', color: '#F2B8C1' }}>
                  VIEWING AS
                </span>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {v.whos.map((x, ix) => (
                    <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                      {x.label}
                    </button>
                  ))}
                </div>
                <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{v.whoL}</span>
              </div>
              {v.isEmp ? (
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
                    <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Days present</div>
                    <div
                      style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                    >
                      18
                    </div>
                    <div style={{ fontSize: '12px', color: '#5FD49B', fontWeight: '700', marginTop: '4px' }}>
                      This month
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
                    <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Average day</div>
                    <div
                      style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                    >
                      7 h 58 min
                    </div>
                    <div style={{ fontSize: '12px', color: '#B9A6AA', fontWeight: '700', marginTop: '4px' }}>
                      Target 8 h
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
                    <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Leave balance</div>
                    <div
                      style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                    >
                      20 days
                    </div>
                    <div style={{ fontSize: '12px', color: '#B9A6AA', fontWeight: '700', marginTop: '4px' }}>
                      All types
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
                    <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Possible salary cut</div>
                    <div
                      style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                    >
                      ₹745
                    </div>
                    <div style={{ fontSize: '12px', color: '#F38B99', fontWeight: '700', marginTop: '4px' }}>
                      2 items to fix
                    </div>
                  </div>
                </div>
              ) : null}
              {v.isInt ? (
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
                    <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Days present</div>
                    <div
                      style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                    >
                      17
                    </div>
                    <div style={{ fontSize: '12px', color: '#5FD49B', fontWeight: '700', marginTop: '4px' }}>
                      This month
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
                    <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Attendance</div>
                    <div
                      style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                    >
                      94%
                    </div>
                    <div style={{ fontSize: '12px', color: '#B9A6AA', fontWeight: '700', marginTop: '4px' }}>
                      Certificate needs 85%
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
                    <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Leave balance</div>
                    <div
                      style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                    >
                      4 days
                    </div>
                    <div style={{ fontSize: '12px', color: '#B9A6AA', fontWeight: '700', marginTop: '4px' }}>
                      Casual leave for interns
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
                    <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Stipend</div>
                    <div
                      style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                    >
                      Unpaid
                    </div>
                    <div style={{ fontSize: '12px', color: '#B9A6AA', fontWeight: '700', marginTop: '4px' }}>
                      No salary · no deductions
                    </div>
                  </div>
                </div>
              ) : null}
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
                  <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Daily log</h2>
                </div>
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {v.filters.map((x, ix) => (
                      <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                        {x.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <div style={{ minWidth: '640px' }}>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '0.9fr 0.6fr 0.6fr 0.6fr 0.8fr 0.9fr 1.5fr',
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
                      <span>Date</span>
                      <span>Login</span>
                      <span>Logout</span>
                      <span>Break</span>
                      <span>Worked</span>
                      <span>Status</span>
                      <span>Note</span>
                    </div>
                    {v.rows.map((r, ix) => (
                      <div
                        key={ix}
                        style={{
                          display: 'grid',
                          gridTemplateColumns: '0.9fr 0.6fr 0.6fr 0.6fr 0.8fr 0.9fr 1.5fr',
                          gap: '12px',
                          padding: '11px 4px',
                          borderBottom: '1px solid rgba(255,255,255,0.12)',
                          alignItems: 'center',
                          fontSize: '13px',
                        }}
                      >
                        <span style={{ minWidth: '0', overflowWrap: 'anywhere', fontWeight: '700' }}>{r.d}</span>
                        <span style={{ minWidth: '0', overflowWrap: 'anywhere' }}>{r.i}</span>
                        <span style={{ minWidth: '0', overflowWrap: 'anywhere' }}>{r.o}</span>
                        <span style={{ minWidth: '0', overflowWrap: 'anywhere' }}>{r.br}</span>
                        <span style={{ minWidth: '0', overflowWrap: 'anywhere' }}>{r.t}</span>
                        <span>
                          <span style={css(r.sp)}>{r.st}</span>
                        </span>
                        <span style={{ minWidth: '0', overflowWrap: 'anywhere' }}>{r.note}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
              {v.isEmp ? (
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
                      <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Salary deductions this month</h2>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-end',
                        gap: '10px',
                        flexWrap: 'wrap',
                        marginBottom: '8px',
                      }}
                    >
                      <div>
                        <div style={{ fontSize: '26px', fontWeight: '900', color: '#F38B99' }}>{v.total}</div>
                        <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{v.totalNote}</div>
                      </div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', textAlign: 'right' }}>
                        Monthly gross ₹31,000 · 1 day = ₹1,192 · 1 hour = ₹149
                      </div>
                    </div>
                    {v.ded.map((x, ix) => (
                      <div
                        key={ix}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          gap: '10px',
                          padding: '10px 0',
                          borderBottom: '1px solid rgba(255,255,255,0.12)',
                          flexWrap: 'wrap',
                          alignItems: 'flex-start',
                        }}
                      >
                        <div style={{ flex: '1 1 260px' }}>
                          <div style={{ fontWeight: '700', fontSize: '13.5px' }}>
                            {x.day} · {x.what}
                          </div>
                          <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{x.rule}</div>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
                          <strong style={{ fontSize: '14px' }}>{x.amt}</strong>
                          <span style={css(x.sp)}>{x.st}</span>
                          {x.canLeave ? (
                            <button
                              type="button"
                              onClick={x.useLeave}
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
                              Use half-day leave instead
                            </button>
                          ) : null}
                          {x.canPerm ? (
                            <button
                              type="button"
                              onClick={x.usePerm}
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
                              Ask for permission
                            </button>
                          ) : null}
                        </div>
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
                      <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>
                        {'Short hours & early logout rules'}
                      </h2>
                    </div>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '1.3fr 1.4fr 0.8fr',
                        gap: '10px',
                        padding: '9px 0',
                        borderBottom: '1px solid rgba(255,255,255,0.12)',
                        fontSize: '13px',
                      }}
                    >
                      <strong>Logout up to 15 min early</strong>
                      <span style={{ color: '#D9C8CB' }}>Grace period</span>
                      <strong style={{ textAlign: 'right', color: '#F38B99' }}>No cut</strong>
                    </div>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '1.3fr 1.4fr 0.8fr',
                        gap: '10px',
                        padding: '9px 0',
                        borderBottom: '1px solid rgba(255,255,255,0.12)',
                        fontSize: '13px',
                      }}
                    >
                      <strong>Logout 15 min – 2 h early</strong>
                      <span style={{ color: '#D9C8CB' }}>Short hours, unless permission approved</span>
                      <strong style={{ textAlign: 'right', color: '#F38B99' }}>₹149 per hour</strong>
                    </div>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '1.3fr 1.4fr 0.8fr',
                        gap: '10px',
                        padding: '9px 0',
                        borderBottom: '1px solid rgba(255,255,255,0.12)',
                        fontSize: '13px',
                      }}
                    >
                      <strong>Worked under 4.5 h in a day</strong>
                      <span style={{ color: '#D9C8CB' }}>Half-day loss of pay</span>
                      <strong style={{ textAlign: 'right', color: '#F38B99' }}>₹596</strong>
                    </div>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '1.3fr 1.4fr 0.8fr',
                        gap: '10px',
                        padding: '9px 0',
                        borderBottom: '1px solid rgba(255,255,255,0.12)',
                        fontSize: '13px',
                      }}
                    >
                      <strong>Late login over 15 min</strong>
                      <span style={{ color: '#D9C8CB' }}>3 a month allowed; 4th onwards</span>
                      <strong style={{ textAlign: 'right', color: '#F38B99' }}>₹596 each</strong>
                    </div>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '1.3fr 1.4fr 0.8fr',
                        gap: '10px',
                        padding: '9px 0',
                        borderBottom: '1px solid rgba(255,255,255,0.12)',
                        fontSize: '13px',
                      }}
                    >
                      <strong>Missing punch not fixed in 3 days</strong>
                      <span style={{ color: '#D9C8CB' }}>Half-day loss of pay</span>
                      <strong style={{ textAlign: 'right', color: '#F38B99' }}>₹596</strong>
                    </div>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '1.3fr 1.4fr 0.8fr',
                        gap: '10px',
                        padding: '9px 0',
                        borderBottom: '1px solid rgba(255,255,255,0.12)',
                        fontSize: '13px',
                      }}
                    >
                      <strong>Absent without approved leave</strong>
                      <span style={{ color: '#D9C8CB' }}>Full-day loss of pay</span>
                      <strong style={{ textAlign: 'right', color: '#F38B99' }}>₹1,192</strong>
                    </div>
                  </section>
                </div>
              ) : null}
              {v.isInt ? (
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
                      <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Your internship · no salary</h2>
                    </div>
                    <div
                      style={{
                        padding: '14px 16px',
                        borderRadius: '12px',
                        background: 'rgba(255,255,255,0.065)',
                        borderLeft: '4px solid #C9475A',
                        marginBottom: '12px',
                        fontSize: '13.5px',
                        lineHeight: '1.7',
                        color: '#E9DCDE',
                      }}
                    >
                      <strong style={{ color: '#F2B8C1' }}>You are an unpaid intern.</strong> No salary or stipend is
                      calculated for you, you are not on payroll, and nothing is ever deducted for late logins, short
                      hours or leave. Your attendance is still recorded every day: it appears on your internship
                      certificate and must stay at or above 85%.
                    </div>
                    <div
                      style={{
                        fontSize: '11.5px',
                        fontWeight: '700',
                        letterSpacing: '0.08em',
                        color: '#B9A6AA',
                        textTransform: 'uppercase',
                      }}
                    >
                      Benefits you receive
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
                      <span style={{ fontSize: '13.5px' }}>Food coupon wallet</span>
                      <strong style={{ fontSize: '13px', color: '#F2B8C1' }}>₹2,200 a month</strong>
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
                      <span style={{ fontSize: '13.5px' }}>Company cab on shift routes</span>
                      <strong style={{ fontSize: '13px', color: '#F2B8C1' }}>Included</strong>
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
                      <span style={{ fontSize: '13.5px' }}>Accident and health cover</span>
                      <strong style={{ fontSize: '13px', color: '#F2B8C1' }}>During internship</strong>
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
                      <span style={{ fontSize: '13.5px' }}>Safety gear and uniform</span>
                      <strong style={{ fontSize: '13px', color: '#F2B8C1' }}>Issued on day one</strong>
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
                      <span style={{ fontSize: '13.5px' }}>Internship certificate</span>
                      <strong style={{ fontSize: '13px', color: '#F2B8C1' }}>On completion</strong>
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
                      <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Mandatory work · {v.mwN}</h2>
                    </div>
                    <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginBottom: '6px' }}>
                      Set by your manager, Meera J. Every item is needed for your certificate.
                    </div>
                    {v.mw.map((m, ix) => (
                      <div
                        key={ix}
                        style={{
                          display: 'flex',
                          gap: '12px',
                          alignItems: 'flex-start',
                          padding: '10px 0',
                          borderBottom: '1px solid rgba(255,255,255,0.12)',
                        }}
                      >
                        <button type="button" onClick={m.go} aria-label="Mark done" style={css(m.box)}>
                          ✓
                        </button>
                        <div>
                          <div style={{ fontWeight: '700', fontSize: '13.5px' }}>{m.t}</div>
                          <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{m.d}</div>
                        </div>
                      </div>
                    ))}
                  </section>
                </div>
              ) : null}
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Apply for leave</h2>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {v.types.map((x, ix) => (
                        <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                          {x.label}
                        </button>
                      ))}
                    </div>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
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
                        From
                        <input
                          type="date"
                          placeholder=""
                          value={v.from ?? ''}
                          onInput={v.onFrom}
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
                        To
                        <input
                          type="date"
                          placeholder=""
                          value={v.to ?? ''}
                          onInput={v.onTo}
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
                    <button type="button" onClick={v.togHalf} style={css(`${v.halfSt ?? ''}; align-self: flex-start`)}>
                      {v.halfL}
                    </button>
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
                      Reason
                      <textarea
                        value={v.why ?? ''}
                        rows={3}
                        placeholder="Tell your manager why you need this leave"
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
                    <label
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '6px',
                        fontSize: '13px',
                        fontWeight: '700',
                      }}
                    >
                      Work handover to
                      <input
                        type="text"
                        placeholder="Colleague who covers your tasks"
                        value={v.ho ?? ''}
                        onInput={v.onHo}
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
                    {v.lerrOn ? (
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
                        {v.lerr}
                      </div>
                    ) : null}
                    {v.lokOn ? (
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
                        {v.lok}
                      </div>
                    ) : null}
                    <button
                      type="button"
                      onClick={v.apply}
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
                      Send leave request
                    </button>
                    <div
                      style={{
                        fontSize: '11.5px',
                        fontWeight: '700',
                        letterSpacing: '0.08em',
                        color: '#B9A6AA',
                        textTransform: 'uppercase',
                        marginTop: '6px',
                      }}
                    >
                      Your leave requests
                    </div>
                    {v.leaves.map((l, ix) => (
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
                          <div style={{ fontWeight: '700', fontSize: '13px' }}>{l.a}</div>
                          <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{l.b}</div>
                        </div>
                        <span style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                          <span style={css(l.sp)}>{l.st}</span>
                          {l.can ? (
                            <button
                              type="button"
                              onClick={l.cancel}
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
                              Cancel
                            </button>
                          ) : null}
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Leave balance · 2026</h2>
                  </div>
                  <div style={{ padding: '7px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>Casual leave</span>
                      <strong>5 of 8 left</strong>
                    </div>
                    <div
                      style={{
                        height: '7px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.065)',
                        marginTop: '5px',
                      }}
                    >
                      <div style={{ height: '7px', borderRadius: '999px', background: '#7B2D36', width: '62%' }} />
                    </div>
                  </div>
                  <div style={{ padding: '7px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>Sick leave</span>
                      <strong>4 of 6 left</strong>
                    </div>
                    <div
                      style={{
                        height: '7px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.065)',
                        marginTop: '5px',
                      }}
                    >
                      <div style={{ height: '7px', borderRadius: '999px', background: '#7B2D36', width: '67%' }} />
                    </div>
                  </div>
                  <div style={{ padding: '7px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>Earned leave</span>
                      <strong>10 of 15 left</strong>
                    </div>
                    <div
                      style={{
                        height: '7px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.065)',
                        marginTop: '5px',
                      }}
                    >
                      <div style={{ height: '7px', borderRadius: '999px', background: '#7B2D36', width: '67%' }} />
                    </div>
                  </div>
                  <div style={{ padding: '7px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>Comp-off</span>
                      <strong>1 of 2 left</strong>
                    </div>
                    <div
                      style={{
                        height: '7px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.065)',
                        marginTop: '5px',
                      }}
                    >
                      <div style={{ height: '7px', borderRadius: '999px', background: '#7B2D36', width: '50%' }} />
                    </div>
                  </div>
                  <div
                    style={{
                      fontSize: '11.5px',
                      fontWeight: '700',
                      letterSpacing: '0.08em',
                      color: '#B9A6AA',
                      textTransform: 'uppercase',
                      marginTop: '12px',
                    }}
                  >
                    Upcoming holidays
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
                    <span style={{ fontSize: '13px' }}>Christmas</span>
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Fri 25 Dec</span>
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
                    <span style={{ fontSize: '13px' }}>New Year</span>
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Fri 1 Jan</span>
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
                    <span style={{ fontSize: '13px' }}>Pongal</span>
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Thu 14 Jan</span>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Missed-punch regularization</h2>
                  </div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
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
                      Date
                      <input
                        type="text"
                        placeholder=""
                        value={v.d ?? ''}
                        onInput={v.onD}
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
                      Actual time
                      <input
                        type="time"
                        placeholder=""
                        value={v.t ?? ''}
                        onInput={v.onT}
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
                      Reason
                      <textarea
                        value={v.rwhy ?? ''}
                        rows={3}
                        placeholder="For example: card reader was down"
                        onInput={v.onRwhy}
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
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '10px' }}>
                    {v.rerrOn ? (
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
                        {v.rerr}
                      </div>
                    ) : null}
                    <button
                      type="button"
                      onClick={v.sendReg}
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
                      Send to HR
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
                        <div style={{ fontWeight: '700', fontSize: '13px' }}>{r.a}</div>
                        <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{r.b}</div>
                      </div>
                      <span style={css(r.sp)}>{r.st}</span>
                    </div>
                  ))}
                </section>
              </div>
              {v.isEmp ? (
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>{'Attendance & leave policy'}</h2>
                  </div>
                  <div
                    style={{
                      fontSize: '14px',
                      lineHeight: '1.75',
                      color: '#E9DCDE',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '10px',
                      maxWidth: '980px',
                    }}
                  >
                    <p style={{ margin: '0' }}>
                      Your working day is counted from your first clock-in to your last clock-out, minus breaks. The
                      plant morning shift runs 06:00 to 15:30 with a 45-minute break, so a full day is 8 hours 45
                      minutes on site and 8 hours of work. Clock in and out on My Home every day; if the card reader or
                      the portal fails, send a regularization request within 3 working days so the day is not treated as
                      absent.
                    </p>
                    <p style={{ margin: '0' }}>
                      If you log out early or work fewer hours than your shift, the missing time is deducted from your
                      salary at the hourly rate shown above, unless your manager approved a permission (up to 2 hours,
                      twice a month) or you apply leave for that time. A day under 4.5 hours counts as a half day; you
                      can cover it with half a day of casual, sick or earned leave so no pay is lost. Deductions are
                      shown here as soon as they happen and are final on the 25th of each month, when payroll closes.
                    </p>
                    <p style={{ margin: '0' }}>
                      Apply for planned leave at least 3 days ahead and name a colleague to hand your work to. Sick
                      leave of more than 2 days needs a doctor’s certificate. Unused earned leave carries over up to 30
                      days; casual and sick leave lapse on 31 December. For questions, message HR in Team Chat or
                      contact the HR desk, Monday to Saturday, 09:00–18:00.
                    </p>
                  </div>
                </section>
              ) : null}
              {v.isInt ? (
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Internship attendance policy</h2>
                  </div>
                  <div
                    style={{
                      fontSize: '14px',
                      lineHeight: '1.75',
                      color: '#E9DCDE',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '10px',
                      maxWidth: '980px',
                    }}
                  >
                    <p style={{ margin: '0' }}>
                      Interns clock in and out exactly like employees, and your daily log above is kept for your record
                      and your certificate. Because the internship is unpaid, the short-hours and early-logout rules
                      that cut salary do not apply to you: there is no hourly rate and no loss of pay.
                    </p>
                    <p style={{ margin: '0' }}>
                      You still need to keep to your shift times, tell your manager before you leave early, and apply
                      for leave in advance. Interns get 4 days of casual leave over the internship. If attendance drops
                      below 85% or mandatory work is incomplete, the certificate is held until it is made up.
                    </p>
                  </div>
                </section>
              ) : null}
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
                      to="/employee/certifications"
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
                      {'Certifications & Tests'}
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
                      'Ask a question about attendance & leave and get an answer in the portal chat. Most questions are answered the same day.'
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
