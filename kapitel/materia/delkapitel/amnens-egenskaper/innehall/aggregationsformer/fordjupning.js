/* 📕 FÖRDJUPNING – ur doc/leveranser/amnens-egenskaper/Kap1-D6-B-Aggregationsformer-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Smältpunkten är en bestämd temperatur av en orsak' },
        { typ: 'text', text: 'Standardtexten visar att ämnen byter aggregationsform när de värms. Här ser vi vart värmen tar vägen medan isen smälter, varför vatten inte alltid kokar vid 100 °C, varför man fryser i blöta kläder och hur man räknar om till Fahrenheit.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'varför temperaturen står still medan ett ämne smälter eller kokar',
          'varför kokpunkten beror på *lufttrycket|lufttryck*',
          'varför avdunstning kyler, och hur man räknar om mellan Celsius och Fahrenheit'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'temperaturen-star-still', titel: 'Temperaturen står still när ämnet byter form',
      block: [
        { typ: 'rubrik', text: 'Värmen går åt till att flytta isär partiklarna' },
        { typ: 'text', text: 'Om man värmer is från −20 °C och mäter temperaturen hela tiden stiger den först. Vid 0 °C stannar den, trots att man fortsätter att värma. Först när all is har smält börjar temperaturen stiga igen. Samma sak händer vid 100 °C, där temperaturen står still tills allt vatten har kokat bort.' },
        { typ: 'text', text: 'Förklaringen är att värmen under tiden inte går till att få molekylerna att röra sig snabbare. Den går åt till att få dem att lämna sina platser i isen, eller att lämna vätskan helt. Temperaturen, som är ett mått på rörelseenergin, ändras därför inte. Det är också därför ett rent ämne har en bestämd smältpunkt och kokpunkt, som kan användas för att känna igen ämnet.' },
        // [BILD B5: uppvärmningskurva för vatten, struktur: temperatur mot tid, från −20 °C upp till 0 °C, vågrät sträcka vid 0 °C märkt ”is smälter”, stigning till 100 °C, vågrät sträcka vid 100 °C märkt ”vatten kokar”, sedan stigning]
        { typ: 'figur', namn: 'bild', bild: 'img/m6-b5.svg', bredd: 440, hojd: 236, beskrivning: 'Uppvärmningskurva för vatten där temperaturen står still vid 0 °C medan isen smälter och vid 100 °C medan vattnet kokar.', bildtext: 'Medan isen smälter och vattnet kokar står temperaturen still. Värmen går åt till att flytta isär molekylerna.' }
      ]
    },
    {
      id: 'tryck', titel: 'Kokpunkten beror på trycket',
      block: [
        { typ: 'rubrik', text: 'Bubblorna måste trycka undan luften' },
        { typ: 'text', text: 'När vatten kokar bildas bubblor av vattenånga inne i vätskan. Bubblorna kan bara bildas om ångan trycker lika hårt utåt som luften trycker på vattenytan. Är lufttrycket lägre räcker det med en lägre temperatur.' },
        { typ: 'text', text: 'På toppen av Mount Everest är lufttrycket ungefär en tredjedel av det vid havsytan. Där kokar vatten redan vid ungefär 70 °C, och det tar lång tid att koka mat. I en tryckkokare är trycket högre än vanligt, och vattnet kokar först vid ungefär 120 °C. Då blir maten klar snabbare. Därför skrivs ”vid normalt lufttryck” efter kokpunkter.' }
      ]
    },
    {
      id: 'avdunstning-kyler', titel: 'Avdunstning kyler',
      block: [
        { typ: 'rubrik', text: 'De snabbaste molekylerna lämnar ytan' },
        { typ: 'text', text: 'Molekylerna i en vätska rör sig olika snabbt. Det är de snabbaste som har tillräckligt med energi för att lämna ytan. Kvar blir de långsammare, och vätskans temperatur sjunker. Därför kyler svett huden, och därför fryser man i blöta kläder när det blåser. Vinden för bort vattenångan så att avdunstningen går fortare.' }
      ]
    },
    {
      id: 'fahrenheit', titel: 'Fahrenheit räknas om med en formel',
      block: [
        { typ: 'rubrik', text: 'Stegen på Fahrenheitskalan är mindre' },
        { typ: 'text', text: 'Mellan vattnets fryspunkt och kokpunkt finns 100 steg på Celsiusskalan men 180 steg på Fahrenheitskalan. En grad Celsius motsvarar alltså 1,8 grader Fahrenheit. Dessutom börjar Fahrenheitskalan 32 steg högre vid vattnets fryspunkt. Därför räknar man så här:' },
        { typ: 'text', text: '\\[\\text{grader Fahrenheit} = \\text{grader Celsius} \\cdot 1{,}8 + 32\\]' },
        { typ: 'text', text: 'Kroppstemperaturen 37 °C blir alltså' },
        { typ: 'text', text: '\\[37 \\cdot 1{,}8 + 32 \\approx 99\\,^{\\circ}\\text{F}\\]' },
        { typ: 'text', text: 'Absoluta nollpunkten, −273 °C, blir ungefär −460 °F.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att ett ämne smälter vid smältpunkten och kokar vid kokpunkten. Det stämmer. Fördjupningen visar att temperaturen står still medan det sker, och att kokpunkten bara gäller vid ett visst tryck.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Medan ett ämne smälter eller kokar står temperaturen still. Värmen går åt till att flytta isär partiklarna, inte till att öka deras fart.',
          'Kokpunkten beror på trycket. Vatten kokar vid ungefär 70 °C på Mount Everest och vid ungefär 120 °C i en tryckkokare.',
          'Avdunstning kyler, eftersom de snabbaste molekylerna lämnar ytan.',
          'För att räkna om till Fahrenheit multiplicerar man grader Celsius med 1,8 och lägger till 32. Absoluta nollpunkten är ungefär −460 °F.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
