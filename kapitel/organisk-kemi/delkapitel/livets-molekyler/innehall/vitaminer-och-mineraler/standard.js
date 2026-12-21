/* 📘 STANDARD – ur doc/leveranser/livets-molekyler/Kap2-D6-F-Vitaminer-och-mineraler-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Små mängder som kroppen inte klarar sig utan' },
        { typ: 'text', text: 'Kolhydrater, fetter och proteiner äter vi i stora mängder. Vitaminer och mineralämnen behöver vi bara i små mängder, ofta bara några milligram om dagen. Ändå klarar sig kroppen inte utan dem. Vitaminerna är organiska molekyler av många olika slag, medan mineralämnena är grundämnen. Här ser du vad som skiljer dem åt, vad de gör, och hur vissa molekyler skyddar kroppen mot andra, mycket reaktiva molekyler.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad *vitaminer|vitamin* är, vilka de 13 vitaminerna är och exempel på vad de gör',
          'vad som skiljer *fettlösliga|fettlösligt vitamin* och *vattenlösliga vitaminer|vattenlösligt vitamin*',
          'vad *fria radikaler|fri radikal* och *antioxidanter|antioxidant* är',
          'vad *mineralämnen|mineralämne* är, vad de gör i kroppen och hur växterna använder dem'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'vitaminer', titel: 'Vitaminer är organiska ämnen som kroppen behöver',
      block: [
        { typ: 'rubrik', text: 'Vitaminerna har ingen gemensam struktur' },
        { typ: 'text', text: 'Vitaminer är organiska ämnen, alltså kolföreningar. Men till skillnad från kolhydrater, fetter och proteiner bildar de ingen kemisk familj. Deras molekyler ser helt olika ut, och de har ingen gemensam funktionell grupp. Det som gör ett ämne till ett vitamin är att kroppen behöver det i små mängder och inte kan tillverka tillräckligt av det själv. Vitaminerna måste därför finnas i maten.' },
        { typ: 'rubrik', text: 'Det finns 13 vitaminer' },
        { typ: 'text', text: 'Människan behöver 13 vitaminer. De delas in efter om de löser sig i fett eller i vatten. Fyra är fettlösliga: A, D, E och K. Nio är vattenlösliga: C-vitamin och åtta olika B-vitaminer. Vitaminerna har olika uppgifter. Några exempel:' },
        { typ: 'punkter', punkter: [
          'A-vitamin behövs för synen, särskilt i svagt ljus.',
          'D-vitamin behövs för att kroppen ska kunna ta upp kalcium till skelettet.',
          'E-vitamin skyddar fettsyrorna i kroppen från att brytas ner.',
          'K-vitamin behövs för att blodet ska kunna levra sig när du får ett sår.',
          'C-vitamin behövs för att bygga kollagen, proteinet som gör hud och senor starka, och för att ta upp järn ur maten.',
          'B-vitaminerna hjälper många av kroppens enzymer att fungera.'
        ] },
        // [BILD K1: ny k6-f1, De 13 vitaminerna. Tabell i två kolumner, rubrikerna ”fettlösliga” och ”vattenlösliga”. Fettlösliga: A (syn), D (skelett), E (skyddar fettsyror), K (blodets levring). Vattenlösliga: C (bindväv, järnupptag) och B-vitaminerna B1, B2, B3, B5, B6, B7, B9 och B12, samlade i en ruta märkt ”hjälper enzymerna”. Ingen ikon eller bild. Alt: ”En tabell med de fyra fettlösliga vitaminerna A, D, E och K och de nio vattenlösliga, C och åtta B-vitaminer, med vad de gör.” Bildtext Standard: ”Fyra fettlösliga och nio vattenlösliga vitaminer.” Bildtext Enkel: ”13 vitaminer: 4 löser sig i fett och 9 i vatten.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-f1.svg', bredd: 640, hojd: 228, beskrivning: 'En tabell med de fyra fettlösliga vitaminerna A, D, E och K och de nio vattenlösliga, C och åtta B-vitaminer, med vad de gör.', bildtext: 'Fyra fettlösliga och nio vattenlösliga vitaminer.' },
        { typ: 'rubrik', text: 'Lösligheten avgör hur kroppen hanterar vitaminet' },
        { typ: 'text', text: 'Om ett vitamin löser sig i fett eller i vatten beror på molekylen. I texten om lösningar i Materia läste du att lika löser lika. Fettlösliga vitaminer har stora opolära delar som liknar kolväten. Vattenlösliga vitaminer har många polära grupper, till exempel OH-grupper, som dras till vattenmolekylerna. Det är samma dragkamp som hos alkoholerna.' },
        { typ: 'text', text: 'Lösligheten avgör vad som händer i kroppen. Fettlösliga vitaminer följer med fettet i maten och lagras i levern och i fettvävnaden. Kroppen kan därför bygga upp förråd av dem. Vattenlösliga vitaminer löser sig i kroppens vätskor, och det som blir över lämnar kroppen med urinen. Därför behöver vi få i oss dem oftare.' },
        { typ: 'rubrik', text: 'Värme kan bryta ner vitaminer' },
        { typ: 'text', text: 'Vitaminer är organiska molekyler, och en del av dem bryts ner vid upphettning. C-vitamin är särskilt känsligt. När grönsaker kokas bryts en del av C-vitaminet ner, och en del löser sig i kokvattnet. Mineralämnen påverkas inte på samma sätt, eftersom ett grundämne inte kan brytas ner.' }
      ]
    },
    {
      id: 'antioxidanter', titel: 'Antioxidanter skyddar mot fria radikaler',
      block: [
        { typ: 'rubrik', text: 'Fria radikaler är mycket reaktiva' },
        { typ: 'text', text: 'I kroppen bildas hela tiden små mängder molekyler som är mycket reaktiva. De kallas fria radikaler. De bildas bland annat vid cellandningen, och mer bildas av UV-ljus och tobaksrök. En fri radikal reagerar med nästan vilken molekyl den möter. Den kan skada fettsyror, proteiner och DNA. När den reagerar kan en ny radikal bildas, som i sin tur reagerar vidare.' },
        { typ: 'rubrik', text: 'Antioxidanter reagerar med radikalerna först' },
        { typ: 'text', text: 'En antioxidant är ett ämne som reagerar med de fria radikalerna innan de hinner skada andra molekyler. C-vitamin och E-vitamin är antioxidanter. C-vitaminet verkar i kroppens vätskor, och E-vitaminet verkar i fettet, där det skyddar fettsyrorna. Mineralämnet selen ingår i ett enzym som oskadliggör radikaler. Kroppen har alltså flera sätt att skydda sig.' },
        { typ: 'text', text: 'Antioxidanter används också i mat. I texten om fetter läste du att fett härsknar när syre reagerar med fettsyrorna. Tillsatser som askorbinsyra, alltså C-vitamin (E 300), och E-vitamin (E 306) gör att fett och andra livsmedel håller längre.' },
        // [BILD K2: ny k6-f2, Radikal och antioxidant. Modell i två rader. Övre raden: en liten radikal (en kula med en stjärna) som träffar en fettsyrekedja, och kedjan går av. Nedre raden: samma radikal möter först en antioxidantmolekyl (märkt ”antioxidant”), och båda blir oskadliga (stjärnan borta). Fettsyrekedjan bredvid är hel. Alt: ”Två händelser. Överst träffar en fri radikal en fettsyra, som går sönder. Nederst reagerar radikalen med en antioxidant först, och fettsyran förblir hel.” Bildtext Standard: ”Antioxidanten reagerar med radikalen först och skyddar andra molekyler.” Bildtext Enkel: ”Antioxidanten tar smällen.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-f2.svg', bredd: 680, hojd: 273, beskrivning: 'Två händelser. Överst träffar en fri radikal en fettsyra, som går sönder. Nederst reagerar radikalen med en antioxidant först, och fettsyran förblir hel.', bildtext: 'Antioxidanten reagerar med radikalen först och skyddar andra molekyler.' }
      ]
    },
    {
      id: 'mineraler', titel: 'Mineralämnen är grundämnen som kroppen behöver',
      block: [
        { typ: 'rubrik', text: 'Mineralämnena är inte organiska' },
        { typ: 'text', text: '*Mineralämnen|mineralämne* är grundämnen som kroppen behöver, till exempel kalcium, järn, natrium, kalium, magnesium, zink och jod. De är inte organiska molekyler och har inga kolkedjor. I kroppen finns många av dem som joner, som du läste om i Materia: natrium som \\(\\ce{Na+}\\)⁠, kalium som \\(\\ce{K+}\\) och kalcium som \\(\\ce{Ca^2+}\\)⁠. Mineralämnen som kroppen bara behöver mycket små mängder av, som zink och jod, kallas ibland spårämnen.' },
        { typ: 'rubrik', text: 'Mineralämnena har många uppgifter' },
        { typ: 'punkter', punkter: [
          'Kalcium bygger upp skelettet och tänderna.',
          'Järn sitter i hemoglobinet, som bär syre i blodet.',
          'Natrium och kalium behövs för att nerverna ska kunna skicka signaler, och för kroppens vätskebalans.',
          'Magnesium och zink behövs för att många enzymer ska fungera.',
          'Jod behövs för ett hormon som styr hur snabbt kroppens celler arbetar.'
        ] },
        { typ: 'rubrik', text: 'Ett grundämne kan inte brytas ner' },
        { typ: 'text', text: 'En stärkelsemolekyl kan delas till glukos, och ett protein kan delas till aminosyror. Men en järnatom kan inte brytas ner till något annat och fortfarande vara järn. Järnet kan finnas som jon och vara bundet i olika molekyler, men det är alltid järn. Det är materiaprincipen igen: kemiska reaktioner flyttar atomer mellan föreningar, men förvandlar aldrig ett grundämne till ett annat. Därför måste kroppen få mineralämnena från maten.' },
        { typ: 'rubrik', text: 'Växterna tar upp mineralämnen ur jorden' },
        { typ: 'text', text: 'Växterna behöver också mineralämnen. De tar upp dem som joner, lösta i vattnet som rötterna suger upp. Kväve tas upp som nitratjoner och behövs för att bygga aminosyror, och därmed proteiner, och DNA. Fosfor tas upp som fosfatjoner och behövs bland annat till DNA. Magnesium sitter i mitten av klorofyllet, det gröna ämnet som fångar ljuset i fotosyntesen. Kalium behövs för vattenbalansen i växten. När en åker skördas försvinner mineralämnena med grödan. Därför gödslar man, och om gödslingens följder för miljön läser du i kapitlet om hållbar utveckling.' },
        // [BILD K3: ny k6-f3, Växten tar upp joner. Förebild SK s. 188–189. Modell. En växt med rötter i jord. I jorden små symboler för nitratjoner (NO₃⁻), fosfatjoner (PO₄³⁻), kaliumjoner (K⁺) och magnesiumjoner (Mg²⁺), med pilar in i roten. Från stjälken pilar till rutor med text: ”kväve → proteiner och DNA”, ”fosfor → DNA”, ”magnesium → klorofyll”, ”kalium → vattenbalans”. Alt: ”En växt tar upp nitrat-, fosfat-, kalium- och magnesiumjoner genom rötterna. Kvävet används till proteiner och DNA, fosforn till DNA, magnesiumet till klorofyll och kaliumet till vattenbalansen.” Bildtext Standard: ”Växten tar upp mineralämnena som joner genom rötterna.” Bildtext Enkel: ”Rötterna suger upp joner ur jorden.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-f3.svg', bredd: 680, hojd: 387, beskrivning: 'En växt tar upp nitrat-, fosfat-, kalium- och magnesiumjoner genom rötterna. Kvävet används till proteiner och DNA, fosforn till DNA, magnesiumet till klorofyll och kaliumet till vattenbalansen.', bildtext: 'Växten tar upp mineralämnena som joner genom rötterna.' },
        { typ: 'rubrik', text: 'Två sorters ämnen i livets kemi' },
        { typ: 'text', text: 'Delkapitlet har visat att mycket olika ämnen kan förstås med samma kemiska idéer. Kolhydrater byggs av sockerenheter med glykosidbindningar. Fetter är glycerol och fettsyror med esterbindningar. Proteiner byggs av aminosyror med peptidbindningar, och DNA av nukleotider. Vitaminerna är organiska molekyler av många slag. Alla dessa är molekyler som kan byggas upp och brytas ner. Mineralämnena är annorlunda. Där behöver kroppen själva grundämnet. Livets kemi handlar alltså både om stora molekyler som hela tiden byggs och bryts, och om enskilda atomer och joner som måste finnas på rätt plats.' },
        // [BILD K4: befintlig k6-m12, Livets ämnen i jämförelse. Ändras: tabellen får en rad till, ”DNA: nukleotider, polymer”, mellan proteiner och vitaminer. Rubriken ”fem grupper av näringsämnen” → ”livets ämnen”. Alt ändras: ”En tabell med sex grupper av ämnen. Kolhydrater, fetter, proteiner och DNA byggs av enheter. Vitaminer varierar. Mineralämnen är enskilda atomer och joner utan kol.” Bildtext Standard: ”Stora molekyler som byggs och bryts, och grundämnen som bara måste finnas.” Bildtext Enkel: ”Mineralämnena är de enda som inte är molekyler med kol.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-m12.svg', bredd: 680, hojd: 365, beskrivning: 'En tabell med sex grupper av ämnen. Kolhydrater, fetter, proteiner och DNA byggs av enheter. Vitaminer varierar. Mineralämnen är enskilda atomer och joner utan kol.', bildtext: 'Stora molekyler som byggs och bryts, och grundämnen som bara måste finnas.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Vitaminer är organiska ämnen som kroppen behöver i små mängder och inte kan tillverka tillräckligt av själv. De har ingen gemensam struktur.',
          'Det finns 13 vitaminer. A, D, E och K är fettlösliga och kan lagras i kroppen. C och de åtta B-vitaminerna är vattenlösliga, och överskottet lämnar kroppen med urinen.',
          'Fria radikaler är mycket reaktiva molekyler som kan skada fettsyror, proteiner och DNA. Antioxidanter som C- och E-vitamin reagerar med dem först.',
          'Mineralämnen är grundämnen som kroppen behöver, ofta som joner. Kalcium bygger skelettet, och järn sitter i hemoglobinet.',
          'Växterna tar upp mineralämnen som joner genom rötterna, till exempel kväve till proteiner och fosfor till DNA.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
