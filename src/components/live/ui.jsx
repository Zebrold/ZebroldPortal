// Small building blocks for the live (database-backed) parts of the portal, in the design's own styles.
import { useEffect, useState } from 'react';

export const colors = {
  text: '#F5ECEE',
  muted: '#B9A6AA',
  soft: '#CDBBBE',
  faint: '#9C878B',
  brand: '#7B2D36',
  accent: '#C9475A',
  pink: '#F2B8C1',
  line: 'rgba(255,255,255,0.12)',
  green: '#5FD49B',
  amber: '#F2C14E',
  red: '#F38B99',
};

export const card = {
  background: 'linear-gradient(125deg, rgba(123,45,54,0.42), rgba(164,74,85,0.16))',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: '18px',
  boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
  padding: '16px 18px',
  minWidth: '0',
};
export const panel = {
  background: 'rgba(255,255,255,0.035)',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: '14px',
  padding: '16px',
  minWidth: '0',
};

export function Card({ title, aside, children, style }) {
  return (
    <section style={{ ...card, ...style }}>
      {title || aside ? (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '10px',
            flexWrap: 'wrap',
            marginBottom: '12px',
          }}
        >
          {title ? <h2 style={{ margin: '0', fontSize: '17px', fontWeight: '800', color: colors.text }}>{title}</h2> : <span />}
          {aside}
        </div>
      ) : null}
      {children}
    </section>
  );
}

export function Stat({ label, value, note, tone }) {
  return (
    <div style={card}>
      <div style={{ fontSize: '12px', color: colors.muted }}>{label}</div>
      <div style={{ fontSize: '24px', fontWeight: '700', marginTop: '6px' }}>{value}</div>
      {note ? (
        <div style={{ fontSize: '12px', fontWeight: '700', marginTop: '4px', color: toneColor(tone) || colors.muted }}>{note}</div>
      ) : null}
    </div>
  );
}

const toneColor = (tone) => ({ green: colors.green, amber: colors.amber, red: colors.red })[tone];

