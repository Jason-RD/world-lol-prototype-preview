// What is said about a coin before anyone buys it. Three states only: sell-tested with a time, not checked yet, or a risk in plain words. A blank is never turned into a promise.
import { S } from './state.js';
import { big, share, price, byId } from './data.js';
import { t } from './h.js';
const code = (id) => [...id].reduce((a, x) => (a * 31 + x.charCodeAt(0)) >>> 0, 7);
/** ok: a test sell went through n hours ago. none: nobody has tried yet, so it can't be added. bad: the test sell failed. The snapshot holds no test sells: these times are demo data and say so on the page */
export function checkOf(c) { if (globalThis.WRank9.blocked(c) || S.declines?.[c.id]) return { state: 'bad' }; const x = S.checks?.[c.id]; if (x) return { state: 'ok', h: 0 };  return { state: 'none', busy: S.checking === c.id }; }
export const checkText = (k) => (k.state === 'ok' ? (k.h ? t('check.ok|Demo check · {n}h ago', { n: String(k.h) }) : t('check.now|Demo check passed')) : k.state === 'bad' ? t('check.bad|The test sell failed') : t('check.none|Not checked yet'));
/** the first shelf rule that a coin fails, in one sentence. Search, lists and the coin page say the same */
const WHY = { chain: 'why.chain|Not on our six chains', stock: 'why.stock|Stocks are view only', contract: 'why.contract|Its contract is not checked yet', pools: 'why.pools|Its pools are not checked yet', thin: 'why.thin|Too little money in its pools', volume: 'why.volume|Its trading looks odd against its size', size: 'why.size|Its pools are small for its size', sells: 'why.sells|Too few sells seen', trap: 'why.trap|Its contract has a rule that can hurt you', peg: 'why.peg|It has lost its dollar', price: 'why.price|No fresh price', counsel: 'why.counsel|View only until our lawyers have answered', old: 'why.old|Not checked on its own chain yet', twin: 'why.twin|The smaller of two contracts with this ticker' };
export const unread=c=>String(c.why||'').split(',').includes('contract');
export const riskLine=c=>unread(c)?'Contract not checked yet':c.flags?risks(c).find(x=>x.lvl!=='info')?.s||'':'';
export const whyOff = (c) => (String(c.why||'').split(',').includes('trap')||unread(c))&&riskLine(c)||t(WHY[String(c.why || '').split(',')[0]] || 'why.other|It fails one of our shelf rules');
/** can its maker do this to the coin? true, false, or null when nobody could read it. A blank is never a no */
const POWER = { mint: ['mintable', 1], freeze: ['freezable blacklist', 2], pause: ['canPauseTransfers', 4] };
export const power = (c, k) => (POWER[k][0].split(' ').some((x) => c.flags.includes(x)) ? true : c.read & POWER[k][1] ? false : null);
/** the worst first. An issuer that stands behind its coin may freeze it: that is part of what it is, and is said on the page, not on the tile */
export function risks(c) {
  const o = [], add = (lvl, s, v, b) => o.push({ lvl, s: t(s, v), b: t(b, v) }), f = (x) => c.flags.includes(x);
  if (globalThis.WRank9.blocked(c) || S.declines?.[c.id]) add('bad', 'risk.hp|You could buy this coin, but not sell it', null, 'risk.hp.b|Our test sell failed. We don’t sell it.');
  if (c.follows === 'USD' && c.px != null && c.px < .97) add('bad', 'risk.peg|This dollar coin trades at {n}', { n: price(c.px) }, 'risk.peg.b|It has lost its dollar. Buying it is a bet that it comes back.');
  if (!c.backed && Math.max(c.st || 0, c.bt || 0) > 0) add('warn', 'risk.tax|The contract takes {b} when you buy and {s} when you sell', { b: share(c.bt || 0, 1), s: share(c.st || 0, 1) }, 'risk.tax.b|That is on top of our fee and goes to whoever wrote the contract.');
  if (f('canPauseTransfers')) add(c.backed ? 'info' : 'warn', 'risk.pause|Someone can stop all transfers', null, 'risk.pause.b|While transfers are stopped you can’t sell.');
  if (f('freezable') || f('blacklist')) add(c.backed ? 'info' : 'warn', 'risk.freeze|Someone can block single wallets', null, 'risk.freeze.b|A blocked wallet can’t move or sell the coin.');
  if (c.oddv && c.tvm) add('warn', 'risk.vol|Traded {n} times its own size today', { n: (c.tvm).toFixed(1) }, 'risk.vol.b|So much trading against such a small coin is often the same wallets trading with themselves.');
  if (c.seen != null && c.seen <= 30) add('warn', c.seen < 2 ? 'risk.new.1|First traded yesterday' : 'risk.new|First traded {n} days ago', { n: String(Math.floor(c.seen)) }, 'risk.new.b|Most coins this young lose nearly all their value. Only spend what you can lose.');
  if (c.pool != null && c.pool < 1e5) add('warn', 'risk.thin|Only {n} in its pools', { n: big(c.pool) }, 'risk.thin.b|Large sales move the price against you.');
  if (c.twin) { const o = byId[c.twin]; add((o.mcap || 0) > (c.mcap || 0) ? 'warn' : 'info', 'risk.twin|Another coin here trades as {s} too: {n}', { s: c.sym, n: o.name, p: price(o.px), m: big(o.mcap) }, 'risk.twin.b|It is a different contract, at {p}, with a market cap of {m}. Check the address letter by letter before you buy.'); }
  if (c.id === 'bitcoin') add('info', 'risk.wrap|You get WBTC, a wrapped Bitcoin', null, 'risk.wrap.b|Bitcoin has its own network. WBTC follows its price on Ethereum, and a company keeps the real bitcoin behind it.');
  if (f('mintable') && !c.backed && !c.native && c.id !== 'bitcoin') add('info', 'risk.mint|Someone can make more of this coin', null, 'risk.mint.b|More coins can press the price.');
  if (f('proxy') && !c.backed) add('info', 'risk.proxy|Its contract can be changed later', null, 'risk.proxy.b|The code sits behind a switch. Whoever holds it can put in new rules.');
  return o.sort((a, b) => ['bad', 'warn', 'info'].indexOf(a.lvl) - ['bad', 'warn', 'info'].indexOf(b.lvl));
}
