/* 📘 STANDARD – ur doc/leveranser/materia-energi/Kap1-D1-A-Materia-och-energi-alla-nivaer-v1.md,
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
          'vad *energi* är och vilka former energi kan ha',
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
        { typ: 'text', text: '*Materia* är allt som har massa och tar plats. Vatten, sten och kroppen består av materia. En sten tar plats i handen och har en massa som vi kan mäta med en våg. Luften omkring oss är också materia. När du blåser upp en ballong tar luften plats inuti den. Luften har dessutom massa, även om den är svår att märka när du håller i ballongen.' },
        { typ: 'text', text: 'Ljus, ljud och värme är exempel på sådant som inte är materia. När du tänder en lampa sprider sig ljuset i rummet. När du talar sprider sig ljudet genom luften. När du håller händerna nära ett varmt element överförs energi till händerna. I alla tre fallen förs energi från ett ställe till ett annat.' },
        { typ: 'rubrik', text: 'Materia består av mycket små partiklar' },
        { typ: 'text', text: '*Atomer|atom* är de mycket små partiklar som bygger upp materian omkring oss. De är så små att vi inte kan se en enskild atom med blotta ögat. En enda vattendroppe innehåller ändå ett enormt antal atomer. Vatten är ett exempel på ett ämne som kan vara fast som is, flytande som vattnet i ett glas eller gas som vattenånga i luften.' },
        // [BILD A1: vattendroppen förstorad, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m1-a1.svg', bredd: 440, hojd: 258, beskrivning: 'En vattendroppe till vänster. En liten del av den är förstorad i en stor cirkel till höger. I cirkeln ligger många grupper av en röd syreatom och två vita väteatomer tätt men oordnat.', bildtext: 'Även en liten vattendroppe består av ett enormt antal atomer. Här är en liten del av droppen förstorad så att atomerna syns.' }
      ]
    },
    {
      id: 'energi', titel: 'Energi är det som får saker att hända',
      block: [
        { typ: 'rubrik', text: 'Energi finns i flera former' },
        { typ: 'text', text: '*Energi* är det som behövs för att något ska kunna hända eller förändras, till exempel för att sätta något i rörelse, värma upp något eller få en lampa att lysa. Vi kan märka att energi överförs när en kastrull med vatten blir varmare på spisen eller när en spark får en boll att rulla.' },
        { typ: 'text', text: 'En cykel som rullar har *rörelseenergi*. En bok på en hylla har *lägesenergi* i förhållande till golvet. Om boken faller omvandlas lägesenergi till rörelseenergi. *Värmeenergi|värmeenergi* hänger samman med hur partiklarna i ett ämne rör sig. När du värmer vatten rör sig partiklarna i vattnet snabbare, och vattnets värmeenergi ökar.' },
        { typ: 'text', text: '*Strålningsenergi|strålningsenergi* kan färdas som ljus. Solljuset för till exempel energi till huden så att den blir varmare. *Elektrisk energi|elektrisk energi* kan överföras genom en ledning från ett vägguttag till en lampa. *Kemisk energi|kemisk energi* finns i bland annat mat, bränsle och batterier. När ett batteri driver en ficklampa omvandlas kemisk energi så att elektrisk energi kan överföras till lampan.' },
        { typ: 'rubrik', text: 'Energi omvandlas från en form till en annan' },
        { typ: 'text', text: 'I en lampa omvandlas elektrisk energi till strålningsenergi i form av ljus och till värmeenergi. Du kan märka det genom att lampan lyser och blir varm. I kroppen kan kemisk energi från maten omvandlas till rörelseenergi och värmeenergi. När du springer rör sig kroppen, och efter en stund känner du ofta att du har blivit varmare.' },
        // [BILD A2: ficklampans energiomvandling i numrerade steg]
        { typ: 'figur', namn: 'bild', bild: 'img/m1-a2.svg', bredd: 440, hojd: 206, beskrivning: 'En ficklampa i genomskärning i tre numrerade steg. 1: batteriet med kemisk energi. 2: en gul pil längs ledningen, elektrisk energi. 3: lampan sänder ut raka strålar av ljus och vågiga linjer av värme.', bildtext: 'I en ficklampa omvandlas kemisk energi i batteriet till elektrisk energi, som i lampan omvandlas till ljus och värme.' }
      ]
    },
    {
      id: 'bevaras', titel: 'Varken energi eller materia kan förstöras',
      block: [
        { typ: 'rubrik', text: 'Energiprincipen säger att energi bevaras' },
        { typ: 'text', text: '*Energiprincipen* säger att energi varken kan skapas eller förstöras. Energi kan omvandlas från en form till en annan och överföras mellan olika föremål. När du bromsar en cykel omvandlas en del av cykelns rörelseenergi till värmeenergi i bromsarna. Sedan sprids värmen till omgivningen.' },
        { typ: 'text', text: 'I vardagen säger vi ändå att energin ”tar slut”. När batteriet i ficklampan är urladdat kan det inte längre förse lampan med den elektriska energi som behövs. Energin har omvandlats och spridits till omgivningen. Mycket av den har till slut blivit utspridd värme, som är svår att använda för att få lampan att lysa igen.' },
        { typ: 'rubrik', text: 'Materiaprincipen säger att materia bevaras vid kemiska reaktioner' },
        { typ: 'text', text: '*Materiaprincipen* säger att materia varken skapas eller förstörs vid en kemisk reaktion. Inga atomer försvinner och inga nya atomer bildas. Atomerna byter plats och sätts ihop på nya sätt. Då kan nya ämnen bildas av samma atomer.' },
        { typ: 'text', text: 'När ved brinner verkar en stor del av veden försvinna. Vid förbränningen reagerar ämnen i veden med syre från luften. Många av atomerna som från början fanns i veden eller i syret finns efteråt i gaser som koldioxid och vattenånga. Andra atomer finns kvar i askan. Om veden brinner i ett slutet kärl där inga ämnen kan komma in eller ut, är den sammanlagda massan av allt i kärlet lika stor före och efter förbränningen. Eftersom atomerna aldrig försvinner kan samma atomer gå runt i naturens kretslopp om och om igen.' },
        // [BILD A3: atomerna före och efter förbränningen, numrerade steg]
        { typ: 'figur', namn: 'bild', bild: 'img/m1-a3.svg', bredd: 440, hojd: 248, beskrivning: 'Två rutor. Före: en bit ved med kol-, väte- och syreatomer och tre askkorn, samt två par av syreatomer från luften. Efter: två grupper koldioxid, två grupper vatten och tre askkorn. En pil märkt förbränning med gula linjer för ljus och värme går mellan rutorna. Under båda rutorna står samma antal: kol 2, väte 4, syre 6, askkorn 3.', bildtext: 'Vid förbränningen sätts atomerna ihop på nya sätt. Det finns lika många atomer av varje slag före som efter, så massan är densamma.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Materia är allt som har massa och tar plats. Den är uppbyggd av mycket små partiklar, atomer.',
          'Energi är det som behövs för att något ska hända eller förändras. Den finns i flera former: rörelseenergi, lägesenergi, värmeenergi, strålningsenergi, elektrisk energi och kemisk energi.',
          'Energiprincipen: energi kan varken skapas eller förstöras, bara omvandlas. När vi säger att energin tar slut har den spridits ut, oftast som värme.',
          'Materiaprincipen: vid en kemisk reaktion försvinner inga atomer och inga nya bildas. De sätts bara ihop på nya sätt, och massan är lika stor före och efter.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
