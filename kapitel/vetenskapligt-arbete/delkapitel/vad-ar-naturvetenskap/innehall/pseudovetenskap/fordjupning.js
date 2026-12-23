/* 📕 FÖRDJUPNING – ur doc/leveranser/vetenskapligt-arbete/Kap0-D1-B-Naturvetenskap-och-pseudovetenskap-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Slumpen kan lura den som inte räknar' },
        { typ: 'text', text: 'Standardtexten säger att resultatet ska jämföras med vad slumpen kan ge. Här räknar vi på det, och ser varför ett enda lyckat försök inte räcker. Vi ser också varför läkemedel prövas så att varken patienterna eller läkarna vet vem som får vad.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur många rätt man kan få av ren slump',
          'varför ett försök måste upprepas många gånger',
          'vad *placeboeffekt* och *dubbelblindtest* är'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'slumpen', titel: 'Slumpen kan ge många rätt',
      block: [
        { typ: 'rubrik', text: 'Ett räkneexempel' },
        { typ: 'text', text: 'Anta att tio rör ligger nedgrävda och att fem av dem har vatten. För varje rör säger personen om det har vatten eller inte. Den som bara gissar får i genomsnitt fem rätt, eftersom varje gissning har lika stor chans att bli rätt som fel. Men gissningar varierar. Att få sju eller fler rätt i en enda omgång händer ungefär var sjätte gång av ren slump. En person som får sju rätt en gång har alltså inte visat att slagrutan fungerar.' },
        // [BILD B4: ny v1-b4, hur ofta ren gissning ger 0–10 rätt av 10 när hälften av rören har vatten, stapeldiagram med flest staplar kring 5]
        { typ: 'figur', namn: 'bild', bild: 'img/v1-b4.svg', bredd: 440, hojd: 272, beskrivning: 'Stapeldiagram över hur ofta ren gissning ger 0 till 10 rätt av 10. Flest gånger blir det 5 rätt, ungefär 25 procent. Staplarna för 7, 8, 9 och 10 rätt är markerade och blir tillsammans 17 procent.', bildtext: 'Ren gissning ger oftast omkring 5 rätt. Sju eller fler rätt händer ungefär var sjätte gång.' },
        { typ: 'rubrik', text: 'Många försök gör slumpen mindre' },
        { typ: 'text', text: 'Om samma person gör försöket tjugo gånger, jämnar slumpen ut sig. Den som bara gissar hamnar då nära fem rätt i genomsnitt. Om en metod verkligen fungerade skulle medelvärdet ligga tydligt högre, gång efter gång. Därför bestämmer forskare i förväg hur många försök som ska göras och vilket resultat som skulle räknas som bättre än slumpen. Det hindrar att man i efterhand väljer ut de omgångar som gick bra.' }
      ]
    },
    {
      id: 'placebo', titel: 'Förväntningar kan påverka resultatet',
      block: [
        { typ: 'rubrik', text: 'Placeboeffekten' },
        { typ: 'text', text: 'När människor tror att de får en behandling kan de må bättre, även om behandlingen inte innehåller något verksamt ämne. Det kallas *placeboeffekt*. Därför räcker det inte att människor säger att de mår bättre av ett nytt läkemedel. Man måste jämföra med en grupp som får en likadan tablett utan verksamt ämne.' },
        { typ: 'rubrik', text: 'Dubbelblinda försök' },
        { typ: 'text', text: 'I ett *dubbelblindtest* vet varken deltagarna eller de som delar ut och bedömer behandlingen vem som får det riktiga läkemedlet. Det står bara i en kod som öppnas när försöket är slut. Då kan varken patienternas förväntningar eller läkarnas omedvetna signaler påverka resultatet. Nya läkemedel prövas på det sättet innan de får säljas. Slagrutetestet där inte heller försöksledaren vet var vattnet finns bygger på samma tanke.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att ett rättvist försök jämför resultatet med slumpen och görs blint. Det stämmer. Fördjupningen visar varför det behövs många försök, och att förväntningar kan påverka både den som testas och den som leder testet.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Med tio rör där hälften har vatten ger gissning i genomsnitt fem rätt, och sju eller fler rätt händer ungefär var sjätte gång av ren slump.',
          'Därför måste ett försök upprepas många gånger, och det ska bestämmas i förväg vad som räknas som bättre än slumpen.',
          'Placeboeffekten gör att människor kan må bättre av en behandling utan verksamt ämne. I ett dubbelblindtest vet varken deltagarna eller försöksledarna vem som får vad.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
