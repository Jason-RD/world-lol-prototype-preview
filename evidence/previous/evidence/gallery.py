from pathlib import Path as P
import html,re,struct
files=sorted(P('screenshots').glob('*/*.png'))
views=sorted(set(x.name for x in files))
key=['30-home','40-home-packs','44-solana','44-bitcoin','44-venice-token','44-dogwifcoin','60-network-note','61-pack-edit','41-perps','42-perp-tokens','43-first-add','62-token-detail','45-hedge','46-cart','63-quote-sheet','47-checkout','64-checkout-line','54-iVOL-receipt','54-Typed-receipt','65-region-menu','66-restricted','67-two-prices']
views=sorted(views,key=lambda k:key.index(k[:-4]) if k[:-4] in key else 100)
title={'41-quick':'Quick View · hold or hover','41-settings':'Chart guide and default amount','41-increment':'Two adds at $50','41-home-1':'Home · 7D','41-memes-0':'5m · two endpoints','41-memes-1':'Memes · 1H','41-robinhood-2':'30D · change without a price path','41-stocks-2':'30D · price path without a reported move','30-home':'Storefront','39-shortage':'USDC shortage · three ways to recover','39-auto-funding':'USDT on BNB Chain selected','35-demo-0':'Demo · Pass','35-demo-1':'Demo · Couldn’t check','35-demo-2':'Demo · Sell failed','36-ready-1':'Signature preview after retry','36-ready-0':'Signature preview after pass','40-cart-warnings':'Contract warnings in the cart','31-home-red-day':'Home · simulated six-point decline','37-floki':'FLOKI · checks and missing evidence','38-arb':'ARB · cost to sell on the receiving chain','33-cart-undo':'Cart · six-second Undo','29-trouble':'Demo · POPCAT and AERO recovery','32-checkout-four':'Four-coin checkout'}
doc='''<!doctype html><html lang=en><meta charset=utf-8><meta name=viewport content="width=device-width, initial-scale=1"><title>world.lol · Pass 10 screen review</title><style>
*{box-sizing:border-box}body{background:#fbfaf6;color:#1b1a1f;max-width:1600px;font-family:system-ui,sans-serif;padding:0 min(4vw,55px);margin:auto}header{background:#1b1a1f;color:white;padding:24px 30px;border-radius:21px;margin:32px 0 24px;border-bottom:6px solid #e5203f}h1,h2{letter-spacing:-.045em;margin:0 0 8px}h2{font-size:clamp(20px,2vw,28px)}p{line-height:1.5;margin:6px 0}nav{position:sticky;top:0;padding:12px 0;background:#fbfaf6;border-bottom:1px solid #ccc}select{padding:10px;background:white;border-radius:12px;border:1px solid #bbb;width:min(100%,460px);font-size:16px}section{padding:28px 0;border-bottom:1px solid #ddd;scroll-margin-top:60px}article{display:grid;grid-template-columns:2.84fr 1fr 2.84fr 1fr;gap:18px}a{color:#a41129;text-decoration:none;font-size:13px;font-weight:650}img{display:block;width:100%;height:auto;margin:10px 0;border-radius:10px;box-shadow:0 2px 8px #1b1a1f18}a:focus-visible,select:focus-visible{outline:3px solid #e5203f} @media(max-width:900px){article{grid-template-columns:2.4fr 1fr}}@media(max-width:500px){article{grid-template-columns:1fr}img[width="390"]{max-width:248px}}
</style> <header><h1>world.lol · Pass 10</h1><p>'''+str(len(files))+' browser captures · Dec 23 catalog · Dec 25 product marks · Demo</p><p>Open any capture at full size. The first group covers the revised shopping and confirmation paths.</p></header>'
opts=['<option value="">Jump to a screen</option>'];body=[]
for name in views:
 slug=name[:-4]
 label=html.escape(title.get(slug,slug.split('-',1)[1].replace('-',' ').capitalize()))
 opts.append(f'<option value="{slug}">{slug.split("-")[0]} · {label}</option>')
 body.append(f'<section id="{slug}"><h2>{label}</h2><article>')
 for folder in ['1440-light','390-light','1440-dark','390-dark']:
  file=P('screenshots')/folder/name
  if not file.exists():continue
  fn=folder+'/'+name
  w,h=struct.unpack('>II',file.read_bytes()[16:24]);txt=f'{w} × {h} · {folder.split("-")[1]}'
  body.append(f'<a href="{fn}">{txt}<img src="{fn}" alt="{label}, {txt}" width="{w}" height="{h}" loading="lazy"></a>')
 body.append('</article></section>')
doc+='<nav><select aria-label="Jump to a screen" onchange="if(value)location.hash=value">' + ''.join(opts)+'</select></nav><main>'+''.join(body)+'</main></html>'
assert len(re.findall('<a href=',doc))==len(files)
P('screenshots/index.html').write_text(doc)
print(len(views),len(files))
