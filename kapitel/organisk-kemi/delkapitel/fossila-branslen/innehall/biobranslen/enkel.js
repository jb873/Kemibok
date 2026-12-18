/* 📗 ENKEL – ur doc/leveranser/fossila-branslen/Kap2-D3-E-Biobranslen-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Bränslen kan också göras av växter och avfall' },
        { typ: 'text', text: 'En bil kan köra på bränsle gjort av vete, raps eller matavfall. Även de bränslena innehåller kol och blir koldioxid när de brinner. Men kolet kommer från ett annat ställe än kolet i olja.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad ett *biobränsle* är, och vad *förnybar* betyder',
          'hur etanol, biogas och biodiesel görs',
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
        { typ: 'rubrik', text: 'Ett bränsle av något som har levt' },
        { typ: 'text', text: 'Ett *biobränsle* är ett bränsle som görs av växter, alger eller avfall från levande organismer. Det man gör bränslet av kallas *biomassa*.' },
        { typ: 'text', text: 'Biobränslen är *förnybara|förnybar*. Det betyder att det hela tiden kan växa upp nytt. Ett träd som huggs ner kan ersättas av ett nytt, och på en åker kan man odla nya grödor varje år.' },
        { typ: 'text', text: 'Ved, flis och pellets är biobränslen som är fasta. Det finns också biobränslen som är flytande eller gaser.' },
        { typ: 'rubrik', text: 'Samma kol går runt' },
        { typ: 'text', text: 'När en växt växer tar den upp koldioxid ur luften. Det sker vid fotosyntesen. Kolet byggs in i växten.' },
        { typ: 'text', text: 'När biobränslet brinner går kolet tillbaka till luften som koldioxid. Det är samma kol som växten tog upp för bara några år sedan.' },
        { typ: 'text', text: 'Med fossila bränslen är det annorlunda. Kolet i dem har legat i marken i miljontals år. När de brinner kommer det ut nytt kol i luften.' },
        // [BILD K1: ny, k3-k1, se Standard. Bildtext Enkel: Samma kol går runt, eller nytt kol kommer upp ur marken]
        { typ: 'figur', namn: 'bild', bild: 'img/k3-k1.svg', bredd: 440, hojd: 262, beskrivning: 'Kolet i ett biobränsle går runt mellan luften och växterna på några år. Kolet i ett fossilt bränsle har legat i berggrunden i miljontals år och tillförs luften när det brinner.', bildtext: 'Samma kol går runt, eller nytt kol kommer upp ur marken.' },
        { typ: 'rubrik', text: 'Bättre, men inte helt utan påverkan' },
        { typ: 'text', text: 'Biobränslen är bara bra för klimatet om två saker gäller. Det måste växa upp nya växter som tar upp lika mycket koldioxid igen. Och man får inte ha använt fossil energi för att göra bränslet.' },
        { typ: 'text', text: 'Därför kan biobränslen vara bättre än fossila bränslen. Men de påverkar också klimatet.' }
      ]
    },
    {
      id: 'bransle', titel: 'Etanol, biogas och biodiesel',
      block: [
        { typ: 'rubrik', text: 'Etanol görs av socker' },
        { typ: 'text', text: '*Etanol* kan göras av sockerrör, majs och vete. Det går till så här:' },
        { typ: 'numrerad', punkter: [
          'Stärkelsen i majs och vete bryts ner till socker. Sockerrör innehåller redan socker.',
          'Jästsvampar äter sockret. Det kallas *jäsning*.',
          'Vid jäsningen bildas etanol och koldioxid.'
        ] },
        { typ: 'text', text: 'Etanol blandas i bensin. Det finns också ett bränsle som heter E85, som mest består av etanol.' },
        { typ: 'text', text: 'En liter etanol ger mindre energi än en liter bensin. Därför kommer bilen inte lika långt på en tank E85.' },
        { typ: 'text', text: 'Etanol är en alkohol. Mer om alkoholer läser du i ett senare delkapitel.' },
        { typ: 'rubrik', text: 'Biogas görs av avfall' },
        { typ: 'text', text: '*Biogas* görs av matavfall, gödsel och avloppsslam. Det går till så här:' },
        { typ: 'numrerad', punkter: [
          'Avfallet läggs i en sluten tank som kallas *rötkammare*.',
          'Där finns inget syre. Mikroorganismer bryter ner avfallet. Det kallas *rötning*.',
          'Det bildas en gas som är en blandning av metan och koldioxid.',
          'Koldioxiden tas bort. Kvar blir nästan bara metan, som kan användas som bränsle i bilar och bussar.'
        ] },
        { typ: 'text', text: 'Det som blir kvar i rötkammaren kallas *rötrest*. Den kan bli gödsel på åkrarna.' },
        { typ: 'text', text: 'Metanet i biogas är samma ämne som metanet i naturgas. Skillnaden är att biogasen är förnybar och naturgasen fossil.' },
        // [BILD K2: ny, k3-k2, se Standard. Bildtext Enkel: Avfall blir gas och gödsel]
        { typ: 'figur', namn: 'bild', bild: 'img/k3-k2.svg', bredd: 440, hojd: 222, beskrivning: 'Matavfall, gödsel och slam bryts ner utan syre i en rötkammare. Gasen renas från koldioxid och blir fordonsgas. Det som blir kvar blir gödsel.', bildtext: 'Avfall blir gas och gödsel.' },
        { typ: 'rubrik', text: 'Biodiesel görs av rapsolja' },
        { typ: 'text', text: '*Biodiesel* görs av olja från växter. I Sverige används ofta rapsolja. En vanlig sorts biodiesel heter *RME*. Den görs genom att rapsolja får reagera med metanol.' }
      ]
    },
    {
      id: 'nackdelar', titel: 'Biobränslen har också nackdelar',
      block: [
        { typ: 'rubrik', text: 'Åkern kan ge mat eller bränsle' },
        { typ: 'text', text: 'Om en åker används för att odla bränsle kan den inte användas för att odla mat. Då kan maten bli dyrare.' },
        { typ: 'text', text: 'Om skog huggs ner för att odla bränsle försvinner kolet i träden. Djur och växter förlorar också sina livsmiljöer.' },
        // [BILD K3: ny, k3-k3, se Standard. Bildtext Enkel: Raps kan bli bränsle eller mat]
        { typ: 'figur', namn: 'bild', bild: 'img/k3-k3.webp', bredd: 1672, hojd: 941, beskrivning: 'Ett gult rapsfält i blom med en traktor och skog bakom.', bildtext: 'Raps kan bli bränsle eller mat.' },
        { typ: 'rubrik', text: 'Det går åt energi att göra bränslet' },
        { typ: 'text', text: 'Traktorer, lastbilar och fabriker behöver energi. Om den energin kommer från fossila bränslen blir det utsläpp av koldioxid ändå.' },
        { typ: 'text', text: 'Biogas kan också läcka ut. Metan är en kraftig växthusgas. Läcker det ut för mycket försvinner fördelen.' },
        { typ: 'rubrik', text: 'Det finns inte mark till allt' },
        { typ: 'text', text: 'Biobränslen kan ersätta en del av de fossila bränslena. Allra bäst är bränsle av sådant som ändå blir över, som matavfall, gödsel och rester från skogen.' },
        { typ: 'text', text: 'Men det finns inte tillräckligt med mark för att ersätta alla fossila bränslen som används i dag.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: kolet i ett biobränsle togs ur luften nyligen och går tillbaka dit, men biobränslen tar mark och energi och kan inte ersätta alla fossila bränslen.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Ett biobränsle görs av växter, alger eller avfall. Det är förnybart.',
          'Kolet i ett biobränsle togs ur luften för bara några år sedan.',
          'Etanol görs genom jäsning av socker.',
          'Biogas görs av avfall i en rötkammare.',
          'Biodiesel, som RME, görs av rapsolja.',
          'Biobränslen tar mark och energi, och de räcker inte för att ersätta alla fossila bränslen.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
