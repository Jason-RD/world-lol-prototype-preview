// What the store remembers, the one listener of the page, and the part that redraws. No framework: strings in, the smallest change to the page out.
import { byId, SLUGS } from './data.js';
export const inPage = typeof document !== 'undefined';
export const DEFAULTS = () => ({ who: 'new', restricted:false, display:0, gateCase:0,declines:{},market:{},lwin:0,pad:0,stage:0,lstake:0,guide:0,scan:0,scoped:0,record:0,underMedian:false,eraIndex:0,invite:false,poolAmt:null,queueAmt:null,released:null,feesPaid:null,times:{}, payPlan:{}, splitDraft:null, heldCart:null, watch:[], theme: '', amt: 25, chain: 'all', lens: '', kind: 'holder', cart: [], later: [], recent: [], saved: [], layout: {}, own: [], wallet: null, orders: [], slow: [], lol: null, pay: 'usdc-solana', mode: 'now', wait: 0, turtle: { slices: 4, every: 15, skip: 5 }, fox: { slices: 4, every: 15, back: 20, cap: 1.5 }, slip: 'auto', land: {}, dest: {}, batch: false, gasless: false, into: '', t0: 0, skew: 0, trap: null, seq: 1051, checks: {}, old: 0, paused: 0, down: 0, perp: null });
export const S = Object.assign(DEFAULTS(), { route: { name: 'home', args: [], q: {} }, over: null, fresh: null, live: '', find: null });
const KEEP = Object.keys(DEFAULTS()), BOX = 'world-lol-demo-r4';
let quiet = false; export const setQuiet = (x) => { quiet = x; };
export function save() { if (!inPage || quiet) return; try { localStorage.setItem(BOX, JSON.stringify(Object.fromEntries(KEEP.map((k) => [k, S[k]])))); } catch { /* a private window keeps nothing */ } }
export function restore() { try { const x = JSON.parse(localStorage.getItem(BOX) || 'null'); if (x) for (const k of KEEP) if (k in x) S[k] = x[k]; S.cart = S.cart.filter((l) => byId[l.id]?.sale); S.later = (S.later || []).filter((l) => byId[l.id]); S.recent = S.recent.filter((i) => byId[i]); } catch { /* start fresh */ } }
export function forget() { try { localStorage.removeItem(BOX); } catch { /* nothing kept */ } }

