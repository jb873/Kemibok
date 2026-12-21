/* 📗 ENKEL – ur doc/leveranser/livets-molekyler/Kap2-D6-F-Vitaminer-och-mineraler-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Små mängder som kroppen inte klarar sig utan' },
        { typ: 'text', text: 'Kolhydrater, fett och proteiner äter vi mycket av. Vitaminer och mineralämnen behöver vi bara lite av, ibland bara några tusendels gram om dagen. Men utan dem fungerar inte kroppen. Vitaminer är molekyler med kol. Mineralämnen är grundämnen.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad *vitaminer|vitamin* är, och vad några av dem gör',
          'skillnaden mellan *fettlösliga|fettlösligt vitamin* och *vattenlösliga vitaminer|vattenlösligt vitamin*',
          'vad *fria radikaler|fri radikal* och *antioxidanter|antioxidant* är',
          'vad *mineralämnen|mineralämne* är, och hur växter och människor använder dem'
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
        { typ: 'rubrik', text: 'Vitaminerna är olika' },
        { typ: 'text', text: 'Vitaminer är organiska ämnen. De innehåller alltså kol. Men vitaminerna är inte en familj som kolhydraterna eller fetterna. Deras molekyler ser helt olika ut. Det som gör ett ämne till ett vitamin är att kroppen behöver det men inte kan göra tillräckligt av det själv. Därför måste vitaminerna finnas i maten.' },
        { typ: 'rubrik', text: 'Det finns 13 vitaminer' },
        { typ: 'text', text: 'Det finns 13 vitaminer. Fyra löser sig i fett: A, D, E och K. Nio löser sig i vatten: C-vitamin och åtta B-vitaminer. Här är vad några av dem gör:' },
        { typ: 'punkter', punkter: [
          'A-vitamin hjälper dig att se, särskilt när det är mörkt.',
          'D-vitamin hjälper kroppen att få in kalcium i skelettet.',
          'E-vitamin skyddar fettsyrorna i kroppen.',
          'K-vitamin gör att blodet kan stelna när du får ett sår.',
          'C-vitamin behövs för att bygga kollagen i hud och senor, och för att ta upp järn.',
          'B-vitaminerna hjälper kroppens enzymer.'
        ] },
        // [BILD K1: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-f1.svg', bredd: 640, hojd: 228, beskrivning: 'En tabell med de fyra fettlösliga vitaminerna A, D, E och K och de nio vattenlösliga, C och åtta B-vitaminer, med vad de gör.', bildtext: '13 vitaminer: 4 löser sig i fett och 9 i vatten.' },
        { typ: 'rubrik', text: 'Fett eller vatten' },
        { typ: 'text', text: 'Vitaminerna i fett har stora delar som liknar kolväten. Vitaminerna i vatten har många OH-grupper. Lika löser lika, som du läste i Materia. Det spelar roll i kroppen:' },
        { typ: 'punkter', punkter: [
          'Vitaminer som löser sig i fett kan sparas i levern och i fettet. Kroppen kan ha ett förråd.',
          'Vitaminer som löser sig i vatten följer med urinen ut om det finns för mycket. Därför behöver du äta dem ofta.'
        ] },
        { typ: 'rubrik', text: 'Värme kan förstöra vitaminer' },
        { typ: 'text', text: 'En del vitaminer går sönder när de värms. C-vitamin är extra känsligt. När du kokar grönsaker försvinner en del av C-vitaminet. En del bryts ner, och en del hamnar i kokvattnet. Mineralämnena förstörs inte av värme, eftersom ett grundämne inte kan brytas ner.' }
      ]
    },
    {
      id: 'antioxidanter', titel: 'Antioxidanter skyddar mot fria radikaler',
      block: [
        { typ: 'rubrik', text: 'Fria radikaler är farliga molekyler' },
        { typ: 'text', text: 'I kroppen bildas hela tiden några molekyler som är väldigt reaktiva. De kallas fria radikaler. De bildas till exempel i cellandningen. UV-ljus och tobaksrök gör att det bildas fler. En fri radikal reagerar med nästan allt den träffar. Den kan skada fettsyror, proteiner och DNA.' },
        { typ: 'rubrik', text: 'Antioxidanter tar smällen' },
        { typ: 'text', text: 'En antioxidant är ett ämne som reagerar med de fria radikalerna först. Då hinner radikalerna inte skada något annat. C-vitamin och E-vitamin är antioxidanter. C-vitamin skyddar i kroppens vätskor, och E-vitamin skyddar i fettet.' },
        { typ: 'text', text: 'Antioxidanter används också i mat. Du läste i texten om fetter att fett härsknar när syre reagerar med det. C-vitamin och E-vitamin tillsätts i mat för att den ska hålla längre. På förpackningen står de som E 300 och E 306.' },
        // [BILD K2: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-f2.svg', bredd: 680, hojd: 273, beskrivning: 'Två händelser. Överst träffar en fri radikal en fettsyra, som går sönder. Nederst reagerar radikalen med en antioxidant först, och fettsyran förblir hel.', bildtext: 'Antioxidanten tar smällen.' }
      ]
    },
    {
      id: 'mineraler', titel: 'Mineralämnen är grundämnen som kroppen behöver',
      block: [
        { typ: 'rubrik', text: 'Mineralämnena är grundämnen' },
        { typ: 'text', text: '*Mineralämnen|mineralämne* är grundämnen som kroppen behöver. Några exempel är kalcium, järn, natrium, kalium, magnesium, zink och jod. De är inte molekyler med kol. I kroppen finns många av dem som joner, som du läste om i Materia. Natrium finns till exempel som \\(\\ce{Na+}\\)⁠.' },
        { typ: 'rubrik', text: 'Det här gör mineralämnena' },
        { typ: 'punkter', punkter: [
          'Kalcium bygger skelettet och tänderna.',
          'Järn sitter i hemoglobinet, som bär syre i blodet.',
          'Natrium och kalium behövs för att nerverna ska fungera.',
          'Magnesium och zink hjälper enzymerna.',
          'Jod behövs för ett viktigt hormon.'
        ] },
        { typ: 'rubrik', text: 'Ett grundämne går inte att bryta ner' },
        { typ: 'text', text: 'Stärkelse kan delas upp i glukos. Proteiner kan delas upp i aminosyror. Men järn kan inte delas upp i något annat. Järn är alltid järn. Kemiska reaktioner kan flytta atomer, men de kan inte göra ett grundämne till ett annat. Därför måste mineralämnena komma från maten.' },
        { typ: 'rubrik', text: 'Växterna tar upp mineralämnen ur jorden' },
        { typ: 'text', text: 'Växter behöver också mineralämnen. Rötterna suger upp vatten, och i vattnet finns joner. Så får växten:' },
        { typ: 'punkter', punkter: [
          'kväve, som behövs till proteiner och DNA',
          'fosfor, som behövs till DNA',
          'magnesium, som sitter i klorofyllet',
          'kalium, som hjälper växten med vattnet'
        ] },
        { typ: 'text', text: 'När en åker skördas följer mineralämnena med grödan bort. Därför gödslar bönderna. Om det läser du i kapitlet om hållbar utveckling.' },
        // [BILD K3: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-f3.svg', bredd: 680, hojd: 387, beskrivning: 'En växt tar upp nitrat-, fosfat-, kalium- och magnesiumjoner genom rötterna. Kvävet används till proteiner och DNA, fosforn till DNA, magnesiumet till klorofyll och kaliumet till vattenbalansen.', bildtext: 'Rötterna suger upp joner ur jorden.' },
        { typ: 'rubrik', text: 'Två sorters ämnen' },
        { typ: 'text', text: 'Kolhydrater, fett, proteiner, DNA och vitaminer är molekyler som byggs upp och bryts ner. Mineralämnena är annorlunda. De är grundämnen som bara måste finnas på rätt plats i kroppen.' },
        // [BILD K4: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-m12.svg', bredd: 680, hojd: 365, beskrivning: 'En tabell med sex grupper av ämnen. Kolhydrater, fetter, proteiner och DNA byggs av enheter. Vitaminer varierar. Mineralämnen är enskilda atomer och joner utan kol.', bildtext: 'Mineralämnena är de enda som inte är molekyler med kol.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: vitaminer är molekyler med kol som kroppen behöver lite av. Det finns 13, och de löser sig antingen i fett eller i vatten. Mineralämnen är grundämnen som kroppen behöver, ofta som joner.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Vitaminer är ämnen med kol som kroppen behöver lite av och inte kan göra själv.',
          'Det finns 13 vitaminer. A, D, E och K löser sig i fett. C och åtta B-vitaminer löser sig i vatten.',
          'Fria radikaler är reaktiva molekyler som kan skada fettsyror, proteiner och DNA. Antioxidanter som C- och E-vitamin skyddar.',
          'Mineralämnen är grundämnen, som kalcium och järn. Kroppen behöver dem, ofta som joner.',
          'Växter tar upp mineralämnen som joner genom rötterna.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
