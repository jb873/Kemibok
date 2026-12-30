/* Plugg till prov, Organisk kemi, pluggbok II: Alkoholer, syror, estrar och livets molekyler. Skriven av verktyg/bygg-pluggbok.js – ändra inte här:
 * ändra källorna (doc/leveranser/plugg/) eller verktyget och kör det igen.
 * Byggd som temasidorna i Plugg inför slutprov (regeln Öva och Plugg till prov, 2026-12-30): bara fristående böcker
 * (nivaer: [], flikar: false), korten överst och inledningen under dem. Motorn är js/bok-plugg/. */
Bok.delkapitel({
  id: 'kemi-plugg-till-prov-alkoholer-syror-estrar-och-livets-molekyler',   // nyckeln för det eleven sparat – byt det aldrig
  amne: 'Kemi',
  smulor: [{ text: 'Kemi', href: '../../../../index.html' },
           { text: 'Organisk kemi', href: '../../index.html' },
           { text: 'Plugg till prov', href: '../index.html' }],
  nummer: 2,   // pluggbokens plats på sidan Plugg till prov (I, II, III); namnet har inget nummer
  titel: 'Alkoholer, syror, estrar och livets molekyler',
  undertitel: null,
  overrad: 'Kemi · Organisk kemi · Plugg till prov',
  nivaer: [],
  flikar: false,

  // INLEDNING – ur doc/leveranser/plugg/Plugg-Organisk-temasidor-v1.md (Tema 4), ordagrant. Motorn ritar den direkt efter korten.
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

  // Korten: Läsa (titeln i boken är pluggbokens namn), Podd (dimmad tills podden finns), Uppgifter och Färdighetsträning.
  // id:n är nycklarna för det eleven sparat – byt dem aldrig. Adresserna: index.html#repetition-<id>
  repetitionsbocker: [
    { id: 'lasa-organisk-2', titel: 'Läsa', boktitel: 'Alkoholer, syror, estrar och livets molekyler', fil: 'innehall/lasa.js' },
    { id: 'podd-organisk-2', titel: 'Podd', fil: 'innehall/podd.js' },
    { id: 'uppgifter-organisk-2', titel: 'Uppgifter', fil: 'innehall/uppgifter.js' },
    { id: 'fardighetstraning-organisk-2', titel: 'Färdighetsträning', fil: 'innehall/fardighetstraning.js' }
  ],

  hjalpmedel: {}
});
