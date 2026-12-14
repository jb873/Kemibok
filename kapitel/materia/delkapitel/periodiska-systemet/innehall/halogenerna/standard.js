/* 📘 STANDARD – ur doc/leveranser/periodiska-systemet/Kap1-D4-D-Halogenerna-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En giftig gas kan bli koksalt' },
        { typ: 'text', text: 'Klor är en giftig gas, men tillsammans med natrium kan den bilda vanligt koksalt. Klor hör till halogenerna, en familj av grundämnen som reagerar lätt och ofta bildar salter med metaller.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vilka de fyra första *halogenerna|halogen* är och varför de reagerar lätt',
          'vad *saltbildare* betyder och hur natrium och klor bildar koksalt',
          'vad halogenerna används till, och skillnaden mellan fluor och *fluorid*'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'grupp-17', titel: 'Halogenerna står i grupp 17',
      block: [
        { typ: 'rubrik', text: 'Fluor, klor, brom och jod är de första halogenerna' },
        { typ: 'text', text: '*Halogenerna|halogen* är en grundämnesfamilj i grupp 17 i det periodiska systemet. De första fyra atomslagen i gruppen är fluor (F), klor (Cl), brom (Br) och jod (I). Deras atomer har olika många elektronskal, men alla har sju valenselektroner.' },
        { typ: 'text', text: 'Det saknas alltså bara en elektron för att det yttersta skalet ska vara fullt, som hos ädelgaserna bredvid. Det hjälper oss att förstå varför halogenerna reagerar så lätt, särskilt med metaller. Fluor är det mest reaktiva av alla grundämnen. Sambandet mellan det yttersta skalet och hur halogenerna reagerar förklaras närmare i ett senare delkapitel.' },
        // [BILD D1: skalmodeller av fluor och klor bredvid neon och argon, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m4-d1.svg', bredd: 440, hojd: 157, beskrivning: 'Skalmodeller av fluor bredvid neon och klor bredvid argon. Fluor och klor har sju valenselektroner och en tom plats, neon och argon har åtta.', bildtext: 'Halogenernas atomer saknar en elektron för att få fullt yttersta skal som ädelgasen bredvid.' },
        { typ: 'rubrik', text: 'Halogenerna ser olika ut men är alla giftiga' },
        { typ: 'text', text: 'I grundämnena fluor, klor, brom och jod sitter atomerna ihop två och två i molekyler, precis som i syrgas. Vid rumstemperatur är fluor en ljusgul gas och klor en gulgrön gas. Brom är en rödbrun vätska. Jod bildar gråsvarta kristaller. När kristallerna värms kan jod övergå till en violett gas. Av de fyra grundämnena är det alltså bara fluor och klor som är gaser vid rumstemperatur.' },
        // [BILD D2: fluor, klor, brom och jod vid rumstemperatur, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m4-d2.svg', bredd: 440, hojd: 172, beskrivning: 'Fyra kolvar: ljusgul fluorgas, gulgrön klorgas, rödbrun flytande brom och gråsvarta jodkristaller.', bildtext: 'Vid rumstemperatur är fluor och klor gaser, brom en vätska och jod fast.' },
        { typ: 'text', text: 'I ren form är de här grundämnena giftiga. Klor och brom har en stickande lukt, och gaserna kan skada slemhinnorna i exempelvis ögonen och luftvägarna. Klorgas användes som vapen under första världskriget. Eftersom halogenerna reagerar så lätt förekommer de i naturen i kemiska föreningar, ofta i salter.' }
      ]
    },
    {
      id: 'salter', titel: 'Halogenerna bildar salter med metaller',
      block: [
        { typ: 'rubrik', text: 'Halogen betyder saltbildare' },
        { typ: 'text', text: 'Ordet ”halogen” betyder *saltbildare*. När en halogen reagerar med en metall kan det bildas ett *salt*, en typ av kemisk förening. Ett exempel är reaktionen mellan natrium och klor. Natrium är en mjuk metall som reagerar häftigt, och klor är en giftig gas. När de reagerar med varandra bildas natriumklorid, det vi kallar koksalt.' },
        { typ: 'text', text: '\\[\\text{natrium} + \\text{klor} \\rightarrow \\text{natriumklorid}\\]' },
        { typ: 'text', text: 'Reaktionen är häftig och avger energi i form av värme och ljus.' },
        { typ: 'rubrik', text: 'Saltet har helt nya egenskaper' },
        { typ: 'text', text: 'Natriumklorid är ett vitt, fast ämne som vi strör på maten. Kroppen behöver salt i lagom mängd. Saltet har alltså andra egenskaper än både den reaktiva metallen natrium och den giftiga gasen klor. Atomerna finns kvar efter reaktionen, men de ingår nu i en ny förening.' },
        // [BILD D3: natrium och klor bildar koksalt med nya egenskaper, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m4-d3.svg', bredd: 440, hojd: 120, beskrivning: 'Natrium, en mjuk reaktiv metall, och klor, en giftig gulgrön gas, bildar natriumklorid, ett vitt ofarligt salt.', bildtext: 'Natrium och klor är farliga, men saltet de bildar har helt andra egenskaper.' },
        { typ: 'text', text: 'Natriumfluorid och kaliumjodid är andra exempel på salter som innehåller atomslag från halogenernas familj. Vad som händer med atomernas elektroner när ett salt bildas förklaras närmare i ett senare delkapitel.' }
      ]
    },
    {
      id: 'anvandning', titel: 'Halogenerna används för att döda bakterier och skydda tänderna',
      block: [
        { typ: 'rubrik', text: 'Klor och jod dödar bakterier' },
        { typ: 'text', text: 'Klor och klorföreningar används för att döda bakterier i simbassänger och vid rening av dricksvatten. Klor används också vid tillverkning av plasten PVC. Samma atomslag kan alltså ingå i föreningar med mycket olika användning.' },
        { typ: 'text', text: 'Jod ingår i vissa medel som används för att döda bakterier på huden, till exempel vid sårvård. Kroppen behöver också små mängder jod. I Sverige tillsätts därför jod i form av en jodförening i en del av det bordssalt som säljs. Det kallas *joderat salt*.' },
        { typ: 'rubrik', text: 'Fluorid skyddar tänderna' },
        { typ: 'text', text: 'I vanlig tandkräm ingår *fluorid* i en fluorförening, till exempel natriumfluorid. Fluoriden stärker tandemaljen och gör den mer motståndskraftig mot de syror som kan orsaka hål i tänderna. Grundämnet fluor i ren form är däremot en mycket giftig gas.' },
        // [BILD D4: halogenerna och vad deras föreningar används till, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m4-d4.svg', bredd: 440, hojd: 154, beskrivning: 'Lista: klor dödar bakterier i bassänger och dricksvatten och används för PVC, jod används vid sårvård och i joderat salt, fluorid finns i tandkräm.', bildtext: 'Halogenerna är giftiga som grundämnen, men deras föreningar används för att döda bakterier och skydda tänderna.' },
        { typ: 'text', text: 'Klorin innehåller en klorförening. Blanda aldrig klorin med sura rengöringsmedel, eftersom giftig klorgas då kan bildas.' },
        { typ: 'text', text: 'Koksalt och fluorid i tandkräm visar hur mycket egenskaperna kan ändras när atomer ingår i en förening. Ett grundämne kan vara farligt i ren form samtidigt som dess föreningar kan vara nyttiga.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Halogenerna står i grupp 17: fluor, klor, brom och jod. Atomerna har sju valenselektroner och saknar en för att få fullt yttersta skal. Därför reagerar de lätt, och fluor är det mest reaktiva grundämnet.',
          'Fluor och klor är gaser, brom är en vätska och jod är fast. Alla är giftiga i ren form och finns i naturen bara i föreningar.',
          'Halogen betyder saltbildare. Natrium och klor reagerar och bildar natriumklorid, koksalt, som har helt andra egenskaper än natrium och klor.',
          'Klor dödar bakterier i bassänger och dricksvatten, jod används vid sårvård och i joderat salt, och tandkräm innehåller fluorid, inte fluor. Blanda aldrig klorin med sura rengöringsmedel.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
