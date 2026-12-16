/* 📗 ENKEL – ur doc/leveranser/separationsmetoder/Kap1-D8-B-Indunstning-och-destillation-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Saltet går inte att filtrera bort' },
        { typ: 'text', text: 'Saltvatten går rakt igenom ett filter. Saltet följer med, eftersom det är löst. Men vatten förångas när det värms, och salt gör det inte. Det kan man använda för att skilja dem åt.' },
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
        { typ: 'rubrik', text: 'Vattnet försvinner, saltet blir kvar' },
        { typ: 'text', text: 'Vid *indunstning* får vätskan i en lösning försvinna. Då blir det lösta ämnet kvar. Vätskan kan avdunsta långsamt, eller så kokar man bort den snabbare.' },
        { typ: 'text', text: 'Så här indunstar du en saltlösning i skolan:' },
        { typ: 'numrerad', punkter: [
          'Häll saltlösningen i en skål.',
          'Värm skålen försiktigt över en låga.',
          'Vattnet förångas och försvinner ut i luften.',
          'Kvar i skålen blir vita saltkristaller.'
        ] },
        // [BILD B1: indunstning av en saltlösning, förlopp: 1. en skål med klar saltlösning över en låga, 2. vattnet förångas och lösningen blir mindre, 3. vita saltkristaller ligger kvar i den torra skålen]
        { typ: 'figur', namn: 'bild', bild: 'img/m8-b1.svg', bredd: 440, hojd: 214, beskrivning: 'Tre steg: en skål med saltlösning över en låga, vattnet förångas, och vita saltkristaller ligger kvar i den torra skålen.', bildtext: 'Följ siffrorna. Vattnet går upp i luften, saltet stannar.' },
        { typ: 'rubrik', text: 'Havssalt' },
        { typ: 'text', text: 'Havsvatten är ungefär 3,5 % salt. I en liter finns ungefär 35 g salt. I varma länder leder man in havsvatten i grunda bassänger. Solen får vattnet att avdunsta. Till slut blir saltet kvar, och man kan samla in det.' },
        { typ: 'rubrik', text: 'Vattnet går förlorat' },
        { typ: 'text', text: 'Vid indunstning får du saltet, men vattnet försvinner. Om du vill ha kvar vattnet behövs en annan metod.' },
        { typ: 'rubrik', text: 'Två metoder efter varandra' },
        { typ: 'text', text: 'Ibland behövs två metoder. Om du har sand och salt i vatten gör du så här:' },
        { typ: 'numrerad', punkter: [
          'Filtrera blandningen. Sanden stannar i filtret.',
          'Saltet är löst och följer med vattnet genom filtret.',
          'Indunsta filtratet. Då blir saltet kvar.'
        ] }
      ]
    },
    {
      id: 'destillation', titel: 'Destillation tar tillvara vätskan',
      block: [
        { typ: 'rubrik', text: 'Ångan blir vatten igen' },
        { typ: 'text', text: 'Vid *destillation* tar man tillvara vätskan. Så här går det till med saltvatten:' },
        { typ: 'numrerad', punkter: [
          'Saltvattnet värms i en glaskolv tills det kokar.',
          'Vattenångan stiger. En termometer visar hur varm ångan är.',
          'Ångan leds in i en *kylare*. Runt röret rinner kallt vatten.',
          'Ångan kyls och kondenserar. Den blir vatten igen.',
          'Vattnet droppar ner i en bägare. Det kallas *destillat*.',
          'Saltet blir kvar i kolven.'
        ] },
        // [BILD B2: destillation av saltvatten, förlopp: 1. saltvattnet värms i kolven, 2. vattenångan stiger förbi termometern, 3. i kylaren strömmar kallt vatten runt röret (in nedtill, ut upptill) och ångan kondenserar, 4. destillatet droppar ner i bägaren, 5. saltet blir kvar i kolven]
        { typ: 'figur', namn: 'bild', bild: 'img/m8-b2.svg', bredd: 440, hojd: 250, beskrivning: 'En destillationsuppställning i fem steg: saltvatten värms i en kolv, ångan stiger förbi en termometer, kondenserar i en kylare med kallt vatten runt, droppar ner i en bägare, och saltet blir kvar i kolven.', bildtext: 'Följ siffrorna. Vattnet kokar, kyls och blir vatten igen.' },
        { typ: 'rubrik', text: 'Destillerat vatten' },
        { typ: 'text', text: 'Om du destillerar kranvatten blir salterna kvar i kolven. Vattnet som du samlar upp kallas *destillerat vatten*. Det är nästan helt rent. Man använder det på laboratorier och i vissa ångstrykjärn, så att det inte blir beläggningar av salt.' },
        { typ: 'text', text: 'Man kan göra dricksvatten av havsvatten på samma sätt. Men det kräver mycket energi.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: vid indunstning tar man vara på det lösta ämnet, och vid destillation tar man vara på vätskan.' }
      ]
    },
    {
      id: 'kokpunkt', titel: 'Vätskor med olika kokpunkt kan skiljas åt genom destillation',
      block: [
        { typ: 'rubrik', text: 'Olika kokpunkt' },
        { typ: 'text', text: 'Destillation kan också skilja två vätskor som är blandade. Det går om de har olika kokpunkt. Alkohol (etanol) kokar vid 78 °C. Vatten kokar vid 100 °C.' },
        { typ: 'rubrik', text: 'Vin' },
        { typ: 'text', text: 'Vin är ungefär 12 % alkohol. När vin värms förångas alkoholen lättare än vattnet. Ångan får därför mer alkohol än vinet. Men lite vatten följer alltid med. Destillatet är därför fortfarande en blandning av alkohol och vatten. Det är förbjudet att tillverka sprit hemma i Sverige.' },
        { typ: 'rubrik', text: 'I fabriker' },
        { typ: 'text', text: 'Destillation används i stor skala. Flytande luft delas upp i kväve, argon och syre. Råolja delas upp i bensin, diesel och annat. Om råolja läser du mer i kapitlet om organisk kemi.' },
        // [BILD B3: indunstning och destillation jämförda, struktur: två kolumner med punkter under varandra. Indunstning: vätskan förångas och försvinner, det lösta ämnet tas tillvara, exempel havssalt. Destillation: vätskan förångas och kondenseras igen, vätskan tas tillvara, exempel destillerat vatten]
        { typ: 'figur', namn: 'bild', bild: 'img/m8-b3.svg', bredd: 440, hojd: 186, beskrivning: 'Jämförelse av indunstning, där det lösta ämnet tas tillvara, och destillation, där vätskan tas tillvara.', bildtext: 'Indunstning: ämnet. Destillation: vätskan.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Vid indunstning förångas vätskan, och det lösta ämnet blir kvar.',
          'Filtrering och indunstning kan skilja sand och salt i vatten.',
          'Vid destillation kondenseras ångan i en kylare och samlas upp som destillat.',
          'Destillation kan skilja vätskor med olika kokpunkt, som alkohol och vatten.',
          'Indunstning tar vara på det lösta ämnet. Destillation tar vara på vätskan.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
