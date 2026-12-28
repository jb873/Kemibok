/* Läsa-boken – skriven av verktyg/plugg-lasbok.js ur doc/leveranser/plugg/Plugg-HU-1-Hallbar-utveckling-och-de-sex-principerna-v1.md. Ändra inte här: ändra källan och kör
 * verktyget. Texten är den godkända leveransen, ordagrant. */
Bok.niva('repetitionsbok', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Kemin hjälper oss att förstå vad som är hållbart' },
        { typ: 'text', text: 'Det här är en sammanfattning av de två första delkapitlen i Hållbar utveckling och kretslopp. Det första handlar om vad hållbar utveckling är, om FN:s globala mål och om försiktighetsprincipen. Det andra handlar om de sex principerna som används för att analysera miljöproblem. Mobiltelefonen, blyet, DDT och PFAS återkommer som exempel, precis som i kapitlet.' },
        { typ: 'text', text: 'Det här repeterar du:' },
        { typ: 'punkter', punkter: [
          'hållbar utveckling och dess tre dimensioner',
          'Agenda 2030 och de globala målen',
          'försiktighetsprincipen, med asbest, freoner, DDT och PFAS',
          'resurser och spridning',
          'halt och tid',
          'jämvikt och egenskaper'
        ] }
      ]
    },
    {
      id: 'hallbar-utveckling', titel: 'Hållbar utveckling tar hänsyn till miljö, ekonomi och människor', numrerad: true,
      block: [
        { typ: 'rubrik', text: 'Dagens behov får inte ta framtidens möjligheter' },
        { typ: 'text', text: '*Hållbar utveckling* är en utveckling som tillgodoser dagens behov utan att äventyra framtida generationers möjligheter att tillgodose sina behov. Definitionen kommer från FN-rapporten ”Vår gemensamma framtid” från 1987, som brukar kallas Brundtlandrapporten. Ett exempel är grundvattnet i en brunn. Om många hushåll pumpar upp vatten snabbare än det fylls på kan tillgången minska, både för dem som bor där nu och för deras barnbarn.' },
        { typ: 'rubrik', text: 'Hållbarhet har tre dimensioner' },
        { typ: 'text', text: '*Ekologisk hållbarhet* handlar om klimatet, naturen och *naturresurserna*, och om att bevara den *biologiska mångfalden*. *Ekonomisk hållbarhet* handlar om en ekonomi som fungerar på lång sikt och resurser som används effektivt. *Social hållbarhet* handlar om människors hälsa, utbildning, trygghet och rättvisa levnadsvillkor.' },
        { typ: 'text', text: 'De tre dimensionerna överlappar varandra. En lösning är hållbar bara om den fungerar i alla tre. Om en förändring förbättrar miljön men människor samtidigt förlorar sin försörjning räcker miljövinsten inte. Då behöver förändringen också ta hänsyn till hur de berörda ska kunna försörja sig.' },
        { typ: 'rubrik', text: 'Mobiltelefonen berör alla tre dimensionerna' },
        { typ: 'text', text: 'En mobiltelefon innehåller metaller ur gruvor, och både gruvbrytningen och tillverkningen kräver energi. Det är den ekologiska sidan, liksom skadliga ämnen som kan spridas till mark och vatten. Den ekonomiska sidan är kostnader, löner och lönsamhet. Den sociala sidan är arbetsvillkoren för dem som bryter metallerna och bygger telefonerna. Samma telefon kan alltså ge arbete och lönsamhet samtidigt som den belastar miljön.' },
        { typ: 'rubrik', text: 'Agenda 2030 innehåller 17 globala mål' },
        { typ: 'text', text: 'År 2015 enades FN:s medlemsländer om *Agenda 2030*, en plan med 17 *globala mål* som ska nås till år 2030. Målen gäller alla länder, både rika och fattiga, och omfattar alla tre dimensionerna. Länderna har olika förutsättningar men arbetar mot samma mål.' },
        { typ: 'text', text: 'Arbetet med ett mål kan hjälpa eller försvåra arbetet med ett annat. När ett avloppsreningsverk tar bort ämnen som ger övergödning blir vattnet renare samtidigt som livet i sjöar och hav gynnas. Men en fabrik kan skapa arbetstillfällen och samtidigt släppa ut föroreningar som gör vattnet i närheten svårare att skydda.' },
        { typ: 'rubrik', text: 'Många av målen handlar om kemi' },
        { typ: 'text', text: 'Kemin hänger ihop med flera av målen:' },
        { typ: 'punkter', punkter: [
          'God hälsa: analyser av bly i dricksvatten och kontroll av läkemedel.',
          'Rent vatten: vattenrening där partiklar får klumpa ihop sig.',
          'Hållbar energi: batterier som lagrar energi från solceller.',
          'Hållbar konsumtion: återvinning av metaller ur elavfall.',
          'Klimatet: koldioxid som bildas när kolet i bränslen reagerar med syre.',
          'Hav: mätningar av fosfat, miljögifter och små plastpartiklar.'
        ] },
        { typ: 'text', text: 'Målen kan användas för att granska en produkt eller ett beslut, genom att se vilka mål det hjälper och vilka det försvårar. Mobiltelefonens metaller hör till hållbar konsumtion, energin i gruvor och fabriker till energi och klimat, giftiga ämnen från gruvorna till hälsa och rent vatten, och arbetsvillkoren till anständiga arbetsvillkor. En telefon som går att reparera kan användas längre och minskar behovet av nya råvaror.' },
        { typ: 'rubrik', text: 'Försiktighetsprincipen gäller redan när en risk misstänks' },
        { typ: 'text', text: '*Försiktighetsprincipen* innebär att vi ska förebygga skador på människor och miljö även när det finns vetenskaplig osäkerhet kring riskerna. Det kan ta många år att visa att ett ämne orsakar en skada, och under tiden kan ämnet hinna spridas. Principen finns i den svenska *miljöbalken*. Den som använder eller säljer kemiska produkter ska vidta de *försiktighetsåtgärder* som behövs redan när det finns skäl att anta att verksamheten kan orsaka skada.' },
        { typ: 'rubrik', text: 'Historien visar vad som händer när man väntar' },
        { typ: 'text', text: '*Asbest* användes länge som isolering och brandskydd. Fibrerna kan andas in och ge lungsjukdomar flera årtionden senare. *Freoner* i kylskåp och sprayflaskor ansågs ofarliga, men visade sig bryta ner *ozonlagret*. *DDT* användes mot insekter, bryts ner mycket långsamt och fördes vidare i *näringskedjan*. Hos vissa rovfåglar blev äggskalen tunnare. Alla tre användes i stor skala innan skadorna blev tydliga.' },
        { typ: 'rubrik', text: 'PFAS begränsas innan allt är känt' },
        { typ: 'text', text: '*PFAS* är tusentals ämnen som ger ytor som stöter bort vatten och fett, till exempel i regnkläder, stekpannor och brandskum. Ämnena är mycket svåra att bryta ner och har hittats i jord, dricksvatten och människors blod. För de flesta PFAS vet man ännu för lite om hur skadliga de är. Därför arbetar myndigheterna med att begränsa dem som grupp medan forskningen fortsätter. Det är försiktighetsprincipen i praktiken.' },
        { typ: 'rubrik', text: 'Det här brukar proven pröva' },
        { typ: 'text', text: 'Proven frågar sällan efter definitionerna i sig, men tänkandet behövs i resonemangsuppgifterna. Där ska du beskriva följder för individ, samhälle och miljö, och gärna både lokalt och globalt. Du ska kunna se både möjligheter och risker med ett ämne eller en teknik. En följd ska förklaras med naturvetenskap, inte bara konstateras. Att något ”är bra för miljön” räcker inte. Ekonomiska argument räknas inte i bedömningen.' }
      ]
    },
    {
      id: 'sex-principer', titel: 'Sex principer hjälper oss att analysera miljöproblem', numrerad: true,
      block: [
        { typ: 'rubrik', text: 'Resurserna är begränsade' },
        { typ: 'text', text: 'De sex principerna är resurser, spridning, halt, tid, jämvikt och egenskaper. Principen om *resurser* säger att jordens resurser är begränsade. Hur länge en resurs räcker beror på hur mycket som finns och på hur snabbt den förnyas jämfört med hur snabbt vi använder den.' },
        { typ: 'text', text: '*Förnybara resurser*, som skog och annan *biomassa* och vatten, fylls på inom en människas livstid. *Ändliga resurser*, som kol, olja, naturgas och metallmalmer, fylls inte på i den takt vi använder dem. Även förnybara resurser kan överutnyttjas, om skog avverkas snabbare än den växer eller *grundvatten* pumpas upp snabbare än det fylls på.' },
        { typ: 'rubrik', text: 'Atomerna försvinner inte men de kan spridas' },
        { typ: 'text', text: 'Enligt *materiaprincipen* försvinner inga atomer och inga nya bildas vid en kemisk reaktion. Kopparatomerna i en uttjänt kabel finns kvar och kan i princip användas igen. *Återvinning* är lätt när kopparn sitter samlad i en ledare. Den blir svårare och dyrare när samma mängd är fördelad i små delar i många produkter. Om ett ämne har spridits ut i naturen kan det vara i praktiken förlorat som resurs, fast atomerna finns kvar.' },
        { typ: 'rubrik', text: 'Ämnen sprids långt från utsläppskällan' },
        { typ: 'text', text: 'Principen om *spridning* säger att ämnen kan föras långt från *utsläppskällan*. Vinden för gaser och små partiklar, regn för ämnen från luften till marken, och vattendrag och havsströmmar för dem vidare. Ämnen kan följa med vatten ner till grundvattnet. Levande organismer för ämnen vidare i näringskedjor, som när rovfåglar fick i sig DDT från sina bytesdjur.' },
        { typ: 'text', text: '*Diffusion* innebär att ett ämne sprids från ett område med hög *koncentration* till ett område med lägre koncentration. Partiklarna rör sig hela tiden åt olika håll, men fler rör sig från det täta området än tillbaka. En tepåse som ligger stilla i en kopp färgar vattnet allt längre bort, även utan omrörning.' },
        { typ: 'rubrik', text: 'Halten avgör hur skadligt ett ämne är' },
        { typ: 'text', text: 'Principen om *halt* säger att det är halten som avgör om ett ämne skadar. Kväve och fosfor är nödvändiga näringsämnen, men höga halter i en sjö ger *övergödning*. Halter anges i *procent* (hundradelar), *promille* (tusendelar), *ppm* (miljondelar) och, i vatten, *milligram per liter*. Luften innehåller drygt 400 ppm koldioxid, alltså drygt 400 koldioxidmolekyler av en miljon partiklar.' },
        { typ: 'rubrik', text: 'Utspädning och bioackumulation ändrar halten' },
        { typ: 'text', text: 'Vid *utspädning* fördelas ett ämne i mer vatten eller luft. Halten sjunker men mängden är densamma, på samma sätt som när mer vatten hälls i ett glas saft. Ämnet finns alltså kvar, även om det blir svårare att upptäcka. Vid *bioackumulation* går upptaget snabbare än organismen gör sig av med ämnet. Halten i organismen blir då högre än i omgivningen. DDT kunde finnas i låg halt i vatten men nå höga halter i rovfåglar.' },
        { typ: 'rubrik', text: 'Miljöproblem utvecklas långsamt och finns kvar länge' },
        { typ: 'text', text: 'Principen om *tid* handlar om hur lång tid ett problem tar att utvecklas och hur länge det finns kvar. *Nedbrytningstiden* anger hur snabbt ett ämne bryts ner. Ämnen som är mycket svåra att bryta ner kallas *persistenta* och kan ansamlas även om varje utsläpp är litet. Vid en *fördröjd effekt* märks skadan långt efter *exponeringen*, som lungsjukdomar efter asbest. En del av koldioxiden som släpps ut i dag finns kvar i atmosfären i hundratals år.' },
        { typ: 'text', text: 'En *tröskeleffekt* är något annat: när en gräns passeras ger även ett litet tillskott en stor och plötslig förändring. En sjö som får allt mer näringsämnen kan länge se klar ut och sedan snabbt bli grumlig och full av alger. Skillnaden mellan begreppen är viktig: vid en fördröjd effekt handlar det om tiden mellan påverkan och skada, vid en tröskeleffekt om vad som händer när en gräns passeras.' },
        { typ: 'text', text: '*Återhämtningstiden* är den tid miljön behöver när utsläppen har minskat. Ozonlagret återhämtar sig sedan freonerna fasades ut, men det tar flera årtionden. Det vi släpper ut i dag kan alltså påverka miljön långt in i framtiden.' },
        { typ: 'rubrik', text: 'Tillförsel och bortförsel avgör om mängden ändras' },
        { typ: 'text', text: 'Principen om *jämvikt* säger att processer i naturen kan balansera varandra och att människan kan rubba balansen. *Tillförsel* är det som kommer in i ett område under en viss tid och *bortförsel* det som lämnar det. Är de lika stora är mängden oförändrad. Är tillförseln större ökar mängden, som när mer fosfor rinner in i en sjö än vad som rinner ut. När de blir lika stora igen uppstår en ny balans, ofta på en annan nivå.' },
        { typ: 'rubrik', text: 'Jämvikten är rörlig och kan dämpa förändringar' },
        { typ: 'text', text: 'Vid havsytan löser sig koldioxid i vattnet samtidigt som koldioxid lämnar vattnet. När lika mycket går åt båda hållen råder *dynamisk jämvikt*: utbytet pågår hela tiden, men halterna ändras inte. Ökar halten i luften löser sig mer i havet tills en ny jämvikt uppstår. *Buffertverkan* innebär att en förändring dämpas. Kalk i marken kan neutralisera sura ämnen i nederbörden. När kalken är förbrukad kan marken och vattnet snabbt bli surare.' },
        { typ: 'rubrik', text: 'Egenskaperna avgör var ett ämne hamnar' },
        { typ: 'text', text: 'Principen om *egenskaper* säger att ett ämnes egenskaper avgör vad som händer med det i naturen:' },
        { typ: 'punkter', punkter: [
          '*Vattenlöslighet*: lösta ämnen följer med vattnet till vattendrag och grundvatten.',
          '*Fettlöslighet*: fettlösliga ämnen lagras i fettvävnad och bioackumuleras.',
          '*Flyktighet*: flyktiga ämnen avdunstar och sprids med luften.',
          '*Partikelstorlek*: små partiklar svävar länge och kan andas in djupt i lungorna.',
          '*Reaktivitet*, *giftighet* och *nedbrytbarhet*: hur lätt ämnet reagerar, skadar och bryts ner.'
        ] },
        { typ: 'text', text: '*PCB* användes i elektrisk utrustning och fogmassor. Ämnena är fettlösliga och svårnedbrytbara, och de ansamlas därför i fettvävnaden hos fiskar, sälar och människor. PCB förbjöds i nya produkter på 1970-talet men finns fortfarande kvar i miljön. Exemplet visar hur egenskaperna hänger ihop med de andra principerna: spridning, halt och tid.' },
        { typ: 'rubrik', text: 'Principerna används tillsammans' },
        { typ: 'text', text: 'Ett miljöproblem förklaras oftast med flera principer på en gång. DDT är ett exempel:' },
        { typ: 'punkter', punkter: [
          'Spridning: ämnet fördes med vatten och vidare i näringskedjorna.',
          'Halt: halten var låg i vattnet men hög i rovfåglarna.',
          'Tid: ämnet bröts ner mycket långsamt och fanns kvar länge.',
          'Egenskaper: DDT är fettlösligt och lagrades i fettvävnaden.'
        ] },
        { typ: 'text', text: 'Samma sätt att tänka fungerar för PFAS, PCB och freonerna. Den som går igenom principerna en i taget hittar stegen i förklaringen: var ämnet kommer ifrån, hur det sprids, var det hamnar, hur länge det stannar och vilka halter det når.' },
        { typ: 'rubrik', text: 'Det här brukar proven pröva' },
        { typ: 'text', text: 'Proven har flera uppgifter om hur ett ämne kommer in i kroppen eller sprids i naturen, till exempel bly i en tatuering eller i älgkött, hårspray som når levern och läkemedel som spolas ner i toaletten. Det som ger poäng är att ämnet transporteras, sprids eller lagras, och hur det går till: med blodet, med vattnet eller via näringskedjan. Fler steg i förklaringen ger högre nivå.' },
        { typ: 'text', text: 'Proven ber dig också granska en text källkritiskt och resonera om följderna av ett val, som plastpåsar. Där hjälper principerna dig att hitta stegen i resonemanget.' }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Hållbar utveckling tillgodoser dagens behov utan att äventyra framtidens. Den har en ekologisk, en ekonomisk och en social dimension, som måste vägas samman.',
          'Agenda 2030 innehåller 17 globala mål som gäller alla länder. Kemin hänger ihop med många av dem.',
          'Försiktighetsprincipen innebär att man förebygger skador redan när en risk misstänks. Asbest, freoner och DDT visar vad som händer när man väntar. PFAS begränsas nu som grupp.',
          'Resurser kan vara förnybara eller ändliga. Atomerna försvinner aldrig, men utspridda ämnen är svåra att återvinna.',
          'Ämnen sprids med luft, vatten, mark, organismer och genom diffusion.',
          'Halten avgör skadan. Utspädning sänker halten utan att mängden ändras, bioackumulation höjer den i organismer.',
          'Persistenta ämnen finns kvar länge. Effekter kan vara fördröjda eller komma plötsligt vid en tröskel.',
          'Tillförsel och bortförsel avgör om mängden ändras. Vid dynamisk jämvikt pågår utbytet hela tiden. Buffertverkan dämpar förändringar tills bufferten är slut.',
          'Egenskaper som fettlöslighet och nedbrytbarhet avgör var ett ämne hamnar och hur länge det finns kvar, som PCB visar.'
        ] }
      ]
    }
  ]
});
