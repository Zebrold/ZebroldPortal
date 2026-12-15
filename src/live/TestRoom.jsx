// The candidate's timed online test. The questions arrive only when the candidate presses Start, the timer
// runs from the server's start time (so reloading does not reset it), answers are kept on this device until
// they are sent, and the test is sent by itself when time runs out. The score is worked out in the database.
import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PortalFrame } from '../components/live/PortalFrame.jsx';
import { Button, Card, Empty, Loading, Message, Pill, Row, buttonStyle, colors, fmtDateTime, useAction } from '../components/live/ui.jsx';
import { call, useLive } from '../lib/live.js';
import { useIsMobile } from '../lib/useIsMobile.js';
import { loadMyApplications } from './MyApplications.jsx';

const saved = (id) => {
  try {
    return JSON.parse(localStorage.getItem(`zebrold.test.${id}`) || 'null');
  } catch {
    return null;
  }
};
const keep = (id, answers) => {
  try {
    localStorage.setItem(`zebrold.test.${id}`, JSON.stringify(answers));
  } catch {
    // storage full or blocked: answers stay in memory only
  }
};
const forget = (id) => {
  try {
    localStorage.removeItem(`zebrold.test.${id}`);
  } catch {
    // nothing to remove
  }
};

export default function TestRoom({ portal, active, title }) {
  const [params, setParams] = useSearchParams();
  const { data, error, loading } = useLive(loadMyApplications, ['applications'], []);
  const tests = (data?.apps || []).filter((a) => a.stage === 'test_released' || a.test_submitted_at);
  const openTests = tests.filter((a) => a.stage === 'test_released');
  const chosen = params.get('app') || (openTests.length === 1 ? openTests[0].id : null);
  const current = tests.find((a) => a.id === chosen && a.stage === 'test_released');

  return (
    <PortalFrame portal={portal} active={active} title={title} icon="clock" subtitle="Online tests HR has released for your applications.">
      <Message>{error}</Message>
      {loading ? <Loading /> : null}
      {current ? (
        <Exam key={current.id} a={current} job={data.jobs[current.job_id]} onDone={() => setParams({}, { replace: true })} />
      ) : data ? (
        <Card title="Your tests">
          {!tests.length ? (
            <Empty>
              No test is open for you. When HR releases one, it appears here and on{' '}
              <Link to="/careers/status" style={{ color: colors.pink, fontWeight: '700' }}>
                Application Status
              </Link>
              .
            </Empty>
          ) : null}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {tests.map((a) => {
              const job = data.jobs[a.job_id];
              return (
                <Row key={a.id} justify="space-between" style={{ padding: '12px 14px', borderRadius: '10px', background: 'rgba(255,255,255,0.045)' }}>
                  <span style={{ minWidth: '0' }}>
                    <strong>{job?.title}</strong>
                    <span style={{ display: 'block', fontSize: '13px', color: colors.muted }}>
                      {a.stage === 'test_released'
                        ? `${job?.test_size} questions · ${job?.test_minutes} minutes${a.test_started_at ? ' · started, still running' : ''}`
                        : `Submitted ${fmtDateTime(a.test_submitted_at)}`}
                    </span>
                  </span>
                  {a.stage === 'test_released' ? (
                    <Button onClick={() => setParams({ app: a.id })}>{a.test_started_at ? 'Continue test' : 'Open test'}</Button>
                  ) : (
                    <Pill tone="green">Score {a.test_score}%</Pill>
                  )}
                </Row>
              );
            })}
          </div>
        </Card>
      ) : null}
    </PortalFrame>
  );
}

