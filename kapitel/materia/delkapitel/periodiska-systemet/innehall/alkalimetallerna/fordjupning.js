/* 📕 FÖRDJUPNING – ur doc/leveranser/periodiska-systemet/Kap1-D4-C-Alkalimetallerna-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Mönstret i gruppen går att förklara' },
        { typ: 'text', text: 'Standardtexten säger att alkalimetallerna reagerar häftigare ju längre ner i gruppen de står. Här ser vi varför, och vilka andra egenskaper som ändras i samma mönster. Vi ser också hur alkalimetallerna kan kännas igen på färgen de ger en låga.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'varför valenselektronen lämnar atomen lättare längre ner i gruppen',
          'hur smältpunkt och densitet ändras i gruppen',
          'hur ett *flamprov* kan visa vilken alkalimetall ett ämne innehåller'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'nedat', titel: 'Längre ner sitter valenselektronen lösare',
      block: [
        { typ: 'rubrik', text: 'Avståndet till kärnan ökar' },
        { typ: 'text', text: 'Valenselektronen hålls kvar av kärnans positiva laddning. För varje steg nedåt i gruppen har atomen ett skal till. Valenselektronen hamnar längre bort från kärnan, och de inre skalens elektroner ligger emellan och skärmar av kärnans dragningskraft. Därför sitter valenselektronen allt lösare. I en kaliumatom lämnar den atomen mycket lättare än i en litiumatom, och därför reagerar kalium häftigare.' },
        { typ: 'rubrik', text: 'Smältpunkten sjunker' },
        { typ: 'text', text: 'Samma mönster syns i andra egenskaper. Litium smälter vid 181 °C, natrium vid 98 °C, kalium vid 63 °C och rubidium redan vid 39 °C, en varm sommardag. Metallerna blir alltså mjukare och smälter lättare längre ner. Densiteten ökar i stora drag nedåt. Litium, natrium och kalium flyter på vatten, men rubidium har högre densitet än vatten och sjunker.' },
        { typ: 'rubrik', text: 'Längst ner i gruppen' },
        { typ: 'text', text: 'Under rubidium står cesium och francium. Cesium smälter vid knappt 30 °C och reagerar explosionsartat med vatten. Cesiumatomer används i atomur, och sekunden är definierad med hjälp av dem. Francium är så radioaktivt att det aldrig har gått att samla en synlig mängd av det.' }
      ]
    },
    {
      id: 'flamfarger', titel: 'Alkalimetallerna färgar lågan',
      block: [
        { typ: 'rubrik', text: 'Varje alkalimetall har sin färg' },
        { typ: 'text', text: 'Om en förening av en alkalimetall hålls i en låga får lågan en tydlig färg. Litium ger röd låga, natrium gul och kalium violett. Värmen ger elektronerna extra energi, och när de faller tillbaka sänder de ut ljus med en färg som är typisk för atomslaget.' },
        { typ: 'rubrik', text: 'Ett flamprov avslöjar ämnet' },
        { typ: 'text', text: 'Färgen kan användas för att ta reda på vilket atomslag ett ämne innehåller. Det kallas ett *flamprov*. Samma färger ger fyrverkerier deras röda och gula ljus. Flamprov är ett exempel på hur kemister analyserar ämnen utifrån deras egenskaper, som du läser mer om i delkapitlet om ämnens egenskaper.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att alkalimetallerna blir mer reaktiva längre ner i gruppen. Det stämmer. Fördjupningen visar orsaken: valenselektronen ligger längre från kärnan och sitter lösare, och samma mönster syns i smältpunkten.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Längre ner i gruppen ligger valenselektronen längre från kärnan och hålls svagare. Därför ökar reaktiviteten nedåt.',
          'Smältpunkten sjunker nedåt: litium 181 °C, natrium 98 °C, kalium 63 °C, rubidium 39 °C. Rubidium sjunker i vatten, de andra flyter.',
          'Cesium används i atomur. Francium är för radioaktivt för att samlas i synlig mängd.',
          'Litium ger röd låga, natrium gul och kalium violett. Ett flamprov kan visa vilket atomslag ett ämne innehåller.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
