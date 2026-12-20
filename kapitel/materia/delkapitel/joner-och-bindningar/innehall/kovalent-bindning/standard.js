/* 📘 STANDARD – ur doc/leveranser/joner-och-bindningar/Kap1-D5-C-Kovalent-bindning-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Icke-metaller delar i stället för att lämna' },
        { typ: 'text', text: 'När en metall reagerar med en icke-metall kan elektroner gå över från den ena atomen till den andra. När två icke-metallatomer bildar en molekyl får de i stället fullt yttersta skal genom att dela på elektroner. Hur de delade elektronerna fördelas påverkar molekylens egenskaper.' },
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
        { typ: 'rubrik', text: 'Ingen av atomerna lämnar ifrån sig elektroner' },
        { typ: 'text', text: 'Många icke-metallatomer har nästan fullt yttersta elektronskal. När två sådana atomer bildar en molekyl lämnar ingen av dem ifrån sig elektroner till den andra. I stället delar de på några av sina valenselektroner.' },
        { typ: 'text', text: 'Två elektroner som atomerna delar på bildar ett gemensamt *elektronpar*. De negativt laddade elektronerna dras till båda de positivt laddade atomkärnorna. På så sätt hålls atomerna ihop.' },
        { typ: 'text', text: 'Bindningen som bildas när atomer delar på ett elektronpar kallas en *kovalent bindning*, eller elektronparbindning. Det är kovalenta bindningar som håller ihop atomerna i molekyler.' },
        { typ: 'rubrik', text: 'Väte och klor bildar molekyler med ett gemensamt elektronpar' },
        { typ: 'text', text: 'En väteatom har en enda elektron. Det innersta elektronskalet rymmer två elektroner.' },
        { typ: 'text', text: 'När två väteatomer delar på sina elektroner bildas ett gemensamt elektronpar. Båda elektronerna räknas till båda atomerna. Varje väteatom får då ett fullt elektronskal med två elektroner, samma elektronfördelning som ädelgasen helium. Så bildas vätgasmolekylen \\(\\ce{H2}\\)⁠.' },
        { typ: 'text', text: 'En kloratom har sju valenselektroner. När två kloratomer bildar en molekyl bidrar de med en elektron var till ett gemensamt elektronpar.' },
        { typ: 'text', text: 'Varje kloratom har då sex egna elektroner och två gemensamma elektroner i sitt yttersta skal. Tillsammans blir det åtta elektroner, samma som hos ädelgasen argon. Så bildas klormolekylen \\(\\ce{Cl2}\\)⁠.' },
        // [BILD C1: två väteatomer bildar vätgasmolekylen och två kloratomer bildar klormolekylen, förlopp: 1. två fria atomer med alla elektroner i det yttersta skalet utritade (väte 1, klor 7), 2. skalen går in i varandra och en elektron från varje atom bildar ett gemensamt elektronpar i överlappet, 3. molekylen där varje atoms yttersta skal visar alla sina elektroner så att det går att räkna till fullt skal (väte: 2, klor: 6 egna + 2 gemensamma = 8), strukturformeln H–H respektive Cl–Cl bredvid. Inre skal ritas tunnare]
        { typ: 'figur', namn: 'bild', bild: 'img/m5-c1.svg', bredd: 440, hojd: 250, beskrivning: 'Två väteatomer och två kloratomer bildar molekyler genom att dela på ett elektronpar. I molekylerna har varje väteatom två elektroner och varje kloratom åtta i yttersta skalet. Strukturformlerna H–H och Cl–Cl står bredvid.', bildtext: 'Atomerna delar på ett elektronpar. Räkna elektronerna i varje atoms yttersta skal.' },
        { typ: 'text', text: 'Både väteatomerna och kloratomerna får alltså ädelgasstruktur genom att dela på elektroner.' }
      ]
    },
    {
      id: 'rita', titel: 'Elektronparen kan ritas på två sätt',
      block: [
        { typ: 'rubrik', text: 'Skalmodellen visar elektronerna' },
        { typ: 'text', text: 'I en skalmodell av en molekyl ritas atomernas yttersta elektronskal så att de går in i varandra.' },
        { typ: 'text', text: 'Det gemensamma elektronparet ritas i det område där skalen överlappar varandra. Elektronerna hamnar då innanför båda atomernas skal.' },
        { typ: 'text', text: 'I modellen går det att räkna elektronerna i varje atoms yttersta skal och se hur båda atomerna får fullt skal.' },
        { typ: 'rubrik', text: 'Strukturformeln visar bindningarna med streck' },
        { typ: 'text', text: 'I en *strukturformel* visas varje gemensamt elektronpar med ett streck mellan atomernas kemiska tecken.' },
        { typ: 'text', text: 'Vätgasmolekylen skrivs H–H och klormolekylen skrivs Cl–Cl. Strecket visar att atomerna delar på ett elektronpar.' },
        { typ: 'text', text: 'En syreatom har sex valenselektroner. I vattenmolekylen \\(\\ce{H2O}\\) delar syreatomen ett elektronpar med var och en av två väteatomer.' },
        { typ: 'text', text: 'Syreatomen har då fyra egna elektroner och fyra gemensamma elektroner i sitt yttersta skal. Det blir sammanlagt åtta elektroner. Varje väteatom har två elektroner i sitt skal.' },
        // [BILD C2: vattenmolekylen som skalmodell, vinklad, där varje atoms yttersta skal visar alla sina elektroner så att det går att räkna till fullt skal (syre: 4 egna + 4 gemensamma = 8, varje väte: 2), de två gemensamma elektronparen i överlappen mot var sin väteatom, strukturformeln H–O–H bredvid. Inre skal ritas tunnare, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m5-c2.svg', bredd: 440, hojd: 184, beskrivning: 'Vinklad skalmodell av en vattenmolekyl där syreatomen har åtta elektroner i yttersta skalet, varav två gemensamma elektronpar med var sin väteatom. Strukturformeln H–O–H står bredvid.', bildtext: 'Syreatomen delar ett elektronpar med var och en av väteatomerna. Molekylen är vinklad.' },
        { typ: 'text', text: 'Vattnets strukturformel skrivs H–O–H. Den visar vilka atomer som sitter ihop. I verkligheten är vattenmolekylen vinklad.' },
        { typ: 'rubrik', text: 'Atomer kan dela på två elektronpar' },
        { typ: 'text', text: 'I en syrgasmolekyl, \\(\\ce{O2}\\)⁠, har båda syreatomerna från början sex valenselektroner. För att båda ska få fullt yttersta skal behöver de dela på två elektronpar.' },
        { typ: 'text', text: 'En sådan bindning kallas en *dubbelbindning*. Den visas med två streck i strukturformeln O=O. Tillsammans motsvarar strecken fyra gemensamma elektroner.' },
        // [BILD C3: syrgasmolekylen som skalmodell där varje atoms yttersta skal visar alla sina elektroner så att det går att räkna till fullt skal (4 egna + 4 gemensamma = 8 per syreatom), de två gemensamma elektronparen i överlappet, strukturformeln O=O bredvid. Inre skal ritas tunnare, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m5-c3.svg', bredd: 440, hojd: 118, beskrivning: 'Skalmodell av en syrgasmolekyl där atomerna delar på två elektronpar och båda har åtta elektroner i yttersta skalet. Strukturformeln O=O står bredvid.', bildtext: 'Syreatomerna delar på två elektronpar, en dubbelbindning.' }
      ]
    },
    {
      id: 'polar', titel: 'Vattenmolekylen har en negativ och en positiv sida',
      block: [
        { typ: 'rubrik', text: 'Syreatomen drar hårdare i elektronerna' },
        { typ: 'text', text: 'I vätgasmolekylen tillhör båda atomerna samma atomslag. De drar därför lika mycket i de gemensamma elektronerna. Elektronerna är jämnt fördelade mellan atomerna. Detsamma gäller i klormolekylen.' },
        { typ: 'text', text: 'I vattenmolekylen drar syreatomen hårdare i de gemensamma elektronerna än väteatomerna gör. Elektronerna befinner sig därför oftare närmare syreatomen.' },
        { typ: 'text', text: 'Eftersom elektronerna är negativt laddade blir området kring syreatomen svagt negativt laddat. Områdena kring väteatomerna blir svagt positivt laddade.' },
        { typ: 'text', text: 'Vattenmolekylens vinklade form gör att båda väteatomerna hamnar på samma sida av molekylen. Molekylen får därför en svagt positiv sida och en svagt negativ sida, trots att den som helhet är oladdad.' },
        // [BILD C4: polär och opolär molekyl, den vinklade vattenmolekylen med svagt negativ sida vid syreatomen och svagt positiv sida vid väteatomerna bredvid vätgasmolekylen med jämnt fördelade elektroner, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m5-c4.svg', bredd: 440, hojd: 176, beskrivning: 'En vinklad vattenmolekyl med svagt negativ sida vid syret och svagt positiv sida vid vätena, bredvid en vätgasmolekyl med jämnt fördelade elektroner. Vatten är polärt och vätgas opolär.', bildtext: 'Syret drar hårdare i elektronerna, och den vinklade vattenmolekylen får en negativ och en positiv sida.' },
        { typ: 'text', text: 'En molekyl med en sådan ojämn fördelning av laddningen kallas *polär*. Molekyler som \\(\\ce{H2}\\) och \\(\\ce{Cl2}\\)⁠, där laddningen är jämnt fördelad, kallas *opolära|opolär*.' },
        { typ: 'text', text: 'Att vattenmolekylen är polär förklarar hur vatten kan lösa salter. Den negativa sidan dras till positiva joner och den positiva sidan till negativa joner. Vattenmolekylerna kan därför dra loss joner från en saltkristall.' },
        { typ: 'rubrik', text: 'Ämnen av molekyler skiljer sig från salter' },
        { typ: 'text', text: 'De kovalenta bindningarna mellan atomerna inne i en molekyl är starka. Krafterna som håller ihop olika molekyler är däremot oftast mycket svagare.' },
        { typ: 'text', text: 'Därför är många ämnen som består av molekyler gaser eller vätskor vid rumstemperatur. Syrgas och koldioxid är gaser och vatten är en vätska. Natriumklorid, med sina starka jonbindningar, smälter först vid 801 °C.' },
        { typ: 'text', text: 'Ämnen som består av oladdade molekyler saknar i regel rörliga joner. Därför leder de vanligtvis inte elektrisk ström.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'När två icke-metallatomer bildar en molekyl delar de på elektroner. Två delade elektroner är ett elektronpar, och bindningen kallas kovalent bindning eller elektronparbindning.',
          'I vätgas får varje väteatom två elektroner som helium, och i klorgas får varje kloratom åtta som argon.',
          'I en skalmodell ritas det delade elektronparet där skalen går in i varandra. I en strukturformel blir varje elektronpar ett streck: H–H, Cl–Cl och H–O–H. Syrgas har en dubbelbindning, O=O.',
          'I vattenmolekylen drar syreatomen hårdare i elektronerna. Eftersom molekylen är vinklad får den en svagt negativ och en svagt positiv sida. Den är polär. \\(\\ce{H2}\\) och \\(\\ce{Cl2}\\) är opolära.',
          'Molekylerna hålls bara svagt ihop med varandra. Därför är många ämnen av molekyler gaser eller vätskor, och de leder inte ström.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
