/* 📗 ENKEL – ur doc/leveranser/materia-energi/Kap1-D1-A-Materia-och-energi-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En brasa visar både materia och energi' },
        { typ: 'text', text: 'Tänk dig en brasa. Efter en stund är veden borta, och det enda som ligger kvar är lite aska. Samtidigt har brasan lyst och värmt hela rummet. Vart tog veden vägen, och var kom ljuset och värmen ifrån? För att svara behöver du känna till två saker: materia och energi.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad *materia* är, och att den består av *atomer|atom*',
          'vad *energi* är och vilka former energi kan ha',
          'att energi byter form men aldrig försvinner, enligt *energiprincipen*',
          'att atomerna finns kvar när ämnen reagerar, enligt *materiaprincipen*'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'materia', titel: 'Materia är allt som har massa och tar plats',
      block: [
        { typ: 'rubrik', text: 'Vad är materia?' },
        { typ: 'text', text: 'Allt som har massa och tar plats kallas *materia*. Massa är ett mått på hur mycket det finns av något, och den kan vi mäta med en våg. En sten är materia. Du kan hålla den i handen, den tar plats där, och du kan lägga den på en våg och se hur mycket den väger. Vattnet i ett glas är också materia, och det är din kropp också.' },
        { typ: 'rubrik', text: 'Är luft materia?' },
        { typ: 'text', text: 'Luften går inte att se, men den är också materia. Blås upp en ballong, så fylls den av luft. Det visar att luften tar plats. Luften har dessutom massa. När du håller i ballongen märks det knappt, men massan finns där ändå.' },
        { typ: 'rubrik', text: 'Ljus, ljud och värme är inte materia' },
        { typ: 'text', text: 'Ljus, ljud och värme är inte materia. När du tänder en lampa sprids ljuset i rummet. När du pratar sprids ljudet genom luften. När du håller händerna nära ett varmt element blir de varma. I alla tre fallen är det energi som flyttar sig från ett ställe till ett annat, och energi är inte materia.' },
        { typ: 'rubrik', text: 'Materia består av atomer' },
        { typ: 'text', text: 'All materia är uppbyggd av mycket små delar som kallas *atomer|atom*. De är så små att du aldrig kan se en enda atom med ögonen. En vattendroppe ser liten ut, men den innehåller ett enormt antal atomer. Det finns fler atomer i en enda droppe än det finns sandkorn på alla jordens stränder tillsammans.' },
        // [BILD A1: vattendroppen förstorad, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m1-a1.svg', bredd: 440, hojd: 258, beskrivning: 'En vattendroppe till vänster. En liten del av den är förstorad i en stor cirkel till höger. I cirkeln ligger många grupper av en röd syreatom och två vita väteatomer tätt men oordnat.', bildtext: 'Droppen ser jämn ut, men den är byggd av atomer. De är alldeles för små för att du ska kunna se dem.' },
        { typ: 'rubrik', text: 'Samma ämne kan se olika ut' },
        { typ: 'text', text: 'Vatten kan vara fast, flytande eller en gas. Fast vatten är is. Flytande vatten är det du har i glaset. Vatten som är en gas kallas vattenånga, och den finns i luften omkring dig. Hur vattnet än ser ut är det samma ämne hela tiden.' }
      ]
    },
    {
      id: 'energi', titel: 'Energi är det som får saker att hända',
      block: [
        { typ: 'rubrik', text: 'Vad är energi?' },
        { typ: 'text', text: 'Energi går inte att ta på. *Energi* är det som behövs för att något ska hända eller förändras. Det behövs energi för att något ska börja röra sig, för att något ska bli varmt och för att en lampa ska lysa. Vi märker energin på vad den gör. En kastrull med vatten på spisen blir varm. En boll som du sparkar börjar rulla.' },
        { typ: 'rubrik', text: 'Energi finns i rörelse och i läge' },
        { typ: 'text', text: 'Energi finns i flera olika former. En cykel som rullar har *rörelseenergi*, eftersom den rör sig. En bok som står på en hylla har *lägesenergi*, eftersom den står högt upp. Om boken ramlar ner börjar den röra sig. Då har lägesenergin blivit rörelseenergi.' },
        { typ: 'rubrik', text: 'Värme är partiklar som rör sig' },
        { typ: 'text', text: '*Värmeenergi|värmeenergi* handlar om hur snabbt de små partiklarna i ett ämne rör sig. När du värmer vatten börjar partiklarna i vattnet röra sig snabbare. Ju snabbare de rör sig, desto mer värmeenergi har vattnet.' },
        { typ: 'rubrik', text: 'Energi finns också i ljus, el och mat' },
        { typ: 'text', text: '*Strålningsenergi|strålningsenergi* är energi som färdas som ljus. När solen skiner på dig för ljuset energi till huden, och därför blir huden varm. *Elektrisk energi|elektrisk energi* kan gå genom en sladd, till exempel från vägguttaget till en lampa. *Kemisk energi|kemisk energi* finns i mat, i bränsle och i batterier.' },
        { typ: 'rubrik', text: 'Energi kan byta form' },
        { typ: 'text', text: 'Energi kan gå över från en form till en annan. Det kallas att energin omvandlas. I en lampa går elektrisk energi in. Ut kommer ljus och värme, och därför lyser lampan och blir varm. I din kropp omvandlas den kemiska energin i maten till rörelse och värme. När du springer rör du dig, och efter en stund märker du att du blir varm.' },
        { typ: 'text', text: 'En ficklampa visar flera steg efter varandra. Batteriet har kemisk energi. Den omvandlas så att elektrisk energi går till lampan. I lampan blir den elektriska energin ljus och värme.' },
        // [BILD A2: ficklampans energiomvandling i numrerade steg]
        { typ: 'figur', namn: 'bild', bild: 'img/m1-a2.svg', bredd: 440, hojd: 206, beskrivning: 'En ficklampa i genomskärning i tre numrerade steg. 1: batteriet med kemisk energi. 2: en gul pil längs ledningen, elektrisk energi. 3: lampan sänder ut raka strålar av ljus och vågiga linjer av värme.', bildtext: 'Energin byter form två gånger: från kemisk energi i batteriet till elektrisk energi i ledningen, och sedan till ljus och värme i lampan.' }
      ]
    },
    {
      id: 'bevaras', titel: 'Varken energi eller materia kan förstöras',
      block: [
        { typ: 'rubrik', text: 'Kan energi försvinna?' },
        { typ: 'text', text: 'Nej. Energi kan inte skapas, och den kan inte förstöras. Den kan bara byta form eller flytta från ett föremål till ett annat. Det här kallas *energiprincipen*. När du bromsar en cykel blir en del av rörelseenergin värme i bromsarna. Sedan sprids värmen ut i luften. Energin är inte borta. Den finns kvar, utspridd i luften omkring cykeln.' },
        { typ: 'rubrik', text: 'Varför säger vi då att batteriet tar slut?' },
        { typ: 'text', text: 'Till slut slutar ficklampan att lysa, och vi säger att batteriet har tagit slut. Men energin har inte försvunnit. Den har blivit ljus och värme, och värmen har spridits ut i rummet. Värme som har spridits ut på det sättet är svår att använda igen. Den kan inte få lampan att lysa en gång till. Därför säger vi att energin är slut, fast den egentligen finns kvar.' },
        { typ: 'rubrik', text: 'Kan materia försvinna?' },
        { typ: 'text', text: 'Inte heller materia kan skapas eller förstöras när ämnen reagerar med varandra. Inga atomer försvinner, och inga nya atomer kommer till. Det enda som händer är att atomerna byter plats och sätts ihop på nya sätt. Då kan nya ämnen bildas, men de är byggda av samma atomer som fanns från början. Det här kallas *materiaprincipen*.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: atomerna försvinner aldrig, de byter bara plats.' },
        { typ: 'rubrik', text: 'Vart tar veden vägen när den brinner?' },
        { typ: 'text', text: 'När ved brinner ser det ut som att nästan allt försvinner. Kvar blir bara lite aska. Men det som händer är att veden reagerar med syre från luften. Många av atomerna som fanns i veden och i syret hamnar i två gaser, koldioxid och vattenånga. Gaserna stiger upp i luften och syns inte. Resten av atomerna finns kvar i askan.' },
        // [BILD A3: atomerna före och efter förbränningen, numrerade steg]
        { typ: 'figur', namn: 'bild', bild: 'img/m1-a3.svg', bredd: 440, hojd: 248, beskrivning: 'Två rutor. Före: en bit ved med kol-, väte- och syreatomer och tre askkorn, samt två par av syreatomer från luften. Efter: två grupper koldioxid, två grupper vatten och tre askkorn. En pil märkt förbränning med gula linjer för ljus och värme går mellan rutorna. Under båda rutorna står samma antal: kol 2, väte 4, syre 6, askkorn 3.', bildtext: 'Räkna atomerna. Det finns lika många före som efter förbränningen. De har bara bytt plats.' },
        { typ: 'text', text: 'Tänk dig att veden brinner i en behållare som är helt stängd, så att ingenting kan komma in eller ut. Då väger allt i behållaren lika mycket efter förbränningen som före. Eftersom atomerna aldrig försvinner kan samma atomer gå runt i naturens kretslopp, om och om igen.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Materia är allt som har massa och tar plats. All materia är byggd av atomer, som är för små för att se.',
          'Energi är det som behövs för att något ska hända. Energi finns i rörelse, i läge, i värme, i ljus, i el och i mat.',
          'Energi kan byta form, men den försvinner aldrig. Det kallas energiprincipen. När ett batteri tar slut har energin blivit värme som spridits ut.',
          'Atomer försvinner aldrig när ämnen reagerar. De byter bara plats. Det kallas materiaprincipen.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
