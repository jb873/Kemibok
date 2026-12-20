/* 📗 ENKEL – ur doc/leveranser/kolvaten/Kap2-D2-C-Isomerer-och-omattade-kolvaten-alla-nivaer-v3.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Kolväten kan se olika ut fast de har samma formel' },
        { typ: 'text', text: 'Hittills har kolatomerna suttit på rad med ett streck mellan sig. I den här texten ser du två nya sätt att bygga. Kedjan kan grena sig, och kolatomerna kan sitta ihop med två eller tre streck.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad *isomerer|isomer* är',
          'vad *alkener|alken* och *alkyner|alkyn* är, och hur de får sina namn',
          'vad mättat och omättat betyder'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'isomerer', titel: 'Isomerer har samma summaformel men olika strukturformel',
      block: [
        { typ: 'rubrik', text: 'Med fyra kolatomer finns det två sätt' },
        { typ: 'text', text: 'Så länge en kolkedja har en, två eller tre kolatomer finns det bara ett sätt att sätta ihop den.' },
        { typ: 'text', text: 'Men med fyra kolatomer går det att bygga på två olika sätt.' },
        { typ: 'text', text: 'Det ena sättet är en rak kedja: alla fyra kolatomer efter varandra. Den formen kallas n-butan, där n står för normal.' },
        { typ: 'text', text: 'Det andra sättet är en grenad kedja: tre kolatomer på rad, och den fjärde sitter fast på mittenkolatomen som en gren. Den formen kallas isobutan.' },
        // [BILD C1: befintlig k2-c1, n-butan och isobutan. Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k2-c1.svg', bredd: 760, hojd: 340, beskrivning: 'Två strukturformler. Till vänster butan som en rak kedja av fyra kolatomer, till höger som en grenad kedja där den fjärde kolatomen sitter som en gren på mitten. Under båda står summaformeln C₄H₁₀.', bildtext: 'Samma fyra kolatomer och samma tio väteatomer — men två olika ämnen.' },
        { typ: 'rubrik', text: 'Samma formel, olika ämnen' },
        { typ: 'text', text: 'Räkna atomerna i båda molekylerna. Fyra kolatomer i båda. Tio väteatomer i båda. Summaformeln blir alltså \\(\\ce{C4H10}\\) för dem båda.' },
        { typ: 'text', text: 'Men strukturformlerna ser olika ut, eftersom atomerna sitter ihop på olika sätt. Och det räcker för att det ska bli två olika ämnen.' },
        { typ: 'text', text: 'Ämnen som har samma summaformel men olika strukturformel kallas *isomerer|isomer*.' },
        { typ: 'rubrik', text: 'Olika form ger olika egenskaper' },
        { typ: 'text', text: 'n-butan och isobutan är inte samma ämne. Det syns på kokpunkterna. n-butan kokar vid ungefär −0,5 °C. Isobutan kokar vid ungefär −12 °C. Isobutan blir alltså gas lättare.' },
        { typ: 'text', text: 'Den raka molekylen kan ligga tätt intill sina grannar, längs hela sin längd. Den grenade är rundare och kommer inte lika nära. Då dras molekylerna svagare till varandra, och det behövs mindre energi för att slita loss dem.' },
        { typ: 'rubrik', text: 'Fler kolatomer ger fler möjligheter' },
        { typ: 'text', text: 'Metan, etan och propan har inga isomerer. Butan har två. Pentan har tre. Oktan har arton.' },
        { typ: 'text', text: 'Antalet växer snabbt när molekylerna blir större. Det är en av förklaringarna till att det finns så många olika kolföreningar.' }
      ]
    },
    {
      id: 'dubbelbindning', titel: 'Kolatomer kan binda med dubbel- och trippelbindningar',
      block: [
        { typ: 'rubrik', text: 'Två kolatomer kan dela på mer än ett elektronpar' },
        { typ: 'text', text: 'Ett streck mellan två kolatomer betyder ett delat elektronpar. Men två kolatomer kan dela på fler än ett par.' },
        { typ: 'text', text: 'Delar de på två par blir det en *dubbelbindning*, som ritas med två streck. Delar de på tre par blir det en *trippelbindning*, med tre streck.' },
        { typ: 'text', text: 'Varje kolatom ska fortfarande ha fyra bindningar sammanlagt. Går två av dem till samma granne finns färre kvar till väte.' },
        { typ: 'rubrik', text: 'Färre bindningar över betyder färre väteatomer' },
        { typ: 'text', text: 'Ta två kolatomer som sitter ihop med en enkelbindning. Varje kolatom har tre bindningar kvar. De går till väteatomer. Tre plus tre blir sex. Ämnet heter etan och har formeln \\(\\ce{C2H6}\\)⁠.' },
        { typ: 'text', text: 'Ta nu samma två kolatomer med en dubbelbindning. Varje kolatom har bara två bindningar kvar. Två plus två blir fyra väteatomer. Ämnet heter eten och har formeln \\(\\ce{C2H4}\\)⁠.' },
        { typ: 'text', text: 'Och med en trippelbindning är en bindning kvar på varje kolatom. En plus en blir två väteatomer. Ämnet heter etyn och har formeln \\(\\ce{C2H2}\\)⁠.' },
        { typ: 'text', text: 'Ju fler streck mellan kolatomerna, desto färre väteatomer får plats.' },
        { typ: 'rubrik', text: 'Dubbelbindningen kan sitta på olika ställen' },
        { typ: 'text', text: 'Tänk dig fyra kolatomer på rad. Dubbelbindningen kan sitta mellan den första och andra kolatomen. Eller så kan den sitta mellan den andra och tredje.' },
        { typ: 'text', text: 'Det ger två olika ämnen. Det första heter 1-⁠buten och det andra 2-⁠buten. Siffran visar var dubbelbindningen sitter. Båda har summaformeln \\(\\ce{C4H8}\\)⁠, så de är isomerer.' },
        { typ: 'text', text: 'Samma sak går att göra med en trippelbindning. Då heter ämnena 1-⁠butyn och 2-⁠butyn.' },
        // [BILD C2: befintlig k2-c2, Etan, eten och etyn. Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k2-c2.svg', bredd: 760, hojd: 260, beskrivning: 'Tre molekyler med två kolatomer vardera. Etan har ett streck mellan kolatomerna och tre väteatomer på var, eten har två streck och två väteatomer, etyn har tre streck och en väteatom. Under varje molekyl står namnet och summaformeln.', bildtext: 'Samma två kolatomer i alla tre. Ju fler streck mellan dem, desto färre väteatomer får plats.' }
      ]
    },
    {
      id: 'mattade', titel: 'Alkener och alkyner har namn som slutar på -en och -yn',
      block: [
        { typ: 'rubrik', text: 'Kolväten med dubbelbindning heter alkener' },
        { typ: 'text', text: 'Ett kolväte med en dubbelbindning mellan kolatomerna kallas en *alken*. Namnen slutar på -⁠en: eten, propen, buten.' },
        { typ: 'text', text: 'Jämför med alkanerna. Etan blir eten. Propan blir propen. Butan blir buten. Början av namnet är densamma, det är slutet som ändras.' },
        { typ: 'rubrik', text: 'Kolväten med trippelbindning heter alkyner' },
        { typ: 'text', text: 'Ett kolväte med en trippelbindning kallas en *alkyn*. Namnen slutar på -⁠yn: etyn, propyn, butyn.' },
        { typ: 'text', text: 'Etyn har ett äldre namn som fortfarande används: acetylen. Den brinner med en mycket het låga och används därför vid gassvetsning, när man smälter ihop metall.' },
        { typ: 'text', text: 'Slutet på namnet visar alltså bindningen. -⁠an betyder bara enkelbindningar, -⁠en en dubbelbindning och -⁠yn en trippelbindning.' },
        { typ: 'rubrik', text: 'Mättat betyder full av väte' },
        { typ: 'text', text: 'Alkanerna har bara enkelbindningar. De innehåller så många väteatomer som över huvud taget får plats. Man säger att de är *mättade|mättat kolväte*.' },
        { typ: 'text', text: 'Alkener och alkyner har dubbel- eller trippelbindningar och därför färre väteatomer. De är *omättade|omättat kolväte*. Det finns plats för fler atomer.' },
        { typ: 'text', text: 'Omättade kolväten är mer *reaktiva*. Det betyder att de lättare reagerar med andra ämnen.' },
        { typ: 'rubrik', text: 'Ett omättat kolväte kan bli mättat' },
        { typ: 'text', text: 'Det här sker i tre steg:' },
        { typ: 'numrerad', punkter: [
          'En etenmolekyl möter en vätgasmolekyl.',
          'Dubbelbindningen mellan kolatomerna öppnas, så att varje kolatom får en bindning ledig.',
          'Väteatomerna fäster på de lediga bindningarna, och etan bildas.'
        ] },
        { typ: 'text', text: '\\[\\text{eten} + \\text{vätgas} \\rightarrow \\text{etan}\\]' },
        { typ: 'text', text: '\\[\\ce{C2H4 + H2 -> C2H6}\\]' },
        { typ: 'text', text: 'Etan är mättat. En sådan reaktion kallas en *additionsreaktion*, eftersom något läggs till. Eten kan också reagera med vatten. Då bildas etanol, som är alkoholen i vin och öl:' },
        { typ: 'text', text: '\\[\\text{eten} + \\text{vatten} \\rightarrow \\text{etanol}\\]' },
        { typ: 'text', text: '\\[\\ce{C2H4 + H2O -> C2H5OH}\\]' },
        { typ: 'text', text: 'Eten används också för att få frukt att mogna. Bananer plockas omogna och får mogna med eten när de har kommit fram till affären.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: isomerer har samma summaformel men olika strukturformel, och omättade kolväten har dubbel- eller trippelbindningar som kan öppnas så att fler atomer fäster.' },
        // [BILD C3: befintlig k2-c3, Tre serier kolväten. Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k2-c3.svg', bredd: 760, hojd: 250, beskrivning: 'En tabell med tre rader för alkaner, alkener och alkyner. Kolumnerna visar namnändelse, bindningen mellan kolatomerna ritad som ett, två eller tre streck, den allmänna formeln, och ett exempel med två kolatomer.', bildtext: 'Tre serier kolväten. Det enda som skiljer dem är bindningen mellan kolatomerna.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Isomerer har samma summaformel men olika strukturformel. n-butan och isobutan är isomerer.',
          'En alken har en dubbelbindning och ett namn som slutar på -⁠en. En alkyn har en trippelbindning och ett namn som slutar på -⁠yn.',
          'I 1-⁠buten och 2-⁠buten visar siffran var dubbelbindningen sitter.',
          'Alkaner är mättade. Alkener och alkyner är omättade och mer reaktiva.',
          'När dubbelbindningen öppnas kan fler atomer fästa. Eten och vätgas blir etan.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
