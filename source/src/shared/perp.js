// What every page about perps needs: the markets, how their numbers are written, the card of a market and the card of a Perp Token.
import { S, byId, ptoks, price, big, pct, share, int, leanChip, sides, spark, fill, dirOf, t, w, at, ico, go, esc, each, cls, href, pic, pill, SPAN, lines, actIsle, nm, changeOf, series, minus, stockOf, freshState } from '../core/api.js';
export const PW = globalThis.WD;
export const markets = () => PW.perps?.list || [];
/** a market by its name on the exchange, or by the short one people type: /perps/NVDA is xyz:NVDA, /perps/PEPE is kPEPE */
export const market = (m) => { const q = String(m || '').toLowerCase(); return markets().find((x) => x.m.toLowerCase() === q) || markets().find((x) => x.m.replace(/^(xyz:|k(?=[A-Z]))/, '').toLowerCase() === q); };
export const SECS = { all: 'sec.all|All', l1: 'sec.l1|Layer 1', meme: 'sec.meme|Memes', defi: 'sec.defi|DeFi', ai: 'sec.ai|AI', l2: 'sec.l2|Layer 2', gaming: 'sec.gaming|Gaming', rwa: 'sec.rwa|Real assets', other: 'sec.other|Others', stock: 'sec.stock|Stocks and gold' };
export const secOf = (x) => PW.perps.secs[x.s];
export const coinOf = (x) => byId[x.c];
/** the ticker without the prefix of the exchange that lists it: xyz:NVDA is NVDA */
export const tick = (x) => x.m.replace(/^xyz:/, '');
/** the full name: the company of a stock, the coin of a coin */
export const nameOf = (x) => { const c = coinOf(x); return c ? stockOf(c)?.n || nm(c) : tick(x); };
/** a market can be traded in this demo when its recorded prices are here. Markets on shares and gold are to look at only */
export const open = (x) => x.px != null && secOf(x) !== 'stock';
export const priceOf = (x) => x.px ?? coinOf(x)?.px ?? null;
/** funding is kept as a part of the position for a year. Traders read it by the hour */
export const hourly = (x) => x.f / 87.6;
export const fundText = (x) => (x.f == null ? '- -' : (x.f > 0 ? '+' : x.f < 0 ? minus : '') + Math.abs(hourly(x)).toFixed(4) + '%');
/** the highest leverage: from Hyperliquid's own table, else the smallest one it gives, until the number is read */
export const levOf = (x) => x.lev || 3;
export const leanAll = (x) => x.w[0] / (x.w[0] + x.w[1] || 1), leanWin = (x) => (x.w[4] + x.w[5] ? x.w[4] / (x.w[4] + x.w[5]) : null), sumOf = (x) => x.w[0] + x.w[1];
const A64 = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_';
/** the last 24 hours of a market as points, as recorded */
export const dayLine = (x) => { if (!x.l) return null; const [lo, hi, q] = x.l; return [...q].map((c, i) => [i / (q.length - 1), lo + A64.indexOf(c) / 63 * (hi - lo)]); };
export const mline = (x, o = {}) => { const p = dayLine(x); return p ? fill(p, { dir: dirOf(x.d1), top: 30, bot: 52, end: 95, max: 44, ...o }) : spark(coinOf(x), 'd', { small: 1, top: 30, bot: 52, end: 95, max: 30 }); };
/** stocks and private companies are view only, and no price record came with them: the field says so and is not left empty */
const bare = () => `<span class="w-new w-new--none"><b>${esc(t('mk.bare|No price line'))}</b><span>${esc(t('mk.bare.y|stocks are view only'))}</span></span>`;
/** one market on a shelf. Two ways in: long or short, each opens the ticket with that side chosen */
export function mcard(x) {
  const c = coinOf(x), ok = open(x), st = secOf(x) === 'stock', to = (s) => href('perps/' + encodeURIComponent(x.m) + (s ? '?side=' + s : ''));
  return `<article class="w-mk w-paint--${c.paint}" data-k="mk-${esc(x.m)}" data-market="${esc(x.m)}">${st ? bare() : mline(x)}<a class="w-mk__go" href="${to()}" ${at('aria-label', 'mk.open|Open {m}', { m: tick(x) })}></a><div class="w-mk__top">${pic(c, 40)}<span><b>${esc(tick(x))}</b><small>${esc(nameOf(x))}</small></span><em>${esc(levOf(x) + 'x')}</em></div>
<div class="w-mk__in"><p class="w-mk__px"><b>${esc(price(priceOf(x)))}</b>${x.px == null ? w('small', '', st ? 'mk.token|Token price' : 'mk.spot|Spot price') : pill(x.d1, t(SPAN.d))}</p><dl class="w-mk__f"><div><dt>${esc(t('px.whales|Whales'))}</dt><dd>${leanChip(leanAll(x))}</dd></div><div><dt>${esc(t('px.fund1|Funding, 1h'))}</dt><dd>${esc(fundText(x))}</dd></div></dl>${ok ? `<div class="w-mk__do"><a class="is-short" href="${to('short')}">${ico('down')}${w('span', '', 'px.short|Short')}</a><a class="is-long" href="${to('long')}">${ico('up')}${w('span', '', 'px.long|Long')}</a></div>` : `<div class="w-mk__do"><a class="is-look" href="${to()}">${w('span', '', st ? 'act.view|View only' : 'mk.look|See its whales')}</a></div>`}</div></article>`;
}
// ---- Perp Tokens
export const ptName = (id) => (byId[id] ? byId[id].sym : { 'xyz:SPCX': 'SpaceX', 'xyz:ANT': 'Anthropic' }[id] || id);
export const listOf = (l) => (l.length < 2 ? l.join('') : t('list.and|{a} and {b}', { a: l.slice(0, -1).join(', '), b: l.at(-1) }));
/** what the token does, in one short line: 3x long BTC and HYPE */
export const ptSay = (p) => (p.id === 'pt-eacchype' ? t('pt.say.eacc|HYPE long, with half in KNTQ') : t(p.side > 0 ? 'pt.say.up|{n}x long {c}' : p.lev ? 'pt.say.down|{n}x short {c}' : 'pt.say.down0|Short {c}', { n: String(p.lev), c: listOf(p.of.map(([id]) => ptName(id))) }));
/** what $100 in the token holds: [what, dollars, side]. Ensemble's own pages, read in the brief. null: the size is not confirmed */
export const ptHold = (p) => (p.id === 'pt-eacchype' ? [['KNTQ', 50, 0], ['HYPE', 105, 1]] : p.of.map(([id, n]) => [ptName(id), p.lev ? Math.round(p.lev * n * 10) / 10 : null, p.side]));
/** what Ensemble takes and how much its vault takes, confirmed for six of the nine. The others say "not confirmed" */
export const ptFees = (p) => (p.addr && p.sale ? { max: '$25,000', red: '$50,000', cap: '$500,000' } : null);
/** what it takes to lose everything, in the words of the brief. For a token that bets against a coin it is a rise */
export const ptRisk = (p) => (!p.lev ? t('pt.risk.0|It can lose everything.') : t(p.side > 0 ? 'pt.risk|A drop of about {n}% could wipe it out.' : 'pt.risk.up|A rise of about {n}% could wipe it out.', { n: String(Math.round(100 / p.lev)) }));
export const PT_GROUPS = [['pt.g.bull|Bullish', 'pt.g.bull.y|Rise when crypto rises', ['iVOL', 'BULL', 'iBEAR'], 'up'], ['pt.g.bear|Bearish', 'pt.g.bear.y|Rise when crypto falls', ['VOL', 'iBULL', 'BEAR'], 'down'], ['pt.g.hype|Hyperliquid ecosystem', 'pt.g.hype.y|HYPE with a little leverage', ['eaccHYPE'], 'bolt'], ['pt.g.priv|Private-company perps', 'pt.g.priv.y|View only until our lawyers have answered', ['SPACEANT', 'iSPACEANT'], 'lock']];
export const ptOf = (sym) => ptoks.find((p) => p.sym.toLowerCase() === String(sym || '').toLowerCase());
export function ptCard(p, small) {
  lines('ptok'); const y = changeOf(p, 'y'), l = series(p, 'y');
  return `<article class="w-pk w-paint--${p.paint}${small ? ' w-pk--s' : ''}" data-k="pk-${p.id}" data-coin="${p.id}">${l ? fill(l, { dir: dirOf(y), top: 25, bot: 43, end: 95, max: 60, gap: 1 }) : PW.ptok ? freshState(p) : '<span class="w-wait"></span>'}<a class="w-mk__go" href="${href('perps/tokens/' + p.sym)}" ${at('aria-label', 'tile.more.say|Learn more about {name}', { name: p.name })}></a><div class="w-mk__top">${pic(p, 48)}<span><b>${esc(p.sym)}</b><small>${esc(ptSay(p))}</small></span></div><div class="w-pk__in"><p class="w-mk__px"><b>${esc(price(p.px))}</b>${pill(p.d1, t(SPAN.d))}</p><p class="w-pk__y">${y == null ? '' : `${esc(t('pt.since|{p} since Oct 1', { p: pct(y).text }))}`}</p><p class="w-pk__c">${esc(ptFees(p) ? t('pt.card|{c}% in cash. Fees 0.1% in, 0.3% out, 2% a year', { c: String(p.cash) }) : t('pt.card.0|{c}% in cash. Fees not confirmed', { c: String(p.cash) }))}</p><p class="w-pk__r">${ico('warn')}<span>${esc(ptRisk(p))}</span></p><div class="w-pk__b">${actIsle(p.id)}${p.sale ? `<button type="button" class="w-pk__now" ${go('pt.buy', p.id)}>${w('span', '', 'pt.now|Buy now')}</button>` : ''}</div><a class="w-tile__more" href="${href('perps/tokens/' + p.sym)}">${w('span', '', 'tile.more|Learn more')}${ico('right')}</a></div></article>`;
}
// ---- kinds of traders. The names are HeyZibi's, the sentence says it plainly
export const KINDS = {
  day_trader: ['kind.w.day|Day traders', 'kind.w.day.y|Open and close within the day'], swing: ['kind.w.swing|Swing traders', 'kind.w.swing.y|Hold for days or weeks'], holder: ['kind.w.holder|Position holders', 'kind.w.holder.y|Hold a book most days, trade on few of them'], hl_punter: ['kind.w.punt|High-leverage punters', 'kind.w.punt.y|Big leverage on crypto'],
  allocator: ['kind.w.alloc|Allocators', 'kind.w.alloc.y|Spread over many markets'], hip3_macro: ['kind.w.macro|Macro traders', 'kind.w.macro.y|Stocks, gold and indexes on Hyperliquid'], mm_hft: ['kind.w.mm|Market makers and bots', 'kind.w.mm.y|Quote both sides. Much of this is business, not a bet'], delta_neutral: ['kind.w.delta|Delta-neutral', 'kind.w.delta.y|Long in one place, short in another'], dormant: ['kind.w.dorm|Dormant capital', 'kind.w.dorm.y|A large balance that hardly trades'],
};
export const typeOf = (k) => PW.whales?.types.find((x) => x.k === k);
/** the chips of the nine kinds. Too few wallets are said, not hidden */
export const kindChips = (on, act) => `<div class="w-kchips" role="group" ${at('aria-label', 'kind.w.label|Kind of trader')}>${each(Object.entries(KINDS), ([k, [s]]) => `<button type="button" aria-pressed="${k === on}" ${go(act, k)}>${w('span', '', s)}</button>`)}</div>`;
/** one kind of trader: what the best tenth holds against everybody of that kind */
export function kindCard(k, o = {}) {
  const x = typeOf(k), few = x.winN < 5, none = few || x.winLong + x.winShort < 1e5; return `<article class="${cls('w-kc', o.cls)}" data-k="kc-${k}"><header><h3>${esc(t(KINDS[k][0]))}</h3><p>${esc(t(KINDS[k][1]))}</p></header><div class="w-kc__s"><p>${ico('star')}<b>${esc(t('kc.win|Winners now'))}</b>${none ? '' : leanChip(x.winLong / (x.winLong + x.winShort || 1), 'w-lean--paper')}</p>${none ? `<p class="w-kc__few">${esc(few ? t('kc.few|Too few wallets to say') : t('kc.zero|Hardly anything open right now'))}</p>` : `${sides(x.winLong, x.winShort, 'w-sides--big')}<p class="w-kc__n"><span>${esc(t('whale.long|{n} long', { n: big(x.winLong) }))}</span><span>${esc(t('whale.short|{n} short', { n: big(x.winShort) }))}</span></p>`}</div><div class="w-kc__s"><p><b>${esc(t('kc.all|All of them'))}</b>${leanChip(x.long / (x.long + x.short || 1), 'w-lean--paper')}</p>${sides(x.long, x.short)}<p class="w-kc__n"><span>${esc(t('whale.long|{n} long', { n: big(x.long) }))}</span><span>${esc(t('whale.short|{n} short', { n: big(x.short) }))}</span></p></div><p class="w-kc__m">${esc(t('kc.made|{b} wallets ranked over 30 days', { a: int(x.pos), b: int(x.ranked) }))}</p><p class="w-kc__t"><span>${esc(t('kc.top|Most in'))}</span>${each(x.top, (m) => { const y = market(m), c = y && coinOf(y); return `<a href="${href('perps/' + encodeURIComponent(m))}">${c ? pic(c, 24) : ''}<b>${esc(m.replace('xyz:', ''))}</b></a>`; })}</p></article>`;
}
/** markets that the winners of a kind hold. HeyZibi gives them for position holders only; for the others the three markets where all wallets of the kind are */
export function kindMarkets(k) { if (k === 'holder') return PW.whales.holder.win.map(([m, l, s]) => ({ m, l, s })); return typeOf(k).top.map((m) => ({ m })); }
export function kindMarket(z) {
  const x = market(z.m), c = x && coinOf(x); if (!c) return ''; const own = z.l != null, l = own ? z.l : x.w[0], s = own ? z.s : x.w[1];
  return `<a class="w-km w-paint--${c.paint}" data-k="km-${esc(z.m)}" href="${href('perps/' + encodeURIComponent(z.m))}">${secOf(x) === 'stock' ? bare() : mline(x, { top: 34, bot: 62 })}<span class="w-mk__top">${pic(c, 40)}<span><b>${esc(tick(x))}</b><small>${esc(price(priceOf(x)))}</small></span></span><span class="w-km__b"><span class="w-km__l"><small>${esc(own ? t('km.win|Winners hold') : t('km.all|Whales hold'))}</small>${leanChip(l / (l + s || 1))}</span>${sides(l, s, 'w-sides--big')}<span><b>${esc(t('whale.long|{n} long', { n: big(l) }))}</b><b>${esc(t('whale.short|{n} short', { n: big(s) }))}</b></span></span></a>`;
}
export { S, share };
