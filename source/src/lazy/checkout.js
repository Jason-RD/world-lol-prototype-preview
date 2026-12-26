// The checkout. Change what pays, how fast, or where a coin lands: the picture, the bill, the signatures and the LOL follow at once.
import { riskLine, got, S, ACT, VIEW, CHAIN, byId, nm, usd, cents, exact, lolText, leastOf, amount, share, t, w, at, ico, go, esc, each, cls, href, pic, pile, lolPic, chainPic, btn, link, crumbs, act, chainsText, sums, sample, inPage, split, maxOf, draw } from '../core/api.js';
import { affordable, canPay, inBasket, choosePay, pxOf, order, payOf, payKeys, free, sourcesFor, troubles, saver, flowBox, stepText, modes, spread, bill, earn, ask, nSigs, start, startSlow, secsText, list, NET, laneCost, atOnce, landChip } from './pay.js';
function signatureMap(q){
 const count=q.sigs.length,slow=q.mode!=='now',actions={permit:'Permit',allow:'Token approval',all:'Batch',swap:'Swap',mint:'Vault deposit',bridge:'Bridge',credit:'Fund perps',redeem:'Redeem',box:'Open Order Box'};
 const names=s=>s.legs.map(k=>q.legs.find(x=>x.k===k)?.b.sym).filter(Boolean).join(' + ');
 const sigs=q.sigs.map((s,i)=>`<li data-sign="${s.kind}"><b>${actions[s.kind]} · ${CHAIN[s.chain]}</b><small>${esc(byId[s.id].sym)} · ${cents(s.cents)} ${['permit','allow'].includes(s.kind)?'limit · no second payment':'→ '+esc(names(s))}</small></li>`).join('');
 const paths=q.legs.map(x=>{
  const steps=[],from=CHAIN[x.from.chain],to=CHAIN[x.to.chain];
  let box=false;
  const schedule=()=>{if(slow&&!box){box=true;const m=S[q.mode];steps.push(`${q.mode==='turtle'?'Turtle':'Fox'} Order Box · ${q.slices} slices every ${m.every} min${q.mode==='fox'?' · sell-back cap '+m.cap+'%':''}`)}};
  for(const s of x.steps){
   if(s.k==='bridge')steps.push(`${s.provider} · ${from} → ${to} · ${s.secs}s estimate`);
   else if(s.k==='swap'){
    if(s.chain===x.to.chain)schedule();
    steps.push(`${s.router} · ${esc(s.p)} → ${esc(s.q)} on ${CHAIN[s.chain]}${slow&&s.chain===x.to.chain?' × '+q.slices:''} · ${s.v.map(([n,v])=>esc(n)+' '+v+'%').join(', ')}`)
   }else if(s.k==='mint')steps.push(`Ensemble · deposit HyperEVM USDC → mint ${esc(x.b.sym)} · 0.1% included`);
   else steps.push(esc(stepText(s)));
  }
  schedule();
  return `<div class="route-path"><b>${cents(x.usd*100)} of ${esc(x.b.sym)} · ${to}</b><small>${esc(x.a.sym)} on ${from} · ${x.cross?'cross-chain':'same chain'} · ${x.slip}% slippage limit</small><ol>${steps.map(t=>'<li>'+t+'</li>').join('')}</ol></div>`
 }).join('');
 return `<details class="tx-map" data-k="transaction-map"><summary>Transaction &amp; Signature Map <b>${count} signature${count===1?'':'s'}</b></summary>
 <small>Demo · ${S.manualPay?'Your selection':'Automatic funding'} · ${q.by.map(b=>esc(payOf(b.key).sym)+' on '+CHAIN[payOf(b.key).chain]+' '+cents(b.cents)).join(' + ')}</small>
 <h3>What you sign</h3><ol>${sigs}</ol><small>${S.batch?'Compatible steps are batched per chain. ':''}The router handles the remaining steps.${slow?' Scheduled slices need no further signatures.':''}</small><h3>Where the money goes</h3>${paths}</details>`
}

