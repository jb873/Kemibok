/* Plugg inför slutprov, Materia, tema 1: Materia och dess byggstenar. Skriven av verktyg/plugg-temasidor.js – ändra inte
 * här: ändra källan (doc/leveranser/plugg/) eller verktyget och kör det igen.
 * Temasidan byggs som Samhällsbokens Inför slutprovet (arbetsordern Plugg-Materia 2026-12-23): bara fristående böcker
 * (nivaer: [], flikar: false), korten överst och inledningen under dem. Motorn är js/bok-plugg/ (Samhällsbokens
 * bokskal, js/bok-plugg/KALLA.md); fälten beskrivs i js/bok-plugg/README.md (Fristående böcker). */
Bok.delkapitel({
  id: 'kemi-plugg-materia-1',   // nyckeln för det eleven sparat – byt det aldrig
  amne: 'Kemi',
  smulor: [{ text: 'Kemi', href: '../../../../index.html' },
           { text: 'Plugg inför slutprov', href: '../../index.html' },
           { text: 'Materia', href: '../index.html' }],
  nummer: 1,   // temats nummer på kapitelsidan (I, II), inte i hela Plugg
  titel: 'Materia och dess byggstenar',
  undertitel: null,
  overrad: 'Kemi · Plugg inför slutprov · Materia',
  nivaer: [],
  flikar: false,

  // INLEDNING – ur doc/leveranser/plugg/Plugg-Materia-temasidor-v1.md, ordagrant. Motorn ritar den direkt efter korten.
  inledning: {
    delar: [
      { rubrik: '1. Beskrivning av området', block: [
        { typ: 'lista', punkter: [
          'Vad all materia består av och hur byggstenarna sitter ihop.',
          'Delkapitel 1–5 i Materia: materia och energi, atomen, grundämnen och föreningar, periodiska systemet, joner och bindningar.'
        ] }
      ] },
      { rubrik: '2. Centralt innehåll', block: [
        { typ: 'lista', punkter: [
          'Materiaprincipen och energiprincipen: atomer och energi försvinner inte vid kemiska reaktioner.',
          'Skillnaden mellan fysikalisk förändring och kemisk reaktion.',
          'Reaktionsformler i ord och med kemiska formler, och hur en formel balanseras.',
          'Atomens byggstenar, elektronskal och valenselektroner.',
          'Isotoper, radioaktivt sönderfall, halveringstid och kol-14-metoden.',
          'Grundämnen och kemiska föreningar, metaller, icke-metaller och halvmetaller.',
          'Periodiska systemet: perioder, grupper och tre grundämnesfamiljer.',
          'Joner, jonbindning, kovalent bindning och metallbindning.'
        ] }
      ] },
      { rubrik: '3. Kärnbegrepp', block: [
        { typ: 'lista', punkter: [
          'materia, energi, materiaprincipen, energiprincipen',
          'fysikalisk förändring, kemisk reaktion, reaktionsformel, utgångsämne, produkt',
          'atom, proton, neutron, elektron, atomnummer, elektronskal, valenselektron',
          'isotop, masstal, radioaktiv, halveringstid',
          'grundämne, molekyl, kemisk förening, kemisk formel, koefficient, formelmassa',
          'periodiska systemet, period, grupp, ädelgas, alkalimetall, halogen, ädelgasstruktur',
          'jon, jonbindning, kovalent bindning, metallbindning, polär'
        ] }
      ] }
    ]
  },
  // /INLEDNING

  // Korten: Läsa (titeln i boken är temats namn, boktitel), Podd när den finns, Uppgifter och NP-uppgifter.
  // id:n är nycklarna för det eleven sparat – byt dem aldrig. Adresserna: index.html#repetition-<id>
  repetitionsbocker: [
    { id: 'plugg-materia-1a', titel: 'Läsa', boktitel: 'Materia, atomen och grundämnen', ingress: 'Materia, atomen och grundämnen', fil: '../../../materia/plugg-till-prov/materia-atomen-och-grundamnen/innehall/lasa.js' },
    { id: 'plugg-materia-1b', titel: 'Läsa', boktitel: 'Periodiska systemet, joner och bindningar', ingress: 'Periodiska systemet, joner och bindningar', fil: '../../../materia/plugg-till-prov/periodiska-systemet-joner-och-bindningar/innehall/lasa.js' },
    { id: 'ova-materia-1', titel: 'Uppgifter', fil: 'innehall/ovningar.js' },
    { id: 'np-materia-1', titel: 'NP-uppgifter', fil: 'innehall/nationella-prov.js' }
  ],

  hjalpmedel: {}
});
