#!/usr/bin/env node
/*
  world.lol Round 4 Pass 9: acceptance tests.

  Run it against any served copy of the preview (the folder that holds /pages and /store):

      npm i playwright && npx playwright install chromium
      node pass9-acceptance.js http://127.0.0.1:8765

  It opens /pages/home/phone.html at 390x844 and /pages/home/desktop.html at 1440x900,
  uses the store's own globals (W, WP) and the rendered page, and changes nothing on disk.
  Expected values are for the Dec 23 2026 snapshot. Exit code 0 means every check passed.
*/
const { chromium } = require('playwright');
const BASE = (process.argv[2] || 'http://127.0.0.1:8765').replace(/\/$/, '');
const SIZES = { phone: { width: 390, height: 844 }, desktop: { width: 1440, height: 900 } };

// Pass 9 opening tiles on the default tab. Dec 23 snapshot.
const FIVES = {
  home: 'ENA BTC SOL ONDO ETH', 'blue-chips': 'BTC ETH ENA SOL HYPE', 'layer-1': 'BTC ETH SOL HYPE AIOZ', memes: 'TRUMP WIF PENGU SHIB BONK',
  ai: 'VVV RENDER VIRTUAL AIOZ VELVET', defi: 'HYPE LINK ENA ONDO JTO', rwa: 'XAUT PAXG ONDO LINK QNT', stocks: 'BNCB ANTB SPCXC COINX MSTRC',
  gaming: 'SUPER CHZ DOOD HUNT', stablecoins: 'USDT USDC USD1 RLUSD USDS', infrastructure: 'LINK QNT STRK LDO RENDER', 'solana-memes': 'TRUMP WIF PENGU BONK FARTCOIN',
  'layer-2': 'STRK DRV B2 MERL FHE', dex: 'HYPE UNI PUMP CAKE LIT', 'perp-dexs': 'HYPE ASTER CAKE LIT RAY', lending: 'MORPHO AAVE COMP SYRUP KMNO',
  'ai-agents': 'VVV VIRTUAL COOKIE KITE TRAC', depin: 'RENDER GEOD AIOZ TRAC', solana: 'SOL PUMP JTO USELESS RENDER', ethereum: 'ETH LINK ENA ONDO LDO',
  bnb: 'ASTER CAKE BROCCOLI B2 TWT', hyperevm: 'HYPE DRV PURR', base: 'VVV MORPHO VIRTUAL BIO ZEN', robinhood: 'VIRTUAL PONS AI UNI LIT',
};
const PAGES = Object.keys(FIVES), CHAINS = ['solana', 'ethereum', 'bnb', 'hyperevm', 'base', 'robinhood'];
const isMeme = p => p === 'memes' || p === 'solana-memes', hash = p => (p === 'home' ? '#/' : '#/c/' + p);

const results = [];
const check = (id, size, name, bad) => {
  const list = Array.isArray(bad) ? bad : bad ? [String(bad)] : [];
  results.push({ id, size, name, ok: !list.length });
  console.log(`${list.length ? 'FAIL' : 'pass'}  ${id.padEnd(5)} ${size.padEnd(7)} ${name}${list.length ? `\n        ${list.slice(0, 6).join('\n        ')}${list.length > 6 ? `\n        and ${list.length - 6} more` : ''}` : ''}`);
};