function compact(q){
 const pay=S.pay==='mix'?q.by.length+' balances':payOf(S.pay).sym+' · '+CHAIN[payOf(S.pay).chain];
 return `<div class="purchase-summary">${q.legs.filter(x=>!x.k.endsWith("~2")).map(x=>`<div>${pic(x.b,32)}<span>${esc(x.b.pt?x.b.name:x.b.sym)} · ${CHAIN[x.to.chain]}<small>${esc(x.to.addr||'Demo wallet')}${x.b.bps?' · '+x.b.bps/100+'% fee':''}</small></span><b>${cents(Math.round(q.legs.filter(z=>z.b.id===x.b.id).reduce((n,z)=>n+z.usd,0)*100))}</b></div>`).join('')}</div>
 <details class="change-pay" data-k="fund"><summary><b>Pay with</b> ${esc(pay)} <u>Change</u></summary>${payWith()}</details>${globalThis.P13?.hints(q)||''}`
}
const least = () => S.cart.reduce((a, x) => a + leastOf(byId[x.id]), 0), ownAt = (k) => S.wallet?.accounts[k === 'solana' ? 'solana' : 'evm'];
/** the same button as in the cart: the network and the address of one line, and the window that changes both */
/** the wallets that the coins of this order land in */
const lands = (q) => { const k = [...new Set(q.legs.filter((x) => !x.to.addr).map((x) => (x.to.chain === 'solana' ? 'solana' : 'evm')))], other = q.legs.filter((x) => x.to.addr).length; return `<p class="w-recv">${ico('wallet')}<span>${S.wallet ? `${esc(t('recv.t|Receiving wallets:'))} ${each(k, (z) => `<b>${chainPic(z === 'solana' ? 'solana' : 'ethereum')}${esc(S.wallet.accounts[z] || t('recv.none|none yet'))}</b>`)}${other ? `<b>${esc(t(other === 1 ? 'recv.1|1 other address' : 'recv.n|{n} other addresses', { n: String(other) }))}</b>` : ''}` : esc(t('recv.0|Everything lands in your own wallets, one address for each kind of chain. Connect one and they stand here.'))}</span></p>`; };
const opt = (key, q, low) => {
  const blocked=inBasket(key),on = S.pay === key, mix = key === 'mix', p = mix ? null : payOf(key), cost = q.netSum + q.bridge, src = mix ? q.by.map(x=>payOf(x.key)) : [], poor = S.wallet && !low && q.by.some((b) => b.cents > free(b.key)), say = blocked?`<small>You’re buying ${esc(p.sym)}</small>`:`<small class="${low ? 'is-low' : ''}">${low ? ico('check') : ''}${esc(poor ? t('pay.poor|Not enough') : low ? t('pay.low|Lowest, {n}', { n: cents(cost) }) : t('pay.cost|{n} costs', { n: cents(cost) }))}</small>`;
  if (mix) return `<button type="button" class="w-payo w-payo--mix" aria-pressed="${on}" ${go('co.pay', key)}>${pile(src.map((x) => x.c), 32)}<span class="w-payo__n"><b>${esc(t('pay.mix|Mix {n} balances', { n: String(src.length) }))}</b>${say}</span></button>`;
  return `<button type="button" class="w-payo" ${blocked?'disabled':''} aria-pressed="${on}" ${go('co.pay', key)}>${pic(p.c, 40, { on: p.chain, now: 1 })}<span class="w-payo__n"><b>${esc(p.sym)}</b><small>${esc(CHAIN[p.chain])}</small></span><span class="w-payo__b">${S.wallet ? `<b>${esc(cents(free(key)))}</b>` : ''}${say}</span></button>`;
};
function payWith() {
  const keys = payKeys(); if (S.wallet && !keys.length) return ''; const several = S.wallet && (S.pay==='mix'||order('mix').by.length>1), l = [...keys, ...(several ? ['mix'] : [])], q = Object.fromEntries(l.map((k) => [k, order(k)])), cost = (k) => q[k].netSum + q[k].bridge, fits = k=>!inBasket(k)&&canPay(k,q[k]), ok = l.filter(fits), best = Math.min(...ok.map(cost)), top = ok.find(k=>cost(k)===best), all = S.look.pays || l.length <= 6, cut = all ? l : [...new Set([S.pay, top, 'mix', ...l].filter((k) => l.includes(k)))].slice(0, 6), show = l.filter((k) => cut.includes(k));
  const allowed=ok.sort((a,b)=>cost(a)-cost(b)),other=l.filter(k=>!fits(k));
 return `${S.manualPay?'<button class="auto-pay" data-act="co.auto">Use automatic funding</button>':'<p>Automatic · local stablecoins first, then bridge and gas costs.</p>'}<div class="w-pays">${each(allowed,k=>opt(k,q[k],k===top))}</div>${other.length?`<details data-k="poor"><summary>Other balances (not enough)</summary><div class="w-pays">${each(other,k=>opt(k,q[k],false))}</div></details>`:''}`;
}
const addrOf = (kind) => ({ solana: ['solana', 'Solana'], evm: ['ethereum', t('wal.evm|Ethereum, Base, BNB Chain and the others')] })[kind];
function trouble(q) {
  const conflict=globalThis.WLVol?.exceeded();
  if(conflict){const c=byId[conflict.id];return '<div class="w-note w-note--bad" id="fix"><div><b>'+c.sym+' capacity changed</b><p>The remaining Demo limit is '+usd(W.maxOf(c))+'. Adjust or remove '+c.sym+' before continuing.</p><a href="#/cart">Edit cart</a></div></div>'}
  return each(troubles(q), (x) => {
    if (x.k === 'empty') return `<div class="w-note" id="fix">${ico('wallet')}<div><b>${esc(t('fix.empty|This wallet has nothing to pay with yet'))}</b><p>${esc(t('fix.empty.y|Send USDC, SOL or ETH to one of your addresses. It shows up here by itself, usually within a minute.'))}</p><ul class="w-addr">${each(Object.entries(S.wallet.accounts).filter(([, v]) => v), ([k, v]) => `<li>${chainPic(addrOf(k)[0])}<span><b>${esc(addrOf(k)[1])}</b><code>${esc(v)}</code></span><button type="button" class="w-tool w-tool--i" ${go('co.copy', v)} ${at('aria-label', 'wals.copy|Copy the address {a}', { a: v })}>${ico(S.look.copied === v ? 'check' : 'copy')}</button></li>`)}</ul><div class="w-note__b">${btn('ink', 'fix.empty.go|In this demo: put $500 in', go('co.money'), null, { cls: 'w-btn--s' })}</div></div></div>`;
    if (x.k === 'home') { const c = CHAIN[x.x.to.chain]; return `<div class="w-note w-note--bad" id="fix">${ico('stop')}<div><b>${esc(t('fix.home|{n} lands on {c}, and this wallet has no address there', { n: nm(x.x.b), c }))}</b><p>${esc(t('fix.home.y|Add a wallet that works on {c}, or take the coin out. The rest of the cart can go ahead.', { c }))}</p><div class="w-note__b">${btn('ink', 'fix.home.go|Add a wallet for {c}', go('co.addr', x.kind), { c }, { cls: 'w-btn--s' })}${btn('line', 'fix.drop|Take {n} out', go('drop', x.x.b.id), { n: x.x.b.sym }, { cls: 'w-btn--s' })}</div></div></div>`; }
    const alt=affordable().find(k=>k!==S.pay),mixOk=S.pay!=='mix'&&payKeys().length>1&&canPay('mix');
    const swap = alt ? btn('ink', 'fix.other|Pay with {a} on {b}', go('co.pay', alt), { a: payOf(alt).sym, b: CHAIN[payOf(alt).chain] }, { cls: 'w-btn--s' }) : '', several = mixOk ? btn('line', 'fix.mix|Use several balances', go('co.pay', 'mix'), null, { cls: 'w-btn--s' }) : '';
    if (x.k === 'short') { const n = most(); return `<div class="w-note w-note--bad" id="fix">${ico('stop')}<div><b>${esc(t('fix.short|{a} on {b} is not enough', { a: x.p.sym, b: CHAIN[x.p.chain] }))}</b><p>${esc(t('fix.short.y|This order needs {n}. You can spend {m} there.', { n: cents(x.need), m: cents(x.have) }))}${alt?' '+esc(payOf(alt).sym+' on '+CHAIN[payOf(alt).chain]+' covers it for '+cents(order(alt).total)+' in all.'):''}</p><div class="w-note__b">${swap}${several}${n >= least() ? btn('line', 'fix.less|Spend {n} instead', go('co.fit', n), { n: usd(n) }, { cls: 'w-btn--s' }) : ''}</div></div></div>`; }
    if (x.k === 'same') return `<div class="w-note w-note--bad" id="fix">${ico('stop')}<div><b>${esc(t('fix.same|You would pay for {n} with {n}', { n: x.x.b.sym }))}</b><div class="w-note__b">${swap}${btn('line', 'fix.drop|Take {n} out', go('drop', x.x.b.id), { n: x.x.b.sym }, { cls: 'w-btn--s' })}</div></div></div>`;
    const coin = byId[NET[x.p.chain].native].sym; if (x.soft) return `<div class="w-note">${ico('check')}<div><b>${esc(t('fix.gas.on|The network on {b} is paid out of your {a}', { a: x.p.sym, b: CHAIN[x.p.chain] }))}</b><p>${esc(t('fix.gas.on.y|{n}, already on the bill.', { n: cents(x.need) }))} <button type="button" class="w-inline" ${go('co.gas', '')}>${w('span', '', 'tray.undo|Undo')}</button></p></div></div>`;
    return `<div class="w-note w-note--bad" id="fix">${ico('stop')}<div><b>${esc(t('fix.gas|There is no {s} on {b} to pay its network', { s: coin, b: CHAIN[x.p.chain] }))}</b><p>${esc(t('fix.gas.y|{b} takes its network cost in {s}. Your money there can’t move without it.', { s: coin, b: CHAIN[x.p.chain] }))}</p><div class="w-note__b">${btn('ink', 'fix.gas.go|Take {n} from the {a} instead', go('co.gas', '1'), { n: cents(x.need), a: x.p.sym }, { cls: 'w-btn--s' })}${swap}</div></div></div>`;
  });
}
/** a coin whose pools are small for this order: smaller, or slower */
function thinNote(q) {
  const x = q.legs.reduce((a, y) => (!a || y.hit > a.hit ? y : a), null), huge = q.legs.find((y) => y.usd > 25e3); if (!x || S.mode !== 'now' || (x.hit < 1 && !huge)) return '';
  if (x.hit < 1) return `<div class="w-note w-note--warn" data-k="thin">${ico('turtle')}<div><b>${esc(t('huge.t|{n} at once is a lot for one trade', { n: usd(huge.usd) }))}</b><p>${esc(t('huge.y|The Turtle buys {n} in slices over some hours, so one bad moment counts for less.', { n: nm(huge.b) }))}</p><div class="w-note__b">${btn('ink', 'thin.slow|Buy it slowly instead', go('mode.set', 'turtle'), null, { cls: 'w-btn--s' })}</div></div></div>`;
  const n = Math.max(5, Math.floor(x.b.pool * .5 / 160 / 5) * 5);
  return `<div class="w-note w-note--warn" data-k="thin">${ico('turtle')}<div><b>${esc(t('thin.t|This order moves the price of {n} by {p}', { n: nm(x.b), p: share(x.hit, 1) }))}</b><p>${esc(t('thin.y|Its pools hold {m}. All at once, the last dollars buy at a worse price, and it can slip up to {s} more.', { m: usd(Math.round(x.b.pool)), s: share(x.slip, 0) }))}</p><div class="w-note__b">${slowOk() ? btn('ink', 'thin.slow|Buy it slowly instead', go('mode.set', 'turtle'), null, { cls: 'w-btn--s' }) : ''}${n < x.usd ? btn('line', 'thin.less|Spend {n} on it', go('co.part', x.b.id + ':' + n), { n: usd(n) }, { cls: 'w-btn--s' }) : ''}</div></div></div>`;
}
/** the most that can be spent in all from the chosen balance, whole dollars */
function most() { const keep = S.cart; let n = keep.reduce((a, x) => a + x.usd, 0); for (let i = 0; i < 40; i++) { const l = keep.map((x) => ({ usd: x.usd, max: maxOf(byId[x.id]), min: leastOf(byId[x.id]) })), s = split(Math.max(least(), n), l, false); S.cart = keep.map((x, j) => ({ ...x, usd: s.usd[j] })); const b = order().by.find((y) => y.cents > free(y.key)); if (!b) { S.cart = keep; return n; } n = Math.min(n - 1, Math.floor(n * free(b.key) / b.cents)); if (n < least()) break; } S.cart = keep; return 0; }
function coinRow(x) {
  const c = x.b, slow = S.mode !== 'now' && !S.cart.some((y) => atOnce(byId[y.id])); return `<li class="w-cl w-paint--${c.paint}" data-testid="cart-line" data-k="co-${c.id}" data-coin="${c.id}">${pic(c, 48, { on: x.to.chain, now: 1 })}<div class="w-cl__n"><b>${esc(nm(c))}${c.pt?' · Can go to zero':''}</b>${caution(c)}<span>${esc(t(c.pt ? 'line.get.pt|About {n} shares of {s}, at least {m}' : 'line.get|About {n} {s}, at least {m}', { n: amount(x.get), s: got(c), m: amount(x.least) }))}</span></div><div class="w-cl__a">${act(c.id)}</div>
<div class="w-cl__w">${landChip(c)}<details class="w-steps2"><summary>${ico('bridge')}<span>${esc(slow ? t(x.cross ? 'way.slow.far|Crosses once, then {n} slices' : 'way.slow|{n} slices', { n: String(S[S.mode].slices) }) : (x.steps.length === 1 ? t('way.1|1 step') : t('way.n|{n} steps', { n: String(x.steps.length) })) + ', ' + secsText(x.secs, t).toLowerCase())}</span>${ico('dn')}</summary><ol>${each(x.steps, (s) => `<li>${chainPic(s.chain)}<span>${esc(stepText(s))}${s.v?.length > 1 ? sample() : ''}</span></li>`)}</ol><dl class="w-bill w-bill--in">${atOnce(c) ? '' : `<div><dt>${esc(t('way.hit|Your order moves the price'))}</dt><dd>${x.hit < .01 ? esc(t('way.hit.0|hardly')) : share(x.hit, 2)}</dd></div>`}${x.vault ? `<div><dt>${esc(t('way.vault|Vault’s fee, inside the price'))}</dt><dd>${exact(x.vault)}</dd></div>` : ''}<div><dt>${esc(t('way.slip|Most it may slip'))}</dt><dd>${share(x.slip, x.slip % 1 ? 1 : 0)}</dd></div><div><dt>${esc(t('way.fee|Store fee {r}', { r: c.bps === 100 ? '1%' : c.bps ? '0.25%' : '0%' }))}</dt><dd>${exact(x.fee)}, +${lolText(x.lol)} LOL</dd></div>${x.cross ? `<div><dt>${esc(t('way.cross|Its part of the bridge'))}</dt><dd>${cents(Math.round(laneCost(x.usd)))}</dd></div>` : ''}</dl></details></div></li>`;
}
const go2 = (q, hard) => (S.paused ? btn('main', 'co.paused|Buying is paused', null, null, { cls: 'w-btn--full', off: true }) : S.old >= 60 ? btn('ink', 'co.old|Get a fresh price first', go('strip.ok'), null, { cls: 'w-btn--full' }) : !S.wallet ? btn('main', 'co.connect|Connect a wallet to pay', go('wal.open'), null, { cls: 'w-btn--full', icon: 'wallet' }) : hard ? btn('ink', 'co.fix|See what is missing', go('co.see'), null, { cls: 'w-btn--full' }) : status()==='fail' ? btn('main','co.blocked|Review blocked coin',go('co.failure'),null,{cls:'w-btn--full'})
  : status()==='busy' ? btn('main','co.checking|Checking…',null,null,{cls:'w-btn--full',off:true})
  : status()==='unknown' ? btn('main','co.retry|Try sell check again',go('co.sign'),null,{cls:'w-btn--full'})
  : btn('main', S.mode === 'now' ? 'co.sign|Check & Buy · {total}' : S.mode === 'fox' ? 'co.sign.fox|Send out the Fox' : 'co.sign.turtle|Send out the Turtle', go('co.sign') + ' data-testid="pay"', {total:cents(q.total)}, { cls: 'w-btn--full', icon: S.mode === 'now' ? 'sign' : S.mode }));
