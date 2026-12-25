// The start: read what the browser remembers, listen once, draw.
import * as api from './api.js';
import { sprite } from './icons.js';
import { keys as findKeys, openFind } from './search.js';
import { pickFilter, LOOK } from './rows.js';
import { AFTER, DEFAULTS, S, ACT, run, draw, save, restore, forget, goTo, setRoot } from './state.js';
import { look } from './shell.js';
globalThis.W = api; if('scrollRestoration' in history)history.scrollRestoration='manual';
const B = document.body.dataset; setRoot(B.root || ''); if (!document.querySelector('.w-sprite')) document.body.insertAdjacentHTML('afterbegin', sprite());
ACT['addMany.ex'] = () => ACT.addMany([{ id: 'solana', usd: 50 }, { id: 'ethereum', usd: 50 }]);
ACT['addMany.lol'] = () => ACT.addAnew([{ id: 'solana', usd: 100 }, { id: 'shiba-inu', usd: 100 }]);
ACT['demo.reset'] = () => { ACT['co.clearGate']?.(); delete S.demoFailed;delete S.practiceSource;forget(); Object.assign(S, DEFAULTS(), { fresh: null, over: null, live: '' }); LOOK.open = {}; look(); };
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]'); if (LOOK.menu && !e.target.closest('.w-menu') && el?.dataset.act !== 'row.menu') { LOOK.menu = null; draw(); }
  if (el) { if (el.disabled) return; if (el.tagName !== 'A') e.preventDefault(); run(el.dataset.act, el.dataset.a, el, e); return; }
  if (e.target.dataset?.close) { run('close'); return; } const a = e.target.closest('a[href^="#/"]'); if (a && location.hash === a.getAttribute('href')) goTo(location.hash);
  if (S.find && !e.target.closest('.w-head__search')) { S.find = null; draw(); }
});
document.addEventListener('change', (e) => { const n = e.target.dataset.on, i = e.target.dataset.in; if (i && ACT[i + '.end']) { run(i + '.end', e.target.value, e.target, e); return; } if (!n) return; if (n.startsWith('filter:')) { pickFilter(n.split(':').slice(1), e.target.value); save(); draw(); } else { const [a, x] = n.split(':'), v = e.target.type === 'checkbox' ? (e.target.checked ? '1' : '') : e.target.value; run(a, x ? x + ':' + v : v, e.target, e); } });
document.addEventListener('input', (e) => { const n = e.target.dataset.in; if (n === 'find') { if(!e.target.value.trim()&&!e.isComposing)ACT['find.close']();else openFind(e.target.value);draw(); } else if (n) run(n, e.target.value, e.target, e); });
document.addEventListener('focusin', (e) => { if (e.target.id === 'find') { if (!S.find) { openFind(e.target.value); draw(); } } else if (S.find && !e.target.closest('.w-head__search')) { S.find = null; draw(); }
  // in a row that slides, what the Tab key reaches stands clear of the arrows at both ends
  const tr = e.target.closest?.('[data-slide]'); if (tr && e.target.matches(':focus-visible')) { const r = (e.target.closest('.w-tile, .w-pack') || e.target).getBoundingClientRect(), b = tr.getBoundingClientRect(), l = b.left + 64, z = b.right - 64; tr.scrollLeft += r.left < l ? r.left - l : r.right > z ? Math.min(r.right - z, r.left - l) : 0; ends(tr); }
});
document.addEventListener('submit', (e) => { if (e.target.dataset.form) e.preventDefault(); if (e.target.dataset.enter) run(e.target.dataset.enter, null, e.target, e); });
/** the menu of a row closes, and the keyboard goes back to its button */
function shutMenu(back) { const k = LOOK.menu; LOOK.menu = null; draw(); if (back) document.querySelector(`[data-act="row.menu"][data-a="${k}"]`)?.focus({ preventScroll: true }); }
document.addEventListener('keydown', (e) => {
  if(e.key==='Escape'&&!e.isComposing&&(S.find||e.target.id==='find')){e.preventDefault();ACT['find.close']();draw();return;}
  if (e.target.id === 'find') { if (findKeys(e)) draw(); return; }
  const menu = e.target.closest?.('.w-menu');
  if (menu && /^(Arrow(Up|Down)|Home|End|Tab)$/.test(e.key)) { if (e.key === 'Tab') { shutMenu(); return; } e.preventDefault(); const l = [...menu.querySelectorAll('button:not([disabled])')], i = l.indexOf(e.target); (e.key === 'Home' ? l[0] : e.key === 'End' ? l.at(-1) : l[(i + (e.key === 'ArrowDown' ? 1 : l.length - 1)) % l.length])?.focus(); return; }
  if (e.key === 'Escape') { if (LOOK.menu) shutMenu(1); else if (S.over) run('close'); return; }
  if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) && !e.metaKey && !e.ctrlKey) { e.preventDefault(); document.getElementById('find')?.focus(); return; }
  if (e.target.dataset?.grip && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) { e.preventDefault(); const k = e.target.dataset.grip; run(e.key === 'ArrowUp' ? 'row.up' : 'row.down', k).then(() => setTimeout(() => document.querySelector(`[data-grip="${k}"]`)?.focus({ preventScroll: true }), 40)); return; }
  if (e.key === 'Tab' && S.over) { const l = [...document.querySelectorAll('#over :is(a[href], button:not([disabled]), input, select, textarea, summary, [tabindex="0"])')].filter((x) => x.getClientRects().length && x.tabIndex >= 0); if (!l.length) return; const i = l.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); l.at(-1).focus(); } else if (!e.shiftKey && (i === l.length - 1 || i < 0)) { e.preventDefault(); l[0].focus(); } }
});
// a row is picked up by its grip; the file that moves rows comes with the first touch
document.addEventListener('pointerdown', (e) => { const g = e.target.closest?.('[data-grip]'); if (g && e.button === 0) { const x = { k: g.dataset.grip, id: e.pointerId, x: e.clientX, y: e.clientY, type: e.pointerType }; e.preventDefault(); api.need('js/rows').then(() => ACT['rows.lift'](x)); } });
// A fresh page can move a card underneath a stationary pointer. Only a real
// mouse move on its chart should open a preview over the next interaction.
document.addEventListener('pointermove', (e) => {
 if(e.pointerType!=='mouse'||e.buttons||innerWidth<720)return;
 const l=e.target.closest('[data-look]');
 if(l)api.need('js/quick').then(()=>ACT['qv.hover'](l,e));
 if(e.target.closest('[data-grip]'))api.need('js/rows');
},{passive:true});
addEventListener('hashchange', () => goTo(location.hash, back ? 'back' : '')); let back = false; addEventListener('popstate', () => { back = true; setTimeout(() => { back = false; }, 50); });
document.addEventListener('visibilitychange', () => save());
// a row knows whether there is more to the left or to the right, so no arrow stands there without a use
const ends = (x) => { const r = x.scrollWidth - x.clientWidth; x.parentElement.dataset.at = r < 8 ? 'fit' : x.scrollLeft < 8 ? 'start' : x.scrollLeft > r - 8 ? 'end' : 'mid'; };
document.addEventListener('scroll', (e) => { if (e.target.dataset?.slide) ends(e.target); }, { capture: true, passive: true });
const allEnds = () => document.querySelectorAll('[data-slide]').forEach(ends); addEventListener('resize', allEnds); addEventListener('load', allEnds);
document.addEventListener('pointerover', (e) => { const x = e.target.closest?.('[data-slides]')?.querySelector('[data-slide]'); if (x) ends(x); });
AFTER.push(() => document.querySelectorAll('[data-slides]:not([data-at]) > [data-slide]').forEach(ends));
// a column that stays in sight beside a long page: when it is taller than the window it stays with its lower end in sight, where the button is
const keep = () => document.querySelectorAll('.w-ck__side, .w-cp__side').forEach((e) => { e.style.top = ''; const c = getComputedStyle(e); if (c.position === 'sticky') e.style.top = Math.min(parseFloat(c.top) || 0, innerHeight - e.offsetHeight - 16) + 'px'; }); AFTER.push(keep); addEventListener('resize', keep);
// the category bar brings the open category into sight, once for each page
let barAt = ''; AFTER.push(() => { const a = document.querySelector('.w-aisles [aria-current]'), k = a?.getAttribute('href') || ''; if (k === barAt) return; barAt = k; const b = a?.parentElement; if (b) b.scrollLeft = Math.max(0, a.offsetLeft - (b.clientWidth - a.offsetWidth) / 2); });
const start = B.start ? JSON.parse(B.start) : null;
if (!start) restore(); else { api.setQuiet(true); Object.assign(S, start.s || {}); if (start.who) { ACT.who(start.who); Object.assign(S, start.s || {}); } }
look();
goTo(start?.at && !location.hash ? '#/' + start.at : location.hash || '#/', 'stay').then(async () => { document.documentElement.dataset.ready = '1'; allEnds(); requestAnimationFrame(()=>api.need('js/shop').then(()=>draw(true))); if (!start) setTimeout(() => { api.need('css/later'); api.lines('d', { id: '' }); if (Object.keys(S.land).length) api.lines('rooms'); }, 400); for (const [n, a] of start?.do || []) await run(n, a, document.body); if (start) document.documentElement.dataset.done = '1'; });
export { api };

