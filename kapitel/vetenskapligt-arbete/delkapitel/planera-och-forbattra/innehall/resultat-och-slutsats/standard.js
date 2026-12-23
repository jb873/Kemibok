/* 📘 STANDARD – ur doc/leveranser/vetenskapligt-arbete/Kap0-D2-C-Fran-resultat-till-slutsats-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Mätvärdena hjälper oss att besvara frågeställningen' },
        { typ: 'text', text: 'Försöket med brustabletterna är genomfört och tiderna är antecknade. Nu gäller det att ordna mätvärdena så att de går att jämföra och att avgöra om resultatet stöder hypotesen. Till sist ska undersökningen leda fram till en slutsats som besvarar frågeställningen.' },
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
        { typ: 'rubrik', text: 'En tabell ger överblick över mätvärdena' },
        { typ: 'text', text: '*Resultatet|resultat* av en undersökning är det man såg och mätte, och när man redovisar det väntar man därför med att förklara varför det blev som det blev. I undersökningen med brustabletterna gjordes tre försök med kallt vatten och tre med varmt vatten. Om alla temperaturer och tider skrivs efter varandra i löpande text blir det svårt att få överblick.' },
        { typ: 'text', text: 'En *tabell* ordnar mätvärdena i rader och kolumner så att de blir lättare att jämföra. Den översta raden kallas *tabellhuvud* och talar om vad varje kolumn innehåller och vilken enhet som används. Så här kan resultatet av undersökningen se ut:' },
        { typ: 'tabell', rubriker: ['Vattnets temperatur (°C)', 'Försök 1 (s)', 'Försök 2 (s)', 'Försök 3 (s)', 'Medelvärde (s)'], rader: [['10', '95', '102', '98', '98'], ['50', '38', '41', '35', '38']] },
        { typ: 'rubrik', text: 'Medelvärden och diagram gör skillnader tydligare' },
        { typ: 'text', text: 'För att lättare kunna jämföra de två temperaturerna räknar man ut *medelvärdet|medelvärde* av tiderna vid varje temperatur. Man lägger ihop mätvärdena och delar summan med antalet mätningar. För det kalla vattnet blir uträkningen (95 + 102 + 98) / 3 ≈ 98 s, avrundat till hela sekunder, och på samma sätt blir medelvärdet 38 s för det varma vattnet. Ett *diagram* visar resultatet som en bild. När man jämför några få grupper passar ett *stapeldiagram* bra, och staplarnas höjd visar då hur lång tid det i genomsnitt tog för tabletterna att lösas. Diagrammets båda axlar ska ha rubriker som talar om vad de visar och vilken enhet som används.' },
        // [BILD C1: ny v2-c1, stapeldiagram med vattnets temperatur (°C) på den vågräta axeln och medeltiden (s) på den lodräta; stapeln för 10 °C når 98 s och stapeln för 50 °C når 38 s; den lodräta axeln börjar vid noll, diagram]
        { typ: 'figur', namn: 'bild', bild: 'img/v2-c1.svg', bredd: 440, hojd: 268, beskrivning: 'Stapeldiagram med vattnets temperatur på den vågräta axeln och medeltiden i sekunder på den lodräta, som börjar vid noll. Stapeln för 10 grader når 98 sekunder och stapeln för 50 grader når 38 sekunder.', bildtext: 'I ett stapeldiagram syns skillnaden direkt: det tog mindre än hälften så lång tid i det varma vattnet.' }
      ]
    },
    {
      id: 'tolkning', titel: 'Resultatet och tolkningen är olika steg',
      block: [
        { typ: 'rubrik', text: 'Resultatet beskriver vad som hände' },
        { typ: 'text', text: 'Även när resultatet står i en tabell eller ett diagram är det bra att beskriva de viktigaste mätvärdena i ord, så att det blir tydligt vilka delar som hör ihop med frågeställningen. En elev skulle kunna skriva: ”I det kalla vattnet vid 10 °C löstes brustabletten på i genomsnitt 98 sekunder. I det varma vattnet vid 50 °C löstes den på i genomsnitt 38 sekunder.” Här redovisar eleven vad mätningarna visade utan att lägga till någon förklaring.' },
        { typ: 'rubrik', text: 'Tolkningen beskriver vad resultatet betyder' },
        { typ: 'text', text: 'Vid *tolkningen|tolkning* jämför man mätvärdena och tar reda på vilka samband som finns mellan dem. I exemplet tog det mindre än hälften så lång tid för tabletten att lösas i det varma vattnet, vilket betyder att den löstes mer än dubbelt så snabbt vid 50 °C som vid 10 °C. Nu går det också att jämföra resultatet med hypotesen från text A, som var att brustabletten skulle lösas snabbare i varmt vatten. Eftersom mätningarna visar en kortare tid i det varma vattnet stöder resultatet hypotesen.' },
        // [BILD C2: ny v2-c2, två punkter under varandra: resultat – medeltiderna 98 s vid 10 °C och 38 s vid 50 °C; tolkning – tabletten löstes mer än dubbelt så snabbt i det varma vattnet, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/v2-c2.svg', bredd: 440, hojd: 104, beskrivning: 'Två punkter under varandra. Resultat: medeltiden var 98 sekunder vid 10 grader och 38 sekunder vid 50 grader. Tolkning: tabletten löstes mer än dubbelt så snabbt i det varma vattnet.', bildtext: 'Resultatet är det du mätte. Tolkningen förklarar vad resultatet betyder.' }
      ]
    },
    {
      id: 'slutsats', titel: 'Slutsatsen ska bygga på det som undersökts',
      block: [
        { typ: 'rubrik', text: 'Slutsatsen besvarar frågeställningen' },
        { typ: 'text', text: '*Slutsatsen|slutsats* är det svar på frågeställningen som man kommer fram till utifrån resultatet, och den ska ha stöd i de observationer och mätningar man har gjort. I exemplet kan slutsatsen skrivas så här: ”Brustabletten löstes snabbare i varmt vatten än i kallt vatten. Vid 50 °C tog det i genomsnitt 38 sekunder, jämfört med 98 sekunder vid 10 °C.” Genom att ta med mätvärdena visar eleven vad slutsatsen bygger på. Samtidigt gäller slutsatsen bara den sorts brustablett och de temperaturer som undersöktes, och försöket säger ingenting om andra tablettsorter, andra temperaturer eller andra vätskor.' },
        { typ: 'rubrik', text: 'Kemikunskaper hjälper oss att förklara resultatet' },
        { typ: 'text', text: 'En förklaring till resultatet är att partiklarna i varmt vatten rör sig snabbare och krockar oftare, så att fler krockar leder till en kemisk reaktion under samma tid. Det är viktigt att skilja mellan vad försöket visade och hur resultatet förklaras. I undersökningen mättes tiden det tog för tabletten att lösas, men partiklarnas rörelse undersöktes inte direkt.' },
        // [BILD C3: ny v2-c3, två punkter under varandra: försöket visade – tabletten löstes snabbare i varmt vatten; förklaringen – partiklarna rör sig snabbare och krockar oftare, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/v2-c3.svg', bredd: 440, hojd: 104, beskrivning: 'Två punkter under varandra. Försöket visade att tabletten löstes snabbare i varmt vatten. Förklaringen är att partiklarna rör sig snabbare och krockar oftare.', bildtext: 'Försöket visar vad som hände. Förklaringen med partiklarna kommer från kunskaper i kemi.' },
        { typ: 'text', text: 'Om resultatet i stället hade motsagt hypotesen hade undersökningen ändå gett kunskap. Slutsatsen hade då varit att hypotesen inte fick stöd, och det hade kunnat leda till nya undersökningar. I nästa text läser du om felkällor och hur undersökningar kan förbättras. En slutsats som bygger på mätvärdena räcker långt, men den som dessutom kan förklara resultatet med kemikunskaper visar en djupare förståelse för det som har undersökts.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Resultatet är det man har observerat och mätt under undersökningen.',
          'Tabeller, medelvärden och diagram gör det lättare att jämföra mätvärden.',
          'Tolkningen beskriver vad resultatet betyder och om det stöder eller motsäger hypotesen.',
          'Slutsatsen besvarar frågeställningen och gäller de förhållanden som undersökts.',
          'Kemikunskaper används för att förklara varför resultatet blev som det blev.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
