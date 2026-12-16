// Runs the portal's migrations on a local, in-memory Postgres (PGlite) with small stand-ins for Supabase's auth,
// storage and realtime schemas, then checks every security rule and server action the way each role meets them.
// Nothing touches the real database. Usage: npm run db:test
import { readFileSync, readdirSync } from 'node:fs';
import { PGlite } from '@electric-sql/pglite';
import { pgcrypto } from '@electric-sql/pglite/contrib/pgcrypto';

const dir = new URL('../migrations/', import.meta.url);
const migration = readdirSync(dir)
  .filter((f) => f.endsWith('.sql'))
  .sort()
  .map((f) => readFileSync(new URL(f, dir), 'utf8'))
  .join('\n');
const stubs = readFileSync(new URL('./supabase-stubs.sql', import.meta.url), 'utf8');
const db = await PGlite.create({ extensions: { pgcrypto } });

let pass = 0;
const failures = [];
const ok = (name, cond, extra = '') => {
  if (cond) pass++;
  else failures.push(`${name}${extra ? ` → ${extra}` : ''}`);
};

const asUser = async (user, fn) => {
  await db.query(`select set_config('request.jwt.claim.sub', $1, false)`, [user?.id || '']);
  await db.exec(`set role ${user ? 'authenticated' : 'anon'}`);
  try {
    return await fn();
  } finally {
    await db.exec('reset role');
    await db.query(`select set_config('request.jwt.claim.sub', '', false)`);
  }
};
const q = (user, sql, params) => asUser(user, async () => (await db.query(sql, params)).rows);
const fails = async (name, user, sql, params, pattern) => {
  try {
    await q(user, sql, params);
    failures.push(`${name} → should have failed but worked`);
  } catch (e) {
    if (pattern && !pattern.test(e.message)) failures.push(`${name} → wrong error: ${e.message}`);
    else pass++;
  }
};
const works = async (name, user, sql, params) => {
  try {
    return await q(user, sql, params);
  } catch (e) {
    failures.push(`${name} → ${e.message}`);
    return [];
  }
};
const admin = async (sql, params) => (await db.query(sql, params)).rows;
const signup = async (email, { confirmed = true, meta = {} } = {}) => {
  const [u] = await admin(
    `insert into auth.users (email, email_confirmed_at, raw_user_meta_data) values ($1, $2, $3) returning id, email`,
    [email, confirmed ? new Date().toISOString() : null, meta],
  );
  return u;
};
const profile = async (u) => (await admin('select * from public.profiles where id = $1', [u.id]))[0];

// ── Migration ──
await db.exec(stubs);
try {
  await db.exec(migration);
  pass++;
} catch (e) {
  console.log('MIGRATION FAILED:', e.message, e.where || '', e.position || '');
  process.exit(1);
}
try {
  await db.exec(migration);
  pass++;
} catch (e) {
  failures.push(`running the migration a second time → ${e.message}`);
}

// ── Accounts and roles ──
await admin(
  `insert into public.staff_invites (email, full_name, role, title, department, employee_id)
   values ('ceo@zebrold.in', 'K. Raman', 'executive', 'Chief Executive', 'Executive Office', 'ZB-00001')`,
);
const ceo = await signup('CEO@zebrold.in');
let p = await profile(ceo);
ok('first admin gets the executive role from the seeded invite', p.role === 'executive' && p.employee_id === 'ZB-00001', JSON.stringify(p));

await works('executive invites HR', ceo, `insert into public.staff_invites (email, full_name, role, title, department) values ('hr@zebrold.in', 'Meera HR', 'hr', 'HR Lead', 'HR & Administration')`);
await works('executive invites IT', ceo, `insert into public.staff_invites (email, full_name, role, department) values ('it@zebrold.in', 'Ravi IT', 'it', 'IT & Systems')`);
await works('executive invites a manager', ceo, `insert into public.staff_invites (email, full_name, role, department, employee_id) values ('mgr@zebrold.in', 'Priya Manager', 'manager', 'Manufacturing & Assembly', 'ZB-00010')`);
await works('executive invites finance', ceo, `insert into public.staff_invites (email, full_name, role, department) values ('fin@zebrold.in', 'Arjun Finance', 'finance', 'Finance')`);
const hr = await signup('hr@zebrold.in');
const it = await signup('it@zebrold.in');
const mgr = await signup('mgr@zebrold.in');
const fin = await signup('fin@zebrold.in');
ok('invited HR becomes hr', (await profile(hr)).role === 'hr');
ok('invited IT becomes it', (await profile(it)).role === 'it');
ok('invited manager becomes manager', (await profile(mgr)).role === 'manager');
ok('invite marked as claimed', (await admin(`select claimed_by from public.staff_invites where email = 'hr@zebrold.in'`))[0].claimed_by === hr.id);