// ---- actions, parts and pages. A page that is not in the first load brings its own actions when it arrives
export const ACT = {}, ISL = {}, VIEW = {}, OVER = {};
/** act name before the dot or page name, and the file that holds it */
export const FILE = { qv: 'quick', rows: 'rows', demo: 'demo', wal: 'demo', pf: 'yours', sell: 'yours', swap: 'yours', reb: 'yours', wals: 'yours', ord: 'pay', sig: 'pay', slow: 'pay', mode: 'pay', co: 'checkout', cart: 'cart', coin: 'coin', br: 'browse', lol: 'lol', more: 'more', pp: 'paper', px: 'perp', ph: 'perps', pt: 'ptok', wh: 'extra' };
export const PAGE = {desk:'desk',wallet:'intel',research:'research', guide:'guides',launch:'launch',ledger:'ledger', c: 'browse', row: 'browse', all: 'browse', search: 'browse', coin: 'coin', cart: 'cart', checkout: 'checkout', order: 'pay', portfolio: 'yours', sell: 'yours', swap: 'yours', rebalance: 'yours', orders: 'yours', slow: 'pay', wallets: 'yours', lol: 'lol', how: 'more', fees: 'more', safety: 'more', help: 'more', settings: 'more', perps: 'perps', perp: 'perp', ppos: 'perps', pfund: 'perps', prew: 'perps', pwhales: 'perps', ptoks: 'ptok', ptok: 'ptok' };
export const LAYER = { csv: 'yours', quick: 'quick', wallet: 'demo', people: 'demo', arrange: 'rows', build: 'rows', sheet: 'cart', sign: 'pay', tx: 'pay', approve: 'paper', pclose: 'perp', pedit: 'perp', pticket: 'perp', pmarkets: 'perp', psettings: 'perps', land: 'cart' };
/** a file that stands on others: the money pages all share one quote, one signing window and one order; the perps pages share one paper account. Every later page needs the second style sheet */
const DEP = { 'js/desk':['js/shop','css/perps'], 'js/market':['data/valuation'], 'js/quick':['data/valuation'], 'js/discovery':['js/market'], 'js/ptok':['js/paper','js/simulator'], 'js/intel':['js/shop','data/addr'], 'js/demo':['js/personal','js/market'], 'js/shop':['js/pay','js/personal'], 'js/browse':['js/shop','js/market'], 'js/research':['js/market'], 'js/coin':['data/valuation','js/shop','js/guides'],  'js/checkout': ['js/shop','js/pay'], 'js/yours': ['js/shop','js/pay'], 'js/lol': ['js/pay'], 'js/cart': ['js/shop','js/pay'], 'js/more': ['js/pay'], 'js/paper': ['js/shop','js/pay', 'css/perps', 'data/perps'], 'js/perps': ['js/paper', 'data/whales','js/simulator'], 'js/perp': ['js/paper'] };
const got = new Map();
/** a script, a file of data or a style sheet of the store, once: 'js/coin', 'data/lines-m', 'data/k3', 'css/later' */
export function need(path) {
  if (!inPage) return Promise.resolve(); if (got.has(path)) return got.get(path); const first = [...(path.startsWith('js/') ? ['css/later'] : []), ...(DEP[path] || [])];
  const p = Promise.all([...first.map(need),...(path==='js/shop'?[need('data/ptok').catch(()=>null)]:[])]).then(() => new Promise((ok, no) => { const css = path.startsWith('css/'), el = document.createElement(css ? 'link' : 'script'); el.onload = ok; el.onerror = () => { got.delete(path); el.remove(); no(new Error('could not load ' + path)); }; if (css) { el.rel = 'stylesheet'; el.href = root(path + '.css'); } else el.src = root(path + '.js'); document.head.append(el); }));
  p.catch(() => got.delete(path)); got.set(path, p); return p;
}
export const have = (path) => got.set(path, Promise.resolve());
let ROOT = ''; export const setRoot = (r) => { ROOT = r; }; export const root = (p) => ROOT + p;
const asked = new Set();
/** a file of prices is asked for once, and when it is here the page draws again once, however many rows wait for it. Only the parts that show it are drawn. whole: something outside those parts waits for it too */
const ask = (path, whole) => { if (!inPage || asked.has(path)) return; asked.add(path); need(path).then(() => draw(whole), () => asked.delete(path)); };
/** the lines of a span, or one of the smaller files. true: it is here already. A day and a week of the coins on our shelves come with the first load, those of the others a moment later */
const LATER = { m: ['m', 'lines-m'], y: ['y', 'lines-y'], addr: ['addr', 'addr'], rooms: ['rooms', 'rooms'], perps: ['perps', 'perps'], whales: ['whales', 'whales'], ptok: ['ptok', 'ptok'] };
export function lines(span, c) { const W = globalThis.WD, f = LATER[span] || (c && !W.l0?.[c.id] ? ['l1', 'lines-1'] : null); if (!f || W[f[0]]) return true; ask('data/' + f[1], f[0] === 'addr' || f[0] === 'rooms'); return false; }
/** which files of lines are here: a part that shows lines redraws when this changes */
export const linesHere = () => { const W = globalThis.WD; return (W.l1 ? 1 : 0) + (W.m ? 2 : 0) + (W.y ? 4 : 0) + (W.ptok ? 8 : 0); };
export function pack(c) { if (!c.pack) return false; if (globalThis.WD['k' + c.pack]) return true; ask('data/k' + c.pack); return false; }

export async function run(name, arg, el, ev) {
 if(['who','wal.off','demo.reset'].includes(name))globalThis.SH?.resetConsent();
 if(name==='addUsd'&&S.over?.name==='quick')S.over=null;

  if(['add','addUsd','direct','pt.buy'].includes(name)&&byId[String(arg).split(':')[0]]?.pt){
 await need('js/shop');if(globalThis.SH.ask(name,arg)){draw();return}
}
  if(name==='who'&&!globalThis.P13)await need('js/personal');
  let f = ACT[name]; if (!f) { const file = FILE[name.split('.')[0]]; if (file) { await need('js/' + file); f = ACT[name]; } }
  if (!f) { console.error('dead control: ' + name); return; }
  if(name==='lens'&&arg==='memes')await need('js/market'); const r = f(arg, el, ev); if (r && r.then) await r; if (r !== false) { save(); draw(); }
}

/** a part that is compared by what it shows: made at every drawing, put on the page only when it differs, so nothing that it depends on can be forgotten. The large ones (rows, lists, charts) carry a signature instead */
export const part = (name, f) => { ISL[name] = { sig: f, html: f }; };

