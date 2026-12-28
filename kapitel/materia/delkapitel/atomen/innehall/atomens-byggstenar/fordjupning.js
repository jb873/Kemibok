/* 📕 FÖRDJUPNING – ur doc/leveranser/atomen/Kap1-D2-A-Atomens-byggstenar-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Atomen är inte så enkel som tre sorters partiklar' },
        { typ: 'text', text: 'Standardtexten beskriver atomen med tre sorters partiklar och en kraft som håller ihop kärnan. Här ser vi närmare på den kraften, på vad protoner och neutroner själva består av, och på hur forskarna steg för steg kom fram till den bild av atomen som du har lärt dig.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad *den starka kärnkraften|stark kärnkraft* är och varför tunga atomslag har fler neutroner än protoner',
          'att protoner och neutroner består av *kvarkar|kvark*',
          'hur atommodellen har förändrats från Dalton till Bohr'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'karnkraften', titel: 'Varför faller inte kärnan isär?',
      block: [
        { typ: 'rubrik', text: 'Kärnkraften är stark men når inte långt' },
        { typ: 'text', text: 'På standardnivån sa vi att det finns en stark kraft inne i kärnan. Det stämmer, och nu ska vi titta närmare på vad den kraften faktiskt är.' },
        { typ: 'text', text: 'Den heter *den starka kärnkraften|stark kärnkraft*. Den verkar mellan alla partiklar inne i kärnan — protoner såväl som neutroner — och den är ungefär hundra gånger starkare än den elektriska repulsionen mellan protonerna. Men den har en avgörande begränsning: den når nästan ingenting. Utanför ett avstånd på några få kärndiametrar finns den i praktiken inte alls.' },
        { typ: 'text', text: 'Det ger en balans mellan två krafter med helt olika räckvidd. Den elektriska repulsionen verkar över hela kärnan, och varje proton känner av alla andra protoner. Kärnkraften verkar bara mellan närmaste grannar. I en liten kärna vinner kärnkraften lätt, eftersom alla partiklar är grannar med varandra. Men ju större kärnan blir, desto fler protoner ska repellera varandra på avstånd, medan kärnkraften fortfarande bara håller ihop det som råkar ligga nära.' },
        { typ: 'rubrik', text: 'Tunga kärnor behöver fler neutroner' },
        { typ: 'text', text: 'Det förklarar något som standardtexten inte tog upp: varför tunga atomslag har fler neutroner än protoner. Neutronerna bidrar till kärnkraften utan att öka repulsionen, och ju större massa kärnan har, desto fler behövs för att kompensera. Helium har två protoner och två neutroner — lika många av varje. Bly har 82 protoner och omkring 126 neutroner, alltså betydligt fler neutroner än protoner.' },
        { typ: 'text', text: 'Till slut räcker inte ens det. Hos atomslagen med störst massa finns ingen kombination av protoner och neutroner som är stabil, och kärnan faller sönder av sig själv. De ämnena kallas *radioaktiva|radioaktiv*. Uran och plutonium är exempel. Det som händer är alltså inte något mystiskt — det är samma balans mellan två krafter, där repulsionen till slut vinner.' },
        { typ: 'rubrik', text: 'Neutronerna hjälper till på ett bestämt sätt' },
        { typ: 'text', text: 'Standardtexten sa att neutronerna hjälper till. Det är sant men vagt. Det som faktiskt sker är att neutronerna bidrar till en kraft som håller ihop kärnan, utan att lägga till någon laddning som vill slita isär den. Den enklare bilden var inte fel — den var bara inte tillräckligt precis för att förklara varför bly behöver fler neutroner än helium.' }
      ]
    },
    {
      id: 'kvarkar', titel: 'Protoner och neutroner består av kvarkar',
      block: [
        { typ: 'rubrik', text: 'Bara elektronen är en verklig elementarpartikel' },
        { typ: 'text', text: 'Standardtexten kallar protoner, neutroner och elektroner för elementarpartiklar. Så gör de flesta läroböcker, men det stämmer bara för elektronen. En elementarpartikel är en partikel som, så vitt vi vet, inte består av något mindre. Elektronen är en sådan. Protoner och neutroner är det inte.' },
        { typ: 'text', text: 'Protonen och neutronen består var och en av tre mindre partiklar som kallas *kvarkar|kvark*. De vanliga kvarkarna finns i två sorter: uppkvarkar och nedkvarkar. En proton består av två uppkvarkar och en nedkvark. En neutron består av en uppkvark och två nedkvarkar.' },
        { typ: 'rubrik', text: 'Kvarkarnas laddningar förklarar protonens och neutronens' },
        { typ: 'text', text: 'Kvarkarna har laddningar som är bråkdelar. En uppkvark har laddningen +2/3, och en nedkvark har laddningen −1/3. I protonen blir det 2/3 + 2/3 − 1/3 = +1. I neutronen blir det 2/3 − 1/3 − 1/3 = 0. Det är därför protonen är positiv och neutronen neutral.' },
        { typ: 'text', text: 'Det är den starka kraften mellan kvarkarna som håller ihop dem inne i protonen och neutronen, och det är en rest av samma kraft som håller ihop kärnan. Ingen har någonsin lyckats få loss en ensam kvark.' },
        { typ: 'rubrik', text: 'Ordet elementarpartikel används på två sätt' },
        { typ: 'text', text: 'När skolans kemi kallar protonen en elementarpartikel betyder det att den är en av atomens grundläggande byggstenar, och det räcker för all kemi. Kemiska reaktioner påverkar aldrig kärnan, och ännu mindre kvarkarna. Kvarkarna behövs först när man vill förklara vad som händer inne i kärnan.' }
      ]
    },
    {
      id: 'atommodellerna', titel: 'Atommodellen har växt fram steg för steg',
      block: [
        { typ: 'rubrik', text: 'Dalton: atomer är odelbara kulor' },
        { typ: 'text', text: 'I början av 1800-talet föreslog den engelske kemisten John Dalton att varje grundämne består av egna, odelbara atomer, och att atomerna i en förening sitter ihop i bestämda antal. Hans atomer var massiva kulor utan inre delar. Modellen förklarade varför ämnen alltid reagerar i bestämda proportioner.' },
        { typ: 'rubrik', text: 'Thomson: atomen har elektroner' },
        { typ: 'text', text: 'År 1897 upptäckte den brittiske fysikern J. J. Thomson elektronen, en negativ partikel med mycket mindre massa än den minsta atomen. Atomen kunde alltså inte vara odelbar. Thomson föreslog att atomen var en positiv massa med elektronerna utspridda i sig, som russin i en bulle. Modellen kallas därför ofta russinbullemodellen.' },
        { typ: 'rubrik', text: 'Rutherford: atomen har en liten kärna' },
        { typ: 'text', text: 'Kring år 1910 sköt Ernest Rutherfords medarbetare små positiva partiklar mot en tunn guldfolie. Rutherford var född i Nya Zeeland och arbetade i England. De flesta åkte rakt igenom, men några studsade tillbaka. År 1911 visade Rutherford att det bara gick att förklara om nästan all massa och all positiv laddning satt samlad i en mycket liten kärna, och resten av atomen var tom. Det är där bilden med ärtan kommer ifrån.' },
        { typ: 'rubrik', text: 'Bohr och Chadwick: skal och neutroner' },
        { typ: 'text', text: 'År 1913 föreslog den danske fysikern Niels Bohr att elektronerna bara kan finnas på vissa bestämda avstånd, eller energinivåer, från kärnan. Det är grunden till skalmodellen i nästa text. År 1932 upptäckte James Chadwick neutronen, och då var atomens tre byggstenar kända.' },
        { typ: 'rubrik', text: 'Varje modell var rätt för sin tid' },
        { typ: 'text', text: 'Ingen av modellerna var meningslös. Var och en förklarade det man kunde mäta, och var och en ersattes när nya försök visade något den inte kunde förklara. Så arbetar naturvetenskapen. Inte heller Bohrs modell är slutet. I nästa text får du se att elektronerna i själva verket inte rör sig i banor alls.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Den starka kärnkraften håller ihop kärnan. Den är starkare än repulsionen mellan protonerna men når bara korta avstånd. Därför behöver kärnor med stor massa fler neutroner, och de med störst massa är radioaktiva.',
          'Bara elektronen är en elementarpartikel i strikt mening. Protoner och neutroner består av kvarkar, vars laddningar ger protonen +1 och neutronen 0.',
          'Atommodellen växte fram steg för steg: Dalton (odelbara atomer), Thomson (elektronen, russinbullen), Rutherford (kärnan), Bohr (bestämda energinivåer) och Chadwick (neutronen).'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
