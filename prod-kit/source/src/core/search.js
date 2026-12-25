// Search: a ticker, a name, a contract address, a category, a chain, or a whole shopping list ("sol 100, eth, wif 25"). It answers while you type.
import { ptoks, coins, byId, CHAIN, big, exact, lolText } from './data.js';
import { S, ACT, ISL, href, visit, inPage, lines, linesHere } from './state.js';
import { t, w, at, ico, go, esc, each, pic, pill, price, names, usd, int, cls, SPAN, actIsle, chainPic, lolPic } from './parts.js';
import { spark, spanFor, changeOf } from './chart.js';
import { catOf, allOf, RULES } from './rules.js';
import { fit, maxOf, sums } from './money.js';
import { whyOff } from './safety.js';
export const ALIAS = { wbtc: 'bitcoin', xbt: 'bitcoin', 'wrapped bitcoin': 'bitcoin', weth: 'ethereum', 'wrapped ether': 'ethereum', ether: 'ethereum', wsol: 'solana', 'wrapped sol': 'solana', fart: 'fartcoin', gold: 'tether-gold', matic: 'polygon-ecosystem-token', polygon: 'polygon-ecosystem-token', ton: 'the-open-network', toncoin: 'the-open-network', rndr: 'render-token', mkr: 'sky', maker: 'sky', fetch: 'fetch-ai', 'fetch.ai': 'fetch-ai', binance: 'binancecoin', 'binance coin': 'binancecoin', doggo: 'dogwifcoin' };
export const norm = (s) => (s || '').trim().replace(/^\$/, '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
const near = (a, b) => { if (Math.abs(a.length - b.length) > 1) return false; let i = 0, j = 0, d = 0; while (i < a.length && j < b.length) { if (a[i] === b[j]) { i++; j++; continue; } if (++d > 1) return false; if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; } } return d + (a.length - i) + (b.length - j) <= 1; };
export const isAddress = (q) => /^0x[0-9a-f]{40}$/i.test(q.trim()) || (/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(q.trim()) && /\d/.test(q));
export function match(c, q) {
  if (!q) return 0; if (q.length > 31 && globalThis.WD.addr?.[c.id]?.some((a) => a && a.toLowerCase() === q)) return 2000;
  const s = norm(c.sym), n = norm(c.name), o = norm(c.alt || ''), words = n.split(/[^a-z0-9\u4e00-\u9fff]+/).filter(Boolean);
  if (s === q) return 1000; if (n === q || o === q) return 900; if (ALIAS[q] === c.id) return 1100; if (q.length >= 2 && s.startsWith(q)) return 600; if (q.length >= 2 && n.startsWith(q)) return 500; if (q.length >= 2 && words.some((x) => x.startsWith(q))) return 400;
  if (q.length >= 3 && (s.includes(q) || n.includes(q))) return 200; if (q.length >= 4 && (near(s, q) || near(n, q))) return 150; return 0;
}
/** the exact match first, then what is for sale, then size. Weak matches go when three good ones are there */
export function find(raw) {
  const q = norm(raw); if(q==='hedge')return ptoks.filter(c=>c.sym==='VOL'&&c.sale&&!S.restricted);
 if(!S.restricted&&q){
 const l=ptoks.filter(c=>c.sale&&(norm(c.sym)===q||norm(c.name).includes(q)&&q.length>=4&&/long|short|×/.test(q)));
 if(l.length)return l
 }
 if (isAddress(raw)) lines('addr'); let l = coins.map((c) => ({ c, m: match(c, q) })).filter((x) => x.m).sort((a, b) => (b.m >= 850) - (a.m >= 850) || (b.m >= 850 ? 0 : b.c.sale - a.c.sale) || (b.m >= 850 ? (b.c.sale - a.c.sale) || b.m - a.m : b.m - a.m) || (b.c.mcap ?? -1) - (a.c.mcap ?? -1));
  const good = l.filter((x) => x.m >= 400); if (good.length >= 3 || good[0]?.m >= 850) l = good; return l.map((x) => x.c);
}
const WORDS = { 'blue-chips': 'blue chips,blue chip,bluechips', memes: 'meme,memes,memecoins,meme coins', 'layer-1': 'l1,layer 1,layer 1s', 'layer-2': 'l2,layer 2,rollup', defi: 'defi', dex: 'dex,dexs,exchanges', 'perp-dexs': 'perp dex,perp dexs,perp exchanges', lending: 'lending,lend,borrow', ai: 'ai,ai coins', 'ai-agents': 'agents,ai agents', rwa: 'rwa,rwas,real world assets,treasuries', stablecoins: 'stable,stables,stablecoin,stablecoins,dollar', gaming: 'gaming,games,game,nft,nfts', depin: 'depin', infrastructure: 'infra,infrastructure,oracle,oracles', stocks: 'stocks,stock,equities', 'solana-memes': 'solana memes' };
const DOOR = {}; for (const [k, v] of Object.entries(WORDS)) for (const x of v.split(',')) DOOR[x] = 'c/' + k; for (const [k, v] of Object.entries(CHAIN)) if (k !== 'arbitrum') { DOOR[v.toLowerCase()] ??= 'c/' + k; DOOR[k] ??= 'c/' + k; } for (const x of ['perp', 'perps', 'perpetuals', 'futures', 'leverage']) DOOR[x] = 'perps'; for (const x of ['perp tokens', 'leveraged tokens', 'bull', 'bear', 'ibull', 'ibear', 'ivol', 'vol', 'eacchype']) DOOR[x] ??= 'perps/tokens'; DOOR.whales = 'perps/whales'; DOOR.whale = 'perps/whales'; DOOR.lol = 'lol'; DOOR.fees = 'fees'; DOOR.orders = 'orders'; DOOR.wallet = 'wallets';
export const door = (q) => S.restricted&&DOOR[norm(q)]==='perps/tokens'?null:DOOR[norm(q)] || null;
const doorName = (to) => (to === 'lol' ? t('door.lol|What LOL is') : to === 'fees' ? t('door.fees|Fees') : to === 'orders' ? t('door.orders|Your orders') : to === 'wallets' ? t('door.wallets|Your wallets') : to === 'all' ? t('door.all|All coins') : to === 'perps' ? t('door.perps|Trade perps') : to === 'perps/tokens' ? t('row.ptoks|Perp Tokens') : to === 'perps/whales' ? t('row.whale|What whales are doing') : t('door.cat|Category: {cat}', { cat: t(catOf(to.slice(2))[0]) }));
export { doorName };
/** a typed or pasted list: null when it is not one. Each word gives { word, c, usd, kind: ok | off | none } */
export function listOf(q, min = 2) {
  const parts = q.split(/[,;+\n]+/).map((x) => x.trim()).filter(Boolean); if (parts.length < min) return null; const seen = new Map(), out = [];
  for (const word of parts.slice(0, 20)) {
    const bits = word.split(/\s+/), i = bits.length > 1 ? bits.findIndex((x) => /^\$?\d+(\.\d+)?\$?$/.test(x)) : -1, n = i < 0 ? null : Math.round(+bits[i].replace(/\$/g, '')), name = i < 0 ? word : bits.filter((_, k) => k !== i).join(' '), top = find(name)[0], good = top && match(top, norm(name)) >= 400 ? top : null;
    if (!good) { out.push({ word: name, c: null, usd: 0, kind: 'none' }); continue; } if (seen.has(good.id)) { const x = seen.get(good.id); if (n && x.kind === 'ok') x.usd = Math.min(x.usd + n, maxOf(good)); continue; }
    const x = { word: name, c: good, kind: good.sale && !good.hp && !good.fails && !S.declines?.[good.id] ? 'ok' : 'off', usd: good.sale ? fit(good, n ?? S.amt) : 0 }; seen.set(good.id, x); out.push(x);
  }
  return out;
}
const row = (c, i, on, o = {}) => c.pt?`<li class="w-find__row" data-coin="${c.id}"><a href="#/perps/tokens/${c.sym}">${pic(c,40)}<b>${esc(c.name)}</b></a>${o.usd?usd(o.usd):actIsle(c.id,'w-act--find')}</li>`:`<li class="w-find__row${i === on ? ' is-on' : ''} w-paint--${c.paint}" id="fr-${i}" data-k="f-${c.id}" data-coin="${c.id}"><a href="${href('coin/' + c.id)}" tabindex="-1">${pic(c, 40, { on: c.home, now: 1 })}<span class="w-find__who">${names(c)}${c.on || c.stock ? '' : `<i class="w-tr__off">${ico('warn')}<em>${esc(whyOff(c))}</em></i>`}</span><span class="w-find__chart">${spark(c, spanFor(c, 'd'), { small: 1, top: 14, bot: 82, max: 25 })}</span><span class="w-find__px"><b>${esc(price(c.px))}</b>${pill(changeOf(c, spanFor(c, 'd')), t(SPAN[spanFor(c, 'd')]))}</span></a>${o.usd ? `<b class="w-find__usd">${usd(o.usd)}</b>` : actIsle(c.id, 'w-act--find')}</li>`;
/** what stands under the field. q '' : the coins looked at last, and the ways to use the field */
const addressRoute=q=>{let s=q.trim();return isAddress(s)||/^demo-(sol-demo-whale|wif-demo-whale|pump-demo-insider)$/i.test(s)?'wallet/'+(/^0x/i.test(s)?'ethereum/'+s.toLowerCase():'solana/'+s):''};
export function panel(q, on = 0) {
  const dest=addressRoute(q);
  if(dest)return `<a class="w-find__door" href="${href(dest)}">${ico('wallet')}<b>Open wallet · ${esc(q.trim().slice(0,9))}…${esc(q.trim().slice(-5))}</b>${ico('right')}</a><ul>${find(q).slice(0,6).map((c,i)=>row(c,i,on)).join('')}</ul>`;
  if (!q.trim()) {
    const rec = S.recent.slice(0, 4).map((i) => byId[i]).filter(Boolean), hot = allOf('hot').slice(0, rec.length ? 4 : 6);
    return `${rec.length ? w('h2', 'w-find__h', 'find.recent|You looked at') + `<ul>${each(rec, (c, i) => row(c, i, -1))}</ul>` : ''}${w('h2', 'w-find__h', 'find.hot|Most bought today')}<ul>${each(hot, (c, i) => row(c, 9 + i, -1))}</ul><p class="w-find__tip">${ico('list')}${w('span', '', 'find.tip|Type a list to add many at once: sol 100, eth, wif 25')}<button type="button" class="w-inline" ${go('find.try', 'sol 100, eth, wif 25')}>${w('span', '', 'find.try|Try it')}</button></p>`;
  }
  const L = listOf(q); if (L) {
    const ok = L.filter((x) => x.kind === 'ok'), sum = ok.reduce((a, x) => a + x.usd, 0), nc = new Set(ok.map((x) => x.c.home)).size, z = sums(ok.map((x) => ({ id: x.c.id, usd: x.usd })), byId);
    return `${w('h2', 'w-find__h', 'find.list|Your list')}<ul>${each(L, (x, i) => (x.c ? row(x.c, i, on, { usd: x.usd || null }) : `<li class="w-find__row w-find__row--none">${ico('info')}${w('span', '', 'find.list.no|We know no coin called “{word}”', { word: x.word })}</li>`))}</ul>${ok.length ? `<p class="w-find__bill"><span>${esc(t('bill.fee|Store fee'))} <b>${exact(z.fee)}</b></span><span>${lolPic(22)}<b>+${lolText(z.lol)} LOL</b> ${esc(t('find.est|estimated'))}</span></p><button type="button" class="w-btn w-btn--main w-btn--full" ${go('find.list')}>${ico('plus')}${w('span', '', ok.length === 1 ? 'find.list.one|Add 1 coin, {sum}' : nc === 1 ? 'find.list.add1|Add all {n}, {sum}' : 'find.list.add|Add all {n} on {m} chains, {sum}', { n: String(ok.length), m: String(nc), sum: usd(sum) })}</button>` : ''}`;
  }
  const l = find(q), to = door(q), top = l.slice(0, 7);
 if(top[0]?.pt)return `<ul>${row(top[0],0,on)}</ul><a href="#/perps/tokens" class="w-find__door">Perp Tokens ${ico('right')}</a><ul>${each(top.slice(1),(c,i)=>row(c,i+1,on))}</ul>`;
  return `${to ? `<a class="w-find__door" href="${href(to)}">${ico('shop')}<b>${esc(doorName(to))}</b>${ico('right')}</a>` : ''}${top.length ? `<ul>${each(top, (c, i) => row(c, i, on))}</ul><a class="w-find__all" href="${href('search?q=' + encodeURIComponent(q))}">${w('span', '', l.length === 1 ? 'find.all.1|Open the results page' : 'find.all|See all {n} results', { n: int(l.length) })}${ico('right')}</a>` : to ? '' : `<div class="w-find__none">${w('b', '', isAddress(q) ? 'find.none.addr|This address is not in our list' : 'find.none|No coin matches “{q}”', { q })}${w('p', '', isAddress(q) ? 'find.none.addr.t|We only sell coins whose contract we have checked. Make sure that the address is on one of our six chains.' : 'find.none.t|Try the ticker, the full name, or paste the contract address.')}</div>`}`;
}
export const field = () => { const q = S.find?.q ?? (S.route.name === 'search' ? S.route.q.q || '' : ''), open = !!S.find; return `<form class="w-search${open ? ' is-open' : ''}" role="search" data-form="find" data-testid="head-search"><button type="button" class="w-search__back" ${go('find.close')} ${at('aria-label', 'find.close|Close the search')}>${ico('left')}</button>${ico('search', 'w-search__i')}<input type="search" name="q" id="find" ${at('aria-label', 'find.label|Search coins, categories, addresses, or type a list')} ${at('placeholder', 'find.hint|Search, or type sol 100, eth, wif 25')} value="${esc(q)}" autocomplete="off" autocapitalize="off" spellcheck="false" role="combobox" aria-expanded="${open}" aria-controls="find-box" data-in="find">${q ? `<button type="button" class="w-search__x" ${go('find.clear')} ${at('aria-label', 'find.clear|Clear the search')}>${ico('x')}</button>` : '<kbd aria-hidden="true">/</kbd>'}</form>${open ? `<div class="w-find" id="find-box">${panel(q, S.find.on ?? 0)}</div>` : ''}`; };
ISL.find = { sig: () => JSON.stringify([S.find, !!globalThis.WD.addr, linesHere(), S.route.name === 'search' ? S.route.q.q : 0, S.recent[0], S.amt, S.who]), html: field };
export const openFind = (q) => { S.over=null; S.find = { q: q ?? S.find?.q ?? (S.route.name === 'search' ? S.route.q.q || '' : ''), on: 0 }; };
Object.assign(ACT, {
  'find.close': () => { S.find = null; S.over=null; if(inPage){const f=document.getElementById('find'); if(f)f.value='';document.activeElement?.blur?.()} }, 'find.clear': () => ACT['find.close'](), 'find.try': (q) => { S.find = { q, on: 0 }; if (inPage) setTimeout(() => { const f = document.getElementById('find'); f.value = q; f.focus(); }); },
  'find.list': () => { const ok = (listOf(S.find?.q || '') || []).filter((x) => x.kind === 'ok'); S.find = null; ACT.addMany(ok.map((x) => ({ id: x.c.id, usd: x.usd }))); if (inPage) { const f = document.getElementById('find'); f.value = ''; f.blur(); } },
});
/** the arrow keys, Enter and Escape inside the field */
export function keys(e) {
  if (!S.find) return false; const q = S.find.q, L = listOf(q), n = L ? 0 : Math.min(7, find(q).length);
  if (e.key === 'Escape') { ACT['find.close'](); return true; } if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && n) { S.find.on = ((S.find.on ?? 0) + (e.key === 'ArrowDown' ? 1 : n - 1)) % n; e.preventDefault(); return true; }
  if (e.key === 'Enter') { e.preventDefault(); if(addressRoute(q)&&!find(q).length){S.find=null;e.target.blur();visit(addressRoute(q));return true} if (L) { ACT['find.list'](); return true; } const c = find(q)[S.find.on ?? 0], to = door(q); S.find = null; e.target.blur(); if(c?.pt)visit('perps/tokens/'+c.sym);else if (to && !(c && match(c, norm(q)) >= 850)) visit(to); else if (c) visit('coin/' + c.id); else if (q.trim()) visit('search?q=' + encodeURIComponent(q)); return true; }
  return false;
}
export { cls, chainPic, big, RULES };
