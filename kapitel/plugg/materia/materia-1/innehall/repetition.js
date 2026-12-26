/* Läsa-boken – skriven av verktyg/plugg-lasbok.js ur doc/leveranser/plugg/Plugg-Materia-1-Materia-och-dess-byggstenar-v3.md. Ändra inte här: ändra källan och kör
 * verktyget. Texten är den godkända leveransen, ordagrant. */
Bok.niva('repetitionsbok', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Allt består av atomer som byter plats men inte försvinner' },
        { typ: 'text', text: 'Det här är en sammanfattning av de fem första delkapitlen i Materia. De handlar om vad allt omkring oss är byggt av och hur byggstenarna sitter ihop. Det mesta känner du igen. Här binds det ihop till en enda berättelse, och den börjar med en enkel idé: all materia består av atomer. Vid en kemisk reaktion byter atomerna plats och bildar nya ämnen, men de försvinner inte och inga nya skapas. Hur en atom reagerar bestäms av dess elektroner, särskilt de yttersta. Därför går det att förstå både periodiska systemet och de kemiska bindningarna utifrån samma sak: en atom med fullt yttersta skal är stabil, och när atomer reagerar får de ofta fulla skal.' },
        { typ: 'text', text: 'Det här repeterar du:' },
        { typ: 'punkter', punkter: [
          'materia, energi och de två principerna som alltid gäller',
          'skillnaden mellan en fysikalisk förändring och en kemisk reaktion',
          'atomens byggstenar, elektronskalen, isotoper och radioaktivitet',
          'grundämnen, kemiska föreningar, formler och balansering',
          'periodiska systemet och tre grundämnesfamiljer',
          'joner och de tre sorternas kemiska bindning'
        ] }
      ]
    },
    {
      id: 'materia-och-energi', titel: 'Materia och energi bevaras när ämnen förändras', numrerad: true,
      block: [
        { typ: 'rubrik', text: 'Två principer gäller vid alla reaktioner' },
        { typ: 'text', text: '*Materia* är allt som har massa och tar plats, och den består av mycket små partiklar, atomer. *Energi* är det som behövs för att något ska hända eller förändras. I kemin är rörelseenergi, värmeenergi, strålningsenergi och kemisk energi de viktigaste formerna. Kemisk energi finns lagrad i ämnen och kan frigöras när ämnen reagerar, till exempel när ved brinner.' },
        { typ: 'text', text: 'Två principer gäller alltid. Enligt *energiprincipen* kan energi varken skapas eller förstöras, bara omvandlas. När man säger att energin tar slut har den egentligen spridits ut, oftast som värme.' },
        { typ: 'text', text: 'Enligt *materiaprincipen* försvinner inga atomer vid en kemisk reaktion och inga nya bildas. Atomerna sätts bara ihop på nya sätt, och massan är lika stor före och efter. Ved verkar förlora massa när den brinner, men det beror på att gaserna som bildas försvinner ut i luften. Stålull som brinner får i stället större massa, eftersom syre från luften binds in.' },
        { typ: 'rubrik', text: 'Fysikaliska förändringar och kemiska reaktioner skiljer sig åt' },
        { typ: 'text', text: 'Vid en *fysikalisk förändring* är ämnet detsamma före och efter. Is som smälter är fortfarande vatten, och socker som löses i te är fortfarande socker. Många fysikaliska förändringar går att göra om. Vid en *kemisk reaktion* bildas nya ämnen med andra egenskaper, eftersom atomerna sätts ihop på nya sätt. Ved som brinner, järn som rostar och ett ägg som kokas är exempel. Tecken på en kemisk reaktion är att färgen ändras, att gas eller fasta klumpar bildas, att lukten ändras eller att värme eller ljus avges. Ett tecken är ändå inget säkert belägg. Det som avgör är om ett nytt ämne har bildats.' },
        { typ: 'rubrik', text: 'En reaktionsformel visar reaktionen på en rad' },
        { typ: 'text', text: 'En *reaktionsformel* visar en kemisk reaktion på en rad. *Utgångsämnena* står till vänster om pilen och *produkterna* till höger. Plustecknet betyder ”och”, och pilen betyder ”reagerar och bildar”. Kolets kretslopp kan beskrivas med tre sådana formler. Vid förbränning reagerar kol och syrgas och bildar koldioxid, och energi avges. Vid fotosyntesen bildar växten druvsocker och syrgas av koldioxid och vatten med hjälp av ljusenergi. Vid cellandningen bildas koldioxid och vatten av druvsocker och syrgas, och energi frigörs. Samma atomslag måste finnas på båda sidor om pilen, eftersom inga atomer försvinner. Därför kunde alkemisterna aldrig göra guld av bly. Energi kan skrivas med i formeln, men den är inget ämne.' },
        { typ: 'rubrik', text: 'Det här brukar proven pröva' },
        { typ: 'text', text: 'Den vanligaste frågan om det här delkapitlet är att förklara vad som händer med massan vid en reaktion. Svaret bygger alltid på materiaprincipen: atomerna finns kvar, och om massan verkar ändras har något kommit in från luften eller försvunnit ut i den. Ofta visas reaktionen som en bild med partiklar, och då gäller det att räkna atomerna före och efter.' }
      ]
    },
    {
      id: 'atomen', titel: 'Atomen består av en kärna och elektroner i skal', numrerad: true,
      block: [
        { typ: 'rubrik', text: 'Protonerna bestämmer atomslaget' },
        { typ: 'text', text: 'En atom har en *atomkärna* med *protoner* och *neutroner*, och *elektroner* som rör sig runt kärnan. De tre kallas *elementarpartiklar*. Protonerna är positivt laddade, elektronerna negativt laddade och neutronerna oladdade. Lika laddningar stöter bort varandra och olika laddningar dras till varandra, och det är dragningen mellan de positiva protonerna och de negativa elektronerna som håller ihop atomen. Inne i kärnan finns dessutom en stark kraft som håller ihop protonerna och neutronerna.' },
        { typ: 'text', text: 'Kärnan är mycket liten jämfört med hela atomen, men nästan all massa finns där, eftersom en elektron bara har omkring en tvåtusendel av en protons massa. Antalet protoner kallas *atomnummer*, och det bestämmer vilket atomslag atomen är. Kol har alltid sex protoner och syre alltid åtta. En hel atom har lika många elektroner som protoner och är därför neutral.' },
        { typ: 'rubrik', text: 'Elektronerna fyller skalen inifrån och ut' },
        { typ: 'text', text: 'Elektronerna finns i *elektronskal* på olika avstånd från kärnan, och skalen heter K, L, M och N inifrån och ut. Skalen fylls inifrån. K-skalet rymmer högst två elektroner och L-skalet högst åtta, och hos de tjugo första atomslagen får M-skalet åtta innan N-skalet börjar fyllas. Syre har atomnummer 8, så dess elektroner fördelas som 2 och 6. Natrium har atomnummer 11 och fördelningen 2, 8 och 1.' },
        { typ: 'text', text: 'Det yttersta skalet med elektroner kallas *valensskal*, och elektronerna där är *valenselektroner*. Syre har sex valenselektroner och natrium en. Valenselektronerna avgör hur en atom reagerar. En atom med fullt valensskal, som neon, är stabil. Natrium lämnar lätt sin enda valenselektron, och syre tar lätt upp två, så att båda får fulla skal. Skalmodellen är en förenkling, för i verkligheten rör sig elektronerna inte i banor.' },
        { typ: 'rubrik', text: 'Isotoper har olika många neutroner' },
        { typ: 'text', text: 'Atomers massa anges i *atommassenheten* u, och en proton och en neutron har vardera massan ungefär 1 u. *Masstalet* är antalet protoner plus antalet neutroner. Kol-12 har sex protoner och sex neutroner. Kol-14 har också sex protoner men åtta neutroner. Atomer av samma atomslag med olika många neutroner kallas *isotoper*. Antalet neutroner räknas ut som masstalet minus atomnumret. Eftersom isotoperna har lika många protoner och elektroner reagerar de på samma sätt. De flesta isotoper i naturen är stabila, men några, som kol-14, är instabila.' },
        { typ: 'rubrik', text: 'Radioaktiva isotoper sönderfaller' },
        { typ: 'text', text: 'En *radioaktiv* isotop har en instabil kärna som förr eller senare sönderfaller och sänder ut strålning. När kol-14 sönderfaller blir en neutron i kärnan till en proton, och en elektron skickas ut. Kärnan får då sju protoner och blir kväve-14. Ingen kan säga när en viss kärna sönderfaller, men för en stor mängd kärnor går det att säga hur lång tid det tar innan hälften har sönderfallit. Den tiden kallas *halveringstid*, och för kol-14 är den ungefär 5 700 år. Av 1 000 kärnor finns 500 kvar efter 5 700 år, 250 efter ytterligare lika lång tid och sedan 125. Strålningen kan skada levande celler och deras arvsmassa, och man skyddar sig med avstånd, skyddande material och kort tid. Strålning kan också vara till nytta. Med *kol-14-metoden* mäter forskare hur mycket kol-14 som finns kvar i något som har levt och kan på så sätt bestämma hur gammalt det är, ungefär 50 000 år bakåt.' },
        { typ: 'rubrik', text: 'Det här brukar proven pröva' },
        { typ: 'text', text: 'Proven brukar be dig para ihop elementarpartiklarna med deras laddning och plats, och förklara atomens uppbyggnad med en atommodell. För högre nivå behöver förklaringen använda skalen och valenselektronerna. Radioaktivitet kan också komma som en fråga om både risker och nytta, och då behöver du kunna resonera om båda sidorna, till exempel om strålningens skador och om kol-14-metoden.' }
      ]
    },
    {
      id: 'grundamnen', titel: 'Grundämnen och föreningar är byggda av atomslag', numrerad: true,
      block: [
        { typ: 'rubrik', text: 'Antalet olika atomslag avgör vad ämnet är' },
        { typ: 'text', text: 'En *molekyl* består av två eller flera atomer som sitter ihop. Siffrorna i en kemisk formel visar hur många atomer av varje atomslag som finns: H₂O har två väteatomer och en syreatom. Ett *grundämne* består av bara ett atomslag, till exempel syrgas, O₂. Det finns ungefär 90 grundämnen i naturen. En *kemisk förening* består av minst två olika atomslag, till exempel vatten. Föreningen har andra egenskaper än grundämnena den är byggd av, och atomslagen finns alltid i samma proportioner. Det är antalet olika atomslag som avgör om något är ett grundämne eller en förening, inte antalet atomer. O₂ är ett grundämne fast molekylen har två atomer.' },
        { typ: 'rubrik', text: 'Grundämnen delas in i metaller, icke-metaller och halvmetaller' },
        { typ: 'text', text: 'Ungefär tre fjärdedelar av grundämnena är *metaller*. De leder ström och värme bra, har metallglans och går att böja och dra ut till tråd. Nästan alla metaller är fasta, men kvicksilver är flytande. *Icke-metaller* leder oftast dåligt och är spröda när de är fasta, och många är gaser, som syre, kväve, väte och klor. Grafit, som är kol, är ett undantag som leder ström. *Halvmetaller*, som kisel, har egenskaper mittemellan, och kisel används i datorchip och solceller. Varje grundämne har en *kemisk beteckning* med en stor bokstav och ibland en liten. Många kommer från latin: Fe för järn, Cu för koppar och Au för guld.' },
        { typ: 'rubrik', text: 'Modeller och formler visar molekylerna på olika sätt' },
        { typ: 'text', text: 'En *pinn-kul-modell* visar atomerna som kulor och bindningarna som pinnar, och en *kalottmodell* visar molekylens form. Färgerna är överenskomna: kol är svart, väte vitt, syre rött och kväve blått. En *summaformel* visar vilka atomer som finns och hur många, till exempel CH₄ för metan. En *strukturformel* visar hur atomerna sitter ihop, till exempel H–O–H för vatten. I strukturformler har väte ett streck, syre två, kväve tre och kol fyra. Räkneorden mono, di, tri, tetra och penta i ett namn visar hur många atomer det finns av ett atomslag, så koldioxid, CO₂, har två syreatomer.' },
        { typ: 'rubrik', text: 'En balanserad formel har lika många atomer på båda sidor' },
        { typ: 'text', text: 'En reaktionsformel kan skrivas med kemiska formler i stället för med ord, till exempel C + O₂ → CO₂. En balanserad formel har lika många atomer av varje atomslag på båda sidor om pilen. Man balanserar med *koefficienter*, alltså siffror framför formlerna, och aldrig genom att ändra de små siffrorna, eftersom det skulle ändra vilket ämne det är. När väte och syre bildar vatten skrivs det 2 H₂ + O₂ → 2 H₂O. När metan brinner skrivs det CH₄ + 2 O₂ → CO₂ + 2 H₂O. *Formelmassan* är summan av atommassorna, och vatten har formelmassan 18 u. När formeln är balanserad är massan lika stor före och efter, och det är materiaprincipen uttryckt i siffror.' },
        { typ: 'rubrik', text: 'Det här brukar proven pröva' },
        { typ: 'text', text: 'Det här delkapitlet prövas mest inbakat i andra frågor. Du behöver kunna avgöra om en modell eller formel visar ett grundämne eller en förening, och para ihop modeller med formler. Balanseringen kommer tillbaka i Organisk kemi, där förbränningen av kolväten skrivs med formler.' }
      ]
    },
    {
      id: 'periodiska-systemet', titel: 'Periodiska systemet ordnar atomslagen efter deras elektroner', numrerad: true,
      block: [
        { typ: 'rubrik', text: 'Plats, period och grupp säger något om atomen' },
        { typ: 'text', text: '*Periodiska systemet* är en tabell över alla 118 kända atomslag, ordnade efter atomnummer. Mendelejev ordnade grundämnena 1869 och såg att egenskaperna återkom med jämna mellanrum. Han lämnade till och med tomma platser för grundämnen som ännu inte var upptäckta.' },
        { typ: 'text', text: 'Raderna kallas *perioder*, och perioden visar hur många skal atomen har elektroner i. Kolumnerna kallas *grupper*, och i huvudgrupperna visar gruppen hur många valenselektroner atomen har. Grundämnen i samma grupp har liknande egenskaper, eftersom de har lika många valenselektroner, och de bildar en *grundämnesfamilj*. Metallerna står till vänster och i mitten, icke-metallerna uppe till höger, och halvmetallerna längs en trappa mellan dem.' },
        { typ: 'rubrik', text: 'Tre familjer visar hur valenselektronerna styr' },
        { typ: 'text', text: '*Ädelgaserna* står i grupp 18: helium, neon, argon, krypton, xenon och radon. Deras atomer har fullt yttersta skal, åtta valenselektroner eller två för helium, och därför reagerar de nästan aldrig. När andra atomer får lika fullt skal kallas det *ädelgasstruktur*. Ädelgaserna används just för att de inte reagerar: helium i ballonger, neon i skyltar och argon som skyddsgas. Radon är radioaktivt och läcker in i hus från marken, och strålningen kan ge lungcancer.' },
        { typ: 'text', text: '*Alkalimetallerna* står i grupp 1: litium, natrium, kalium och rubidium. Väte står också i grupp 1 men är en icke-metall. Alkalimetallerna har en enda valenselektron som lätt lämnar atomen, och därför är de mycket reaktiva. De är mjuka, reagerar med vatten och bildar vätgas, och reaktionen blir häftigare längre ner i gruppen.' },
        { typ: 'text', text: '*Halogenerna* står i grupp 17: fluor, klor, brom och jod. De har sju valenselektroner och saknar bara en för fullt skal, så de reagerar också lätt. Halogen betyder saltbildare. Natrium och klor reagerar och bildar natriumklorid, koksalt, som har helt andra egenskaper än den mjuka metallen och den giftiga gasen. Klor dödar bakterier i bassänger och dricksvatten, och tandkräm innehåller fluorid, inte fluor.' },
        { typ: 'rubrik', text: 'Det här brukar proven pröva' },
        { typ: 'text', text: 'Proven har sällan frågat om periodiska systemet för sig. När det kommer gäller det oftast att förklara varför ädelgaserna inte reagerar eller varför alkalimetaller och halogener reagerar lätt. Förklaringen är alltid valenselektronerna och det fulla yttersta skalet.' }
      ]
    },
    {
      id: 'joner-och-bindningar', titel: 'Joner och bindningar håller ihop ämnena', numrerad: true,
      block: [
        { typ: 'rubrik', text: 'En jon har lämnat eller tagit upp elektroner' },
        { typ: 'text', text: 'En *jon* är en atom som har lämnat eller tagit upp elektroner och därför är laddad. Laddningen är antalet protoner minus antalet elektroner, och den skrivs uppe till höger om tecknet: Na⁺, Cl⁻, Mg²⁺ och O²⁻. Kärnan ändras inte, så jonen är samma atomslag som atomen. När natrium lämnar en elektron och klor tar upp en får båda jonerna fullt yttersta skal, alltså ädelgasstruktur. Metaller bildar positiva joner och icke-metaller negativa. Gruppen i periodiska systemet visar laddningen: grupp 1 ger plus ett, grupp 2 plus två, grupp 16 minus två och grupp 17 minus ett. Enkla negativa joner får ändelsen -id, så klor blir kloridjon. Sammansatta joner består av flera atomer med en gemensam laddning, till exempel hydroxidjon, ammoniumjon och nitratjon.' },
        { typ: 'rubrik', text: 'Tre sorters bindning beror på vilka atomer som möts' },
        { typ: 'text', text: 'Vilken bindning som bildas beror på valenselektronerna, och det avgörs av vilka sorters atomer som möts. När en metall reagerar med en icke-metall bildas joner, och dragningen mellan de positiva och negativa jonerna kallas *jonbindning*. Ett ämne med jonbindningar kallas jonförening eller salt. Jonerna sitter i ett regelbundet mönster, en jonkristall, och ett salt består inte av molekyler. Salter har hög smältpunkt, är spröda och leder ström när de är smälta eller lösta i vatten, eftersom jonerna då kan röra sig.' },
        { typ: 'text', text: 'När två icke-metallatomer möts delar de i stället på elektroner. Två delade elektroner kallas ett elektronpar, och bindningen kallas *kovalent bindning* eller elektronparbindning. I en strukturformel blir varje elektronpar ett streck, och syrgas har en dubbelbindning, O=O. I vattenmolekylen drar syreatomen hårdare i elektronerna, och eftersom molekylen är vinklad får den en svagt negativ och en svagt positiv sida. Den är *polär*.' },
        { typ: 'text', text: 'I en metall lämnar atomerna sina valenselektroner till hela metallen, och kvar blir positiva metalljoner med fria elektroner emellan. Dragningen mellan dem kallas *metallbindning*. De fria elektronerna förklarar varför metaller leder ström och värme, och varför de går att böja: lagren av metalljoner kan glida medan elektronerna håller ihop dem.' },
        { typ: 'rubrik', text: 'Det här brukar proven pröva' },
        { typ: 'text', text: 'Joner och bindningar prövas sällan i en egen fråga, men de finns inbakade i många andra. För att nå högre nivå i frågor om atomer, lösningar och salter behöver du förklara med elektroner och joner, till exempel att ett salt leder ström i vatten för att jonerna kan röra sig, eller att natrium och klor bildar joner för att båda får fullt yttersta skal.' }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Materia består av atomer. Vid en kemisk reaktion byter atomerna plats men försvinner inte, och energi omvandlas men försvinner inte.',
          'Protonerna bestämmer atomslaget, och valenselektronerna avgör hur atomen reagerar.',
          'Grundämnen har ett atomslag och föreningar minst två. En balanserad reaktionsformel har lika många atomer av varje slag på båda sidor.',
          'Periodiska systemet ordnar atomslagen så att perioden visar antalet skal och gruppen antalet valenselektroner.',
          'Metall och icke-metall ger jonbindning, icke-metall och icke-metall ger kovalent bindning, och metall och metall ger metallbindning.'
        ] }
      ]
    }
  ]
});
