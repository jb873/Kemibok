/* 📕 FÖRDJUPNING – ur doc/leveranser/livets-molekyler/Kap2-D6-B-Fetter-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Dubbelbindningarna avgör mycket' },
        { typ: 'text', text: 'Standardtexten säger att dubbelbindningen ger en knyck, att transfett är rakt och att omega-3 har sin första dubbelbindning vid den tredje kolatomen. Här ser vi varför knycken uppstår, hur omega-namnet räknas fram, varför omättat fett härsknar snabbare än mättat, och varför fett ger mer energi än kolhydrater.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad *cis* och *trans* betyder, och varför de ger olika form',
          'hur man räknar fram om en fettsyra är omega-3 eller omega-6',
          'hur fett *härsknar*, och varför oljor förvaras mörkt och svalt',
          'varför fett ger ungefär dubbelt så mycket energi per gram som kolhydrater'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'cistrans', titel: 'Knycken beror på vilken sida kedjan fortsätter',
      block: [
        { typ: 'rubrik', text: 'Cis och trans' },
        { typ: 'text', text: 'En dubbelbindning går inte att vrida på. Därför spelar det roll på vilken sida av dubbelbindningen kedjan fortsätter. Om båda delarna av kedjan sitter på samma sida kallas formen *cis*, och då får kedjan en knyck. Om de sitter på var sin sida kallas formen *trans*, och då fortsätter kedjan nästan rakt, trots dubbelbindningen.' },
        { typ: 'text', text: 'Nästan alla omättade fettsyror i växter och fisk är cis. Det beror på att enzymerna som bygger fettsyrorna gör dem så. Vid delvis härdning kan en del dubbelbindningar lossna och sluta sig igen, och då kan de hamna i trans-formen. Små mängder transfett bildas också naturligt i magen hos idisslare, och därför finns lite transfett i mjölk och kött från kor och får. EU:s gräns gäller bara det industriellt framställda transfettet.' },
        // [BILD K5: ny k6-b3, Cis och trans. Modell. Två fettsyrekedjor ritade som sicksacklinjer under varandra, med dubbelbindningen markerad i signaturfärg. Den övre (cis) har kedjan på samma sida och en tydlig knyck. Den nedre (trans) har kedjan på var sin sida och är nästan rak. Alt: ”Två fettsyror med en dubbelbindning var. I cis-formen fortsätter kedjan på samma sida och får en knyck. I trans-formen fortsätter den på var sin sida och blir nästan rak.” Bildtext Fördjupning: ”Samma dubbelbindning, två former. Cis ger en knyck, trans en nästan rak kedja.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-b3.svg', bredd: 600, hojd: 348, beskrivning: 'Två fettsyror med en dubbelbindning var. I cis-formen fortsätter kedjan på samma sida och får en knyck. I trans-formen fortsätter den på var sin sida och blir nästan rak.', bildtext: 'Samma dubbelbindning, två former. Cis ger en knyck, trans en nästan rak kedja.' }
      ]
    },
    {
      id: 'omega', titel: 'Omega-namnet räknas från kedjans ände',
      block: [
        { typ: 'rubrik', text: 'Räkna från änden utan karboxylgrupp' },
        { typ: 'text', text: 'Kemister brukar numrera kolatomerna i en fettsyra från karboxylgruppen. Omega-namnet räknar i stället från den andra änden. Omega är den sista bokstaven i det grekiska alfabetet. Man börjar med den sista kolatomen som nummer ett och räknar tills man når den första dubbelbindningen. Sitter den vid kolatom nummer tre är fettsyran en omega-3-fettsyra. Sitter den vid nummer sex är det en omega-6-fettsyra.' },
        { typ: 'rubrik', text: 'Ett exempel' },
        { typ: 'text', text: 'Alfa-linolensyra finns i rapsolja och linfrö. Den har arton kolatomer och tre dubbelbindningar. Räknat från änden utan karboxylgrupp börjar den första dubbelbindningen vid kolatom nummer tre, så alfa-linolensyra är en omega-3-fettsyra. Linolsyra, som finns i solrosolja, har också arton kolatomer men två dubbelbindningar. Den första sitter vid kolatom nummer sex, så linolsyra är en omega-6-fettsyra. Fet fisk innehåller längre omega-3-fettsyror, EPA och DHA, med fem och sex dubbelbindningar.' },
        // [BILD K6: ny k6-b4, Omega-3 räknas från änden. Förebild SpK s. 200. Modell. Alfa-linolensyra ritad som en sicksacklinje med 18 kolatomer, karboxylgruppen COOH till vänster. Kolatomerna numrerade 1, 2, 3 från högra änden i signaturfärg, med en pil märkt ”omega-änden”. De tre dubbelbindningarna ritade som dubbla streck. Alt: ”En fettsyra med 18 kolatomer och tre dubbelbindningar. Kolatomerna räknas från änden utan karboxylgrupp, och den första dubbelbindningen börjar vid kolatom nummer tre.” Bildtext Fördjupning: ”Räkna från omega-änden. Första dubbelbindningen vid kolatom 3: omega-3.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-b4.svg', bredd: 620, hojd: 181, beskrivning: 'En fettsyra med 18 kolatomer och tre dubbelbindningar. Kolatomerna räknas från änden utan karboxylgrupp, och den första dubbelbindningen börjar vid kolatom nummer tre.', bildtext: 'Räkna från omega-änden. Första dubbelbindningen vid kolatom 3: omega-3.' }
      ]
    },
    {
      id: 'harskning', titel: 'Fett härsknar på två sätt',
      block: [
        { typ: 'rubrik', text: 'Vatten frigör fettsyror' },
        { typ: 'text', text: 'Fett som har stått länge kan härskna och få en obehaglig lukt och smak. Det kan ske på två sätt. Det första är hydrolys. Vatten bryter esterbindningarna, och fria fettsyror bildas. Korta fettsyror luktar starkt. Smörsyran, med fyra kolatomer, ger härsket smör dess lukt. Du mötte den i delkapitlet om organiska syror och estrar.' },
        { typ: 'rubrik', text: 'Syre angriper dubbelbindningarna' },
        { typ: 'text', text: 'Det andra sättet drabbar bara omättade fetter. Syre från luften reagerar med fettsyrorna vid dubbelbindningarna och startar en kedja av reaktioner som bryter sönder kedjorna. Då bildas små molekyler som luktar illa. Ju fler dubbelbindningar ett fett har, desto snabbare härsknar det. Fiskolja härsknar därför snabbare än olivolja. Ljus och värme gör att reaktionerna går fortare, och därför säljs oljor ofta i mörka flaskor och ska förvaras svalt. E-vitamin skyddar fettsyrorna, som du läser om i text F.' }
      ]
    },
    {
      id: 'energi', titel: 'Fett ger mycket energi',
      block: [
        { typ: 'rubrik', text: 'Lite syre, mycket energi' },
        { typ: 'text', text: 'Ett gram fett ger ungefär 37 kilojoule, medan ett gram kolhydrat eller protein ger ungefär 17 kilojoule. Förklaringen finns i molekylerna. En fettsyra består nästan bara av kol och väte, med syre bara i karboxylgruppen. Glukos har en syreatom för varje kolatom. När ämnena bryts ner i cellandningen binds kol- och väteatomerna till syre och bildar koldioxid och vatten. Ju mindre syre molekylen redan har, desto mer energi frigörs. Det är samma skäl som gör att bensin ger mer energi per kilogram än etanol, som du läste om i delkapitlet om alkoholer.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att dubbelbindningen ger en knyck, att transfett är rakt och att fett ger mycket energi. Det stämmer. Fördjupningen visar att knycken beror på vilken sida kedjan fortsätter på, att omega-namnet räknas från kedjans ände, att dubbelbindningarna är fettets svaga punkt när syre angriper, och att fettets energi hänger ihop med hur lite syre det innehåller.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'I cis-formen fortsätter kedjan på samma sida om dubbelbindningen och får en knyck. I trans-formen blir den nästan rak. Naturens fettsyror är nästan alltid cis.',
          'Omega-namnet räknas från kedjans ände utan karboxylgrupp. Alfa-linolensyra är omega-3 och linolsyra omega-6.',
          'Fett härsknar när vatten frigör korta fettsyror och när syre reagerar vid dubbelbindningarna. Fleromättat fett härsknar snabbast.',
          'Fett ger ungefär 37 kJ per gram och kolhydrater ungefär 17 kJ, eftersom fettsyrorna innehåller lite syre.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
