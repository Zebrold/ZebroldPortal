// Adds the first administrator (or any staff member) straight in the database, for when nobody can sign in yet.
// Usage: npm run db:first-admin -- <email> "<full name>" [role] ["job title"]
//   role: executive (default), it or hr. Then the person opens /activate, chooses a password and confirms
//   their email. If they already have a confirmed account, the role applies at once.
import pg from 'pg';

const [email, name, role = 'executive', title = null] = process.argv.slice(2);
const roles = ['executive', 'manager', 'employee', 'hr', 'finance', 'it'];
if (!email || !name || !roles.includes(role)) {
  console.error('Usage: npm run db:first-admin -- <email> "<full name>" [executive|it|hr|manager|employee|finance] ["job title"]');
  process.exit(1);
}
if (!process.env.SUPABASE_DB_URL) {
  console.error('SUPABASE_DB_URL is empty. Fill it in .env.local (Supabase > Connect > Session pooler > URI).');
  process.exit(1);
}
const department = { executive: 'Executive Office', it: 'IT & Systems', hr: 'HR & Administration', finance: 'Finance' }[role] || null;
const client = new pg.Client({ connectionString: process.env.SUPABASE_DB_URL, ssl: { rejectUnauthorized: false } });
await client.connect();
try {
  await client.query(
    `insert into public.staff_invites (email, full_name, role, title, department)
     values (lower($1), $2, $3::public.app_role, $4, $5)
     on conflict (email) do update set full_name = excluded.full_name, role = excluded.role, title = excluded.title,
       department = excluded.department`,
    [email.trim(), name.trim(), role, title, department],
  );
  const { rows } = await client.query('select role from public.profiles where lower(email) = lower($1)', [email.trim()]);
  if (rows[0]?.role === role) console.log(`${email} already has an account and is now ${role}. They can sign in.`);
  else console.log(`Added ${email} as ${role}. Next: they open /activate on the portal, choose a password and confirm their email.`);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await client.end();
}
