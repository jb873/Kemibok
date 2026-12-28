/* 📘 STANDARD – ur doc/leveranser/materia-energi/Kap1-D1-A-Materia-och-energi-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En brasa visar både materia och energi' },
        { typ: 'text', text: 'När ved brinner blir det bara lite aska kvar, samtidigt som brasan lyser och värmer. För att förstå vad som händer behöver vi skilja mellan materian i veden och luften och energin som omvandlas när veden brinner.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad *materia* är, och att den består av *atomer|atom*',
          'vad *energi* är och vilka former av energi som är viktiga i kemin',
          'att energi omvandlas men aldrig försvinner, enligt *energiprincipen*',
          'att atomerna finns kvar när ämnen reagerar, enligt *materiaprincipen*'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'materia', titel: 'Materia är allt som har massa och tar plats',
      block: [
        { typ: 'rubrik', text: 'Allt omkring oss är materia' },
        { typ: 'text', text: '*Materia* är allt som har massa och tar plats. *Massa* är ett mått på hur mycket materia något innehåller, och den mäts med en våg i gram eller kilogram. I vardagen säger vi ofta vikt när vi menar massa. Massa är inte samma sak som tyngd, som är den kraft som jorden drar föremålet mot sig med. Vatten, sten och kroppen består av materia. En sten tar plats i handen och har en massa som vi kan mäta. Luften omkring oss är också materia. När du blåser upp en ballong tar luften plats inuti den. Luften har dessutom massa, även om den är svår att märka när du håller i ballongen.' },
        { typ: 'text', text: 'Ljus, ljud och värme är exempel på sådant som inte är materia. När du tänder en lampa sprider sig ljuset i rummet. När du talar sprider sig ljudet genom luften. När du håller händerna nära ett varmt element överförs energi till händerna. I alla tre fallen förs energi från ett ställe till ett annat.' },
        { typ: 'rubrik', text: 'Materia består av mycket små partiklar' },
        { typ: 'text', text: '*Atomer|atom* är de mycket små partiklar som bygger upp materian omkring oss. De är så små att vi inte kan se en enskild atom med blotta ögat. En enda vattendroppe innehåller ändå ett enormt antal atomer. Atomerna sitter ofta ihop i små grupper. När vi talar om ett ämnes partiklar menar vi de minsta delar som ämnet består av, och i många ämnen är det sådana grupper av atomer. I vatten är varje partikel en grupp av tre atomer. Det är grupperna som rör sig och flyttar sig när vatten rinner eller kokar.' },
        // [BILD A1: vattendroppen förstorad, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m1-a1.svg', bredd: 440, hojd: 258, beskrivning: 'En vattendroppe till vänster. En liten del av den är förstorad i en stor cirkel till höger. I cirkeln ligger många grupper av en röd syreatom och två vita väteatomer tätt men oordnat.', bildtext: 'Även en liten vattendroppe består av ett enormt antal atomer. Här är en liten del av droppen förstorad så att atomerna syns.' }
      ]
    },
    {
      id: 'energi', titel: 'Energi är det som får saker att hända',
      block: [
        { typ: 'rubrik', text: 'Energi finns i flera former' },
        { typ: 'text', text: '*Energi* är det som behövs för att något ska kunna hända eller förändras, till exempel för att sätta något i rörelse, värma upp något eller få något att lysa. Vi kan märka att energi överförs när en kastrull med vatten blir varmare på spisen eller när en spark får en boll att rulla.' },
        { typ: 'text', text: 'Energi finns i flera former. I kemin är fyra av dem viktigast. En cykel som rullar har *rörelseenergi*. *Värmeenergi|värmeenergi* hänger samman med hur partiklarna i ett ämne rör sig. När du värmer vatten rör sig partiklarna i vattnet snabbare, och vattnets värmeenergi ökar. *Strålningsenergi|strålningsenergi* kan färdas som ljus. Solljuset för till exempel energi till huden så att den blir varmare. *Kemisk energi|kemisk energi* finns i bland annat mat och bränsle. Fler energiformer finns i fysiken.' },
        { typ: 'rubrik', text: 'Energi omvandlas vid kemiska reaktioner' },
        { typ: 'text', text: 'Energi kan omvandlas från en form till en annan. I en brasa omvandlas kemisk energi i veden och syret till värmeenergi och ljus. I kroppen omvandlas kemisk energi från maten till rörelseenergi och värmeenergi. När du springer rör sig kroppen, och efter en stund känner du ofta att du har blivit varmare.' },
        { typ: 'text', text: 'Många kemiska reaktioner avger energi, som brasan. Andra reaktioner tar upp energi. När växter bildar socker tar de upp energi från solljuset.' },
        // [BILD A2: brasans energiomvandling, numrerade steg]
        { typ: 'figur', namn: 'bild', bild: 'img/m1-a2.svg', bredd: 440, hojd: 206, beskrivning: 'Tre steg: ved och syre med kemisk energi, förbränning i en låga, och värme och ljus som sprids ut.', bildtext: 'I brasan omvandlas kemisk energi i veden och syret till värme och ljus, som sprids ut i rummet.' }
      ]
    },
    {
      id: 'bevaras', titel: 'Varken energi eller materia kan förstöras',
      block: [
        { typ: 'rubrik', text: 'Energiprincipen säger att energi bevaras' },
        { typ: 'text', text: '*Energiprincipen* säger att energi varken kan skapas eller förstöras. Energi kan omvandlas från en form till en annan och överföras mellan olika föremål. När du bromsar en cykel omvandlas en del av cykelns rörelseenergi till värmeenergi i bromsarna. Sedan sprids värmen till omgivningen.' },
        { typ: 'text', text: 'I vardagen säger vi ändå att energin ”tar slut”. När brasan har slocknat ger den inte längre någon värme. Men energin har inte försvunnit. Den har spridits ut i rummet och vidare ut i omgivningen som värme.' },
        { typ: 'rubrik', text: 'Materiaprincipen säger att materia bevaras vid kemiska reaktioner' },
        { typ: 'text', text: '*Materiaprincipen* säger att materia varken skapas eller förstörs vid en kemisk reaktion. Inga atomer försvinner och inga nya atomer bildas. Atomerna byter plats och sätts ihop på nya sätt. Då kan nya ämnen bildas av samma atomer.' },
        { typ: 'text', text: 'När ved brinner verkar en stor del av veden försvinna. Vid förbränningen reagerar ämnen i veden med syre från luften. Många av atomerna som från början fanns i veden eller i syret finns efteråt i gaser som koldioxid och vattenånga. Andra atomer finns kvar i askan. Gaserna har massa, precis som luften i ballongen. Därför finns massan kvar, fast vi inte ser den. Om veden brinner i ett slutet kärl där inga ämnen kan komma in eller ut, är den sammanlagda massan av allt i kärlet lika stor före och efter förbränningen.' },
        // [BILD A3: atomerna före och efter förbränningen, numrerade steg]
        { typ: 'figur', namn: 'bild', bild: 'img/m1-a3.svg', bredd: 440, hojd: 248, beskrivning: 'Två rutor. Före: en bit ved med kol-, väte- och syreatomer och tre askkorn, samt två par av syreatomer från luften. Efter: två grupper koldioxid, två grupper vatten och tre askkorn. En pil märkt förbränning med gula linjer för ljus och värme går mellan rutorna. Under båda rutorna står samma antal: kol 2, väte 4, syre 6, askkorn 3.', bildtext: 'Vid förbränningen sätts atomerna ihop på nya sätt. Det finns lika många atomer av varje slag före som efter, så massan är densamma.' },
        { typ: 'text', text: 'Stålull visar samma sak från andra hållet. Stålull är tunna trådar av järn. När stålull brinner reagerar järnet med syre från luften, och syret binds in i det nya ämne som bildas. Det som blir kvar har därför större massa än stålullen hade från början. Den extra massan kommer från syret. Eftersom atomerna aldrig försvinner kan samma atomer gå runt i naturens kretslopp om och om igen.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Materia är allt som har massa och tar plats. Massa är ett mått på hur mycket materia något innehåller. Materia är uppbyggd av mycket små partiklar, atomer, som ofta sitter ihop i grupper.',
          'Energi är det som behövs för att något ska hända eller förändras. I kemin är rörelseenergi, värmeenergi, strålningsenergi och kemisk energi viktigast. Kemiska reaktioner avger eller tar upp energi.',
          'Energiprincipen: energi kan varken skapas eller förstöras, bara omvandlas. När vi säger att energin tar slut har den spridits ut, oftast som värme.',
          'Materiaprincipen: vid en kemisk reaktion försvinner inga atomer och inga nya bildas. Ved verkar få mindre massa när den brinner, eftersom gaserna försvinner ut i luften. Stålullens massa ökar, eftersom syre binds in.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
