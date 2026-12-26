import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { catalog, service } from '../prod-kit/token-intel/server.ts';
import { fallback } from '../prod-kit/token-intel/adapter.ts';
import { chains, flow, grade, excluded, addrKey, isPct } from '../prod-kit/token-intel/model.ts';
import {
  buildPack,
  profile,
  homeEligible,
  resolve,
  leaderboard,
  offer,
  dryQuote,
  tokenView,
  distribute,
} from '../prod-kit/token-intel/profiler.ts';
import {
  decodeMap,
  fetchMap,
  Scheduler,
  history,
  Indexer,
} from '../prod-kit/token-intel/indexer.ts';
import { checked, fetchVoices, topVoices, summarize } from '../prod-kit/token-intel/voices.ts';
const data = catalog(),
  t = data.tokens.find((t) => t.id === 'ondo-finance')!,
  w = data.wallets[3],
  h = t.holders.topHolders;
const user = profile(data, 'ethereum', w.address, t.id)!;
const policy = { allows: (c: { why: string | number }) => !c.why },
  coins = data.coins;
const allowed = { allows: () => true };
const grab = (id: string) => structuredClone(coins.find((c) => c.id === id)!);
test('Top 50 match the store order and carry independently written stories', () => {
  const a = JSON.parse(readFileSync('data/token-intel-top50.json', 'utf8'));
  assert.deepEqual(
    a.tokens.map((t: { id: string }) => t.id),
    [...coins]
      .sort((a, b) => b.vol - a.vol)
      .slice(0, 50)
      .map((c) => c.id),
  );
  assert.equal(
    new Set(a.tokens.map((t: { story: { whatItDoes: string } }) => t.story.whatItDoes)).size,
    50,
  );
  assert.equal(a.counts.demoWalletProfiles, 0);
});
test('433 nonempty pulses with contract scope and attributable supplements', () => {
  const rows = data.tokens.slice(0, 433);
  assert.equal(new Set(rows.map((t) => t.id)).size, 433);
  assert.equal(rows.filter((t) => t.holders.countUrl).length, 13);
  for (const t of rows) {
    assert.ok(t.address && t.summary);
    assert.ok(t.holders.count || isPct(t.holders.top10SharePct));
    if (t.holders.top10SharePct != null) assert.ok(isPct(t.holders.top10SharePct));
    assert.ok(t.holders.links.every((l) => l.url?.startsWith('https://etherscan.io/tx/')));
  }
});
test('No empty fallback or invalid percentages', () => {
  assert.equal(fallback({ holders: null, top10: 101 }, 'x'), undefined);
  assert.equal(fallback({ holders: 7, top10: 124 }, 'x')?.count, 7);
  assert.equal(fallback({ holders: null, top10: 0 }, 'x')?.top10SharePct, 0);
  assert.deepEqual([0, 30, 50, 101].map(grade), [
    'Spread out',
    'Somewhat concentrated',
    'Concentrated',
    undefined,
  ]);
});
test('Sample sizes and issuer in plain English', () => {
  assert.match(t.summary, /51.8%.*two of four/);
  assert.equal(tokenView(data, t, 7).coverage, 4);
  assert.equal(tokenView(data, t, 30).coverage, 2);
  assert.equal(h.filter(excluded).length, 4);
  assert.equal(flow(h[1], 7), undefined);
});
test('Strict window threshold, missing history, invalid negative balance and exclusion', () => {
  const row = { ...h[1], balanceTokens: 101, flow7d: { coverageComplete: true, netTokens: 1 } };
  assert.equal(flow(row, 7)?.status, 'Holding');
  assert.equal(flow({ ...row, balanceTokens: 100 }, 7)?.status, 'Adding');
  assert.equal(flow({ ...row, balanceTokens: 0 }, 7), undefined);
  assert.equal(flow({ ...row, isContract: true }, 7), undefined);
  assert.equal(flow({ ...row, flow7d: { coverageComplete: false, netTokens: 0 } }, 7), undefined);
});
test('Rankings contain sourced positions on every chain and exclude services', () => {
  for (const k of chains) {
    const list = leaderboard(data, k);
    assert.ok(list.length > 0);
    assert.ok(
      list.every((r, i) => r.source && r.chain === k && (!i || list[i - 1].share >= r.share)),
    );
  }
  assert.ok(!leaderboard(data).some((v) => v.address === h[0].address));
});
test('Every published holder and leaderboard route resolves, even for single holdings', () => {
  for (const t of data.tokens)
    for (const r of t.holders.topHolders)
      assert.equal(profile(data, t.chain, r.address, t.id)?.portfolio[0].id, t.id);
  assert.equal(user.portfolio.length, 12);
  assert.equal(user.portfolio[0].token, 'ONDO');
  assert.equal(profile(data, w.chain, w.address, 'ethena')?.portfolio[0].token, 'ENA');
  assert.equal(user.knownTotal, 99258980);
});
test('Pack skips small pools, respects exact chain, registry and policy, then promotes', () => {
  assert.deepEqual(
    buildPack(user, coins, 50, allowed).map((x) => x.sym),
    ['LIT', 'ONDO', 'ZRO'],
  );
  assert.deepEqual(
    buildPack(user, coins, 50, policy).map((x) => x.sym),
    ['LIT', 'ZRO', 'ENA'],
  );
  assert.deepEqual(
    buildPack(user, coins, 100, { ...policy, owned: (id) => id === 'lighter' }).map((x) => x.sym),
    ['ZRO', 'ENA', 'SHIB'],
  );
  assert.equal(resolve(coins, { ...user.portfolio[0], chain: 'bnb' }), undefined);
  assert.equal(buildPack({ ...user, excluded: true }, coins, 50, allowed).length, 0);
  assert.notEqual(addrKey('solana', 'AbCd'), addrKey('solana', 'abcd'));
});
test('Single-pool, chain capacity and $100,000 inclusive threshold', () => {
  const c = grab('layerzero'),
    r = c.limits.ethereum;
  for (const [v, ok] of [
    [null, false],
    [99999.99, false],
    [100000, true],
    [Number.NaN, false],
  ] as const) {
    r.depth = v;
    assert.equal(homeEligible(c, 'ethereum', allowed), ok);
  }
  r.depth = 100000;
  r.room = 49;
  assert.equal(homeEligible(c, 'ethereum', allowed), false);
  r.room = 50;
  assert.equal(homeEligible(c, 'ethereum', allowed), true);
});
test('Whole-dollar budgets never overrun the cart and recheck room after allocation', () => {
  for (const n of [25, 50, 100]) {
    for (const parts of [
      [1000000, 1, 1],
      [3, 2, 1],
      [1, 8, 88],
    ]) {
      const a = distribute(parts, n);
      assert.equal(
        a.reduce((s, x) => s + x),
        n,
      );
      assert.ok(a.every((x) => x >= 5));
    }
  }
  const changed = structuredClone(coins);
  changed.find((c) => c.id === 'lighter')!.limits.ethereum.room = 50;
  assert.equal(buildPack(user, changed, 100, policy)[0].sym, 'ZRO');
  assert.deepEqual(buildPack(user, coins, 500, policy), []);
});
test('Quote includes fee, network and signatures, rejects stale and inconsistent amounts', async () => {
  const quote = dryQuote(coins, { ethereum: 0.07 });
  const q = await offer(data, user, 50, policy, quote);
  assert.equal(q?.totalCents, 5034);
  assert.equal(q?.signatures, 4);
  for (const bad of [{ expires: 0 }, { totalCents: 1 }, { signatures: 0 }])
    await assert.rejects(() =>
      offer(data, user, 50, policy, async (l) => ({ ...(await quote(l)), ...bad })),
    );
});
test('D55 rejects numbers, recommendations, Unicode variants and gain promises', () => {
  for (const s of [
    'Gain 8 percent',
    '£4',
    'A.P.Y.',
    '3× your money',
    'USD 2.50 per coin',
    'up 2.5',
    'profit',
    '１２％',
    'risk-free yield',
    '100 bps',
    '＄12',
    'gai\u200bn',
    'trades at 55',
    '50 USDC',
    'buy now',
    '+4 pct',
    'returns guaranteed',
    'Price target',
  ])
    assert.throws(() => checked(s), s);
});
const raw = {
  data: [
    {
      author_id: '10',
      id: '123',
      created_at: '2026-12-25T01:00:00Z',
      public_metrics: { like_count: 4, retweet_count: 3 },
      text: 'Ondo tokenized assets and governance',
    },
  ],
  includes: {
    users: [
      { id: '10', name: 'News Desk', username: 'desk', public_metrics: { followers_count: 15 } },
    ],
  },
};
test('Recent-search adapter requires a trusted voice, deduplicates and filters spam', async () => {
  const rows = await fetchVoices(t, 'test', ['desk'], async (url, init) => {
    assert.ok(String(url).startsWith('https://api.x.com/2/tweets/search/recent?'));
    assert.equal((init!.headers as Record<string, string>).Authorization, 'Bearer test');
    return Response.json({ ...raw, data: raw.data.concat(raw.data) });
  });
  assert.equal(rows.length, 1);
  assert.match(summarize(rows)!.whatXIsSaying[0], /governance/);
  assert.deepEqual(topVoices(t, raw, []), []);
  for (const text of [
    'Ondo giveaway',
    'Ondo $12',
    'Ondo send wallet',
    'Ondo raised 23%',
    'Ondo 8x',
  ])
    assert.equal(topVoices(t, { ...raw, data: [{ ...raw.data[0], text }] }, ['desk']).length, 0);
});
test('Ambiguous tickers require project plus cashtag', () => {
  const t = data.tokens.find((t) => t.symbol === 'WIF')!;
  for (const [text, count] of [
    ['WIF is a word', 0],
    ['$WIF token', 0],
    ['dogwifhat $WIF governance', 1],
  ] as const)
    assert.equal(
      topVoices(t, { ...raw, data: [{ ...raw.data[0], text }] }, ['desk']).length,
      count,
    );
});
const body = {
  metadata: { dt_update: '2026-12-25T16:00:00Z' },
  nodes: {
    top_holders: h
      .slice(0, 10)
      .map((r) => ({
        address: r.address,
        address_details: {
          is_contract: !!r.isContract,
          is_cex: r.walletClass === 'exchange',
          is_dex: false,
        },
        holder_data: { rank: r.rank, amount: r.balanceTokens, share: r.sharePctOfSupply / 100 },
      })),
  },
  relationships: [
    {
      from_address: h[1].address,
      to_address: h[2].address,
      rel_type: 'GROUPED_TRANSFER',
      data: { total_transfers: 9 },
    },
  ],
  clusters: [{ holders: [h[1].address, h[2].address] }],
};
test('Provider map normalizes share units, preserves cluster membership and fails closed', async () => {
  const a = await fetchMap(t, 'key', 100, async (u) => {
    assert.ok(String(u).includes('/v0/tokens/map/eth/'));
    return Response.json(body);
  });
  assert.ok(excluded(a.topHolders[0]));
  assert.equal(a.links[0].count, 9);
  assert.equal(a.clusters?.[0].length, 2);
  for (const status of [402, 429, 503])
    await assert.rejects(() => fetchMap(t, 'key', 1, async () => new Response('', { status })));
  const bad = structuredClone(body);
  bad.nodes.top_holders[0].holder_data.share = 10;
  assert.throws(() => decodeMap(t, bad, 100));
});
test('Historical snapshots use real comparison balances only', () => {
  const v = decodeMap(t, body, 100),
    a = history(v, t.chain, []);
  v.asOf = '2027-01-01T16:00:00Z';
  v.topHolders[1].balanceTokens *= 2;
  history(v, t.chain, a);
  assert.equal(flow(v.topHolders[1], 7)?.status, 'Adding');
  assert.equal(flow(v.topHolders[1], 30), undefined);
});
test('Scheduler runs top fifty every 300 seconds, breaking every 60, tail on demand', async () => {
  const ids = coins.map((c) => c.id),
    s = new Scheduler(ids);
  assert.equal(s.due(1).length, 50);
  await s.tick(async () => {}, 1, 50);
  assert.equal(s.due(300000).length, 0);
  assert.equal(s.due(300001).length, 50);
  s.signal(ids[0], 'breaking', 100);
  assert.equal(s.due(60001).length, 1);
  s.signal(ids[80], 'view', 200);
  assert.equal(s.due(201)[0].id, ids[80]);
  s.signal(ids[85], 'swap', 205);
  assert.equal(s.due(206)[0].id, ids[85]);
});
test('Single flight and retry backoff', async () => {
  const s = new Scheduler(['a']);
  const call = s.tick(async () => {
    throw Error('bad');
  }, 1);
  assert.equal(s.due(2).length, 0);
  await call;
  assert.equal(s.due(5000).length, 0);
  assert.equal(s.due(5001).length, 1);
});
test('Provider failure preserves last data and atomic cache survives restart', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'wl-'));
  try {
    const token = structuredClone(t);
    const i = new Indexer([token], {
      dir,
      map: async () => decodeMap(t, body, 100),
      voices: async () => {
        throw Error();
      },
    });
    await i.refresh(t.id);
    assert.equal(token.holders.source, 'Bubblemaps');
    assert.deepEqual(token.xFeed, t.xFeed);
    const fresh = structuredClone(t);
    const other = new Indexer([fresh], {
      dir,
      map: async () => {
        throw Error();
      },
    });
    assert.equal(fresh.holders.source, 'Bubblemaps');
    await assert.rejects(() => other.refresh(t.id));
    assert.deepEqual(fresh, token);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
test('Host quote is authoritative. Static file allowlist protects source data.', async () => {
  const srv = service({
    data,
    host: async () => ({
      coins,
      portfolio: async () => ({ ...w, asOf: '2026-12-25' }),
      policy: allowed,
      quickUsd: 10,
      quote: async (lines) => ({
        totalCents: lines.reduce((s, x) => s + x.usd * 100, 40),
        networkCents: 10,
        feesCents: 30,
        signatures: 2,
        expires: Date.now() + 60000,
        mode: 'quote',
      }),
    }),
  });
  await new Promise<void>((done) => srv.listen(0, '127.0.0.1', done));
  try {
    const a = srv.address() as { port: number },
      url = 'http://127.0.0.1:' + a.port;
    const q = await fetch(url + '/api/wallet/ethereum/' + w.address + '?context=ondo-finance');
    const body = (await q.json()) as { pack: { signatures: number; totalCents: number } };
    assert.equal(body.pack.totalCents, 5040);
    assert.equal(body.pack.signatures, 2);
    for (const path of [
      '/inputs/token-intel-pack.json',
      '/server.ts',
      '/api/wallet/ethereum/bad',
      '/api/whales?chain=other',
    ])
      assert.equal((await fetch(url + path)).status, 404);
  } finally {
    srv.close();
  }
});
test('Fallback supports both Pass 15 compact and hydrated shapes', async () => {
  const { storePulses } = await import('../prod-kit/token-intel/adapter.ts');
  const extras = JSON.parse(readFileSync('inputs/explorer.json', 'utf8'));
  const compact = {
    col: ['id', 'holders', 'top10', 'sale'],
    rows: coins.map((c) => [c.id, c.holders, c.top10, c.sale]),
    at: '2026-12-23',
  };
  assert.equal(storePulses(compact).size, 420);
  assert.equal(storePulses(compact, extras).size, 433);
  assert.deepEqual(storePulses(compact, extras), storePulses(coins, extras, compact.at));
});
test('Displayed share matches ranked addresses, labels exclude treasury and burn records', () => {
  for (const t of data.tokens) {
    const h = t.holders;
    if (h.topHolders.length >= 10)
      assert.ok(
        Math.abs(
          h.topHolders.slice(0, 10).reduce((s, r) => s + r.sharePctOfSupply, 0) - h.top10SharePct!,
        ) < 0.051,
      );
  }
  assert.ok(
    !leaderboard(data).some((v) => /^(0xdead0000|HkykUVWT|0xd03c7dfb|0x5ee5bf7a)/i.test(v.address)),
  );
});
test('A view of a tail asset does not displace a scheduled Top 50 refresh', async () => {
  const ids = coins.map((c) => c.id),
    s = new Scheduler(ids);
  s.signal(ids[100], 'view', 1);
  assert.equal(s.due(1).length, 51);
  await s.tick(async () => {}, 1, 60);
  assert.equal(s.due(60001).length, 0);
  assert.equal(s.due(300001).length, 50);
});
