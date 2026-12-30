/* Plugg till prov, Organisk kemi: Repetition: Materia. Skriven av verktyg/bygg-pluggbok.js – ändra inte här:
 * ändra källorna (doc/leveranser/plugg/) eller verktyget och kör det igen.
 * Den sista pluggboken, utan nummer (regeln Öva och Plugg till prov, 2026-12-30): de tidigare kapitlens sammanfattningar och
 * frågor att repetera med. Läsa-korten öppnar sammanfattningarna där de står, inne i den här boken. Motorn är js/bok-plugg/. */
Bok.delkapitel({
  id: 'kemi-plugg-till-prov-organisk-kemi-repetition-materia',   // nyckeln för det eleven sparat – byt det aldrig
  amne: 'Kemi',
  smulor: [{ text: 'Kemi', href: '../../../../index.html' },
           { text: 'Organisk kemi', href: '../../index.html' },
           { text: 'Plugg till prov', href: '../index.html' }],
  nummer: null,   // repetitionen har inget nummer
  titel: 'Repetition: Materia',
  undertitel: null,
  overrad: 'Kemi · Organisk kemi · Plugg till prov',
  nivaer: [],
  flikar: false,

  // Korten: Läsa (en per sammanfattning, kortets ingress är bokens namn) och Uppgifter.
  // id:n är nycklarna för det eleven sparat – byt dem aldrig. Adresserna: index.html#repetition-<id>
  repetitionsbocker: [
    { id: 'repetition-materia-1a', titel: 'Läsa', boktitel: 'Materia, atomen och grundämnen', ingress: 'Materia, atomen och grundämnen', fil: '../../../materia/plugg-till-prov/materia-atomen-och-grundamnen/innehall/lasa.js' },
    { id: 'repetition-materia-1b', titel: 'Läsa', boktitel: 'Periodiska systemet, joner och bindningar', ingress: 'Periodiska systemet, joner och bindningar', fil: '../../../materia/plugg-till-prov/periodiska-systemet-joner-och-bindningar/innehall/lasa.js' },
    { id: 'repetition-materia-2', titel: 'Läsa', boktitel: 'Ämnens egenskaper, blandningar och separation', ingress: 'Ämnens egenskaper, blandningar och separation', fil: '../../../plugg/materia/materia-2/innehall/repetition.js' },
    { id: 'uppgifter-organisk-repetition', titel: 'Uppgifter', fil: 'innehall/uppgifter.js' }
  ],

  hjalpmedel: {}
});
