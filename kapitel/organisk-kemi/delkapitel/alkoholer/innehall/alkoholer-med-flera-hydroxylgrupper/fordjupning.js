/* 📕 FÖRDJUPNING – ur doc/leveranser/alkoholer/Kap2-D4-C-Alkoholer-med-flera-hydroxylgrupper-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Partiklarna, vattnet och syret' },
        { typ: 'text', text: 'Standardtexten säger att glykolen kommer i vägen för iskristallen, att glycerol håller kvar vatten och att nitroglycerin kan sönderfalla explosionsartat. Här ser vi att det inte är glykolen i sig som sänker fryspunkten, att glycerol också tar vatten från sin omgivning och varför nitroglycerinet inte behöver någon luft för att explodera.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'varför antalet partiklar i lösningen avgör fryspunkten, och vad *kolligativa egenskaper|kolligativ egenskap* är',
          'vad *hygroskopisk* betyder, och varför glycerol kan konservera',
          'hur nitroglycerinet sönderfaller, och varför det bara behöver en stöt'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'partiklar', titel: 'Antalet partiklar avgör fryspunkten',
      block: [
        { typ: 'rubrik', text: 'Det är inte glykolen i sig' },
        { typ: 'text', text: 'I delkapitlet om ämnens egenskaper såg du i Fördjupningen att alla lösta ämnen sänker fryspunkten. Salt gör det, socker gör det, och glykol gör det. Det överraskande är att det inte spelar någon roll vilket ämne som har lösts. Hur mycket fryspunkten sjunker beror bara på hur många partiklar som finns i lösningen. En sockermolekyl och en glykolmolekyl sänker fryspunkten lika mycket.' },
        { typ: 'text', text: 'Egenskaper som bara beror på antalet partiklar kallas *kolligativa egenskaper|kolligativ egenskap*. Fryspunktsnedsättningen är en sådan, och kokpunktshöjningen en annan. Det är därför glykolblandningen både fryser vid lägre och kokar vid högre temperatur.' },
        { typ: 'rubrik', text: 'Salt räknas dubbelt' },
        { typ: 'text', text: 'Salt är extra effektivt. När natriumklorid löser sig delar den upp sig i två joner, en natriumjon och en kloridjon. Varje formelenhet NaCl blir alltså två partiklar och sänker fryspunkten dubbelt så mycket som en molekyl som håller ihop.' },
        { typ: 'text', text: 'Att bilens kylare innehåller glykol och inte socker eller salt har alltså praktiska skäl. Glykol är flytande, blir inte klibbigt som socker och fräter inte på metallen som salt gör.' }
      ]
    },
    {
      id: 'hygroskopisk', titel: 'Glycerol drar vatten ur sin omgivning',
      block: [
        { typ: 'rubrik', text: 'Glycerol tar vatten' },
        { typ: 'text', text: 'Ett ämne som drar till sig vatten ur omgivningen kallas *hygroskopisk*. Glycerol är ett av de mest hygroskopiska ämnen som är ofarliga nog att användas i mat och på huden. Det betyder att glycerol inte bara behåller vatten som redan finns. Den tar vatten från det som finns omkring den. I en hudkräm drar glycerolen fukt ur luften och håller den vid hudens yta. Ren glycerol på huden torkar däremot ut den, eftersom den då drar mer vatten än den ger.' },
        { typ: 'rubrik', text: 'Glycerol konserverar' },
        { typ: 'text', text: 'Samma egenskap gör glycerol konserverande. En bakterie som hamnar i en tillräckligt koncentrerad glycerollösning förlorar sitt vatten till omgivningen och kan inte föröka sig. Det är samma princip som gör att honung och sylt håller sig. Vattnet är inte borta, men det är bundet.' }
      ]
    },
    {
      id: 'nitroglycerin', titel: 'Nitroglycerinet bär sitt eget syre',
      block: [
        { typ: 'rubrik', text: 'Molekylen innehåller allt som behövs' },
        { typ: 'text', text: 'Ett vanligt bränsle behöver syre från luften för att brinna. Nitroglycerin behöver det inte. Kol, väte, syre och kväve sitter i samma molekyl, och när den sönderfaller bildas bara gaser:' },
        { typ: 'text', text: '\\[\\ce{4 C3H5(NO3)3 -> 12 CO2 + 10 H2O + 6 N2 + O2}\\]' },
        { typ: 'text', text: 'Räkna atomerna. På båda sidor finns 12 kolatomer, 20 väteatomer, 12 kväveatomer och 36 syreatomer. Det bildas till och med syre över. Eftersom inget syre behöver tas in från luften går reaktionen extremt snabbt, och den kan ske inne i ett borrhål i berget.' },
        { typ: 'rubrik', text: 'Gaserna gör explosionen' },
        { typ: 'text', text: 'En flytande droppe blir på ett ögonblick en stor mängd het gas. Det är gasens snabba utvidgning som spränger sönder berget. En stöt räcker för att starta sönderfallet i rent nitroglycerin. I dynamiten sitter nitroglycerinet fast i kiselgurens porer, och då krävs en tändhatt, en liten laddning som ger den kraftiga stöt som behövs.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att glykolen kommer i vägen för iskristallen, att glycerol binder vatten och att nitroglycerin är mycket energirikt. Allt det stämmer. Fördjupningen visar att fryspunkten beror på antalet partiklar och inte på vilket ämne som lösts, att glycerol tar vatten från sin omgivning och att nitroglycerin har allt syre det behöver i sin egen molekyl.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Fryspunktsnedsättning och kokpunktshöjning beror bara på antalet lösta partiklar. De kallas kolligativa egenskaper. Salt räknas dubbelt, eftersom det blir två joner.',
          'Glycerol är hygroskopisk. Den drar vatten ur sin omgivning och kan därför också konservera.',
          'Nitroglycerin innehåller sitt eget syre. När det sönderfaller bildas bara gaser: koldioxid, vattenånga, kvävgas och syrgas.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
