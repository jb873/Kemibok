/* 📘 STANDARD – ur doc/leveranser/kolvaten/Kap2-D2-D-Polymerer-alla-nivaer-v3.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Små molekyler kan bli mycket stora' },
        { typ: 'text', text: 'Plast, gummi, nylon och de flesta material vi kallar syntetiska bygger på samma idé: många små molekyler kopplas samman till mycket stora. De stora molekylerna kan bestå av tusentals upprepade delar.' },
        { typ: 'text', text: 'Polymerer är den sista följden av den egenskap du följt genom hela kapitlet. Kolatomer kan binda starkt till varandra. Först såg du korta och långa kolkedjor. Nu ser du hur hela molekyler kopplas samman så att kedjorna blir enorma.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad en *monomer* och en *polymer* är',
          'hur eten blir polyeten genom *polymerisation*',
          'vilka plaster vi använder i vardagen, och varför plast bryts ner långsamt'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'polymer', titel: 'Många små molekyler kan kopplas ihop till en lång kedja',
      block: [
        { typ: 'rubrik', text: 'En polymer är en kedja av upprepade enheter' },
        { typ: 'text', text: 'En liten molekyl som kan byggas ihop till en stor kallas en *monomer*. Mono betyder en. När många monomerer kopplas samman bildas en *polymer*, och poly betyder många.' },
        { typ: 'text', text: 'En polymer är alltså en mycket stor molekyl som består av ett stort antal upprepade enheter. Kedjan kan innehålla tusentals sådana enheter. Man kan tänka på monomererna som länkar. En ensam länk är liten. Tusentals likadana länkar kopplade efter varandra blir en mycket lång kedja, och det är den kedjan som är polymermolekylen.' },
        // [BILD D1: befintlig k2-d1, Monomer och polymer. Alt och bildtexter oförändrade]
        { typ: 'figur', namn: 'bild', bild: 'img/k2-d1.svg', bredd: 760, hojd: 224, beskrivning: 'Överst fem likadana fristående enheter med lediga bindningar åt sidorna, märkta monomerer. Under dem samma fem enheter sammankopplade till en kedja som fortsätter åt höger, märkt polymer.', bildtext: 'Monomererna är byggstenarna, och den långa kedjan de bildar är polymeren.' },
        { typ: 'rubrik', text: 'Polymerer finns också i naturen' },
        { typ: 'text', text: 'Polymerer är inte en mänsklig uppfinning. Cellulosa och stärkelse, som du mötte i texten om fotosyntes, är polymerer av glukos. Proteiner är polymerer av aminosyror. De naturliga polymererna kan du läsa mer om i delkapitlet om livets molekyler. Kemisterna använde alltså en princip som redan fanns i levande organismer.' },
        { typ: 'rubrik', text: 'Den långa kedjan ger materialet dess egenskaper' },
        { typ: 'text', text: 'En liten molekyl kan lätt röra sig förbi sina grannar. En lång polymermolekyl har kontakt med många andra molekyler längs hela sin kedja. Kedjorna ligger intill varandra, trasslar in sig och håller fast vid varandra. Det gör att polymermaterial blir sega, formbara och tåliga.' },
        { typ: 'text', text: 'Det är samma princip som när du jämförde kolväten: längre molekyler hålls fast bättre av sina grannar, och därför har de högre kokpunkt. Hos polymererna har molekylerna blivit så stora att principen inte bara avgör kokpunkten, utan hela materialets egenskaper.' }
      ]
    },
    {
      id: 'polymerisation', titel: 'Eten polymeriserar när dubbelbindningen öppnas',
      block: [
        { typ: 'rubrik', text: 'Dubbelbindningen öppnas och blir två nya bindningar' },
        { typ: 'text', text: 'Ett viktigt sätt att framställa polymerer är att utgå från molekyler med en dubbelbindning mellan två kolatomer. Ta eten, \\(\\ce{C2H4}\\)⁠. De två kolatomerna sitter ihop med en dubbelbindning, och varje kolatom bär dessutom två väteatomer.' },
        { typ: 'text', text: 'När eten polymeriserar öppnas en del av dubbelbindningen, så att bindningen mellan kolatomerna blir enkel. Då har varje kolatom en bindning över, och den används till att binda till en kolatom i nästa etenmolekyl. När många etenmolekyler gör samma sak kopplas de samman efter varandra till en lång kedja.' },
        { typ: 'text', text: 'Kolatomerna får inte fler än fyra bindningar. Varje kolatom har fortfarande fyra sammanlagt. Det som ändras är hur de är fördelade. Processen kallas *polymerisation*.' },
        // [BILD D2: befintlig k2-d2, Eten polymeriserar. Alt och bildtexter oförändrade]
        { typ: 'figur', namn: 'bild', bild: 'img/k2-d2.svg', bredd: 760, hojd: 380, beskrivning: 'Överst tre etenmolekyler, var och en med en dubbelbindning där det ena strecket är grönt. Under dem samma tre molekyler sammankopplade till en kedja, där de gröna strecken nu sitter mellan molekylerna i stället för inom dem.', bildtext: 'Den bindning som ingick i dubbelbindningen används nu till att koppla samman molekylerna.' },
        { typ: 'rubrik', text: 'Den här sortens polymerisation kräver en dubbelbindning' },
        { typ: 'text', text: 'Här får begreppet omättad sin användning. Alkanerna är mättade. De har bara enkelbindningar och inga bindningar över, och därför kan de inte kopplas samman på det här sättet. Alkenerna är omättade. Dubbelbindningen kan öppnas, precis som vid additionsreaktionen i förra texten, och användas till nya bindningar mellan molekylerna.' },
        { typ: 'text', text: 'Alla polymerer bildas inte på det här sättet. Cellulosa, proteiner och plasten PET i dryckesflaskor bildas på ett annat sätt. Där binds monomererna ihop utan att någon dubbelbindning öppnas, och en liten molekyl, oftast vatten, avgår vid varje koppling. Men alla plaster i den här texten görs av monomerer med en dubbelbindning.' },
        { typ: 'rubrik', text: 'Eten blir polyeten' },
        { typ: 'text', text: 'När många etenmolekyler kopplas samman bildas *polyeten*. Eten är monomeren, polyeten är polymeren, och förleden poly- talar om att materialet består av många sammankopplade enheter.' },
        { typ: 'text', text: 'Polyeten är en av världens mest använda plaster. Den finns i plastpåsar, flaskor, dunkar, förpackningar och plastfilm. Det som började som en gas har alltså blivit ett fast material. Atomerna är desamma, men molekylerna har blivit mycket större.' }
      ]
    },
    {
      id: 'plaster', titel: 'Polyeten och andra vanliga polymerer',
      block: [
        { typ: 'rubrik', text: 'Olika monomerer ger olika plaster' },
        { typ: 'text', text: 'Polyeten är bara en av många syntetiska polymerer. Med olika monomerer får man polymerer med olika struktur och därmed olika egenskaper.' },
        { typ: 'text', text: 'Polyeten tillverkas av eten, polypropen av propen och polystyren av styren. PVC framställs av vinylklorid och skiljer sig från de övriga genom att den också innehåller kloratomer. En plast kan vara mjuk och böjlig, en annan styv och hård, en tredje möjlig att dra ut till fibrer. Skillnaden ligger i monomeren.' },
        // [BILD D3: befintlig k2-d3, Fyra vanliga plaster. Alt och bildtexter oförändrade]
        { typ: 'figur', namn: 'bild', bild: 'img/k2-d3.svg', bredd: 760, hojd: 328, beskrivning: 'En tabell med fyra plaster. För varje plast står förkortningen, vilken monomer den tillverkas av, och vad den används till. PVC-raden är markerad och innehåller även klor.', bildtext: 'Olika monomerer ger polymerer med olika egenskaper och olika användningsområden.' },
        { typ: 'rubrik', text: 'De här plasterna kan smältas om' },
        { typ: 'text', text: 'Polyeten, polypropen och polystyren mjuknar när de värms upp. Kedjorna glider då lättare förbi varandra, och plasten kan formas om. När den kyls blir den fast igen. Därför kan de här plasterna smältas ner och göras om till nya föremål när de återvinns.' },
        { typ: 'rubrik', text: 'Långa kedjor bryts ner långsamt' },
        { typ: 'text', text: 'Många syntetiska polymerer är mycket hållbara. Det är en fördel i en produkt som ska hålla länge, och ett problem när produkten kastas. Naturens nedbrytare kan bryta ner stärkelse, cellulosa och proteiner, men nästan inga organismer kan bryta ner de långa kolvätekedjorna i plast. Därför kan plast finnas kvar i miljön mycket länge. Solljus, värme och slitage delar den i allt mindre bitar. Vad det innebär för miljön kan du läsa om i kapitlet om hållbar utveckling.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En polymer är en mycket stor molekyl av många sammankopplade monomerer. Cellulosa, stärkelse och proteiner är naturliga polymerer.',
          'När eten polymeriserar öppnas dubbelbindningen, och etenmolekylerna binds samman till polyeten.',
          'Den här sortens polymerisation kräver en dubbelbindning. Andra polymerer, som cellulosa och PET, bildas på andra sätt.',
          'Polyeten, polypropen, polystyren och PVC görs av olika monomerer och har olika egenskaper och användning.',
          'Polyeten, polypropen och polystyren kan smältas om och återvinnas. Plast bryts ner mycket långsamt i naturen.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
