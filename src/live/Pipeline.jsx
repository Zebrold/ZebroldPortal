// HR's view of every application, live: release the test, review, send the offer, check documents, issue the
// Employee ID. Each step runs in the database, which checks it is allowed (see hr_application_step).
import { useState } from 'react';
import { PortalFrame } from '../components/live/PortalFrame.jsx';
import { Avatar, Button, Card, Dialog, Empty, Field, Grid, Input, Loading, Message, Pill, Row, Select, Stat, TextArea, colors, fmtDate, fmtDateTime, useAction } from '../components/live/ui.jsx';
import { call, must, useLive } from '../lib/live.js';
import { supabase } from '../lib/supabase.js';
import { documentName, stageName, stageTone, stages } from './hiring.js';
import { StaffAdminPanel } from './StaffAdmin.jsx';

const views = {
  all: { stages: null, subtitle: 'Every application, updating live as candidates and HR act.' },
  review: { stages: ['applied', 'test_released', 'test_submitted'], subtitle: 'New applications and finished tests waiting for a review.' },
  offers: { stages: ['reviewed', 'offer_sent', 'offer_accepted'], subtitle: 'Reviewed candidates, offers sent, and offers accepted.' },
  documents: { stages: ['offer_accepted', 'documents_submitted'], subtitle: 'Joining documents uploaded by candidates who accepted their offer.' },
  hire: { stages: ['documents_verified', 'hired'], subtitle: 'Verified joiners ready for their Employee ID, and people already hired.' },
};

async function loadPipeline() {
  const [apps, jobs, people] = await Promise.all([
    must(supabase.from('applications').select('*').order('updated_at', { ascending: false }).limit(1000)),
    must(supabase.from('jobs').select('id, title, department, pass_percent, test_size')),
    must(supabase.from('profiles').select('id, full_name, email, phone, candidate_profile, role, employee_id')),
  ]);
  return { apps, jobs: Object.fromEntries(jobs.map((j) => [j.id, j])), people: Object.fromEntries(people.map((p) => [p.id, p])) };
}

