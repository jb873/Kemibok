/* 📕 FÖRDJUPNING – ur doc/leveranser/syror-och-estrar/Kap2-D5-B-Organiska-syror-i-vardagen-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Kedjan påverkar mer än det syns' },
        { typ: 'text', text: 'Standardtexten säger att myrsyra är lite starkare än de andra syrorna och att syror med långa kedjor är fasta. Här ser vi varför kedjan påverkar syrans styrka, hur man kan göra en organisk syra mycket starkare, och hur egenskaperna ändras steg för steg längs serien.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur atomerna i kedjan påverkar laddningen i jonen, och vad *induktiv effekt* är',
          'hur lukten, smältpunkten och smaken följer kedjelängden',
          'varför lingon håller utan konserveringsmedel'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'styrka', titel: 'Kedjan påverkar syrans styrka',
      block: [
        { typ: 'rubrik', text: 'Kolkedjan trycker på laddningen' },
        { typ: 'text', text: 'I Fördjupningen till text A såg du att syrans styrka beror på hur stabil den negativa jonen är. Ju bättre laddningen kan spridas ut, desto lättare lämnar syran sin vätejon. En kolkedja gör det svårare. Kol- och väteatomerna skjuter elektroner en aning mot karboxylgruppen, och då blir jonen lite mindre stabil. Syran blir lite svagare. Myrsyra saknar kedja och är därför starkast av de fyra första.' },
        { typ: 'text', text: 'Effekten kallas *induktiv effekt*. Den avtar snabbt med avståndet. Redan vid den tredje kolatomen märks den knappt, och därför är propionsyra och smörsyra nästan lika starka som ättiksyra.' },
        { typ: 'rubrik', text: 'Klor gör syran starkare' },
        { typ: 'text', text: 'Effekten kan också gå åt andra hållet. Byter man en väteatom i ättiksyrans kedja mot en kloratom händer motsatsen. Klor drar elektroner till sig, laddningen sprids bättre och syran blir starkare. Kloroättiksyra är ungefär åttio gånger starkare än ättiksyra. Med tre kloratomer blir trikloroättiksyra en stark syra, omkring tiotusen gånger starkare än ättiksyra, fast karboxylgruppen är densamma.' }
      ]
    },
    {
      id: 'kedjelangd', titel: 'Egenskaperna ändras steg för steg',
      block: [
        { typ: 'rubrik', text: 'Lukten följer kedjan' },
        { typ: 'text', text: 'Myrsyra och ättiksyra luktar skarpt och stickande. Smörsyra med fyra kolatomer luktar härsket. Syrorna med sex, åtta och tio kolatomer luktar som get, och de har fått namn efter det: kapronsyra, kaprylsyra och kaprinsyra, efter latinets ord för get. Först när kedjan blir ännu längre avtar lukten, eftersom molekylerna har svårt att lämna ämnet och nå näsan.' },
        { typ: 'rubrik', text: 'Gränsen mellan flytande och fast' },
        { typ: 'text', text: 'I en del läroböcker står det att alla organiska syror med sex kolatomer eller fler är fasta. Det stämmer inte. Hexansyra med sex kolatomer smälter vid −3 °C och oktansyra med åtta vid 17 °C. Den första syran i serien som är fast vid rumstemperatur är dekansyra med tio kolatomer, som smälter vid 31 °C. Palmitinsyra smälter vid 63 °C och stearinsyra vid 69 °C.' },
        { typ: 'text', text: 'Smältpunkten stiger inte helt jämnt. Syror med jämnt antal kolatomer har högre smältpunkt än grannarna med udda antal, eftersom molekylerna packas tätare. Ättiksyra smälter till exempel vid 17 °C, men propansyra först vid −21 °C.' }
      ]
    },
    {
      id: 'bensoesyra', titel: 'Lingon skyddar sig med bensoesyra',
      block: [
        { typ: 'rubrik', text: 'En syra med en ring' },
        { typ: 'text', text: '*Bensoesyra* är en organisk syra där karboxylgruppen sitter på en ring av sex kolatomer. Den finns naturligt i lingon och hjortron. Bensoesyran hämmar mögel och jäst, och det är därför lingonsylt kan hålla länge utan tillsatt konserveringsmedel. Samma ämne tillverkas också och används som konserveringsmedel med numret E 210.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att myrsyra är lite starkare, att längre kedja ger högre smältpunkt och att syror används för att konservera mat. Allt det stämmer. Fördjupningen visar att kedjan påverkar styrkan genom att skjuta elektroner mot jonen, att lukten och smältpunkten ändras steg för steg och inte i ett hopp, och att naturen själv använder organiska syror för att konservera.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En kolkedja gör syran lite svagare, eftersom den skjuter elektroner mot den negativa jonen. Det kallas induktiv effekt. Klor i kedjan gör syran starkare.',
          'Syrorna med sex, åtta och tio kolatomer luktar get. Lukten avtar först vid längre kedjor.',
          'Den första fasta syran i serien är dekansyra med tio kolatomer. Syror med jämnt antal kolatomer har högre smältpunkt än grannarna.',
          'Bensoesyra finns i lingon och hjortron och hämmar mögel och jäst. Den används också som konserveringsmedel, E 210.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
