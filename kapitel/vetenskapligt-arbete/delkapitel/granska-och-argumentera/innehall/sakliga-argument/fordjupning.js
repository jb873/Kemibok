/* 📕 FÖRDJUPNING – ur doc/leveranser/vetenskapligt-arbete/Kap0-D3-B-Sakliga-argument-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Även argument med fakta kan vara felbyggda' },
        { typ: 'text', text: 'Standardtexten skiljer sakliga argument från osakliga. Men ett argument kan innehålla riktiga fakta och ändå dra fel slutsats. Här ser vi tre vanliga tankefel och när det är rimligt att lita på det en expert säger.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'varför ett enstaka exempel inte räcker som argument',
          'skillnaden mellan *samband* och *orsak*',
          'när en hänvisning till en expert stärker ett argument'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'tankefel', titel: 'Tre tankefel är vanliga',
      block: [
        { typ: 'rubrik', text: 'Ett enstaka exempel säger lite' },
        { typ: 'text', text: '”Förra vintern var kall, så klimatet blir inte varmare” bygger på ett riktigt faktum men drar fel slutsats. En vinter är väder. Klimat är vädret i genomsnitt under minst 30 år, och det är bara över så lång tid man kan se om det blir varmare. På samma sätt säger en enda fotbollsplan där inget granulat hittades i diket inte att granulat aldrig sprids. Ett enstaka exempel kan vara ett undantag.' },
        { typ: 'rubrik', text: 'Att två saker hänger ihop betyder inte att den ena orsakar den andra' },
        { typ: 'text', text: 'Anta att man hittar mer mikroplast i sjöar nära orter med många konstgräsplaner. Det är ett *samband*, men det visar inte säkert att planerna är *orsaken|orsak*. Orter med många planer har ofta också fler människor, mer trafik och mer avlopp, som också kan sprida mikroplast. För att visa orsaken behöver man undersöka själva planen, till exempel genom att mäta granulat i dikena precis intill den. Det är samma tanke som de kontrollerade variablerna i delkapitel 2.' },
        // [BILD B4: ny v3-b4, tre tankefel som punkter under varandra med exempel: ett enstaka exempel – ”förra vintern var kall”; samband som orsak – mer mikroplast nära orter med många planer; fel expert – en känd idrottare om kemikalier, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/v3-b4.svg', bredd: 440, hojd: 152, beskrivning: 'Tre tankefel under varandra. Ett enstaka exempel: förra vintern var kall. Samband som orsak: mer mikroplast nära orter med många planer. Fel expert: en känd idrottare uttalar sig om kemikalier.', bildtext: 'Tre vanliga tankefel. Ett enstaka exempel, ett samband eller ett känt namn räcker inte som belägg.' }
      ]
    },
    {
      id: 'experter', titel: 'En experts ord har betydelse på rätt område',
      block: [
        { typ: 'rubrik', text: 'Experten ska kunna ämnet' },
        { typ: 'text', text: 'Att hänvisa till en expert kan stärka ett argument, men bara om experten kan just det ämnet. En forskare som undersökt mikroplast i sjöar har stor betydelse när det gäller spridningen av granulat. En känd idrottare som säger att granulatet är ofarligt har det inte, hur mycket idrottaren än vet om fotboll. Det är samma fråga som avsändaren i text A.' },
        { typ: 'rubrik', text: 'En forskare är starkare med fler bakom sig' },
        { typ: 'text', text: 'Även forskare kan ha fel. En hänvisning blir starkast när den bygger på vad många oberoende undersökningar har kommit fram till, inte på vad en enda person tycker. Därför är ”forskningen visar” bara ett starkt argument när det går att säga vilken forskning och när flera undersökningar pekar åt samma håll.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att ett sakligt argument bygger på fakta som går att kontrollera. Det stämmer. Fördjupningen visar att fakta också måste användas rätt: ett exempel är inte ett mönster, ett samband är inte en orsak, och en experts ord gäller på expertens eget område.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Ett enstaka exempel kan vara ett undantag och räcker inte för en slutsats.',
          'Att två saker förekommer samtidigt visar inte att den ena orsakar den andra.',
          'En expert stärker ett argument inom sitt eget område, och mest när många undersökningar pekar åt samma håll.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
