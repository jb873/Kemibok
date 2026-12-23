/* 📘 STANDARD – ur doc/leveranser/livets-molekyler/Kap2-D6-B-Fetter-alla-nivaer-v3.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Smör är fast och olivolja är flytande' },
        { typ: 'text', text: 'Smör, olivolja och fettet i fisk ser olika ut, men alla är fetter. Fetter är byggda enligt samma princip: glycerol och tre fettsyror. Det är fettsyrorna som avgör om fettet är fast eller flytande, och om det är mättat eller omättat. Fett är viktigt för både människor och djur, och fetterna i maten skiljer sig åt på sätt som spelar roll för hälsan.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur ett fett är uppbyggt, och varför fett är viktigt för människor och djur',
          'vad *mättade|mättad fettsyra*, *omättade|omättad fettsyra* och *fleromättade fettsyror|fleromättad fettsyra* är, och varför de ger fasta eller flytande fetter',
          'vad *vegetabiliska|vegetabiliskt fett* och *animaliska fetter|animaliskt fett* är',
          'hur olja blir fast fett genom *härdning*, och vad *transfett* och *omega-3* är'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'uppbyggnad', titel: 'Fett är glycerol med tre fettsyror',
      block: [
        { typ: 'rubrik', text: 'Ett fett är en ester' },
        { typ: 'text', text: 'I delkapitlet om organiska syror och estrar läste du att ett fett bildas när glycerol reagerar med tre fettsyror. Glycerol har tre OH-grupper, och varje OH-grupp bildar en esterbindning med en fettsyras karboxylgrupp. Tre vattenmolekyler lämnar. En fettmolekyl kallas därför också en *triglycerid*.' },
        { typ: 'rubrik', text: 'Fettsyrorna avgör egenskaperna' },
        { typ: 'text', text: 'En *fettsyra* är en lång kolkedja med en karboxylgrupp i ena änden. I vanliga fetter har kedjorna oftast mellan tolv och tjugofyra kolatomer. De tre fettsyrorna i en fettmolekyl behöver inte vara likadana. De kan ha olika längd och olika många dubbelbindningar. Glyceroldelen är densamma i alla fetter, så allt som skiljer fetterna åt sitter i fettsyrorna. Därför finns det så många olika fetter, fast alla följer samma modell.' },
        // [BILD K1: befintlig k6-m5, En fettmolekyl. Oförändrad. Alt och bildtexter oförändrade]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-m5.svg', bredd: 640, hojd: 385, beskrivning: 'En fettmolekyl. Till vänster glycerol med tre bindningar ut, till höger tre fettsyror av olika längd. Den mellersta har en knyck. De tre esterbindningarna är inringade.', bildtext: 'Glyceroldelen är alltid densamma. Det är fettsyrorna som varierar.' },
        { typ: 'rubrik', text: 'Fett är viktigt för människor och djur' },
        { typ: 'text', text: 'Fett är kroppens största energiförråd. Ett gram fett ger ungefär dubbelt så mycket energi som ett gram kolhydrat, så kroppen kan lagra mycket energi i lite massa. Fettet under huden isolerar mot kyla. Sälar och valar i kalla hav klarar sig tack vare ett tjockt fettlager. Fett skyddar också organ som njurarna mot stötar. Flera vitaminer, bland annat A- och D-vitamin, löser sig i fett och följer med fettet i maten. Du läser mer om dem i text F.' },
        { typ: 'text', text: 'När du äter fett bryts esterbindningarna med hydrolys, så att glycerol och fettsyror bildas igen. Det är samma reaktion som vid tvåltillverkningen, men i kroppen sker den med hjälp av enzymer. Enzymerna som bryter ner fett kallas lipaser, och de förklaras i text D.' }
      ]
    },
    {
      id: 'mattat', titel: 'Mättade fetter är fasta och omättade är flytande',
      block: [
        { typ: 'rubrik', text: 'Mättade fettsyror kan packas tätt' },
        { typ: 'text', text: 'En mättad fettsyra har bara enkelbindningar mellan kolatomerna, som i alkanerna. Kedjan kan då ligga rak. Raka kedjor kan ligga tätt intill varandra, och molekylerna dras till varandra längs hela kedjan. Det krävs mycket energi för att få dem att glida isär. Fett med mycket mättade fettsyror har därför hög smältpunkt och är fast i rumstemperatur. Smör, ister och kokosfett innehåller mycket mättat fett.' },
        { typ: 'rubrik', text: 'Omättade fettsyror har en knyck' },
        { typ: 'text', text: 'En omättad fettsyra har minst en dubbelbindning, som i alkenerna. Dubbelbindningen går inte att vrida på, och i naturens fettsyror fortsätter kedjan snett vid dubbelbindningen. Kedjan får en knyck som inte går att räta ut. Kedjor med knyckar kan inte ligga lika tätt, molekylerna dras svagare till varandra, och det krävs mindre energi för att få dem att glida isär. Fett med mycket omättade fettsyror är därför flytande i rumstemperatur. Ett flytande fett kallas olja.' },
        // [BILD K2: befintlig k6-m6, Raka och knyckiga kedjor. Oförändrad. Alt och bildtexter oförändrade]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-m6.svg', bredd: 680, hojd: 425, beskrivning: 'Till vänster sex raka fettsyrekedjor som ligger tätt packade med många attraktionslinjer mellan sig. Till höger sex kedjor med en knyck var, som inte kan packas lika tätt och har färre attraktionslinjer.', bildtext: 'Ju fler kontaktpunkter mellan kedjorna, desto starkare hålls molekylerna ihop och desto högre blir smältpunkten.' },
        { typ: 'rubrik', text: 'Enkelomättade och fleromättade fettsyror' },
        { typ: 'text', text: 'En fettsyra med en dubbelbindning kallas *enkelomättad|enkelomättad fettsyra*. En fettsyra med två eller fler dubbelbindningar kallas fleromättad. Varje dubbelbindning ger en ny knyck, och fler knyckar ger lägre smältpunkt. Olivolja innehåller mest enkelomättade fettsyror. Rapsolja innehåller både enkelomättade och fleromättade, och fiskolja innehåller mycket fleromättade.' },
        { typ: 'rubrik', text: 'Vegetabiliskt och animaliskt säger var fettet kommer ifrån' },
        { typ: 'text', text: 'Fett från växter kallas vegetabiliskt fett, och fett från djur kallas animaliskt fett. Indelningen säger var fettet kommer ifrån, inte hur molekylerna är byggda. Ofta stämmer den ändå med kemin. Växtoljor har mest omättade fettsyror och är flytande, medan smör och ister från djur har mer mättade och är fasta. Men det finns undantag. Kokosfett är vegetabiliskt och mest mättat, så det är fast. Fiskolja är animalisk och fleromättad, så den är flytande. För kemin är det fettsyrorna som avgör, inte var fettet kommer ifrån.' },
        // [BILD K3: ny k6-b2, Fetter. AI-foto: en smörbit på ett fat, en liten skål med olivolja, en burk fast kokosfett och en skivad lax, på ett ljust träbord. Inga etiketter eller varumärken. Alt: ”Smör, olivolja, kokosfett och lax på ett bord.” Bildtext Standard: ”Smöret och kokosfettet är fasta, olivoljan och fettet i laxen är flytande. Det är fettsyrorna som avgör.” Bildtext Enkel: ”Fasta och flytande fetter, från både växter och djur.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-b2.webp', bredd: 1536, hojd: 1024, beskrivning: 'Smör, olivolja, kokosfett och lax på ett bord.', bildtext: 'Smöret och kokosfettet är fasta, olivoljan och fettet i laxen är flytande. Det är fettsyrorna som avgör.' }
      ]
    },
    {
      id: 'hardning', titel: 'Härdning gör olja fast',
      block: [
        { typ: 'rubrik', text: 'Väte adderas till dubbelbindningarna' },
        { typ: 'text', text: 'Flytande olja kan göras om till fast fett. Det kallas härdning. Oljan får reagera med vätgas, och väteatomerna binds till kolatomerna vid dubbelbindningarna. Dubbelbindningen blir en enkelbindning, och fettsyran blir mättad. Det är en *additionsreaktion*, som när eten och vätgas bildar etan i delkapitlet om kolväten. För att reaktionen ska gå tillräckligt snabbt används en katalysator, som du läste om i texten om förbränningen. När dubbelbindningarna försvinner försvinner också knyckarna, kedjorna kan packas tätt och fettet blir fast. Härdat fett har använts för att göra margarin av växtoljor.' },
        // [BILD K4: ny k6-b1, Härdning. Förebild SK (härdning, s. 164–165) och TK s. 232. Modell i två rader. Övre raden: en fettsyrekedja med en dubbelbindning och en tydlig knyck, plus en vätgasmolekyl H–H. Pil märkt ”katalysator”. Nedre raden: samma kedja rak, med enkelbindning, och de två nya väteatomerna markerade i signaturfärg. Alt: ”En omättad fettsyra med en dubbelbindning och en knyck reagerar med vätgas. Efteråt är dubbelbindningen en enkelbindning, två väteatomer har tillkommit och kedjan är rak.” Bildtext Standard: ”Vid härdning adderas väte till dubbelbindningen. Knycken försvinner, och fettet blir fast.” Bildtext Enkel: ”Väte gör dubbelbindningen till en enkelbindning. Kedjan blir rak.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-b1.svg', bredd: 600, hojd: 398, beskrivning: 'En omättad fettsyra med en dubbelbindning och en knyck reagerar med vätgas. Efteråt är dubbelbindningen en enkelbindning, två väteatomer har tillkommit och kedjan är rak.', bildtext: 'Vid härdning adderas väte till dubbelbindningen. Knycken försvinner, och fettet blir fast.' },
        { typ: 'rubrik', text: 'Transfett är omättat men rakt' },
        { typ: 'text', text: 'Om härdningen inte går hela vägen blir en del dubbelbindningar kvar. Vid reaktionen kan en del av dem vridas om, så att kedjan fortsätter rakt trots dubbelbindningen. Sådana fettsyror kallas transfettsyror, och fett med dem kallas transfett. Transfett är alltså omättat men beter sig nästan som mättat fett. Transfett ökar risken för hjärt- och kärlsjukdom. Därför får livsmedel i EU sedan 2021 innehålla högst två gram industriellt framställt transfett per hundra gram fett, och margarin tillverkas numera på andra sätt.' },
        { typ: 'rubrik', text: 'Omega-3 är fleromättade fettsyror' },
        { typ: 'text', text: 'Omega-3-fettsyror är fleromättade fettsyror där den första dubbelbindningen sitter vid den tredje kolatomen räknat från kedjans ände. Kroppen behöver dem men kan inte tillverka dem själv, så de måste finnas i maten. De finns i fet fisk som lax, sill och makrill, och i rapsolja, linfrö och valnötter. Många undersökningar tyder på att omega-3 är bra för hjärtat, men forskarna är inte helt överens om hur stor effekten är.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Ett fett är en ester av glycerol och tre fettsyror och kallas också triglycerid. Fettsyrorna avgör fettets egenskaper.',
          'Fett är kroppens största energiförråd. Det isolerar, skyddar organen och tar med sig fettlösliga vitaminer.',
          'Mättade fettsyror har bara enkelbindningar och raka kedjor som packas tätt, och fettet blir fast. Omättade fettsyror har dubbelbindningar som ger knyckar, och fettet blir flytande. Fleromättade fettsyror har två eller fler dubbelbindningar.',
          'Vegetabiliskt och animaliskt fett säger var fettet kommer ifrån. Kokosfett och fiskolja är undantag från mönstret.',
          'Vid härdning adderas väte till dubbelbindningarna, och olja blir fast fett. Ofullständig härdning kan ge transfett, som ökar risken för hjärt- och kärlsjukdom.',
          'Omega-3-fettsyror är fleromättade fettsyror som kroppen behöver få i sig med maten.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