const slowMin = () => Math.min(...S.cart.map((x) => x.usd)), slowOk = () => slowMin() >= 10 && !S.cart.some((x) => atOnce(byId[x.id]));
Object.assign(ACT, {
  'co.failure': () => {
    const button=document.querySelector('#sellgate [data-act="co.removeFail"]');
    button?.focus({preventScroll:true});
    button?.scrollIntoView({block:'center'});
    return false;
  },
  'co.auto':()=>globalThis.WP.automatic(), 'co.pay': (k) => { if(inBasket(k))return;S.manualPay=true;S.payPlan={};S.pay = k; S.gasless = false; }, 'co.all': () => { S.look.pays = 1; }, 'co.gas': (v) => { S.gasless = !!v; }, 'co.see': () => { if (inPage) document.getElementById('fix')?.scrollIntoView({ block: 'center', behavior: 'smooth' }); return false; },
  'co.copy': (v) => { try { navigator.clipboard?.writeText(v).catch(() => {}); } catch { /* the address stays on the page */ } S.look.copied = v; S.live = t('live.copied|Copied'); if (inPage) setTimeout(() => { S.look.copied = null; draw(true); }, 1600); }, 'co.money': () => { S.wallet.money = [...S.wallet.money, { id: 'usd-coin', chain: 'solana', n: 500, cost: null }, { id: 'solana', chain: 'solana', n: .05, cost: null }]; S.pay = 'usdc-solana'; S.live = t('live.money|$500 of USDC arrived on Solana'); },
  'co.addr': (kind) => { S.wallet.accounts = { ...S.wallet.accounts, [kind]: kind === 'solana' ? '7xKq…9fDz' : '0x4c1E…a07B' }; S.live = t('live.addr|Added. The coin has a place to land now'); },
  'co.fit': (n) => { ACT.spend(+n); }, 'co.part': (a) => { const [id, n] = a.split(':'); S.cart = S.cart.map((x) => (x.id === id ? { ...x, usd: +n } : x)); }, 'co.land': (a) => { const [id, k] = a.split(':'); S.land = { ...S.land, [id]: k }; },
  'co.sign': async () => {
    if(globalThis.WLVol?.exceeded()||S.paused||S.old>=60||!S.wallet||!S.cart.length||!canPay(S.pay)||troubles(order()).some(t=>!t.soft))return;
    if(!await sellGate())return;
    if(globalThis.WLVol?.exceeded()||S.route.name!=='checkout'||!S.wallet||S.paused||S.old>=60)return; if (S.mode !== 'now' && !slowOk()) S.mode = 'now'; const q = order(); if (troubles(q).some((x) => !x.soft)) { ACT['co.see'](); return; } ask({ kind: 'buy', q, again: () => order(), make: (only) => (S.mode === 'now' ? start('buy', order(), only) : startSlow(order(), 'buy', only)) }); },
});
VIEW.checkout = { title: () => t('title.checkout|Check out'), enter: () => { S.fresh=null;gate=null;runId++; if (S.wallet && S.pay !== 'mix' && !payKeys().includes(S.pay)) S.pay = payKeys()[0] || S.pay; if (!S.wallet && S.pay === 'mix') S.pay = 'usdc-solana'; }, html: () => {
  if (!S.cart.length) return `${crumbs([['tab.home|Home', ''], ['title.checkout|Check out']])}<section class="w-none"><div class="w-none__p">${pile(['solana', 'ethereum', 'aave'].map((i) => byId[i]), 72, 3)}</div><h1 class="w-h1">${esc(t('co.none|There is nothing to check out yet'))}</h1><div class="w-ordn">${link('main', 'cart.none.a|Find coins', 'all')}${btn('line', 'slip.try|Try a $100 cart', go('addMany.ex'))}</div></section>`;
  for (const m of ['turtle', 'fox']) if (S.mode === m) { const k = spread(S[m].slices, slowMin()); if (k !== S[m].slices && k > 1) S[m] = { ...S[m], slices: k }; } if (S.mode !== 'now' && !slowOk()) { if(S.cart.some(x=>byId[x.id].pt)&&S.cart.some(x=>!byId[x.id].pt))S.beforeSplitMode=S.mode; S.mode = 'now' } if (!S.wallet && S.pay === 'mix') S.pay = 'usdc-solana'; if (S.wallet && S.pay !== 'mix' && !payKeys().includes(S.pay)) S.pay = payKeys()[0] || 'usdc-solana';
  const q = order(), hard = globalThis.WLVol?.exceeded() || troubles(q).some((x) => !x.soft), s = sums(S.cart, byId), best = saver(q), far = q.lanes.length, much = q.share > 5;
  return `${crumbs([['tab.home|Home', ''], ['cartbtn.word|Cart', 'cart'], ['title.checkout|Check out']])}${S.heldCart?'<section class="m-info">Your original cart is saved. <button data-act="resumeCart">Return to cart</button></section>':''}<div class="w-ck"><div class="w-ck__main"><header class="w-ordh"><div><h1 class="w-h1">${esc(t('title.checkout|Check out'))}</h1><p>${esc(chainsText(s))}</p></div><a class="w-txtbtn" href="${href('cart')}">${w('span', '', 'co.edit|Edit the cart')}${ico('right')}</a></header>
${compact(q)}${signatureMap(q)}${trouble(q)}
${q.coins>=100000?modes(q.legs):''}
<details class="order-options" data-k="options" ${(S.mode!=='now'||S.cart.some(x=>byId[x.id].pt))?'open':''}><summary>More options</summary>
${moneyView(q)}${S.cart.some(x=>byId[x.id].pt)?`<div class="s-split">Perp Tokens can go to zero. Turtle and Fox need a separate spot order. ${S.cart.some(x=>!byId[x.id].pt)?'<button class="s-btn" data-act="splitPT">Order spot coins separately</button>':'<a href="#/cart">Edit cart</a>'}</div>`:''}
${flowBox(q.legs, far ? ((a) => (q.chains.length === 1 ? t('co.way.to|{a} to {c}, one order', { a, c: CHAIN[q.chains[0]] }) : t('co.way.far|{a}, {n} chains, one order', { a, n: String(q.chains.length) })))(q.by.length === 1 ? t('co.way.a|One payment') : t('co.way.b|{n} payments', { n: String(q.by.length) })) : t('co.way|All on {c}, no bridge', { c: list(q.chains.map((k) => CHAIN[k])) }), S.mode === 'now' ? secsText(q.secs, t) : t(q.bridge ? 'co.way.slow|Crosses once, then buys in slices' : 'co.way.slow0|Buys in slices'))}
${best ? `<p class="w-save">${ico('bridge')}<span>${esc(t('co.save|{c} also lives on {k}, where your money is.', { c: nm(best.x.b), k: CHAIN[best.chain] }))}</span>${btn('light', 'co.save.go|Land it there, save {n}', go('co.land', best.x.b.id + ':' + best.chain), { n: cents(best.save) }, { cls: 'w-btn--s' })}</p>` : ''}
<section class="w-cks" aria-labelledby="ck-2"><h2 class="w-h2" id="ck-2">${esc(t('co.2|How to buy'))}</h2>${thinNote(q)}${q.coins<100000?modes(q.legs):""}</section>
<section class="w-cks" aria-labelledby="ck-3"><h2 class="w-h2" id="ck-3">${esc(t('co.3|What you get, and where'))}</h2>${lands(q)}<ul class="w-cls">${each(q.legs, coinRow)}</ul></section></details></div>
<aside class="w-ck__side"><div class="w-slip"><div class="w-slip__paper"><h2 class="w-slip__t">${esc(t('bill.title|Your bill'))}</h2><p class="w-slip__s">${esc(nSigs(q))}</p>${bill(q)}${much ? `<p class="w-slip__warn">${ico('warn')}<span>${esc(t('co.much|Network and bridge are {p} of this order. A larger order, or another balance, costs less.', { p: share(q.share, 1) }))}</span></p>` : ''}${earn(q.lol)}${go2(q, hard)}<p class="w-slip__n">${esc(S.wallet ? t('co.demo|A demo. Nothing real is signed or paid.') : t('co.gas.y|If your wallet has no gas on a chain where a coin lands, a little of it is added and stays yours.'))}</p></div></div></aside></div>
<div class="w-cobar"><span><b>${cents(q.total)}</b><small>${lolPic(16)}+${lolText(q.lol)} LOL</small></span>${go2(q, hard).replace('w-btn--full', '')}</div>`;
} };

