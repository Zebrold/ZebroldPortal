// Which Careers pages a candidate sees. The pages for later hiring steps (the test, reviews, the offer and joining)
// appear only once one of the candidate's applications has reached that step. routes.js gives each such page its
// step (`after`). The menus, the page search and the address bar all follow this, and it updates live when HR
// moves an application on.
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { portals } from '../routes.js';
import { useSession } from './auth.js';
import { must, useLive } from './live.js';
import { supabase } from './supabase.js';

// The hiring stages in order. Closed applications (not selected, withdrawn) open nothing.
const order = [
  'applied',
  'test_released',
  'test_submitted',
  'reviewed',
  'offer_sent',
  'offer_accepted',
  'documents_submitted',
  'documents_verified',
  'hired',
];
const stepOf = Object.fromEntries(
  portals.careers.pages.filter((p) => p.after).map((p) => [p.slug, order.indexOf(p.after)]),
);

const everything = { ready: true, shows: () => true, reload: () => Promise.resolve() };
const Steps = createContext(everything);

export function CareerStepsProvider({ children }) {
  const session = useSession();
  const id = session?.role === 'candidate' ? session.id : null;
  const { data, error, reload } = useLive(
    async () =>
      id
        ? {
            id,
            stages: (await must(supabase.from('applications').select('stage'))).map((a) => a.stage),
          }
        : null,
    id ? ['applications'] : [],
    [id],
  );
  const value = useMemo(() => {
    if (!id) return everything;
    const mine = data?.id === id ? data.stages : null; // not the previous person's, after switching accounts
    const furthest = Math.max(-1, ...(mine || []).map((stage) => order.indexOf(stage)));
    return {
      ready: !!mine || !!error,
      shows: (slug) => !(slug in stepOf) || furthest >= stepOf[slug],
      reload,
    };
  }, [id, data, error, reload]);
  return <Steps.Provider value={value}>{children}</Steps.Provider>;
}

/** { ready, shows(slug) } for the Careers pages; everything shows for anyone who is not a candidate. */
export const useCareerSteps = () => useContext(Steps);

/**
 * For opening the Careers page `slug` by its address: 'open', 'wait' (still loading) or 'closed'. Before saying
 * 'closed' it asks the database once more, in case HR has just moved the application on and the update is still on
 * its way (for example when the candidate follows a fresh "Go to the Test Room" link).
 */
export function useCareerPage(slug) {
  const { ready, shows, reload } = useCareerSteps();
  const open = !slug || shows(slug);
  const [checked, setChecked] = useState(null); // the slug asked about once more
  useEffect(() => {
    if (ready && !open && checked !== slug) {
      let alive = true;
      reload().finally(() => alive && setChecked(slug));
      return () => {
        alive = false;
      };
    }
  }, [ready, open, checked, slug, reload]);
  if (open) return 'open';
  return ready && checked === slug ? 'closed' : 'wait';
}

/** Shows its children only when the Careers page `slug` is open to this candidate. */
export function CareerStep({ slug, children }) {
  return useCareerSteps().shows(slug) ? children : null;
}
