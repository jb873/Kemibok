/* 📘 STANDARD – ur doc/leveranser/kolvaten/Kap2-D2-C-Isomerer-och-omattade-kolvaten-alla-nivaer-v3.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Kolväten kan se olika ut fast de har samma formel' },
        { typ: 'text', text: 'Hittills har du mött alkaner som raka kedjor med enkelbindningar mellan kolatomerna. Det mönstret kan brytas på två sätt.' },
        { typ: 'text', text: 'Samma antal atomer kan sitta ihop i olika ordning, så att kedjan blir rak eller grenad. Och kolatomerna kan bindas till varandra på olika sätt, med dubbel- eller trippelbindningar i stället för enkla. I båda fallen bildas nya ämnen av samma slags atomer.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad *isomerer|isomer* är, och varför de har olika egenskaper',
          'hur dubbel- och trippelbindningar ger *alkener|alken* och *alkyner|alkyn*, och hur de namnges',
          'vad mättade och omättade kolväten är, och hur ett omättat kolväte kan bli mättat'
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
        { typ: 'rubrik', text: 'Fyra kolatomer kan sitta ihop på två sätt' },
        { typ: 'text', text: 'Med fyra kolatomer finns för första gången mer än ett sätt att koppla ihop kedjan.' },
        { typ: 'text', text: 'Butan kan byggas som en rak kedja, där alla fyra kolatomer sitter efter varandra. Den formen kallas n-butan, där n står för normal. Samma fyra kolatomer kan också sättas ihop som en grenad kedja: tre kolatomer på rad och den fjärde som en sidogren på mittenkolatomen. Den formen kallas isobutan.' },
        { typ: 'text', text: 'Båda innehåller fyra kolatomer och tio väteatomer, alltså \\(\\ce{C4H10}\\)⁠. Summaformeln är densamma, men strukturformlerna är olika. Ämnen som har samma summaformel men olika strukturformel kallas *isomerer|isomer*.' },
        // [BILD C1: befintlig k2-c1, n-butan och isobutan. Kokpunkten under n-butan: ”0 °C” → ”−0,5 °C”. Alt: ”molekylformeln C₄H₁₀” → ”summaformeln C₄H₁₀”. Bildtext Standard: ”samma molekylformel” → ”samma summaformel”. Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k2-c1.svg', bredd: 760, hojd: 340, beskrivning: 'Två strukturformler. Till vänster butan som en rak kedja av fyra kolatomer, till höger som en grenad kedja där den fjärde kolatomen sitter som en gren på mitten. Under båda står summaformeln C₄H₁₀.', bildtext: 'n-butan och isobutan har samma summaformel men olika strukturformel. De är isomerer.' },
        { typ: 'rubrik', text: 'Olika form ger olika egenskaper' },
        { typ: 'text', text: 'Isomerer är inte samma ämne. n-butan kokar vid ungefär −0,5 °C, isobutan vid ungefär −12 °C. Isobutan övergår alltså lättare till gas.' },
        { typ: 'text', text: 'Förklaringen är densamma som när du jämförde korta och långa kolkedjor. Den raka molekylen kan ligga tätare intill sina grannar, och attraktionen mellan molekylerna blir starkare. Den grenade molekylen är rundare och mer kompakt. Den kommer inte lika nära, attraktionen blir svagare, och det krävs mindre energi för att skilja molekylerna åt.' },
        { typ: 'text', text: 'Samma atomslag och samma antal atomer räcker alltså inte för att två ämnen ska vara lika. Också formen spelar roll.' },
        { typ: 'rubrik', text: 'Ju längre kedjan är, desto fler isomerer finns det' },
        { typ: 'text', text: 'Metan, etan och propan har inga isomerer, eftersom det bara finns ett sätt att koppla ihop dem. Butan har två. Pentan har tre. Oktan har arton.' },
        { typ: 'text', text: 'Antalet växer snabbt när molekylerna blir större, och det är en av förklaringarna till att det finns så många olika organiska ämnen.' }
      ]
    },
    {
      id: 'dubbelbindning', titel: 'Kolatomer kan binda med dubbel- och trippelbindningar',
      block: [
        { typ: 'rubrik', text: 'Två kolatomer kan dela flera elektronpar' },
        { typ: 'text', text: 'Som du såg i delkapitlet om kemiska bindningar kan två atomer dela mer än ett elektronpar. I en *dubbelbindning* delar två kolatomer två elektronpar, och bindningen ritas med två streck. I en *trippelbindning* delar de tre par, ritade med tre streck. Kolatomen ska fortfarande ha fyra bindningar sammanlagt. Går två av dem till samma grannatom finns färre kvar till andra atomer.' },
        { typ: 'rubrik', text: 'Färre väteatomer får plats' },
        { typ: 'text', text: 'Det är den begränsningen som avgör hur många väteatomer som ryms.' },
        { typ: 'text', text: 'Sitter två kolatomer ihop med en enkelbindning har varje kolatom tre bindningar kvar till väte. Ämnet blir etan, \\(\\ce{C2H6}\\)⁠. Med en dubbelbindning går två bindningar åt mellan kolatomerna, och bara två återstår till väte på varje. Ämnet blir eten, \\(\\ce{C2H4}\\)⁠. Med en trippelbindning återstår en bindning till väte på varje kolatom. Ämnet blir etyn, \\(\\ce{C2H2}\\)⁠.' },
        { typ: 'text', text: 'Principen är alltså: ju fler bindningar mellan kolatomerna, desto färre väteatomer får plats. Alla tre ämnena har två kolatomer, men olika summaformler.' },
        // [BILD C2: befintlig k2-c2, Etan, eten och etyn. Alt: ”namnet och molekylformeln” → ”namnet och summaformeln”. Bildtexterna oförändrade]
        { typ: 'figur', namn: 'bild', bild: 'img/k2-c2.svg', bredd: 760, hojd: 260, beskrivning: 'Tre molekyler med två kolatomer vardera. Etan har ett streck mellan kolatomerna och tre väteatomer på var, eten har två streck och två väteatomer, etyn har tre streck och en väteatom. Under varje molekyl står namnet och summaformeln.', bildtext: 'Varje extra bindning mellan kolatomerna tar en bindning som annars hade gått till väte.' },
        { typ: 'rubrik', text: 'Dubbelbindningen kan sitta på olika ställen' },
        { typ: 'text', text: 'I en längre kedja kan dubbelbindningen sitta på olika platser. I en kedja med fyra kolatomer kan den sitta mellan första och andra kolatomen, eller mellan andra och tredje.' },
        { typ: 'text', text: 'Då får man 1-⁠buten och 2-⁠buten. Siffran i namnet visar var dubbelbindningen sitter. Båda har summaformeln \\(\\ce{C4H8}\\)⁠, men strukturformlerna är olika. Det är alltså en ny sorts isomeri: i förra avsnittet handlade skillnaden om rak eller grenad kedja, här om var dubbelbindningen sitter.' },
        { typ: 'text', text: 'Samma sak gäller trippelbindningen. I 1-⁠butyn sitter den mellan första och andra kolatomen, i 2-⁠butyn mellan andra och tredje. Båda har summaformeln \\(\\ce{C4H6}\\)⁠. Alkener och alkyner kan alltså vara isomerer på samma sätt som alkaner, fast skillnaden ligger i var bindningen sitter.' }
      ]
    },
    {
      id: 'mattade', titel: 'Alkener och alkyner har namn som slutar på -en och -yn',
      block: [
        { typ: 'rubrik', text: 'Kolväten med dubbelbindning kallas alkener' },
        { typ: 'text', text: 'Kolväten med en dubbelbindning mellan kolatomerna kallas *alkener|alken*, och namnen slutar på -⁠en: eten, propen, buten. Namnen bildas från samma stammar som alkanerna. Eten hör ihop med etan, propen med propan och buten med butan.' },
        { typ: 'text', text: 'Gruppen kallas alkenserien, och för en alken med en dubbelbindning i en öppen kedja gäller:' },
        { typ: 'text', text: '\\[\\mathrm{C}_{n}\\mathrm{H}_{2n}\\]' },
        { typ: 'rubrik', text: 'Kolväten med trippelbindning kallas alkyner' },
        { typ: 'text', text: 'Kolväten med en trippelbindning kallas *alkyner|alkyn*, med ändelsen -⁠yn: etyn, propyn, butyn. Serien kallas alkynserien:' },
        { typ: 'text', text: '\\[\\mathrm{C}_{n}\\mathrm{H}_{2n-2}\\]' },
        { typ: 'text', text: 'Etyn är också känt som acetylen. Det brinner med syrgas med en låga som blir över 3 000 °C och används vid gassvetsning.' },
        { typ: 'rubrik', text: 'Mättade och omättade kolväten' },
        { typ: 'text', text: 'Alkanerna har bara enkelbindningar och innehåller så många väteatomer som får plats. De kallas därför *mättade kolväten|mättat kolväte*. Alkener och alkyner har dubbel- eller trippelbindningar och därmed färre väteatomer. De kallas *omättade|omättat kolväte*.' },
        { typ: 'text', text: 'Omättade kolväten är mer *reaktiva* än mättade. Det betyder att de lättare reagerar med andra ämnen. Dubbel- eller trippelbindningen är den del av molekylen där nya atomer kan fästa.' },
        { typ: 'rubrik', text: 'Omättade kolväten kan bli mättade' },
        { typ: 'text', text: 'När eten reagerar med vätgas öppnas dubbelbindningen, och väteatomerna fäster på kolatomerna. Då bildas etan, som är mättat:' },
        { typ: 'text', text: '\\[\\text{eten} + \\text{vätgas} \\rightarrow \\text{etan}\\]' },
        { typ: 'text', text: '\\[\\ce{C2H4 + H2 -> C2H6}\\]' },
        { typ: 'text', text: 'En reaktion där två molekyler blir en, genom att en dubbel- eller trippelbindning öppnas, kallas en *additionsreaktion*. På samma sätt kan eten reagera med vatten. Då bildas etanol, som du möter i delkapitlet om alkoholer:' },
        { typ: 'text', text: '\\[\\text{eten} + \\text{vatten} \\rightarrow \\text{etanol}\\]' },
        { typ: 'text', text: '\\[\\ce{C2H4 + H2O -> C2H5OH}\\]' },
        { typ: 'text', text: 'Eten är därför en viktig råvara i industrin. Det används också för att få frukt att mogna. Bananer plockas omogna och får mogna i mognadsrum med eten när de har kommit fram. I nästa text ser du hur dubbelbindningen i eten kan användas för att göra plast.' },
        { typ: 'rubrik', text: 'Tre serier med tre formler' },
        { typ: 'text', text: 'Skillnaden mellan en alkan och en alken med lika många kolatomer är alltid två väteatomer. Mellan en alken och en alkyn är den också två. Ändelsen i namnet visar vilken sorts bindning som finns mellan kolatomerna, och formeln visar hur många väteatomer som ryms.' },
        // [BILD C3: befintlig k2-c3, Tre serier kolväten. Alt och bildtexter oförändrade]
        { typ: 'figur', namn: 'bild', bild: 'img/k2-c3.svg', bredd: 760, hojd: 250, beskrivning: 'En tabell med tre rader för alkaner, alkener och alkyner. Kolumnerna visar namnändelse, bindningen mellan kolatomerna ritad som ett, två eller tre streck, den allmänna formeln, och ett exempel med två kolatomer.', bildtext: 'Ändelsen visar bindningen, och formeln visar hur många väteatomer som ryms.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Isomerer har samma summaformel men olika strukturformel, som n-butan och isobutan. De är olika ämnen med olika kokpunkt.',
          'Ju fler kolatomer, desto fler isomerer. Butan har två, pentan tre och oktan arton.',
          'Kolväten med en dubbelbindning kallas alkener (-⁠en, \\(\\mathrm{C}_{n}\\mathrm{H}_{2n}\\)). Kolväten med en trippelbindning kallas alkyner (-⁠yn, \\(\\mathrm{C}_{n}\\mathrm{H}_{2n-2}\\)).',
          'Siffran i 1-⁠buten och 2-⁠buten visar var dubbelbindningen sitter. Alkener och alkyner kan vara isomerer på det sättet.',
          'Alkaner är mättade. Alkener och alkyner är omättade och mer reaktiva.',
          'I en additionsreaktion öppnas dubbelbindningen. Eten och vätgas ger etan, och eten och vatten ger etanol.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
