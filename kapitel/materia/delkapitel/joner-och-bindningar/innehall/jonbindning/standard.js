/* 📘 STANDARD – ur doc/leveranser/joner-och-bindningar/Kap1-D5-B-Jonbindning-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Laddningarna håller ihop koksaltet' },
        { typ: 'text', text: 'När natrium och klor reagerar bildas positiva natriumjoner och negativa kloridjoner. De elektriska laddningarna gör att jonerna dras till varandra. Denna dragning håller ihop koksaltet och förklarar många av dess egenskaper.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad *jonbindning* är och hur jonerna sitter i en *jonkristall*',
          'vad formeln för ett salt visar och hur saltet får sitt namn',
          'varför salter har hög smältpunkt, är spröda, leder ström när de är lösta och löser sig i vatten'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'jonbindning', titel: 'Joner med motsatt laddning dras till varandra',
      block: [
        { typ: 'rubrik', text: 'Jonbindningen är dragningen mellan plus och minus' },
        { typ: 'text', text: 'Elektriska laddningar med olika tecken attraherar varandra. Det gäller också joner. En positiv jon dras till en negativ jon, och en negativ jon dras till en positiv jon. Den elektriska dragningen mellan joner med motsatt laddning kallas *jonbindning*.' },
        { typ: 'text', text: 'Jonbindningar bildas ofta när en metall reagerar med en icke-metall. Metallatomerna lämnar elektroner och blir positiva joner. Icke-metallatomerna tar upp elektronerna och blir negativa joner.' },
        { typ: 'text', text: 'Ett ämne som hålls ihop av jonbindningar kallas en *jonförening* eller ett salt. De båda orden betyder samma sak. Koksalt, natriumklorid, är ett exempel på en sådan förening.' },
        { typ: 'rubrik', text: 'Jonerna sitter i ett regelbundet mönster' },
        { typ: 'text', text: 'I natriumklorid dras varje natriumjon till alla kloridjoner runt omkring sig. På samma sätt dras varje kloridjon till alla natriumjoner runt omkring sig.' },
        { typ: 'text', text: 'Varje natriumjon har sex kloridjoner som närmaste grannar. Varje kloridjon har på motsvarande sätt sex natriumjoner som närmaste grannar.' },
        { typ: 'text', text: 'Jonerna är ordnade i ett regelbundet mönster som upprepas åt alla håll. En sådan ordnad samling av joner kallas en *jonkristall*.' },
        // [BILD B1: jonkristallen i natriumklorid, en kub av omväxlande natriumjoner och kloridjoner där en natriumjon och dess sex kloridjoner är markerade, bredvid ett saltkorn med raka kanter, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m5-b1.svg', bredd: 440, hojd: 246, beskrivning: 'Till vänster en modell av natriumklorid där natriumjoner och kloridjoner sitter om vartannat i en kub och en natriumjon har sex kloridjoner runt sig. Till höger förstorade saltkorn formade som kuber.', bildtext: 'Varje natriumjon omges av sex kloridjoner och tvärtom. Mönstret ger saltkornen raka kanter.' },
        { typ: 'text', text: 'Mönstret inne i kristallen påverkar också dess yttre form. Det är därför korn av koksalt har raka kanter och ofta ser ut som små kuber.' }
      ]
    },
    {
      id: 'formeln', titel: 'Formeln för ett salt visar hur många joner det finns av varje sort',
      block: [
        { typ: 'rubrik', text: 'Ett salt består inte av molekyler' },
        { typ: 'text', text: 'Natriumklorid har den kemiska formeln NaCl. Det betyder inte att en natriumjon och en kloridjon sitter ihop två och två. Varje jon ingår i det stora mönstret i kristallen.' },
        { typ: 'text', text: 'Formeln visar i stället förhållandet mellan antalet joner av varje sort. I natriumklorid finns det lika många natriumjoner som kloridjoner.' },
        { typ: 'text', text: 'Ett enda saltkorn innehåller väldigt många joner. Ett salt består alltså inte av molekyler.' },
        { typ: 'rubrik', text: 'Laddningarna tar ut varandra' },
        { typ: 'text', text: 'Trots att ett salt består av laddade partiklar är saltet som helhet oladdat. De positiva och negativa laddningarna tar ut varandra. Därför avgör jonernas laddningar hur många joner av varje sort som behövs.' },
        { typ: 'text', text: 'I kalciumklorid har kalciumjonen \\(\\ce{Ca^2+}\\) laddningen plus två. Kloridjonen \\(\\ce{Cl-}\\) har laddningen minus ett. Det behövs därför två kloridjoner för varje kalciumjon. Formeln blir \\(\\ce{CaCl2}\\)⁠.' },
        { typ: 'text', text: 'I natriumoxid har natriumjonen \\(\\ce{Na+}\\) laddningen plus ett. Oxidjonen \\(\\ce{O^2-}\\) har laddningen minus två. Det behövs därför två natriumjoner för varje oxidjon. Formeln blir \\(\\ce{Na2O}\\)⁠.' },
        // [BILD B2: laddningarna tar ut varandra, en kalciumjon (2+) med två kloridjoner (1− var) ger CaCl₂ och två natriumjoner (1+ var) med en oxidjon (2−) ger Na₂O, summan noll under varje, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m5-b2.svg', bredd: 440, hojd: 142, beskrivning: 'En kalciumjon med laddningen plus två och två kloridjoner med minus ett ger kalciumklorid. Två natriumjoner med plus ett och en oxidjon med minus två ger natriumoxid. Summan blir noll.', bildtext: 'Jonernas laddningar avgör hur många joner av varje sort saltet innehåller.' },
        { typ: 'text', text: 'De små siffrorna visar förhållandet mellan antalet joner. Jonernas laddningar skrivs inte ut i saltets formel.' },
        { typ: 'rubrik', text: 'Namnet börjar med den positiva jonen' },
        { typ: 'text', text: 'När ett salt får sitt namn kommer den positiva jonens namn först och den negativa jonens namn sist. Ordet ”jon” tas bort från båda namnen.' },
        { typ: 'text', text: 'Natriumjoner och kloridjoner bildar natriumklorid. Kaliumjoner och jodidjoner bildar kaliumjodid. Kalciumjoner och oxidjoner bildar kalciumoxid.' }
      ]
    },
    {
      id: 'egenskaper', titel: 'Salter har gemensamma egenskaper',
      block: [
        { typ: 'rubrik', text: 'Salter har hög smältpunkt och är spröda' },
        { typ: 'text', text: 'Jonbindningarna är starka och verkar åt alla håll i kristallen. Det krävs mycket energi för att jonerna ska kunna lämna sina fasta platser. Därför har salter i allmänhet hög smältpunkt. Natriumklorid smälter vid 801 °C.' },
        { typ: 'text', text: 'Salter är ofta hårda men spröda. Det betyder att de lätt spricker i stället för att böjas.' },
        { typ: 'text', text: 'När en saltkristall utsätts för ett slag kan lager av joner förskjutas. Då kan joner med samma laddning hamna bredvid varandra. De stöter bort varandra och kristallen spricker.' },
        // [BILD B3: därför spricker en saltkristall, förlopp: 1. lager av omväxlande positiva och negativa joner, 2. ett slag förskjuter ett lager, 3. joner med samma laddning hamnar bredvid varandra och stöter bort varandra, 4. kristallen spricker]
        { typ: 'figur', namn: 'bild', bild: 'img/m5-b3.svg', bredd: 440, hojd: 244, beskrivning: 'Fyra steg: lager av omväxlande positiva och negativa joner, ett lager förskjuts, joner med samma laddning hamnar bredvid varandra och stöter bort varandra, och kristallen spricker.', bildtext: 'När ett lager förskjuts hamnar lika laddade joner bredvid varandra, och kristallen spricker.' },
        { typ: 'rubrik', text: 'Salter leder ström när jonerna kan röra sig' },
        { typ: 'text', text: 'Elektrisk ström innebär att elektriska laddningar förflyttas. I ett fast salt sitter jonerna på bestämda platser i kristallen. Därför leder ett fast salt inte elektrisk ström.' },
        { typ: 'text', text: 'När saltet smälter eller löses i vatten kan jonerna röra sig och föra med sig sina laddningar. Då kan saltet leda elektrisk ström.' },
        // [BILD B4: fast salt och saltlösning, i det fasta saltet sitter jonerna fast och strömmen går inte fram, i lösningen rör sig positiva joner mot den negativa polen och negativa joner mot den positiva polen, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m5-b4.svg', bredd: 440, hojd: 226, beskrivning: 'Två kretsar. I den ena sitter jonerna fast i ett fast salt och lampan lyser inte. I den andra rör sig jonerna i en saltlösning mot elektroderna och lampan lyser.', bildtext: 'I fast salt sitter jonerna fast. I en saltlösning kan de röra sig, och då leder lösningen ström.' },
        { typ: 'rubrik', text: 'Vattenmolekylerna drar loss jonerna' },
        { typ: 'text', text: 'Många salter löser sig i vatten. Vattenmolekylen har en svagt negativ sida vid syreatomen och en svagt positiv sida vid väteatomerna. Varför det är så förklaras i nästa text.' },
        { typ: 'text', text: 'Vattenmolekylernas negativa sida dras till de positiva jonerna. Deras positiva sida dras till de negativa jonerna.' },
        { typ: 'text', text: 'När koksalt löses i vatten drar vattenmolekylerna loss jonerna från kristallens yta och omger dem. Jonerna sprids i vattnet och finns kvar i lösningen, även när saltkornet inte längre syns.' },
        // [BILD B5: koksalt löses i vatten, förlopp: 1. vinklade vattenmolekyler vid kristallens yta, syresidan vänd mot natriumjonerna och vätesidan mot kloridjonerna, 2. vattenmolekylerna drar loss en jon, 3. jonen omges av vattenmolekyler och sprids i vattnet]
        { typ: 'figur', namn: 'bild', bild: 'img/m5-b5.svg', bredd: 440, hojd: 204, beskrivning: 'Tre steg: vinklade vattenmolekyler vid saltkristallen med syresidan mot natriumjonerna och vätesidan mot kloridjonerna, en jon dras loss, och jonen omges av vattenmolekyler.', bildtext: 'Vattenmolekylernas laddade sidor drar loss jonerna och omger dem.' },
        { typ: 'text', text: 'Alla salter löser sig inte lika bra i vatten. Kalksten består till största delen av kalciumkarbonat, ett salt som knappt löser sig i vatten.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Jonbindning är dragningen mellan positiva och negativa joner. Den bildas ofta när en metall reagerar med en icke-metall. Ett ämne med jonbindningar kallas jonförening eller salt.',
          'Jonerna sitter i ett regelbundet mönster, en jonkristall. I natriumklorid har varje jon sex närmaste grannar med motsatt laddning.',
          'Ett salt består inte av molekyler. Formeln visar förhållandet mellan jonerna, och laddningarna tar ut varandra: \\(\\ce{CaCl2}\\) har två kloridjoner per kalciumjon och \\(\\ce{Na2O}\\) två natriumjoner per oxidjon.',
          'Saltets namn börjar med den positiva jonen: natriumklorid, kaliumjodid, kalciumoxid.',
          'Salter har hög smältpunkt och är spröda. De leder ström när de är smälta eller lösta, eftersom jonerna då kan röra sig. Vattenmolekylerna drar loss jonerna när ett salt löses.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
