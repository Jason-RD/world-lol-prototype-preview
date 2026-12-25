// The pieces every page is made of: the coin's picture, the change, buttons, the price, the badge of what you hold.
import { t, w, at, d, ico, cls, go, esc, each, isle } from './h.js';
import { got, price, pct, big, int, share, usd, nm, stockOf, CHAIN, ageOf, byId, SHEETS, lolText, coins, whaleOf, leastOf } from './data.js';
import { S, root, href } from './state.js';
import { lolFor, fit, AMOUNTS, step, maxOf } from './money.js';
import { holdingOf } from './who.js';
import { checkOf, checkText } from './safety.js';
import { differs } from './chart.js';
export { t, w, at, d, ico, cls, go, esc, each, isle, href, root };
export const chainName = (k) => CHAIN[k];
/** a stablecoin of another country is not a dollar coin that has lost its way */
const CUR = { EUR: 'cur.eur|the euro', CHF: 'cur.chf|the franc', JPY: 'cur.jpy|the yen', BRL: 'cur.brl|the real', BRZ: 'cur.brl|the real', ZAR: 'cur.zar|the rand' };
export const currency = (c) => (CUR[c.follows] ? t(CUR[c.follows]) : '');
/** every coin stands in the same round frame. A coin without a file gets its first letters on its own paint. o.on: the chain badge at the lower right */
export function pic(c, size = 40, o = {}) {
  const px = `width="${size}" height="${size}"`; let img; if (c.pt) return ptPic(c, size, o); if (c.fund) return pic(byId['usd-coin'], size, o);
  if(c.unlisted) img=`<span class="w-coin__l" title="Demo balance">${ico('wallet')}</span>`;
  else if(c.id==='1inch') img=`<img src="${root('brand/1INCH_token.svg')}" ${px} alt="">`;
  else if (c.logo < 0) img = `<span class="w-coin__l w-paint--${c.paint}" aria-hidden="true">${esc(c.sym.slice(0, 3))}</span>`;
  else if (c.logo === 0) img = `<img src="${root('logos/' + c.id + '.webp')}" ${px} alt="" ${o.now ? '' : 'loading="lazy" '}decoding="async">`;
  else { const i = c.logo - 1, k = i % 16; img = `<img class="w-coin__s" src="${root('logos/sheet-' + ((i >> 4) + 1) + '.webp')}" alt="" loading="lazy" decoding="async" style="left:${-(k % 4) * 100}%;top:${-(k >> 2) * 100}%">`; }
  return `<span class="${cls('w-coin', 'w-coin--' + size, o.cls)}"><span class="w-coin__f">${img}</span>${o.on ? chainPic(o.on, 'w-coin__on') : ''}</span>`;
}
/** the mark of a Perp Token: the coins it follows inside its own paint, and at the corner how many times and which way */
const under = (id) => byId[id] || coins.find((c) => c.stock && whaleOf(c)?.m === id);
const bare = (c) => { const x = pic(c, 40, { now: 1 }), i = x.indexOf('<img'), j = x.indexOf('<span class="w-coin__l'), k = i < 0 ? j : i; return k < 0 ? '' : x.slice(k, x.indexOf('>', k) + 1); };
function ptPic(c, size, o) { const l = c.of.map(([id]) => under(id)).filter(Boolean); return `<span class="${cls('w-coin', 'w-coin--' + size, 'w-coin--pt', o.cls)}"><span class="w-coin__f w-ptm w-ptm--${l.length} w-paint--${c.paint}">${each(l, (x) => `<i>${bare(x)}</i>`)}</span><span class="w-ptm__n is-${c.side > 0 ? 'up' : 'down'}" aria-hidden="true">${ico(c.side > 0 ? 'up' : 'down')}${c.lev ? `<b data-x="${c.lev}x"></b>` : ''}</span></span>`; }
/** quiet: its name stands right beside it */
export const chainPic = (k, c = '', quiet) => `<img class="${cls('w-net', c)}" src="${root('chains/' + k + '.webp')}" width="20" height="20" alt="${quiet ? '' : esc(CHAIN[k])}" decoding="async">`;
export const chainTag = (k) => `<span class="w-chain">${chainPic(k, '', 1)}<span>${esc(CHAIN[k])}</span></span>`;
export const lolPic = (n = 20) => `<img class="w-lolpic" src="${root('brand/lol-coin.svg')}" width="${n}" height="${n}" alt="">`;
export const pile = (l, size = 32, max = 4) => `<span class="w-pile" aria-hidden="true">${each(l.slice(0, max), (c) => pic(c, size))}${l.length > max ? `<span class="w-pile__n w-coin--${size}">+${l.length - max}</span>` : ''}</span>`;
/** the change: a sign, a shape and a color */
export function chg(p, c = '', dd) { const x = pct(p, dd); return p == null ? '' : `<span class="w-chg w-chg--${x.dir}${c ? ' ' + c : ''}">${x.dir === 'flat' ? '' : ico(x.dir)}${esc(x.text)}</span>`; }
/** the change in its pill. Nothing without a number, only a tile says so, because its row was switched to that span */
export const pill = (p, label, must) => { if (p == null) return must ? `<span class="w-pill w-pill--flat"><span>${esc(t('pill.none|No {span} change yet', { span: label }))}</span></span>` : ''; const x = pct(p); return `<span class="w-pill w-pill--${x.dir}">${x.dir === 'flat' ? '' : ico(x.dir)}<b>${esc(x.text)}</b>${label ? ` <span>${esc(label)}</span>` : ''}</span>`; };
/** what you get and where: "ETH on Ethereum", "XRP, not on our six chains" */
export const gotOn = (c) => esc(got(c)) + (CHAIN[c.home] ? ' ' + esc(t('qv.on|on {chain}', { chain: CHAIN[c.home] })) : ', ' + esc(t('qv.off|not on our six chains')));
export const SPAN = { d: 'span.d|24H', w: 'span.w|7D', m: 'span.m|30D', y: 'span.y|1Y', k: 'span.k|Candles' }, SPANS = ['d', 'w', 'm', 'y'], minus = '\u2212';
/** two sources disagree about the direction: said in words, the color stays with the number that is shown */
export const oddNote = (c, span) => (differs(c, span) ? `<span class="w-odd" ${at('title', 'odd.why|One source says up, another says down for this span. We show the first and color the line by it.')}>${esc(t('odd|sources differ'))}</span>` : '');
export const btn = (kind, s, act, v, o = {}) => `<button type="button" class="w-btn w-btn--${kind}${o.cls ? ' ' + o.cls : ''}" ${act}${o.off ? ' disabled' : ''}>${o.icon ? ico(o.icon) : ''}${w('span', '', s, v)}</button>`;
export const link = (kind, s, to, v, o = {}) => `<a class="w-btn w-btn--${kind}${o.cls ? ' ' + o.cls : ''}" href="${href(to)}">${o.icon ? ico(o.icon) : ''}${w('span', '', s, v)}${o.after ? ico(o.after) : ''}</a>`;
export const seg = (label, list, on, act, c = '') => `<div class="w-seg${c ? ' ' + c : ''}" role="group" ${label}>${each(list, ([v, s, vars]) => `<button type="button" aria-pressed="${v === on}" ${go(act, v)}>${w('span', '', s, vars)}</button>`)}</div>`;
export const select = (label, list, on, act, c = '') => `<label class="w-pick${c ? ' ' + c : ''}">${label}<select data-on="${act}">${each(list, ([v, s, vars]) => `<option value="${esc(v)}"${String(v) === String(on) ? ' selected' : ''} data-string="${esc(s.split('|')[0])}">${esc(t(s, vars))}</option>`)}</select>${ico('dn')}</label>`;
/** the share of buys in all trades of the day. Left is buys, always with both numbers in words for a screen reader */
/** the name and the ticker of a coin in a list. A stock coin shows the company, and its issuer beside the ticker */
export const names = (c, tag = 'span') => { const s = stockOf(c); return `<b>${esc(s ? s.n : nm(c))}</b><${tag}>${esc(s ? t('stock.by|{sym} by {by}', { sym: c.sym, by: s.by }) : c.sym)}</${tag}>`; };
export function flowBar(c, o = {}) {
  if (c.flow == null) return ''; const b = Math.round(c.flow * 100);
  return `<span class="${cls('w-flow', o.big && 'w-flow--big')}" role="img" ${at('aria-label', 'flow.say|{b} buys and {s} sells in 24 hours', { b: int(c.buys), s: int(c.sells) })}><i style="flex:${b}"></i><i style="flex:${100 - b}"></i></span>`;
}
/** where the money in the pools comes to: the share held by the ten largest wallets */
export const meter = (x, label, c = '') => `<span class="w-meter${c ? ' ' + c : ''}" role="img" aria-label="${esc(label)}"><i style="width:${Math.max(2, Math.min(100, x))}%"></i></span>`;
export const ageText = (days) => { const a = ageOf(days); return a ? t({ day: 'age.day|1 day', days: 'age.days|{n} days', months: 'age.months|{n} months', years: 'age.years|{n} years' }[a.u], { n: String(a.n) }) : '- -'; };
export const sample = () => w('span', 'w-sample', 'tag.sample|Sample');
export const demo = () => w('span', 'w-sample', 'tag.demo|Demo');
/** in the cart: a stepper on yellow. Not in the cart: one button with the amount and what it earns. Unchecked eligible tokens go to a Demo test at checkout */
export function act(id, o = {}) {
  const c = byId[id], x = S.cart.find((l) => l.id === id);
  if (x) { const less = step(c, x.usd, false), more = step(c, x.usd, true), n = lolFor(c, x.usd); return `<div class="w-step" role="group" ${at('aria-label', 'act.step|{name} in your cart', { name: nm(c) })}><button type="button" ${less == null ? `${at('aria-label', 'act.drop|Take {name} out of the cart', { name: nm(c) })} ${go('drop', id)}` : `${at('aria-label', 'act.less|Less {name}: {n}', { name: nm(c), n: usd(less) })} ${go('less', id)}`}>${ico(less == null ? 'trash' : 'minus')}</button><span class="w-step__n"><b>${esc(usd(x.usd))}</b>${n ? w('small', '', 'act.earns|{n} LOL', { n: lolText(n) }) : w('small', '', 'act.incart|in your cart')}</span><button type="button" ${more == null ? `${at('aria-label', 'act.most|The most this coin can take in one order')} aria-disabled="true" ${go('most', id)}` : `${at('aria-label', 'act.more|More {name}: {n}', { name: nm(c), n: usd(more) })} ${go('up', id)}`}>${ico('plus')}</button></div>`; }
  if (c.stock || c.counsel) return `<button type="button" class="w-add w-add--no" ${go('whynot', id)}>${w('span', '', 'act.view|View only')}</button>`; if (c.hp || c.fails || S.declines?.[id] || (c.sale && checkOf(c).state === 'bad')) return `<button type="button" class="w-add w-add--no is-bad" ${go('whynot', id)}>${ico('stop')}${w('span', '', 'act.fail|Can’t be sold again')}</button>`;
  if (!c.sale) return `<button type="button" class="w-add w-add--no" ${go('whynot', id)}>${w('span', '', 'act.closed|Not for sale here')}</button>`;
  const usdn = fit(c, o.usd??S.amt), n = lolFor(c, usdn), z = n ? (usd(usdn) + lolText(n)).length : 0; return `<button type="button" class="w-add${z > 8 ? ' w-add--2' : z > 7 || usdn >= 100 ? ' w-add--1' : ''}" data-testid="cart-add" ${o.usd?go('addUsd',id+':'+usdn):go('add', id)} ${n ? at('aria-label', 'act.add.say|Add {n} +{l} LOL. {name}, to the cart', { n: usd(usdn), name: nm(c), l: lolText(n) }) : at('aria-label', 'act.add.say0|Add {n} of {name} to the cart', { n: usd(usdn), name: nm(c) })}>${ico('plus')}${w('b', '', 'act.add|Add {n}', { n: usd(usdn) })}${n ? `<span class="w-add__lol">${lolPic(16)}${w('span', '', 'act.lol|+{n} LOL', { n: lolText(n) })}</span>` : ''}</button>`;
}
export const actIsle = (id, c = '') => isle('act', id, act(id), 'div', 'w-act' + (c ? ' ' + c : ''));
/** the green shield on a tile: when the last test sell went through. The time is demo data */
export const shield = (c) => { const k = checkOf(c); return k.state === 'ok' && c.sale ? `<span class="w-tile__ok" role="img" aria-label="${esc(checkText(k) + ', ' + t('tag.demo|Demo'))}" title="${esc(checkText(k) + ' (' + t('tag.demo|Demo') + ')')}">${ico('shield')}</span>` : ''; };
export const actSig = (id) => { const x = S.cart.find((l) => l.id === id); return x ? 'c' + x.usd : 'a' + S.amt + (S.declines?.[id] ? 'x' : S.checks[id] ? 'k' : '') + (S.checking === id ? 'b' : ''); };
export const amounts = (on, actName, c) => `<div class="w-amounts" role="group" ${at('aria-label', 'amount.label|Amount in dollars')}>${each((globalThis.P13?.amounts()||AMOUNTS).filter((a) => !c || (a >= leastOf(c) && a <= Math.max(10, maxOf(c)))), (a) => `<button type="button" aria-pressed="${a === on}" ${go(actName, a)}>$${a}</button>`)}</div>`;
export const holdBadge = (c) => { const h = holdingOf(c.id); return h && h.usd >= 1 ? w('span', 'w-hold', 'hold.badge|You hold {n}', { n: usd(Math.round(h.usd)) }) : ''; };
export const crumbs = (l) => `<nav class="w-crumbs" ${at('aria-label', 'crumbs.label|Where you are')}>${each(l, ([s, to, v]) => (to == null ? `<span aria-current="page">${s.includes('|') ? esc(t(s, v)) : esc(s)}</span>` : `<a href="${href(to)}">${s.includes('|') ? esc(t(s, v)) : esc(s)}</a>${ico('right')}`))}</nav>`;
export { price, pct, big, int, share, usd, nm };
export const sheetsTotal = SHEETS;
/** 45 to 55 of 100 dollars on one side is called even */
export const leanOf = (x) => (x == null ? null : x >= .55 ? { k: 'long', n: x } : x <= .45 ? { k: 'short', n: 1 - x } : { k: 'even', n: Math.max(x, 1 - x) });
export const leanChip = (x, c = '') => { const l = leanOf(x); return l ? `<span class="${cls('w-lean', 'is-' + l.k, c)}">${l.k === 'even' ? ico('half') : ico(l.k === 'long' ? 'up' : 'down')}${esc(l.k === 'even' ? t('lean.even|Even') : l.k === 'long' ? t('lean.long|{n} long', { n: share(l.n * 100) }) : t('lean.short|{n} short', { n: share(l.n * 100) }))}</span>` : ''; };
/** the same beside a coin's name on the category pages. A lean on less than a million dollars says nothing, so it is left out */
export const leanTag = (c) => { const x = S.route.name === 'c' && !c.stock && !c.pegged ? whaleOf(c) : null, l = x && x.sum >= 1e6 ? leanOf(x.lean) : null; if (!l) return ''; const s = l.k === 'even' ? t('lean.even|Even') : l.k === 'long' ? t('lean.long|{n} long', { n: share(l.n * 100) }) : t('lean.short|{n} short', { n: share(l.n * 100) }); return `<em class="w-tile__lean is-${l.k}" role="img" ${at('aria-label', 'lean.say|Whales in its perps: {s}, {n} in all', { s, n: big(x.sum) })} title="${esc(t('lean.say|Whales in its perps: {s}, {n} in all', { s, n: big(x.sum) }))}">${ico('whale')}${esc(s)}</em>`; };
