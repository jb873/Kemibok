/* Delkapitlets sida: Joner och kemiska bindningar (Kapitel 1 Materia, delkapitel 5), med texterna A Joner, B Jonbindning, C Kovalent bindning, D Metallbindning.
 * En bok per text och nivå i innehall/<text-id>/<nivå>.js, omvandlade av verktyg/bygg-bok.js ur doc/leveranser/joner-och-bindningar/.
 * Bara data; motorn är js/bok/ (Fysikbokens bokskal, se js/bok/KALLA.md) och det kemi-egna js/bok-kemi/. */
Bok.delkapitel({
  id: 'kemi-joner-och-bindningar',          // nyckeln för det eleven sparat (sida, nivå) – byt det aldrig
  amne: 'Kemi',
  smulor: [{ text: 'Kemi', href: '../../../../index.html' },          // startsidan
           { text: 'Materia', href: '../../index.html' }],  // kapitlets startsida
  // Numret skrivs "Avsnitt V" i bannern och "5. " i brödsmulan: "Avsnitt" är plattformens ord för nivån, som i
  // Fysikboken och Kolatomen (Joachim 2026-12-10). Undertiteln är Joachims (arbetsordern Kap1-D5-A-D, 2026-12-15);
  // motorn sätter tankstrecken runt den. Inget upphov: ingen ©-rad.
  nummer: 5,
  titel: 'Joner och kemiska bindningar',
  undertitel: 'hur elektronerna håller ihop salter, molekyler och metaller',
  overrad: 'Kemi · Materia',             // över titeln på bokens första sida

  // Texterna: var och en en egen bok per nivå. id är nyckeln för det eleven sparat – byt det aldrig.
  // Motorn skriver bokstaven (A, B …) framför titeln, så titlarna står utan "A: " (ordern skriver bokstaven med).
  // Podden per text (Joachim 2026-12-17: poddarna 5a–5d): Joachims YouTube-filmer i fliken Podd, som i Atomen. 5d
  // (https://youtu.be/vBJS2NooRjc) är privat på YouTube och kan inte bäddas in: D har ingen adress än och är "kommer".
  texter: [
    { id: 'joner', titel: 'Joner',
      hjalpmedel: { podd: { href: 'https://www.youtube.com/embed/A3vxrmMkwQg' } } },
    { id: 'jonbindning', titel: 'Jonbindning',
      hjalpmedel: { podd: { href: 'https://www.youtube.com/embed/MdYkFu1PnkQ' } } },
    { id: 'kovalent-bindning', titel: 'Kovalent bindning',
      hjalpmedel: { podd: { href: 'https://www.youtube.com/embed/S4VMJK7r7UI' } } },
    { id: 'metallbindning', titel: 'Metallbindning' }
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
