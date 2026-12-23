/* 📗 ENKEL – ur doc/leveranser/livets-molekyler/Kap2-D6-A-Kolhydrater-alla-nivaer-v3.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Socker, stärkelse och papper är kolhydrater' },
        { typ: 'text', text: 'Strösocker, potatis och papper ser helt olika ut. Ändå består alla tre av *kolhydrater|kolhydrat*. Kolhydraterna bildas i växterna, av glukosen från fotosyntesen. De är den viktigaste energikällan i maten, och de bygger upp växternas väggar. Alla kolhydrater är byggda av små sockermolekyler. Det som skiljer dem åt är hur många sockermolekyler som sitter ihop.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad *monosackarider|monosackarid*, *disackarider|disackarid* och *polysackarider|polysackarid* är',
          'hur sockermolekyler sätts ihop och tas isär',
          'hur stärkelse och cellulosa används, och hur man ser om något innehåller stärkelse',
          'vad som händer med kolhydraterna när du äter, och vad snabba och långsamma kolhydrater är'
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
        { typ: 'text', text: 'Kolhydrater består av tre atomslag: kol, väte och syre. De delas in i tre grupper efter hur stora molekylerna är:' },
        { typ: 'punkter', punkter: [
          'En monosackarid är en enda sockermolekyl. Mono betyder en.',
          'En disackarid är två sockermolekyler som sitter ihop. Di betyder två.',
          'En polysackarid är många sockermolekyler i en lång kedja. Poly betyder många.'
        ] },
        { typ: 'rubrik', text: 'Glukos är en ring av kol och syre' },
        { typ: 'text', text: 'Den vanligaste monosackariden heter *glukos*. Den kallas också druvsocker. Formeln är \\(\\ce{C6H12O6}\\)⁠. Det betyder sex kolatomer, tolv väteatomer och sex syreatomer. Det är dubbelt så många väteatomer som syreatomer, precis som i vatten, \\(\\ce{H2O}\\)⁠. Därför fick ämnena namnet kolhydrat, som betyder ungefär ”kol och vatten”. Men det sitter inget vatten i glukosen. Formeln räknar bara atomerna.' },
        { typ: 'text', text: 'Glukosens sex kolatomer ligger sällan på en rad. Kedjan böjer sig och sluter sig till en ring. I ringen sitter fem kolatomer och en syreatom. Den sjätte kolatomen sitter utanför ringen.' },
        { typ: 'text', text: 'En formel med alla atomer utritade blir svår att läsa. Därför ritas sockerringen som en sexhörning. Ett av hörnen är syreatomen, och de andra hörnen är kolatomer. Från kolatomerna sticker OH-grupper ut. Väteatomerna som sitter på kol ritas inte alls. Det som syns är det viktigaste: ringens form och var grupperna sitter.' },
        // [BILD K1: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-m1.svg', bredd: 680, hojd: 419, beskrivning: 'Glukos ritad på två sätt. Till vänster fullständigt med alla atomer, till höger förenklat som en sexhörning där ett hörn är en röd syreatom och OH-grupper sticker ut.', bildtext: 'Samma molekyl två gånger. Den högra är lättare att läsa.' },
        { typ: 'rubrik', text: 'Glukos, fruktos och galaktos har samma formel' },
        { typ: 'text', text: 'Två andra monosackarider heter *fruktos* och *galaktos*. Fruktos kallas också fruktsocker. Båda har formeln \\(\\ce{C6H12O6}\\)⁠, precis som glukos. Ändå är det tre olika ämnen, eftersom atomerna sitter ihop på olika sätt. Ämnen med samma formel men olika uppbyggnad kallas *isomerer|isomer*. Du mötte ordet i delkapitlet om kolväten. Glukos och galaktos ritas som sexhörningar, men en OH-grupp pekar åt olika håll. Fruktos ritas som en femhörning.' },
        { typ: 'text', text: 'Alla tre är vita, fasta ämnen som smakar sött och löser sig lätt i vatten. Fruktos är sötast och finns i frukt och honung. Glukos finns i frukt och i ditt blod. Galaktos finns nästan bara som en del av mjölksockret.' },
        // [BILD K2: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-m2.svg', bredd: 680, hojd: 356, beskrivning: 'Tre sockerringar. Glukos och galaktos som sexhörningar, fruktos som femhörning. Under alla tre står samma formel C₆H₁₂O₆.', bildtext: 'Samma atomer i alla tre. Ändå är det tre olika ämnen.' }
      ]
    },
    {
      id: 'disackarider', titel: 'Disackarider är två sockerarter som sitter ihop',
      block: [
        { typ: 'rubrik', text: 'En vattenmolekyl lämnar när ringarna kopplas ihop' },
        { typ: 'text', text: 'Två sockerringar kan kopplas ihop. Det går till så här:' },
        { typ: 'numrerad', punkter: [
          'Från den ena ringen lämnar en OH-grupp.',
          'Från den andra ringen lämnar en väteatom.',
          'OH och H blir tillsammans en vattenmolekyl, \\(\\ce{H2O}\\)⁠.'
        ] },
        // [BILD K3: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-m3.svg', bredd: 660, hojd: 526, beskrivning: 'Två glukosringar kopplas ihop, steg 1 och 2. Först är en OH-grupp i den ena ringen och en väteatom i den andra markerade, sedan bildar de en vattenmolekyl som lämnar.', bildtext: 'Följ de gula delarna. De blir en vattenmolekyl, och ringarna sitter ihop.' },
        { typ: 'text', text: 'Där vattnet lämnade sitter nu ringarna ihop. Den nya bindningen kallas *glykosidbindning*. Samma sak hände när estrar bildades i delkapitlet om organiska syror och estrar. Två molekyler kopplas ihop, och en vattenmolekyl lämnar. Sådana reaktioner kallas *kondensationsreaktioner|kondensationsreaktion*.' },
        // [BILD K8: ny k6-m3b, Steg 3. Som i Standard. Bildtext Enkel: ”Ringarna sitter ihop via en syreatom. Bindningen mellan dem är glykosidbindningen.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-m3b.svg', bredd: 520, hojd: 336, beskrivning: 'Två glukosringar kopplas ihop, steg 3. Ringarna sitter ihop med en glykosidbindning via en syreatom. Under står maltos med sin formel och ordreaktionen två monosackarider ger en disackarid och vatten.', bildtext: 'Ringarna sitter ihop via en syreatom. Bindningen mellan dem är glykosidbindningen.' },
        { typ: 'rubrik', text: 'Sackaros, laktos och maltos är de vanligaste disackariderna' },
        { typ: 'text', text: 'När två monosackarider sitter ihop kallas molekylen en disackarid. De tre vanligaste är:' },
        { typ: 'punkter', punkter: [
          '*Sackaros*, vanligt strösocker. Den består av glukos och fruktos. Vi får den från sockerbetor och sockerrör.',
          '*Laktos*, mjölksocker. Den består av glukos och galaktos och finns i mjölk.',
          '*Maltos*, maltsocker. Den består av två glukosmolekyler. Den bildas när stärkelse bryts ner.'
        ] },
        { typ: 'text', text: 'Disackariderna smakar sött och löser sig i vatten. Laktos och maltos smakar mindre sött än strösocker.' },
        { typ: 'rubrik', text: 'Bindningen kan brytas igen' },
        { typ: 'text', text: 'En glykosidbindning kan också brytas. Då används en vattenmolekyl för att dela molekylen i två. Den reaktionen kallas *hydrolys*. Kondensationen bildar vatten, och hydrolysen förbrukar vatten. Det är samma bindning, som byggs eller bryts.' },
        { typ: 'text', text: 'I kroppen sker hydrolysen med hjälp av *enzymer|enzym*. Du läser mer om enzymer i text D. Ett enzym som heter laktas bryter ner mjölksocker till glukos och galaktos. Den som har för lite laktas kan få ont i magen av mjölk. Det kallas laktosintolerans.' }
      ]
    },
    {
      id: 'polysackarider', titel: 'Stärkelse och cellulosa är kedjor av glukos',
      block: [
        { typ: 'rubrik', text: 'Båda är långa kedjor av glukos' },
        { typ: 'text', text: 'Glukosmolekyler kan kopplas ihop till mycket långa kedjor. En sådan stor molekyl kallas en *polymer*. Byggstenarna kallas *monomerer|monomer*. Du känner igen orden från plasterna i delkapitlet om kolväten. De två vanligaste polysackariderna heter *stärkelse* och *cellulosa*. Båda är kedjor av glukos, ofta med tusentals glukosmolekyler i varje kedja. De smakar inte sött och löser sig dåligt i vatten.' },
        { typ: 'rubrik', text: 'Ringarna är vända på olika sätt' },
        { typ: 'text', text: 'Stärkelse och cellulosa är alltså byggda av samma byggsten. Ändå är de helt olika. Skillnaden är hur ringarna sitter i kedjan. I stärkelse är alla ringarna vända åt samma håll, och kedjan blir böjd. I cellulosa är varannan ring vriden ett halvt varv, och kedjan blir rak. Raka kedjor kan ligga tätt intill varandra, och de håller ihop i buntar. Buntarna blir till fibrer. Därför är cellulosa starkt.' },
        // [BILD K4: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-m4.svg', bredd: 700, hojd: 554, beskrivning: 'Två kedjor av fyra sockerringar. I den övre är alla ringar vända åt samma håll. I den nedre är varannan ring vänd ett halvt varv, och kedjan blir rakare.', bildtext: 'Stärkelse och cellulosa är byggda av glukos. Ringarna är vända på olika sätt.' },
        { typ: 'rubrik', text: 'Växterna lagrar energi och bygger med polysackariderna' },
        { typ: 'text', text: 'I texten om fotosyntes och cellandning läste du att växten gör om glukos till stärkelse och cellulosa. Stärkelsen är växtens förråd av energi. Den finns i potatis, säd och bönor. Cellulosan bygger upp växtens cellväggar och gör växten stark. Trä är till ungefär hälften cellulosa.' },
        { typ: 'text', text: 'Djur lagrar inte stärkelse. De lagrar glukos som *glykogen*, som liknar stärkelse. Din kropp har glykogen i levern och i musklerna.' },
        { typ: 'rubrik', text: 'Människan använder stärkelse och cellulosa' },
        { typ: 'text', text: 'Bröd, pasta, ris och potatis innehåller mycket stärkelse. Stärkelse används också för att göra såser tjocka och i tapetklister. Cellulosa använder vi som trä. Papper görs av cellulosafibrer från trä, och bomull är nästan ren cellulosa.' },
        { typ: 'rubrik', text: 'Jod påvisar stärkelse' },
        { typ: 'text', text: 'Du kan själv se om något innehåller stärkelse. Droppa lite jodlösning på det. Jodlösningen är brungul. Där den träffar stärkelse blir den blåsvart. Socker ger ingen färg. Jodlösningen är alltså ett reagens för stärkelse. Reagens läste du om i Materia.' },
        // [BILD K5: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-a1.webp', bredd: 1536, hojd: 1024, beskrivning: 'Jodlösning på potatis och bröd har blivit blåsvart. På sockerbitarna är jodlösningen brungul.', bildtext: 'Blåsvart betyder stärkelse.' }
      ]
    },
    {
      id: 'maten', titel: 'Kroppen bryter ner kolhydraterna i maten',
      block: [
        { typ: 'rubrik', text: 'Stärkelse blir glukos i två steg' },
        { typ: 'text', text: 'Stärkelsemolekylerna i maten är för stora för att komma ut i blodet. De måste först delas upp i glukos. Det sker med hydrolys, i två steg:' },
        { typ: 'numrerad', punkter: [
          'I munnen börjar ett enzym i saliven, amylas, att klippa stärkelsekedjan. Då bildas maltos.',
          'I tunntarmen delas maltosen upp i glukos.'
        ] },
        { typ: 'text', text: 'Strösocker och mjölksocker delas på samma sätt upp i sina monosackarider. Först när sockret är monosackarider kan det tas upp i blodet. Blodet för glukosen till cellerna, där cellandningen frigör energin. I text D läser du hur enzymerna gör det möjligt.' },
        // [BILD K6: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-a2.svg', bredd: 660, hojd: 440, beskrivning: 'En stärkelsekedja av sex glukosringar bryts först till tre maltosmolekyler och sedan till sex glukosmolekyler. Vid varje steg används vatten.', bildtext: 'Från lång kedja till enskilda glukosmolekyler.' },
        { typ: 'rubrik', text: 'Snabba och långsamma kolhydrater' },
        { typ: 'text', text: 'Socker kallas ibland snabba kolhydrater. Sockret behöver inte delas upp så mycket, och glukosen når blodet fort. Då stiger blodsockret snabbt och sjunker sedan igen. Stärkelse kallas långsamma kolhydrater. Den långa kedjan måste delas upp bit för bit, och glukosen kommer ut i blodet jämnare och under längre tid. Fullkornsbröd och bönor bryts ner ännu långsammare, eftersom fibrerna gör det svårare för enzymerna att komma åt stärkelsen.' },
        { typ: 'rubrik', text: 'Cellulosa blir kostfiber' },
        { typ: 'text', text: 'Människan har inget enzym som kan bryta bindningarna i cellulosa. Amylas passar bara stärkelsens bindningar, där ringarna är vända på ett annat sätt. Därför får du energi av potatis men inte av papper, fast båda är kedjor av glukos. Cellulosan i grönsaker, frukt och fullkorn går genom tarmen utan att brytas ner. Den kallas *kostfiber*. Fibrerna gör att maten mättar längre och hjälper tarmen att arbeta.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: alla kolhydrater är byggda av sockermolekyler. En sockermolekyl är en monosackarid, två är en disackarid, och många i en lång kedja är en polysackarid. Kroppen bryter ner stärkelse till glukos, men cellulosa kan den inte bryta ner.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Kolhydrater består av kol, väte och syre. Det finns monosackarider, disackarider och polysackarider.',
          'Glukos, fruktos och galaktos är monosackarider. De har samma formel, \\(\\ce{C6H12O6}\\)⁠, och är isomerer.',
          'Två monosackarider kopplas ihop med en glykosidbindning, och en vattenmolekyl lämnar. Sackaros, laktos och maltos är disackarider. Vid hydrolys bryts bindningen med vatten.',
          'Stärkelse och cellulosa är långa kedjor av glukos. Stärkelse är växtens förråd av energi, och cellulosa bygger upp växtens cellväggar. Djur lagrar glukos som glykogen.',
          'Jodlösning blir blåsvart när den träffar stärkelse.',
          'Kroppen bryter ner stärkelse till glukos. Socker höjer blodsockret snabbare än stärkelse. Cellulosa blir kostfiber.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
