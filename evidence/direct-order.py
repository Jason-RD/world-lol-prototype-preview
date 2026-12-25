"""Browser replay. Requires Python Playwright, CHROMIUM may select a preinstalled binary."""
from playwright.sync_api import sync_playwright
import os,json
from pathlib import Path
out=Path("evidence/checks")
shot=Path("screenshots/extra")
shot.mkdir(exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(**({'executable_path':os.environ['CHROMIUM']} if 'CHROMIUM' in os.environ else {}))
 p=b.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,offline=True,color_scheme='dark')
 p.set_default_timeout(7000)
 E=p.evaluate;wait=p.wait_for_timeout;errors=[]
 p.on("pageerror",lambda ex:errors.append(str(ex)))
 def tap(s):
  p.locator(s).first.tap()
  wait(210)
 def action(a):
  tap('[data-act="'+a+'"]:visible')
 def picture(k):p.screenshot(path=shot/(k+'.png'))
 p.goto(Path("pages/home/phone.html").resolve().as_uri());p.wait_for_function('!!window.SH')
 tap('.wallet-choice');tap('[data-act="who"][data-a="buyer"]')
 E("location.hash='/perps/tokens/iVOL'");p.wait_for_function("!!document.querySelector('.w-ptbuy')")
 action('pt.buy');assert E('W.S.over?.name')=='loss'
 action('agreePT');p.wait_for_function("W.S.route.name==='checkout'")
 tap('.tx-map summary')
 count=E('WP.order().sigs.length')
 assert count==p.locator('[data-sign]').count()
 billed=E('WP.order().total')
 steps=p.locator('.tx-map').inner_text()
 assert 'Ensemble' in steps and 'HyperEVM' in steps
 picture('direct-map')
 tap('.w-cobar [data-act="co.sign"]');action('sig.next')
 for i in range(count):
  p.wait_for_function("i=>W.S.over?.step==='ask'&&W.S.over.i===i",arg=i)
  action('sig.yes')
 p.wait_for_function("W.S.route.name==='order'")
 E('()=>{for(const x of W.S.orders[0].legs)x.t0-=120000;WP.step();W.draw(true)}')
 p.wait_for_function("W.S.orders[0].state==='done'")
 d=E("()=>{const x=W.S.orders[0];return [x.sigs,x.total,x.lol,x.legs[0].to.id,x.legs[0].get]}")
 assert d[:4]==[count,billed,0,'pt-ivol'],d
 picture('direct-receipt');print('Direct',d,flush=True)
 E("location.hash='/'");wait(650)
 E("""async()=>{await W.run('who','buyer');Object.assign(W.S,{cart:[{id:'ethena',usd:1000}],land:{},mode:'now',payPlan:{},manualPay:false,heldCart:null});W.draw(true);location.hash='/checkout'}""")
 tap('[data-act="mode.set"][data-a="turtle"]')
 tap('.tx-map summary')
 n=E('WP.order().sigs.length');schedule=p.locator('.tx-map').inner_text()
 assert n==p.locator('[data-sign]').count() and '4 slices' in schedule
 tap('.w-cobar [data-act="co.sign"]');action('sig.next')
 for i in range(n):
  p.wait_for_function("i=>W.S.over?.step==='ask'&&W.S.over.i===i",arg=i)
  action('sig.yes')
 p.wait_for_function("W.S.route.name==='slow'")
 wait(300);picture('turtle-running')
 assert E("W.S.slow[0].mode==='turtle'&&W.S.slow[0].slices===4")
 assert not errors,errors
 (out/'direct-order.json').write_text(json.dumps(dict(mint=steps,settled=d,turtle=schedule,boxSignatures=n),indent=2))
 print('Turtle',n,'signatures entered, Order Box running')
 b.close()
