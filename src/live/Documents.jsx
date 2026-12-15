// Joining documents: after accepting an offer the candidate uploads each document here (stored privately,
// readable only by the candidate and HR), then sends them to HR. HR's checks show up live.
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PortalFrame } from '../components/live/PortalFrame.jsx';
import { Button, Card, Empty, Loading, Message, Pill, Row, colors, fmtDateTime, useAction } from '../components/live/ui.jsx';
import { call, must, refreshAll, useLive, write } from '../lib/live.js';
import { friendlyError, supabase } from '../lib/supabase.js';
import { documentKinds } from './hiring.js';

const bucket = 'candidate-documents';
const maxBytes = 10 * 1024 * 1024;
const accepted = '.pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png';
const docStages = ['offer_accepted', 'documents_submitted', 'documents_verified', 'hired'];

async function loadDocuments() {
  const apps = await must(supabase.from('applications').select('id, job_id, stage, offer').in('stage', docStages).order('created_at', { ascending: false }));
  if (!apps.length) return { apps, jobs: {}, docs: [] };
  const [jobs, docs] = await Promise.all([
    must(supabase.from('jobs').select('id, title').in('id', [...new Set(apps.map((a) => a.job_id))])),
    must(supabase.from('application_documents').select('*').in('application_id', apps.map((a) => a.id)).order('uploaded_at')),
  ]);
  return { apps, jobs: Object.fromEntries(jobs.map((j) => [j.id, j])), docs };
}

export default function Documents({ portal, active, title }) {
  const { data, error, loading } = useLive(loadDocuments, ['applications', 'application_documents'], []);
  return (
    <PortalFrame
      portal={portal}
      active={active}
      title={title}
      icon="file"
      subtitle="Upload a clear PDF, JPG or PNG of each document (up to 10 MB). Only you and Zebrold HR can open them."
    >
      <Message>{error}</Message>
      {loading ? <Loading /> : null}
      {data && !data.apps.length ? (
        <Empty>
          Documents are needed once you accept an offer. Your offers are on{' '}
          <Link to="/careers/offer" style={{ color: colors.pink, fontWeight: '700' }}>
            Offer and Joining Agreements
          </Link>
          .
        </Empty>
      ) : null}
      {(data?.apps || []).map((a) => (
        <DocumentSet key={a.id} a={a} job={data.jobs[a.job_id]} docs={data.docs.filter((d) => d.application_id === a.id)} />
      ))}
    </PortalFrame>
  );
}

function DocumentSet({ a, job, docs }) {
  const send = useAction();
  const editable = a.stage === 'offer_accepted' || a.stage === 'documents_submitted';
  const latest = (kind) => docs.filter((d) => d.kind === kind).at(-1);
  const missing = documentKinds.filter(([kind, , required]) => required && (!latest(kind) || latest(kind).status === 'rejected'));
  const rejected = docs.filter((d) => d.status === 'rejected');

  return (
    <Card title={job?.title || 'Joining documents'} aside={<StageNote stage={a.stage} />}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {documentKinds.map(([kind, label, required]) => (
          <DocumentSlot key={kind} a={a} kind={kind} label={label} required={required} files={docs.filter((d) => d.kind === kind)} editable={editable} />
        ))}
        {rejected.length && editable ? <Message>HR asked for {rejected.length === 1 ? 'one document' : `${rejected.length} documents`} again. Upload a new copy where it says “Upload again”.</Message> : null}
        <Message>{send.error}</Message>
        {a.stage === 'offer_accepted' ? (
          <Row justify="space-between">
            <span style={{ fontSize: '13px', color: colors.muted }}>
              {missing.length ? `Still needed: ${missing.map(([, label]) => label.split(' (')[0]).join(', ')}.` : 'Everything needed is here.'}
            </span>
            <Button disabled={!!missing.length} busy={send.busy} onClick={() => send.run(() => call('candidate_step', { app: a.id, action: 'submit_documents' }))}>
              Send documents to HR
            </Button>
          </Row>
        ) : a.stage === 'documents_submitted' ? (
          <div style={{ fontSize: '13px', color: colors.muted }}>Sent to HR. Anything you upload now reaches HR straight away.</div>
        ) : null}
      </div>
    </Card>
  );
}

