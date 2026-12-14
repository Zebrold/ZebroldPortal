import { Component } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import { css } from '../../lib/css.js';
import { Rail, Sidebar, TopBar } from '../../components/shell/Employee.jsx';

export default class EmployeeProfileDesktop extends Component {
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
      tab: 'work',
      v: {
        work: [
          'ZB-00142',
          'Assembly technician',
          'Manufacturing & Assembly',
          'K. Raman',
          'T2',
          '12 Jun 2023',
          'Hyderabad plant · Bay 3',
          'Morning · 06:00–15:30',
          'Full-time · permanent',
          'Bogie fit-up for M100A car 2',
          'Bay 3 · Station B-07',
          '4127',
        ],
        personal: [
          'Ananya Iyer',
          'Ananya',
          '1998-03-21',
          'Female',
          'O+',
          'Single',
          'Indian',
          'Tamil, English, Hindi, Telugu',
          'Badminton, Carnatic music',
        ],
        contacts: [
          'ananya.iyer@zebrold.in',
          '+91 98490 31122',
          '+91 90000 41257',
          'ananya.iyer98@gmail.com',
          'Flat 204, Lakshmi Towers, Miyapur, Hyderabad 500049',
          '12 Gandhi Street, Madurai 625001',
          'linkedin.com/in/ananya-iyer',
          'Miyapur Metro, gate 2',
          '16:00–20:00',
        ],
        emergency: [
          'R. Iyer',
          'Father',
          '+91 94430 12345',
          'Lakshmi Iyer',
          'Mother',
          '+91 94430 67890',
          'None',
          'Dr. S. Rao · +91 40 2345 6789',
          'Partner Multispeciality, Madhapur',
        ],
        edu: [
          'Diploma in Mechanical Engineering',
          'Government Polytechnic, Madurai',
          '2018',
          '5 years 6 months',
          '2 years · TVS Motor (assembly line)',
          'AMIE (part-time)',
        ],
      },
      L: {
        work: [
          ['M100A car 2 · bogie fit-up', 'Fit-up and torque checks', 'Nov 2026 – now', 'Lead: K. Raman'],
          ['Line 3 5S audit', 'Area owner · Bay 3', 'Monthly', 'Safety team'],
        ],
        edu: [
          ['Workplace Safety Induction', 'Zebrold IHL Safety Academy', '2023', 'Verified'],
          ['Torque tools level 2', 'Atlas Copco training', '2024', 'Verified'],
        ],
      },
      add: {},
      nw: {},
      sk: ['Bogie assembly', 'Torque tools', 'Drawing reading', '5S', 'Crane signalling'],
      skq: '',
      about:
        "I fit bogies and car bodies on the M100A line in Bay 3. I've worked in rail and automotive assembly for over five years and I'm the 5S owner for my area. Happy to help new joiners with torque tools and line safety.",
      saved: '',
      photo: '',
      vis: 'Everyone at Zebrold',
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

