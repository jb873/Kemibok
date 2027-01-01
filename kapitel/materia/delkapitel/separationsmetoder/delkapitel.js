/* Delkapitlets sida: Separationsmetoder (Kapitel 1 Materia, delkapitel 8), med texterna A Mekaniska metoder, B Indunstning och destillation, C Kromatografi och extraktion, D Vattenverk och reningsverk.
 * En bok per text och nivå i innehall/<text-id>/<nivå>.js, omvandlade av verktyg/bygg-bok.js ur doc/leveranser/separationsmetoder/.
 * Bara data; motorn är js/bok/ (Fysikbokens bokskal, se js/bok/KALLA.md) och det kemi-egna js/bok-kemi/. */
Bok.delkapitel({
  id: 'kemi-separationsmetoder',          // nyckeln för det eleven sparat (sida, nivå) – byt det aldrig
  amne: 'Kemi',
  smulor: [{ text: 'Kemi', href: '../../../../index.html' },          // startsidan
           { text: 'Materia', href: '../../index.html' }],  // kapitlets startsida
  // Numret skrivs "Avsnitt VIII" i bannern och "8. " i brödsmulan: "Avsnitt" är plattformens ord för nivån, som i
  // Fysikboken och Kolatomen (Joachim 2026-12-10). Undertiteln är Joachims (arbetsordern Kap1-D8-A-D, 2026-12-16);
  // motorn sätter tankstrecken runt den. Inget upphov: ingen ©-rad.
  nummer: 8,
  titel: 'Separationsmetoder',
  undertitel: 'hur ämnen skiljs åt med hjälp av sina egenskaper',
  overrad: 'Kemi · Materia',             // över titeln på bokens första sida

  // Texterna: var och en en egen bok per nivå. id är nyckeln för det eleven sparat – byt det aldrig.
  // Motorn skriver bokstaven (A, B …) framför titeln, så titlarna står utan "A: " (ordern skriver bokstaven med).
  texter: [
    { id: 'mekaniska-metoder', titel: 'Mekaniska metoder' },
    { id: 'indunstning-destillation', titel: 'Indunstning och destillation' },
    { id: 'kromatografi-extraktion', titel: 'Kromatografi och extraktion' },
    { id: 'vattenverk-reningsverk', titel: 'Vattenverk och reningsverk' }
  ],
  // Nivåerna är plattformens (📗 Enkel · 📘 Standard · 📕 Fördjupning).
  nivaer: [
    { id: 'enkel', namn: 'Enkel', ikon: '📗' }, { id: 'standard', namn: 'Standard', ikon: '📘' },
    { id: 'fordjupning', namn: 'Fördjupning', ikon: '📕' }
  ],
  // Hjälpmedlen: ingen adress än, så flikarna och länkarna är tonade och "kommer". Öva, Självskattning och Elevboken
  // får adress när sidorna och datan finns (Joachim 2026-12-09).
  // Elevboken (Joachim 2026-12-17): plattformens elevbok med kemins frågor, som i Fysikboken (elevbok.html och
  // data/fragor.json i mappen, skrivna av verktyg/bygg-elevbok.js).
  hjalpmedel: {
    forelasning: { href: null }, ova: { href: 'ova/index.html' }, sjalvskattning: { href: null }, begreppslista: { href: null },
    elevbok: { href: 'elevbok.html' }, musikvideo: { href: null }, podd: { href: null }
  }
});
