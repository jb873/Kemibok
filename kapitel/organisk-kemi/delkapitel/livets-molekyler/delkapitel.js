/* Delkapitlets sida: Livets molekyler (Kapitel 2 Organisk kemi, delkapitel 6), med texterna A Kolhydrater, B Fetter,
 * C Proteiner, D Enzymer, E DNA och F Vitaminer och mineraler.
 * En bok per text och nivå i innehall/<text-id>/<nivå>.js, omvandlade av verktyg/bygg-bok.js ur doc/leveranser/livets-molekyler/.
 * Bara data; motorn är js/bok/ (Fysikbokens bokskal, se js/bok/KALLA.md) och det kemi-egna js/bok-kemi/.
 * Flyttad till bokskalet 2026-12-21 (arbetsordern Kap2-D6-A-F), som Kolatomen, Kolväten, Fossila bränslen, Alkoholer och
 * Organiska syror och estrar, med en ny indelning i sex texter (Joachim 2026-12-21; D Enzymer och E DNA är nya): de gamla
 * avsnittssidorna, djupdykningen om laktos, kärnpunkterna och ”Titta efter” är borttagna; leveransfilerna till dem ligger i
 * doc/leveranser/livets-molekyler/original/. Laktosfri mjölk står i text D och laktosintolerans i text A. */
Bok.delkapitel({
  id: 'kemi-livets-molekyler',           // nyckeln för det eleven sparat (sida, nivå) – byt det aldrig
  amne: 'Kemi',
  smulor: [{ text: 'Kemi', href: '../../../../index.html' },          // startsidan
           { text: 'Organisk kemi', href: '../../index.html' }],  // kapitlets startsida
  // Numret skrivs "Avsnitt VI" i bannern och "6. " i brödsmulan, som i de tidigare delkapitlen. Den gamla sidan hade ingen
  // undertitel; den här har samma form som Organiska syror och estrars (arbetsordern Kap2-D6-A-F: välj samma form som för
  // Organiska syror och estrar och rapportera). Motorn sätter tankstrecken runt den. Inget upphov: ingen ©-rad.
  nummer: 6,
  titel: 'Livets molekyler',
  undertitel: 'molekylerna i maten och kroppen, från socker till DNA',
  overrad: 'Kemi · Organisk kemi',       // över titeln på bokens första sida

  // Texterna: var och en en egen bok per nivå. id är nyckeln för det eleven sparat – byt det aldrig.
  // Motorn skriver bokstaven (A, B …) framför titeln, så titlarna står utan "A: ".
  texter: [
    { id: 'kolhydrater', titel: 'Kolhydrater' },
    { id: 'fetter', titel: 'Fetter' },
    { id: 'proteiner', titel: 'Proteiner' },
    { id: 'enzymer', titel: 'Enzymer' },
    { id: 'dna', titel: 'DNA' },
    { id: 'vitaminer-och-mineraler', titel: 'Vitaminer och mineraler' }
  ],
  // Nivåerna är plattformens (📗 Enkel · 📘 Standard · 📕 Fördjupning).
  nivaer: [
    { id: 'enkel', namn: 'Enkel', ikon: '📗' }, { id: 'standard', namn: 'Standard', ikon: '📘' },
    { id: 'fordjupning', namn: 'Fördjupning', ikon: '📕' }
  ],
  // Hjälpmedlen som i de tidigare delkapitlen: ingen adress än, så flikarna och länkarna är tonade och "kommer". Öva väntar på
  // ett gemensamt utförande för flipcards och NP-liknande frågor (LEVERANSGUIDE-KEMI-TILLAGG §2).
  // Elevboken (arbetsordern Kap2-D6-A-F): plattformens elevbok med kemins frågor, som i de tidigare delkapitlen
  // (elevbok.html och data/fragor.json i mappen, skrivna av verktyg/bygg-elevbok.js).
  hjalpmedel: {
    forelasning: { href: null }, ova: { href: 'ova/index.html' }, sjalvskattning: { href: null }, begreppslista: { href: null },
    elevbok: { href: 'elevbok.html' }, musikvideo: { href: null }, podd: { href: null }
  }
});
