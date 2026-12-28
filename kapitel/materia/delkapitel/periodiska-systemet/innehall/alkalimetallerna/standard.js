/* 📘 STANDARD – ur doc/leveranser/periodiska-systemet/Kap1-D4-C-Alkalimetallerna-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Alkalimetallerna har en enda valenselektron' },
        { typ: 'text', text: 'Litium, natrium och kalium är mjuka metaller som reagerar med vatten. De hör till samma grundämnesfamilj och har något gemensamt i sin atombyggnad. Varje atom har en enda elektron i sitt yttersta skal.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vilka de fyra första *alkalimetallerna|alkalimetall* är, och varför väte inte räknas till dem',
          'varför alkalimetallerna är *reaktiva|reaktiv*',
          'vad som händer när en alkalimetall reagerar med vatten',
          'vad litium, natrium och kalium används till'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'grupp-1', titel: 'Alkalimetallerna står i grupp 1',
      block: [
        { typ: 'rubrik', text: 'Litium, natrium, kalium och rubidium är de första alkalimetallerna' },
        { typ: 'text', text: '*Alkalimetallerna|alkalimetall* är en grundämnesfamilj i grupp 1 i det periodiska systemet. De första atomslagen i familjen är litium (Li), natrium (Na), kalium (K) och rubidium (Rb). Väte står också i grupp 1, men är ingen alkalimetall. Grundämnet väte är en icke-metall och en gas vid rumstemperatur.' },
        { typ: 'text', text: 'Atomerna i alkalimetallernas familj har olika många elektronskal. Ändå har de alla en enda *valenselektron*, alltså en elektron i det yttersta skalet. Det är därför grundämnena har liknande kemiska egenskaper.' },
        // [BILD C1: skalmodeller av litium, natrium och kalium, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m4-c1.svg', bredd: 440, hojd: 147, beskrivning: 'Skalmodeller av litium, natrium och kalium med två, tre och fyra skal och en valenselektron var.', bildtext: 'Alkalimetallernas atomer har olika många skal men en enda valenselektron.' },
        { typ: 'rubrik', text: 'En valenselektron gör dem reaktiva' },
        { typ: 'text', text: 'Ädelgasernas atomer har fullt yttersta skal och reagerar nästan aldrig. Hos en alkalimetall finns det bara en elektron i det yttersta skalet, och den kan lätt lämna atomen när metallen reagerar. Alkalimetallerna är därför mycket *reaktiva|reaktiv*, vilket betyder att de lätt deltar i kemiska reaktioner. Vad som händer med elektronen förklaras närmare i ett senare delkapitel.' }
      ]
    },
    {
      id: 'vatten', titel: 'Alkalimetallerna är mjuka metaller som reagerar med vatten',
      block: [
        { typ: 'rubrik', text: 'De mjuka metallerna kan förvaras i olja' },
        { typ: 'text', text: 'Alkalimetallerna är mjuka och kan skäras med en kniv. En ny snittyta är blank, men den blir snabbt matt när metallen reagerar med syret och fukten i luften. En matt yta visar att nya ämnen har bildats på metallen. För att skydda metaller som natrium och kalium från kontakt med luften kan de förvaras under olja eller fotogen. Eftersom alkalimetaller reagerar så lätt finns de i naturen i kemiska föreningar.' },
        { typ: 'text', text: 'Alkalimetallerna högst upp i gruppen har *låg densitet|densitet*. Det betyder att en bit metall har liten massa i förhållande till sin volym. Litium, natrium och kalium har lägre densitet än vatten och flyter därför på vattenytan medan de reagerar.' },
        { typ: 'rubrik', text: 'Reaktionen med vatten bildar vätgas' },
        { typ: 'text', text: 'Alla alkalimetaller reagerar med vatten. När natrium reagerar bildas natriumhydroxid och *vätgas*. Vätgasen bildar bubblor vid metallens yta. Med litium bildas i stället litiumhydroxid och med kalium bildas kaliumhydroxid.' },
        { typ: 'text', text: '\\[\\text{natrium} + \\text{vatten} \\rightarrow \\text{natriumhydroxid} + \\text{vätgas}\\]' },
        { typ: 'text', text: 'Reaktionen avger värme. När vätgasen blandas med luften kan värmen få den att börja brinna. Med kalium är reaktionen ofta så häftig att vätgasen tänds direkt. Efter reaktionen är vattnet *basiskt|basisk*. Ordet ”alkalisk” betyder ”basisk”, och det är därifrån familjen har fått sitt namn. Vad det innebär att en lösning är basisk förklaras i kapitlet om syror och baser.' },
        // [BILD C2: litium, natrium och kalium i vatten, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m4-c2.webp', bredd: 2038, hojd: 771, beskrivning: 'Tre glasskålar med vatten. I den vänstra bubblar en bit litium lugnt, i den mittersta fräser en bit natrium kraftigt, och i den högra brinner vätgasen med en violett låga kring en bit kalium.', bildtext: 'Från vänster litium, natrium och kalium i vatten. Reaktionen blir häftigare nedåt i gruppen, och med kalium tar vätgasen eld.' },
        { typ: 'text', text: 'Reaktionen med vatten blir häftigare ju längre ner i gruppen atomslaget står. Litium reagerar förhållandevis lugnt. Natrium reagerar häftigt och kalium mycket häftigt. Rubidium reagerar ännu häftigare.' }
      ]
    },
    {
      id: 'anvandning', titel: 'Alkalimetallerna används i föreningar och batterier',
      block: [
        { typ: 'rubrik', text: 'Litium, natrium och kalium har olika användningsområden' },
        { typ: 'text', text: 'Litium används i laddningsbara batterier till mobiltelefoner, datorer och elbilar. I sådana batterier ingår litium vanligen i kemiska föreningar. I vissa andra typer av batterier används däremot litium som metall. Där är metallen innesluten i ett tätt förslutet batteri.' },
        { typ: 'text', text: 'Natrium ingår i natriumklorid, föreningen som vi kallar koksalt. Förr användes natriumlampor med gult ljus som gatubelysning. Kalium är ett näringsämne som växter behöver för att växa. Därför kan konstgödsel innehålla kaliumföreningar som växterna kan ta upp. I de flesta användningar ingår alkalimetallerna i kemiska föreningar. Batterier som innehåller litiummetall är ett undantag.' },
        // [BILD C3: litium, natrium och kalium och vad de används till, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m4-c3.svg', bredd: 440, hojd: 137, beskrivning: 'Lista: litium i batterier, natrium i koksalt, kalium i konstgödsel.', bildtext: 'Alkalimetallerna används nästan alltid i föreningar: litium i batterier, natrium i koksalt och kalium i konstgödsel.' },
        { typ: 'rubrik', text: 'Alkalimetallerna har flera gemensamma egenskaper' },
        { typ: 'text', text: 'Alkalimetallernas atomer har en valenselektron. Grundämnena är mjuka metaller, och de översta i familjen har så låg densitet att de flyter på vatten. När alkalimetaller reagerar med vatten bildas vätgas. I naturen förekommer alkalimetallerna i föreningar, och reaktionen med vatten blir häftigare längre ner i gruppen.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Alkalimetallerna står i grupp 1: litium, natrium, kalium och rubidium. Väte står också i grupp 1 men är en icke-metall och ingen alkalimetall.',
          'Atomerna har en valenselektron, som lätt lämnar atomen. Därför är alkalimetallerna mycket reaktiva.',
          'Alkalimetallerna är mjuka och har låg densitet. De reagerar med vatten och bildar vätgas, och vattnet blir basiskt. Reaktionen blir häftigare längre ner i gruppen.',
          'Litium används i batterier, natrium finns i koksalt och kalium i konstgödsel. I naturen finns alkalimetallerna bara i föreningar.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
