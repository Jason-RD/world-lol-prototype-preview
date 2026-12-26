// Fees and LOL. A fee is counted exactly, also in parts of a cent, and in Era 1 each cent of fee earns one LOL: $25 at 0.25% is $0.0625 and 6.25 LOL.
import { CHAIN, CHAINS, leastOf } from './data.js';
import { S } from './state.js';
export const AMOUNTS = [10, 25, 50, 100, 250];
export const ERA = { n: 1, per: 100 };                                    // LOL for each $1 of fee
export const feeOf = (usd, bps) => Math.round(Math.round(usd * 100) * bps / 100) / 100;        // cents, to a hundredth of a cent
export const lolOf = (feeCents) => Math.round(feeCents * ERA.per) / 100;
export const lolFor = (c, usd) => lolOf(feeOf(usd, c.bps));
export const rate = (c) => (c.bps === 100 ? '1%' : c.bps === 0 ? '0%' : '0.25%');
/** the chain a coin lands on: the shopper's choice, else the one with the deepest pools */
export const landOf = (c) => { const k = S.land?.[c.id]; return k && c.chains.includes(k) && CHAINS.includes(k) ? k : c.home; };
/** the largest order on one chain: 1% of the coin's pools there. null: nobody has read that chain */
export const roomOn = (c, k) => (k === c.home ? c.room : globalThis.WD.rooms?.[c.id]?.[c.chains.indexOf(k)] ?? null);
// The chain on the badge is the receiving chain that Add will use.
export function listingOn(c){
 // The snapshot has no executable alternate-chain quotes with fresh sell proof.
 // Never reinterpret a category filter as a destination change.
 return landOf(c);
}
export const shelfLand=listingOn;
export const landPool=(c,k=landOf(c))=>{const room=roomOn(c,k);return room==null?null:100*room};
export function routeNote(c){
 if(c.id==='bitcoin')return 'You get WBTC';
 const native={solana:'solana',ethereum:'ethereum',binancecoin:'bnb',hyperliquid:'hyperevm',starknet:'starknet',whitebit:'whitechain'}[c.id],to=listingOn(c);
 return native&&to&&native!==to?'Lands on '+CHAIN[to]:'';
}
export const maxOf = (c) => Math.max(0, Math.min(c.pt?globalThis.WLVol?.limit(c)??Math.floor((c.vaultSize||0)/100)*10:Infinity,Math.floor(roomOn(c, landOf(c)) ?? c.room ?? 0)));
export const fit = (c, usd) => Math.max(leastOf(c), Math.min(usd, maxOf(c)));
/** the next amount up or down for a stepper: null when there is none */
export function step(c, usd, up) { const m = maxOf(c); if (up) { const n = AMOUNTS.find((a) => a > usd) ?? Math.min(m, usd + 250); return n > m ? (usd < m ? m : null) : n; } return [...AMOUNTS].reverse().find((a) => a < usd && a >= leastOf(c)) ?? null; }
export function sums(lines, byId) {
  let coins = 0, fee = 0, lol = 0; const chains = new Set();
  for (const x of lines) { const c = byId[x.id], f = feeOf(x.usd, c.bps); coins += Math.round(x.usd * 100); fee += f; lol += lolOf(f); chains.add(landOf(c)); }
  fee = Math.round(fee * 100) / 100; lol = Math.round(lol * 100) / 100;
  return { n: lines.length, coins, fee, lol, total: Math.round(coins + fee), chains: [...chains], names: [...chains].map((k) => CHAIN[k]) };
}
/** one total shared over the lines: whole dollars, nothing under a coin's smallest order, nothing over a coin's largest order */
export function split(total, lines, even) {
  const n = lines.length, low = lines.map((x) => x.min ?? 5), max = lines.map((x, i) => Math.max(low[i], Math.floor(x.max))), wt = lines.map((x) => (even ? 1 : Math.max(1, x.usd))), fx = new Array(n).fill(null);
  const sh = () => { const left = total - fx.reduce((a, x) => a + (x ?? 0), 0), s = wt.reduce((a, x, i) => a + (fx[i] == null ? x : 0), 0); return wt.map((x, i) => fx[i] ?? left * x / s); };
  for (let k = 0; k < 2 * n; k++) { const s = sh(); let hit = false; s.forEach((x, i) => { if (fx[i] == null && x > max[i]) { fx[i] = max[i]; hit = true; } }); if (hit) continue; const i = s.findIndex((x, j) => fx[j] == null && x < low[j]); if (i < 0) break; fx[i] = low[i]; }
  const s = sh().map((x, i) => Math.min(max[i], Math.max(low[i], x))), usd = s.map(Math.floor); let rest = Math.min(total, max.reduce((a, x) => a + x, 0)) - usd.reduce((a, x) => a + x, 0);
  for (const i of [...s.keys()].sort((a, b) => (s[b] - usd[b]) - (s[a] - usd[a]) || a - b)) if (rest > 0 && usd[i] < max[i]) { usd[i]++; rest--; }
  return { usd, left: Math.max(0, total - usd.reduce((a, x) => a + x, 0)) };
}
