/* 📗 ENKEL – ur doc/leveranser/kolvaten/Kap2-D2-A-Kolvaten-och-alkaner-alla-nivaer-v3.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Kolväten består av kol och väte' },
        { typ: 'text', text: 'Diesel i bussen, gasol i grillen och bensin i bilen. Alla de bränslena består mest av kolväten. Det finns väldigt många olika kolväten, men alla är byggda av bara två sorters atomer: kol och väte.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad ett *kolväte* är',
          'vad de första ämnena i *alkanserien|alkan* heter',
          'hur du ritar en *strukturformel*'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'kolvate', titel: 'Ett kolväte innehåller bara kolatomer och väteatomer',
      block: [
        { typ: 'rubrik', text: 'Två atomslag, inget mer' },
        { typ: 'text', text: 'Ett *kolväte* är ett ämne som bara innehåller två sorters atomer: kol och väte.' },
        { typ: 'text', text: 'Inga syreatomer. Inga kväveatomer. Ingenting annat. Därför är kolvätena den enklaste sortens kolförening.' },
        { typ: 'rubrik', text: 'Byggsatsen har bara två regler' },
        { typ: 'text', text: 'Från förra delkapitlet vet du att en kolatom kan bilda fyra bindningar. En väteatom kan bilda en enda.' },
        { typ: 'text', text: 'Det är hela byggsatsen. Kolatomer kan binda till varandra och till väte. Väteatomer kan bara sitta fast på ett ställe.' },
        { typ: 'text', text: 'Det enklaste kolvätet är metan, \\(\\ce{CH4}\\)⁠. Det är en kolatom med fyra väteatomer runt sig.' },
        { typ: 'rubrik', text: 'Kolatomerna bildar en stomme' },
        { typ: 'text', text: 'När flera kolatomer är med bildar de en kedja. Kedjan är molekylens *stomme*.' },
        { typ: 'text', text: 'Varje kolatom ska ha fyra bindningar. Om en kolatom binder till en annan kolatom har den använt en bindning. Tre är kvar, och de går till väteatomer.' },
        { typ: 'text', text: 'Ta etan. Två kolatomer sitter ihop. Varje kolatom använder en bindning till den andra och har tre kvar. Det blir tre väteatomer på varje kolatom, alltså sex. Formeln blir \\(\\ce{C2H6}\\)⁠.' },
        { typ: 'text', text: 'En kolatom som sitter mitt i en längre kedja binder åt två håll. Då är bara två bindningar kvar till väte.' },
        { typ: 'text', text: 'Väteatomerna fyller alltså ut det som blir över. Vet du hur kolatomerna sitter, kan du räkna ut hur många väteatomer molekylen har.' },
        // [BILD B1: befintlig k2-b1, Kolstommen och väteatomerna. Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k2-b1.svg', bredd: 760, hojd: 260, beskrivning: 'Metan och butan ritade som strukturformler. Kolatomerna och bindningarna mellan dem är markerade i grönt som en stomme, väteatomerna i grått runt omkring. Vid varje kolatom i butan står hur många väteatomer den bär.', bildtext: 'Kolatomerna bildar stommen. Väteatomerna fyller ut de bindningar som blir över.' },
        { typ: 'rubrik', text: 'Kolväten finns i bränslen' },
        { typ: 'text', text: 'Många bränslen består mest av kolväten. Naturgas är nästan bara metan. Gasol innehåller propan och butan.' },
        { typ: 'text', text: 'Men bensin och diesel är inte ett enda ämne. De är blandningar av många olika kolväten, med olika långa kedjor. Hur blandningarna görs av råolja läser du om i delkapitlet om fossila bränslen.' }
      ]
    },
    {
      id: 'alkaner', titel: 'Alkanserien växer med en kolatom i taget',
      block: [
        { typ: 'rubrik', text: 'En serie där varje ämne har en kolatom mer' },
        { typ: 'text', text: 'En stor grupp kolväten kallas *alkaner|alkan*. De går att ställa upp i en serie där varje nytt ämne har en kolatom mer än det förra:' },
        { typ: 'text', text: 'metan – etan – propan – butan – pentan – hexan – heptan – oktan' },
        { typ: 'text', text: 'Metan har en kolatom. Etan har två. Propan tre, butan fyra, och så vidare upp till oktan som har åtta.' },
        { typ: 'rubrik', text: 'Namnen från pentan och framåt är räkneord' },
        { typ: 'text', text: 'Från och med pentan känns namnen igen. Pent- betyder fem, hex- sex, hept- sju och okt- åtta. Samma ord finns i hexagon och oktober.' },
        { typ: 'text', text: 'De fyra första namnen, metan, etan, propan och butan, följer inte det mönstret. De är äldre namn som fick vara kvar.' },
        // [BILD B2: befintlig k2-b2, Alkanserien som trappa. Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k2-b2.svg', bredd: 760, hojd: 384, beskrivning: 'Fyra molekyler under varandra som en trappa: metan, etan, propan och butan. I varje rad är den tillkomna kolatomen med sina två väteatomer markerad i grönt. Till höger står summaformlerna.', bildtext: 'För varje steg i serien kommer en kolatom och två väteatomer till.' },
        { typ: 'rubrik', text: 'För varje steg kommer två väteatomer till' },
        { typ: 'text', text: 'Titta på formlerna:' },
        { typ: 'text', text: '\\[\\ce{CH4} \\cdot \\ce{C2H6} \\cdot \\ce{C3H8} \\cdot \\ce{C4H10}\\]' },
        { typ: 'text', text: 'Från metan till etan kommer en kolatom och två väteatomer till. Från etan till propan samma sak. Från propan till butan samma sak igen.' },
        { typ: 'text', text: 'Skillnaden mellan två grannar i serien är alltså alltid \\(\\ce{CH2}\\)⁠. Det är bara skillnaden mellan två molekyler, inte en färdig bit som sätts fast.' },
        { typ: 'rubrik', text: 'En regel för alla alkaner' },
        { typ: 'text', text: 'Mönstret går att skriva som en regel. Om en alkan har n kolatomer har den formeln:' },
        { typ: 'text', text: '\\[\\mathrm{C}_{n}\\mathrm{H}_{2n+2}\\]' },
        { typ: 'text', text: 'Testa den. Har alkanen fem kolatomer blir det 2 · 5 + 2 = 12 väteatomer, alltså \\(\\ce{C5H12}\\)⁠. Har den åtta kolatomer blir det 2 · 8 + 2 = 18, alltså \\(\\ce{C8H18}\\)⁠.' },
        { typ: 'rubrik', text: 'Alkaner har bara enkelbindningar' },
        { typ: 'text', text: 'Det som gör en alkan till en alkan är att alla bindningar mellan kolatomerna är *enkelbindningar|enkelbindning*. Det är ett elektronpar, och det ritas som ett streck.' },
        { typ: 'text', text: 'I etan finns ett sådant streck mellan kolatomerna. I propan två. I butan tre.' },
        { typ: 'text', text: 'Hela gruppen kallas *alkanserien*, eller metanserien. Längre fram möter du kolväten där kolatomerna sitter ihop med två eller tre streck. De hör till andra grupper och har andra namn.' }
      ]
    },
    {
      id: 'rita', titel: 'Strukturformeln kan ritas och kontrollräknas',
      block: [
        { typ: 'rubrik', text: 'Två formler som visar olika saker' },
        { typ: 'text', text: 'Du har redan mött summaformeln och strukturformeln. Summaformeln talar om vilka atomer som finns och hur många. Butan har summaformeln \\(\\ce{C4H10}\\)⁠, alltså fyra kolatomer och tio väteatomer.' },
        { typ: 'text', text: 'I en *strukturformel* ritas varje bindning som ett streck. Där syns det som summaformeln inte visar: vilken atom som sitter bunden till vilken.' },
        // [BILD B3: befintlig k2-b3, Fyra sätt att visa samma kolväte. Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k2-b3.svg', bredd: 780, hojd: 454, beskrivning: 'En tabell med fyra rader för metan, etan, propan och butan. Kolumnerna visar namn, summaformel, strukturformel med streck, och molekylmodell med kulor.', bildtext: 'Samma fyra ämnen visade på fyra sätt. Varje kolumn berättar något de andra inte gör.' },
        { typ: 'rubrik', text: 'Så ritar du en strukturformel' },
        { typ: 'text', text: 'Ta butan som exempel. Det går i fyra steg:' },
        { typ: 'numrerad', punkter: [
          'Namnet butan betyder fyra kolatomer. Rita fyra C efter varandra.',
          'Sätt streck mellan kolatomerna, och streck ut åt sidorna där det fattas. Varje kolatom ska ha fyra streck.',
          'Sätt ett H på varje ledigt streck. Kolatomerna i ändarna får tre väteatomer var, de i mitten två var.',
          'Räkna ihop. Fyra kolatomer och tio väteatomer ger summaformeln \\(\\ce{C4H10}\\)⁠.'
        ] },
        // [BILD B4: befintlig k2-b4, Så ritar du en strukturformel. Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k2-b4.svg', bredd: 894, hojd: 262, beskrivning: 'Fyra numrerade steg för att rita butans strukturformel: först fyra kolatomer, sedan bindningarna, sedan väteatomerna, sist summaformeln C₄H₁₀.', bildtext: 'Fyra steg från namnet till den färdiga strukturformeln.' },
        { typ: 'text', text: 'Metoden fungerar för alla alkaner. Det enda som ändras är hur många kolatomer du börjar med.' },
        { typ: 'rubrik', text: 'Kontrollräkna strecken' },
        { typ: 'text', text: 'Det finns en regel som alltid gäller. Varje kolatom ska ha fyra streck. Varje väteatom ska ha ett. Räkna strecken runt en kolatom i taget. Blir det inte fyra är något fel.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: ett kolväte består bara av kol och väte, och i alkanerna sitter kolatomerna ihop med enkelbindningar medan väteatomerna fyller ut resten.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Ett kolväte innehåller bara kolatomer och väteatomer.',
          'Alkanserien börjar med metan, etan, propan och butan. Varje steg har en kolatom mer.',
          'Alkaner har bara enkelbindningar och formeln \\(\\mathrm{C}_{n}\\mathrm{H}_{2n+2}\\)⁠.',
          'Bensin och diesel är blandningar av många kolväten.',
          'En strukturformel ritas i fyra steg. Varje kolatom har fyra streck och varje väteatom ett.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
