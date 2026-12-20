/* 📕 FÖRDJUPNING – ur doc/leveranser/fossila-branslen/Kap2-D3-D-Forbranningen-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Siffrorna, tröskeln och bindningen' },
        { typ: 'text', text: 'Standardtexten säger att koldioxiden har större massa än bränslet, att förbränning frigör energi och att kolmonoxid binder hårdare än syre. Här räknar vi ut massan, ser varför en reaktion som frigör energi ändå inte startar av sig själv och vad som händer när kolmonoxiden binder i blodet.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur man räknar ut massan av koldioxiden från ett kilo bensin',
          'vad *aktiveringsenergi* är, och hur en katalysator sänker den',
          'varför kolmonoxid är farlig redan i låg halt'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'massan', titel: 'Massan går att räkna ut',
      block: [
        { typ: 'rubrik', text: 'Oktan får stå för bensinen' },
        { typ: 'text', text: 'Bensin är en blandning, men oktan, \\(\\ce{C8H18}\\)⁠, kan få stå för den. Den balanserade formeln för fullständig förbränning är:' },
        { typ: 'text', text: '\\[\\ce{2 C8H18 + 25 O2 -> 16 CO2 + 18 H2O}\\]' },
        { typ: 'rubrik', text: 'Massorna före och efter' },
        { typ: 'text', text: 'Med formelmassorna oktan 114 u, syrgas 32 u, koldioxid 44 u och vatten 18 u blir massorna:' },
        { typ: 'text', text: '\\[2 \\cdot 114\\,\\text{u} + 25 \\cdot 32\\,\\text{u} = 228\\,\\text{u} + 800\\,\\text{u} = 1\\,028\\,\\text{u}\\]' },
        { typ: 'text', text: '\\[16 \\cdot 44\\,\\text{u} + 18 \\cdot 18\\,\\text{u} = 704\\,\\text{u} + 324\\,\\text{u} = 1\\,028\\,\\text{u}\\]' },
        { typ: 'text', text: 'Massan är densamma före och efter. Men 228 u oktan ger 704 u koldioxid, alltså ungefär tre gånger så mycket. Ett kilo bensin ger därför omkring 3,1 kilo koldioxid. Den extra massan är syre ur luften. För varje kilo bensin förbrukas dessutom omkring 3,5 kilo syre.' }
      ]
    },
    {
      id: 'aktiveringsenergi', titel: 'Reaktionen behöver en knuff för att komma igång',
      block: [
        { typ: 'rubrik', text: 'Bränslet brinner inte av sig själv' },
        { typ: 'text', text: 'Standardtexten säger att förbränning frigör energi, eftersom de nya bindningarna är starkare än de gamla. Ändå står en bensindunk i garaget utan att brinna, och ett trähus står i hundra år i luften. Förklaringen är att bindningarna måste brytas först, innan de nya kan bildas. Att bryta dem kostar energi, och den kostnaden måste betalas i förskott.' },
        { typ: 'text', text: 'Den energi som krävs för att komma igång kallas *aktiveringsenergi*. Det är den en tändsticka eller en gnista levererar. När reaktionen väl har startat frigör den mer energi än den behövde. Överskottet värmer upp bränslet bredvid, som då också kommer över tröskeln. Därför fortsätter en eld av sig själv.' },
        { typ: 'rubrik', text: 'Katalysatorn sänker tröskeln' },
        { typ: 'text', text: 'En katalysator ändrar inte hur mycket energi reaktionen ger. Den sänker tröskeln, så att reaktionen kan ske vid lägre temperatur. I bilens katalysator är det metallerna platina, palladium och rodium som gör arbetet. De sitter i ett mycket tunt lager på en keramisk bikaka med tusentals små kanaler, så att avgaserna möter en stor yta. Reaktionerna sker på metallernas yta, och därför är ytan det viktiga, inte mängden metall.' }
      ]
    },
    {
      id: 'kolmonoxid', titel: 'Kolmonoxiden sitter tvåhundra gånger hårdare',
      block: [
        { typ: 'rubrik', text: 'Syret ska kunna släppa' },
        { typ: 'text', text: 'Syre transporteras i blodet av ett protein som heter hemoglobin. Mitt i det sitter en järnjon, och det är där syremolekylen binder. Bindningen är svag med avsikt, eftersom syret ska kunna släppa när blodet når en cell som behöver det.' },
        { typ: 'rubrik', text: 'Kolmonoxiden släpper inte' },
        { typ: 'text', text: 'Kolmonoxid binder till samma ställe, men omkring tvåhundra gånger starkare än syre. Den släpper därför inte. Hemoglobinet är fortfarande helt, men platsen är upptagen, och blodet kan inte transportera lika mycket syre. Det är därför en låg halt räcker för att vara farlig. Den som andas in kolmonoxid känner först bara trötthet och huvudvärk.' },
        { typ: 'text', text: 'Behandlingen följer direkt av kemin: ren syrgas, i så hög halt som möjligt. När tillräckligt många syremolekyler konkurrerar om platsen släpper kolmonoxiden till slut.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att koldioxiden har större massa än bränslet, att förbränning frigör energi och att kolmonoxid binder hårdare än syre. Allt det stämmer. Fördjupningen visar hur stor massan blir, att en reaktion som ger energi ändå kan behöva en knuff för att starta, och att kolmonoxiden inte förstör något utan bara tar platsen och inte släpper den.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Ett kilo bensin, räknat som oktan, ger omkring 3,1 kilo koldioxid. Massan före och efter är densamma, och den extra massan är syre ur luften.',
          'Aktiveringsenergi är den energi som krävs för att en reaktion ska starta. En katalysator sänker den.',
          'I bilens katalysator är det ytan av platina, palladium och rodium som gör arbetet.',
          'Kolmonoxid binder omkring tvåhundra gånger starkare än syre till hemoglobinet och släpper inte.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
