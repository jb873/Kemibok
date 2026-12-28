/* 📘 STANDARD – ur doc/leveranser/periodiska-systemet/Kap1-D4-B-Adelgaserna-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Ädelgaserna reagerar nästan aldrig' },
        { typ: 'text', text: 'Längst till höger i periodiska systemet står en grupp grundämnen som nästan aldrig reagerar med något. Förklaringen finns i atomernas yttersta skal. Den egenskapen gör ädelgaserna användbara, men en av dem är också farlig.' },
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
        { typ: 'rubrik', text: 'Det finns sex ädelgaser' },
        { typ: 'text', text: 'I grupp 18, längst till höger i periodiska systemet, står *ädelgaserna|ädelgas*. De sex första är helium (He), neon (Ne), argon (Ar), krypton (Kr), xenon (Xe) och radon (Rn).' },
        { typ: 'text', text: 'Alla ädelgaser är gaser vid rumstemperatur. De är färglösa och luktfria. Därför märker vi inte av dem, fast vi andas in en av dem hela tiden. Argon utgör nämligen knappt en procent av luften.' },
        { typ: 'text', text: 'Ädelgaserna finns som ensamma atomer. I syrgas sitter atomerna ihop två och två. En ädelgas består i stället av atomer som rör sig var för sig.' },
        { typ: 'rubrik', text: 'Fullt yttersta skal gör ädelgaserna stabila' },
        { typ: 'text', text: 'Ädelgasernas atomer har fullt yttersta skal. Det betyder att de har åtta valenselektroner. Helium är ett undantag. Heliumatomen har bara ett skal, och det skalet är fullt redan med två elektroner.' },
        // [BILD B1: skalmodeller av helium, neon och argon, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m4-b1.svg', bredd: 440, hojd: 125, beskrivning: 'Skalmodeller av helium med två elektroner, neon med två och åtta, och argon med två, åtta och åtta.', bildtext: 'Ädelgasernas atomer har fullt yttersta skal: två elektroner i helium, åtta i neon och argon.' },
        { typ: 'text', text: 'Ett fullt yttersta skal gör att atomen nästan aldrig reagerar med andra atomer. Grundämnet är *stabilt|stabil*. Det syns tydligt när man jämför neon och natrium. Natrium kommer direkt efter neon i periodiska systemet, men de två grundämnena är mycket olika. Natrium har en valenselektron och reagerar mycket lätt. Neon har fullt yttersta skal och reagerar nästan inte alls.' },
        // [BILD B2: neon och natrium bredvid varandra, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m4-b2.svg', bredd: 440, hojd: 182, beskrivning: 'Skalmodeller av neon med fullt yttersta skal och natrium med en valenselektron. Neon reagerar nästan aldrig, natrium mycket lätt.', bildtext: 'Natrium har bara en proton och en elektron mer än neon, men en valenselektron gör att natrium reagerar mycket lätt.' },
        { typ: 'text', text: 'Ädelgaserna hjälper oss också att förstå andra grundämnen. När andra atomer reagerar kan de få ett lika fullt yttersta skal som ädelgaserna har. Det kallas *ädelgasstruktur*. Hur det går till förklaras närmare i delkapitlet om joner och bindningar.' }
      ]
    },
    {
      id: 'anvandning', titel: 'Ädelgaserna används för att de inte reagerar',
      block: [
        { typ: 'rubrik', text: 'Helium, neon och argon har var sin användning' },
        { typ: 'text', text: 'Helium har lägre densitet än luft och används i ballonger. Förr användes vätgas i ballonger, men vätgas kan brinna. Helium brinner inte, eftersom det inte reagerar med syret i luften. Helium kan också göras flytande. Flytande helium är mycket kallt och används för att kyla magneterna i magnetkameror på sjukhus. Helium utvinns ur naturgas.' },
        { typ: 'text', text: 'Neon lyser rött när elektricitet leds genom gasen. Därför används neon i skyltar.' },
        { typ: 'text', text: 'Argon används som *skyddsgas* vid svetsning. När metall svetsas blir den mycket het, och då reagerar den lätt med syret i luften. Argonet läggs som ett skydd runt den heta metallen och hindrar luftens syre från att reagera med den.' },
        { typ: 'rubrik', text: 'Krypton och xenon finns i fönster och lampor' },
        { typ: 'text', text: 'Krypton och argon används mellan glasen i isolerfönster. Gaserna leder värme sämre än vanlig luft. Därför går mindre värme förlorad genom fönstret.' },
        { typ: 'text', text: 'Xenon används i starka lampor, till exempel i strålkastare. Gasen ger ett starkt, vitt ljus när elektricitet leds genom den.' },
        // [BILD B3: ädelgaserna och vad de används till, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m4-b3.svg', bredd: 440, hojd: 203, beskrivning: 'Lista över ädelgaser och användning: helium i ballonger och magnetkameror, neon i skyltar, argon som skyddsgas och i fönster, krypton i fönster och xenon i starka lampor.', bildtext: 'Ädelgaserna används just för att de inte reagerar med det de kommer i kontakt med.' },
        { typ: 'text', text: 'Det gemensamma för alla de här användningarna är att grundämnena inte reagerar med det de kommer i kontakt med. Gasen i ballongen, skylten, fönstret och lampan förblir densamma under lång tid.' }
      ]
    },
    {
      id: 'radon', titel: 'Radon är en radioaktiv ädelgas',
      block: [
        { typ: 'rubrik', text: 'Radon kommer från marken' },
        { typ: 'text', text: 'Radon är den sjätte ädelgasen. Den skiljer sig från de andra ädelgaserna genom att den är radioaktiv. Radon bildas hela tiden när uran i berggrunden sönderfaller.' },
        { typ: 'text', text: 'Eftersom radon inte reagerar med något kan gasen ta sig fritt genom jord och sprickor i berget. På så sätt kan radon läcka in i hus genom grunden. Radon kan också komma från vissa byggmaterial och från vatten ur en egen brunn.' },
        // [BILD B4: hur radon tar sig in i ett hus, förlopp med numrerade steg]
        { typ: 'figur', namn: 'bild', bild: 'img/m4-b4.svg', bredd: 440, hojd: 240, beskrivning: 'Genomskärning av ett hus på berggrund i fyra steg: uran sönderfaller till radon i berget, radon tar sig upp genom sprickor och jord, läcker in genom grunden och andas in.', bildtext: 'Radon bildas i berggrunden, tar sig upp genom sprickor och jord och kan läcka in i hus genom grunden.' },
        { typ: 'rubrik', text: 'Radon kan ge lungcancer' },
        { typ: 'text', text: 'Radon är inte giftigt i vanlig mening. Faran är strålningen. När radon sönderfaller bildas andra radioaktiva ämnen. Om man andas in radon och de här ämnena kan strålningen skada lungorna. Då ökar risken för lungcancer.' },
        { typ: 'text', text: 'Radon syns inte och luktar inte. Det enda sättet att veta om det finns radon i ett hus är att mäta. Om halten är för hög kan huset åtgärdas, till exempel med bättre ventilation.' },
        { typ: 'text', text: 'Radon visar att ett grundämne kan vara stabilt kemiskt men ändå farligt. Faran kommer inte från kemiska reaktioner. Den kommer från strålningen när atomkärnorna sönderfaller.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Ädelgaserna står i grupp 18. De sex första är helium, neon, argon, krypton, xenon och radon. De är gaser som består av ensamma atomer.',
          'Ädelgasernas atomer har fullt yttersta skal, åtta valenselektroner eller två för helium. Därför reagerar de nästan aldrig och är stabila. När andra atomer får lika fullt skal kallas det ädelgasstruktur.',
          'Ädelgaserna används just för att de inte reagerar: helium i ballonger och magnetkameror, neon i skyltar, argon som skyddsgas, krypton och argon i fönster, xenon i starka lampor.',
          'Radon är radioaktivt och läcker in i hus från marken. Strålningen kan ge lungcancer, och därför mäter man radon.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