export default function Pipeline({ portal, active, title, view = 'all' }) {
  const config = views[view];
  const [stage, setStage] = useState('');
  const [job, setJob] = useState('');
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(null);
  const { data, error, loading } = useLive(loadPipeline, ['applications', 'application_documents', 'jobs'], []);
  const apps = (data?.apps || []).filter((a) => !config.stages || config.stages.includes(a.stage));
  const shown = apps
    .filter((a) => !stage || a.stage === stage)
    .filter((a) => !job || a.job_id === job)
    .filter((a) => {
      const p = data.people[a.candidate_id];
      return `${p?.full_name || ''} ${p?.email || ''}`.toLowerCase().includes(q.trim().toLowerCase());
    });
  const countOf = (s) => apps.filter((a) => a.stage === s).length;
  const statStages = config.stages || ['applied', 'test_submitted', 'offer_sent', 'hired'];
  const current = open && data?.apps.find((a) => a.id === open);

  return (
    <PortalFrame portal={portal} active={active} title={title} icon="people" subtitle={config.subtitle}>
      <Grid>
        {statStages.map((s) => (
          <Stat key={s} label={stageName[s]} value={countOf(s)} tone={stageTone(s)} />
        ))}
      </Grid>
      <Row gap={10}>
        <Input aria-label="Search candidates" placeholder="Search by name or email" value={q} onChange={(e) => setQ(e.target.value)} style={{ maxWidth: '300px' }} />
        <Select aria-label="Stage" value={stage} onChange={(e) => setStage(e.target.value)} style={{ width: 'auto' }}>
          <option value="">All stages</option>
          {stages
            .filter(([k]) => !config.stages || config.stages.includes(k))
            .map(([k, l]) => (
              <option key={k} value={k}>
                {l}
              </option>
            ))}
        </Select>
        <Select aria-label="Job" value={job} onChange={(e) => setJob(e.target.value)} style={{ width: 'auto' }}>
          <option value="">All jobs</option>
          {Object.values(data?.jobs || {}).map((j) => (
            <option key={j.id} value={j.id}>
              {j.title}
            </option>
          ))}
        </Select>
      </Row>
      <Card title="Candidates">
        <Message>{error}</Message>
        {loading ? <Loading /> : null}
        {data && !shown.length ? <Empty>{apps.length ? 'No one matches these filters.' : 'Nobody at this step yet. Applications from the Careers portal appear here the moment they are sent.'}</Empty> : null}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {shown.map((a) => {
            const p = data.people[a.candidate_id];
            const j = data.jobs[a.job_id];
            return (
              <button
                key={a.id}
                type="button"
                onClick={() => setOpen(a.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  flexWrap: 'wrap',
                  width: '100%',
                  textAlign: 'left',
                  padding: '10px 12px',
                  borderRadius: '10px',
                  border: '1px solid rgba(255,255,255,0.08)',
                  background: 'rgba(255,255,255,0.045)',
                  color: colors.text,
                  font: '14px Lato, sans-serif',
                  cursor: 'pointer',
                }}
              >
                <Avatar name={p?.full_name} />
                <span style={{ flex: '1 1 220px', minWidth: '0' }}>
                  <strong style={{ display: 'block', fontSize: '15px' }}>{p?.full_name || 'Candidate'}</strong>
                  <span style={{ color: colors.muted, fontSize: '13px' }}>
                    {j?.title || 'Job'} · applied {fmtDate(a.created_at)}
                  </span>
                </span>
                {a.test_score != null ? (
                  <Pill tone={a.test_score >= (j?.pass_percent ?? 60) ? 'green' : 'red'}>Test {a.test_score}%</Pill>
                ) : null}
                <Pill tone={stageTone(a.stage)}>{stageName[a.stage]}</Pill>
                <span style={{ color: colors.faint, fontSize: '12.5px', minWidth: '90px', textAlign: 'right' }}>{fmtDateTime(a.updated_at)}</span>
              </button>
            );
          })}
        </div>
      </Card>
      {view === 'hire' ? <StaffAdminPanel /> : null}
      {current ? <ApplicationDialog a={current} job={data.jobs[current.job_id]} person={data.people[current.candidate_id]} onClose={() => setOpen(null)} /> : null}
    </PortalFrame>
  );
}