await fails('HR cannot invite an executive', hr, `insert into public.staff_invites (email, full_name, role) values ('x@zebrold.in', 'X', 'executive')`, [], /row-level security/);
await fails('IT cannot invite an executive', it, `insert into public.staff_invites (email, full_name, role) values ('x@zebrold.in', 'X', 'executive')`, [], /row-level security/);
await fails('no invite can make a candidate', hr, `insert into public.staff_invites (email, full_name, role) values ('x@zebrold.in', 'X', 'candidate')`, [], /check/);
await works('HR invites an employee under the manager', hr, `insert into public.staff_invites (email, full_name, role, department, manager_id) values ('emp@zebrold.in', 'Ananya Employee', 'employee', 'Manufacturing & Assembly', $1)`, [mgr.id]);

const emp = await signup('emp@zebrold.in', { confirmed: false });
ok('staff role waits until the email is confirmed', (await profile(emp)).role === 'candidate');
await admin(`update auth.users set email_confirmed_at = now() where id = $1`, [emp.id]);
p = await profile(emp);
ok('staff role applied on confirming the email', p.role === 'employee' && p.manager_id === mgr.id && p.full_name === 'Ananya Employee', JSON.stringify(p));

const cand = await signup('cand@gmail.com', { meta: { full_name: 'Kiran Candidate', phone: '9876543210', candidate_profile: { who: 'Student', college: 'JNTU' } } });
p = await profile(cand);
ok('self sign-up is a candidate with its details', p.role === 'candidate' && p.full_name === 'Kiran Candidate' && p.phone === '9876543210' && p.candidate_profile.college === 'JNTU');
const cand2 = await signup('other@gmail.com', { meta: { full_name: 'Other Candidate' } });

// Someone signing up with an invited email they do not own never gets the role (they cannot confirm it).
await works('HR invites a second employee', hr, `insert into public.staff_invites (email, full_name, role) values ('new@zebrold.in', 'New Person', 'employee')`);
const squatter = await signup('new@zebrold.in', { confirmed: false });
ok('unconfirmed sign-up with an invited email stays a candidate', (await profile(squatter)).role === 'candidate');

// Reading people
ok('candidate sees only their own profile', (await works('candidate reads profiles', cand, 'select id from public.profiles')).length === 1);
const empSees = await works('employee reads profiles', emp, 'select role from public.profiles');
ok('employee sees staff but no candidates', empSees.length > 3 && empSees.every((r) => r.role !== 'candidate'), JSON.stringify(empSees));
const hrSees = await works('HR reads profiles', hr, 'select role from public.profiles');
ok('HR sees candidates too', hrSees.some((r) => r.role === 'candidate'));
ok('employee cannot read invites', (await works('employee reads invites', emp, 'select * from public.staff_invites')).length === 0);

// Changing people
await fails('employee cannot change their own role', emp, `update public.profiles set role = 'executive' where id = $1`, [emp.id], /permission denied/);
await works('employee changes their own name and phone', emp, `update public.profiles set full_name = 'Ananya I.', phone = '9000000000' where id = $1`, [emp.id]);
ok('own name changed', (await profile(emp)).full_name === 'Ananya I.');
const other = await works('employee tries to rename the manager', emp, `update public.profiles set full_name = 'Hacked' where id = $1 returning id`, [mgr.id]);
ok('nobody can edit someone else’s profile', other.length === 0 && (await profile(mgr)).full_name === 'Priya Manager');
await works('candidate saves education details', cand, `update public.profiles set candidate_profile = '{"who":"Student","college":"Osmania"}' where id = $1`, [cand.id]);
await fails('employee cannot use admin_update_profile', emp, `select public.admin_update_profile($1, 'executive', null, null, null, null, true)`, [emp.id], /Only HR, IT or an executive/);
await fails('HR cannot make an executive', hr, `select public.admin_update_profile($1, 'executive', null, null, null, null, true)`, [emp.id], /Only an executive/);
await fails('executive cannot lock themselves out', ceo, `select public.admin_update_profile($1, 'employee', null, null, null, null, true)`, [ceo.id], /cannot change your own role/);
await works('IT changes a title', it, `select public.admin_update_profile($1, 'employee', 'Assembly Technician', 'Manufacturing & Assembly', $2, 'ZB-00011', true)`, [emp.id, mgr.id]);
ok('title and Employee ID saved', (await profile(emp)).title === 'Assembly Technician' && (await profile(emp)).employee_id === 'ZB-00011');

