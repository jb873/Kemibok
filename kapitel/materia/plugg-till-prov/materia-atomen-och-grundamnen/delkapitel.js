/* Plugg till prov, Materia, pluggbok I: Materia, atomen och grundämnen. Skriven av verktyg/bygg-pluggbok.js – ändra inte här:
 * ändra källorna (doc/leveranser/plugg/) eller verktyget och kör det igen.
 * Byggd som temasidorna i Plugg inför slutprov (regeln Öva och Plugg till prov, 2026-12-30): bara fristående böcker
 * (nivaer: [], flikar: false), korten överst och inledningen under dem. Motorn är js/bok-plugg/. */
Bok.delkapitel({
  id: 'kemi-plugg-till-prov-materia-atomen-och-grundamnen',   // nyckeln för det eleven sparat – byt det aldrig
  amne: 'Kemi',
  smulor: [{ text: 'Kemi', href: '../../../../index.html' },
           { text: 'Materia', href: '../../index.html' },
           { text: 'Plugg till prov', href: '../index.html' }],
  nummer: 1,   // pluggbokens plats på sidan Plugg till prov (I, II, III); namnet har inget nummer
  titel: 'Materia, atomen och grundämnen',
  undertitel: null,
  overrad: 'Kemi · Materia · Plugg till prov',
  nivaer: [],
  flikar: false,

  // INLEDNING – ur doc/leveranser/plugg/Pluggbok-Materia-temasidor-v1.md, ordagrant. Motorn ritar den direkt efter korten.
  inledning: {
    delar: [
      { rubrik: '1. Beskrivning av området', block: [
        { typ: 'lista', punkter: [
          'Vad all materia består av, hur atomen är byggd och hur atomer sitter ihop i grundämnen och föreningar.',
          'Delkapitel 1–3 i Materia: materia, energi och förändring, atomen, grundämnen, molekyler och kemiska föreningar.'
        ] }
      ] },
      { rubrik: '2. Centralt innehåll', block: [
        { typ: 'lista', punkter: [
          'Materiaprincipen och energiprincipen: atomer och energi försvinner inte vid kemiska reaktioner.',
          'Skillnaden mellan fysikalisk förändring och kemisk reaktion.',
          'Reaktionsformler i ord och med kemiska formler, och hur en formel balanseras.',
          'Atomens byggstenar, elektronskal och valenselektroner.',
          'Isotoper, radioaktivt sönderfall, halveringstid och kol-14-metoden.',
          'Grundämnen och kemiska föreningar, metaller, icke-metaller och halvmetaller.'
        ] }
      ] },
      { rubrik: '3. Kärnbegrepp', block: [
        { typ: 'lista', punkter: [
          'materia, energi, materiaprincipen, energiprincipen',
          'fysikalisk förändring, kemisk reaktion, reaktionsformel, utgångsämne, produkt',
          'atom, proton, neutron, elektron, atomnummer, elektronskal, valenselektron',
          'isotop, masstal, radioaktiv, halveringstid',
          'grundämne, molekyl, kemisk förening, kemisk formel, koefficient, formelmassa'
        ] }
      ] }
    ]
  },
  // /INLEDNING

  // Korten: Läsa (titeln i boken är pluggbokens namn), Podd (dimmad tills podden finns), Uppgifter och Färdighetsträning.
  // id:n är nycklarna för det eleven sparat – byt dem aldrig. Adresserna: index.html#repetition-<id>
  repetitionsbocker: [
    { id: 'lasa-materia-1', titel: 'Läsa', boktitel: 'Materia, atomen och grundämnen', fil: 'innehall/lasa.js' },
    { id: 'podd-materia-1', titel: 'Podd', fil: 'innehall/podd.js' },
    { id: 'uppgifter-materia-1', titel: 'Uppgifter', fil: 'innehall/uppgifter.js' },
    { id: 'fardighetstraning-materia-1', titel: 'Färdighetsträning', fil: 'innehall/fardighetstraning.js' }
  ],

  hjalpmedel: {}
});
