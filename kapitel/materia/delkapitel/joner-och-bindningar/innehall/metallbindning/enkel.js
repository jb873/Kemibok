/* 📗 ENKEL – ur doc/leveranser/joner-och-bindningar/Kap1-D5-D-Metallbindning-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Koppartråden leder, böjs och glänser' },
        { typ: 'text', text: 'Inne i en elsladd finns koppartrådar. Koppar leder ström, den går att böja och den glänser. Allt det beror på hur kopparatomerna håller ihop. Det handlar, precis som i de andra texterna, om valenselektronerna.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad *fria elektroner|fri elektron* och *metallbindning* är',
          'hur metallbindningen förklarar att metaller leder ström och värme, går att böja och har *metallglans*',
          'hur jonbindning, kovalent bindning och metallbindning skiljer sig åt'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'metallbindning', titel: 'Metallatomerna delar på sina valenselektroner',
      block: [
        { typ: 'rubrik', text: 'Elektronerna blir gemensamma' },
        { typ: 'text', text: 'Metallatomer har få valenselektroner, och de sitter löst. I en bit metall lämnar atomerna sina valenselektroner. Men elektronerna går inte till någon särskild atom. De blir gemensamma för hela metallbiten.' },
        { typ: 'rubrik', text: 'Joner och fria elektroner' },
        { typ: 'text', text: 'Så här ser det ut inuti en metall:' },
        { typ: 'numrerad', punkter: [
          'Metallatomerna lämnar sina valenselektroner.',
          'Kvar blir positiva metalljoner. De sitter tätt i ett mönster.',
          'Valenselektronerna rör sig fritt mellan jonerna. De kallas *fria elektroner|fri elektron*. Ibland kallas de tillsammans ett elektronmoln.',
          'De positiva metalljonerna dras till de negativa fria elektronerna.'
        ] },
        // [BILD D1: metallbindning i koppar, positiva metalljoner i ett regelbundet mönster med fria elektroner utspridda mellan dem, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m5-d1.svg', bredd: 440, hojd: 168, beskrivning: 'Positiva metalljoner i ett regelbundet mönster med fria elektroner utspridda mellan dem.', bildtext: 'Plus i ett mönster, och elektroner som rör sig fritt emellan.' },
        { typ: 'text', text: 'Dragningen mellan de positiva metalljonerna och de fria elektronerna kallas *metallbindning*. Det är den som håller ihop koppar, järn och alla andra metaller.' },
        { typ: 'text', text: 'De fria elektronerna hör inte till någon särskild jon. Det är skillnaden mot jonbindning och kovalent bindning. Metallen som helhet är inte laddad. Plus och minus tar ut varandra.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: i en metall sitter positiva metalljoner i ett mönster, och fria elektroner rör sig mellan dem och håller ihop dem.' }
      ]
    },
    {
      id: 'egenskaper', titel: 'Metallbindningen förklarar metallernas egenskaper',
      block: [
        { typ: 'rubrik', text: 'Metaller leder ström' },
        { typ: 'text', text: 'De fria elektronerna rör sig hela tiden åt olika håll. När du kopplar en metalltråd till ett batteri börjar elektronerna röra sig åt samma håll. Det är elektrisk ström i metallen.' },
        // [BILD D2: fria elektroner i en metalltråd, struktur: till vänster utan strömkälla, elektronerna rör sig åt olika håll, till höger kopplad till en strömkälla, elektronerna förflyttar sig i en gemensam riktning medan metalljonerna sitter kvar]
        { typ: 'figur', namn: 'bild', bild: 'img/m5-d2.svg', bredd: 440, hojd: 150, beskrivning: 'Två delar av en metalltråd. Utan strömkälla rör sig de fria elektronerna åt olika håll, med strömkälla åt samma håll medan metalljonerna sitter kvar.', bildtext: 'Utan batteri åt alla håll, med batteri åt samma håll.' },
        { typ: 'text', text: 'Därför leder alla metaller ström, även när de är fasta. Men en del leder bättre än andra. Silver och koppar leder bäst. Därför finns det koppar i elsladdar.' },
        { typ: 'rubrik', text: 'Metaller leder värme' },
        { typ: 'text', text: 'De fria elektronerna för också vidare värme snabbt. Ta i ett metallräcke och ett träräcke som är lika kalla. Metallräcket känns kallare. Det beror på att metallen leder bort värmen från handen snabbare.' },
        { typ: 'rubrik', text: 'Metaller går att böja' },
        { typ: 'text', text: 'Så här går det till när du böjer en metall:' },
        { typ: 'numrerad', punkter: [
          'Metalljonerna sitter i lager med fria elektroner emellan.',
          'Ett lager glider åt sidan.',
          'De fria elektronerna flyttar med och lägger sig mellan jonerna igen.',
          'Plus och minus drar fortfarande i varandra, så metallen håller ihop.'
        ] },
        // [BILD D3: därför går en metall att böja, förlopp: 1. lager av positiva metalljoner med fria elektroner emellan, 2. ett slag får ett lager att glida åt sidan, 3. de fria elektronerna fördelar sig mellan jonerna i de nya lägena, 4. metallen håller ihop i sin nya form. Samma uppställning som B3 så att de kan jämföras]
        { typ: 'figur', namn: 'bild', bild: 'img/m5-d3.svg', bredd: 440, hojd: 244, beskrivning: 'Fyra steg: lager av positiva metalljoner med fria elektroner emellan, ett lager glider åt sidan, elektronerna fördelar sig mellan jonerna igen, och metallen håller ihop.', bildtext: 'Elektronerna flyttar med. Därför spricker inte metallen.' },
        { typ: 'text', text: 'Därför kan man göra tunn aluminiumfolie och långa koppartrådar. Ett salt spricker i stället, eftersom plus hamnar bredvid plus.' },
        { typ: 'rubrik', text: 'Metaller glänser' },
        { typ: 'text', text: 'De fria elektronerna gör att en ren metallyta speglar ljuset. Det kallas *metallglans*.' },
        { typ: 'rubrik', text: 'Svåra att smälta' },
        { typ: 'text', text: 'Metallbindningen är oftast stark. De flesta metaller smälter därför först vid hög temperatur. Kvicksilver är ett undantag. Det är flytande redan i rumstemperatur.' }
      ]
    },
    {
      id: 'jamforelse', titel: 'Atomslagen avgör vilken bindning som bildas',
      block: [
        { typ: 'rubrik', text: 'Tre sorters bindningar' },
        { typ: 'text', text: 'Nu har du läst om tre sorters bindningar. Vilken som bildas beror på vilka atomslag som möts.' },
        { typ: 'text', text: 'Metall och icke-metall ger jonbindning. Elektroner går över, och det bildas positiva och negativa joner. Ett exempel är koksalt.' },
        { typ: 'text', text: 'Icke-metall och icke-metall ger kovalent bindning. Atomerna delar på elektronpar. Ett exempel är vatten.' },
        { typ: 'text', text: 'Metall och metall ger metallbindning. Fria elektroner rör sig mellan positiva metalljoner. Ett exempel är koppar.' },
        // [BILD D4: de tre bindningarna bredvid varandra, struktur: jonbindning (metall + icke-metall, natriumklorid, joner i kristall), kovalent bindning (icke-metall + icke-metall, vatten, vinklad molekyl med delade elektronpar), metallbindning (metall + metall, koppar, metalljoner och fria elektroner). Under varje modell ämnets egenskaper i punktform]
        { typ: 'figur', namn: 'bild', bild: 'img/m5-d4.svg', bredd: 440, hojd: 216, beskrivning: 'Jämförelse av jonbindning i natriumklorid, kovalent bindning i vatten och metallbindning i koppar, med vilka atomslag som ingår och ämnenas egenskaper.', bildtext: 'Tre sorters bindningar och vad de ger.' },
        { typ: 'rubrik', text: 'Bindningen ger egenskaperna' },
        { typ: 'text', text: 'Salter smälter vid hög temperatur och är spröda. De leder ström när de är smälta eller lösta i vatten. Ämnen av molekyler är ofta gaser eller vätskor och leder inte ström. Metaller leder ström, glänser och går att böja.' },
        { typ: 'text', text: 'Det är valenselektronerna som bestämmer hur atomerna binds ihop.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'I en metall sitter positiva metalljoner i ett mönster, och fria elektroner rör sig mellan dem. Dragningen mellan dem är metallbindning.',
          'Metaller leder ström, eftersom de fria elektronerna kan röra sig åt samma håll. De leder också värme bra.',
          'Metaller går att böja, eftersom elektronerna flyttar med när lagren glider.',
          'Metaller glänser och har oftast hög smältpunkt. Kvicksilver är flytande.',
          'Metall och icke-metall ger jonbindning, icke-metall och icke-metall ger kovalent bindning, metall och metall ger metallbindning.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
