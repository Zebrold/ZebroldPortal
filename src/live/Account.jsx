// "My Profile": the signed-in person's own details, live from their profile. Everyone can change their name,
// mobile number and password; candidates also keep their education and work details here. Role, title,
// department and Employee ID are set by HR or IT.
import { useState } from 'react';
import { PortalFrame } from '../components/live/PortalFrame.jsx';
import { Avatar, Button, Card, Field, Grid, Input, Message, Row, Select, colors, useAction } from '../components/live/ui.jsx';
import { roles, useSession } from '../lib/auth.js';
import { must, useLive, write } from '../lib/live.js';
import { friendlyError, supabase } from '../lib/supabase.js';

const whoOptions = ['Student', 'Fresher', 'Experienced'];
const experienceOptions = ['Under 1 year', '1–3 years', '3–5 years', '5–10 years', '10+ years'];

export default function Account({ portal, active, title }) {
  const me = useSession();
  const candidate = me?.role === 'candidate';
  const manager = useLive(
    async () => (me?.managerId ? must(supabase.from('profiles').select('full_name, title').eq('id', me.managerId).maybeSingle()) : null),
    [],
    [me?.managerId],
  );
  return (
    <PortalFrame portal={portal} active={active} title={title} icon="person" subtitle="Your own account. Changes save to your profile straight away.">
      <Card>
        <Row gap={14}>
          <Avatar name={me?.name} size={56} />
          <div style={{ minWidth: '0' }}>
            <div style={{ fontSize: '20px', fontWeight: '800' }}>{me?.name}</div>
            <div style={{ fontSize: '14px', color: colors.muted, overflowWrap: 'anywhere' }}>
              {[candidate ? 'Candidate' : me?.title || roles[me?.role]?.label, me?.department, me?.employeeId].filter(Boolean).join(' · ')}
            </div>
          </div>
        </Row>
        {!candidate ? (
          <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '12px', margin: '16px 0 0' }}>
            {[
              ['Work email', me?.email],
              ['Role', roles[me?.role]?.label],
              ['Employee ID', me?.employeeId || 'Not issued yet'],
              ['Reports to', manager.data ? `${manager.data.full_name}${manager.data.title ? `, ${manager.data.title}` : ''}` : me?.managerId ? '…' : 'Not set'],
            ].map(([label, value]) => (
              <div key={label}>
                <dt style={{ fontSize: '12px', color: colors.muted }}>{label}</dt>
                <dd style={{ margin: '2px 0 0', fontSize: '14.5px', fontWeight: '700', overflowWrap: 'anywhere' }}>{value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        {!candidate ? <div style={{ fontSize: '12.5px', color: colors.faint, marginTop: '12px' }}>Role, title, department and manager are set by HR or IT. Ask them if something is wrong.</div> : null}
      </Card>
      {me ? <Details key={me.id} me={me} candidate={candidate} /> : null}
      <Password />
    </PortalFrame>
  );
}

function Details({ me, candidate }) {
  const [f, setF] = useState(() => ({ name: me.name === me.email ? '' : me.name, phone: me.phone, ...me.candidateProfile }));
  const [saved, setSaved] = useState(false);
  const action = useAction();
  const set = (k) => (e) => {
    setSaved(false);
    setF({ ...f, [k]: e.target.value });
  };
  const student = f.who === 'Student' || f.who === 'Fresher';
  const save = () =>
    action.run(async () => {
      if (f.name.trim().length < 2) throw new Error('Enter your full name.');
      if (f.phone && f.phone.replace(/\D/g, '').length < 10) throw new Error('Enter a 10-digit mobile number, or leave it empty.');
      const patch = { full_name: f.name.trim(), phone: f.phone.trim() || null };
      if (candidate) {
        patch.candidate_profile = Object.fromEntries(
          Object.entries(f)
            .filter(([k]) => k !== 'name' && k !== 'phone')
            .map(([k, v]) => [k, typeof v === 'string' ? v.trim() : v]),
        );
      }
      await write(supabase.from('profiles').update(patch).eq('id', me.id));
      setSaved(true);
    });

  return (
    <Card title={candidate ? 'Your details' : 'Contact details'}>
      <Grid min={220} gap={14}>
        <Field label="Full name">
          <Input value={f.name} onChange={set('name')} autoComplete="name" />
        </Field>
        <Field label="Mobile number">
          <Input value={f.phone || ''} onChange={set('phone')} inputMode="tel" autoComplete="tel" placeholder="98765 43210" />
        </Field>
        {candidate ? (
          <Field label="Email" hint="You sign in with this email.">
            <Input value={me.email} readOnly aria-readonly="true" style={{ opacity: '0.75' }} />
          </Field>
        ) : null}
      </Grid>
      {candidate ? (
        <>
          <h3 style={{ fontSize: '15px', margin: '20px 0 10px' }}>Education and work</h3>
          <Grid min={220} gap={14}>
            <Field label="I am">
              <Select value={f.who || ''} onChange={set('who')}>
                <option value="">Choose…</option>
                {whoOptions.map((w) => (
                  <option key={w}>{w}</option>
                ))}
              </Select>
            </Field>
            {student ? (
              <>
                <Field label="College">
                  <Input value={f.college || ''} onChange={set('college')} />
                </Field>
                <Field label="Course and branch">
                  <Input value={f.course || ''} onChange={set('course')} />
                </Field>
                <Field label={f.who === 'Fresher' ? 'Year you graduated' : 'Year you will graduate'}>
                  <Input value={f.year || ''} onChange={set('year')} inputMode="numeric" maxLength={4} />
                </Field>
              </>
            ) : null}
            {f.who === 'Experienced' ? (
              <>
                <Field label="Total work experience">
                  <Select value={f.experience || ''} onChange={set('experience')}>
                    <option value="">Choose…</option>
                    {experienceOptions.map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </Select>
                </Field>
                <Field label="Current or last company">
                  <Input value={f.company || ''} onChange={set('company')} />
                </Field>
                <Field label="Your role there">
                  <Input value={f.role || ''} onChange={set('role')} />
                </Field>
              </>
            ) : null}
            <Field label="LinkedIn or portfolio link (optional)">
              <Input value={f.link || ''} onChange={set('link')} inputMode="url" placeholder="https://" />
            </Field>
          </Grid>
        </>
      ) : null}
      <div style={{ marginTop: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <Message>{action.error}</Message>
        {saved ? <Message tone="good">Saved.</Message> : null}
        <Row justify="flex-end">
          <Button busy={action.busy} onClick={save}>
            Save changes
          </Button>
        </Row>
      </div>
    </Card>
  );
}

function Password() {
  const [pw, setPw] = useState({ next: '', again: '' });
  const [done, setDone] = useState(false);
  const action = useAction();
  const change = () =>
    action.run(async () => {
      if (pw.next.length < 8) throw new Error('Choose a password of at least 8 characters.');
      if (pw.next !== pw.again) throw new Error('The two passwords are not the same.');
      const { error } = await supabase.auth.updateUser({ password: pw.next });
      if (error) throw new Error(friendlyError(error));
      setPw({ next: '', again: '' });
      setDone(true);
    });
  return (
    <Card title="Password">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          change();
        }}
      >
        <Grid min={220} gap={14}>
          <Field label="New password" hint="At least 8 characters.">
            <Input type="password" autoComplete="new-password" value={pw.next} onChange={(e) => (setDone(false), setPw({ ...pw, next: e.target.value }))} />
          </Field>
          <Field label="New password again">
            <Input type="password" autoComplete="new-password" value={pw.again} onChange={(e) => (setDone(false), setPw({ ...pw, again: e.target.value }))} />
          </Field>
        </Grid>
        <div style={{ marginTop: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <Message>{action.error}</Message>
          {done ? <Message tone="good">Password changed. Use the new one next time you sign in.</Message> : null}
          <Row justify="flex-end">
            <Button type="submit" busy={action.busy}>
              Change password
            </Button>
          </Row>
        </div>
      </form>
    </Card>
  );
}
