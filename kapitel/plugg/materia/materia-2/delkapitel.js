/* Plugg inför slutprov, Materia, tema 2: Ämnens egenskaper, blandningar och separation. Skriven av verktyg/plugg-temasidor.js – ändra inte
 * här: ändra källan (doc/leveranser/plugg/) eller verktyget och kör det igen.
 * Temasidan byggs som Samhällsbokens Inför slutprovet (arbetsordern Plugg-Materia 2026-12-23): bara fristående böcker
 * (nivaer: [], flikar: false), korten överst och inledningen under dem. Motorn är js/bok-plugg/ (Samhällsbokens
 * bokskal, js/bok-plugg/KALLA.md); fälten beskrivs i js/bok-plugg/README.md (Fristående böcker). */
Bok.delkapitel({
  id: 'kemi-plugg-materia-2',   // nyckeln för det eleven sparat – byt det aldrig
  amne: 'Kemi',
  smulor: [{ text: 'Kemi', href: '../../../../index.html' },
           { text: 'Plugg inför slutprov', href: '../../index.html' },
           { text: 'Materia', href: '../index.html' }],
  nummer: 2,   // temats nummer på kapitelsidan (I, II), inte i hela Plugg
  titel: 'Ämnens egenskaper, blandningar och separation',
  undertitel: null,
  overrad: 'Kemi · Plugg inför slutprov · Materia',
  nivaer: [],
  flikar: false,

  // INLEDNING – ur doc/leveranser/plugg/Plugg-Materia-temasidor-v1.md, ordagrant. Motorn ritar den direkt efter korten.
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

  // Korten: Läsa (titeln i boken är temats namn, boktitel), Podd när den finns, Uppgifter och NP-uppgifter.
  // id:n är nycklarna för det eleven sparat – byt dem aldrig. Adresserna: index.html#repetition-<id>
  repetitionsbocker: [
    { id: 'plugg-materia-2', titel: 'Läsa', boktitel: 'Ämnens egenskaper, blandningar och separation', fil: 'innehall/repetition.js' },
    { id: 'ova-materia-2', titel: 'Uppgifter', fil: 'innehall/ovningar.js' },
    { id: 'np-materia-2', titel: 'NP-uppgifter', fil: 'innehall/nationella-prov.js' }
  ],

  hjalpmedel: {}
});
