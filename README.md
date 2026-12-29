# Portofoliu Andreea Zaharia

Site static bilingv (engleză implicit, română). HTML, CSS și JavaScript simplu, fără instalare și fără build.

## Unde se modifică

- `js/content.js`: toate textele, cifrele, proiectele și datele de contact, în perechi `ro` / `en`
- `js/site.js`: afișarea paginilor, imaginea interactivă, caruselul și formularul
- `css/site.css`: culori, fonturi și așezare
- `img/`: logo, portret, planuri și randări
- fiecare pagină are fișierul ei `.html`; un proiect nou are nevoie și de `project-<id>.html`

## Vizualizare locală

`python3 -m http.server`, apoi http://localhost:8000

## Adăugarea unui proiect

1. imaginile în `img/`
2. o intrare nouă la începutul listei `projects` din `js/content.js`
3. o copie a fișierului `project-apartment.html`, cu numele `project-<id>.html` și cu `data-page` și `<title>` schimbate

Un proiect cu `example: true` nu apare pe site. Secțiunile și datele fără conținut nu apar nici ele.

## De adăugat după prima publicare

- [ ] celelalte proiecte, cu acordul clienților
- [ ] CV-urile actualizate, fără număr de telefon
- [ ] cheia Web3Forms a Andreei în `contact.form.key` (`js/content.js`); până atunci formularul este ascuns
- [ ] nota despre datele personale verificată, înainte de activarea formularului
- [ ] `noindex` scos din fișierele `.html`, ca site-ul să apară în Google

Repository-ul public arată și tot istoricul lui. Nu adăugați aici parole, telefoane, adrese sau documente confidențiale, nici temporar.
