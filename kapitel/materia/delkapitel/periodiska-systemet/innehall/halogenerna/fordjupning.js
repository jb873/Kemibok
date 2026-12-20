/* 📕 FÖRDJUPNING – ur doc/leveranser/periodiska-systemet/Kap1-D4-D-Halogenerna-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Halogenerna följer ett mönster åt andra hållet' },
        { typ: 'text', text: 'Hos alkalimetallerna blir reaktionerna häftigare längre ner i gruppen. Hos halogenerna är det tvärtom. Här ser vi varför, hur det kan visas i ett försök, och hur bildningen av koksalt skrivs med kemiska tecken.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'varför halogenerna blir mindre reaktiva längre ner i gruppen',
          'att klor kan tränga undan jod ur ett salt',
          'hur reaktionen mellan natrium och klor skrivs balanserad med kemiska tecken'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'reaktivitet', titel: 'Halogenerna blir mindre reaktiva nedåt',
      block: [
        { typ: 'rubrik', text: 'Elektronen ska in, inte ut' },
        { typ: 'text', text: 'En alkalimetallatom reagerar genom att den ensamma valenselektronen lämnar atomen. Det går lättare ju längre från kärnan elektronen sitter. En halogenatom reagerar i stället genom att den får en elektron till i sitt yttersta skal. Det går lättare ju närmare kärnan skalet ligger, eftersom kärnans positiva laddning då drar hårdare. Fluoratomen är minst, och dess yttersta skal ligger närmast kärnan. Därför är fluor mest reaktivt och jod minst.' },
        { typ: 'rubrik', text: 'Klor tränger undan jod' },
        { typ: 'text', text: 'Mönstret går att visa i ett försök. Om klor leds ner i en lösning av saltet kaliumjodid reagerar kloret med saltet. Det bildas kaliumklorid, och jod frigörs. Lösningen, som var färglös, blir gulbrun av joden.' },
        { typ: 'text', text: '\\[\\text{kaliumjodid} + \\text{klor} \\rightarrow \\text{kaliumklorid} + \\text{jod}\\]' },
        { typ: 'text', text: 'Klor är mer reaktivt än jod och tar jodens plats i saltet. Det omvända sker inte: jod kan inte tränga undan klor ur kaliumklorid.' },
        { typ: 'rubrik', text: 'Formen ändras också nedåt' },
        { typ: 'text', text: 'Även formen följer ett mönster. Fluor och klor är gaser, brom är en vätska och jod är fast. Kokpunkterna stiger nedåt i gruppen: fluor kokar vid −188 °C, klor vid −34 °C och brom vid 59 °C. Jod smälter vid 114 °C.' }
      ]
    },
    {
      id: 'formeln', titel: 'Koksaltet med kemiska tecken',
      block: [
        { typ: 'rubrik', text: 'Klor består av molekyler' },
        { typ: 'text', text: 'I Standardtexten skrevs bildningen av koksalt med ord. Med kemiska tecken behöver man tänka på att grundämnet klor består av molekyler med två atomer, \\(\\ce{Cl2}\\)⁠. Formeln måste därför balanseras, som du lärde dig i delkapitlet om balansering:' },
        { typ: 'text', text: '\\[\\ce{2 Na + Cl2 -> 2 NaCl}\\]' },
        { typ: 'text', text: 'Två natriumatomer och två kloratomer finns på båda sidor om pilen. Formeln stämmer alltså med materiaprincipen.' },
        { typ: 'rubrik', text: 'Jod i saltet' },
        { typ: 'text', text: 'Om kroppen får för lite jod kan sköldkörteln på halsen svälla. Det kallas struma och var förr vanligt i delar av Sverige, där jorden och vattnet innehåller lite jod. Sedan 1936 säljs joderat salt i Sverige, och struma av jodbrist har blivit ovanligt.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att halogenerna reagerar lätt eftersom de saknar en elektron. Det stämmer. Fördjupningen visar att det går lättast när det yttersta skalet ligger nära kärnan, och därför är det fluor som reagerar mest.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Halogenerna reagerar genom att få en elektron till. Det går lättare ju närmare kärnan det yttersta skalet ligger. Därför är fluor mest reaktivt och jod minst.',
          'Klor tränger undan jod ur kaliumjodid, men jod kan inte tränga undan klor.',
          'Kokpunkterna stiger nedåt i gruppen: fluor och klor är gaser, brom en vätska och jod fast.',
          'När bildningen av koksalt skrivs med kemiska tecken måste formeln balanseras, eftersom klor består av molekyler med två atomer. Joderat salt har sålts i Sverige sedan 1936 mot struma.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
