/* 📗 ENKEL – ur doc/leveranser/fossila-branslen/Kap2-D3-A-Fossila-branslen-bildas-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Kolet i bränslena har en gång varit levande' },
        { typ: 'text', text: 'Kol, olja och naturgas kallas *fossila bränslen|fossilt bränsle*. Ordet fossil betyder uppgrävd. Bränslena hämtas nämligen upp ur marken.' },
        { typ: 'text', text: 'Alla tre har bildats av växter och djur som levde för miljontals år sedan. I dag kommer ungefär fyra femtedelar av all energi som används i världen från fossila bränslen.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad ett *fossilt bränsle* är',
          'hur olja och naturgas bildades i havet',
          'hur kol bildades på land, och varför bränslena kan ta slut'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'nedbrytning', titel: 'Fossila bränslen bildades av organismer som inte bröts ner',
      block: [
        { typ: 'rubrik', text: 'Vanligtvis försvinner allt' },
        { typ: 'text', text: 'När en växt eller ett djur dör kommer nedbrytarna. Bakterier och svampar bryter ner materialet, och kolet i kroppen blir koldioxid som går tillbaka till luften.' },
        { typ: 'text', text: 'Det är vad som händer med nästan allt levande. Kolet lånas och lämnas tillbaka.' },
        { typ: 'rubrik', text: 'Utan syre stannar nedbrytningen' },
        { typ: 'text', text: 'Men nedbrytarna behöver syre för att arbeta.' },
        { typ: 'text', text: 'På vissa ställen tar syret slut. I bottenslammet på en havsbotten, i ett kärr, i en sumpmark. Där finns så mycket dött material och så lite syre att nedbrytarna inte hinner med.' },
        { typ: 'text', text: 'Då blir en del av materialet kvar. Det bryts inte ner, utan ligger på botten och begravs av lera och sand.' },
        { typ: 'rubrik', text: 'Tryck och värme under miljontals år' },
        { typ: 'text', text: 'Det här sker i tre steg:' },
        { typ: 'numrerad', punkter: [
          'Nya lager av lera och sand lägger sig ovanpå, år efter år.',
          'Materialet hamnar allt djupare ner, där trycket och temperaturen är höga.',
          'Under miljontals år förändras det långsamt och blir olja, naturgas eller kol.'
        ] },
        { typ: 'text', text: 'Fossila bränslen tog alltså längre tid att bli till än vad människan har funnits.' },
        // [BILD E1: befintlig k3-e1, Det begravda materialet. Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k3-e1.svg', bredd: 780, hojd: 378, beskrivning: 'Tre bilder i genomskärning av en havsbotten. I den första sjunker dött material till botten. I den andra har sediment lagt sig ovanpå. I den tredje ligger materialet djupt ner och utsätts för tryck och värme.', bildtext: 'Materialet som inte bröts ner begravdes, och trycket och värmen gjorde resten.' },
        { typ: 'rubrik', text: 'Kolet var borta i miljontals år' },
        { typ: 'text', text: 'Kolet i de fossila bränslena har legat stilla i marken i miljontals år. Det har varit borta från luften hela tiden.' },
        { typ: 'text', text: 'Därför är det skillnad på att elda ved och att elda olja. Ett träd tog upp sitt kol ur luften för några årtionden sedan. När veden brinner går kolet tillbaka dit det kom ifrån. När olja brinner kommer det ut kol i luften som har varit borta i miljontals år. Mer om kolets väg läser du i kapitlet om hållbar utveckling.' }
      ]
    },
    {
      id: 'olja-och-gas', titel: 'Olja och naturgas bildades av plankton i havet',
      block: [
        { typ: 'rubrik', text: 'Små organismer sjönk till botten' },
        { typ: 'text', text: 'Olja och naturgas kommer från havet. De bildades av plankton, alltså mycket små växter och djur som svävar i vattnet.' },
        { typ: 'text', text: 'När planktonen dog sjönk de till botten. Där var det nästan inget syre, och de bröts inte ner helt. Lager av lera lade sig ovanpå.' },
        { typ: 'rubrik', text: 'Värmen bestämde vad det blev' },
        { typ: 'text', text: 'Ju djupare materialet hamnade, desto varmare blev det.' },
        { typ: 'text', text: 'Vid ungefär 60 till 120 °C blev det olja. Blev det varmare än så blev det i stället naturgas.' },
        { typ: 'rubrik', text: 'Oljan sitter i berget som vatten i en svamp' },
        { typ: 'text', text: 'Olja och gas är lättare än vatten. De rör sig sakta uppåt genom små hål och sprickor i berget. När de kommer till ett tätt lager tar det stopp. Där samlas de.' },
        { typ: 'text', text: 'Gasen lägger sig överst, oljan i mitten och vattnet längst ner.' },
        { typ: 'text', text: 'Det finns inga sjöar av olja under marken. Oljan sitter i små hål i berget, ungefär som vatten i en tvättsvamp.' },
        // [BILD F1: befintlig k3-f1, Oljefällan. Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k3-f1.svg', bredd: 760, hojd: 396, beskrivning: 'Genomskärning av berggrund. Under ett tätt berglager ligger naturgas överst, olja i mitten och vatten underst. En detaljförstoring visar att oljan sitter i små hålrum mellan bergkorn.', bildtext: 'Gasen överst, oljan i mitten, vattnet underst — de ordnar sig efter densitet.' }
      ]
    },
    {
      id: 'kol', titel: 'Kol bildades av växter i sumpskogar',
      block: [
        { typ: 'rubrik', text: 'Kol kommer från skogar på land' },
        { typ: 'text', text: 'Kol kommer inte från havet. Det bildades av växter i sumpskogar på land.' },
        { typ: 'text', text: 'För ungefär 300 miljoner år sedan fanns det enorma sumpskogar med stora ormbunksväxter. När växterna dog föll de ner i vattnet. Där fanns lite syre, och de bröts inte ner. De blev först *torv*.' },
        { typ: 'rubrik', text: 'Torv blir brunkol, och brunkol blir stenkol' },
        { typ: 'text', text: 'Torv bildas fortfarande i dag, i mossar och kärr.' },
        { typ: 'text', text: 'Om torven hamnar djupt ner under sand och lera pressas vattnet ut. Då blir den *brunkol*. Efter ännu längre tid blir brunkolet *stenkol*.' },
        { typ: 'text', text: 'För varje steg blir det mer kol i materialet. Stenkol är det som har kommit längst, och det ger mest energi.' },
        // [BILD G1: befintlig k3-g1, Kolserien. Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k3-g1.svg', bredd: 760, hojd: 408, beskrivning: 'Fyra steg i en trappa: torv, brunkol, stenkol och ett fjärde ännu mer förkolnat steg. För varje steg visas kolhalten som en stapel, och den ökar uppåt.', bildtext: 'Samma material i olika stadier. Ju längre processen gått, desto mer kol.' },
        { typ: 'rubrik', text: 'Fossila bränslen kan ta slut' },
        { typ: 'text', text: 'Fossila bränslen bildas fortfarande, men väldigt långsamt. Det tar miljontals år. Vi eldar upp dem mycket snabbare.' },
        { typ: 'text', text: 'Därför kallas de *ändliga|ändlig*. Det betyder att de kan ta slut.' },
        { typ: 'text', text: 'Ingen vet exakt när. Man hittar hela tiden nya ställen att utvinna dem. Men de blir aldrig fler i den takt som vi använder dem.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: fossila bränslen bildades av organismer som inte bröts ner, och kolet i dem har varit borta från luften i miljontals år.' },
        // [BILD E3: befintlig k3-e3, Tre bränslen, två ursprung. Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k3-e3.svg', bredd: 760, hojd: 264, beskrivning: 'En tabell med olja, naturgas och kol. För varje bränsle står vad det bildades av, var det bildades, och hur stor andel av världens energi det står för, visat som en stapel.', bildtext: 'Tre bränslen, två ursprung. Tillsammans står de för fyra femtedelar av all energi vi använder.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Fossila bränslen är kol, olja och naturgas.',
          'De bildades av döda växter och djur som inte bröts ner, eftersom det saknades syre.',
          'Olja och naturgas bildades av plankton i havet. Kol bildades av växter i sumpskogar på land.',
          'Torv blir brunkol, och brunkol blir stenkol.',
          'Fossila bränslen bildas mycket långsamt. Därför kan de ta slut.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
