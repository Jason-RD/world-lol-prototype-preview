"""Fresh funded Demo wallet per scenario. Run at the archive root with Playwright installed."""
import sys,json,os
from pathlib import Path as P
from playwright.sync_api import sync_playwright
w=int(sys.argv[1]);t=sys.argv[2];ph=w==390
variant=os.getenv('REPLAY','')
out=P(f'screenshots/{w}-{t}');out.mkdir(exist_ok=True,parents=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(**({'executable_path':os.environ['CHROMIUM']} if os.environ.get('CHROMIUM') else {}))
 p=b.new_page(viewport={'width':w,'height':844 if ph else 900},is_mobile=ph,has_touch=ph,color_scheme=t,reduced_motion='reduce',offline=True)
 p.set_default_timeout(6500);errors=[];p.on('pageerror',lambda x:errors.append(str(x)))
 E=p.evaluate;wait=p.wait_for_timeout;res=[]
 p.goto(P('pages/home/'+('phone' if ph else 'desktop')+'.html').resolve().as_uri());p.wait_for_function("!!window.SH")
 def go(route):
  E("s=>{W.S.over=null;location.hash='#/'+s}",route);wait(450);E("scrollTo(0,0)");p.mouse.move(1,1)
 def click(k):
  x=p.locator(k).first;x.scroll_into_view_if_needed();(x.tap if ph else x.click)();wait(150)
 def btn(a):click('[data-act="'+a+'"]:visible')
 def shot(n):p.screenshot(path=out/(n+'.png'),animations='disabled')
 for scenario in (sys.argv[3:] or ['Three majors','Solana starter','AI trio','Meme trio','Complete','iVOL','Counterpart','VOL','CoinPair','Edit','Aisle','Typed']):
  try:
   go('');E("async()=>{await W.run('who','buyer');Object.assign(W.S,{cart:[],recent:[],mode:'now',amt:25,heldCart:null,fresh:null,manualPay:false,payPlan:{},seenPT:false,land:{},over:null});W.draw(true)}")
   wait(170)
   if scenario.startswith('token-'):
    ticker=scenario[6:];go('perps/tokens/'+ticker)
    click('.w-ptbuy [data-act=addUsd]')
   elif scenario in ['Three majors','Solana starter','AI trio','Meme trio','Edit']:
    el='.s-box[data-recipe="'+('Solana starter' if scenario=='Edit' else scenario)+'"] '
    p.locator('.w-row--trios').scroll_into_view_if_needed();wait(400)
    if scenario=='Edit':
     click(el+'[data-act=adjust]');click('[data-act=resize][data-a="250"]');btn('packEven')
     p.locator('#spend-pack').fill('90');click('[data-act=resize][data-a=custom]')
     assert E("document.querySelector('#over .s-items').innerText.match(/30/g).length===3")
     click('[data-act=trim][data-a="2"]');click('#over [data-act=trio]')
     assert E("W.S.cart.length===2&&W.S.cart.every(x=>x.usd===30)")
    else:click(el+'[data-act=trio]')
   elif scenario=='Aisle':go('c/ai');click('.s-aisle [data-act=trio]')
   elif scenario=='Typed':
    p.locator('#find').fill('sol 100, eth, wif 25');wait(250);p.locator('#find').press('Enter');wait(500)
   elif scenario=='VOL':
    E('''W.S.wallet.money.push({id:'bitcoin',chain:'ethereum',n:1200/W.byId.bitcoin.px})''');go('portfolio');click('.s-hedge button')
   elif scenario=='CoinPair':
    go('coin/solana');click('.s-pair [data-act=addUsd]')
   elif scenario=='Buy100':
    go('coin/ethena');click('.w-buy [data-act=hundred]');btn('coin.add')
   else:
    if scenario=='iVOL':go('perps')
    E("s=>{W.S.cart=(s==='Complete'?['solana','jupiter-exchange-solana']:s==='iVOL'?['bitcoin']:['ethena']).map(id=>({id,usd:id==='solana'?50:25}));W.draw(true)}",scenario)
    go('cart')
    if scenario=='Cart100':click('.s-small [data-act=hundred]')
    else:
     assert p.locator('.s-offer').count()==1
     click('.s-offer button')
   if E("W.S.over?.name==='loss'"):btn('agreePT')
   assert E("W.S.cart.length>0")
   go('cart')
   assert p.locator('.s-offer').count()<=1
   if scenario=='Solana starter':shot('51-pack-cart')
   if scenario=='iVOL':shot('52-mixed-cart')
   before=E("()=>{WP.choosePay();const q=WP.order();return [q.total,q.fee,q.lol,q.legs.length]}")
   click((' .w-cobar ' if ph else 'main ')+ 'a[href="#/checkout"]:visible')
   p.wait_for_function("W.S.route.name==='checkout'");wait(360)
   assert p.locator('.s-offer,.s-small,.s-hedge').count()==0
   now=E("()=>{const q=WP.order();return [q.total,q.fee,q.lol,q.legs.length]}")
   assert before==now,(before,now)
   assert E("()=>{const q=WP.order();return Math.abs(q.total-q.coins-q.netSum-q.bridge-q.keep-q.extra-q.fee)<1e-5&&Math.abs(q.fee-q.legs.reduce((s,x)=>s+x.usd*x.b.bps/100,0))<1e-5&&q.lol===q.fee}")
   if scenario=='iVOL':
    shot('53-mixed-review')
    assert 'go to zero' in p.locator('#main').inner_text()
   click(('.w-cobar ' if ph else '.w-slip ')+'[data-act="co.sign"]:visible')
   btn('sig.next')
   for _ in range(8):
    if E("W.S.route.name==='order'"):break
    btn('sig.yes');wait(800)
   if variant:
    p.wait_for_function("W.S.route.name==='order'")
    # Advance only post-signature simulation time. Use the actual order settlement function.
    E("()=>{for(const x of W.S.orders[0].legs)x.t0-=120000;WP.step();W.draw(true)}")
   p.wait_for_function("W.S.route.name==='order'&&W.S.orders[0].state!=='running'",timeout=25000)
   z=E("()=>{const q=W.S.orders[0];return {ids:q.legs.map(x=>x.k),status:q.legs.map(x=>x.state),bill:[q.total,q.fee,q.lol,q.legs.length],sigs:q.sigs}}")
   print(scenario,z,flush=True);assert z['bill']==now and all(x=='done'for x in z['status'])
   if scenario in ['Meme trio','iVOL','Typed']:shot('54-'+scenario.split()[0]+'-receipt')
   if scenario=='Typed':assert z['bill'][1:]==[56.25,56.25,3]
   if variant and (scenario.startswith('token-') or scenario in ['iVOL','VOL','CoinPair']):
    assert E("()=>{const c=W.byId[W.S.orders[0].legs.at(-1).k];return c.pt&&document.querySelector('.s-route')?.innerText.includes(c.name)}"),'Exposure on route'
   res.append([scenario,z])
  except Exception as err:
   print('FAIL',scenario,str(err)[:285],errors[:2],flush=True);shot('DEBUG-'+scenario.split()[0]);raise
 assert not errors,errors
 P(f'evidence/checks/purchases-{variant}{w}-{t}.json').write_text(json.dumps(res,indent=2))
 b.close()
