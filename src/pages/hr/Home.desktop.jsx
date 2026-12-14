import { Component } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import { css } from '../../lib/css.js';
import { hiringFlow } from '../../lib/hiringFlow.js';
import { Rail, Sidebar, TopBar } from '../../components/shell/HR.jsx';

export default class HRHomeDesktop extends Component {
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
    this.state = {};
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
    };
  }
  renderVals() {
    const v = hiringFlow.hook(this, this.__rv ? this.__rv() : {}, 'HrHome', false);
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
        <TopBar active="Home" />
        <div style={{ flex: '1', display: 'flex', flexWrap: 'wrap', padding: '0 8px 8px 0', minHeight: '0' }}>
          <Rail active="Home" v={v} />
          <Sidebar active="Home" v={v} />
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
                  <Icon name="home" size={17} />
                </span>
                <span style={{ fontSize: '22px', fontWeight: '900' }}>HR Dashboard</span>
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
                    HR Dashboard
                  </h1>
                  <div style={{ fontSize: '13px', color: '#B9A6AA', marginTop: '4px' }}>
                    Hiring, onboarding and employee benefits at a glance
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <Link
                    to="/hr/jobs"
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
                    Job openings
                  </Link>
                  <Link
                    to="/hr/create-job"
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
                    {'Create job & test'}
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Open roles</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    12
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Tests pending review</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    9
                  </div>
                  <div style={{ fontSize: '12px', color: '#F2C14E', fontWeight: '700', marginTop: '4px' }} />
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Certifications to verify</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    5
                  </div>
                  <div style={{ fontSize: '12px', color: '#F2C14E', fontWeight: '700', marginTop: '4px' }} />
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Offers issued</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    4
                  </div>
                  <div style={{ fontSize: '12px', color: '#5FD49B', fontWeight: '700', marginTop: '4px' }}>
                    2 accepted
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Onboarding documents pending</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    7
                  </div>
                  <div style={{ fontSize: '12px', color: '#F2C14E', fontWeight: '700', marginTop: '4px' }} />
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>ID / cab / coupon requests</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    11
                  </div>
                  <div style={{ fontSize: '12px', color: '#F2C14E', fontWeight: '700', marginTop: '4px' }}>
                    Waiting for HR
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
                      to="/hr/attendance"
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Today's work queue</h2>
                  </div>
                  <Link
                    to="/hr/reviews"
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '10px 0',
                      borderBottom: '1px solid rgba(255,255,255,0.12)',
                      textDecoration: 'none',
                      color: '#F5ECEE',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Tests pending review</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                        Short answers and scenario questions to mark
                      </div>
                    </div>
                    <span style={{ fontSize: '18px', fontWeight: '900' }}>9</span>
                  </Link>
                  <Link
                    to="/hr/reviews"
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '10px 0',
                      borderBottom: '1px solid rgba(255,255,255,0.12)',
                      textDecoration: 'none',
                      color: '#F5ECEE',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Certifications awaiting verification</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                        Uploaded proofs from candidates
                      </div>
                    </div>
                    <span style={{ fontSize: '18px', fontWeight: '900' }}>5</span>
                  </Link>
                  <Link
                    to="/hr/document-verification"
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '10px 0',
                      borderBottom: '1px solid rgba(255,255,255,0.12)',
                      textDecoration: 'none',
                      color: '#F5ECEE',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Onboarding documents pending</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                        KYC and joining files
                      </div>
                    </div>
                    <span style={{ fontSize: '18px', fontWeight: '900' }}>7</span>
                  </Link>
                  <Link
                    to="/hr/credentials"
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '10px 0',
                      borderBottom: '1px solid rgba(255,255,255,0.12)',
                      textDecoration: 'none',
                      color: '#F5ECEE',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Ready for credentials</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                        Leena F. · offer accepted and documents verified
                      </div>
                    </div>
                    <span style={{ fontSize: '18px', fontWeight: '900' }}>1</span>
                  </Link>
                  <Link
                    to="/hr/id-cards"
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '10px 0',
                      borderBottom: '1px solid rgba(255,255,255,0.12)',
                      textDecoration: 'none',
                      color: '#F5ECEE',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>ID card requests</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                        New cards, photo updates, lost cards
                      </div>
                    </div>
                    <span style={{ fontSize: '18px', fontWeight: '900' }}>4</span>
                  </Link>
                  <Link
                    to="/hr/benefits"
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '10px 0',
                      borderBottom: '1px solid rgba(255,255,255,0.12)',
                      textDecoration: 'none',
                      color: '#F5ECEE',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Cab and coupon requests</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '2px' }}>
                        Late-night cabs and coupon top-ups
                      </div>
                    </div>
                    <span style={{ fontSize: '18px', fontWeight: '900' }}>7</span>
                  </Link>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Hiring flow</h2>
                  </div>
                  <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', padding: '7px 0' }}>
                    <span
                      style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        background: '#7B2D36',
                        color: '#FFFFFF',
                        fontSize: '12px',
                        fontWeight: '900',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flex: 'none',
                      }}
                    >
                      1
                    </span>
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Create job and test</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>
                        Job details, questions, pass score, time limit, required certifications
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', padding: '7px 0' }}>
                    <span
                      style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        background: '#7B2D36',
                        color: '#FFFFFF',
                        fontSize: '12px',
                        fontWeight: '900',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flex: 'none',
                      }}
                    >
                      2
                    </span>
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Publish to Careers</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Candidates see it on Open Roles</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', padding: '7px 0' }}>
                    <span
                      style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        background: '#7B2D36',
                        color: '#FFFFFF',
                        fontSize: '12px',
                        fontWeight: '900',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flex: 'none',
                      }}
                    >
                      3
                    </span>
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Review attempts</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>
                        Auto-graded score plus HR and interviewer reviews
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', padding: '7px 0' }}>
                    <span
                      style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        background: '#7B2D36',
                        color: '#FFFFFF',
                        fontSize: '12px',
                        fontWeight: '900',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flex: 'none',
                      }}
                    >
                      4
                    </span>
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Check certifications</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Completed modules or uploaded proofs</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', padding: '7px 0' }}>
                    <span
                      style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        background: '#7B2D36',
                        color: '#FFFFFF',
                        fontSize: '12px',
                        fontWeight: '900',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flex: 'none',
                      }}
                    >
                      5
                    </span>
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Issue offer letter</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Sent straight to the candidate portal</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', padding: '7px 0' }}>
                    <span
                      style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        background: '#7B2D36',
                        color: '#FFFFFF',
                        fontSize: '12px',
                        fontWeight: '900',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flex: 'none',
                      }}
                    >
                      6
                    </span>
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Verify documents</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Verified or re-upload required</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', padding: '7px 0' }}>
                    <span
                      style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        background: '#7B2D36',
                        color: '#FFFFFF',
                        fontSize: '12px',
                        fontWeight: '900',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flex: 'none',
                      }}
                    >
                      7
                    </span>
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Generate credentials</div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>
                        Employee ID, password, ID card and coupon wallet
                      </div>
                    </div>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Candidates by stage</h2>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '6px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>Applied</span>
                      <strong>142</strong>
                    </div>
                    <div style={{ height: '8px', borderRadius: '999px', background: 'rgba(255,255,255,0.065)' }}>
                      <div style={{ height: '8px', borderRadius: '999px', background: '#7B2D36', width: '100%' }} />
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '6px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>Test completed</span>
                      <strong>88</strong>
                    </div>
                    <div style={{ height: '8px', borderRadius: '999px', background: 'rgba(255,255,255,0.065)' }}>
                      <div style={{ height: '8px', borderRadius: '999px', background: '#7B2D36', width: '62%' }} />
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '6px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>Under review</span>
                      <strong>31</strong>
                    </div>
                    <div style={{ height: '8px', borderRadius: '999px', background: 'rgba(255,255,255,0.065)' }}>
                      <div style={{ height: '8px', borderRadius: '999px', background: '#7B2D36', width: '22%' }} />
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '6px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>Certification check</span>
                      <strong>9</strong>
                    </div>
                    <div style={{ height: '8px', borderRadius: '999px', background: 'rgba(255,255,255,0.065)' }}>
                      <div style={{ height: '8px', borderRadius: '999px', background: '#7B2D36', width: '6%' }} />
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '6px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>Offer issued</span>
                      <strong>4</strong>
                    </div>
                    <div style={{ height: '8px', borderRadius: '999px', background: 'rgba(255,255,255,0.065)' }}>
                      <div style={{ height: '8px', borderRadius: '999px', background: '#7B2D36', width: '3%' }} />
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '6px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>Hired</span>
                      <strong>3</strong>
                    </div>
                    <div style={{ height: '8px', borderRadius: '999px', background: 'rgba(255,255,255,0.065)' }}>
                      <div style={{ height: '8px', borderRadius: '999px', background: '#7B2D36', width: '2%' }} />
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Benefits this month</h2>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '6px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>Food coupons redeemed</span>
                      <strong>86%</strong>
                    </div>
                    <div style={{ height: '8px', borderRadius: '999px', background: 'rgba(255,255,255,0.065)' }}>
                      <div style={{ height: '8px', borderRadius: '999px', background: '#7B2D36', width: '86%' }} />
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '6px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>Cab seats used</span>
                      <strong>78%</strong>
                    </div>
                    <div style={{ height: '8px', borderRadius: '999px', background: 'rgba(255,255,255,0.065)' }}>
                      <div style={{ height: '8px', borderRadius: '999px', background: '#7B2D36', width: '78%' }} />
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '6px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>ID cards issued on time</span>
                      <strong>95%</strong>
                    </div>
                    <div style={{ height: '8px', borderRadius: '999px', background: 'rgba(255,255,255,0.065)' }}>
                      <div style={{ height: '8px', borderRadius: '999px', background: '#7B2D36', width: '95%' }} />
                    </div>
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
                    <Link
                      to="/hr/document-verification"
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
                        <Icon name="shield" size={14} />
                      </span>
                      Document Verification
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
                    Ask a question about hr dashboard and get an answer in the portal chat. Most questions are answered
                    the same day.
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
