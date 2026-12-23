/* 📘 STANDARD – ur doc/leveranser/hallbar-utveckling/Kap4-D2-B-Halt-och-tid-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Följderna av ett utsläpp beror på halten och tiden' },
        { typ: 'text', text: 'När ett ämne sprids beror följderna bland annat på hur hög halten blir där ämnet hamnar. Det spelar också roll hur länge ämnet finns kvar och hur lång tid det tar innan en skada märks.' },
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
        { typ: 'rubrik', text: 'Samma ämne kan vara nyttigt eller skadligt' },
        { typ: 'text', text: 'När vi bedömer hur skadligt ett ämne kan vara behöver vi veta vilken *halt* människor, djur eller växter utsätts för. Halt och koncentration betyder här samma sak. Orden beskriver hur mycket av ett ämne som finns i en viss mängd luft, vatten eller annat material.' },
        { typ: 'text', text: 'Kväve och fosfor är nödvändiga näringsämnen för växter. I en sjö eller ett hav kan höga halter av näringsämnen däremot leda till *övergödning*. Då kan alger växa så mycket att vattnet blir grumligt. Samma näringsämnen som växter behöver kan alltså orsaka problem där tillgången blir för stor.' },
        { typ: 'rubrik', text: 'Halter anges med olika enheter' },
        { typ: 'text', text: 'Halter kan anges i *procent*, som betyder hundradelar, eller i *promille*, som betyder tusendelar. För mycket små andelar används ofta *ppm*. Det är en förkortning av det engelska uttrycket ”parts per million” och betyder miljondelar. I vatten anges halter ofta i *milligram per liter*, mg/l. Då anger halten hur många milligram av ett ämne som finns i en liter vatten.' },
        { typ: 'text', text: 'Halten koldioxid i luften är drygt 400 ppm. Det betyder att drygt 400 av en miljon partiklar i luften är koldioxidmolekyler.' },
        // [BILD B1: enheter för halt, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h2-b1.svg', bredd: 440, hojd: 174, beskrivning: 'Lista över enheter för halt: procent är 1 av 100, promille 1 av 1 000, ppm 1 av 1 000 000, och mg/l är milligram i en liter vatten. Koldioxid i luften är drygt 400 ppm.', bildtext: 'Ju mindre andelen är, desto mindre enhet används. Koldioxiden i luften anges i ppm.' }
      ]
    },
    {
      id: 'utspadning', titel: 'Halten kan sjunka eller öka utan att mängden ändras',
      block: [
        { typ: 'rubrik', text: 'Utspädning ger lägre halt men samma mängd' },
        { typ: 'text', text: '*Utspädning* innebär att ett ämne fördelas i en större mängd vatten eller luft. När du häller mer vatten i ett glas saft blir smaken svagare. Samma mängd av det som gav saften smak finns kvar i glaset, men den är fördelad i mer vätska. Varje klunk innehåller därför mindre av smakämnena.' },
        { typ: 'text', text: 'På samma sätt kan ett utsläpp spädas ut i havet. Halten sjunker där ämnet blandas med mer vatten. Enligt materiaprincipen försvinner inga atomer när ämnet blandas ut. Ämnet finns alltså kvar efter utspädningen, även om det blir svårare att upptäcka i ett vattenprov.' },
        // [BILD B2: utspädning, högre och lägre halt med samma mängd, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h2-b2.svg', bredd: 440, hojd: 228, beskrivning: 'Två bägare. Den vänstra har lite vatten och tolv prickar tätt ihop, högre halt. Den högra har mer vatten och samma tolv prickar glesare, lägre halt.', bildtext: 'Halten blir lägre när mer vatten tillsätts, men mängden av ämnet är densamma.' },
        { typ: 'rubrik', text: 'Bioackumulation gör halten högre i organismer' },
        { typ: 'text', text: '*Bioackumulation* innebär att ett ämne ansamlas i en organism när upptaget går snabbare än organismen kan göra sig av med ämnet. Halten i organismen kan då bli mycket högre än i omgivningen.' },
        { typ: 'text', text: 'DDT kunde finnas i låg halt i vatten och ändå nå höga halter i rovfåglar. Ämnet togs upp av organismer och fördes vidare när djur åt varandra. En rovfågel som åt många bytesdjur fick i sig DDT från varje byte. Med tiden kunde ämnet ansamlas i fågelns kropp.' },
        // [BILD B3: bioackumulation, upptag större än utsöndring, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h2-b3.svg', bredd: 440, hojd: 210, beskrivning: 'En fisk i vatten. I vattnet finns få prickar, i fisken många. En bred pil in, upptag, och en smal pil ut, utsöndring.', bildtext: 'När fisken tar upp ämnet snabbare än den gör sig av med det blir halten i fisken högre än i vattnet.' }
      ]
    },
    {
      id: 'tid', titel: 'Miljöproblem kan utvecklas långsamt och finnas kvar länge',
      block: [
        { typ: 'rubrik', text: 'Vissa ämnen bryts ner mycket långsamt' },
        { typ: 'text', text: 'Principen om *tid|tid (principen)* handlar både om hur lång tid det tar för ett miljöproblem att utvecklas och om hur länge det kan finnas kvar. Ett ämnes *nedbrytningstid* beskriver hur lång tid det tar för ämnet att brytas ner i naturen. Ämnen som är mycket svåra att bryta ner kallas *persistenta|persistent*. PFAS är exempel på ämnen som är mycket svåra att bryta ner fullständigt.' },
        { typ: 'text', text: 'Om ett svårnedbrytbart ämne släpps ut lite i taget kan det ansamlas över tid, även om varje utsläpp är litet. *Exponering* innebär att någon utsätts för ett ämne. För vissa ämnen kan långvarig exponering ge skador även om halten är låg. Utsläpp kan också påverka miljön långt efter att de har skett. En del av den koldioxid som släpps ut finns till exempel kvar i atmosfären i hundratals år.' },
        { typ: 'rubrik', text: 'Effekter kan komma sent och vara svåra att vända' },
        { typ: 'text', text: 'En *fördröjd effekt* innebär att en skada märks först långt efter utsläppet eller exponeringen. Den som har andats in asbestfibrer kan till exempel utveckla en lungsjukdom flera årtionden senare.' },
        { typ: 'text', text: 'En *tröskeleffekt*, ibland kallad ”tipping point”, är något annat. När en förändring passerar en gräns kan även ett litet tillskott ge en stor och plötslig förändring. En sjö som får allt mer näringsämnen kan länge se klar ut. När en gräns passeras kan vattnet snabbt bli grumligt och fullt av alger. Sjön kan sedan vara svår att få tillbaka till sitt tidigare tillstånd. Vid en fördröjd effekt ligger tyngdpunkten på tiden mellan påverkan och skadan. Vid en tröskeleffekt ligger den på vad som händer när en gräns passeras.' },
        // [BILD B4: fördröjd effekt och tröskeleffekt, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h2-b4.svg', bredd: 440, hojd: 164, beskrivning: 'Två diagram. Det vänstra visar ett utsläpp och en skada som märks långt senare. Det högra visar en sjö som länge är klar när tillförseln ökar, och som plötsligt blir grumlig vid en gräns.', bildtext: 'Vid en fördröjd effekt dröjer skadan länge. Vid en tröskeleffekt ger en liten ökning förbi en gräns en stor och plötslig förändring.' },
        { typ: 'text', text: '*Återhämtningstid* är den tid det tar för miljön att återhämta sig när utsläppen har minskat eller upphört. Ozonlagret återhämtar sig sedan freonerna fasades ut, men det tar flera årtionden. Det vi släpper ut i dag kan alltså påverka miljön långt in i framtiden.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Hur skadligt ett ämne är beror på halten. Kväve och fosfor behövs, men höga halter ger övergödning.',
          'Halter anges i procent, promille, ppm och mg/l. Luften innehåller drygt 400 ppm koldioxid.',
          'Vid utspädning sjunker halten men mängden är densamma. Vid bioackumulation blir halten i en organism högre än i omgivningen.',
          'Persistenta ämnen ansamlas över tid. En fördröjd effekt märks långt efter utsläppet. En tröskeleffekt är en plötslig förändring när en gräns passeras. Återhämtningen kan ta årtionden.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
