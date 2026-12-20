/* 📗 ENKEL – ur doc/leveranser/joner-och-bindningar/Kap1-D5-B-Jonbindning-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Laddningarna håller ihop koksaltet' },
        { typ: 'text', text: 'När natrium och klor reagerar blir det natriumjoner och kloridjoner. Natriumjonerna är positiva och kloridjonerna är negativa. Plus och minus dras till varandra. Det är det som håller ihop koksaltet.' },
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
        { typ: 'rubrik', text: 'Plus och minus dras till varandra' },
        { typ: 'text', text: 'Plus och minus dras till varandra. Det gäller också joner. En positiv jon och en negativ jon dras till varandra. Den dragningen kallas *jonbindning*.' },
        { typ: 'text', text: 'Jonbindning bildas ofta när en metall reagerar med en icke-metall. Metallen lämnar elektroner och blir positiva joner. Icke-metallen tar upp elektronerna och blir negativa joner.' },
        { typ: 'text', text: 'Ett ämne som hålls ihop av jonbindningar kallas en *jonförening*. Ett annat ord för samma sak är salt. Koksalt, natriumklorid, är ett salt.' },
        { typ: 'rubrik', text: 'Jonerna sitter i ett mönster' },
        { typ: 'text', text: 'I koksalt dras varje natriumjon till alla kloridjoner runt omkring. Varje kloridjon dras till alla natriumjoner runt omkring. Varje jon har sex grannar med motsatt laddning.' },
        { typ: 'text', text: 'Jonerna sitter i ett mönster som upprepas åt alla håll. Det kallas en *jonkristall*.' },
        // [BILD B1: jonkristallen i natriumklorid, en kub av omväxlande natriumjoner och kloridjoner där en natriumjon och dess sex kloridjoner är markerade, bredvid ett saltkorn med raka kanter, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m5-b1.svg', bredd: 440, hojd: 246, beskrivning: 'Till vänster en modell av natriumklorid där natriumjoner och kloridjoner sitter om vartannat i en kub och en natriumjon har sex kloridjoner runt sig. Till höger förstorade saltkorn formade som kuber.', bildtext: 'Jonerna sitter i ett mönster. Därför ser saltkornen ut som små kuber.' },
        { typ: 'text', text: 'Titta på ett saltkorn med förstoringsglas. Det har raka kanter och ser ut som en liten kub. Det beror på mönstret inuti.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: positiva och negativa joner dras till varandra, och det kallas jonbindning.' }
      ]
    },
    {
      id: 'formeln', titel: 'Formeln för ett salt visar hur många joner det finns av varje sort',
      block: [
        { typ: 'rubrik', text: 'Inga molekyler' },
        { typ: 'text', text: 'Formeln för koksalt är NaCl. Det betyder inte att jonerna sitter ihop två och två. Alla jonerna sitter i det stora mönstret. Formeln visar att det finns lika många natriumjoner som kloridjoner. Ett salt består alltså inte av molekyler.' },
        { typ: 'rubrik', text: 'Plus och minus blir noll' },
        { typ: 'text', text: 'Ett salt är inte laddat. Plus och minus tar ut varandra. Därför bestämmer jonernas laddning hur många joner det behövs av varje sort.' },
        { typ: 'text', text: 'Kalciumjonen har laddningen plus två. Kloridjonen har minus ett. Det behövs två kloridjoner för att ta ut en kalciumjon. Formeln blir \\(\\ce{CaCl2}\\)⁠.' },
        { typ: 'text', text: 'Natriumjonen har laddningen plus ett. Oxidjonen har minus två. Det behövs två natriumjoner för att ta ut en oxidjon. Formeln blir \\(\\ce{Na2O}\\)⁠.' },
        // [BILD B2: laddningarna tar ut varandra, en kalciumjon (2+) med två kloridjoner (1− var) ger CaCl₂ och två natriumjoner (1+ var) med en oxidjon (2−) ger Na₂O, summan noll under varje, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m5-b2.svg', bredd: 440, hojd: 142, beskrivning: 'En kalciumjon med laddningen plus två och två kloridjoner med minus ett ger kalciumklorid. Två natriumjoner med plus ett och en oxidjon med minus två ger natriumoxid. Summan blir noll.', bildtext: 'Plus och minus ska bli noll.' },
        { typ: 'text', text: 'Den lilla siffran visar hur många joner det finns av den sorten. Laddningarna skrivs inte ut i saltets formel.' },
        { typ: 'rubrik', text: 'Namnet' },
        { typ: 'text', text: 'Saltets namn börjar med den positiva jonen. Sedan kommer den negativa. Ordet jon tas bort. Natriumjon och kloridjon blir natriumklorid. Kaliumjon och jodidjon blir kaliumjodid.' }
      ]
    },
    {
      id: 'egenskaper', titel: 'Salter har gemensamma egenskaper',
      block: [
        { typ: 'rubrik', text: 'Svåra att smälta' },
        { typ: 'text', text: 'Jonbindningarna är starka och drar åt alla håll. Det krävs mycket energi för att få jonerna att lämna sina platser. Därför smälter salter först vid hög temperatur. Koksalt smälter vid 801 °C.' },
        { typ: 'rubrik', text: 'Hårda men spröda' },
        { typ: 'text', text: 'Salter är hårda, men de spricker lätt. De böjs inte. Så här går det till när en saltkristall spricker:' },
        { typ: 'numrerad', punkter: [
          'Jonerna sitter i lager med plus och minus om vartannat.',
          'Ett slag gör att ett lager glider lite åt sidan.',
          'Nu hamnar plus bredvid plus och minus bredvid minus.',
          'Lika laddningar stöter bort varandra.',
          'Kristallen spricker.'
        ] },
        // [BILD B3: därför spricker en saltkristall, förlopp: 1. lager av omväxlande positiva och negativa joner, 2. ett slag förskjuter ett lager, 3. joner med samma laddning hamnar bredvid varandra och stöter bort varandra, 4. kristallen spricker]
        { typ: 'figur', namn: 'bild', bild: 'img/m5-b3.svg', bredd: 440, hojd: 244, beskrivning: 'Fyra steg: lager av omväxlande positiva och negativa joner, ett lager förskjuts, joner med samma laddning hamnar bredvid varandra och stöter bort varandra, och kristallen spricker.', bildtext: 'Plus bredvid plus stöter bort varandra. Därför spricker saltet.' },
        { typ: 'rubrik', text: 'Leder ström när jonerna kan röra sig' },
        { typ: 'text', text: 'Elektrisk ström är laddningar som flyttar sig. I fast salt sitter jonerna fast. Därför leder fast salt inte ström. Men om saltet smälts eller löses i vatten kan jonerna röra sig. Då leder det ström.' },
        // [BILD B4: fast salt och saltlösning, i det fasta saltet sitter jonerna fast och strömmen går inte fram, i lösningen rör sig positiva joner mot den negativa polen och negativa joner mot den positiva polen, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m5-b4.svg', bredd: 440, hojd: 226, beskrivning: 'Två kretsar. I den ena sitter jonerna fast i ett fast salt och lampan lyser inte. I den andra rör sig jonerna i en saltlösning mot elektroderna och lampan lyser.', bildtext: 'Lösningen leder ström, men det fasta saltet gör det inte.' },
        { typ: 'rubrik', text: 'Salt löses i vatten' },
        { typ: 'text', text: 'Vattenmolekylen har en sida som är lite negativ, vid syret. Den andra sidan är lite positiv, vid vätena. Varför läser du om i nästa text.' },
        { typ: 'text', text: 'Så här löses koksalt i vatten:' },
        { typ: 'numrerad', punkter: [
          'Vattenmolekylerna samlas runt kristallen.',
          'Den negativa sidan dras till natriumjonerna. Den positiva sidan dras till kloridjonerna.',
          'Vattenmolekylerna drar loss en jon i taget.',
          'Varje jon omges av vattenmolekyler och sprids i vattnet.'
        ] },
        // [BILD B5: koksalt löses i vatten, förlopp: 1. vinklade vattenmolekyler vid kristallens yta, syresidan vänd mot natriumjonerna och vätesidan mot kloridjonerna, 2. vattenmolekylerna drar loss en jon, 3. jonen omges av vattenmolekyler och sprids i vattnet]
        { typ: 'figur', namn: 'bild', bild: 'img/m5-b5.svg', bredd: 440, hojd: 204, beskrivning: 'Tre steg: vinklade vattenmolekyler vid saltkristallen med syresidan mot natriumjonerna och vätesidan mot kloridjonerna, en jon dras loss, och jonen omges av vattenmolekyler.', bildtext: 'Följ siffrorna. Vattnet drar loss en jon i taget.' },
        { typ: 'text', text: 'Saltet syns inte längre, men jonerna finns kvar i vattnet. Alla salter löser sig inte. Kalksten är mest ett salt som heter kalciumkarbonat, och det löser sig nästan inte alls.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Jonbindning är dragningen mellan positiva och negativa joner. Ett ämne med jonbindningar kallas jonförening eller salt.',
          'Jonerna sitter i ett mönster, en jonkristall.',
          'Formeln för ett salt visar hur många joner det finns av varje sort. Plus och minus tar ut varandra, som i \\(\\ce{CaCl2}\\) och \\(\\ce{Na2O}\\)⁠.',
          'Saltets namn börjar med den positiva jonen: natriumklorid.',
          'Salter smälter först vid hög temperatur, är spröda och leder ström när de är smälta eller lösta i vatten.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
