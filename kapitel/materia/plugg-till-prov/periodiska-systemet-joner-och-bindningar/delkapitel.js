/* Plugg till prov, Materia, pluggbok II: Periodiska systemet, joner och bindningar. Skriven av verktyg/bygg-pluggbok.js – ändra inte här:
 * ändra källorna (doc/leveranser/plugg/) eller verktyget och kör det igen.
 * Byggd som temasidorna i Plugg inför slutprov (regeln Öva och Plugg till prov, 2026-12-30): bara fristående böcker
 * (nivaer: [], flikar: false), korten överst och inledningen under dem. Motorn är js/bok-plugg/. */
Bok.delkapitel({
  id: 'kemi-plugg-till-prov-periodiska-systemet-joner-och-bindningar',   // nyckeln för det eleven sparat – byt det aldrig
  amne: 'Kemi',
  smulor: [{ text: 'Kemi', href: '../../../../index.html' },
           { text: 'Materia', href: '../../index.html' },
           { text: 'Plugg till prov', href: '../index.html' }],
  nummer: 2,   // pluggbokens plats på sidan Plugg till prov (I, II, III); namnet har inget nummer
  titel: 'Periodiska systemet, joner och bindningar',
  undertitel: null,
  overrad: 'Kemi · Materia · Plugg till prov',
  nivaer: [],
  flikar: false,

  // INLEDNING – ur doc/leveranser/plugg/Pluggbok-Materia-temasidor-v1.md, ordagrant. Motorn ritar den direkt efter korten.
  inledning: {
    delar: [
      { rubrik: '1. Beskrivning av området', block: [
        { typ: 'lista', punkter: [
          'Hur atomslagen är ordnade i periodiska systemet och hur atomer blir joner och binds till varandra.',
          'Delkapitel 4–5 i Materia: periodiska systemet, joner och kemiska bindningar.'
        ] }
      ] },
      { rubrik: '2. Centralt innehåll', block: [
        { typ: 'lista', punkter: [
          'Periodiska systemet: perioder, grupper och tre grundämnesfamiljer.',
          'Valenselektroner och ädelgasstruktur förklarar hur atomer reagerar.',
          'Joner, jonbindning, kovalent bindning och metallbindning.',
          'Saltets formel och namn.'
        ] }
      ] },
      { rubrik: '3. Kärnbegrepp', block: [
        { typ: 'lista', punkter: [
          'periodiska systemet, period, grupp, ädelgas, alkalimetall, halogen, ädelgasstruktur',
          'jon, jonbindning, kovalent bindning, metallbindning, polär'
        ] }
      ] }
    ]
  },
  // /INLEDNING

  // Korten: Läsa (titeln i boken är pluggbokens namn), Podd (dimmad tills podden finns), Uppgifter och Färdighetsträning.
  // id:n är nycklarna för det eleven sparat – byt dem aldrig. Adresserna: index.html#repetition-<id>
  repetitionsbocker: [
    { id: 'lasa-materia-2', titel: 'Läsa', boktitel: 'Periodiska systemet, joner och bindningar', fil: 'innehall/lasa.js' },
    { id: 'podd-materia-2', titel: 'Podd', fil: 'innehall/podd.js' },
    { id: 'uppgifter-materia-2', titel: 'Uppgifter', fil: 'innehall/uppgifter.js' },
    { id: 'fardighetstraning-materia-2', titel: 'Färdighetsträning', fil: 'innehall/fardighetstraning.js' }
  ],

  hjalpmedel: {}
});
