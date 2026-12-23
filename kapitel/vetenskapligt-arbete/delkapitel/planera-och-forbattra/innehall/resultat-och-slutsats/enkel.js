/* 📗 ENKEL – ur doc/leveranser/vetenskapligt-arbete/Kap0-D2-C-Fran-resultat-till-slutsats-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Mätvärdena hjälper oss att besvara frågeställningen' },
        { typ: 'text', text: 'Nu är försöket klart, och du har skrivit upp sex tider. Men en hög med siffror säger inte så mycket. Först måste du ordna dem. Sedan kan du se vad de betyder och svara på frågan.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur man redovisar resultat i tabeller och diagram',
          'hur medelvärden används för att jämföra resultat',
          'skillnaden mellan resultat, tolkning och slutsats',
          'hur man använder kemikunskaper för att förklara ett resultat'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'resultat', titel: 'Resultatet redovisas så att det går att jämföra',
      block: [
        { typ: 'rubrik', text: 'Sätt siffrorna i en tabell' },
        { typ: 'text', text: '*Resultatet|resultat* är det du såg och mätte. Inget mer. Skriv in mätvärdena i en *tabell*. Den översta raden heter *tabellhuvud*. Där står vad som finns i varje kolumn och vilken enhet det är, till exempel sekunder (s).' },
        { typ: 'tabell', rubriker: ['Vattnets temperatur (°C)', 'Försök 1 (s)', 'Försök 2 (s)', 'Försök 3 (s)', 'Medelvärde (s)'], rader: [['10', '95', '102', '98', '98'], ['50', '38', '41', '35', '38']] },
        { typ: 'rubrik', text: 'Räkna medelvärdet och rita ett diagram' },
        { typ: 'text', text: '*Medelvärdet|medelvärde* räknar du ut så här:' },
        { typ: 'numrerad', punkter: [
          'Lägg ihop tiderna: 95 + 102 + 98 = 295.',
          'Dela med antalet försök: 295 / 3 ≈ 98.'
        ] },
        { typ: 'text', text: 'Medelvärdet för kallt vatten blir 98 s och för varmt vatten 38 s. Sedan kan du rita ett *stapeldiagram*. En stapel för kallt vatten och en för varmt. Skriv vad axlarna visar och vilken enhet det är.' },
        // [BILD C1: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/v2-c1.svg', bredd: 440, hojd: 268, beskrivning: 'Stapeldiagram med vattnets temperatur på den vågräta axeln och medeltiden i sekunder på den lodräta, som börjar vid noll. Stapeln för 10 grader når 98 sekunder och stapeln för 50 grader når 38 sekunder.', bildtext: 'Stapeln för varmt vatten är mycket lägre. Det gick fortare i varmt vatten.' }
      ]
    },
    {
      id: 'tolkning', titel: 'Resultatet och tolkningen är olika steg',
      block: [
        { typ: 'rubrik', text: 'Först: vad hände' },
        { typ: 'text', text: 'Skriv med ord vad du mätte: ”I kallt vatten tog det i genomsnitt 98 sekunder. I varmt vatten tog det i genomsnitt 38 sekunder.” Här förklarar du ingenting. Du berättar bara vad du mätte.' },
        { typ: 'rubrik', text: 'Sedan: vad betyder det' },
        { typ: 'text', text: '*Tolkningen|tolkning* är vad resultatet betyder. 38 sekunder är mindre än hälften av 98 sekunder. Tabletten löstes alltså mer än dubbelt så snabbt i varmt vatten. Din hypotes var att det skulle gå snabbare i varmt vatten. Resultatet stöder hypotesen.' },
        // [BILD C2: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/v2-c2.svg', bredd: 440, hojd: 104, beskrivning: 'Två punkter under varandra. Resultat: medeltiden var 98 sekunder vid 10 grader och 38 sekunder vid 50 grader. Tolkning: tabletten löstes mer än dubbelt så snabbt i det varma vattnet.', bildtext: 'Resultatet är det du mätte. Tolkningen säger vad det betyder.' }
      ]
    },
    {
      id: 'slutsats', titel: 'Slutsatsen ska bygga på det som undersökts',
      block: [
        { typ: 'rubrik', text: 'Slutsatsen svarar på frågan' },
        { typ: 'text', text: '*Slutsatsen|slutsats* är svaret på din frågeställning: ”Brustabletten löstes snabbare i varmt vatten än i kallt vatten.” Skriv gärna med siffrorna, så syns det vad svaret bygger på. Slutsatsen gäller bara det du testade. Du vet ingenting om andra tabletter eller andra temperaturer.' },
        { typ: 'rubrik', text: 'Förklaringen kommer från kemin' },
        { typ: 'text', text: 'Kemin förklarar varför det gick snabbare: partiklarna i varmt vatten rör sig snabbare och krockar oftare. Men det har du inte mätt. Du mätte bara tid. Håll isär det du mätte och hur du förklarar det.' },
        // [BILD C3: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/v2-c3.svg', bredd: 440, hojd: 104, beskrivning: 'Två punkter under varandra. Försöket visade att tabletten löstes snabbare i varmt vatten. Förklaringen är att partiklarna rör sig snabbare och krockar oftare.', bildtext: 'Försöket visar vad som hände. Förklaringen säger varför.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: först skriver du vad du mätte, sedan vad det betyder, och sist förklarar du med kemi.' },
        { typ: 'text', text: 'Om resultatet hade varit tvärtom hade försöket inte misslyckats. Då hade hypotesen inte fått stöd, och du hade lärt dig något nytt. I nästa text läser du om felkällor.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Resultatet är det du såg och mätte.',
          'En tabell, ett medelvärde och ett diagram gör det lätt att jämföra.',
          'Tolkningen säger vad resultatet betyder.',
          'Slutsatsen svarar på frågan och gäller bara det du testade.',
          'Kemin förklarar varför det blev så.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
