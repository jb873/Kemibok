/* 📕 FÖRDJUPNING – ur doc/leveranser/amnens-egenskaper/Kap1-D6-C-Smaltpunkt-kokpunkt-densitet-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Krafterna mellan molekylerna har namn' },
        { typ: 'text', text: 'Standardtexten säger att molekylerna i ämnen av molekyler hålls svagt ihop med varandra. Här får de krafterna namn, och vi ser hur de förklarar kokpunkter, varför is har ett glest mönster och varför en sjö är 4 °C vid botten på vintern.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad *van der Waals-krafter* och *vätebindningar|vätebindning* är och hur de påverkar kokpunkten',
          'varför vatten har störst densitet vid 4 °C',
          'varför lösta ämnen sänker fryspunkten, och hur det kan avslöja om ett ämne är rent'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'krafter', titel: 'Krafterna mellan molekyler avgör kokpunkten',
      block: [
        { typ: 'rubrik', text: 'Det är krafterna mellan molekylerna som bryts' },
        { typ: 'text', text: 'När vatten kokar är det inte bindningarna inne i vattenmolekylerna som bryts. Vattenångan består av hela vattenmolekyler. Det som övervinns är krafterna som håller ihop olika molekyler med varandra. Ju starkare de krafterna är, desto högre blir kokpunkten.' },
        { typ: 'rubrik', text: 'Van der Waals-krafter finns mellan alla molekyler' },
        { typ: 'text', text: 'Mellan alla molekyler finns svaga krafter som kallas *van der Waals-krafter*. De är starkare ju större molekylerna är. Det syns hos halogenerna: fluor kokar vid −188 °C, klor vid −34 °C, brom vid 59 °C och jod vid 184 °C. Molekylerna blir större nedåt i gruppen, och kokpunkterna stiger.' },
        { typ: 'rubrik', text: 'Vätebindningar håller ihop vattenmolekylerna' },
        { typ: 'text', text: 'Mellan polära vattenmolekyler finns en starkare kraft. Den svagt positiva väteatomen i en molekyl dras till den svagt negativa syreatomen i en annan molekyl. Den dragningen kallas *vätebindning*. Den är mycket svagare än en kovalent bindning, men mycket starkare än van der Waals-krafterna.' },
        { typ: 'text', text: 'Vätebindningarna syns på kokpunkten. Metan, \\(\\ce{CH4}\\)⁠, och vatten, \\(\\ce{H2O}\\)⁠, har molekyler av ungefär samma storlek. Men metan kokar vid −161 °C och vatten vid 100 °C. Skillnaden är vätebindningarna, som metanmolekylerna saknar.' },
        // [BILD C6: vätebindningar mellan vattenmolekyler, struktur: fyra vinklade vattenmolekyler där väteatomen i en molekyl pekar mot syreatomen i nästa, vätebindningarna som streckade linjer, δ+ vid väte och δ− vid syre]
        { typ: 'figur', namn: 'bild', bild: 'img/m6-c6.svg', bredd: 440, hojd: 196, beskrivning: 'Fyra vattenmolekyler där väteatomen i en molekyl är bunden med en streckad vätebindning till syreatomen i nästa.', bildtext: 'Den svagt positiva väteatomen dras till den svagt negativa syreatomen i nästa molekyl. Det är en vätebindning.' },
        { typ: 'text', text: 'Det är också vätebindningarna som håller vattenmolekylerna i det glesa, sexkantiga mönstret i is.' }
      ]
    },
    {
      id: 'fyra-grader', titel: 'Vatten har störst densitet vid 4 °C',
      block: [
        { typ: 'rubrik', text: 'Det tätaste vattnet lägger sig på botten' },
        { typ: 'text', text: 'När vatten kyls drar det ihop sig, som de flesta vätskor. Men under 4 °C börjar molekylerna ordna sig mot isens glesa mönster, och vattnet utvidgar sig igen. Vatten har därför störst densitet vid 4 °C.' },
        { typ: 'text', text: 'På hösten sjunker vattnet som har kylts till 4 °C ner till botten av en sjö. Det kallare vattnet stannar överst och fryser till is. Därför är vattnet vid botten av en djup sjö ungefär 4 °C hela vintern.' }
      ]
    },
    {
      id: 'fryspunkt', titel: 'Lösta ämnen sänker fryspunkten',
      block: [
        { typ: 'rubrik', text: 'Saltvatten fryser under 0 °C' },
        { typ: 'text', text: 'Om man löser ett ämne i vatten fryser lösningen vid en lägre temperatur än rent vatten. Havsvatten fryser vid ungefär −2 °C. Därför strös salt på vägar och gångbanor på vintern, och därför blandas glykol i bilens kylarvätska.' },
        { typ: 'rubrik', text: 'Smältpunkten avslöjar om ämnet är rent' },
        { typ: 'text', text: 'Samma sak gäller andra ämnen. Om ett fast ämne innehåller lite av ett annat ämne smälter det vid en lägre temperatur, och det smälter inte vid en bestämd temperatur utan under ett intervall. Därför kan man mäta smältpunkten för att se om ett ämne är rent. Det görs till exempel när läkemedel tillverkas.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att molekylerna hålls svagt ihop och att is har ett glest mönster. Det stämmer. Fördjupningen ger krafterna namn och visar att vätebindningarna förklarar både vattnets höga kokpunkt och isens glesa mönster.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'När ett ämne av molekyler kokar övervinns krafterna mellan molekylerna, inte bindningarna inne i dem.',
          'Van der Waals-krafter finns mellan alla molekyler och är starkare ju större molekylerna är. Halogenernas kokpunkter stiger nedåt i gruppen.',
          'Vätebindningar mellan vattenmolekyler förklarar varför vatten kokar vid 100 °C medan metan kokar vid −161 °C, och de håller ihop isens glesa mönster.',
          'Vatten har störst densitet vid 4 °C. Därför är botten av en djup sjö ungefär 4 °C på vintern.',
          'Lösta ämnen sänker fryspunkten. Ett orent ämne smälter vid lägre temperatur och under ett intervall.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
