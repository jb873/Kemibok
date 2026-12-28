/* 📕 FÖRDJUPNING – ur doc/leveranser/grundamnen-molekyler/Kap1-D3-A-Grundamnen-molekyler-foreningar-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Ett grundämne är inte alltid ett enda ämne' },
        { typ: 'text', text: 'Standardtexten säger att ett grundämne består av ett atomslag. Det stämmer, men samma atomslag kan bygga upp flera olika ämnen. Här ser vi också varför läroböcker skriver ”ungefär 90 grundämnen” i stället för ett exakt tal.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'att ett grundämne kan finnas i flera former, som syrgas och *ozon*',
          'varför antalet grundämnen i naturen inte är ett exakt tal'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'flera-former', titel: 'Ett grundämne kan finnas i flera former',
      block: [
        { typ: 'rubrik', text: 'Syrgas och ozon är båda syre' },
        { typ: 'text', text: 'Syret i luften finns nästan bara som syrgas, \\(\\ce{O2}\\)⁠. Men syreatomer kan också sitta ihop tre och tre, som \\(\\ce{O3}\\)⁠. Det ämnet heter ozon. Ozon består bara av syreatomer och är alltså också grundämnet syre, men det är ett annat ämne än syrgas, med andra egenskaper. Syrgas saknar lukt och behövs för att vi ska kunna andas. Ozon luktar skarpt och är giftigt att andas in.' },
        { typ: 'text', text: 'Högt upp i atmosfären finns ett lager med ozon. Det tar upp en stor del av solens ultravioletta strålning, som annars skulle skada växter och djur på jorden.' },
        { typ: 'rubrik', text: 'Kol har också flera former' },
        { typ: 'text', text: 'Kol är ett annat exempel. Grafit, som finns i blyertspennor, och diamant, världens hårdaste naturliga ämne, består båda bara av kolatomer. Det som skiljer dem är hur atomerna sitter ihop. Kolets former får du läsa mer om i kapitlet om organisk kemi.' },
        { typ: 'rubrik', text: 'Grundämne betyder atomslag, inte ett bestämt ämne' },
        { typ: 'text', text: 'När standardtexten säger att syre är ett grundämne betyder det att ämnet bara innehåller ett atomslag. Det säger inte hur atomerna sitter ihop. Därför kan ett och samma grundämne finnas som flera olika ämnen. Formen kallas en *modifikation*, och syrgas och ozon är två modifikationer av syre.' }
      ]
    },
    {
      id: 'nittio', titel: 'Varför ”ungefär 90” grundämnen?',
      block: [
        { typ: 'rubrik', text: 'Det beror på hur man räknar' },
        { typ: 'text', text: 'Forskarna känner till 118 grundämnen. Men många av dem har bara gjorts i laboratorier, några få atomer i taget, och de sönderfaller på en bråkdel av en sekund. De finns inte i naturen.' },
        { typ: 'text', text: 'Av grundämnena med atomnummer 1 till 92, alltså från väte till uran, finns nästan alla i naturen. Men två av dem, teknetium och prometium, har bara instabila isotoper och finns nästan inte alls. Några av grundämnena med störst atommassa efter uran bildas i mycket små mängder i uranmalm. Beroende på om man räknar med sådana spår eller inte blir svaret mellan ungefär 90 och 94. Därför står det ”ungefär 90” i boken.' },
        { typ: 'rubrik', text: 'Ett exakt tal behövs inte' },
        { typ: 'text', text: 'Det viktiga för kemin är att ett litet antal grundämnen, i olika kombinationer, bygger upp alla de miljontals ämnen som finns omkring oss. Om det är 90 eller 94 ändrar ingenting i den tanken.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Ett grundämne kan finnas i flera former. Syrgas, \\(\\ce{O2}\\)⁠, och ozon, \\(\\ce{O3}\\)⁠, är båda syre men olika ämnen. Grafit och diamant är båda kol.',
          'Forskarna känner till 118 grundämnen, men bara ungefär 90 till 94 finns i naturen. Resten har gjorts i laboratorier och sönderfaller snabbt.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
