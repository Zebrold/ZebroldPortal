-- Zebrold IHL portal: tables, security rules, server actions and realtime.
-- Run once on a new Supabase project (npm run db:migrate, or paste into the SQL editor). Safe to run again.
--
-- Security model
--   * Every table has row level security. Nothing is readable without signing in.
--   * A person's role lives in profiles.role and can only be changed by HR, IT or an executive.
--   * Self sign-up always creates a candidate. Staff roles come from staff_invites, which only HR, IT and
--     executives can write: when someone confirms the invited email, the account gets the invited role.
--   * Anything that must not be faked (clock times, test scores, hiring stages, approvals) changes only through
--     the security-definer functions below, which check the caller's role.

create extension if not exists pgcrypto;

-- ───────────────────────────── People and roles ─────────────────────────────

do $$ begin
  create type public.app_role as enum ('executive', 'manager', 'employee', 'hr', 'finance', 'it', 'candidate');
exception when duplicate_object then null; end $$;

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  full_name text not null default '',
  role public.app_role not null default 'candidate',
  title text,
  department text,
  employee_id text unique,
  phone text,
  manager_id uuid references public.profiles (id) on delete set null,
  active boolean not null default true,
  candidate_profile jsonb check (candidate_profile is null or length(candidate_profile::text) < 16000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists profiles_email_idx on public.profiles (lower(email));
create index if not exists profiles_manager_idx on public.profiles (manager_id);

create table if not exists public.staff_invites (
  email text primary key check (email = lower(email)),
  full_name text not null,
  role public.app_role not null check (role <> 'candidate'),
  title text,
  department text,
  employee_id text unique,
  manager_id uuid references public.profiles (id) on delete set null,
  invited_by uuid references public.profiles (id) on delete set null default auth.uid(),
  created_at timestamptz not null default now(),
  claimed_by uuid references public.profiles (id) on delete set null,
  claimed_at timestamptz
);

-- Role helpers. Security definer so policies can call them without recursing into profiles' own policies.
create or replace function public.my_role() returns public.app_role
language sql stable security definer set search_path = '' as $$
  select p.role from public.profiles p where p.id = auth.uid() and p.active
$$;

create or replace function public.has_role(variadic roles public.app_role[]) returns boolean
language sql stable security definer set search_path = '' as $$
  select coalesce(public.my_role() = any (roles), false)
$$;

create or replace function public.is_staff() returns boolean
language sql stable security definer set search_path = '' as $$
  select coalesce(public.my_role() <> 'candidate', false)
$$;

-- True when the caller manages this person directly, or may see everyone (HR, executives).
create or replace function public.can_oversee(person uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select public.has_role('hr', 'executive')
      or exists (select 1 from public.profiles p where p.id = person and p.manager_id = auth.uid())
$$;

-- Applies an invite to the account with that email, once its owner has confirmed the email. Runs when the
-- invite is saved (for example when HR hires a candidate) and when someone confirms their email.
create or replace function public.apply_invite(inv public.staff_invites) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if inv.email is null then return; end if;
  update public.profiles p
     set role = inv.role,
         full_name = coalesce(nullif(inv.full_name, ''), p.full_name),
         title = coalesce(inv.title, p.title),
         department = coalesce(inv.department, p.department),
         employee_id = coalesce(inv.employee_id, p.employee_id),
         manager_id = coalesce(inv.manager_id, p.manager_id),
         active = true,
         updated_at = now()
   where lower(p.email) = inv.email
     and exists (select 1 from auth.users u where u.id = p.id and u.email_confirmed_at is not null);
  if found then
    -- only when it changes, so this update does not set off the invite trigger again
    update public.staff_invites s
       set claimed_by = p.id, claimed_at = coalesce(s.claimed_at, now())
      from public.profiles p
     where s.email = inv.email and lower(p.email) = inv.email and s.claimed_by is distinct from p.id;
  end if;
end $$;

-- New account: always starts as a candidate. If HR, IT or an executive invited this email, the invited role is
-- applied as soon as the email is confirmed (straight away for accounts created already confirmed).
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  inv public.staff_invites;
  meta jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb);
begin
  select * into inv from public.staff_invites where email = lower(new.email);
  insert into public.profiles (id, email, full_name, role, phone, candidate_profile)
  values (
    new.id,
    lower(new.email),
    coalesce(inv.full_name, meta ->> 'full_name', ''),
    'candidate',
    meta ->> 'phone',
    case when inv.email is null then meta -> 'candidate_profile' end
  )
  on conflict (id) do nothing;
  if new.email_confirmed_at is not null then perform public.apply_invite(inv); end if;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.handle_user_confirmed() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  inv public.staff_invites;
begin
  select * into inv from public.staff_invites where email = lower(new.email);
  perform public.apply_invite(inv);
  return new;
end $$;

drop trigger if exists on_auth_user_confirmed on auth.users;
create trigger on_auth_user_confirmed after update of email_confirmed_at on auth.users
  for each row when (old.email_confirmed_at is null and new.email_confirmed_at is not null)
  execute function public.handle_user_confirmed();

create or replace function public.on_invite_saved() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  perform public.apply_invite(new);
  return new;
end $$;

drop trigger if exists staff_invite_saved on public.staff_invites;
create trigger staff_invite_saved after insert or update on public.staff_invites
  for each row execute function public.on_invite_saved();

alter table public.profiles enable row level security;
alter table public.staff_invites enable row level security;

drop policy if exists "profiles: read" on public.profiles;
create policy "profiles: read" on public.profiles for select to authenticated using (
  id = auth.uid()
  or (public.is_staff() and role <> 'candidate')
  or public.has_role('hr', 'executive', 'it')
);
-- People may edit only their own name, phone and (candidates) their education and work details; everything
-- else goes through admin_update_profile.
drop policy if exists "profiles: edit own" on public.profiles;
create policy "profiles: edit own" on public.profiles for update to authenticated
  using (id = auth.uid()) with check (id = auth.uid());

drop policy if exists "invites: admins" on public.staff_invites;
create policy "invites: admins" on public.staff_invites for all to authenticated
  using (public.has_role('hr', 'it', 'executive'))
  with check (public.has_role('hr', 'it', 'executive') and (role <> 'executive' or public.has_role('executive')));

-- Change a person's role, title, department, manager or access. HR, IT and executives only; only an
-- executive can make someone an executive, and nobody can lock themselves out.
create or replace function public.admin_update_profile(
  person uuid, new_role public.app_role, new_title text, new_department text, new_manager uuid,
  new_employee_id text, is_active boolean
) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.has_role('hr', 'it', 'executive') then raise exception 'Only HR, IT or an executive can change accounts.'; end if;
  if new_role = 'executive' and not public.has_role('executive') then raise exception 'Only an executive can make someone an executive.'; end if;
  if person = auth.uid() and (not is_active or new_role is distinct from public.my_role()) then
    raise exception 'You cannot change your own role or switch off your own account.';
  end if;
  update public.profiles set
    role = coalesce(new_role, role), title = new_title, department = new_department, manager_id = new_manager,
    employee_id = nullif(new_employee_id, ''), active = coalesce(is_active, active), updated_at = now()
  where id = person;
end $$;

-- ───────────────────────────── Team chat ─────────────────────────────

create table if not exists public.chat_channels (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  kind text not null default 'channel' check (kind in ('channel', 'dm')),
  dm_key text unique,
  topic text,
  created_by uuid references public.profiles (id) on delete set null default auth.uid(),
  created_at timestamptz not null default now()
);
create table if not exists public.chat_members (
  channel_id uuid references public.chat_channels (id) on delete cascade,
  user_id uuid references public.profiles (id) on delete cascade,
  last_read_at timestamptz not null default now(),
  primary key (channel_id, user_id)
);
create table if not exists public.chat_messages (
  id uuid primary key default gen_random_uuid(),
  channel_id uuid not null references public.chat_channels (id) on delete cascade,
  sender_id uuid not null references public.profiles (id) on delete cascade default auth.uid(),
  body text not null check (char_length(body) between 1 and 4000),
  created_at timestamptz not null default now(),
  edited_at timestamptz
);
create index if not exists chat_messages_channel_idx on public.chat_messages (channel_id, created_at desc);

create or replace function public.can_see_channel(ch uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select public.is_staff() and exists (
    select 1 from public.chat_channels c
    where c.id = ch and (c.kind = 'channel' or exists (
      select 1 from public.chat_members m where m.channel_id = c.id and m.user_id = auth.uid()))
  )
$$;

alter table public.chat_channels enable row level security;
alter table public.chat_members enable row level security;
alter table public.chat_messages enable row level security;

drop policy if exists "channels: read" on public.chat_channels;
-- Checks the row itself (not a lookup by id), so a channel can be read back in the statement that creates it.
create policy "channels: read" on public.chat_channels for select to authenticated using (
  public.is_staff() and (kind = 'channel' or exists (
    select 1 from public.chat_members m where m.channel_id = id and m.user_id = auth.uid()))
);
drop policy if exists "channels: create" on public.chat_channels;
create policy "channels: create" on public.chat_channels for insert to authenticated
  with check (public.is_staff() and kind = 'channel' and created_by = auth.uid());
drop policy if exists "members: read" on public.chat_members;
create policy "members: read" on public.chat_members for select to authenticated using (public.can_see_channel(channel_id));
drop policy if exists "members: own read marker" on public.chat_members;
create policy "members: own read marker" on public.chat_members for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid() and public.can_see_channel(channel_id));
drop policy if exists "messages: read" on public.chat_messages;
create policy "messages: read" on public.chat_messages for select to authenticated using (public.can_see_channel(channel_id));
drop policy if exists "messages: send" on public.chat_messages;
create policy "messages: send" on public.chat_messages for insert to authenticated
  with check (sender_id = auth.uid() and public.can_see_channel(channel_id));
drop policy if exists "messages: edit own" on public.chat_messages;
create policy "messages: edit own" on public.chat_messages for update to authenticated
  using (sender_id = auth.uid()) with check (sender_id = auth.uid());
drop policy if exists "messages: delete own" on public.chat_messages;
create policy "messages: delete own" on public.chat_messages for delete to authenticated using (sender_id = auth.uid());

-- Opens (or creates) the direct-message conversation between the caller and another staff member.
create or replace function public.open_dm(other uuid) returns uuid
language plpgsql security definer set search_path = '' as $$
declare
  key text;
  ch uuid;
begin
  if not public.is_staff() then raise exception 'Chat is for staff accounts.'; end if;
  if not exists (select 1 from public.profiles where id = other and role <> 'candidate' and active) then
    raise exception 'That person is not on the staff directory.';
  end if;
  key := least(auth.uid()::text, other::text) || ':' || greatest(auth.uid()::text, other::text);
  select id into ch from public.chat_channels where dm_key = key;
  if ch is null then
    insert into public.chat_channels (name, kind, dm_key, created_by) values ('dm', 'dm', key, auth.uid()) returning id into ch;
    insert into public.chat_members (channel_id, user_id) values (ch, auth.uid()), (ch, other) on conflict do nothing;
  end if;
  return ch;
end $$;

insert into public.chat_channels (name, kind, topic, created_by)
select x.name, 'channel', x.topic, null
from (values
  ('general', 'Company-wide news and questions'),
  ('announcements', 'Notices from executives and HR'),
  ('manufacturing-dept', 'Manufacturing & Assembly'),
  ('quality-testing', 'Quality & Testing'),
  ('hr-helpdesk', 'Ask HR anything'),
  ('it-helpdesk', 'Ask IT for help')
) as x (name, topic)
where not exists (select 1 from public.chat_channels c where c.kind = 'channel' and c.name = x.name);

-- ───────────────────────────── Attendance ─────────────────────────────

create table if not exists public.attendance (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  day date not null,
  clock_in timestamptz not null,
  clock_out timestamptz,
  unique (user_id, day)
);
create index if not exists attendance_day_idx on public.attendance (day);

alter table public.attendance enable row level security;
drop policy if exists "attendance: read" on public.attendance;
create policy "attendance: read" on public.attendance for select to authenticated
  using (user_id = auth.uid() or public.can_oversee(user_id));

-- The company's working day is counted in India time. Times come from the server, so they cannot be faked.
create or replace function public.clock_in() returns public.attendance
language plpgsql security definer set search_path = '' as $$
declare
  row public.attendance;
  today date := (now() at time zone 'Asia/Kolkata')::date;
begin
  if not public.is_staff() then raise exception 'Clocking in is for staff accounts.'; end if;
  insert into public.attendance (user_id, day, clock_in) values (auth.uid(), today, now())
  on conflict (user_id, day) do update set clock_out = null
  returning * into row;
  return row;
end $$;

create or replace function public.clock_out() returns public.attendance
language plpgsql security definer set search_path = '' as $$
declare
  row public.attendance;
begin
  update public.attendance set clock_out = now()
   where user_id = auth.uid() and day = (now() at time zone 'Asia/Kolkata')::date
  returning * into row;
  if row.id is null then raise exception 'You have not clocked in today.'; end if;
  return row;
end $$;

-- ───────────────────────────── Leave ─────────────────────────────

create table if not exists public.leave_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade default auth.uid(),
  kind text not null check (kind in ('Casual leave', 'Sick leave', 'Earned leave', 'Comp-off', 'Maternity leave',
    'Paternity leave', 'Bereavement leave', 'Unpaid leave')),
  start_date date not null,
  end_date date not null,
  days numeric(5, 1) not null check (days > 0),
  reason text check (char_length(reason) <= 1000),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected', 'cancelled')),
  decided_by uuid references public.profiles (id) on delete set null,
  decided_at timestamptz,
  decision_note text,
  created_at timestamptz not null default now(),
  check (end_date >= start_date)
);
create index if not exists leave_user_idx on public.leave_requests (user_id, start_date desc);

