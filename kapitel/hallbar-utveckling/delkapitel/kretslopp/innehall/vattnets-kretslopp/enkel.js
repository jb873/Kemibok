/* 📗 ENKEL – ur doc/leveranser/hallbar-utveckling/Kap4-D3-A-Vattnets-kretslopp-alla-nivaer-v3.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En vattenmolekyl kan resa från havet till marken och tillbaka' },
        { typ: 'text', text: 'Vattnet du dricker i dag kan ha varit en del av havet, ett moln och en snöflinga. Vattnet på jorden går runt, runt. I den här texten får du följa vattnets resa, och se vad de små vattenmolekylerna gör på vägen.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur vattnet rör sig i ett *kretslopp*, från havet via luften och marken tillbaka till havet',
          'hur *avdunstning* och *kondensation* förklaras med molekylernas *rörelseenergi*',
          'hur *densitet* får varm och fuktig luft att stiga och is att flyta'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'kretsloppet', titel: 'Vattnet rör sig i ett kretslopp som drivs av solen',
      block: [
        { typ: 'rubrik', text: 'Vattnets resa' },
        // [BILD A1: vattnets kretslopp, förlopp med numrerade steg]
        { typ: 'figur', namn: 'bild', bild: 'img/h3-a1.svg', bredd: 880, hojd: 530, beskrivning: 'Vattnets kretslopp i sex steg: vatten avdunstar från havet och kondenserar till ett moln, vinden för molnet in över land, nederbörd faller över fjället, ytvatten rinner i bäck, sjö och å, grundvatten rör sig långsamt i marken och vattnet rinner tillbaka till havet.', bildtext: 'Följ siffrorna. Vattnet går från havet upp i luften, ner som regn och tillbaka till havet.' },
        { typ: 'text', text: 'Ett *kretslopp* är när något hela tiden flyttar sig och kommer tillbaka till där det började. Vattnet går i ett kretslopp. Det är solen som ger energin. Resan går så här:' },
        { typ: 'numrerad', punkter: [
          'Solen värmer havet, sjöarna och marken. Vatten avdunstar och blir vattenånga i luften. Växterna släpper också ut vattenånga genom bladen.',
          'Den fuktiga luften stiger och blir kallare. Vattenångan blir små droppar, och det bildas moln.',
          'Dropparna faller som *nederbörd*, alltså regn eller snö.',
          'En del av vattnet rinner på marken till bäckar, åar och sjöar. Vatten i sjöar och vattendrag kallas *ytvatten*.',
          'En del sjunker ner i marken och blir *grundvatten*. Grundvattnet rör sig långsamt och kommer fram i källor och sjöar.',
          'Till sist rinner vattnet ut i havet i åar och älvar. Där börjar resan om.'
        ] },
        { typ: 'rubrik', text: 'Vattnet kan stanna på vägen' },
        { typ: 'text', text: 'Ibland stannar vattnet länge på ett ställe. Snö och is kan ligga i många månader innan de smälter. Växterna suger upp vatten med rötterna. Men förr eller senare fortsätter vattnet sin resa.' },
        { typ: 'text', text: 'Nästan allt vatten på jorden är salt havsvatten. Bara ungefär 3 av 100 droppar är sötvatten, och det mesta av det är is vid polerna och i glaciärer. Det vatten vi kan dricka är alltså mycket lite. Därför behöver vi vara rädda om det.' }
      ]
    },
    {
      id: 'avdunstning', titel: 'Molekylerna knuffas ut i luften',
      block: [
        { typ: 'rubrik', text: 'Molekylerna krockar hela tiden' },
        { typ: 'text', text: 'Vatten består av vattenmolekyler. De ligger aldrig stilla. De rör sig hela tiden och krockar med varandra. Energin som något har för att det rör sig kallas *rörelseenergi*. Ju varmare vattnet är, desto snabbare rör sig molekylerna i genomsnitt. Men alla har inte samma fart. Några är långsamma och några är snabba.' },
        { typ: 'rubrik', text: 'En knuff ut i luften' },
        { typ: 'text', text: 'När två molekyler krockar kan den ena få en knuff och fart. Om det händer i vattenytan kan molekylen bli så snabb att den slits loss från de andra. Då lämnar den vattnet och flyger ut i luften som gas. Det kallas *avdunstning*.' },
        // [BILD A2: en snabb molekyl lämnar vattenytan, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h3-a2.svg', bredd: 440, hojd: 220, beskrivning: 'Vattenmolekyler i en vätska med olika långa fartlinjer. En molekyl i ytan har fått en knuff och lämnar vätskan. Ovanför finns några glesa molekyler som gas.', bildtext: 'Den snabba molekylen har fått en knuff och flyger ut i luften.' },
        { typ: 'rubrik', text: 'Avdunstning sker hela tiden' },
        { typ: 'text', text: 'Vattnet behöver inte koka för att avdunsta. En vattenpöl torkar upp även en sval dag. Men när vattnet är varmt går det fortare, eftersom fler molekyler är tillräckligt snabba.' },
        { typ: 'rubrik', text: 'Därför kyler svett' },
        { typ: 'text', text: 'Det är de snabbaste molekylerna som försvinner. De som blir kvar är långsammare, och då blir vattnet kallare. Det är därför du blir sval när svetten avdunstar från huden.' },
        { typ: 'rubrik', text: 'Vattenånga syns inte' },
        { typ: 'text', text: '*Vattenånga* är vatten som gas, och den är osynlig. Det som syns över en kastrull med kokande vatten är inte ånga. Det är små vattendroppar som har bildats när ångan kylts av i luften. Dimma och moln är också små droppar. I moln kan det också finnas iskristaller.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: vattenmolekylerna försvinner aldrig, de flyttar bara mellan havet, luften och marken.' }
      ]
    },
    {
      id: 'densitet', titel: 'Densiteten styr hur vatten och luft rör sig',
      block: [
        { typ: 'rubrik', text: 'Varm luft stiger' },
        { typ: 'text', text: '*Densitet* är hur stor massa något har i förhållande till hur stor plats det tar. När luft värms rör sig molekylerna snabbare och tar mer plats. Då får luften lägre densitet än den kalla luften runt omkring. Därför stiger varm luft.' },
        { typ: 'rubrik', text: 'Fuktig luft har lägre densitet än torr luft' },
        // [BILD A3: torr och fuktig luft i samma volym, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h3-a3.svg', bredd: 440, hojd: 232, beskrivning: 'Två rutor med tio molekyler var. Torr luft har kväve- och syremolekyler. Fuktig luft har två vattenmolekyler i stället för en kvävemolekyl och en syremolekyl. Vatten väger 18 u, kväve 28 u och syre 32 u.', bildtext: 'Lika många molekyler i båda. Vattenmolekylerna väger minst, så den fuktiga luften är lättare.' },
        { typ: 'text', text: 'Det låter konstigt, men fuktig luft har lägre densitet än torr luft. Luften består mest av kvävemolekyler och syremolekyler. En kvävemolekyl har massan 28 u och en syremolekyl 32 u. En vattenmolekyl har bara massan 18 u. När vattenmolekyler tar plats i luften i stället för några kväve- och syremolekyler, får luften lägre densitet.' },
        { typ: 'rubrik', text: 'Moln bildas när luften kyls' },
        { typ: 'text', text: 'När den fuktiga luften stiger blir den kallare. Vattenmolekylerna rör sig då långsammare och samlas i små droppar. Det kallas *kondensation*. Många droppar tillsammans blir ett moln. När dropparna har blivit tillräckligt stora faller de som regn.' },
        { typ: 'rubrik', text: 'Is flyter' },
        { typ: 'text', text: 'När vatten fryser till is ställer sig molekylerna i ett mönster med mer tomrum. Isen tar därför mer plats än vattnet. Det gör att is har lägre densitet än vatten och flyter. Därför fryser sjöar uppifrån. Under isen finns vatten där fiskarna kan leva hela vintern.' },
        // [BILD A4: vattenmolekyler i flytande vatten och i is, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h3-a4.svg', bredd: 440, hojd: 204, beskrivning: 'Till vänster vattenmolekyler tätt och oordnat i flytande vatten. Till höger vattenmolekyler i ett sexkantigt mönster med hålrum i is.', bildtext: 'Isen har mer tomrum mellan molekylerna. Därför är is lättare än vatten.' },
        { typ: 'rubrik', text: 'Samma vatten i miljarder år' },
        { typ: 'text', text: 'Inga vattenmolekyler försvinner i kretsloppet. Det säger materiaprincipen. Vattnet på jorden har gått runt i miljarder år. Kretsloppet renar också vattnet. När havsvatten avdunstar blir saltet kvar i havet, och regnet blir sötvatten.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Vattnet avdunstar, blir moln, faller som regn eller snö och rinner tillbaka till havet som ytvatten och grundvatten.',
          'Molekylerna i vatten rör sig och krockar. De snabbaste knuffas ut i luften. Det kallas avdunstning, och det kyler vattnet som blir kvar.',
          'Vattenånga syns inte. Moln och dimma är små droppar.',
          'Varm och fuktig luft har lägre densitet och stiger. Is har lägre densitet än vatten och flyter.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
