/* 📗 ENKEL – ur doc/leveranser/grundamnen-molekyler/Kap1-D3-B-Metaller-icke-metaller-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Grundämnen sorteras efter sina egenskaper' },
        { typ: 'text', text: 'Tänk på en koppartråd, luften du andas och ett datorchip. Kopparn, syret i luften och kislet i chippet är alla grundämnen, men de är väldigt olika. Därför sorterar kemister grundämnena i tre grupper efter hur de beter sig: metaller, icke-metaller och halvmetaller.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vilka egenskaper *metaller|metall* har',
          'hur *icke-metaller|icke-metall* och *halvmetaller|halvmetall* skiljer sig från metaller',
          'vad en *kemisk beteckning* är och varför vissa beteckningar kommer från latin'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'metaller', titel: 'De flesta grundämnen är metaller',
      block: [
        { typ: 'rubrik', text: 'Tre av fyra grundämnen är metaller' },
        { typ: 'text', text: 'De flesta grundämnen är *metaller|metall*. Ungefär tre av fyra grundämnen hör till den gruppen. Alla metaller har några saker gemensamt, och det är så vi känner igen dem.' },
        { typ: 'rubrik', text: 'Metaller leder ström och värme' },
        { typ: 'text', text: 'Metaller leder elektrisk ström bra. Därför är elsladdar gjorda av metall, oftast koppar. Metaller leder också värme bra. En kastrull av aluminium blir snabbt varm hela vägen upp när den står på spisen.' },
        { typ: 'rubrik', text: 'Metaller är blanka och går att forma' },
        { typ: 'text', text: 'När ytan på en metall är ren är den blank. Det kallas *metallglans*. Tänk på en nyputsad silversked eller en guldring. Metaller går också att böja och hamra utan att de spricker. De kan dras ut till tunna trådar eller valsas ut till tunn folie, som aluminiumfolie.' },
        // [BILD B1: metallernas egenskaper]
        { typ: 'figur', namn: 'bild', bild: 'img/m3-b1.svg', bredd: 440, hojd: 196, beskrivning: 'En strömkrets med batteri och lampa. Mellan två klämmor sitter en koppartråd. Lampan lyser.', bildtext: 'Lampan lyser, eftersom strömmen går genom kopparn.' },
        { typ: 'rubrik', text: 'Nästan alla metaller är fasta' },
        { typ: 'text', text: 'Nästan alla metaller är fasta vid rumstemperatur. Det finns ett undantag: kvicksilver. Det är en metall som är flytande, och den bildar små blanka droppar. Alla metaller är inte heller hårda. Natrium är så mjukt att man kan skära det med en kniv.' },
        { typ: 'rubrik', text: 'Vanliga metaller' },
        { typ: 'text', text: 'Järn är den viktigaste delen i stål, som används till cykelkedjor, verktyg och bilar. Koppar finns i elsladdar. Aluminium finns i folie och kastruller. Silver och guld används till smycken, eftersom de är så blanka.' }
      ]
    },
    {
      id: 'icke-metaller', titel: 'Icke-metaller och halvmetaller har andra egenskaper',
      block: [
        { typ: 'rubrik', text: 'Icke-metaller är motsatsen till metaller' },
        { typ: 'text', text: '*Icke-metaller|icke-metall* betyder grundämnen som inte är metaller. De har nästan motsatta egenskaper. De leder oftast inte ström eller värme. De är inte blanka. Om de är fasta är de *spröda|spröd*. Det betyder att de spricker eller smulas sönder om man slår på dem, i stället för att böjas. En bit svavel går till exempel sönder om du slår på den.' },
        { typ: 'rubrik', text: 'Många icke-metaller är gaser' },
        { typ: 'text', text: 'Många icke-metaller är gaser vid rumstemperatur. Syre, kväve, väte och klor är gaser. Några är fasta, till exempel svavel och kol. Brom är flytande.' },
        { typ: 'rubrik', text: 'Grafit är ett undantag' },
        { typ: 'text', text: 'Kol är en icke-metall. Men det kol som finns i en blyertspenna, *grafit*, leder faktiskt ström. Det är ett undantag. Kol räknas ändå som en icke-metall.' },
        { typ: 'rubrik', text: 'Halvmetaller är mittemellan' },
        { typ: 'text', text: '*Halvmetaller|halvmetall* har lite av båda. De kan vara blanka som en metall, men spröda som en icke-metall. Det viktigaste exemplet är kisel. Kisel leder ström, men inte lika bra som en metall. Hur bra det leder kan man styra genom att tillsätta små mängder av andra ämnen. Därför används kisel i datorchip och solceller.' },
        // [BILD B2: icke-metaller och en halvmetall]
        { typ: 'figur', namn: 'bild', bild: 'img/m3-b2.svg', bredd: 440, hojd: 176, beskrivning: 'Tre strömkretsar. Med svavel lyser lampan inte. Med kisel lyser den svagt. Med grafit lyser den.', bildtext: 'Svavel: lampan lyser inte. Kisel: lampan lyser lite. Grafit: lampan lyser, fast kol är en icke-metall.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: metaller leder ström och är blanka och formbara, icke-metaller leder dåligt och är spröda.' },
        { typ: 'rubrik', text: 'Gränserna är inte skarpa' },
        { typ: 'text', text: 'Det är inte alltid lätt att sortera. Några grundämnen har egenskaper från flera grupper. Därför händer det att olika böcker sorterar dem på olika sätt.' }
      ]
    },
    {
      id: 'beteckningar', titel: 'Varje grundämne har en kemisk beteckning',
      block: [
        { typ: 'rubrik', text: 'En eller två bokstäver' },
        { typ: 'text', text: 'Varje grundämne har en kort förkortning som kallas *kemisk beteckning*. Den har en eller två bokstäver. Den första bokstaven är alltid stor. Om det finns en andra är den alltid liten. Titta på kol, kalcium och klor: C, Ca och Cl. Det är den lilla bokstaven som skiljer dem åt.' },
        { typ: 'rubrik', text: 'Samma i hela världen' },
        { typ: 'text', text: 'Beteckningarna är likadana i alla länder. Syre heter olika saker på olika språk, men det skrivs alltid O. Därför kan kemister i hela världen läsa varandras formler.' },
        { typ: 'rubrik', text: 'Varför Fe betyder järn' },
        { typ: 'text', text: 'Vissa beteckningar verkar inte passa ihop med det svenska namnet. Järn skrivs Fe. Det beror på att beteckningen kommer från det latinska namnet ferrum. Likadant är det med koppar, Cu efter cuprum, silver, Ag efter argentum, guld, Au efter aurum, och bly, Pb efter plumbum. Kvicksilver skrivs Hg, efter hydrargyrum.' },
        { typ: 'rubrik', text: 'De vanligaste beteckningarna' },
        { typ: 'text', text: 'Några beteckningar kommer du att använda hela tiden: H för väte, C för kol, N för kväve, O för syre, S för svavel och Cl för klor. Bland metallerna: Na för natrium, Mg för magnesium, Al för aluminium, Fe för järn och Cu för koppar.' },
        // [BILD B3: vanliga kemiska beteckningar]
        { typ: 'figur', namn: 'bild', bild: 'img/m3-b3.svg', bredd: 440, hojd: 192, beskrivning: 'Åtta rutor med kemiska beteckningar och namn: H väte, C kol, N kväve, O syre, Na natrium, Fe järn från ferrum, Cu koppar från cuprum, Au guld från aurum.', bildtext: 'Den stora bokstaven först, den lilla sedan. Fe är järn, efter latinets ferrum.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Metaller leder ström och värme, är blanka och går att forma. Tre av fyra grundämnen är metaller. Kvicksilver är flytande.',
          'Icke-metaller leder dåligt och är spröda. Många är gaser. Grafit är ett undantag som leder ström.',
          'Halvmetaller, som kisel, är mittemellan. Kisel används i datorchip.',
          'Varje grundämne har en kemisk beteckning. Vissa kommer från latin, till exempel Fe för järn.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
