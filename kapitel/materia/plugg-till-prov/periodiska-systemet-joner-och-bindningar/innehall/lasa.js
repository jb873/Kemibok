/* Läsa-boken – skriven av verktyg/plugg-lasbok.js ur doc/leveranser/plugg/Plugg-Materia-1B-Periodiska-systemet-joner-och-bindningar-v1.md. Ändra inte här: ändra källan och kör
 * verktyget. Texten är den godkända leveransen, ordagrant. */
Bok.niva('repetitionsbok', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Elektronerna förklarar både tabellen och bindningarna' },
        { typ: 'text', text: 'Det här är en sammanfattning av delkapitel 4 och 5 i Materia. De bygger på en enda idé från atomen: hur en atom reagerar bestäms av dess elektroner, särskilt de yttersta. Därför går det att förstå både periodiska systemet och de kemiska bindningarna utifrån samma sak. En atom med fullt yttersta skal är stabil, och när atomer reagerar får de ofta fulla skal.' },
        { typ: 'text', text: 'Det här repeterar du:' },
        { typ: 'punkter', punkter: [
          'periodiska systemet och tre grundämnesfamiljer',
          'joner och de tre sorternas kemiska bindning'
        ] }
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
          'Valenselektronerna avgör hur en atom reagerar, och en atom med fullt yttersta skal är stabil.',
          'Periodiska systemet ordnar atomslagen så att perioden visar antalet skal och gruppen antalet valenselektroner.',
          'Metall och icke-metall ger jonbindning, icke-metall och icke-metall ger kovalent bindning, och metall och metall ger metallbindning.'
        ] }
      ]
    }
  ]
});
