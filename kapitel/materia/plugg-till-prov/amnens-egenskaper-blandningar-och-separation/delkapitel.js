/* Plugg till prov, Materia, pluggbok III: Ämnens egenskaper, blandningar och separation. Skriven av verktyg/bygg-pluggbok.js – ändra inte här:
 * ändra källorna (doc/leveranser/plugg/) eller verktyget och kör det igen.
 * Byggd som temasidorna i Plugg inför slutprov (regeln Öva och Plugg till prov, 2026-12-30): bara fristående böcker
 * (nivaer: [], flikar: false), korten överst och inledningen under dem. Motorn är js/bok-plugg/. */
Bok.delkapitel({
  id: 'kemi-plugg-till-prov-amnens-egenskaper-blandningar-och-separation',   // nyckeln för det eleven sparat – byt det aldrig
  amne: 'Kemi',
  smulor: [{ text: 'Kemi', href: '../../../../index.html' },
           { text: 'Materia', href: '../../index.html' },
           { text: 'Plugg till prov', href: '../index.html' }],
  nummer: 3,   // pluggbokens plats på sidan Plugg till prov (I, II, III); namnet har inget nummer
  titel: 'Ämnens egenskaper, blandningar och separation',
  undertitel: null,
  overrad: 'Kemi · Materia · Plugg till prov',
  nivaer: [],
  flikar: false,

  // INLEDNING – ur doc/leveranser/plugg/Pluggbok-Materia-temasidor-v1.md, ordagrant. Motorn ritar den direkt efter korten.
  inledning: {
    delar: [
      { rubrik: '1. Beskrivning av området', block: [
        { typ: 'lista', punkter: [
          'Hur ämnen beter sig, hur de känns igen och hur de skiljs åt när de är blandade.',
          'Delkapitel 6–8 i Materia: ämnens egenskaper, rena ämnen och blandningar, separationsmetoder.'
        ] }
      ] },
      { rubrik: '2. Centralt innehåll', block: [
        { typ: 'lista', punkter: [
          'Aggregationsformer och fasövergångar förklarade med partiklarnas rörelse.',
          'Smältpunkt, kokpunkt och densitet som kännetecken för ett ämne.',
          'Reagens och hur ämnen kan påvisas.',
          'Rena ämnen och blandningar: lösningar, suspensioner och emulsioner.',
          'Löslighet och lika löser lika, förklarat med polära och opolära molekyler.',
          'Separationsmetoder och vilken egenskap varje metod bygger på.',
          'Hur vattenverk och reningsverk renar vatten i flera steg.'
        ] }
      ] },
      { rubrik: '3. Kärnbegrepp', block: [
        { typ: 'lista', punkter: [
          'aggregationsform, smältpunkt, kokpunkt, avdunstning, kondensation, densitet',
          'reagens, analys',
          'rent ämne, blandning, lösning, lösningsmedel, löslighet, mättad lösning',
          'suspension, emulsion, emulgeringsmedel, lika löser lika',
          'filtrering, sedimentation, indunstning, destillation, kromatografi, extraktion',
          'flockning, fällning, vattenverk, reningsverk'
        ] }
      ] }
    ]
  },
  // /INLEDNING

  // Korten: Läsa (titeln i boken är pluggbokens namn), Podd (dimmad tills podden finns), Uppgifter och Färdighetsträning.
  // id:n är nycklarna för det eleven sparat – byt dem aldrig. Adresserna: index.html#repetition-<id>
  repetitionsbocker: [
    { id: 'lasa-materia-3', titel: 'Läsa', boktitel: 'Ämnens egenskaper, blandningar och separation', fil: 'innehall/lasa.js' },
    { id: 'podd-materia-3', titel: 'Podd', fil: 'innehall/podd.js' },
    { id: 'uppgifter-materia-3', titel: 'Uppgifter', fil: 'innehall/uppgifter.js' },
    { id: 'fardighetstraning-materia-3', titel: 'Färdighetsträning', fil: 'innehall/fardighetstraning.js' }
  ],

  hjalpmedel: {}
});
