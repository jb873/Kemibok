/* Plugg inför slutprov, Hållbar utveckling och kretslopp, tema I: Hållbar utveckling och de sex principerna. Skriven av verktyg/plugg-temasidor.js – ändra inte
 * här: ändra källan (doc/leveranser/plugg/) eller verktyget och kör det igen.
 * Temasidan byggs som Samhällsbokens Inför slutprovet (arbetsordern Plugg-Materia 2026-12-23): bara fristående böcker
 * (nivaer: [], flikar: false), korten överst och inledningen under dem. Motorn är js/bok-plugg/ (Samhällsbokens
 * bokskal, js/bok-plugg/KALLA.md); fälten beskrivs i js/bok-plugg/README.md (Fristående böcker). */
Bok.delkapitel({
  id: 'kemi-plugg-hu-1',   // nyckeln för det eleven sparat – byt det aldrig
  amne: 'Kemi',
  smulor: [{ text: 'Kemi', href: '../../../../index.html' },
           { text: 'Plugg inför slutprov', href: '../../index.html' },
           { text: 'Hållbar utveckling och kretslopp', href: '../index.html' }],
  nummer: 1,   // temats nummer på kapitelsidan (I, II), inte i hela Plugg
  titel: 'Hållbar utveckling och de sex principerna',
  undertitel: null,
  overrad: 'Kemi · Plugg inför slutprov · Hållbar utveckling och kretslopp',
  nivaer: [],
  flikar: false,

  // INLEDNING – ur doc/leveranser/plugg/Plugg-HU-temasidor-v1.md, ordagrant. Motorn ritar den direkt efter korten.
  inledning: {
    delar: [
      { rubrik: '1. Beskrivning av området', block: [
        { typ: 'lista', punkter: [
          'Vad hållbar utveckling är, och de sex principer som hjälper oss att analysera miljöproblem.',
          'Delkapitel 1–2 i Hållbar utveckling och kretslopp: hållbar utveckling och de sex principerna.'
        ] }
      ] },
      { rubrik: '2. Centralt innehåll', block: [
        { typ: 'lista', punkter: [
          'Hållbar utveckling och dess ekologiska, ekonomiska och sociala dimension, med mobiltelefonen som exempel.',
          'Agenda 2030 och de globala målen, och hur kemin hänger ihop med dem.',
          'Försiktighetsprincipen, och vad asbest, freoner, DDT och PFAS visar.',
          'Förnybara och ändliga resurser, och varför utspridda ämnen är svåra att återvinna.',
          'Hur ämnen sprids med luft, vatten, mark och levande organismer, och genom diffusion.',
          'Halt, utspädning och bioackumulation.',
          'Nedbrytningstid, fördröjda effekter, tröskeleffekter och återhämtning.',
          'Tillförsel och bortförsel, dynamisk jämvikt och buffertverkan.',
          'Hur ämnens egenskaper avgör var de hamnar och hur länge de finns kvar.'
        ] }
      ] },
      { rubrik: '3. Kärnbegrepp', block: [
        { typ: 'lista', punkter: [
          'hållbar utveckling, ekologisk hållbarhet, ekonomisk hållbarhet, social hållbarhet, naturresurs, biologisk mångfald',
          'Agenda 2030, globalt mål',
          'försiktighetsprincipen, försiktighetsåtgärd, miljöbalken, freon, DDT, näringskedja, PFAS',
          'resurs, förnybar resurs, ändlig resurs, biomassa, grundvatten, materiaprincipen, återvinning',
          'spridning, utsläppskälla, diffusion, koncentration',
          'halt, procent, promille, ppm, milligram per liter, utspädning, bioackumulation',
          'tid, nedbrytningstid, persistent, exponering, fördröjd effekt, tröskeleffekt, återhämtningstid',
          'jämvikt, kretslopp, tillförsel, bortförsel, dynamisk jämvikt, buffertverkan',
          'egenskaper, vattenlöslighet, fettlöslighet, flyktighet, partikelstorlek, reaktivitet, giftighet, nedbrytbarhet, PCB'
        ] }
      ] }
    ]
  },
  // /INLEDNING

  // Korten: Läsa (titeln i boken är temats namn, boktitel), Podd när den finns, Uppgifter och NP-uppgifter.
  // id:n är nycklarna för det eleven sparat – byt dem aldrig. Adresserna: index.html#repetition-<id>
  repetitionsbocker: [
    { id: 'plugg-hu-1', titel: 'Läsa', boktitel: 'Hållbar utveckling och de sex principerna', fil: 'innehall/repetition.js' },
    { id: 'ova-hu-1', titel: 'Uppgifter', fil: 'innehall/ovningar.js' },
    { id: 'np-hu-1', titel: 'NP-uppgifter', fil: 'innehall/nationella-prov.js' }
  ],

  hjalpmedel: {}
});