// ── Team chat ──
const chans = await works('employee lists channels', emp, `select id, name from public.chat_channels`);
ok('six company channels exist', chans.length === 6, chans.length);
ok('candidates see no chat', (await works('candidate lists channels', cand, 'select id from public.chat_channels')).length === 0);
const general = chans.find((c) => c.name === 'general').id;
await works('employee sends a message', emp, `insert into public.chat_messages (channel_id, body) values ($1, 'Hello team')`, [general]);
ok('manager reads it', (await works('manager reads general', mgr, 'select body from public.chat_messages where channel_id = $1', [general])).some((m) => m.body === 'Hello team'));
await fails('candidate cannot post', cand, `insert into public.chat_messages (channel_id, body) values ($1, 'hi')`, [general], /row-level security/);
await fails('nobody can post as someone else', emp, `insert into public.chat_messages (channel_id, sender_id, body) values ($1, $2, 'fake')`, [general, mgr.id], /row-level security/);
const [{ open_dm: dm }] = await works('employee opens a DM with the manager', emp, 'select public.open_dm($1)', [mgr.id]);
const [{ open_dm: dm2 }] = await works('manager opens the same DM', mgr, 'select public.open_dm($1)', [emp.id]);
ok('both sides get the same conversation', dm && dm === dm2);
await works('DM message', emp, `insert into public.chat_messages (channel_id, body) values ($1, 'private note')`, [dm]);
ok('HR cannot read a DM between others', (await works('HR reads DM', hr, 'select * from public.chat_messages where channel_id = $1', [dm])).length === 0);
ok('manager reads the DM', (await works('manager reads DM', mgr, 'select * from public.chat_messages where channel_id = $1', [dm])).length === 1);
await fails('cannot DM a candidate', emp, 'select public.open_dm($1)', [cand.id], /not on the staff directory/);
const made = await works('staff creates a channel and reads it back at once', emp, `insert into public.chat_channels (name, kind, created_by) values ('night-shift', 'channel', $1) returning id`, [emp.id]);
ok('a new channel comes back from its insert', made.length === 1);
const [newMsg] = await works('sender reads back their message at once', emp, `insert into public.chat_messages (channel_id, body) values ($1, 'first') returning id`, [made[0]?.id]);
ok('a new message comes back from its insert', !!newMsg);
ok('candidates cannot read DMs or channels by id', (await works('candidate reads DM', cand, 'select * from public.chat_channels where id = $1', [dm])).length === 0);
await fails('cannot create a fake DM directly', emp, `insert into public.chat_channels (name, kind, created_by) values ('dm', 'dm', $1)`, [emp.id], /row-level security/);
const del = await works('employee tries to delete the manager’s message', emp, `delete from public.chat_messages where sender_id = $1 returning id`, [mgr.id]);
ok('cannot delete other people’s messages', del.length === 0);
await works('read marker saved', emp, `insert into public.chat_members (channel_id, user_id, last_read_at) values ($1, $2, now()) on conflict (channel_id, user_id) do update set last_read_at = now()`, [general, emp.id]);

// ── Attendance ──
const [ci] = await works('employee clocks in', emp, 'select * from public.clock_in()');
ok('clock-in recorded with server time', ci?.clock_in && !ci.clock_out);
const [co] = await works('employee clocks out', emp, 'select * from public.clock_out()');
ok('clock-out recorded', !!co?.clock_out);
const [again] = await works('employee clocks in again', emp, 'select * from public.clock_in()');
ok('clocking in again reopens the day', again && !again.clock_out);
await fails('candidate cannot clock in', cand, 'select public.clock_in()', [], /staff accounts/);
await fails('nobody can write attendance directly', emp, `insert into public.attendance (user_id, day, clock_in) values ($1, current_date - 1, now() - interval '1 day')`, [emp.id], /row-level security/);
ok('manager sees their report’s attendance', (await works('manager reads attendance', mgr, 'select * from public.attendance where user_id = $1', [emp.id])).length === 1);
ok('finance does not see it', (await works('finance reads attendance', fin, 'select * from public.attendance where user_id = $1', [emp.id])).length === 0);
await fails('clock out twice in a row is fine, but not without clocking in', fin, 'select public.clock_out()', [], /not clocked in/);

