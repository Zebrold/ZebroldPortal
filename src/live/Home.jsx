// Each staff portal's dashboard, live: today's clock card, work waiting for the person, who is online, and
// for HR, IT and executives the numbers they look after. Everything updates as it changes.
import { Link } from 'react-router-dom';
import { PortalFrame } from '../components/live/PortalFrame.jsx';
import { Avatar, Card, Empty, Grid, Loading, Message, Pill, Row, Stat, colors, fmtDate } from '../components/live/ui.jsx';
import { useSession } from '../lib/auth.js';
import { loadPeople, must, useLive } from '../lib/live.js';
import { useOnline } from '../lib/presence.js';
import { supabase } from '../lib/supabase.js';
import { portals } from '../routes.js';
import { PendingLeave } from './Approvals.jsx';
import { ClockCard, indiaToday } from './Attendance.jsx';
import { range, statusLabel, statusTone } from './Leave.jsx';
import { stageName } from './hiring.js';
import { statusName } from './Tasks.jsx';

const greeting = () => {
  const h = Number(new Date().toLocaleString('en-GB', { hour: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' }));
  return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
};

const pageLink = (portal, slug) => (portals[portal].pages.some((p) => p.slug === slug) ? `/${portal}/${slug}` : null);

export default function Home({ portal, active, title }) {
  const me = useSession();
  const first = (me?.name || '').split(/\s+/)[0];
  const oversees = ['manager', 'hr', 'executive'].includes(me?.role);
  return (
    <PortalFrame
      portal={portal}
      active={active}
      title={title}
      icon="home"
      subtitle={`${greeting()}, ${first}. ${fmtDate(new Date(), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}.`}
    >
      <Grid min={320} gap={20}>
        <ClockCard compact />
        <OnlineNow portal={portal} />
      </Grid>
      {portal === 'hr' ? <HiringNumbers /> : null}
      {['hr', 'it', 'executive'].includes(portal) ? <StaffNumbers portal={portal} /> : null}
      <Grid min={360} gap={20}>
        <MyTasks portal={portal} />
        <MyLeave portal={portal} />
      </Grid>
      {oversees ? <PendingLeave compact /> : null}
    </PortalFrame>
  );
}

function OnlineNow({ portal }) {
  const online = useOnline();
  const me = useSession();
  const { data, error } = useLive(loadPeople, ['profiles'], []);
  const here = (data || []).filter((p) => p.active && online[p.id] && p.id !== me?.id);
  const link = portal === 'employee' || portal === 'manager' ? `/${portal}/people` : '/chat';
  return (
    <Card
      title={`Online now${data ? ` (${here.length})` : ''}`}
      aside={
        <Link to={link} style={{ color: colors.pink, fontWeight: '700', fontSize: '13.5px' }}>
          {link === '/chat' ? 'Open chat' : 'Everyone'}
        </Link>
      }
    >
      <Message>{error}</Message>
      {data && !here.length ? <Empty>Nobody else is online right now.</Empty> : null}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {here.slice(0, 6).map((p) => (
          <Link key={p.id} to={`/chat?with=${p.id}`} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: colors.text, textDecoration: 'none' }}>
            <span style={{ position: 'relative' }}>
              <Avatar name={p.full_name} size={32} />
              <span
                style={{
                  position: 'absolute',
                  right: '-2px',
                  bottom: '-2px',
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  border: '2px solid #3B1117',
                  background: online[p.id] === 'away' ? '#9A9A9A' : '#2BAC76',
                }}
              />
            </span>
            <span style={{ minWidth: '0', flex: '1' }}>
              <strong style={{ fontSize: '14px' }}>{p.full_name}</strong>
              <span style={{ display: 'block', fontSize: '12.5px', color: colors.muted, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {[p.title, p.department].filter(Boolean).join(' · ')}
              </span>
            </span>
            <span style={{ fontSize: '12px', color: colors.faint }}>{online[p.id] === 'away' ? 'Away' : 'Active'}</span>
          </Link>
        ))}
        {here.length > 6 ? <span style={{ fontSize: '13px', color: colors.muted }}>and {here.length - 6} more</span> : null}
      </div>
    </Card>
  );
}

function MyTasks({ portal }) {
  const me = useSession();
  const { data, error, loading } = useLive(
    () =>
      must(
        supabase
          .from('tasks')
          .select('id, title, status, priority, due_date, project')
          .eq('assignee_id', me.id)
          .neq('status', 'done')
          .order('due_date', { ascending: true, nullsFirst: false })
          .limit(20),
      ),
    ['tasks'],
    [me.id],
  );
  const link = pageLink(portal, 'tasks');
  const today = indiaToday();
  return (
    <Card
      title={`My open tasks${data ? ` (${data.length}${data.length === 20 ? '+' : ''})` : ''}`}
      aside={
        link ? (
          <Link to={link} style={{ color: colors.pink, fontWeight: '700', fontSize: '13.5px' }}>
            Task board
          </Link>
        ) : null
      }
    >
      <Message>{error}</Message>
      {loading ? <Loading /> : null}
      {data && !data.length ? <Empty>No open tasks. Tasks your manager gives you appear here straight away.</Empty> : null}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {(data || []).slice(0, 6).map((t) => {
          const late = t.due_date && t.due_date < today;
          return (
            <Row key={t.id} justify="space-between" wrap={false} style={{ padding: '10px 12px', borderRadius: '10px', background: 'rgba(255,255,255,0.045)' }}>
              <span style={{ minWidth: '0' }}>
                <strong style={{ fontSize: '14px', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.title}</strong>
                <span style={{ fontSize: '12.5px', color: late ? colors.red : colors.muted }}>
                  {[t.project, t.due_date ? `${late ? 'was due' : 'due'} ${fmtDate(t.due_date, { day: 'numeric', month: 'short' })}` : '', t.priority !== 'normal' ? t.priority : ''].filter(Boolean).join(' · ') ||
                    'No due date'}
                </span>
              </span>
              <Pill tone={t.status === 'todo' ? 'grey' : 'amber'}>{statusName[t.status]}</Pill>
            </Row>
          );
        })}
      </div>
    </Card>
  );
}

function MyLeave({ portal }) {
  const me = useSession();
  const today = indiaToday();
  const { data, error } = useLive(
    () =>
      must(
        supabase
          .from('leave_requests')
          .select('*')
          .eq('user_id', me.id)
          .in('status', ['pending', 'approved'])
          .gte('end_date', today)
          .order('start_date')
          .limit(5),
      ),
    ['leave_requests'],
    [me.id, today],
  );
  const link = pageLink(portal, 'time-off');
  return (
    <Card
      title="My upcoming leave"
      aside={
        link ? (
          <Link to={link} style={{ color: colors.pink, fontWeight: '700', fontSize: '13.5px' }}>
            Request leave
          </Link>
        ) : null
      }
    >
      <Message>{error}</Message>
      {data && !data.length ? <Empty>No leave coming up.</Empty> : null}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {(data || []).map((r) => (
          <Row key={r.id} justify="space-between" style={{ padding: '10px 12px', borderRadius: '10px', background: 'rgba(255,255,255,0.045)' }}>
            <span>
              <strong style={{ fontSize: '14px' }}>{r.kind}</strong>
              <span style={{ display: 'block', fontSize: '12.5px', color: colors.muted }}>
                {range(r)} · {Number(r.days)} day{Number(r.days) === 1 ? '' : 's'}
              </span>
            </span>
            <Pill tone={statusTone[r.status]}>{statusLabel[r.status]}</Pill>
          </Row>
        ))}
      </div>
    </Card>
  );
}

function HiringNumbers() {
  const { data, error } = useLive(
    async () => {
      const [apps, jobs] = await Promise.all([must(supabase.from('applications').select('stage')), must(supabase.from('jobs').select('status'))]);
      const count = {};
      for (const a of apps) count[a.stage] = (count[a.stage] || 0) + 1;
      return { count, open: jobs.filter((j) => j.status === 'published').length };
    },
    ['applications', 'jobs'],
    [],
  );
  const c = data?.count || {};
  const n = (...s) => (data ? s.reduce((sum, k) => sum + (c[k] || 0), 0) : '…');
  return (
    <>
      <Message>{error}</Message>
      <Grid min={170}>
        <LinkStat to="/hr/jobs" label="Open jobs" value={data ? data.open : '…'} />
        <LinkStat to="/hr/reviews" label="To review" value={n('applied', 'test_submitted')} />
        <LinkStat to="/hr/offers" label={stageName.offer_sent} value={n('offer_sent')} />
        <LinkStat to="/hr/document-verification" label="Documents to check" value={n('documents_submitted')} />
        <LinkStat to="/hr/credentials" label="Ready for Employee ID" value={n('documents_verified')} />
      </Grid>
    </>
  );
}

function StaffNumbers({ portal }) {
  const { data, error } = useLive(
    async () => {
      const [people, invites] = await Promise.all([
        must(supabase.from('profiles').select('role, department, active').neq('role', 'candidate')),
        must(supabase.from('staff_invites').select('email').is('claimed_by', null)),
      ]);
      const byDept = {};
      for (const p of people.filter((x) => x.active)) byDept[p.department || 'No department'] = (byDept[p.department || 'No department'] || 0) + 1;
      return { active: people.filter((p) => p.active).length, invites: invites.length, byDept };
    },
    ['profiles', 'staff_invites'],
    [],
  );
  const admin = { hr: '/hr/roles', it: '/it/users', executive: '/executive/roles-access' }[portal];
  return (
    <>
      <Message>{error}</Message>
      <Grid min={170}>
        <LinkStat to={admin} label="Staff accounts" value={data ? data.active : '…'} />
        <LinkStat to={admin} label="Added, not activated yet" value={data ? data.invites : '…'} />
        {portal === 'executive' && data
          ? Object.entries(data.byDept)
              .sort((a, b) => b[1] - a[1])
              .map(([dept, count]) => <Stat key={dept} label={dept} value={count} />)
          : null}
      </Grid>
    </>
  );
}

function LinkStat({ to, label, value }) {
  return (
    <Link to={to} style={{ textDecoration: 'none', color: colors.text, display: 'block', minWidth: '0' }}>
      <Stat label={label} value={value} note="Open →" />
    </Link>
  );
}
