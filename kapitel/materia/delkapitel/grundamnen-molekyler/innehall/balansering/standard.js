/* 📘 STANDARD – ur doc/leveranser/grundamnen-molekyler/Kap1-D3-D-Balansering-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Atomerna måste räknas före och efter pilen' },
        { typ: 'text', text: 'Vid en kemisk reaktion sätts atomerna ihop på nya sätt. En reaktionsformel måste därför visa lika många atomer av varje atomslag före pilen som efter den. Genom att räkna atomerna kan vi kontrollera att formeln stämmer.' },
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
        { typ: 'rubrik', text: 'Samma reaktion kan skrivas med ord och formler' },
        { typ: 'text', text: 'När kol brinner i syrgas kan reaktionen skrivas med ord.' },
        { typ: 'text', text: '\\[\\text{kol} + \\text{syrgas} \\rightarrow \\text{koldioxid}\\]' },
        { typ: 'text', text: 'Samma reaktion kan skrivas med kemiska beteckningar och formler. Vi ersätter kol med C, syrgas med \\(\\ce{O2}\\) och koldioxid med \\(\\ce{CO2}\\)⁠.' },
        { typ: 'text', text: '\\[\\ce{C + O2 -> CO2}\\]' },
        { typ: 'text', text: 'Plustecknet betyder fortfarande ”och”, och pilen betyder ”reagerar och bildar”. Utgångsämnena står till vänster om pilen och produkten står till höger.' },
        { typ: 'rubrik', text: 'Vi räknar ett atomslag i taget' },
        { typ: 'text', text: 'Vi kontrollerar ett atomslag i taget. Före pilen står C för en kolatom. Efter pilen innehåller \\(\\ce{CO2}\\) också en kolatom. Före pilen innehåller \\(\\ce{O2}\\) två syreatomer. Efter pilen visar den lilla tvåan i \\(\\ce{CO2}\\) att det också finns två syreatomer där. Antalet stämmer alltså för båda atomslagen. Det följer materiaprincipen, som säger att inga atomer försvinner eller bildas vid en kemisk reaktion.' },
        // [BILD D1: från ord till formel, med atomerna under formeln]
        { typ: 'figur', namn: 'bild', bild: 'img/m3-d1.svg', bredd: 440, hojd: 168, beskrivning: 'Reaktionen kol plus syrgas ger koldioxid, skriven med ord, med formlerna C plus O₂ ger CO₂, och som atomer. Före och efter finns en kolatom och två syreatomer.', bildtext: 'Samma reaktion med ord, med formler och med atomer. Lika många atomer av varje slag finns före och efter pilen.' }
      ]
    },
    {
      id: 'balansera', titel: 'En reaktionsformel balanseras med koefficienter',
      block: [
        { typ: 'rubrik', text: 'Väte och syre bildar vatten' },
        { typ: 'text', text: 'Vi börjar med att skriva formlerna för vätgas, syrgas och vatten på rätt sida om pilen.' },
        { typ: 'text', text: '\\[\\ce{H2 + O2 -> H2O}\\]' },
        { typ: 'text', text: 'Före pilen finns två väteatomer och två syreatomer. Efter pilen finns två väteatomer men bara en syreatom. Formeln stämmer därför inte med materiaprincipen. De små, nedsänkta siffrorna måste stå kvar eftersom de visar vilket ämne formeln beskriver. Om vi ändrar \\(\\ce{H2O}\\) till \\(\\ce{H2O2}\\) får vi formeln för väteperoxid, som är ett annat ämne.' },
        { typ: 'text', text: 'För att *balansera|balansera* en reaktionsformel ändrar vi antalet partiklar genom att skriva tal framför formlerna. De talen kallas *koefficienter|koefficient*. En koefficient gäller hela formeln. När det står 2 framför \\(\\ce{H2O}\\) betyder det två vattenmolekyler. Varje vattenmolekyl har två väteatomer och en syreatom. Två vattenmolekyler innehåller därför sammanlagt 2 · 2 = 4 väteatomer och 2 · 1 = 2 syreatomer.' },
        { typ: 'text', text: 'Nu stämmer antalet syreatomer, men vätet behöver också balanseras. Före pilen finns hittills bara två väteatomer. Vi sätter 2 framför \\(\\ce{H2}\\)⁠, så att två vätgasmolekyler ger 2 · 2 = 4 väteatomer.' },
        { typ: 'text', text: '\\[\\ce{2 H2 + O2 -> 2 H2O}\\]' },
        { typ: 'text', text: 'Vid slutkontrollen finns fyra väteatomer och två syreatomer på båda sidor om pilen.' },
        // [BILD D2: så balanseras väte + syre → vatten, numrerade steg]
        { typ: 'figur', namn: 'bild', bild: 'img/m3-d2.svg', bredd: 440, hojd: 214, beskrivning: 'Tre rader. 1: H₂ plus O₂ ger H₂O, syret stämmer inte. 2: två H₂O, nu stämmer syret men inte vätet. 3: två H₂ plus O₂ ger två H₂O, fyra väteatomer och två syreatomer på båda sidor.', bildtext: 'Koefficienterna läggs till en i taget tills varje atomslag har lika många atomer på båda sidor. De små siffrorna ändras aldrig.' },
        { typ: 'rubrik', text: 'Metan brinner' },
        { typ: 'text', text: 'När metan brinner i syrgas bildas koldioxid och vatten. Vi börjar med en metanmolekyl, \\(\\ce{CH4}\\)⁠. Den innehåller en kolatom, så det behövs en koldioxidmolekyl för att antalet kolatomer ska stämma. Metanmolekylen innehåller också fyra väteatomer. För att få fyra väteatomer efter pilen sätter vi 2 framför \\(\\ce{H2O}\\)⁠, eftersom varje vattenmolekyl innehåller två.' },
        { typ: 'text', text: 'Efter pilen finns nu två syreatomer i koldioxiden och sammanlagt två i vattenmolekylerna. Det blir 2 + 2 = 4 syreatomer. Före pilen behövs därför två syrgasmolekyler, som tillsammans innehåller 2 · 2 = 4 syreatomer.' },
        { typ: 'text', text: '\\[\\ce{CH4 + 2 O2 -> CO2 + 2 H2O}\\]' },
        { typ: 'text', text: 'Kontrollen visar en kolatom, fyra väteatomer och fyra syreatomer på varje sida. Att balansera kallas också att *stämma av* formeln. När det inte står någon koefficient framför en formel betyder det en.' }
      ]
    },
    {
      id: 'formelmassa', titel: 'Formelmassan visar att massan är densamma före och efter',
      block: [
        { typ: 'rubrik', text: 'Formelmassan är summan av atommassorna' },
        { typ: 'text', text: '*Formelmassan|formelmassa* får vi genom att lägga ihop massorna för alla atomer i en kemisk formel. Här använder vi de avrundade atommassorna 1 u för väte, 12 u för kol och 16 u för syre.' },
        { typ: 'text', text: 'En vattenmolekyl innehåller två väteatomer och en syreatom. Formelmassan för \\(\\ce{H2O}\\) blir därför 1 + 1 + 16 = 18 u. För \\(\\ce{CO2}\\) blir den 12 + 16 + 16 = 44 u. För \\(\\ce{O2}\\) blir den 16 + 16 = 32 u.' },
        { typ: 'rubrik', text: 'Massan före är lika stor som massan efter' },
        { typ: 'text', text: 'Vi använder den balanserade formeln för bildning av vatten för att jämföra massan före och efter reaktionen.' },
        { typ: 'text', text: '\\[\\ce{2 H2 + O2 -> 2 H2O}\\]' },
        { typ: 'text', text: 'Varje vätgasmolekyl har massan 1 + 1 = 2 u. Före pilen finns två vätgasmolekyler och en syrgasmolekyl. Deras sammanlagda massa är 2 · 2 + 32 = 36 u. Efter pilen finns två vattenmolekyler med den sammanlagda massan 2 · 18 = 36 u.' },
        // [BILD D3: massan före och efter är lika, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m3-d3.svg', bredd: 440, hojd: 196, beskrivning: 'En balansvåg i jämvikt. Till vänster två vätgasmolekyler och en syrgasmolekyl, 36 u. Till höger två vattenmolekyler, 36 u.', bildtext: 'Massan före och efter reaktionen är lika stor, eftersom det är samma atomer. Det är materiaprincipen uttryckt i siffror.' },
        { typ: 'text', text: 'Det är materiaprincipen uttryckt i siffror. När formeln är balanserad finns samma antal atomer av varje atomslag på båda sidor. Därför är den sammanlagda massan lika stor före och efter reaktionen.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En reaktionsformel kan skrivas med kemiska formler i stället för med ord. Varje ämne byts mot sin formel.',
          'En balanserad formel har lika många atomer av varje atomslag på båda sidor om pilen. Man balanserar med koefficienter framför formlerna, aldrig genom att ändra de små siffrorna.',
          'När väte och syre bildar vatten behövs koefficienten 2 framför både vätgasen och vattnet. När metan brinner behövs 2 framför både syrgasen och vattnet.',
          'Formelmassan är summan av atommassorna: \\(\\ce{H2O}\\) är 18 u. När formeln är balanserad är massan lika stor före och efter.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