// Use the actual dock rectangle, including the device inset and wrapped copy.
function measureDock(){
 const body=document.body,bar=document.querySelector('.w-cobar');
 const pay=['cart','checkout'].includes(S.route.name)&&bar?.offsetHeight;
 const dock=S.route.name==='portfolio'?document.querySelector('.w-tray'):pay&&bar;
 const was=body.hasAttribute('data-docked');
 if(!was&&!dock)return;
 const frame=document.querySelector('.wl'),y=was?frame.scrollTop:scrollY;
 if(dock)body.style.setProperty('--dock',Math.ceil(parseFloat(getComputedStyle(dock).bottom)+dock.offsetHeight+10)+'px');
 if(was!==!!dock){body.toggleAttribute('data-docked',!!dock);(dock?frame:window).scrollTo(0,y)}
}
AFTER.push(measureDock);
addEventListener('resize',measureDock);
document.fonts.ready.then(measureDock);

matchMedia('(max-width:719px)').addEventListener('change',()=>{if(S.route.name==='portfolio')draw(true)});
// Learn more on tap or Enter. Hold or use Space for a quick preview.
// Cancel on movement so swiping the rail never opens the sheet.
let peekTouch;
function clearPeek(){if(peekTouch)clearTimeout(peekTouch.timer);peekTouch=null}
document.addEventListener('touchstart',e=>{
 clearPeek();
 const a=e.target.closest?.('a.w-tile__look[data-look]');
 if(!a||e.touches.length!==1)return;
 const t=e.touches[0];
 peekTouch={x:t.clientX,y:t.clientY,a,timer:setTimeout(()=>{
  if(!a.isConnected)return;
  peekTouch.shown=true;run('qv.open',a.dataset.look,a)
 },500)};
},{passive:true});
document.addEventListener('touchmove',e=>{
 const t=e.touches[0];
 if(peekTouch&&!peekTouch.shown&&(!t||Math.hypot(t.clientX-peekTouch.x,t.clientY-peekTouch.y)>9))clearPeek()
},{passive:true});
document.addEventListener('touchcancel',clearPeek);
document.addEventListener('touchend',e=>{if(peekTouch?.shown&&e.cancelable)e.preventDefault();clearPeek()},{passive:false});
document.addEventListener('contextmenu',e=>{if(e.target.closest?.('a.w-tile__look'))e.preventDefault()});
document.addEventListener('keydown',e=>{
 const a=e.target.closest?.('a.w-tile__look[data-look]');
 if(a&&e.key===' '&&!e.repeat){e.preventDefault();run('qv.open',a.dataset.look,a)}
});
