// Task board: my tasks in four columns, live. Anyone can add tasks for themselves; managers assign on Assign Work.
import { useState } from 'react';
import { PortalFrame } from '../components/live/PortalFrame.jsx';
import { Button, Dialog, Empty, Field, Grid, Input, Loading, Message, Pill, Row, Select, TextArea, colors, fmtDate, useAction } from '../components/live/ui.jsx';
import { useSession } from '../lib/auth.js';
import { loadPeople, must, useLive, write } from '../lib/live.js';
import { supabase } from '../lib/supabase.js';
import { useIsMobile } from '../lib/useIsMobile.js';
import { indiaToday } from './Attendance.jsx';

export const columns = [
  ['todo', 'To do'],
  ['doing', 'In progress'],
  ['review', 'In review'],
  ['done', 'Done'],
];
export const priorities = [
  ['low', 'Low'],
  ['normal', 'Normal'],
  ['high', 'High'],
  ['urgent', 'Urgent'],
];
const priorityTone = { low: 'grey', normal: 'grey', high: 'amber', urgent: 'red' };
export const statusName = Object.fromEntries(columns);

export function TaskCard({ t, byId, onOpen, showAssignee }) {
  const late = t.due_date && t.status !== 'done' && t.due_date < indiaToday();
  return (
    <button
      type="button"
      onClick={() => onOpen(t)}
      style={{
        textAlign: 'left',
        width: '100%',
        padding: '12px',
        borderRadius: '12px',
        border: '1px solid rgba(255,255,255,0.1)',
        background: 'rgba(255,255,255,0.055)',
        color: colors.text,
        cursor: 'pointer',
        font: '14px Lato, sans-serif',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
      }}
    >
      <strong style={{ fontSize: '14.5px', lineHeight: '1.35' }}>{t.title}</strong>
      {t.project ? <span style={{ fontSize: '12.5px', color: colors.muted }}>{t.project}</span> : null}
      <Row gap={6}>
        {t.priority !== 'normal' ? <Pill tone={priorityTone[t.priority]}>{t.priority}</Pill> : null}
        {t.due_date ? <Pill tone={late ? 'red' : 'grey'}>{late ? 'Late · ' : 'Due '}{fmtDate(t.due_date + 'T12:00:00', { day: 'numeric', month: 'short' })}</Pill> : null}
        {showAssignee ? <Pill>{byId[t.assignee_id]?.full_name || 'Someone'}</Pill> : null}
      </Row>
    </button>
  );
}

