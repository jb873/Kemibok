/* 📕 FÖRDJUPNING – ur doc/leveranser/hallbar-utveckling/Kap4-D2-A-Resurser-och-spridning-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Resurser och spridning hänger ihop på fler sätt' },
        { typ: 'text', text: 'Standardtexten visar att utspridda atomer är svåra att få tillbaka. Samma tanke förklarar varför gruvbrytning blir svårare med tiden. Och spridningen kan föra ämnen till platser där de aldrig har använts.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad *malmhalt* är och varför den spelar roll',
          'hur ämnen kan föras till Arktis genom *långväga spridning*',
          'varför diffusion bara är viktig på korta avstånd'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'malmen', titel: 'Ju mer utspridd metallen är, desto mer arbete krävs',
      block: [
        { typ: 'rubrik', text: 'Malmhalten sjunker' },
        { typ: 'text', text: 'En malm är berg som innehåller så mycket av en metall att det lönar sig att bryta den. Hur stor andel av berget som är metall kallas *malmhalt*. De rikaste malmerna bröts först. I dag bryts ofta kopparmalm där mindre än en procent av berget är koppar. Det betyder att mer än 99 kilo berg måste brytas, krossas och behandlas för varje kilo koppar. Ju lägre malmhalten är, desto mer energi och desto mer avfall går det åt.' },
        { typ: 'rubrik', text: 'Samhället har blivit en gruva' },
        { typ: 'text', text: 'Kopparn som redan har brutits finns kvar i samhället, i kablar, rör, motorer och elektronik. I en samlad kabel är kopparhalten mycket högre än i någon malm. Därför talar man ibland om samhället som en gruva. Att återvinna kopparn kräver oftast betydligt mindre energi än att bryta ny. Men det gäller bara så länge kopparn är samlad. Utspridd i små mängder i många produkter, eller i naturen, är den som en malm med för låg halt.' }
      ]
    },
    {
      id: 'langvaga', titel: 'Ämnen kan hamna där de aldrig har använts',
      block: [
        { typ: 'rubrik', text: 'Miljögifter samlas i Arktis' },
        { typ: 'text', text: 'Vissa miljögifter avdunstar när det är varmt och kondenserar, alltså blir vätska igen, när det är kallt. De kan därför föras med vindarna i flera hopp, från varmare trakter mot polerna. I kylan stannar de kvar. Det kallas *långväga spridning*. Därför har forskare hittat miljögifter i isbjörnar, sälar och människor i Arktis, fast ämnena nästan aldrig har använts där.' },
        { typ: 'rubrik', text: 'Diffusion är snabb bara på korta avstånd' },
        { typ: 'text', text: 'Diffusion sprider ett ämne i en tekopp på några minuter. Men ju längre sträckan är, desto långsammare går det. Om sträckan blir dubbelt så lång tar det ungefär fyra gånger så lång tid. Över en sjö eller ett hav skulle diffusion ta mycket lång tid. Det är vindar, vattendrag och havsströmmar som för ämnen långa sträckor. Diffusionen sprider ämnet det sista stycket, till exempel från vattnet in i en fisk.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten beskriver spridning med luft, vatten, mark, organismer och diffusion. Det stämmer. Fördjupningen lägger till att de olika vägarna verkar på olika avstånd, och att spridning alltid sänker halten. Både ett utsläpp och en uttömd malm handlar om atomer som har blivit för utspridda.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Malmhalten är andelen metall i berget. När malmhalten sjunker krävs mer energi och det blir mer avfall för varje kilo metall.',
          'Metaller som redan finns i samhället kan återvinnas med mindre energi, men bara om de är samlade.',
          'Vissa miljögifter förs med vindarna mot polerna och samlas i Arktis. Det kallas långväga spridning.',
          'Diffusion är snabb på korta avstånd men mycket långsam på långa. Långa sträckor sköts av vindar, vattendrag och havsströmmar.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
