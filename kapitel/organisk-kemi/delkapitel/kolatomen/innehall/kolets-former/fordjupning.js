/* 📕 FÖRDJUPNING – ur doc/leveranser/kolatomen/Kap2-D1-B-Kolets-former-alla-nivaer-v3.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Kolets former har en historia' },
        { typ: 'text', text: 'Standardtexten ställer kolets former sida vid sida. Här ser vi att diamanten egentligen inte är den stabila formen, hur kemister bevisade att en diamant är kol, och vad som egentligen händer när aktivt kol fångar ett gift.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'varför diamant är *metastabil*, och varför högt tryck ger diamant',
          'hur en brinnande diamant visade att diamant är kol, och hur konstgjorda diamanter tillverkas',
          'skillnaden mellan *adsorption* och *absorption*'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'metastabil', titel: 'Diamanter är inte för evigt',
      block: [
        { typ: 'rubrik', text: 'Grafit är den stabila formen' },
        { typ: 'text', text: 'Standardtexten ställer diamant och grafit sida vid sida som två likvärdiga former av kol. Det är en rimlig bild, men den döljer något överraskande: de två formerna är inte lika stabila.' },
        { typ: 'text', text: 'Vid vanligt tryck och vanlig temperatur är grafit den stabilaste formen av kol. Diamanten ligger högre i energi. Det betyder att en diamant, kemiskt sett, långsamt borde omvandlas till grafit.' },
        { typ: 'text', text: 'Att det inte märks beror inte på att omvandlingen är omöjlig, utan på att den är extremt långsam. För att komma igång måste ett stort antal bindningar brytas samtidigt, och den tröskeln passeras i princip aldrig vid rumstemperatur. Omvandlingen tar längre tid än jordens ålder.' },
        { typ: 'rubrik', text: 'Högt tryck ger den tätare formen' },
        { typ: 'text', text: 'Diamant har densiteten 3,5 g/cm³ och grafit 2,3 g/cm³. Diamantens nätverk packar alltså atomerna tätare. Vid mycket högt tryck blir den tätare formen den stabila. Därför bildas diamanter djupt nere i jordens mantel, där trycket är enormt. De diamanter vi hittar har förts upp till ytan av vulkanisk aktivitet och sitter sedan fast i sin form.' },
        { typ: 'text', text: 'Ett ämne som ligger kvar i en form som inte är den mest stabila kallas *metastabilt|metastabil*.' }
      ]
    },
    {
      id: 'diamantens-kol', titel: 'En brinnande diamant visade att diamant är kol',
      block: [
        { typ: 'rubrik', text: 'Diamanten försvann i lågan' },
        { typ: 'text', text: 'Att diamant och sot skulle vara samma grundämne var länge svårt att tro. År 1772 lät den franske kemisten Antoine Lavoisier fokusera solljus på en diamant med ett stort brännglas. Diamanten brann upp och bildade en gas som grumlade kalkvatten, alltså koldioxid. År 1797 visade engelsmannen Smithson Tennant att diamant och träkol ger lika mycket koldioxid när de brinner, om man utgår från samma massa. Slutsatsen var att diamant är rent kol.' },
        { typ: 'rubrik', text: 'Den första konstgjorda diamanten gjordes i Stockholm' },
        { typ: 'text', text: 'Om diamant bildas under högt tryck borde man kunna tillverka den. I februari 1953 lyckades forskare vid företaget ASEA i Stockholm göra det, med en press som gav ett tryck på tiotusentals gånger lufttrycket. Projektet var hemligt, och det var det amerikanska företaget General Electric som blev känt för upptäckten när det berättade om sina diamanter 1955. I dag tillverkas diamanter också på ett annat sätt: de får växa lager för lager ur en gas som innehåller kol, vid lågt tryck. Sådana diamanter går inte att skilja från naturliga med blotta ögat.' }
      ]
    },
    {
      id: 'adsorption', titel: 'Aktivt kol fångar ämnen på ytan',
      block: [
        { typ: 'rubrik', text: 'Adsorption är inte absorption' },
        { typ: 'text', text: 'Standardtexten säger att ämnen fastnar på ytan i aktivt kol. Formuleringen är vald med avsikt, för det är lätt att tro något annat: att kolet suger upp giftet ungefär som en svamp suger upp vatten.' },
        { typ: 'text', text: 'Det är två olika saker, och de har olika namn. När ett ämne tas upp i ett material och fördelar sig genom hela dess volym kallas det *absorption*. Svampen som suger upp vatten absorberar. När ett ämne i stället fastnar på en yta och stannar där kallas det *adsorption*. Det är vad aktivt kol gör. Molekylerna binder till porernas insida och tränger aldrig in i själva kolet.' },
        { typ: 'rubrik', text: 'Det är ytan som avgör' },
        { typ: 'text', text: 'Skillnaden är inte bara språklig. Vid absorption avgörs kapaciteten av materialets volym: en större svamp rymmer mer vatten. Vid adsorption avgörs den av materialets yta.' },
        { typ: 'text', text: 'Det förklarar varför aktivt kol tillverkas som det gör. Porerna tillför ingen massa, de tillför yta. Ett gram kan nå 500 till 1 500 kvadratmeter. Ett massivt kolstycke med samma massa skulle ha en yta på några kvadratcentimeter och vore i stort sett verkningslöst.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten behandlar diamant och grafit som två former av samma grundämne och säger att ämnen fastnar på ytan i aktivt kol. Det stämmer. Fördjupningen visar att formerna inte är lika stabila, att det krävdes en brinnande diamant för att visa att de är samma grundämne, och att det finns ett eget begrepp för att fastna på en yta.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Grafit är kolets stabilaste form vid vanligt tryck. Diamant är metastabil och bildas där trycket är mycket högt, eftersom den har högre densitet.',
          'Lavoisier brände en diamant 1772, och Tennant visade 1797 att diamant är rent kol. ASEA i Stockholm tillverkade den första konstgjorda diamanten 1953.',
          'Aktivt kol adsorberar: ämnena fastnar på porernas yta. Vid absorption tas ämnet upp i hela materialets volym.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
