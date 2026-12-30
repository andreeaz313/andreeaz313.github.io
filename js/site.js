{
  const C = CONTENT, $ = id => document.getElementById(id);
  // Every page is its own HTML file. Inside the Claude preview, which shows the site in a frame,
  // links switch the page in place instead.
  const framed = window.self !== window.top;
  C.projects = C.projects.filter(p => !p.waiting || framed);   // projects without pictures stay in the preview
  const alone = C.projects.length < 2;
  // On the site each language has its own address (Romanian in /ro/), so search engines find both.
  // In the preview the buttons switch the text in place.
  let lang = document.documentElement.lang === 'ro' ? 'ro' : 'en', filter = 'all';
  if (framed) try { if (localStorage.getItem('language') === 'ro') lang = 'ro'; } catch {}
  const root = !framed && lang === 'ro' ? '../' : '';
  const local = html => root ? html.replace(/(src|href)="img\//g, `$1="${root}img/`).replace(/srcset="[^"]*"/g, x => x.replace(/(^srcset="|, )img\//g, `$1${root}img/`)) : html;
  // A picture in the size each screen needs (only on the site itself, not in a framed preview), with a blurred preview in its place until it arrives.
  const picture = (src, sizes, more, style = '') => {
    const [w, small, tiny] = PICTURES[src] || [];
    return `<img src="${src}"${small?.length && !framed ? ` srcset="${small.map(x => `${src.replace('.webp', `-${x}.webp`)} ${x}w`).join(', ')}, ${src} ${w}w" sizes="${sizes}"` : ''} ${more}${tiny || style ? ` style="${style}${tiny ? `;background-image:url(data:image/webp;base64,${tiny})` : ''}"`.replace('";', '"') : ''}>`;
  };

  const t = text => text[lang];
  const ICONS = {
    email: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1 4h22v1.6l-11 7.2L1 5.6zM1 8v12h22V8l-11 7.2z"/></svg>',
    behance: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.969 16.927a2.561 2.561 0 0 0 1.901.677 2.501 2.501 0 0 0 1.531-.475c.362-.235.636-.584.779-.99h2.585a5.091 5.091 0 0 1-1.9 2.896 5.292 5.292 0 0 1-3.091.88 5.839 5.839 0 0 1-2.284-.433 4.871 4.871 0 0 1-1.723-1.211 5.657 5.657 0 0 1-1.08-1.874 7.057 7.057 0 0 1-.383-2.393c-.005-.8.129-1.595.396-2.349a5.313 5.313 0 0 1 5.088-3.604 4.87 4.87 0 0 1 2.376.563c.661.362 1.231.87 1.668 1.485a6.2 6.2 0 0 1 .943 2.133c.194.821.263 1.666.205 2.508h-7.699c-.063.79.184 1.574.688 2.187ZM6.947 4.084a8.065 8.065 0 0 1 1.928.198 4.29 4.29 0 0 1 1.49.638c.418.303.748.711.958 1.182.241.579.357 1.203.341 1.83a3.506 3.506 0 0 1-.506 1.961 3.726 3.726 0 0 1-1.503 1.287 3.588 3.588 0 0 1 2.027 1.437c.464.747.697 1.615.67 2.494a4.593 4.593 0 0 1-.423 2.032 3.945 3.945 0 0 1-1.163 1.413 5.114 5.114 0 0 1-1.683.807 7.135 7.135 0 0 1-1.928.259H0V4.084h6.947Zm-.235 12.9c.308.004.616-.029.916-.099a2.18 2.18 0 0 0 .766-.332c.228-.158.411-.371.534-.619.142-.317.208-.663.191-1.009a2.08 2.08 0 0 0-.642-1.715 2.618 2.618 0 0 0-1.696-.505h-3.54v4.279h3.471Zm13.635-5.967a2.13 2.13 0 0 0-1.654-.619 2.336 2.336 0 0 0-1.163.259 2.474 2.474 0 0 0-.738.62 2.359 2.359 0 0 0-.396.792c-.074.239-.12.485-.137.734h4.769a3.239 3.239 0 0 0-.679-1.785l-.002-.001Zm-13.813-.648a2.254 2.254 0 0 0 1.423-.433c.399-.355.607-.88.56-1.413a1.916 1.916 0 0 0-.178-.891 1.298 1.298 0 0 0-.495-.533 1.851 1.851 0 0 0-.711-.274 3.966 3.966 0 0 0-.835-.073H3.241v3.631h3.293v-.014ZM21.62 5.122h-5.976v1.527h5.976V5.122Z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>'
  };
  // A project without pictures gets a cover drawn from its five colours: textile, wood, stone and paint samples.
  const mood = ([a, b, c, d, e]) => `<svg class="plan mood" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="300" fill="#fff"/>
    <rect x="34" y="30" width="150" height="176" fill="${a}"/><path d="M34 52h150M34 74h150M34 96h150M34 118h150M34 140h150M34 162h150M34 184h150" stroke="${d}" stroke-width="2" opacity=".7"/>
    <rect x="164" y="58" width="128" height="104" fill="${b}"/><path d="M164 76c40-8 80 10 128 0M164 98c50 10 80-8 128 2M164 120c40-10 90 8 128-2M164 142c50 8 80-6 128 2" fill="none" stroke="${c}" stroke-width="2" opacity=".55"/>
    <rect x="272" y="30" width="94" height="94" fill="${e}"/><circle cx="318" cy="184" r="46" fill="${d}" stroke="${b}" stroke-width="3"/><circle cx="318" cy="184" r="20" fill="${c}"/>
    <rect x="70" y="176" width="176" height="92" fill="${c}"/><rect x="90" y="196" width="48" height="52" fill="${d}"/><rect x="150" y="196" width="76" height="52" fill="${a}"/></svg>`;
  // The cover of a project: the plan that turns into a render, a photograph, or the drawn samples.
  const plan = p => p.images && !p.photo
    ? `<div class="plan pair"><img src="${p.images.sketch}" alt="" width="2180" height="1424"><img class="colour" src="${p.images.render}" alt="" width="2180" height="1424"></div>`
    : p.photo ? picture(p.photo, '(max-width: 760px) 640px, 900px', `class="photo" alt="${t(p.title)}" loading="lazy"`) : mood(p.mood);
  // The interactive picture: drag anywhere on it, or use the arrow keys on the handle.
  const room = ({ sketch, full, size: [w, h], view, entrance }) => `<svg class="room" viewBox="${view.join(' ')}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="">
    <defs><clipPath id="cut"><rect id="cutRect" x="${w / 2}" y="-4000" width="20000" height="12000"/></clipPath></defs>
    <image href="${root}${sketch}" width="${w}" height="${h}"/>
    <g clip-path="url(#cut)"><rect x="-9000" y="-4000" width="20000" height="12000" class="ground"/><image href="${root}${full}" width="${w}" height="${h}"/></g>
    ${entrance ? `<path d="${entrance}" fill="#d3131f"/>` : ''}<path id="cutLine" class="cut" d="M${w / 2} -4000V8000"/></svg>`;
  const compare = p => `<div class="changing" style="--shape:${(p.images.view[2] / p.images.view[3]).toFixed(3)}"><div class="compare" data-title="${t(p.title)}">${room(p.images)}
    <label class="handle"><input id="mix" type="range" min="0" max="100" value="50" aria-label="${t(C.home.mix)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6"/></svg>${['left', 'right'].map(side => `<svg class="arrow ${side}" viewBox="0 0 24 24" aria-hidden="true"><path class="halo" d="M15 5l-7 7 7 7"/><path d="M15 5l-7 7 7 7"/></svg>`).join('')}</label></div>
    <div class="ends"><p><b aria-hidden="true">A</b>${t(C.journey.plan)}</p><p>${t(C.journey.home)}<b aria-hidden="true">Z</b></p></div></div>`;
  const meta = p => `<p class="meta">${t(C.categories[p.category])}</p>`;
  // The one heading style of the site: a large fading word over a bold line.
  const NAME = 'Andreea Zaharia';
  const heading = (word, line, tag = 'h2') => `<${tag} class="heading"><span>${word}</span> ${line}</${tag}>`;
  // Heading at the left, content at the right. Opens every main section.
  const opening = (word, line, right, tag, inShape = '') => `<div class="opening"><div class="shape">${inShape}${heading(word, line, tag)}</div><div class="text">${right}</div></div>`;
  const paragraphs = list => list.map(x => `<p>${t(x)}</p>`).join('');
  const tile = (p, i, all, copy) => `<li${copy ? ' aria-hidden="true"' : ''}><a href="project-${p.id}.html"${copy ? ' tabindex="-1"' : ''}><div class="cover">${plan(p)}${p.waiting ? `<span class="badge">${t(C.ui.waiting)}</span>` : ''}</div>
    <div class="label"><div><h3>${t(p.title)}</h3>${meta(p)}</div><svg class="go" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19"/><path d="M14 26L26 14M16 14h10v10"/></svg></div></a></li>`;
  const arrow = (side, label, d) => `<button type="button" class="step ${side}" data-step="${side}" aria-label="${t(label)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg></button>`;
  const carousel = list => `<div class="carousel"><ul class="tiles" id="tiles" data-count="${list.length}" tabindex="0" aria-label="${t(C.pages.work)}">${Array.from({ length: Math.ceil(5 / list.length) + 3 }, (_, k) => list.map(p => tile(p, 0, list, k !== 1)).join('')).join('')}</ul>${arrow('back', C.ui.back, 'M20 12H4M10 6l-6 6 6 6')}${arrow('forward', C.ui.forward, 'M4 12h16M14 6l6 6-6 6')}<button type="button" class="hold" id="hold"></button></div>`;

  // Software, each with its level drawn as five steps.
  const tools = list => `<ul class="tools">${list.map(([name, level]) => `<li><span>${name}</span><span class="level" role="img" aria-label="${t(C.about.level).replace('{n}', level)}">${[1, 2, 3, 4, 5].map(n => `<i${n <= level ? ' class="on"' : ''}></i>`).join('')}</span></li>`).join('')}</ul>`;
  const files = list => `<ul class="files">${list.map(([name, url]) => `<li><a href="${url}" target="_blank" rel="noopener">${t(name)}</a></li>`).join('')}</ul>`;
  const links = () => `<ul class="links">${C.contact.links.map(x => `<li><a href="${x.url}"${x.url.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${ICONS[x.icon]}<span>${x.text}</span></a></li>`).join('')}</ul>`;
  const field = (id, tag, extra) => `<div class="field ${id}"><label for="f-${id}">${t(C.contact.form[id])}</label><${tag} id="f-${id}" name="${id}" ${extra}>${tag === 'textarea' ? '</textarea>' : ''}<p class="error" id="e-${id}" hidden></p></div>`;
  const form = () => `<form class="write" id="write" novalidate>
          ${field('name', 'input', 'type="text" autocomplete="name" maxlength="100" required aria-describedby="e-name"')}
          ${field('email', 'input', 'type="email" autocomplete="email" maxlength="200" required aria-describedby="e-email"')}
          ${field('phone', 'input', 'type="tel" autocomplete="tel" maxlength="40"')}
          ${field('message', 'textarea', 'rows="4" maxlength="4000" required aria-describedby="e-message"')}
          <input type="checkbox" name="botcheck" hidden>
          <button type="submit">${t(C.contact.form.send)}</button>
          <p class="status" id="status" role="status"></p>
          <p class="privacy">${t(C.contact.form.privacy)}</p></form>`;

  const kinds = Object.entries(C.categories).filter(([id]) => C.projects.some(p => p.category === id));
  const shown = () => C.projects.filter(p => filter === 'all' || p.category === filter).map(p => tile(p)).join('');
  const spaces = C.projects.filter(p => p.category !== 'moodboard');   // the home page shows rooms, not mood boards
  // The two letters of the logo seen from the front: the same outlines, with the logo's slant taken out.
  const LETTERS = {
    A: '<svg class="end" viewBox="0 0 917 1383" aria-hidden="true"><path d="M0 1383V908A908 908 0 0 1 908 0V69A839 839 0 0 0 69 908V1383Z"/><path d="M847 533H917V1383H847V1087H161V1017H847Z"/></svg>',
    Z: '<svg class="end" viewBox="0 0 615 865" aria-hidden="true"><path d="M0 0H615V117L129 748H615V865H0V748L487 117H0Z"/></svg>'
  };
  // The drawings behind the pages, written into the page so that their shapes can move (see "Slow light" in site.css).
  const drawing = (name, box, side, shapes) => `<svg class="art ${name}" viewBox="${box}" preserveAspectRatio="${side}YMax meet" aria-hidden="true">${shapes}</svg>`;
  const ART = {
    suns: drawing('suns', '0 0 620 240', 'xMin', '<g fill="none" stroke="#a8917a" stroke-opacity=".75"><path d="M49 240A200 200 0 0 1 449 240"/><path d="M249 0V240"/><path d="M182 40H316"/></g><circle class="orbit" cx="249" cy="40" r="4" fill="#6f887f"/><g transform="translate(185 -162)"><path class="disc" fill="#f0d8ae" d="M128 402A134 134 0 1 1 346 328C276 326 214 346 198 402Z"/><path class="dome" fill="#f0cb95" d="M-41 402A105 105 0 0 1 169 402Z"/></g>'),
    motif: drawing('motif', '0 0 480 516', 'xMax', '<defs><clipPath id="t"><path d="M0 446H338V516H0Z"/></clipPath></defs><g fill="none" stroke="#a8917a" stroke-width="1" stroke-opacity=".75"><path d="M2 330C2 150 190 16 478 12"/><path d="M58 0V424"/><path d="M14 48H176"/></g><path class="disc" fill="#f0d8ae" d="M128 402A134 134 0 1 1 346 328C276 326 214 346 198 402Z"/><path class="dome side" fill="#f0cb95" d="M0 402V312A112 112 0 0 1 150 402Z"/><g><path fill="#ead7bd" d="M0 424H36V444H0Z"/><path fill="#cf7350" d="M37 424H88V444H37Z"/><path fill="#a6b7a9" d="M89 444A30 20 0 0 1 125 426V444Z"/></g><g clip-path="url(#t)"><path fill="#ead9c2" d="M0 446H338V516H0Z"/><path fill="#d3bda3" d="M0 488A37 42 0 0 1 37 446V488Z"/><path fill="#e2cbab" d="M37 470H110V516H37Z"/><path fill="#f3e4cd" d="M37 446H116V458A12 12 0 0 1 104 470H37Z"/><path fill="#ddc8ad" d="M117 446H190V470H117Z"/><path fill="#f3e4cd" d="M70 516A48 46 0 0 1 118 470H190V516Z"/><path fill="#e2cbab" d="M191 446H232A58 58 0 0 1 280 480V516H191Z"/></g><circle cx="58" cy="48" r="4" fill="#6f887f"/><circle class="slide" cx="58" cy="262" r="4" fill="#b04a2c"/><g><path fill="#4d4744" d="M452 48h16v16h-16z"/><path fill="#f6dfba" stroke="#e2c89d" stroke-width=".6" d="M452 71h16v16h-16z"/><path fill="#e2a25a" d="M452 94h16v16h-16z"/><path fill="#cf922f" d="M452 117h16v16h-16z"/><path fill="#a1502f" d="M452 140h16v16h-16z"/><path fill="#6f887f" d="M452 163h16v16h-16z"/><path fill="#b9502f" d="M452 186h16v16h-16z"/></g>'),
    land: drawing('land', '330 0 570 380', 'xMax', '<g fill="none" stroke="#a8917a" stroke-opacity=".75"><path d="M330 264C340 110 560 16 896 10"/><path d="M523 4V286"/><path d="M462 50H640"/></g><g transform="translate(465 -138)"><path class="disc" fill="#f0d8ae" d="M128 402A134 134 0 1 1 346 328C276 326 214 346 198 402Z"/><path class="dome" fill="#f0cb95" d="M-41 402A105 105 0 0 1 169 402Z"/></g><circle cx="523" cy="50" r="4" fill="#6f887f"/><circle class="slide" cx="523" cy="118" r="4" fill="#b04a2c"/>')
  };
  // From A to Z: the letters of the logo at the two ends of the way from a wish to a home.
  const path = () => `<section class="band path"><div class="intro-line"><h2>${t(C.path.title[0])}<span>${t(C.path.title[1])}</span></h2><p>${t(C.path.text)}</p></div>
        <div class="way">${LETTERS.A}<ol>${C.path.steps.map(x => `<li><h3>${t(x.title)}</h3><p>${t(x.text)}</p></li>`).join('')}</ol>${LETTERS.Z}</div></section>`;
  const call = (tone = '') => `<section class="band call${tone}"><h2>${t(C.call.title)}</h2><div><p>${t(C.call.text)}</p><a class="go-on" href="contact.html">${t(C.call.link)}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"/></svg></a></div></section>`;
  const questions = () => `<section class="band grey faq">${opening(t(C.faq.title[0]), t(C.faq.title[1]), C.faq.list.map(x => `<details><summary><h3>${t(x.q)}</h3></summary><p>${t(x.a)}</p></details>`).join(''))}</section>`;
  const pages = {
    home: () => `
      <section class="hero front"><h1><span>${t(C.home.title[0]).replace(' ', '<br>')}</span> ${t(C.home.title[1])}</h1>
        ${compare(C.projects.find(p => p.images))}</section>
      ${path()}
      <section class="band grey horizon">${opening(t(C.home.about), NAME, `<p class="lead">${t(C.about.title)}</p>${paragraphs(C.about.text)}<p><a href="about.html">${t(C.ui.moreAbout)}</a></p>`, undefined, ART.suns)}
        <dl class="stats">${C.stats.map(x => `<div><dt>${t(x)}</dt><dd>${t(x.value)}</dd></div>`).join('')}</dl></section>
      <section class="band ledge">${opening(t(C.pages.work), NAME, `${paragraphs(C.work.text)}<p>${alone ? t(C.ui.more) : `<a href="work.html">${t(C.ui.allWork)}</a>`}</p>`)}
        ${spaces.length < 3 ? `<ul class="tiles all">${spaces.map(p => tile(p)).join('')}</ul>` : carousel(spaces)}</section>
      ${questions()}
      ${call()}`,

    work: () => `
      <section class="over">${picture('img/work-hero.webp', '100vw', 'alt="" width="2400" height="1800" fetchpriority="high"')}<div><h1>${t(C.work.hero)}</h1>
        <button type="button" class="discover" id="discover"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M5 13l7 7 7-7"/></svg>${t(C.work.discover)}</button></div></section>
      <section class="band grey split lead-in" id="lead-in"><div class="text">${heading(t(C.pages.work), NAME)}${paragraphs(C.work.text)}${alone ? `<p>${t(C.ui.more)}</p>` : ''}</div>
        <div class="stage">${ART.motif}<img src="img/portrait-work.webp" alt="${t(C.work.photo)}" width="456" height="786"></div></section>
      <section class="band shelf" aria-label="${t(C.work.gallery)}">${kinds.length > 1 ? `<div class="tabs" role="group" aria-label="${t(C.ui.filter)}">${[['all', C.ui.all], ...kinds].map(([id, name]) => `<button type="button" data-filter="${id}" aria-pressed="${filter === id}">${t(name)}</button>`).join('')}</div>` : ''}
        <ul class="gallery${alone ? ' one' : ''}" id="gallery">${shown()}</ul></section>
      ${call()}`,

    about: () => `
      <section class="band grey standing">${opening(t(C.pages.about), NAME, `<p class="lead">${t(C.about.title)}</p>${paragraphs(C.about.text)}`, 'h1', `${ART.motif}<img class="portrait" src="img/portrait.webp" alt="${t(C.about.photo)}" width="434" height="788">`)}</section>
      <section class="band axes">${opening(t(C.about.skillsTitle[0]), t(C.about.skillsTitle[1]), `<dl class="rows">${C.about.skills.map(s => `<div><dt>${t(s.title)}</dt><dd>${s.tools ? tools(s.tools) : s.files ? files(s.files) : t(s.text)}</dd></div>`).join('')}</dl>`)}</section>
      ${call()}`,

    contact: () => `
      <section class="band grey ground">${opening(t(C.pages.contact), NAME, `<p class="lead">${t(C.contact.title)}</p><p>${t(C.contact.text)}</p>
        ${C.contact.form.key ? form() : ''}
        <p class="reach">${t(C.contact.reach)}</p>
        ${links()}`, 'h1')}${ART.land}</section>`,

    lost: () => `<section class="band grey ground">${opening('404', t(C.ui.lostTitle), `<p>${t(C.ui.lostText)}</p><p><a href="work.html">${t(C.ui.allWork)}</a></p>`, 'h1')}${ART.land}</section>`
  };

  // One row of pictures, all the same height, each as wide as its proportions ask.
  const row = (list, alt, wide = 1200) => {
    const all = list.reduce((sum, [, w, h]) => sum + w / h, 0);
    const sizes = (w, h, i) => `(max-width: 760px) ${list.length === 3 && !i ? 100 : Math.ceil(100 * w / h / (list.length === 3 ? all - list[0][1] / list[0][2] : all))}vw, ${Math.ceil(wide * w / h / all)}px`;
    return `<div class="row">${list.map(([src, w, h], i) => picture(src, sizes(w, h, i), `class="photo" alt="${alt}" width="${w}" height="${h}" loading="lazy"`, `flex:${(w / h).toFixed(3)} 1 0`)).join('')}</div>`;
  };
  // One room: its words beside the picture that opens it, running off the edge of the screen; the other pictures follow in rows.
  const scene = (p, x, i, cream) => {
    if (!x.pictures && !framed) return '';
    const rest = [...(x.pictures || [])], upright = ([, w, h]) => h > w, alt = `${t(x.title)}, ${t(p.title)}`;
    const first = rest.splice(0, rest.length > 1 && upright(rest[0]) && upright(rest[1]) ? 2 : 1);
    const rows = [];
    while (rest.length) rows.push(rest.splice(0, rest.length > 3 ? 2 : rest.length));
    return `<section class="scene band${cream ? ' grey' : ''}${i % 2 ? ' turned' : ''}${first.length === 1 && upright(first[0]) ? ' upright' : ''}"><div class="told"><h2>${t(x.title)}</h2><p>${t(x.text)}</p></div>
        <div class="opens">${first.length ? row(first, alt, 800) : `<p class="space">${t(C.ui.here)}</p>`}</div>${rows.length ? `<div class="more">${rows.map(r => row(r, alt, r.length === 1 ? 744 : 1200).replace('"row"', r.length === 1 ? '"row single"' : r.length === 3 ? '"row three"' : '"row"')).join('')}</div>` : ''}</section>`;
  };
  const project = p => {
    const i = C.projects.indexOf(p), n = C.projects.length;
    const before = C.projects[(i + n - 1) % n], after = C.projects[(i + 1) % n];
    const facts = C.facts.filter(f => p.facts?.[f.id]);
    // White and cream take turns down the page: the wish is cream, the plan white, then room after room.
    const start = p.images || p.plans ? 0 : 1, cream = k => (k + start) % 2 === 0, last = p.parts.length;
    return `
      <article>
      <section class="over project">${p.hero ? picture(p.hero, '(max-width: 760px) 200vw, 100vw', 'alt="" fetchpriority="high"') : ''}<div><div class="name"><h1>${t(p.title)}</h1>${meta(p)}</div>
        <button type="button" class="discover" id="discover"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M5 13l7 7 7-7"/></svg>${t(C.work.discover)}</button></div></section>
      <section class="band grey wish" id="lead-in"><p class="dream">${t(p.wish || p.summary)}</p><div><p>${t(p.summary)}</p>
        ${facts.length ? `<dl class="facts">${facts.map(f => `<div><dt>${t(f)}</dt><dd>${t(p.facts[f.id])}</dd></div>`).join('')}</dl>` : ''}</div></section>
      ${p.images || p.plans ? `<section class="band journey"><div class="text">${heading(t(C.journey.title[0]), t(C.journey.title[1]))}${p.story ? `<p>${t(p.story)}</p>` : ''}${p.images ? `<p class="hint">${t(C.journey.hint)}</p>` : ''}</div>
        ${p.images ? compare(p) : `<div class="above">${row(p.plans, `${t(p.title)}, ${t(C.journey.home)}`)}</div>`}</section>` : ''}
      <div class="scenes">${p.parts.map((x, k) => scene(p, x, k, cream(k))).join('')}</div></article>
      ${call(cream(last) ? ' grey turn' : ' turn')}
      ${alone ? '' : `<nav class="pager band${cream(last + 1) ? '' : ' white'}" aria-label="${t(C.pages.work)}"><a href="project-${before.id}.html"><small>${t(C.ui.prev)}</small>${t(before.title)}</a><a href="project-${after.id}.html"><small>${t(C.ui.next)}</small>${t(after.title)}</a></nav>`}`;
  };

  // On phones the menu opens from a button.
  let menuOpen = false;
  function showMenu(open) {
    menuOpen = open;
    $('menu').setAttribute('aria-expanded', open);
    $('menu').ariaLabel = t(open ? C.ui.menuClose : C.ui.menuOpen);
  }
  $('menu').addEventListener('click', () => showMenu(!menuOpen));
  document.addEventListener('click', e => { if (menuOpen && (e.target.closest('#nav a') || !e.target.closest('header'))) showMenu(false); });
  document.addEventListener('keydown', e => { if (menuOpen && e.key === 'Escape') { showMenu(false); $('menu').focus(); } });

  // A round button that appears after some scrolling, and steps aside for the one in the footer.
  const goUp = () => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  const up = document.createElement('button');
  up.type = 'button';
  up.className = 'up';
  up.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V4M5 11l7-7 7 7"/></svg>';
  up.addEventListener('click', goUp);
  if (!window.WRITING) document.body.append(up);
  const showUp = () => up.classList.toggle('on', scrollY > 200 && $('footer').getBoundingClientRect().top > innerHeight - 90);
  addEventListener('scroll', showUp, { passive: true });
  addEventListener('resize', showUp);

  const menu = page => ['home', 'work', 'about', 'contact'].map(k => `<a href="${k === 'home' ? 'index' : k}.html"${k === page ? ' aria-current="page"' : ''}>${t(C.pages[k])}</a>`).join('');

  function render() {
    const id = (framed && location.hash.slice(1)) || document.body.dataset.page;
    const found = C.projects.find(p => 'project-' + p.id === id);
    const page = found ? 'work' : Object.hasOwn(C.pages, id) ? id : 'lost';
    document.documentElement.lang = lang;
    document.title = t((found?.seo || C.seo[page]).title);
    $('logo').setAttribute('aria-label', t(C.ui.logo));
    $('logo').innerHTML = `<picture><source media="(prefers-color-scheme: dark)" srcset="${root}${C.logoNegative}"><img src="${root}${C.logo}" alt="" width="1742" height="464"></picture>`;
    $('nav').ariaLabel = t(C.ui.nav);
    $('nav').innerHTML = menu(page);
    showMenu(menuOpen);
    $('lang').ariaLabel = t(C.ui.lang);
    if (framed) $('lang').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
    else {
      const file = found ? id + '.html' : page === 'home' ? '' : page === 'lost' ? '' : page + '.html';
      $('lang').innerHTML = [['en', 'English', root + file || './'], ['ro', 'Română', (root ? '' : 'ro/') + file || './']].map(([k, name, to]) => `<a href="${to}" lang="${k}" hreflang="${k}" data-lang="${k}" aria-label="${name}"${k === lang ? ' aria-current="true"' : ''}>${k.toUpperCase()}</a>`).join('');
    }
    $('main').innerHTML = local(found ? project(found) : pages[page]());
    $('footer').innerHTML = `<a class="mark" href="index.html" aria-label="${t(C.ui.logo)}"><img src="${root}${C.logoNegative}" alt="" width="1742" height="464"></a>
      <div class="last"><p>© ${new Date().getFullYear()} Andreea Zaharia</p><button type="button" id="top">${t(C.ui.top)}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V4M5 11l7-7 7 7"/></svg></button></div>`;
    if (!window.WRITING) wake();
  }

  function wake() {
    $('top').addEventListener('click', goUp);
    up.ariaLabel = t(C.ui.top);
    showUp();
    setUpPicture();
    setUpCards();
    setUpCarousel();
    setUpForm();
  }

  // The pictures are only for looking at: no menu, no dragging, no saving by a long press (see site.css).
  document.addEventListener('contextmenu', e => { if (e.target.closest('#main img, .row, .over, .cover, .compare, .above, .stage, .shape')) e.preventDefault(); });
  document.addEventListener('dragstart', e => { if (e.target.closest('#main img, .cover')) e.preventDefault(); });

  // The contact form. What the visitor has typed survives a change of language or page.
  const draft = {};
  function setUpForm() {
    const write = $('write');
    if (!write) return;
    const F = C.contact.form, button = write.querySelector('button'), status = $('status');
    const filled = v => v.trim() !== '';
    const rules = {
      name: [F.needName, filled],
      email: [F.needEmail, v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())],
      message: [F.needMessage, filled]
    };
    const check = id => {
      const input = $('f-' + id), error = $('e-' + id), ok = rules[id][1](input.value);
      input.setAttribute('aria-invalid', !ok);
      error.textContent = ok ? '' : t(rules[id][0]);
      error.hidden = ok;
      return ok;
    };
    // Ends with the email address, so there is always another way to write.
    const tell = text => {
      const { url, text: address } = C.contact.links[0], link = document.createElement('a');
      link.href = url;
      link.textContent = address;
      status.replaceChildren(t(text) + ' ', link);
    };
    for (const id of ['name', 'email', 'phone', 'message']) {
      const input = $('f-' + id);
      input.value = draft[id] || '';
      input.addEventListener('input', () => {
        draft[id] = input.value;
        if (input.getAttribute('aria-invalid') === 'true') check(id);
      });
    }
    write.addEventListener('submit', async event => {
      event.preventDefault();
      status.textContent = '';
      const wrong = Object.keys(rules).filter(id => !check(id));
      if (wrong.length) return $('f-' + wrong[0]).focus();
      if (!F.key) return tell(F.inactive);
      button.disabled = true;
      button.textContent = t(F.sending);
      const value = id => $('f-' + id).value.trim();
      try {
        const answer = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          signal: AbortSignal.timeout(15000),
          body: JSON.stringify({ access_key: F.key, subject: t(F.subject), name: value('name'), email: value('email'), phone: value('phone'), message: value('message'), botcheck: write.elements.botcheck.checked })
        });
        const result = await answer.json();
        if (!answer.ok || !result.success) throw new Error('not sent');
        for (const id in draft) delete draft[id];
        write.innerHTML = `<p class="sent" tabindex="-1">${t(F.sent)}</p>`;
        write.firstChild.focus();
      } catch {
        button.disabled = false;
        button.textContent = t(F.send);
        tell(F.failed);
      }
    });
  }

  // The projects drift slowly and endlessly. The list is repeated and starts on its second copy;
  // whenever the position nears either end, by drift or by hand, it jumps one full round to
  // where the picture is identical, so there is never an end to reach.
  let stopCarousel = () => {}, held = false;
  function setUpCarousel() {
    stopCarousel();
    const list = $('tiles');
    if (!list) return;
    const SPEED = 26, count = Number(list.dataset.count), hold = $('hold'), box = list.parentElement;
    const [back, forward] = box.querySelectorAll('.step');
    const step = () => list.children[1].offsetLeft - list.children[0].offsetLeft;
    const round = () => list.children[count].offsetLeft - list.children[0].offsetLeft;
    let speed = 0, at = 0, last = 0, frame = 0, over = false, visible = false, restUntil = 0;
    const rest = time => { restUntil = performance.now() + time; };
    const drift = now => {
      const passed = Math.min(.05, (now - last) / 1000); last = now;
      const go = visible && !held && !calm.matches && now > restUntil && !box.querySelector(':focus-visible');
      speed += ((go ? (over ? SPEED * .4 : SPEED) : 0) - speed) * Math.min(1, passed * 2.2);
      if (speed > .4) {
        if (Math.abs(list.scrollLeft - at) > 2) at = list.scrollLeft;
        at += speed * passed;
        list.scrollLeft = at;
      } else at = list.scrollLeft;
      frame = requestAnimationFrame(drift);
    };
    const move = by => {
      rest(1600); speed = 0;
      if (list.scrollLeft < round()) list.scrollLeft += round();
      if (list.scrollLeft >= round() * 2) list.scrollLeft -= round();
      list.scrollBy({ left: by * step(), behavior: calm.matches ? 'auto' : 'smooth' });
    };
    const showHold = () => {
      hold.setAttribute('aria-label', t(held ? C.ui.play : C.ui.pause));
      hold.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${held ? 'M8 5l11 7-11 7z' : 'M9 6v12M15 6v12'}"/></svg>`;
    };
    back.addEventListener('click', () => move(-1));
    forward.addEventListener('click', () => move(1));
    hold.addEventListener('click', () => { held = !held; restUntil = 0; showHold(); });
    hold.hidden = calm.matches;
    showHold();
    list.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') over = true; });
    list.addEventListener('pointerleave', () => { over = false; });
    for (const type of ['touchstart', 'touchmove']) list.addEventListener(type, () => { rest(1500); speed = 0; }, { passive: true });
    // Scrolling the page down over the projects does not disturb them; only a sideways scroll does.
    list.addEventListener('wheel', e => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { rest(900); speed = 0; } }, { passive: true });
    const wrap = () => {
      const all = round(), x = list.scrollLeft;
      if (x < all * .5) list.scrollLeft = x + all;
      else if (x > all * 2.5) list.scrollLeft = x - all;
    };
    list.addEventListener('scroll', wrap, { passive: true });
    list.scrollLeft = round();
    const eye = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: .25 });
    eye.observe(list);
    frame = requestAnimationFrame(now => { last = now; drift(now); });
    stopCarousel = () => { cancelAnimationFrame(frame); eye.disconnect(); };
  }

  let stop = () => {}, touched = false, played = false;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  function setUpPicture() {
    stop();
    const room = $('main').querySelector('.room');
    if (!room) return;
    const box = room.closest('.compare'), { x: X, width: W, height: H } = room.viewBox.baseVal, mix = $('mix'), end = new AbortController(), on = { signal: end.signal };
    room.setAttribute('aria-label', t(C.home.roomAlt).replace('{title}', box.dataset.title));
    let at = 50, frame = 0, timer = 0;

    // "at" is the position of the line, in percent of the picture's width.
    const show = value => {
      at = Math.min(100, Math.max(0, value));
      const { width, height } = room.getBoundingClientRect();
      if (!width) return;
      const scale = Math.min(width / W, height / H);
      const x = X + (at / 100 * width - (width - W * scale) / 2) / scale;
      $('cutRect').setAttribute('x', x);
      $('cutLine').setAttribute('d', `M${x} -4000V8000`);
      box.style.setProperty('--at', at + '%'); box.parentElement.style.setProperty('--plan', at / 100); mix.value = at; mix.setAttribute('aria-valuetext', Math.round(at) + '%');
    };
    const play = (stops, time) => {
      cancelAnimationFrame(frame);
      const from = performance.now(), points = [at, ...stops];
      const step = now => {
        const p = Math.min(1, (now - from) / time), along = p * stops.length, k = Math.min(stops.length - 1, Math.floor(along)), u = along - k;
        show(points[k] + (points[k + 1] - points[k]) * (u * u * (3 - 2 * u)));
        if (p < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };
    const size = new ResizeObserver(() => show(at));
    size.observe(room);
    show(50);
    let watch;
    stop = () => { cancelAnimationFrame(frame); clearTimeout(timer); size.disconnect(); watch?.disconnect(); end.abort(); };

    // Invitation: one slow sway, left then right, once per page load.
    const invite = () => {
      if (touched || played || calm.matches) return;
      played = true;
      play([40, 60, 50], 7500);
    };
    watch = new IntersectionObserver(([e]) => { clearTimeout(timer); if (e.isIntersecting) timer = setTimeout(invite, 700); }, { threshold: .5 });
    watch.observe(box);
    const take = () => { touched = true; cancelAnimationFrame(frame); clearTimeout(timer); };

    let start = null;
    const follow = e => { const b = box.getBoundingClientRect(); show((e.clientX - b.left) / b.width * 100); };
    box.addEventListener('pointerdown', e => {
      if (e.button) return;
      take();
      start = { x: e.clientX, live: e.pointerType === 'mouse' };
      if (start.live) { box.setPointerCapture(e.pointerId); follow(e); e.preventDefault(); mix.focus({ preventScroll: true }); }
    }, on);
    box.addEventListener('pointermove', e => {
      if (!start) return;
      // On touch, wait for a sideways move so that scrolling the page does not move the line.
      if (!start.live && Math.abs(e.clientX - start.x) > 6) { start.live = true; box.setPointerCapture(e.pointerId); }
      if (start.live) follow(e);
    }, on);
    box.addEventListener('pointerup', e => { if (start) follow(e); start = null; }, on);
    box.addEventListener('pointercancel', () => { start = null; }, on);
    mix.addEventListener('input', () => { take(); show(Number(mix.value)); }, on);
  }

  // Touch screens have no hover, so a cover fills with colour as it reaches the middle of the screen.
  let covers;
  function setUpCards() {
    covers?.disconnect();
    if (!matchMedia('(hover: none)').matches) return;
    covers = new IntersectionObserver(list => list.forEach(e => e.target.classList.toggle('seen', e.isIntersecting)), { rootMargin: '-30% 0px -30% 0px', threshold: .5 });
    $('main').querySelectorAll('a .plan').forEach(e => covers.observe(e));
  }

  $('lang').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || !framed) return;
    lang = b.dataset.lang; try { localStorage.setItem('language', lang); } catch {}
    render();
  });
  $('main').addEventListener('click', e => {
    const b = e.target.closest('[data-filter]'); if (!b) return;
    filter = b.dataset.filter;
    $('main').querySelectorAll('[data-filter]').forEach(x => x.setAttribute('aria-pressed', x === b));
    $('gallery').innerHTML = local(shown());
    setUpCards();
    showUp();
  });
  $('main').addEventListener('click', e => {
    if (e.target.closest('#discover')) $('lead-in').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
  if (framed) document.addEventListener('click', e => {
    const link = e.target.closest('a[href$=".html"]');
    if (!link || e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    location.hash = link.getAttribute('href').replace('.html', '').replace('index', 'home');
  });
  if (framed) addEventListener('hashchange', () => { render(); scrollTo(0, 0); $('main').focus({ preventScroll: true }); });
  if (!framed && $('main').childElementCount) { showMenu(false); wake(); } else render();
}