async function run(size) {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: SIZES[size], isMobile: size === 'phone', hasTouch: size === 'phone', deviceScaleFactor: 1, timezoneId: 'America/Denver', locale: 'en-US' });
  const page = await ctx.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => m.type() === 'error' && errors.push(m.text()));
  await page.goto(`${BASE}/pages/home/${size}.html`);
  await page.waitForFunction(() => window.W && W.S && document.querySelector('.p-picks > *'), null, { timeout: 20000 });
  const wait = ms => page.waitForTimeout(ms);
  const go = async (h, ms = 260) => { await page.evaluate(h => { location.hash = h; }, h); await wait(ms); };
  const text = sel => page.evaluate(s => (document.querySelector(s)?.innerText || '').replace(/\s*\n\s*/g, ' · '), sel);
  const cart = (items, who) => page.evaluate(([items, who]) => { if (who) W.run('who', who); W.S.cart = items.map(([id, usd]) => ({ id, usd })); W.save(); W.draw(true); }, [items, who]);
  const offset = () => page.evaluate(() => Math.round(document.querySelector('.wl').scrollTop + scrollY));
  const tiles = () => page.evaluate(() => [...document.querySelectorAll('.p-picks > *')].map(t => {
    const c = W.byId[t.dataset.coin], s = t.innerText, $=sel=>t.querySelector(sel), add=$('button.p-plus'), box=add?.getBoundingClientRect();
    const admin=c.why==='trap'&&c.trap?.length&&c.trap.every(f=>['canPauseTransfers','freezable','blacklist'].includes(f))&&c.age>=365&&c.mcap>=1e8&&c.holders>=10000;
    const span=t.dataset.span,short=['m5','h1','h6'].indexOf(span),move=short<0?W.changeOf(c,span):c.intra[short],delta=$('.p-change')?.textContent;
    const ctx=$('.p-window span')?.textContent, before=$('.p-window small')?.textContent;
    const metrics=[...t.querySelectorAll('.p-stats dd')].map(n=>n.textContent);
    const shape=$('svg.w-spark')?.getBoundingClientRect(), hit=$('a.w-tile__look');
    const dims=!!shape&&shape.width>=t.clientWidth-2&&shape.height>=t.clientHeight-2;
    const math=move!=null&&Math.abs(Number(delta.replace('−','-').replace('%',''))-move)<.051&&before==='from '+W.price(c.px/(1+move/100));
    const detail=hit?.getAttribute('href')==='#/coin/'+c.id&&hit.clientHeight>=t.clientHeight-2;
    const plus=c.stock?!add:!!add&&box.width>=44&&box.height>=44&&!!add.querySelector('svg')&&add.getAttribute('aria-label')?.includes('Add $25 to cart')&&!add.innerText.trim();
    const clean=!/Can be paused|Can be frozen|Unchecked|1% fee|Lands on|You get WBTC|Add \$|Learn more/i.test(s)&&!$('.p-risk,.w-tile__lean,.w-tile__more');
    const facts=$('.p-price')?.textContent===W.price(c.px)&&metrics.length===3&&!!$('.p-stats div:nth-child(2) dt')&&/Pool/.test(s)&&/Pace|vs mkt/.test(s);

    return { clean,plus,math,detail,dims,ctx,span,facts,metrics, note: c.on?'':admin?'~':c.why==='contract'&&c.age>=90?'?':'', hazard:!!(c.fails||c.hp||c.hard_stop||c.rug||c.sellFailed||W.S.declines?.[c.id]), id: c.id, sym: c.sym, on: !!c.on, sale: !!c.sale, stock: !!c.stock, home: c.home, why: String(c.why || ''), d30: c.d30, d1: c.d1, dex: c.dex, top10: c.top10, bps: c.bps,
      badge: t.querySelector('.w-net')?.alt || '', over: t.scrollWidth > t.clientWidth + 1 };
  }));

  // ---- P0-1 and P1-1: the opening on every page and every time tab
  const clutter=[],controls=[],charts=[],numerics=[],cap=[],tops=[],loads=[], images=[];
  const leaks = [], unlabelled = [], home = [], wrongFive = [], sick = [], first = [], modes = [], fee = [], overflow = [];
  await page.evaluate(() => W.need && W.need('js/market'));
  for (const p of PAGES) {
    await go(hash(p), 300);
    const t = await tiles();
    const got = t.map(x => x.sym).join(' ');
    const leak = (await page.evaluate(() => document.querySelector('#main').innerText)).match(/Old read|not read yet|Chart 2 Dec 2026|Store picks|By score|\bNaN\b|\bundefined\b/);
    if (leak) leaks.push(`${p}: "${leak[0]}"`);
    if (got !== FIVES[p]) wrongFive.push(`${p}: ${got || 'empty'}  (want ${FIVES[p]})`);
    if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth) || t.some(x => x.over)) overflow.push(p);
    const audit=await page.evaluate(async()=>{const list=[...document.querySelectorAll('.p-picks img')];await Promise.allSettled(list.map(i=>i.decode()));const h=document.querySelector('.p-top h1');return {bad:list.filter(i=>!i.naturalWidth).length,
      y:document.querySelector('.p-picks').getBoundingClientRect().top,
      ok:!!h&&parseFloat(getComputedStyle(h).fontSize)<=28&&!/[+$%]/.test(h.innerText)&&!document.querySelector('.p-copy,.p-opening')&&!!document.querySelector('.p-switch,.p-option')}});
    if(audit.bad)images.push(p);
    if(!audit.ok||audit.y>(size==='phone'?300:230))tops.push(p+' y='+audit.y);
    for (const m of ['1', '2']) {
      await page.evaluate(m => W.run('display', m), m); await wait(130);
      const r = await page.evaluate(m => [...document.querySelectorAll(m === '1' ? '.m-table tbody tr' : '.m-block')].slice(0, 5).map(e => W.byId[e.dataset.coin].sym), m);
      if (r.slice(0, t.length).join() !== t.map(x => x.sym).join()) modes.push(`${p}, view ${m}: ${r.join(' ')}`);
    }
    await page.evaluate(() => W.run('display', '0')); await wait(70);
    
    const last = p==='stablecoins'?0:isMeme(p) ? 3 : 2;
    for (let i = 0; i <= last; i++) {
      await page.evaluate(([p, i]) => W.run('pulse', p + ':' + i), [p, i]); await wait(70);
      const row=await tiles(),label=isMeme(p)?['5m','1H','6H','24H'][i]:['24H','7D','30D'][i];
      if(!row.length)charts.push(p+' '+label+' empty');
      if(CHAINS.includes(p)&&row.filter(c=>c.bps===100).length>1)cap.push(p+' '+label);
      for (const [n, x] of row.entries()) {
        const memo=p+' '+label+' '+x.sym;
        if(!x.clean)clutter.push(memo);
        if(!x.plus||!x.detail)controls.push(memo+' plus='+x.plus+' link='+x.detail);
        if(!x.dims||!x.facts||x.ctx!==label)charts.push(memo+' plotted='+x.dims+' facts='+x.facts+' window='+x.ctx);
        if(!x.math)numerics.push(memo);
        if(x.hazard)unlabelled.push(memo+' BLOCKED');
        if(x.over)overflow.push(memo);

        if (x.stock) continue;
        if (!x.on && !x.note) unlabelled.push(`${p}, tab ${i + 1}: ${x.sym} (${x.why})`);
        if (p === 'home' && !x.on && x.note!=='~') home.push(`tab ${i + 1}: ${x.sym}`);
        if (x.note === '?' && (!CHAINS.includes(p) || x.home !== p)) unlabelled.push(`${p}: ${x.sym} is unread and this is not its own chain page`);
        if (x.note === '?' && n === 0) first.push(`${p}, tab ${i + 1}: ${x.sym}`);
        if (x.d30 <= -60 || x.top10 > 100 || x.dex < 25000) sick.push(`${p}, tab ${i + 1}: ${x.sym} 30d ${x.d30}% top10 ${x.top10}% DEX $${x.dex}`);
      }
    }
    await page.evaluate(([p, i]) => W.run('pulse', p + ':' + i), [p, isMeme(p) ? 3 : 0]);
  }
  check('P0-1', size, 'every opening coin passes the shelf rule or the narrow admin / own-chain exception, on every tab', unlabelled);
  check('P0-1', size, 'Home allows only eligible listings or established admin-only listings', home);
  check('P0-1', size, 'an unread coin never takes the first tile', first);
  check('P0-1', size, 'no opening coin is down 60% in 30 days, under $25K of DEX volume, or with top-10 above 100%', sick);
  check('P1-1', size, 'opening tiles match the Pass 9 list on all 24 pages', wrongFive);
  check('P1-1', size, 'Full Data Table and Mini-Block Rows start with the same coins', modes);
  check('P9-1',size,'tight heading, controls and early chart on all 24 pages',tops);
  check('P9-2',size,'no risk, fee or delivery pills, text CTAs or whale chips on cards',clutter);
  check('P9-3',size,'full link plus icon-only Add with 44px target, stocks detail only',controls);
  check('P9-4',size,'active timeframe, price, volume, pool, relative and full-bleed graph',charts);
  check('P9-5',size,'start cue and signed percent track the active series',numerics);
  check('P9-6',size,'one 100 bps coin at most on chain aisles, every tab',cap);
  check('P9-7',size,'opening images decode',images);
  const gates=await page.evaluate(()=>{
    const bad=[],c=W.byId.ethena;
    for(const f of ['hp','fails','hard_stop','rug','sellFailed','honeypot']){
      const d={...c,...(f==='honeypot'?{flags:[...c.flags,'honeypot']}:{[f]:true})};
      if(W.breakout('home',[d]).list.length||W.checkOf(d).state!=='bad')bad.push(f);
    }
    const prev=W.S.declines;W.S.declines={[c.id]:true};
    if(W.breakout('home').list.some(t=>t.id===c.id)||W.checkOf(c).state!=='bad')bad.push('failed practice sell');
    W.S.declines=prev;
    return bad;
  });
  check('P9-8',size,'honeypot, failed sell and rug exclusions with injected fixtures',gates);
  check('KEEP', size, 'no sideways overflow', overflow);
  check('KEEP', size, 'no internal or debug text', leaks);
  const tabs = [];
  for (const [p,i,want] of [['ethereum',1,'AIOZ'],['ethereum',2,'ETH'],['blue-chips',1,'ENA']]){
    await go(hash(p),260);await page.evaluate(([p,i])=>W.run('pulse',p+':'+i),[p,i]);await wait(100);
    const [lead]=await tiles(),order=await page.locator('.p-picks').getAttribute('aria-label');
    if(lead.sym!==want||order!==(i===1?'7D':'30D')+' volume')tabs.push(p+' '+order+' '+lead.sym);
    await page.evaluate(p=>W.run('pulse',p+':0'),p);
  }
  check('KEEP',size,'7D and 30D preserve their volume ranking without a hero',tabs);
  await go('#/');await cart([]);await wait(250);
  const click=async sel=>{const a=page.locator(sel).first();if(size==='phone')await a.tap();else await a.click();await wait(300)};
  await click('.p-option');await click('.p-presets [data-a="50"]');
  const amt=await page.locator('.p-picks .p-plus').first().getAttribute('aria-label');
  await click('.p-presets [data-a="25"]');await click('.p-help [data-act=close]');
  check('P9-11',size,'chart settings update the plus amount and LOL reward',amt.includes('Add $50 to cart')&&amt.includes('+12.5 LOL')?'':amt);
  await click('.p-picks .p-plus');await click('.p-picks .p-plus');
  check('P9-9',size,'two additions grow one line and update its badge',await page.evaluate(()=>W.S.cart.length===1&&W.S.cart[0].usd===50&&document.querySelector('.p-picks .p-plus b')?.textContent==='$50')?'':'increment');
  await cart([]);await click('.p-picks a.w-tile__look');await wait(420);
  check('P9-10',size,'clicking the graph opens the corresponding coin',page.url().endsWith('#/coin/ethena')?'':page.url());

  // ---- P0-3: the badge is where Add delivers
  const badge = [];
  for (const p of PAGES.filter(p => p !== 'stocks')) {
    await cart([]); await go(hash(p), 260);
    for (const x of await tiles()) {
      const land = await page.evaluate(async id => { W.S.cart = []; await W.run('add', id); const l = W.landOf(W.byId[id]); W.S.cart = []; return W.CHAIN[l]; }, x.id);
      if (land !== x.badge) badge.push(`${p}: ${x.sym} shows ${x.badge}, lands on ${land}`);
    }
  }
  check('P0-3', size, 'every tile badge names the chain where Add delivers', badge);
  await cart([]); await go('#/c/layer-2');
  const net=(await tiles()).find(c=>c.id==='starknet')?.badge;
  await go('#/coin/starknet',700);
  const route=await text('.w-buy__net');
  check('P0-3',size,'STRK badge and detail delivery network are Solana',net==='Solana'&&route.includes('Solana')?'':route||'missing');
  // ---- P0-2: red days
  await page.evaluate(() => { window.__d1 = W.coins.map(c => c.d1); });
  const empty = [];
  for (const s of [-4, -6, -10]) {
    await page.evaluate(s => W.coins.forEach((c, i) => { const v = window.__d1[i]; c.d1 = c.pegged || v == null ? v : +(v + s).toFixed(3); }), s);
    for (const p of PAGES) {
      await go(hash(p), 90); await page.evaluate(() => W.draw(true)); await wait(50);
      const n = (await tiles()).length, h1 = await text('.p-picks .p-change'), need = p === 'home' ? 5 : p === 'hyperevm' ? 2 : 4;
      if (n < need) empty.push(`every coin ${s} points, ${p}: ${n} tiles, want ${need}`);
      if (/\+\s*[-−]/.test(h1)) empty.push(`${p}: headline "${h1}"`);
      if (p === 'home' && s === -6 && !/Largest today/i.test(await page.locator('.p-picks').getAttribute('aria-label'))) empty.push('Home does not say "Largest today" on a red day');
    }
  }
  await page.evaluate(() => W.coins.forEach((c, i) => { c.d1 = window.__d1[i]; }));
  check('P0-2', size, 'no page is empty or short when every coin is 4, 6 or 10 points lower', empty);

  // ---- P1-2: one total everywhere
  const totals = [], you = t => (t.match(/You pay · (\$[\d,.]+)/) || [])[1], money = t => (t.match(/\$[\d,]+\.\d\d/) || [])[0];
  for (const [name, items, want] of [['ENA $25', [['ethena', 25]], '$28.23'], ['SOL $25', [['solana', 25]], '$25.07'], ['SOL 100, ETH 25, WIF 25', [['solana', 100], ['ethereum', 25], ['dogwifcoin', 25]], '$153.75']]) {
    await cart(items, 'buyer'); await go('#/', 300); await wait(900);
    const seen = { tray: money(await text('.w-tray__sum')) };
    if (size === 'desktop') seen.header = money(await text('.w-cartbtn'));
    await page.evaluate(() => W.run('cart.sheet')); await wait(450); seen.sheet = you(await text('#over')); await page.evaluate(() => W.run('close')); await wait(120);
    await go('#/cart', 700); seen.cart = you(await text('.w-slip__paper'));
    await go('#/checkout', 800); seen.checkout = you(await text('.w-slip__paper'));
    for (const [k, v] of Object.entries(seen)) if (v !== want) totals.push(`${name}: ${k} says ${v || 'no total'}, want ${want}`);
  }
  check('P1-2', size, 'tray, header, cart sheet, cart and checkout show the same total', totals);

  // ---- P1-3: the balance checkout starts on
  const pays = () => page.evaluate(() => [...document.querySelectorAll('.w-pays > *')].map(b => ({ t: b.innerText.replace(/\s*\n\s*/g, ' '), off: !!b.disabled, on: b.getAttribute('aria-pressed') === 'true' })));
  const bal = []; let P = await pays();
  if (!P.find(b => b.on && /USDC Solana/.test(b.t))) bal.push(`funded buyer starts on ${P.find(b => b.on)?.t}`);
  for (const b of P) if (/^(SOL|ETH) /.test(b.t) && (!b.off || /Lowest/.test(b.t) || !/You.re buying/.test(b.t))) bal.push(`"${b.t}" can still be chosen while it is in the cart`);
  if (!P.some(b => /Lowest, \$3\.19/.test(b.t) && /USDC Solana/.test(b.t))) bal.push('"Lowest, $3.19" is not on USDC on Solana');
  const aero = await page.evaluate(() => W.coins.find(c => c.sym === 'AERO').id);
  await cart([['solana', 50], [aero, 50]], 'trouble'); await go('#/', 200); await go('#/checkout', 800);
  const bar = await text('.w-cobar'), slip = await text('.w-slip__paper');
  if (!/Check & Buy · \$101\.71/.test(bar + slip)) bal.push(`low-balance wallet: ${bar.replace(/ · /g, ' ')}`);
  await page.evaluate(() => W.run('co.pay', 'usdc-solana')); await wait(300);
  const fix = await page.evaluate(() => [...document.querySelectorAll('#fix button')].map(b => b.innerText.trim()));
  if (fix.join(' | ') !== 'Pay with USDT on BNB Chain | Use several balances | Spend $37 instead') bal.push(`shortage buttons: ${fix.join(' | ')}`);
  if (/→ [-−]\d/.test(await text('.m-change'))) bal.push('a balance still goes below zero in "before → after"');
  check('P1-3', size, 'checkout starts on the cheapest dollar balance that covers the order', bal);

  // ---- P1-4: scroll
  const scroll = [], bottom = async () => { await page.evaluate(() => { document.querySelector('.wl').scrollTo(0, 1e6); window.scrollTo(0, 1e6); }); await wait(120); };
  await page.evaluate(() => W.run('wal.off')); await cart([['solana', 100], ['ethereum', 25]]); await go('#/', 200); await go('#/checkout', 800); await bottom();
  await page.evaluate(() => W.run('wal.open')); await wait(400); await page.click('.w-wals button'); await wait(300); await page.click('#over .w-btn--main'); await wait(1300);
  if (await offset()) scroll.push(`connecting a wallet at the footer leaves the page ${await offset()} px down`);
  await bottom(); await page.evaluate(() => W.run('who', 'trouble')); await wait(400);
  if (await offset()) scroll.push(`switching the wallet leaves the page ${await offset()} px down`);
  await page.evaluate(() => { (document.body.hasAttribute('data-docked') || document.querySelector('.wl').scrollHeight > document.querySelector('.wl').clientHeight + 50 ? document.querySelector('.wl') : window).scrollTo(0, 500); window.scrollTo(0, 500); }); await wait(120);
  const y0 = await offset(); await page.evaluate(() => W.run('co.pay', 'usdt-bnb')); await wait(300);
  if (Math.abs((await offset()) - y0) > 40) scroll.push(`choosing a balance moved the page from ${y0} to ${await offset()}`);
  check('P1-4', size, 'a new wallet at checkout starts at the top; choosing a balance does not move the page', scroll);

  // ---- P1-5: pools where the coin lands
  const pools = []; await cart([], 'new');
  await go('#/coin/arbitrum', 900); let t = await text('#main');
  if (!/\$1,000 · costs you 4\.0%, about \$39\.90/.test(t)) pools.push(`ARB sell-back: ${(t.match(/\$1,000 · [^·]+/) || ['missing'])[0]}`);
  if (!/Money in the pools · \$40\.1K/.test(t)) pools.push(`ARB pools: ${(t.match(/Money in the pools · [^·]+/) || ['missing'])[0]}`);
  const usdt = await page.evaluate(() => [W.landOf(W.byId.tether), W.maxOf(W.byId.tether)]);
  if (usdt[0] !== 'ethereum' || usdt[1] < 1e5) pools.push(`USDT lands on ${usdt[0]}, at most $${usdt[1]}`);
  check('P1-5', size, 'sell-back, pools and default chain use the pools where the coin lands', pools);

  // ---- P1-6: safety words
  const words = [];
  for (const [id, want] of [['bitcoin', 'Sell test runs at checkout'], ['ondo-finance', 'Someone can stop all transfers'], ['pons', 'Contract not checked yet'], ['peanut-the-squirrel', 'Contract not checked yet']]) {
    await page.evaluate(i => W.run('qv.open', i), id); await wait(420); const q = await text('#over'); if (!q.includes(want)) words.push(`Quick View ${id}: no "${want}"`); if (/Not checked yet/.test(q)) words.push(`Quick View ${id} still says "Not checked yet"`); await page.evaluate(() => W.run('close')); await wait(100);
  }
  await cart([['ondo-finance', 25], ['peanut-the-squirrel', 25], ['floki', 25]], 'buyer');
  for (const h of ['#/cart', '#/checkout']) { await go(h, 700); const m = await text('#main'); for (const w of ['Someone can stop all transfers', 'Contract not checked yet', 'The contract takes 0.3%']) if (!m.includes(w)) words.push(`${h}: no "${w}"`); }
  await cart([]); await go('#/coin/peanut-the-squirrel', 900); const r7 = (await text('.w-rule7')).replace(/ · (?=passed)/, ' ');
  if (!/^2 ?passed · 5 not checked/.test(r7)) words.push(`PNUT rules: "${r7}"`);
  check('P1-6', size, 'warnings are specific and stay with the coin through checkout', words);

  for (const [sym,id,rx] of [['WIF','dogwifcoin',/Store fee.*1%/],['BTC','bitcoin',/WBTC/],['ONDO','ondo-finance',/Someone can stop all transfers/],['RENDER',null,/Someone can (stop|block)/],['LDO',null,/Someone can (stop|block)/],['KITE',null,/Someone can (stop|block)/]]){
    const key=id||await page.evaluate(s=>W.coins.find(c=>c.sym===s).id,sym);
    await go('#/coin/'+key,640);if(!rx.test(await text('#main')))fee.push('coin '+sym);
    await cart([[key,25]],'buyer');await go('#/checkout',610);
    const detail=await page.locator('.w-cl').first().textContent();
    if(!rx.test(detail))fee.push('checkout '+sym);
  }
  check('P1-7',size,'WIF fee, BTC delivery and four admin facts at decision time',fee);
  // ---- P1-8: profit and loss
  await cart([], 'holder'); await go('#/portfolio', 1100); t = await text('#main');
  check('P1-8', size, 'the portfolio shows profit and loss, in total and per coin', ['Up $230.84 · +4.3% since you bought', '−$106.09 · −17.7%', '+$174.33 · +41.0%'].filter(w => !t.includes(w)).map(w => `no "${w}"`));
  const copy = [];
  if (/bucket/i.test(t)) copy.push('portfolio still says "bucket"');
  if (/Fee rebates/.test(t)) copy.push('portfolio still says "Fee rebates"');
  if (!/Practice money, not real/.test(t)) copy.push('no "Practice money, not real"');

  // ---- P1-9: the button stays in reach
  if (size === 'phone') {
    const reach = [];
    for (const n of [1, 3]) {
      await cart([['solana', 100], ['ethereum', 25], ['dogwifcoin', 25]].slice(0, n), 'buyer'); await go('#/', 150); await go('#/cart', 700);
      const y = await page.evaluate(() => Math.min(...[...document.querySelectorAll('a[href$="checkout"]')].filter(a => a.offsetParent || getComputedStyle(a.closest('.w-cobar') || a).position === 'fixed').map(a => a.getBoundingClientRect()).filter(b => b.width && b.top >= 0).map(b => Math.round(b.bottom))));
      if (!(y <= 844)) reach.push(`${n} coin(s): "Check out" ends ${y} px down`);
    }
    check('P1-9', size, '"Check out" is on screen in the cart without scrolling', reach);
  }

  // ---- P2: wording and small fixes
  await page.evaluate(() => { W.run('wal.off'); W.S.recent = []; W.S.cart = []; W.save(); W.draw(true); }); await go('#/', 400); t = await text('#main');
  if (!/Buy coins from six chains in one order/.test(t)) copy.push('no store line for a first visit');
  if (!/Breakouts today/i.test(await page.locator('.p-picks').getAttribute('aria-label')) || /Hottest/i.test(t)) copy.push('Home still says "Hottest Breakouts"');
  await go('#/c/stocks', 300); if (/issuer review/i.test(await page.locator('.p-picks').getAttribute('aria-label'))) copy.push('Stocks still says "issuer review"');
  await cart([['solana', 25]], 'buyer'); await go('#/checkout', 700); if (/Practice a sell check/.test(await text('#main'))) copy.push('"Practice a sell check" is still in the checkout');
  const q153 = await page.evaluate(() => W.coins.find(c => c.sym === 'Q')?.id); // its record says the top ten hold 153.65%
  await page.evaluate(i => W.run('qv.open', i), q153); await wait(420); if (/Top 10 hold 1[0-9][0-9]%/.test(await text('#over'))) copy.push('Q still shows a top-10 share above 100%'); await page.evaluate(() => W.run('close'));
  check('P2', size, 'copy changes', copy);
  if (size === 'phone') {
    await cart([]); await go('#/', 200); await page.evaluate(() => W.run('display', '1')); await wait(400);
    check('P2', size, 'table: the chain badge does not cover the coin name', await page.evaluate(() => [...document.querySelectorAll('.m-table .m-name')].slice(0, 5).filter(n => n.querySelector('.w-net').getBoundingClientRect().right > n.querySelector('a').getBoundingClientRect().left + 0.5).map(n => n.innerText.replace(/\n/g, ' '))));
    await page.evaluate(() => W.run('display', '0')); await wait(300);
    const peek = await page.evaluate(() => Math.round(innerWidth - document.querySelectorAll('.p-picks > *')[2].getBoundingClientRect().left));
    check('KEEP', size, 'third Home tile still peeks in by about 32 px', Math.abs(peek - 32) <= 2 ? [] : `${peek} px`);
    await cart([['solana', 25]], 'buyer'); await go('#/checkout', 700);
    check('KEEP', size, 'checkout bar is opaque', await page.evaluate(() => { const s = getComputedStyle(document.querySelector('.w-cobar')); return s.backgroundColor === 'rgb(27, 26, 31)' && s.opacity === '1' ? [] : [s.backgroundColor]; }));
  }
  await go('#/',500);await click('.wallet-choice');
  check('P9-12',size,'all three practice sell outcomes live inside Demo',await page.locator('#over [data-act="demo.check"]').count()===3?'':'missing outcome');
  await page.keyboard.press('Escape');
  check('KEEP', size, 'no console or page errors', errors);
  await browser.close();
}

(async () => {
  for (const size of Object.keys(SIZES)) await run(size);
  const bad = results.filter(r => !r.ok);
  console.log(`\n${results.length - bad.length} of ${results.length} checks passed${bad.length ? `. Failing: ${[...new Set(bad.map(b => b.id))].join(', ')}` : ''}`);
  process.exit(bad.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
