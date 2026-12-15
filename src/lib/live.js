// Live data from Supabase: load once, then load again whenever one of the watched tables changes for anyone.
// The database's row level security decides what each person receives, for both the load and the updates.
import { useCallback, useEffect, useRef, useState } from 'react';
import { friendlyError, supabase } from './supabase.js';

/** Awaits a Supabase query and returns its data, or throws its error. */
export async function must(query) {
  const { data, error } = await query;
  if (error) throw error;
  return data;
}

// Every live view on screen, so a change the person makes shows at once everywhere, even before (or without)
// the realtime update for it.
const refreshers = new Set();
let refreshTimer;
export function refreshAll() {
  clearTimeout(refreshTimer);
  refreshTimer = setTimeout(() => refreshers.forEach((run) => run()), 30);
}

/** Calls a database function (see supabase/migrations) and returns its result, or throws a readable error. */
export async function call(fn, args) {
  const { data, error } = await supabase.rpc(fn, args);
  if (error) throw new Error(friendlyError(error));
  refreshAll();
  return data;
}

/** Runs an insert, update or delete, throws a readable error, and refreshes the live views. */
export async function write(query) {
  const { data, error } = await query;
  if (error) throw new Error(friendlyError(error));
  refreshAll();
  return data;
}

let channelCount = 0;
const pollEvery = 20000; // while the realtime connection is down

/**
 * useLive(load, ['tasks'], [deps]) → { data, error, loading, reload }
 * `load` is an async function returning the data. It runs again (debounced) when a watched table changes.
 */
export function useLive(load, tables, deps = []) {
  const [state, setState] = useState({ data: null, error: '', loading: true });
  const loadRef = useRef(load);
  loadRef.current = load;
  const runRef = useRef(() => {});

  useEffect(() => {
    let alive = true;
    let timer;
    const run = async () => {
      try {
        const data = await loadRef.current();
        if (alive) setState({ data, error: '', loading: false });
      } catch (e) {
        if (alive) setState((s) => ({ ...s, error: friendlyError(e), loading: false }));
      }
    };
    runRef.current = run;
    refreshers.add(run);
    run();
    if (!supabase || !tables.length) {
      return () => {
        alive = false;
        refreshers.delete(run);
      };
    }
    const channel = supabase.channel(`live-${++channelCount}`);
    for (const table of tables) {
      channel.on('postgres_changes', { event: '*', schema: 'public', table }, () => {
        clearTimeout(timer);
        timer = setTimeout(run, 120);
      });
    }
    let connected = false;
    channel.subscribe((status) => {
      if (status === 'SUBSCRIBED' && !connected) run(); // catch up on anything missed while connecting
      connected = status === 'SUBSCRIBED';
    });
    // Without realtime (for example on a network that blocks it), load again every so often instead.
    const poll = setInterval(() => !connected && document.visibilityState === 'visible' && run(), pollEvery);
    // Catch up after the tab was asleep or the connection dropped.
    const wake = () => document.visibilityState === 'visible' && run();
    document.addEventListener('visibilitychange', wake);
    window.addEventListener('online', run);
    return () => {
      alive = false;
      refreshers.delete(run);
      clearTimeout(timer);
      clearInterval(poll);
      document.removeEventListener('visibilitychange', wake);
      window.removeEventListener('online', run);
      supabase.removeChannel(channel);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  const reload = useCallback(() => runRef.current(), []);
  return { ...state, reload };
}

/** Staff directory: id → { id, full_name, title, department, role, employee_id, manager_id }. */
export async function loadPeople() {
  const rows = await must(
    supabase
      .from('profiles')
      .select('id, full_name, email, title, department, role, employee_id, manager_id, active')
      .neq('role', 'candidate')
      .order('full_name'),
  );
  return rows;
}
