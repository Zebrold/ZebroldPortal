// "Who's online": every signed-in staff member joins one private realtime channel and reports Active, or
// Away after 5 minutes without using the page. Only staff can join (see the realtime policy in the migration).
import { useEffect, useSyncExternalStore } from 'react';
import { supabase } from './supabase.js';
import { isStaff, useSession } from './auth.js';

const AWAY_AFTER = 5 * 60 * 1000;
let online = {}; // user id → 'active' | 'away'
let mine = 'active';
const listeners = new Set();
const emit = () => listeners.forEach((l) => l());
const subscribe = (l) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

let channel = null;
let joinedAs = null;
let lastActivity = Date.now();
let timer = null;

function track() {
  if (channel && joinedAs) channel.track({ id: joinedAs, status: mine, at: new Date().toISOString() });
}
function setMine(status) {
  if (status === mine) return;
  mine = status;
  emit();
  track();
}
const onActivity = () => {
  lastActivity = Date.now();
  if (mine === 'away') setMine('active');
};

function join(user) {
  if (!supabase || joinedAs === user.id) return;
  leave();
  joinedAs = user.id;
  channel = supabase.channel('staff-online', { config: { private: true, presence: { key: user.id } } });
  channel
    .on('presence', { event: 'sync' }, () => {
      const next = {};
      for (const [id, metas] of Object.entries(channel.presenceState())) {
        next[id] = metas.some((m) => m.status === 'active') ? 'active' : 'away';
      }
      online = next;
      emit();
    })
    .subscribe((status) => status === 'SUBSCRIBED' && track());
  for (const e of ['pointerdown', 'pointermove', 'keydown', 'scroll', 'focus']) window.addEventListener(e, onActivity, { passive: true });
  timer = setInterval(() => setMine(Date.now() - lastActivity > AWAY_AFTER ? 'away' : 'active'), 10000);
}

function leave() {
  if (channel) supabase.removeChannel(channel);
  channel = null;
  joinedAs = null;
  online = {};
  clearInterval(timer);
  for (const e of ['pointerdown', 'pointermove', 'keydown', 'scroll', 'focus']) window.removeEventListener(e, onActivity);
  emit();
}

/** Keeps the signed-in staff member in the online list. Mount once, near the top of the app. */
export function usePresenceConnection() {
  const user = useSession();
  const staffId = isStaff(user) ? user.id : null;
  useEffect(() => {
    if (staffId) join({ id: staffId });
    else leave();
  }, [staffId]);
}

const getOnline = () => online;
const getMine = () => mine;
/** user id → 'active' | 'away' for everyone online now. */
export const useOnline = () => useSyncExternalStore(subscribe, getOnline);
/** 'active' or 'away' for the signed-in person. */
export const useMyStatus = () => useSyncExternalStore(subscribe, getMine);

/** The presence dot styles the portal shells expect, from the live status. */
export function presenceStyles(status) {
  const away = status === 'away';
  const dot = (size, border) =>
    `position: absolute; right: -3px; bottom: -3px; width: ${size}px; height: ${size}px; border-radius: 50%; border: 2px solid ${border}; background: ${away ? '#9A9A9A' : '#2BAC76'}`;
  return {
    presenceText: away ? 'Away' : 'Active',
    presenceDot: dot(11, '#3B1117'),
    presenceDotTop: dot(10, '#3B1117'),
    presenceDotM: dot(10, '#7B2D36'),
    presenceDotInline: `width: 9px; height: 9px; border-radius: 50%; box-sizing: border-box; ${
      away ? 'border: 2px solid rgba(255,255,255,0.12)' : 'background: #2BAC76'
    }`,
    onActivity,
  };
}
export const usePresenceStyles = () => presenceStyles(useMyStatus());
