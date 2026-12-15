// Open roles on the Careers portal, live from the jobs HR publishes. Candidates apply here; the application
// reaches HR's Candidate Pipeline the moment it is sent.
import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PortalFrame } from '../components/live/PortalFrame.jsx';
import { Button, Card, buttonStyle, Dialog, Empty, Field, Input, Loading, Message, Pill, Row, Select, TextArea, colors, fmtDate, useAction } from '../components/live/ui.jsx';
import { useSession } from '../lib/auth.js';
import { must, refreshAll, useLive } from '../lib/live.js';
import { friendlyError, supabase } from '../lib/supabase.js';
import { stageName, stageTone } from './hiring.js';

async function loadOpenRoles() {
  const [jobs, mine] = await Promise.all([
    must(supabase.from('jobs').select('*').eq('status', 'published').order('published_at', { ascending: false })),
    must(supabase.from('applications').select('id, job_id, stage')),
  ]);
  return { jobs, applied: Object.fromEntries(mine.map((a) => [a.job_id, a])) };
}

export default function CareersJobs({ portal, active, title, applyMode }) {
  const [params, setParams] = useSearchParams();
  const [q, setQ] = useState('');
  const [dept, setDept] = useState('');
  const [openJob, setOpenJob] = useState(null);
  const { data, error, loading } = useLive(loadOpenRoles, ['jobs', 'applications'], []);
  const jobs = data?.jobs || [];
  const depts = [...new Set(jobs.map((j) => j.department).filter(Boolean))].sort();
  const shown = jobs
    .filter((j) => !dept || j.department === dept)
    .filter((j) => `${j.title} ${j.department || ''} ${j.location || ''} ${j.kind} ${j.description || ''}`.toLowerCase().includes(q.trim().toLowerCase()));
  const linked = params.get('job');
  const applying = jobs.find((j) => j.id === (openJob || linked));
  const close = () => {
    setOpenJob(null);
    if (linked) setParams({}, { replace: true });
  };

  return (
    <PortalFrame
      portal={portal}
      active={active}
      title={title}
      icon="briefcase"
      subtitle={applyMode ? 'Choose the role you want to apply for. You can track every application on Application Status.' : 'Roles open at Zebrold IHL right now. New openings appear here as soon as HR publishes them.'}
    >
      <Row gap={10}>
        <Input aria-label="Search roles" placeholder="Search roles, places or skills" value={q} onChange={(e) => setQ(e.target.value)} style={{ maxWidth: '320px' }} />
        <Select aria-label="Department" value={dept} onChange={(e) => setDept(e.target.value)} style={{ width: 'auto' }}>
          <option value="">All departments</option>
          {depts.map((d) => (
            <option key={d}>{d}</option>
          ))}
        </Select>
      </Row>
      <Message>{error}</Message>
      {loading ? <Loading /> : null}
      {data && !shown.length ? <Empty>{jobs.length ? 'No roles match your search.' : 'No roles are open right now. Check back soon: new openings appear here the moment they are published.'}</Empty> : null}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {shown.map((j) => (
          <JobCard key={j.id} job={j} application={data.applied[j.id]} onApply={() => setOpenJob(j.id)} />
        ))}
      </div>
      {applying ? <ApplyDialog job={applying} application={data.applied[applying.id]} onClose={close} /> : null}
    </PortalFrame>
  );
}

