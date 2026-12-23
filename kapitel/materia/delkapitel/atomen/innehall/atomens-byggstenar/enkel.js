/* 📗 ENKEL – ur doc/leveranser/atomen/Kap1-D2-A-Atomens-byggstenar-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Atomen har tre sorters byggstenar' },
        { typ: 'text', text: 'Allt du ser omkring dig är byggt av atomer: luften, vattnet, maten och du själv. Men vad är en atom byggd av? I den här texten får du se att en atom har en kärna i mitten och små partiklar runt omkring. Du får också veta vad det är som gör en syreatom till syre och en kolatom till kol.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vilka *elementarpartiklar|elementarpartikel* en atom består av och vilken laddning de har',
          'hur liten en atom är och var dess massa finns',
          'att lika laddningar *repellerar|repellera* och olika laddningar *attraherar|attrahera*',
          'att antalet protoner, *atomnumret|atomnummer*, bestämmer atomslaget'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'atomen', titel: 'Allt är byggt av atomer med en liten kärna',
      block: [
        { typ: 'rubrik', text: 'Hur liten är en atom?' },
        { typ: 'text', text: 'Atomer är så små att du inte kan se dem, inte ens i ett vanligt mikroskop. Om du lade atomer på rad skulle det behövas ungefär tio miljoner för att nå en enda millimeter. Ändå vet forskarna mycket om hur atomer är byggda.' },
        { typ: 'rubrik', text: 'Kärnan är ännu mindre' },
        { typ: 'text', text: 'I mitten av atomen finns en kärna. Den är mycket, mycket mindre än atomen. Tänk dig att kärnan var lika stor som en ärta. Då skulle hela atomen vara flera hundra meter bred, större än en fotbollsplan. Nästan hela atomen är alltså tomrum. Det är elektronerna längst ut som bestämmer hur stor atomen är.' },
        { typ: 'rubrik', text: 'Vad finns i kärnan?' },
        { typ: 'text', text: 'En atom består av en *atomkärna* och *elektroner|elektron*. I kärnan finns två sorters partiklar: *protoner|proton* och *neutroner|neutron*. Elektronerna finns runt kärnan. Protoner, neutroner och elektroner är atomens byggstenar, och de brukar kallas *elementarpartiklar|elementarpartikel*.' },
        // [BILD A1: litiumatomen, återanvänd atommodell-litium.webp]
        { typ: 'figur', namn: 'bild', bild: 'img/m2-a1.svg', bredd: 440, hojd: 212, beskrivning: 'Modell av en litiumatom. I mitten en liten kärna med tre röda protoner märkta med plus och fyra grå neutroner utan tecken. Runt kärnan två banor med blå elektroner märkta med minus — två på den inre banan och en på den yttre. Kärnan är mycket liten jämfört med atomen som helhet.', bildtext: 'En litiumatom. Kärnan i mitten innehåller protoner och neutroner. Elektronerna finns runt omkring.' },
        { typ: 'rubrik', text: 'Plus, minus och ingenting' },
        { typ: 'text', text: 'Protonerna och elektronerna har elektrisk laddning. Protonerna är positiva, och vi skriver det med ett plustecken. Elektronerna är negativa, och de skrivs med ett minustecken. Neutronerna har ingen laddning alls. De är neutrala, och det är därifrån namnet kommer.' },
        { typ: 'rubrik', text: 'Nästan all massa finns i kärnan' },
        { typ: 'text', text: 'En proton och en neutron har ungefär lika stor massa. En elektron har nästan ingen massa alls. Det skulle behövas ungefär två tusen elektroner för att få lika stor massa som en enda proton. Därför finns nästan hela atomens massa i den lilla kärnan.' }
      ]
    },
    {
      id: 'laddningarna', titel: 'Laddningarna håller ihop atomen',
      block: [
        { typ: 'rubrik', text: 'Laddningar fungerar som magneter' },
        { typ: 'text', text: 'Laddningar påverkar varandra ungefär som magneter. Två laddningar som är lika, två plus eller två minus, stöter bort varandra. Det kallas att de *repellerar|repellera* varandra. Två laddningar som är olika, en plus och en minus, dras mot varandra. Det kallas att de *attraherar|attrahera* varandra.' },
        // [BILD A2: repellera och attrahera, återanvänd attrahera-repellera.webp]
        { typ: 'figur', namn: 'bild', bild: 'img/m2-a2.svg', bredd: 440, hojd: 120, beskrivning: 'Två halvor. Till vänster två positiva laddningar långt ifrån varandra, med pilar som pekar bort från varandra. Till höger en positiv och en negativ laddning tätt intill varandra, med pilar som pekar mot varandra.', bildtext: 'Lika laddningar stöter bort varandra. Olika laddningar dras ihop.' },
        { typ: 'text', text: 'Det här är en av de viktigaste reglerna i kemin. Den förklarar varför elektronerna stannar kvar runt kärnan: de negativa elektronerna dras mot de positiva protonerna. Du kommer att använda regeln många gånger.' },
        { typ: 'rubrik', text: 'Varför flyger inte kärnan isär?' },
        { typ: 'text', text: 'Men regeln väcker en fråga. I kärnan sitter flera protoner tätt ihop, och alla är positiva. Lika laddningar repellerar varandra. Borde inte kärnan då flyga isär?' },
        { typ: 'text', text: 'Svaret är att det finns en annan kraft inne i kärnan. Den är mycket stark, men den når bara extremt korta avstånd. Den håller ihop både protonerna och neutronerna. Neutronerna hjälper till med den kraften, men de har ingen laddning som stöter bort något. Det är därför kärnan behöver neutroner.' }
      ]
    },
    {
      id: 'atomslaget', titel: 'Protonerna bestämmer atomslaget',
      block: [
        { typ: 'rubrik', text: 'Antalet protoner avgör allt' },
        { typ: 'text', text: 'Det finns många sorters atomer, och varje sort kallas ett *atomslag*. Vad avgör vilket atomslag en atom är? Antalet protoner i kärnan. En proton är alltid väte. Sex protoner är alltid kol. Åtta protoner är alltid syre.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: det är antalet protoner som bestämmer vilket atomslag atomen är.' },
        { typ: 'rubrik', text: 'Antalet protoner kallas atomnummer' },
        { typ: 'text', text: 'Antalet protoner i kärnan har ett eget namn: *atomnummer*. Väte har atomnummer 1, kol har atomnummer 6 och syre har atomnummer 8. Du hittar atomnumret vid varje atomslag i det periodiska systemet.' },
        // [BILD A3: väte, kol och syre med atomnummer, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m2-a3.svg', bredd: 440, hojd: 216, beskrivning: 'Tre atomer. Väte med en proton i kärnan och en elektron, atomnummer 1, H. Kol med sex protoner och sex elektroner, atomnummer 6, C. Syre med åtta protoner och åtta elektroner, atomnummer 8, O.', bildtext: 'Räkna protonerna i texten och elektronerna runt kärnan. Det är lika många, och det talet är atomnumret.' },
        { typ: 'rubrik', text: 'En hel atom är neutral' },
        { typ: 'text', text: 'En vanlig atom har lika många elektroner som protoner. En syreatom har alltså 8 protoner och 8 elektroner. Plus och minus tar ut varandra, och atomen blir neutral. Därför visar atomnumret också hur många elektroner atomen har. En kolatom har 6 protoner och därför 6 elektroner.' },
        { typ: 'rubrik', text: 'Neutronerna kan variera' },
        { typ: 'text', text: 'Antalet neutroner påverkar inte laddningen, eftersom neutronerna inte har någon. Atomer av samma atomslag kan ha olika många neutroner. Sådana varianter kallas *isotoper|isotop*. Dem får du läsa mer om senare.' },
        { typ: 'rubrik', text: 'Elektronerna längst ut är viktigast' },
        { typ: 'text', text: 'Elektronerna finns på olika avstånd från kärnan. De som finns längst ut kallas *valenselektroner|valenselektron*. Det är de som bestämmer hur atomen reagerar med andra atomer. Dem får du läsa om i nästa text.' },
        { typ: 'rubrik', text: 'Varje atomslag har en bokstav' },
        { typ: 'text', text: 'Varje atomslag har en kort beteckning med en eller två bokstäver. Väte skrivs H, syre O, kol C och natrium Na. Alla atomslag finns ordnade i det periodiska systemet.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En atom har en kärna med protoner och neutroner. Runt kärnan finns elektroner. De tre kallas elementarpartiklar.',
          'Protonerna är positiva, elektronerna negativa och neutronerna neutrala. Lika laddningar repellerar och olika attraherar.',
          'Kärnan är mycket liten, men nästan all massa finns där.',
          'Antalet protoner kallas atomnummer, och det bestämmer atomslaget. En hel atom har lika många elektroner som protoner.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
