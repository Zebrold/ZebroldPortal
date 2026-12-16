# Zebrold IHL portal

One staff sign-in and a separate Careers sign-in, with seven portals behind them: Executive, Manager, Employee,
HR, Finance, IT and Careers. Vite + React 19 on the front, Supabase (Postgres, Auth, Realtime, Storage) behind it. Address:
`workspace.zebrold.de`.

## What is live

These pages work with real data, for real people, and update live while they are open:

| Area | Pages |
|---|---|
| Staff sign-in | one sign-in for every staff role (`/`) with work email or Zebrold ID, staff activation (`/activate`), forgotten password (`/reset-password`), sign out (`/logout`) |
| Careers sign-in | candidate sign-in (`/careers/login`), candidate sign-up with college or university, degree, branch and graduation year, or work experience (`/careers/register`), forgotten password (`/careers/reset-password`) |
| Legal | Enterprise Terms of Service (`/legal/terms`) and Security Governance (`/legal/security`); the Privacy Statement links to zebrold.de |
| Dashboards | every staff portal's dashboard: clock in and out, open tasks, upcoming leave, who is online, and for HR, IT and executives their numbers |
| Team chat | `/chat` for all staff: company channels, new channels, direct messages, unread marks, who is online |
| Attendance | clock in and out (server time, India day), my attendance, team attendance for managers and HR |
| Leave | requests, cancelling, approvals by the manager, HR or an executive |
| Tasks | task board, assigning work, moving tasks along |
| People | staff directory with who is online; My Profile with password change |
| Staff accounts | add people, set role, title, department, manager and Employee ID, switch accounts off (Executive: Roles and Access, IT: Users, HR: Roles and Titles) |
| Hiring | HR: jobs with timed tests, candidate pipeline, reviews, offers, document checks, Employee ID. Careers: open roles, applying, test room, application status, offer, document upload, joining |

The other pages still show the design's sample content and say so in a yellow "Sample page" note at the top.
They are safe to show, but nothing on them is saved.

## Set up Supabase (once)

1. Create a project at supabase.com. Region: **Mumbai (ap-south-1)**.
2. Fill in `.env.local` in this folder (it never leaves this computer; git ignores it):
   - `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`: **Project Settings > API** (the anon or publishable key).
   - `SUPABASE_DB_URL`: **Connect** (top bar) **> Session pooler > URI**, with the database password filled in.
     Only the scripts below use it; it never goes into the website.
3. Create the tables, rules and functions:
   ```bash
   npm install
   npm run db:migrate
   ```
   Safe to run again after changes.
4. **Authentication > URL Configuration**
   - Site URL: `https://workspace.zebrold.de`
   - Redirect URLs: `https://workspace.zebrold.de/**` and `http://localhost:5173/**`
5. **Authentication > Providers > Email**: keep **Confirm email on**. Staff roles are applied only once the
   person has confirmed their email, so this is what stops someone from claiming another person's invite.
6. **Authentication > Emails > SMTP Settings**: set your own mail server, for example a Hostinger mailbox
   (`smtp.hostinger.com`, port 465, sender `noreply@zebrold.de`). Without it Supabase sends only a few emails an
   hour, and only to your own team's addresses, so candidates would not get their confirmation links.
7. Add the first administrator, then open `/activate` on the portal with that email, choose a password and
   confirm the email:
   ```bash
   npm run db:first-admin -- you@zebrold.de "Your Name" executive "Managing Director"
   ```
   The role can be `executive`, `it` or `hr` (or any staff role).

## Everyday use

- **Adding staff.** An executive (Roles and Access), IT (Users) or HR (Roles and Titles) adds the person with
  their work email and role, then sends them the `/activate` link. They choose a password, confirm their email and
  their own portal opens. Only an executive can add another executive.
- **Candidates** create their own account at `/careers/register`, confirm their email, sign in at `/careers/login`
  and apply under Open Roles. HR sees their college, degree, branch and year on every application.
- **Two doors.** Staff sign in at `/`, candidates at `/careers/login`. Someone who uses the wrong one is not let
  in; the page tells them which one to use. Staff can type their Zebrold ID (for example `ZB-00001`) instead of
  their work email.
