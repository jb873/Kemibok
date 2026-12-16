/* 📕 FÖRDJUPNING – ur doc/leveranser/amnens-egenskaper/Kap1-D6-D-Magnetism-och-analys-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Analysen kan gå djupare' },
        { typ: 'text', text: 'Standardtexten visar att järn är magnetiskt och att kalkvatten grumlas av koldioxid. Här ser vi varför rostfritt stål ofta inte är magnetiskt fast det mest är järn, hur en låga kan avslöja vilken metall ett salt innehåller, och vad det vita i kalkvattnet är.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'att magnetismen beror på hur atomerna är ordnade, inte bara på vilket atomslag det är',
          'hur ett *flamprov* går till',
          'att grumlingen i kalkvattnet är samma salt som kalksten'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'ordningen', titel: 'Magnetismen beror på hur atomerna är ordnade',
      block: [
        { typ: 'rubrik', text: 'Rostfritt stål är ofta inte magnetiskt' },
        { typ: 'text', text: 'Vanligt stål dras till en magnet. Men en diskbänk eller ett bestick av rostfritt stål gör det ofta inte, trots att det mest består av järn. I rostfritt stål finns också krom och nickel, och de gör att järnatomerna sitter i ett annat mönster. I det mönstret samverkar atomerna inte på det sätt som behövs för att metallen ska bli magnetisk. Magnetismen beror alltså inte bara på vilket atomslag det är, utan också på hur atomerna är ordnade.' },
        { typ: 'rubrik', text: 'Temperaturen spelar roll' },
        { typ: 'text', text: 'Om järn värms över 770 °C slutar det att dras till en magnet, och när det svalnar blir det magnetiskt igen. Metallen gadolinium är tvärtom bara magnetisk när den är kallare än ungefär 20 °C. Därför står det ”vid rumstemperatur” när man räknar upp järn, kobolt och nickel.' }
      ]
    },
    {
      id: 'flamprov', titel: 'En låga kan avslöja metallen i ett salt',
      block: [
        { typ: 'rubrik', text: 'Varje metall ger sin egen färg' },
        { typ: 'text', text: 'I delkapitlet om periodiska systemet såg du att alkalimetallerna ger lågor med olika färg. Det kan användas för att analysera ett salt. Man doppar en ren metalltråd i saltet och håller den i en låga. Litium ger en röd låga, natrium en gul och kalium en violett. Kopparsalter ger en blågrön låga. Det kallas ett *flamprov*.' },
        { typ: 'text', text: 'Natriumets gula färg är så stark att den lätt döljer andra färger. Även lite koksalt på tråden kan därför störa provet, och tråden måste vara ren. Det är en felkälla att ta upp i diskussionen.' }
      ]
    },
    {
      id: 'kalkvatten', titel: 'Grumlingen i kalkvattnet är kalksten',
      block: [
        { typ: 'rubrik', text: 'Koldioxiden bildar ett salt som inte löser sig' },
        { typ: 'text', text: 'Kalkvatten är en lösning av kalciumhydroxid i vatten. När koldioxid leds ner i den reagerar koldioxiden och bildar kalciumkarbonat. Kalciumkarbonat är ett salt som knappt löser sig i vatten, och därför bildas små vita korn som gör vätskan grumlig. Det är samma salt som kalksten och marmor består av, och som du läste om i texten om jonbindning.' },
        { typ: 'text', text: 'Leder man ner mycket koldioxid under lång tid kan grumlingen försvinna igen. Då har ett annat salt bildats som löser sig i vatten. Därför ska man titta på kalkvattnet medan gasen bubblar ner.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att järn, kobolt och nickel är magnetiska och att kalkvatten grumlas av koldioxid. Det stämmer. Fördjupningen visar att magnetismen beror på hur atomerna är ordnade och på temperaturen, och att grumlingen är ett salt som eleven redan känner till.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Magnetismen beror på hur atomerna är ordnade. Rostfritt stål är ofta inte magnetiskt, och järn slutar vara magnetiskt över 770 °C.',
          'I ett flamprov ger metallen i ett salt lågan en egen färg: litium rött, natrium gult, kalium violett och koppar blågrönt.',
          'Grumlingen i kalkvattnet är kalciumkarbonat, samma salt som kalksten.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
