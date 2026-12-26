// Pass 19 regression harness. node pass19-acceptance.js [base URL]
// Defaults to offline files and both themes. Set THEME=light or dark and HEIGHT=664 or 844 for a single paired run.
const fs=require('node:fs'),path=require('node:path');
const ROOT=[__dirname,process.cwd(),path.join(__dirname,'unpacked'),path.join(process.cwd(),'unpacked'),path.dirname(__dirname)].find(p=>fs.existsSync(path.join(p,'evidence/missing-history.csv')));
const {chromium}=require(require.resolve("playwright",{paths:[ROOT,path.join(ROOT,"source"),process.cwd()]}));
const launch=()=>chromium.launch(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN,args:['--disable-gpu','--single-process','--no-zygote','--disable-extensions','--disable-background-networking','--disable-software-rasterizer','--js-flags=--max-old-space-size=240 --max-semi-space-size=4','--disable-dev-shm-usage','--renderer-process-limit=1','--num-raster-threads=1','--disable-accelerated-2d-canvas']}:{});
let theme=process.env.THEME||'light';
const BASE=(process.argv[2]||require("node:url").pathToFileURL(ROOT).href).replace(/\/$/,'');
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

const observedErrors={};
async function run(size,phase) {
  const browser = await launch();
  const ctx = await browser.newContext({colorScheme:theme, viewport: SIZES[size], isMobile: size === 'phone', hasTouch: size === 'phone', deviceScaleFactor: 1, timezoneId: 'America/Denver', locale: 'en-US' });
  let page; const errors=[]; async function nextBatch(){ if(page)await page.close(); page=await ctx.newPage();
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => m.type() === 'error' && errors.push(m.text()));
  await page.goto(`${BASE}/pages/home/${size}.html`);
  await page.waitForFunction(() => window.W && W.S && document.querySelector('.p-picks > *'), null, { timeout: 20000 });
  page.setDefaultTimeout(4000); } await nextBatch(); const wait = ms => page.waitForTimeout(ms);
  let cycles=0;const go = async (h, ms = 260) => {if(++cycles%3===0)await page.requestGC();await page.evaluate(h => { location.hash = h; }, h); await wait(ms); };
  const text = sel => page.evaluate(s => (document.querySelector(s)?.innerText || '').replace(/\s*\n\s*/g, ' · '), sel);
  const cart = (items, who) => page.evaluate(async ([items, who]) => { if (who) await W.run('who', who); W.S.cart = items.map(([id, usd]) => ({ id, usd })); W.save(); W.draw(true); }, [items, who]);
  const offset = () => page.evaluate(() => Math.round(document.querySelector('.wl').scrollTop + scrollY));
  const tiles = () => page.evaluate(() => [...document.querySelectorAll('.p-picks > *,.p-activity > *')].map(t => {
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
  const click=async sel=>{const a=page.locator(sel).first();if(size==='phone')await a.tap();else await a.click();await wait(300)};
  if(phase==='catalog'){
  for (const p of PAGES) {
    if(PAGES.indexOf(p)>0&&PAGES.indexOf(p)%3===0){await nextBatch();await page.evaluate(()=>W.need('js/market'))}
    console.log('Catalog',size,p);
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
    if(PAGES.indexOf(p)%5===0){await nextBatch();await page.evaluate(()=>W.need('js/market'))}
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
  }
  if(phase==='stress'){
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

  }
  if(phase==='orders'){
  // ---- P1-2: one total everywhere
  const totals = [], you = t => (t.match(/You pay · (\$[\d,.]+)/) || [])[1], money = t => (t.match(/\$[\d,]+\.\d\d/) || [])[0];
  for (const [name, items] of [['ENA $25', [['ethena',25]]], ['SOL $25',[['solana',25]]],['SOL 100, ETH 25, WIF 25',[['solana',100],['ethereum',25],['dogwifcoin',25]]]]) {
    await cart(items,'buyer');await go('#/',300);await wait(500);
    const seen={cartEntry:money(await text(size==='desktop'?'.w-cartbtn':'.w-tabs a[href$="cart"]'))};
    await go('#/cart', 700); seen.cart = you(await text('.w-slip__paper'));
    await go('#/checkout', 800); seen.checkout = you(await text('.w-slip__paper'));
    const want=await page.evaluate(()=>W.cents(WP.order().total));
    for (const [k, v] of Object.entries(seen)) if (v !== want) totals.push(`${name}: ${k} says ${v || 'no total'}, want ${want}`);
  }
  check('P1-2', size, 'Cart entry, cart and checkout show the same total', totals);

  // ---- P1-3: the balance checkout starts on
  const pays = () => page.evaluate(() => [...document.querySelectorAll('.w-pays > *')].map(b => ({ t: b.innerText.replace(/\s*\n\s*/g, ' '), off: !!b.disabled, on: b.getAttribute('aria-pressed') === 'true' })));
  await page.evaluate(()=>document.querySelectorAll('.change-pay,details[data-k=poor]').forEach(d=>d.open=true));const bal = []; let P = await pays();
  // Pass 12. Local USDC and USDT avoid the bridge in the three-coin buyer fixture.
  const optimal=await page.evaluate(()=>{
    const q=WP.order(),keys=q.by.map(b=>b.key).sort();
    return keys.join()==='usdc-solana,usdt-ethereum'&&WP.canPay(W.S.pay,q)&&q.bridge===0&&q.by.every(x=>WP.payOf(x.key).stable)&&WP.affordable().every(k=>{const a=WP.order(k);return a.bridge+a.netSum>=q.netSum})
  });
  if (!optimal||!P.find(b=>b.on&&/Mix 2 balances/.test(b.t)))bal.push('Expected local USDC + USDT. Got '+P.find(b=>b.on)?.t);
  for (const b of P) if (/^(SOL|ETH) /.test(b.t) && (!b.off || /Lowest/.test(b.t) || !/You.re buying/.test(b.t))) bal.push(`"${b.t}" can still be chosen while it is in the cart`);
  if(!await page.evaluate(()=>{let rows=[...document.querySelectorAll('.change-pay>.w-pays button')];return !!rows[0]?.querySelector('.is-low')&&rows.some(x=>x.getAttribute('aria-pressed')==='true')&&!!document.querySelector('[data-k=poor]')}))bal.push('funding coverage sort');
  const aero = await page.evaluate(() => W.coins.find(c => c.sym === 'AERO').id);
  await cart([['solana', 50], [aero, 50]], 'trouble'); await go('#/', 200); await go('#/checkout', 800);
  const bar = await text('.w-cobar'), slip = await text('.w-slip__paper');
  if (!/Check & Buy · \$101\.71/.test(bar + slip)) bal.push(`low-balance wallet: ${bar.replace(/ · /g, ' ')}`);
  await page.evaluate(() => W.run('co.pay', 'usdc-solana')); await wait(300);
  const fix = await page.evaluate(() => [...document.querySelectorAll('#fix button')].map(b => b.innerText.trim()));
  if (!fix.includes('Pay with USDT on BNB Chain') || !fix.includes('Spend $37 instead') || (await page.evaluate(()=>WP.canPay?.('mix',WP.order('mix')))&&!fix.includes('Use several balances'))) bal.push(`shortage buttons: ${fix.join(' | ')}`);
  if (/→ [-−]\d/.test(await text('.m-change'))) bal.push('a balance still goes below zero in "before → after"');
  check('P1-3', size, 'checkout chooses funded local balances and beats or equals every feasible single quote', bal);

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
  for (const h of ['#/cart', '#/checkout']) { await go(h, 700); if(h==='#/checkout')await page.evaluate(()=>document.querySelector('.order-options').open=true); const m = await text('#main'); for (const w of ['Someone can stop all transfers', 'Contract not checked yet', 'The contract takes 0.3%']) if (!m.includes(w)) words.push(`${h}: no "${w}"`); }
  await cart([]); await go('#/coin/peanut-the-squirrel', 900); const r7 = (await text('.w-rule7')).replace(/ · (?=passed)/, ' ');
  if (!/^2 ?passed · 5 not checked/.test(r7)) words.push(`PNUT rules: "${r7}"`);
  check('P1-6', size, 'warnings are specific and stay with the coin through checkout', words);
  if (typeof page.requestGC==="function") await page.requestGC();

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
  const marks=JSON.parse(fs.readFileSync(path.join(ROOT,'source/gen/ptok-nav.json'))).tokens;
  const holderDelta=await page.evaluate(tape=>{const paid=W.S.wallet.money.filter(x=>x.cost!=null);
    const delta=paid.reduce((n,x)=>n+x.n*((tape[x.id]??W.byId[x.id].px)-x.cost),0),basis=paid.reduce((n,x)=>n+x.n*x.cost,0);
    return (delta>=0?'Up $':'Down $')+Math.abs(delta).toFixed(2)+' · '+(delta>=0?'+':'−')+Math.abs(delta*100/basis).toFixed(1)+'% since you bought';
  },Object.fromEntries(Object.values(marks).map(c=>['pt-'+c.symbol.toLowerCase(),c.current.navPerShareUsd])));
  console.log('NAV-adjusted holder delta',holderDelta);
  check('P1-8', size, 'the portfolio shows profit and loss, in total and per coin', [holderDelta, '−$106.09 · −17.7%', '+$174.33 · +41.0%'].filter(w => !t.includes(w)).map(w => `no "${w}"`));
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
      if (!(y <= SIZES[size].height)) reach.push(`${n} coin(s): "Check out" ends ${y} px down`);
    }
    check('P1-9', size, '"Check out" is on screen in the cart without scrolling', reach);
  }

  // ---- P2: wording and small fixes
  await page.evaluate(() => { W.run('wal.off'); W.S.recent = []; W.S.cart = []; W.save(); W.draw(true); }); await go('#/', 400); t = await text('#main');
  if (/Try a \$100 cart/.test(t)) copy.push('retired Home action');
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
    const peek = await page.evaluate(() => Math.round(innerWidth - document.querySelectorAll('.p-picks > *,.p-activity > *')[2].getBoundingClientRect().left));
    check('KEEP', size, 'third Home tile still peeks in by about 32 px', Math.abs(peek - 32) <= 2 ? [] : `${peek} px`);
    await cart([['solana', 25]], 'buyer'); await go('#/checkout', 700);
    check('KEEP', size, 'checkout bar is opaque', await page.evaluate(() => { const s = getComputedStyle(document.querySelector('.w-cobar')); return s.backgroundColor === 'rgb(27, 26, 31)' && s.opacity === '1' ? [] : [s.backgroundColor]; }));
  }
  await go('#/',500);await click('.wallet-choice');
  check('P9-12',size,'all three practice sell outcomes live inside Demo',await page.locator('#over [data-act="demo.check"]').count()===3?'':'missing outcome');
  await page.keyboard.press('Escape');
  }
  if(!observedErrors[size])observedErrors[size]=[];
  observedErrors[size].push(...errors);
  if(phase==='orders')check('KEEP',size,'no console or page errors',observedErrors[size]);
  await browser.close();
}
// Agreement 1–27 are browser assertions. 28-M is always outstanding until device evidence.
// 28-E records an additional Chromium touch proxy, never a claim about Safari or real hardware.
const counts=Array.from({length:29},()=>({sizes:new Set,errors:[]}));
const labels=['','Pass 9 regression suite','26 first-chart bounds','Layout, first-load budget and browser health','Basket totals and reward','Shelf sequencing','Owned exclusion','Popular stays put and increments','Trade sizes and exclusions','SOL starter quote','Home cost cap','Pack visibility','Companion matrix','Atomic pack, merge, undo and named refusal','Excluded products','Distinct NAV integrity','Exposure first','Per-token first add and repeat','BTC-only hedge','Restricted suppression','Three locked products','Positive and capped cues','Price paths and copy','GRIFFAIN consistency','Missing catalog entries','Plain subtitles','Small-order prompts','Offer and checkout paths','28-E emulated hold only · device sign-off outstanding'];
async function extra(size){
 const browser=await launch();
 const phone=size==='phone',ctx=await browser.newContext({colorScheme:theme,viewport:SIZES[size],hasTouch:phone,isMobile:phone,reducedMotion:'reduce',timezoneId:'America/Denver'});
 const page=await ctx.newPage(),errors=[];
 const E=(fn,arg)=>page.evaluate(fn,arg), wait=ms=>page.waitForTimeout(ms),loc=s=>page.locator(s).first();
 page.setDefaultTimeout(5500);
 page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,180))});
 await page.goto(BASE+'/pages/home/'+size+'.html');await page.waitForFunction(()=>window.SH&&window.WP);
 const dark=await E(()=>matchMedia('(prefers-color-scheme: dark)').matches);
 const dir='screenshots/'+SIZES[size].width+'x'+SIZES[size].height+'-'+(dark?'dark':'light');
 const shot=async n=>{if(!process.env.CAPTURE)return;fs.mkdirSync(dir,{recursive:true});await wait(150);await page.screenshot({path:dir+'/'+n+'.png',animations:'disabled'})};
 const verify=(i,v,err)=>{counts[i].sizes.add(size);if(!v){let msg=String(err||labels[i]);console.error('MISMATCH',i,size,msg);counts[i].errors.push(size+' '+msg)}};
 const click=async selector=>{let a=loc(selector);await a.scrollIntoViewIfNeeded();if(phone)await a.tap();else await a.click();await wait(100)};
 const go=async route=>{await page.mouse.move(1,1);await E(async r=>{W.S.over=null;if(location.hash==='#/'+r)await W.goTo('#/'+r);else location.hash='/'+r},route);
 await page.waitForFunction(r=>W.S.route.name===(r===''?'home':r.startsWith('perps/tokens/')?'ptok':r==='perps/tokens'?'ptoks':r.split('/')[0])&&!document.documentElement.dataset.wait,route,{timeout:6000}).catch(()=>{});
 await wait(125);await E(()=>{scrollTo(0,0);document.querySelector('.wl').scrollTo(0,0)});await wait(75)};
 const set=async (who='new',cart=[])=>{await E(async ([w,l])=>{await W.run('who',w);Object.assign(W.S,{amt:25,cart:l.map(([id,usd])=>({id,usd})),land:{},fresh:null,over:null,heldCart:null,mode:'now',recent:[],payPlan:{},manualPay:false});W.draw(true)},[who,cart]);await wait(100)};
 const press=async n=>click('[data-act="'+n+'"]:visible');
 const slots=()=>E(()=>[...document.querySelectorAll('.w-rows>.w-row')].slice(0,9).map(x=>x.dataset.k.split(':')[1]));
 const order=['popular','ptoks','trios','keep','memes','bubbles','whale','blue',...(phone?[]:['week'])];
 const sequence=async (keep,open)=>{const want=order.filter(id=>(keep||id!=='keep')&&(open||id!=='ptoks')),got=await slots();verify(5,got.slice(0,want.length).join()===want.join(),got)};
 try{
 await E(()=>W.need('js/market'));await wait(350);await sequence(false,true);if(phone)verify(5,(await slots()).length===7&&await E(()=>document.body.scrollHeight<5000),'eight shelves under 5000px');
 await E(()=>{W.S.recent=['solana'];W.draw(true)});await sequence(true,true);
 const printPop=async label=>{const a=await E(()=>{const {floor,list,removed}=SH.popular();return {floor,list,removed}});
 console.log(label,size,'floor',a.floor,'top five (swaps, DEX USD, avg USD)');console.table(a.list.slice(0,5));console.log('All below $50');console.table(a.removed);
 verify(8,a.list.length===12&&a.list.every((x,i)=>x.avg>=a.floor&&Math.abs(x.dex/x.swaps-x.avg)<.001&&(!i||a.list[i-1].swaps>=x.swaps))&&a.removed.every(x=>x.avg<50))};
 await printPop('Visitor');
 await set('holder');
 // A5. The locked guest order above still applies before connect. The holder now has the LOL shelf.
 const holderOrder=['popular','ptoks','trios','pw_lol_rewards','pw_faster_week','pw_meme_board','pw_blue_chips',...(phone?[]:['whale','memes'])];
 verify(5,(await slots()).join()===holderOrder.join(),await slots());if(phone)verify(5,(await slots()).length===7&&await E(()=>document.body.scrollHeight<5000),'eight shelves under 5000px');await printPop('Holder');
 verify(6,await E(()=>SH.popular().list.every(x=>(W.holdingOf(x.id)?.usd||0)<1)&&document.querySelector('.w-row--popular').innerText.includes('not in your wallet yet')));
 const popular=()=>E(()=>[...document.querySelectorAll('.w-row--popular [data-coin]')].map(x=>x.dataset.coin));
 const old=await popular();await click('.w-row--popular .p-plus');await click('.w-row--popular .p-plus');
 verify(7,old.length===12&&old.join()===(await popular()).join()&&await E(i=>W.S.cart.find(x=>x.id===i)?.usd===50,old[0]));
 await set();await go('');
 const hp=await E(()=>SH.homePacks().map(p=>[p.name,SH.simulate(p.l).total,SH.simulate(p.l).lol]));
 console.log('Home quotes',hp);verify(10,hp.map(x=>x[0]).join()==='Three majors,Solana starter,AI trio,Meme trio'&&hp.every(x=>x[1]<=10200)&&hp[1][1]===10028&&hp[2][1]===10072&&hp[3][1]===10103&&await E(()=>SH.homePacks().every((p,i)=>{const q=SH.simulate(p.l),n=document.querySelectorAll('.s-home .s-box')[i];return n.textContent.includes(W.cents(q.total)+' with costs')&&n.textContent.includes(q.sigs.length+' signature')&&n.textContent.includes('Add all 3 · $100')})));
 await loc('.w-row--trios').scrollIntoViewIfNeeded();await wait(300);await shot('40-home-packs');
 const missing=fs.readFileSync(path.join(ROOT,'evidence/missing-history.csv'),'utf8').trim().split(/\r?\n/).slice(1).map(x=>x.split(',')[0]);
 verify(24,missing.length===14);
 const audit=async r=>{
 const m=await E(missing=>{
 let opening=[...document.querySelectorAll('.p-picks > article')],all=[...document.querySelectorAll('main .p-card')];
 const chart=document.querySelector('.p-picks .w-spark,.s-feature .s-token,.s-cat .nav-tape');
 const raw=document.querySelector('#main').innerText;
 return {y:chart?.getBoundingClientRect().top,over:document.documentElement.scrollWidth>visualViewport.width+.5||document.body.scrollWidth>visualViewport.width+.5,
 chip:all.some(x=>x.querySelector('.p-risk,.w-tile__lean,.w-tile__more')),neg:all.some(x=>x.querySelector('.s-cue')&&!(+x.dataset.move>0)),cues:opening.filter(x=>x.querySelector('.s-cue')).length,
 stale:all.filter(x=>missing.includes(x.dataset.coin)&&(W.S.route.name==='home'||opening.includes(x))).map(x=>x.dataset.coin),
 dash:!!raw.match(/vol spike|2 pts/i)||[...document.querySelectorAll('.p-card .w-spark__l')].some(x=>getComputedStyle(x).strokeDasharray!=='none'),
 sub:[...document.querySelectorAll('.w-row__why')].filter(x=>/[÷≥]|ratio|baseline|bps/i.test(x.innerText)).map(x=>x.innerText),single:[...new Set(opening.map(x=>x.querySelector('.p-stats div:last-child dt')?.innerText).filter(Boolean))]}} ,missing);
 console.log('First chart',size,r||'Home',m.y);verify(2,m.y>=0&&m.y<=(phone?271:204)+.01,r+' '+m.y);
 verify(3,!m.over&&!m.chip,r+' '+JSON.stringify(m));verify(21,!m.neg&&m.cues<=3&&m.single.length<=1,r+' '+JSON.stringify(m));verify(22,!m.dash,r);verify(24,!m.stale.length,m.stale.join());verify(25,!m.sub.length,m.sub.join())};
 await E(()=>{W.LOOK.all=true;W.draw(true)});await go('');await audit('');
 await E(()=>{W.LOOK.all=false;W.draw(true)});
 for(const k of PAGES.slice(1)){await go('c/'+k);await audit(k)}
 await go('perps');await audit('perps');await shot('41-perps');
 await go('perps/tokens');await audit('perps/tokens');await shot('42-perp-tokens');
 const products=['iVOL','VOL','BULL','BEAR','iBEAR','iBULL'];
 for(const s of ['w','m','d']){
 await click('[data-act=ptSpan][data-a="'+s+'"]');await wait(210);
 const pt=await E(()=>[...document.querySelectorAll('.s-cat .s-token')].map(x=>({txt:x.innerText,plus:!!x.querySelector('button'),line:x.querySelector('path.w-spark__l')?.getAttribute('d'),label:x.querySelector('.s-ref')?.innerText,title:x.querySelector('.s-id strong').innerText})));
 verify(15,pt.length===6&&pt.every(x=>x.txt.includes('Dec 25')&&x.line)&&new Set(pt.map(x=>x.line)).size===6&&!await loc('.ref-chart').count(),'NAV proof '+s);
 verify(16,pt.slice(0,6).every((x,i)=>x.txt.indexOf(x.title)===0&&x.txt.indexOf(products[i])>0)&&pt[4].title.startsWith('2× long')&&pt[5].title.startsWith('3× short'));
 verify(20,await E(()=>document.querySelector('.view-pt summary')?.innerText==='View-only tokens (3)'&&!document.querySelector('.view-pt').open&&document.querySelectorAll('.offline-pt').length===3&&!document.querySelector('.offline-pt button')));
 }
 for(const k of ['Long','Short','BTC','Multi-asset','HYPE','All']){await click('[data-act=ptFilter][data-a="'+k+'"]');verify(20,await loc('.s-cat').locator('.s-token').count()===({Long:3,Short:3,BTC:2,'Multi-asset':4,HYPE:2,All:6})[k],k)}
 for(const n of products){
 const id='pt-'+n.toLowerCase(),plus='.s-cat [data-coin="'+id+'"] .p-plus';
 await click(plus);verify(17,await E(id=>W.S.over?.name==='loss'&&W.S.over.id===id&&!W.S.cart.some(x=>x.id===id),id),n);
 if(n==='iVOL')await shot('43-first-add');
 await press('agreePT');await click(plus);verify(17,await E(id=>W.S.cart.find(x=>x.id===id)?.usd===50&&!W.S.over,id),n+' repeat');
 await E(()=>{W.S.cart=[];W.S.fresh=null;W.draw(true)})
 }
 await go('perps/tokens/iVOL');verify(14,!await loc('.s-box').count());
 await go('');await click('.wallet-choice');await click('[data-act=region][data-a="1"]');await sequence(false,false);
 for(let r of ['','coin/bitcoin','perps','perps/tokens','c/memes','c/hyperevm','portfolio','fees']){
 await go(r);const t=await loc('body').innerText();verify(19,r==='perps/tokens'?t.includes("Perp Tokens aren't available in your region.")&&!/iVOL|iBULL|BULL|iBEAR|SPACEANT/.test(t):!/\bPerp Tokens?\b|\biVOL\b|\biBULL\b|\bBULL\b|\biBEAR\b|SPACEANT|Ensemble/i.test(t),r+' '+t.match(/.{0,40}(Perp Token|iVOL|BULL|iBEAR|SPACEANT|Ensemble).{0,38}/i)?.[0]);}
 await click('.wallet-choice');await click('[data-act=region][data-a="0"]');await set();
 const matrix=await E(()=>['SOL','BTC','ETH','HYPE','WIF','VVV','JUP','MORPHO','CAKE','ENA'].map(sym=>{
 const c=W.coins.find(c=>c.sym===sym&&c.sale),p=SH.pack(c);return {sym,list:p?.l.map(x=>W.byId[x.id].sym).join(' '),net:p?.l.map(x=>WP.NET[x.chain].gas),total:p&&SH.simulate(p.l).total}}));console.table(matrix);
 const want=['SOL JUP RAY','BTC ETH SOL','ETH SOL HYPE','HYPE SOL JUP','WIF BONK PENGU','VVV VIRTUAL RENDER','JUP SOL RAY','MORPHO VIRTUAL VVV','CAKE ASTER TWT','ENA SOL JUP'];
 verify(12,matrix.every((x,i)=>x.list===want[i]&&x.net.slice(1).every(n=>n<=.25)&&x.total>=10000),JSON.stringify(matrix));
 for(let id of ['bitcoin','venice-token','dogwifcoin','solana']){
 await go('coin/'+id);await shot('44-'+id);
 const m=await E(()=>{const box=document.querySelector('.s-combo .s-box');if(!box)return null;
 return {label:box.innerText,height:box.offsetHeight,images:box.querySelectorAll('.s-items .w-coin:not(.w-net)').length,ends:['h3','.s-items','.s-total','.main'].map(k=>box.querySelector(k).getBoundingClientRect().bottom),top:box.getBoundingClientRect().top}});
 verify(11,m&&m.top>0&&m.height<=210&&m.images>=3&&(phone?Math.max(...m.ends.slice(0,3))<784:m.ends[3]<900),id+JSON.stringify(m));
 if(id==='solana')verify(9,/SOL\s*\$50[\s\S]*JUP\s*\$25[\s\S]*RAY\s*\$25/.test(m.label)&&m.label.includes('$100.28 with costs')&&m.label.includes('+25 LOL'),m.label)
 }
 await click('.s-combo [data-act=trio]');verify(13,await E(()=>W.S.cart.map(x=>x.usd).join()==='50,25,25'));
 await press('undo');verify(13,await E(()=>!W.S.cart.length));
 await E(()=>{W.S.declines.raydium=true});await click('.s-combo [data-act=trio]');verify(13,await E(()=>W.S.cart.length===0&&/RAY/.test(W.S.fresh?.note)),'blocked RAY');
 await E(()=>{W.S.declines={};W.S.fresh=null;W.S.cart=[{id:'solana',usd:10}];W.draw(true)});await click('.s-combo [data-act=trio]');verify(13,await E(()=>W.S.cart[0].usd===60&&W.S.cart.length===3));await press('undo');verify(13,await E(()=>W.S.cart.length===1&&W.S.cart[0].usd===10));
 await set();await go('coin/usd-coin');verify(14,!await loc('.s-box').count());await go('coin/'+await E(()=>W.coins.find(x=>x.stock).id));verify(14,!await loc('.s-box').count());
 await set('holder',[['bitcoin',1200]]);await go('coin/bitcoin');verify(18,!await loc('.s-hedge').count(),'cart-only');
 for(let n of [119,1200]){await E(n=>{W.S.wallet.money=W.S.wallet.money.filter(x=>x.id!=='bitcoin').concat([{id:'bitcoin',chain:'ethereum',n:n/W.byId.bitcoin.px}]);W.draw(true)},n);
 verify(18,n===119?!await loc('.s-hedge').count():(await loc('.s-hedge').innerText()).includes('Add $100 of VOL'),n)}
 await go('portfolio');verify(18,await loc('.s-hedge').count()===1);await shot('45-hedge');
 const grain=await E(async()=>{await W.lines('w',W.byId.griffain);let d=document.createElement('div'),c=W.byId.griffain;d.innerHTML=W.tile(c,{span:'d'});const v=x=>d.querySelector(x)?.innerText,p=W.changeOf(c,'w');
 return [d.firstElementChild.dataset.span,v('.p-window span'),v('.p-window small'),W.price(c.px/(1+p/100)),+d.firstElementChild.dataset.move===p,!!d.querySelector('path.w-spark__l')]});
 verify(23,grain[0]==='w'&&grain[1]==='7D'&&grain[2]==='from '+grain[3]&&grain[4]&&grain[5],grain);
 const reconcile=async()=>{const x=await E(()=>{
 const q=WP.order(),paper=document.querySelector('.w-slip__paper'),total=paper.querySelector('.w-bill')||paper;
 const a=total.innerText.split('\n').filter(t=>/^\$[\d,.]+$/.test(t)).map(t=>+t.replace(/[$,]/g,''));
 return [q.total,q.coins+q.fee+q.netSum+q.bridge+q.keep+q.extra,q.lol,a,W.cents(q.total),paper.innerText.includes(W.cents(q.total))]});
 verify(4,x[0]===x[1]&&x[5]&&x[3].length>2&&Math.abs(x[3].slice(0,-1).reduce((a,b)=>a+b,0)-x[3].at(-1))<.00001,JSON.stringify(x))};
 for(const id of ['ethena','solana']){
 await set('buyer',[[id,25]]);await go('cart');await reconcile();verify(26,!await loc('.s-small').count(),id+' low cost cart');await go('coin/'+id);verify(26,!await loc('.s-small').count(),id+' low cost coin')}
 await set('buyer',[['solana',100],['ethereum',25],['dogwifcoin',25]]);await go('cart');await shot('46-cart');await reconcile();
 verify(4,await E(()=>WP.order().lol===56.25&&document.querySelector('.w-slip__paper').innerText.includes('56.25 LOL')));verify(27,await page.locator('.s-offer').count()<=1);
 await go('checkout');await reconcile();verify(27,!await loc('.s-offer,.s-hedge,.s-box,.s-pair,.s-small').count());await shot('47-checkout');
 const budget=Number(fs.readFileSync(path.join(ROOT,'evidence/build.log'),'utf8').match(/FIRST LOAD ([0-9.]+)/)[1]);
 verify(3,budget<=170&&errors.length===0,errors.join()+' first '+budget);
 await go('');await set();await wait(250);
 const key=await loc('.p-picks a.w-tile__look').boundingBox();
 if(phone){
 const cd=await ctx.newCDPSession(page);await E(()=>{window.menus=0;document.addEventListener('contextmenu',e=>{if(!e.defaultPrevented)window.menus++})});
 const touch=async(type,dx=0)=>cd.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x:key.x+70+dx,y:key.y+125}]});
 await touch('touchStart');await wait(760);await touch('touchEnd');await wait(300);
 verify(28,await E(()=>W.S.over?.name==='quick'&&!window.menus&&!getSelection().toString()),'touch proxy');await shot('48-quick-view')
 }else{await page.keyboard.press('Escape');await loc('.p-picks a.w-tile__look').focus();await page.keyboard.press('Space');await wait(420);verify(28,await E(()=>W.S.over?.name==='quick'),'keyboard proxy')}
 }catch(e){console.error('INTERRUPTED',size,e);counts[3].errors.push(size+' '+e.message)}finally{await browser.close()}
}