export function TaskDialog({ task, me, people, byId, onClose, canPickAssignee }) {
  const isNew = !task.id;
  const [t, setT] = useState({ title: '', details: '', project: '', priority: 'normal', status: 'todo', due_date: '', assignee_id: me.id, ...task });
  const action = useAction();
  const set = (k) => (e) => setT({ ...t, [k]: e.target.value });
  const canEdit = isNew || t.created_by === me.id || me.role !== 'employee';
  const save = (e) => {
    e.preventDefault();
    action.run(async () => {
      if (!t.title.trim()) throw new Error('Give the task a title.');
      const row = {
        title: t.title.trim(),
        details: t.details?.trim() || null,
        project: t.project?.trim() || null,
        priority: t.priority,
        status: t.status,
        due_date: t.due_date || null,
        assignee_id: t.assignee_id,
        updated_at: new Date().toISOString(),
      };
      if (isNew) await write(supabase.from('tasks').insert({ ...row, created_by: me.id }));
      else await write(supabase.from('tasks').update(canEdit ? row : { status: t.status, updated_at: row.updated_at }).eq('id', t.id));
      onClose();
    });
  };
  const remove = () =>
    action.run(async () => {
      await write(supabase.from('tasks').delete().eq('id', t.id));
      onClose();
    });
  return (
    <Dialog title={isNew ? 'New task' : 'Task'} onClose={onClose}>
      <form onSubmit={save} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <Field label="Title">
          <Input autoFocus={isNew} value={t.title} onChange={set('title')} maxLength={200} disabled={!canEdit} />
        </Field>
        <Field label="Details">
          <TextArea value={t.details || ''} onChange={set('details')} rows={4} maxLength={4000} disabled={!canEdit} />
        </Field>
        <Grid min={160} gap={12}>
          <Field label="Status">
            <Select value={t.status} onChange={set('status')}>
              {columns.map(([k, l]) => (
                <option key={k} value={k}>
                  {l}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Priority">
            <Select value={t.priority} onChange={set('priority')} disabled={!canEdit}>
              {priorities.map(([k, l]) => (
                <option key={k} value={k}>
                  {l}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Due">
            <Input type="date" value={t.due_date || ''} onChange={set('due_date')} disabled={!canEdit} />
          </Field>
          <Field label="Project">
            <Input value={t.project || ''} onChange={set('project')} maxLength={120} disabled={!canEdit} placeholder="Optional" />
          </Field>
        </Grid>
        {canPickAssignee ? (
          <Field label="Assigned to">
            <Select value={t.assignee_id} onChange={set('assignee_id')} disabled={!canEdit}>
              {people.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.id === me.id ? `${p.full_name} (me)` : `${p.full_name}${p.department ? ` · ${p.department}` : ''}`}
                </option>
              ))}
            </Select>
          </Field>
        ) : null}
        {!isNew ? (
          <div style={{ fontSize: '12.5px', color: colors.faint }}>
            Added by {byId[t.created_by]?.full_name || 'someone'} on {fmtDate(t.created_at)}
            {t.assignee_id !== me.id ? ` · assigned to ${byId[t.assignee_id]?.full_name || 'someone'}` : ''}
          </div>
        ) : null}
        <Message>{action.error}</Message>
        <Row justify="space-between">
          {!isNew && t.created_by === me.id ? (
            <Button kind="danger" busy={action.busy} onClick={remove}>
              Delete
            </Button>
          ) : (
            <span />
          )}
          <Button type="submit" busy={action.busy}>
            {isNew ? 'Add task' : 'Save'}
          </Button>
        </Row>
      </form>
    </Dialog>
  );
}

export default function Tasks({ portal, active, title }) {
  const me = useSession();
  const isMobile = useIsMobile();
  const [open, setOpen] = useState(null);
  const [view, setView] = useState('mine');
  const [tab, setTab] = useState('todo');
  const { data, error, loading } = useLive(
    async () => {
      const [tasks, people] = await Promise.all([must(supabase.from('tasks').select('*').order('due_date', { ascending: true, nullsFirst: false }).limit(500)), loadPeople()]);
      return { tasks, people, byId: Object.fromEntries(people.map((p) => [p.id, p])) };
    },
    ['tasks'],
    [],
  );
  const tasks = (data?.tasks || []).filter((t) => (view === 'mine' ? t.assignee_id === me.id : t.created_by === me.id && t.assignee_id !== me.id));
  const moving = useAction();
  const move = (t, dir) => {
    const i = columns.findIndex(([k]) => k === t.status) + dir;
    if (i < 0 || i >= columns.length) return;
    moving.run(() => write(supabase.from('tasks').update({ status: columns[i][0], updated_at: new Date().toISOString() }).eq('id', t.id)));
  };

  const column = ([key, label]) => {
    const list = tasks.filter((t) => t.status === key);
    return (
      <div key={key} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '14px', padding: '12px', minWidth: '0' }}>
        {isMobile ? null : (
          <Row justify="space-between" style={{ marginBottom: '10px' }}>
            <strong style={{ fontSize: '14px' }}>{label}</strong>
            <Pill>{list.length}</Pill>
          </Row>
        )}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {list.map((t) => (
            <div key={t.id} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <TaskCard t={t} byId={data.byId} onOpen={setOpen} showAssignee={view !== 'mine'} />
              <Row gap={4} justify="flex-end">
                {key !== 'todo' ? (
                  <Button kind="secondary" small onClick={() => move(t, -1)} aria-label={`Move “${t.title}” back`}>
                    ←
                  </Button>
                ) : null}
                {key !== 'done' ? (
                  <Button kind="secondary" small onClick={() => move(t, 1)} aria-label={`Move “${t.title}” to ${columns[columns.findIndex(([k]) => k === key) + 1][1]}`}>
                    {columns[columns.findIndex(([k]) => k === key) + 1][1]} →
                  </Button>
                ) : null}
              </Row>
            </div>
          ))}
          {!list.length ? <div style={{ color: colors.faint, fontSize: '13px', padding: '6px 2px' }}>Nothing here</div> : null}
        </div>
      </div>
    );
  };

  return (
    <PortalFrame
      portal={portal}
      active={active}
      title={title}
      icon="task"
      wide
      subtitle="Your tasks, updated live as you and your team move them."
      actions={
        <>
          <Select aria-label="Show" value={view} onChange={(e) => setView(e.target.value)} style={{ width: 'auto', height: '40px' }}>
            <option value="mine">Assigned to me</option>
            <option value="given">I gave to others</option>
          </Select>
          <Button onClick={() => setOpen({ assignee_id: me.id })}>New task</Button>
        </>
      }
    >
      <Message>{error || moving.error}</Message>
      {loading ? <Loading /> : null}
      {data && !tasks.length ? (
        <Empty>{view === 'mine' ? 'No tasks yet. Add one with “New task”, or your manager will assign work here.' : 'You have not given anyone a task yet.'}</Empty>
      ) : null}
      {data && tasks.length ? (
        isMobile ? (
          <>
            <Row gap={6}>
              {columns.map(([k, l]) => (
                <Button key={k} kind={tab === k ? 'primary' : 'secondary'} small onClick={() => setTab(k)}>
                  {l} {tasks.filter((t) => t.status === k).length}
                </Button>
              ))}
            </Row>
            {column(columns.find(([k]) => k === tab))}
          </>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '12px', alignItems: 'start' }}>{columns.map(column)}</div>
        )
      ) : null}
      {open ? (
        <TaskDialog task={open} me={me} people={data?.people || []} byId={data?.byId || {}} canPickAssignee={me.role !== 'employee'} onClose={() => setOpen(null)} />
      ) : null}
    </PortalFrame>
  );
}

export function TaskList({ tasks, byId, onOpen }) {
  if (!tasks.length) return <Empty>No tasks.</Empty>;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {tasks.map((t) => (
        <Row key={t.id} gap={10} wrap={false} align="stretch">
          <div style={{ flex: '1', minWidth: '0' }}>
            <TaskCard t={t} byId={byId} onOpen={onOpen} showAssignee />
          </div>
          <div style={{ width: '110px', display: 'flex', alignItems: 'center' }}>
            <Pill tone={t.status === 'done' ? 'green' : t.status === 'todo' ? 'grey' : 'amber'}>{statusName[t.status]}</Pill>
          </div>
        </Row>
      ))}
    </div>
  );
}