// ── Leave ──
const [lr] = await works('employee asks for leave', emp, `insert into public.leave_requests (kind, start_date, end_date, days, reason) values ('Casual leave', current_date + 3, current_date + 4, 2, 'Family function') returning id`);
await fails('cannot file leave as already approved', emp, `insert into public.leave_requests (kind, start_date, end_date, days, status) values ('Sick leave', current_date, current_date, 1, 'approved')`, [], /row-level security/);
await fails('cannot approve your own leave', emp, 'select public.decide_leave($1, true, null)', [lr.id], /your own/);
await fails('finance cannot approve others’ leave', fin, 'select public.decide_leave($1, true, null)', [lr.id], /Only their manager/);
await works('manager approves', mgr, `select public.decide_leave($1, true, 'Enjoy')`, [lr.id]);
const [lrDone] = await admin('select status, decided_by from public.leave_requests where id = $1', [lr.id]);
ok('leave approved by the manager', lrDone.status === 'approved' && lrDone.decided_by === mgr.id);
await fails('cannot decide twice', hr, 'select public.decide_leave($1, false, null)', [lr.id], /already approved/);
const [lr2] = await works('employee asks again', emp, `insert into public.leave_requests (kind, start_date, end_date, days) values ('Sick leave', current_date, current_date, 0.5) returning id`);
await works('employee cancels a pending request', emp, 'select public.cancel_leave($1)', [lr2.id]);
await fails('cannot cancel an approved request', emp, 'select public.cancel_leave($1)', [lr.id], /pending/);
ok('a request cannot be changed directly', (await works('employee updates leave', emp, `update public.leave_requests set status = 'approved' where id = $1 returning id`, [lr2.id])).length === 0);
ok('direct update changed nothing', (await admin('select status from public.leave_requests where id = $1', [lr2.id]))[0].status === 'cancelled');

// ── Tasks ──
const [t1] = await works('manager assigns a task', mgr, `insert into public.tasks (title, assignee_id, priority, due_date) values ('Calibrate press 3', $1, 'high', current_date + 1) returning id`, [emp.id]);
await fails('employee cannot assign work to the manager', emp, `insert into public.tasks (title, assignee_id) values ('Do my job', $1)`, [mgr.id], /row-level security/);
await works('employee adds a task for themselves', emp, `insert into public.tasks (title, assignee_id) values ('Read safety manual', $1)`, [emp.id]);
const moved = await works('employee moves the task', emp, `update public.tasks set status = 'doing' where id = $1 returning id`, [t1.id]);
ok('assignee can move a task', moved.length === 1);
ok('finance cannot see the employee’s tasks', (await works('finance reads tasks', fin, 'select * from public.tasks where assignee_id = $1', [emp.id])).length === 0);
const gone = await works('employee tries to delete the manager’s task', emp, 'delete from public.tasks where id = $1 returning id', [t1.id]);
ok('only the creator deletes a task', gone.length === 0);
await fails('candidate cannot add tasks', cand, `insert into public.tasks (title, assignee_id) values ('x', $1)`, [cand.id], /row-level security/);

