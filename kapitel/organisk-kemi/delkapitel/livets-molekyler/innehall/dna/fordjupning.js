/* 📕 FÖRDJUPNING – ur doc/leveranser/livets-molekyler/Kap2-D6-E-DNA-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Kemin bakom koden' },
        { typ: 'text', text: 'Standardtexten säger att baserna hålls ihop av svaga bindningar och att A alltid sitter mot T och C mot G. Här ser vi vilka bindningarna är och varför baserna passar ihop just så, hur DNA:s form upptäcktes, vad som händer när en kopia blir fel, och hur kunskapen om DNA används i samhället.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'att baserna hålls ihop av *vätebindningar|vätebindning*, två mellan A och T och tre mellan C och G',
          'hur DNA:s form upptäcktes',
          'vad en *mutation* är',
          'hur kunskapen om DNA påverkar människors levnadsvillkor'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'basparning', titel: 'Vätebindningar håller ihop baserna',
      block: [
        { typ: 'rubrik', text: 'Två eller tre vätebindningar' },
        { typ: 'text', text: 'De svaga bindningarna mellan baserna är *vätebindningar|vätebindning*, samma slags bindning som håller ihop cellulosans kedjor och proteinernas spiraler. Mellan A och T bildas två vätebindningar, och mellan C och G bildas tre. Ett C–G-par håller därför ihop lite starkare än ett A–T-par.' },
        { typ: 'rubrik', text: 'En stor och en liten bas' },
        { typ: 'text', text: 'Två av baserna, A och G, är stora och består av två ringar. De andra två, T och C, är mindre och har en ring. Varje par består av en stor och en liten bas. Därför har stegen samma bredd hela vägen. Att A inte kan sitta mot C beror på att deras väteatomer och syre- och kväveatomer inte hamnar mitt emot varandra. Då kan inga vätebindningar bildas. Basparningen är alltså ingen regel som någon har bestämt. Den följer av basernas form.' },
        // [BILD K6: ny k6-e6, Baspar och vätebindningar. Förebild SK s. 180. Modell av två baspar under varandra, mellan två streckade ryggrader. Övre paret A–T: A ritad som en dubbelring, T som en enkel ring, två streckade linjer mellan dem. Nedre paret C–G: C som en enkel ring, G som en dubbelring, tre streckade linjer mellan dem. Alt: ”Två baspar. Mellan A och T finns två streckade vätebindningar, mellan C och G tre. A och G är dubbelringar, T och C enkelringar.” Bildtext Fördjupning: ”A–T har två vätebindningar, C–G tre. Varje par är en stor och en liten bas.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-e6.svg', bredd: 414, hojd: 284, beskrivning: 'Två baspar. Mellan A och T finns två streckade vätebindningar, mellan C och G tre. A och G är dubbelringar, T och C enkelringar.', bildtext: 'A–T har två vätebindningar, C–G tre. Varje par är en stor och en liten bas.' }
      ]
    },
    {
      id: 'upptackt', titel: 'DNA:s form upptäcktes 1953',
      block: [
        { typ: 'rubrik', text: 'Tre ledtrådar' },
        { typ: 'text', text: 'Redan på 1800-talet visste forskare att cellkärnan innehåller ett ämne med fosfor. Omkring 1950 mätte biokemisten Erwin Chargaff hur mycket av varje bas DNA från olika organismer innehöll. Han fann att det alltid finns lika mycket A som T och lika mycket C som G. År 1952 tog Rosalind Franklin och hennes medarbetare en röntgenbild av DNA. Mönstret i bilden visade att molekylen måste vara en spiral.' },
        { typ: 'rubrik', text: 'Modellen' },
        { typ: 'text', text: 'James Watson och Francis Crick byggde 1953 en modell som stämde med alla ledtrådarna: två kedjor i en dubbelspiral, med baserna i par inuti. Chargaffs regel förklarades av basparningen. I sin artikel påpekade de också att basparningen genast antydde hur DNA kunde kopieras. Watson, Crick och Maurice Wilkins fick nobelpriset 1962. Franklin hade dött 1958, och nobelpriset delas inte ut till den som har dött.' }
      ]
    },
    {
      id: 'mutation', titel: 'Ibland blir kopian fel',
      block: [
        { typ: 'rubrik', text: 'En bas byts ut' },
        { typ: 'text', text: 'Varje gång en cell delar sig ska flera miljarder baspar kopieras. Det går nästan alltid rätt, men ibland sätts fel nukleotid in. Baserna kan också förändras kemiskt, till exempel av UV-ljus i solljuset eller av vissa ämnen i tobaksrök. En förändring i ordningen på baserna kallas *mutation*.' },
        { typ: 'rubrik', text: 'Enzymer reparerar' },
        { typ: 'text', text: 'Cellerna har enzymer som kontrollerar kopian och reparerar de flesta fel. Det som blir kvar kan ändra en aminosyra i ett protein. Ofta märks det inte, men ibland fungerar proteinet sämre. Mutationer är också förklaringen till att det finns variation mellan människor och mellan arter. Mer om det läser du i biologin.' }
      ]
    },
    {
      id: 'levnadsvillkor', titel: 'Kunskapen om DNA förändrar levnadsvillkoren',
      block: [
        { typ: 'rubrik', text: 'Möjligheter' },
        { typ: 'text', text: 'Ingen människa har samma ordning på baserna som någon annan, utom enäggstvillingar. Därför kan polisen jämföra DNA från ett hårstrå eller en droppe blod på en brottsplats med DNA från en misstänkt. Samma teknik kan visa släktskap. Sedan 1980-talet tillverkas insulin till personer med diabetes av bakterier som har fått människans gen för insulin. Bakterierna bygger då människans protein, på samma sätt som industrin får enzymer från bakterier.' },
        { typ: 'rubrik', text: 'Risker och frågor' },
        { typ: 'text', text: 'Kunskapen väcker också frågor. Ett DNA-prov innehåller information om en person och om dennes släktingar. Det gör det viktigt vem som får ta prover, vem som får spara dem och vem som får läsa dem. Ett samhälle behöver regler för det, och regler som är bra för den enskilda människan är inte alltid desamma som de som är bra för polisen eller för forskningen.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att baserna hålls ihop av svaga bindningar, att A sitter mot T och C mot G, och att basparningen gör kopiorna lika. Det stämmer. Fördjupningen visar att bindningarna är vätebindningar, att parningen följer av basernas form och storlek, att kopieringen ibland blir fel, och att kunskapen om DNA både ger nya möjligheter och väcker nya frågor.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Baserna hålls ihop av vätebindningar: två mellan A och T, tre mellan C och G. Varje par är en stor och en liten bas.',
          'Chargaffs mätningar och Rosalind Franklins röntgenbild ledde till Watsons och Cricks modell av dubbelspiralen 1953.',
          'En mutation är en förändring i ordningen på baserna. Enzymer reparerar de flesta fel.',
          'DNA-analys används i polisarbete och för att visa släktskap. Bakterier med människans gen tillverkar insulin. Kunskapen väcker frågor om vem som får använda DNA-information.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
