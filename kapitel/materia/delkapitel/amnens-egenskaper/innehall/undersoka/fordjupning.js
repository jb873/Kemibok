/* 📕 FÖRDJUPNING – ur doc/leveranser/amnens-egenskaper/Kap1-D6-A-Undersoka-egenskaper-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En bra undersökning går att lita på' },
        { typ: 'text', text: 'Standardtexten visar hur en undersökning byggs upp. Här ser vi vad som gör en hypotes användbar, hur man ser till att det är rätt sak som ger resultatet, och varför man gör om mätningar. Hur man formulerar en hypotes, planerar en undersökning och drar slutsatser går du igenom mer grundligt i kapitlet Vetenskapligt arbete.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'varför en hypotes måste kunna motsägas',
          'vad *oberoende variabel* och *beroende variabel* är, och varför man ändrar en sak i taget',
          'varför man upprepar mätningar och räknar ut ett *medelvärde*'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'provbar', titel: 'En hypotes måste kunna motsägas',
      block: [
        { typ: 'rubrik', text: 'Ett resultat ska kunna visa att man hade fel' },
        { typ: 'text', text: 'En hypotes är bara användbar om det finns ett resultat som skulle visa att den är fel. ”Is smälter snabbare i saltvatten än i vanligt vatten” går att pröva. Man lägger lika stora isbitar i två glas och mäter tiden. ”Is tycker om salt” går däremot inte att pröva, eftersom inget resultat kan visa att påståendet är fel.' },
        { typ: 'text', text: 'Därför säger man att en hypotes stöds av ett resultat, inte att den bevisas. Ett nytt försök kan alltid ge ett annat resultat. Ju fler undersökningar som stöder en hypotes, desto säkrare blir den.' }
      ]
    },
    {
      id: 'variabler', titel: 'Ändra en sak i taget',
      block: [
        { typ: 'rubrik', text: 'Den oberoende och den beroende variabeln' },
        { typ: 'text', text: 'Det man själv ändrar i en undersökning kallas *oberoende variabel*. Det man mäter för att se vad som händer kallas *beroende variabel*. När pulvren testades var pulvret den oberoende variabeln och ledningsförmågan den beroende.' },
        { typ: 'rubrik', text: 'Allt annat hålls lika' },
        { typ: 'text', text: 'Allt annat ska hållas lika. Det kallas att man har kontrollerade variabler. Om man både bytte pulver och använde mer vatten i den ena bägaren skulle man inte veta vilken av ändringarna som gav resultatet. Därför ändrar man bara en sak i taget.' }
      ]
    },
    {
      id: 'upprepa', titel: 'Upprepade mätningar ger säkrare resultat',
      block: [
        { typ: 'rubrik', text: 'Medelvärdet jämnar ut slumpen' },
        { typ: 'text', text: 'En enstaka mätning kan bli fel av slumpen, till exempel om man läser av en termometer lite för tidigt. Därför gör man om mätningen flera gånger. Om man mäter smältpunkten tre gånger och får 80 °C, 82 °C och 81 °C räknar man ut medelvärdet:' },
        { typ: 'text', text: '\\[(80 + 82 + 81) / 3 = 81\\,^{\\circ}\\text{C}\\]' },
        { typ: 'text', text: 'Medelvärdet är säkrare än varje enskild mätning.' },
        { typ: 'text', text: 'Om en mätning skiljer sig mycket från de andra behöver man fundera på varför. Det kan vara en felkälla som ska tas upp i diskussionen.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att jämförelsen ska vara rättvis och att man kan upprepa mätningarna. Det stämmer. Fördjupningen visar varför: bara en sak får ändras, och flera mätningar jämnar ut slumpen.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En hypotes måste kunna motsägas av ett resultat. Därför säger man att den stöds, inte att den bevisas.',
          'Den oberoende variabeln är det man ändrar och den beroende variabeln det man mäter. Allt annat hålls lika.',
          'Upprepade mätningar och ett medelvärde ger ett säkrare resultat än en enda mätning.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
