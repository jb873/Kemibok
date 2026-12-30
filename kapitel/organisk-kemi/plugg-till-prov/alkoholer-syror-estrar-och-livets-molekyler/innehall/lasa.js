/* Läsa-boken – skriven av verktyg/plugg-lasbok.js ur doc/leveranser/plugg/Plugg-Organisk-2-Alkoholer-syror-estrar-och-livets-molekyler-v1.md. Ändra inte här: ändra källan och kör
 * verktyget. Texten är den godkända leveransen, ordagrant. */
Bok.niva('repetitionsbok', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En liten grupp atomer ger kolkedjan nya egenskaper' },
        { typ: 'text', text: 'Det här är en sammanfattning av de tre sista delkapitlen i Organisk kemi. I första temat handlade det om kolväten, som bara innehåller kol och väte. Nu kommer syre in i molekylerna, och i livets molekyler också kväve och fosfor.' },
        { typ: 'text', text: 'En liten grupp atomer i änden av kolkedjan, en funktionell grupp, avgör vilken sorts ämne det blir. En OH-grupp gör kolvätet till en alkohol, och en COOH-grupp gör det till en organisk syra. En alkohol och en syra kan sättas ihop till en ester. Samma byggstenar finns i maten och i kroppen: i socker, fett, proteiner och DNA.' },
        { typ: 'text', text: 'Det här repeterar du:' },
        { typ: 'punkter', punkter: [
          'alkoholer, hydroxylgruppen och varför alkoholer kokar högt',
          'metanol, etanol, glykol och glycerol',
          'organiska syror, estrar, tvål och tensider',
          'kolhydrater, fetter och proteiner',
          'enzymer och DNA',
          'vitaminer och mineralämnen'
        ] }
      ]
    },
    {
      id: 'alkoholer', titel: 'Alkoholer har en hydroxylgrupp', numrerad: true,
      block: [
        { typ: 'rubrik', text: 'OH-gruppen gör kolvätet till en alkohol' },
        { typ: 'text', text: 'En *alkohol* har en hydroxylgrupp, OH, i stället för en av kolvätets väteatomer. Alkoholer innehåller alltså kol, väte och syre. Hydroxylgruppen är alkoholernas *funktionella grupp*. Den är inte laddad, till skillnad från hydroxidjonen. Namnen slutar på -ol: metanol, etanol, propanol, butanol. Serien följer alkanserien, och den allmänna formeln är CₙH₂ₙ₊₁OH.' },
        { typ: 'rubrik', text: 'Alkoholer kokar högt och löser sig i vatten' },
        { typ: 'text', text: 'Metan kokar vid −162 °C, men metanol vid 65 °C. Molekylerna är nästan lika stora, så förklaringen ligger i hydroxylgruppen. Syreatomen drar hårdare i elektronerna än väteatomen, och OH-gruppen blir polär, som i en vattenmolekyl. Molekylerna dras därför starkt till varandra, och det krävs mer energi för att de ska lämna vätskan.' },
        { typ: 'text', text: 'Etanol kokar vid 78 °C, högre än metanol, eftersom den har en kolatom till och längre molekyler dras starkare till varandra. Därför kan en blandning av metanol och etanol skiljas åt genom destillation.' },
        { typ: 'text', text: 'Lika löser lika. Metanol och etanol blandar sig med vatten i alla förhållanden, eftersom OH-gruppen är polär. Men kolvätedelen är opolär, och ju längre den blir, desto sämre löser sig alkoholen. Etanol har både en polär och en opolär del och kan därför lösa både ämnen som löser sig i vatten och ämnen som löser sig i fett.' },
        { typ: 'rubrik', text: 'Metanol och etanol' },
        { typ: 'text', text: 'Metanol, CH₃OH, kallas träsprit och används som råvara, lösningsmedel och bränsle. Den är mycket giftig, eftersom kroppen omvandlar den till myrsyra, som kan ge blindhet.' },
        { typ: 'text', text: 'Etanol, C₂H₅OH, bildas vid *jäsning*, när jäst omvandlar socker till etanol och koldioxid utan syre. Jäsningen stannar vid omkring 12–15 procent etanol. Etanol kan också framställas ur eten och vatten. Teknisk sprit, som rödsprit, är *denaturerad*, så att den inte går att dricka.' },
        { typ: 'text', text: 'Etanol är ett bra lösningsmedel, eftersom molekylen har en polär och en opolär del. Den används i parfym, färg, lack, handsprit och läkemedel. Etanol brinner till koldioxid och vatten, men den ger mindre energi än bensin, eftersom molekylerna redan innehåller syre. Etanol är också giftig. Den påverkar hjärnan och nervsystemet och bryts ner i levern.' },
        { typ: 'rubrik', text: 'Glykol och glycerol har flera OH-grupper' },
        { typ: 'text', text: 'Glykol har två hydroxylgrupper och är en tvåvärd alkohol. Den sänker vattnets fryspunkt och används i kylarvätska. Glykol är giftig. Glycerol har tre hydroxylgrupper och är en trevärd alkohol. Den binder vatten och används i hudkräm och livsmedel, och den är inte giftig. Glycerol är också råvara till nitroglycerin. Fler hydroxylgrupper ger starkare samverkan med vatten och högre kokpunkt.' },
        { typ: 'rubrik', text: 'Det här brukar proven pröva' },
        { typ: 'text', text: 'Proven frågar ofta varför metanol och etanol har olika kokpunkt. Det enklaste svaret är att molekylerna är olika stora. Ett utvecklat svar förklarar att längre molekyler dras starkare till varandra, och att det krävs mer energi för att de ska lämna vätskan. Du kan också få planera en undersökning, till exempel av hur snabbt olika vätskor avdunstar. Då behöver du lika mängder, samma temperatur och en sak i taget.' }
      ]
    },
    {
      id: 'syror-och-estrar', titel: 'Organiska syror och estrar', numrerad: true,
      block: [
        { typ: 'rubrik', text: 'En organisk syra har en karboxylgrupp' },
        { typ: 'text', text: 'En *organisk syra* har en karboxylgrupp, COOH, i änden av kolkedjan. Namnen slutar på -syra. De fyra första är myrsyra (metansyra), ättiksyra (etansyra), propionsyra (propansyra) och smörsyra (butansyra). Ättiksyra bildas när etanol reagerar med syre från luften. Så blir vin till vinäger. I karboxylgruppen sitter en dubbelbunden syreatom och en hydroxylgrupp på samma kolatom.' },
        { typ: 'text', text: 'En organisk syra kan lämna ifrån sig väteatomen i karboxylgruppen som en vätejon, H⁺. Vätejonerna gör ämnet surt. De flesta organiska syror är svaga, eftersom bara en liten del av molekylerna lämnar sin vätejon.' },
        { typ: 'rubrik', text: 'Syrorna finns i vardagen' },
        { typ: 'text', text: 'Myrsyra konserverar djurfoder. Ättiksyra finns i vinäger och ättika och används för att lägga in mat. Propionsyra hindrar mögel i bröd, och smörsyra luktar härsket smör. Ju längre kolkedjan är, desto högre smältpunkt och sämre löslighet i vatten. Stearinsyra och palmitinsyra är fettsyror, och stearinljus görs av dem.' },
        { typ: 'text', text: 'Organiska syror gör maten sur, så att bakterier och mögel inte kan växa. Mjölksyrabakterier gör mjölksyra i filmjölk och surkål, och citronsyra finns i frukt.' },
        { typ: 'rubrik', text: 'En ester bildas av en alkohol och en syra' },
        { typ: 'text', text: 'När en alkohol reagerar med en organisk syra bildas en *ester* och vatten:' },
        { typ: 'text', text: 'alkohol + organisk syra → ester + vatten' },
        { typ: 'text', text: 'Etanol och ättiksyra ger etylacetat. Från syran lämnar OH-delen och från alkoholen en väteatom, och tillsammans blir de en vattenmolekyl. Syrans kolatom binds till alkoholens syreatom med en *esterbindning*. Reaktionen kallas förestring, och svavelsyra används som katalysator. Räknar man atomerna stämmer det: ättiksyra och etanol har tillsammans fyra kolatomer, tio väteatomer och tre syreatomer, lika många som estern och vattnet har tillsammans.' },
        { typ: 'text', text: 'Estrar med kort kolkedja avdunstar lätt, och många har en söt, fruktig doft. Isopentylacetat doftar banan och etylbutanoat ananas. En ester från en fabrik är samma ämne som i frukten, och den används i läsk, godis och schampo. Etylacetat är ett lösningsmedel i nagellack och lim.' },
        { typ: 'text', text: 'Esterns namn visar vilken alkohol och vilken syra den har bildats av. Fett är estrar av glycerol och tre fettsyror. Biodiesel, RME, och nitroglycerin är också estrar.' },
        { typ: 'rubrik', text: 'Tvål och tensider tar bort fett' },
        { typ: 'text', text: 'Organiska syror kan bilda salter när vätejonen ersätts av en metalljon. Tvål består av salter av fettsyror, till exempel natriumstearat. Vid förtvålning reagerar fett med lut. Esterbindningarna bryts, och det bildas tvål och glycerol.' },
        { typ: 'text', text: 'Tvål är en *tensid*. En tensid har en vattenvänlig, hydrofil del och en fettvänlig, hydrofob del. Den sänker vattnets ytspänning. Tensiderna omger små fettdroppar med den fettvänliga delen inåt och den vattenvänliga utåt, så att fett och smuts kan sköljas bort med vatten. Syntetiska tensider i diskmedel och tvättmedel fungerar på samma sätt.' },
        { typ: 'rubrik', text: 'Det här brukar proven pröva' },
        { typ: 'text', text: 'Proven frågar om tvål och hälsa, till exempel att handtvätt minskar smittspridning. Ett kort svar räcker ofta, men det är en fördel om du kan förklara hur tensiderna tar bort fett. Mjölksyra och andra organiska syror kan komma i uppgifter där du ska planera en undersökning. Du ska också kunna känna igen en karboxylgrupp och visa hur en ester bildas av en alkohol och en syra.' }
      ]
    },
    {
      id: 'livets-molekyler', titel: 'Livets molekyler bygger upp kroppen och styr den', numrerad: true,
      block: [
        { typ: 'rubrik', text: 'Kolhydrater är kedjor av socker' },
        { typ: 'text', text: '*Kolhydrater* består av kol, väte och syre. Glukosen bildas vid fotosyntesen, som du repeterade i första temat. Glukos, fruktos och galaktos är monosackarider. De har samma summaformel, C₆H₁₂O₆, och är isomerer. Två monosackarider kopplas ihop till en disackarid, och en vattenmolekyl lämnar. Sackaros är strösocker, laktos är mjölksocker och maltos är maltsocker. Vid hydrolys bryts bindningen med hjälp av vatten.' },
        { typ: 'text', text: 'Stärkelse och cellulosa är polymerer av glukos. Stärkelse är växternas energiförråd, och cellulosa bygger upp cellväggarna. Djur lagrar glukos som glykogen. Jodlösning färgar stärkelse blåsvart. I kroppen bryts stärkelse ner till glukos. Socker höjer blodsockret snabbare än stärkelse. Cellulosa kan människan inte bryta ner, och den blir kostfiber, som hjälper tarmen att arbeta.' },
        { typ: 'rubrik', text: 'Fett är kroppens största energiförråd' },
        { typ: 'text', text: 'Ett fett är en ester av glycerol och tre fettsyror. Fett lagrar energi, isolerar, skyddar organen och tar med sig fettlösliga vitaminer.' },
        { typ: 'text', text: 'Mättade fettsyror har bara enkelbindningar och raka kedjor som packas tätt, och fettet blir fast. Omättade fettsyror har dubbelbindningar som ger knyckar i kedjan, och fettet blir flytande. Fleromättade fettsyror har två eller fler dubbelbindningar. Vegetabiliskt fett kommer från växter och är oftast flytande, och animaliskt fett kommer från djur och är oftast fast. Kokosfett och fiskolja är undantag.' },
        { typ: 'text', text: 'Vid *härdning* adderas väte till dubbelbindningarna, och olja blir fast fett, på samma sätt som eten blir etan. Ofullständig härdning kan ge transfett, som ökar risken för hjärt- och kärlsjukdom. Omega-3-fettsyror är fleromättade fettsyror som kroppen behöver få i sig med maten.' },
        { typ: 'rubrik', text: 'Proteiner byggs av aminosyror' },
        { typ: 'text', text: '*Proteiner* innehåller kol, väte, syre och kväve och byggs av *aminosyror*. En aminosyra har en karboxylgrupp, en aminogrupp och en sidokedja. Det finns tjugo aminosyror i människans proteiner, och nio är essentiella och måste finnas i maten. Aminosyrorna kopplas ihop med peptidbindningar, och en vattenmolekyl lämnar för varje bindning. Ordningen avgör vilket protein det blir, och kedjan viks till en form som avgör vad proteinet gör.' },
        { typ: 'text', text: 'Proteiner är byggnadsmaterial i muskler, hår och hud. De är också enzymer, transportörer som hemoglobinet, antikroppar och hormoner som insulin. Värme, syror och vissa metalljoner förstör proteinets form. Proteinet koagulerar, som när ett ägg kokas, och det går oftast inte att ångra.' },
        { typ: 'text', text: 'Gluten är proteiner i vete, råg och korn som gör degen seg och elastisk. Vissa människor tål inte gluten och måste undvika de sädesslagen.' },
        { typ: 'rubrik', text: 'Enzymer är kroppens katalysatorer' },
        { typ: 'text', text: '*Enzymer* är katalysatorer i levande organismer, och nästan alla är proteiner. De får reaktionerna att gå tillräckligt snabbt vid kroppstemperatur, och de gör det möjligt att styra vilka reaktioner som sker och när. Ett enzym förbrukas inte och kan användas om och om igen.' },
        { typ: 'text', text: 'Enzymets *aktiva centrum* har en form som passar en bestämd molekyl, substratet, som en nyckel i ett lås. Amylas i saliven bryter ner stärkelse men inte cellulosa. Värme gör att reaktionerna går snabbare, men blir temperaturen för hög ändras enzymets form och det slutar fungera.' },
        { typ: 'text', text: 'Vid matspjälkningen bryter enzymer som amylas, laktas, pepsin och lipaser ner stora molekyler genom hydrolys. Cellandningen sker i många små steg med olika enzymer, så energin frigörs lite i taget. Enzymer används också i tvättmedel och vid tillverkning av laktosfri mjölk, ost och bröd.' },
        { typ: 'rubrik', text: 'DNA bär instruktionerna för proteinerna' },
        { typ: 'text', text: 'DNA är vår arvsmassa och finns packat i kromosomer i cellkärnan. DNA består av kol, väte, syre, kväve och fosfor. Det är en polymer av nukleotider, där varje nukleotid har sockret deoxiribos, en fosfatgrupp och en kvävebas. De fyra kvävebaserna är adenin, tymin, cytosin och guanin. DNA har två kedjor i en dubbelspiral, där A sitter mot T och C mot G.' },
        { typ: 'text', text: 'En gen är ett avsnitt av DNA. Ordningen på kvävebaserna bestämmer i vilken ordning aminosyrorna kopplas ihop till ett protein. Innan en cell delar sig kopieras DNA med hjälp av enzymer, och basparningen gör att de nya cellerna får samma information.' },
        { typ: 'rubrik', text: 'Vitaminer och mineralämnen behövs i små mängder' },
        { typ: 'text', text: 'Vitaminer är organiska ämnen som kroppen behöver i små mängder och inte kan tillverka tillräckligt av själv. Det finns 13 vitaminer, och de har ingen gemensam struktur. A, D, E och K är fettlösliga och kan lagras i kroppen. C och B-vitaminerna är vattenlösliga, och överskottet lämnar kroppen med urinen. Antioxidanter som C- och E-vitamin skyddar mot fria radikaler, som kan skada fettsyror, proteiner och DNA.' },
        { typ: 'text', text: 'Mineralämnen är grundämnen som kroppen behöver, ofta som joner. Kalcium bygger skelettet och tänderna, och järn sitter i hemoglobinet. Natrium och kalium behövs för nervsignalerna och vätskebalansen. Växterna tar upp mineralämnen som joner genom rötterna, till exempel kväve till proteiner och fosfor till DNA.' },
        { typ: 'rubrik', text: 'Det här brukar proven pröva' },
        { typ: 'text', text: 'Proven frågar ofta om enzymer, till exempel vad de gör i kroppen och varför ett enzym passar en bestämd molekyl. Vanligt är också att planera eller utvärdera en undersökning av stärkelse med jodlösning, där du behöver en referenslösning att jämföra med. Kost prövas i argumenterande texter, till exempel om olika livsmedel. Där behöver du flera aspekter och kedjor i flera led, och att jämföra fördelar och nackdelar.' }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En funktionell grupp avgör vilken sorts ämne det blir: OH ger en alkohol och COOH en organisk syra.',
          'Alkoholer kokar högt och löser sig i vatten, eftersom OH-gruppen är polär. Längre kolvätedel ger högre kokpunkt och sämre löslighet.',
          'Metanol är giftig. Etanol bildas vid jäsning. Glykol finns i kylarvätska och glycerol i hudkräm.',
          'Organiska syror lämnar ifrån sig vätejoner och är svaga syror. De håller maten fräsch.',
          'En alkohol och en organisk syra bildar en ester och vatten. Fett, biodiesel och många doftämnen är estrar.',
          'Tvål är ett salt av en fettsyra. Tensider har en vattenvänlig och en fettvänlig del och tar bort fett.',
          'Kolhydrater är socker och kedjor av socker. Stärkelse färgas blåsvart av jod.',
          'Mättade fetter är fasta och omättade flytande. Proteiner byggs av aminosyror och koagulerar vid upphettning.',
          'Enzymer är kroppens katalysatorer. Formen avgör vilken molekyl de passar, och för hög temperatur förstör dem.',
          'DNA styr i vilken ordning aminosyrorna kopplas ihop. Vitaminer och mineralämnen behövs i små mängder.'
        ] }
      ]
    }
  ]
});
