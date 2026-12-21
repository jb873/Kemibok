/* 📘 STANDARD – ur doc/leveranser/hallbar-utveckling/Kap4-D3-D-Fosforns-kretslopp-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En fosforatom kan gå många varv på land och sedan vila i miljontals år' },
        { typ: 'text', text: 'När berg vittrar frigörs fosfor som växter kan ta upp. En fosforatom kan sedan röra sig mellan marken och levande organismer många gånger. Om den hamnar i sediment på havsbotten kan det dröja miljontals år innan den blir tillgänglig för växter på land igen.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur *fosfat* frigörs ur berggrunden och går runt mellan marken och det levande',
          'varför fosforns kretslopp är så långsamt',
          'hur människan har gjort kretsloppet till en enkelriktad väg, och hur fosforn kan föras tillbaka'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'berggrunden', titel: 'Fosforn kommer från berggrunden',
      block: [
        { typ: 'rubrik', text: 'Vittring frigör fosfat som växterna tar upp' },
        { typ: 'text', text: 'Grundämnet fosfor finns i *mineral* i berggrunden. Mineral är naturliga ämnen som bygger upp bergarter. När berg vittrar kan *fosfat* frigöras. Fosfat är en sammansatt jon som innehåller fosfor och syre. När fosfat finns löst i markvattnet kan växter ta upp det med rötterna.' },
        { typ: 'text', text: 'Alla organismer behöver fosfor. Fosfor ingår i arvsmassan och i ämnen som cellerna använder för att överföra energi. Hos många djur ingår fosfor dessutom i ben och tänder. Djur får i sig fosfor när de äter växter eller andra djur.' },
        { typ: 'text', text: 'När växter och djur dör bryter nedbrytare ner deras rester. Då kan fosfat frigöras och tas upp av nya växter. En fosforatom från ett visset löv kan på så sätt hamna i ett nytt blad. Samma atom kan gå många varv mellan marken och det levande.' },
        // [BILD D1: fosfor går runt mellan marken och det levande, förlopp med numrerade steg]
        { typ: 'figur', namn: 'bild', bild: 'img/h3-d1.svg', bredd: 880, hojd: 560, beskrivning: 'Fosforns korta varv på land: berget vittrar och fosfat frigörs, växter tar upp fosfat, djur äter växter, nedbrytare frigör fosfat och nya växter tar upp den igen.', bildtext: 'Fosfat från berget kan gå många varv mellan marken och det levande.' },
        { typ: 'rubrik', text: 'Fosfor är ett exempel på mineralernas kretslopp' },
        { typ: 'text', text: 'Fosfor är ett *mineralnäringsämne*. Det betyder här att växter tar upp det ur marken och att det ytterst kommer från berggrunden. Kalium, kalcium och magnesium är andra exempel. De kan frigöras när berg vittrar, tas upp av växter och föras vidare till djur. En del följer så småningom med vattnet till havet.' }
      ]
    },
    {
      id: 'langsamt', titel: 'Fosforns kretslopp är mycket långsamt',
      block: [
        { typ: 'rubrik', text: 'Fosforns kretslopp saknar en gasfas och fosfat binds i jorden' },
        { typ: 'text', text: 'Fosforns kretslopp har ingen gasfas som för fosfor mellan marken, vattnet och det levande. Fosfat binds ofta till jordpartiklar, särskilt i lerjord. Därför sköljs fosfat i regel inte ut lika lätt som nitrat. Mycket fosfor kan ändå följa med om regn spolar bort jord från till exempel en åker. Fosforn färdas då med jordpartiklarna. Det är ett exempel på hur ett ämnes egenskaper påverkar hur det sprids.' },
        // [BILD D2: nitrat följer med vattnet, fosfat sitter fast på jordpartiklar, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h3-d2.svg', bredd: 440, hojd: 210, beskrivning: 'Två genomskärningar av mark. Till vänster följer nitrat med regnvattnet ner genom marken. Till höger sitter fosfat fast på lerpartiklar och följer bara med när jorden spolas bort.', bildtext: 'Nitrat sköljs lätt ut med vattnet. Fosfat binds till jordpartiklar och flyttar mest när själva jorden spolas bort.' },
        { typ: 'text', text: 'I många sjöar finns det lite löst fosfat. Där kan tillgången på fosfor avgöra hur mycket alger och vattenväxter kan växa. Redan en liten ökning av mängden tillgänglig fosfor kan då ge betydligt mer tillväxt. Det har betydelse för övergödningen, som behandlas i ett senare delkapitel.' },
        { typ: 'rubrik', text: 'Från havsbotten till berg tar det miljontals år' },
        { typ: 'text', text: 'Fosfor som når havet kan tas upp av organismer eller bindas till partiklar. När organismer dör och partiklar sjunker kan fosforn bli en del av *sedimenten|sediment* på botten. Med tiden kan sedimenten omvandlas till berg. Det kan ta miljontals år innan berget lyfts upp, kommer till ytan och vittrar så att fosfat frigörs igen. Vägen genom havsbottnen och berggrunden gör fosforns kretslopp till det långsammaste av dem som beskrivs i delkapitlet.' },
        // [BILD D3: fosforns långa väg via havsbotten och berggrund, förlopp med numrerade steg]
        { typ: 'figur', namn: 'bild', bild: 'img/h3-d3.svg', bredd: 880, hojd: 600, beskrivning: 'Fosforns långa väg i fyra steg: fosfor når havet, sjunker till botten som sediment, sedimenten blir berg under miljontals år och berget lyfts upp och vittrar. Ingen pil går genom luften.', bildtext: 'Fosfor som når havet kan bli sediment och berg. Det tar miljontals år innan den kommer upp och vittrar igen.' }
      ]
    },
    {
      id: 'manniskan', titel: 'Människan har gjort en del av fosforns kretslopp till en enkelriktad väg',
      block: [
        { typ: 'rubrik', text: 'Fosfor kan föras från gruvan till havet' },
        { typ: 'text', text: '*Fosfatmalm* är bergmaterial som bryts för att utvinna fosfat. Större delen av de brytbara reserverna finns i ett fåtal länder. Fosfatmalm är en ändlig resurs, eftersom nya fyndigheter bildas mycket långsammare än vi bryter dem.' },
        { typ: 'text', text: 'Från gruvan går fosforn vidare till konstgödsel som sprids på åkrarna. Grödorna tar upp fosfat och fosforn följer med maten till människor och djur. Därifrån hamnar den i avlopp och gödsel. En del förs tillbaka till åkrarna, men mycket hamnar i sjöar och hav. När fosforn har spridits ut i havet är den i praktiken förlorad som resurs för odlingen. Atomerna finns kvar, men de är svåra att få tillbaka.' },
        { typ: 'rubrik', text: 'Fosforn kan föras tillbaka' },
        { typ: 'text', text: 'I reningsverk kan man tillsätta ämnen som får löst fosfat att ingå i fasta partiklar. Det kallas *kemisk fällning*. Partiklarna sjunker till botten och avskiljs som en del av *slammet|slam*, det material som samlas upp vid reningen.' },
        { typ: 'text', text: 'Slam och urin innehåller fosfor som kan återföras till odlingsjorden om det kan ske utan att skadliga ämnen följer med. Forskare och reningsverk arbetar också med att utvinna fosfor ur slammet.' },
        // [BILD D4: fosforns väg från gruvan till havet och vägen tillbaka, förlopp med numrerade steg]
        { typ: 'figur', namn: 'bild', bild: 'img/h3-d4.svg', bredd: 880, hojd: 290, beskrivning: 'Fosforns väg i sex steg: gruva, konstgödsel, åker, mat, avlopp och sjöar och hav. En tunnare båge går från avloppet tillbaka till åkern med slam och urin.', bildtext: 'Människan har gjort fosforns kretslopp till en enkelriktad väg. Slam och urin kan föra en del av fosforn tillbaka till åkrarna.' },
        { typ: 'text', text: 'De fyra kretsloppen hänger ihop. Vattnet för med sig föreningar som innehåller kol, kväve och fosfor, och människans verksamhet har förändrat flödena i alla fyra kretsloppen.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Fosfor kommer från mineral i berggrunden. När berget vittrar frigörs fosfat, som växter tar upp. Nedbrytare frigör fosfaten igen, så att den kan gå många varv mellan marken och det levande.',
          'Fosfor är ett mineralnäringsämne, liksom kalium, kalcium och magnesium.',
          'Fosforns kretslopp har ingen gasfas. Fosfat binds till jordpartiklar och flyttar mest när jord spolas bort. Vägen via havsbotten och berggrund tar miljontals år.',
          'Fosfatmalm är en ändlig resurs. Människan har gjort kretsloppet till en enkelriktad väg från gruvan till havet, men fosfor kan föras tillbaka genom kemisk fällning, slam och urin.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
