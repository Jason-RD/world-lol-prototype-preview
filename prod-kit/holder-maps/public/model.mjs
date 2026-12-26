// Pure functions used by the HTTP integration, snapshot generator and browser.
export const chains = {
  ethereum: 'Ethereum',
  solana: 'Solana',
  bnb: 'BNB Chain',
  base: 'Base',
  hyperevm: 'HyperEVM',
  robinhood: 'Robinhood Chain',
};
export const explorers = {
  ethereum: 'etherscan.io',
  solana: 'solscan.io',
  bnb: 'bscscan.com',
  base: 'basescan.org',
  hyperevm: 'hyperevmscan.io',
  robinhood: 'robinhoodchain.blockscout.com',
  arbitrum: 'arbiscan.io',
};
export const network = (c) => chains[c] || (c === 'arbitrum' ? 'Arbitrum' : 'Unknown');
export const account = (c, a) => (c === 'solana' ? a : a.toLowerCase());
export const key = (c, a) => c + ':' + account(c, a);
export function panel(db, id, chain, contract) {
  const t = db.tokens.find(
    (t) => t.id === id && chain === t.chain && key(chain, t.contract) === key(chain, contract),
  );
  return t?.rows.length ? t : null;
}
export function leaderRows(db, c, id = '') {
  if (!Object.hasOwn(chains, c)) return [];
  const seen = new Set();
  return db.tokens
    .filter((t) => t.chain === c && (!id || t.id === id))
    .flatMap((t) =>
      t.rows
        .filter((r) => !r.excluded && (id || r.share != null))
        .map((r) => ({ ...r, id: t.id, asset: t.measured, chain: c, at: t.at })),
    )
    .sort(
      (a, b) => (b.share ?? 0) - (a.share ?? 0) || a.rank - b.rank || a.address.localeCompare(b.address),
    )
    .filter((r) => !seen.has(r.address) && seen.add(r.address));
}
export function profile(db, chain, address, context) {
  const a = account(chain, address),
    w = db.wallets.find((w) => w.chain === chain && w.address === a);
  const matches = db.tokens
    .filter((t) => t.chain === chain)
    .map((t) => ({ t, r: t.rows.find((r) => r.address === a) }))
    .filter((m) => m.r);
  if (!w && !matches.length) return null;
  const positions = (w?.positions || []).map((p) => ({
    ...p,
    at: w.observedAt,
    url: w.url,
    source: w.source,
    chain,
  }));
  for (const { t, r } of matches) {
    const found = positions.find((p) => p.contract === t.contract);
    // Keep historical USD weights in the separate portfolio sample. Never apply to a different balance.
    const pos = {
      id: t.id,
      name: t.name,
      symbol: t.measured,
      chain,
      contract: t.contract,
      balance: r.balance,
      rank: r.rank,
      share: r.share,
      at: t.at,
      url: t.sources[0].url,
      source: t.sources[0].name,
    };
    if (found) positions.splice(positions.indexOf(found), 1, pos);
    else positions.push(pos);
  }
  positions.sort((a, b) => Number(b.id === context) - Number(a.id === context));
  const lead = matches.find((m) => m.t.id === positions[0]?.id) || matches[0],
    entity = matches.find((m) => m.r.excluded);
  return {
    address: a,
    chain,
    positions,
    name: w?.tag || entity?.r.name || lead?.r.name || positions[0].symbol + ' holder',
    excluded: Boolean(entity || w?.tag),
    portfolio: w?.positions || [],
    at: w?.observedAt,
    block: w?.blockNumber,
  };
}
export function pack(db, p, budget = 50, owned = []) {
  const skipped = [],
    empty = { lines: [], skipped };
  if (!p || p.excluded || ![25, 50, 100].includes(budget)) return empty;
  const eligible = [];
  for (const h of [...p.portfolio].sort((a, b) => b.usd - a.usd)) {
    const candidates = db.pools.filter(
      (m) => m.chain === p.chain && m.contract === h.contract && m.id === h.id,
    );
    const m = candidates.length === 1 ? candidates[0] : null;
    let reason;
    if (!m || !Object.hasOwn(chains, p.chain)) reason = 'No matching route';
    else if (!Number.isFinite(h.usd) || h.usd < 1000 || h.spam || h.airdrop)
      reason = 'Outside pack limits';
    else if (
      !m.pair ||
      !Number.isFinite(m.depth) ||
      m.depth < 100000 ||
      !Number.isFinite(m.room) ||
      m.room < 50
    )
      reason = 'Thin or unverified pool';
    else if (!m.allowed || m.why || ['stable', 'wrapped', 'pt', 'fund'].includes(m.kind))
      reason = 'Store restriction';
    else if (owned.includes(h.id) || eligible.some((e) => e.id === h.id)) reason = 'Already included';
    if (reason) {
      skipped.push({ symbol: h.symbol, reason });
      continue;
    }
    eligible.push({ ...m, weight: h.usd });
  }
  while (eligible.length >= 3) {
    const list = eligible.slice(0, 3),
      sum = list.reduce((s, m) => s + m.weight, 0),
      amounts = [5, 5, 5];
    for (let i = 15; i < budget; i++) {
      const debt = list.map((e, j) => (e.weight / sum) * budget - amounts[j]);
      amounts[debt.indexOf(Math.max(...debt))]++;
    }
    const i = list.findIndex((e, j) => Math.min(e.room, e.depth) < amounts[j] * 10);
    if (i < 0) return { lines: list.map((e, j) => ({ ...e, usd: amounts[j] })), skipped };
    skipped.push({ symbol: eligible[i].symbol, reason: 'Insufficient order room' });
    eligible.splice(i, 1);
  }
  return empty;
}
