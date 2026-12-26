import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, readFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { read, compile, summarize, edgeRegister, balanceRegister, root } from '../src/build.mjs';
import { normalize, buildEdges, units, share, fromLog, solanaTransfers } from '../src/indexer.mjs';
import { client, capture } from '../src/providers.mjs';
import { schedule, refresh } from '../src/refresh.mjs';
import { server } from '../src/server.mjs';
import { chains, leaderRows, profile, pack, panel, key } from '../public/model.mjs';
import { layout, esc } from '../public/map.mjs';
const inputs = read('evidence/observations.json'),
  catalog = read('data/catalog.json'),
  db = compile(inputs);
const token = (id) => db.tokens.find((t) => t.id === id);
const w = db.wallets.find((w) => w.reviewedSample),
  user = profile(db, w.chain, w.address, 'aave');
test('audit CSVs match all ranked balances and every directed pair', () => {
  for (const [file, csv, expected] of [
    ['edge-register.csv', edgeRegister(db.tokens), 307],
    ['ranked-balances.csv', balanceRegister(db.tokens), 1490],
  ]) {
    assert.equal(csv, readFileSync(root + 'data/' + file, 'utf8'));
    assert.equal(csv.trimEnd().split('\n').length, expected + 1);
  }
  assert.ok(edgeRegister(db.tokens).includes(db.tokens[0].edges[0].proof.url));
});