// ── Hiring ──
const job = { title: 'Quality Engineer', department: 'Quality & Testing', location: 'Hyderabad', kind: 'Full-time', status: 'published', test_minutes: 20, pass_percent: 60, test_questions: [{ q: '2+2?', options: ['3', '4'] }, { q: 'Red?', options: ['Red', 'Blue'] }, { q: 'C?', options: ['A', 'B', 'C'] }] };
await fails('the answer key must match the questions', hr, 'select public.hr_save_job($1, $2)', [job, [1, 0]], /right answer/);
await fails('employees cannot create jobs', emp, 'select public.hr_save_job($1, $2)', [job, [1, 0, 2]], /Only HR/);
const [{ hr_save_job: jobId }] = await works('HR creates a published job with a test', hr, 'select public.hr_save_job($1, $2)', [job, [1, 0, 2]]);
const [draftRow] = await works('HR creates a draft', hr, 'select public.hr_save_job($1, $2)', [{ ...job, title: 'Draft role', status: 'draft', test_questions: [] }, []]);
const seen = await works('candidate lists jobs', cand, 'select * from public.jobs');
ok('candidates see published jobs only', seen.length === 1 && seen[0].id === jobId && seen[0].test_size === 3, JSON.stringify(seen.map((j) => j.title)));
ok('job rows carry no questions', !('test_questions' in (seen[0] || {})));
ok('candidates cannot read tests or answers', (await works('candidate reads job_tests', cand, 'select * from public.job_tests')).length === 0);
await fails('HR cannot write answer keys directly', hr, `update public.job_tests set answers = '{0,0,0}' returning job_id`, [], /permission denied/);
ok('HR reads the test to edit it', (await works('HR reads job_tests', hr, 'select * from public.job_tests where job_id = $1', [jobId]))[0]?.answers?.join() === '1,0,2');
await fails('cannot apply to a draft', cand, 'insert into public.applications (job_id) values ($1)', [draftRow.hr_save_job], /row-level security/);
const [app] = await works('candidate applies', cand, `insert into public.applications (job_id, cover_note) values ($1, 'I love testing') returning id, stage`, [jobId]);
ok('application starts as applied', app?.stage === 'applied');
await fails('cannot apply twice', cand, 'insert into public.applications (job_id) values ($1)', [jobId], /duplicate key/);
await fails('cannot apply straight into hired', cand2, `insert into public.applications (job_id, stage) values ($1, 'hired')`, [jobId], /row-level security/);
await fails('staff cannot apply as candidates', emp, 'insert into public.applications (job_id) values ($1)', [jobId], /row-level security/);
ok('other candidates cannot see this application', (await works('other candidate reads applications', cand2, 'select * from public.applications')).length === 0);
ok('candidate cannot change their own stage', (await works('candidate updates stage', cand, `update public.applications set stage = 'offer_sent' where id = $1 returning id`, [app.id])).length === 0);
ok('stage unchanged by a direct update', (await admin('select stage from public.applications where id = $1', [app.id]))[0].stage === 'applied');
await fails('no test before HR releases it', cand, 'select public.candidate_start_test($1)', [app.id], /no open test/);
await fails('employees cannot move applications', emp, `select public.hr_application_step($1, 'release_test', '{}')`, [app.id], /Only HR/);
await works('HR releases the test', hr, `select public.hr_application_step($1, 'release_test', '{}')`, [app.id]);
await fails('cannot submit before starting', cand, 'select public.candidate_submit_test($1, $2)', [app.id, [1, 0, 2]], /Start the test first/);
await fails('another candidate cannot start it', cand2, 'select public.candidate_start_test($1)', [app.id], /not found/);
const [{ candidate_start_test: started }] = await works('candidate starts the test', cand, 'select public.candidate_start_test($1)', [app.id]);
ok('the test arrives with its questions and timer', started?.questions?.length === 3 && started.minutes === 20 && !!started.started_at && !!started.now, JSON.stringify(started));
ok('questions carry no answers', !JSON.stringify(started.questions).includes('answer'));
const [{ candidate_submit_test: score }] = await works('candidate submits', cand, 'select public.candidate_submit_test($1, $2)', [app.id, [1, 0, -1]]);
ok('score worked out on the server', score === 67, score);
await fails('cannot submit twice', cand, 'select public.candidate_submit_test($1, $2)', [app.id, [1, 0, 2]], /closed/);
await works('HR reviews', hr, `select public.hr_application_step($1, 'review', '{"rating":4,"note":"Strong on basics, private"}')`, [app.id]);
ok('HR reads the review', (await works('HR reads reviews', hr, 'select * from public.application_reviews'))[0]?.note === 'Strong on basics, private');
ok('the candidate cannot read the review', (await works('candidate reads reviews', cand, 'select * from public.application_reviews')).length === 0);
const events = await works('candidate reads history', cand, 'select stage, note from public.application_events where application_id = $1 order by id', [app.id]);
ok('history shows every step', events.map((e) => e.stage).join() === 'applied,test_released,test_submitted,reviewed', events.map((e) => e.stage).join());
ok('history hides HR’s review note', events.every((e) => !String(e.note || '').includes('private')));
await fails('offer needs salary and date', hr, `select public.hr_application_step($1, 'send_offer', '{"title":"QE"}')`, [app.id], /salary/);
await works('HR sends the offer', hr, `select public.hr_application_step($1, 'send_offer', '{"title":"Quality Engineer","salary":"₹6,00,000","joining_date":"2027-01-04","location":"Hyderabad"}')`, [app.id]);
await fails('cannot upload documents before accepting', cand, `insert into storage.objects (bucket_id, name) values ('candidate-documents', $1)`, [`${app.id}/id_proof-1-x.pdf`], /row-level security/);
await works('candidate accepts the offer', cand, `select public.candidate_step($1, 'accept_offer')`, [app.id]);
await works('candidate uploads a file', cand, `insert into storage.objects (bucket_id, name) values ('candidate-documents', $1)`, [`${app.id}/id_proof-1-x.pdf`]);
await fails('another candidate cannot upload into that folder', cand2, `insert into storage.objects (bucket_id, name) values ('candidate-documents', $1)`, [`${app.id}/evil.pdf`], /row-level security/);
ok('another candidate cannot read the files', (await works('other candidate reads files', cand2, `select * from storage.objects`)).length === 0);
ok('HR can read the files', (await works('HR reads files', hr, `select * from storage.objects`)).length === 1);
await fails('cannot send documents before uploading any', cand, `select public.candidate_step($1, 'submit_documents')`, [app.id], /Upload at least one/);
const docs = [];
for (const kind of ['id_proof', 'address_proof']) {
  const [d] = await works(`candidate records ${kind}`, cand, `insert into public.application_documents (application_id, kind, file_path, file_name) values ($1, $2, $3, 'x.pdf') returning id`, [app.id, kind, `${app.id}/${kind}-1-x.pdf`]);
  docs.push(d.id);
}
await fails('cannot mark own document verified', cand, `insert into public.application_documents (application_id, kind, file_path, file_name, status) values ($1, 'photo', 'p', 'p.jpg', 'verified')`, [app.id], /row-level security/);
await works('candidate sends documents', cand, `select public.candidate_step($1, 'submit_documents')`, [app.id]);
await fails('cannot verify with documents unchecked', hr, `select public.hr_application_step($1, 'verify_documents', '{}')`, [app.id], /Verify every document/);
await fails('employees cannot check documents', emp, 'select public.hr_check_document($1, true, null)', [docs[0]], /Only HR/);
await works('HR rejects a blurry document', hr, `select public.hr_check_document($1, false, 'Blurry')`, [docs[1]]);
const removed = await works('candidate removes the rejected copy', cand, 'delete from public.application_documents where id = $1 returning id', [docs[1]]);
ok('rejected copy removed', removed.length === 1);
const [d3] = await works('candidate uploads a new copy', cand, `insert into public.application_documents (application_id, kind, file_path, file_name) values ($1, 'address_proof', 'p2', 'clear.pdf') returning id`, [app.id]);
for (const d of [docs[0], d3.id]) await works('HR verifies', hr, 'select public.hr_check_document($1, true, null)', [d]);
const kept = await works('candidate tries to remove a verified document', cand, 'delete from public.application_documents where id = $1 returning id', [docs[0]]);
ok('verified documents cannot be removed', kept.length === 0);
await works('HR marks all documents verified', hr, `select public.hr_application_step($1, 'verify_documents', '{}')`, [app.id]);
await fails('a candidate cannot hire themselves', cand, `select public.hr_application_step($1, 'hire', '{}')`, [app.id], /Only HR/);
const [hired] = await works('HR issues the Employee ID', hr, `select * from public.hr_application_step($1, 'hire', '{}')`, [app.id]);
ok('Employee ID follows the highest one in use', hired?.employee_id === 'ZB-00012', hired?.employee_id);
p = await profile(cand);
ok('the candidate is now an employee', p.role === 'employee' && p.employee_id === 'ZB-00012' && p.title === 'Quality Engineer' && p.department === 'Quality & Testing', JSON.stringify(p));
ok('the new employee can open team chat', (await works('new employee lists channels', cand, 'select id from public.chat_channels')).length >= 6);
ok('the new employee still sees their application', (await works('new employee reads application', cand, 'select stage from public.applications'))[0]?.stage === 'hired');

