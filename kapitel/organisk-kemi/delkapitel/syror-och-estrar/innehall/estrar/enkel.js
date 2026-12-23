/* 📗 ENKEL – ur doc/leveranser/syror-och-estrar/Kap2-D5-C-Estrar-alla-nivaer-v4.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'När en alkohol möter en syra' },
        { typ: 'text', text: 'En alkohol har en OH-grupp. En organisk syra har en karboxylgrupp. När en alkohol och en organisk syra reagerar med varandra bildas ett nytt ämne. Det kallas en *ester*. Estrar ger frukt dess doft. De finns i nagellack och lim. Och allt fett är estrar.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur en ester bildas, och vad en *esterbindning* är',
          'hur estrar ger doft och smak',
          'varför fett, biodiesel och nitroglycerin är estrar'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'esterbildning', titel: 'En ester bildas av en alkohol och en syra',
      block: [
        { typ: 'rubrik', text: 'Två ämnen blir ett nytt' },
        { typ: 'text', text: 'När en alkohol reagerar med en organisk syra bildas en ester och vatten:' },
        { typ: 'text', text: '\\[\\text{alkohol} + \\text{organisk syra} \\rightarrow \\text{ester} + \\text{vatten}\\]' },
        { typ: 'text', text: 'Etanol och ättiksyra bildar en ester som heter etylacetat. Estern är ett nytt ämne. Den är varken en alkohol eller en syra. Reaktionen kallas *förestring*.' },
        { typ: 'rubrik', text: 'En vattenmolekyl lämnar' },
        { typ: 'text', text: 'Så här går det till:' },
        { typ: 'numrerad', punkter: [
          'Syran lämnar ifrån sig OH från karboxylgruppen.',
          'Alkoholen lämnar ifrån sig väteatomen från OH-gruppen.',
          'OH och H blir tillsammans en vattenmolekyl, \\(\\ce{H2O}\\)⁠.'
        ] },
        { typ: 'text', text: 'Sedan sätts resten av syran och resten av alkoholen ihop. Den nya bindningen kallas *esterbindning*. Etylacetat skrivs \\(\\ce{CH3COOCH2CH3}\\)⁠.' },
        { typ: 'rubrik', text: 'Svavelsyra hjälper till' },
        { typ: 'text', text: 'Förestringen går långsamt. Därför tillsätter man lite svavelsyra. Svavelsyran är en *katalysator*. Den gör att reaktionen går snabbare, men den förbrukas inte.' },
        // [BILD K1: befintlig k5-l9, Esterbildningen. Ändras som i Standard. Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-l9.svg', bredd: 650, hojd: 408, beskrivning: 'Esterbildningen, steg 1 och 2. Först etansyra och etanol med de delar markerade som ska lämna: en OH-grupp från syran och en väteatom från alkoholen. Sedan bildar de tillsammans en vattenmolekyl som lämnar.', bildtext: 'Följ de gula delarna. Syran lämnar OH, alkoholen lämnar H — tillsammans blir det vatten.' },
        // [BILD K7: ny k5-l9b, Esterbildningen steg 3. Som i Standard. Bildtext Enkel: ”Resten av syran och resten av alkoholen sitter ihop. Bindningen mellan dem är esterbindningen.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-l9b.svg', bredd: 520, hojd: 256, beskrivning: 'Esterbildningen, steg 3. Resten av syran och resten av alkoholen sitter ihop med en esterbindning mellan syrans kolatom och alkoholens syreatom. Under står etyletanoat med sin formel och ordreaktionen alkohol plus organisk syra ger ester plus vatten.', bildtext: 'Resten av syran och resten av alkoholen sitter ihop. Bindningen mellan dem är esterbindningen.' }
      ]
    },
    {
      id: 'doft', titel: 'Estrar ger doft och smak',
      block: [
        { typ: 'rubrik', text: 'Frukten doftar av estrar' },
        { typ: 'text', text: 'När du luktar på en banan når molekyler från frukten din näsa. Många av dem är estrar. Estrar med kort kolkedja avdunstar lätt och doftar ofta sött och fruktigt. *Isopentylacetat* doftar banan. *Etylbutanoat* doftar ananas. Den görs av smörsyra, alltså samma syra som luktar illa i gammalt smör.' },
        { typ: 'text', text: 'En riktig frukt innehåller många olika ämnen. Därför luktar en banan mer än banansmaken i godis.' },
        // [BILD K2: befintlig k5-l8, Estrar och deras dofter. Ändras som i Standard. Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-l8.svg', bredd: 860, hojd: 346, beskrivning: 'En tabell med sex estrar, vad deras doft påminner om och var de finns naturligt.', bildtext: 'Varje ester har sin egen doft. En frukt innehåller många av dem.' },
        { typ: 'rubrik', text: 'Estrar från fabrik' },
        { typ: 'text', text: 'Estrar kan också tillverkas i fabrik. En ester från fabriken är exakt samma ämne som i frukten. På förpackningar står det ibland *naturidentiska aromämnen|naturidentiskt aromämne*. De finns i godis, läsk, glass och parfym.' },
        // [BILD K3: ny k5-c1, Estrar i vardagen. Som i Standard. Bildtext Enkel som i markören i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-c1.webp', bredd: 1536, hojd: 1024, beskrivning: 'En banan, en ananas och päron bredvid nagellack och lim.', bildtext: 'Både frukten och nagellacket innehåller estrar.' },
        { typ: 'rubrik', text: 'Estrar löser andra ämnen' },
        { typ: 'text', text: 'Etylacetat är ett lösningsmedel. Det finns i nagellack och lim. Det avdunstar lätt, och därför torkar nagellacket fort. Det är etylacetat du känner när nagellack luktar.' },
        { typ: 'rubrik', text: 'Namnet berättar' },
        { typ: 'text', text: 'En esters namn har två delar. Den första delen kommer från alkoholen. Den andra delen kommer från syran. Etylacetat kommer från etanol och ättiksyra.' }
      ]
    },
    {
      id: 'fett', titel: 'Fett, biodiesel och nitroglycerin är estrar',
      block: [
        { typ: 'rubrik', text: 'Fett' },
        { typ: 'text', text: 'Glycerol har tre OH-grupper. Varje OH-grupp kan binda en fettsyra. När glycerol reagerar med tre fettsyror bildas en fettmolekyl:' },
        { typ: 'text', text: '\\[\\text{glycerol} + \\text{tre fettsyror} \\rightarrow \\text{fett} + \\text{tre vattenmolekyler}\\]' },
        { typ: 'text', text: 'En vattenmolekyl lämnar för varje fettsyra som binds. Fett är alltså en ester.' },
        { typ: 'text', text: 'Esterbindningen kan också brytas igen. Då delas estern i en alkohol och en syra. Det behövs när man gör tvål av fett, i text D.' },
        // [BILD K4: befintlig k5-l10, Fettmolekylen. Ändras som i Standard. Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-l10.svg', bredd: 640, hojd: 371, beskrivning: 'En fettmolekyl schematiskt. Glycerolen till vänster med tre bindningar ut, och tre fettsyror av olika längd till höger. De tre esterbindningarna är inringade.', bildtext: 'Ett fett är glycerol med tre fettsyror. Tre OH-grupper gav tre platser.' },
        { typ: 'rubrik', text: 'Biodiesel' },
        { typ: 'text', text: 'Biodiesel kan göras av rapsolja. Den heter RME. Rapsoljan får reagera med metanol, och då bildas nya estrar. RME betyder rapsmetylester.' },
        { typ: 'rubrik', text: 'Nitroglycerin' },
        { typ: 'text', text: 'Nitroglycerin görs av glycerol och *salpetersyra*. Salpetersyra är ingen organisk syra, men den kan ändå bilda estrar. Alla tre OH-grupperna i glycerolen binds till salpetersyran. Tre vattenmolekyler lämnar.' },
        // [BILD K5: ny k5-c2, Nitroglycerin bildas. Som i Standard. Bildtext Enkel som i markören i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-c2.svg', bredd: 860, hojd: 322, beskrivning: 'Glycerol och tre salpetersyramolekyler bildar glyceroltrinitrat och tre vattenmolekyler. Varje OH-grupp i glycerolen bildar en bindning med en salpetersyramolekyl.', bildtext: 'Glycerol och salpetersyra blir nitroglycerin. Tre vattenmolekyler lämnar.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: en ester bildas när en alkohol och en organisk syra reagerar, och då lämnar en vattenmolekyl. Fett är estrar.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En ester bildas av en alkohol och en organisk syra. En vattenmolekyl lämnar.',
          'Bindningen mellan delarna kallas esterbindning.',
          'Många estrar doftar av frukt. Etylacetat är ett lösningsmedel i nagellack.',
          'Esterns namn visar vilken alkohol och vilken syra den är gjord av.',
          'Fett är estrar av glycerol och tre fettsyror. Biodiesel och nitroglycerin är också estrar.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
