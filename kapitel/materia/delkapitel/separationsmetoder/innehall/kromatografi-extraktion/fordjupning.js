/* 📕 FÖRDJUPNING – ur doc/leveranser/separationsmetoder/Kap1-D8-C-Kromatografi-och-extraktion-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Kromatografi kan identifiera ämnen' },
        { typ: 'text', text: 'Standardtexten visar att kromatografi skiljer färgämnen åt. Här ser vi hur man kan räkna ut ett tal som avslöjar vilket ämne en fläck är, hur kromatografi används för att rena läkemedel och hitta doping, och hur koffeinet tas ur kaffe.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad ett *Rf-värde* är och hur det räknas ut',
          'hur *kolonnkromatografi* och *gaskromatografi* fungerar i stora drag',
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
      id: 'kolonn', titel: 'Kromatografi finns i många former',
      block: [
        { typ: 'rubrik', text: 'Kolonnkromatografi renar läkemedel' },
        { typ: 'text', text: 'I *kolonnkromatografi* fylls ett rör, en kolonn, med ett pulver i stället för papper. Blandningen hälls i överst och följer med en vätska ner genom kolonnen. Ämnena fastnar olika mycket i pulvret och kommer ut i botten vid olika tider. Där samlas de upp var för sig. Så renas till exempel läkemedlet insulin.' },
        { typ: 'rubrik', text: 'Gaskromatografi används vid dopingprov' },
        { typ: 'text', text: 'I *gaskromatografi* förångas provet och följer med en gas genom ett mycket långt och tunt rör. Ämnena kommer ut i andra änden vid olika tider och registreras av en detektor. Metoden kan hitta mycket små mängder av ett ämne och används vid dopingprov och miljöanalyser.' }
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
        { typ: 'text', text: 'Standardtexten säger att ämnen vandrar olika långt vid kromatografi och att extraktion drar ut ett ämne med ett lösningsmedel. Det stämmer. Fördjupningen visar hur man kan identifiera ämnen med ett Rf-värde, att kromatografi finns i flera former och hur extraktion används i industrin.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Rf-värdet är ämnets sträcka delat med vätskans sträcka. Samma ämne har samma Rf-värde med samma papper och lösningsmedel.',
          'I kolonnkromatografi skiljs ämnen åt i ett rör med pulver, till exempel när insulin renas. Gaskromatografi används vid dopingprov.',
          'Koffein extraheras ur kaffebönor med koldioxid under högt tryck. Doftämnen extraheras ur växter med olja eller alkohol.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
