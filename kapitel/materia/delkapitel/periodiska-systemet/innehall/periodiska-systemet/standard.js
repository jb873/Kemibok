/* 📘 STANDARD – ur doc/leveranser/periodiska-systemet/Kap1-D4-A-Periodiska-systemet-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Varje atomslag har sin plats i tabellen' },
        { typ: 'text', text: 'I det periodiska systemet har varje atomslag sin plats. Platsen visar hur atomen är byggd och hjälper oss att förstå varför vissa grundämnen beter sig på liknande sätt.' },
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
        { typ: 'rubrik', text: 'Varje atomslag har en egen ruta' },
        { typ: 'text', text: 'Det *periodiska systemet* är en tabell över alla kända atomslag. Det finns 118 kända atomslag. Ungefär 90 av dem finns i naturen som grundämnen eller i föreningar. Resten har framställts av forskare. Varje atomslag har en egen ruta. I rutan står atomslagets kemiska tecken, namn, atomnummer och atommassa. I syrets ruta står till exempel det kemiska tecknet O. Atommassan anges i enheten u.' },
        // [BILD A1: syrets ruta i periodiska systemet, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m4-a1.svg', bredd: 440, hojd: 168, beskrivning: 'Syrets ruta i periodiska systemet med atomnumret 8, det kemiska tecknet O, namnet syre och atommassan 16,00 u, med etiketter för varje del.', bildtext: 'Rutan visar atomslagets atomnummer, kemiska tecken, namn och atommassa.' },
        { typ: 'text', text: 'Atomslagen står i ordning efter *atomnummer*, alltså antalet protoner i atomkärnan. När man går vidare till nästa atomslag i ordningen ökar atomnumret med ett. Det betyder att kärnan i nästa atomslag har en proton mer. Atomnumret visar därför både vilket atomslag det är och var det ska stå i tabellen.' },
        { typ: 'rubrik', text: 'Mendelejev såg ett mönster' },
        { typ: 'text', text: 'År 1869 ordnade den ryske kemisten Dmitrij Mendelejev de grundämnen som var kända då. Han såg att liknande egenskaper återkom i tabellen. Mönstret påminner om hur samma veckodag kommer tillbaka var sjunde dag. Det är därför tabellen kallas periodisk.' },
        { typ: 'text', text: 'Mendelejev lämnade tomma platser där han tyckte att det borde finnas grundämnen som ännu inte hade upptäckts. Med hjälp av mönstret kunde han förutsäga en del av deras egenskaper. När grundämnena senare upptäcktes passade de in på de tomma platserna.' }
      ]
    },
    {
      id: 'perioder-grupper', titel: 'Perioder och grupper visar hur elektronerna är ordnade',
      block: [
        { typ: 'rubrik', text: 'Perioden visar antalet elektronskal' },
        { typ: 'text', text: 'De vågräta raderna i tabellen kallas *perioder|period*. I den enkla skalmodellen visar periodens nummer hur många elektronskal som innehåller elektroner hos atomerna i huvudgrupperna. Natrium står i period 3. En natriumatom har därför elektroner i tre skal. När en ny period börjar får atomerna i början av raden elektroner i ett nytt skal.' },
        { typ: 'rubrik', text: 'Gruppen visar antalet valenselektroner i huvudgrupperna' },
        { typ: 'text', text: 'De lodräta kolumnerna kallas *grupper|grupp* och numreras från 1 till 18. Grupp 1, grupp 2 och grupperna 13–18 kallas *huvudgrupperna|huvudgrupp*. Atomslagen i grupp 1 har en valenselektron och de i grupp 2 har två. I grupp 13 har atomerna tre valenselektroner. Sedan ökar antalet med en för varje grupp åt höger, fram till grupp 18. Där har atomerna åtta valenselektroner, med undantag för helium, He, som har två.' },
        { typ: 'text', text: 'Syre står i period 2 och grupp 16. En syreatom har två skal med elektroner och sex valenselektroner. Natrium står i period 3 och grupp 1. En natriumatom har tre skal med elektroner och en valenselektron.' },
        // [BILD A2: syre och natrium i periodiska systemet med sina skalmodeller, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m4-a2.svg', bredd: 440, hojd: 248, beskrivning: 'Periodiska systemet med syre och natrium markerade, och deras skalmodeller. Syre har två skal och sex valenselektroner, natrium tre skal och en valenselektron.', bildtext: 'Perioden visar antalet skal med elektroner och gruppen antalet valenselektroner.' },
        { typ: 'text', text: 'I mitten av tabellen, i grupperna 3–12, står *övergångsmetallerna|övergångsmetall*. Till dem hör till exempel järn, koppar och guld. Där är sambandet mellan gruppnummer och valenselektroner mindre enkelt.' }
      ]
    },
    {
      id: 'familjer', titel: 'Grundämnen i samma grupp liknar varandra',
      block: [
        { typ: 'rubrik', text: 'Valenselektronerna avgör hur atomen reagerar' },
        { typ: 'text', text: 'Det är framför allt valenselektronerna som avgör hur lätt en atom reagerar med andra atomer. I huvudgrupperna har atomerna i samma grupp lika många valenselektroner. Grundämnena i samma grupp får därför ofta liknande kemiska egenskaper och bildar en *grundämnesfamilj*.' },
        { typ: 'text', text: '*Alkalimetallerna|alkalimetall* finns i grupp 1 och *de alkaliska jordartsmetallerna|alkalisk jordartsmetall* i grupp 2. *Halogenerna|halogen* finns i grupp 17 och *ädelgaserna|ädelgas* i grupp 18. Väte står också i grupp 1. Grundämnet väte är en icke-metall och en gas vid rumstemperatur, och räknas inte till alkalimetallerna.' },
        { typ: 'text', text: 'Atomer med fullt yttersta skal reagerar nästan inte alls. Alkalimetallernas atomer har bara en valenselektron och reagerar lätt. Även halogenernas atomer reagerar lätt. De har en elektron för lite för att det yttersta skalet ska vara fullt. Det här förklaras närmare i de följande texterna.' },
        { typ: 'rubrik', text: 'Metallerna står till vänster och icke-metallerna till höger' },
        { typ: 'text', text: 'De flesta grundämnen är metaller. Deras atomslag står till vänster och i mitten av det periodiska systemet. De flesta icke-metaller står uppe till höger. Längs gränsen mellan områdena finns några halvmetaller. Deras rutor bildar ett trappstegsmönster.' },
        // [BILD A3: metaller, halvmetaller och icke-metaller och fyra grundämnesfamiljer i periodiska systemet, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m4-a3.svg', bredd: 440, hojd: 220, beskrivning: 'Periodiska systemet med metaller, halvmetaller och icke-metaller i olika toner och namnen på alkalimetallerna, de alkaliska jordartsmetallerna, övergångsmetallerna, halogenerna och ädelgaserna.', bildtext: 'Metallerna står till vänster och i mitten, icke-metallerna uppe till höger och halvmetallerna längs en trappa mellan dem.' },
        { typ: 'text', text: 'Det periodiska systemet är alltså ett verktyg. Genom att se var ett atomslag står kan vi förutsäga hur atomerna är byggda och få ledtrådar till hur grundämnet beter sig.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Periodiska systemet är en tabell över alla 118 kända atomslag. De står i ordning efter atomnummer, alltså antalet protoner.',
          'Mendelejev ordnade grundämnena 1869 och såg att egenskaperna återkom. Han lämnade platser för grundämnen som inte var upptäckta.',
          'Perioden visar hur många skal atomen har elektroner i. I huvudgrupperna visar gruppen hur många valenselektroner atomen har.',
          'Grundämnen i samma grupp har liknande egenskaper och bildar en grundämnesfamilj. Metallerna står till vänster och i mitten, icke-metallerna uppe till höger, och halvmetallerna längs en trappa mellan dem.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
