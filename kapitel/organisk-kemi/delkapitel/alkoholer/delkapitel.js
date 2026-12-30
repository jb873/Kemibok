/* Delkapitlets sida: Alkoholer (Kapitel 2 Organisk kemi, delkapitel 4), med texterna A Alkoholer har en hydroxylgrupp,
 * B Metanol och etanol, C Alkoholer med flera hydroxylgrupper.
 * En bok per text och nivå i innehall/<text-id>/<nivå>.js, omvandlade av verktyg/bygg-bok.js ur doc/leveranser/alkoholer/.
 * Bara data; motorn är js/bok/ (Fysikbokens bokskal, se js/bok/KALLA.md) och det kemi-egna js/bok-kemi/.
 * Flyttad till bokskalet 2026-12-19 (arbetsordern Kap2-D4-A-C), som Kolatomen, Kolväten och Fossila bränslen, med samma
 * indelning i tre texter som förut (Joachim 2026-12-18): de gamla avsnittssidorna, djupdykningen Nobel, kärnpunkterna och
 * ”Titta efter” är borttagna; leveransfilerna till dem ligger i doc/leveranser/alkoholer/original/. */
Bok.delkapitel({
  id: 'kemi-alkoholer',                  // nyckeln för det eleven sparat (sida, nivå) – byt det aldrig
  amne: 'Kemi',
  smulor: [{ text: 'Kemi', href: '../../../../index.html' },          // startsidan
           { text: 'Organisk kemi', href: '../../index.html' }],  // kapitlets startsida
  // Numret skrivs "Avsnitt IV" i bannern och "4. " i brödsmulan, som i de tidigare delkapitlen. Den gamla sidan hade ingen
  // undertitel; den här har samma form som Kolvätens (arbetsordern Kap2-D4-A-C: välj samma form och rapportera). Motorn sätter
  // tankstrecken runt den. Inget upphov: ingen ©-rad.
  nummer: 4,
  titel: 'Alkoholer',
  undertitel: 'hydroxylgruppen, från etanol till glykol och glycerol',
  overrad: 'Kemi · Organisk kemi',       // över titeln på bokens första sida

  // Texterna: var och en en egen bok per nivå. id är nyckeln för det eleven sparat – byt det aldrig.
  // Motorn skriver bokstaven (A, B …) framför titeln, så titlarna står utan "A: ".
  texter: [
    { id: 'alkoholer-har-en-hydroxylgrupp', titel: 'Alkoholer har en hydroxylgrupp' },
    { id: 'metanol-och-etanol', titel: 'Metanol och etanol' },
    { id: 'alkoholer-med-flera-hydroxylgrupper', titel: 'Alkoholer med flera hydroxylgrupper' }
  ],
  // Nivåerna är plattformens (📗 Enkel · 📘 Standard · 📕 Fördjupning).
  nivaer: [
    { id: 'enkel', namn: 'Enkel', ikon: '📗' }, { id: 'standard', namn: 'Standard', ikon: '📘' },
    { id: 'fordjupning', namn: 'Fördjupning', ikon: '📕' }
  ],
  // Hjälpmedlen som i de tidigare delkapitlen: ingen adress än, så flikarna och länkarna är tonade och "kommer".
  // Alkoholers äldre flipcards och kortsvar (kapitel/organisk-kemi/data/) är inte kopplade hit; Joachim beslutar om dem.
  // Elevboken (arbetsordern Kap2-D4-A-C): plattformens elevbok med kemins frågor, som i de tidigare delkapitlen
  // (elevbok.html och data/fragor.json i mappen, skrivna av verktyg/bygg-elevbok.js).
  hjalpmedel: {
    forelasning: { href: null }, ova: { href: 'ova/index.html' }, sjalvskattning: { href: null }, begreppslista: { href: null },
    elevbok: { href: 'elevbok.html' }, musikvideo: { href: null }, podd: { href: null }
  }
});
