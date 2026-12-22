/* 📘 STANDARD – ur doc/leveranser/hallbar-utveckling/Kap4-D4-B-Ozonskiktet-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Ozon skyddar livet på jorden men kan också vara skadligt' },
        { typ: 'text', text: 'Högt uppe i atmosfären finns ett lager av ozon som skyddar människor, djur och växter mot skadlig strålning från solen. Under 1900-talet upptäckte forskare att ämnen som användes i bland annat kylskåp och sprayburkar höll på att förstöra det skyddet. Samtidigt kan ozon vara en skadlig luftförorening när det bildas nära marken.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur *ozonskiktet* bildas och skyddar livet på jorden',
          'hur *freoner|freon* bryter ner ozon',
          'hur världens länder har samarbetat för att rädda ozonskiktet',
          'varför ozon nära marken är skadligt'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'ozonskiktet', titel: 'Ozonskiktet skyddar mot solens UV-strålning',
      block: [
        { typ: 'rubrik', text: 'Ozon bildas av syrgas högt upp i atmosfären' },
        { typ: 'text', text: '*Ozon* är en gas som består av molekyler med tre syreatomer, \\(\\ce{O3}\\)⁠, medan vanlig syrgas består av molekyler med två syreatomer, \\(\\ce{O2}\\)⁠. Ozon och syrgas är alltså två olika grundämnen som båda består av atomslaget syre. Högt upp i atmosfären finns ett område som kallas *stratosfären*. Där, på ungefär 15–35 kilometers höjd, finns det särskilt mycket ozon. Området kallas *ozonskiktet*, eller ozonlagret.' },
        { typ: 'text', text: 'Solen sänder ut osynlig och energirik *UV-strålning|UV-strålning*, som är en förkortning av ultraviolett strålning. I stratosfären kan UV-strålningen dela syremolekyler i fria syreatomer. När en fri syreatom sedan förenas med en syremolekyl bildas en ozonmolekyl.' },
        // [BILD B1: ny h4-b1, ozon bildas: UV-strålning delar en syremolekyl i två fria syreatomer, och en fri syreatom förenas med en syremolekyl till ozon, förlopp]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-b1.svg', bredd: 440, hojd: 214, beskrivning: 'Ozon bildas i två steg. UV-strålning delar en syremolekyl, O₂, i två fria syreatomer. En fri syreatom och en syremolekyl bildar ozon, O₃.', bildtext: 'UV-strålningen delar syremolekylen. En fri syreatom och en syremolekyl bildar sedan ozon.' },
        { typ: 'rubrik', text: 'Ozonet tar upp skadlig strålning' },
        { typ: 'text', text: 'Ozonmolekylerna tar upp det mesta av den farligaste UV-strålningen från solen, och när de gör det kan de själva brytas sönder. Ozon bildas och bryts alltså ner hela tiden. Innan människans utsläpp började påverka ozonskiktet var nybildningen och nedbrytningen ungefär lika stora, och mängden ozon låg i balans. Det är samma princip om tillförsel och bortförsel som du har läst om i De sex principerna. Utan ozonskiktet skulle mer UV-strålning nå jordytan. Det skulle leda till fler fall av hudcancer och ögonskador som grå starr, och även växter och plankton i haven skulle skadas.' }
      ]
    },
    {
      id: 'freoner', titel: 'Freoner bryter ner ozonskiktet',
      block: [
        { typ: 'rubrik', text: 'Freonernas stabilitet blev ett miljöproblem' },
        { typ: 'text', text: '*Freoner|freon*, eller klorfluorkarboner, är kemiska föreningar av atomslagen kol, klor och fluor. Från 1930-talet användes de i kylskåp, frysar och sprayburkar och när skumplast tillverkades. De hade flera användbara egenskaper: de var mycket stabila, svåra att antända och hade låg giftighet. Just stabiliteten visade sig senare vara ett problem. När freoner släpps ut i luften bryts de inte ner nära marken, och under flera år hinner de därför spridas ända upp till stratosfären.' },
        { typ: 'rubrik', text: 'En enda kloratom kan bryta ner tusentals ozonmolekyler' },
        { typ: 'text', text: 'I stratosfären är UV-strålningen tillräckligt stark för att bryta sönder freonmolekylerna. Då frigörs kloratomer som deltar i reaktioner där ozon omvandlas till syrgas. Kloratomen förbrukas inte i reaktionerna utan finns kvar efteråt. Den fungerar alltså som en *katalysator*, precis som metallerna i en bils katalysator. En enda kloratom kan därför bryta ner tusentals ozonmolekyler innan den till slut binds i ett annat ämne. När nedbrytningen blir större än nybildningen rubbas balansen, och ozonskiktet tunnas ut.' },
        // [BILD B2: ny h4-b2, freoner stiger från jordytan till stratosfären, UV-strålning frigör kloratomer, och samma kloratom bryter ner ozon gång på gång, förlopp]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-b2.svg', bredd: 880, hojd: 560, beskrivning: 'Freoner släpps ut vid marken och stiger under flera år upp till ozonskiktet. Där frigör UV-strålning kloratomer, och samma kloratom bryter ner ozon gång på gång.', bildtext: 'Freonerna bryts inte ner nära marken. I stratosfären frigör UV-strålningen kloratomer, och samma kloratom bryter ner ozon om och om igen.' }
      ]
    },
    {
      id: 'montreal', titel: 'Internationellt samarbete gör att ozonskiktet återhämtar sig',
      block: [
        { typ: 'rubrik', text: 'Ozonhålet är störst över Antarktis' },
        { typ: 'text', text: 'År 1985 upptäckte forskare att ozonskiktet över Antarktis blev mycket tunt varje vår på södra halvklotet, i september och oktober. Området kallas *ozonhålet*. Det är inget verkligt hål utan ett område där mängden ozon har minskat kraftigt. Över Antarktis är det så kallt under vintern att särskilda moln bildas i stratosfären. På molnens partiklar sker reaktioner som gör att kloret lättare frigörs när solljuset återvänder på våren, och därför blir uttunningen störst just där.' },
        // [BILD B3: ny h4-b3, jorden sedd från sydpolen med det uttunnade ozonskiktet över Antarktis och ozonskiktet runt omkring, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-b3.svg', bredd: 440, hojd: 290, beskrivning: 'Jorden sedd från sydpolen med Antarktis i mitten. Ozonet är punkter. Över Antarktis är punkterna glesa: det är ozonhålet. Runt omkring är ozonskiktet tätare.', bildtext: 'Ozonhålet är inget verkligt hål. Det är ett område över Antarktis där mängden ozon har minskat kraftigt.' },
        { typ: 'rubrik', text: 'Montrealprotokollet begränsade användningen av freoner' },
        { typ: 'text', text: 'År 1987 enades världens länder om *Montrealprotokollet*, ett internationellt avtal om att fasa ut ämnen som bryter ner ozonskiktet. I dag har alla världens länder anslutit sig, och omkring 99 procent av de ozonnedbrytande ämnen som avtalet omfattar har fasats ut. Freoner stannar dock länge i atmosfären, och ozonskiktets återhämtningstid är lång. Enligt FN:s bedömningar kan ozonskiktet över Antarktis vara tillbaka på 1980 års nivå omkring år 2066, och tidigare över resten av jorden. Det visar att ett miljöproblem kan finnas kvar långt efter att utsläppen har minskat, och varför det är viktigt att agera tidigt, som försiktighetsprincipen säger. Gamla kylskåp och frysar ska lämnas till återvinningen, eftersom äldre modeller kan innehålla freoner.' },
        { typ: 'text', text: 'Ozonhålet och den förstärkta växthuseffekten är två olika miljöproblem, även om de ofta blandas ihop. Ozonhålet gör att mer UV-strålning från solen når jordytan. Växthuseffekten handlar om hur atmosfären tar upp och strålar tillbaka värmestrålning från jorden.' }
      ]
    },
    {
      id: 'marknara', titel: 'Marknära ozon skadar människor och växter',
      block: [
        { typ: 'rubrik', text: 'Solljus kan bilda ozon ur luftföroreningar' },
        { typ: 'text', text: '*Marknära ozon* bildas när kväveoxider och kolväten från bland annat bilavgaser och industrier reagerar med varandra i solljus. Halterna kan därför bli särskilt höga under varma och soliga dagar. Ozonet irriterar luftvägarna och kan skada både jordbruksgrödor och skog. Det är alltså samma ämne som skyddar livet högt uppe i atmosfären och som orsakar skador där vi andas. Ämnets plats och halt avgör vilken påverkan det får.' },
        // [BILD B4: ny h4-b4, utsläpp från trafik och industrier reagerar i solljus och bildar marknära ozon som påverkar människor, grödor och skog, förlopp]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-b4.svg', bredd: 880, hojd: 560, beskrivning: 'Marknära ozon i tre steg: kväveoxider och kolväten från trafik och industrier reagerar i solljus och bildar marknära ozon, som skadar människor, grödor och skog.', bildtext: 'Kväveoxider och kolväten från trafik och industrier reagerar i solljus och bildar marknära ozon.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Ozonskiktet i stratosfären skyddar livet mot skadlig UV-strålning. Ozon bildas och bryts ner hela tiden och låg länge i balans.',
          'Freoner frigör kloratomer i stratosfären. Kloratomerna fungerar som katalysatorer, och en enda kloratom kan bryta ner tusentals ozonmolekyler.',
          'Ozonhålet är ett område med kraftigt uttunnat ozonskikt över Antarktis.',
          'Montrealprotokollet har minskat utsläppen av ozonnedbrytande ämnen, men återhämtningen tar lång tid.',
          'Marknära ozon bildas när luftföroreningar reagerar i solljus och kan skada människor och växter.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
