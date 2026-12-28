/* 📗 ENKEL – ur doc/leveranser/atomen/Kap1-D2-C-Isotoper-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Två kolatomer kan ha olika massa' },
        { typ: 'text', text: 'Du vet att alla kolatomer har 6 protoner. Det är ju antalet protoner som gör en atom till kol. Men antalet neutroner i kärnan kan vara olika. Därför kan två kolatomer ha olika massa, fast båda är kol. I den här texten får du se hur det hänger ihop.' },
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
        { typ: 'rubrik', text: 'Atomer har nästan ingen massa' },
        { typ: 'text', text: 'En atom har så liten massa att det inte går att väga den på en vanlig våg. Att skriva dess massa i gram skulle ge ett tal med väldigt många nollor efter kommat. Därför har forskarna hittat på en egen enhet för atomer. Den heter *atommassenhet* och skrivs u.' },
        { typ: 'rubrik', text: 'En proton eller en neutron har massan 1 u' },
        { typ: 'text', text: 'En proton har massan ungefär 1 u. En neutron har också massan ungefär 1 u. En elektron har så liten massa att vi inte räknar med den alls. Därför räknar vi bara partiklarna i kärnan när vi räknar ut en atoms massa.' },
        { typ: 'rubrik', text: 'Räkna ihop kärnans partiklar' },
        { typ: 'text', text: 'Om man lägger ihop protonerna och neutronerna i kärnan får man atomens *masstal|masstal*. Masstalet skrivs efter atomslagets namn, med ett bindestreck. Titta på tre exempel. Kol har 6 protoner och 6 neutroner. 6 + 6 = 12, så den heter kol-12 och har massan ungefär 12 u. Syre har 8 protoner och 8 neutroner. 8 + 8 = 16, så den heter syre-16 och har massan ungefär 16 u. Vanligt väte har 1 proton och ingen neutron alls. 1 + 0 = 1, så den heter väte-1 och har massan ungefär 1 u.' },
        // [BILD C1: kärnorna i kol-12, syre-16 och väte-1, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m2-c1.svg', bredd: 440, hojd: 160, beskrivning: 'Tre atomkärnor. Kol-12 med 6 protoner och 6 neutroner. Syre-16 med 8 protoner och 8 neutroner. Väte-1 med en proton och ingen neutron.', bildtext: 'Räkna partiklarna i varje kärna. Summan är masstalet, som står efter namnet.' }
      ]
    },
    {
      id: 'isotoper', titel: 'Isotoper har olika många neutroner',
      block: [
        { typ: 'rubrik', text: 'Det finns kol med fler neutroner' },
        { typ: 'text', text: 'De flesta kolatomer har 6 neutroner. Men det finns också kolatomer som har 8 neutroner. Räkna ut masstalet: 6 protoner + 8 neutroner = 14. Den sortens kol heter därför kol-14.' },
        { typ: 'rubrik', text: 'Jämför kol-12 och kol-14' },
        { typ: 'text', text: 'Lägg de två kolatomerna bredvid varandra. Båda har 6 protoner, och därför är båda kol. Båda har 6 elektroner. Det enda som skiljer är neutronerna: kol-12 har 6 och kol-14 har 8. Därför har kol-14 lite större massa, ungefär 14 u i stället för 12 u.' },
        // [BILD C2: kol-12 och kol-14 jämförda, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m2-c2.svg', bredd: 440, hojd: 228, beskrivning: 'Två kolatomer. Båda har 6 protoner och 6 elektroner. Kol-12 har 6 neutroner och masstalet 12. Kol-14 har 8 neutroner och masstalet 14. Skillnaden är markerad.', bildtext: 'Samma antal protoner och elektroner, alltså samma atomslag. Bara neutronerna skiljer.' },
        { typ: 'text', text: 'Atomer av samma atomslag som har olika många neutroner kallas *isotoper|isotop*. Kol-12 och kol-14 är alltså isotoper av kol. Det finns också en tredje sort, kol-13, som har 7 neutroner.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: isotoper har lika många protoner men olika många neutroner.' },
        { typ: 'rubrik', text: 'Så räknar du ut antalet neutroner' },
        { typ: 'text', text: 'Masstalet är protonerna och neutronerna tillsammans. Atomnumret är bara protonerna. Om du tar masstalet och drar bort atomnumret får du alltså kvar neutronerna. För kol-14 blir det 14 − 6 = 8. Kol-14 har 8 neutroner.' },
        { typ: 'rubrik', text: 'Väte har tre isotoper' },
        { typ: 'text', text: 'Väte har atomnummer 1, så alla väteatomer har 1 proton. Vanligt väte har ingen neutron. Väte-2 har 1 neutron och kallas *deuterium* eller tungt väte. Väte-3 har 2 neutroner och kallas *tritium*. Alla tre är väte.' },
        { typ: 'rubrik', text: 'Syre har också isotoper' },
        { typ: 'text', text: 'Syre har atomnummer 8. Vanligt syre är syre-16 med 8 neutroner. Det finns också syre-18. Räkna ut neutronerna: 18 − 8 = 10. Syre-18 har alltså 10 neutroner, två fler än syre-16.' }
      ]
    },
    {
      id: 'samma-atomslag', titel: 'Isotoperna är fortfarande samma atomslag',
      block: [
        { typ: 'rubrik', text: 'Isotoper reagerar på samma sätt' },
        { typ: 'text', text: 'Kol-14 har 6 protoner, och därför är det kol. Det har också lika många elektroner som kol-12, och elektronerna sitter på samma sätt. Det är elektronerna som bestämmer hur en atom reagerar. Därför reagerar kol-14 precis som kol-12. Båda kan till exempel reagera med syre och bilda koldioxid.' },
        { typ: 'rubrik', text: 'Tungt vatten är fortfarande vatten' },
        { typ: 'text', text: 'Tungt väte kan sätta sig ihop med syre och bilda vatten, precis som vanligt väte. Vattnet får lite större massa, eftersom det tunga vätet har en extra neutron. Men det är fortfarande vatten.' },
        // [BILD C3: vätets tre isotoper, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m2-c3.svg', bredd: 440, hojd: 160, beskrivning: 'Tre väteatomer, var och en med en elektron. Vanligt väte har bara en proton i kärnan. Deuterium har en proton och en neutron. Tritium har en proton och två neutroner och är märkt instabil.', bildtext: 'Tre sorters väte. Alla har en proton och en elektron. Neutronerna är 0, 1 och 2.' },
        { typ: 'rubrik', text: 'En isotop dominerar oftast' },
        { typ: 'text', text: 'I naturen finns isotoperna blandade, men oftast finns det mest av en sort. Nästan allt kol är kol-12. Nästan allt syre är syre-16. Nästan allt väte är vanligt väte.' },
        { typ: 'rubrik', text: 'De flesta isotoper är stabila' },
        { typ: 'text', text: 'De flesta isotoper är *stabila|stabil*. Det betyder att kärnan alltid förblir likadan. Men några isotoper, till exempel kol-14 och tritium, är *instabila|instabil*. Deras kärnor sönderfaller med tiden. Vad det betyder får du läsa om i nästa text.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Atomers massa anges i enheten u. En proton och en neutron har massan ungefär 1 u var.',
          'Masstalet är protonerna plus neutronerna: kol-12 är 6 + 6, syre-16 är 8 + 8 och väte-1 är 1 + 0.',
          'Isotoper är atomer av samma atomslag med olika många neutroner, som kol-12 och kol-14. Antalet neutroner är masstalet minus atomnumret.',
          'Isotoper reagerar på samma sätt, eftersom de har lika många protoner och elektroner.',
          'De flesta isotoper är stabila. Kol-14 och tritium är instabila.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
