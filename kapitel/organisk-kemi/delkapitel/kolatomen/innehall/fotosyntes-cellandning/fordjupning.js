/* 📕 FÖRDJUPNING – ur doc/leveranser/kolatomen/Kap2-D1-C-Fotosyntes-och-cellandning-alla-nivaer-v3.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Formlerna kan prövas med mätningar' },
        { typ: 'text', text: 'Standardtexten visar fotosyntesen och cellandningen som två formler. Här ser vi hur ett försök för fyrahundra år sedan började avslöja var växternas material kommer ifrån, hur man kan kontrollera formeln med massor, och vad som händer när socker bryts ner utan syrgas.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad van Helmont kom fram till med sitt pilträd, och vad han inte kunde veta',
          'att en balanserad formel också visar att massan är densamma före och efter',
          'varför *jäsning|jäsning* frigör mindre energi än cellandning'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'pilen', titel: 'Ett pilträd visade att växten inte byggs av jord',
      block: [
        { typ: 'rubrik', text: 'Jorden minskade nästan ingenting' },
        { typ: 'text', text: 'På 1600-talet planterade den flamländske läkaren Jan Baptist van Helmont ett litet pilträd på ungefär 2,3 kg i en kruka med ungefär 91 kg torkad jord. I fem år gav han trädet bara regnvatten. Sedan mätte han massorna igen. Trädet hade nu en massa på ungefär 77 kg, men jorden hade bara minskat med ungefär 57 gram.' },
        { typ: 'rubrik', text: 'Rätt om jorden, fel om vattnet' },
        { typ: 'text', text: 'Van Helmont drog slutsatsen att trädet måste vara byggt av vatten. Han hade rätt i att det inte var byggt av jord. Men vatten var bara en del av svaret. Det mesta av trädets torra massa är kol, och det kolet kom från luftens koldioxid. Den möjligheten kunde han inte pröva, eftersom ingen på hans tid kunde mäta gaser. Försöket är ett exempel på att en noggrann mätning kan ge rätt resultat men en ofullständig slutsats, eftersom man bara prövar de förklaringar man känner till.' }
      ]
    },
    {
      id: 'massan', titel: 'Massan räknas också',
      block: [
        { typ: 'rubrik', text: 'Formelmassorna är lika stora på båda sidor' },
        { typ: 'text', text: 'I delkapitlet om reaktionsformler räknade du formelmassor. Det går att göra med fotosyntesen. Koldioxid har formelmassan 44 u, vatten 18 u, glukos 180 u och syrgas 32 u. Till vänster i formeln står sex koldioxidmolekyler och sex vattenmolekyler:' },
        { typ: 'text', text: '\\[6 \\cdot 44\\,\\text{u} + 6 \\cdot 18\\,\\text{u} = 264\\,\\text{u} + 108\\,\\text{u} = 372\\,\\text{u}\\]' },
        { typ: 'text', text: 'Till höger står en glukosmolekyl och sex syrgasmolekyler:' },
        { typ: 'text', text: '\\[180\\,\\text{u} + 6 \\cdot 32\\,\\text{u} = 180\\,\\text{u} + 192\\,\\text{u} = 372\\,\\text{u}\\]' },
        { typ: 'rubrik', text: 'Balansering och massans bevarande är samma sak' },
        { typ: 'text', text: 'Att formeln är balanserad, med lika många atomer av varje slag på båda sidor, betyder alltså också att massan är densamma före och efter reaktionen. Det är materiaprincipen igen: atomer kan byta partner, men de försvinner inte och tillkommer inte.' }
      ]
    },
    {
      id: 'jasning', titel: 'Socker kan brytas ner utan syrgas',
      block: [
        { typ: 'rubrik', text: 'Jäst gör etanol och koldioxid' },
        { typ: 'text', text: 'När det inte finns syrgas kan jästsvampar bryta ner glukos på ett annat sätt. Det kallas jäsning, och det bildas etanol och koldioxid:' },
        { typ: 'text', text: '\\[\\ce{C6H12O6 -> 2 C2H5OH + 2 CO2}\\]' },
        { typ: 'text', text: 'Det är koldioxiden som får en deg att jäsa, och etanolen är den alkohol som du ska läsa mer om i delkapitlet om alkoholer.' },
        { typ: 'rubrik', text: 'Energin stannar kvar i etanolen' },
        { typ: 'text', text: 'Jäsning frigör mycket mindre energi än cellandning. Förklaringen syns i formlerna. Vid cellandningen bryts glukosen ner ända till koldioxid och vatten, och nästan all kemisk energi frigörs. Vid jäsningen blir en stor del av kolet kvar i etanol, och etanol innehåller fortfarande mycket kemisk energi. Därför kan etanol brinna och användas som bränsle. Energin som solen en gång lagrade i sockret finns alltså till stor del kvar i etanolen.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten visar fotosyntesen och cellandningen som två balanserade formler. Det stämmer. Fördjupningen visar att formlerna kan prövas med mätningar, att balanseringen också betyder att massan bevaras, och att socker kan brytas ner på mer än ett sätt.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Van Helmonts pilträd växte från ungefär 2,3 kg till 77 kg medan jorden bara minskade med 57 gram. Trädet var alltså inte byggt av jord. Att kolet kom från luften kunde han inte veta.',
          'I fotosyntesen är massan 372 u på båda sidor. En balanserad formel visar att massan bevaras.',
          'Vid jäsning bryts glukos ner till etanol och koldioxid utan syrgas. Den frigör mindre energi än cellandning, eftersom mycket energi finns kvar i etanolen.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
