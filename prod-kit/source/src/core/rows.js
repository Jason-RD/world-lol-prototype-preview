import {FORMULA as F} from './config.js';
import {uniqueSymbols} from './breakouts.js';
// A page of rows: each can be moved, filtered in place, switched between 24 hours, 7 days, 30 days and a year, or put away. What a shopper changes stays in their browser.
import { drawEpoch,drawing,S, ACT, ISL, href, draw, need, inPage, AFTER, lines, linesHere, part } from './state.js';
import { RULES, filtersOf, PROGRAM, PACKS, LENS, lensCat, rowOf, CATS, catOf, allOf } from './rules.js';
import { byId, coins, big, whaleOf, clock, WHALES_AT, share, lolText } from './data.js';
import { t, w, at, ico, go, esc, each, isle, cls, pic, pile, btn, seg, SPAN, SPANS, pill, usd, int, nm, lolPic, select, actIsle, minus, leanChip } from './parts.js';
import { deck,tile, bones } from './tile.js';
import { changeOf, spark, spanFor, dirOf } from './chart.js';
import { fit, lolFor } from './money.js';
const LOOK = (S.look = { open: {}, up: new Set(), all: false });       // which filter lines are open, and which rows are drawn already
/** the start page keeps one order of rows for each lens, so a shopper's own order is never overwritten by another lens */
const bookOf = (page) => (page === 'home' && S.lens ? 'home~' + S.lens : page);
const programOf = (page) => { const P = PROGRAM[page] || { on: [], more: [] }; if(page!=='home')return P.on.length>3?{on:P.on.slice(0,3),more:P.on.slice(3).concat(P.more)}:P;
 if(!S.lens){
 const custom=globalThis.P13?.order(P);if(custom)return custom;
 const on=['keep','popular',...F.shelves.home_order.slice(0,globalThis.innerWidth<720?F.shelves.phone_count-2:8)];
 if(!(globalThis.innerWidth<720))on.push(...P.on.filter(i=>!on.includes(i)));
 return {on,more:[...P.on,...P.more].filter(i=>!on.includes(i))}
 } const on = [...new Set(["popular","ptoks","trios","keep",...LENS[S.lens][2]])]; return { on, more: [...P.on, ...P.more].filter((id) => !on.includes(id)) }; };
