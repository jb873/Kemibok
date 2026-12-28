/* 📕 FÖRDJUPNING – ur doc/leveranser/periodiska-systemet/Kap1-D4-B-Adelgaserna-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Ädelgaserna saknades i Mendelejevs tabell' },
        { typ: 'text', text: 'När Mendelejev gjorde sin tabell 1869 fanns det ingen grupp 18. Ingen visste att ädelgaserna fanns. De reagerar ju nästan inte med något, och därför hade ingen kemist hittat dem i några föreningar. Här ser vi hur de upptäcktes, och hur kemisterna till slut fick en av dem att reagera.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'att helium upptäcktes i solen innan det hittades på jorden',
          'att argon upptäcktes för att kväve hade för stor massa',
          'att xenon kan bilda föreningar, och vad det säger om modellen med fullt skal'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'upptackten', titel: 'Ädelgaserna upptäcktes med andra metoder',
      block: [
        { typ: 'rubrik', text: 'Helium hittades i solen' },
        { typ: 'text', text: 'När solljus delas upp i sina färger syns smala mörka eller ljusa linjer. Varje atomslag ger sina egna linjer, som ett fingeravtryck. År 1868 såg astronomer en gul linje i ljuset från solen som inget känt atomslag gav. De drog slutsatsen att solen innehöll ett okänt grundämne och kallade det helium, efter grekiskans helios, sol. Först 1895 hittades helium på jorden, i ett uranhaltigt mineral.' },
        { typ: 'rubrik', text: 'Argon gömde sig i kvävet' },
        { typ: 'text', text: 'På 1890-talet märkte den brittiske fysikern Lord Rayleigh att kväve som hade tagits ur luften hade lite större massa än kväve som hade framställts genom en kemisk reaktion. Skillnaden var bara ungefär en halv procent. Tillsammans med kemisten William Ramsay visade han att luftens kväve var blandat med en okänd gas. Det var argon. Båda fick Nobelpris 1904, Rayleigh i fysik och Ramsay i kemi. En liten skillnad i en noggrann mätning ledde alltså till ett helt nytt grundämne, och snart hittade Ramsay också neon, krypton och xenon.' }
      ]
    },
    {
      id: 'reagera', titel: 'Även ädelgaser kan reagera',
      block: [
        { typ: 'rubrik', text: 'Xenon reagerade 1962' },
        { typ: 'text', text: 'Länge trodde kemisterna att ädelgaserna aldrig kunde reagera. År 1962 lyckades den brittiske kemisten Neil Bartlett få xenon att bilda en förening. Sedan dess har man framställt flera föreningar av xenon och några av krypton, nästan alltid med fluor, som är det mest reaktiva grundämnet. Med helium och neon har man inte lyckats göra några stabila föreningar.' },
        { typ: 'rubrik', text: 'Ju längre ner, desto lättare att reagera' },
        { typ: 'text', text: 'Att det är xenon och inte helium som kan reagera följer ett mönster. I en xenonatom ligger det yttersta skalet långt från kärnan, och elektronerna där hålls inte lika hårt. Under rätt förhållanden kan de därför delas med en mycket reaktiv atom som fluor. I helium sitter de två elektronerna nära kärnan och hålls mycket hårt.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att ädelgaserna nästan aldrig reagerar, eftersom de har fullt yttersta skal. Det stämmer, och det är därför det står ”nästan”. Fördjupningen visar att fullt skal är en modell med gränser: den förklarar nästan allt, men inte de få föreningar som xenon och krypton kan bilda med fluor.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Ädelgaserna fanns inte i Mendelejevs tabell 1869, eftersom de nästan inte bildar några föreningar.',
          'Helium upptäcktes 1868 som en okänd linje i solljuset och hittades på jorden först 1895.',
          'Argon upptäcktes för att kväve ur luften hade lite större massa än framställt kväve. Rayleigh och Ramsay fick Nobelpris 1904.',
          'Xenon reagerade första gången 1962. Xenon och krypton kan bilda föreningar med fluor, eftersom deras yttersta elektroner hålls svagare än i helium.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
