/* 📗 ENKEL – ur doc/leveranser/alkoholer/Kap2-D4-C-Alkoholer-med-flera-hydroxylgrupper-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En alkohol kan ha flera hydroxylgrupper' },
        { typ: 'text', text: 'En alkohol kan ha mer än en OH-grupp. Den kan ha två, tre eller fler. Ju fler OH-grupper molekylen har, desto mer ändras ämnets egenskaper. Två viktiga exempel är *glykol*, som har två OH-grupper, och *glycerol*, som har tre.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad en *tvåvärd alkohol|tvåvärd* alkohol är, och varför glykol finns i bilens kylarvätska',
          'vad en *trevärd alkohol|trevärd* alkohol är, och vad glycerol används till',
          'varför fler OH-grupper ger högre kokpunkt'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'glykol', titel: 'Glykol har två hydroxylgrupper',
      block: [
        { typ: 'rubrik', text: 'Namnet berättar hur molekylen ser ut' },
        { typ: 'text', text: 'Det som kallas glykol heter egentligen *etandiol*. Läs namnet i delar. Etan- betyder två kolatomer. -diol betyder två OH-grupper, eftersom di betyder två. Alltså är glykol en alkohol med två kolatomer och två OH-grupper.' },
        { typ: 'text', text: 'Formeln kan skrivas så här:' },
        { typ: 'text', text: '\\[\\ce{HO-CH2-CH2-OH}\\]' },
        { typ: 'text', text: 'Det är en OH-grupp i vardera änden, med två kolatomer emellan. En alkohol med två OH-grupper kallas *tvåvärd alkohol|tvåvärd*.' },
        { typ: 'text', text: 'Jämför med etanol. Etanol har också två kolatomer, men bara en OH-grupp. Det är hela skillnaden, och ändå används ämnena till helt olika saker.' },
        { typ: 'rubrik', text: 'Glykol hindrar vatten från att frysa' },
        { typ: 'text', text: 'Glykol används i *kylarvätska* i bilar. Vatten är bra på att föra bort värme från motorn, men det fryser vid 0 °C. Då kan motorn gå sönder en kall natt.' },
        { typ: 'text', text: 'För att vatten ska bli is måste vattenmolekylerna ordna sig i ett regelbundet mönster. Glykolmolekylerna lägger sig mellan vattenmolekylerna och kommer i vägen. Då blir det svårare att bilda is, och blandningen fryser först vid en mycket lägre temperatur. Det kallas *fryspunktsnedsättning*. Hälften glykol och hälften vatten fryser först vid ungefär −35 °C.' },
        // [BILD K8: befintlig k4-k8, Glykolen hindrar vattnet från att bli is. Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k4-k8.svg', bredd: 800, hojd: 360, beskrivning: 'Till vänster vattenmolekyler ordnade i ett regelbundet mönster som bildar is. Till höger samma molekyler med glykolmolekyler emellan, så att mönstret bryts.', bildtext: 'Glykolen lägger sig i vägen så att vattnet inte kan bli is.' },
        { typ: 'rubrik', text: 'Glykol är giftig' },
        { typ: 'text', text: 'Glykol är giftigt, och man kan dö av det. Glykol smakar dessutom sött. Därför kan barn och djur lockas att dricka kylarvätska som runnit ut. I många kylarvätskor används i stället *propandiol*, som fungerar på samma sätt men är mycket mindre giftig.' }
      ]
    },
    {
      id: 'glycerol', titel: 'Glycerol har tre hydroxylgrupper',
      block: [
        { typ: 'rubrik', text: 'Namnet berättar här också' },
        { typ: 'text', text: 'En alkohol med tre OH-grupper heter *glycerol*. Den kallas också glycerin. Det systematiska namnet är *propantriol*. Propan- betyder tre kolatomer. -triol betyder tre OH-grupper, eftersom tri betyder tre. Glycerol har en OH-grupp på varje kolatom och kallas *trevärd alkohol|trevärd*.' },
        { typ: 'rubrik', text: 'Parentesen visar en grupp som sitter på sidan' },
        { typ: 'text', text: 'Glykol skrevs \\(\\ce{HO-CH2-CH2-OH}\\). Den formeln kan du läsa rakt igenom. Glycerol går inte att skriva så, eftersom den mittersta kolatomen har en OH-grupp som sitter på sidan. Då används en parentes:' },
        { typ: 'text', text: '\\[\\ce{HO-CH2-CH(OH)-CH2-OH}\\]' },
        { typ: 'text', text: 'Läs formeln så här:' },
        { typ: 'numrerad', punkter: [
          'Först kommer en OH-grupp.',
          'Sedan en kolatom med två väteatomer.',
          'Sedan mittenkolatomen. Parentesen (OH) betyder att en OH-grupp sitter på den.',
          'Sedan en kolatom till med två väteatomer.',
          'Sist en tredje OH-grupp.'
        ] },
        { typ: 'text', text: 'Ett streck går vidare i kedjan. En parentes går ut åt sidan.' },
        { typ: 'rubrik', text: 'Glycerol håller kvar vatten' },
        { typ: 'text', text: 'Glycerol är en trögflytande vätska. Den rinner långsamt, ungefär som sirap. Den är mycket bra på att dra till sig vatten och hålla kvar det, eftersom den har tre OH-grupper. Därför finns glycerol i hudkräm, så att huden inte torkar, och i marsipan, så att den håller sig mjuk. Glycerol är inte giftig, och den smakar sött.' },
        { typ: 'text', text: 'Glycerol finns också i allt fett. Det läser du mer om i delkapitlet om livets molekyler.' },
        { typ: 'rubrik', text: 'Glycerol blir nitroglycerin' },
        { typ: 'text', text: 'Glycerol kan reagera med salpetersyra. Då bildas *nitroglycerin*, ett ämne som kan explodera. Länge var nitroglycerin för farligt att hantera, eftersom det kunde explodera av en stöt. Alfred Nobel lät nitroglycerinet sugas upp av kiselgur, en porös jord. Då gick det att hantera utan att det exploderade. År 1867 tog han patent på *dynamit*. I mycket små mängder används nitroglycerin också som medicin vid *kärlkramp*.' }
      ]
    },
    {
      id: 'fler', titel: 'Fler hydroxylgrupper binder mer vatten',
      block: [
        { typ: 'rubrik', text: 'Tre alkoholer bredvid varandra' },
        { typ: 'text', text: 'Nu har du mött tre alkoholer. Etanol har en OH-grupp, glykol två och glycerol tre. Varje OH-grupp kan dra till sig vatten. Fler OH-grupper betyder alltså att ämnet drar till sig vatten starkare.' },
        { typ: 'rubrik', text: 'Kokpunkten stiger' },
        { typ: 'text', text: 'OH-grupperna drar inte bara till sig vatten. De drar också molekylerna till varandra. Det syns på kokpunkterna. Etanol kokar vid 78 °C, glykol vid 197 °C och glycerol vid 290 °C. Ju fler OH-grupper, desto hårdare håller molekylerna ihop, och desto högre blir kokpunkten.' },
        // [BILD K9: befintlig k4-k9, Etanol, glykol och glycerol. Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k4-k9.svg', bredd: 940, hojd: 400, beskrivning: 'Tre alkoholer i rad — etanol med en OH-grupp, glykol med två och glycerol med tre. Under varje står den skrivna formeln, antalet OH-grupper och kokpunkten.', bildtext: 'Fler OH-grupper, högre kokpunkt. Följ ringarna.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: glykol har två OH-grupper och glycerol tre, och ju fler OH-grupper en alkohol har, desto högre blir kokpunkten och desto bättre binder den vatten.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Glykol har två OH-grupper och är en tvåvärd alkohol. Den finns i kylarvätska, så att vattnet inte fryser. Glykol är giftig.',
          'Glycerol har tre OH-grupper och är en trevärd alkohol. Den håller kvar vatten och finns i hudkräm och marsipan. Glycerol är inte giftig.',
          'Av glycerol görs nitroglycerin, som finns i dynamit.',
          'Fler OH-grupper ger högre kokpunkt.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
