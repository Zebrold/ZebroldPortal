// The frame and form parts every sign-in page shares (staff, Careers, activation, password reset).
import '@fontsource-variable/inter';
import './auth.css';
import { useEffect, useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { media } from '../assets/media.js';
import { clearNotice } from '../lib/auth.js';

export const PRIVACY_URL = 'https://www.zebrold.de/privacy-policy';
export const LEGAL_NOTICE_URL = 'https://www.zebrold.de/legal-notice';

// The faint stars on the welcome half, in percent of its width and height.
const stars = [
  [77.9, 17.9, 0.55],
  [13.6, 21.9, 0.45],
  [31.7, 64, 0.35],
  [85, 72, 0.45],
  [47.8, 84, 0.3],
  [17.6, 88, 0.35],
  [62, 38, 0.2],
  [92, 46, 0.25],
];

export const staffWelcome = {
  title: 'Welcome Back.',
  lines: [
    'We hope you have a focused, productive, and impactful day ahead.',
    'Every piece of work, thoughtful decision, and collaboration here moves our shared vision forward.',
    'Sign in to pick up right where you left off and do your best work.',
  ],
};

export const newStaffWelcome = {
  title: 'Welcome to Zebrold IHL.',
  lines: [
    'We are glad to have you with us.',
    'HR or IT has added your work email. Choose your password and your own portal opens with the role they gave you.',
    'You only do this once. After that, sign in with your work email or your Zebrold ID.',
  ],
};

export const careersWelcome = {
  title: 'Start your career here.',
  lines: [
    'Help us design and build ultra high-speed intelligent rolling stock, signalling and digital rail systems.',
    'One candidate account to apply, take your online test, follow every review, accept your offer and get your Employee ID.',
    'Students, fresh graduates and working professionals are all welcome.',
  ],
};

/** Sets the browser tab's title. */
export function usePageTitle(title) {
  useEffect(() => {
    document.title = `${title} · Zebrold IHL`;
  }, [title]);
}

/**
 * The two halves: welcome on the left (a band on top on phones) and the form on the right, with the company line
 * at the bottom. `home` is where the logo leads; `footer` adds links at the bottom right; `long` keeps space under
 * a form taller than the window.
 */
export function AuthShell({ welcome = staffWelcome, tag, home = '/', footer, long, children }) {
  return (
    <div className="auth">
      <div className="auth-panel">
        <main className="auth-main">
          <div className={long ? 'auth-form auth-form-long' : 'auth-form'}>{children}</div>
        </main>
        <footer className="auth-footer">
          <span>© {new Date().getFullYear()} Zebrold International Holdings Limited</span>
          {footer ? <span className="auth-footer-links">{footer}</span> : null}
        </footer>
      </div>
      <aside className="auth-welcome">
        {stars.map(([x, y, o]) => (
          <span key={`${x}-${y}`} className="auth-star" style={{ left: `${x}%`, top: `${y}%`, opacity: o }} aria-hidden="true" />
        ))}
        <Link to={home} className="auth-brand" aria-label="Zebrold IHL">
          <span className="auth-brand-tile">
            <img src={media.zebroldLogo} alt="" />
          </span>
          <span className="auth-brand-name">ZEBROLD IHL</span>
          {tag ? <span className="auth-brand-tag">{tag}</span> : null}
        </Link>
        <div className="auth-welcome-text">
          <p className="auth-welcome-title">{welcome.title}</p>
          {welcome.lines.map((line, i) => (
            <p key={line} className={`auth-l${i + 1}`}>
              {line}
            </p>
          ))}
        </div>
      </aside>
    </div>
  );
}

/** A labelled field. `aside` sits at the right of the label (for example "Forgot password?"). */
export function Field({ id, label, required, optional, aside, hint, children }) {
  return (
    <div className="auth-field">
      <div className="auth-label-row">
        <label htmlFor={id} className="auth-label">
          {label}
          {required ? (
            <span className="auth-req" aria-hidden="true">
              *
            </span>
          ) : null}
          {optional ? <span className="auth-optional"> (optional)</span> : null}
        </label>
        {aside}
      </div>
      {children}
      {hint ? (
        <div className="auth-hint" id={`${id}-hint`}>
          {hint}
        </div>
      ) : null}
    </div>
  );
}

export function TextInput({ required, hint, id, ...props }) {
  return (
    <input
      id={id}
      className="auth-input"
      aria-required={required || undefined}
      aria-describedby={hint ? `${id}-hint` : undefined}
      {...props}
    />
  );
}

const eye = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);
const eyeOff = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10.6 5.1A10.4 10.4 0 0 1 12 5c6.4 0 10 7 10 7a17.6 17.6 0 0 1-2.4 3.3M6.6 6.6C3.7 8.5 2 12 2 12s3.6 7 10 7a9.7 9.7 0 0 0 5.4-1.6" />
    <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    <path d="m2 2 20 20" />
  </svg>
);