- **Hiring:** HR publishes a job (with an optional timed test) → the candidate applies → HR releases the test →
  the candidate takes it (scored on the server) → HR reviews (notes stay private to HR) → HR sends the offer → the
  candidate accepts and uploads documents → HR verifies them → HR issues the Employee ID. At that moment the
  candidate's account becomes an employee account and the Employees portal opens for them, with the same email
  and password.
- **Leaving:** switch the account off under staff accounts. They are signed out and cannot sign in again.

## Security

- Every table has row level security, so each person receives only what their role may see, also over realtime.
- Roles live in the database and can only be changed by HR, IT or executives. Self sign-up is always a candidate.
- Clock times, test scores, hiring steps, leave decisions and document checks change only through database
  functions that check who is asking. The test's right answers and HR's review notes are in tables candidates
  cannot read.
- Candidate documents are in a private storage bucket: only the candidate and HR can open them, through
  two-minute links.
- Signing in with a Zebrold ID is checked inside the database. After 5 wrong passwords for one ID it is paused for
  15 minutes (the work email still works), and the database never says whether an ID exists.
- The site asks search engines not to index it (`vercel.json`, `index.html`, `public/robots.txt`).

`npm run db:test` checks all of this (124 checks) on a throw-away local Postgres, without touching Supabase. Run it
after changing anything in `supabase/migrations/`.

## Run

```bash
npm run dev            # http://localhost:5173
npm run build          # -> dist/
npm run preview        # serve the production build
npm run lint
npm run db:migrate     # apply supabase/migrations to the database in .env.local
npm run db:first-admin -- <email> "<name>" [role] ["title"]
npm run db:test        # check the database rules locally
```

## Publish on workspace.zebrold.de (Vercel)

1. Import the GitHub repository in Vercel as its own project. `vercel.json` is ready.
2. **Settings > Environment Variables**: add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (same values as in
   `.env.local`) for Production and Preview. Do **not** add `SUPABASE_DB_URL`. Redeploy after adding them.
3. **Settings > Deployment Protection**: leave it on "Standard Protection". It keeps the `*.vercel.app` addresses
   private but leaves `workspace.zebrold.de` open, so staff and candidates can reach the sign-in page. The data is
   protected by sign-in and the database rules.
4. **Settings > Domains**: add `workspace.zebrold.de`. Then in Hostinger, **DNS / Nameservers > DNS records** (not the
   Subdomains tab), add the record Vercel shows: type `CNAME`, name `workspace`, target the value Vercel gives.
   Vercel checks it and adds the HTTPS certificate by itself, usually within minutes.

If the sign-in page says "The portal is not connected to its database yet", the two `VITE_` variables are missing
from that deployment.

## Code

```
src/
  routes.js               every portal page: address, title, design file, and `live` for pages with real data
  App.jsx                 router: sign-in, the role check on every page, live pages, desktop or phone layout
  lib/supabase.js         the Supabase client, "keep me signed in", readable error messages
  lib/auth.js             roles, sign-in, sign-up, activation, password reset, the session
  lib/live.js             useLive (load + live updates + fallback refresh), call (database functions), write
  lib/presence.js         who is online
  live/                   the live pages (one file each) and hiring.js (stages, documents)
  components/live/        PortalFrame (a live page inside its portal's frame) and small UI pieces
  components/shell/       top bar, icon rail, sidebar and phone tab bar, one file per portal
  auth/                   the sign-in pages: StaffSignIn (/), CareersAuth (/careers/login and /careers/register),
                          AuthPages (activate, reset password), Legal, and AuthShell with their shared parts and styles
  lib/education.js        colleges and universities, degrees, branches and years for the Careers sign-up
  pages/<portal>/         the design pages: <Page>.desktop.jsx and <Page>.mobile.jsx
supabase/
  migrations/             the database: tables, rules, functions, realtime, storage
  tests/                  npm run db:test
scripts/                  db:migrate and db:first-admin
```

To make another design page live, write it in `src/live/` (use `PortalFrame`, `useLive` and `call`), then add
`live: '<File>'` to its entry in `routes.js`.
