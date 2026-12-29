{
  // Romanian lives in index.html; English lives here. Keys match data-t / data-label.
  const en = {
    pageTitle: 'Andreea Zaharia, interior design',
    skip: 'Skip to content',
    note: 'Test version. Texts and projects are for demonstration.',
    navLabel: 'Main navigation', navWork: 'Projects', navAbout: 'About', navContact: 'Contact',
    langLabel: 'Language',
    title: 'Interior design with an engineer’s rigour',
    lead: 'Move the line and watch a dimensioned drawing become a room to live in.',
    roomLabel: 'The same living room, as a dimensioned drawing and as a furnished interior',
    real: 'Room', drawn: 'Drawing', mixLabel: 'How much of the room appears as a technical drawing',
    workTitle: 'Projects',
    workNote: 'Three demonstration examples, to be replaced with Andreea’s own work.',
    p1: 'Living room', p1d: 'One room for working, eating and resting.',
    p2: 'Small apartment', p2d: 'Built-in storage that keeps the way through clear.',
    p3: 'Home office', p3d: 'A complete workplace within a budget set from the start.',
    aboutTitle: 'From systems to spaces',
    about1: 'Andreea is a systems engineering lead in the automotive industry, moving her career towards interior design.',
    about2: 'She brings the habit of starting from requirements, checking the details and balancing what is beautiful with what is possible.',
    contactTitle: 'Contact',
    contactText: 'Contact details and a CV will be added once Andreea confirms them.'
  };
  const texts = [...document.querySelectorAll('[data-t]')];
  const labels = [...document.querySelectorAll('[data-label]')];
  const buttons = [...document.querySelectorAll('button[data-lang]')];

  const ro = { pageTitle: document.title };
  texts.forEach(e => ro[e.dataset.t] = e.textContent);
  labels.forEach(e => ro[e.dataset.label] = e.getAttribute('aria-label'));

  function setLanguage(lang) {
    const words = lang === 'en' ? en : ro;
    document.documentElement.lang = lang;
    document.title = words.pageTitle;
    texts.forEach(e => e.textContent = words[e.dataset.t]);
    labels.forEach(e => e.setAttribute('aria-label', words[e.dataset.label]));
    buttons.forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  }
  buttons.forEach(b => b.addEventListener('click', () => {
    setLanguage(b.dataset.lang);
    try { localStorage.setItem('lang', b.dataset.lang); } catch {}
  }));
  let saved = 'ro';
  try { saved = localStorage.getItem('lang') === 'en' ? 'en' : 'ro'; } catch {}
  setLanguage(saved);

  const mix = document.getElementById('mix');
  const drawCut = () => {
    const v = Number(mix.value);
    // The scene runs past the viewBox on wide screens, so the ends go beyond it.
    const x = v === 0 ? -1200 : v === 100 ? 2400 : v * 12;
    document.getElementById('cutRect').setAttribute('x', x);
    document.getElementById('cutLine').setAttribute('d', `M${x} 0V700`);
  };
  mix.addEventListener('input', drawCut);
  drawCut();
}
