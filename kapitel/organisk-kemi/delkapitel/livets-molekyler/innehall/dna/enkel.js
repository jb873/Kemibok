/* 📗 ENKEL – ur doc/leveranser/livets-molekyler/Kap2-D6-E-DNA-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'DNA innehåller instruktionerna för hur kroppen byggs upp' },
        { typ: 'text', text: 'Du har läst att proteiner är kedjor av aminosyror. Ordningen på aminosyrorna bestämmer vilket protein det blir. Men cellerna måste få veta i vilken ordning aminosyrorna ska sitta. Den informationen finns i en mycket lång molekyl som heter DNA. DNA är byggt av bara fyra sorters byggstenar. Ändå räcker det för att beskriva tusentals olika proteiner.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad DNA är och vad det gör i kroppen',
          'vilka atomslag och byggstenar DNA består av',
          'hur DNA:s två kedjor hålls ihop',
          'vad en gen är',
          'hur DNA kopieras när en cell delar sig'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'cellerna', titel: 'DNA finns i kroppens celler',
      block: [
        { typ: 'rubrik', text: 'Kroppen är uppbyggd av celler' },
        { typ: 'text', text: 'Allt som lever består av *celler|cell*. En cell är den minsta delen som lever. Vissa organismer är bara en enda cell. Din kropp består av väldigt många celler. Det finns olika sorters celler. Muskelceller kan dra ihop sig. Nervceller skickar signaler. Vissa celler i munnen gör enzymet amylas. Inne i nästan varje cell finns en *cellkärna*. Där finns cellens DNA.' },
        { typ: 'rubrik', text: 'DNA är kroppens arvsmassa' },
        { typ: 'text', text: '*DNA* är en förkortning av deoxiribonukleinsyra. DNA kallas också *arvsmassa*. Ett barn får ungefär hälften av sitt DNA från var och en av föräldrarna. Nästan alla celler i kroppen har samma DNA. En muskelcell och en nervcell har samma instruktioner. De använder bara olika delar av dem, och därför gör de olika proteiner.' },
        { typ: 'rubrik', text: 'DNA är tätt packat i kromosomer' },
        { typ: 'text', text: 'Om du drog ut allt DNA i en enda cellkärna skulle det bli ungefär två meter långt. Ändå får det plats i den lilla cellkärnan. Det beror på att DNA är tätt lindat och packat. En lång DNA-molekyl, packad tillsammans med proteiner, kallas en *kromosom*. Det finns 46 kromosomer i en vanlig cell i din kropp.' },
        // [BILD K1: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-e1.svg', bredd: 680, hojd: 224, beskrivning: 'Fyra steg där bilden zoomar in: en cell, cellkärnan med kromosomer, en kromosom, och DNA-molekylen som en dubbelspiral.', bildtext: 'Cell, cellkärna, kromosom, DNA.' }
      ]
    },
    {
      id: 'nukleotider', titel: 'DNA är en polymer med fyra olika byggstenar',
      block: [
        { typ: 'rubrik', text: 'Nukleotider bygger upp DNA' },
        { typ: 'text', text: 'Du vet redan att stärkelse är en lång kedja av glukos och att proteiner är långa kedjor av aminosyror. Sådana långa kedjor kallas polymerer. DNA är också en polymer. Byggstenarna i DNA heter *nukleotider|nukleotid*. En nukleotid har tre delar:' },
        { typ: 'punkter', punkter: [
          'en sockermolekyl som heter *deoxiribos*',
          'en *fosfatgrupp*',
          'en *kvävebas*'
        ] },
        { typ: 'text', text: 'DNA består av fem atomslag: kol, väte, syre, kväve och fosfor. Fosforn sitter i fosfatgrupperna. Det är fosforn som gör DNA annorlunda än kolhydrater och fett.' },
        // [BILD K2: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-e2.svg', bredd: 640, hojd: 258, beskrivning: 'En nukleotid består av en fosfatgrupp, ett socker och en kvävebas. Under visas de fyra sorternas nukleotider, som bara skiljer sig i kvävebasen: A, T, C och G.', bildtext: 'En nukleotid har tre delar. Det finns fyra sorter: A, T, C och G.' },
        { typ: 'rubrik', text: 'Socker och fosfat bildar kedjans ryggrad' },
        { typ: 'text', text: 'Nukleotiderna sitter ihop i en lång kedja. Socker och fosfat kommer om och om igen, omväxlande, längs hela kedjan. De bildar kedjans ryggrad. Kvävebaserna sticker ut från ryggraden. Sockret och fosfatet är likadana i alla nukleotider. Det är bara kvävebasen som skiljer dem åt.' },
        { typ: 'rubrik', text: 'De fyra kvävebaserna är som ett alfabet' },
        { typ: 'text', text: 'I DNA finns fyra kvävebaser:' },
        { typ: 'punkter', punkter: [
          'adenin, som förkortas A',
          'tymin, som förkortas T',
          'cytosin, som förkortas C',
          'guanin, som förkortas G'
        ] },
        { typ: 'text', text: 'Det finns alltså fyra sorters nukleotider. Du kan tänka på dem som ett alfabet med fyra bokstäver. Med bokstäver kan man skriva många olika ord, bara genom att ändra ordningen. På samma sätt bär DNA information genom ordningen på kvävebaserna.' },
        { typ: 'rubrik', text: 'Två kedjor bildar en dubbelspiral' },
        { typ: 'text', text: 'En DNA-molekyl består av två kedjor. Kedjorna är vridna runt varandra. Formen kallas *dubbelspiral*. DNA ser ut som en stege som har vridits. Sidorna i stegen är socker och fosfat. Stegpinnarna är kvävebaser, en från varje kedja. Kvävebaserna hålls ihop av svaga bindningar.' },
        { typ: 'text', text: 'Kvävebaserna passar bara ihop på ett sätt:' },
        { typ: 'punkter', punkter: [
          'A sitter alltid mot T.',
          'C sitter alltid mot G.'
        ] },
        { typ: 'text', text: 'Det kallas *basparning*. Om den ena kedjan har A, T, C, G, så har den andra T, A, G, C mitt emot.' },
        // [BILD K3: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-e3.svg', bredd: 640, hojd: 310, beskrivning: 'DNA ritat som en vriden stege och som en rak stege. Sidorna är socker och fosfat. Stegpinnarna är kvävebaser i par: A mot T och C mot G.', bildtext: 'A passar med T, och C passar med G.' }
      ]
    },
    {
      id: 'gener', titel: 'Gener innehåller instruktioner för att tillverka proteiner',
      block: [
        { typ: 'rubrik', text: 'En gen är en bit av DNA' },
        { typ: 'text', text: 'En *gen* är en bit av DNA-kedjan. Många gener är som en ritning till ett protein. De talar om i vilken ordning aminosyrorna ska kopplas ihop. Varje kromosom har många gener. Människan har ungefär 20 000 gener som är ritningar till proteiner.' },
        { typ: 'rubrik', text: 'Tre bokstäver ger en aminosyra' },
        { typ: 'text', text: 'Det finns tjugo aminosyror men bara fyra kvävebaser. Därför läser cellen DNA tre bokstäver i taget. Varje grupp om tre kvävebaser står för en aminosyra. Nästa grupp om tre står för nästa aminosyra. Vissa grupper betyder att proteinet är färdigt. Sambandet mellan kvävebaserna och aminosyrorna kallas *den genetiska koden|genetiska koden*.' },
        // [BILD K4: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-e4.svg', bredd: 640, hojd: 220, beskrivning: 'En bit DNA med tolv kvävebaser delas i fyra grupper om tre. Varje grupp motsvarar en aminosyra, och de fyra aminosyrorna kopplas ihop i samma ordning.', bildtext: 'Tre bokstäver i DNA ger en aminosyra.' },
        { typ: 'rubrik', text: 'DNA bestämmer vilka enzymer cellen gör' },
        { typ: 'text', text: 'När cellen tillverkar ett protein följer den ritningen i en gen. Aminosyrorna kopplas ihop i rätt ordning. Sedan viks kedjan till en form. Formen bestämmer vad proteinet gör. Det finns till exempel en gen för enzymet amylas. Eftersom nästan alla enzymer är proteiner, bestämmer DNA vilka enzymer cellen kan göra. Därför bestämmer DNA också vilka reaktioner som kan ske i cellen.' }
      ]
    },
    {
      id: 'kopiering', titel: 'DNA kopieras innan cellen delar sig',
      block: [
        { typ: 'rubrik', text: 'DNA kopieras i steg' },
        { typ: 'text', text: 'När du växer, och när gamla celler byts ut, bildas nya celler. En cell delar sig och blir två. Båda de nya cellerna behöver samma DNA. Därför kopieras DNA först. Det går till så här:' },
        { typ: 'numrerad', punkter: [
          'Enzymer bryter de svaga bindningarna mellan kvävebaserna.',
          'De två kedjorna går isär, som när en dragkedja öppnas.',
          'Längs varje kedja kopplar enzymer ihop nya nukleotider till en ny kedja.',
          'Basparningen bestämmer vilken nukleotid som hamnar var. Mot A sätts T, och mot T sätts A. Mot C sätts G, och mot G sätts C.'
        ] },
        // [BILD K5: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-e5.svg', bredd: 640, hojd: 424, beskrivning: 'En DNA-stege öppnas som en dragkedja. Längs varje halva byggs en ny halva med rätt baspar. Det blir två likadana stegar, var och en med en gammal och en ny halva.', bildtext: 'DNA öppnas som en dragkedja, och två nya likadana DNA byggs.' },
        { typ: 'rubrik', text: 'Två likadana DNA' },
        { typ: 'text', text: 'När kopieringen är klar finns det två DNA-molekyler. Var och en har en gammal kedja och en ny. Tack vare basparningen har båda exakt samma ordning på kvävebaserna. När cellen delar sig får båda de nya cellerna en hel uppsättning kromosomer.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: DNA är en lång kedja av nukleotider. Ordningen på kvävebaserna A, T, C och G är en kod som bestämmer i vilken ordning aminosyrorna kopplas ihop till proteiner.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'DNA är vår arvsmassa. Det finns i cellkärnan, packat i kromosomer.',
          'DNA består av kol, väte, syre, kväve och fosfor.',
          'DNA är en polymer av nukleotider. En nukleotid är ett socker, en fosfatgrupp och en kvävebas.',
          'Kvävebaserna heter A, T, C och G. DNA är en dubbelspiral av två kedjor. A sitter mot T och C mot G.',
          'En gen är en bit av DNA. Tre kvävebaser står för en aminosyra.',
          'Innan en cell delar sig kopieras DNA. Basparningen gör kopiorna lika.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
