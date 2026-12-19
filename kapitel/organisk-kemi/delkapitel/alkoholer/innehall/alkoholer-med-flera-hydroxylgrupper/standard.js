/* 📘 STANDARD – ur doc/leveranser/alkoholer/Kap2-D4-C-Alkoholer-med-flera-hydroxylgrupper-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En alkohol kan ha flera hydroxylgrupper' },
        { typ: 'text', text: 'En alkohol behöver inte ha bara en hydroxylgrupp. En molekyl kan innehålla två, tre eller fler. När antalet ökar förändras egenskaperna. Molekylerna dras starkare både till vatten och till varandra, och det påverkar löslighet, kokpunkt och användning. Två viktiga exempel är *glykol* med två hydroxylgrupper och *glycerol* med tre.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad en *tvåvärd alkohol|tvåvärd* alkohol är, hur glykol är uppbyggd och varför den finns i kylarvätska',
          'vad en *trevärd alkohol|trevärd* alkohol är, hur glycerol är uppbyggd och vad den används till',
          'hur antalet hydroxylgrupper påverkar kokpunkten och förmågan att binda vatten'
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
        { typ: 'rubrik', text: 'Etandiol kallas glykol' },
        { typ: 'text', text: 'Det ämne som i vardagen kallas glykol heter egentligen *etandiol*. Namnet visar hur molekylen är uppbyggd. Etan- betyder två kolatomer, och ändelsen -diol betyder att det finns två hydroxylgrupper. Di betyder två.' },
        { typ: 'text', text: 'Molekylen har två kolatomer med en hydroxylgrupp på vardera. Den kondenserade formeln kan skrivas med streck mellan grupperna:' },
        { typ: 'text', text: '\\[\\ce{HO-CH2-CH2-OH}\\]' },
        { typ: 'text', text: 'En alkohol med två hydroxylgrupper, på var sin kolatom, kallas *tvåvärd alkohol|tvåvärd*. Jämför med etanol. Den har lika många kolatomer, men bara en OH-grupp. Den skillnaden räcker för att ämnena ska få helt olika användning.' },
        { typ: 'rubrik', text: 'Glykol sänker fryspunkten' },
        { typ: 'text', text: 'Glykolens viktigaste användning är i *kylarvätska*. Vatten transporterar värme bra och passar därför i bilmotorns kylsystem. Problemet är att vatten fryser vid 0 °C.' },
        { typ: 'text', text: 'När glykol blandas i ändras det. Glykolmolekylerna hamnar mellan vattenmolekylerna och stör dem när de ska ordna sig i det regelbundna mönster som is kräver. Blandningen måste därför kylas betydligt mer innan den fryser. Det kallas *fryspunktsnedsättning*. En blandning av hälften glykol och hälften vatten fryser först vid omkring −35 °C. Glykolen höjer dessutom kokpunkten, och det är lika viktigt i en varm motor. Av samma skäl används glykol för att få bort is från flygplan.' },
        // [BILD K8: befintlig k4-k8, Glykolen hindrar vattnet från att bli is. Alt och bildtexter oförändrade]
        { typ: 'figur', namn: 'bild', bild: 'img/k4-k8.svg', bredd: 800, hojd: 360, beskrivning: 'Till vänster vattenmolekyler ordnade i ett regelbundet mönster som bildar is. Till höger samma molekyler med glykolmolekyler emellan, så att mönstret bryts.', bildtext: 'Iskristallen kräver ett regelbundet mönster. Glykolmolekylerna stör det, och därför sjunker fryspunkten.' },
        { typ: 'rubrik', text: 'Glykol är giftig' },
        { typ: 'text', text: 'Etandiol är giftigt, och en förgiftning kan bli livshotande. Ämnet smakar dessutom sött. Det gör det särskilt farligt för barn och djur, som kan lockas att dricka utspilld kylarvätska. I många kylarvätskor används därför i stället *propandiol*. Den har tre kolatomer och två hydroxylgrupper och fungerar på samma sätt, men är mycket mindre giftig.' }
      ]
    },
    {
      id: 'glycerol', titel: 'Glycerol har tre hydroxylgrupper',
      block: [
        { typ: 'rubrik', text: 'Propantriol kallas glycerol' },
        { typ: 'text', text: 'En alkohol med tre hydroxylgrupper är *glycerol*, som också kallas glycerin. Det systematiska namnet är *propantriol*, och namnet visar uppbyggnaden. Propan- betyder tre kolatomer, och ändelsen -triol betyder tre hydroxylgrupper. Glycerol har en hydroxylgrupp på var och en av sina tre kolatomer och kallas därför *trevärd alkohol|trevärd*.' },
        { typ: 'rubrik', text: 'Parentesen visar en grupp som sitter på sidan' },
        { typ: 'text', text: 'Glykol skrevs \\(\\ce{HO-CH2-CH2-OH}\\). Den formeln går att läsa rakt igenom, från ena änden till den andra. Glycerol går inte att skriva så, eftersom den mellersta kolatomen bär en OH-grupp som inte sitter i kedjan utan på sidan av den. Då används en parentes:' },
        { typ: 'text', text: '\\[\\ce{HO-CH2-CH(OH)-CH2-OH}\\]' },
        { typ: 'text', text: 'Läs formeln långsamt. Först kommer en hydroxylgrupp. Sedan en kolatom med två väteatomer. Sedan mittenkolatomen, och parentesen (OH) betyder att en hydroxylgrupp sitter på just den. Sedan ytterligare en kolatom med två väteatomer, och sist en tredje hydroxylgrupp. Ett streck går vidare i kedjan. En parentes går ut åt sidan.' },
        { typ: 'rubrik', text: 'Glycerol binder vatten' },
        { typ: 'text', text: 'Glycerol är en färglös, trögflytande vätska som är mycket bra på att dra till sig och hålla kvar vatten. Det beror på de tre OH-grupperna. Varje grupp kan dra till sig vattenmolekyler, och med tre grupper får molekylen många sådana möjligheter.' },
        { typ: 'text', text: 'Därför används glycerol som fuktbevarande ämne. I hudkrämer och salvor håller den kvar vatten i huden. I livsmedel som marsipan håller den produkten mjuk. Till skillnad från glykol är glycerol inte giftig, och den smakar sött.' },
        { typ: 'text', text: 'Glycerol finns också i alla fetter. En fettmolekyl är byggd av glycerol och tre fettsyror. Det läser du mer om i delkapitlet om livets molekyler.' },
        { typ: 'rubrik', text: 'Glycerol är råvara till nitroglycerin' },
        { typ: 'text', text: 'Glycerol kan reagera med salpetersyra. Då bildas *nitroglycerin*, ett mycket energirikt ämne som kan sönderfalla explosionsartat. Nitroglycerin är en sorts ester, och vad det betyder läser du om i nästa delkapitel.' },
        { typ: 'text', text: 'Nitroglycerin var länge nästan omöjligt att hantera, eftersom det kunde explodera av en stöt. Alfred Nobel löste problemet genom att låta nitroglycerinet sugas upp av kiselgur, en porös jordart. Massan gick att forma, transportera och tappa utan att den exploderade. År 1867 tog han patent på blandningen, som han kallade *dynamit*. Nobel ändrade alltså inte molekylen. Det han ändrade var omgivningen.' },
        { typ: 'text', text: 'Samma ämne har en helt annan användning inom medicinen. I mycket små doser används nitroglycerin vid *kärlkramp*. Ett ämne är alltså varken bra eller dåligt i sig. Dosen och sammanhanget avgör.' }
      ]
    },
    {
      id: 'fler', titel: 'Fler hydroxylgrupper binder mer vatten',
      block: [
        { typ: 'rubrik', text: 'Antalet OH-grupper påverkar egenskaperna' },
        { typ: 'text', text: 'Ställ de tre alkoholerna bredvid varandra. Etanol har en hydroxylgrupp, glykol två och glycerol tre. Ju fler grupper en molekyl har, desto fler platser finns som kan dra till sig vattenmolekyler, och desto starkare samverkar ämnet med vatten.' },
        { typ: 'text', text: 'Men antalet är inte allt. Kolkedjans längd spelar också roll. I en stor molekyl kan en lång kolvätedel motverka effekten av några få OH-grupper. Hos etanol, glykol och glycerol är molekylerna små, och därför syns sambandet tydligt.' },
        { typ: 'rubrik', text: 'Därför fungerar kylarvätska och hudkräm' },
        { typ: 'text', text: 'En bilmotor och en hudkräm har inte mycket gemensamt, men kemiskt bygger de på samma egenskap. Glykolen stör vattnet när det ska bilda iskristaller, och därför sjunker fryspunkten. Glycerolen håller kvar vattenmolekyler omkring sig, och därför torkar inte huden. I båda fallen är det hydroxylgruppernas samverkan med vatten som avgör.' },
        { typ: 'rubrik', text: 'Kokpunkten stiger också' },
        { typ: 'text', text: 'Hydroxylgrupperna får inte bara molekylerna att dras till vatten. De får dem också att dras till varandra. Det syns på kokpunkterna. Etanol kokar vid 78 °C, glykol vid 197 °C och glycerol vid 290 °C. Fler hydroxylgrupper ger starkare attraktion mellan molekylerna, och då krävs mer energi för att skilja dem åt.' },
        // [BILD K9: befintlig k4-k9, Etanol, glykol och glycerol. Alt och bildtexter oförändrade]
        { typ: 'figur', namn: 'bild', bild: 'img/k4-k9.svg', bredd: 940, hojd: 400, beskrivning: 'Tre alkoholer i rad — etanol med en OH-grupp, glykol med två och glycerol med tre. Under varje står den skrivna formeln, antalet OH-grupper och kokpunkten.', bildtext: 'Antalet hydroxylgrupper avgör både kokpunkten och hur starkt ämnet samverkar med vatten.' },
        { typ: 'text', text: 'Här hänger flera delar av kemin ihop. Molekylens struktur bestämmer krafterna mellan molekylerna, och krafterna bestämmer ämnets egenskaper. Det är därför funktionella grupper är så viktiga. Vet man vilka grupper en molekyl har kan man börja förutsäga hur ämnet beter sig.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Glykol, etandiol, har två hydroxylgrupper och är en tvåvärd alkohol. Den används i kylarvätska, eftersom den sänker fryspunkten. Glykol är giftig.',
          'Glycerol, propantriol, har tre hydroxylgrupper och är en trevärd alkohol. Den binder vatten och används i hudkräm och livsmedel. Glycerol är inte giftig.',
          'Glycerol är råvara till nitroglycerin, som används i dynamit och som medicin vid kärlkramp.',
          'Fler hydroxylgrupper ger starkare samverkan med vatten och högre kokpunkt.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
