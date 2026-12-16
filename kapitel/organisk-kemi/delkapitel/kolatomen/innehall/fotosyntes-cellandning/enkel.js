/* 📗 ENKEL – ur doc/leveranser/kolatomen/Kap2-D1-C-Fotosyntes-och-cellandning-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Kol rör sig mellan luften och det levande' },
        { typ: 'text', text: 'Ett stort träd kan ha en massa på flera ton. Det mesta av det materialet kommer från luften, och det överraskar många. I den här texten får du följa kolatomerna från luften in i växterna och tillbaka ut igen.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur *fotosyntesen|fotosyntes* bygger druvsocker av koldioxid och vatten med energi från solen',
          'hur *cellandningen|cellandning* frigör energin, och att både växter och djur har cellandning',
          'varför fotosyntes och cellandning är motsatta processer'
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
        { typ: 'rubrik', text: 'Växten hämtar två råvaror från två håll' },
        { typ: 'text', text: 'Luften omkring oss innehåller koldioxid, \\(\\ce{CO2}\\). Det är inte mycket, ungefär fyra molekyler av tiotusen, men det räcker.' },
        { typ: 'text', text: 'Varje koldioxidmolekyl innehåller en kolatom. Det är den kolatomen som allt handlar om.' },
        { typ: 'text', text: 'Växten tar in koldioxid genom små öppningar på bladens undersida. Öppningarna kallas klyvöppningar och kan öppnas och stängas.' },
        { typ: 'text', text: 'Samtidigt tar växtens rötter upp vatten ur marken. Vattnet transporteras upp genom stammen till bladen.' },
        { typ: 'text', text: 'Nu har växten sina två råvaror: koldioxid från luften och vatten från marken.' },
        { typ: 'rubrik', text: 'Solljuset driver reaktionen' },
        { typ: 'text', text: 'Koldioxid och vatten reagerar inte med varandra av sig själva. Det behövs energi.' },
        { typ: 'text', text: 'Den energin kommer från solljuset. Med hjälp av ljusenergin kan växten bygga ihop koldioxid och vatten till druvsocker, som också kallas glukos. Samtidigt bildas syrgas.' },
        { typ: 'text', text: 'Så här kan man skriva det:' },
        { typ: 'text', text: '\\[\\text{koldioxid} + \\text{vatten} + \\text{ljusenergi} \\rightarrow \\text{druvsocker} + \\text{syrgas}\\]' },
        { typ: 'text', text: 'Med kemiska formler:' },
        { typ: 'text', text: '\\[\\ce{6 CO2 + 6 H2O ->[ljus] C6H12O6 + 6 O2}\\]' },
        { typ: 'text', text: 'Läs formeln långsamt. Till vänster står sex koldioxidmolekyler. Varje sådan har en kolatom, alltså sex kolatomer totalt. Till höger står en glukosmolekyl, \\(\\ce{C6H12O6}\\), som innehåller sex kolatomer.' },
        { typ: 'text', text: 'Sex in, sex ut. Inga kolatomer försvinner. De har bara flyttat. Formeln är balanserad.' },
        // [BILD A8: befintlig k1-a8, Fotosyntesen, oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k1-a8.svg', bredd: 800, hojd: 420, beskrivning: 'En växt med blad, stjälk och rötter i marken. Sex mörka prickar följer en väg från koldioxid i luften, in genom ett blad, till en glukosmolekyl i stjälken. Tunnare pilar visar vatten upp från marken, ljus in uppifrån och syrgas ut.', bildtext: 'Följ de sex prickarna. Kolet i växten kommer från luften, inte från jorden.' },
        { typ: 'rubrik', text: 'Solenergin lagras i sockret' },
        { typ: 'text', text: 'Ljusenergin försvinner inte. Den lagras i druvsockret. Efter fotosyntesen finns det alltså mer energi lagrad i ämnena än före. Det är den energin som växter och djur sedan lever på.' },
        { typ: 'rubrik', text: 'Även alger har fotosyntes' },
        { typ: 'text', text: 'Det är inte bara gröna växter på land som har fotosyntes. Alger och små växtplankton i havet har det också. Ungefär hälften av all fotosyntes på jorden sker i havet.' },
        { typ: 'rubrik', text: 'Kolet i växten kommer från luften' },
        { typ: 'text', text: 'Här finns något som lätt blir fel. Många tror att ett träd är byggt av ämnen som rötterna hämtat ur jorden.' },
        { typ: 'text', text: 'Så är det inte. Nästan allt kol i en trädstam kommer från luften, genom bladen. Ett stort träd har alltså till stor del byggts av koldioxid.' },
        { typ: 'rubrik', text: 'Kolet förs vidare i näringskedjan' },
        { typ: 'text', text: 'Växten kan använda glukosen som energi direkt. Men den kan också bygga om glukosen till andra ämnen. Av glukosen gör växten stärkelse, som är ett förråd av energi, och cellulosa, som bygger upp växtens cellväggar. Kolet kan också hamna i fett och proteiner.' },
        { typ: 'text', text: 'Kolatomerna hamnar då i bladen, stammen, rötterna, fröna och frukterna.' },
        { typ: 'text', text: 'När ett djur äter växten följer kolatomerna med in i djuret. Äter sedan ett annat djur upp det djuret följer kolet med ännu ett steg.' },
        { typ: 'text', text: 'Fotosyntesen är alltså den väg som kolet tar från luften in i allt levande.' }
      ]
    },
    {
      id: 'cellandning', titel: 'Cellandningen bryter ner socker och frigör energi',
      block: [
        { typ: 'rubrik', text: 'Alla celler behöver energi' },
        { typ: 'text', text: 'Levande celler behöver energi hela tiden.' },
        { typ: 'text', text: 'En växt behöver energi för att växa, flytta ämnen inom sig och bygga nya celler. Ett djur behöver energi till att röra sig, hålla värmen och få cellerna att fungera.' },
        { typ: 'text', text: 'Energin finns lagrad i glukosmolekylen. Cellen behöver ett sätt att få ut den.' },
        { typ: 'rubrik', text: 'Glukos reagerar med syrgas' },
        { typ: 'text', text: 'Det sker genom cellandningen.' },
        { typ: 'text', text: 'Vid cellandningen reagerar glukos med syrgas. Glukosmolekylen bryts ner, och det bildas koldioxid och vatten.' },
        { typ: 'text', text: '\\[\\text{druvsocker} + \\text{syrgas} \\rightarrow \\text{koldioxid} + \\text{vatten} + \\text{energi}\\]' },
        { typ: 'text', text: 'Med kemiska formler:' },
        { typ: 'text', text: '\\[\\ce{C6H12O6 + 6 O2 -> 6 CO2 + 6 H2O + energi}\\]' },
        // [BILD A9: befintlig k1-a9, Cellandningen, oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k1-a9.svg', bredd: 800, hojd: 420, beskrivning: 'En cell som tar in glukos och syrgas. Ut går koldioxid, vatten och energi. Sex kolatomer följs från glukosen till koldioxiden.', bildtext: 'Vid cellandningen hamnar kolatomerna från sockret i koldioxid igen.' },
        { typ: 'rubrik', text: 'Energin skapas inte, den frigörs' },
        { typ: 'text', text: 'Det är lätt att tro att cellandningen tillverkar energi. Det gör den inte.' },
        { typ: 'text', text: 'Energin fanns redan där, lagrad inuti glukosmolekylen. När molekylen bryts ner och nya ämnen bildas frigörs en del av den energin, och cellen kan använda den. Efteråt finns det alltså mindre energi lagrad i ämnena.' },
        { typ: 'text', text: 'Från början kom energin från solen. Det var solljuset som en gång tillförde energin när växten byggde glukosen. Energi kan inte skapas och inte försvinna. Den byter bara form.' },
        { typ: 'text', text: 'Energin i din kropp just nu är alltså solenergi som tagit en omväg.' },
        { typ: 'rubrik', text: 'Kolatomerna går tillbaka till luften' },
        { typ: 'text', text: 'Följ kolatomerna igen. Glukosmolekylen innehöll sex kolatomer. Efter cellandningen sitter de sex kolatomerna i sex koldioxidmolekyler.' },
        { typ: 'text', text: 'Koldioxiden andas ut, och kolet är tillbaka i luften.' },
        { typ: 'rubrik', text: 'Både växter och djur har cellandning' },
        { typ: 'text', text: 'Här gör många fel. Man tror att växter har fotosyntes och djur har cellandning, som om de delade upp arbetet mellan sig.' },
        { typ: 'text', text: 'Så är det inte. Växter har både fotosyntes och cellandning. Fotosyntesen bygger upp glukosen, och cellandningen gör att växtens egna celler kan använda energin i den. Cellandningen pågår hela tiden, både på dagen och på natten.' },
        { typ: 'rubrik', text: 'Även döda organismer lämnar tillbaka sitt kol' },
        { typ: 'text', text: 'När en växt eller ett djur dör finns kolet kvar i kroppen.' },
        { typ: 'text', text: 'Då tar nedbrytarna vid, framför allt bakterier och svampar. De bryter ner det döda materialet och använder energin i det. Även de har cellandning, och även de avger koldioxid.' },
        { typ: 'text', text: 'Så återvänder kolet från döda organismer till luften.' }
      ]
    },
    {
      id: 'motsatser', titel: 'Fotosyntes och cellandning är varandras motsatser',
      block: [
        { typ: 'rubrik', text: 'Det ena bygger upp, det andra bryter ner' },
        { typ: 'text', text: 'Ställ de två processerna bredvid varandra.' },
        { typ: 'text', text: 'Fotosyntesen tar koldioxid och vatten och bygger glukos och syrgas. Den behöver energi från solljuset, och energin lagras i sockret.' },
        { typ: 'text', text: 'Cellandningen tar glukos och syrgas och bildar koldioxid och vatten. Den frigör energin igen.' },
        { typ: 'text', text: 'Titta på orden. Det som är råvaror i den ena processen är produkter i den andra, och tvärtom. Därför kallas de motsatta processer.' },
        { typ: 'rubrik', text: 'En kolatom kan gå runt och runt' },
        { typ: 'text', text: 'Så här kan en kolatom röra sig:' },
        { typ: 'numrerad', punkter: [
          'Kolatomen sitter i luftens koldioxid.',
          'Fotosyntesen för in den i en glukosmolekyl i ett blad.',
          'Ett djur äter bladet, och kolatomen hamnar i djurets kropp.',
          'Djurets cellandning bryter ner sockret. Kolatomen hamnar i en koldioxidmolekyl som andas ut.',
          'Nu är kolatomen tillbaka i luften och kan tas upp av en växt igen.'
        ] },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: fotosyntesen bygger socker av koldioxid och vatten med energi från solen, och cellandningen bryter ner sockret och frigör energin igen.' },
        { typ: 'rubrik', text: 'Kolet går runt, energin gör det inte' },
        { typ: 'text', text: 'Fotosyntesen behöver ljus och sker bara i gröna växtdelar och i alger. Cellandningen pågår hela tiden, i varje cell, dygnet runt.' },
        { typ: 'text', text: 'Kolatomerna kan gå runt om och om igen. Men energin går inte runt. Den kommer in med solljuset och försvinner till slut ut som värme.' },
        { typ: 'text', text: 'Kolets väg genom naturen kallas kolets kretslopp. Mer om det kan du läsa i kapitlet om hållbar utveckling.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Vid fotosyntesen bygger växter och alger druvsocker och syrgas av koldioxid och vatten.',
          'Energin från solljuset lagras i sockret.',
          'Vid cellandningen bryts sockret ner till koldioxid och vatten, och energin frigörs.',
          'Både växter och djur har cellandning, dygnet runt.',
          'Fotosyntes och cellandning är motsatta processer. Kolet går runt, men energin passerar igenom.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
