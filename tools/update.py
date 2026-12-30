"""Rewrites all the pages of the site after a change in js/, css/ or img/.
Use: python3 tools/update.py 20270115   (the number is the date of the update)
Needs once: pip install playwright && playwright install chromium"""
import shutil, subprocess, sys, tempfile
from pathlib import Path
if len(sys.argv) != 2: sys.exit(__doc__)
ROOT = Path(__file__).resolve().parent.parent
with tempfile.TemporaryDirectory() as box:
  source, out = Path(box, 'source'), Path(box, 'out')
  shutil.copytree(ROOT / 'tools' / 'pages', source)
  for name in ('css', 'js', 'img', 'fonts'): shutil.copytree(ROOT / name, source / name)
  subprocess.run([sys.executable, str(ROOT / 'tools' / 'build.py'), str(source), str(out), sys.argv[1], 'live'], check=True)
  for old in [*ROOT.glob('*.html'), *ROOT.glob('ro/*.html')]: old.unlink()
  for new in [*out.glob('*.html'), *out.glob('ro/*.html'), out / 'sitemap.xml', out / 'robots.txt']:
    target = ROOT / new.relative_to(out); target.parent.mkdir(exist_ok=True); shutil.copy(new, target)
