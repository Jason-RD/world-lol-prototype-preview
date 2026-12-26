"""Validate the offline release and its raw reports. The design verifier is check.py."""
from pathlib import Path as P
import hashlib,json,csv,statistics
def digest(f):return hashlib.sha256(P(f).read_bytes()).hexdigest()
def data(f):return json.loads(P(f).read_text())
def csvrows(f):
 with P(f).open() as rows:return list(csv.DictReader(rows))
e=P('evidence/18')
assert '64 of 64 shelf positions passed' in (e/'pins.log').read_text()
for t in ['light','dark']:
 log=(e/f'legacy16-{t}.log').read_text()
 assert '17 of 17 checks passed' in log and log.strip().endswith('exit 0')
 for w in (390,1440):
  k=str(w)+'-'+t
  a=data(e/(k+'.json'));c=data(e/(k+'-coverage.json'))
  assert len(a)==15 and all(x['pass'] for x in a)
  assert len(c)==98 and min(x[2] for x in c)>=20
  assert '15 of 15 passed' in (e/('test-'+k+'.log')).read_text()
for f,n in [('modules.tap',109),('host.tap',15)]:
 log=(e/f).read_text()
 assert f'# pass {n}\n' in log and '# fail 0' in log
for f in ('perps','intelligence','holders','basket','kit-browser','d55'):
 assert (e/(f+'.log')).read_text().strip().endswith('exit 0'),f
for f,n in [('desk-results',32),('desk-standalone-results',25)]:
 r=data(e/(f+'.json'))['stats']
 assert r['expected']==n and r['skipped']==r['unexpected']==r['flaky']==0
m=data('evidence/checks/initial-bytes.json')
assert len(m)==3 and max(v['totals']['gzip6'] for v in m)<=165000
homes=list(P('evidence/lane6').glob('home-*.json'))
assert len(homes)==6 and all(data(f)['bytes']<=165000 for f in homes)
assert digest('prod-kit/holder-maps/public/snapshot.json')==digest('inputs/18/snapshot.json')
assert len(csvrows('prod-kit/holder-maps/data/backfill-13.csv'))==13
files=lambda x:{p.relative_to(x):digest(p)for p in P(x).rglob('*') if p.is_file()}
a=files('store')
assert a==files('prod-kit/store')
print('Identical runtime files',len(a))
assert len(data(e/'holder-browser.json')['runs'])==2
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
print('SHA-256 verified',len(lines),'files')
