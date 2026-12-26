/* Plugg inför slutprov, Organisk kemi, tema 3: Kolväten och bränslen. Skriven av verktyg/plugg-temasidor.js – ändra inte
 * här: ändra källan (doc/leveranser/plugg/) eller verktyget och kör det igen.
 * Temasidan byggs som Samhällsbokens Inför slutprovet (arbetsordern Plugg-Materia 2026-12-23): bara fristående böcker
 * (nivaer: [], flikar: false), korten överst och inledningen under dem. Motorn är js/bok-plugg/ (Samhällsbokens
 * bokskal, js/bok-plugg/KALLA.md); fälten beskrivs i js/bok-plugg/README.md (Fristående böcker). */
Bok.delkapitel({
  id: 'kemi-plugg-organisk-1',   // nyckeln för det eleven sparat – byt det aldrig
  amne: 'Kemi',
  smulor: [{ text: 'Kemi', href: '../../../../index.html' },
           { text: 'Plugg inför slutprov', href: '../../index.html' },
           { text: 'Organisk kemi', href: '../index.html' }],
  nummer: 1,   // temats nummer på kapitelsidan (I, II), inte i hela Plugg
  titel: 'Kolväten och bränslen',
  undertitel: null,
  overrad: 'Kemi · Plugg inför slutprov · Organisk kemi',
  nivaer: [],
  flikar: false,

  // INLEDNING – ur doc/leveranser/plugg/Plugg-Organisk-temasidor-v1.md, ordagrant. Motorn ritar den direkt efter korten.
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

  // Korten: Läsa (titeln i boken är temats namn, boktitel), Podd när den finns, Uppgifter och NP-uppgifter.
  // id:n är nycklarna för det eleven sparat – byt dem aldrig. Adresserna: index.html#repetition-<id>
  repetitionsbocker: [
    { id: 'plugg-organisk-1', titel: 'Läsa', boktitel: 'Kolväten och bränslen', fil: 'innehall/repetition.js' },
    { id: 'ova-organisk-1', titel: 'Uppgifter', fil: 'innehall/ovningar.js' },
    { id: 'np-organisk-1', titel: 'NP-uppgifter', fil: 'innehall/nationella-prov.js' }
  ],

  hjalpmedel: {}
});
