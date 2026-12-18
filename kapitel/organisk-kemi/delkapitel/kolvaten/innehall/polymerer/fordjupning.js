/* 📕 FÖRDJUPNING – ur doc/leveranser/kolvaten/Kap2-D2-D-Polymerer-alla-nivaer-v3.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En bit plast är inte ett vanligt ämne' },
        { typ: 'text', text: 'Standardtexten säger att eten polymeriserar till polyeten och att plaster får olika egenskaper av olika monomerer. Här ser vi att kedjorna i en bit plast är olika långa, vad som startar polymerisationen och varför samma polymer kan ge både mjuk och styv plast.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'varför polyeten inte har en bestämd summaformel',
          'hur en *fri radikal|fri radikal* startar en kedjereaktion',
          'vad *termoplast* och *härdplast* är, och hur ordningen mellan kedjorna påverkar plasten'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'kedjelangd', titel: 'Alla kedjor är inte lika långa',
      block: [
        { typ: 'rubrik', text: 'Varje kedja växer för sig' },
        { typ: 'text', text: 'När en vanlig kemisk förening bildas får varje molekyl exakt samma formel. Varje vattenmolekyl har två väteatomer och en syreatom, utan undantag. Vid polymerisation fungerar det annorlunda. Varje kedja börjar växa vid en egen tidpunkt och slutar växa vid en egen tidpunkt. En kedja kan hinna få tvåtusen enheter, grannkedjan femtonhundra, en tredje niotusen.' },
        { typ: 'rubrik', text: 'Polyeten är en blandning av kedjor' },
        { typ: 'text', text: 'En bit polyeten är alltså inte ett rent ämne i vanlig mening. Den är en blandning av molekyler av samma slag men med olika längd. Man kan inte ange en summaformel för polyeten, bara en medellängd och hur mycket längderna sprider sig. Genom att styra hur långa kedjorna blir kan tillverkaren ändra plastens egenskaper utan att ändra kemin.' }
      ]
    },
    {
      id: 'radikal', titel: 'En fri radikal startar kedjereaktionen',
      block: [
        { typ: 'rubrik', text: 'Dubbelbindningen öppnas inte av sig själv' },
        { typ: 'text', text: 'Standardtexten säger att dubbelbindningen öppnas, men inte varför. En etenmolekyl faller inte isär av sig själv, eftersom dubbelbindningen är stark. Det behövs något som startar reaktionen.' },
        { typ: 'text', text: 'Det som startar kallas en *initiator*. Det är en molekyl som lätt går sönder, till exempel vid uppvärmning, och som då lämnar efter sig en partikel med en oparad elektron. En sådan partikel kallas en *fri radikal|fri radikal*. Den reagerar mycket lätt, eftersom den har en oparad elektron.' },
        { typ: 'rubrik', text: 'Varje steg startar nästa' },
        { typ: 'text', text: 'Radikalen reagerar med en etenmolekyl och tar hälften av dubbelbindningen. Nu är etenmolekylen själv en radikal, med en oparad elektron i andra änden. Den reagerar med nästa etenmolekyl, och sedan nästa. Det är en kedjereaktion i ordets egentliga mening: varje steg skapar förutsättningen för nästa. En enda initiatormolekyl kan ge en kedja med tiotusentals enheter.' },
        { typ: 'text', text: 'Reaktionen slutar när två radikaländar råkar mötas och deras oparade elektroner bildar ett elektronpar. Det sker slumpmässigt, och därför blir kedjorna olika långa.' }
      ]
    },
    {
      id: 'ordning', titel: 'Kedjornas bindningar och ordning avgör plasten',
      block: [
        { typ: 'rubrik', text: 'Termoplast och härdplast' },
        { typ: 'text', text: 'I en *termoplast* ligger kedjorna bredvid varandra utan att vara fast bundna vid varandra. Vid uppvärmning glider de lättare förbi varandra, plasten mjuknar och kan formas om. Polyeten, polypropen, polystyren och PVC är termoplaster.' },
        { typ: 'text', text: 'I en *härdplast* är kedjorna sammanbundna med många bindningar till ett nätverk i alla riktningar. Kedjorna kan inte glida, och plasten smälter därför inte. Vid kraftig uppvärmning bryts den i stället ner. Bakelit och epoxi är exempel på härdplaster. Därför kan en plastskål mjukna i mikrovågsugnen medan ett eluttag av härdplast tål värmen.' },
        { typ: 'rubrik', text: 'Ordningen mellan kedjorna' },
        { typ: 'text', text: 'Två termoplaster kan ändå vara mycket olika, till exempel en mjuk plastpåse och en styv dunk, fast båda är polyeten. På vissa ställen lägger sig kedjorna prydligt bredvid varandra, packade tätt och parallellt. På andra ställen ligger de huller om buller. De ordnade områdena är täta och styva, de oordnade glesa och böjliga.' },
        { typ: 'text', text: 'Hur mycket kedjorna kan ordna sig beror på om de är raka eller har grenar. Grenar kommer i vägen och hindrar packningen. Polyeten tillverkas därför i två varianter. Den grenade är mjuk och används till plastpåsar och film. Den ogrenade packar sig tätt, blir styv och används till dunkar, backar och rör.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten behandlar polyeten som ett ämne, säger att dubbelbindningen öppnas och förklarar plasternas olikheter med olika monomerer. Allt det stämmer. Fördjupningen visar att en polymer är en blandning av olika långa kedjor, att en fri radikal startar polymerisationen och att både bindningarna mellan kedjorna och ordningen mellan dem påverkar hur plasten känns i handen.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Kedjorna i en bit polyeten är olika långa. Polyeten har därför ingen bestämd summaformel, bara en medellängd.',
          'En initiator ger en fri radikal med en oparad elektron. Den startar en kedjereaktion där varje steg ger nästa.',
          'I en termoplast kan kedjorna glida, och plasten kan smältas om. I en härdplast är kedjorna sammanbundna till ett nätverk, och plasten bryts ner i stället för att smälta.',
          'Grenad polyeten packas glest och blir mjuk. Ogrenad polyeten packas tätt och blir styv.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
