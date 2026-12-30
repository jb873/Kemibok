/* Delkapitlets sida: Organiska syror och estrar (Kapitel 2 Organisk kemi, delkapitel 5), med texterna A Karboxylgruppen,
 * B Organiska syror i vardagen, C Estrar, D Salter, tvål och tensider.
 * En bok per text och nivå i innehall/<text-id>/<nivå>.js, omvandlade av verktyg/bygg-bok.js ur doc/leveranser/syror-och-estrar/.
 * Bara data; motorn är js/bok/ (Fysikbokens bokskal, se js/bok/KALLA.md) och det kemi-egna js/bok-kemi/.
 * Flyttad till bokskalet 2026-12-20 (arbetsordern Kap2-D5-A-D), som Kolatomen, Kolväten, Fossila bränslen och Alkoholer, med en
 * ny indelning i fyra texter (Joachim 2026-12-19; text B hette förut ”Organiska syror omkring oss”, text D är ny): de gamla
 * avsnittssidorna, djupdykningen om aspirin, kärnpunkterna och ”Titta efter” är borttagna; leveransfilerna till dem ligger i
 * doc/leveranser/syror-och-estrar/original/. Det viktigaste om aspirin står i text C Fördjupning. */
Bok.delkapitel({
  id: 'kemi-syror-och-estrar',           // nyckeln för det eleven sparat (sida, nivå) – byt det aldrig
  amne: 'Kemi',
  smulor: [{ text: 'Kemi', href: '../../../../index.html' },          // startsidan
           { text: 'Organisk kemi', href: '../../index.html' }],  // kapitlets startsida
  // Numret skrivs "Avsnitt V" i bannern och "5. " i brödsmulan, som i de tidigare delkapitlen. Den gamla sidan hade ingen
  // undertitel; den här har samma form som Alkoholers (arbetsordern Kap2-D5-A-D: välj samma form som för Alkoholer och
  // rapportera). Motorn sätter tankstrecken runt den. Inget upphov: ingen ©-rad.
  nummer: 5,
  titel: 'Organiska syror och estrar',
  undertitel: 'karboxylgruppen, från ättiksyra till estrar och tvål',
  overrad: 'Kemi · Organisk kemi',       // över titeln på bokens första sida

  // Texterna: var och en en egen bok per nivå. id är nyckeln för det eleven sparat – byt det aldrig.
  // Motorn skriver bokstaven (A, B …) framför titeln, så titlarna står utan "A: ".
  texter: [
    { id: 'karboxylgruppen', titel: 'Karboxylgruppen' },
    { id: 'organiska-syror-i-vardagen', titel: 'Organiska syror i vardagen' },
    { id: 'estrar', titel: 'Estrar' },
    { id: 'salter-tval-och-tensider', titel: 'Salter, tvål och tensider' }
  ],
  // Nivåerna är plattformens (📗 Enkel · 📘 Standard · 📕 Fördjupning).
  nivaer: [
    { id: 'enkel', namn: 'Enkel', ikon: '📗' }, { id: 'standard', namn: 'Standard', ikon: '📘' },
    { id: 'fordjupning', namn: 'Fördjupning', ikon: '📕' }
  ],
  // Hjälpmedlen som i de tidigare delkapitlen: ingen adress än, så flikarna och länkarna är tonade och "kommer". Öva väntar på
  // ett gemensamt utförande för flipcards och NP-liknande frågor (LEVERANSGUIDE-KEMI-TILLAGG §2).
  // Elevboken (arbetsordern Kap2-D5-A-D): plattformens elevbok med kemins frågor, som i de tidigare delkapitlen
  // (elevbok.html och data/fragor.json i mappen, skrivna av verktyg/bygg-elevbok.js).
  hjalpmedel: {
    forelasning: { href: null }, ova: { href: 'ova/index.html' }, sjalvskattning: { href: null }, begreppslista: { href: null },
    elevbok: { href: 'elevbok.html' }, musikvideo: { href: null }, podd: { href: null }
  }
});
