// All texts and projects live here. Every text has a Romanian and an English version.
// todo: true marks content Andreea still has to supply. Remove it once the text is real.
const CONTENT = {
  logo: 'img/logo-landscape.svg',
  logoNegative: 'img/logo-landscape-negative.svg',
  ui: {
    pageTitle: { ro: 'Andreea Zaharia, design interior', en: 'Andreea Zaharia, interior design' },
    logo: { ro: 'Andreea Zaharia, acasă', en: 'Andreea Zaharia, home' },
    menuOpen: { ro: 'Deschide meniul', en: 'Open the menu' },
    menuClose: { ro: 'Închide meniul', en: 'Close the menu' },
    top: { ro: 'Înapoi sus', en: 'Back to top' },
    nav: { ro: 'Navigare principală', en: 'Main navigation' },
    lang: { ro: 'Limba', en: 'Language' },
    todo: { ro: 'De completat', en: 'To be supplied' },
    example: { ro: 'Exemplu', en: 'Example' },
    latest: { ro: 'Cel mai recent', en: 'Latest' },
    project: { ro: 'Proiect', en: 'Project' },
    back: { ro: 'Proiectele anterioare', en: 'Previous projects' },
    forward: { ro: 'Proiectele următoare', en: 'More projects' },
    pause: { ro: 'Oprește derularea', en: 'Pause the movement' },
    play: { ro: 'Pornește derularea', en: 'Resume the movement' },
    all: { ro: 'Toate', en: 'All' },
    filter: { ro: 'Filtrează proiectele', en: 'Filter projects' },
    more: { ro: 'Adaug în curând și celelalte proiecte.', en: 'I will be adding the other projects soon.' },
    allWork: { ro: 'Vezi toate proiectele', en: 'See all projects' },
    moreAbout: { ro: 'Citește despre Andreea', en: 'Read about Andreea' },
    prev: { ro: 'Proiectul anterior', en: 'Previous project' },
    next: { ro: 'Proiectul următor', en: 'Next project' },
    onPage: { ro: 'Secțiunile proiectului', en: 'Project sections' },
    lostTitle: { ro: 'Pagina nu există', en: 'This page does not exist' },
    lostText: { ro: 'Linkul poate fi greșit sau proiectul a fost mutat. Pornește din lista de proiecte.', en: 'The link may be wrong, or the project has moved. Start from the project list.' }
  },
  pages: {
    home: { ro: 'Acasă', en: 'Home' },
    work: { ro: 'Proiecte', en: 'Work' },
    about: { ro: 'Despre', en: 'About' },
    contact: { ro: 'Contact', en: 'Contact' }
  },
  home: {
    title: [{ ro: 'Design interior', en: 'Interior design' }, { ro: 'gândit cu rigoare de inginer', en: 'with an engineer’s rigour' }],
    drawing: { ro: 'Sketch', en: 'Sketch' },
    room: { ro: 'Randare', en: 'Render' },
    mix: { ro: 'Cât din imagine apare ca sketch', en: 'How much of the picture appears as a sketch' },
    roomAlt: { ro: 'Același apartament văzut de sus, ca plan și ca randare. Un triunghi roșu arată intrarea.', en: 'The same apartment from above, as a plan and as a render. A red triangle marks the entrance.' },
    about: { ro: 'Despre', en: 'About' }
  },
  // Real figures only. Keep the label in agreement with the number (1 an, 4 ani).
  stats: [
    { value: { ro: '337,8', en: '337.8' }, ro: 'm² mobilați', en: 'm² furnished' },
    { value: { ro: '4', en: '4' }, ro: 'clienți', en: 'clients' },
    { value: { ro: '4', en: '4' }, ro: 'proiecte efectuate', en: 'completed projects' },
    { value: { ro: '1', en: '1' }, ro: 'an de experiență', en: 'year of experience' }
  ],
  work: {
    text: [
      { ro: 'Fiecare proiect pornește de la un plan și de la oamenii care vor locui în el.', en: 'Every project starts from a plan and from the people who will live in it.' },
      { ro: 'Aici vezi ambele capete ale drumului: desenul și spațiul randat, cu deciziile dintre ele.', en: 'Here you see both ends of the way: the drawing and the rendered space, with the decisions in between.' }
    ]
  },
  categories: {
    interior: { ro: 'Design interior', en: 'Interior design' },
    viz: { ro: 'Vizualizare 3D', en: '3D visualisation' }
  },
  // A project shows only the facts it has: facts: { year: { ro: '2026', en: '2026' } }. The hint is a note for the author, never shown.
  facts: [
    { id: 'status', ro: 'Statut', en: 'Status', hint: { ro: 'personal, curs, concept sau client', en: 'personal, course, concept or client' } },
    { id: 'year', ro: 'An', en: 'Year', hint: { ro: 'anul finalizării', en: 'year completed' } },
    { id: 'role', ro: 'Rol', en: 'Role', hint: { ro: 'ce a făcut Andreea', en: 'what Andreea did' } },
    { id: 'software', ro: 'Programe', en: 'Software', hint: { ro: 'doar cele folosite', en: 'only those used' } }
  ],
  // The case study template. A section appears once the project has its text, texts: { brief: { ro: '…', en: '…' } }, or its pictures.
  sections: {
    research: { kind: 'text', title: { ro: 'Observație și documentare', en: 'Observation and research' }, hint: { ro: 'Cum era spațiul, cine îl folosește și ce a observat Andreea.', en: 'What the space was like, who uses it and what Andreea noticed.' } },
    brief: { kind: 'text', title: { ro: 'Cerințe și constrângeri', en: 'Brief and constraints' }, hint: { ro: 'Ce trebuia rezolvat: nevoi, buget, dimensiuni, limite tehnice.', en: 'What had to be solved: needs, budget, dimensions, technical limits.' } },
    concept: { kind: 'swatches', title: { ro: 'Concept și materiale', en: 'Concept and materials' }, hint: { ro: 'Direcția estetică, culorile și materialele, cu motivul alegerii.', en: 'The look, colours and materials, and why they were chosen.' } },
    plan: { kind: 'plan', title: { ro: 'Planificarea spațiului', en: 'Space planning' }, hint: { ro: 'Plan, zone și circulație. De ce este mobila așezată astfel.', en: 'Plan, zones and circulation. Why the furniture stands where it does.' } },
    development: { kind: 'text', title: { ro: 'Dezvoltarea soluției', en: 'Design development' }, hint: { ro: 'Ce variante au existat și ce s-a schimbat pe parcurs.', en: 'Which options existed and what changed along the way.' } },
    renders: { kind: 'images', title: { ro: 'Vizualizare 3D', en: '3D visualisation' }, hint: { ro: 'Randări finale, perspective și detalii.', en: 'Final renders, views and details.' } },
    outcome: { kind: 'text', title: { ro: 'Rezultat și concluzii', en: 'Outcome and reflection' }, hint: { ro: 'Ce a rezolvat proiectul și ce ar face diferit acum.', en: 'What the project solved and what she would do differently now.' } }
  },
  // A new project also needs its own page: copy a project-*.html file and change data-page.
  // Newest first: the first project opens the gallery. images holds a matching sketch and render; cover: 'room' shows them in the interactive picture.
  // A project marked example: true is not shown on the site.
  projects: [
    { id: 'apartment', category: 'interior', cover: 'room',
      images: { sketch: 'img/apartment-plan.svg', render: 'img/apartment-render-small.webp', full: 'img/apartment-render.webp' },
      title: { ro: 'Apartament cu două camere', en: 'Two-room apartment' },
      summary: { ro: 'Living, dormitor, bucătărie și balcon, de la plan la randare.', en: 'Living room, bedroom, kitchen and balcony, from plan to render.' },
      sections: ['research', 'brief', 'concept', 'plan', 'development', 'renders', 'outcome'] },
    { id: 'small-apartment', category: 'interior', example: true, ground: '#e4e8e0',
      title: { ro: 'Apartament mic', en: 'Small apartment' },
      summary: { ro: 'Depozitare integrată, fără să aglomereze circulația.', en: 'Built-in storage that keeps the way through clear.' },
      plan: ['M20 20h260v160H20zM170 20v60M170 120v60M20 110h90', 'M30 30h70v66H30zM184 30h84v26h-84zM196 110h56v50h-56zM30 124h40v44H30z'],
      sections: ['brief', 'concept', 'plan', 'renders', 'outcome'] },
    { id: 'home-office', category: 'viz', example: true, ground: '#efe9dc',
      title: { ro: 'Birou acasă', en: 'Home office' },
      summary: { ro: 'Lumină, materiale și atmosferă, într-un proiect doar de vizualizare.', en: 'Light, materials and atmosphere, in a visualisation-only project.' },
      plan: ['M60 20h180v160H60z', 'M72 32h156v34H72zM130 78h40v36h-40zM72 130h70v38H72z'],
      sections: ['concept', 'renders'] },
    { id: 'bedroom', category: 'viz', example: true, ground: '#f6eee5',
      title: { ro: 'Dormitor', en: 'Bedroom' },
      summary: { ro: 'Aceeași cameră, în lumină de dimineață și de seară.', en: 'The same room, in morning and evening light.' },
      plan: ['M40 20h220v160H130M80 180H40z', 'M95 32h110v84H95zM54 32h32v28H54zM214 32h32v28h-32zM150 144h96v26h-96z'],
      sections: ['concept', 'renders'] },
    { id: 'kitchen', category: 'interior', example: true, ground: '#e4e8e0',
      title: { ro: 'Bucătărie deschisă', en: 'Open kitchen' },
      summary: { ro: 'Un traseu scurt între gătit, servit și strâns masa.', en: 'A short path between cooking, serving and clearing up.' },
      plan: ['M20 180V20h260v160h-70M130 180H20', 'M30 30h180v30H30zM30 66h30v70H30zM100 92h90v32h-90zM224 84h42v66h-42z'],
      sections: ['brief', 'plan', 'development', 'renders', 'outcome'] }
  ],
  about: {
    title: { ro: 'Acolo unde precizia întâlnește creativitatea', en: 'Where precision meets creativity' },
    text: [
      { ro: 'Sunt Andreea Zaharia, Interior Designer & 3D Visualizer. După opt ani în inginerie automotive și coordonarea proiectelor tehnice, îmbin gândirea analitică, precizia și atenția la detalii cu sensibilitatea estetică, transformând ideile în spații funcționale, armonioase și autentice, în care fiecare element are un scop.', en: 'I am Andreea Zaharia, Interior Designer & 3D Visualizer. After eight years in automotive engineering and technical project coordination, I combine analytical thinking, precision and attention to detail with a feel for aesthetics, turning ideas into functional, harmonious and authentic spaces where every element has a purpose.' }
    ],
    photo: { ro: 'Portret ilustrat: Andreea Zaharia, cu ochelari rotunzi și părul prins, zâmbind', en: 'Illustrated portrait of Andreea Zaharia, smiling, with round glasses and her hair pinned up' },
    skillsTitle: [{ ro: 'Competențe', en: 'Skills' }, { ro: 'și parcurs', en: 'and background' }],
    level: { ro: 'nivel {n} din 5', en: 'level {n} of 5' },
    skills: [
      { title: { ro: 'Design interior', en: 'Interior design' }, text: {
        ro: 'Concepte de design interior, planificarea spațiului, moodboard-uri, palete de culori, selecția materialelor, finisajelor, mobilierului și corpurilor de iluminat, design rezidențial',
        en: 'Interior design concepts, space planning, mood boards, color palettes, material, finish, furniture and lighting selection, residential design'
      } },
      { title: { ro: 'Certificare', en: 'Certification' }, text: { ro: 'Design interior, Atelierele ILBAH, curs acreditat de Ministerul Muncii', en: 'Interior Design, Atelierele ILBAH, a course accredited by the Romanian Ministry of Labour' } },
      { title: { ro: 'Programe', en: 'Software' }, tools: [
        // The number is the level, from 1 to 5.
        ['Homestyler', 5], ['Canva', 4], ['Lightroom', 3], ['Affinity', 2], ['Blender', 2], ['SketchUp', 1]
      ] }
    ]
  },
  contact: {
    title: { ro: 'Hai să vorbim despre un spațiu', en: 'Let’s talk about a space' },
    text: { ro: 'Pentru angajare, colaborări sau întrebări despre proiecte.', en: 'For job opportunities, collaborations or questions about the projects.' },
    form: {
      // Andreea's own Web3Forms access key. While it is empty the form shows, but says that it cannot send yet.
      key: '',
      name: { ro: 'Nume', en: 'Name' },
      email: { ro: 'Email', en: 'Email' },
      phone: { ro: 'Telefon (opțional)', en: 'Phone (optional)' },
      message: { ro: 'Cu ce vă pot ajuta?', en: 'How can I help?' },
      send: { ro: 'Trimiteți mesajul', en: 'Send message' },
      sending: { ro: 'Se trimite…', en: 'Sending…' },
      sent: { ro: 'Mesajul a fost trimis. Vă răspund pe email.', en: 'Message sent. I will reply by email.' },
      failed: { ro: 'Mesajul nu a putut fi trimis, dar textul a rămas aici. Încercați din nou sau scrieți-mi la', en: 'The message could not be sent, but your text is still here. Try again, or write to me at' },
      inactive: { ro: 'Formularul nu este încă activ. Scrieți-mi la', en: 'The form is not active yet. Write to me at' },
      needName: { ro: 'Scrieți numele dumneavoastră.', en: 'Enter your name.' },
      needEmail: { ro: 'Scrieți o adresă de email validă, de exemplu ana@example.com.', en: 'Enter a valid email address, for example ana@example.com.' },
      needMessage: { ro: 'Scrieți mesajul.', en: 'Write your message.' },
      privacy: { ro: 'Folosesc datele doar pentru a vă răspunde. Mesajul este livrat prin serviciul Web3Forms.', en: 'I use your details only to reply. The message is delivered through the Web3Forms service.' },
      subject: { ro: 'Mesaj nou din portofoliu', en: 'New message from the portfolio' }
    },
    reach: { ro: 'Mă puteți contacta la:', en: 'Contact me:' },
    links: [
      { icon: 'email', title: { ro: 'Email', en: 'Email' }, text: 'andreeazaharia313@gmail.com', url: 'mailto:andreeazaharia313@gmail.com' },
      { icon: 'behance', title: { ro: 'Behance', en: 'Behance' }, text: 'behance.net/andreeazaharia9', url: 'https://www.behance.net/andreeazaharia9' },
      { icon: 'linkedin', title: { ro: 'LinkedIn', en: 'LinkedIn' }, text: 'linkedin.com/in/andreeazaharia313', url: 'https://www.linkedin.com/in/andreeazaharia313' }
    ]
  }
};
