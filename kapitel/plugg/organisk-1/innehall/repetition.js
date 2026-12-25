/* Läsa-boken – skriven av verktyg/plugg-lasbok.js ur doc/leveranser/plugg/Plugg-Organisk-1-Kolvaten-och-branslen-v1.md. Ändra inte här: ändra källan och kör
 * verktyget. Texten är den godkända leveransen, ordagrant. */
Bok.niva('repetitionsbok', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Kolatomen bygger ämnen som både bär liv och driver samhället' },
        { typ: 'text', text: 'Det här är en sammanfattning av de tre första delkapitlen i Organisk kemi. De handlar om kolatomen, om kolvätena och om bränslena vi får ur dem. Det mesta känner du igen. Här binds det ihop till en berättelse som börjar med en enda atom.' },
        { typ: 'text', text: 'Kolatomen bildar fyra bindningar och kan binda till andra kolatomer i långa kedjor. Därför finns det miljontals kolföreningar. Kolet går runt mellan luften och det levande genom fotosyntes och cellandning. En del av det har legat i berggrunden i miljontals år som kol, olja och naturgas. När vi förbränner det frigörs energi, och kolet blir koldioxid igen.' },
        { typ: 'text', text: 'Det här repeterar du:' },
        { typ: 'punkter', punkter: [
          'kolatomens bindningar, kolets olika former och nanoteknik',
          'fotosyntes och cellandning, och hur energin omvandlas',
          'kolväten, alkaner, isomerer, alkener och alkyner',
          'polymerer och plast',
          'hur fossila bränslen bildas och hur råoljan delas upp',
          'fullständig och ofullständig förbränning, och biobränslen'
        ] }
      ]
    },
    {
      id: 'kolatomen', titel: 'Kolatomen bygger miljontals föreningar och går runt i naturen', numrerad: true,
      block: [
        { typ: 'rubrik', text: 'Kolatomen bildar fyra bindningar' },
        { typ: 'text', text: '*Organisk kemi* är kemin om kolföreningar. Namnet kommer från en tid då man trodde att sådana ämnen bara kunde bildas i levande organismer. År 1828 tillverkade Friedrich Wöhler urinämne i ett laboratorium, och efter hand övergavs tanken på en livskraft. Några enkla kolföreningar räknas ändå av tradition till den oorganiska kemin: koldioxid, kolmonoxid, kolsyra och karbonater.' },
        { typ: 'text', text: 'En kolatom har fyra valenselektroner och bildar fyra kovalenta bindningar. De kan vara enkel-, dubbel- eller trippelbindningar, men summan blir alltid fyra. Kolatomer binder starkt till varandra i kedjor, grenar och ringar, och andra atomslag kan kopplas på. Därför finns det miljontals kolföreningar. Samma molekyl kan skrivas med *summaformel*, som visar antalet atomer, med *strukturformel*, som visar bindningarna, eller med kondenserad formel, som visar i vilken ordning atomerna sitter.' },
        { typ: 'rubrik', text: 'Kolets former beror på hur atomerna är ordnade' },
        { typ: 'text', text: 'Rent kol finns i flera former, *allotroper*. I diamant binder varje kolatom till fyra andra i ett nätverk åt alla håll. Därför är diamant det hårdaste ämnet i naturen, och eftersom alla valenselektroner används i bindningarna leder det inte ström.' },
        { typ: 'text', text: 'I grafit binder varje kolatom till tre andra i platta skikt som glider lätt över varandra. Det används i blyertspennor och som smörjmedel. Den fjärde elektronen kan röra sig längs skiktet, och därför leder grafit ström. Atomerna är desamma i båda. Det är ordningen som avgör egenskaperna.' },
        { typ: 'text', text: 'Aktivt kol har en enorm yta som ämnen fastnar på, och det används i gasmasker och vid förgiftningar. Fullerener, nanorör och grafen är nanomaterial. *Nanoteknik* handlar om material byggda i atomernas storlek, där ämnen får nya egenskaper eftersom nästan alla atomer sitter vid ytan. Nanomaterial ger starka och lätta material och bättre batterier. Men de mycket små partiklarna kan ta sig in i kroppen, och man vet ännu inte säkert hur de påverkar hälsan och miljön på lång sikt.' },
        { typ: 'rubrik', text: 'Fotosyntes och cellandning flyttar kol och energi' },
        { typ: 'text', text: 'Vid *fotosyntesen* bygger växter och alger druvsocker av koldioxid och vatten, och syrgas bildas:' },
        { typ: 'text', text: 'koldioxid + vatten + ljusenergi → druvsocker + syrgas' },
        { typ: 'text', text: '6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂' },
        { typ: 'text', text: 'Kolet i en växt kommer alltså från luften, inte från jorden. Ljusenergi omvandlas till kemisk energi, och den kemiska energin ökar. Energin kommer från solen och har inte uppstått ur ingenting. Av druvsockret bygger växten stärkelse, cellulosa och andra ämnen, och kolet förs vidare i näringskedjorna.' },
        { typ: 'text', text: 'Vid *cellandningen* reagerar druvsocker med syrgas, och koldioxid och vatten bildas. Energin som var lagrad frigörs, och den kemiska energin minskar. Både växter och djur har cellandning, dygnet runt. Nedbrytarna har också cellandning och återför kolet från döda organismer till luften. Fotosyntes och cellandning är motsatta processer. Kolatomerna går runt, men energin passerar igenom: den kommer in som solljus och lämnar som värme.' },
        { typ: 'rubrik', text: 'Det här brukar proven pröva' },
        { typ: 'text', text: 'Proven frågar ofta vad som bildas vid fotosyntesen och vilka ämnen som går in och ut, till exempel genom att para ihop utgångsämnen och produkter. Vanligt är också att förklara att den kemiska energin ökar vid fotosyntesen, eftersom solenergi lagras i druvsockret. Nanoteknik prövas som möjlighet och risk, med ett led i förklaringen. Ibland ska du resonera om hur syntetiska kolföreningar, som läkemedel och plast, har påverkat människors levnadsvillkor.' }
      ]
    },
    {
      id: 'kolvaten', titel: 'Kolväten är byggda av kol och väte', numrerad: true,
      block: [
        { typ: 'rubrik', text: 'Alkanerna bildar en serie' },
        { typ: 'text', text: 'Ett *kolväte* innehåller bara kolatomer och väteatomer. Kolatomerna bildar en stomme, och väteatomerna fyller ut de bindningar som blir över. *Alkanerna* har bara enkelbindningar mellan kolatomerna och bildar en serie där varje ämne har en kolatom mer än det förra: metan, etan, propan, butan, pentan, hexan, heptan, oktan. För varje ny kolatom tillkommer två väteatomer, och formeln blir CₙH₂ₙ₊₂. När du ritar en strukturformel kan du kontrollräkna: varje kolatom ska ha fyra streck och varje väteatom ett.' },
        { typ: 'rubrik', text: 'De första kolvätena är gaser och bränslen' },
        { typ: 'text', text: 'Metan, CH₄, bildas där organiskt material bryts ner utan syre, i kärr, risfält, soptippar och i kornas magar. Metan är huvuddelen i naturgas och biogas, och den är en kraftig växthusgas. Etan är en råvara i industrin. Propan och butan blir gasol, som kan förvaras som vätska under tryck. Gasen är luktfri, så ett luktämne tillsätts för att läckor ska märkas.' },
        { typ: 'text', text: 'Kolväten är energirika. När de brinner fullständigt bildas koldioxid och vatten. Kokpunkten stiger med kedjans längd, eftersom längre molekyler dras starkare till varandra. Alkaner med en till fyra kolatomer är gaser, fem till sexton vätskor och sjutton eller fler fasta. Kolväten är opolära och löser sig inte i vatten, men de löser fett. Olja har lägre densitet än vatten och lägger sig därför på ytan.' },
        { typ: 'rubrik', text: 'Isomerer, alkener och alkyner' },
        { typ: 'text', text: '*Isomerer* har samma summaformel men olika strukturformel. n-butan har en rak kedja och isobutan en grenad, men båda är C₄H₁₀. De är olika ämnen med olika kokpunkt. Ju fler kolatomer, desto fler isomerer: butan har två och oktan arton.' },
        { typ: 'text', text: 'Kolväten med en dubbelbindning kallas *alkener* och slutar på -en, till exempel eten, C₂H₄. Kolväten med en trippelbindning kallas *alkyner* och slutar på -yn, till exempel etyn, C₂H₂. Ju fler bindningar mellan kolatomerna, desto färre väteatomer får plats. Alkaner är mättade. Alkener och alkyner är omättade och mer reaktiva. Vid en *additionsreaktion* öppnas dubbelbindningen, och eten och vätgas blir etan.' },
        { typ: 'text', text: 'Eten och vatten ger på samma sätt etanol, som du möter i nästa tema. Eten används också för att få frukt att mogna, och etyn, som också kallas acetylen, brinner med en låga som blir över 3 000 °C och används vid svetsning. Siffran i namn som 1-buten och 2-buten visar var dubbelbindningen sitter. Också det ger isomerer, eftersom summaformeln är densamma.' },
        { typ: 'rubrik', text: 'Polymerer är jättelika kedjor' },
        { typ: 'text', text: 'En *polymer* är en mycket stor molekyl av många sammankopplade *monomerer*. När eten polymeriserar öppnas dubbelbindningen, och etenmolekylerna binds ihop till *polyeten*. Den här sortens polymerisation kräver en dubbelbindning, så mättade alkaner kan inte bli plast på det sättet.' },
        { typ: 'text', text: 'Polypropen, polystyren och PVC görs av andra monomerer och får andra egenskaper. De långa kedjorna trasslar in sig och gör materialet segt och formbart. Polyeten, polypropen och polystyren kan smältas om och återvinnas. Plast bryts ner mycket långsamt i naturen, eftersom nästan inga organismer kan bryta ner de långa kolvätekedjorna. Cellulosa, stärkelse och proteiner är naturliga polymerer.' },
        { typ: 'rubrik', text: 'Det här brukar proven pröva' },
        { typ: 'text', text: 'Proven visar ofta bilder av molekyler och frågar vilken som är till exempel propan eller butan i gasol. Du ska kunna känna igen en strukturformel och räkna atomerna. Kort svar om kolväten och deras användning är vanligt. Plast prövas ofta i resonerande uppgifter om återvinning eller om plast i miljön, där det hjälper att kunna förklara vad en polymer är och varför plast bryts ner långsamt.' }
      ]
    },
    {
      id: 'branslen', titel: 'Fossila bränslen och biobränslen ger energi när de förbränns', numrerad: true,
      block: [
        { typ: 'rubrik', text: 'Fossila bränslen bildades under miljontals år' },
        { typ: 'text', text: '*Fossila bränslen* är kol, olja och naturgas. Kolet i dem har en gång ingått i levande organismer. De bildades där döda organismer inte bröts ner, eftersom syret tog slut på botten av hav, sjöar och kärr. Materialet täcktes av sediment, och tryck och värme omvandlade det under miljontals år.' },
        { typ: 'text', text: 'Kolet lämnade alltså kretsloppet för mycket lång tid. Därför är det skillnad på att elda ved och att elda olja. Ett träd tog upp sitt kol ur luften för några årtionden sedan, och när veden brinner går kolet tillbaka dit det kom ifrån. Fossila bränslen tillför i stället luften kol som har varit borta i miljontals år.' },
        { typ: 'text', text: 'Olja och naturgas bildades av plankton, och temperaturen avgjorde om det blev olja eller gas. Oljan och gasen har lägre densitet än vatten och rör sig uppåt genom berggrunden tills de stoppas av ett tätt lager. Där samlas de i porösa bergarter, med gasen överst, oljan i mitten och vattnet underst.' },
        { typ: 'text', text: 'Kol bildades av växter i sumpskogar, i serien torv, brunkol och stenkol. Ju längre omvandlingen har gått, desto högre är kolhalten. Fossila bränslen är *ändliga*, eftersom de bildas mycket långsammare än vi förbrukar dem.' },
        { typ: 'rubrik', text: 'Råoljan delas upp efter kokpunkt' },
        { typ: 'text', text: '*Råolja* är en blandning av kolväten med olika långa kedjor och måste raffineras innan den kan användas. Vid *fraktionerad destillation* hettas den upp och förångas. Kolvätena kondenserar på olika höjd i tornet efter sin kokpunkt. Uppifrån kommer gaser, bensin, fotogen, diesel och tjockolja, och asfalt blir kvar i botten.' },
        { typ: 'text', text: 'Vid *krackning* slås långa kedjor sönder till kortare. Det ger mer bensin och dessutom eten. Det mesta av oljan förbränns, men en del blir råvara till plast, färg, lösningsmedel och läkemedel. Bensin har kortare kedjor än diesel, förångas lättare och antänds av en gnista i motorn.' },
        { typ: 'text', text: 'Stenkol kan torrdestilleras, alltså hettas upp utan luft, till koks. I masugnen tar kolet i koksen syret från järnmalmen, och då bildas koldioxid. Därför ger ståltillverkning stora utsläpp. Naturgas är nästan bara metan och transporteras i rör eller kyld till vätska.' },
        { typ: 'rubrik', text: 'Förbränningen ger koldioxid och vatten' },
        { typ: 'text', text: 'Vid *fullständig förbränning* blir kolatomerna koldioxid och väteatomerna vatten. Det gäller allt som innehåller kol och väte: bensin, trä, papper, plast och stearin. Metan brinner så här:' },
        { typ: 'text', text: 'CH₄ + 2 O₂ → CO₂ + 2 H₂O Koldioxiden och vattnet har större massa än bränslet, eftersom syret kommer från luften. Ett kilo bensin ger ungefär tre kilo koldioxid. Energin frigörs eftersom de nya bindningarna är starkare än de gamla.' },
        { typ: 'text', text: 'Räcker inte syret blir det *ofullständig förbränning*. Då bildas kolmonoxid och sot, och lågan blir gul. Kolmonoxid är färglös, luktfri och livsfarlig, eftersom den binder i blodet där syret annars skulle sitta. En *katalysator* gör en reaktion snabbare utan att förbrukas. Bilens katalysator tar bort kolmonoxid, kväveoxider och oförbrända kolväten, men inte koldioxiden.' },
        { typ: 'rubrik', text: 'Utsläppen påverkar miljön och klimatet' },
        { typ: 'text', text: 'Växthusgaserna håller kvar en del av värmen som jorden strålar ut. När fossilt kol brinner tillförs luften kol som har varit borta i miljontals år, koldioxidhalten ökar och växthuseffekten förstärks.' },
        { typ: 'text', text: 'Naturgas ger minst koldioxid för samma energi och kol mest, eftersom metan innehåller mycket väte. Förbränningen ger också svaveldioxid ur bränslets svavel, kväveoxider ur luftens kväve och metaller som inte bryts ner. Rökgasrening tar bort det mesta av svaveldioxiden och partiklarna, men inte koldioxiden, eftersom den är en del av själva reaktionen.' },
        { typ: 'rubrik', text: 'Biobränslen är förnybara men inte problemfria' },
        { typ: 'text', text: 'Ett *biobränsle* tillverkas av växter eller avfall och är förnybart. Kolet togs ur luften nyligen och ingår i det korta kretsloppet. Etanol framställs genom jäsning av socker och blandas i bensin eller används som E85. Biogas bildas genom rötning av matavfall, gödsel och avloppsslam i en rötkammare. Metanet i biogas är samma ämne som i naturgas, men det är förnybart. Biodiesel, som RME, tillverkas av rapsolja.' },
        { typ: 'text', text: 'Biobränslen är bara bättre för klimatet om nya växter tar upp kolet igen och tillverkningen inte drivs med fossil energi. De tar mark som kan behövas till mat, och marken räcker inte för att ersätta alla fossila bränslen.' },
        { typ: 'rubrik', text: 'Det här brukar proven pröva' },
        { typ: 'text', text: 'Proven frågar ofta vad som bildas när något brinner, till exempel grillkol, och varför koldioxiden har större massa än bensinen. Energiomvandlingar vid bilkörning är också vanliga. Biobränslen prövas i resonerande uppgifter och argumenterande texter, till exempel etanol i stället för bensin eller biogas i stället för biodiesel. Där behöver du flera aspekter, som naturresurser, transporter, växthuseffekten och ekosystemen, och kedjor i flera led.' }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Organisk kemi är kemin om kolföreningar. Kolatomen bildar fyra bindningar och binder till andra kolatomer i kedjor, grenar och ringar.',
          'Kolets former, som diamant och grafit, har olika egenskaper eftersom atomerna är ordnade på olika sätt. Nanoteknik ger nya material men också frågor om hälsa och miljö.',
          'Fotosyntesen bygger druvsocker av koldioxid och vatten med ljusenergi. Cellandningen frigör energin igen. Kolet går runt, energin passerar igenom.',
          'Alkaner har bara enkelbindningar och formeln CₙH₂ₙ₊₂. Kokpunkten stiger med kedjans längd. Kolväten löser sig inte i vatten.',
          'Isomerer har samma summaformel men olika strukturformel. Alkener och alkyner är omättade och kan bli polymerer, som polyeten.',
          'Fossila bränslen bildades under miljontals år och är ändliga. Råoljan delas upp genom fraktionerad destillation.',
          'Fullständig förbränning ger koldioxid och vatten, ofullständig ger kolmonoxid och sot. Fossilt kol förstärker växthuseffekten.',
          'Biobränslen är förnybara, men de är bara bättre för klimatet om kolet tas upp igen och tillverkningen inte drivs med fossil energi.'
        ] }
      ]
    }
  ]
});