test('full replay reproduces public snapshot and coverage', () => {
  assert.deepEqual(JSON.parse(JSON.stringify(db)), read('public/snapshot.json'));
  const totals = summarize(db);
  assert.deepEqual(totals, read('data/coverage.json'));
  assert.equal(totals.top50.maps, 50);
  assert.equal(totals.top50.withTransfers, 50);
  assert.equal(totals.requested13.withTop10, 13);
  assert.equal(totals.overall.maps, 65);
  assert.equal(totals.top50.missing, 0);
  assert.deepEqual(
    db.tokens
      .filter((t) => t.backfill)
      .map((t) => t.symbol)
      .sort(),
    'HYPE PONS NIL PNUT KNTQ MOW CASHCAT BREV AI OUSD FEUSD XTEN PURR'.split(' ').sort(),
  );
});
test('chain-scoped identity, exact Solana case and wrapper separation', () => {
  assert.notEqual(key('solana', 'A'), key('solana', 'a'));
  assert.equal(key('base', '0xAA'), key('base', '0xaa'));
  const t = token('hyperliquid');
  assert.equal(t.measured, 'WHYPE');
  assert.notEqual(t.count, token('native-hype').count);
  assert.equal(panel(db, t.id, 'hyperevm', 'native'), null);
  assert.equal(panel(db, 'tether', 'solana', token('tether').contract.toLowerCase()), null);
  assert.equal(panel(db, 'aave', 'base', token('aave').contract), null);
  assert.equal(token('solana').top10, null);
  assert(token('tether').rows.some((r) => r.tokenAccounts.length > 1));
});
test('absent or corrupted input cannot invent a panel', () => {
  const { bitcoin, ...subset } = inputs;
  const partial = compile(subset);
  assert.equal(panel(partial, 'bitcoin', 'ethereum', bitcoin.contract), null);
  for (const alter of [
    (p) => (p.id = 'x'),
    (p) => (p.chain = 'base'),
    (p) => p.rank.body.holders.pop() && p.rank.body.holders.splice(5),
    (p) => (p.rank.body.holders[1].address = p.rank.body.holders[0].address),
    (p) => (p.rank.body.holders[0].rawBalance = '-1'),
    (p) => (p.rank.body.holders[1].share = 101),
    (p) => (p.go.body.result[p.contract].holder_count = '0'),
    (p) => (p.history.url = p.history.url.replace('ethplorer.io', 'binplorer.com')),
  ]) {
    const p = structuredClone(bitcoin);
    alter(p);
    assert.throws(() => normalize(token('bitcoin'), p));
  }
});
test('decimal strings retain base units and reject impossible supply shares', () => {
  assert.equal(units('12345678901234567890123', 18), '12345.678901234567890123');
  assert.equal(units('770280400e+16', 18), '7702804');
  assert.equal(share(['1'], 0), null);
  assert.throws(() => share(['1.01'], '1'));
});
test('every claimed top ten independently sums the first ten measured balances or rounded provider shares', () => {
  for (const t of db.tokens) {
    assert.equal(t.rows.length, new Set(t.rows.map((r) => r.address)).size);
    assert(t.rows.every((r, i) => r.rank === i + 1 && Number(r.balance) > 0));
    assert(t.count >= t.rows.length);
    assert(t.sources.every((s) => s.url.startsWith('https://') && Date.parse(s.observedAt)));
    if (t.top10 == null) {
      assert.equal(t.id, 'solana');
      continue;
    }
    const computed = t.rows
      .slice(0, 10)
      .reduce((s, r) => s + (t.rounded ? r.share : (100 * Number(r.balance)) / Number(t.supply)), 0);
    assert(Math.abs(t.top10 - computed) < 1e-6);
    if (t.backfill) assert(t.supply && !t.rounded);
  }
});
test('each drawn pair has a matching source direction, token and transaction', () => {
  const old = read('data/lane3.json').transfers;
  for (const t of db.tokens) {
    const p = inputs[t.id],
      ids = new Set(t.rows.map((h) => h.address));
    const evidence = [
      ...old.filter((x) => x.id === t.id && x.contract === t.contract),
      ...(p.sol || []).flatMap((s) => solanaTransfers(t, s)),
      ...p.logs.flatMap((s) => s.body.result.map((x) => fromLog(t, x, s.url))).filter(Boolean),
      ...(p.history?.body.operations || [])
        .filter((x) => x.tokenInfo.address === t.contract && x.type === 'transfer' && Number(x.value) > 0)
        .map((x) => ({ hash: x.transactionHash, sender: x.from, recipient: x.to })),
      ...(p.transfers || []).flatMap((b) =>
        b.body.transfers
          .filter((x) => x.token_address === t.contract)
          .map((x) => ({ hash: x.tx_hash, sender: x.from_address, recipient: x.to_address })),
      ),
    ];
    for (const e of t.edges) {
      assert(e.proof.url.endsWith('/tx/' + e.proof.hash));
      assert(
        evidence.some((x) => x.hash === e.proof.hash && x.sender === e.from && x.recipient === e.to),
        t.id,
      );
      assert(ids.has(e.from) || ids.has(e.to));
      assert.notEqual(e.from, e.to);
      assert.equal(e.kind === 'direct', ids.has(e.from) && ids.has(e.to));
      if (e.kind === 'shared')
        assert(t.edges.some((o) => o.from === e.from && o.to !== e.to && ids.has(o.to)));
    }
  }
});
test('no proof, removed logs, wrong contract, bad signatures, wrong mint and failed Solana transactions produce no connections', () => {
  const t = token('bitcoin');
  assert.equal(buildEdges(t, {}).length, 0);
  const log = inputs.bitcoin.logs[0].body.result[0];
  assert.equal(fromLog(t, { ...log, removed: true }, 'rpc'), null);
  assert.equal(fromLog(t, { ...log, address: token('aave').contract }, 'rpc'), null);
  const p = structuredClone(inputs.tether.sol[0]);
  assert.equal(solanaTransfers(token('home'), p).length, 0);
  p.body.result.meta.err = { failure: true };
  assert.equal(solanaTransfers(token('tether'), p).length, 0);
  p.body.result.meta.err = null;
  p.request.params[0] = 'bad';
  assert.equal(solanaTransfers(token('tether'), p).length, 0);
});
test('all 1,490 rank positions open the originating asset first, even with more valuable positions', () => {
  for (const t of db.tokens)
    for (const r of t.rows) {
      const u = profile(db, t.chain, r.address, t.id);
      assert.equal(u.positions[0].contract, t.contract);
      assert.equal(u.positions[0].balance, r.balance);
      assert(u.name && !u.name.startsWith('0x'));
    }
  assert.equal(user.positions[0].symbol, 'AAVE');
  assert.equal(profile(db, 'ethereum', w.address, 'ethena').positions[0].symbol, 'ENA');
});
test('six chain boards are deduplicated, correctly sorted and omit excluded addresses', () => {
  for (const c of Object.keys(chains)) {
    const r = leaderRows(db, c);
    assert(r.length);
    assert.equal(new Set(r.map((h) => h.address)).size, r.length);
    r.forEach((x, i) =>
      assert(x.chain === c && !x.excluded && x.share != null && (!i || r[i - 1].share >= x.share)),
    );
  }
  assert.deepEqual(leaderRows(db, 'arbitrum'), []);
  const bybit = profile(db, 'ethereum', '0xb829e684df8e31b402a4d4aedf3bbc18a52e7589', 'ondo-finance');
  assert.match(bybit.name, /Bybit/);
  assert(bybit.excluded);
  assert(!pack(db, bybit).lines.length);
});
test('pack weights are independent of context and fail closed on thin pools, duplicates and missing order room', () => {
  for (const budget of [25, 50, 100]) {
    const { lines } = pack(db, user, budget);
    assert.deepEqual(
      lines.map((x) => x.symbol),
      ['LINK', 'CRV', 'ENA'],
    );
    assert.equal(
      lines.reduce((s, x) => s + x.usd, 0),
      budget,
    );
    assert(lines.every((l) => l.depth >= 100000 && l.usd >= 5 && l.room >= 10 * l.usd));
  }
  for (const mutation of [
    { depth: 99999 },
    { depth: null },
    { room: 49 },
    { allowed: false },
    { chain: 'base' },
    { pair: null },
  ]) {
    const d = structuredClone(db);
    Object.assign(
      d.pools.find((r) => r.id === 'chainlink'),
      mutation,
    );
    const result = pack(d, user);
    assert.equal(result.lines.length, 3);
    assert(result.lines.every((r) => r.id !== 'chainlink'));
    assert.equal(pack(d, user, 50, ['aave']).lines.length, 0);
  }
  assert.equal(pack(db, user, 51).lines.length, 0);
  const d = { ...db, pools: [...db.pools, ...db.pools] };
  assert.equal(pack(d, user).lines.length, 0);
});
test('RPC portfolio snapshots match every selected contract and raw balance', () => {
  for (const wallet of db.wallets.filter((w) => w.blockNumber)) {
    const rpc = read('evidence/portfolio-' + wallet.address + '.json');
    for (const p of wallet.positions) {
      const req = rpc.request.find((q) => q.params[0].to === p.contract);
      assert.equal(req.params[0].data, '0x70a08231' + wallet.address.slice(2).padStart(64, '0'));
      assert.equal(Number(req.params[1]), wallet.blockNumber);
      assert.equal(BigInt(rpc.body.find((r) => r.id === req.id).result).toString(), p.raw);
    }
  }
});
test('no overlapping or clipped bubbles at either viewport, also after exclusions', () => {
  for (const t of db.tokens)
    for (const [width, height] of [
      [350, 345],
      [770, 420],
    ])
      for (const hide of [true, false]) {
        const { nodes, edges } = layout(t, width, height, hide);
        const ids = new Set(nodes.map((n) => n.address));
        assert(edges.every((e) => ids.has(e.from) && ids.has(e.to)));
        for (const n of nodes) {
          assert(n.x >= n.r && n.y >= n.r && n.x + n.r <= width && n.y + n.r <= height);
          assert(nodes.every((o) => n === o || Math.hypot(n.x - o.x, n.y - o.y) >= n.r + o.r));
          if (hide) assert(!n.excluded);
        }
      }
  assert.equal(esc('<svg onload="x">'), '&lt;svg onload=&quot;x&quot;&gt;');
});
test('free provider adapters replay each network with no credentials', async () => {
  for (const id of [
    'bitcoin',
    'tether',
    'nillion',
    'brevis',
    'kinetiq',
    'pons',
    'hyperliquid',
    'native-hype',
    'arbitrum',
  ]) {
    const p = inputs[id],
      t = token(id);
    const fixture = async (url, req) => {
      const match = [p.go, p.rank, p.info, p.history, p.hyper, p.meta].find(
        (q) => q && new URL(q.url).pathname === new URL(url).pathname,
      );
      assert(match, url);
      if (req?.token_address) assert.equal(req.token_address, t.contract);
      return structuredClone(match);
    };
    const r = await capture(t, fixture, { inspect: false, includeLogs: false, solTransfers: false });
    assert.equal(normalize(t, r).count, t.count);
  }
});
test('provider throttling and scheduler use bounded, nonoverlapping waits', async () => {
  let attempts = 0,
    waits = [];
  const get = client({
    delay: async (ms) => waits.push(ms),
    fetcher: async () => new Response(JSON.stringify(++attempts === 1 ? { code: 4029 } : { ok: true })),
  });
  assert((await get('https://example.org')).body.ok);
  assert(waits.includes(65000));
  let calls = 0;
  const stop = new AbortController();
  await schedule(
    async () => {
      if (++calls === 2) stop.abort();
    },
    { delay: async () => {}, signal: stop.signal },
  );
  assert.equal(calls, 2);
  await assert.rejects(schedule(async () => {}, { interval: 1 }));
});
test('refresh retains last good record on failure, rejects concurrent writer, recovers atomically', async () => {
  const dir = mkdtempSync(tmpdir() + '/world-lane5-');
  try {
    const config = { only: 'pons', dir, now: () => Date.parse('2026-12-26T12:00Z') };
    const run = async (take) => refresh({ ...config, take });
    const a = await run(async () => {
      throw Error('offline');
    });
    assert(a.failed.pons);
    const current = () =>
      JSON.parse(readFileSync(dir + '/state.json')).db.tokens.find((t) => t.id === 'pons');
    assert(current().refreshFailed);
    assert.equal(current().at, token('pons').at);
    const b = await run(async () => inputs.pons);
    assert.deepEqual(b.saved, ['pons']);
    assert(!current().refreshFailed);
    const stale = structuredClone(inputs.pons);
    stale.go.observedAt = '2025-01-01T00:00:00Z';
    assert((await run(async () => stale)).failed.pons);
    mkdirSync(dir + '/refresh.lock');
    await assert.rejects(
      run(async () => inputs.pons),
      /EEXIST/,
    );
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
test('HTTP read integration and scope gates', async () => {
  const s = server();
  await new Promise((ok) => s.listen(0, '127.0.0.1', ok));
  const get = (path) => fetch('http://127.0.0.1:' + s.address().port + path);
  try {
    assert.equal(
      (await get('/api/holders/aave?chain=ethereum&contract=' + token('aave').contract)).status,
      200,
    );
    assert.equal((await get('/api/holders/aave?chain=base&contract=' + token('aave').contract)).status, 404);
    assert.equal((await get('/api/whales/solana')).status, 200);
    assert.equal((await get('/api/whales/arbitrum')).status, 404);
    assert.equal((await get('/data/lane3.json')).status, 404);
    const wallet = await (await get('/api/wallet/ethereum/' + w.address + '?from=aave')).json();
    assert.equal(wallet.positions[0].symbol, 'AAVE');
    assert.equal(wallet.pack.lines.length, 3);
  } finally {
    s.close();
  }
});
test('Pass 16 fills the 13 null pairs using home chain and exact contract, leaving input intact', async () => {
  const { attachHolderData, previewForStore } = await import('../src/pass16.mjs');
  const { coins, addr } = read('data/pass16.json'),
    v = attachHolderData(coins, addr, db);
  assert.equal(v.patched.length, 63);
  const i = coins.col.indexOf('holders');
  for (const t of db.tokens.filter((t) => t.backfill)) {
    assert.deepEqual(coins.rows.find((r) => r[0] === t.id).slice(i, i + 2), [null, null]);
    assert.deepEqual(v.coins.rows.find((r) => r[0] === t.id).slice(i, i + 2), [t.count, t.top10]);
    assert.equal(v.lookup(t.id, t.chain, t.contract), t);
  }
  assert.equal(v.lookup('arbitrum', 'ethereum', token('arb-ethereum').contract).count, 68277);
  assert.equal(v.lookup('arbitrum', 'arbitrum', token('arbitrum').contract), null);
  const blocked = previewForStore(db, user, 50, { homeLeg: () => false, resolve: () => ({}) });
  assert.deepEqual(blocked.lines, []);
  assert.deepEqual(
    previewForStore(db, user, 50, { homeLeg: () => true, resolve: () => ({}), inCart: () => 1e9 }).lines,
    [],
  );
});
