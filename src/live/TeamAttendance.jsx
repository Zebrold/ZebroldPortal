// Who is in, for HR and executives (everyone) or managers (their team): clock-ins and approved leave for a day.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PortalFrame } from '../components/live/PortalFrame.jsx';
import { Avatar, Card, Empty, Field, Grid, Input, Loading, Message, Pill, Row, Select, Stat, colors, fmtTime } from '../components/live/ui.jsx';
import { useSession } from '../lib/auth.js';
import { loadPeople, must, useLive } from '../lib/live.js';
import { useOnline } from '../lib/presence.js';
import { supabase } from '../lib/supabase.js';
import { hours, indiaToday, td, th, worked } from './Attendance.jsx';
import { PendingLeave } from './Approvals.jsx';

export default function TeamAttendance({ portal, active, title }) {
  const me = useSession();
  const online = useOnline();
  const [day, setDay] = useState(indiaToday());
  const [dept, setDept] = useState('');
  const { data, error, loading } = useLive(
    async () => {
      const [people, rows, leave] = await Promise.all([
        loadPeople(),
        must(supabase.from('attendance').select('*').eq('day', day)),
        must(supabase.from('leave_requests').select('user_id, kind').eq('status', 'approved').lte('start_date', day).gte('end_date', day)),
      ]);
      return { people, rows, leave };
    },
    ['attendance', 'leave_requests', 'profiles'],
    [day],
  );

  const everyone = me.role === 'hr' || me.role === 'executive';
  const people = (data?.people || []).filter((p) => p.active && p.id !== me.id && (everyone || p.manager_id === me.id));
  const departments = [...new Set(people.map((p) => p.department).filter(Boolean))].sort();
  const shown = people.filter((p) => !dept || p.department === dept);
  const att = Object.fromEntries((data?.rows || []).map((r) => [r.user_id, r]));
  const off = Object.fromEntries((data?.leave || []).map((r) => [r.user_id, r.kind]));
  const statusOf = (p) => (att[p.id] ? (att[p.id].clock_out ? 'Clocked out' : 'In') : off[p.id] ? 'On leave' : 'Not in');
  const count = (s) => shown.filter((p) => statusOf(p) === s).length;

  return (
    <PortalFrame
      portal={portal}
      active={active}
      title={title}
      icon="clock"
      subtitle={everyone ? 'Clock-ins and approved leave across the company, updating live.' : 'Clock-ins and approved leave for the people who report to you, updating live.'}
    >
      <Row gap={12} align="flex-end">
        <Field label="Day" style={{ width: '180px' }}>
          <Input type="date" value={day} max={indiaToday()} onChange={(e) => e.target.value && setDay(e.target.value)} />
        </Field>
        {departments.length > 1 ? (
          <Field label="Department" style={{ width: '240px' }}>
            <Select value={dept} onChange={(e) => setDept(e.target.value)}>
              <option value="">All departments</option>
              {departments.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </Select>
          </Field>
        ) : null}
      </Row>
      <Grid>
        <Stat label="In now or today" value={`${count('In') + count('Clocked out')} of ${shown.length}`} tone="green" note={day === indiaToday() ? `${count('In')} still clocked in` : ''} />
        <Stat label="On leave" value={count('On leave')} />
        <Stat label="Not in" value={count('Not in')} tone="amber" />
      </Grid>
      {portal !== 'executive' ? <PendingLeave compact /> : null}
      <Card title="People">
        <Message>{error}</Message>
        {loading ? <Loading /> : null}
        {data && !shown.length ? (
          <Empty>
            {everyone ? 'No staff accounts yet. Add people under Employee Credentials.' : 'Nobody reports to you yet. HR or IT sets your team.'}
          </Empty>
        ) : null}
        {shown.length ? (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px', minWidth: '560px' }}>
              <thead>
                <tr style={{ color: colors.muted, textAlign: 'left' }}>
                  <th style={th}>Person</th>
                  <th style={th}>Department</th>
                  <th style={th}>Status</th>
                  <th style={th}>In</th>
                  <th style={th}>Out</th>
                  <th style={th}>Worked</th>
                </tr>
              </thead>
              <tbody>
                {shown
                  .sort((a, b) => ['In', 'Clocked out', 'On leave', 'Not in'].indexOf(statusOf(a)) - ['In', 'Clocked out', 'On leave', 'Not in'].indexOf(statusOf(b)))
                  .map((p) => {
                    const r = att[p.id];
                    const s = statusOf(p);
                    return (
                      <tr key={p.id} style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                        <td style={td}>
                          <Link to={`/chat?with=${p.id}`} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: colors.text, textDecoration: 'none' }} title="Message">
                            <Avatar name={p.full_name} size={30} />
                            <span>
                              <strong>{p.full_name}</strong>
                              {online[p.id] === 'active' ? <span style={{ color: colors.green, fontSize: '12px' }}> · online</span> : null}
                            </span>
                          </Link>
                        </td>
                        <td style={td}>{p.department || '—'}</td>
                        <td style={td}>
                          <Pill tone={s === 'In' ? 'green' : s === 'Not in' ? 'amber' : 'grey'}>{s === 'On leave' ? off[p.id] : s}</Pill>
                        </td>
                        <td style={td}>{r ? fmtTime(r.clock_in) : ''}</td>
                        <td style={td}>{r?.clock_out ? fmtTime(r.clock_out) : ''}</td>
                        <td style={td}>{r ? hours(worked(r)) : ''}</td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        ) : null}
      </Card>
    </PortalFrame>
  );
}
