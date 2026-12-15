// Colleagues in the portal sidebar, from the staff directory, with live online status. Opens a chat with them.
import { Link } from 'react-router-dom';
import { useSession } from '../../lib/auth.js';
import { loadPeople, useLive } from '../../lib/live.js';
import { useOnline } from '../../lib/presence.js';
import { initials } from './ui.jsx';

// scope: 'department' (same department as me), or a list of roles.
export function SidebarPeople({ scope = 'department', linkStyle, avatarStyle, limit = 5 }) {
  const me = useSession();
  const online = useOnline();
  const { data } = useLive(loadPeople, ['profiles'], []);
  if (!me || !data) return null;

  const people = data
    .filter((p) => p.id !== me.id && p.active)
    .filter((p) => (Array.isArray(scope) ? scope.includes(p.role) : !me.department || p.department === me.department))
    .sort((a, b) => (online[b.id] === 'active') - (online[a.id] === 'active') || (online[b.id] ? 1 : 0) - (online[a.id] ? 1 : 0))
    .slice(0, limit);

  if (!people.length) {
    return <div style={{ ...linkStyle, color: '#CDBBBE', fontSize: '13px' }}>No colleagues added yet</div>;
  }
  return people.map((p) => (
    <Link key={p.id} to={`/chat?with=${p.id}`} style={linkStyle} title={p.title || p.role}>
      <span style={avatarStyle}>
        {initials(p.full_name)}
        <span
          style={{
            position: 'absolute',
            right: '-3px',
            bottom: '-3px',
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            border: '2px solid #C9475A',
            background: online[p.id] === 'active' ? '#2BAC76' : '#9A9A9A',
          }}
        />
      </span>
      <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.full_name || p.email}</span>
    </Link>
  ));
}
