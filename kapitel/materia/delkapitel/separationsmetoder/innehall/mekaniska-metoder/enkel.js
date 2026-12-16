/* 📗 ENKEL – ur doc/leveranser/separationsmetoder/Kap1-D8-A-Mekaniska-metoder-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Kaffe och grädde skiljs från blandningar' },
        { typ: 'text', text: 'När du brygger kaffe stannar sumpen i filtret och kaffet rinner ner i kannan. På mejeriet tar man grädden från mjölken. I båda fallen delar man upp en blandning. Det går eftersom ämnena i blandningen är olika.' },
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
        { typ: 'rubrik', text: 'Att dela upp en blandning' },
        { typ: 'text', text: 'Att skilja ämnena i en blandning åt kallas *separation*. Sättet man gör det på kallas en *separationsmetod*.' },
        { typ: 'text', text: 'I en blandning har ämnena kvar sina egenskaper. Därför kan de skiljas åt utan någon kemisk reaktion. Inga nya ämnen bildas.' },
        { typ: 'rubrik', text: 'Olika egenskaper' },
        { typ: 'text', text: 'Varje metod bygger på att ämnena är olika på något sätt. De kan ha olika kornstorlek, olika densitet, lösa sig olika bra, ha olika kokpunkt eller vara magnetiska eller inte. Du har redan sett en metod: en magnet drar ut järnfilspån ur svavel.' },
        { typ: 'rubrik', text: 'Mekaniska metoder' },
        { typ: 'text', text: 'I den här texten lär du dig de *mekaniska separationsmetoderna|mekanisk separationsmetod*. De bygger på kornstorlek och densitet. Du behöver inte värma något. Metoder som använder värme kommer i nästa text.' }
      ]
    },
    {
      id: 'filtrering', titel: 'Filtrering skiljer korn från en vätska',
      block: [
        { typ: 'rubrik', text: 'Så fungerar ett filter' },
        { typ: 'text', text: 'Vid *filtrering* häller du blandningen genom ett *filter*. I skolan använder man filterpapper i en tratt. Filterpapperet har mycket små hål. De kallas *porer|por*.' },
        { typ: 'text', text: 'Så här går filtrering av lerigt vatten till:' },
        { typ: 'numrerad', punkter: [
          'Lägg ett filterpapper i en tratt och ställ den över en bägare.',
          'Häll i det leriga vattnet.',
          'Vattnet rinner genom porerna ner i bägaren.',
          'Lerkornen är större än porerna. De stannar i filtret.',
          'Vattnet i bägaren är klart. Det kallas *filtrat*.'
        ] },
        // [BILD A1: filtrering, struktur: en tratt med vikt filterpapper över en bägare, lerigt vatten hälls i, leran ligger kvar i filtret och klart filtrat droppar ner i bägaren. En förstorad ruta vid filterpapperet visar en por där vattenmolekyler och lösta joner passerar, medan ett lerkorn som är större än poren stannar]
        { typ: 'figur', namn: 'bild', bild: 'img/m8-a1.svg', bredd: 440, hojd: 250, beskrivning: 'En tratt med filterpapper där lera stannar i filtret och klart filtrat rinner ner i en bägare. En förstorad ruta visar vattenmolekyler och joner som passerar en por och ett lerkorn som stannar.', bildtext: 'Lerkornen är för stora för porerna.' },
        { typ: 'text', text: 'Kaffebryggaren fungerar på samma sätt. Sumpen stannar i filtret, och kaffet rinner igenom. Kaffet är filtratet.' },
        { typ: 'rubrik', text: 'Salt går rakt igenom' },
        { typ: 'text', text: 'Filtrering kan inte ta bort salt ur saltvatten. Saltet är löst. Det finns som små joner mellan vattenmolekylerna, och jonerna är mycket mindre än porerna. De följer med vattnet genom filtret. Hur du får ut saltet lär du dig i nästa text.' }
      ]
    },
    {
      id: 'densitet', titel: 'Sedimentation, dekantering och centrifugering bygger på densitet',
      block: [
        { typ: 'rubrik', text: 'Kornen sjunker' },
        { typ: 'text', text: 'Vid *sedimentation* låter du en suspension stå stilla. Korn som har högre densitet än vätskan sjunker till botten. Där bildar de ett lager som kallas *sediment*. Sandkorn sjunker fort. Små lerkorn sjunker långsamt.' },
        { typ: 'text', text: 'I reningsverk får vattnet stå i stora bassänger. Då sjunker sand och slam till botten.' },
        { typ: 'rubrik', text: 'Häll av försiktigt' },
        { typ: 'text', text: 'När kornen har sjunkit kan du hälla av vätskan försiktigt. Sedimentet stannar kvar. Det kallas *dekantering*.' },
        { typ: 'text', text: 'Så här gör du med te på lösa blad:' },
        { typ: 'numrerad', punkter: [
          'Låt teet dra.',
          'Vänta tills bladen har sjunkit till botten.',
          'Häll försiktigt över teet i en kopp.',
          'Bladen stannar kvar i kannan.'
        ] },
        // [BILD A2: sedimentation och dekantering, förlopp: 1. en bägare med en grumlig suspension, 2. kornen har sjunkit och bildat ett sediment på botten och vattnet ovanför är klart, 3. bägaren lutas och det klara vattnet hälls försiktigt över i en annan bägare medan sedimentet stannar kvar]
        { typ: 'figur', namn: 'bild', bild: 'img/m8-a2.svg', bredd: 440, hojd: 230, beskrivning: 'Tre steg: en grumlig suspension, kornen har sjunkit till botten och vattnet är klart, och vattnet hälls försiktigt över i en annan bägare medan sedimentet stannar.', bildtext: 'Följ siffrorna. Först sjunker kornen, sedan häller man av.' },
        { typ: 'rubrik', text: 'En centrifug snurrar' },
        { typ: 'text', text: 'En *centrifug* är en maskin som snurrar provrör mycket fort, flera tusen varv per minut. Det som har högst densitet pressas ut mot botten av röret. Det går mycket fortare än att vänta på att det ska sjunka. Att skilja ämnen åt med en centrifug kallas *centrifugering*.' },
        { typ: 'text', text: 'Ett blodprov centrifugeras. Då hamnar de röda blodkropparna på botten. Överst ligger blodplasman, som är gulaktig och har lägre densitet.' },
        // [BILD A3: centrifugering av blod, struktur: till vänster en centrifug sedd ovanifrån med provrören liggande utåt och en pil som visar att det snurrar, till höger ett provrör före (jämnt rött) och efter centrifugering (röda blodkroppar i botten, gulaktig plasma överst), namn på båda lagren]
        { typ: 'figur', namn: 'bild', bild: 'img/m8-a3.svg', bredd: 440, hojd: 236, beskrivning: 'En centrifug sedd ovanifrån med provrör som snurrar, och ett blodprov före och efter centrifugering, med röda blodkroppar i botten och gul plasma överst.', bildtext: 'Efter centrifugeringen ligger blodkropparna i botten.' },
        { typ: 'text', text: 'På mejeriet tar en *mjölkseparator* grädden från mjölken. Skummjölken har högre densitet och pressas utåt. Grädden samlas i mitten. Mjölkseparatorn uppfanns av svensken Gustaf de Laval 1878.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: filtrering skiljer efter kornstorlek, och sedimentation och centrifugering skiljer efter densitet.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Separation är att skilja ämnena i en blandning åt. Det går utan kemisk reaktion.',
          'Varje metod bygger på att ämnena har olika egenskaper.',
          'Filtrering stoppar korn som är större än porerna. Lösta ämnen går igenom.',
          'Vid sedimentation sjunker kornen till botten. Vid dekantering häller du av vätskan.',
          'En centrifug skiljer ämnen efter densitet, mycket snabbare än sedimentation.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
