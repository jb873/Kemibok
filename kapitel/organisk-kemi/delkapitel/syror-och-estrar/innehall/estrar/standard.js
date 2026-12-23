/* 📘 STANDARD – ur doc/leveranser/syror-och-estrar/Kap2-D5-C-Estrar-alla-nivaer-v4.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'När en alkohol möter en syra' },
        { typ: 'text', text: 'Du känner nu två funktionella grupper. Alkoholer har hydroxylgruppen, OH, och organiska syror har karboxylgruppen, COOH. Här ser du vad som händer när en alkohol och en organisk syra reagerar med varandra. Då bildas en ny sorts ämne: en *ester*. Estrar ger frukter deras doft, de används som lösningsmedel i nagellack och lim, och allt fett är estrar. Även biodiesel och sprängämnet nitroglycerin är estrar.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur en ester bildas av en alkohol och en organisk syra, och vad en *esterbindning* är',
          'hur estrar ger doft och smak, och hur de får sina namn',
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
        { typ: 'rubrik', text: 'Alkoholen och syran sätts ihop' },
        { typ: 'text', text: 'När en alkohol reagerar med en organisk syra bildas en ester och vatten. Med ord kan reaktionen skrivas:' },
        { typ: 'text', text: '\\[\\text{alkohol} + \\text{organisk syra} \\rightarrow \\text{ester} + \\text{vatten}\\]' },
        { typ: 'text', text: 'Ett exempel är etanol och ättiksyra. De bildar en ester som heter etylacetat, och vatten. Estern är varken en alkohol eller en syra. Atomerna har satts ihop på ett nytt sätt, och ett ämne med nya egenskaper har bildats. Reaktionen kallas *förestring*.' },
        { typ: 'rubrik', text: 'En vattenmolekyl lämnar' },
        { typ: 'text', text: 'När alkoholen och syran sätts ihop lämnar en vattenmolekyl. Det sker i tre steg:' },
        { typ: 'numrerad', punkter: [
          'Från syrans karboxylgrupp lämnar OH-delen.',
          'Från alkoholens hydroxylgrupp lämnar väteatomen.',
          'OH och H bildar tillsammans en vattenmolekyl, \\(\\ce{H2O}\\)⁠.'
        ] },
        // [BILD K1: befintlig k5-l9, Esterbildningen. Ändras: estern skrivs CH₃COOCH₂CH₃ i stället för CH₃–COO–CH₂–CH₃. Ordreaktionen under bilden skrivs med → i stället för ⇌: ”alkohol + organisk syra → ester + vatten”. ”Titta efter” utgår. Alt och bildtexter oförändrade]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-l9.svg', bredd: 650, hojd: 408, beskrivning: 'Esterbildningen, steg 1 och 2. Först etansyra och etanol med de delar markerade som ska lämna: en OH-grupp från syran och en väteatom från alkoholen. Sedan bildar de tillsammans en vattenmolekyl som lämnar.', bildtext: 'Syran lämnar OH och alkoholen lämnar H. Tillsammans blir de en vattenmolekyl.' },
        { typ: 'text', text: 'När vattnet har lämnat binds syrans kolatom till syreatomen från alkoholen. Den nya bindningen kallas *esterbindning*. Etylacetat skrivs med kondenserad formel \\(\\ce{CH3COOCH2CH3}\\)⁠. Den första delen, \\(\\ce{CH3CO}\\)⁠, kommer från ättiksyran. Den sista delen, \\(\\ce{OCH2CH3}\\)⁠, kommer från etanolen.' },
        // [BILD K7: ny k5-l9b, Esterbildningen steg 3 (k5-l9 delad i två, Joachim 2026-12-21). Bildtext Standard: ”När vattnet lämnat binds syrans kolatom till alkoholens syreatom. Den kopplingen är esterbindningen.” (flyttad från K1)]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-l9b.svg', bredd: 520, hojd: 256, beskrivning: 'Esterbildningen, steg 3. Resten av syran och resten av alkoholen sitter ihop med en esterbindning mellan syrans kolatom och alkoholens syreatom. Under står etyletanoat med sin formel och ordreaktionen alkohol plus organisk syra ger ester plus vatten.', bildtext: 'När vattnet lämnat binds syrans kolatom till alkoholens syreatom. Den kopplingen är esterbindningen.' },
        { typ: 'text', text: 'Räkna atomerna. Ättiksyra har två kolatomer, fyra väteatomer och två syreatomer. Etanol har två kolatomer, sex väteatomer och en syreatom. Tillsammans blir det fyra kolatomer, tio väteatomer och tre syreatomer. Estern har fyra kolatomer, åtta väteatomer och två syreatomer, och vattnet har resten: två väteatomer och en syreatom.' },
        { typ: 'rubrik', text: 'Svavelsyra gör reaktionen snabbare' },
        { typ: 'text', text: 'Blandar man bara en alkohol och en organisk syra går förestringen långsamt. Därför tillsätter man ofta lite svavelsyra. Svavelsyran är en *katalysator*. Den får reaktionen att gå snabbare utan att själv förbrukas, som katalysatorn du läste om i texten om förbränningen.' }
      ]
    },
    {
      id: 'doft', titel: 'Estrar ger doft och smak',
      block: [
        { typ: 'rubrik', text: 'Frukternas doft kommer från estrar' },
        { typ: 'text', text: 'När du känner doften av en banan eller en ananas är det molekyler som har lämnat frukten, spridits genom luften och nått din näsa. Många av dem är estrar. Estrar med kort kolkedja avdunstar lätt, och många har en söt, fruktig doft. *Isopentylacetat* doftar banan. *Etylbutanoat* doftar ananas, och den bildas av smörsyra. Smörsyran som luktar härsket smör blir alltså en del av en ester som doftar gott.' },
        { typ: 'text', text: 'En riktig frukt innehåller inte bara en ester. Doften är en blandning av många ämnen, och därför luktar en riktig banan mer sammansatt än en banansmak i godis.' },
        // [BILD K2: befintlig k5-l8, Estrar och deras dofter. Ändras: raden ”Pentylacetat · banan · banan” → ”Isopentylacetat · banan · banan”. Alt och bildtexter oförändrade]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-l8.svg', bredd: 860, hojd: 346, beskrivning: 'En tabell med sex estrar, vad deras doft påminner om och var de finns naturligt.', bildtext: 'Enskilda estrar har tydliga dofter, men en naturlig fruktdoft är alltid en blandning.' },
        { typ: 'rubrik', text: 'Samma molekyl, i frukt eller fabrik' },
        { typ: 'text', text: 'Estrar bildas i växter, men de kan också tillverkas i fabrik. Om två molekyler har samma atomer bundna på samma sätt är de samma ämne, var de än har bildats. En ester från en fabrik är alltså identisk med samma ester i en frukt. På förpackningar kallas sådana ämnen ibland *naturidentiska aromämnen|naturidentiskt aromämne*. De används som smak- och doftämnen i läsk, godis, glass, parfym och schampo.' },
        // [BILD K3: ny k5-c1, Estrar i vardagen. AI-foto: en banan, en ananas och några päron bredvid en flaska nagellack och en tub lim, på ett ljust bord. Inga varumärken eller etiketter med text. Alt: ”En banan, en ananas och päron bredvid nagellack och lim.” Bildtext Standard: ”Doften av frukten och lukten av nagellacket kommer från samma grupp ämnen: estrar.” Bildtext Enkel: ”Både frukten och nagellacket innehåller estrar.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-c1.webp', bredd: 1536, hojd: 1024, beskrivning: 'En banan, en ananas och päron bredvid nagellack och lim.', bildtext: 'Doften av frukten och lukten av nagellacket kommer från samma grupp ämnen: estrar.' },
        { typ: 'rubrik', text: 'Estrar är lösningsmedel' },
        { typ: 'text', text: 'Många estrar är bra lösningsmedel och används i färg, lack och lim. Etylacetat avdunstar lätt. Därför kan det lösa andra ämnen medan produkten används och sedan försvinna när den torkar. Lukten av nagellack och lim kommer ofta från etylacetat.' },
        { typ: 'rubrik', text: 'Namnet visar vilka delar som ingår' },
        { typ: 'text', text: 'En esters namn visar vilken alkohol och vilken syra den har bildats av. Den första delen kommer från alkoholen: etyl från etanol, metyl från metanol. Den andra delen kommer från syran och har samma namn som syrans negativa jon från text A: acetat från ättiksyra, butanoat från butansyra. Etylacetat kallas därför också etyletanoat. Du behöver inte kunna namnge alla estrar. Principen räcker: namnet visar vilka två delar som har satts ihop.' }
      ]
    },
    {
      id: 'fett', titel: 'Fett, biodiesel och nitroglycerin är estrar',
      block: [
        { typ: 'rubrik', text: 'Fett är glycerol med tre fettsyror' },
        { typ: 'text', text: 'I texten om alkoholer med flera hydroxylgrupper mötte du glycerol, som har tre OH-grupper. Varje OH-grupp kan bilda en esterbindning med en organisk syra. När glycerol reagerar med tre fettsyror bildas tre esterbindningar, och resultatet är en fettmolekyl:' },
        { typ: 'text', text: '\\[\\text{glycerol} + \\text{tre fettsyror} \\rightarrow \\text{fett} + \\text{tre vattenmolekyler}\\]' },
        { typ: 'text', text: 'En vattenmolekyl lämnar för varje esterbindning. Ett fett är alltså en ester med tre esterbindningar. Mer om fetterna kommer i delkapitlet om livets molekyler.' },
        // [BILD K4: befintlig k5-l10, Fettmolekylen. Ändras: ordreaktionen under bilden → ”glycerol + tre fettsyror → fett + tre vattenmolekyler”, och noten om tre vattenmolekyler står kvar. ”Titta efter” utgår. Alt och bildtexter oförändrade]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-l10.svg', bredd: 640, hojd: 371, beskrivning: 'En fettmolekyl schematiskt. Glycerolen till vänster med tre bindningar ut, och tre fettsyror av olika längd till höger. De tre esterbindningarna är inringade.', bildtext: 'Varje esterbindning bildades genom att en vattenmolekyl lämnade. Tre bindningar betyder tre vattenmolekyler.' },
        { typ: 'rubrik', text: 'Esterbindningen kan brytas igen' },
        { typ: 'text', text: 'Reaktionen kan också gå åt andra hållet. Med vatten och rätt förutsättningar kan esterbindningen brytas, så att estern delas i en alkohol och en organisk syra igen. Det behövs i text D, där fett blir tvål.' },
        { typ: 'rubrik', text: 'Biodiesel är en ester' },
        { typ: 'text', text: 'I texten om biobränslen läste du om RME, biodiesel av rapsolja. Rapsolja är ett fett. När den får reagera med metanol byts glycerolen ut, och fettsyrorna bildar estrar med metanol i stället. RME betyder rapsmetylester.' },
        { typ: 'rubrik', text: 'Nitroglycerin är en ester' },
        { typ: 'text', text: 'I texten om alkoholer med flera hydroxylgrupper läste du att nitroglycerin görs av glycerol. Nitroglycerin är också en ester. Glycerolen reagerar då inte med en organisk syra utan med *salpetersyra*, som är en oorganisk syra. Alla tre OH-grupperna bildar esterbindningar, och tre vattenmolekyler lämnar. Det kemiska namnet är glyceroltrinitrat. Det visar att molekylen har tre delar från salpetersyran, som kallas nitrat.' },
        // [BILD K5: ny k5-c2, Nitroglycerin bildas. Förebild SK s. 136. Glycerol till vänster med de tre OH-grupperna markerade. Plus tre salpetersyramolekyler, ritade som HONO₂ med OH-delen markerad. Pil till höger. Glyceroltrinitrat med de tre nya bindningarna markerade, plus tre vattenmolekyler. Syret rött som i k5-l2. Alt: ”Glycerol och tre salpetersyramolekyler bildar glyceroltrinitrat och tre vattenmolekyler. Varje OH-grupp i glycerolen bildar en bindning med en salpetersyramolekyl.” Bildtext Standard: ”Nitroglycerin är en ester av glycerol och salpetersyra. Tre bindningar, tre vattenmolekyler.” Bildtext Enkel: ”Glycerol och salpetersyra blir nitroglycerin. Tre vattenmolekyler lämnar.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-c2.svg', bredd: 860, hojd: 322, beskrivning: 'Glycerol och tre salpetersyramolekyler bildar glyceroltrinitrat och tre vattenmolekyler. Varje OH-grupp i glycerolen bildar en bindning med en salpetersyramolekyl.', bildtext: 'Nitroglycerin är en ester av glycerol och salpetersyra. Tre bindningar, tre vattenmolekyler.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En ester bildas när en alkohol reagerar med en organisk syra. Samtidigt lämnar en vattenmolekyl. Reaktionen kallas förestring.',
          'Syrans kolatom binds till alkoholens syreatom. Den bindningen kallas esterbindning. Svavelsyra fungerar som katalysator.',
          'Många estrar har fruktig doft och används som smak- och doftämnen. Etylacetat är ett lösningsmedel i nagellack och lim.',
          'Esterns namn visar vilken alkohol och vilken syra den har bildats av, som etylacetat av etanol och ättiksyra.',
          'Fett är estrar av glycerol och tre fettsyror. Biodiesel (RME) och nitroglycerin är också estrar.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
