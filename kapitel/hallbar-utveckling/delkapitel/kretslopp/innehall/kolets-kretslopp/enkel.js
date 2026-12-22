/* 📗 ENKEL – ur doc/leveranser/hallbar-utveckling/Kap4-D3-B-Kolets-kretslopp-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Kolatomer kan flytta på några år eller ligga stilla i miljontals år' },
        { typ: 'text', text: 'Kolatomerna på jorden flyttar runt, precis som vattnet. Men de gör det i två helt olika takt. Vissa kolatomer går ett varv på några år. Andra ligger stilla i berget i miljontals år. Därför talar man om två kretslopp för kolet: ett kort och ett långt.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad ett *kollager* är och var kolet finns',
          'hur kolet flyttar i det *korta kretsloppet|kolets korta kretslopp* och i det *långa kretsloppet|kolets långa kretslopp*',
          'varför förbränningen av *fossila bränslen|fossilt bränsle* ökar halten koldioxid i luften'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'kollager', titel: 'Kolatomerna finns i luften, haven, det levande och berggrunden',
      block: [
        { typ: 'rubrik', text: 'Kolet finns på många platser' },
        { typ: 'text', text: 'En plats där kol finns sparat kallas ett *kollager*. Det finns kol på många ställen:' },
        { typ: 'numrerad', punkter: [
          'I luften, som koldioxid.',
          'I haven, som koldioxid som har löst sig i vattnet.',
          'I allt som lever, alltså växter, djur och människor.',
          'I marken, i döda växtdelar och i *humus*. Humus är den mörka jord som bildas när rester av växter och djur bryts ner. Mossar och andra torvmarker har mycket kol, eftersom växtdelarna där nästan inte bryts ner.',
          'I berggrunden, i kalksten och i kol, olja och naturgas.'
        ] },
        // [BILD B1: kolets kollager i det korta och det långa kretsloppet, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h3-b1.svg', bredd: 440, hojd: 242, beskrivning: 'Två grupper av kollager. Det korta kretsloppet: luften, haven, det levande och marken. Det långa kretsloppet: kalksten och fossila bränslen.', bildtext: 'Här finns kolet. Överst det som flyttar fort, underst det som ligger stilla länge.' },
        { typ: 'rubrik', text: 'Två kretslopp' },
        { typ: 'text', text: 'Kolatomerna försvinner aldrig. Det säger materiaprincipen. De flyttar mellan lagren. När kolet flyttar mellan luften, haven och det levande går det fort. Det kallas det *korta kretsloppet|kolets korta kretslopp*. När kolet flyttar in i berget eller ut ur berget går det mycket långsamt. Det kallas det *långa kretsloppet|kolets långa kretslopp*. Kolatomerna går runt och används igen. Energin gör inte det. Den kommer från solen och blir till slut värme.' }
      ]
    },
    {
      id: 'korta', titel: 'I det korta kretsloppet flyttar kolet på år och årtionden',
      block: [
        { typ: 'rubrik', text: 'Växterna tar upp kolet' },
        { typ: 'text', text: 'Växterna tar koldioxid från luften. I fotosyntesen blir koldioxiden och vattnet till druvsocker och syrgas. Det behövs ljus för att det ska ske.' },
        { typ: 'text', text: '\\[\\text{koldioxid} + \\text{vatten} + \\text{ljusenergi} \\rightarrow \\text{druvsocker} + \\text{syrgas}\\]' },
        { typ: 'text', text: 'Kolet sitter nu i druvsockret. Växten använder sedan kolet till att bygga blad, stam och rötter.' },
        { typ: 'rubrik', text: 'Kolet kommer tillbaka till luften' },
        { typ: 'text', text: 'När ett djur äter en växt får djuret i sig kolet. I djurets celler sker cellandning. Då blir druvsockret till koldioxid igen, och djuret andas ut den. Växter har också cellandning.' },
        { typ: 'text', text: '\\[\\text{druvsocker} + \\text{syrgas} \\rightarrow \\text{koldioxid} + \\text{vatten} + \\text{energi}\\]' },
        { typ: 'text', text: 'När växter och djur dör tar *nedbrytare|nedbrytare* hand om dem. Det är till exempel bakterier och svampar. De bryter ner det döda, och då bildas också koldioxid. När du eldar ved kommer kolet i veden tillbaka till luften som koldioxid. Trädet tog upp det kolet för inte så länge sedan. Därför hör också det till det korta kretsloppet.' },
        // [BILD B2: kolets snabba kretslopp, återanvänd k1-a10]
        { typ: 'figur', namn: 'bild', bild: 'img/h3-b2.svg', bredd: 880, hojd: 560, beskrivning: 'En sluten cirkel där kol går från atmosfären till växter genom fotosyntes, vidare till djur genom näringskedjan, och tillbaka till atmosfären genom cellandning och nedbrytning.', bildtext: 'Växterna tar upp kolet. Djur och nedbrytare släpper ut det igen.' },
        { typ: 'rubrik', text: 'Havet och luften byter koldioxid' },
        { typ: 'text', text: 'Koldioxid går hela tiden mellan luften och havet, åt båda hållen. När lika mycket går åt båda hållen är det dynamisk jämvikt. Det har du läst om tidigare.' },
        { typ: 'rubrik', text: 'Ett varv tar några år' },
        { typ: 'text', text: 'I det korta kretsloppet kan en kolatom gå från luften till en växt och tillbaka på några år. Ett löv som faller på hösten bryts ner snabbt. Kolet i en stor trädstam kan stanna i hundra år eller mer.' }
      ]
    },
    {
      id: 'langa', titel: 'I det långa kretsloppet flyttar kolet på miljontals år',
      block: [
        { typ: 'rubrik', text: 'Kol hamnar i berget' },
        { typ: 'text', text: 'Det mesta som dör bryts ner. Men en liten del bryts aldrig ner helt. Det kan hända när döda växter och djur hamnar i lera eller på en sjöbotten eller havsbotten där det finns lite syre. Med tiden hamnar resterna djupare ner. Där är trycket högt och det är varmt. Efter miljontals år har resterna blivit kol, olja eller naturgas. De kallas *fossila bränslen|fossilt bränsle*. Fossila bränslen bildas fortfarande, men det går mycket långsamt.' },
        { typ: 'rubrik', text: 'Kalksten av gamla skal' },
        { typ: 'text', text: 'Många djur i havet har skal av kalk. När de dör sjunker skalen till botten. Efter mycket lång tid kan de bli till *kalksten*. Kalksten innehåller mycket kol.' },
        { typ: 'rubrik', text: 'Långsamt tillbaka' },
        { typ: 'text', text: 'Kolet i berget kommer tillbaka mycket långsamt. Kalksten kan vittra, alltså långsamt brytas ner, och kolet följer då med vattnet till havet. Vulkaner släpper ut koldioxid i luften. Men det tar mycket lång tid.' },
        // [BILD B3: det långa kretsloppet och förbränningen av fossila bränslen, förlopp med numrerade steg]
        { typ: 'figur', namn: 'bild', bild: 'img/h3-b3.svg', bredd: 880, hojd: 560, beskrivning: 'Det långa kretsloppet i fyra steg: döda rester begravs, fossila bränslen och kalksten bildas under miljontals år, vulkaner och vittring för långsamt tillbaka kolet, och förbränning släpper ut kolet i luften på några årtionden.', bildtext: 'Steg 1–3 tar miljontals år. Steg 4, när vi eldar fossila bränslen, går på några årtionden.' },
        { typ: 'rubrik', text: 'Vi tar en genväg' },
        { typ: 'text', text: 'När vi eldar kol, olja och naturgas händer något nytt. Kol som har legat i berget i miljontals år blir koldioxid på bara några årtionden. Vi flyttar alltså kol från det långa kretsloppet till det korta, mycket snabbare än naturen gör. Tänk på tillförsel och bortförsel. Det kommer mer koldioxid till luften än växterna och haven hinner ta upp. Därför blir det mer och mer koldioxid i luften.' },
        // [BILD B4: koldioxid i luften, tillförsel större än bortförsel, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h3-b4.svg', bredd: 440, hojd: 208, beskrivning: 'Tillförsel och bortförsel av koldioxid i luften. Tillförseln är cellandning, nedbrytning, förbränning av biomassa och förbränning av fossila bränslen. Bortförseln är fotosyntes och upptag i haven. Tillförseln är större, så mängden ökar.', bildtext: 'Det kommer in mer koldioxid än det går ut. Därför blir det mer och mer.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: när vi eldar fossila bränslen flyttar vi kol från berget till luften mycket snabbare än naturen hinner ta tillbaka det.' },
        { typ: 'rubrik', text: 'Ved är inte samma sak' },
        { typ: 'text', text: 'Ved och andra bränslen från växter kallas *biobränslen|biobränsle*. Kolet i dem kommer från det korta kretsloppet. Om ny skog växer upp kan träden ta upp lika mycket koldioxid igen. Men det tar lång tid, ofta många årtionden.' },
        { typ: 'rubrik', text: 'Balansen har rubbats' },
        { typ: 'text', text: 'Under mycket lång tid var det korta och det långa kretsloppet i ungefär balans. Människorna har rubbat den balansen. Vad det leder till läser du om senare.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Kol finns i luften, haven, allt levande, marken och berget. Kolatomerna försvinner aldrig, de flyttar.',
          'I det korta kretsloppet går kolet runt på några år genom fotosyntes, cellandning, nedbrytning och eld.',
          'I det långa kretsloppet ligger kolet i berget i miljontals år, i fossila bränslen och kalksten.',
          'När vi eldar fossila bränslen flyttar vi kol från berget till luften mycket fort. Därför ökar koldioxiden i luften.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
