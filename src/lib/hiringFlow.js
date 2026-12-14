// The hiring journey shared by the Careers, HR and Employee pages: 11 steps from "Publish job" to "First sign-in".
// Progress is kept in this browser's localStorage, so every open tab stays in step. Replace read/write to use a real API.
const PAGE_ROUTES = {
  HrTestBuilder: '/hr/create-job',
  CareersApply: '/careers/apply',
  HrCandidates: '/hr/candidates',
  CareersAssess: '/careers/test-room',
  HrReviews: '/hr/reviews',
  HrOffers: '/hr/offers',
  CareersOffers: '/careers/offer',
  CareersDocs: '/careers/documents',
  HrDocVerify: '/hr/document-verification',
  HrCredentials: '/hr/credentials',
  EmpHome: '/employee/dashboard',
};

export const hiringFlow = (() => {
  const K = 'zebrold.hiring.v1';
  let mem = { stage: 0 };
  const STEPS = [
    ['Publish job &amp; test', 'HrTestBuilder', 'Publish job &amp; test to Careers', 'Talent Acquisition'],
    ['Apply', 'CareersApply', 'Submit application as Rahul Kumar', 'Applicant'],
    ['Release test', 'HrCandidates', 'Release the timed test to Rahul Kumar', 'Talent Acquisition'],
    ['Take test', 'CareersAssess', '', 'Applicant'],
    ['Review &amp; certificates', 'HrReviews', 'Submit review and verify certificates', 'Talent Acquisition'],
    ['Send offer', 'HrOffers', 'Send offer to Rahul Kumar', 'Talent Acquisition'],
    ['Accept &amp; sign', 'CareersOffers', '', 'Applicant'],
    ['Upload documents', 'CareersDocs', 'Submit all documents for verification', 'Applicant'],
    ['Verify documents', 'HrDocVerify', 'Mark all of Rahul Kumar\u2019s documents verified', 'Talent Acquisition'],
    ['Issue Employee ID', 'HrCredentials', 'Approve &amp; generate Employee credentials', 'Talent Acquisition'],
    ['First sign-in', 'EmpHome', 'Confirm first sign-in and clock in', 'New employee'],
  ];
  const read = () => {
    try {
      const t = window.localStorage.getItem(K);
      return t ? JSON.parse(t) : Object.assign({}, mem);
    } catch {
      return Object.assign({}, mem);
    }
  };
  const write = (o) => {
    mem = o;
    try {
      window.localStorage.setItem(K, JSON.stringify(o));
    } catch {
      /* storage blocked: keep going in memory */
    }
    try {
      window.dispatchEvent(new Event('zbflow'));
    } catch {
      /* storage blocked: keep going in memory */
    }
  };
  const listen = (c) => {
    try {
      const f = () => c.setState({ __zb: Date.now() });
      window.addEventListener('storage', f);
      window.addEventListener('zbflow', f);
      c.__zbOff = () => {
        window.removeEventListener('storage', f);
        window.removeEventListener('zbflow', f);
      };
    } catch {
      /* storage blocked: keep going in memory */
    }
  };
  const adv = (from, fn) => {
    const st = read();
    if (st.stage !== from) return false;
    if (fn) fn(st);
    st.stage = from + 1;
    st.log = (st.log || []).concat([
      STEPS[from][0].replace('&amp;', '&') +
        ' · ' +
        new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    ]);
    write(st);
    return true;
  };
  const wrap = (c, v, name, from, test, fn) => {
    const o = v[name];
    if (typeof o !== 'function') return;
    v[name] = function () {
      const r = o.apply(null, arguments);
      setTimeout(() => {
        if (test(c.state || {})) adv(from, fn);
      }, 80);
      return r;
    };
  };
  const hook = (c, v, page) => {
    const S = read();
    const st = S.stage || 0;
    const A = {
      HrTestBuilder: (s) => {
        s.job = {
          id: 'JB-1040',
          t: (c.state && c.state.title) || 'Quality engineer',
          test: '10 questions · 30 min · pass 60%',
        };
      },
      CareersApply: (s) => {
        s.app = { id: 'APP-2026-0412', name: 'Rahul Kumar', job: (s.job && s.job.t) || 'Quality engineer' };
      },
      HrCandidates: (s) => {
        s.released = true;
      },
      CareersAssess: (s) => {
        s.score = v.resultPct || '80%';
      },
      HrReviews: (s) => {
        s.review = 'Strong pass · 4/5 · certificates verified';
      },
      HrOffers: (s) => {
        s.offer = { id: 'OFF-2026-0412', ctc: '₹7,20,000', join: '4 Jan 2027' };
      },
      CareersOffers: (s) => {
        s.accepted = true;
      },
      CareersDocs: (s) => {
        s.docs = 18;
      },
      HrDocVerify: (s) => {
        s.verified = 18;
      },
      HrCredentials: (s) => {
        s.emp = { id: 'ZB-00151', pw: 'Zb#7Rk-4qT', email: 'rahul.kumar@zebrold.in' };
      },
      EmpHome: (s) => {
        s.signedIn = true;
      },
    };
    const idx = STEPS.findIndex((x) => x[1] === page);
    // connect the page's own buttons to the journey
    if (page === 'HrTestBuilder')
      wrap(c, v, 'publish', 0, (s) => String(s.status || '').indexOf('Published') === 0, A.HrTestBuilder);
    if (page === 'CareersApply') wrap(c, v, 'submit', 1, (s) => !!s.ok, A.CareersApply);
    if (page === 'CareersAssess') {
      wrap(c, v, 'submit', 3, (s) => s.view === 'done', A.CareersAssess);
      if (st >= 3 && c.state && c.state.view === 'wait' && !c.__zbRel) {
        c.__zbRel = true;
        setTimeout(() => c.setState({ view: 'ready' }), 0);
      }
      if (st < 3 && st > 0) {
        v.release = () => {};
      }
    }
    if (page === 'HrReviews') wrap(c, v, 'submit', 4, (s) => !s.err, A.HrReviews);
    if (page === 'HrOffers' && st === 5 && c.state && c.state.f && c.state.f.cand !== 'Rahul Kumar' && !c.__zbPre) {
      c.__zbPre = true;
      setTimeout(
        () =>
          c.setState({
            f: Object.assign({}, c.state.f, {
              cand: 'Rahul Kumar',
              job: 'JB-1040',
              role: 'Quality engineer',
              dept: 'Quality & Testing',
              mgr: 'Meera J.',
              loc: 'Hyderabad plant',
              join: '2027-01-04',
              id: '',
              st: 'Draft',
            }),
            editing: -1,
          }),
        0,
      );
    }
    if (page === 'HrOffers') wrap(c, v, 'send', 5, (s) => /sent|Revised/.test(String(s.msg || '')), A.HrOffers);
    if (page === 'CareersOffers') wrap(c, v, 'sign', 6, (s) => !!(s.signed && s.signed[0]), A.CareersOffers);
    if (page === 'HrDocVerify') wrap(c, v, 'verifyAll', 8, () => true, A.HrDocVerify);
    if (page === 'CareersCredentials' && st >= 10) {
      v.locked = false;
      v.unlocked = true;
    }
    // journey bar
    const here = idx >= 0 && idx === st && STEPS[idx][2];
    const nx = STEPS[Math.min(st, STEPS.length - 1)];
    const done = st >= STEPS.length;
    const who = [
      S.app ? S.app.name + ' · ' + S.app.id : 'No applicant yet',
      S.job ? S.job.t + ' · ' + S.job.id : '',
      S.score ? 'Test ' + S.score : '',
      S.offer ? 'Offer ' + S.offer.id : '',
      S.emp ? 'Employee ID ' + S.emp.id : '',
    ]
      .filter(Boolean)
      .join('  ·  ');
    return Object.assign(v, {
      zbSteps: STEPS.map((x, i) => ({
        t: x[0].replace('&amp;', '&'),
        n: i < st ? '✓' : String(i + 1),
        dot:
          'width: 28px; height: 28px; border-radius: 50%; box-sizing: border-box; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 900; flex: none; ' +
          (i < st
            ? 'background: #7B2D36; color: #FFFFFF; box-shadow: 0 0 0 3px rgba(123,45,54,0.35)'
            : i === st
              ? 'background: rgba(242,184,193,0.14); color: #F2B8C1; border: 2px solid #F2B8C1; box-shadow: 0 0 0 4px rgba(242,184,193,0.12)'
              : 'background: rgba(255,255,255,0.05); color: #8C777B; border: 1.5px solid rgba(255,255,255,0.14)'),
        tc:
          'font-size: 11.5px; font-weight: 800; text-align: center; line-height: 1.25; color: ' +
          (i < st ? '#F5ECEE' : i === st ? '#F2B8C1' : '#8C777B'),
        who: x[3],
        st: i < st ? 'Done' : i === st ? 'In progress' : 'Pending',
        sc:
          'font-size: 10px; font-weight: 800; letter-spacing: 0.04em; padding: 1px 7px; border-radius: 999px; ' +
          (i < st
            ? 'color: #5FD49B; background: rgba(43,172,118,0.14)'
            : i === st
              ? 'color: #F2C14E; background: rgba(242,193,78,0.14)'
              : 'color: #8C777B; background: transparent'),
      })),
      zbCount: Math.min(st, STEPS.length) + ' of ' + STEPS.length + ' steps completed',
      zbPctT: Math.round((Math.min(st, STEPS.length) / STEPS.length) * 100) + '%',
      zbNow: done ? 'All steps completed' : 'Now: ' + nx[0].replace('&amp;', '&') + ' · waiting on ' + nx[3],
      zbLogs: (S.log || []).slice(-4).reverse(),
      zbNoLog: !(S.log || []).length,
      zbWho: who,
      zbPct:
        'height: 100%; border-radius: 999px; background: linear-gradient(90deg, #7B2D36, #C9475A); width: ' +
        Math.round((Math.min(st, STEPS.length) / STEPS.length) * 100) +
        '%',
      zbNext: done
        ? 'Journey complete: Rahul Kumar is now an active employee (ZB-00151).'
        : 'Next: ' + nx[0].replace('&amp;', '&') + ' · ' + nx[3],
      zbHere: !!here && !done,
      zbAway: !here && !done,
      zbDone: done,
      zbActL: here ? STEPS[idx][2].replace('&amp;', '&') : '',
      zbAct: () => {
        if (idx >= 0) adv(idx, A[page]);
      },
      zbHref: PAGE_ROUTES[nx[1]],
      zbGo:
        'Go to ' +
        ({ Hr: 'HR · ', Ca: 'Careers · ', Em: 'Employees · ' }[nx[1].slice(0, 2)] || '') +
        nx[1].replace(/^(Hr|Careers|Emp)/, '').replace(/([a-z])([A-Z])/g, '$1 $2') +
        ' →',
      zbReset: () => write({ stage: 0 }),
      zbLog: (S.log || []).slice(-3).reverse().join('   ·   ') || 'Nothing recorded yet',
    });
  };
  return { listen, hook };
})();