function Exam({ a, job, onDone }) {
  const start = useAction();
  const submit = useAction();
  const [test, setTest] = useState(null); // { questions, deadline }
  const [answers, setAnswers] = useState(() => saved(a.id) || []);
  const [left, setLeft] = useState(null);
  const [score, setScore] = useState(null);
  const isMobile = useIsMobile();
  const sent = useRef(false);

  const begin = () =>
    start.run(async () => {
      const r = await call('candidate_start_test', { app: a.id });
      // Use the server's clock: deadline = start + minutes, shifted by how far this device's clock is off.
      const skew = Date.now() - new Date(r.now).getTime();
      setTest({ questions: r.questions || [], deadline: new Date(r.started_at).getTime() + r.minutes * 60000 + skew });
    });

  const send = async () => {
    if (sent.current || !test) return;
    sent.current = true;
    const result = await submit.run(() => call('candidate_submit_test', { app: a.id, answers: test.questions.map((_, i) => answers[i] ?? -1) }));
    if (result === undefined) {
      sent.current = false;
      return;
    }
    forget(a.id);
    setScore(result);
  };
  const sendRef = useRef(send);
  useEffect(() => {
    sendRef.current = send;
  });

  // A test already started continues where it was, with the time that is left.
  useEffect(() => {
    if (a.test_started_at) begin();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!test || score !== null) return undefined;
    const tick = () => {
      const ms = test.deadline - Date.now();
      setLeft(Math.max(0, ms));
      if (ms <= 0) sendRef.current();
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [test, score]);

  // Ask before leaving the page in the middle of a test.
  useEffect(() => {
    if (!test || score !== null) return undefined;
    const warn = (e) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [test, score]);

  const choose = (i, k) => {
    const next = [...answers];
    next[i] = k;
    setAnswers(next);
    keep(a.id, next);
  };

  if (score !== null) {
    return (
      <Card title={`${job?.title}: test submitted`}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <Message tone="good">Your answers reached HR. Your score: {score}%.</Message>
          <div style={{ fontSize: '14px', color: colors.soft }}>HR reviews your application next. You will see every step on Application Status.</div>
          <Row>
            <Link to="/careers/status" style={buttonStyle()}>
              Application Status
            </Link>
            <Button kind="secondary" onClick={onDone}>
              Back to my tests
            </Button>
          </Row>
        </div>
      </Card>
    );
  }

  if (!test) {
    return (
      <Card title={job?.title}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '14.5px', lineHeight: '1.6', color: colors.soft }}>
          {a.test_started_at ? (
            <Loading what="Opening your test" />
          ) : (
            <>
              <div>
                {job?.test_size} multiple-choice questions · {job?.test_minutes} minutes. Once you press Start the timer runs even if you close the page, and
                your answers are sent by themselves when the time is up.
              </div>
              <div>Find a quiet place with a steady connection. Pick one answer per question; you can change answers until you submit.</div>
            </>
          )}
          <Message>{start.error}</Message>
          <Row>
            <Button kind="secondary" onClick={onDone}>
              Not now
            </Button>
            {!a.test_started_at || start.error ? (
              <Button busy={start.busy} onClick={begin}>
                {a.test_started_at ? 'Try again' : 'Start the test'}
              </Button>
            ) : null}
          </Row>
        </div>
      </Card>
    );
  }

  const answered = test.questions.filter((_, i) => answers[i] != null && answers[i] >= 0).length;
  const mins = Math.floor((left ?? 0) / 60000);
  const secs = Math.floor(((left ?? 0) % 60000) / 1000);
  const low = (left ?? 0) < 60000;
  return (
    <>
      <div
        style={{
          position: 'sticky',
          top: isMobile ? '8px' : '0',
          zIndex: '20',
          boxShadow: '0 6px 18px rgba(0,0,0,0.35)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '12px',
          flexWrap: 'wrap',
          padding: '12px 16px',
          borderRadius: '12px',
          background: '#2A0F14',
          border: `1px solid ${low ? colors.red : colors.line}`,
        }}
      >
        <strong>{job?.title}</strong>
        <span style={{ fontSize: '14px', color: colors.muted }}>
          {answered} of {test.questions.length} answered
        </span>
        <span role="timer" aria-live="off" style={{ fontSize: '20px', fontWeight: '900', color: low ? colors.red : colors.text, fontVariantNumeric: 'tabular-nums' }}>
          {mins}:{String(secs).padStart(2, '0')}
        </span>
      </div>
      {test.questions.map((q, i) => (
        <Card key={i}>
          <fieldset style={{ border: '0', margin: '0', padding: '0', minWidth: '0' }}>
            <legend style={{ fontSize: '15.5px', fontWeight: '800', marginBottom: '10px', lineHeight: '1.45', padding: '0' }}>
              {i + 1}. {q.q}
            </legend>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {q.options.map((o, k) => (
                <label
                  key={k}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '10px 12px',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    fontSize: '14.5px',
                    background: answers[i] === k ? 'rgba(123,45,54,0.55)' : 'rgba(255,255,255,0.045)',
                    border: `1px solid ${answers[i] === k ? colors.accent : 'transparent'}`,
                  }}
                >
                  <input type="radio" name={`q-${i}`} checked={answers[i] === k} onChange={() => choose(i, k)} style={{ width: '18px', height: '18px', accentColor: colors.accent, flex: 'none' }} />
                  {o}
                </label>
              ))}
            </div>
          </fieldset>
        </Card>
      ))}
      <Message>{submit.error}</Message>
      <Row justify="flex-end">
        <span style={{ fontSize: '13px', color: colors.muted }}>{answered < test.questions.length ? `${test.questions.length - answered} not answered yet.` : 'All answered.'}</span>
        <Button busy={submit.busy} onClick={send}>
          Submit answers
        </Button>
      </Row>
    </>
  );
}
