/* 📗 ENKEL – ur doc/leveranser/joner-och-bindningar/Kap1-D5-A-Joner-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Natrium och klor blir laddade' },
        { typ: 'text', text: 'Natrium och klor reagerar mycket lätt med varandra. Förklaringen finns hos elektronerna. Natrium lämnar en elektron och klor tar upp den. Då blir båda atomerna laddade. De har blivit joner.' },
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
        { typ: 'rubrik', text: 'Plus och minus tar ut varandra' },
        { typ: 'text', text: 'En atom har protoner i kärnan och elektroner i skalen. Protonerna är positiva. Elektronerna är negativa. I en atom finns lika många av varje. Då tar plus och minus ut varandra, och atomen är oladdad.' },
        { typ: 'rubrik', text: 'En jon har för få eller för många elektroner' },
        { typ: 'text', text: 'Ibland lämnar en atom elektroner, och ibland tar den upp elektroner. Då blir det inte lika många plus och minus längre. Atomen har fått en laddning och blivit en *jon*.' },
        { typ: 'text', text: 'Kärnan ändras inte. Antalet protoner är detsamma, så det är fortfarande samma atomslag.' },
        { typ: 'text', text: 'En atom som lämnar elektroner blir en *positiv jon*. Då finns det fler protoner än elektroner. En atom som tar upp elektroner blir en *negativ jon*. Då finns det fler elektroner än protoner.' },
        { typ: 'rubrik', text: 'Så räknar du ut laddningen' },
        { typ: 'text', text: '*Jonladdningen|jonladdning* räknar du ut så här: antalet protoner minus antalet elektroner.' },
        { typ: 'text', text: 'Natriumjonen har 11 protoner och 10 elektroner. 11 minus 10 är 1. Laddningen är plus ett.' },
        { typ: 'text', text: 'Kloridjonen har 17 protoner och 18 elektroner. 17 minus 18 är minus 1. Laddningen är minus ett.' },
        // [BILD A1: natriumatom och natriumjon, kloratom och kloridjon, med antal protoner och elektroner och laddningen räknad som protoner minus elektroner, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m5-a1.svg', bredd: 440, hojd: 162, beskrivning: 'Skalmodeller av natriumatom och natriumjon samt kloratom och kloridjon med antal protoner och elektroner. Natriumjonen har laddningen plus ett och kloridjonen minus ett.', bildtext: 'Natriumjonen har en elektron för lite och kloridjonen en för mycket.' },
        { typ: 'rubrik', text: 'Laddningen skrivs uppe till höger' },
        { typ: 'text', text: 'Laddningen skrivs lite upphöjt efter det kemiska tecknet. Natriumjonen skrivs \\(\\ce{Na+}\\) och kloridjonen \\(\\ce{Cl-}\\)⁠. Siffran 1 skrivs inte ut, bara plus eller minus. Är laddningen två skriver man en tvåa före tecknet, som i \\(\\ce{Mg^2+}\\) och \\(\\ce{O^2-}\\)⁠.' }
      ]
    },
    {
      id: 'adelgasstruktur', titel: 'Joner får samma elektronskal som en ädelgas',
      block: [
        { typ: 'rubrik', text: 'Från natriumatom till natriumjon' },
        { typ: 'text', text: 'Natriumatomen har 11 elektroner. De sitter så här i skalen, inifrån och ut: 2, 8, 1. Det yttersta skalet har alltså bara en elektron.' },
        { typ: 'rubrik', text: 'Från kloratom till kloridjon' },
        { typ: 'text', text: 'Kloratomen har 17 elektroner: 2, 8, 7. Det yttersta skalet har sju elektroner. Det saknas bara en för att skalet ska bli fullt.' },
        { typ: 'rubrik', text: 'Elektronen går över' },
        { typ: 'text', text: 'Så här går det till när natrium och klor reagerar:' },
        { typ: 'numrerad', punkter: [
          'Natriumatomen har en elektron i det yttersta skalet. Kloratomen har sju.',
          'Natriumatomen lämnar sin elektron till kloratomen.',
          'Natriumjonen har nu elektronerna 2, 8. Det är samma som ädelgasen neon.',
          'Kloridjonen har nu elektronerna 2, 8, 8. Det är samma som ädelgasen argon.',
          'Båda jonerna har fullt yttersta skal.'
        ] },
        // [BILD A2: elektronen går från natrium till klor, förlopp: 1. natriumatom (2, 8, 1) och kloratom (2, 8, 7), 2. natriumatomens valenselektron går över till kloratomen, 3. natriumjon Na⁺ (2, 8) som neon och kloridjon Cl⁻ (2, 8, 8) som argon]
        { typ: 'figur', namn: 'bild', bild: 'img/m5-a2.svg', bredd: 440, hojd: 232, beskrivning: 'Tre steg: en natriumatom och en kloratom, natriumatomens valenselektron går över till kloratomen, och kvar blir en natriumjon med samma elektroner som neon och en kloridjon med samma elektroner som argon.', bildtext: 'Följ siffrorna. En elektron flyttar från natrium till klor.' },
        { typ: 'text', text: 'När en jon har samma elektroner i skalen som en ädelgas kallas det *ädelgasstruktur*. Ett fullt yttersta skal är stabilt. Därför lämnar alkalimetallerna lätt sin elektron, och därför tar halogenerna lätt upp en.' },
        { typ: 'text', text: 'Elektronen försvinner inte. Den går från natriumatomen till kloratomen. Därför bildas den positiva och den negativa jonen samtidigt.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: en jon bildas när en atom lämnar eller tar upp elektroner, och då får jonen ofta fullt yttersta skal som en ädelgas.' },
        { typ: 'rubrik', text: 'Gruppen visar laddningen' },
        { typ: 'text', text: 'Metaller har få elektroner i det yttersta skalet. De lämnar elektroner och blir positiva joner. Icke-metaller har nästan fullt yttersta skal. De tar upp elektroner och blir negativa joner.' },
        { typ: 'text', text: 'I flera grupper kan du läsa av laddningen i periodiska systemet:' },
        { typ: 'punkter', punkter: [
          'grupp 1 ger plus ett, till exempel \\(\\ce{Na+}\\)',
          'grupp 2 ger plus två, till exempel \\(\\ce{Mg^2+}\\)',
          'grupp 13 ger plus tre, till exempel \\(\\ce{Al^3+}\\)',
          'grupp 16 ger minus två, till exempel \\(\\ce{O^2-}\\)',
          'grupp 17 ger minus ett, till exempel \\(\\ce{Cl-}\\)'
        ] },
        // [BILD A3: periodiska systemets huvudgrupper 1, 2, 13, 16 och 17 med jonladdningarna +1, +2, +3, −2 och −1 och ett exempel per grupp (Na⁺, Mg²⁺, Al³⁺, O²⁻, Cl⁻), struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m5-a3.svg', bredd: 440, hojd: 246, beskrivning: 'Periodiska systemet med jonladdningarna plus ett i grupp 1, plus två i grupp 2, plus tre i grupp 13, minus två i grupp 16 och minus ett i grupp 17, med natriumjon, magnesiumjon, aluminiumjon, oxidjon och kloridjon som exempel.', bildtext: 'Läs av laddningen ovanför gruppen.' }
      ]
    },
    {
      id: 'namn', titel: 'Joner har namn som visar vad de består av',
      block: [
        { typ: 'rubrik', text: 'Enkla joner' },
        { typ: 'text', text: 'En jon som bara består av en atom kallas en *enkel jon*. De positiva jonerna heter som atomslaget: natriumjon och magnesiumjon.' },
        { typ: 'rubrik', text: 'Negativa joner slutar på -⁠id' },
        { typ: 'text', text: 'De enkla negativa jonerna får ett nytt slut på namnet, -⁠id. Klor blir *kloridjon*. Syre blir oxidjon. Fluor blir fluoridjon. Svavel blir sulfidjon. Fluoriden i tandkrämen är alltså fluoridjoner, och de skyddar tänderna.' },
        { typ: 'rubrik', text: 'Sammansatta joner' },
        { typ: 'text', text: 'En *sammansatt jon* består av flera atomer som sitter ihop. Hela gruppen har en gemensam laddning. Hydroxidjonen \\(\\ce{OH-}\\) består av en syreatom och en väteatom. Minustecknet gäller båda tillsammans. Ammoniumjonen \\(\\ce{NH4+}\\) är en sammansatt jon som är positiv.' },
        { typ: 'rubrik', text: 'Många slutar på -⁠at' },
        { typ: 'text', text: 'Många sammansatta joner med syre i slutar på -⁠at: nitratjon \\(\\ce{NO3-}\\)⁠, sulfatjon \\(\\ce{SO4^2-}\\)⁠, karbonatjon \\(\\ce{CO3^2-}\\) och fosfatjon \\(\\ce{PO4^3-}\\)⁠. Nitrat, fosfat och ammonium möter du igen i kapitlet om kretslopp och övergödning.' },
        { typ: 'rubrik', text: 'Plus och minus dras till varandra' },
        { typ: 'text', text: 'Positiva och negativa joner dras till varandra. Det läser du mer om i texten om jonbindning.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En jon är en atom som har lämnat eller tagit upp elektroner. Laddningen är protoner minus elektroner.',
          'Laddningen skrivs upphöjd: \\(\\ce{Na+}\\)⁠, \\(\\ce{Cl-}\\)⁠, \\(\\ce{Mg^2+}\\) och \\(\\ce{O^2-}\\)⁠.',
          'Natrium lämnar en elektron till klor. Då får båda jonerna fullt yttersta skal, ädelgasstruktur.',
          'Metaller blir positiva joner och icke-metaller negativa. Gruppen i periodiska systemet visar laddningen.',
          'Enkla negativa joner slutar på -⁠id, som kloridjon. Sammansatta joner består av flera atomer, och många slutar på -⁠at.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
