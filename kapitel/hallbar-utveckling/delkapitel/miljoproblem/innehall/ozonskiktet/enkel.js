/* 📗 ENKEL – ur doc/leveranser/hallbar-utveckling/Kap4-D4-B-Ozonskiktet-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Ozon skyddar livet på jorden men kan också vara skadligt' },
        { typ: 'text', text: 'Solen skickar ut en osynlig strålning som kan ge solbränna och skada huden. Högt uppe i luften finns ett lager av en gas som heter ozon. Det fångar det mesta av strålningen, nästan som ett solskydd för hela jorden. För ungefär femtio år sedan upptäckte forskare att ämnen från kylskåp och sprayburkar höll på att förstöra det skyddet.' },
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
        { typ: 'rubrik', text: 'Ozon är syre med tre atomer' },
        { typ: 'text', text: 'Syrgasen som vi andas består av molekyler med två syreatomer, \\(\\ce{O2}\\)⁠. *Ozon* består av molekyler med tre syreatomer, \\(\\ce{O3}\\)⁠. Båda är alltså gjorda av syre, men de är olika ämnen.' },
        { typ: 'rubrik', text: 'Ozonet bildas högt upp' },
        { typ: 'text', text: 'Solen skickar ut *UV-strålning|UV-strålning*. Den syns inte, men den har mycket energi. Högt upp i luften, 15–35 kilometer över marken, händer det här:' },
        { typ: 'numrerad', punkter: [
          'UV-strålningen delar en syremolekyl i två fria syreatomer.',
          'En fri syreatom sätter sig ihop med en syremolekyl.',
          'Då har det bildats en ozonmolekyl.'
        ] },
        { typ: 'text', text: 'Den delen av luften kallas *stratosfären*. Där finns mycket ozon, och därför kallas den delen *ozonskiktet*, eller ozonlagret.' },
        // [BILD B1: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-b1.svg', bredd: 440, hojd: 214, beskrivning: 'Ozon bildas i två steg. UV-strålning delar en syremolekyl, O₂, i två fria syreatomer. En fri syreatom och en syremolekyl bildar ozon, O₃.', bildtext: 'Syre med två atomer blir ozon med tre atomer.' },
        { typ: 'rubrik', text: 'Ozonet är jordens solskydd' },
        { typ: 'text', text: 'Ozonet fångar det mesta av den farliga UV-strålningen. Då går ozonet sönder, men det bildas nytt hela tiden. Förr bildades ungefär lika mycket som gick sönder. Mängden var i balans. Utan ozonskiktet skulle fler människor få hudcancer och skador på ögonen. Växter och plankton i haven skulle också skadas.' }
      ]
    },
    {
      id: 'freoner', titel: 'Freoner bryter ner ozonskiktet',
      block: [
        { typ: 'rubrik', text: 'Freoner var bra, men för hållbara' },
        { typ: 'text', text: '*Freoner|freon* är ämnen som innehåller kol, klor och fluor. Förr fanns de i kylskåp, frysar och sprayburkar. De brann inte, var inte giftiga och gick inte sönder. Det sista blev ett problem. När freonerna kom ut i luften fanns de kvar i många år och steg långsamt högt upp, ända till ozonskiktet.' },
        { typ: 'rubrik', text: 'Kloret förstör ozonet' },
        { typ: 'text', text: 'Högt upp är UV-strålningen så stark att freonerna går sönder. Då blir det fria kloratomer. Så här går det till:' },
        { typ: 'numrerad', punkter: [
          'En kloratom bryter ner en ozonmolekyl.',
          'Ozonet blir till vanlig syrgas.',
          'Kloratomen finns kvar och kan bryta ner nästa ozonmolekyl.'
        ] },
        { typ: 'text', text: 'Ett ämne som hjälper en reaktion att ske utan att själv förbrukas kallas en *katalysator*. Kloret är en katalysator. Därför kan en enda kloratom förstöra tusentals ozonmolekyler. Då går mer ozon sönder än det bildas, och ozonskiktet blir tunnare.' },
        // [BILD B2: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-b2.svg', bredd: 880, hojd: 560, beskrivning: 'Freoner släpps ut vid marken och stiger under flera år upp till ozonskiktet. Där frigör UV-strålning kloratomer, och samma kloratom bryter ner ozon gång på gång.', bildtext: 'Freonerna stiger högt upp. Där släpper de klor som förstör ozonet.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: freonerna släpper ut klor högt upp i luften, och varje kloratom kan förstöra tusentals ozonmolekyler eftersom den inte förbrukas.' }
      ]
    },
    {
      id: 'montreal', titel: 'Internationellt samarbete gör att ozonskiktet återhämtar sig',
      block: [
        { typ: 'rubrik', text: 'Ett hål över Antarktis' },
        { typ: 'text', text: 'År 1985 såg forskare att ozonskiktet över Antarktis blev mycket tunt varje vår. Det kallas *ozonhålet*. Det är inget riktigt hål, men där finns mycket mindre ozon än vanligt. Över Antarktis är det så kallt att det bildas särskilda moln högt upp. I molnen blir kloret lättare fritt, och därför blir hålet störst där.' },
        // [BILD B3: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-b3.svg', bredd: 440, hojd: 290, beskrivning: 'Jorden sedd från sydpolen med Antarktis i mitten. Ozonet är punkter. Över Antarktis är punkterna glesa: det är ozonhålet. Runt omkring är ozonskiktet tätare.', bildtext: 'Över Antarktis finns mindre ozon än runt omkring.' },
        { typ: 'rubrik', text: 'Världen förbjöd freonerna' },
        { typ: 'text', text: 'År 1987 bestämde världens länder tillsammans att freonerna skulle bort. Avtalet heter *Montrealprotokollet*. Nu är nästan alla sådana ämnen borta. Men freonerna finns kvar i luften länge. Därför läker ozonskiktet långsamt. Över Antarktis kan det vara bra igen omkring år 2066. Gamla kylskåp och frysar ska lämnas till återvinningen, eftersom de kan innehålla freoner.' },
        { typ: 'rubrik', text: 'Ozonhålet är inte växthuseffekten' },
        { typ: 'text', text: 'Många blandar ihop ozonhålet och växthuseffekten. Men det är två olika problem. Ozonhålet släpper in mer UV-strålning från solen. Växthuseffekten håller kvar värmestrålning från jorden.' }
      ]
    },
    {
      id: 'marknara', titel: 'Marknära ozon skadar människor och växter',
      block: [
        { typ: 'rubrik', text: 'Ozon nära marken är farligt' },
        { typ: 'text', text: 'Ozon kan också bildas nära marken. Det händer när avgaser från bilar och fabriker reagerar i solljus, särskilt varma, soliga dagar. Det kallas *marknära ozon*. Det gör att det svider i halsen och lungorna och skadar grödor och skog. Samma ämne skyddar oss alltså högt uppe men skadar oss nere vid marken.' },
        // [BILD B4: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-b4.svg', bredd: 880, hojd: 560, beskrivning: 'Marknära ozon i tre steg: kväveoxider och kolväten från trafik och industrier reagerar i solljus och bildar marknära ozon, som skadar människor, grödor och skog.', bildtext: 'Avgaser och solljus ger ozon nära marken. Det är skadligt.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Ozonskiktet högt upp i luften fångar solens farliga UV-strålning.',
          'Freoner släpper ut klor. En kloratom kan förstöra tusentals ozonmolekyler.',
          'Ozonhålet över Antarktis är ett område där ozonet har blivit mycket tunt.',
          'Freonerna är förbjudna, men det tar lång tid för ozonskiktet att läka.',
          'Ozon nära marken är skadligt för människor och växter.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
