import { Component } from 'react';
import { Link } from 'react-router-dom';
import { media } from '../../assets/media.js';
import { css } from '../../lib/css.js';

export default class CareersLoginDesktop extends Component {
  constructor(p) {
    super(p);
    this.state = {
      up: false,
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
    const up = this.state.up;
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
    const tab = (on) =>
      'flex: 1; height: 44px; border: none; border-radius: 8px; font: 700 15px Lato, sans-serif; cursor: pointer; ' +
      (on
        ? 'background: rgba(255,255,255,0.065); color: #F5ECEE; box-shadow: 0 1px 3px rgba(0,0,0,0.12)'
        : 'background: transparent; color: #CDBBBE');
    return {
      forgot: () => this.setState({ err: 'A password reset link has been sent to your registered mobile and email.' }),
      ...prof,
      isUp: up,
      isIn: !up,
      showIn: () => this.setState({ up: false }),
      showUp: () => this.setState({ up: true }),
      inStyle: tab(!up),
      upStyle: tab(up),
      heading: up ? 'Create your candidate account' : 'Welcome back',
      sub: up ? 'You can save roles, apply and upload documents.' : 'Sign in to see and track your applications.',
      cta: up ? 'Create account' : 'Sign in',
    };
  }

  render() {
    const v = this.renderVals();
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexWrap: 'wrap',
          fontFamily: 'Lato, system-ui, sans-serif',
          color: '#F5ECEE',
          background: 'radial-gradient(1500px 760px at 55% 0%, #3A1219 0%, #1A0A0D 70%, #130709 100%)',
        }}
      >
        <section
          style={{
            flex: '1 1 520px',
            background: '#7B2D36',
            padding: '48px 56px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '48px',
          }}
        >
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
            <span style={{ background: '#FFFFFF', borderRadius: '10px', padding: '6px 8px', display: 'flex' }}>
              <img
                src={media.zebroldLogo}
                alt="Zebrold logo"
                style={{ height: '38px', width: '64px', objectFit: 'contain' }}
              />
            </span>
            <span
              style={{
                fontFamily: 'Lato, sans-serif',
                fontWeight: '900',
                fontSize: '20px',
                letterSpacing: '0.06em',
                color: '#FFFFFF',
              }}
            >
              ZEBROLD IHL · CAREERS
            </span>
          </Link>
          <div>
            <h1
              style={{
                fontFamily: 'Lato, sans-serif',
                fontWeight: '900',
                fontSize: '46px',
                lineHeight: '1.08',
                margin: '0',
                color: '#FFFFFF',
              }}
            >
              Help us build the trains that move India's cities.
            </h1>
            <p style={{ fontSize: '17px', lineHeight: '1.6', color: '#F3E3E6', margin: '18px 0 0', maxWidth: '480px' }}>
              Create one candidate account to apply, take your test, see reviews, accept your offer and get your
              Employee ID, all in one place.
            </p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '28px' }}>
              <div style={{ background: 'rgba(255,255,255,0.065)', borderRadius: '18px', padding: '14px 18px' }}>
                <div style={{ fontFamily: 'Lato, sans-serif', fontSize: '18px', fontWeight: '700', color: '#F5ECEE' }}>
                  Apply
                </div>
                <div style={{ fontSize: '13px', color: '#B9A6AA' }}>in a few minutes</div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.065)', borderRadius: '18px', padding: '14px 18px' }}>
                <div style={{ fontFamily: 'Lato, sans-serif', fontSize: '18px', fontWeight: '700', color: '#F5ECEE' }}>
                  Track
                </div>
                <div style={{ fontSize: '13px', color: '#B9A6AA' }}>every stage live</div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.065)', borderRadius: '18px', padding: '14px 18px' }}>
                <div style={{ fontFamily: 'Lato, sans-serif', fontSize: '18px', fontWeight: '700', color: '#F5ECEE' }}>
                  Upload
                </div>
                <div style={{ fontSize: '13px', color: '#B9A6AA' }}>{'documents & certificates'}</div>
              </div>
            </div>
          </div>
          <Link to="/careers/jobs" style={{ fontWeight: '700', fontSize: '15px', color: '#FFFFFF' }}>
            Browse open roles without an account →
          </Link>
        </section>
        <section
          style={{
            flex: '1 1 520px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '48px 32px',
            boxSizing: 'border-box',
          }}
        >
          <form style={{ width: '100%', maxWidth: '420px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <div
              role="tablist"
              aria-label="Account"
              style={{ display: 'flex', background: 'rgba(255,255,255,0.065)', borderRadius: '10px', padding: '4px' }}
            >
              <button type="button" role="tab" onClick={v.showIn} style={css(v.inStyle)}>
                Sign in
              </button>
              <button type="button" role="tab" onClick={v.showUp} style={css(v.upStyle)}>
                Create account
              </button>
            </div>
            <div>
              <h2 style={{ fontFamily: 'Lato, sans-serif', fontSize: '30px', fontWeight: '700', margin: '8px 0 0' }}>
                {v.heading}
              </h2>
              <p style={{ margin: '8px 0 0', color: '#B9A6AA', fontSize: '15px' }}>{v.sub}</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <span style={{ fontSize: '14px', fontWeight: '700' }}>I am</span>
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
                  style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '14px', fontWeight: '700' }}
                >
                  College
                  <select
                    onChange={v.onCol}
                    style={{
                      height: '48px',
                      background: 'rgba(255,255,255,0.065)',
                      border: '1.5px solid rgba(255,255,255,0.12)',
                      borderRadius: '8px',
                      padding: '0 14px',
                      font: '15px Lato, sans-serif',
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
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '6px',
                      fontSize: '14px',
                      fontWeight: '700',
                    }}
                  >
                    College name and city
                    <input
                      value={v.colTxt ?? ''}
                      onInput={v.onColTxt}
                      placeholder="For example: ABC Engineering College, Warangal"
                      style={{
                        height: '48px',
                        border: '1.5px solid rgba(255,255,255,0.12)',
                        borderRadius: '8px',
                        padding: '0 14px',
                        font: '15px Lato, sans-serif',
                      }}
                    />
                  </label>
                ) : null}
                <label
                  style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '14px', fontWeight: '700' }}
                >
                  Course and branch
                  <select
                    onChange={v.onCourse}
                    style={{
                      height: '48px',
                      background: 'rgba(255,255,255,0.065)',
                      border: '1.5px solid rgba(255,255,255,0.12)',
                      borderRadius: '8px',
                      padding: '0 14px',
                      font: '15px Lato, sans-serif',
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
                  <span style={{ fontSize: '14px', fontWeight: '700' }}>{v.yrLabel}</span>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {v.yrs.map((y, ix) => (
                      <button key={ix} type="button" onClick={y.pick} style={css(y.style)}>
                        {y.label}
                      </button>
                    ))}
                  </div>
                </div>
                <label
                  style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '14px', fontWeight: '700' }}
                >
                  Roll / registration number
                  <input
                    value={v.roll ?? ''}
                    onInput={v.onRoll}
                    placeholder="As on your college ID"
                    style={{
                      height: '48px',
                      border: '1.5px solid rgba(255,255,255,0.12)',
                      borderRadius: '8px',
                      padding: '0 14px',
                      font: '15px Lato, sans-serif',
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
                  <span style={{ fontSize: '14px', fontWeight: '700' }}>Total work experience</span>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {v.exps.map((x, ix) => (
                      <button key={ix} type="button" onClick={x.pick} style={css(x.style)}>
                        {x.label}
                      </button>
                    ))}
                  </div>
                </div>
                <label
                  style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '14px', fontWeight: '700' }}
                >
                  Current or last company
                  <input
                    value={v.comp ?? ''}
                    onInput={v.onComp}
                    placeholder="Company name"
                    style={{
                      height: '48px',
                      border: '1.5px solid rgba(255,255,255,0.12)',
                      borderRadius: '8px',
                      padding: '0 14px',
                      font: '15px Lato, sans-serif',
                    }}
                  />
                </label>
                <label
                  style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '14px', fontWeight: '700' }}
                >
                  Current or last role
                  <input
                    value={v.role ?? ''}
                    onInput={v.onRole}
                    placeholder="For example: Senior fitter"
                    style={{
                      height: '48px',
                      border: '1.5px solid rgba(255,255,255,0.12)',
                      borderRadius: '8px',
                      padding: '0 14px',
                      font: '15px Lato, sans-serif',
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
            {v.isUp ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label htmlFor="fn" style={{ fontSize: '14px', fontWeight: '700' }}>
                  Full name
                </label>
                <input
                  id="fn"
                  type="text"
                  placeholder="As on your ID"
                  style={{
                    height: '48px',
                    border: '1.5px solid rgba(255,255,255,0.12)',
                    borderRadius: '8px',
                    padding: '0 14px',
                    font: '15px Lato, sans-serif',
                  }}
                />
              </div>
            ) : null}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label htmlFor="em" style={{ fontSize: '14px', fontWeight: '700' }}>
                Email
              </label>
              <input
                id="em"
                type="email"
                placeholder="you@example.com"
                style={{
                  height: '48px',
                  border: '1.5px solid rgba(255,255,255,0.12)',
                  borderRadius: '8px',
                  padding: '0 14px',
                  font: '15px Lato, sans-serif',
                }}
              />
            </div>
            {v.isUp ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label htmlFor="ph" style={{ fontSize: '14px', fontWeight: '700' }}>
                  Mobile number
                </label>
                <input
                  id="ph"
                  type="tel"
                  placeholder="+91"
                  style={{
                    height: '48px',
                    border: '1.5px solid rgba(255,255,255,0.12)',
                    borderRadius: '8px',
                    padding: '0 14px',
                    font: '15px Lato, sans-serif',
                  }}
                />
              </div>
            ) : null}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <label htmlFor="cpw" style={{ fontSize: '14px', fontWeight: '700' }}>
                  Password
                </label>
                {v.isIn ? (
                  <button
                    type="button"
                    onClick={v.forgot}
                    style={{
                      fontSize: '14px',
                      fontWeight: '400',
                      border: 'none',
                      background: 'none',
                      padding: '0',
                      color: 'inherit',
                      cursor: 'pointer',
                      textDecoration: 'underline',
                    }}
                  >
                    Forgot?
                  </button>
                ) : null}
              </div>
              <input
                id="cpw"
                type="password"
                placeholder="••••••••"
                style={{
                  height: '48px',
                  border: '1.5px solid rgba(255,255,255,0.12)',
                  borderRadius: '8px',
                  padding: '0 14px',
                  font: '15px Lato, sans-serif',
                }}
              />
            </div>
            {v.isUp ? (
              <label
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '10px',
                  fontSize: '14px',
                  color: '#CDBBBE',
                  lineHeight: '1.5',
                }}
              >
                <input
                  type="checkbox"
                  style={{ width: '18px', height: '18px', marginTop: '2px', accentColor: '#111111' }}
                />
                I agree that Zebrold IHL may keep my details to process my applications.
              </label>
            ) : null}
            {v.ready ? (
              <Link
                to="/careers/status"
                style={{
                  height: '50px',
                  background: '#7B2D36',
                  color: '#FFFFFF',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: '700',
                  fontSize: '16px',
                  textDecoration: 'none',
                }}
              >
                {v.cta}
              </Link>
            ) : null}
            {v.notReady ? (
              <button
                type="button"
                onClick={v.block}
                style={{
                  height: '50px',
                  width: '100%',
                  border: 'none',
                  background: '#7B2D36',
                  opacity: '0.55',
                  color: '#FFFFFF',
                  borderRadius: '8px',
                  font: '700 16px Lato, sans-serif',
                  cursor: 'pointer',
                }}
              >
                {v.cta}
              </button>
            ) : null}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#9C878B', fontSize: '13px' }}>
              <div style={{ flex: '1', height: '1px', background: 'rgba(255,255,255,0.12)' }} />
              or
              <div style={{ flex: '1', height: '1px', background: 'rgba(255,255,255,0.12)' }} />
            </div>
            <Link
              to="/careers/status"
              style={{
                height: '50px',
                border: '1.5px solid rgba(255,255,255,0.12)',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: '700',
                fontSize: '15px',
                textDecoration: 'none',
                color: '#F5ECEE',
              }}
            >
              Continue with Google
            </Link>
            <Link
              to="/careers/status"
              style={{
                height: '50px',
                border: '1.5px solid rgba(255,255,255,0.12)',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: '700',
                fontSize: '15px',
                textDecoration: 'none',
                color: '#F5ECEE',
              }}
            >
              Continue with LinkedIn
            </Link>
            <p style={{ textAlign: 'center', fontSize: '14px', color: '#B9A6AA', margin: '6px 0 0' }}>
              Already work here?{' '}
              <Link to="/employee/login" style={{ fontWeight: '700' }}>
                Employee sign in
              </Link>
            </p>
          </form>
        </section>
      </div>
    );
  }
}
