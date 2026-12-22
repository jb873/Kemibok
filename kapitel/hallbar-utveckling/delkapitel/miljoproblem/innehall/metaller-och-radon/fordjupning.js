/* 📕 FÖRDJUPNING – ur doc/leveranser/hallbar-utveckling/Kap4-D4-D-Metaller-och-radon-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Tid och egenskaper avgör vilka ämnen som blir farliga' },
        { typ: 'text', text: 'Standardtexten säger att radon bildas ur uran och att metylkvicksilver lagras i fisk. Här ser vi varför. Halveringstiderna i radonets kedja förklarar varför just radon når in i våra hus, och metylkvicksilvrets egenskaper förklarar varför det stannar i kroppen. Till sist ser vi att metallerna också är en fråga om resurser.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'radonets plats i uranets sönderfallskedja och varför halveringstiderna har betydelse',
          'varför metylkvicksilver lagras i kroppen',
          'vad *kritiska råvaror|kritisk råvara* är'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'kedjan', titel: 'Radon är ett kort steg i en lång kedja',
      block: [
        { typ: 'rubrik', text: 'Från uran till bly' },
        { typ: 'text', text: 'I Materia läste du om isotoper och halveringstid. Uran-238 sönderfaller i en lång kedja av steg innan det till slut blir stabilt bly. De viktigaste stegen är:' },
        { typ: 'punkter', punkter: [
          'Uran-238, halveringstid omkring 4,5 miljarder år.',
          'Radium-226, halveringstid omkring 1 600 år.',
          'Radon-222, halveringstid omkring 3,8 dygn.',
          'Radondöttrar, till exempel polonium, med halveringstider på minuter.',
          'Bly-206, som är stabilt.'
        ] },
        // [BILD D4: ny h4-d4, radonets sönderfallskedja som punkter under varandra med halveringstider, från uran-238 till bly-206, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-d4.svg', bredd: 440, hojd: 268, beskrivning: 'Radonets sönderfallskedja som punkter under varandra: uran-238, halveringstid 4,5 miljarder år; radium-226, 1 600 år; radon-222, 3,8 dygn; radondöttrar som polonium, minuter; bly-206, stabilt.', bildtext: 'Radonet är det enda steget som är en gas, och halveringstiden räcker för att det ska hinna in i ett hus.' },
        { typ: 'rubrik', text: 'Halveringstiderna förklarar risken' },
        { typ: 'text', text: 'Uranet finns kvar i berget i miljarder år, så radon bildas hela tiden. Radium och uran är fasta ämnen som sitter fast i berget, men radon är en gas. Med en halveringstid på några dygn hinner radonet ta sig ut ur berget och in i ett hus innan det sönderfaller. Radondöttrarna är däremot fasta ämnen med mycket korta halveringstider. De fastnar på damm och i lungorna och sönderfaller där innan kroppen hinner föra bort dem. Det är alltså inte radonet självt utan radondöttrarna som ger det mesta av strålningen i lungorna.' }
      ]
    },
    {
      id: 'metylkvicksilver', titel: 'Metylkvicksilver stannar kvar i kroppen',
      block: [
        { typ: 'rubrik', text: 'Egenskaperna avgör var ämnet hamnar' },
        { typ: 'text', text: 'Kvicksilver som metall eller som enkla joner tas dåligt upp genom tarmen och förs ganska snabbt ut ur kroppen. I metylkvicksilver sitter kvicksilveratomen bunden till en kolatom. Det gör ämnet lättare att ta upp. Det passerar genom cellernas hinnor och binds till proteiner i muskler och i hjärnan. Kroppen gör sig av med det mycket långsamt, och det tar omkring två månader innan halten har halverats. Den som äter fisk ofta hinner alltså få i sig nytt metylkvicksilver innan det gamla har försvunnit, och halten byggs upp. Det är principen om egenskaper och tid från De sex principerna: ett ämne som tas upp lätt och utsöndras långsamt samlas.' }
      ]
    },
    {
      id: 'kritiska', titel: 'Vissa metaller är kritiska resurser',
      block: [
        { typ: 'rubrik', text: 'Metaller som samhället behöver men som är svåra att få tag på' },
        { typ: 'text', text: 'Elbilar, vindkraftverk och mobiler kräver metaller som litium, kobolt och sällsynta jordartsmetaller. EU kallar sådana ämnen *kritiska råvaror|kritisk råvara*, eftersom de är viktiga för samhället och samtidigt bryts på få platser. Omkring 70 procent av världens kobolt bryts till exempel i Kongo-Kinshasa, ofta under svåra arbetsförhållanden. Nära Kiruna har en stor fyndighet med sällsynta jordartsmetaller hittats. Den kan göra Europa mindre beroende av andra länder, men gruvbrytning innebär också ingrepp i naturen och spridning av metaller. Här möts alltså de tre dimensionerna av hållbar utveckling från delkapitel 1: ekologisk, ekonomisk och social.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att radon bildas när uran sönderfaller och att metylkvicksilver lagras i fisk. Det stämmer. Fördjupningen visar att halveringstiderna förklarar varför radonet når oss, att metylkvicksilvrets egenskaper förklarar varför det stannar i kroppen, och att metallerna både är ett miljöproblem och en resurs.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Radon-222 bildas i en lång kedja från uran-238 till bly-206. Med en halveringstid på 3,8 dygn hinner gasen ta sig in i hus, och radondöttrarna sönderfaller i lungorna.',
          'Metylkvicksilver tas lätt upp, binds till proteiner och utsöndras långsamt. Därför byggs halten upp hos den som äter mycket rovfisk.',
          'Kritiska metaller som litium och kobolt behövs för ny teknik men bryts på få platser. Det kopplar ihop miljö, ekonomi och arbetsvillkor.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
