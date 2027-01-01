/* Öva-sidan för Separationsmetoder (Kapitel 8 Materia). Skriven av verktyg/bygg-ova-uppgifter.js – ändra inte här.
 * Byggd som Plugg-temasidorna: Plugg-motorn (js/bok-plugg/), bara fristående böcker (nivaer: [], flikar: false), korten
 * överst. Fliken Öva på delkapitlets sida visar sidan inbäddad (?embed=1, js/bok-kemi/ova.css). */
// Begreppskorten: en egen sida med flipcard-motorn, först bland korten (js/bok-kemi/ova-lankkort.js)
window.OVA_LANKKORT = [{ titel: 'Begreppskort', href: 'begreppskort.html' }];
Bok.delkapitel({
  id: 'kemi-ova-separationsmetoder',   // nyckeln för det eleven sparat – byt det aldrig
  amne: 'Kemi',
  smulor: [{ text: 'Kemi', href: '../../../../../index.html' },
           { text: 'Materia', href: '../../../index.html' },
           { text: '8. Separationsmetoder', href: '../index.html' }],
  titel: 'Öva',
  undertitel: 'Separationsmetoder',
  overrad: 'Kemi · Materia · Öva',
  nivaer: [],
  flikar: false,
  // Korten efter Begreppskort: Färdighetsträning och verktyget (regeln Öva och Plugg till prov, 2026-12-30).
  // id:n är nycklarna för det eleven sparat – byt dem aldrig. Adresserna: index.html#repetition-<id>
  repetitionsbocker: [
    { id: 'ova-m8-fardighetstraning', titel: 'Färdighetsträning', fil: 'innehall/fardighetstraning.js' }
  ],
  hjalpmedel: {}
});
