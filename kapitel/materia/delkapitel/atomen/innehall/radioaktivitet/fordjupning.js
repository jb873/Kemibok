/* 📕 FÖRDJUPNING – ur doc/leveranser/atomen/Kap1-D2-D-Radioaktivitet-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Strålning är inte en enda sak' },
        { typ: 'text', text: 'Standardtexten säger att strålningen kan vara partiklar eller energi, och att kol-14-metoden bygger på att andelen kol-14 i luften är känd. Här ser vi vilka sorters strålning som finns, varför det alls finns kol-14 kvar i luften efter jordens miljarder år, och hur forskarna vet hur mycket kol-14 luften innehöll för länge sedan.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'att det finns tre vanliga sorters strålning: *alfastrålning*, *betastrålning* och *gammastrålning*',
          'att kol-14 hela tiden bildas på nytt högt upp i luften',
          'att kol-14-metoden måste justeras med hjälp av trädens årsringar'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'tre-sorter', titel: 'Tre sorters strålning',
      block: [
        { typ: 'rubrik', text: 'Alfa, beta och gamma' },
        { typ: 'text', text: 'Vid alfastrålning skickar kärnan ut en liten klump med 2 protoner och 2 neutroner, alltså en heliumkärna. Atomnumret minskar då med 2 och masstalet med 4. Vid betastrålning blir en neutron en proton, och en elektron skickas ut. Det är det som händer när kol-14 blir kväve-14. Vid gammastrålning skickar kärnan ut energi i form av strålning som liknar ljus men har mycket mer energi. Då ändras inte antalet protoner eller neutroner.' },
        { typ: 'rubrik', text: 'Strålningen stoppas av olika material' },
        { typ: 'text', text: 'Alfastrålning är tung och långsam och stoppas av ett papper eller av hudens yttersta lager. Den är farlig först om ämnet kommer in i kroppen, till exempel genom luften man andas in. Betastrålning går längre men stoppas av några millimeter aluminium. Gammastrålning går igenom det mesta och kräver tjockt bly eller betong. Därför ser skyddet olika ut beroende på vilken sorts strålning det handlar om.' }
      ]
    },
    {
      id: 'kol-14-i-luften', titel: 'Kol-14 bildas hela tiden på nytt',
      block: [
        { typ: 'rubrik', text: 'Varför finns det kol-14 kvar?' },
        { typ: 'text', text: 'Jorden är 4,5 miljarder år gammal, och kol-14 har en halveringstid på bara 5 700 år. Om allt kol-14 hade funnits från början skulle det ha försvunnit för länge sedan. Att det finns kvar beror på att det hela tiden bildas nytt.' },
        { typ: 'text', text: 'Högt upp i atmosfären träffas luften av partiklar från rymden. När en neutron träffar en kärna av kväve-14 kan den ta en protons plats, och protonen skickas iväg. Kärnan får då 6 protoner och 8 neutroner. Kväve-14 har blivit kol-14. Det är alltså det omvända mot sönderfallet i standardtexten. Kol-14 bildas i luften och sönderfaller i det som har levt, och det är därför det alltid finns en liten och ganska jämn andel kol-14 i luften.' },
        { typ: 'rubrik', text: 'Andelen har varierat, därför används årsringar' },
        { typ: 'text', text: 'Kol-14-metoden förutsätter att man vet hur stor andelen kol-14 i luften var när organismen levde. Den har varierat lite genom historien. Under 1950- och 1960-talen ökade den kraftigt på grund av kärnvapenproven i atmosfären.' },
        { typ: 'text', text: 'Forskarna löser det med träd. Ett träd bildar en årsring varje år, och varje ring innehåller kol från just det året. Genom att mäta kol-14 i årsringar vars ålder man vet, i trä som är upp till över 10 000 år gammalt, har forskarna gjort en tabell över hur andelen har varierat. Med den kan en mätning räknas om till en verklig ålder.' },
        { typ: 'rubrik', text: 'Standardtextens metod är grunden' },
        { typ: 'text', text: 'Det standardtexten beskriver är grunden för hela metoden: andelen kol-14 halveras var 5 700:e år efter att organismen har dött. Justeringen med årsringar gör bara åldern mer exakt. Utan den skulle en ålder ibland bli fel med flera hundra år.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Alfastrålning är en heliumkärna, betastrålning en elektron och gammastrålning ren energi. Alfa stoppas av papper, beta av aluminium och gamma av tjockt bly eller betong.',
          'Kol-14 bildas hela tiden högt upp i luften när neutroner från rymden träffar kväve-14. Därför finns det kvar fast halveringstiden är kort.',
          'Andelen kol-14 i luften har varierat. Forskarna justerar kol-14-metoden med hjälp av trädens årsringar.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
