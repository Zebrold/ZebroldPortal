// A candidate's applications, live: where each one is, what to do next, the offer, and the full history.
// view 'offer' shows only applications with an offer (the Offer and Joining Agreements page).
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PortalFrame } from '../components/live/PortalFrame.jsx';
import { Button, Card, Empty, Field, Loading, Message, Pill, Row, TextArea, buttonStyle, colors, fmtDate, fmtDateTime, useAction } from '../components/live/ui.jsx';
import { call, must, useLive } from '../lib/live.js';
import { supabase } from '../lib/supabase.js';
import { journey, journeyStep, stageName, stageTone } from './hiring.js';

export async function loadMyApplications() {
  const apps = await must(supabase.from('applications').select('*').order('created_at', { ascending: false }));
  const ids = [...new Set(apps.map((a) => a.job_id))];
  const [jobs, events] = await Promise.all([
    ids.length ? must(supabase.from('jobs').select('id, title, department, location, kind, test_size, test_minutes').in('id', ids)) : [],
    apps.length ? must(supabase.from('application_events').select('*').in('application_id', apps.map((a) => a.id)).order('created_at')) : [],
  ]);
  return { apps, jobs: Object.fromEntries(jobs.map((j) => [j.id, j])), events };
}

const offerStages = ['offer_sent', 'offer_accepted', 'documents_submitted', 'documents_verified', 'hired'];

export default function MyApplications({ portal, active, title, view }) {
  const { data, error, loading } = useLive(loadMyApplications, ['applications', 'application_events'], []);
  const offers = view === 'offer';
  const apps = (data?.apps || []).filter((a) => !offers || offerStages.includes(a.stage) || (a.stage === 'withdrawn' && a.offer));
  return (
    <PortalFrame
      portal={portal}
      active={active}
      title={title}
      icon={offers ? 'file' : 'clipboard-check'}
      subtitle={offers ? 'Offers from Zebrold IHL. Accept or decline here; your answer reaches HR at once.' : 'Every application you sent, updating live as HR moves it forward.'}
    >
      <Message>{error}</Message>
      {loading ? <Loading /> : null}
      {data && !apps.length ? (
        <Empty>
          {offers ? 'No offer yet. When HR sends you one, it appears here and on Application Status.' : 'You have not applied for a role yet. '}
          {!offers ? (
            <Link to="/careers/jobs" style={{ color: colors.pink, fontWeight: '700' }}>
              See open roles
            </Link>
          ) : null}
        </Empty>
      ) : null}
      {apps.map((a) => (
        <ApplicationCard key={a.id} a={a} job={data.jobs[a.job_id]} events={data.events.filter((e) => e.application_id === a.id)} focusOffer={offers} />
      ))}
    </PortalFrame>
  );
}

