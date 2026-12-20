/* 📗 ENKEL – ur doc/leveranser/grundamnen-molekyler/Kap1-D3-A-Grundamnen-molekyler-foreningar-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Ämnen sorteras efter sina atomslag' },
        { typ: 'text', text: 'Du vet att allt är byggt av atomer, och att det finns ungefär 90 sorters atomer i naturen. Men det finns miljontals olika ämnen. Hur går det ihop? Svaret är att atomer kan sitta ihop på många olika sätt. I den här texten lär du dig att sortera ämnen i två grupper: grundämnen och kemiska föreningar.' },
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
        { typ: 'rubrik', text: 'Vad är en molekyl?' },
        { typ: 'text', text: 'När två eller flera atomer sitter ihop kallas de en *molekyl*. Atomerna i en molekyl kan vara av samma sort, eller av olika sorter.' },
        { typ: 'rubrik', text: 'Tre molekyler du behöver känna till' },
        { typ: 'text', text: 'En syremolekyl är två syreatomer som sitter ihop. Den skrivs \\(\\ce{O2}\\)⁠. En vattenmolekyl är två väteatomer och en syreatom. Den skrivs \\(\\ce{H2O}\\)⁠. En koldioxidmolekyl är en kolatom och två syreatomer. Den skrivs \\(\\ce{CO2}\\)⁠.' },
        { typ: 'rubrik', text: 'Så läser du en formel' },
        { typ: 'text', text: 'Bokstäverna i en formel visar vilka atomslag som finns. H är väte, O är syre och C är kol. De små siffrorna nere till höger visar hur många atomer det finns av varje sort. Titta på \\(\\ce{H2O}\\)⁠. Tvåan efter H betyder två väteatomer. Efter O står ingen siffra, och då betyder det en syreatom. Tvåan gäller alltså bara bokstaven precis framför den.' },
        // [BILD A1: vad siffrorna i H₂O och CO₂ betyder, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m3-a1.svg', bredd: 440, hojd: 214, beskrivning: 'Formlerna H₂O och CO₂ med molekylerna under. Linjer visar att H₂ är två väteatomer och O en syreatom i vatten, och att C är en kolatom och O₂ två syreatomer i koldioxid.', bildtext: 'Följ linjerna från formeln till atomerna. \\(\\ce{H2}\\) betyder två väteatomer, och O utan siffra betyder en syreatom.' }
      ]
    },
    {
      id: 'grundamne', titel: 'Ett grundämne består av ett enda atomslag',
      block: [
        { typ: 'rubrik', text: 'Vad är ett grundämne?' },
        { typ: 'text', text: 'Ett *grundämne* är ett ämne som bara består av en sorts atomer. Syre är ett grundämne, eftersom det bara innehåller syreatomer. Det går inte att dela upp ett grundämne i något enklare, hur man än försöker med kemiska reaktioner. Det finns ungefär 90 grundämnen i naturen.' },
        { typ: 'rubrik', text: 'Samma namn för ämnet och atomen' },
        { typ: 'text', text: 'Varje grundämne har sitt eget atomslag, och de har samma namn. Det kan vara lite förvirrande. När vi säger grundämnet syre menar vi ämnet, alltså syrgasen i luften. När vi säger atomslaget syre menar vi en sorts atom. Båda skrivs med bokstaven O.' },
        { typ: 'rubrik', text: 'Två atomer kan fortfarande vara ett grundämne' },
        { typ: 'text', text: 'I luften sitter syreatomerna ihop två och två, som \\(\\ce{O2}\\)⁠. Det är två atomer, men båda är syre. Därför är syrgas ett grundämne. Samma sak gäller väte, \\(\\ce{H2}\\)⁠, och kväve, \\(\\ce{N2}\\)⁠. Det är alltså inte antalet atomer som räknas, utan hur många sorter.' },
        { typ: 'rubrik', text: 'Metaller är också grundämnen' },
        { typ: 'text', text: 'Alla grundämnen består inte av molekyler. Järn och koppar är grundämnen, men deras atomer sitter ordnade på ett annat sätt, tätt packade bredvid varandra. Det får du läsa mer om senare.' },
        // [BILD A2: fyra grundämnen, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m3-a2.svg', bredd: 440, hojd: 186, beskrivning: 'Fyra rutor. Syre som molekyler av två syreatomer, väte som två väteatomer, kväve som två kväveatomer och järn som tätt packade järnatomer. Alla innehåller bara ett atomslag.', bildtext: 'Fyra grundämnen. Titta på färgerna: i varje ruta finns bara en sorts atomer.' }
      ]
    },
    {
      id: 'forening', titel: 'En kemisk förening består av minst två atomslag',
      block: [
        { typ: 'rubrik', text: 'Vad är en kemisk förening?' },
        { typ: 'text', text: 'En *kemisk förening* är ett ämne som innehåller minst två olika sorters atomer. Vatten, \\(\\ce{H2O}\\)⁠, är en kemisk förening, eftersom det innehåller både väte och syre. Koldioxid, \\(\\ce{CO2}\\)⁠, är också en förening, eftersom den innehåller både kol och syre.' },
        { typ: 'rubrik', text: 'En förening blir något helt nytt' },
        { typ: 'text', text: 'När grundämnen bildar en förening blir det något helt nytt. Natrium är en mjuk metall som reagerar häftigt om den kommer i vatten. Klor är en giftig gas med gulgrön färg. När natrium och klor reagerar med varandra bildas natriumklorid. Det är vanligt koksalt, ett vitt pulver som du strör på maten och som inte alls är farligt. Föreningen har helt andra egenskaper än grundämnena den är byggd av.' },
        // [BILD A3: natrium, klor och koksalt, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m3-a3.webp', bredd: 2172, hojd: 724, beskrivning: 'Tre bilder i rad. En blank bit natriummetall, plus, en glaskolv med blekt gulgrön klorgas, pil, en liten hög vitt koksalt.', bildtext: 'En metall och en giftig gas blir till salt som du kan äta.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: ett grundämne har en sorts atomer, en kemisk förening har minst två.' },
        { typ: 'rubrik', text: 'Alltid samma recept' },
        { typ: 'text', text: 'En kemisk förening följer alltid samma recept. I vatten finns alltid två väteatomer för varje syreatom, både i en liten droppe och i en hel sjö. Det kallas att atomslagen finns i bestämda *proportioner|proportion*. I koldioxid är receptet annorlunda: två syreatomer för varje kolatom.' },
        { typ: 'rubrik', text: 'Samma atomslag kan bli olika föreningar' },
        { typ: 'text', text: 'Kol och syre kan också bilda kolmonoxid. Där finns bara en syreatom för varje kolatom. Kolmonoxid är en annan förening än koldioxid, fast den har samma atomslag, eftersom receptet är ett annat. Så kan ungefär 90 grundämnen bli miljontals föreningar.' },
        { typ: 'rubrik', text: 'Det krävs en reaktion för att dela en förening' },
        { typ: 'text', text: 'Om du kokar vatten blir det vattenånga, men det är fortfarande vatten. Molekylerna är desamma. För att dela vatten i väte och syre krävs en kemisk reaktion, där atomerna sätts ihop på nya sätt.' },
        // [BILD A4: syremolekylen och vattenmolekylen, återanvänd grundamne-forening.webp]
        { typ: 'figur', namn: 'bild', bild: 'img/m3-a4.svg', bredd: 440, hojd: 172, beskrivning: 'Till vänster en syremolekyl, två lika stora röda syreatomer sammanbundna. Till höger en vattenmolekyl, en röd syreatom med två mindre vita väteatomer i en vinkel.', bildtext: 'Till vänster \\(\\ce{O2}\\)⁠: två atomer, men bara en sort. Till höger \\(\\ce{H2O}\\)⁠: tre atomer och två olika sorter.' },
        { typ: 'text', text: 'Alla kemiska föreningar består inte av molekyler. En del ämnen är byggda av laddade partiklar som kallas joner. Dem får du läsa om senare.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En molekyl är två eller flera atomer som sitter ihop. I \\(\\ce{H2O}\\) betyder tvåan två väteatomer, och utan siffra är det en syreatom.',
          'Ett grundämne har bara en sorts atomer, till exempel syre, \\(\\ce{O2}\\)⁠. Det finns ungefär 90 i naturen.',
          'En kemisk förening har minst två sorters atomer, till exempel vatten, \\(\\ce{H2O}\\)⁠. Den har helt nya egenskaper, som koksalt jämfört med natrium och klor.',
          'I en förening finns atomslagen alltid i samma proportioner.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
