/* 📘 STANDARD – ur doc/leveranser/materia-energi/Kap1-D1-B-Fysikalisk-eller-kemisk-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Is som smälter och järn som rostar förändras på olika sätt' },
        { typ: 'text', text: 'En isbit som smälter och en bit järn som rostar förändras båda. Isbiten består fortfarande av vatten när den har smält. När järnet rostar bildas däremot nya ämnen.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad som händer vid en *fysikalisk förändring*',
          'vad som händer vid en *kemisk reaktion*',
          'vilka tecken som kan visa att en kemisk reaktion har skett',
          'varför ett tecken inte är ett bevis'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'fysikalisk', titel: 'Vid en fysikalisk förändring är ämnet detsamma',
      block: [
        { typ: 'rubrik', text: 'Ämnet ändrar form men inte sort' },
        { typ: 'text', text: 'Vid en *fysikalisk förändring* kan ett ämne ändra form eller utseende. Det är fortfarande samma ämne före och efter förändringen. Ett ämnes partiklar är de minsta delar som ämnet består av. I vatten är varje partikel en grupp av tre atomer som sitter ihop. Vid en fysikalisk förändring fortsätter atomerna i varje partikel att sitta ihop på samma sätt. Det som förändras kan till exempel vara hur partiklarna rör sig eller hur nära varandra de befinner sig.' },
        { typ: 'text', text: 'Vatten kan vara fast som is, flytande som vattnet i ett glas eller gas som vattenånga i luften. När is smälter blir den till flytande vatten. När vatten kokar bildas vattenånga. I båda fallen är ämnet fortfarande vatten. När du rör ner socker i te sprids sockrets partiklar i vätskan. Sockret syns inte längre, men den söta smaken visar att det finns kvar.' },
        // [BILD B1: sockret löses i vatten, numrerade steg]
        { typ: 'figur', namn: 'bild', bild: 'img/m1-b1.svg', bredd: 440, hojd: 232, beskrivning: 'Tre rutor i numrerad ordning. 1: vita sexhörningar för socker ligger tätt ihop som en bit bland ljusblå cirklar för vatten. 2: några sexhörningar har lossnat. 3: alla sexhörningar ligger utspridda bland cirklarna.', bildtext: 'När sockret löses lossnar sockrets partiklar och sprids bland vattnets. Partiklarna är desamma före och efter, så det är fortfarande socker.' },
        { typ: 'text', text: 'När du river sönder ett papper får du mindre bitar av samma papper. En fysikalisk förändring kan också märkas genom att något blir varmt och börjar lysa. En spisplatta kan bli så varm att den glöder röd. Plattan består fortfarande av samma material, och när den svalnar ser den ut som förut.' },
        { typ: 'rubrik', text: 'Många fysikaliska förändringar går att göra om' },
        { typ: 'text', text: 'När vattenånga kyls ner kan den bli flytande vatten igen. Det kan du se när ånga från en kastrull möter ett kallt lock och bildar droppar på undersidan. När vatten *avdunstar|avdunsta* övergår det till vattenånga från vätskans yta. Om vatten avdunstar från en skål med saltvatten blir saltet kvar. När allt vatten har avdunstat kan du se saltkristaller i skålen.' }
      ]
    },
    {
      id: 'kemisk', titel: 'Vid en kemisk reaktion bildas nya ämnen',
      block: [
        { typ: 'rubrik', text: 'Atomerna sätts ihop på nya sätt' },
        { typ: 'text', text: 'Vid en *kemisk reaktion* omvandlas de ämnen som deltar i reaktionen till nya ämnen med andra egenskaper. När ved brinner reagerar ämnen i veden med syre från luften. Då bildas bland annat koldioxid och vattenånga. Koldioxid är en gas och har andra egenskaper än veden som lades på brasan.' },
        { typ: 'text', text: 'Enligt materiaprincipen finns alla atomer kvar efter reaktionen. Atomerna har satts ihop på nya sätt. En del av de kolatomer som från början fanns i veden sitter efter förbränningen ihop med syreatomer i koldioxiden. Det kan också finnas kvar ämnen som ännu inte har reagerat, till exempel i en vedbit som bara har brunnit på ytan.' },
        // [BILD B2: fysikalisk förändring och kemisk reaktion bredvid varandra, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m1-b2.svg', bredd: 440, hojd: 244, beskrivning: 'Två fält. Vänster: tre grupper av en syreatom och två väteatomer, först tätt ihop som vatten, sedan långt isär som vattenånga. Höger: två kolatomer och två par syreatomer blir två grupper med en kolatom mellan två syreatomer, koldioxid.', bildtext: 'Vid en fysikalisk förändring sitter atomerna ihop som förut, och bara avståndet ändras. Vid en kemisk reaktion sätts atomerna ihop på nya sätt, och ett nytt ämne bildas.' },
        { typ: 'rubrik', text: 'Ett nytt ämne har nya egenskaper' },
        { typ: 'text', text: 'Järn och svavel visar skillnaden tydligt. Om järnpulver och svavelpulver blandas går järnet att dra ut ur blandningen med en magnet. Det är fortfarande järn och svavel. Om blandningen värms reagerar järnet med svavlet, och det bildas ett nytt ämne som heter järnsulfid. Järnsulfiden går inte att skilja med en magnet. Det nya ämnet har andra egenskaper än järnet och svavlet hade.' },
        { typ: 'rubrik', text: 'Kemiska reaktioner pågår hela tiden omkring oss' },
        { typ: 'text', text: 'En järnspik som ligger ute i fuktig luft kan rosta. Järnet reagerar med syre när det finns vatten, och det bildas rost. När mjölk surnar bildar bakterier mjölksyra. Det ger mjölken en surare smak. Kemiska reaktioner sker också när en kaka jäser och gräddas och när maten bryts ner i kroppen.' },
        { typ: 'text', text: 'När ett ägg kokas eller steks förändras de ämnen i ägget som heter proteiner. De vecklas ut och binder till varandra, så att äggvitan blir vit och fast. Många kemiska förändringar är svåra att göra om. Ett stekt ägg blir till exempel inte rått igen när det svalnar.' }
      ]
    },
    {
      id: 'tecken', titel: 'Det finns tecken på att en kemisk reaktion har skett',
      block: [
        { typ: 'rubrik', text: 'Nya egenskaper avslöjar ett nytt ämne' },
        { typ: 'text', text: 'En färgförändring kan vara ett tecken på en kemisk reaktion. Järnspiken får till exempel en rödbrun yta när den rostar. När bikarbonat blandas med ättika bildas koldioxid, som syns som bubblor. Sur mjölk luktar annorlunda än färsk mjölk. När citronsaft blandas med mjölk kan fasta klumpar bildas i vätskan.' },
        { typ: 'text', text: 'Vid en kemisk reaktion avges eller tas energi upp. Ved som brinner avger energi i form av värme och ljus. Att något blir varmare eller börjar lysa kan därför vara ett tecken på att en kemisk reaktion pågår.' },
        // [BILD B3: fyra tecken på kemisk reaktion, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m1-b3.webp', bredd: 2172, hojd: 724, beskrivning: 'Fyra bilder i rad. En järnspik med rödbrun rost. Ett glas där vätskan bubblar kraftigt. Ett glas mjölk med vita klumpar. Vedträn som brinner med lågor.', bildtext: 'Fyra tecken på kemisk reaktion, från vänster: ny färg (rost), gas (bubblor av koldioxid), fast ämne i en vätska (klumpar i mjölk) och värme och ljus (förbränning).' },
        { typ: 'rubrik', text: 'Ett tecken är inget bevis' },
        { typ: 'text', text: 'När vatten kokar syns bubblor. De innehåller vattenånga, som är samma ämne som det flytande vattnet. En spisplatta glöder eftersom den är het. Inget nytt ämne behöver bildas för att den ska lysa. På samma sätt kan en vätska ändra färg när man blandar i saft, eftersom färgämnen som redan finns i saften sprids i vattnet. Det som avgör om en förändring är en kemisk reaktion är om ett nytt ämne har bildats.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Vid en fysikalisk förändring är ämnet detsamma före och efter. Is som smälter, socker som löses och papper som rivs är exempel. Många fysikaliska förändringar går att göra om.',
          'Vid en kemisk reaktion bildas nya ämnen med andra egenskaper. Atomerna finns kvar men sätts ihop på nya sätt. Ved som brinner, järn som rostar och ett ägg som kokas är exempel.',
          'Tecken på en kemisk reaktion är att färgen ändras, att gas eller fasta klumpar bildas, att lukten ändras och att värme eller ljus avges.',
          'Ett tecken är inget bevis. Det som avgör är om ett nytt ämne har bildats.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
