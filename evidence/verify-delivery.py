"""Offline package check. Run from the extracted candidate root with Python 3."""
from pathlib import Path as P
from collections import Counter
import csv,json,re,hashlib,zipfile
def digest(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def data(p):return json.loads(P(p).read_text())
def csvrows(p):return list(csv.DictReader(P(p).open()))
base=P('evidence/checks')
shots=P('screenshots')
group=re.findall(r"\['([^']+)',",(shots/'index.html').read_text().split('const group=[')[1].split('];')[0])
for d in shots.iterdir():
 if not d.is_dir():continue
 keys=set(group)
 if d.name.startswith('1440'):keys.discard('48-quick-view')
 assert keys==set(p.stem for p in d.glob('*.png')),(keys^set(p.stem for p in d.glob('*.png')))
 w,h=map(int,d.name.split('-')[0].split('x'))
 for p in d.glob('*.png'):
  a=p.read_bytes();assert a.startswith(b'\x89PNG')
  assert w==int.from_bytes(a[16:20],'big') and h==int.from_bytes(a[20:24],'big'),p
print('Gallery entries resolved and PNG dimensions verified',len(list(shots.glob('*/*.png'))))
r=csvrows(base/'first-screen.csv')
assert len(r)==32 and all(float(x['header_pct'])<=20 for x in r)
for th in ['light','dark']:
 z=[x for x in r if x['theme']==th]
 assert len(set(i['tag'] for i in z))==16
 assert len(set(i['shelf_4_lead'] for i in z))==16
 assert len(set(i['shelf_3_lead'] for i in z))==4
 assert next(i for i in z if i['id']=='holder')['tag']=='18 assets'
print('Unique tags, shelf leads and header cap verified')
x=csvrows(base/'row-sweep.csv')
assert len(x)==200 and all(int(v['rows'])>=20 and int(v['overflow'])==0 for v in x)
assert '# pass 76' in (base/'prod-kit.tap').read_text()
assert all(i['totals']['gzip6']<170000 for i in data(base/'initial-bytes.json'))
for item in P('store').rglob('*'):
 if item.is_file():assert digest(item)==digest('prod-kit'/item)
print('Complete store and kit runtime equivalent')

for t in ['light','dark']:
 for h in (664,844):
  text=(base/f'cert/{t}-{h}-desktop.log').read_text()
  assert '205 of 205 checks passed' in text and text.strip().endswith('exit 0')
 cases=[json.loads(l) for l in (base/f'switch-{t}.jsonl').read_text().splitlines()]
 assert len({x['id'] for x in cases})==16 and all(x['ms']<50 and x['kept'] and x['picks']==12 for x in cases)
print('Matrix, saved timings, row sweep and byte gates verified')
assert len(list((base/"editorial").glob("*.log")))==12
assert (base/"copy-sweep.log").read_text().strip().endswith("exit 0")
assert len((base/"holder-sweep.log").read_text().strip().splitlines())==4
for log in (base/'editorial').glob('*.log'):
 assert 'checks passed' in log.read_text() and log.read_text().strip().endswith('exit 0'),log
lines=P('SHA256SUMS.txt').read_text().splitlines()
for l in lines:
 expected,member=l.split('  ',1)
 f=P(member)
 assert not f.is_absolute() and '..' not in f.parts and not f.is_symlink(),member
 assert digest(f)==expected,member
print('SHA-256 verified',len(lines),'files')
