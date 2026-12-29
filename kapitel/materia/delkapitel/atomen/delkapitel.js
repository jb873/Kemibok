/* Delkapitlets sida: Atomen (Kapitel 1 Materia, delkapitel 2), med texterna A Atomens byggstenar, B Elektronskal och valenselektroner, C Isotoper, D Radioaktivitet och kol-14.
 * En bok per text och nivå i innehall/<text-id>/<nivå>.js, omvandlade av verktyg/bygg-bok.js ur doc/leveranser/atomen/.
 * Bara data; motorn är js/bok/ (Fysikbokens bokskal, se js/bok/KALLA.md) och det kemi-egna js/bok-kemi/. */
Bok.delkapitel({
  id: 'kemi-atomen',          // nyckeln för det eleven sparat (sida, nivå) – byt det aldrig
  amne: 'Kemi',
  smulor: [{ text: 'Kemi', href: '../../../../index.html' },          // startsidan
           { text: 'Materia', href: '../../index.html' }],  // kapitlets startsida
  // Numret skrivs "Avsnitt II" i bannern och "2. " i brödsmulan: "Avsnitt" är plattformens ord för nivån, som i
  // Fysikboken och Kolatomen (Joachim 2026-12-10). Undertiteln är Joachims. Inget upphov: ingen ©-rad.
  nummer: 2,
  titel: 'Atomen',
  undertitel: 'de minsta byggstenarna och hur de hänger ihop',
  overrad: 'Kemi · Materia',             // över titeln på bokens första sida

  // Texterna: var och en en egen bok per nivå. id är nyckeln för det eleven sparat – byt det aldrig.
  // Motorn skriver bokstaven (A, B …) framför titeln.
  // Podden per text (Joachim 2026-12-17: poddarna 2a–2d): Joachims YouTube-filmer, inbäddade i fliken Podd som
  // föreläsningarna förut (js/forelasningar.js: youtube.com/embed/<id>).
  texter: [
    { id: 'atomens-byggstenar', titel: 'Atomens byggstenar',
      hjalpmedel: { podd: { href: 'https://www.youtube.com/embed/P8z6lj888KI' } } },
    { id: 'elektronskal', titel: 'Elektronskal och valenselektroner',
      hjalpmedel: { podd: { href: 'https://www.youtube.com/embed/3UAgy7-HtYI' } } },
    { id: 'isotoper', titel: 'Isotoper',
      hjalpmedel: { podd: { href: 'https://www.youtube.com/embed/Yb-PSMKKRuY' } } },
    { id: 'radioaktivitet', titel: 'Radioaktivitet och kol-14',
      hjalpmedel: { podd: { href: 'https://www.youtube.com/embed/kZm4Ps8JdDY' } } }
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
  // Öva (arbetsorder Byggverktyg 2026-12-23): ova.html med Atombyggaren och delkapitlets uppdrag i data/atombyggaren.json,
  // skriven av verktyg/bygg-ova.js och inbäddad i fliken som Elevboken. Sedan Öva M2 (2026-12-29) är fliken Öva-sidan
  // ova/index.html (verktyg/bygg-ova-uppgifter.js): begreppskort, färdighetsträning, bokfrågor och NP-liknande frågor,
  // och ova.html med Atombyggaren öppnas från dess kort Atombyggaren.
  hjalpmedel: {
    forelasning: { href: null }, ova: { href: 'ova/index.html' }, sjalvskattning: { href: null }, begreppslista: { href: null },
    elevbok: { href: 'elevbok.html' }, musikvideo: { href: null }, podd: { href: null }
  }
});
