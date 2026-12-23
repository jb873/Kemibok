/* 📗 ENKEL – ur doc/leveranser/vetenskapligt-arbete/Kap0-D3-B-Sakliga-argument-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En fotbollsplan kan bli en miljöfråga' },
        { typ: 'text', text: 'Många fotbollsplaner har konstgräs. Mellan grässtråna ligger små gummikorn som kallas *gummigranulat*. En del av kornen följer med regn, skor och kläder ut i naturen. Där blir de mikroplast. Nu ska kommunen bestämma vad den ska göra med planen. Människor tycker olika, och alla har sina skäl.' },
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
        { typ: 'rubrik', text: 'Påstående och argument' },
        { typ: 'text', text: 'Ett *påstående* säger vad någon tycker eller tror: ”Kommunen borde byta ut gummigranulatet.” Ett *argument* är skälet, alltså varför. Det finns argument för och emot:' },
        { typ: 'punkter', punkter: [
          'För: granulatet sprids ut i naturen.',
          'Emot: det kostar mycket pengar att byta.'
        ] },
        // [BILD B1: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/v3-b1.svg', bredd: 440, hojd: 242, beskrivning: 'Påståendet kommunen borde byta ut gummigranulatet överst, och under det fyra punkter. För: mindre spridning av mikroplast. För: mindre plast som samlas i naturen. Emot: kostnaden för bytet. Emot: risken för sämre spelegenskaper med ett annat material.', bildtext: 'Det finns skäl både för och emot.' },
        { typ: 'rubrik', text: 'Ett bra argument förklarar i flera led' },
        { typ: 'text', text: 'Ett *sakligt argument* bygger på fakta som går att kontrollera. Det blir starkare om du förklarar steg för steg:' },
        { typ: 'numrerad', punkter: [
          'Regnet för med sig granulat från planen till diken och sjöar.',
          'Plast bryts ner mycket långsamt.',
          'Därför blir plasten kvar i sjöarna länge.'
        ] }
      ]
    },
    {
      id: 'sorters-argument', titel: 'Olika sorters argument har betydelse för ett beslut',
      block: [
        { typ: 'rubrik', text: 'Tre sorters argument' },
        { typ: 'punkter', punkter: [
          'Ett *naturvetenskapligt argument* bygger på fakta om ämnen och miljö: granulatet sprids och blir kvar i naturen.',
          'Ett *ekonomiskt argument* handlar om pengar: det kostar att byta material.',
          'En *värdering* handlar om vad man tycker är viktigt: barnen ska kunna spela fotboll hela året.'
        ] },
        { typ: 'text', text: 'Alla tre kan spela roll för kommunen. I kemi är det de naturvetenskapliga argumenten du ska kunna använda.' },
        // [BILD B2: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/v3-b2.svg', bredd: 440, hojd: 100, beskrivning: 'Tre sorters argument under varandra. Naturvetenskap: spridning av mikroplast. Ekonomi: kostnaden för att byta material. Värdering: barns möjlighet att spela fotboll året runt.', bildtext: 'Argument kan handla om naturen, om pengar eller om vad man tycker är viktigt.' },
        { typ: 'rubrik', text: 'Allt har fördelar och nackdelar' },
        { typ: 'text', text: 'Naturgräs sprider ingen mikroplast. Men det måste klippas, vattnas och gödslas, och det blir snabbare slitet. Naturvetenskapen kan visa vad som händer med de olika valen. Men vad som är viktigast – miljön, pengarna eller fotbollen – är en fråga om värderingar. Därför kan kemin inte ensam bestämma vad kommunen ska göra.' }
      ]
    },
    {
      id: 'osakligt', titel: 'Osakliga argument går att känna igen',
      block: [
        { typ: 'rubrik', text: 'Ord som ska väcka känslor' },
        { typ: 'text', text: 'Ett *osakligt argument* bygger på känslor, överdrifter eller saker utan stöd. *Känsloladdade ord* som ”giftig gummimatta” eller ”miljöfanatiker” ska få dig att känna något. De förklarar ingenting. ”Granulatet innehåller kemikalier och är farligt” är inte heller sakligt. Allt består av kemiska ämnen. Säg vilket ämne och vad det gör.' },
        { typ: 'rubrik', text: 'Svara med fakta' },
        { typ: 'text', text: '”Det har alltid gått bra” säger ingenting om hur mycket plast som har spridits. ”Han är ju bara en fotbollstränare” är ett *personangrepp*. Det handlar om personen, inte om argumentet. Ett sakligt svar granskar argumentet och använder fakta.' },
        // [BILD B3: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/v3-b3.svg', bredd: 440, hojd: 122, beskrivning: 'Två punkter under varandra. Osakligt: den där giftiga gummimattan måste bort. Sakligt: en undersökning av dikena runt planen kan visa hur mycket granulat som har spridits.', bildtext: 'Ett sakligt svar går att undersöka.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: ett sakligt argument bygger på fakta som går att kontrollera, och det blir starkast när du förklarar i flera led.' },
        { typ: 'text', text: 'I nästa text sätter du ihop flera argument till en egen text.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Ett påstående är vad någon tycker. Ett argument är skälet.',
          'Ett sakligt argument bygger på fakta som går att kontrollera.',
          'Förklara i flera led, så blir argumentet starkare.',
          'Naturvetenskap, ekonomi och värderingar kan alla spela roll för ett beslut.',
          'Känsloladdade ord och personangrepp är osakliga.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
