/* 📗 ENKEL – ur doc/leveranser/alkoholer/Kap2-D4-A-Alkoholer-har-en-hydroxylgrupp-alla-nivaer-v3.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En väteatom byts mot en grupp med syre' },
        { typ: 'text', text: 'I delkapitlet om kolväten handlade det om ämnen med bara kol och väte. Nu kommer en ny grupp: *alkoholer|alkohol*. En alkohol har också en kolkedja. Skillnaden är att en väteatom har bytts mot en liten grupp som innehåller syre. Det låter som en liten ändring, men den gör stor skillnad. Här möter du också ett viktigt begrepp: *funktionell grupp*.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur en alkohol är byggd, och vad en *hydroxylgrupp* är',
          'hur alkoholerna får sina namn',
          'varför alkoholer kokar vid högre temperatur än kolväten och hur de löser sig i vatten'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'hydroxylgrupp', titel: 'En alkohol har en OH-grupp i stället för en väteatom',
      block: [
        { typ: 'rubrik', text: 'Ett atomslag till' },
        { typ: 'text', text: 'Kolvätena innehåller två atomslag: kol och väte. Alkoholer innehåller tre: kol, väte och syre. Det är syret som är det nya, och det är syret som gör att alkoholer beter sig annorlunda än kolväten.' },
        { typ: 'rubrik', text: 'De två enklaste alkoholerna' },
        { typ: 'text', text: 'Den enklaste alkoholen heter *metanol* och har formeln \\(\\ce{CH3OH}\\)⁠. Nästa heter *etanol* och har formeln \\(\\ce{C2H5OH}\\)⁠.' },
        { typ: 'text', text: 'Jämför med kolvätena du redan känner. Metan är \\(\\ce{CH4}\\)⁠. Etan är \\(\\ce{C2H6}\\)⁠. Kolkedjan finns alltså kvar. Det som har ändrats är att en väteatom har bytts mot en grupp med en syreatom och en väteatom.' },
        { typ: 'rubrik', text: 'Gruppen heter hydroxylgrupp' },
        { typ: 'text', text: 'Gruppen –OH kallas *hydroxylgrupp* (OH-grupp).' },
        { typ: 'text', text: 'Ta metan, \\(\\ce{CH4}\\)⁠. Byt ut en av de fyra väteatomerna mot en OH-grupp. Nu har du \\(\\ce{CH3OH}\\)⁠, och ämnet är inte längre metan utan metanol. Gör samma sak med etan, \\(\\ce{C2H6}\\)⁠, och du får \\(\\ce{C2H5OH}\\)⁠, alltså etanol. Du kan tänka på en alkohol som två delar som sitter ihop: en *kolvätedel* och en hydroxylgrupp.' },
        // [BILD K1: befintlig k4-k1, En väteatom byts mot en OH-grupp. Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k4-k1.svg', bredd: 760, hojd: 253, beskrivning: 'Till vänster metan med fyra väteatomer, varav en är markerad. Till höger metanol, där den markerade väteatomen ersatts av en OH-grupp med syreatomen i rött.', bildtext: 'En enda väteatom byts ut — och ämnet blir något helt annat.' },
        { typ: 'rubrik', text: 'Hydroxylgrupp är inte samma sak som hydroxidjon' },
        { typ: 'text', text: 'I delkapitlet om joner och kemiska bindningar mötte du hydroxidjonen, \\(\\ce{OH-}\\)⁠. Den har en negativ laddning. Hydroxylgruppen i en alkohol skrivs också OH, men den har ingen laddning. Den sitter fast i molekylen och är en del av den. Samma bokstäver, två olika saker.' },
        { typ: 'rubrik', text: 'Det är gruppen som bestämmer' },
        { typ: 'text', text: 'Hydroxylgruppen är alkoholernas *funktionella grupp|funktionell grupp*. En funktionell grupp är en grupp atomer som ger ämnet många av dess egenskaper.' },
        { typ: 'text', text: 'Jämför metan och metanol. Båda har bara en kolatom. Ändå är metan en gas som knappt löser sig i vatten, medan metanol är en vätska som blandar sig med vatten hur som helst. Jämför sedan metanol och etanol. De har olika långa kolkedjor. Ändå liknar de varandra mycket, eftersom båda har en hydroxylgrupp. Det är alltså inte bara kolkedjan som bestämmer. Gruppen har minst lika stor betydelse.' },
        { typ: 'rubrik', text: 'Alkoholerna liknar varandra' },
        { typ: 'text', text: 'De första alkoholerna är färglösa vätskor. De brinner lätt, med en låga som nästan inte syns. De flesta är giftiga. Etanol finns i vin och öl, men den är också giftig om man får i sig mycket.' }
      ]
    },
    {
      id: 'serien', titel: 'Alkoholerna bildar en serie precis som alkanerna',
      block: [
        { typ: 'rubrik', text: 'Namnet slutar på -⁠ol' },
        { typ: 'text', text: 'Alkoholerna kan ställas upp i en serie, precis som alkanerna. Namnet är lätt att komma ihåg, eftersom det bygger på alkanen. Metan blir metanol. Etan blir etanol. Propan blir propanol. Butan blir butanol.' },
        { typ: 'text', text: 'Början av namnet visar hur många kolatomer det finns. Slutet, -⁠ol, visar att det finns en hydroxylgrupp. Du känner igen systemet. Ändelsen -⁠an betyder alkan, -⁠en betyder alken, och -⁠ol betyder alkohol.' },
        // [BILD K2: befintlig k4-k2, Alkanerna och alkoholerna. Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k4-k2.svg', bredd: 640, hojd: 263, beskrivning: 'En tabell med de fyra första alkanerna till vänster och motsvarande alkoholer till höger. I alkoholnamnen är ändelsen -ol markerad och i formlerna är OH-gruppen markerad i rött.', bildtext: 'Varje alkan har en alkohol som motsvarighet. Namnet är detsamma plus -⁠ol.' },
        { typ: 'rubrik', text: 'Serien växer som alkanserien' },
        { typ: 'text', text: 'För varje steg i serien tillkommer en kolatom och två väteatomer, precis som hos alkanerna. Regeln kan skrivas:' },
        { typ: 'text', text: '\\[\\mathrm{C}_{n}\\mathrm{H}_{2n+1}\\mathrm{O}\\mathrm{H}\\]' },
        { typ: 'text', text: 'Här är n antalet kolatomer. Har alkoholen tre kolatomer blir det \\(\\ce{C3H7OH}\\)⁠, alltså propanol.' },
        { typ: 'rubrik', text: 'Samma alkohol kan skrivas på flera sätt' },
        { typ: 'text', text: 'Du har mött summaformeln och strukturformeln. För alkoholer används ofta ett tredje sätt, som ligger mitt emellan. Ta etanol.' },
        { typ: 'text', text: '\\(\\ce{C2H6O}\\) är summaformeln. Den räknar bara atomerna: två kolatomer, sex väteatomer och en syreatom. Men den visar inte att det finns en hydroxylgrupp.' },
        { typ: 'text', text: '\\(\\ce{C2H5OH}\\) är den *kondenserade formeln|kondenserad formel*. Den skriver OH-gruppen för sig. Nu syns det att molekylen har en kolvätedel och en OH-grupp.' },
        { typ: 'text', text: 'Strukturformeln visar alla atomer och alla bindningar.' },
        // [BILD K3: befintlig k4-k3, Etanol skriven på olika sätt. Ändras som i Standard. Bildtext Enkel som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/k4-k3.svg', bredd: 780, hojd: 327, beskrivning: 'Etanol visad på tre sätt: summaformeln C₂H₆O, den kondenserade formeln C₂H₅OH, och längst ner den fullständiga strukturformeln utritad med alla atomer.', bildtext: 'Summaformeln räknar atomerna, den kondenserade formeln visar gruppen, och strukturformeln visar allt.' },
        { typ: 'text', text: 'Alla tre är samma molekyl. Skillnaden är hur mycket de visar.' },
        { typ: 'rubrik', text: 'OH-gruppen kan sitta på olika ställen' },
        { typ: 'text', text: 'Alkoholer kan vara isomerer, precis som kolväten. Tänk dig tre kolatomer på rad. OH-gruppen kan sitta på den första kolatomen eller på den i mitten. Det ger två olika ämnen med samma summaformel. De heter 1-⁠propanol och 2-⁠propanol. Siffran visar var OH-gruppen sitter, på samma sätt som siffran i 1-⁠buten visar var dubbelbindningen sitter.' }
      ]
    },
    {
      id: 'egenskaper', titel: 'Hydroxylgruppen och kolvätedelen styr egenskaperna',
      block: [
        { typ: 'rubrik', text: 'Skillnaden i kokpunkt är stor' },
        { typ: 'text', text: 'Metan kokar vid ungefär −162 °C. Metanol kokar vid 65 °C. Etan kokar vid ungefär −89 °C. Etanol kokar vid 78 °C.' },
        { typ: 'text', text: 'Skillnaden i det första paret är mer än tvåhundra grader, och molekylerna har nästan lika många atomer. Förklaringen kan alltså inte vara att alkoholmolekylerna är större. Det måste vara hydroxylgruppen.' },
        { typ: 'rubrik', text: 'Hydroxylgruppen gör att molekylerna håller ihop hårdare' },
        { typ: 'text', text: 'När en vätska kokar får molekylerna så mycket energi att de slits loss från varandra och blir gas. Håller de fast vid varandra hårt behövs hög temperatur.' },
        { typ: 'text', text: 'I ett kolväte är attraktionen mellan molekylerna svag. I en alkohol är den mycket starkare, och det beror på syreatomen. Syret drar hårdare i elektronerna än vätet gör. Därför blir ena änden av OH-gruppen lite negativ och den andra lite positiv, som i en vattenmolekyl. Sådana grupper dras starkt till varandra. Alkoholmolekyler sitter alltså bättre fast vid sina grannar, och därför kokar de vid högre temperatur.' },
        // [BILD K4: befintlig k4-k4, Kokpunkter för alkaner och alkoholer. Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k4-k4.svg', bredd: 820, hojd: 373, beskrivning: 'Fyra stapelpar som jämför kokpunkten hos en alkan och motsvarande alkohol. Alla alkaner ligger under noll grader, alla alkoholer långt över.', bildtext: 'Alla alkanerna är gaser. Alla alkoholerna är vätskor. Skillnaden är en OH-grupp.' },
        { typ: 'rubrik', text: 'Etanol kokar högre än metanol' },
        { typ: 'text', text: 'Metanol och etanol har båda en OH-grupp, men etanol kokar vid högre temperatur. Det beror på kolvätedelen. Etanol har en kolatom mer, och längre molekyler dras starkare till varandra, precis som hos alkanerna. Därför går det att skilja metanol och etanol åt genom destillation.' },
        { typ: 'rubrik', text: 'Alkoholer löser sig i vatten' },
        { typ: 'text', text: 'Häll etanol i vatten. Det blir ingen gräns mellan dem, utan en enda blandning. Häll bensin i vatten. Då blir det två skikt.' },
        { typ: 'text', text: 'Det beror på regeln *lika löser lika*, som du mötte i delkapitlet om rena ämnen och blandningar. OH-gruppen är polär, som vatten, och vattenmolekylerna dras till den. Men alkoholen har också en kolvätedel, och den delen blandar sig inte med vatten. Hos metanol och etanol är kolvätedelen liten, och OH-gruppen bestämmer. Blir kolkedjan lång tar kolvätedelen över. Butanol löser sig bara lite i vatten, och pentanol nästan inte alls.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: en alkohol har en OH-grupp i stället för en väteatom, och OH-gruppen gör att alkoholen kokar vid högre temperatur och löser sig i vatten.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En alkohol har en OH-grupp i stället för en väteatom. Den innehåller kol, väte och syre.',
          'OH-gruppen kallas hydroxylgrupp. Den har ingen laddning.',
          'Alkoholernas namn slutar på -⁠ol: metanol, etanol, propanol, butanol.',
          'Alkoholer kokar vid högre temperatur än kolväten. Etanol kokar högre än metanol, eftersom kolkedjan är längre.',
          'Lika löser lika. Metanol och etanol blandar sig med vatten. Alkoholer med lång kolkedja gör det inte.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
