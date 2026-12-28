/* 📗 ENKEL – ur doc/leveranser/periodiska-systemet/Kap1-D4-B-Adelgaserna-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Ädelgaserna reagerar nästan aldrig' },
        { typ: 'text', text: 'Längst till höger i periodiska systemet står en familj som nästan aldrig reagerar med något. Den kallas ädelgaserna. I den här texten får du veta varför de är så lugna, vad vi använder dem till och varför en av dem kan vara farlig.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vilka de sex första *ädelgaserna|ädelgas* är och varför de är *stabila|stabil*',
          'vad *ädelgasstruktur* betyder',
          'vad ädelgaserna används till',
          'varför radon kan vara farligt'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'grupp-18', titel: 'Ädelgaserna står i grupp 18',
      block: [
        { typ: 'rubrik', text: 'Sex ädelgaser' },
        { typ: 'text', text: '*Ädelgaserna|ädelgas* står i grupp 18, längst till höger i periodiska systemet. De sex första heter helium, neon, argon, krypton, xenon och radon. Alla är gaser. De har ingen färg och ingen lukt. Du andas in argon hela tiden, eftersom nästan en procent av luften är argon. Men du märker det inte.' },
        { typ: 'rubrik', text: 'Atomer var för sig' },
        { typ: 'text', text: 'I syrgas sitter atomerna ihop två och två. Ädelgaserna är annorlunda. Där rör sig varje atom för sig själv, utan att sitta ihop med någon annan.' },
        { typ: 'rubrik', text: 'Fullt skal' },
        { typ: 'text', text: 'Ädelgasernas atomer har ett fullt yttersta skal. Det betyder att de har åtta valenselektroner. Helium är ett undantag. Helium har bara ett skal, och det är fullt redan med två elektroner.' },
        // [BILD B1: skalmodeller av helium, neon och argon, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m4-b1.svg', bredd: 440, hojd: 125, beskrivning: 'Skalmodeller av helium med två elektroner, neon med två och åtta, och argon med två, åtta och åtta.', bildtext: 'Alla tre har ett fullt yttersta skal.' },
        { typ: 'rubrik', text: 'Fullt skal gör dem stabila' },
        { typ: 'text', text: 'En atom med fullt yttersta skal reagerar nästan aldrig. Därför säger vi att ädelgaserna är *stabila|stabil*. Jämför neon och natrium. De står bredvid varandra i periodiska systemet, men de är helt olika. Natrium har en valenselektron och reagerar mycket lätt. Neon har fullt skal och reagerar nästan inte alls.' },
        // [BILD B2: neon och natrium bredvid varandra, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m4-b2.svg', bredd: 440, hojd: 182, beskrivning: 'Skalmodeller av neon med fullt yttersta skal och natrium med en valenselektron. Neon reagerar nästan aldrig, natrium mycket lätt.', bildtext: 'Neon har fullt skal och är lugnt. Natrium har en elektron ytterst och reagerar lätt.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: ädelgaserna har fullt yttersta skal, och därför reagerar de nästan aldrig.' },
        { typ: 'rubrik', text: 'Ädelgasstruktur' },
        { typ: 'text', text: 'När andra atomer reagerar kan de också få ett fullt yttersta skal, som ädelgaserna har. Det kallas *ädelgasstruktur*. Hur det går till läser du om i delkapitlet om joner och bindningar.' }
      ]
    },
    {
      id: 'anvandning', titel: 'Ädelgaserna används för att de inte reagerar',
      block: [
        { typ: 'rubrik', text: 'Helium' },
        { typ: 'text', text: 'Helium har lägre densitet än luft, och därför svävar ballonger med helium. Förr använde man vätgas i ballonger, men vätgas kan börja brinna. Helium brinner inte, eftersom det inte reagerar med syret i luften. Flytande helium är extremt kallt. Det används för att kyla magneterna i magnetkameror på sjukhus. Helium får man ur naturgas.' },
        { typ: 'rubrik', text: 'Neon och argon' },
        { typ: 'text', text: 'Neon lyser rött när man leder elektricitet genom gasen. Därför används neon i skyltar. Argon används när man svetsar. Den heta metallen skulle annars reagera med syret i luften. Argonet lägger sig runt metallen som ett skydd. Därför kallas det en *skyddsgas*.' },
        { typ: 'rubrik', text: 'Krypton och xenon' },
        { typ: 'text', text: 'Mellan glasen i ett modernt fönster kan det finnas krypton eller argon. Gaserna släpper igenom mindre värme än vanlig luft, så huset håller värmen bättre. Xenon finns i starka lampor, till exempel i strålkastare.' },
        // [BILD B3: ädelgaserna och vad de används till, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m4-b3.svg', bredd: 440, hojd: 203, beskrivning: 'Lista över ädelgaser och användning: helium i ballonger och magnetkameror, neon i skyltar, argon som skyddsgas och i fönster, krypton i fönster och xenon i starka lampor.', bildtext: 'Fem ädelgaser och vad vi använder dem till.' },
        { typ: 'rubrik', text: 'Det gemensamma' },
        { typ: 'text', text: 'Alla de här användningarna bygger på samma sak: ädelgaserna reagerar inte med det som finns runt dem. Därför är gasen i ballongen, skylten och fönstret densamma år efter år.' }
      ]
    },
    {
      id: 'radon', titel: 'Radon är en radioaktiv ädelgas',
      block: [
        { typ: 'rubrik', text: 'Radon kommer från berget' },
        { typ: 'text', text: 'Radon är den sjätte ädelgasen. Den är annorlunda än de andra, eftersom den är radioaktiv. Radon bildas när uran i berggrunden sönderfaller.' },
        { typ: 'rubrik', text: 'Så kommer radon in i huset' },
        { typ: 'text', text: 'Radon reagerar inte med något, så gasen kan ta sig fritt genom marken. Så här går det till:' },
        { typ: 'numrerad', punkter: [
          'Uran i berggrunden sönderfaller, och radon bildas.',
          'Radonet tar sig upp genom sprickor i berget och genom jorden.',
          'Gasen läcker in i huset genom grunden.',
          'Människorna i huset andas in radonet.'
        ] },
        // [BILD B4: hur radon tar sig in i ett hus, förlopp med numrerade steg]
        { typ: 'figur', namn: 'bild', bild: 'img/m4-b4.svg', bredd: 440, hojd: 240, beskrivning: 'Genomskärning av ett hus på berggrund i fyra steg: uran sönderfaller till radon i berget, radon tar sig upp genom sprickor och jord, läcker in genom grunden och andas in.', bildtext: 'Följ siffrorna. Radonet går från berget in i huset.' },
        { typ: 'text', text: 'Radon kan också komma från vissa byggmaterial och från vatten ur en egen brunn.' },
        { typ: 'rubrik', text: 'Radon kan ge lungcancer' },
        { typ: 'text', text: 'Radon är inte giftigt som många andra gaser. Det farliga är strålningen. När radon sönderfaller bildas andra radioaktiva ämnen. Om du andas in dem kan strålningen skada lungorna. Då ökar risken för lungcancer.' },
        { typ: 'rubrik', text: 'Mät för att veta' },
        { typ: 'text', text: 'Radon syns inte och luktar inte. Det enda sättet att veta om det finns radon i ett hus är att mäta. Om det finns för mycket kan man åtgärda huset, till exempel med bättre ventilation.' },
        { typ: 'text', text: 'Radon är alltså stabilt kemiskt, men ändå farligt. Faran kommer från strålningen, inte från någon kemisk reaktion.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Ädelgaserna står i grupp 18: helium, neon, argon, krypton, xenon och radon. De är gaser, och atomerna rör sig var för sig.',
          'Atomerna har fullt yttersta skal. Därför reagerar ädelgaserna nästan aldrig och är stabila.',
          'Vi använder ädelgaserna för att de inte reagerar: i ballonger, skyltar, vid svetsning, i fönster och i lampor.',
          'Radon är radioaktivt. Det kommer från berggrunden och kan läcka in i hus. Strålningen kan ge lungcancer, och därför mäter man radon.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
