import { Component } from 'react';
import { Link } from 'react-router-dom';
import { media } from '../../assets/media.js';
import { css } from '../../lib/css.js';

export default class CareersLoginMobile extends Component {
  constructor(p) {
    super(p);
    this.state = {
      email: '',
      pw: '',
      err: '',
      who: 'Student',
      col: '',
      colTxt: '',
      course: '',
      yr: '',
      roll: '',
      exp: '',
      comp: '',
      role: '',
      err2: '',
    };
  }
  renderVals() {
    const s = this.state;
    const v = (e) => (e && e.target ? e.target.value : '');
    const S = this.state;
    const vv = (e) => (e && e.target ? e.target.value : '');
    const chipS = (on) =>
      'height: 38px; padding: 0 14px; border-radius: 999px; font: 700 13.5px Lato, sans-serif; cursor: pointer; border: 1.5px solid ' +
      (on
        ? '#7B2D36; background: #7B2D36; color: #FFFFFF'
        : '#D9D9D9; background: rgba(255,255,255,0.065); color: #F5ECEE');
    const isStudent = S.who === 'Student' || S.who === 'Fresher',
      isExp = S.who === 'Experienced';
    const colName = S.col === 'My college is not listed' ? S.colTxt.trim() : S.col;
    const need = isStudent
      ? !colName
        ? 'Select your college to continue.'
        : !S.course
          ? 'Select your course and branch.'
          : !S.yr
            ? 'Pick your year of graduation.'
            : ''
      : !S.exp
        ? 'Select your total work experience.'
        : !S.comp.trim()
          ? 'Add your current or last company.'
          : '';
    const prof = {
      whos: [
        ['Student', 'Student'],
        ['Fresher', 'Fresh graduate'],
        ['Experienced', 'Working professional'],
      ].map((x) => ({ label: x[1], pick: () => this.setState({ who: x[0], err2: '' }), style: chipS(S.who === x[0]) })),
      isStudent,
      isExp,
      onCol: (e) => this.setState({ col: vv(e), err2: '' }),
      colOther: S.col === 'My college is not listed',
      colTxt: S.colTxt,
      onColTxt: (e) => this.setState({ colTxt: vv(e), err2: '' }),
      onCourse: (e) => this.setState({ course: vv(e), err2: '' }),
      yrLabel: S.who === 'Fresher' ? 'Year you graduated' : 'Year you will graduate',
      yrs: (S.who === 'Fresher' ? ['2022', '2023', '2024', '2025', '2026'] : ['2027', '2028', '2029', '2030']).map(
        (y) => ({ label: y, pick: () => this.setState({ yr: y, err2: '' }), style: chipS(S.yr === y) }),
      ),
      roll: S.roll,
      onRoll: (e) => this.setState({ roll: vv(e) }),
      exps: ['Under 1 year', '1–3 years', '3–5 years', '5–10 years', '10+ years'].map((y) => ({
        label: y,
        pick: () => this.setState({ exp: y, err2: '' }),
        style: chipS(S.exp === y),
      })),
      comp: S.comp,
      onComp: (e) => this.setState({ comp: vv(e), err2: '' }),
      role: S.role,
      onRole: (e) => this.setState({ role: vv(e) }),
      err2: S.err2,
      errOn2: !!S.err2,
      ready: !need,
      notReady: !!need,
      block: () => this.setState({ err2: need }),
    };
    return {
      ...prof,
      onActivity: () => {},
      presenceDotM: '',
      email: s.email,
      pw: s.pw,
      onEmail: (e) => this.setState({ email: v(e), err: '' }),
      onPw: (e) => this.setState({ pw: v(e), err: '' }),
      err: s.err,
      errOn: !!s.err,
      go: () => {
        if (need) return this.setState({ err2: need });
        if (!s.email || !s.pw) return this.setState({ err: 'Enter your email or ID and password.' });
        this.props.navigate('/careers/jobs');
      },
    };
  }

