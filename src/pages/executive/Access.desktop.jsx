import { Component, Fragment } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import { css } from '../../lib/css.js';
import { Rail, Sidebar, TopBar } from '../../components/shell/Executive.jsx';

export default class ExecutiveAccessDesktop extends Component {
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
      role: 'Manager',
      acc: {
        Employee: [
          'My Home',
          'Attendance & Leave',
          'Project Workspace',
          'Task Board',
          'Certifications & Tests',
          'People & Status',
          'Team Chat',
          'Food Coupons',
          'Cab Services',
          'Insurance & Wellbeing',
          'Leave, Time-Off & Sabbaticals',
          'Safety, Compliance & Labs',
          'Digital ID Card',
          'Personal & HR Records',
        ],
        Manager: [
          'My Home',
          'Attendance & Leave',
          'Project Workspace',
          'Task Board',
          'Certifications & Tests',
          'People & Status',
          'Team Chat',
          'Food Coupons',
          'Cab Services',
          'Insurance & Wellbeing',
          'Leave, Time-Off & Sabbaticals',
          'Safety, Compliance & Labs',
          'Digital ID Card',
          'Personal & HR Records',
          'Manager Desk',
          'Tests & Certifications',
          'Team Roster',
          'Projects',
          'Testing Dashboard',
          'Test Bookings',
          'Test Reports',
          'Rig Schedule',
        ],
        'Department Head': [
          'My Home',
          'Attendance & Leave',
          'Project Workspace',
          'Task Board',
          'Certifications & Tests',
          'People & Status',
          'Team Chat',
          'Food Coupons',
          'Cab Services',
          'Insurance & Wellbeing',
          'Leave, Time-Off & Sabbaticals',
          'Safety, Compliance & Labs',
          'Digital ID Card',
          'Personal & HR Records',
          'Manager Desk',
          'Tests & Certifications',
          'Overview Dashboard',
          'Departments',
          'Team Roster',
          'Projects',
          'Approvals & Workflows',
          'Reports',
          'Assign Work',
        ],
        HR: [
          'My Home',
          'Attendance & Leave',
          'Project Workspace',
          'Task Board',
          'Certifications & Tests',
          'People & Status',
          'Team Chat',
          'Food Coupons',
          'Cab Services',
          'Insurance & Wellbeing',
          'Leave, Time-Off & Sabbaticals',
          'Safety, Compliance & Labs',
          'Digital ID Card',
          'Personal & HR Records',
          'HR Dashboard',
          'Job Openings',
          'Create Job & Test',
          'Candidate Pipeline',
          'Evaluation & Reviews',
          'Offer Letters',
          'Document Verification',
          'Employee Credentials',
          'Roles & Titles',
          'Attendance & Shift Logs',
          'ID Card Issuance',
          'Food Coupons & Cabs',
          'Team Roster',
        ],
        Executive: [
          'My Home',
          'Attendance & Leave',
          'Project Workspace',
          'Task Board',
          'Certifications & Tests',
          'People & Status',
          'Team Chat',
          'Food Coupons',
          'Cab Services',
          'Insurance & Wellbeing',
          'Leave, Time-Off & Sabbaticals',
          'Safety, Compliance & Labs',
          'Digital ID Card',
          'Personal & HR Records',
          'Manager Desk',
          'Tests & Certifications',
          'Overview Dashboard',
          'Departments',
          'Team Roster',
          'Projects',
          'Approvals & Workflows',
          'Reports',
          'Assign Work',
          'Divisions',
          'Roles & Access',
          'HR Dashboard',
          'Candidate Pipeline',
          'Offer Letters',
          'Finance Dashboard',
          'Budgets by Division',
          'IT Dashboard',
          'Testing Dashboard',
          'Test Reports',
        ],
        Finance: [
          'My Home',
          'Attendance & Leave',
          'Project Workspace',
          'Task Board',
          'Certifications & Tests',
          'People & Status',
          'Team Chat',
          'Food Coupons',
          'Cab Services',
          'Insurance & Wellbeing',
          'Leave, Time-Off & Sabbaticals',
          'Safety, Compliance & Labs',
          'Digital ID Card',
          'Personal & HR Records',
          'Finance Dashboard',
          'Payroll & Payslips',
          'Expenses & Claims',
          'Budgets by Division',
          'Invoices, Vendors & Payments',
          'Team Roster',
        ],
        'IT Admin': [
          'My Home',
          'Attendance & Leave',
          'Project Workspace',
          'Task Board',
          'Certifications & Tests',
          'People & Status',
          'Team Chat',
          'Food Coupons',
          'Cab Services',
          'Insurance & Wellbeing',
          'Leave, Time-Off & Sabbaticals',
          'Safety, Compliance & Labs',
          'Digital ID Card',
          'Personal & HR Records',
          'IT Dashboard',
          'Database Overview',
          'Helpdesk Tickets',
          'Assets & Devices',
          'User Directory',
          'Permissions',
          'Shared Schemas',
          'Rules',
          'Audit Logs',
        ],
      },
      log: [],
      dirty: false,
      nr: '',
      base: 'Employee',
      roles: ['Executive', 'Department Head', 'Manager', 'HR', 'Finance', 'IT Admin', 'Employee'],
      grp: 'All',
    };
  }
  __rv() {
    const s = this.state;

    const chip = (on) =>
      'height: 34px; padding: 0 12px; border-radius: 8px; cursor: pointer; font: 700 12.5px Lato, sans-serif; ' +
      (on
        ? 'background: #7B2D36; color: #FFFFFF; border: 1px solid rgba(255,255,255,0.4)'
        : 'background: rgba(255,255,255,0.065); color: #E3D3D6; border: 1px solid rgba(255,255,255,0.12)');
    const val = (e) => (e && e.target ? e.target.value : '');

    const G = [
      [
        'Employees portal',
        [
          'My Home',
          'Attendance & Leave',
          'Project Workspace',
          'Task Board',
          'Certifications & Tests',
          'People & Status',
          'Team Chat',
          'Food Coupons',
          'Cab Services',
          'Insurance & Wellbeing',
          'Leave, Time-Off & Sabbaticals',
          'Safety, Compliance & Labs',
          'Digital ID Card',
          'Personal & HR Records',
        ],
      ],
      ['Manager tools', ['Manager Desk', 'Tests & Certifications']],
      [
        'Executive portal',
        [
          'Overview Dashboard',
          'Departments',
          'Team Roster',
          'Projects',
          'Approvals & Workflows',
          'Reports',
          'Assign Work',
          'Divisions',
          'Roles & Access',
        ],
      ],
      [
        'HR portal',
        [
          'HR Dashboard',
          'Job Openings',
          'Create Job & Test',
          'Candidate Pipeline',
          'Evaluation & Reviews',
          'Offer Letters',
          'Document Verification',
          'Employee Credentials',
          'Roles & Titles',
          'Attendance & Shift Logs',
          'ID Card Issuance',
          'Food Coupons & Cabs',
        ],
      ],
      [
        'Finance portal',
        [
          'Finance Dashboard',
          'Payroll & Payslips',
          'Expenses & Claims',
          'Budgets by Division',
          'Invoices, Vendors & Payments',
        ],
      ],
      [
        'IT & Systems',
        [
          'IT Dashboard',
          'Database Overview',
          'Helpdesk Tickets',
          'Assets & Devices',
          'User Directory',
          'Permissions',
          'Shared Schemas',
          'Rules',
          'Audit Logs',
        ],
      ],
      ['Testing division', ['Testing Dashboard', 'Test Bookings', 'Test Reports', 'Rig Schedule']],
    ];
    const LOCK = {
      Executive: ['Roles & Access'],
      Employee: ['My Home', 'Personal & HR Records'],
      Manager: ['My Home', 'Manager Desk'],
      'Department Head': ['My Home'],
      HR: ['My Home', 'HR Dashboard'],
      Finance: ['My Home', 'Finance Dashboard'],
      'IT Admin': ['My Home', 'IT Dashboard'],
    };
    const SAMP = {
      Executive: ['HS', 'Hemendrah Kumar Sadamsetty', 'President & Chairperson'],
      'Department Head': ['SM', 'Dr. S. Menon', 'Head of Engineering & Design'],
      Manager: ['KR', 'K. Raman', 'Chief Production Manager'],
      HR: ['LV', 'Lakshmi Venkataraman', 'Director – Human Resources'],
      Employee: ['AI', 'Ananya Iyer', 'Assembly technician'],
      Finance: ['RA', 'R. Agarwal', 'Chief Financial Officer'],
      'IT Admin': ['SV', 'S. Varma', 'Head of IT & Systems'],
    };
    const mine = s.acc[s.role] || [];
    const lock = LOCK[s.role] || [];
    const tog = (p) => {
      if (lock.includes(p)) return;
      const cur = s.acc[s.role] || [];
      const nx = cur.includes(p) ? cur.filter((x) => x !== p) : cur.concat([p]);
      this.setState({ acc: Object.assign({}, s.acc, { [s.role]: nx }), dirty: true });
    };
    const setAll = (g, on) => {
      const cur = s.acc[s.role] || [];
      const nx = on
        ? cur.concat(g[1].filter((p) => !cur.includes(p)))
        : cur.filter((p) => !g[1].includes(p) || lock.includes(p));
      this.setState({ acc: Object.assign({}, s.acc, { [s.role]: nx }), dirty: true });
    };
    const sw = (on, lk) =>
      'width: 40px; height: 22px; border-radius: 999px; border: none; cursor: ' +
      (lk ? 'not-allowed' : 'pointer') +
      '; position: relative; flex: none; background: ' +
      (on ? (lk ? '#B88A92' : '#7B2D36') : '#D9D9D9');
    const knob = (on) =>
      'position: absolute; top: 3px; width: 16px; height: 16px; border-radius: 50%; background: rgba(255,255,255,0.065); left: ' +
      (on ? '21px' : '3px');
    const total = G.reduce((a, g) => a + g[1].length, 0);
    const sp = SAMP[s.role] || ['NR', 'New person', s.role];
    return {
      roleChips: s.roles.map((r) => ({
        label: r + ' · ' + (s.acc[r] || []).length,
        pick: () => this.setState({ role: r }),
        style: chip(s.role === r),
      })),
      grps: G.filter((g) => s.grp === 'All' || g[0] === s.grp).map((g) => {
        const n = g[1].filter((p) => mine.includes(p)).length;
        return {
          g: g[0],
          c: n + ' of ' + g[1].length + ' on',
          allOn: () => setAll(g, true),
          allOff: () => setAll(g, false),
          items: g[1].map((p) => {
            const on = mine.includes(p),
              lk = lock.includes(p);
            return {
              p,
              sub: lk ? 'Always on for ' + s.role : on ? 'Shows in the sidebar' : 'Hidden',
              sw: sw(on, lk),
              kn: knob(on),
              go: () => tog(p),
            };
          }),
        };
      }),
      gf: ['All']
        .concat(G.map((g) => g[0]))
        .map((x) => ({ label: x, pick: () => this.setState({ grp: x }), style: chip(s.grp === x) })),
      cnt: mine.length + ' of ' + total + ' pages',
      roleName: s.role,
      pv: { i: sp[0], n: sp[1], t: sp[2], r: s.role },
      pvG: G.map((g) => ({
        g: g[0],
        items: g[1].filter((p) => mine.includes(p)).map((p) => ({ p })),
        has: g[1].some((p) => mine.includes(p)),
      })),
      save: () =>
        this.setState({
          dirty: false,
          log: [[s.role, mine.length + ' pages', 'Hemendrah Kumar Sadamsetty', 'just now']].concat(s.log),
        }),
      dirtyOn: s.dirty,
      cleanOn: !s.dirty,
      reset: () =>
        this.setState({
          acc: Object.assign({}, s.acc, {
            [s.role]:
              {
                Employee: [
                  'My Home',
                  'Attendance & Leave',
                  'Project Workspace',
                  'Task Board',
                  'Certifications & Tests',
                  'People & Status',
                  'Team Chat',
                  'Food Coupons',
                  'Cab Services',
                  'Insurance & Wellbeing',
                  'Leave, Time-Off & Sabbaticals',
                  'Safety, Compliance & Labs',
                  'Digital ID Card',
                  'Personal & HR Records',
                ],
                Manager: [
                  'My Home',
                  'Attendance & Leave',
                  'Project Workspace',
                  'Task Board',
                  'Certifications & Tests',
                  'People & Status',
                  'Team Chat',
                  'Food Coupons',
                  'Cab Services',
                  'Insurance & Wellbeing',
                  'Leave, Time-Off & Sabbaticals',
                  'Safety, Compliance & Labs',
                  'Digital ID Card',
                  'Personal & HR Records',
                  'Manager Desk',
                  'Tests & Certifications',
                  'Team Roster',
                  'Projects',
                  'Testing Dashboard',
                  'Test Bookings',
                  'Test Reports',
                  'Rig Schedule',
                ],
                'Department Head': [
                  'My Home',
                  'Attendance & Leave',
                  'Project Workspace',
                  'Task Board',
                  'Certifications & Tests',
                  'People & Status',
                  'Team Chat',
                  'Food Coupons',
                  'Cab Services',
                  'Insurance & Wellbeing',
                  'Leave, Time-Off & Sabbaticals',
                  'Safety, Compliance & Labs',
                  'Digital ID Card',
                  'Personal & HR Records',
                  'Manager Desk',
                  'Tests & Certifications',
                  'Overview Dashboard',
                  'Departments',
                  'Team Roster',
                  'Projects',
                  'Approvals & Workflows',
                  'Reports',
                  'Assign Work',
                ],
                HR: [
                  'My Home',
                  'Attendance & Leave',
                  'Project Workspace',
                  'Task Board',
                  'Certifications & Tests',
                  'People & Status',
                  'Team Chat',
                  'Food Coupons',
                  'Cab Services',
                  'Insurance & Wellbeing',
                  'Leave, Time-Off & Sabbaticals',
                  'Safety, Compliance & Labs',
                  'Digital ID Card',
                  'Personal & HR Records',
                  'HR Dashboard',
                  'Job Openings',
                  'Create Job & Test',
                  'Candidate Pipeline',
                  'Evaluation & Reviews',
                  'Offer Letters',
                  'Document Verification',
                  'Employee Credentials',
                  'Roles & Titles',
                  'Attendance & Shift Logs',
                  'ID Card Issuance',
                  'Food Coupons & Cabs',
                  'Team Roster',
                ],
                Executive: [
                  'My Home',
                  'Attendance & Leave',
                  'Project Workspace',
                  'Task Board',
                  'Certifications & Tests',
                  'People & Status',
                  'Team Chat',
                  'Food Coupons',
                  'Cab Services',
                  'Insurance & Wellbeing',
                  'Leave, Time-Off & Sabbaticals',
                  'Safety, Compliance & Labs',
                  'Digital ID Card',
                  'Personal & HR Records',
                  'Manager Desk',
                  'Tests & Certifications',
                  'Overview Dashboard',
                  'Departments',
                  'Team Roster',
                  'Projects',
                  'Approvals & Workflows',
                  'Reports',
                  'Assign Work',
                  'Divisions',
                  'Roles & Access',
                  'HR Dashboard',
                  'Candidate Pipeline',
                  'Offer Letters',
                  'Finance Dashboard',
                  'Budgets by Division',
                  'IT Dashboard',
                  'Testing Dashboard',
                  'Test Reports',
                ],
                Finance: [
                  'My Home',
                  'Attendance & Leave',
                  'Project Workspace',
                  'Task Board',
                  'Certifications & Tests',
                  'People & Status',
                  'Team Chat',
                  'Food Coupons',
                  'Cab Services',
                  'Insurance & Wellbeing',
                  'Leave, Time-Off & Sabbaticals',
                  'Safety, Compliance & Labs',
                  'Digital ID Card',
                  'Personal & HR Records',
                  'Finance Dashboard',
                  'Payroll & Payslips',
                  'Expenses & Claims',
                  'Budgets by Division',
                  'Invoices, Vendors & Payments',
                  'Team Roster',
                ],
                'IT Admin': [
                  'My Home',
                  'Attendance & Leave',
                  'Project Workspace',
                  'Task Board',
                  'Certifications & Tests',
                  'People & Status',
                  'Team Chat',
                  'Food Coupons',
                  'Cab Services',
                  'Insurance & Wellbeing',
                  'Leave, Time-Off & Sabbaticals',
                  'Safety, Compliance & Labs',
                  'Digital ID Card',
                  'Personal & HR Records',
                  'IT Dashboard',
                  'Database Overview',
                  'Helpdesk Tickets',
                  'Assets & Devices',
                  'User Directory',
                  'Permissions',
                  'Shared Schemas',
                  'Rules',
                  'Audit Logs',
                ],
              }[s.role] || [],
          }),
          dirty: true,
        }),
      nr: s.nr,
      onNr: (e) => this.setState({ nr: val(e) }),
      bases: ['Executive', 'Department Head', 'Manager', 'HR', 'Finance', 'IT Admin', 'Employee'].map((r) => ({
        label: 'Copy ' + r,
        pick: () => this.setState({ base: r }),
        style: chip(s.base === r),
      })),
      addRole: () => {
        const n = s.nr.trim();
        if (!n || s.roles.includes(n)) return;
        this.setState({
          roles: s.roles.concat([n]),
          acc: Object.assign({}, s.acc, { [n]: (s.acc[s.base] || []).slice() }),
          role: n,
          nr: '',
          dirty: true,
        });
      },
      mx: s.roles.map((r) => ({
        r,
        cells: G.map((g) => {
          const n = g[1].filter((p) => (s.acc[r] || []).includes(p)).length;
          return {
            v: n + '/' + g[1].length,
            style:
              'text-align: center; padding: 7px 0; border-radius: 6px; font-weight: 700; font-size: 12.5px; ' +
              (n === 0
                ? 'background: rgba(255,255,255,0.065); color: #C9A9AF'
                : n === g[1].length
                  ? 'background: rgba(43,172,118,0.16); color: #5FD49B'
                  : 'background: rgba(242,193,78,0.14); color: #F2C14E'),
          };
        }),
      })),
      log: s.log
        .concat([
          ['HR', '27 pages', 'Hemendrah Kumar Sadamsetty', '2 Dec'],
          ['Manager', '18 pages', 'Hemendrah Kumar Sadamsetty', '28 Nov'],
        ])
        .map((l) => ({ a: l[0] + ' access saved · ' + l[1], b: l[2] + ' · ' + l[3] })),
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
          <Rail active="Access" v={v} />
          <Sidebar active="Access" v={v} />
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
                  <Icon name="key" size={17} />
                </span>
                <span style={{ fontSize: '22px', fontWeight: '900' }}>{'Roles & Access'}</span>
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
                    {'Roles & Access'}
                  </h1>
                  <div style={{ fontSize: '13px', color: '#B9A6AA', marginTop: '4px' }}>
                    Executives choose which sidebar pages each role can open · HR then gives people a role and a title
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <Link
                    to="/hr/roles"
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
                    {'Roles & titles (HR)'}
                  </Link>
                  <Link
                    to="/executive/assign-work"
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
                    Assign work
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
                  <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Choose a role</h2>
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '10px',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                  }}
                >
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {v.roleChips.map((x, ix) => (
                      <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                        {x.label}
                      </button>
                    ))}
                  </div>
                  <span style={{ display: 'flex', gap: '8px' }}>
                    {v.dirtyOn ? (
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
                        Save access
                      </button>
                    ) : null}
                    {v.cleanOn ? (
                      <span style={{ fontSize: '12.5px', fontWeight: '700', color: '#5FD49B', alignSelf: 'center' }}>
                        All changes saved ✓
                      </span>
                    ) : null}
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
                      Reset to default
                    </button>
                  </span>
                </div>
                <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '8px' }}>
                  Turn pages on or off for everyone with this role. HR gives each person a role and a title; they then
                  see only what is switched on here.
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>
                      Sidebar access · {v.roleName} · {v.cnt}
                    </h2>
                  </div>
                  <div style={{ marginBottom: '10px' }}>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {v.gf.map((x, ix) => (
                        <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                          {x.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  {v.grps.map((g, ix) => (
                    <div
                      key={ix}
                      style={{
                        border: '1px solid rgba(255,255,255,0.12)',
                        borderRadius: '10px',
                        padding: '12px 14px',
                        marginBottom: '12px',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '8px',
                          marginBottom: '4px',
                        }}
                      >
                        <div>
                          <strong style={{ fontSize: '14px' }}>{g.g}</strong>{' '}
                          <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>· {g.c}</span>
                        </div>
                        <span style={{ display: 'flex', gap: '6px' }}>
                          <button
                            type="button"
                            onClick={g.allOn}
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
                            All on
                          </button>
                          <button
                            type="button"
                            onClick={g.allOff}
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
                            All off
                          </button>
                        </span>
                      </div>
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))',
                          gap: '0 18px',
                        }}
                      >
                        {g.items.map((x, jx) => (
                          <div
                            key={jx}
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              gap: '10px',
                              padding: '8px 0',
                              borderBottom: '1px solid rgba(255,255,255,0.12)',
                            }}
                          >
                            <span>
                              <span style={{ display: 'block', fontSize: '13.5px', fontWeight: '700' }}>{x.p}</span>
                              <span style={{ display: 'block', fontSize: '12.5px', color: '#B9A6AA' }}>{x.sub}</span>
                            </span>
                            <button
                              type="button"
                              role="switch"
                              aria-label="Toggle page"
                              onClick={x.go}
                              style={css(x.sw)}
                            >
                              <span style={css(x.kn)} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </section>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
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
                      <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Sidebar preview</h2>
                    </div>
                    <div
                      style={{ background: '#7B2D36', borderRadius: '18px', padding: '14px 10px', color: '#FFFFFF' }}
                    >
                      <div style={{ fontSize: '18px', fontWeight: '900', padding: '0 6px 10px' }}>Zebrold IHL ▾</div>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          padding: '10px',
                          borderRadius: '10px',
                          background: 'rgba(255,255,255,0.12)',
                        }}
                      >
                        <span
                          style={{
                            width: '34px',
                            height: '34px',
                            borderRadius: '50%',
                            background: 'rgba(255,255,255,0.065)',
                            color: '#F2B8C1',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: '900',
                            fontSize: '12px',
                            flex: 'none',
                          }}
                        >
                          {v.pv?.i}
                        </span>
                        <span style={{ flex: '1', minWidth: '0' }}>
                          <span style={{ display: 'block', fontSize: '13.5px', fontWeight: '700', color: '#FFFFFF' }}>
                            {v.pv?.n}
                          </span>
                          <span style={{ display: 'block', fontSize: '12px', color: '#D6D6D6' }}>{v.pv?.t}</span>
                        </span>
                        <span
                          style={{
                            fontSize: '9.5px',
                            fontWeight: '900',
                            letterSpacing: '0.06em',
                            textTransform: 'uppercase',
                            padding: '4px 6px',
                            borderRadius: '6px',
                            background: 'rgba(255,255,255,0.065)',
                            color: '#F2B8C1',
                          }}
                        >
                          {v.pv?.r}
                        </span>
                      </div>
                      {v.pvG.map((g, ix) => (
                        <Fragment key={ix}>
                          {g.has ? (
                            <>
                              <div
                                style={{
                                  fontSize: '12.5px',
                                  fontWeight: '700',
                                  color: 'rgba(255,255,255,0.3)',
                                  padding: '12px 6px 4px',
                                }}
                              >
                                ⌄ {g.g}
                              </div>
                              {g.items.map((i, jx) => (
                                <div key={jx} style={{ padding: '5px 10px', fontSize: '13.5px', color: '#D6D6D6' }}>
                                  {i.p}
                                </div>
                              ))}
                            </>
                          ) : null}
                        </Fragment>
                      ))}
                    </div>
                    <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '8px' }}>
                      This is what a person with this role sees on the left of every portal.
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
                      <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Create a role</h2>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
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
                          Role name
                          <input
                            type="text"
                            placeholder="For example: Shift Supervisor"
                            value={v.nr ?? ''}
                            onInput={v.onNr}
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
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Start from</div>
                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                        {v.bases.map((x, ix) => (
                          <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                            {x.label}
                          </button>
                        ))}
                      </div>
                      <div>
                        <button
                          type="button"
                          onClick={v.addRole}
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
                          Create role
                        </button>
                      </div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>
                        {'New roles appear in HR → Roles & Titles straight away.'}
                      </div>
                    </div>
                    <div style={{ fontWeight: '700', fontSize: '13.5px', marginTop: '16px' }}>Recent changes</div>
                    {v.log.map((l, ix) => (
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
                          <div style={{ fontSize: '13px', fontWeight: '700' }}>{l.a}</div>
                          <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{l.b}</div>
                        </div>
                      </div>
                    ))}
                  </section>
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
                  <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>All roles at a glance</h2>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <div style={{ minWidth: '640px' }}>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '1.2fr repeat(7, 1fr)',
                        gap: '6px',
                        fontSize: '12.5px',
                        color: '#B9A6AA',
                        fontWeight: '700',
                        paddingBottom: '6px',
                      }}
                    >
                      <span>Role</span>
                      <span style={{ textAlign: 'center' }}>Manager tools</span>
                      <span style={{ textAlign: 'center' }}>{'IT & Systems'}</span>
                      <span style={{ textAlign: 'center' }}>Testing division</span>
                    </div>
                    {v.mx.map((m, ix) => (
                      <div
                        key={ix}
                        style={{
                          display: 'grid',
                          gridTemplateColumns: '1.2fr repeat(7, 1fr)',
                          gap: '6px',
                          padding: '4px 0',
                          alignItems: 'center',
                        }}
                      >
                        <strong style={{ fontSize: '13px' }}>{m.r}</strong>
                        {m.cells.map((c, jx) => (
                          <span key={jx} style={css(c.style)}>
                            {c.v}
                          </span>
                        ))}
                      </div>
                    ))}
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
                      to="/executive/dashboard"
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
                      Overview Dashboard
                    </Link>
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
                    {
                      'Ask a question about roles & access and get an answer in the portal chat. Most questions are answered the same day.'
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
