/* Plugg inför slutprov, Hållbar utveckling och kretslopp, tema II: Kretslopp och miljöproblem. Skriven av verktyg/plugg-temasidor.js – ändra inte
 * här: ändra källan (doc/leveranser/plugg/) eller verktyget och kör det igen.
 * Temasidan byggs som Samhällsbokens Inför slutprovet (arbetsordern Plugg-Materia 2026-12-23): bara fristående böcker
 * (nivaer: [], flikar: false), korten överst och inledningen under dem. Motorn är js/bok-plugg/ (Samhällsbokens
 * bokskal, js/bok-plugg/KALLA.md); fälten beskrivs i js/bok-plugg/README.md (Fristående böcker). */
Bok.delkapitel({
  id: 'kemi-plugg-hu-2',   // nyckeln för det eleven sparat – byt det aldrig
  amne: 'Kemi',
  smulor: [{ text: 'Kemi', href: '../../../../index.html' },
           { text: 'Plugg inför slutprov', href: '../../index.html' },
           { text: 'Hållbar utveckling och kretslopp', href: '../index.html' }],
  nummer: 2,   // temats nummer på kapitelsidan (I, II), inte i hela Plugg
  titel: 'Kretslopp och miljöproblem',
  undertitel: null,
  overrad: 'Kemi · Plugg inför slutprov · Hållbar utveckling och kretslopp',
  nivaer: [],
  flikar: false,

  // INLEDNING – ur doc/leveranser/plugg/Plugg-HU-temasidor-v1.md, ordagrant. Motorn ritar den direkt efter korten.
  inledning: {
    delar: [
      { rubrik: '1. Beskrivning av området', block: [
        { typ: 'lista', punkter: [
          'Naturens kretslopp och de miljöproblem som uppstår när människan rubbar dem, förklarade med de sex principerna.',
          'Delkapitel 3–4 i Hållbar utveckling och kretslopp: kretslopp och miljöproblem.'
        ] }
      ] },
      { rubrik: '2. Centralt innehåll', block: [
        { typ: 'lista', punkter: [
          'Vattnets kretslopp, förklarat med partikelmodellen och densitet.',
          'Kolets korta och långa kretslopp, och varför förbränning av fossila bränslen ökar halten koldioxid.',
          'Kvävets kretslopp och bakteriernas roll, och hur konstgödsel och förbränning har ändrat det.',
          'Fosforns kretslopp, och varför fosforn är en ändlig resurs som är svår att få tillbaka.',
          'Den naturliga och den förstärkta växthuseffekten, jordens energibalans och hur klimatpåverkan kan minska.',
          'Ozonskiktet, freonerna och Montrealprotokollet, och marknära ozon.',
          'Övergödning, syrebrist och reningsverkets roll.',
          'Tungmetaller och radon, och hur de sprids och skadar.',
          'Plast och mikroplast, tillsatser och skillnaden mellan biobaserad och nedbrytbar plast.',
          'Cirkulär ekonomi, avfallstrappan, återvinning och livscykelanalys.'
        ] }
      ] },
      { rubrik: '3. Kärnbegrepp', block: [
        { typ: 'lista', punkter: [
          'nederbörd, ytvatten, avdunstning, kondensation, vattenånga, rörelseenergi, densitet',
          'kollager, kolets korta kretslopp, kolets långa kretslopp, nedbrytare, fossilt bränsle, biobränsle',
          'kvävefixering, ammonium, nitrat, nitrifikation, denitrifikation, konstgödsel, kväveoxid, våtmark',
          'fosfat, mineralnäringsämne, sediment, fosfatmalm, kemisk fällning, slam',
          'värmestrålning, återstrålning, energibalans, naturlig växthuseffekt, förstärkt växthuseffekt, metan, lustgas, permafrost, självförstärkning, kolsänka, CCS',
          'ozon, stratosfären, ozonskiktet, UV-strålning, katalysator, ozonhålet, Montrealprotokollet, marknära ozon',
          'algblomning, syrebrist, död botten, sänka, kantzon, biogas, rötslam',
          'tungmetall, metylkvicksilver, biomagnifikation, radon',
          'mikroplast, tillsats, mjukgörare, flamskyddsmedel, bioplast, biobaserad plast, nedbrytbar plast',
          'linjär ekonomi, cirkulär ekonomi, avfallstrappan, materialåtervinning, energiåtervinning, deponering, livscykelanalys, koldioxidekvivalent'
        ] }
      ] }
    ]
  },
  // /INLEDNING

  // Korten: Läsa (titeln i boken är temats namn, boktitel), Podd när den finns, Uppgifter och NP-uppgifter.
  // id:n är nycklarna för det eleven sparat – byt dem aldrig. Adresserna: index.html#repetition-<id>
  repetitionsbocker: [
    { id: 'plugg-hu-2', titel: 'Läsa', boktitel: 'Kretslopp och miljöproblem', fil: 'innehall/repetition.js' },
    { id: 'ova-hu-2', titel: 'Uppgifter', fil: 'innehall/ovningar.js' },
    { id: 'np-hu-2', titel: 'NP-uppgifter', fil: 'innehall/nationella-prov.js' }
  ],

  hjalpmedel: {}
});
