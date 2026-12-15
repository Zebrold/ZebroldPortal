// HR job openings: create, edit, publish and close jobs, each with an optional multiple-choice test.
// Questions and answers stay in a table only HR can read; a candidate sees them once the timed test starts.
import { useState } from 'react';
import { PortalFrame } from '../components/live/PortalFrame.jsx';
import { Button, Card, Dialog, Empty, Field, Grid, Input, Loading, Message, Pill, Row, Select, Stat, TextArea, colors, fmtDate, useAction } from '../components/live/ui.jsx';
import { call, must, useLive, write } from '../lib/live.js';
import { supabase } from '../lib/supabase.js';
import { jobKinds } from './hiring.js';
import { departments } from './StaffAdmin.jsx';

async function loadJobs() {
  const [jobs, apps] = await Promise.all([
    must(supabase.from('jobs').select('*').order('created_at', { ascending: false })),
    must(supabase.from('applications').select('job_id, stage')),
  ]);
  const count = {};
  for (const a of apps) count[a.job_id] = (count[a.job_id] || 0) + 1;
  return { jobs, count };
}

export default function Jobs({ portal, active, title, startNew }) {
  const [editing, setEditing] = useState(startNew ? {} : null);
  const { data, error, loading } = useLive(loadJobs, ['jobs', 'applications'], []);
  const jobs = data?.jobs || [];
  const setStatus = useAction();

  return (
    <PortalFrame
      portal={portal}
      active={active}
      title={title}
      icon="briefcase"
      subtitle="Published jobs appear on the Careers portal at once. Candidates apply there and show up in the Candidate Pipeline."
      actions={<Button onClick={() => setEditing({})}>Create job and test</Button>}
    >
      <Grid>
        <Stat label="Published" value={jobs.filter((j) => j.status === 'published').length} tone="green" />
        <Stat label="Drafts" value={jobs.filter((j) => j.status === 'draft').length} />
        <Stat label="Applications" value={Object.values(data?.count || {}).reduce((a, b) => a + b, 0)} />
      </Grid>
      <Card title="Jobs">
        <Message>{error || setStatus.error}</Message>
        {loading ? <Loading /> : null}
        {data && !jobs.length ? <Empty>No jobs yet. Create the first one with “Create job and test”.</Empty> : null}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {jobs.map((j) => (
            <Row key={j.id} gap={12} style={{ padding: '12px 14px', borderRadius: '12px', background: 'rgba(255,255,255,0.045)' }}>
              <div style={{ flex: '1 1 280px', minWidth: '0' }}>
                <strong style={{ fontSize: '15.5px' }}>{j.title}</strong>
                <div style={{ fontSize: '13px', color: colors.muted }}>
                  {[j.department, j.location, j.kind, j.experience].filter(Boolean).join(' · ')}
                </div>
                <div style={{ fontSize: '12.5px', color: colors.faint }}>
                  {j.test_size ? `Test: ${j.test_size} questions · ${j.test_minutes} min · pass ${j.pass_percent}%` : 'No test'} ·{' '}
                  {data.count[j.id] || 0} applied{j.published_at ? ` · published ${fmtDate(j.published_at)}` : ''}
                </div>
              </div>
              <Pill tone={j.status === 'published' ? 'green' : j.status === 'draft' ? 'amber' : 'grey'}>{j.status}</Pill>
              <Button kind="secondary" small onClick={() => setEditing(j)}>
                Edit
              </Button>
              {j.status === 'published' ? (
                <Button kind="secondary" small busy={setStatus.busy} onClick={() => setStatus.run(() => write(supabase.from('jobs').update({ status: 'closed' }).eq('id', j.id)))}>
                  Close
                </Button>
              ) : (
                <Button
                  small
                  busy={setStatus.busy}
                  onClick={() => setStatus.run(() => write(supabase.from('jobs').update({ status: 'published', published_at: j.published_at || new Date().toISOString() }).eq('id', j.id)))}
                >
                  Publish
                </Button>
              )}
            </Row>
          ))}
        </div>
      </Card>
      {editing ? <JobEditor job={editing} onClose={() => setEditing(null)} /> : null}
    </PortalFrame>
  );
}

