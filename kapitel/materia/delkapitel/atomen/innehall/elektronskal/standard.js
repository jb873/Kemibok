/* 📘 STANDARD – ur doc/leveranser/atomen/Kap1-D2-B-Elektronskal-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Elektronerna är ordnade i skal' },
        { typ: 'text', text: 'En atom har lika många elektroner som protoner, men elektronerna är fördelade på olika skal runt kärnan. Genom att titta på det yttersta skalet kan vi förklara varför vissa atomslag reagerar lätt medan andra sällan gör det.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur elektronerna fördelas i *elektronskal*',
          'hur syre och natrium är uppbyggda',
          'vad *valensskalet* och *valenselektroner|valenselektron* är',
          'varför ett fullt valensskal gör en atom stabil'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'skalen', titel: 'Elektronerna finns i skal på olika avstånd från kärnan',
      block: [
        { typ: 'rubrik', text: 'Skalen fylls inifrån och ut' },
        { typ: 'text', text: 'I skolans atommodell delar vi in elektronerna i *elektronskal*. Skalen ligger på olika avstånd från kärnan i modellen. Det innersta kallas K-skalet. Sedan följer L-skalet, M-skalet och N-skalet. En atom kan ha flera skal med elektroner. Hur många skal som används beror på hur många elektroner atomen har och hur de fördelas.' },
        { typ: 'text', text: 'När vi fördelar elektronerna hos de första atomslagen börjar vi med det innersta skalet. K-skalet rymmer högst två elektroner. När K-skalet är fullt börjar vi fylla L-skalet, som rymmer högst åtta. När L-skalet är fullt börjar vi fylla M-skalet.' },
        { typ: 'text', text: 'För de första 20 atomslagen placerar vi åtta elektroner i M-skalet innan nästa elektron hamnar i N-skalet. M-skalet kan sammanlagt rymma 18 elektroner. Mer av utrymmet i M-skalet tas i bruk först hos atomslag med högre atomnummer än 20.' },
        // [BILD B1: skalen K, L, M och N runt kärnan, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m2-b1.svg', bredd: 440, hojd: 216, beskrivning: 'En kärna med fyra ringar runt sig. Den innersta, K, rymmer högst 2 elektroner. Nästa, L, högst 8. M får 8 hos de 20 första atomslagen och rymmer högst 18. Ytterst N.', bildtext: 'Skalen fylls inifrån och ut. K rymmer högst 2 elektroner och L högst 8. Hos de 20 första atomslagen får M 8 innan N börjar fyllas.' },
        { typ: 'rubrik', text: 'Skalmodellen är en modell' },
        { typ: 'text', text: '*Skalmodellen* är ett förenklat sätt att visa hur elektronerna är ordnade. När vi ritar modellen syns skalen ofta som cirklar runt kärnan. Cirklarna hjälper oss att hålla reda på vilket skal varje elektron hör till. Elektronerna rör sig inte längs bestämda banor som planeter runt solen. Modellen räcker ändå långt för att förklara hur atomer reagerar, eftersom den visar hur många elektroner som finns i det yttersta skalet.' }
      ]
    },
    {
      id: 'syre-och-natrium', titel: 'Syre och natrium visar hur skalen byggs upp',
      block: [
        { typ: 'rubrik', text: 'Syre har sex elektroner i sitt yttersta skal' },
        { typ: 'text', text: 'Atomslaget syre har atomnummer 8. En syreatom har därför åtta protoner i kärnan och åtta elektroner runt den. Vi placerar först två elektroner i K-skalet. Då är det skalet fullt och sex elektroner återstår. Alla sex får plats i L-skalet. Därför är L-skalet syreatomens yttersta skal med elektroner.' },
        { typ: 'text', text: 'Fördelningen skrivs 2, 6. Det första talet anger antalet elektroner i K-skalet. Det andra talet anger antalet i L-skalet. Tillsammans blir det åtta elektroner.' },
        { typ: 'rubrik', text: 'Natrium har en ensam elektron ytterst' },
        { typ: 'text', text: 'Atomslaget natrium har atomnummer 11. En natriumatom har elva protoner och elva elektroner. Vi börjar med att fylla K-skalet med två elektroner. Då återstår nio. Av dem får åtta plats i L-skalet. Nu är både K-skalet och L-skalet fulla. Den sista elektronen hamnar därför i M-skalet.' },
        { typ: 'text', text: 'Fördelningen skrivs 2, 8, 1. Natrium har fler elektroner än syre, men färre i sitt yttersta skal. Det beror på att natriums yttersta elektron hamnar i ett nytt skal.' },
        // [BILD B2: syreatomen och natriumatomen i skalmodellen, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m2-b2.svg', bredd: 440, hojd: 238, beskrivning: 'Två atomer i skalmodellen. Syre med åtta protoner, två elektroner i det inre skalet och sex i det yttre, märkt 2, 6. Natrium med elva protoner, två, åtta och en elektron i tre skal, märkt 2, 8, 1.', bildtext: 'Syre har 2 elektroner i K-skalet och 6 i L-skalet. Natrium har 2, 8 och 1. Natriums sista elektron hamnar ensam i ett nytt skal.' }
      ]
    },
    {
      id: 'valenselektroner', titel: 'Valenselektronerna avgör hur atomen reagerar',
      block: [
        { typ: 'rubrik', text: 'Valensskalet är det yttersta skalet med elektroner' },
        { typ: 'text', text: 'Det yttersta skalet som innehåller elektroner kallas *valensskalet*. Elektronerna i det skalet kallas *valenselektroner|valenselektron*. Hos syre är L-skalet valensskal och innehåller sex valenselektroner. Hos natrium är M-skalet valensskal och innehåller en valenselektron. När vi skriver hur elektronerna är fördelade visar det sista talet hur många valenselektroner atomen har.' },
        { typ: 'rubrik', text: 'Ett fullt valensskal gör atomen stabil' },
        { typ: 'text', text: 'En neonatom har två elektroner i K-skalet och åtta i L-skalet. Neon har alltså ett fullt valensskal. Ett sådant skal gör atomen stabil, vilket innebär att den har liten benägenhet att reagera med andra atomer. Neon reagerar därför nästan inte alls.' },
        { typ: 'text', text: 'Natrium kan lätt lämna ifrån sig sin enda valenselektron när det reagerar. Då har M-skalet inga elektroner kvar och det fulla L-skalet blir ytterst. När syre reagerar kan det ta upp två elektroner. Då ökar antalet elektroner i L-skalet från sex till åtta, så att skalet blir fullt. Att natrium och syre lätt kan få fulla valensskal på dessa sätt hjälper oss att förstå varför de reagerar lätt.' },
        // [BILD B3: natrium lämnar en elektron och syre tar upp två, numrerade steg]
        { typ: 'figur', namn: 'bild', bild: 'img/m2-b3.svg', bredd: 440, hojd: 232, beskrivning: 'Två rader. Natrium med fördelningen 2, 8, 1 lämnar sin yttersta elektron och får 2, 8. Syre med 2, 6 tar upp två elektroner och får 2, 8. Till höger en neonatom med 2, 8 som jämförelse.', bildtext: 'Natrium lämnar sin enda valenselektron, och syre tar upp två elektroner. Då får båda ett fullt yttersta skal, som neon.' },
        { typ: 'text', text: 'Atomslag med lika många valenselektroner har ofta liknande kemiska egenskaper. Det mönstret syns i det periodiska systemet, där många atomslag med samma antal valenselektroner står i samma lodräta kolumn.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Elektronerna finns i skal runt kärnan: K, L, M och N inifrån och ut. Skalen fylls inifrån. K rymmer högst 2 och L högst 8. Hos de 20 första atomslagen får M 8 innan N börjar fyllas.',
          'Syre har atomnummer 8 och fördelningen 2, 6. Natrium har atomnummer 11 och fördelningen 2, 8, 1.',
          'Det yttersta skalet med elektroner är valensskalet. Elektronerna där är valenselektroner. Syre har 6 och natrium 1.',
          'Ett fullt valensskal gör atomen stabil, som hos neon. Natrium lämnar lätt sin valenselektron och syre tar lätt upp två, så att båda får fulla skal.',
          'Skalmodellen är en förenkling. Elektronerna rör sig inte i banor.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
