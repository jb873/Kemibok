/* Öva-sidan för Materia, energi och förändring (Kapitel 1 Materia). Skriven av verktyg/bygg-ova-uppgifter.js – ändra inte här.
 * Byggd som Plugg-temasidorna: Plugg-motorn (js/bok-plugg/), bara fristående böcker (nivaer: [], flikar: false), korten
 * överst. Fliken Öva på delkapitlets sida visar sidan inbäddad (?embed=1, js/bok-kemi/ova.css). */
Bok.delkapitel({
  id: 'kemi-ova-materia-energi-forandring',   // nyckeln för det eleven sparat – byt det aldrig
  amne: 'Kemi',
  smulor: [{ text: 'Kemi', href: '../../../../../index.html' },
           { text: 'Materia', href: '../../../index.html' },
           { text: '1. Materia, energi och förändring', href: '../index.html' }],
  titel: 'Öva',
  undertitel: 'Materia, energi och förändring',
  overrad: 'Kemi · Materia · Öva',
  nivaer: [],
  flikar: false,
  // Korten. ORDNINGEN OCH NAMNEN ÄR INTE BESLUTADE (arbetsordern Öva Materia M1, Stanna och fråga).
  // id:n är nycklarna för det eleven sparat – byt dem aldrig. Adresserna: index.html#repetition-<id>
  repetitionsbocker: [
    { id: 'ova-m1-fardighetstraning', titel: 'Färdighetsträning', fil: 'innehall/fardighetstraning.js' },
    { id: 'ova-m1-bokfragor', titel: 'Bokfrågor', fil: 'innehall/bokfragor.js' },
    { id: 'ova-m1-np-liknande', titel: 'NP-liknande frågor', fil: 'innehall/np-liknande.js' }
  ],
  hjalpmedel: {}
});
