/* 📕 FÖRDJUPNING – ur doc/leveranser/fossila-branslen/Kap2-D3-B-Olja-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Samma sönderdelning sker i berget och i raffinaderiet' },
        { typ: 'text', text: 'Standardtexten beskriver hur råoljan delas upp i fraktioner och hur krackning gör korta kedjor av långa. Här ser vi att naturen krackar olja på samma sätt, att en fraktion aldrig blir ett rent ämne och att krackningen ger mycket mer än bensin.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad *oljefönstret* är, och varför olja på stort djup blir gas',
          'varför en fraktion är en blandning, och vad *oktantal* mäter',
          'hur krackning kan skrivas som en reaktionsformel, och varför den är källan till plastens eten'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'oljefonstret', titel: 'Oljefönstret har både ett golv och ett tak',
      block: [
        { typ: 'rubrik', text: 'För kallt eller för varmt ger ingen olja' },
        { typ: 'text', text: 'I texten om hur fossila bränslen bildades stod det att olja bildas mellan ungefär 60 och 120 °C och att det blir mer gas när det är varmare. Intervallet kallas *oljefönstret*, och båda kanterna beror på samma sak.' },
        { typ: 'text', text: 'Under ungefär 60 °C är det för kallt. Kerogenet bryts inte ner till mindre molekyler, och materialet blir kvar som kerogen. Det är vad oljeskiffer är.' },
        { typ: 'text', text: 'Över ungefär 120 °C är det för varmt. Då bryts inte bara kerogenet ner, utan även oljemolekylerna som redan har bildats. Långa kedjor slås sönder till allt kortare, och till slut återstår mest metan.' },
        { typ: 'rubrik', text: 'Djup olja blir gas' },
        { typ: 'text', text: 'Det är alltså samma process som i ett raffinaderi. Krackningen i Standardtexten är just det som händer med olja som hamnar för djupt, fast långsammare och utan katalysator. Ungefär två till fyra kilometers djup ger olja. Djupare än så ger gas. Naturgas på stort djup är alltså ofta olja som har gått för långt.' }
      ]
    },
    {
      id: 'blandningar', titel: 'Fraktionerna är fortfarande blandningar',
      block: [
        { typ: 'rubrik', text: 'En fraktion är en grupp ämnen' },
        { typ: 'text', text: 'Standardtexten kan ge intrycket att man till slut får rena ämnen ut ur tornet. Det gör man inte. En fraktion är en grupp ämnen med ungefär samma kokpunkt. Bensin är inte en molekyl. Den är allt som kokar mellan ungefär 40 och 200 °C, hundratals olika kolväten med fem till tio kolatomer, raka, grenade och ringformade.' },
        { typ: 'text', text: 'Ordet bensin är därför inte ett kemiskt namn utan en beskrivning av vad en blandning ska klara. Två tankar bensin från olika länder kan ha olika kemisk sammansättning och ändå vara samma vara.' },
        { typ: 'rubrik', text: 'Oktantalet mäter hur bensinen tål tryck' },
        { typ: 'text', text: 'Den viktigaste egenskapen för bensin kallas *oktantal*. Det mäter hur väl bränslet motstår att självantända när det pressas ihop i motorn. Grenade kolväten klarar det bättre än raka, och därför blandar raffinaderiet medvetet in grenade kolväten. Det är en följd av det du läste om isomerer i delkapitlet om kolväten: samma summaformel kan ge olika egenskaper.' }
      ]
    },
    {
      id: 'eten', titel: 'Krackning ger inte bara bensin',
      block: [
        { typ: 'rubrik', text: 'Krackningen som reaktionsformel' },
        { typ: 'text', text: 'När en lång kedja slås sönder finns det inte tillräckligt med väte för att alla bitar ska bli mättade alkaner. Några bitar får en dubbelbindning. Krackning av hexadekan, med sexton kolatomer, kan till exempel ge hexan, eten och okten:' },
        { typ: 'text', text: '\\[\\ce{C16H34 -> C6H14 + C2H4 + C8H16}\\]' },
        { typ: 'text', text: 'Räkna atomerna. Till vänster finns 16 kolatomer och 34 väteatomer. Till höger finns 6 + 2 + 8 = 16 kolatomer och 14 + 4 + 16 = 34 väteatomer. Hexan är mättat. Eten och okten är omättade, och det är där väteatomerna fattas.' },
        { typ: 'rubrik', text: 'Ångkrackning görs för etenens skull' },
        { typ: 'text', text: 'Krackning ger därför stora mängder eten och propen. De är råvaran till plastindustrin. I ångkrackning hettas kolväten upp med vattenånga till över 800 °C, just för att få ut så mycket alkener som möjligt. Den processen är i dag världens största källa till eten.' },
        { typ: 'text', text: 'Polymererna i delkapitlet om kolväten byggdes av omättade molekyler, eftersom bara de kan öppna sin dubbelbindning. De omättade molekylerna finns i stor skala just för att vi krackar olja och naturgas.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att destillationen delar upp råoljan efter kokpunkt och att krackning ger mer bensin. Det stämmer. Fördjupningen visar att naturen krackar olja på samma sätt djupt nere i berget, att destillationen bara sorterar efter en egenskap och därför aldrig ger rena ämnen, och att krackningen är grunden för nästan all plast.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Olja bildas i oljefönstret, mellan ungefär 60 och 120 °C. Djupare och varmare krackas oljan till gas.',
          'En fraktion är en blandning av ämnen med ungefär samma kokpunkt. Oktantalet mäter hur väl bensin tål att pressas ihop utan att självantända.',
          'Vid krackning blir långa mättade kolväten kortare, och en del av dem omättade: \\(\\ce{C16H34}\\) kan bli \\(\\ce{C6H14}\\), \\(\\ce{C2H4}\\) och \\(\\ce{C8H16}\\).',
          'Ångkrackning är världens största källa till eten, råvaran till polyeten.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
