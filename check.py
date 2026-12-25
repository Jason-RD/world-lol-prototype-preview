"""Checks a world.lol design folder. No internet, nothing to install.  python3 check.py [--write]"""
import hashlib,json,os,re,sys
os.chdir(os.path.dirname(os.path.abspath(__file__))); bad=[]
files=sorted(os.path.relpath(os.path.join(d,f)).replace(os.sep,'/') for d,_,fs in os.walk('.') for f in fs if f not in('.DS_Store','manifest.json') and '__pycache__' not in d)
def J(p):
    try: return json.load(open(p,encoding='utf-8'))
    except FileNotFoundError: bad.append('missing file: '+p)
    except Exception as e: bad.append(f'{p}: not valid JSON ({e})')
for p in('README.md','CHANGES.md','tokens/tokens.css','tokens/tokens.json'):
    if p not in files: bad.append('missing file: '+p)
keys={s.get('key') for s in (J('strings/strings.json') or [])}
forms=J('formulas.json') or []; ids={f['id'] for f in forms}
for f in forms:
    if len(f.get('examples',[]))<12: bad.append(f"formula {f['id']}: needs 12 worked examples, has {len(f.get('examples',[]))}")
    for k in('inputs','steps','rounding','whenMissing','gates','lane'):
        if k not in f: bad.append(f"formula {f['id']}: {k} is missing")
for r in J('rows.json') or []:
    if r.get('sortBy') not in ids: bad.append(f"row {r.get('id')}: sortBy '{r.get('sortBy')}' is not in formulas.json")
    for k in('title','why','filter','minCoins','maxCoins','whenEmpty','lane'):
        if k not in r: bad.append(f"row {r.get('id')}: {k} is missing")
st=J('states.json') or []
if len(st)<119: bad.append(f'states.json: {len(st)} states, 119 or more are needed')
open_=[s['id'] for s in st if s.get('verdict') not in('kept','changed','removed')]
if open_: bad.append(f'states.json: {len(open_)} states have no verdict yet, first: {open_[0]}')
for s in st:
    if s.get('verdict')=='changed' and s.get('picture') not in files: bad.append(f"state {s['id']}: picture not found")
    if s.get('verdict')=='removed' and 'TODO' in (s.get('reason') or 'TODO'): bad.append(f"state {s['id']}: say why it is removed")
for c in J('contract-changes.json') or []:
    for k in('contract','field','change','type','lane','untilItExists'):
        if k not in c: bad.append(f"contract change {c.get('field')}: {k} is missing")
for base,need in(('components',('index.html','style.css','states.html','spec.json')),('pages',('desktop.html','phone.html','page.json'))):
    for n in sorted(os.listdir(base)) if os.path.isdir(base) else []:
        for x in need:
            if f'{base}/{n}/{x}' not in files: bad.append(f'missing file: {base}/{n}/{x}')
for p in files:
    if p=='check.py': continue
    if p.endswith(('.html','.css','.json','.md','.svg')):
        t=open(p,encoding='utf-8',errors='replace').read()
        if p.endswith(('.html','.css')):
            if re.search(r'(?:src|href)\s*=\s*["\'](?:https?:)?//|url\(\s*["\']?(?:https?:)?//|@import',t): bad.append(p+': loads something from the internet')
            if re.search(r'lorem ipsum|TODO',t,re.I): bad.append(p+': unfinished text')
        if p.endswith('.html') and re.search(r'style="[^"]*#[0-9a-fA-F]{3,8}',t): bad.append(p+': raw color in the page, use a variable')
        for k in re.findall(r'data-string="([^"]+)"',t) if p.endswith('.html') else []:
            if k not in keys: bad.append(f'{p}: word {k} is not in strings.json')
        if p.endswith('.css') and not p.startswith('tokens/') and re.search(r':[^;{}]*#[0-9a-fA-F]{3,8}\b',t): bad.append(p+': raw color, use a variable')
now=[{'path':p,'sha256':hashlib.sha256(open(p,'rb').read()).hexdigest(),'bytes':os.path.getsize(p)} for p in files]
m=J('manifest.json') or {}
if '--write' in sys.argv: m['files']=now; json.dump(m,open('manifest.json','w'),indent=2)
elif m.get('files')!=now: bad.append('manifest.json does not match the files: run with --write')
print('\n'.join('- '+b for b in bad)); print('READY' if not bad else f'{len(bad)} things to repair')
sys.exit(bool(bad))
