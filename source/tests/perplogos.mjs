// The logo of every perp market on its own page: loaded, square, the picture of its own coin. node perplogos.mjs ; result in results/perplogos.json
import { mkdirSync as folder } from 'node:fs'; for (const d of ['accept', 'st', 'press', 'press2', 'defect', 'chk']) folder('results/' + d, { recursive: true });
import { createRequire } from 'node:module'; import fs from 'node:fs'; const { chromium } = createRequire(import.meta.url)('playwright');
const b = await chromium.launch(), bad = [], seen = new Set(); let n = 0, i = 0, ms = null, sheets = 0;
await Promise.all([0, 1, 2].map(async () => {
  const p = await (await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })).newPage(); let err = '';
  p.on('pageerror', (e) => { err = String(e).slice(0, 160); }); p.on('response', (r) => { if (r.status() >= 400) err = r.status() + ' ' + r.url().split('/').pop(); });
  await p.goto('http://127.0.0.1:8160/index.html#/perps/whales'); await p.waitForFunction(() => document.documentElement.dataset.ready && globalThis.WD?.perps); await p.waitForTimeout(300); await p.evaluate((l) => { globalThis.PLAN = l; }, JSON.parse(fs.readFileSync('../gen/logo-plan.json', 'utf8')).rest); ms ??= await p.evaluate(() => WD.perps.list.map((x) => x.m));
  while (i < ms.length) {
    const m = ms[i++]; err = '';
    const o = await p.evaluate(async (m) => {
      await W.goTo('#/perps/' + encodeURIComponent(m)); await new Promise((r) => setTimeout(r, 90)); const id = W.byId[WD.perps.list.find((x) => x.m === m).c].id;
      const e = [...document.querySelectorAll('main .w-coin')].find((q) => q.getClientRects().length && !q.closest('[data-is="pstrip"]')); if (!e) return { why: 'no logo on the page', id };
      const r = e.getBoundingClientRect(), square = Math.abs(r.width - r.height) < 1.5, im = e.querySelector('img');
      if (im) { if (!im.complete) await new Promise((q) => { im.onload = im.onerror = q; setTimeout(q, 3000); }); const f = im.currentSrc.split('/').pop(); if (/^sheet/.test(f)) { const k = PLAN.indexOf(id), box = im.parentElement.getBoundingClientRect(), g = im.getBoundingClientRect(), col = Math.round((box.left - g.left) / box.width), row = Math.round((box.top - g.top) / box.height); return { f: f + ' ' + col + ' ' + row, id, sheet: 1, ok: im.naturalWidth === 768 && square && f === 'sheet-' + (Math.floor(k / 16) + 1) + '.webp' && col === k % 4 && row === Math.floor(k % 16 / 4) }; } return { f, id, ok: im.naturalWidth > 0 && square && Math.abs(im.naturalWidth - im.naturalHeight) <= im.naturalWidth * .06 && f === id + '.webp' }; }
      const s = [e, ...e.querySelectorAll('*')].find((q) => getComputedStyle(q).backgroundImage.startsWith('url')); if (!s) return { why: 'no picture ' + e.outerHTML.slice(0, 140), id };
      const c = getComputedStyle(s), u = c.backgroundImage.slice(5, -2); return { f: u.split('/').pop() + ' at ' + c.backgroundPosition, id, sheet: 1, ok: (await fetch(u)).ok && square };
    }, m); n++; if (o.sheet) sheets++; if (o.f) seen.add(o.f); if (!o.ok || err) bad.push([m, o, err]);
  }
}));
fs.writeFileSync('results/perplogos.json', JSON.stringify({ n, bad, different: seen.size, sheets })); console.log('markets', n, 'different pictures', seen.size, 'from sheets', sheets, 'bad', bad.length, JSON.stringify(bad).slice(0, 1200)); await b.close();
