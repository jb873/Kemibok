/* 📘 STANDARD – ur doc/leveranser/amnens-egenskaper/Kap1-D6-B-Aggregationsformer-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Is, vatten och ånga är samma ämne' },
        { typ: 'text', text: 'Is, flytande vatten och vattenånga består av precis samma sorts vattenmolekyler. Skillnaden ligger i hur molekylerna rör sig och hur tätt de sitter. Med hjälp av partikelmodellen kan vi förklara vad som händer när ett ämne värms eller kyls.' },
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
        { typ: 'rubrik', text: 'Ett ämne kan vara fast, flytande eller gas' },
        { typ: 'text', text: 'De tre *aggregationsformerna|aggregationsform* är fast form, flytande form och gasform. En aggregationsform kallas också aggregationstillstånd eller fas. Många ämnen kan finnas i alla tre formerna beroende på temperaturen och trycket.' },
        { typ: 'text', text: 'Atomer, molekyler och joner kallas med ett gemensamt namn för *partiklar|partikel*.' },
        { typ: 'text', text: 'I fast form sitter partiklarna tätt tillsammans. De har bestämda platser där de vibrerar fram och tillbaka. Ett fast ämne har därför en bestämd form och volym.' },
        { typ: 'text', text: 'I flytande form ligger partiklarna fortfarande tätt, men de kan glida förbi varandra. En vätska har en bestämd volym men tar formen av kärlet som den finns i.' },
        { typ: 'text', text: 'I gasform befinner sig partiklarna långt ifrån varandra. De rör sig snabbt och fritt åt alla håll. En gas fyller därför hela det kärl som den finns i.' },
        // [BILD B1: de tre aggregationsformerna i partikelmodellen, struktur: tre lika stora kärl, fast form med partiklar tätt i ett mönster och korta vibrationsstreck, flytande form med partiklar tätt men oordnade och korta rörelsepilar, gasform med få partiklar långt isär och längre rörelsepilar åt olika håll. Allmänna runda partiklar, inte vattenmolekyler]
        { typ: 'figur', namn: 'bild', bild: 'img/m6-b1.svg', bredd: 440, hojd: 168, beskrivning: 'Tre kärl med partiklar: tätt i ett mönster i fast form, tätt men oordnat i flytande form och långt isär i gasform.', bildtext: 'I fast form vibrerar partiklarna på sina platser, i flytande form glider de förbi varandra och i gasform rör de sig fritt.' },
        { typ: 'text', text: 'Samma mängd av ett ämne tar mycket större plats som gas än som vätska. När vatten kokar vid normalt lufttryck tar vattenångan ungefär 1 700 gånger större plats än det flytande vattnet. Gasen har därför mycket lägre densitet. Densitet förklaras i nästa text.' },
        { typ: 'rubrik', text: 'Temperaturen visar hur snabbt partiklarna rör sig' },
        { typ: 'text', text: 'Partiklarna i ett ämne rör sig hela tiden. *Temperaturen|temperatur* är ett mått på partiklarnas genomsnittliga rörelseenergi. Ju högre temperaturen är, desto snabbare rör sig partiklarna i genomsnitt.' },
        { typ: 'text', text: 'När temperaturen stiger får partiklarna mer *rörelseenergi*. I ett fast ämne vibrerar de allt kraftigare. Till slut kan de lämna sina bestämda platser och börja glida förbi varandra. Ämnet övergår då till flytande form.' }
      ]
    },
    {
      id: 'byta-form', titel: 'Ett ämne kan byta aggregationsform',
      block: [
        { typ: 'rubrik', text: 'Ämnen smälter, stelnar, förångas och kondenserar' },
        { typ: 'text', text: 'När ett ämne övergår från fast till flytande form säger vi att det *smälter|smälta*. Temperaturen då det sker kallas ämnets *smältpunkt*.' },
        { typ: 'text', text: 'När en vätska övergår till fast form säger vi att den *stelnar|stelna*. För vatten säger vi också att det fryser.' },
        { typ: 'text', text: 'När en vätska övergår till gasform säger vi att den *förångas*. När en gas övergår till flytande form säger vi att den *kondenserar|kondensera*. Imman på en badrumsspegel efter en dusch består av små vattendroppar som har bildats när vattenånga kondenserat.' },
        { typ: 'text', text: 'Ett byte av aggregationsform är en fysikalisk förändring. Vattenmolekylerna är desamma i is, flytande vatten och vattenånga.' },
        { typ: 'text', text: 'För att ett ämne ska smälta eller förångas måste det ta upp värme. När ämnet stelnar eller kondenserar avger det lika mycket värme som det tidigare tog upp vid motsvarande förändring. Det stämmer med energiprincipen.' },
        // [BILD B2: övergångarna mellan aggregationsformerna, struktur: fast, flytande och gas som tre rutor i en triangel med pilar åt båda hållen, smälta och stelna mellan fast och flytande, förångas och kondensera mellan flytande och gas, sublimera från fast till gas och en pil utan namn från gas till fast (frost). Pilarna åt ena hållet märkta ”tar upp värme”, åt andra ”avger värme”]
        { typ: 'figur', namn: 'bild', bild: 'img/m6-b2.svg', bredd: 440, hojd: 248, beskrivning: 'Fast, flytande och gas med pilar emellan: smälta och stelna, förångas och kondensera, sublimera från fast till gas och direkt från gas till fast som frost.', bildtext: 'Att smälta och förånga kräver värme. När ämnet stelnar eller kondenserar avges lika mycket värme.' },
        { typ: 'rubrik', text: 'Avdunstning och kokning är inte samma sak' },
        { typ: 'text', text: 'Vid *avdunstning* lämnar en del av molekylerna vätskans yta och övergår till gasform. Avdunstning sker vid alla temperaturer där ämnet är flytande. Därför kan en vattenpöl torka en sommardag trots att vattnet inte kokar.' },
        { typ: 'text', text: 'Vid *kokning* bildas bubblor av gas inne i hela vätskan. Temperaturen då vätskan kokar kallas dess *kokpunkt*. Vatten kokar vid 100 °C vid normalt lufttryck.' },
        // [BILD B3: avdunstning och kokning, struktur, jämförelse: till vänster en vattenyta där enstaka molekyler lämnar ytan, ”vid alla temperaturer, bara från ytan”, till höger kokande vatten med gasbubblor inne i vätskan, ”vid kokpunkten, i hela vätskan”]
        { typ: 'figur', namn: 'bild', bild: 'img/m6-b3.svg', bredd: 440, hojd: 246, beskrivning: 'Till vänster lämnar enstaka molekyler en vattenyta. Till höger bildas gasbubblor i hela det kokande vattnet.', bildtext: 'Vid avdunstning lämnar molekyler ytan. Vid kokning bildas gasbubblor i hela vätskan.' },
        { typ: 'rubrik', text: 'Vissa ämnen går direkt från fast form till gas' },
        { typ: 'text', text: 'När ett ämne övergår direkt från fast form till gasform säger vi att det *sublimerar|sublimera*.' },
        { typ: 'text', text: 'Torris är koldioxid i fast form. Vid normalt lufttryck sublimerar torris vid ungefär −78 °C och bildar en kall gas utan att först smälta.' },
        { typ: 'text', text: 'Det omvända kan också hända. Frost på en fönsterruta bildas när vattenånga i luften övergår direkt till fast is.' }
      ]
    },
    {
      id: 'skalor', titel: 'Temperatur mäts med olika skalor',
      block: [
        { typ: 'rubrik', text: 'Celsius- och Fahrenheitskalan utgår från vatten' },
        { typ: 'text', text: 'I Sverige mäter vi vanligtvis temperaturen i *grader Celsius|Celsius* (°C). Vid normalt lufttryck fryser vatten vid 0 °C och kokar vid 100 °C.' },
        { typ: 'text', text: 'I USA används *grader Fahrenheit|Fahrenheit* (°F). På den skalan fryser vatten vid 32 °F och kokar vid 212 °F.' },
        { typ: 'text', text: 'I ett amerikanskt recept kan det därför stå att ugnen ska värmas till 350 °F. Det motsvarar ungefär 180 °C.' },
        { typ: 'rubrik', text: 'Kelvinskalan börjar vid absoluta nollpunkten' },
        { typ: 'text', text: 'När ett ämne kyls rör sig partiklarna allt långsammare. Vid *absoluta nollpunkten*, −273,15 °C, är partiklarnas rörelse så liten som den någonsin kan bli.' },
        { typ: 'text', text: 'Det är den lägsta möjliga temperaturen. Forskare har kommit mycket nära den absoluta nollpunkten, men det går inte att nå ända fram.' },
        { typ: 'text', text: 'Inom naturvetenskapen används ofta *kelvinskalan|kelvin*. Temperaturen mäts då i kelvin (K). Skalan börjar vid absoluta nollpunkten, 0 K, och har lika stora steg som Celsiusskalan.' },
        // [BILD B4: tre temperaturskalor bredvid varandra, struktur: tre termometrar för Celsius, kelvin och Fahrenheit med vågräta linjer genom alla tre vid vattnets kokpunkt (100 °C, 373 K, 212 °F), vattnets fryspunkt (0 °C, 273 K, 32 °F) och absoluta nollpunkten (−273 °C, 0 K, −460 °F)]
        { typ: 'figur', namn: 'bild', bild: 'img/m6-b4.svg', bredd: 440, hojd: 238, beskrivning: 'Tre termometrar för Celsius, kelvin och Fahrenheit med vattnets kokpunkt, vattnets fryspunkt och absoluta nollpunkten markerade på alla tre.', bildtext: 'Samma tre temperaturer på de tre skalorna. Kelvinskalan börjar vid absoluta nollpunkten.' },
        { typ: 'text', text: 'Vatten fryser vid ungefär 273 K och kokar vid ungefär 373 K. För att räkna om från grader Celsius till kelvin med hela tal lägger man till 273.' },
        { typ: 'text', text: 'Eftersom kelvinskalan börjar vid den absoluta nollpunkten finns det inga temperaturer under noll på skalan.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'De tre aggregationsformerna är fast form, flytande form och gasform. I fast form vibrerar partiklarna på sina platser, i flytande form glider de förbi varandra och i gasform rör de sig fritt långt isär.',
          'Temperaturen är ett mått på partiklarnas genomsnittliga rörelseenergi.',
          'Ett ämne smälter, stelnar, förångas, kondenserar och kan sublimera. Det är fysikaliska förändringar. Att smälta och förånga kräver värme, och samma värme avges åt andra hållet.',
          'Avdunstning sker från ytan vid alla temperaturer. Kokning sker i hela vätskan vid kokpunkten.',
          'Vatten fryser vid 0 °C, 32 °F och 273 K och kokar vid 100 °C, 212 °F och 373 K. Absoluta nollpunkten, 0 K eller −273,15 °C, är den lägsta möjliga temperaturen.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
