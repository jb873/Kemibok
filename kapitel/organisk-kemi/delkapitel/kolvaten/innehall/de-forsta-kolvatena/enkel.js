/* 📗 ENKEL – ur doc/leveranser/kolvaten/Kap2-D2-B-De-forsta-kolvatena-alla-nivaer-v3.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'De första kolvätena och vad de används till' },
        { typ: 'text', text: 'De fyra första alkanerna heter metan, etan, propan och butan. Alla fyra är gaser. Du har nog mött dem utan att tänka på det, i grillen, i tändaren eller i bussens bränsle.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'var *metan* finns och vad gasen kallas',
          'varför *gasol* får plats i en liten tub',
          'vilka egenskaper kolväten har'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'metan', titel: 'Metan är det enklaste kolvätet',
      block: [
        { typ: 'rubrik', text: 'En kolatom och fyra väteatomer' },
        { typ: 'text', text: 'Metan är det enklaste kolväte som finns. Formeln är \\(\\ce{CH4}\\)⁠.' },
        { typ: 'text', text: 'En kolatom i mitten, fyra väteatomer runt om. Det går inte att göra ett kolväte med färre atomer än så. Därför står metan först i alkanserien.' },
        { typ: 'rubrik', text: 'Metan bildas där det inte finns syre' },
        { typ: 'text', text: 'När växter och djur dör bryts de ner. Oftast sker det med syre, och då bildas koldioxid.' },
        { typ: 'text', text: 'Men på vissa ställen finns nästan inget syre. Nere i bottenslammet i ett kärr, i en mosse, i ett översvämmat risfält eller inuti en soptipp. Där bryts det döda materialet ner av andra mikroorganismer, och då bildas metan i stället. Därför kallas metan ibland för *sumpgas*.' },
        { typ: 'text', text: 'Om du ser bubblor stiga upp ur ett gyttjigt kärr är det ofta metan.' },
        // [BILD B5: befintlig k2-b5, Metan bubblar upp ur ett kärr (AI-bild). Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k2-b5.webp', bredd: 1254, hojd: 1254, beskrivning: 'Ett kärr i genomskärning. Ur det mörka bottenslammet stiger små bubblor i strängar upp genom vattnet och spricker vid ytan. Vass växer upp genom vattnet.', bildtext: 'Bubblorna som stiger ur ett kärr innehåller ofta metan.' },
        { typ: 'rubrik', text: 'Metan i gruvor och hos kor' },
        { typ: 'text', text: 'Metan finns också nere i berggrunden, instängt i lager av kol. När man bryter kol frigörs gasen. Då kallas den *gruvgas*.' },
        { typ: 'text', text: 'Det har varit farligt. Metan blandat med luft kan explodera, och många gruvolyckor har orsakats av gruvgas. Därför använde gruvarbetarna särskilda lampor som visade om det fanns gas.' },
        { typ: 'text', text: 'Metan bildas också i magen på kor och får. Där bryts gräs ner av mikroorganismer, precis som i ett kärr.' },
        { typ: 'rubrik', text: 'Naturgas och biogas' },
        { typ: 'text', text: 'Metan är huvudinnehållet i två bränslen.' },
        { typ: 'text', text: '*Naturgas* kommer ur berggrunden. Den har bildats under miljontals år av organiskt material djupt nere i marken.' },
        { typ: 'text', text: '*Biogas* tillverkas i dag i en rötkammare. Där lägger man matavfall, gödsel eller avloppsslam i en sluten behållare utan syre. Mikroorganismerna gör resten, och gasen samlas upp.' },
        { typ: 'text', text: 'Båda används till uppvärmning, matlagning och som bränsle i bilar och bussar.' },
        { typ: 'rubrik', text: 'Metan påverkar klimatet' },
        { typ: 'text', text: 'Metan är en *växthusgas*. En metanmolekyl värmer jorden mycket mer än en koldioxidmolekyl. Därför är det ett problem när metan kommer ut i luften från kor, risfält och soptippar, eller läcker ut från gasledningar. Mer om växthusgaserna läser du i kapitlet om hållbar utveckling.' }
      ]
    },
    {
      id: 'gasol', titel: 'Etan, propan och butan används som bränslen',
      block: [
        { typ: 'rubrik', text: 'Etan blir plast, inte värme' },
        { typ: 'text', text: 'Nästa kolväte efter metan är etan, \\(\\ce{C2H6}\\)⁠. Det finns ofta tillsammans med metan i naturgas.' },
        { typ: 'text', text: 'Men etan används sällan som bränsle. I stället är det en råvara. I industrin byggs etan om till andra ämnen, framför allt till eten, som i sin tur blir plast.' },
        { typ: 'rubrik', text: 'Propan och butan går att pressa till vätska' },
        { typ: 'text', text: 'Sedan kommer propan, \\(\\ce{C3H8}\\)⁠, och butan, \\(\\ce{C4H10}\\)⁠.' },
        { typ: 'text', text: 'Båda är gaser när de ligger fritt i luften. Men om man pressar ihop dem blir de vätska. Det krävs inget extremt tryck.' },
        { typ: 'text', text: 'Det är hela idén med *gasol*. Gasol är propan, butan eller en blandning av båda. Gasolen i en flaska är nästan bara propan. I en tändare är det butan.' },
        { typ: 'rubrik', text: 'Därför får det plats så mycket i en gasoltub' },
        { typ: 'text', text: 'En gas tar mycket större plats än samma mängd vätska. Genom att pressa gasolen till vätska får man därför in mycket bränsle i en liten behållare. Det är därför en gasoltub går att bära.' },
        { typ: 'text', text: 'Samma sak händer i en tändare. Är den genomskinlig kan du se vätskan ligga i botten, med gas ovanför. När du trycker på knappen strömmar gas ut. Då förångas lite av vätskan och ersätter gasen som försvann.' },
        // [BILD B6: befintlig k2-b6, Butan i en tändare. Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k2-b6.svg', bredd: 520, hojd: 340, beskrivning: 'En genomskinlig tändare i genomskärning. Nedre delen är fylld med flytande butan, övre delen med gas. Små pilar vid vätskeytan visar att vätska förångas, och en pil upptill visar gas som strömmar ut genom ventilen.', bildtext: 'Inne i tändaren är butanen vätska. Det är därför så mycket bränsle får plats.' },
        { typ: 'text', text: 'Gasol luktar egentligen ingenting. Lukten kommer från ett ämne som man blandar i, så att man märker om det läcker.' },
        { typ: 'rubrik', text: 'Kolväten är energirika' },
        { typ: 'text', text: 'Det finns mycket energi lagrad i kolväten. Den frigörs när de brinner. Då reagerar de med syrgas, och det bildas koldioxid och vatten.' },
        { typ: 'text', text: 'Förbränningen av metan ser ut så här:' },
        { typ: 'text', text: '\\[\\ce{CH4 + 2 O2 -> CO2 + 2 H2O}\\]' },
        { typ: 'text', text: 'Det gäller alla kolväten. Därför används de som bränslen. Mer om förbränning läser du i nästa delkapitel.' }
      ]
    },
    {
      id: 'egenskaper', titel: 'Kolvätenas egenskaper följer av molekylerna',
      block: [
        { typ: 'rubrik', text: 'Ju längre kedja, desto högre kokpunkt' },
        { typ: 'text', text: 'Ställ upp de första alkanerna bredvid varandra och titta på deras kokpunkter. Det syns ett tydligt mönster: kokpunkten stiger när kedjan blir längre.' },
        { typ: 'text', text: 'Metan kokar vid ungefär −162 °C. Det är väldigt kallt. Metan måste kylas kraftigt för att bli vätska.' },
        { typ: 'text', text: 'Butan kokar vid ungefär −0,5 °C, alltså strax under noll.' },
        { typ: 'text', text: 'Pentan, som bara har en kolatom till, kokar vid 36 °C. Pentan är alltså en vätska vid rumstemperatur.' },
        // [BILD B7: befintlig k2-b7, Kokpunkten stiger med kedjans längd. Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k2-b7.svg', bredd: 780, hojd: 400, beskrivning: 'En kurva som visar kokpunkten för de tio första alkanerna. Kokpunkten stiger stadigt från metan vid minus 162 grader till dekan vid 174 grader. En streckad linje vid 20 grader markerar rumstemperatur. Under axeln visar färgfält att de fyra första är gaser och de följande vätskor, och längst till höger att alkaner med sjutton kolatomer eller fler är fasta.', bildtext: 'Ju längre kolkedjan är, desto högre kokpunkt. Den streckade linjen är rumstemperatur.' },
        { typ: 'rubrik', text: 'Korta kedjor är gaser, långa är fasta' },
        { typ: 'text', text: 'Vid rumstemperatur är alkaner med en till fyra kolatomer gaser. Alkaner med fem till sexton kolatomer är vätskor. Alkaner med sjutton kolatomer eller fler är fasta ämnen.' },
        { typ: 'text', text: 'Det är därför metan, etan, propan och butan är gaser. Kolvätena i bensin och fotogen har fler kolatomer, och därför är de vätskor. Ännu längre kolväten är fasta. De finns i paraffin, som stearinljus görs av, och i asfalt.' },
        { typ: 'rubrik', text: 'Längre molekyler håller fast vid varandra' },
        { typ: 'text', text: 'Att koka ett ämne betyder att molekylerna får så mycket energi att de lämnar vätskan och far iväg som gas.' },
        { typ: 'text', text: 'Molekyler dras till varandra. Ju större en molekyl är, desto bättre fastnar den vid sina grannar.' },
        { typ: 'text', text: 'En liten molekyl som metan hålls fast dåligt och slipper lätt loss. Det räcker med mycket lite energi, alltså låg temperatur. En lång molekyl hålls fast av många grannar längs hela sin längd. Den behöver mycket mer energi för att komma loss. Därför har långa kolväten hög kokpunkt och korta har låg.' },
        { typ: 'rubrik', text: 'Kolväten och vatten blandas inte' },
        { typ: 'text', text: 'Lampolja består av kolväten. Häller man lite lampolja i ett glas vatten lägger den sig överst och blandas inte. Samma sak händer med bensin och andra kolväten.' },
        { typ: 'text', text: 'Det beror på att vattenmolekyler har laddade sidor, men kolvätemolekyler har inga. Vattenmolekylerna dras starkare till varandra än till kolvätena. Det är regeln lika löser lika, som du mötte i texten om lösningar.' },
        { typ: 'text', text: 'Kolväten kan i stället lösa upp fett. Därför går det att få bort fett och färg med bensin eller lacknafta.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: de första kolvätena är gaser som används som bränslen, och ju längre kedjan är, desto högre är kokpunkten.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Metan bildas där det inte finns syre. Den kallas sumpgas, gruvgas, naturgas eller biogas.',
          'Metan är en kraftig växthusgas och kan explodera blandad med luft.',
          'Propan och butan blir gasol, som går att pressa till vätska.',
          'Kolväten är energirika. När de brinner bildas koldioxid och vatten.',
          'Ju längre kolkedja, desto högre kokpunkt.',
          'Kolväten löser sig inte i vatten, men de löser fett.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
