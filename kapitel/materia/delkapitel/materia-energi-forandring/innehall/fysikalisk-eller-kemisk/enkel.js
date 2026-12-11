/* 📗 ENKEL – ur doc/leveranser/materia-energi/Kap1-D1-B-Fysikalisk-eller-kemisk-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Is som smälter och järn som rostar förändras på olika sätt' },
        { typ: 'text', text: 'Allt omkring oss förändras hela tiden. En isbit smälter i solen. En spik som ligger ute blir rostig. Båda förändras, men inte på samma sätt. När isen har smält är det fortfarande vatten. När spiken rostar blir det något helt nytt. I den här texten får du lära dig skillnaden.' },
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
        { typ: 'rubrik', text: 'Vad är en fysikalisk förändring?' },
        { typ: 'text', text: 'Ibland ändrar ett ämne form eller utseende, men det är fortfarande samma ämne. Det kallas en *fysikalisk förändring*. Ett ämne består av små partiklar. I vatten är varje partikel tre atomer som sitter ihop. Vid en fysikalisk förändring sitter atomerna i partiklarna ihop på samma sätt som förut. Det enda som ändras är hur partiklarna rör sig, eller hur nära varandra de är.' },
        { typ: 'rubrik', text: 'Vatten är vatten, vad det än gör' },
        { typ: 'text', text: 'När is smälter blir den flytande vatten. När vatten kokar blir det vattenånga. Is, vatten och ånga ser helt olika ut, men allt är samma ämne: vatten. Därför är både smältning och kokning fysikaliska förändringar.' },
        { typ: 'rubrik', text: 'Vart tar sockret vägen i teet?' },
        { typ: 'text', text: 'Rör ner en sockerbit i varmt te. Efter en stund syns inte sockret längre. Men det har inte försvunnit. Sockrets små partiklar har spridits ut bland vattnets partiklar. Smaka på teet, så känner du att det är sött. Sockret finns alltså kvar, och det är fortfarande socker.' },
        // [BILD B1: sockret löses i vatten, numrerade steg]
        { typ: 'figur', namn: 'bild', bild: 'img/m1-b1.svg', bredd: 440, hojd: 232, beskrivning: 'Tre rutor i numrerad ordning. 1: vita sexhörningar för socker ligger tätt ihop som en bit bland ljusblå cirklar för vatten. 2: några sexhörningar har lossnat. 3: alla sexhörningar ligger utspridda bland cirklarna.', bildtext: 'Sockret försvinner inte. Dess små partiklar sprids bara ut i vattnet. Räkna dem, så ser du att alla finns kvar.' },
        { typ: 'rubrik', text: 'Fler exempel' },
        { typ: 'text', text: 'Riv sönder ett papper. Då får du flera små bitar, men allihop är fortfarande papper. Slå på en spisplatta på högsta värmen. Efter en stund kan den bli så varm att den glöder röd. Men plattan är av samma material som förut. Både pappret och spisplattan har alltså genomgått en fysikalisk förändring.' },
        { typ: 'rubrik', text: 'Ofta går det att göra om' },
        { typ: 'text', text: 'Många fysikaliska förändringar går att göra om. Vattenånga som kyls ner blir vatten igen. Det ser du när det bildas droppar under locket på en kastrull. Om du låter en skål med saltvatten stå framme *avdunstar|avdunsta* vattnet. Det betyder att vattnet sakta blir vattenånga från ytan. Till slut är allt vatten borta, och i skålen ligger saltet kvar.' }
      ]
    },
    {
      id: 'kemisk', titel: 'Vid en kemisk reaktion bildas nya ämnen',
      block: [
        { typ: 'rubrik', text: 'Vad är en kemisk reaktion?' },
        { typ: 'text', text: 'Vid en *kemisk reaktion* försvinner de ämnen man började med. I stället bildas helt nya ämnen. De nya ämnena har andra egenskaper. De kan ha en annan färg, en annan lukt eller vara en gas i stället för något fast.' },
        { typ: 'rubrik', text: 'Vad händer när ved brinner?' },
        { typ: 'text', text: 'När ved brinner reagerar veden med syre från luften. Då bildas nya ämnen, bland annat koldioxid och vattenånga. Koldioxid är en gas. Den är något helt annat än den fasta veden du lade på brasan.' },
        { typ: 'rubrik', text: 'Atomerna finns kvar men byter plats' },
        { typ: 'text', text: 'Kommer du ihåg materiaprincipen? Den säger att inga atomer försvinner. Det gäller också när ved brinner. Kolatomerna som fanns i veden finns kvar, men nu sitter de ihop med syreatomer. Tillsammans bildar de koldioxid. Atomerna har alltså satts ihop på ett nytt sätt, och därför har ett nytt ämne bildats.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: vid en kemisk reaktion bildas nya ämnen, men atomerna är desamma.' },
        // [BILD B2: fysikalisk förändring och kemisk reaktion bredvid varandra, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m1-b2.svg', bredd: 440, hojd: 244, beskrivning: 'Två fält. Vänster: tre grupper av en syreatom och två väteatomer, först tätt ihop som vatten, sedan långt isär som vattenånga. Höger: två kolatomer och två par syreatomer blir två grupper med en kolatom mellan två syreatomer, koldioxid.', bildtext: 'Till vänster är det vatten både före och efter. Till höger har kol och syre blivit ett nytt ämne, koldioxid. Atomerna är desamma i båda fallen.' },
        { typ: 'rubrik', text: 'Järn och svavel blir något nytt' },
        { typ: 'text', text: 'Blanda järnpulver och svavelpulver. Håll en magnet ovanför, så hoppar järnet upp till magneten. Det är fortfarande järn och svavel. Värm sedan blandningen. Då reagerar järnet och svavlet, och det bildas ett nytt ämne: järnsulfid. Håll magneten ovanför igen. Nu händer ingenting. Det nya ämnet har nya egenskaper.' },
        { typ: 'rubrik', text: 'Kemiska reaktioner finns överallt' },
        { typ: 'text', text: 'En järnspik som ligger ute i fuktig luft rostar. Järnet reagerar med syre och vatten, och det bildas rost. När mjölk står framme för länge surnar den. Det beror på att bakterier gör om ett ämne i mjölken till mjölksyra, som smakar surt. Kemiska reaktioner sker också när en kaka jäser och gräddas i ugnen, och när maten bryts ner i din kropp.' },
        { typ: 'rubrik', text: 'Ett stekt ägg blir aldrig rått igen' },
        { typ: 'text', text: 'När du steker ett ägg blir äggvitan vit och fast. Det beror på att ämnen i ägget som heter proteiner förändras och fastnar i varandra. Det är en kemisk reaktion. Många kemiska reaktioner är svåra att göra om. Hur länge du än väntar blir ett stekt ägg aldrig rått igen.' }
      ]
    },
    {
      id: 'tecken', titel: 'Det finns tecken på att en kemisk reaktion har skett',
      block: [
        { typ: 'rubrik', text: 'Hur kan man se att ett nytt ämne har bildats?' },
        { typ: 'text', text: 'Ett nytt ämne har nya egenskaper. Därför kan du ofta se, känna eller lukta att något nytt har bildats. Det finns fem vanliga tecken.' },
        { typ: 'rubrik', text: 'Fem tecken att leta efter' },
        { typ: 'text', text: 'Det första tecknet är att färgen ändras. En järnspik som rostar får en rödbrun yta. Det andra tecknet är att det bildas gas. Blanda bikarbonat med ättika, så bubblar det. Bubblorna är koldioxid, en gas som inte fanns där innan. Det tredje tecknet är att lukten ändras. Sur mjölk luktar inte som färsk mjölk.' },
        { typ: 'text', text: 'Det fjärde tecknet är att det bildas något fast i en vätska. Häll citronsaft i mjölk, så bildas små klumpar. Det femte tecknet är att värme eller ljus avges. Ved som brinner ger både värme och ljus. Vid alla kemiska reaktioner avges eller tas energi upp.' },
        // [BILD B3: fyra tecken på kemisk reaktion, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m1-b3.webp', bredd: 2172, hojd: 724, beskrivning: 'Fyra bilder i rad. En järnspik med rödbrun rost. Ett glas där vätskan bubblar kraftigt. Ett glas mjölk med vita klumpar. Vedträn som brinner med lågor.', bildtext: 'Fyra tecken på att ett nytt ämne har bildats: ny färg, bubblor av gas, klumpar i en vätska och värme och ljus.' },
        { typ: 'rubrik', text: 'Men ett tecken är inget bevis' },
        { typ: 'text', text: 'Var försiktig, för tecknen kan lura dig. Vatten som kokar bubblar, men bubblorna är bara vattenånga. Det är fortfarande vatten, alltså inget nytt ämne. En spisplatta som glöder är varm och lyser, men den är av samma material hela tiden. Och om du häller saft i vatten ändras färgen, men det beror bara på att färgen från saften sprids ut i vattnet.' },
        { typ: 'text', text: 'Därför måste du alltid ställa en fråga: har det bildats ett nytt ämne? Om svaret är ja är det en kemisk reaktion. Om svaret är nej är det en fysikalisk förändring.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Vid en fysikalisk förändring är det samma ämne före och efter. Is som smälter och socker som löses i te är exempel. Ofta går det att göra om.',
          'Vid en kemisk reaktion bildas nya ämnen. Atomerna finns kvar men sitter ihop på nya sätt. Ved som brinner och järn som rostar är exempel.',
          'Tecken på en kemisk reaktion är ny färg, gas, ny lukt, fasta klumpar i en vätska och värme eller ljus.',
          'Ett tecken är inget bevis. Fråga alltid: har det bildats ett nytt ämne?'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
