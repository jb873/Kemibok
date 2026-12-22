/* 📘 STANDARD – ur doc/leveranser/hallbar-utveckling/Kap4-D3-B-Kolets-kretslopp-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Kolatomer kan flytta på några år eller ligga stilla i miljontals år' },
        { typ: 'text', text: 'En kolatom i luften kan hamna i ett blad och återvända till luften när bladet bryts ner. En annan kolatom kan ligga kvar i berggrunden i miljontals år. Det är skillnaden i tid som skiljer kolets korta kretslopp från det långa.' },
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
        { typ: 'rubrik', text: 'Kolet lagras på olika platser' },
        { typ: 'text', text: 'Platser där kol finns lagrat kallas *kollager*. I luften finns kol bland annat i koldioxid. I haven finns kol bland annat som löst koldioxid. Kol finns också i allt levande och i marken, både i döda växtdelar och i *humus*, som bildas när rester av växter och djur bryts ner. I berggrunden finns stora kollager i kalksten och i kol, olja och naturgas. Torvmarker, som mossar, är också stora kollager. Där bryts döda växtdelar ner mycket långsamt, eftersom marken är blöt och nästan saknar syre. Om en torvmark dikas ut börjar torven brytas ner, och då blir den i stället en källa till koldioxid.' },
        // [BILD B1: kolets kollager i det korta och det långa kretsloppet, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h3-b1.svg', bredd: 440, hojd: 242, beskrivning: 'Två grupper av kollager. Det korta kretsloppet: luften, haven, det levande och marken. Det långa kretsloppet: kalksten och fossila bränslen.', bildtext: 'Kolet finns i kollager. Mellan de övre lagren flyttar kolet på år och årtionden, till och från berggrunden på miljontals år.' },
        { typ: 'text', text: 'Enligt materiaprincipen försvinner inga kolatomer vid kemiska reaktioner. De kan flytta mellan kollagren och ingå i olika kemiska föreningar på vägen. När en växt tar upp koldioxid från luften kan en kolatom som ingick i koldioxiden senare bli en del av ett blad eller en rot. Sådana förflyttningar hör till det *korta kretsloppet|kolets korta kretslopp*. Förflyttningar till och från berggrunden hör till det *långa kretsloppet|kolets långa kretslopp*. Kolet går alltså i kretslopp, men det gör inte energin. Energin kommer från solen, binds i fotosyntesen och avges till slut som värme, medan samma kolatomer används om och om igen.' }
      ]
    },
    {
      id: 'korta', titel: 'I det korta kretsloppet flyttar kolet på år och årtionden',
      block: [
        { typ: 'rubrik', text: 'Fotosyntes och cellandning för kolet fram och tillbaka' },
        { typ: 'text', text: 'Vid fotosyntesen tar växter upp koldioxid. Kolet hamnar först i druvsocker och kan sedan ingå i andra ämnen som bygger upp växten.' },
        { typ: 'text', text: '\\[\\text{koldioxid} + \\text{vatten} + \\text{ljusenergi} \\rightarrow \\text{druvsocker} + \\text{syrgas}\\]' },
        { typ: 'text', text: 'När ett djur äter en växt förs en del av kolet vidare till djuret. Vid cellandningen bildas koldioxid som kan komma tillbaka till luften när djuret andas ut. Även växter har cellandning och avger koldioxid.' },
        { typ: 'text', text: '\\[\\text{druvsocker} + \\text{syrgas} \\rightarrow \\text{koldioxid} + \\text{vatten} + \\text{energi}\\]' },
        { typ: 'text', text: '*Nedbrytare|nedbrytare*, till exempel bakterier och svampar, bryter ner döda växter och djur. När de använder ämnen från det döda materialet i sin cellandning bildas också koldioxid. När ved eller annan biomassa brinner kommer kol tillbaka till luften som koldioxid. Växterna tog upp det kolet relativt nyligen, så även den förflyttningen hör till det korta kretsloppet.' },
        // [BILD B2: kolets snabba kretslopp, återanvänd k1-a10]
        { typ: 'figur', namn: 'bild', bild: 'img/h3-b2.svg', bredd: 880, hojd: 560, beskrivning: 'En sluten cirkel där kol går från atmosfären till växter genom fotosyntes, vidare till djur genom näringskedjan, och tillbaka till atmosfären genom cellandning och nedbrytning.', bildtext: 'I det korta kretsloppet går kolet mellan luften och det levande genom fotosyntes, cellandning och nedbrytning.' },
        { typ: 'rubrik', text: 'Haven tar emot och släpper ut koldioxid' },
        { typ: 'text', text: 'Koldioxid rör sig hela tiden åt båda hållen mellan luften och haven. En del koldioxid löser sig i havsvattnet och en del lämnar vattnet och går tillbaka till luften. När lika mycket går åt båda hållen råder dynamisk jämvikt för utbytet.' },
        { typ: 'text', text: 'I det korta kretsloppet kan en kolatom gå från luften till en växt och tillbaka på några år eller årtionden. En kolatom i ett löv kan återvända till luften när lövet bryts ner. En kolatom i trädets stam kan bli kvar betydligt längre.' }
      ]
    },
    {
      id: 'langa', titel: 'I det långa kretsloppet flyttar kolet på miljontals år',
      block: [
        { typ: 'rubrik', text: 'Kol lagras i berggrunden och i fossila bränslen' },
        { typ: 'text', text: 'En liten del av det döda materialet bryts aldrig ner helt. Det kan till exempel begravas i lera eller hamna på en botten där vattnet innehåller lite syre. När materialet begravs djupare kan tryck och värme under miljontals år omvandla det till kol, olja eller naturgas. De kallas *fossila bränslen|fossilt bränsle* och bildas fortfarande mycket långsamt.' },
        { typ: 'text', text: 'Kol lagras också i bergarter. När havsdjur med skal av kalk dör kan skalen sjunka till botten. Där kan de med tiden bli en del av *kalksten*, en bergart som innehåller mycket kol. När kalksten vittrar, alltså långsamt bryts ner, kan kolet lösas i vatten och följa med vattendragen till havet. En annan väg går via vulkaner, som släpper ut koldioxid till luften. På naturlig väg tar det lång tid för kol att återvända från berggrunden till atmosfären.' },
        // [BILD B3: det långa kretsloppet och förbränningen av fossila bränslen, förlopp med numrerade steg]
        { typ: 'figur', namn: 'bild', bild: 'img/h3-b3.svg', bredd: 880, hojd: 560, beskrivning: 'Det långa kretsloppet i fyra steg: döda rester begravs, fossila bränslen och kalksten bildas under miljontals år, vulkaner och vittring för långsamt tillbaka kolet, och förbränning släpper ut kolet i luften på några årtionden.', bildtext: 'På naturlig väg flyttar kolet till och från berggrunden på miljontals år. Förbränningen tar en genväg på några årtionden.' },
        { typ: 'rubrik', text: 'Förbränningen av fossila bränslen kopplar ihop kretsloppen' },
        { typ: 'text', text: 'När vi förbränner fossila bränslen kan kol som varit lagrat i miljontals år släppas ut som koldioxid på några årtionden. Kol flyttas då från det långa kretsloppet till det korta snabbare än genom de naturliga processerna. Tillförseln av koldioxid till luften blir större än vad växter och hav tillsammans hinner ta upp. Därför ökar halten koldioxid i luften.' },
        // [BILD B4: koldioxid i luften, tillförsel större än bortförsel, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h3-b4.svg', bredd: 440, hojd: 208, beskrivning: 'Tillförsel och bortförsel av koldioxid i luften. Tillförseln är cellandning, nedbrytning, förbränning av biomassa och förbränning av fossila bränslen. Bortförseln är fotosyntes och upptag i haven. Tillförseln är större, så mängden ökar.', bildtext: 'Förbränningen av fossila bränslen ger ett tillskott som växter och hav inte hinner ta upp. Därför ökar halten.' },
        { typ: 'text', text: 'Kolet i ved och andra *biobränslen|biobränsle*, alltså bränslen från biomassa, kommer från det korta kretsloppet. Om ny skog växer upp kan den ta upp en mängd koldioxid som motsvarar det som släpptes ut när veden brann. Men det tar lång tid, ofta många årtionden.' },
        { typ: 'text', text: 'Utbytet mellan det korta och det långa kretsloppet var länge i ungefärlig balans. Människans förbränning av fossila bränslen har rubbat den balansen. Följderna behandlas i ett senare delkapitel.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Kol finns i kollager: luften, haven, det levande, marken och berggrunden. Kolatomerna försvinner inte, de flyttar mellan lagren.',
          'I det korta kretsloppet flyttar kolet på år och årtionden genom fotosyntes, cellandning, nedbrytning, förbränning av biomassa och utbytet med haven.',
          'I det långa kretsloppet flyttar kolet på miljontals år. Det lagras i fossila bränslen och kalksten och återvänder långsamt, bland annat genom vulkaner.',
          'När vi förbränner fossila bränslen flyttas kol från det långa kretsloppet till det korta på några årtionden. Tillförseln blir större än bortförseln, och halten koldioxid i luften ökar.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
