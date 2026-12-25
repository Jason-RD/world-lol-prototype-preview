"""Run from the unpacked candidate root with Python Playwright and Chromium."""
import json,os
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(**({'executable_path':os.environ['CHROMIUM']} if 'CHROMIUM'in os.environ else {}))
 for w in [390,1440]:
  phone=w==390
  for scheme in ['light','dark']:
   key=f'{w}-{scheme}'
   p=b.new_page(viewport={'width':w,'height':844 if phone else 900},is_mobile=phone,has_touch=phone,color_scheme=scheme,offline=True,reduced_motion='reduce')
   errs=[];r={'errors':errs}
   p.on('pageerror',lambda e:errs.append(str(e)))
   p.on('console',lambda e:errs.append(e.text) if e.type=='error' else None)
   p.set_default_timeout(5800)
   p.goto(Path('pages/home/'+('phone' if phone else 'desktop')+'.html').resolve().as_uri())
   p.wait_for_selector('.p-picks .p-plus')
   e=p.evaluate;wait=p.wait_for_timeout
   e('async()=>{await document.fonts.ready; await W.need("js/market")}')
   def shot(k):
    wait(280)
    p.screenshot(path='screenshots/'+key+'/41-'+k+'.png')
   def click(k):
    el=p.locator(k).first
    if phone:el.tap()
    else:el.click()
    wait(250)
   def view(page,tab):
    e('([k,n])=>{W.S.times[k]=n;W.draw(true);location.hash="#/c/"+k}',[page,tab])
    p.wait_for_function("k=>W.S.route.args[0]===k&&document.querySelector('.p-picks')",arg=page)
    wait(440);e("scrollTo(0,0);document.querySelector('.wl').scrollTop=0")
   r['geometry']=e("""()=>{const q=s=>document.querySelector('.p-picks '+s).getBoundingClientRect();
    const a=q('article'),z=q('svg.w-spark'),u=q('.p-plus');return {top:a.y,w:a.width,h:a.height,svg:[z.width,z.height],plus:[u.width,u.height]}}""")
   a=p.locator('.p-picks .w-tile__look').first
   if phone:
    x=a.bounding_box();session=p.context.new_cdp_session(p)
    session.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':int(x['x']+56),'y':int(x['y']+154)}]})
    wait(800);session.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});wait(210)
    p.wait_for_selector('#over .w-over')
    r['hold']=e("!!W.S.over && W.S.route.name==='home'&&!W.S.cart.length");assert r['hold']
   else:
    p.mouse.move(4,5);a.hover();wait(1050)
    r['hover']=e("""[...document.querySelectorAll('.w-peek,.w-qv,.w-pop')].some(e=>e.offsetWidth&&e.innerText.includes('ENA'))""");assert r['hover']
   shot('quick')
   p.mouse.move(1,2);p.keyboard.press('Escape');wait(380);p.reload();p.wait_for_selector('.p-picks .p-plus')
   click('.p-option');click('.p-presets [data-a="50"]');shot('settings');click('.p-help [data-act=close]')
   click('.p-picks .p-plus');click('.p-picks .p-plus')
   r['cart']=e("[W.S.amt,W.S.cart[0].usd,document.querySelector('.p-picks .p-plus').title]")
   assert r['cart'][:2]==[50,100] and '+12.5 LOL' in r['cart'][2],r['cart']
   shot('increment')
   e("W.run('demo.reset')");wait(300)
   for k,t,sym in [('memes',0,None),('memes',1,None),('home',1,None),('stocks',2,'ANTB'),('robinhood',2,'AI')]:
    if k=='home':
     e('location.hash="#/"');wait(300);click('[data-act=pulse][data-a="home:1"]')
    else:view(k,t)
    if sym:
     article=p.locator('.p-picks article').filter(has=p.locator('h3',has_text='ANTB' if sym=='ANTB' else 'AI')).first
     article.evaluate("el=>el.scrollIntoView({inline:'center',block:'nearest'})");wait(350)
     r[sym]=article.inner_text().replace('\n',' ')
     assert '30D' in r[sym] and 'from $' in r[sym] and '%' in r[sym] and ('2 pts' in r[sym])==(sym=='AI')
    shot(k+'-'+str(t))
   assert not errs
   print(key,r,flush=True)
   Path('evidence/checks/chart-'+key+'.json').write_text(json.dumps(r,ensure_ascii=False,indent=2))
   p.close()
 b.close()
