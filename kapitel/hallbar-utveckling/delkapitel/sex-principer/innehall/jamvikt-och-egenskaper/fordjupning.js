/* 📕 FÖRDJUPNING – ur doc/leveranser/hallbar-utveckling/Kap4-D2-C-Jamvikt-och-egenskaper-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Jämvikt förklarar också var ämnen hamnar' },
        { typ: 'text', text: 'Standardtexten visar att en jämvikt kan flytta sig när förhållandena ändras. Här ser vi åt vilket håll den flyttar sig, och hur samma tanke förklarar varför fettlösliga ämnen hamnar i djurens fett.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad *Le Chateliers princip* säger om en störd jämvikt',
          'att ett ämne *fördelar sig|fördelning* mellan vatten och fett, och vad det betyder för miljögifter'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'storningen', titel: 'En jämvikt motverkar en störning',
      block: [
        { typ: 'rubrik', text: 'Le Chateliers princip' },
        { typ: 'text', text: 'År 1884 beskrev den franske kemisten Henri Le Chatelier en regel som gäller för jämvikter: när en jämvikt störs, ändras den så att störningen delvis motverkas. Regeln kallas *Le Chateliers princip*. När halten koldioxid i luften ökar, löser sig mer koldioxid i havet. Det motverkar ökningen i luften, men bara delvis. En ny jämvikt uppstår där halten är högre både i luften och i havet.' },
        { typ: 'rubrik', text: 'Havet tar upp en stor del av utsläppen' },
        { typ: 'text', text: 'Havet tar på det här sättet upp ungefär en fjärdedel av den koldioxid som människor släpper ut. Det bromsar ökningen i luften. Men koldioxiden försvinner inte. En del av den reagerar med vattnet, och det ändrar havets kemi. Det tar vi upp under miljöproblemen.' }
      ]
    },
    {
      id: 'fordelning', titel: 'Ämnen fördelar sig mellan vatten och fett',
      block: [
        { typ: 'rubrik', text: 'En jämvikt mellan två ämnen' },
        { typ: 'text', text: 'Om ett ämne får komma i kontakt med både vatten och fett, löser det sig i båda. Efter ett tag uppstår en jämvikt: lika mycket går åt båda hållen. Men halterna blir inte lika. Ett fettlösligt ämne får mycket högre halt i fettet än i vattnet. Det kallas att ämnet *fördelar sig|fördelning* mellan vattnet och fettet.' },
        { typ: 'rubrik', text: 'Därför hamnar PCB i fisken' },
        { typ: 'text', text: 'En fisk har fett i kroppen och är hela tiden i kontakt med vatten genom gälarna. Ett fettlösligt ämne som PCB fördelar sig därför så att halten i fiskens fett blir tusentals gånger högre än i vattnet. Samma princip används i laboratoriet vid extraktion: ett ämne lockas över från en vätska till en annan där det löser sig bättre.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att fettlösliga ämnen lagras i djurs fett. Det stämmer. Fördjupningen visar att det beror på en jämvikt, och att samma jämviktstänkande förklarar både havets koldioxid och PCB i fisken.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Enligt Le Chateliers princip ändras en störd jämvikt så att störningen delvis motverkas.',
          'Havet tar upp ungefär en fjärdedel av människans koldioxidutsläpp, vilket bromsar ökningen i luften men ändrar havets kemi.',
          'Ett ämne fördelar sig mellan vatten och fett. Ett fettlösligt ämne får mycket högre halt i fett än i vatten.',
          'Därför får PCB mycket högre halt i fiskens fett än i vattnet runt fisken.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
