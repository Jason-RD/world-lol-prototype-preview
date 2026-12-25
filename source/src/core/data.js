// The coins of the snapshot as the store reads them, and the numbers as the store writes them.
const D = globalThis.WD.coins, G = globalThis.WD;
export const READ_AT = D.at;                       // when the prices were read
export const NOW = Date.parse(D.at);
export const SLUGS = D.slugs, SHEETS = D.sheets;
export const coins = D.rows.map((r) => {
  const c = {}; D.col.forEach((k, i) => { c[k] = r[i]; });
  c.paint = D.paints[c.paint]; c.aisle = D.aisles[c.aisle]; c.cats = c.cats.map((i) => D.slugs[i]); c.chains = c.chains.map((i) => D.chains[i]); c.home = D.chains[c.home] || null; c.top = D.dex[c.top] || null;
  c.flags = c.flags.map((i) => D.flags[i]); c.trap = c.trap.map((i) => D.flags[i]); c.on = !!c.on; c.sale = !!c.sale; c.bps = c.fee ? 100 : 25; c.pegged = c.kind === 'stable'; c.follows = c.pegged ? (/EUR|CHF|JPY|BRL|BRZ|ZAR/i.exec(c.sym + ' ' + c.name)?.[0].toUpperCase() || 'USD') : ''; c.meme = c.aisle === 'meme';
  if(c.top10>100){c.badTop=1;c.top10=null}
  // Only re-home a tradable shelf coin. Keep every capacity indexed by its original chain.
  const rooms=G.rooms?.[c.id];
  if(c.on&&c.sale&&c.room>0&&rooms){
    const best=Math.max(...rooms);
    if(best>=c.room*3){
      const k=c.chains[rooms.indexOf(best)];
      if(k){c.home=k;c.room=best}
    }
  }
  // Identity and domains are unrelated to game play. Repair this catalogue
  // tag once so discovery, shelf programs and the full board agree.
  if (c.id === 'ethereum-name-service') c.cats = c.cats.filter(k=>k!=='gaming');
  // the six chains are categories too: every coin that has a contract there belongs to them
  if (!c.stock) c.cats = [...c.cats, ...c.chains];
  c.flow = c.buys != null && c.sells != null && c.buys + c.sells > 0 ? c.buys / (c.buys + c.sells) : null; c.tvm = c.vol != null && c.mcap ? c.vol / c.mcap : null;
  return c;
});
// two contracts under one ticker on one chain: each says so. At the same price they are the old and the new coin of one project, and only the larger one stands on a shelf
const SYM = {}; for (const c of coins) if (c.home && !c.stock) (SYM[c.sym.toUpperCase()] ??= []).push(c);
for (const l of Object.values(SYM)) if (l.length > 1) for (const c of l) { const o = l.filter((x) => x !== c && x.home === c.home).sort((a, b) => (b.mcap || 0) - (a.mcap || 0))[0]; if (!o) continue; c.twin = o.id; if (c.on && o.on && Math.abs(o.px / c.px - 1) < .01 && (o.mcap || 0) > (c.mcap || 0)) { c.on = false; c.why = 'twin'; } }
// ---- Perp Tokens: nine shares of vaults that trade perps. They are bought and sold through the vault, not on a DEX, so they are no coins of the snapshot and stand on no ordinary shelf.
// Name, exposure, net asset value and address as in the brief (section 7, ensemble.io on Dec 23, 7:02 PM MT). lev: how many times, side: 1 up -1 down, of: what moves it, open: may it be bought here
const PT = [
  ['BULL', 'Bull', 'sun', 3, 1, [['bitcoin', 50], ['hyperliquid', 50]], .70, 8.8, 15, '0x2d561B24e754B105bb0DF34A3345AAC1fe805210', 1], ['iBULL', 'Inverse Bull', 'plum', 3, -1, [['bitcoin', 50], ['hyperliquid', 50]], 4.24, -8.8, 15, '0xD2778440c4c1934185a2F8CB7E09A9a7A7CC21f0', 1],
  ['BEAR', 'Bear', 'graphite', 2, -1, [['bitcoin', 34], ['ethereum', 33], ['solana', 33]], 6.8, -6.5, 15, '0xE12f47589a272665203ce727854Cf3FEF8A8ED94', 1], ['iBEAR', 'Inverse Bear', 'sky', 2, 1, [['bitcoin', 34], ['ethereum', 33], ['solana', 33]], .84, 5.6, 15, '0xb0808Ffd220541568f70eFe9774c795cD0c310Aa', 1],
  ['VOL', 'Volatility', 'indigo', 6, -1, [['bitcoin', 100]], 7.95, -23.5, 45, '0xEb22eC1b402dcc4155B9D8d2E1db2f2d229162CC', 1], ['iVOL', 'Inverse Volatility', 'cobalt', 6, 1, [['bitcoin', 100]], .02, 24.3, 45, '0x59A72A4b8D632005112f7D2bc0D035E06bE043D9', 1],
  ['eaccHYPE', 'Kinetiq eaccHYPE', 'mint', 1.55, 1, [['hyperliquid', 100]], null, null, 15, null, 0], ['SPACEANT', 'SpaceAnt', 'lilac', 3, 1, [['xyz:SPCX', 50], ['xyz:ANT', 50]], null, null, 15, '0xEb82430638fBf47d491774562ba96d26168f1F06', 0], ['iSPACEANT', 'Inverse SpaceAnt', 'blush', null, -1, [['xyz:SPCX', 50], ['xyz:ANT', 50]], null, null, 15, null, 0],
];
export const PT_AT = Date.parse('2026-12-25T14:56:54Z');
export const ptoks = PT.map(([sym, name, paint, lev, side, of, px, d1, cash, addr, open]) => ({ id: 'pt-' + sym.toLowerCase(), pt: 1, sym, name: sym, alt: name.toLowerCase(), paint, logo: -2, aisle: 'perp', kind: 'pt', cats: [], chains: ['hyperevm'], home: 'hyperevm', px, d1, d7: null, d30: null, mcap: null, fdv: null, vol: null, dex: null, pool: null, room: 25000, buys: null, sells: null, venues: null, top: null, holders: null, top10: null, flags: [], trap: [], bt: null, st: null, hp: null, age: null, seen: null, rank: null, same: 0, pack: 0, on: false, sale: !!open, why: open ? 0 : 'counsel', fee: 0, bps: 0, line: 0, backed: 0, stock: 0, x2: null, ondex: null, oddv: 0, read: 0, odd: 0, days: 0, flow: null, tvm: null, pegged: false, follows: '', meme: false, lev, side, of, cash, addr, counsel: !open }));
import MF from '../../gen/market-facts.json' with {type:'json'};
const marks=Object.fromEntries(Object.entries(MF).filter(([,x])=>x.value.mark).map(([k,x])=>[k,x.value.mark]));
for(const c of ptoks){
 const a=marks[c.sym];c.d7=MF[c.sym]?.value.d7;c.vaultSize=MF[c.sym]?.value.size;c.sale=!!a;c.counsel=!a;[c.px,c.d1,c.d30,c.since]=a||[null,null,null,null];
 c.exposure=a?c.lev+'× '+(c.side>0?'long ':'short ')+c.of.map(([id])=>({bitcoin:'BTC',hyperliquid:'HYPE',ethereum:'ETH',solana:'SOL'})[id]).join(' + '):'View only';
 c.name=c.exposure+' · '+c.sym;
}
ptoks.sort((a,b)=>Object.keys(marks).concat('SPACEANT','iSPACEANT','eaccHYPE').indexOf(a.sym)-Object.keys(marks).concat('SPACEANT','iSPACEANT','eaccHYPE').indexOf(b.sym));
/** money for perps as a thing in the cart: USDC that lands in the shopper's own Hyperliquid account, beside the coins of the same order */
export const FUND = { ...ptoks[0], id: 'perp-usdc', pt: 0, fund: 1, sym: 'USDC', name: 'Money for perps', paint: 'mint', logo: 0, kind: 'fund', px: 1, d1: null, pegged: true, sale: true, why: 0, lev: 0, of: [], cash: 0, addr: null, counsel: false };
/** the contract of a coin on a chain, once the address file is here */
export const addrOf = (c, k) => G.addr?.[c.id]?.[c.chains.indexOf(k)] || null;
export const byId = Object.fromEntries([...coins, ...ptoks, FUND].map((c) => [c.id, c]));
/** the smallest order of a coin in dollars: $5, and $10 where the vault itself asks for it */
export const leastOf = (c) => (c?.pt || c?.fund ? 10 : 5);
/** what whales hold in the perp market of a coin, in dollars: everybody, and the winners (the best tenth over 30 days). null: HeyZibi knows no such market */
export const whaleOf = (c) => { const w = c && D.whales[c.id]; return w ? { m: w[0], long: w[1], short: w[2], wl: w[3], ws: w[4], nl: w[5], ns: w[6], live: !!w[7], sum: w[1] + w[2], lean: w[1] + w[2] ? w[1] / (w[1] + w[2]) : null, win: w[3] + w[4] ? w[3] / (w[3] + w[4]) : null } : null; };
export const WHALES_AT = Date.parse('2026-12-23T22:00:00Z');
export const CHAIN = { solana: 'Solana', ethereum: 'Ethereum', bnb: 'BNB Chain', hyperevm: 'HyperEVM', base: 'Base', robinhood: 'Robinhood Chain', arbitrum: 'Arbitrum' };
export const CHAINS = ['solana', 'ethereum', 'bnb', 'hyperevm', 'base', 'robinhood'];
/** G.down: the source for protocol numbers and unlocks does not answer. Then nothing is shown, never an old number as if it were new */
const NONE = { protocols: {}, unlocks: {}, whales: {} };
export const facts = () => (G.down || !G.facts ? NONE : G.facts);
/** what lands in the wallet. Bitcoin does not live on any of our chains: it comes in a wrapper */
export const got = (c) => (c.pt?c.name:c.id === 'bitcoin' ? 'WBTC' : c.sym);
/** the name a shopper knows */
export const nm = (c) => c.name.replace(/ \(prev\. .*\)$/, '');
/** a stock coin carries its issuer in its name: "NVIDIA (bStocks Tokenized Stock)". Six NVIDIAs in one list differ only there, so lists name the company first and the issuer beside the ticker */
export const stockOf = (c) => { const m = c.stock && c.name.match(/^(.+?) (?:\((bStocks|Coinbase|Ondo) Tokenized[^)]*\)|Tokenized Stock \((Reality)\)|\u2022 (Robinhood) Token|(xStock)|\((Backpack) Securities\))$/); return m ? { n: m[1], by: m[2] || m[3] || m[4] || m[6] || 'xStocks' } : null; };

