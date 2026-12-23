/* Delkapitlets sida: Vad är naturvetenskap? (kapitlet Vetenskapligt arbete, delkapitel 1), med texterna A Hur ny kunskap växer fram, B Naturvetenskap och pseudovetenskap.
 * En bok per text och nivå i innehall/<text-id>/<nivå>.js, omvandlade av verktyg/bygg-bok.js ur doc/leveranser/vetenskapligt-arbete/.
 * Bara data; motorn är js/bok/ (Fysikbokens bokskal, se js/bok/KALLA.md) och det kemi-egna js/bok-kemi/. */
Bok.delkapitel({
  id: 'kemi-vad-ar-naturvetenskap',          // nyckeln för det eleven sparat (sida, nivå) – byt det aldrig
  amne: 'Kemi',
  smulor: [{ text: 'Kemi', href: '../../../../index.html' },          // startsidan
           { text: 'Vetenskapligt arbete', href: '../../index.html' }],  // kapitlets startsida
  // Numret skrivs "Avsnitt I" i bannern och "1. " i brödsmulan: "Avsnitt" är plattformens ord för nivån, som i
  // Fysikboken och Kolatomen (Joachim 2026-12-10). Inget upphov: ingen ©-rad.
  nummer: 1,
  titel: 'Vad är naturvetenskap?',
  undertitel: 'hur ny kunskap växer fram och vad som skiljer den från pseudovetenskap',   // förslag (ordern ger ingen); Joachim godkänner med skärmbilderna
  overrad: 'Kemi · Vetenskapligt arbete',             // över titeln på bokens första sida

  // Texterna: var och en en egen bok per nivå. id är nyckeln för det eleven sparat – byt det aldrig.
  // Motorn skriver bokstaven (A, B …) framför titeln.
  texter: [
    { id: 'ny-kunskap', titel: 'Hur ny kunskap växer fram' },
    { id: 'pseudovetenskap', titel: 'Naturvetenskap och pseudovetenskap' }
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
