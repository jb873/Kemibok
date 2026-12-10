/* Delkapitlets sida: Hållbar utveckling (Kapitel 4 Hållbar utveckling och kretslopp, delkapitel 1), med texterna A Hållbar utveckling, B Globala målen, C Försiktighetsprincipen.
 * En bok per text och nivå i innehall/<text-id>/<nivå>.js, omvandlade av verktyg/bygg-bok.js ur doc/leveranser/hallbar-utveckling/.
 * Bara data; motorn är js/bok/ (Fysikbokens bokskal, se js/bok/KALLA.md) och det kemi-egna js/bok-kemi/. */
Bok.delkapitel({
  id: 'kemi-hallbar-utveckling',          // nyckeln för det eleven sparat (sida, nivå) – byt det aldrig
  amne: 'Kemi',
  smulor: [{ text: 'Kemi', href: '../../../../index.html' },          // startsidan
           { text: 'Hållbar utveckling och kretslopp', href: '../../index.html' }],  // kapitlets startsida
  // Numret skrivs "Avsnitt I" i bannern och "1. " i brödsmulan: "Avsnitt" är plattformens ord för nivån, som i
  // Fysikboken och Kolatomen (Joachim 2026-12-10). Undertiteln är Joachims. Inget upphov: ingen ©-rad.
  nummer: 1,
  titel: 'Hållbar utveckling',
  undertitel: 'att möta dagens behov utan att ta från framtiden',
  overrad: 'Kemi · Hållbar utveckling och kretslopp',             // över titeln på bokens första sida

  // Texterna: var och en en egen bok per nivå. id är nyckeln för det eleven sparat – byt det aldrig.
  // Motorn skriver bokstaven (A, B …) framför titeln.
  texter: [
    { id: 'hallbar-utveckling', titel: 'Hållbar utveckling' },
    { id: 'globala-malen', titel: 'Globala målen' },
    { id: 'forsiktighetsprincipen', titel: 'Försiktighetsprincipen' }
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
