// Staff accounts, for IT, HR and executives: add people, set their role, title, department and manager,
// and switch accounts off. The database only lets these three roles do it, and only executives create executives.
import { useState } from 'react';
import { PortalFrame } from '../components/live/PortalFrame.jsx';
import { Avatar, Button, Card, Dialog, Empty, Field, Grid, Input, Loading, Message, Pill, Row, Select, Stat, colors, fmtDate, useAction } from '../components/live/ui.jsx';
import { roles, staffRoles, useSession } from '../lib/auth.js';
import { call, must, useLive, write } from '../lib/live.js';
import { supabase } from '../lib/supabase.js';
import { appUrl } from '../lib/supabase.js';

export const departments = ['Executive Office', 'Engineering & Design', 'Manufacturing & Assembly', 'Quality & Testing', 'HR & Administration', 'Finance', 'IT & Systems'];

async function loadStaff() {
  const [people, invites] = await Promise.all([
    must(supabase.from('profiles').select('*').neq('role', 'candidate').order('full_name')),
    must(supabase.from('staff_invites').select('*').is('claimed_by', null).order('created_at', { ascending: false })),
  ]);
  return { people, invites };
}

export const nextEmployeeId = (rows) => {
  const n = Math.max(0, ...rows.map((r) => Number(/^ZB-(\d+)$/.exec(r.employee_id || '')?.[1] || 0)));
  return `ZB-${String(n + 1).padStart(5, '0')}`;
};

export function StaffAdminPanel() {
  const me = useSession();
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState(null);
  const [q, setQ] = useState('');
  const { data, error, loading } = useLive(loadStaff, ['profiles', 'staff_invites'], []);
  const people = data?.people || [];
  const shown = people.filter((p) => `${p.full_name} ${p.email} ${p.title || ''} ${p.department || ''} ${p.employee_id || ''}`.toLowerCase().includes(q.trim().toLowerCase()));
  const byId = Object.fromEntries(people.map((p) => [p.id, p]));
  const removeInvite = useAction();

  return (
    <>
      <Grid>
        <Stat label="Staff accounts" value={people.filter((p) => p.active).length} />
        <Stat label="Added, not activated yet" value={data?.invites.length ?? '…'} tone="amber" />
        <Stat label="Switched off" value={people.filter((p) => !p.active).length} />
      </Grid>
      <Card
        title="Add people"
        aside={
          <Button onClick={() => setAdding(true)}>Add a person</Button>
        }
      >
        <div style={{ fontSize: '14px', color: colors.soft, lineHeight: '1.55' }}>
          Add someone with their work email and role. Then send them this link:{' '}
          <strong style={{ color: colors.text }}>{appUrl('/activate')}</strong>. They choose a password, confirm their email,
          and their portal opens with the role you set.
        </div>
        {data?.invites.length ? (
          <div style={{ marginTop: '14px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <strong style={{ fontSize: '14px' }}>Waiting to activate</strong>
            {data.invites.map((i) => (
              <Row key={i.email} justify="space-between" style={{ padding: '10px 12px', borderRadius: '10px', background: 'rgba(255,255,255,0.045)' }}>
                <span style={{ minWidth: '0' }}>
                  <strong>{i.full_name}</strong> · {i.email}
                  <span style={{ color: colors.muted }}>
                    {' '}
                    · {roles[i.role]?.label}
                    {i.employee_id ? ` · ${i.employee_id}` : ''} · added {fmtDate(i.created_at)}
                  </span>
                </span>
                <Button
                  kind="secondary"
                  small
                  busy={removeInvite.busy}
                  onClick={() => removeInvite.run(() => write(supabase.from('staff_invites').delete().eq('email', i.email)))}
                >
                  Remove
                </Button>
              </Row>
            ))}
            <Message>{removeInvite.error}</Message>
          </div>
        ) : null}
      </Card>
      <Card
        title="Staff"
        aside={<Input aria-label="Search staff" placeholder="Search staff" value={q} onChange={(e) => setQ(e.target.value)} style={{ width: '240px', height: '36px' }} />}
      >
        <Message>{error}</Message>
        {loading ? <Loading /> : null}
        {data && !shown.length ? <Empty>No staff accounts yet.</Empty> : null}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {shown.map((p) => (
            <Row key={p.id} gap={12} style={{ padding: '10px 12px', borderRadius: '10px', background: 'rgba(255,255,255,0.045)', opacity: p.active ? '1' : '0.6' }}>
              <Avatar name={p.full_name} />
              <div style={{ flex: '1 1 260px', minWidth: '0' }}>
                <strong>{p.full_name || p.email}</strong>
                {p.id === me.id ? ' (you)' : ''}
                <div style={{ fontSize: '13px', color: colors.muted }}>
                  {[p.email, p.title, p.department, p.employee_id, p.manager_id ? `reports to ${byId[p.manager_id]?.full_name || '…'}` : null].filter(Boolean).join(' · ')}
                </div>
              </div>
              <Pill tone={p.active ? 'green' : 'grey'}>{p.active ? roles[p.role]?.label : 'Switched off'}</Pill>
              <Button kind="secondary" small onClick={() => setEditing(p)}>
                Edit
              </Button>
            </Row>
          ))}
        </div>
      </Card>
      {adding ? <AddPerson people={people} invites={data?.invites || []} me={me} onClose={() => setAdding(false)} /> : null}
      {editing ? <EditPerson person={editing} people={people} me={me} onClose={() => setEditing(null)} /> : null}
    </>
  );
}

function AddPerson({ people, invites, me, onClose }) {
  const [f, setF] = useState({
    email: '',
    full_name: '',
    role: 'employee',
    title: '',
    department: '',
    employee_id: nextEmployeeId([...people, ...invites]),
    manager_id: '',
  });
  const action = useAction();
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    action.run(async () => {
      const email = f.email.trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('Enter their email address.');
      if (!f.full_name.trim()) throw new Error('Enter their full name.');
      await write(
        supabase.from('staff_invites').insert({
          email,
          full_name: f.full_name.trim(),
          role: f.role,
          title: f.title.trim() || null,
          department: f.department || null,
          employee_id: f.employee_id.trim() || null,
          manager_id: f.manager_id || null,
          invited_by: me.id,
        }),
      );
      onClose();
    });
  };
  return (
    <Dialog title="Add a person" onClose={onClose}>
      <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <Grid min={200} gap={12}>
          <Field label="Work email">
            <Input type="email" autoFocus value={f.email} onChange={set('email')} placeholder="name@zebrold.in" />
          </Field>
          <Field label="Full name">
            <Input value={f.full_name} onChange={set('full_name')} />
          </Field>
          <Field label="Role" hint="Decides which portal opens">
            <Select value={f.role} onChange={set('role')}>
              {staffRoles
                .filter((r) => r !== 'executive' || me.role === 'executive')
                .map((r) => (
                  <option key={r} value={r}>
                    {roles[r].label}
                  </option>
                ))}
            </Select>
          </Field>
          <Field label="Job title">
            <Input value={f.title} onChange={set('title')} placeholder="For example: Assembly technician" />
          </Field>
          <Field label="Department">
            <Select value={f.department} onChange={set('department')}>
              <option value="">Choose…</option>
              {departments.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </Select>
          </Field>
          <Field label="Employee ID">
            <Input value={f.employee_id} onChange={set('employee_id')} />
          </Field>
          <Field label="Reports to" hint="Their manager approves their leave">
            <Select value={f.manager_id} onChange={set('manager_id')}>
              <option value="">Nobody yet</option>
              {people
                .filter((p) => p.active)
                .map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.full_name}
                  </option>
                ))}
            </Select>
          </Field>
        </Grid>
        <Message tone="info">If this email already has an account (for example a hired candidate), it switches to this role straight away.</Message>
        <Message>{action.error}</Message>
        <Row justify="flex-end">
          <Button type="submit" busy={action.busy}>
            Add person
          </Button>
        </Row>
      </form>
    </Dialog>
  );
}