function JobCard({ job, application, onApply }) {
  const [more, setMore] = useState(false);
  const text = job.description || '';
  const long = text.length > 280;
  return (
    <Card>
      <Row justify="space-between" align="flex-start" gap={12}>
        <div style={{ flex: '1 1 300px', minWidth: '0' }}>
          <h2 style={{ margin: '0', fontSize: '18px', fontWeight: '800' }}>{job.title}</h2>
          <div style={{ fontSize: '13.5px', color: colors.muted, marginTop: '4px' }}>
            {[job.department, job.location, job.kind, job.experience].filter(Boolean).join(' · ')}
          </div>
        </div>
        {application ? (
          <Row gap={8}>
            <Pill tone={stageTone(application.stage)}>{stageName[application.stage]}</Pill>
            <Link to="/careers/status" style={{ color: colors.pink, fontWeight: '700', fontSize: '14px' }}>
              Track
            </Link>
          </Row>
        ) : (
          <Button onClick={onApply}>Apply</Button>
        )}
      </Row>
      {text ? (
        <div style={{ whiteSpace: 'pre-wrap', fontSize: '14px', lineHeight: '1.55', color: colors.soft, marginTop: '12px' }}>
          {long && !more ? `${text.slice(0, 280).trimEnd()}…` : text}
        </div>
      ) : null}
      <Row justify="space-between" style={{ marginTop: '10px' }}>
        <span style={{ fontSize: '12.5px', color: colors.faint }}>
          {job.test_size ? `Includes an online test: ${job.test_size} questions, ${job.test_minutes} minutes` : 'No online test'}
          {job.published_at ? ` · posted ${fmtDate(job.published_at)}` : ''}
        </span>
        {long ? (
          <Button kind="secondary" small onClick={() => setMore(!more)}>
            {more ? 'Show less' : 'Read more'}
          </Button>
        ) : null}
      </Row>
    </Card>
  );
}

function ApplyDialog({ job, application, onClose }) {
  const me = useSession();
  const [note, setNote] = useState('');
  const [sent, setSent] = useState(false);
  const action = useAction();
  const profile = me?.candidateProfile || {};
  const apply = () =>
    action.run(async () => {
      const { error } = await supabase.from('applications').insert({ job_id: job.id, cover_note: note.trim() || null });
      if (error) {
        if (error.code === '23505') throw new Error('You have already applied for this role. Track it on Application Status.');
        if (error.code === '42501') throw new Error('This role is no longer open, or your account cannot apply. Refresh the page and try again.');
        throw new Error(friendlyError(error));
      }
      refreshAll();
      setSent(true);
    });

  if (sent || application) {
    return (
      <Dialog title={job.title} onClose={onClose}>
        <Message tone="good">{sent ? 'Application sent. HR can see it now.' : `You applied for this role: ${stageName[application.stage]}.`}</Message>
        <div style={{ fontSize: '14px', color: colors.soft, lineHeight: '1.55' }}>
          {job.test_size
            ? `Next, HR releases a ${job.test_minutes}-minute online test. It will appear in your Test Room, and we will show it on Application Status.`
            : 'Next, HR reviews your application. Every step shows on Application Status as it happens.'}
        </div>
        <Row justify="flex-end">
          <Button kind="secondary" onClick={onClose}>
            Back to roles
          </Button>
          <Link to="/careers/status" style={buttonStyle()}>
            Application Status
          </Link>
        </Row>
      </Dialog>
    );
  }

  return (
    <Dialog title={`Apply: ${job.title}`} onClose={onClose}>
      <div style={{ fontSize: '14px', color: colors.soft, lineHeight: '1.55' }}>
        HR sees your name, email, mobile number and the details on your profile:
        <div style={{ marginTop: '8px', padding: '10px 12px', borderRadius: '10px', background: 'rgba(255,255,255,0.045)', color: colors.text }}>
          <strong>{me?.name}</strong> · {me?.email}
          {me?.phone ? ` · ${me.phone}` : ''}
          <div style={{ color: colors.muted, fontSize: '13px', marginTop: '2px' }}>
            {[profile.who, profile.college, profile.course, profile.year && `graduating ${profile.year}`, profile.experience, profile.company, profile.role].filter(Boolean).join(' · ') ||
              'No education or work details yet.'}
          </div>
        </div>
        <Link to="/careers/profile" style={{ color: colors.pink, fontWeight: '700', fontSize: '13px' }}>
          Update my profile first
        </Link>
      </div>
      <Field label="Why this role? (optional)" hint={`${note.length} of 4000 characters`}>
        <TextArea rows={5} maxLength={4000} value={note} onChange={(e) => setNote(e.target.value)} placeholder="A few lines about you and why you want this role." />
      </Field>
      <Message>{action.error}</Message>
      <Row justify="flex-end">
        <Button kind="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button busy={action.busy} onClick={apply}>
          Send application
        </Button>
      </Row>
    </Dialog>
  );
}