function ApplicationDialog({ a, job, person, onClose }) {
  const action = useAction();
  const [reviewDraft, setReview] = useState(null);
  const [offer, setOffer] = useState({
    title: a.offer?.title || job?.title || '',
    salary: a.offer?.salary || '',
    joining_date: a.offer?.joining_date || '',
    location: a.offer?.location || 'Hyderabad',
    note: a.offer?.note || '',
  });
  const [rejectNote, setRejectNote] = useState('');
  const extra = useLive(
    async () => {
      const [events, docs, review] = await Promise.all([
        must(supabase.from('application_events').select('*').eq('application_id', a.id).order('created_at')),
        must(supabase.from('application_documents').select('*').eq('application_id', a.id).order('uploaded_at')),
        must(supabase.from('application_reviews').select('rating, note').eq('application_id', a.id).maybeSingle()),
      ]);
      return { events, docs, review };
    },
    ['application_events', 'application_documents', 'applications'],
    [a.id],
  );
  const saved = extra.data?.review;
  const review = reviewDraft ?? { rating: saved?.rating || 4, note: saved?.note || '' };
  const step = (actionName, details = {}) => action.run(() => call('hr_application_step', { app: a.id, action: actionName, details }));
  const profile = person?.candidate_profile || {};
  const docs = extra.data?.docs || [];
  const closed = ['hired', 'rejected', 'withdrawn'].includes(a.stage);

  return (
    <Dialog title={person?.full_name || 'Candidate'} onClose={onClose} width={760}>
      <Row gap={8}>
        <Pill tone={stageTone(a.stage)}>{stageName[a.stage]}</Pill>
        <span style={{ color: colors.muted, fontSize: '14px' }}>
          {job?.title} · {[person?.email, person?.phone].filter(Boolean).join(' · ')}
        </span>
      </Row>
      {Object.keys(profile).length ? (
        <div style={{ fontSize: '13.5px', color: colors.soft }}>
          {[profile.who, profile.college, profile.course, profile.year && `graduating ${profile.year}`, profile.experience, profile.company, profile.role]
            .filter(Boolean)
            .join(' · ')}
        </div>
      ) : null}
      {a.cover_note ? (
        <Card title="Cover note" style={{ padding: '14px' }}>
          <div style={{ whiteSpace: 'pre-wrap', fontSize: '14px', lineHeight: '1.5' }}>{a.cover_note}</div>
        </Card>
      ) : null}
      {a.test_score != null ? (
        <Message tone={a.test_score >= (job?.pass_percent ?? 60) ? 'good' : 'error'}>
          Test score {a.test_score}% (pass mark {job?.pass_percent ?? 60}%) · submitted {fmtDateTime(a.test_submitted_at)}
        </Message>
      ) : null}

      {a.stage === 'applied' && job?.test_size ? (
        <Row justify="space-between">
          <span style={{ fontSize: '14px', color: colors.soft }}>Send the {job.test_size}-question test to the candidate.</span>
          <Button busy={action.busy} onClick={() => step('release_test')}>
            Release test
          </Button>
        </Row>
      ) : null}
      {['applied', 'test_submitted', 'reviewed'].includes(a.stage) ? (
        <Card title={a.stage === 'reviewed' ? 'Review (saved)' : 'Review'} style={{ padding: '14px' }}>
          <Grid min={160} gap={12}>
            <Field label="Rating">
              <Select value={review.rating} onChange={(e) => setReview({ ...review, rating: Number(e.target.value) })}>
                {[5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>
                    {n} of 5
                  </option>
                ))}
              </Select>
            </Field>
          </Grid>
          <Field label="Notes (only HR sees these)" style={{ marginTop: '10px' }}>
            <TextArea value={review.note} onChange={(e) => setReview({ ...review, note: e.target.value })} />
          </Field>
          <Row justify="flex-end" style={{ marginTop: '10px' }}>
            <Button busy={action.busy} onClick={() => step('review', review)}>
              Save review
            </Button>
          </Row>
        </Card>
      ) : null}
      {['reviewed', 'offer_sent'].includes(a.stage) ? (
        <Card title={a.stage === 'offer_sent' ? 'Offer sent · waiting for the candidate' : 'Send offer'} style={{ padding: '14px' }}>
          <Grid min={180} gap={12}>
            <Field label="Job title">
              <Input value={offer.title} onChange={(e) => setOffer({ ...offer, title: e.target.value })} />
            </Field>
            <Field label="Salary (CTC per year)">
              <Input value={offer.salary} onChange={(e) => setOffer({ ...offer, salary: e.target.value })} placeholder="₹7,20,000" />
            </Field>
            <Field label="Joining date">
              <Input type="date" value={offer.joining_date} onChange={(e) => setOffer({ ...offer, joining_date: e.target.value })} />
            </Field>
            <Field label="Location">
              <Input value={offer.location} onChange={(e) => setOffer({ ...offer, location: e.target.value })} />
            </Field>
          </Grid>
          <Field label="Message to the candidate" style={{ marginTop: '10px' }}>
            <TextArea value={offer.note} onChange={(e) => setOffer({ ...offer, note: e.target.value })} />
          </Field>
          <Row justify="flex-end" style={{ marginTop: '10px' }}>
            <Button busy={action.busy} onClick={() => step('send_offer', offer)}>
              {a.stage === 'offer_sent' ? 'Update offer' : 'Send offer'}
            </Button>
          </Row>
        </Card>
      ) : null}
      {['offer_accepted', 'documents_submitted', 'documents_verified', 'hired'].includes(a.stage) ? (
        <Card title="Joining documents" style={{ padding: '14px' }}>
          {!docs.length ? <Empty>No documents uploaded yet.</Empty> : null}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {docs.map((d) => (
              <DocumentRow key={d.id} d={d} />
            ))}
          </div>
          {a.stage === 'documents_submitted' ? (
            <Row justify="flex-end" style={{ marginTop: '10px' }}>
              <Button busy={action.busy} disabled={!docs.length || docs.some((d) => d.status !== 'verified')} onClick={() => step('verify_documents')}>
                All documents verified
              </Button>
            </Row>
          ) : null}
        </Card>
      ) : null}
      {a.stage === 'documents_verified' ? (
        <Row justify="space-between">
          <span style={{ fontSize: '14px', color: colors.soft }}>Issue the Employee ID. Their account switches to the Employees portal straight away.</span>
          <Button kind="good" busy={action.busy} onClick={() => step('hire')}>
            Issue Employee ID
          </Button>
        </Row>
      ) : null}
      {a.stage === 'hired' ? <Message tone="good">Hired · Employee ID {a.employee_id}. They now sign in to the Employees portal with the same email.</Message> : null}
      {a.stage === 'rejected' || a.stage === 'withdrawn' ? (
        <Message tone="info">{a.stage === 'rejected' ? 'Not selected' : 'Withdrawn by the candidate'}{a.decline_reason ? `: ${a.decline_reason}` : ''}</Message>
      ) : null}
      <Message>{action.error || extra.error}</Message>
      {!closed ? (
        <Row gap={8} justify="flex-end">
          <Input aria-label="Reason (optional)" placeholder="Reason (optional, the candidate sees it)" value={rejectNote} onChange={(e) => setRejectNote(e.target.value)} style={{ maxWidth: '320px', height: '36px' }} />
          <Button kind="danger" small busy={action.busy} onClick={() => step('reject', { note: rejectNote })}>
            Not selected
          </Button>
        </Row>
      ) : null}
      <Card title="History" style={{ padding: '14px' }}>
        {(extra.data?.events || []).map((e) => (
          <div key={e.id} style={{ fontSize: '13.5px', padding: '4px 0', color: colors.soft }}>
            {fmtDateTime(e.created_at)} · {stageName[e.stage] || e.stage}
            {e.note ? ` · ${e.note}` : ''}
          </div>
        ))}
      </Card>
    </Dialog>
  );
}