alter table public.leave_requests enable row level security;
drop policy if exists "leave: read" on public.leave_requests;
create policy "leave: read" on public.leave_requests for select to authenticated
  using (user_id = auth.uid() or public.can_oversee(user_id));
drop policy if exists "leave: request" on public.leave_requests;
create policy "leave: request" on public.leave_requests for insert to authenticated
  with check (user_id = auth.uid() and public.is_staff() and status = 'pending' and decided_by is null);

-- Approve or reject: the person's manager, HR or an executive, and never your own request.
create or replace function public.decide_leave(request uuid, approve boolean, note text) returns void
language plpgsql security definer set search_path = '' as $$
declare
  r public.leave_requests;
begin
  select * into r from public.leave_requests where id = request;
  if r.id is null then raise exception 'Request not found.'; end if;
  if r.user_id = auth.uid() then raise exception 'You cannot decide your own request.'; end if;
  if not public.can_oversee(r.user_id) then raise exception 'Only their manager, HR or an executive can decide this.'; end if;
  if r.status <> 'pending' then raise exception 'This request was already %.', r.status; end if;
  update public.leave_requests
     set status = case when approve then 'approved' else 'rejected' end,
         decided_by = auth.uid(), decided_at = now(), decision_note = nullif(note, '')
   where id = request;
