/* 📕 FÖRDJUPNING – ur doc/leveranser/separationsmetoder/Kap1-D8-D-Vattenverk-och-reningsverk-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Naturen och planeringen gör jobbet' },
        { typ: 'text', text: 'Standardtexten visar hur vattenverk och reningsverk kombinerar metoder. Här ser vi hur naturens egna filter används för att göra dricksvatten, hur man planerar en separation i flera steg och vad som händer med slammet.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur *konstgjord infiltration* ger dricksvatten',
          'hur man planerar en separation i flera steg utifrån ämnenas egenskaper',
          'vad som händer med slammet från ett reningsverk'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'infiltration', titel: 'Marken kan rena vattnet',
      block: [
        { typ: 'rubrik', text: 'Vattnet får rinna genom sand och grus' },
        { typ: 'text', text: 'Grundvatten är ofta rent eftersom det har runnit långsamt genom sand och grus. Sandkornen fungerar som ett filter, och bakterier i marken bryter ner föroreningar. Det används i många svenska vattenverk. Vatten från en sjö eller å pumpas upp och sprids över en grusås. Där får det sjunka ner genom marken, och efter några veckor pumpas det upp som grundvatten. Det kallas *konstgjord infiltration*. Vattnet blir renare och får samma jämna temperatur som grundvatten.' }
      ]
    },
    {
      id: 'planera', titel: 'En separation planeras steg för steg',
      block: [
        { typ: 'rubrik', text: 'Börja med egenskaperna' },
        { typ: 'text', text: 'Innan man skiljer en blandning åt tar man reda på hur ämnena skiljer sig. Ett exempel: en blandning av koksalt och stearin, det vax som stearinljus är gjorda av. Koksalt löser sig i vatten men stearin gör det inte. Stearin har lägre densitet än vatten och flyter.' },
        { typ: 'rubrik', text: 'Planen följer egenskaperna' },
        { typ: 'text', text: 'Planen blir då att hälla blandningen i vatten och röra om, så att saltet löser sig. Stearinet flyter upp eller kan filtreras bort, eftersom det inte är löst. Filtratet innehåller saltet, och det tas fram genom indunstning. Varje steg bygger på en egenskap: löslighet, densitet eller kornstorlek, och kokpunkt.' },
        { typ: 'text', text: 'Sådana planeringar är vanliga i laborationer och prov. Det viktiga är att kunna motivera varje steg med en egenskap, och att välja metoder i rätt ordning. Indunstar man till exempel innan man filtrerar, blir stearinet och saltet kvar i samma skål.' }
      ]
    },
    {
      id: 'slam', titel: 'Slammet från reningsverket tas om hand',
      block: [
        { typ: 'rubrik', text: 'Slammet kan bli biogas och gödsel' },
        { typ: 'text', text: 'I reningsverkets bassänger samlas stora mängder slam. Slammet kan rötas, vilket betyder att bakterier bryter ner det utan syre. Då bildas biogas, som kan användas som bränsle till bussar och bilar. Det som blir kvar innehåller fosfor och kan användas som gödsel. Men slammet kan också innehålla metaller och rester av läkemedel. Hur man hanterar det, och varför fosforn är viktig att ta tillvara, tas upp i kapitlet om hållbar utveckling.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att vattenverk och reningsverk kombinerar flera metoder, och att metoden väljs efter ämnenas egenskaper. Det stämmer. Fördjupningen visar att naturen själv kan rena vatten, hur en separation planeras steg för steg och att även slammet tas om hand.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Vid konstgjord infiltration får sjövatten sjunka ner genom en grusås och pumpas upp som rent grundvatten.',
          'En separation planeras utifrån ämnenas egenskaper, och varje steg ska kunna motiveras med en egenskap. Salt och stearin skiljs åt med upplösning, filtrering och indunstning.',
          'Slammet från reningsverket kan rötas till biogas, och resten kan användas som gödsel.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
