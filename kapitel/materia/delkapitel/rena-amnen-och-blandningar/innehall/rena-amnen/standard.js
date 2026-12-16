/* 📘 STANDARD – ur doc/leveranser/rena-amnen-och-blandningar/Kap1-D7-A-Rena-amnen-och-blandningar-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det mesta omkring oss är blandningar' },
        { typ: 'text', text: 'Luften vi andas, vattnet vi dricker och metallen i en tiokrona är alla blandningar av olika ämnen. I vissa blandningar kan man se de olika delarna. I andra är ämnena så jämnt fördelade att blandningen ser ut som ett enda ämne.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad ett *rent ämne* är, och vad ”kemiskt rent” betyder',
          'skillnaden mellan en *blandning* och en kemisk förening, och mellan en *homogen blandning* och en *heterogen blandning*',
          'vad en *legering* är, och varför den ofta är hårdare än metallerna i den'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'rent-amne', titel: 'Ett rent ämne består av ett enda ämne',
      block: [
        { typ: 'rubrik', text: 'Ett rent ämne är ett grundämne eller en kemisk förening' },
        { typ: 'text', text: 'Ett *rent ämne* består av ett enda ämne. Det kan vara ett grundämne, som guld eller kol, eller en kemisk förening, som koksalt, socker eller vatten.' },
        { typ: 'text', text: 'Ett rent grundämne innehåller bara ett atomslag. En ren kemisk förening innehåller flera atomslag som är kemiskt bundna till varandra i bestämda proportioner.' },
        { typ: 'text', text: 'Vatten är alltså ett rent ämne även om varje vattenmolekyl innehåller både väteatomer och syreatomer. Alla vattenmolekyler är uppbyggda på samma sätt.' },
        // [BILD A1: grundämne, kemisk förening och blandning i partikelmodellen, struktur: tre lika stora rutor, grundämne med bara en sorts atomer, kemisk förening med likadana molekyler av två atomslag, blandning med två sorters partiklar om vartannat]
        { typ: 'figur', namn: 'bild', bild: 'img/m7-a1.svg', bredd: 440, hojd: 176, beskrivning: 'Tre rutor: ett grundämne med bara en sorts atomer, en kemisk förening med likadana vattenmolekyler, och en blandning med två sorters partiklar.', bildtext: 'Ett rent ämne är ett grundämne eller en kemisk förening. I en blandning finns flera ämnen som inte är bundna till varandra.' },
        { typ: 'text', text: 'Ett rent ämne kan beskrivas med ett kemiskt tecken eller en kemisk formel. Det har också bestämda egenskaper, till exempel en bestämd smältpunkt och en bestämd densitet vid en viss temperatur.' },
        { typ: 'text', text: 'Helt rena ämnen är ovanliga i naturen. Det mesta omkring oss är blandningar.' },
        { typ: 'rubrik', text: '”Kemiskt rent” betyder något annat än ”rent” i vardagen' },
        { typ: 'text', text: 'I vardagen säger vi att kranvattnet är rent när det går att dricka. Men även klart och rent dricksvatten innehåller små mängder lösta salter och gaser.' },
        { typ: 'text', text: 'Kemiskt sett är kranvatten därför en blandning.' },
        { typ: 'text', text: 'Destillerat vatten är vatten som har renats från bland annat lösta salter. Om det bara innehåller vattenmolekyler är det kemiskt rent.' }
      ]
    },
    {
      id: 'blandning', titel: 'I en blandning behåller ämnena sina egenskaper',
      block: [
        { typ: 'rubrik', text: 'Ämnena i en blandning är inte bundna till varandra' },
        { typ: 'text', text: 'En *blandning* består av två eller flera ämnen som inte har reagerat med varandra och bildat ett nytt ämne. Varje ämne behåller sina karakteristiska egenskaper.' },
        { typ: 'text', text: 'När järnfilspån blandas med svavelpulver finns både järnet och svavlet kvar. Järnet är fortfarande magnetiskt och kan dras ut ur blandningen med en magnet.' },
        { typ: 'text', text: 'När järn och svavel reagerar med varandra bildas däremot järnsulfid. Det är en kemisk förening med andra egenskaper än både järn och svavel. Då går det inte längre att dra ut järnet med en magnet.' },
        { typ: 'text', text: 'Ämnena i en blandning kan skiljas åt utan att någon kemisk reaktion behöver ske. Hur det går till behandlas i delkapitlet om separationsmetoder.' },
        { typ: 'rubrik', text: 'En homogen blandning ser likadan ut överallt' },
        { typ: 'text', text: 'I en *homogen blandning* är ämnena jämnt fördelade. Blandningen ser likadan ut överallt och det går inte att urskilja de olika ämnena, ens med ett vanligt mikroskop.' },
        { typ: 'text', text: 'Saltvatten och kranvatten är exempel på homogena blandningar.' },
        { typ: 'text', text: 'Även luft är en homogen blandning. Torr luft består av ungefär 78 % kvävgas, 21 % syrgas, knappt 1 % argon och 0,04 % koldioxid. Dessutom finns små mängder av andra gaser.' },
        { typ: 'rubrik', text: 'I en heterogen blandning syns de olika delarna' },
        { typ: 'text', text: 'I en *heterogen blandning* är ämnena ojämnt fördelade. De olika delarna går att urskilja med ögat eller med hjälp av ett mikroskop.' },
        { typ: 'text', text: 'Sand och vatten är en heterogen blandning. Detsamma gäller olja och vatten, där oljan lägger sig i ett eget lager ovanpå vattnet.' },
        { typ: 'text', text: 'Bergarten granit är också en heterogen blandning. I graniten syns korn av olika mineral med olika färger och utseenden.' },
        // [BILD A2: indelningen av ämnen, struktur: två kolumner med punkter under varandra. Rena ämnen: grundämnen (guld, kol), kemiska föreningar (koksalt, socker, vatten). Blandningar: homogena (saltvatten, kranvatten, luft, mässing), heterogena (sand och vatten, olja och vatten, granit)]
        { typ: 'figur', namn: 'bild', bild: 'img/m7-a2.svg', bredd: 440, hojd: 172, beskrivning: 'Indelning av ämnen: rena ämnen delas in i grundämnen och kemiska föreningar, blandningar i homogena och heterogena, med exempel på varje.', bildtext: 'Rena ämnen är grundämnen eller kemiska föreningar. Blandningar är homogena eller heterogena.' }
      ]
    },
    {
      id: 'legering', titel: 'En legering är en blandning av metaller',
      block: [
        { typ: 'rubrik', text: 'Metaller kan blandas till legeringar' },
        { typ: 'text', text: 'En *legering* är en blandning av en metall och ett eller flera andra ämnen, oftast andra metaller. Många legeringar är homogena blandningar. En legering är ingen kemisk förening.' },
        { typ: 'text', text: 'Legeringar tillverkas ofta genom att metaller smälts, blandas och sedan får stelna tillsammans.' },
        { typ: 'text', text: 'Brons består av koppar och tenn, ofta ungefär 88 % koppar och 12 % tenn. Mässing består av koppar och zink.' },
        { typ: 'text', text: 'Rostfritt stål består till största delen av järn. En vanlig sorts rostfritt stål innehåller ungefär 18 % krom och 8 % nickel.' },
        { typ: 'text', text: 'Den svenska tiokronan är tillverkad av en legering som innehåller 89 % koppar. Resten är aluminium, zink och tenn.' },
        { typ: 'text', text: 'Även guldsmycken är ofta tillverkade av legeringar. Guldhalten anges i *karat*. Ett smycke av 18 karat guld innehåller 75 % guld.' },
        { typ: 'rubrik', text: 'En legering kan ha andra egenskaper än metallerna den består av' },
        { typ: 'text', text: 'En legering är ofta hårdare än de rena metaller som ingår i den.' },
        { typ: 'text', text: 'I en ren metall kan lagren av positiva metalljoner glida förbi varandra när metallen böjs. I en legering ingår olika atomslag med olika stora atomer. Det gör att lagren får svårare att glida förbi varandra. Därför är brons hårdare än ren koppar.' },
        // [BILD A3: ren metall och legering, struktur, jämförelse: till vänster koppar, lika stora metalljoner i raka lager med en pil som visar att ett lager kan glida, till höger brons, där några större tennatomer sitter i lagren och en pil som stoppas vid dem]
        { typ: 'figur', namn: 'bild', bild: 'img/m7-a3.svg', bredd: 440, hojd: 182, beskrivning: 'Till vänster koppar, där lager av lika stora metalljoner kan glida. Till höger brons, där större tennatomer hindrar lagren från att glida.', bildtext: 'De större tennatomerna hindrar lagren från att glida. Därför är brons hårdare än koppar.' },
        { typ: 'text', text: 'Legeringar kan också få andra användbara egenskaper. Kromet i rostfritt stål gör att det bildas ett tunt skyddande skikt på ytan som gör att stålet inte rostar lika lätt.' },
        { typ: 'text', text: 'Människan har tillverkat legeringar i tusentals år. Brons var så betydelsefullt för tillverkningen av verktyg och andra föremål att en hel tidsperiod, bronsåldern, har fått sitt namn efter legeringen.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Ett rent ämne är ett grundämne eller en kemisk förening. Det kan beskrivas med ett tecken eller en formel och har bestämda egenskaper.',
          'Kranvatten är rent att dricka men kemiskt sett en blandning. Destillerat vatten är kemiskt rent.',
          'I en blandning har ämnena inte reagerat och behåller sina egenskaper. Järnet i en blandning med svavel kan dras ut med en magnet, men inte järnet i järnsulfid.',
          'En homogen blandning ser likadan ut överallt, som saltvatten och luft. I en heterogen blandning syns delarna, som i granit.',
          'En legering är en blandning av en metall och andra ämnen, oftast metaller. Den är ofta hårdare än metallerna i den, eftersom atomer av olika storlek hindrar lagren från att glida.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
