/* Delkapitlets sida: Periodiska systemet (Kapitel 1 Materia, delkapitel 4), med texterna A Periodiska systemets uppbyggnad, B Ädelgaserna, C Alkalimetallerna, D Halogenerna.
 * En bok per text och nivå i innehall/<text-id>/<nivå>.js, omvandlade av verktyg/bygg-bok.js ur doc/leveranser/periodiska-systemet/.
 * Bara data; motorn är js/bok/ (Fysikbokens bokskal, se js/bok/KALLA.md) och det kemi-egna js/bok-kemi/. */
Bok.delkapitel({
  id: 'kemi-periodiska-systemet',          // nyckeln för det eleven sparat (sida, nivå) – byt det aldrig
  amne: 'Kemi',
  smulor: [{ text: 'Kemi', href: '../../../../index.html' },          // startsidan
           { text: 'Materia', href: '../../index.html' }],  // kapitlets startsida
  // Numret skrivs "Avsnitt IV" i bannern och "4. " i brödsmulan: "Avsnitt" är plattformens ord för nivån, som i
  // Fysikboken och Kolatomen (Joachim 2026-12-10). Undertiteln är Joachims (arbetsordern Kap1-D4-A-D, 2026-12-14);
  // motorn sätter tankstrecken runt den. Inget upphov: ingen ©-rad.
  nummer: 4,
  titel: 'Periodiska systemet',
  undertitel: 'hur atomernas byggnad bestämmer var de står och hur de reagerar',
  overrad: 'Kemi · Materia',             // över titeln på bokens första sida

  // Texterna: var och en en egen bok per nivå. id är nyckeln för det eleven sparat – byt det aldrig.
  // Motorn skriver bokstaven (A, B …) framför titeln, så titlarna står utan "A: " (ordern skriver bokstaven med).
  texter: [
    { id: 'periodiska-systemet', titel: 'Periodiska systemets uppbyggnad' },
    { id: 'adelgaserna', titel: 'Ädelgaserna' },
    { id: 'alkalimetallerna', titel: 'Alkalimetallerna' },
    { id: 'halogenerna', titel: 'Halogenerna' }
  ],
  // Nivåerna är plattformens (📗 Enkel · 📘 Standard · 📕 Fördjupning).
  nivaer: [
    { id: 'enkel', namn: 'Enkel', ikon: '📗' }, { id: 'standard', namn: 'Standard', ikon: '📘' },
    { id: 'fordjupning', namn: 'Fördjupning', ikon: '📕' }
  ],
  // Hjälpmedlen: ingen adress än, så flikarna och länkarna är tonade och "kommer". Öva, Självskattning och Elevboken
  // får adress när sidorna och datan finns (Joachim 2026-12-09).
  hjalpmedel: {
    forelasning: { href: null }, ova: { href: null }, sjalvskattning: { href: null }, begreppslista: { href: null },
    elevbok: { href: null }, musikvideo: { href: null }, podd: { href: null }
  }
});
