// The cart itself: adding, changing, undoing, and the tray that stays in reach. The full cart page and the checkout come later, in their own files.
import { byId, nm, usd, cents, lolText, leastOf } from './data.js';
import { S, ACT, href, need, draw, soon, inPage, part } from './state.js';
import { listingOn, sums, step, fit, split, maxOf, roomOn } from './money.js';
import { PACKS, CHAIN_CATS } from './rules.js';
import { t, w, at, ico, go, esc, each, cls, pile, lolPic } from './parts.js';
let quoting=false;
export function fullTotal(){
 if(!S.cart.length)return null;
 const pay=globalThis.WP;
 if(!pay?.order){
  if(inPage&&!quoting){quoting=true;need('js/pay').then(()=>draw(true)).finally(()=>{quoting=false})}
  return null;
 }
 pay.choosePay();return pay.order().total;
}
export function total(){const s=sums(S.cart,byId),final=fullTotal();return {...s,total:final??s.total,priced:final!=null}}
let clockId = 0;
export const fresh = (x) => { S.fresh = x; clearTimeout(clockId); clockId = soon(() => { S.fresh = null; }, 6000); };
/** l: [{ id, usd }]. A coin that is in the cart already gets the amount on top, up to the most one order may hold. anew: the lines of these coins start again (the worked examples) */
function add(l, el, anew) {
  const before = S.cart.map((x) => ({ ...x })), put = []; let full = 0, top = null; if (anew) S.cart = S.cart.filter((x) => !l.some((y) => y.id === x.id)); for (const { id, usd: n } of l) { const c = byId[id], k = c&&listingOn(c); if(c&&k&&k!==S.land?.[id]&&S.route.name==='c'&&CHAIN_CATS.includes(S.route.args[0])&&!S.cart.some(y=>y.id===id))S.land={...S.land,[id]:k}; if (!c || (c.pt&&(S.restricted||!globalThis.SH?.approved(c))) || !c.sale || c.stock || c.counsel || globalThis.WRank9.blocked(c)||S.declines?.[id]) continue; const x = S.cart.find((y) => y.id === id); if (!x && S.cart.length >= 20) { full = 1; continue; } const was = x ? x.usd : 0, now = fit(c, was + n); if (now <= was) { top = id; continue; } if (x) x.usd = now; else S.cart = [...S.cart, { id, usd: now }]; put.push({ id, usd: now - was }); }
  if (!put.length) { if (full) fresh({ note: t('tray.full|A cart takes 20 coins. Check out, or take one out first') }); else if (top) ACT.most(top); return; } const s = put.reduce((a, x) => a + x.usd, 0); fresh({ n: put.length, id: put[0].id, usd: s, back: before }); S.live = put.length === 1 ? t('live.added|{n} of {name} is in your cart', { n: usd(put[0].usd), name: nm(byId[put[0].id]) }) : t('live.added.n|{n} coins are in your cart, {sum}', { n: String(put.length), sum: usd(s) }); if (el) fly(put[0].id, el);
}
const set = (id, n) => { S.cart = S.cart.map((x) => (x.id === id ? { ...x, usd: n } : x)); };
Object.assign(ACT, {
  add: (id, el) => add([{ id, usd: S.amt }], el), check: (id) => { S.checking = id; soon(() => { S.checking = null; S.checks = { ...S.checks, [id]: 1 }; S.live = t('live.checked|The test sell of {name} went through. You can add it now', { name: nm(byId[id]) }); }, 1600); }, whynot: (id) => { const c = byId[id]; fresh({ note: c.stock || c.counsel ? t('whynot.stock|{sym} is view only until our lawyers have answered', { sym: c.sym }) : c.hp || c.fails || S.declines?.[id] ? t('whynot.hp|Our test sell of {sym} failed, so we don’t sell it', { sym: c.sym }) : !c.sale ? t('whynot.off|We can’t sell {sym} on our six chains today', { sym: c.sym }) : t('whynot.check|We will check {sym} before signing.', { sym: c.sym }) }); }, addMany: (l) => { if (Array.isArray(l)) add(l); }, addAnew: (l) => { if (Array.isArray(l)) add(l, null, 1); }, addUsd: (a, el) => { const [id, n] = a.split(':'); add([{ id, usd: +n }], el); }, pack: (id, el) => add(PACKS.find((p) => p.id === id).l().filter((c) => !S.cart.some((x) => x.id === c.id)).map((c) => ({ id: c.id, usd: S.amt })), el),
  up: (id) => { const x = S.cart.find((y) => y.id === id), n = x && step(byId[id], x.usd, true); if (n) set(id, n); }, less: (id) => { const x = S.cart.find((y) => y.id === id), n = x && step(byId[id], x.usd, false); if (n) set(id, n); }, least: (id) => { fresh({ note: t('tray.least|{n} is the least for {name}', { name: nm(byId[id]), n: usd(leastOf(byId[id])) }) }); }, most: (id) => { fresh({ note: t('tray.most|{name} takes {n} at most in one order', { name: nm(byId[id]), n: usd(maxOf(byId[id])) }) }); },
  drop: (id) => { const back = S.cart; S.cart = S.cart.filter((x) => x.id !== id); fresh({ gone: id, back }); S.live = t('live.gone|{name} is out of the cart', { name: nm(byId[id]) }); }, clear: () => { const back = S.cart; S.cart = []; fresh({ gone: 'all', back }); },
  undo: () => { if(S.fresh?.land)S.land=S.fresh.land;if (S.fresh?.back) S.cart = S.fresh.back; S.fresh = null; clearTimeout(clockId); S.live = t('live.undone|Undone'); }, amt: (n) => { S.amt = +n; }, even: () => { const l = S.cart.map((x) => ({ usd: x.usd, max: maxOf(byId[x.id]), min: leastOf(byId[x.id]) })), s = split(S.cart.reduce((a, x) => a + x.usd, 0), l, true); S.cart = S.cart.map((x, i) => ({ ...x, usd: s.usd[i] })); }, spend: (n) => { const l = S.cart.map((x) => ({ usd: x.usd, max: maxOf(byId[x.id]), min: leastOf(byId[x.id]) })), s = split(Math.max(l.reduce((a, x) => a + x.min, 0), Math.round(+n)), l, false); S.cart = S.cart.map((x, i) => ({ ...x, usd: s.usd[i] })); },
});
/** the picture of the coin travels to the cart, once, for a third of a second */
function fly(id, el) {
  if (!inPage || matchMedia('(prefers-reduced-motion: reduce)').matches) return; const from = (el.closest('[data-coin]') || el).querySelector('.w-coin') || el, a = from.getBoundingClientRect();
  requestAnimationFrame(() => setTimeout(() => { const to = document.querySelector('.w-tray .w-pile') || document.querySelector('.w-cartbtn'); if (!to || !a.width) return; const b = to.getBoundingClientRect(), g = from.cloneNode(true); g.className += ' w-flyer'; g.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`; document.querySelector('.wl').append(g); g.animate([{ transform: 'none' }, { transform: `translate(${(b.left - a.left) * .5}px,${Math.min(0, b.top - a.top) - 60}px) scale(1.1)`, offset: .45 }, { transform: `translate(${b.left - a.left}px,${b.top - a.top}px) scale(.7)`, opacity: .4 }], { duration: 420, easing: 'cubic-bezier(.3,.7,.4,1)' }).onfinish = () => g.remove(); }, 20));
}
/** the split bar: each coin's part of the cart in its own color */
export const mixBar = (l, c = '') => `<div class="w-mix${c ? ' ' + c : ''}" role="img" ${at('aria-label', 'mix.say|How the cart is split: {l}', { l: l.map((x) => (byId[x.id].pt?byId[x.id].name:byId[x.id].sym) + ' ' + Math.round(x.usd / l.reduce((a, y) => a + y.usd, 0) * 100) + '%').join(', ') })}>${each(l, (x) => `<i class="w-paint--${byId[x.id].paint}" style="flex:${x.usd}"><span>${esc(byId[x.id].sym)}</span></i>`)}</div>`;
export const chainsText = (s) => (S.cart.some((x) => !byId[x.id].bps) && s.n > 1 ? t('sum.items|{n} items, {m} {w}, one order', { n: String(s.n), m: String(s.chains.length), w: t(s.chains.length > 1 ? 'word.chains|chains' : 'word.chain|chain') }) : s.n === 1 ? t('sum.one|1 coin on {chain}', { chain: s.names[0] }) : s.chains.length === 1 ? t('sum.chain|{n} coins on {chain}', { n: String(s.n), chain: s.names[0] }) : t('sum.chains|{n} coins on {m} chains, one order', { n: String(s.n), m: String(s.chains.length) }));
const coinsText = (n) => t(n === 1 ? 'sum.n1|1 coin' : 'sum.n|{n} coins', { n: String(n) });
/** where the cart, the checkout or the trading stands on the page itself. Only the line with Undo comes up there, for its six seconds */
const BARE = ['cart', 'checkout', 'order', 'sell', 'swap', 'rebalance', 'perps', 'perp', 'ppos', 'pfund'];
export function tray() {
  if(S.route.name==='portfolio'&&inPage&&innerWidth<720)return '';
  if(S.route.name==='checkout')return '';
  const f = S.fresh, s = total(), bare = BARE.includes(S.route.name); if (S.over?.name === 'sheet' || (bare ? !f : !s.n && !f)) return '';
  const note = !f ? '' : f.note ? esc(f.note) : f.gone === 'all' ? esc(t('tray.cleared|The cart is empty')) : f.gone ? esc(t('tray.gone|{name} is out', { name: nm(byId[f.gone]) })) : f.n > 1 ? esc(t('tray.added.n|{n} coins added, {sum}', { n: String(f.n), sum: usd(f.usd) })) : esc(t('tray.added|{sum} of {name} added', { sum: usd(f.usd), name: nm(byId[f.id]) }));
  return `<aside class="${cls('w-tray', f && 'is-fresh', bare && 'w-tray--note')}" data-testid="cart-tray" ${at('aria-label', 'tray.label|Your cart')}>${f ? `<p class="w-tray__new" role="status">${ico(f.note ? 'info' : f.gone ? 'trash' : 'check')}<span>${note}</span>${f.back ? `<button type="button" ${go('undo')}>${w('span', '', 'tray.undo|Undo')}</button>` : ''}</p>` : ''}${s.n && !bare ? `${mixBar(S.cart, 'w-mix--tray')}<div class="w-tray__row"><button type="button" class="w-tray__open" ${go('cart.sheet')} aria-haspopup="dialog" ${at('aria-label', 'tray.open|{sum} {text}. Look into the cart', { sum: cents(s.total), text: chainsText(s) })}>${pile([...S.cart].reverse().map((x) => byId[x.id]), 40, 4)}<span class="w-tray__sum"><b>${cents(s.total)}</b> <small class="w-tray__long">${esc(chainsText(s))} · ${s.priced?'costs included':'network cost not in yet'}</small><small class="w-tray__short">${s.priced?'Costs included':'+ network'}</small></span></button><span class="w-tray__lol">${lolPic(24)}<span><b>+${lolText(s.lol)}</b>${w('small', '', 'tray.lol|est. LOL')}</span></span><a class="w-btn w-btn--main" href="${href('checkout')}">${w('span', '', 'tray.go|Check out')}</a></div>` : ''}</aside>`;
}
part('tray', tray);
