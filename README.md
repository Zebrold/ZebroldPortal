# Zebrold IHL portal

The seven sign-in portals of Zebrold IHL: Executive, Employee, Manager, Careers, HR, Finance and IT.
Vite + React 19, the same stack as www.zebrold.de. Planned address: `portal.zebrold.de`.

> **Design prototype. Not ready for real data.** Sign-in does not check anything: anyone who knows an
> address can open any page, and all people, salaries and documents shown are samples. Add real
> authentication and an API before entering real employee or applicant data.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # -> dist/
npm run preview  # serve the production build
npm run lint
```

## Pages

`/` is the portal home. Every portal has `/login`, `/dashboard` (Careers starts at `/jobs`) and `/menu`,
the phone-only list of all sections.

| Portal | Address | Other pages |
|---|---|---|
| Executive | `/executive` | departments, team-roster, projects, approvals, reports, divisions, roles-access, assign-work, manager-desk, tests |
| Employee | `/employee` | profile, attendance, projects, tasks, certifications, people, chat, lifestyle, insurance, time-off, safety, id-card, hr-records |
| Manager | `/manager` | everything in Employee, plus work, team, assign-work, approvals, certification-builder, files |
| Careers | `/careers` | jobs, profile, apply, test-room, status, reviews, certifications, offer, documents, joining |
| HR | `/hr` | jobs, create-job, candidates, reviews, offers, document-verification, credentials, roles, attendance, id-cards, benefits |
| Finance | `/finance` | payroll, expenses, budgets, invoices |
| IT | `/it` | database, tickets, assets, users, permissions, schemas, sync-rules, audit-logs |

## Code

```
src/
  routes.js             every page: address, title, file
  App.jsx               router; picks the desktop or phone layout (phone below 960 px)
  pages/<portal>/       <Page>.desktop.jsx and <Page>.mobile.jsx
  components/shell/     top bar, icon rail, sidebar and phone tab bar, one file per portal
  components/Icon.jsx   line icons, listed in icons.js
  lib/hiringFlow.js     the 11-step hiring journey shared by Careers, HR and Employee
  styles/global.css     element defaults
```

Change a menu item in `components/shell/`. The two desktop chat pages have their own sidebar, so change those too.
In each page, `state` and `renderVals()` hold the data and actions, and `render()` holds the layout.

Two things are saved in the visitor's browser (localStorage): hiring progress and tasks shared to chat.
Everything else resets when the page reloads.

## Publish on portal.zebrold.de

1. Put this folder in its own Git repository and import it in Vercel as a new project. `vercel.json` is ready.
2. In that project, turn on **Settings > Deployment Protection** until real sign-in exists. Check that your Vercel plan
   protects production domains too, not only preview links.
3. Add the domain `portal.zebrold.de` under **Settings > Domains**.
4. At the DNS provider of zebrold.de, add the CNAME record for `portal` that Vercel shows.

The site asks search engines not to index it (`vercel.json`, `index.html`, `public/robots.txt`).

To serve it from a folder instead, build with `BASE_PATH=/portal/` and route `/portal/*` to this project.
