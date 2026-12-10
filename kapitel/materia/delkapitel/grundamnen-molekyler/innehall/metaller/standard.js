/* 📘 STANDARD – ur doc/leveranser/grundamnen-molekyler/Kap1-D3-B-Metaller-icke-metaller-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Grundämnen sorteras efter sina egenskaper' },
        { typ: 'text', text: 'Kopparn i en elsladd, syret i luften och kislet i ett datorchip är exempel på grundämnen med olika egenskaper. När vi jämför hur grundämnen leder ström, hur deras ytor ser ut och hur de går att forma kan vi dela in dem i metaller, icke-metaller och halvmetaller.' },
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
        { typ: 'rubrik', text: 'Metaller har gemensamma egenskaper' },
        { typ: 'text', text: 'Ungefär tre fjärdedelar av grundämnena är *metaller|metall*. Metaller leder elektrisk ström och värme bra. När ytan är ren är den ofta blank. Det kallas *metallglans* och syns tydligt på till exempel en putsad silversked.' },
        { typ: 'text', text: 'Många metaller går att böja eller hamra till en ny form utan att de går sönder. De kan också dras ut till tunna trådar. Samma metall kan därför användas till både en plåt och en tråd. Nästan alla metaller är fasta vid rumstemperatur. Kvicksilver är ett undantag. Det är flytande vid rumstemperatur och kan bilda små, blanka droppar.' },
        // [BILD B1: metallernas egenskaper]
        { typ: 'figur', namn: 'bild', bild: 'img/m3-b1.svg', bredd: 440, hojd: 196, beskrivning: 'En strömkrets med batteri och lampa. Mellan två klämmor sitter en koppartråd. Lampan lyser.', bildtext: 'Kopparn sluter kretsen och leder strömmen, så lampan lyser. Metaller leder elektrisk ström bra.' },
        { typ: 'rubrik', text: 'Järn, koppar och aluminium är vanliga metaller' },
        { typ: 'text', text: 'Koppar används i elsladdar eftersom den leder ström bra och kan dras ut till tunna trådar. Aluminium går att forma till tunn folie. Det används också i kastruller, där metallen leder värme från spisen vidare till maten.' },
        { typ: 'text', text: 'Järn är den viktigaste beståndsdelen i stål, som används i bland annat cykelkedjor och verktyg. Silver och guld används till smycken, där metallglansen syns tydligt. Natrium är också en metall. Den är så mjuk att den går att skära med en kniv.' }
      ]
    },
    {
      id: 'icke-metaller', titel: 'Icke-metaller och halvmetaller har andra egenskaper',
      block: [
        { typ: 'rubrik', text: 'Icke-metaller leder oftast dåligt och är spröda' },
        { typ: 'text', text: '*Icke-metaller|icke-metall* leder oftast värme och elektrisk ström dåligt. De saknar vanligen metallglans. Fasta icke-metaller är ofta *spröda|spröd*, vilket betyder att de lätt spricker eller går sönder när man slår på dem. En bit svavel smulas till exempel sönder vid ett slag.' },
        { typ: 'text', text: 'Många icke-metaller är gaser vid rumstemperatur. Dit hör syre, kväve, väte och klor. Svavel och kol är exempel på fasta icke-metaller. Brom är flytande vid rumstemperatur.' },
        { typ: 'text', text: 'Kol i form av *grafit* är ett undantag från regeln om att icke-metaller leder ström dåligt. Grafit finns i stiftet i en blyertspenna och kan leda elektrisk ström. Kol räknas ändå som en icke-metall.' },
        { typ: 'rubrik', text: 'Halvmetaller ligger mittemellan' },
        { typ: 'text', text: '*Halvmetaller|halvmetall* har egenskaper som ligger mellan metallernas och icke-metallernas. De kan till exempel ha metallglans som en metall och samtidigt vara spröda som många fasta icke-metaller. Kisel är det viktigaste exemplet. Bor och germanium är två andra halvmetaller.' },
        { typ: 'text', text: 'Kisel leder elektrisk ström sämre än en typisk metall men bättre än många icke-metaller. Hur bra det leder ström beror bland annat på temperaturen och på vilka små mängder av andra ämnen som tillsätts. Eftersom ledningsförmågan går att påverka kan kisel användas i datorchip och solceller.' },
        // [BILD B2: icke-metaller och en halvmetall]
        { typ: 'figur', namn: 'bild', bild: 'img/m3-b2.svg', bredd: 440, hojd: 176, beskrivning: 'Tre strömkretsar. Med svavel lyser lampan inte. Med kisel lyser den svagt. Med grafit lyser den.', bildtext: 'Svavel leder inte ström, kisel leder lite och grafit leder trots att kol är en icke-metall.' },
        { typ: 'text', text: 'Gränserna mellan de tre grupperna är inte helt skarpa. Vissa grundämnen har en kombination av egenskaper som gör att olika läroböcker ibland placerar dem i olika grupper.' }
      ]
    },
    {
      id: 'beteckningar', titel: 'Varje grundämne har en kemisk beteckning',
      block: [
        { typ: 'rubrik', text: 'Beteckningen har en eller två bokstäver' },
        { typ: 'text', text: 'En *kemisk beteckning* är en internationell förkortning för ett grundämne. Den består av en eller två bokstäver. Den första bokstaven är alltid stor. Om det finns en andra bokstav är den alltid liten. C står för kol, Ca för kalcium och Cl för klor. Den lilla bokstaven skiljer alltså beteckningarna åt.' },
        { typ: 'text', text: 'Beteckningarna är desamma i hela världen. En kemist som läser O vet att beteckningen står för syre, även om grundämnet har ett annat namn på kemistens eget språk.' },
        { typ: 'rubrik', text: 'Många beteckningar kommer från latin' },
        { typ: 'text', text: 'Flera beteckningar bygger på grundämnenas latinska namn. Na kommer från natrium och K från kalium. Järn betecknas Fe efter ferrum och koppar Cu efter cuprum. Silver har beteckningen Ag efter argentum och guld har Au efter aurum. Bly betecknas Pb efter plumbum. Kvicksilver betecknas Hg efter det latiniserade namnet hydrargyrum.' },
        { typ: 'text', text: 'Bland de beteckningar som ofta används i kemin finns H för väte, C för kol, N för kväve och O för syre. Svavel betecknas S och klor betecknas Cl. För metallerna natrium, magnesium och aluminium används Na, Mg och Al. För järn och koppar används Fe och Cu.' },
        // [BILD B3: vanliga kemiska beteckningar]
        { typ: 'figur', namn: 'bild', bild: 'img/m3-b3.svg', bredd: 440, hojd: 192, beskrivning: 'Åtta rutor med kemiska beteckningar och namn: H väte, C kol, N kväve, O syre, Na natrium, Fe järn från ferrum, Cu koppar från cuprum, Au guld från aurum.', bildtext: 'Varje grundämne har en beteckning med en stor bokstav och ibland en liten. Fe, Cu och Au kommer från de latinska namnen.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Ungefär tre fjärdedelar av grundämnena är metaller. Metaller leder ström och värme bra, har metallglans och går att böja och dra ut till tråd. Nästan alla är fasta, men kvicksilver är flytande.',
          'Icke-metaller leder oftast dåligt och är spröda när de är fasta. Många är gaser, som syre, kväve, väte och klor. Grafit är ett undantag som leder ström.',
          'Halvmetaller, som kisel, har egenskaper mittemellan. Kisel används i datorchip och solceller.',
          'Varje grundämne har en kemisk beteckning med en stor bokstav och ibland en liten. Många kommer från latin: Fe för järn, Cu för koppar, Au för guld.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