// The preview and signed legs share the same cents, addresses and token units.
let gate=null,runId=0;
const stamp=()=>JSON.stringify([S.who,S.wallet?.accounts,S.cart,S.dest,S.pay,S.payPlan,S.mode,S.land,S.slip,S.turtle,S.fox,S.batch,S.paused,S.old]);
const status=()=>gate?.key===stamp()?gate.stage:'';
function moneyView(q){
 const keys=payKeys(),s=status(),m=new Map(),held=S.wallet?.money||[];
 const shift=(c,net,delta,external=false)=>{
   const ref=c.id+'/'+net+'/'+external;
   const row=m.get(ref)||{c,net,external,before:external?0:held.filter(x=>x.id===c.id&&x.chain===net).reduce((sum,x)=>sum+x.n,0),delta:0};
   row.delta+=delta;m.set(ref,row)
 };
 for(const x of q.legs){
   shift(x.a,x.from.chain,-(x.usd+(x.fee+x.cost)/100)/pxOf(x.from.id));
   shift(x.b,x.to.chain,x.get,!!x.to.addr||!!x.b.fund)
 }
 for(const x of q.keeps)shift(byId[NET[x.chain].native],x.chain,x.cents/100/pxOf(NET[x.chain].native));
 const delta=[...m.values()].sort((a,b)=>a.delta-b.delta);
 const which=q.legs.filter(x=>!x.k.endsWith("~2")).map(x=>`<label class="m-source"><span>${pic(x.b,32)}${esc(x.b.sym)} · ${usd(S.cart.find(y=>y.id===x.b.id)?.usd||x.usd)}</span><select aria-label="Sell to fund ${esc(x.b.sym)}" data-on="co.source:${x.k}">${q.legs.some(y=>y.k===x.k+'~2')?'<option disabled selected>Split across two balances</option>':''}${keys.map(k=>{let p=payOf(k);return `<option value="${k}" ${inBasket(k)?"disabled":""} ${x.pay===k&&!q.legs.some(y=>y.k===x.k+'~2')?'selected':''}>${esc(p.sym)} · ${CHAIN[p.chain]} · ${cents(free(k))} free</option>`}).join('')}</select></label>`).join('');

 const unit=n=>Math.abs(n)<1e-11?'0':n.toLocaleString('en-US',{maximumSignificantDigits:7});
 return `<div class="m-plan">${!S.wallet?'<p>Connect a demo wallet to see your projected balances.</p>':!keys.length?'':`<details class="m-more" data-k="sources"><summary>Choose a balance for each coin</summary><p>Choose a holding to sell for each purchase. You can use several balances in one checkout.</p>${which}</details><div class="m-change"><h3>Your portfolio · before → after</h3><small>Estimated if all legs settle · costs included</small>${delta.map(({c,net,before,delta,external})=>`<div><span>${pic(c,24)}<b>${esc(c.pt?c.name:c.sym)}<small>${c.fund?'HyperCore':external?'Other wallet · '+CHAIN[net]:CHAIN[net]}</small></b></span><span>${external?'Delivery':unit(before)} → <strong class="${delta>0?'m-up':'m-down'}">${external?'+':''}${unit(Math.max(0,before+delta))}</strong>${before+delta< -1e-8?' · '+cents(Math.round(-(before+delta)*pxOf(c.id)*100))+' short':''}</span></div>`).join('')}<div><b>Estimated reward</b><strong>+${lolText(q.lol)} LOL</strong></div></div>` }
 ${q.legs.some(x=>!x.b.pt&&!x.b.fund)?`<section id="sellgate" class="m-gate" aria-live="polite"><b>${s==='busy'?'Checking that you can sell this…':s==='pass'?'Demo sell check passed':s==='fail'?'Sell blocked · the token rejected the transfer':s==='unknown'?'Couldn’t check · no response from the pool':'We’ll check that you can sell before you sign.'}</b>
 ${s==='fail'?`<button data-act="co.removeFail">Remove ${esc(byId[gate.id].sym)}</button>`:s==='unknown'?'<button data-act="co.sign">Try again</button>':''}
 </section>`:''}</div>`
}
ACT['co.source']=val=>{
 const i=val.indexOf(':'),id=val.slice(0,i),choice=val.slice(i+1);
 if(inBasket(choice))return;S.manualPay=true;
 const q=order();S.payPlan={...Object.fromEntries(q.legs.map(x=>[x.k,x.pay])),[id]:choice};S.pay='mix';S.gasless=false;
};
ACT['co.clearGate']=()=>{runId++;gate=null};
ACT['co.removeFail']=()=>{if(!gate?.id)return;ACT.drop(gate.id);S.gateCase=0;gate=null};
async function sellGate(){
 const spot=S.cart.filter(x=>!byId[x.id].pt&&!byId[x.id].fund);
 if(!spot.length)return true;
 if(status()==='busy')return false;
 const id=spot.find(x=>globalThis.WRank9.blocked(byId[x.id])||S.declines?.[x.id])?.id||spot[0].id,key=stamp(),run=++runId;
 gate={stage:'busy',key,id};draw(true);
 const el=document.getElementById('sellgate');el?.scrollIntoView({block:'center'});
 await new Promise(ok=>setTimeout(ok,760));
 if(run!==runId||key!==stamp()||S.route.name!=='checkout')return false;
 if(S.declines?.[id]||globalThis.WRank9.blocked(byId[id])||S.gateCase===2){if(S.gateCase===2)S.demoFailed=id;S.declines={...S.declines,[id]:true};gate.stage='fail';return false}
 if(S.gateCase===1){S.gateCase=0;gate.stage='unknown';return false}
 gate.stage='pass';draw(true);await new Promise(ok=>setTimeout(ok,300));
 return run===runId&&key===stamp()
}

function caution(c){
 const facts=new Set([riskLine(c)]);
 if(c.flags?.includes('canPauseTransfers'))facts.add(t('risk.pause|Someone can stop all transfers'));
 if(c.flags?.some(k=>['freezable','blacklist'].includes(k)))facts.add(t('risk.freeze|Someone can block single wallets'));
 const text=[...facts].filter(Boolean).join(' · ');
 return text?`<span class="line-risk">${ico('warn')}<span>${esc(text)}</span></span>`:'';
}
