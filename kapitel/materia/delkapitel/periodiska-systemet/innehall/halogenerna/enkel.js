/* 📗 ENKEL – ur doc/leveranser/periodiska-systemet/Kap1-D4-D-Halogenerna-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En giftig gas kan bli koksalt' },
        { typ: 'text', text: 'Saltet du strör på maten består av två farliga grundämnen. Det ena är en metall som fräser i vatten. Det andra är en giftig gas som heter klor. Klor tillhör en familj som kallas halogenerna. I den här texten får du lära känna den familjen.' },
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
        { typ: 'rubrik', text: 'Fyra halogener' },
        { typ: 'text', text: '*Halogenerna|halogen* står i grupp 17, näst längst till höger i periodiska systemet. De fyra första är fluor, klor, brom och jod.' },
        { typ: 'rubrik', text: 'En elektron för lite' },
        { typ: 'text', text: 'Halogenernas atomer har sju valenselektroner. Bredvid dem står ädelgaserna, som har fullt yttersta skal med åtta. Halogenerna saknar alltså bara en enda elektron för att skalet ska bli fullt. Därför reagerar de mycket lätt, särskilt med metaller. Fluor reagerar lättare än något annat grundämne. Mer om varför läser du i ett senare delkapitel.' },
        // [BILD D1: skalmodeller av fluor och klor bredvid neon och argon, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m4-d1.svg', bredd: 440, hojd: 157, beskrivning: 'Skalmodeller av fluor bredvid neon och klor bredvid argon. Fluor och klor har sju valenselektroner och en tom plats, neon och argon har åtta.', bildtext: 'Fluor och klor har sju elektroner ytterst. Neon och argon har åtta.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: halogenerna har sju valenselektroner och saknar bara en, och därför reagerar de mycket lätt.' },
        { typ: 'rubrik', text: 'Olika utseende' },
        { typ: 'text', text: 'Som grundämnen sitter halogenernas atomer ihop två och två, som i syrgas. Men de ser olika ut. Fluor är en ljusgul gas. Klor är en gulgrön gas. Brom är en rödbrun vätska. Jod är gråsvarta kristaller, som blir till en lila gas när de värms. Bara fluor och klor är gaser vid rumstemperatur.' },
        // [BILD D2: fluor, klor, brom och jod vid rumstemperatur, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m4-d2.svg', bredd: 440, hojd: 172, beskrivning: 'Fyra kolvar: ljusgul fluorgas, gulgrön klorgas, rödbrun flytande brom och gråsvarta jodkristaller.', bildtext: 'Halogenerna ser olika ut: två gaser, en vätska och ett fast ämne.' },
        { typ: 'rubrik', text: 'Alla är giftiga' },
        { typ: 'text', text: 'Som rena grundämnen är halogenerna giftiga. Klor och brom luktar stickande och skadar ögon och luftvägar. Klorgas användes som vapen under första världskriget. I naturen finns halogenerna aldrig rena. De finns i föreningar, oftast i salter.' }
      ]
    },
    {
      id: 'salter', titel: 'Halogenerna bildar salter med metaller',
      block: [
        { typ: 'rubrik', text: 'Saltbildare' },
        { typ: 'text', text: 'Ordet halogen betyder *saltbildare*. När en halogen reagerar med en metall bildas ett *salt*. Ett salt är en sorts kemisk förening.' },
        { typ: 'rubrik', text: 'Natrium och klor blir koksalt' },
        { typ: 'text', text: 'Så här blir det koksalt av natrium och klor:' },
        { typ: 'numrerad', punkter: [
          'Natrium är en mjuk metall som reagerar häftigt.',
          'Klor är en giftig gulgrön gas.',
          'När de möts reagerar de häftigt. Det blir varmt och det lyser.',
          'Kvar blir ett vitt, fast ämne: natriumklorid, alltså koksalt.'
        ] },
        { typ: 'text', text: '\\[\\text{natrium} + \\text{klor} \\rightarrow \\text{natriumklorid}\\]' },
        // [BILD D3: natrium och klor bildar koksalt med nya egenskaper, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m4-d3.svg', bredd: 440, hojd: 120, beskrivning: 'Natrium, en mjuk reaktiv metall, och klor, en giftig gulgrön gas, bildar natriumklorid, ett vitt ofarligt salt.', bildtext: 'En farlig metall och en giftig gas blir vanligt koksalt.' },
        { typ: 'rubrik', text: 'Helt nya egenskaper' },
        { typ: 'text', text: 'Natrium är farligt och klor är giftigt. Men koksalt är ofarligt, och kroppen behöver salt i lagom mängd. Saltet har alltså helt andra egenskaper än grundämnena det är gjort av. Atomerna finns kvar, men de sitter ihop på ett nytt sätt. Andra salter av halogener är natriumfluorid och kaliumjodid. Vad som händer med elektronerna när ett salt bildas läser du om senare.' }
      ]
    },
    {
      id: 'anvandning', titel: 'Halogenerna används för att döda bakterier och skydda tänderna',
      block: [
        { typ: 'rubrik', text: 'Klor i bassängen' },
        { typ: 'text', text: 'Klor dödar bakterier. Därför används klor i simbassänger och när man renar dricksvatten. Klor används också för att tillverka plasten PVC.' },
        { typ: 'rubrik', text: 'Jod' },
        { typ: 'text', text: 'Jod dödar också bakterier och används vid sårvård. Kroppen behöver lite jod. Därför tillsätter man jod i en del av bordssaltet i Sverige. Det kallas *joderat salt*.' },
        { typ: 'rubrik', text: 'Fluorid, inte fluor' },
        { typ: 'text', text: 'I tandkräm finns *fluorid*. Fluorid är inte samma sak som fluor. Fluor är en mycket giftig gas. Fluorid finns i en förening, till exempel natriumfluorid, och den gör tänderna starkare så att de får färre hål.' },
        // [BILD D4: halogenerna och vad deras föreningar används till, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m4-d4.svg', bredd: 440, hojd: 154, beskrivning: 'Lista: klor dödar bakterier i bassänger och dricksvatten och används för PVC, jod används vid sårvård och i joderat salt, fluorid finns i tandkräm.', bildtext: 'Klor, jod och fluor och vad vi använder deras föreningar till.' },
        { typ: 'rubrik', text: 'Var försiktig med klorin' },
        { typ: 'text', text: 'Klorin innehåller en klorförening. Blanda aldrig klorin med sura rengöringsmedel. Då kan det bildas giftig klorgas.' },
        { typ: 'rubrik', text: 'Farligt och nyttigt' },
        { typ: 'text', text: 'Ett grundämne kan alltså vara farligt, medan dess föreningar kan vara nyttiga. Koksalt och fluorid är två exempel.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Halogenerna står i grupp 17: fluor, klor, brom och jod. De har sju valenselektroner och reagerar mycket lätt.',
          'Fluor och klor är gaser, brom är en vätska och jod är fast. Alla är giftiga som rena grundämnen.',
          'Halogen betyder saltbildare. Natrium och klor blir natriumklorid, koksalt, som har helt nya egenskaper.',
          'Klor och jod dödar bakterier. Tandkräm innehåller fluorid, inte fluor. Blanda aldrig klorin med sura rengöringsmedel.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
