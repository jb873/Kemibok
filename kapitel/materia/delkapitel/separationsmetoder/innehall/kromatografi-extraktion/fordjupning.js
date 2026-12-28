/* 📕 FÖRDJUPNING – ur doc/leveranser/separationsmetoder/Kap1-D8-C-Kromatografi-och-extraktion-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Kromatografi kan identifiera ämnen' },
        { typ: 'text', text: 'Standardtexten visar att kromatografi skiljer färgämnen åt och att en masspektrometer känner igen ämnen. Här ser vi hur man kan räkna ut ett tal som avslöjar vilket ämne en fläck är, hur kromatografi används för att rena läkemedel, hur masspektrometern egentligen sorterar bitarna, och hur koffeinet tas ur kaffe.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad ett *Rf-värde* är och hur det räknas ut',
          'hur *kolonnkromatografi* fungerar i stora drag',
          'hur en masspektrometer sorterar joner och vad ett *masspektrum* är',
          'hur koffein och doftämnen extraheras'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'rf-varde', titel: 'Rf-värdet avslöjar vilket ämne en fläck är',
      block: [
        { typ: 'rubrik', text: 'Sträckorna jämförs' },
        { typ: 'text', text: 'Hur långt ett ämne vandrar beror på hur långt vattnet har gått. Därför jämför man de två sträckorna. Man mäter hur långt fläcken har gått från startlinjen och hur långt vattnet har gått, och delar den ena sträckan med den andra:' },
        { typ: 'text', text: '\\[\\text{Rf} = \\text{ämnets sträcka} / \\text{vätskans sträcka}\\]' },
        { typ: 'text', text: 'Om en blå fläck har gått 3 cm och vattnet 6 cm är Rf-värdet 0,5. Rf-värdet är alltid mellan 0 och 1. Ett ämne har samma Rf-värde varje gång, med samma papper och samma lösningsmedel. Genom att jämföra med kända ämnen kan man därför ta reda på vilka ämnen ett prov innehåller.' }
      ]
    },
    {
      id: 'kolonn', titel: 'Kolonnkromatografi renar läkemedel',
      block: [
        { typ: 'rubrik', text: 'Kolonnkromatografi renar läkemedel' },
        { typ: 'text', text: 'I *kolonnkromatografi* fylls ett rör, en kolonn, med ett pulver i stället för papper. Blandningen hälls i överst och följer med en vätska ner genom kolonnen. Ämnena fastnar olika mycket i pulvret och kommer ut i botten vid olika tider. Där samlas de upp var för sig. Så renas till exempel läkemedlet insulin.' },
        { typ: 'rubrik', text: 'Gasen bärs av helium' },
        { typ: 'text', text: 'I gaskromatografin, som Standardtexten beskriver, förs provet genom röret av en gas som inte reagerar med något, oftast helium. Röret kan vara tiotals meter långt men tunnare än ett hårstrå, och det ligger hoprullat i en ugn. Tiden det tar för ett ämne att komma igenom är lika för samma ämne varje gång, på samma sätt som Rf-värdet på papper.' }
      ]
    },
    {
      id: 'masspektrum', titel: 'Masspektrometern sorterar joner',
      block: [
        { typ: 'rubrik', text: 'Molekylerna blir joner' },
        { typ: 'text', text: 'Standardtexten säger att masspektrometern slår sönder molekylerna och mäter bitarnas massa. Det går till så här. Molekylerna träffas av snabba elektroner. Då slås en elektron loss ur molekylen, och den blir en positiv jon, som du läste om i delkapitlet om joner och kemiska bindningar. Energin får också molekylen att gå sönder i mindre bitar, och många av bitarna är också positiva joner.' },
        { typ: 'rubrik', text: 'Jonerna sorteras efter massa' },
        { typ: 'text', text: 'Jonerna skickas genom ett elektriskt eller magnetiskt fält. Lätta joner böjs av mer än tunga, så jonerna sorteras efter sin massa. Egentligen sorteras de efter massan delad med laddningen, men de flesta bitarna har laddningen +1. En detektor räknar hur många joner som kommer fram av varje massa.' },
        { typ: 'rubrik', text: 'Masspektrumet är ämnets fingeravtryck' },
        { typ: 'text', text: 'Resultatet ritas som ett stapeldiagram, ett *masspektrum*. Varje stapel visar en massa, och höjden visar hur många joner av den massan som kom fram. Stapeln längst till höger, med störst massa, visar ofta hela molekylens massa, och de andra visar bitarna. Ett ämne går alltid sönder på samma sätt, så masspektrumet blir detsamma varje gång. Datorn jämför det med ett bibliotek med hundratusentals kända masspektrum och hittar det som stämmer.' }
      ]
    },
    {
      id: 'koffein', titel: 'Extraktion tar fram koffein och doftämnen',
      block: [
        { typ: 'rubrik', text: 'Koffeinet extraheras med koldioxid' },
        { typ: 'text', text: 'Koffeinfritt kaffe görs genom att koffeinet extraheras ur de gröna kaffebönorna innan de rostas. Ett vanligt sätt är att använda koldioxid under så högt tryck att den beter sig som en vätska. Koffeinet löser sig i koldioxiden och följer med ut. När trycket släpps blir koldioxiden gas igen, och inga rester av lösningsmedlet blir kvar i bönorna.' },
        { typ: 'rubrik', text: 'Doftämnen extraheras ur växter' },
        { typ: 'text', text: 'Många doftämnen i parfymer och kryddor är opolära. De extraheras ur blommor, skal och frön med olja eller alkohol. Eftersom lika löser lika drar lösningsmedlet ut doftämnena, medan resten av växten blir kvar.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att ämnen vandrar olika långt vid kromatografi, att masspektrometern känner igen ämnen på ett mönster och att extraktion drar ut ett ämne med ett lösningsmedel. Det stämmer. Fördjupningen visar hur man kan identifiera ämnen med ett Rf-värde, att kromatografi finns i flera former, att masspektrumet bygger på joner som sorteras efter massa, och hur extraktion används i industrin.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Rf-värdet är ämnets sträcka delat med vätskans sträcka. Samma ämne har samma Rf-värde med samma papper och lösningsmedel.',
          'I kolonnkromatografi skiljs ämnen åt i ett rör med pulver, till exempel när insulin renas. I gaskromatografin bärs provet av helium genom ett långt, tunt rör.',
          'I en masspektrometer blir molekylerna positiva joner som går sönder. Jonerna sorteras efter massa, och masspektrumet blir ämnets fingeravtryck.',
          'Koffein extraheras ur kaffebönor med koldioxid under högt tryck. Doftämnen extraheras ur växter med olja eller alkohol.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
