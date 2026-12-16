/* 📗 ENKEL – ur doc/leveranser/amnens-egenskaper/Kap1-D6-B-Aggregationsformer-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Is, vatten och ånga är samma ämne' },
        { typ: 'text', text: 'En isbit, vattnet i ett glas och ångan från en kastrull ser helt olika ut. Ändå är alla tre samma ämne, vatten. Det enda som skiljer är hur molekylerna rör sig.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vilka de tre *aggregationsformerna|aggregationsform* är och hur *temperaturen|temperatur* hänger ihop med partiklarnas rörelse',
          'vad det heter när ett ämne byter aggregationsform, och skillnaden mellan *avdunstning* och *kokning*',
          'vilka de tre temperaturskalorna är och vad *absoluta nollpunkten* är'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'partiklar', titel: 'Partiklarnas rörelse avgör aggregationsformen',
      block: [
        { typ: 'rubrik', text: 'Partiklar' },
        { typ: 'text', text: 'Atomer, molekyler och joner kallas med ett ord för *partiklar|partikel*. Partiklarna i ett ämne rör sig hela tiden.' },
        { typ: 'rubrik', text: 'Tre former' },
        { typ: 'text', text: 'Ett ämne kan vara fast, flytande eller gas. Det kallas ämnets *aggregationsform*. Ett annat ord är fas.' },
        { typ: 'text', text: 'Fast form: partiklarna sitter tätt på sina platser. De vibrerar, men stannar kvar. Därför har en isbit en bestämd form.' },
        { typ: 'text', text: 'Flytande form: partiklarna ligger tätt, men de kan glida förbi varandra. Därför tar vattnet formen av glaset.' },
        { typ: 'text', text: 'Gasform: partiklarna är långt ifrån varandra och rör sig snabbt åt alla håll. Därför sprids en gas ut i hela rummet.' },
        // [BILD B1: de tre aggregationsformerna i partikelmodellen, struktur: tre lika stora kärl, fast form med partiklar tätt i ett mönster och korta vibrationsstreck, flytande form med partiklar tätt men oordnade och korta rörelsepilar, gasform med få partiklar långt isär och längre rörelsepilar åt olika håll. Allmänna runda partiklar, inte vattenmolekyler]
        { typ: 'figur', namn: 'bild', bild: 'img/m6-b1.svg', bredd: 440, hojd: 168, beskrivning: 'Tre kärl med partiklar: tätt i ett mönster i fast form, tätt men oordnat i flytande form och långt isär i gasform.', bildtext: 'Samma partiklar, tre olika sätt att röra sig.' },
        { typ: 'text', text: 'En gas tar mycket större plats än samma mängd vätska. Vattenånga tar ungefär 1 700 gånger större plats än vattnet den kom från.' },
        { typ: 'rubrik', text: 'Temperatur är rörelse' },
        { typ: 'text', text: '*Temperaturen|temperatur* visar hur snabbt partiklarna rör sig. Varmare betyder snabbare. När du värmer ett ämne får partiklarna mer *rörelseenergi*.' },
        { typ: 'text', text: 'Så här smälter en isbit:' },
        { typ: 'numrerad', punkter: [
          'Isen värms. Molekylerna vibrerar kraftigare.',
          'Till slut vibrerar de så mycket att de lämnar sina platser.',
          'Molekylerna börjar glida förbi varandra.',
          'Isen har blivit flytande vatten.'
        ] },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: aggregationsformen beror på hur mycket partiklarna rör sig, och temperaturen visar hur snabbt de rör sig.' }
      ]
    },
    {
      id: 'byta-form', titel: 'Ett ämne kan byta aggregationsform',
      block: [
        { typ: 'rubrik', text: 'Orden för bytena' },
        { typ: 'text', text: 'Fast till flytande: ämnet *smälter|smälta*. Det sker vid ämnets *smältpunkt*.' },
        { typ: 'text', text: 'Flytande till fast: ämnet *stelnar|stelna*. För vatten säger man att det fryser.' },
        { typ: 'text', text: 'Flytande till gas: ämnet *förångas*.' },
        { typ: 'text', text: 'Gas till flytande: ämnet *kondenserar|kondensera*. Imman på spegeln efter en dusch är vattenånga som har kondenserat till små droppar.' },
        // [BILD B2: övergångarna mellan aggregationsformerna, struktur: fast, flytande och gas som tre rutor i en triangel med pilar åt båda hållen, smälta och stelna mellan fast och flytande, förångas och kondensera mellan flytande och gas, sublimera från fast till gas och en pil utan namn från gas till fast (frost). Pilarna åt ena hållet märkta ”tar upp värme”, åt andra ”avger värme”]
        { typ: 'figur', namn: 'bild', bild: 'img/m6-b2.svg', bredd: 440, hojd: 248, beskrivning: 'Fast, flytande och gas med pilar emellan: smälta och stelna, förångas och kondensera, sublimera från fast till gas och direkt från gas till fast som frost.', bildtext: 'Orden för när ett ämne byter form.' },
        { typ: 'rubrik', text: 'Samma ämne hela tiden' },
        { typ: 'text', text: 'När ett ämne byter form är det fortfarande samma ämne. Is, vatten och ånga består av samma vattenmolekyler. Det är en fysikalisk förändring.' },
        { typ: 'rubrik', text: 'Värme in och värme ut' },
        { typ: 'text', text: 'För att smälta eller förånga ett ämne måste du tillföra värme. När ämnet stelnar eller kondenserar ger det ifrån sig lika mycket värme igen. Energin försvinner inte.' },
        { typ: 'rubrik', text: 'Avdunsta eller koka' },
        { typ: 'text', text: '*Avdunstning*: några molekyler lämnar vattnets yta. Det händer vid alla temperaturer. Därför torkar en vattenpöl fast det inte är 100 grader ute.' },
        { typ: 'text', text: '*Kokning*: det bildas bubblor av gas inne i hela vätskan. Det händer bara vid vätskans *kokpunkt*. Vatten kokar vid 100 °C.' },
        // [BILD B3: avdunstning och kokning, struktur, jämförelse: till vänster en vattenyta där enstaka molekyler lämnar ytan, ”vid alla temperaturer, bara från ytan”, till höger kokande vatten med gasbubblor inne i vätskan, ”vid kokpunkten, i hela vätskan”]
        { typ: 'figur', namn: 'bild', bild: 'img/m6-b3.svg', bredd: 440, hojd: 246, beskrivning: 'Till vänster lämnar enstaka molekyler en vattenyta. Till höger bildas gasbubblor i hela det kokande vattnet.', bildtext: 'Avdunstning från ytan, kokning i hela vätskan.' },
        { typ: 'rubrik', text: 'Direkt från fast till gas' },
        { typ: 'text', text: 'Vissa ämnen går direkt från fast form till gas. Det kallas att de *sublimerar|sublimera*. Torris är fryst koldioxid. Den smälter inte, utan blir gas direkt vid −78 °C.' },
        { typ: 'text', text: 'Det kan också gå åt andra hållet. Frost på en ruta är vattenånga som har blivit is direkt, utan att först bli vatten.' }
      ]
    },
    {
      id: 'skalor', titel: 'Temperatur mäts med olika skalor',
      block: [
        { typ: 'rubrik', text: 'Celsius' },
        { typ: 'text', text: 'I Sverige använder vi *grader Celsius|Celsius*, °C. Vatten fryser vid 0 °C och kokar vid 100 °C.' },
        { typ: 'rubrik', text: 'Fahrenheit' },
        { typ: 'text', text: 'I USA använder man *grader Fahrenheit|Fahrenheit*, °F. Där fryser vatten vid 32 °F och kokar vid 212 °F. Står det 350 °F i ett amerikanskt recept betyder det ungefär 180 °C.' },
        { typ: 'rubrik', text: 'Absoluta nollpunkten' },
        { typ: 'text', text: 'När något kyls rör sig partiklarna långsammare och långsammare. Vid −273,15 °C rör de sig så lite som det någonsin går. Det kallas *absoluta nollpunkten*. Kallare än så kan det inte bli. Forskare har kommit nära, men ingen har nått ända dit.' },
        { typ: 'rubrik', text: 'Kelvin' },
        { typ: 'text', text: 'Forskare använder ofta *kelvin*. Skalan börjar på 0 K vid absoluta nollpunkten. Stegen är lika stora som på Celsiusskalan. Vatten fryser vid 273 K och kokar vid 373 K. Du räknar om från Celsius till kelvin genom att lägga till 273. På kelvinskalan finns inga temperaturer under noll.' },
        // [BILD B4: tre temperaturskalor bredvid varandra, struktur: tre termometrar för Celsius, kelvin och Fahrenheit med vågräta linjer genom alla tre vid vattnets kokpunkt (100 °C, 373 K, 212 °F), vattnets fryspunkt (0 °C, 273 K, 32 °F) och absoluta nollpunkten (−273 °C, 0 K, −460 °F)]
        { typ: 'figur', namn: 'bild', bild: 'img/m6-b4.svg', bredd: 440, hojd: 238, beskrivning: 'Tre termometrar för Celsius, kelvin och Fahrenheit med vattnets kokpunkt, vattnets fryspunkt och absoluta nollpunkten markerade på alla tre.', bildtext: 'Tre skalor, samma temperaturer.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Ett ämne kan vara fast, flytande eller gas. Det kallas aggregationsform.',
          'Temperaturen visar hur snabbt partiklarna rör sig.',
          'Ämnen smälter, stelnar, förångas och kondenserar. Vissa sublimerar. Det är samma ämne hela tiden.',
          'Avdunstning sker från ytan vid alla temperaturer. Kokning sker i hela vätskan vid kokpunkten.',
          'Det finns tre temperaturskalor: Celsius, Fahrenheit och kelvin. Absoluta nollpunkten är 0 K, eller −273,15 °C.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
