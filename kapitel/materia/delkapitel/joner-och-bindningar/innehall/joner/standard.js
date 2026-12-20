/* 📘 STANDARD – ur doc/leveranser/joner-och-bindningar/Kap1-D5-A-Joner-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Natrium och klor blir laddade' },
        { typ: 'text', text: 'När en natriumatom lämnar en elektron blir den positivt laddad. När en kloratom tar upp en elektron blir den negativt laddad. Så bildas joner, och elektronernas fördelning i skalen hjälper oss att förstå varför just natrium och klor reagerar så lätt med varandra.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad en *jon* är och hur man räknar ut dess laddning',
          'vad *ädelgasstruktur* är och hur gruppen i periodiska systemet visar jonens laddning',
          'hur joner får sina namn, och skillnaden mellan *enkla joner|enkel jon* och *sammansatta joner|sammansatt jon*'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'laddning', titel: 'En jon har en elektrisk laddning',
      block: [
        { typ: 'rubrik', text: 'Atomer är oladdade, joner är laddade' },
        { typ: 'text', text: 'En atom har lika många protoner som elektroner. Protonerna har positiv laddning och elektronerna har negativ laddning. När de är lika många tar laddningarna ut varandra och atomen är oladdad.' },
        { typ: 'text', text: 'En atom som lämnar eller tar upp elektroner får en elektrisk laddning och blir en *jon*. Kärnan förändras inte. Eftersom antalet protoner är detsamma tillhör jonen fortfarande samma atomslag. En *positiv jon* bildas när atomen lämnar elektroner. En *negativ jon* bildas när atomen tar upp elektroner. För att få fram *jonladdningen|jonladdning* tar vi antalet protoner minus antalet elektroner.' },
        { typ: 'text', text: 'En natriumatom har 11 protoner och 11 elektroner. När den lämnar en elektron har natriumjonen fortfarande 11 protoner men bara 10 elektroner. Det finns då en positiv laddning mer än negativ laddning. Jonens laddning är plus ett. En kloratom har 17 protoner och 17 elektroner. När den tar upp en elektron får kloridjonen 17 protoner och 18 elektroner. Jonens laddning är då minus ett.' },
        // [BILD A1: natriumatom och natriumjon, kloratom och kloridjon, med antal protoner och elektroner och laddningen räknad som protoner minus elektroner, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m5-a1.svg', bredd: 440, hojd: 162, beskrivning: 'Skalmodeller av natriumatom och natriumjon samt kloratom och kloridjon med antal protoner och elektroner. Natriumjonen har laddningen plus ett och kloridjonen minus ett.', bildtext: 'Laddningen är antalet protoner minus antalet elektroner. Kärnan är densamma i atomen och jonen.' },
        { typ: 'rubrik', text: 'Laddningen skrivs uppe till höger' },
        { typ: 'text', text: 'Jonens laddning skrivs upphöjd till höger om det kemiska tecknet. Natriumjonen skrivs \\(\\ce{Na+}\\) och kloridjonen \\(\\ce{Cl-}\\)⁠. När laddningen är plus ett eller minus ett räcker det med tecknet. Siffran 1 skrivs inte ut. När laddningen är större står siffran före tecknet. \\(\\ce{Mg^2+}\\) har laddningen plus två och \\(\\ce{O^2-}\\) har laddningen minus två.' }
      ]
    },
    {
      id: 'adelgasstruktur', titel: 'Joner får samma elektronskal som en ädelgas',
      block: [
        { typ: 'rubrik', text: 'Natrium lämnar en elektron och klor tar upp en' },
        { typ: 'text', text: 'Natriumatomens elektroner är fördelade på skalen som 2, 8, 1, räknat inifrån kärnan. När atomen lämnar sin enda valenselektron blir fördelningen 2, 8. Det skal som nu är ytterst är fullt. Natriumjonen har då samma elektronfördelning som ädelgasen neon.' },
        { typ: 'text', text: 'Kloratomens elektroner är fördelade som 2, 8, 7. När atomen tar upp en elektron blir fördelningen 2, 8, 8. Kloridjonen har då fullt yttersta skal och samma elektronfördelning som ädelgasen argon. En sådan fördelning kallas *ädelgasstruktur*.' },
        { typ: 'text', text: 'Ett fullt yttersta skal är ett stabilt tillstånd. Det hjälper oss att förstå varför alkalimetaller lätt lämnar sin enda valenselektron och varför halogener lätt tar upp en elektron. När natrium reagerar med klor går elektronen som natriumatomen lämnar över till kloratomen. Elektronen finns alltså kvar hos kloridjonen. På så sätt bildas en positiv och en negativ jon samtidigt.' },
        // [BILD A2: elektronen går från natrium till klor, förlopp: 1. natriumatom (2, 8, 1) och kloratom (2, 8, 7), 2. natriumatomens valenselektron går över till kloratomen, 3. natriumjon Na⁺ (2, 8) som neon och kloridjon Cl⁻ (2, 8, 8) som argon]
        { typ: 'figur', namn: 'bild', bild: 'img/m5-a2.svg', bredd: 440, hojd: 232, beskrivning: 'Tre steg: en natriumatom och en kloratom, natriumatomens valenselektron går över till kloratomen, och kvar blir en natriumjon med samma elektroner som neon och en kloridjon med samma elektroner som argon.', bildtext: 'Elektronen som natrium lämnar tas upp av klor. Båda jonerna får ädelgasstruktur samtidigt.' },
        { typ: 'rubrik', text: 'Gruppen visar vilken laddning vanliga enkla joner får' },
        { typ: 'text', text: 'När metaller med få valenselektroner bildar enkla joner lämnar de elektroner. Då bildas positiva joner. Icke-metaller som har nästan fullt yttersta skal kan i stället ta upp elektroner och bilda negativa joner.' },
        { typ: 'text', text: 'För flera av huvudgrupperna visar platsen i periodiska systemet vilken laddning vanliga enkla joner får. Natrium i grupp 1 bildar \\(\\ce{Na+}\\)⁠, magnesium i grupp 2 bildar \\(\\ce{Mg^2+}\\) och aluminium i grupp 13 bildar \\(\\ce{Al^3+}\\)⁠. Syre i grupp 16 kan ta upp två elektroner och bilda \\(\\ce{O^2-}\\)⁠. Klor i grupp 17 kan ta upp en och bilda \\(\\ce{Cl-}\\)⁠.' },
        // [BILD A3: periodiska systemets huvudgrupper 1, 2, 13, 16 och 17 med jonladdningarna +1, +2, +3, −2 och −1 och ett exempel per grupp (Na⁺, Mg²⁺, Al³⁺, O²⁻, Cl⁻), struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m5-a3.svg', bredd: 440, hojd: 246, beskrivning: 'Periodiska systemet med jonladdningarna plus ett i grupp 1, plus två i grupp 2, plus tre i grupp 13, minus två i grupp 16 och minus ett i grupp 17, med natriumjon, magnesiumjon, aluminiumjon, oxidjon och kloridjon som exempel.', bildtext: 'I huvudgrupperna visar gruppen vilken laddning de vanliga enkla jonerna får.' }
      ]
    },
    {
      id: 'namn', titel: 'Joner har namn som visar vad de består av',
      block: [
        { typ: 'rubrik', text: 'Enkla negativa joner får ändelsen ”-⁠id”' },
        { typ: 'text', text: 'En jon som består av en enda atom kallas en *enkel jon*. En enkel positiv jon får atomslagets namn följt av ”jon”, som i natriumjon och magnesiumjon. När en atom bildar en enkel negativ jon ändras namnet. Klor bildar *kloridjon*, syre bildar oxidjon, fluor bildar fluoridjon och svavel bildar sulfidjon. Fluoridjonerna är den form av fluor som skyddar tänderna när vi borstar dem med fluoridtandkräm.' },
        { typ: 'rubrik', text: 'Sammansatta joner består av flera atomer' },
        { typ: 'text', text: 'En *sammansatt jon* består av flera atomer som sitter ihop och tillsammans har en laddning. I hydroxidjonen \\(\\ce{OH-}\\) sitter syre och väte ihop. Minustecknet gäller hela jonen. Ammoniumjonen \\(\\ce{NH4+}\\) är ett exempel på en positiv sammansatt jon.' },
        { typ: 'text', text: 'Många sammansatta negativa joner som innehåller syre har namn som slutar på ”-⁠at” före ordet ”jon”. Exempel är nitratjon \\(\\ce{NO3-}\\)⁠, sulfatjon \\(\\ce{SO4^2-}\\)⁠, karbonatjon \\(\\ce{CO3^2-}\\) och fosfatjon \\(\\ce{PO4^3-}\\)⁠. Nitrat, fosfat och ammonium återkommer i kapitlet om kretslopp och övergödning.' },
        { typ: 'text', text: 'Positiva och negativa joner dras till varandra. Hur den attraktionen håller ihop jonerna i ett ämne förklaras i texten om jonbindning.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En jon är en atom som har lämnat eller tagit upp elektroner. Laddningen är antalet protoner minus antalet elektroner. Kärnan ändras inte, så jonen är samma atomslag som atomen.',
          'Laddningen skrivs upphöjd efter det kemiska tecknet: \\(\\ce{Na+}\\)⁠, \\(\\ce{Cl-}\\)⁠, \\(\\ce{Mg^2+}\\) och \\(\\ce{O^2-}\\)⁠.',
          'När natrium lämnar en elektron och klor tar upp en får båda jonerna fullt yttersta skal, ädelgasstruktur. Elektronen går över från natrium till klor, så jonerna bildas samtidigt.',
          'Metaller bildar positiva joner och icke-metaller negativa. För huvudgrupperna visar gruppen laddningen: grupp 1 plus ett, grupp 2 plus två, grupp 13 plus tre, grupp 16 minus två och grupp 17 minus ett.',
          'Enkla negativa joner får ändelsen -⁠id, till exempel kloridjon. Sammansatta joner består av flera atomer med en gemensam laddning, till exempel hydroxidjon, ammoniumjon och nitratjon. Många slutar på -⁠at.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
