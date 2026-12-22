/* 📘 STANDARD – ur doc/leveranser/hallbar-utveckling/Kap4-D4-E-Plast-i-miljon-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Plasten finns kvar långt efter att vi har använt den' },
        { typ: 'text', text: 'En plastpåse kan användas i några minuter men finnas kvar i naturen i hundratals år. Även när påsen har fallit sönder i så små bitar att vi inte längre kan se dem finns plasten kvar. I dag hittar forskare plast både i djuphaven och i människokroppen.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur *mikroplast* bildas och sprids i naturen',
          'hur plastens tillsatser kan påverka människor och miljö',
          'hur plast kan sprida miljögifter',
          'skillnaden mellan biobaserad och nedbrytbar plast'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'mikroplast', titel: 'Plast i naturen blir mikroplast',
      block: [
        { typ: 'rubrik', text: 'Plasten faller sönder i allt mindre bitar' },
        { typ: 'text', text: 'Varje år tillverkas över 400 miljoner ton plast i världen. En del hamnar i naturen genom nedskräpning och genom att avfall tas om hand på fel sätt, och vindar och floder för plasten vidare. Uppskattningar visar att miljontals ton når haven varje år, och plast har hittats från havsytan ända ner till djuphavsbottnarna och i isen i Arktis. Som du läste i Organisk kemi bryts de flesta plaster ner mycket långsamt, och ofta tar det längre tid än en människas livstid innan plasten har brutits ner till enkla ämnen. Solens UV-strålning gör däremot plasten spröd, och vågor och nötning får den att spricka i allt mindre bitar.' },
        { typ: 'text', text: 'Plastbitar som är mindre än 5 millimeter kallas *mikroplast*. Mikroplast kommer också direkt från bildäck som nöts mot vägen, från konstgräsplaner och från syntetiska kläder, till exempel fleece, som släpper ifrån sig små fibrer när de tvättas.' },
        // [BILD E1: ny h4-e1, en plastflaska som genom solljus, vågor och nötning faller sönder i allt mindre bitar, med en förstoring av mikroplasten, förlopp]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-e1.svg', bredd: 880, hojd: 560, beskrivning: 'En plastflaska blir mikroplast i tre steg: solljuset gör plasten spröd, vågor och nötning får den att spricka i allt mindre bitar, och till slut blir den mikroplast, mindre än 5 millimeter, som syns i en förstoring.', bildtext: 'Plasten bryts inte ner till enkla ämnen. Den spricker i allt mindre bitar och blir till slut mikroplast.' },
        { typ: 'rubrik', text: 'Djur kan förväxla plast med föda' },
        { typ: 'text', text: 'Fåglar, sköldpaddor och valar kan få magen full av plast och till slut svälta. Även små djur som musslor och djurplankton får i sig plast när de filtrerar föda ur vattnet. Mikroplast har dessutom hittats i dricksvatten, i mat och i människokroppen, men forskarna vet ännu inte säkert hur stora riskerna är för människor. Här kan försiktighetsprincipen användas, så att utsläppen minskas redan innan alla risker är kända.' }
      ]
    },
    {
      id: 'tillsatser', titel: 'Plast kan sprida skadliga ämnen',
      block: [
        { typ: 'rubrik', text: 'Tillsatser ger plasten olika egenskaper' },
        { typ: 'text', text: 'Plast innehåller nästan alltid *tillsatser|tillsats* som ger materialet önskade egenskaper. *Mjukgörare|mjukgörare*, till exempel ftalater, gör plasten mjuk och böjlig, och *flamskyddsmedel* gör att den inte börjar brinna lika lätt. Andra tillsatser ger plasten färg eller skyddar den mot UV-strålning. Många tillsatser är inte kemiskt bundna till plastens långa kedjor, och därför kan de läcka ut, särskilt när plasten värms upp, slits eller blir gammal. Vissa ftalater kan störa kroppens hormoner och är därför förbjudna i leksaker och barnartiklar. År 2024 beslutade EU också att förbjuda bisfenol A i material som kommer i kontakt med livsmedel. Förbudet införs stegvis och har vissa undantag.' },
        { typ: 'rubrik', text: 'Miljögifter kan samlas på mikroplast' },
        { typ: 'text', text: 'Många vanliga plaster är opolära, precis som de svårnedbrytbara miljögifterna PCB och DDT. Enligt regeln ”lika löser lika” kan miljögifterna därför samlas både på ytan av och inuti plastbitar som flyter i havet. Det liknar hur fettlösliga ämnen samlas i fettvävnad, som du läste om i De sex principerna. Halten av miljögifter kan därför bli mycket högre i mikroplasten än i vattnet omkring, och när djur äter plastbitarna kan gifterna föras vidare in i näringskedjan.' },
        // [BILD E2: ny h4-e2, miljögifter samlas på en plastbit i havet, ett djurplankton får i sig plastbiten och äts sedan av en fisk, förlopp]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-e2.svg', bredd: 440, hojd: 206, beskrivning: 'Miljögifter i tre steg: gifterna samlas på en plastbit i havet, ett djurplankton äter plastbiten och en fisk äter djurplanktonet. På plasten är halten av gifter högre än i vattnet.', bildtext: 'Opolära miljögifter samlas på plasten. När djur äter plastbitarna förs gifterna vidare i näringskedjan.' }
      ]
    },
    {
      id: 'bioplast', titel: 'Bioplast är inte alltid nedbrytbar',
      block: [
        { typ: 'rubrik', text: 'Råvaran och nedbrytbarheten är olika egenskaper' },
        { typ: 'text', text: '*Bioplast* är ett samlingsnamn med två olika betydelser. *Biobaserad plast* tillverkas av förnybara råvaror, till exempel sockerrör eller majs. Polyeten som tillverkas av sockerrör är exakt samma ämne som polyeten från råolja, och den bryts ner lika långsamt i naturen. *Nedbrytbar plast* kan brytas ner av mikroorganismer, men ofta krävs särskilda förhållanden. Ett exempel är *PLA*, polymjölksyra, som kan tillverkas av socker från majsstärkelse eller sockerrör. Den bryts ner i en industriell kompost med hög temperatur, men mycket långsamt i havet. Plast som bara faller sönder till mikroplast utan att brytas ner helt, trots att den har marknadsförts som nedbrytbar, är förbjuden i EU sedan 2021.' },
        // [BILD E3: ny h4-e3, biobaserad polyeten och PLA följs från råvaran till vad som händer med dem i havet och i en industriell kompost, jämförelse]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-e3.svg', bredd: 440, hojd: 216, beskrivning: 'Jämförelse av två bioplaster. Biobaserad polyeten av sockerrör bryts ner mycket långsamt både i havet och i en industriell kompost. PLA av majs eller sockerrör bryts ner mycket långsamt i havet men bryts ner i en industriell kompost.', bildtext: 'Råvaran avgör inte om plasten bryts ner. PLA bryts ner i en industriell kompost, men inte biobaserad polyeten.' },
        { typ: 'rubrik', text: 'Hur en påse används påverkar miljön' },
        { typ: 'text', text: 'En plastpåse av råolja, en biobaserad plastpåse och en papperspåse kräver olika naturresurser och bryts ner olika snabbt. Ofta har det stor betydelse hur många gånger påsen används och var den hamnar efteråt. I nästa text får du läsa om hur olika material kan jämföras. I Sverige återvinns plastavfall eller förbränns i värmeverk. Vid förbränningen tas energin tillvara, men kolet i fossil plast blir koldioxid som tillförs atmosfären.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Plast bryts ner mycket långsamt och faller sönder i allt mindre bitar. Bitar som är mindre än 5 millimeter kallas mikroplast.',
          'Djur kan förväxla plast med föda, och mikroplast har hittats i mat, dricksvatten och människokroppen.',
          'Skadliga tillsatser kan läcka ut ur plast, och opolära miljögifter kan samlas på plastbitar.',
          'Biobaserad plast är tillverkad av förnybara råvaror men behöver inte vara nedbrytbar.',
          'Plastens miljöpåverkan beror på råvaran, användningen och hur avfallet tas om hand.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
