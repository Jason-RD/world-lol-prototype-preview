"""Offline checks beyond the supplied Pass 9 acceptance file. Run at package root."""
from playwright.sync_api import sync_playwright
from pathlib import Path as P
import os,json
config={'executable_path':os.environ['CHROMIUM']} if 'CHROMIUM' in os.environ else {}
with sync_playwright() as pw:
 b=pw.chromium.launch(**config)
 for w in (390,1440):
  for t in ('light','dark'):
   phone=w==390
   p=b.new_page(viewport={'width':w,'height':844 if phone else 900},is_mobile=phone,has_touch=phone,reduced_motion='reduce',color_scheme=t,offline=True)
   p.set_default_timeout(9500)
   mode=str(w)+'-'+t;errors=[];r=dict(errors=errors)
   p.on('pageerror',lambda e:errors.append(str(e)))
   p.on('console',lambda e:errors.append(e.text) if e.type=='error' else None)
   E=p.evaluate;wait=p.wait_for_timeout
   p.goto(P('pages/home/'+('phone' if phone else 'desktop')+'.html').resolve().as_uri())
   p.wait_for_selector('.p-picks')
   E("async()=>{await W.need('js/market');await W.need('js/pay');await document.fonts.ready}")
   def click(s):
    a=p.locator(s).first
    if phone:a.tap()
    else:a.click()
    wait(190)
   def shot(name):
    wait(160);p.screenshot(path='screenshots/'+mode+'/'+name+'.png')
   r['badTop']=E('W.coins.filter(c=>c.badTop&&c.top10===null).map(c=>c.sym)')
   assert len(r['badTop'])==12
   r['changes']=E("""()=>{let a=WD.coins;return W.coins.flatMap((c,i)=>{const h=a.chains[a.rows[i][a.col.indexOf('home')]]||null;return c.home!==h?[[c.sym,h,c.home,c.room]]:[]})}""")
   assert sorted(x[0] for x in r['changes'])==['HTX','USDT'],r['changes']
   r['openings']=E("""()=>{let report=[],prev=W.S.route;
    for(const k of ['home',...Object.keys(W.CATS),...Object.keys(W.SUBS)]){
     W.S.route=k==='home'?prev:{name:'c',args:[k],q:{}};
     const count=k.endsWith('memes')?4:k==='stablecoins'?1:3;
     for(let i=0;i<count;i++){
      W.S.times[k]=i;const z=W.breakout(k,W.coins,i),ref=z.list.slice(0,5);
      if(!ref.length)throw Error(k+' empty '+i);
      for(let mode=1;mode<=2;mode++){
       W.S.display=mode;
       const dom=document.createElement('template');dom.innerHTML=WMarket.board(k,W.scope(k));
       const rows=Array.from(dom.content.querySelectorAll(mode===1?'.m-table tbody tr':'.m-block')).slice(0,ref.length);
       if(rows.length!==ref.length||rows.some((e,n)=>e.dataset.coin!==ref[n].id))throw Error('identity '+k+' '+i);
       for(const [n,e] of rows.entries()){
        const c=ref[n],q=e.querySelector('.p-risk');
        if(c.badTop||(!c.stock&&!WRank9.status(c,k))||q||e.textContent.includes('1% fee'))throw Error(k+' '+i+' '+c.sym);
        if(q&&(!q.title||q.title!==q.getAttribute('aria-label')))throw Error('title '+c.sym);
       }
      }
      report.push({k,window:i,items:ref.map(c=>c.sym)});
     }
    }
    W.S.display=0;W.S.route=prev;W.S.times={};W.draw(true);return report}""")
   assert len(r['openings'])==72
   E("""async()=>{await W.run('who','trouble');W.S.cart=[{id:'solana',usd:50},{id:'aero',usd:50}];W.draw(true);location.hash='#/checkout'}""")
   p.wait_for_selector('.w-pays');wait(270)
   assert E("W.S.pay==='usdt-bnb'&&Math.round(WP.order().total)===10171")
   shot('39-auto-funding')
   r['repairs']=[]
   for i in range(3):
    click('.w-pays [data-a="usdc-solana"]')
    p.wait_for_selector('#fix')
    assert p.locator('#fix p').first.inner_text()=='This order needs $100.98. You can spend $38.00 there. USDT on BNB Chain covers it for $101.71 in all.'
    assert '38 → 0 · $62.98 short' in p.locator('.m-change').inner_text()
    if i==0:shot('39-shortage')
    if i==1:click('#fix [data-a="mix"]')
    else:click('#fix [data-a="usdt-bnb"]' if not i else '#fix [data-act="co.fit"]')
    state=E("()=>({source:W.S.pay,canPay:WP.canPay(W.S.pay),amount:WP.order().coins,total:Math.round(WP.order().total),problem:!!document.querySelector('#fix')})")
    print(mode,i,state,flush=True)
    assert state['canPay'] and not state['problem'] and state['amount']==(3700 if i==2 else 10000)
    assert state['source']==['usdt-bnb','mix','usdc-solana'][i]
    r['repairs'].append(state)
   E("""async()=>{await W.run('who','buyer');W.S.cart=[{id:'ondo-finance',usd:25},{id:'peanut-the-squirrel',usd:25},{id:'floki',usd:25}];W.draw(true);location.hash='#/cart'}""")
   p.wait_for_selector('.w-cl');shot('40-cart-warnings')
   for route in ['cart','checkout']:
    if route=='checkout':
     E("location.hash='#/checkout'");p.wait_for_selector('.w-cks')
    text=p.locator('main').inner_text()
    assert all(x in text for x in ['Someone can stop all transfers','Contract not checked yet','The contract takes 0.3% when you buy and 0.3% when you sell']),text[:140]
   assert not errors
   P('evidence/checks/extras-'+mode+'.json').write_text(json.dumps(r,indent=2))
   p.close()
 b.close()
