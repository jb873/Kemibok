/* 📗 ENKEL – ur doc/leveranser/periodiska-systemet/Kap1-D4-C-Alkalimetallerna-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Alkalimetallerna har en enda valenselektron' },
        { typ: 'text', text: 'Tänk dig en metall som är så mjuk att du kan skära den med en kniv, som flyter på vatten och som fräser när den kommer i vattnet. Så är alkalimetallerna. I den här texten får du veta varför de beter sig så.' },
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
        { typ: 'rubrik', text: 'Fyra alkalimetaller' },
        { typ: 'text', text: '*Alkalimetallerna|alkalimetall* är familjen i grupp 1, längst till vänster i periodiska systemet. De fyra första är litium, natrium, kalium och rubidium.' },
        { typ: 'rubrik', text: 'Väte hör inte till familjen' },
        { typ: 'text', text: 'Väte står också i grupp 1, högst upp. Men väte är ingen alkalimetall. Väte är en gas och ingen metall alls. Det har bara fått sin plats i grupp 1 för att väteatomen har en elektron.' },
        { typ: 'rubrik', text: 'En elektron ytterst' },
        { typ: 'text', text: 'Alkalimetallernas atomer har olika många skal. Men alla har bara en elektron i det yttersta skalet. Den kallas *valenselektron*. Det är därför familjen liknar varandra så mycket.' },
        // [BILD C1: skalmodeller av litium, natrium och kalium, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m4-c1.svg', bredd: 440, hojd: 147, beskrivning: 'Skalmodeller av litium, natrium och kalium med två, tre och fyra skal och en valenselektron var.', bildtext: 'Alla tre har en elektron i det yttersta skalet.' },
        { typ: 'rubrik', text: 'Den ensamma elektronen' },
        { typ: 'text', text: 'Ädelgaserna har ett fullt yttersta skal och reagerar nästan aldrig. Alkalimetallerna är tvärtom. Den enda elektronen i det yttersta skalet lämnar atomen lätt. Därför reagerar alkalimetallerna mycket lätt. Vi säger att de är *reaktiva|reaktiv*. Vad som händer med elektronen läser du om senare.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: alkalimetallerna har en valenselektron, och därför reagerar de mycket lätt.' }
      ]
    },
    {
      id: 'vatten', titel: 'Alkalimetallerna är mjuka metaller som reagerar med vatten',
      block: [
        { typ: 'rubrik', text: 'Så mjuka att du kan skära dem' },
        { typ: 'text', text: 'Alkalimetallerna är mjuka. Du kan skära en bit natrium med en vanlig kniv. Precis där du har skurit är metallen blank. Men snart blir ytan matt. Det beror på att metallen reagerar med syret och fukten i luften. Därför förvaras natrium och kalium i olja, så att luften inte kommer åt dem. I naturen finns alkalimetallerna aldrig rena. De finns bara i föreningar.' },
        { typ: 'rubrik', text: 'Lägre densitet än vatten' },
        { typ: 'text', text: 'Litium, natrium och kalium har lägre densitet än vatten. De har *låg densitet|densitet*. Därför flyter de på vattnet.' },
        { typ: 'rubrik', text: 'Vad händer i vatten?' },
        { typ: 'text', text: 'När en bit natrium läggs i vatten händer det här:' },
        { typ: 'numrerad', punkter: [
          'Natriumet flyter på vattenytan.',
          'Natriumet reagerar med vattnet, och det bildas *vätgas*. Gasen syns som bubblor.',
          'Reaktionen ger ifrån sig värme.',
          'Värmen kan få vätgasen att börja brinna.'
        ] },
        { typ: 'text', text: '\\[\\text{natrium} + \\text{vatten} \\rightarrow \\text{natriumhydroxid} + \\text{vätgas}\\]' },
        // [BILD C2: litium, natrium och kalium i vatten, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m4-c2.webp', bredd: 2038, hojd: 771, beskrivning: 'Tre glasskålar med vatten. I den vänstra bubblar en bit litium lugnt, i den mittersta fräser en bit natrium kraftigt, och i den högra brinner vätgasen med en violett låga kring en bit kalium.', bildtext: 'Litium bubblar lugnt, natrium fräser och kalium brinner.' },
        { typ: 'rubrik', text: 'Vattnet blir basiskt' },
        { typ: 'text', text: 'Efter reaktionen har vattnet blivit *basiskt|basisk*. Ett annat ord för basisk är alkalisk. Det är därifrån alkalimetallerna har fått sitt namn. Vad basiskt betyder läser du om i kapitlet om syror och baser.' },
        { typ: 'rubrik', text: 'Häftigare längre ner' },
        { typ: 'text', text: 'Ju längre ner i gruppen, desto häftigare blir reaktionen. Litium reagerar ganska lugnt. Natrium reagerar häftigt. Kalium reagerar så häftigt att vätgasen tar eld direkt. Rubidium reagerar ännu häftigare.' }
      ]
    },
    {
      id: 'anvandning', titel: 'Alkalimetallerna används i föreningar och batterier',
      block: [
        { typ: 'rubrik', text: 'Litium i batterier' },
        { typ: 'text', text: 'Litium finns i batterierna i mobiltelefoner, datorer och elbilar. I de flesta av de batterierna sitter litium i kemiska föreningar.' },
        { typ: 'rubrik', text: 'Natrium och kalium' },
        { typ: 'text', text: 'Natrium finns i koksalt. Det kemiska namnet på koksalt är natriumklorid. Förr lyste natriumlampor med gult ljus längs gatorna. Kalium behöver växterna för att växa. Därför finns kalium i konstgödsel.' },
        // [BILD C3: litium, natrium och kalium och vad de används till, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m4-c3.svg', bredd: 440, hojd: 137, beskrivning: 'Lista: litium i batterier, natrium i koksalt, kalium i konstgödsel.', bildtext: 'Tre alkalimetaller och vad de används till.' },
        { typ: 'rubrik', text: 'Det här har familjen gemensamt' },
        { typ: 'text', text: 'Alkalimetallerna har en valenselektron. De är mjuka metaller, och de översta i gruppen flyter på vatten. De reagerar med vatten, och då bildas vätgas. I naturen finns de bara i föreningar. Och ju längre ner i gruppen, desto häftigare reagerar de.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Alkalimetallerna står i grupp 1: litium, natrium, kalium och rubidium. Väte är ingen alkalimetall.',
          'De har en valenselektron, som lätt lämnar atomen. Därför reagerar de mycket lätt.',
          'De är mjuka och lätta. I vatten bildas vätgas, och vattnet blir basiskt. Längre ner i gruppen blir reaktionen häftigare.',
          'Litium finns i batterier, natrium i koksalt och kalium i konstgödsel.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
