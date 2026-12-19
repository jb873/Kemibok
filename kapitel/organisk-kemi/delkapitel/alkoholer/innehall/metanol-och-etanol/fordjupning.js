/* 📕 FÖRDJUPNING – ur doc/leveranser/alkoholer/Kap2-D4-B-Metanol-och-etanol-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Hur metanol görs, varför den är farlig och var gränserna går' },
        { typ: 'text', text: 'Standardtexten säger att metanol görs av kolmonoxid och vätgas, att kroppen gör myrsyra av den, att jäsningen stannar vid 12–15 procent och att starkare sprit kräver destillation. Här ser vi reaktionen bakom metanolen, varför etanol kan rädda någon som druckit metanol och var jäsningens och destillationens gränser går.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur metanol framställs ur *syntesgas*',
          'varför metanolförgiftning kommer sent, och varför etanol fungerar som motgift',
          'varför etanol innehåller så mycket energi, och varför destillation inte ger ren etanol'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'syntes', titel: 'Metanol tillverkas av kolmonoxid och vätgas',
      block: [
        { typ: 'rubrik', text: 'Reaktionen bygger en molekyl' },
        { typ: 'text', text: 'Standardtexten skriver metanolens framställning som en ordformel. Med formler blir den:' },
        { typ: 'text', text: '\\[\\ce{CO + 2 H2 -> CH3OH}\\]' },
        { typ: 'text', text: 'En kolmonoxidmolekyl och två vätgasmolekyler blir en metanolmolekyl. Räkna atomerna: en kolatom, en syreatom och fyra väteatomer på båda sidor. Reaktionen sker vid högt tryck och med en katalysator, som du läste om i texten om förbränningen.' },
        { typ: 'rubrik', text: 'Gasblandningen kallas syntesgas' },
        { typ: 'text', text: 'En blandning av kolmonoxid och vätgas kallas *syntesgas*, eftersom den används för att bygga upp, syntetisera, andra ämnen. Det är samma gaser som du mötte i koksugnsgasen i texten om kol och naturgas. I dag görs syntesgasen oftast av naturgas, men den kan också göras av biomassa, och då kommer kolet i metanolen från växter.' }
      ]
    },
    {
      id: 'motgift', titel: 'Etanol är motgift mot metanol',
      block: [
        { typ: 'rubrik', text: 'Giftet bildas i kroppen' },
        { typ: 'text', text: 'Standardtexten säger att det är myrsyran och inte metanolen som är giftig. Det får en märklig följd. Kroppen bryter ner metanol i två steg. Först blir metanolen formaldehyd, och sedan blir formaldehyden myrsyra. Det tar tid. De första timmarna märks bara något som liknar vanlig berusning. De allvarliga symtomen kommer först efter tolv till tjugofyra timmar, när myrsyran har hunnit bildas. Den som har druckit metanol kan alltså tro att det inte var farligt.' },
        { typ: 'rubrik', text: 'Levern tar etanolen först' },
        { typ: 'text', text: 'Levern bryter ner etanol och metanol på samma sätt, och den tar hand om etanolen först. Det används när någon har fått i sig metanol. Får personen etanol är levern upptagen med den, och metanolen hinner lämna kroppen med urinen och utandningsluften innan den blir myrsyra. Behandlingen följer alltså direkt av kemin. I dag används oftare ett läkemedel som stoppar nedbrytningen helt, men principen är densamma.' }
      ]
    },
    {
      id: 'granser', titel: 'Jäsningen och destillationen har gränser',
      block: [
        { typ: 'rubrik', text: 'Jäsningen lämnar energin kvar i etanolen' },
        { typ: 'text', text: 'I texten om fotosyntes och cellandning såg du att cellandningen bryter ner glukos hela vägen till koldioxid och vatten. Jäsningen börjar på samma sätt, men stannar halvvägs när syret saknas. Bara en liten del av glukosens energi frigörs. Resten finns kvar i etanolmolekylerna. Det är därför etanol kan användas som bränsle. Den energi som jästen inte fick ut frigörs när etanolen brinner.' },
        { typ: 'rubrik', text: 'Destillationen stannar vid 96 procent' },
        { typ: 'text', text: 'Standardtexten säger att ångan blir rikare på etanol än vätskan. Det gäller bara upp till en gräns. När blandningen innehåller omkring 96 procent etanol har ångan samma sammansättning som vätskan. Då går det inte längre att skilja ämnena åt genom destillation, hur många gånger man än destillerar. Därför är den starkaste spriten som går att köpa omkring 96 procent. Helt ren etanol kräver andra metoder, till exempel ämnen som binder det sista vattnet.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att metanol görs av två gaser, att kroppen gör myrsyra av den, att jäsningen bildar etanol och att destillation ger starkare sprit. Allt det stämmer. Fördjupningen visar att metanolen byggs av syntesgas, att förgiftningen kommer sent eftersom giftet bildas i kroppen, att jäsningen lämnar det mesta av energin kvar i etanolen och att destillationen har en gräns.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Metanol tillverkas av syntesgas: CO + 2 \\(\\ce{H2}\\) \\(\\rightarrow\\) \\(\\ce{CH3OH}\\).',
          'Kroppen gör om metanol till formaldehyd och sedan till myrsyra. Därför kommer symtomen sent.',
          'Levern bryter ner etanol före metanol. Därför fungerar etanol som motgift.',
          'Jäsningen stannar halvvägs, och det mesta av glukosens energi finns kvar i etanolen.',
          'Destillation av etanol och vatten stannar vid omkring 96 procent etanol.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
