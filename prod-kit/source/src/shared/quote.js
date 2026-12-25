import MF from '../../gen/market-facts.json' with {type:'json'};
// What an order costs and the way it takes. Every page that moves money asks here: checkout, sell, swap, rebalance.
// Network costs, bridge times and bridge costs are the kit's own table (07-prototype/app.js, lines 2173 to 2200). A real store reads them from the routers with every quote.
import { S, CHAIN, CHAINS, byId, feeOf, lolOf, landOf } from '../core/api.js';
import { DEX } from './dex.js';
export const USDC = 'usd-coin', USDT = 'tether', STABLE = [USDC, USDT];
/** gas: dollars for one transaction. keep: the gas ruling D32 leaves behind on every chain where a shopper holds coins */
export const NET = {
  solana: { gas: MF.solana.value, secs: 5, keep: .5, native: 'solana', router: 'Jupiter' }, ethereum: { gas: MF.ethereum.value, secs: 36, keep: 6, native: 'ethereum' }, bnb: { gas: MF.bnb.value, secs: 8, keep: .5, native: 'binancecoin' },
  hyperevm: { gas: MF.hyperevm.value, secs: 3, keep: .5, native: 'hyperliquid' }, base: { gas: MF.base.value, secs: 6, keep: .3, native: 'ethereum' }, robinhood: { gas: MF.robinhood.value, secs: 6, keep: .3, native: 'ethereum' }, arbitrum: { gas: MF.arbitrum.value, secs: 6, keep: .3, native: 'ethereum' },
};
/** Ensemble's vault takes its part inside the price: 0.1% going in, 0.3% coming out. A buy stops when the vault's price is more than 1.5% away */
export const VAULT = { in: .1, out: .3, guard: 1.5, year: 2, trade: .1 };
/** Ensemble confirms these fees for six tokens. eaccHYPE and the pair on private companies have no confirmed ones, and nothing is made up for them */
export const feesKnown = (c) => !!(c.pt && c.addr && c.sale);
/** things that are made at once and at one price: a share of a vault, and dollars for the Hyperliquid account */
export const atOnce = (c) => !!(c?.pt || c?.fund);
const MAIN = ['solana', 'bnb', 'ethereum', 'hyperevm'];
export const laneSecs = (a, b) => (a === 'ethereum' || b === 'ethereum' ? 110 : MAIN.includes(a) && MAIN.includes(b) ? 45 : 30);
export const laneCost = (usd) => Math.round(MF.bridge.value.baseCents + usd * MF.bridge.value.bps/100);              // cents: $0.35 and 0.05% of what crosses
// ---- what an order can be paid with
const SYM = { usdc: USDC, usdt: USDT, sol: 'solana', eth: 'ethereum', bnb: 'binancecoin', hype: 'hyperliquid' };
export const PAYS = ['usdc-solana', 'sol-solana', 'usdc-base', 'eth-base', 'usdc-arbitrum', 'eth-arbitrum', 'usdc-ethereum', 'usdt-ethereum', 'eth-ethereum', 'usdc-hyperevm', 'hype-hyperevm', 'usdt-bnb', 'bnb-bnb'];
/** before a wallet is connected these eight are shown, as in the kit */
export const SHOWN = ['usdc-solana', 'sol-solana', 'usdc-ethereum', 'eth-ethereum', 'usdc-base', 'usdt-bnb', 'usdc-hyperevm', 'usdc-arbitrum'];
export const payOf = (key) => { const [s,chain]=key.startsWith('held:')?key.split(':').slice(1):key.split('-'),id=key.startsWith('held:')?s:SYM[s]; return { key, id, chain, sym: byId[id].sym, c: byId[id], stable: STABLE.includes(id), native: NET[chain].native === id }; };
export const pxOf = (id) => (STABLE.includes(id) ? 1 : byId[id]?.px ?? 0);
const entry = (id, chain) => S.wallet?.money.find((m) => m.id === id && m.chain === chain);
export const held = (id, chain) => { const m = entry(id, chain); return m ? m.n * pxOf(id) : 0; };
export const gasLeft = (chain) => held(NET[chain].native, chain);
/** cents that can be spent. Of a chain's own coin a little always stays, or nothing could be sold there later */
export const free = (key) => { const p = payOf(key), h = held(p.id, p.chain); return Math.max(0, Math.floor((p.native ? h - NET[p.chain].keep : h) * 100 + 1e-6)); };
export const payKeys = () => (S.wallet ? [...PAYS,...S.wallet.money.filter(m=>byId[m.id]?.px>0&&NET[m.chain]&&!byId[m.id].unlisted&&!byId[m.id].pt&&!byId[m.id].stock&&!globalThis.WRank9.blocked(byId[m.id])&&!S.declines?.[m.id]&&!PAYS.some(k=>payOf(k).id===m.id&&payOf(k).chain===m.chain)).map(m=>'held:'+m.id+':'+m.chain)].filter((k,i,a)=>a.indexOf(k)===i&&free(k)>=100) : SHOWN);
export { landOf };
// ---- where a trade goes through
const AT = { solana: ['Raydium', 'Orca', 'Meteora', 'PumpSwap', 'MetaDAO'], ethereum: ['Uniswap', 'Curve', 'SushiSwap', 'ShibaSwap', 'PancakeSwap'], bnb: ['PancakeSwap', 'Uniswap', 'THENA'], base: ['Aerodrome', 'Uniswap', 'PancakeSwap', 'SushiSwap'], hyperevm: ['HyperSwap', 'Project X', 'Nest'], robinhood: ['Uniswap'], arbitrum: ['Uniswap', 'Camelot'] };
const code = (s) => [...s].reduce((a, x) => (a * 31 + x.charCodeAt(0)) >>> 0, 7);
/** the exchanges of one trade and their parts. From $100 on, a second one takes a part when the chain has one. The first is the coin's largest exchange in the snapshot, the split is a sample */
export function venuesOf(c, chain, usd) { const top = DEX[c.top], first = AT[chain].includes(top) ? top : AT[chain][0]; if (usd < 100 || AT[chain].length < 2) return [[first, 100]]; const p = 62 + code(c.id + chain) % 24; return [[first, p], [AT[chain].find((x) => x !== first), 100 - p]]; }
/** how far one trade moves the price, in percent: the order against the pools, times 1.6 */
export const hitOf = (c, usd) => (c.pegged ? 0 : c.pool ? Math.min(90, usd / c.pool * 160) : 0);
export const slipOf = (c) => (c.pt ? VAULT.guard : c.fund ? .1 : S.slip !== 'auto' ? +S.slip : c.pegged ? .1 : c.kind === 'blue' ? .3 : c.meme || c.kind === 'fresh' ? ((c.pool || 0) < 1e6 ? 3 : 1) : .5);

