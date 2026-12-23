/* 📘 STANDARD – ur doc/leveranser/hallbar-utveckling/Kap4-D1-C-Forsiktighetsprincipen-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det kan ta lång tid att upptäcka att ett ämne är skadligt' },
        { typ: 'text', text: 'Det kan ta lång tid att upptäcka att ett ämne skadar människor eller miljö. Om det finns skäl att misstänka en risk kan vi minska den redan medan forskare undersöker hur stor den är. Det är tanken bakom försiktighetsprincipen.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad *försiktighetsprincipen* är och var den finns i svensk lag',
          'vad asbest, freoner och DDT visar om att vänta för länge',
          'hur principen används för PFAS i dag'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'grundtanken', titel: 'Man ska förebygga skador även när riskerna är osäkra',
      block: [
        { typ: 'rubrik', text: 'Försiktighetsprincipen bygger på en enkel tanke' },
        { typ: 'text', text: '*Försiktighetsprincipen* innebär att vi ska förebygga skador på människor och miljö även när det finns vetenskaplig osäkerhet kring riskerna. När det finns skäl att tro att något kan orsaka skada behöver vi alltså agera innan alla bevis finns. Att minska utsläppen av ett ämne medan forskare undersöker dess effekter är ett exempel på en *försiktighetsåtgärd*.' },
        { typ: 'text', text: 'Det kan ta många år att visa att ett ämne orsakar en viss skada. En sjukdom kan utvecklas långsamt, och ett ämne som släpps ut kan hinna spridas över stora områden. Om man väntar på fullständiga bevis kan skadan redan ha uppstått och vara svår att reparera.' },
        // [BILD C1: att vänta på bevis eller agera i tid, förlopp med numrerade steg]
        { typ: 'figur', namn: 'bild', bild: 'img/h1-c1.svg', bredd: 440, hojd: 212, beskrivning: 'Två tidslinjer. Utan försiktighet: misstanke, ämnet används och sprids i många år, sedan bevis och förbud. Med försiktighet: misstanke, försiktighetsåtgärd direkt, forskningen fortsätter.', bildtext: 'Utan försiktighet hinner ämnet spridas medan bevisen samlas. Med försiktighet minskar man risken direkt och forskar vidare.' },
        { typ: 'rubrik', text: 'Principen finns i miljöbalken' },
        { typ: 'text', text: 'Principen finns i den svenska *miljöbalken*, som innehåller regler för att skydda människors hälsa och miljön. Den som driver en verksamhet, till exempel använder eller säljer kemiska produkter, ska vidta de försiktighetsåtgärder som behövs redan när det finns skäl att anta att verksamheten kan orsaka skada. Vilka åtgärder som behövs beror på risken och på hur produkterna används.' }
      ]
    },
    {
      id: 'historien', titel: 'Historien visar vad som händer när man inte är försiktig',
      block: [
        { typ: 'rubrik', text: 'Tre ämnen användes länge innan skadorna blev tydliga' },
        { typ: 'text', text: 'Asbest, freoner och DDT visar vad som kan hända när försiktighetsåtgärder dröjer. De användes i stor skala, och användningen hann pågå länge innan skadornas omfattning blev tydlig.' },
        { typ: 'rubrik', text: 'Asbest och freoner användes i årtionden' },
        { typ: 'text', text: '*Asbest* är ett samlingsnamn för fibriga mineral. Asbest användes länge som isolering och brandskydd i byggnader. Om fibrer frigörs från materialet kan de hamna i luften och andas in. De kan orsaka allvarliga lungsjukdomar som visar sig först flera årtionden senare. Sverige införde ett generellt förbud mot att använda asbest i början av 1980-talet.' },
        { typ: 'text', text: '*Freoner|freon* användes bland annat i kylskåp och sprayflaskor. De ansågs länge ofarliga vid vanlig användning. Senare upptäckte forskare att vissa freoner kunde nå högt upp i atmosfären och bidra till att bryta ner *ozonlagret|ozonskiktet*. Det är ett lager i atmosfären som skyddar livet på jorden genom att fånga upp en stor del av solens skadliga ultravioletta strålning. År 1987 antogs en internationell överenskommelse om att stegvis fasa ut användningen av ämnen som bryter ner ozonlagret.' },
        { typ: 'rubrik', text: 'DDT samlades i näringskedjorna' },
        { typ: 'text', text: '*DDT* användes för att bekämpa insekter. Ämnet bryts ner mycket långsamt och kan därför finnas kvar länge i miljön. När djur äter växter eller andra djur kan DDT föras vidare i en *näringskedja*, där varje led är föda åt nästa. Rovfåglar kan få i sig DDT från många bytesdjur. Hos vissa rovfåglar blev äggskalen tunnare, vilket gjorde att äggen lättare gick sönder under ruvningen. DDT förbjöds i Sverige på 1970-talet.' },
        // [BILD C2: DDT i en näringskedja, förlopp med numrerade steg]
        { typ: 'figur', namn: 'bild', bild: 'img/h1-c2.svg', bredd: 440, hojd: 226, beskrivning: 'En näringskedja i fyra steg: insekter och plankton, små fiskar, större fiskar, rovfågel. Prickar visar att mängden DDT ökar för varje steg. Under rovfågeln ett ägg med tunt sprucket skal.', bildtext: 'DDT bryts ner långsamt och förs vidare när djur äter andra djur. Rovfågeln högst upp får i sig mest.' }
      ]
    },
    {
      id: 'pfas', titel: 'PFAS är ett exempel där principen används i dag',
      block: [
        { typ: 'rubrik', text: 'PFAS kan ge ytor som stöter bort både vatten och fett' },
        { typ: 'text', text: '*PFAS* är ett samlingsnamn för tusentals ämnen. Vissa av dem används för att ge material ytor som stöter bort vatten och fett, till exempel i regnkläder och pizzakartonger. PFAS har också använts i beläggningar på stekpannor och i brandskum. Ämnena är mycket svåra att bryta ner fullständigt. När de väl har spridits kan de därför finnas kvar länge. PFAS har påträffats i jord, i dricksvatten och i människors blod.' },
        // [BILD C3: hur PFAS sprids från produkter till människor, förlopp med numrerade steg]
        { typ: 'figur', namn: 'bild', bild: 'img/h1-c3.svg', bredd: 440, hojd: 186, beskrivning: 'Fyra steg: produkter som regnjacka, stekpanna, pizzakartong och brandskum, sedan jord och vatten, dricksvatten och människors blod. PFAS bryts nästan inte ner.', bildtext: 'PFAS från produkter når jord och vatten och därifrån dricksvatten och människor. Eftersom ämnena nästan inte bryts ner finns de kvar länge.' },
        { typ: 'rubrik', text: 'Myndigheterna agerar innan allt är känt' },
        { typ: 'text', text: 'För de flesta PFAS finns det fortfarande för lite kunskap för att bedöma exakt hur skadliga de är. Vissa PFAS omfattas redan av begränsningar. Myndigheter arbetar också med ett förslag om en bredare begränsning som omfattar ämnena som grupp. På så sätt kan utsläppen minska medan forskningen fortsätter, utan att varje ämne först måste undersökas för sig. Vilka begränsningar som behövs kan bero på hur ämnena används och vilka alternativ som finns.' },
        { typ: 'text', text: 'Försiktighetsprincipen innebär att åtgärder anpassas efter den risk som finns. När en skada kan bli svår att reparera är det bättre att vara försiktig tidigt än att upptäcka skadan för sent.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Försiktighetsprincipen innebär att man förebygger skador på människor och miljö redan när det finns skäl att misstänka en risk, utan att vänta på fullständiga bevis.',
          'Principen finns i den svenska miljöbalken. Den som använder eller säljer kemiska produkter ska vidta de försiktighetsåtgärder som behövs.',
          'Asbest, freoner och DDT användes länge innan skadorna blev tydliga. Asbest gav lungsjukdomar, freoner bröt ner ozonlagret och DDT samlades i näringskedjorna.',
          'PFAS är tusentals svårnedbrytbara ämnen. De begränsas nu som grupp medan forskningen fortsätter.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