const [app2] = await works('second candidate applies', cand2, 'insert into public.applications (job_id) values ($1) returning id', [jobId]);
await works('HR turns it down with a reason', hr, `select public.hr_application_step($1, 'reject', '{"note":"We chose someone with more experience"}')`, [app2.id]);
ok('the candidate sees the reason', (await works('candidate reads rejection', cand2, 'select decline_reason from public.applications'))[0]?.decline_reason?.includes('more experience'));
await fails('cannot withdraw a closed application', cand2, `select public.candidate_step($1, 'withdraw')`, [app2.id], /already closed/);

// ── Who's online ──
await db.query(`select set_config('realtime.topic', 'staff-online', false)`);
await works('staff join the online list', emp, `insert into realtime.messages (topic, payload) values ('staff-online', '{}')`);
await fails('candidates cannot join it', cand2, `insert into realtime.messages (topic, payload) values ('staff-online', '{}')`, [], /row-level security/);
ok('candidates cannot listen to it', (await works('candidate reads presence', cand2, 'select * from realtime.messages')).length === 0);
await db.query(`select set_config('realtime.topic', '', false)`);

// ── Signed out ──
await fails('signed-out visitors read nothing', null, 'select * from public.profiles', [], /permission denied/);
await fails('signed-out visitors call nothing', null, 'select public.clock_in()', [], /permission denied/);
await fails('signed-out visitors cannot list jobs', null, 'select * from public.jobs', [], /permission denied/);

