/* 📘 STANDARD – ur doc/leveranser/amnens-egenskaper/Kap1-D6-A-Undersoka-egenskaper-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Två vita pulver kan skiljas åt' },
        { typ: 'text', text: 'Koksalt och socker är båda vita och löser sig i vatten. Ändå går det att skilja dem åt utan att smaka på dem. Genom att undersöka ämnenas egenskaper kan man ta reda på vilket ämne som är vilket. Hur man formulerar en hypotes, planerar en undersökning och drar slutsatser går du igenom mer grundligt i kapitlet Vetenskapligt arbete.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad ett *naturvetenskapligt arbetssätt* är, och vad en *frågeställning* och en *hypotes* är',
          'hur man planerar en undersökning steg för steg, och vad det betyder att *analysera* ett ämne',
          'hur en *labbrapport* är uppbyggd'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'fraga', titel: 'En undersökning börjar med en fråga och en hypotes',
      block: [
        { typ: 'rubrik', text: 'Frågeställningen säger vad undersökningen ska ta reda på' },
        { typ: 'text', text: 'Ett *naturvetenskapligt arbetssätt* innebär att man tar reda på något genom att göra en undersökning. Man prövar sina idéer och bygger sina slutsatser på det man ser och mäter.' },
        { typ: 'text', text: 'En undersökning börjar med en *frågeställning*. Det är en fråga som går att besvara genom en undersökning. Ju tydligare frågeställningen är, desto lättare blir det att planera undersökningen.' },
        { typ: 'text', text: 'I en laborationssal står två burkar med vita pulver. Burkarna är märkta A och B. Den ena innehåller koksalt och den andra innehåller socker, men ingen vet vilket pulver som är vilket.' },
        { typ: 'text', text: 'Frågeställningen blir ”Vilket av pulvren är koksalt?”' },
        { typ: 'rubrik', text: 'En hypotes är ett motiverat svar som går att pröva' },
        { typ: 'text', text: 'En *hypotes* är ett tänkbart svar på frågeställningen innan undersökningen genomförs. Hypotesen ska motiveras med hjälp av det man redan vet.' },
        { typ: 'text', text: 'Från arbetet med kemiska bindningar vet vi att en saltlösning leder elektrisk ström. En sockerlösning saknar däremot rörliga joner som kan föra laddning genom lösningen.' },
        { typ: 'text', text: 'En hypotes kan därför formuleras så här.' },
        { typ: 'text', text: '”Jag tror att det pulver vars lösning leder ström är koksalt, eftersom koksalt består av joner som kan röra sig när saltet är löst i vatten.”' },
        { typ: 'text', text: 'En hypotes måste gå att pröva. Resultatet av undersökningen kan antingen stödja hypotesen eller motsäga den. Båda resultaten ger kunskap och kan leda till nya undersökningar.' }
      ]
    },
    {
      id: 'planering', titel: 'En planering beskriver undersökningen steg för steg',
      block: [
        { typ: 'rubrik', text: 'Planeringen visar vad som ska göras och vad som ska mätas' },
        { typ: 'text', text: 'Innan undersökningen börjar gör man en planering. Där beskriver man vilket *material* som behövs. Det kan vara ämnen, bägare, en våg och utrustning för att mäta elektrisk ledningsförmåga.' },
        { typ: 'text', text: 'Sedan beskriver man hur undersökningen ska *genomföras|genomförande*. Beskrivningen ska vara så noggrann att någon annan kan upprepa undersökningen på samma sätt.' },
        { typ: 'text', text: 'I undersökningen av de vita pulvren löser man lika mycket av varje pulver i lika mycket destillerat vatten. Sedan undersöker man hur bra de båda lösningarna leder elektrisk ström.' },
        { typ: 'text', text: 'Man kan också försiktigt värma en liten mängd av varje pulver för sig. Socker smälter och blir brunt, medan koksalt inte förändras synligt vid samma uppvärmning.' },
        // [BILD A1: undersökningen av de två vita pulvren, förlopp: 1. lika mycket pulver A och B löses i lika mycket destillerat vatten, 2. lösningarna testas med en krets med lampa, lösning A får lampan att lysa och lösning B inte, 3. lite av varje pulver värms försiktigt, pulver A förblir vitt och pulver B smälter och blir brunt]
        { typ: 'figur', namn: 'bild', bild: 'img/m6-a1.svg', bredd: 440, hojd: 248, beskrivning: 'Tre steg: två pulver löses i lika mycket vatten, lösning A får en lampa att lysa men inte lösning B, och när pulvren värms förblir A vitt medan B smälter och blir brunt.', bildtext: 'Pulver A:s lösning leder ström och pulvret förändras inte av värmen. Pulver B smälter och blir brunt.' },
        { typ: 'text', text: 'För att jämförelsen ska bli rättvis måste förhållandena vara så lika som möjligt. Det gäller bland annat mängden pulver, mängden vatten och hur länge pulvren värms.' },
        { typ: 'rubrik', text: 'Säkerheten planeras innan man börjar' },
        { typ: 'text', text: 'I planeringen ingår också att bedöma vilka risker som finns och hur man kan undvika olyckor.' },
        { typ: 'text', text: 'Man använder skyddsglasögon och läser varningstexter och farosymboler på förpackningarna. Man smakar aldrig på ett ämne i laborationssalen, även om man tror sig veta vad det är.' },
        { typ: 'rubrik', text: 'Egenskaperna avslöjar vilket ämne det är' },
        { typ: 'text', text: 'Varje ämne har en egen kombination av egenskaper. Till dem hör färg, lukt, smältpunkt, kokpunkt, densitet och elektrisk ledningsförmåga. Hur ämnet reagerar med andra ämnen är också en egenskap.' },
        { typ: 'text', text: 'Att *analysera* ett ämne innebär att undersöka det för att få kunskap om vad det består av eller vilket ämne det är.' },
        { typ: 'text', text: 'Ju fler egenskaper man undersöker, desto säkrare kan man bli på sin slutsats. Flera av dessa egenskaper förklaras närmare i delkapitlets följande texter.' }
      ]
    },
    {
      id: 'labbrapport', titel: 'Labbrapporten visar vad undersökningen kom fram till',
      block: [
        { typ: 'rubrik', text: 'Rapporten följer undersökningens ordning' },
        { typ: 'text', text: 'En naturvetenskaplig undersökning kan redovisas i en *labbrapport*. Den följer samma ordning som undersökningen.' },
        { typ: 'text', text: 'Först kommer frågeställningen och hypotesen. Därefter beskriver man vilket material som användes och hur undersökningen genomfördes.' },
        { typ: 'text', text: 'I *resultatet|resultat* redovisar man bara det man såg och mätte. Resultatet kan gärna presenteras i en tabell så att det blir lätt att jämföra mätningarna.' },
        { typ: 'text', text: 'I vårt exempel ledde lösningen av pulver A elektrisk ström. Lösningen av pulver B gjorde det inte. Vid uppvärmningen förblev pulver A vitt, medan pulver B smälte och blev brunt.' },
        { typ: 'text', text: 'I *tolkningen|tolkning* förklarar man vad resultatet betyder. Eftersom lösningen av pulver A ledde ström och pulvret inte förändrades vid uppvärmningen är slutsatsen att pulver A är koksalt och pulver B är socker.' },
        // [BILD A2: labbrapportens delar i ordning, struktur: frågeställning, hypotes, material, genomförande, resultat, tolkning, diskussion, som punkter under varandra med en kort rad om vad varje del innehåller]
        { typ: 'figur', namn: 'bild', bild: 'img/m6-a2.svg', bredd: 440, hojd: 198, beskrivning: 'Labbrapportens sju delar i ordning: frågeställning, hypotes, material, genomförande, resultat, tolkning och diskussion, med en kort förklaring till varje del.', bildtext: 'Labbrapporten följer samma ordning som undersökningen.' },
        { typ: 'rubrik', text: 'Diskussionen prövar både hypotesen och undersökningen' },
        { typ: 'text', text: 'I *diskussionen|diskussion* jämför man resultatet med hypotesen och förklarar om hypotesen stöds eller motsägs av resultatet. I vårt exempel stöds hypotesen.' },
        { typ: 'text', text: 'Man undersöker också vilka *felkällor|felkälla* som kan ha gjort resultatet osäkert. En smutsig bägare kan till exempel ha innehållit rester av salt. Mängderna pulver och vatten kan också ha varit olika.' },
        { typ: 'text', text: 'Slutligen föreslår man hur undersökningen kan förbättras, till exempel genom att använda noggrant rengjorda bägare, väga pulvren noggrannare och upprepa mätningarna.' },
        { typ: 'text', text: 'Samma naturvetenskapliga arbetssätt används när kemister i laboratorier analyserar dricksvatten, livsmedel och mediciner.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Ett naturvetenskapligt arbetssätt betyder att man prövar sina idéer i en undersökning och bygger slutsatserna på det man ser och mäter.',
          'En undersökning börjar med en frågeställning. Hypotesen är ett motiverat svar som går att pröva, och resultatet kan stödja eller motsäga den.',
          'Planeringen beskriver material, genomförande och säkerhet så noggrant att någon annan kan upprepa undersökningen. Allt utom det man undersöker ska vara lika.',
          'Att analysera ett ämne är att undersöka dess egenskaper för att ta reda på vilket ämne det är.',
          'Labbrapporten har delarna frågeställning, hypotes, material, genomförande, resultat, tolkning och diskussion. I diskussionen prövas hypotesen, felkällorna och hur undersökningen kan förbättras.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
