/* 📕 FÖRDJUPNING – ur doc/leveranser/vetenskapligt-arbete/Kap0-D2-C-Fran-resultat-till-slutsats-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Mätvärdena säger mer än medelvärdet' },
        { typ: 'text', text: 'Standardtexten jämför två medelvärden. Men tre mätvärden ligger sällan precis lika, och ibland sticker ett värde ut. Här ser vi vad spridningen säger och hur ett samband över många temperaturer redovisas.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad *spridning* är och vad den säger om ett resultat',
          'hur man hanterar ett *avvikande mätvärde*',
          'när ett *linjediagram* passar bättre än ett stapeldiagram'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'spridning', titel: 'Spridningen visar hur säkert resultatet är',
      block: [
        { typ: 'rubrik', text: 'Mätvärdena ligger inte precis lika' },
        { typ: 'text', text: 'I kallt vatten blev tiderna 95, 102 och 98 sekunder. Skillnaden mellan det största och det minsta värdet är 7 sekunder, och det kallas *spridning*. I varmt vatten är spridningen 6 sekunder. Eftersom spridningen är liten jämfört med skillnaden mellan 98 och 38 sekunder, går det att lita på att skillnaden beror på temperaturen och inte på slumpen. Om spridningen i stället hade varit nästan lika stor som skillnaden mellan grupperna, hade resultatet inte sagt så mycket.' },
        { typ: 'rubrik', text: 'Ett värde som sticker ut tas inte bort utan skäl' },
        { typ: 'text', text: 'Anta att tiderna i kallt vatten i stället hade blivit 95, 64 och 98 sekunder. Värdet 64 sekunder är ett *avvikande mätvärde*. Det är frestande att bara stryka det, men det får man inte göra utan att veta orsaken, till exempel att någon rörde om eller att tabletten var trasig. Det man gör är att anteckna vad som hände och göra om försöket. Ett avvikande värde som strukits utan skäl gör resultatet mindre pålitligt, eftersom man då väljer de värden som passar.' }
      ]
    },
    {
      id: 'linjediagram', titel: 'Ett linjediagram visar ett samband',
      block: [
        { typ: 'rubrik', text: 'Många temperaturer i samma diagram' },
        { typ: 'text', text: 'I Fördjupningen till text A beskrevs en hypotes om ett samband: ju varmare vattnet är, desto kortare tid. För att pröva den kan man mäta vid 10, 20, 30, 40 och 50 °C. Ett resultat kan då bli 98, 72, 55, 45 och 38 sekunder. När den oberoende variabeln är en mätbar storhet med många värden, som temperatur, passar ett linjediagram bättre än ett stapeldiagram, eftersom linjen visar hur tiden ändras mellan mätpunkterna.' },
        // [BILD C4: ny v2-c4, linjediagram med vattnets temperatur (°C) på den vågräta axeln och medeltiden (s) på den lodräta; fem punkter (10, 98), (20, 72), (30, 55), (40, 45), (50, 38) förbundna med en linje som sjunker allt långsammare, diagram]
        { typ: 'figur', namn: 'bild', bild: 'img/v2-c4.svg', bredd: 440, hojd: 268, beskrivning: 'Linjediagram med vattnets temperatur på den vågräta axeln och medeltiden i sekunder på den lodräta, som börjar vid noll. Fem punkter: 98 sekunder vid 10 grader, 72 vid 20, 55 vid 30, 45 vid 40 och 38 vid 50. Linjen sjunker allt långsammare.', bildtext: 'Linjen visar sambandet: ju varmare vatten, desto kortare tid, men skillnaden blir allt mindre.' },
        { typ: 'rubrik', text: 'Diagrammet visar mer än två staplar' },
        { typ: 'text', text: 'Linjediagrammet visar att tiden blir kortare för varje temperatur, men att den minskar allt långsammare. Från 10 till 20 °C kortas tiden med 26 sekunder, från 40 till 50 °C bara med 7 sekunder. Det går inte att se med bara två mätpunkter.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att medelvärden och ett stapeldiagram gör det lätt att jämföra två grupper. Det stämmer. Fördjupningen visar att spridningen säger hur säkert resultatet är, och att ett linjediagram visar mer när man mäter vid många temperaturer.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Spridningen är skillnaden mellan det största och det minsta mätvärdet, och en liten spridning gör resultatet säkrare.',
          'Ett avvikande mätvärde stryks inte utan skäl. Man antecknar och gör om försöket.',
          'Ett linjediagram passar när den oberoende variabeln har många mätbara värden, som temperatur.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
