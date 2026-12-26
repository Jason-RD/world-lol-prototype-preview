import { readFileSync, writeFileSync, renameSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { indexToken } from './indexer.mjs';
import { chains, key, leaderRows, profile, pack } from '../public/model.mjs';
export const root = fileURLToPath(new URL('../', import.meta.url));
export const read = (p) => JSON.parse(readFileSync(root + p, 'utf8'));
export function atomic(file, data) {
  const tmp = file + '.' + process.pid + '.tmp';
  writeFileSync(tmp, data, { flag: 'wx', flush: true });
  renameSync(tmp, file);
}
export function compile(packets, catalog = read('data/catalog.json')) {
  const extra = read('data/portfolio.json'),
    labels = read('data/labels.json'),
    legacy = read('data/lane3.json'),
    tokens = [],
    missing = [];
  const ids = new Set(),
    contracts = new Set();
  for (const t of catalog) {
    const k = key(t.chain, t.contract);
    if (ids.has(t.id) || contracts.has(k)) throw Error('Duplicate catalog key');
    ids.add(t.id);
    contracts.add(k);
    const indexed = indexToken(t, packets[t.id], labels, legacy.transfers);
    if (!indexed) {
      missing.push(t.id);
      continue;
    }
    tokens.push(indexed);
  }
  // Exclusions follow the same address across assets on a chain.
  const flags = new Map();
  for (const t of tokens) for (const r of t.rows) if (r.excluded) flags.set(key(t.chain, r.address), r);
  for (const t of tokens)
    for (const r of t.rows) {
      const e = flags.get(key(t.chain, r.address));
      if (e && !r.excluded)
        Object.assign(r, { excluded: true, reason: e.reason, name: e.name, labelUrl: e.labelUrl });
    }
  return {
    schema: 1,
    demo: true,
    tokens,
    missing,
    wallets: [extra.wallet, ...extra.additional, ...legacy.wallets].map((w) => ({
      ...w,
      tag: labels[key(w.chain, w.address)]?.label,
    })),
    pools: [...legacy.pools, ...extra.pools],
    poolDate: legacy.poolDate,
  };
}
export function summarize(db, catalog = read('data/catalog.json')) {
  const totals = (list) => {
    const edges = list.flatMap((t) => t.edges),
      has = (...m) => list.filter((t) => t.edges.some((e) => m.includes(e.kind))).length;
    return {
      maps: list.length,
      rankedRows: list.reduce((s, t) => s + t.rows.length, 0),
      withTop10: list.filter((t) => t.top10 != null).length,
      withTransfers: list.filter((t) => t.edges.length).length,
      balanceOnly: list.filter((t) => !t.edges.length).length,
      rankedToRanked: has('direct'),
      sharedSource: has('shared'),
      directOrShared: has('direct', 'shared'),
      externalOnly: list.filter((t) => t.edges.length && t.edges.every((e) => e.kind === 'external')).length,
      edges: edges.length,
      byKind: Object.fromEntries(
        ['direct', 'shared', 'external'].map((k) => [k, edges.filter((e) => e.kind === k).length]),
      ),
    };
  };
  const profiles = new Set(db.tokens.flatMap((t) => t.rows.map((r) => key(t.chain, r.address))));
  for (const w of db.wallets) profiles.add(key(w.chain, w.address));
  return {
    top50: {
      ...totals(db.tokens.filter((t) => t.top50)),
      missing: catalog.filter((t) => t.top50 && db.missing.includes(t.id)).length,
    },
    requested13: {
      ...totals(db.tokens.filter((t) => t.backfill)),
      missing: catalog.filter((t) => t.backfill && db.missing.includes(t.id)).length,
    },
    overall: totals(db.tokens),
    missing: db.missing,
    profileRoutes: profiles.size,
    walletsWithPack: db.wallets.filter(
      (w) => pack(db, profile(db, w.chain, w.address), 50).lines.length === 3,
    ).length,
    leaderboards: Object.fromEntries(Object.keys(chains).map((c) => [c, leaderRows(db, c).length])),
  };
}
export function register(tokens) {
  const fields = [
    'id',
    'symbol',
    'measured',
    'chain',
    'contract',
    'observedAtUTC',
    'holders',
    'top10Pct',
    'top10Method',
    'rows',
    'edges',
    'source',
    'sourceTimesUTC',
    'URLs',
  ];
  const csv = [
    fields,
    ...tokens.map((t) => [
      t.id,
      t.symbol,
      t.measured,
      t.chain,
      t.contract,
      t.at,
      t.count,
      t.top10?.toFixed(6) ?? '',
      t.top10 == null
        ? 'invalid denominator'
        : t.rounded
          ? 'sum of rounded shares'
          : 'sum of balances / reported supply',
      t.rows.length,
      t.edges.length,
      ...['name', 'observedAt', 'url'].map((k) => t.sources.map((s) => s[k]).join(' | ')),
    ]),
  ];
  return (
    csv.map((row) => row.map((v) => '"' + String(v).replaceAll('"', '""') + '"').join(',')).join('\n') + '\n'
  );
}
function exportTable(header, rows) {
  const quote = (v) => {
    let text = String(v ?? '');
    if (/^[=+@\-\t\r]/.test(text)) text = "'" + text;
    return '"' + text.replaceAll('"', '""') + '"';
  };
  return [header, ...rows].map((row) => row.map(quote).join(',')).join('\n') + '\n';
}

export function edgeRegister(tokens) {
  return exportTable(
    [
      'id',
      'measured',
      'chain',
      'contract',
      'kind',
      'from',
      'to',
      'amount',
      'approximate',
      'rawUnits',
      'blockOrSlot',
      'logIndex',
      'eventTimeUTC',
      'transaction',
      'explorer',
      'source',
    ],
    tokens.flatMap((t) =>
      t.edges.map(({ from, to, kind, proof: p }) => [
        t.id,
        t.measured,
        t.chain,
        t.contract,
        kind,
        from,
        to,
        p.amount,
        !!p.approx,
        p.raw,
        p.block,
        p.logIndex,
        p.time,
        p.hash,
        p.url,
        p.source,
      ]),
    ),
  );
}

export function balanceRegister(tokens) {
  return exportTable(
    [
      'id',
      'measured',
      'chain',
      'contract',
      'retrievedUTC',
      'rank',
      'address',
      'balance',
      'sharePct',
      'roundedBySource',
      'displayName',
      'excluded',
      'reason',
      'tokenAccounts',
      'source',
    ],
    tokens.flatMap((t) =>
      t.rows.map((r) => [
        t.id,
        t.measured,
        t.chain,
        t.contract,
        t.at,
        r.rank,
        r.address,
        r.balance,
        r.share,
        t.rounded,
        r.name,
        r.excluded,
        r.reason,
        r.tokenAccounts?.join(' | '),
        t.sources[0].url,
      ]),
    ),
  );
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const db = compile(read('evidence/observations.json')),
    summary = summarize(db);
  atomic(root + 'public/snapshot.json', JSON.stringify(db));
  atomic(root + 'data/coverage.json', JSON.stringify(summary, null, 2) + '\n');
  atomic(root + 'data/source-register.csv', register(db.tokens));
  atomic(root + 'data/backfill-13.csv', register(db.tokens.filter((t) => t.backfill)));
  atomic(root + 'data/edge-register.csv', edgeRegister(db.tokens));
  atomic(root + 'data/ranked-balances.csv', balanceRegister(db.tokens));
  console.log(summary);
}
