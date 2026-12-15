/* 📗 ENKEL – ur doc/leveranser/periodiska-systemet/Kap1-D4-A-Periodiska-systemet-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Varje atomslag har sin plats i tabellen' },
        { typ: 'text', text: 'I kemisalen hänger ofta en stor tabell med många små rutor. Den kallas det periodiska systemet. I tabellen har varje sorts atom en egen plats. Platsen är inte slumpmässig. Den berättar hur atomen är byggd, och den hjälper dig att förstå hur grundämnet beter sig.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur *periodiska systemet* är ordnat efter *atomnummer*',
          'vad *perioder|period* och *grupper|grupp* visar om atomernas elektroner',
          'vad en *grundämnesfamilj* är och var metallerna och icke-metallerna står'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'ordning', titel: 'Atomslagen står i ordning efter atomnummer',
      block: [
        { typ: 'rubrik', text: 'En ruta för varje atomslag' },
        { typ: 'text', text: 'Det *periodiska systemet* är en tabell över alla sorters atomer som vi känner till. En sort av atomer kallas ett atomslag. Det finns 118 kända atomslag. Ungefär 90 av dem finns i naturen. Resten har forskare tillverkat.' },
        { typ: 'text', text: 'Varje atomslag har en egen ruta. I rutan står fyra saker:' },
        { typ: 'numrerad', punkter: [
          'det kemiska tecknet, till exempel O för syre',
          'namnet',
          'atomnumret',
          'atommassan, i enheten u'
        ] },
        // [BILD A1: syrets ruta i periodiska systemet, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m4-a1.svg', bredd: 440, hojd: 168, beskrivning: 'Syrets ruta i periodiska systemet med atomnumret 8, det kemiska tecknet O, namnet syre och atommassan 16,00 u, med etiketter för varje del.', bildtext: 'Fyra saker står i varje ruta.' },
        { typ: 'rubrik', text: 'Ordningen följer antalet protoner' },
        { typ: 'text', text: 'Atomslagen står i ordning efter *atomnummer*. Atomnumret är antalet protoner i atomkärnan. Väte har en proton och står först. Helium har två och står som nummer två. Varje gång du går ett steg vidare i tabellen har kärnan en proton mer.' },
        { typ: 'rubrik', text: 'Mendelejev upptäckte ett mönster' },
        { typ: 'text', text: 'År 1869 försökte en rysk kemist, Dmitrij Mendelejev, ordna alla grundämnen som var kända då. Han märkte att liknande egenskaper kom tillbaka med jämna mellanrum. Det är som veckodagarna, där måndag kommer tillbaka var sjunde dag. Ett sådant mönster kallas periodiskt, och därför heter tabellen det periodiska systemet.' },
        { typ: 'text', text: 'Mendelejev lämnade tomma rutor där han trodde att det fanns grundämnen som ingen hade hittat än. Han kunde till och med gissa hur de skulle vara. Senare hittades de, och de passade precis in.' }
      ]
    },
    {
      id: 'perioder-grupper', titel: 'Perioder och grupper visar hur elektronerna är ordnade',
      block: [
        { typ: 'rubrik', text: 'Raderna kallas perioder' },
        { typ: 'text', text: 'Raderna som går åt sidan kallas *perioder|period*. Periodens nummer visar hur många skal atomen har elektroner i. Natrium står i period 3, och därför har natriumatomen elektroner i tre skal. När en ny rad börjar får atomerna elektroner i ett nytt skal.' },
        { typ: 'rubrik', text: 'Kolumnerna kallas grupper' },
        { typ: 'text', text: 'Kolumnerna som går uppifrån och ner kallas *grupper|grupp*. Det finns 18 grupper. Grupp 1, grupp 2 och grupp 13–18 kallas *huvudgrupperna|huvudgrupp*. I huvudgrupperna visar gruppen hur många valenselektroner atomen har. Grupp 1 har en valenselektron och grupp 2 har två. Sedan hoppar numreringen till grupp 13, som har tre. Grupp 14 har fyra, och så vidare till grupp 18, som har åtta. Helium är ett undantag. Det står i grupp 18 men har bara två elektroner.' },
        { typ: 'rubrik', text: 'Syre och natrium' },
        { typ: 'text', text: 'Syre står i period 2 och grupp 16. Det betyder att syreatomen har elektroner i två skal och sex valenselektroner. Natrium står i period 3 och grupp 1. Natriumatomen har elektroner i tre skal och en valenselektron. Det stämmer med det du har lärt dig om syre och natrium tidigare.' },
        // [BILD A2: syre och natrium i periodiska systemet med sina skalmodeller, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m4-a2.svg', bredd: 440, hojd: 248, beskrivning: 'Periodiska systemet med syre och natrium markerade, och deras skalmodeller. Syre har två skal och sex valenselektroner, natrium tre skal och en valenselektron.', bildtext: 'Syre står i period 2 och grupp 16, natrium i period 3 och grupp 1. Det syns i skalmodellerna.' },
        { typ: 'rubrik', text: 'Mitten är annorlunda' },
        { typ: 'text', text: 'I mitten av tabellen, i grupp 3–12, står *övergångsmetallerna|övergångsmetall*. Där finns till exempel järn, koppar och guld. För dem fungerar inte regeln om valenselektroner lika enkelt.' }
      ]
    },
    {
      id: 'familjer', titel: 'Grundämnen i samma grupp liknar varandra',
      block: [
        { typ: 'rubrik', text: 'Familjer i tabellen' },
        { typ: 'text', text: 'Det är valenselektronerna som mest avgör hur en atom reagerar med andra atomer. Atomslagen i samma huvudgrupp har lika många valenselektroner. Därför liknar grundämnena i samma grupp varandra. De bildar en *grundämnesfamilj*, ungefär som syskon i en familj.' },
        { typ: 'text', text: 'Fyra familjer har egna namn:' },
        { typ: 'numrerad', punkter: [
          '*Alkalimetallerna|alkalimetall*, i grupp 1',
          '*De alkaliska jordartsmetallerna|alkalisk jordartsmetall*, i grupp 2',
          '*Halogenerna|halogen*, i grupp 17',
          '*Ädelgaserna|ädelgas*, i grupp 18'
        ] },
        { typ: 'text', text: 'Väte står också i grupp 1, men det hör inte till alkalimetallerna. Väte är en gas och ingen metall.' },
        { typ: 'rubrik', text: 'Vilka reagerar lätt?' },
        { typ: 'text', text: 'Atomer som har ett fullt yttersta skal reagerar nästan aldrig. Atomer med bara en valenselektron reagerar mycket lätt. Det gör också atomer som bara saknar en elektron för att skalet ska bli fullt. Det får du läsa mer om i de följande texterna.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: var ett atomslag står i tabellen visar hur många skal och valenselektroner atomen har.' },
        { typ: 'rubrik', text: 'Metaller till vänster, icke-metaller till höger' },
        { typ: 'text', text: 'De flesta grundämnen är metaller. Deras rutor står till vänster och i mitten. Icke-metallerna står uppe till höger. Mellan dem finns några halvmetaller. Deras rutor bildar en trappa.' },
        // [BILD A3: metaller, halvmetaller och icke-metaller och fyra grundämnesfamiljer i periodiska systemet, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m4-a3.svg', bredd: 440, hojd: 244, beskrivning: 'Periodiska systemet med metaller, halvmetaller och icke-metaller i olika toner och namnen på alkalimetallerna, de alkaliska jordartsmetallerna, övergångsmetallerna, halogenerna och ädelgaserna.', bildtext: 'De flesta rutorna är metaller. Fyra familjer har egna namn.' },
        { typ: 'rubrik', text: 'Ett verktyg' },
        { typ: 'text', text: 'Det periodiska systemet är alltså ett verktyg. Om du vet var ett atomslag står, kan du räkna ut hur atomen är byggd och gissa hur grundämnet beter sig.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Periodiska systemet visar alla 118 atomslag i ordning efter atomnummer, alltså antalet protoner.',
          'Mendelejev ordnade grundämnena 1869 och såg att egenskaperna kom tillbaka som ett mönster.',
          'Perioden visar hur många skal atomen har elektroner i. I huvudgrupperna visar gruppen antalet valenselektroner.',
          'Grundämnen i samma grupp liknar varandra och bildar en familj. Metallerna står till vänster, icke-metallerna uppe till höger.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
