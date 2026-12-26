"""Report every sample, including misses. No percentile interpolation or clipping."""
from pathlib import Path
import csv,json,math,statistics
dir=Path(__file__).resolve().parent
p=dir.parent/'checks'/'timing'
table=[];samples=[]
def metrics(r):
 z=sorted(r)
 return [len(z),min(z),round(statistics.mean(z),2)]+[z[math.ceil(q*len(z))-1] for q in (.50,.90,.95,.99,1)]+[sum(x<50 for x in z)]
for path in sorted(p.glob('*.jsonl')):
 f,h,t=path.stem.split('-')
 cases=[json.loads(line)for line in path.read_text().splitlines()];assert len(cases)==16 and len({x['id'] for x in cases})==16,path
 for x in cases:
  assert x['offset']==0 and x['hydrated']==12 and x['pending']==0 and x['kept'] and x['picks']==12 and x['view']>0,(path,x)
  samples.append({'round':f,'height':h,'theme':t,**x})
assert len(samples)==256,len(samples)
for m in ['ms','toFrameMs','layoutMs']:
 for h in ['664','844','all']:
  for t in ['light','dark','all']:
   if (h=='all')!=(t=='all'):continue
   table.append([m,h,t,*metrics([x[m]for x in samples if h in ['all',x['height']]and t in ['all',x['theme']]])])
for f,heads,rows in (('timing.csv',list(samples[0]),[list(x.values()) for x in samples]),('distribution.csv',['metric','height','theme','n','min_ms','mean_ms','p50','p90','p95','p99','max_ms','under_50'],table)):
 with (dir/f).open('w',newline='') as fp:
  writer=csv.writer(fp);writer.writerow(heads);writer.writerows(rows)
print(*(r for r in table if r[1]=='all'),sep='\n')
