/* Delkapitlets sida: Grundämnen, molekyler och kemiska föreningar (Kapitel 1 Materia, delkapitel 3), med texterna A Grundämnen och föreningar, B Metaller och icke-metaller, C Modeller och formler, D Balansering.
 * En bok per text och nivå i innehall/<text-id>/<nivå>.js, omvandlade av verktyg/bygg-bok.js ur doc/leveranser/grundamnen-molekyler/.
 * Bara data; motorn är js/bok/ (Fysikbokens bokskal, se js/bok/KALLA.md) och det kemi-egna js/bok-kemi/. */
Bok.delkapitel({
  id: 'kemi-grundamnen-molekyler',          // nyckeln för det eleven sparat (sida, nivå) – byt det aldrig
  amne: 'Kemi',
  smulor: [{ text: 'Kemi', href: '../../../../index.html' },          // startsidan
           { text: 'Materia', href: '../../index.html' }],  // kapitlets startsida
  // Numret skrivs "Avsnitt III" i bannern och "3. " i brödsmulan: "Avsnitt" är plattformens ord för nivån, som i
  // Fysikboken och Kolatomen (Joachim 2026-12-10). Undertiteln är Joachims. Inget upphov: ingen ©-rad.
  nummer: 3,
  titel: 'Grundämnen, molekyler och kemiska föreningar',
  undertitel: 'hur atomer bildar alla ämnen omkring oss',
  overrad: 'Kemi · Materia',             // över titeln på bokens första sida

  // Texterna: var och en en egen bok per nivå. id är nyckeln för det eleven sparat – byt det aldrig.
  // Motorn skriver bokstaven (A, B …) framför titeln.
  // Podden per text (Joachim 2026-12-17: poddarna 3a–3d): Joachims YouTube-filmer i fliken Podd, som i Atomen.
  texter: [
    { id: 'grundamnen-och-foreningar', titel: 'Grundämnen och föreningar',
      hjalpmedel: { podd: { href: 'https://www.youtube.com/embed/8J8ytLj8wRs' } } },
    { id: 'metaller', titel: 'Metaller och icke-metaller',
      hjalpmedel: { podd: { href: 'https://www.youtube.com/embed/2CDEIGlgNWs' } } },
    { id: 'modeller-och-formler', titel: 'Modeller och formler',
      hjalpmedel: { podd: { href: 'https://www.youtube.com/embed/7el85-IS3-g' } } },
    { id: 'balansering', titel: 'Balansering',
      hjalpmedel: { podd: { href: 'https://www.youtube.com/embed/luCMSi72ibM' } } }
  ],
  // Nivåerna är plattformens (📗 Enkel · 📘 Standard · 📕 Fördjupning).
  nivaer: [
    { id: 'enkel', namn: 'Enkel', ikon: '📗' }, { id: 'standard', namn: 'Standard', ikon: '📘' },
    { id: 'fordjupning', namn: 'Fördjupning', ikon: '📕' }
  ],
  // Hjälpmedlen: ingen adress än, så flikarna och länkarna är tonade och "kommer". Öva, Självskattning och Elevboken
  // får adress när sidorna och datan finns (Joachim 2026-12-09).
  // Elevboken (Joachim 2026-12-17): plattformens elevbok med kemins frågor, som i Fysikboken (elevbok.html och
  // data/fragor.json i mappen, skrivna av verktyg/bygg-elevbok.js).
  // Öva (arbetsorder Öva Materia M3, 2026-12-29): Öva-sidan ova/index.html, skriven av verktyg/bygg-ova-uppgifter.js.
  hjalpmedel: {
    forelasning: { href: null }, ova: { href: 'ova/index.html' }, sjalvskattning: { href: null }, begreppslista: { href: null },
    elevbok: { href: 'elevbok.html' }, musikvideo: { href: null }, podd: { href: null }
  }
});
