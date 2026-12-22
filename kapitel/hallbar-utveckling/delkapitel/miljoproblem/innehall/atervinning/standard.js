/* 📘 STANDARD – ur doc/leveranser/hallbar-utveckling/Kap4-D4-F-Atervinning-och-livscykelanalys-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En gammal mobiltelefon kan bli råvara till en ny' },
        { typ: 'text', text: 'I början av kapitlet läste du om mobiltelefonen som ett exempel på hållbar utveckling. När telefonen har slutat fungera finns alla metaller som behövdes för att tillverka den fortfarande kvar. Genom att ta vara på dem kan vi minska behovet av nya gruvor och samtidigt minska spridningen av miljögifter.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'skillnaden mellan en *linjär ekonomi* och en *cirkulär ekonomi*',
          'hur *avfallstrappan* hjälper oss att hushålla med resurser',
          'varför vissa material är lättare att återvinna än andra',
          'hur en *livscykelanalys* används för att jämföra produkter'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'kretsekonomi', titel: 'Resurserna kan användas flera gånger',
      block: [
        { typ: 'rubrik', text: 'En cirkulär ekonomi efterliknar naturens kretslopp' },
        { typ: 'text', text: 'I en *linjär ekonomi* tar människan råvaror ur naturen, tillverkar produkter, använder dem och slänger dem. Då förbrukas ändliga resurser, samtidigt som avfall och föroreningar sprids i naturen. I en *cirkulär ekonomi* används produkter och material i stället så länge som möjligt, och när en produkt inte längre går att använda blir materialet råvara till nya produkter. Det liknar naturens kretslopp, som du läste om i förra delkapitlet. Enligt materiaprincipen försvinner inga atomer, men så länge de finns samlade är det mycket lättare att använda dem igen än när de har spridits ut i naturen.' },
        // [BILD F1: ny h4-f1, linjär ekonomi där råvaror blir produkter och sedan avfall, jämförd med cirkulär ekonomi där produkter repareras och återanvänds och materialet förs tillbaka till tillverkningen, jämförelse]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-f1.svg', bredd: 440, hojd: 300, beskrivning: 'Linjär och cirkulär ekonomi. Linjär: råvaror, tillverkning, användning och avfall på en rak linje. Cirkulär: tillverkning, användning, reparera och återanvända, materialåtervinning och tillbaka till tillverkningen i en slinga.', bildtext: 'I en cirkulär ekonomi används produkterna länge, och materialet blir råvara till nya produkter.' },
        { typ: 'rubrik', text: 'Avfallstrappan visar hur resurserna bäst tas tillvara' },
        { typ: 'text', text: 'I hela EU används *avfallstrappan* för att visa i vilken ordning avfall ska förebyggas och tas om hand. Överst står att förebygga avfall, genom att köpa mindre, laga sådant som går sönder och minska matsvinnet. Nästa steg är att återanvända produkter, till exempel genom att köpa begagnade kläder eller ärva möbler. Därefter kommer *materialåtervinning*, där materialet används för att tillverka nya produkter, och sedan *energiåtervinning*, där avfallet förbränns och värmen tas tillvara. Längst ner står *deponering*, som innebär att avfallet läggs på en soptipp. Ju högre upp i avfallstrappan vi kommer, desto mindre resurser och energi går det i regel åt.' },
        // [BILD F2: ny h4-f2, avfallstrappan med förebygga överst, följt av återanvända, materialåtervinning, energiåtervinning och deponering, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-f2.svg', bredd: 440, hojd: 282, beskrivning: 'Avfallstrappan i fem steg uppifrån: förebygga, återanvända, materialåtervinning, energiåtervinning och deponering. Ju högre upp, desto mindre resurser och energi går åt.', bildtext: 'Avfallstrappan visar i vilken ordning avfall ska förebyggas och tas om hand. Det översta steget sparar mest.' }
      ]
    },
    {
      id: 'atervinning', titel: 'Olika material är olika lätta att återvinna',
      block: [
        { typ: 'rubrik', text: 'Metaller och glas kan återvinnas många gånger' },
        { typ: 'text', text: 'Metaller kan smältas om många gånger utan att deras egenskaper försämras, eftersom metallatomerna finns kvar. Att återvinna aluminium kräver bara omkring 5 procent av den energi som behövs för att framställa nytt aluminium ur malm. Även glas kan smältas om utan att kvaliteten försämras. En mobiltelefon innehåller ett tjugotal olika metaller. Bland dem finns kritiska metaller som kobolt och litium, men också giftiga metaller. Därför ska telefonen lämnas in som elavfall, både för att spara resurser och för att hindra att giftiga metaller sprids. Svårigheten är att metallerna finns i små mängder och sitter tätt ihop.' },
        { typ: 'text', text: 'Pantsystemet gör det lättare att samla in burkar och flaskor, och i Sverige lämnas omkring nio av tio pantburkar tillbaka för återvinning.' },
        { typ: 'rubrik', text: 'Papper, plast och textilier är svårare att återvinna' },
        { typ: 'text', text: 'Papper kan återvinnas ungefär 5–7 gånger. Vid varje återvinning blir fibrerna kortare, och därför behöver nya fibrer från skogen tillföras. Vid mekanisk återvinning av plast sorteras, tvättas och smälts plasten. Polymerkedjorna kan bli kortare för varje gång, vilket försämrar materialets egenskaper, och blandningar av olika plaster är särskilt svåra att återvinna. Plast kan också återvinnas kemiskt, genom att kedjorna bryts ner till mindre molekyler som kan bli ny plast. Textilier hör till de svåraste materialen att återvinna, eftersom ett klädesplagg ofta innehåller både bomull och polyester, vars fibrer är svåra att skilja åt. Sedan 2025 ska textilavfall samlas in separat i hela EU, med vissa undantag.' },
        // [BILD F3: ny h4-f3, en aluminiumburk, ett papper, en plastflaska och ett klädesplagg med förstoringar som visar materialens uppbyggnad: metallatomer, korta och långa fibrer, polymerkedjor och blandade fibrer, jämförelse]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-f3.svg', bredd: 440, hojd: 316, beskrivning: 'Fyra material med förstoringar: en aluminiumburk med metallatomer, ett papper med korta och långa fibrer, en plastflaska med polymerkedjor och ett klädesplagg med blandade fibrer av bomull och polyester.', bildtext: 'Metallatomerna finns kvar när metallen smälts om. Fibrer och polymerkedjor blir kortare och är svåra att skilja åt.' }
      ]
    },
    {
      id: 'livscykelanalys', titel: 'En livscykelanalys visar produktens miljöpåverkan',
      block: [
        { typ: 'rubrik', text: 'Hela produktens liv räknas med' },
        { typ: 'text', text: 'En *livscykelanalys*, LCA, är en undersökning av en produkts miljöpåverkan under hela dess liv. Den omfattar utvinningen av råvaror, tillverkningen, transporterna, användningen och hanteringen av avfallet. I analysen räknar man bland annat på hur mycket energi och vatten som används och vilka kemikalier och växthusgaser som släpps ut. För att olika växthusgaser ska kunna jämföras räknas utsläppen om till *koldioxidekvivalenter|koldioxidekvivalent*, som anger hur mycket koldioxid som skulle ge samma uppvärmning. Som du läste i text A ger metan ungefär 30 gånger så stor uppvärmning som samma massa koldioxid under hundra år.' },
        // [BILD F4: ny h4-f4, en tygkasses livscykel från bomullsodling och tillverkning till transport, användning och avfall, med energi, vatten och utsläpp vid varje steg, förlopp]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-f4.svg', bredd: 440, hojd: 290, beskrivning: 'Tygkassens livscykel i fem steg under varandra: bomullsodling, tillverkning, transport, användning och avfall. I varje steg räknas energi, vatten och utsläpp.', bildtext: 'En livscykelanalys räknar med energi, vatten och utsläpp i varje steg, från odlingen till avfallet.' },
        { typ: 'rubrik', text: 'Resultatet beror på hur produkten används' },
        { typ: 'text', text: 'En tygkasse av bomull kräver mer resurser att tillverka än en tunn plastpåse. Därför behöver tygkassen användas många gånger innan den blir det bättre miljövalet. Ett material som kräver mycket energi vid tillverkningen kan också få lägre miljöpåverkan totalt om det är lätt att återvinna. Olika livscykelanalyser kan dock ge olika resultat beroende på vad som räknas med och vilka antaganden som görs. Därför behövs källkritik, eftersom ett företag som säljer en produkt kan ha ett intresse av att analysen visar ett visst resultat.' },
        { typ: 'text', text: 'Det globala målet ”Hållbar konsumtion och produktion” knyter ihop hela kapitlet. Genom att använda resurserna längre och minska spridningen av ämnen kan vi samtidigt begränsa den förstärkta växthuseffekten, övergödningen och problemen med metaller och plast i miljön.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'I en linjär ekonomi blir produkter till avfall. I en cirkulär ekonomi används produkter och material så länge som möjligt.',
          'Avfallstrappan visar att det är bättre att förebygga avfall än att återvinna det, och att deponering är det sämsta.',
          'Metaller och glas kan återvinnas många gånger, medan papper, plast och textilier är svårare.',
          'En livscykelanalys undersöker en produkts miljöpåverkan från råvara till avfall. Resultatet beror på vad som räknas med.',
          'Genom att hushålla med resurser och minska spridningen av ämnen kan flera miljöproblem begränsas samtidigt.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
