// Applies supabase/migrations/*.sql to the database in SUPABASE_DB_URL (from .env.local), in name order.
// Every file is written to be safe to run again. Usage: npm run db:migrate
import fs from 'node:fs';
import path from 'node:path';
import pg from 'pg';

const url = process.env.SUPABASE_DB_URL;
if (!url) {
  console.error('SUPABASE_DB_URL is empty. Fill it in .env.local (Supabase > Connect > Session pooler > URI).');
  process.exit(1);
}
const dir = path.resolve('supabase/migrations');
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.sql')).sort();
const client = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
await client.connect();
try {
  for (const file of files) {
    process.stdout.write(`Applying ${file} … `);
    await client.query(fs.readFileSync(path.join(dir, file), 'utf8'));
    console.log('done');
  }
} catch (error) {
  console.log('failed');
  console.error(error.message, error.where ? `\n${error.where}` : '');
  process.exitCode = 1;
} finally {
  await client.end();
}
