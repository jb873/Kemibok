/* Delkapitlets sida: Fossila bränslen (Kapitel 2 Organisk kemi, delkapitel 3), med texterna A Fossila bränslen bildas,
 * B Olja, C Kol och naturgas, D Förbränningen, E Biobränslen.
 * En bok per text och nivå i innehall/<text-id>/<nivå>.js, omvandlade av verktyg/bygg-bok.js ur doc/leveranser/fossila-branslen/.
 * Bara data; motorn är js/bok/ (Fysikbokens bokskal, se js/bok/KALLA.md) och det kemi-egna js/bok-kemi/.
 * Flyttad till bokskalet 2026-12-18 (arbetsordern Kap2-D3-A-E), som Kolatomen och Kolväten, med en ny indelning i fem
 * texter (Joachim 2026-12-18): de gamla avsnittssidorna, djupdykningarna Gasledningar och Grönt stål, kärnpunkterna och
 * ”Titta efter” är borttagna; leveransfilerna till dem ligger i doc/leveranser/fossila-branslen/original/. */
Bok.delkapitel({
  id: 'kemi-fossila-branslen',           // nyckeln för det eleven sparat (sida, nivå) – byt det aldrig
  amne: 'Kemi',
  smulor: [{ text: 'Kemi', href: '../../../../index.html' },          // startsidan
           { text: 'Organisk kemi', href: '../../index.html' }],  // kapitlets startsida
  // Numret skrivs "Avsnitt III" i bannern och "3. " i brödsmulan, som i Kolatomen och Kolväten. Undertiteln är Joachims
  // (arbetsordern Kap2-D3-A-E, 2026-12-18); motorn sätter tankstrecken runt den. Inget upphov: ingen ©-rad.
  nummer: 3,
  titel: 'Fossila bränslen',
  undertitel: 'kol, olja och naturgas, och vad som händer när de brinner',
  overrad: 'Kemi · Organisk kemi',       // över titeln på bokens första sida

  // Texterna: var och en en egen bok per nivå. id är nyckeln för det eleven sparat – byt det aldrig.
  // Motorn skriver bokstaven (A, B …) framför titeln, så titlarna står utan "A: ".
  texter: [
    { id: 'fossila-branslen-bildas', titel: 'Fossila bränslen bildas' },
    { id: 'olja', titel: 'Olja' },
    { id: 'kol-och-naturgas', titel: 'Kol och naturgas' },
    { id: 'forbranningen', titel: 'Förbränningen' },
    { id: 'biobranslen', titel: 'Biobränslen' }
  ],
  // Nivåerna är plattformens (📗 Enkel · 📘 Standard · 📕 Fördjupning).
  nivaer: [
    { id: 'enkel', namn: 'Enkel', ikon: '📗' }, { id: 'standard', namn: 'Standard', ikon: '📘' },
    { id: 'fordjupning', namn: 'Fördjupning', ikon: '📕' }
  ],
  // Hjälpmedlen som i Kolatomen och Kolväten: ingen adress än, så flikarna och länkarna är tonade och "kommer".
  // Fossila bränslens äldre flipcards och kortsvar (kapitel/organisk-kemi/data/) är inte kopplade hit; Joachim beslutar om dem.
  // Elevboken (arbetsordern Kap2-D3-A-E, 2026-12-18): plattformens elevbok med kemins frågor, som i Kolatomen och Kolväten
  // (elevbok.html och data/fragor.json i mappen, skrivna av verktyg/bygg-elevbok.js).
  hjalpmedel: {
    forelasning: { href: null }, ova: { href: 'ova/index.html' }, sjalvskattning: { href: null }, begreppslista: { href: null },
    elevbok: { href: 'elevbok.html' }, musikvideo: { href: null }, podd: { href: null }
  }
});
