/* Läsa-boken – skriven av verktyg/plugg-lasbok.js ur doc/leveranser/plugg/Plugg-VA-Undersoka-granska-och-argumentera-v1.md. Ändra inte här: ändra källan och kör
 * verktyget. Texten är den godkända leveransen, ordagrant. */
Bok.niva('repetitionsbok', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Naturvetenskap är ett sätt att pröva det man tror' },
        { typ: 'text', text: 'Det här är en sammanfattning av kapitlet Vetenskapligt arbete. Det handlar om hur ny kunskap växer fram, hur en undersökning planeras och förbättras och hur man granskar källor och argument. Det mesta känner du igen. Här binds det ihop med samma exempel som i kapitlet: van Helmonts pilträd, brustabletten i kallt och varmt vatten, tvättbollen och fotbollsplanen med konstgräs.' },
        { typ: 'text', text: 'Det här repeterar du:' },
        { typ: 'punkter', punkter: [
          'erfarenhet, hypotes, teori och modell',
          'skillnaden mellan naturvetenskap och pseudovetenskap',
          'frågeställning, hypotes och motivering',
          'variabler, metod och riskbedömning',
          'resultat, tolkning och slutsats',
          'felkällor och förbättringar',
          'källkritik',
          'sakliga argument och den argumenterande texten'
        ] }
      ]
    },
    {
      id: 'naturvetenskap', titel: 'Naturvetenskapen prövar och granskar sina förklaringar', numrerad: true,
      block: [
        { typ: 'rubrik', text: 'Erfarenhet räcker inte för att förklara' },
        { typ: 'text', text: 'Vikingarna framställde tjära och mjöd. De hade lärt sig genom *erfarenhet* vilka metoder som fungerade, men de kunde inte förklara vad som hände med ämnena. *Naturvetenskapen* söker förklaringar till varför saker händer, och förklaringarna måste kunna prövas genom observationer och undersökningar. En *observation* är en iakttagelse, gjord med sinnena eller med mätinstrument. Den väcker ofta en fråga som leder till en undersökning.' },
        { typ: 'rubrik', text: 'En hypotes prövas med ett experiment' },
        { typ: 'text', text: 'En *hypotes* är ett motiverat förslag till svar på en fråga, och den måste gå att pröva. Länge trodde man att ett träd bygger upp sin massa av jord. På 1600-talet planterade van Helmont en pilplanta i en kruka och mätte massan före och efter. Efter fem år hade trädet ökat med ungefär 70 kg, medan jorden bara hade minskat med omkring 60 gram. Resultatet av *experimentet* motsade hypotesen.' },
        { typ: 'text', text: 'Van Helmonts *slutsats* var att massan kom från vattnet. Men han hade förbisett luften. I dag vet vi att det mesta av trädets torra massa kommer från koldioxid som tas upp i fotosyntesen. Ett resultat kan alltså motsäga en hypotes utan att visa vilken förklaring som är den rätta. Därför leder en undersökning ofta till nya frågor och nya experiment.' },
        { typ: 'rubrik', text: 'Teorier och modeller växer fram genom granskning' },
        { typ: 'text', text: 'Forskare publicerar sina undersökningar så att andra kan *granska* dem och upprepa dem. När flera forskare oberoende av varandra får samma resultat blir resultatet mer trovärdigt. Observationer och resultat som stöder en förklaring kallas *belägg*. En vetenskaplig *teori* är en sammanhängande förklaring som har prövats många gånger och har starkt stöd. Den är alltså ingen gissning, men den kan ändras om nya resultat motsäger den.' },
        { typ: 'text', text: 'En *modell* är en förenklad beskrivning av verkligheten som hjälper oss att förklara och förutsäga. Atommodellerna har ändrats i takt med att forskarna fått nya kunskaper. Naturvetenskaplig kunskap är aldrig färdig, men den blir bättre av att hela tiden prövas och granskas.' },
        { typ: 'rubrik', text: 'Pseudovetenskap går inte att pröva' },
        { typ: 'text', text: 'En naturvetenskaplig förklaring måste kunna visa sig vara fel. Det ska finnas ett resultat som skulle motsäga den. Undersökningen ska dessutom beskrivas så noggrant att andra kan göra om den, och det kallas *upprepbarhet*. Det är nya belägg som får forskare att ändra uppfattning. Att någon har en annan åsikt räcker inte.' },
        { typ: 'text', text: '*Pseudovetenskap* ger sken av att vara vetenskap men går inte att pröva eller saknar stöd när den prövas. Den hänvisar ofta till enskilda människors berättelser, lyfter fram lyckade fall och förklarar bort misslyckandena. *Slagrutan* och *astrologin* är exempel. Det är också reklamord som ”detoxa kroppen” och ”kemikaliefri”. Det sista saknar kemisk mening, eftersom allt material består av kemiska ämnen.' },
        { typ: 'rubrik', text: 'Ett blindtest skiljer en metod från slumpen' },
        { typ: 'text', text: 'En slagruta kan prövas med nedgrävda rör där bara några innehåller vatten. Försöket är *blint* när den som testas inte vet svaret i förväg. Om inte heller försöksledaren vet svaret kan inga omedvetna signaler påverka resultatet. Försöket görs många gånger och antalet rätt jämförs med vad slumpen ger. I sådana försök har slagrutegångarna som grupp inte lyckats bättre än slumpen.' },
        { typ: 'rubrik', text: 'Det här brukar proven pröva' },
        { typ: 'text', text: 'Proven har sällan egna uppgifter om teorier och pseudovetenskap. Men tänkandet behövs i nästan alla uppgifter om undersökningar och källor. Du ska kunna skriva att ett resultat stöder eller motsäger en hypotes. Du ska veta att andra ska kunna upprepa en undersökning, och att en berättelse om ett lyckat fall inte säger något om hur ofta en metod misslyckas.' }
      ]
    },
    {
      id: 'undersokning', titel: 'En undersökning går från fråga till förbättring', numrerad: true,
      block: [
        { typ: 'rubrik', text: 'Frågeställningen ska gå att undersöka' },
        { typ: 'text', text: 'En *frågeställning* är den fråga undersökningen ska besvara. Svaret måste gå att få fram genom att mäta eller observera något. ”Vilken tablett är bäst?” fungerar inte, eftersom ”bäst” kan betyda smak, pris eller hur snabbt tabletten löses. ”Löses en brustablett snabbare i varmt vatten än i kallt vatten?” går däremot att undersöka. Den visar också vad som ska ändras, vattnets temperatur, och vad som ska mätas, tiden tills tabletten har löst sig.' },
        { typ: 'rubrik', text: 'Hypotesen säger vad du väntar dig och varför' },
        { typ: 'text', text: 'Frågeställningen talar om vad man vill veta. Hypotesen talar om vilket svar man tror att undersökningen ger. Mallen är ”Jag tror att …, eftersom …”. Delen efter ”eftersom” kallas *motivering* och ska bygga på kemikunskap. ”Jag tror att det går snabbare i varmt vatten” saknar motivering. ”… eftersom varmt vatten löser saker bättre” har en motivering, men den förklarar inget.' },
        { typ: 'text', text: 'En stark hypotes är: ”Jag tror att tabletten löses snabbare i varmt vatten, eftersom partiklarna rör sig snabbare och krockar oftare, så att ämnena i tabletten reagerar snabbare.” Den bygger på *partikelmodellen*. Redan före undersökningen ska du kunna säga vilket resultat som skulle motsäga hypotesen, till exempel att tabletten löses lika snabbt i båda glasen. En hypotes som visar sig vara fel är inget misslyckande.' },
        { typ: 'rubrik', text: 'En rättvis jämförelse ändrar en sak i taget' },
        { typ: 'text', text: 'En *variabel* är något som kan ändras i en undersökning. Den *oberoende variabeln* är det du själv ändrar, här vattnets temperatur. Den *beroende variabeln* är det du mäter, här tiden. De *kontrollerade variablerna* är allt annat som kan påverka resultatet och som hålls lika: samma sorts tablett, likadana glas, lika mycket vatten och ingen omrörning. Om både temperaturen och vattenmängden ändras går det inte att avgöra vad som orsakade en skillnad.' },
        { typ: 'rubrik', text: 'Metoden ska kunna upprepas' },
        { typ: 'text', text: 'En *materiallista* anger all utrustning och alla mängder. Till brustablettförsöket behövs sex tabletter av samma sort, 200 ml vatten per försök, två likadana glas, ett mätglas, en termometer, ett tidtagarur och skyddsglasögon. Ett mätglas har tätare markeringar än en bägare och ger en noggrannare volym. Vid avläsningen ska ögonen vara i höjd med vätskeytan.' },
        { typ: 'text', text: '*Metoden* beskriver försöket steg för steg, så tydligt att någon annan kan göra likadant. Mät upp vattnet, mät temperaturen, lägg i tabletten och starta tidtagaruret samtidigt, och stoppa det när tabletten inte längre syns. Bestäm i förväg vilket ögonblick som räknas som att tabletten är löst. Gör varje temperatur tre gånger, eftersom ett enstaka försök kan påverkas av slumpen.' },
        { typ: 'rubrik', text: 'Säkerheten planeras i förväg' },
        { typ: 'text', text: 'En *riskbedömning* visar vilka risker som finns och hur man skyddar sig. I brustablettförsöket kan det varma vattnet ge skållskador och ett trasigt glas skärsår. *Faropiktogram* på förpackningar visar om en *kemikalie* är till exempel brandfarlig, frätande eller giftig. Det finns nio faropiktogram, och de finns även på hushållsprodukter som diskmedel och tändvätska. Kemikalier hälls inte i vasken utan att läraren har sagt att det går bra.' },
        { typ: 'rubrik', text: 'Resultat, tolkning och slutsats är olika steg' },
        { typ: 'text', text: '*Resultatet* är det du såg och mätte, utan förklaring. Mätvärdena ordnas i en *tabell*, där *tabellhuvudet* anger vad kolumnerna visar och vilken enhet som används. *Medelvärdet* får du genom att lägga ihop mätvärdena och dela med antalet. I exemplet blev medelvärdet 98 sekunder vid 10 °C och 38 sekunder vid 50 °C. Ett *stapeldiagram* visar skillnaden som en bild, och båda axlarna ska ha rubriker med enhet.' },
        { typ: 'text', text: 'Vid *tolkningen* jämför du mätvärdena och ser om de stöder hypotesen. Tabletten löstes mer än dubbelt så snabbt i det varma vattnet, så resultatet stöder hypotesen. *Slutsatsen* besvarar frågeställningen och anger gärna mätvärdena. Den gäller bara den tablettsort och de temperaturer som undersöktes. Partiklarnas rörelse kan förklara resultatet, men den mättes inte i försöket. Håll isär vad försöket visade och hur du förklarar det.' },
        { typ: 'rubrik', text: 'Felkällor och förbättringar' },
        { typ: 'text', text: 'En *felkälla* är något som kan ha påverkat resultatet utan att det var meningen. Det varma vattnet svalnade under försöket, och det är svårt att se när det slutar bubbla. En felkälla beskrivs med hur den påverkade resultatet. Eftersom tabletten löses långsammare när vattnet svalnar kan tiden ha blivit för lång. Att läsa av fel siffra är ett misstag, inte en felkälla.' },
        { typ: 'text', text: 'En *förbättring* ska minska en bestämd felkälla. ”Var mer noggranna” säger inget om vad som ska ändras. ”Gör fler försök” passar nästan alla undersökningar. ”Ställ glaset i ett *vattenbad*, så att temperaturen inte sjunker och tiden verkligen visar hur snabbt tabletten löses vid 50 °C” utgår från en felkälla och förklarar hur resultatet blir säkrare. Ett resultat är *tillförlitligt* när det inte beror på slumpen eller på felkällor. Upprepade försök med liknande resultat stärker tillförlitligheten.' },
        { typ: 'rubrik', text: 'Det här brukar proven pröva' },
        { typ: 'text', text: 'Proven ber dig skriva en hypotes med motivering, och motiveringen ska bygga på kemikunskap, till exempel partiklarnas rörelse eller molekylernas storlek. I en planering behöver du bestämda mängder, rätt mätkärl, en sak som ändras och resten lika, flera försök och en beskrivning av hur resultatet läses av. Proven ber dig också förbättra en undersökning. Förbättringen ska gälla just den undersökningen och förklara varför resultatet blir mer tillförlitligt.' }
      ]
    },
    {
      id: 'granska', titel: 'Källor och argument granskas innan man tar ställning', numrerad: true,
      block: [
        { typ: 'rubrik', text: 'Avsändaren och syftet påverkar informationen' },
        { typ: 'text', text: 'En *källa* är det ställe informationen kommer ifrån. *Källkritik* innebär att man granskar hur trovärdig den är. Först undersöker man *avsändaren*, alltså vem som står bakom informationen och vilka kunskaper den har. Sedan undersöker man *syftet*: att informera, sälja, påverka eller underhålla. Företaget som säljer den ”kemikaliefria tvättbollen” har ett ekonomiskt intresse och lyfter troligen fram fördelarna. Myndigheter och forskare är ofta mer trovärdiga, men ett företag kan också ge korrekta uppgifter.' },
        { typ: 'rubrik', text: 'Belägg, tidpunkt och oberoende källor' },
        { typ: 'text', text: 'En *källhänvisning* talar om varifrån en uppgift kommer, så att andra kan kontrollera den. Påståendet att tvättbollen tar bort 99 % av smutsen saknar hänvisning. Bilder på glada familjer och nöjda kunder är inga belägg. Man kontrollerar också *tidpunkten*, eftersom ny forskning kan ha ändrat kunskapen. Ett påstående som går att mäta är inte samma sak som en åsikt, och att något går att pröva betyder inte att det stämmer.' },
        { typ: 'text', text: 'En *oberoende källa* har tagit fram uppgifterna själv och har inget eget intresse av att påståendet stämmer, till exempel en myndighet eller en konsumentorganisation. Flera webbsidor med samma formulering kan ha kopierat varandra och är då en enda källa. Med *omvänd bildsökning* ser man var en bild har använts tidigare. En bedömning av trovärdigheten ska alltid motiveras med vad som står i källan.' },
        { typ: 'rubrik', text: 'Ett argument ger skäl för ett påstående' },
        { typ: 'text', text: 'Ett *påstående* säger hur något är eller borde vara, till exempel ”Kommunen borde byta ut gummigranulatet på fotbollsplanen”. Ett *argument* är ett skäl för eller emot påståendet. Ett *sakligt argument* bygger på uppgifter som går att kontrollera. Det blir starkare i flera led: granulatet följer med regnvattnet till sjöarna, och eftersom plast bryts ner mycket långsamt blir det kvar där länge.' },
        { typ: 'text', text: 'Ett *naturvetenskapligt argument* bygger på fakta om ämnen, material och miljö. Ett *ekonomiskt argument* handlar om kostnader. En *värdering* säger vad som är viktigt, till exempel att alla barn ska kunna spela fotboll året runt. Alla tre kan påverka ett beslut, så naturvetenskapen ensam kan inte avgöra det. I kemi är det de naturvetenskapliga argumenten som prövas.' },
        { typ: 'rubrik', text: 'Osakliga argument går att känna igen' },
        { typ: 'text', text: 'Ett *osakligt argument* bygger på överdrifter, känslor eller påståenden utan stöd. *Känsloladdade ord* som ”giftig gummimatta” eller ”miljöfanatiker” säger inget om hur stora riskerna är. ”Granulatet innehåller kemikalier och är därför farligt” låter naturvetenskapligt men säger inte vilket ämne det gäller eller hur mycket. Ett *personangrepp* riktar sig mot den som argumenterar i stället för mot argumentet. Ett sakligt bemötande granskar argumentet med fakta.' },
        { typ: 'rubrik', text: 'En argumenterande text har fyra delar' },
        { typ: 'text', text: 'En *argumenterande text* tar ställning i en fråga och stöder åsikten med argument. Underlaget är ofta ett *faktablad*. Börja med att sortera uppgifterna i för och emot, och skriv sedan med egna ord. Texten har fyra delar:' },
        { typ: 'punkter', punkter: [
          '*ställningstagande* – den uppfattning du har valt, redan i början',
          'argument – fakta och förklaringar i flera led',
          '*motargument* och bemötande – den andra sidans skäl och ditt svar',
          'avslutning – du återkommer till ditt ställningstagande'
        ] },
        { typ: 'text', text: 'Ett bemötande kan vara: ”Det kostar pengar att byta material, men mikroplast som redan har spridits går inte att samla in igen. Därför är det viktigare att stoppa spridningen.” Du medger nackdelen och förklarar med ett sakskäl varför ditt argument har större betydelse. Det som bedöms är hur väl du använder och utvecklar argumenten, inte vilken uppfattning du väljer.' },
        { typ: 'rubrik', text: 'Det här brukar proven pröva' },
        { typ: 'text', text: 'Proven har en argumenterande text med faktablad varje år. Där behöver du ta ställning, använda flera aspekter ur faktabladet, skriva både fördelar och en nackdel och utveckla resonemangen i kedjor i flera led. Texten ska passa mottagaren, till exempel en kommun eller en bloggare. Proven ber dig också granska en artikel. Då ska du ange vilket perspektiv du granskar, avsändare, syfte, tidpunkt eller hänvisning till forskning, och motivera bedömningen med något som står i artikeln.' }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Erfarenhet kan visa att något fungerar utan att förklara varför. Naturvetenskapen prövar förklaringar med observationer och undersökningar.',
          'En hypotes är ett motiverat svar som går att pröva. Resultatet kan stödja eller motsäga den.',
          'En teori har starkt stöd i många undersökningar. Forskare granskar och upprepar varandras resultat.',
          'Pseudovetenskap går inte att pröva eller saknar stöd. Ett blindtest jämför en metod med slumpen.',
          'En rättvis undersökning ändrar den oberoende variabeln, mäter den beroende och håller de kontrollerade variablerna lika.',
          'Metoden ska vara så tydlig att någon annan kan upprepa den. Säkerheten planeras i förväg.',
          'Resultat, tolkning och slutsats är olika steg. Slutsatsen gäller det som undersöktes.',
          'En förbättring ska minska en bestämd felkälla och göra resultatet mer tillförlitligt.',
          'Källkritik granskar avsändare, syfte, källhänvisningar, tidpunkt och oberoende källor.',
          'En argumenterande text har ställningstagande, argument i flera led, motargument med bemötande och avslutning.'
        ] }
      ]
    }
  ]
});
