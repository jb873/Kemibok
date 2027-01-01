/* Delkapitlets sida: Ämnens egenskaper (Kapitel 1 Materia, delkapitel 6), med texterna A Undersöka ett ämne, B Aggregationsformer, C Smältpunkt, kokpunkt och densitet, D Magnetism och analys.
 * En bok per text och nivå i innehall/<text-id>/<nivå>.js, omvandlade av verktyg/bygg-bok.js ur doc/leveranser/amnens-egenskaper/.
 * Bara data; motorn är js/bok/ (Fysikbokens bokskal, se js/bok/KALLA.md) och det kemi-egna js/bok-kemi/. */
Bok.delkapitel({
  id: 'kemi-amnens-egenskaper',          // nyckeln för det eleven sparat (sida, nivå) – byt det aldrig
  amne: 'Kemi',
  smulor: [{ text: 'Kemi', href: '../../../../index.html' },          // startsidan
           { text: 'Materia', href: '../../index.html' }],  // kapitlets startsida
  // Numret skrivs "Avsnitt VI" i bannern och "6. " i brödsmulan: "Avsnitt" är plattformens ord för nivån, som i
  // Fysikboken och Kolatomen (Joachim 2026-12-10). Undertiteln är Joachims (arbetsordern Kap1-D6-A-D, 2026-12-16);
  // motorn sätter tankstrecken runt den. Inget upphov: ingen ©-rad.
  nummer: 6,
  titel: 'Ämnens egenskaper',
  undertitel: 'hur man känner igen ett ämne på det man kan se och mäta',
  overrad: 'Kemi · Materia',             // över titeln på bokens första sida

  // Texterna: var och en en egen bok per nivå. id är nyckeln för det eleven sparat – byt det aldrig.
  // Motorn skriver bokstaven (A, B …) framför titeln, så titlarna står utan "A: " (ordern skriver bokstaven med).
  texter: [
    { id: 'undersoka', titel: 'Undersöka ett ämne' },
    { id: 'aggregationsformer', titel: 'Aggregationsformer' },
    { id: 'smaltpunkt-densitet', titel: 'Smältpunkt, kokpunkt och densitet' },
    { id: 'magnetism-analys', titel: 'Magnetism och analys' }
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
