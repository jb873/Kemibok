/* 📕 FÖRDJUPNING – ur doc/leveranser/kolvaten/Kap2-D2-A-Kolvaten-och-alkaner-alla-nivaer-v3.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Regeln och bilden har gränser' },
        { typ: 'text', text: 'Standardtexten beskriver kolkedjan som en stomme, ger regeln \\(\\mathrm{C}_{n}\\mathrm{H}_{2n+2}\\) och ritar strukturformler på papper. Här ser vi vad bilden av stommen döljer, var regeln slutar gälla och vad strukturformeln inte kan visa.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'varför bindningen mellan kol och väte inte är svagare än den mellan två kolatomer',
          'varför en ring av kolatomer har färre väteatomer än en kedja, och hur formelmassan växer i serien',
          'varför en kolkedja hela tiden byter form'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'utfyllnad', titel: 'Väteatomerna är ingen utfyllnad',
      block: [
        { typ: 'rubrik', text: 'Bindningen mellan kol och väte är stark' },
        { typ: 'text', text: 'Standardtexten beskriver väteatomerna som något som fyller ut de bindningar som blir över. Det är en användbar bild när man ska räkna atomer, men den ger fel uppfattning om vad som håller ihop molekylen.' },
        { typ: 'text', text: 'En bindning mellan kol och väte är inte svagare än en bindning mellan två kolatomer. Den är tvärtom något starkare. Det krävs ungefär 413 kJ för att bryta en mol C–H-bindningar, men ungefär 347 kJ för en mol C–C-bindningar.' },
        { typ: 'text', text: 'Det märks när kolväten brinner. Reaktionen bryter både C–H- och C–C-bindningar, och den startar inte av sig själv. Den kräver en gnista eller en låga, eftersom bindningarna är starka.' },
        { typ: 'rubrik', text: 'Stommen är det som skiljer ämnena åt' },
        { typ: 'text', text: 'Att kolkedjan ändå ritas som en stomme beror på att det är kolatomerna som varierar. Väteatomerna sitter alltid på samma sätt, med en bindning var, och visar inte vilket ämne det är. Kolskelettet gör det. Den som vill veta vilket kolväte det är tittar därför på kolatomerna.' }
      ]
    },
    {
      id: 'oppna-kedjor', titel: 'Regeln CₙH₂ₙ₊₂ gäller bara öppna kedjor',
      block: [
        { typ: 'rubrik', text: 'En ring kostar två väteatomer' },
        { typ: 'text', text: 'En kolkedja med sex kolatomer har två ändar. Ändkolatomerna får tre väteatomer var och de fyra i mitten två var, sammanlagt fjorton. Summaformeln blir \\(\\ce{C6H14}\\)⁠, och regeln stämmer: 2 · 6 + 2 = 14.' },
        { typ: 'text', text: 'Men kolatomer kan också bindas samman så att kedjan sluts till en ring. Då finns inga ändar kvar. Varje kolatom binder till två grannar och bär två väteatomer. Sex kolatomer ger då tolv väteatomer. Ämnet heter cyklohexan och har summaformeln \\(\\ce{C6H12}\\)⁠.' },
        { typ: 'text', text: 'Slutningen kostar alltså två väteatomer, samma två som satt på ändarna innan kedjan slöts. Regeln \\(\\mathrm{C}_{n}\\mathrm{H}_{2n+2}\\) förutsätter därför en öppen kedja, rak eller grenad. Skillnaden på två väteatomer återkommer i texten om omättade kolväten, där en dubbelbindning kostar exakt lika mycket.' },
        { typ: 'rubrik', text: 'Varje steg i serien ökar formelmassan med 14 u' },
        { typ: 'text', text: 'Eftersom varje steg i alkanserien lägger till \\(\\ce{CH2}\\)⁠, ökar formelmassan lika mycket varje gång. En kolatom har massan 12 u och en väteatom 1 u, så \\(\\ce{CH2}\\) har formelmassan 14 u.' },
        { typ: 'text', text: 'Metan har formelmassan 16 u, etan 30 u och propan 44 u. Skillnaden mellan grannarna är 14 u hela vägen. I nästa text ser du att kokpunkten stiger på samma regelbundna sätt.' }
      ]
    },
    {
      id: 'rorelse', titel: 'Kedjan är varken rak eller stilla',
      block: [
        { typ: 'rubrik', text: 'Kedjan är ett sicksack' },
        { typ: 'text', text: 'I delkapitlet om molekyler såg du i Fördjupningen att kolatomens fyra bindningar pekar mot hörnen av en tetraeder. En kolkedja kan därför aldrig bli en rak linje. Den blir ett sicksack, hur den än ritas.' },
        { typ: 'rubrik', text: 'Molekylen vrider sig hela tiden' },
        { typ: 'text', text: 'Kring en enkelbindning kan de två halvorna av molekylen vrida sig fritt i förhållande till varandra. Det sker hela tiden vid vanlig temperatur, miljarder gånger i sekunden. En butanmolekyl har därför ingen bestämd form. Den är utsträckt i ett ögonblick och ihopvikt i nästa.' },
        { typ: 'text', text: 'Det får en följd som är viktig i texten om isomerer. Två strukturformler som ser olika ut på pappret, en rak kedja och en som böjer sig, kan föreställa samma ämne. Det gäller om man kan komma från den ena till den andra bara genom att vrida kring enkelbindningar. Först när man måste bryta en bindning för att komma från den ena till den andra handlar det om två olika ämnen.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten beskriver kolkedjan som en stomme, ger regeln \\(\\mathrm{C}_{n}\\mathrm{H}_{2n+2}\\) och ritar strukturformler på papper. Allt det stämmer. Stommen beskriver vad som skiljer ämnena åt, inte vad som är starkt. Regeln gäller inom sitt område, och det området är öppna kedjor. Strukturformeln visar vad som sitter bundet till vad, men inte vinklar eller rörelse. Det är värt att fråga vad en regel eller en bild förutsätter varje gång du möter en.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En C–H-bindning är något starkare än en C–C-bindning. Kolkedjan ritas som stomme för att det är kolatomerna som skiljer ämnena åt.',
          '\\(\\mathrm{C}_{n}\\mathrm{H}_{2n+2}\\) gäller öppna kedjor. En ring av sex kolatomer, cyklohexan, har summaformeln \\(\\ce{C6H12}\\)⁠.',
          'Varje steg i alkanserien ökar formelmassan med 14 u.',
          'En kolkedja är ett sicksack som hela tiden vrider sig kring enkelbindningarna. Två ritningar som går att vrida över i varandra föreställer samma ämne.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
