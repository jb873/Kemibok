/* 📗 ENKEL – ur doc/leveranser/joner-och-bindningar/Kap1-D5-C-Kovalent-bindning-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Icke-metaller delar i stället för att lämna' },
        { typ: 'text', text: 'När natrium och klor reagerar går en elektron över från natrium till klor. Men när två icke-metaller möts går ingen elektron över. Atomerna delar i stället på elektroner. Så bildas molekyler.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad en *kovalent bindning* är och hur atomerna i en molekyl delar på *elektronpar|elektronpar*',
          'hur en molekyl ritas med skalmodell och *strukturformel*',
          'varför vattenmolekylen är *polär* och hur ämnen av molekyler skiljer sig från salter'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'elektronpar', titel: 'Icke-metaller delar på elektroner',
      block: [
        { typ: 'rubrik', text: 'Atomerna delar' },
        { typ: 'text', text: 'Icke-metaller har nästan fullt yttersta skal. När två icke-metallatomer möts lämnar ingen av dem ifrån sig elektroner. I stället delar de på elektroner.' },
        { typ: 'text', text: 'Två elektroner som atomerna delar på kallas ett *elektronpar*. Elektronerna är negativa. De dras till båda atomernas positiva kärnor. Det håller ihop atomerna.' },
        { typ: 'text', text: 'Bindningen kallas *kovalent bindning*. Ett annat namn är elektronparbindning. Kovalenta bindningar håller ihop atomerna i molekyler.' },
        { typ: 'rubrik', text: 'Vätgas' },
        { typ: 'text', text: 'Så här bildas en vätgasmolekyl:' },
        { typ: 'numrerad', punkter: [
          'En väteatom har en elektron. Det innersta skalet har plats för två.',
          'Två väteatomer kommer nära varandra.',
          'De delar på sina två elektroner. Det blir ett elektronpar.',
          'Båda elektronerna räknas till båda atomerna. Nu har varje väteatom två elektroner, som ädelgasen helium.'
        ] },
        { typ: 'text', text: 'Molekylen skrivs \\(\\ce{H2}\\)⁠.' },
        { typ: 'rubrik', text: 'Klorgas' },
        { typ: 'text', text: 'Så här bildas en klormolekyl:' },
        { typ: 'numrerad', punkter: [
          'En kloratom har sju valenselektroner. Det saknas en för att skalet ska bli fullt.',
          'Två kloratomer ger en elektron var till ett gemensamt elektronpar.',
          'Varje kloratom har nu sex egna och två gemensamma elektroner. Det blir åtta, som ädelgasen argon.'
        ] },
        { typ: 'text', text: 'Molekylen skrivs \\(\\ce{Cl2}\\)⁠.' },
        // [BILD C1: två väteatomer bildar vätgasmolekylen och två kloratomer bildar klormolekylen, förlopp: 1. två fria atomer med alla elektroner i det yttersta skalet utritade (väte 1, klor 7), 2. skalen går in i varandra och en elektron från varje atom bildar ett gemensamt elektronpar i överlappet, 3. molekylen där varje atoms yttersta skal visar alla sina elektroner så att det går att räkna till fullt skal (väte: 2, klor: 6 egna + 2 gemensamma = 8), strukturformeln H–H respektive Cl–Cl bredvid. Inre skal ritas tunnare]
        { typ: 'figur', namn: 'bild', bild: 'img/m5-c1.svg', bredd: 440, hojd: 250, beskrivning: 'Två väteatomer och två kloratomer bildar molekyler genom att dela på ett elektronpar. I molekylerna har varje väteatom två elektroner och varje kloratom åtta i yttersta skalet. Strukturformlerna H–H och Cl–Cl står bredvid.', bildtext: 'Det gemensamma paret räknas till båda atomerna. Då blir båda skalen fulla.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: i en kovalent bindning delar två atomer på ett elektronpar, och då får båda fullt yttersta skal.' }
      ]
    },
    {
      id: 'rita', titel: 'Elektronparen kan ritas på två sätt',
      block: [
        { typ: 'rubrik', text: 'Skalmodellen' },
        { typ: 'text', text: 'I en skalmodell ritar man atomernas yttersta skal så att de går in i varandra. Det delade elektronparet ritas där skalen möts. Då kan du räkna elektronerna i varje skal och se att båda är fulla.' },
        { typ: 'rubrik', text: 'Strukturformeln' },
        { typ: 'text', text: 'I en *strukturformel* ritar man ett streck för varje delat elektronpar. Vätgas skrivs H–H. Klorgas skrivs Cl–Cl.' },
        { typ: 'rubrik', text: 'Vatten' },
        { typ: 'text', text: 'En syreatom har sex valenselektroner. Det saknas två. Syreatomen delar därför ett elektronpar med en väteatom och ett elektronpar med en annan väteatom. Då har syreatomen åtta elektroner i yttersta skalet, och varje väteatom har två.' },
        { typ: 'text', text: 'Strukturformeln för vatten är H–O–H. Men molekylen är inte rak i verkligheten. Den är vinklad, ungefär som ett V.' },
        // [BILD C2: vattenmolekylen som skalmodell, vinklad, där varje atoms yttersta skal visar alla sina elektroner så att det går att räkna till fullt skal (syre: 4 egna + 4 gemensamma = 8, varje väte: 2), de två gemensamma elektronparen i överlappen mot var sin väteatom, strukturformeln H–O–H bredvid. Inre skal ritas tunnare, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m5-c2.svg', bredd: 440, hojd: 184, beskrivning: 'Vinklad skalmodell av en vattenmolekyl där syreatomen har åtta elektroner i yttersta skalet, varav två gemensamma elektronpar med var sin väteatom. Strukturformeln H–O–H står bredvid.', bildtext: 'Syret får åtta elektroner och varje väte två.' },
        { typ: 'rubrik', text: 'Två elektronpar' },
        { typ: 'text', text: 'I syrgas delar de två syreatomerna på två elektronpar. Det kallas en *dubbelbindning*. Den skrivs med två streck: O=O.' },
        // [BILD C3: syrgasmolekylen som skalmodell där varje atoms yttersta skal visar alla sina elektroner så att det går att räkna till fullt skal (4 egna + 4 gemensamma = 8 per syreatom), de två gemensamma elektronparen i överlappet, strukturformeln O=O bredvid. Inre skal ritas tunnare, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m5-c3.svg', bredd: 440, hojd: 118, beskrivning: 'Skalmodell av en syrgasmolekyl där atomerna delar på två elektronpar och båda har åtta elektroner i yttersta skalet. Strukturformeln O=O står bredvid.', bildtext: 'Två elektronpar ger två streck.' }
      ]
    },
    {
      id: 'polar', titel: 'Vattenmolekylen har en negativ och en positiv sida',
      block: [
        { typ: 'rubrik', text: 'Lika eller olika' },
        { typ: 'text', text: 'I vätgas är båda atomerna likadana. De drar lika mycket i elektronerna. Elektronerna sitter mitt emellan. Samma sak gäller klorgas.' },
        { typ: 'text', text: 'I vatten drar syreatomen hårdare än väteatomerna. Elektronerna är därför oftare närmare syret.' },
        { typ: 'rubrik', text: 'Två sidor' },
        { typ: 'text', text: 'Elektronerna är negativa. Därför blir det lite negativt vid syret och lite positivt vid vätena. Molekylen är vinklad, så båda vätena sitter på samma sida. Vattenmolekylen får en negativ sida och en positiv sida.' },
        // [BILD C4: polär och opolär molekyl, den vinklade vattenmolekylen med svagt negativ sida vid syreatomen och svagt positiv sida vid väteatomerna bredvid vätgasmolekylen med jämnt fördelade elektroner, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m5-c4.svg', bredd: 440, hojd: 176, beskrivning: 'En vinklad vattenmolekyl med svagt negativ sida vid syret och svagt positiv sida vid vätena, bredvid en vätgasmolekyl med jämnt fördelade elektroner. Vatten är polärt och vätgas opolär.', bildtext: 'Vatten har en minussida och en plussida. Vätgas har det inte.' },
        { typ: 'text', text: 'En molekyl med en negativ och en positiv sida kallas *polär*. Vätgas och klorgas har ingen sådan skillnad. De kallas *opolära|opolär*.' },
        { typ: 'rubrik', text: 'Därför löser vatten salt' },
        { typ: 'text', text: 'Nu kan du förstå varför vatten löser salt. Vattnets negativa sida dras till de positiva jonerna. Den positiva sidan dras till de negativa jonerna. Så drar vattenmolekylerna loss jonerna ur kristallen.' },
        { typ: 'rubrik', text: 'Molekyler och salter är olika' },
        { typ: 'text', text: 'Bindningarna inne i en molekyl är starka. Men molekylerna hålls bara svagt ihop med varandra. Därför är många ämnen av molekyler gaser eller vätskor, som syrgas, koldioxid och vatten. Koksalt smälter först vid 801 °C.' },
        { typ: 'text', text: 'Ämnen av molekyler har inga joner som kan röra sig. Därför leder de inte ström.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'I en kovalent bindning delar två atomer på ett elektronpar. Så bildas molekyler av icke-metaller.',
          'Väteatomerna i \\(\\ce{H2}\\) får två elektroner som helium. Kloratomerna i \\(\\ce{Cl2}\\) får åtta som argon.',
          'I en strukturformel blir varje elektronpar ett streck: H–H, Cl–Cl, H–O–H. Syrgas har en dubbelbindning, O=O.',
          'Vattenmolekylen är vinklad och har en negativ och en positiv sida. Den är polär. Därför löser vatten salt.',
          'Många ämnen av molekyler är gaser eller vätskor, och de leder inte ström.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
