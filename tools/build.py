"""Writes the public site from the working copy: every page as finished HTML, in English at / and in Romanian at /ro/.
Search engines and AI assistants then read the texts without running any script."""
import json,re,shutil,sys,html
from pathlib import Path
from playwright.sync_api import sync_playwright
SRC,OUT,VERSION,LIVE=Path(sys.argv[1]),Path(sys.argv[2]),sys.argv[3],'live' in sys.argv
SITE='https://andreeaz313.github.io/'
if OUT.exists(): shutil.rmtree(OUT)
shutil.copytree(SRC,OUT)
esc=lambda s:html.escape(s,quote=True)
with sync_playwright() as p:
  CHROME='/usr/bin/google-chrome'
  b=p.chromium.launch(executable_path=CHROME if Path(CHROME).exists() else None,args=['--allow-file-access-from-files'])
  g=b.new_page(); g.goto((SRC/'index.html').as_uri())
  C=g.evaluate("CONTENT"); projects={x['id']:x for x in C['projects'] if not x.get('waiting')}
  pages=sorted(x.name for x in SRC.glob('*.html')); smap=[]
  for name in pages:
    raw=(SRC/name).read_text(); page=re.search(r'data-page="([^"]+)"',raw)[1]
    pid=page[8:] if page.startswith('project-') else None; pr=projects.get(pid)
    if pid and not pr: (OUT/name).unlink(); continue
    lost=name=='404.html'
    for lang in (['en'] if lost else ['en','ro']):
      seo=pr['seo'] if pr else C['seo']['lost' if lost else page]; t=lambda x:x[lang]
      path='' if name=='index.html' else name; en,ro=SITE+path,SITE+'ro/'+path; url=ro if lang=='ro' else en
      up='../' if lang=='ro' else ''
      # draw the page in its language, without starting anything on it
      work=SRC.parent/'_build'; 
      s=raw.replace('<html lang="en">',f'<html lang="{lang}">').replace('<script src="js/content.js">','<script>window.WRITING=1</script><script src="js/content.js">')
      s=re.sub(r'(href|src)="(css|js|img)/',rf'\1="{up}\2/',s)
      tmp=(SRC/'ro'/name) if lang=='ro' else SRC/('_'+name); tmp.parent.mkdir(exist_ok=True); tmp.write_text(s)
      errs=[]; g=b.new_page(); g.on('pageerror',lambda e:errs.append(str(e))); g.goto(tmp.as_uri()); assert not errs,(name,errs)
      parts={i:g.evaluate(f"document.getElementById('{i}').innerHTML") for i in('nav','lang','main','footer','logo')}; body=g.evaluate("document.getElementById('main').innerText"); g.close(); tmp.unlink()
      if lang=='ro': tmp.parent.rmdir()
      out=re.sub(r'(<(\w+)[^>]* id="(nav|lang|main|footer|logo)"[^>]*>).*?(</\2>)',lambda m:m[1]+parts[m[3]]+m[4],raw,flags=re.S)
      out=out.replace('<html lang="en">',f'<html lang="{lang}">')
      image=SITE+(pr['hero'] if pr else 'img/projects/family/hero.webp')
      me={'@type':'Person','@id':SITE+'#andreea','name':'Andreea Zaharia','jobTitle':{'en':'Interior designer and 3D visualizer','ro':'Designer de interior și 3D visualizer'}[lang],'url':SITE+('ro/' if lang=='ro' else ''),'email':'mailto:'+C['contact']['links'][0]['text'],'address':{'@type':'PostalAddress','addressLocality':{'en':'Bucharest','ro':'București'}[lang],'addressCountry':'RO'},'sameAs':[x['url'] for x in C['contact']['links'][1:]],'knowsAbout':{'en':['Interior design','Space planning','3D rendering','Mood boards'],'ro':['Design interior','Planificarea spațiului','Randări 3D','Moodboard-uri']}[lang]}
      ref={'@id':SITE+'#andreea'}; web={'@type':'WebPage','@id':url,'url':url,'name':t(seo['title']),'description':t(seo['text']),'inLanguage':lang,'about':ref}
      graph=[me,web]
      if page=='home':
        graph.append({'@type':'WebSite','@id':SITE+'#site','url':SITE,'name':'Andreea Zaharia','inLanguage':['en','ro'],'publisher':ref})
        graph.append({'@type':'Service','name':t(C['path']['title'][0])+', '+t(C['path']['title'][1]),'serviceType':{'en':'Residential interior design','ro':'Design interior rezidențial'}[lang],'provider':ref,'areaServed':{'@type':'City','name':{'en':'Bucharest','ro':'București'}[lang]},'description':t(C['path']['text'])})
        graph.append({'@type':'FAQPage','mainEntity':[{'@type':'Question','name':t(x['q']),'acceptedAnswer':{'@type':'Answer','text':t(x['a'])}} for x in C['faq']['list']]})
      if page=='about': web['@type']='ProfilePage'; web['mainEntity']=ref
      if page=='contact': web['@type']='ContactPage'
      if page=='work': web['@type']='CollectionPage'; web['hasPart']=[{'@type':'CreativeWork','name':t(x['title']),'url':SITE+('ro/' if lang=='ro' else '')+f"project-{x['id']}.html"} for x in projects.values()]
      if pr:
        pics=[SITE+q[0] for x in pr['parts'] for q in x.get('pictures',[]) if not q[0].endswith('.svg')]
        graph.append({'@type':'CreativeWork','name':t(pr['title']),'description':t(pr['summary']),'creator':ref,'url':url,'image':[image]+pics,'inLanguage':lang,'genre':t(C['categories'][pr['category']])})
        graph.append({'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t(C['pages']['work']),'item':SITE+('ro/' if lang=='ro' else '')+'work.html'},{'@type':'ListItem','position':2,'name':t(pr['title']),'item':url}]})
      head=f'''<title>{esc(t(seo['title']))}</title>
<meta name="description" content="{esc(t(seo['text']))}">
'''
      if lost or not LIVE: head+='<meta name="robots" content="noindex">\n'
      if not lost: head+=f'''<link rel="canonical" href="{url}">
<link rel="alternate" hreflang="en" href="{en}">
<link rel="alternate" hreflang="ro" href="{ro}">
<link rel="alternate" hreflang="x-default" href="{en}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Andreea Zaharia">
<meta property="og:title" content="{esc(t(seo['title']))}">
<meta property="og:description" content="{esc(t(seo['text']))}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{image}">
<meta property="og:locale" content="{'ro_RO' if lang=='ro' else 'en_US'}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">{json.dumps({'@context':'https://schema.org','@graph':graph},ensure_ascii=False)}</script>
'''
      out=re.sub(r'<title>.*?</title>\n','',out); out=re.sub(r'<meta name="(claude:search|description|robots)"[^>]*>\n','',out)
      out=out.replace('</head>',head+'</head>')
      if pr: out=out.replace('</head>',f'<link rel="preload" as="image" href="{pr["hero"]}">\n</head>') if False else out
      out=re.sub(r'(href|src)="(css|js)/([^"?]+)"',rf'\1="{up}\2/\3?v={VERSION}"',out)
      if up: out=re.sub(r'(href|src)="img/',rf'\1="{up}img/',out)
      if lost: out=out.replace('href="css','href="/css').replace('src="js','src="/js').replace('"img/','"/img/')
      dest=OUT/('ro' if lang=='ro' else '')/name; dest.parent.mkdir(exist_ok=True); dest.write_text(out)
      if not lost: smap.append((url,en,ro))
      print(lang,name,len(body.split()),'words')
(OUT/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'+''.join(f'<url><loc>{u}</loc><xhtml:link rel="alternate" hreflang="en" href="{e}"/><xhtml:link rel="alternate" hreflang="ro" href="{r}"/><xhtml:link rel="alternate" hreflang="x-default" href="{e}"/></url>\n' for u,e,r in smap)+'</urlset>\n')
(OUT/'robots.txt').write_text(f'User-agent: *\nAllow: /\n\nSitemap: {SITE}sitemap.xml\n')
