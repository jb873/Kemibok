/* 📕 FÖRDJUPNING – ur doc/leveranser/fossila-branslen/Kap2-D3-E-Biobranslen-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Kemin bakom energin, dieseln och mätningen' },
        { typ: 'text', text: 'Standardtexten säger att etanol ger mindre energi än bensin, att biodiesel görs av rapsolja och att kolet i biobränslen kommer från luften. Här ser vi varför etanolen ger mindre energi, hur en annan sorts biodiesel blir samma molekyler som fossil diesel, och hur man kan mäta om kolet i ett bränsle är fossilt.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'varför ett bränsle som redan innehåller syre ger mindre energi',
          'vad *HVO* är, och varför den liknar fossil diesel',
          'hur kol-14 avslöjar om kolet i ett bränsle kommer från luften eller från berggrunden'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'energi', titel: 'Etanol har redan börjat brinna',
      block: [
        { typ: 'rubrik', text: 'Syret finns redan i molekylen' },
        { typ: 'text', text: 'Ett kilo bensin ger omkring 44 MJ energi när det brinner, ett kilo etanol bara omkring 27 MJ. Förklaringen syns i molekylerna. Bensinens kolväten består bara av kol och väte. Etanolmolekylen, \\(\\ce{C2H5OH}\\)⁠, har redan en syreatom. En del av molekylen har så att säga redan reagerat med syre, och den delen kan inte ge någon energi när bränslet brinner. Därför går det åt mer E85 än bensin för samma körsträcka.' },
        { typ: 'rubrik', text: 'Samma sak gäller trä' },
        { typ: 'text', text: 'Samma förklaring gäller andra biobränslen. Trä innehåller mycket syre, bundet i cellulosa och andra ämnen. Därför ger ett kilo torr ved ungefär hälften så mycket energi som ett kilo olja. Stenkol, där det mesta av syret har drivits ut under miljontals år, ger mer.' }
      ]
    },
    {
      id: 'hvo', titel: 'HVO är diesel av fett',
      block: [
        { typ: 'rubrik', text: 'Fettet behandlas med vätgas' },
        { typ: 'text', text: 'RME är en ester, och därför skiljer den sig från fossil diesel. Den fungerar inte i alla motorer och tål kyla sämre. Det finns ett annat sätt att göra diesel av fett. Vegetabiliska oljor, slaktavfall och använt frityrfett behandlas med vätgas vid hög temperatur. Syret i fettmolekylerna tas bort som vatten, och väte fäster där dubbelbindningarna fanns, som vid additionsreaktionen i delkapitlet om kolväten.' },
        { typ: 'rubrik', text: 'Resultatet är alkaner' },
        { typ: 'text', text: 'Kvar blir långa raka alkaner, samma sorts molekyler som i fossil diesel. Bränslet kallas *HVO*, efter de engelska orden för vätebehandlad vegetabilisk olja. Eftersom molekylerna är desamma kan HVO användas i vanliga dieselmotorer utan att motorn byggs om. Kolet kommer ändå från växter och djur som nyligen har levt.' }
      ]
    },
    {
      id: 'kol14', titel: 'Kolets ursprung kan mätas',
      block: [
        { typ: 'rubrik', text: 'Fossilt kol saknar kol-14' },
        { typ: 'text', text: 'I delkapitlet om atomen såg du att kol-14 är en radioaktiv isotop med en halveringstid på omkring 5 700 år. Kol-14 bildas hela tiden i atmosfären, och levande växter tar upp det tillsammans med det vanliga kolet. Kolet i en växt som nyligen har levt innehåller därför lite kol-14.' },
        { typ: 'text', text: 'Kolet i olja, kol och naturgas har legat i berggrunden i miljontals år. Det är hundratals halveringstider, och allt kol-14 har sönderfallit för länge sedan. Fossilt kol innehåller alltså inget kol-14 alls.' },
        { typ: 'rubrik', text: 'Mätningen avslöjar blandningen' },
        { typ: 'text', text: 'Genom att mäta hur mycket kol-14 ett bränsle innehåller går det därför att räkna ut hur stor del av kolet som kommer från biomassa. Metoden används för att kontrollera att ett bränsle som säljs som förnybart verkligen är det, och för att mäta hur mycket av koldioxiden från en skorsten som kommer från fossila bränslen.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att etanol ger mindre energi än bensin, att biodiesel görs av rapsolja och att kolet i biobränslen kommer från luften. Allt det stämmer. Fördjupningen visar att syret i molekylen förklarar energiskillnaden, att samma fett kan bli antingen en ester eller vanliga alkaner, och att kolets ursprung inte bara är en beskrivning utan något som går att mäta.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Etanol ger omkring 27 MJ per kilo och bensin omkring 44 MJ, eftersom etanolmolekylen redan innehåller syre.',
          'HVO görs av fett som behandlas med vätgas. Syret tas bort, och kvar blir alkaner, samma sorts molekyler som i fossil diesel.',
          'Fossilt kol innehåller inget kol-14. Därför kan man mäta hur stor del av kolet i ett bränsle som kommer från biomassa.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