end $$;

create or replace function public.cancel_leave(request uuid) returns void
language plpgsql security definer set search_path = '' as $$
begin
  update public.leave_requests set status = 'cancelled'
   where id = request and user_id = auth.uid() and status = 'pending';
  if not found then raise exception 'Only your own pending requests can be cancelled.'; end if;
end $$;

-- ───────────────────────────── Tasks ─────────────────────────────

create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 200),
  details text check (char_length(details) <= 4000),
  project text,
  status text not null default 'todo' check (status in ('todo', 'doing', 'review', 'done')),
  priority text not null default 'normal' check (priority in ('low', 'normal', 'high', 'urgent')),
  assignee_id uuid not null references public.profiles (id) on delete cascade,
  created_by uuid not null references public.profiles (id) on delete cascade default auth.uid(),
  due_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists tasks_assignee_idx on public.tasks (assignee_id, status);

alter table public.tasks enable row level security;
drop policy if exists "tasks: read" on public.tasks;
create policy "tasks: read" on public.tasks for select to authenticated
  using (assignee_id = auth.uid() or created_by = auth.uid() or public.can_oversee(assignee_id));
-- Anyone on staff can add a task for themselves; managers, HR and executives can assign to others.
drop policy if exists "tasks: create" on public.tasks;
create policy "tasks: create" on public.tasks for insert to authenticated with check (
  public.is_staff() and created_by = auth.uid()
  and (assignee_id = auth.uid() or public.has_role('manager', 'executive', 'hr') or public.can_oversee(assignee_id))
);
drop policy if exists "tasks: update" on public.tasks;
create policy "tasks: update" on public.tasks for update to authenticated
  using (assignee_id = auth.uid() or created_by = auth.uid() or public.can_oversee(assignee_id))
  with check (assignee_id = auth.uid() or created_by = auth.uid() or public.can_oversee(assignee_id));
