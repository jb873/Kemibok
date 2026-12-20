/* 📗 ENKEL – ur doc/leveranser/alkoholer/Kap2-D4-B-Metanol-och-etanol-alla-nivaer-v3.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Två alkoholer som liknar varandra men inte är lika' },
        { typ: 'text', text: 'De två enklaste alkoholerna heter metanol och etanol. Skillnaden mellan molekylerna är bara en kolatom och två väteatomer. Båda är genomskinliga vätskor, och båda brinner. Men etanol finns i vin och öl, medan metanol är så giftig att lite räcker för att man ska bli blind.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur metanol är byggd, vad den kallas och varför den är farlig',
          'hur etanol bildas vid *jäsning*',
          'vad etanol används till, och vad *denaturerad* betyder'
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
        { typ: 'rubrik', text: 'En kolatom och en OH-grupp' },
        { typ: 'text', text: 'Metanol har formeln \\(\\ce{CH3OH}\\)⁠. Den har en kolatom, fyra väteatomer och en syreatom. Det är metan där en väteatom har bytts mot en OH-grupp.' },
        { typ: 'rubrik', text: 'Därför heter det träsprit' },
        { typ: 'text', text: 'Förr gjorde man metanol genom att hetta upp trä utan luft. Det kallas torrdestillation, och du läste om det i texten om kol och naturgas. Därför fick metanol namnet *träsprit*. I dag tillverkas metanol av två gaser, kolmonoxid och vätgas.' },
        { typ: 'rubrik', text: 'Metanol används till mycket' },
        { typ: 'text', text: 'Metanol används när man tillverkar andra ämnen, till exempel biodiesel av rapsolja. Den löser också många ämnen, och den kan användas som bränsle. När metanol brinner bildas koldioxid och vatten:' },
        { typ: 'text', text: '\\[\\ce{2 CH3OH + 3 O2 -> 2 CO2 + 4 H2O}\\]' },
        { typ: 'rubrik', text: 'Metanol är giftig' },
        { typ: 'text', text: 'Metanol ser ut och luktar nästan som etanol, men den är mycket farligare. Det farliga är inte metanolen själv. I levern gör kroppen om metanolen till *myrsyra*, och det är myrsyran som är giftig. Den kan skada synen, och i värsta fall kan man bli blind eller dö.' },
        // [BILD K5: befintlig k4-k5, Metanol blir myrsyra i levern. Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k4-k5.svg', bredd: 820, hojd: 300, beskrivning: 'Tre steg. Metanolmolekylen, en pil märkt i levern, myrsyramolekylen, och sist ett öga där synnerven är markerad.', bildtext: 'Det farliga är inte metanolen själv, utan vad kroppen gör med den.' },
        { typ: 'text', text: 'Man kan inte se eller lukta om en vätska är metanol eller etanol. Därför är metanol så farlig.' }
      ]
    },
    {
      id: 'jasning', titel: 'Etanol bildas vid jäsning',
      block: [
        { typ: 'rubrik', text: 'Jäst gör om socker till etanol' },
        { typ: 'text', text: 'Etanol kan bildas genom *jäsning*. Det går till så här:' },
        { typ: 'numrerad', punkter: [
          'Jästsvampar får socker, till exempel glukos.',
          'När det finns lite syre bryter jästen ner sockret på ett annat sätt än vanligt.',
          'Då bildas etanol och koldioxid, och jästen får energi.'
        ] },
        { typ: 'text', text: '\\[\\ce{C6H12O6 -> 2 C2H5OH + 2 CO2}\\]' },
        // [BILD K6: befintlig k4-k6, Jästen omvandlar glukos till etanol och koldioxid. Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k4-k6.svg', bredd: 800, hojd: 340, beskrivning: 'En jästcell som tar in en glukosmolekyl och avger två etanolmolekyler, två koldioxidmolekyler och energi. Sex kolatomer följs som mörka prickar från glukosen till produkterna.', bildtext: 'Följ de sex kolatomerna. Fyra hamnar i etanolen, två i koldioxiden.' },
        { typ: 'rubrik', text: 'Bröd och drycker' },
        { typ: 'text', text: 'När man bakar bröd är det koldioxiden som behövs. Gasen bildar bubblor som gör att degen jäser. Etanolen försvinner när brödet gräddas. När man gör vin och öl är det tvärtom. Där är det etanolen man är ute efter.' },
        { typ: 'rubrik', text: 'Jäsningen stannar av sig själv' },
        { typ: 'text', text: 'Jästen tål inte hur mycket etanol som helst. När det finns ungefär 12 till 15 procent etanol slutar den att jäsa. För att göra starkare sprit måste man destillera. Etanol kokar vid 78 °C och vatten vid 100 °C, så etanolen förångas lättare. Destillation läste du om i delkapitlet om separationsmetoder.' },
        { typ: 'rubrik', text: 'Etanol kan också göras av eten' },
        { typ: 'text', text: 'I texten om omättade kolväten såg du att eten och vatten kan bli etanol. Det blir samma ämne som vid jäsning. Skillnaden är var kolet kommer ifrån. Vid jäsning kommer kolet från växter. Eten görs oftast av råolja eller naturgas.' }
      ]
    },
    {
      id: 'anvandning', titel: 'Etanol används till mycket mer än drycker',
      block: [
        { typ: 'rubrik', text: 'Etanol löser många ämnen' },
        { typ: 'text', text: 'Etanolmolekylen har två delar. OH-gruppen dras till vatten. Kolvätedelen dras till fett och andra ämnen som inte löser sig i vatten. Därför kan etanol lösa både sådant som löser sig i vatten och sådant som inte gör det. Etanol finns därför i parfym, färg, handsprit och läkemedel.' },
        // [BILD K7: befintlig k4-k7, Etanolens två delar. Bildtext Enkel ”Ena änden gillar vatten, andra änden gillar fett. Därför löser etanol så mycket.” → samma som Standard: ”Hydroxylgruppen samverkar med vatten, kolvätedelen med opolära ämnen.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k4-k7.svg', bredd: 760, hojd: 330, beskrivning: 'En etanolmolekyl delad av en streckad linje. Till vänster kolvätedelen mot grått fält, till höger hydroxylgruppen mot blått fält, med vattenmolekyler som dras mot den.', bildtext: 'Hydroxylgruppen samverkar med vatten, kolvätedelen med opolära ämnen.' },
        { typ: 'rubrik', text: 'Rödsprit är denaturerad' },
        { typ: 'text', text: 'Rödsprit, som också kallas T-röd, är mest etanol. Men den är *denaturerad*. Det betyder att man har blandat i ämnen som smakar illa eller får en att kräkas, så att ingen ska dricka den. Rödsprit kan också innehålla metanol och är därför giftig.' },
        { typ: 'rubrik', text: 'Etanol ger mindre energi än bensin' },
        { typ: 'text', text: 'När etanol brinner bildas koldioxid och vatten:' },
        { typ: 'text', text: '\\[\\ce{C2H5OH + 3 O2 -> 2 CO2 + 3 H2O}\\]' },
        { typ: 'text', text: 'Ett kilo etanol ger ungefär 27 MJ energi. Ett kilo bensin ger ungefär 44 MJ. Det beror på att etanolmolekylen redan har en syreatom. Den kan därför inte reagera med lika mycket syre som bensinens kolväten, och då blir det mindre energi. Mer om etanol som bränsle läste du i texten om biobränslen.' },
        { typ: 'rubrik', text: 'Etanol är också giftig' },
        { typ: 'text', text: 'Etanol finns i drycker, men den är inte ofarlig. Den påverkar hjärnan. I levern bryts etanol ner till *ättiksyra*. Levern hinner bara med en viss mängd i timmen.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: metanol och etanol skiljer sig bara med en kolatom, men metanol är mycket giftig, medan etanol bildas vid jäsning och används som lösningsmedel och bränsle.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Metanol kallas träsprit. Den är mycket giftig, eftersom kroppen gör om den till myrsyra.',
          'Etanol bildas när jäst bryter ner socker. Jäsningen stannar vid ungefär 12–15 procent.',
          'Etanol kan också göras av eten och vatten.',
          'Etanol löser många ämnen. Rödsprit är denaturerad, så att ingen ska dricka den.',
          'Etanol ger mindre energi än bensin, eftersom molekylen redan innehåller syre.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
