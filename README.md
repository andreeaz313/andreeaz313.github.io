# Portofoliu Andreea Zaharia

Site static bilingv: engleză la adresa principală, română la `/ro/`. HTML, CSS și JavaScript simplu.

## Unde se modifică

- `js/content.js`: toate textele, cifrele, proiectele, întrebările frecvente, descrierile pentru Google și datele de contact, în perechi `ro` / `en`
- `js/site.js`: afișarea paginilor, imaginea interactivă, caruselul și formularul
- `css/site.css`: culori, fonturi, așezare și mișcarea formelor
- `img/projects/`: imaginile proiectelor
- `tools/pages/`: scheletul fiecărei pagini

Fișierele `.html` din rădăcină și din `ro/`, plus `sitemap.xml` și `robots.txt`, sunt generate. Nu se modifică de mână.

## La fiecare actualizare

O modificare în `js/content.js` ajunge în pagini numai după regenerare, cu data zilei:

`python3 tools/update.py 20270115`

O singură dată, înainte: `pip install playwright` și `playwright install chromium`.

Paginile sunt scrise complet, ca motoarele de căutare și asistenții AI să citească textele fără să ruleze JavaScript.

## Imaginile proiectelor

Fiecare imagine stă în `img/projects/<nume>/`, în format WebP, cu cel mult 1600 px lățime (2400 px pentru imaginea mare de sus). Dimensiunile ei se scriu în `js/content.js`.

După orice imagine nouă sau schimbată: `python3 tools/pictures.py` (o singură dată, înainte: `pip install pillow`). Se creează variantele mici, `-480`, `-960` și `-1400`, și `js/pictures.js`, cu previzualizările estompate. Apoi se regenerează paginile.

Fotografiile făcute cu telefonul conțin locația GPS. Se salvează fără metadate înainte de a ajunge aici.

## Adăugarea unui proiect

1. imaginile în `img/projects/<nume>/`
2. o intrare nouă în lista `projects` din `js/content.js`
3. o copie a unei pagini `tools/pages/project-….html`, cu numele `project-<id>.html` și cu `data-page` schimbat
4. regenerarea paginilor

## Reguli

Repository-ul public arată și tot istoricul lui. Nu adăugați aici parole, telefoane, adrese sau documente confidențiale, nici temporar.

Formularul de contact este pregătit, dar ascuns. Apare după completarea cheii Web3Forms în `contact.form.key` (`js/content.js`); înainte de activare trebuie verificată nota despre datele personale.
