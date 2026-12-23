/* 📘 STANDARD – ur doc/leveranser/atomen/Kap1-D2-C-Isotoper-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Två kolatomer kan ha olika massa' },
        { typ: 'text', text: 'Alla kolatomer har 6 protoner i kärnan. Antalet neutroner kan däremot variera, så två kolatomer kan ha olika massa trots att de tillhör samma atomslag.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur man räknar en atoms massa i *atommassenheten|atommassenhet* u',
          'vad *masstalet* är',
          'vad *isotoper|isotop* är, med kol, väte och syre som exempel',
          'hur man räknar ut antalet neutroner',
          'att isotoper av samma atomslag reagerar på samma sätt'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'masstalet', titel: 'En atoms massa räknas i protoner och neutroner',
      block: [
        { typ: 'rubrik', text: 'Atomers massa anges i enheten u' },
        { typ: 'text', text: 'Atomer har så liten massa att det är opraktiskt att ange den i gram. Därför använder vi en särskild enhet som kallas *atommassenhet* och skrivs u. En proton och en neutron har vardera massan ungefär 1 u.' },
        { typ: 'text', text: 'Nästan hela atomens massa finns i kärnan, där protonerna och neutronerna finns. Elektronerna bidrar också till atomens massa, men var och en har så liten massa att vi bortser från deras massa när vi räknar ungefärligt i hela atommassenheter.' },
        { typ: 'rubrik', text: 'Masstalet är protoner plus neutroner' },
        { typ: 'text', text: 'Summan av antalet protoner och antalet neutroner i atomkärnan kallas *masstalet|masstal*. När vi vill tala om vilken variant av ett atomslag vi menar skriver vi masstalet efter namnet, med ett bindestreck emellan. Masstalet anger hur många partiklar som finns i kärnan och ger samtidigt en ungefärlig uppgift om atomens massa i u.' },
        { typ: 'text', text: 'En kolatom med 6 protoner och 6 neutroner har masstalet 12. Den kallas kol-12 och har massan ungefär 12 u. En syreatom med 8 protoner och 8 neutroner har masstalet 16. Den kallas syre-16 och har massan ungefär 16 u. En atom av vanligt väte har 1 proton och 0 neutroner. Den kallas väte-1 och har massan ungefär 1 u.' },
        // [BILD C1: kärnorna i kol-12, syre-16 och väte-1, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m2-c1.svg', bredd: 440, hojd: 160, beskrivning: 'Tre atomkärnor. Kol-12 med 6 protoner och 6 neutroner. Syre-16 med 8 protoner och 8 neutroner. Väte-1 med en proton och ingen neutron.', bildtext: 'Masstalet är antalet protoner plus antalet neutroner i kärnan. Det ger också atomens massa i u, ungefär.' }
      ]
    },
    {
      id: 'isotoper', titel: 'Isotoper har olika många neutroner',
      block: [
        { typ: 'rubrik', text: 'Kol-14 har två neutroner mer än kol-12' },
        { typ: 'text', text: 'Det finns också kolatomer med 8 neutroner. Med 6 protoner och 8 neutroner blir masstalet 14. Den varianten kallas kol-14. Både kol-12 och kol-14 har 6 protoner och därmed atomnummer 6. Hela atomer av båda varianterna har också 6 elektroner. Kol-12 har 6 neutroner och har massan ungefär 12 u. Kol-14 har 8 neutroner och har massan ungefär 14 u.' },
        // [BILD C2: kol-12 och kol-14 jämförda, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m2-c2.svg', bredd: 440, hojd: 228, beskrivning: 'Två kolatomer. Båda har 6 protoner och 6 elektroner. Kol-12 har 6 neutroner och masstalet 12. Kol-14 har 8 neutroner och masstalet 14. Skillnaden är markerad.', bildtext: 'Kol-12 och kol-14 har lika många protoner och elektroner. Kol-14 har två neutroner mer och därför masstalet 14.' },
        { typ: 'text', text: 'Varianter av samma atomslag med olika många neutroner kallas *isotoper|isotop*. Kol har också en isotop med 7 neutroner. Den kallas kol-13 eftersom kärnan innehåller sammanlagt 13 protoner och neutroner.' },
        { typ: 'text', text: 'Om vi känner till masstalet och atomnumret kan vi räkna ut antalet neutroner. Masstalet anger hur många protoner och neutroner det finns tillsammans. Atomnumret anger hur många av dem som är protoner. Vi tar därför masstalet minus atomnumret. För kol-14 blir det 14 − 6 = 8 neutroner.' },
        { typ: 'rubrik', text: 'Väte och syre har också isotoper' },
        { typ: 'text', text: 'Väte har tre isotoper som förekommer i naturen. Vanligt väte har 1 proton och 0 neutroner. Väte-2 kallas *deuterium* eller tungt väte och har 1 proton och 1 neutron. Väte-3 kallas *tritium* och har 1 proton och 2 neutroner. Alla tre har atomnummer 1.' },
        { typ: 'text', text: 'Syre har bland annat isotoperna syre-16 och syre-18. Syre har atomnummer 8, så båda har 8 protoner. För att få fram antalet neutroner i syre-18 räknar vi 18 − 8 = 10. Syre-18 har alltså 10 neutroner, medan syre-16 har 8.' }
      ]
    },
    {
      id: 'samma-atomslag', titel: 'Isotoperna är fortfarande samma atomslag',
      block: [
        { typ: 'rubrik', text: 'Samma protoner och elektroner ger samma kemi' },
        { typ: 'text', text: 'Kol-14 har 6 protoner och tillhör därför atomslaget kol. En atom av kol-14 har lika många elektroner som en atom av kol-12, och elektronerna är fördelade på samma sätt. Därför kan kol-14 delta i samma slags kemiska reaktioner som kol-12. Båda kan till exempel reagera med syre och bilda koldioxid.' },
        { typ: 'text', text: 'Tungt väte kan bilda vatten tillsammans med syre, precis som vanligt väte. En viss mängd vatten som innehåller tungt väte har lite större massa än motsvarande mängd vatten med vanligt väte. Det är fortfarande vatten.' },
        // [BILD C3: vätets tre isotoper, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m2-c3.svg', bredd: 440, hojd: 160, beskrivning: 'Tre väteatomer, var och en med en elektron. Vanligt väte har bara en proton i kärnan. Deuterium har en proton och en neutron. Tritium har en proton och två neutroner och är märkt instabil.', bildtext: 'Alla tre har en proton och en elektron och är därför väte. De skiljer sig bara i antalet neutroner. Tritium är instabilt.' },
        { typ: 'rubrik', text: 'Isotoperna finns blandade i naturen' },
        { typ: 'text', text: 'I naturen finns ofta flera isotoper av ett atomslag blandade. För kol, syre och väte dominerar en isotop av varje atomslag. Nästan allt kol i naturen är kol-12, nästan allt syre är syre-16 och nästan allt väte är vanligt väte.' },
        { typ: 'text', text: 'De isotoper som är vanliga i naturen är oftast *stabila|stabil*. Det betyder att deras kärnor förblir oförändrade med tiden. Några isotoper, till exempel kol-14 och tritium, har *instabila|instabil* kärnor som sönderfaller med tiden. Det beskrivs i nästa avsnitt.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Atomers massa anges i atommassenheten u. En proton och en neutron har vardera massan ungefär 1 u.',
          'Masstalet är antalet protoner plus antalet neutroner: kol-12 har 6 + 6, syre-16 har 8 + 8 och väte-1 har 1 + 0.',
          'Isotoper är atomer av samma atomslag med olika många neutroner, till exempel kol-12 och kol-14. Antalet neutroner är masstalet minus atomnumret.',
          'Isotoper av samma atomslag har lika många protoner och elektroner och reagerar därför på samma sätt.',
          'De flesta isotoper som finns i naturen är stabila. Några, som kol-14 och tritium, är instabila.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
