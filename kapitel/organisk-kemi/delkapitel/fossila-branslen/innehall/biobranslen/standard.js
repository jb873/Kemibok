/* 📘 STANDARD – ur doc/leveranser/fossila-branslen/Kap2-D3-E-Biobranslen-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Bränslen kan också göras av växter och avfall' },
        { typ: 'text', text: 'En bil kan drivas med bränsle som har tillverkats av vete, matavfall eller raps. Precis som fossila bränslen innehåller dessa bränslen kol och bildar koldioxid när de förbränns. Skillnaden är varifrån kolet kommer och hur länge det har varit borta från atmosfären.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad ett *biobränsle* är, och varför det kallas *förnybart|förnybar*',
          'hur etanol, biogas och biodiesel tillverkas',
          'vilka nackdelar biobränslen har'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'kolet', titel: 'Kolet i biobränslen kommer från luften',
      block: [
        { typ: 'rubrik', text: 'Biobränslen är förnybara' },
        { typ: 'text', text: 'Ett *biobränsle* är ett bränsle som tillverkas av växter, alger eller avfall från levande organismer. Det material som används för att framställa biobränslen kallas *biomassa*.' },
        { typ: 'text', text: 'Biobränslen är *förnybara|förnybar* eftersom ny biomassa kan bildas inom en människas livstid. Ett träd som huggs ner kan ersättas av ett nytt träd, och på en åker kan man odla nya grödor varje år.' },
        { typ: 'text', text: 'Biobränslen kan vara fasta, flytande eller gasformiga. Exempel på fasta biobränslen är ved, flis, pellets och avfall från växter och djur.' },
        { typ: 'rubrik', text: 'Kolet ingår i det korta kretsloppet' },
        { typ: 'text', text: 'När växter växer tar de upp koldioxid ur luften genom fotosyntesen. Kolatomerna i koldioxiden används för att bygga upp växtens olika ämnen.' },
        { typ: 'text', text: 'När ett biobränsle förbränns återgår kolet till luften som koldioxid. Det är ofta samma kol som växterna tog upp för några år eller årtionden sedan.' },
        { typ: 'text', text: 'Biobränslen ingår därför i kolets korta kretslopp, som du kan läsa om i kapitlet om hållbar utveckling. När fossila bränslen förbränns tillförs däremot atmosfären kol som har varit lagrat i marken i miljontals år, som du såg i texten om hur fossila bränslen bildas.' },
        // [BILD K1: ny, k3-k1, struktur (modell). Två kretslopp bredvid varandra, ritade som enkla slingor. Vänster ”Biobränsle”: luftens koldioxid → växt (fotosyntes) → bränsle → förbränning → tillbaka till luften; slingan är sluten och märkt ”några år”. Höger ”Fossilt bränsle”: ett lager i berggrunden märkt ”miljontals år” → förbränning → luften, med en pil som bara går uppåt, inte tillbaka. Slingan och pilarna i signaturfärg, berggrunden grå. Bara namn, inga numrerade steg. Alt: Kolet i ett biobränsle går runt mellan luften och växterna på några år. Kolet i ett fossilt bränsle har legat i berggrunden i miljontals år och tillförs luften när det brinner. Bildtext Standard: Kolet i ett biobränsle har nyss tagits ur luften. Kolet i ett fossilt bränsle tillförs luften för första gången på miljontals år. Bildtext Enkel: Samma kol går runt, eller nytt kol kommer upp ur marken]
        { typ: 'figur', namn: 'bild', bild: 'img/k3-k1.svg', bredd: 440, hojd: 262, beskrivning: 'Kolet i ett biobränsle går runt mellan luften och växterna på några år. Kolet i ett fossilt bränsle har legat i berggrunden i miljontals år och tillförs luften när det brinner.', bildtext: 'Kolet i ett biobränsle har nyss tagits ur luften. Kolet i ett fossilt bränsle tillförs luften för första gången på miljontals år.' },
        { typ: 'rubrik', text: 'Nya växter måste ta upp koldioxiden igen' },
        { typ: 'text', text: 'För att förbränningen av biobränslen inte ska öka mängden koldioxid i atmosfären på lång sikt måste nya växter växa upp och ta upp lika mycket kol som frigjordes vid förbränningen.' },
        { typ: 'text', text: 'Det får inte heller ha använts fossil energi vid odlingen, transporten eller tillverkningen av bränslet om hela processen ska vara fri från fossila utsläpp.' },
        { typ: 'text', text: 'Biobränslen kan därför vara bättre för klimatet än fossila bränslen, men även de påverkar klimatet.' }
      ]
    },
    {
      id: 'bransle', titel: 'Etanol, biogas och biodiesel',
      block: [
        { typ: 'rubrik', text: 'Etanol framställs genom jäsning' },
        { typ: 'text', text: '*Etanol* kan tillverkas av bland annat sockerrör, majs och vete. Sockerrör innehåller socker, medan majs och vete innehåller stärkelse som först måste brytas ner till socker.' },
        { typ: 'text', text: 'Vid *jäsning* omvandlar jästsvampar sockret till etanol och koldioxid.' },
        { typ: 'text', text: 'Etanol blandas i bensin och används också i bränslet E85, som till största delen består av etanol.' },
        { typ: 'text', text: 'Vid förbränning av en liter etanol frigörs mindre energi än vid förbränning av en liter bensin. Därför kommer en bil vanligtvis kortare på en tank E85 än på en lika stor tank bensin.' },
        { typ: 'text', text: 'Etanol är en alkohol. I delkapitlet om alkoholer får du läsa mer om den här gruppen av ämnen.' },
        { typ: 'rubrik', text: 'Biogas bildas när avfall bryts ner utan syre' },
        { typ: 'text', text: '*Biogas* kan framställas av matavfall, gödsel och avloppsslam. Materialet samlas i en sluten behållare som kallas *rötkammare*.' },
        { typ: 'text', text: 'I rötkammaren bryter mikroorganismer ner materialet utan tillgång till syre. Processen kallas *rötning*.' },
        { typ: 'text', text: 'Gasen som bildas är en blandning av framför allt metan och koldioxid. När koldioxiden och andra ämnen har tagits bort återstår nästan bara metan. Gasen kan då användas som fordonsgas.' },
        { typ: 'text', text: 'Metanet i biogas är samma kemiska ämne som metanet i naturgas, som du såg i delkapitlet om kolväten. Skillnaden är att biogasen är förnybar medan naturgasen är fossil.' },
        { typ: 'text', text: 'Materialet som blir kvar i rötkammaren kallas *rötrest* och kan användas som gödsel på åkrar.' },
        // [BILD K2: ny, k3-k2, process (numrerade steg). En vågrät rad med fyra steg: 1 ”Matavfall, gödsel, slam” (en hög), 2 ”Rötkammare utan syre” (en sluten tank, mikroorganismer som prickar), 3 ”Rening: koldioxiden tas bort” (rågas metan + koldioxid in, metan ut), 4 ”Fordonsgas” (en tankpistol). Från rötkammaren en gren nedåt till ”Rötrest → gödsel på åkern”. Stegnummer i signaturfärg. Inga dekorativa ikoner utöver det som visar steget. Alt: Matavfall, gödsel och slam bryts ner utan syre i en rötkammare. Gasen renas från koldioxid och blir fordonsgas. Det som blir kvar blir gödsel. Bildtext Standard: Från avfall till fordonsgas, och rötresten går tillbaka till åkern. Bildtext Enkel: Avfall blir gas och gödsel]
        { typ: 'figur', namn: 'bild', bild: 'img/k3-k2.svg', bredd: 440, hojd: 222, beskrivning: 'Matavfall, gödsel och slam bryts ner utan syre i en rötkammare. Gasen renas från koldioxid och blir fordonsgas. Det som blir kvar blir gödsel.', bildtext: 'Från avfall till fordonsgas, och rötresten går tillbaka till åkern.' },
        { typ: 'rubrik', text: 'Biodiesel kan tillverkas av rapsolja' },
        { typ: 'text', text: '*Biodiesel* kan framställas av vegetabiliska oljor, alltså oljor från växter. I Sverige används ofta rapsolja.' },
        { typ: 'text', text: 'En vanlig sorts biodiesel kallas *RME*, som betyder rapsmetylester. Den framställs genom att rapsolja reagerar med metanol.' },
        { typ: 'text', text: 'RME är en ester. Estrar är en grupp ämnen som vi återkommer till i ett senare delkapitel.' }
      ]
    },
    {
      id: 'nackdelar', titel: 'Biobränslen har också nackdelar',
      block: [
        { typ: 'rubrik', text: 'Odling av bränslegrödor kräver mark' },
        { typ: 'text', text: 'När åkermark används för att odla grödor till bränsle minskar den mark som finns tillgänglig för att producera livsmedel. Det kan leda till högre matpriser.' },
        { typ: 'text', text: 'Om skog huggs ner för att ge plats åt bränslegrödor frigörs kol som har varit lagrat i träden och marken. Samtidigt försvinner livsmiljöer för många växter och djur.' },
        // [BILD K3: ny, k3-k3, AI-foto. Ett rapsfält i blom med en traktor i kanten och skog i bakgrunden, sett från sidan i dagsljus. Inga människor i närbild, ingen text i bilden. Alt: Ett gult rapsfält i blom med en traktor och skog bakom. Bildtext Standard: Raps kan bli biodiesel, men samma åker kan också ge mat. Bildtext Enkel: Raps kan bli bränsle eller mat]
        { typ: 'figur', namn: 'bild', bild: 'img/k3-k3.webp', bredd: 1672, hojd: 941, beskrivning: 'Ett gult rapsfält i blom med en traktor och skog bakom.', bildtext: 'Raps kan bli biodiesel, men samma åker kan också ge mat.' },
        { typ: 'rubrik', text: 'Tillverkningen kräver energi och kan orsaka utsläpp' },
        { typ: 'text', text: 'Jordbruksmaskiner, transporter och fabriker behöver energi. Om energin kommer från fossila bränslen bildas koldioxid som ökar klimatpåverkan från biobränslet.' },
        { typ: 'text', text: 'Vid framställning och transport av biogas kan metan läcka ut i atmosfären. Metan är en kraftig växthusgas. Om tillräckligt mycket metan läcker ut kan klimatfördelen med biogasen försvinna.' },
        { typ: 'rubrik', text: 'Marken räcker inte för att ersätta alla fossila bränslen' },
        { typ: 'text', text: 'Biobränslen kan ersätta en del av de fossila bränslena. Särskilt matavfall, gödsel och rester från skogsbruket kan användas utan att ny åkermark behöver tas i anspråk.' },
        { typ: 'text', text: 'Men det finns inte tillräckligt med mark för att odla all den biomassa som skulle behövas för att ersätta fossila bränslen i den takt vi använder dem i dag.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Ett biobränsle tillverkas av växter, alger eller avfall från levande organismer. Det är förnybart.',
          'Kolet i ett biobränsle togs ur luften nyligen och ingår i det korta kretsloppet. Fossila bränslen tillför kol som har varit borta i miljontals år.',
          'Biobränslen är bara bättre för klimatet om nya växter tar upp kolet igen och om tillverkningen inte drivs med fossil energi.',
          'Etanol framställs genom jäsning av socker. Biogas bildas genom rötning av avfall och renas till fordonsgas. Biodiesel, till exempel RME, tillverkas av rapsolja.',
          'Biobränslen tar mark som kan behövas till mat, kräver energi vid tillverkningen, och marken räcker inte för att ersätta alla fossila bränslen.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
