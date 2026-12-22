/* 📕 FÖRDJUPNING – ur doc/leveranser/hallbar-utveckling/Kap4-D4-F-Atervinning-och-livscykelanalys-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Svaret beror på frågan' },
        { typ: 'text', text: 'Standardtexten säger att livscykelanalyser kan ge olika resultat. Här ser vi varför, med ett räkneexempel. Till sist ser vi hur kemister kan minska miljöproblemen redan när ett ämne tillverkas, inte först när det har blivit avfall.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad en *systemgräns* är och hur den påverkar resultatet',
          'hur man räknar ut hur många gånger en tygkasse måste användas',
          'vad *grön kemi* är'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'systemgranser', titel: 'Systemgränserna avgör resultatet',
      block: [
        { typ: 'rubrik', text: 'Vad räknas med' },
        { typ: 'text', text: 'Den som gör en livscykelanalys måste bestämma vad som ska räknas med. Den gränsen kallas *systemgräns*. Det gäller till exempel om transporten från fabriken till affären ska räknas med eller bara tillverkningen, och om man ska räkna med att en plastpåse används igen som soppåse, så att man slipper köpa en ny soppåse. Sådana val kan ändra resultatet mycket. Därför ska en seriös analys redovisa sina systemgränser och antaganden, så att andra kan granska dem.' },
        { typ: 'rubrik', text: 'Räkneexempel: tygkassen' },
        { typ: 'text', text: 'Den danska miljömyndigheten jämförde 2018 olika bärkassar. När man bara räknar med klimatpåverkan kom den fram till att en tygkasse av bomull behöver användas omkring 50 gånger för att bli lika bra som en tunn plastpåse som används en gång. Det går att förstå med en enkel uträkning. Om tillverkningen av tygkassen ger 50 gånger så stora utsläpp av koldioxidekvivalenter som tillverkningen av plastpåsen, blir utsläppen per gång lika stora först när tygkassen har använts 50 gånger. Använder man den 200 gånger blir utsläppen per gång bara en fjärdedel av plastpåsens.' },
        { typ: 'text', text: 'Men samma studie visade också att svaret blir ett annat när man räknar med andra slags miljöpåverkan, som vattenförbrukning och gifter från bomullsodlingen. Då behövde tygkassen användas betydligt fler gånger. Resultatet beror alltså både på systemgränserna och på vilken miljöpåverkan man väljer att jämföra. Det betyder inte att livscykelanalyser är meningslösa, utan att man måste läsa dem noga.' }
      ]
    },
    {
      id: 'gronkemi', titel: 'Grön kemi förebygger problemen',
      block: [
        { typ: 'rubrik', text: 'Säkrare redan från början' },
        { typ: 'text', text: '*Grön kemi* är ett sätt att tänka när kemikalier och material tas fram. Kemisterna Paul Anastas och John Warner formulerade 1998 tolv principer för grön kemi. Grundtanken är att det är bättre att inte skapa farliga ämnen och avfall än att ta hand om dem efteråt. Det är samma tanke som överst i avfallstrappan, fast i kemins egen skala. Några av principerna är:' },
        { typ: 'punkter', punkter: [
          'Avfall ska förebyggas, inte tas om hand i efterhand.',
          'Så många som möjligt av atomerna i utgångsämnena ska hamna i produkten och inte bli avfall. Det kallas *atomekonomi*.',
          'Lösningsmedel och andra hjälpämnen ska vara så ofarliga som möjligt, till exempel vatten i stället för giftiga lösningsmedel.',
          'Råvarorna ska helst vara förnybara.',
          'Ämnen ska utformas så att de bryts ner till ofarliga ämnen när de har gjort sin nytta.'
        ] },
        { typ: 'rubrik', text: 'Kopplingen till hela kapitlet' },
        { typ: 'text', text: 'Den sista principen är motsatsen till det som gick fel med freonerna, PCB och plasten: ämnen som var så stabila att de stannade i naturen i årtionden. Grön kemi använder alltså kunskapen om ämnens egenskaper och om försiktighetsprincipen redan på ritbordet.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att en tygkasse måste användas många gånger och att livscykelanalyser kan ge olika svar. Det stämmer. Fördjupningen visar hur räkningen går till och att svaret beror på systemgränserna och på vilken miljöpåverkan som jämförs. Grön kemi visar att problemen också kan förebyggas redan när ett ämne tas fram.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Systemgränsen bestämmer vad som räknas med i en livscykelanalys. Olika systemgränser kan ge olika resultat.',
          'Om en tygkasse ger 50 gånger så stora utsläpp vid tillverkningen som en plastpåse, måste den användas 50 gånger för att utsläppen per gång ska bli lika stora.',
          'Grön kemi förebygger avfall och farliga ämnen redan när ämnen tas fram, till exempel genom atomekonomi, ofarliga lösningsmedel och ämnen som bryts ner.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
