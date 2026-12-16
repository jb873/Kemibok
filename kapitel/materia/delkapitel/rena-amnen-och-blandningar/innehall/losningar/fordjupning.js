/* 📕 FÖRDJUPNING – ur doc/leveranser/rena-amnen-och-blandningar/Kap1-D7-B-Losningar-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Lösligheten beror på temperatur och tryck' },
        { typ: 'text', text: 'Standardtexten visar att lösligheten ändras med temperaturen och att trycket håller kolsyran kvar i läsken. Här ser vi hur man visar lösligheten i ett diagram, hur en lösning kan innehålla mer än den egentligen klarar, och varför dykare måste stiga långsamt mot ytan.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur en *löslighetskurva* läses, och hur kristaller bildas när en lösning svalnar',
          'vad en *övermättad lösning* är',
          'varför trycket påverkar hur mycket gas som löser sig, och vilka krafter som ligger bakom lika löser lika'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'kurvor', titel: 'Lösligheten kan visas i en kurva',
      block: [
        { typ: 'rubrik', text: 'Kurvan visar lösligheten vid varje temperatur' },
        { typ: 'text', text: 'En löslighetskurva visar hur många gram av ett ämne som kan lösas i 100 g vatten vid olika temperaturer. Kurvan för koksalt är nästan vågrät: 36 g vid 20 °C och 39 g vid 100 °C. Kurvan för kaliumnitrat, ett salt som används i konstgödsel, stiger brant: 13 g vid 0 °C, 32 g vid 20 °C och 246 g vid 100 °C.' },
        // [BILD B4: löslighetskurvor för koksalt och kaliumnitrat, struktur: gram per 100 g vatten mot temperatur från 0 till 100 °C, koksaltets kurva nästan vågrät kring 36–39 g, kaliumnitratets kurva stiger från 13 g till 246 g]
        { typ: 'figur', namn: 'bild', bild: 'img/m7-b4.svg', bredd: 440, hojd: 248, beskrivning: 'Löslighetskurvor för koksalt och kaliumnitrat från 0 till 100 grader. Koksaltets kurva är nästan vågrät kring 36–39 gram, kaliumnitratets stiger från 13 till 246 gram.', bildtext: 'Kaliumnitratets löslighet stiger brant med temperaturen. Koksaltets ändras nästan inte.' },
        { typ: 'rubrik', text: 'Kristaller bildas när en varm mättad lösning svalnar' },
        { typ: 'text', text: 'Om man löser så mycket kaliumnitrat det går i hett vatten och låter lösningen svalna, kan vattnet inte längre hålla kvar allt. Det som är för mycket bildar kristaller. Så renar man många ämnen: man löser dem i varmt vatten och låter rena kristaller bildas när lösningen svalnar. Med koksalt fungerar det dåligt, eftersom lösligheten nästan inte ändras.' }
      ]
    },
    {
      id: 'overmattad', titel: 'En lösning kan vara övermättad',
      block: [
        { typ: 'rubrik', text: 'Lösningen innehåller mer än den klarar' },
        { typ: 'text', text: 'Ibland svalnar en lösning utan att kristaller bildas. Då innehåller den mer löst ämne än en mättad lösning vid den temperaturen. Den kallas *övermättad|övermättad lösning*. En övermättad lösning är ostadig. En liten kristall eller en stöt kan få överskottet att kristallisera på en gång.' },
        { typ: 'text', text: 'Honung är en övermättad sockerlösning. Därför stelnar den efter en tid. En värmekudde med en metallbricka innehåller en övermättad lösning av saltet natriumacetat. När man böjer brickan börjar saltet kristallisera, och då frigörs värme.' }
      ]
    },
    {
      id: 'tryck', titel: 'Trycket avgör hur mycket gas som löser sig',
      block: [
        { typ: 'rubrik', text: 'Högre tryck ger mer löst gas' },
        { typ: 'text', text: 'Ju högre trycket är, desto mer gas löser sig i en vätska. Därför fylls läsk med koldioxid under tryck, och därför blir den avslagen när trycket släpps.' },
        { typ: 'rubrik', text: 'Dykarsjuka' },
        { typ: 'text', text: 'När en dykare andas luft djupt under vattnet är trycket högt, och mer kvävgas löser sig i blodet. Om dykaren stiger för snabbt mot ytan sjunker trycket fort. Då bildas bubblor av kvävgas i blodet och kroppen, på samma sätt som i en nyöppnad läskflaska. Det kallas dykarsjuka och kan vara livsfarligt. Därför stiger dykare upp långsamt, med pauser.' }
      ]
    },
    {
      id: 'krafterna', titel: 'Krafterna bakom lika löser lika har namn',
      block: [
        { typ: 'rubrik', text: 'Vätebindningarna håller ihop vattnet' },
        { typ: 'text', text: 'I delkapitlet om ämnens egenskaper lärde du dig att vattenmolekylerna hålls ihop av vätebindningar och att opolära molekyler hålls ihop av van der Waals-krafter. När olja hälls i vatten skulle oljans molekyler behöva tränga in mellan vattenmolekylerna och bryta vätebindningar. Oljans molekyler kan inte bilda några vätebindningar som ersätter dem. Därför håller vattnet ihop och oljan hålls utanför. Sockermolekylerna däremot har många syreatomer med väteatomer bundna till sig, och de kan bilda vätebindningar med vattnet, och därför löser sig socker så bra.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att lösligheten ändras med temperaturen och att vattenmolekylerna dras till varandra. Det stämmer. Fördjupningen visar hur lösligheten kan avläsas i en kurva, att trycket spelar roll för gaser, och vilka krafterna mellan molekylerna är.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En löslighetskurva visar lösligheten vid olika temperaturer. Kaliumnitratets kurva stiger brant, koksaltets är nästan vågrät. När en varm mättad lösning svalnar bildas kristaller.',
          'En övermättad lösning innehåller mer löst ämne än en mättad. Honung och värmekuddar är exempel.',
          'Högre tryck ger mer löst gas. Om en dykare stiger för snabbt bildas bubblor av kvävgas i blodet, dykarsjuka.',
          'Vatten håller ihop med vätebindningar. Oljans molekyler kan inte bilda vätebindningar, men socker kan, och därför löser sig socker och inte olja.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
