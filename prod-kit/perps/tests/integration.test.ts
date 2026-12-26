import { test, after, before } from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { WebSocket } from 'ws';
import { PGlite } from '@electric-sql/pglite';
import { createApp } from '../backend/server.ts';
import { Engine, initial } from '../backend/engine.ts';
import { store, migrations } from '../backend/store.ts';
import { demo } from '../backend/market.ts';
import { Frame, Candles, OrderResult } from '../contracts/schema.ts';
import { readFileSync } from 'node:fs';
let app: Awaited<ReturnType<typeof createApp>>, origin: string;
before(async () => {
  app = await createApp();
  app.server.listen(0, '127.0.0.1');
  await once(app.server, 'listening');
  origin = 'http://127.0.0.1:' + (app.server.address() as { port: number }).port;
});
after(async () => {
  await app.stop();
});
function client() {
  let cookie = '';
  async function req(path: string, method = 'GET', data?: unknown, headers: Record<string, string> = {}) {
    const r = await fetch(origin + '/v1' + path, {
      method,
      headers: { cookie, origin, 'Content-Type': 'application/json', 'x-wl-demo': '1', ...headers },
      body: data ? JSON.stringify(data) : undefined,
    });
    const received = r.headers.get('set-cookie');
    if (received) cookie = received.split(';')[0];
    return { code: r.status, data: await r.json(), received };
  }
  return { req, session: () => req('/paper/session', 'POST', {}), cookie: () => cookie };
}
const order = { clientOrderId: 'order_first', book: 'paper', action: 'UP', amount: 250 };
test('Live startup and monetary endpoints are locked', async () => {
  await assert.rejects(() => createApp({ live: true }), /LIVE_DISABLED/);
  for (const url of ['/withdrawals', '/deposits/intent', '/mint'])
    assert.equal((await client().req(url, 'POST', {})).code, 403);
});
test('Anonymous cookie has scoped HttpOnly session and no secret in DTO', async () => {
  const c = client(),
    r = await c.session();
  assert.match(r.received!, /HttpOnly; SameSite=Strict/);
  assert.equal(Frame.parse(r.data).account.cash, 10000);
  assert(!JSON.stringify(r.data).includes(c.cookie().split('=')[1]));
  assert.equal((await c.session()).data.account.code, r.data.account.code);
  assert.equal((await client().req('/account')).code, 401);
});
test('Origin and write header enforced', async () => {
  const c = client();
  assert.equal((await c.req('/paper/session', 'POST', {}, { origin: 'https://other.invalid' })).code, 403);
  assert.equal((await c.req('/paper/session', 'POST', {}, { 'x-wl-demo': '0' })).code, 403);
});
test('Malformed order payloads and book escalation rejected', async () => {
  const c = client();
  await c.session();
  for (const o of [
    { ...order, book: 'live' },
    { ...order, amount: 0 },
    { ...order, mode: 'shared' },
  ])
    assert.equal((await c.req('/orders', 'POST', o)).code, 400);
});
test('Concurrent retries, rate limit and conflicting request', async () => {
  const c = client();
  await c.session();
  const requests = await Promise.all([1, 2, 3].map(() => c.req('/orders', 'POST', order)));
  for (const r of requests) {
    assert.equal(r.code, 202);
    OrderResult.parse(r.data);
  }
  assert.equal((await c.req('/orders', 'POST', { ...order, amount: 500 })).code, 409);
  assert.equal((await c.req('/orders', 'POST', { ...order, clientOrderId: 'second_order' })).code, 429);
  assert.equal((await c.req('/account')).data.account.orders.length, 1);
});
test('Limit cancellation and isolation across sessions', async () => {
  const a = client(),
    b = client();
  await a.session();
  await b.session();
  await a.req('/orders', 'POST', { ...order, limit: 100 });
  assert.equal((await b.req('/orders/order_first')).code, 404);
  assert.equal((await b.req('/orders/order_first', 'DELETE')).code, 404);
  assert.equal((await a.req('/orders/order_first', 'DELETE')).data.status, 'cancelled');
  assert.equal((await a.req('/orders/order_first')).data.status, 'cancelled');
});
test('WS stream validates book and fill, no cross-account leakage', async () => {
  const a = client(),
    b = client();
  await a.session();
  await b.session();
  const ws = new WebSocket(origin.replace('http', 'ws') + '/v1/ws', {
    origin,
    headers: { Cookie: a.cookie() },
  });
  const frames: any[] = [];
  ws.on('message', (v) => frames.push(Frame.parse(JSON.parse(v.toString()))));
  try {
    await once(ws, 'open');
    await a.req('/orders', 'POST', { ...order, mode: 'cross' });
    for (let i = 0; i < 40 && !frames.some((f) => f.account.position); i++)
      await new Promise((r) => setTimeout(r, 60));
    const f = frames.find((f) => f.account.position);
    assert(f);
    assert.equal(f.account.position.mode, 'cross');
    assert(f.account.lol > 0);
    assert(f.market.bids[0][0] < f.market.asks[0][0]);
    const other = (await b.req('/account')).data.account;
    assert.equal(other.position, null);
    assert.equal(other.lol, 0);
    assert.equal((await a.req('/account/history')).data.fills.length, 1);
  } finally {
    ws.close();
  }
});
test('No anonymous WebSocket upgrade', async () => {
  const ws = new WebSocket(origin.replace('http', 'ws') + '/v1/ws', { origin });
  await once(ws, 'error');
});
test('Candles and account settings are typed', async () => {
  const c = client();
  await c.session();
  for (const n of [5, 15, 30, 60])
    assert(Candles.parse((await c.req('/candles?seconds=' + n)).data).length >= 60);
  assert.equal((await c.req('/candles?seconds=90')).code, 400);
  const prefs = { btcUsd: 120, dailyLimit: 42, leverage: 20, sound: true };
  assert.deepEqual((await c.req('/account/settings', 'PUT', prefs)).data, prefs);
  assert.deepEqual((await c.req('/account')).data.account.settings, prefs);
});
test('Server enforces VOL cap, issues only once, preserves shares', async () => {
  const c = client();
  await c.session();
  const input = { symbol: 'VOL', clientOrderId: 'tok_first', amount: 7640, book: 'paper' };
  assert.equal((await c.req('/perp-tokens', 'POST', { ...input, amount: 7640.01 })).data.error, 'VAULT_CAP');
  for (let i = 0; i < 2; i++)
    assert.equal((await c.req('/perp-tokens', 'POST', input)).data.status, 'filled');
  const a = Frame.parse((await c.req('/account')).data).account;
  assert.equal(a.cash, 2360);
  assert.equal(a.lol, 1910);
  assert.equal(a.holdings.VOL, 7640);
  assert(a.shares.VOL > 900);
});
test('Postgres migrations repeat, private views, append-only and balanced journals', async () => {
  const pg = new PGlite();
  try {
    for (let i = 0; i < 2; i++) for (const sql of migrations()) await pg.exec(sql);
    const db = store((s, p) => pg.query(s, p)),
      at = Date.now(),
      e = new Engine(initial(at));
    e.create('one', at);
    e.submit('one', order, demo(at), at);
    e.step(demo(at + 500));
    await db.save(e.s, e.entries, demo(at + 500));
    assert.deepEqual(await db.load(), e.s);
    for (const table of ['positions', 'orders', 'ticks'])
      assert.equal((await pg.query('SELECT * FROM wl_perps.' + table)).rows.length, 1);
    await assert.rejects(() => pg.exec('UPDATE wl_perps.journals SET kind=kind'), /append only/);
    await assert.rejects(() => pg.exec('DELETE FROM wl_perps.journals'), /append only/);
    await assert.rejects(() => pg.exec('TRUNCATE wl_perps.journals'), /append only/);
    await assert.rejects(
      () =>
        pg.query("INSERT INTO wl_perps.journals VALUES (gen_random_uuid(),'paper','bad',1,'USD',$1)", [
          JSON.stringify([
            ['a', '1'],
            ['b', '2'],
          ]),
        ]),
      /unbalanced/,
    );
    const totals = await pg.query<{ s: string }>(
      'SELECT sum(micro)::text s FROM wl_perps.lines GROUP BY unit',
    );
    assert(totals.rows.every((r) => r.s === '0'));
    await pg.exec('CREATE ROLE untrusted NOLOGIN; SET ROLE untrusted;');
    await assert.rejects(() => pg.exec('SELECT * FROM wl_perps.checkpoints'), /permission denied/);
  } finally {
    await pg.close();
  }
});
test('Revision conflict and duplicate journal roll back all writes', async () => {
  const pg = new PGlite();
  try {
    for (const sql of migrations()) await pg.exec(sql);
    const db = store((s, p) => pg.query(s, p)),
      other = store((s, p) => pg.query(s, p)),
      at = Date.now(),
      e = new Engine(initial(at));
    e.create('one', at);
    await db.save(e.s, e.entries);
    await other.load();
    await db.save(e.s, []);
    await assert.rejects(() => other.save(e.s, [], demo(at + 800)), /WRITER_CONFLICT/);
    await assert.rejects(() => db.save(e.s, e.entries, demo(at + 1000)), /duplicate key/);
    assert.equal((await pg.query('SELECT * FROM wl_perps.ticks')).rows.length, 0);
    assert.equal((await pg.query('SELECT * FROM wl_perps.journals')).rows.length, 1);
  } finally {
    await pg.close();
  }
});
test('Generated REST and WebSocket contract artifact coverage', () => {
  const doc = JSON.parse(readFileSync('contracts/openapi.json', 'utf8'));
  const snapshot = JSON.parse(readFileSync('contracts/ws.snapshot.json', 'utf8'));
  assert.equal(doc.openapi, '3.1.0');
  assert.equal(Object.values(doc.paths).flatMap((v) => Object.keys(v as object)).length, 13);
  assert(snapshot.properties.market.properties.asks);
  assert(snapshot.properties.account.properties.position);
});

