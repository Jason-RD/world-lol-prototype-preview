import { migrations } from './store.ts';
import { Client } from 'pg';
if (!process.env.DATABASE_URL) throw Error('DATABASE_URL required');
const db = new Client({ connectionString: process.env.DATABASE_URL });
await db.connect();
try {
  for (const sql of migrations()) await db.query(sql);
} finally {
  await db.end();
}
