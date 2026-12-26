"""Validate the offline release and its raw reports. The design verifier is check.py."""
from pathlib import Path as P
import hashlib,json,csv,statistics,re
def digest(f):return hashlib.sha256(P(f).read_bytes()).hexdigest()
def data(f):return json.loads(P(f).read_text())
def csvrows(f):
 with P(f).open() as rows:return list(csv.DictReader(rows))
e=P('evidence/19')
def log(path):
 return (e/path).read_text()
for w in ('390','1440'):
 for theme in ('light','dark'):
  k=w+'-'+theme
  a=data(e/(k+'.json'))
  assert len(a)==20 and all(x['pass'] for x in a)
  assert '20 of 20 passed' in log('browser-'+k+'.log')
  cells=data(e/(k+'-logos.json'))
  assert len(cells)==10 and all(x['frame']==32 for x in cells)
  assert {x['sym'] for x in cells}.issuperset({'CAP','SENT','EDGE','FET'})
  for x in cells:
   if x['sheet']:assert x['width']==x['h']==4 and max(x['offsets'])<1 and x['src']==x['expected']
   else:assert x['width']==x['h']==1 and x['src']==x['id']+'.webp'
  assert 'PASS four windows and merged bill' in log('surface-'+k+'.log')
print('Pass 19 browser checks 80/80 and four paired visual/quote exercises')
assert '64 of 64 shelf positions passed' in log('pins.log') and log('pins.log').strip().endswith('exit 0')
checks={'P16':17,'P15':24,'P14':21,'P13':26,'P12':8,'NAV':11,'BASE':98}
for k,n in checks.items():
 txt=log(f'light/{k}.log')
 assert f'{n} of {n} checks passed' in txt and txt.strip().endswith('exit 0'),k
print('Regression suite',sum(checks.values()),'of 205')
for p,n in [('kit.tap',120),('host.tap',15),('maps.tap',18),('intel.tap',23)]:
 assert f'# pass {n}\n' in log(p) and '# fail 0' in log(p)
for p in ('d55','holders','kit-browser','types','desk-node','desk-retest','desk-standalone'):
 assert log(p+'.log').strip().endswith('exit 0'),p
def passed_rows(file):
 entries=[line.split('tests/')[1].rsplit(' (',1)[0].split(' (retry #')[0].strip() for line in log(file).splitlines() if '✓' in line and 'tests/' in line]
 assert len(entries)==len(set(entries))
 return set(entries)
assert len(passed_rows('desk-standalone.log'))==25
a=passed_rows('desk-merged.log')
b=passed_rows('desk-retest.log')
assert len(a|b)==32 and len(a&b)==0
assert len(data(e/'retry-set.json')['failedTests'])==len(b)
assert len(list((e/'http').glob('home-*.json')))==6
assert max(data(f)['bytes'] for f in (e/'http').glob('home-*.json'))<=165000
assert 'pass 76' in log('desk-node.log')
print('Components 120, host 15, desk unit + integration 76, desk browser 25+32')
m=data('evidence/checks/initial-bytes.json')
assert len(m)==3 and max(v['totals']['gzip6'] for v in m)<=165000
assert digest('prod-kit/holder-maps/public/snapshot.json')==digest('inputs/18/snapshot.json')
assert len(csvrows('prod-kit/holder-maps/data/backfill-13.csv'))==13
files=lambda x:{p.relative_to(x):digest(p)for p in P(x).rglob('*') if p.is_file()}
a=files('store')
assert a==files('prod-kit/store')
print('Identical runtime files',len(a))
print('Maximum Home gzip',max(v['totals']['gzip6'] for v in m))
samples=[]
for case in sorted(P('evidence/checks/timing').glob('*.jsonl')):
 metrics=[json.loads(l) for l in case.read_text().splitlines()]
 assert len(metrics)==16 and len({m['id'] for m in metrics})==16
 assert all(m['kept'] and m['picks']==12 and m['view']>0 and m['offset']==0 and m['pending']==0 and m['hydrated']==12 for m in metrics)
 samples.extend(metrics)
assert len(samples)==256
for key in ['ms','toFrameMs','layoutMs']:
 values=[x[key] for x in samples]
 print(key,'median',statistics.median(values),'maximum',max(values),'under 50 ms',sum(x<50 for x in values),'of 256')
 assert values==[float(v[key])for v in csvrows(e/'timing.csv')]
print('Wallet commit target', 'MET' if max(m['ms'] for m in samples)<50 else 'MISSED')
lines=P('SHA256SUMS.txt').read_text().splitlines()
for l in lines:
 expected,member=l.split('  ',1)
 f=P(member)
 assert not f.is_absolute() and '..' not in f.parts and not f.is_symlink(),member
 assert digest(f)==expected,member
members={p.as_posix() for p in P('.').rglob('*')if p.is_file() and p.as_posix() not in ('manifest.json','SHA256SUMS.txt')}
assert members=={x.split('  ',1)[1] for x in lines}
print('SHA-256 verified',len(lines),'files')
