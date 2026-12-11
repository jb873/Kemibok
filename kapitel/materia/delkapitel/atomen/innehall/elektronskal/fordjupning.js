/* 📕 FÖRDJUPNING – ur doc/leveranser/atomen/Kap1-D2-B-Elektronskal-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Skalmodellen räknar rätt men ritar fel' },
        { typ: 'text', text: 'Standardtexten säger att skalmodellen är en förenkling. Här ser vi vad den förenklar: var elektronerna faktiskt finns, och varför det tredje skalet inte fylls helt innan nästa skal börjar användas.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'att elektronerna finns i *orbitaler|orbital*, inte i banor',
          'att ett elektronskal är en samling orbitaler',
          'varför kalium och kalcium får elektroner i N-skalet innan M-skalet är fullt'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'orbitaler', titel: 'Vad ”elektronskal” egentligen döljer',
      block: [
        { typ: 'rubrik', text: 'Elektronen har ingen bana' },
        { typ: 'text', text: 'Vi har sagt att elektronerna håller sig på olika avstånd från kärnan, och standardtexten har visat hur de fördelas i elektronskal. Bilder i läroböcker visar ofta elektroner som små kulor i cirklar runt kärnan, ungefär som planeter runt solen.' },
        { typ: 'text', text: 'Den bilden är användbar, men den är inte sann.' },
        { typ: 'text', text: 'En elektron rör sig inte i en bana. Den har över huvud taget ingen bestämd position förrän man mäter den. Det som faktiskt finns är ett *sannolikhetsmoln* — ett område runt kärnan där elektronen troligen befinner sig, tätare på vissa ställen och glesare på andra. Ett sådant område kallas en *orbital*.' },
        { typ: 'rubrik', text: 'Orbitalerna har olika former' },
        { typ: 'text', text: 'Orbitalerna har olika former. Den enklaste är klotformad och kallas s-orbital. Nästa sort, p-orbitalen, är formad som två droppar som möts vid kärnan och pekar åt var sitt håll. Det finns fler sorter med ännu mer komplicerade former.' },
        { typ: 'text', text: 'Det som i skolan kallas ett elektronskal är egentligen en samling orbitaler som ligger på ungefär samma energinivå. Skalet är alltså inte en bana utan en gruppering.' },
        { typ: 'text', text: 'Varför spelar det roll? Därför att orbitalernas former förklarar saker som skalmodellen bara kan konstatera. Vattenmolekylen är vinklad, och vinkeln är ungefär 105 grader — det beror på hur syreatomens orbitaler är riktade i rummet. Kolatomen kan binda fyra andra atomer i en tetraeder, och det beror på samma sak. Med kulor i cirklar går ingen av dessa former att förklara.' },
        { typ: 'rubrik', text: 'Skalmodellen är en bokföringsmodell' },
        { typ: 'text', text: 'Skalmodellen är inte fel på det sätt som en felräkning är fel. Den räknar rätt — antalet elektroner i varje skal stämmer, och den förutsäger korrekt hur atomer reagerar med varandra. Det den inte gör är att beskriva var elektronerna finns. Den är en bokföringsmodell, inte en bild av verkligheten, och den fungerar utmärkt så länge man bara behöver räkna. Först när formerna spelar roll behövs orbitalerna.' },
        { typ: 'text', text: 'På gymnasiet möter du orbitalerna direkt. Då är det bra att veta att skalen du lärt dig inte var en lögn — bara en förenkling som räckte precis så långt den behövde.' }
      ]
    },
    {
      id: 'fyllnadsordningen', titel: 'Det tredje skalet fylls i två omgångar',
      block: [
        { typ: 'rubrik', text: 'Elektronen hamnar där energin blir lägst' },
        { typ: 'text', text: 'Standardtexten säger att M-skalet rymmer 18 elektroner, men att det får 8 innan N-skalet börjar fyllas. Det ser ut som ett brott mot regeln att skalen fylls inifrån. Förklaringen är att regeln egentligen handlar om energi. En elektron hamnar alltid i den orbital där den får lägst energi, och oftast är det en orbital i ett inre skal.' },
        { typ: 'text', text: 'M-skalet består av tre sorters orbitaler. Efter argon, som har 2, 8, 8, är de orbitaler i M-skalet som återstår, d-orbitalerna, så högt upp i energi att en orbital i N-skalet ligger lägre. Därför får kalium fördelningen 2, 8, 8, 1 och kalcium 2, 8, 8, 2. Först från skandium, atomslag nummer 21, börjar elektronerna fylla de lediga platserna i M-skalet.' },
        { typ: 'rubrik', text: 'Den enklare regeln räcker långt' },
        { typ: 'text', text: '”Inifrån och ut” är en tumregel som stämmer för de 18 första atomslagen och som kan rättas till med ”M får 8 först” för de två följande. Den verkliga regeln är ”lägsta energi först”. Den förklarar också varför metallerna i mitten av det periodiska systemet, övergångsmetallerna, har så likartade egenskaper: de skiljer sig mest i ett inre skal, medan valensskalet är nästan detsamma.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En elektron har ingen bana. Den finns i en orbital, ett område där den troligen befinner sig. Ett elektronskal är en samling orbitaler på ungefär samma energinivå.',
          'Skalmodellen räknar rätt men beskriver inte var elektronerna finns. Orbitalernas former förklarar till exempel varför vattenmolekylen är vinklad.',
          'Elektronerna hamnar där energin blir lägst. Därför får kalium och kalcium elektroner i N-skalet innan M-skalet är fullt.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
