/* 📘 STANDARD – ur doc/leveranser/grundamnen-molekyler/Kap1-D3-A-Grundamnen-molekyler-foreningar-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Ämnen sorteras efter sina atomslag' },
        { typ: 'text', text: 'Atomer kan sitta ihop och bilda molekyler. Genom att titta på vilka atomslag ett ämne innehåller kan vi sortera alla ämnen i två grupper: grundämnen och kemiska föreningar.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad en *molekyl* är och vad siffrorna i en kemisk formel betyder',
          'vad ett *grundämne* är',
          'vad en *kemisk förening* är och varför den har andra egenskaper än sina grundämnen',
          'att atomslagen i en förening finns i bestämda *proportioner|proportion*'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'molekyl', titel: 'En molekyl består av atomer som sitter ihop',
      block: [
        { typ: 'rubrik', text: 'En molekyl är två eller flera atomer tillsammans' },
        { typ: 'text', text: 'En *molekyl* består av två eller flera atomer som sitter tillsammans. Atomerna kan tillhöra samma atomslag eller olika atomslag.' },
        { typ: 'text', text: 'En syremolekyl består av två syreatomer och skrivs \\(\\ce{O2}\\)⁠. En vattenmolekyl består av två väteatomer och en syreatom och skrivs \\(\\ce{H2O}\\)⁠. En koldioxidmolekyl består av en kolatom och två syreatomer och skrivs \\(\\ce{CO2}\\)⁠.' },
        { typ: 'rubrik', text: 'Siffrorna i formeln räknar atomerna' },
        { typ: 'text', text: 'De små siffrorna i en kemisk formel visar hur många atomer av ett visst atomslag som finns i molekylen. I \\(\\ce{H2O}\\) visar tvåan att molekylen innehåller två väteatomer. Eftersom det inte står någon siffra efter O finns det bara en syreatom.' },
        // [BILD A1: vad siffrorna i H₂O och CO₂ betyder, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m3-a1.svg', bredd: 440, hojd: 214, beskrivning: 'Formlerna H₂O och CO₂ med molekylerna under. Linjer visar att H₂ är två väteatomer och O en syreatom i vatten, och att C är en kolatom och O₂ två syreatomer i koldioxid.', bildtext: 'Den lilla siffran gäller atomslaget precis framför. Utan siffra är det en atom.' },
        { typ: 'text', text: 'Genom att titta på vilka atomslag som ingår kan vi avgöra om ämnet är ett grundämne eller en kemisk förening.' }
      ]
    },
    {
      id: 'grundamne', titel: 'Ett grundämne består av ett enda atomslag',
      block: [
        { typ: 'rubrik', text: 'Grundämnen' },
        { typ: 'text', text: 'Ett *grundämne* är ett ämne som bara består av ett atomslag.' },
        { typ: 'text', text: 'Ett grundämne kan inte delas upp i enklare ämnen genom kemiska reaktioner. Vid en sådan reaktion kan atomer sättas ihop på nya sätt, men de behåller sina atomslag. En syreatom har fortfarande åtta protoner i kärnan även när den har satts ihop med atomer av andra atomslag.' },
        { typ: 'text', text: 'Det finns ungefär 90 grundämnen i naturen. Varje grundämne har sitt eget atomslag, och grundämnet och atomslaget har samma namn och samma kemiska beteckning. När vi talar om grundämnet syre menar vi själva ämnet, till exempel syrgasen i luften. När vi talar om atomslaget syre menar vi en sorts atom. Den kemiska beteckningen O står för syre. Formeln \\(\\ce{O2}\\) visar hur atomerna sitter ihop två och två i en syremolekyl.' },
        { typ: 'rubrik', text: 'Många grundämnen består av molekyler' },
        { typ: 'text', text: 'Syre är ett grundämne eftersom det bara innehåller syreatomer. I luften finns syret framför allt som molekyler med två syreatomer, \\(\\ce{O2}\\)⁠. Trots att varje syremolekyl består av två atomer är syre fortfarande ett grundämne — båda atomerna tillhör samma atomslag.' },
        { typ: 'text', text: 'Även väte och kväve förekommer som molekyler: \\(\\ce{H2}\\) är väte och \\(\\ce{N2}\\) är kväve. Båda är grundämnen, eftersom molekylerna bara innehåller ett atomslag.' },
        { typ: 'text', text: 'Alla grundämnen består inte av molekyler. Järn, koppar och andra metaller är också grundämnen, men deras atomer är ordnade på ett annat sätt. Vi återkommer till det när vi arbetar med kemiska bindningar.' },
        // [BILD A2: fyra grundämnen, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m3-a2.svg', bredd: 440, hojd: 186, beskrivning: 'Fyra rutor. Syre som molekyler av två syreatomer, väte som två väteatomer, kväve som två kväveatomer och järn som tätt packade järnatomer. Alla innehåller bara ett atomslag.', bildtext: 'Syre, väte och kväve består av molekyler med två atomer. Järn består av tätt packade atomer. Alla fyra är grundämnen, eftersom de bara har ett atomslag.' }
      ]
    },
    {
      id: 'forening', titel: 'En kemisk förening består av minst två atomslag',
      block: [
        { typ: 'rubrik', text: 'Kemiska föreningar' },
        { typ: 'text', text: 'En *kemisk förening* är ett ämne som innehåller minst två olika atomslag.' },
        { typ: 'text', text: 'Vatten, \\(\\ce{H2O}\\)⁠, är en kemisk förening eftersom varje vattenmolekyl innehåller både väteatomer och syreatomer. Koldioxid, \\(\\ce{CO2}\\)⁠, är också en kemisk förening, eftersom molekylen innehåller både kolatomer och syreatomer.' },
        { typ: 'rubrik', text: 'En förening har nya egenskaper' },
        { typ: 'text', text: 'En kemisk förening kan ha helt andra egenskaper än de grundämnen som den är uppbyggd av. Natrium är en mjuk metall som reagerar häftigt med vatten. Klor är en giftig gulgrön gas. När natrium och klor reagerar med varandra bildas natriumklorid, det vi kallar koksalt. Det är det vita, fasta ämne som vi strör på maten.' },
        // [BILD A3: natrium, klor och koksalt, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m3-a3.webp', bredd: 2172, hojd: 724, beskrivning: 'Tre bilder i rad. En blank bit natriummetall, plus, en glaskolv med blekt gulgrön klorgas, pil, en liten hög vitt koksalt.', bildtext: 'Natrium är en mjuk metall och klor en giftig gas. Föreningen natriumklorid, koksalt, har helt andra egenskaper än båda.' },
        { typ: 'rubrik', text: 'Atomslagen finns i bestämda proportioner' },
        { typ: 'text', text: 'Atomslagen i en kemisk förening finns alltid i samma *proportioner|proportion*. Det betyder att förhållandet mellan antalen atomer av de olika atomslagen är bestämt. I vatten finns alltid två väteatomer per syreatom. Det gäller i en droppe och i ett helt glas vatten. I koldioxid är förhållandet ett annat. Där finns två syreatomer per kolatom.' },
        { typ: 'text', text: 'En kemisk förening kan bara delas upp i sina grundämnen genom en kemisk reaktion. Vatten som kokar blir vattenånga och har fortfarande samma sammansättning. Om vatten delas upp till grundämnena väte och syre måste atomerna däremot sättas ihop på nya sätt. Samma atomslag finns då kvar, men de ingår i andra ämnen än tidigare.' },
        { typ: 'text', text: 'Det finns många miljoner kemiska föreningar, trots att det bara finns ungefär 90 grundämnen i naturen. Atomslagen kan kombineras på många sätt. Kol och syre kan till exempel bilda både koldioxid och kolmonoxid. De två föreningarna innehåller samma atomslag, men förhållandet mellan antalen kolatomer och syreatomer är olika.' },
        { typ: 'rubrik', text: 'Det är antalet olika atomslag som avgör' },
        { typ: 'text', text: 'Skillnaden mellan ett grundämne och en kemisk förening handlar alltså om hur många olika atomslag ämnet innehåller — inte om hur många atomer det är. Ett grundämne innehåller ett atomslag, en kemisk förening minst två.' },
        // [BILD A4: syremolekylen och vattenmolekylen, återanvänd grundamne-forening.webp]
        { typ: 'figur', namn: 'bild', bild: 'img/m3-a4.svg', bredd: 440, hojd: 172, beskrivning: 'Till vänster en syremolekyl, två lika stora röda syreatomer sammanbundna. Till höger en vattenmolekyl, en röd syreatom med två mindre vita väteatomer i en vinkel.', bildtext: 'Syremolekylen består av två atomer av samma slag och är därför ett grundämne. Vattenmolekylen innehåller två olika atomslag och är en kemisk förening. Det är antalet olika atomslag som avgör, inte antalet atomer.' },
        { typ: 'text', text: 'Alla kemiska föreningar består inte heller av molekyler. Vissa ämnen är i stället uppbyggda av joner.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En molekyl består av två eller flera atomer som sitter ihop. Siffrorna i formeln visar hur många atomer av varje atomslag molekylen har: \\(\\ce{H2O}\\) har två väteatomer och en syreatom.',
          'Ett grundämne består av bara ett atomslag, till exempel syre, \\(\\ce{O2}\\)⁠. Det finns ungefär 90 grundämnen i naturen.',
          'En kemisk förening består av minst två olika atomslag, till exempel vatten, \\(\\ce{H2O}\\)⁠. Den har andra egenskaper än sina grundämnen, och atomslagen finns alltid i samma proportioner.',
          'Det är antalet olika atomslag som avgör, inte antalet atomer.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
