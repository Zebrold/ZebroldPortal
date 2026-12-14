import { Component } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import { css } from '../../lib/css.js';
import { Rail, Sidebar, TopBar } from '../../components/shell/HR.jsx';

export default class HRRolesDesktop extends Component {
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
      ppl: [
        ['Ananya Iyer', 'AI', 'ZB-00142', 'Employee', 'Assembly technician', 'Manufacturing & Assembly', 'K. Raman'],
        [
          'K. Raman',
          'KR',
          'ZB-00031',
          'Manager',
          'Chief Production Manager',
          'Manufacturing & Assembly',
          'Hemendrah Kumar Sadamsetty',
        ],
        [
          'Dr. S. Menon',
          'SM',
          'ZB-00012',
          'Department Head',
          'Chief Engineer',
          'Engineering & Design',
          'Hemendrah Kumar Sadamsetty',
        ],
        ['Meera J.', 'MJ', 'ZB-00058', 'Manager', 'Quality Manager', 'Quality & Testing', 'Dr. S. Menon'],
        ['Vikram N.', 'VN', 'ZB-00097', 'Employee', 'Senior fitter', 'Manufacturing & Assembly', 'K. Raman'],
        ['Leena F.', 'LF', 'ZB-00152', 'Employee', 'Junior CAD designer', 'Engineering & Design', 'Dr. S. Menon'],
        [
          'S. Varma',
          'SV',
          'ZB-00020',
          'Department Head',
          'Head of IT & Systems',
          'IT & Systems',
          'Hemendrah Kumar Sadamsetty',
        ],
        ['R. Kiran', 'RK', 'ZB-00160', 'Employee', 'Trainee fitter', 'Manufacturing & Assembly', 'K. Raman'],
      ],
      sel: 0,
      role: 'Employee',
      title: 'Assembly technician',
      dept: 'Manufacturing & Assembly',
      rep: 'K. Raman',
      eff: '2026-12-09',
      q: '',
      saved: false,
      hist: [],
      err: '',
      rf: 'All',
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

