// People and status: everyone on staff, who is online now, and a way to message them.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PortalFrame } from '../components/live/PortalFrame.jsx';
import { Avatar, Card, Empty, Grid, Input, Loading, Message, Row, Select, Stat, buttonStyle, colors } from '../components/live/ui.jsx';
import { roles, useSession } from '../lib/auth.js';
import { loadPeople, useLive } from '../lib/live.js';
import { useOnline } from '../lib/presence.js';

export default function People({ portal, active, title }) {
  const me = useSession();
  const online = useOnline();
  const [q, setQ] = useState('');
  const [dept, setDept] = useState('');
  const { data, error, loading } = useLive(loadPeople, ['profiles'], []);
  const people = (data || []).filter((p) => p.active);
  const departments = [...new Set(people.map((p) => p.department).filter(Boolean))].sort();
  const shown = people
    .filter((p) => !dept || p.department === dept)
    .filter((p) => `${p.full_name} ${p.title || ''} ${p.department || ''} ${p.email}`.toLowerCase().includes(q.trim().toLowerCase()))
    .sort((a, b) => (online[b.id] === 'active') - (online[a.id] === 'active') || a.full_name.localeCompare(b.full_name));

  return (
    <PortalFrame portal={portal} active={active} title={title} icon="people" subtitle="Everyone at Zebrold IHL, with who is online right now.">
      <Grid>
        <Stat label="People" value={people.length} />
        <Stat label="Online now" value={people.filter((p) => online[p.id] === 'active').length} tone="green" />
        <Stat label="Away" value={people.filter((p) => online[p.id] === 'away').length} />
      </Grid>
      <Row gap={10}>
        <Input aria-label="Search people" placeholder="Search by name, title or department" value={q} onChange={(e) => setQ(e.target.value)} style={{ maxWidth: '360px' }} />
        {departments.length > 1 ? (
          <Select aria-label="Department" value={dept} onChange={(e) => setDept(e.target.value)} style={{ width: 'auto' }}>
            <option value="">All departments</option>
            {departments.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </Select>
        ) : null}
      </Row>
      <Message>{error}</Message>
      {loading ? <Loading /> : null}
      {data && !shown.length ? <Empty>No one matches.</Empty> : null}
      <Grid min={260} gap={12}>
        {shown.map((p) => (
          <Card key={p.id} style={{ padding: '14px' }}>
            <Row gap={12} wrap={false}>
              <span style={{ position: 'relative' }}>
                <Avatar name={p.full_name} size={42} />
                <span
                  aria-label={online[p.id] || 'offline'}
                  style={{
                    position: 'absolute',
                    right: '-2px',
                    bottom: '-2px',
                    width: '11px',
                    height: '11px',
                    borderRadius: '50%',
                    border: '2px solid #3B1117',
                    background: online[p.id] === 'active' ? '#2BAC76' : online[p.id] === 'away' ? '#9A9A9A' : '#4A2A30',
                  }}
                />
              </span>
              <div style={{ minWidth: '0', flex: '1' }}>
                <strong style={{ display: 'block', fontSize: '15px' }}>
                  {p.full_name || p.email}
                  {p.id === me.id ? ' (you)' : ''}
                </strong>
                <div style={{ fontSize: '13px', color: colors.muted, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {[p.title || roles[p.role]?.label, p.department].filter(Boolean).join(' · ')}
                </div>
                <div style={{ fontSize: '12.5px', color: online[p.id] === 'active' ? colors.green : colors.faint }}>
                  {online[p.id] === 'active' ? 'Online' : online[p.id] === 'away' ? 'Away' : 'Offline'}
                </div>
              </div>
              {p.id !== me.id ? (
                <Link to={`/chat?with=${p.id}`} style={{ ...buttonStyle('secondary'), height: '34px', padding: '0 12px', fontSize: '13px' }}>
                  Message
                </Link>
              ) : null}
            </Row>
          </Card>
        ))}
      </Grid>
    </PortalFrame>
  );
}