drop policy if exists "tasks: delete" on public.tasks;
create policy "tasks: delete" on public.tasks for delete to authenticated using (created_by = auth.uid());

-- ───────────────────────────── Hiring ─────────────────────────────

create table if not exists public.jobs (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 2 and 160),
  department text,
  location text,
  kind text not null default 'Full-time',
  experience text,
  description text,
  -- How many test questions the job has. The questions and answers are in job_tests, which only HR reads,
  -- so candidates see a question only once they start the timed test.
  test_size int not null default 0,
  test_minutes int not null default 30 check (test_minutes between 5 and 240),
  pass_percent int not null default 60 check (pass_percent between 0 and 100),
  status text not null default 'draft' check (status in ('draft', 'published', 'closed')),
  created_by uuid references public.profiles (id) on delete set null default auth.uid(),
  created_at timestamptz not null default now(),
  published_at timestamptz
);
create table if not exists public.job_tests (
  job_id uuid primary key references public.jobs (id) on delete cascade,
  questions jsonb not null default '[]'::jsonb, -- [{ "q": "...", "options": ["..", ".."] }]
  answers int[] not null default '{}'
);

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references public.jobs (id) on delete cascade,
  candidate_id uuid not null references public.profiles (id) on delete cascade default auth.uid(),
  stage text not null default 'applied' check (stage in ('applied', 'test_released', 'test_submitted', 'reviewed',
    'offer_sent', 'offer_accepted', 'documents_submitted', 'documents_verified', 'hired', 'rejected', 'withdrawn')),
  cover_note text check (char_length(cover_note) <= 4000),
  test_answers jsonb,
  test_started_at timestamptz,
  test_submitted_at timestamptz,
  test_score int,
  offer jsonb,
  offer_sent_at timestamptz,
  offer_accepted_at timestamptz,
  employee_id text,
  decline_reason text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (job_id, candidate_id)
);
-- HR's own notes on a candidate. Kept apart from applications, which the candidate can read.
create table if not exists public.application_reviews (
  application_id uuid primary key references public.applications (id) on delete cascade,
  rating int check (rating between 1 and 5),
  note text check (char_length(note) <= 4000),
  reviewed_by uuid references public.profiles (id) on delete set null,
  reviewed_at timestamptz not null default now()
);
create table if not exists public.application_events (
  id bigint generated always as identity primary key,
  application_id uuid not null references public.applications (id) on delete cascade,
  actor_id uuid references public.profiles (id) on delete set null default auth.uid(),
  stage text not null,
  note text,
  created_at timestamptz not null default now()
);
create table if not exists public.application_documents (
  id uuid primary key default gen_random_uuid(),
  application_id uuid not null references public.applications (id) on delete cascade,
  kind text not null,
  file_path text not null,
  file_name text not null,
  status text not null default 'pending' check (status in ('pending', 'verified', 'rejected')),
  note text,
  uploaded_at timestamptz not null default now(),
  checked_by uuid references public.profiles (id) on delete set null,
  checked_at timestamptz
);

