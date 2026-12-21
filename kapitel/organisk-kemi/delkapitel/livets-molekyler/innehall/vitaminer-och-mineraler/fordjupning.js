/* 📕 FÖRDJUPNING – ur doc/leveranser/livets-molekyler/Kap2-D6-F-Vitaminer-och-mineraler-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Kemin bakom de små mängderna' },
        { typ: 'text', text: 'Standardtexten säger att vitaminer inte kan tillverkas av kroppen, att lösligheten avgör hur de lagras, att fria radikaler är reaktiva och att järn sitter i hemoglobinet. Här ser vi ett vitamin som kroppen faktiskt kan tillverka, hur lösligheten syns i molekylen, vad som gör en radikal så reaktiv och hur järnet hålls på plats.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur D-vitamin bildas i huden med hjälp av UV-ljus',
          'hur man ser på en molekyl om den är fettlöslig eller vattenlöslig',
          'att en fri radikal har en *oparad elektron*',
          'hur järnjonen hålls fast i *hem*'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'ljuset', titel: 'D-vitamin tillverkas med ljus',
      block: [
        { typ: 'rubrik', text: 'Ljuset bryter upp en ring' },
        { typ: 'text', text: 'Standardtexten säger att vitaminer är ämnen som kroppen inte kan tillverka själv. D-vitamin är ett undantag. Kroppen kan tillverka det i huden, med hjälp av solljus. I huden finns en molekyl som liknar kolesterol och har fyra ringar som sitter ihop. När UV-strålning träffar molekylen tas energin upp, och en av ringarna bryts upp. Molekylen ändrar sedan form, och den nya formen blir D-vitamin.' },
        { typ: 'text', text: 'Reaktionen drivs varken av värme eller av ett enzym, utan av ljus. Det andra exemplet på en sådan reaktion i kapitlet är fotosyntesen.' },
        { typ: 'rubrik', text: 'Därför räcker inte vintersolen' },
        { typ: 'text', text: 'Vanligt fönsterglas släpper igenom synligt ljus men stoppar det mesta av den UV-strålning som behövs. Därför bildas inget D-vitamin när solen lyser in genom ett fönster. Under vinterhalvåret står solen så lågt i Sverige att nästan all sådan UV-strålning tas upp i atmosfären innan den når marken. Därför måste D-vitaminet då komma från maten, till exempel fet fisk och berikade mejeriprodukter.' }
      ]
    },
    {
      id: 'losligheten', titel: 'Lösligheten syns på molekylen',
      block: [
        { typ: 'rubrik', text: 'C-vitamin och A-vitamin' },
        { typ: 'text', text: 'C-vitamin, askorbinsyra, har summaformeln \\(\\ce{C6H8O6}\\)⁠. Molekylen är liten och har fyra OH-grupper och flera andra syreatomer. Nästan varje kolatom har en grupp som dras till vatten, och därför löser sig C-vitamin lätt i vatten. A-vitamin har tjugo kolatomer men bara en OH-grupp, i ena änden. Resten är en lång kolvätedel. Den opolära delen vinner dragkampen, och A-vitamin löser sig i fett men knappt alls i vatten. Det är samma resonemang som för alkoholerna, där en lång kolkedja gjorde att alkoholen inte längre löste sig i vatten.' },
        // [BILD K5: ny k6-f4, C-vitamin och A-vitamin. Modell. Två förenklade strukturformler under varandra. Överst C-vitamin: en femring med OH-grupper och syreatomer markerade i rött, märkt ”vattenlösligt”. Nederst A-vitamin: en lång sicksackkedja med en ring i ena änden och en enda OH-grupp i andra änden, märkt ”fettlösligt”. Alt: ”C-vitamin är en liten molekyl med många OH-grupper och löser sig i vatten. A-vitamin är en lång kolvätekedja med en enda OH-grupp och löser sig i fett.” Bildtext Fördjupning: ”Många OH-grupper: vattenlösligt. Lång kolvätedel: fettlösligt.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-f4.svg', bredd: 600, hojd: 377, beskrivning: 'C-vitamin är en liten molekyl med många OH-grupper och löser sig i vatten. A-vitamin är en lång kolvätekedja med en enda OH-grupp och löser sig i fett.', bildtext: 'Många OH-grupper: vattenlösligt. Lång kolvätedel: fettlösligt.' }
      ]
    },
    {
      id: 'radikalen', titel: 'En fri radikal har en oparad elektron',
      block: [
        { typ: 'rubrik', text: 'Elektronerna sitter i par' },
        { typ: 'text', text: 'I Materia läste du att atomerna i en molekyl hålls ihop av elektronpar. I de flesta molekyler sitter alla elektroner i par. En fri radikal är en molekyl eller atom som har en ensam elektron, en *oparad elektron*. Det gör den mycket reaktiv. Den reagerar med nästan vilken molekyl den möter och tar en elektron därifrån eller binds till den.' },
        { typ: 'rubrik', text: 'Kedjereaktionen' },
        { typ: 'text', text: 'När radikalen reagerar med en vanlig molekyl blir den nya molekylen ofta själv en radikal, eftersom den nu har en oparad elektron. Den reagerar i sin tur vidare. Så kan en enda radikal starta en kedja av reaktioner, till exempel i fettsyrorna i en cellvägg. En antioxidant som E-vitamin kan ge ifrån sig en elektron till radikalen och själv bli en radikal som är så lite reaktiv att kedjan stannar. De vanliga radikalerna i kroppen bildas av syre, men de är inte fria syreatomer, som det ibland står.' }
      ]
    },
    {
      id: 'hem', titel: 'Järnet sitter fast i en ring av kväveatomer',
      block: [
        { typ: 'rubrik', text: 'Hem håller järnet' },
        { typ: 'text', text: 'En fri järnjon i kroppen skulle kunna starta reaktioner som bildar fria radikaler. Kroppen har därför nästan inga fria järnjoner. I stället sitter järnet fast i molekyler som är byggda för att hålla det. Den viktigaste heter *hem*. Den är en platt ringstruktur med fyra kväveatomer som pekar inåt mot mitten, och järnjonen sitter fast mellan dem. Fyra bindningar håller mycket hårdare än en.' },
        { typ: 'rubrik', text: 'Syret binder till järnet' },
        { typ: 'text', text: 'Hemoglobinet har fyra hemgrupper, och det är till järnjonen i hem som syremolekylen binder. I Fördjupningen i texten om förbränningen läste du att kolmonoxid binder till samma plats, omkring tvåhundra gånger starkare än syre. Andra metalljoner, som magnesium i klorofyllet och zink i många enzymer, hålls fast på liknande sätt, i strukturer som passar just deras storlek och laddning. Magnesiumet i klorofyllet sitter också i en ring av fyra kväveatomer.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att vitaminer måste finnas i maten, att lösligheten avgör hur kroppen hanterar dem, att fria radikaler är reaktiva och att mineralämnen behövs på rätt plats. Det stämmer. Fördjupningen visar att D-vitamin kan bildas i huden med ljus, att lösligheten går att läsa i molekylen, att radikalens reaktivitet kommer av en oparad elektron och att kroppen bygger särskilda molekyler som håller metalljonerna på plats.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'D-vitamin bildas i huden när UV-strålning bryter upp en ring i en molekyl som liknar kolesterol. På vintern i Sverige räcker inte solen.',
          'C-vitamin har många OH-grupper och löser sig i vatten. A-vitamin har en lång kolvätedel och löser sig i fett.',
          'En fri radikal har en oparad elektron. Den reagerar lätt och kan starta kedjereaktioner. Antioxidanter stoppar kedjan.',
          'Järnet i hemoglobinet sitter i hem, fasthållet av fyra kväveatomer. Syre och kolmonoxid binder till järnjonen.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
