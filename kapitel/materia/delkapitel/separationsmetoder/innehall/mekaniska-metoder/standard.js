/* 📘 STANDARD – ur doc/leveranser/separationsmetoder/Kap1-D8-A-Mekaniska-metoder-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Kaffe och grädde skiljs från blandningar' },
        { typ: 'text', text: 'När man brygger kaffe skiljer man kaffesumpen från det färdiga kaffet. På ett mejeri skiljer man grädden från mjölken. I båda fallen utnyttjar man skillnader i ämnenas egenskaper för att dela upp en blandning.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad *separation* och en *separationsmetod* är, och vilka egenskaper metoderna bygger på',
          'hur *filtrering* fungerar, och varför den inte kan skilja ett löst ämne från vätskan',
          'hur *sedimentation*, *dekantering* och *centrifugering* skiljer ämnen åt efter densitet'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'separation', titel: 'En separationsmetod skiljer ämnena i en blandning åt',
      block: [
        { typ: 'rubrik', text: 'Ämnena kan skiljas åt eftersom de har olika egenskaper' },
        { typ: 'text', text: 'Att skilja ämnena i en blandning åt kallas *separation*. Det sätt som används för att skilja ämnena åt kallas en *separationsmetod*.' },
        { typ: 'text', text: 'Eftersom ämnena i en blandning har kvar sina egenskaper kan de skiljas åt utan att någon kemisk reaktion behöver ske. Det bildas alltså inga nya ämnen vid separationen.' },
        { typ: 'text', text: 'Varje separationsmetod bygger på att ämnena skiljer sig åt i någon egenskap. Det kan vara kornstorlek, densitet, löslighet, kokpunkt eller magnetism.' },
        { typ: 'text', text: 'I ett tidigare delkapitel såg vi hur en magnet kan dra ut järnfilspån ur en blandning av järn och svavel. Den metoden fungerar eftersom järn är magnetiskt och svavel inte är det.' },
        { typ: 'text', text: 'Separation används både i vardagen och inom industrin. När man brygger kaffe, renar dricksvatten eller analyserar prover på ett laboratorium behöver man ofta skilja olika ämnen åt.' },
        { typ: 'rubrik', text: 'Mekaniska metoder kräver varken värme eller reaktioner' },
        { typ: 'text', text: 'De *mekaniska separationsmetoderna|mekanisk separationsmetod* som vi ska arbeta med här bygger på skillnader i kornstorlek och densitet. Ämnena kan skiljas åt utan att blandningen behöver värmas upp eller ämnena reagera med varandra.' },
        { typ: 'text', text: 'I de följande texterna behandlas separationsmetoder som bygger på skillnader i kokpunkt och löslighet.' }
      ]
    },
    {
      id: 'filtrering', titel: 'Filtrering skiljer korn från en vätska',
      block: [
        { typ: 'rubrik', text: 'Filtret stoppar kornen men släpper igenom vätskan' },
        { typ: 'text', text: 'Vid *filtrering* hälls en blandning genom ett *filter*. På ett laboratorium använder man ofta ett filterpapper som placeras i en tratt.' },
        { typ: 'text', text: 'Filterpapperet har många små hål som kallas *porer|por*. Vätskan och de ämnen som är lösta i den passerar genom porerna. Fasta korn som är större än porerna stannar kvar i filtret.' },
        { typ: 'text', text: 'Vätskan som har passerat genom filtret kallas *filtrat*.' },
        // [BILD A1: filtrering, struktur: en tratt med vikt filterpapper över en bägare, lerigt vatten hälls i, leran ligger kvar i filtret och klart filtrat droppar ner i bägaren. En förstorad ruta vid filterpapperet visar en por där vattenmolekyler och lösta joner passerar, medan ett lerkorn som är större än poren stannar]
        { typ: 'figur', namn: 'bild', bild: 'img/m8-a1.svg', bredd: 440, hojd: 250, beskrivning: 'En tratt med filterpapper där lera stannar i filtret och klart filtrat rinner ner i en bägare. En förstorad ruta visar vattenmolekyler och joner som passerar en por och ett lerkorn som stannar.', bildtext: 'Korn som är större än porerna stannar i filtret. Vattnet och det som är löst i det går igenom.' },
        { typ: 'text', text: 'När man brygger kaffe stannar kaffesumpen kvar i kaffefiltret. Vattnet och de ämnen som har lösts ut ur kaffepulvret rinner igenom. Det färdiga kaffet är alltså filtratet.' },
        { typ: 'text', text: 'Filtrering kan också användas för att skilja lerpartiklar från vatten. Om porerna i filtret är tillräckligt små stannar lerpartiklarna kvar och det grumliga vattnet blir klart.' },
        { typ: 'rubrik', text: 'Filtrering kan inte skilja ett löst ämne från vätskan' },
        { typ: 'text', text: 'I en lösning är det lösta ämnet utspritt bland vattenmolekylerna som enskilda molekyler eller joner. De är mycket mindre än porerna i ett vanligt filterpapper.' },
        { typ: 'text', text: 'När saltvatten filtreras följer därför både natriumjonerna och kloridjonerna med vattnet genom filtret. Filtratet innehåller lika mycket salt per liter som lösningen gjorde före filtreringen.' },
        { typ: 'text', text: 'För att skilja saltet från vattnet behövs en annan separationsmetod. Den förklaras i nästa text.' }
      ]
    },
    {
      id: 'densitet', titel: 'Sedimentation, dekantering och centrifugering bygger på densitet',
      block: [
        { typ: 'rubrik', text: 'Korn med högre densitet än vätskan sjunker' },
        { typ: 'text', text: 'Vid *sedimentation* får en suspension stå stilla. Fasta partiklar som har högre densitet än vätskan sjunker till botten på grund av tyngdkraften.' },
        { typ: 'text', text: 'Efter en tid bildar partiklarna ett lager på botten. Det lagret kallas *sediment*. Vätskan ovanför sedimentet blir allt klarare.' },
        { typ: 'text', text: 'Hur snabbt partiklarna sjunker beror bland annat på deras storlek. Sandkorn sjunker snabbt, medan mycket små lerpartiklar kan hålla sig svävande i vattnet länge.' },
        { typ: 'text', text: 'I reningsverk används sedimentation för att rena vatten. Vattnet får passera långsamt genom stora bassänger så att sand och slam hinner sjunka till botten.' },
        { typ: 'rubrik', text: 'Vätskan hälls av försiktigt' },
        { typ: 'text', text: 'När de fasta partiklarna har sjunkit till botten kan vätskan ovanför hällas av försiktigt utan att sedimentet följer med. Det kallas *dekantering*.' },
        { typ: 'text', text: 'Ett vardagligt exempel är när man brygger te med lösa teblad. När teet har dragit och tebladen har sjunkit till botten kan man försiktigt hälla över teet i en kopp. Tebladen blir kvar på botten av kannan.' },
        // [BILD A2: sedimentation och dekantering, förlopp: 1. en bägare med en grumlig suspension, 2. kornen har sjunkit och bildat ett sediment på botten och vattnet ovanför är klart, 3. bägaren lutas och det klara vattnet hälls försiktigt över i en annan bägare medan sedimentet stannar kvar]
        { typ: 'figur', namn: 'bild', bild: 'img/m8-a2.svg', bredd: 440, hojd: 230, beskrivning: 'Tre steg: en grumlig suspension, kornen har sjunkit till botten och vattnet är klart, och vattnet hälls försiktigt över i en annan bägare medan sedimentet stannar.', bildtext: 'Kornen sjunker och bildar ett sediment. Sedan hälls vätskan av försiktigt.' },
        { typ: 'rubrik', text: 'En centrifug gör samma sak snabbare' },
        { typ: 'text', text: 'En *centrifug* är en apparat som skiljer ämnen åt genom att snurra en blandning mycket snabbt. Metoden kallas *centrifugering*.' },
        { typ: 'text', text: 'I en laboratoriecentrifug kan provrören snurra flera tusen varv per minut. De delar av blandningen som har högst densitet pressas utåt mot provrörens botten. Separationen går mycket snabbare än vid vanlig sedimentation.' },
        { typ: 'text', text: 'När ett blodprov centrifugeras samlas de röda blodkropparna på botten av provröret. Den gulaktiga blodplasman har lägre densitet och lägger sig överst.' },
        // [BILD A3: centrifugering av blod, struktur: till vänster en centrifug sedd ovanifrån med provrören liggande utåt och en pil som visar att det snurrar, till höger ett provrör före (jämnt rött) och efter centrifugering (röda blodkroppar i botten, gulaktig plasma överst), namn på båda lagren]
        { typ: 'figur', namn: 'bild', bild: 'img/m8-a3.svg', bredd: 440, hojd: 236, beskrivning: 'En centrifug sedd ovanifrån med provrör som snurrar, och ett blodprov före och efter centrifugering, med röda blodkroppar i botten och gul plasma överst.', bildtext: 'Det som har högst densitet pressas ut mot provrörets botten. Plasman lägger sig överst.' },
        { typ: 'text', text: 'På ett mejeri används en *mjölkseparator* för att skilja grädden från mjölken. Skummjölken har högre densitet och pressas utåt, medan grädden har lägre densitet och samlas närmare mitten. Den svenske uppfinnaren Gustaf de Laval utvecklade sin mjölkseparator 1878.' },
        { typ: 'text', text: 'Sedimentation och centrifugering bygger alltså på samma egenskap hos ämnena, nämligen deras densitet.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Separation är att skilja ämnena i en blandning åt utan kemisk reaktion. Varje separationsmetod bygger på att ämnena har olika egenskaper, till exempel kornstorlek, densitet, löslighet, kokpunkt eller magnetism.',
          'Mekaniska metoder bygger på kornstorlek och densitet.',
          'Vid filtrering stannar korn som är större än porerna i filtret, och filtratet rinner igenom. Lösta ämnen går igenom filtret.',
          'Vid sedimentation sjunker korn med högre densitet än vätskan och bildar ett sediment. Vid dekantering hälls vätskan av försiktigt.',
          'En centrifug gör samma sak som sedimentation fast mycket snabbare. Blodprov och mjölkseparatorn är exempel.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
