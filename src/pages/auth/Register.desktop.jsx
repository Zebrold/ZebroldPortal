import { Component } from 'react';
import { Link } from 'react-router-dom';
import { media } from '../../assets/media.js';
import { css } from '../../lib/css.js';
import { registerCandidate } from '../../lib/auth.js';

const field = {
  height: '48px',
  border: '1.5px solid rgba(255,255,255,0.12)',
  borderRadius: '8px',
  padding: '0 14px',
  font: '15px Lato, sans-serif',
};

// Candidates create their Careers account here; everyone else signs in on the one sign-in page.
export default class RegisterDesktop extends Component {
  constructor(p) {
    super(p);
    this.state = {
      name: '',
      email: '',
      mobile: '',
      pw: '',
      agree: false,
      busy: false,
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
    };
    const tab = (on) =>
      'flex: 1; height: 44px; border: none; border-radius: 8px; font: 700 15px Lato, sans-serif; cursor: pointer; ' +
      (on
        ? 'background: rgba(255,255,255,0.065); color: #F5ECEE; box-shadow: 0 1px 3px rgba(0,0,0,0.12)'
        : 'background: transparent; color: #CDBBBE');
    return {
      ...prof,
      showIn: () => this.props.navigate('/'),
      inStyle: tab(false),
      upStyle: tab(true),
      heading: 'Create your candidate account',
      sub: 'You can save roles, apply and upload documents.',
      cta: S.busy ? 'Creating account…' : 'Create account',
      busy: S.busy,
      name: S.name,
      email: S.email,
      mobile: S.mobile,
      pw: S.pw,
      agree: S.agree,
      onName: (e) => this.setState({ name: vv(e), err2: '' }),
      onEmail: (e) => this.setState({ email: vv(e), err2: '' }),
      onMobile: (e) => this.setState({ mobile: vv(e), err2: '' }),
      onPw: (e) => this.setState({ pw: vv(e), err2: '' }),
      onAgree: (e) => this.setState({ agree: !!(e && e.target && e.target.checked), err2: '' }),
      // After the account is created the sign-in screen opens the Careers portal.
      submit: async (e) => {
        e.preventDefault();
        if (S.busy) return;
        if (need) return this.setState({ err2: need });
        this.setState({ busy: true });
        const profile = isStudent
          ? { who: S.who, college: colName, course: S.course, year: S.yr, roll: S.roll.trim() }
          : { who: S.who, experience: S.exp, company: S.comp.trim(), role: S.role.trim() };
        const result = await registerCandidate({
          name: S.name,
          email: S.email,
          mobile: S.mobile,
          password: S.pw,
          agreed: S.agree,
          profile,
        });
        if (result.error) this.setState({ busy: false, err2: result.error });
        else if (result.confirm)
          this.props.navigate("/", {
            state: {
              info: `Almost done: we sent a confirmation link to ${result.confirm}. Open it, then sign in here with your email and password.`,
            },
          });
      },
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
          <div style={{ fontWeight: '700', fontSize: '15px', color: '#FFFFFF' }}>
            Questions about a role? Write to careers@zebrold.in
          </div>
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
          <form
            onSubmit={v.submit}
            noValidate
            style={{ width: '100%', maxWidth: '420px', display: 'flex', flexDirection: 'column', gap: '18px' }}
          >
            <div
              role="tablist"
              aria-label="Account"
              style={{ display: 'flex', background: 'rgba(255,255,255,0.065)', borderRadius: '10px', padding: '4px' }}
            >
              <button type="button" role="tab" aria-selected="false" onClick={v.showIn} style={css(v.inStyle)}>
                Sign in
              </button>
              <button type="button" role="tab" aria-selected="true" style={css(v.upStyle)}>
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label htmlFor="fn" style={{ fontSize: '14px', fontWeight: '700' }}>
                Full name
              </label>
              <input
                id="fn"
                type="text"
                autoComplete="name"
                placeholder="As on your ID"
                value={v.name}
                onChange={v.onName}
                style={field}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label htmlFor="em" style={{ fontSize: '14px', fontWeight: '700' }}>
                Email
              </label>
              <input
                id="em"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={v.email}
                onChange={v.onEmail}
                style={field}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label htmlFor="ph" style={{ fontSize: '14px', fontWeight: '700' }}>
                Mobile number
              </label>
              <input
                id="ph"
                type="tel"
                autoComplete="tel"
                placeholder="+91"
                value={v.mobile}
                onChange={v.onMobile}
                style={field}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label htmlFor="cpw" style={{ fontSize: '14px', fontWeight: '700' }}>
                Password
              </label>
              <input
                id="cpw"
                type="password"
                autoComplete="new-password"
                placeholder="At least 8 characters"
                value={v.pw}
                onChange={v.onPw}
                style={field}
              />
            </div>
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
                checked={v.agree}
                onChange={v.onAgree}
                style={{ width: '18px', height: '18px', marginTop: '2px', accentColor: '#7B2D36' }}
              />
              I agree that Zebrold IHL may keep my details to process my applications.
            </label>
            {v.errOn2 ? (
              <div
                role="alert"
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
            <button
              type="submit"
              disabled={v.busy}
              style={{
                height: '50px',
                width: '100%',
                border: 'none',
                background: '#7B2D36',
                opacity: v.ready ? '1' : '0.55',
                color: '#FFFFFF',
                borderRadius: '8px',
                font: '700 16px Lato, sans-serif',
                cursor: v.busy ? 'wait' : 'pointer',
              }}
            >
              {v.cta}
            </button>
            <p style={{ textAlign: 'center', fontSize: '14px', color: '#B9A6AA', margin: '6px 0 0' }}>
              Already have an account, or work at Zebrold IHL?{' '}
              <Link to="/" style={{ fontWeight: '700' }}>
                Sign in
              </Link>
            </p>
          </form>
        </section>
      </div>
    );
  }
}
