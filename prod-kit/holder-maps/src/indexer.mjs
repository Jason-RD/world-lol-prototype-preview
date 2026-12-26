import { key, account, explorers } from '../public/model.mjs';
export const networkIds = {
  ethereum: 1,
  bnb: 56,
  base: 8453,
  robinhood: 4663,
  arbitrum: 42161,
  hyperevm: 999,
  solana: 'solana',
};
export const TRANSFER = '0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef';
export const isAddress = (c, s) =>
  typeof s === 'string' &&
  (c === 'solana' ? /^[1-9A-HJ-NP-Za-km-z]{32,44}$/ : /^0x[a-fA-F0-9]{40}$/).test(s);
const hashOK = (h) => /^0x[0-9a-f]{64}$/i.test(h) && !/^0x0+$/.test(h);
function check(v, msg) {
  if (!v) throw Error(msg);
}
const zero = (a) => /^0x0{40}$/i.test(a);
const burn = (a) => /^0x0{36}dead$/i.test(a) || zero(a);
export function units(n, d = 0) {
  const parts = String(n).match(/^(\d+)(?:\.(\d+))?(?:[eE]\+?(\d{1,2}))?$/);
  check(parts && Number.isInteger(d) && d >= 0 && d <= 80, 'Invalid amount or decimals');
  const [, int, frac = '', exp = 0] = parts;
  const digits = int + frac,
    scale = d + frac.length - Number(exp);
  if (scale <= 0) return BigInt(digits + '0'.repeat(-scale)).toString();
  const s = digits.padStart(scale + 1, '0'),
    trail = s.slice(-scale).replace(/0+$/, '');
  return BigInt(s.slice(0, -scale)).toString() + (trail ? '.' + trail : '');
}
export function share(amounts, supply) {
  if (!supply || !(Number(supply) > 0)) return null;
  const vals = [...amounts, supply].map((x) => units(x).split('.')),
    n = Math.max(...vals.map(([, f = '']) => f.length));
  const v = vals.map(([a, f = '']) => BigInt(a + f.padEnd(n, '0'))),
    den = v.pop(),
    num = v.reduce((a, b) => a + b, 0n);
  check(num <= den, 'Balances exceed supply');
  return Number((num * 1000000000000n + den / 2n) / den) / 1e10;
}
const round = (x) => Math.round(x * 1e8) / 1e8;
function source(r, name, field) {
  check(r && /^https:\/\//.test(r.url) && Number.isFinite(Date.parse(r.observedAt)), 'Bad source');
  return {
    name,
    url: r.url,
    observedAt: r.observedAt,
    field,
    ...(r.request ? { request: r.request } : {}),
  };
}
export function normalize(t, p, labels = {}) {
  const { chain: c, contract: a } = t;
  check(a === 'native' ? c === 'hyperevm' : isAddress(c, a), 'Invalid token contract');
  check(
    p.id === t.id && c === p.chain && a === p.contract && Object.hasOwn(networkIds, c),
    'Asset mismatch',
  );
  if (p.go)
    check(
      p.go.url ===
        'https://api.gopluslabs.io/api/v1/' +
          (c === 'solana' ? 'solana/token_security' : 'token_security/' + networkIds[c]) +
          '?contract_addresses=' +
          a,
      'GoPlus chain mismatch',
    );
  const sources = [],
    gp = p.go?.body?.result?.[a],
    native = a === 'native';
  let count,
    rows,
    supply = null,
    precision = false,
    decimals = null;
  if (c === 'hyperevm') {
    const b = p.hyper.body,
      m = native ? b : p.meta.body;
    check(
      b.success &&
        m.success &&
        (native
          ? p.hyper.url.endsWith('/native-rich-list')
          : b.token_address === a &&
            m.address === a &&
            p.hyper.request.token_address === a &&
            p.meta.request.address === a),
      'Wrong HyperEVM contract',
    );
    count = b.total_holders;
    decimals = native ? 18 : m.decimals;
    supply = units(m.total_supply, decimals);
    rows = b.holders.map((h) => ({
      address: h.holder_address || h.address,
      balance: units(h.balance, decimals),
      contract: h.is_contract,
      label: h.label,
      block: h.last_updated_block,
    }));
    sources.push(
      source(p.hyper, 'HypurrScan', native ? 'Balances, count and supply' : 'Balances and count'),
    );
    if (!native) sources.push(source(p.meta, 'HypurrScan', 'Supply and decimals'));
  } else if (p.rank) {
    const host = c === 'bnb' ? 'api.binplorer.com' : 'api.ethplorer.io',
      name = c === 'bnb' ? 'Binplorer' : 'Ethplorer';
    check(
      ['ethereum', 'bnb'].includes(c) &&
        p.rank.url.startsWith('https://' + host + '/getTopTokenHolders/' + a + '?'),
      'Wrong rank request',
    );
    if (p.history)
      check(
        p.history.url.startsWith('https://' + host + '/getTokenHistory/' + a + '?'),
        'History scope mismatch',
      );
    if (p.info)
      check(
        p.info.url.startsWith('https://' + host + '/getTokenInfo/' + a + '?'),
        'Info scope mismatch',
      );
    const info = p.info?.body,
      meta = p.history?.body.operations?.find(
        (o) => o.tokenInfo?.address?.toLowerCase() === a,
      )?.tokenInfo;
    check(!info || info.address.toLowerCase() === a, 'Wrong metadata');
    decimals = Number((info || meta)?.decimals);
    count = Number(info?.holdersCount ?? gp?.holder_count);
    if (info) supply = units(info.totalSupply, decimals);
    else precision = true;
    rows = p.rank.body.holders.map((h) => ({
      address: h.address,
      balance: units(h.rawBalance, decimals),
      reported: h.share,
    }));
    sources.push(source(p.rank, name, precision ? 'Balances and rounded shares' : 'Balances'));
    if (info) sources.push(source(p.info, name, 'Count, supply and decimals'));
    else {
      sources.push(source(p.go, 'GoPlus', 'Holder count'));
      sources.push(source(p.history, name, 'Decimals and transfers'));
    }
  } else {
    check(
      gp &&
        p.go.body.code === 1 &&
        p.go.url.includes(
          '/' +
            (c === 'solana' ? 'solana/token_security' : 'token_security/' + networkIds[c]) +
            '?contract_addresses=' +
            a,
        ),
      'Wrong GoPlus response',
    );
    if (p.rpcMeta) {
      const q = p.rpcMeta.request.find((x) => x.params[0].data === '0x313ce567');
      check(q && q.params[0].to === a, 'Decimals request mismatch');
      decimals = Number(p.rpcMeta.body.find((z) => z.id === q.id)?.result);
      check(Number.isSafeInteger(decimals) && decimals >= 0 && decimals <= 80, 'Missing token decimals');
    }
    count = Number(gp.holder_count);
    supply = Number(gp.total_supply) > 0 ? units(gp.total_supply) : null;
    rows = gp.holders.map((h) => ({
      address: h.account || h.address,
      tokenAccount: h.token_account || undefined,
      balance: units(h.balance),
      contract: h.is_contract,
      locked: h.is_locked,
      label: h.tag,
    }));
    sources.push(source(p.go, 'GoPlus', 'Balances, count and reported supply'));
  }
  check(
    rows.length >= 10 && rows.length <= 100 && Number.isSafeInteger(count) && count >= rows.length,
    'Incomplete list or count',
  );
  const known = new Set();
  const gpRows = new Map((gp?.holders || []).map((h) => [account(c, h.account || h.address), h]));
  let prev = Infinity;
  rows = rows.map((r, i) => {
    check(
      isAddress(c, r.address) &&
        (!r.tokenAccount || r.tokenAccount.split(',').every((a) => isAddress(c, a))),
      'Invalid address',
    );
    const address = account(c, r.address),
      rank = i + 1,
      g = gpRows.get(address);
    check(
      !known.has(address) &&
        Number(r.balance) > 0 &&
        Number.isFinite(Number(r.balance)) &&
        Number(r.balance) <= prev,
      'Duplicate or unordered balance',
    );
    prev = Number(r.balance);
    known.add(address);
    const tag = labels[key(c, address)],
      code = p.code?.[address];
    const isSystem = c === 'hyperevm' && /^0x2[0-9a-f]0{35}[0-9a-f]{3}$/.test(address);
    const label = tag?.label || r.label || g?.tag;
    const reason = burn(address)
      ? 'Burn address'
      : isSystem
        ? 'System address'
        : label
          ? 'Public label'
          : Number(r.contract) === 1 || Number(g?.is_contract) === 1 || code?.present
            ? c === 'solana'
              ? 'Program or unresolved'
              : 'Contract'
            : Number(g?.is_locked ?? r.locked) === 1
              ? 'Locked balance'
              : null;
    const name = label || (reason ? reason + ' #' + rank : t.measured + ' holder #' + rank);
    const pct = precision ? r.reported : share([r.balance], supply);
    check(pct === null || (Number.isFinite(pct) && pct >= 0 && pct <= 100), 'Invalid share');
    return {
      rank,
      address,
      balance: r.balance,
      share: pct,
      name,
      excluded: !!reason,
      reason,
      tokenAccounts: r.tokenAccount?.split(','),
      labelUrl: tag?.url,
      block: r.block,
      checkedCode: code?.present,
    };
  });
  if (supply)
    share(
      rows.map((r) => r.balance),
      supply,
    );
  const top = rows.slice(0, 10);
  const top10 = precision
    ? round(top.reduce((s, r) => s + r.share, 0))
    : share(
        top.map((r) => r.balance),
        supply,
      );
  check(top10 === null || (top10 > 0 && top10 <= 100), 'Invalid concentration');
  return {
    ...t,
    at: sources[0].observedAt,
    sources,
    count,
    top10,
    supply,
    decimals,
    rounded: precision,
    rows,
  };
}
export function fromLog(t, log, source) {
  if (
    log.removed ||
    log.address?.toLowerCase() !== t.contract ||
    log.topics?.length !== 3 ||
    log.topics[0] !== TRANSFER ||
    !log.topics.slice(1).every((x) => /^0x0{24}[0-9a-f]{40}$/i.test(x)) ||
    !/^0x[a-f0-9]{64}$/i.test(log.data) ||
    !/^0x[0-9a-f]+$/i.test(log.blockNumber) ||
    !hashOK(log.blockHash) ||
    !/^0x[0-9a-f]+$/i.test(log.logIndex)
  )
    return null;
  const [sender, recipient] = log.topics.slice(1).map((s) => '0x' + s.slice(-40).toLowerCase());
  return {
    id: t.id,
    contract: t.contract,
    sender,
    recipient,
    hash: log.transactionHash,
    block: Number(log.blockNumber),
    index: Number(log.logIndex),
    raw: BigInt(log.data).toString(),
    source,
  };
}
export function buildEdges(t, p, lane = []) {
  if (t.contract === 'native') return [];
  const members = new Set(t.rows.map((r) => r.address)),
    pairs = new Map(),
    peers = new Map();
  function add(e) {
    if (
      !e ||
      e.id !== t.id ||
      e.contract !== t.contract ||
      !(t.chain === 'solana' ? /^[1-9A-HJ-NP-Za-km-z]{80,90}$/.test(e.hash) : hashOK(e.hash)) ||
      !e.source ||
      (!e.block && !Number.isFinite(Date.parse(e.time))) ||
      !isAddress(t.chain, e.sender) ||
      !isAddress(t.chain, e.recipient) ||
      !(Number(e.raw ?? e.amount) > 0)
    )
      return;
    const from = account(t.chain, e.sender),
      to = account(t.chain, e.recipient);
    if (from === to || burn(from) || burn(to) || (!members.has(from) && !members.has(to))) return;
    const id = from + ':' + to,
      prev = pairs.get(id);
    const qty = e.amount || (t.decimals != null ? units(e.raw, t.decimals) : null);
    const score = Number(qty || e.raw);
    if (prev && prev.score >= score) return;
    const peer = members.has(from) ? (members.has(to) ? null : to) : from;
    pairs.set(id, {
      from,
      to,
      peer,
      score,
      proof: {
        hash: e.hash,
        url: 'https://' + explorers[t.chain] + '/tx/' + e.hash,
        source: e.source,
        block: e.block,
        logIndex: e.index,
        time: e.time,
        raw: e.raw,
        amount: qty,
        approx: e.approx,
      },
    });
  }
  if (t.chain === 'solana')
    for (const item of p.sol || []) for (const e of solanaTransfers(t, item)) add(e);
  if (t.chain === 'hyperevm')
    for (const b of p.transfers || []) {
      if (
        !b.body.success ||
        b.request.token_address !== t.contract ||
        !b.url.endsWith('/indexed/erc20-transfers')
      )
        continue;
      for (const x of b.body.transfers) {
        if (
          ![x.from_address, x.to_address].includes(b.request.address) ||
          x.token_address !== t.contract ||
          x.token_decimals !== t.decimals ||
          !x.block_number
        )
          continue;
        add({
          id: t.id,
          contract: t.contract,
          sender: x.from_address,
          recipient: x.to_address,
          raw: x.value,
          hash: x.tx_hash,
          block: x.block_number,
          index: x.log_index,
          time: x.timestamp,
          source: b.url,
        });
      }
    }
  if (t.chain === 'ethereum') for (const e of lane) add(e);
  if (['ethereum', 'bnb'].includes(t.chain))
    for (const o of p.history?.body.operations || []) {
      if (
        o.type !== 'transfer' ||
        o.tokenInfo?.address?.toLowerCase() !== t.contract ||
        !Number.isFinite(o.timestamp)
      )
        continue;
      add({
        id: t.id,
        contract: t.contract,
        sender: o.from,
        recipient: o.to,
        hash: o.transactionHash,
        raw: o.value,
        time: new Date(o.timestamp * 1000).toISOString(),
        source: p.history.url,
      });
    }
  for (const s of p.logs || [])
    if (
      t.chain !== 'solana' &&
      s.chain === t.chain &&
      s.request.method === 'eth_getLogs' &&
      s.request.params[0].address === t.contract
    )
      for (const log of s.body.result) add(fromLog(t, log, s.url));
  for (const e of pairs.values())
    if (e.peer) {
      const q = peers.get(e.peer) || { outputs: 0, score: 0 };
      q.outputs += Number(e.from === e.peer);
      q.score = Math.max(q.score, e.score);
      peers.set(e.peer, q);
    }
  // Largest sampled transfer per directed pair. Limit off-list nodes, never connect two recipients by inference.
  const visible = new Set(
    [...peers.keys()]
      .sort(
        (a, b) =>
          Math.max(peers.get(b).outputs, 1) - Math.max(peers.get(a).outputs, 1) ||
          peers.get(b).score - peers.get(a).score ||
          a.localeCompare(b),
      )
      .slice(0, 4),
  );
  return [...pairs.values()]
    .filter((e) => !e.peer || visible.has(e.peer))
    .map(({ from, to, peer, proof }) => ({
      from,
      to,
      kind: !peer ? 'direct' : from === peer && peers.get(peer).outputs >= 2 ? 'shared' : 'external',
      proof,
    }))
    .sort(
      (a, b) => a.kind.localeCompare(b.kind) || a.from.localeCompare(b.from) || a.to.localeCompare(b.to),
    );
}
export function indexToken(t, packet, labels, legacy) {
  if (!packet) return null;
  const token = normalize(t, packet, labels);
  token.edges = buildEdges(token, packet, legacy);
  return token;
}

// Both account owners and the mint must be in finalized transaction metadata.
// A signature touching an address, by itself, does not establish a token transfer.
export function solanaTransfers(t, item) {
  const tx = item.body?.result,
    meta = tx?.meta,
    sig = item.request?.params?.[0],
    out = [];
  if (
    !tx ||
    !meta ||
    meta.err !== null ||
    !tx.slot ||
    tx.transaction.signatures[0] !== sig ||
    item.request.method !== 'getTransaction' ||
    item.request.params[1]?.commitment !== 'finalized'
  )
    return out;
  const msg = tx.transaction.message,
    owners = new Map(),
    conflicts = new Set();
  for (const b of [...meta.preTokenBalances, ...meta.postTokenBalances]) {
    const a = msg.accountKeys[b.accountIndex]?.pubkey,
      old = owners.get(a);
    if (!a || !b.owner || b.mint !== t.contract || (old && old.owner !== b.owner)) {
      conflicts.add(a);
      continue;
    }
    owners.set(a, b);
  }
  const programs = [
    'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA',
    'TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb',
  ];
  const instructions = msg.instructions.flatMap((ix, i) => [
    ix,
    ...((meta.innerInstructions || []).find((g) => g.index === i)?.instructions || []),
  ]);
  for (const ix of instructions) {
    if (programs.includes(ix.programId) && ix.parsed?.type === 'setAuthority')
      conflicts.add(ix.parsed.info.account);
  }
  for (const ix of instructions) {
    // Temporary wrapped SOL accounts can be initialized and closed within this same transaction.
    if (
      t.contract === 'So11111111111111111111111111111111111111112' &&
      programs[0] === ix.programId &&
      ['initializeAccount3', 'initializeAccount2', 'initializeAccount'].includes(ix.parsed?.type)
    ) {
      const h = ix.parsed.info;
      if (h.mint === t.contract && isAddress('solana', h.owner) && !owners.has(h.account))
        owners.set(h.account, { owner: h.owner, uiTokenAmount: { decimals: 9 } });
      else if (owners.has(h.account) && owners.get(h.account).owner !== h.owner)
        conflicts.add(h.account);
    }
    if (!programs.includes(ix.programId) || !['transfer', 'transferChecked'].includes(ix.parsed?.type))
      continue;
    const info = ix.parsed.info,
      src = owners.get(info.source),
      dst = owners.get(info.destination);
    if (
      !src ||
      !dst ||
      conflicts.has(info.source) ||
      conflicts.has(info.destination) ||
      (info.mint && info.mint !== t.contract)
    )
      continue;
    const decimals = src.uiTokenAmount.decimals,
      raw = info.amount ?? info.tokenAmount?.amount;
    if (decimals !== dst.uiTokenAmount.decimals || !/^\d+$/.test(raw) || BigInt(raw) === 0n) continue;
    out.push({
      id: t.id,
      contract: t.contract,
      sender: src.owner,
      recipient: dst.owner,
      raw,
      amount: units(raw, decimals),
      hash: sig,
      source: item.url,
      block: tx.slot,
      time: tx.blockTime ? new Date(tx.blockTime * 1000).toISOString() : undefined,
    });
  }
  return out;
}
