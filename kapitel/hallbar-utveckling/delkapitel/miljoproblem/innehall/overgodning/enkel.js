/* 📗 ENKEL – ur doc/leveranser/hallbar-utveckling/Kap4-D4-C-Overgodning-och-avloppsvattnet-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'För mycket näring kan leda till syrebrist' },
        { typ: 'text', text: 'Växter behöver näring för att växa. Därför gödslar bönder sina åkrar. Men om för mycket näring hamnar i en sjö eller i havet kan fiskarna dö. Det låter konstigt, men det har med syret i vattnet att göra.' },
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
        { typ: 'rubrik', text: 'För mycket näring ger för mycket alger' },
        { typ: 'text', text: 'Kväve och fosfor är näring för växter och alger. I en sjö finns det oftast lite av dem. Därför kan algerna inte växa hur mycket som helst. Om det kommer mycket kväve och fosfor till sjön växer algerna mycket mer. Det kallas *övergödning*. Ibland blir det så mycket alger på kort tid att vattnet blir grönt och grumligt. Det kallas *algblomning*.' },
        { typ: 'rubrik', text: 'Döda alger tar slut på syret' },
        { typ: 'text', text: 'Så här går det till:' },
        { typ: 'numrerad', punkter: [
          'Det kommer för mycket kväve och fosfor till vattnet.',
          'Algerna växer mycket.',
          'Algerna dör och sjunker till botten.',
          'Bakterier bryter ner de döda algerna. Då använder bakterierna syre.',
          'Syret i vattnet vid botten tar slut.'
        ] },
        { typ: 'text', text: 'Det kallas *syrebrist*. Fiskar simmar därifrån, men djur som lever på botten kan inte fly och dör. Till slut kan det bli *döda bottnar|död botten*, där nästan inga djur lever. Sådana bottnar finns på många ställen i Östersjön.' },
        { typ: 'text', text: 'Varmt vatten kan inte hålla lika mycket syre som kallt vatten. Därför är syrebristen ofta värst i slutet av sommaren. När botten saknar syre släpper den dessutom ut fosfor som har legat fast i bottnen. Då blir det ännu mer näring och ännu fler alger.' },
        // [BILD C1: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-c1.svg', bredd: 880, hojd: 600, beskrivning: 'En sjö i genomskärning i fem steg: kväve och fosfor tillförs från åkern, algerna blommar vid ytan, döda alger sjunker, bakterier bryter ner dem och förbrukar syrgas, och vid botten blir det syrebrist och döda bottnar.', bildtext: 'Följ siffrorna från åkern till den döda botten.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: när de döda algerna bryts ner tar bakterierna syret från vattnet, och därför leder för mycket näring till syrebrist.' }
      ]
    },
    {
      id: 'kallor', titel: 'Kväve och fosfor kommer från flera olika källor',
      block: [
        { typ: 'rubrik', text: 'Näringen kommer från åkrar, avlopp och avgaser' },
        { typ: 'punkter', punkter: [
          'Från åkrarna: gödsel som växterna inte tar upp rinner ut med regnvattnet. Nitrat följer lätt med vattnet. Fosfat sitter fast i jorden och följer med när jorden spolas bort.',
          'Från avloppet: urin och avföring innehåller kväve och fosfor.',
          'Från bilar och kraftverk: avgaserna innehåller kväveoxider. De kommer ner med regnet.'
        ] },
        { typ: 'rubrik', text: 'Våtmarker samlar upp näringen' },
        { typ: 'text', text: 'En *våtmark* är ett blött område, som ett kärr eller en mosse. Där gör bakterier om nitrat till kvävgas. Kvävgasen går tillbaka upp i luften. Fosforn sjunker till botten och stannar där. Ett ställe som tar upp mer av ett ämne än det släpper ut kallas en *sänka*. En våtmark är alltså en sänka för kväve och fosfor. Bönder kan också låta en remsa med gräs och buskar växa mellan åkern och bäcken. Det kallas en *kantzon|kantzon*. Den fångar jord innan den rinner ut i vattnet.' },
        // [BILD C2: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-c2.svg', bredd: 880, hojd: 560, beskrivning: 'En åker med kantzon, en bäck och en våtmark i tre steg: kantzonen fångar jord, fosfor stannar i våtmarkens sediment och nitrat blir kvävgas som går tillbaka till luften.', bildtext: 'Kantzonen och våtmarken stoppar en del av näringen.' }
      ]
    },
    {
      id: 'reningsverket', titel: 'Reningsverket minskar utsläppen från avloppsvattnet',
      block: [
        { typ: 'rubrik', text: 'Reningsverket tar bort det mesta av näringen' },
        { typ: 'text', text: 'När du spolar i toaletten går vattnet till ett reningsverk. Hur reningen går till har du läst om i delkapitlet om separationsmetoder. Reningsverket tar bort nästan all fosfor och en del av kvävet. Det gör att mindre näring kommer ut i sjöar och hav.' },
        { typ: 'text', text: 'Det som blir kvar i reningsverket kallas slam. Slammet får rötas, alltså ruttna, i stora tankar utan syre. Då bildas *biogas*, som bussar och bilar kan köra på. Det som blir kvar kallas *rötslam*. Det innehåller näring och kan användas som gödsel på åkrar. Men slammet kan också innehålla metaller, rester av mediciner och mikroplast. Därför måste det kontrolleras innan det sprids.' },
        { typ: 'rubrik', text: 'Allt försvinner inte' },
        { typ: 'text', text: 'Reningsverket kan inte ta bort alla rester av mediciner och hormoner. En del följer med vattnet ut i naturen. Där kan de skada fiskar. Vissa hormoner kan till exempel göra att fiskhanar blir mer lika honor. Därför ska gamla mediciner lämnas på apoteket och aldrig spolas ner i toaletten. Fett och våtservetter ska inte heller spolas ner, för de kan göra stopp i rören.' },
        // [BILD C3: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-c3.svg', bredd: 440, hojd: 268, beskrivning: 'Avloppsvattnets väg genom reningsverket: vattnet renas med galler och sand, bakterier och kemisk fällning och går ut renat, men läkemedelsrester finns kvar. Slammet rötas utan syre till biogas och rötslam, som ger näring till åkern.', bildtext: 'Vattnet blir renare, men läkemedel finns kvar. Slammet blir biogas och gödsel.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'För mycket kväve och fosfor i vattnet gör att algerna växer för mycket. Det kallas övergödning.',
          'När algerna dör bryts de ner av bakterier som tar slut på syret. Då kan det bli döda bottnar.',
          'Näringen kommer från åkrar, avlopp och avgaser.',
          'Våtmarker, kantzoner och reningsverk minskar mängden näring som kommer ut i vattnet.',
          'Slam kan bli biogas och gödsel, men mediciner och vissa andra ämnen kan finnas kvar.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
