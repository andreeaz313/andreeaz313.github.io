// All texts and projects live here. Every text has a Romanian and an English version.
// todo: true marks content Andreea still has to supply. Remove it once the text is real.
const CONTENT = {
  logo: 'img/logo-landscape.svg',
  logoNegative: 'img/logo-landscape-negative.svg',
  ui: {
    pageTitle: { ro: 'Design interior în București | Andreea Zaharia', en: 'Interior design in Bucharest | Andreea Zaharia' },
    logo: { ro: 'Andreea Zaharia, acasă', en: 'Andreea Zaharia, home' },
    menuOpen: { ro: 'Deschide meniul', en: 'Open the menu' },
    menuClose: { ro: 'Închide meniul', en: 'Close the menu' },
    top: { ro: 'Înapoi sus', en: 'Back to top' },
    nav: { ro: 'Navigare principală', en: 'Main navigation' },
    lang: { ro: 'Limba', en: 'Language' },
    todo: { ro: 'De completat', en: 'To be supplied' },
    waiting: { ro: 'Așteaptă imagini', en: 'Awaiting images' },
    here: { ro: 'Loc pentru imagini', en: 'Space for pictures' },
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
    title: [{ ro: 'Design interior', en: 'Interior design' }, { ro: 'de la visul tău la acasă', en: 'from your dream to your home' }],
    drawing: { ro: 'Sketch', en: 'Sketch' },
    room: { ro: 'Randare', en: 'Render' },
    mix: { ro: 'Cât din imagine apare ca plan', en: 'How much of the picture appears as a plan' },
    roomAlt: { ro: '{title}, văzut de sus: planul arhitectural și randarea aceluiași spațiu. Un triunghi roșu arată intrarea.', en: '{title} from above: the architectural plan and the render of the same space. A red triangle marks the entrance.' },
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
    hero: { ro: 'Fiecare spațiu a început cu o dorință.', en: 'Every space here began with a dream.' },
    discover: { ro: 'Descoperă mai multe', en: 'Discover more' },
    photo: { ro: 'Portret ilustrat: Andreea Zaharia privește peste umăr și zâmbește', en: 'Illustrated portrait of Andreea Zaharia looking over her shoulder and smiling' },
    gallery: { ro: 'Galeria de proiecte', en: 'Project gallery' },
    text: [
      { ro: 'O bucătărie în care să încapă toată familia. Un dormitor în care să fie, în sfârșit, liniște. Un loc în care să vrei să te întorci.', en: 'A kitchen the whole family fits into. A bedroom that is quiet at last. A place you want to come back to.' },
      { ro: 'Aici vezi apartamente din proiectele mele de design interior: cum arătau pe plan și cum arată când dorințele oamenilor prind formă.', en: 'Here are the homes from my interior design projects: how they looked on the plan, and how they look once people’s dreams take shape.' }
    ]
  },
  // The way from A to Z: the letters of the logo, and the promise behind every project.
  path: {
    title: [{ ro: 'De la A la Z', en: 'From A to Z' }, { ro: 'de la dorință la acasă', en: 'from dream to home' }],
    text: { ro: 'Un singur om lângă tine pe tot drumul, de la primul „mi-ar plăcea” până la casa în care te recunoști.', en: 'One person beside you all the way, from the first “I would love” to a home you recognise yourself in.' },
    steps: [
      { title: { ro: 'Dorința', en: 'The dream' }, text: { ro: 'Îmi povestești cum trăiești și ce ți-ai dori. Eu ascult și pun întrebări, până când visul tău e clar pentru amândoi.', en: 'You tell me how you live and what you dream of. I listen and ask, until the picture is clear to us both.' } },
      { title: { ro: 'Planul', en: 'The plan' }, text: { ro: 'Desenez spațiul în jurul vieții tale: pe unde treci, unde stai împreună cu ai tăi, unde ai nevoie de liniște.', en: 'I draw the space around your life: where you walk, where you sit together, where you need quiet.' } },
      { title: { ro: 'Atmosfera', en: 'The mood' }, text: { ro: 'Alegem culorile, materialele, mobilierul și lumina care te fac să simți că e al tău.', en: 'We choose the colours, materials, furniture and light that make it feel like yours.' } },
      { title: { ro: 'Acasă', en: 'Home' }, text: { ro: 'Îți vezi casa în randări realiste, cameră cu cameră, înainte să devină realitate.', en: 'You see your home in lifelike renders, room by room, before it becomes real.' } }
    ]
  },
  journey: {
    title: [{ ro: 'De la plan', en: 'From plan' }, { ro: 'la acasă', en: 'to home' }],
    hint: { ro: 'Mută linia și vezi cum planul devine acasă.', en: 'Move the line and watch the plan become a home.' },
    plan: { ro: 'Planul', en: 'The plan' },
    home: { ro: 'Acasă', en: 'Home' }
  },
  call: {
    title: { ro: 'Cum arată „acasă” pentru tine?', en: 'What does home look like to you?' },
    text: { ro: 'Spune-mi ce visezi, chiar dacă nu știi încă cum s-ar putea face. Partea aceasta o descoperim împreună.', en: 'Tell me what you dream of, even if you do not know yet how it could be done. We will find that out together.' },
    link: { ro: 'Povestește-mi', en: 'Tell me about it' }
  },
  // Questions people ask before they write. Only answers that are true today.
  faq: {
    title: [{ ro: 'Întrebări', en: 'Questions' }, { ro: 'înainte să începem', en: 'before we begin' }],
    list: [
      { q: { ro: 'Ce înseamnă design interior de la A la Z?', en: 'What does interior design from A to Z mean?' }, a: { ro: 'Înseamnă că nu primești doar un desen. Pornim de la dorințele tale, trecem prin planul spațiului, moodboard, culori, materiale, mobilier și iluminat și ajungem la randări 3D în care îți vezi casa.', en: 'It means you get more than a drawing. We start from your dream, go through space planning, a mood board, colours, materials, furniture and lighting, and arrive at 3D renders in which you see your home.' } },
      { q: { ro: 'Pot să văd cum va arăta casa înainte să încep amenajarea?', en: 'Can I see how my home will look before any work starts?' }, a: { ro: 'Da. Fiecare cameră este randată 3D, cu mobilierul, materialele și lumina alese împreună. Vezi rezultatul și schimbi ce nu te reprezintă cât timp totul este încă pe ecran.', en: 'Yes. Every room is rendered in 3D, with the furniture, materials and light we chose together. You see the result, and change what does not feel like you while it is all still on screen.' } },
      { q: { ro: 'Lucrezi și la apartamente mici?', en: 'Do you work on small apartments too?' }, a: { ro: 'Da. Unul dintre proiectele de aici este un apartament de 47,5 m² din București, gândit să pară deschis și să aibă loc pentru tot.', en: 'Yes. One of the projects here is a 47.5 m² apartment in Bucharest, planned to feel open and still have room for everything.' } },
      { q: { ro: 'Pot să amenajez doar una sau două camere?', en: 'Can I redesign just one or two rooms?' }, a: { ro: 'Da. Pentru un alt client am regândit doar livingul și dormitorul, ca parte din același apartament.', en: 'Yes. For another client I redesigned only the living room and the bedroom of an apartment.' } },
      { q: { ro: 'Ce trebuie să pregătesc pentru prima discuție?', en: 'What should I prepare for our first talk?' }, a: { ro: 'Nimic complicat. Ajută un plan al apartamentului, câteva fotografii și lista lucrurilor care îți plac sau care te deranjează acum. Dacă nu le ai, pornim doar de la poveste.', en: 'Nothing complicated. A plan of the apartment, a few photos and a list of what you love or what bothers you today all help. If you do not have them, we start from your story alone.' } }
    ]
  },
  // What search engines show for each page. Titles up to about 60 characters, descriptions up to about 155.
  seo: {
    'home': { title: { ro: 'Design interior în București | Andreea Zaharia', en: 'Interior design in Bucharest | Andreea Zaharia' }, text: { ro: 'Visul tău, transformat în acasă. Design interior rezidențial de la A la Z în București: planul spațiului, materiale, mobilier și randări 3D realiste.', en: 'Your dream, turned into home. Residential interior design from A to Z in Bucharest: space planning, materials, furniture and lifelike 3D renders.' } },
    'work': { title: { ro: 'Proiecte de design interior: apartamente | Andreea Zaharia', en: 'Interior design projects: apartments | Andreea Zaharia' }, text: { ro: 'Apartamente amenajate în jurul oamenilor care locuiesc în ele. Vezi proiecte de design interior, de la planul arhitectural la randarea 3D a fiecărei camere.', en: 'Apartments designed around the people who live in them. See interior design projects from the architectural plan to the 3D render of every room.' } },
    'about': { title: { ro: 'Designer de interior în București | Andreea Zaharia', en: 'Interior designer in Bucharest | Andreea Zaharia' }, text: { ro: 'Andreea Zaharia, designer de interior și 3D visualizer în București: ascultă ce îți dorești și transformă dorința într-o casă gândită în fiecare detaliu.', en: 'Andreea Zaharia, interior designer and 3D visualizer in Bucharest: she listens to what you dream of and turns it into a home thought through in every detail.' } },
    'contact': { title: { ro: 'Contact: povestește-mi despre casa ta | Andreea Zaharia', en: 'Contact: tell me about your home | Andreea Zaharia' }, text: { ro: 'Vrei să îți amenajezi apartamentul? Scrie-i Andreei Zaharia, designer de interior în București, câteva rânduri despre spațiul tău și despre ce ți-ai dori.', en: 'Planning to redesign your apartment? Write to Andreea Zaharia, interior designer in Bucharest, about your space and what you dream it could be.' } },
    'lost': { title: { ro: 'Pagina nu există | Andreea Zaharia', en: 'Page not found | Andreea Zaharia' }, text: { ro: 'Pagina căutată nu există. Pornește din lista de proiecte.', en: 'This page does not exist. Start from the project list.' } }
  },
  categories: {
    client: { ro: 'Proiecte clienți', en: 'Client projects' },
    moodboard: { ro: 'Moodboard-uri', en: 'Mood boards' },
    concept: { ro: 'Proiecte concept', en: 'Concept projects' }
  },
  facts: [
    { id: 'area', ro: 'Suprafață', en: 'Area' },
    { id: 'rooms', ro: 'Spații', en: 'Spaces' },
    { id: 'place', ro: 'Loc', en: 'Place' },
    { id: 'year', ro: 'An', en: 'Year' },
    { id: 'software', ro: 'Programe', en: 'Software' }
  ],
  // Every project also needs its own page: copy project-apartment.html as project-<id>.html, change data-page and the title.
  // Newest first. A project shows only the facts it has.
  // hero: the opening picture; wish: what the client dreamed of; story: how the plan became a home.
  // images: the plan and the render of the same space, laid on each other, for the moving line (size of both, visible part, entrance arrow).
  // plans: a view from above when there is no plan. parts: the rooms, in order, each with its pictures [['img/…', width, height]].
  // The pictures in img/projects are temporary, taken from Behance. Replace them with the HD files under the same names and update the sizes here.
  // waiting: true keeps a whole project in the Claude preview until its pictures arrive; mood holds five colours that stand in for the cover.
  projects: [
    { id: 'apartment', category: 'client', photo: 'img/projects/apartment/hero.webp',
      title: { ro: 'Apartament minimalist cald', en: 'Warm minimal apartment' },
      summary: { ro: 'Lemn cald, tonuri neutre și depozitare ascunsă: un apartament de 47,5 m² din București care nu îți cere să renunți la nimic.', en: 'Warm wood, soft neutrals and hidden storage: a 47.5 m² apartment in Bucharest that does not ask you to give anything up.' },
      images: { sketch: 'img/apartment-plan.svg', render: 'img/apartment-render-small.webp', full: 'img/apartment-render.webp', size: [2180, 1424], view: [98, -10, 2044, 1450] },
      hero: 'img/projects/apartment/hero.webp',
      wish: { ro: 'O casă mică în care să te simți în largul tău.', en: 'A small home with room to breathe.' },
      seo: { title: { ro: 'Amenajare apartament 47,5 m², București | Andreea Zaharia', en: '47.5 m² apartment interior, Bucharest | Andreea Zaharia' }, text: { ro: 'Design interior pentru un apartament de 47,5 m² din București: living, bucătărie, dormitor, baie, hol și balcon, de la planul 2D la randări 3D.', en: 'Interior design for a 47.5 m² apartment in Bucharest: living room, kitchen, bedroom, bathroom, hallway and balcony, from 2D plan to 3D renders.' } },
      story: { ro: 'Patruzeci și șapte de metri pătrați și jumătate, o singură intrare și o viață întreagă care trebuia să încapă. Pe plan erau doar pereți. Acum se vede unde stai seara, unde îți bei cafeaua și unde se face liniște.', en: 'Forty-seven and a half square metres, one entrance and a whole life to fit in. On the plan there were only walls. Now you can see where you sit in the evening, where you have your coffee and where it goes quiet.' },
      facts: { area: { ro: '47,5 m²', en: '47.5 m²' }, place: { ro: 'București', en: 'Bucharest' }, year: { ro: '2026', en: '2026' }, software: { ro: 'Homestyler', en: 'Homestyler' } },
      parts: [
        { title: { ro: 'Living', en: 'Living room' }, text: { ro: 'Aici se termină ziua. Riflajul din lemn separă fără să închidă, iar lumina caldă rămâne aprinsă pentru seri lungi.', en: 'This is where the day ends. Wooden slats divide without closing in, and warm light stays on for long evenings.' }, pictures: [['img/projects/apartment/living-1.webp', 1600, 1120], ['img/projects/apartment/living-2.webp', 1600, 1200], ['img/projects/apartment/living-3.webp', 1600, 1125], ['img/projects/apartment/living-4.webp', 1600, 1125]] },
        { title: { ro: 'Bucătărie', en: 'Kitchen' }, text: { ro: 'Loc pentru o cafea la fereastră și pentru toate lucrurile care nu trebuie să se vadă.', en: 'Room for a coffee by the window, and for everything that does not need to be seen.' }, pictures: [['img/projects/apartment/kitchen-1.webp', 1600, 1125], ['img/projects/apartment/kitchen-2.webp', 1600, 1142]] },
        { title: { ro: 'Dormitor', en: 'Bedroom' }, text: { ro: 'Primul lucru pe care îl vezi dimineața ar trebui să te liniștească. Restul îl face peretele cu linii aurii.', en: 'The first thing you see in the morning should calm you. The wall of golden lines does the rest.' }, pictures: [['img/projects/apartment/bedroom-1.webp', 1600, 827], ['img/projects/apartment/bedroom-2.webp', 1600, 827], ['img/projects/apartment/bedroom-3.webp', 1600, 1125]] },
        { title: { ro: 'Hol', en: 'Hallway' }, text: { ro: 'Lași haina, lași grijile. Un spațiu mic care îți spune că ai ajuns.', en: 'Coat off, worries off. A small space that tells you that you have arrived.' }, pictures: [['img/projects/apartment/hallway-1.webp', 1600, 1125], ['img/projects/apartment/hallway-2.webp', 1600, 1125]] },
        { title: { ro: 'Baie', en: 'Bathroom' }, text: { ro: 'Linii curate și nimic în plus, pentru diminețile grăbite și pentru cele care nu sunt.', en: 'Clean lines and nothing extra, for the rushed mornings and for the slow ones.' }, pictures: [['img/projects/apartment/bathroom-1.webp', 1600, 1125], ['img/projects/apartment/bathroom-2.webp', 1600, 1125]] },
        { title: { ro: 'Balcon', en: 'Balcony' }, text: { ro: 'O pătură, o carte și orașul dincolo de geam. Cel mai mic loc din casă, poate și cel mai iubit.', en: 'A blanket, a book and the city beyond the glass. The smallest spot in the home, and perhaps the most loved.' }, pictures: [['img/projects/apartment/balcony-1.webp', 1200, 1368]] }
      ] },
    { id: 'family-apartment', category: 'client', photo: 'img/projects/family/cover.webp',
      title: { ro: 'Apartament de familie', en: 'Family apartment' },
      summary: { ro: 'Fiecare cameră are personalitatea celui care o locuiește, iar împreună spun aceeași poveste.', en: 'Every room has the character of the person living in it, and together they tell one story.' },
      images: { sketch: 'img/projects/family/plan.svg', full: 'img/projects/family/render.webp', size: [1417, 1673], view: [-30, 0, 1477, 1673], entrance: 'M4 832L50 866L4 900Z' },
      hero: 'img/projects/family/hero.webp',
      wish: { ro: 'O casă în care fiecare să aibă locul lui și toți să aibă unde să se adune.', en: 'A home where everyone has a place of their own, and all have a place to gather.' },
      seo: { title: { ro: 'Amenajare apartament de familie cu 3 camere | Andreea Zaharia', en: 'Three-room family apartment interior | Andreea Zaharia' }, text: { ro: 'Design interior pentru un apartament de familie: living cu șemineu, bucătărie cu dining, dressing și camera copilului, de la planul 2D la randări 3D.', en: 'Interior design for a family apartment: living room with fireplace, kitchen and dining, dressing room and child’s room, from 2D plan to 3D renders.' } },
      story: { ro: 'Pe planul inițial, camera copilului era un birou, iar una dintre băi a devenit dressing. Pereții au rămas aproape la fel. S-a schimbat felul în care locuiește o familie între ei.', en: 'On the original plan the child’s room was an office, and one of the bathrooms became a dressing room. The walls stayed much the same. What changed is how a family lives between them.' },
      facts: { rooms: { ro: '3 camere', en: '3 rooms' }, software: { ro: 'Homestyler', en: 'Homestyler' } },
      parts: [
        { title: { ro: 'Moodboard', en: 'Mood board' }, text: { ro: 'Înainte de camere au fost culorile. Aici am strâns paleta, materialele și piesele din care s-a născut casa.', en: 'Before the rooms came the colours. This is where the palette, the materials and the pieces of the home came together.' }, pictures: [['img/projects/family/moodboard.webp', 1280, 715]] },
        { title: { ro: 'Living', en: 'Living room' }, text: { ro: 'Focul adună pe toată lumea. Canapeaua rotunjită face loc pentru încă unul.', en: 'The fire brings everyone together. The rounded sofa always has room for one more.' }, pictures: [['img/projects/family/living-1.webp', 1600, 827], ['img/projects/family/living-2.webp', 1600, 1125], ['img/projects/family/living-3.webp', 1600, 1125], ['img/projects/family/living-4.webp', 1600, 897]] },
        { title: { ro: 'Bucătărie și dining', en: 'Kitchen and dining' }, text: { ro: 'Unul gătește, altul povestește. Arcada lasă conversația să treacă dintr-o parte în alta.', en: 'One cooks, another tells the story. The arch lets the conversation pass from side to side.' }, pictures: [['img/projects/family/kitchen-1.webp', 1600, 1146], ['img/projects/family/kitchen-2.webp', 1600, 827], ['img/projects/family/kitchen-3.webp', 1600, 827], ['img/projects/family/kitchen-4.webp', 1600, 1125], ['img/projects/family/kitchen-5.webp', 1600, 827], ['img/projects/family/kitchen-6.webp', 1600, 1146]] },
        { title: { ro: 'Dormitor și dressing', en: 'Bedroom and dressing room' }, text: { ro: 'Curajos la culoare, liniștit la lumină. Iar hainele au, în sfârșit, camera lor.', en: 'Bold in colour, quiet in light. And the clothes finally have a room of their own.' }, pictures: [['img/projects/family/bedroom-1.webp', 1600, 827], ['img/projects/family/bedroom-2.webp', 1600, 1145], ['img/projects/family/bedroom-3.webp', 1600, 827]] },
        { title: { ro: 'Camera copilului', en: 'Child’s room' }, text: { ro: 'Un cort, un covor cât un soare și loc de joacă. O cameră care crește odată cu cel mic.', en: 'A tent, a rug like a sun and room to play. A room that grows along with the child.' }, pictures: [['img/projects/family/child-1.webp', 1600, 897], ['img/projects/family/child-2.webp', 1600, 1364], ['img/projects/family/child-3.webp', 1200, 1826], ['img/projects/family/child-4.webp', 1600, 1125]] },
        { title: { ro: 'Baie', en: 'Bathroom' }, text: { ro: 'Suprafețe închise, lumină blândă: câteva minute doar ale tale.', en: 'Dark surfaces, gentle light: a few minutes that are only yours.' }, pictures: [['img/projects/family/bathroom-1.webp', 1200, 1826], ['img/projects/family/bathroom-2.webp', 1200, 1826]] },
        { title: { ro: 'Hol', en: 'Hallway' }, text: { ro: 'Prima impresie nu e pentru musafiri. E pentru voi, de fiecare dată când veniți acasă.', en: 'The first impression is not for guests. It is for you, every time you come home.' }, pictures: [['img/projects/family/hallway-1.webp', 1200, 1368], ['img/projects/family/hallway-2.webp', 1200, 1368], ['img/projects/family/hallway-3.webp', 1600, 1125]] }
      ] },
    { id: 'contemporary-living', category: 'client', photo: 'img/projects/contemporary/cover.webp',
      title: { ro: 'Living și dormitor contemporan', en: 'Contemporary living' },
      summary: { ro: 'Livingul și dormitorul unui apartament, regândite împreună, în lemn cald și tonuri neutre.', en: 'The living room and bedroom of one apartment, redesigned together in warm wood and soft neutrals.' },
      hero: 'img/projects/contemporary/hero.webp',
      wish: { ro: 'Două camere care să te lase, în sfârșit, să te odihnești.', en: 'Two rooms that finally let you rest.' },
      seo: { title: { ro: 'Amenajare living și dormitor contemporan | Andreea Zaharia', en: 'Living room and bedroom interior design | Andreea Zaharia' }, text: { ro: 'Design interior pentru două camere: un living cald, cu depozitare integrată, și un dormitor cu loc de lucru. Vezi randările 3D și spațiul văzut de sus.', en: 'Interior design for two rooms: a warm living room with built-in storage and a bedroom with a place to work. See the 3D renders and the view from above.' } },
      story: { ro: 'Nu e nevoie să schimbi toată casa ca să te simți altfel în ea. Aici am început cu cele două camere în care se petrec serile și diminețile.', en: 'You do not have to change the whole home to feel different in it. Here we began with the two rooms where the evenings and the mornings happen.' },
      facts: { rooms: { ro: 'Living și dormitor', en: 'Living room and bedroom' }, software: { ro: 'Homestyler', en: 'Homestyler' } },
      plans: [['img/projects/contemporary/plan.webp', 1600, 1229]],
      parts: [
        { title: { ro: 'Living', en: 'Living room' }, text: { ro: 'Lampa din colț, pernele care râd, orașul aprins după perdele. Restul lucrurilor au locul lor, ca tu să nu te gândești la ele.', en: 'The lamp in the corner, the cushions that laugh, the city lit behind the curtains. Everything else has its place, so you need not think about it.' }, pictures: [['img/projects/contemporary/cover.webp', 1400, 784], ['img/projects/contemporary/living-1.webp', 1600, 827], ['img/projects/contemporary/living-2.webp', 1600, 827], ['img/projects/contemporary/living-3.webp', 1600, 827]] },
        { title: { ro: 'Dormitor', en: 'Bedroom' }, text: { ro: 'Un birou lângă fereastră pentru zi și un pat care te așteaptă seara. Două vieți într-o singură cameră, fără să se încurce.', en: 'A desk by the window for the day and a bed that waits for the evening. Two lives in one room, without getting in each other’s way.' }, pictures: [['img/projects/contemporary/bedroom-1.webp', 1600, 827], ['img/projects/contemporary/bedroom-2.webp', 1600, 827], ['img/projects/contemporary/bedroom-3.webp', 1600, 827]] }
      ] },
    { id: 'art-of-noticing', category: 'concept', photo: 'img/projects/noticing/cover.webp',
      title: { ro: 'Arta de a observa', en: 'The art of noticing' },
      summary: { ro: 'Un jurnal foto personal despre arhitectură, lumină și obiecte. Capitolul I: observația.', en: 'A personal photo journal of architecture, light and objects. Chapter I: observation.' },
      hero: 'img/projects/noticing/hero.webp',
      wish: { ro: 'Înainte să desenez case, am învățat să mă uit.', en: 'Before I drew homes, I learned to look.' },
      seo: { title: { ro: 'Arta de a observa: jurnal foto de design | Andreea Zaharia', en: 'The art of noticing: a design photo journal | Andreea Zaharia' }, text: { ro: 'Jurnal foto despre arhitectură, lumină, texturi și obiecte cu memorie: locurile și detaliile care îi inspiră Andreei Zaharia proiectele de design interior.', en: 'A photo journal of architecture, light, textures and objects with memory: the places and details behind Andreea Zaharia’s interior design projects.' } },
      facts: { software: { ro: 'Lightroom, Canva, Affinity Photo', en: 'Lightroom, Canva, Affinity Photo' } },
      parts: [
        { title: { ro: 'Geometrie și perspectivă', en: 'Geometry and perspective' }, text: { ro: 'O scară privită de jos nu mai duce nicăieri. Devine un desen.', en: 'Seen from below, a staircase no longer leads anywhere. It becomes a drawing.' }, pictures: [['img/projects/noticing/cover.webp', 1400, 724], ['img/projects/noticing/geometry-1.webp', 1200, 1826], ['img/projects/noticing/geometry-2.webp', 1200, 1826]] },
        { title: { ro: 'Lumina ca design', en: 'Light as design' }, text: { ro: 'Lumina nu doar arată un loc. Îi dă ritm, dispoziție, amintire.', en: 'Light does more than show a place. It gives it rhythm, mood, memory.' }, pictures: [['img/projects/noticing/light-1.webp', 1600, 827], ['img/projects/noticing/light-2.webp', 1200, 1368], ['img/projects/noticing/light-3.webp', 1200, 1826]] },
        { title: { ro: 'Natura în structură', en: 'Nature in structure' }, text: { ro: 'Unde cresc plantele, clădirile par să respire.', en: 'Where plants grow, buildings seem to breathe.' }, pictures: [['img/projects/noticing/nature-1.webp', 1200, 1368], ['img/projects/noticing/nature-2.webp', 1200, 1679], ['img/projects/noticing/nature-3.webp', 1200, 1368]] },
        { title: { ro: 'Amprenta timpului', en: 'The mark of time' }, text: { ro: 'Cărămida, tencuiala căzută, lemnul vechi: imperfecțiunile sunt locurile unde s-a trăit.', en: 'Brick, fallen plaster, old timber: the imperfections are the places where life happened.' }, pictures: [['img/projects/noticing/time-1.webp', 1600, 1124], ['img/projects/noticing/time-2.webp', 1200, 1826], ['img/projects/noticing/time-3.webp', 1200, 1826]] },
        { title: { ro: 'Povești de arhitectură', en: 'Stories in architecture' }, text: { ro: 'Fiecare oraș își spune povestea prin acoperișuri, ziduri și desene.', en: 'Every city tells its story through roofs, walls and drawings.' }, pictures: [['img/projects/noticing/stories-1.webp', 1600, 1124], ['img/projects/noticing/stories-2.webp', 1200, 1368], ['img/projects/noticing/stories-3.webp', 1200, 1710], ['img/projects/noticing/stories-4.webp', 1600, 827], ['img/projects/noticing/stories-5.webp', 1200, 1826]] },
        { title: { ro: 'Obiecte cu memorie', en: 'Objects with memory' }, text: { ro: 'Un ceas, o carte deschisă, o canapea cu mașini. Lucrurile obișnuite țin minte oamenii.', en: 'A clock, an open book, a sofa covered in cars. Ordinary things remember people.' }, pictures: [['img/projects/noticing/objects-1.webp', 1600, 827], ['img/projects/noticing/objects-2.webp', 1600, 827]] }
      ] },
    { id: 'wild-heritage', category: 'moodboard', photo: 'img/projects/heritage/cover.webp',
      title: { ro: 'Rustic modern', en: 'Wild heritage' },
      summary: { ro: 'Lemn, alamă patinată, piatră și tonuri de pământ: atmosfera cabanelor de altădată, adusă în prezent.', en: 'Wood, aged brass, stone and earth tones: the mood of old lodges, brought up to date.' },
      hero: 'img/projects/heritage/hero.webp',
      wish: { ro: 'Cum se simte o casă care îți amintește de munte?', en: 'What does a home that reminds you of the mountains feel like?' },
      seo: { title: { ro: 'Moodboard rustic modern pentru interior | Andreea Zaharia', en: 'Modern rustic interior mood board | Andreea Zaharia' }, text: { ro: 'Moodboard de design interior rustic modern: lemn natural, alamă patinată, piatră și o paletă de tonuri calde, extrasă din fotografii.', en: 'A modern rustic interior design mood board: natural wood, aged brass, stone and a palette of warm tones taken from photographs.' } },
      facts: { software: { ro: 'Lightroom, Canva', en: 'Lightroom, Canva' } },
      parts: [
        { title: { ro: 'Clepsidra', en: 'The hourglass' }, text: { ro: 'Un obiect care a măsurat timpul altora și are loc în al tău.', en: 'An object that measured other people’s time, and has a place in yours.' }, pictures: [['img/projects/heritage/hourglass.webp', 1200, 1826]] },
        { title: { ro: 'Coarnele de cerb', en: 'The antlers' }, text: { ro: 'O siluetă puternică, pe un perete care știe să tacă.', en: 'A strong outline, on a wall that knows how to stay quiet.' }, pictures: [['img/projects/heritage/antlers.webp', 1200, 1826]] },
        { title: { ro: 'Colțul de living', en: 'The living corner' }, text: { ro: 'Un fotoliu, flori de toamnă și un lup care veghează. Aici te așezi și rămâi.', en: 'An armchair, autumn flowers and a watchful wolf. You sit down here, and you stay.' }, pictures: [['img/projects/heritage/corner.webp', 1200, 1826]] },
        { title: { ro: 'Texturi brute', en: 'Raw textures' }, text: { ro: 'Piatră, os, țesătură: materiale pe care vrei să le atingi.', en: 'Stone, bone, fabric: materials you want to touch.' }, pictures: [['img/projects/heritage/textures.webp', 1200, 1368]] },
        { title: { ro: 'Paleta', en: 'The palette' }, text: { ro: 'Nuc închis, bronz patinat, taupe cald, stejar natural, gri piatră și portocaliu ars, extrase direct din fotografii.', en: 'Dark walnut, aged bronze, warm taupe, natural oak, stone grey and burnt orange, taken straight from the photographs.' }, pictures: [['img/projects/heritage/palette.svg', 960, 240]] }
      ] }
  ],
  about: {
    title: { ro: 'Visul tău, transformat în acasă', en: 'Your dream, turned into home' },
    text: [
      { ro: 'Sunt Andreea Zaharia, designer de interior în București. Înainte să desenez, ascult: cum locuiești, ce îți lipsește, cum arată casa la care te gândești când închizi ochii.', en: 'I am Andreea Zaharia, an interior designer in Bucharest. Before I draw, I listen: how you live, what you are missing, what the home you picture with your eyes closed looks like.' },
      { ro: 'Apoi transform ce mi-ai povestit într-un spațiu pe care îl poți vedea și simți. Cei opt ani în inginerie automotive rămân în fundal, în grija pentru fiecare detaliu, ca tu să te gândești doar la cum va fi să locuiești acolo.', en: 'Then I turn what you told me into a space you can see and feel. My eight years in automotive engineering stay in the background, in the care for every detail, so that you only have to think about what living there will be like.' }
    ],
    photo: { ro: 'Portret ilustrat: Andreea Zaharia, cu ochelari rotunzi și părul prins, zâmbind', en: 'Illustrated portrait of Andreea Zaharia, smiling, with round glasses and her hair pinned up' },
    skillsTitle: [{ ro: 'Ce primești', en: 'What you get' }, { ro: 'de la primul gând la ultimul detaliu', en: 'from first thought to last detail' }],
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
    title: { ro: 'Povestește-mi cum visezi să locuiești', en: 'Tell me how you dream of living' },
    text: { ro: 'Scrie-mi câteva rânduri despre spațiul tău și despre ce ți-ai dori de la el. De acolo începem. Mă găsești aici și pentru colaborări sau oportunități de angajare.', en: 'Write me a few lines about your space and what you dream it could be. We start from there. You can also reach me here about collaborations or job opportunities.' },
    form: {
      // Andreea's own Web3Forms access key. While it is empty the form shows, but says that it cannot send yet.
      key: '',
      name: { ro: 'Nume', en: 'Name' },
      email: { ro: 'Email', en: 'Email' },
      phone: { ro: 'Telefon (opțional)', en: 'Phone (optional)' },
      message: { ro: 'Cu ce te pot ajuta?', en: 'How can I help?' },
      send: { ro: 'Trimite mesajul', en: 'Send message' },
      sending: { ro: 'Se trimite…', en: 'Sending…' },
      sent: { ro: 'Mesajul a fost trimis. Îți răspund pe email.', en: 'Message sent. I will reply by email.' },
      failed: { ro: 'Mesajul nu a putut fi trimis, dar textul a rămas aici. Încearcă din nou sau scrie-mi la', en: 'The message could not be sent, but your text is still here. Try again, or write to me at' },
      inactive: { ro: 'Formularul nu este încă activ. Scrie-mi la', en: 'The form is not active yet. Write to me at' },
      needName: { ro: 'Scrie numele tău.', en: 'Enter your name.' },
      needEmail: { ro: 'Scrie o adresă de email validă, de exemplu ana@example.com.', en: 'Enter a valid email address, for example ana@example.com.' },
      needMessage: { ro: 'Scrie mesajul.', en: 'Write your message.' },
      privacy: { ro: 'Folosesc datele doar pentru a-ți răspunde. Mesajul este livrat prin serviciul Web3Forms.', en: 'I use your details only to reply. The message is delivered through the Web3Forms service.' },
      subject: { ro: 'Mesaj nou din portofoliu', en: 'New message from the portfolio' }
    },
    reach: { ro: 'Mă poți contacta la:', en: 'Contact me:' },
    links: [
      { icon: 'email', title: { ro: 'Email', en: 'Email' }, text: 'andreeazaharia313@gmail.com', url: 'mailto:andreeazaharia313@gmail.com' },
      { icon: 'behance', title: { ro: 'Behance', en: 'Behance' }, text: 'behance.net/andreeazaharia9', url: 'https://www.behance.net/andreeazaharia9' },
      { icon: 'linkedin', title: { ro: 'LinkedIn', en: 'LinkedIn' }, text: 'linkedin.com/in/andreeazaharia313', url: 'https://www.linkedin.com/in/andreeazaharia313' }
    ]
  }
};
