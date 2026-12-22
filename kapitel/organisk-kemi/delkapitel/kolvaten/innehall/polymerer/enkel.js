/* 📗 ENKEL – ur doc/leveranser/kolvaten/Kap2-D2-D-Polymerer-alla-nivaer-v3.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Små molekyler kan bli mycket stora' },
        { typ: 'text', text: 'Plastpåsen, plastdunken och plastskålen är gjorda av jättestora molekyler. Varje sådan molekyl består av tusentals små molekyler som har kopplats ihop.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad en *monomer* och en *polymer* är',
          'hur eten blir polyeten genom *polymerisation*',
          'vilka plaster vi använder i vardagen'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'polymer', titel: 'Många små molekyler kan kopplas ihop till en lång kedja',
      block: [
        { typ: 'rubrik', text: 'En liten molekyl och en väldigt stor' },
        { typ: 'text', text: 'En *monomer* är en liten molekyl som går att bygga ihop med andra likadana. Mono betyder en.' },
        { typ: 'text', text: 'När många monomerer kopplas samman bildas en *polymer*. Poly betyder många.' },
        { typ: 'text', text: 'En polymer är alltså en enda molekyl, men en mycket stor sådan. Den består av samma lilla enhet om och om igen, ibland tusentals gånger.' },
        { typ: 'rubrik', text: 'Tänk på en kedja' },
        { typ: 'text', text: 'En ensam länk är liten. Men tusentals likadana länkar kopplade efter varandra blir något långt, böjligt och starkt.' },
        { typ: 'text', text: 'Länkarna är monomererna. Kedjan är polymermolekylen. Varje länk är likadan som alla andra. Det är just upprepningen som gör det till en polymer.' },
        // [BILD D1: befintlig k2-d1, Monomer och polymer. Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k2-d1.svg', bredd: 760, hojd: 224, beskrivning: 'Överst fem likadana fristående enheter med lediga bindningar åt sidorna, märkta monomerer. Under dem samma fem enheter sammankopplade till en kedja som fortsätter åt höger, märkt polymer.', bildtext: 'Många likadana små delar kopplas samman till en enda lång molekyl.' },
        { typ: 'rubrik', text: 'Naturen kom först' },
        { typ: 'text', text: 'Polymerer är ingen mänsklig uppfinning. Cellulosa i växternas cellväggar och stärkelse i potatis är polymerer av glukos, samma druvsocker som bildas vid fotosyntesen. Proteiner är polymerer av aminosyror. Mer om dem läser du i delkapitlet om livets molekyler.' },
        { typ: 'rubrik', text: 'Långa molekyler ger sega material' },
        { typ: 'text', text: 'En liten molekyl kan lätt glida förbi sina grannar. En lång polymermolekyl kan inte det. Den har kontakt med många andra molekyler längs hela sin längd, och kedjorna trasslar in sig i varandra som spagetti på en tallrik.' },
        { typ: 'text', text: 'Därför blir polymerer sega, böjliga och tåliga.' }
      ]
    },
    {
      id: 'polymerisation', titel: 'Eten polymeriserar när dubbelbindningen öppnas',
      block: [
        { typ: 'rubrik', text: 'Eten är monomeren' },
        { typ: 'text', text: 'Ett vanligt sätt att göra polymerer är att börja med en molekyl som har en dubbelbindning. Eten, \\(\\ce{C2H4}\\)⁠, är det enklaste exemplet. Två kolatomer sitter ihop med en dubbelbindning, och det sitter två väteatomer på varje kolatom.' },
        { typ: 'rubrik', text: 'Dubbelbindningen öppnas' },
        { typ: 'text', text: 'Så här går det till:' },
        { typ: 'numrerad', punkter: [
          'Den ena halvan av dubbelbindningen i en etenmolekyl öppnas. Kvar mellan kolatomerna blir ett enkelt streck, och varje kolatom har en bindning över.',
          'Den lediga bindningen binder till en kolatom i nästa etenmolekyl.',
          'Den molekylen öppnar också sin dubbelbindning och binder till nästa.',
          'Så fortsätter det tills tusentals etenmolekyler sitter ihop i en enda lång kedja.'
        ] },
        { typ: 'text', text: 'Ingen kolatom får fler än fyra bindningar. Varje kolatom har fortfarande exakt fyra. Det enda som ändras är vart de pekar.' },
        { typ: 'text', text: 'Processen kallas *polymerisation*.' },
        // [BILD D2: befintlig k2-d2, Eten polymeriserar. Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k2-d2.svg', bredd: 760, hojd: 380, beskrivning: 'Överst tre etenmolekyler, var och en med en dubbelbindning där det ena strecket är grönt. Under dem samma tre molekyler sammankopplade till en kedja, där de gröna strecken nu sitter mellan molekylerna i stället för inom dem.', bildtext: 'Följ de gröna strecken. De försvinner inte — de flyttar och binder ihop molekylerna.' },
        { typ: 'rubrik', text: 'Dubbelbindningen behövs' },
        { typ: 'text', text: 'Alkanerna är mättade. Alla bindningar är enkla, och alla platser är upptagna av väte. En alkan har ingenting över, och kan därför inte kopplas ihop på det här sättet.' },
        { typ: 'text', text: 'Alkenerna är omättade. Dubbelbindningen kan öppnas, och det är den som gör polymerisationen möjlig. Det är samma sak som händer när eten och vätgas blir etan, som du läste om i förra texten.' },
        { typ: 'text', text: 'Det finns också andra sätt att göra polymerer, där ingen dubbelbindning öppnas. Så bildas till exempel cellulosa.' },
        { typ: 'rubrik', text: 'Eten blir polyeten' },
        { typ: 'text', text: 'När många etenmolekyler kopplas samman får man *polyeten*. Eten är monomeren. Polyeten är polymeren.' },
        { typ: 'text', text: 'Polyeten är en av världens mest använda plaster. Den finns i plastpåsar, flaskor, dunkar och plastfilm.' },
        { typ: 'text', text: 'Eten är en gas. Polyeten är ett fast material du kan hålla i handen. Atomerna är desamma. Det enda som ändrats är hur stora molekylerna är.' }
      ]
    },
    {
      id: 'plaster', titel: 'Polyeten och andra vanliga polymerer',
      block: [
        { typ: 'rubrik', text: 'Byt monomer, få en annan plast' },
        { typ: 'text', text: 'Polyeten är bara en av många plaster. Byter man monomer får man en polymer med andra egenskaper.' },
        { typ: 'text', text: 'Polyeten görs av eten. Polypropen görs av propen. Polystyren görs av styren. PVC görs av vinylklorid och skiljer sig från de andra tre, eftersom den också innehåller kloratomer.' },
        { typ: 'text', text: 'Resultatet blir plaster som är helt olika. En är mjuk och böjlig. En annan är styv och hård. En tredje går att dra ut till trådar som kan vävas till tyg.' },
        // [BILD D3: befintlig k2-d3, Fyra vanliga plaster. Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k2-d3.svg', bredd: 760, hojd: 328, beskrivning: 'En tabell med fyra plaster. För varje plast står förkortningen, vilken monomer den tillverkas av, och vad den används till. PVC-raden är markerad och innehåller även klor.', bildtext: 'Fyra vanliga plaster. Det är monomeren som avgör vad plasten blir.' },
        { typ: 'rubrik', text: 'Plasten går att smälta om' },
        { typ: 'text', text: 'Polyeten, polypropen och polystyren mjuknar när de värms upp. Då går plasten att forma om. När den kyls blir den fast igen. Därför går de här plasterna att smälta ner och göra om till något nytt.' },
        { typ: 'rubrik', text: 'Plast bryts ner långsamt' },
        { typ: 'text', text: 'I naturen finns nedbrytare, alltså bakterier och svampar. De kan bryta ner cellulosa, stärkelse och proteiner, som har funnits i naturen i miljontals år. Men plast har bara funnits i ungefär hundra år, och nästan inga nedbrytare kan bryta ner den.' },
        { typ: 'text', text: 'Därför blir plast kvar i naturen mycket länge. Den kan brytas sönder i allt mindre bitar av solljus, värme och slitage. Mer om det läser du i kapitlet om hållbar utveckling.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: när dubbelbindningen i eten öppnas kan tusentals etenmolekyler kopplas ihop till en enda lång molekyl, polyeten.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En polymer är en jättestor molekyl av många likadana monomerer.',
          'Cellulosa, stärkelse och proteiner är polymerer i naturen.',
          'När eten polymeriserar öppnas dubbelbindningen, och polyeten bildas.',
          'Polyeten, polypropen, polystyren och PVC är vanliga plaster.',
          'Plast går ofta att smälta om, men den bryts ner mycket långsamt i naturen.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