function EditPerson({ person, people, me, onClose }) {
  const [f, setF] = useState({
    role: person.role,
    title: person.title || '',
    department: person.department || '',
    manager_id: person.manager_id || '',
    employee_id: person.employee_id || '',
    active: person.active,
  });
  const action = useAction();
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
  const self = person.id === me.id;
  const submit = (e) => {
    e.preventDefault();
    action.run(async () => {
      await call('admin_update_profile', {
        person: person.id,
        new_role: f.role,
        new_title: f.title.trim() || null,
        new_department: f.department || null,
        new_manager: f.manager_id || null,
        new_employee_id: f.employee_id.trim(),
        is_active: f.active,
      });
      onClose();
    });
  };
  return (
    <Dialog title={person.full_name || person.email} onClose={onClose}>
      <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ color: colors.muted, fontSize: '14px' }}>{person.email}</div>
        <Grid min={200} gap={12}>
          <Field label="Role">
            <Select value={f.role} onChange={set('role')} disabled={self || (person.role === 'executive' && me.role !== 'executive')}>
              {staffRoles
                .filter((r) => r !== 'executive' || me.role === 'executive' || person.role === 'executive')
                .map((r) => (
                  <option key={r} value={r}>
                    {roles[r].label}
                  </option>
                ))}
            </Select>
          </Field>
          <Field label="Job title">
            <Input value={f.title} onChange={set('title')} />
          </Field>
          <Field label="Department">
            <Select value={f.department} onChange={set('department')}>
              <option value="">None</option>
              {[...new Set([...departments, f.department].filter(Boolean))].map((d) => (
                <option key={d}>{d}</option>
              ))}
            </Select>
          </Field>
          <Field label="Employee ID">
            <Input value={f.employee_id} onChange={set('employee_id')} />
          </Field>
          <Field label="Reports to">
            <Select value={f.manager_id} onChange={set('manager_id')}>
              <option value="">Nobody</option>
              {people
                .filter((p) => p.active && p.id !== person.id)
                .map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.full_name}
                  </option>
                ))}
            </Select>
          </Field>
        </Grid>
        <label style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '14px' }}>
          <input type="checkbox" checked={f.active} disabled={self} onChange={set('active')} style={{ width: '18px', height: '18px', accentColor: colors.brand }} />
          Account switched on (untick when someone leaves: they can no longer sign in)
        </label>
        <Message>{action.error}</Message>
        <Row justify="flex-end">
          <Button type="submit" busy={action.busy}>
            Save
          </Button>
        </Row>
      </form>
    </Dialog>
  );
}

export default function StaffAdmin({ portal, active, title }) {
  return (
    <PortalFrame portal={portal} active={active} title={title} icon="key" subtitle="Who can sign in, with which role. Changes take effect immediately.">
      <StaffAdminPanel />
    </PortalFrame>
  );
}
