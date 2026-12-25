"""Extra browser checks against the packaged store. Run at package root."""
import os,json
from pathlib import Path as P
from playwright.sync_api import sync_playwright
report={}
with sync_playwright() as pw:
 b=pw.chromium.launch(**({'executable_path':os.environ['CHROMIUM']} if 'CHROMIUM' in os.environ else {}))
 for w,h in [(1440,900),(390,844),(360,664)]:
  phone=w<720
  p=b.new_page(viewport=dict(width=w,height=h),is_mobile=phone,has_touch=phone,offline=True,reduced_motion='reduce')
  p.set_default_timeout(4000);E=p.evaluate;wait=p.wait_for_timeout;L=p.locator
  p.goto(P('pages/home/'+('phone' if phone else 'desktop')+'.html').resolve().as_uri()+'#/')
  p.wait_for_function('window.SH && window.WP');wait(390)
  def click(sel,index=0):
   a=L(sel).nth(index)
   a.tap() if phone else a.click()
   wait(175)
  def go(r):
   E("r=>location.hash='#/'+r",r);wait(490)
  info={'height':E('document.body.scrollHeight'),'home':L('.p-picks .w-spark').first.bounding_box()['y']}
  info['tabs']=L('.w-tabs a').all_inner_texts()
  assert E("()=>document.documentElement.scrollWidth===innerWidth")
  click('.p-picks .p-plus');click('.p-picks .p-plus',1)
  assert L('.notice').count()==1 and 'BTC' in L('.notice').inner_text()
  if not phone:
   L('.notice span').hover();wait(6270);assert L('.notice').is_visible()
   p.mouse.move(1,1);wait(6060);assert L('.notice').count()==0
   info['hover']='pause and resume'
  else:
   k=L('.notice').bounding_box();assert k['height']==44 and k['x']==8 and k['width']==w-16
   cd=p.context.new_cdp_session(p)
   for op,y in [('touchStart',k['y']+20),('touchMove',k['y']-35),('touchEnd',0)]:
    cd.send('Input.dispatchTouchEvent',dict(type=op,touchPoints=[] if not y else [dict(x=80,y=y)]))
   wait(190);assert L('.notice').count()==0
   info['touch']='flick up'
  click('.p-picks .p-plus');p.keyboard.press('Escape');wait(160);assert L('.notice').count()==0
  click('.p-picks .p-plus');click('[data-act=dismiss]');assert L('.notice').count()==0
  click('.p-time [data-a="home:1"]');wait(240)
  look=L('.p-picks .w-tile__look').first
  expected=E("()=>document.querySelector('.p-picks article').dataset.span")
  look.focus();p.keyboard.press('Space');wait(350)
  assert expected=='w' and E("W.S.over?.span")=='w'
  p.keyboard.press('Escape');wait(250);click('.p-picks .w-tile__look');wait(375)
  assert E("W.S.look.span[W.S.route.args[0]]")=='w'
  info['period']='7D on card, Quick View and detail'
  go('all');info['shop']=L('.w-spark').first.bounding_box()['y']
  assert info['shop']<=(271 if phone else 204)
  E("""async()=>{await W.run('who','buyer');Object.assign(W.S,{cart:[{id:'ethena',usd:1000}],mode:'now',land:{ethena:'ethereum'}});W.draw(true)}""")
  go('checkout')
  assert E("""()=>['Turtle','Fox'].every(x=>document.querySelector('.w-ck__main').innerText.includes(x))""")
  E("()=>{W.S.mode='turtle';W.draw(true)}");wait(190)
  note=L('.w-mode__box--warn').first.inner_text();assert '$0.07' in note and '$2.80' not in note
  info['slice']=note
  go('c/solana')
  assert E("()=>W.listingOn(W.byId.ethena)==='ethereum'")
  info['destination']='explicit Ethereum preserved in Solana aisle'
  info['logs']=E("()=>JSON.parse(localStorage.getItem('wl11.events')||'[]')")
  assert all(sorted(x.keys())==['event','time','version'] for x in info['logs'])
  info['logs']=[x['event'] for x in info['logs']]
  print(w,info,flush=True);report[w]=info;p.close()
 b.close()
P('evidence/checks/interaction-extras.json').write_text(json.dumps(report,indent=2))
