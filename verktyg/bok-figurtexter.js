/* bok-figurtexter.js – bildtexterna (Standard, Enkel) och beskrivningen (alt) för figurerna i kemins böcker, per bildfil
 * (prefixet är delkapitlet: v1–v3 Vetenskapligt arbete, m1–m8 Materia, h1–h3 Hållbar utveckling, k1–k3 Organisk kemi; KOMPONENTER DEL 0). Läses av verktyg/bygg-bok.js.
 * Ur arbetsordrarna (som inte committas): Kap1-D1-A (2026-12-07), Kap1-D1-B-C (2026-12-08); Kap1-D1-v2 (2026-12-11, A2 brasan); Kap1-D2-A-D (2026-12-08); Kap1-D3-A-D (2026-12-08); Kap1-D4-A-D (2026-12-14); Kap1-D5-A-D (2026-12-15); Kap1-D6-A-D (2026-12-16); Kap1-D7-A-C (2026-12-16); Kap1-D8-A-D (2026-12-16); Kap4-D1-A-C (2026-12-09); Kap4-D2-A-C (2026-12-09); Kap4-D3-A-D (2026-12-09); Kap2-D1-A-C (2026-12-16, Kolatomen); Kap2-D2-A-D (2026-12-18, Kolväten); Kap2-D3-A-E (2026-12-18, Fossila bränslen); Kap2-D4-A-C (2026-12-19, Alkoholer); Kap2-D5-A-D (2026-12-20, Organiska syror och estrar); Materia 8C v2 (2026-12-21, m8-c3).
 * Där Joachim beslutat något senare står det i "beslut". Texterna står med Unicode-formler som i ordrarna; bygg-bok.js gör
 * bildtexterna till \ce{} och låter beskrivningen (aria-label) stå kvar. En modellbild i Fördjupningen (KOMPONENTER DEL 3.4,
 * från Materia D5) har bara "fordjupning" (bildtexten) och "alt" och står bara i Fördjupningen.
 * vantar: en AI-bild som inte är gjord än; bygg-bok.js låter markören stå kvar utan figur tills filen finns. */
