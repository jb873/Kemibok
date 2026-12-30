/* Delkapitlets sida: Kolväten (Kapitel 2 Organisk kemi, delkapitel 2), med texterna A Kolväten och alkaner, B De första
 * kolvätena, C Isomerer och omättade kolväten, D Polymerer.
 * En bok per text och nivå i innehall/<text-id>/<nivå>.js, omvandlade av verktyg/bygg-bok.js ur doc/leveranser/kolvaten/.
 * Bara data; motorn är js/bok/ (Fysikbokens bokskal, se js/bok/KALLA.md) och det kemi-egna js/bok-kemi/.
 * Flyttad till bokskalet 2026-12-18 (arbetsordern Kap2-D2-A-D), som Kolatomen: de gamla avsnittssidorna, djupdykningen
 * Namnsystemet, kärnpunkterna och ”Titta efter” är borttagna; leveransfilerna till dem ligger i doc/leveranser/kolvaten/original/. */
Bok.delkapitel({
  id: 'kemi-kolvaten',                   // nyckeln för det eleven sparat (sida, nivå) – byt det aldrig
  amne: 'Kemi',
  smulor: [{ text: 'Kemi', href: '../../../../index.html' },          // startsidan
           { text: 'Organisk kemi', href: '../../index.html' }],  // kapitlets startsida
  // Numret skrivs "Avsnitt II" i bannern och "2. " i brödsmulan, som i Kolatomen. Undertiteln är Joachims (arbetsordern
  // Kap2-D2-A-D, 2026-12-18); motorn sätter tankstrecken runt den. Inget upphov: ingen ©-rad.
  nummer: 2,
  titel: 'Kolväten',
  undertitel: 'kedjor av kol och väte, från gas till plast',
  overrad: 'Kemi · Organisk kemi',       // över titeln på bokens första sida

  // Texterna: var och en en egen bok per nivå. id är nyckeln för det eleven sparat – byt det aldrig.
  // Motorn skriver bokstaven (A, B …) framför titeln, så titlarna står utan "A: ".
  texter: [
    { id: 'kolvaten-och-alkaner', titel: 'Kolväten och alkaner' },
    { id: 'de-forsta-kolvatena', titel: 'De första kolvätena' },
    { id: 'isomerer-och-omattade', titel: 'Isomerer och omättade kolväten' },
    { id: 'polymerer', titel: 'Polymerer' }
  ],
  // Nivåerna är plattformens (📗 Enkel · 📘 Standard · 📕 Fördjupning).
  nivaer: [
    { id: 'enkel', namn: 'Enkel', ikon: '📗' }, { id: 'standard', namn: 'Standard', ikon: '📘' },
    { id: 'fordjupning', namn: 'Fördjupning', ikon: '📕' }
  ],
  // Hjälpmedlen som i Kolatomen: ingen adress än, så flikarna och länkarna är tonade och "kommer" (Joachim 2026-12-09).
  // Kolvätens äldre flipcards och kortsvar (kapitel/organisk-kemi/data/) är inte kopplade hit; Joachim beslutar om dem.
  // Elevboken (arbetsordern Kap2-D2-A-D, 2026-12-18): plattformens elevbok med kemins frågor, som i Materia och Fysikboken
  // (elevbok.html och data/fragor.json i mappen, skrivna av verktyg/bygg-elevbok.js).
  hjalpmedel: {
    forelasning: { href: null }, ova: { href: 'ova/index.html' }, sjalvskattning: { href: null }, begreppslista: { href: null },
    elevbok: { href: 'elevbok.html' }, musikvideo: { href: null }, podd: { href: null }
  }
});