/** A password box with a show/hide button. */
export function PasswordInput({ id, hint, required, ...props }) {
  const [shown, setShown] = useState(false);
  return (
    <div className="auth-password">
      <input
        id={id}
        type={shown ? 'text' : 'password'}
        className="auth-input"
        aria-required={required || undefined}
        aria-describedby={hint ? `${id}-hint` : undefined}
        autoCapitalize="none"
        spellCheck="false"
        {...props}
      />
      <button
        type="button"
        className="auth-eye"
        onClick={() => setShown(!shown)}
        aria-label={shown ? 'Hide password' : 'Show password'}
        aria-pressed={shown}
        aria-controls={id}
      >
        {shown ? eyeOff : eye}
      </button>
    </div>
  );
}

/** A drop-down. `groups` is [{ group, items }] or a plain list of strings. */
export function Select({ id, value, onChange, placeholder, groups, required }) {
  const plain = groups.length && typeof groups[0] === 'string';
  return (
    <select id={id} className="auth-select" value={value} onChange={onChange} aria-required={required || undefined}>
      <option value="">{placeholder}</option>
      {plain
        ? groups.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))
        : groups.map(({ group, items }) => (
            <optgroup key={group} label={group}>
              {items.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </optgroup>
          ))}
    </select>
  );
}

/** One choice out of a few, as buttons. */
export function Choices({ label, required, optional, options, value, onChange }) {
  const id = useId();
  return (
    <div className="auth-field" role="group" aria-labelledby={id}>
      <div className="auth-label-row">
        <span id={id} className="auth-label">
          {label}
          {required ? (
            <span className="auth-req" aria-hidden="true">
              *
            </span>
          ) : null}
          {optional ? <span className="auth-optional"> (optional)</span> : null}
        </span>
      </div>
      <div className="auth-chips">
        {options.map((option) => {
          const [key, text] = Array.isArray(option) ? option : [option, option];
          return (
            <button key={key} type="button" className="auth-chip" aria-pressed={value === key} onClick={() => onChange(value === key && optional ? '' : key)}>
              {text}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function Checkbox({ checked, onChange, top, children }) {
  return (
    <label className={`auth-check${top ? ' auth-check-top' : ''}`}>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span>{children}</span>
    </label>
  );
}

const chevron = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m9 6 6 6-6 6" />
  </svg>
);

export function SubmitButton({ busy, busyText, chevron: withChevron, children }) {
  return (
    <button type="submit" className="auth-button" disabled={busy} aria-busy={busy || undefined}>
      {busy ? busyText : children}
      {withChevron && !busy ? chevron : null}
    </button>
  );
}

/** { tone: 'error' | 'info' | 'success', text, link?: { to, label } } */
export function Message({ message }) {
  if (!message) return null;
  return (
    <div role={message.tone === 'error' ? 'alert' : 'status'} className={`auth-message auth-message-${message.tone}`}>
      {message.text}
      {message.link ? (
        <>
          <br />
          <Link to={message.link.to} className="auth-link" onClick={clearNotice}>
            {message.link.label}
          </Link>
        </>
      ) : null}
    </div>
  );
}

/** A link to a page outside the portal, opened in a new tab. */
export function OutLink({ href, children }) {
  return (
    <a href={href} className="auth-link" target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}
