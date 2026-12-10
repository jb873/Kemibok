/* 📕 FÖRDJUPNING – ur doc/leveranser/hallbar-utveckling/Kap4-D1-A-Hallbar-utveckling-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Hur man ritar modellen säger något om hur man tänker' },
        { typ: 'text', text: 'Standardtexten visar de tre dimensionerna som tre cirklar som överlappar. Det är det vanligaste sättet att rita dem, men inte det enda. Här ser vi en annan modell där naturen är grunden för de andra två, och hur forskare försöker mäta hur mycket naturen tål.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'skillnaden mellan Venndiagrammet och *tårtmodellen*',
          'vad *planetära gränser|planetär gräns* är'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'tartan', titel: 'Naturen kan ses som grunden för de andra dimensionerna',
      block: [
        { typ: 'rubrik', text: 'Venndiagrammet ger dimensionerna samma vikt' },
        { typ: 'text', text: 'I Venndiagrammet är de tre cirklarna lika stora. Det kan ge intrycket att dimensionerna kan bytas mot varandra: lite mindre natur mot lite mer ekonomi. Den bilden är användbar när man vill visa att en lösning måste fungera i alla tre samtidigt.' },
        { typ: 'rubrik', text: 'Tårtmodellen lägger naturen i botten' },
        { typ: 'text', text: 'Forskare vid Stockholm Resilience Centre har ritat samma sak som en tårta i tre våningar. I botten ligger biosfären, alltså naturen med klimat, vatten, mark och liv. Ovanpå den ligger samhället, och överst ekonomin. Tanken är att ekonomin finns inom samhället, och att samhället finns inom naturen. Utan fungerande natur finns inga människor, och utan människor ingen ekonomi.' },
        { typ: 'rubrik', text: 'Båda modellerna används' },
        { typ: 'text', text: 'Venndiagrammet är inte fel. Det visar att något måste fungera i alla tre dimensioner. Tårtmodellen lägger till något: att dimensionerna inte är lika mycket värda när naturens gränser nås. En fabrik kan läggas ner och byggas upp igen, men en art som har dött ut kommer aldrig tillbaka.' }
      ]
    },
    {
      id: 'planetara-granser', titel: 'Naturen har gränser som går att mäta',
      block: [
        { typ: 'rubrik', text: 'Nio planetära gränser' },
        { typ: 'text', text: 'Forskare har försökt bestämma hur mycket jordens system tål innan de riskerar att förändras på ett sätt som är svårt att vända. De kallar det *planetära gränser|planetär gräns*. Det finns nio sådana gränser. Några av dem är klimatet, den biologiska mångfalden, kvävets och fosforns kretslopp, sötvattnet, ozonlagret och havets försurning.' },
        { typ: 'rubrik', text: 'Flera gränser är redan passerade' },
        { typ: 'text', text: 'Enligt forskarna är flera av gränserna redan passerade, bland annat för klimatet, den biologiska mångfalden och kvävets och fosforns kretslopp. Det betyder inte att jorden går under, men att risken för stora och svåra förändringar har ökat. Gränserna är uppskattningar, och forskarna justerar dem när de får ny kunskap. Flera av dem kommer du att möta igen i kapitlets delar om kretslopp och miljöproblem.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Venndiagrammet visar att en lösning måste fungera i alla tre dimensioner samtidigt. Tårtmodellen visar naturen som grunden för samhället och ekonomin.',
          'Planetära gränser är forskarnas uppskattning av hur mycket jordens system tål. Det finns nio, och flera är redan passerade, bland annat för klimatet och kvävets och fosforns kretslopp.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