alter table public.jobs enable row level security;
alter table public.job_tests enable row level security;
alter table public.application_reviews enable row level security;
alter table public.applications enable row level security;
alter table public.application_events enable row level security;
alter table public.application_documents enable row level security;

drop policy if exists "jobs: read" on public.jobs;
create policy "jobs: read" on public.jobs for select to authenticated using (
  status = 'published' or public.has_role('hr', 'executive')
  or exists (select 1 from public.applications a where a.job_id = id and a.candidate_id = auth.uid())
);
drop policy if exists "jobs: manage" on public.jobs;
create policy "jobs: manage" on public.jobs for all to authenticated
  using (public.has_role('hr', 'executive')) with check (public.has_role('hr', 'executive'));
drop policy if exists "tests: hr" on public.job_tests;
create policy "tests: hr" on public.job_tests for select to authenticated using (public.has_role('hr', 'executive'));
drop policy if exists "reviews: hr" on public.application_reviews;
create policy "reviews: hr" on public.application_reviews for select to authenticated using (public.has_role('hr', 'executive'));

drop policy if exists "applications: read" on public.applications;
create policy "applications: read" on public.applications for select to authenticated
  using (candidate_id = auth.uid() or public.has_role('hr', 'executive'));
drop policy if exists "applications: apply" on public.applications;
create policy "applications: apply" on public.applications for insert to authenticated with check (
  candidate_id = auth.uid() and public.my_role() = 'candidate' and stage = 'applied'
  and exists (select 1 from public.jobs j where j.id = job_id and j.status = 'published')
);
drop policy if exists "events: read" on public.application_events;
create policy "events: read" on public.application_events for select to authenticated using (
  public.has_role('hr', 'executive')
  or exists (select 1 from public.applications a where a.id = application_id and a.candidate_id = auth.uid())
);
drop policy if exists "documents: read" on public.application_documents;
create policy "documents: read" on public.application_documents for select to authenticated using (
  public.has_role('hr', 'executive')
  or exists (select 1 from public.applications a where a.id = application_id and a.candidate_id = auth.uid())
);
drop policy if exists "documents: add" on public.application_documents;
create policy "documents: add" on public.application_documents for insert to authenticated with check (
  status = 'pending' and exists (
    select 1 from public.applications a where a.id = application_id and a.candidate_id = auth.uid()
      and a.stage in ('offer_accepted', 'documents_submitted'))
);
drop policy if exists "documents: remove own pending" on public.application_documents;
create policy "documents: remove own pending" on public.application_documents for delete to authenticated using (
  status <> 'verified' and exists (select 1 from public.applications a where a.id = application_id and a.candidate_id = auth.uid())
);

create or replace function public.log_application(app uuid, new_stage text, note text) returns void
language sql security definer set search_path = '' as $$
  insert into public.application_events (application_id, actor_id, stage, note) values (app, auth.uid(), new_stage, note)
$$;

create or replace function public.on_application_created() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.application_events (application_id, actor_id, stage, note) values (new.id, new.candidate_id, 'applied', null);
  return new;
end $$;
drop trigger if exists application_created on public.applications;
create trigger application_created after insert on public.applications
  for each row execute function public.on_application_created();

-- HR moves an application forward. Each step is allowed only from the step before it.
create or replace function public.hr_application_step(app uuid, action text, details jsonb default '{}'::jsonb)
returns public.applications
language plpgsql security definer set search_path = '' as $$
declare
  a public.applications;
  cand public.profiles;
  job public.jobs;
  next_id text;