function DocumentRow({ d }) {
  const action = useAction();
  const [note, setNote] = useState('');
  const view = () =>
    action.run(async () => {
      const { data, error } = await supabase.storage.from('candidate-documents').createSignedUrl(d.file_path, 120);
      if (error) throw error;
      window.open(data.signedUrl, '_blank', 'noopener');
    });
  const check = (ok) => action.run(() => call('hr_check_document', { doc: d.id, ok, note }));
  return (
    <div style={{ padding: '10px 12px', borderRadius: '10px', background: 'rgba(255,255,255,0.045)' }}>
      <Row gap={8} justify="space-between">
        <span style={{ minWidth: '0', flex: '1 1 220px' }}>
          <strong style={{ fontSize: '14px' }}>{documentName[d.kind] || d.kind}</strong>
          <span style={{ display: 'block', fontSize: '12.5px', color: colors.muted }}>
            {d.file_name} · {fmtDateTime(d.uploaded_at)}
            {d.note ? ` · ${d.note}` : ''}
          </span>
        </span>
        <Pill tone={d.status === 'verified' ? 'green' : d.status === 'rejected' ? 'red' : 'amber'}>{d.status}</Pill>
        <Button kind="secondary" small busy={action.busy} onClick={view}>
          Open
        </Button>
        {d.status !== 'verified' ? (
          <>
            <Input aria-label="Note" placeholder="Note" value={note} onChange={(e) => setNote(e.target.value)} style={{ width: '140px', height: '32px', fontSize: '13px' }} />
            <Button kind="good" small busy={action.busy} onClick={() => check(true)}>
              Verify
            </Button>
            <Button kind="danger" small busy={action.busy} onClick={() => check(false)}>
              Reject
            </Button>
          </>
        ) : null}
      </Row>
      <Message>{action.error}</Message>
    </div>
  );
}