const F = {}, nf = (d) => (F[d] ??= new Intl.NumberFormat('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }));
/** $46,764 and $1,499.62 and $0.1224 and $0.62 and $0.00000387: always written in full, up to four figures that count */
export function price(p) {
  if (p == null) return '- -'; if (p >= 10000) return '$' + nf(0).format(p); if (p >= 1) return '$' + nf(2).format(p); if (p <= 0) return '$0';
  const e = Math.floor(Math.log10(p)); let s = p.toFixed(Math.min(20, 3 - e)).replace(/(\.\d*?[1-9])0+$/, '$1'); const dec = s.split('.')[1] || ''; if (dec.length < 2) s = Number(s).toFixed(2); return '$' + s;
}
export const cents = (c) => (c < 0 ? '\u2212' : '') + '$' + nf(2).format(Math.abs(c) / 100);
/** a fee can be a part of a cent: $0.0625. Whole cents keep their two places */
export const exact = (c) => { const x = Math.round(c * 100) / 100; return Number.isInteger(x) ? cents(x) : '$' + (x / 100).toFixed(4).replace(/0$/, ''); };
/** LOL with the places it needs: 25, 12.5, 56.25 */
const rewardFormat = new Intl.NumberFormat('en-US',{maximumFractionDigits:2});export const lolText = (n) => (n == null ? '- -' : rewardFormat.format(n));
export const usd = (x) => (x % 1 ? cents(Math.round(x * 100)) : (x < 0 ? '\u2212' : '') + '$' + nf(0).format(Math.abs(x)));
export function big(x, sign = '$') {
  if (x == null) return '- -';
  for (const [n, u] of [[1e12, 'T'], [1e9, 'B'], [1e6, 'M'], [1e3, 'K']]) if (x >= n) { const v = x / n, dd = v >= 100 ? 0 : v >= 10 ? 1 : 2; return sign + nf(dd).format(v).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '') + u; }
  return sign + nf(0).format(x);
}
export const int = (x) => (x == null ? '- -' : nf(0).format(x));
export function pct(p, dd = 1) {
  if (p == null) return { dir: 'flat', text: '- -' }; const a = Math.abs(p), s = a >= 99.95 ? nf(0).format(a) : nf(dd).format(a); if (+s.replace(/,/g, '') === 0) return { dir: 'flat', text: nf(dd).format(0) + '%' };
  return { dir: p > 0 ? 'up' : 'down', text: (p > 0 ? '+' : '\u2212') + s + '%' };
}
export const share = (x, dd = 0) => (x == null ? '- -' : nf(dd).format(x) + '%');
export const amount = (n) => (n == null ? '- -' : n >= 1000 ? nf(0).format(n) : n >= 1 ? nf(2).format(n) : n === 0 ? '0' : Number(n.toPrecision(4)).toLocaleString('en-US', { maximumFractionDigits: 12 }));
/** how long a coin has traded, from the oldest pool that was read */
export function ageOf(days) { if (days == null) return null; if (days < 2) return { n: 1, u: 'day' }; if (days < 60) return { n: Math.floor(days), u: 'days' }; if (days < 730) return { n: Math.floor(days / 30.4), u: 'months' }; return { n: +(days / 365.25).toFixed(1), u: 'years' }; }
const MT = (o) => { try { return new Intl.DateTimeFormat('en-US', { timeZone: 'America/Denver', ...o }); } catch { return new Intl.DateTimeFormat('en-US', o); } };
export const clock = (ms) => MT({ hour: 'numeric', minute: '2-digit' }).format(ms) + ' MT';
export const day = (ms) => MT({ month: 'short', day: 'numeric' }).format(ms);
export const when = (ms) => day(ms) + ', ' + clock(ms);
