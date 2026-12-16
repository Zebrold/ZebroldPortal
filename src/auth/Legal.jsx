// /legal/terms and /legal/security: the pages the sign-in pages link to. They describe how this portal actually
// works; the company's Privacy Policy and Legal Notice are on zebrold.de.
import { Link, useNavigate } from 'react-router-dom';
import { media } from '../assets/media.js';
import { LEGAL_NOTICE_URL, OutLink, PRIVACY_URL, usePageTitle } from './AuthShell.jsx';

const UPDATED = '16 December 2026';

function LegalPage({ title, intro, children }) {
  usePageTitle(title);
  const navigate = useNavigate();
  const back = (e) => {
    if (window.history.length > 1) {
      e.preventDefault();
      navigate(-1);
    }
  };
  return (
    <div className="auth legal">
      <header className="legal-header">
        <Link to="/" className="legal-brand" aria-label="Zebrold IHL">
          <span className="auth-brand-tile">
            <img src={media.zebroldLogo} alt="" />
          </span>
          <span className="legal-brand-name">ZEBROLD IHL</span>
        </Link>
        <Link to="/" onClick={back} className="auth-link">
          Back
        </Link>
      </header>
      <main className="legal-main">
        <h1 className="legal-title">{title}</h1>
        <p className="legal-updated">Last updated {UPDATED}</p>
        <p className="legal-intro">{intro}</p>
        {children}
        <section>
          <h2>Contact</h2>
          <p>
            Questions about these pages, or a problem with your account: write to{' '}
            <a href="mailto:info@zebrold.de" className="auth-link">
              info@zebrold.de
            </a>
            . The company&apos;s <OutLink href={PRIVACY_URL}>Privacy Policy</OutLink> and{' '}
            <OutLink href={LEGAL_NOTICE_URL}>Legal Notice</OutLink> are on zebrold.de.
          </p>
        </section>
      </main>
      <footer className="auth-footer legal-footer">
        <span>© {new Date().getFullYear()} Zebrold International Holdings Limited</span>
      </footer>
    </div>
  );
}

export function Terms() {
  return (
    <LegalPage
      title="Enterprise Terms of Service"
      intro="These terms apply to everyone who uses the Zebrold IHL portal at workspace.zebrold.de: Zebrold IHL staff and candidates who apply for a role."
    >
      <section>
        <h2>Your account</h2>
        <ul>
          <li>Your account is for you alone. Do not share your password, and do not let anyone else work in your account.</li>
          <li>
            Choose &ldquo;Keep me signed in&rdquo; only on a computer or phone you trust. On a shared computer, sign out when you
            finish.
          </li>
          <li>If you think someone else has used your account, change your password and tell IT straight away.</li>
        </ul>
      </section>
      <section>
        <h2>For staff</h2>
        <ul>
          <li>Use the portal for your work at Zebrold IHL.</li>
          <li>
            What you see in the portal, such as colleagues&apos; details, attendance, leave, tasks and hiring, is confidential. Keep
            it inside Zebrold IHL.
          </li>
          <li>Your role decides which pages you can open. HR, IT or an executive sets it and can change it.</li>
          <li>When you leave Zebrold IHL, your account is switched off and you can no longer sign in.</li>
        </ul>
      </section>
      <section>
        <h2>For candidates</h2>
        <ul>
          <li>Give true and complete details about yourself, your studies and your work. You can correct them under My Profile.</li>
          <li>Online tests must be your own work. The time limit is kept by the server.</li>
          <li>Documents you upload are seen only by you and Zebrold IHL&apos;s HR team.</li>
          <li>An offer is made, accepted or declined through your Application Status page.</li>
        </ul>
      </section>
      <section>
        <h2>Records</h2>
        <p>
          The portal keeps a record of what is done in it, with the time and the person: for example clocking in and out, leave
          requests and decisions, task changes and every step of an application.
        </p>
      </section>
      <section>
        <h2>Changes</h2>
        <p>Zebrold IHL may update these terms. The current version is always on this page.</p>
      </section>
    </LegalPage>
  );
}

export function Security() {
  return (
    <LegalPage
      title="Security Governance"
      intro="How the Zebrold IHL portal protects your account and the information in it."
    >
      <section>
        <h2>Signing in</h2>
        <ul>
          <li>Passwords are stored only as secure hashes. Nobody at Zebrold IHL can read your password.</li>
          <li>A new account works only after its email address is confirmed through a link sent to it.</li>
          <li>
            Signing in with a Zebrold ID stops for 15 minutes after 5 wrong passwords, and for everyone for a few minutes if
            there are many wrong passwords at once.
          </li>
          <li>Staff and candidates sign in on separate pages, and each opens only its own portal.</li>
        </ul>
      </section>
      <section>
        <h2>Who can see what</h2>
        <ul>
          <li>
            Every request is checked by the database itself against the person&apos;s role, so a page cannot show data its
            reader may not see.
          </li>
          <li>Candidates see only their own applications. HR&apos;s review notes and test answer keys are never sent to candidates.</li>
          <li>Only HR, IT and executives can add people or change roles, and only an executive can make someone an executive.</li>
          <li>An account that is switched off is signed out and cannot sign in again.</li>
        </ul>
      </section>
      <section>
        <h2>Documents and data</h2>
        <ul>
          <li>
            Candidates&apos; documents are kept in private storage. Only the candidate and HR can open them, through links that
            stop working after two minutes.
          </li>
          <li>
            The portal&apos;s data is held with Supabase in the Mumbai (India) region, encrypted in transit (HTTPS) and at rest.
          </li>
          <li>The portal asks search engines not to list any of its pages.</li>
        </ul>
      </section>
      <section>
        <h2>Reporting a problem</h2>
        <p>
          If you notice something wrong, such as a page showing information that is not meant for you, tell IT or write to
          info@zebrold.de straight away.
        </p>
      </section>
    </LegalPage>
  );
}
