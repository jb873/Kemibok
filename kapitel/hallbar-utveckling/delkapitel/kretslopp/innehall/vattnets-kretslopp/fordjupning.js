/* 📕 FÖRDJUPNING – ur doc/leveranser/hallbar-utveckling/Kap4-D3-A-Vattnets-kretslopp-alla-nivaer-v3.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Vattnet är ett ovanligt ämne' },
        { typ: 'text', text: 'De flesta ämnen har högre densitet som fasta än som flytande. Vatten är ett undantag. Här ser vi varför, och hur vattnets kretslopp flyttar inte bara vatten utan också energi.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur *vätebindningar|vätebindning* förklarar isens låga densitet',
          'varför vattnet på en sjöbotten ofta är 4 °C på vintern',
          'hur kretsloppet flyttar energi, och vad *uppehållstid* är'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'vatebindningar', titel: 'Vätebindningar ger vattnet dess egenskaper',
      block: [
        { typ: 'rubrik', text: 'Vattenmolekylerna drar i varandra' },
        { typ: 'text', text: 'I en vattenmolekyl drar syreatomen elektronerna i bindningarna lite närmare sig. Syret får därför en svag negativ laddning och väteatomerna en svag positiv. Molekylen är polär. Väteatomerna i en molekyl dras till syreatomerna i grannmolekylerna. Den attraktionen kallas *vätebindning*. Den är mycket svagare än bindningarna inuti molekylen, men den är starkare än attraktionen mellan de flesta andra små molekyler. Därför krävs det mycket energi för att en vattenmolekyl ska slita sig loss från ytan.' },
        { typ: 'rubrik', text: 'Isen är ett öppet nätverk' },
        { typ: 'text', text: 'När vatten fryser binder varje vattenmolekyl till fyra grannar med vätebindningar. Det bildar ett regelbundet nätverk med sexkantiga hålrum. Hålrummen gör att isen tar mer plats än vattnet. I flytande vatten bryts och bildas vätebindningarna hela tiden, och molekylerna kan packas tätare.' },
        { typ: 'rubrik', text: 'Därför är bottnen 4 °C' },
        { typ: 'text', text: 'Flytande vatten har störst densitet vid ungefär 4 °C. När en sjö kyls av på hösten sjunker vatten som har den temperaturen till botten. Vatten som är kallare än 4 °C har lägre densitet och stannar vid ytan, där det till slut fryser. Därför har vattnet vid bottnen av en djup sjö ofta en temperatur på ungefär 4 °C hela vintern.' }
      ]
    },
    {
      id: 'energin', titel: 'Kretsloppet flyttar energi',
      block: [
        { typ: 'rubrik', text: 'Avdunstning tar upp energi och kondensation avger den' },
        { typ: 'text', text: 'För att en vattenmolekyl ska lämna ytan behövs energi, och den tas från vattnet som blir kvar. När vattenångan kondenserar i ett moln avges samma mängd energi till luften. Vattnet tar alltså upp energi där det avdunstar, till exempel vid varma hav, och avger den där det kondenserar, ofta högt upp och långt därifrån. Den energin driver vindar och kraftiga åskväder.' },
        { typ: 'rubrik', text: 'Uppehållstid' },
        { typ: 'text', text: 'Den genomsnittliga tid som vatten stannar i en del av kretsloppet kallas *uppehållstid*. I luften stannar en vattenmolekyl i genomsnitt omkring en vecka innan den faller som nederbörd. I havet stannar den i genomsnitt flera tusen år, och i stora glaciärer kan den stanna ännu längre. Ett ämne som har förorenat luften kan alltså sköljas ut snabbt, medan en förorening i grundvatten eller i havet kan finnas kvar mycket länge.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten förklarar avdunstning och isens densitet med molekylernas rörelse och mönster. Det stämmer. Fördjupningen visar att vätebindningarna ligger bakom båda, och att kretsloppet flyttar energi lika väl som vatten.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Vattenmolekyler är polära och drar i varandra med vätebindningar. Det krävs mycket energi för att slita loss en molekyl.',
          'I is bildar vätebindningarna ett öppet nätverk med hålrum. Därför har is lägre densitet än vatten.',
          'Vatten har störst densitet vid ungefär 4 °C, och därför är bottenvattnet i en djup sjö ofta 4 °C på vintern.',
          'Avdunstning tar upp energi och kondensation avger den. Uppehållstiden för vatten är omkring en vecka i luften och flera tusen år i havet.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
