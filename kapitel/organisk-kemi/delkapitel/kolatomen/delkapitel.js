/* Delkapitlets sida: Kolatomen (Kapitel 2 Organisk kemi, delkapitel 1), med texterna A Kolföreningar, B Kolets former, C Fotosyntes och cellandning.
 * En bok per text och nivå i innehall/<text-id>/<nivå>.js, omvandlade av verktyg/bygg-bok.js ur doc/leveranser/kolatomen/.
 * Bara data; motorn är js/bok/ (Fysikbokens bokskal, se js/bok/KALLA.md) och det kemi-egna js/bok-kemi/.
 * Flyttad till bokskalet 2026-12-16 (arbetsordern Kap2-D1-A-C): de gamla avsnittssidorna, djupdykningen, kärnpunkterna och
 * ”Titta efter” är borttagna; leveransfilerna till dem ligger i doc/leveranser/kolatomen/original/. */
Bok.delkapitel({
  id: 'kemi-kolatomen',                  // nyckeln för det eleven sparat (sida, nivå) – byt det aldrig
  amne: 'Kemi',
  smulor: [{ text: 'Kemi', href: '../../../../index.html' },          // startsidan
           { text: 'Organisk kemi', href: '../../index.html' }],  // kapitlets startsida
  // Numret skrivs "Avsnitt I" i bannern och "1. " i brödsmulan: "Avsnitt" är plattformens ord för nivån, som i
  // Fysikboken och Materia (Joachim 2026-12-10). Undertiteln är Joachims (arbetsordern Kap2-D1-A-C, 2026-12-16);
  // motorn sätter tankstrecken runt den. Inget upphov: ingen ©-rad.
  nummer: 1,
  titel: 'Kolatomen',
  undertitel: 'varför kol kan bygga så många ämnen',
  overrad: 'Kemi · Organisk kemi',       // över titeln på bokens första sida

  // Texterna: var och en en egen bok per nivå. id är nyckeln för det eleven sparat – byt det aldrig.
  // Motorn skriver bokstaven (A, B …) framför titeln, så titlarna står utan "A: ".
  texter: [
    { id: 'kolforeningar', titel: 'Kolföreningar' },
    { id: 'kolets-former', titel: 'Kolets former' },
    { id: 'fotosyntes-cellandning', titel: 'Fotosyntes och cellandning' }
  ],
  // Nivåerna är plattformens (📗 Enkel · 📘 Standard · 📕 Fördjupning).
  nivaer: [
    { id: 'enkel', namn: 'Enkel', ikon: '📗' }, { id: 'standard', namn: 'Standard', ikon: '📘' },
    { id: 'fordjupning', namn: 'Fördjupning', ikon: '📕' }
  ],
  // Hjälpmedlen som i Materia: ingen adress än, så flikarna och länkarna är tonade och "kommer" (Joachim 2026-12-09).
  // Kolatomens äldre flipcards och kortsvar (kapitel/organisk-kemi/data/) är inte kopplade hit; Joachim beslutar om dem.
  // Elevboken (arbetsordern Kap2-D2-A-D, 2026-12-18): plattformens elevbok med kemins frågor, som i Materia och Fysikboken
  // (elevbok.html och data/fragor.json i mappen, skrivna av verktyg/bygg-elevbok.js).
  hjalpmedel: {
    forelasning: { href: null }, ova: { href: 'ova/index.html' }, sjalvskattning: { href: null }, begreppslista: { href: null },
    elevbok: { href: 'elevbok.html' }, musikvideo: { href: null }, podd: { href: null }
  }
});
