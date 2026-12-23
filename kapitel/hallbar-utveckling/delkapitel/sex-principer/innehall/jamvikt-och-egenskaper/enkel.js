/* 📗 ENKEL – ur doc/leveranser/hallbar-utveckling/Kap4-D2-C-Jamvikt-och-egenskaper-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Mängden kan vara oförändrad fast ämnet hela tiden flyttas' },
        { typ: 'text', text: 'Tänk dig ett badkar där kranen är på och proppen är ute. Vatten rinner in och vatten rinner ut. Om det rinner lika mycket åt båda hållen blir vattennivån densamma hela tiden. Naturen fungerar ofta på samma sätt. I den här texten lär du dig de två sista principerna: jämvikt och egenskaper.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur *tillförsel* och *bortförsel* avgör om mängden av ett ämne ändras',
          'vad *dynamisk jämvikt* och *buffertverkan* är',
          'hur ämnens *egenskaper|egenskaper (principen)* avgör hur de sprids och ansamlas, med PCB som exempel'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'balans', titel: 'Naturen innehåller processer som balanserar varandra',
      block: [
        { typ: 'rubrik', text: 'In och ut' },
        { typ: 'text', text: 'Principen om *jämvikt|jämvikt (principen)* säger att saker i naturen kan väga upp varandra, och att människan kan rubba balansen. Ämnen flyttar hela tiden mellan luften, vattnet, marken och det som lever. Det kallas naturens *kretslopp*. Dem läser du mer om senare.' },
        { typ: 'text', text: 'Det som kommer in till ett område kallas *tillförsel*. Det som förs bort kallas *bortförsel*. Det finns tre möjligheter:' },
        { typ: 'numrerad', punkter: [
          'Lika mycket kommer in som förs bort. Då är mängden oförändrad. Det kallas balans.',
          'Mer kommer in än förs bort. Då ökar mängden.',
          'Mer förs bort än kommer in. Då minskar mängden.'
        ] },
        // [BILD C1: balans, ökning och minskning, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h2-c1.svg', bredd: 440, hojd: 230, beskrivning: 'Tre rutor. Balans: lika stor tillförsel och bortförsel ger oförändrad mängd. Ökning: större tillförsel ger ökande mängd. Minskning: större bortförsel ger minskande mängd.', bildtext: 'Lika mycket in som ut: samma mängd. Mer in: mer. Mer ut: mindre.' },
        { typ: 'rubrik', text: 'Fosfor i en sjö' },
        { typ: 'text', text: 'En bäck rinner in i en sjö och för med sig fosfor. En annan bäck rinner ut och för fosfor vidare. Om det kommer in mer fosfor än vad som rinner ut, blir det mer och mer fosfor i sjön.' },
        { typ: 'rubrik', text: 'Människan kan rubba balansen' },
        { typ: 'text', text: 'Om människor släpper ut mer fosfor i bäcken, ökar tillförseln. Då blir det mer fosfor i sjön. Kanske blir det så småningom balans igen, men då på en högre nivå än förut. Så länge mer kommer in än går ut, fortsätter mängden att öka.' }
      ]
    },
    {
      id: 'dynamisk', titel: 'Jämvikten är rörlig och kan motstå förändringar',
      block: [
        { typ: 'rubrik', text: 'Koldioxid åker fram och tillbaka' },
        { typ: 'text', text: 'Vid havsytan händer två saker samtidigt. Koldioxid från luften löser sig i vattnet. Och koldioxid från vattnet går upp i luften igen. Om lika mycket går åt båda hållen, ändras inte halterna. Det ser ut som om ingenting händer, men koldioxiden åker hela tiden fram och tillbaka. Det kallas *dynamisk jämvikt*. Dynamisk betyder rörlig.' },
        { typ: 'rubrik', text: 'När det blir mer koldioxid i luften' },
        { typ: 'text', text: 'Om det blir mer koldioxid i luften, löser sig mer koldioxid i havet än vad som går upp. Då stiger halten i vattnet. Efter ett tag går det åter lika mycket åt båda hållen. Då har det blivit en ny jämvikt.' },
        // [BILD C2: dynamisk jämvikt mellan luft och hav, förlopp med numrerade steg]
        { typ: 'figur', namn: 'bild', bild: 'img/h2-c2.svg', bredd: 440, hojd: 186, beskrivning: 'Tre bilder av luft över hav. 1: lika mycket koldioxid löser sig som går upp. 2: mer koldioxid i luften, mer löser sig än går upp. 3: ny jämvikt med mer koldioxid i både luft och vatten.', bildtext: 'I steg 1 och 3 går lika mycket ner som upp. I steg 2 går mer ner i havet.' },
        { typ: 'rubrik', text: 'Kalk skyddar mot surt regn' },
        { typ: 'text', text: 'Ibland kan naturen stå emot en förändring. Det kallas *buffertverkan*. Kalk i marken är ett exempel. När sura ämnen kommer med regnet, reagerar kalken med dem. Då blir marken och vattnet inte surare. Men kalken tar slut till slut. När den är förbrukad finns inget skydd kvar, och då kan marken och vattnet bli sura snabbt.' },
        // [BILD C3: buffertverkan med kalk i marken, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h2-c3.svg', bredd: 440, hojd: 190, beskrivning: 'Två genomskärningar av mark med regn. Till vänster finns kalk som neutraliserar sura ämnen, och pH i vattendraget är oförändrat. Till höger är kalken förbrukad och pH sjunker.', bildtext: 'Till vänster skyddar kalken. Till höger är kalken slut, och vattnet blir surt.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: om lika mycket kommer in som går ut är mängden oförändrad, men om människan ändrar på det, ändras mängden.' }
      ]
    },
    {
      id: 'egenskaper', titel: 'Ämnens egenskaper avgör hur de uppträder i naturen',
      block: [
        { typ: 'rubrik', text: 'Ämnet bestämmer vart det tar vägen' },
        { typ: 'text', text: 'Den sista principen handlar om *egenskaper|egenskaper (principen)*. Hur ett ämne är avgör vad som händer med det i naturen. Här är fyra viktiga egenskaper:' },
        { typ: 'numrerad', punkter: [
          '*Vattenlöslighet*: ett ämne som löser sig i vatten följer med vattnet, i åar och ner till grundvattnet.',
          '*Fettlöslighet*: ett ämne som löser sig i fett kan lagras i djurens fett. Det kan leda till bioackumulation.',
          '*Flyktighet*: ett flyktigt ämne blir lätt till gas och sprids med luften.',
          '*Partikelstorlek*: mycket små partiklar kan sväva länge i luften och följa med vinden långt. Vissa är så små att de kan andas in djupt i lungorna.'
        ] },
        // [BILD C4: egenskaper och vad de leder till i naturen, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h2-c4.svg', bredd: 440, hojd: 214, beskrivning: 'Lista med fyra egenskaper: vattenlösliga ämnen följer med vatten, fettlösliga lagras i fett, flyktiga sprids med luften och mycket små partiklar svävar länge och kan andas in. PCB är fettlösligt och svårnedbrytbart.', bildtext: 'Fyra egenskaper och vad de gör med ämnet i naturen.' },
        { typ: 'rubrik', text: 'Fler egenskaper' },
        { typ: 'text', text: 'Det finns fler egenskaper som spelar roll. *Reaktivitet* är hur lätt ett ämne reagerar med andra ämnen. *Giftighet* är hur skadligt ämnet är för det som lever. *Nedbrytbarhet* är hur lätt ämnet bryts ner i naturen.' },
        { typ: 'rubrik', text: 'PCB' },
        { typ: 'text', text: '*PCB* är en grupp ämnen som förr användes i elektrisk utrustning och i fogmassor i hus. PCB löser sig i fett och bryts ner mycket långsamt. Därför samlades PCB i fettet hos fiskar, sälar och människor. I Sverige förbjöds PCB i nya produkter på 1970-talet. Men det finns fortfarande kvar i naturen.' },
        { typ: 'rubrik', text: 'Egenskaperna förklarar resten' },
        { typ: 'text', text: 'Egenskaperna förklarar mycket av det du har läst om de andra principerna: hur ett ämne sprids, hur hög halten blir och hur länge det stannar.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Om lika mycket kommer in som går ut är mängden oförändrad. Kommer mer in ökar mängden. Går mer ut minskar den.',
          'Vid dynamisk jämvikt åker ett ämne hela tiden fram och tillbaka, men lika mycket åt båda hållen. Koldioxid mellan luft och hav är ett exempel.',
          'Kalk i marken skyddar mot sura ämnen. Det kallas buffertverkan. När kalken är slut finns inget skydd kvar.',
          'Ett ämnes egenskaper avgör hur det sprids och samlas. PCB löser sig i fett och bryts ner långsamt, och därför finns det kvar i naturen.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
