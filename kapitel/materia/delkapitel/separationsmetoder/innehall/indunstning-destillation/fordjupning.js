/* 📕 FÖRDJUPNING – ur doc/leveranser/separationsmetoder/Kap1-D8-B-Indunstning-och-destillation-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Destillation kan förbättras' },
        { typ: 'text', text: 'Standardtexten visar att ett enda destillationssteg ger ett destillat som fortfarande är en blandning. Här ser vi hur industrin löser det, hur man destillerar ämnen som förstörs av värme och hur världens torra länder får dricksvatten ur havet.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur *fraktionerad destillation* i en kolonn skiljer flera vätskor åt',
          'varför man ibland destillerar vid lågt tryck',
          'hur havsvatten avsaltas med destillation eller med membran'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'kolonn', titel: 'En kolonn gör många destillationer på en gång',
      block: [
        { typ: 'rubrik', text: 'Ångan kondenserar och förångas om och om igen' },
        { typ: 'text', text: 'Ett enda destillationssteg räcker inte för att skilja alkohol och vatten helt. I industrin används därför en hög *kolonn*, ett rör med många bottnar eller fyllnadsmaterial. Ångan stiger uppåt i kolonnen, kyls och kondenserar på vägen, och förångas igen av den varma ånga som kommer underifrån. Varje gång blir ångan lite rikare på ämnet med lägst kokpunkt. Det blir som många destillationer efter varandra i samma rör.' },
        { typ: 'text', text: 'Längst upp i kolonnen kommer det ämne som har lägst kokpunkt, och längre ner kan andra ämnen tas ut. Det kallas *fraktionerad destillation*, och varje del som tas ut kallas en fraktion.' },
        { typ: 'rubrik', text: 'Luft och råolja delas upp i fraktioner' },
        { typ: 'text', text: 'När flytande luft värms upp i en kolonn kommer kväve, som kokar vid −196 °C, ut först. Sedan kommer argon vid −186 °C och syre vid −183 °C. På samma sätt delas råolja upp i fraktioner som gasol, bensin, fotogen och diesel. Bensinen är själv en blandning och kokar över ett temperaturintervall, ungefär 30–200 °C.' }
      ]
    },
    {
      id: 'tryck', titel: 'Lägre tryck ger lägre kokpunkt',
      block: [
        { typ: 'rubrik', text: 'Vakuumdestillation skonar ämnet' },
        { typ: 'text', text: 'I delkapitlet om ämnens egenskaper såg du att vatten kokar vid ungefär 70 °C på Mount Everest, där lufttrycket är lågt. Det används vid destillation. Om man pumpar ut en del av luften ur utrustningen kokar vätskorna vid lägre temperatur. Det kallas vakuumdestillation. Metoden används för ämnen som skulle förstöras eller börja brinna om de värmdes till sin vanliga kokpunkt, till exempel vissa doftämnen och läkemedel.' }
      ]
    },
    {
      id: 'avsaltning', titel: 'Havsvatten kan bli dricksvatten',
      block: [
        { typ: 'rubrik', text: 'Destillation kräver mycket energi' },
        { typ: 'text', text: 'I länder med lite sötvatten, till exempel runt Persiska viken, görs dricksvatten av havsvatten. Det kallas avsaltning. Destillation fungerar, men det går åt mycket energi att förånga stora mängder vatten.' },
        { typ: 'rubrik', text: 'Membran kräver mindre energi' },
        { typ: 'text', text: 'I dag används därför oftast en annan metod. Havsvattnet pressas med mycket högt tryck genom ett membran med så små porer att vattenmolekylerna kommer igenom, men inte saltets joner. Det kallas omvänd osmos. Metoden kräver också energi, men mindre än destillation. Saltet som blir kvar måste tas om hand, eftersom det kan skada livet i havet om det släpps ut på ett ställe.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att destillation skiljer vätskor med olika kokpunkt. Det stämmer. Fördjupningen visar att en kolonn gör skillnaden mycket större, att trycket påverkar kokpunkten och att det finns en annan metod för att avsalta vatten.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'I en kolonn kondenserar och förångas ångan många gånger, och ämnena skiljs åt i fraktioner. Så delas flytande luft och råolja upp. Det kallas fraktionerad destillation.',
          'Vid lägre tryck kokar vätskor vid lägre temperatur. Vakuumdestillation används för ämnen som förstörs av värme.',
          'Havsvatten avsaltas med destillation eller med omvänd osmos, där vattnet pressas genom ett membran som stoppar saltets joner.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
