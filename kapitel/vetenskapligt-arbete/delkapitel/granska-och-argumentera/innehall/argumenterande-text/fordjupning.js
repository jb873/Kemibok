/* 📕 FÖRDJUPNING – ur doc/leveranser/vetenskapligt-arbete/Kap0-D3-C-Att-skriva-en-argumenterande-text-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En stark text jämför argumenten' },
        { typ: 'text', text: 'Standardtexten visar hur man tar ställning, utvecklar argument och bemöter ett motargument. En ännu starkare text tar upp frågan från flera perspektiv och förklarar varför vissa argument har större betydelse än andra.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur argument kan sorteras efter tre *perspektiv*: miljö, ekonomi och människor',
          'hur man jämför argument och förklarar varför ett är starkare',
          'skillnaden mellan följder på kort och på lång sikt'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'perspektiv', titel: 'Frågan kan ses från tre perspektiv',
      block: [
        { typ: 'rubrik', text: 'Miljö, ekonomi och människor' },
        { typ: 'text', text: 'Ett sätt att se till att texten inte bara handlar om en sida är att ta upp frågan från tre perspektiv. Det ekologiska perspektivet handlar om naturen, till exempel att mikroplast sprids och blir kvar. Det ekonomiska handlar om pengar, till exempel att bytet kostar och att naturgräs kräver mer skötsel. Det sociala handlar om människor, till exempel att barn och ungdomar ska kunna spela fotboll många timmar i veckan. Samma tre perspektiv används för att beskriva hållbar utveckling, som du läser om i kapitlet Hållbar utveckling.' },
        // [BILD C4: ny v3-c4, tre perspektiv som punkter under varandra med ett argument var från konstgräsplanen: ekologiskt – mikroplast sprids och blir kvar; ekonomiskt – bytet kostar pengar; socialt – planen ska kunna användas många timmar, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/v3-c4.svg', bredd: 440, hojd: 98, beskrivning: 'Tre perspektiv under varandra med ett argument var. Ekologiskt: mikroplast sprids och blir kvar. Ekonomiskt: bytet kostar pengar. Socialt: planen ska kunna användas många timmar.', bildtext: 'Samma fråga kan ses ur ett ekologiskt, ett ekonomiskt och ett socialt perspektiv.' },
        { typ: 'rubrik', text: 'Alternativen påverkar perspektiven olika' },
        { typ: 'text', text: 'Att byta till kork eller sand är bra för miljön och behåller många speltimmar, men kostar pengar. Naturgräs sprider ingen mikroplast, men ger färre speltimmar och kräver skötsel. Att behålla gummigranulatet kostar minst just nu, men sprider mikroplast. Den som ser alla tre perspektiven kan förklara vad varje alternativ vinner och förlorar.' }
      ]
    },
    {
      id: 'jamfora', titel: 'Argument kan jämföras med varandra',
      block: [
        { typ: 'rubrik', text: 'Kort och lång sikt' },
        { typ: 'text', text: 'Ett sätt att jämföra argument är att se hur länge följderna varar. Kostnaden för att byta material betalas en gång. Mikroplast som har hamnat i en sjö finns däremot kvar mycket länge, eftersom plast bryts ner så långsamt. En följd som varar länge och inte går att göra ogjord kan därför ha större betydelse än en kostnad som betalas en gång. Det är ett naturvetenskapligt skäl att ta hänsyn till, och det är kemin om plastens nedbrytning som ger det.' },
        { typ: 'rubrik', text: 'Förklara varför ett argument är starkare' },
        { typ: 'text', text: 'En text på högsta nivå nöjer sig inte med att räkna upp argument för och emot. Den förklarar varför ett argument har större betydelse än ett annat, till exempel: ”Kostnaden är en nackdel, men den är tillfällig. Plasten som sprids blir kvar i naturen under lång tid och går inte att samla in. Därför har miljöargumentet större betydelse.” Den som argumenterar för den andra sidan kan på samma sätt förklara varför många speltimmar för barn och ungdomar har större betydelse. Det avgörande är att jämförelsen förklaras.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att en argumenterande text har ställningstagande, argument, motargument och avslutning. Det gäller fortfarande. Fördjupningen visar hur texten blir starkare när argumenten ses från flera perspektiv och när man förklarar varför ett argument har större betydelse än ett annat.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Argument kan sorteras efter tre perspektiv: ekologiskt, ekonomiskt och socialt.',
          'En följd som varar länge och inte går att göra ogjord kan ha större betydelse än en kostnad som betalas en gång.',
          'En stark text förklarar varför ett argument har större betydelse än ett annat.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
