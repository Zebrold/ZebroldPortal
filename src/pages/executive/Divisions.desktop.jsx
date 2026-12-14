import { Component } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import { css } from '../../lib/css.js';
import { Rail, Sidebar, TopBar } from '../../components/shell/Executive.jsx';

export default class ExecutiveDivisionsDesktop extends Component {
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
      dv: [],
      sel: 3,
      n: '',
      h: 'Meera J.',
      par: 'Company',
      pg: ['Division dashboard', 'Tasks & work packages', 'Team & attendance'],
      rl: ['Executive', 'Manager', 'Employee'],
      bud: '25',
      err: '',
      done: '',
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

    const D0 = [
      [
        'Engineering & Design',
        'Dr. S. Menon',
        38,
        'Company',
        ['Division dashboard', 'Drawings & releases', 'Team & attendance'],
        ['Executive', 'Department Head', 'Manager', 'Employee'],
        '2024',
      ],
      [
        'Manufacturing & Assembly',
        'K. Raman',
        64,
        'Company',
        ['Division dashboard', 'Work packages', 'Line status', 'Team & attendance'],
        ['Executive', 'Department Head', 'Manager', 'Employee'],
        '2024',
      ],
      [
        'Quality & Testing',
        'Meera J.',
        22,
        'Company',
        ['Division dashboard', 'Inspections', 'Team & attendance'],
        ['Executive', 'Manager', 'Employee'],
        '2024',
      ],
      [
        'Testing',
        'Meera J.',
        9,
        'Quality & Testing',
        ['Testing Dashboard', 'Test Bookings', 'Test Reports', 'Rig Schedule'],
        ['Executive', 'Manager'],
        '1 Dec 2026',
      ],
      ['Finance', 'R. Agarwal', 9, 'Company', ['Finance portal'], ['Executive', 'Finance'], '2024'],
      ['IT & Systems', 'S. Varma', 14, 'Company', ['IT & Systems portal'], ['Executive', 'IT Admin'], '2024'],
    ];
    const TPL = [
      'Division dashboard',
      'Tasks & work packages',
      'Test bookings',
      'Test reports',
      'Rig / machine schedule',
      'Documents',
      'Team & attendance',
      'Budget',
      'Safety checks',
      'Purchase requests',
    ];
    const RO = ['Executive', 'Department Head', 'Manager', 'HR', 'Finance', 'IT Admin', 'Employee'];
    const D = D0.concat(s.dv);
    const d = D[s.sel] || D[0];
    const HEADS = [
      'Dr. S. Menon',
      'K. Raman',
      'Meera J.',
      'Lakshmi Venkataraman',
      'R. Agarwal',
      'S. Varma',
      'Vikram N.',
    ];
    const tg = (k, v) => this.setState({ [k]: s[k].includes(v) ? s[k].filter((x) => x !== v) : s[k].concat([v]) });
    const create = () => {
      const n = s.n.trim();
      if (!n) return this.setState({ err: 'Name the division, for example Testing or Rolling Stock Services.' });
      if (D.some((x) => x[0].toLowerCase() === n.toLowerCase()))
        return this.setState({ err: 'A division with this name already exists.' });
      if (!s.pg.length) return this.setState({ err: 'Pick at least one page for the division.' });
      this.setState({
        dv: s.dv.concat([[n, s.h, 0, s.par, s.pg.map((p) => n + ' · ' + p), s.rl.slice(), 'Today']]),
        sel: D.length,
        n: '',
        err: '',
        done:
          n +
          ' created with ' +
          s.pg.length +
          ' pages and a ₹' +
          s.bud +
          ' L starting budget. It now shows in Roles & Access, Budgets (Finance) and HR departments.',
      });
    };
    return {
      divs: D.map((x, i) => ({
        n: x[0],
        m: 'Head · ' + x[1] + ' · ' + x[2] + ' people · under ' + x[3],
        p: x[4].length + ' pages',
        r: x[5].join(' · '),
        when: 'Created ' + x[6],
        go: () => this.setState({ sel: i }),
        row:
          'padding: 14px; border-radius: 12px; cursor: pointer; border: 1.5px solid ' +
          (s.sel === i
            ? '#7B2D36; background: rgba(255,255,255,0.065)'
            : '#E5E5E5; background: rgba(255,255,255,0.065)'),
        isNew: x[6] === 'Today' || x[6] === '1 Dec 2026',
      })),
      dN: d[0],
      dPages: d[4].map((p) => ({ p })),
      dRoles: RO.map((r) => ({
        r,
        on: d[5].includes(r),
        style:
          'font-size: 12px; font-weight: 700; padding: 5px 10px; border-radius: 999px; ' +
          (d[5].includes(r)
            ? 'background: #7B2D36; color: #FFFFFF'
            : 'background: rgba(255,255,255,0.065); color: #C9A9AF'),
      })),
      n: s.n,
      onN: (e) => this.setState({ n: val(e), err: '', done: '' }),
      bud: s.bud,
      onBud: (e) => this.setState({ bud: val(e) }),
      heads: HEADS.map((x) => ({ label: x, pick: () => this.setState({ h: x }), style: chip(s.h === x) })),
      pars: ['Company'].concat(D0.slice(0, 3).map((x) => x[0])).map((x) => ({
        label: x === 'Company' ? 'Directly under the company' : 'Under ' + x,
        pick: () => this.setState({ par: x }),
        style: chip(s.par === x),
      })),
      pgs: TPL.map((x) => ({
        label: (s.pg.includes(x) ? '✓ ' : '') + x,
        pick: () => tg('pg', x),
        style: chip(s.pg.includes(x)),
      })),
      rls: RO.map((x) => ({
        label: (s.rl.includes(x) ? '✓ ' : '') + x,
        pick: () => tg('rl', x),
        style: chip(s.rl.includes(x)),
      })),
      create,
      err: s.err,
      errOn: !!s.err,
      done: s.done,
      doneOn: !!s.done,
      pvName: s.n.trim() || 'New division',
      pvPages: s.pg.map((p) => ({ p })),
      pvRoles: s.rl.length ? 'Seen by: ' + s.rl.join(', ') : 'Nobody can see it yet',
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
          <Rail active="Divisions" v={v} />
          <Sidebar active="Divisions" v={v} />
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
                  <Icon name="grid" size={17} />
                </span>
                <span style={{ fontSize: '22px', fontWeight: '900' }}>Divisions</span>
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
                    Divisions
                  </h1>
                  <div style={{ fontSize: '13px', color: '#B9A6AA', marginTop: '4px' }}>
                    Create divisions such as Testing, choose their pages and which roles see them in their portal
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <Link
                    to="/executive/roles-access"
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
                    {'Roles & access'}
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
                  padding: '14px 18px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  flexWrap: 'wrap',
                }}
              >
                <span style={{ fontSize: '12.5px', color: '#B9A6AA', marginRight: '6px' }}>Work flow</span>
                <Link
                  to="/executive/assign-work"
                  style={{
                    textDecoration: 'none',
                    display: 'inline-flex',
                    gap: '8px',
                    alignItems: 'center',
                    padding: '8px 12px',
                    borderRadius: '10px',
                    background: '#7B2D36',
                    color: '#FFFFFF',
                  }}
                >
                  <span
                    style={{
                      width: '22px',
                      height: '22px',
                      borderRadius: '50%',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '11px',
                      fontWeight: '900',
                      background: 'rgba(255,255,255,0.065)',
                      color: '#F2B8C1',
                    }}
                  >
                    1
                  </span>
                  <span>
                    <span style={{ display: 'block', fontSize: '13px', fontWeight: '700' }}>Executives assign</span>
                    <span style={{ display: 'block', fontSize: '11.5px', opacity: '0.8' }}>
                      Work packages to managers
                    </span>
                  </span>
                </Link>
                <span style={{ color: '#C9A9AF', fontWeight: '900' }}>→</span>
                <Link
                  to="/executive/manager-desk"
                  style={{
                    textDecoration: 'none',
                    display: 'inline-flex',
                    gap: '8px',
                    alignItems: 'center',
                    padding: '8px 12px',
                    borderRadius: '10px',
                    background: 'rgba(255,255,255,0.065)',
                    color: '#D9C8CB',
                  }}
                >
                  <span
                    style={{
                      width: '22px',
                      height: '22px',
                      borderRadius: '50%',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '11px',
                      fontWeight: '900',
                      background: 'rgba(255,255,255,0.12)',
                      color: '#F2B8C1',
                    }}
                  >
                    2
                  </span>
                  <span>
                    <span style={{ display: 'block', fontSize: '13px', fontWeight: '700' }}>Managers split</span>
                    <span style={{ display: 'block', fontSize: '11.5px', opacity: '0.8' }}>
                      Tasks and tests for the team
                    </span>
                  </span>
                </Link>
                <span style={{ color: '#C9A9AF', fontWeight: '900' }}>→</span>
                <Link
                  to="/employee/tasks"
                  style={{
                    textDecoration: 'none',
                    display: 'inline-flex',
                    gap: '8px',
                    alignItems: 'center',
                    padding: '8px 12px',
                    borderRadius: '10px',
                    background: 'rgba(255,255,255,0.065)',
                    color: '#D9C8CB',
                  }}
                >
                  <span
                    style={{
                      width: '22px',
                      height: '22px',
                      borderRadius: '50%',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '11px',
                      fontWeight: '900',
                      background: 'rgba(255,255,255,0.12)',
                      color: '#F2B8C1',
                    }}
                  >
                    3
                  </span>
                  <span>
                    <span style={{ display: 'block', fontSize: '13px', fontWeight: '700' }}>Employees assigned</span>
                    <span style={{ display: 'block', fontSize: '11.5px', opacity: '0.8' }}>Task Board and tests</span>
                  </span>
                </Link>
                <span style={{ marginLeft: 'auto', fontSize: '12.5px', color: '#B9A6AA' }}>
                  {'Divisions feed Roles & Access, Budgets and HR'}
                </span>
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
                  <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Divisions</h2>
                </div>
                <div
                  style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '10px' }}
                >
                  {v.divs.map((d, ix) => (
                    <div key={ix} onClick={d.go} style={css(d.row)}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                        <strong style={{ fontSize: '14px' }}>{d.n}</strong>
                        {d.isNew ? (
                          <span
                            style={{
                              fontSize: '10px',
                              fontWeight: '900',
                              padding: '3px 7px',
                              borderRadius: '6px',
                              background: 'rgba(43,172,118,0.16)',
                              color: '#5FD49B',
                            }}
                          >
                            NEW
                          </span>
                        ) : null}
                      </div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '4px' }}>{d.m}</div>
                      <div style={{ fontSize: '12.5px', marginTop: '8px' }}>
                        <strong>{d.p}</strong> · {d.when}
                      </div>
                      <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '4px' }}>Access: {d.r}</div>
                    </div>
                  ))}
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Create a division</h2>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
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
                        Division name
                        <input
                          type="text"
                          placeholder="For example: Testing, Rolling Stock Services, Training Centre"
                          value={v.n ?? ''}
                          onInput={v.onN}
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
                        Starting budget (₹ lakh)
                        <input
                          type="number"
                          placeholder="25"
                          value={v.bud ?? ''}
                          onInput={v.onBud}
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
                    <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Division head</div>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {v.heads.map((x, ix) => (
                        <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                          {x.label}
                        </button>
                      ))}
                    </div>
                    <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Where it sits</div>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {v.pars.map((x, ix) => (
                        <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                          {x.label}
                        </button>
                      ))}
                    </div>
                    <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Pages in its section</div>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {v.pgs.map((x, ix) => (
                        <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                          {x.label}
                        </button>
                      ))}
                    </div>
                    <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>
                      {'Which roles can see it (fine-tune per page in Roles & Access)'}
                    </div>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {v.rls.map((x, ix) => (
                        <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                          {x.label}
                        </button>
                      ))}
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
                        onClick={v.create}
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
                        Create division
                      </button>
                    </div>
                    {v.doneOn ? (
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
                        {v.done}
                      </div>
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>How it appears in the sidebar</h2>
                  </div>
                  <div style={{ background: '#7B2D36', borderRadius: '18px', padding: '14px 10px', color: '#FFFFFF' }}>
                    <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.3)', padding: '0 6px 6px' }}>
                      … other sections
                    </div>
                    <div
                      style={{
                        fontSize: '12.5px',
                        fontWeight: '700',
                        color: 'rgba(255,255,255,0.3)',
                        padding: '6px 6px 4px',
                      }}
                    >
                      ⌄ {v.pvName}
                    </div>
                    {v.pvPages.map((x, ix) => (
                      <div
                        key={ix}
                        style={{
                          padding: '5px 10px 5px 24px',
                          fontSize: '13.5px',
                          color: '#D6D6D6',
                          borderLeft: '1px solid rgba(255,255,255,0.22)',
                          marginLeft: '10px',
                        }}
                      >
                        {x.p}
                      </div>
                    ))}
                  </div>
                  <div style={{ fontSize: '12.5px', color: '#B9A6AA', marginTop: '8px' }}>
                    {v.pvRoles}. Anyone else does not see this section at all.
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>{v.dN}</h2>
                  </div>
                  <div style={{ fontWeight: '700', fontSize: '13.5px' }}>Pages in this division's section</div>
                  {v.dPages.map((x, ix) => (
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
                      <span style={{ fontSize: '13.5px' }}>{x.p}</span>
                    </div>
                  ))}
                  <div style={{ fontWeight: '700', fontSize: '13.5px', marginTop: '12px' }}>Roles that see it</div>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '8px' }}>
                    {v.dRoles.map((r, ix) => (
                      <span key={ix} style={css(r.style)}>
                        {r.r}
                      </span>
                    ))}
                  </div>
                  <div style={{ marginTop: '12px' }}>
                    <Link
                      to="/executive/roles-access"
                      style={{ fontSize: '13px', fontWeight: '700', color: '#F2B8C1', textDecoration: 'none' }}
                    >
                      {'Change page access in Roles & Access →'}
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
                    <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>
                      What happens when you create one
                    </h2>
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
                    <span style={{ fontSize: '13.5px' }}>Division section added to the chosen roles' sidebars</span>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: '700',
                        padding: '4px 9px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.065)',
                        color: '#CDBBBE',
                      }}
                    >
                      {'Roles & Access'}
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
                    <span style={{ fontSize: '13.5px' }}>Starting budget line created</span>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: '700',
                        padding: '4px 9px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.065)',
                        color: '#CDBBBE',
                      }}
                    >
                      Finance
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
                    <span style={{ fontSize: '13.5px' }}>Available as a department in role assignment</span>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: '700',
                        padding: '4px 9px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.065)',
                        color: '#CDBBBE',
                      }}
                    >
                      HR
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
                    <span style={{ fontSize: '13.5px' }}>Folders, shared drive and chat channel set up</span>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: '700',
                        padding: '4px 9px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.065)',
                        color: '#CDBBBE',
                      }}
                    >
                      {'IT & Systems'}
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
                    <span style={{ fontSize: '13.5px' }}>Work packages can be assigned to it</span>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: '700',
                        padding: '4px 9px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.065)',
                        color: '#CDBBBE',
                      }}
                    >
                      Assign Work
                    </span>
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
                    Ask a question about divisions and get an answer in the portal chat. Most questions are answered the
                    same day.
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
