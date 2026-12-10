/* 📘 STANDARD – ur doc/leveranser/atomen/Kap1-D2-D-Radioaktivitet-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Kol-14 förändras av sig självt' },
        { typ: 'text', text: 'Kärnorna i kol-12 är stabila, medan kärnorna i kol-14 kan förändras av sig själva. Den skillnaden gör att forskare kan använda kol-14 för att ta reda på hur gammalt ett stycke trä eller ett ben är.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad det betyder att en isotop är *radioaktiv*',
          'vad som händer när kol-14 sönderfaller',
          'vad *halveringstid* är',
          'varför strålning kan vara farlig',
          'hur *kol-14-metoden* fungerar'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'sonderfall', titel: 'En instabil kärna sönderfaller och sänder ut strålning',
      block: [
        { typ: 'rubrik', text: 'Radioaktiva isotoper har instabila kärnor' },
        { typ: 'text', text: 'En instabil atomkärna förändras förr eller senare av sig själv. När det händer sänder kärnan ut *strålning* i form av partiklar eller energi, eller båda delarna. Isotoper med sådana kärnor kallas *radioaktiva|radioaktiv*. Själva förändringen i kärnan kallas *radioaktivt sönderfall*.' },
        { typ: 'text', text: 'Vid en kemisk reaktion förändras hur atomer sitter ihop. Vid ett radioaktivt sönderfall sker förändringen inne i atomkärnan. Kärnan i en kol-14-atom kan därför sönderfalla oavsett om atomen finns i koldioxid i luften eller i träet i en gammal planka.' },
        { typ: 'rubrik', text: 'Kol-14 blir kväve-14' },
        { typ: 'text', text: 'En kol-14-kärna har 6 protoner och 8 neutroner. När kärnan sönderfaller omvandlas en av neutronerna till en proton. Samtidigt bildas en elektron som skickas ut från kärnan. Den utsända elektronen är en del av strålningen.' },
        { typ: 'text', text: 'Efter sönderfallet har kärnan 7 protoner och 7 neutroner. Antalet protoner bestämmer atomslaget, och en kärna med 7 protoner tillhör atomslaget kväve. Kol-14 har alltså blivit kväve-14. Masstalet är fortfarande 14, eftersom det sammanlagda antalet protoner och neutroner är detsamma. Vid ett radioaktivt sönderfall kan alltså ett atomslag övergå i ett annat.' },
        // [BILD D1: kol-14 blir kväve-14, numrerade steg]
        { typ: 'figur', namn: 'bild', bild: 'img/m2-d1.svg', bredd: 440, hojd: 182, beskrivning: 'Tre steg. 1: en kol-14-kärna med 6 protoner och 8 neutroner, en neutron markerad. 2: den markerade neutronen blir en proton och en elektron lämnar kärnan. 3: en kväve-14-kärna med 7 protoner och 7 neutroner.', bildtext: 'En neutron i kol-14:s kärna blir en proton, och en elektron skickas ut. Med 7 protoner är kärnan kväve. Masstalet är fortfarande 14.' }
      ]
    },
    {
      id: 'halveringstid', titel: 'Halveringstiden visar hur snabbt en isotop sönderfaller',
      block: [
        { typ: 'rubrik', text: 'Ingen kan säga när en viss kärna sönderfaller' },
        { typ: 'text', text: 'Det går inte att förutsäga när en enskild kol-14-kärna kommer att sönderfalla. I en stor mängd kärnor går det däremot att förutsäga hur stor andel som finns kvar efter en viss tid. Den tid det tar för ungefär hälften av kärnorna i en stor mängd att sönderfalla kallas *halveringstid*.' },
        { typ: 'rubrik', text: 'Kol-14 har en halveringstid på ungefär 5 700 år' },
        { typ: 'text', text: 'Tänk dig att vi från början har 1 000 kol-14-atomer. Efter 5 700 år finns ungefär 500 kvar. Efter ytterligare 5 700 år har ungefär hälften av de 500 återstående kärnorna sönderfallit. Det betyder att ungefär 250 kol-14-atomer finns kvar efter 11 400 år. Efter 17 100 år finns ungefär 125 kvar.' },
        // [BILD D2: halveringstiden för kol-14, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m2-d2.svg', bredd: 440, hojd: 222, beskrivning: 'Stapeldiagram över kol-14-atomer kvar. Vid 0 år 1 000, vid 5 700 år 500, vid 11 400 år 250 och vid 17 100 år 125.', bildtext: 'Under varje halveringstid sönderfaller hälften av de kol-14-kärnor som finns kvar. Mängden halveras, och halveras igen.' },
        { typ: 'text', text: 'Varje halveringstid halverar alltså mängden som finns kvar vid början av den perioden. Halveringstiden anger ingen bestämd dag då mängden blir exakt noll. Den sista kärnan kan sönderfalla vid olika tidpunkter i olika prov. Olika radioaktiva isotoper har mycket olika halveringstider, från bråkdelar av en sekund till miljarder år.' }
      ]
    },
    {
      id: 'stralning', titel: 'Strålning kan vara farlig men också användbar',
      block: [
        { typ: 'rubrik', text: 'Strålningen kan skada levande celler' },
        { typ: 'text', text: 'Strålning från radioaktiva ämnen kan skada levande celler och deras *arvsmassa*, som innehåller den information cellerna behöver för att fungera. Stora doser kan ge strålskador och öka risken för cancer.' },
        { typ: 'text', text: 'Vid arbete med strålkällor kan man minska den dos man får genom att hålla avstånd, använda skyddande material mellan sig och källan och begränsa tiden nära källan. Vi utsätts hela tiden för lite naturlig strålning. De små mängder kol-14 som finns naturligt i kroppen ger en mycket liten stråldos och är inte farliga.' },
        { typ: 'rubrik', text: 'Kol-14 avslöjar hur gamla saker är' },
        { typ: 'text', text: 'Levande växter tar upp koldioxid ur luften. En liten del av kolet i koldioxiden är kol-14. Djur och människor får i sig kol genom maten. Så länge en organism lever förnyas en del av kolet i den. Hos växter och djur som får sitt kol från landmiljön ligger andelen kol-14 därför nära den i luftens koldioxid.' },
        { typ: 'text', text: 'När organismen dör upphör upptaget av nytt kol. Kol-14 fortsätter att sönderfalla, och andelen kol-14 i materialet halveras ungefär vart 5 700:e år. Genom att mäta hur mycket kol-14 som finns kvar i förhållande till det stabila kolet kan forskare uppskatta hur lång tid som har gått sedan organismen dog.' },
        // [BILD D3: kol-14-metoden, numrerade steg]
        { typ: 'figur', namn: 'bild', bild: 'img/m2-d3.svg', bredd: 440, hojd: 212, beskrivning: 'Fyra steg. 1: ett levande träd tar upp koldioxid, andelen kol-14 är full. 2: trädet har dött och blivit en planka, andelen är fortfarande full. 3: efter 5 700 år är andelen halv. 4: efter 11 400 år är andelen en fjärdedel.', bildtext: 'Så länge trädet lever har det samma andel kol-14 som luften. När det dör tar det inte upp nytt kol, och andelen halveras var 5 700:e år.' },
        { typ: 'text', text: 'Detta kallas *kol-14-metoden*. Den kan användas på material från något som har levt, till exempel trä, ben och tyg av lin eller bomull. Metoden räcker ungefär 50 000 år bakåt. Efter så lång tid finns mycket lite kol-14 kvar att mäta. Radioaktiva isotoper används också inom sjukvården, till exempel för att behandla cancer.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En radioaktiv isotop har en instabil kärna som förr eller senare sönderfaller och sänder ut strålning.',
          'När kol-14 sönderfaller blir en neutron en proton och en elektron skickas ut. Kärnan får 7 protoner och blir kväve-14.',
          'Halveringstiden är den tid det tar för hälften av kärnorna att sönderfalla. För kol-14 är den ungefär 5 700 år: 1 000 blir 500, sedan 250, sedan 125.',
          'Strålning kan skada cellerna och deras arvsmassa. Man skyddar sig med avstånd, skyddande material och kort tid.',
          'Kol-14-metoden mäter hur mycket kol-14 som finns kvar i något som har levt. Den räcker ungefär 50 000 år bakåt.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
