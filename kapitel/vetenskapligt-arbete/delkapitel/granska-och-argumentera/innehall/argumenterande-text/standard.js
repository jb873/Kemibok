/* 📘 STANDARD – ur doc/leveranser/vetenskapligt-arbete/Kap0-D3-C-Att-skriva-en-argumenterande-text-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En åsikt blir starkare med välutvecklade argument' },
        { typ: 'text', text: 'Kommunen ska fatta beslut om fotbollsplanen med konstgräs. Några föreslår att gummigranulatet ska bytas mot ett annat material, medan andra vill behålla det eller göra om hela planen till naturgräs. För att övertyga andra om sin uppfattning behöver man kunna använda fakta och förklara vilka följder de olika alternativen får.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur man använder ett faktablad för att hitta argument',
          'hur en argumenterande text byggs upp',
          'hur man utvecklar naturvetenskapliga argument i flera led',
          'hur man bemöter ett motargument och avslutar sin text'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'faktablad', titel: 'Faktabladet ger underlag för argumenten',
      block: [
        { typ: 'rubrik', text: 'Fakta kan användas för att stödja olika uppfattningar' },
        { typ: 'text', text: 'En *argumenterande text* är en text där man tar ställning i en fråga och stöder sin åsikt med argument. I kemi handlar det ofta om samhällsfrågor där kunskaper om ämnen, material och miljö behövs för att bedöma olika alternativ. På nationella prov i kemi får eleven ofta ett faktablad som underlag, med uppgifter som kan användas för att argumentera för olika ståndpunkter. Här är ett påhittat faktablad för exemplet med konstgräsplanen.' },
        { typ: 'text', text: 'Faktablad om konstgräs och naturgräs:' },
        { typ: 'punkter', punkter: [
          'Gummigranulat är små korn av gummi som räknas som mikroplast.',
          'Granulat sprids från planen med regnvatten, snöröjning, skor och kläder.',
          'Plast bryts ner mycket långsamt i naturen.',
          'Det finns andra fyllnadsmaterial, till exempel kork och sand, som inte är plast. De kan ge något sämre spelegenskaper.',
          'En konstgräsplan kan användas fler timmar per vecka än en naturgräsplan.',
          'Naturgräs behöver klippas, vattnas och ibland gödslas.',
          'Att byta material kostar pengar.'
        ] },
        { typ: 'rubrik', text: 'Uppgifterna kan sorteras i argument för och emot' },
        { typ: 'text', text: 'Det första steget är att läsa hela faktabladet och sortera uppgifterna. Om förslaget är att byta gummigranulatet mot kork eller sand kan sorteringen se ut så här.' },
        { typ: 'text', text: 'För att byta material:' },
        { typ: 'punkter', punkter: [
          'spridningen av mikroplast från fyllnadsmaterialet minskar',
          'mindre svårnedbrytbar plast hamnar i naturen',
          'konstgräsplanen kan behållas och användas många timmar'
        ] },
        { typ: 'text', text: 'Emot att byta material:' },
        { typ: 'punkter', punkter: [
          'det kostar pengar att ta bort granulatet och köpa nytt material',
          'kork och sand kan ge sämre spelegenskaper'
        ] },
        // [BILD C1: ny v3-c1, uppgifterna från faktabladet sorterade i två grupper under varandra: argument för ett byte, följda av argument emot ett byte, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/v3-c1.svg', bredd: 440, hojd: 220, beskrivning: 'Uppgifterna från faktabladet i två grupper under varandra. För att byta material: spridningen av mikroplast minskar, mindre svårnedbrytbar plast hamnar i naturen, konstgräsplanen kan behållas. Emot: det kostar pengar, och kork och sand kan ge sämre spelegenskaper.', bildtext: 'Uppgifterna i faktabladet kan sorteras i argument för och emot ett byte.' },
        { typ: 'text', text: 'När man skriver sin text använder man uppgifterna med egna ord och förklarar vad de betyder, så det räcker inte att skriva av faktabladet. Man kan också använda egna kemikunskaper för att utveckla resonemanget. Att plast bryts ner långsamt kan till exempel förklaras med att nedbrytarna i naturen har svårt att bryta ner de långa kedjor som plast består av.' }
      ]
    },
    {
      id: 'uppbyggnad', titel: 'En argumenterande text har en tydlig uppbyggnad',
      block: [
        { typ: 'rubrik', text: 'Ställningstagandet visar vilken uppfattning man har' },
        { typ: 'text', text: 'Ett *ställningstagande* innebär att man väljer vilken uppfattning man ska argumentera för. Det ska framgå redan i början av texten, så att läsaren förstår vad argumenten ska stödja. En argumenterande text kan byggas upp av fyra delar:' },
        { typ: 'punkter', punkter: [
          'ställningstagande – den uppfattning man har valt',
          'argument – de fakta och förklaringar som stöder ställningstagandet',
          'motargument och bemötande – en annan uppfattning och ett svar på den',
          'avslutning – en sammanfattning där man återkommer till sitt ställningstagande'
        ] },
        { typ: 'text', text: 'En tydlig inledning kan vara ”Jag anser att kommunen bör byta ut gummigranulatet mot kork eller sand.” Det går lika bra att argumentera för ett annat alternativ, eftersom det som bedöms är hur väl man använder och utvecklar sina argument, inte vilken uppfattning man har valt.' },
        // [BILD C2: ny v3-c2, textens fyra delar som punkter under varandra: ställningstagande, argument, motargument och bemötande, avslutning, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/v3-c2.svg', bredd: 440, hojd: 200, beskrivning: 'Textens fyra delar under varandra: ställningstagande, argument, motargument och bemötande, och avslutning, med en kort förklaring till varje del.', bildtext: 'En argumenterande text kan byggas upp av fyra delar.' },
        { typ: 'rubrik', text: 'Ett utvecklat argument förklarar följderna i flera led' },
        { typ: 'text', text: 'Ett argument blir tydligare när man förklarar både vad som händer och vilka följder det får. Skillnaden syns om man jämför två sätt att använda samma uppgift från faktabladet. I ett led kan argumentet lyda ”Gummigranulat kan följa med regnvattnet från fotbollsplanen till sjöar.” Utvecklat i två led blir det ”Gummigranulat kan följa med regnvattnet från fotbollsplanen till sjöar. Eftersom plast bryts ner mycket långsamt kan mikroplasten samlas i sjöarna och finnas kvar där under lång tid.” I det andra exemplet kopplas kunskapen om spridningen ihop med kunskapen om plastens egenskaper, och då blir det tydligt varför spridningen är ett miljöproblem.' }
      ]
    },
    {
      id: 'motargument', titel: 'Ett motargument visar en annan synvinkel',
      block: [
        { typ: 'rubrik', text: 'Ett genomtänkt bemötande stärker texten' },
        { typ: 'text', text: 'Ett *motargument* är ett argument som talar för den andra sidan. Genom att ta upp ett motargument och bemöta det visar man att man har tänkt igenom både fördelar och nackdelar innan man tog ställning. Ett bemötande kan låta så här: ”Det kostar pengar att byta material, men den mikroplast som redan har spridits går inte att samla in igen, och den finns kvar i naturen under lång tid. Därför anser jag att det är viktigare att stoppa spridningen.” Här medger skribenten att bytet har en nackdel och förklarar med ett sakskäl varför miljöargumentet har större betydelse för det egna ställningstagandet.' },
        // [BILD C3: ny v3-c3, två punkter under varandra: motargument – bytet kostar pengar; bemötande – mikroplast som har spridits går inte att samla in igen och finns kvar länge, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/v3-c3.svg', bredd: 440, hojd: 122, beskrivning: 'Två punkter under varandra. Motargument: bytet kostar pengar. Bemötande: mikroplast som har spridits går inte att samla in igen och finns kvar länge.', bildtext: 'Bemötandet medger nackdelen och förklarar med ett sakskäl varför miljöargumentet har större betydelse.' },
        { typ: 'rubrik', text: 'En färdig text knyter ihop argumenten' },
        { typ: 'text', text: 'Så här kan en kort argumenterande text se ut:' },
        { typ: 'text', text: '”Jag anser att kommunen bör byta ut gummigranulatet på fotbollsplanen mot kork eller sand.' },
        { typ: 'text', text: 'När det regnar följer en del av gummigranulatet med vattnet från planen, och kornen kan hamna i diken och sjöar. Eftersom gummigranulat räknas som mikroplast och bryts ner mycket långsamt kan det samlas i naturen under lång tid.' },
        { typ: 'text', text: 'Kork och sand är fyllnadsmaterial som inte består av plast. Genom att använda något av dem kan kommunen minska spridningen av mikroplast och samtidigt behålla en konstgräsplan som kan användas fler timmar än en naturgräsplan.' },
        { typ: 'text', text: 'Det kostar pengar att byta material, men den mikroplast som redan har spridits går inte att samla in igen. Därför är det viktigare att stoppa spridningen nu.' },
        { typ: 'text', text: 'Jag tycker alltså att kommunen ska behålla konstgräsplanen men ersätta gummigranulatet med kork eller sand.”' },
        { typ: 'text', text: 'På nationella prov bedöms bland annat om eleven tar ställning, använder naturvetenskapliga argument från faktabladet, utvecklar sina resonemang och tar upp en annan synvinkel. I en sådan uppgift knyts flera delar av det naturvetenskapliga arbetssättet ihop.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Ett faktablad ger underlag för argument både för och emot ett förslag.',
          'En argumenterande text börjar med ett tydligt ställningstagande.',
          'Ett utvecklat argument förklarar vad som händer och vilka följder det får.',
          'Ett motargument som bemöts visar att man har tänkt på flera synvinklar.',
          'Avslutningen knyter ihop argumenten och återkommer till ställningstagandet.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
