import { Client } from 'pg';
import { readFileSync } from 'node:fs';
import { encode, decode } from './ledger.ts';
import type { Journal } from './ledger.ts';
import type { State } from './engine.ts';
import type { Tick } from './market.ts';
import { ensure } from './risk.ts';
export const migrations = () =>
  ['001_perps', '002_service'].map((n) =>
    readFileSync(new URL('../sql/' + n + '.sql', import.meta.url), 'utf8'),
  );
export type Query = (sql: string, params?: unknown[]) => Promise<{ rows: any[] }>;
export function store(query: Query) {
  let rev = 0;
  return {
    async load(): Promise<State | undefined> {
      const { rows } = await query(
        "SELECT revision,payload::text AS value FROM wl_perps.checkpoints WHERE book='paper'",
      );
      rev = Number(rows[0]?.revision || 0);
      return rows[0] ? decode(rows[0].value) : undefined;
    },
    async save(state: State, entries: Journal[], tick?: Tick) {
      await query('BEGIN');
      try {
        if (tick)
          await query("INSERT INTO wl_perps.ticks VALUES ('paper',$1,$2,$3,$4,$5) ON CONFLICT DO NOTHING", [
            tick.at,
            String(tick.mid),
            String(tick.mark),
            Number(tick.rate),
            tick.source,
          ]);
        for (const j of entries)
          await query("INSERT INTO wl_perps.journals VALUES ($1,'paper',$2,$3,$4,$5::jsonb)", [
            j.id,
            j.kind,
            j.at,
            j.unit,
            JSON.stringify(j.lines.map(([k, v]) => [k, v.toString()])),
          ]);
        const data = encode(state);
        const r = rev
          ? await query(
              "UPDATE wl_perps.checkpoints SET revision=revision+1,payload=$1::jsonb,written_at=now() WHERE book='paper' AND revision=$2 RETURNING revision",
              [data, rev],
            )
          : await query(
              "INSERT INTO wl_perps.checkpoints VALUES ('paper',1,$1::jsonb,now()) RETURNING revision",
              [data],
            );
        ensure(r.rows.length === 1, 'WRITER_CONFLICT');
        await query('COMMIT');
        rev++;
      } catch (e) {
        await query('ROLLBACK');
        throw e;
      }
    },
  };
}
export async function postgres(url: string) {
  const client = new Client({
    connectionString: url,
    connectionTimeoutMillis: 8000,
    statement_timeout: 15000,
  });
  await client.connect();
  const lock = await client.query('SELECT pg_try_advisory_lock(271901) AS acquired');
  if (!lock.rows[0].acquired) {
    await client.end();
    throw Error('WRITER_CONFLICT');
  }
  return { ...store((q, p) => client.query(q, p)), end: () => client.end() };
}
