/* 📕 FÖRDJUPNING – ur doc/leveranser/hallbar-utveckling/Kap4-D4-A-Vaxthuseffekten-och-klimatet-alla-nivaer-v3.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Energibalansen är en modell med fler detaljer' },
        { typ: 'text', text: 'Standardtexten förklarar växthuseffekten med jordens energibalans. Här går vi ett steg längre: varför bara vissa gaser fångar värmestrålning, varför uppvärmningen inte slutar samma dag som utsläppen slutar öka, och varför det spelar roll hur vätgasen tillverkas.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'varför koldioxid, vattenånga och metan är växthusgaser men inte kvävgas och syrgas',
          'varför haven gör att uppvärmningen släpar efter',
          'skillnaden mellan *grå vätgas*, *blå vätgas* och *grön vätgas*'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'molekylerna', titel: 'Molekylens byggnad avgör om den fångar värmestrålning',
      block: [
        { typ: 'rubrik', text: 'Molekyler vibrerar' },
        { typ: 'text', text: 'Atomerna i en molekyl sitter inte stilla. Bindningarna kan sträckas och böjas, ungefär som om atomerna satt ihop med fjädrar. Värmestrålning har just den energi som behövs för att få molekyler att vibrera kraftigare. En molekyl kan ta upp värmestrålning om laddningen i molekylen fördelas ojämnt när den vibrerar.' },
        { typ: 'rubrik', text: 'Två lika atomer fångar ingen värmestrålning' },
        { typ: 'text', text: 'En kvävemolekyl består av två likadana atomer. Hur mycket den än vibrerar är laddningen jämnt fördelad, och därför kan den inte ta upp värmestrålning. Samma sak gäller syrgas. I Materia läste du om polära och opolära molekyler. En koldioxidmolekyl är rak och opolär när den är i vila, men när den böjer sig blir laddningen ojämnt fördelad för ett ögonblick. Därför kan koldioxid ta upp värmestrålning. Vattenånga, metan och lustgas består också av olika atomslag och fångar värmestrålning på samma sätt.' },
        { typ: 'text', text: 'Det är alltså inte mängden energi i ett ämne som gör det till en växthusgas, utan hur molekylen är byggd och kan röra sig.' }
      ]
    },
    {
      id: 'fordrojning', titel: 'Uppvärmningen släpar efter',
      block: [
        { typ: 'rubrik', text: 'Haven tar upp det mesta av energin' },
        { typ: 'text', text: 'Omkring 90 procent av den energi som har samlats på jorden de senaste årtiondena har hamnat i haven. Vatten behöver mycket energi för att bli varmare, och det djupa havet blandas bara långsamt med ytvattnet. Därför stiger temperaturen i luften långsammare än den annars skulle ha gjort.' },
        { typ: 'rubrik', text: 'Den nya balansen ligger längre fram' },
        { typ: 'text', text: 'Det betyder också att jorden inte har nått sin nya energibalans än. Om halten växthusgaser slutade öka i dag skulle temperaturen ändå fortsätta att stiga en tid, eftersom haven fortsätter att värmas. Havsnivån fortsätter att stiga ännu längre, i hundratals år, eftersom det tar lång tid för värmen att nå djupen och för de stora isarna att smälta. Det är principen om tid från De sex principerna: en följd kan komma långt efter orsaken.' }
      ]
    },
    {
      id: 'vatgas', titel: 'Vätgasens klimatpåverkan beror på hur den tillverkas',
      block: [
        { typ: 'rubrik', text: 'Grå, blå och grön vätgas' },
        { typ: 'text', text: 'Vätgas finns nästan inte fri i naturen, så den måste tillverkas. Vätgas som tillverkas av fossilgas kallas *grå vätgas*. Då bildas koldioxid som släpps ut i luften. Om koldioxiden i stället fångas in och lagras med CCS kallas vätgasen *blå vätgas*. Vätgas som tillverkas med elektrolys av vatten och förnybar el kallas *grön vätgas*. Det mesta av världens vätgas är i dag grå.' },
        { typ: 'rubrik', text: 'Vätgas kan ersätta kol i industrin' },
        { typ: 'text', text: 'Vätgas kan också användas i industrin. När järn framställs ur järnmalm används i dag kol för att ta bort syret ur malmen, och då bildas mycket koldioxid. I Norrbotten prövas att använda vätgas i stället. Då bildas vatten i stället för koldioxid. Om vätgasen är grön kan stålet tillverkas med mycket små utsläpp. Det visar att en åtgärd mot växthuseffekten kan finnas långt från bilar och skorstenar.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten beskriver jordens energibalans och hur fler växthusgaser rubbar den. Det stämmer. Fördjupningen förklarar varför just vissa molekyler fångar värmestrålning, att haven gör att den nya balansen ligger längre fram, och att en lösning som vätgas bara är så bra som sättet den tillverkas på.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En molekyl kan ta upp värmestrålning om laddningen fördelas ojämnt när den vibrerar. Därför är koldioxid, vattenånga, metan och lustgas växthusgaser, men inte kvävgas och syrgas.',
          'Omkring 90 procent av den extra energin har hamnat i haven. Därför släpar uppvärmningen efter, och den fortsätter en tid även om halten växthusgaser slutar öka.',
          'Grå vätgas tillverkas av fossilgas, blå vätgas likadant men med CCS, och grön vätgas med elektrolys och förnybar el.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
