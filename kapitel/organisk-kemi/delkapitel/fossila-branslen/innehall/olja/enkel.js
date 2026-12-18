/* 📗 ENKEL – ur doc/leveranser/fossila-branslen/Kap2-D3-B-Olja-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Råoljan blir bensin, diesel, asfalt och plast' },
        { typ: 'text', text: 'Bensin, diesel, flygbränsle, asfalt och smörjolja kommer alla från samma sak: råolja. Olja är det fossila bränsle som används mest i världen.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad *råolja* är',
          'hur råolja delas upp genom *fraktionerad destillation*',
          'vad *krackning* är, och varför olja också blir plast'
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
        { typ: 'rubrik', text: 'Ingen bil går på råolja' },
        { typ: 'text', text: 'Oljan som pumpas upp kallas *råolja*. Ungefär 85 procent av dess massa är kol.' },
        { typ: 'text', text: 'Råolja är ingen ren vätska. Den är en blandning av hundratals olika kolväten. Några har korta kedjor och är gaser. Andra har medellånga kedjor och är vätskor. Några har så långa kedjor att de nästan är fasta.' },
        { typ: 'text', text: 'Ingen bil går på råolja. För att blandningen ska bli användbar måste den delas upp. Det kallas att oljan *raffineras|raffinering*.' },
        { typ: 'rubrik', text: 'Olja är ett bra bränsle' },
        { typ: 'text', text: 'Olja innehåller mycket energi. Den är flytande, så den är lätt att pumpa, lagra och frakta. Därför används den i bilar, lastbilar, fartyg och flygplan.' }
      ]
    },
    {
      id: 'destillation', titel: 'Fraktionerad destillation delar upp råoljan',
      block: [
        { typ: 'rubrik', text: 'Kokpunkterna gör uppdelningen möjlig' },
        { typ: 'text', text: 'Du vet redan två saker. Destillation skiljer vätskor åt som kokar vid olika temperatur. Och kolväten med olika långa kedjor kokar vid olika temperatur.' },
        { typ: 'text', text: 'Det är det som används på raffinaderiet. Metoden heter *fraktionerad destillation*, och den sker i ett högt torn.' },
        { typ: 'rubrik', text: 'Så fungerar tornet' },
        { typ: 'text', text: 'Det här sker i fyra steg:' },
        { typ: 'numrerad', punkter: [
          'Råoljan hettas upp till ungefär 400 °C och leds in längst ner i tornet.',
          'Det mesta förångas och stiger uppåt i tornet.',
          'Tornet är kallast högst upp. När en gas kommer till en nivå där det är kallare än dess kokpunkt blir den vätska igen och samlas upp.',
          'De kortaste kolvätena kokar vid lägst temperatur och hinner därför högst upp. De längsta blir vätska nästan direkt.'
        ] },
        { typ: 'text', text: 'Varje sådan del kallas en *fraktion*.' },
        // [BILD F2: befintlig k3-f2, Fraktioneringstornet. Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k3-f2.svg', bredd: 720, hojd: 620, beskrivning: 'Ett fraktioneringstorn i genomskärning. Råolja värms till 400 grader och leds in nedtill. Uppåt i tornet blir det kallare, och olika fraktioner tas ut på olika nivåer — gaser högst upp, sedan bensin, fotogen, diesel, smörjoljor, och asfalt i botten.', bildtext: 'Ju kortare kolkedja, desto högre upp i tornet hamnar ämnet.' },
        { typ: 'rubrik', text: 'Varje fraktion har sin användning' },
        { typ: 'text', text: 'Högst upp i tornet kommer gaserna. Propan och butan blir gasol. Sedan kommer bensin, med ungefär fem till tio kolatomer. Därefter fotogen, som används som flygbränsle. Längre ner kommer dieselolja, med ungefär tio till tjugo kolatomer, och sedan tjockolja och smörjolja. I botten blir det som aldrig förångades kvar. Det blir asfalt till vägar.' },
        { typ: 'text', text: 'Ordningen följer kedjelängden, precis som kokpunkterna i delkapitlet om kolväten.' },
        { typ: 'text', text: 'Bensin har kortare kedjor än diesel. Därför förångas bensin lättare och tar lättare eld.' }
      ]
    },
    {
      id: 'krackning', titel: 'Krackning och oljan som råvara',
      block: [
        { typ: 'rubrik', text: 'Bensinen räcker inte' },
        { typ: 'text', text: 'Råoljan ger en viss mängd av varje fraktion. Men vi vill ha mer av de korta kolvätena, som bensin, än vad oljan ger. Och vi vill ha mindre av de tunga fraktionerna.' },
        { typ: 'rubrik', text: 'Krackning slår sönder kedjorna' },
        { typ: 'text', text: 'Lösningen kallas *krackning*.' },
        { typ: 'text', text: 'Långa kolvätekedjor värms upp kraftigt, oftast med hjälp av en *katalysator*. Då slås kedjorna sönder. Ur en lång molekyl blir det kortare molekyler, till exempel bensin. Vad en katalysator är läser du om i texten om förbränningen.' },
        { typ: 'text', text: 'När kedjorna slås sönder bildas också eten, med en dubbelbindning.' },
        // [BILD F3: befintlig k3-f3, Krackning. Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k3-f3.svg', bredd: 900, hojd: 300, beskrivning: 'En lång kolvätekedja som delas i två kortare. Den vänstra delen är bensin. I den högra delens brottände har det bildats en dubbelbindning.', bildtext: 'Vid krackning slås en lång kedja sönder till två kortare.' },
        { typ: 'rubrik', text: 'Olja blir också plast' },
        { typ: 'text', text: 'Det mesta av all olja eldas upp. Men ungefär en åttondel blir något annat: plaster, färger, lösningsmedel och läkemedel.' },
        { typ: 'text', text: 'Etenen som blev polyeten i delkapitlet om kolväten kommer ofta härifrån. En plastpåse och en tank bensin kan alltså ha samma ursprung.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: råolja är en blandning av kolväten, och i ett fraktioneringstorn delas den upp efter kokpunkt, så att korta kolväten hamnar högt upp och långa längst ner.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Råolja är en blandning av många olika kolväten.',
          'Vid fraktionerad destillation delas råoljan upp efter kokpunkt.',
          'Korta kolväten hamnar högst upp i tornet, långa längst ner.',
          'Vid krackning slås långa kedjor sönder till kortare. Då bildas mer bensin, och också eten.',
          'Det mesta av oljan blir bränsle, men en del blir plast.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