'use strict';
module.exports = {
  'm1-a1': {
    "standard": "Även en liten vattendroppe består av ett enormt antal atomer. Här är en liten del av droppen förstorad så att atomerna syns.",
    "enkel": "Droppen ser jämn ut, men den är byggd av atomer. De är alldeles för små för att du ska kunna se dem.",
    "alt": "En vattendroppe till vänster. En liten del av den är förstorad i en stor cirkel till höger. I cirkeln ligger många grupper av en röd syreatom och två vita väteatomer tätt men oordnat."
  },
  'm1-a2': {
    "standard": "I brasan omvandlas kemisk energi i veden och syret till värme och ljus, som sprids ut i rummet.",
    "enkel": "Veden och syret har kemisk energi. När de reagerar blir energin värme och ljus.",
    "alt": "Tre steg: ved och syre med kemisk energi, förbränning i en låga, och värme och ljus som sprids ut."
  },
  'm1-a3': {
    "standard": "Vid förbränningen sätts atomerna ihop på nya sätt. Det finns lika många atomer av varje slag före som efter, så massan är densamma.",
    "enkel": "Räkna atomerna. Det finns lika många före som efter förbränningen. De har bara bytt plats.",
    "alt": "Två rutor. Före: en bit ved med kol-, väte- och syreatomer och tre askkorn, samt två par av syreatomer från luften. Efter: två grupper koldioxid, två grupper vatten och tre askkorn. En pil märkt förbränning med gula linjer för ljus och värme går mellan rutorna. Under båda rutorna står samma antal: kol 2, väte 4, syre 6, askkorn 3."
  },
  'm1-b1': {
    "standard": "När sockret löses lossnar sockrets partiklar och sprids bland vattnets. Partiklarna är desamma före och efter, så det är fortfarande socker.",
    "enkel": "Sockret försvinner inte. Dess små partiklar sprids bara ut i vattnet. Räkna dem, så ser du att alla finns kvar.",
    "alt": "Tre rutor i numrerad ordning. 1: vita sexhörningar för socker ligger tätt ihop som en bit bland ljusblå cirklar för vatten. 2: några sexhörningar har lossnat. 3: alla sexhörningar ligger utspridda bland cirklarna."
  },
  'm1-b2': {
    "standard": "Vid en fysikalisk förändring sitter atomerna ihop som förut, och bara avståndet ändras. Vid en kemisk reaktion sätts atomerna ihop på nya sätt, och ett nytt ämne bildas.",
    "enkel": "Till vänster är det vatten både före och efter. Till höger har kol och syre blivit ett nytt ämne, koldioxid. Atomerna är desamma i båda fallen.",
    "alt": "Två fält. Vänster: tre grupper av en syreatom och två väteatomer, först tätt ihop som vatten, sedan långt isär som vattenånga. Höger: två kolatomer och två par syreatomer blir två grupper med en kolatom mellan två syreatomer, koldioxid."
  },
  'm1-b3': {
    "standard": "Fyra tecken på kemisk reaktion, från vänster: ny färg (rost), gas (bubblor av koldioxid), fast ämne i en vätska (klumpar i mjölk) och värme och ljus (förbränning).",
    "enkel": "Fyra tecken på att ett nytt ämne har bildats: ny färg, bubblor av gas, klumpar i en vätska och värme och ljus.",
    "alt": "Fyra bilder i rad. En järnspik med rödbrun rost. Ett glas där vätskan bubblar kraftigt. Ett glas mjölk med vita klumpar. Vedträn som brinner med lågor."
  },
  'm1-c1': {
    "standard": "Utgångsämnena står före pilen och produkten efter. Plus betyder ”och”, och pilen betyder ”reagerar och bildar”.",
    "enkel": "Läs formeln från vänster: kol och syrgas reagerar och bildar koldioxid.",
    "alt": "Reaktionsformeln kol plus syrgas pil koldioxid. Under kol och syrgas står utgångsämnen, under koldioxid står produkt. Ovanför plustecknet står och, ovanför pilen står reagerar och bildar."
  },
  'm1-c2': {
    "standard": "Kolatomerna går runt mellan luften och det levande. Fotosyntesen tar koldioxid ur luften, och cellandningen lämnar tillbaka den.",
    "enkel": "Följ pilarna. Kolet går från luften till växten, vidare till djuret och tillbaka till luften.",
    "alt": "Kolets kretslopp. Överst ett moln med koldioxid. Pilar går från molnet till en buske, från busken till ett rådjur, från busken och rådjuret upp till molnet, från busken och rådjuret ned till ett jordlager med svampar och löv, och från jordlagret upp till molnet.",
    "beslut": "Joachim 2026-12-08: ny beskrivning (alt), bildtexterna enligt ordern"
  },
  'm1-c3': {
    "standard": "Kol och syre finns både före och efter pilen. Formeln stämmer med materiaprincipen.",
    "enkel": "Titta efter sorterna av atomer. Svarta kolatomer och röda syreatomer finns på båda sidor om pilen.",
    "alt": "Reaktionsformeln kol plus syrgas pil koldioxid. Under kol två svarta kolatomer, under syrgas två par röda syreatomer, under koldioxid två grupper med en svart kolatom mellan två röda syreatomer. Under båda sidorna står atomslag: kol, syre."
  },
  'm2-a1': {
    "standard": "Litiumatomen har tre protoner och fyra neutroner i kärnan, och tre elektroner runt den. Lägg märke till hur liten kärnan är — nästan hela atomen är tom.",
    "enkel": "En litiumatom. Kärnan i mitten innehåller protoner och neutroner. Elektronerna finns runt omkring.",
    "alt": "Modell av en litiumatom. I mitten en liten kärna med tre röda protoner märkta med plus och fyra grå neutroner utan tecken. Runt kärnan två banor med blå elektroner märkta med minus — två på den inre banan och en på den yttre. Kärnan är mycket liten jämfört med atomen som helhet.",
    "beslut": "ordern: texterna som i Repetition (doc/leveranser/repetition/avsnitt-1.md, atommodell-litium.webp); Joachim 2026-12-08: ritad om som SVG"
  },
  'm2-a2': {
    "standard": "Två laddningar med samma tecken repellerar varandra. Två med olika tecken attraherar varandra. Regeln gäller lika för protoner och elektroner.",
    "enkel": "Lika laddningar stöter bort varandra. Olika laddningar dras ihop.",
    "alt": "Två halvor. Till vänster två positiva laddningar långt ifrån varandra, med pilar som pekar bort från varandra. Till höger en positiv och en negativ laddning tätt intill varandra, med pilar som pekar mot varandra.",
    "beslut": "ordern: texterna som i Repetition (attrahera-repellera.webp); Joachim 2026-12-08: \"och joner\" struket i bildtext Standard, ritad om som SVG"
  },
  'm2-a3': {
    "standard": "Atomnumret är antalet protoner i kärnan. En hel atom har lika många elektroner som protoner.",
    "enkel": "Räkna protonerna i texten och elektronerna runt kärnan. Det är lika många, och det talet är atomnumret.",
    "alt": "Tre atomer. Väte med en proton i kärnan och en elektron, atomnummer 1, H. Kol med sex protoner och sex elektroner, atomnummer 6, C. Syre med åtta protoner och åtta elektroner, atomnummer 8, O."
  },
  'm2-b1': {
    "standard": "Skalen fylls inifrån och ut. K rymmer högst 2 elektroner och L högst 8. Hos de 20 första atomslagen får M 8 innan N börjar fyllas.",
    "enkel": "Fyra skal runt kärnan, från K längst in till N längst ut. Elektronerna fyller det innersta skalet först.",
    "alt": "En kärna med fyra ringar runt sig. Den innersta, K, rymmer högst 2 elektroner. Nästa, L, högst 8. M får 8 hos de 20 första atomslagen och rymmer högst 18. Ytterst N."
  },
  'm2-b2': {
    "standard": "Syre har 2 elektroner i K-skalet och 6 i L-skalet. Natrium har 2, 8 och 1. Natriums sista elektron hamnar ensam i ett nytt skal.",
    "enkel": "Räkna elektronerna i varje skal och jämför med talen under atomerna.",
    "alt": "Två atomer i skalmodellen. Syre med åtta protoner, två elektroner i det inre skalet och sex i det yttre, märkt 2, 6. Natrium med elva protoner, två, åtta och en elektron i tre skal, märkt 2, 8, 1."
  },
  'm2-b3': {
    "standard": "Natrium lämnar sin enda valenselektron, och syre tar upp två elektroner. Då får båda ett fullt yttersta skal, som neon.",
    "enkel": "Följ de gula elektronerna. Natrium blir av med en, syre får två. Efteråt har båda 8 elektroner ytterst, precis som neon.",
    "alt": "Två rader. Natrium med fördelningen 2, 8, 1 lämnar sin yttersta elektron och får 2, 8. Syre med 2, 6 tar upp två elektroner och får 2, 8. Till höger en neonatom med 2, 8 som jämförelse."
  },
  'm2-c1': {
    "standard": "Masstalet är antalet protoner plus antalet neutroner i kärnan. Det ger också atomens massa i u, ungefär.",
    "enkel": "Räkna partiklarna i varje kärna. Summan är masstalet, som står efter namnet.",
    "alt": "Tre atomkärnor. Kol-12 med 6 protoner och 6 neutroner. Syre-16 med 8 protoner och 8 neutroner. Väte-1 med en proton och ingen neutron."
  },
  'm2-c2': {
    "standard": "Kol-12 och kol-14 har lika många protoner och elektroner. Kol-14 har två neutroner mer och därför masstalet 14.",
    "enkel": "Samma antal protoner och elektroner, alltså samma atomslag. Bara neutronerna skiljer.",
    "alt": "Två kolatomer. Båda har 6 protoner och 6 elektroner. Kol-12 har 6 neutroner och masstalet 12. Kol-14 har 8 neutroner och masstalet 14. Skillnaden är markerad."
  },
  'm2-c3': {
    "standard": "Alla tre har en proton och en elektron och är därför väte. De skiljer sig bara i antalet neutroner. Tritium är instabilt.",
    "enkel": "Tre sorters väte. Alla har en proton och en elektron. Neutronerna är 0, 1 och 2.",
    "alt": "Tre väteatomer, var och en med en elektron. Vanligt väte har bara en proton i kärnan. Deuterium har en proton och en neutron. Tritium har en proton och två neutroner och är märkt instabil."
  },
  'm2-d1': {
    "standard": "En neutron i kol-14:s kärna blir en proton, och en elektron skickas ut. Med 7 protoner är kärnan kväve. Masstalet är fortfarande 14.",
    "enkel": "Följ den gula partikeln. Den börjar som en neutron och blir en proton. Då har kärnan 7 protoner, och kolet har blivit kväve.",
    "alt": "Tre steg. 1: en kol-14-kärna med 6 protoner och 8 neutroner, en neutron markerad. 2: den markerade neutronen blir en proton och en elektron lämnar kärnan. 3: en kväve-14-kärna med 7 protoner och 7 neutroner."
  },
  'm2-d2': {
    "standard": "Under varje halveringstid sönderfaller hälften av de kol-14-kärnor som finns kvar. Mängden halveras, och halveras igen.",
    "enkel": "Varje stapel är hälften så hög som den förra. Det tar 5 700 år mellan varje stapel.",
    "alt": "Stapeldiagram över kol-14-atomer kvar. Vid 0 år 1 000, vid 5 700 år 500, vid 11 400 år 250 och vid 17 100 år 125."
  },
  'm2-d3': {
    "standard": "Så länge trädet lever har det samma andel kol-14 som luften. När det dör tar det inte upp nytt kol, och andelen halveras var 5 700:e år.",
    "enkel": "När trädet dör börjar klockan gå. Ju mindre kol-14 som är kvar, desto längre sedan dog det.",
    "alt": "Fyra steg. 1: ett levande träd tar upp koldioxid, andelen kol-14 är full. 2: trädet har dött och blivit en planka, andelen är fortfarande full. 3: efter 5 700 år är andelen halv. 4: efter 11 400 år är andelen en fjärdedel."
  },
  'm3-a1': {
    "standard": "Den lilla siffran gäller atomslaget precis framför. Utan siffra är det en atom.",
    "enkel": "Följ linjerna från formeln till atomerna. H₂ betyder två väteatomer, och O utan siffra betyder en syreatom.",
    "alt": "Formlerna H₂O och CO₂ med molekylerna under. Linjer visar att H₂ är två väteatomer och O en syreatom i vatten, och att C är en kolatom och O₂ två syreatomer i koldioxid."
  },
  'm3-a2': {
    "standard": "Syre, väte och kväve består av molekyler med två atomer. Järn består av tätt packade atomer. Alla fyra är grundämnen, eftersom de bara har ett atomslag.",
    "enkel": "Fyra grundämnen. Titta på färgerna: i varje ruta finns bara en sorts atomer.",
    "alt": "Fyra rutor. Syre som molekyler av två syreatomer, väte som två väteatomer, kväve som två kväveatomer och järn som tätt packade järnatomer. Alla innehåller bara ett atomslag."
  },
  'm3-a3': {
    "standard": "Natrium är en mjuk metall och klor en giftig gas. Föreningen natriumklorid, koksalt, har helt andra egenskaper än båda.",
    "enkel": "En metall och en giftig gas blir till salt som du kan äta.",
    "alt": "Tre bilder i rad. En blank bit natriummetall, plus, en glaskolv med blekt gulgrön klorgas, pil, en liten hög vitt koksalt."
  },
  'm3-a4': {
    "standard": "Syremolekylen består av två atomer av samma slag och är därför ett grundämne. Vattenmolekylen innehåller två olika atomslag och är en kemisk förening. Det är antalet olika atomslag som avgör, inte antalet atomer.",
    "enkel": "Till vänster O₂: två atomer, men bara en sort. Till höger H₂O: tre atomer och två olika sorter.",
    "alt": "Till vänster en syremolekyl, två lika stora röda syreatomer sammanbundna. Till höger en vattenmolekyl, en röd syreatom med två mindre vita väteatomer i en vinkel."
  },
  'm3-b1': {
    "standard": "Kopparn sluter kretsen och leder strömmen, så lampan lyser. Metaller leder elektrisk ström bra.",
    "enkel": "Lampan lyser, eftersom strömmen går genom kopparn.",
    "alt": "En strömkrets med batteri och lampa. Mellan två klämmor sitter en koppartråd. Lampan lyser."
  },
  'm3-b2': {
    "standard": "Svavel leder inte ström, kisel leder lite och grafit leder trots att kol är en icke-metall.",
    "enkel": "Svavel: lampan lyser inte. Kisel: lampan lyser lite. Grafit: lampan lyser, fast kol är en icke-metall.",
    "alt": "Tre strömkretsar. Med svavel lyser lampan inte. Med kisel lyser den svagt. Med grafit lyser den."
  },
  'm3-b3': {
    "standard": "Varje grundämne har en beteckning med en stor bokstav och ibland en liten. Fe, Cu och Au kommer från de latinska namnen.",
    "enkel": "Den stora bokstaven först, den lilla sedan. Fe är järn, efter latinets ferrum.",
    "alt": "Åtta rutor med kemiska beteckningar och namn: H väte, C kol, N kväve, O syre, Na natrium, Fe järn från ferrum, Cu koppar från cuprum, Au guld från aurum."
  },
  'm3-c1': {
    "standard": "Samma vattenmolekyl i två modeller. Pinn-kul-modellen visar bindningarna, kalottmodellen visar molekylens form.",
    "enkel": "Till vänster syns pinnarna mellan atomerna. Till höger går kulorna ihop, och då syns formen bättre.",
    "alt": "Två modeller av en vattenmolekyl. Till vänster en röd syrekula med två vita vätekulor fästa med pinnar. Till höger samma molekyl där kulorna går in i varandra."
  },
  'm3-c2': {
    "standard": "I strukturformeln är varje streck en bindning. Väte har ett streck, syre två, kväve tre och kol fyra.",
    "enkel": "Räkna strecken från varje atom: H har ett, O två, N tre och C fyra.",
    "alt": "Tre strukturformler. Vatten: H, O, H med ett streck mellan varje väte och syret. Metan: C i mitten med fyra streck till fyra H. Ammoniak: N i mitten med tre streck till tre H."
  },
  'm3-c3': {
    "standard": "Räkneordet i namnet och den lilla siffran i formeln visar samma sak.",
    "enkel": "Mono är ett, di är två, tri är tre och tetra är fyra. Räkna atomerna och jämför.",
    "alt": "Fyra molekyler. Kolmonoxid med en kolatom och en syreatom. Koldioxid med en kolatom och två syreatomer. Svaveltrioxid med en svavelatom och tre syreatomer. Koltetraklorid med en kolatom och fyra kloratomer."
  },
  'm3-d1': {
    "standard": "Samma reaktion med ord, med formler och med atomer. Lika många atomer av varje slag finns före och efter pilen.",
    "enkel": "Varje ord byts mot sin formel. Räkna atomerna: en kol och två syre på båda sidor.",
    "alt": "Reaktionen kol plus syrgas ger koldioxid, skriven med ord, med formlerna C plus O₂ ger CO₂, och som atomer. Före och efter finns en kolatom och två syreatomer."
  },
  'm3-d2': {
    "standard": "Koefficienterna läggs till en i taget tills varje atomslag har lika många atomer på båda sidor. De små siffrorna ändras aldrig.",
    "enkel": "Först stämmer inte syret. Sedan stämmer inte vätet. I sista raden stämmer båda.",
    "alt": "Tre rader. 1: H₂ plus O₂ ger H₂O, syret stämmer inte. 2: två H₂O, nu stämmer syret men inte vätet. 3: två H₂ plus O₂ ger två H₂O, fyra väteatomer och två syreatomer på båda sidor."
  },
  'm3-d3': {
    "standard": "Massan före och efter reaktionen är lika stor, eftersom det är samma atomer. Det är materiaprincipen uttryckt i siffror.",
    "enkel": "Vågen står i balans: 36 u före och 36 u efter.",
    "alt": "En balansvåg i jämvikt. Till vänster två vätgasmolekyler och en syrgasmolekyl, 36 u. Till höger två vattenmolekyler, 36 u."
  },
  'm4-a1': {
    "standard": "Rutan visar atomslagets atomnummer, kemiska tecken, namn och atommassa.",
    "enkel": "Fyra saker står i varje ruta.",
    "alt": "Syrets ruta i periodiska systemet med atomnumret 8, det kemiska tecknet O, namnet syre och atommassan 16,00 u, med etiketter för varje del."
  },
  'm4-a2': {
    "standard": "Perioden visar antalet skal med elektroner och gruppen antalet valenselektroner.",
    "enkel": "Syre står i period 2 och grupp 16, natrium i period 3 och grupp 1. Det syns i skalmodellerna.",
    "alt": "Periodiska systemet med syre och natrium markerade, och deras skalmodeller. Syre har två skal och sex valenselektroner, natrium tre skal och en valenselektron."
  },
  'm4-a3': {
    "standard": "Metallerna står till vänster och i mitten, icke-metallerna uppe till höger och halvmetallerna längs en trappa mellan dem.",
    "enkel": "De flesta rutorna är metaller. Fyra familjer har egna namn.",
    "alt": "Periodiska systemet med metaller, halvmetaller och icke-metaller i olika toner och namnen på alkalimetallerna, de alkaliska jordartsmetallerna, övergångsmetallerna, halogenerna och ädelgaserna."
  },
  'm4-b1': {
    "standard": "Ädelgasernas atomer har fullt yttersta skal: två elektroner i helium, åtta i neon och argon.",
    "enkel": "Alla tre har ett fullt yttersta skal.",
    "alt": "Skalmodeller av helium med två elektroner, neon med två och åtta, och argon med två, åtta och åtta."
  },
  'm4-b2': {
    "standard": "Natrium har bara en proton och en elektron mer än neon, men en valenselektron gör att natrium reagerar mycket lätt.",
    "enkel": "Neon har fullt skal och är lugnt. Natrium har en elektron ytterst och reagerar lätt.",
    "alt": "Skalmodeller av neon med fullt yttersta skal och natrium med en valenselektron. Neon reagerar nästan aldrig, natrium mycket lätt."
  },
  'm4-b3': {
    "standard": "Ädelgaserna används just för att de inte reagerar med det de kommer i kontakt med.",
    "enkel": "Fem ädelgaser och vad vi använder dem till.",
    "alt": "Lista över ädelgaser och användning: helium i ballonger och magnetkameror, neon i skyltar, argon som skyddsgas och i fönster, krypton i fönster och xenon i starka lampor."
  },
  'm4-b4': {
    "standard": "Radon bildas i berggrunden, tar sig upp genom sprickor och jord och kan läcka in i hus genom grunden.",
    "enkel": "Följ siffrorna. Radonet går från berget in i huset.",
    "alt": "Genomskärning av ett hus på berggrund i fyra steg: uran sönderfaller till radon i berget, radon tar sig upp genom sprickor och jord, läcker in genom grunden och andas in."
  },
  'm4-c1': {
    "standard": "Alkalimetallernas atomer har olika många skal men en enda valenselektron.",
    "enkel": "Alla tre har en elektron i det yttersta skalet.",
    "alt": "Skalmodeller av litium, natrium och kalium med två, tre och fyra skal och en valenselektron var."
  },
  'm4-c2': {
    "standard": "Från vänster litium, natrium och kalium i vatten. Reaktionen blir häftigare nedåt i gruppen, och med kalium tar vätgasen eld.",
    "enkel": "Litium bubblar lugnt, natrium fräser och kalium brinner.",
    "alt": "Tre glasskålar med vatten. I den vänstra bubblar en bit litium lugnt, i den mittersta fräser en bit natrium kraftigt, och i den högra brinner vätgasen med en violett låga kring en bit kalium."
  },
  'm4-c3': {
    "standard": "Alkalimetallerna används nästan alltid i föreningar: litium i batterier, natrium i koksalt och kalium i konstgödsel.",
    "enkel": "Tre alkalimetaller och vad de används till.",
    "alt": "Lista: litium i batterier, natrium i koksalt, kalium i konstgödsel."
  },
  'm4-d1': {
    "standard": "Halogenernas atomer saknar en elektron för att få fullt yttersta skal som ädelgasen bredvid.",
    "enkel": "Fluor och klor har sju elektroner ytterst. Neon och argon har åtta.",
    "alt": "Skalmodeller av fluor bredvid neon och klor bredvid argon. Fluor och klor har sju valenselektroner och en tom plats, neon och argon har åtta."
  },
  'm4-d2': {
    "standard": "Vid rumstemperatur är fluor och klor gaser, brom en vätska och jod fast.",
    "enkel": "Halogenerna ser olika ut: två gaser, en vätska och ett fast ämne.",
    "alt": "Fyra kolvar: ljusgul fluorgas, gulgrön klorgas, rödbrun flytande brom och gråsvarta jodkristaller."
  },
  'm4-d3': {
    "standard": "Natrium och klor är farliga, men saltet de bildar har helt andra egenskaper.",
    "enkel": "En farlig metall och en giftig gas blir vanligt koksalt.",
    "alt": "Natrium, en mjuk reaktiv metall, och klor, en giftig gulgrön gas, bildar natriumklorid, ett vitt ofarligt salt."
  },
  'm4-d4': {
    "standard": "Halogenerna är giftiga som grundämnen, men deras föreningar används för att döda bakterier och skydda tänderna.",
    "enkel": "Klor, jod och fluor och vad vi använder deras föreningar till.",
    "alt": "Lista: klor dödar bakterier i bassänger och dricksvatten och används för PVC, jod används vid sårvård och i joderat salt, fluorid finns i tandkräm."
  },
  'h1-a1': {
    "standard": "Om vi pumpar upp lika mycket som regnet fyller på räcker vattnet. Pumpar vi upp mer sjunker grundvattnet, och till slut når brunnen inte ner till vattnet.",
    "enkel": "Till vänster tas lika mycket vatten som regnet ger. Till höger tas mer, och efter många år är brunnen tom.",
    "alt": "Två genomskärningar av mark med en brunn. Till vänster ligger grundvattnet kvar på samma nivå. Till höger sjunker grundvattnet med tiden till under brunnens botten."
  },
  'h1-a2': {
    "standard": "En lösning är hållbar först när den fungerar ekologiskt, ekonomiskt och socialt samtidigt.",
    "enkel": "Hållbar utveckling finns i mitten, där naturen, ekonomin och människorna möts.",
    "alt": "Tre cirklar som går in i varandra: ekologisk, ekonomisk och social. Där alla tre möts står hållbar utveckling."
  },
  'h1-a3': {
    "standard": "Samma telefon påverkar miljön, ekonomin och människorna som tillverkar den.",
    "enkel": "Mobilen berör naturen, pengarna och människorna.",
    "alt": "En mobiltelefon och tre kolumner. Ekologisk: metaller, energi, gifter, återvinning. Ekonomisk: kostnader, jobb, en telefon som håller länge. Social: lön, arbetstid, skydd på jobbet."
  },
  'h1-b1': {
    "standard": "Ett mål kan höra till en dimension eller till flera. Mål 1 och mål 8 handlar både om ekonomi och om människors villkor.",
    "enkel": "Havsmålet handlar om naturen. Målen om fattigdom och arbete handlar både om pengar och om människor.",
    "alt": "Tre cirklar för ekologisk, ekonomisk och social hållbarhet. Mål 14 Hav och marina resurser står i den ekologiska cirkeln. Mål 1 Ingen fattigdom och mål 8 Anständiga arbetsvillkor och ekonomisk tillväxt står där den ekonomiska och den sociala cirkeln överlappar."
  },
  'h1-b2': {
    "standard": "Kemin bidrar till alla sex målen, med analyser, vattenrening, batterier, återvinning och mätningar.",
    "enkel": "Sex mål och vad kemin gör för vart och ett.",
    "alt": "Lista med sex globala mål: 3 hälsa, 6 rent vatten, 7 energi, 12 konsumtion, 13 klimat och 14 hav, och vad kemin gör för varje mål."
  },
  'h1-b3': {
    "standard": "Varje del av telefonens tillverkning berör ett eller flera av de globala målen.",
    "enkel": "Metaller, energi, gifter och arbete: varje del hör till olika mål.",
    "alt": "En mobiltelefon och fyra rader. Metallerna hör till mål 12. Energin till mål 7 och 13. Gifter i vattendrag till mål 3 och 6. Löner och säkerhet till mål 8."
  },
  'h1-c1': {
    "standard": "Utan försiktighet hinner ämnet spridas medan bevisen samlas. Med försiktighet minskar man risken direkt och forskar vidare.",
    "enkel": "Överst väntar man på bevis, och under tiden sprids ämnet. Underst är man försiktig direkt.",
    "alt": "Två tidslinjer. Utan försiktighet: misstanke, ämnet används och sprids i många år, sedan bevis och förbud. Med försiktighet: misstanke, försiktighetsåtgärd direkt, forskningen fortsätter."
  },
  'h1-c2': {
    "standard": "DDT bryts ner långsamt och förs vidare när djur äter andra djur. Rovfågeln högst upp får i sig mest.",
    "enkel": "Varje djur äter många av djuren före. Därför blir det mer och mer DDT, och mest i rovfågeln.",
    "alt": "En näringskedja i fyra steg: insekter och plankton, små fiskar, större fiskar, rovfågel. Prickar visar att mängden DDT ökar för varje steg. Under rovfågeln ett ägg med tunt sprucket skal."
  },
  'h1-c3': {
    "standard": "PFAS från produkter når jord och vatten och därifrån dricksvatten och människor. Eftersom ämnena nästan inte bryts ner finns de kvar länge.",
    "enkel": "PFAS går från sakerna vi använder ut i naturen, in i dricksvattnet och vidare till oss.",
    "alt": "Fyra steg: produkter som regnjacka, stekpanna, pizzakartong och brandskum, sedan jord och vatten, dricksvatten och människors blod. PFAS bryts nästan inte ner."
  },
  'h2-a1': {
    "standard": "Förnybara resurser fylls på i naturen, men kan ändå överutnyttjas. Ändliga resurser fylls inte på i den takt vi använder dem.",
    "enkel": "Till vänster det som växer upp eller fylls på igen. Till höger det som tar slut.",
    "alt": "Två kolumner. Förnybara: skog, vatten och biomassa, som fylls på inom en människas livstid. Ändliga: kol, olja, naturgas och metallmalmer, som inte fylls på i den takt vi använder dem."
  },
  'h2-a2': {
    "standard": "Lika mycket koppar i båda rutorna. När den sitter samlad i en kabel är den lätt att få tillbaka, utspridd i många produkter blir det svårt och dyrt.",
    "enkel": "Lika mycket koppar. Till vänster samlad, till höger utspridd i många saker.",
    "alt": "Till vänster en kabel med tolv kopparatomer samlade i ledaren. Till höger sex små produkter med två kopparatomer i varje. Båda innehåller lika mycket koppar."
  },
  'h2-a3': {
    "standard": "Från utsläppskällan kan ett ämne föras vidare med luft, vatten, mark och levande organismer.",
    "enkel": "Fyra vägar som ett ämne kan ta från platsen där det släpptes ut.",
    "alt": "En utsläppskälla med fyra pilar: luft med vindar, vatten med regn, vattendrag och havsströmmar, mark ner till grundvattnet, och organismer i näringskedjor."
  },
  'h2-a4': {
    "standard": "Partiklarna rör sig hela tiden, och därför sprids ämnet från hög till låg koncentration. Antalet partiklar är detsamma.",
    "enkel": "Först är alla prickarna samlade. Sedan har de spridit sig. Det är lika många prickar.",
    "alt": "Två rutor. I den vänstra ligger 24 prickar tätt ihop i ett hörn. I den högra är samma 24 prickar jämnt utspridda."
  },
  'h2-b1': {
    "standard": "Ju mindre andelen är, desto mindre enhet används. Koldioxiden i luften anges i ppm.",
    "enkel": "Procent är hundradelar, promille tusendelar och ppm miljondelar.",
    "alt": "Lista över enheter för halt: procent är 1 av 100, promille 1 av 1 000, ppm 1 av 1 000 000, och mg/l är milligram i en liter vatten. Koldioxid i luften är drygt 400 ppm."
  },
  'h2-b2': {
    "standard": "Halten blir lägre när mer vatten tillsätts, men mängden av ämnet är densamma.",
    "enkel": "Lika många prickar i båda bägarna. Till höger finns det mer vatten, så halten är lägre.",
    "alt": "Två bägare. Den vänstra har lite vatten och tolv prickar tätt ihop, högre halt. Den högra har mer vatten och samma tolv prickar glesare, lägre halt."
  },
  'h2-b3': {
    "standard": "När fisken tar upp ämnet snabbare än den gör sig av med det blir halten i fisken högre än i vattnet.",
    "enkel": "Det kommer in mer än det går ut. Därför samlas ämnet i fisken.",
    "alt": "En fisk i vatten. I vattnet finns få prickar, i fisken många. En bred pil in, upptag, och en smal pil ut, utsöndring."
  },
  'h2-b4': {
    "standard": "Vid en fördröjd effekt dröjer skadan länge. Vid en tröskeleffekt ger en liten ökning förbi en gräns en stor och plötslig förändring.",
    "enkel": "Till vänster kommer skadan sent. Till höger händer något stort och plötsligt vid gränsen.",
    "alt": "Två diagram. Det vänstra visar ett utsläpp och en skada som märks långt senare. Det högra visar en sjö som länge är klar när tillförseln ökar, och som plötsligt blir grumlig vid en gräns."
  },
  'h2-c1': {
    "standard": "Mängden ändras inte om tillförsel och bortförsel är lika stora. Annars ökar eller minskar den.",
    "enkel": "Lika mycket in som ut: samma mängd. Mer in: mer. Mer ut: mindre.",
    "alt": "Tre rutor. Balans: lika stor tillförsel och bortförsel ger oförändrad mängd. Ökning: större tillförsel ger ökande mängd. Minskning: större bortförsel ger minskande mängd."
  },
  'h2-c2': {
    "standard": "Koldioxid går hela tiden åt båda hållen. När halten i luften ökar löser sig mer, tills lika mycket åter går åt båda hållen.",
    "enkel": "I steg 1 och 3 går lika mycket ner som upp. I steg 2 går mer ner i havet.",
    "alt": "Tre bilder av luft över hav. 1: lika mycket koldioxid löser sig som går upp. 2: mer koldioxid i luften, mer löser sig än går upp. 3: ny jämvikt med mer koldioxid i både luft och vatten."
  },
  'h2-c3': {
    "standard": "Så länge det finns kalk i marken neutraliseras de sura ämnena. När kalken är förbrukad blir vattnet surare.",
    "enkel": "Till vänster skyddar kalken. Till höger är kalken slut, och vattnet blir surt.",
    "alt": "Två genomskärningar av mark med regn. Till vänster finns kalk som neutraliserar sura ämnen, och pH i vattendraget är oförändrat. Till höger är kalken förbrukad och pH sjunker."
  },
  'h2-c4': {
    "standard": "Ett ämnes egenskaper avgör hur det sprids och var det hamnar. PCB är både fettlösligt och svårnedbrytbart.",
    "enkel": "Fyra egenskaper och vad de gör med ämnet i naturen.",
    "alt": "Lista med fyra egenskaper: vattenlösliga ämnen följer med vatten, fettlösliga lagras i fett, flyktiga sprids med luften och mycket små partiklar svävar länge och kan andas in. PCB är fettlösligt och svårnedbrytbart."
  },
  'h3-a1': {
    "standard": "Vattnet avdunstar, kondenserar till moln och faller som nederbörd. Som ytvatten och grundvatten rinner det tillbaka till havet.",
    "enkel": "Följ siffrorna. Vattnet går från havet upp i luften, ner som regn och tillbaka till havet.",
    "alt": "Vattnets kretslopp i sex steg: vatten avdunstar från havet och kondenserar till ett moln, vinden för molnet in över land, nederbörd faller över fjället, ytvatten rinner i bäck, sjö och å, grundvatten rör sig långsamt i marken och vattnet rinner tillbaka till havet."
  },
  'h3-a2': {
    "standard": "Molekylerna har olika fart. En molekyl i ytan som får en tillräckligt hård knuff slits loss och blir gas.",
    "enkel": "Den snabba molekylen har fått en knuff och flyger ut i luften.",
    "alt": "Vattenmolekyler i en vätska med olika långa fartlinjer. En molekyl i ytan har fått en knuff och lämnar vätskan. Ovanför finns några glesa molekyler som gas."
  },
  'h3-a3': {
    "standard": "Lika många molekyler i samma volym. När lätta vattenmolekyler ersätter kväve och syre blir luften lättare.",
    "enkel": "Lika många molekyler i båda. Vattenmolekylerna väger minst, så den fuktiga luften är lättare.",
    "alt": "Två rutor med tio molekyler var. Torr luft har kväve- och syremolekyler. Fuktig luft har två vattenmolekyler i stället för en kvävemolekyl och en syremolekyl. Vatten väger 18 u, kväve 28 u och syre 32 u."
  },
  'h3-a4': {
    "standard": "I is ordnar sig molekylerna i ett mönster med hålrum. Samma mängd vatten tar därför större plats som is.",
    "enkel": "Isen har mer tomrum mellan molekylerna. Därför är is lättare än vatten.",
    "alt": "Till vänster vattenmolekyler tätt och oordnat i flytande vatten. Till höger vattenmolekyler i ett sexkantigt mönster med hålrum i is."
  },
  'h3-b1': {
    "standard": "Kolet finns i kollager. Mellan de övre lagren flyttar kolet på år och årtionden, till och från berggrunden på miljontals år.",
    "enkel": "Här finns kolet. Överst det som flyttar fort, underst det som ligger stilla länge.",
    "alt": "Två grupper av kollager. Det korta kretsloppet: luften, haven, det levande och marken. Det långa kretsloppet: kalksten och fossila bränslen."
  },
  'h3-b2': {
    "standard": "I det korta kretsloppet går kolet mellan luften och det levande genom fotosyntes, cellandning och nedbrytning.",
    "enkel": "Växterna tar upp kolet. Djur och nedbrytare släpper ut det igen.",
    "alt": "En sluten cirkel där kol går från atmosfären till växter genom fotosyntes, vidare till djur genom näringskedjan, och tillbaka till atmosfären genom cellandning och nedbrytning.",
    "beslut": "ordern: beskrivningen som i k1-a10; Joachim 2026-12-10: en anpassad kopia av k1-a10 (h3-b2.svg) utan den streckade pilen, så beskrivningen utan meningen om den"
  },
  'h3-b3': {
    "standard": "På naturlig väg flyttar kolet till och från berggrunden på miljontals år. Förbränningen tar en genväg på några årtionden.",
    "enkel": "Steg 1–3 tar miljontals år. Steg 4, när vi eldar fossila bränslen, går på några årtionden.",
    "alt": "Det långa kretsloppet i fyra steg: döda rester begravs, fossila bränslen och kalksten bildas under miljontals år, vulkaner och vittring för långsamt tillbaka kolet, och förbränning släpper ut kolet i luften på några årtionden."
  },
  'h3-b4': {
    "standard": "Förbränningen av fossila bränslen ger ett tillskott som växter och hav inte hinner ta upp. Därför ökar halten.",
    "enkel": "Det kommer in mer koldioxid än det går ut. Därför blir det mer och mer.",
    "alt": "Tillförsel och bortförsel av koldioxid i luften. Tillförseln är cellandning, nedbrytning, förbränning av biomassa och förbränning av fossila bränslen. Bortförseln är fotosyntes och upptag i haven. Tillförseln är större, så mängden ökar."
  },
  'h3-c1': {
    "standard": "Bakterierna i rotknölarna omvandlar luftens kvävgas till ammonium som växten kan använda. Växten ger bakterierna socker.",
    "enkel": "Bakterierna ger växten kväve, och växten ger bakterierna socker. De hjälper varandra.",
    "alt": "En klöverväxt med knölar på rötterna. I en förstorad knöl finns bakterier. Kvävgas från luften går in i knölen, kväve går till växten och socker går till bakterierna."
  },
  'h3-c2': {
    "standard": "Bakterier står för de viktigaste stegen: kvävefixering, nitrifikation och denitrifikation. Nitrat kan också sköljas ut med vattnet.",
    "enkel": "Följ siffrorna. Kvävet går från luften via bakterierna till växter och djur, och tillbaka till luften.",
    "alt": "Kvävets kretslopp i sex steg: kvävefixering, växter tar upp ammonium och nitrat, djur äter växter, nedbrytare bildar ammonium, nitrifikation ger nitrat och denitrifikation ger kvävgas. En tunnare gren visar nitrat som sköljs ut till havet."
  },
  'h3-c3': {
    "standard": "När mer kväve tillförs än skörden och denitrifikationen för bort, läcker överskottet ut med vattnet.",
    "enkel": "Det kommer in mer kväve än det går ut. Resten läcker ut i vattnet.",
    "alt": "Tillförsel och bortförsel av kväve i en åker. Tillförsel: kvävefixering, konstgödsel, gödsel och nederbörd. Bortförsel: skörd, denitrifikation och läckage. Tillförseln är större, och överskottet läcker ut."
  },
  'h3-d1': {
    "standard": "Fosfat från berget kan gå många varv mellan marken och det levande.",
    "enkel": "Följ siffrorna. Fosforn går från berget till växter och djur och tillbaka till marken.",
    "alt": "Fosforns korta varv på land: berget vittrar och fosfat frigörs, växter tar upp fosfat, djur äter växter, nedbrytare frigör fosfat och nya växter tar upp den igen."
  },
  'h3-d2': {
    "standard": "Nitrat sköljs lätt ut med vattnet. Fosfat binds till jordpartiklar och flyttar mest när själva jorden spolas bort.",
    "enkel": "Nitratet åker med vattnet ner. Fosfaten sitter fast på jorden.",
    "alt": "Två genomskärningar av mark. Till vänster följer nitrat med regnvattnet ner genom marken. Till höger sitter fosfat fast på lerpartiklar och följer bara med när jorden spolas bort."
  },
  'h3-d3': {
    "standard": "Fosfor som når havet kan bli sediment och berg. Det tar miljontals år innan den kommer upp och vittrar igen.",
    "enkel": "Steg 2 till 4 tar miljontals år. Fosforn kan inte ta vägen genom luften.",
    "alt": "Fosforns långa väg i fyra steg: fosfor når havet, sjunker till botten som sediment, sedimenten blir berg under miljontals år och berget lyfts upp och vittrar. Ingen pil går genom luften."
  },
  'h3-d4': {
    "standard": "Människan har gjort fosforns kretslopp till en enkelriktad väg. Slam och urin kan föra en del av fosforn tillbaka till åkrarna.",
    "enkel": "Siffrorna visar vägen till havet. Den tunnare bågen visar vägen tillbaka.",
    "alt": "Fosforns väg i sex steg: gruva, konstgödsel, åker, mat, avlopp och sjöar och hav. En tunnare båge går från avloppet tillbaka till åkern med slam och urin."
  },
  // Hållbar utveckling 4 Miljöproblem (arbetsordern Kap4-D4-A-F, 2026-12-22): verktyg/bilder-svg-miljoproblem.js. Värmestrålningen
  // i h4-a1 och h4-a2 är karminröd (Joachim 2026-12-22, KOMPONENTER 9.4).
  'h4-a1': {
    "standard": "Jordytan får energi både från solen och från atmosfärens återstrålning. I energibalans går lika mycket energi ut i rymden som kommer in.",
    "enkel": "Den gula pilen är solljus. De vågiga pilarna är värmestrålning från marken och från luften.",
    "alt": "Jordens energibalans. Solstrålning når marken, och en del reflekteras av ett moln ut i rymden. Marken sänder ut värmestrålning som tas upp av växthusgaserna i atmosfären. Atmosfären strålar en del tillbaka mot marken och en del ut i rymden."
  },
  'h4-a2': {
    "standard": "Fler växthusgaser gör att mindre värmestrålning når ut i rymden. Jorden blir varmare tills en ny balans uppstår.",
    "enkel": "Lika mycket solljus i alla tre. I mitten går mindre ut, och därför blir jorden varmare.",
    "alt": "Tre lägen under varandra med lika mycket solstrålning in. 1: naturlig balans, lika mycket ut som in. 2: fler växthusgaser, mer värmestrålning tillbaka mot marken och mindre ut i rymden. 3: ny balans vid högre temperatur."
  },
  'h4-a3': {
    "standard": "Uppvärmningen leder till en förändring som i sin tur ökar uppvärmningen. Slingan förstärker sig själv.",
    "enkel": "Följ pilarna runt. Varje varv blir det lite varmare.",
    "alt": "Självförstärkning med is som en slinga i fyra steg: mindre snö och is, mer solljus tas upp, högre temperatur och mer is smälter, så att det blir ännu mindre snö och is."
  },
  'h4-a4': {
    "standard": "Med CCS fångas koldioxiden vid kraftvärmeverket och lagras djupt under havsbotten i stället för att släppas ut i luften.",
    "enkel": "Koldioxiden fångas i skorstenen och pumpas ner i berget under havet.",
    "alt": "CCS i fyra steg: koldioxid avskiljs vid ett kraftvärmeverk, leds i rör till havs, pumpas ner och lagras i berggrunden djupt under havsbotten."
  },
  'h4-b1': {
    "standard": "UV-strålningen delar syremolekylen. En fri syreatom och en syremolekyl bildar sedan ozon.",
    "enkel": "Syre med två atomer blir ozon med tre atomer.",
    "alt": "Ozon bildas i två steg. UV-strålning delar en syremolekyl, O₂, i två fria syreatomer. En fri syreatom och en syremolekyl bildar ozon, O₃."
  },
  'h4-b2': {
    "standard": "Freonerna bryts inte ner nära marken. I stratosfären frigör UV-strålningen kloratomer, och samma kloratom bryter ner ozon om och om igen.",
    "enkel": "Freonerna stiger högt upp. Där släpper de klor som förstör ozonet.",
    "alt": "Freoner släpps ut vid marken och stiger under flera år upp till ozonskiktet. Där frigör UV-strålning kloratomer, och samma kloratom bryter ner ozon gång på gång."
  },
  'h4-b3': {
    "standard": "Ozonhålet är inget verkligt hål. Det är ett område över Antarktis där mängden ozon har minskat kraftigt.",
    "enkel": "Över Antarktis finns mindre ozon än runt omkring.",
    "alt": "Jorden sedd från sydpolen med Antarktis i mitten. Ozonet är punkter. Över Antarktis är punkterna glesa: det är ozonhålet. Runt omkring är ozonskiktet tätare."
  },
  'h4-b4': {
    "standard": "Kväveoxider och kolväten från trafik och industrier reagerar i solljus och bildar marknära ozon.",
    "enkel": "Avgaser och solljus ger ozon nära marken. Det är skadligt.",
    "alt": "Marknära ozon i tre steg: kväveoxider och kolväten från trafik och industrier reagerar i solljus och bildar marknära ozon, som skadar människor, grödor och skog."
  },
  'h4-b5': {
    "fordjupning": "Kloratomen förbrukas i det första steget och bildas tillbaka i det andra. Den är en katalysator.",
    "alt": "Klorets slinga i två steg. Överst: en kloratom och en ozonmolekyl bildar klormonoxid och en syremolekyl. Nederst: klormonoxid och en fri syreatom bildar en kloratom och en syremolekyl. Kloratomen kommer tillbaka och kan börja om."
  },
  'h4-c1': {
    "standard": "Mer näring ger fler alger. När de döda algerna bryts ner förbrukas syrgas, och vid botten kan det bli syrebrist.",
    "enkel": "Följ siffrorna från åkern till den döda botten.",
    "alt": "En sjö i genomskärning i fem steg: kväve och fosfor tillförs från åkern, algerna blommar vid ytan, döda alger sjunker, bakterier bryter ner dem och förbrukar syrgas, och vid botten blir det syrebrist och döda bottnar."
  },
  'h4-c2': {
    "standard": "Kantzonen och våtmarken fångar näring innan den når sjöar och hav.",
    "enkel": "Kantzonen och våtmarken stoppar en del av näringen.",
    "alt": "En åker med kantzon, en bäck och en våtmark i tre steg: kantzonen fångar jord, fosfor stannar i våtmarkens sediment och nitrat blir kvävgas som går tillbaka till luften."
  },
  'h4-c3': {
    "standard": "Reningsverket tar bort det mesta av fosforn och en del av kvävet. Slammet blir biogas och rötslam.",
    "enkel": "Vattnet blir renare, men läkemedel finns kvar. Slammet blir biogas och gödsel.",
    "alt": "Avloppsvattnets väg genom reningsverket: vattnet renas med galler och sand, bakterier och kemisk fällning och går ut renat, men läkemedelsrester finns kvar. Slammet rötas utan syre till biogas och rötslam, som ger näring till åkern."
  },
  'h4-c4': {
    "fordjupning": "Skiktet hindrar vattnet från att blandas. Bottenvattnet får syre bara när saltvatten strömmar in från Nordsjön.",
    "alt": "Östersjön i genomskärning. Sötare vatten från älvarna ligger överst och saltare vatten vid botten, med ett skikt emellan. Salt vatten från Nordsjön strömmar in längs botten genom sunden. Syrgas från luften når bara det övre lagret, och vid botten är det syrebrist."
  },
  'h4-d1': {
    "standard": "Metaller lakas ut ur gruvavfallet och kan nå grödorna genom marken och grundvattnet.",
    "enkel": "Metallerna går från gruvan till maten.",
    "alt": "Metaller sprids i tre steg: metaller lakas ut ur gruvavfallet, sprids i marken och grundvattnet och tas upp av grödorna på en åker."
  },
  'h4-d2': {
    "standard": "Varje djur äter många av dem i steget före. Därför ökar halten metylkvicksilver för varje steg.",
    "enkel": "Gäddan har mest kvicksilver, eftersom den har ätit många fiskar.",
    "alt": "En näringskedja från plankton via småfisk och abborre till gädda. Under varje djur visar punkterna halten metylkvicksilver, som ökar för varje steg."
  },
  'h4-d3': {
    "standard": "Radon kan komma in i huset genom grunden, frigöras ur brunnsvattnet och avges från blåbetong.",
    "enkel": "Radonet kommer in genom marken, vattnet och väggarna.",
    "alt": "Ett hus i genomskärning. Radon från uranet i berggrunden kommer in genom sprickor i grunden. Radon frigörs också ur vattnet från brunnen och från väggar av blåbetong."
  },
  'h4-d4': {
    "fordjupning": "Radonet är det enda steget som är en gas, och halveringstiden räcker för att det ska hinna in i ett hus.",
    "alt": "Radonets sönderfallskedja som punkter under varandra: uran-238, halveringstid 4,5 miljarder år; radium-226, 1 600 år; radon-222, 3,8 dygn; radondöttrar som polonium, minuter; bly-206, stabilt."
  },
  'h4-e1': {
    "standard": "Plasten bryts inte ner till enkla ämnen. Den spricker i allt mindre bitar och blir till slut mikroplast.",
    "enkel": "Flaskan går sönder i små bitar, men plasten finns kvar.",
    "alt": "En plastflaska blir mikroplast i tre steg: solljuset gör plasten spröd, vågor och nötning får den att spricka i allt mindre bitar, och till slut blir den mikroplast, mindre än 5 millimeter, som syns i en förstoring."
  },
  'h4-e2': {
    "standard": "Opolära miljögifter samlas på plasten. När djur äter plastbitarna förs gifterna vidare i näringskedjan.",
    "enkel": "Gifterna fastnar på plasten och följer med när djuren äter.",
    "alt": "Miljögifter i tre steg: gifterna samlas på en plastbit i havet, ett djurplankton äter plastbiten och en fisk äter djurplanktonet. På plasten är halten av gifter högre än i vattnet."
  },
  'h4-e3': {
    "standard": "Råvaran avgör inte om plasten bryts ner. PLA bryts ner i en industriell kompost, men inte biobaserad polyeten.",
    "enkel": "Båda kan göras av växter, men bara PLA bryts ner i en kompost.",
    "alt": "Jämförelse av två bioplaster. Biobaserad polyeten av sockerrör bryts ner mycket långsamt både i havet och i en industriell kompost. PLA av majs eller sockerrör bryts ner mycket långsamt i havet men bryts ner i en industriell kompost."
  },
  'h4-e4': {
    "fordjupning": "Mekanisk återvinning gör kedjorna kortare. Kemisk återvinning går tillbaka till monomererna, och pyrolys ger olja och gas.",
    "alt": "Tre sätt att återvinna plast, under varandra. Mekanisk återvinning: sortera, tvätta, smälta och forma; kedjorna blir kortare. Kemisk återvinning: kedjorna bryts till monomerer som blir ny plast. Pyrolys: värme utan syre ger olja och gas, korta kolkedjor."
  },
  'h4-f1': {
    "standard": "I en cirkulär ekonomi används produkterna länge, och materialet blir råvara till nya produkter.",
    "enkel": "Överst blir allt avfall. Nederst går materialet runt igen.",
    "alt": "Linjär och cirkulär ekonomi. Linjär: råvaror, tillverkning, användning och avfall på en rak linje. Cirkulär: tillverkning, användning, reparera och återanvända, materialåtervinning och tillbaka till tillverkningen i en slinga."
  },
  'h4-f2': {
    "standard": "Avfallstrappan visar i vilken ordning avfall ska förebyggas och tas om hand. Det översta steget sparar mest.",
    "enkel": "Börja högst upp. Bäst är att inte göra något avfall alls.",
    "alt": "Avfallstrappan i fem steg uppifrån: förebygga, återanvända, materialåtervinning, energiåtervinning och deponering. Ju högre upp, desto mindre resurser och energi går åt."
  },
  'h4-f3': {
    "standard": "Metallatomerna finns kvar när metallen smälts om. Fibrer och polymerkedjor blir kortare och är svåra att skilja åt.",
    "enkel": "Metall går lätt att återvinna. Papper, plast och kläder är svårare.",
    "alt": "Fyra material med förstoringar: en aluminiumburk med metallatomer, ett papper med korta och långa fibrer, en plastflaska med polymerkedjor och ett klädesplagg med blandade fibrer av bomull och polyester."
  },
  'h4-f4': {
    "standard": "En tygkasse följs från bomullsodlingen till avfallet. Miljöpåverkan från alla steg räknas ihop.",
    "enkel": "En tygkasse följs från bomullsodlingen till avfallet. Miljöpåverkan från alla steg räknas ihop.",
    "alt": "Tygkassens livscykel i fem steg under varandra: bomullsodling, tillverkning, transport, användning och avfall. I varje steg räknas energi, vatten och utsläpp."
  },
  'm5-a1': {
    "standard": "Laddningen är antalet protoner minus antalet elektroner. Kärnan är densamma i atomen och jonen.",
    "enkel": "Natriumjonen har en elektron för lite och kloridjonen en för mycket.",
    "alt": "Skalmodeller av natriumatom och natriumjon samt kloratom och kloridjon med antal protoner och elektroner. Natriumjonen har laddningen plus ett och kloridjonen minus ett."
  },
  'm5-a2': {
    "standard": "Elektronen som natrium lämnar tas upp av klor. Båda jonerna får ädelgasstruktur samtidigt.",
    "enkel": "Följ siffrorna. En elektron flyttar från natrium till klor.",
    "alt": "Tre steg: en natriumatom och en kloratom, natriumatomens valenselektron går över till kloratomen, och kvar blir en natriumjon med samma elektroner som neon och en kloridjon med samma elektroner som argon."
  },
  'm5-a3': {
    "standard": "I huvudgrupperna visar gruppen vilken laddning de vanliga enkla jonerna får.",
    "enkel": "Läs av laddningen ovanför gruppen.",
    "alt": "Periodiska systemet med jonladdningarna plus ett i grupp 1, plus två i grupp 2, plus tre i grupp 13, minus två i grupp 16 och minus ett i grupp 17, med natriumjon, magnesiumjon, aluminiumjon, oxidjon och kloridjon som exempel."
  },
  'm5-a4': {
    "fordjupning": "Natriumjonen är mycket mindre än natriumatomen, eftersom det yttersta skalet försvinner. Kloridjonen är större än kloratomen.",
    "alt": "Natriumatom, natriumjon, kloratom och kloridjon i samma skala. Natriumjonen är mycket mindre än atomen och kloridjonen större än atomen."
  },
  'm5-b1': {
    "standard": "Varje natriumjon omges av sex kloridjoner och tvärtom. Mönstret ger saltkornen raka kanter.",
    "enkel": "Jonerna sitter i ett mönster. Därför ser saltkornen ut som små kuber.",
    "alt": "Till vänster en modell av natriumklorid där natriumjoner och kloridjoner sitter om vartannat i en kub och en natriumjon har sex kloridjoner runt sig. Till höger förstorade saltkorn formade som kuber."
  },
  'm5-b2': {
    "standard": "Jonernas laddningar avgör hur många joner av varje sort saltet innehåller.",
    "enkel": "Plus och minus ska bli noll.",
    "alt": "En kalciumjon med laddningen plus två och två kloridjoner med minus ett ger kalciumklorid. Två natriumjoner med plus ett och en oxidjon med minus två ger natriumoxid. Summan blir noll."
  },
  'm5-b3': {
    "standard": "När ett lager förskjuts hamnar lika laddade joner bredvid varandra, och kristallen spricker.",
    "enkel": "Plus bredvid plus stöter bort varandra. Därför spricker saltet.",
    "alt": "Fyra steg: lager av omväxlande positiva och negativa joner, ett lager förskjuts, joner med samma laddning hamnar bredvid varandra och stöter bort varandra, och kristallen spricker."
  },
  'm5-b4': {
    "standard": "I fast salt sitter jonerna fast. I en saltlösning kan de röra sig, och då leder lösningen ström.",
    "enkel": "Lösningen leder ström, men det fasta saltet gör det inte.",
    "alt": "Två kretsar. I den ena sitter jonerna fast i ett fast salt och lampan lyser inte. I den andra rör sig jonerna i en saltlösning mot elektroderna och lampan lyser."
  },
  'm5-b5': {
    "standard": "Vattenmolekylernas laddade sidor drar loss jonerna och omger dem.",
    "enkel": "Följ siffrorna. Vattnet drar loss en jon i taget.",
    "alt": "Tre steg: vinklade vattenmolekyler vid saltkristallen med syresidan mot natriumjonerna och vätesidan mot kloridjonerna, en jon dras loss, och jonen omges av vattenmolekyler."
  },
  'm5-b6': {
    "fordjupning": "Cesiumjonen är större än natriumjonen, och därför får åtta kloridjoner plats runt den.",
    "alt": "Kristallmönstret i natriumklorid med sex grannar och i cesiumklorid med åtta grannar runt varje jon."
  },
  'm5-c1': {
    "standard": "Atomerna delar på ett elektronpar. Räkna elektronerna i varje atoms yttersta skal.",
    "enkel": "Det gemensamma paret räknas till båda atomerna. Då blir båda skalen fulla.",
    "alt": "Två väteatomer och två kloratomer bildar molekyler genom att dela på ett elektronpar. I molekylerna har varje väteatom två elektroner och varje kloratom åtta i yttersta skalet. Strukturformlerna H–H och Cl–Cl står bredvid."
  },
  'm5-c2': {
    "standard": "Syreatomen delar ett elektronpar med var och en av väteatomerna. Molekylen är vinklad.",
    "enkel": "Syret får åtta elektroner och varje väte två.",
    "alt": "Vinklad skalmodell av en vattenmolekyl där syreatomen har åtta elektroner i yttersta skalet, varav två gemensamma elektronpar med var sin väteatom. Strukturformeln H–O–H står bredvid."
  },
  'm5-c3': {
    "standard": "Syreatomerna delar på två elektronpar, en dubbelbindning.",
    "enkel": "Två elektronpar ger två streck.",
    "alt": "Skalmodell av en syrgasmolekyl där atomerna delar på två elektronpar och båda har åtta elektroner i yttersta skalet. Strukturformeln O=O står bredvid."
  },
  'm5-c4': {
    "standard": "Syret drar hårdare i elektronerna, och den vinklade vattenmolekylen får en negativ och en positiv sida.",
    "enkel": "Vatten har en minussida och en plussida. Vätgas har det inte.",
    "alt": "En vinklad vattenmolekyl med svagt negativ sida vid syret och svagt positiv sida vid vätena, bredvid en vätgasmolekyl med jämnt fördelade elektroner. Vatten är polärt och vätgas opolär."
  },
  'm5-c5': {
    "fordjupning": "De två fria elektronparen trycker ihop bindningarna. Därför är vattenmolekylen vinklad.",
    "alt": "Prickformeln för vatten med två bindande och två fria elektronpar runt syreatomen, och den vinklade molekylen med en vinkel på ungefär 105 grader."
  },
  'm5-d1': {
    "standard": "De fria elektronerna rör sig mellan de positiva metalljonerna och håller ihop dem.",
    "enkel": "Plus i ett mönster, och elektroner som rör sig fritt emellan.",
    "alt": "Positiva metalljoner i ett regelbundet mönster med fria elektroner utspridda mellan dem."
  },
  'm5-d2': {
    "standard": "När tråden kopplas till en strömkälla rör sig de fria elektronerna åt samma håll. Det är ström i metallen.",
    "enkel": "Utan batteri åt alla håll, med batteri åt samma håll.",
    "alt": "Två delar av en metalltråd. Utan strömkälla rör sig de fria elektronerna åt olika håll, med strömkälla åt samma håll medan metalljonerna sitter kvar."
  },
  'm5-d3': {
    "standard": "När lagren glider följer de fria elektronerna med, och metallen håller ihop i sin nya form. Jämför med saltet.",
    "enkel": "Elektronerna flyttar med. Därför spricker inte metallen.",
    "alt": "Fyra steg: lager av positiva metalljoner med fria elektroner emellan, ett lager glider åt sidan, elektronerna fördelar sig mellan jonerna igen, och metallen håller ihop."
  },
  'm5-d4': {
    "standard": "Vilka atomslag som möts avgör bindningen, och bindningen avgör ämnets egenskaper.",
    "enkel": "Tre sorters bindningar och vad de ger.",
    "alt": "Jämförelse av jonbindning i natriumklorid, kovalent bindning i vatten och metallbindning i koppar, med vilka atomslag som ingår och ämnenas egenskaper."
  },
  'm5-d5': {
    "fordjupning": "Varje kolatom är bunden till tre andra. Den fjärde valenselektronen kan röra sig längs lagret.",
    "alt": "Lager av kolatomer i sexkanter i grafit, där en elektron per kolatom kan röra sig längs lagret."
  },
  'm6-a1': {
    "standard": "Pulver A:s lösning leder ström och pulvret förändras inte av värmen. Pulver B smälter och blir brunt.",
    "enkel": "Följ siffrorna. Två test avslöjar vilket pulver som är salt.",
    "alt": "Tre steg: två pulver löses i lika mycket vatten, lösning A får en lampa att lysa men inte lösning B, och när pulvren värms förblir A vitt medan B smälter och blir brunt."
  },
  'm6-a2': {
    "standard": "Labbrapporten följer samma ordning som undersökningen.",
    "enkel": "Sju delar, i den här ordningen.",
    "alt": "Labbrapportens sju delar i ordning: frågeställning, hypotes, material, genomförande, resultat, tolkning och diskussion, med en kort förklaring till varje del."
  },
  'm6-b1': {
    "standard": "I fast form vibrerar partiklarna på sina platser, i flytande form glider de förbi varandra och i gasform rör de sig fritt.",
    "enkel": "Samma partiklar, tre olika sätt att röra sig.",
    "alt": "Tre kärl med partiklar: tätt i ett mönster i fast form, tätt men oordnat i flytande form och långt isär i gasform."
  },
  'm6-b2': {
    "standard": "Att smälta och förånga kräver värme. När ämnet stelnar eller kondenserar avges lika mycket värme.",
    "enkel": "Orden för när ett ämne byter form.",
    "alt": "Fast, flytande och gas med pilar emellan: smälta och stelna, förångas och kondensera, sublimera från fast till gas och direkt från gas till fast som frost."
  },
  'm6-b3': {
    "standard": "Vid avdunstning lämnar molekyler ytan. Vid kokning bildas gasbubblor i hela vätskan.",
    "enkel": "Avdunstning från ytan, kokning i hela vätskan.",
    "alt": "Till vänster lämnar enstaka molekyler en vattenyta. Till höger bildas gasbubblor i hela det kokande vattnet."
  },
  'm6-b4': {
    "standard": "Samma tre temperaturer på de tre skalorna. Kelvinskalan börjar vid absoluta nollpunkten.",
    "enkel": "Tre skalor, samma temperaturer.",
    "alt": "Tre termometrar för Celsius, kelvin och Fahrenheit med vattnets kokpunkt, vattnets fryspunkt och absoluta nollpunkten markerade på alla tre."
  },
  'm6-b5': {
    "fordjupning": "Medan isen smälter och vattnet kokar står temperaturen still. Värmen går åt till att flytta isär molekylerna.",
    "alt": "Uppvärmningskurva för vatten där temperaturen står still vid 0 °C medan isen smälter och vid 100 °C medan vattnet kokar."
  },
  'm6-c1': {
    "standard": "Ämnen av molekyler har ofta låg smältpunkt. Salter och de flesta metaller har hög.",
    "enkel": "Ju hårdare partiklarna hålls ihop, desto högre smältpunkt.",
    "alt": "En temperaturskala med smältpunkterna för syre, kvicksilver, vatten, natriumklorid och järn, och vilken sorts ämne varje är."
  },
  'm6-c2': {
    "standard": "Lika stor volym, olika massa. Densiteten är massan för varje kubikcentimeter.",
    "enkel": "Alla kuberna är lika stora, men guldet har nästan 20 gånger större massa än vattnet.",
    "alt": "Fem kuber på en kubikcentimeter var, av vatten, aluminium, järn, bly och guld, med massorna 1, 2,7, 7,9, 11,3 och 19,3 gram."
  },
  'm6-c3': {
    "standard": "Vattenytan stiger lika mycket som bitens volym.",
    "enkel": "Följ siffrorna. Skillnaden är bitens volym.",
    "alt": "Fyra steg: ett mätglas med vatten till 50 kubikcentimeter, en metallbit sänks ner, vattnet står vid 60, och bitens volym är 10 kubikcentimeter."
  },
  'm6-c4': {
    "standard": "Det som har lägre densitet än vattnet flyter. Det som har högre sjunker.",
    "enkel": "Kork, olja och is flyter. Järn sjunker.",
    "alt": "En bägare med vatten och olja överst, där en korkbit och en isbit flyter och en järnspik ligger på botten, med densiteten för varje ämne."
  },
  'm6-c5': {
    "standard": "I is sitter molekylerna i ett glest mönster. Samma massa tar större plats, och isen flyter.",
    "enkel": "Isen har mer tomrum än vattnet.",
    "alt": "Vattenmolekyler i is i ett öppet sexkantigt mönster med tomrum, bredvid tätare och oordnade vattenmolekyler i flytande vatten."
  },
  'm6-c6': {
    "fordjupning": "Den svagt positiva väteatomen dras till den svagt negativa syreatomen i nästa molekyl. Det är en vätebindning.",
    "alt": "Fyra vattenmolekyler där väteatomen i en molekyl är bunden med en streckad vätebindning till syreatomen i nästa."
  },
  'm6-d1': {
    "standard": "Järn, kobolt och nickel dras till en magnet, och stål som mest är järn. De flesta andra metaller gör det inte.",
    "enkel": "Fyra fastnar, fyra fastnar inte.",
    "alt": "En magnet med järn, kobolt, nickel och stål som dras till den, och aluminium, koppar, silver och guld som inte gör det."
  },
  'm6-d2': {
    "standard": "Magneten drar ut järnet ur blandningen. Svavlet blir kvar.",
    "enkel": "Följ siffrorna. Magneten sorterar.",
    "alt": "Tre steg: en blandning av grå järnfilspån och gult svavelpulver, en magnet förs över, och järnet fastnar på magneten medan svavlet ligger kvar."
  },
  'm6-d3': {
    "standard": "Tre färglösa gaser avslöjas av tre olika prov.",
    "enkel": "Kalkvatten, glödande sticka och knallgasprov.",
    "alt": "Tre provrör: koldioxid gör kalkvatten grumligt, en glödande trästicka flammar upp i syrgas, och vätgas ger en liten smäll när en tändsticka hålls vid mynningen."
  },
  'm7-a1': {
    "standard": "Ett rent ämne är ett grundämne eller en kemisk förening. I en blandning finns flera ämnen som inte är bundna till varandra.",
    "enkel": "Ett ämne, ett ämne, två ämnen.",
    "alt": "Tre rutor: ett grundämne med bara en sorts atomer, en kemisk förening med likadana vattenmolekyler, och en blandning med två sorters partiklar."
  },
  'm7-a2': {
    "standard": "Rena ämnen är grundämnen eller kemiska föreningar. Blandningar är homogena eller heterogena.",
    "enkel": "Två sorters rena ämnen och två sorters blandningar.",
    "alt": "Indelning av ämnen: rena ämnen delas in i grundämnen och kemiska föreningar, blandningar i homogena och heterogena, med exempel på varje."
  },
  'm7-a3': {
    "standard": "De större tennatomerna hindrar lagren från att glida. Därför är brons hårdare än koppar.",
    "enkel": "I brons fastnar lagren. Därför är brons hårdare.",
    "alt": "Till vänster koppar, där lager av lika stora metalljoner kan glida. Till höger brons, där större tennatomer hindrar lagren från att glida."
  },
  'm7-b1': {
    "standard": "Sockermolekylerna lossnar och sprids ut mellan vattenmolekylerna. Sockret syns inte, men det finns kvar.",
    "enkel": "Följ siffrorna. Sockret försvinner inte, det sprids ut.",
    "alt": "Tre steg: en sockerbit i vatten, sockermolekyler lossnar och sprids ut mellan vattenmolekylerna, och till slut är sockret jämnt fördelat i hela glaset."
  },
  'm7-b2': {
    "standard": "En mättad lösning kan inte lösa mer. Det som läggs i efter det blir liggande på botten.",
    "enkel": "Den mättade lösningen är full.",
    "alt": "Två bägare med saltlösning: en omättad som kan lösa mer salt och en mättad med olöst salt på botten."
  },
  'm7-b3': {
    "standard": "Polära ämnen löser sig i vatten. Opolära ämnen, som olja, löser sig i opolära lösningsmedel som lacknafta.",
    "enkel": "Lika löser lika.",
    "alt": "Tre bägare: socker löst i vatten, olja som ligger i ett eget lager på vatten, och olja löst i lacknafta."
  },
  'm7-b4': {
    "fordjupning": "Kaliumnitratets löslighet stiger brant med temperaturen. Koksaltets ändras nästan inte.",
    "alt": "Löslighetskurvor för koksalt och kaliumnitrat från 0 till 100 grader. Koksaltets kurva är nästan vågrät kring 36–39 gram, kaliumnitratets stiger från 13 till 246 gram."
  },
  'm7-c1': {
    "standard": "Sanden sjunker fort och leran långsamt. Att partiklarna sjunker kallas sedimentation.",
    "enkel": "Följ siffrorna. Tunga korn sjunker först.",
    "alt": "Tre steg med en flaska lerigt vatten: först grumligt överallt, sedan sand på botten och fortfarande grumligt, och till sist ett lerlager ovanpå sanden och klart vatten."
  },
  'm7-c2': {
    "standard": "I en lösning är ämnet utspritt som enskilda molekyler. I en suspension finns fasta korn och i en emulsion droppar.",
    "enkel": "Molekyler, korn eller droppar.",
    "alt": "Tre bägare: en klar lösning med enskilda molekyler, en grumlig suspension med små fasta korn och en grumlig emulsion med små oljedroppar."
  },
  'm7-c3': {
    "standard": "Den fettvänliga delen sticker in i oljedroppen och den vattenvänliga delen pekar ut mot vattnet.",
    "enkel": "Emulgeringsmedlet bildar ett skal runt droppen.",
    "alt": "En oljedroppe i vatten omgiven av emulgeringsmedlets molekyler, med den fettvänliga svansen in i droppen och det vattenvänliga huvudet ut mot vattnet."
  },
  'm7-c4': {
    "standard": "Diskmedlet lossar fettet i små droppar som kan sköljas bort med vatten.",
    "enkel": "Följ siffrorna. Diskmedlet bygger en bro mellan fett och vatten.",
    "alt": "Fyra steg: fett på en tallrik, diskmedlets molekyler fastnar i fettet, fettet lossnar som en droppe omgiven av diskmedel, och droppen sköljs bort."
  },
  'm8-a1': {
    "standard": "Korn som är större än porerna stannar i filtret. Vattnet och det som är löst i det går igenom.",
    "enkel": "Lerkornen är för stora för porerna.",
    "alt": "En tratt med filterpapper där lera stannar i filtret och klart filtrat rinner ner i en bägare. En förstorad ruta visar vattenmolekyler och joner som passerar en por och ett lerkorn som stannar."
  },
  'm8-a2': {
    "standard": "Kornen sjunker och bildar ett sediment. Sedan hälls vätskan av försiktigt.",
    "enkel": "Följ siffrorna. Först sjunker kornen, sedan häller man av.",
    "alt": "Tre steg: en grumlig suspension, kornen har sjunkit till botten och vattnet är klart, och vattnet hälls försiktigt över i en annan bägare medan sedimentet stannar."
  },
  'm8-a3': {
    "standard": "Det som har högst densitet pressas ut mot provrörets botten. Plasman lägger sig överst.",
    "enkel": "Efter centrifugeringen ligger blodkropparna i botten.",
    "alt": "En centrifug sedd ovanifrån med provrör som snurrar, och ett blodprov före och efter centrifugering, med röda blodkroppar i botten och gul plasma överst."
  },
  'm8-b1': {
    "standard": "Vattnet förångas och försvinner. Saltet blir kvar i skålen.",
    "enkel": "Följ siffrorna. Vattnet går upp i luften, saltet stannar.",
    "alt": "Tre steg: en skål med saltlösning över en låga, vattnet förångas, och vita saltkristaller ligger kvar i den torra skålen."
  },
  'm8-b2': {
    "standard": "Ångan kondenserar i kylaren och samlas upp som destillat. Saltet blir kvar i kolven.",
    "enkel": "Följ siffrorna. Vattnet kokar, kyls och blir vatten igen.",
    "alt": "En destillationsuppställning i fem steg: saltvatten värms i en kolv, ångan stiger förbi en termometer, kondenserar i en kylare med kallt vatten runt, droppar ner i en bägare, och saltet blir kvar i kolven."
  },
  'm8-b3': {
    "standard": "Båda metoderna förångar vätskan. Skillnaden är vad som tas tillvara.",
    "enkel": "Indunstning: ämnet. Destillation: vätskan.",
    "alt": "Jämförelse av indunstning, där det lösta ämnet tas tillvara, och destillation, där vätskan tas tillvara."
  },
  'm8-c1': {
    "standard": "Färgämnena följer med vattnet olika långt. Den svarta färgen var en blandning.",
    "enkel": "Följ siffrorna. Svart blir gult, rött och blått.",
    "alt": "Tre steg: en svart tuschprick på en pappersremsa i vatten, vattnet sugs upp förbi pricken, och färdiga fläckar i gult, rött och blått på olika höjd."
  },
  'm8-c2': {
    "standard": "Färgämnet löser sig bättre i den opolära vätskan och flyttar dit. Lagren tappas ut var för sig.",
    "enkel": "Följ siffrorna. Den blå färgen byter vätska.",
    "alt": "Fyra steg med en separertratt: en färglös opolär vätska över blått vatten, tratten skakas, den opolära vätskan har blivit blå och vattnet nästan färglöst, och vattnet tappas ut genom kranen."
  },
  'm8-c3': {
    "standard": "Gaskromatografin skiljer ämnena åt, masspektrometern känner igen dem.",
    "enkel": "Först sorteras ämnena, sedan känns de igen.",
    "alt": "Ett prov förångas och går genom ett långt rör, där ämnena kommer ut vid olika tider. Varje ämne slås sönder i en masspektrometer och ger ett eget mönster av staplar, som ett fingeravtryck."
  },
  'm8-d1': {
    "standard": "Vid flockning klumpar små olösta korn ihop sig. Vid fällning bildas ett nytt fast ämne genom en reaktion.",
    "enkel": "Flockning: korn klumpar ihop sig. Fällning: ett nytt ämne bildas.",
    "alt": "Till vänster flockning, där små lerkorn klumpar ihop sig till en flock. Till höger fällning, där lösta joner reagerar med ett tillsatt ämne och bildar små fasta korn av ett nytt ämne."
  },
  'm8-d2': {
    "standard": "Vattenverket använder flera separationsmetoder efter varandra och desinficerar sedan vattnet.",
    "enkel": "Från sjön till kranen i fem steg.",
    "alt": "Ett vattenverk i fem steg från sjö till kran: galler, flockningsmedel, sedimentationsbassäng, sandfilter och desinfektion."
  },
  'm8-d3': {
    "standard": "Reningsverket renar avloppsvattnet mekaniskt, biologiskt och kemiskt innan det släpps ut.",
    "enkel": "Från avloppet till sjön i flera steg.",
    "alt": "Ett reningsverk i fem steg från avlopp till sjö: galler, sedimentation av sand och slam, biologisk rening med bakterier, fällning av fosfat och renat vatten ut."
  },
  'm8-d4': {
    "standard": "Varje separationsmetod bygger på en egenskap som skiljer ämnena åt.",
    "enkel": "Välj metod efter egenskap.",
    "alt": "Fem egenskaper och de separationsmetoder som bygger på dem: kornstorlek och filtrering, densitet och sedimentation, dekantering och centrifugering, löslighet och extraktion och kromatografi, kokpunkt och indunstning och destillation, magnetism och magnet."
  },
  'm8-d5': {
    "standard": "Tre egenskaper, tre metoder efter varandra: magnetism, kornstorlek och kokpunkt.",
    "enkel": "Följ siffrorna. Järnet, sanden och saltet tas ut ett i taget.",
    "alt": "Tre steg: en magnet drar ut järnfilspånen, en filtrering fångar sanden, och indunstning av filtratet ger saltet."
  },
  // Organisk kemi D1 Kolatomen (arbetsordern Kap2-D1-A-C, 2026-12-16): figurerna k1-a1 … k1-a9 med bildtexterna och
  // beskrivningarna från de gamla avsnittssidorna (2026-09), oförändrade utom A6 Standard (”massan”, inte ”vikten”) och den
  // nya A2. Ingen ”Titta efter” (Joachim 2026-12-16). k1-a10 används inte längre i Kolatomen.
  'k1-a1': {
    "standard": "Gränsen mellan organiskt och oorganiskt följer inte molekylernas byggnad, utan kemins historiska indelning.",
    "enkel": "Alla ämnena på bilden innehåller kol. Ändå räknas bara de till vänster som organiska.",
    "alt": "Två grupper av molekyler. Till vänster metan, etanol, socker och fett, märkta organiska ämnen. Till höger koldioxid och karbonat, märkta oorganiska. Under båda står att alla innehåller kol."
  },
  'k1-a2': {
    "standard": "Samma molekyl kan skrivas på tre sätt. Summaformeln räknar atomerna, strukturformeln visar alla bindningar och den kondenserade formeln är en kortform.",
    "enkel": "Tre sätt att skriva samma molekyl, propan.",
    "alt": "Propan skriven på tre sätt: summaformeln C₃H₈, en strukturformel där tre kolatomer i rad binder åtta väteatomer, och den kondenserade formeln CH₃CH₂CH₃.",
    "beslut": "ny bild (arbetsordern Kap2-D1-A-C): ersätter ”Metan skriven på tre sätt”, som upprepade Materia m3-c2"
  },
  'k1-a3': {
    "standard": "Ett dubbelstreck räknas som två bindningar och ett trippelstreck som tre. Summan blir alltid fyra.",
    "enkel": "Samma två kolatomer, tre sorters bindning. Kolatomen har alltid fyra bindningar — men de kan fördelas olika.",
    "alt": "Tre molekyler med två kolatomer vardera. I den första sitter kolatomerna ihop med ett streck och bär tre väteatomer var, i den andra med två streck och två väteatomer var, i den tredje med tre streck och en väteatom var. Vid varje molekyl står en uträkning som ger fyra."
  },
  'k1-a4': {
    "standard": "Samma antal kolatomer kan kopplas samman som kedja, gren eller ring, och ger då ämnen med olika egenskaper.",
    "enkel": "Alla tre strukturerna har sex kolatomer. Ändå är det olika ämnen.",
    "alt": "Tre strukturer av sex kolatomer vardera: en rak kedja, en grenad kedja och en ring. Över dem står att det är sex kolatomer i alla tre."
  },
  'k1-a5': {
    "standard": "I diamant går bindningarna åt alla håll. I grafit är de starka inom skiktet men svaga mellan skikten.",
    "enkel": "Samma sorts atomer, två helt olika mönster. Det är mönstret som gör diamanten hård och grafiten mjuk.",
    "alt": "Till vänster diamantens nätverk där varje kolatom binder åt fyra håll. Till höger grafitens skikt av sexkantiga ringar med prickade linjer mellan skikten som visar svaga krafter."
  },
  'k1-a6': {
    "standard": "Porerna ger aktivt kol en mycket stor yta i förhållande till massan, och det är på ytan ämnena fastnar.",
    "enkel": "Aktivt kol är fullt av små hålrum. Ämnen som passerar fastnar på ytan inne i hålrummen.",
    "alt": "Ett stycke träkol i genomskärning, fullt av porer och kanaler. I några av porerna ligger små röda partiklar.",
    "beslut": "arbetsordern Kap2-D1-A-C: bildtext Standard ”i förhållande till massan” (tidigare ”vikten”); AI-bild"
  },
  'k1-a7': {
    "standard": "Fullerenens bur, nanorörets cylinder och grafenets enda skikt är tre sätt att ordna sexkantiga nät av kolatomer.",
    "enkel": "Tre former av rent kol som upptäckts sent. Alla består bara av kolatomer.",
    "alt": "Tre former av kol. En klotformad bur av fem- och sexkanter märkt C₆₀, ett rör av sexkantigt nät, och ett plant ark av sexkanter märkt ett atomlager tjockt."
  },
  'k1-a8': {
    "standard": "Vid fotosyntesen förs kolatomerna från luftens koldioxid in i glukosen.",
    "enkel": "Följ de sex prickarna. Kolet i växten kommer från luften, inte från jorden.",
    "alt": "En växt med blad, stjälk och rötter i marken. Sex mörka prickar följer en väg från koldioxid i luften, in genom ett blad, till en glukosmolekyl i stjälken. Tunnare pilar visar vatten upp från marken, ljus in uppifrån och syrgas ut."
  },
  'k1-a9': {
    "standard": "Cellandningen frigör den energi som lagrades vid fotosyntesen, och kolatomerna återgår till koldioxid.",
    "enkel": "Vid cellandningen hamnar kolatomerna från sockret i koldioxid igen.",
    "alt": "En cell som tar in glukos och syrgas. Ut går koldioxid, vatten och energi. Sex kolatomer följs från glukosen till koldioxiden."
  },
  // Organisk kemi D2 Kolväten (arbetsordern Kap2-D2-A-D, 2026-12-18): figurerna k2-b1 … k2-d3 med bildtexterna och
  // beskrivningarna från de gamla avsnittssidorna (2026-09), med ändringarna i källfilernas markörer: molekylformel →
  // summaformel (B2, B3, B4, C1, C2), B7 fast från sjutton kolatomer. Ingen ”Titta efter” (som i Kolatomen). B4 Standard
  // har samma bildtext som Enkel (källfil A v3, Joachims granskning 2026-12-18): den gamla upprepade stycket ovanför.
  'k2-b1': {
    "standard": "Kolatomerna i ändarna binder till en granne och bär tre väteatomer. De i mitten binder åt två håll och bär två.",
    "enkel": "Kolatomerna bildar stommen. Väteatomerna fyller ut de bindningar som blir över.",
    "alt": "Metan och butan ritade som strukturformler. Kolatomerna och bindningarna mellan dem är markerade i grönt som en stomme, väteatomerna i grått runt omkring. Vid varje kolatom i butan står hur många väteatomer den bär."
  },
  'k2-b2': {
    "standard": "Skillnaden mellan två grannar i alkanserien är alltid CH₂.",
    "enkel": "För varje steg i serien kommer en kolatom och två väteatomer till.",
    "alt": "Fyra molekyler under varandra som en trappa: metan, etan, propan och butan. I varje rad är den tillkomna kolatomen med sina två väteatomer markerad i grönt. Till höger står summaformlerna."
  },
  'k2-b3': {
    "standard": "Summaformeln räknar atomerna, strukturformeln visar bindningarna och modellen visar formen.",
    "enkel": "Samma fyra ämnen visade på fyra sätt. Varje kolumn berättar något de andra inte gör.",
    "alt": "En tabell med fyra rader för metan, etan, propan och butan. Kolumnerna visar namn, summaformel, strukturformel med streck, och molekylmodell med kulor."
  },
  'k2-b4': {
    "standard": "Fyra steg från namnet till den färdiga strukturformeln.",
    "enkel": "Fyra steg från namnet till den färdiga strukturformeln.",
    "alt": "Fyra numrerade steg för att rita butans strukturformel: först fyra kolatomer, sedan bindningarna, sedan väteatomerna, sist summaformeln C₄H₁₀."
  },
  'k2-b5': {
    "standard": "I syrefritt bottenslam bryts dött växtmaterial ner så att metan bildas.",
    "enkel": "Bubblorna som stiger ur ett kärr innehåller ofta metan.",
    "alt": "Ett kärr i genomskärning. Ur det mörka bottenslammet stiger små bubblor i strängar upp genom vattnet och spricker vid ytan. Vass växer upp genom vattnet."
  },
  'k2-b6': {
    "standard": "Under tryck är butan flytande. När ventilen öppnas strömmar gas ut, och ny vätska förångas för att ersätta den.",
    "enkel": "Inne i tändaren är butanen vätska. Det är därför så mycket bränsle får plats.",
    "alt": "En genomskinlig tändare i genomskärning. Nedre delen är fylld med flytande butan, övre delen med gas. Små pilar vid vätskeytan visar att vätska förångas, och en pil upptill visar gas som strömmar ut genom ventilen."
  },
  'k2-b7': {
    "standard": "Kokpunkten stiger regelbundet med kedjelängden, och det är därför de kortaste alkanerna är gaser medan de längre är vätskor eller fasta ämnen.",
    "enkel": "Ju längre kolkedjan är, desto högre kokpunkt. Den streckade linjen är rumstemperatur.",
    "alt": "En kurva som visar kokpunkten för de tio första alkanerna. Kokpunkten stiger stadigt från metan vid minus 162 grader till dekan vid 174 grader. En streckad linje vid 20 grader markerar rumstemperatur. Under axeln visar färgfält att de fyra första är gaser och de följande vätskor, och längst till höger att alkaner med sjutton kolatomer eller fler är fasta."
  },
  'k2-c1': {
    "standard": "n-butan och isobutan har samma summaformel men olika strukturformel. De är isomerer.",
    "enkel": "Samma fyra kolatomer och samma tio väteatomer — men två olika ämnen.",
    "alt": "Två strukturformler. Till vänster butan som en rak kedja av fyra kolatomer, till höger som en grenad kedja där den fjärde kolatomen sitter som en gren på mitten. Under båda står summaformeln C₄H₁₀."
  },
  'k2-c2': {
    "standard": "Varje extra bindning mellan kolatomerna tar en bindning som annars hade gått till väte.",
    "enkel": "Samma två kolatomer i alla tre. Ju fler streck mellan dem, desto färre väteatomer får plats.",
    "alt": "Tre molekyler med två kolatomer vardera. Etan har ett streck mellan kolatomerna och tre väteatomer på var, eten har två streck och två väteatomer, etyn har tre streck och en väteatom. Under varje molekyl står namnet och summaformeln."
  },
  'k2-c3': {
    "standard": "Ändelsen visar bindningen, och formeln visar hur många väteatomer som ryms.",
    "enkel": "Tre serier kolväten. Det enda som skiljer dem är bindningen mellan kolatomerna.",
    "alt": "En tabell med tre rader för alkaner, alkener och alkyner. Kolumnerna visar namnändelse, bindningen mellan kolatomerna ritad som ett, två eller tre streck, den allmänna formeln, och ett exempel med två kolatomer."
  },
  'k2-d1': {
    "standard": "Monomererna är byggstenarna, och den långa kedjan de bildar är polymeren.",
    "enkel": "Många likadana små delar kopplas samman till en enda lång molekyl.",
    "alt": "Överst fem likadana fristående enheter med lediga bindningar åt sidorna, märkta monomerer. Under dem samma fem enheter sammankopplade till en kedja som fortsätter åt höger, märkt polymer."
  },
  'k2-d2': {
    "standard": "Den bindning som ingick i dubbelbindningen används nu till att koppla samman molekylerna.",
    "enkel": "Följ de gröna strecken. De försvinner inte — de flyttar och binder ihop molekylerna.",
    "alt": "Överst tre etenmolekyler, var och en med en dubbelbindning där det ena strecket är grönt. Under dem samma tre molekyler sammankopplade till en kedja, där de gröna strecken nu sitter mellan molekylerna i stället för inom dem."
  },
  'k2-d3': {
    "standard": "Olika monomerer ger polymerer med olika egenskaper och olika användningsområden.",
    "enkel": "Fyra vanliga plaster. Det är monomeren som avgör vad plasten blir.",
    "alt": "En tabell med fyra plaster. För varje plast står förkortningen, vilken monomer den tillverkas av, och vad den används till. PVC-raden är markerad och innehåller även klor."
  },
  // Organisk kemi D3 Fossila bränslen (arbetsordern Kap2-D3-A-E, 2026-12-18): figurerna k3-e1 … k3-k3 med bildtexterna och
  // beskrivningarna från de gamla avsnittssidorna (2026-09), med ändringarna i källfilernas markörer och ordern §2. F1:
  // ”efter vikt” → ”efter densitet”. Markören säger att det är bildtexten i Standard, men på de gamla sidorna står meningen i
  // Enkel, så den ändras där (Standard är oförändrad). F2, G2: bara bildfilerna ändrade. E4 är en modellbild i Fördjupningen;
  // E4, K1, K2 och K3 är nya (texterna ur markörerna). E2 och J3 används inte längre och har inga texter här (filerna ligger kvar).
  'k3-e1': {
    "standard": "Under miljontals år omvandlades det begravda organiska materialet till kolväten.",
    "enkel": "Materialet som inte bröts ner begravdes, och trycket och värmen gjorde resten.",
    "alt": "Tre bilder i genomskärning av en havsbotten. I den första sjunker dött material till botten. I den andra har sediment lagt sig ovanpå. I den tredje ligger materialet djupt ner och utsätts för tryck och värme."
  },
  'k3-e3': {
    "standard": "Olja och naturgas bildades i havet, kol på land — men alla tre av levande organismer.",
    "enkel": "Tre bränslen, två ursprung. Tillsammans står de för fyra femtedelar av all energi vi använder.",
    "alt": "En tabell med olja, naturgas och kol. För varje bränsle står vad det bildades av, var det bildades, och hur stor andel av världens energi det står för, visat som en stapel."
  },
  'k3-e4': {
    "fordjupning": "Ringen har överlevt miljontals år i berggrunden och visar att oljan kommer från organismer.",
    "alt": "Klorofyllets ring och en molekyl ur råolja har samma stora ring av atomer. I råoljan har sidokedjan försvunnit och metallen i mitten bytts ut."
  },
  'k3-f1': {
    "standard": "Oljan rör sig uppåt genom poröst berg tills den stoppas av ett tätt lager.",
    "enkel": "Gasen överst, oljan i mitten, vattnet underst — de ordnar sig efter densitet.",
    "alt": "Genomskärning av berggrund. Under ett tätt berglager ligger naturgas överst, olja i mitten och vatten underst. En detaljförstoring visar att oljan sitter i små hålrum mellan bergkorn."
  },
  'k3-f2': {
    "standard": "Fraktioneringen sorterar kolvätena efter kokpunkt, och kokpunkten följer kedjelängden.",
    "enkel": "Ju kortare kolkedja, desto högre upp i tornet hamnar ämnet.",
    "alt": "Ett fraktioneringstorn i genomskärning. Råolja värms till 400 grader och leds in nedtill. Uppåt i tornet blir det kallare, och olika fraktioner tas ut på olika nivåer — gaser högst upp, sedan bensin, fotogen, diesel, smörjoljor, och asfalt i botten."
  },
  'k3-f3': {
    "standard": "Ur en lång molekyl blir kortare kedjor — och i brottytan bildas ofta en dubbelbindning.",
    "enkel": "Vid krackning slås en lång kedja sönder till två kortare.",
    "alt": "En lång kolvätekedja som delas i två kortare. Den vänstra delen är bensin. I den högra delens brottände har det bildats en dubbelbindning."
  },
  'k3-g1': {
    "standard": "Torv, brunkol och stenkol är inte olika ämnen utan olika långt kommen förkolning.",
    "enkel": "Samma material i olika stadier. Ju längre processen gått, desto mer kol.",
    "alt": "Fyra steg i en trappa: torv, brunkol, stenkol och ett fjärde ännu mer förkolnat steg. För varje steg visas kolhalten som en stapel, och den ökar uppåt."
  },
  'k3-g2': {
    "standard": "Torrdestillationen sker utan luft, masugnen med. Skillnaden avgör vad som händer med kolet.",
    "enkel": "Först drivs det flyktiga ut ur stenkolet. Sedan använder man koksen för att få syret ur järnmalmen.",
    "alt": "Till vänster en sluten ugn där stenkol hettas till 1000 grader utan luft, så att tjära och gaser drivs ut och koks blir kvar. Till höger en masugn där koks och järnmalm går in, luft blåses in nedtill, smält järn kommer ut i botten och koldioxid upptill."
  },
  'k3-g3': {
    "standard": "I den vattenmättade torven når inget syre ner, och därför fortsätter lagret att växa.",
    "enkel": "Torv är växter som bara delvis brutits ner. Vattnet är det som håller nedbrytningen borta.",
    "alt": "En torvmark i genomskärning. Överst växer mossa och tuvull. Under ytan ligger ett tjockt lager mörkbrun torv där man fortfarande kan se rester av växtdelar. Vatten står kvar i torven."
  },
  'k3-h1': {
    "standard": "Rörledningen är billigare men går bara mellan två punkter. Flytande naturgas är dyrare men kan gå vart som helst.",
    "enkel": "Gas går inte att lasta på vilken båt som helst. Antingen ett rör, eller extrem kyla.",
    "alt": "Till vänster en rörledning över en havsbotten mellan två landmassor. Till höger en anläggning som kyler gasen till minus 162 grader, ett fartyg som fraktar den, och en mottagningsanläggning."
  },
  'k3-h2': {
    "standard": "Vad ett bränsle ger vid förbränning bestäms helt av vad det innehåller.",
    "enkel": "Följ atomerna. Kolet blir alltid koldioxid, vätet blir alltid vatten.",
    "alt": "Tre reaktioner under varandra. Vätgas plus syre ger bara vatten. Kol plus syre ger bara koldioxid. Metan plus syre ger både koldioxid och vatten. Kolatomer och väteatomer är färgmarkerade så att de går att följa."
  },
  'k3-h3': {
    "standard": "Vid syrebrist hinner inte alla kolatomer binda två syreatomer, och då bildas kolmonoxid och sot.",
    "enkel": "Samma bränsle, men olika mycket syre. Färgen på lågan avslöjar vilket det är.",
    "alt": "Två lågor. Den vänstra är blå, har gott om syre och ger koldioxid och vatten. Den högra är gul och sotande, har för lite syre och ger kolmonoxid, sot och koldioxid."
  },
  'k3-j1': {
    "standard": "Värmestrålningen studsar inte mot ett tak — den absorberas av molekyler som sedan strålar ut energi i alla riktningar.",
    "enkel": "Växthusgaserna tar upp värmen och skickar ut den igen åt alla håll. En del kommer tillbaka ner.",
    "alt": "Solstrålning passerar genom atmosfären och värmer jordytan. Jordytan sänder ut värmestrålning uppåt. En del av den tas upp av växthusgasmolekyler, som sedan sänder ut strålning åt alla håll — en del uppåt mot rymden och en del tillbaka mot jorden. Annan värmestrålning lämnar atmosfären utan att tas upp."
  },
  'k3-j2': {
    "standard": "Svaveldioxiden kan spridas långt innan den blir svavelsyra och faller ner.",
    "enkel": "Svavlet i bränslet hamnar till slut i en sjö, som syra.",
    "alt": "Fem steg i rad. Svavel i bränslet blir svaveldioxid i skorstenen, sprids med vinden, reagerar i molnet till svavelsyra, faller som surt regn och sänker pH-värdet i en sjö."
  },
  'k3-k1': {
    "standard": "Kolet i ett biobränsle har nyss tagits ur luften. Kolet i ett fossilt bränsle tillförs luften för första gången på miljontals år.",
    "enkel": "Samma kol går runt, eller nytt kol kommer upp ur marken.",
    "alt": "Kolet i ett biobränsle går runt mellan luften och växterna på några år. Kolet i ett fossilt bränsle har legat i berggrunden i miljontals år och tillförs luften när det brinner."
  },
  'k3-k2': {
    "standard": "Från avfall till fordonsgas, och rötresten går tillbaka till åkern.",
    "enkel": "Avfall blir gas och gödsel.",
    "alt": "Matavfall, gödsel och slam bryts ner utan syre i en rötkammare. Gasen renas från koldioxid och blir fordonsgas. Det som blir kvar blir gödsel."
  },
  'k3-k3': {
    "standard": "Raps kan bli biodiesel, men samma åker kan också ge mat.",
    "enkel": "Raps kan bli bränsle eller mat.",
    "alt": "Ett gult rapsfält i blom med en traktor och skog bakom."
  },
  // Organisk kemi D4 Alkoholer (arbetsordern Kap2-D4-A-C, 2026-12-19): figurerna k4-k1 … k4-k9 med bildtexterna och
  // beskrivningarna från de gamla avsnittssidorna (2026-09), med ändringarna i källfilernas markörer och ordern §2. K3: tre
  // skrivsätt (summaformel, kondenserad formel, strukturformel); bildtexten i Enkel som i Standard (Enkelmarkören), så den
  // nya formuleringen av den gamla Enkeltexten (”Samma molekyl, tre skrivsätt …”) används inte; ”fyra sätt” → ”tre sätt” i
  // beskrivningen. K7: bildtexten i Enkel som i Standard. Formlerna i beskrivningarna med nedsänkta siffror, som i Kolväten.
  'k4-k1': {
    "standard": "Hydroxylgruppen ersätter en väteatom. Kolkedjan är oförändrad.",
    "enkel": "En enda väteatom byts ut — och ämnet blir något helt annat.",
    "alt": "Till vänster metan med fyra väteatomer, varav en är markerad. Till höger metanol, där den markerade väteatomen ersatts av en OH-grupp med syreatomen i rött."
  },
  'k4-k2': {
    "standard": "Alkoholserien följer alkanserien. Skillnaden i formeln är en syreatom.",
    "enkel": "Varje alkan har en alkohol som motsvarighet. Namnet är detsamma plus -ol.",
    "alt": "En tabell med de fyra första alkanerna till vänster och motsvarande alkoholer till höger. I alkoholnamnen är ändelsen -ol markerad och i formlerna är OH-gruppen markerad i rött."
  },
  'k4-k3': {
    "standard": "Summaformeln räknar atomerna, den kondenserade formeln visar gruppen, och strukturformeln visar allt.",
    "enkel": "Summaformeln räknar atomerna, den kondenserade formeln visar gruppen, och strukturformeln visar allt.",
    "alt": "Etanol visad på tre sätt: summaformeln C₂H₆O, den kondenserade formeln C₂H₅OH, och längst ner den fullständiga strukturformeln utritad med alla atomer."
  },
  'k4-k4': {
    "standard": "Kokpunkten skiljer sig med över hundra grader trots att molekylerna har nästan lika många atomer.",
    "enkel": "Alla alkanerna är gaser. Alla alkoholerna är vätskor. Skillnaden är en OH-grupp.",
    "alt": "Fyra stapelpar som jämför kokpunkten hos en alkan och motsvarande alkohol. Alla alkaner ligger under noll grader, alla alkoholer långt över."
  },
  'k4-k5': {
    "standard": "I levern omvandlas metanol till myrsyra, som skadar synnerven och näthinnan.",
    "enkel": "Det farliga är inte metanolen själv, utan vad kroppen gör med den.",
    "alt": "Tre steg. Metanolmolekylen, en pil märkt i levern, myrsyramolekylen, och sist ett öga där synnerven är markerad."
  },
  'k4-k6': {
    "standard": "Jästsvampen bryter ner glukos utan syre och bildar etanol och koldioxid.",
    "enkel": "Följ de sex kolatomerna. Fyra hamnar i etanolen, två i koldioxiden.",
    "alt": "En jästcell som tar in en glukosmolekyl och avger två etanolmolekyler, två koldioxidmolekyler och energi. Sex kolatomer följs som mörka prickar från glukosen till produkterna."
  },
  'k4-k7': {
    "standard": "Hydroxylgruppen samverkar med vatten, kolvätedelen med opolära ämnen.",
    "enkel": "Hydroxylgruppen samverkar med vatten, kolvätedelen med opolära ämnen.",
    "alt": "En etanolmolekyl delad av en streckad linje. Till vänster kolvätedelen mot grått fält, till höger hydroxylgruppen mot blått fält, med vattenmolekyler som dras mot den."
  },
  'k4-k8': {
    "standard": "Iskristallen kräver ett regelbundet mönster. Glykolmolekylerna stör det, och därför sjunker fryspunkten.",
    "enkel": "Glykolen lägger sig i vägen så att vattnet inte kan bli is.",
    "alt": "Till vänster vattenmolekyler ordnade i ett regelbundet mönster som bildar is. Till höger samma molekyler med glykolmolekyler emellan, så att mönstret bryts."
  },
  'k4-k9': {
    "standard": "Antalet hydroxylgrupper avgör både kokpunkten och hur starkt ämnet samverkar med vatten.",
    "enkel": "Fler OH-grupper, högre kokpunkt. Följ ringarna.",
    "alt": "Tre alkoholer i rad — etanol med en OH-grupp, glykol med två och glycerol med tre. Under varje står den skrivna formeln, antalet OH-grupper och kokpunkten."
  },
  // Organisk kemi D5 Organiska syror och estrar (arbetsordern Kap2-D5-A-D, 2026-12-20): de befintliga figurerna k5-l1 … l10
  // med bildtexterna och beskrivningarna från de gamla avsnittssidorna (2026-09), med ändringarna i källfilernas markörer;
  // de nya k5-a1 … d6 med texterna i markörerna. k5-l7 används inte längre. k5-b2, k5-c1 och k5-d4 är AI-foton
  // (kemibilder.zip, 2026-12-22). Markörerna börjar om på K1 i varje text;
  // kartan markör → fil står i verktyg/bygg-bok.js.
  'k5-l1': {
    "standard": "Kolväte, alkohol och organisk syra — tre grupper på samma kolskelett.",
    "enkel": "Samma två kolatomer i alla tre. Det som skiljer dem är hur mycket syre som sitter på.",
    "alt": "Tre molekyler i rad med två kolatomer vardera. Etan utan syre, etanol med en OH-grupp inringad, etansyra med en karboxylgrupp inringad där en syreatom är dubbelbunden."
  },
  'k5-l2': {
    "standard": "Karboxylgruppen kan bara sitta i änden av kolkedjan, eftersom kolatomen inte har fler bindningar att ge.",
    "enkel": "Fyra bindningar, alla upptagna. Tre går till syre, en till resten av molekylen.",
    "alt": "Karboxylgruppen förstorad. Kolatomen har två streck upp till en syreatom, ett streck till en hydroxylgrupp och ett streck till resten av molekylen."
  },
  'k5-l3': {
    "standard": "Syret från luften hamnar i ättiksyrans karboxylgrupp och i vattnet.",
    "enkel": "Följ syret från luften. En syreatom hamnar i ättiksyran och en i vattnet.",
    "alt": "Etanol och syrgas till vänster, ättiksyra och vatten till höger. Syreatomerna från syrgasen är markerade och hamnar i ättiksyran och i vattnet."
  },
  'k5-l4': {
    "standard": "I en svag syra är de flesta molekylerna oförändrade vid varje given tidpunkt.",
    "enkel": "Bara en av tjugo molekyler har avgett sin vätejon. Resten är hela.",
    "alt": "Ett bägarglas med ättiksyra i vatten. Tjugo hela syramolekyler simmar omkring, och bara en har avgett sin vätejon. Bredvid står reaktionsformeln: ättiksyra blir en acetatjon och en vätejon."
  },
  'k5-a1': {
    "standard": "Väteatomen på karboxylgruppens syre lossnar som vätejon. Elektronen stannar kvar, och resten blir en negativ jon.",
    "enkel": "Vätejonen lossnar. Resten av molekylen blir en negativ jon.",
    "alt": "Ättiksyra delas i en acetatjon med negativ laddning och en vätejon med positiv laddning. Väteatomen som lossnar satt på syret i karboxylgruppen."
  },
  'k5-a2': {
    "fordjupning": "Laddningen i acetatjonen är delad på två syreatomer. Därför är jonen stabil.",
    "alt": "Till vänster en jon från en alkohol, där hela den negativa laddningen sitter på en syreatom. Till höger acetatjonen, där laddningen är delad mellan två syreatomer."
  },
  'k5-l5': {
    "standard": "Hos myrsyra är kolatomen i karboxylgruppen molekylens enda kolatom.",
    "enkel": "Myrsyra är bara karboxylgruppen. Ättiksyra har en kolatom till.",
    "alt": "Myrsyra till vänster med en enda kolatom som helt ligger inom den inringade karboxylgruppen. Ättiksyra till höger där en kolatom ligger utanför ringen."
  },
  'k5-b1': {
    "standard": "De fyra första organiska syrorna. Varje rad har en kolatom till i kedjan.",
    "enkel": "För varje rad blir kedjan en kolatom längre. Karboxylgruppen är densamma.",
    "alt": "Tabell över de fyra första organiska syrorna med formel, namn och användning. Kolkedjan blir en kolatom längre för varje rad, och karboxylgruppen är densamma."
  },
  'k5-l6': {
    "standard": "När kolkedjan blir längre ändras ämnets egenskaper, medan karboxylgruppen förblir densamma.",
    "enkel": "Samma grupp i alla fem. Det är kedjan som växer.",
    "alt": "Fem organiska syror ordnade efter kedjelängd, från myrsyra med en kolatom till stearinsyra med arton. Karboxylgruppen ser likadan ut i alla fem, medan kolkedjan blir allt längre."
  },
  'k5-b2': {
    "standard": "Ättiksyran i ättikan gör det så surt att bakterierna inte kan växa.",
    "enkel": "Det sura gör att maten håller längre.",
    "alt": "Glasburkar med inlagd gurka, rödbetor och sill bredvid en flaska ättika."
  },
  // k5-l9 delad i två 2026-12-21 (minst 12 px figurtext på sidan): l9 steg 1–2, l9b steg 3 (C v4, K1 och K7)
  'k5-l9': {
    "standard": "Syran lämnar OH och alkoholen lämnar H. Tillsammans blir de en vattenmolekyl.",
    "enkel": "Följ de gula delarna. Syran lämnar OH, alkoholen lämnar H — tillsammans blir det vatten.",
    "alt": "Esterbildningen, steg 1 och 2. Först etansyra och etanol med de delar markerade som ska lämna: en OH-grupp från syran och en väteatom från alkoholen. Sedan bildar de tillsammans en vattenmolekyl som lämnar."
  },
  'k5-l9b': {
    "standard": "När vattnet lämnat binds syrans kolatom till alkoholens syreatom. Den kopplingen är esterbindningen.",
    "enkel": "Resten av syran och resten av alkoholen sitter ihop. Bindningen mellan dem är esterbindningen.",
    "alt": "Esterbildningen, steg 3. Resten av syran och resten av alkoholen sitter ihop med en esterbindning mellan syrans kolatom och alkoholens syreatom. Under står etyletanoat med sin formel och ordreaktionen alkohol plus organisk syra ger ester plus vatten."
  },
  'k5-l8': {
    "standard": "Enskilda estrar har tydliga dofter, men en naturlig fruktdoft är alltid en blandning.",
    "enkel": "Varje ester har sin egen doft. En frukt innehåller många av dem.",
    "alt": "En tabell med sex estrar, vad deras doft påminner om och var de finns naturligt."
  },
  'k5-c1': {
    "standard": "Doften av frukten och lukten av nagellacket kommer från samma grupp ämnen: estrar.",
    "enkel": "Både frukten och nagellacket innehåller estrar.",
    "alt": "En banan, en ananas och päron bredvid nagellack och lim."
  },
  'k5-l10': {
    "standard": "Varje esterbindning bildades genom att en vattenmolekyl lämnade. Tre bindningar betyder tre vattenmolekyler.",
    "enkel": "Ett fett är glycerol med tre fettsyror. Tre OH-grupper gav tre platser.",
    "alt": "En fettmolekyl schematiskt. Glycerolen till vänster med tre bindningar ut, och tre fettsyror av olika längd till höger. De tre esterbindningarna är inringade."
  },
  'k5-c2': {
    "standard": "Nitroglycerin är en ester av glycerol och salpetersyra. Tre bindningar, tre vattenmolekyler.",
    "enkel": "Glycerol och salpetersyra blir nitroglycerin. Tre vattenmolekyler lämnar.",
    "alt": "Glycerol och tre salpetersyramolekyler bildar glyceroltrinitrat och tre vattenmolekyler. Varje OH-grupp i glycerolen bildar en bindning med en salpetersyramolekyl."
  },
  'k5-c3': {
    "fordjupning": "Med två grupper i varje molekyl kan esterbindningarna fortsätta i en kedja: en polyester.",
    "alt": "Syror med en karboxylgrupp i varje ände och alkoholer med en OH-grupp i varje ände kopplas ihop växelvis till en lång kedja. Vid varje esterbindning lämnar en vattenmolekyl."
  },
  'k5-d1': {
    "standard": "Natriumacetat och koksalt är båda salter: en positiv natriumjon och en negativ jon.",
    "enkel": "Acetatjonen och natriumjonen bildar saltet natriumacetat, precis som kloridjonen och natriumjonen bildar koksalt.",
    "alt": "Ättiksyra lämnar en vätejon och blir acetatjon. Acetatjonen och en natriumjon hålls ihop av en jonbindning och bildar natriumacetat, på samma sätt som kloridjonen och natriumjonen i koksalt."
  },
  'k5-d2': {
    "standard": "Luten bryter fettets tre esterbindningar. Kvar blir glycerol och tvål.",
    "enkel": "Fettet delas i glycerol och tre delar tvål.",
    "alt": "En fettmolekyl kokas med natriumhydroxid. De tre esterbindningarna bryts. Det bildas glycerol och tre fettsyrajoner som tillsammans med natriumjoner är tvål."
  },
  'k5-d3': {
    "standard": "Ett laddat, vattenvänligt huvud och en lång, fettvänlig svans.",
    "enkel": "Huvudet dras till vatten. Svansen dras till fett.",
    "alt": "Tvålens negativa jon har ett laddat huvud som dras till vatten och en lång kolvätekedja som dras till fett."
  },
  'k5-d4': {
    "standard": "Tensiden sänker ytspänningen, så att vattnet kan tränga in i tyget.",
    "enkel": "Med tensid sjunker vattnet in i tyget.",
    "alt": "Till vänster ligger en vattendroppe kvar som en kula på tyget. Till höger har en droppe med diskmedel brett ut sig och sugits in."
  },
  'k5-d5': {
    "standard": "Svansarna fäster i fettet och huvudena i vattnet. Fettet lossnar och sköljs bort.",
    "enkel": "Tvålen griper fettet med svansen och vattnet med huvudet.",
    "alt": "Tre steg: tensidernas svansar tränger in i en fettfläck, fettet lossnar från tyget, och fettdroppen omges av tensider och följer med vattnet."
  },
  'k5-d6': {
    "fordjupning": "I micellen pekar svansarna inåt. Där inne kan fett lösas.",
    "alt": "Tvärsnitt av en micell: tensider i en cirkel med de laddade huvudena utåt mot vattnet och svansarna inåt. I mitten en liten fettdroppe."
  },
  // Organisk kemi D6 Livets molekyler (arbetsordern Kap2-D6-A-F, 2026-12-21): de befintliga figurerna k6-m1 … m12 med
  // bildtexterna och beskrivningarna från de gamla avsnittssidorna (2026-09) och ändringarna i källfilernas markörer; m3 och
  // m7 delade i två (m3b, m7b) som k5-l9, med bildtexterna i markörerna (A v3 K3/K8, C v3 K2/K7). De nya k6-a2 … f4 med
  // texterna i markörerna. k6-m11 används inte längre. k6-a1, b2, c1 och d4 är AI-foton (kemibilder.zip, 2026-12-22).
  // Markörerna börjar om på K1 i varje text; kartan markör → fil står i verktyg/bygg-bok.js.
  'k6-m1': {
    "standard": "Den förenklade formeln visar det viktigaste — ringens form och var grupperna sitter.",
    "enkel": "Samma molekyl två gånger. Den högra är lättare att läsa.",
    "alt": "Glukos ritad på två sätt. Till vänster fullständigt med alla atomer, till höger förenklat som en sexhörning där ett hörn är en röd syreatom och OH-grupper sticker ut."
  },
  'k6-m2': {
    "standard": "Glukos, fruktos och galaktos är isomerer: samma summaformel, olika struktur.",
    "enkel": "Samma atomer i alla tre. Ändå är det tre olika ämnen.",
    "alt": "Tre sockerringar. Glukos och galaktos som sexhörningar, fruktos som femhörning. Under alla tre står samma formel C₆H₁₂O₆."
  },
  'k6-m3': {
    "standard": "Den ena ringen lämnar OH och den andra lämnar H. Tillsammans blir de en vattenmolekyl.",
    "enkel": "Följ de gula delarna. De blir en vattenmolekyl, och ringarna sitter ihop.",
    "alt": "Två glukosringar kopplas ihop, steg 1 och 2. Först är en OH-grupp i den ena ringen och en väteatom i den andra markerade, sedan bildar de en vattenmolekyl som lämnar."
  },
  'k6-m3b': {
    "standard": "Samma slags reaktion som förestringen: två molekyler kopplas ihop, och en vattenmolekyl lämnar.",
    "enkel": "Ringarna sitter ihop via en syreatom. Bindningen mellan dem är glykosidbindningen.",
    "alt": "Två glukosringar kopplas ihop, steg 3. Ringarna sitter ihop med en glykosidbindning via en syreatom. Under står maltos med sin formel och ordreaktionen två monosackarider ger en disackarid och vatten."
  },
  'k6-m4': {
    "standard": "Samma byggsten i båda. I cellulosan är varannan ring vriden, och kedjan blir rak.",
    "enkel": "Stärkelse och cellulosa är byggda av glukos. Ringarna är vända på olika sätt.",
    "alt": "Två kedjor av fyra sockerringar. I den övre är alla ringar vända åt samma håll. I den nedre är varannan ring vänd ett halvt varv, och kedjan blir rakare."
  },
  'k6-a1': {
    "standard": "Potatis och bröd innehåller stärkelse och färgas blåsvarta. Sockret ger ingen färg.",
    "enkel": "Blåsvart betyder stärkelse.",
    "alt": "Jodlösning på potatis och bröd har blivit blåsvart. På sockerbitarna är jodlösningen brungul."
  },
  'k6-a2': {
    "standard": "Stärkelse bryts ner till maltos och sedan till glukos. Varje bindning bryts med en vattenmolekyl.",
    "enkel": "Från lång kedja till enskilda glukosmolekyler.",
    "alt": "En stärkelsekedja av sex glukosringar bryts först till tre maltosmolekyler och sedan till sex glukosmolekyler. Vid varje steg används vatten."
  },
  'k6-a3': {
    "fordjupning": "Jodet lägger sig i amylosens spiral, och då blir färgen blåsvart.",
    "alt": "En kedja av glukosringar vrider sig till en spiral. I spiralens mitt ligger en rad jodatomer."
  },
  'k6-m5': {
    "standard": "Glyceroldelen är alltid densamma. Det är fettsyrorna som varierar.",
    "enkel": "Ett fett är glycerol plus tre fettsyror. De tre är sällan lika.",
    "alt": "En fettmolekyl. Till vänster glycerol med tre bindningar ut, till höger tre fettsyror av olika längd. Den mellersta har en knyck. De tre esterbindningarna är inringade."
  },
  'k6-m6': {
    "standard": "Ju fler kontaktpunkter mellan kedjorna, desto starkare hålls molekylerna ihop och desto högre blir smältpunkten.",
    "enkel": "Raka kedjor ligger tätt. Knyckiga gör det inte.",
    "alt": "Till vänster sex raka fettsyrekedjor som ligger tätt packade med många attraktionslinjer mellan sig. Till höger sex kedjor med en knyck var, som inte kan packas lika tätt och har färre attraktionslinjer."
  },
  'k6-b2': {
    "standard": "Smöret och kokosfettet är fasta, olivoljan och fettet i laxen är flytande. Det är fettsyrorna som avgör.",
    "enkel": "Fasta och flytande fetter, från både växter och djur.",
    "alt": "Smör, olivolja, kokosfett och lax på ett bord."
  },
  'k6-b1': {
    "standard": "Vid härdning adderas väte till dubbelbindningen. Knycken försvinner, och fettet blir fast.",
    "enkel": "Väte gör dubbelbindningen till en enkelbindning. Kedjan blir rak.",
    "alt": "En omättad fettsyra med en dubbelbindning och en knyck reagerar med vätgas. Efteråt är dubbelbindningen en enkelbindning, två väteatomer har tillkommit och kedjan är rak."
  },
  'k6-b3': {
    "fordjupning": "Samma dubbelbindning, två former. Cis ger en knyck, trans en nästan rak kedja.",
    "alt": "Två fettsyror med en dubbelbindning var. I cis-formen fortsätter kedjan på samma sida och får en knyck. I trans-formen fortsätter den på var sin sida och blir nästan rak."
  },
  'k6-b4': {
    "fordjupning": "Räkna från omega-änden. Första dubbelbindningen vid kolatom 3: omega-3.",
    "alt": "En fettsyra med 18 kolatomer och tre dubbelbindningar. Kolatomerna räknas från änden utan karboxylgrupp, och den första dubbelbindningen börjar vid kolatom nummer tre."
  },
  'k6-m8': {
    "standard": "Aminosyran har två funktionella grupper samtidigt. Sidokedjan avgör vilken aminosyra det är.",
    "enkel": "En syragrupp åt ena hållet, en basgrupp åt det andra. Och en ruta som är olika för varje aminosyra.",
    "alt": "En aminosyra. I mitten en kolatom med fyra bindningar: en aminogrupp till vänster med blå kväveatom, en karboxylgrupp till höger med röda syreatomer, en sidokedja märkt R uppåt och en väteatom nedåt."
  },
  'k6-m7': {
    "standard": "Karboxylgruppen lämnar OH och aminogruppen lämnar H. Tillsammans blir de en vattenmolekyl.",
    "enkel": "Tredje gången samma sak. OH och H lämnar som vatten, och molekylerna sitter ihop.",
    "alt": "Två aminosyror kopplas ihop, steg 1 och 2. Den vänstra lämnar en OH-grupp från sin karboxylgrupp och den högra en väteatom från sin aminogrupp. De bildar en vattenmolekyl som lämnar."
  },
  'k6-m7b': {
    "standard": "Karboxylgruppen binder till aminogruppen. Bindningen kallas peptidbindning.",
    "enkel": "Kolatomen och kväveatomen sitter ihop. Bindningen mellan dem är peptidbindningen.",
    "alt": "Två aminosyror kopplas ihop, steg 3. Kvar blir en peptidbindning mellan karboxylgruppens kolatom och aminogruppens kväveatom. Under står ordreaktionen aminosyra plus aminosyra ger peptid och vatten."
  },
  'k6-m9': {
    "standard": "Ordningen mellan aminosyrorna bestämmer hur kedjan viks, och veckningen bestämmer funktionen.",
    "enkel": "Först byggs kedjan. Sedan viks den — och det är formen som gör nytta.",
    "alt": "Tre steg. Först fem lösa aminosyror, sedan samma fem hopkopplade till en rak kedja, sist kedjan vikt till en tredimensionell form med streckade linjer som visar svaga bindningar mellan delar av kedjan."
  },
  'k6-c1': {
    "standard": "Glutenet gör degen seg och töjbar, så att den kan hålla kvar gasen när brödet jäser.",
    "enkel": "Gluten gör att degen kan töjas utan att gå sönder.",
    "alt": "Två händer drar ut en bit deg till en tunn hinna som inte går sönder."
  },
  'k6-m10': {
    "standard": "Vid denaturering bryts inte peptidbindningarna. Det är de svaga bindningarna som håller veckningen som ger vika.",
    "enkel": "Kedjan är hel i båda bilderna. Det som försvunnit är formen.",
    "alt": "Till vänster ett veckat protein som fungerar, till höger samma kedja uppveckad och utan form. Kedjan är hel i båda bilderna. En överkryssad pil tillbaka visar att det oftast inte går att ångra."
  },
  'k6-c2': {
    "fordjupning": "Ordning, spiral och veck, och hela formen. Vätebindningar och svavelbryggor håller ihop den.",
    "alt": "Tre steg. Först en rad aminosyror. Sedan bildar kedjan en spiral och ett veckat band som hålls ihop av vätebindningar. Sist viks allt ihop till ett klot som låses av en svavelbrygga."
  },
  'k6-d1': {
    "standard": "Substratet passar i enzymets aktiva centrum. Produkterna lossnar, och enzymet kan användas igen.",
    "enkel": "Molekylen passar i enzymet som en nyckel i ett lås. Enzymet finns kvar efteråt.",
    "alt": "Ett enzym med en urgröpning som kallas aktivt centrum. En molekyl som passar fäster i urgröpningen, delas i två delar som lossnar, och enzymet är oförändrat efteråt."
  },
  'k6-d2': {
    "standard": "Värme gör reaktionen snabbare, tills enzymet denatureras.",
    "enkel": "Lite värme gör enzymet snabbare. För mycket värme förstör det.",
    "alt": "Ett diagram där reaktionen går snabbare när temperaturen stiger, upp till en topp vid kroppstemperatur. Vid högre temperatur faller kurvan brant, eftersom enzymet denatureras."
  },
  'k6-d3': {
    "standard": "Samma start och samma slut. I cellandningen frigörs energin i många små steg, ett enzym för varje steg.",
    "enkel": "Cellandningen är en trappa med många små steg.",
    "alt": "Två diagram. Vid förbränning går glukos och syrgas i ett enda steg till koldioxid och vatten, och all energi frigörs på en gång. Vid cellandning sker samma sak i en trappa av små steg, med ett enzym i varje steg."
  },
  'k6-d4': {
    "standard": "Löpets enzym får mjölkens proteiner att koagulera till ostmassa.",
    "enkel": "Ett enzym gör mjölk till ostmassa.",
    "alt": "Vit ostmassa skuren i kuber i en gulaktig vätska."
  },
  'k6-d5': {
    "fordjupning": "Enzymet sänker tröskeln, aktiveringsenergin. Start och slut är desamma.",
    "alt": "Ett energidiagram med två kurvor. Båda börjar och slutar på samma nivå, men kurvan utan enzym har en hög topp och kurvan med enzym en mycket lägre topp."
  },
  'k6-e1': {
    "standard": "DNA finns i cellkärnan, tätt packat i kromosomer.",
    "enkel": "Cell, cellkärna, kromosom, DNA.",
    "alt": "Fyra steg där bilden zoomar in: en cell, cellkärnan med kromosomer, en kromosom, och DNA-molekylen som en dubbelspiral."
  },
  'k6-e2': {
    "standard": "Socker, fosfat och kvävebas. Det är bara kvävebasen som skiljer nukleotiderna åt.",
    "enkel": "En nukleotid har tre delar. Det finns fyra sorter: A, T, C och G.",
    "alt": "En nukleotid består av en fosfatgrupp, ett socker och en kvävebas. Under visas de fyra sorternas nukleotider, som bara skiljer sig i kvävebasen: A, T, C och G."
  },
  'k6-e3': {
    "standard": "Sidorna är socker och fosfat, stegpinnarna är baspar. A sitter alltid mot T och C mot G.",
    "enkel": "A passar med T, och C passar med G.",
    "alt": "DNA ritat som en vriden stege och som en rak stege. Sidorna är socker och fosfat. Stegpinnarna är kvävebaser i par: A mot T och C mot G."
  },
  'k6-e4': {
    "standard": "Tre kvävebaser motsvarar en aminosyra. Genens ordning blir proteinets ordning.",
    "enkel": "Tre bokstäver i DNA ger en aminosyra.",
    "alt": "En bit DNA med tolv kvävebaser delas i fyra grupper om tre. Varje grupp motsvarar en aminosyra, och de fyra aminosyrorna kopplas ihop i samma ordning."
  },
  'k6-e5': {
    "standard": "Varje kedja blir mall för en ny. Basparningen gör kopiorna lika.",
    "enkel": "DNA öppnas som en dragkedja, och två nya likadana DNA byggs.",
    "alt": "En DNA-stege öppnas som en dragkedja. Längs varje halva byggs en ny halva med rätt baspar. Det blir två likadana stegar, var och en med en gammal och en ny halva."
  },
  'k6-e6': {
    "fordjupning": "A–T har två vätebindningar, C–G tre. Varje par är en stor och en liten bas.",
    "alt": "Två baspar. Mellan A och T finns två streckade vätebindningar, mellan C och G tre. A och G är dubbelringar, T och C enkelringar."
  },
  'k6-f1': {
    "standard": "Fyra fettlösliga och nio vattenlösliga vitaminer.",
    "enkel": "13 vitaminer: 4 löser sig i fett och 9 i vatten.",
    "alt": "En tabell med de fyra fettlösliga vitaminerna A, D, E och K och de nio vattenlösliga, C och åtta B-vitaminer, med vad de gör."
  },
  'k6-f2': {
    "standard": "Antioxidanten reagerar med radikalen först och skyddar andra molekyler.",
    "enkel": "Antioxidanten tar smällen.",
    "alt": "Två händelser. Överst träffar en fri radikal en fettsyra, som går sönder. Nederst reagerar radikalen med en antioxidant först, och fettsyran förblir hel."
  },
  'k6-f3': {
    "standard": "Växten tar upp mineralämnena som joner genom rötterna.",
    "enkel": "Rötterna suger upp joner ur jorden.",
    "alt": "En växt tar upp nitrat-, fosfat-, kalium- och magnesiumjoner genom rötterna. Kvävet används till proteiner och DNA, fosforn till DNA, magnesiumet till klorofyll och kaliumet till vattenbalansen."
  },
  'k6-m12': {
    "standard": "Stora molekyler som byggs och bryts, och grundämnen som bara måste finnas.",
    "enkel": "Mineralämnena är de enda som inte är molekyler med kol.",
    "alt": "En tabell med sex grupper av ämnen. Kolhydrater, fetter, proteiner och DNA byggs av enheter. Vitaminer varierar. Mineralämnen är enskilda atomer och joner utan kol."
  },
  'k6-f4': {
    "fordjupning": "Många OH-grupper: vattenlösligt. Lång kolvätedel: fettlösligt.",
    "alt": "C-vitamin är en liten molekyl med många OH-grupper och löser sig i vatten. A-vitamin är en lång kolvätekedja med en enda OH-grupp och löser sig i fett."
  },
  // Vetenskapligt arbete (arbetsordern Vetenskapligt-arbete-kapitel, 2026-12-23): bildtexterna skrivna av Code, alt ur figurernas titel
  'v1-a1': {
    "standard": "Veden hettas upp med lite luft, så att den inte brinner upp. Tjäran rinner då ut ur veden och samlas under gropen.",
    "enkel": "Veden blir varm under jorden. Då rinner tjära ut och samlas i ett kärl.",
    "alt": "Marken i genomskärning med en trattformad grop full av ved under ett lager jord och torv. Tjäran rinner ner genom gropens botten till ett kärl."
  },
  'v1-a2': {
    "standard": "Trädet ökade i massa med ungefär 70 kg, men jorden minskade bara med omkring 60 gram. Massan kunde alltså inte komma från jorden.",
    "enkel": "Trädets massa ökade mycket, men jordens massa minskade nästan inte alls. Trädet byggdes inte av jord.",
    "alt": "Två krukor. Till vänster en liten pilplanta vid försökets början, med plantans massa 2 kilogram och jordens 90 kilogram. Till höger ett stort träd efter fem år, med trädets massa 72 kilogram och jorden 60 gram mindre."
  },
  'v1-a3': {
    "standard": "Atommodellen har ändrats när forskarna har fått nya kunskaper. Varje modell förklarade det man kunde mäta på sin tid.",
    "enkel": "Modellen av atomen har ändrats flera gånger, när forskarna har lärt sig mer.",
    "alt": "Tre atommodeller under varandra. Daltons atom är en massiv grå kula. Thomsons atom är en kula med positiv laddning och blå elektroner utspridda i den. Bohrs atom har en liten kärna med elektroner i två skal runt omkring."
  },
  'v1-a4': {
    "fordjupning": "Flogistonteorin kunde inte förklara att metallen fick större massa. Förklaringen med syre kunde det.",
    "alt": "Två förklaringar under varandra. Överst lämnar gula prickar för flogiston en metallbit, och massan borde minska. Under sitter röda syreatomer på metallbitens yta, och massan ökar."
  },
  'v1-b1': {
    "standard": "När två forskare gör samma undersökning på var sitt ställe och får liknande resultat blir resultatet mer trovärdigt.",
    "enkel": "Två forskare gör samma sak på olika ställen. De får nästan samma resultat.",
    "alt": "Två laboratorier bredvid varandra. I båda står en forskare vid en våg med en likadan bägare. Vågen visar 12,4 gram i det ena laboratoriet och 12,3 gram i det andra."
  },
  'v1-b2': {
    "standard": "Naturvetenskap går att pröva och ändras efter nya belägg. Pseudovetenskap går inte att motsäga.",
    "enkel": "Naturvetenskap går att pröva. Pseudovetenskap går inte att pröva.",
    "alt": "Två listor under varandra. Naturvetenskap: går att pröva, bygger på undersökningar, upprepas och granskas, ändras efter nya belägg. Pseudovetenskap: går inte att motsäga, bygger på enskilda berättelser, misslyckanden förklaras bort, kräver att man tror på det."
  },
  'v1-b3': {
    "standard": "Bara några av rören har vatten. Den som håller slagrutan ska avgöra vilka, utan att veta svaret i förväg.",
    "enkel": "Några rör har vatten och några är tomma. Kan slagrutan visa vilka?",
    "alt": "Marken i genomskärning med tio rör i rad. Fem av rören är fyllda med vatten och fem är tomma. Ovanför går en person med en slagruta."
  },
  'v1-b4': {
    "fordjupning": "Ren gissning ger oftast omkring 5 rätt. Sju eller fler rätt händer ungefär var sjätte gång.",
    "alt": "Stapeldiagram över hur ofta ren gissning ger 0 till 10 rätt av 10. Flest gånger blir det 5 rätt, ungefär 25 procent. Staplarna för 7, 8, 9 och 10 rätt är markerade och blir tillsammans 17 procent."
  },
  'v2-a1': {
    "standard": "Bara vattnets temperatur skiljer. Glasen, vattenmängden och tabletterna är likadana.",
    "enkel": "Glasen och tabletterna är likadana. Bara vattnets temperatur är olika.",
    "alt": "Två likadana glas med lika mycket vatten, kallt till vänster och varmt till höger, där ånga stiger. Bredvid varje glas ligger en brustablett av samma sort."
  },
  'v2-a2': {
    "standard": "Hypotesen säger vilket resultat du väntar dig, och motiveringen efter ”eftersom” säger varför.",
    "enkel": "Först står vad du tror. Efter ”eftersom” står varför du tror det.",
    "alt": "Hypotesen i två delar. Förväntat resultat: jag tror att tabletten löses snabbare i varmt vatten. Motivering: eftersom partiklarna i varmt vatten rör sig snabbare."
  },
  'v2-a3': {
    "standard": "I varmt vatten rör sig partiklarna snabbare. Pilarnas längd visar hur snabbt de rör sig.",
    "enkel": "Partiklarna rör sig snabbare i varmt vatten. Långa pilar betyder snabb rörelse.",
    "alt": "Två förstoringar av vatten under varandra. I det kalla vattnet har vattenmolekylerna korta pilar och rör sig långsamt. I det varma vattnet har de långa pilar och rör sig snabbare."
  },
  'v2-a4': {
    "fordjupning": "En krossad tablett har större yta mot vattnet, så fler partiklar kan reagera på en gång.",
    "alt": "Två glas med vatten under varandra. I det övre ligger en hel tablett, och bara dess utsida är markerad. I det nedre ligger samma tablett krossad i många små bitar, och alla bitarnas ytor är markerade."
  },
  'v2-b1': {
    "standard": "Den oberoende variabeln ändrar du, den beroende variabeln mäter du och de kontrollerade variablerna håller du lika.",
    "enkel": "En sak ändrar du, en sak mäter du och resten håller du lika.",
    "alt": "Tre sorters variabler under varandra. Oberoende variabel: vattnets temperatur. Beroende variabel: tiden tills tabletten har löst sig. Kontrollerade variabler: vattenmängd, tablettsort, glas och omrörning."
  },
  'v2-b2': {
    "standard": "Mätglaset har tätare skala än bägaren och mäter volymen noggrannare. Läs av med ögonen i samma höjd som vätskeytan.",
    "enkel": "Mätglaset mäter noggrannare än bägaren. Titta på vattenytan rakt från sidan.",
    "alt": "En bred bägare med grov skala och ett smalt mätglas med tät skala, båda med 200 milliliter vatten. En förstoring av mätglaset visar vattenytan, som buktar lite nedåt i mitten, och ett öga i samma höjd som ytan."
  },
  'v2-b3': {
    "standard": "De nio faropiktogrammen visar vilka faror en produkt har.",
    "enkel": "Symbolerna varnar för olika faror.",
    "alt": "De nio faropiktogrammen, röda romber med svarta symboler: explosivt, brandfarligt, oxiderande, gas under tryck, frätande, akut giftigt, skadligt eller irriterande, allvarlig hälsofara och miljöfarligt."
  },
  'v2-b4': {
    "fordjupning": "Kontrollproven visar att jodlösningen fungerar. Först då går det att lita på det okända provet.",
    "alt": "Tre provrör med jodlösning. Det okända provet och det positiva kontrollprovet med potatismjöl har blivit blåsvarta. Det negativa kontrollprovet med rent vatten har kvar jodlösningens gulbruna färg."
  },
  'v2-b5': {
    "fordjupning": "Massan minskar när koldioxiden lämnar glaset, snabbt i början och långsamt mot slutet.",
    "alt": "Ett glas med vatten och en brustablett som bubblar står på en våg som visar 254,2 gram. Bredvid står en tabell där massan har lästs av var 15:e sekund, från 254,6 gram vid start till 253,8 gram efter 60 sekunder."
  },
  'v2-c1': {
    "standard": "I ett stapeldiagram syns skillnaden direkt: det tog mindre än hälften så lång tid i det varma vattnet.",
    "enkel": "Stapeln för varmt vatten är mycket lägre. Det gick fortare i varmt vatten.",
    "alt": "Stapeldiagram med vattnets temperatur på den vågräta axeln och medeltiden i sekunder på den lodräta, som börjar vid noll. Stapeln för 10 grader når 98 sekunder och stapeln för 50 grader når 38 sekunder."
  },
  'v2-c2': {
    "standard": "Resultatet är det du mätte. Tolkningen förklarar vad resultatet betyder.",
    "enkel": "Resultatet är det du mätte. Tolkningen säger vad det betyder.",
    "alt": "Två punkter under varandra. Resultat: medeltiden var 98 sekunder vid 10 grader och 38 sekunder vid 50 grader. Tolkning: tabletten löstes mer än dubbelt så snabbt i det varma vattnet."
  },
  'v2-c3': {
    "standard": "Försöket visar vad som hände. Förklaringen med partiklarna kommer från kunskaper i kemi.",
    "enkel": "Försöket visar vad som hände. Förklaringen säger varför.",
    "alt": "Två punkter under varandra. Försöket visade att tabletten löstes snabbare i varmt vatten. Förklaringen är att partiklarna rör sig snabbare och krockar oftare."
  },
  'v2-c4': {
    "fordjupning": "Linjen visar sambandet: ju varmare vatten, desto kortare tid, men skillnaden blir allt mindre.",
    "alt": "Linjediagram med vattnets temperatur på den vågräta axeln och medeltiden i sekunder på den lodräta, som börjar vid noll. Fem punkter: 98 sekunder vid 10 grader, 72 vid 20, 55 vid 30, 45 vid 40 och 38 vid 50. Linjen sjunker allt långsammare."
  },
  'v2-d1': {
    "standard": "Felkällor kan finnas både i utrustningen och i sättet att göra undersökningen.",
    "enkel": "Det här kan göra att resultatet blir lite fel.",
    "alt": "Tre felkällor under varandra, var och en med en liten bild. Ett glas med en termometer: vattnet svalnar. Ett glas med några bubblor kvar: svårt att se när tabletten är löst. Tabletter bredvid sitt rör: de har tagit upp fukt."
  },
  'v2-d2': {
    "standard": "En förbättring ska minska en bestämd felkälla, och motiveringen förklarar hur.",
    "enkel": "Först felet, sedan hur det påverkar, hur du gör bättre och varför det hjälper.",
    "alt": "Fyra punkter under varandra. Felkälla: vattnet svalnar. Påverkan: tiden kan bli för lång. Förbättring: använd ett vattenbad. Motivering: temperaturen hålls jämn under försöket."
  },
  'v2-d3': {
    "standard": "Två grupper fick liknande resultat. Det gör resultatet mer tillförlitligt.",
    "enkel": "Båda grupperna fick nästan samma tider.",
    "alt": "Två gruppers medeltider under varandra. Grupp 1: 98 sekunder i kallt och 38 sekunder i varmt vatten. Grupp 2: 101 sekunder i kallt och 40 sekunder i varmt vatten."
  },
  'v2-d4': {
    "fordjupning": "Ett systematiskt fel drar åt samma håll varje gång. Ett slumpfel jämnas ut i medelvärdet.",
    "alt": "Två punkter under varandra. Systematiskt fel: vattnet svalnar, tiden blir alltid för lång, och det hjälper inte med fler försök. Slumpfel: tidtagningen varierar åt båda hållen och jämnas ut med fler försök."
  },
  'v3-a1': {
    "standard": "Webbsidan är påhittad. Vem står bakom den, och vad vill avsändaren?",
    "enkel": "En påhittad webbsida som vill sälja en tvättboll.",
    "alt": "En påhittad webbsida. Överst står Tvättbollen – tvätta kemikaliefritt. Bredvid en bild av tvättbollen står att forskning visar att den tar bort 99 procent av smutsen. Under finns en bild av en glad familj, två kundomdömen med fem stjärnor och en köpknapp."
  },
  'v3-a2': {
    "standard": "Ett kundomdöme visar vad någon tycker. En undersökning visar vad som har mätts.",
    "enkel": "Ett omdöme är vad någon tycker. En undersökning är något som har mätts.",
    "alt": "Två punkter under varandra. Ett kundomdöme: mina kläder blev renare än någonsin. En undersökning: två likadant nedsmutsade tygbitar tvättas, den ena med tvättboll och den andra med bara vatten."
  },
  'v3-a3': {
    "standard": "De fem perspektiven hjälper dig att bedöma hur trovärdig en källa är.",
    "enkel": "Fem saker att kontrollera när du granskar en källa.",
    "alt": "Fem perspektiv under varandra med exempel från tvättbollssidan. Avsändare: företaget som säljer tvättbollen. Syfte: att sälja tvättbollen. Källhänvisningar: ingen hänvisning till forskningen. Tidpunkt: inget datum på sidan. Oberoende källor: inga andra undersökningar nämns."
  },
  'v3-a4': {
    "fordjupning": "En AI-text kan låta säker och ändå vara fel. Kontrollera källorna och jämför med oberoende källor.",
    "alt": "Tre kontroller under varandra. Finns källorna: leta upp artiklarna som texten hänvisar till. Säger källorna det som påstås: läs vad källan själv skriver. Stöder oberoende källor uppgiften: jämför med andra undersökningar."
  },
  'v3-b1': {
    "standard": "Samma påstående kan ha argument både för och emot.",
    "enkel": "Det finns skäl både för och emot.",
    "alt": "Påståendet kommunen borde byta ut gummigranulatet överst, och under det fyra punkter. För: mindre spridning av mikroplast. För: mindre plast som samlas i naturen. Emot: kostnaden för bytet. Emot: risken för sämre spelegenskaper med ett annat material."
  },
  'v3-b2': {
    "standard": "Argument kan bygga på naturvetenskap, ekonomi eller värderingar.",
    "enkel": "Argument kan handla om naturen, om pengar eller om vad man tycker är viktigt.",
    "alt": "Tre sorters argument under varandra. Naturvetenskap: spridning av mikroplast. Ekonomi: kostnaden för att byta material. Värdering: barns möjlighet att spela fotboll året runt."
  },
  'v3-b3': {
    "standard": "Ett osakligt uttryck förklarar ingenting. Ett sakligt bemötande går att pröva.",
    "enkel": "Ett sakligt svar går att undersöka.",
    "alt": "Två punkter under varandra. Osakligt: den där giftiga gummimattan måste bort. Sakligt: en undersökning av dikena runt planen kan visa hur mycket granulat som har spridits."
  },
  'v3-b4': {
    "fordjupning": "Tre vanliga tankefel. Ett enstaka exempel, ett samband eller ett känt namn räcker inte som belägg.",
    "alt": "Tre tankefel under varandra. Ett enstaka exempel: förra vintern var kall. Samband som orsak: mer mikroplast nära orter med många planer. Fel expert: en känd idrottare uttalar sig om kemikalier."
  },
  'v3-c1': {
    "standard": "Uppgifterna i faktabladet kan sorteras i argument för och emot ett byte.",
    "enkel": "Sortera uppgifterna i för och emot.",
    "alt": "Uppgifterna från faktabladet i två grupper under varandra. För att byta material: spridningen av mikroplast minskar, mindre svårnedbrytbar plast hamnar i naturen, konstgräsplanen kan behållas. Emot: det kostar pengar, och kork och sand kan ge sämre spelegenskaper."
  },
  'v3-c2': {
    "standard": "En argumenterande text kan byggas upp av fyra delar.",
    "enkel": "Texten har fyra delar.",
    "alt": "Textens fyra delar under varandra: ställningstagande, argument, motargument och bemötande, och avslutning, med en kort förklaring till varje del."
  },
  'v3-c3': {
    "standard": "Bemötandet medger nackdelen och förklarar med ett sakskäl varför miljöargumentet har större betydelse.",
    "enkel": "Du tar upp en nackdel och svarar på den.",
    "alt": "Två punkter under varandra. Motargument: bytet kostar pengar. Bemötande: mikroplast som har spridits går inte att samla in igen och finns kvar länge."
  },
  'v3-c4': {
    "fordjupning": "Samma fråga kan ses ur ett ekologiskt, ett ekonomiskt och ett socialt perspektiv.",
    "alt": "Tre perspektiv under varandra med ett argument var. Ekologiskt: mikroplast sprids och blir kvar. Ekonomiskt: bytet kostar pengar. Socialt: planen ska kunna användas många timmar."
  }
};

