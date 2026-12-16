/* 📘 STANDARD – ur doc/leveranser/kolatomen/Kap2-D1-B-Kolets-former-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Samma atomer kan ordnas på olika sätt' },
        { typ: 'text', text: 'När atomer av olika grundämnen binds samman kan nya ämnen med nya egenskaper bildas. Men även atomer av samma grundämne kan ibland ordnas på olika sätt och på så sätt bilda ämnen med helt olika egenskaper. Kol är ett tydligt exempel på detta.' },
        { typ: 'text', text: 'Rent kol kan bland annat förekomma som diamant, grafit, grafen och fullerener. Alla består enbart av kolatomer. Det som skiljer dem åt är alltså inte vilka atomer de innehåller, utan hur kolatomerna är bundna till varandra och hur de är ordnade.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad *allotroper|allotrop* är, och varför diamant och grafit har så olika egenskaper',
          'hur bindningarnas mönster förklarar att diamant är hårt och att grafit är mjukt och leder ström',
          'vad amorft kol, aktivt kol, fullerener, nanorör och grafen är, och vad *nanoteknik* handlar om'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'former', titel: 'Rent kol finns i flera former med olika egenskaper',
      block: [
        { typ: 'rubrik', text: 'Samma grundämne kan förekomma i flera former' },
        { typ: 'text', text: 'När samma grundämne kan förekomma i flera olika former brukar formerna kallas *allotroper|allotrop*. Diamant och grafit är två av kolets mest välkända allotroper. Kol har fler allotroper än de flesta andra grundämnen.' },
        { typ: 'rubrik', text: 'Diamant och grafit har helt olika egenskaper' },
        { typ: 'text', text: 'Både diamant och grafit består enbart av kolatomer, men deras egenskaper är mycket olika. Diamant är genomskinligt, hårt och leder inte ström. Grafit är mörkt, mjukt, leder ström och går lätt att gnida av mot ett papper.' },
        { typ: 'text', text: 'Det finns inget i atomerna som förklarar skillnaden. En kolatom i en diamant är exakt likadan som en kolatom i grafit.' },
        { typ: 'rubrik', text: 'Det är ordningen mellan atomerna som avgör' },
        { typ: 'text', text: 'Förklaringen finns i hur kolatomerna sitter ihop. Ett ämnes egenskaper bestäms alltså inte bara av vilka atomslag som ingår, utan också av hur atomerna är bundna och ordnade.' },
        { typ: 'text', text: 'Detta är en viktig princip inom kemin, och den gäller långt utanför kolets värld. Samma slags byggstenar kan ge mycket olika material om de sätts samman på olika sätt. Det är också skälet till att kemister ritar strukturformler och inte nöjer sig med summaformler.' }
      ]
    },
    {
      id: 'diamant-grafit', titel: 'Diamant är hårt och grafit är mjukt av samma skäl: bindningarnas mönster',
      block: [
        { typ: 'rubrik', text: 'I diamant binder varje kolatom till fyra andra' },
        { typ: 'text', text: 'I diamant binder varje kolatom till fyra andra kolatomer. Bindningarna går åt olika håll och bildar ett stort tredimensionellt nätverk. Hela diamantkristallen kan ses som en enda sammanhängande struktur av starka kovalenta bindningar.' },
        { typ: 'text', text: 'För att repa eller deformera diamanten måste många av dessa bindningar brytas. Därför är diamant det hårdaste ämnet i naturen. Just hårdheten används: diamanter sitter i borrkronor och i verktyg för att skära glas och sten. Slipade diamanter används också i smycken. Diamanter kan dessutom tillverkas på konstgjord väg, bland annat genom att kol utsätts för mycket högt tryck och hög temperatur.' },
        // [BILD A5: befintlig k1-a5, Diamant och grafit, oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k1-a5.svg', bredd: 820, hojd: 400, beskrivning: 'Till vänster diamantens nätverk där varje kolatom binder åt fyra håll. Till höger grafitens skikt av sexkantiga ringar med prickade linjer mellan skikten som visar svaga krafter.', bildtext: 'I diamant går bindningarna åt alla håll. I grafit är de starka inom skiktet men svaga mellan skikten.' },
        { typ: 'rubrik', text: 'I grafit binder varje kolatom till tre andra' },
        { typ: 'text', text: 'I grafit binder varje kolatom till tre andra kolatomer och bildar platta nätverk av sexkantiga ringar. Nätverken ligger ovanpå varandra som tunna skikt.' },
        { typ: 'text', text: 'Inne i varje skikt är bindningarna starka. Mellan skikten är krafterna däremot mycket svagare. Skikten kan därför glida över varandra och lossna lätt. Det är den egenskapen man använder i blyertspennan: stiftet består av grafit, och när det dras mot papperet lossnar skikt som blir kvar som ett mörkt streck. Av samma skäl används grafitpulver som smörjmedel i lås och maskiner.' },
        { typ: 'rubrik', text: 'Grafit leder ström eftersom en elektron per atom blir över' },
        { typ: 'text', text: 'En kolatom har fyra valenselektroner. I diamant används alla fyra till bindningar, och ingen elektron kan röra sig fritt. Därför leder diamant inte ström. I grafit används bara tre till bindningarna mot grannarna. Den fjärde elektronen blir över och kan röra sig längs skiktet, ungefär som de fria elektronerna i en metall. Därför leder grafit elektrisk ström. Det används i elektroder och i batterier, till exempel i den ena polen i ett litiumjonbatteri.' },
        { typ: 'rubrik', text: 'Skillnaden ligger i mönstret, inte i atomerna' },
        { typ: 'text', text: 'Det är samma kolatomer i båda materialen. I diamant bildar de ett starkt nätverk i alla riktningar. I grafit bildar de starka skikt som hålls samman svagt med varandra.' }
      ]
    },
    {
      id: 'ovriga', titel: 'Amorft kol, fullerener och grafen är kolets övriga former',
      block: [
        { typ: 'rubrik', text: 'Amorft kol saknar regelbunden struktur' },
        { typ: 'text', text: 'En form av kol kallas *amorft kol*. Ordet amorf betyder att materialet saknar ett regelbundet mönster över längre avstånd. Sot och träkol innehåller stora mängder sådant kol. Strukturen kan innehålla små områden som liknar grafit, men de ligger oregelbundet och bildar ingen stor kristall.' },
        { typ: 'rubrik', text: 'Aktivt kol har en mycket stor yta' },
        { typ: 'text', text: 'Behandlas träkol så att det blir fullt av porer får man *aktivt kol*. Porerna gör att materialet får en enorm yta i förhållande till sin massa, ofta flera hundra kvadratmeter per gram. Ämnen som passerar fastnar på den ytan. Därför används aktivt kol i filter i gasmasker, och inom sjukvården vid vissa förgiftningar, där det binder giftet i magen innan kroppen hinner ta upp det.' },
        // [BILD A6: befintlig k1-a6, Aktivt kol (AI-bild). Bildtext Standard ändras till ”Porerna ger aktivt kol en mycket stor yta i förhållande till massan, och det är på ytan ämnena fastnar.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k1-a6.webp', bredd: 1240, hojd: 1191, beskrivning: 'Ett stycke träkol i genomskärning, fullt av porer och kanaler. I några av porerna ligger små röda partiklar.', bildtext: 'Porerna ger aktivt kol en mycket stor yta i förhållande till massan, och det är på ytan ämnena fastnar.' },
        { typ: 'rubrik', text: 'Fullerener är slutna burar av kolatomer' },
        { typ: 'text', text: 'I *fullerener|fulleren* sitter kolatomerna ihop i slutna strukturer. Det mest kända exemplet består av 60 kolatomer, \\(\\ce{C60}\\), och har formen av en nästan klotformad bur av femkantiga och sexkantiga ringar, ungefär som en fotboll. Fullerener bildas i små mängder när ved och olja brinner, och de kan tillverkas av grafit. Än så länge används de mest i forskning. Kolatomer kan också bilda långa *nanorör*, som är mycket starka i förhållande till sin massa. Många nanorör leder ström, och de används bland annat i batterier och i starka, lätta material.' },
        { typ: 'rubrik', text: 'Grafen är ett enda skikt grafit' },
        { typ: 'text', text: '*Grafen* är ett enda lager av grafit: ett nät av sexkantiga ringar som bara är en atom tjockt. Ett felfritt skikt grafen är omkring 200 gånger starkare än ett lika tunt skikt stål. Det är dessutom nästan genomskinligt och böjligt, och leder både ström och värme mycket bra.' },
        // [BILD A7: befintlig k1-a7, Fulleren, nanorör och grafen, oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k1-a7.svg', bredd: 800, hojd: 320, beskrivning: 'Tre former av kol. En klotformad bur av fem- och sexkanter märkt C₆₀, ett rör av sexkantigt nät, och ett plant ark av sexkanter märkt ett atomlager tjockt.', bildtext: 'Fullerenens bur, nanorörets cylinder och grafenets enda skikt är tre sätt att ordna sexkantiga nät av kolatomer.' },
        { typ: 'rubrik', text: 'Nanoteknik arbetar med material i atomernas storlek' },
        { typ: 'text', text: 'Fullerener, nanorör och grafen är exempel på nanomaterial. *Nanoteknik* handlar om att tillverka och använda material som är byggda i atomernas och molekylernas storlek. En nanometer är en miljondels millimeter, och en kolatom är drygt en tiondels nanometer. I så små material får ämnen nya egenskaper, eftersom nästan alla atomer sitter vid ytan. Nanomaterial används redan i batterier, i starka och lätta sportredskap och i solkräm. Men de mycket små partiklarna kan också ta sig in i kroppen, till exempel genom lungorna, och man vet ännu inte säkert hur de påverkar hälsan och miljön på lång sikt.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Rent kol finns i flera former, allotroper: diamant, grafit, amorft kol, fullerener och grafen. Alla består bara av kolatomer.',
          'Egenskaperna beror på hur atomerna är bundna och ordnade, inte bara på vilka atomer som ingår.',
          'I diamant binder varje kolatom till fyra andra i ett nätverk åt alla håll. Därför är diamant det hårdaste ämnet i naturen och leder inte ström.',
          'I grafit binder varje kolatom till tre andra i skikt som glider lätt. Den fjärde elektronen kan röra sig längs skiktet, och därför leder grafit ström.',
          'Aktivt kol har en mycket stor yta som ämnen fastnar på. Fullerener, nanorör och grafen är nanomaterial. Nanoteknik ger nya material men också frågor om hälsa och miljö.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