begin
  if not public.has_role('hr', 'executive') then raise exception 'Only HR can move applications.'; end if;
  select * into a from public.applications where id = app for update;
  if a.id is null then raise exception 'Application not found.'; end if;
  select * into job from public.jobs where id = a.job_id;

  if action = 'release_test' then
    if a.stage <> 'applied' then raise exception 'The test can be released only for new applications.'; end if;
    if job.test_size = 0 then
      raise exception 'This job has no test questions. Add them on the job first, or review the application directly.';
    end if;
    update public.applications set stage = 'test_released', updated_at = now() where id = app returning * into a;
  elsif action = 'review' then
    if a.stage not in ('applied', 'test_submitted', 'reviewed') then raise exception 'This application cannot be reviewed now.'; end if;
    insert into public.application_reviews (application_id, rating, note, reviewed_by, reviewed_at)
    values (app, nullif(details ->> 'rating', '')::int, nullif(details ->> 'note', ''), auth.uid(), now())
    on conflict (application_id) do update
      set rating = excluded.rating, note = excluded.note, reviewed_by = excluded.reviewed_by, reviewed_at = now();
    update public.applications set stage = 'reviewed', updated_at = now() where id = app returning * into a;
  elsif action = 'send_offer' then
    if a.stage not in ('reviewed', 'offer_sent') then raise exception 'Review the application before sending an offer.'; end if;
    if coalesce(details ->> 'salary', '') = '' or coalesce(details ->> 'joining_date', '') = '' then
      raise exception 'The offer needs a salary and a joining date.';
    end if;
    update public.applications set stage = 'offer_sent', offer = details, offer_sent_at = now(), updated_at = now()
     where id = app returning * into a;
  elsif action = 'verify_documents' then
    if a.stage <> 'documents_submitted' then raise exception 'The candidate has not submitted documents yet.'; end if;
    if exists (select 1 from public.application_documents where application_id = app and status <> 'verified') then
      raise exception 'Verify every document first.';
    end if;
    update public.applications set stage = 'documents_verified', updated_at = now() where id = app returning * into a;
  elsif action = 'hire' then
    if a.stage <> 'documents_verified' then raise exception 'Verify the documents before issuing the Employee ID.'; end if;
    select * into cand from public.profiles where id = a.candidate_id;
    next_id := coalesce(nullif(details ->> 'employee_id', ''), 'ZB-' || lpad((
      select coalesce(max(substring(x.employee_id from 'ZB-(\d+)')::int), 0) + 1
        from (select employee_id from public.profiles union all select employee_id from public.staff_invites) x
       where x.employee_id ~ '^ZB-\d+$')::text, 5, '0'));
    insert into public.staff_invites (email, full_name, role, title, department, employee_id, invited_by)
    values (lower(cand.email), cand.full_name, 'employee', coalesce(a.offer ->> 'title', job.title), job.department, next_id, auth.uid())
    on conflict (email) do update set role = 'employee', employee_id = excluded.employee_id,
      title = excluded.title, department = excluded.department;
    update public.applications set stage = 'hired', employee_id = next_id, updated_at = now() where id = app returning * into a;
  elsif action = 'reject' then
    if a.stage in ('hired', 'withdrawn') then raise exception 'This application is already closed.'; end if;
    update public.applications set stage = 'rejected', decline_reason = details ->> 'note', updated_at = now()
     where id = app returning * into a;
  else
    raise exception 'Unknown step %', action;
  end if;
  -- The candidate reads the history, so HR's review note stays out of it.
  perform public.log_application(app, a.stage, case when action = 'review' then null else details ->> 'note' end);
  return a;
end $$;

