/* 📕 FÖRDJUPNING – ur doc/leveranser/grundamnen-molekyler/Kap1-D3-B-Metaller-icke-metaller-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Indelningen är en sortering, inte en naturlag' },
        { typ: 'text', text: 'Standardtexten delar in grundämnena i tre grupper efter egenskaper. Här ser vi att samma grundämne kan byta grupp beroende på form och tryck, och varför kisel går att styra så noga att det har blivit grunden för all elektronik.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'att om ett grundämne beter sig som en metall kan bero på form och tryck',
          'vad en *halvledare* är och hur den styrs med *dopning*'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'egenskap', titel: 'Metallisk är en egenskap, inte en fast etikett',
      block: [
        { typ: 'rubrik', text: 'Tenn kan bli sprött' },
        { typ: 'text', text: 'Tenn är en metall. Men under ungefär 13 grader kan tenn långsamt förvandlas till en annan form, grått tenn, som är sprött och smulas sönder. Atomerna är desamma, men de har ordnat sig på ett annat sätt, och då försvinner metallens egenskaper. Föremål av tenn i kalla kyrkor och förråd har genom historien drabbats av det, och fenomenet kallas tennpest.' },
        { typ: 'rubrik', text: 'Väte kan bli en metall' },
        { typ: 'text', text: 'Väte är en gas och en icke-metall. Men forskare tror att väte under mycket högt tryck, som långt inne i planeten Jupiter, blir flytande och leder ström som en metall. Försök att göra samma sak i laboratorium har gett resultat som tyder på det, men forskarna är ännu inte överens.' },
        { typ: 'rubrik', text: 'Därför sorterar böcker olika' },
        { typ: 'text', text: 'Exemplen visar att ”metall” egentligen betyder ”beter sig som en metall under vanliga förhållanden”. Grundämnen nära gränsen, som kisel, arsenik och antimon, har egenskaper från båda sidor. Därför sorterar läroböcker dem olika. Det är inte en av böckerna som har fel, utan gränsen som är en överenskommelse.' }
      ]
    },
    {
      id: 'kisel', titel: 'Kisel är en halvledare som går att styra',
      block: [
        { typ: 'rubrik', text: 'En halvledare leder lite' },
        { typ: 'text', text: 'Kisel kallas en *halvledare*. Rent kisel leder ström dåligt vid rumstemperatur, men bättre ju varmare det blir. Det är tvärtom mot en metall, som leder sämre när den blir varm.' },
        { typ: 'rubrik', text: 'Dopning styr ledningen' },
        { typ: 'text', text: 'Om man blandar in mycket små mängder av ett annat grundämne i kislet, till exempel en atom fosfor eller bor per miljon kiselatomer, ändras ledningsförmågan kraftigt. Det kallas *dopning*. Genom att dopa olika delar av en kiselbit på olika sätt kan man bygga små strömbrytare, transistorer, som slår av och på strömmen. Ett datorchip innehåller miljarder sådana. I en solcell är kislet dopat så att ljuset som träffar det driver en ström.' },
        { typ: 'rubrik', text: 'Mellanläget är det som gör kisel användbart' },
        { typ: 'text', text: 'Standardtexten säger att halvmetaller ligger mittemellan metaller och icke-metaller. För kisel är det just mellanläget som är värdefullt. En metall leder alltid, och en icke-metall leder nästan aldrig. Kisel kan fås att göra båda, och det går att styra.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Om ett grundämne beter sig som en metall kan bero på hur atomerna är ordnade och på trycket. Tenn kan bli sprött i kyla, och väte kan troligen bli metalliskt under mycket högt tryck.',
          'Gränsen mellan grupperna är en överenskommelse. Därför sorterar böcker vissa grundämnen olika.',
          'Kisel är en halvledare. Med dopning, små tillsatser av till exempel fosfor eller bor, går ledningsförmågan att styra. Det är grunden för datorchip och solceller.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
