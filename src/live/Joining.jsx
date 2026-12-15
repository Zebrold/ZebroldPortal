// Joining and system access for a candidate who accepted an offer: the joining details from the offer and the
// steps left before their Employees portal account opens.
import { Link } from 'react-router-dom';
import { PortalFrame } from '../components/live/PortalFrame.jsx';
import { Card, Empty, Loading, Message, Pill, colors, fmtDate, fmtDateTime } from '../components/live/ui.jsx';
import { useSession } from '../lib/auth.js';
import { useLive } from '../lib/live.js';
import { loadMyApplications } from './MyApplications.jsx';

const joiningStages = ['offer_accepted', 'documents_submitted', 'documents_verified', 'hired'];

export default function Joining({ portal, active, title }) {
  const me = useSession();
  const { data, error, loading } = useLive(loadMyApplications, ['applications'], []);
  const apps = (data?.apps || []).filter((a) => joiningStages.includes(a.stage));
  return (
    <PortalFrame portal={portal} active={active} title={title} icon="key" subtitle="What is left before your first day, and how you will sign in as a Zebrold employee.">
      <Message>{error}</Message>
      {loading ? <Loading /> : null}
      {data && !apps.length ? (
        <Empty>
          This page fills in once you accept an offer. Your applications are on{' '}
          <Link to="/careers/status" style={{ color: colors.pink, fontWeight: '700' }}>
            Application Status
          </Link>
          .
        </Empty>
      ) : null}
      {apps.map((a) => {
        const job = data.jobs[a.job_id];
        const o = a.offer || {};
        const at = joiningStages.indexOf(a.stage);
        const steps = [
          ['Offer accepted', a.offer_accepted_at ? fmtDateTime(a.offer_accepted_at) : ''],
          ['Joining documents sent to HR', ''],
          ['Documents verified by HR', ''],
          ['Employee ID issued', a.employee_id || ''],
        ];
        return (
          <Card key={a.id} title={o.title || job?.title} aside={<Pill tone={a.stage === 'hired' ? 'green' : 'amber'}>{a.stage === 'hired' ? 'Ready' : 'In progress'}</Pill>}>
            <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '12px', margin: '0 0 16px' }}>
              {[
                ['Joining date', o.joining_date ? fmtDate(o.joining_date) : 'HR will confirm'],
                ['Location', o.location || job?.location || 'HR will confirm'],
                ['Department', job?.department || '—'],
                ['Sign-in email', me?.email],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt style={{ fontSize: '12px', color: colors.muted }}>{label}</dt>
                  <dd style={{ margin: '2px 0 0', fontSize: '15px', fontWeight: '700', overflowWrap: 'anywhere' }}>{value}</dd>
                </div>
              ))}
            </dl>
            <ol style={{ listStyle: 'none', margin: '0', padding: '0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {steps.map(([label, note], i) => {
                const done = i <= at;
                return (
                  <li key={label} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14.5px' }}>
                    <span
                      aria-hidden="true"
                      style={{
                        width: '22px',
                        height: '22px',
                        borderRadius: '50%',
                        flex: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '12px',
                        fontWeight: '900',
                        background: done ? 'rgba(43,172,118,0.2)' : 'rgba(255,255,255,0.07)',
                        color: done ? colors.green : colors.faint,
                      }}
                    >
                      {done ? '✓' : i + 1}
                    </span>
                    <span style={{ color: done ? colors.text : colors.muted }}>
                      {label}
                      {done && note ? <span style={{ color: colors.muted }}> · {note}</span> : null}
                      <span className="visually-hidden">{done ? ' (done)' : ' (to do)'}</span>
                    </span>
                  </li>
                );
              })}
            </ol>
            <div style={{ marginTop: '16px', fontSize: '14px', lineHeight: '1.6', color: colors.soft }}>
              {a.stage === 'offer_accepted' ? (
                <>
                  Next: upload your documents on{' '}
                  <Link to="/careers/documents" style={{ color: colors.pink, fontWeight: '700' }}>
                    Onboarding Documents
                  </Link>
                  .{' '}
                </>
              ) : null}
              When HR issues your Employee ID, this account becomes your employee account: sign in with the same email and password and the
              Employees portal opens, with attendance, leave, tasks and team chat.
            </div>
          </Card>
        );
      })}
    </PortalFrame>
  );
}
