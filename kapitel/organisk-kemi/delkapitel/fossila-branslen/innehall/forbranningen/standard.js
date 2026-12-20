/* 📘 STANDARD – ur doc/leveranser/fossila-branslen/Kap2-D3-D-Forbranningen-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det som brinner bestämmer vad som bildas' },
        { typ: 'text', text: 'Alla fossila bränslen används på samma sätt: de förbränns. Då frigörs energin, och nya ämnen bildas. Vilka ämnen det blir beror på två saker, vad bränslet innehåller och hur mycket syre som finns.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad som bildas vid *fullständig förbränning*, och varför koldioxiden har större massa än bränslet',
          'vad som händer vid *ofullständig förbränning*, och vad en *katalysator* är',
          'vilka andra ämnen förbränningen ger, och hur koldioxiden förstärker *växthuseffekten*'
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
        { typ: 'rubrik', text: 'Förbränning är en reaktion med syre' },
        { typ: 'text', text: 'Att något brinner betyder att det reagerar med syre och att energi frigörs. Vad som bildas beror på vad bränslet innehåller. Tre exempel visar mönstret.' },
        { typ: 'text', text: 'Vätgas innehåller bara väte. Vid förbränningen bildas bara vatten:' },
        { typ: 'text', text: '\\[\\ce{2 H2 + O2 -> 2 H2O}\\]' },
        { typ: 'text', text: 'Rent kol innehåller bara kol. Vid förbränningen bildas bara koldioxid:' },
        { typ: 'text', text: '\\[\\ce{C + O2 -> CO2}\\]' },
        { typ: 'text', text: 'Metan innehåller både kol och väte. Därför bildas båda:' },
        { typ: 'text', text: '\\[\\ce{CH4 + 2 O2 -> CO2 + 2 H2O}\\]' },
        // [BILD H2: befintlig k3-h2, Följ atomerna. Alt och bildtexter oförändrade]
        { typ: 'figur', namn: 'bild', bild: 'img/k3-h2.svg', bredd: 860, hojd: 400, beskrivning: 'Tre reaktioner under varandra. Vätgas plus syre ger bara vatten. Kol plus syre ger bara koldioxid. Metan plus syre ger både koldioxid och vatten. Kolatomer och väteatomer är färgmarkerade så att de går att följa.', bildtext: 'Vad ett bränsle ger vid förbränning bestäms helt av vad det innehåller.' },
        { typ: 'rubrik', text: 'Allt som innehåller kol och väte följer samma regel' },
        { typ: 'text', text: 'Det som gäller metan gäller alla kolväten: kolatomerna blir koldioxid och väteatomerna blir vatten. Propan, som finns i gasol, brinner så här:' },
        { typ: 'text', text: '\\[\\ce{C3H8 + 5 O2 -> 3 CO2 + 4 H2O}\\]' },
        { typ: 'text', text: 'Regeln gäller också allt annat som innehåller kol och väte, till exempel trä, papper, plast, stearin och mat. Om ämnet också innehåller syreatomer, som stearin och trä, hamnar de också i koldioxiden och vattnet. Vid fullständig förbränning blir resultatet alltid koldioxid och vatten.' },
        { typ: 'text', text: 'Ju mer väte ett bränsle innehåller i förhållande till kol, desto större del av energin kommer från vätet, och desto mindre koldioxid bildas för samma mängd energi. Metan har fyra väteatomer per kolatom, och i kol finns nästan inget väte alls. Därför ger naturgas minst koldioxid av de fossila bränslena och kol mest, medan olja hamnar mittemellan.' },
        { typ: 'rubrik', text: 'Massan ökar när bränslet brinner' },
        { typ: 'text', text: 'En bil som förbrukar ett kilo bensin släpper ut ungefär tre kilo koldioxid. Det kan låta omöjligt, men förklaringen finns i formlerna. Syret i koldioxiden och vattnet kommer från luften, inte från bränslet. Massan av bränslet och syret tillsammans är lika stor som massan av koldioxiden och vattnet. Det är massans bevarande, som du mötte i texten om balansering i delkapitlet om grundämnen och föreningar.' },
        { typ: 'rubrik', text: 'Energin kommer från bindningarna' },
        { typ: 'text', text: 'Vid förbränningen bryts bindningar i bränslet och i syrgasen, och nya bindningar bildas i koldioxiden och vattnet. De nya bindningarna är starkare än de gamla. Skillnaden frigörs som energi, i form av värme och ljus.' },
        { typ: 'text', text: 'Det är samma slags reaktion som cellandningen, som du läste om i texten om fotosyntes och cellandning. Skillnaden är hastigheten. I cellen sker den i många små steg, i en låga på en gång.' }
      ]
    },
    {
      id: 'ofullstandig', titel: 'Ofullständig förbränning och katalysatorn',
      block: [
        { typ: 'rubrik', text: 'När syret inte räcker bildas andra ämnen' },
        { typ: 'text', text: 'Fullständig förbränning kräver att det finns tillräckligt med syre. Räcker inte syret binder inte alla kolatomer två syreatomer var. Då bildas *kolmonoxid*, CO, med bara en syreatom, eller *sot*, alltså kol som inte har reagerat alls. Det kallas *ofullständig förbränning*.' },
        { typ: 'text', text: 'Man kan se skillnaden. En blå låga betyder god syretillförsel och fullständig förbränning. En gul, sotande låga betyder att syret inte räcker. Den gula lågan är dessutom kallare, eftersom en del av energin aldrig frigörs.' },
        // [BILD H3: befintlig k3-h3, Blå och gul låga. Alt och bildtexter oförändrade]
        { typ: 'figur', namn: 'bild', bild: 'img/k3-h3.svg', bredd: 760, hojd: 360, beskrivning: 'Två lågor. Den vänstra är blå, har gott om syre och ger koldioxid och vatten. Den högra är gul och sotande, har för lite syre och ger kolmonoxid, sot och koldioxid.', bildtext: 'Vid syrebrist hinner inte alla kolatomer binda två syreatomer, och då bildas kolmonoxid och sot.' },
        { typ: 'rubrik', text: 'Kolmonoxid är livsfarlig' },
        { typ: 'text', text: 'Kolmonoxid är färglös och luktfri och går inte att upptäcka med sinnena. I blodet binder den på samma ställe som syret, men mycket hårdare. Den som andas in kolmonoxid får därför syrebrist utan att märka det. Därför ska man aldrig använda ett gasolkök inomhus utan ventilation, eller låta en motor gå i ett stängt garage.' },
        { typ: 'rubrik', text: 'En katalysator gör reaktionen snabbare' },
        { typ: 'text', text: 'En *katalysator* är ett ämne som får en reaktion att gå snabbare, och vid lägre temperatur, utan att självt förbrukas. Efter reaktionen finns katalysatorn kvar och kan användas igen.' },
        { typ: 'text', text: 'I en bils avgaser finns kolmonoxid, kväveoxider och kolväten som inte har hunnit brinna. En katalysator i avgasröret får dem att reagera vidare. Kolmonoxid och kolväten blir koldioxid och vatten, och kväveoxider blir kvävgas. Katalysatorer används också i industrin, till exempel vid krackningen av olja. Även levande celler har katalysatorer. De kallas enzymer, och du möter dem i delkapitlet om livets molekyler.' },
        { typ: 'text', text: 'Katalysatorn tar bort de giftiga ämnena, men den kan inte ta bort koldioxiden. Koldioxid bildas alltid när kol brinner fullständigt.' }
      ]
    },
    {
      id: 'utslapp', titel: 'Förbränningen ger också andra ämnen',
      block: [
        { typ: 'rubrik', text: 'Koldioxiden förstärker växthuseffekten' },
        { typ: 'text', text: 'Vattenånga, koldioxid och metan i atmosfären är *växthusgaser|växthusgas*. De håller kvar en del av den värme som jordytan strålar ut. Utan dem skulle jordens medeltemperatur vara omkring −18 °C i stället för omkring 15 °C. När fossila bränslen förbränns tillförs luften kol som har varit borta i miljontals år, och halten av koldioxid ökar. Då förstärks *växthuseffekten*. Hur det påverkar klimatet kan du läsa om i kapitlet om hållbar utveckling.' },
        // [BILD J1: befintlig k3-j1, Växthuseffekten. Alt och bildtexter oförändrade]
        { typ: 'figur', namn: 'bild', bild: 'img/k3-j1.svg', bredd: 800, hojd: 480, beskrivning: 'Solstrålning passerar genom atmosfären och värmer jordytan. Jordytan sänder ut värmestrålning uppåt. En del av den tas upp av växthusgasmolekyler, som sedan sänder ut strålning åt alla håll — en del uppåt mot rymden och en del tillbaka mot jorden. Annan värmestrålning lämnar atmosfären utan att tas upp.', bildtext: 'Värmestrålningen studsar inte mot ett tak — den absorberas av molekyler som sedan strålar ut energi i alla riktningar.' },
        { typ: 'rubrik', text: 'Svavlet i bränslet blir svaveldioxid' },
        { typ: 'text', text: 'Kol och olja innehåller förutom kol och väte också svavel. När bränslet brinner reagerar svavlet med syre och bildar svaveldioxid:' },
        { typ: 'text', text: '\\[\\ce{S + O2 -> SO2}\\]' },
        { typ: 'text', text: 'Svaveldioxiden sprids med vinden. I atmosfären reagerar den vidare och bildar svavelsyra, som följer med regnet ner. Hur syror fungerar kan du läsa om i kapitlet om syror och baser, och vad det sura regnet gör med naturen i kapitlet om hållbar utveckling.' },
        // [BILD J2: befintlig k3-j2, Från svavel till sur sjö. Alt och bildtexter oförändrade]
        { typ: 'figur', namn: 'bild', bild: 'img/k3-j2.svg', bredd: 900, hojd: 310, beskrivning: 'Fem steg i rad. Svavel i bränslet blir svaveldioxid i skorstenen, sprids med vinden, reagerar i molnet till svavelsyra, faller som surt regn och sänker pH-värdet i en sjö.', bildtext: 'Svaveldioxiden kan spridas långt innan den blir svavelsyra och faller ner.' },
        { typ: 'rubrik', text: 'Luftens kväve bildar kväveoxider' },
        { typ: 'text', text: 'Luften består till största delen av kvävgas, \\(\\ce{N2}\\)⁠. Vid de höga temperaturerna i en motor eller en eldstad kan luftens eget kväve reagera med syre och bilda *kväveoxider|kväveoxid*. De bildas alltså även när bränslet inte innehåller något kväve. Kväveoxiderna bidrar både till surt regn och till övergödning, som du kan läsa om i kapitlet om hållbar utveckling.' },
        { typ: 'rubrik', text: 'Metallerna försvinner inte' },
        { typ: 'text', text: 'Kol och torv innehåller små mängder metaller som kvicksilver, bly och kadmium. Många av dem är giftiga redan i mycket små mängder. Vid förbränningen försvinner de inte. En del stannar i askan och en del följer med röken. Ett grundämne kan byta kemisk form, men det kan inte brytas ner.' },
        { typ: 'rubrik', text: 'Reningen tar inte bort koldioxiden' },
        { typ: 'text', text: 'Moderna kraftverk renar röken. Filter fångar partiklar och aska, rökgasrening tar bort det mesta av svaveldioxiden, och andra metoder minskar kväveoxiderna. Det har kraftigt minskat flera slags luftföroreningar.' },
        { typ: 'text', text: 'Men reningen ändrar inte vad som händer med kolet. Vid fullständig förbränning bildas koldioxid, eftersom det är själva reaktionen. Det finns teknik som fångar in koldioxiden från stora utsläppskällor och lagrar den i berggrunden, men det är något annat än rökgasrening.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Vid fullständig förbränning blir kolatomerna koldioxid och väteatomerna vatten. Det gäller allt som innehåller kol och väte.',
          'Koldioxiden och vattnet har större massa än bränslet, eftersom syret kommer från luften.',
          'Vid ofullständig förbränning bildas kolmonoxid och sot. Kolmonoxid är livsfarlig.',
          'En katalysator gör en reaktion snabbare utan att förbrukas. Bilens katalysator tar bort giftiga ämnen men inte koldioxiden.',
          'Växthusgaserna håller kvar värme. När fossilt kol brinner ökar koldioxidhalten, och växthuseffekten förstärks.',
          'Förbränningen ger också svaveldioxid ur bränslets svavel, kväveoxider ur luftens kväve och metaller som inte bryts ner.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
