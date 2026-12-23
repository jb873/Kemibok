/* 📗 ENKEL – ur doc/leveranser/hallbar-utveckling/Kap4-D2-B-Halt-och-tid-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Följderna av ett utsläpp beror på halten och tiden' },
        { typ: 'text', text: 'När ett ämne har spridits ut i naturen beror det på två saker om det är farligt. Den ena är hur mycket av ämnet som finns på platsen. Den andra är hur länge ämnet stannar och hur lång tid det tar innan något händer. Det är principerna halt och tid.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad *halt* är och hur den anges i *procent*, *promille*, *ppm* och mg/l',
          'vad *utspädning* och *bioackumulation* gör med halten',
          'hur *nedbrytningstid*, *fördröjd effekt*, *tröskeleffekt* och *återhämtningstid* hänger ihop med principen om *tid|tid (principen)*'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'halt', titel: 'Halten avgör hur skadligt ett ämne är',
      block: [
        { typ: 'rubrik', text: 'Halt är hur mycket som finns av ett ämne' },
        { typ: 'text', text: '*Halt* betyder hur mycket av ett ämne som finns i en viss mängd luft, vatten eller något annat. Ett annat ord för samma sak är koncentration. Hur farligt ett ämne är beror på halten.' },
        { typ: 'rubrik', text: 'Lagom är bra, för mycket är skadligt' },
        { typ: 'text', text: 'Växter behöver kväve och fosfor för att växa. Därför gödslar bönder åkrarna. Men om för mycket kväve och fosfor rinner ut i en sjö, växer algerna för mycket. Vattnet blir grumligt och grönt. Det kallas *övergödning*. Samma ämnen kan alltså vara bra i en låg halt och skadliga i en hög halt.' },
        { typ: 'rubrik', text: 'Enheter för halt' },
        { typ: 'text', text: 'Det finns flera sätt att skriva en halt. *Procent* betyder hundradelar, och *promille* betyder tusendelar. När halten är mycket liten används *ppm*. Det betyder miljondelar. Luften innehåller till exempel drygt 400 ppm koldioxid. Det betyder att drygt 400 av en miljon partiklar i luften är koldioxid. I vatten skriver man ofta halten i *milligram per liter*, mg/l. Det är hur många milligram av ämnet som finns i en liter vatten.' },
        // [BILD B1: enheter för halt, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h2-b1.svg', bredd: 440, hojd: 174, beskrivning: 'Lista över enheter för halt: procent är 1 av 100, promille 1 av 1 000, ppm 1 av 1 000 000, och mg/l är milligram i en liter vatten. Koldioxid i luften är drygt 400 ppm.', bildtext: 'Procent är hundradelar, promille tusendelar och ppm miljondelar.' }
      ]
    },
    {
      id: 'utspadning', titel: 'Halten kan sjunka eller öka utan att mängden ändras',
      block: [
        { typ: 'rubrik', text: 'Mer vatten ger lägre halt' },
        { typ: 'text', text: 'Tänk dig ett glas saft. Om du häller i mer vatten blir saften svagare. Men det finns lika mycket saft i glaset som förut. Den är bara utspridd i mer vatten. Det kallas *utspädning*. Halten blir lägre, men mängden är densamma.' },
        { typ: 'rubrik', text: 'Utspätt är inte borta' },
        { typ: 'text', text: 'Samma sak händer när ett utsläpp hamnar i havet. Ämnet blandas med mycket vatten, och halten blir låg. Men atomerna försvinner inte. Det har du lärt dig i materiaprincipen. Ämnet finns kvar, även om det är svårt att hitta i ett vattenprov.' },
        // [BILD B2: utspädning, högre och lägre halt med samma mängd, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h2-b2.svg', bredd: 440, hojd: 228, beskrivning: 'Två bägare. Den vänstra har lite vatten och tolv prickar tätt ihop, högre halt. Den högra har mer vatten och samma tolv prickar glesare, lägre halt.', bildtext: 'Lika många prickar i båda bägarna. Till höger finns det mer vatten, så halten är lägre.' },
        { typ: 'rubrik', text: 'Djur kan samla på sig ämnen' },
        { typ: 'text', text: 'Ibland blir halten högre i stället. Ett djur kan ta upp ett ämne snabbare än det hinner göra sig av med det. Då samlas ämnet i djurets kropp, lite i taget. Det kallas *bioackumulation*. Halten i djuret kan bli mycket högre än i vattnet runt omkring. Det var det som hände med DDT. Halten i vattnet var låg, men rovfåglarna åt många bytesdjur och fick till slut mycket DDT i kroppen.' },
        // [BILD B3: bioackumulation, upptag större än utsöndring, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h2-b3.svg', bredd: 440, hojd: 210, beskrivning: 'En fisk i vatten. I vattnet finns få prickar, i fisken många. En bred pil in, upptag, och en smal pil ut, utsöndring.', bildtext: 'Det kommer in mer än det går ut. Därför samlas ämnet i fisken.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: halten kan bli lägre eller högre, men mängden av ämnet försvinner inte.' }
      ]
    },
    {
      id: 'tid', titel: 'Miljöproblem kan utvecklas långsamt och finnas kvar länge',
      block: [
        { typ: 'rubrik', text: 'Vissa ämnen stannar länge' },
        { typ: 'text', text: 'Den andra principen i den här texten handlar om *tid|tid (principen)*. Naturen bryter ner många ämnen. Den tid det tar kallas *nedbrytningstid*. Vissa ämnen bryts ner mycket långsamt. De kallas *persistenta|persistent*. PFAS är ett exempel. Om ett sådant ämne släpps ut lite i taget, samlas det på hög år efter år. Att bli utsatt för ett ämne kallas *exponering*. Även en låg halt kan vara skadlig om man utsätts för den länge. Också koldioxid stannar länge. En del av den koldioxid vi släpper ut i dag finns kvar i luften i hundratals år.' },
        { typ: 'rubrik', text: 'Skadan kan komma sent' },
        { typ: 'text', text: 'Ibland märks en skada först många år efter att man blev utsatt. Det kallas en *fördröjd effekt*. Den som andades in asbest kan bli sjuk i lungorna trettio eller fyrtio år senare.' },
        { typ: 'rubrik', text: 'Plötsligt händer något stort' },
        { typ: 'text', text: 'En *tröskeleffekt* är något annat. Tänk dig en sjö som får lite mer näring varje år. Länge ser den ut precis som förut, med klart vatten. Men en dag passeras en gräns. Då blir vattnet plötsligt grumligt och fullt av alger, och det är svårt att få sjön klar igen. På engelska kallas det ”tipping point”. Skillnaden är den här: vid en fördröjd effekt dröjer skadan. Vid en tröskeleffekt händer något stort och plötsligt när en gräns passeras.' },
        // [BILD B4: fördröjd effekt och tröskeleffekt, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h2-b4.svg', bredd: 440, hojd: 164, beskrivning: 'Två diagram. Det vänstra visar ett utsläpp och en skada som märks långt senare. Det högra visar en sjö som länge är klar när tillförseln ökar, och som plötsligt blir grumlig vid en gräns.', bildtext: 'Till vänster kommer skadan sent. Till höger händer något stort och plötsligt vid gränsen.' },
        { typ: 'rubrik', text: 'Naturen behöver tid att läka' },
        { typ: 'text', text: 'Även när utsläppen har slutat tar det tid innan naturen blir som förut. Den tiden kallas *återhämtningstid*. Freonerna slutade användas för länge sedan. Ozonlagret håller på att bli bättre, men det tar flera årtionden. Det vi släpper ut i dag kan alltså påverka naturen långt in i framtiden.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Halt är hur mycket av ett ämne som finns i en viss mängd. Lite kväve och fosfor är bra, för mycket ger övergödning.',
          'Halt skrivs i procent, promille, ppm eller mg/l.',
          'När ett ämne späds ut blir halten lägre, men ämnet finns kvar. Vid bioackumulation samlas ämnet i djur.',
          'Vissa ämnen stannar länge. En skada kan komma sent, eller plötsligt när en gräns passeras. Det tar lång tid för naturen att återhämta sig.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
