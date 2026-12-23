/* 📘 STANDARD – ur doc/leveranser/livets-molekyler/Kap2-D6-C-Proteiner-alla-nivaer-v3.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Proteiner bygger och driver kroppen' },
        { typ: 'text', text: 'Muskler, hår, hud och de enzymer som bryter ner maten består av *proteiner|protein*. Proteiner är organiska ämnen, precis som kolhydrater och fetter, men de innehåller dessutom kväve. De byggs av små molekyler som kallas *aminosyror|aminosyra*. Vilket protein det blir avgörs av vilka aminosyror som ingår, i vilken ordning de sitter och hur kedjan viks.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur en aminosyra är uppbyggd, och vad *essentiella aminosyror|essentiell aminosyra* är',
          'hur aminosyror kopplas ihop till proteiner med *peptidbindningar|peptidbindning*',
          'vilka roller proteiner har i kroppen, och vad *gluten* är',
          'vad som händer med ett protein vid upphettning, och vad *koagulera* betyder'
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
        { typ: 'text', text: 'Kolhydrater och fetter består av kol, väte och syre. Proteiner innehåller dessutom kväve, och ibland svavel. Kvävet sitter i aminosyrorna, och det är kvävet som skiljer proteinerna från kolhydraterna och fetterna.' },
        { typ: 'rubrik', text: 'En aminosyra har två funktionella grupper' },
        { typ: 'text', text: 'En aminosyra har två funktionella grupper. Den ena är en *karboxylgrupp*, COOH, samma grupp som i de organiska syrorna. Den andra är en *aminogrupp*, \\(\\ce{NH2}\\)⁠, med en kväveatom och två väteatomer. Grupperna sitter på samma kolatom. Till kolatomen är också en väteatom bunden, och en *sidokedja*. Sidokedjan brukar skrivas med bokstaven R.' },
        // [BILD K1: befintlig k6-m8, En aminosyra. Oförändrad. Alt och bildtexter oförändrade]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-m8.svg', bredd: 640, hojd: 361, beskrivning: 'En aminosyra. I mitten en kolatom med fyra bindningar: en aminogrupp till vänster med blå kväveatom, en karboxylgrupp till höger med röda syreatomer, en sidokedja märkt R uppåt och en väteatom nedåt.', bildtext: 'Aminosyran har två funktionella grupper samtidigt. Sidokedjan avgör vilken aminosyra det är.' },
        { typ: 'rubrik', text: 'Sidokedjan skiljer aminosyrorna åt' },
        { typ: 'text', text: 'Alla aminosyror har samma grundform. Det enda som skiljer dem åt är sidokedjan. Vissa sidokedjor är små, andra stora. Vissa dras till vatten, andra inte. I människans proteiner finns tjugo olika aminosyror.' },
        { typ: 'rubrik', text: 'Nio aminosyror måste finnas i maten' },
        { typ: 'text', text: 'Kroppen kan själv tillverka elva av de tjugo aminosyrorna, om den har tillgång till kväve och andra byggstenar. De nio andra kan kroppen inte tillverka. De måste finnas i maten och kallas essentiella aminosyror. Aminosyror som kroppen kan tillverka själv kallas icke-essentiella. Kött, fisk, ägg och mjölk innehåller alla nio essentiella aminosyror. I växter saknas ofta någon av dem, och därför behöver den som äter vegetariskt kombinera olika växter, till exempel baljväxter och spannmål.' }
      ]
    },
    {
      id: 'kedjor', titel: 'Aminosyror kopplas ihop till långa kedjor',
      block: [
        { typ: 'rubrik', text: 'Karboxylgruppen binds till aminogruppen' },
        { typ: 'text', text: 'Två aminosyror kopplas ihop i tre steg:' },
        { typ: 'numrerad', punkter: [
          'Från den enas karboxylgrupp lämnar en OH-grupp.',
          'Från den andras aminogrupp lämnar en väteatom.',
          'OH och H bildar tillsammans en vattenmolekyl, \\(\\ce{H2O}\\)⁠.'
        ] },
        // [BILD K2: befintlig k6-m7, Två aminosyror kopplas ihop, steg 1–2 (k6-m7 delad i två, 12 px-regeln). Bildtext Standard: ”Karboxylgruppen lämnar OH och aminogruppen lämnar H. Tillsammans blir de en vattenmolekyl.” Bildtext Enkel: ”Tredje gången samma sak. OH och H lämnar som vatten, och molekylerna sitter ihop.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-m7.svg', bredd: 640, hojd: 390, beskrivning: 'Två aminosyror kopplas ihop, steg 1 och 2. Den vänstra lämnar en OH-grupp från sin karboxylgrupp och den högra en väteatom från sin aminogrupp. De bildar en vattenmolekyl som lämnar.', bildtext: 'Karboxylgruppen lämnar OH och aminogruppen lämnar H. Tillsammans blir de en vattenmolekyl.' },
        { typ: 'text', text: 'Där vattnet lämnade binds kolatomen i den ena aminosyran till kväveatomen i den andra. Den nya bindningen kallas peptidbindning. Det är tredje gången du ser samma slags reaktion. Esterbindningen och glykosidbindningen bildades också genom att två molekyler kopplades ihop medan en vattenmolekyl lämnade. Det är en kondensationsreaktion.' },
        // [BILD K7: ny k6-m7b, Två aminosyror kopplas ihop, steg 3 (k6-m7 delad i två, 12 px-regeln). Bildtext Standard: ”Karboxylgruppen binder till aminogruppen. Bindningen kallas peptidbindning.” (flyttad från K2)]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-m7b.svg', bredd: 540, hojd: 276, beskrivning: 'Två aminosyror kopplas ihop, steg 3. Kvar blir en peptidbindning mellan karboxylgruppens kolatom och aminogruppens kväveatom. Under står ordreaktionen aminosyra plus aminosyra ger peptid och vatten.', bildtext: 'Karboxylgruppen binder till aminogruppen. Bindningen kallas peptidbindning.' },
        { typ: 'rubrik', text: 'Ordningen avgör vilket protein det blir' },
        { typ: 'text', text: 'Många aminosyror med peptidbindningar emellan bildar en lång kedja. Ett protein består av en eller flera sådana kedjor. Små proteiner har omkring femtio aminosyror, och det största proteinet i människokroppen har över trettiotusen. Det viktigaste är ändå ordningen. Samma aminosyror i en annan ordning ger ett helt annat protein.' },
        { typ: 'rubrik', text: 'Kedjan viks till en bestämd form' },
        { typ: 'text', text: 'En lång kedja av aminosyror fungerar inte som protein förrän den har vikts till en bestämd form. Det är sidokedjorna som styr veckningen. Sidokedjor som inte dras till vatten hamnar inuti, och sidokedjor som dras till vatten hamnar utanpå. Svaga bindningar mellan olika delar av kedjan håller formen på plats. Formen avgör vad proteinet kan göra. Det är därför ett protein kan vara ett starkt byggnadsmaterial medan ett annat kan bära syre.' },
        // [BILD K3: befintlig k6-m9, Från aminosyror till veckat protein. Ändras: alt ”… med streckade linjer som visar var den hålls ihop.” → ”… med streckade linjer som visar svaga bindningar mellan delar av kedjan.” Bildtexter oförändrade]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-m9.svg', bredd: 580, hojd: 466, beskrivning: 'Tre steg. Först fem lösa aminosyror, sedan samma fem hopkopplade till en rak kedja, sist kedjan vikt till en tredimensionell form med streckade linjer som visar svaga bindningar mellan delar av kedjan.', bildtext: 'Ordningen mellan aminosyrorna bestämmer hur kedjan viks, och veckningen bestämmer funktionen.' }
      ]
    },
    {
      id: 'roller', titel: 'Proteinerna har många uppgifter i kroppen',
      block: [
        { typ: 'rubrik', text: 'Proteiner bygger, transporterar och skyddar' },
        { typ: 'text', text: 'Kroppen behöver proteiner för att bygga och reparera sig själv, och för nästan allt som sker i cellerna. Några exempel:' },
        { typ: 'punkter', punkter: [
          'Byggnadsmaterial. Muskler består till stor del av proteiner. Keratin bygger upp hår och naglar, och kollagen gör hud och senor starka.',
          'Enzymer. Nästan alla enzymer är proteiner. De gör att kroppens reaktioner går snabbt nog. Du läser om dem i text D.',
          'Transport. Hemoglobinet i de röda blodkropparna är ett protein som bär syre från lungorna till cellerna.',
          'Försvar. Antikroppar är proteiner som känner igen och hjälper till att oskadliggöra bakterier och virus.',
          'Signaler. Vissa hormoner är proteiner. Insulin är ett litet protein med 51 aminosyror.'
        ] },
        { typ: 'text', text: 'Eftersom proteinerna hela tiden byggs om behöver kroppen få nya aminosyror med maten.' },
        { typ: 'rubrik', text: 'Gluten gör degen seg' },
        { typ: 'text', text: '*Gluten* är en blandning av proteiner som finns i vete, råg och korn. När mjöl blandas med vatten och knådas kopplas glutenproteinerna ihop till ett segt och töjbart nätverk. Nätverket håller kvar gasen som jästen bildar, så att degen jäser och brödet blir luftigt i stället för att sjunka ihop. Vissa människor tål inte gluten. Hos dem skadas tarmen av glutenet, och de måste äta glutenfri mat.' },
        // [BILD K4: ny k6-c1, Gluten. AI-foto: två händer som drar ut en bit vetedeg så att den töjs till en tunn, nästan genomskinlig hinna utan att gå sönder. Ljus bakgrund, mjöl på bänken. Alt: ”Två händer drar ut en bit deg till en tunn hinna som inte går sönder.” Bildtext Standard: ”Glutenet gör degen seg och töjbar, så att den kan hålla kvar gasen när brödet jäser.” Bildtext Enkel: ”Gluten gör att degen kan töjas utan att gå sönder.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-c1.webp', bredd: 1536, hojd: 1024, beskrivning: 'Två händer drar ut en bit deg till en tunn hinna som inte går sönder.', bildtext: 'Glutenet gör degen seg och töjbar, så att den kan hålla kvar gasen när brödet jäser.' }
      ]
    },
    {
      id: 'koagulering', titel: 'Värme förstör proteinets form',
      block: [
        { typ: 'rubrik', text: 'Formen går sönder men kedjan finns kvar' },
        { typ: 'text', text: 'När ett protein förlorar sin veckade form kallas det *denaturering*. Kedjan av aminosyror går inte sönder, och peptidbindningarna sitter kvar. Det är formen som går förlorad. Det räcker för att proteinet ska sluta fungera.' },
        { typ: 'rubrik', text: 'Proteinet koagulerar' },
        { typ: 'text', text: 'Formen hålls på plats av svaga bindningar. Därför räcker det med värme för att den ska gå sönder. Även syror och vissa metalljoner, till exempel joner av bly och kvicksilver, kan förstöra formen. När kedjorna vecklas ut fastnar de i varandra och bildar klumpar. Det kallas att proteinet *koagulerar*. När ett ägg steks koagulerar proteinerna i äggvitan, och den går från genomskinlig och rinnig till vit och fast. När mjölk blir sur koagulerar proteinerna i mjölken på samma sätt.' },
        { typ: 'text', text: 'Att koagulera är något annat än att lösas upp. När socker löses i vatten är sockermolekylerna oförändrade, och sockret kan fås tillbaka genom att vattnet avdunstar. När ett protein koagulerar har molekylerna ändrat form och klumpat ihop sig. Ett stekt ägg kan inte bli rått igen.' },
        // [BILD K5: befintlig k6-m10, Denaturering. Oförändrad. Alt och bildtexter oförändrade]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-m10.svg', bredd: 680, hojd: 285, beskrivning: 'Till vänster ett veckat protein som fungerar, till höger samma kedja uppveckad och utan form. Kedjan är hel i båda bilderna. En överkryssad pil tillbaka visar att det oftast inte går att ångra.', bildtext: 'Vid denaturering bryts inte peptidbindningarna. Det är de svaga bindningarna som håller veckningen som ger vika.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Proteiner innehåller kol, väte, syre och kväve. De byggs av aminosyror.',
          'En aminosyra har en karboxylgrupp, en aminogrupp och en sidokedja. Det finns tjugo aminosyror i människans proteiner. Nio är essentiella och måste finnas i maten.',
          'Aminosyror kopplas ihop med peptidbindningar. En vattenmolekyl lämnar för varje bindning. Ordningen avgör vilket protein det blir, och kedjan viks till en form som avgör vad proteinet gör.',
          'Proteiner är byggnadsmaterial, enzymer, transportmolekyler, antikroppar och hormoner.',
          'Gluten är proteiner i vete, råg och korn som gör degen seg. Vissa människor tål inte gluten.',
          'Värme, syror och vissa metalljoner förstör proteinets form. Proteinet koagulerar, och det går oftast inte att ångra.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
