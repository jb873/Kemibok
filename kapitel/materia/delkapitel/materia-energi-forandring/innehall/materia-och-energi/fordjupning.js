/* 📕 FÖRDJUPNING – ur doc/leveranser/materia-energi/Kap1-D1-A-Materia-och-energi-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Fördjupningen tittar på det som händer med partiklarna' },
        { typ: 'text', text: 'Standardtexten beskrev energi och materia så som vi möter dem i vardagen: i mat, i solljus och i en brasa. Här tittar vi i stället på vad som händer med de små partiklarna. Då visar det sig att energiformerna hänger ihop mer än man kan tro, och att materiaprincipen i kemiska reaktioner nästan, men inte helt exakt, stämmer.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'att nästan alla energiformer i grunden är rörelse eller läge',
          'att energi frigörs när atomer binds ihop, inte när bindningar bryts',
          'att massan ändras en aning när energi avges',
          'varför materiaprincipen gäller i kemiska reaktioner men inte i *kärnreaktioner|kärnreaktion*'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'rorelse-eller-lage', titel: 'Nästan all energi är rörelse eller läge',
      block: [
        { typ: 'rubrik', text: 'Energiformerna går tillbaka på rörelse och läge' },
        { typ: 'text', text: 'Standardtexten nämner fyra energiformer: rörelseenergi, värmeenergi, strålningsenergi och kemisk energi. I fysiken finns fler, till exempel *lägesenergi*, som en bok har när den står högt upp på en hylla, och elektrisk energi. Listan är praktisk, men formerna är inte olika saker. Tittar man på partiklarna går nästan alla tillbaka på två: rörelse och läge.' },
        { typ: 'text', text: 'Värmeenergi är rörelseenergi. Den är summan av all rörelseenergi hos ämnets partiklar, som hela tiden darrar, roterar och far omkring. Det är därför ett ämne blir varmare när partiklarna rör sig snabbare.' },
        { typ: 'rubrik', text: 'Kemisk energi är lägesenergi' },
        { typ: 'text', text: 'Atomerna i ett ämne hålls på plats av krafter som drar dem mot varandra, ungefär som magneter. När atomerna byter plats i en kemisk reaktion hamnar de i nya lägen. Om de nya lägena är ”lägre”, på samma sätt som när en bok faller från en hylla, frigörs energi.' },
        { typ: 'rubrik', text: 'Energi frigörs när bindningar bildas, inte när de bryts' },
        { typ: 'text', text: 'Här finns en vanlig missuppfattning: att energin skulle sitta inne i bindningarna och släppas ut när de bryts. Det är tvärtom. Att bryta en bindning kräver alltid energi. Energi frigörs först när atomerna binds ihop på nytt, i bindningar som är starkare än de gamla.' },
        { typ: 'text', text: 'Strålningsenergin är undantaget. Den går inte tillbaka på rörelse eller läge hos ämnets partiklar, utan är en egen energiform som kan färdas genom tomma rymden.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardnivåns lista över energiformer är inte fel. Den sorterar energin efter var vi möter den i vardagen: i mat, i bränsle, i solljus. Fördjupningen sorterar efter vad som händer med partiklarna. Båda sätten används, beroende på vad man vill förklara.' }
      ]
    },
    {
      id: 'massan-andras', titel: 'Massan ändras, men för lite för att någon våg ska märka det',
      block: [
        { typ: 'rubrik', text: 'Massan och energin hänger ihop' },
        { typ: 'text', text: 'Standardtexten säger att massan är lika stor före och efter en kemisk reaktion. För all mätning du någonsin kommer att göra i skolan stämmer det. Men helt exakt är det inte.' },
        { typ: 'text', text: 'Albert Einstein visade att energi och massa hänger ihop. När ett ämne avger energi, till exempel som värme och ljus, minskar dess massa en aning. När veden brinner och värmer rummet har koldioxiden, vattenångan och askan därför lite mindre massa än veden och syret hade. Skillnaden är ungefär en tiomiljarddel av massan. Ingen våg i världen kan väga så noga på en brasa.' },
        { typ: 'rubrik', text: 'I kärnreaktioner blir skillnaden stor' },
        { typ: 'text', text: 'I *kärnreaktioner|kärnreaktion* är det annorlunda. Där är det atomkärnorna som förändras, och nya atomslag bildas. Det sker i solen och i kärnkraftverk. Där blir från knappt en tusendel till under en hundradel av massan till energi. Det är därför så lite bränsle ger så mycket energi.' },
        { typ: 'rubrik', text: 'Materiaprincipen gäller för kemiska reaktioner' },
        { typ: 'text', text: 'Materiaprincipen säger att atomerna bevaras i kemiska reaktioner, och det stämmer helt: inga atomer försvinner och inga nya bildas. Det som ändras är massan, och i kemiska reaktioner ändras den så lite att den i praktiken är densamma. Därför gäller materiaprincipen för kemiska reaktioner men inte för kärnreaktioner.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Nästan alla energiformer är i grunden rörelse eller läge. Värmeenergi är partiklarnas rörelse, och kemisk energi är atomernas lägesenergi. Strålningsenergi, alltså ljus, är en egen energiform.',
          'Att bryta en bindning kräver energi. Energi frigörs när atomerna binds ihop i starkare bindningar.',
          'När energi avges minskar massan en aning. I kemiska reaktioner är skillnaden ungefär en tiomiljarddel, och ingen våg kan märka den.',
          'I kärnreaktioner förändras atomkärnorna och massan ändras märkbart. Därför gäller materiaprincipen bara för kemiska reaktioner.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
