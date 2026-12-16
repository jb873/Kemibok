/* 📘 STANDARD – ur doc/leveranser/kolatomen/Kap2-D1-C-Fotosyntes-och-cellandning-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Kol rör sig mellan luften och det levande' },
        { typ: 'text', text: 'Kol finns inte bara bundet i bergarter, bränslen och olika material. Det rör sig också hela tiden mellan atmosfären och levande organismer. Växter tar upp kol ur luften, kolet förs vidare genom näringskedjor och återvänder så småningom till atmosfären.' },
        { typ: 'text', text: 'Två processer är särskilt viktiga för denna rörelse: *fotosyntesen|fotosyntes* och *cellandningen|cellandning*. Genom fotosyntesen byggs energirika organiska ämnen upp. Genom cellandningen bryts de ner igen.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur fotosyntesen bygger druvsocker av koldioxid och vatten, och hur ljusenergi blir *kemisk energi*',
          'hur cellandningen frigör energin, och att både växter och djur har cellandning',
          'varför fotosyntes och cellandning är motsatta processer, både för ämnena och för energin'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'fotosyntes', titel: 'Fotosyntesen bygger socker av koldioxid och vatten',
      block: [
        { typ: 'rubrik', text: 'Växten hämtar koldioxid ur luften och vatten ur marken' },
        { typ: 'text', text: 'Luften omkring oss innehåller koldioxid, \\(\\ce{CO2}\\). Varje koldioxidmolekyl innehåller en kolatom. Växter tar upp koldioxid genom små öppningar i bladen, som kallas klyvöppningar. Samtidigt tar växtens rötter upp vatten ur marken. Koldioxiden och vattnet är växtens råvaror. Det betyder att kolet i en växt kommer från luften, inte från jorden.' },
        { typ: 'rubrik', text: 'Solljusets energi gör att druvsocker kan bildas' },
        { typ: 'text', text: 'Med hjälp av energi från solljuset kan växten använda koldioxid och vatten för att bygga druvsocker, glukos. Vid reaktionen bildas också syrgas.' },
        { typ: 'text', text: 'Fotosyntesen kan sammanfattas:' },
        { typ: 'text', text: '\\[\\text{koldioxid} + \\text{vatten} + \\text{ljusenergi} \\rightarrow \\text{druvsocker} + \\text{syrgas}\\]' },
        { typ: 'text', text: 'Med kemiska formler skrivs reaktionen:' },
        { typ: 'text', text: '\\[\\ce{6 CO2 + 6 H2O ->[ljus] C6H12O6 + 6 O2}\\]' },
        { typ: 'text', text: 'Formeln är balanserad, på det sätt du lärde dig i delkapitlet om reaktionsformler. Räkna kolatomerna: sex koldioxidmolekyler innehåller sex kolatomer, och glukosmolekylen innehåller också sex. Inga kolatomer försvinner på vägen.' },
        // [BILD A8: befintlig k1-a8, Fotosyntesen, oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k1-a8.svg', bredd: 800, hojd: 420, beskrivning: 'En växt med blad, stjälk och rötter i marken. Sex mörka prickar följer en väg från koldioxid i luften, in genom ett blad, till en glukosmolekyl i stjälken. Tunnare pilar visar vatten upp från marken, ljus in uppifrån och syrgas ut.', bildtext: 'Vid fotosyntesen förs kolatomerna från luftens koldioxid in i glukosen.' },
        { typ: 'text', text: 'Fotosyntes sker inte bara i landväxter. Alger och växtplankton i sjöar och hav har också fotosyntes, och ungefär hälften av all fotosyntes på jorden sker i havet.' },
        { typ: 'rubrik', text: 'Ljusenergi omvandlas till kemisk energi' },
        { typ: 'text', text: 'Vid fotosyntesen omvandlas ljusenergi till *kemisk energi*. Energin lagras i druvsockret. Därför innehåller druvsockret och syrgasen tillsammans mer kemisk energi än koldioxiden och vattnet gjorde. Den kemiska energin ökar alltså vid fotosyntesen. Energin kommer från solljuset. Den har inte uppstått ur ingenting.' },
        { typ: 'rubrik', text: 'Kolet från luften byggs in i växten och förs vidare' },
        { typ: 'text', text: 'Kolatomer som först fanns i luftens koldioxid sitter nu i glukosmolekyler. Kolet har alltså förflyttats från atmosfären till ett organiskt ämne.' },
        { typ: 'text', text: 'Växten kan använda glukosen direkt som energikälla, men också bygga om den till andra organiska ämnen. Av glukosen bygger växten stärkelse, som är ett energiförråd, och cellulosa, som bygger upp cellväggarna. Kolatomerna kan också hamna i fett och proteiner. På så sätt blir kolet en del av växtens blad, stam, rötter, frön och frukter.' },
        { typ: 'text', text: 'När ett djur äter en växt förs kolatomerna vidare till djuret. När ett djur äter ett annat djur kan kolet föras vidare ännu en gång. Fotosyntesen är därför den viktigaste vägen för kol från atmosfären in i levande organismer och näringskedjor.' }
      ]
    },
    {
      id: 'cellandning', titel: 'Cellandningen bryter ner socker och frigör energi',
      block: [
        { typ: 'rubrik', text: 'Cellerna behöver energi och får den ur glukosen' },
        { typ: 'text', text: 'Levande celler behöver energi. Växter behöver energi för att växa, transportera ämnen och bygga nya celler. Djur behöver energi till rörelse, kroppsvärme och cellernas arbete.' },
        { typ: 'text', text: 'Energin kan frigöras genom *cellandningen|cellandning*. Vid cellandningen reagerar glukos med syrgas. Glukosmolekylen bryts ner och det bildas koldioxid och vatten.' },
        { typ: 'text', text: 'Cellandningen kan sammanfattas:' },
        { typ: 'text', text: '\\[\\text{druvsocker} + \\text{syrgas} \\rightarrow \\text{koldioxid} + \\text{vatten} + \\text{energi}\\]' },
        { typ: 'text', text: 'Med kemiska formler skrivs reaktionen:' },
        { typ: 'text', text: '\\[\\ce{C6H12O6 + 6 O2 -> 6 CO2 + 6 H2O + energi}\\]' },
        // [BILD A9: befintlig k1-a9, Cellandningen, oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k1-a9.svg', bredd: 800, hojd: 420, beskrivning: 'En cell som tar in glukos och syrgas. Ut går koldioxid, vatten och energi. Sex kolatomer följs från glukosen till koldioxiden.', bildtext: 'Cellandningen frigör den energi som lagrades vid fotosyntesen, och kolatomerna återgår till koldioxid.' },
        { typ: 'rubrik', text: 'Energin skapas inte i cellandningen, den frigörs' },
        { typ: 'text', text: 'Energin fanns lagrad som kemisk energi i glukosmolekylen. När glukosen reagerar med syrgas och nya ämnen bildas frigörs en del av denna energi, och cellen kan använda den. Den kemiska energin minskar alltså vid cellandningen. Det var solljuset som en gång tillförde energin, vid fotosyntesen. Energin skapas inte och försvinner inte. Den omvandlas från en form till en annan, precis som energiprincipen säger.' },
        { typ: 'text', text: 'Samtidigt händer något viktigt med kolatomerna. De sex kolatomer som fanns i glukosmolekylen hamnar i sex koldioxidmolekyler. Kolet kan därefter återvända till atmosfären.' },
        { typ: 'rubrik', text: 'Både växter och djur har cellandning' },
        { typ: 'text', text: 'Det är alltså fel att tänka att växter bara utför fotosyntes medan djur utför cellandning. Växter utför båda. Fotosyntesen bygger upp energirika organiska ämnen, medan cellandningen gör att växtens celler kan använda den energi som finns lagrad i dem. Cellandningen pågår i växten dygnet runt, även när det är ljust och fotosyntesen är igång.' },
        { typ: 'text', text: 'När organismer dör finns mycket av deras kol fortfarande kvar i kroppen. Nedbrytare, framför allt bakterier och svampar, bryter då ner det organiska materialet. Även de har cellandning och avger därför koldioxid. På så sätt återförs kol från döda organismer till atmosfären.' }
      ]
    },
    {
      id: 'motsatser', titel: 'Fotosyntes och cellandning är varandras motsatser',
      block: [
        { typ: 'rubrik', text: 'Produkterna i den ena processen är råvaror i den andra' },
        { typ: 'text', text: 'Vid fotosyntesen används koldioxid och vatten för att bygga glukos och syrgas. Energi från solljuset måste tillföras. Vid cellandningen används glukos och syrgas, och det bildas koldioxid och vatten. Samtidigt frigörs energi som cellerna kan använda.' },
        { typ: 'text', text: 'Produkterna från den ena processen är alltså råvaror i den andra. Därför kan fotosyntesen och cellandningen beskrivas som motsatta processer. Det gäller också energin: vid fotosyntesen ökar den kemiska energin, och vid cellandningen minskar den.' },
        { typ: 'rubrik', text: 'Processerna är ändå inte varandras spegelbilder i allt' },
        { typ: 'text', text: 'Fotosyntesen kräver ljus och sker bara i gröna växtdelar och i alger, medan cellandningen pågår i alla celler dygnet runt.' },
        { typ: 'text', text: 'Det finns också en skillnad mellan kolet och energin. Samma kolatomer kan gå runt mellan luften och det levande om och om igen. Energin gör det inte. Den kommer in med solljuset och lämnar till slut som värme. Ämnena går runt, men energin passerar igenom.' },
        { typ: 'rubrik', text: 'Fotosyntes och cellandning är en del av kolets kretslopp' },
        { typ: 'text', text: 'Genom dessa båda processer rör sig kol hela tiden mellan atmosfären och levande organismer. Det är den snabba delen av kolets kretslopp. Hur kretsloppet hänger ihop, och hur en del kol lämnar det och lagras i miljontals år, kan du läsa om i kapitlet om hållbar utveckling. Formlerna i ord för kretsloppet finns också i delkapitlet om materia, energi och förändring.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Vid fotosyntesen bygger växter och alger druvsocker (glukos) och syrgas av koldioxid och vatten. Kolet i en växt kommer från luften.',
          'Fotosyntesen omvandlar ljusenergi till kemisk energi. Den kemiska energin ökar.',
          'Vid cellandningen reagerar glukos med syrgas, och det bildas koldioxid och vatten. Energin som frigörs kom en gång från solen. Den kemiska energin minskar.',
          'Både växter och djur har cellandning, dygnet runt. Nedbrytarna återför kolet från döda organismer till luften.',
          'Fotosyntes och cellandning är motsatta processer. Kolatomerna går runt, men energin passerar igenom.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
