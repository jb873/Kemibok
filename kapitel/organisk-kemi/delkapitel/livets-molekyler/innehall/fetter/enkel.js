/* 📗 ENKEL – ur doc/leveranser/livets-molekyler/Kap2-D6-B-Fetter-alla-nivaer-v3.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Smör är fast och olivolja är flytande' },
        { typ: 'text', text: 'Smör är fast, och olivolja är flytande. Ändå är båda fetter. Alla fetter är byggda på samma sätt: av glycerol och tre fettsyror. Det är fettsyrorna som bestämmer om fettet blir fast eller flytande. Fett är viktigt för både människor och djur. Fetterna i maten är olika, och skillnaderna spelar roll för hälsan.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur ett fett är byggt, och varför människor och djur behöver fett',
          'vad *mättade|mättad fettsyra*, *omättade|omättad fettsyra* och *fleromättade fettsyror|fleromättad fettsyra* är',
          'vad *vegetabiliskt|vegetabiliskt fett* och *animaliskt fett* betyder',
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
        { typ: 'text', text: 'I delkapitlet om organiska syror och estrar läste du hur fett bildas. Glycerol har tre OH-grupper. Varje OH-grupp kopplas ihop med en fettsyra. Då bildas tre esterbindningar, och tre vattenmolekyler lämnar. En fettmolekyl kallas därför också en *triglycerid*. Tri betyder tre.' },
        { typ: 'rubrik', text: 'Fettsyrorna bestämmer' },
        { typ: 'text', text: 'En *fettsyra* är en lång kedja av kolatomer med en karboxylgrupp i ena änden. I de flesta fetter har kedjan mellan tolv och tjugofyra kolatomer. De tre fettsyrorna i en fettmolekyl kan vara olika långa, och de kan ha olika många dubbelbindningar. Glyceroldelen är alltid likadan. Därför är det fettsyrorna som gör att fetter är olika.' },
        // [BILD K1: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-m5.svg', bredd: 640, hojd: 385, beskrivning: 'En fettmolekyl. Till vänster glycerol med tre bindningar ut, till höger tre fettsyror av olika längd. Den mellersta har en knyck. De tre esterbindningarna är inringade.', bildtext: 'Ett fett är glycerol plus tre fettsyror. De tre är sällan lika.' },
        { typ: 'rubrik', text: 'Människor och djur behöver fett' },
        { typ: 'text', text: 'Fett är kroppens största förråd av energi. Ett gram fett ger ungefär dubbelt så mycket energi som ett gram socker eller stärkelse. Därför kan kroppen spara mycket energi utan att väga så mycket. Fettet under huden håller värmen kvar. Sälar och valar lever i kalla hav och har ett tjockt fettlager som skydd mot kylan. Fett skyddar också organ som njurarna. Några vitaminer, till exempel A- och D-vitamin, löser sig i fett. De kommer in i kroppen tillsammans med fettet i maten. Du läser mer om vitaminer i text F.' },
        { typ: 'text', text: 'När du äter fett delas det upp igen i glycerol och fettsyror. Det sker med hydrolys, med hjälp av enzymer som heter lipaser. Om enzymerna läser du i text D.' }
      ]
    },
    {
      id: 'mattat', titel: 'Mättade fetter är fasta och omättade är flytande',
      block: [
        { typ: 'rubrik', text: 'Mättade fettsyror ligger tätt' },
        { typ: 'text', text: 'En mättad fettsyra har bara enkelbindningar mellan kolatomerna, precis som alkanerna. Då kan kedjan vara rak. Raka kedjor kan ligga tätt intill varandra, som pennor i en ask. Molekylerna dras till varandra längs hela kedjan, och det behövs mycket energi för att få dem att glida isär. Därför smälter mättat fett först vid hög temperatur. Smör, ister och kokosfett innehåller mycket mättat fett och är fasta.' },
        { typ: 'rubrik', text: 'Omättade fettsyror har en knyck' },
        { typ: 'text', text: 'En omättad fettsyra har minst en dubbelbindning, precis som alkenerna. Vid dubbelbindningen får kedjan en knyck. Knycken går inte att räta ut. Kedjor med knyckar kan inte ligga lika tätt, som kvistar i en hög. Molekylerna dras svagare till varandra, och de glider lättare isär. Därför är fett med mycket omättade fettsyror flytande. Ett flytande fett kallas olja.' },
        // [BILD K2: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-m6.svg', bredd: 680, hojd: 425, beskrivning: 'Till vänster sex raka fettsyrekedjor som ligger tätt packade med många attraktionslinjer mellan sig. Till höger sex kedjor med en knyck var, som inte kan packas lika tätt och har färre attraktionslinjer.', bildtext: 'Raka kedjor ligger tätt. Knyckiga gör det inte.' },
        { typ: 'rubrik', text: 'En eller flera dubbelbindningar' },
        { typ: 'text', text: 'En fettsyra med en dubbelbindning kallas *enkelomättad|enkelomättad fettsyra*. En fettsyra med två eller fler dubbelbindningar kallas fleromättad. Varje dubbelbindning ger en knyck till. Fler knyckar gör att fettet smälter vid lägre temperatur. Olivolja har mest enkelomättade fettsyror. Rapsolja har både enkelomättade och fleromättade. Fiskolja har mycket fleromättade.' },
        // [BILD K3: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-b2.webp', bredd: 1536, hojd: 1024, beskrivning: 'Smör, olivolja, kokosfett och lax på ett bord.', bildtext: 'Fasta och flytande fetter, från både växter och djur.' },
        { typ: 'rubrik', text: 'Vegetabiliskt och animaliskt fett' },
        { typ: 'text', text: 'Fett från växter kallas vegetabiliskt. Fett från djur kallas animaliskt. Orden säger var fettet kommer ifrån, inte hur molekylerna ser ut. Ofta stämmer det ändå. Oljor från växter är omättade och flytande. Smör och ister från djur är mer mättade och fasta. Men det finns undantag. Kokosfett kommer från en växt men är fast, eftersom det är mättat. Fiskolja kommer från ett djur men är flytande, eftersom den är fleromättad. Det är alltså fettsyrorna som avgör.' }
      ]
    },
    {
      id: 'hardning', titel: 'Härdning gör olja fast',
      block: [
        { typ: 'rubrik', text: 'Väte sätts på dubbelbindningarna' },
        { typ: 'text', text: 'Flytande olja kan göras till fast fett. Det kallas härdning. Det går till så här:' },
        { typ: 'numrerad', punkter: [
          'Oljan får reagera med vätgas.',
          'Väteatomerna binds till kolatomerna vid dubbelbindningarna.',
          'Dubbelbindningen blir en enkelbindning, och fettsyran blir mättad.',
          'Knycken försvinner, kedjan blir rak, och fettet blir fast.'
        ] },
        { typ: 'text', text: 'Reaktionen är en *additionsreaktion*. Du mötte den i delkapitlet om kolväten, när eten och vätgas blev etan. En katalysator gör att reaktionen går fortare. Härdat fett har använts för att göra margarin av växtoljor.' },
        // [BILD K4: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-b1.svg', bredd: 600, hojd: 398, beskrivning: 'En omättad fettsyra med en dubbelbindning och en knyck reagerar med vätgas. Efteråt är dubbelbindningen en enkelbindning, två väteatomer har tillkommit och kedjan är rak.', bildtext: 'Väte gör dubbelbindningen till en enkelbindning. Kedjan blir rak.' },
        { typ: 'rubrik', text: 'Transfett är omättat men rakt' },
        { typ: 'text', text: 'Ibland går härdningen inte hela vägen. Då blir en del dubbelbindningar kvar. Några av dem vrids om så att kedjan blir rak, fast dubbelbindningen är kvar. Sådant fett kallas transfett. Transfett beter sig nästan som mättat fett. Transfett ökar risken för sjukdomar i hjärtat och blodkärlen. Därför har EU sedan 2021 en gräns för hur mycket transfett maten får innehålla.' },
        { typ: 'rubrik', text: 'Omega-3 är fettsyror som kroppen behöver' },
        { typ: 'text', text: 'Omega-3 är fleromättade fettsyror. Kroppen behöver dem men kan inte göra dem själv. Därför måste de finnas i maten. Det finns mycket omega-3 i fet fisk, som lax, sill och makrill, och i rapsolja, linfrö och valnötter. Många undersökningar tyder på att omega-3 är bra för hjärtat. Men forskarna är inte helt säkra på hur stor effekten är.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: ett fett är glycerol och tre fettsyror. Mättade fettsyror är raka och ger fast fett. Omättade fettsyror har knyckar och ger flytande olja.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Ett fett är glycerol och tre fettsyror, ihopkopplade med esterbindningar. Det kallas också triglycerid.',
          'Fett är kroppens största förråd av energi. Det håller värmen, skyddar organen och tar med sig vissa vitaminer.',
          'Mättade fettsyror har bara enkelbindningar och är raka. De ger fast fett. Omättade fettsyror har dubbelbindningar och knyckar. De ger olja.',
          'Vegetabiliskt fett kommer från växter och animaliskt fett från djur. Kokosfett och fiskolja är undantag.',
          'Vid härdning sätts väte på dubbelbindningarna, och olja blir fast fett. Om härdningen inte går hela vägen kan transfett bildas.',
          'Omega-3 är fleromättade fettsyror som kroppen måste få från maten.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
