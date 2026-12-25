import {uniqueSymbols} from './breakouts.js';
// The rows. A row is a rule (who may stand here), a sort (who stands first), and a hook (the number that put the coin here). The dated home window is separate from these rows.
import { coins, byId, big, int, share, price, facts, NOW, stockOf } from './data.js';
import { S } from './state.js';
import { t } from './h.js';
import { changeOf } from './chart.js';
const M = 1e6, K = 1e3;
export const shelf = (c) => (c.on || globalThis.WRank9.status(c,'home')==='notice') && !globalThis.WRank9.blocked(c) && !c.stock && c.id !== 'test-3';
export const strong = (c) => shelf(c) && c.pool >= 250 * K && !c.pegged;
const busy = (c) => strong(c) && c.dex >= 100 * K;
const days = (d) => Math.round((Date.parse(d) - NOW) / 864e5);
const ZOO = /dog|doge|shib|inu|cat|pepe|frog|penguin|pengu|bonk|wif|popcat|moo|hippo|mog|bear|bull|goat|turbo|brett|ponke|monkey|squirrel|pnut|lion|fox|floki|owl|moonbird|lobster|fish/i;
/** f: may stand here, s: larger stands first, h: the hook under the price, bar: draw the buy and sell bar */
export const RULES = {
  hot: { t: 'row.hot|Most bought today', y: 'row.hot.y|The most buys on DEXs in 24 hours', span: 'd', f: busy, s: (c) => c.buys, h: (c) => t('hook.buys|{n} buys', { n: big(c.buys, '') }), bar: 1 },
  flow: { t: 'row.flow|Heavy buying now', y: 'row.flow.y|At least 52 of every 100 trades are buys, 500 trades or more', span: 'd', f: (c) => busy(c) && c.buys + c.sells >= 500 && c.flow >= .52, s: (c) => c.flow, h: (c) => t('hook.flow|{n} are buys', { n: share(c.flow * 100) }), bar: 1 },
  sold: { t: 'row.sold|Heavy selling now', y: 'row.sold.y|At least 52 of every 100 trades are sells, 500 trades or more', span: 'd', f: (c) => busy(c) && c.buys + c.sells >= 500 && c.flow <= .48, s: (c) => -c.flow, h: (c) => t('hook.sold|{n} are sells', { n: share(100 - c.flow * 100) }), bar: 1 },
  heat: { t: 'row.heat|Heating up', y: 'row.heat.y|A tenth of the whole coin or more changed hands in 24 hours', span: 'd', f: (c) => strong(c) && !c.oddv && c.tvm >= .1 && c.dex >= 25 * K, s: (c) => c.tvm, h: (c) => t('hook.turn|Turnover {n}', { n: share(c.tvm * 100) }) },
  up: { t: 'row.up|Up most today', y: 'row.up.y|Highest percentage change over the last 24 hours', span: 'd', f: (c) => busy(c) && !c.backed && c.d1 > 0 && (c.seen ?? 0) >= 7, s: (c) => c.d1, h: (c, s) => (s === 'd' ? volHook(c) : dayHook(c)) },
  down: { t: 'row.down|Heavy Sell-Offs (High-Vol Pullbacks)', y: 'row.down.y|Down at least 3% in 24h, with $5M+ traded and at least 1.5× the previous week’s daily volume', span: 'd', f: c=>c.d1<=-3&&c.x1>=1.5&&c.vol>=5e6, s:c=>c.x1,h:c=>c.x1.toFixed(1)+'× volume' },
  blue: { t: 'row.blue|Blue chips', y: 'row.blue.y|The largest coins by market cap, $1 billion and up', span: 'm', f: (c) => strong(c) && c.mcap >= 1e9 && !c.meme, s: (c) => c.mcap, h: (c) => t('hook.cap|{n} market cap', { n: big(c.mcap) }) },
  size: { t: 'row.size|The largest', y: 'row.size.y|By market cap', f: shelf, s: (c) => c.mcap ?? 0, h: (c) => t('hook.cap|{n} market cap', { n: big(c.mcap) }) },
  memes: { t: 'row.memes|The meme board', y: 'row.memes.y|The most traded memes of the day', f: (c) => shelf(c) && c.meme, s: (c) => c.dex ?? 0, h: (c) => (c.flow == null ? big(c.mcap) : t('hook.flow|{n} are buys', { n: share(c.flow * 100) })), bar: 1 },
  sol: { t: 'row.sol|Memes on Solana', y: 'row.sol.y|Cheap to trade: a swap on Solana costs about a cent', f: (c) => shelf(c) && c.cats.includes('solana-memes'), s: (c) => c.dex ?? 0, h: (c) => (c.flow == null ? big(c.mcap) : t('hook.flow|{n} are buys', { n: share(c.flow * 100) })), bar: 1 },
  fresh: { t: 'row.fresh|Fresh launches', y: 'row.fresh.y|First traded in the last 120 days. New coins fail more often', f: (c) => shelf(c) && c.seen != null && c.seen <= 120, s: (c) => -c.seen, h: (c) => ageHook(c.seen) },
  spread: { t: 'row.spread|Spread over many hands', y: 'row.spread.y|The ten largest wallets hold less than 30%', f: (c) => shelf(c) && !c.pegged && c.top10 != null && c.top10 < 30 && c.holders >= 2 * K, s: (c) => -c.top10, h: (c) => t('hook.top10|Top 10 hold {n}', { n: share(c.top10) }) },
  crowd: { t: 'row.crowd|100,000 holders and up', y: 'row.crowd.y|Counted on the chain where we checked the contract', f: (c) => shelf(c) && !c.pegged && c.holders >= 1e5, s: (c) => c.holders, h: (c) => t('hook.holders|{n} holders', { n: big(c.holders, '') }) },
  proven: { t: 'row.proven|Battle-tested', y: 'row.proven.y|Trading for a year or more, and a $250 sale moves the price under 2%', span: 'y', f: (c) => strong(c) && c.age >= 365 && c.x2 === 1 && c.pool >= M, s: (c) => c.pool, h: (c) => ageHook(c.age) },
  exits: { t: 'row.exits|Easy to sell again', y: 'row.exits.y|The most money in the pools behind the coin', f: (c) => shelf(c) && !c.pegged && c.x2 === 1, s: (c) => c.pool, h: (c) => t('hook.pool|{n} in pools', { n: big(c.pool) }) },
  earn: { t: 'row.earn|DeFi that earns fees', y: 'row.earn.y|Fees paid by users in 30 days, from DefiLlama', span: 'm', f: (c) => shelf(c) && !!facts().protocols[c.id], s: (c) => facts().protocols[c.id]?.fees[2] ?? 0, h: (c) => t('hook.fees|{n} fees in 30 days', { n: big(facts().protocols[c.id].fees[2]) }) },
  tvl: { t: 'row.tvl|Largest exposure locked', y: 'row.tvl.y|Total value locked in the protocol, from DefiLlama', span: 'm', f: (c) => shelf(c) && facts().protocols[c.id]?.tvl > 0, s: (c) => facts().protocols[c.id]?.tvl ?? 0, h: (c) => t('hook.tvl|{n} locked', { n: big(facts().protocols[c.id].tvl) }) },
  value: { t: 'row.value|Market cap against money locked', y: 'row.value.y|The lowest share first. A low number is a question, not a bargain', span: 'm', f: (c) => shelf(c) && facts().protocols[c.id]?.tvl > 0 && c.mcap > 0, s: (c) => -c.mcap / facts().protocols[c.id].tvl, h: (c) => t('hook.ratio|{n} of its TVL', { n: (c.mcap / facts().protocols[c.id].tvl).toFixed(2) + 'x' }) },
  unlock: { t: 'row.unlock|Unlocks in the next 30 days', y: 'row.unlock.y|New coins come free on these days, from DefiLlama. More supply can press the price', f: (c) => shelf(c) && !!facts().unlocks[c.id], s: (c) => facts().unlocks[c.id]?.share ?? 0, h: (c) => { const u = facts().unlocks[c.id], n = days(u.on); return t(n <= 1 ? 'hook.unlock.1|{p} supply tomorrow' : 'hook.unlock|{p} supply in {n} days', { p: '+' + share(u.share, 1), n: String(n) }); } },
  ai: { t: 'row.ai|AI and agents', y: 'row.ai.y|The most traded AI coins of the day', f: (c) => shelf(c) && (c.cats.includes('ai') || c.cats.includes('ai-agents')), s: (c) => c.dex ?? 0, h: (c) => t('hook.vol|{n} traded today', { n: big(c.dex) }) },
  vol: { t: 'row.vol|Most traded', y: 'row.vol.y|By dollars traded on DEXs in 24 hours', f: shelf, s: (c) => c.dex ?? 0, h: (c) => t('hook.vol|{n} traded today', { n: big(c.dex) }) },
  high: { t: 'row.high|Best 30 days', y: 'row.high.y|Highest percentage change over the last 30 days', span: 'm', f: (c) => strong(c) && c.d30 > 0, s: (c) => c.d30, h: (c, s) => (s === 'm' ? dayHook(c) : monthHook(c)) },
  low: { t: 'row.low|Worst 30 days', y: 'row.low.y|The largest losses of the last 30 days, by the same rule', span: 'm', f: (c) => strong(c) && c.d30 < 0, s: (c) => -c.d30, h: (c, s) => (s === 'm' ? dayHook(c) : monthHook(c)) },
  back: { t: 'row.back|Bouncing back', y: 'row.back.y|Up today, still down 20% or more in 30 days', span: 'd', f: (c) => strong(c) && c.d1 > 0 && c.d30 <= -20, s: (c) => c.d1, h: (c, s) => (s === 'd' ? monthHook(c) : dayHook(c)) },
  moves: { t: 'row.moves|Moving both ways', y: 'row.moves.y|The largest moves of the last 24 hours, up or down', span: 'd', f: (c) => busy(c) && !c.backed && c.d1 != null && Math.abs(c.d1) >= .5, s: (c) => Math.abs(c.d1), h: (c, s) => (s === 'd' ? volHook(c) : dayHook(c)) },
  year: { t: 'row.year|Best over a year', y: 'row.year.y|Only coins with a full year of prices. A past year says nothing about the next one', span: 'y', f: (c) => shelf(c) && !c.pegged && (c.line & 4) > 0, s: (c) => changeOf(c, 'y') ?? c.mcap / 1e15, h: (c, s) => (s === 'y' ? monthHook(c) : yearHook(c)) },
  zoo: { t: 'row.zoo|The zoo', y: 'row.zoo.y|Dogs, cats, frogs, penguins and other animals', f: (c) => shelf(c) && c.meme && ZOO.test(c.name + ' ' + c.sym), s: (c) => c.mcap ?? 0, h: (c) => (c.holders ? t('hook.holders|{n} holders', { n: big(c.holders, '') }) : big(c.mcap)) },
  cent: { t: 'row.cent|Under a cent', y: 'row.cent.y|One coin costs less than $0.01. That says nothing about its value', f: (c) => strong(c) && c.px < .01, s: (c) => c.dex ?? 0, h: (c) => t('hook.for|{n} for $50', { n: big(50 / c.px, '') }) },
  peg: { t: 'row.peg|Closest to one dollar', y: 'row.peg.y|How far each coin stands from $1 right now', f: (c) => shelf(c) && c.cats.includes('stablecoins') && c.follows === 'USD' && c.px > .97 && c.px < 1.03, s: (c) => -Math.abs(c.px - 1), h: (c) => t('hook.peg|{n} from $1', { n: (Math.abs(c.px - 1) * 100).toFixed(2) + '%' }) },
  depth: { t: 'row.depth|Deepest dollars', y: 'row.depth.y|The most money in the pools: the easiest to move in size', f: (c) => shelf(c) && c.cats.includes('stablecoins'), s: (c) => c.pool, h: (c) => t('hook.pool|{n} in pools', { n: big(c.pool) }) },
  world: { t: 'row.world|Gold, treasuries and funds', y: 'row.world.y|Coins that stand for things outside crypto. Read who holds them', f: (c) => shelf(c) && c.cats.includes('rwa') && (c.kind === 'rwa' || c.aisle === 'yield' || c.aisle === 'rwa'), s: (c) => c.mcap ?? 0, h: (c) => t('hook.cap|{n} market cap', { n: big(c.mcap) }) },
  reach: { t: 'row.reach|Trades in the most places', y: 'row.reach.y|The number of DEX and chain pairs with a pool', f: (c) => shelf(c) && !c.pegged && c.venues >= 5, s: (c) => c.venues, h: (c) => t('hook.venues|{n} places to trade', { n: int(c.venues) }) },
  stocks: { t: 'row.stocks|The largest tokenized stocks', y: 'row.stocks.y|View only. We don’t sell these until our lawyers have answered', span: 'm', f: (c) => c.stock && c.px != null, s: (c) => c.mcap ?? 0, h: (c) => (c.mcap ? t('hook.cap|{n} market cap', { n: big(c.mcap) }) : t('hook.view|View only')) },
  stockm: { t: 'row.stockm|What moved in 30 days', y: 'row.stockm.y|The largest moves, up or down. View only', span: 'm', f: (c) => c.stock && c.px != null && c.d30 != null && (c.line & 2) > 0, s: (c) => Math.abs(c.d30), h: (c) => t('hook.month|{n} in 30 days', { n: (c.d30 > 0 ? '+' : '\u2212') + share(Math.abs(c.d30)) }) },
};
// the second line of a tile never repeats the number in the pill: a row about today says today's move when its tile shows another span
const signed = (n, d) => (n > 0 ? '+' : n < 0 ? '\u2212' : '') + share(Math.abs(n), d), capHook = (c) => t('hook.cap|{n} market cap', { n: big(c.mcap) }), volHook = (c) => t('hook.vol|{n} traded today', { n: big(c.dex) }), dayHook = (c) => (c.d1 == null ? capHook(c) : t('hook.today|{n} today', { n: signed(c.d1, 1) })), monthHook = (c) => (c.d30 == null ? capHook(c) : t('hook.month|{n} in 30 days', { n: signed(c.d30) })), yearHook = (c) => { const p = changeOf(c, 'y'); return p == null ? capHook(c) : t('hook.year|{n} in a year', { n: signed(p) }); };
const ageHook = (x) => { const n = x < 2 ? 1 : x < 60 ? Math.floor(x) : x < 730 ? Math.floor(x / 30.4) : (x / 365.25).toFixed(1); return x < 2 ? t('hook.age.1|1 day old') : x < 60 ? t('hook.age.d|{n} days old', { n }) : x < 730 ? t('hook.age.m|{n} months old', { n }) : t('hook.age.y|{n} years old', { n }); };
import {FORMULA as policy} from './config.js';
const plan=policy.rows;
const tiebreak=(a,b)=>b.vol-a.vol||b.pool-a.pool||a.id.localeCompare(b.id);
export const rankRow=(rule,set)=>{
 const R=RULES[rule],floor=plan.filters[rule]??plan.minVolume,w=plan.weights[rule]||0;
 const metric=c=>R.s(c)+w*Math.log10(1+(c.vol||0));
 return set.filter(c=>R.f(c)&&(c.vol||0)>=floor&&(c.pool||0)>=plan.minPool&&!globalThis.WRank9.blocked(c)).sort((a,b)=>metric(b)-metric(a)||tiebreak(a,b));
};
export const allOf = (rule) => { const R = RULES[rule], from = facts(), y = rule === 'year' && !!globalThis.WD.y; if (R._from !== from || R._y !== y) { R._from = from; R._y = y; R._l = rankRow(rule,coins); } return R._l; };