    const T = [
      [
        'work',
        'About my work',
        'Your official job record is kept by HR. Below it, add what you are working on now and the responsibilities and projects you own.',
        [
          ['Employee ID', true, 'text'],
          ['Designation', true, 'text'],
          ['Department', true, 'text'],
          ['Reporting manager', true, 'text'],
          ['Grade / band', true, 'text'],
          ['Date of joining', true, 'text'],
          ['Work location', true, 'text'],
          ['Shift', true, 'text'],
          ['Employment type', true, 'text'],
          ['Current focus', false, 'text'],
          ['Desk / bay', false, 'text'],
          ['Work phone extension', false, 'text'],
        ],
      ],
      [
        'personal',
        'Personal details',
        'Your personal information, kept private to you and HR. Check it matches your ID documents.',
        [
          ['Full name', false, 'text'],
          ['Preferred name', false, 'text'],
          ['Date of birth', false, 'date'],
          ['Gender', false, 'text'],
          ['Blood group', false, 'text'],
          ['Marital status', false, 'text'],
          ['Nationality', false, 'text'],
          ['Languages', false, 'text'],
          ['Hobbies', false, 'text'],
        ],
      ],
      [
        'contacts',
        'Contact information',
        'How the company and your team can reach you. Your official email is created by IT and cannot be changed here.',
        [
          ['Official email', true, 'text'],
          ['Work mobile', false, 'text'],
          ['Personal mobile', false, 'text'],
          ['Personal email', false, 'text'],
          ['Present address', false, 'text'],
          ['Permanent address', false, 'text'],
          ['LinkedIn', false, 'text'],
          ['Preferred contact time', false, 'text'],
        ],
      ],
      [
        'emergency',
        'Emergency contacts',
        'People we call if something happens to you at work. Add at least two.',
        [
          ['Primary contact', false, 'text'],
          ['Relationship', false, 'text'],
          ['Phone', false, 'text'],
          ['Secondary contact', false, 'text'],
          ['Relationship', false, 'text'],
          ['Phone', false, 'text'],
          ['Allergies / medical notes', false, 'text'],
          ['Family doctor', false, 'text'],
          ['Preferred hospital', false, 'text'],
        ],
      ],
      [
        'edu',
        'Education & experience',
        'Your qualifications and work before Zebrold IHL. HR verified these at joining; add new courses or certificates you complete.',
        [
          ['Highest qualification', true, 'text'],
          ['Institute', true, 'text'],
          ['Year', true, 'text'],
          ['Total experience', true, 'text'],
          ['Experience before Zebrold', true, 'text'],
          ['Currently studying', false, 'text'],
        ],
      ],
    ];
    const LS = {
      work: ['Responsibilities & projects', [], ['Project or responsibility', 'Your role', 'Period', 'With']],
      edu: ['Courses & certificates', [], ['Course or certificate', 'Provider', 'Year', 'Status']],
    };
    const cur = T.find((t) => t[0] === s.tab);
    const filled = T.reduce((a, t) => a + s.v[t[0]].filter((x) => String(x || '').trim()).length, 0),
      total = T.reduce((a, t) => a + t[3].length, 0);
    const pct = Math.round(((filled / total) * 0.8 + (s.about.trim() ? 0.1 : 0) + (s.sk.length >= 3 ? 0.1 : 0)) * 100);
    const setV = (i) => (e) =>
      this.setState({
        v: Object.assign({}, s.v, { [s.tab]: s.v[s.tab].map((x, j) => (j === i ? val(e) : x)) }),
        saved: '',
      });
    const lk = LS[s.tab];
    return {
      tabs: T.map((t) => ({
        label: t[1],
        pick: () => this.setState({ tab: t[0], saved: '' }),
        style:
          'height: 44px; padding: 0 16px; border: none; background: transparent; cursor: pointer; font: 800 13.5px Lato, sans-serif; white-space: nowrap; ' +
          (s.tab === t[0] ? 'color: #F2B8C1; box-shadow: inset 0 -3px 0 #7B2D36' : 'color: #B9A6AA'),
      })),
      tTitle: cur[1],
      tIntro: cur[2],
      lockF: cur[3]
        .map((f, i) => [f, i])
        .filter(([f]) => f[1])
        .map(([f, i]) => ({ l: f[0], v: s.v[s.tab][i] || '—' })),
      hasLock: cur[3].some((f) => f[1]),
      editF: cur[3]
        .map((f, i) => [f, i])
        .filter(([f]) => !f[1])
        .map(([f, i]) => ({ l: f[0], v: s.v[s.tab][i], on: setV(i), ty: f[2] })),
      hasEdit: cur[3].some((f) => !f[1]),
      pct: pct + '%',
      pctBar: 'height: 6px; border-radius: 999px; background: rgba(255,255,255,0.065); width: ' + pct + '%',
      pctNote: pct >= 90 ? 'Your profile is complete' : 'Complete your profile so ' + 'colleagues' + ' can reach you',
      save: () => this.setState({ saved: 'Saved · ' + cur[1] + ' updated just now' }),
      saved: s.saved,
      savedOn: !!s.saved,
      about: s.about,
      onAbout: (e) => this.setState({ about: val(e), saved: '' }),
      aboutN: s.about.length + ' / 600',
      skills: s.sk.map((k, i) => ({ k, rm: () => this.setState({ sk: s.sk.filter((x, j) => j !== i) }) })),
      skq: s.skq,
      onSkq: (e) => this.setState({ skq: val(e) }),
      addSk: () => s.skq.trim() && this.setState({ sk: s.sk.concat([s.skq.trim()]), skq: '' }),
      photo: s.photo ? 'Photo uploaded · ' + s.photo : 'JPG or PNG · square, at least 400 px',
      onPhoto: (e) => {
        const f = e && e.target && e.target.files && e.target.files[0];
        this.setState({ photo: f ? f.name : 'photo.jpg' });
      },
      vis: ['Everyone at Zebrold', 'My department', 'Only HR'].map((x) => ({
        label: x,
        pick: () => this.setState({ vis: x }),
        style: chip(s.vis === x),
      })),
      hasList: !!lk,
      lTitle: lk ? lk[0] : '',
      lHead: lk ? lk[1].map((c) => ({ c })) : [],
      lRows: lk
        ? s.L[s.tab].map((r, i) => ({
            cells: r.map((c, j) => ({ c, st: j === 0 ? 'font-weight: 900; color: #F5ECEE' : 'color: #D9C8CB' })),
            rm: () => this.setState({ L: Object.assign({}, s.L, { [s.tab]: s.L[s.tab].filter((x, j) => j !== i) }) }),
          }))
        : [],
      lCount: lk ? s.L[s.tab].length + ' added' : '',
      addOpen: !!s.add[s.tab],
      addClosed: !s.add[s.tab],
      openAdd: () => this.setState({ add: Object.assign({}, s.add, { [s.tab]: true }) }),
      addF: lk
        ? lk[2].map((f, i) => ({
            l: f,
            v: (s.nw[s.tab] || [])[i] || '',
            on: (e) => {
              const a = (s.nw[s.tab] || lk[2].map(() => '')).slice();
              a[i] = val(e);
              this.setState({ nw: Object.assign({}, s.nw, { [s.tab]: a }) });
            },
          }))
        : [],
      doAdd: () => {
        const a = s.nw[s.tab] || [];
        if (!a[0]) return;
        this.setState({
          L: Object.assign({}, s.L, { [s.tab]: s.L[s.tab].concat([lk[2].map((f, i) => a[i] || '—')]) }),
          nw: Object.assign({}, s.nw, { [s.tab]: [] }),
          add: Object.assign({}, s.add, { [s.tab]: false }),
        });
      },
      cancelAdd: () => this.setState({ add: Object.assign({}, s.add, { [s.tab]: false }) }),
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
          <Rail active="Profile" v={v} />
          <Sidebar active="Profile" v={v} />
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
                <span style={{ fontSize: '22px', fontWeight: '900' }}>My Profile</span>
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
                    My Profile
                  </h1>
                  <div style={{ fontSize: '13px', color: '#B9A6AA', marginTop: '4px' }}>
                    Your work at Zebrold IHL, personal details, contacts, emergency contacts and skills · keep it up to
                    date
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
                    to="/employee/people"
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
                    {'People & status'}
                  </Link>
                </div>
              </div>
              <section
                style={{
                  background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '16px',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    background:
                      'linear-gradient(120deg, rgba(94,30,39,0.85), rgba(123,45,54,0.62) 60%, rgba(164,74,85,0.45))',
                    color: '#FFFFFF',
                    padding: '28px 28px 24px',
                    display: 'flex',
                    gap: '24px',
                    alignItems: 'flex-end',
                    flexWrap: 'wrap',
                  }}
                >
                  <div
                    style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', flex: 'none' }}
                  >
                    <span
                      style={{
                        width: '104px',
                        height: '104px',
                        borderRadius: '50%',
                        background: 'rgba(255,255,255,0.065)',
                        boxShadow: '0 0 0 4px rgba(255,255,255,0.3)',
                        display: 'flex',
                        alignItems: 'flex-end',
                        justifyContent: 'center',
                        overflow: 'hidden',
                      }}
                    >
                      <svg width="78" height="78" viewBox="0 0 24 24" fill="#D9BEC4" aria-hidden="true">
                        <circle cx="12" cy="8.5" r="4.5" />
                        <path d="M2.5 24c0-5.6 4.3-9 9.5-9s9.5 3.4 9.5 9z" />
                      </svg>
                    </span>
                    <label
                      style={{
                        fontSize: '12px',
                        fontWeight: '900',
                        color: '#FFFFFF',
                        textDecoration: 'underline',
                        cursor: 'pointer',
                        position: 'relative',
                      }}
                    >
                      Change photo
                      <input
                        type="file"
                        accept="image/*"
                        onChange={v.onPhoto}
                        style={{ position: 'absolute', inset: '0', opacity: '0', cursor: 'pointer' }}
                        aria-label="Upload photo"
                      />
                    </label>
                  </div>
                  <div style={{ flex: '1', minWidth: '260px' }}>
                    <div style={{ fontSize: '12px', fontWeight: '900', letterSpacing: '0.14em', opacity: '0.85' }}>
                      EMPLOYEE PROFILE · ZB-00142
                    </div>
                    <div style={{ fontSize: '30px', fontWeight: '900', margin: '2px 0 4px' }}>Ananya Iyer</div>
                    <div style={{ fontSize: '15px', opacity: '0.92' }}>
                      {'Assembly technician · Manufacturing & Assembly'}
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', rowGap: '10px', marginTop: '16px' }}>
                      <div style={{ padding: '0 18px', paddingLeft: '0' }}>
                        <div style={{ fontSize: '10.5px', fontWeight: '900', letterSpacing: '0.12em', opacity: '0.7' }}>
                          LOCATION
                        </div>
                        <div style={{ fontSize: '14px', fontWeight: '900', marginTop: '2px' }}>Hyderabad plant</div>
                      </div>
                      <div style={{ padding: '0 18px', borderLeft: '1px solid rgba(255,255,255,0.3)' }}>
                        <div style={{ fontSize: '10.5px', fontWeight: '900', letterSpacing: '0.12em', opacity: '0.7' }}>
                          REPORTS TO
                        </div>
                        <div style={{ fontSize: '14px', fontWeight: '900', marginTop: '2px' }}>K. Raman</div>
                      </div>
                      <div style={{ padding: '0 18px', borderLeft: '1px solid rgba(255,255,255,0.3)' }}>
                        <div style={{ fontSize: '10.5px', fontWeight: '900', letterSpacing: '0.12em', opacity: '0.7' }}>
                          JOINED
                        </div>
                        <div style={{ fontSize: '14px', fontWeight: '900', marginTop: '2px' }}>12 Jun 2023</div>
                      </div>
                      <div style={{ padding: '0 18px', borderLeft: '1px solid rgba(255,255,255,0.3)' }}>
                        <div style={{ fontSize: '10.5px', fontWeight: '900', letterSpacing: '0.12em', opacity: '0.7' }}>
                          STATUS
                        </div>
                        <div style={{ fontSize: '14px', fontWeight: '900', marginTop: '2px' }}>Active</div>
                      </div>
                    </div>
                  </div>
                  <div style={{ minWidth: '250px' }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '13px',
                        fontWeight: '900',
                        marginBottom: '8px',
                      }}
                    >
                      <span>Profile strength</span>
                      <span>{v.pct}</span>
                    </div>
                    <div style={{ height: '6px', borderRadius: '999px', background: 'rgba(255,255,255,0.25)' }}>
                      <div style={css(v.pctBar)} />
                    </div>
                    <div style={{ fontSize: '12px', opacity: '0.85', marginTop: '8px' }}>{v.pctNote}</div>
                  </div>
                </div>
                <div
                  style={{
                    display: 'flex',
                    gap: '4px',
                    padding: '0 20px',
                    borderBottom: '1px solid #F1E7E9',
                    overflowX: 'auto',
                  }}
                >
                  {v.tabs.map((t, ix) => (
                    <button key={ix} type="button" onClick={t.pick} style={css(t.style)}>
                      {t.label}
                    </button>
                  ))}
                </div>
                <div style={{ padding: '24px 28px' }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: '12px',
                      flexWrap: 'wrap',
                      marginBottom: '16px',
                    }}
                  >
                    <div style={{ maxWidth: '760px' }}>
                      <div style={{ fontSize: '19px', fontWeight: '900' }}>{v.tTitle}</div>
                      <p
                        style={{
                          margin: '0',
                          lineHeight: '1.75',
                          color: '#B9A6AA',
                          fontSize: '13.5px',
                          marginTop: '4px',
                        }}
                      >
                        {v.tIntro}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={v.save}
                      style={{
                        height: '40px',
                        padding: '0 18px',
                        border: 'none',
                        borderRadius: '10px',
                        background: '#7B2D36',
                        color: '#FFFFFF',
                        font: '800 13px Lato, sans-serif',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        textDecoration: 'none',
                      }}
                    >
                      Save changes
                    </button>
                  </div>
                  {v.savedOn ? (
                    <div
                      style={{
                        marginBottom: '14px',
                        padding: '10px 14px',
                        borderRadius: '10px',
                        background: 'rgba(255,255,255,0.065)',
                        borderLeft: '4px solid #C9475A',
                        color: '#F2B8C1',
                        fontWeight: '900',
                        fontSize: '13px',
                      }}
                    >
                      ✓ {v.saved}
                    </div>
                  ) : null}{' '}
                  {v.hasLock ? (
                    <div
                      style={{
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '18px',
                        boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
                        background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                        padding: '16px 20px',
                        marginBottom: '20px',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginBottom: '4px',
                        }}
                      >
                        <span
                          style={{
                            fontSize: '11.5px',
                            fontWeight: '900',
                            letterSpacing: '0.12em',
                            color: '#F2B8C1',
                            textTransform: 'uppercase',
                          }}
                        >
                          Official record
                        </span>
                        <span style={{ fontSize: '12px', color: '#B3A0A4' }}>
                          Managed by HR · contact them to request a change
                        </span>
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0 28px' }}>
                        {v.lockF.map((f, ix) => (
                          <div key={ix} style={{ padding: '10px 0', borderBottom: '1px solid #F1E7E9' }}>
                            <div style={{ fontSize: '12px', color: '#B3A0A4', fontWeight: '700' }}>{f.l}</div>
                            <div style={{ fontSize: '14.5px', fontWeight: '900', color: '#F5ECEE', marginTop: '3px' }}>
                              {f.v}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : null}{' '}
                  {v.hasEdit ? (
                    <div
                      style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '18px 28px' }}
                    >
                      {v.editF.map((f, ix) => (
                        <label
                          key={ix}
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '4px',
                            fontSize: '12px',
                            fontWeight: '700',
                            color: '#B3A0A4',
                          }}
                        >
                          <span>{f.l}</span>
                          <input
                            type={f.ty}
                            value={f.v ?? ''}
                            onInput={f.on}
                            style={{
                              height: '38px',
                              border: 'none',
                              borderBottom: '1.5px solid #D9C9CC',
                              borderRadius: '0',
                              padding: '0 2px',
                              font: '700 14.5px Lato, sans-serif',
                              color: '#F5ECEE',
                              background: 'transparent',
                              outline: 'none',
                              width: '100%',
                              boxSizing: 'border-box',
                            }}
                          />
                        </label>
                      ))}
                    </div>
                  ) : null}{' '}
                  {v.hasList ? (
                    <div style={{ marginTop: '24px', borderTop: '1px solid #F1E7E9', paddingTop: '20px' }}>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '10px',
                          marginBottom: '12px',
                        }}
                      >
                        <div>
                          <div style={{ fontSize: '16px', fontWeight: '900' }}>{v.lTitle}</div>
                          <div style={{ fontSize: '12.5px', color: '#B9A6AA' }}>{v.lCount}</div>
                        </div>
                        {v.addClosed ? (
                          <button
                            type="button"
                            onClick={v.openAdd}
                            style={{
                              height: '40px',
                              padding: '0 16px',
                              border: '1.5px solid #C9475A',
                              borderRadius: '10px',
                              background: 'rgba(255,255,255,0.065)',
                              color: '#F2B8C1',
                              font: '800 13px Lato, sans-serif',
                              cursor: 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '8px',
                              textDecoration: 'none',
                            }}
                          >
                            + Add
                          </button>
                        ) : null}
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {v.lRows.map((r, ix) => (
                          <div
                            key={ix}
                            style={{
                              display: 'flex',
                              gap: '14px',
                              alignItems: 'flex-start',
                              padding: '14px 16px',
                              background: 'rgba(255,255,255,0.065)',
                              border: '1px solid rgba(255,255,255,0.12)',
                              borderRadius: '8px',
                              boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
                            }}
                          >
                            <div
                              style={{
                                flex: '1',
                                display: 'flex',
                                flexWrap: 'wrap',
                                gap: '4px 18px',
                                fontSize: '13.5px',
                              }}
                            >
                              {r.cells.map((c, jx) => (
                                <span key={jx} style={css(c.st)}>
                                  {c.c}
                                </span>
                              ))}
                            </div>
                            <button
                              type="button"
                              onClick={r.rm}
                              aria-label="Remove"
                              style={{
                                border: 'none',
                                background: 'transparent',
                                color: '#B3A0A4',
                                cursor: 'pointer',
                                font: '700 12px Lato, sans-serif',
                                textDecoration: 'underline',
                              }}
                            >
                              Remove
                            </button>
                          </div>
                        ))}
                      </div>
                      {v.addOpen ? (
                        <div
                          style={{
                            marginTop: '12px',
                            padding: '16px',
                            borderRadius: '12px',
                            background: 'rgba(255,255,255,0.065)',
                            border: '1px dashed rgba(255,255,255,0.12)',
                          }}
                        >
                          <div
                            style={{
                              display: 'grid',
                              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                              gap: '12px',
                            }}
                          >
                            {v.addF.map((a, ix) => (
                              <label
                                key={ix}
                                style={{
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '6px',
                                  fontSize: '12.5px',
                                  fontWeight: '900',
                                  color: '#D9C8CB',
                                }}
                              >
                                <span>{a.l}</span>
                                <input
                                  value={a.v ?? ''}
                                  onInput={a.on}
                                  style={{
                                    height: '42px',
                                    border: '1px solid rgba(255,255,255,0.12)',
                                    borderRadius: '10px',
                                    padding: '0 12px',
                                    font: '14px Lato, sans-serif',
                                    width: '100%',
                                    boxSizing: 'border-box',
                                    background: 'rgba(255,255,255,0.065)',
                                    color: '#F5ECEE',
                                  }}
                                />
                              </label>
                            ))}
                          </div>
                          <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                            <button
                              type="button"
                              onClick={v.doAdd}
                              style={{
                                height: '40px',
                                padding: '0 18px',
                                border: 'none',
                                borderRadius: '10px',
                                background: '#7B2D36',
                                color: '#FFFFFF',
                                font: '800 13px Lato, sans-serif',
                                cursor: 'pointer',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '8px',
                                textDecoration: 'none',
                              }}
                            >
                              Add
                            </button>
                            <button
                              type="button"
                              onClick={v.cancelAdd}
                              style={{
                                height: '40px',
                                padding: '0 16px',
                                border: '1.5px solid #C9475A',
                                borderRadius: '10px',
                                background: 'rgba(255,255,255,0.065)',
                                color: '#F2B8C1',
                                font: '800 13px Lato, sans-serif',
                                cursor: 'pointer',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '8px',
                                textDecoration: 'none',
                              }}
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : null}
                    </div>
                  ) : null}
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
                    borderRadius: '16px',
                    padding: '24px 28px',
                  }}
                >
                  <div
                    style={{
                      fontSize: '11.5px',
                      fontWeight: '900',
                      letterSpacing: '0.12em',
                      color: '#F2B8C1',
                      textTransform: 'uppercase',
                    }}
                  >
                    About me
                  </div>
                  <div style={{ fontSize: '18px', fontWeight: '900', margin: '4px 0 6px' }}>
                    Your introduction to colleagues
                  </div>
                  <p
                    style={{
                      margin: '0',
                      lineHeight: '1.75',
                      color: '#B9A6AA',
                      fontSize: '13.5px',
                      marginBottom: '12px',
                    }}
                  >
                    {'Shown on your People & Status card. Say what you work on and what people can ask you about.'}
                  </p>
                  <textarea
                    value={v.about ?? ''}
                    rows={6}
                    onInput={v.onAbout}
                    style={{
                      width: '100%',
                      boxSizing: 'border-box',
                      border: '1px solid rgba(255,255,255,0.12)',
                      borderRadius: '12px',
                      padding: '12px 14px',
                      font: '14px/1.7 Lato, sans-serif',
                      color: '#F5ECEE',
                      resize: 'vertical',
                    }}
                  />
                  <div style={{ textAlign: 'right', fontSize: '12px', color: '#B3A0A4', marginTop: '4px' }}>
                    {v.aboutN}
                  </div>
                </section>
                <section
                  style={{
                    background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '16px',
                    padding: '24px 28px',
                  }}
                >
                  <div
                    style={{
                      fontSize: '11.5px',
                      fontWeight: '900',
                      letterSpacing: '0.12em',
                      color: '#F2B8C1',
                      textTransform: 'uppercase',
                    }}
                  >
                    Expertise
                  </div>
                  <div style={{ fontSize: '18px', fontWeight: '900', margin: '4px 0 12px' }}>Skills</div>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '14px' }}>
                    {v.skills.map((k, ix) => (
                      <span
                        key={ix}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '8px',
                          padding: '7px 8px 7px 14px',
                          borderRadius: '999px',
                          background: 'rgba(255,255,255,0.065)',
                          border: '1px solid rgba(255,255,255,0.12)',
                          color: '#F2B8C1',
                          fontSize: '13px',
                          fontWeight: '900',
                        }}
                      >
                        <span>{k.k}</span>
                        <button
                          type="button"
                          onClick={k.rm}
                          aria-label="Remove skill"
                          style={{
                            width: '20px',
                            height: '20px',
                            borderRadius: '50%',
                            border: 'none',
                            background: 'rgba(255,255,255,0.065)',
                            color: '#F2B8C1',
                            cursor: 'pointer',
                            fontSize: '11px',
                          }}
                        >
                          ✕
                        </button>
                      </span>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <input
                      value={v.skq ?? ''}
                      onInput={v.onSkq}
                      placeholder={'Add a skill, for example GD&T'}
                      style={{
                        height: '42px',
                        border: '1px solid rgba(255,255,255,0.12)',
                        borderRadius: '10px',
                        padding: '0 12px',
                        font: '14px Lato, sans-serif',
                        width: '100%',
                        boxSizing: 'border-box',
                        background: 'rgba(255,255,255,0.065)',
                        color: '#F5ECEE',
                      }}
                    />
                    <button
                      type="button"
                      onClick={v.addSk}
                      style={{
                        height: '40px',
                        padding: '0 18px',
                        border: 'none',
                        borderRadius: '10px',
                        background: '#7B2D36',
                        color: '#FFFFFF',
                        font: '800 13px Lato, sans-serif',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        textDecoration: 'none',
                        flex: 'none',
                      }}
                    >
                      Add
                    </button>
                  </div>
                  <div
                    style={{
                      fontSize: '11.5px',
                      fontWeight: '900',
                      letterSpacing: '0.12em',
                      color: '#F2B8C1',
                      textTransform: 'uppercase',
                      marginTop: '22px',
                    }}
                  >
                    Profile photo
                  </div>
                  <div style={{ fontSize: '13px', color: '#D9C8CB', marginTop: '6px' }}>{v.photo}</div>
                  <div
                    style={{
                      fontSize: '11.5px',
                      fontWeight: '900',
                      letterSpacing: '0.12em',
                      color: '#F2B8C1',
                      textTransform: 'uppercase',
                      marginTop: '18px',
                    }}
                  >
                    Who can see my personal mobile
                  </div>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '8px' }}>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {v.vis.map((x, ix) => (
                        <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                          {x.label}
                        </button>
                      ))}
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
                    Ask a question about my profile and get an answer in the portal chat. Most questions are answered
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
