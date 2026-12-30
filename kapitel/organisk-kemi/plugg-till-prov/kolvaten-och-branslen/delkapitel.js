/* Plugg till prov, Organisk kemi, pluggbok I: Kolväten och bränslen. Skriven av verktyg/bygg-pluggbok.js – ändra inte här:
 * ändra källorna (doc/leveranser/plugg/) eller verktyget och kör det igen.
 * Byggd som temasidorna i Plugg inför slutprov (regeln Öva och Plugg till prov, 2026-12-30): bara fristående böcker
 * (nivaer: [], flikar: false), korten överst och inledningen under dem. Motorn är js/bok-plugg/. */
Bok.delkapitel({
  id: 'kemi-plugg-till-prov-kolvaten-och-branslen',   // nyckeln för det eleven sparat – byt det aldrig
  amne: 'Kemi',
  smulor: [{ text: 'Kemi', href: '../../../../index.html' },
           { text: 'Organisk kemi', href: '../../index.html' },
           { text: 'Plugg till prov', href: '../index.html' }],
  nummer: 1,   // pluggbokens plats på sidan Plugg till prov (I, II, III); namnet har inget nummer
  titel: 'Kolväten och bränslen',
  undertitel: null,
  overrad: 'Kemi · Organisk kemi · Plugg till prov',
  nivaer: [],
  flikar: false,

  // INLEDNING – ur doc/leveranser/plugg/Plugg-Organisk-temasidor-v1.md (Tema 3), ordagrant. Motorn ritar den direkt efter korten.
  inledning: {
    delar: [
      { rubrik: '1. Beskrivning av området', block: [
        { typ: 'lista', punkter: [
          'Kolatomen, ämnen av kol och väte, och bränslena vi får ur dem.',
          'Delkapitel 1–3 i Organisk kemi: kolatomen, kolväten, fossila bränslen.'
        ] }
      ] },
      { rubrik: '2. Centralt innehåll', block: [
        { typ: 'lista', punkter: [
          'Kolatomens fyra bindningar och varför det finns miljontals kolföreningar.',
          'Kolets former, som diamant och grafit, och nanoteknik med möjligheter och risker.',
          'Fotosyntes och cellandning, och hur energin omvandlas.',
          'Alkaner, isomerer, alkener och alkyner, och hur kokpunkten beror på kedjans längd.',
          'Polymerer och plast.',
          'Hur fossila bränslen bildas och hur råoljan delas upp.',
          'Fullständig och ofullständig förbränning, katalysatorn och utsläppen.',
          'Biobränslen och när de är bättre för klimatet.'
        ] }
      ] },
      { rubrik: '3. Kärnbegrepp', block: [
        { typ: 'lista', punkter: [
          'organisk kemi, kolförening, summaformel, strukturformel, dubbelbindning, trippelbindning',
          'allotrop, diamant, grafit, grafen, nanoteknik',
          'fotosyntes, cellandning, kemisk energi, glukos',
          'kolväte, alkan, isomerer, alken, alkyn, mättat kolväte, omättat kolväte, additionsreaktion',
          'monomer, polymer, polymerisation, polyeten',
          'fossilt bränsle, ändlig, råolja, fraktionerad destillation, krackning',
          'fullständig förbränning, ofullständig förbränning, kolmonoxid, katalysator, växthuseffekten',
          'biobränsle, förnybar, rötning, biodiesel'
        ] }
      ] }
    ]
  },
  // /INLEDNING

  // Korten: Läsa (titeln i boken är pluggbokens namn), Podd (dimmad tills podden finns), Uppgifter och Färdighetsträning.
  // id:n är nycklarna för det eleven sparat – byt dem aldrig. Adresserna: index.html#repetition-<id>
  repetitionsbocker: [
    { id: 'lasa-organisk-1', titel: 'Läsa', boktitel: 'Kolväten och bränslen', fil: 'innehall/lasa.js' },
    { id: 'podd-organisk-1', titel: 'Podd', fil: 'innehall/podd.js' },
    { id: 'uppgifter-organisk-1', titel: 'Uppgifter', fil: 'innehall/uppgifter.js' },
    { id: 'fardighetstraning-organisk-1', titel: 'Färdighetsträning', fil: 'innehall/fardighetstraning.js' }
  ],

  hjalpmedel: {}
});
