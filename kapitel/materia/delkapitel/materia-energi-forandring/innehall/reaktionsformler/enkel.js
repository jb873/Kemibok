/* 📗 ENKEL – ur doc/leveranser/materia-energi/Kap1-D1-C-Reaktionsformler-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En reaktionsformel får plats på en rad' },
        { typ: 'text', text: 'När kol brinner i en grill händer en kemisk reaktion. Kolet reagerar med syrgas från luften, och det bildas koldioxid. Det tar en hel mening att säga det. Men kemister har ett kortare sätt att skriva: en reaktionsformel. I den här texten lär du dig att läsa och skriva sådana formler med ord.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad en *reaktionsformel* är och hur den läses',
          'vad *utgångsämnen|utgångsämne* och *produkter|produkt* är',
          'hur förbränning, fotosyntes och cellandning skrivs som reaktionsformler',
          'varför samma atomslag måste finnas på båda sidor om pilen'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'formeln', titel: 'En reaktionsformel beskriver en reaktion med ord',
      block: [
        { typ: 'rubrik', text: 'Vad är en reaktionsformel?' },
        { typ: 'text', text: 'En *reaktionsformel* visar vad som händer vid en kemisk reaktion. Den talar om vilka ämnen man börjar med och vilka nya ämnen som bildas. Här skriver vi formlerna med ämnenas namn, alltså med vanliga ord.' },
        { typ: 'rubrik', text: 'Vänster sida, pil, höger sida' },
        { typ: 'text', text: 'En reaktionsformel har tre delar. Till vänster står de ämnen som reagerar. De kallas *utgångsämnen|utgångsämne*, eftersom det är där reaktionen utgår ifrån. I mitten står en pil. Till höger står de nya ämnen som bildas. De kallas *produkter|produkt*.' },
        { typ: 'rubrik', text: 'Plus betyder "och", pilen betyder "reagerar och bildar"' },
        { typ: 'text', text: 'Mellan ämnena står plustecken. Ett plustecken i en reaktionsformel betyder "och". Pilen betyder "reagerar och bildar". Så här skrivs det som händer när kol brinner:' },
        { typ: 'text', text: '\\[\\text{kol} + \\text{syrgas} \\rightarrow \\text{koldioxid}\\]' },
        { typ: 'text', text: 'Läs formeln högt: "kol och syrgas reagerar och bildar koldioxid". Kol och syrgas är utgångsämnena. Koldioxid är produkten.' },
        // [BILD C1: så läses en reaktionsformel, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m1-c1.svg', bredd: 440, hojd: 148, beskrivning: 'Reaktionsformeln kol plus syrgas pil koldioxid. Under kol och syrgas står utgångsämnen, under koldioxid står produkt. Ovanför plustecknet står och, ovanför pilen står reagerar och bildar.', bildtext: 'Läs formeln från vänster: kol och syrgas reagerar och bildar koldioxid.' },
        { typ: 'rubrik', text: 'Vad är syrgas?' },
        { typ: 'text', text: '*Syrgas* är syre när det är en gas. Det är den syrgas som finns i luften omkring oss, och som du andas in. När kol brinner kommer syrgasen från luften runt kolet.' }
      ]
    },
    {
      id: 'kretsloppet', titel: 'Kolets kretslopp kan skrivas med reaktionsformler',
      block: [
        { typ: 'rubrik', text: 'Förbränning ger värme och ljus' },
        { typ: 'text', text: 'När kol brinner kallas det *förbränning*. Kolet reagerar med syrgas, och det bildas koldioxid. Samtidigt avges energi som värme och ljus. Det känner du om du håller händerna ovanför en grill med glödande kol. Därför kan vi skriva energin som en del av produkterna:' },
        { typ: 'text', text: '\\[\\text{kol} + \\text{syrgas} \\rightarrow \\text{koldioxid} + \\text{energi}\\]' },
        { typ: 'rubrik', text: 'Växterna gör druvsocker i fotosyntesen' },
        { typ: 'text', text: 'I växternas gröna blad sker *fotosyntes*. Växten tar upp koldioxid från luften och vatten genom rötterna. Med hjälp av energi från solljuset gör växten om dem till två nya ämnen: druvsocker och syrgas. Syrgasen släpps ut i luften. Druvsockret använder växten för att växa, till exempel för att bygga nya blad och rötter. Ljusenergin behövs för att reaktionen ska ske, och därför står den bland utgångsämnena:' },
        { typ: 'text', text: '\\[\\text{koldioxid} + \\text{vatten} + \\text{ljusenergi} \\rightarrow \\text{druvsocker} + \\text{syrgas}\\]' },
        { typ: 'rubrik', text: 'Cellandningen ger dig energi' },
        { typ: 'text', text: 'I din kropp sker *cellandning*. Druvsocker från maten reagerar med syrgas som du har andats in. Det bildas koldioxid och vatten, och energi frigörs. Det är den energin som får dina muskler att röra sig när du cyklar eller springer. Koldioxiden andas du ut. Djur har också cellandning, och det har växterna med. Växterna använder då druvsocker som de själva har gjort.' },
        { typ: 'text', text: '\\[\\text{druvsocker} + \\text{syrgas} \\rightarrow \\text{koldioxid} + \\text{vatten} + \\text{energi}\\]' },
        { typ: 'rubrik', text: 'Fotosyntes och cellandning är varandras motsats' },
        { typ: 'text', text: 'Titta på de två sista formlerna. Det som bildas i fotosyntesen, druvsocker och syrgas, är precis det som används i cellandningen. Och det som bildas i cellandningen, koldioxid och vatten, är det som används i fotosyntesen. Formlerna går åt var sitt håll.' },
        { typ: 'rubrik', text: 'En kolatom på resa' },
        { typ: 'text', text: 'Följ en enda kolatom. Först finns den i koldioxid i luften. En växt tar upp den i fotosyntesen, och nu sitter den i druvsocker i växten. Sedan äter ett djur växten. I djurets cellandning blir kolatomen en del av koldioxid igen, och djuret andas ut den i luften. Där kan en ny växt ta upp den. Så går kolatomerna runt, om och om igen. Det kallas *kolets kretslopp*.' },
        // [BILD C2: kolets snabba kretslopp, återanvänd k1-a10]
        { typ: 'figur', namn: 'bild', bild: 'img/m1-c2.webp', bredd: 1254, hojd: 1254, beskrivning: 'Kolets kretslopp. Överst ett moln med koldioxid. Pilar går från molnet till en buske, från busken till ett rådjur, från busken och rådjuret upp till molnet, från busken och rådjuret ned till ett jordlager med svampar och löv, och från jordlagret upp till molnet.', bildtext: 'Följ pilarna. Kolet går från luften till växten, vidare till djuret och tillbaka till luften.' }
      ]
    },
    {
      id: 'materiaprincipen', titel: 'En reaktionsformel måste stämma med materiaprincipen',
      block: [
        { typ: 'rubrik', text: 'Inga atomer får försvinna i formeln' },
        { typ: 'text', text: 'Kommer du ihåg materiaprincipen? Den säger att inga atomer försvinner och att inga nya atomer kommer till när ämnen reagerar. Därför måste en reaktionsformel stämma: samma sorters atomer ska finnas på båda sidor om pilen. Sorterna av atomer kallas *atomslag*.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: samma atomslag finns alltid både före och efter pilen.' },
        { typ: 'rubrik', text: 'Så kontrollerar du en formel' },
        { typ: 'text', text: 'Ta den här formeln:' },
        { typ: 'text', text: '\\[\\text{kol} + \\text{syrgas} \\rightarrow \\text{koldioxid}\\]' },
        { typ: 'text', text: 'Till vänster finns kol, som består av kolatomer, och syrgas, som består av syreatomer. Till höger finns koldioxid. Den består av både kolatomer och syreatomer. Kol och syre finns alltså på båda sidor. Formeln stämmer.' },
        // [BILD C3: samma atomslag före och efter pilen, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m1-c3.svg', bredd: 440, hojd: 128, beskrivning: 'Reaktionsformeln kol plus syrgas pil koldioxid. Under kol två svarta kolatomer, under syrgas två par röda syreatomer, under koldioxid två grupper med en svart kolatom mellan två röda syreatomer. Under båda sidorna står atomslag: kol, syre.', bildtext: 'Titta efter sorterna av atomer. Svarta kolatomer och röda syreatomer finns på båda sidor om pilen.' },
        { typ: 'text', text: 'Gör samma sak med fotosyntesen. Till vänster finns koldioxid, som har kol och syre, och vatten, som har väte och syre. Till höger finns druvsocker, som har kol, väte och syre, och syrgas, som har syre. På båda sidor finns kol, väte och syre. Den formeln stämmer också.' },
        { typ: 'rubrik', text: 'Därför går det inte att göra guld' },
        { typ: 'text', text: 'För länge sedan försökte *alkemister|alkemist* göra guld av koppar och silver. De blandade, värmde och provade i hundratals år. Det gick aldrig. Nu vet du varför. Vid en kemisk reaktion kommer inga nya atomslag till. Finns det inga guldatomer från början kan det aldrig bli guld.' },
        { typ: 'rubrik', text: 'Energi är inget ämne' },
        { typ: 'text', text: 'I vissa formler står ordet energi. Det visar att energi tas upp eller avges. I fotosyntesen står ljusenergin till vänster, eftersom växten tar upp energi från solen. I förbränningen står energin till höger, eftersom den avges som värme och ljus. Men energi är inte materia, och den består inte av atomer. När du kontrollerar en formel räknar du därför bara med ämnena, inte med energin.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En reaktionsformel visar en kemisk reaktion på en rad. Till vänster står utgångsämnena och till höger produkterna. Plus betyder "och", och pilen betyder "reagerar och bildar".',
          'När kol brinner reagerar kol och syrgas och bildar koldioxid. Energi avges som värme och ljus.',
          'I fotosyntesen gör växterna druvsocker och syrgas. I cellandningen blir druvsocker och syrgas till koldioxid, vatten och energi. Kolatomerna går runt i kolets kretslopp.',
          'Samma atomslag måste finnas på båda sidor om pilen. Därför kunde alkemisterna aldrig göra guld. Energi kan stå i formeln, men den är inget ämne.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
