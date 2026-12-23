/* 📗 ENKEL – ur doc/leveranser/livets-molekyler/Kap2-D6-D-Enzymer-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Enzymer gör livets kemiska reaktioner möjliga' },
        { typ: 'text', text: 'När du tuggar på en bit bröd börjar stärkelsen i brödet brytas ner redan i munnen. När du bakar bröd jäser degen, eftersom det bildas koldioxid. När du tvättar en tröja kan en fettfläck försvinna, fast vattnet inte är så varmt. I alla tre fallen är det enzymer som gör att reaktionerna sker. Enzymer finns i allt som lever.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad ett enzym är och vilka två uppgifter det har',
          'varför ett enzym bara passar en bestämd molekyl',
          'hur enzymer delar upp maten i små molekyler',
          'vad enzymerna gör i cellandningen',
          'hur människor använder enzymer'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'katalysator', titel: 'Enzymer får kemiska reaktioner att gå snabbare',
      block: [
        { typ: 'rubrik', text: 'Ett enzym är en katalysator i kroppen' },
        { typ: 'text', text: 'I texten om förbränningen läste du om katalysatorn i en bil. Den gör att reaktionerna i avgaserna går snabbare. Själv förbrukas den inte. I kroppen finns också katalysatorer. De kallas *enzymer|enzym*. Nästan alla enzymer är proteiner.' },
        { typ: 'text', text: 'I kroppen sker hela tiden kemiska reaktioner. Stora molekyler delas upp i små, nya ämnen byggs, och energi frigörs i cellandningen. Utan enzymer skulle reaktionerna gå alldeles för långsamt vid kroppens temperatur. Med enzymer går de tillräckligt snabbt.' },
        { typ: 'rubrik', text: 'Enzymerna har två uppgifter' },
        { typ: 'text', text: 'Enzymerna har två uppgifter:' },
        { typ: 'punkter', punkter: [
          'De gör att reaktionerna går snabbare. Enzymet förbrukas inte, så det kan hjälpa till med samma reaktion om och om igen.',
          'De gör att kroppen kan styra vilka reaktioner som sker och när. Varje enzym hjälper bara till med en bestämd reaktion. Genom att bilda olika enzymer kan cellerna bestämma vilka reaktioner som ska ske.'
        ] },
        { typ: 'rubrik', text: 'Ett enzym passar en bestämd molekyl' },
        { typ: 'text', text: 'I texten om proteiner läste du att formen avgör vad ett protein kan göra. Ett enzym har en grop där en molekyl kan fästa. Gropen kallas enzymets *aktiva centrum|aktivt centrum*. Molekylen som fäster där kallas *substrat*. Gropen har en form som passar substratet, ungefär som ett lås passar en nyckel. Så här går det till:' },
        { typ: 'numrerad', punkter: [
          'Substratet fäster i enzymets aktiva centrum.',
          'Enzymet hjälper till med reaktionen.',
          'De nya ämnena lossnar.',
          'Enzymet är oförändrat och kan användas igen.'
        ] },
        // [BILD K1: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-d1.svg', bredd: 680, hojd: 317, beskrivning: 'Ett enzym med en urgröpning som kallas aktivt centrum. En molekyl som passar fäster i urgröpningen, delas i två delar som lossnar, och enzymet är oförändrat efteråt.', bildtext: 'Molekylen passar i enzymet som en nyckel i ett lås. Enzymet finns kvar efteråt.' },
        { typ: 'text', text: 'Ett exempel är amylas i saliven. Amylas kan bryta ner stärkelse men inte cellulosa. Både stärkelse och cellulosa är kedjor av glukos, men glukosen sitter ihop på olika sätt. Stärkelsens bindningar passar i amylasets aktiva centrum. Cellulosans bindningar gör det inte.' },
        { typ: 'rubrik', text: 'Temperaturen påverkar enzymet' },
        { typ: 'text', text: 'När det blir varmare rör sig molekylerna snabbare. Enzymet och substratet möts oftare, och reaktionen går fortare. Men bara upp till en gräns. Om det blir för varmt ändras enzymets form. Det kallas denaturering, precis som hos andra proteiner. Då passar substratet inte längre, och enzymet slutar fungera. Människans enzymer fungerar bra vid kroppstemperatur.' },
        // [BILD K2: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-d2.svg', bredd: 620, hojd: 361, beskrivning: 'Ett diagram där reaktionen går snabbare när temperaturen stiger, upp till en topp vid kroppstemperatur. Vid högre temperatur faller kurvan brant, eftersom enzymet denatureras.', bildtext: 'Lite värme gör enzymet snabbare. För mycket värme förstör det.' }
      ]
    },
    {
      id: 'matspjalkning', titel: 'Enzymer bryter ner maten till mindre molekyler',
      block: [
        { typ: 'rubrik', text: 'Vatten bryter bindningarna' },
        { typ: 'text', text: 'Maten innehåller kolhydrater, fett och proteiner. Många av molekylerna är för stora för kroppen att ta upp. De måste delas upp i mindre delar. Det kallas *matspjälkning*. Du har redan läst om hydrolys i texterna om kolhydrater, fett och proteiner. Vid hydrolys används vatten för att bryta en bindning. Enzymerna gör att det går snabbt. Ett enzym som delar upp en molekyl är som en sax som klipper på ett bestämt ställe. Olika bindningar behöver olika enzymer.' },
        { typ: 'rubrik', text: 'Amylas och laktas bryter ner kolhydrater' },
        { typ: 'text', text: 'I munnen börjar *amylas* i saliven att bryta ner stärkelse. De långa kedjorna blir kortare, bland annat till maltos. Andra enzymer fortsätter sedan tills det bara finns glukos kvar. Därför kan bröd börja smaka sött om du tuggar länge. Sockret bildas i munnen.' },
        { typ: 'text', text: 'Enzymet *laktas* bryter ner mjölksocker, laktos. Laktosen delas upp i glukos och galaktos.' },
        { typ: 'rubrik', text: 'Pepsin bryter ner proteiner och lipaser bryter ner fett' },
        { typ: 'text', text: 'I magsäcken finns enzymet *pepsin*. Det bryter ner proteiner. Saltsyran i magsäcken gör att proteinerna i maten vecklas ut. Då kommer pepsinet lättare åt bindningarna. Pepsinet delar upp de långa kedjorna i kortare bitar. Andra enzymer delar sedan bitarna i enskilda aminosyror.' },
        { typ: 'text', text: 'Enzymer som bryter ner fett kallas *lipaser|lipas*. De bryter esterbindningarna i fettet, och då bildas fettsyror och glycerol.' },
        { typ: 'text', text: 'När maten har brutits ner finns glukos, aminosyror, glycerol och fettsyror. De är så små att de kan tas upp genom tarmväggen och föras vidare med blodet.' }
      ]
    },
    {
      id: 'cellerna', titel: 'Enzymer styr reaktionerna i cellerna',
      block: [
        { typ: 'rubrik', text: 'Cellandningen sker i många små steg' },
        { typ: 'text', text: 'När socker brinner reagerar det med syrgas. Det bildas koldioxid och vatten, och all energi frigörs på en gång som värme och ljus. I cellandningen reagerar glukos också med syrgas, och det bildas också koldioxid och vatten. Men här sker det i många små steg, ett efter ett. Varje steg har sitt eget enzym. Därför frigörs energin lite i taget. Cellen kan ta vara på en del av energin och använda den. Resten blir värme.' },
        // [BILD K3: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-d3.svg', bredd: 680, hojd: 370, beskrivning: 'Två diagram. Vid förbränning går glukos och syrgas i ett enda steg till koldioxid och vatten, och all energi frigörs på en gång. Vid cellandning sker samma sak i en trappa av små steg, med ett enzym i varje steg.', bildtext: 'Cellandningen är en trappa med många små steg.' },
        { typ: 'rubrik', text: 'Enzymer kan också bygga' },
        { typ: 'text', text: 'Enzymer delar inte bara upp molekyler. De hjälper också till att bygga stora molekyler av små delar. I växter finns enzymer som sätter ihop glukos till stärkelse. Andra enzymer hjälper cellerna att bygga fett och proteiner. Bilden av enzymet som en sax stämmer alltså bara när enzymet delar upp något.' }
      ]
    },
    {
      id: 'anvandning', titel: 'Människan använder enzymer i vardagen och inom industrin',
      block: [
        { typ: 'rubrik', text: 'Enzymer i tvättmedel bryter ner fläckar' },
        { typ: 'text', text: 'En fläck av fett, ägg eller potatismos består av olika molekyler. Därför innehåller tvättmedel flera olika enzymer:' },
        { typ: 'punkter', punkter: [
          'Lipaser bryter ner fett.',
          '*Proteaser|proteas* bryter ner proteiner, till exempel från ägg.',
          'Amylas bryter ner stärkelse, till exempel från potatis.'
        ] },
        { typ: 'text', text: 'När fläckens molekyler har delats upp går de lättare att tvätta bort. Enzymerna fungerar redan i ganska kallt vatten. Då behövs mindre energi för att värma vattnet.' },
        { typ: 'rubrik', text: 'Enzymer används för att göra mjölkprodukter' },
        { typ: 'text', text: 'Laktosfri mjölk görs genom att man tillsätter laktas till vanlig mjölk. Laktaset bryter ner mjölksockret på samma sätt som i kroppen.' },
        { typ: 'text', text: 'När man gör ost tillsätter man *löpe*. Löpe innehåller ett enzym som får mjölkens proteiner att klumpa ihop sig. Proteinerna koagulerar, som du läste i texten om proteiner. Det bildas en fast massa som blir ost.' },
        // [BILD K4: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-d4.webp', bredd: 1536, hojd: 1024, beskrivning: 'Vit ostmassa skuren i kuber i en gulaktig vätska.', bildtext: 'Ett enzym gör mjölk till ostmassa.' },
        { typ: 'rubrik', text: 'Jästens enzymer får degen att jäsa' },
        { typ: 'text', text: 'Jäst innehåller enzymer. När du bakar bryter jästens enzymer ner socker i degen. Då bildas koldioxid och etanol. Koldioxiden blir små bubblor i degen, och degen jäser.' },
        { typ: 'rubrik', text: 'Bakterier gör enzymer åt industrin' },
        { typ: 'text', text: 'Många enzymer som industrin använder tillverkas av bakterier. Enzymerna renas och används sedan i till exempel tvättmedel och mat.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: ett enzym är en katalysator i kroppen. Det gör en bestämd reaktion snabbare utan att förbrukas, och det passar bara sitt eget substrat.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Enzymer är katalysatorer i allt som lever. Nästan alla enzymer är proteiner.',
          'Enzymer gör reaktioner snabbare, och de gör att kroppen kan styra vilka reaktioner som sker.',
          'Substratet passar i enzymets aktiva centrum som en nyckel i ett lås. För mycket värme förstör enzymets form.',
          'I matspjälkningen bryter amylas, laktas, pepsin och lipaser ner maten med hydrolys.',
          'Cellandningen sker i många små steg, ett enzym för varje steg. Enzymer kan också bygga molekyler.',
          'Enzymer används i tvättmedel och för att göra laktosfri mjölk, ost och bröd.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
