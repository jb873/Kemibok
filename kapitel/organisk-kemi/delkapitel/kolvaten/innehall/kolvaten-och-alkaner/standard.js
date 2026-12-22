/* 📘 STANDARD – ur doc/leveranser/kolvaten/Kap2-D2-A-Kolvaten-och-alkaner-alla-nivaer-v3.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Kolväten består av kol och väte' },
        { typ: 'text', text: 'Kolväten finns runt omkring oss i många av de bränslen vi använder. Diesel driver bussar och lastbilar, fotogen används som flygbränsle, gasol i grillar och campingkök, och bensin driver fortfarande många bilar. Kolväten har haft avgörande betydelse för industrins och transporternas utveckling sedan 1800-talet.' },
        { typ: 'text', text: 'Trots att det finns mycket många olika kolväten är de uppbyggda av bara två sorters atomer: kol och väte. Det som skiljer dem åt är hur många kolatomer de innehåller och hur kolatomerna är bundna till varandra.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad ett *kolväte* är, och hur väteatomerna fördelas runt kolatomerna',
          'hur *alkanserien|alkan* är uppbyggd och vad de första alkanerna heter',
          'hur du ritar och kontrollräknar en *strukturformel*'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'kolvate', titel: 'Ett kolväte innehåller bara kolatomer och väteatomer',
      block: [
        { typ: 'rubrik', text: 'Kolväten är den enklaste sortens kolförening' },
        { typ: 'text', text: 'Ett *kolväte* är en kolförening som bara innehåller kolatomer och väteatomer. Det finns alltså inga syreatomer, kväveatomer eller andra atomslag i ett kolväte.' },
        { typ: 'text', text: 'Som du såg i delkapitlet om kolatomen bildar en kolatom fyra bindningar. En väteatom bildar bara en. Kolatomer kan alltså binda till varandra och till väte, medan varje väteatom bara kan sitta fast på ett enda ställe. Det enklaste kolvätet är metan, \\(\\ce{CH4}\\)⁠, där kolatomen använder alla sina fyra bindningar till var sin väteatom.' },
        { typ: 'rubrik', text: 'Väteatomerna sitter där kolkedjan inte binder till sig själv' },
        { typ: 'text', text: 'I ett kolväte kan man se kolatomerna som molekylens *stomme*. De sitter efter varandra i en kedja, och väteatomerna sitter runt om.' },
        { typ: 'text', text: 'Varje kolatom ska sammanlagt ha fyra bindningar. Binder den till en annan kolatom har den använt en av dem, och tre återstår till väte. I etan sitter två kolatomer ihop. Varje kolatom använder en bindning till den andra och har tre kvar till väte. Molekylen får sex väteatomer, och summaformeln blir \\(\\ce{C2H6}\\)⁠. En kolatom mitt i en längre kedja binder åt två håll och har bara två bindningar kvar till väte.' },
        { typ: 'text', text: 'Väteatomerna fyller alltså ut de bindningar som inte används mellan kolatomerna. Därför kan man räkna ut hur många väteatomer ett kolväte ska innehålla, om man vet hur kolatomerna sitter ihop.' },
        // [BILD B1: befintlig k2-b1, Kolstommen och väteatomerna. Alt och bildtexter oförändrade]
        { typ: 'figur', namn: 'bild', bild: 'img/k2-b1.svg', bredd: 760, hojd: 203, beskrivning: 'Metan och butan ritade som strukturformler. Kolatomerna och bindningarna mellan dem är markerade i grönt som en stomme, väteatomerna i grått runt omkring. Vid varje kolatom i butan står hur många väteatomer den bär.', bildtext: 'Kolatomerna i ändarna binder till en granne och bär tre väteatomer. De i mitten binder åt två håll och bär två.' },
        { typ: 'rubrik', text: 'Kolväten finns i bränslen vi använder dagligen' },
        { typ: 'text', text: 'Många vanliga bränslen består till största delen av kolväten. Naturgas är mest metan, och gasol innehåller framför allt propan och butan.' },
        { typ: 'text', text: 'Men bensin och diesel är inte ett enda kemiskt ämne. De är blandningar av flera olika kolväten, med olika långa kolkedjor och därför olika egenskaper. Vilka kolväten ett bränsle innehåller påverkar hur lätt det avdunstar och vid vilken temperatur det kokar. Hur blandningarna framställs ur råolja kan du läsa om i delkapitlet om fossila bränslen.' }
      ]
    },
    {
      id: 'alkaner', titel: 'Alkanserien växer med en kolatom i taget',
      block: [
        { typ: 'rubrik', text: 'Det finns en serie kolväten där varje nytt har en kolatom mer' },
        { typ: 'text', text: 'En viktig grupp av kolväten kallas *alkaner|alkan*. De kan ordnas i en serie där varje nytt ämne innehåller en kolatom mer än det föregående:' },
        { typ: 'text', text: 'metan – etan – propan – butan – pentan – hexan – heptan – oktan' },
        { typ: 'text', text: 'Från pentan och framåt känns namnen igen. Pent- betyder fem, hex- sex, hept- sju och okt- åtta. Det är samma räkneord som du mötte i namnen på molekyler i delkapitlet om grundämnen och föreningar. De fyra första har äldre namn som behållits och följer därför inte mönstret.' },
        { typ: 'text', text: 'Serien fortsätter långt efter oktan. Det finns alkaner med tjugo kolatomer och fler. Principen är hela tiden densamma.' },
        // [BILD B2: befintlig k2-b2, Alkanserien som trappa. Alt: ”molekylformlerna” → ”summaformlerna”. Bildtexterna oförändrade]
        { typ: 'figur', namn: 'bild', bild: 'img/k2-b2.svg', bredd: 760, hojd: 384, beskrivning: 'Fyra molekyler under varandra som en trappa: metan, etan, propan och butan. I varje rad är den tillkomna kolatomen med sina två väteatomer markerad i grönt. Till höger står summaformlerna.', bildtext: 'Skillnaden mellan två grannar i alkanserien är alltid \\(\\ce{CH2}\\)⁠.' },
        { typ: 'rubrik', text: 'För varje kolatom tillkommer två väteatomer' },
        { typ: 'text', text: 'Jämför man summaformlerna syns ett mönster. Från metan till etan tillkommer en kolatom och två väteatomer. Samma sak från etan till propan, och från propan till butan.' },
        { typ: 'text', text: 'Skillnaden mellan två grannar i serien är alltså alltid \\(\\ce{CH2}\\)⁠. Det betyder inte att en färdig \\(\\ce{CH2}\\)-bit fästs på. \\(\\ce{CH2}\\) beskriver bara skillnaden.' },
        { typ: 'text', text: 'Mönstret kan skrivas som en regel. En alkan med n kolatomer har summaformeln:' },
        { typ: 'text', text: '\\[\\mathrm{C}_{n}\\mathrm{H}_{2n+2}\\]' },
        { typ: 'text', text: 'Med fem kolatomer blir det \\(\\ce{C5H12}\\)⁠. Med åtta blir det \\(\\ce{C8H18}\\)⁠. Ju fler kolatomer i kedjan, desto fler väteatomer behövs för att alla kolatomer ska få sina fyra bindningar.' },
        { typ: 'rubrik', text: 'Alla alkaner har bara enkelbindningar' },
        { typ: 'text', text: 'Det som kännetecknar en alkan är att alla bindningar mellan kolatomerna är *enkelbindningar|enkelbindning*. En enkelbindning består av ett gemensamt elektronpar och ritas som ett streck.' },
        { typ: 'text', text: 'I etan finns en enkelbindning mellan kolatomerna, i propan två och i butan tre. Antalet bindningar mellan kolatomerna är alltid en mindre än antalet kolatomer.' },
        { typ: 'text', text: 'Gruppen av sådana ämnen kallas *alkanserien*. Den kallas också metanserien, efter sitt första ämne. Senare möter du kolväten där det finns dubbelbindningar eller trippelbindningar mellan kolatomerna. De tillhör andra grupper och får andra namn.' }
      ]
    },
    {
      id: 'rita', titel: 'Strukturformeln kan ritas och kontrollräknas',
      block: [
        { typ: 'rubrik', text: 'Summaformeln räknar och strukturformeln visar bindningarna' },
        { typ: 'text', text: 'I delkapitlet om kolatomen och i delkapitlet om molekyler såg du att samma molekyl kan visas på flera sätt. Summaformeln visar vilka atomslag som finns och hur många. Butan har summaformeln \\(\\ce{C4H10}\\)⁠, fyra kolatomer och tio väteatomer. *Strukturformeln* visar hur atomerna är bundna till varandra, med bindningarna ritade som streck. En molekylmodell visar formen, och att molekylen inte är platt.' },
        { typ: 'text', text: 'För kolväten är strukturformeln särskilt viktig. Samma summaformel kan nämligen ibland motsvara flera olika molekyler, och det undersöker du i texten om isomerer.' },
        // [BILD B3: befintlig k2-b3, Fyra sätt att visa samma kolväte. Alt: ”molekylformel” → ”summaformel”. Bildtext Standard: ”Molekylformeln räknar atomerna …” → ”Summaformeln räknar atomerna, strukturformeln visar bindningarna och modellen visar formen.” Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k2-b3.svg', bredd: 780, hojd: 454, beskrivning: 'En tabell med fyra rader för metan, etan, propan och butan. Kolumnerna visar namn, summaformel, strukturformel med streck, och molekylmodell med kulor.', bildtext: 'Summaformeln räknar atomerna, strukturformeln visar bindningarna och modellen visar formen.' },
        { typ: 'rubrik', text: 'Så ritar du en strukturformel' },
        { typ: 'text', text: 'Med butan som exempel går det i fyra steg. Du ritar kolatomerna utifrån namnet, sätter ut bindningarna mellan dem, fyller på med väteatomer där bindningar saknas och räknar ihop till en summaformel.' },
        { typ: 'text', text: 'Samma metod fungerar för alla alkaner, hur långa de än är. Det enda som ändras är hur många kolatomer du börjar med.' },
        // [BILD B4: befintlig k2-b4, Så ritar du en strukturformel. Alt: ”sist molekylformeln C₄H₁₀” → ”sist summaformeln C₄H₁₀”. Bildtext Standard: ”Metoden fungerar för alla alkaner …” → ”Fyra steg från namnet till den färdiga strukturformeln.” (samma som Enkel). Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k2-b4.svg', bredd: 520, hojd: 370, beskrivning: 'Fyra numrerade steg för att rita butans strukturformel: först fyra kolatomer, sedan bindningarna, sedan väteatomerna, sist summaformeln C₄H₁₀.', bildtext: 'Fyra steg från namnet till den färdiga strukturformeln.' },
        { typ: 'rubrik', text: 'Strukturformeln går att kontrollräkna' },
        { typ: 'text', text: 'När du ritar eller granskar en strukturformel gäller en enkel regel: varje kolatom ska ha sammanlagt fyra bindningar och varje väteatom en. Titta på en kolatom i taget och räkna strecken runt den. Blir det inte fyra har något blivit fel.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Ett kolväte innehåller bara kolatomer och väteatomer. Kolatomerna bildar en stomme, och väteatomerna fyller ut de bindningar som blir över.',
          'Alkanerna bildar alkanserien (metanserien): metan, etan, propan, butan, pentan, hexan, heptan, oktan. Varje steg i serien lägger till \\(\\ce{CH2}\\)⁠.',
          'En alkan har bara enkelbindningar mellan kolatomerna och summaformeln \\(\\mathrm{C}_{n}\\mathrm{H}_{2n+2}\\)⁠.',
          'Bensin och diesel är blandningar av många kolväten, inte enskilda ämnen.',
          'En strukturformel ritas i fyra steg och kontrollräknas: fyra streck vid varje kolatom, ett vid varje väteatom.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