-- HR checks one uploaded document.
create or replace function public.hr_check_document(doc uuid, ok boolean, note text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.has_role('hr', 'executive') then raise exception 'Only HR can verify documents.'; end if;
  update public.application_documents
     set status = case when ok then 'verified' else 'rejected' end, note = nullif(hr_check_document.note, ''),
         checked_by = auth.uid(), checked_at = now()
   where id = doc;
  if not found then raise exception 'Document not found.'; end if;
end $$;

-- The candidate's own steps.
create or replace function public.candidate_start_test(app uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  a public.applications;
  job public.jobs;
begin
  select * into a from public.applications where id = app and candidate_id = auth.uid() for update;
  if a.id is null then raise exception 'Application not found.'; end if;
  if a.stage <> 'test_released' then raise exception 'There is no open test for this application.'; end if;
  if a.test_started_at is null then update public.applications set test_started_at = now() where id = app returning * into a; end if;
  select * into job from public.jobs where id = a.job_id;
  return jsonb_build_object('questions', coalesce((select t.questions from public.job_tests t where t.job_id = a.job_id), '[]'::jsonb),
    'minutes', job.test_minutes, 'started_at', a.test_started_at, 'now', now());
end $$;

create or replace function public.candidate_submit_test(app uuid, answers int[]) returns int
language plpgsql security definer set search_path = '' as $$
declare
  a public.applications;
  job public.jobs;
  key int[];
  right_count int := 0;
  total int;
begin
  select * into a from public.applications where id = app and candidate_id = auth.uid() for update;
  if a.id is null then raise exception 'Application not found.'; end if;
  if a.stage <> 'test_released' then raise exception 'This test is closed.'; end if;
  if a.test_started_at is null then raise exception 'Start the test first.'; end if;
  select * into job from public.jobs where id = a.job_id;
  select t.answers into key from public.job_tests t where t.job_id = a.job_id;
  total := coalesce(job.test_size, 0);
  for i in 1 .. total loop
    if key is not null and answers[i] is not null and answers[i] = key[i] then right_count := right_count + 1; end if;
  end loop;
  update public.applications
     set stage = 'test_submitted', test_answers = to_jsonb(answers), test_submitted_at = now(),
         test_score = case when total = 0 then 0 else round(100.0 * right_count / total) end, updated_at = now()
   where id = app returning * into a;
  -- Late answers still count, but HR sees how late they came (two minutes of grace for slow connections).
  perform public.log_application(app, 'test_submitted',
    case when now() > a.test_started_at + make_interval(mins => job.test_minutes + 2)
      then 'Submitted ' || ceil(extract(epoch from now() - a.test_started_at - make_interval(mins => job.test_minutes)) / 60)::int
           || ' min after the time limit' end);
  return a.test_score;
end $$;

create or replace function public.candidate_step(app uuid, action text, note text default null) returns public.applications
language plpgsql security definer set search_path = '' as $$
declare
  a public.applications;
begin
  select * into a from public.applications where id = app and candidate_id = auth.uid() for update;
  if a.id is null then raise exception 'Application not found.'; end if;
  if action = 'accept_offer' then
    if a.stage <> 'offer_sent' then raise exception 'There is no open offer.'; end if;
    update public.applications set stage = 'offer_accepted', offer_accepted_at = now(), updated_at = now() where id = app returning * into a;
  elsif action = 'decline_offer' then
    if a.stage <> 'offer_sent' then raise exception 'There is no open offer.'; end if;
    update public.applications set stage = 'withdrawn', decline_reason = note, updated_at = now() where id = app returning * into a;
  elsif action = 'submit_documents' then
    if a.stage not in ('offer_accepted', 'documents_submitted') then raise exception 'Accept the offer first.'; end if;
    if not exists (select 1 from public.application_documents where application_id = app) then
      raise exception 'Upload at least one document first.';
    end if;
    update public.applications set stage = 'documents_submitted', updated_at = now() where id = app returning * into a;
  elsif action = 'withdraw' then
    if a.stage in ('hired', 'rejected', 'withdrawn') then raise exception 'This application is already closed.'; end if;
    update public.applications set stage = 'withdrawn', decline_reason = note, updated_at = now() where id = app returning * into a;
  else
    raise exception 'Unknown step %', action;
  end if;
  perform public.log_application(app, a.stage, note);
  return a;
end $$;

-- Saving a job with its test. The questions and answer key go to job_tests, which only HR reads.
create or replace function public.hr_save_job(job jsonb, answers int[]) returns uuid
language plpgsql security definer set search_path = '' as $$
declare
  jid uuid := nullif(job ->> 'id', '')::uuid;
  qs jsonb := coalesce(job -> 'test_questions', '[]'::jsonb);
begin
  if not public.has_role('hr', 'executive') then raise exception 'Only HR can create jobs.'; end if;
  if jsonb_typeof(qs) <> 'array' then raise exception 'The test questions are not a list.'; end if;
  if coalesce(cardinality(answers), 0) <> jsonb_array_length(qs) then
    raise exception 'Every test question needs its right answer marked.';
  end if;
  if jid is null then
    insert into public.jobs (title, department, location, kind, experience, description, test_size, test_minutes, pass_percent, status, published_at)
    values (job ->> 'title', job ->> 'department', job ->> 'location', coalesce(job ->> 'kind', 'Full-time'), job ->> 'experience',
      job ->> 'description', jsonb_array_length(qs), coalesce((job ->> 'test_minutes')::int, 30),
      coalesce((job ->> 'pass_percent')::int, 60), coalesce(job ->> 'status', 'draft'),
      case when job ->> 'status' = 'published' then now() end)
    returning id into jid;
  else
    update public.jobs set title = job ->> 'title', department = job ->> 'department', location = job ->> 'location',
      kind = coalesce(job ->> 'kind', kind), experience = job ->> 'experience', description = job ->> 'description',
      test_size = jsonb_array_length(qs), test_minutes = coalesce((job ->> 'test_minutes')::int, test_minutes),
      pass_percent = coalesce((job ->> 'pass_percent')::int, pass_percent), status = coalesce(job ->> 'status', status),
      published_at = case when job ->> 'status' = 'published' then coalesce(published_at, now()) else published_at end
    where id = jid;
    if not found then raise exception 'Job not found.'; end if;
  end if;
  insert into public.job_tests as t (job_id, questions, answers) values (jid, qs, coalesce(answers, '{}'))
  on conflict (job_id) do update set questions = excluded.questions, answers = excluded.answers;
  return jid;
end $$;

-- ───────────────────────────── Files ─────────────────────────────

insert into storage.buckets (id, name, public, file_size_limit)
values ('candidate-documents', 'candidate-documents', false, 10485760)
on conflict (id) do nothing;

-- Files live at <application id>/<file>. Candidates reach only their own applications' folders; HR reads all.
drop policy if exists "candidate docs: read" on storage.objects;
create policy "candidate docs: read" on storage.objects for select to authenticated using (
  bucket_id = 'candidate-documents' and (
    public.has_role('hr', 'executive')
    or exists (select 1 from public.applications a where a.id::text = (storage.foldername(name))[1] and a.candidate_id = auth.uid())
  )
);
drop policy if exists "candidate docs: upload" on storage.objects;
create policy "candidate docs: upload" on storage.objects for insert to authenticated with check (
  bucket_id = 'candidate-documents' and exists (
    select 1 from public.applications a where a.id::text = (storage.foldername(name))[1] and a.candidate_id = auth.uid()
      and a.stage in ('offer_accepted', 'documents_submitted'))
);
drop policy if exists "candidate docs: delete own" on storage.objects;
create policy "candidate docs: delete own" on storage.objects for delete to authenticated using (
  bucket_id = 'candidate-documents' and exists (
    select 1 from public.applications a where a.id::text = (storage.foldername(name))[1] and a.candidate_id = auth.uid())
);

-- ───────────────────────────── Access for the API roles ─────────────────────────────

revoke all on all tables in schema public from anon;
revoke all on all functions in schema public from anon, public;
grant usage on schema public to authenticated;
grant select, insert, update, delete on all tables in schema public to authenticated;
revoke truncate, references, trigger on all tables in schema public from authenticated;
revoke update on public.profiles from authenticated;
grant update (full_name, phone, candidate_profile) on public.profiles to authenticated;
-- Tests and reviews are written only through hr_save_job and hr_application_step.
revoke insert, update, delete on public.job_tests, public.application_reviews from authenticated;
grant execute on all functions in schema public to authenticated;
grant usage, select on all sequences in schema public to authenticated;

-- ───────────────────────────── Sign-in with a Zebrold ID ─────────────────────────────

-- Staff may type their Employee ID (for example ZB-00012) instead of their work email on the sign-in page. The
-- page asks this function for the email behind the ID, then signs in with that email as usual. It answers only
-- when the password is right as well, so it cannot be used to collect staff emails, and it stops answering for an
-- ID after 5 wrong passwords in 15 minutes (and for every ID after 50 in 15 minutes).
create table if not exists public.sign_in_failures (
  login_id text not null,
  failed_at timestamptz not null default now()
);
create index if not exists sign_in_failures_recent on public.sign_in_failures (login_id, failed_at);
alter table public.sign_in_failures enable row level security;
revoke all on public.sign_in_failures from anon, authenticated;

create or replace function public.email_for_employee_id(login_id text, login_password text) returns text
language plpgsql security definer set search_path = '' as $$
declare
  wanted text := regexp_replace(upper(coalesce(login_id, '')), '[^A-Z0-9]', '', 'g');
  found_email text;
  hash text;
begin
  if wanted = '' or coalesce(login_password, '') = '' then return null; end if;
  delete from public.sign_in_failures f where f.failed_at < now() - interval '1 day';
  if (select count(*) from public.sign_in_failures f where f.failed_at > now() - interval '15 minutes') >= 50 then
    raise exception 'Signing in with a Zebrold ID is paused for a few minutes. Use your work email instead.';
  end if;
  if (select count(*) from public.sign_in_failures f
      where f.login_id = wanted and f.failed_at > now() - interval '15 minutes') >= 5 then
    raise exception 'Too many wrong passwords for this Zebrold ID. Wait 15 minutes, or sign in with your work email.';
  end if;
  select u.email, u.encrypted_password into found_email, hash
    from public.profiles p join auth.users u on u.id = p.id
    where regexp_replace(upper(p.employee_id), '[^A-Z0-9]', '', 'g') = wanted
      and p.active and p.role <> 'candidate' and u.email_confirmed_at is not null;
  if hash is not null and hash = extensions.crypt(login_password, hash) then
    return found_email;
  end if;
  -- Take as long for an unknown ID as for a wrong password, so the answer time does not reveal which IDs exist.
  if hash is null then perform extensions.crypt(login_password, extensions.gen_salt('bf', 10)); end if;
  insert into public.sign_in_failures (login_id) values (wanted);
  return null;
end $$;
revoke all on function public.email_for_employee_id(text, text) from public;
grant execute on function public.email_for_employee_id(text, text) to anon, authenticated;

-- ───────────────────────────── Realtime ─────────────────────────────

do $$
declare
  t text;
begin
  foreach t in array array['profiles', 'chat_channels', 'chat_members', 'chat_messages', 'attendance', 'leave_requests', 'tasks', 'jobs',
    'applications', 'application_events', 'application_documents', 'staff_invites'] loop
    if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = t) then
      execute format('alter publication supabase_realtime add table public.%I', t);
    end if;
  end loop;
end $$;

-- "Who's online" uses a private realtime channel that only staff may join.
drop policy if exists "presence: staff read" on realtime.messages;
create policy "presence: staff read" on realtime.messages for select to authenticated
  using (realtime.topic() = 'staff-online' and public.is_staff());
drop policy if exists "presence: staff write" on realtime.messages;
create policy "presence: staff write" on realtime.messages for insert to authenticated
  with check (realtime.topic() = 'staff-online' and public.is_staff());

-- Tell the API to pick up the new tables and functions straight away.
notify pgrst, 'reload schema';
