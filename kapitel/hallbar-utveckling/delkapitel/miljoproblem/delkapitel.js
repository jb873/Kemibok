/* Delkapitlets sida: Miljöproblem (Kapitel 4 Hållbar utveckling och kretslopp, delkapitel 4), med texterna A Växthuseffekten och klimatet, B Ozonskiktet, C Övergödning och avloppsvattnet, D Metaller och radon, E Plast i miljön, F Återvinning och livscykelanalys.
 * En bok per text och nivå i innehall/<text-id>/<nivå>.js, omvandlade av verktyg/bygg-bok.js ur doc/leveranser/hallbar-utveckling/.
 * Bara data; motorn är js/bok/ (Fysikbokens bokskal, se js/bok/KALLA.md) och det kemi-egna js/bok-kemi/. */
Bok.delkapitel({
  id: 'kemi-miljoproblem',          // nyckeln för det eleven sparat (sida, nivå) – byt det aldrig
  amne: 'Kemi',
  smulor: [{ text: 'Kemi', href: '../../../../index.html' },          // startsidan
           { text: 'Hållbar utveckling och kretslopp', href: '../../index.html' }],  // kapitlets startsida
  // Numret skrivs "Avsnitt IV" i bannern och "4. " i brödsmulan: "Avsnitt" är plattformens ord för nivån, som i
  // Fysikboken och Kolatomen (Joachim 2026-12-10). Undertiteln är Joachims. Inget upphov: ingen ©-rad.
  nummer: 4,
  titel: 'Miljöproblem',
  undertitel: 'från växthuseffekten till återvinningen',   // förslag i arbetsordern Kap4-D4-A-F; Joachim godkänner med skärmbilderna
  overrad: 'Kemi · Hållbar utveckling och kretslopp',             // över titeln på bokens första sida

  // Texterna: var och en en egen bok per nivå. id är nyckeln för det eleven sparat – byt det aldrig.
  // Motorn skriver bokstaven (A, B …) framför titeln.
  texter: [
    { id: 'vaxthuseffekten', titel: 'Växthuseffekten och klimatet' },
    { id: 'ozonskiktet', titel: 'Ozonskiktet' },
    { id: 'overgodning', titel: 'Övergödning och avloppsvattnet' },
    { id: 'metaller-och-radon', titel: 'Metaller och radon' },
    { id: 'plast-i-miljon', titel: 'Plast i miljön' },
    { id: 'atervinning', titel: 'Återvinning och livscykelanalys' }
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
