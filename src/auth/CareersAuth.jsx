// The Careers sign-in (/careers/login) and candidate sign-up (/careers/register). Staff use the sign-in at /.
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerCandidate } from '../lib/auth.js';
import {
  NOT_LISTED,
  branches,
  colleges,
  degrees,
  experiences,
  graduationYears,
  isStudentLike,
  needsCollegeName,
  noticePeriods,
  withSummary,
} from '../lib/education.js';
import {
  AuthShell,
  Checkbox,
  Choices,
  Field,
  Message,
  OutLink,
  PRIVACY_URL,
  PasswordInput,
  Select,
  SubmitButton,
  TextInput,
  careersWelcome,
  usePageTitle,
} from './AuthShell.jsx';
import { useSignInForm } from './useSignInForm.js';

const collegeChoices = [...colleges, { group: 'Not in the list', items: [NOT_LISTED] }];

export default function CareersAuth({ view = 'signin' }) {
  usePageTitle(view === 'register' ? 'Create a candidate account' : 'Careers sign-in');
  return (
    <AuthShell
      welcome={careersWelcome}
      tag="Careers"
      home="/careers/login"
      long={view === 'register'}
      footer={
        <Link to="/" className="auth-link">
          Zebrold IHL staff? Staff sign-in
        </Link>
      }
    >
      <nav className="auth-tabs" aria-label="Careers account">
        <Link to="/careers/login" className="auth-tab" aria-current={view === 'signin' ? 'page' : undefined}>
          Sign in
        </Link>
        <Link to="/careers/register" className="auth-tab" aria-current={view === 'register' ? 'page' : undefined}>
          Create account
        </Link>
      </nav>
      {view === 'register' ? <Register /> : <SignIn />}
    </AuthShell>
  );
}

function SignIn() {
  const f = useSignInForm({ audience: 'candidate', rememberByDefault: false });
  return (
    <form onSubmit={f.submit} noValidate>
      <h1 className="auth-title">Sign in to Zebrold IHL Careers</h1>
      <Message message={f.message} />
      <Field id="login" label="Email" required>
        <TextInput
          id="login"
          name="email"
          type="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck="false"
          required
          value={f.login}
          onChange={(e) => f.onLogin(e.target.value)}
        />
      </Field>
      <Field
        id="password"
        label="Password"
        required
        aside={
          <Link to="/careers/reset-password" state={f.resetState} className="auth-link">
            Forgot password?
          </Link>
        }
      >
        <PasswordInput
          id="password"
          name="password"
          autoComplete="current-password"
          required
          value={f.password}
          onChange={(e) => f.onPassword(e.target.value)}
        />
      </Field>
      <Checkbox checked={f.remember} onChange={f.onRemember}>
        Keep me signed in on this device
      </Checkbox>
      <SubmitButton busy={f.busy} busyText="Signing in…" chevron>
        Sign in
      </SubmitButton>
      <p className="auth-switch">
        New to Zebrold IHL Careers?{' '}
        <Link to="/careers/register" className="auth-link">
          Create your candidate account
        </Link>
      </p>
      <p className="auth-legal">
        By signing in, you agree to Zebrold IHL&apos;s{' '}
        <Link to="/legal/terms" className="auth-link">
          Terms of Service
        </Link>{' '}
        and <OutLink href={PRIVACY_URL}>Privacy Statement</OutLink>.
      </p>
    </form>
  );
}

const blank = {
  who: 'Student',
  university: '',
  collegeName: '',
  degree: '',
  branch: '',
  year: '',
  cgpa: '',
  roll: '',
  experience: '',
  company: '',
  role: '',
  notice: '',
  name: '',
  email: '',
  mobile: '',
  city: '',
  password: '',
  agreed: false,
};

// What is still missing, in the order the form asks for it.
function missing(f) {
  if (isStudentLike(f.who)) {
    if (!f.university) return 'Choose your college or university.';
    if (needsCollegeName(f.university) && !f.collegeName.trim()) return 'Type the name of your college.';
    if (!f.degree) return 'Choose your degree or course.';
    if (!f.branch) return 'Choose your branch or specialisation.';
    if (!f.year) return f.who === 'Fresher' ? 'Pick the year you graduated.' : 'Pick the year you will graduate.';
  } else {
    if (!f.experience) return 'Choose your total work experience.';
    if (!f.company.trim()) return 'Add your current or last company.';
  }
  return '';
}

