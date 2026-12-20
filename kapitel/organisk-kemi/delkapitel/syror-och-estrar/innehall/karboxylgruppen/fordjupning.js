/* 📕 FÖRDJUPNING – ur doc/leveranser/syror-och-estrar/Kap2-D5-A-Karboxylgruppen-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Jonen som blir kvar förklarar syran' },
        { typ: 'text', text: 'Standardtexten säger att karboxylgruppen kan lämna ifrån sig en vätejon, men inte varför. En alkohol har också en OH-grupp, och ändå är etanol ingen syra. Här ser vi vad som skiljer de två grupperna åt, hur liten del av molekylerna som faktiskt lämnar sin vätejon, och syror med mer än en karboxylgrupp.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'varför den negativa jonen som blir kvar avgör om ett ämne är en syra',
          'hur stor del av ättiksyramolekylerna som lämnar sin vätejon',
          'hur syror med flera karboxylgrupper är uppbyggda, och var de finns'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'resonans', titel: 'Jonen som blir kvar avgör',
      block: [
        { typ: 'rubrik', text: 'Alkoholen behåller sin väteatom' },
        { typ: 'text', text: 'En alkohol kan i princip också lämna ifrån sig väteatomen i OH-gruppen som en vätejon. Men det händer nästan aldrig. Skälet syns om man tittar på jonen som skulle bli kvar. Hos en alkohol hamnar den negativa laddningen på en enda syreatom. Jonen är instabil och tar nästan genast tillbaka en vätejon.' },
        { typ: 'rubrik', text: 'Laddningen delas på två syreatomer' },
        { typ: 'text', text: 'När en karboxylsyra lämnar sin vätejon finns det två syreatomer bredvid varandra, båda bundna till samma kolatom. Elektronerna kan fördela sig över dem båda. Laddningen sitter då inte på ett ställe, utan som en halv negativ laddning på var och en av de två syreatomerna. Det kallas *resonans*. En jon där laddningen är utspridd är mer stabil, och därför stannar fler av jonerna kvar som joner. Det är det som gör karboxylsyran till en syra.' },
        { typ: 'text', text: 'Det som avgör om reaktionen sker är alltså inte hur molekylen ser ut innan, utan hur stabil jonen är efteråt.' },
        // [BILD K6: ny k5-a2, Laddningen i acetatjonen. Modell, inte foto. Vänster: en alkoholjon (etanol utan väte på syret) med ett helt minustecken på den enda syreatomen. Höger: acetatjonen med de två syreatomerna, där varje syreatom har ”½−” och en streckad båge visar att laddningen delas. Under vänster: ”laddningen på en syreatom”. Under höger: ”laddningen delad på två syreatomer”. Alt: ”Till vänster en jon från en alkohol, där hela den negativa laddningen sitter på en syreatom. Till höger acetatjonen, där laddningen är delad mellan två syreatomer.” Bildtext Fördjupning: ”Laddningen i acetatjonen är delad på två syreatomer. Därför är jonen stabil.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-a2.svg', bredd: 720, hojd: 198, beskrivning: 'Till vänster en jon från en alkohol, där hela den negativa laddningen sitter på en syreatom. Till höger acetatjonen, där laddningen är delad mellan två syreatomer.', bildtext: 'Laddningen i acetatjonen är delad på två syreatomer. Därför är jonen stabil.' }
      ]
    },
    {
      id: 'andel', titel: 'Bara en av hundra',
      block: [
        { typ: 'rubrik', text: 'I vinäger är nästan alla molekyler hela' },
        { typ: 'text', text: 'Standardtexten säger att bara en liten del av molekylerna lämnar sin vätejon. I vinäger med omkring 5 procent ättiksyra är det ungefär en molekyl av hundra. De övriga nittionio är hela. I saltsyra av samma styrka har praktiskt taget alla molekyler lämnat sin vätejon.' },
        { typ: 'text', text: 'Det är inte samma nittionio molekyler som är hela hela tiden. Molekyler lämnar sin vätejon, och negativa joner tar tillbaka en, oavbrutet och miljardtals gånger i sekunden. Det som är konstant är hur många som är joner, inte vilka. Hur man beskriver och mäter det tar kapitlet om syror och baser upp.' }
      ]
    },
    {
      id: 'flera-grupper', titel: 'Syror med flera karboxylgrupper',
      block: [
        { typ: 'rubrik', text: 'En molekyl kan ha två eller tre karboxylgrupper' },
        { typ: 'text', text: 'I texten om alkoholer med flera hydroxylgrupper såg du att en molekyl kan ha mer än en OH-grupp. Samma sak gäller karboxylgruppen. Den enklaste syran med två karboxylgrupper är *oxalsyra*, där två karboxylgrupper sitter direkt på varandra. Den finns i rabarber och i spenat.' },
        { typ: 'text', text: 'Många syror i frukt har både flera karboxylgrupper och OH-grupper. *Äppelsyra* i äpplen har fyra kolatomer, två karboxylgrupper och en OH-grupp. *Vinsyra* i vindruvor har fyra kolatomer, två karboxylgrupper och två OH-grupper. *Citronsyra* har sex kolatomer, tre karboxylgrupper och en OH-grupp.' },
        { typ: 'rubrik', text: 'Grupperna gör syrorna lösliga' },
        { typ: 'text', text: 'Varje karboxylgrupp och varje OH-grupp dras till vattenmolekyler. Därför löser sig de här syrorna mycket bra i vatten, fast de är fasta ämnen vid rumstemperatur. Citronsyra säljs som vitt pulver för att rengöra vattenkokare och kaffebryggare.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att karboxylgruppen kan lämna ifrån sig en vätejon och att bara en liten del av molekylerna gör det. Det stämmer. Fördjupningen visar varför: laddningen i jonen som blir kvar delas på två syreatomer. Den visar också hur liten del som lämnar sin vätejon, och att det sker hela tiden åt båda hållen. Och karboxylgruppen kan, precis som OH-gruppen, finnas flera gånger i samma molekyl.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En karboxylsyra lämnar lättare ifrån sig en vätejon än en alkohol, eftersom laddningen i jonen som blir kvar delas på två syreatomer. Det kallas resonans.',
          'I vinäger har ungefär en ättiksyramolekyl av hundra lämnat sin vätejon. Molekylerna lämnar och tar tillbaka vätejoner hela tiden.',
          'En molekyl kan ha flera karboxylgrupper. Oxalsyra har två, citronsyra har tre.',
          'Syror i frukt, som äppelsyra, vinsyra och citronsyra, har både karboxylgrupper och OH-grupper och löser sig bra i vatten.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
