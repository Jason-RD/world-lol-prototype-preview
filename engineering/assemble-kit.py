"""Refresh the self-contained UI source and runtime from the root candidate."""
from pathlib import Path
import shutil
base=Path(__file__).resolve().parent.parent
kit=base/'prod-kit'
for tree in ['source','store']:
    shutil.copytree(base/tree,kit/tree,dirs_exist_ok=True,ignore=shutil.ignore_patterns('node_modules','tests','__pycache__','README.md'))
for f in (kit/'source/src').rglob('*'):
    if f.suffix not in ['.js','.mjs']:continue
    f.write_text(f.read_text().replace('../../../prod-kit/','../../../'))
for f in ('inputs/personalization/demo-wallet-personas.json','inputs/token-intel/token-intel-pack.json',
          'ai-formula/pass12-policy.json','ai-formula/storefront-formula.json','ai-formula/storefront-formula-v1.1.json','ai-formula/approved.json'):
    (kit/f).parent.mkdir(exist_ok=True,parents=True)
    shutil.copy2(base/f,kit/f)
f=kit/'source/tools/index16.mjs'
f.write_text(f.read_text().replace('../../prod-kit/','../../'))

# Only distribute the screened editorial dataset to the kit.
import json
trimmed = json.loads((base/'source/gen/intel16.json').read_text())
(kit/'inputs/token-intel/token-intel-pack.json').write_text(json.dumps({k:trimmed[k] for k in ('tokens','wallets','builtAtMt')},ensure_ascii=False,indent=2))
shutil.copytree(base/'inputs/17',kit/'inputs/17',dirs_exist_ok=True)
f=kit/'source/tools/index17.mjs'
f.write_text(f.read_text().replace('../../prod-kit/','../../'))
