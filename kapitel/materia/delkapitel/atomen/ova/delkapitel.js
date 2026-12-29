/* Öva-sidan för Atomen (Kapitel 2 Materia). Skriven av verktyg/bygg-ova-uppgifter.js – ändra inte här.
 * Byggd som Plugg-temasidorna: Plugg-motorn (js/bok-plugg/), bara fristående böcker (nivaer: [], flikar: false), korten
 * överst. Fliken Öva på delkapitlets sida visar sidan inbäddad (?embed=1, js/bok-kemi/ova.css). */
// Begreppskorten: en egen sida med flipcard-motorn, först bland korten (js/bok-kemi/ova-lankkort.js)
// Atombyggaren: ../ova.html, efter kortet Färdighetsträning
window.OVA_LANKKORT = [{ titel: 'Begreppskort', href: 'begreppskort.html' },
  { titel: 'Atombyggaren', href: '../ova.html', efter: 'ova-m2-fardighetstraning' }];
Bok.delkapitel({
  id: 'kemi-ova-atomen',   // nyckeln för det eleven sparat – byt det aldrig
  amne: 'Kemi',
  smulor: [{ text: 'Kemi', href: '../../../../../index.html' },
           { text: 'Materia', href: '../../../index.html' },
           { text: '2. Atomen', href: '../index.html' }],
  titel: 'Öva',
  undertitel: 'Atomen',
  overrad: 'Kemi · Materia · Öva',
  nivaer: [],
  flikar: false,
  // Korten efter Begreppskort (Joachim 2026-12-29). id:n är nycklarna för det eleven sparat – byt dem aldrig.
  // Adresserna: index.html#repetition-<id>
  repetitionsbocker: [
    { id: 'ova-m2-fardighetstraning', titel: 'Färdighetsträning', fil: 'innehall/fardighetstraning.js' },
    { id: 'ova-m2-bokfragor', titel: 'Bokfrågor', fil: 'innehall/bokfragor.js' },
    { id: 'ova-m2-np-liknande', titel: 'NP-liknande frågor', fil: 'innehall/np-liknande.js' }
  ],
  hjalpmedel: {}
});
