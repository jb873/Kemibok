/* Delkapitlets sida: Kretslopp (Kapitel 4 Hållbar utveckling och kretslopp, delkapitel 3), med texterna A Vattnets kretslopp, B Kolets kretslopp, C Kvävets kretslopp, D Fosforns kretslopp.
 * En bok per text och nivå i innehall/<text-id>/<nivå>.js, omvandlade av verktyg/bygg-bok.js ur doc/leveranser/hallbar-utveckling/.
 * Bara data; motorn är js/bok/ (Fysikbokens bokskal, se js/bok/KALLA.md) och det kemi-egna js/bok-kemi/. */
Bok.delkapitel({
  id: 'kemi-kretslopp',          // nyckeln för det eleven sparat (sida, nivå) – byt det aldrig
  amne: 'Kemi',
  smulor: [{ text: 'Kemi', href: '../../../../index.html' },          // startsidan
           { text: 'Hållbar utveckling och kretslopp', href: '../../index.html' }],  // kapitlets startsida
  // Inget nummer: motorn skriver det som "Avsnitt I" i bannern, och kemin har delkapitel, inte avsnitt.
  // Ingen undertitel och inget upphov: kemins delkapitelsidor har varken rad under titeln eller ©-rad.
  titel: 'Kretslopp',
  overrad: 'Kemi · Hållbar utveckling och kretslopp',             // över titeln på bokens första sida

  // Texterna: var och en en egen bok per nivå. id är nyckeln för det eleven sparat – byt det aldrig.
  // Motorn skriver bokstaven (A, B …) framför titeln.
  texter: [
    { id: 'vattnets-kretslopp', titel: 'Vattnets kretslopp' },
    { id: 'kolets-kretslopp', titel: 'Kolets kretslopp' },
    { id: 'kvavets-kretslopp', titel: 'Kvävets kretslopp' },
    { id: 'fosforns-kretslopp', titel: 'Fosforns kretslopp' }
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
