/* 📗 ENKEL – ur doc/leveranser/hallbar-utveckling/Kap4-D4-E-Plast-i-miljon-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Plasten finns kvar långt efter att vi har använt den' },
        { typ: 'text', text: 'Tänk på en plastpåse som du bär hem från affären. Du använder den kanske i tio minuter. Men om den hamnar i naturen kan den finnas kvar i hundratals år. Till slut blir bitarna så små att de inte syns, men plasten finns fortfarande kvar.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur *mikroplast* bildas och sprids i naturen',
          'hur plastens tillsatser kan påverka människor och miljö',
          'hur plast kan sprida miljögifter',
          'skillnaden mellan biobaserad och nedbrytbar plast'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'mikroplast', titel: 'Plast i naturen blir mikroplast',
      block: [
        { typ: 'rubrik', text: 'Plast går sönder men försvinner inte' },
        { typ: 'text', text: 'Varje år tillverkas mer än 400 miljoner ton plast i världen. En del slängs i naturen eller blåser iväg. Floder för den till havet. Nu finns det plast överallt i haven, ända ner på botten och i isen vid Nordpolen.' },
        { typ: 'text', text: 'Naturens nedbrytare kan inte bryta ner plast. I stället händer det här:' },
        { typ: 'numrerad', punkter: [
          'Solen gör plasten skör.',
          'Vågor och sand nöter på den.',
          'Plasten spricker i mindre och mindre bitar.'
        ] },
        { typ: 'text', text: 'Bitar som är mindre än 5 millimeter kallas *mikroplast*. Mikroplast kommer också från bildäck som nöts mot vägen, från konstgräsplaner och från kläder av syntet, som fleecetröjor. När de tvättas lossnar små fibrer.' },
        // [BILD E1: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-e1.svg', bredd: 880, hojd: 560, beskrivning: 'En plastflaska blir mikroplast i tre steg: solljuset gör plasten spröd, vågor och nötning får den att spricka i allt mindre bitar, och till slut blir den mikroplast, mindre än 5 millimeter, som syns i en förstoring.', bildtext: 'Flaskan går sönder i små bitar, men plasten finns kvar.' },
        { typ: 'rubrik', text: 'Djur äter plast' },
        { typ: 'text', text: 'Fåglar, sköldpaddor och valar kan tro att plast är mat. Om magen blir full av plast kan de svälta ihjäl. Små djur, som musslor, får i sig mikroplast när de silar vatten för att få mat. Mikroplast har också hittats i dricksvatten, i mat och i människor. Ingen vet ännu säkert om det är farligt för oss. Därför är det klokt att minska plasten redan nu. Det är försiktighetsprincipen.' }
      ]
    },
    {
      id: 'tillsatser', titel: 'Plast kan sprida skadliga ämnen',
      block: [
        { typ: 'rubrik', text: 'Det finns mer än plast i plasten' },
        { typ: 'text', text: 'I plast blandar man nästan alltid in andra ämnen. De kallas *tillsatser|tillsats*.' },
        { typ: 'punkter', punkter: [
          '*Mjukgörare|mjukgörare* gör plasten mjuk. Ftalater är exempel på mjukgörare.',
          '*Flamskyddsmedel* gör att plasten inte brinner så lätt.',
          'Färgämnen ger plasten färg.'
        ] },
        { typ: 'text', text: 'Tillsatserna sitter inte fast i plasten. De kan läcka ut, särskilt om plasten blir varm eller gammal. Vissa ftalater kan störa kroppens hormoner. Därför är de förbjudna i leksaker.' },
        { typ: 'rubrik', text: 'Gifter fastnar på plastbitarna' },
        { typ: 'text', text: 'I havet finns gamla miljögifter som PCB och DDT. De löser sig dåligt i vatten men bra i fett och i plast. Lika löser lika. Därför samlas gifterna på mikroplasten. Så här kan de komma in i näringskedjan:' },
        { typ: 'numrerad', punkter: [
          'Gifterna fastnar på en plastbit i havet.',
          'Ett litet djur äter plastbiten.',
          'En fisk äter det lilla djuret.'
        ] },
        // [BILD E2: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-e2.svg', bredd: 440, hojd: 206, beskrivning: 'Miljögifter i tre steg: gifterna samlas på en plastbit i havet, ett djurplankton äter plastbiten och en fisk äter djurplanktonet. På plasten är halten av gifter högre än i vattnet.', bildtext: 'Gifterna fastnar på plasten och följer med när djuren äter.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: plast försvinner inte i naturen utan blir mikroplast, och mikroplasten kan föra med sig gifter in i djuren.' }
      ]
    },
    {
      id: 'bioplast', titel: 'Bioplast är inte alltid nedbrytbar',
      block: [
        { typ: 'rubrik', text: 'Bio betyder inte alltid att plasten försvinner' },
        { typ: 'text', text: 'Ordet *bioplast* kan betyda två olika saker:' },
        { typ: 'punkter', punkter: [
          '*Biobaserad plast* är gjord av växter, till exempel sockerrör, i stället för olja. Men den kan vara precis samma plast som vanlig plast och försvinna lika långsamt i naturen.',
          '*Nedbrytbar plast* kan brytas ner av bakterier. Men ofta bara i en stor kompost där det är mycket varmt. *PLA* är en sådan plast. I havet bryts den ner mycket långsamt.'
        ] },
        { typ: 'text', text: 'En plast som är gjord av växter är alltså inte samma sak som en plast som försvinner i naturen.' },
        // [BILD E3: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-e3.svg', bredd: 440, hojd: 216, beskrivning: 'Jämförelse av två bioplaster. Biobaserad polyeten av sockerrör bryts ner mycket långsamt både i havet och i en industriell kompost. PLA av majs eller sockerrör bryts ner mycket långsamt i havet men bryts ner i en industriell kompost.', bildtext: 'Båda kan göras av växter, men bara PLA bryts ner i en kompost.' },
        { typ: 'rubrik', text: 'Det viktigaste är hur vi använder påsen' },
        { typ: 'text', text: 'En plastpåse, en påse av växtplast och en papperspåse har olika för- och nackdelar. Det som spelar störst roll är ofta hur många gånger du använder påsen och var den hamnar sedan. I Sverige återvinns plast eller eldas i värmeverk. När fossil plast eldas blir det koldioxid. I nästa text läser du mer om återvinning.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Plast försvinner inte i naturen. Den går sönder i mindre och mindre bitar. Bitar under 5 millimeter kallas mikroplast.',
          'Djur kan äta plast, och mikroplast har hittats i mat och vatten.',
          'Tillsatser kan läcka ut ur plast, och gifter kan fastna på plastbitar.',
          'Plast gjord av växter är inte alltid nedbrytbar.',
          'Det viktigaste är hur många gånger vi använder saker och var de hamnar.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
