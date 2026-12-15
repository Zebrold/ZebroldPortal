// My leave: request time off, follow its approval live, cancel while it is pending.
import { useState } from 'react';
import { PortalFrame } from '../components/live/PortalFrame.jsx';
import { Button, Card, Empty, Field, Grid, Input, Loading, Message, Pill, Row, Select, Stat, TextArea, colors, fmtDate, useAction } from '../components/live/ui.jsx';
import { useSession } from '../lib/auth.js';
import { call, must, useLive, write } from '../lib/live.js';
import { supabase } from '../lib/supabase.js';
import { indiaToday } from './Attendance.jsx';

export const leaveKinds = ['Casual leave', 'Sick leave', 'Earned leave', 'Comp-off', 'Maternity leave', 'Paternity leave', 'Bereavement leave', 'Unpaid leave'];
export const statusTone = { pending: 'amber', approved: 'green', rejected: 'red', cancelled: 'grey' };
export const statusLabel = { pending: 'Waiting for approval', approved: 'Approved', rejected: 'Rejected', cancelled: 'Cancelled' };

/** Working days between two dates (Monday to Saturday), half a day when it is a single half day. */
export function countDays(start, end, half) {
  if (!start || !end || end < start) return 0;
  let n = 0;
  for (let d = new Date(start + 'T12:00:00'); d <= new Date(end + 'T12:00:00'); d.setDate(d.getDate() + 1)) if (d.getDay() !== 0) n++;
  return half && start === end && n === 1 ? 0.5 : n;
}

export const range = (r) =>
  r.start_date === r.end_date ? fmtDate(r.start_date + 'T12:00:00') : `${fmtDate(r.start_date + 'T12:00:00', { day: 'numeric', month: 'short' })} – ${fmtDate(r.end_date + 'T12:00:00')}`;

export default function Leave({ portal, active, title }) {
  const me = useSession();
  const today = indiaToday();
  const [form, setForm] = useState({ kind: 'Casual leave', start: today, end: today, half: false, reason: '' });
  const [done, setDone] = useState('');
  const action = useAction();
  const { data, error, loading } = useLive(
    async () => {
      const [rows, manager] = await Promise.all([
        must(supabase.from('leave_requests').select('*').eq('user_id', me.id).order('start_date', { ascending: false }).limit(100)),
        me.managerId ? must(supabase.from('profiles').select('full_name').eq('id', me.managerId).maybeSingle()) : null,
      ]);
      return { rows, manager };
    },
    ['leave_requests'],
    [me.id],
  );
  const days = countDays(form.start, form.end, form.half);
  const set = (k) => (e) => {
    setDone('');
    setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value, ...(k === 'start' && e.target.value > form.end ? { end: e.target.value } : null) });
  };
  const year = today.slice(0, 4);
  const taken = (data?.rows || []).filter((r) => r.status === 'approved' && r.start_date.startsWith(year));
  const byKind = taken.reduce((acc, r) => ({ ...acc, [r.kind]: (acc[r.kind] || 0) + Number(r.days) }), {});

  const submit = (e) => {
    e.preventDefault();
    action.run(async () => {
      if (!days) throw new Error('Pick the days you will be away. Sundays are not counted.');
      await write(
        supabase.from('leave_requests').insert({ user_id: me.id, kind: form.kind, start_date: form.start, end_date: form.end, days, reason: form.reason.trim() || null }),
      );
      setForm({ ...form, reason: '', half: false });
      setDone(`Sent. ${data?.manager?.full_name || 'HR'} will see it straight away.`);
    });
  };

  return (
    <PortalFrame portal={portal} active={active} title={title} icon="calendar" subtitle="Ask for time off and follow the decision as it happens.">
      <Grid>
        <Stat label={`Leave taken in ${year}`} value={`${taken.reduce((s, r) => s + Number(r.days), 0)} days`} />
        <Stat label="Waiting for approval" value={(data?.rows || []).filter((r) => r.status === 'pending').length} tone="amber" />
        <Stat label="Approved by" value={data?.manager?.full_name || 'HR'} note={data?.manager ? 'your manager, or HR' : 'no manager set yet'} />
      </Grid>
      <Card title="Request time off">
        <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <Grid min={180} gap={12}>
            <Field label="Type">
              <Select value={form.kind} onChange={set('kind')}>
                {leaveKinds.map((k) => (
                  <option key={k}>{k}</option>
                ))}
              </Select>
            </Field>
            <Field label="From">
              <Input type="date" value={form.start} onChange={set('start')} required />
            </Field>
            <Field label="To">
              <Input type="date" value={form.end} min={form.start} onChange={set('end')} required />
            </Field>
          </Grid>
          {form.start === form.end ? (
            <label style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '14px', color: colors.soft }}>
              <input type="checkbox" checked={form.half} onChange={set('half')} style={{ width: '18px', height: '18px', accentColor: colors.brand }} />
              Half day
            </label>
          ) : null}
          <Field label="Reason (optional)">
            <TextArea value={form.reason} onChange={set('reason')} maxLength={1000} placeholder="Anything your approver should know" />
          </Field>
          <Message>{action.error}</Message>
          <Message tone="good">{done}</Message>
          <Row justify="space-between">
            <span style={{ color: colors.muted, fontSize: '14px' }}>
              {days ? `${days} working day${days === 1 ? '' : 's'}` : 'Sundays are not counted'}
            </span>
            <Button type="submit" busy={action.busy}>
              Send request
            </Button>
          </Row>
        </form>
      </Card>
      <Card title="My requests">
        <Message>{error}</Message>
        {loading ? <Loading /> : null}
        {data && !data.rows.length ? <Empty>No leave requests yet.</Empty> : null}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {(data?.rows || []).map((r) => (
            <LeaveRow key={r.id} r={r} mine />
          ))}
        </div>
        {Object.keys(byKind).length ? (
          <div style={{ marginTop: '12px', fontSize: '13px', color: colors.muted }}>
            Taken in {year}: {Object.entries(byKind).map(([k, n]) => `${k} ${n}`).join(' · ')}
          </div>
        ) : null}
      </Card>
    </PortalFrame>
  );
}

export function LeaveRow({ r, mine, who, children }) {
  const action = useAction();
  return (
    <div style={{ padding: '12px 14px', borderRadius: '12px', background: 'rgba(255,255,255,0.045)', border: '1px solid rgba(255,255,255,0.08)' }}>
      <Row justify="space-between" gap={10} align="flex-start">
        <div style={{ minWidth: '0', flex: '1 1 260px' }}>
          {who ? <div style={{ fontWeight: '800', fontSize: '15px' }}>{who}</div> : null}
          <div style={{ fontWeight: who ? '400' : '800', fontSize: who ? '14px' : '15px' }}>
            {r.kind} · {range(r)} · {Number(r.days)} day{Number(r.days) === 1 ? '' : 's'}
          </div>
          {r.reason ? <div style={{ fontSize: '13.5px', color: colors.soft, marginTop: '4px', whiteSpace: 'pre-wrap' }}>{r.reason}</div> : null}
          {r.decision_note ? <div style={{ fontSize: '13px', color: colors.muted, marginTop: '4px' }}>Note: {r.decision_note}</div> : null}
        </div>
        <Row gap={8}>
          <Pill tone={statusTone[r.status]}>{statusLabel[r.status]}</Pill>
          {mine && r.status === 'pending' ? (
            <Button kind="secondary" small busy={action.busy} onClick={() => action.run(() => call('cancel_leave', { request: r.id }))}>
              Cancel
            </Button>
          ) : null}
          {children}
        </Row>
      </Row>
      <Message>{action.error}</Message>
    </div>
  );
}
