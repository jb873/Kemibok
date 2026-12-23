/* 📕 FÖRDJUPNING – ur doc/leveranser/atomen/Kap1-D2-C-Isotoper-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Atommassan i det periodiska systemet är sällan ett heltal' },
        { typ: 'text', text: 'Standardtexten räknar med hela tal: kol-12 har massan ungefär 12 u och syre-16 ungefär 16 u. Men i det periodiska systemet står kolets atommassa som 12,01 u och klorets som 35,45 u. Här ser vi var decimalerna kommer ifrån. Det finns två förklaringar, och läroböcker blandar ofta ihop dem.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'att atommassan i det periodiska systemet är ett *medelvärde* av isotoperna',
          'att varken protonen eller neutronen har massan exakt 1 u',
          'varför natrium har atommassan 22,99 u fast det bara har en isotop'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'medelvarde', titel: 'Atommassan är ett medelvärde av isotoperna',
      block: [
        { typ: 'rubrik', text: 'De vanligaste isotoperna räknas mest' },
        { typ: 'text', text: 'I naturen finns ett atomslags isotoper blandade. Den atommassa som står i det periodiska systemet är ett medelvärde av alla atomer i en vanlig blandning. De isotoper som det finns mest av räknas mest.' },
        { typ: 'text', text: 'Kol består av ungefär 99 procent kol-12 och 1 procent kol-13. Kol-14 finns i så små mängder att det inte påverkar. Medelvärdet hamnar därför bara lite över 12, på 12,01 u.' },
        { typ: 'rubrik', text: 'Klor visar tydligt vad blandningen betyder' },
        { typ: 'text', text: 'Klor har två vanliga isotoper. Ungefär tre fjärdedelar av alla kloratomer är klor-35 och en fjärdedel är klor-37. Tänk dig fyra kloratomer: tre har massan ungefär 35 u och en ungefär 37 u. Tillsammans har de massan 35 + 35 + 35 + 37 = 142 u, och medelvärdet blir 142 / 4 = 35,5 u. Det exakta värdet är 35,45 u. Ingen enskild kloratom har massan 35,45 u. Talet beskriver blandningen.' }
      ]
    },
    {
      id: 'masstal-och-massa', titel: 'Masstalet är inte exakt massan',
      block: [
        { typ: 'rubrik', text: 'Protonen och neutronen har inte massan exakt 1 u' },
        { typ: 'text', text: 'Enheten u är bestämd så att en atom av kol-12 har massan exakt 12 u. Men en ensam proton har massan 1,007 u och en ensam neutron 1,009 u. Om man lade ihop sex protoner, sex neutroner och sex elektroner var för sig skulle det bli mer än 12 u.' },
        { typ: 'text', text: 'Förklaringen är att kärnans partiklar binds ihop. När partiklarna binds ihop avges energi, och då minskar massan en aning, på samma sätt som när ved brinner. I kärnan är energin så stor att skillnaden går att mäta. Därför har en kärna alltid lite mindre massa än sina delar var för sig.' },
        { typ: 'rubrik', text: 'Därför har natrium decimaler fast det bara har en isotop' },
        { typ: 'text', text: 'Natrium finns i naturen bara som natrium-23. Ändå är natriums atommassa 22,99 u och inte 23. Det beror inte på isotoper, för det finns inga andra att blanda med. Det beror på att protonerna och neutronerna inte har massan exakt 1 u, och på att massan minskar när kärnan binds ihop. Flera läroböcker förklarar natriums och vätes decimaler med isotoper, men det stämmer inte. Vanligt väte har redan massan 1,008 u, och tungt väte finns i så liten mängd att det nästan inte påverkar medelvärdet.' },
        { typ: 'rubrik', text: 'Hela tal räcker långt' },
        { typ: 'text', text: 'Att räkna med hela tal, som standardtexten gör, är en förenkling, men den räcker för att räkna ut antalet neutroner och för att jämföra isotoper. Decimalerna behövs först när man ska räkna noggrant med massor, som på gymnasiet.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Atommassan i det periodiska systemet är ett medelvärde av isotoperna, där de vanligaste räknas mest. Klor består av ungefär tre fjärdedelar klor-35 och en fjärdedel klor-37, och medelvärdet blir 35,45 u.',
          'En proton och en neutron har inte massan exakt 1 u, och kärnan har lite mindre massa än sina delar, eftersom energi avges när den binds ihop.',
          'Därför har natrium decimaler i sin atommassa, fast det bara har en isotop. Att förklara natriums decimaler med isotoper är fel.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