export function Grid({ min = 190, gap = 16, children, style }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(auto-fit, minmax(min(${min}px, 100%), 1fr))`, gap: `${gap}px`, ...style }}>
      {children}
    </div>
  );
}

export function Row({ children, gap = 8, wrap = true, align = 'center', justify, style }) {
  return (
    <div style={{ display: 'flex', alignItems: align, justifyContent: justify, gap: `${gap}px`, flexWrap: wrap ? 'wrap' : 'nowrap', ...style }}>
      {children}
    </div>
  );
}

const buttonBase = {
  height: '40px',
  padding: '0 16px',
  borderRadius: '8px',
  font: '700 14px Lato, sans-serif',
  cursor: 'pointer',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '8px',
  whiteSpace: 'nowrap',
  textDecoration: 'none',
  boxSizing: 'border-box',
};
const buttonKinds = {
  primary: { background: colors.brand, color: '#FFFFFF', border: '1px solid rgba(255,255,255,0.18)' },
  secondary: { background: 'transparent', color: colors.text, border: `1px solid ${colors.line}` },
  danger: { background: 'rgba(201,71,90,0.18)', color: colors.red, border: '1px solid rgba(201,71,90,0.4)' },
  good: { background: 'rgba(43,172,118,0.16)', color: colors.green, border: '1px solid rgba(43,172,118,0.4)' },
};
export function Button({ kind = 'primary', busy, disabled, children, style, small, ...rest }) {
  const off = disabled || busy;
  return (
    <button
      type="button"
      disabled={off}
      {...rest}
      style={{
        ...buttonBase,
        ...buttonKinds[kind],
        ...(small ? { height: '32px', padding: '0 12px', fontSize: '13px' } : null),
        opacity: off ? '0.6' : '1',
        cursor: busy ? 'wait' : off ? 'not-allowed' : 'pointer',
        ...style,
      }}
    >
      {busy ? 'Working…' : children}
    </button>
  );
}
export const buttonStyle = (kind = 'primary') => ({ ...buttonBase, ...buttonKinds[kind] });

export const inputStyle = {
  height: '42px',
  border: `1.5px solid ${colors.line}`,
  borderRadius: '8px',
  padding: '0 12px',
  font: '15px Lato, sans-serif',
  background: 'rgba(255,255,255,0.06)',
  color: colors.text,
  colorScheme: 'dark',
  boxSizing: 'border-box',
  width: '100%',
  minWidth: '0',
};

export function Field({ label, hint, children, style }) {
  const field = (
    <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px', fontWeight: '700', minWidth: '0', ...(hint ? null : style) }}>
      {label}
      {children}
    </label>
  );
  if (!hint) return field;
  // The hint sits outside the label, so screen readers announce the field by its label alone.
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0', ...style }}>
      {field}
      <span style={{ fontWeight: '400', color: colors.faint, fontSize: '12px' }}>{hint}</span>
    </div>
  );
}
export const Input = (props) => <input {...props} style={{ ...inputStyle, ...props.style }} />;
export const Select = ({ children, ...props }) => (
  <select {...props} style={{ ...inputStyle, ...props.style }}>
    {children}
  </select>
);
export const TextArea = (props) => (
  <textarea
    rows={3}
    {...props}
    style={{ ...inputStyle, height: 'auto', padding: '10px 12px', resize: 'vertical', lineHeight: '1.45', ...props.style }}
  />
);

const pillTones = {
  green: 'background: rgba(43,172,118,0.16); color: #5FD49B',
  amber: 'background: rgba(242,193,78,0.14); color: #F2C14E',
  red: 'background: rgba(201,71,90,0.18); color: #F38B99',
  grey: 'background: rgba(255,255,255,0.065); color: #CDBBBE',
};
export function Pill({ tone = 'grey', children }) {
  const [bg, fg] = pillTones[tone].split('; ').map((x) => x.split(': ')[1]);
  return (
    <span
      style={{
        fontSize: '11px',
        fontWeight: '700',
        padding: '4px 9px',
        borderRadius: '999px',
        whiteSpace: 'nowrap',
        background: bg,
        color: fg,
      }}
    >
      {children}
    </span>
  );
}

export function Message({ tone = 'error', children }) {
  if (!children) return null;
  const style =
    tone === 'error'
      ? { background: 'rgba(201,71,90,0.18)', color: colors.red }
      : tone === 'good'
        ? { background: 'rgba(43,172,118,0.16)', color: colors.green }
        : { background: 'rgba(255,255,255,0.065)', borderLeft: `3px solid ${colors.accent}`, color: colors.pink };
  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      style={{ padding: '10px 12px', borderRadius: '8px', fontSize: '13px', fontWeight: '700', lineHeight: '1.45', ...style }}
    >
      {children}
    </div>
  );
}

export function Empty({ children }) {
  return (
    <div
      style={{
        padding: '22px 16px',
        borderRadius: '12px',
        border: `1px dashed ${colors.line}`,
        color: colors.muted,
        fontSize: '14px',
        textAlign: 'center',
        lineHeight: '1.5',
      }}
    >
      {children}
    </div>
  );
}

export function Loading({ what = 'Loading' }) {
  return <div style={{ color: colors.muted, fontSize: '14px', padding: '12px 0' }}>{what}…</div>;
}

export function Avatar({ name = '', size = 34 }) {
  return (
    <span
      aria-hidden="true"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: '50%',
        background: 'rgba(255,255,255,0.065)',
        color: colors.pink,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: '900',
        fontSize: `${Math.round(size * 0.36)}px`,
        flex: 'none',
      }}
    >
      {initials(name)}
    </span>
  );
}

export const initials = (name = '') =>
  String(name)
    .replace(/^(dr|mr|mrs|ms)\.?\s+/i, '')
    .split(/[\s.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('') || '?';

/** A dialog over the page. Closes with Escape or the Close button. */
export function Dialog({ title, onClose, children, width = 560 }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  return (
    <div
      role="presentation"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      style={{
        position: 'fixed',
        inset: '0',
        background: 'rgba(10,3,5,0.72)',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: '6vh 12px',
        overflowY: 'auto',
        zIndex: '50',
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        style={{
          width: `min(${width}px, 100%)`,
          background: '#2A0F14',
          border: '1px solid rgba(255,255,255,0.12)',
          borderRadius: '16px',
          padding: '20px',
          boxSizing: 'border-box',
          color: colors.text,
          fontFamily: 'Lato, system-ui, sans-serif',
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
        }}
      >
        <Row justify="space-between" wrap={false}>
          <h2 style={{ margin: '0', fontSize: '19px', fontWeight: '800' }}>{title}</h2>
          <Button kind="secondary" small onClick={onClose}>
            Close
          </Button>
        </Row>
        {children}
      </div>
    </div>
  );
}

/** Runs an async action with a busy flag and a friendly error. */
export function useAction() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const run = async (fn) => {
    setBusy(true);
    setError('');
    try {
      const result = await fn();
      return result;
    } catch (e) {
      setError(String(e?.message || e).replace(/^.*?exception:\s*/i, ''));
      return undefined;
    } finally {
      setBusy(false);
    }
  };
  return { busy, error, setError, run };
}

export const fmtDate = (value, opts = { day: 'numeric', month: 'short', year: 'numeric' }) =>
  value ? new Date(value).toLocaleDateString('en-IN', opts) : '';
export const fmtTime = (value) =>
  value ? new Date(value).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) : '';
export const fmtDateTime = (value) => (value ? `${fmtDate(value, { day: 'numeric', month: 'short' })}, ${fmtTime(value)}` : '');
