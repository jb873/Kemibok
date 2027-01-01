/* Delkapitlets sida: Periodiska systemet (Kapitel 1 Materia, delkapitel 4), med texterna A Periodiska systemets uppbyggnad, B Ädelgaserna, C Alkalimetallerna, D Halogenerna.
 * En bok per text och nivå i innehall/<text-id>/<nivå>.js, omvandlade av verktyg/bygg-bok.js ur doc/leveranser/periodiska-systemet/.
 * Bara data; motorn är js/bok/ (Fysikbokens bokskal, se js/bok/KALLA.md) och det kemi-egna js/bok-kemi/. */
Bok.delkapitel({
  id: 'kemi-periodiska-systemet',          // nyckeln för det eleven sparat (sida, nivå) – byt det aldrig
  amne: 'Kemi',
  smulor: [{ text: 'Kemi', href: '../../../../index.html' },          // startsidan
           { text: 'Materia', href: '../../index.html' }],  // kapitlets startsida
  // Numret skrivs "Avsnitt IV" i bannern och "4. " i brödsmulan: "Avsnitt" är plattformens ord för nivån, som i
  // Fysikboken och Kolatomen (Joachim 2026-12-10). Undertiteln är Joachims (arbetsordern Kap1-D4-A-D, 2026-12-14);
  // motorn sätter tankstrecken runt den. Inget upphov: ingen ©-rad.
  nummer: 4,
  titel: 'Periodiska systemet',
  undertitel: 'hur atomernas byggnad bestämmer var de står och hur de reagerar',
  overrad: 'Kemi · Materia',             // över titeln på bokens första sida

  // Texterna: var och en en egen bok per nivå. id är nyckeln för det eleven sparat – byt det aldrig.
  // Motorn skriver bokstaven (A, B …) framför titeln, så titlarna står utan "A: " (ordern skriver bokstaven med).
  // Podden per text (Joachim 2026-12-17: poddarna 4a–4d): Joachims YouTube-filmer i fliken Podd, som i Atomen.
  texter: [
    { id: 'periodiska-systemet', titel: 'Periodiska systemets uppbyggnad',
      hjalpmedel: { podd: { href: 'https://www.youtube.com/embed/SHtIjpsNYgE' } } },
    { id: 'adelgaserna', titel: 'Ädelgaserna',
      hjalpmedel: { podd: { href: 'https://www.youtube.com/embed/Tn76ttEoq88' } } },
    { id: 'alkalimetallerna', titel: 'Alkalimetallerna',
      hjalpmedel: { podd: { href: 'https://www.youtube.com/embed/A35aLMQaB1E' } } },
    { id: 'halogenerna', titel: 'Halogenerna',
      hjalpmedel: { podd: { href: 'https://www.youtube.com/embed/ln3htFf-r3c' } } }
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
  // skriven av verktyg/bygg-ova.js och inbäddad i fliken som Elevboken.
  hjalpmedel: {
    forelasning: { href: null }, ova: { href: 'ova/index.html' }, sjalvskattning: { href: null }, begreppslista: { href: null },
    elevbok: { href: 'elevbok.html' }, musikvideo: { href: null }, podd: { href: null }
  }
});
