/* 📗 ENKEL – ur doc/leveranser/vetenskapligt-arbete/Kap0-D3-C-Att-skriva-en-argumenterande-text-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En åsikt blir starkare med välutvecklade argument' },
        { typ: 'text', text: 'Kommunen ska bestämma vad den gör med konstgräsplanen. Vissa vill byta gummigranulatet. Andra vill behålla det eller ha naturgräs. Om du vill övertyga någon behöver du mer än en åsikt. Du behöver fakta och förklaringar.' },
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
        { typ: 'rubrik', text: 'Läs faktabladet' },
        { typ: 'text', text: 'En *argumenterande text* är en text där du säger vad du tycker och ger skäl för det. På nationella prov får du ofta ett faktablad att använda. Det här faktabladet är påhittat:' },
        { typ: 'punkter', punkter: [
          'Gummigranulat är små korn av gummi som räknas som mikroplast.',
          'Granulat sprids från planen med regn, snöröjning, skor och kläder.',
          'Plast bryts ner mycket långsamt i naturen.',
          'Kork och sand kan användas i stället. De är inte plast, men planen kan bli lite sämre att spela på.',
          'En konstgräsplan kan användas fler timmar än en naturgräsplan.',
          'Naturgräs måste klippas, vattnas och gödslas.',
          'Det kostar pengar att byta material.'
        ] },
        { typ: 'rubrik', text: 'Sortera i för och emot' },
        { typ: 'text', text: 'Gör två listor. För att byta: mindre mikroplast sprids, och planen kan användas många timmar. Emot att byta: det kostar pengar, och spelet kan bli sämre. Skriv sedan med egna ord. Kopiera inte faktabladet. Använd gärna din egen kemi, till exempel att plast består av långa kedjor som är svåra att bryta ner.' },
        // [BILD C1: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/v3-c1.svg', bredd: 440, hojd: 220, beskrivning: 'Uppgifterna från faktabladet i två grupper under varandra. För att byta material: spridningen av mikroplast minskar, mindre svårnedbrytbar plast hamnar i naturen, konstgräsplanen kan behållas. Emot: det kostar pengar, och kork och sand kan ge sämre spelegenskaper.', bildtext: 'Sortera uppgifterna i för och emot.' }
      ]
    },
    {
      id: 'uppbyggnad', titel: 'En argumenterande text har en tydlig uppbyggnad',
      block: [
        { typ: 'rubrik', text: 'Fyra delar' },
        { typ: 'text', text: 'En argumenterande text har fyra delar:' },
        { typ: 'numrerad', punkter: [
          '*Ställningstagande*: säg vad du tycker. ”Jag anser att kommunen bör byta ut gummigranulatet mot kork eller sand.”',
          'Argument: ge skäl med fakta.',
          'Motargument och bemötande: ta upp vad den andra sidan säger och svara på det.',
          'Avslutning: säg vad du tycker en gång till.'
        ] },
        { typ: 'text', text: 'Du får tycka vad du vill. Det är hur bra du argumenterar som räknas.' },
        // [BILD C2: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/v3-c2.svg', bredd: 440, hojd: 200, beskrivning: 'Textens fyra delar under varandra: ställningstagande, argument, motargument och bemötande, och avslutning, med en kort förklaring till varje del.', bildtext: 'Texten har fyra delar.' },
        { typ: 'rubrik', text: 'Förklara i två led' },
        { typ: 'text', text: 'Ett led: ”Granulat följer med regnet till sjöar.” Två led: ”Granulat följer med regnet till sjöar. Eftersom plast bryts ner mycket långsamt blir den kvar där länge.” Det andra ledet förklarar varför det är ett problem.' }
      ]
    },
    {
      id: 'motargument', titel: 'Ett motargument visar en annan synvinkel',
      block: [
        { typ: 'rubrik', text: 'Svara på den andra sidan' },
        { typ: 'text', text: 'Ett *motargument* är ett skäl för den andra sidan. Ta upp det och svara: ”Det kostar pengar att byta, men den plast som redan har spridits går inte att få tillbaka. Därför är det viktigare att stoppa spridningen.” Då visar du att du har tänkt på båda sidor.' },
        // [BILD C3: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/v3-c3.svg', bredd: 440, hojd: 122, beskrivning: 'Två punkter under varandra. Motargument: bytet kostar pengar. Bemötande: mikroplast som har spridits går inte att samla in igen och finns kvar länge.', bildtext: 'Du tar upp en nackdel och svarar på den.' },
        { typ: 'rubrik', text: 'En färdig text' },
        { typ: 'text', text: '”Jag anser att kommunen bör byta ut gummigranulatet mot kork eller sand. När det regnar följer granulat med vattnet till diken och sjöar. Eftersom det är plast och bryts ner mycket långsamt, blir det kvar där länge. Kork och sand är inte plast, och planen kan ändå användas många timmar. Det kostar pengar att byta, men den plast som redan har spridits går inte att få tillbaka. Därför tycker jag att kommunen ska behålla konstgräset men byta granulatet.”' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: säg vad du tycker, ge skäl med fakta i två led, svara på ett motargument och avsluta med vad du tycker.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Använd faktabladet och sortera i för och emot.',
          'Börja med att säga vad du tycker.',
          'Förklara dina argument i två led.',
          'Ta upp ett motargument och svara på det.',
          'Avsluta med vad du tycker.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
