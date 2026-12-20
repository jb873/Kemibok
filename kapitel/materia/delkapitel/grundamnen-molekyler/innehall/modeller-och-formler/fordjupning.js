/* 📕 FÖRDJUPNING – ur doc/leveranser/grundamnen-molekyler/Kap1-D3-C-Modeller-och-formler-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Formeln på papperet är platt, molekylen är det inte' },
        { typ: 'text', text: 'Standardtexten säger att strukturformeln ofta ritas på en rak rad, fast vattenmolekylen är böjd. Här ser vi hur molekylerna egentligen ser ut i tre dimensioner, och varför samma summaformel kan betyda två helt olika ämnen.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'att molekyler har en bestämd form i rummet, med bestämda vinklar',
          'att ämnen med samma summaformel men olika struktur kallas *isomerer|isomer*'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'tre-dimensioner', titel: 'Molekyler är tredimensionella',
      block: [
        { typ: 'rubrik', text: 'Metan är en pyramid med fyra hörn' },
        { typ: 'text', text: 'Strukturformeln för metan ritas som ett kors, med väteatomerna uppe, nere, till höger och till vänster. Det ser ut som om vinkeln mellan bindningarna är 90 grader. I verkligheten pekar de fyra bindningarna ut från kolatomen så långt ifrån varandra som möjligt i rummet. Väteatomerna sitter i hörnen av en pyramid med fyra lika sidor, en *tetraeder*, och vinkeln mellan bindningarna är ungefär 109 grader.' },
        { typ: 'rubrik', text: 'Vatten och ammoniak har andra vinklar' },
        { typ: 'text', text: 'Vattenmolekylen är böjd, med en vinkel på ungefär 104 grader mellan bindningarna. Ammoniak ser ut som en låg pyramid, med kväveatomen i toppen och de tre väteatomerna som fötter, och vinklarna är ungefär 107 grader. Varför vinklarna blir just så beror på elektronerna runt atomerna, och det kommer du att läsa om i delkapitlet om kemiska bindningar.' },
        { typ: 'rubrik', text: 'Kemister ritar kilar för att visa djupet' },
        { typ: 'text', text: 'För att visa formen på ett platt papper ritar kemister ibland bindningarna på tre sätt: ett vanligt streck för en bindning i papprets plan, en fylld kil för en bindning som pekar ut mot läsaren och en streckad kil för en bindning som pekar bakåt. Strukturformlerna i standardtexten är en förenkling som visar vilka atomer som sitter ihop men inte hur molekylen ser ut i rummet.' }
      ]
    },
    {
      id: 'isomerer', titel: 'Samma summaformel kan vara olika ämnen',
      block: [
        { typ: 'rubrik', text: 'Etanol och dimetyleter' },
        { typ: 'text', text: 'Summaformeln \\(\\ce{C2H6O}\\) beskriver två helt olika ämnen. I etanol, den alkohol som finns i öl och vin, sitter de två kolatomerna ihop, och syreatomen sitter mellan en kolatom och en väteatom. Etanol är en vätska som kokar vid 78 grader. I dimetyleter sitter syreatomen i stället mellan de två kolatomerna. Dimetyleter är en gas vid rumstemperatur.' },
        { typ: 'text', text: 'Ämnen som har samma summaformel men olika struktur kallas *isomerer|isomer*. De har samma antal atomer av varje slag, men atomerna sitter ihop på olika sätt, och därför har de olika egenskaper.' },
        { typ: 'rubrik', text: 'Därför behövs strukturformeln' },
        { typ: 'text', text: 'Standardtexten säger att summaformeln inte visar hur atomerna sitter ihop. Isomererna visar varför det spelar roll. För små molekyler som vatten och metan finns bara ett sätt att sätta ihop atomerna, och då räcker summaformeln. För större molekyler, som i organisk kemi, finns ofta många, och då måste man använda strukturformeln för att veta vilket ämne det är.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Molekyler är tredimensionella. Metan är en tetraeder med vinkeln 109 grader, vatten är böjt med 104 grader och ammoniak är en låg pyramid med 107 grader.',
          'Strukturformler på papper är platta förenklingar. Kemister ritar ibland kilar för att visa djupet.',
          'Isomerer har samma summaformel men olika struktur och olika egenskaper, som etanol och dimetyleter, \\(\\ce{C2H6O}\\)⁠.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
