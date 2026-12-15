// Leave approvals for managers (their team), HR and executives (everyone), live.
import { useState } from 'react';
import { PortalFrame } from '../components/live/PortalFrame.jsx';
import { Button, Card, Empty, Input, Loading, Message, Row, colors, fmtDateTime, useAction } from '../components/live/ui.jsx';
import { useSession } from '../lib/auth.js';
import { call, loadPeople, must, useLive } from '../lib/live.js';
import { supabase } from '../lib/supabase.js';
import { LeaveRow } from './Leave.jsx';

function useTeamLeave(statuses) {
  const me = useSession();
  return useLive(
    async () => {
      const [rows, people] = await Promise.all([
        must(supabase.from('leave_requests').select('*').neq('user_id', me.id).in('status', statuses).order('created_at', { ascending: false }).limit(200)),
        loadPeople(),
      ]);
      return { rows, byId: Object.fromEntries(people.map((p) => [p.id, p])) };
    },
    ['leave_requests'],
    [me.id, statuses.join()],
  );
}

function Decide({ r }) {
  const [note, setNote] = useState('');
  const action = useAction();
  const decide = (approve) => action.run(() => call('decide_leave', { request: r.id, approve, note }));
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', alignItems: 'flex-end' }}>
      <Row gap={6}>
        <Input aria-label="Note (optional)" placeholder="Note (optional)" value={note} onChange={(e) => setNote(e.target.value)} style={{ height: '32px', width: '180px', fontSize: '13px' }} />
        <Button kind="good" small busy={action.busy} onClick={() => decide(true)}>
          Approve
        </Button>
        <Button kind="danger" small busy={action.busy} onClick={() => decide(false)}>
          Reject
        </Button>
      </Row>
      <Message>{action.error}</Message>
    </div>
  );
}

/** Pending requests with Approve and Reject. Also shown on HR's attendance page. */
export function PendingLeave({ compact }) {
  const { data, error, loading } = useTeamLeave(['pending']);
  return (
    <Card title={`Leave waiting for you${data?.rows.length ? ` (${data.rows.length})` : ''}`}>
      <Message>{error}</Message>
      {loading ? <Loading /> : null}
      {data && !data.rows.length ? <Empty>Nothing waiting. New requests appear here the moment they are sent.</Empty> : null}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {(data?.rows || []).slice(0, compact ? 5 : 200).map((r) => (
          <LeaveRow key={r.id} r={r} who={`${data.byId[r.user_id]?.full_name || 'Colleague'} · asked ${fmtDateTime(r.created_at)}`}>
            <Decide r={r} />
          </LeaveRow>
        ))}
      </div>
    </Card>
  );
}

export default function Approvals({ portal, active, title }) {
  const decided = useTeamLeave(['approved', 'rejected', 'cancelled']);
  return (
    <PortalFrame portal={portal} active={active} title={title} icon="clipboard-check" subtitle="Leave requests from your team. Your decision reaches them immediately.">
      <PendingLeave />
      <Card title="Decided">
        <Message>{decided.error}</Message>
        {decided.data && !decided.data.rows.length ? <Empty>No decisions yet.</Empty> : null}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {(decided.data?.rows || []).slice(0, 50).map((r) => (
            <LeaveRow key={r.id} r={r} who={decided.data.byId[r.user_id]?.full_name || 'Colleague'} />
          ))}
        </div>
        <div style={{ fontSize: '12.5px', color: colors.faint, marginTop: '10px' }}>The latest 50 decisions.</div>
      </Card>
    </PortalFrame>
  );
}
