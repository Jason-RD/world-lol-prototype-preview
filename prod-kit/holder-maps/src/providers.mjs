import { setTimeout as sleep } from 'node:timers/promises';
import { networkIds, TRANSFER, normalize } from './indexer.mjs';
const rpc = {
  ethereum: 'https://ethereum-rpc.publicnode.com',
  bnb: 'https://bsc-rpc.publicnode.com',
  base: 'https://base-rpc.publicnode.com',
  arbitrum: 'https://arb1.arbitrum.io/rpc',
  robinhood: 'https://rpc.mainnet.chain.robinhood.com',
  hyperevm: 'https://hyperliquid.drpc.org',
  solana: 'https://api.mainnet-beta.solana.com',
};
const request = (method, params = [], id = 1) => ({ jsonrpc: '2.0', id, method, params });
const hex = (x) => '0x' + x.toString(16);
export function client({ fetcher = fetch, delay = sleep, clock = Date.now, timeout = 22000 } = {}) {
  let next = 0;
  return async function get(url, body) {
    const host = new URL(url).hostname;
    const pace = host === 'api.gopluslabs.io' ? 4600 : /plorer\./.test(host) ? 3550 : 950;
    for (let i = 0; i < 3; i++) {
      if (clock() < next) await delay(next - clock());
      next = clock() + pace;
      try {
        const response = await fetcher(url, {
          method: body ? 'POST' : 'GET',
          body: body ? JSON.stringify(body) : undefined,
          headers: body ? { 'Content-Type': 'application/json' } : {},
          signal: AbortSignal.timeout(timeout),
          redirect: 'error',
        });
        if (!response.ok) {
          const err = Error('HTTP ' + response.status);
          err.wait = Number(response.headers.get('retry-after')) || 0;
          err.status = response.status;
          throw err;
        }
        if (+response.headers.get('content-length') > 16000000) throw Error('Response too large');
        const obj = await response.json();
        if (!obj || obj.error || obj.code === 4029) {
          const err = Error('Provider error ' + (obj?.code || obj?.error?.code || ''));
          if (obj?.code === 4029) err.status = 429;
          throw err;
        }
        return { url, observedAt: new Date(clock()).toISOString(), request: body || null, body: obj };
      } catch (e) {
        if (i === 2 || [400, 401, 403, 404].includes(e.status)) throw e;
        await delay(Math.max(1000 * (e.wait || 0), e.status === 429 ? 65000 : 2000 * 2 ** i));
      }
    }
  };
}
export async function capture(
  t,
  get = client(),
  { inspect = true, includeLogs = true, solTransfers = true } = {},
) {
  const { id, chain: c, contract: a } = t,
    p = { id, chain: c, contract: a, logs: [], code: {} };
  const infoOnly = ['nillion', 'extended-2', 'brevis', 'open-usd'].includes(id);
  if (c === 'hyperevm') {
    const base = 'https://trace.hypurrscan.io/api/v1/';
    if (a === 'native') p.hyper = await get(base + 'indexed/native-rich-list', { limit: 30 });
    else {
      p.hyper = await get(base + 'indexed/token-holders', { token_address: a, limit: 30 });
      p.meta = await get(base + 'token', { address: a });
    }
  } else {
    if (!infoOnly) {
      const path = c === 'solana' ? 'solana/token_security' : 'token_security/' + networkIds[c];
      p.go = await get('https://api.gopluslabs.io/api/v1/' + path + '?contract_addresses=' + a);
      const g = p.go.body.result?.[a];
      if (!g) throw Error('Missing exact contract');
      p.go.body.result = {
        [a]: { holders: g.holders, total_supply: g.total_supply, holder_count: g.holder_count },
      };
    }
    if (['ethereum', 'bnb'].includes(c) && id !== 'arb-ethereum') {
      const base = 'https://api.' + (c === 'bnb' ? 'binplorer.com' : 'ethplorer.io') + '/';
      const url = (method) => base + method + '/' + a + '?apiKey=freekey';
      p.rank = await get(url('getTopTokenHolders') + '&limit=30');
      if (infoOnly) {
        p.info = await get(url('getTokenInfo'));
        const { address, holdersCount, totalSupply, decimals, lastUpdated } = p.info.body;
        p.info.body = { address, holdersCount, totalSupply, decimals, lastUpdated };
      }
      p.history = await get(url('getTokenHistory') + '&type=transfer&limit=100');
      if (p.rank.body.holders.reduce((s, r) => s + r.share, 0) > 100)
        p.rank.body.holders = p.rank.body.holders.slice(0, 10);
    }
  }
  const view = normalize(t, p);
  const addresses = view.rows.map((r) => r.address),
    host = rpc[c];
  if (c === 'hyperevm' && a !== 'native' && includeLogs) {
    p.transfers = [];
    for (const address of addresses.slice(0, 3))
      p.transfers.push(
        await get('https://trace.hypurrscan.io/api/v1/indexed/erc20-transfers', {
          token_address: a,
          address,
          limit: 5,
        }),
      );
  }
  if (c === 'solana') {
    if (inspect) {
      const result = await get(
        host,
        request('getMultipleAccounts', [
          addresses,
          { encoding: 'base64', dataSlice: { offset: 0, length: 0 }, commitment: 'finalized' },
        ]),
      );
      const b = result.body.result;
      if (b.value.length !== addresses.length) throw Error('Partial Solana response');
      b.value.forEach(
        (v, i) =>
          (p.code[addresses[i]] = {
            url: host,
            observedAt: result.observedAt,
            block: b.context.slot,
            owner: v?.owner,
            present: !v || v.owner !== '11111111111111111111111111111111',
          }),
      );
    }
    if (solTransfers) await getSolProofs(p, view, get, host);
    return p;
  }
  if (a === 'native' || (!inspect && !includeLogs)) return p;
  const result = (await get(host, [request('eth_chainId'), request('eth_blockNumber', [], 2)])).body;
  if (Number(result.find((x) => x.id === 1)?.result) !== networkIds[c]) throw Error('Chain ID mismatch');
  const height = Number(result.find((x) => x.id === 2)?.result) - 35;
  if (!Number.isSafeInteger(height) || height < 0) throw Error('Invalid block');
  if (!p.rank && c !== 'hyperevm')
    p.rpcMeta = await get(host, [request('eth_call', [{ to: a, data: '0x313ce567' }, hex(height)])]);
  const size = c === 'hyperevm' ? 3 : 10;
  if (inspect)
    for (let i = 0; i < addresses.length; i += size) {
      const qs = addresses
        .slice(i, i + size)
        .map((addr, j) => request('eth_getCode', [addr, hex(height)], j + 1));
      const b = await get(host, qs);
      for (const q of qs) {
        const code = b.body.find((r) => r.id === q.id)?.result;
        if (!/^0x([a-f0-9]{2})*$/i.test(code)) throw Error('Partial code response');
        p.code[q.params[0]] = {
          present: code !== '0x',
          url: host,
          block: height,
          observedAt: b.observedAt,
        };
      }
    }
  if (includeLogs) {
    const n = { hyperevm: 98, base: 1800, robinhood: 4000, arbitrum: 4000 }[c] || 450;
    const topics = [TRANSFER, null, addresses.map((a) => '0x' + a.slice(2).padStart(64, '0'))];
    const q = { address: a, fromBlock: hex(height - n), toBlock: hex(height), topics };
    const s = await get(host, request('eth_getLogs', [q]));
    if (!Array.isArray(s.body.result)) throw Error('Invalid log response');
    p.logs.push({ ...s, chain: c });
  }
  return p;
}
async function getSolProofs(p, t, get, host) {
  p.sol = [];
  for (const h of t.rows.filter((x) => x.tokenAccounts?.length).slice(0, 3)) {
    const sigs = (
      await get(
        host,
        request('getSignaturesForAddress', [h.tokenAccounts[0], { limit: 3, commitment: 'finalized' }]),
      )
    ).body.result;
    const sig = sigs.find((x) => !x.err)?.signature;
    if (!sig) continue;
    const tx = await get(
      host,
      request('getTransaction', [
        sig,
        { encoding: 'jsonParsed', maxSupportedTransactionVersion: 0, commitment: 'finalized' },
      ]),
    );
    if (tx.body.result && !tx.body.result.meta?.err) p.sol.push(tx);
  }
}
