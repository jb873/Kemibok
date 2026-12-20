/* 📘 STANDARD – ur doc/leveranser/syror-och-estrar/Kap2-D5-A-Karboxylgruppen-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En ny grupp gör ämnet surt' },
        { typ: 'text', text: 'I delkapitlet om alkoholer gav hydroxylgruppen, OH, alkoholerna deras egenskaper. Den var en funktionell grupp, en bestämd grupp atomer som avgör hur ämnet beter sig. Nu kommer nästa funktionella grupp: *karboxylgruppen|karboxylgrupp*. Ämnen som har den kallas *organiska syror|organisk syra*. De finns i vinäger, i citroner och i myror, och de ger maten sur smak. Karboxylgruppen gör att molekylen kan lämna ifrån sig en vätejon, och det är vätejonerna som gör ämnet surt.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur en organisk syra är uppbyggd, och vad en karboxylgrupp är',
          'hur ättiksyra bildas när etanol reagerar med syre',
          'vad en *vätejon* är, och varför de organiska syrorna är svaga syror'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'karboxylgrupp', titel: 'En organisk syra har en karboxylgrupp',
      block: [
        { typ: 'rubrik', text: 'Kolväte, alkohol och organisk syra' },
        { typ: 'text', text: 'Ställ tre ämnen med två kolatomer bredvid varandra. I etan sitter bara väte på kolatomerna. Etan är ett kolväte. I etanol har en väteatom bytts mot en hydroxylgrupp. Etanol är en alkohol. I *etansyra* har det gått ett steg till. Kolatomen i änden är nu både bunden till en hydroxylgrupp och dubbelbunden till en syreatom.' },
        { typ: 'text', text: 'Det räcker alltså inte att en molekyl har en OH-grupp för att den ska vara en syra. Alkoholer har också det. Det speciella är kombinationen: en dubbelbunden syreatom och en hydroxylgrupp på samma kolatom.' },
        // [BILD K1: befintlig k5-l1, Etan, etanol och etansyra. Ändras: under molekylerna står ”summaformel” i stället för ”molekylformel”. Pilarna ”+ en syreatom” står kvar, men ordet ”oxidation” får inte förekomma i bilden. Alt och bildtexter oförändrade]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-l1.svg', bredd: 1000, hojd: 274, beskrivning: 'Tre molekyler i rad med två kolatomer vardera. Etan utan syre, etanol med en OH-grupp inringad, etansyra med en karboxylgrupp inringad där en syreatom är dubbelbunden.', bildtext: 'Kolväte, alkohol och organisk syra — tre grupper på samma kolskelett.' },
        { typ: 'rubrik', text: 'Karboxylgruppen skrivs COOH' },
        { typ: 'text', text: 'Karboxylgruppen skrivs COOH. Bokstäverna visar vad som finns i den: en kolatom, två syreatomer och en väteatom. Väteatomen sitter på syret, inte på kolet.' },
        { typ: 'text', text: 'Karboxylgruppen sitter alltid i änden av kolkedjan. Kolatomen i gruppen använder redan tre av sina fyra bindningar till syre, två i dubbelbindningen och en till hydroxylgruppen. Den fjärde bindningen går till resten av molekylen. Du kan därför tänka på en organisk syra som två delar: en kolkedja och en karboxylgrupp.' },
        // [BILD K2: befintlig k5-l2, Karboxylgruppen. Alt och bildtexter oförändrade]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-l2.svg', bredd: 760, hojd: 308, beskrivning: 'Karboxylgruppen förstorad. Kolatomen har två streck upp till en syreatom, ett streck till en hydroxylgrupp och ett streck till resten av molekylen.', bildtext: 'Karboxylgruppen kan bara sitta i änden av kolkedjan, eftersom kolatomen inte har fler bindningar att ge.' },
        { typ: 'rubrik', text: 'Namnet slutar på -⁠syra' },
        { typ: 'text', text: 'Namnen bygger på samma stammar som alkanerna och alkoholerna: metan, metanol, metansyra och etan, etanol, etansyra. Sedan följer propansyra och butansyra. Ändelsen -⁠syra visar att ämnet är en organisk syra. Ett annat namn på gruppen är *karboxylsyror|karboxylsyra*, efter karboxylgruppen.' },
        { typ: 'text', text: 'Flera av de enklaste syrorna har äldre namn som används oftare i vardagen. Metansyra kallas myrsyra, etansyra kallas ättiksyra, propansyra kallas propionsyra och butansyra kallas smörsyra. Det är värt att lära sig båda namnen, eftersom du kommer att möta dem om vartannat.' },
        { typ: 'text', text: 'Ättiksyra har summaformeln \\(\\ce{C2H4O2}\\)⁠. Den säger hur många atomer det finns av varje slag, men inte var karboxylgruppen sitter. Därför skrivs organiska syror oftast med kondenserad formel, som \\(\\ce{CH3COOH}\\)⁠. Där syns karboxylgruppen sist i formeln.' }
      ]
    },
    {
      id: 'attiksyra', titel: 'Ättiksyra bildas när etanol reagerar med syre',
      block: [
        { typ: 'rubrik', text: 'Vin som står framme blir surt' },
        { typ: 'text', text: 'Ställ ett glas vin framme några dagar, så börjar det smaka surt. I luften finns *ättiksyrabakterier|ättiksyrabakterie*. De får etanolen i vinet att reagera med syre från luften, och då bildas ättiksyra och vatten. Vätskan blir allt surare. Det är så vinäger tillverkas, och ordet vinäger betyder just surt vin.' },
        { typ: 'rubrik', text: 'Räkna atomerna i formeln' },
        { typ: 'text', text: 'Med formler blir reaktionen:' },
        { typ: 'text', text: '\\[\\ce{C2H5OH + O2 -> CH3COOH + H2O}\\]' },
        { typ: 'text', text: 'Räkna atomerna. Till vänster finns två kolatomer, sex väteatomer och tre syreatomer, en i etanolen och två i syrgasen. Till höger finns lika många: två kolatomer, sex väteatomer och tre syreatomer. Formeln är balanserad. Den visar också vart syret från luften tar vägen. En syreatom hamnar i ättiksyrans karboxylgrupp och en i vattnet.' },
        // [BILD K3: befintlig k5-l3, Etanol blir etansyra. Ändras efter förebild i SK s. 133–134: pilen märks ”reagerar med syre” i stället för ”oxidation”, och syrgasmolekylen ritas till vänster och vattenmolekylen till höger, så att bilden visar hela formeln. De två syreatomerna från syrgasen har samma markering, så att eleven kan följa dem till ättiksyran och vattnet. Raden ”molekylen tar upp syre och avger väte” tas bort. Alt: ”Etanol och syrgas till vänster, ättiksyra och vatten till höger. Syreatomerna från syrgasen är markerade och hamnar i ättiksyran och i vattnet.” Bildtext Standard: ”Syret från luften hamnar i ättiksyrans karboxylgrupp och i vattnet.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-l3.svg', bredd: 900, hojd: 195, beskrivning: 'Etanol och syrgas till vänster, ättiksyra och vatten till höger. Syreatomerna från syrgasen är markerade och hamnar i ättiksyran och i vattnet.', bildtext: 'Syret från luften hamnar i ättiksyrans karboxylgrupp och i vattnet.' },
        { typ: 'text', text: 'Samma reaktion sker i kroppen när levern bryter ner etanol. Det läste du om i texten om metanol och etanol.' },
        { typ: 'rubrik', text: 'Syror skyddar växter' },
        { typ: 'text', text: 'Organiska syror finns också i många växter. En sur miljö är ogynnsam för många bakterier och svampar, och syrorna skyddar därför växten. Det är samma skäl som gör att vi lägger in sill och gurka i ättika. Det tar nästa text upp.' }
      ]
    },
    {
      id: 'vatejon', titel: 'Organiska syror lämnar ifrån sig vätejoner',
      block: [
        { typ: 'rubrik', text: 'Väteatomen i karboxylgruppen kan lossna' },
        { typ: 'text', text: 'I delkapitlet om joner såg du att en atom blir en jon när den lämnar ifrån sig eller tar upp elektroner. En väteatom har bara en elektron. Lämnar den ifrån sig elektronen blir kvar en positiv jon, \\(\\ce{H+}\\)⁠. Den kallas *vätejon*.' },
        { typ: 'text', text: 'Hos en organisk syra är det väteatomen i karboxylgruppens OH-del som kan lossna som vätejon. Elektronen stannar kvar i resten av molekylen. För ättiksyra blir det:' },
        { typ: 'text', text: '\\[\\ce{CH3COOH -> CH3COO- + H+}\\]' },
        { typ: 'text', text: 'Kvar blir en negativ jon, \\(\\ce{CH3COO-}\\)⁠. Den kallas *etanoatjon*, men det äldre namnet *acetatjon* används oftare. Andra organiska syror bildar sina egna negativa joner på samma sätt.' },
        // [BILD K4: ny k5-a1, Ättiksyra lämnar en vätejon. Efter förebild i SK s. 132. Ättiksyramolekylen som strukturformel till vänster, med karboxylgruppen inringad. Pil åt höger. Till höger acetatjonen, där syreatomen som förlorat väteatomen har ett minustecken, och bredvid en separat vätejon märkt H⁺ med plustecken. Under: ”ättiksyra”, ”acetatjon”, ”vätejon”. Syret i karboxylgruppen rött som i k5-l2. Alt: ”Ättiksyra delas i en acetatjon med negativ laddning och en vätejon med positiv laddning. Väteatomen som lossnar satt på syret i karboxylgruppen.” Bildtext Standard: ”Väteatomen på karboxylgruppens syre lossnar som vätejon. Elektronen stannar kvar, och resten blir en negativ jon.” Bildtext Enkel: ”Vätejonen lossnar. Resten av molekylen blir en negativ jon.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-a1.svg', bredd: 720, hojd: 176, beskrivning: 'Ättiksyra delas i en acetatjon med negativ laddning och en vätejon med positiv laddning. Väteatomen som lossnar satt på syret i karboxylgruppen.', bildtext: 'Väteatomen på karboxylgruppens syre lossnar som vätejon. Elektronen stannar kvar, och resten blir en negativ jon.' },
        { typ: 'rubrik', text: 'Vätejonerna ger den sura smaken' },
        { typ: 'text', text: 'Det är vätejonerna som gör att ett ämne smakar surt och kan fräta. Ett ämne som kan lämna ifrån sig vätejoner kallas en *syra*. I kapitlet om syror och baser får du lära dig mer om vätejonerna och hur man mäter hur sur en lösning är.' },
        { typ: 'text', text: 'De organiska syrorna har fler egenskaper gemensamt. De med kort kolkedja löser sig i vatten, eftersom karboxylgruppen dras till vattenmolekylerna. Ättiksyra är en färglös vätska med stickande lukt. Längre syror löser sig sämre, precis som alkoholerna med lång kedja.' },
        { typ: 'rubrik', text: 'Bara en del av molekylerna lämnar sin vätejon' },
        { typ: 'text', text: 'De flesta organiska syror är *svaga syror|svag syra*. Det betyder att bara en liten del av molekylerna lämnar ifrån sig sin vätejon. De flesta molekylerna finns kvar hela i lösningen. I en *stark syra*, som saltsyra, lämnar nästan alla molekyler ifrån sig sin vätejon.' },
        // [BILD K5: befintlig k5-l4, Svag syra i vatten. Ändras: oxoniumjonen märkt H₃O⁺ byts mot en vätejon märkt H⁺. Proportionerna står kvar (tjugo hela molekyler mot en jon av varje slag). Alt och bildtexter: ”oxoniumjon” → ”vätejon”. Bildtext Standard oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-l4.svg', bredd: 790, hojd: 400, beskrivning: 'Ett bägarglas med ättiksyra i vatten. Tjugo hela syramolekyler simmar omkring, och bara en har avgett sin vätejon. Bredvid står reaktionsformeln: ättiksyra blir en acetatjon och en vätejon.', bildtext: 'I en svag syra är de flesta molekylerna oförändrade vid varje given tidpunkt.' },
        { typ: 'text', text: 'Svag betyder inte ofarlig. Hur farlig en syra är beror också på hur *koncentrerad* den är, alltså hur mycket syra det finns i lösningen. Vinäger med omkring 5 procent ättiksyra går att äta, men koncentrerad ättiksyra fräter. Det gäller åt andra hållet också. Saltsyra är en stark syra, men den finns utspädd i magsäcken och används i små mängder som tillsats i livsmedel.' },
        { typ: 'text', text: 'I text D möter du acetatjonen igen. Där bildar de negativa jonerna från organiska syror salter, och ett av dem är tvål.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En organisk syra har en karboxylgrupp, COOH, i änden av kolkedjan. I karboxylgruppen sitter en dubbelbunden syreatom och en hydroxylgrupp på samma kolatom.',
          'Namnen slutar på -⁠syra: metansyra (myrsyra), etansyra (ättiksyra), propansyra (propionsyra), butansyra (smörsyra).',
          'Ättiksyra bildas när etanol reagerar med syre från luften. Så blir vin till vinäger.',
          'En organisk syra kan lämna ifrån sig väteatomen i karboxylgruppen som en vätejon, \\(\\ce{H+}\\)⁠. Kvar blir en negativ jon, till exempel acetatjonen.',
          'Vätejonerna gör ämnet surt. De flesta organiska syror är svaga syror: bara en liten del av molekylerna lämnar sin vätejon.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
