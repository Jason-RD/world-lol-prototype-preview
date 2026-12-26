import { mkdirSync, readFileSync, rmSync, existsSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { setTimeout as wait } from 'node:timers/promises';
import { client, capture } from './providers.mjs';
import { root, read, atomic, compile, summarize } from './build.mjs';
import { indexToken } from './indexer.mjs';
export const statePath = root + 'runtime/state.json';
export async function refresh({
  take = capture,
  dir = root + 'runtime',
  only = null,
  get = client(),
  now = Date.now,
} = {}) {
  mkdirSync(dir, { recursive: true });
  const lock = dir + '/refresh.lock',
    path = dir + '/state.json';
  mkdirSync(lock);
  try {
    writeFileSync(
      lock + '/owner',
      JSON.stringify({ pid: process.pid, started: new Date(now()).toISOString() }),
    );
    const previous = existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')) : null;
    const packets = previous?.packets || read('evidence/observations.json'),
      catalog = read('data/catalog.json'),
      labels = read('data/labels.json'),
      legacy = read('data/lane3.json');
    if (only && !catalog.some((x) => x.id === only)) throw Error('Unknown catalog ID');
    const saved = [],
      failed = { ...previous?.failed };
    for (const t of catalog) {
      if (only && only !== t.id) continue;
      try {
        const p = await take(t, get);
        const record = indexToken(t, p, labels, legacy.transfers);
        if (!record) throw Error('Empty observation');
        const prior = packets[t.id] && indexToken(t, packets[t.id], labels, legacy.transfers);
        if (
          Date.parse(record.at) > now() + 300000 ||
          (prior && Date.parse(record.at) < Date.parse(prior.at))
        )
          throw Error('Observation time regression');
        if (prior?.top10 != null && record.top10 == null) throw Error('Supply missing');
        packets[t.id] = p;
        saved.push(t.id);
        delete failed[t.id];
      } catch (e) {
        failed[t.id] = String(e.message).slice(0, 130);
      }
    }
    const db = compile(packets);
    for (const t of db.tokens) if (failed[t.id]) t.refreshFailed = true;
    const checkedAt = new Date(now()).toISOString();
    atomic(path, JSON.stringify({ checkedAt, failed, packets, db, summary: summarize(db) }));
    return { saved, failed, checkedAt };
  } finally {
    rmSync(lock, { recursive: true, force: true });
  }
}
export async function schedule(run, { interval = 86400000, delay = wait, signal } = {}) {
  if (interval < 43200000) throw Error('Allow at least 12 hours between scheduled runs');
  do {
    if (signal?.aborted) break;
    try {
      await run();
    } catch (e) {
      console.error('Refresh failed', e.message);
    }
    if (signal?.aborted) break;
    await delay(interval, undefined, { signal }).catch((e) => {
      if (e.name !== 'AbortError') throw e;
    });
  } while (!signal?.aborted);
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const run = async () => {
    const result = await refresh({ only: process.env.TOKEN_ID || null });
    console.log(JSON.stringify(result));
    if (Object.keys(result.failed).length) process.exitCode = 2;
  };
  if (process.argv.includes('--watch')) {
    const stop = new AbortController();
    for (const sig of ['SIGTERM', 'SIGINT']) process.on(sig, () => stop.abort());
    await schedule(run, { signal: stop.signal });
  } else await run();
}
