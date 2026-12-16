/* 📗 ENKEL – ur doc/leveranser/rena-amnen-och-blandningar/Kap1-D7-C-Suspension-och-emulsion-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Lerigt vatten, mjölk och majonnäs är blandningar' },
        { typ: 'text', text: 'Vatten i en lerig vattenpöl är grumligt. Mjölk är vit. Majonnäs är tjock och vit. Alla tre är blandningar där något är utspritt i vatten, men inte löst. I vattenpölen är det små korn av lera. I mjölken och majonnäsen är det små droppar av fett eller olja.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad en *suspension* är, och vad som skiljer den från en lösning',
          'vad en *emulsion* är, och vad som skiljer den från en suspension',
          'hur ett *emulgeringsmedel* håller ihop en emulsion, och hur diskmedel tar bort fett'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'suspension', titel: 'I en suspension finns små fasta partiklar i en vätska',
      block: [
        { typ: 'rubrik', text: 'Fasta korn i vatten' },
        { typ: 'text', text: 'En *suspension* (uppslamning) är en blandning där små korn av ett fast ämne är utspridda i en vätska. Kornen har inte löst sig. De finns kvar som små korn.' },
        { typ: 'text', text: 'Kornen gör att ljuset inte går rakt igenom. Därför ser en suspension grumlig ut. Lerigt vatten är en suspension. Vattenfärg också. Och potatismjöl som du rör ut i kallt vatten.' },
        { typ: 'rubrik', text: 'Kornen sjunker' },
        { typ: 'text', text: 'Om en suspension får stå sjunker kornen till botten. Så här går det till med sand och lera i vatten:' },
        { typ: 'numrerad', punkter: [
          'Du skakar flaskan. Vattnet blir grumligt.',
          'Sanden är tung och sjunker fort till botten.',
          'Leran har mycket små korn. Den sjunker långsamt, och vattnet är grumligt länge.',
          'Efter lång tid ligger leran ovanpå sanden. Vattnet ovanför är klart.'
        ] },
        // [BILD C1: en suspension av sand och lera får stå, förlopp: 1. nyskakad flaska, grumligt vatten med sand och lera överallt, 2. efter en stund ligger sanden på botten och vattnet är fortfarande grumligt av lera, 3. efter lång tid ligger ett lager lera ovanpå sanden och vattnet ovanför är klart]
        { typ: 'figur', namn: 'bild', bild: 'img/m7-c1.svg', bredd: 440, hojd: 216, beskrivning: 'Tre steg med en flaska lerigt vatten: först grumligt överallt, sedan sand på botten och fortfarande grumligt, och till sist ett lerlager ovanpå sanden och klart vatten.', bildtext: 'Följ siffrorna. Tunga korn sjunker först.' },
        { typ: 'text', text: 'När kornen sjunker till botten kallas det *sedimentation*. Hur man använder det för att skilja ämnen åt lär du dig i nästa delkapitel.' },
        { typ: 'rubrik', text: 'Olikt en lösning' },
        { typ: 'text', text: 'En lösning fungerar inte så. Sockret i sockervatten sjunker aldrig till botten. Det är löst, och lösningen är genomskinlig.' }
      ]
    },
    {
      id: 'emulsion', titel: 'I en emulsion finns små droppar av en vätska i en annan',
      block: [
        { typ: 'rubrik', text: 'Droppar i stället för korn' },
        { typ: 'text', text: 'Olja och vatten löser sig inte i varandra. Men om du skakar dem hårt blir oljan till små droppar i vattnet. En sådan blandning kallas en *emulsion*.' },
        { typ: 'text', text: 'En emulsion ser grumlig ut, precis som en suspension. Skillnaden är att det i en suspension är fasta korn och i en emulsion små droppar av en vätska.' },
        // [BILD C2: lösning, suspension och emulsion, struktur, jämförelse: tre bägare med var sin förstorad ruta. Lösning: klar, enskilda molekyler jämnt fördelade bland vattenmolekylerna. Suspension: grumlig, små fasta korn i vattnet. Emulsion: grumlig, små runda oljedroppar i vattnet]
        { typ: 'figur', namn: 'bild', bild: 'img/m7-c2.svg', bredd: 440, hojd: 238, beskrivning: 'Tre bägare: en klar lösning med enskilda molekyler, en grumlig suspension med små fasta korn och en grumlig emulsion med små oljedroppar.', bildtext: 'Molekyler, korn eller droppar.' },
        { typ: 'rubrik', text: 'Dressingen skiljer sig' },
        { typ: 'text', text: 'Om du låter en emulsion stå slås dropparna ihop igen. Oljan har lägre densitet, så den lägger sig överst. Därför måste du skaka en dressing av olja och vinäger innan du häller den på salladen.' },
        { typ: 'rubrik', text: 'Emulsioner i köket' },
        { typ: 'text', text: 'Mjölk är små fettdroppar i vatten. Majonnäs är små oljedroppar i vatten. Smör är tvärtom: små vattendroppar i fett. Många hudkrämer är också emulsioner.' }
      ]
    },
    {
      id: 'emulgeringsmedel', titel: 'Ett emulgeringsmedel håller ihop en emulsion',
      block: [
        { typ: 'rubrik', text: 'Två olika ändar' },
        { typ: 'text', text: 'Ett *emulgeringsmedel* gör att en emulsion inte skiljer sig. Dess molekyler har två olika ändar. Den ena änden är *vattenvänlig*. Den är polär och dras till vattnet. Den andra änden är *fettvänlig*. Den är opolär och dras till fettet.' },
        { typ: 'rubrik', text: 'Runt varje droppe' },
        { typ: 'text', text: 'Den fettvänliga änden sticker in i oljedroppen. Den vattenvänliga änden pekar ut mot vattnet. Varje oljedroppe får ett skal av emulgeringsmedel. Skalet gör att dropparna inte kan slås ihop.' },
        // [BILD C3: emulgeringsmedel runt en oljedroppe, struktur: en oljedroppe i vatten omgiven av emulgeringsmedlets molekyler, ritade som ett runt huvud (vattenvänlig del) och en svans (fettvänlig del). Svansarna sticker in i droppen och huvudena pekar ut mot vattnet. Namnen ”vattenvänlig del” och ”fettvänlig del” vid en av molekylerna]
        { typ: 'figur', namn: 'bild', bild: 'img/m7-c3.svg', bredd: 440, hojd: 216, beskrivning: 'En oljedroppe i vatten omgiven av emulgeringsmedlets molekyler, med den fettvänliga svansen in i droppen och det vattenvänliga huvudet ut mot vattnet.', bildtext: 'Emulgeringsmedlet bildar ett skal runt droppen.' },
        { typ: 'text', text: 'I majonnäs är det äggulan som innehåller emulgeringsmedel. Därför håller majonnäsen ihop, fast den mest är olja. I mjölk är det mjölkens proteiner som håller ihop fettdropparna.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: ett emulgeringsmedel har en vattenvänlig och en fettvänlig ände, och därför kan det hålla ihop olja och vatten.' },
        { typ: 'rubrik', text: 'Så tar diskmedel bort fett' },
        { typ: 'text', text: 'Diskmedel och tvål fungerar som emulgeringsmedel. Så här tar diskmedlet bort fett från en tallrik:' },
        { typ: 'numrerad', punkter: [
          'Det finns fett på tallriken. Vatten ensamt tar inte bort det, eftersom fett är opolärt och vatten polärt.',
          'Diskmedlets fettvänliga ände fastnar i fettet. Den vattenvänliga änden pekar ut mot vattnet.',
          'Fettet lossnar som små droppar. Varje droppe har ett skal av diskmedel.',
          'Dropparna följer med vattnet när du sköljer. Tallriken blir ren.'
        ] },
        // [BILD C4: diskmedel tar bort fett, förlopp: 1. en fettfläck på en tallrik i vatten, 2. diskmedlets molekyler fastnar med svansen i fettet och huvudet ut mot vattnet, 3. fettet lossnar som en droppe omgiven av diskmedel, 4. droppen följer med vattnet och tallriken är ren]
        { typ: 'figur', namn: 'bild', bild: 'img/m7-c4.svg', bredd: 440, hojd: 248, beskrivning: 'Fyra steg: fett på en tallrik, diskmedlets molekyler fastnar i fettet, fettet lossnar som en droppe omgiven av diskmedel, och droppen sköljs bort.', bildtext: 'Följ siffrorna. Diskmedlet bygger en bro mellan fett och vatten.' },
        { typ: 'text', text: 'Diskmedlet bygger alltså en bro mellan fettet och vattnet.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En suspension är små fasta korn i en vätska. Kornen sjunker om den får stå. Det kallas sedimentation.',
          'En lösning är genomskinlig, och det lösta ämnet sjunker aldrig.',
          'En emulsion är små droppar av en vätska i en annan. Mjölk och majonnäs är emulsioner.',
          'Ett emulgeringsmedel har en vattenvänlig och en fettvänlig ände. Det håller ihop en emulsion.',
          'Diskmedel lossar fett i små droppar som kan sköljas bort.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