// ── Sign-in with a Zebrold ID ──
await admin(`update auth.users set encrypted_password = extensions.crypt('Right#Pass1', extensions.gen_salt('bf', 4)) where id = any($1)`, [[ceo.id, mgr.id, emp.id]]);
const byId = async (id, pw) => (await q(null, 'select public.email_for_employee_id($1, $2) as email', [id, pw]))[0].email;
ok('a Zebrold ID and the right password give the work email', (await byId('ZB-00001', 'Right#Pass1')) === ceo.email);
ok('the ID may be typed loosely (case, spaces, no dash)', (await byId(' zb00001 ', 'Right#Pass1')) === ceo.email);
ok('a wrong password gives nothing', (await byId('ZB-00010', 'Wrong#Pass1')) === null);
ok('an unknown ID gives nothing', (await byId('ZB-99999', 'Right#Pass1')) === null);
ok('an empty password gives nothing', (await byId('ZB-00010', '')) === null);
for (let i = 0; i < 4; i++) await byId('ZB-00010', `Wrong#${i}`);
await fails('after 5 wrong passwords the ID is paused, even with the right one', null, `select public.email_for_employee_id('ZB-00010', 'Right#Pass1')`, [], /Too many wrong passwords/);
ok('other IDs are not paused by it', (await byId('ZB-00011', 'Right#Pass1')) === emp.email);
await admin(`update public.profiles set active = false where id = $1`, [emp.id]);
ok('a switched-off account is not found by its ID', (await byId('ZB-00011', 'Right#Pass1')) === null);
await admin(`update public.profiles set active = true where id = $1`, [emp.id]);
await fails('signed-out visitors cannot read the failure log', null, 'select * from public.sign_in_failures', [], /permission denied/);
await fails('signed-in people cannot read the failure log either', emp, 'select * from public.sign_in_failures', [], /permission denied/);
await fails('nobody can clear the failure log through the API', emp, 'delete from public.sign_in_failures', [], /permission denied/);
await admin('delete from public.sign_in_failures');
await admin(`insert into public.sign_in_failures (login_id) select 'ZB' || g from generate_series(1, 50) g`);
await fails('after 50 failures across IDs, ID sign-in pauses for everyone', null, `select public.email_for_employee_id('ZB-00001', 'Right#Pass1')`, [], /paused for a few minutes/);
await admin('delete from public.sign_in_failures');

// ── Realtime publication ──
const published = (await admin(`select tablename from pg_publication_tables where pubname = 'supabase_realtime' order by 1`)).map((r) => r.tablename);
// Every table a live page watches (src/live, useLive) must be published, or Realtime refuses that page's channel.
const watched = ['application_documents', 'application_events', 'applications', 'attendance', 'chat_channels', 'chat_members',
  'chat_messages', 'jobs', 'leave_requests', 'profiles', 'staff_invites', 'tasks'];
ok('live updates are on for every table a live page watches', watched.every((t) => published.includes(t)), watched.filter((t) => !published.includes(t)).join());
ok('answer keys and reviews never stream', !published.includes('job_tests') && !published.includes('application_reviews'));

console.log(`${pass} passed, ${failures.length} failed`);
for (const f of failures) console.log('  ✗', f);
process.exit(failures.length ? 1 : 0);