test('Readiness distinguishes Demo storage and feed', async () => {
  const report = await fetch(origin + '/healthz');
  assert.equal(report.status, 200);
  assert.deepEqual(await report.json(), { book: 'paper', ready: true, storage: 'memory', feed: 'demo' });
});

test('VOL capacity read is private to each Demo account, with no guest session side effect',async()=>{
 const a=client(),b=client(),guest=await client().req('/vol-capacity');
 assert.equal(guest.data.heldUsd,0);
 assert.equal(guest.received,null);
 await a.session();await b.session();
 await a.req('/perp-tokens','POST',{book:'paper',symbol:'VOL',amount:100,clientOrderId:'snapshot_capacity'});
 assert.equal((await a.req('/vol-capacity')).data.heldUsd,100);
 assert.equal((await b.req('/vol-capacity')).data.heldUsd,0);
});
test('Verified, future, expired and unavailable capacity are identical across endpoints',async()=>{
 const c=client();await c.session();
 try {
   for(const age of [0,-90000,90000,null]){
     app.engine.volReport=age===null?null:{symbol:'VOL',sizeUsd:19876,observedAtMs:Date.now()-age};
     const a=(await c.req('/vol-capacity')).data,b=(await c.req('/account')).data.vol;
     assert.deepEqual(a,{...b,heldUsd:0});
     assert.equal(a.sizeUsd,age===0?19876:0);
   }
 } finally {app.engine.volReport=undefined;}
});
