/* 📗 ENKEL – ur doc/leveranser/livets-molekyler/Kap2-D6-C-Proteiner-alla-nivaer-v3.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Proteiner bygger och driver kroppen' },
        { typ: 'text', text: 'Dina muskler, ditt hår och din hud består till stor del av *proteiner|protein*. Även enzymerna som bryter ner maten är proteiner. Proteiner är organiska ämnen, precis som kolhydrater och fett. Men de innehåller också kväve. Proteiner byggs av små molekyler som heter *aminosyror|aminosyra*. Det som bestämmer vilket protein det blir är vilka aminosyror som sitter i kedjan, i vilken ordning de sitter och hur kedjan viks.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur en aminosyra är byggd, och vad *essentiella aminosyror|essentiell aminosyra* är',
          'hur aminosyror kopplas ihop med *peptidbindningar|peptidbindning*',
          'vad proteiner gör i kroppen, och vad *gluten* är',
          'vad som händer med proteiner när de värms, och vad *koagulera* betyder'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'aminosyror', titel: 'Aminosyror är proteinernas byggstenar',
      block: [
        { typ: 'rubrik', text: 'Proteiner innehåller kväve' },
        { typ: 'text', text: 'Kolhydrater och fett består av kol, väte och syre. Proteiner består också av kol, väte och syre, men de har dessutom kväve. Ibland har de svavel också. Kvävet sitter i aminosyrorna.' },
        { typ: 'rubrik', text: 'En aminosyra har två grupper' },
        { typ: 'text', text: 'En aminosyra har två funktionella grupper:' },
        { typ: 'punkter', punkter: [
          'En *karboxylgrupp*, COOH. Det är samma grupp som i de organiska syrorna.',
          'En *aminogrupp*, \\(\\ce{NH2}\\)⁠. Den består av en kväveatom och två väteatomer.'
        ] },
        { typ: 'text', text: 'Båda grupperna sitter på samma kolatom. På kolatomen sitter också en väteatom och en *sidokedja*. Sidokedjan skrivs ofta med bokstaven R.' },
        // [BILD K1: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-m8.svg', bredd: 640, hojd: 361, beskrivning: 'En aminosyra. I mitten en kolatom med fyra bindningar: en aminogrupp till vänster med blå kväveatom, en karboxylgrupp till höger med röda syreatomer, en sidokedja märkt R uppåt och en väteatom nedåt.', bildtext: 'En syragrupp åt ena hållet, en basgrupp åt det andra. Och en ruta som är olika för varje aminosyra.' },
        { typ: 'rubrik', text: 'Sidokedjan gör aminosyrorna olika' },
        { typ: 'text', text: 'Alla aminosyror är byggda på samma sätt. Det enda som är olika är sidokedjan. Vissa sidokedjor är små och andra stora. Vissa dras till vatten och andra inte. I människans proteiner finns tjugo olika aminosyror.' },
        { typ: 'rubrik', text: 'Nio aminosyror måste du äta' },
        { typ: 'text', text: 'Kroppen kan själv göra elva av de tjugo aminosyrorna. De nio andra kan kroppen inte göra. De måste finnas i maten, och de kallas essentiella aminosyror. Essentiell betyder nödvändig. Kött, fisk, ägg och mjölk innehåller alla nio. I växter saknas ofta någon av dem. Den som äter vegetariskt behöver därför blanda olika växter, till exempel bönor och bröd.' }
      ]
    },
    {
      id: 'kedjor', titel: 'Aminosyror kopplas ihop till långa kedjor',
      block: [
        { typ: 'rubrik', text: 'Två aminosyror kopplas ihop' },
        { typ: 'text', text: 'Så här kopplas två aminosyror ihop:' },
        { typ: 'numrerad', punkter: [
          'Den ena aminosyran lämnar en OH-grupp från sin karboxylgrupp.',
          'Den andra aminosyran lämnar en väteatom från sin aminogrupp.',
          'OH och H blir en vattenmolekyl, \\(\\ce{H2O}\\)⁠.'
        ] },
        // [BILD K2: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-m7.svg', bredd: 640, hojd: 390, beskrivning: 'Två aminosyror kopplas ihop, steg 1 och 2. Den vänstra lämnar en OH-grupp från sin karboxylgrupp och den högra en väteatom från sin aminogrupp. De bildar en vattenmolekyl som lämnar.', bildtext: 'Tredje gången samma sak. OH och H lämnar som vatten, och molekylerna sitter ihop.' },
        { typ: 'text', text: 'Sedan sitter aminosyrorna ihop. Kolatomen i den ena är bunden till kväveatomen i den andra. Bindningen kallas peptidbindning. Det är tredje gången du ser samma slags reaktion. Esterbindningen och glykosidbindningen bildades på samma sätt. Två molekyler kopplas ihop, och en vattenmolekyl lämnar. Det kallas en kondensationsreaktion.' },
        // [BILD K7: ny k6-m7b, Steg 3. Som i Standard. Bildtext Enkel: ”Kolatomen och kväveatomen sitter ihop. Bindningen mellan dem är peptidbindningen.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-m7b.svg', bredd: 540, hojd: 276, beskrivning: 'Två aminosyror kopplas ihop, steg 3. Kvar blir en peptidbindning mellan karboxylgruppens kolatom och aminogruppens kväveatom. Under står ordreaktionen aminosyra plus aminosyra ger peptid och vatten.', bildtext: 'Kolatomen och kväveatomen sitter ihop. Bindningen mellan dem är peptidbindningen.' },
        { typ: 'rubrik', text: 'Ordningen är det viktiga' },
        { typ: 'text', text: 'Många aminosyror kan kopplas ihop till en lång kedja. Ett protein består av en eller flera sådana kedjor. Små proteiner har ungefär femtio aminosyror. Det största proteinet i kroppen har över trettiotusen. Men det viktigaste är ordningen. Om samma aminosyror sitter i en annan ordning blir det ett helt annat protein.' },
        { typ: 'rubrik', text: 'Kedjan viks ihop' },
        { typ: 'text', text: 'En lång kedja av aminosyror fungerar inte förrän den har vikts ihop till en bestämd form. Sidokedjorna styr hur kedjan viks. De som inte dras till vatten hamnar inuti. De som dras till vatten hamnar utanpå. Svaga bindningar mellan olika delar av kedjan håller formen på plats. Formen bestämmer vad proteinet kan göra.' },
        // [BILD K3: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-m9.svg', bredd: 580, hojd: 466, beskrivning: 'Tre steg. Först fem lösa aminosyror, sedan samma fem hopkopplade till en rak kedja, sist kedjan vikt till en tredimensionell form med streckade linjer som visar svaga bindningar mellan delar av kedjan.', bildtext: 'Först byggs kedjan. Sedan viks den — och det är formen som gör nytta.' }
      ]
    },
    {
      id: 'roller', titel: 'Proteinerna har många uppgifter i kroppen',
      block: [
        { typ: 'rubrik', text: 'Proteiner bygger, transporterar och skyddar' },
        { typ: 'text', text: 'Kroppen behöver proteiner till nästan allt. Här är några exempel:' },
        { typ: 'punkter', punkter: [
          'Byggnadsmaterial. Muskler är till stor del proteiner. Hår och naglar består av ett protein som heter keratin. Huden och senorna är starka tack vare ett protein som heter kollagen.',
          'Enzymer. Nästan alla enzymer är proteiner. De gör att reaktionerna i kroppen går fort. Mer om det i text D.',
          'Transport. Hemoglobin är ett protein i blodet som bär syre från lungorna till cellerna.',
          'Försvar. Antikroppar är proteiner som hjälper kroppen att bekämpa bakterier och virus.',
          'Signaler. Vissa hormoner är proteiner, till exempel insulin.'
        ] },
        { typ: 'text', text: 'Kroppen bygger hela tiden om sina proteiner. Därför behöver du få nya aminosyror med maten.' },
        { typ: 'rubrik', text: 'Gluten gör degen seg' },
        { typ: 'text', text: '*Gluten* är proteiner som finns i vete, råg och korn. När du blandar mjöl och vatten och knådar degen, kopplas glutenproteinerna ihop till ett nät. Nätet gör degen seg, så att den går att töja. Nätet håller också kvar gasen som jästen bildar. Därför blir brödet luftigt. Vissa människor tål inte gluten. Glutenet skadar deras tarm, och de måste äta glutenfri mat.' },
        // [BILD K4: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-c1.webp', bredd: 1536, hojd: 1024, beskrivning: 'Två händer drar ut en bit deg till en tunn hinna som inte går sönder.', bildtext: 'Gluten gör att degen kan töjas utan att gå sönder.' }
      ]
    },
    {
      id: 'koagulering', titel: 'Värme förstör proteinets form',
      block: [
        { typ: 'rubrik', text: 'Formen går sönder men kedjan finns kvar' },
        { typ: 'text', text: 'Om ett protein tappar sin form kallas det *denaturering*. Kedjan av aminosyror är fortfarande hel. Det är bara formen som går sönder. Men utan sin form fungerar proteinet inte längre.' },
        { typ: 'rubrik', text: 'Proteinet koagulerar' },
        { typ: 'text', text: 'Formen hålls ihop av svaga bindningar. Därför räcker det med värme för att den ska gå sönder. Syror och vissa metaller, som bly och kvicksilver, kan också förstöra formen. Då händer detta:' },
        { typ: 'numrerad', punkter: [
          'Kedjorna vecklas ut.',
          'Kedjorna fastnar i varandra.',
          'De bildar klumpar.'
        ] },
        { typ: 'text', text: 'Det kallas att proteinet *koagulerar*. När du steker ett ägg koagulerar äggvitan. Den går från genomskinlig och rinnig till vit och fast. Mjölk som blir sur koagulerar också.' },
        { typ: 'text', text: 'Att koagulera är inte samma sak som att lösas upp. När socker löses i vatten är sockermolekylerna hela. Om vattnet avdunstar får du tillbaka sockret. När äggvitan koagulerar har proteinerna ändrat form och fastnat i varandra. Ett stekt ägg kan inte bli rått igen.' },
        // [BILD K5: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-m10.svg', bredd: 680, hojd: 285, beskrivning: 'Till vänster ett veckat protein som fungerar, till höger samma kedja uppveckad och utan form. Kedjan är hel i båda bilderna. En överkryssad pil tillbaka visar att det oftast inte går att ångra.', bildtext: 'Kedjan är hel i båda bilderna. Det som försvunnit är formen.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: proteiner är långa kedjor av aminosyror. Ordningen på aminosyrorna och formen på kedjan bestämmer vad proteinet gör. Värme kan förstöra formen, och då koagulerar proteinet.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Proteiner innehåller kväve, utöver kol, väte och syre. De byggs av aminosyror.',
          'En aminosyra har en karboxylgrupp, en aminogrupp och en sidokedja. Det finns tjugo aminosyror. Nio av dem måste du få från maten.',
          'Aminosyror kopplas ihop med peptidbindningar, och vatten lämnar. Ordningen bestämmer vilket protein det blir. Kedjan viks till en form.',
          'Proteiner bygger kroppen, är enzymer, bär syre, försvarar kroppen och fungerar som hormoner.',
          'Gluten är proteiner i vete, råg och korn som gör degen seg.',
          'Värme förstör proteinets form, och proteinet koagulerar. Det går oftast inte att ångra.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
