/* Delkapitlets sida: Granska och argumentera (kapitlet Vetenskapligt arbete, delkapitel 3), med texterna A Källkritik, B Sakliga argument, C Att skriva en argumenterande text.
 * En bok per text och nivå i innehall/<text-id>/<nivå>.js, omvandlade av verktyg/bygg-bok.js ur doc/leveranser/vetenskapligt-arbete/.
 * Bara data; motorn är js/bok/ (Fysikbokens bokskal, se js/bok/KALLA.md) och det kemi-egna js/bok-kemi/. */
Bok.delkapitel({
  id: 'kemi-granska-och-argumentera',          // nyckeln för det eleven sparat (sida, nivå) – byt det aldrig
  amne: 'Kemi',
  smulor: [{ text: 'Kemi', href: '../../../../index.html' },          // startsidan
           { text: 'Vetenskapligt arbete', href: '../../index.html' }],  // kapitlets startsida
  // Numret skrivs "Avsnitt III" i bannern och "3. " i brödsmulan: "Avsnitt" är plattformens ord för nivån, som i
  // Fysikboken och Kolatomen (Joachim 2026-12-10). Inget upphov: ingen ©-rad.
  nummer: 3,
  titel: 'Granska och argumentera',
  undertitel: 'hur man värderar källor och bygger sakliga argument',   // förslag (ordern ger ingen); Joachim godkänner med skärmbilderna
  overrad: 'Kemi · Vetenskapligt arbete',             // över titeln på bokens första sida

  // Texterna: var och en en egen bok per nivå. id är nyckeln för det eleven sparat – byt det aldrig.
  // Motorn skriver bokstaven (A, B …) framför titeln.
  texter: [
    { id: 'kallkritik', titel: 'Källkritik' },
    { id: 'sakliga-argument', titel: 'Sakliga argument' },
    { id: 'argumenterande-text', titel: 'Att skriva en argumenterande text' }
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
