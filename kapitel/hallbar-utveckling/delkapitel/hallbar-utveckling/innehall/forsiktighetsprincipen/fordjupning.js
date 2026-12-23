/* 📕 FÖRDJUPNING – ur doc/leveranser/hallbar-utveckling/Kap4-D1-C-Forsiktighetsprincipen-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Varningarna kom ofta långt före förbuden' },
        { typ: 'text', text: 'Standardtexten visar att asbest, freoner och DDT användes länge innan skadorna blev tydliga. Men i alla tre fallen fanns det varningar långt innan ämnena förbjöds. Här ser vi hur lång tiden var, och vilka regler som i dag ska göra den kortare.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'att det ofta gick lång tid från den första varningen till ett förbud',
          'vad *bevisbörda* och *produktvalsprincipen* betyder',
          'varför ett farligt ämne inte alltid ska bytas mot ett liknande ämne'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'varningar', titel: 'De första varningarna kom tidigt',
      block: [
        { typ: 'rubrik', text: 'Asbest: nästan hundra år' },
        { typ: 'text', text: 'Redan i slutet av 1800-talet rapporterade yrkesinspektörer i Storbritannien att arbetare som hanterade asbest blev sjuka i lungorna. Under 1900-talet kom allt fler bevis. Ändå användes asbest i byggnader i Sverige ända tills förbudet i början av 1980-talet. Eftersom sjukdomarna visar sig årtionden senare drabbas människor fortfarande, och asbest finns kvar i många äldre hus.' },
        { typ: 'rubrik', text: 'Freoner och DDT: ett tiotal år' },
        { typ: 'text', text: 'År 1974 varnade två kemister för att freoner kunde bryta ner ozonlagret. Många tvivlade på varningen, men mätningar bekräftade den, och Montrealprotokollet kom 1987. Kemisterna fick senare Nobelpriset i kemi för sin forskning. För DDT blev varningen känd för en bred allmänhet genom boken ”Tyst vår” av den amerikanska biologen Rachel Carson, som kom ut 1962. Sverige förbjöd DDT 1970.' },
        { typ: 'rubrik', text: 'Mönstret är detsamma' },
        { typ: 'text', text: 'I alla tre fallen fanns det skäl att misstänka en risk långt innan förbudet kom. Det var just den tiden försiktighetsprincipen ska korta.' }
      ]
    },
    {
      id: 'ansvaret', titel: 'Principen lägger ansvaret på den som använder ämnet',
      block: [
        { typ: 'rubrik', text: 'Bevisbördan ligger på verksamheten' },
        { typ: 'text', text: 'Miljöbalken innehåller mer än försiktighetsprincipen. Enligt lagen är det den som driver en verksamhet som ska kunna visa att den följer reglerna och tar hänsyn till riskerna. Det kallas att *bevisbördan|bevisbörda* ligger på verksamheten. Det är alltså inte myndigheterna som först måste bevisa att ett ämne är farligt.' },
        { typ: 'rubrik', text: 'Byt till något mindre farligt' },
        { typ: 'text', text: 'I miljöbalken finns också *produktvalsprincipen*. Den säger att man ska undvika kemiska produkter som kan vara farliga, om de kan ersättas med produkter som är mindre farliga. Principen kallas ibland utbytesprincipen.' },
        { typ: 'rubrik', text: 'Ett byte kan bli fel' },
        { typ: 'text', text: 'Ett byte hjälper bara om det nya ämnet verkligen är mindre farligt. När några av de mest kända PFAS begränsades bytte många tillverkare till andra PFAS med kortare kolkedjor. De nya ämnena är också mycket svåra att bryta ner, och de sprids ännu lättare med vatten. Det är ett av skälen till att myndigheterna i dag vill begränsa PFAS som grupp: annars kan ett farligt ämne bytas mot ett nästan likadant.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten beskriver försiktighetsprincipen som att man agerar innan allt är bevisat. Det stämmer. Fördjupningen visar hur principen fungerar i praktiken: ansvaret ligger på den som använder ämnet, farliga ämnen ska bytas mot mindre farliga, och ett byte måste granskas så att det inte bara flyttar problemet.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'För asbest, freoner och DDT kom de första varningarna långt före förbuden: för asbest nästan hundra år, för freoner och DDT ett tiotal år.',
          'Enligt miljöbalken ligger bevisbördan på den som driver en verksamhet, inte på myndigheterna.',
          'Produktvalsprincipen säger att farliga kemiska produkter ska bytas mot mindre farliga när det går.',
          'Ett byte kan bli fel om det nya ämnet liknar det gamla. Därför vill myndigheterna begränsa PFAS som grupp.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