function StageNote({ stage }) {
  if (stage === 'offer_accepted') return <Pill tone="amber">Waiting for your uploads</Pill>;
  if (stage === 'documents_submitted') return <Pill tone="amber">HR is checking</Pill>;
  return <Pill tone="green">Verified</Pill>;
}

function DocumentSlot({ a, kind, label, required, files, editable }) {
  const input = useRef(null);
  const action = useAction();
  const [progress, setProgress] = useState('');
  const current = files.at(-1);

  const upload = (file) =>
    action.run(async () => {
      if (!file) return;
      if (file.size > maxBytes) throw new Error('That file is larger than 10 MB. Scan it at a lower resolution or save it as a smaller PDF.');
      if (!/\.(pdf|jpe?g|png)$/i.test(file.name)) throw new Error('Upload a PDF, JPG or PNG file.');
      setProgress('Uploading…');
      const safe = file.name.replace(/[^\w.-]+/g, '_').slice(-80);
      const path = `${a.id}/${kind}-${Date.now()}-${safe}`;
      const { error: upError } = await supabase.storage.from(bucket).upload(path, file, { contentType: file.type || undefined, upsert: false });
      if (upError) throw new Error(friendlyError(upError));
      const { error: rowError } = await supabase.from('application_documents').insert({ application_id: a.id, kind, file_path: path, file_name: file.name.slice(0, 200) });
      if (rowError) {
        await supabase.storage.from(bucket).remove([path]);
        throw new Error(friendlyError(rowError));
      }
      // An earlier copy HR has not verified is replaced by the new one.
      for (const old of files.filter((d) => d.status !== 'verified')) {
        await supabase.from('application_documents').delete().eq('id', old.id);
        await supabase.storage.from(bucket).remove([old.file_path]);
      }
      refreshAll();
    }).finally(() => {
      setProgress('');
      if (input.current) input.current.value = '';
    });

  const open = (d) =>
    action.run(async () => {
      const { data, error } = await supabase.storage.from(bucket).createSignedUrl(d.file_path, 120);
      if (error) throw new Error(friendlyError(error));
      window.open(data.signedUrl, '_blank', 'noopener');
    });

  const remove = (d) =>
    action.run(async () => {
      await write(supabase.from('application_documents').delete().eq('id', d.id));
      await supabase.storage.from(bucket).remove([d.file_path]);
    });

  const tone = !current ? 'grey' : current.status === 'verified' ? 'green' : current.status === 'rejected' ? 'red' : 'amber';
  const state = !current ? (required ? 'Needed' : 'Optional') : current.status === 'verified' ? 'Verified' : current.status === 'rejected' ? 'Upload again' : 'Uploaded';
  const inputId = `doc-${a.id}-${kind}`;

  return (
    <div style={{ padding: '12px 14px', borderRadius: '10px', background: 'rgba(255,255,255,0.045)' }}>
      <Row justify="space-between" gap={10}>
        <span style={{ flex: '1 1 240px', minWidth: '0' }}>
          <strong style={{ fontSize: '14.5px' }}>{label}</strong>
          {current ? (
            <span style={{ display: 'block', fontSize: '12.5px', color: colors.muted, overflowWrap: 'anywhere' }}>
              {current.file_name} · {fmtDateTime(current.uploaded_at)}
              {current.note ? ` · HR: ${current.note}` : ''}
            </span>
          ) : null}
        </span>
        <Pill tone={tone}>{state}</Pill>
        {current ? (
          <Button kind="secondary" small busy={action.busy} onClick={() => open(current)}>
            Open
          </Button>
        ) : null}
        {editable && current && current.status !== 'verified' ? (
          <Button kind="secondary" small busy={action.busy} onClick={() => remove(current)}>
            Remove
          </Button>
        ) : null}
        {editable && (!current || current.status !== 'verified') ? (
          <>
            <input id={inputId} ref={input} type="file" accept={accepted} onChange={(e) => upload(e.target.files?.[0])} style={{ position: 'absolute', width: '1px', height: '1px', opacity: '0', pointerEvents: 'none' }} tabIndex={-1} />
            <Button small busy={action.busy} onClick={() => input.current?.click()}>
              {progress || (current ? 'Replace' : 'Upload')}
            </Button>
          </>
        ) : null}
      </Row>
      <Message>{action.error}</Message>
    </div>
  );
}
