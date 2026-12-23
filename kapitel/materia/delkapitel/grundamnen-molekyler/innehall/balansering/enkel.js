/* 📗 ENKEL – ur doc/leveranser/grundamnen-molekyler/Kap1-D3-D-Balansering-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Atomerna måste räknas före och efter pilen' },
        { typ: 'text', text: 'Du vet att inga atomer försvinner när ämnen reagerar. De byter bara plats. Det betyder att en reaktionsformel måste ha lika många atomer av varje sort på båda sidor om pilen. I den här texten lär du dig att skriva formlerna med kemiska tecken, och att räkna så att de stämmer.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur en reaktionsformel skrivs med kemiska formler',
          'hur man *balanserar|balansera* en reaktionsformel med *koefficienter|koefficient*',
          'vad *formelmassa* är och hur den visar att massan är densamma före och efter'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'formler', titel: 'Reaktionsformler kan skrivas med kemiska formler',
      block: [
        { typ: 'rubrik', text: 'Byt orden mot formler' },
        { typ: 'text', text: 'Du har redan skrivit reaktionsformler med ord. När kol brinner skrev vi:' },
        { typ: 'text', text: '\\[\\text{kol} + \\text{syrgas} \\rightarrow \\text{koldioxid}\\]' },
        { typ: 'text', text: 'Nu byter vi varje ord mot sin formel. Kol skrivs C. Syrgas skrivs \\(\\ce{O2}\\)⁠. Koldioxid skrivs \\(\\ce{CO2}\\)⁠. Då blir formeln:' },
        { typ: 'text', text: '\\[\\ce{C + O2 -> CO2}\\]' },
        { typ: 'text', text: 'Plus betyder fortfarande ”och”, och pilen betyder fortfarande ”reagerar och bildar”.' },
        { typ: 'rubrik', text: 'Räkna en sort i taget' },
        { typ: 'text', text: 'Nu kontrollerar vi att formeln stämmer. Börja med kolet. Före pilen finns en kolatom, C. Efter pilen finns en kolatom i \\(\\ce{CO2}\\)⁠. Det stämmer. Sedan syret. Före pilen har \\(\\ce{O2}\\) två syreatomer. Efter pilen har \\(\\ce{CO2}\\) också två syreatomer. Det stämmer också. Formeln följer materiaprincipen.' },
        // [BILD D1: från ord till formel, med atomerna under formeln]
        { typ: 'figur', namn: 'bild', bild: 'img/m3-d1.svg', bredd: 440, hojd: 168, beskrivning: 'Reaktionen kol plus syrgas ger koldioxid, skriven med ord, med formlerna C plus O₂ ger CO₂, och som atomer. Före och efter finns en kolatom och två syreatomer.', bildtext: 'Varje ord byts mot sin formel. Räkna atomerna: en kol och två syre på båda sidor.' }
      ]
    },
    {
      id: 'balansera', titel: 'En reaktionsformel balanseras med koefficienter',
      block: [
        { typ: 'rubrik', text: 'Ibland stämmer det inte' },
        { typ: 'text', text: 'När väte och syre reagerar bildas vatten. Om vi bara skriver formlerna ser det ut så här:' },
        { typ: 'text', text: '\\[\\ce{H2 + O2 -> H2O}\\]' },
        { typ: 'text', text: 'Räkna syret. Före pilen finns två syreatomer. Efter pilen finns bara en. En syreatom har försvunnit, och det går ju inte. Formeln måste rättas.' },
        { typ: 'rubrik', text: 'Ändra aldrig de små siffrorna' },
        { typ: 'text', text: 'Det kan vara frestande att ändra \\(\\ce{H2O}\\) till \\(\\ce{H2O2}\\)⁠. Men då blir det ett annat ämne. \\(\\ce{H2O2}\\) är väteperoxid, inte vatten. De små siffrorna bestämmer vilket ämne det är, och de får aldrig ändras.' },
        { typ: 'rubrik', text: 'Skriv stora siffror framför' },
        { typ: 'text', text: 'I stället skriver man en stor siffra framför formeln. Den kallas *koefficient|koefficient*, och den talar om hur många molekyler det är. 2 \\(\\ce{H2O}\\) betyder två vattenmolekyler. Att rätta formeln på det sättet kallas att *balansera|balansera* den.' },
        { typ: 'rubrik', text: 'Balansera steg för steg' },
        { typ: 'text', text: 'Följ stegen.' },
        { typ: 'numrerad', punkter: [
          'Syret stämmer inte. Sätt 2 framför \\(\\ce{H2O}\\)⁠. Nu finns två vattenmolekyler, med två syreatomer och fyra väteatomer.',
          'Nu stämmer syret, men inte vätet. Före pilen finns bara två väteatomer. Sätt 2 framför \\(\\ce{H2}\\)⁠.',
          'Räkna igen. Fyra väteatomer och två syreatomer på båda sidor. Formeln är balanserad.'
        ] },
        { typ: 'text', text: '\\[\\ce{2 H2 + O2 -> 2 H2O}\\]' },
        // [BILD D2: så balanseras väte + syre → vatten, numrerade steg]
        { typ: 'figur', namn: 'bild', bild: 'img/m3-d2.svg', bredd: 440, hojd: 214, beskrivning: 'Tre rader. 1: H₂ plus O₂ ger H₂O, syret stämmer inte. 2: två H₂O, nu stämmer syret men inte vätet. 3: två H₂ plus O₂ ger två H₂O, fyra väteatomer och två syreatomer på båda sidor.', bildtext: 'Först stämmer inte syret. Sedan stämmer inte vätet. I sista raden stämmer båda.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: balansera med stora siffror framför, ändra aldrig de små.' },
        { typ: 'rubrik', text: 'När metan brinner' },
        { typ: 'text', text: 'Metan, \\(\\ce{CH4}\\)⁠, brinner och bildar koldioxid och vatten. Börja med kolet: en kolatom i \\(\\ce{CH4}\\)⁠, alltså en \\(\\ce{CO2}\\) efter pilen. Sedan vätet: fyra väteatomer i \\(\\ce{CH4}\\)⁠. Varje \\(\\ce{H2O}\\) har två, så det behövs 2 \\(\\ce{H2O}\\)⁠. Sist syret: efter pilen finns två syreatomer i \\(\\ce{CO2}\\) och två i de två vattenmolekylerna, alltså fyra. Före pilen behövs då 2 \\(\\ce{O2}\\)⁠. Resultatet blir:' },
        { typ: 'text', text: '\\[\\ce{CH4 + 2 O2 -> CO2 + 2 H2O}\\]' },
        { typ: 'text', text: 'Om det inte står någon siffra framför en formel betyder det en molekyl.' }
      ]
    },
    {
      id: 'formelmassa', titel: 'Formelmassan visar att massan är densamma före och efter',
      block: [
        { typ: 'rubrik', text: 'Lägg ihop atomernas massor' },
        { typ: 'text', text: '*Formelmassan|formelmassa* är en molekyls massa. Man får den genom att lägga ihop massan för alla atomer i formeln. Vi räknar med hela tal: väte har massan 1 u, kol 12 u och syre 16 u.' },
        { typ: 'rubrik', text: 'Tre exempel' },
        { typ: 'text', text: 'Vatten, \\(\\ce{H2O}\\)⁠, har två väteatomer och en syreatom: 1 + 1 + 16 = 18 u. Koldioxid, \\(\\ce{CO2}\\)⁠, har en kolatom och två syreatomer: 12 + 16 + 16 = 44 u. Syrgas, \\(\\ce{O2}\\)⁠, har två syreatomer: 16 + 16 = 32 u.' },
        { typ: 'rubrik', text: 'Räkna massan före och efter' },
        { typ: 'text', text: 'Ta formeln för vatten igen:' },
        { typ: 'text', text: '\\[\\ce{2 H2 + O2 -> 2 H2O}\\]' },
        { typ: 'text', text: 'Före pilen finns två vätgasmolekyler, med massan 2 u var, och en syrgasmolekyl på 32 u. Det blir 2 + 2 + 32 = 36 u. Efter pilen finns två vattenmolekyler på 18 u var. Det blir 18 + 18 = 36 u. Massan är exakt lika stor.' },
        // [BILD D3: massan före och efter är lika, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m3-d3.svg', bredd: 440, hojd: 196, beskrivning: 'En balansvåg i jämvikt. Till vänster två vätgasmolekyler och en syrgasmolekyl, 36 u. Till höger två vattenmolekyler, 36 u.', bildtext: 'Vågen står i balans: 36 u före och 36 u efter.' },
        { typ: 'rubrik', text: 'Det är materiaprincipen i siffror' },
        { typ: 'text', text: 'Massan blir lika stor eftersom det är samma atomer före och efter. De har bara bytt plats. En balanserad formel visar alltså materiaprincipen med siffror.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En reaktionsformel kan skrivas med formler i stället för ord. Varje ord byts mot sin formel.',
          'En balanserad formel har lika många atomer av varje sort på båda sidor. Skriv stora siffror framför, ändra aldrig de små.',
          'Vid väte och syre sätter man 2 framför vätgasen och vattnet. När metan brinner sätter man 2 framför syrgasen och vattnet.',
          'Formelmassan är atomernas massor tillsammans. Vatten har formelmassan 18 u. Massan är lika stor före och efter.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
