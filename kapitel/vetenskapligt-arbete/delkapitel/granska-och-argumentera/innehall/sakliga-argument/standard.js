/* 📘 STANDARD – ur doc/leveranser/vetenskapligt-arbete/Kap0-D3-B-Sakliga-argument-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En fotbollsplan kan bli en miljöfråga' },
        { typ: 'text', text: 'På kommunens fotbollsplan med konstgräs ligger små gummikorn mellan grässtråna. Kornen kallas *gummigranulat*, och en del av dem följer med regnvatten, skor och kläder ut i naturen som mikroplast. Kommunen ska nu bestämma om gummigranulatet ska ersättas med ett annat material eller om hela planen ska bytas mot naturgräs.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'skillnaden mellan ett påstående och ett argument',
          'hur man utvecklar ett argument med naturvetenskapliga fakta',
          'skillnaden mellan naturvetenskapliga argument, ekonomiska argument och värderingar',
          'hur man känner igen och bemöter osakliga argument'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'argument', titel: 'Ett argument ger stöd åt ett påstående',
      block: [
        { typ: 'rubrik', text: 'Ett påstående behöver en motivering' },
        { typ: 'text', text: 'Ett *påstående* säger hur något är eller borde vara. I diskussionen om fotbollsplanen skulle någon kunna säga ”Kommunen borde byta ut gummigranulatet”. Påståendet talar om vad personen anser att kommunen ska göra, men inte varför, och för att motivera sin uppfattning behöver personen argument. Ett *argument* är ett skäl som stöder eller talar emot ett påstående. Ett argument för att byta ut gummigranulatet är att det sprids från planen och hamnar i naturen, och ett argument emot är att det kostar mycket pengar att byta material.' },
        // [BILD B1: ny v3-b1, påståendet ”Kommunen borde byta ut gummigranulatet” överst och under det fyra punkter under varandra: för – mindre spridning av mikroplast; för – mindre plast som samlas i naturen; emot – kostnaden för bytet; emot – risken för sämre spelegenskaper med ett annat material, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/v3-b1.svg', bredd: 440, hojd: 242, beskrivning: 'Påståendet kommunen borde byta ut gummigranulatet överst, och under det fyra punkter. För: mindre spridning av mikroplast. För: mindre plast som samlas i naturen. Emot: kostnaden för bytet. Emot: risken för sämre spelegenskaper med ett annat material.', bildtext: 'Samma påstående kan ha argument både för och emot.' },
        { typ: 'rubrik', text: 'Ett sakligt argument bygger på fakta som går att kontrollera' },
        { typ: 'text', text: 'Ett *sakligt argument* bygger på uppgifter som går att kontrollera genom observationer, mätningar eller undersökningar. Det blir ofta starkare om man utvecklar det i flera led och förklarar vilka följder något får. Ett enkelt argument är att gummigranulat sprids i naturen. Ett mer utvecklat argument kan låta så här: ”När det regnar kan gummigranulat följa med vattnet från fotbollsplanen till diken och vidare till sjöar. Eftersom plast bryts ner mycket långsamt kan den bli kvar i sjöarna under lång tid. Genom att byta till ett material som inte bildar mikroplast kan kommunen minska spridningen.” Här förklaras både hur plasten sprids och varför materialets egenskaper gör spridningen till ett miljöproblem.' }
      ]
    },
    {
      id: 'sorters-argument', titel: 'Olika sorters argument har betydelse för ett beslut',
      block: [
        { typ: 'rubrik', text: 'Naturvetenskapliga argument handlar om hur naturen fungerar' },
        { typ: 'text', text: 'När en kommun fattar ett beslut tar den hänsyn till flera sorters argument. De kan bygga på kunskaper från olika ämnen, men också på vad människor tycker är viktigt. Ett *naturvetenskapligt argument* bygger på fakta om till exempel ämnen, material och miljö. Att gummigranulat kan följa med regnvatten och bli kvar länge i naturen är ett sådant argument.' },
        { typ: 'text', text: 'Ett *ekonomiskt argument* handlar om kostnader eller besparingar, till exempel att kommunen måste betala för att ta bort det gamla materialet och köpa in ett nytt. Ett argument kan också bygga på en *värdering*, alltså en uppfattning om vad som är önskvärt eller viktigt, som att alla barn i kommunen ska kunna spela fotboll året runt. Alla tre sorterna kan ha betydelse för kommunens beslut, men i kemi är det förmågan att använda naturvetenskapliga argument som prövas.' },
        // [BILD B2: ny v3-b2, tre punkter under varandra med exempel från fotbollsplanen: naturvetenskap – spridning av mikroplast; ekonomi – kostnaden för att byta material; värdering – barns möjlighet att spela fotboll året runt, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/v3-b2.svg', bredd: 440, hojd: 100, beskrivning: 'Tre sorters argument under varandra. Naturvetenskap: spridning av mikroplast. Ekonomi: kostnaden för att byta material. Värdering: barns möjlighet att spela fotboll året runt.', bildtext: 'Argument kan bygga på naturvetenskap, ekonomi eller värderingar.' },
        { typ: 'rubrik', text: 'Ett material kan ha både fördelar och nackdelar' },
        { typ: 'text', text: 'För att kunna bedöma olika alternativ jämför man både nyttan och riskerna. En plan med naturgräs sprider ingen mikroplast från själva gräset. Samtidigt behöver naturgräs klippas, vattnas och ibland gödslas, och det tål oftast inte lika många timmars spel som konstgräs innan underlaget blir slitet. Naturvetenskapen kan hjälpa kommunen att ta reda på vilka följder de olika alternativen får. Hur stor betydelse miljön, kostnaderna och möjligheten att spela fotboll ska ha är däremot också en fråga om värderingar, och därför kan naturvetenskapen ensam inte avgöra vilket beslut kommunen bör fatta.' }
      ]
    },
    {
      id: 'osakligt', titel: 'Osakliga argument går att känna igen',
      block: [
        { typ: 'rubrik', text: 'Känsloladdade ord kan ersätta sakliga förklaringar' },
        { typ: 'text', text: 'Ett *osakligt argument* bygger på till exempel överdrifter, känslor eller påståenden som saknar stöd. Ett vanligt sätt att påverka andra är att använda *känsloladdade ord* som väcker starka känslor hos den som lyssnar. Att kalla konstgräsplanen en ”giftig gummimatta” eller motståndarna till konstgräs ”miljöfanatiker” säger ingenting om hur stora miljöriskerna är. Även ett argument som låter naturvetenskapligt kan vara osakligt, till exempel ”Granulatet innehåller kemikalier och är därför farligt”. Som du läste i förra delkapitlet består allt material av kemiska ämnen. För att argumentet ska bli sakligt behöver man säga vilket ämne det gäller, hur mycket av det som finns och vilka skador det kan orsaka.' },
        { typ: 'rubrik', text: 'Ett argument ska bemötas med fakta' },
        { typ: 'text', text: 'Påståendet ”Det har alltid fungerat bra, så det finns inget problem” bygger på vana och erfarenhet. Att planen har varit bra att spela på säger ingenting om hur mycket mikroplast som har spridits från den. Ett annat exempel är att avfärda någon med orden ”Han är ju bara en fotbollstränare”. Ett sådant *personangrepp* riktar sig mot den som framför argumentet och säger ingenting om huruvida argumentet stämmer. Ett sakligt bemötande innebär att man granskar argumentet och använder fakta som stöder eller motsäger det. I nästa text lär du dig hur flera argument sätts samman till en egen argumenterande text.' },
        // [BILD B3: ny v3-b3, två punkter under varandra: osakligt – ”Den där giftiga gummimattan måste bort”; sakligt – ”En undersökning av dikena runt planen kan visa hur mycket granulat som har spridits”, jämförelse]
        { typ: 'figur', namn: 'bild', bild: 'img/v3-b3.svg', bredd: 440, hojd: 122, beskrivning: 'Två punkter under varandra. Osakligt: den där giftiga gummimattan måste bort. Sakligt: en undersökning av dikena runt planen kan visa hur mycket granulat som har spridits.', bildtext: 'Ett osakligt uttryck förklarar ingenting. Ett sakligt bemötande går att pröva.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Ett påstående säger hur något är eller borde vara. Ett argument ger skäl för eller emot påståendet.',
          'Ett sakligt argument bygger på fakta som går att kontrollera.',
          'Ett argument blir starkare när man förklarar samband och följder i flera led.',
          'Naturvetenskapliga fakta, ekonomi och värderingar kan tillsammans påverka ett beslut.',
          'Osakliga argument känns igen på överdrifter, känsloladdade ord, personangrepp och brist på belägg.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