    const ACC = {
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
        'Roles & Access',
        'HR Dashboard',
        'Candidate Pipeline',
        'Offer Letters',
      ],
    };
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
      ['Central database', ['Database Overview', 'Users & Roles', 'Permissions', 'Rules', 'Schemas', 'Audit Logs']],
    ];
    const ROLES = ['Executive', 'Department Head', 'Manager', 'HR', 'Employee'];
    const T = [
      'Chief Engineer',
      'Senior Engineer',
      'Junior Developer',
      'Software Developer',
      'Production Manager',
      'Quality Manager',
      'Assembly technician',
      'Senior fitter',
      'Trainee fitter',
      'HR Executive',
      'Design Engineer',
    ];
    const DEP = [
      'Manufacturing & Assembly',
      'Engineering & Design',
      'Quality & Testing',
      'HR & Administration',
      'Finance',
      'IT & Systems',
    ];
    const open = (i) => {
      const p = s.ppl[i];
      this.setState({ sel: i, role: p[3], title: p[4], dept: p[5], rep: p[6], saved: false, err: '' });
    };
    const cur = s.ppl[s.sel];
    const save = () => {
      if (!s.title.trim()) return this.setState({ err: 'Type a role title, for example Chief Engineer.' });
      const old = cur[3] + ' · ' + cur[4];
      const ppl = s.ppl.map((p, i) => (i === s.sel ? [p[0], p[1], p[2], s.role, s.title.trim(), s.dept, s.rep] : p));
      this.setState({
        ppl,
        saved: true,
        err: '',
        hist: [[cur[0], old + ' → ' + s.role + ' · ' + s.title.trim(), s.eff]].concat(s.hist),
      });
    };
    const q = s.q.toLowerCase();
    const mine = ACC[s.role] || [];
    return {
      q: s.q,
      onQ: (e) => this.setState({ q: val(e) }),
      rfs: ['All']
        .concat(ROLES)
        .map((x) => ({ label: x, pick: () => this.setState({ rf: x }), style: chip(s.rf === x) })),
      ppl: s.ppl
        .map((p, i) => [p, i])
        .filter(([p]) => (s.rf === 'All' || p[3] === s.rf) && (!q || (p[0] + p[2] + p[4]).toLowerCase().includes(q)))
        .map(([p, i]) => ({
          n: p[0],
          i: p[1],
          id: p[2],
          t: p[4] + ' · ' + p[5],
          r: p[3],
          go: () => open(i),
          row:
            'display: flex; gap: 10px; align-items: center; padding: 10px; border-radius: 10px; cursor: pointer; border: 1.5px solid ' +
            (s.sel === i ? '#7B2D36; background: rgba(255,255,255,0.065)' : 'transparent'),
        })),
      who: cur[0] + ' · ' + cur[2],
      ini: cur[1],
      roles: ROLES.map((x) => ({
        label: x,
        pick: () => this.setState({ role: x, saved: false }),
        style: chip(s.role === x),
      })),
      title: s.title,
      onTitle: (e) => this.setState({ title: val(e), saved: false, err: '' }),
      sug: T.map((x) => ({
        label: x,
        pick: () => this.setState({ title: x, saved: false, err: '' }),
        style: chip(s.title === x),
      })),
      deps: DEP.map((x) => ({ label: x, pick: () => this.setState({ dept: x }), style: chip(s.dept === x) })),
      rep: s.rep,
      onRep: (e) => this.setState({ rep: val(e) }),
      eff: s.eff,
      onEff: (e) => this.setState({ eff: val(e) }),
      pv: { i: cur[1], n: cur[0], t: s.title || 'Role title', r: s.role },
      gets: G.map((g) => ({
        g: g[0],
        n: g[1].filter((p) => mine.includes(p)).length,
        list: g[1].filter((p) => mine.includes(p)).join(' · ') || 'No access',
      })),
      cnt: mine.length + ' pages',
      save,
      saved: s.saved,
      err: s.err,
      errOn: !!s.err,
      savedTxt:
        cur[0] +
        ' now shows as “' +
        (s.title || '') +
        '” with ' +
        s.role +
        ' access from ' +
        s.eff +
        '. They will see the new sidebar the next time they sign in.',
      hist: s.hist
        .concat([
          ['Leena F.', 'Candidate → Employee · Junior CAD designer', '2026-12-04'],
          ['Meera J.', 'Employee · Quality inspector → Manager · Quality Manager', '2026-11-20'],
        ])
        .map((h) => ({ a: h[0], b: h[1], c: h[2] })),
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
        <TopBar active="Roles" />
        <div style={{ flex: '1', display: 'flex', flexWrap: 'wrap', padding: '0 8px 8px 0', minHeight: '0' }}>
          <Rail active="Roles" v={v} />
          <Sidebar active="Roles" v={v} />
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
                  <Icon name="star" size={17} />
                </span>
                <span style={{ fontSize: '22px', fontWeight: '900' }}>{'Roles & Titles'}</span>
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
                    {'Roles & Titles'}
                  </h1>
                  <div style={{ fontSize: '13px', color: '#B9A6AA', marginTop: '4px' }}>
                    Give each person an access role (Manager, Employee…) and a title such as Chief Engineer or Junior
                    Developer
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <Link
                    to="/hr/credentials"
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
                    Employee credentials
                  </Link>
                  <Link
                    to="/executive/roles-access"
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
                    {'Roles & access (executives)'}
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>People</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    8
                  </div>
                  <div style={{ fontSize: '12px', color: '#B9A6AA', fontWeight: '700', marginTop: '4px' }}>
                    On roll in this view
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Managers</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    2
                  </div>
                  <div style={{ fontSize: '12px', color: '#B9A6AA', fontWeight: '700', marginTop: '4px' }}>
                    K. Raman, Meera J.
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Department heads</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    2
                  </div>
                  <div style={{ fontSize: '12px', color: '#B9A6AA', fontWeight: '700', marginTop: '4px' }}>
                    Engineering, IT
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Changes this month</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    3
                  </div>
                  <div style={{ fontSize: '12px', color: '#B9A6AA', fontWeight: '700', marginTop: '4px' }}>
                    Logged for audit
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>People</h2>
                  </div>
                  <input
                    placeholder="Search name, ID or title"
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
                    }}
                  />
                  <div style={{ margin: '10px 0 6px' }}>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {v.rfs.map((x, ix) => (
                        <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                          {x.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  {v.ppl.map((p, ix) => (
                    <div key={ix} onClick={p.go} style={css(p.row)}>
                      <span
                        style={{
                          width: '34px',
                          height: '34px',
                          borderRadius: '50%',
                          background: 'rgba(255,255,255,0.065)',
                          color: '#F2B8C1',
                          fontSize: '12px',
                          fontWeight: '900',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flex: 'none',
                        }}
                      >
                        {p.i}
                      </span>{' '}
                      <span style={{ flex: '1', minWidth: '0' }}>
                        <span style={{ display: 'block', fontWeight: '700', fontSize: '13.5px' }}>{p.n}</span>
                        <span style={{ display: 'block', fontSize: '12.5px', color: '#B9A6AA' }}>{p.t}</span>
                        <span
                          style={{
                            display: 'inline-block',
                            marginTop: '4px',
                            fontSize: '10px',
                            fontWeight: '900',
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em',
                            padding: '3px 7px',
                            borderRadius: '6px',
                            background: 'rgba(255,255,255,0.065)',
                            color: '#F2B8C1',
                          }}
                        >
                          {p.r}
                        </span>
                      </span>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Role and title · {v.who}</h2>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>
                      {'Access role · decides which pages they see (set by executives in Roles & Access)'}
                    </div>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {v.roles.map((x, ix) => (
                        <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                          {x.label}
                        </button>
                      ))}
                    </div>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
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
                        Role title shown on their profile
                        <input
                          type="text"
                          placeholder="For example: Chief Engineer"
                          value={v.title ?? ''}
                          onInput={v.onTitle}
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
                    <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Suggestions</div>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {v.sug.map((x, ix) => (
                        <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                          {x.label}
                        </button>
                      ))}
                    </div>
                    <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Department</div>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {v.deps.map((x, ix) => (
                        <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                          {x.label}
                        </button>
                      ))}
                    </div>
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
                        Reports to
                        <input
                          type="text"
                          placeholder=""
                          value={v.rep ?? ''}
                          onInput={v.onRep}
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
                        Effective from
                        <input
                          type="date"
                          placeholder=""
                          value={v.eff ?? ''}
                          onInput={v.onEff}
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
                    <div>
                      <button
                        type="button"
                        onClick={v.save}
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
                        Save role and title
                      </button>
                    </div>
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
                        {v.savedTxt}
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>How it looks on their profile</h2>
                  </div>
                  <div style={{ background: '#7B2D36', borderRadius: '18px', padding: '14px 10px' }}>
                    <div style={{ fontSize: '18px', fontWeight: '900', color: '#FFFFFF', padding: '0 6px 10px' }}>
                      Zebrold IHL ▾
                    </div>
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
                          width: '38px',
                          height: '38px',
                          borderRadius: '50%',
                          background: 'rgba(255,255,255,0.065)',
                          color: '#F2B8C1',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: '900',
                          fontSize: '13px',
                          flex: 'none',
                        }}
                      >
                        {v.pv?.i}
                      </span>
                      <span style={{ flex: '1', minWidth: '0' }}>
                        <span style={{ display: 'block', fontSize: '14px', fontWeight: '700', color: '#FFFFFF' }}>
                          {v.pv?.n}
                        </span>
                        <span style={{ display: 'block', fontSize: '12.5px', color: '#D6D6D6' }}>{v.pv?.t}</span>
                      </span>
                      <span
                        style={{
                          fontSize: '10px',
                          fontWeight: '900',
                          letterSpacing: '0.06em',
                          textTransform: 'uppercase',
                          padding: '4px 7px',
                          borderRadius: '6px',
                          background: 'rgba(255,255,255,0.065)',
                          color: '#F2B8C1',
                        }}
                      >
                        {v.pv?.r}
                      </span>
                    </div>
                    <div style={{ fontSize: '12px', color: '#D6D6D6', padding: '10px 6px 0' }}>
                      ● Active · turns Away after 5 min idle
                    </div>
                  </div>
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA', margin: '8px 0 12px' }}>
                    Shown at the top left of every portal, below Zebrold IHL.
                  </div>
                  <div style={{ fontWeight: '700', fontSize: '13.5px' }}>What this role can open · {v.cnt}</div>
                  {v.gets.map((g, ix) => (
                    <div key={ix} style={{ padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.12)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <strong style={{ fontSize: '13px' }}>{g.g}</strong>
                        <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{g.n}</span>
                      </div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{g.list}</div>
                    </div>
                  ))}
                  <div style={{ marginTop: '10px' }}>
                    <Link
                      to="/executive/roles-access"
                      style={{ fontSize: '13px', fontWeight: '700', color: '#F2B8C1', textDecoration: 'none' }}
                    >
                      Access per role is managed by executives →
                    </Link>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Recent role changes</h2>
                  </div>
                  {v.hist.map((h, ix) => (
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
                        <div style={{ fontWeight: '700', fontSize: '13.5px' }}>{h.a}</div>
                        <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{h.b}</div>
                      </div>
                      <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{h.c}</span>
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
                      to="/hr/dashboard"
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
                      HR Dashboard
                    </Link>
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
                    {
                      'Ask a question about roles & titles and get an answer in the portal chat. Most questions are answered the same day.'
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