(async()=>{
for(theme of (process.env.THEME?[process.env.THEME]:['light','dark']))for(const height of (process.env.HEIGHT?[Number(process.env.HEIGHT)]:[664,844])){
 results.length=0;for(const v of counts){v.sizes.clear();v.errors=[]}
 SIZES.phone.height=height;
 console.log('PASS 19',theme,SIZES);
 const sizes=Object.keys(SIZES);
 if(!process.env.P16_ONLY){
 if(!process.env.P15_ONLY&&!process.env.P14_ONLY){
 if(!process.env.P13_ONLY&&!process.env.P12_ONLY&&!process.env.NAV_ONLY){
 for(const size of sizes)for(const phase of ['catalog','stress','orders']){
   const first=results.length;
   for(let attempt=1;;attempt++){
    console.log('Batch',size,phase,attempt);
    try{await run(size,phase);break}
    catch(e){
      if(attempt>=3||!/crash|target.*closed|SIGKILL/i.test(e.message))throw e;
      console.log('Interrupted batch',size,phase,e.message.slice(0,85));results.length=first;
    }
   }
 }
 const legacy=results.length===70&&results.every(x=>x.ok);
 for(const s of sizes){counts[1].sizes.add(s);await extra(s)}
 if(!legacy)counts[1].errors.push("70 legacy passes required");
 for(let i=1;i<=28;i++){const c=counts[i];if(c.sizes.size!==2)c.errors.push('Incomplete size coverage');check('A'+i,'both',labels[i],c.errors)}
 }
 if(!process.env.P13_ONLY&&!process.env.P12_ONLY&&!process.env.BASE_ONLY)await require(path.join(ROOT,'evidence/navigation11.cjs'))({BASE,ROOT,SIZES,theme,launch,check});
 if(!process.env.P13_ONLY&&!process.env.NAV_ONLY&&!process.env.BASE_ONLY)await require(path.join(ROOT,'evidence/pass12.cjs'))({BASE,ROOT,SIZES,theme,launch,check});
 if(!process.env.P12_ONLY&&!process.env.NAV_ONLY&&!process.env.BASE_ONLY)await require(path.join(ROOT,'evidence/pass13.cjs'))({BASE,ROOT,SIZES,theme,launch,check});
 }
 if(!process.env.P15_ONLY&&!process.env.BASE_ONLY&&!process.env.NAV_ONLY&&!process.env.P12_ONLY&&!process.env.P13_ONLY)await require(path.join(ROOT,"evidence/pass14.cjs"))({BASE,ROOT,SIZES,theme,launch,check});
 if(!['P12_ONLY','P13_ONLY','P14_ONLY','NAV_ONLY','BASE_ONLY'].some(k=>process.env[k]))await require(path.join(ROOT,'evidence/pass15.cjs'))({BASE,ROOT,SIZES,theme,launch,check});
 }
 if(!['P12_ONLY','P13_ONLY','P14_ONLY','P15_ONLY','NAV_ONLY','BASE_ONLY'].some(k=>process.env[k]))await require(path.join(ROOT,'evidence/pass16.cjs'))({BASE,ROOT,SIZES,theme,launch,check});
 const bad=results.filter(x=>!x.ok);
 console.log((results.length-bad.length)+' of '+results.length+' checks passed');
 console.log('28-E emulated. 28-M physical Safari + Android PENDING.');
 if(bad.length)process.exitCode=1;
}
})().catch(e=>{console.error(e);process.exit(2)});
