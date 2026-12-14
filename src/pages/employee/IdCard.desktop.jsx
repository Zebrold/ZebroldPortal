import { Component } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import { media } from '../../assets/media.js';
import { css } from '../../lib/css.js';
import { Rail, Sidebar, TopBar } from '../../components/shell/Employee.jsx';

export default class EmployeeIdCardDesktop extends Component {
  componentDidMount() {
    this.__qt = setInterval(() => {
      if (this.state && this.state.qAt && !this.state.qUsed) this.setState({ qNow: Date.now() });
    }, 1000);
    this.__last = Date.now();
    this.__timer = setInterval(() => {
      const away = Date.now() - this.__last > 300000;
      if (away !== !!(this.state && this.state.__away)) this.setState({ __away: away });
    }, 10000);
  }
  componentWillUnmount() {
    clearInterval(this.__timer);
    clearInterval(this.__qt);
  }

  constructor(p) {
    super(p);
    this.state = {
      reqs: [],
      lost: false,
      dl: false,
      fld: 'Profile photo',
      nv: '',
      kind: 'Lost',
      side: 'both',
      qSeed: 1,
      qAt: Date.now(),
      qNow: Date.now(),
      qPur: 'Gate entry',
      qUsed: false,
      qRes: '',
      qMsg: [],
      qLog: [
        { w: 'Gate entry \u00b7 verified', t: 'Today 06:52' },
        { w: 'Lab access \u00b7 verified', t: 'Mon 7 Dec 10:01' },
      ],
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

    const bars = (code) => {
      let h = 7;
      for (const c of code) h = (h * 33 + c.charCodeAt(0)) >>> 0;
      let x = 0,
        r = '';
      while (x < 296) {
        h = (h * 1103515245 + 12345) >>> 0;
        const w = 1 + ((h >>> 16) % 3);
        const g = 1 + ((h >>> 24) % 3);
        r += '<rect x="' + x + '" y="0" width="' + w + '" height="46"/>';
        x += w + g;
      }
      return (
        'data:image/svg+xml;utf8,' +
        encodeURIComponent(
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 46" preserveAspectRatio="none"><g fill="#111">' +
            r +
            '</g></svg>',
        )
      );
    };
    const add = (a) => this.setState({ reqs: [[a, 'Pending']].concat(s.reqs) });
    const qgrid = (seed) => {
      let h = 7;
      for (const ch of String(seed)) h = (h * 131 + ch.charCodeAt(0)) >>> 0;
      const N = 21,
        out = [];
      const finOn = (x, y) => {
        for (const [a, b] of [
          [0, 0],
          [14, 0],
          [0, 14],
        ]) {
          if (x >= a && x < a + 7 && y >= b && y < b + 7) {
            const i = x - a,
              j = y - b;
            return i === 0 || i === 6 || j === 0 || j === 6 || (i >= 2 && i <= 4 && j >= 2 && j <= 4);
          }
        }
        return null;
      };
      for (let y = 0; y < N; y++)
        for (let x = 0; x < N; x++) {
          h = (h * 1103515245 + 12345) >>> 0;
          const f = finOn(x, y);
          const on = f === null ? ((h >>> 16) & 3) < 2 : f;
          out.push({ c: 'background: ' + (on ? '#1F1A1B' : '#FFFFFF') });
        }
      return out;
    };
    const qLeft = Math.max(0, 60 - Math.floor(((s.qNow || Date.now()) - (s.qAt || Date.now())) / 1000));
    return {
      qGrid: qgrid(s.qSeed + (s.qPur || '')),
      qCode: 'ZBV-' + (((s.qSeed * 7919) % 900000) + 100000),
      qLeft: '00:' + String(qLeft).padStart(2, '0'),
      qTimerSt:
        'font-size: 24px; font-weight: 900; font-variant-numeric: tabular-nums; color: ' +
        (qLeft === 0 ? '#F38B99' : qLeft < 15 ? '#F2C14E' : '#FFFFFF'),
      qBar:
        'height: 100%; border-radius: 999px; width: ' +
        Math.round((qLeft / 60) * 100) +
        '%; background: ' +
        (qLeft < 15 ? '#F2C14E' : 'linear-gradient(90deg, #7B2D36, #C9475A)'),
      qDead: s.lost || qLeft === 0 || s.qUsed,
      qDeadT: s.lost ? 'Card blocked' : s.qUsed ? 'Code used ✓' : 'Code expired',
      qPurp: ['Gate entry', 'Lab access', 'Canteen', 'Visitor desk'].map((p) => ({
        label: p,
        pick: () => this.setState({ qPur: p, qSeed: s.qSeed + 1, qAt: Date.now(), qUsed: false, qRes: '' }),
        style:
          'height: 36px; padding: 0 14px; border-radius: 999px; cursor: pointer; font: 700 13px Lato, sans-serif; ' +
          (s.qPur === p
            ? 'background: #7B2D36; color: #FFFFFF; border: 1px solid #F2B8C1'
            : 'background: rgba(255,255,255,0.05); color: #E3D3D6; border: 1px solid rgba(255,255,255,0.14)'),
      })),
      qGen: () => this.setState({ qSeed: s.qSeed + 1, qAt: Date.now(), qNow: Date.now(), qUsed: false, qRes: '' }),
      qScan: () => {
        const t = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
        if (s.lost)
          return this.setState({
            qRes: 'bad',
            qMsg: [
              'Not verified · card blocked',
              'This card was reported lost or damaged. A new card has to be issued by HR before it can be verified.',
            ],
          });
        if (qLeft === 0 || s.qUsed)
          return this.setState({
            qRes: 'bad',
            qMsg: [
              'Not verified · code ' + (s.qUsed ? 'already used' : 'expired'),
              'Ask the employee to generate a fresh code and scan again.',
            ],
          });
        this.setState({
          qUsed: true,
          qRes: 'ok',
          qMsg: [
            'Verified ✓ · ' + s.qPur,
            'Ananya Iyer · ZB-00142 · Assembly technician, Manufacturing & Assembly · card active until 31 Mar 2029 · checked at ' +
              t,
          ],
          qLog: [{ w: s.qPur + ' · verified', t: 'Today ' + t }].concat(s.qLog),
        });
      },
      qResOn: !!s.qRes,
      qResT: s.qRes ? s.qMsg[0] : '',
      qResD: s.qRes ? s.qMsg[1] : '',
      qResSt:
        'padding: 14px 16px; border-radius: 14px; ' +
        (s.qRes === 'ok'
          ? 'background: rgba(43,172,118,0.16); color: #5FD49B'
          : 'background: rgba(201,71,90,0.18); color: #F38B99'),
      qLog: s.qLog,
      bar: bars('ZB-00142'),
      lost: s.lost,
      ok: !s.lost,
      cardSt: s.lost ? 'Blocked · replacement requested' : 'Active',
      cardSp: pill(s.lost ? 'Blocked' : 'Active'),
      download: () => this.setState({ dl: true }),
      dl: s.dl,
      print: () => add('Physical card print · collect at Chennai plant reception'),
      kinds: ['Lost', 'Damaged'].map((x) => ({
        label: x,
        pick: () => this.setState({ kind: x }),
        style: chip(s.kind === x),
      })),
      report: () => {
        this.setState({ lost: true });
        add(s.kind + ' card replacement · old card blocked');
      },
      unblock: () => this.setState({ lost: false }),
      flds: ['Profile photo', 'Blood group', 'Emergency contact', 'Name spelling'].map((x) => ({
        label: x,
        pick: () => this.setState({ fld: x }),
        style: chip(s.fld === x),
      })),
      isPhoto: s.fld === 'Profile photo',
      notPhoto: s.fld !== 'Profile photo',
      nv: s.nv,
      onNv: (e) => this.setState({ nv: val(e) }),
      onPhoto: (e) => {
        const f = e && e.target && e.target.files && e.target.files[0];
        this.setState({ nv: f ? f.name : 'photo.jpg' });
      },
      upd: () => {
        add(s.fld + ' update' + (s.nv ? ' · ' + s.nv : ''));
        this.setState({ nv: '' });
      },
      reqs: s.reqs.map((r) => ({ a: r[0], st: r[1], sp: pill(r[1]) })),
      hasReqs: s.reqs.length > 0,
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
          <Rail active="IdCard" v={v} />
          <Sidebar active="IdCard" v={v} />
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
                  <Icon name="person" size={17} />
                </span>
                <span style={{ fontSize: '22px', fontWeight: '900' }}>Digital ID Card</span>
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
                    Digital ID Card
                  </h1>
                  <div style={{ fontSize: '13px', color: '#B9A6AA', marginTop: '4px' }}>
                    Your employee ID card, front and back · download it, order a printed card, report loss or request
                    changes
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <Link
                    to="/employee/hr-records"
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
                    {'Personal & HR records'}
                  </Link>
                  <Link
                    to="/employee/lifestyle"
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
                    Lifestyle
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
                  <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>Your ID card</h2>
                  <span style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>Status</span>
                    <span style={css(v.cardSp)}>{v.cardSt}</span>
                  </span>
                </div>
                <link
                  href={'https://fonts.googleapis.com/css2?family=Lato:wght@300;400;700;900&display=swap'}
                  rel="stylesheet"
                />
                <div
                  style={{
                    display: 'flex',
                    gap: '24px',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    padding: '6px 0 4px',
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: '11.5px',
                        fontWeight: '700',
                        letterSpacing: '0.08em',
                        color: '#B9A6AA',
                        textTransform: 'uppercase',
                        marginBottom: '8px',
                      }}
                    >
                      Front
                    </div>
                    <div
                      style={{
                        position: 'relative',
                        width: '340px',
                        height: '540px',
                        borderRadius: '22px',
                        overflow: 'hidden',
                        background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                        boxShadow: '0 14px 34px rgba(60,10,20,0.22)',
                        flex: 'none',
                      }}
                    >
                      <svg
                        viewBox="0 0 340 540"
                        width="340"
                        height="540"
                        style={{ position: 'absolute', inset: '0' }}
                        aria-hidden="true"
                      >
                        <polygon points="0,0 340,0 340,180 0,230" fill="#722530" />
                        <polygon points="215,0 340,0 340,170" fill="#5A1C25" />
                        <polygon points="275,0 340,0 340,70" fill="#3E1016" />
                        <polygon points="0,80 0,230 165,196" fill="#8A3440" />
                        <polygon points="0,506 340,488 340,540 0,540" fill="#722530" />
                        <polygon points="190,540 340,488 340,540" fill="#3E1016" />
                      </svg>
                      <div
                        style={{
                          position: 'relative',
                          padding: '20px 20px 0',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        }}
                      >
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '10px',
                            background: '#FFFFFF',
                            borderRadius: '10px',
                            padding: '8px 14px',
                          }}
                        >
                          <img
                            src={media.zebroldLogo}
                            alt="Zebrold logo"
                            style={{ height: '22px', width: '36px', objectFit: 'contain' }}
                          />
                          <span
                            style={{
                              fontFamily: 'Lato, sans-serif',
                              fontWeight: '900',
                              letterSpacing: '0.18em',
                              color: '#F2B8C1',
                              fontSize: '13px',
                            }}
                          >
                            ZEBROLD IHL
                          </span>
                        </span>
                        <span
                          style={{ fontSize: '9.5px', fontWeight: '900', letterSpacing: '0.24em', color: '#FFFFFF' }}
                        >
                          EMPLOYEE ID
                        </span>
                      </div>
                      <div
                        style={{
                          position: 'relative',
                          padding: '14px 20px 0',
                          fontFamily: "'Playfair Display', Georgia, 'Times New Roman', serif",
                          fontStyle: 'italic',
                          fontWeight: '400',
                          fontSize: '17px',
                          color: '#D6D6D6',
                        }}
                      >
                        {'Manufacturing & Assembly'}
                      </div>
                      <div
                        style={{ position: 'relative', display: 'flex', justifyContent: 'center', marginTop: '18px' }}
                      >
                        <span
                          style={{
                            width: '118px',
                            height: '118px',
                            borderRadius: '50%',
                            background: 'rgba(255,255,255,0.065)',
                            padding: '5px',
                            boxSizing: 'border-box',
                            display: 'flex',
                          }}
                        >
                          <span
                            style={{
                              flex: '1',
                              borderRadius: '50%',
                              border: '2.5px solid #C9475A',
                              background: 'linear-gradient(160deg, #F4F4F5, #E8D3D7)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontFamily: "'Playfair Display', Georgia, 'Times New Roman', serif",
                              fontSize: '40px',
                              fontWeight: '700',
                              color: '#F2B8C1',
                            }}
                          >
                            <svg
                              width="22"
                              height="22"
                              viewBox="0 0 24 24"
                              fill="currentColor"
                              aria-label="Ananya Iyer"
                            >
                              <circle cx="12" cy="8.5" r="4.2" />
                              <path d="M3.5 22c0-4.8 3.8-7.8 8.5-7.8s8.5 3 8.5 7.8z" />
                            </svg>
                          </span>
                        </span>
                      </div>
                      <div style={{ position: 'relative', textAlign: 'center', marginTop: '14px' }}>
                        <div
                          style={{
                            fontFamily: "'Playfair Display', Georgia, 'Times New Roman', serif",
                            fontWeight: '700',
                            fontSize: '27px',
                            color: '#F5ECEE',
                            lineHeight: '1.15',
                          }}
                        >
                          Ananya Iyer
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '10px',
                            marginTop: '6px',
                          }}
                        >
                          <span style={{ width: '22px', height: '2px', background: '#7B2D36' }} />
                          <span
                            style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '0.22em', color: '#F2B8C1' }}
                          >
                            ASSEMBLY TECHNICIAN
                          </span>
                          <span style={{ width: '22px', height: '2px', background: '#7B2D36' }} />
                        </div>
                      </div>
                      <div
                        style={{
                          position: 'relative',
                          display: 'grid',
                          gridTemplateColumns: '1fr 1fr',
                          gap: '8px',
                          padding: '16px 20px 0',
                        }}
                      >
                        <div
                          style={{ background: 'rgba(255,255,255,0.065)', borderRadius: '10px', padding: '8px 11px' }}
                        >
                          <div
                            style={{ fontSize: '9px', fontWeight: '900', letterSpacing: '0.16em', color: '#B9A6AA' }}
                          >
                            ID NUMBER
                          </div>
                          <div style={{ fontSize: '13.5px', fontWeight: '900', color: '#F5ECEE', marginTop: '2px' }}>
                            ZB-00142
                          </div>
                        </div>
                        <div
                          style={{ background: 'rgba(255,255,255,0.065)', borderRadius: '10px', padding: '8px 11px' }}
                        >
                          <div
                            style={{ fontSize: '9px', fontWeight: '900', letterSpacing: '0.16em', color: '#B9A6AA' }}
                          >
                            BASE
                          </div>
                          <div style={{ fontSize: '13.5px', fontWeight: '900', color: '#F5ECEE', marginTop: '2px' }}>
                            Chennai, India
                          </div>
                        </div>
                        <div
                          style={{ background: 'rgba(255,255,255,0.065)', borderRadius: '10px', padding: '8px 11px' }}
                        >
                          <div
                            style={{ fontSize: '9px', fontWeight: '900', letterSpacing: '0.16em', color: '#B9A6AA' }}
                          >
                            ISSUED
                          </div>
                          <div style={{ fontSize: '13.5px', fontWeight: '900', color: '#F5ECEE', marginTop: '2px' }}>
                            02 Jun 2025
                          </div>
                        </div>
                        <div
                          style={{ background: 'rgba(255,255,255,0.065)', borderRadius: '10px', padding: '8px 11px' }}
                        >
                          <div
                            style={{ fontSize: '9px', fontWeight: '900', letterSpacing: '0.16em', color: '#B9A6AA' }}
                          >
                            VALID UNTIL
                          </div>
                          <div style={{ fontSize: '13.5px', fontWeight: '900', color: '#F5ECEE', marginTop: '2px' }}>
                            01 Jun 2028
                          </div>
                        </div>
                        <div
                          style={{ background: 'rgba(255,255,255,0.065)', borderRadius: '10px', padding: '8px 11px' }}
                        >
                          <div
                            style={{ fontSize: '9px', fontWeight: '900', letterSpacing: '0.16em', color: '#B9A6AA' }}
                          >
                            SHIFT
                          </div>
                          <div style={{ fontSize: '13.5px', fontWeight: '900', color: '#F5ECEE', marginTop: '2px' }}>
                            Morning · 06:00
                          </div>
                        </div>
                        <div
                          style={{ background: 'rgba(255,255,255,0.065)', borderRadius: '10px', padding: '8px 11px' }}
                        >
                          <div
                            style={{ fontSize: '9px', fontWeight: '900', letterSpacing: '0.16em', color: '#B9A6AA' }}
                          >
                            REPORTS TO
                          </div>
                          <div style={{ fontSize: '13.5px', fontWeight: '900', color: '#F5ECEE', marginTop: '2px' }}>
                            K. Raman
                          </div>
                        </div>
                      </div>
                      <div
                        style={{
                          position: 'absolute',
                          left: '20px',
                          right: '20px',
                          bottom: '14px',
                          display: 'flex',
                          justifyContent: 'space-between',
                          fontSize: '9.5px',
                          fontWeight: '900',
                          letterSpacing: '0.2em',
                          color: '#FFFFFF',
                        }}
                      >
                        <span>PLANT ACCESS</span>
                        <span>BLOOD GROUP O+</span>
                      </div>
                      {v.lost ? (
                        <div
                          style={{
                            position: 'absolute',
                            inset: '0',
                            background: 'rgba(255,255,255,0.72)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <span
                            style={{
                              transform: 'rotate(-18deg)',
                              border: '3px solid #F38B99',
                              color: '#F38B99',
                              fontWeight: '900',
                              letterSpacing: '0.2em',
                              fontSize: '22px',
                              padding: '8px 18px',
                              borderRadius: '8px',
                              background: 'rgba(255,255,255,0.065)',
                            }}
                          >
                            BLOCKED
                          </span>
                        </div>
                      ) : null}
                    </div>
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: '11.5px',
                        fontWeight: '700',
                        letterSpacing: '0.08em',
                        color: '#B9A6AA',
                        textTransform: 'uppercase',
                        marginBottom: '8px',
                      }}
                    >
                      Back
                    </div>
                    <div
                      style={{
                        position: 'relative',
                        width: '340px',
                        height: '540px',
                        borderRadius: '22px',
                        overflow: 'hidden',
                        background: '#722530',
                        boxShadow: '0 14px 34px rgba(60,10,20,0.22)',
                        flex: 'none',
                      }}
                    >
                      <svg
                        viewBox="0 0 340 540"
                        width="340"
                        height="540"
                        style={{ position: 'absolute', inset: '0' }}
                        aria-hidden="true"
                      >
                        <polygon points="0,0 160,0 0,160" fill="#5A1C25" />
                        <polygon points="340,90 340,300 210,300" fill="#8A3440" />
                        <polygon points="230,0 340,0 340,40" fill="#3E1016" />
                      </svg>
                      <div
                        style={{ position: 'relative', display: 'flex', justifyContent: 'center', paddingTop: '26px' }}
                      >
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '10px',
                            background: '#FFFFFF',
                            borderRadius: '14px',
                            padding: '16px 26px 14px',
                            flexDirection: 'column',
                          }}
                        >
                          <img
                            src={media.zebroldLogo}
                            alt="Zebrold logo"
                            style={{ height: '44px', width: '72px', objectFit: 'contain' }}
                          />
                          <span
                            style={{
                              fontFamily: 'Lato, sans-serif',
                              fontWeight: '900',
                              letterSpacing: '0.18em',
                              color: '#F2B8C1',
                              fontSize: '17px',
                            }}
                          >
                            ZEBROLD IHL
                          </span>
                        </span>
                      </div>
                      <div
                        style={{
                          position: 'relative',
                          padding: '22px 22px 0',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '10px',
                        }}
                      >
                        <div style={{ display: 'flex', gap: '10px' }}>
                          <span style={{ marginTop: '12px' }}>
                            <Icon name="pin" size={15} strokeWidth={1.8} style={{ flex: 'none', marginTop: '1px' }} />
                          </span>
                          <div>
                            <div
                              style={{ fontSize: '9px', fontWeight: '900', letterSpacing: '0.2em', color: '#D6D6D6' }}
                            >
                              INDIA
                            </div>
                            <div
                              style={{
                                fontSize: '11.5px',
                                fontWeight: '700',
                                lineHeight: '1.45',
                                color: '#FFFFFF',
                                marginTop: '2px',
                              }}
                            >
                              Plot No. 13, Survey P64/2, Software Unit Layout, Madhapur, Hyderabad, Telangana 500081
                            </div>
                          </div>
                        </div>
                        <div style={{ display: 'flex', gap: '10px' }}>
                          <span style={{ marginTop: '12px' }}>
                            <Icon name="pin" size={15} strokeWidth={1.8} style={{ flex: 'none', marginTop: '1px' }} />
                          </span>
                          <div>
                            <div
                              style={{ fontSize: '9px', fontWeight: '900', letterSpacing: '0.2em', color: '#D6D6D6' }}
                            >
                              GERMANY
                            </div>
                            <div
                              style={{
                                fontSize: '11.5px',
                                fontWeight: '700',
                                lineHeight: '1.45',
                                color: '#FFFFFF',
                                marginTop: '2px',
                              }}
                            >
                              Bockenheimer Landstraße 17–19, 60325 Frankfurt am Main
                            </div>
                          </div>
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            gap: '16px',
                            fontSize: '11.5px',
                            fontWeight: '700',
                            color: '#FFFFFF',
                          }}
                        >
                          <span style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                            <Icon name="mail" size={14} strokeWidth={1.8} style={{ flex: 'none', marginTop: '1px' }} />
                            info@zebrold.de
                          </span>
                          <span style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                            <Icon name="globe" size={14} strokeWidth={1.8} style={{ flex: 'none', marginTop: '1px' }} />
                            www.zebrold.de
                          </span>
                        </div>
                      </div>
                      <div
                        style={{
                          position: 'absolute',
                          left: '14px',
                          right: '14px',
                          bottom: '14px',
                          background: 'rgba(255,255,255,0.065)',
                          borderRadius: '16px',
                          padding: '14px 16px 12px',
                        }}
                      >
                        <div style={{ fontSize: '9px', fontWeight: '900', letterSpacing: '0.2em', color: '#F2B8C1' }}>
                          CARDHOLDER TERMS
                        </div>
                        <div style={{ fontSize: '10.5px', lineHeight: '1.5', color: '#E9DCDE', marginTop: '5px' }}>
                          This card is the property of ZEBROLD IHL and is non-transferable. Wear it at all company
                          premises and return it on request. Report loss at once in the Employees portal.
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            fontSize: '10.5px',
                            marginTop: '6px',
                          }}
                        >
                          <span style={{ color: '#B9A6AA' }}>
                            Emergency: <strong style={{ color: '#F5ECEE' }}>R. Iyer · +91 98xxx 44120</strong>
                          </span>
                        </div>
                        <div
                          style={{
                            fontFamily: "'Great Vibes', 'Brush Script MT', cursive",
                            fontSize: '27px',
                            color: '#F5ECEE',
                            marginTop: '4px',
                            lineHeight: '1',
                            borderBottom: '1px solid rgba(255,255,255,0.4)',
                            display: 'inline-block',
                            paddingRight: '30px',
                          }}
                        >
                          Lakshmi Venkataraman
                        </div>
                        <div
                          style={{
                            fontSize: '8.5px',
                            fontWeight: '900',
                            letterSpacing: '0.2em',
                            color: '#B9A6AA',
                            marginTop: '4px',
                          }}
                        >
                          AUTHORISED SIGNATORY · HR
                        </div>
                        <img
                          src={v.bar}
                          alt="Card barcode ZB-00142"
                          style={{ display: 'block', width: '100%', height: '38px', marginTop: '8px' }}
                        />
                        <div
                          style={{
                            textAlign: 'center',
                            fontSize: '10px',
                            fontWeight: '900',
                            letterSpacing: '0.3em',
                            color: '#E9DCDE',
                            marginTop: '3px',
                          }}
                        >
                          ZB-00142
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
              <section
                style={{
                  background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '20px',
                  padding: '22px 24px',
                  minWidth: '0',
                }}
              >
                <div style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '0.14em', color: '#F2B8C1' }}>
                  VERIFY YOUR CARD
                </div>
                <h2 style={{ fontSize: '19px', fontWeight: '900', margin: '6px 0 0', color: '#FFFFFF' }}>
                  Show a QR code to prove your card is genuine
                </h2>
                <p
                  style={{
                    fontSize: '14px',
                    lineHeight: '1.7',
                    color: '#D9C8CB',
                    margin: '8px 0 0',
                    maxWidth: '880px',
                  }}
                >
                  Security at the gate, a lab supervisor or the visitor desk can scan this code to confirm that your
                  card is real and active. Each code works once and only for 60 seconds, so a screenshot cannot be
                  reused. The code carries no personal details, just a one-time token the portal checks against your
                  record.
                </p>
                <div
                  style={{
                    display: 'flex',
                    gap: '28px',
                    flexWrap: 'wrap',
                    alignItems: 'flex-start',
                    marginTop: '18px',
                  }}
                >
                  <div
                    style={{
                      flex: 'none',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '10px',
                    }}
                  >
                    <div
                      style={{
                        position: 'relative',
                        width: '212px',
                        padding: '14px',
                        background: '#FFFFFF',
                        borderRadius: '16px',
                        boxShadow: '0 8px 24px rgba(0,0,0,0.35)',
                      }}
                    >
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(21, 1fr)',
                          width: '184px',
                          height: '184px',
                        }}
                      >
                        {v.qGrid.map((q, ix) => (
                          <span key={ix} style={css(q.c)} />
                        ))}
                      </div>
                      <div
                        style={{
                          textAlign: 'center',
                          font: '900 11px Lato, sans-serif',
                          letterSpacing: '0.12em',
                          color: '#7B2D36',
                          marginTop: '8px',
                        }}
                      >
                        ZEBROLD IHL · ID VERIFY
                      </div>
                      {v.qDead ? (
                        <div
                          style={{
                            position: 'absolute',
                            inset: '0',
                            borderRadius: '16px',
                            background: 'rgba(255,255,255,0.93)',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '6px',
                            textAlign: 'center',
                            padding: '16px',
                          }}
                        >
                          <span style={{ font: '900 15px Lato, sans-serif', color: '#7B2D36' }}>{v.qDeadT}</span>
                          <span style={{ font: '600 12px Lato, sans-serif', color: '#4A3A3E' }}>
                            Generate a new code to verify again
                          </span>
                        </div>
                      ) : null}
                    </div>
                    <div style={{ font: '800 13px Lato, sans-serif', letterSpacing: '0.1em', color: '#F5ECEE' }}>
                      {v.qCode}
                    </div>
                  </div>
                  <div style={{ flex: '1', minWidth: '260px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <div>
                      <div
                        style={{
                          fontSize: '12px',
                          fontWeight: '800',
                          color: '#B9A6AA',
                          letterSpacing: '0.04em',
                          marginBottom: '8px',
                        }}
                      >
                        What is it for?
                      </div>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        {v.qPurp.map((x, ix) => (
                          <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                            {x.label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
                      <div>
                        <div style={{ fontSize: '11px', fontWeight: '800', color: '#B9A6AA', letterSpacing: '0.08em' }}>
                          CODE VALID FOR
                        </div>
                        <div style={css(v.qTimerSt)}>{v.qLeft}</div>
                      </div>
                      <div
                        style={{
                          flex: '1',
                          minWidth: '140px',
                          height: '6px',
                          borderRadius: '999px',
                          background: 'rgba(255,255,255,0.08)',
                          overflow: 'hidden',
                        }}
                      >
                        <div style={css(v.qBar)} />
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        onClick={v.qGen}
                        style={{
                          height: '40px',
                          padding: '0 18px',
                          border: 'none',
                          background: '#7B2D36',
                          color: '#FFFFFF',
                          borderRadius: '999px',
                          font: '800 13.5px Lato, sans-serif',
                          cursor: 'pointer',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        Generate new code
                      </button>
                      <button
                        type="button"
                        onClick={v.qScan}
                        style={{
                          height: '40px',
                          padding: '0 16px',
                          border: '1px solid rgba(255,255,255,0.18)',
                          background: 'rgba(255,255,255,0.06)',
                          color: '#F5ECEE',
                          borderRadius: '999px',
                          font: '700 13px Lato, sans-serif',
                          cursor: 'pointer',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        Simulate a scan
                      </button>
                    </div>
                    {v.qResOn ? (
                      <div style={css(v.qResSt)}>
                        <div style={{ fontSize: '15px', fontWeight: '900' }}>{v.qResT}</div>
                        <div style={{ fontSize: '13px', marginTop: '4px', lineHeight: '1.55' }}>{v.qResD}</div>
                      </div>
                    ) : null}
                    <div>
                      <div
                        style={{
                          fontSize: '11px',
                          fontWeight: '900',
                          letterSpacing: '0.1em',
                          color: '#B9A6AA',
                          marginBottom: '4px',
                        }}
                      >
                        RECENT VERIFICATIONS
                      </div>
                      {v.qLog.map((l, ix) => (
                        <div
                          key={ix}
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            gap: '10px',
                            padding: '9px 0',
                            borderBottom: '1px solid rgba(255,255,255,0.08)',
                            fontSize: '13px',
                          }}
                        >
                          <span style={{ fontWeight: '700' }}>{l.w}</span>
                          <span style={{ color: '#B9A6AA' }}>{l.t}</span>
                        </div>
                      ))}
                    </div>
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
                  <h2 style={{ fontSize: '15px', fontWeight: '700', margin: '0' }}>ID card actions</h2>
                </div>
                <div
                  style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <strong style={{ fontSize: '13.5px' }}>Get your card</strong>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        onClick={v.download}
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
                        Download digital ID
                      </button>
                      <button
                        type="button"
                        onClick={v.print}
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
                        Request physical card
                      </button>
                    </div>
                    {v.dl ? (
                      <span style={{ fontSize: '12.5px', color: '#B9A6AA' }}>
                        ZB-00142_ID_front_back.pdf downloaded.
                      </span>
                    ) : null}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <strong style={{ fontSize: '13.5px' }}>Report lost or damaged card</strong>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {v.kinds.map((x, ix) => (
                        <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                          {x.label}
                        </button>
                      ))}
                    </div>
                    {v.ok ? (
                      <button
                        type="button"
                        onClick={v.report}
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
                        Report and block card
                      </button>
                    ) : null}
                    {v.lost ? (
                      <>
                        <div
                          style={{
                            padding: '10px 12px',
                            borderRadius: '8px',
                            background: 'rgba(242,193,78,0.14)',
                            color: '#F2C14E',
                            fontSize: '13px',
                            fontWeight: '700',
                          }}
                        >
                          Card blocked. A replacement request has gone to HR.
                        </div>
                        <button
                          type="button"
                          onClick={v.unblock}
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
                          Undo (demo)
                        </button>
                      </>
                    ) : null}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <strong style={{ fontSize: '13.5px' }}>Request a photo or detail update</strong>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {v.flds.map((x, ix) => (
                        <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                          {x.label}
                        </button>
                      ))}
                    </div>
                    {v.isPhoto ? (
                      <label
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '6px',
                          fontSize: '13px',
                          fontWeight: '700',
                        }}
                      >
                        New photo
                        <input type="file" onChange={v.onPhoto} style={{ font: '13px Lato, sans-serif' }} />
                      </label>
                    ) : null}
                    {v.notPhoto ? (
                      <label
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '6px',
                          fontSize: '13px',
                          fontWeight: '700',
                        }}
                      >
                        New value
                        <input
                          value={v.nv ?? ''}
                          onInput={v.onNv}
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
                    ) : null}
                    <button
                      type="button"
                      onClick={v.upd}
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
                      Send update request
                    </button>
                  </div>
                </div>
                {v.hasReqs ? (
                  <>
                    <div
                      style={{
                        fontSize: '12px',
                        fontWeight: '700',
                        color: '#B9A6AA',
                        letterSpacing: '0.06em',
                        marginTop: '14px',
                      }}
                    >
                      YOUR REQUESTS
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
                        <span style={{ fontSize: '13px' }}>{r.a}</span>
                        <span style={css(r.sp)}>{r.st}</span>
                      </div>
                    ))}
                  </>
                ) : null}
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
                      Dashboard
                    </Link>
                    <Link
                      to="/employee/attendance"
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
                        <Icon name="clock" size={14} />
                      </span>
                      {'Attendance & Leave'}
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
                    Ask a question about digital id card and get an answer in the portal chat. Most questions are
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
