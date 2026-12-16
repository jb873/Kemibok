/* 📗 ENKEL – ur doc/leveranser/rena-amnen-och-blandningar/Kap1-D7-A-Rena-amnen-och-blandningar-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det mesta omkring oss är blandningar' },
        { typ: 'text', text: 'Luften du andas är en blandning av gaser. Vattnet i kranen har små mängder salt i sig. Och tiokronan i plånboken är en blandning av fyra metaller. Nästan allt omkring oss är blandningar. Rena ämnen är ovanliga.' },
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
        { typ: 'rubrik', text: 'Bara ett ämne' },
        { typ: 'text', text: 'Ett *rent ämne* består av ett enda ämne. Det kan vara ett grundämne, till exempel guld eller kol. Då finns det bara ett atomslag. Det kan också vara en kemisk förening, till exempel koksalt, socker eller vatten. Då är flera atomslag bundna till varandra, alltid på samma sätt.' },
        { typ: 'text', text: 'Vatten är ett rent ämne fast det innehåller både väte och syre. Det beror på att alla vattenmolekyler är likadana.' },
        // [BILD A1: grundämne, kemisk förening och blandning i partikelmodellen, struktur: tre lika stora rutor, grundämne med bara en sorts atomer, kemisk förening med likadana molekyler av två atomslag, blandning med två sorters partiklar om vartannat]
        { typ: 'figur', namn: 'bild', bild: 'img/m7-a1.svg', bredd: 440, hojd: 176, beskrivning: 'Tre rutor: ett grundämne med bara en sorts atomer, en kemisk förening med likadana vattenmolekyler, och en blandning med två sorters partiklar.', bildtext: 'Ett ämne, ett ämne, två ämnen.' },
        { typ: 'text', text: 'Ett rent ämne har ett kemiskt tecken eller en formel. Det har också bestämda egenskaper, till exempel en bestämd smältpunkt. Rena ämnen är ovanliga i naturen.' },
        { typ: 'rubrik', text: 'Rent i vardagen och kemiskt rent' },
        { typ: 'text', text: 'Vi säger att kranvatten är rent, eftersom vi kan dricka det. Men det innehåller små mängder salter och gaser. För en kemist är kranvatten därför en blandning. Destillerat vatten innehåller bara vatten. Det är kemiskt rent.' }
      ]
    },
    {
      id: 'blandning', titel: 'I en blandning behåller ämnena sina egenskaper',
      block: [
        { typ: 'rubrik', text: 'Ämnena har inte reagerat' },
        { typ: 'text', text: 'I en *blandning* finns två eller flera ämnen som inte har reagerat med varandra. Varje ämne är kvar och har kvar sina egenskaper.' },
        { typ: 'rubrik', text: 'Järn och svavel' },
        { typ: 'text', text: 'Du har läst om järn och svavel tidigare. Så här skiljer sig en blandning från en kemisk förening:' },
        { typ: 'numrerad', punkter: [
          'Du blandar järnfilspån och svavelpulver. Det är en blandning.',
          'Du håller en magnet över. Järnet fastnar på magneten. Det har kvar sina egenskaper.',
          'Du värmer i stället blandningen. Järn och svavel reagerar och bildar järnsulfid.',
          'Du håller en magnet över järnsulfiden. Ingenting fastnar. Det har blivit ett nytt ämne med nya egenskaper.'
        ] },
        { typ: 'text', text: 'En blandning kan alltså delas upp utan en kemisk reaktion. Hur det går till lär du dig i delkapitlet om separationsmetoder.' },
        { typ: 'rubrik', text: 'Homogen: ser likadan ut överallt' },
        { typ: 'text', text: 'I en *homogen blandning* är ämnena helt jämnt fördelade. Du kan inte se de olika ämnena, inte ens i mikroskop. Saltvatten och kranvatten är homogena blandningar.' },
        { typ: 'text', text: 'Luft är också en homogen blandning. Den är ungefär 78 % kvävgas och 21 % syrgas. Resten är mest argon och lite koldioxid.' },
        { typ: 'rubrik', text: 'Heterogen: du ser delarna' },
        { typ: 'text', text: 'I en *heterogen blandning* kan du se de olika delarna. Sand i vatten är en heterogen blandning. Olja och vatten också, för oljan lägger sig överst. I en sten av granit ser du korn i olika färger. Det är olika mineral.' },
        // [BILD A2: indelningen av ämnen, struktur: två kolumner med punkter under varandra. Rena ämnen: grundämnen (guld, kol), kemiska föreningar (koksalt, socker, vatten). Blandningar: homogena (saltvatten, kranvatten, luft, mässing), heterogena (sand och vatten, olja och vatten, granit)]
        { typ: 'figur', namn: 'bild', bild: 'img/m7-a2.svg', bredd: 440, hojd: 172, beskrivning: 'Indelning av ämnen: rena ämnen delas in i grundämnen och kemiska föreningar, blandningar i homogena och heterogena, med exempel på varje.', bildtext: 'Två sorters rena ämnen och två sorters blandningar.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: ett rent ämne är ett enda ämne, och i en blandning finns flera ämnen som har kvar sina egenskaper.' }
      ]
    },
    {
      id: 'legering', titel: 'En legering är en blandning av metaller',
      block: [
        { typ: 'rubrik', text: 'Metaller som blandas' },
        { typ: 'text', text: 'En *legering* är en blandning av en metall och andra ämnen, oftast andra metaller. Man smälter metallerna, blandar dem och låter blandningen stelna. En legering är ingen kemisk förening.' },
        { typ: 'rubrik', text: 'Exempel' },
        { typ: 'text', text: 'Brons är koppar och tenn. Mässing är koppar och zink. Rostfritt stål är mest järn, med krom och nickel. Tiokronan är 89 % koppar, och resten är aluminium, zink och tenn.' },
        { typ: 'text', text: 'Guldsmycken är också legeringar. Hur mycket guld de innehåller anges i *karat*. 18 karat betyder att smycket är 75 % guld.' },
        { typ: 'rubrik', text: 'Hårdare än metallerna' },
        { typ: 'text', text: 'En legering är ofta hårdare än metallerna den är gjord av. I ren koppar ligger metalljonerna i raka lager som kan glida förbi varandra. I brons finns också tennatomer, som är större. De gör att lagren inte glider lika lätt. Därför är brons hårdare än koppar.' },
        // [BILD A3: ren metall och legering, struktur, jämförelse: till vänster koppar, lika stora metalljoner i raka lager med en pil som visar att ett lager kan glida, till höger brons, där några större tennatomer sitter i lagren och en pil som stoppas vid dem]
        { typ: 'figur', namn: 'bild', bild: 'img/m7-a3.svg', bredd: 440, hojd: 182, beskrivning: 'Till vänster koppar, där lager av lika stora metalljoner kan glida. Till höger brons, där större tennatomer hindrar lagren från att glida.', bildtext: 'I brons fastnar lagren. Därför är brons hårdare.' },
        { typ: 'rubrik', text: 'Andra egenskaper' },
        { typ: 'text', text: 'Kromet i rostfritt stål gör ett tunt skyddande skikt på ytan. Därför rostar stålet inte så lätt.' },
        { typ: 'text', text: 'Människor har gjort legeringar i tusentals år. Bronsåldern har fått sitt namn efter brons.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Ett rent ämne är ett grundämne eller en kemisk förening.',
          'Kranvatten är en blandning. Destillerat vatten är kemiskt rent.',
          'I en blandning har ämnena kvar sina egenskaper. De har inte reagerat.',
          'En homogen blandning ser likadan ut överallt. I en heterogen blandning ser du delarna.',
          'En legering är en blandning av metaller. Den är ofta hårdare än metallerna i den.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
