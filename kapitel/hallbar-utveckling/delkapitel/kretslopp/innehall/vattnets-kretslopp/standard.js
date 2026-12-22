/* 📘 STANDARD – ur doc/leveranser/hallbar-utveckling/Kap4-D3-A-Vattnets-kretslopp-alla-nivaer-v3.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En vattenmolekyl kan resa från havet till marken och tillbaka' },
        { typ: 'text', text: 'En vattenmolekyl i havet kan hamna i luften och senare falla till marken i en regndroppe. Partikelmodellen hjälper oss att förstå hur vattenmolekyler lämnar en vattenyta, hur moln bildas och varför is flyter.' },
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
        { typ: 'rubrik', text: 'Vatten avdunstar, kondenserar och faller som nederbörd' },
        { typ: 'text', text: 'Ett *kretslopp* är ett förlopp där ett ämne hela tiden förflyttas och återkommer. I vattnets kretslopp rör sig vatten mellan hav, sjöar, mark, luft och levande organismer. Solen ger den energi som driver kretsloppet.' },
        { typ: 'text', text: 'Nästan allt vatten på jorden, omkring 97 procent, är saltvatten i haven. Bara knappt 3 procent är sötvatten, och det mesta av det är bundet som is i glaciärer och inlandsisar. Det sötvatten som finns i sjöar, vattendrag och grundvatten är alltså en mycket liten del av allt vatten, och det är ett skäl till att vattnet behöver användas sparsamt.' },
        { typ: 'text', text: 'Vatten avdunstar från hav, sjöar och fuktig mark. Växter avger också vattenånga genom bladen. När fuktig luft stiger och kyls av kan vattenångan kondensera och bilda små droppar i moln. Vattnet faller så småningom som *nederbörd*, till exempel regn eller snö.' },
        { typ: 'rubrik', text: 'Nederbörden tar sig tillbaka till havet' },
        { typ: 'text', text: 'När nederbörden når marken tar vattnet olika vägar. En del avdunstar igen. En del rinner av på markytan till bäckar, åar och sjöar. Vatten i sjöar och vattendrag kallas *ytvatten*. En del sjunker ner genom marken och fyller hålrummen mellan jordkorn och sprickorna i berget. Det blir *grundvatten*. Grundvattnet rör sig långsamt och kommer fram i källor, sjöar och vattendrag. Växter tar upp vatten från marken med rötterna. Snö och is kan lagra vatten länge innan det smälter.' },
        { typ: 'text', text: 'Både ytvattnet och grundvattnet rinner till sist ut i havet, i bäckar, åar och älvar. Där kan vattnet avdunsta igen, och kretsloppet börjar om.' },
        // [BILD A1: vattnets kretslopp, förlopp med numrerade steg]
        { typ: 'figur', namn: 'bild', bild: 'img/h3-a1.svg', bredd: 880, hojd: 530, beskrivning: 'Vattnets kretslopp i sex steg: vatten avdunstar från havet och kondenserar till ett moln, vinden för molnet in över land, nederbörd faller över fjället, ytvatten rinner i bäck, sjö och å, grundvatten rör sig långsamt i marken och vattnet rinner tillbaka till havet.', bildtext: 'Vattnet avdunstar, kondenserar till moln och faller som nederbörd. Som ytvatten och grundvatten rinner det tillbaka till havet.' }
      ]
    },
    {
      id: 'avdunstning', titel: 'Molekylerna knuffas ut i luften',
      block: [
        { typ: 'rubrik', text: 'Avdunstning sker när snabba molekyler lämnar ytan' },
        { typ: 'text', text: 'Vattenmolekylerna i en vätska rör sig hela tiden och krockar med varandra. Den energi som molekylerna har för att de rör sig kallas *rörelseenergi*. Ju högre temperatur vattnet har, desto större är molekylernas genomsnittliga rörelseenergi. I ett glas vatten har molekylerna olika fart även när hela glaset har samma temperatur.' },
        { typ: 'text', text: 'Vid en krock kan en molekyl få extra fart av en annan molekyl. Om det händer vid vattenytan kan molekylen få tillräckligt hög fart för att slita sig loss från de andra molekylerna och lämna vätskan. När vatten på det sättet övergår till gas vid ytan kallas det *avdunstning*.' },
        // [BILD A2: en snabb molekyl lämnar vattenytan, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h3-a2.svg', bredd: 440, hojd: 220, beskrivning: 'Vattenmolekyler i en vätska med olika långa fartlinjer. En molekyl i ytan har fått en knuff och lämnar vätskan. Ovanför finns några glesa molekyler som gas.', bildtext: 'Molekylerna har olika fart. En molekyl i ytan som får en tillräckligt hård knuff slits loss och blir gas.' },
        { typ: 'text', text: 'Avdunstning sker vid alla temperaturer då vattnet är flytande. En vattenpöl kan därför torka även en sval dag. När vattnet är varmt har fler molekyler tillräckligt hög fart för att lämna ytan. Då går avdunstningen snabbare om förhållandena i övrigt är desamma.' },
        { typ: 'rubrik', text: 'Avdunstning kyler det som blir kvar' },
        { typ: 'text', text: 'Det är framför allt snabba molekyler som lämnar vätskan. Molekylerna som blir kvar får därför i genomsnitt lägre rörelseenergi och vätskan kyls. När svett avdunstar från huden kyls huden på det sättet.' },
        { typ: 'text', text: '*Vattenånga* är vatten i gasform och är osynlig. Det synliga diset över en varm kastrull består av små vattendroppar. Dropparna bildas när vattenångan blandas med svalare luft och kyls av. Dimma består också av små vattendroppar, medan moln kan innehålla både vattendroppar och iskristaller.' }
      ]
    },
    {
      id: 'densitet', titel: 'Densiteten styr hur vatten och luft rör sig',
      block: [
        { typ: 'rubrik', text: 'Varm och fuktig luft stiger' },
        { typ: 'text', text: '*Densitet* är massa per volym. När luft värms rör sig molekylerna snabbare. Om luften kan breda ut sig ökar avståndet mellan molekylerna och samma mängd luft tar större plats. Då blir densiteten lägre. Den varmare luften kan därför stiga i den kallare luften runt omkring.' },
        { typ: 'text', text: 'Vid samma temperatur och tryck har fuktig luft lägre densitet än torr luft. En vattenmolekyl har massan 18 u. En kvävemolekyl har massan 28 u och en syremolekyl 32 u. När vattenmolekyler med mindre massa ersätter en del av kväve- och syremolekylerna blir massan mindre i samma volym luft.' },
        // [BILD A3: torr och fuktig luft i samma volym, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h3-a3.svg', bredd: 440, hojd: 232, beskrivning: 'Två rutor med tio molekyler var. Torr luft har kväve- och syremolekyler. Fuktig luft har två vattenmolekyler i stället för en kvävemolekyl och en syremolekyl. Vatten väger 18 u, kväve 28 u och syre 32 u.', bildtext: 'Lika många molekyler i samma volym. När lätta vattenmolekyler ersätter kväve och syre blir luften lättare.' },
        { typ: 'text', text: 'När luften stiger breder den ut sig och kyls av. Vattenmolekylerna i luften rör sig då långsammare i genomsnitt. Om luften kyls tillräckligt kan vattenmolekyler samlas i små droppar. När vattenånga på det sättet övergår till flytande vatten kallas det *kondensation*. Så kan ett moln bildas. Om dropparna växer och blir tillräckligt stora faller de som regn.' },
        { typ: 'rubrik', text: 'Is flyter på vatten' },
        { typ: 'text', text: 'När vatten fryser ordnar sig molekylerna i ett mönster som tar mer plats än de gjorde i vätskan. Samma mängd vatten får då större volym. Is har därför lägre densitet än flytande vatten och flyter. Sjöar fryser uppifrån och under isen kan det finnas flytande vatten där fiskar och andra djur överlever vintern.' },
        // [BILD A4: vattenmolekyler i flytande vatten och i is, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h3-a4.svg', bredd: 440, hojd: 204, beskrivning: 'Till vänster vattenmolekyler tätt och oordnat i flytande vatten. Till höger vattenmolekyler i ett sexkantigt mönster med hålrum i is.', bildtext: 'I is ordnar sig molekylerna i ett mönster med hålrum. Samma mängd vatten tar därför större plats som is.' },
        { typ: 'text', text: 'När vatten byter form i kretsloppet försvinner inga vattenmolekyler. Det följer materiaprincipen. Samma vattenmolekyler har kunnat cirkulera på jorden i miljarder år. Kretsloppet fungerar också som en naturlig rening, eftersom salt och många andra lösta ämnen blir kvar när vattnet avdunstar.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Vattnet avdunstar, kondenserar till moln och faller som nederbörd. Som ytvatten och grundvatten rinner det tillbaka till havet. Solen driver kretsloppet.',
          'Avdunstning sker när snabba molekyler i ytan får så hög fart att de lämnar vätskan. Det sker vid alla temperaturer och kyler det som blir kvar.',
          'Vattenånga är osynlig. Moln, dimma och diset över en kastrull är små vattendroppar.',
          'Varm och fuktig luft har lägre densitet och stiger, kyls och kondenserar. Is har lägre densitet än vatten och flyter.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
