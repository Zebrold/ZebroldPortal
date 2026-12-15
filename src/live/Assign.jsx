// Assign Work, for managers and executives: give someone a task and follow it live.
import { useState } from 'react';
import { PortalFrame } from '../components/live/PortalFrame.jsx';
import { Button, Card, Empty, Grid, Loading, Message, Select, Stat } from '../components/live/ui.jsx';
import { useSession } from '../lib/auth.js';
import { loadPeople, must, useLive } from '../lib/live.js';
import { supabase } from '../lib/supabase.js';
import { indiaToday } from './Attendance.jsx';
import { TaskDialog, TaskList } from './Tasks.jsx';

export default function Assign({ portal, active, title }) {
  const me = useSession();
  const [open, setOpen] = useState(null);
  const [who, setWho] = useState('');
  const { data, error, loading } = useLive(
    async () => {
      const [tasks, people] = await Promise.all([
        must(supabase.from('tasks').select('*').eq('created_by', me.id).neq('assignee_id', me.id).order('updated_at', { ascending: false }).limit(500)),
        loadPeople(),
      ]);
      return { tasks, people: people.filter((p) => p.active), byId: Object.fromEntries(people.map((p) => [p.id, p])) };
    },
    ['tasks'],
    [me.id],
  );
  const team = (data?.people || []).filter((p) => p.manager_id === me.id);
  const choices = (data?.people || []).filter((p) => p.id !== me.id);
  const tasks = (data?.tasks || []).filter((t) => !who || t.assignee_id === who);
  const open_ = tasks.filter((t) => t.status !== 'done');

  return (
    <PortalFrame
      portal={portal}
      active={active}
      title={title}
      icon="task"
      subtitle="Give work to people and see where it stands. They see it on their task board at once."
      actions={
        <Button onClick={() => setOpen({ assignee_id: team[0]?.id || choices[0]?.id })} disabled={!choices.length}>
          Assign a task
        </Button>
      }
    >
      <Grid>
        <Stat label="Open tasks you gave" value={open_.length} />
        <Stat label="Late" value={open_.filter((t) => t.due_date && t.due_date < indiaToday()).length} tone="red" />
        <Stat label="Done" value={tasks.filter((t) => t.status === 'done').length} tone="green" />
      </Grid>
      <Card
        title="Work you gave"
        aside={
          <Select aria-label="Person" value={who} onChange={(e) => setWho(e.target.value)} style={{ width: 'auto', height: '36px' }}>
            <option value="">Everyone</option>
            {choices.map((p) => (
              <option key={p.id} value={p.id}>
                {p.full_name}
              </option>
            ))}
          </Select>
        }
      >
        <Message>{error}</Message>
        {loading ? <Loading /> : null}
        {data && !choices.length ? <Empty>No colleagues have accounts yet. IT or HR adds people under Users or Employee Credentials.</Empty> : null}
        {data && choices.length ? <TaskList tasks={tasks} byId={data.byId} onOpen={setOpen} /> : null}
      </Card>
      {open ? (
        <TaskDialog
          task={open}
          me={me}
          people={[...team, ...choices.filter((p) => !team.includes(p))]}
          byId={data?.byId || {}}
          canPickAssignee
          onClose={() => setOpen(null)}
        />
      ) : null}
    </PortalFrame>
  );
}