// ---- filters inside a row: the same eleven everywhere. The page of tokenized stocks has four, one of them its own
export const FILTERS = [
  ['chain', 'f.chain|Chain', [['', 'f.any|Any'], ['solana', 'chain.solana|Solana'], ['ethereum', 'chain.ethereum|Ethereum'], ['bnb', 'chain.bnb|BNB Chain'], ['hyperevm', 'chain.hyperevm|HyperEVM'], ['base', 'chain.base|Base'], ['robinhood', 'chain.robinhood|Robinhood Chain']], (c, v) => c.chains.includes(v)],
  ['vol', 'f.vol|Volume today', [['', 'f.any|Any'], ['0.1', 'f.vol.a|$100K and up'], ['1', 'f.vol.b|$1M and up'], ['10', 'f.vol.c|$10M and up']], (c, v) => (c.stock ? c.vol : c.dex) >= +v * 1e6],
  ['size', 'f.size|Market cap', [['', 'f.any|Any'], ['a', 'f.size.a|$10B and up'], ['b', 'f.size.b|$1B to $10B'], ['c', 'f.size.c|$100M to $1B'], ['d', 'f.size.d|Under $100M']], (c, v) => { const m = c.mcap ?? 0; return v === 'a' ? m >= 1e10 : v === 'b' ? m >= 1e9 && m < 1e10 : v === 'c' ? m >= 1e8 && m < 1e9 : m < 1e8; }],
  ['hold', 'f.hold|Holders', [['', 'f.any|Any'], ['10', 'f.hold.a|10,000 and up'], ['100', 'f.hold.b|100,000 and up'], ['1000', 'f.hold.c|1 million and up']], (c, v) => c.holders >= +v * 1000],
  ['whale', 'f.whale|Top 10 wallets', [['', 'f.any|Any'], ['25', 'f.whale.a|Hold under 25%'], ['50', 'f.whale.b|Hold under 50%']], (c, v) => c.top10 != null && c.top10 < +v],
  ['age', 'f.age|Age', [['', 'f.any|Any'], ['n', 'f.age.a|120 days or less'], ['1', 'f.age.b|1 year and up'], ['3', 'f.age.c|3 years and up']], (c, v) => (v === 'n' ? c.seen != null && c.seen <= 120 : c.age >= +v * 365)],
  ['flow', 'f.flow|Buys or sells', [['', 'f.any|Any'], ['b', 'f.flow.a|More buys'], ['s', 'f.flow.b|More sells']], (c, v) => c.flow != null && (v === 'b' ? c.flow > .5 : c.flow < .5)],
  ['turn', 'f.turn|Turnover', [['', 'f.any|Any'], ['10', 'f.turn.a|10% a day and up'], ['25', 'f.turn.b|25% a day and up']], (c, v) => c.tvm >= +v / 100],
  ['exit', 'f.exit|Selling again', [['', 'f.any|Any'], ['x', 'f.exit.a|$250 moves it under 2%'], ['1', 'f.exit.b|Pools of $1M and up'], ['10', 'f.exit.c|Pools of $10M and up']], (c, v) => (v === 'x' ? c.x2 === 1 : c.pool >= +v * 1e6)],
  ['tax', 'f.tax|Coin tax', [['', 'f.any|Any'], ['0', 'f.tax.a|0% to buy and sell']], (c) => c.bt === 0 && c.st === 0],
  ['day', 'f.day|Today', [['', 'f.any|Any'], ['u', 'f.day.a|Up'], ['d', 'f.day.b|Down']], (c, v) => c.d1 != null && (v === 'u' ? c.d1 > 0 : c.d1 < 0)],
];
const BY = ['by', 'f.by|Issuer', [['', 'f.any|Any'], ...['Ondo', 'xStocks', 'bStocks', 'Coinbase', 'Robinhood', 'Backpack', 'Reality'].map((x) => [x, 'f.by.' + x.toLowerCase() + '|' + x])], (c, v) => stockOf(c)?.by === v];
export const filtersOf = (page) => (page === 'stocks' ? [FILTERS[0], BY, FILTERS[1], FILTERS.at(-1)] : FILTERS);
const TEST = Object.fromEntries([...FILTERS, BY].map((f) => [f[0], f[3]]));
export const sift = (l, f = {}) => { const on = Object.entries(f).filter(([, v]) => v); return on.length ? l.filter((c) => on.every(([k, v]) => !TEST[k] || TEST[k](c, v))) : l; };

