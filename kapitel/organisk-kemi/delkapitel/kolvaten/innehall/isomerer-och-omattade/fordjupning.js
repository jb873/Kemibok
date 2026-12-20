/* 📕 FÖRDJUPNING – ur doc/leveranser/kolvaten/Kap2-D2-C-Isomerer-och-omattade-kolvaten-alla-nivaer-v3.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Formen och namnet bär information' },
        { typ: 'text', text: 'Standardtexten säger att isomerer har olika form, att dubbelbindningen ger färre väteatomer och att ändelsen visar bindningen. Här ser vi hur formen påverkar kokpunkten, vad dubbelbindningen gör med molekylens rörelse och hur hela namnsystemet är uppbyggt.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'varför den mest kompakta isomeren kokar lägst',
          'varför en dubbelbindning gör molekylen låst, och vad *cis och trans|cis och trans* betyder',
          'hur ett namn byggs av stam, ändelse och siffra, och varifrån stammarna kommer'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'kontaktyta', titel: 'Den kompakta isomeren har minst yta',
      block: [
        { typ: 'rubrik', text: 'Ytan avgör kokpunkten' },
        { typ: 'text', text: 'I Fördjupningen till förra texten såg du att attraktionen mellan kolvätemolekyler uppstår i varje punkt där två molekyler ligger nära varandra. Det avgörande är alltså hur stor del av molekylens yta som får kontakt med en grannmolekyl samtidigt. En rak butanmolekyl kan lägga sig längs en annan och få kontakt hela vägen. Den grenade kan det inte, eftersom grenen sticker ut.' },
        { typ: 'rubrik', text: 'Pentanens tre isomerer visar mönstret' },
        { typ: 'text', text: 'Pentan har tre isomerer. Den raka kokar vid 36 °C. Den som har en gren kokar vid 28 °C. Den mest kompakta, där fyra kolatomer sitter runt en femte, kokar vid 10 °C. Ju mer kompakt molekylen är, desto lägre kokpunkt. Den mest kompakta pentanisomeren är nästan klotformad, och ett klot har den minsta möjliga ytan för sin storlek.' }
      ]
    },
    {
      id: 'lasning', titel: 'Dubbelbindningen går inte att vrida',
      block: [
        { typ: 'rubrik', text: 'Molekylen är låst kring dubbelbindningen' },
        { typ: 'text', text: 'I Fördjupningen till texten om alkaner såg du att en molekyl hela tiden vrider sig kring sina enkelbindningar. Kring en dubbelbindning fungerar det inte så.' },
        { typ: 'text', text: 'Skälet är att de två elektronparen i en dubbelbindning inte sitter på samma sätt. Det ena ligger rakt mellan kolatomerna, som i en enkelbindning. Det andra ligger i två områden, ett ovanför och ett under molekylens plan. För att vrida på bindningen skulle de områdena behöva slitas isär, och det kräver så mycket energi att det i praktiken inte händer.' },
        { typ: 'rubrik', text: 'Cis och trans är två olika ämnen' },
        { typ: 'text', text: 'Sitter det olika atomgrupper på de två kolatomerna kan de hamna på samma sida om dubbelbindningen eller på var sin sida. Eftersom molekylen inte kan vrida sig är det två olika ämnen, med olika kokpunkter. De kallas *cis och trans|cis och trans*. I 2-⁠buten finns båda formerna. Fetter innehåller långa kolkedjor med dubbelbindningar, och om dubbelbindningen är cis eller trans påverkar om fettet är flytande eller fast. Det återkommer i delkapitlet om livets molekyler.' }
      ]
    },
    {
      id: 'namn', titel: 'Namnen följer ett system med gamla stammar',
      block: [
        { typ: 'rubrik', text: 'Ett namn ska gå att rita' },
        { typ: 'text', text: 'I början av 1800-talet fick varje organiskt ämne ett namn efter var det kom ifrån eller vad det luktade. När ämnena blev tusentals gick det inte längre. Vid ett möte i Genève 1892 enades kemister från flera länder om att ett namn i stället ska beskriva molekylen. Får du namnet ska du kunna rita molekylen, och får du molekylen ska du kunna skriva namnet. Arbetet sköts i dag av en internationell organisation som förkortas IUPAC.' },
        { typ: 'rubrik', text: 'Stam, ändelse och siffra' },
        { typ: 'text', text: 'Ett namn har tre delar. Stammen visar hur många kolatomer kedjan har: met- en, et- två, prop- tre och but- fyra. Ändelsen visar bindningen: -⁠an, -⁠en eller -⁠yn. Siffran visar var dubbel- eller trippelbindningen sitter. Kolatomerna numreras från den ände som ger lägst siffra. Därför heter ämnet 1-⁠buten och inte 3-⁠buten, fast dubbelbindningen sitter mellan tredje och fjärde kolatomen om man räknar från andra hållet.' },
        { typ: 'text', text: 'Grenar får egna namn och egna siffror. En gren med en kolatom heter metyl. Isobutan har en metylgrupp på den andra kolatomen i en kedja av tre och heter därför 2-⁠metylpropan i namnsystemet.' },
        { typ: 'rubrik', text: 'Stammarna är äldre än systemet' },
        { typ: 'text', text: 'Ändelserna -⁠an, -⁠en och -⁠yn är konstruerade. Stammarna är däremot arvegods. Met- kommer från ett grekiskt ord för vin, via metanol som en gång framställdes ur trä. Et- kommer från eter. Prop- kommer från propionsyra, vars namn betyder ungefär första fett. But- kommer från smörsyra, som luktar härsket smör. Först från pent- och uppåt är stammarna rena räkneord. Kemisterna behöll de gamla stammarna, eftersom namnen redan stod i tusentals böcker och på tusentals flaskor.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att isomerer har olika form, att en dubbelbindning ger färre väteatomer och att ändelsen visar bindningen. Allt det stämmer. Fördjupningen visar att formen egentligen handlar om yta, att en dubbelbindning också låser molekylens form, och att namnen består av en regel och en lista. Ändelserna och siffrorna följer regeln, medan de fyra första stammarna måste läras in.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Ju mer kompakt en isomer är, desto mindre yta har den mot grannarna och desto lägre kokpunkt. Pentanens isomerer kokar vid 36, 28 och 10 °C.',
          'En dubbelbindning går inte att vrida. Därför kan cis- och transformerna vara två olika ämnen.',
          'Ett systematiskt namn har stam, ändelse och siffra. Kolatomerna numreras från den ände som ger lägst siffra, och isobutan heter 2-⁠metylpropan.',
          'Stammarna met-, et-, prop- och but- är gamla namn. Först från pent- är de räkneord.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
