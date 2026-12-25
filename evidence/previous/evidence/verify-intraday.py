"""Run from source with the original Dec 23 redesign kit ZIP as argument.
Recompute the selected meme records, check agreement, do not edit the store."""
import sys,json,zipfile
z=zipfile.ZipFile(sys.argv[1])
d=json.load(open('gen/coins.json'))
expected=json.load(open('gen/moves.json'))
a=[dict(id=id)for id in expected]
res={}
for x in a:
 if 'world-lol-REDESIGN-KIT/05-sample-data/pools/'+x['id']+'.json' not in z.namelist():continue
 ps=json.loads(z.read('world-lol-REDESIGN-KIT/05-sample-data/pools/'+x['id']+'.json'))['pools']
 row=[]
 for key in ['m5','h1','h6']:
  obs=sorted([(p['priceChangePct'][key],p['volume'][key])for p in ps if p.get('tokenIsBase') and not p.get('priceOff') and isinstance((p.get('priceChangePct')or{}).get(key),(int,float))and p['priceChangePct'][key]>-100 and (p.get('volume')or{}).get(key,0)>0 ])
  t=sum(q[1]for q in obs)/2
  v=None
  for change,w in obs:
   t-=w
   if t<=0:v=change;break
  row.append(v)
 res[x['id']]=row

print(len(res))

# A 24 hour strided series supplies 4 or 1 observations per hour. Keep only trailing intervals.
import pathlib,math
keys="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_"
for r in d['rows']:
 c=dict(zip(d['col'],r));id=c['id']
 if id not in res or not c['pack']:continue
 dat=json.loads(pathlib.Path('../store/data/k%d.js'%c['pack']).read_text().split(']=',1)[1].strip().strip(';'))[id][0]
 if not dat:continue
 lo,hi,q=dat[:3];n=len(q)//2
 if n<25 or (n-1)%24:continue
 step=(n-1)//24
 prices=[lo+(hi-lo)*(keys.index(q[2*i])*64+keys.index(q[2*i+1]))/4095 for i in range(n-step*6-1,n)]
 if min(prices)<=0:continue
 res[id][1:]=[compact for compact in [round((prices[-1]/prices[-1-step]-1)*100,5),round((prices[-1]/prices[0]-1)*100,5)]]
 res[id].append([float('%.7g'%p)for p in prices])


assert res==expected
print('Verified',len(res),'records against pool changes and the included price packs')
