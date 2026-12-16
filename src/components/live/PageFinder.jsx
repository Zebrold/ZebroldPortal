// The search boxes in the portal frames: type part of a page name, then pick it or press Enter.
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { portals } from '../../routes.js';
import { useCareerSteps } from '../../lib/careerSteps.jsx';
import { colors } from './ui.jsx';

export function PageFinder({ portal, label, placeholder, style }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [pick, setPick] = useState(0);
  const { shows } = useCareerSteps();

  const pages = useMemo(() => {
    const list = portals[portal].pages
      .filter((p) => p.slug !== 'menu' && (portal !== 'careers' || shows(p.slug)))
      .map((p) => ({ title: p.title, to: `/${portal}/${p.slug}` }));
    if (portal !== 'careers') list.push({ title: 'Team chat', to: '/chat' });
    return list;
  }, [portal, shows]);

  const q = query.trim().toLowerCase();
  const matches = q
    ? pages.filter((p) => p.title.toLowerCase().includes(q) || p.to.includes(q.replace(/\s+/g, '-'))).slice(0, 8)
    : [];

  const go = (page) => {
    if (!page) return;
    setQuery('');
    setOpen(false);
    navigate(page.to);
  };

  return (
    <span style={{ position: 'relative', flex: '1', display: 'flex', minWidth: '0' }}>
      <input
        aria-label={label}
        placeholder={placeholder}
        value={query}
        role="combobox"
        aria-expanded={open && matches.length > 0}
        aria-autocomplete="list"
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
          setPick(0);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') setPick((i) => Math.min(i + 1, matches.length - 1));
          else if (e.key === 'ArrowUp') setPick((i) => Math.max(i - 1, 0));
          else if (e.key === 'Enter') go(matches[pick]);
          else if (e.key === 'Escape') {
            setQuery('');
            setOpen(false);
          } else return;
          e.preventDefault();
        }}
        style={{ ...style, width: '100%', minWidth: '0' }}
      />
      {open && q ? (
        <span
          role="listbox"
          style={{
            position: 'absolute',
            top: 'calc(100% + 10px)',
            left: '-30px',
            right: '-14px',
            minWidth: '240px',
            background: '#2A0F14',
            border: '1px solid rgba(255,255,255,0.14)',
            borderRadius: '10px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.45)',
            padding: '6px',
            zIndex: '40',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {matches.length ? (
            matches.map((page, i) => (
              <span
                key={page.to}
                role="option"
                aria-selected={i === pick}
                onMouseDown={(e) => {
                  e.preventDefault();
                  go(page);
                }}
                onMouseEnter={() => setPick(i)}
                style={{
                  padding: '8px 10px',
                  borderRadius: '7px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  color: colors.text,
                  background: i === pick ? 'rgba(255,255,255,0.1)' : 'transparent',
                }}
              >
                {page.title}
              </span>
            ))
          ) : (
            <span style={{ padding: '8px 10px', fontSize: '14px', color: colors.muted }}>No page called “{query.trim()}”</span>
          )}
        </span>
      ) : null}
    </span>
  );
}
