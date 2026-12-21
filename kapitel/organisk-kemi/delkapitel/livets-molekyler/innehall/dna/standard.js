/* 📘 STANDARD – ur doc/leveranser/livets-molekyler/Kap2-D6-E-DNA-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'DNA innehåller instruktionerna för hur kroppen byggs upp' },
        { typ: 'text', text: 'I de tidigare texterna har du läst att proteiner är kedjor av aminosyror och att ordningen på aminosyrorna avgör vilket protein det blir. Men för att cellerna ska kunna tillverka rätt proteiner måste det finnas instruktioner för i vilken ordning aminosyrorna ska kopplas ihop.' },
        { typ: 'text', text: 'Dessa instruktioner finns i en mycket lång molekyl som kallas DNA. Trots att DNA innehåller information om hur tusentals olika proteiner ska tillverkas är molekylen uppbyggd av bara fyra olika sorters byggstenar.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad DNA är och vilken uppgift det har i kroppen',
          'vilka atomslag och byggstenar DNA består av',
          'hur DNA-molekylens två kedjor hålls ihop',
          'vad en gen är och hur den styr tillverkningen av ett protein',
          'hur DNA kopieras när en cell ska dela sig'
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
        { typ: 'text', text: 'Alla levande organismer består av *celler|cell*. En cell är den minsta levande enheten i en organism. Vissa organismer består av en enda cell, medan människokroppen består av ett mycket stort antal celler.' },
        { typ: 'text', text: 'I kroppen finns många olika sorters celler. Muskelceller kan dra ihop sig, nervceller kan överföra signaler och vissa celler i spottkörtlarna tillverkar enzymet amylas.' },
        { typ: 'text', text: 'Inuti nästan varje cell i kroppen finns en *cellkärna*. Den är en avgränsad del av cellen och innehåller nästan allt cellens DNA.' },
        { typ: 'rubrik', text: 'DNA är kroppens arvsmassa' },
        { typ: 'text', text: '*DNA* är en förkortning av det kemiska namnet deoxiribonukleinsyra. Det är en mycket lång molekyl som innehåller den information som cellerna behöver för att bland annat tillverka proteiner.' },
        { typ: 'text', text: 'DNA kallas också vår *arvsmassa*. Ett barn får ungefär hälften av sitt DNA från vardera föräldern.' },
        { typ: 'text', text: 'Nästan alla celler i kroppen innehåller samma DNA. En muskelcell och en nervcell innehåller alltså i stort sett samma instruktioner, trots att cellerna ser olika ut och har olika uppgifter.' },
        { typ: 'text', text: 'Skillnaden är att cellerna använder olika delar av instruktionerna och därför tillverkar olika proteiner.' },
        { typ: 'rubrik', text: 'DNA är tätt packat i kromosomer' },
        { typ: 'text', text: 'Om allt DNA i cellkärnan hos en vanlig kroppscell sträcktes ut skulle det tillsammans bli omkring två meter långt.' },
        { typ: 'text', text: 'För att så långa molekyler ska få plats i en cellkärna måste de vara mycket tätt packade. DNA är därför lindat runt proteiner och packat i flera steg.' },
        { typ: 'text', text: 'En lång DNA-molekyl tillsammans med de proteiner som den är packad med bildar en *kromosom*.' },
        { typ: 'text', text: 'Människan har normalt 46 kromosomer i varje vanlig kroppscell. Den information som finns i cellkärnans DNA är fördelad mellan dessa kromosomer.' },
        // [BILD K1: ny k6-e1, Från cell till DNA. Förebild SK s. 178 och SpK s. 208. Modell i fyra steg från vänster till höger, som en inzoomning: en cell med cellkärnan markerad, cellkärnan med kromosomer, en kromosom, och en bit av kromosomen upplindad till en dubbelspiral. Tunna linjer visar var varje steg är förstorat ifrån. Alt: ”Fyra steg där bilden zoomar in: en cell, cellkärnan med kromosomer, en kromosom, och DNA-molekylen som en dubbelspiral.” Bildtext Standard: ”DNA finns i cellkärnan, tätt packat i kromosomer.” Bildtext Enkel: ”Cell, cellkärna, kromosom, DNA.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-e1.svg', bredd: 680, hojd: 224, beskrivning: 'Fyra steg där bilden zoomar in: en cell, cellkärnan med kromosomer, en kromosom, och DNA-molekylen som en dubbelspiral.', bildtext: 'DNA finns i cellkärnan, tätt packat i kromosomer.' }
      ]
    },
    {
      id: 'nukleotider', titel: 'DNA är en polymer med fyra olika byggstenar',
      block: [
        { typ: 'rubrik', text: 'Nukleotider bygger upp DNA' },
        { typ: 'text', text: 'I texten om kolhydrater fick du läsa att stärkelse är en polymer som består av många glukosenheter. Proteiner är också polymerer, men deras byggstenar är aminosyror.' },
        { typ: 'text', text: 'Även DNA är en polymer. Byggstenarna i DNA kallas *nukleotider|nukleotid*.' },
        { typ: 'text', text: 'Varje nukleotid består av tre delar. Den innehåller en sockermolekyl som heter *deoxiribos*, en *fosfatgrupp* och en *kvävebas*.' },
        { typ: 'text', text: 'Deoxiribos är en sockerart där atomerna bildar en ring. Fosfatgruppen innehåller fosfor och syre. Kvävebasen innehåller bland annat kol och kväve.' },
        { typ: 'text', text: 'Tillsammans innehåller DNA fem olika atomslag. De är kol, väte, syre, kväve och fosfor.' },
        { typ: 'text', text: 'Fosforn i fosfatgrupperna skiljer DNA från de kolhydrater och vanliga fetter som vi tidigare har studerat. De flesta proteiner innehåller inte heller fosfor.' },
        // [BILD K2: ny k6-e2, En nukleotid. Förebild SK s. 178. Modell: en femhörning (sockret deoxiribos, märkt ”socker”), till vänster om den en cirkel med P (märkt ”fosfatgrupp”), och till höger en rektangel (märkt ”kvävebas”). Under: fyra likadana nukleotider där bara rektangeln har olika färg och bokstav A, T, C och G. Alt: ”En nukleotid består av en fosfatgrupp, ett socker och en kvävebas. Under visas de fyra sorternas nukleotider, som bara skiljer sig i kvävebasen: A, T, C och G.” Bildtext Standard: ”Socker, fosfat och kvävebas. Det är bara kvävebasen som skiljer nukleotiderna åt.” Bildtext Enkel: ”En nukleotid har tre delar. Det finns fyra sorter: A, T, C och G.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-e2.svg', bredd: 640, hojd: 258, beskrivning: 'En nukleotid består av en fosfatgrupp, ett socker och en kvävebas. Under visas de fyra sorternas nukleotider, som bara skiljer sig i kvävebasen: A, T, C och G.', bildtext: 'Socker, fosfat och kvävebas. Det är bara kvävebasen som skiljer nukleotiderna åt.' },
        { typ: 'rubrik', text: 'Socker och fosfat bildar kedjans ryggrad' },
        { typ: 'text', text: 'Nukleotiderna kopplas ihop med kovalenta bindningar till en lång kedja. Fosfatgruppen i en nukleotid binder samman sockermolekylerna i två intilliggande nukleotider.' },
        { typ: 'text', text: 'Längs kedjan växlar därför socker och fosfat hela tiden. Tillsammans bildar de det som brukar kallas DNA-kedjans ryggrad.' },
        { typ: 'text', text: 'På varje sockermolekyl sitter en kvävebas som sticker ut från ryggraden.' },
        { typ: 'text', text: 'Sockret och fosfatgruppen är likadana i alla nukleotider i DNA. Det som skiljer nukleotiderna åt är vilken kvävebas de innehåller.' },
        { typ: 'rubrik', text: 'De fyra kvävebaserna bildar ett kemiskt alfabet' },
        { typ: 'text', text: 'I DNA finns fyra olika kvävebaser. De har var sitt namn och brukar förkortas med en bokstav.' },
        { typ: 'punkter', punkter: [
          'Adenin förkortas A.',
          'Tymin förkortas T.',
          'Cytosin förkortas C.',
          'Guanin förkortas G.'
        ] },
        { typ: 'text', text: 'Eftersom det finns fyra olika kvävebaser finns det också fyra olika sorters nukleotider i DNA.' },
        { typ: 'text', text: 'De fyra bokstäverna kan jämföras med ett alfabet. Med ett alfabet kan man skriva många olika ord genom att placera bokstäverna i olika ordning. På samma sätt kan DNA innehålla stora mängder information genom att nukleotiderna sitter i olika ordning.' },
        { typ: 'text', text: 'Det är alltså ordningen på kvävebaserna som bär informationen i DNA.' },
        { typ: 'rubrik', text: 'Två kedjor bildar en dubbelspiral' },
        { typ: 'text', text: 'En DNA-molekyl består av två långa kedjor av nukleotider. Kedjorna är vridna runt varandra och bildar en *dubbelspiral*.' },
        { typ: 'text', text: 'DNA-molekylen kan liknas vid en vriden stege. Socker och fosfat bildar stegens sidor. Kvävebaserna bildar tillsammans stegpinnarna.' },
        { typ: 'text', text: 'En kvävebas i den ena kedjan sitter mitt emot en kvävebas i den andra kedjan. De båda kvävebaserna hålls ihop av svaga bindningar.' },
        { typ: 'text', text: 'Kvävebaserna passar ihop på ett bestämt sätt. Adenin sitter mot tymin och cytosin sitter mot guanin. A passar alltså ihop med T och C passar ihop med G.' },
        { typ: 'text', text: 'Detta kallas *basparning*.' },
        { typ: 'text', text: 'Basparningen innebär att ordningen på kvävebaserna i den ena kedjan bestämmer ordningen i den andra. Om den ena kedjan har ordningen A, T, C, G måste den andra ha ordningen T, A, G, C mitt emot.' },
        // [BILD K3: ny k6-e3, DNA som en vriden stege. Förebild SK s. 180 och SpK s. 209. Två delar. Till vänster en kort dubbelspiral, vriden. Till höger samma bit utsträckt som en rak stege: sidorna av omväxlande femhörningar (socker) och cirklar (fosfat), stegpinnarna av två rektanglar som möts i mitten, med bokstäverna A–T, T–A, C–G, G–C, A–T. Samma färg för A, T, C och G som i k6-e2. Alt: ”DNA ritat som en vriden stege och som en rak stege. Sidorna är socker och fosfat. Stegpinnarna är kvävebaser i par: A mot T och C mot G.” Bildtext Standard: ”Sidorna är socker och fosfat, stegpinnarna är baspar. A sitter alltid mot T och C mot G.” Bildtext Enkel: ”A passar med T, och C passar med G.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-e3.svg', bredd: 640, hojd: 310, beskrivning: 'DNA ritat som en vriden stege och som en rak stege. Sidorna är socker och fosfat. Stegpinnarna är kvävebaser i par: A mot T och C mot G.', bildtext: 'Sidorna är socker och fosfat, stegpinnarna är baspar. A sitter alltid mot T och C mot G.' }
      ]
    },
    {
      id: 'gener', titel: 'Gener innehåller instruktioner för att tillverka proteiner',
      block: [
        { typ: 'rubrik', text: 'En gen är en del av DNA-molekylen' },
        { typ: 'text', text: 'En *gen* är ett avsnitt av DNA som innehåller information som cellen använder för en bestämd uppgift. Många gener innehåller instruktioner för hur ett visst protein ska byggas upp.' },
        { typ: 'text', text: 'En kromosom innehåller många olika gener. Människan har omkring 20 000 gener som innehåller instruktioner för att tillverka proteiner.' },
        { typ: 'text', text: 'En sådan gen kan jämföras med en ritning till ett protein. Ritningen beskriver i vilken ordning aminosyrorna ska kopplas ihop.' },
        { typ: 'rubrik', text: 'Tre kvävebaser i rad motsvarar en aminosyra' },
        { typ: 'text', text: 'I texten om proteiner fick du läsa att kroppen använder tjugo olika sorters aminosyror för att bygga proteiner. I DNA finns bara fyra olika kvävebaser.' },
        { typ: 'text', text: 'För att kunna ge instruktioner för alla aminosyrorna läser cellen informationen i grupper om tre kvävebaser.' },
        { typ: 'text', text: 'En sådan grupp kan motsvara en bestämd aminosyra. Nästa grupp anger vilken aminosyra som ska kopplas till den första. Vissa grupper markerar i stället att tillverkningen ska avslutas.' },
        { typ: 'text', text: 'Sambandet mellan ordningen på kvävebaserna och ordningen på aminosyrorna kallas *den genetiska koden|genetiska koden*.' },
        { typ: 'text', text: 'Genom att kombinera de fyra kvävebaserna på olika sätt kan DNA innehålla instruktioner för hur alla kroppens olika proteiner ska tillverkas.' },
        // [BILD K4: ny k6-e4, Från gen till protein. Modell i två rader. Övre raden: en bit av en DNA-kedja med tolv baser, uppdelad i fyra grupper om tre med tunna ramar. Nedre raden: fyra kulor (aminosyror) i olika färger, var och en under sin grupp, ihopkopplade till en kort kedja. Pilar från varje grupp ner till sin kula. Inga namn på aminosyrorna. Alt: ”En bit DNA med tolv kvävebaser delas i fyra grupper om tre. Varje grupp motsvarar en aminosyra, och de fyra aminosyrorna kopplas ihop i samma ordning.” Bildtext Standard: ”Tre kvävebaser motsvarar en aminosyra. Genens ordning blir proteinets ordning.” Bildtext Enkel: ”Tre bokstäver i DNA ger en aminosyra.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-e4.svg', bredd: 640, hojd: 220, beskrivning: 'En bit DNA med tolv kvävebaser delas i fyra grupper om tre. Varje grupp motsvarar en aminosyra, och de fyra aminosyrorna kopplas ihop i samma ordning.', bildtext: 'Tre kvävebaser motsvarar en aminosyra. Genens ordning blir proteinets ordning.' },
        { typ: 'rubrik', text: 'DNA styr vilka enzymer cellen tillverkar' },
        { typ: 'text', text: 'När en cell tillverkar ett protein använder den informationen i en gen. Aminosyrorna kopplas ihop i den ordning som informationen anger.' },
        { typ: 'text', text: 'Kedjan av aminosyror viks sedan till en bestämd form. Som du tidigare har läst är det proteinets form som avgör vad det kan göra.' },
        { typ: 'text', text: 'En gen innehåller till exempel instruktioner för hur enzymet amylas ska byggas upp. Aminosyrornas ordning gör att enzymet får en form som passar stärkelse.' },
        { typ: 'text', text: 'Eftersom nästan alla enzymer är proteiner styr DNA också vilka enzymer cellen kan tillverka. På så sätt påverkar DNA vilka kemiska reaktioner som kan ske i cellen.' }
      ]
    },
    {
      id: 'kopiering', titel: 'DNA kopieras innan cellen delar sig',
      block: [
        { typ: 'rubrik', text: 'De två kedjorna skiljs åt' },
        { typ: 'text', text: 'När kroppen växer och när gamla celler ersätts bildas nya celler genom *celldelning*. En cell delar sig då och bildar två nya celler.' },
        { typ: 'text', text: 'Båda de nya cellerna behöver samma genetiska information som den ursprungliga cellen. Därför måste DNA kopieras innan cellen delar sig.' },
        { typ: 'text', text: 'Först bryter enzymer de svaga bindningarna mellan kvävebaserna. De två DNA-kedjorna skiljs åt, ungefär som när en dragkedja öppnas.' },
        { typ: 'text', text: 'Kedjornas ryggrader av socker och fosfat är fortfarande hela.' },
        { typ: 'rubrik', text: 'Varje kedja fungerar som en mall för en ny kedja' },
        { typ: 'text', text: 'I cellen finns fria nukleotider som används för att bygga nytt DNA. Enzymer kopplar ihop nukleotiderna till en ny kedja längs var och en av de ursprungliga kedjorna.' },
        { typ: 'text', text: 'Det är basparningen som avgör vilken nukleotid som sätts på varje plats.' },
        { typ: 'text', text: 'Mitt emot ett A placeras ett T och mitt emot ett T placeras ett A. På samma sätt placeras ett G mitt emot ett C och ett C mitt emot ett G.' },
        { typ: 'text', text: 'På så sätt fungerar varje ursprunglig kedja som en mall för en ny kedja.' },
        // [BILD K5: ny k6-e5, DNA kopieras. Förebild SK s. 180. Modell. Överst en rak DNA-stege med fem baspar. I mitten öppnas stegen som en dragkedja, och de två halvorna glider isär. Nederst två nya stegar, var och en med en gammal halva (mörk) och en ny halva (ljus, i signaturfärg), med samma baspar som den ursprungliga. Alt: ”En DNA-stege öppnas som en dragkedja. Längs varje halva byggs en ny halva med rätt baspar. Det blir två likadana stegar, var och en med en gammal och en ny halva.” Bildtext Standard: ”Varje kedja blir mall för en ny. Basparningen gör kopiorna lika.” Bildtext Enkel: ”DNA öppnas som en dragkedja, och två nya likadana DNA byggs.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-e5.svg', bredd: 640, hojd: 424, beskrivning: 'En DNA-stege öppnas som en dragkedja. Längs varje halva byggs en ny halva med rätt baspar. Det blir två likadana stegar, var och en med en gammal och en ny halva.', bildtext: 'Varje kedja blir mall för en ny. Basparningen gör kopiorna lika.' },
        { typ: 'rubrik', text: 'De nya cellerna får samma genetiska information' },
        { typ: 'text', text: 'När kopieringen är klar har det bildats två DNA-molekyler. Varje DNA-molekyl består av en ursprunglig kedja och en nybyggd kedja.' },
        { typ: 'text', text: 'Basparningen gör att de båda DNA-molekylerna normalt får exakt samma ordning på kvävebaserna som den ursprungliga DNA-molekylen.' },
        { typ: 'text', text: 'När cellen sedan delar sig fördelas kromosomerna så att båda de nya cellerna får en fullständig uppsättning av den genetiska informationen.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'DNA är vår arvsmassa och innehåller bland annat instruktioner för hur cellerna ska tillverka proteiner. DNA är packat i kromosomer i cellkärnan.',
          'DNA består av atomslagen kol, väte, syre, kväve och fosfor.',
          'DNA är en polymer av nukleotider. Varje nukleotid består av sockret deoxiribos, en fosfatgrupp och en kvävebas.',
          'De fyra kvävebaserna är adenin, tymin, cytosin och guanin. DNA består av två kedjor i en dubbelspiral. A sitter mot T och C sitter mot G.',
          'En gen är ett avsnitt av DNA. I en gen som innehåller instruktioner för ett protein bestämmer ordningen på kvävebaserna i vilken ordning aminosyrorna ska kopplas ihop.',
          'Innan en cell delar sig kopieras DNA med hjälp av enzymer. Basparningen gör att de nya cellerna normalt får samma genetiska information.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
