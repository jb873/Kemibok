/* Delkapitlets sida: De sex principerna (Kapitel 4 Hållbar utveckling och kretslopp, delkapitel 2), med texterna A Resurser och spridning, B Halt och tid, C Jämvikt och egenskaper.
 * En bok per text och nivå i innehall/<text-id>/<nivå>.js, omvandlade av verktyg/bygg-bok.js ur doc/leveranser/hallbar-utveckling/.
 * Bara data; motorn är js/bok/ (Fysikbokens bokskal, se js/bok/KALLA.md) och det kemi-egna js/bok-kemi/. */
Bok.delkapitel({
  id: 'kemi-sex-principer',          // nyckeln för det eleven sparat (sida, nivå) – byt det aldrig
  amne: 'Kemi',
  smulor: [{ text: 'Kemi', href: '../../../../index.html' },          // startsidan
           { text: 'Hållbar utveckling och kretslopp', href: '../../index.html' }],  // kapitlets startsida
  // Numret skrivs "Avsnitt II" i bannern och "2. " i brödsmulan: "Avsnitt" är plattformens ord för nivån, som i
  // Fysikboken och Kolatomen (Joachim 2026-12-10). Undertiteln är Joachims. Inget upphov: ingen ©-rad.
  nummer: 2,
  titel: 'De sex principerna',
  undertitel: 'sex verktyg för att förstå miljöproblem',
  overrad: 'Kemi · Hållbar utveckling och kretslopp',             // över titeln på bokens första sida

  // Texterna: var och en en egen bok per nivå. id är nyckeln för det eleven sparat – byt det aldrig.
  // Motorn skriver bokstaven (A, B …) framför titeln.
  texter: [
    { id: 'resurser-och-spridning', titel: 'Resurser och spridning' },
    { id: 'halt-och-tid', titel: 'Halt och tid' },
    { id: 'jamvikt-och-egenskaper', titel: 'Jämvikt och egenskaper' }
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
