/* 📘 STANDARD – ur doc/leveranser/separationsmetoder/Kap1-D8-B-Indunstning-och-destillation-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Saltet går inte att filtrera bort' },
        { typ: 'text', text: 'När saltvatten filtreras följer saltet med vattnet genom filtret. För att skilja saltet från vattnet kan man i stället utnyttja att vattnet förångas medan saltet blir kvar. Vilken separationsmetod man väljer beror på om man vill ta tillvara saltet eller vattnet.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur *indunstning* tar fram ett löst ämne ur en lösning',
          'hur *destillation* tar tillvara vätskan, och vad *destillat* och *destillerat vatten* är',
          'hur destillation kan skilja vätskor med olika kokpunkt'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'indunstning', titel: 'Indunstning tar fram det som är löst i vätskan',
      block: [
        { typ: 'rubrik', text: 'Vätskan försvinner och det lösta ämnet blir kvar' },
        { typ: 'text', text: 'Vid *indunstning* får vätskan i en lösning förångas så att det lösta ämnet blir kvar. Vätskan kan avdunsta långsamt från ytan eller kokas bort snabbare genom uppvärmning.' },
        { typ: 'text', text: 'Indunstning används bland annat för att framställa salt ur havsvatten. Havsvatten innehåller i genomsnitt ungefär 3,5 % salt. Det motsvarar ungefär 35 g salt per liter havsvatten.' },
        { typ: 'text', text: 'I varma länder leds havsvatten in i stora, grunda bassänger. Solen värmer vattnet och får det att avdunsta. Ju mer vatten som avdunstar, desto högre blir salthalten i det vatten som finns kvar.' },
        { typ: 'text', text: 'Till slut blir lösningen mättad. När ännu mer vatten avdunstar börjar saltet bilda kristaller. När vattnet har avdunstat kan havssaltet samlas in.' },
        { typ: 'text', text: 'I skolans laborationssal kan man indunsta en saltlösning genom att värma den i en skål över en låga. När vattnet har förångats återstår vita saltkristaller i skålen.' },
        // [BILD B1: indunstning av en saltlösning, förlopp: 1. en skål med klar saltlösning över en låga, 2. vattnet förångas och lösningen blir mindre, 3. vita saltkristaller ligger kvar i den torra skålen]
        { typ: 'figur', namn: 'bild', bild: 'img/m8-b1.svg', bredd: 440, hojd: 214, beskrivning: 'Tre steg: en skål med saltlösning över en låga, vattnet förångas, och vita saltkristaller ligger kvar i den torra skålen.', bildtext: 'Vattnet förångas och försvinner. Saltet blir kvar i skålen.' },
        { typ: 'rubrik', text: 'Vid indunstning går vätskan förlorad' },
        { typ: 'text', text: 'Indunstning används när det är det lösta ämnet som man vill ta tillvara. Vätskan övergår till gasform och sprids i luften. Om man även vill ta tillvara vätskan behövs en annan separationsmetod.' },
        { typ: 'text', text: 'Ibland behöver flera separationsmetoder kombineras. En blandning av sand, salt och vatten kan först filtreras. Sandkornen stannar då kvar i filtret, medan saltet följer med vattnet genom filtret.' },
        { typ: 'text', text: 'Genom att sedan indunsta filtratet kan man få fram saltet. På så sätt har sanden och saltet skilts åt.' }
      ]
    },
    {
      id: 'destillation', titel: 'Destillation tar tillvara vätskan',
      block: [
        { typ: 'rubrik', text: 'Ångan kyls och blir vätska igen' },
        { typ: 'text', text: 'Vid *destillation* värms en lösning tills vätskan kokar. Ångan samlas upp och kyls så att den kondenserar och blir vätska igen.' },
        { typ: 'text', text: 'På ett laboratorium används en särskild utrustning för destillation. Lösningen finns i en glaskolv som värms upp. En termometer visar temperaturen på ångan som lämnar kolven.' },
        { typ: 'text', text: 'Ångan leds genom ett rör till en *kylare*. Där strömmar kallt vatten runt röret utan att blandas med ångan. Ångan kyls ner och kondenserar till små vätskedroppar.' },
        { typ: 'text', text: 'Dropparna rinner vidare genom röret och samlas upp i en bägare. Den vätska som samlas upp kallas *destillat*.' },
        // [BILD B2: destillation av saltvatten, förlopp: 1. saltvattnet värms i kolven, 2. vattenångan stiger förbi termometern, 3. i kylaren strömmar kallt vatten runt röret (in nedtill, ut upptill) och ångan kondenserar, 4. destillatet droppar ner i bägaren, 5. saltet blir kvar i kolven]
        { typ: 'figur', namn: 'bild', bild: 'img/m8-b2.svg', bredd: 440, hojd: 250, beskrivning: 'En destillationsuppställning i fem steg: saltvatten värms i en kolv, ångan stiger förbi en termometer, kondenserar i en kylare med kallt vatten runt, droppar ner i en bägare, och saltet blir kvar i kolven.', bildtext: 'Ångan kondenserar i kylaren och samlas upp som destillat. Saltet blir kvar i kolven.' },
        { typ: 'text', text: 'När saltvatten destilleras blir saltet kvar i kolven. Vattenmolekylerna har däremot först övergått från flytande form till gasform och sedan tillbaka till flytande form.' },
        { typ: 'rubrik', text: 'Destillerat vatten är kemiskt rent' },
        { typ: 'text', text: 'Kranvatten innehåller små mängder lösta salter. När kranvattnet destilleras blir salterna kvar i kolven. Destillatet kallas *destillerat vatten* och är i det närmaste kemiskt rent.' },
        { typ: 'text', text: 'Destillerat vatten används på laboratorier där lösta salter annars kan påverka resultatet av en undersökning. Det används också i vissa ångstrykjärn för att undvika att salter bildar beläggningar när vattnet förångas.' },
        { typ: 'text', text: 'På samma sätt kan man framställa dricksvatten ur havsvatten. En nackdel med metoden är att det krävs mycket energi för att värma upp och förånga stora mängder vatten.' }
      ]
    },
    {
      id: 'kokpunkt', titel: 'Vätskor med olika kokpunkt kan skiljas åt genom destillation',
      block: [
        { typ: 'rubrik', text: 'Ämnet med lägst kokpunkt förångas först' },
        { typ: 'text', text: 'Destillation kan också användas för att skilja vätskor som är blandade med varandra. Metoden bygger då på att vätskorna har olika kokpunkter.' },
        { typ: 'text', text: 'Ren alkohol (etanol) kokar vid 78 °C och rent vatten vid 100 °C vid normalt lufttryck.' },
        { typ: 'text', text: 'Vin innehåller ungefär 12 % alkohol. När vin värms upp förångas alkoholen lättare än vattnet. Ångan innehåller därför en större andel alkohol än vinet.' },
        { typ: 'text', text: 'När ångan kondenserar får även destillatet en högre alkoholhalt än vinet. En del vatten följer dock med ångan. Destillatet är därför fortfarande en blandning av alkohol och vatten.' },
        { typ: 'text', text: 'Genom upprepad destillation kan alkoholhalten höjas ytterligare. I Sverige är det förbjudet för privatpersoner att tillverka sprit på det här sättet.' },
        { typ: 'rubrik', text: 'Destillation används i stor skala' },
        { typ: 'text', text: 'Inom industrin används destillation för att skilja ämnen med olika kokpunkter åt.' },
        { typ: 'text', text: 'Luft kan kylas ner tills den blir flytande. Eftersom luftens olika gaser har olika kokpunkter kan man sedan skilja ut bland annat kväve, argon och syre genom destillation.' },
        { typ: 'text', text: 'Även råolja är en blandning av ämnen med olika kokpunkter. På ett oljeraffinaderi används destillation för att dela upp råoljan i bland annat bensin, diesel och andra produkter. Det får du läsa mer om i kapitlet om organisk kemi.' },
        { typ: 'text', text: 'Både indunstning och destillation bygger på att en vätska förångas. Skillnaden är vad man tar tillvara. Vid indunstning tar man tillvara det lösta ämnet. Vid destillation tar man tillvara vätskan.' },
        // [BILD B3: indunstning och destillation jämförda, struktur: två kolumner med punkter under varandra. Indunstning: vätskan förångas och försvinner, det lösta ämnet tas tillvara, exempel havssalt. Destillation: vätskan förångas och kondenseras igen, vätskan tas tillvara, exempel destillerat vatten]
        { typ: 'figur', namn: 'bild', bild: 'img/m8-b3.svg', bredd: 440, hojd: 186, beskrivning: 'Jämförelse av indunstning, där det lösta ämnet tas tillvara, och destillation, där vätskan tas tillvara.', bildtext: 'Båda metoderna förångar vätskan. Skillnaden är vad som tas tillvara.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Vid indunstning förångas vätskan och det lösta ämnet blir kvar. Havssalt framställs så. Vätskan går förlorad.',
          'Flera metoder kan kombineras: sand och salt i vatten kan först filtreras och sedan indunstas.',
          'Vid destillation kokas vätskan, ångan kondenserar i en kylare och samlas upp som destillat. Destillerat vatten är i det närmaste kemiskt rent.',
          'Vätskor med olika kokpunkt kan skiljas åt genom destillation, men destillatet blir en blandning med mer av ämnet med lägst kokpunkt.',
          'Vid indunstning tas det lösta ämnet tillvara, vid destillation vätskan.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
