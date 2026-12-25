"""From the candidate root, run python evidence/replay-openings.py [width] [theme]."""
from playwright.sync_api import sync_playwright
from pathlib import Path as P
import csv,sys,re,json,os
spec=P('pass9-acceptance.js').read_text().split('const FIVES = {')[1].split('};')[0]
pages=dict(re.findall(r"'?([A-Za-z0-9-]+)'?: '([^']+)'",spec))
assert len(pages)==24
evidence=P('evidence/checks')
def run(browser,w,t):
 key=str(w)+'-'+t
 dest=P('screenshots')/key
 dest.mkdir(exist_ok=True,parents=True)
 phone=w==390
 p=browser.new_page(viewport=dict(width=w,height=844 if phone else 900),color_scheme=t,offline=True,reduced_motion='reduce',has_touch=phone,is_mobile=phone,timezone_id='America/Denver',locale='en-US')
 p.set_default_timeout(6300)
 errors=[];rows=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('console',lambda e:errors.append(e.text) if e.type=='error' else None)
 p.on('requestfailed',lambda r:errors.append(r.url))
 p.goto(P('pages/home/'+('phone' if phone else 'desktop')+'.html').resolve().as_uri())
 E=p.evaluate
 p.wait_for_selector('.p-picks')
 E("async()=>{await W.need('js/market');await document.fonts.ready}")
 assert E("matchMedia('(prefers-color-scheme:dark)').matches")== (t=='dark')
 def shot(name):
  E("async()=>{await document.fonts.ready;await Promise.all([...document.images].filter(i=>i.loading!=='lazy').map(i=>i.decode()))}")
  p.screenshot(path=dest/(name+'.png'),animations='disabled')
 for page,wanted in pages.items():
  E("""k=>{W.S.cart=[];W.S.land={};W.S.fresh=null;W.S.times={};W.S.display=0;W.draw(true);location.hash=k==='home'?'#/':'#/c/'+k}""",page)
  p.wait_for_function("""k=>k==='home'?W.S.route.name==='home':W.S.route.name==='c'&&W.S.route.args[0]===k&&document.querySelector('.p-picks')""",arg=page)
  p.wait_for_timeout(150)
  E("()=>{scrollTo(0,0);document.querySelector('.wl').scrollTo(0,0);document.querySelector('.p-picks').scrollLeft=0}")
  p.mouse.move(1,1)
  p.wait_for_timeout(100)
  group=E("""key=>{const r=W.breakout(key);return [...document.querySelectorAll('.p-picks > *')].map((el,i)=>{
   const c=W.byId[el.dataset.coin],show=k=>el.querySelector(k)?.textContent,net=W.listingOn(c),room=W.roomOn(c,net);
   if(el.querySelector('.p-risk')||/1% fee|can be paused|can be frozen|unchecked/i.test(el.innerText))throw Error(c.id+' tile clutter');
   if(c.id!==r.list[i].id||c.badTop||!WD.l0[c.id])throw Error('opening data '+c.id);
   return {page:key,rank:i+1,ticker:c.sym,catalog_id:c.id,selection:r.kinds[i],eligibility:c.stock?'view only':WRank9.status(c,key),window:show('.p-window span'),price_usd:c.px,display_price:show('.p-price'),from_price:show('.p-window small'),change_as_shown:show('.p-change'),volume_as_shown:show('.p-stats dd'),pool_as_shown:show('.p-stats div:nth-child(2) dd'),relative_label:show('.p-stats div:last-child dt'),relative_value:show('.p-stats div:last-child dd'),
   chain_badge:el.querySelector('.w-net')?.alt||'',default_chain:c.home,listing_chain:net,room_usd:room,pool_on_listing_usd:room!=null?room*100:null,
   day_move_pct:c.d1,month_move_pct:c.d30,volume_24h_usd:c.vol,dex_24h_usd:c.dex,pool_usd:c.pool,fee_bps:c.stock?null:c.bps,opening_size:r.list.slice(0,5).length}
  })}""",page)
  got=' '.join(x['ticker'] for x in group)
  assert got==wanted,(page,wanted,got)
  assert E('document.documentElement.scrollWidth<=innerWidth')
  shot('30-'+page)
  for x in group:
   i=x['rank']-1
   tile=p.locator('.p-picks > *').nth(i)
   btn=tile.locator('[data-act=add]')
   if page=='stocks':
    assert btn.count()==0 and tile.locator('a.w-tile__look').count()==1
    x['add_25_delivers']='View only'
   else:
    btn.evaluate("b=>b.scrollIntoView({inline:'center',block:'center',behavior:'instant'})")
    if phone:btn.tap()
    else:btn.click()
    p.wait_for_function("id=>W.S.cart.length===1&&W.S.cart[0].id===id&&W.S.cart[0].usd===25&&!!globalThis.WP",arg=x['catalog_id'])
    land=E("()=>{const c=W.byId[W.S.cart[0].id];return [W.CHAIN[W.landOf(c)],WP.order().legs[0].to.chain]}")
    assert land==[x['chain_badge'],x['listing_chain']],(page,x,land)
    x['add_25_delivers']=land[0]
    E("()=>{W.S.cart=[];W.S.land={};W.S.fresh=null;W.draw(true)}")
    p.mouse.move(1,1)
   rows.append(x)
  print(key,page,len(group),flush=True)
 assert len(rows)==116
 E("""()=>{for(const c of W.coins)if(!c.pegged&&c.d1!=null)c.d1=+(c.d1-6).toFixed(3);location.hash='#/'}""")
 p.wait_for_function("W.S.route.name==='home'&&document.querySelector('.p-picks')?.innerText.includes('BTC')")
 p.wait_for_timeout(200)
 red=E("[...document.querySelectorAll('.p-picks>*')].map(e=>W.byId[e.dataset.coin].sym)")
 assert red=='BTC ETH SOL HYPE LINK'.split(),red
 assert '−2.7%' == p.locator('.p-picks .p-change').first.inner_text()
 shot('31-home-red-day')
 assert not errors,errors
 (evidence/('openings-'+key+'.json')).write_text(json.dumps(dict(rows=rows,redDay=red,errors=errors),indent=1,ensure_ascii=False))
 p.close()
def combine():
 refs=json.loads(P('evidence/pass8-slot-reference.json').read_text())
 sets={str(w)+'x'+str(h)+'_'+t:json.loads((evidence/('openings-'+str(w)+'-'+t+'.json')).read_text())['rows'] for w,h in [(390,844),(1440,900)] for t in ['light','dark']}
 rows=list(sets.values())[0]
 assert all(v==rows for v in sets.values())
 for x in rows:
  for k in sets:x['verified_'+k]='yes'
  x['pass8_ticker_at_slot']=next((r['ticker'] for r in refs if x['page']==r['page'] and x['rank']==r['rank']),'')
 with P('evidence/opening-rows.csv').open('w',newline='',encoding='utf-8') as f:
  wr=csv.DictWriter(f,fieldnames=list(rows[0]));wr.writeheader();wr.writerows(rows)
if len(sys.argv)==2 and sys.argv[1]=='combine':combine()
else:
 with sync_playwright() as pw:
  b=pw.chromium.launch(**({'executable_path':os.environ['CHROMIUM']} if 'CHROMIUM'in os.environ else {}))
  for w in ([int(sys.argv[1])] if len(sys.argv)>1 else [390,1440]):
   for t in ([sys.argv[2]] if len(sys.argv)>2 else ['light','dark']):run(b,w,t)
  b.close()
 if len(sys.argv)==1:combine()
