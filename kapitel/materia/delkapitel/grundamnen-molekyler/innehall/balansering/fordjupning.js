/* 📕 FÖRDJUPNING – ur doc/leveranser/grundamnen-molekyler/Kap1-D3-D-Balansering-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En förbränning är en reaktion med syrgas' },
        { typ: 'text', text: 'Metan som brinner är en förbränning: ett ämne reagerar med syrgas, och värme och ljus avges. Standardtexten visade hur formeln balanseras. Här ser vi vad som krävs för att en förbränning ska starta, vad det egentligen är som brinner, och varför en brand ibland kan bli en explosion.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vilka tre saker som behövs för att något ska brinna, och hur man släcker en brand',
          'att det är gaser som brinner',
          'vad *flampunkt* och *antändningstemperatur* är',
          'varför finfördelat bränsle kan explodera'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'brandtriangeln', titel: 'Det krävs tre saker för att något ska brinna',
      block: [
        { typ: 'rubrik', text: 'Bränsle, syrgas och värme' },
        { typ: 'text', text: 'För att något ska brinna krävs tre saker samtidigt: något som kan brinna, ett bränsle, tillräckligt med syrgas och tillräckligt hög temperatur. De tre brukar ritas som hörnen i en triangel, *brandtriangeln*. Om ett av hörnen tas bort slocknar branden.' },
        { typ: 'rubrik', text: 'Så släcker man en brand' },
        { typ: 'text', text: 'Alla sätt att släcka en brand tar bort ett hörn i triangeln. Vatten kyler, så att temperaturen blir för låg. En brandfilt eller ett lock kväver, så att syrgasen inte når fram. Att stänga av gasen till en spis tar bort bränslet.' },
        { typ: 'text', text: 'Brinnande fett i en kastrull får aldrig släckas med vatten. Vattnet sjunker ner i det heta fettet och blir genast ånga. Ångan slungar upp brinnande fett i luften, och branden blir mycket större. Brinnande fett kvävs med ett lock eller en brandfilt.' }
      ]
    },
    {
      id: 'gaserna', titel: 'Det är gaserna som brinner',
      block: [
        { typ: 'rubrik', text: 'Ved och stearin brinner som gas' },
        { typ: 'text', text: 'Ett vedträ brinner inte som fast trä. När träet värms upp sönderdelas det och avger brännbara gaser, och det är gaserna som brinner med lågor. Ett stearinljus fungerar på samma sätt. Värmen från lågan smälter stearinet, vekens trådar suger upp det, och värmen förvandlar det till gas som brinner. Släcker du ett ljus syns den gasen som en vit rök. Håller du en tändsticka i röken kan ljuset tändas igen.' },
        { typ: 'rubrik', text: 'Flampunkt och antändningstemperatur' },
        { typ: 'text', text: 'En brännbar vätska kan bara börja brinna om den avger tillräckligt med gas. *Flampunkten* är den lägsta temperatur där en vätska avger så mycket gas att gasen kan tändas av en låga eller gnista. Bensin har flampunkt långt under noll, och därför är bensin farlig även en kall vinterdag. Diesel har flampunkt över 50 grader och tänds inte lika lätt.' },
        { typ: 'text', text: '*Antändningstemperaturen* är den temperatur där ett ämne börjar brinna av sig självt, utan låga eller gnista. Papper antänds av sig självt någonstans kring 230 grader. Därför kan papper börja brinna om det ligger för nära en varm spisplatta.' }
      ]
    },
    {
      id: 'explosioner', titel: 'Finfördelat bränsle kan explodera',
      block: [
        { typ: 'rubrik', text: 'En explosion är en mycket snabb förbränning' },
        { typ: 'text', text: 'En vedklabb brinner långsamt, eftersom syrgasen bara når ytan. Om samma mängd trä mals till fint damm och sprids i luften kommer syrgasen åt nästan varje korn samtidigt. Då kan allt brinna på en gång. Gaserna som bildas blir mycket heta och utvidgar sig snabbt, och det blir en explosion.' },
        { typ: 'rubrik', text: 'Damm och gas kan explodera' },
        { typ: 'text', text: 'Därför kan mjöl, sågspån och kolpulver explodera om de virvlar runt i luften och tänds. Det har hänt i kvarnar, sågverk och gruvor. Gaser som blandats med luft kan explodera på samma sätt, som när gas läcker ut i ett rum och någon tänder en tändsticka. Om det finns för lite syrgas när något brinner bildas i stället giftig kolmonoxid, som du kan läsa om i fördjupningen till reaktionsformler i ord.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Det krävs bränsle, syrgas och värme för att något ska brinna: brandtriangeln. Man släcker genom att ta bort ett hörn, till exempel kyla med vatten eller kväva med en filt. Fett släcks aldrig med vatten.',
          'Det är gaser som brinner. Ved och stearin sönderdelas eller förångas av värmen och brinner som gas.',
          'Flampunkten är den lägsta temperatur där en vätska avger gas som kan tändas. Antändningstemperaturen är den temperatur där ett ämne tänds av sig självt.',
          'Finfördelat bränsle som damm eller gas i luften kan brinna på en gång och explodera.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
