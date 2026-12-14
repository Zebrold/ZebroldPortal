import { Component } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import { css } from '../../lib/css.js';
import { Rail, Sidebar, TopBar } from '../../components/shell/Executive.jsx';

export default class ExecutiveExecDesktop extends Component {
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
    this.state = { scope: 'all', ack: {} };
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

    const D = [
      ['Engineering & Design', 'Dr. S. Menon', 38, 4, 29, 92, 3, 2],
      ['Manufacturing & Assembly', 'K. Raman', 64, 3, 51, 78, 5, 4],
      ['Quality & Testing', 'Meera J.', 22, 2, 17, 84, 2, 1],
      ['HR & Administration', 'Lakshmi Venkataraman', 12, 1, 10, 95, 1, 2],
      ['Finance', 'R. Agarwal', 9, 1, 7, 88, 0, 1],
      ['IT & Systems', 'S. Varma', 14, 2, 11, 81, 1, 0],
    ];
    const MY = 'Manufacturing & Assembly';
    const scoped = (d) => s.scope === 'all' || d === MY;
    const scopes = [
      ['all', 'Group CEO · all departments'],
      ['dept', 'Department Head · ' + MY],
    ].map((x) => ({ label: x[1], pick: () => this.setState({ scope: x[0] }), style: chip(s.scope === x[0]) }));
    const scopeNote =
      s.scope === 'all'
        ? 'Company-wide view · you can see and approve for every department.'
        : 'Department Head view · data is limited to ' + MY + '.';
    const A = [
      [
        'Project bottleneck',
        'Bogie fit-up waiting on frame delivery · M100A car 2',
        'Manufacturing & Assembly',
        '2 days',
        'High',
      ],
      [
        'Attendance exception',
        '6 missed punches on night shift · 7 Dec',
        'Manufacturing & Assembly',
        'Today',
        'Medium',
      ],
      ['Overdue approval', 'Job requisition JR-118 · Quality engineer × 2', 'Quality & Testing', '4 days', 'High'],
      [
        'Project bottleneck',
        'Harness drawing rev D not released to the floor',
        'Engineering & Design',
        '1 day',
        'Medium',
      ],
      ['Overdue approval', 'Late-night cab exception · 3 requests', 'HR & Administration', '3 days', 'Medium'],
      ['Attendance exception', 'Average day 6.1 h this week, target 8 h', 'IT & Systems', 'This week', 'Low'],
    ];
    const ds = D.filter((d) => scoped(d[0]));
    const sum = (i) => ds.reduce((a, d) => a + d[i], 0);
    const hc = sum(2),
      on = sum(4),
      pr = sum(3);
    const rate = Math.round(ds.reduce((a, d) => a + d[5] * d[3], 0) / Math.max(1, pr));
    const al = A.map((a, i) => [a, i]).filter(([a]) => scoped(a[2]));
    const ATT = [
      [
        'Engineering & Design',
        38,
        [33, 2, 2, 1, 0],
        [35, 1, 2, 0, 0],
        [
          ['Dr. S. Menon', 'Present', '08:52'],
          ['Leena F.', 'Present', '09:01'],
          ['Jonas M.', 'Late', '09:48'],
          ['A. Rao', 'On leave', 'Earned leave'],
          ['N. Gupta', 'Absent', 'No punch'],
        ],
      ],
      [
        'Manufacturing & Assembly',
        64,
        [52, 4, 3, 2, 3],
        [58, 3, 2, 1, 0],
        [
          ['K. Raman', 'Present', '05:48'],
          ['Ananya Iyer', 'Present', '05:56'],
          ['Vikram N.', 'Late', '06:21'],
          ['S. Prakash', 'Present', '05:59'],
          ['R. Kiran', 'Not yet in', 'Shift 14:00'],
          ['M. Das', 'Absent', 'No punch'],
          ['P. Reddy', 'On leave', 'Sick leave'],
        ],
      ],
      [
        'Quality & Testing',
        22,
        [21, 1, 0, 0, 0],
        [20, 0, 1, 1, 0],
        [
          ['Meera J.', 'Present', '08:40'],
          ['Rahul Kumar', 'Present', '08:55'],
          ['T. Joseph', 'Late', '09:22'],
        ],
      ],
      [
        'HR & Administration',
        12,
        [11, 0, 1, 0, 0],
        [12, 0, 0, 0, 0],
        [
          ['Lakshmi Venkataraman', 'Present', '08:30'],
          ['Recruiter', 'Present', '08:45'],
          ['Benefits desk', 'On leave', 'Casual leave'],
        ],
      ],
      [
        'Finance',
        9,
        [9, 0, 0, 0, 0],
        [8, 0, 1, 0, 0],
        [
          ['R. Agarwal', 'Present', '09:00'],
          ['K. Shah', 'Present', '08:58'],
        ],
      ],
      [
        'IT & Systems',
        14,
        [10, 1, 1, 2, 0],
        [12, 1, 1, 0, 0],
        [
          ['S. Varma', 'Present', '09:05'],
          ['D. Iyer', 'Late', '09:40'],
          ['F. Khan', 'Absent', 'No punch'],
          ['G. Nair', 'Absent', 'No punch'],
        ],
      ],
    ];
    const aD = s.attD || 'Today',
      aSel = s.attSel === undefined ? 1 : s.attSel,
      aNotified = s.attN || [];
    const ai = aD === 'Today' ? 2 : 3;
    const aCell = (v, tot, kind) => {
      const r = v / tot;
      let st;
      if (kind === 'in')
        st =
          r >= 0.95
            ? 'background: rgba(43,172,118,0.16); color: #5FD49B'
            : r >= 0.85
              ? 'background: rgba(242,193,78,0.14); color: #F2C14E'
              : 'background: rgba(201,71,90,0.18); color: #F38B99';
      else if (v === 0) st = 'background: rgba(255,255,255,0.065); color: #C9A9AF';
      else
        st =
          kind === 'abs' && v > 1
            ? 'background: rgba(201,71,90,0.18); color: #F38B99'
            : 'background: rgba(242,193,78,0.14); color: #F2C14E';
      return 'text-align: center; padding: 8px 0; border-radius: 6px; font-weight: 700; font-size: 12.5px; ' + st;
    };
    const aRows = ATT.map((d, i) => {
      const c = d[ai],
        tot = d[1],
        inn = c[0] + c[1];
      return {
        n: d[0],
        go: () => this.setState({ attSel: i }),
        on: aSel === i,
        nStyle:
          'font-size: 13px; font-weight: 700; cursor: pointer; ' +
          (aSel === i ? 'color: #F2B8C1; text-decoration: underline' : 'color: #F5ECEE'),
        cells: [
          [inn + '/' + tot, 'in'],
          [String(c[1]), 'late'],
          [String(c[2]), 'leave'],
          [String(c[3]), 'abs'],
          [String(c[4]), 'wait'],
        ].map((x, k) => ({ v: x[0], style: aCell(k === 0 ? inn : Number(x[0]), tot, x[1]) })),
      };
    });
    const aT = ATT.reduce((a, d) => a.map((v, k) => v + d[ai][k]), [0, 0, 0, 0, 0]),
      aHead = ATT.reduce((a, d) => a + d[1], 0);
    const aDept = ATT[aSel];
    const attV = {
      attDs: ['Today', 'Yesterday'].map((x) => ({
        label: x,
        pick: () => this.setState({ attD: x }),
        style: chip(aD === x),
      })),
      attRows: aRows,
      attTot: aT[0] + aT[1] + ' of ' + aHead + ' in · ' + Math.round(((aT[0] + aT[1]) / aHead) * 100) + '%',
      attTotCells: [
        [aT[0] + aT[1] + '/' + aHead],
        [String(aT[1])],
        [String(aT[2])],
        [String(aT[3])],
        [String(aT[4])],
      ].map((x) => ({ v: x[0] })),
      attDept: aDept[0] + ' · ' + (aDept[ai][0] + aDept[ai][1]) + ' of ' + aDept[1] + ' in',
      attPpl: aDept[4].map((p) => ({
        n: p[0],
        t: p[2],
        st: p[1],
        sp: pill(
          p[1] === 'Present'
            ? 'Active'
            : p[1] === 'Late'
              ? 'Pending'
              : p[1] === 'On leave'
                ? 'Draft'
                : p[1] === 'Not yet in'
                  ? 'In progress'
                  : 'Rejected',
        ),
        ini: p[0]
          .split(' ')
          .map((w) => w[0])
          .join('')
          .slice(0, 2)
          .toUpperCase(),
      })),
      attMore: aDept[1] > aDept[4].length ? '+ ' + (aDept[1] - aDept[4].length) + ' more in this department' : '',
      attNotify: () => this.setState({ attN: aNotified.concat([aSel]) }),
      attNotOn: !aNotified.includes(aSel) && aDept[ai][3] > 0,
      attNotDone: aNotified.includes(aSel),
      attNotTxt:
        'Reminder sent to ' +
        aDept[ai][3] +
        ' absent ' +
        (aDept[ai][3] === 1 ? 'person' : 'people') +
        ' and their manager.',
    };
    return {
      ...attV,
      scopes,
      scopeNote,
      k1: String(hc),
      k2: String(on),
      k2n: Math.round((on / Math.max(1, hc)) * 100) + '% logged in now',
      k3: String(sum(6)),
      k4: String(sum(7)),
      k5: rate + '%',
      bars: ds.map((d) => ({
        name: d[0],
        v: d[5] + '%',
        head: d[1] + ' · ' + d[3] + ' active projects',
        bar: 'height: 8px; border-radius: 999px; background: #7B2D36; width: ' + d[5] + '%',
      })),
      alerts: al.map(([a, i]) => ({
        type: a[0],
        text: a[1],
        dept: a[2],
        age: a[3],
        sev: a[4],
        sp: pill(a[4]),
        done: !!s.ack[i],
        open: !s.ack[i],
        st: s.ack[i] ? 'Acknowledged · owner notified' : 'Needs leadership sign-off',
        ack: () => this.setState({ ack: Object.assign({}, s.ack, { [i]: true }) }),
      })),
      openCount: al.filter(([a, i]) => !s.ack[i]).length + ' open',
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
          <Rail active="Exec" v={v} />
          <Sidebar active="Exec" v={v} />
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
                  <Icon name="trend" size={17} />
                </span>
                <span style={{ fontSize: '22px', fontWeight: '900' }}>Overview Dashboard</span>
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
                to="/executive/reports"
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
                    Overview Dashboard
                  </h1>
                  <div style={{ fontSize: '13px', color: '#B9A6AA', marginTop: '4px' }}>
                    Company-wide KPIs and escalations · Department Heads see only their department
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <Link
                    to="/executive/approvals"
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
                    Approval queue
                  </Link>
                  <Link
                    to="/executive/reports"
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
                    Reports
                  </Link>
                </div>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '10px',
                  flexWrap: 'wrap',
                }}
              >
                <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{v.scopeNote}</span>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {v.scopes.map((x, ix) => (
                    <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                      {x.label}
                    </button>
                  ))}
                </div>
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Total active headcount</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    {v.k1}
                  </div>
                  <div style={{ fontSize: '12px', color: '#B9A6AA', fontWeight: '700', marginTop: '4px' }}>
                    All employees on roll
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Logged in now</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    {v.k2}
                  </div>
                  <div style={{ fontSize: '12px', color: '#B9A6AA', fontWeight: '700', marginTop: '4px' }}>{v.k2n}</div>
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Open positions</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    {v.k3}
                  </div>
                  <div style={{ fontSize: '12px', color: '#B9A6AA', fontWeight: '700', marginTop: '4px' }}>
                    Published on Careers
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Pending approvals</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    {v.k4}
                  </div>
                  <div style={{ fontSize: '12px', color: '#B9A6AA', fontWeight: '700', marginTop: '4px' }}>
                    Waiting for leadership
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Project completion</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    {v.k5}
                  </div>
                  <div style={{ fontSize: '12px', color: '#B9A6AA', fontWeight: '700', marginTop: '4px' }}>
                    Weighted by active projects
                  </div>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Who's in · {v.attTot}</h2>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '8px',
                      flexWrap: 'wrap',
                      marginBottom: '10px',
                    }}
                  >
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {v.attDs.map((x, ix) => (
                        <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                          {x.label}
                        </button>
                      ))}
                    </div>
                    <Link
                      to="/executive/team-roster"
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
                      Full attendance log
                    </Link>
                  </div>
                  <div style={{ overflowX: 'auto' }}>
                    <div style={{ minWidth: '480px' }}>
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: '1.5fr repeat(5, 1fr)',
                          gap: '6px',
                          fontSize: '12.5px',
                          color: '#B9A6AA',
                          fontWeight: '700',
                          paddingBottom: '6px',
                        }}
                      >
                        <span>Department</span>
                        <span style={{ textAlign: 'center' }}>Present</span>
                        <span style={{ textAlign: 'center' }}>Late</span>
                        <span style={{ textAlign: 'center' }}>On leave</span>
                        <span style={{ textAlign: 'center' }}>Absent</span>
                        <span style={{ textAlign: 'center' }}>Not yet in</span>
                      </div>
                      {v.attRows.map((r, ix) => (
                        <div
                          key={ix}
                          style={{
                            display: 'grid',
                            gridTemplateColumns: '1.5fr repeat(5, 1fr)',
                            gap: '6px',
                            padding: '3px 0',
                            alignItems: 'center',
                          }}
                        >
                          <span onClick={r.go} style={css(r.nStyle)}>
                            {r.n}
                          </span>
                          {r.cells.map((c, jx) => (
                            <span key={jx} style={css(c.style)}>
                              {c.v}
                            </span>
                          ))}
                        </div>
                      ))}
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: '1.5fr repeat(5, 1fr)',
                          gap: '6px',
                          padding: '8px 0 0',
                          marginTop: '4px',
                          borderTop: '1px solid rgba(255,255,255,0.12)',
                          alignItems: 'center',
                        }}
                      >
                        <strong style={{ fontSize: '13px' }}>Company total</strong>
                        {v.attTotCells.map((c, ix) => (
                          <strong key={ix} style={{ textAlign: 'center', fontSize: '13px' }}>
                            {c.v}
                          </strong>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      gap: '14px',
                      flexWrap: 'wrap',
                      marginTop: '10px',
                      fontSize: '12.5px',
                      color: '#B9A6AA',
                    }}
                  >
                    <span>
                      <span
                        style={{
                          display: 'inline-block',
                          width: '10px',
                          height: '10px',
                          borderRadius: '3px',
                          background: 'rgba(43,172,118,0.16)',
                          border: '1px solid #5FD49B',
                        }}
                      />{' '}
                      95%+ in
                    </span>
                    <span>
                      <span
                        style={{
                          display: 'inline-block',
                          width: '10px',
                          height: '10px',
                          borderRadius: '3px',
                          background: 'rgba(242,193,78,0.14)',
                          border: '1px solid #F2C14E',
                        }}
                      />{' '}
                      needs a look
                    </span>
                    <span>
                      <span
                        style={{
                          display: 'inline-block',
                          width: '10px',
                          height: '10px',
                          borderRadius: '3px',
                          background: 'rgba(201,71,90,0.18)',
                          border: '1px solid #F38B99',
                        }}
                      />{' '}
                      below 85% or 2+ absent
                    </span>
                    <span>Click a department to see its people</span>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>{v.attDept}</h2>
                  </div>
                  {v.attPpl.map((p, ix) => (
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
                      <span style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                        <span
                          style={{
                            width: '30px',
                            height: '30px',
                            borderRadius: '50%',
                            background: 'rgba(255,255,255,0.065)',
                            color: '#F2B8C1',
                            fontSize: '11px',
                            fontWeight: '900',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          {p.ini}
                        </span>
                        <span>
                          <span style={{ display: 'block', fontWeight: '700', fontSize: '13.5px' }}>{p.n}</span>
                          <span style={{ display: 'block', fontSize: '12.5px', color: '#B9A6AA' }}>{p.t}</span>
                        </span>
                      </span>
                      <span style={css(p.sp)}>{p.st}</span>
                    </div>
                  ))}
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '8px' }}>{v.attMore}</div>
                  <div style={{ marginTop: '10px' }}>
                    {v.attNotOn ? (
                      <button
                        type="button"
                        onClick={v.attNotify}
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
                        Remind absent people
                      </button>
                    ) : null}
                    {v.attNotDone ? (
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
                        {v.attNotTxt}
                      </div>
                    ) : null}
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>
                      {'Alerts & escalations · '}
                      {v.openCount}
                    </h2>
                  </div>
                  {v.alerts.map((a, ix) => (
                    <div
                      key={ix}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '10px 0',
                        borderBottom: '1px solid rgba(255,255,255,0.12)',
                        flexWrap: 'wrap',
                      }}
                    >
                      <div style={{ flex: '1 1 320px', minWidth: '0' }}>
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                          <span style={css(a.sp)}>{a.sev}</span>
                          <strong style={{ fontSize: '13.5px' }}>{a.type}</strong>
                          <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>
                            {a.dept} · {a.age}
                          </span>
                        </div>
                        <div style={{ fontSize: '13.5px', marginTop: '4px' }}>{a.text}</div>
                        <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>{a.st}</div>
                      </div>
                      <div style={{ display: 'flex', gap: '6px' }}>
                        {a.open ? (
                          <>
                            <Link
                              to="/executive/approvals"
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
                                display: 'inline-flex',
                                alignItems: 'center',
                                textDecoration: 'none',
                              }}
                            >
                              Open
                            </Link>
                            <button
                              type="button"
                              onClick={a.ack}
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
                              Acknowledge
                            </button>
                          </>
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
                      Project completion by department
                    </h2>
                  </div>
                  {v.bars.map((d, ix) => (
                    <div key={ix} style={{ padding: '7px 0' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                        <strong>{d.name}</strong>
                        <strong>{d.v}</strong>
                      </div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', margin: '2px 0 5px' }}>{d.head}</div>
                      <div style={{ height: '8px', borderRadius: '999px', background: 'rgba(255,255,255,0.065)' }}>
                        <div style={css(d.bar)} />
                      </div>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '900', margin: '0' }}>
                      Recent activity · Group CEO / Executives
                    </h2>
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
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Approved</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                        PS-008 · interior fit-out stage · 7 Dec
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
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Escalation raised</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                        Bogie frames late · car 2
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
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Requisition sent</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                        JR-121 assembly technicians × 4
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
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Report ready</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                        November hiring and hours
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
                  <h2 style={{ fontSize: '15px', fontWeight: '900', margin: '0 0 10px' }}>
                    More in Group CEO / Executives
                  </h2>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '8px' }}>
                    <Link
                      to="/executive/departments"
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
                      Departments
                    </Link>
                    <Link
                      to="/executive/team-roster"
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
                        <Icon name="person" size={14} />
                      </span>
                      Team Roster
                    </Link>
                    <Link
                      to="/executive/projects"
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
                      Projects
                    </Link>
                    <Link
                      to="/executive/approvals"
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
                      {'Approvals & Workflows'}
                    </Link>
                    <Link
                      to="/executive/reports"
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
                        <Icon name="bar-chart" size={14} />
                      </span>
                      Reports
                    </Link>
                    <Link
                      to="/executive/roles-access"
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
                        <Icon name="key" size={14} />
                      </span>
                      {'Roles & Access'}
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
                      <div style={{ fontWeight: '700', fontSize: '14px' }}>Company secretary</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>
                        {'Board & access questions · same day'}
                      </div>
                    </div>
                  </div>
                  <div style={{ fontSize: '13px', color: '#D9C8CB', lineHeight: '1.55' }}>
                    Ask a question about overview dashboard and get an answer in the portal chat. Most questions are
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
                      to="/executive/reports"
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
