"""Run from the Pages checkout: python3 scripts/publish-play.py unity-control Control14.zip
Publish a tested immutable sibling build. Roll back by running with a prior build and archive.
Keep ascension-control-14 readable in future clients and migrate by copy, never deletion.
"""
from pathlib import Path
import json, re, sys, hashlib, zipfile
folder, source = sys.argv[1:]
assert re.fullmatch('unity-[a-z0-9-]+',folder) and re.fullmatch('[a-zA-Z0-9_-]+[.]zip',source)
root=Path(folder)
page=(root/'index.html').read_text()
version=re.search(r"const assetVersion = '(\d+\.\d+\.\d+)'",page)[1]
assert len(list((root/'Build').glob('*')))>0
for pattern in ('*.wasm*','*.data*','*.framework*','*.loader.js'):
    assert any(f.stat().st_size and f.name in page for f in (root/'Build').glob(pattern)),pattern
with zipfile.ZipFile(source) as z:
    assert z.testzip() is None
    assert z.read('Assets/WebGLTemplates/DartsPrototype/season.js')==(root/'season.js').read_bytes()
bundle=(root/'season.js').read_bytes()
if version=='1.9.0':
    assert all(k in bundle for k in (b'ascension-focus-190',b'stable-183',b'glory-182',b'control-14'))
elif version=='1.8.3':
    assert b'ascension-stable-183' in bundle
    assert re.search(rb'"glory-182","world-172","pressure-16","finish-15","control-14","legend-13","harbour-1"\]\.map\((\w+)=>"ascension-"\+\1\)',bundle)
else:
    assert b'ascension-control-14' in bundle
out=Path('play')
out.mkdir(exist_ok=True)
manifest=out/'releases.json'
records=json.loads(manifest.read_text())['versions'] if manifest.exists() else {}
def digest(f):return hashlib.sha256(f.read_bytes()).hexdigest()
record={'folder':folder,'source':source,'sha256':{str(f):digest(f) for f in [Path(source),*sorted(root.rglob('*'))] if f.is_file()}}
for old in records.values():
    assert all(digest(Path(f))==h for f,h in old['sha256'].items()), 'An archived build changed'
assert version not in records or records[version]==record
records[version]=record
for token in ["'Build/'","'season.js?v='","'StreamingAssets'"]:
    assert page.count(token)==1
    page=page.replace(token,"'../"+folder+"/"+token[1:])
# Keep the address and the retry button on /play/. Do not redirect the player.
assert page.count('window.enterClub();')==1
if version in ("1.4.0","1.5.0","1.6.0","1.7.2","1.8.2"):page=page.replace('window.enterClub();',"""// Preserve the first existing profile seen before this release starts.
        try {
          const backup = 'ascension-backup-' + assetVersion;
          if (localStorage.getItem(backup) === null) {
            for (const key of ['ascension-world-172','ascension-pressure-16','ascension-finish-15','ascension-control-14','ascension-legend-13','ascension-harbour-1']) {
              const prior = localStorage.getItem(key);
              if (prior && JSON.parse(prior)?.harbour === 1) {
                localStorage.setItem(backup, prior);
                break;
              }
            }
          }
        } catch (e) { console.warn('Local profile snapshot unavailable'); }
        window.enterClub();""")
(out/'index.html').write_text(page)
manifest.write_text(json.dumps({'current':version,'versions':records},indent=2)+'\n')
print('play/',version,folder)
