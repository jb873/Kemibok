/* 📗 ENKEL – ur doc/leveranser/atomen/Kap1-D2-D-Radioaktivitet-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Kol-14 förändras av sig självt' },
        { typ: 'text', text: 'Du har läst att det finns olika sorters kolatomer, till exempel kol-12 och kol-14. Kol-12 förblir alltid likadant. Kol-14 gör det inte. Förr eller senare förändras kärnan av sig själv. Det låter kanske konstigt, men det är just det som gör att forskare kan ta reda på hur gamla saker är.' },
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
        { typ: 'rubrik', text: 'Vad betyder radioaktiv?' },
        { typ: 'text', text: 'Vissa atomkärnor är instabila. Det betyder att de förr eller senare förändras av sig själva. När det händer skickar kärnan ut *strålning*. Strålningen kan vara små partiklar eller energi. En isotop som har en sådan kärna kallas *radioaktiv*. Själva förändringen kallas *radioaktivt sönderfall*.' },
        { typ: 'rubrik', text: 'Det händer inne i kärnan' },
        { typ: 'text', text: 'Vid en kemisk reaktion byter atomerna plats och sätts ihop på nya sätt, men kärnorna är desamma. Vid ett radioaktivt sönderfall är det kärnan själv som förändras. Därför spelar det ingen roll var kol-14-atomen finns. Den kan sönderfalla i luften, i en levande växt eller i en gammal planka.' },
        { typ: 'rubrik', text: 'En neutron blir en proton' },
        { typ: 'text', text: 'Titta på vad som händer i en kol-14-kärna. Från början har den 6 protoner och 8 neutroner. Vid sönderfallet förvandlas en av neutronerna till en proton. Samtidigt skickas en elektron ut från kärnan. Den elektronen är en del av strålningen.' },
        { typ: 'rubrik', text: 'Kolet blir kväve' },
        { typ: 'text', text: 'Nu har kärnan 7 protoner och 7 neutroner. Kommer du ihåg att antalet protoner bestämmer atomslaget? 7 protoner är alltid kväve. Kol-14 har alltså blivit kväve-14. Masstalet är fortfarande 14, eftersom 7 + 7 = 14.' },
        // [BILD D1: kol-14 blir kväve-14, numrerade steg]
        { typ: 'figur', namn: 'bild', bild: 'img/m2-d1.svg', bredd: 440, hojd: 182, beskrivning: 'Tre steg. 1: en kol-14-kärna med 6 protoner och 8 neutroner, en neutron markerad. 2: den markerade neutronen blir en proton och en elektron lämnar kärnan. 3: en kväve-14-kärna med 7 protoner och 7 neutroner.', bildtext: 'Följ den gula partikeln. Den börjar som en neutron och blir en proton. Då har kärnan 7 protoner, och kolet har blivit kväve.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: vid ett radioaktivt sönderfall kan ett atomslag bli ett annat.' }
      ]
    },
    {
      id: 'halveringstid', titel: 'Halveringstiden visar hur snabbt en isotop sönderfaller',
      block: [
        { typ: 'rubrik', text: 'Ingen vet när en viss kärna sönderfaller' },
        { typ: 'text', text: 'Det går inte att säga när en bestämd kol-14-kärna kommer att sönderfalla. Det kan hända i morgon eller om tiotusen år. Men om man har väldigt många kärnor går det att säga hur många som är kvar efter en viss tid. Den tid det tar innan hälften av kärnorna har sönderfallit kallas *halveringstid*.' },
        { typ: 'rubrik', text: 'Hälften, och hälften igen' },
        { typ: 'text', text: 'För kol-14 är halveringstiden ungefär 5 700 år. Tänk dig att du har 1 000 kol-14-atomer. Efter 5 700 år finns ungefär 500 kvar. Hälften har blivit kväve. Efter ytterligare 5 700 år, alltså efter 11 400 år, har hälften av de 500 sönderfallit. Då finns ungefär 250 kvar. Efter 17 100 år finns ungefär 125 kvar.' },
        // [BILD D2: halveringstiden för kol-14, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m2-d2.svg', bredd: 440, hojd: 222, beskrivning: 'Stapeldiagram över kol-14-atomer kvar. Vid 0 år 1 000, vid 5 700 år 500, vid 11 400 år 250 och vid 17 100 år 125.', bildtext: 'Varje stapel är hälften så hög som den förra. Det tar 5 700 år mellan varje stapel.' },
        { typ: 'rubrik', text: 'Det tar aldrig slut på en bestämd dag' },
        { typ: 'text', text: 'Varje halveringstid tar bort hälften av det som är kvar, inte hälften av det man började med. Därför finns det inte en dag då allt plötsligt är borta. Olika radioaktiva isotoper har väldigt olika halveringstider. Några sönderfaller på en bråkdel av en sekund, och andra tar miljarder år.' }
      ]
    },
    {
      id: 'stralning', titel: 'Strålning kan vara farlig men också användbar',
      block: [
        { typ: 'rubrik', text: 'Strålning kan skada kroppen' },
        { typ: 'text', text: 'Strålningen från radioaktiva ämnen kan skada cellerna i kroppen. Den kan också skada cellernas *arvsmassa*, alltså den information som cellerna behöver för att fungera. Om man får mycket strålning kan man bli sjuk, och risken för cancer ökar.' },
        { typ: 'rubrik', text: 'Så skyddar man sig' },
        { typ: 'text', text: 'Den som arbetar med strålning kan skydda sig på tre sätt. Man håller sig på avstånd, man har något skyddande mellan sig och strålningen, och man är nära strålningen så kort tid som möjligt. Vi får alla i oss lite naturlig strålning hela tiden. Det lilla kol-14 som finns i din kropp är inte farligt.' },
        { typ: 'rubrik', text: 'Allt levande innehåller lite kol-14' },
        { typ: 'text', text: 'Växter tar upp koldioxid ur luften, och en liten del av kolet i koldioxiden är kol-14. Djur och människor får i sig kolet när de äter. Så länge något lever får det hela tiden nytt kol. Därför har allt som lever ungefär samma andel kol-14 som luften.' },
        { typ: 'rubrik', text: 'När något dör börjar klockan gå' },
        { typ: 'text', text: 'När en växt eller ett djur dör tar den inte upp något nytt kol. Kol-14 fortsätter att sönderfalla, men inget nytt kommer till. Efter 5 700 år finns hälften kvar. Efter 11 400 år finns en fjärdedel kvar. Forskarna mäter hur mycket kol-14 som finns kvar och räknar ut hur länge sedan det dog. Det kallas *kol-14-metoden*.' },
        // [BILD D3: kol-14-metoden, numrerade steg]
        { typ: 'figur', namn: 'bild', bild: 'img/m2-d3.svg', bredd: 440, hojd: 212, beskrivning: 'Fyra steg. 1: ett levande träd tar upp koldioxid, andelen kol-14 är full. 2: trädet har dött och blivit en planka, andelen är fortfarande full. 3: efter 5 700 år är andelen halv. 4: efter 11 400 år är andelen en fjärdedel.', bildtext: 'När trädet dör börjar klockan gå. Ju mindre kol-14 som är kvar, desto längre sedan dog det.' },
        { typ: 'rubrik', text: 'Metoden fungerar bara på sådant som har levt' },
        { typ: 'text', text: 'Kol-14-metoden fungerar på saker som har levt, till exempel trä, ben och tyg av lin eller bomull. Den räcker ungefär 50 000 år bakåt. Efter så lång tid finns det för lite kol-14 kvar att mäta. Radioaktiva isotoper används också i sjukvården, till exempel för att behandla cancer.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En radioaktiv isotop har en kärna som förr eller senare sönderfaller och skickar ut strålning.',
          'När kol-14 sönderfaller blir en neutron en proton. Kärnan får 7 protoner och blir kväve-14.',
          'Halveringstiden är tiden tills hälften av kärnorna har sönderfallit. För kol-14 är den ungefär 5 700 år.',
          'Strålning kan skada kroppen. Skydda dig med avstånd, något skyddande emellan och kort tid.',
          'Kol-14-metoden mäter hur mycket kol-14 som är kvar i något som har levt, och visar hur länge sedan det dog.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
