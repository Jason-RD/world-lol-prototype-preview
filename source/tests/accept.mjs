// Jason's list of Round 4, line by line, pressed with a real mouse in the built store. node accept.mjs groups(comma) sizes  ; results in results/accept/<group>-<size>.json
import { mkdirSync as folder } from 'node:fs'; for (const d of ['accept', 'st', 'press', 'press2', 'defect', 'chk']) folder('results/' + d, { recursive: true });
import { createRequire } from 'node:module'; import fs from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright'), URL_ = process.env.URL_ || 'http://127.0.0.1:8160/index.html';
const [gs = '', ws = '1440,390'] = process.argv.slice(2), b = await chromium.launch(process.env.LOWMEM?{args:['--enable-low-end-device-mode','--disable-gpu','--js-flags=--max-old-space-size=160','--disable-background-networking','--disable-features=BackForwardCache']}:{} ); let bad = 0, all = 0;
const kit = async (w, name) => {
  const phone = w < 700, x = await b.newContext({ viewport: { width: w, height: phone ? 844 : 900 }, reducedMotion: 'reduce', hasTouch: phone, isMobile: phone, permissions: ['clipboard-read', 'clipboard-write'] }), p = await x.newPage(), out = [], errs = []; p.setDefaultTimeout(6000);
  p.on('pageerror', (e) => errs.push(String(e.stack).slice(0, 240))); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 200)); });
  const K = { p, w, phone, out, errs, wait: (n) => p.waitForTimeout(n),
    open: async (h, who) => { await p.goto('about:blank'); await p.goto(URL_ + h); await p.waitForFunction(() => document.documentElement.dataset.ready); if (who) { await p.evaluate((k) => W.run('who', k), who); await p.waitForTimeout(150); if (h) await p.evaluate((h) => { location.hash = h; }, h); } await p.waitForTimeout(500); },
    to: async (h) => { await p.evaluate((h) => { location.hash = h; }, h); await p.waitForTimeout(500); }, ev: (f, a) => p.evaluate(f, a),
    loc: (act, a, root = '') => p.locator(`${root} [data-act="${act}"]${a == null ? '' : `[data-a="${a}"]`}`.trim()).filter({ visible: true }).first(),
    tap: async (act, a, root) => { const l = K.loc(act, a, root); await l.scrollIntoViewIfNeeded(); await l.click(); await p.waitForTimeout(220); },
    css: async (s) => { const l = p.locator(s).filter({ visible: true }).first(); await l.scrollIntoViewIfNeeded(); await l.click(); await p.waitForTimeout(220); }, n: (s) => p.locator(s).filter({ visible: true }).count(),
    text: (s = 'main') => p.evaluate((s) => [...document.querySelectorAll(s)].filter((e) => e.getClientRects().length).map((e) => e.innerText).join(' ').replace(/\s+/g, ' '), s), cart: () => p.evaluate(() => W.S.cart.map((c) => c.id + ' $' + c.usd).join(', ')),
    ok: (id, line, how, v, saw = '') => { all++; if (!v) { bad++; console.log('BAD ', name, w, id, '|', line, '|', String(saw).slice(0, 220)); } out.push({ id, line, how, ok: !!v, saw: String(saw).slice(0, 260) }); },
    try: async (id, line, f) => { try { await f(); } catch (e) { K.ok(id, line, '', false, 'stopped: ' + String(e).split('\n').slice(0, 3).join(' ').slice(0, 260)); } },
    /** presses Open the wallet and Sign until nothing asks any more. Returns how many signatures were given */
    sign: async () => { let n = 0, idle = 0; for (let i = 0; i < 120 && idle < 6; i++) { const l = p.locator('#over [data-act="sig.next"]:not([disabled]), #over [data-act="sig.yes"]:not([disabled])').filter({ visible: true }).first(); if (await l.count()) { idle = 0; const a = await l.getAttribute('data-act').catch(() => null); try { await l.click({ timeout: 1500 }); if (a === 'sig.yes') n++; } catch { /* it was just redrawn */ } await p.waitForTimeout(250); } else { if (!(await p.locator('#over [data-act^="sig."]').count())) idle++; await p.waitForTimeout(200); } } return n; } };
  return K;
};
const { G } = await import('./accept-list.mjs'); Object.assign(G, (await import('./accept-list2.mjs')).G); Object.assign(G, (await import('./accept-list3.mjs')).G); const L = (gs ? gs.split(',') : Object.keys(G)).flatMap((g) => ws.split(',').map((w) => [g, +w])); let i = 0; const T0 = Date.now();
await Promise.all(Array.from({length: Math.max(1,Math.min(4,Number(process.env.WORKERS)||2))}).map(async () => { while (i < L.length) { const [g, w] = L[i++], K = await kit(w, g); try { await G[g](K); } catch (e) { K.ok(g, 'the group stopped', '', false, String(e.stack).slice(0, 400)); } K.ok(g + ' errors', 'No script error in this part', '', !K.errs.length, K.errs[0] || '0'); fs.writeFileSync(`results/accept/${g}-${w}.json`, JSON.stringify(K.out, null, 1)); await K.p.context().close(); } }));
console.log(all - bad, 'of', all, 'in', Math.round((Date.now() - T0) / 1000), 's'); await b.close();
