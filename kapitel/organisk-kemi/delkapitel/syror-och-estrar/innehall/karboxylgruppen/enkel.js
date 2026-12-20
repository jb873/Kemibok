/* 📗 ENKEL – ur doc/leveranser/syror-och-estrar/Kap2-D5-A-Karboxylgruppen-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En ny grupp gör ämnet surt' },
        { typ: 'text', text: 'Vinäger, citroner och myror har något gemensamt. De innehåller *organiska syror|organisk syra*. I delkapitlet om alkoholer var det OH-gruppen som gav alkoholerna deras egenskaper. En sådan grupp kallas funktionell grupp. Nu kommer en ny funktionell grupp. Den heter *karboxylgrupp* och gör ämnet surt.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur en organisk syra är uppbyggd, och vad en karboxylgrupp är',
          'hur vin blir till vinäger',
          'vad en *vätejon* är, och varför organiska syror är svaga syror'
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
        { typ: 'rubrik', text: 'Tre ämnen i rad' },
        { typ: 'text', text: 'Titta på tre ämnen som alla har två kolatomer.' },
        { typ: 'text', text: 'Etan är ett kolväte. På kolatomerna sitter bara väte.' },
        { typ: 'text', text: 'Etanol är en alkohol. En väteatom har bytts mot en OH-grupp.' },
        { typ: 'text', text: '*Etansyra* är en organisk syra. Nu har det gått ett steg till.' },
        // [BILD K1: befintlig k5-l1, Etan, etanol och etansyra. Ändras som i Standard. Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-l1.svg', bredd: 1000, hojd: 274, beskrivning: 'Tre molekyler i rad med två kolatomer vardera. Etan utan syre, etanol med en OH-grupp inringad, etansyra med en karboxylgrupp inringad där en syreatom är dubbelbunden.', bildtext: 'Samma två kolatomer i alla tre. Det som skiljer dem är hur mycket syre som sitter på.' },
        { typ: 'rubrik', text: 'Det nya i syran' },
        { typ: 'text', text: 'I etansyra sitter två syreatomer på samma kolatom. Den ena sitter i en OH-grupp, precis som i alkoholen. Den andra är dubbelbunden direkt till kolatomen. Den kombinationen kallas karboxylgrupp.' },
        { typ: 'text', text: 'Det är alltså inte nog med en OH-grupp för att ämnet ska bli en syra. Alkoholer har ju också en OH-grupp. Det som gör syran till en syra är att syreatomen med dubbelbindning och OH-gruppen sitter på samma kolatom.' },
        { typ: 'rubrik', text: 'Karboxylgruppen skrivs COOH' },
        { typ: 'text', text: 'Gruppen skrivs COOH. Bokstäverna räknar upp vad som finns i den: en kolatom, två syreatomer och en väteatom.' },
        { typ: 'text', text: 'Karboxylgruppen sitter alltid i änden av kolkedjan. Räkna kolatomens bindningar. Två går till syreatomen med dubbelbindning. En går till OH-gruppen. Då finns bara en bindning kvar, och den går till resten av molekylen. Kolatomen kan alltså inte sitta mitt i en kedja.' },
        // [BILD K2: befintlig k5-l2, Karboxylgruppen. Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-l2.svg', bredd: 760, hojd: 308, beskrivning: 'Karboxylgruppen förstorad. Kolatomen har två streck upp till en syreatom, ett streck till en hydroxylgrupp och ett streck till resten av molekylen.', bildtext: 'Fyra bindningar, alla upptagna. Tre går till syre, en till resten av molekylen.' },
        { typ: 'rubrik', text: 'Namnet slutar på -⁠syra' },
        { typ: 'text', text: 'Namnen bygger på samma stammar som förut: metan, metanol, metansyra. Etan, etanol, etansyra. Sedan kommer propansyra och butansyra. Ändelsen -⁠syra visar att det är en organisk syra.' },
        { typ: 'text', text: 'De enklaste syrorna har också äldre namn, som används oftare i vardagen. Metansyra heter myrsyra. Etansyra heter ättiksyra. Propansyra heter propionsyra. Butansyra heter smörsyra. Lär dig båda namnen, för du kommer att möta dem om vartannat.' },
        { typ: 'text', text: 'Ättiksyra skrivs oftast \\(\\ce{CH3COOH}\\)⁠. Då syns karboxylgruppen sist i formeln.' }
      ]
    },
    {
      id: 'attiksyra', titel: 'Ättiksyra bildas när etanol reagerar med syre',
      block: [
        { typ: 'rubrik', text: 'Vin blir surt' },
        { typ: 'text', text: 'Ställ ett glas vin framme några dagar. Då börjar det smaka surt.' },
        { typ: 'text', text: 'I luften finns *ättiksyrabakterier|ättiksyrabakterie*. De får etanolen i vinet att reagera med syre från luften. Då bildas ättiksyra och vatten. Vätskan blir surare och surare.' },
        { typ: 'text', text: 'Det är så vinäger tillverkas. Ordet vinäger betyder surt vin.' },
        { typ: 'rubrik', text: 'Räkna atomerna' },
        { typ: 'text', text: 'Med formler ser det ut så här:' },
        { typ: 'text', text: '\\[\\ce{C2H5OH + O2 -> CH3COOH + H2O}\\]' },
        { typ: 'text', text: 'Räkna atomerna på båda sidor. Till vänster finns två kolatomer, sex väteatomer och tre syreatomer. Till höger finns lika många av varje sort. Inga atomer försvinner, de sätts bara ihop på nya sätt.' },
        { typ: 'text', text: 'Syret från luften hamnar på två ställen. En syreatom hamnar i ättiksyran. En hamnar i vattnet.' },
        // [BILD K3: befintlig k5-l3, Etanol blir etansyra. Ändras som i Standard. Bildtext Enkel: ”Följ syret från luften. En syreatom hamnar i ättiksyran och en i vattnet.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-l3.svg', bredd: 900, hojd: 195, beskrivning: 'Etanol och syrgas till vänster, ättiksyra och vatten till höger. Syreatomerna från syrgasen är markerade och hamnar i ättiksyran och i vattnet.', bildtext: 'Följ syret från luften. En syreatom hamnar i ättiksyran och en i vattnet.' },
        { typ: 'rubrik', text: 'Syror skyddar växter' },
        { typ: 'text', text: 'Många växter innehåller organiska syror. Bakterier och svampar trivs dåligt där det är surt. Syran skyddar därför växten. Av samma skäl lägger vi in sill och gurka i ättika.' }
      ]
    },
    {
      id: 'vatejon', titel: 'Organiska syror lämnar ifrån sig vätejoner',
      block: [
        { typ: 'rubrik', text: 'Vätejonen lossnar' },
        { typ: 'text', text: 'En väteatom har bara en elektron. Lämnar den ifrån sig elektronen blir den en positiv jon, \\(\\ce{H+}\\)⁠. Den kallas *vätejon*. Du minns från delkapitlet om joner att en atom blir en jon när den lämnar ifrån sig elektroner.' },
        { typ: 'text', text: 'I en organisk syra kan väteatomen i karboxylgruppens OH-del lossna som vätejon. Elektronen stannar kvar i resten av molekylen. Därför blir resten en negativ jon. För ättiksyra blir det:' },
        { typ: 'text', text: '\\[\\ce{CH3COOH -> CH3COO- + H+}\\]' },
        { typ: 'text', text: 'Den negativa jonen \\(\\ce{CH3COO-}\\) kallas *acetatjon*. Ett annat namn är *etanoatjon*.' },
        // [BILD K4: ny k5-a1, Ättiksyra lämnar en vätejon. Som i Standard. Bildtext Enkel som i markören i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-a1.svg', bredd: 720, hojd: 176, beskrivning: 'Ättiksyra delas i en acetatjon med negativ laddning och en vätejon med positiv laddning. Väteatomen som lossnar satt på syret i karboxylgruppen.', bildtext: 'Vätejonen lossnar. Resten av molekylen blir en negativ jon.' },
        { typ: 'rubrik', text: 'Vätejonerna gör ämnet surt' },
        { typ: 'text', text: 'Det är vätejonerna som gör att ett ämne smakar surt. Ett ämne som kan lämna ifrån sig vätejoner kallas en *syra*. Mer om det får du lära dig i kapitlet om syror och baser.' },
        { typ: 'text', text: 'Organiska syror med kort kolkedja löser sig i vatten. Ättiksyra är en vätska utan färg, och den luktar starkt och stickande.' },
        { typ: 'rubrik', text: 'Bara några få molekyler gör det' },
        { typ: 'text', text: 'De flesta organiska syror är *svaga syror|svag syra*. Det betyder att bara några få av molekylerna lämnar ifrån sig sin vätejon. De flesta molekylerna finns kvar hela.' },
        { typ: 'text', text: 'I en *stark syra*, som saltsyra, lämnar nästan alla molekyler ifrån sig sin vätejon.' },
        // [BILD K5: befintlig k5-l4, Svag syra i vatten. Ändras som i Standard. Bildtext Enkel: ”oxoniumjon” → ”vätejon”, annars oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-l4.svg', bredd: 790, hojd: 400, beskrivning: 'Ett bägarglas med ättiksyra i vatten. Tjugo hela syramolekyler simmar omkring, och bara en har avgett sin vätejon. Bredvid står reaktionsformeln: ättiksyra blir en acetatjon och en vätejon.', bildtext: 'Bara en av tjugo molekyler har avgett sin vätejon. Resten är hela.' },
        { typ: 'rubrik', text: 'Svag betyder inte ofarlig' },
        { typ: 'text', text: 'Ordet svag säger hur många molekyler som lämnar sin vätejon. Det säger inte hur farligt ämnet är. Det beror också på hur *koncentrerad* syran är, alltså hur mycket syra det finns i vattnet.' },
        { typ: 'text', text: 'Vinäger har omkring 5 procent ättiksyra, och den kan du äta. Koncentrerad ättiksyra fräter. Saltsyra är en stark syra, men utspädd finns den i magsäcken.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: en organisk syra har en karboxylgrupp, COOH, och den kan lämna ifrån sig en vätejon. Det är vätejonerna som gör ämnet surt.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En organisk syra har en karboxylgrupp, COOH, i änden av kolkedjan.',
          'Namnen slutar på -⁠syra. Myrsyra, ättiksyra, propionsyra och smörsyra är de vardagliga namnen på de fyra första.',
          'Ättiksyra bildas när etanol reagerar med syre från luften. Så blir vin till vinäger.',
          'En organisk syra kan lämna ifrån sig en vätejon, \\(\\ce{H+}\\)⁠. Det är vätejonerna som gör ämnet surt.',
          'Organiska syror är svaga syror. Bara några få molekyler lämnar sin vätejon.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