/** few: rows with less than three coins today. They stay away until the market fills them again, and the next rows of the page's own list take their places, so a category always opens with three */
let stamp=-1,cache=new Map();
export const layout=page=>{
 if(!drawing)return compute(page);
 if(stamp!==drawEpoch){cache.clear();stamp=drawEpoch}
 if(!cache.has(page))cache.set(page,compute(page));
 const plan=cache.get(page);return {...plan,show:plan.show.slice(),order:plan.order.slice()}
};
const compute = (page) => {
  // During a phone picker commit at the top, all rows below the pinned trio are
  // offscreen. The scheduled follow-up draw restores the user's complete plan.
  if(LOOK.light&&page==='home'){
    const show=S.restricted?['popular','trios']:['popular','ptoks','trios'];
    return {order:show,show,hide:[],few:[],cfg:S.layout.home?.cfg||{}}
  }
  const L = S.layout[bookOf(page)] || {}, P = programOf(page), base = [...P.on, ...S.own.filter((o) => o.page === page).map((o) => o.id), ...P.more], order = [...(L.order || []).filter((id) => base.includes(id)), ...base.filter((id) => !(L.order || []).includes(id))], few = order.filter((id) => (id === 'bars' && S.down) || (!SPECIAL[id] && !LATE.includes(id) && !ownOf(id) && !Object.values(L.cfg?.[id]?.f || {}).some(Boolean) && rowOf(page, id).all.length < (RULES[id]?.market?F.rows.minimum:3)) || (id === 'whale' && whaleCoins(page).length < 3));
  const gaps = P.on.filter((id) => few.includes(id)).length, fill = P.more.filter((id) => !few.includes(id)).slice(0, gaps), hide = L.hide?.slice() || P.more.filter((id) => !fill.includes(id));
  if(page==='home'){
    const fixed=['popular','ptoks','trios'];
    for(const k of fixed)for(const a of [order,hide]){const i=a.indexOf(k);if(i>=0)a.splice(i,1)}
    order.unshift(...fixed)
  }
  if(S.restricted){const i=order.indexOf("ptoks");if(i>=0)order.splice(i,1)} return { order, few, hide, cfg: L.cfg || {}, show: order.filter((id) => !hide.includes(id) && !few.includes(id)) };
};
/** rows whose file comes later: the page knows their names before */
const LATE = ['tug', 'bars', 'ruler', 'issuers'];
export const keep = (page, f) => { const L = layout(page), n = { order: L.order, hide: [...L.hide], cfg: { ...L.cfg } }; f(n); S.layout = { ...S.layout, [bookOf(page)]: n }; };
export const ownOf = (id) => S.own.find((o) => o.id === id);
const cut = (k) => { const i = k.indexOf(':'); return [k.slice(0, i), k.slice(i + 1)]; };
/** rows that are not made of tiles. The category pages bring more with them (tug, bars, ruler, issuers), and three of the start page come in a file of their own: winners, perps, ptoks */
export const SPECIAL = {
  keep: { t: 'row.keep|Keep shopping', y: 'row.keep.y|What you looked at last. Only you see this', html: (page) => keepRow(page) },
  bubbles: { t: 'row.bubbles|Moving both ways', y: 'row.bubbles.y|The bigger the bubble, the bigger the move, up or down. Tap one to look closer', html: (page, cfg) => bubbleRow(page, cfg) },
  wall: { t: 'row.wall|The market on one wall', y: 'row.wall.y|The size of a field is the size of the coin. Tap one to look closer', html: (page, cfg) => wallRow(page, cfg) },
  whale: { t: 'row.whale|What whales are doing', y: 'row.whale.y|Dollars that 3,275 large Hyperliquid wallets hold in perps, long against short', html: (page) => whaleRow(page) },
  packs: { t: 'row.packs|Baskets by rule', y: 'row.packs.y|Each basket is a rule, not a pick of ours. Take out what you don’t want', html: (page) => packRow(page) },
  winners: { t: 'row.winners|Winners, by kind of trader', y: 'row.winners.y|The best tenth over 30 days: what they hold now against everybody', late: 1 },
  perps: { t: 'row.perps|Trade perps', y: 'row.perps.y|Go long or short with leverage. Practice with $10,000 of play money first', late: 1 },
  ...Object.fromEntries([['popular',F.copy.popular,'Across the pools we track · Dec 23'],['ptoks','Perp Tokens','Several times the move, up or down. By Ensemble.'],['trios',F.copy.packs,'Three coins, one order'],['week','A faster week','Trading more this week than in the month before']].map(([id,name,sub])=>[id,{t:'s.'+id+'|'+name,y:'y.'+id+'|'+sub,html:p=>globalThis.SH?.row(p,id)??bones()}])),
};
for (const k of ['winners', 'perps']) SPECIAL[k].html = () => { if (inPage) need('js/extra').then(() => draw(true)); return bones(); };
const ownsAssets=()=>S.wallet?.money?.some(m=>m.n>0);
export const titleOf = (page, id) => id==='popular'&&ownsAssets()?F.copy.holder:ownOf(id)?.name || t(SPECIAL[id] ? (id === 'wall' && page !== 'home' ? 'row.wall.cat|All of them on one wall' : SPECIAL[id].t) : RULES[id]?.t || 'row.other|More');
/** with a lens on, a row says what it was narrowed to */
const whyOf = (page, id, x) => { if(page==='home'&&id==='popular'&&globalThis.P13?.active())return globalThis.P13.subtitle();const raw = SPECIAL[id] ? t(SPECIAL[id].y) : ownOf(id) ? t('row.own.y|Your own row') : t(x.R.y), k = page === 'home' && !ownOf(id) && (x || ['bubbles', 'wall', 'whale'].includes(id)) ? lensCat() : '';const y=(id==='popular'&&ownsAssets()?'24H swaps · Excludes your holdings · Dec 23':globalThis.SH?.subtitle(titleOf(page,id),raw)??raw);return k ? t('row.lens|Only {cat}. {why}', { cat: t(CATS[k][0]), why: y }) : y; };
/** the head of a row: grip, title, why, and the tools */
export function head(page, id, x, o = {}) {
  const k = page + ':' + id, pinned=page==="home"&&["popular","ptoks","trios"].includes(id),on = x ? Object.values(x.f).filter(Boolean).length : 0, open = LOOK.open[k];
  return `<header class="w-row__head${x || o.span ? '' : ' w-row__head--short'}">${pinned?"":`<button type="button" class="w-row__grip" data-grip="${k}" ${go('rows.nudge', k)} ${at('aria-label', 'row.grip|Move the row {row}. Drag it, or press the up and down arrow keys', { row: titleOf(page, id) })}>${ico('grip')}</button>`}<div class="w-row__txt"><h2 class="w-h2" id="h-${page}-${id}">${esc(titleOf(page, id))}</h2><p class="w-row__why">${esc(whyOf(page, id, x))}</p></div>
<div class="w-row__tools">${x || o.span ? seg(at('aria-label', 'row.span|Chart span of this row'), (o.spans || SPANS).map((v) => [k + ':' + v, SPAN[v]]), k + ':' + (x ? x.span : o.span), 'span', 'w-seg--s') : ''}${x && page !== 'stocks' ? `<button type="button" class="w-tool${on ? ' is-on' : ''}" aria-expanded="${!!open}" ${go('filter', k)}>${ico('filter')}${on ? w('span', '', 'row.filter.n|Filters: {n}', { n: String(on) }) : w('span', '', 'row.filter|Filter')}</button>` : ''}${pinned?"":`<button type="button" class="w-tool w-tool--i" aria-haspopup="menu" aria-expanded="${LOOK.menu === k}" ${go('row.menu', k)} ${at('aria-label', 'row.menu|More for the row {row}', { row: titleOf(page, id) })}>${ico('dots')}</button>`}${x ? `<a class="w-tool w-tool--all" href="${href('row/' + id + (x.cat && !ownOf(id) ? '/' + x.cat : ''))}">${w('span', '', 'row.all|See all {n}', { n: int(x.list.length) })}${ico('right')}</a>` : o.all ? `<a class="w-tool w-tool--all" href="${href(o.all[0])}">${w('span', '', o.all[1], o.all[2])}${ico('right')}</a>` : ''}${LOOK.menu === k ? menu(page, id) : ''}</div></header>${x && open ? filters(k, x) : ''}`;
}
function menu(page, id) {
  const k = page + ':' + id, L = layout(page), i = L.show.filter(a=>a!=="keep"||S.recent.length).indexOf(id), first=page==="home"?(S.restricted?2:3):0,it = (act, icon, s, off) => `<button type="button" role="menuitem" ${off ? 'disabled' : go(act, k)}>${ico(icon)}${w('span', '', s)}</button>`;
  return `<div class="w-menu" role="menu">${it('row.up', 'up', 'menu.up|Move up', i <= first)}${it('row.down', 'down', 'menu.down|Move down', i >= L.show.length - 1)}${it('row.top', 'left', 'menu.top|Move to the top', i <= first)}${ownOf(id) ? it('rows.edit', 'gear', 'menu.edit|Change this row') + it('row.drop', 'trash', 'menu.drop|Delete this row') : id === 'keep' ? it('keep.clear', 'trash', 'menu.clear|Forget what I looked at') : it('row.hide', 'x', 'menu.hide|Hide this row')}${it('rows.arrange', 'list', 'menu.arrange|Customize all rows')}${it('row.reset', 'undo', 'menu.reset|Put this page back as it was')}</div>`;
}
/** the filters stand in the row itself: each is a list, a chosen one turns dark, and the count follows */
export const filters = (k, x) => `<div class="w-row__filters" role="group" ${at('aria-label', 'row.filters|Filters of this row')}>${each(filtersOf(k.split(':')[0]), ([id, s, l]) => select(w('span', '', s), l, x.f[id] || '', 'filter:' + k + ':' + id, x.f[id] ? 'is-on' : ''))}<span class="w-row__count" role="status">${w('b', '', 'row.count|{n} of {m} coins', { n: int(x.list.length), m: int(x.all.length) })}${Object.values(x.f).some(Boolean) ? `<button type="button" class="w-inline" ${go('filter.clear', k)}>${w('span', '', 'row.clear|Clear')}</button>` : ''}</span></div>`;
const arrows = () => `<button type="button" class="w-row__go w-row__go--l" ${go('slide', '-1')} ${at('aria-label', 'row.left|Back in this row')} tabindex="-1">${ico('left')}</button><button type="button" class="w-row__go w-row__go--r" ${go('slide', '1')} ${at('aria-label', 'row.right|On in this row')} tabindex="-1">${ico('right')}</button>`;
const track = (inner, c = '') => `<div class="w-track-wrap" data-slides="1">${arrows()}<div class="w-row__track${c ? ' ' + c : ''}" data-slide="1" tabindex="-1">${inner}</div></div>`;
const MAX = 14;
export function row(k) {
  const [page, id] = cut(k), cfg = layout(page).cfg[id] || {};
  if(LOOK.light&&!LOOK.up.has(k))return '<header class="w-row__head"><h2 class="w-h2">'+esc(titleOf(page,id))+'</h2></header><div class="pending14"></div>';
  if (!LOOK.all && !LOOK.up.has(k)) return `${id === 'keep' ? '' : `<header class="w-row__head"><div class="w-row__txt"><h2 class="w-h2">${esc(titleOf(page, id))}</h2></div></header>`}${bones()}`;
  if (SPECIAL[id]) return SPECIAL[id].html(page, cfg);
  const x = rowOf(page, id, cfg, ownOf(id)), l = x.list.filter(c=>page!=="home"||c.line).sort((a,b)=>!!b.line-!!a.line).slice(0, MAX),opts=deck(l,x.span); if(l.length<3&&!ownOf(id)&&!cfg?.filter)return ''; if (id === 'year') lines('y');
  return `${head(page, id, x)}${x.list.length ? track(`${each(l, (c,i) => tile(c, { ...opts[i],opening:x.R.lead?page:null, span: x.span, hook: x.R.h(c, spanFor(c, x.span)), bar: x.R.bar }))}${x.list.length > MAX ? `<a class="w-tile w-tile--all" href="${href('row/' + id + (x.cat && !ownOf(id) ? '/' + x.cat : ''))}">${pile(x.list.slice(MAX, MAX + 4), 40)}${w('b', '', 'row.more|{n} more', { n: int(x.list.length - MAX) })}${w('span', '', 'row.more.t|See them all')}</a>` : ''}${id === 'fresh' ? tooNew() : ''}`) : `<div class="w-none">${w('p', '', 'row.none|No coin passes these filters today.')}${btn('line', 'row.none.clear|Clear the filters', go('filter.clear', k))}</div>`}`;
}
/** new coins that may not stand on a shelf are said, not hidden */
function tooNew() { const l = coins.filter((c) => c.seen != null && c.seen <= 30 && !c.on && c.sale && !c.stock).sort((a, b) => a.seen - b.seen); return l.length ? `<div class="w-tile w-tile--note"><span class="w-tile__ico">${ico('warn')}</span>${w('b', '', 'fresh.off|{n} more are new, but fail our shelf rule', { n: String(l.length) })}${each(l.slice(0, 3), (c) => `<a href="${href('coin/' + c.id)}">${pic(c, 24)}<span>${esc(nm(c))}</span>${ico('right')}</a>`)}</div>` : ''; }
const lately = () => uniqueSymbols([...new Set([...S.recent,...S.saved])].map(i=>byId[i]).filter(c=>c?.line)).map(c=>c.id);
/** the same coins at the foot of every other shopping page, so the way back is never far. not: the coin whose page it is */
export function kept(not) {
  const l = lately().filter((i) => i !== not).slice(0, 12).map((i) => byId[i]); if (!l.length) return '';
  return `<header class="w-row__head"><div class="w-row__txt"><h2 class="w-h2">${esc(t('row.keep|Keep shopping'))}</h2><p class="w-row__why">${esc(t('row.keep.y|What you looked at last. Only you see this'))}</p></div><div class="w-row__tools"><button type="button" class="w-tool" ${go('keep.clear')}>${ico('x')}${w('span', '', 'keep.wipe|Clear')}</button></div></header>${track(each(l, (c) => tile(c, { median:deck(l.slice(0,5),'w')[0]?.median,hook: keepHook(c) })))}`;
}
ISL.kept = { sig: () => JSON.stringify([S.recent, S.saved, S.cart.map((x) => x.id), S.amt, linesHere()]), html: kept };
export const keptFoot = (not = '') => isle('kept', not, kept(not), 'div', 'w-row w-kept');
const keepHook = (c) => (S.cart.some((x) => x.id === c.id) ? t('keep.cart|In your cart') : S.saved.includes(c.id) ? t('keep.saved|Saved') : c.mcap ? t('hook.cap|{n} market cap', { n: big(c.mcap) }) : '');
function keepRow(page) {
  const ids = lately().slice(0, 16),opt=deck(ids.map(i=>byId[i]),'w');
  return `${head(page, 'keep', null)}${ids.length ? track(each(ids.map((i) => byId[i]).filter(c=>c.line), (c,i) => tile(c, { ...opt[i],hook: keepHook(c) }))) : `<div class="w-keep0">${pile([byId.bitcoin, byId.pepe, byId.aave], 48)}<div>${w('b', '', 'keep.none|The coins you look at wait here')}${w('p', '', 'keep.none.t|Open any coin, or rest on its chart. It stays in this row until you clear it, on every visit.')}</div></div>`}`;
}
const inRow = (page) => (page === 'home' ? lensCat() : page);
/** a field for each coin, as large as the coin, in four steps so the small ones can still be read. Green is up, pink is down, and each says so in numbers */
function wallRow(page, cfg) {
  const k = inRow(page), span = cfg.span || (page !== 'home' && PROGRAM[page]?.span) || 'w', all = uniqueSymbols(coins.filter((c) => (k ? c.on && c.cats.includes(k) : RULES.hot.f(c) || (c.on && c.mcap > 3e8 && c.pool > 25e4)) && !c.pegged && c.mcap && (page !== 'home' || k === 'rwa' || !c.backed || c.id === 'bitcoin'))).sort((a, b) => b.mcap - a.mcap), N = [30, 24, 18, 12, 6].find((n) => all.length >= n) || 0, l = all.slice(0, N), size = (i) => (i < 2 ? 'a' : N === 30 ? (i < 6 ? 'b' : i < 14 ? 'c' : 'd') : i < (N === 18 ? 6 : 12) ? 'c' : 'd'); if (span === 'y') lines('y');
  return `${head(page, 'wall', null, { span })}<div class="w-wall w-wall--${N}">${each(l, (c, i) => { const p = changeOf(c, span), dir = dirOf(p), far = Math.min(3, 1 + (Math.abs(p || 0) > 6) + (Math.abs(p || 0) > 15)); return `<button type="button" class="w-wall__f w-wall__f--${size(i)} is-${dir}${far}" ${go('qv.open', c.id)} data-look="${c.id}" data-coin="${c.id}" ${at('aria-label', 'wall.say|{sym} {p}. Quick look at {name}', { sym: c.sym, name: nm(c), p: signed(p) })}>${spark(c, spanFor(c, span), { small: 1, top: size(i) !== 'd' ? 48 : 66, bot: size(i) !== 'd' ? 88 : 93, end: 97, max: i < 6 ? 60 : 30 })}<span class="w-wall__t">${pic(c, 'ab'.includes(size(i)) ? 40 : 24, { now: 1 })}<b>${esc(c.sym)}</b></span>${pillBare(p)}</button>`; })}</div>`;
}
const signed = (p) => (p == null ? '- -' : (p > 0 ? '+' : p < 0 ? minus : '') + Math.abs(p).toFixed(Math.abs(p) >= 99.95 ? 0 : 1) + '%');
const pillBare = (p) => { const dir = dirOf(p); return `<span class="w-wall__p">${dir === 'flat' ? '' : ico(dir)}${signed(p)}</span>`; };
// ---- the bubbles: the size is the size of the move, green rose and pink fell. As many of both as the day allows
/** puts circles into a box, the large ones first, each on the first free place of a spiral from the middle. The same coins always land in the same places */
const NEST = new Map();
function nest(weights, W, H, lo, hi) {
  const key = [W, ...weights.map((x) => x.toFixed(2))].join(); if (NEST.has(key)) return NEST.get(key); const top = Math.max(...weights); let out;
  for (let k = 1; k > .3; k *= .95) {
    out = []; let ok = true;
    for (const v of weights) {
      const r = Math.max(lo, hi * k * Math.sqrt(v / top)); let hit = null;
      for (let i = 0; i < 1400 && !hit; i++) { const a = i * .61, d = 2.1 * Math.sqrt(i) * 4, x = W / 2 + Math.cos(a) * d * Math.max(1, W / H), y = H / 2 + Math.sin(a) * d * Math.max(1, H / W * .9); if (x < r || y < r || x > W - r || y > H - r) continue; if (out.every((q) => (q.x - x) ** 2 + (q.y - y) ** 2 >= (q.r + r + 5) ** 2)) hit = { x, y, r }; }
      if (!hit) { ok = false; break; } out.push(hit);
    }
    if (ok) break;
  }
  NEST.set(key, out); return out;
}
function bubbleRow(page, cfg) {
  const k = inRow(page), span = cfg.span || (page !== 'home' && PROGRAM[page]?.span) || 'd', all = uniqueSymbols(coins.filter((c) => c.on && !c.stock && !c.pegged && !c.backed && c.pool >= 25e4 && (!k || c.cats.includes(k)) && Math.abs(changeOf(c, span) ?? 0) >= .1 && (c.dex >= 5e4 || c.mcap >= 1e9))).sort((a, b) => Math.abs(changeOf(b, span)) - Math.abs(changeOf(a, span))); if (span === 'y') lines('y');
  const take = (n) => { const up = all.filter((c) => changeOf(c, span) > 0), dn = all.filter((c) => changeOf(c, span) < 0), d = Math.min(dn.length, Math.max(Math.floor(n / 2), n - up.length)); return [...up.slice(0, n - d), ...dn.slice(0, d)].sort((a, b) => Math.abs(changeOf(b, span)) - Math.abs(changeOf(a, span))); };
  const box = (n, W, H, lo, hi, c) => { const l = take(n), v = l.map((x) => Math.min(120, Math.abs(changeOf(x, span))) ** .8), P = nest(v, W, H, lo, hi); return `<div class="w-bub ${c}" style="--ar:${W}/${H}">${each(l.slice(0, P.length), (x, i) => { const q = P[i], p = changeOf(x, span), dir = dirOf(p); return `<button type="button" class="w-bub__b is-${dir}${x.sym.length > 7 ? ' is-long' : ''}" style="left:${(q.x / W * 100).toFixed(2)}%;top:${(q.y / H * 100).toFixed(2)}%;width:${(q.r * 2 / W * 100).toFixed(2)}%;--d:${i % 7}" ${go('qv.open', x.id)} data-look="${x.id}" data-coin="${x.id}" ${at('aria-label', 'wall.say|{sym} {p}. Quick look at {name}', { sym: x.sym, name: nm(x), p: signed(p) })}>${pic(x, 40, { now: 1 })}<b>${esc(x.sym)}</b><span>${signed(p)}</span></button>`; })}</div>`; };
  return `${head(page, 'bubbles', null, { span })}${all.length < 4 ? `<div class="w-none">${w('p', '', 'bub.none|Nothing here moved enough to draw.')}</div>` : box(28, 1312, 470, 37, 104, 'w-wide') + box(18, 760, 480, 37, 92, 'w-mid') + box(15, 358, 520, 34, 70, 'w-narrow')}<p class="w-bub__key"><span class="is-up"><i></i>${esc(t('bub.up|Went up'))}</span><span class="is-down"><i></i>${esc(t('bub.down|Went down'))}</span><span>${esc(t('bub.what|Coins from our shelves with at least $250,000 in their pools.'))}</span></p>`;
}
// ---- whales: large wallets on Hyperliquid, what they hold in perps. Read by dollars, never by the number of wallets
const whaleCoins = (page) => { const k = inRow(page); return uniqueSymbols(coins.filter((c) => (c.on || c.id === 'binancecoin') && !c.stock && !c.pegged && (!k || c.cats.includes(k)) && whaleOf(c)?.sum > 2e6)).sort((a, b) => whaleOf(b).sum - whaleOf(a).sum); };
/** long against short as one bar, always with both sums beside it */
export const sides = (long, short, c = '') => `<span class="${cls('w-sides', c)}" role="img" ${at('aria-label', 'sides.say|{a} long, {b} short', { a: big(long), b: big(short) })}><i style="flex:${Math.max(.02, long / (long + short || 1)).toFixed(3)}"></i><i style="flex:${Math.max(.02, short / (long + short || 1)).toFixed(3)}"></i></span>`;
export const whaleCredit = () => `<p class="w-credit">${esc(t('whale.credit|Whale data: HeyZibi, from Hyperliquid. Updated {time}. Winners = best 30-day performers; this is not a forecast. This is not advice.', { time: clock(WHALES_AT) }))}</p>`;
export const whaleCard = (c) => { const x = whaleOf(c); return `<article class="w-whale w-paint--${c.paint}" data-coin="${c.id}" data-k="wh-${c.id}"><a class="w-whale__top" href="${href('coin/' + c.id + '?tab=whales')}">${pic(c, 40)}<span><b>${esc(c.sym)}</b><small>${esc(t('whale.sum|{n} in perps', { n: big(x.sum) }))}</small></span>${leanChip(x.lean)}</a><div class="w-whale__m">${sides(x.long, x.short, 'w-sides--big')}<p><span>${esc(t('whale.long|{n} long', { n: big(x.long) }))}</span><span>${esc(t('whale.short|{n} short', { n: big(x.short) }))}</span></p></div><div class="w-whale__w"><span>${ico('star')}${esc(t('whale.win|Winners'))}</span>${x.win == null ? `<small>${esc(t('whale.win0|hold nothing here'))}</small>` : `${sides(x.wl, x.ws)}${leanChip(x.win, 'w-lean--s')}`}</div>${actIsle(c.id)}<a class="w-tile__more" href="${href('coin/' + c.id + '?tab=whales')}" ${at('aria-label', 'tile.more.say|Learn more about {name}', { name: nm(c) })}>${w('span', '', 'tile.more|Learn more')}${ico('right')}</a></article>`; };
function whaleRow(page) { return `${head(page, 'whale', null, { all: ['perps/whales', 'row.whale.all|All whales'] })}${track(each(whaleCoins(page).slice(0, 14), whaleCard))}${whaleCredit()}`; }
/** the whales of a whole category: each market once, however many of its coins share it */
export function whalesOf(list) { const seen = new Set(), o = { long: 0, short: 0, wl: 0, ws: 0, n: 0 }; for (const c of list) { const x = whaleOf(c); if (!x || seen.has(x.m)) continue; seen.add(x.m); o.long += x.long; o.short += x.short; o.wl += x.wl; o.ws += x.ws; o.n++; } return o.n ? { ...o, lean: o.long / (o.long + o.short || 1), win: o.wl + o.ws ? o.wl / (o.wl + o.ws) : null } : null; }
function packRow(page) {
  return `${head(page, 'packs', null)}${track(each(PACKS.filter((p) => p.l().length), (p) => { const l = p.l(), m = l.filter((c) => !S.cart.some((x) => x.id === c.id)), sum = m.reduce((a, c) => a + fit(c, S.amt), 0), lol = m.reduce((a, c) => a + lolFor(c, fit(c, S.amt)), 0); return `<article class="w-pack w-paint--${p.paint}" data-k="p-${p.id}"><h3 class="w-h3">${esc(t(p.t))}</h3><p>${esc(t(p.y))}</p><ul>${each(l, (c) => `<li><a href="${href('coin/' + c.id)}">${pic(c, 32, { on: c.home })}<b>${esc(c.sym)}</b></a>${pill(c.d1, t(SPAN.d))}</li>`)}</ul><button type="button" class="w-add" ${go('pack', p.id)}${m.length ? '' : ' disabled'}>${ico(m.length ? 'plus' : 'check')}${!m.length ? w('b', '', 'pack.in|All in your cart') : w('b', '', m.length === l.length ? 'pack.add|Add all {n}, {sum}' : m.length > 1 ? 'pack.rest|Add {n} more, {sum}' : 'pack.last|Add 1 more, {sum}', { n: String(m.length), sum: usd(sum) })}${m.length ? `<span class="w-add__lol">${lolPic(16)}${w('span', '', 'act.lol|+{n} LOL', { n: lolText(lol) })}</span>` : ''}</button></article>`; }), 'w-row__track--packs')}`;
}
ISL.row = { sig: (k) => { const [page, id] = cut(k); return JSON.stringify([S.times,!!globalThis.SH,globalThis.P13?.version,S.restricted,["trios","popular","ptoks"].includes(id)?[S.cart,S.amt,S.orders?.length,S.ptSpan]:null,S.declines,S.land,layout(page).cfg[id], LOOK.open[k], LOOK.menu === k, LOOK.all || LOOK.up.has(k), S.who,id==='popular'?[S.wallet?.accounts,S.wallet?.money]:null, ownOf(id), id === 'keep' ? [S.recent, S.saved, S.cart.map((x) => x.id)] : 0, id === 'packs' ? [S.cart.map((x) => x.id), S.amt] : 0, layout(page).show.indexOf(id), page === 'home' ? S.lens : 0, SPECIAL[id]?.sig?.() ?? 0, linesHere()]); }, html: row };
/** all rows of a page, in the shopper's order. Only the first ones are drawn at once, the others when they come near */
export function rows(page, first = 3) {
  const L = layout(page); if(S.restricted)L.show=L.show.filter(id=>id!=='ptoks'); if(page==="home"&&!S.recent.some(id=>byId[id]?.line))L.show=L.show.filter(id=>id!=="keep"); L.show.slice(0, LOOK.light?1:first).forEach((id) => LOOK.up.add(page + ':' + id));
  return `<div class="w-rows" data-rows="${page}">${each(L.show, (id,i) => (page==='home'&&(globalThis.P13?.active()?i===1:id===(S.restricted?'trios':'ptoks'))?isle('lens',null,lens(),'div','w-lensbox'):'')+isle('row', page + ':' + id, row(page + ':' + id), 'section', `w-row w-row--${ownOf(id) ? 'own' : id}`, `aria-labelledby="h-${page}-${id}" data-testid="home-shelf"`))}</div><div class="w-rows__end">${btn('line', 'rows.customize|Customize rows', go('rows.arrange', page + ':'), null, { icon: 'list' })}${btn('line', 'rows.build|Make your own row', go('rows.build', page), null, { icon: 'plus' })}<span class="w-rows__n">${esc(t('rows.on|{a} of {b} rows are on', { a: String(L.show.length), b: String(L.order.length) }))}</span></div>`;
}
ISL.rows = { sig: (page) => JSON.stringify([S.display,S.recent.some(id=>byId[id]?.line),layout(page).show, layout(page).hide.length, page === 'home' ? S.lens : 0]), html: (page) => rows(page) };
/** six kinds of shoppers in one strip: a tap puts their rows first and narrows them */
export const lens = () => `<div class="w-lens"><b class="w-lens__t">${esc(t('lens.title|I came for'))}</b><div class="w-lens__in" role="group" ${at('aria-label', 'lens.label|What do you want to see first?')}>${each([['', ['lens.all|Everything']], ...Object.entries(LENS)], ([k, [s]]) => `<button type="button" aria-pressed="${S.lens === k}" ${go('lens', k)}>${w('span', '', s)}</button>`)}</div><button type="button" class="w-tool w-lens__c" ${go('rows.arrange', 'home:')}>${ico('list')}${w('span', '', 'lens.custom|Customize')}</button></div>`;
part('lens', lens);
const move = (k, by) => { const [page, id] = cut(k); keep(page, (n) => { const show = n.order.filter((x) => !n.hide.includes(x) && !layout(page).few.includes(x) && (x!=='keep'||S.recent.length)), i = show.indexOf(id), j = by === 'top' ? 0 : Math.max(0, Math.min(show.length - 1, i + by)); if (i < 0 || i === j) return; const other = show[j]; n.order = n.order.filter((x) => x !== id); n.order.splice(n.order.indexOf(other) + (by !== 'top' && by > 0 ? 1 : 0), 0, id); }); S.live = t('live.moved|{row} is now row {n}', { row: titleOf(page, id), n: String(layout(page).show.indexOf(id) + 1) }); };
/** after a row has moved, the page and the keyboard go with it */
const follow = (k) => { if (inPage) setTimeout(() => { const g = document.querySelector(`[data-act="row.menu"][data-a="${k}"]`); g?.focus({ preventScroll: true }); g?.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 30); };
Object.assign(ACT, {
  lens: (k) => { S.lens = k; LOOK.menu = null; LOOK.open = {}; for (const id of layout('home').show.slice(0, 3)) LOOK.up.add('home:' + id); S.live = k ? t('live.lens|The rows now start with {name}', { name: t(LENS[k][0]) }) : t('live.lens0|You see all rows again'); },
  span: (a) => { const i = a.lastIndexOf(':'), [page, id] = cut(a.slice(0, i)), v = a.slice(i + 1); if (v === 'm' || v === 'y') lines(v); keep(page, (n) => { n.cfg[id] = { ...(n.cfg[id] || {}), span: v }; }); },
  filter: (k) => { LOOK.open[k] = !LOOK.open[k]; LOOK.menu = null; }, 'filter.clear': (k) => { const [page, id] = cut(k); keep(page, (n) => { n.cfg[id] = { ...(n.cfg[id] || {}), f: Object.fromEntries(Object.keys(ownOf(id)?.f || {}).map((x) => [x, ''])) }; }); },
  'row.menu': (k) => { LOOK.menu = LOOK.menu === k ? null : k; if (LOOK.menu && inPage) setTimeout(() => document.querySelector('.w-menu button:not([disabled])')?.focus({ preventScroll: true }), 30); }, 'row.up': (k) => { LOOK.menu = null; move(k, -1); follow(k); }, 'row.down': (k) => { LOOK.menu = null; move(k, 1); follow(k); }, 'row.top': (k) => { LOOK.menu = null; move(k, 'top'); follow(k); },
  'row.hide': (k) => { LOOK.menu = null; const [page, id] = cut(k); keep(page, (n) => { n.hide.push(id); }); S.live = t('live.hidden|{row} is hidden. Bring it back under Customize', { row: titleOf(page, id) }); }, 'row.reset': (k) => { LOOK.menu = null; const [page] = cut(k), l = { ...S.layout }; delete l[bookOf(page)]; S.layout = l; }, 
  'row.drop': (k) => { LOOK.menu = null; const [, id] = cut(k); S.own = S.own.filter((o) => o.id !== id); }, 'keep.clear': () => { LOOK.menu = null; S.recent = []; S.saved = []; },
  slide: (by, el) => { const tr = el.parentElement.querySelector('[data-slide]'); tr.scrollBy({ left: +by * tr.clientWidth * .85, behavior: 'smooth' }); return false; },
});
/** filter:home:hot:chain */
export function pickFilter(rest, v) { const [page, id, f] = rest; keep(page, (n) => { const c = n.cfg[id] || {}; n.cfg[id] = { ...c, f: { ...(c.f || {}), [f]: v } }; }); }
let eye; AFTER.push(() => { if (!inPage || LOOK.hold) return; eye ??= new IntersectionObserver((l) => { let n = 0; for (const e of l) if (e.isIntersecting && !LOOK.hold) { LOOK.up.add(e.target.dataset.k); eye.unobserve(e.target); n = 1; } if (n) draw(); }, { rootMargin: '700px 0px' }); for (const el of document.querySelectorAll('[data-is="row"]')) if (!LOOK.up.has(el.dataset.k)) eye.observe(el); });
export { LOOK, move, cut, CATS, catOf, need, track, whaleCoins, allOf };
