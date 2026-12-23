/* 📕 FÖRDJUPNING – ur doc/leveranser/vetenskapligt-arbete/Kap0-D1-A-Hur-ny-kunskap-vaxer-fram-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Kunskapen byggs av många försök' },
        { typ: 'text', text: 'Standardtexten visar att ett försök kan fälla en hypotes utan att visa vad som är rätt. Här följer vi hur forskare efter van Helmont hittade den riktiga förklaringen, och hur en hel teori kan falla när nya mätningar inte passar in.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad van Helmont missade och hur andra forskare byggde vidare',
          'varför flogistonteorin byttes ut mot förklaringen med syre',
          'hur noggranna mätningar av massa kan avgöra mellan två teorier'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'vanhelmont', titel: 'Van Helmonts försök ledde vidare',
      block: [
        { typ: 'rubrik', text: 'Det som inte mättes' },
        { typ: 'text', text: 'Van Helmont mätte massan av trädet och jorden, men inte luften runt trädet och inte vattnet han hällde i. I hans försök syntes därför bara två möjliga källor: jorden och vattnet. När jorden uteslöts drog han slutsatsen att det måste vara vattnet. Det är ett vanligt misstag: om man bara mäter en del av det som kan påverka resultatet, kan slutsatsen bli fel även när mätningarna är noggranna.' },
        { typ: 'rubrik', text: 'Nya försök hittade luftens roll' },
        { typ: 'text', text: 'Drygt hundra år senare visade Joseph Priestley att en växt kan ”förbättra” luft i en sluten burk, så att ett ljus kan brinna i den igen. Kort därefter visade Jan Ingenhousz att växterna bara gör det i ljus. Med tiden förstod forskarna att växterna tar upp koldioxid och vatten och bildar socker och syrgas med hjälp av ljusets energi. Ingen av dem kunde ha hittat förklaringen ensam. Varje försök byggde på frågor som det förra lämnat obesvarade.' }
      ]
    },
    {
      id: 'flogiston', titel: 'En teori som föll',
      block: [
        { typ: 'rubrik', text: 'Flogistonteorin' },
        { typ: 'text', text: 'På 1700-talet förklarade många kemister förbränning med *flogistonteorin*. Enligt den innehåller allt som kan brinna ett ämne, flogiston, som lämnar ämnet när det brinner. Teorin förklarade många observationer, till exempel att trä blir till en liten mängd aska.' },
        { typ: 'rubrik', text: 'Massan avgjorde' },
        { typ: 'text', text: 'Men när metaller förbränns får resten större massa än metallen hade från början. Det passade inte ihop med att något skulle lämna metallen. Antoine Lavoisier gjorde noggranna mätningar av massan i slutna kärl på 1770-talet. Han visade att förbränning innebär att ett ämne förenar sig med en del av luften, som han kallade syre. Den totala massan var densamma före och efter. Flogistonteorin byttes ut mot förklaringen med syre, och samtidigt växte principen om att massan bevaras fram. Den läser du om i kapitlet Materia.' },
        // [BILD A4: ny v1-a4, två förklaringar till förbränning av en metall under varandra: flogiston lämnar metallen (massan borde minska) och syre förenas med metallen (massan ökar), jämförelse]
        { typ: 'figur', namn: 'bild', bild: 'img/v1-a4.svg', bredd: 440, hojd: 209, beskrivning: 'Två förklaringar under varandra. Överst lämnar gula prickar för flogiston en metallbit, och massan borde minska. Under sitter röda syreatomer på metallbitens yta, och massan ökar.', bildtext: 'Flogistonteorin kunde inte förklara att metallen fick större massa. Förklaringen med syre kunde det.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att teorier kan ändras när nya resultat motsäger dem. Det stämmer. Fördjupningen visar hur det går till i verkligheten: det tar ofta många forskare och lång tid, och noggranna mätningar av massa kan vara det som avgör.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Van Helmont mätte inte luften, och därför blev hans slutsats om vattnet fel. Senare forskare visade att växter behöver ljus och tar upp något ur luften.',
          'Flogistonteorin förklarade förbränning med att ett ämne lämnar det som brinner.',
          'Metaller får större massa när de förbränns. Lavoisiers mätningar visade att de förenar sig med syre, och flogistonteorin byttes ut.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
