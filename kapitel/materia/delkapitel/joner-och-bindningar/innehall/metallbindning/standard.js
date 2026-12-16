/* 📘 STANDARD – ur doc/leveranser/joner-och-bindningar/Kap1-D5-D-Metallbindning-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Koppartråden leder, böjs och glänser' },
        { typ: 'text', text: 'En koppartråd leder elektrisk ström, går att böja och glänser när ytan är ren. Alla dessa egenskaper hänger ihop med hur metallatomerna binds till varandra. Förklaringen finns i hur deras valenselektroner rör sig.' },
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
        { typ: 'rubrik', text: 'Valenselektronerna rör sig fritt mellan jonerna' },
        { typ: 'text', text: 'Metallatomer har oftast få valenselektroner. De sitter ganska löst och kan därför lätt lämna atomerna.' },
        { typ: 'text', text: 'I en bit metall lämnar metallatomerna ifrån sig valenselektroner. Elektronerna går inte över till någon annan bestämd atom, som när en metall reagerar med en icke-metall. I stället blir de gemensamma för hela metallen.' },
        { typ: 'text', text: 'Kvar blir positiva metalljoner som sitter tätt tillsammans i ett regelbundet mönster. Mellan dem rör sig de elektroner som metallatomerna har lämnat ifrån sig. De kallas *fria elektroner|fri elektron*.' },
        { typ: 'text', text: 'De fria elektronerna kan röra sig genom hela metallen. Tillsammans kallas de ibland ett elektronmoln.' },
        { typ: 'rubrik', text: 'Plus och minus håller ihop metallen' },
        { typ: 'text', text: 'De positiva metalljonerna dras till de negativt laddade fria elektronerna. Den elektriska dragningen mellan de positiva metalljonerna och de fria elektronerna kallas *metallbindning*.' },
        // [BILD D1: metallbindning i koppar, positiva metalljoner i ett regelbundet mönster med fria elektroner utspridda mellan dem, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m5-d1.svg', bredd: 440, hojd: 168, beskrivning: 'Positiva metalljoner i ett regelbundet mönster med fria elektroner utspridda mellan dem.', bildtext: 'De fria elektronerna rör sig mellan de positiva metalljonerna och håller ihop dem.' },
        { typ: 'text', text: 'De fria elektronerna hör inte till någon särskild positiv metalljon. Det skiljer metallbindningen från både jonbindning och kovalent bindning.' },
        { typ: 'text', text: 'I en bit koppar håller de fria elektronerna ihop de positiva metalljonerna. På samma sätt hålls en bit järn ihop.' },
        { typ: 'text', text: 'Metallen som helhet är elektriskt neutral. De positiva metalljonernas sammanlagda laddning är lika stor som de fria elektronernas sammanlagda negativa laddning.' }
      ]
    },
    {
      id: 'egenskaper', titel: 'Metallbindningen förklarar metallernas egenskaper',
      block: [
        { typ: 'rubrik', text: 'Metaller leder ström och värme' },
        { typ: 'text', text: 'De fria elektronerna rör sig hela tiden åt olika håll i metallen. När en metalltråd kopplas till en strömkälla i en sluten krets börjar de fria elektronerna dessutom förflytta sig i en gemensam riktning. Det är denna förflyttning som ger elektrisk ström i metallen.' },
        // [BILD D2: fria elektroner i en metalltråd, struktur: till vänster utan strömkälla, elektronerna rör sig åt olika håll, till höger kopplad till en strömkälla, elektronerna förflyttar sig i en gemensam riktning medan metalljonerna sitter kvar]
        { typ: 'figur', namn: 'bild', bild: 'img/m5-d2.svg', bredd: 440, hojd: 150, beskrivning: 'Två delar av en metalltråd. Utan strömkälla rör sig de fria elektronerna åt olika håll, med strömkälla åt samma håll medan metalljonerna sitter kvar.', bildtext: 'När tråden kopplas till en strömkälla rör sig de fria elektronerna åt samma håll. Det är ström i metallen.' },
        { typ: 'text', text: 'Alla metaller leder därför elektrisk ström, även när de är fasta. Hur bra de leder ström varierar mellan olika metaller. Silver och koppar leder ström bäst. Därför används koppar i bland annat elkablar och elsladdar.' },
        { typ: 'text', text: 'De fria elektronerna hjälper också till att snabbt föra värme från en del av metallen till en annan.' },
        { typ: 'text', text: 'Ett metallräcke känns ofta kallare än ett träräcke, även om båda har samma temperatur. Det beror på att metallen leder bort värme från handen snabbare än träet gör.' },
        { typ: 'rubrik', text: 'Metaller kan böjas utan att spricka' },
        { typ: 'text', text: 'När en metall böjs eller hamras kan lager av positiva metalljoner glida förbi varandra. De fria elektronerna kan samtidigt förflytta sig och fördela sig mellan de positiva metalljonerna i deras nya lägen.' },
        { typ: 'text', text: 'Det finns alltså fortfarande fria elektroner mellan de positiva metalljonerna. Dragningen mellan plus och minus håller ihop metallen även när den ändrar form.' },
        // [BILD D3: därför går en metall att böja, förlopp: 1. lager av positiva metalljoner med fria elektroner emellan, 2. ett slag får ett lager att glida åt sidan, 3. de fria elektronerna fördelar sig mellan jonerna i de nya lägena, 4. metallen håller ihop i sin nya form. Samma uppställning som B3 så att de kan jämföras]
        { typ: 'figur', namn: 'bild', bild: 'img/m5-d3.svg', bredd: 440, hojd: 244, beskrivning: 'Fyra steg: lager av positiva metalljoner med fria elektroner emellan, ett lager glider åt sidan, elektronerna fördelar sig mellan jonerna igen, och metallen håller ihop.', bildtext: 'När lagren glider följer de fria elektronerna med, och metallen håller ihop i sin nya form. Jämför med saltet.' },
        { typ: 'text', text: 'Därför går många metaller att böja, hamra ut till tunna plåtar och dra ut till långa trådar. Aluminiumfolie och koppartråd är exempel på detta.' },
        { typ: 'text', text: 'I en saltkristall är det annorlunda. När lagren av joner förskjuts kan joner med samma laddning hamna bredvid varandra. De stöter då bort varandra och kristallen spricker.' },
        { typ: 'rubrik', text: 'Metaller glänser' },
        { typ: 'text', text: 'När ljus träffar en metall påverkas de fria elektronerna. De gör att en stor del av ljuset reflekteras från ytan. Det ger metaller deras karakteristiska glans, som kallas *metallglans*.' },
        { typ: 'text', text: 'Metallbindningen är ofta stark. Därför har de flesta metaller hög smältpunkt. Kvicksilver är ett undantag och är flytande redan vid rumstemperatur.' }
      ]
    },
    {
      id: 'jamforelse', titel: 'Atomslagen avgör vilken bindning som bildas',
      block: [
        { typ: 'rubrik', text: 'Tre sorters bindningar' },
        { typ: 'text', text: 'Vilken kemisk bindning som bildas beror på vilka atomslag som ingår och hur deras valenselektroner fördelas.' },
        { typ: 'text', text: 'När en metall reagerar med en icke-metall går ofta elektroner över från metallatomerna till icke-metallatomerna. De positiva och negativa joner som bildas hålls ihop av jonbindning. Natriumklorid är ett exempel.' },
        { typ: 'text', text: 'När två icke-metallatomer bildar en molekyl delar de på ett eller flera elektronpar. Atomerna hålls ihop av kovalent bindning. Så hålls syreatomen och väteatomerna ihop i en vattenmolekyl.' },
        { typ: 'text', text: 'När metallatomer binds till varandra blir valenselektroner gemensamma för hela metallen. De fria elektronerna håller ihop de positiva metalljonerna genom metallbindning. Koppar är ett exempel.' },
        // [BILD D4: de tre bindningarna bredvid varandra, struktur: jonbindning (metall + icke-metall, natriumklorid, joner i kristall), kovalent bindning (icke-metall + icke-metall, vatten, vinklad molekyl med delade elektronpar), metallbindning (metall + metall, koppar, metalljoner och fria elektroner). Under varje modell ämnets egenskaper i punktform]
        { typ: 'figur', namn: 'bild', bild: 'img/m5-d4.svg', bredd: 440, hojd: 216, beskrivning: 'Jämförelse av jonbindning i natriumklorid, kovalent bindning i vatten och metallbindning i koppar, med vilka atomslag som ingår och ämnenas egenskaper.', bildtext: 'Vilka atomslag som möts avgör bindningen, och bindningen avgör ämnets egenskaper.' },
        { typ: 'rubrik', text: 'Bindningen syns i ämnets egenskaper' },
        { typ: 'text', text: 'Salter har i allmänhet hög smältpunkt och är spröda. De leder elektrisk ström när de är smälta eller lösta i vatten, eftersom jonerna då kan röra sig.' },
        { typ: 'text', text: 'Ämnen som består av molekyler är ofta gaser eller vätskor vid rumstemperatur. De leder vanligtvis inte elektrisk ström.' },
        { typ: 'text', text: 'Metaller leder elektrisk ström även i fast form. De har metallglans och går ofta att böja utan att spricka.' },
        { typ: 'text', text: 'Ämnenas olika egenskaper kan alltså förklaras med hur deras partiklar hålls ihop. Det är elektronerna i atomernas yttersta skal, valenselektronerna, som avgör hur atomerna binds ihop.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'I en metall lämnar atomerna sina valenselektroner till hela metallen. Kvar blir positiva metalljoner i ett mönster, och mellan dem rör sig fria elektroner.',
          'Metallbindning är dragningen mellan de positiva metalljonerna och de fria elektronerna.',
          'Metaller leder ström eftersom de fria elektronerna kan röra sig åt samma håll. De leder också värme bra.',
          'Metaller går att böja eftersom lagren av metalljoner kan glida medan de fria elektronerna håller ihop dem. Ett salt spricker i stället.',
          'Metall och icke-metall ger jonbindning, icke-metall och icke-metall ger kovalent bindning, och metall och metall ger metallbindning. Valenselektronerna avgör vilken bindning som bildas.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