// ---- moving between pages: everything after the # is the address
export const href = (to) => '#/' + to;
const UNDER = { tokens: 'ptoks', positions: 'ppos', fund: 'pfund', rewards: 'prew', whales: 'pwhales' };
export function parse(hash) {
  const [p, q] = (hash || '').replace(/^#\/?/, '').split('?'); let [name, ...args] = p.split('/').filter(Boolean).map(decodeURIComponent);
  // The desk owns one session through subroute transitions.
  if(name==='perp-tokens'||name==='perps'&&['desk','leaderboard'].includes(args[0])){
    const path=name==='perp-tokens'?p:args[0]==='leaderboard'?'perps/leaderboard':args[1]==='tokens'?'perps/tokens/'+(args[2]||'VOL'):'perps';
    return {name:'desk',path,args:[],q:{},tokens:path!=='perps'&&!path.includes('leaderboard')};
  }
  // /perps/ is a small shop of its own: /perps/BTC is a market, /perps/tokens/BULL a vault token
  if (name === 'coin' && args[0]?.startsWith('pt-')) { name = 'ptok'; args = [args[0].slice(3)]; } else if (name === 'coin' && args[0] === 'perp-usdc') name = 'pfund'; else if (name === 'perps' && args.length) { if (UNDER[args[0]]) { name = UNDER[args[0]]; args = args.slice(1); if (name === 'ptoks' && args.length) name = 'ptok'; } else name = 'perp'; }
  return { name: name || 'home', args, q: Object.fromEntries(new URLSearchParams(q || '')) };
}
const SCROLL = {}; let checkoutKey, nowAt = null, frame = 0, drawnRoute = '';
export async function goTo(hash, how = '') {
  const r = parse(hash); if(how==='back'||['cart','checkout'].includes(r.name)&&how==='stay')S.fresh=null;
 if(r.name==='checkout'&&S.invalid){r.name='cart';if(inPage)history.replaceState(history.state,'','#/cart')}
 if(r.name!=='cart')S.invalid=null;
  if(["perps","ptok","ptoks"].includes(r.name)&&!S.restricted)S.seenPT=true; const  file = PAGE[r.name]; if (nowAt != null && inPage) SCROLL[nowAt] = document.body.hasAttribute('data-docked')?document.querySelector('.wl').scrollTop:scrollY;
  if (file && !VIEW[r.name]) { document.documentElement.dataset.wait = '1'; try { await need('js/' + file); } finally { delete document.documentElement.dataset.wait; } }
  if (!VIEW[r.name]) { r.name = 'lost'; await need('js/more'); }
  if (r.name==='home' && (S.display||S.lens==='memes')) await need('js/market');
  if(r.name!=='checkout')delete S.beforeSplitMode;
 if(S.splitDraft&&S.route.name==='checkout'&&r.name!=='checkout'){
  if(r.name!=='order'&&S.cart.length)Object.assign(S,S.splitDraft);
  S.splitDraft=null
 }
 if(S.heldCart&&S.route.name==='checkout'&&r.name!=='checkout'){S.cart=S.heldCart;if(S.savedMode){S.mode=S.savedMode;delete S.savedMode}S.heldCart=null;S.payPlan={}}
  // A previous wallet or basket may have left the review pane at the footer.
  // Keep Back restoration for the same checkout, never for a different one.
  if (r.name === 'checkout') {
    const key = JSON.stringify([S.who, S.cart]);
    if (key !== checkoutKey) delete SCROLL[hash];
    checkoutKey = key;
  }
  S.route = r; S.over = null; S.find = null; nowAt = hash; VIEW[r.name].enter?.(r); if (!VIEW[r.name]) await need('js/' + (PAGE[r.name] || 'more')); save(); draw(); if (inPage) delete document.documentElement.dataset.away; if (how !== 'stay') { const y = how === 'back' ? SCROLL[hash] || 0 : 0; (document.body.hasAttribute('data-docked')?document.querySelector('.wl'):window).scrollTo({ top: y, behavior: 'instant' }); }
}
export const visit = (to) => { if (location.hash === href(to)) goTo(href(to)); else location.hash = '/' + to; };

// ---- drawing
export function morph(a, html) { const T = document.createElement('template'); T.innerHTML = html; kids(a, T.content); }
const keyOf = (n) => (n.nodeType !== 1 ? '' : n.hasAttribute('data-k') ? (n.getAttribute('data-is') || '') + '/' + n.getAttribute('data-k') : n.id || '');   // several parts of one coin stand side by side, so the part is in the key
function kids(a, b) {
  if(!a.firstChild){if(b.firstChild)a.append(...b.childNodes);return}
  const by = new Map(); for (let n=a.firstElementChild;n;n=n.nextElementSibling){const k=keyOf(n);if(k)by.set(k,n)}let x=a.firstChild;
  for (let y = b.firstChild; y;) {
    const next = y.nextSibling, k = keyOf(y), m = k && by.get(k);
    if (m && m.nodeName === y.nodeName) { if (m === x) x = x.nextSibling; else a.insertBefore(m, x); same(m, y); by.delete(k); }
    else { while (x && keyOf(x) && !k) { const z = x.nextSibling; if (by.get(keyOf(x)) === x && hasKey(b, keyOf(x))) break; x.remove(); x = z; } if (!k && x && !keyOf(x) && x.nodeType === y.nodeType && x.nodeName === y.nodeName) { const c = x; x = x.nextSibling; same(c, y); } else a.insertBefore(y, x); }
    y = next;
  }
  while (x) { const z = x.nextSibling; x.remove(); x = z; }
}
const hasKey = (b, k) => [...b.childNodes].some((n) => keyOf(n) === k);
function same(a, b) {
  // A wallet replaces the content within the keyed row. Never diff thousands
  // of old SVG coordinates and table cells that belong to the previous wallet.
  if(S.look?.light && (a.dataset?.is==='row'||a.dataset?.is==='pulse')){
    a.replaceChildren(...b.childNodes);return
  }
  if(a.nodeName==="WL-SIGNALS" &&a.dataset.page===b.dataset.page)return;
  if(a.isEqualNode(b)&&!a.matches?.("input,select"))return;
  if (a.nodeType !== 1) { if (a.nodeValue !== b.nodeValue) a.nodeValue = b.nodeValue; return; }
  for(let i=0;i<b.attributes.length;i++){const {name,value}=b.attributes[i];if(a.getAttribute(name)!==value)a.setAttribute(name,value)}
  for (const { name } of [...a.attributes]) if (!b.hasAttribute(name) && name !== 'data-at' && !(name === 'open' && a.nodeName === 'DETAILS')) a.removeAttribute(name);
  if (a.nodeName === 'INPUT') { if (a !== document.activeElement && a.value !== b.value) a.value = b.value; if (a.checked !== b.checked) a.checked = b.checked; } else if (a.nodeName === 'SELECT') { kids(a, b); const v = b.querySelector('option[selected]')?.value ?? b.options[0]?.value; if (a.value !== v) a.value = v; return; } else if (a.nodeName === 'TEXTAREA') return;
  kids(a, b);
}
// late: nothing is redrawn under a row that is being dragged, it is made up for afterwards. own: the wallet and the chosen chains, which every part of a page may show
let late = false, own = '';
let walletKey=null;
export let drawEpoch=0,drawing=false;
export function draw(hard) {
  if (!inPage) return; if ('drag' in document.documentElement.dataset) { late = late || !!hard; return; } if (late) { hard = true; late = false; } if (!!globalThis.WD.down !== !!S.down) { globalThis.WD.down = S.down ? 1 : 0; hard = true; } const o = JSON.stringify([S.who, S.land, S.wallet?.money]); if (own !== o) { hard = hard || !!own; own = o; } const v = VIEW[S.route.name], main = document.getElementById('main'); if (!main || !v) return;
  drawing=true;drawEpoch++;const switched=!!S.look?.swap&&S.route.name==="home";if(S.look)S.look.swap=false;hard=hard||switched;if(S.look)S.look.light=switched&&innerWidth<720&&scrollY<100;
  globalThis.P13?.sync();const key=JSON.stringify([S.who,S.wallet?.accounts]),jump=S.route.name==='checkout'&&walletKey!==null&&key!==walletKey;
  walletKey=key;
  globalThis.WP?.choosePay?.();
  if(switched&&document.activeElement?.closest('#over'))document.activeElement.blur();const was = document.activeElement, home = was && was !== document.body ? was.closest('[data-is]') : null;
  const id = S.route.name + '/' + S.route.args.join('/') + (v.query ? JSON.stringify(S.route.q) : ''), whole = !v.isles || drawnRoute !== id || hard;
  if (whole) { const h = v.html(S.route); if (drawnRoute !== id) { main.innerHTML = h; drawnRoute = id; } else morph(main, h); document.title = v.title(S.route); }
  if(switched){const panel=document.getElementById('over');if(panel){panel.replaceChildren();panel._s=''}}
  if(document.body.dataset.page!==S.route.name)document.body.dataset.page=S.route.name; if (!S.find && was?.id === 'find') was.blur();   // a search that is closed keeps no word and no cursor
  for (const el of document.querySelectorAll('[data-is]')) { if (!el.isConnected) continue; const i = ISL[el.dataset.is]; if (!i) continue; const k = el.dataset.k, s = String(i.sig(k)); if (el._s !== s || (hard && !switched && !main.contains(el))) { if (!(whole && main.contains(el) && (switched||el._s === undefined) && !i.live)) morph(el, i.html(k)); el._s = s; } }
  // a control that was replaced hands the keyboard on to the one that took its place
  if (home && !was.isConnected && home.isConnected) (home.querySelector(`[data-act="${was.dataset.act}"]`) || [...home.querySelectorAll('button:not([disabled]), a[href]')].at(-1))?.focus({ preventScroll: true });
  drawing=false;if(S.look)S.look.light=false;for (const f of AFTER) f();
  if(jump){window.scrollTo(0,0);document.querySelector('.wl')?.scrollTo(0,0)}
}
export const AFTER = [];
export const soon = (f, ms) => { if (inPage) return setTimeout(() => { f(); save(); draw(); }, ms); return 0; };
export const slugOk = (s) => SLUGS.includes(s);
