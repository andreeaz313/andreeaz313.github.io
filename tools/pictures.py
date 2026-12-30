"""Prepares the pictures of the projects for the web: smaller versions next to each one (-480, -960, -1400)
and js/pictures.js, with a tiny blurred preview of every picture, shown until the real one arrives.
Use: python3 tools/pictures.py [site folder]     Needs once: pip install pillow"""
import base64, io, json, re, sys
from pathlib import Path
from PIL import Image
ROOT = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parent.parent
SMALL = re.compile(r'-(480|960|1400)\.webp$')
for old in ROOT.glob('img/**/*.webp'):
  if SMALL.search(old.name): old.unlink()
found = {}
for path in [ROOT / 'img/work-hero.webp', *sorted(ROOT.glob('img/projects/*/*.webp'))]:
  if path.name == 'render.webp': continue          # drawn inside the moving picture
  picture = Image.open(path).convert('RGB'); w, h = picture.size; sizes = []
  for width in (480, 960, 1400):
    if width > w * .85: break
    picture.resize((width, round(h * width / w)), Image.LANCZOS).save(path.with_name(f'{path.stem}-{width}.webp'), quality=76, method=6); sizes.append(width)
  tiny = picture.resize((20, max(1, round(20 * h / w))), Image.LANCZOS); data = io.BytesIO(); tiny.save(data, 'WEBP', quality=40, method=6)
  found[path.relative_to(ROOT).as_posix()] = [w, sizes, base64.b64encode(data.getvalue()).decode()]
(ROOT / 'js/pictures.js').write_text('// Written by tools/pictures.py: width, smaller versions, blurred preview.\nconst PICTURES = {\n' + ',\n'.join(f'  {json.dumps(k)}: {json.dumps(v)}' for k, v in found.items()) + '\n};\n')
print(len(found), 'pictures')