/** legs: [{ k, from: { id, chain }, to: { id, chain }, usd, bps, pay }]. on: the fee comes on top of the dollars (a buy), else it goes off the proceeds */
export function quote(legs, o = {}) {
  const slow = (o.mode === 'turtle' || o.mode === 'fox') && !legs.some((x) => atOnce(byId[x.to.id]) || atOnce(byId[x.from.id])), n = slow ? o.slices : 1, net = {}, pairs = {}, sigs = new Map(), by = {}, land = new Set(), out = [];
  const gas = (chain, k) => { net[chain] = (net[chain] || 0) + k; }, seen = new Set();
  for (const x of legs) {
    const a = byId[x.from.id], b = byId[x.to.id], A = x.from.chain, B = x.to.chain, cross = A !== B, fee = feeOf(x.usd, x.bps), steps = [], sa = STABLE.includes(a.id), sb = STABLE.includes(b.id) || !!b.fund; let secs = 0, hit = 0;
    const last = (k, chain) => { steps.push({ k, p: k === 'redeem' ? a.sym : 'USDC', q: k === 'mint' ? b.sym : 'USDC', chain }); secs += NET[chain].secs; gas(chain, 1); };
    const trade = (p, q, chain, vc) => { steps.push({ k: 'swap', router:chain==='solana'?'Jupiter':'1inch', p: p.sym, q: q.sym, chain, v: venuesOf(vc, chain, x.usd / n) }); secs += NET[chain].secs; };
    if (cross) {
      if (a.pt) last('redeem', A); else if (!sa) { trade(a, byId[USDC], A, a); hit += hitOf(a, x.usd); } const l = laneSecs(A, B), pk = A + '>' + B, pair = (pairs[pk] ??= { from: A, to: B, usd: 0, secs: l, legs: [] }); pair.usd += x.usd; pair.legs.push(x.k); steps.push({ k: 'bridge', provider:[A,B].includes('solana')?'Relay':'LI.FI', from: A, chain: B, secs: l }); secs += l;
      const once = pk + (x.each ? x.k : a.id); if (!seen.has(once)) { seen.add(once); gas(A, 1); } if (b.pt) last('mint', B); else if (b.fund) steps.push({ k: 'credit', p: 'USDC', q: 'USDC', chain: B }); else if (!sb) { trade(byId[USDC], b, B, b); hit += hitOf(b, x.usd / n); gas(B, n); }
    } else if (atOnce(a) || atOnce(b)) {
      if (a.pt) last('redeem', A); else if (!sa) { trade(a, byId[USDC], A, a); hit += hitOf(a, x.usd); gas(A, 1); } if (b.pt) last('mint', B); else if (b.fund) { steps.push({ k: 'credit', p: 'USDC', q: 'USDC', chain: B }); secs += NET[B].secs; gas(B, 1); } else if (!sb) { trade(byId[USDC], b, B, b); hit += hitOf(b, x.usd); gas(B, 1); }
    } else if (a.id !== b.id) { trade(a, b, A, sa ? b : a); hit += sa ? hitOf(b, x.usd / n) : sb ? hitOf(a, x.usd / n) : hitOf(a, x.usd / n) + hitOf(b, x.usd / n); gas(A, n); }
    // what has to be signed. Ruling D70: the true number, never a promise of one. Solana wallets sign all of it at once; on the other chains each transaction asks on its own, unless the wallet can take them together
    const own = NET[A].native === a.id, amt = Math.round(x.usd * 100) + (x.on ? fee : 0);
    if (A !== 'solana' && !own && !o.batch) { const k = 'allow|' + A + a.id, s = sigs.get(k) || { kind: a.id === USDC ? 'permit' : 'allow', chain: A, id: a.id, cents: 0, legs: [] }; if (!s.legs.length && s.kind === 'allow') gas(A, 1); s.cents += amt; s.legs.push(x.k); sigs.set(k, s); }
    const key = A === 'solana' ? A : o.batch ? A : `${A}|${a.id}|${cross ? B : x.k}`, s = sigs.get(key) || { kind: slow ? 'box' : A === 'solana' || o.batch ? 'all' : cross ? 'bridge' : b.pt ? 'mint' : a.pt ? 'redeem' : b.fund ? 'credit' : 'swap', chain: A, to: B, id: a.id, cents: 0, legs: [] }; s.cents += amt; s.legs.push(x.k); sigs.set(key, s);
    if (slow && !seen.has('box' + B)) { seen.add('box' + B); gas(B, 1); }
    const c = sb ? a : b, slip = Math.max(sa ? 0 : slipOf(a), sb ? 0 : slipOf(b)); if ((!sb || x.on) && !b.fund) land.add(B);
    out.push({ ...x, a, b, c, cross, fee, lol: lolOf(fee), steps, secs, hit, slip });
  }
  const cents = (k, m) => Math.max(1, Math.round(NET[k].gas * m * 100)), nets = Object.entries(net).map(([chain, m]) => ({ chain, n: m, cents: cents(chain, m) })), lanes = Object.values(pairs).map((p) => ({ ...p, cents: laneCost(p.usd) }));
  // ruling D32: a little gas stays behind on every chain where the shopper now holds a coin, if there is less than that today
  const keeps = !S.wallet || o.plain ? [] : [...land].filter((k) => k && !out.some((x) => x.to.chain === k && x.b.id === NET[k].native) && gasLeft(k) < NET[k].keep).map((k) => ({ chain: k, cents: Math.ceil((NET[k].keep - gasLeft(k)) * 100) }));
  const sum = (l) => l.reduce((a, x) => a + x.cents, 0), coins = out.reduce((a, x) => a + Math.round(x.usd * 100), 0), fee = out.reduce((a, x) => a + x.fee, 0), meme = out.filter((x) => x.bps === 100), rest = out.filter((x) => x.bps && x.bps !== 100), none = out.filter((x) => !x.bps);
  const netSum = sum(nets), bridge = sum(lanes), keep = sum(keeps), extra = o.mode === 'fox' ? Math.round(coins * (o.cap || 0) / 100) : 0;
  for (const x of out) {                                               // the share of each leg in what the whole order costs, so that every balance and every refund adds up to the cent
    const p = pairs[x.from.chain + '>' + x.to.chain], br = x.cross ? laneCost(p.usd) * x.usd / p.usd : 0; let g = 0;
    for (const m of nets) { const l = out.filter((y) => y.from.chain === m.chain || y.to.chain === m.chain); if (l.includes(x)) g += m.cents / l.length; }
    x.cost = br + g + (keeps.find((k) => k.chain === x.to.chain && out.find((y) => y.to.chain === k.chain) === x)?.cents || 0) + (extra * x.usd * 100 / (coins || 1));
    const vi = feesKnown(x.b) ? VAULT.in : 0, vo = feesKnown(x.a) ? VAULT.out : 0; x.vault = x.usd * (vi + vo);                                          // cents that stay in the vault, inside the price
    const n0 = x.usd / pxOf(x.b.id) * (1 - x.hit / 100) * (1 - vi / 100) * (1 - vo / 100); x.get = x.on ? n0 : Math.max(0, n0 * (1 - (x.fee + x.cost) / (x.usd * 100))); x.least = x.get * (1 - x.slip / 100);
    if (x.pay) (by[x.pay] ??= { key: x.pay, cents: 0, legs: [] }).legs.push(x);
  }
  for (const s of sigs.values()) s.cents = Math.round(s.legs.reduce((a, k) => { const x = out.find((y) => y.k === k); return a + x.usd * 100 + (x.on ? x.fee + x.cost : 0); }, 0));
  for (const b of Object.values(by)) b.cents = Math.round(b.legs.reduce((a, x) => a + x.usd * 100 + (x.on ? x.fee : 0) + (x.on ? x.cost : 0), 0));
  const total = coins + fee + netSum + bridge + keep + extra;
  // Allocate rounding remainders to their source once, across all execution signatures.
  if(legs[0]?.on&&Object.keys(by).length){
    const groups=Object.values(by),diff=+((total-sum(groups)).toFixed(6));groups[0].cents+=diff;
    for(const group of groups){
     const actual=group.legs.reduce((n,x)=>n+x.usd*100+x.fee+x.cost,0);
     group.legs[0].cost+=group.cents-actual;
    }
    for(const s of sigs.values())s.cents=+s.legs.reduce((n,k)=>{const x=out.find(l=>l.k===k);return n+x.usd*100+x.fee+x.cost},0).toFixed(6);
  }
  return { legs: out, nets, netSum, lanes, bridge, keeps, keep, extra, coins, fee, lol: lolOf(fee), memeUsd: meme.reduce((a, x) => a + x.usd, 0), memeFee: meme.reduce((a, x) => a + x.fee, 0), restUsd: rest.reduce((a, x) => a + x.usd, 0), restFee: rest.reduce((a, x) => a + x.fee, 0), noneUsd: none.reduce((a, x) => a + x.usd, 0), vault: out.reduce((a, x) => a + x.vault, 0), total, share: coins ? (netSum + bridge) / coins * 100 : 0, secs: out.length ? Math.max(...out.map((x) => x.secs)) + 4 : 0, sigs: [...sigs.values()], by: Object.values(by), chains: [...new Set(out.map((x) => x.to.chain))], mode: slow ? o.mode : 'now', slices: n };
}
/** which balance pays for which coin. One balance: all of them. Several at once: money that is on the coin's own chain first, then the cheapest way across */
export function sourcesFor(cart, key) {
  if (key !== 'mix') return cart.map(() => key); const keys = payKeys(), left = Object.fromEntries(keys.map((k) => [k, free(k)])), out = [];
  for (const i of cart.map((_, j) => j).sort((a, b) => cart[b].usd - cart[a].usd)) {
    const x = cart[i], c = byId[x.id], D = landOf(c), need = x.usd * 103 + 60, ok = keys.filter((k) => !cart.some(y=>payOf(k).id===y.id)), cost = (k) => { const p = payOf(k), gas = NET[p.chain].gas * 100; return (p.chain === D ? 0 : laneCost(x.usd) + gas) + (p.id === USDT && p.chain !== 'solana' ? gas : 0) + (p.stable ? 0 : p.chain === D ? .5 : gas); };
    const custom=S.payPlan?.[x.id]; if(ok.includes(custom)){out[i]=custom;left[custom]-=need;continue} const l = ok.filter((k) => left[k] >= need).sort((a, b) => cost(a) - cost(b) || left[b] - left[a]), pick = l[0] || [...ok].sort((a, b) => left[b] - left[a])[0] || keys[0] || 'usdc-solana'; left[pick] -= need; out[i] = pick;
  }
  return out;
}
/** another address that a line should land at, when the shopper typed one that fits the chain */
export const evm = (chain) => chain !== 'solana';
export const goodAddr = (a, chain) => (evm(chain) ? /^0x[0-9a-fA-F]{40}$/ : /^[1-9A-HJ-NP-Za-km-z]{32,44}$/).test(String(a || '').trim());
export const destOf = (id, chain) => { const a = S.dest?.[id]; return a && goodAddr(a, chain) ? a.trim() : ''; };
export const slices = () => (S.mode === 'turtle' ? S.turtle.slices : S.mode === 'fox' ? S.fox.slices : 1);
/** the cart as an order */
// Funding is chosen from complete, spendable quotes. A basket token never funds another line.
// Keep the shopper's choice independent from the deterministic automatic plan.
function quoteFrom(routes,mode){
 return quote(routes.map(({item:x,key,usd,k})=>{
  const c=byId[x.id],p=payOf(key),chain=landOf(c),addr=destOf(x.id,chain);
  return {k,from:{id:p.id,chain:p.chain},to:{id:c.id,chain,...(addr?{addr}:{})},usd,bps:c.bps,pay:key,on:1}
 }),{mode,slices:slices(),cap:S.fox.cap,batch:S.batch});
}
const plainRoutes=keys=>S.cart.map((item,i)=>({item,key:keys[i],usd:item.usd,k:item.id}));
const qcost=q=>q.netSum+q.bridge;
const compareQ=(a,b)=>qcost(a)-qcost(b)||a.lanes.length-b.lanes.length||a.sigs.length-b.sigs.length||a.by.length-b.by.length;
const localStable=(key,x)=>{const p=payOf(key);return p.stable&&p.chain===landOf(byId[x.id])};
let memoKey='',memoPlan=null;
function mixed(mode){
 if(!S.wallet||!S.cart.length||Object.keys(S.payPlan||{}).length)return quoteFrom(plainRoutes(sourcesFor(S.cart,'mix')),mode);
 const stamp=JSON.stringify([S.declines,S.wallet.money,S.cart,S.land,S.dest,S.batch,S.gasless,mode,S.slip,S.fox,S.turtle,S.route?.name==='c'?S.route.args:null]);
 if(memoKey===stamp)return memoPlan;
 const keys=payKeys().filter(k=>!inBasket(k));
 let pick=null;
 const consider=q=>{if(canPay('mix',q)&&(!pick||compareQ(q,pick)<0))pick=q};
 const old=quoteFrom(plainRoutes(sourcesFor(S.cart,'mix')),mode);
 // Local balances, including three or more matched chains, can eliminate all crossings.
 if(old.by.length>1)consider(old);
 const items=S.cart;
 const native=items.map(x=>keys.filter(k=>localStable(k,x)).sort((a,b)=>Number(payOf(b).id===USDC)-Number(payOf(a).id===USDC)||free(b)-free(a))[0]);
 if(native.every(Boolean)&&new Set(native).size>1)consider(quoteFrom(plainRoutes(native),mode));
 const sum=items.reduce((n,x)=>n+Math.round(x.usd*100),0);
 const sorted=keys.sort((a,b)=>free(b)-free(a));
 // Two-source fallback. Try whole lines first. If one line must span holdings,
 // allocate integer principal cents and move the boundary to include each source's costs.
 if(!pick&&sorted.length>1&&!sorted.some(k=>free(k)>=sum&&canPay(k,quoteFrom(plainRoutes(items.map(()=>k)),mode)))){
 for(let i=0;i<sorted.length;i++)for(let j=i+1;j<sorted.length;j++){
  const a=sorted[i],b=sorted[j],limit=free(a),other=free(b);
  if(limit+other<sum||sum<2)continue;
  const ordered=items.slice().sort((x,y)=>Number(localStable(a,y))-Number(localStable(a,x))||Number(localStable(b,x))-Number(localStable(b,y))||y.usd-x.usd);
  function cut(n){
   let left=n;const out=[];
   for(const item of ordered){
    const m=Math.round(item.usd*100),first=Math.min(m,left);left-=first;
    if(first)out.push({item,key:a,usd:first/100,k:item.id});
    if(first<m)out.push({item,key:b,usd:(m-first)/100,k:item.id+(first?'~2':'')})
   }
   return quoteFrom(out,mode);
  }
  let n=0;for(const item of ordered.slice(0,-1)){
   n+=Math.round(item.usd*100);if(n<=limit&&sum-n<=other)consider(cut(n))
  }
  if(pick)continue;
  let lo=Math.max(1,sum-other),hi=Math.min(sum-1,limit);
  while(lo<=hi){
   const at=Math.floor((lo+hi)/2),q=cut(at);
   if(q.by.find(x=>x.key===a).cents>limit)hi=at-1;
   else if(q.by.find(x=>x.key===b).cents>other)lo=at+1;
   else{consider(q);break}
  }
 }}
 memoKey=stamp;memoPlan=pick||old;return memoPlan;
}
export function order(key=S.pay,o={}){
 const mode=o.mode||S.mode;
 return key==='mix'?mixed(mode):quoteFrom(plainRoutes(S.cart.map(()=>key)),mode);
}
/** what is in the way of an order, the hard ones first, each with its ways out */
export function troubles(q, key = S.pay) {
  const o = []; if (!S.wallet) return o; if (!payKeys().length) return [{ k: 'empty' }];
  for (const x of q.legs) { const kind = x.to.chain === 'solana' ? 'solana' : 'evm'; if (!S.wallet.accounts[kind] && !x.to.addr) o.push({ k: 'home', kind, x }); }
  for (const b of q.by) { const have = free(b.key), p = payOf(b.key); if (b.cents > have) o.push({ k: 'short', p, need: b.cents, have }); const src = q.nets.find((m) => m.chain === p.chain); if (!p.native && src && gasLeft(p.chain) < src.cents / 100 - 1e-9) o.push({ k: 'gas', p, need: src.cents, soft: S.gasless }); }
  for (const x of q.legs) if (x.a.id === x.b.id) o.push({ k: 'same', x }); return o;
}
// A source that would sell any purchase in this basket must never be proposed.
export const inBasket=k=>k!=='mix'&&S.cart.some(x=>x.id===payOf(k).id);
export const canPay=(key,q=order(key))=>!inBasket(key)&&!q.by.some(b=>inBasket(b.key))&&!troubles(q,key).some(t=>!t.soft&&t.k!=='home');
export const affordable=()=>payKeys().filter(k=>canPay(k)).sort((a,b)=>Number(payOf(b).stable)-Number(payOf(a).stable)||order(a).total-order(b).total||free(b)-free(a));
export function payPick(){
 if(!S.wallet)return 'usdc-solana';
 const keys=payKeys(),single=keys.filter(k=>!inBasket(k)).map(key=>({key,q:order(key),pay:payOf(key)})).filter(x=>canPay(x.key,x.q)).sort((a,b)=>Number(b.pay.stable&&!b.q.bridge)-Number(a.pay.stable&&!a.q.bridge)||qcost(a.q)-qcost(b.q)||Number(b.pay.stable)-Number(a.pay.stable)||Number(b.pay.id===USDC)-Number(a.pay.id===USDC)||a.q.sigs.length-b.q.sigs.length||free(b.key)-free(a.key));
 const best=single[0];
 if(best?.pay.stable&&!best.q.bridge)return best.key;
 if(keys.length>1){
  const q=order('mix');
  if(canPay('mix',q)&&q.by.length>1&&(!best||compareQ(q,best.q)<0))return 'mix';
 }
 if(best)return best.key;
 return keys.filter(k=>!inBasket(k)).sort((a,b)=>free(b)-free(a))[0]||keys[0]||'usdc-solana';
}
// Only reselect on a real change. An underfunded manual pick must stay open for repair.
let previous='',owner='';
export function automatic(){previous='';S.manualPay=false;S.payPlan={};choosePay()}
export function choosePay(){
 const current=JSON.stringify([S.who,S.wallet?.accounts]), stamp=JSON.stringify([current,S.declines,S.wallet?.money,S.cart,S.cart.map(x=>landOf(byId[x.id])),S.batch,S.mode,S.turtle,S.fox]);
 if(stamp===previous&&!S.practiceSource&&S.pay)return;
 previous=stamp;
 if(owner!==current){owner=current;S.manualPay=false;S.payPlan={};S.gasless=false}
 if(!S.cart.length){S.manualPay=false;S.payPlan={};return}
 if(S.practiceSource){
  const key=S.practiceSource;
  delete S.practiceSource;
  if(key==='mix'||payKeys().includes(key)&&!inBasket(key)){S.manualPay=true;S.pay=key;return}
 }
 if(S.manualPay&&S.wallet&&(S.pay==='mix'||payKeys().includes(S.pay))&&canPay(S.pay))return;
 S.payPlan={};S.manualPay=false;S.gasless=false;
 S.pay=payPick();
}
/** a coin that also lives where the money is: landing it there saves the bridge */
export function saver(q) { let best = null; for (const x of q.legs) if (x.cross && x.b.chains.includes(x.from.chain) && CHAINS.includes(x.from.chain)) { const was = S.land, now = (S.land = { ...was, [x.b.id]: x.from.chain }, order()); S.land = was; const save = q.total - now.total; if (save >= 20 && (!best || save > best.save)) best = { x, chain: x.from.chain, save }; } return best; }
export const secsText = (s, t) => (s < 50 ? t('secs.s|About {n} seconds', { n: String(Math.max(5, Math.round(s / 5) * 5)) }) : s < 100 ? t('secs.1|About 1 minute') : s < 5400 ? t('secs.m|About {n} minutes', { n: String(Math.round(s / 60)) }) : t('secs.h|About {n} hours', { n: String(Math.round(s / 3600)) }));
export { CHAIN, CHAINS, code };
