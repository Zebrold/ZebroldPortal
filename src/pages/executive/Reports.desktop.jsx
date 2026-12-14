import { Component } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import { css } from '../../lib/css.js';
import { Rail, Sidebar, TopBar } from '../../components/shell/Executive.jsx';

export default class ExecutiveReportsDesktop extends Component {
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
    this.state = { p: 'This quarter' };
  }
  __rv() {
    const chip = (on) =>
      'height: 34px; padding: 0 12px; border-radius: 8px; cursor: pointer; font: 700 12.5px Lato, sans-serif; ' +
      (on
        ? 'background: #7B2D36; color: #FFFFFF; border: 1px solid rgba(255,255,255,0.4)'
        : 'background: rgba(255,255,255,0.065); color: #E3D3D6; border: 1px solid rgba(255,255,255,0.12)');
    const s = this.state;
    return {
      periods: ['This month', 'This quarter', 'This year'].map((x) => ({
        label: x,
        pick: () => this.setState({ p: x }),
        style: chip(s.p === x),
      })),
      period: 'Showing: ' + s.p,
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
          <Rail active="Reports" v={v} />
          <Sidebar active="Reports" v={v} />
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
                  <Icon name="bar-chart" size={17} />
                </span>
                <span style={{ fontSize: '22px', fontWeight: '900' }}>Reports</span>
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
                    Reports
                  </h1>
                  <div style={{ fontSize: '13px', color: '#B9A6AA', marginTop: '4px' }}>
                    Hiring, productivity, work hours and benefit use across the company
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <Link
                    to="/executive/dashboard"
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
                    Overview
                  </Link>
                  <Link
                    to="/executive/departments"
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
                    Departments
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
                <span style={{ fontSize: '13px', color: '#B9A6AA' }}>{v.period} · sample figures</span>
                <div style={{ display: 'flex', gap: '6px' }}>
                  {v.periods.map((x, ix) => (
                    <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                      {x.label}
                    </button>
                  ))}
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Hiring velocity</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    24 days
                  </div>
                  <div style={{ fontSize: '12px', color: '#5FD49B', fontWeight: '700', marginTop: '4px' }}>
                    Average job opened → offer accepted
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Hires this quarter</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    18
                  </div>
                  <div style={{ fontSize: '12px', color: '#B9A6AA', fontWeight: '700', marginTop: '4px' }}>
                    12 open positions left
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Average work day</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    8.2 h
                  </div>
                  <div style={{ fontSize: '12px', color: '#B9A6AA', fontWeight: '700', marginTop: '4px' }}>
                    From clock-in / clock-out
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
                  <div style={{ fontSize: '12px', color: '#B9A6AA' }}>Benefit use</div>
                  <div
                    style={{ fontFamily: 'Lato, sans-serif', fontSize: '24px', fontWeight: '700', marginTop: '6px' }}
                  >
                    86%
                  </div>
                  <div style={{ fontSize: '12px', color: '#B9A6AA', fontWeight: '700', marginTop: '4px' }}>
                    Cabs and food coupons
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
                      gap: '10px',
                      alignItems: 'flex-start',
                      marginBottom: '8px',
                    }}
                  >
                    <div>
                      <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Days to hire by department</h2>
                    </div>
                  </div>
                  <div style={{ padding: '7px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>{'Engineering & Design'}</span>
                      <span style={{ fontWeight: '700' }}>31%</span>
                    </div>
                    <div
                      style={{
                        height: '7px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.065)',
                        marginTop: '6px',
                        overflow: 'hidden',
                      }}
                    >
                      <div style={{ width: '31%', height: '7px', borderRadius: '999px', background: '#7B2D36' }} />
                    </div>
                  </div>
                  <div style={{ padding: '7px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>{'Manufacturing & Assembly'}</span>
                      <span style={{ fontWeight: '700' }}>19%</span>
                    </div>
                    <div
                      style={{
                        height: '7px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.065)',
                        marginTop: '6px',
                        overflow: 'hidden',
                      }}
                    >
                      <div style={{ width: '19%', height: '7px', borderRadius: '999px', background: '#7B2D36' }} />
                    </div>
                  </div>
                  <div style={{ padding: '7px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>{'Quality & Testing'}</span>
                      <span style={{ fontWeight: '700' }}>26%</span>
                    </div>
                    <div
                      style={{
                        height: '7px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.065)',
                        marginTop: '6px',
                        overflow: 'hidden',
                      }}
                    >
                      <div style={{ width: '26%', height: '7px', borderRadius: '999px', background: '#7B2D36' }} />
                    </div>
                  </div>
                  <div style={{ padding: '7px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>{'HR & Administration'}</span>
                      <span style={{ fontWeight: '700' }}>22%</span>
                    </div>
                    <div
                      style={{
                        height: '7px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.065)',
                        marginTop: '6px',
                        overflow: 'hidden',
                      }}
                    >
                      <div style={{ width: '22%', height: '7px', borderRadius: '999px', background: '#7B2D36' }} />
                    </div>
                  </div>
                  <div style={{ padding: '7px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>{'IT & Systems'}</span>
                      <span style={{ fontWeight: '700' }}>28%</span>
                    </div>
                    <div
                      style={{
                        height: '7px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.065)',
                        marginTop: '6px',
                        overflow: 'hidden',
                      }}
                    >
                      <div style={{ width: '28%', height: '7px', borderRadius: '999px', background: '#7B2D36' }} />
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
                      gap: '10px',
                      alignItems: 'flex-start',
                      marginBottom: '8px',
                    }}
                  >
                    <div>
                      <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Tasks completed per person</h2>
                    </div>
                  </div>
                  <div style={{ padding: '7px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>{'Engineering & Design'}</span>
                      <span style={{ fontWeight: '700' }}>14%</span>
                    </div>
                    <div
                      style={{
                        height: '7px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.065)',
                        marginTop: '6px',
                        overflow: 'hidden',
                      }}
                    >
                      <div style={{ width: '14%', height: '7px', borderRadius: '999px', background: '#7B2D36' }} />
                    </div>
                  </div>
                  <div style={{ padding: '7px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>{'Manufacturing & Assembly'}</span>
                      <span style={{ fontWeight: '700' }}>21%</span>
                    </div>
                    <div
                      style={{
                        height: '7px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.065)',
                        marginTop: '6px',
                        overflow: 'hidden',
                      }}
                    >
                      <div style={{ width: '21%', height: '7px', borderRadius: '999px', background: '#7B2D36' }} />
                    </div>
                  </div>
                  <div style={{ padding: '7px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>{'Quality & Testing'}</span>
                      <span style={{ fontWeight: '700' }}>17%</span>
                    </div>
                    <div
                      style={{
                        height: '7px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.065)',
                        marginTop: '6px',
                        overflow: 'hidden',
                      }}
                    >
                      <div style={{ width: '17%', height: '7px', borderRadius: '999px', background: '#7B2D36' }} />
                    </div>
                  </div>
                  <div style={{ padding: '7px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>{'HR & Administration'}</span>
                      <span style={{ fontWeight: '700' }}>12%</span>
                    </div>
                    <div
                      style={{
                        height: '7px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.065)',
                        marginTop: '6px',
                        overflow: 'hidden',
                      }}
                    >
                      <div style={{ width: '12%', height: '7px', borderRadius: '999px', background: '#7B2D36' }} />
                    </div>
                  </div>
                  <div style={{ padding: '7px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>{'IT & Systems'}</span>
                      <span style={{ fontWeight: '700' }}>15%</span>
                    </div>
                    <div
                      style={{
                        height: '7px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.065)',
                        marginTop: '6px',
                        overflow: 'hidden',
                      }}
                    >
                      <div style={{ width: '15%', height: '7px', borderRadius: '999px', background: '#7B2D36' }} />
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
                      gap: '10px',
                      alignItems: 'flex-start',
                      marginBottom: '8px',
                    }}
                  >
                    <div>
                      <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Average daily work hours</h2>
                    </div>
                  </div>
                  <div style={{ padding: '7px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>{'Engineering & Design'}</span>
                      <span style={{ fontWeight: '700' }}>8%</span>
                    </div>
                    <div
                      style={{
                        height: '7px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.065)',
                        marginTop: '6px',
                        overflow: 'hidden',
                      }}
                    >
                      <div style={{ width: '8%', height: '7px', borderRadius: '999px', background: '#7B2D36' }} />
                    </div>
                  </div>
                  <div style={{ padding: '7px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>{'Manufacturing & Assembly'}</span>
                      <span style={{ fontWeight: '700' }}>9%</span>
                    </div>
                    <div
                      style={{
                        height: '7px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.065)',
                        marginTop: '6px',
                        overflow: 'hidden',
                      }}
                    >
                      <div style={{ width: '9%', height: '7px', borderRadius: '999px', background: '#7B2D36' }} />
                    </div>
                  </div>
                  <div style={{ padding: '7px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>{'Quality & Testing'}</span>
                      <span style={{ fontWeight: '700' }}>8%</span>
                    </div>
                    <div
                      style={{
                        height: '7px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.065)',
                        marginTop: '6px',
                        overflow: 'hidden',
                      }}
                    >
                      <div style={{ width: '8%', height: '7px', borderRadius: '999px', background: '#7B2D36' }} />
                    </div>
                  </div>
                  <div style={{ padding: '7px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>{'HR & Administration'}</span>
                      <span style={{ fontWeight: '700' }}>8%</span>
                    </div>
                    <div
                      style={{
                        height: '7px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.065)',
                        marginTop: '6px',
                        overflow: 'hidden',
                      }}
                    >
                      <div style={{ width: '8%', height: '7px', borderRadius: '999px', background: '#7B2D36' }} />
                    </div>
                  </div>
                  <div style={{ padding: '7px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>{'IT & Systems'}</span>
                      <span style={{ fontWeight: '700' }}>6%</span>
                    </div>
                    <div
                      style={{
                        height: '7px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.065)',
                        marginTop: '6px',
                        overflow: 'hidden',
                      }}
                    >
                      <div style={{ width: '6%', height: '7px', borderRadius: '999px', background: '#7B2D36' }} />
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
                      gap: '10px',
                      alignItems: 'flex-start',
                      marginBottom: '8px',
                    }}
                  >
                    <div>
                      <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Cab rides booked</h2>
                    </div>
                  </div>
                  <div style={{ padding: '7px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>Home → office</span>
                      <span style={{ fontWeight: '700' }}>1240%</span>
                    </div>
                    <div
                      style={{
                        height: '7px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.065)',
                        marginTop: '6px',
                        overflow: 'hidden',
                      }}
                    >
                      <div style={{ width: '1240%', height: '7px', borderRadius: '999px', background: '#7B2D36' }} />
                    </div>
                  </div>
                  <div style={{ padding: '7px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>Office → home</span>
                      <span style={{ fontWeight: '700' }}>1185%</span>
                    </div>
                    <div
                      style={{
                        height: '7px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.065)',
                        marginTop: '6px',
                        overflow: 'hidden',
                      }}
                    >
                      <div style={{ width: '1185%', height: '7px', borderRadius: '999px', background: '#7B2D36' }} />
                    </div>
                  </div>
                  <div style={{ padding: '7px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>Late-night shift</span>
                      <span style={{ fontWeight: '700' }}>212%</span>
                    </div>
                    <div
                      style={{
                        height: '7px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.065)',
                        marginTop: '6px',
                        overflow: 'hidden',
                      }}
                    >
                      <div style={{ width: '212%', height: '7px', borderRadius: '999px', background: '#7B2D36' }} />
                    </div>
                  </div>
                  <div style={{ padding: '7px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>Exceptions approved</span>
                      <span style={{ fontWeight: '700' }}>18%</span>
                    </div>
                    <div
                      style={{
                        height: '7px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.065)',
                        marginTop: '6px',
                        overflow: 'hidden',
                      }}
                    >
                      <div style={{ width: '18%', height: '7px', borderRadius: '999px', background: '#7B2D36' }} />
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
                      gap: '10px',
                      alignItems: 'flex-start',
                      marginBottom: '8px',
                    }}
                  >
                    <div>
                      <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Food coupons</h2>
                    </div>
                  </div>
                  <div style={{ padding: '7px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>Issued (₹ thousand)</span>
                      <span style={{ fontWeight: '700' }}>380%</span>
                    </div>
                    <div
                      style={{
                        height: '7px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.065)',
                        marginTop: '6px',
                        overflow: 'hidden',
                      }}
                    >
                      <div style={{ width: '380%', height: '7px', borderRadius: '999px', background: '#7B2D36' }} />
                    </div>
                  </div>
                  <div style={{ padding: '7px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>Redeemed (₹ thousand)</span>
                      <span style={{ fontWeight: '700' }}>327%</span>
                    </div>
                    <div
                      style={{
                        height: '7px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.065)',
                        marginTop: '6px',
                        overflow: 'hidden',
                      }}
                    >
                      <div style={{ width: '327%', height: '7px', borderRadius: '999px', background: '#7B2D36' }} />
                    </div>
                  </div>
                  <div style={{ padding: '7px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>Expired (₹ thousand)</span>
                      <span style={{ fontWeight: '700' }}>14%</span>
                    </div>
                    <div
                      style={{
                        height: '7px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.065)',
                        marginTop: '6px',
                        overflow: 'hidden',
                      }}
                    >
                      <div style={{ width: '14%', height: '7px', borderRadius: '999px', background: '#7B2D36' }} />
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
                      gap: '10px',
                      alignItems: 'flex-start',
                      marginBottom: '8px',
                    }}
                  >
                    <div>
                      <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Hiring funnel this quarter</h2>
                    </div>
                  </div>
                  <div style={{ padding: '7px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>Applied</span>
                      <span style={{ fontWeight: '700' }}>412%</span>
                    </div>
                    <div
                      style={{
                        height: '7px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.065)',
                        marginTop: '6px',
                        overflow: 'hidden',
                      }}
                    >
                      <div style={{ width: '412%', height: '7px', borderRadius: '999px', background: '#7B2D36' }} />
                    </div>
                  </div>
                  <div style={{ padding: '7px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>Test completed</span>
                      <span style={{ fontWeight: '700' }}>268%</span>
                    </div>
                    <div
                      style={{
                        height: '7px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.065)',
                        marginTop: '6px',
                        overflow: 'hidden',
                      }}
                    >
                      <div style={{ width: '268%', height: '7px', borderRadius: '999px', background: '#7B2D36' }} />
                    </div>
                  </div>
                  <div style={{ padding: '7px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>Under review</span>
                      <span style={{ fontWeight: '700' }}>96%</span>
                    </div>
                    <div
                      style={{
                        height: '7px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.065)',
                        marginTop: '6px',
                        overflow: 'hidden',
                      }}
                    >
                      <div style={{ width: '96%', height: '7px', borderRadius: '999px', background: '#7B2D36' }} />
                    </div>
                  </div>
                  <div style={{ padding: '7px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>Offer issued</span>
                      <span style={{ fontWeight: '700' }}>24%</span>
                    </div>
                    <div
                      style={{
                        height: '7px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.065)',
                        marginTop: '6px',
                        overflow: 'hidden',
                      }}
                    >
                      <div style={{ width: '24%', height: '7px', borderRadius: '999px', background: '#7B2D36' }} />
                    </div>
                  </div>
                  <div style={{ padding: '7px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span>Hired</span>
                      <span style={{ fontWeight: '700' }}>18%</span>
                    </div>
                    <div
                      style={{
                        height: '7px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.065)',
                        marginTop: '6px',
                        overflow: 'hidden',
                      }}
                    >
                      <div style={{ width: '18%', height: '7px', borderRadius: '999px', background: '#7B2D36' }} />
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
                    Ask a question about reports and get an answer in the portal chat. Most questions are answered the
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
