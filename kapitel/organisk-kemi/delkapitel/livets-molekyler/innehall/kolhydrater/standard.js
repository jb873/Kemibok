/* 📘 STANDARD – ur doc/leveranser/livets-molekyler/Kap2-D6-A-Kolhydrater-alla-nivaer-v3.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Socker, stärkelse och papper är kolhydrater' },
        { typ: 'text', text: 'Strösocker, potatis och papper ser helt olika ut, men alla tre består av *kolhydrater|kolhydrat*. Kolhydraterna bildas i växterna av glukosen från fotosyntesen. De är den viktigaste energikällan i vår mat, och de bygger upp växternas cellväggar. Alla kolhydrater är byggda av små sockermolekyler, och det är hur många som sitter ihop som avgör vilket ämne det blir.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad *monosackarider|monosackarid*, *disackarider|disackarid* och *polysackarider|polysackarid* är, och vilka egenskaper de har',
          'hur sockermolekyler kopplas ihop och hur de bryts isär igen',
          'hur växter och människor använder stärkelse och cellulosa, och hur stärkelse påvisas',
          'vad som händer med kolhydraterna i maten, och vad snabba och långsamma kolhydrater är'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'monosackarider', titel: 'Monosackarider är de enklaste sockerarterna',
      block: [
        { typ: 'rubrik', text: 'Kolhydraterna delas in i tre grupper' },
        { typ: 'text', text: 'Kolhydrater är organiska ämnen som består av kol, väte och syre. De delas in i tre grupper efter hur stora molekylerna är. En monosackarid är en enda sockermolekyl. En disackarid består av två sockermolekyler som sitter ihop. En polysackarid består av hundratals eller tusentals sockermolekyler i långa kedjor. Förleden mono- betyder en, di- betyder två och poly- betyder många.' },
        { typ: 'rubrik', text: 'Glukos är en ring av kol och syre' },
        { typ: 'text', text: 'Den vanligaste monosackariden är *glukos*, druvsocker. Glukos har summaformeln \\(\\ce{C6H12O6}\\)⁠. Den har dubbelt så många väteatomer som syreatomer, precis som vatten, \\(\\ce{H2O}\\)⁠. Därifrån kommer namnet kolhydrat, ungefär ”kol och vatten”. Namnet är ändå missvisande. Det sitter inga vattenmolekyler i glukosen, och formeln visar bara hur många atomer av varje slag molekylen har.' },
        { typ: 'text', text: 'I vatten ligger glukosens sex kolatomer sällan i en rak kedja. Kedjan böjer sig och sluter sig till en ring. Ringen består av fem kolatomer och en syreatom, och den sjätte kolatomen sitter utanför. Att kolkedjor kan bilda ringar läste du om i texten om kolföreningar.' },
        { typ: 'text', text: 'En fullständig strukturformel för glukos blir svår att läsa. Därför ritas sockerringar förenklat. Ringen ritas som en sexhörning där ett av hörnen är syreatomen och de andra är kolatomer. Från kolatomerna sticker OH-grupper ut. Väteatomer som sitter direkt på kol ritas inte ut. Kvar blir det viktigaste: ringens form och var grupperna sitter.' },
        // [BILD K1: befintlig k6-m1, Glukos ritad på två sätt. Oförändrad. Alt och bildtexter oförändrade]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-m1.svg', bredd: 680, hojd: 419, beskrivning: 'Glukos ritad på två sätt. Till vänster fullständigt med alla atomer, till höger förenklat som en sexhörning där ett hörn är en röd syreatom och OH-grupper sticker ut.', bildtext: 'Den förenklade formeln visar det viktigaste — ringens form och var grupperna sitter.' },
        { typ: 'rubrik', text: 'Glukos, fruktos och galaktos har samma summaformel' },
        { typ: 'text', text: 'Två andra vanliga monosackarider är *fruktos*, fruktsocker, och *galaktos*. Båda har också summaformeln \\(\\ce{C6H12O6}\\)⁠. Ändå är de tre olika ämnen, eftersom atomerna sitter ihop på olika sätt. De är *isomerer|isomer*, som du mötte i delkapitlet om kolväten. Glukos och galaktos bildar en sexring, men i galaktos pekar en OH-grupp åt ett annat håll. Fruktos bildar en femring av fyra kolatomer och en syreatom.' },
        { typ: 'text', text: 'Monosackariderna är vita, fasta ämnen som smakar sött och löser sig bra i vatten. De många OH-grupperna gör att molekylerna dras till vattenmolekylerna. Fruktos är den sötaste och finns i frukt och honung. Glukos finns i frukt och i blodet. Galaktos finns sällan fritt i naturen, utan som en del av mjölksockret.' },
        // [BILD K2: befintlig k6-m2, Tre sockerringar. Ändras: bildtexten ”Glukos, fruktos och galaktos är isomerer — samma molekylformel, olika struktur.” → Bildtext Standard: ”Glukos, fruktos och galaktos är isomerer: samma summaformel, olika struktur.” Bildtext Enkel: ”Samma atomer i alla tre. Ändå är det tre olika ämnen.” Alt oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-m2.svg', bredd: 680, hojd: 356, beskrivning: 'Tre sockerringar. Glukos och galaktos som sexhörningar, fruktos som femhörning. Under alla tre står samma formel C₆H₁₂O₆.', bildtext: 'Glukos, fruktos och galaktos är isomerer: samma summaformel, olika struktur.' }
      ]
    },
    {
      id: 'disackarider', titel: 'Disackarider är två sockerarter som sitter ihop',
      block: [
        { typ: 'rubrik', text: 'En vattenmolekyl lämnar när ringarna kopplas ihop' },
        { typ: 'text', text: 'Två monosackarider kan kopplas ihop till en större molekyl. Det sker i tre steg:' },
        { typ: 'numrerad', punkter: [
          'Från den ena ringen lämnar en OH-grupp.',
          'Från den andra ringen lämnar en väteatom.',
          'OH och H bildar tillsammans en vattenmolekyl, \\(\\ce{H2O}\\)⁠.'
        ] },
        // [BILD K3: befintlig k6-m3, Två glukosringar kopplas ihop, steg 1–2 (k6-m3 delad i två, 12 px-regeln). Bildtext Standard: ”Den ena ringen lämnar OH och den andra lämnar H. Tillsammans blir de en vattenmolekyl.” Bildtext Enkel: ”Följ de gula delarna. De blir en vattenmolekyl, och ringarna sitter ihop.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-m3.svg', bredd: 660, hojd: 526, beskrivning: 'Två glukosringar kopplas ihop, steg 1 och 2. Först är en OH-grupp i den ena ringen och en väteatom i den andra markerade, sedan bildar de en vattenmolekyl som lämnar.', bildtext: 'Den ena ringen lämnar OH och den andra lämnar H. Tillsammans blir de en vattenmolekyl.' },
        { typ: 'text', text: 'Där vattnet har lämnat binds ringarna ihop via en syreatom. Den nya bindningen kallas *glykosidbindning*. Du känner igen mönstret från förestringen i delkapitlet om organiska syror och estrar. Också där kopplades två molekyler ihop medan en vattenmolekyl lämnade. Reaktioner av det slaget kallas *kondensationsreaktioner|kondensationsreaktion*.' },
        // [BILD K8: ny k6-m3b, Två glukosringar kopplas ihop, steg 3 (k6-m3 delad i två, 12 px-regeln). Bildtext Standard: ”Samma slags reaktion som förestringen: två molekyler kopplas ihop, och en vattenmolekyl lämnar.” (flyttad från K3)]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-m3b.svg', bredd: 520, hojd: 336, beskrivning: 'Två glukosringar kopplas ihop, steg 3. Ringarna sitter ihop med en glykosidbindning via en syreatom. Under står maltos med sin formel och ordreaktionen två monosackarider ger en disackarid och vatten.', bildtext: 'Samma slags reaktion som förestringen: två molekyler kopplas ihop, och en vattenmolekyl lämnar.' },
        { typ: 'rubrik', text: 'Sackaros, laktos och maltos är de vanligaste disackariderna' },
        { typ: 'text', text: 'Om två monosackarider sätts ihop bildas en disackarid. De tre vanligaste har alla summaformeln \\(\\ce{C12H22O11}\\)⁠:' },
        { typ: 'punkter', punkter: [
          '*Sackaros* är vanligt strösocker. Det består av glukos och fruktos och utvinns ur sockerbetor och sockerrör.',
          '*Laktos* är mjölksocker. Det består av glukos och galaktos. Mjölk innehåller omkring fem procent laktos.',
          '*Maltos* är maltsocker. Det består av två glukosmolekyler och bildas när stärkelse bryts ner, till exempel när säd gror.'
        ] },
        { typ: 'text', text: 'Disackariderna smakar sött och löser sig i vatten, precis som monosackariderna. Laktos och maltos smakar mindre sött än sackaros.' },
        { typ: 'rubrik', text: 'Bindningen kan brytas igen' },
        { typ: 'text', text: 'En glykosidbindning kan också brytas. Då används en vattenmolekyl för att dela disackariden i två monosackarider. Reaktionen kallas *hydrolys*. Hydrolysen är kondensationens motsats: kondensationen bildar vatten, och hydrolysen förbrukar vatten.' },
        { typ: 'text', text: 'I kroppen sker hydrolysen med hjälp av *enzymer|enzym*, som du läser mer om i text D. Enzymet laktas bryter ner laktos till glukos och galaktos. Den som bildar för lite laktas får svårt att bryta ner mjölksockret och kan få ont i magen av mjölk. Det kallas laktosintolerans.' }
      ]
    },
    {
      id: 'polysackarider', titel: 'Stärkelse och cellulosa är kedjor av glukos',
      block: [
        { typ: 'rubrik', text: 'Båda är polymerer av glukos' },
        { typ: 'text', text: 'Glukosmolekyler kan kopplas ihop med glykosidbindningar till mycket långa kedjor. En sådan stor molekyl kallas en *polymer*, och byggstenarna kallas *monomerer|monomer*, som hos plasterna i delkapitlet om kolväten. De två vanligaste polysackariderna, *stärkelse* och *cellulosa*, är båda polymerer av glukos. En enda molekyl kan innehålla tusentals glukosenheter. Polysackarider smakar inte sött och löser sig dåligt eller inte alls i vatten.' },
        { typ: 'rubrik', text: 'Ringarna är vända på olika sätt' },
        { typ: 'text', text: 'Stärkelse och cellulosa är byggda av samma byggsten. Ändå är de helt olika ämnen. Skillnaden ligger i hur glukosenheterna är kopplade. I stärkelse är alla ringarna vända åt samma håll, och kedjan böjer sig. I cellulosa är varannan ring vriden ett halvt varv, och kedjan blir rak. Raka kedjor kan ligga tätt intill varandra och hålla ihop i buntar. Buntarna bildar fibrer, och därför är cellulosa starkt.' },
        // [BILD K4: befintlig k6-m4, Stärkelse och cellulosa. Ändras: bildtexten ”Samma byggsten i båda. Titta på hur ringarna är vända.” → Bildtext Standard: ”Samma byggsten i båda. I cellulosan är varannan ring vriden, och kedjan blir rak.” Bildtext Enkel: ”Stärkelse och cellulosa är byggda av glukos. Ringarna är vända på olika sätt.” Alt oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-m4.svg', bredd: 700, hojd: 554, beskrivning: 'Två kedjor av fyra sockerringar. I den övre är alla ringar vända åt samma håll. I den nedre är varannan ring vänd ett halvt varv, och kedjan blir rakare.', bildtext: 'Samma byggsten i båda. I cellulosan är varannan ring vriden, och kedjan blir rak.' },
        { typ: 'rubrik', text: 'Växterna lagrar energi och bygger med polysackariderna' },
        { typ: 'text', text: 'Som du läste i texten om fotosyntes och cellandning gör växten om en del av glukosen till stärkelse och cellulosa. Stärkelsen är växtens energiförråd. Den lagras i till exempel potatis, säd och bönor och används när växten behöver energi. Cellulosan bygger upp cellväggarna och ger växten dess styrka. Trä består till ungefär hälften av cellulosa.' },
        { typ: 'text', text: 'Djur lagrar inte stärkelse. I stället lagrar de glukos som *glykogen*, en polysackarid som liknar stärkelse men har ännu fler förgreningar. Hos människan finns glykogenet i levern och musklerna.' },
        { typ: 'rubrik', text: 'Människan använder stärkelse och cellulosa' },
        { typ: 'text', text: 'Stärkelse är den största delen av kolhydraterna i bröd, pasta, ris och potatis. Stärkelse används också för att göra såser och krämer tjocka, och i klister, till exempel tapetklister. Cellulosa använder vi som trä, och papper tillverkas av cellulosafibrer från trä. Bomull är nästan ren cellulosa.' },
        { typ: 'rubrik', text: 'Jod påvisar stärkelse' },
        { typ: 'text', text: 'Det finns ett enkelt sätt att undersöka om något innehåller stärkelse. Man droppar lite jodlösning på det. Jodlösningen är brungul, men där den möter stärkelse blir färgen blåsvart. Socker, som glukos och sackaros, ger ingen färgförändring. Jodlösningen är alltså ett reagens för stärkelse, som du läste om i Materia.' },
        // [BILD K5: ny k6-a1, Jod påvisar stärkelse. AI-foto: tre små skålar på ett vitt underlag med några droppar brungul jodlösning i var och en. I den första en skiva rå potatis som har blivit blåsvart där jodlösningen träffat. I den andra en bit vitt bröd, också blåsvart. I den tredje några sockerbitar där droppen är kvar brungul. Inga etiketter med text. Alt: ”Jodlösning på potatis och bröd har blivit blåsvart. På sockerbitarna är jodlösningen brungul.” Bildtext Standard: ”Potatis och bröd innehåller stärkelse och färgas blåsvarta. Sockret ger ingen färg.” Bildtext Enkel: ”Blåsvart betyder stärkelse.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-a1.webp', bredd: 1536, hojd: 1024, beskrivning: 'Jodlösning på potatis och bröd har blivit blåsvart. På sockerbitarna är jodlösningen brungul.', bildtext: 'Potatis och bröd innehåller stärkelse och färgas blåsvarta. Sockret ger ingen färg.' }
      ]
    },
    {
      id: 'maten', titel: 'Kroppen bryter ner kolhydraterna i maten',
      block: [
        { typ: 'rubrik', text: 'Stärkelse blir glukos i två steg' },
        { typ: 'text', text: 'Stärkelsen i maten är för stora molekyler för att tas upp i blodet. Den måste först brytas ner till glukos. Det sker genom hydrolys, i två steg. Redan i munnen börjar enzymet amylas i saliven bryta glykosidbindningarna i stärkelsen, så att maltos bildas. I tunntarmen fortsätter nedbrytningen, och maltosen bryts ner till glukos. Disackariderna sackaros och laktos bryts på samma sätt ner till sina monosackarider. Först som monosackarider kan sockret tas upp i blodet och föras till kroppens celler, där cellandningen frigör energin. Hur enzymerna gör det möjligt läser du om i text D.' },
        // [BILD K6: ny k6-a2, Stärkelse bryts ner. Förebild SpK s. 194 och PK s. 131. Modell. Överst en stärkelsekedja av sex glukosringar ritade som sexhörningar. Pil nedåt märkt ”amylas, vatten”. I mitten tre maltosmolekyler (två ringar var). Pil nedåt märkt ”enzym, vatten”. Nederst sex fria glukosringar. Vid varje bruten bindning en liten vattenmolekyl som förbrukas, i signaturfärg. Alt: ”En stärkelsekedja av sex glukosringar bryts först till tre maltosmolekyler och sedan till sex glukosmolekyler. Vid varje steg används vatten.” Bildtext Standard: ”Stärkelse bryts ner till maltos och sedan till glukos. Varje bindning bryts med en vattenmolekyl.” Bildtext Enkel: ”Från lång kedja till enskilda glukosmolekyler.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-a2.svg', bredd: 660, hojd: 440, beskrivning: 'En stärkelsekedja av sex glukosringar bryts först till tre maltosmolekyler och sedan till sex glukosmolekyler. Vid varje steg används vatten.', bildtext: 'Stärkelse bryts ner till maltos och sedan till glukos. Varje bindning bryts med en vattenmolekyl.' },
        { typ: 'rubrik', text: 'Snabba och långsamma kolhydrater' },
        { typ: 'text', text: 'Socker i form av mono- och disackarider kallas ibland snabba kolhydrater. De behöver inte brytas ner, eller bara i ett steg, och glukosen når blodet snabbt. Blodsockret stiger då fort och sjunker sedan igen. Stärkelse kallas långsamma kolhydrater, eftersom de långa kedjorna måste brytas ner bit för bit. Glukosen når då blodet jämnare och under längre tid. Stärkelse i fullkornsbröd och bönor bryts ner långsammare än stärkelse i vitt bröd, eftersom fibrerna i fullkornet gör det svårare för enzymerna att komma åt stärkelsen.' },
        { typ: 'rubrik', text: 'Cellulosa blir kostfiber' },
        { typ: 'text', text: 'Människan har inget enzym som kan bryta glykosidbindningarna i cellulosa. Amylas passar bara bindningarna i stärkelse, eftersom ringarna där är vända på ett annat sätt. Därför kan du få energi ur potatis men inte ur papper, fast båda är kedjor av glukos. Cellulosan i grönsaker, frukt och fullkorn passerar i stället tarmen utan att brytas ner och kallas *kostfiber*. Fibrerna gör att maten mättar längre och hjälper tarmen att arbeta.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Kolhydrater består av kol, väte och syre. De delas in i monosackarider (en sockermolekyl), disackarider (två) och polysackarider (många).',
          'Glukos, fruktos och galaktos är monosackarider med samma summaformel, \\(\\ce{C6H12O6}\\)⁠. De är isomerer.',
          'Två monosackarider kopplas ihop med en glykosidbindning, och en vattenmolekyl lämnar. Sackaros, laktos och maltos är disackarider. Vid hydrolys bryts bindningen med hjälp av vatten.',
          'Stärkelse och cellulosa är polymerer av glukos. Stärkelse är växternas energiförråd, och cellulosa bygger upp cellväggarna. Djur lagrar glukos som glykogen.',
          'Jodlösning färgar stärkelse blåsvart.',
          'I kroppen bryts stärkelse ner till glukos. Socker ger snabbare stigning av blodsockret än stärkelse. Cellulosa kan människan inte bryta ner, och den blir kostfiber.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
