/* 📘 STANDARD – ur doc/leveranser/hallbar-utveckling/Kap4-D2-C-Jamvikt-och-egenskaper-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Mängden kan vara oförändrad fast ämnet hela tiden flyttas' },
        { typ: 'text', text: 'Mängden av ett ämne i en sjö kan vara oförändrad trots att ämnet hela tiden kommer in och förs bort. Principerna om jämvikt och egenskaper hjälper oss att förstå vad som håller mängden i balans och vad som händer med ett ämne när det hamnar i miljön.' },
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
        { typ: 'rubrik', text: 'Tillförsel och bortförsel avgör om mängden ändras' },
        { typ: 'text', text: 'Principen om *jämvikt|jämvikt (principen)* säger att processer i naturen kan balansera varandra och att människan kan rubba balansen. I naturens *kretslopp* förflyttas ämnen hela tiden mellan luft, vatten, mark och levande organismer. Kretsloppen beskrivs närmare i ett senare delkapitel.' },
        { typ: 'text', text: '*Tillförsel* är den mängd av ett ämne som kommer in i ett område under en viss tid. *Bortförsel* är den mängd som lämnar området under samma tid. Om lika mycket kommer in som förs bort är mängden oförändrad. Om tillförseln är större ökar mängden. Om bortförseln är större minskar den.' },
        // [BILD C1: balans, ökning och minskning, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h2-c1.svg', bredd: 440, hojd: 230, beskrivning: 'Tre rutor. Balans: lika stor tillförsel och bortförsel ger oförändrad mängd. Ökning: större tillförsel ger ökande mängd. Minskning: större bortförsel ger minskande mängd.', bildtext: 'Mängden ändras inte om tillförsel och bortförsel är lika stora. Annars ökar eller minskar den.' },
        { typ: 'text', text: 'Vatten som rinner in i en sjö kan föra med sig fosfor. Vatten som rinner ut kan föra fosfor vidare. Om det kommer in mer fosfor än vad som förs bort ökar mängden fosfor i sjön.' },
        { typ: 'rubrik', text: 'Människan kan rubba balansen' },
        { typ: 'text', text: 'Om människan ökar tillförseln av fosfor till sjön eller minskar bortförseln kan den tidigare balansen rubbas. Mängden fosfor ändras då. Om tillförsel och bortförsel så småningom blir lika stora igen uppstår en ny balans. Mängden kan då ligga kvar på en annan nivå än tidigare. Så länge mer fosfor kommer in än vad som förs bort fortsätter mängden att öka.' }
      ]
    },
    {
      id: 'dynamisk', titel: 'Jämvikten är rörlig och kan motstå förändringar',
      block: [
        { typ: 'rubrik', text: 'Luft och hav utbyter koldioxid även vid dynamisk jämvikt' },
        { typ: 'text', text: 'Vid havsytan löser sig koldioxid från luften i havsvattnet. Samtidigt lämnar koldioxid vattnet och går tillbaka till luften. Om lika mycket koldioxid går åt båda hållen under samma tid förändras halterna inte av utbytet. Det kallas *dynamisk jämvikt*. Dynamisk betyder här att utbytet fortsätter hela tiden, även när halterna är oförändrade.' },
        { typ: 'text', text: 'Om halten koldioxid i luften ökar medan andra förhållanden är desamma börjar mer koldioxid lösa sig i havet än vad som lämnar det. När halten i vattnet stiger kan också mer koldioxid gå tillbaka till luften. En ny jämvikt uppstår när lika mycket återigen går åt båda hållen.' },
        // [BILD C2: dynamisk jämvikt mellan luft och hav, förlopp med numrerade steg]
        { typ: 'figur', namn: 'bild', bild: 'img/h2-c2.svg', bredd: 440, hojd: 186, beskrivning: 'Tre bilder av luft över hav. 1: lika mycket koldioxid löser sig som går upp. 2: mer koldioxid i luften, mer löser sig än går upp. 3: ny jämvikt med mer koldioxid i både luft och vatten.', bildtext: 'Koldioxid går hela tiden åt båda hållen. När halten i luften ökar löser sig mer, tills lika mycket åter går åt båda hållen.' },
        { typ: 'rubrik', text: 'Buffertverkan motstår förändring' },
        { typ: 'text', text: '*Buffertverkan* innebär att en förändring dämpas. Kalk i marken kan till exempel neutralisera sura ämnen som kommer med nederbörden. Så länge det finns tillräckligt med kalk kan marken och vattnet som rinner genom den stå emot en sänkning av pH. När kalken har reagerat och förbrukats upphör den skyddande verkan. Då kan marken och vattnet bli surare snabbare.' },
        // [BILD C3: buffertverkan med kalk i marken, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h2-c3.svg', bredd: 440, hojd: 190, beskrivning: 'Två genomskärningar av mark med regn. Till vänster finns kalk som neutraliserar sura ämnen, och pH i vattendraget är oförändrat. Till höger är kalken förbrukad och pH sjunker.', bildtext: 'Så länge det finns kalk i marken neutraliseras de sura ämnena. När kalken är förbrukad blir vattnet surare.' }
      ]
    },
    {
      id: 'egenskaper', titel: 'Ämnens egenskaper avgör hur de uppträder i naturen',
      block: [
        { typ: 'rubrik', text: 'Egenskaperna förklarar spridning och ansamling' },
        { typ: 'text', text: 'Principen om *egenskaper|egenskaper (principen)* säger att ett ämnes kemiska och fysikaliska egenskaper påverkar vad som händer med ämnet i naturen. *Vattenlöslighet* beskriver hur lätt ett ämne löser sig i vatten. Ett löst ämne kan följa med vattnet genom vattendrag eller ner till grundvattnet. *Fettlöslighet* beskriver hur lätt ett ämne löser sig i fett. Fettlösliga ämnen kan lagras i djurs fettvävnad och på så sätt bidra till bioackumulation.' },
        { typ: 'text', text: '*Flyktighet* beskriver hur lätt ett ämne övergår till gas. Ett flyktigt ämne avdunstar lätt och kan spridas med luften. Även *partikelstorleken|partikelstorlek* påverkar hur något sprids. Mycket små partiklar kan sväva länge och föras långt med vinden. En del är så små att de kan andas in djupt i lungorna.' },
        // [BILD C4: egenskaper och vad de leder till i naturen, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h2-c4.svg', bredd: 440, hojd: 214, beskrivning: 'Lista med fyra egenskaper: vattenlösliga ämnen följer med vatten, fettlösliga lagras i fett, flyktiga sprids med luften och mycket små partiklar svävar länge och kan andas in. PCB är fettlösligt och svårnedbrytbart.', bildtext: 'Ett ämnes egenskaper avgör hur det sprids och var det hamnar. PCB är både fettlösligt och svårnedbrytbart.' },
        { typ: 'rubrik', text: 'PCB visar hur egenskaperna samverkar' },
        { typ: 'text', text: '*Reaktivitet* beskriver hur lätt ett ämne reagerar med andra ämnen. *Giftighet* beskriver ämnets förmåga att skada levande organismer. *Nedbrytbarhet* beskriver hur lätt ämnet bryts ner i miljön. Flera egenskaper kan tillsammans avgöra hur stort ett miljöproblem blir.' },
        { typ: 'text', text: '*PCB* är en grupp ämnen som användes bland annat i elektrisk utrustning och i fogmassor i byggnader. PCB är fettlösligt och svårnedbrytbart. Ämnena kan därför stanna kvar länge i miljön och ansamlas i fettvävnaden hos fiskar, sälar och människor. I Sverige förbjöds PCB i nya produkter på 1970-talet. Ämnena finns fortfarande kvar i miljön.' },
        { typ: 'text', text: 'Ämnets egenskaper hjälper oss alltså att förstå det som de andra principerna beskriver. De påverkar hur ämnet sprids, vilka halter det kan nå och hur länge det finns kvar.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Om tillförsel och bortförsel är lika stora är mängden oförändrad. Är tillförseln större ökar mängden, är bortförseln större minskar den.',
          'Vid dynamisk jämvikt pågår utbytet hela tiden, men lika mycket går åt båda hållen. Koldioxid mellan luft och hav är ett exempel.',
          'Buffertverkan dämpar en förändring, som när kalk i marken neutraliserar sura ämnen. När bufferten är förbrukad kan förändringen gå snabbt.',
          'Ämnens egenskaper, som vattenlöslighet, fettlöslighet, flyktighet och partikelstorlek, avgör hur de sprids och ansamlas. PCB är fettlösligt och svårnedbrytbart och finns kvar i miljön.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