function Journey({ stage }) {
  const at = journeyStep(stage);
  const closed = stage === 'rejected' || stage === 'withdrawn';
  return (
    <ol style={{ listStyle: 'none', margin: '0', padding: '0', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(92px, 1fr))', gap: '6px' }}>
      {journey.map(([key, label], i) => {
        const done = !closed && (i < at || stage === 'hired');
        const now = !closed && i === at && stage !== 'hired';
        return (
          <li key={key} aria-current={now ? 'step' : undefined} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <span style={{ height: '5px', borderRadius: '3px', background: done ? colors.green : now ? colors.amber : 'rgba(255,255,255,0.1)' }} />
            <span style={{ fontSize: '12px', fontWeight: now ? '800' : '600', color: done || now ? colors.text : colors.faint }}>
              {done ? '✓ ' : ''}
              {label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

function NextStep({ a, job }) {
  const link = (to, text) => (
    <Link to={to} style={buttonStyle()}>
      {text}
    </Link>
  );
  switch (a.stage) {
    case 'applied':
      return <Message tone="info">HR has your application{job?.test_size ? ' and will release your online test soon' : ' and will review it soon'}.</Message>;
    case 'test_released':
      return (
        <Row justify="space-between">
          <Message tone="info">Your online test is ready: {job?.test_size} questions, {job?.test_minutes} minutes. The timer starts when you press Start.</Message>
          {link(`/careers/test-room?app=${a.id}`, 'Go to the Test Room')}
        </Row>
      );
    case 'test_submitted':
      return <Message tone="info">Test submitted{a.test_score != null ? ` · your score ${a.test_score}%` : ''}. HR is reviewing it.</Message>;
    case 'reviewed':
      return <Message tone="info">HR has reviewed your application. If you are selected, your offer appears here.</Message>;
    case 'offer_sent':
      return null; // the offer card below has the buttons
    case 'offer_accepted':
      return (
        <Row justify="space-between">
          <Message tone="good">You accepted the offer. Next, upload your joining documents.</Message>
          {link('/careers/documents', 'Upload documents')}
        </Row>
      );
    case 'documents_submitted':
      return <Message tone="info">HR is checking your documents. If one needs to be uploaded again, you will see it on Onboarding Documents.</Message>;
    case 'documents_verified':
      return <Message tone="good">Your documents are verified. HR is issuing your Employee ID.</Message>;
    case 'hired':
      return <Message tone="good">Welcome to Zebrold IHL. Your Employee ID is {a.employee_id}. Sign in with the same email to open the Employees portal.</Message>;
    case 'rejected':
      return <Message tone="info">Not selected this time{a.decline_reason ? `: ${a.decline_reason}` : '.'} Thank you for applying; other open roles are on Open Roles.</Message>;
    case 'withdrawn':
      return <Message tone="info">You withdrew this application{a.decline_reason ? `: ${a.decline_reason}` : '.'}</Message>;
    default:
      return null;
  }
}

function ApplicationCard({ a, job, events, focusOffer }) {
  const action = useAction();
  const [leaving, setLeaving] = useState(null); // 'withdraw' | 'decline_offer'
  const [reason, setReason] = useState('');
  const open = !['hired', 'rejected', 'withdrawn'].includes(a.stage);
  const step = (name, note) =>
    action.run(async () => {
      await call('candidate_step', { app: a.id, action: name, note: note || null });
      setLeaving(null);
      setReason('');
    });

  return (
    <Card
      title={job?.title || 'Role'}
      aside={<Pill tone={stageTone(a.stage)}>{stageName[a.stage]}</Pill>}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div style={{ fontSize: '13px', color: colors.muted, marginTop: '-6px' }}>
          {[job?.department, job?.location, job?.kind].filter(Boolean).join(' · ')} · applied {fmtDate(a.created_at)}
        </div>
        {!focusOffer ? <Journey stage={a.stage} /> : null}
        <NextStep a={a} job={job} />
        {a.offer ? <Offer a={a} onAccept={() => step('accept_offer')} onDecline={() => setLeaving('decline_offer')} busy={action.busy} /> : null}
        {leaving ? (
          <div style={{ padding: '12px', borderRadius: '10px', background: 'rgba(201,71,90,0.1)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <Field label={leaving === 'withdraw' ? 'Withdraw this application? Tell HR why (optional)' : 'Decline this offer? Tell HR why (optional)'}>
              <TextArea value={reason} maxLength={1000} onChange={(e) => setReason(e.target.value)} />
            </Field>
            <Row justify="flex-end">
              <Button kind="secondary" small onClick={() => setLeaving(null)}>
                Keep it
              </Button>
              <Button kind="danger" small busy={action.busy} onClick={() => step(leaving, reason.trim())}>
                {leaving === 'withdraw' ? 'Withdraw application' : 'Decline offer'}
              </Button>
            </Row>
          </div>
        ) : null}
        <Message>{action.error}</Message>
        {!focusOffer ? (
          <details>
            <summary style={{ cursor: 'pointer', fontSize: '13.5px', fontWeight: '700', color: colors.soft }}>History ({events.length})</summary>
            <div style={{ marginTop: '8px' }}>
              {events.map((e) => (
                <div key={e.id} style={{ fontSize: '13px', padding: '3px 0', color: colors.soft }}>
                  {fmtDateTime(e.created_at)} · {stageName[e.stage] || e.stage}
                  {e.note ? ` · ${e.note}` : ''}
                </div>
              ))}
            </div>
          </details>
        ) : null}
        {open && !leaving && a.stage !== 'offer_sent' ? (
          <Row justify="flex-end">
            <Button kind="secondary" small onClick={() => setLeaving('withdraw')}>
              Withdraw application
            </Button>
          </Row>
        ) : null}
      </div>
    </Card>
  );
}

function Offer({ a, onAccept, onDecline, busy }) {
  const o = a.offer || {};
  const rows = [
    ['Role', o.title],
    ['Salary (CTC per year)', o.salary],
    ['Joining date', o.joining_date ? fmtDate(o.joining_date) : ''],
    ['Location', o.location],
  ].filter(([, value]) => value);
  return (
    <div style={{ padding: '14px', borderRadius: '12px', background: 'rgba(255,255,255,0.045)', border: `1px solid ${colors.line}` }}>
      <strong style={{ fontSize: '15px' }}>Offer letter</strong>
      <span style={{ fontSize: '12.5px', color: colors.faint }}> · sent {fmtDateTime(a.offer_sent_at)}</span>
      <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '10px', margin: '12px 0 0' }}>
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt style={{ fontSize: '12px', color: colors.muted }}>{label}</dt>
            <dd style={{ margin: '2px 0 0', fontSize: '15px', fontWeight: '700' }}>{value}</dd>
          </div>
        ))}
      </dl>
      {o.note ? <div style={{ whiteSpace: 'pre-wrap', marginTop: '10px', fontSize: '14px', lineHeight: '1.55', color: colors.soft }}>{o.note}</div> : null}
      {a.stage === 'offer_sent' ? (
        <Row justify="flex-end" style={{ marginTop: '12px' }}>
          <Button kind="secondary" onClick={onDecline}>
            Decline
          </Button>
          <Button kind="good" busy={busy} onClick={onAccept}>
            Accept offer
          </Button>
        </Row>
      ) : a.offer_accepted_at ? (
        <div style={{ marginTop: '10px', fontSize: '13px', color: colors.green, fontWeight: '700' }}>Accepted {fmtDateTime(a.offer_accepted_at)}</div>
      ) : null}
    </div>
  );
}
