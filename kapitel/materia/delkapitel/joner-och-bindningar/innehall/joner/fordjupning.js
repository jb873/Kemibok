/* 📕 FÖRDJUPNING – ur doc/leveranser/joner-och-bindningar/Kap1-D5-A-Joner-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Laddningen har en förklaring och en gräns' },
        { typ: 'text', text: 'Standardtexten visar att natrium bildar \\(\\ce{Na+}\\) och att gruppen visar laddningen. Här ser vi varför natrium inte lämnar fler elektroner, vad som händer med atomens storlek när den blir en jon, och var gruppregeln inte räcker till.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'varför natrium stannar vid laddningen plus ett',
          'varför en positiv jon är mindre än sin atom och en negativ jon större',
          'att *övergångsmetaller|övergångsmetall* kan bilda joner med olika laddning, och att joner styr signalerna i nerverna'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'grans', titel: 'Laddningen har en gräns',
      block: [
        { typ: 'rubrik', text: 'Nästa elektron sitter mycket hårdare' },
        { typ: 'text', text: 'Natriumatomens valenselektron sitter ensam i det tredje skalet, långt från kärnan. Innanför den ligger två fulla skal, och de skärmar av mycket av kärnans dragning. Därför lämnar den elektronen atomen lätt.' },
        { typ: 'text', text: 'Natriumjonen har elektronerna 2, 8. Nästa elektron skulle behöva komma från det fulla andra skalet, som ligger mycket närmare kärnan. Där drar kärnans 11 protoner hårt i elektronerna. Det krävs mycket mer energi för att ta bort en elektron därifrån än vad som frigörs i vanliga kemiska reaktioner. Därför stannar natrium vid plus ett. Magnesium har två valenselektroner och stannar på samma sätt vid plus två.' },
        { typ: 'rubrik', text: 'Övergångsmetallerna följer inte gruppregeln' },
        { typ: 'text', text: 'Regeln att gruppen visar laddningen gäller huvudgrupperna. Övergångsmetallerna i mitten av periodiska systemet kan ofta bilda joner med olika laddning. Järn bildar både \\(\\ce{Fe^2+}\\) och \\(\\ce{Fe^3+}\\)⁠, och koppar bildar både \\(\\ce{Cu+}\\) och \\(\\ce{Cu^2+}\\)⁠. Järnets grupp, grupp 8, säger alltså inget om vilken laddning jonen får. Vilken jon som bildas beror på vilket ämne järnet reagerar med.' }
      ]
    },
    {
      id: 'storlek', titel: 'Jonen är inte lika stor som atomen',
      block: [
        { typ: 'rubrik', text: 'En positiv jon krymper' },
        { typ: 'text', text: 'När natriumatomen lämnar sin valenselektron försvinner hela det yttersta skalet. Det som är kvar har bara två skal, och de 11 protonerna drar nu i 10 elektroner. Natriumjonen är därför mycket mindre än natriumatomen.' },
        { typ: 'rubrik', text: 'En negativ jon växer' },
        { typ: 'text', text: 'Kloratomen behåller sina tre skal när den blir en kloridjon. Men nu finns 18 elektroner som stöter bort varandra, medan kärnan fortfarande har 17 protoner. Elektronerna sprids därför ut något, och kloridjonen blir större än kloratomen.' },
        // [BILD A4: storleken hos natriumatom och natriumjon, kloratom och kloridjon i samma skala, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m5-a4.svg', bredd: 440, hojd: 132, beskrivning: 'Natriumatom, natriumjon, kloratom och kloridjon i samma skala. Natriumjonen är mycket mindre än atomen och kloridjonen större än atomen.', bildtext: 'Natriumjonen är mycket mindre än natriumatomen, eftersom det yttersta skalet försvinner. Kloridjonen är större än kloratomen.' },
        { typ: 'text', text: 'Det är en av förklaringarna till att natriumjoner och kloridjoner kan packas tätt i ett mönster när koksalt bildas. Det mönstret kommer i texten om jonbindning.' }
      ]
    },
    {
      id: 'kroppen', titel: 'Joner styr signalerna i kroppen',
      block: [
        { typ: 'rubrik', text: 'Nervsignaler är joner som flyttar sig' },
        { typ: 'text', text: 'Kroppen innehåller många joner, till exempel natriumjoner, kaliumjoner, kalciumjoner och kloridjoner. När en signal går längs en nervcell strömmar natriumjoner in genom cellens yta och kaliumjoner ut. Jonernas laddning gör att det uppstår en elektrisk spänning, och den spänningen är själva signalen. Därför behöver kroppen salt, och därför förlorar man joner när man svettas mycket.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att gruppen visar jonens laddning. Det stämmer för huvudgrupperna. Fördjupningen visar varför laddningen stannar där, och att övergångsmetallerna kan bilda flera olika joner.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Natrium stannar vid plus ett eftersom nästa elektron skulle behöva tas från ett fullt skal nära kärnan. Det kräver mycket mer energi.',
          'Gruppregeln gäller huvudgrupperna. Övergångsmetaller kan bilda flera joner, till exempel \\(\\ce{Fe^2+}\\) och \\(\\ce{Fe^3+}\\)⁠.',
          'En positiv jon är mindre än sin atom, eftersom det yttersta skalet försvinner. En negativ jon är större, eftersom fler elektroner stöter bort varandra.',
          'Nervsignaler bygger på att natriumjoner och kaliumjoner flyttar sig genom nervcellens yta.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
