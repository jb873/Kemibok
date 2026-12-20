/* 📘 STANDARD – ur doc/leveranser/alkoholer/Kap2-D4-B-Metanol-och-etanol-alla-nivaer-v3.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Två alkoholer som liknar varandra men inte är lika' },
        { typ: 'text', text: 'De två enklaste alkoholerna är metanol och etanol. Molekylerna skiljer sig bara med en kolatom och två väteatomer. Båda är färglösa vätskor, båda brinner och båda används i industrin. Ändå är skillnaden stor för människan. Etanol finns i vin och öl, medan metanol är mycket giftig och kan ge allvarliga skador redan i små mängder.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur metanol är uppbyggd, vad den kallas och varför den är giftig',
          'hur etanol bildas vid *jäsning* och ur eten',
          'vad etanol används till, vad *denaturerad* sprit är och hur mycket energi etanol ger när den brinner'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'metanol', titel: 'Metanol är den enklaste alkoholen',
      block: [
        { typ: 'rubrik', text: 'En kolatom och en hydroxylgrupp' },
        { typ: 'text', text: 'Metanol har formeln \\(\\ce{CH3OH}\\)⁠: en kolatom, fyra väteatomer och en syreatom. Tre av väteatomerna sitter på kolatomen och den fjärde i hydroxylgruppen. Metanol är alltså metan där en väteatom har bytts mot en OH-grupp.' },
        { typ: 'rubrik', text: 'Metanol kallas träsprit' },
        { typ: 'text', text: 'Förr framställdes metanol genom torrdestillation av trä, som du läste om i texten om kol och naturgas. Därför fick den det äldre namnet *träsprit*. I dag framställs metanol i industrin ur två gaser:' },
        { typ: 'text', text: '\\[\\text{kolmonoxid} + \\text{vätgas} \\rightarrow \\text{metanol}\\]' },
        { typ: 'rubrik', text: 'Metanol används som råvara, lösningsmedel och bränsle' },
        { typ: 'text', text: 'Metanol är en viktig råvara när andra ämnen ska tillverkas. Ett exempel är biodieseln RME, som görs av rapsolja och metanol. Metanol löser också många ämnen och används därför som lösningsmedel.' },
        { typ: 'text', text: 'Metanol brinner, och vid fullständig förbränning bildas koldioxid och vatten, precis som för andra ämnen med kol och väte:' },
        { typ: 'text', text: '\\[\\ce{2 CH3OH + 3 O2 -> 2 CO2 + 4 H2O}\\]' },
        { typ: 'rubrik', text: 'Metanol är giftig' },
        { typ: 'text', text: 'Metanol liknar etanol till utseende och lukt, men är mycket giftigare. Det farligaste är inte metanolen själv utan det som kroppen gör av den. I levern omvandlas metanol till *myrsyra*, och det är myrsyran som är giftig. Metanolförgiftning kan ge synskador och i svåra fall blindhet eller död.' },
        // [BILD K5: befintlig k4-k5, Metanol blir myrsyra i levern. Alt och bildtexter oförändrade]
        { typ: 'figur', namn: 'bild', bild: 'img/k4-k5.svg', bredd: 820, hojd: 300, beskrivning: 'Tre steg. Metanolmolekylen, en pil märkt i levern, myrsyramolekylen, och sist ett öga där synnerven är markerad.', bildtext: 'I levern omvandlas metanol till myrsyra, som skadar synnerven och näthinnan.' },
        { typ: 'text', text: 'En särskild fara är att metanol och etanol inte går att skilja åt med syn eller lukt. Två ämnen kan alltså likna varandra och ändå påverka kroppen helt olika.' }
      ]
    },
    {
      id: 'jasning', titel: 'Etanol bildas vid jäsning',
      block: [
        { typ: 'rubrik', text: 'Jäst omvandlar socker till etanol' },
        { typ: 'text', text: 'Etanol kan bildas genom *jäsning*. Jästsvampar använder socker som energikälla. När det finns ont om syre omvandlar de glukosen till etanol och koldioxid:' },
        { typ: 'text', text: '\\[\\ce{C6H12O6 -> 2 C2H5OH + 2 CO2}\\]' },
        { typ: 'text', text: 'En glukosmolekyl ger alltså två etanolmolekyler och två koldioxidmolekyler, och energi frigörs.' },
        // [BILD K6: befintlig k4-k6, Jästen omvandlar glukos till etanol och koldioxid. Alt och bildtexter oförändrade]
        { typ: 'figur', namn: 'bild', bild: 'img/k4-k6.svg', bredd: 800, hojd: 340, beskrivning: 'En jästcell som tar in en glukosmolekyl och avger två etanolmolekyler, två koldioxidmolekyler och energi. Sex kolatomer följs som mörka prickar från glukosen till produkterna.', bildtext: 'Jästsvampen bryter ner glukos utan syre och bildar etanol och koldioxid.' },
        { typ: 'text', text: 'Du har mött en nedbrytning utan syre förut, när metan bildas i kärr och bottenslam. Där ger andra mikroorganismer en annan slutprodukt. Hos jästen blir det etanol.' },
        { typ: 'rubrik', text: 'Jäsningen används i bakning och i drycker' },
        { typ: 'text', text: 'I en deg är det koldioxiden som behövs. Gasen bildar bubblor som fastnar i degen och får den att jäsa. Etanolen som bildas samtidigt avdunstar till största delen när brödet gräddas. I vin och öl är det tvärtom. Där är etanolen den produkt man är ute efter. Det är samma process med två olika ändamål.' },
        { typ: 'rubrik', text: 'Jäsningen stannar av sig själv' },
        { typ: 'text', text: 'Jästsvampar tål inte hur mycket etanol som helst. Vid ungefär 12 till 15 procent etanol stannar jäsningen. Det sätter en gräns för hur stark en dryck kan bli enbart genom jäsning. Starkare sprit kräver *destillation*. Etanol kokar vid 78 °C och vatten vid 100 °C, och därför blir ångan rikare på etanol än vätskan den kom ifrån. Hur destillationen går till läste du om i delkapitlet om separationsmetoder.' },
        { typ: 'rubrik', text: 'Etanol kan också framställas ur eten' },
        { typ: 'text', text: 'Etanol går också att framställa ur eten och vatten, som du såg i texten om isomerer och omättade kolväten:' },
        { typ: 'text', text: '\\[\\text{eten} + \\text{vatten} \\rightarrow \\text{etanol}\\]' },
        { typ: 'text', text: 'Etanolen blir densamma oavsett hur den framställs. Skillnaden är var kolet kommer ifrån. Vid jäsning kommer kolet från växter som nyligen tagit upp koldioxid ur luften. Eten görs däremot oftast av råolja eller naturgas, och då är kolet fossilt.' }
      ]
    },
    {
      id: 'anvandning', titel: 'Etanol används till mycket mer än drycker',
      block: [
        { typ: 'rubrik', text: 'Etanol är ett bra lösningsmedel' },
        { typ: 'text', text: 'Etanol är ovanligt användbar som lösningsmedel, eftersom molekylen har två delar med olika egenskaper. Hydroxylgruppen är polär och dras till vatten. Kolvätedelen liknar ett litet kolväte och dras till opolära ämnen. Därför kan etanol lösa både ämnen som löser sig i vatten och ämnen som vatten löser dåligt. Det gör etanol användbar i parfym, färg, lack, rengöringsmedel, handsprit och läkemedel.' },
        // [BILD K7: befintlig k4-k7, Etanolens två delar. Alt och bildtexter oförändrade i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/k4-k7.svg', bredd: 760, hojd: 330, beskrivning: 'En etanolmolekyl delad av en streckad linje. Till vänster kolvätedelen mot grått fält, till höger hydroxylgruppen mot blått fält, med vattenmolekyler som dras mot den.', bildtext: 'Hydroxylgruppen samverkar med vatten, kolvätedelen med opolära ämnen.' },
        { typ: 'rubrik', text: 'Teknisk sprit är denaturerad' },
        { typ: 'text', text: 'Etanol som ska användas som rengöringsmedel eller bränsle, till exempel rödsprit, är *denaturerad*. Det betyder att ämnen har tillsatts som smakar illa eller får den som dricker att kräkas, så att spriten inte går att dricka. Rödsprit kallas också T-röd. Den kan dessutom innehålla metanol, och den är därför giftig.' },
        { typ: 'rubrik', text: 'Etanol ger mindre energi än bensin' },
        { typ: 'text', text: 'Etanol brinner, och vid fullständig förbränning bildas koldioxid och vatten:' },
        { typ: 'text', text: '\\[\\ce{C2H5OH + 3 O2 -> 2 CO2 + 3 H2O}\\]' },
        { typ: 'text', text: 'Ett kilo bensin ger omkring 44 MJ energi när det brinner. Ett kilo etanol ger omkring 27 MJ och ett kilo metanol omkring 20 MJ. Förklaringen finns i molekylerna. Bensinens kolväten består bara av kol och väte. Alkoholerna har redan en syreatom i varje molekyl, och därför kan de inte reagera med lika mycket syre som ett kolväte av samma storlek. Mindre syre som reagerar ger mindre energi.' },
        { typ: 'text', text: 'När etanolen görs av växter kommer kolet från luften, som du läste om i texten om biobränslen. Där står också vilka för- och nackdelar etanol har som bränsle.' },
        { typ: 'rubrik', text: 'Etanol är också giftig' },
        { typ: 'text', text: 'Att etanol finns i drycker betyder inte att ämnet är ofarligt. Etanol påverkar hjärnan och nervsystemet. I levern bryts etanol ner till *ättiksyra*. Levern klarar bara en viss mängd per timme, och dricker man snabbare än så stiger halten i blodet.' },
        { typ: 'text', text: 'Metanol och etanol visar tillsammans något viktigt. Molekylerna skiljer sig med en enda kolatom, men kroppen gör olika ämnen av dem, och resultatet blir helt olika. Myrsyra och ättiksyra är organiska syror, och dem handlar nästa delkapitel om.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Metanol, \\(\\ce{CH3OH}\\)⁠, kallas träsprit. I dag tillverkas den av kolmonoxid och vätgas. Den används som råvara, lösningsmedel och bränsle.',
          'Metanol är mycket giftig. Kroppen omvandlar den till myrsyra, som kan ge blindhet.',
          'Etanol, \\(\\ce{C2H5OH}\\)⁠, bildas när jäst omvandlar socker utan syre. Jäsningen stannar vid omkring 12–15 procent. Etanol kan också framställas ur eten och vatten.',
          'Etanol är ett bra lösningsmedel, eftersom molekylen har en polär och en opolär del. Teknisk sprit är denaturerad, så att den inte går att dricka.',
          'Etanol och metanol ger mindre energi än bensin, eftersom molekylerna redan innehåller syre.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
