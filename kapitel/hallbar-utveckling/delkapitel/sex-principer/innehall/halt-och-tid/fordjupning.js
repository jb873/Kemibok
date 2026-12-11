/* 📕 FÖRDJUPNING – ur doc/leveranser/hallbar-utveckling/Kap4-D2-B-Halt-och-tid-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Halt och tid går att räkna med' },
        { typ: 'text', text: 'Standardtexten beskriver halt och tid med ord. Här ser vi två sätt att göra dem mer exakta: skillnaden mellan två sorters ansamling, och ett mått på hur snabbt ett ämne bryts ner.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'varför ”dosen avgör” och skillnaden mellan *bioackumulation* och *biomagnifikation*',
          'vad *halveringstid* betyder för nedbrytning',
          'varför en sjö kan vara svårare att få tillbaka än den var att förstöra'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'dosen', titel: 'Dosen avgör, och halten kan växa i varje led',
      block: [
        { typ: 'rubrik', text: 'Allt är gift i tillräckligt hög dos' },
        { typ: 'text', text: 'Redan på 1500-talet skrev läkaren Paracelsus att det är dosen som avgör om något är ett gift. Även vatten och koksalt är skadliga i mycket stora mängder, och många giftiga ämnen är ofarliga i tillräckligt låga halter. Därför sätter myndigheter gränsvärden, till exempel för hur hög halt av ett ämne dricksvatten får innehålla. Men för vissa ämnen, till exempel en del cancerframkallande ämnen, finns ingen halt som är helt riskfri.' },
        { typ: 'rubrik', text: 'Bioackumulation och biomagnifikation' },
        { typ: 'text', text: 'Standardtexten kallar ansamlingen i rovfåglar för bioackumulation. Mer exakt är det två saker. *Bioackumulation* sker i en och samma organism: halten blir högre än i omgivningen, eftersom upptaget är större än utsöndringen. *Biomagnifikation* sker längs näringskedjan: halten blir högre för varje led, eftersom varje djur äter många djur från ledet under. DDT i rovfåglar är ett resultat av båda. Ämnen som ansamlas på det här sättet är oftast fettlösliga och svårnedbrytbara. Det kommer du att läsa mer om under principen om egenskaper.' }
      ]
    },
    {
      id: 'halveringstid', titel: 'Nedbrytning kan beskrivas med halveringstid',
      block: [
        { typ: 'rubrik', text: 'Hälften i taget' },
        { typ: 'text', text: 'I kapitlet om atomen mötte du halveringstid för radioaktiva isotoper. Många ämnen bryts ner i naturen på ett liknande sätt: under en viss tid bryts ungefär hälften av den mängd som finns kvar ner. Efter en halveringstid finns hälften kvar, efter två en fjärdedel och efter tio ungefär en tusendel. Ett ämne med en halveringstid på några dagar försvinner alltså snabbt. Ett persistent ämne kan ha en halveringstid på många år, och då hinner det ansamlas om utsläppen fortsätter.' },
        { typ: 'rubrik', text: 'Sjön vill inte tillbaka' },
        { typ: 'text', text: 'En grund sjö som har blivit grumlig efter en tröskeleffekt blir inte klar igen bara för att tillförseln av näring minskar till nivån precis före tröskeln. Algerna skuggar bort undervattensväxterna, och fosfor som har samlats i bottnen fortsätter att läcka ut i vattnet. Ofta måste näringen minskas mycket mer än så innan sjön blir klar igen. Vägen tillbaka är alltså längre än vägen dit.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att halten kan bli högre i organismer och att persistenta ämnen finns kvar länge. Det stämmer. Fördjupningen delar upp ansamlingen i två processer och visar att nedbrytning, precis som radioaktivt sönderfall, kan beskrivas med en halveringstid.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Dosen avgör om något är giftigt. Därför finns gränsvärden, men för vissa ämnen finns ingen helt riskfri halt.',
          'Bioackumulation sker i en organism. Biomagnifikation gör att halten ökar för varje led i näringskedjan.',
          'Många ämnen bryts ner med en halveringstid. Efter tio halveringstider finns ungefär en tusendel kvar.',
          'En sjö som har passerat en tröskel kräver mycket mindre näring än före tröskeln för att bli klar igen.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
