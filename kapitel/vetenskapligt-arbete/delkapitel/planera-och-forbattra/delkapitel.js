/* Delkapitlets sida: Planera och förbättra en undersökning (kapitlet Vetenskapligt arbete, delkapitel 2), med texterna A Från fråga till hypotes, B En planering som går att lita på, C Från resultat till slutsats, D Felkällor och förbättringar.
 * En bok per text och nivå i innehall/<text-id>/<nivå>.js, omvandlade av verktyg/bygg-bok.js ur doc/leveranser/vetenskapligt-arbete/.
 * Bara data; motorn är js/bok/ (Fysikbokens bokskal, se js/bok/KALLA.md) och det kemi-egna js/bok-kemi/. */
Bok.delkapitel({
  id: 'kemi-planera-och-forbattra',          // nyckeln för det eleven sparat (sida, nivå) – byt det aldrig
  amne: 'Kemi',
  smulor: [{ text: 'Kemi', href: '../../../../index.html' },          // startsidan
           { text: 'Vetenskapligt arbete', href: '../../index.html' }],  // kapitlets startsida
  // Numret skrivs "Avsnitt II" i bannern och "2. " i brödsmulan: "Avsnitt" är plattformens ord för nivån, som i
  // Fysikboken och Kolatomen (Joachim 2026-12-10). Inget upphov: ingen ©-rad.
  nummer: 2,
  titel: 'Planera och förbättra en undersökning',
  undertitel: 'från fråga och hypotes till resultat, slutsats och felkällor',   // förslag (ordern ger ingen); Joachim godkänner med skärmbilderna
  overrad: 'Kemi · Vetenskapligt arbete',             // över titeln på bokens första sida

  // Texterna: var och en en egen bok per nivå. id är nyckeln för det eleven sparat – byt det aldrig.
  // Motorn skriver bokstaven (A, B …) framför titeln.
  texter: [
    { id: 'fraga-och-hypotes', titel: 'Från fråga till hypotes' },
    { id: 'planering', titel: 'En planering som går att lita på' },
    { id: 'resultat-och-slutsats', titel: 'Från resultat till slutsats' },
    { id: 'felkallor', titel: 'Felkällor och förbättringar' }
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