// ---- which rows stand on which page. on: what a new visitor sees, more: what can be switched on under Customize. A category opens with three
export const PROGRAM = {
  home: { on: ['popular','ptoks','keep','trios','memes','bubbles','week','whale','blue','hot','packs','perps','winners','up','down'], more: ['heat', 'wall', 'flow', 'earn', 'fresh', 'ai', 'spread', 'crowd', 'proven', 'unlock', 'high', 'low', 'world'] },
  'blue-chips': { on: ['size', 'year', 'reach'], more: ['wall', 'proven', 'exits', 'vol', 'high', 'low'], span: 'y' },
  'layer-1': { on: ['size', 'high', 'reach'], more: ['wall', 'vol', 'proven', 'low', 'unlock'], span: 'm' },
  memes: { on: ['tug', 'hot', 'heat'], more: ['bubbles', 'flow', 'sold', 'fresh', 'spread', 'crowd', 'zoo', 'up', 'down', 'cent'], span: 'd' },
  ai: { on: ['size', 'heat', 'high'], more: ['wall', 'vol', 'crowd', 'up', 'down', 'low'], span: 'w' },
  defi: { on: ['bars', 'tvl', 'vol'], more: ['earn', 'value', 'exits', 'up', 'down', 'unlock', 'proven'], span: 'm' },
  rwa: { on: ['world', 'exits', 'reach'], more: ['wall', 'vol', 'year'], span: 'm' },
  stocks: { on: ['issuers', 'stocks', 'stockm'], more: [], span: 'm' },
  gaming: { on: ['size', 'moves', 'heat'], more: ['wall', 'vol', 'crowd', 'proven', 'up', 'down'], span: 'w' },
  solana: { on: ['hot', 'moves', 'fresh'], more: ['heat', 'sol', 'bubbles', 'size', 'crowd', 'exits'], span: 'd' },
  base: { on: ['size', 'hot', 'heat'], more: ['bubbles', 'up', 'down', 'vol', 'exits'], span: 'w' },
  stablecoins: { on: ['ruler', 'vol', 'reach'], more: ['depth', 'peg'], span: 'w' },
  infrastructure: { on: ['size', 'reach', 'year'], more: ['wall', 'vol', 'proven', 'unlock', 'high', 'low'], span: 'm' },
  ethereum: { on: ['size', 'hot', 'reach'], more: ['bubbles', 'earn', 'tvl', 'proven', 'up', 'down'], span: 'm' },
  bnb: { on: ['size', 'reach', 'vol'], more: ['bubbles', 'hot', 'up', 'down', 'fresh'], span: 'w' },
  hyperevm: { on: ['size', 'vol', 'whale'], more: ['wall', 'exits'], span: 'w' },
  robinhood: { on: ['size', 'reach', 'vol'], more: ['wall', 'exits'], span: 'w' },
  // smaller aisles inside the large ones
  'solana-memes': { on: ['tug', 'sol', 'heat'], more: ['crowd', 'up', 'down'], span: 'd' }, 'layer-2': { on: ['size', 'vol', 'low'], more: ['wall', 'unlock', 'high'], span: 'm' }, dex: { on: ['bars', 'tvl', 'vol'], more: ['value', 'high', 'low'], span: 'm' }, 'perp-dexs': { on: ['bars', 'size', 'vol'], more: ['low'], span: 'm' }, lending: { on: ['bars', 'tvl', 'vol'], more: ['value', 'low'], span: 'm' }, 'ai-agents': { on: ['tug', 'vol', 'size'], more: ['up'], span: 'w' }, depin: { on: ['size', 'vol', 'crowd'], more: ['wall', 'low'], span: 'm' },
};
/** the interest lens of the start page: six kinds of shoppers. cat narrows the rows that follow a rule, rows is what stands first */
export const LENS = {
  memes: ['lens.memes|Memes', 'memes', ['keep', 'bubbles', 'hot', 'memes', 'heat', 'flow', 'fresh', 'up', 'down', 'crowd', 'spread', 'packs']],
  big: ['lens.big|Blue chips', 'blue-chips', ['keep', 'blue', 'wall', 'whale', 'proven', 'crowd', 'high', 'low', 'packs', 'hot', 'perps', 'ptoks']],
  defi: ['lens.defi|DeFi', 'defi', ['keep', 'earn', 'bubbles', 'hot', 'proven', 'unlock', 'high', 'low', 'up', 'down', 'crowd', 'packs']],
  ai: ['lens.ai|AI', 'ai', ['keep', 'ai', 'bubbles', 'hot', 'heat', 'whale', 'high', 'low', 'up', 'down', 'crowd', 'fresh']],
  real: ['lens.real|Gold and funds', 'rwa', ['keep', 'world', 'wall', 'hot', 'crowd', 'proven', 'high', 'low', 'blue', 'packs', 'whale', 'ptoks']],
  trade: ['lens.trade|Perps and whales', '', ['keep', 'perps', 'whale', 'winners', 'ptoks', 'bubbles', 'up', 'down', 'heat', 'flow', 'hot', 'unlock']],
};
/** the sixteen categories, in this order, then the smaller aisles with the one they belong to */
export const CATS = {
  'blue-chips': ['cat.blue-chips|Blue chips', 'cat.blue-chips.y|Coins worth a billion dollars or more, without memes and dollar coins.', 'cobalt'], 'layer-1': ['cat.layer-1|Layer 1', 'cat.layer-1.y|Networks that run on their own: Ethereum, Solana, Hyperliquid and the rest.', 'indigo'],
  memes: ['cat.memes|Memes', 'cat.memes.y|Coins that live on jokes, animals and attention. Fast up, faster down.', 'leaf'], ai: ['cat.ai|AI', 'cat.ai.y|Coins of projects that build or sell AI. Trading tells you more than the story does.', 'plum'],
  defi: ['cat.defi|DeFi', 'cat.defi.y|Protocols that lend, trade and earn without a bank. Many publish what they earn.', 'cobalt'], rwa: ['cat.rwa|Real-world assets', 'cat.rwa.y|Gold, treasuries and funds as coins. Someone outside the chain holds the real thing.', 'sand'],
  stocks: ['cat.stocks|Tokenized stocks', 'cat.stocks.y|Coins that follow a stock or a fund. You can look, we don’t sell them yet.', 'graphite'], gaming: ['cat.gaming|Gaming and NFT', 'cat.gaming.y|Coins of games, worlds and collections.', 'grape'],
  solana: ['chain.solana|Solana', 'cat.solana.y|Fast and cheap: a swap here costs about a cent. The home of most new memes.', 'grape'], base: ['chain.base|Base', 'cat.base.y|The chain that Coinbase started. A swap costs a few cents.', 'cobalt'],
  stablecoins: ['cat.stablecoins|Stablecoins', 'cat.stablecoins.y|Coins that try to stay at one dollar, or one euro, franc or yen.', 'teal'], infrastructure: ['cat.infrastructure|Infrastructure', 'cat.infrastructure.y|The plumbing: bridges, data feeds, layer 2 networks and networks of real devices.', 'graphite'],
  ethereum: ['chain.ethereum|Ethereum', 'cat.ethereum.y|The deepest pools and the oldest coins. A swap costs a few dollars, so buy in larger pieces.', 'indigo'], bnb: ['chain.bnb|BNB Chain', 'cat.bnb.y|Low fees and a crowd of its own. A swap costs about 12 cents.', 'sun'],
  hyperevm: ['chain.hyperevm|HyperEVM', 'cat.hyperevm.y|The chain beside Hyperliquid, where the whales trade perps. Few coins, big wallets.', 'mint'], robinhood: ['chain.robinhood|Robinhood Chain', 'cat.robinhood.y|A young chain with few coins of its own. Look at the money in the pools first.', 'lime'],
};
export const SUBS = {
  'solana-memes': ['cat.solana-memes|Solana memes', 'cat.solana-memes.y|The meme market on Solana, where a swap costs about a cent.', 'grape', 'memes'], 'layer-2': ['cat.layer-2|Layer 2', 'cat.layer-2.y|Networks built on top of another one to make it cheaper and faster.', 'sky', 'infrastructure'], dex: ['cat.dex|DEXs', 'cat.dex.y|The exchanges that run on chain. This store buys through many of them.', 'blush', 'defi'],
  'perp-dexs': ['cat.perp-dexs|Perp exchanges', 'cat.perp-dexs.y|Exchanges for futures that never expire. Here you buy the coin of the exchange. To trade a perp, open Perps.', 'mint', 'defi'], lending: ['cat.lending|Lending', 'cat.lending.y|Places to lend and borrow coins. Watch the money locked and the fees it earns.', 'lilac', 'defi'],
  'ai-agents': ['cat.ai-agents|AI agents', 'cat.ai-agents.y|Coins tied to programs that act on their own.', 'teal', 'ai'], depin: ['cat.depin|DePIN', 'cat.depin.y|Networks of real devices: storage, wireless, computing power.', 'lime', 'infrastructure'],
};
export const catOf = (k) => CATS[k] || SUBS[k];
export const CHAIN_CATS = ['solana', 'base', 'ethereum', 'bnb', 'hyperevm', 'robinhood'];
/** the category whose page fits a coin best */
export const mainCat = (c) => ['stocks', 'stablecoins', 'solana-memes', 'memes', 'ai-agents', 'perp-dexs', 'lending', 'dex', 'depin', 'gaming', 'ai', 'layer-2', 'layer-1', 'rwa', 'defi', 'infrastructure', 'blue-chips'].find((k) => c.cats.includes(k)) || null;
/** the lens narrows the start page to one category */
export const lensCat = () => LENS[S.lens]?.[1] || '';
/** one row of a page: its coins before and after the filters inside it */
const pools=new WeakMap();
function grouped(input,cat){
 // allOf replaces its sorted list when the feed changes. Scope before disambiguation.
 let map=pools.get(input);
 if(!map){map=new Map();pools.set(input,map)}
 if(!map.has(cat)){
  const raw=cat?input.filter(c=>c.cats.includes(cat)):input;
  map.set(cat,{raw,all:uniqueSymbols(raw)});
 }
 return map.get(cat);
}
export function rowOf(page, id, cfg = {}, own) {
  const rule = own ? own.rule : id, R = RULES[rule], cat = own ? own.cat : page === 'home' ? lensCat() : page === 'all' ? '' : page; const {raw:l,all}=R.lead?grouped(R.lead(cat||'home'),''):grouped(allOf(rule),cat);
  const f = { ...(own?.f || {}), ...(cfg.f || {}) }; const safe=xs=>xs.filter(c=>(page!=="home"||c.line)&&!S.declines?.[c.id]&&!globalThis.WRank9.blocked(c));
 return { rule, R, cat, all:safe(all), list:safe(Object.values(f).some(Boolean)?uniqueSymbols(sift(l, f)):all), f, span: cfg.span || own?.span || (id==='memes'?'d':null) || (page !== 'home' && PROGRAM[page]?.span) || R.span || 'w' };
}
export const PACKS = [
  { id: 'five', t: 'pack.five|The five largest', y: 'pack.five.y|By market cap, dollar coins left out', paint: 'indigo', l: () => allOf('blue').slice(0, 5) },
  { id: 'meme', t: 'pack.meme|Meme six', y: 'pack.meme.y|The six most traded memes today', paint: 'leaf', l: () => allOf('memes').slice(0, 6) },
  { id: 'defi', t: 'pack.defi|Fee earners', y: 'pack.defi.y|The five protocols that took the most fees in 30 days', paint: 'cobalt', l: () => allOf('earn').slice(0, 5) },
  { id: 'tour', t: 'pack.tour|One from each chain', y: 'pack.tour.y|The largest coin that lands on each of our chains', paint: 'plum', l: () => ['solana', 'ethereum', 'bnb', 'hyperevm', 'base', 'robinhood'].map((k) => allOf('size').find((c) => c.home === k && !c.pegged)).filter(Boolean) },
  { id: 'ai', t: 'pack.ai|AI five', y: 'pack.ai.y|The five largest AI coins on the shelf', paint: 'grape', l: () => allOf('size').filter((c) => c.cats.includes('ai')).slice(0, 5) },
];
export { byId, price, changeOf };
