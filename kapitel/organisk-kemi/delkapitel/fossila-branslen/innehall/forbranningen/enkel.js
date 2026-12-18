/* 📗 ENKEL – ur doc/leveranser/fossila-branslen/Kap2-D3-D-Forbranningen-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det som brinner bestämmer vad som bildas' },
        { typ: 'text', text: 'När något brinner försvinner det inte. Det blir till nya ämnen, och energi frigörs. Vilka ämnen det blir beror på vad som brinner och hur mycket syre som finns.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad som bildas vid *fullständig förbränning*',
          'vad som händer när syret inte räcker, och vad en *katalysator* gör',
          'vilka andra ämnen förbränningen ger, och vad *växthuseffekten* är'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'fullstandig', titel: 'Fullständig förbränning ger koldioxid och vatten',
      block: [
        { typ: 'rubrik', text: 'Att brinna är att reagera med syre' },
        { typ: 'text', text: 'Att något brinner betyder att det reagerar med syre. Då frigörs energi. Vad som bildas beror på vad bränslet innehåller.' },
        { typ: 'rubrik', text: 'Tre exempel visar mönstret' },
        { typ: 'text', text: 'Vätgas innehåller bara väte. När den brinner bildas bara vatten:' },
        { typ: 'text', text: '\\[\\ce{2 H2 + O2 -> 2 H2O}\\]' },
        { typ: 'text', text: 'Rent kol innehåller bara kol. När det brinner bildas bara koldioxid:' },
        { typ: 'text', text: '\\[\\ce{C + O2 -> CO2}\\]' },
        { typ: 'text', text: 'Metan innehåller både kol och väte. Därför bildas båda:' },
        { typ: 'text', text: '\\[\\ce{CH4 + 2 O2 -> CO2 + 2 H2O}\\]' },
        { typ: 'text', text: 'Titta på mönstret. Varje kolatom får två syreatomer och blir koldioxid. Varje par av väteatomer får en syreatom och blir vatten.' },
        // [BILD H2: befintlig k3-h2, Följ atomerna. Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k3-h2.svg', bredd: 860, hojd: 400, beskrivning: 'Tre reaktioner under varandra. Vätgas plus syre ger bara vatten. Kol plus syre ger bara koldioxid. Metan plus syre ger både koldioxid och vatten. Kolatomer och väteatomer är färgmarkerade så att de går att följa.', bildtext: 'Följ atomerna. Kolet blir alltid koldioxid, vätet blir alltid vatten.' },
        { typ: 'rubrik', text: 'Samma regel för allt med kol och väte' },
        { typ: 'text', text: 'Det som gäller metan gäller alla kolväten. Kolatomerna blir koldioxid. Väteatomerna blir vatten.' },
        { typ: 'text', text: 'Samma sak gäller trä, papper, plast, stearinljus och mat. Allt som innehåller kol och väte blir koldioxid och vatten när det brinner med tillräckligt med syre.' },
        { typ: 'text', text: 'Ju mer väte ett bränsle har i förhållande till kol, desto mindre koldioxid bildas. Metan har fyra väteatomer per kolatom. Kol har nästan inget väte alls. Därför ger naturgas minst koldioxid och kol mest.' },
        { typ: 'rubrik', text: 'Koldioxiden har större massa än bensinen' },
        { typ: 'text', text: 'En bil som gör av med ett kilo bensin släpper ut ungefär tre kilo koldioxid. Det kan låta konstigt.' },
        { typ: 'text', text: 'Men syret i koldioxiden kommer inte från bensinen. Det kommer från luften. Bensinen och syret tillsammans har lika stor massa som koldioxiden och vattnet. Inga atomer försvinner, och inga nya tillkommer.' },
        { typ: 'rubrik', text: 'Energin kommer från bindningarna' },
        { typ: 'text', text: 'Energin kommer från bindningarna. När något brinner bryts bindningarna i bränslet och i syrgasen. Sedan bildas nya bindningar i koldioxiden och vattnet.' },
        { typ: 'text', text: 'De nya bindningarna är starkare än de gamla. Skillnaden frigörs som energi, alltså värme och ljus.' },
        { typ: 'text', text: 'Det är samma slags reaktion som cellandningen i kroppen. Men i cellen sker den i många små steg. I en låga sker den på en gång.' }
      ]
    },
    {
      id: 'ofullstandig', titel: 'Ofullständig förbränning och katalysatorn',
      block: [
        { typ: 'rubrik', text: 'När syret inte räcker' },
        { typ: 'text', text: 'Fullständig förbränning kräver tillräckligt med syre. Räcker inte syret får inte alla kolatomer två syreatomer var. Då bildas *kolmonoxid*, CO, med bara en syreatom. Eller så reagerar kolet inte alls, och det blir *sot*. Det kallas *ofullständig förbränning*.' },
        { typ: 'text', text: 'Du kan se skillnaden i en låga. En blå låga betyder att det finns gott om syre. En gul låga som sotar betyder att syret inte räcker.' },
        // [BILD H3: befintlig k3-h3, Blå och gul låga. Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k3-h3.svg', bredd: 760, hojd: 360, beskrivning: 'Två lågor. Den vänstra är blå, har gott om syre och ger koldioxid och vatten. Den högra är gul och sotande, har för lite syre och ger kolmonoxid, sot och koldioxid.', bildtext: 'Samma bränsle, men olika mycket syre. Färgen på lågan avslöjar vilket det är.' },
        { typ: 'rubrik', text: 'Kolmonoxid är livsfarlig' },
        { typ: 'text', text: 'Kolmonoxid har ingen färg och ingen lukt. Du kan inte känna den.' },
        { typ: 'text', text: 'I blodet fastnar kolmonoxiden på samma ställe som syret ska sitta, och den sitter kvar mycket hårdare. Då kan blodet inte frakta syre, och man får syrebrist utan att märka något. Därför ska man aldrig använda ett gasolkök inomhus utan att vädra, eller låta en bilmotor gå i ett stängt garage.' },
        { typ: 'rubrik', text: 'En katalysator gör reaktionen snabbare' },
        { typ: 'text', text: 'En *katalysator* är ett ämne som får en reaktion att gå snabbare. Katalysatorn förbrukas inte. Den finns kvar efteråt och kan användas igen.' },
        { typ: 'text', text: 'I en bil sitter en katalysator i avgasröret. Den gör om kolmonoxid och andra giftiga ämnen i avgaserna till koldioxid, vatten och kvävgas. Även i kroppen finns katalysatorer. De heter enzymer, och dem läser du om senare.' },
        { typ: 'text', text: 'Men katalysatorn kan inte ta bort koldioxiden. Koldioxid bildas alltid när kol brinner.' }
      ]
    },
    {
      id: 'utslapp', titel: 'Förbränningen ger också andra ämnen',
      block: [
        { typ: 'rubrik', text: 'Koldioxiden förstärker växthuseffekten' },
        { typ: 'text', text: 'I luften finns gaser som håller kvar värme, ungefär som ett täcke. De kallas *växthusgaser|växthusgas*. De viktigaste är vattenånga, koldioxid och metan. Utan dem skulle det vara omkring −18 °C på jorden i stället för omkring 15 °C.' },
        { typ: 'text', text: 'När fossila bränslen brinner kommer det ut kol i luften som har varit borta i miljontals år. Då blir det mer koldioxid i luften, och mer värme stannar kvar. Det kallas att *växthuseffekten* förstärks. Mer om det läser du i kapitlet om hållbar utveckling.' },
        // [BILD J1: befintlig k3-j1, Växthuseffekten. Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k3-j1.svg', bredd: 800, hojd: 480, beskrivning: 'Solstrålning passerar genom atmosfären och värmer jordytan. Jordytan sänder ut värmestrålning uppåt. En del av den tas upp av växthusgasmolekyler, som sedan sänder ut strålning åt alla håll — en del uppåt mot rymden och en del tillbaka mot jorden. Annan värmestrålning lämnar atmosfären utan att tas upp.', bildtext: 'Växthusgaserna tar upp värmen och skickar ut den igen åt alla håll. En del kommer tillbaka ner.' },
        { typ: 'rubrik', text: 'Svavel blir svaveldioxid' },
        { typ: 'text', text: 'Kol och olja innehåller lite svavel. När bränslet brinner reagerar svavlet med syre och blir svaveldioxid:' },
        { typ: 'text', text: '\\[\\ce{S + O2 -> SO2}\\]' },
        { typ: 'text', text: 'Svaveldioxiden blir till slut svavelsyra i regnet. Då blir regnet surt.' },
        // [BILD J2: befintlig k3-j2, Från svavel till sur sjö. Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k3-j2.svg', bredd: 900, hojd: 310, beskrivning: 'Fem steg i rad. Svavel i bränslet blir svaveldioxid i skorstenen, sprids med vinden, reagerar i molnet till svavelsyra, faller som surt regn och sänker pH-värdet i en sjö.', bildtext: 'Svavlet i bränslet hamnar till slut i en sjö, som syra.' },
        { typ: 'rubrik', text: 'Luftens eget kväve reagerar' },
        { typ: 'text', text: 'Luften består mest av kvävgas. När det är mycket varmt, som i en bilmotor, kan kvävet i luften reagera med syre. Då bildas *kväveoxider|kväveoxid*. De gör också regnet surt.' },
        { typ: 'rubrik', text: 'Metaller försvinner inte' },
        { typ: 'text', text: 'Kol och torv innehåller små mängder giftiga metaller, som kvicksilver och bly. De försvinner inte när bränslet brinner. De hamnar i askan eller i röken. En metall är ett grundämne, och ett grundämne kan inte brytas ner.' },
        { typ: 'rubrik', text: 'Rening hjälper, men inte mot koldioxid' },
        { typ: 'text', text: 'Kraftverk renar röken med filter. Då försvinner det mesta av sotet, askan och svaveldioxiden. Men koldioxiden går inte att rena bort på samma sätt, eftersom den alltid bildas när kol brinner.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: när något som innehåller kol och väte brinner fullständigt blir det koldioxid och vatten, och koldioxiden från fossila bränslen förstärker växthuseffekten.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Vid fullständig förbränning blir kol koldioxid och väte vatten.',
          'Koldioxiden har större massa än bensinen, eftersom syret kommer från luften.',
          'När syret inte räcker bildas kolmonoxid och sot. Kolmonoxid är livsfarlig.',
          'En katalysator gör en reaktion snabbare utan att förbrukas.',
          'Växthusgaserna håller kvar värme. Mer koldioxid förstärker växthuseffekten.',
          'Förbränningen ger också svaveldioxid, kväveoxider och metaller.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
