/* 📕 FÖRDJUPNING – ur doc/leveranser/rena-amnen-och-blandningar/Kap1-D7-A-Rena-amnen-och-blandningar-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Renhet kan mätas och anges' },
        { typ: 'text', text: 'Standardtexten visar att legeringar ofta är hårdare än metallerna i dem och att rena ämnen är ovanliga. Här ser vi att legeringar också kan smälta lättare, hur man anger hur rent ett ämne är, och hur luften kan delas upp i sina gaser.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'varför en legering ofta smälter vid lägre temperatur än metallerna i den',
          'hur renhet anges i procent och i karat',
          'hur luft kan delas upp i kväve, argon och syre'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'smaltpunkt', titel: 'En legering smälter ofta vid lägre temperatur',
      block: [
        { typ: 'rubrik', text: 'Mönstret störs' },
        { typ: 'text', text: 'I en ren metall sitter alla metalljoner i ett regelbundet mönster. När andra atomer blandas in störs mönstret, och det krävs ofta mindre energi för att få partiklarna att lämna sina platser. Därför smälter många legeringar vid lägre temperatur än metallerna de är gjorda av.' },
        { typ: 'text', text: 'Det används när man löder. Lod är en legering som ska smälta lätt och sedan stelna och binda ihop två metalldelar. Förr innehöll lod bly, men sedan 2006 är lod i elektronik blyfritt inom EU. Det är oftast tenn med lite silver och koppar, och det smälter vid ungefär 217 °C. Rent tenn smälter vid 232 °C.' },
        { typ: 'text', text: 'En legering smälter dessutom ofta inte vid en bestämd temperatur, utan under ett temperaturintervall. Det är en av skillnaderna mot ett rent ämne.' }
      ]
    },
    {
      id: 'renhet', titel: 'Renhet anges i procent',
      block: [
        { typ: 'rubrik', text: 'Inget ämne är helt rent' },
        { typ: 'text', text: 'I praktiken går det inte att få ett ämne helt rent. Det finns alltid spår av andra ämnen. Därför anger man hur rent det är. En burk kemikalier kan vara märkt 99,9 %, vilket betyder att 0,1 % är andra ämnen.' },
        { typ: 'rubrik', text: 'Karat anger andelen guld' },
        { typ: 'text', text: 'För guld används karat. 24 karat är rent guld, och varje karat är en tjugofjärdedel. 18 karat är därför 18 av 24 delar, alltså 75 % guld, och 14 karat är ungefär 58 % guld. Ett smycke av 24 karat är mjukt och böjs lätt. De andra metallerna i 18 karat guld gör smycket hårdare, av samma skäl som brons är hårdare än koppar.' }
      ]
    },
    {
      id: 'luft', titel: 'Luft kan delas upp i sina gaser',
      block: [
        { typ: 'rubrik', text: 'Gaserna har olika kokpunkt' },
        { typ: 'text', text: 'Luft är en homogen blandning, men gaserna i den har olika kokpunkt: kväve −196 °C, argon −186 °C och syre −183 °C. Om luft kyls tills den blir flytande och sedan värms långsamt kokar gaserna bort en i taget. På så sätt tillverkas den syrgas som används på sjukhus och den argon som används vid svetsning. Metoden bygger på destillation, som du läser om i delkapitlet om separationsmetoder.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att legeringar ofta är hårdare och att rena ämnen är ovanliga. Det stämmer. Fördjupningen visar att legeringar också kan smälta lägre, att renhet anges i procent, och att även en homogen blandning som luft kan delas upp.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'När andra atomer blandas in i en metall störs mönstret, och legeringen smälter ofta vid lägre temperatur. Blyfritt lod smälter vid ungefär 217 °C.',
          'Inget ämne är helt rent. Renheten anges i procent, för guld i karat: 24 karat är rent guld och 18 karat är 75 %.',
          'Luftens gaser har olika kokpunkt. När flytande luft värms långsamt kokar kväve, argon och syre bort en i taget.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
