// My attendance: clock in and out (times come from the server) and my recent days.
import { useEffect, useState } from 'react';
import { PortalFrame } from '../components/live/PortalFrame.jsx';
import { Button, Card, Empty, Grid, Loading, Message, Pill, Row, Stat, colors, fmtDate, fmtTime, useAction } from '../components/live/ui.jsx';
import { useSession } from '../lib/auth.js';
import { call, must, useLive } from '../lib/live.js';
import { supabase } from '../lib/supabase.js';

export const indiaToday = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });

export const worked = (row, now = Date.now()) => {
  if (!row?.clock_in) return 0;
  return Math.max(0, (row.clock_out ? new Date(row.clock_out) : new Date(now)) - new Date(row.clock_in));
};
export const hours = (ms) => {
  const m = Math.round(ms / 60000);
  return `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m`;
};

/** The clock in / clock out card, also used on the dashboards. */
export function ClockCard({ compact }) {
  const me = useSession();
  const today = indiaToday();
  const { data, error, reload } = useLive(
    () => must(supabase.from('attendance').select('*').eq('user_id', me.id).eq('day', today).maybeSingle()),
    ['attendance'],
    [me.id, today],
  );
  const action = useAction();
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(t);
  }, []);
  const clockedIn = data?.clock_in && !data?.clock_out;
  const press = (fn) =>
    action.run(async () => {
      await call(fn);
      reload();
    });

  return (
    <Card
      title={compact ? 'Today' : `Today · ${fmtDate(new Date(), { weekday: 'long', day: 'numeric', month: 'long' })}`}
      aside={clockedIn ? <Pill tone="green">Clocked in</Pill> : data?.clock_out ? <Pill>Clocked out</Pill> : <Pill tone="amber">Not clocked in</Pill>}
    >
      <Row justify="space-between" gap={16}>
        <div style={{ fontSize: '15px', lineHeight: '1.6', color: colors.soft }}>
          {data?.clock_in ? (
            <>
              In at <strong style={{ color: colors.text }}>{fmtTime(data.clock_in)}</strong>
              {data.clock_out ? (
                <>
                  {' '}
                  · out at <strong style={{ color: colors.text }}>{fmtTime(data.clock_out)}</strong>
                </>
              ) : null}
              <br />
              Worked <strong style={{ color: colors.text }}>{hours(worked(data, now))}</strong>
            </>
          ) : (
            'Clock in when you start work. The time is taken from the server.'
          )}
        </div>
        {clockedIn ? (
          <Button kind="secondary" busy={action.busy} onClick={() => press('clock_out')}>
            Clock out
          </Button>
        ) : (
          <Button busy={action.busy} onClick={() => press('clock_in')}>
            {data?.clock_out ? 'Clock in again' : 'Clock in'}
          </Button>
        )}
      </Row>
      <div style={{ marginTop: '10px' }}>
        <Message>{action.error || error}</Message>
      </div>
    </Card>
  );
}

export default function Attendance({ portal, active, title }) {
  const me = useSession();
  const [since] = useState(() => new Date(Date.now() - 62 * 86400000).toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' }));
  const { data, error, loading } = useLive(
    () => must(supabase.from('attendance').select('*').eq('user_id', me.id).gte('day', since).order('day', { ascending: false })),
    ['attendance'],
    [me.id, since],
  );
  const month = indiaToday().slice(0, 7);
  const thisMonth = (data || []).filter((r) => r.day.startsWith(month));
  const total = thisMonth.reduce((sum, r) => sum + (r.clock_out ? worked(r) : 0), 0);
  const closed = thisMonth.filter((r) => r.clock_out).length;

  return (
    <PortalFrame portal={portal} active={active} title={title} icon="clock" subtitle="Clock in and out, and see your days. Leave requests are under Leave and Time-Off.">
      <ClockCard />
      <Grid>
        <Stat label="Days worked this month" value={thisMonth.length} />
        <Stat label="Hours this month" value={hours(total)} note={closed ? `about ${hours(total / closed)} a day` : ''} />
        <Stat label="Missing clock-outs" value={thisMonth.filter((r) => !r.clock_out && r.day !== indiaToday()).length} tone="amber" />
      </Grid>
      <Card title="Last two months">
        <Message>{error}</Message>
        {loading ? <Loading /> : null}
        {data && !data.length ? <Empty>No attendance yet. Your days appear here after you clock in.</Empty> : null}
        {data && data.length ? (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px', minWidth: '420px' }}>
              <thead>
                <tr style={{ color: colors.muted, textAlign: 'left' }}>
                  <th style={th}>Day</th>
                  <th style={th}>In</th>
                  <th style={th}>Out</th>
                  <th style={th}>Worked</th>
                </tr>
              </thead>
              <tbody>
                {data.map((r) => (
                  <tr key={r.id} style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                    <td style={td}>{fmtDate(r.day + 'T12:00:00', { weekday: 'short', day: 'numeric', month: 'short' })}</td>
                    <td style={td}>{fmtTime(r.clock_in)}</td>
                    <td style={td}>{r.clock_out ? fmtTime(r.clock_out) : r.day === indiaToday() ? <Pill tone="green">Working</Pill> : <Pill tone="amber">Missing</Pill>}</td>
                    <td style={td}>{r.clock_out ? hours(worked(r)) : ''}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
      </Card>
    </PortalFrame>
  );
}

export const th = { padding: '8px 10px', fontWeight: '700', fontSize: '12.5px' };
export const td = { padding: '10px', verticalAlign: 'middle' };
