/* 📘 STANDARD – ur doc/leveranser/alkoholer/Kap2-D4-A-Alkoholer-har-en-hydroxylgrupp-alla-nivaer-v3.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En väteatom byts mot en grupp med syre' },
        { typ: 'text', text: 'I delkapitlet om kolväten arbetade du med ämnen som bara består av kol och väte. Nu kommer en ny grupp: *alkoholer|alkohol*. En alkohol har också en kolkedja som grund. Skillnaden är att en väteatom har bytts mot en grupp som innehåller syre. Den lilla förändringen får stor betydelse. Alkoholer får andra kokpunkter, annan löslighet och andra egenskaper än motsvarande kolväten. Här möter du också ett av den organiska kemins viktigaste begrepp: *funktionell grupp*.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur alkoholer är uppbyggda, och vad en *hydroxylgrupp* är',
          'hur alkoholerna får sina namn och bildar en serie',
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
        { typ: 'rubrik', text: 'Alkoholer innehåller tre atomslag' },
        { typ: 'text', text: 'Kolvätena innehåller bara kol och väte. Alkoholer innehåller tre atomslag: kol, väte och syre. Det är syreatomen som gör att alkoholer beter sig annorlunda.' },
        { typ: 'text', text: 'Den enklaste alkoholen är *metanol*, \\(\\ce{CH3OH}\\)⁠. Nästa är *etanol*, \\(\\ce{C2H5OH}\\)⁠. Jämför med metan, \\(\\ce{CH4}\\)⁠, och etan, \\(\\ce{C2H6}\\)⁠. Kolkedjan finns kvar. Det som har ändrats är att en väteatom har bytts mot en grupp med en syreatom och en väteatom.' },
        { typ: 'rubrik', text: 'Hydroxylgruppen sitter där en väteatom suttit' },
        { typ: 'text', text: 'Gruppen –OH kallas *hydroxylgrupp* (OH-grupp).' },
        { typ: 'text', text: 'Byter man ut en av metanets väteatomer mot en hydroxylgrupp får man \\(\\ce{CH3OH}\\)⁠. Ämnet är då inte längre metan utan metanol. Samma sak gäller etan: \\(\\ce{C2H6}\\) blir \\(\\ce{C2H5OH}\\)⁠, alltså etanol. En alkohol kan därför beskrivas som två delar: en *kolvätedel* och en hydroxylgrupp.' },
        // [BILD K1: befintlig k4-k1, En väteatom byts mot en OH-grupp. Alt och bildtexter oförändrade]
        { typ: 'figur', namn: 'bild', bild: 'img/k4-k1.svg', bredd: 760, hojd: 300, beskrivning: 'Till vänster metan med fyra väteatomer, varav en är markerad. Till höger metanol, där den markerade väteatomen ersatts av en OH-grupp med syreatomen i rött.', bildtext: 'Hydroxylgruppen ersätter en väteatom. Kolkedjan är oförändrad.' },
        { typ: 'text', text: 'Hydroxylgruppen skrivs OH, men den är inte samma sak som hydroxidjonen, \\(\\ce{OH-}\\)⁠, som du mötte bland de sammansatta jonerna i delkapitlet om joner och kemiska bindningar. Hydroxylgruppen är en del av en neutral molekyl och har ingen laddning.' },
        { typ: 'rubrik', text: 'Gruppen bestämmer egenskaperna' },
        { typ: 'text', text: 'Hydroxylgruppen är alkoholernas *funktionella grupp|funktionell grupp*, en grupp atomer som ger ämnet många av dess egenskaper.' },
        { typ: 'text', text: 'Jämför metan och metanol. Båda har en enda kolatom. Ändå är metan en gas som knappt löser sig i vatten, medan metanol är en vätska som blandar sig med vatten i alla förhållanden. Jämför sedan metanol och etanol. De har olika långa kolkedjor, men de liknar varandra betydligt mer, eftersom båda har en hydroxylgrupp. Det är alltså inte bara kolkedjan som bestämmer egenskaperna. Den funktionella gruppen har minst lika stor betydelse.' },
        { typ: 'rubrik', text: 'Alkoholerna liknar varandra' },
        { typ: 'text', text: 'De första alkoholerna är färglösa vätskor vid rumstemperatur. De är brandfarliga och brinner med en nästan osynlig låga, och de flesta är giftiga. Etanol är den alkohol som finns i vin och öl, men den är också giftig i större mängder.' }
      ]
    },
    {
      id: 'serien', titel: 'Alkoholerna bildar en serie precis som alkanerna',
      block: [
        { typ: 'rubrik', text: 'Namnet bildas med ändelsen -⁠ol' },
        { typ: 'text', text: 'Alkoholer med en hydroxylgrupp kan ordnas i en serie, precis som alkanerna. Namnet bygger på motsvarande alkan: metan blir metanol, etan blir etanol, propan blir propanol och butan blir butanol.' },
        { typ: 'text', text: 'Stammen visar hur många kolatomer molekylen har. Ändelsen -⁠ol visar att det finns en hydroxylgrupp. Det är samma system som förut. Ändelsen -⁠an betyder alkan, -⁠en betyder alken, och -⁠ol betyder alkohol.' },
        // [BILD K2: befintlig k4-k2, Alkanerna och alkoholerna. Alt och bildtexter oförändrade]
        { typ: 'figur', namn: 'bild', bild: 'img/k4-k2.svg', bredd: 640, hojd: 266, beskrivning: 'En tabell med de fyra första alkanerna till vänster och motsvarande alkoholer till höger. I alkoholnamnen är ändelsen -ol markerad och i formlerna är OH-gruppen markerad i rött.', bildtext: 'Alkoholserien följer alkanserien. Skillnaden i formeln är en syreatom.' },
        { typ: 'rubrik', text: 'Serien följer alkanserien' },
        { typ: 'text', text: 'För varje steg tillkommer en kolatom och två väteatomer, precis som i alkanserien. Den allmänna formeln för en alkohol med en hydroxylgrupp är:' },
        { typ: 'text', text: '\\[\\mathrm{C}_{n}\\mathrm{H}_{2n+1}\\mathrm{O}\\mathrm{H}\\]' },
        { typ: 'text', text: 'Med tre kolatomer blir det \\(\\ce{C3H7OH}\\)⁠, alltså propanol.' },
        { typ: 'rubrik', text: 'Samma alkohol kan skrivas på flera sätt' },
        { typ: 'text', text: 'I texterna om kolatomen och om kolväten och alkaner såg du summaformeln och strukturformeln. För alkoholer används ofta också ett tredje skrivsätt, som ligger mitt emellan.' },
        { typ: 'text', text: 'Ta etanol. Summaformeln \\(\\ce{C2H6O}\\) räknar bara atomerna och visar inte att det finns en hydroxylgrupp. Den *kondenserade formeln|kondenserad formel* skriver ut gruppen för sig: \\(\\ce{C2H5OH}\\)⁠. Nu syns det att molekylen har en kolvätedel och en OH-grupp. Den kondenserade formeln kan också skrivas \\(\\ce{CH3CH2OH}\\)⁠, och då syns ordningen: först en kolatom med tre väteatomer, sedan en kolatom med två, och sist hydroxylgruppen. Strukturformeln visar till sist alla atomer och alla bindningar.' },
        // [BILD K3: befintlig k4-k3, Etanol skriven på olika sätt. Ändras: etiketten ”Molekylformel” → ”Summaformel”. Raden ”Utskriven formel / CH₃–CH₂–OH / visar ordningen” tas bort, så att bilden visar tre skrivsätt: summaformel, kondenserad formel och strukturformel. Alt: ”molekylformeln” → ”summaformeln”, och ”den utskrivna formeln \(\ce{CH3-CH2-OH}\),” tas bort. Bildtexten Standard och Enkel: ”Molekylformeln räknar, den kondenserade visar gruppen, den utskrivna visar ordningen, och strukturformeln visar allt.” → ”Summaformeln räknar atomerna, den kondenserade formeln visar gruppen, och strukturformeln visar allt.” Bildtexten ”Samma molekyl, fyra skrivsätt …” → ”Samma molekyl, tre skrivsätt. Varje visar lite mer än det föregående.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k4-k3.svg', bredd: 780, hojd: 340, beskrivning: 'Etanol visad på tre sätt: summaformeln C₂H₆O, den kondenserade formeln C₂H₅OH, och längst ner den fullständiga strukturformeln utritad med alla atomer.', bildtext: 'Summaformeln räknar atomerna, den kondenserade formeln visar gruppen, och strukturformeln visar allt.' },
        { typ: 'text', text: 'Alla skrivsätten beskriver samma molekyl. Skillnaden är hur mycket de visar.' },
        { typ: 'rubrik', text: 'Alkoholer kan vara isomerer' },
        { typ: 'text', text: 'Alkoholer kan vara isomerer, precis som kolväten. Men alkoholer har en möjlighet till: hydroxylgruppen behöver inte sitta i änden av kedjan. Med tre kolatomer kan OH-gruppen sitta på den första kolatomen eller på den mittersta. Det ger två olika ämnen med samma summaformel, \\(\\ce{C3H7OH}\\)⁠. De heter 1-⁠propanol och 2-⁠propanol. Siffran visar på vilken kolatom OH-gruppen sitter, på samma sätt som siffran i 1-⁠buten och 2-⁠buten visar var dubbelbindningen sitter.' },
        { typ: 'text', text: 'Därför har alkoholer fler isomerer än motsvarande alkaner. Både kedjans form och gruppens plats påverkar ämnet.' }
      ]
    },
    {
      id: 'egenskaper', titel: 'Hydroxylgruppen och kolvätedelen styr egenskaperna',
      block: [
        { typ: 'rubrik', text: 'Skillnaden i kokpunkt är stor' },
        { typ: 'text', text: 'Metan kokar vid ungefär −162 °C, metanol vid 65 °C. Skillnaden är mer än tvåhundra grader. Samma mönster syns hos etan och etanol: −89 °C mot 78 °C. Molekylerna har nästan lika många atomer. Förklaringen kan alltså inte vara storleken. Den måste ligga i hydroxylgruppen.' },
        { typ: 'rubrik', text: 'Hydroxylgruppen gör att molekylerna håller ihop hårdare' },
        { typ: 'text', text: 'Som du såg i delkapitlet om ämnens egenskaper måste molekylerna få tillräckligt med energi för att lämna varandra när en vätska kokar. I ett kolväte är attraktionen mellan molekylerna svag. I en alkohol är den mycket starkare.' },
        { typ: 'text', text: 'Skälet är att syreatomen drar hårdare i elektronerna än väteatomen gör. Laddningen blir därför ojämnt fördelad i OH-gruppen, på samma sätt som i en vattenmolekyl. Den delen av molekylen är polär, och molekylerna dras starkt till varandra. De sitter bättre fast vid sina grannar, mer energi krävs innan de kan lämna vätskan, och kokpunkten blir högre. Vad den starka attraktionen heter tar Fördjupningen upp.' },
        // [BILD K4: befintlig k4-k4, Kokpunkter för alkaner och alkoholer. Alt och bildtexter oförändrade]
        { typ: 'figur', namn: 'bild', bild: 'img/k4-k4.svg', bredd: 820, hojd: 430, beskrivning: 'Fyra stapelpar som jämför kokpunkten hos en alkan och motsvarande alkohol. Alla alkaner ligger under noll grader, alla alkoholer långt över.', bildtext: 'Kokpunkten skiljer sig med över hundra grader trots att molekylerna har nästan lika många atomer.' },
        { typ: 'rubrik', text: 'Etanol kokar högre än metanol' },
        { typ: 'text', text: 'Metanol och etanol har samma funktionella grupp, men kokpunkterna skiljer sig: metanol kokar vid 65 °C och etanol vid 78 °C. Skillnaden ligger i kolvätedelen. Etanol har en kolatom till, och längre molekyler dras till varandra starkare, precis som hos alkanerna. Därför kokar propanol ännu högre, vid 97 °C. Det gör också att en blandning av metanol och etanol kan skiljas åt genom destillation.' },
        { typ: 'rubrik', text: 'Alkoholer löser sig i vatten' },
        { typ: 'text', text: 'Hydroxylgruppen påverkar också lösligheten. Metanol och etanol blandar sig med vatten i alla förhållanden. Häller man etanol i vatten får man inte två skikt utan en enda blandning. Ett kolväte som bensin gör tvärtom och blandar sig inte alls.' },
        { typ: 'text', text: 'Förklaringen är regeln *lika löser lika*, som du mötte i texten om lösningar i delkapitlet om rena ämnen och blandningar. Polära ämnen löser sig i polära lösningsmedel. OH-gruppen är polär, och vattenmolekylerna dras starkt till den. Men alkoholen har också en kolvätedel, och den är opolär. Hos metanol och etanol är kolvätedelen liten, och hydroxylgruppen bestämmer. När kedjan blir längre tar kolvätedelen över. Butanol löser sig bara till en liten del i vatten, och pentanol knappt alls.' },
        { typ: 'text', text: 'Det är en dragkamp mellan två delar av samma molekyl. Den förklarar också varför etanol kan lösa både ämnen som löser sig i vatten och ämnen som löser sig i fett.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En alkohol har en hydroxylgrupp, OH, i stället för en av kolvätets väteatomer. Alkoholer innehåller kol, väte och syre.',
          'Hydroxylgruppen är alkoholernas funktionella grupp. Den är inte laddad, till skillnad från hydroxidjonen.',
          'Alkoholernas namn slutar på -⁠ol. Den allmänna formeln \\(\\mathrm{C}_{n}\\mathrm{H}_{2n+1}\\mathrm{O}\\mathrm{H}\\) visar att serien följer alkanserien.',
          'Alkoholer kokar vid mycket högre temperatur än motsvarande kolväten, eftersom OH-grupperna drar molekylerna till varandra. Längre kolvätedel ger högre kokpunkt.',
          'Lika löser lika. Alkoholer med kort kedja blandar sig med vatten. Ju längre kolvätedelen är, desto sämre löser sig alkoholen.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
