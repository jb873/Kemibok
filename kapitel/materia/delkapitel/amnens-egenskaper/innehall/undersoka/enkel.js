/* 📗 ENKEL – ur doc/leveranser/amnens-egenskaper/Kap1-D6-A-Undersoka-egenskaper-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Två vita pulver kan skiljas åt' },
        { typ: 'text', text: 'Tänk dig två burkar med vitt pulver. I den ena finns salt och i den andra socker. De ser likadana ut. Smaka får du inte göra i en laborationssal. För att ta reda på vilket som är vilket gör du i stället en undersökning. Mer om hypoteser, planering och slutsatser finns i kapitlet Vetenskapligt arbete.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad ett *naturvetenskapligt arbetssätt* är, och vad en *frågeställning* och en *hypotes* är',
          'hur man planerar en undersökning steg för steg, och vad det betyder att *analysera* ett ämne',
          'hur en *labbrapport* är uppbyggd'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'fraga', titel: 'En undersökning börjar med en fråga och en hypotes',
      block: [
        { typ: 'rubrik', text: 'Pröva i stället för att gissa' },
        { typ: 'text', text: 'Ett *naturvetenskapligt arbetssätt* betyder att du tar reda på saker genom att pröva dem. Du gissar inte. Du bygger ditt svar på det du ser och mäter.' },
        { typ: 'rubrik', text: 'Frågan' },
        { typ: 'text', text: 'En undersökning börjar med en *frågeställning*. Det är en fråga som du kan få svar på genom en undersökning.' },
        { typ: 'text', text: 'Burkarna är märkta A och B. Den ena innehåller koksalt och den andra socker. Frågeställningen blir: ”Vilket av pulvren är koksalt?”' },
        { typ: 'rubrik', text: 'Ditt svar innan du börjar' },
        { typ: 'text', text: 'En *hypotes* är det svar du tror på innan du gör undersökningen. Du ska förklara varför du tror så. Det gör du med det du redan kan.' },
        { typ: 'text', text: 'Du vet att en saltlösning leder ström, eftersom den har joner som kan röra sig. En sockerlösning har inga sådana joner. Därför kan hypotesen bli:' },
        { typ: 'text', text: '”Jag tror att det pulver vars lösning leder ström är koksalt, eftersom koksalt består av joner som kan röra sig när saltet är löst i vatten.”' },
        { typ: 'text', text: 'En hypotes måste gå att pröva. Efter undersökningen vet du om resultatet stöder hypotesen eller motsäger den. Båda svaren lär dig något.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: först en fråga, sedan en hypotes, och sedan en undersökning som prövar hypotesen.' }
      ]
    },
    {
      id: 'planering', titel: 'En planering beskriver undersökningen steg för steg',
      block: [
        { typ: 'rubrik', text: 'Planera innan du börjar' },
        { typ: 'text', text: 'Innan du börjar skriver du en planering. Där står vilket *material* du behöver, till exempel bägare, en våg och något som kan mäta om en lösning leder ström.' },
        { typ: 'text', text: 'Där står också hur du ska *genomföra|genomförande* undersökningen. Du skriver så noga att någon annan kan göra precis likadant.' },
        { typ: 'rubrik', text: 'Så går undersökningen till' },
        { typ: 'numrerad', punkter: [
          'Lös lika mycket av pulver A och pulver B i lika mycket destillerat vatten.',
          'Testa om lösningarna leder ström.',
          'Värm lite av varje pulver försiktigt, ett i taget.',
          'Titta på vad som händer. Socker smälter och blir brunt. Salt förändras inte.'
        ] },
        // [BILD A1: undersökningen av de två vita pulvren, förlopp: 1. lika mycket pulver A och B löses i lika mycket destillerat vatten, 2. lösningarna testas med en krets med lampa, lösning A får lampan att lysa och lösning B inte, 3. lite av varje pulver värms försiktigt, pulver A förblir vitt och pulver B smälter och blir brunt]
        { typ: 'figur', namn: 'bild', bild: 'img/m6-a1.svg', bredd: 440, hojd: 248, beskrivning: 'Tre steg: två pulver löses i lika mycket vatten, lösning A får en lampa att lysa men inte lösning B, och när pulvren värms förblir A vitt medan B smälter och blir brunt.', bildtext: 'Följ siffrorna. Två test avslöjar vilket pulver som är salt.' },
        { typ: 'rubrik', text: 'Rättvist test' },
        { typ: 'text', text: 'Testet ska vara rättvist. Därför ska allt vara lika, utom pulvret. Samma mängd pulver, samma mängd vatten och lika lång uppvärmning.' },
        { typ: 'rubrik', text: 'Säkerhet' },
        { typ: 'text', text: 'I planeringen tänker du också på säkerheten. Du har skyddsglasögon. Du läser varningstexterna på förpackningarna. Och du smakar aldrig på något i laborationssalen.' },
        { typ: 'rubrik', text: 'Varje ämne har sina egenskaper' },
        { typ: 'text', text: 'Varje ämne har sina egna egenskaper. Det kan vara färg, lukt, smältpunkt, kokpunkt, densitet, om det leder ström och hur det reagerar med andra ämnen. När du undersöker egenskaperna för att ta reda på vilket ämne det är, så *analyserar|analysera* du ämnet. Ju fler egenskaper du undersöker, desto säkrare blir svaret. Om egenskaperna läser du mer i de andra texterna.' }
      ]
    },
    {
      id: 'labbrapport', titel: 'Labbrapporten visar vad undersökningen kom fram till',
      block: [
        { typ: 'rubrik', text: 'Rapportens delar' },
        { typ: 'text', text: 'När du är klar skriver du en *labbrapport*. Den har de här delarna, i den här ordningen:' },
        { typ: 'numrerad', punkter: [
          'Frågeställning: frågan du vill ha svar på.',
          'Hypotes: vad du tror och varför.',
          'Material: vad du använde.',
          'Genomförande: hur du gjorde, steg för steg.',
          '*Resultat*: bara det du såg och mätte, gärna i en tabell.',
          '*Tolkning*: vad resultatet betyder.',
          '*Diskussion*: om hypotesen stämde, vad som kan ha gått fel och hur du kan göra bättre.'
        ] },
        // [BILD A2: labbrapportens delar i ordning, struktur: frågeställning, hypotes, material, genomförande, resultat, tolkning, diskussion, som punkter under varandra med en kort rad om vad varje del innehåller]
        { typ: 'figur', namn: 'bild', bild: 'img/m6-a2.svg', bredd: 440, hojd: 198, beskrivning: 'Labbrapportens sju delar i ordning: frågeställning, hypotes, material, genomförande, resultat, tolkning och diskussion, med en kort förklaring till varje del.', bildtext: 'Sju delar, i den här ordningen.' },
        { typ: 'rubrik', text: 'Resultat och tolkning i exemplet' },
        { typ: 'text', text: 'Resultatet: lösning A ledde ström, men inte lösning B. Pulver A var vitt efter uppvärmningen. Pulver B smälte och blev brunt.' },
        { typ: 'text', text: 'Tolkningen: pulver A är koksalt och pulver B är socker. Hypotesen stöds.' },
        { typ: 'rubrik', text: 'Felkällor' },
        { typ: 'text', text: 'En *felkälla* är något som kan ha gjort resultatet osäkert. En bägare kanske var smutsig och hade lite salt i sig. Mängderna kanske inte var lika. I diskussionen skriver du sådant, och hur du kan göra bättre nästa gång. Du kan till exempel diska bägarna noga, väga pulvret noggrannare och göra om testet.' },
        { typ: 'text', text: 'Kemister i laboratorier arbetar på samma sätt när de undersöker dricksvatten, mat och mediciner.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'I ett naturvetenskapligt arbetssätt prövar du dina idéer i en undersökning.',
          'Först en frågeställning, sedan en hypotes som du motiverar.',
          'I planeringen står material, genomförande och säkerhet. Testet ska vara rättvist.',
          'Att analysera ett ämne är att undersöka dess egenskaper för att se vilket ämne det är.',
          'Labbrapporten har sju delar: frågeställning, hypotes, material, genomförande, resultat, tolkning och diskussion.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
