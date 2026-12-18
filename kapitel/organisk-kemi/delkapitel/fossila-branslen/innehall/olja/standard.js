/* 📘 STANDARD – ur doc/leveranser/fossila-branslen/Kap2-D3-B-Olja-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Råoljan blir bensin, diesel, asfalt och plast' },
        { typ: 'text', text: 'Olja är det fossila bränsle vi använder mest. Omkring en tredjedel av världens energi kommer från förbränning av olja.' },
        { typ: 'text', text: 'Men råoljan som pumpas upp går inte att använda som den är. Den är en blandning av hundratals olika kolväten, och först när blandningen delas upp blir den användbar, som bensin, diesel, fotogen, asfalt och mycket annat.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'varför *råolja* måste raffineras innan den kan användas',
          'hur *fraktionerad destillation* delar upp råoljan i fraktioner, och vad de används till',
          'hur *krackning* gör korta kolväten av långa, och varför olja också är en råvara'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'raoljan', titel: 'Råolja är en blandning av kolväten',
      block: [
        { typ: 'rubrik', text: 'Råolja går inte att använda som den är' },
        { typ: 'text', text: 'Den olja som pumpas upp kallas *råolja*, eller petroleum. Omkring 85 procent av dess massa är kol, och det mesta av resten är väte.' },
        { typ: 'text', text: 'Råolja är ingen enhetlig vätska utan en blandning av mycket olika kolväten, från de allra kortaste, som är gaser, till mycket långa kedjor som är nästan fasta. För att blandningen ska bli användbar måste den delas upp. Det kallas att oljan *raffineras|raffinering*, och det sker på ett raffinaderi.' },
        { typ: 'rubrik', text: 'Olja är ett bra bränsle' },
        { typ: 'text', text: 'Olja har egenskaper som gör den svår att ersätta. Den innehåller mycket energi per kilo. Den är en vätska, vilket gör den lätt att pumpa, lagra och transportera med tankbil, tåg eller fartyg. Och den går att dela upp i delar som passar olika ändamål. Olja används därför till uppvärmning, i industrin och framför allt som bränsle i bilar, lastbilar, fartyg och flygplan.' }
      ]
    },
    {
      id: 'destillation', titel: 'Fraktionerad destillation delar upp råoljan',
      block: [
        { typ: 'rubrik', text: 'Kolvätenas olika kokpunkter gör uppdelningen möjlig' },
        { typ: 'text', text: 'Uppdelningen bygger på två saker du redan känner till. Destillation skiljer vätskor med olika kokpunkt åt, som du såg i delkapitlet om separationsmetoder. Och kolväten med olika långa kedjor har olika kokpunkt, som du såg i delkapitlet om kolväten.' },
        { typ: 'text', text: 'Metoden kallas *fraktionerad destillation* och sker i ett fraktioneringstorn. Råoljan hettas upp till omkring 400 °C och leds in nedtill i tornet. De flesta kolvätena förångas. Gasen stiger uppåt, och tornet blir svalare ju högre upp man kommer.' },
        { typ: 'text', text: 'När ett kolväte når en nivå där temperaturen är lägre än dess kokpunkt kondenserar det och samlas upp. De kortaste kolvätena har lägst kokpunkt och stiger därför högst innan de blir vätska. De längsta kondenserar nästan direkt. Varje sådan uppsamlad del kallas en *fraktion*.' },
        // [BILD F2: befintlig k3-f2, Fraktioneringstornet. Kontrollera att kolatomerna för diesel och fotogen stämmer med texten: fotogen ungefär 9–16, diesel ungefär 10–20. Alt och bildtexter oförändrade]
        { typ: 'figur', namn: 'bild', bild: 'img/k3-f2.svg', bredd: 720, hojd: 620, beskrivning: 'Ett fraktioneringstorn i genomskärning. Råolja värms till 400 grader och leds in nedtill. Uppåt i tornet blir det kallare, och olika fraktioner tas ut på olika nivåer — gaser högst upp, sedan bensin, fotogen, diesel, smörjoljor, och asfalt i botten.', bildtext: 'Fraktioneringen sorterar kolvätena efter kokpunkt, och kokpunkten följer kedjelängden.' },
        { typ: 'rubrik', text: 'Varje fraktion har sin användning' },
        { typ: 'text', text: 'Högst upp samlas gaserna. En del används som bränsle på själva raffinaderiet, och propan och butan blir gasol. Därunder kommer bensin, med ungefär fem till tio kolatomer, och sedan fotogen, som bland annat används som flygbränsle. Längre ner samlas dieselolja med ungefär tio till tjugo kolatomer, och därefter tjockolja och smörjolja. Det som inte förångas alls blir kvar i botten. Det används till asfalt på vägar och till takpapp.' },
        { typ: 'text', text: 'Kedjornas längd avgör också hur bränslena beter sig i en motor. Bensin har kortare kedjor än diesel. Den förångas lättare och antänds av en gnista, medan diesel är trögflytande och antänds av att luften i motorn pressas ihop och blir het.' }
      ]
    },
    {
      id: 'krackning', titel: 'Krackning och oljan som råvara',
      block: [
        { typ: 'rubrik', text: 'Krackning gör bensin av längre kedjor' },
        { typ: 'text', text: 'Fraktioneringen ger en viss mängd av varje fraktion, bestämd av vad råoljan råkar innehålla. Efterfrågan ser inte likadan ut. Det behövs mer av de korta kolvätena än vad råoljan naturligt ger, och mindre av de tyngsta fraktionerna.' },
        { typ: 'text', text: 'Lösningen kallas *krackning*. Längre kolvätekedjor hettas upp, ofta med hjälp av en *katalysator*, så att de slås sönder till kortare kedjor. Vad en katalysator är kan du läsa om i texten om förbränningen. Ur långa molekyler får man på så sätt kedjor med fem till tio kolatomer, alltså bensin.' },
        { typ: 'text', text: 'När en lång kedja slås sönder räcker väteatomerna inte till för att alla bitar ska bli mättade. Därför bildas också omättade kolväten, till exempel eten.' },
        // [BILD F3: befintlig k3-f3, Krackning. Alt och bildtexter oförändrade]
        { typ: 'figur', namn: 'bild', bild: 'img/k3-f3.svg', bredd: 900, hojd: 300, beskrivning: 'En lång kolvätekedja som delas i två kortare. Den vänstra delen är bensin. I den högra delens brottände har det bildats en dubbelbindning.', bildtext: 'Ur en lång molekyl blir kortare kedjor — och i brottytan bildas ofta en dubbelbindning.' },
        { typ: 'rubrik', text: 'Olja är också en råvara' },
        { typ: 'text', text: 'Omkring 85 procent av all olja förbränns. Ungefär en åttondel används till något annat, och det är den delen som är svårast att ersätta. Olja är nämligen råvara för plaster, färger, lösningsmedel och läkemedel.' },
        { typ: 'text', text: 'Etenen som blev polyeten i delkapitlet om kolväten tillverkas ur naturgas och råolja, ofta genom krackning. En plastpåse och en tank bensin kan alltså ha samma ursprung. Skillnaden är vad man valde att göra med kolvätena.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Råolja är en blandning av kolväten med olika långa kedjor. Den måste raffineras innan den kan användas.',
          'Vid fraktionerad destillation hettas råoljan upp, och kolvätena kondenserar på olika höjd i tornet efter sin kokpunkt.',
          'Fraktionerna är, uppifrån: gaser, bensin, fotogen, diesel, tjockolja och smörjolja, och asfalt i botten.',
          'Vid krackning slås långa kedjor sönder till kortare. Det ger mer bensin och dessutom eten.',
          'Det mesta av oljan förbränns, men en del blir råvara till plast, färg, lösningsmedel och läkemedel.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
