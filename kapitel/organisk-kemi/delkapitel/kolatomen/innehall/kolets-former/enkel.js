/* 📗 ENKEL – ur doc/leveranser/kolatomen/Kap2-D1-B-Kolets-former-alla-nivaer-v4.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Samma atomer kan ordnas på olika sätt' },
        { typ: 'text', text: 'En diamant i en ring och stiftet i en blyertspenna ser helt olika ut. Ändå består båda av samma sak: bara kolatomer. Skillnaden ligger i hur atomerna sitter ihop.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'varför diamant och grafit har så olika egenskaper fast de är samma grundämne',
          'hur mönstret förklarar att diamant är hårt och att grafit är mjukt och leder ström',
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
        { typ: 'rubrik', text: 'Ett grundämne kan finnas i flera olika former' },
        { typ: 'text', text: 'Vanligtvis tänker man sig att ett grundämne är en enda sak. Järn är järn, syre är syre.' },
        { typ: 'text', text: 'Men det stämmer inte alltid. Ibland kan atomerna av samma grundämne sitta ihop på flera olika sätt. Då bildas flera olika ämnen, fast alla består av exakt samma sorts atomer.' },
        { typ: 'text', text: 'Kol är det tydligaste exemplet. Rent kol kan finnas som diamant, som grafit, som grafen och som fullerener.' },
        { typ: 'rubrik', text: 'Diamant och grafit är varandras motsatser' },
        { typ: 'text', text: 'Diamant är genomskinligt. Det är det hårdaste ämnet i naturen. Det leder inte elektrisk ström.' },
        { typ: 'text', text: 'Grafit är mörkt och matt. Det är så mjukt att det lossnar om man drar det mot ett papper. Det leder elektrisk ström.' },
        { typ: 'text', text: 'Två ämnen kan knappast vara mer olika. Ändå innehåller båda bara kolatomer, och ingenting annat.' },
        { typ: 'rubrik', text: 'Skillnaden sitter inte i atomerna' },
        { typ: 'text', text: 'Här är det lätt att tänka fel. Man kan tro att det måste vara något särskilt med kolatomerna i en diamant, att de på något sätt är finare eller hårdare.' },
        { typ: 'text', text: 'Så är det inte. En kolatom i en diamant är exakt likadan som en kolatom i ett blyertsstift. Det går inte att se någon skillnad på dem.' },
        { typ: 'rubrik', text: 'Det är mönstret som avgör' },
        { typ: 'text', text: 'Skillnaden ligger i hur atomerna sitter ihop. Samma byggstenar kan sättas samman på olika sätt, och då får man material med helt olika egenskaper.' },
        { typ: 'text', text: 'Tänk på legobitar. Samma låda kan bli ett torn eller en platt platta. Bitarna är desamma, men det du byggt är inte det.' },
        { typ: 'text', text: 'Det här är en av kemins viktigaste tankar: ett ämnes egenskaper beror både på vilka atomer det innehåller och på hur atomerna är bundna till varandra.' }
      ]
    },
    {
      id: 'diamant-grafit', titel: 'Diamant är hårt och grafit är mjukt av samma skäl: bindningarnas mönster',
      block: [
        { typ: 'rubrik', text: 'I diamant binder varje kolatom till fyra andra' },
        { typ: 'text', text: 'I en diamant sitter varje kolatom ihop med fyra andra kolatomer. Bindningarna går åt fyra olika håll i rummet, ungefär som strålar från en mittpunkt.' },
        { typ: 'text', text: 'Nästa kolatom binder på samma sätt till fyra nya. Och nästa. Så fortsätter det genom hela kristallen.' },
        { typ: 'text', text: 'Resultatet är ett enda stort nätverk. Man kan säga att hela diamanten är en enda molekyl.' },
        // [BILD A5: befintlig k1-a5, Diamant och grafit, oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k1-a5.svg', bredd: 820, hojd: 420, beskrivning: 'Till vänster diamantens nätverk där varje kolatom binder åt fyra håll. Till höger grafitens skikt av sexkantiga ringar med prickade linjer mellan skikten som visar svaga krafter.', bildtext: 'Samma sorts atomer, två helt olika mönster. Det är mönstret som gör diamanten hård och grafiten mjuk.' },
        { typ: 'rubrik', text: 'Därför är diamant så hårt' },
        { typ: 'text', text: 'För att repa eller bryta en diamant räcker det inte att lossa på några få atomer. Man måste bryta ett stort antal starka bindningar samtidigt, och bindningarna håller åt alla håll.' },
        { typ: 'text', text: 'Det finns ingen svag riktning att attackera. Därför är diamant det hårdaste ämnet i naturen.' },
        { typ: 'text', text: 'Hårdheten är användbar. Diamanter sitter i borrkronor och i verktyg som skär i glas och sten. Slipade diamanter används också i smycken.' },
        { typ: 'text', text: 'Diamanter behöver inte komma ur marken. De går att tillverka, bland annat genom att kol utsätts för mycket högt tryck och hög temperatur.' },
        { typ: 'rubrik', text: 'I grafit binder varje kolatom till bara tre andra' },
        { typ: 'text', text: 'I grafit sitter varje kolatom ihop med tre andra kolatomer i stället för fyra. De bildar sexkantiga ringar som ligger sida vid sida, som ett platt nät.' },
        { typ: 'text', text: 'Näten ligger staplade ovanpå varandra i tunna skikt.' },
        { typ: 'rubrik', text: 'Därför är grafit mjukt' },
        { typ: 'text', text: 'Inne i ett skikt är bindningarna starka. Men mellan skikten är krafterna svaga.' },
        { typ: 'text', text: 'Det betyder att skikten kan glida över varandra, ungefär som korten i en kortlek. Ett skikt kan också lossna helt.' },
        { typ: 'text', text: 'Det är precis det som händer i en blyertspenna. Stiftet är grafit. När du drar det mot pappret lossnar skikt som blir kvar som ett mörkt streck. Därför används grafit också som smörjmedel i lås.' },
        { typ: 'rubrik', text: 'Därför leder grafit ström' },
        { typ: 'text', text: 'Så här blir det med kolatomens fyra elektroner i grafit:' },
        { typ: 'numrerad', punkter: [
          'Kolatomen har fyra elektroner som den kan binda med.',
          'I grafit binder den bara till tre grannar. Tre elektroner går åt.',
          'Den fjärde elektronen blir över.',
          'De överblivna elektronerna kan röra sig längs skiktet, som de fria elektronerna i en metall.',
          'Därför leder grafit ström. I diamant används alla fyra elektronerna, och diamant leder inte ström.'
        ] },
        { typ: 'text', text: 'Grafit används därför i batterier.' },
        { typ: 'rubrik', text: 'Samma atomer kan bilda olika mönster' },
        { typ: 'text', text: 'Det är alltså samma kolatomer i båda materialen. I diamant bildar de ett starkt nätverk åt alla håll. I grafit bildar de starka skikt som hålls ihop svagt.' }
      ]
    },
    {
      id: 'ovriga', titel: 'Amorft kol, fullerener och grafen är kolets övriga former',
      block: [
        { typ: 'rubrik', text: 'Amorft kol har inget regelbundet mönster' },
        { typ: 'text', text: 'Diamant och grafit har båda ett tydligt mönster som upprepas.' },
        { typ: 'text', text: 'Men kol kan också finnas utan något sådant mönster. Då kallas det *amorft kol*. Ordet amorf betyder ungefär formlös.' },
        { typ: 'text', text: 'Sot och träkol innehåller mycket amorft kol. Där finns små områden som liknar grafit, men de ligger huller om buller och bildar ingen stor sammanhängande kristall.' },
        { typ: 'rubrik', text: 'Aktivt kol är fullt av hålrum' },
        { typ: 'text', text: 'Om man behandlar träkol på rätt sätt blir det fullt av små hålrum och kanaler. Då kallas det *aktivt kol*.' },
        { typ: 'text', text: 'Hålrummen gör att materialet får en väldigt stor yta. Ett enda gram aktivt kol kan ha lika stor yta som några tennisbanor, eftersom ytan finns inuti alla små hål.' },
        // [BILD A6: befintlig k1-a6, Aktivt kol (AI-bild), befintlig bildtext Enkel]
        { typ: 'figur', namn: 'bild', bild: 'img/k1-a6.webp', bredd: 1240, hojd: 1191, beskrivning: 'Ett stycke träkol i genomskärning, fullt av porer och kanaler. I några av porerna ligger små röda partiklar.', bildtext: 'Aktivt kol är fullt av små hålrum. Ämnen som passerar fastnar på ytan inne i hålrummen.' },
        { typ: 'text', text: 'Ämnen som passerar förbi fastnar på den ytan. Det gör aktivt kol användbart. Det sitter i filter i gasmasker, och används inom sjukvården vid vissa förgiftningar, där det binder giftet i magen innan kroppen hinner ta upp det.' },
        { typ: 'rubrik', text: 'Fullerener är burar av kolatomer' },
        { typ: 'text', text: 'I en *fulleren* sitter kolatomerna ihop i en sluten form, som ett skal utan innehåll.' },
        { typ: 'text', text: 'Den mest kända fullerenen består av 60 kolatomer och skrivs \\(\\ce{C60}\\)⁠. Den är byggd av femkantiga och sexkantiga ringar och ser nästan ut som en liten fotboll. Små mängder fullerener bildas när ved brinner.' },
        { typ: 'text', text: 'Kolatomer kan också bilda långa rör, *nanorör*. De är mycket starka för sin storlek, och många av dem leder elektrisk ström. De används bland annat i batterier.' },
        { typ: 'rubrik', text: 'Grafen är ett enda skikt grafit' },
        { typ: 'text', text: 'Grafit består av skikt som ligger på varandra. Om man tar loss ett enda av de skikten får man *grafen*.' },
        { typ: 'text', text: 'Grafen är alltså ett nät av sexkantiga ringar som bara är en atom tjockt. Tunnare än så kan ett material inte bli.' },
        { typ: 'text', text: 'Trots att det är så tunt är grafen mycket starkt. Ett felfritt skikt är ungefär 200 gånger starkare än ett lika tunt skikt stål. Det är dessutom nästan genomskinligt och går att böja, och det leder både ström och värme mycket bra.' },
        // [BILD A7: befintlig k1-a7, Fulleren, nanorör och grafen, oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k1-a7.svg', bredd: 800, hojd: 330, beskrivning: 'Tre former av kol. En klotformad bur av fem- och sexkanter märkt C₆₀, ett rör av sexkantigt nät, och ett plant ark av sexkanter märkt ett atomlager tjockt.', bildtext: 'Tre former av rent kol som upptäckts sent. Alla består bara av kolatomer.' },
        { typ: 'rubrik', text: 'Nanoteknik handlar om mycket små saker' },
        { typ: 'text', text: 'Fullerener, nanorör och grafen kallas nanomaterial. *Nanoteknik* betyder att man tillverkar och använder material som är lika små som atomer och molekyler. En nanometer är en miljondels millimeter.' },
        { typ: 'text', text: 'Nanomaterial finns redan i batterier, i lätta och starka cykelramar och i solkräm. Men de små partiklarna kan också komma in i kroppen, till exempel när man andas. Man vet inte säkert hur de påverkar hälsan på lång sikt.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: diamant och grafit är båda rent kol, och det är mönstret som gör diamanten hård och grafiten mjuk.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Rent kol kan finnas som diamant, grafit, amorft kol, fullerener och grafen.',
          'Skillnaden ligger i hur kolatomerna sitter ihop, inte i atomerna.',
          'Diamant är ett nätverk åt alla håll. Det är det hårdaste ämnet i naturen.',
          'Grafit är skikt som glider. En elektron per atom blir över, och därför leder grafit ström.',
          'Aktivt kol har en mycket stor yta. Fullerener, nanorör och grafen är nanomaterial.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
