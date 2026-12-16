/* 📘 STANDARD – ur doc/leveranser/rena-amnen-och-blandningar/Kap1-D7-C-Suspension-och-emulsion-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Lerigt vatten, mjölk och majonnäs är blandningar' },
        { typ: 'text', text: 'Lerigt vatten, mjölk och majonnäs är alla heterogena blandningar. I det leriga vattnet finns små fasta partiklar. I mjölken och majonnäsen finns i stället små droppar av fett eller olja som är fördelade i vatten.' },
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
        { typ: 'rubrik', text: 'En suspension är grumlig och heterogen' },
        { typ: 'text', text: 'En *suspension* (uppslamning) är en heterogen blandning där små korn av ett fast ämne är fördelade i en vätska utan att ha lösts upp.' },
        { typ: 'text', text: 'När regnvatten samlas i en vattenpöl på en lerig väg blandas små lerpartiklar med vattnet. Partiklarna sprider ljuset åt olika håll så att det inte går rakt igenom blandningen. Därför ser vattnet grumligt ut.' },
        { typ: 'text', text: 'Vattenfärg är ett annat exempel på en suspension. Den innehåller små fasta partiklar av färgämnen som är fördelade i vatten.' },
        { typ: 'text', text: 'Även när potatismjöl rörs ut i kallt vatten bildas en suspension. De små kornen av potatismjöl finns kvar i vattnet och gör blandningen vit och grumlig.' },
        { typ: 'rubrik', text: 'Partiklarna sjunker om suspensionen får stå' },
        { typ: 'text', text: 'Om en suspension får stå stilla kan de fasta partiklarna sjunka till botten. Hur snabbt det går beror bland annat på partiklarnas storlek och densitet.' },
        { typ: 'text', text: 'Stora och tunga korn, som sandkorn, sjunker snabbt. Små lerpartiklar sjunker betydligt långsammare. Därför kan vattnet i en vattenpöl vara grumligt långt efter att det slutat regna.' },
        // [BILD C1: en suspension av sand och lera får stå, förlopp: 1. nyskakad flaska, grumligt vatten med sand och lera överallt, 2. efter en stund ligger sanden på botten och vattnet är fortfarande grumligt av lera, 3. efter lång tid ligger ett lager lera ovanpå sanden och vattnet ovanför är klart]
        { typ: 'figur', namn: 'bild', bild: 'img/m7-c1.svg', bredd: 440, hojd: 216, beskrivning: 'Tre steg med en flaska lerigt vatten: först grumligt överallt, sedan sand på botten och fortfarande grumligt, och till sist ett lerlager ovanpå sanden och klart vatten.', bildtext: 'Sanden sjunker fort och leran långsamt. Att partiklarna sjunker kallas sedimentation.' },
        { typ: 'text', text: 'Att partiklar sjunker till botten kallas *sedimentation*. Det kan användas för att skilja ämnen åt, vilket förklaras i nästa delkapitel om separationsmetoder.' },
        { typ: 'text', text: 'En lösning fungerar annorlunda. När socker löses i vatten sprids enskilda sockermolekyler ut mellan vattenmolekylerna. Lösningen är genomskinlig och det lösta sockret sjunker inte till botten, hur länge lösningen än får stå.' }
      ]
    },
    {
      id: 'emulsion', titel: 'I en emulsion finns små droppar av en vätska i en annan',
      block: [
        { typ: 'rubrik', text: 'Olja och vatten kan blandas till små droppar' },
        { typ: 'text', text: 'Olja och vatten löser sig inte i varandra. Men om en flaska med olja och vatten skakas kraftigt delas oljan upp i små droppar som sprids i vattnet.' },
        { typ: 'text', text: 'En sådan heterogen blandning av två vätskor som inte löser sig i varandra kallas en *emulsion*.' },
        { typ: 'text', text: 'De små oljedropparna sprider ljuset, så att blandningen ser grumlig ut. En emulsion kan därför likna en suspension.' },
        { typ: 'text', text: 'Skillnaden är att en suspension innehåller små fasta partiklar, medan en emulsion innehåller små droppar av en vätska.' },
        // [BILD C2: lösning, suspension och emulsion, struktur, jämförelse: tre bägare med var sin förstorad ruta. Lösning: klar, enskilda molekyler jämnt fördelade bland vattenmolekylerna. Suspension: grumlig, små fasta korn i vattnet. Emulsion: grumlig, små runda oljedroppar i vattnet]
        { typ: 'figur', namn: 'bild', bild: 'img/m7-c2.svg', bredd: 440, hojd: 238, beskrivning: 'Tre bägare: en klar lösning med enskilda molekyler, en grumlig suspension med små fasta korn och en grumlig emulsion med små oljedroppar.', bildtext: 'I en lösning är ämnet utspritt som enskilda molekyler. I en suspension finns fasta korn och i en emulsion droppar.' },
        { typ: 'rubrik', text: 'En emulsion skiljer sig om den får stå' },
        { typ: 'text', text: 'När blandningen av olja och vatten får stå stilla slås de små oljedropparna efter hand ihop till större droppar. Eftersom oljan har lägre densitet än vattnet samlas den överst.' },
        { typ: 'text', text: 'Det syns tydligt i en salladsdressing av olja och vinäger. Efter en stund har dressingen delat upp sig i två lager. Därför behöver flaskan skakas innan dressingen används.' },
        { typ: 'text', text: 'Många vanliga livsmedel är emulsioner. I mjölk finns små fettdroppar fördelade i vatten. I majonnäs finns små oljedroppar fördelade i en vätska som till stor del består av vatten.' },
        { typ: 'text', text: 'I smör är det tvärtom. Där finns små vattendroppar fördelade i fett. Även många hudkrämer är emulsioner.' }
      ]
    },
    {
      id: 'emulgeringsmedel', titel: 'Ett emulgeringsmedel håller ihop en emulsion',
      block: [
        { typ: 'rubrik', text: 'Emulgeringsmedlet lägger sig runt varje droppe' },
        { typ: 'text', text: 'Ett *emulgeringsmedel* är ett ämne som hindrar en emulsion från att dela upp sig i olika lager.' },
        { typ: 'text', text: 'Emulgeringsmedlets molekyler har två delar med olika egenskaper. Den ena delen är *vattenvänlig* och polär. Den andra delen är *fettvänlig* och opolär.' },
        { typ: 'text', text: 'Den fettvänliga delen dras till oljans molekyler och sticker in i oljedroppen. Den vattenvänliga delen dras till vattenmolekylerna och pekar ut mot vattnet.' },
        { typ: 'text', text: 'På så sätt omges varje oljedroppe av ett skikt av emulgeringsmedel. Skiktet hindrar dropparna från att slås ihop till större droppar.' },
        // [BILD C3: emulgeringsmedel runt en oljedroppe, struktur: en oljedroppe i vatten omgiven av emulgeringsmedlets molekyler, ritade som ett runt huvud (vattenvänlig del) och en svans (fettvänlig del). Svansarna sticker in i droppen och huvudena pekar ut mot vattnet. Namnen ”vattenvänlig del” och ”fettvänlig del” vid en av molekylerna]
        { typ: 'figur', namn: 'bild', bild: 'img/m7-c3.svg', bredd: 440, hojd: 216, beskrivning: 'En oljedroppe i vatten omgiven av emulgeringsmedlets molekyler, med den fettvänliga svansen in i droppen och det vattenvänliga huvudet ut mot vattnet.', bildtext: 'Den fettvänliga delen sticker in i oljedroppen och den vattenvänliga delen pekar ut mot vattnet.' },
        { typ: 'text', text: 'I majonnäs innehåller äggulan ämnen som fungerar som emulgeringsmedel. Därför kan majonnäsen hålla ihop trots att den till största delen består av olja. I mjölk hjälper mjölkens proteiner till att hålla fettdropparna åtskilda.' },
        { typ: 'rubrik', text: 'Diskmedel och tvål tar bort fett på samma sätt' },
        { typ: 'text', text: 'Diskmedel och tvål innehåller ämnen som fungerar som emulgeringsmedel. Det förklarar hur de kan hjälpa vatten att ta bort fett.' },
        { typ: 'text', text: 'När en fet tallrik diskas fastnar den fettvänliga delen av diskmedlets molekyler i fettet på tallriken. Den vattenvänliga delen pekar ut mot vattnet.' },
        { typ: 'text', text: 'Fettet lossnar från tallriken i små droppar. Varje fettdroppe omges av diskmedlets molekyler, som hindrar dropparna från att slås ihop igen. Fettdropparna följer sedan med när tallriken sköljs.' },
        // [BILD C4: diskmedel tar bort fett, förlopp: 1. en fettfläck på en tallrik i vatten, 2. diskmedlets molekyler fastnar med svansen i fettet och huvudet ut mot vattnet, 3. fettet lossnar som en droppe omgiven av diskmedel, 4. droppen följer med vattnet och tallriken är ren]
        { typ: 'figur', namn: 'bild', bild: 'img/m7-c4.svg', bredd: 440, hojd: 248, beskrivning: 'Fyra steg: fett på en tallrik, diskmedlets molekyler fastnar i fettet, fettet lossnar som en droppe omgiven av diskmedel, och droppen sköljs bort.', bildtext: 'Diskmedlet lossar fettet i små droppar som kan sköljas bort med vatten.' },
        { typ: 'text', text: 'Regeln ”lika löser lika” förklarar varför vatten ensamt har svårt att ta bort fett. Fettet är opolärt och vattnet är polärt. Diskmedlets molekyler bygger en bro mellan det opolära fettet och det polära vattnet.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En suspension (uppslamning) är små fasta korn i en vätska, till exempel lera i vatten. Den är grumlig, och kornen sjunker till botten om den får stå. Det kallas sedimentation.',
          'I en lösning sjunker det lösta ämnet aldrig till botten, och lösningen är genomskinlig.',
          'En emulsion är små droppar av en vätska i en annan vätska som den inte löser sig i, till exempel mjölk och majonnäs. Utan emulgeringsmedel skiljer den sig om den får stå.',
          'Ett emulgeringsmedel har en vattenvänlig och en fettvänlig del. Det lägger sig runt varje droppe och hindrar dropparna från att slås ihop.',
          'Diskmedel och tvål fungerar som emulgeringsmedel. De lossar fettet i små droppar som kan sköljas bort med vatten.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
