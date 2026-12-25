"""Refresh the self-contained UI source and runtime from the root candidate."""
from pathlib import Path
import shutil
base=Path(__file__).resolve().parent.parent
kit=base/'prod-kit'
for tree in ['source','store']:
    shutil.copytree(base/tree,kit/tree,dirs_exist_ok=True,ignore=shutil.ignore_patterns('node_modules','tests','__pycache__','README.md'))
for f in (kit/'source/src').rglob('*.js'):
    f.write_text(f.read_text().replace('../../../prod-kit/','../../../'))
for f in ('inputs/personalization/demo-wallet-personas.json','inputs/token-intel/token-intel-pack.json',
          'ai-formula/pass12-policy.json','ai-formula/storefront-formula.json','ai-formula/storefront-formula-v1.1.json','ai-formula/approved.json'):
    (kit/f).parent.mkdir(exist_ok=True,parents=True)
    shutil.copy2(base/f,kit/f)