  render() {
    const v = this.renderVals();
    return (
      <div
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
        <section style={{ background: '#7B2D36', color: '#FFFFFF', padding: '22px 20px 26px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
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
            <strong style={{ letterSpacing: '0.08em' }}>ZEBROLD IHL</strong>
          </div>
          <div
            style={{
              fontSize: '11.5px',
              fontWeight: '700',
              letterSpacing: '0.1em',
              color: '#F3E3E6',
              marginTop: '26px',
            }}
          >
            CAREERS PORTAL
          </div>
          <h1
            style={{ fontSize: '26px', lineHeight: '1.2', fontWeight: '800', margin: '6px 0 14px', color: '#FFFFFF' }}
          >
            Help us build the trains of tomorrow.
          </h1>
          <div style={{ display: 'flex', gap: '8px', fontSize: '13.5px', color: '#F3E3E6', padding: '3px 0' }}>
            <span style={{ color: '#FFFFFF', fontWeight: '800' }}>✓</span>Apply and take your test online
          </div>
          <div style={{ display: 'flex', gap: '8px', fontSize: '13.5px', color: '#F3E3E6', padding: '3px 0' }}>
            <span style={{ color: '#FFFFFF', fontWeight: '800' }}>✓</span>See reviews and accept your offer
          </div>
          <div style={{ display: 'flex', gap: '8px', fontSize: '13.5px', color: '#F3E3E6', padding: '3px 0' }}>
            <span style={{ color: '#FFFFFF', fontWeight: '800' }}>✓</span>Upload documents and get your Employee ID
          </div>
        </section>
        <main style={{ padding: '24px 20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <h2 style={{ fontSize: '22px', fontWeight: '800', margin: '0', color: '#F5ECEE' }}>Candidate sign in</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{ fontSize: '13px', fontWeight: '700' }}>I am</span>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {v.whos.map((w, ix) => (
                <button key={ix} type="button" onClick={w.pick} style={css(w.style)}>
                  {w.label}
                </button>
              ))}
            </div>
          </div>
          {v.isStudent ? (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                padding: '14px',
                borderRadius: '12px',
                background: 'rgba(255,255,255,0.065)',
                border: '1px solid #EFE4E6',
              }}
            >
              <label
                style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px', fontWeight: '700' }}
              >
                College
                <select
                  onChange={v.onCol}
                  style={{
                    height: '48px',
                    background: 'rgba(255,255,255,0.065)',
                    border: '1.5px solid rgba(255,255,255,0.12)',
                    borderRadius: '10px',
                    padding: '0 14px',
                    font: '15px Lato, sans-serif',
                    width: '100%',
                    boxSizing: 'border-box',
                  }}
                >
                  <option value="">Select your college</option>
                  <option>IIT Hyderabad</option>
                  <option>NIT Warangal</option>
                  <option>JNTU Hyderabad (JNTUH College of Engineering)</option>
                  <option>Osmania University College of Engineering</option>
                  <option>BITS Pilani · Hyderabad Campus</option>
                  <option>CBIT · Chaitanya Bharathi Institute of Technology</option>
                  <option>Vasavi College of Engineering</option>
                  <option>{'VNR Vignana Jyothi Institute of Engineering & Technology'}</option>
                  <option>Mahindra University</option>
                  <option>Govt. ITI Hyderabad</option>
                  <option>Govt. Polytechnic Hyderabad</option>
                  <option>My college is not listed</option>
                </select>
              </label>
              {v.colOther ? (
                <label
                  style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px', fontWeight: '700' }}
                >
                  College name and city
                  <input
                    value={v.colTxt ?? ''}
                    onInput={v.onColTxt}
                    placeholder="For example: ABC Engineering College, Warangal"
                    style={{
                      height: '48px',
                      border: '1.5px solid rgba(255,255,255,0.12)',
                      borderRadius: '10px',
                      padding: '0 14px',
                      font: '15px Lato, sans-serif',
                      width: '100%',
                      boxSizing: 'border-box',
                    }}
                  />
                </label>
              ) : null}
              <label
                style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px', fontWeight: '700' }}
              >
                Course and branch
                <select
                  onChange={v.onCourse}
                  style={{
                    height: '48px',
                    background: 'rgba(255,255,255,0.065)',
                    border: '1.5px solid rgba(255,255,255,0.12)',
                    borderRadius: '10px',
                    padding: '0 14px',
                    font: '15px Lato, sans-serif',
                    width: '100%',
                    boxSizing: 'border-box',
                  }}
                >
                  <option value="">Select course</option>
                  <option>B.Tech · Mechanical</option>
                  <option>B.Tech · Electrical (EEE)</option>
                  <option>B.Tech · Electronics (ECE)</option>
                  <option>B.Tech · Computer Science</option>
                  <option>B.Tech · Civil</option>
                  <option>Diploma · Mechanical</option>
                  <option>Diploma · Electrical</option>
                  <option>ITI · Fitter / Welder / Electrician</option>
                  <option>MBA / BBA</option>
                  <option>Other</option>
                </select>
              </label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <span style={{ fontSize: '13px', fontWeight: '700' }}>{v.yrLabel}</span>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {v.yrs.map((y, ix) => (
                    <button key={ix} type="button" onClick={y.pick} style={css(y.style)}>
                      {y.label}
                    </button>
                  ))}
                </div>
              </div>
              <label
                style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px', fontWeight: '700' }}
              >
                Roll / registration number
                <input
                  value={v.roll ?? ''}
                  onInput={v.onRoll}
                  placeholder="As on your college ID"
                  style={{
                    height: '48px',
                    border: '1.5px solid rgba(255,255,255,0.12)',
                    borderRadius: '10px',
                    padding: '0 14px',
                    font: '15px Lato, sans-serif',
                    width: '100%',
                    boxSizing: 'border-box',
                  }}
                />
              </label>
              <div style={{ fontSize: '12.5px', color: '#6B5A5E' }}>
                Students can apply for internships, apprenticeships and graduate trainee roles. Your college placement
                cell can see your status.
              </div>
            </div>
          ) : null}
          {v.isExp ? (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                padding: '14px',
                borderRadius: '12px',
                background: 'rgba(255,255,255,0.065)',
                border: '1px solid #EFE4E6',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <span style={{ fontSize: '13px', fontWeight: '700' }}>Total work experience</span>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {v.exps.map((x, ix) => (
                    <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                      {x.label}
                    </button>
                  ))}
                </div>
              </div>
              <label
                style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px', fontWeight: '700' }}
              >
                Current or last company
                <input
                  value={v.comp ?? ''}
                  onInput={v.onComp}
                  placeholder="Company name"
                  style={{
                    height: '48px',
                    border: '1.5px solid rgba(255,255,255,0.12)',
                    borderRadius: '10px',
                    padding: '0 14px',
                    font: '15px Lato, sans-serif',
                    width: '100%',
                    boxSizing: 'border-box',
                  }}
                />
              </label>
              <label
                style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px', fontWeight: '700' }}
              >
                Current or last role
                <input
                  value={v.role ?? ''}
                  onInput={v.onRole}
                  placeholder="For example: Senior fitter"
                  style={{
                    height: '48px',
                    border: '1.5px solid rgba(255,255,255,0.12)',
                    borderRadius: '10px',
                    padding: '0 14px',
                    font: '15px Lato, sans-serif',
                    width: '100%',
                    boxSizing: 'border-box',
                  }}
                />
              </label>
            </div>
          ) : null}
          {v.errOn2 ? (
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
              {v.err2}
            </div>
          ) : null}
          <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px', fontWeight: '700' }}>
            Email
            <input
              value={v.email ?? ''}
              onInput={v.onEmail}
              placeholder="name@zebrold.de"
              style={{
                height: '48px',
                border: '1.5px solid rgba(255,255,255,0.12)',
                borderRadius: '10px',
                padding: '0 14px',
                font: '15px Inter, sans-serif',
                background: 'rgba(255,255,255,0.065)',
                color: '#F5ECEE',
                boxSizing: 'border-box',
                width: '100%',
              }}
            />
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px', fontWeight: '700' }}>
            Password
            <input
              type="password"
              value={v.pw ?? ''}
              onInput={v.onPw}
              style={{
                height: '48px',
                border: '1.5px solid rgba(255,255,255,0.12)',
                borderRadius: '10px',
                padding: '0 14px',
                font: '15px Inter, sans-serif',
                background: 'rgba(255,255,255,0.065)',
                color: '#F5ECEE',
                boxSizing: 'border-box',
                width: '100%',
              }}
            />
          </label>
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
          <button
            type="button"
            onClick={v.go}
            style={{
              height: '50px',
              border: 'none',
              borderRadius: '10px',
              background: '#7B2D36',
              color: '#FFFFFF',
              font: '800 15px Lato, sans-serif',
              cursor: 'pointer',
              width: '100%',
            }}
          >
            Sign in
          </button>
          <Link
            to="/careers/jobs"
            style={{ textAlign: 'center', fontSize: '13.5px', fontWeight: '700', color: '#F2B8C1' }}
          >
            Continue to the demo →
          </Link>
          <Link to="/" style={{ textAlign: 'center', fontSize: '13px', color: '#B9A6AA', marginTop: '10px' }}>
            Choose another portal
          </Link>
        </main>
      </div>
    );
  }
}
