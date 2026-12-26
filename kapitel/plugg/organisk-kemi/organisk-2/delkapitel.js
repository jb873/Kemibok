/* Plugg inför slutprov, Organisk kemi, tema 4: Alkoholer, syror, estrar och livets molekyler. Skriven av verktyg/plugg-temasidor.js – ändra inte
 * här: ändra källan (doc/leveranser/plugg/) eller verktyget och kör det igen.
 * Temasidan byggs som Samhällsbokens Inför slutprovet (arbetsordern Plugg-Materia 2026-12-23): bara fristående böcker
 * (nivaer: [], flikar: false), korten överst och inledningen under dem. Motorn är js/bok-plugg/ (Samhällsbokens
 * bokskal, js/bok-plugg/KALLA.md); fälten beskrivs i js/bok-plugg/README.md (Fristående böcker). */
Bok.delkapitel({
  id: 'kemi-plugg-organisk-2',   // nyckeln för det eleven sparat – byt det aldrig
  amne: 'Kemi',
  smulor: [{ text: 'Kemi', href: '../../../../index.html' },
           { text: 'Plugg inför slutprov', href: '../../index.html' },
           { text: 'Organisk kemi', href: '../index.html' }],
  nummer: 2,   // temats nummer på kapitelsidan (I, II), inte i hela Plugg
  titel: 'Alkoholer, syror, estrar och livets molekyler',
  undertitel: null,
  overrad: 'Kemi · Plugg inför slutprov · Organisk kemi',
  nivaer: [],
  flikar: false,

  // INLEDNING – ur doc/leveranser/plugg/Plugg-Organisk-temasidor-v1.md, ordagrant. Motorn ritar den direkt efter korten.
  inledning: {
    delar: [
      { rubrik: '1. Beskrivning av området', block: [
        { typ: 'lista', punkter: [
          'Kolföreningar med syre och kväve, och de molekyler som bygger upp och styr kroppen.',
          'Delkapitel 4–6 i Organisk kemi: alkoholer, organiska syror och estrar, livets molekyler.'
        ] }
      ] },
      { rubrik: '2. Centralt innehåll', block: [
        { typ: 'lista', punkter: [
          'Alkoholer och hydroxylgruppen, och varför alkoholer kokar högt och löser sig i vatten.',
          'Metanol, etanol, glykol och glycerol, och vad de används till.',
          'Organiska syror och karboxylgruppen, och hur syror håller maten fräsch.',
          'Estrar, förestring, tvål och tensider.',
          'Kolhydrater, fetter och proteiner, och hur de byggs upp och bryts ner.',
          'Enzymer som kroppens katalysatorer.',
          'DNA och hur generna styr tillverkningen av proteiner.',
          'Vitaminer och mineralämnen.'
        ] }
      ] },
      { rubrik: '3. Kärnbegrepp', block: [
        { typ: 'lista', punkter: [
          'alkohol, hydroxylgrupp, funktionell grupp, lika löser lika, jäsning, glykol, glycerol',
          'organisk syra, karboxylgrupp, vätejon, svag syra',
          'ester, esterbindning, förestring, tvål, förtvålning, tensid, hydrofil, hydrofob',
          'kolhydrat, monosackarid, disackarid, polysackarid, kondensationsreaktion, hydrolys',
          'mättad fettsyra, omättad fettsyra, härdning, transfett',
          'protein, aminosyra, peptidbindning, koagulera',
          'enzym, aktivt centrum, substrat, matspjälkning',
          'DNA, nukleotid, kvävebas, basparning, gen',
          'vitamin, antioxidant, mineralämne'
        ] }
      ] }
    ]
  },
  // /INLEDNING

  // Korten: Läsa (titeln i boken är temats namn, boktitel), Podd när den finns, Uppgifter och NP-uppgifter.
  // id:n är nycklarna för det eleven sparat – byt dem aldrig. Adresserna: index.html#repetition-<id>
  repetitionsbocker: [
    { id: 'plugg-organisk-2', titel: 'Läsa', boktitel: 'Alkoholer, syror, estrar och livets molekyler', fil: 'innehall/repetition.js' },
    { id: 'ova-organisk-2', titel: 'Uppgifter', fil: 'innehall/ovningar.js' },
    { id: 'np-organisk-2', titel: 'NP-uppgifter', fil: 'innehall/nationella-prov.js' }
  ],

  hjalpmedel: {}
});
