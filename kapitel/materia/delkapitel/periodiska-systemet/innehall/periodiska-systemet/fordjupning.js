/* 📕 FÖRDJUPNING – ur doc/leveranser/periodiska-systemet/Kap1-D4-A-Periodiska-systemet-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Mendelejev visste inte vad ett atomnummer var' },
        { typ: 'text', text: 'Standardtexten säger att atomslagen står i ordning efter atomnummer. Men när Mendelejev ordnade grundämnena 1869 visste ingen att atomer har protoner. Här ser vi hur han ändå kunde lägga dem rätt, och varför tabellen har den form den har.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'att Mendelejev sorterade efter atommassa, men bröt mot den ordningen när egenskaperna inte passade',
          'hur Henry Moseley visade att det är atomnumret som avgör platsen',
          'varför grupp 2 följs av grupp 13'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'atommassa', titel: 'Mendelejev litade mer på egenskaperna än på massan',
      block: [
        { typ: 'rubrik', text: 'Ordning efter atommassa' },
        { typ: 'text', text: 'Mendelejev ordnade grundämnena efter atommassa, från den minsta till den största. Det var det bästa måttet som fanns. Men på några ställen stämde ordningen inte med egenskaperna. Tellur har större atommassa än jod, men jod liknar klor och brom, och tellur liknar svavel och selen. Mendelejev satte därför tellur före jod, mot massornas ordning. Han trodde att atommassan för tellur var felmätt. Det var den inte.' },
        { typ: 'rubrik', text: 'Luckorna som fylldes' },
        { typ: 'text', text: 'Mendelejev förutsade bland annat ett grundämne under aluminium, som han kallade eka-aluminium. Han beskrev dess atommassa, densitet och smältpunkt ungefär. År 1875 upptäcktes gallium, och egenskaperna stämde väl. Det var ett av de starkaste bevisen för att tabellen beskrev något verkligt. En modell som kan förutsäga något som sedan visar sig stämma är en bra modell.' },
        { typ: 'rubrik', text: 'Moseley hittade förklaringen' },
        { typ: 'text', text: 'År 1913 visade den brittiske fysikern Henry Moseley att varje atomslag har en bestämd laddning i kärnan, och att laddningen ökar med ett för varje steg i tabellen. I dag vet vi att laddningen är antalet protoner, alltså atomnumret. När atomslagen ordnas efter atomnummer hamnar tellur före jod, och argon före kalium, fast argon har större atommassa. Mendelejevs byten var alltså rätt, och det var massan som var fel mått.' }
      ]
    },
    {
      id: 'numreringen', titel: 'Numreringen hoppar från 2 till 13',
      block: [
        { typ: 'rubrik', text: 'Övergångsmetallerna skjuts in' },
        { typ: 'text', text: 'Varför står grupp 13 direkt efter grupp 2 i period 2 och 3? Det beror på hur elektronerna fyller skalen. I period 4 och längre ner finns atomslag där nya elektroner hamnar i ett inre skal, medan det yttersta skalet har kvar en eller två elektroner. De atomslagen är övergångsmetallerna, och de bildar grupp 3–12 i mitten. I period 2 och 3 finns inga sådana atomslag, och därför är det ett tomrum mellan grupp 2 och grupp 13 i de raderna.' },
        { typ: 'rubrik', text: 'Det finns två sätt att numrera' },
        { typ: 'text', text: 'Förr numrerades huvudgrupperna 1 till 8. Då motsvarade gruppnumret antalet valenselektroner direkt, och ädelgaserna stod i grupp 8. I dag numreras alla grupper från 1 till 18. För grupp 13–18 får man antalet valenselektroner genom att dra bort 10. Därför kan du se grupp 3 för aluminium i äldre böcker. I dag står aluminium i grupp 13.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att atomslagen står i ordning efter atomnummer och att gruppen visar valenselektronerna i huvudgrupperna. Det stämmer. Fördjupningen visar att Mendelejev kom fram till nästan samma ordning utan att känna till protonerna, och varför tabellen har ett hål mellan grupp 2 och grupp 13.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Mendelejev ordnade grundämnena efter atommassa, men satte tellur före jod eftersom egenskaperna krävde det.',
          'Han förutsade eka-aluminium, och när gallium upptäcktes 1875 stämde egenskaperna.',
          'Moseley visade 1913 att kärnans laddning, alltså atomnumret, avgör platsen. Då hamnar tellur före jod och argon före kalium.',
          'Övergångsmetallerna i grupp 3–12 finns först från period 4. Därför hoppar numreringen från grupp 2 till grupp 13. I grupp 13–18 får man antalet valenselektroner genom att dra bort 10.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
