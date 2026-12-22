/* 📘 STANDARD – ur doc/leveranser/hallbar-utveckling/Kap4-D4-C-Overgodning-och-avloppsvattnet-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'För mycket näring kan leda till syrebrist' },
        { typ: 'text', text: 'Kväve och fosfor är nödvändiga för att växter och alger ska kunna växa. Ändå kan stora utsläpp av dessa näringsämnen leda till att fiskar dör och att stora områden på havsbotten blir nästan helt utan djurliv. Förklaringen finns i vad som händer när algerna dör och bryts ner.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur *övergödning* leder till *syrebrist* och döda bottnar',
          'varifrån utsläppen av kväve och fosfor kommer',
          'hur våtmarker och reningsverk minskar övergödningen',
          'vad som händer med slammet och föroreningarna i avloppsvattnet'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'overgodning', titel: 'Övergödning kan leda till döda bottnar',
      block: [
        { typ: 'rubrik', text: 'Mer näring gör att alger och vattenväxter växer snabbare' },
        { typ: 'text', text: 'I sjöar och hav råder det ofta brist på något av näringsämnena kväve och fosfor, och därför begränsar de hur mycket alger och vattenväxter som kan växa. När tillförseln av näringsämnen blir större än bortförseln ökar halterna i vattnet, och alger och vattenväxter kan då växa betydligt mer än tidigare. Det kallas *övergödning*. Om mängden alger ökar kraftigt på kort tid kallas det *algblomning*. Vattnet blir grumligt, och algerna kan bilda ett tätt lager vid ytan. Som du läste i De sex principerna kan en sjö länge ta emot mer näring utan att förändras särskilt mycket, men när en gräns passeras kan den snabbt bli grumlig. Det är ett exempel på en tröskeleffekt.' },
        { typ: 'rubrik', text: 'Nedbrytningen av döda alger förbrukar syre' },
        { typ: 'text', text: 'När algerna dör sjunker de mot botten. Där bryts de ner av bakterier som använder syrgas i sin cellandning, och ju mer dött material som sjunker till botten, desto mer syrgas förbrukas. Om syrgasen förbrukas snabbare än ny syrgas tillförs uppstår *syrebrist* i bottenvattnet. Fiskar som kan simma därifrån lämnar området, medan bottendjur som inte kan fly riskerar att dö. Blir syrebristen tillräckligt stor uppstår *döda bottnar|död botten*, där nästan inga djur kan överleva. I Östersjön finns stora områden med sådana bottnar.' },
        { typ: 'text', text: 'Varmt vatten kan lösa mindre syrgas än kallt vatten, och därför blir syrebristen ofta störst på sensommaren. Som du läste i fosforns kretslopp kan syrefria bottnar dessutom släppa fosfor som har legat bundet i bottnens sediment. Då kommer ännu mer näring ut i vattnet, och övergödningen förstärker sig själv.' },
        // [BILD C1: ny h4-c1, en sjö i genomskärning: tillförsel av kväve och fosfor, algblomning, döda alger som sjunker, bakterier som bryter ner dem, syrebrist och döda bottnar, förlopp]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-c1.svg', bredd: 880, hojd: 600, beskrivning: 'En sjö i genomskärning i fem steg: kväve och fosfor tillförs från åkern, algerna blommar vid ytan, döda alger sjunker, bakterier bryter ner dem och förbrukar syrgas, och vid botten blir det syrebrist och döda bottnar.', bildtext: 'Mer näring ger fler alger. När de döda algerna bryts ner förbrukas syrgas, och vid botten kan det bli syrebrist.' }
      ]
    },
    {
      id: 'kallor', titel: 'Kväve och fosfor kommer från flera olika källor',
      block: [
        { typ: 'rubrik', text: 'Jordbruk, avlopp och förbränning tillför näringsämnen' },
        { typ: 'text', text: 'Inom jordbruket används konstgödsel och stallgödsel för att grödorna ska växa bättre. De näringsämnen som grödorna inte tar upp kan följa med regnvattnet till bäckar, sjöar och hav. Nitrat löser sig lätt i vatten och följer därför med vattnet genom marken, medan fosfat oftast är bundet till jordpartiklar och följer med när regnet spolar bort jord från åkrarna. Hushållens avloppsvatten innehåller också kväve och fosfor, och det mesta kommer från urin och avföring. Dessutom bildas kväveoxider vid förbränning i bland annat motorer och kraftverk. De sprids med vindarna och når så småningom marken och vattnet med nederbörden.' },
        { typ: 'rubrik', text: 'Våtmarker fångar upp näringsämnen' },
        { typ: 'text', text: 'Ett område som tar upp mer av ett ämne än det avger kallas en *sänka* för ämnet. En *våtmark* är ett område där marken är täckt av vatten eller är vattenmättad under stora delar av året. Där kan bakterier genom denitrifikation omvandla nitrat till kvävgas, som går tillbaka till luften, samtidigt som fosfor stannar kvar i bottnens sediment. Genom att anlägga våtmarker och lämna *kantzoner|kantzon*, alltså remsor med växtlighet mellan åkrar och vattendrag, kan man minska mängden näringsämnen som når sjöar och hav.' },
        // [BILD C2: ny h4-c2, en åker med kantzon, en bäck och en våtmark: kantzonen fångar jordpartiklar, fosfor samlas i våtmarkens sediment och kväve går tillbaka till luften som kvävgas, förlopp]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-c2.svg', bredd: 880, hojd: 560, beskrivning: 'En åker med kantzon, en bäck och en våtmark i tre steg: kantzonen fångar jord, fosfor stannar i våtmarkens sediment och nitrat blir kvävgas som går tillbaka till luften.', bildtext: 'Kantzonen och våtmarken fångar näring innan den når sjöar och hav.' }
      ]
    },
    {
      id: 'reningsverket', titel: 'Reningsverket minskar utsläppen från avloppsvattnet',
      block: [
        { typ: 'rubrik', text: 'Näringsämnena tas om hand och kan återföras till jordbruket' },
        { typ: 'text', text: 'I delkapitlet om separationsmetoder läste du hur avloppsvatten renas. Fosforn tas bort med kemisk fällning, och bakterier hjälper till att ta bort kvävet. Ett viktigt syfte är att minska övergödningen. I svenska reningsverk tas omkring 95 procent eller mer av fosforn bort, medan andelen kväve är lägre och varierar mellan reningsverken.' },
        { typ: 'text', text: 'Slammet från reningen kan rötas i en miljö utan syre. Då bildas *biogas*, som kan användas som fordonsbränsle. Det som återstår kallas *rötslam* och innehåller näringsämnen som kan återföras till åkrarna. Slammet kan dock också innehålla metaller, läkemedelsrester och mikroplast. Därför måste slam som används i jordbruket kontrolleras och klara bland annat gränsvärden för metaller.' },
        { typ: 'rubrik', text: 'Reningsverket kan inte ta bort alla föroreningar' },
        { typ: 'text', text: 'Vanliga reningsverk är inte byggda för att ta bort alla läkemedelsrester och hormoner. En del följer därför med det renade vattnet ut i naturen, där de kan påverka fiskar och andra djur. Vissa hormoner kan till exempel göra att fiskhanar utvecklar honliga egenskaper. Därför ska överblivna läkemedel lämnas till apoteket och inte spolas ner i toaletten. Även annat som spolas ner ställer till problem: fett och våtservetter kan orsaka stopp i avloppsrören, och kemikalier kan störa bakteriernas arbete i reningsverket.' },
        // [BILD C3: ny h4-c3, avloppsvattnets väg genom reningsverket: renat vatten ut, föroreningar som finns kvar, biogas och näringsämnen som kan återföras till åkern, förlopp]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-c3.svg', bredd: 440, hojd: 268, beskrivning: 'Avloppsvattnets väg genom reningsverket: vattnet renas med galler och sand, bakterier och kemisk fällning och går ut renat, men läkemedelsrester finns kvar. Slammet rötas utan syre till biogas och rötslam, som ger näring till åkern.', bildtext: 'Reningsverket tar bort det mesta av fosforn och en del av kvävet. Slammet blir biogas och rötslam.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Övergödning uppstår när för mycket kväve och fosfor tillförs sjöar och hav. Då växer alger och vattenväxter mycket mer än vanligt.',
          'När döda alger bryts ner förbrukar bakterier syrgas, och det kan leda till syrebrist och döda bottnar.',
          'Jordbruk, avloppsvatten och förbränning bidrar till övergödningen.',
          'Våtmarker, kantzoner och reningsverk minskar tillförseln av näringsämnen.',
          'Avloppsslam kan ge biogas och gödsel, men både slammet och det renade vattnet kan innehålla föroreningar.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