function JobEditor({ job, onClose }) {
  const isNew = !job.id;
  const [f, setF] = useState({
    title: job.title || '',
    department: job.department || '',
    location: job.location || 'Hyderabad',
    kind: job.kind || 'Full-time',
    experience: job.experience || '',
    description: job.description || '',
    test_minutes: job.test_minutes || 30,
    pass_percent: job.pass_percent ?? 60,
  });
  const [questions, setQuestions] = useState(null); // [{ q, options: [], answer }]
  const action = useAction();
  const loaded = useLive(
    async () => {
      if (isNew) return [];
      const test = await must(supabase.from('job_tests').select('questions, answers').eq('job_id', job.id).maybeSingle());
      return (test?.questions || []).map((q, i) => ({ q: q.q, options: [...q.options, '', '', ''].slice(0, Math.max(4, q.options.length)), answer: test.answers?.[i] ?? 0 }));
    },
    [],
    [job.id],
  );
  const qs = questions ?? loaded.data ?? [];
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const editQ = (i, patch) => setQuestions(qs.map((q, j) => (j === i ? { ...q, ...patch } : q)));

  const save = (status) =>
    action.run(async () => {
      if (f.title.trim().length < 2) throw new Error('Give the job a title.');
      for (const [i, q] of qs.entries()) {
        if (!q.q.trim()) throw new Error(`Question ${i + 1} has no text.`);
        if (q.options.filter((o) => o.trim()).length < 2) throw new Error(`Question ${i + 1} needs at least two answers.`);
        if (!q.options[q.answer]?.trim()) throw new Error(`Question ${i + 1}: mark which answer is right.`);
      }
      const clean = qs.map((q) => {
        const options = q.options.map((o) => o.trim());
        return { q: q.q.trim(), options: options.filter(Boolean), answer: options.slice(0, q.answer).filter(Boolean).length };
      });
      await call('hr_save_job', {
        job: {
          id: job.id || '',
          ...f,
          title: f.title.trim(),
          test_minutes: Number(f.test_minutes) || 30,
          pass_percent: Number(f.pass_percent) || 0,
          status: status || job.status || 'draft',
          test_questions: clean.map(({ q, options }) => ({ q, options })),
        },
        answers: clean.map((q) => q.answer),
      });
      onClose();
    });

  return (
    <Dialog title={isNew ? 'Create job and test' : 'Edit job'} onClose={onClose} width={760}>
      <Grid min={200} gap={12}>
        <Field label="Job title">
          <Input autoFocus value={f.title} onChange={set('title')} placeholder="For example: Quality engineer" />
        </Field>
        <Field label="Department">
          <Select value={f.department} onChange={set('department')}>
            <option value="">Choose…</option>
            {departments.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </Select>
        </Field>
        <Field label="Location">
          <Input value={f.location} onChange={set('location')} />
        </Field>
        <Field label="Type">
          <Select value={f.kind} onChange={set('kind')}>
            {jobKinds.map((k) => (
              <option key={k}>{k}</option>
            ))}
          </Select>
        </Field>
        <Field label="Experience">
          <Input value={f.experience} onChange={set('experience')} placeholder="For example: 2–4 years" />
        </Field>
      </Grid>
      <Field label="Description">
        <TextArea rows={6} value={f.description} onChange={set('description')} placeholder="What the work is, what you need, where and when." />
      </Field>
      <Card title={`Test (${qs.length} question${qs.length === 1 ? '' : 's'})`} style={{ padding: '14px' }} aside={<Button kind="secondary" small onClick={() => setQuestions([...qs, { q: '', options: ['', '', '', ''], answer: 0 }])}>Add question</Button>}>
        <Grid min={160} gap={12} style={{ marginBottom: '12px' }}>
          <Field label="Time (minutes)">
            <Input type="number" min={5} max={240} value={f.test_minutes} onChange={set('test_minutes')} />
          </Field>
          <Field label="Pass mark (%)">
            <Input type="number" min={0} max={100} value={f.pass_percent} onChange={set('pass_percent')} />
          </Field>
        </Grid>
        {!qs.length ? <Empty>No test. Add questions, or skip the test and review applications directly.</Empty> : null}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {qs.map((q, i) => (
            <div key={i} style={{ padding: '12px', borderRadius: '10px', background: 'rgba(255,255,255,0.045)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <Row justify="space-between">
                <strong>Question {i + 1}</strong>
                <Button kind="secondary" small onClick={() => setQuestions(qs.filter((_, j) => j !== i))}>
                  Remove
                </Button>
              </Row>
              <Input aria-label={`Question ${i + 1}`} value={q.q} onChange={(e) => editQ(i, { q: e.target.value })} placeholder="The question" />
              {q.options.map((o, k) => (
                <Row key={k} gap={8} wrap={false}>
                  <input
                    type="radio"
                    name={`right-${i}`}
                    aria-label={`Answer ${k + 1} is right`}
                    checked={q.answer === k}
                    onChange={() => editQ(i, { answer: k })}
                    style={{ width: '18px', height: '18px', accentColor: colors.green, flex: 'none' }}
                  />
                  <Input
                    aria-label={`Answer ${k + 1}`}
                    value={o}
                    onChange={(e) => editQ(i, { options: q.options.map((x, m) => (m === k ? e.target.value : x)) })}
                    placeholder={`Answer ${k + 1}${k > 1 ? ' (optional)' : ''}`}
                  />
                </Row>
              ))}
              <div style={{ fontSize: '12px', color: colors.faint }}>Tick the right answer. Candidates never see which one it is.</div>
            </div>
          ))}
        </div>
      </Card>
      <Message>{action.error || loaded.error}</Message>
      <Row justify="flex-end">
        <Button kind="secondary" busy={action.busy} onClick={() => save(job.status === 'published' ? 'published' : 'draft')}>
          {job.status === 'published' ? 'Save' : 'Save as draft'}
        </Button>
        {job.status !== 'published' ? (
          <Button busy={action.busy} onClick={() => save('published')}>
            Publish to Careers
          </Button>
        ) : null}
      </Row>
    </Dialog>
  );
}
