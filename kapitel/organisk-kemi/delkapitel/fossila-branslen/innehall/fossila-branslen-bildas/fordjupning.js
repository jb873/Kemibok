/* 📕 FÖRDJUPNING – ur doc/leveranser/fossila-branslen/Kap2-D3-A-Fossila-branslen-bildas-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Bildningen var sällsynt och spåren finns kvar' },
        { typ: 'text', text: 'Standardtexten beskriver hur organiskt material undgick nedbrytning och blev fossila bränslen, och säger att bränslena är ändliga. Här ser vi hur sällsynt bildningen var, hur man vet att oljan kommer från levande organismer och vad siffrorna för hur länge oljan räcker egentligen betyder.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'varför bara en mycket liten del av det organiska materialet har blivit fossilt bränsle, och vad *kerogen* är',
          'hur molekyler i råoljan avslöjar att den kommer från organismer',
          'skillnaden mellan *resurser och reserver|resurs*'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'kerogen', titel: 'Nästan allt bröts ner ändå',
      block: [
        { typ: 'rubrik', text: 'Bränslena är resultatet av en läcka' },
        { typ: 'text', text: 'Standardtexten kan ge intrycket att organiskt material regelbundet blev fossilt bränsle under miljontals år. Så var det inte. Det normala var alltid att materialet bröts ner. Uppskattningsvis mindre än en tiondels procent av allt organiskt material som någonsin har bildats har undgått nedbrytning tillräckligt länge för att bli fossilt bränsle.' },
        { typ: 'text', text: 'Det förklarar varför bränslena är så ojämnt fördelade över jorden. Olja finns bara där flera villkor råkade uppfyllas samtidigt: mycket plankton, syrefri botten, snabb begravning, rätt temperatur på rätt djup och ett tätt berglager ovanför. Fattades ett enda villkor blev det ingen olja.' },
        { typ: 'rubrik', text: 'Kerogen är mellansteget' },
        { typ: 'text', text: 'Mellan det organiska materialet och oljan finns ett steg som heter *kerogen*. Det är ett segt material som inte löser sig i vatten eller i vanliga lösningsmedel. Det bildas när det begravda materialet omvandlas under de första miljonerna år. Först när kerogenet hettas upp tillräckligt börjar det avge kolväten.' }
      ]
    },
    {
      id: 'ursprung', titel: 'Oljan bär spår av klorofyll',
      block: [
        { typ: 'rubrik', text: 'En ring av atomer som överlevde' },
        { typ: 'text', text: 'År 1934 upptäckte den tyske kemisten Alfred Treibs att råolja innehåller små mängder av ringformade molekyler som liknar klorofyll, det gröna ämnet i växternas och algernas celler. Klorofyllmolekylen har en stor ring av kol- och kväveatomer med en magnesiumjon i mitten. I oljan har magnesiumet ofta bytts ut mot en annan metall och ringens sidogrenar har ändrats, men själva ringen finns kvar.' },
        // [BILD E4: ny, k3-e4, modellbild. Två ringar bredvid varandra, ritade som enkla skelett av linjer: vänster klorofyllets ring med Mg i mitten och en lång sidokedja, märkt ”klorofyll i en alg”; höger samma ring utan den långa sidokedjan, med en annan metallatom i mitten (V eller Ni), märkt ”molekyl i råolja”. Ringen i signaturfärg i båda, så att det som är lika syns. Inga atomer utritade utom metallen i mitten. Alt: Klorofyllets ring och en molekyl ur råolja har samma stora ring av atomer. I råoljan har sidokedjan försvunnit och metallen i mitten bytts ut. Bildtext Fördjupning: Ringen har överlevt miljontals år i berggrunden och visar att oljan kommer från organismer]
        { typ: 'figur', namn: 'bild', bild: 'img/k3-e4.svg', bredd: 440, hojd: 236, beskrivning: 'Klorofyllets ring och en molekyl ur råolja har samma stora ring av atomer. I råoljan har sidokedjan försvunnit och metallen i mitten bytts ut.', bildtext: 'Ringen har överlevt miljontals år i berggrunden och visar att oljan kommer från organismer.' },
        { typ: 'rubrik', text: 'Molekylen är ett fossil' },
        { typ: 'text', text: 'En sådan ring bildas inte av sig själv i berggrunden. Den måste ha kommit från levande organismer, och den har överlevt både begravningen och värmen. Molekylen fungerar alltså som ett fossil i liten skala. Fyndet var ett av de starkaste beläggen för att olja har bildats av organismer, och inte av oorganiska ämnen djupt nere i jorden, vilket en del forskare då trodde.' }
      ]
    },
    {
      id: 'reserver', titel: 'Reserver är en ekonomisk uppgift',
      block: [
        { typ: 'rubrik', text: 'Resurser och reserver är inte samma sak' },
        { typ: 'text', text: 'Inom oljeindustrin skiljer man på två begrepp. *Resurser|resurs* är allt som finns i berggrunden, oavsett om det går att komma åt. *Reserver|reserv* är den del som går att utvinna med dagens teknik och med vinst vid dagens pris. Det är reserverna som rapporteras, och det är de siffrorna som används när någon räknar ut hur många år oljan räcker.' },
        { typ: 'rubrik', text: 'Reserverna följer priset' },
        { typ: 'text', text: 'Reservsiffran kan alltså ändras utan att en enda liter olja tillkommer eller försvinner. Stiger oljepriset blir svåråtkomliga fyndigheter lönsamma, och reserverna växer. Faller priset krymper de. Under hela 1900-talet förutspåddes att oljan skulle ta slut inom ett par årtionden, och varje gång sköts tidpunkten fram. Det berodde inte på att geologerna räknade fel, utan på att de räknade med reserver, och reserverna följer priset.' },
        { typ: 'text', text: 'Frågan om hur länge oljan räcker låter därför som en geologisk fråga med ett bestämt svar, men den är en ekonomisk fråga med ett rörligt svar. En annan fråga kan vara viktigare än hur mycket som finns, nämligen hur mycket som kan förbrännas utan att klimatet påverkas för mycket. Den frågan tas upp i kapitlet om hållbar utveckling.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att fossila bränslen bildades av organismer som inte bröts ner och att de är ändliga. Det stämmer. Fördjupningen visar att bildningen nästan aldrig lyckades, att spåren av organismerna finns kvar i oljan och att siffrorna för hur länge oljan räcker beror på priset lika mycket som på geologin.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Mindre än en tiondels procent av det organiska materialet har blivit fossilt bränsle. Kerogen är mellansteget mellan det organiska materialet och oljan.',
          'Råolja innehåller ringformade molekyler som liknar klorofyll. De visar att oljan kommer från organismer.',
          'Resurser är allt som finns, reserver det som lönar sig att utvinna i dag. Reserverna ändras med priset.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
