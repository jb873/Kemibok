/* 📕 FÖRDJUPNING – ur doc/leveranser/separationsmetoder/Kap1-D8-A-Mekaniska-metoder-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Mekaniska metoder kan bli mycket noggranna' },
        { typ: 'text', text: 'Standardtexten visar att en centrifug skiljer ämnen snabbare än sedimentation och att ett filter stoppar korn som är större än porerna. Här ser vi hur stor kraften i en centrifug är, hur små porer ett filter kan ha och hur en separator kan arbeta hela tiden.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'varför en centrifug skiljer ämnen så mycket snabbare än sedimentation',
          'att filter finns med mycket olika porstorlek, ända ner till filter som stoppar bakterier',
          'hur en mjölkseparator kan skilja grädde från mjölk utan att stanna'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'kraften', titel: 'Centrifugen ger en kraft många gånger större än tyngdkraften',
      block: [
        { typ: 'rubrik', text: 'Det snurrande provröret trycks utåt' },
        { typ: 'text', text: 'När något snurrar runt en punkt behövs en kraft för att hålla det kvar i sin bana. Du känner det i en karusell, där du trycks utåt. I en centrifug som snurrar flera tusen varv per minut blir den kraften tusentals gånger större än tyngdkraften. Det som har högst densitet trycks då ut mot provrörets botten med en kraft som tyngdkraften aldrig kan ge.' },
        { typ: 'text', text: 'En sedimentation som skulle ta timmar eller dagar i en bägare tar därför bara några minuter i en centrifug. Med mycket snabba centrifuger kan man till och med skilja delar som är så små att de aldrig skulle sjunka av sig själva, till exempel delar av celler.' }
      ]
    },
    {
      id: 'porer', titel: 'Filter finns med mycket olika porstorlek',
      block: [
        { typ: 'rubrik', text: 'Porstorleken avgör vad som stannar' },
        { typ: 'text', text: 'Ett kaffefilter släpper igenom allt utom sumpen. Ett filterpapper på ett laboratorium har mindre porer och stoppar även fina lerkorn. Ett *membranfilter* kan ha så små porer att det stoppar bakterier. Sådana filter används för att rena dricksvatten och för att få fram sterila vätskor på sjukhus.' },
        { typ: 'rubrik', text: 'Lösta ämnen går igenom nästan alla filter' },
        { typ: 'text', text: 'Även de finaste vanliga filtren släpper igenom vatten med lösta joner och molekyler. För att ta bort saltet ur havsvatten med ett filter krävs ett särskilt membran, och vattnet måste pressas igenom med mycket högt tryck. Det används i anläggningar som gör dricksvatten av havsvatten.' }
      ]
    },
    {
      id: 'separatorn', titel: 'Mjölkseparatorn arbetar utan stopp',
      block: [
        { typ: 'rubrik', text: 'Mjölken strömmar in och två strömmar kommer ut' },
        { typ: 'text', text: 'En laboratoriecentrifug måste stängas av mellan varje prov. Gustaf de Lavals separator kunde i stället arbeta hela tiden. Mjölken leds in i en snurrande trumma. Skummjölken, som har högre densitet, pressas ut mot kanten och leds ut genom ett rör. Grädden, som har lägre densitet, samlas närmare mitten och leds ut genom ett annat rör. Uppfinningen gjorde det möjligt att skilja grädde från stora mängder mjölk på kort tid, och den blev grunden för ett svenskt världsföretag.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att filtrering skiljer efter kornstorlek och centrifugering efter densitet. Det stämmer. Fördjupningen visar varför centrifugen är så snabb, hur fina filter kan vara och hur en separator kan arbeta utan stopp.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'I en centrifug blir kraften utåt tusentals gånger större än tyngdkraften. Därför tar separationen minuter i stället för timmar.',
          'Filter finns med mycket olika porstorlek. Membranfilter kan stoppa bakterier, men lösta joner går igenom nästan alla filter.',
          'En mjölkseparator leder in mjölk och leder ut skummjölk och grädde i två rör, utan att stanna.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