function Register() {
  const navigate = useNavigate();
  const [f, setF] = useState(blank);
  const [message, setMessage] = useState(null);
  const [busy, setBusy] = useState(false);
  const set = (key) => (value) => {
    setMessage(null);
    setF((old) => {
      const next = { ...old, [key]: value };
      if (key === 'who' && old.who !== value) next.year = ''; // the year choices differ
      return next;
    });
  };
  const text = (key) => (e) => set(key)(e.target.value);
  const student = isStudentLike(f.who);
  const nameRequired = needsCollegeName(f.university);

  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    const gap = missing(f);
    if (gap) return setMessage({ tone: 'error', text: gap });
    const details = student
      ? { who: f.who, university: f.university, collegeName: f.collegeName, degree: f.degree, branch: f.branch, year: f.year, cgpa: f.cgpa, roll: f.roll, city: f.city }
      : { who: f.who, experience: f.experience, company: f.company, role: f.role, notice: f.notice, degree: f.degree, branch: f.branch, city: f.city };
    const profile = withSummary(Object.fromEntries(Object.entries(details).map(([k, v]) => [k, String(v).trim()]).filter(([, v]) => v)));
    setBusy(true);
    const result = await registerCandidate({
      name: f.name,
      email: f.email,
      mobile: f.mobile,
      password: f.password,
      agreed: f.agreed,
      profile,
    });
    setBusy(false);
    if (result.error) return setMessage({ tone: 'error', text: result.error });
    if (result.confirm) {
      navigate('/careers/login', {
        state: {
          tone: 'success',
          info: `Almost done: we sent a confirmation link to ${result.confirm}. Open it, then sign in here with your email and password.`,
        },
      });
    }
  };

  return (
    <form onSubmit={submit} noValidate>
      <h1 className="auth-title">Create your candidate account</h1>
      <p className="auth-sub">Apply for roles, take your online test and follow every step of your application.</p>

      <Choices
        label="I am"
        required
        value={f.who}
        onChange={set('who')}
        options={[
          ['Student', 'Student'],
          ['Fresher', 'Fresh graduate'],
          ['Experienced', 'Working professional'],
        ]}
      />

      {student ? (
        <section className="auth-section" aria-labelledby="edu-title">
          <h2 id="edu-title" className="auth-section-title">
            Education
          </h2>
          <Field id="university" label="College or university" required>
            <Select id="university" required value={f.university} onChange={text('university')} placeholder="Choose your college or university" groups={collegeChoices} />
          </Field>
          {f.university ? (
            <Field
              id="college-name"
              label="College name"
              required={nameRequired}
              optional={!nameRequired}
              hint={nameRequired ? 'With the city, for example: Government Polytechnic, Warangal.' : 'Only if you study at a college affiliated to this university.'}
            >
              <TextInput id="college-name" hint value={f.collegeName} onChange={text('collegeName')} required={nameRequired} autoComplete="organization" />
            </Field>
          ) : null}
          <Field id="degree" label="Degree or course" required>
            <Select id="degree" required value={f.degree} onChange={text('degree')} placeholder="Choose your degree" groups={degrees} />
          </Field>
          <Field id="branch" label="Branch or specialisation" required>
            <Select id="branch" required value={f.branch} onChange={text('branch')} placeholder="Choose your branch" groups={branches} />
          </Field>
          <Choices
            label={f.who === 'Fresher' ? 'Year you graduated' : 'Year you will graduate'}
            required
            value={f.year}
            onChange={set('year')}
            options={graduationYears(f.who)}
          />
          <Field id="cgpa" label="CGPA or percentage" optional>
            <TextInput id="cgpa" value={f.cgpa} onChange={text('cgpa')} placeholder="For example: 8.2 CGPA or 76%" />
          </Field>
          <Field id="roll" label="Roll or registration number" optional>
            <TextInput id="roll" value={f.roll} onChange={text('roll')} placeholder="As on your college ID" autoCapitalize="characters" />
          </Field>
        </section>
      ) : (
        <section className="auth-section" aria-labelledby="work-title">
          <h2 id="work-title" className="auth-section-title">
            Work
          </h2>
          <Choices label="Total work experience" required value={f.experience} onChange={set('experience')} options={experiences} />
          <Field id="company" label="Current or last company" required>
            <TextInput id="company" required value={f.company} onChange={text('company')} autoComplete="organization" />
          </Field>
          <Field id="job-role" label="Current or last role" optional>
            <TextInput id="job-role" value={f.role} onChange={text('role')} placeholder="For example: Senior fitter" autoComplete="organization-title" />
          </Field>
          <Choices label="Notice period" optional value={f.notice} onChange={set('notice')} options={noticePeriods} />
          <Field id="degree" label="Highest qualification" optional>
            <Select id="degree" value={f.degree} onChange={text('degree')} placeholder="Choose your degree" groups={degrees} />
          </Field>
          <Field id="branch" label="Branch or specialisation" optional>
            <Select id="branch" value={f.branch} onChange={text('branch')} placeholder="Choose your branch" groups={branches} />
          </Field>
        </section>
      )}

      <section className="auth-section" aria-labelledby="you-title">
        <h2 id="you-title" className="auth-section-title">
          Your details
        </h2>
        <Field id="full-name" label="Full name" required hint="As on your ID.">
          <TextInput id="full-name" hint required value={f.name} onChange={text('name')} autoComplete="name" />
        </Field>
        <Field id="email" label="Email" required hint="You sign in with this email. We send the confirmation link here.">
          <TextInput id="email" hint required type="email" value={f.email} onChange={text('email')} autoComplete="email" autoCapitalize="none" spellCheck="false" />
        </Field>
        <Field id="mobile" label="Mobile number" required>
          <TextInput id="mobile" required type="tel" value={f.mobile} onChange={text('mobile')} autoComplete="tel" placeholder="+91 98765 43210" />
        </Field>
        <Field id="city" label="Current city" optional>
          <TextInput id="city" value={f.city} onChange={text('city')} autoComplete="address-level2" />
        </Field>
        <Field id="new-password" label="Password" required hint="At least 8 characters.">
          <PasswordInput id="new-password" hint required name="new-password" autoComplete="new-password" value={f.password} onChange={text('password')} />
        </Field>
        <Checkbox top checked={f.agreed} onChange={set('agreed')}>
          I agree that Zebrold IHL may keep these details to process my applications, as described in the{' '}
          <OutLink href={PRIVACY_URL}>Privacy Statement</OutLink>.
        </Checkbox>
      </section>

      <Message message={message} />
      <SubmitButton busy={busy} busyText="Creating account…">
        Create account
      </SubmitButton>
      <p className="auth-switch">
        Already have an account?{' '}
        <Link to="/careers/login" className="auth-link">
          Sign in
        </Link>
      </p>
    </form>
  );
}
