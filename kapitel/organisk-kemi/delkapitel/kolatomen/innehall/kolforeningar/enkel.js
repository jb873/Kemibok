/* 📗 ENKEL – ur doc/leveranser/kolatomen/Kap2-D1-A-Kolforeningar-alla-nivaer-v3.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Kol finns i miljontals ämnen' },
        { typ: 'text', text: 'Socker, bensin, plast och matolja ser helt olika ut. Ändå har de en sak gemensamt: de är byggda av kol. Kol kan bilda miljontals olika ämnen. Den del av kemin som handlar om dem kallas *organisk kemi*.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'varför organisk kemi heter som den gör, och vad som räknas som *kolföreningar|kolförening*',
          'hur kolatomens fyra bindningar kan fördelas och skrivas med olika formler',
          'hur kolatomer binder till varandra i kedjor, grenar och ringar'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'organisk', titel: 'Organisk kemi handlar om kolföreningar, inte om liv',
      block: [
        { typ: 'rubrik', text: 'Förr trodde man att vissa ämnen bara kunde bildas i levande saker' },
        { typ: 'text', text: 'För länge sedan delade kemister in ämnen i två grupper. I den ena gruppen fanns ämnen som kom från stenar, vatten och luft. I den andra fanns ämnen som man hittade i växter och djur.' },
        { typ: 'text', text: 'Socker kom från sockerbetor. Fett kom från djur. Alkohol bildades när frukt jäste. Alla de här ämnena kom från något levande, och därför kallades de organiska ämnen.' },
        { typ: 'text', text: 'Kemisterna trodde att det fanns något särskilt i levande varelser som behövdes för att ämnena skulle kunna bildas. De kallade det för livskraft. Utan livskraft skulle det vara omöjligt att tillverka ämnena i ett laboratorium.' },
        { typ: 'rubrik', text: 'Det visade sig att man kunde tillverka ämnena ändå' },
        { typ: 'text', text: 'Under 1800-talet började kemister göra försök som visade något annat. De lyckades tillverka organiska ämnen i laboratoriet, av vanliga ämnen som inte kom från något levande.' },
        { typ: 'text', text: 'Ett tidigt exempel var urinämne. Det hade hittats i urin, alltså i något levande. År 1828 lyckades kemisten Friedrich Wöhler tillverka urinämne i sitt laboratorium, utan att någon växt eller något djur var inblandat.' },
        { typ: 'text', text: 'Efter hand gjorde andra kemister fler sådana försök. Då föll tanken om livskraft. Men namnet organisk kemi hade redan använts länge, och det behöll man.' },
        // [BILD A1: befintlig k1-a1, Organiskt och oorganiskt kol, oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k1-a1.svg', bredd: 760, hojd: 346, beskrivning: 'Två grupper av molekyler. Till vänster metan, etanol, socker och fett, märkta organiska ämnen. Till höger koldioxid och karbonat, märkta oorganiska. Under båda står att alla innehåller kol.', bildtext: 'Alla ämnena på bilden innehåller kol. Ändå räknas bara de till vänster som organiska.' },
        { typ: 'rubrik', text: 'I dag betyder organisk kemi något annat' },
        { typ: 'text', text: 'Organisk kemi handlar i dag inte om liv. Det handlar om *kolföreningar|kolförening*, alltså ämnen som innehåller kol.' },
        { typ: 'text', text: 'Nästan alla organiska ämnen innehåller kol och väte. Många innehåller också syre eller kväve. Metan, etanol, bensin, matolja, socker och plaster är alla organiska ämnen.' },
        { typ: 'rubrik', text: 'Några kolföreningar räknas ändå inte som organiska' },
        { typ: 'text', text: 'Det finns undantag. Koldioxid innehåller kol, men räknas inte som ett organiskt ämne. Samma sak gäller kolmonoxid, kolsyran i läsk, och kalk och andra karbonater.' },
        { typ: 'text', text: 'Det beror inte på att molekylerna är konstiga. Det beror på att kemin delades in på det sättet för länge sedan, och att indelningen blev kvar.' }
      ]
    },
    {
      id: 'bindningar', titel: 'Kolatomen bildar fyra bindningar som kan skrivas på flera sätt',
      block: [
        { typ: 'rubrik', text: 'Kolatomen delar fyra elektroner' },
        { typ: 'text', text: 'En kolatom har fyra elektroner i det yttersta skalet. Det är fyra för lite för att skalet ska vara fullt.' },
        { typ: 'text', text: 'Kolatomen lämnar inte ifrån sig elektroner och tar inte upp några. I stället delar den elektroner med andra atomer. Två atomer delar ett elektronpar mellan sig. Det kallas en *kovalent bindning* (elektronparbindning). Du har läst om det i delkapitlet om kemiska bindningar.' },
        { typ: 'text', text: 'Kolatomen delar fyra elektronpar. Då har den åtta elektroner i det yttersta skalet. Kolatomen har alltså fyra bindningar.' },
        { typ: 'rubrik', text: 'Metan är det enklaste exemplet' },
        { typ: 'text', text: 'I metan sitter en kolatom ihop med fyra väteatomer. Varje väteatom bidrar med en bindning, och kolatomen får sina fyra. Metan skrivs \\(\\ce{CH4}\\)⁠.' },
        { typ: 'rubrik', text: 'Bindningarna kan fördelas på olika sätt' },
        { typ: 'text', text: 'De fyra bindningarna behöver inte gå till fyra olika atomer.' },
        { typ: 'text', text: 'Ibland delar två atomer på två elektronpar i stället för ett. Det kallas en *dubbelbindning* och räknas som två bindningar. Delar de på tre par blir det en *trippelbindning*, som räknas som tre.' },
        { typ: 'text', text: 'Summan blir alltid fyra. En kolatom kan ha fyra enkla bindningar. Den kan ha två enkla och en dubbel. Den kan ha en enkel och en trippel.' },
        // [BILD A3: befintlig k1-a3, Fyra bindningar kan fördelas olika, oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k1-a3.svg', bredd: 760, hojd: 276, beskrivning: 'Tre molekyler med två kolatomer vardera. I den första sitter kolatomerna ihop med ett streck och bär tre väteatomer var, i den andra med två streck och två väteatomer var, i den tredje med tre streck och en väteatom var. Vid varje molekyl står en uträkning som ger fyra.', bildtext: 'Samma två kolatomer, tre sorters bindning. Kolatomen har alltid fyra bindningar — men de kan fördelas olika.' },
        { typ: 'rubrik', text: 'Samma molekyl kan skrivas på flera sätt' },
        { typ: 'text', text: 'Du har redan mött två sorters formler. *Summaformeln|summaformel* visar vilka atomer som finns med och hur många av varje. Propan skrivs \\(\\ce{C3H8}\\)⁠. Den kallas också molekylformel. *Strukturformeln|strukturformel* visar bindningarna som streck.' },
        { typ: 'text', text: 'När molekylerna blir stora blir strukturformlerna jobbiga att rita. Då kan man skriva en *kondenserad formel*. Där skriver man varje kolatom med sina väteatomer direkt efter. Propan blir \\(\\ce{CH3CH2CH3}\\)⁠. Då ser man i vilken ordning atomerna sitter, utan att rita alla streck.' },
        // [BILD A2: propan skriven på tre sätt, struktur: summaformeln C₃H₈, strukturformeln med alla bindningar utritade och den kondenserade formeln CH₃CH₂CH₃, bredvid varandra med namnen under. Ersätter v1:s bild ”Metan skriven på tre sätt”, som upprepade Materia m3-c2]
        { typ: 'figur', namn: 'bild', bild: 'img/k1-a2.svg', bredd: 760, hojd: 250, beskrivning: 'Propan skriven på tre sätt: summaformeln C₃H₈, en strukturformel där tre kolatomer i rad binder åtta väteatomer, och den kondenserade formeln CH₃CH₂CH₃.', bildtext: 'Tre sätt att skriva samma molekyl, propan.' }
      ]
    },
    {
      id: 'kedjor', titel: 'Kolatomer binder till varandra i kedjor, grenar och ringar',
      block: [
        { typ: 'rubrik', text: 'Kolatomer kan sitta ihop med varandra' },
        { typ: 'text', text: 'Kolatomer binder inte bara till väte och syre. De binder också starkt till andra kolatomer.' },
        { typ: 'text', text: 'Det betyder att en kolatom kan sitta ihop med en annan kolatom, som sitter ihop med ytterligare en, och så vidare. Så bildas en *kolkedja*.' },
        { typ: 'text', text: 'Kedjorna kan vara korta. Etan har två kolatomer. De kan också vara mycket långa. I en plastmolekyl kan det sitta tusentals kolatomer i rad.' },
        { typ: 'text', text: 'Det här är ovanligt. De flesta grundämnen kan inte bilda långa kedjor med sig själva. Kol kan.' },
        { typ: 'rubrik', text: 'Kedjorna kan se ut på olika sätt' },
        { typ: 'text', text: 'En kolkedja behöver inte vara rak.' },
        { typ: 'text', text: 'En kolatom kan binda till fler än två andra kolatomer. Då får kedjan en gren som sticker ut åt sidan. Det kallas en *grenad kolkedja*.' },
        { typ: 'text', text: 'Kedjan kan också böja sig runt och sluta sig, så att den sista kolatomen binder till den första. Då bildas en *ring*.' },
        { typ: 'rubrik', text: 'Samma antal atomer kan ge olika ämnen' },
        { typ: 'text', text: 'Tänk dig sex kolatomer. De kan sitta i en rak rad. De kan sitta i en rad med en gren. De kan sitta i en ring.' },
        { typ: 'text', text: 'Det är lika många atomer i alla tre fallen. Ändå är det olika ämnen, med olika egenskaper. Det är alltså inte bara antalet atomer som bestämmer vad ett ämne är, utan också hur de sitter.' },
        // [BILD A4: befintlig k1-a4, Kedja, gren och ring, oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k1-a4.svg', bredd: 760, hojd: 210, beskrivning: 'Tre strukturer av sex kolatomer vardera: en rak kedja, en grenad kedja och en ring. Över dem står att det är sex kolatomer i alla tre.', bildtext: 'Alla tre strukturerna har sex kolatomer. Ändå är det olika ämnen.' },
        { typ: 'rubrik', text: 'Andra atomer kan kopplas på' },
        { typ: 'text', text: 'Till kolkedjan kan man dessutom byta ut väteatomer mot andra atomer. En syreatom här, en kväveatom där. Varje sådan förändring kan ge ämnet nya egenskaper.' },
        { typ: 'rubrik', text: 'Därför finns det så många kolföreningar' },
        { typ: 'text', text: 'Nu finns alla delar på plats. Kolatomen kan bilda fyra bindningar. Kolatomer kan sitta ihop med varandra i långa kedjor. Kedjorna kan vara raka, grenade eller slutna till ringar. Och andra atomslag kan kopplas på.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: kolatomen bildar fyra bindningar och kan binda till andra kolatomer i kedjor, grenar och ringar, och därför finns det miljontals kolföreningar.' },
        { typ: 'text', text: 'I kapitlet möter du fyra stora grupper av kolföreningar: kolväten, alkoholer, organiska syror och estrar. Sist kommer livets molekyler.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Organisk kemi handlar om kolföreningar. Förr trodde man att de bara kunde bildas i levande saker.',
          'Några kolföreningar räknas inte som organiska, till exempel koldioxid, kolmonoxid och karbonater.',
          'Kolatomen delar fyra elektronpar och har fyra bindningar. De kan vara enkla, dubbla eller trippla.',
          'Summaformeln visar antalet atomer. Strukturformeln och den kondenserade formeln visar hur de sitter.',
          'Kolatomer kan sitta i kedjor, grenar och ringar. Därför finns det miljontals kolföreningar.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
