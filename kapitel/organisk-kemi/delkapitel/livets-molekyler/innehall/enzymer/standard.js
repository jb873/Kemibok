/* 📘 STANDARD – ur doc/leveranser/livets-molekyler/Kap2-D6-D-Enzymer-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Enzymer gör livets kemiska reaktioner möjliga' },
        { typ: 'text', text: 'När du tuggar en bit bröd börjar stärkelsen i brödet brytas ner redan i munnen. När du bakar bröd bildas koldioxid som får degen att jäsa. När du tvättar en tröja kan fettfläckar försvinna även om tvättvattnet inte är särskilt varmt.' },
        { typ: 'text', text: 'Gemensamt för alla dessa exempel är att de kemiska reaktionerna sker med hjälp av enzymer. Enzymer finns i alla levande organismer och deltar i nästan alla kemiska reaktioner som gör livet möjligt.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad ett enzym är och vilka två funktioner enzymerna har',
          'hur enzymets form avgör vilken reaktion det kan hjälpa till med',
          'hur enzymer bryter ner maten till mindre molekyler',
          'vilken roll enzymerna har vid cellandningen',
          'hur människor använder enzymer i vardagen och inom industrin'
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
        { typ: 'text', text: 'I texten om förbränningen läste du om katalysatorn i en bil. Den får kemiska reaktioner i avgaserna att gå snabbare utan att själv förbrukas.' },
        { typ: 'text', text: 'Även i levande organismer finns katalysatorer. De kallas *enzymer|enzym*. Nästan alla enzymer är proteiner.' },
        { typ: 'text', text: 'I kroppen pågår hela tiden kemiska reaktioner. Stora molekyler bryts ner till mindre molekyler, nya ämnen byggs upp och energi frigörs genom cellandningen.' },
        { typ: 'text', text: 'Många av dessa reaktioner skulle kunna ske även utan enzymer. Vid kroppstemperatur skulle de däremot gå så långsamt att livet inte skulle fungera.' },
        { typ: 'text', text: 'Med hjälp av enzymer kan reaktionerna ske tillräckligt snabbt vid den temperatur som finns i kroppen.' },
        { typ: 'rubrik', text: 'Enzymerna har två funktioner' },
        { typ: 'text', text: 'Enzymerna har två viktiga funktioner i levande organismer.' },
        { typ: 'text', text: 'Den första funktionen är att få kemiska reaktioner att gå snabbare. Ett enzym kan delta i samma sorts reaktion om och om igen eftersom det inte förbrukas i reaktionen.' },
        { typ: 'text', text: 'Den andra funktionen är att göra det möjligt för kroppen att styra vilka kemiska reaktioner som sker och när de sker.' },
        { typ: 'text', text: 'Det finns många olika enzymer, och varje enzym hjälper till med en bestämd typ av reaktion. Genom att reglera vilka enzymer som bildas och vilka som är aktiva kan cellerna styra sina kemiska reaktioner.' },
        { typ: 'text', text: 'När kroppen behöver bygga upp ett ämne används andra enzymer än när samma ämne ska brytas ner.' },
        { typ: 'rubrik', text: 'Ett enzym passar en bestämd molekyl' },
        { typ: 'text', text: 'I texten om proteiner fick du läsa att en kedja av aminosyror viks till en bestämd form. Det är formen som avgör vad proteinet kan göra.' },
        { typ: 'text', text: 'På ett enzym finns ett område där den molekyl som ska förändras kan fästa. Området kallas enzymets *aktiva centrum|aktivt centrum*. Molekylen som enzymet reagerar med kallas *substrat*.' },
        { typ: 'text', text: 'Enzymets aktiva centrum har en form och kemiska egenskaper som passar substratet. Man brukar jämföra det med hur en nyckel passar i ett lås.' },
        { typ: 'text', text: 'När substratet har fäst vid enzymet underlättar enzymet den kemiska reaktionen. De ämnen som bildas lossnar sedan, och enzymet kan användas igen.' },
        // [BILD K1: ny k6-d1, Enzymet och substratet. Förebild SK s. 174–175 och SpK s. 204–205. Modell i tre steg från vänster till höger. 1: ett enzym ritat som en stor rundad form med en urgröpning (aktivt centrum, märkt), och en substratmolekyl vars form passar i urgröpningen. 2: substratet sitter i det aktiva centrumet. 3: substratet har delats i två produkter som lossnar, och enzymet är oförändrat. Enzymet i en färg, substratet i signaturfärg. Alt: ”Ett enzym med en urgröpning som kallas aktivt centrum. En molekyl som passar fäster i urgröpningen, delas i två delar som lossnar, och enzymet är oförändrat efteråt.” Bildtext Standard: ”Substratet passar i enzymets aktiva centrum. Produkterna lossnar, och enzymet kan användas igen.” Bildtext Enkel: ”Molekylen passar i enzymet som en nyckel i ett lås. Enzymet finns kvar efteråt.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-d1.svg', bredd: 680, hojd: 317, beskrivning: 'Ett enzym med en urgröpning som kallas aktivt centrum. En molekyl som passar fäster i urgröpningen, delas i två delar som lossnar, och enzymet är oförändrat efteråt.', bildtext: 'Substratet passar i enzymets aktiva centrum. Produkterna lossnar, och enzymet kan användas igen.' },
        { typ: 'text', text: 'Ett exempel är amylas, som finns i saliven. Amylas kan bryta ner stärkelse men inte cellulosa. Både stärkelse och cellulosa består av långa kedjor av glukos. Skillnaden är hur glukosenheterna sitter ihop. Därför passar stärkelsens bindningar i amylasets aktiva centrum, medan cellulosans bindningar inte gör det.' },
        { typ: 'rubrik', text: 'Temperaturen påverkar enzymets funktion' },
        { typ: 'text', text: 'När temperaturen stiger rör sig molekylerna snabbare. Enzymerna och substraten stöter då oftare på varandra, och reaktionerna går snabbare.' },
        { typ: 'text', text: 'Men det gäller bara upp till en viss temperatur.' },
        { typ: 'text', text: 'Om temperaturen blir för hög förändras enzymets form. Precis som hos andra proteiner kallas det denaturering. När det aktiva centrumet förändras passar substratet inte längre lika bra. Enzymet kan då förlora sin funktion.' },
        { typ: 'text', text: 'Olika enzymer fungerar bäst vid olika temperaturer. Många av människans enzymer fungerar särskilt bra vid kroppstemperatur.' },
        // [BILD K2: ny k6-d2, Temperatur och enzym. Diagram utan siffror på den lodräta axeln. Vågrät axel ”temperatur”, lodrät axel ”hur snabbt reaktionen går”. Kurvan stiger, når en topp och faller sedan brant. Vid toppen texten ”enzymet fungerar bäst”, på den fallande delen ”enzymet denatureras”. En tunn lodrät linje vid toppen märkt ”kroppstemperatur”. Alt: ”Ett diagram där reaktionen går snabbare när temperaturen stiger, upp till en topp vid kroppstemperatur. Vid högre temperatur faller kurvan brant, eftersom enzymet denatureras.” Bildtext Standard: ”Värme gör reaktionen snabbare, tills enzymet denatureras.” Bildtext Enkel: ”Lite värme gör enzymet snabbare. För mycket värme förstör det.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-d2.svg', bredd: 620, hojd: 361, beskrivning: 'Ett diagram där reaktionen går snabbare när temperaturen stiger, upp till en topp vid kroppstemperatur. Vid högre temperatur faller kurvan brant, eftersom enzymet denatureras.', bildtext: 'Värme gör reaktionen snabbare, tills enzymet denatureras.' }
      ]
    },
    {
      id: 'matspjalkning', titel: 'Enzymer bryter ner maten till mindre molekyler',
      block: [
        { typ: 'rubrik', text: 'Enzymer hjälper till att bryta bindningar med hjälp av vatten' },
        { typ: 'text', text: 'Maten innehåller bland annat kolhydrater, fetter och proteiner. Många av dessa ämnen består av stora molekyler som behöver delas upp i mindre delar.' },
        { typ: 'text', text: 'Nedbrytningen av maten kallas *matspjälkning*.' },
        { typ: 'text', text: 'I de tidigare texterna om kolhydrater, fetter och proteiner har du mött hydrolys. Vid hydrolys används vatten för att bryta en kemisk bindning. Enzymer får dessa reaktioner att gå snabbt vid kroppstemperatur.' },
        { typ: 'text', text: 'Ett enzym som bryter ner en stor molekyl kan jämföras med en sax som klipper på bestämda ställen. Olika enzymer behövs för att bryta olika slags bindningar.' },
        { typ: 'rubrik', text: 'Amylas och laktas bryter ner kolhydrater' },
        { typ: 'text', text: 'Redan i munnen börjar enzymet *amylas* i saliven att bryta ner stärkelse. De långa kedjorna delas upp i kortare delar, bland annat maltos. Andra enzymer fortsätter sedan nedbrytningen tills glukos har bildats.' },
        { typ: 'text', text: 'Det förklarar varför en bit bröd kan börja smaka sött om man tuggar den länge. När stärkelsen bryts ner bildas mindre sockerarter som smakar sött.' },
        { typ: 'text', text: 'Enzymet *laktas* bryter i stället ner mjölksocker, laktos. Vid hydrolysen delas laktosen upp i de båda enkla sockerarterna glukos och galaktos.' },
        { typ: 'text', text: 'Amylas och laktas arbetar alltså båda med kolhydrater, men de passar olika molekyler.' },
        { typ: 'rubrik', text: 'Pepsin bryter ner proteiner och lipaser bryter ner fett' },
        { typ: 'text', text: 'I magsäcken finns enzymet *pepsin*, som bryter ner proteiner.' },
        { typ: 'text', text: 'Saltsyran i magsäcken gör att många av matens proteiner denatureras. De vecklas ut så att pepsinet lättare kommer åt bindningarna mellan aminosyrorna.' },
        { typ: 'text', text: 'Pepsinet delar de långa proteinkedjorna i kortare kedjor. Andra enzymer fortsätter sedan nedbrytningen till enskilda aminosyror.' },
        { typ: 'text', text: 'Enzymer som bryter ner fett kallas *lipaser|lipas*. Som du läste i texten om fetter kan fettets esterbindningar brytas genom hydrolys. Då frigörs fettsyror och glycerol.' },
        { typ: 'text', text: 'Efter matspjälkningen finns bland annat glukos, aminosyror, glycerol och fettsyror. Dessa molekyler är tillräckligt små för att tas upp genom tarmväggen och transporteras vidare i kroppen, bland annat med blodet.' }
      ]
    },
    {
      id: 'cellerna', titel: 'Enzymer styr reaktionerna i cellerna',
      block: [
        { typ: 'rubrik', text: 'Cellandningen sker i många små steg' },
        { typ: 'text', text: 'När socker brinner reagerar det med syrgas. Då bildas koldioxid och vatten, samtidigt som energi frigörs i form av värme och ljus.' },
        { typ: 'text', text: 'Vid cellandningen reagerar också glukos med syrgas. Även då bildas koldioxid och vatten och energi frigörs.' },
        { typ: 'text', text: 'Skillnaden är hur reaktionerna går till.' },
        { typ: 'text', text: 'Cellandningen består av en lång rad kemiska reaktioner som följer på varandra. Vid varje steg förändras molekylerna. De ämnen som bildas i ett steg används sedan i nästa.' },
        { typ: 'text', text: 'Varje steg i denna kedja av reaktioner har sitt eget enzym.' },
        { typ: 'text', text: 'På så sätt frigörs energin lite i taget. Cellerna kan då ta tillvara en del av energin och använda den till andra kemiska reaktioner. En del av energin överförs också till omgivningen som värme.' },
        // [BILD K3: ny k6-d3, Förbränning och cellandning. Förebild SpK s. 206. Två diagram bredvid varandra med samma höjd. Till vänster ”förbränning”: glukos och syrgas högst upp, en enda stor pil rakt ner till koldioxid och vatten, med en flamma och texten ”all energi på en gång”. Till höger ”cellandning”: samma start och slut, men en trappa med många små steg, varje steg märkt med en liten enzymsymbol, och texten ”lite energi i varje steg”. Alt: ”Två diagram. Vid förbränning går glukos och syrgas i ett enda steg till koldioxid och vatten, och all energi frigörs på en gång. Vid cellandning sker samma sak i en trappa av små steg, med ett enzym i varje steg.” Bildtext Standard: ”Samma start och samma slut. I cellandningen frigörs energin i många små steg, ett enzym för varje steg.” Bildtext Enkel: ”Cellandningen är en trappa med många små steg.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-d3.svg', bredd: 680, hojd: 370, beskrivning: 'Två diagram. Vid förbränning går glukos och syrgas i ett enda steg till koldioxid och vatten, och all energi frigörs på en gång. Vid cellandning sker samma sak i en trappa av små steg, med ett enzym i varje steg.', bildtext: 'Samma start och samma slut. I cellandningen frigörs energin i många små steg, ett enzym för varje steg.' },
        { typ: 'rubrik', text: 'Enzymer kan också bygga upp molekyler' },
        { typ: 'text', text: 'Hittills har flera av exemplen handlat om hur enzymer hjälper till att bryta ner stora molekyler. Men enzymer hjälper också till att bygga upp större molekyler av mindre delar.' },
        { typ: 'text', text: 'I växter finns till exempel enzymer som hjälper till att sätta ihop glukosenheter till långa kedjor av stärkelse. Andra enzymer deltar när cellerna bygger upp fett eller tillverkar nya proteiner.' },
        { typ: 'text', text: 'Bilden av enzymet som en sax passar därför bara när enzymet hjälper till att bryta bindningar. Andra enzymer hjälper till att bilda nya bindningar mellan atomer.' },
        { typ: 'text', text: 'Genom att olika enzymer används vid nedbrytning och uppbyggnad kan cellerna styra båda processerna.' }
      ]
    },
    {
      id: 'anvandning', titel: 'Människan använder enzymer i vardagen och inom industrin',
      block: [
        { typ: 'rubrik', text: 'Enzymer i tvättmedel bryter ner fläckar' },
        { typ: 'text', text: 'En fettfläck, en äggfläck och en fläck av potatismos innehåller olika slags molekyler. Därför kan ett tvättmedel innehålla flera olika enzymer.' },
        { typ: 'text', text: 'Lipaser bryter ner fettfläckar. Enzymer som kallas *proteaser|proteas* bryter ner proteiner, till exempel proteiner från ägg. Amylas bryter ner stärkelse från bland annat potatis.' },
        { typ: 'text', text: 'När de stora molekylerna har delats upp i mindre delar blir det lättare att få bort fläckarna från tyget.' },
        { typ: 'text', text: 'Enzymerna gör att tvättmedlet kan fungera redan vid låg temperatur. Det minskar mängden energi som behövs för att värma tvättvattnet.' },
        { typ: 'rubrik', text: 'Enzymer används för att tillverka mjölkprodukter' },
        { typ: 'text', text: 'Laktosfri mjölk kan tillverkas genom att enzymet laktas tillsätts till vanlig mjölk. Laktaset bryter ner mjölksockret genom samma kemiska reaktion som vid matspjälkningen.' },
        { typ: 'text', text: 'Vid osttillverkning används *löpe*. Det innehåller ett enzym som förändrar ett av mjölkens proteiner så att proteinerna börjar klumpa ihop sig.' },
        { typ: 'text', text: 'Proteinerna koagulerar, som du läste i texten om proteiner. Då bildas en fastare massa som kan skiljas från vätskan och bearbetas vidare till ost.' },
        // [BILD K4: ny k6-d4, Ost. AI-foto: en stor kastrull eller ett ostkar med vit, fast ostmassa som skurits i kuber, i gulaktig vassle. En hand med en ostkniv i kanten. Inga etiketter eller varumärken. Alt: ”Vit ostmassa skuren i kuber i en gulaktig vätska.” Bildtext Standard: ”Löpets enzym får mjölkens proteiner att koagulera till ostmassa.” Bildtext Enkel: ”Ett enzym gör mjölk till ostmassa.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-d4.webp', bredd: 1536, hojd: 1024, beskrivning: 'Vit ostmassa skuren i kuber i en gulaktig vätska.', bildtext: 'Löpets enzym får mjölkens proteiner att koagulera till ostmassa.' },
        { typ: 'rubrik', text: 'Jästens enzymer får degen att jäsa' },
        { typ: 'text', text: 'När man bakar bröd med jäst använder man enzymer som finns i jästcellerna.' },
        { typ: 'text', text: 'Enzymerna hjälper till att bryta ner socker genom en rad kemiska reaktioner. Vid jäsningen bildas bland annat koldioxid och etanol.' },
        { typ: 'text', text: 'Koldioxiden bildar små gasbubblor som stannar kvar i degen. När mängden koldioxid ökar blir bubblorna större och degen jäser.' },
        { typ: 'rubrik', text: 'Bakterier tillverkar enzymer åt industrin' },
        { typ: 'text', text: 'Många av de enzymer som används inom industrin tillverkas av bakterier. Olika bakterier kan bilda olika slags enzymer.' },
        { typ: 'text', text: 'Enzymerna kan sedan skiljas från bakterierna, renas och användas i exempelvis tvättmedel eller vid tillverkning av livsmedel.' },
        { typ: 'text', text: 'Industrin utnyttjar därmed samma egenskaper hos enzymerna som levande organismer gör. De får bestämda kemiska reaktioner att gå snabbare utan att själva förbrukas.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Enzymer är katalysatorer i levande organismer. Nästan alla enzymer är proteiner.',
          'Enzymer har två funktioner. De får reaktioner att gå snabbare och gör det möjligt att styra vilka reaktioner som sker och när.',
          'Enzymets form avgör vilket substrat som passar i det aktiva centrumet. För hög temperatur kan förändra formen och förstöra enzymets funktion.',
          'Vid matspjälkningen hjälper bland annat amylas, laktas, pepsin och lipaser till att bryta ner stora molekyler genom hydrolys.',
          'Cellandningen sker i många små steg med olika enzymer. Därför frigörs energin ur glukosen lite i taget. Enzymer kan också hjälpa till att bygga upp nya molekyler.',
          'Människan använder enzymer i bland annat tvättmedel och vid tillverkning av laktosfri mjölk, ost och bröd. Många enzymer som används inom industrin tillverkas av bakterier.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
