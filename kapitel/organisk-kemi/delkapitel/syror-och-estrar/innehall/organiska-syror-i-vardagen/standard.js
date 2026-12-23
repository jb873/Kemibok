/* 📘 STANDARD – ur doc/leveranser/syror-och-estrar/Kap2-D5-B-Organiska-syror-i-vardagen-alla-nivaer-v3.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Samma grupp, olika kedjor' },
        { typ: 'text', text: 'Alla organiska syror har samma funktionella grupp, karboxylgruppen. Det som skiljer dem åt är kolkedjan. Hos den enklaste syran finns ingen kolkedja alls utanför gruppen. Andra har kedjor med arton kolatomer. Därför kan syrorna få mycket olika egenskaper. Några smakar surt och löser sig i vatten. Andra är fasta och smakar ingenting. I vardagen används de för att konservera mat, i djurfoder, i plast och i stearinljus.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vilka de fyra första organiska syrorna är, hur de är uppbyggda och vad vi använder dem till',
          'hur kolkedjans längd ändrar syrornas egenskaper',
          'varför organiska syror kan hålla maten fräsch'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'fyra-forsta', titel: 'De fyra första syrorna finns i vardagen',
      block: [
        { typ: 'rubrik', text: 'Myrsyra har bara en kolatom' },
        { typ: 'text', text: 'Den enklaste organiska syran heter metansyra men kallas oftast *myrsyra*. Formeln är HCOOH. Molekylen har bara en kolatom, och den sitter i karboxylgruppen. Det finns alltså ingen kolkedja utanför gruppen.' },
        { typ: 'text', text: 'Namnet kommer av att vissa myror sprutar myrsyra för att försvara sig. Den ger en brännande känsla, och koncentrerad myrsyra fräter på hud och ögon. Det sägs ofta att brännässlor svider på grund av myrsyra. Brännhåren innehåller en blandning av ämnen, men det mesta är andra ämnen än myrsyra, främst histamin. Myrsyra finns bara i liten mängd.' },
        { typ: 'text', text: 'Myrsyra används för att konservera djurfoder. Den hindrar bakterier från att bryta ner gräset när det lagras.' },
        // [BILD K1: befintlig k5-l5, Myrsyra och ättiksyra. Alt och bildtexter oförändrade]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-l5.svg', bredd: 520, hojd: 277, beskrivning: 'Myrsyra till vänster med en enda kolatom som helt ligger inom den inringade karboxylgruppen. Ättiksyra till höger där en kolatom ligger utanför ringen.', bildtext: 'Hos myrsyra är kolatomen i karboxylgruppen molekylens enda kolatom.' },
        { typ: 'rubrik', text: 'Ättiksyra finns i vinäger och ättika' },
        { typ: 'text', text: 'Nästa syra är etansyra, som oftast kallas *ättiksyra*. Formeln är \\(\\ce{CH3COOH}\\)⁠. Molekylen har två kolatomer, en i karboxylgruppen och en i kedjan.' },
        { typ: 'text', text: 'Ättiksyra ger vinäger dess sura smak och lukt. Vinäger innehåller oftast 5–6 procent ättiksyra. I affären finns också *ättika* med 12 procent och *ättiksprit* med 24 procent. Ättika används för att lägga in sill, gurka och rödbetor. Ättiksyra finns också i dressing, majonnäs och ketchup. Inom industrin är ättiksyra en råvara för plast och lim.' },
        { typ: 'rubrik', text: 'Propionsyra hindrar mögel' },
        { typ: 'text', text: 'Propansyra har tre kolatomer och kallas ofta *propionsyra*. Den hindrar mögel och vissa bakterier från att växa. Därför tillsätts den i bröd och i djurfoder. Propionsyra bildas också naturligt när schweizerost mognar.' },
        { typ: 'rubrik', text: 'Smörsyra luktar härsket' },
        { typ: 'text', text: 'Butansyra har fyra kolatomer och kallas oftast *smörsyra*. Den har en stark, obehaglig lukt. Det är smörsyra som luktar när smör har härsknat, och den finns också i svett. Men samma syra kan bli något som luktar gott. I text C ser du att smörsyra kan bilda ämnen som doftar ananas.' },
        // [BILD K2: ny k5-b1, De fyra första organiska syrorna. Förebild SpK s. 175 och SK s. 133–134. En tabell med fyra rader och kolumnerna: antal kolatomer · strukturformel (karboxylgruppen inringad, syret rött som i k5-l2) · kondenserad formel · systematiskt namn · vardagligt namn · finns i eller används till. Rader: 1, HCOOH, metansyra, myrsyra, myror, konservering av djurfoder · 2, CH₃COOH, etansyra, ättiksyra, vinäger och ättika, inläggning · 3, CH₃CH₂COOH, propansyra, propionsyra, bröd och djurfoder mot mögel · 4, CH₃CH₂CH₂COOH, butansyra, smörsyra, härsket smör. Alt: ”Tabell över de fyra första organiska syrorna med formel, namn och användning. Kolkedjan blir en kolatom längre för varje rad, och karboxylgruppen är densamma.” Bildtext Standard: ”De fyra första organiska syrorna. Varje rad har en kolatom till i kedjan.” Bildtext Enkel: ”För varje rad blir kedjan en kolatom längre. Karboxylgruppen är densamma.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-b1.svg', bredd: 943, hojd: 638, beskrivning: 'Tabell över de fyra första organiska syrorna med formel, namn och användning. Kolkedjan blir en kolatom längre för varje rad, och karboxylgruppen är densamma.', bildtext: 'De fyra första organiska syrorna. Varje rad har en kolatom till i kedjan.' }
      ]
    },
    {
      id: 'kedjan', titel: 'Kolkedjan ändrar egenskaperna',
      block: [
        { typ: 'rubrik', text: 'Karboxylgruppen är densamma' },
        { typ: 'text', text: 'Karboxylgruppen ser likadan ut i alla organiska syror. Det som ändras är kolkedjan. Myrsyra, som saknar kedja, är lite starkare som syra än ättiksyra och de följande syrorna. Men skillnaden i styrka är liten. Det som ändras mycket är de andra egenskaperna.' },
        { typ: 'rubrik', text: 'Längre kedja ger högre smältpunkt' },
        { typ: 'text', text: 'De fyra första syrorna är vätskor vid rumstemperatur. Ju längre kolkedjan är, desto starkare dras molekylerna till varandra, och desto högre blir smältpunkten. Det är samma samband som hos kolvätena och alkoholerna. Syror med tio kolatomer eller fler är fasta vid rumstemperatur.' },
        { typ: 'rubrik', text: 'Längre kedja ger sämre löslighet' },
        { typ: 'text', text: 'De korta syrorna löser sig bra i vatten, eftersom karboxylgruppen dras till vattenmolekylerna. Ju längre kolkedjan är, desto sämre löser sig syran. Kolkedjan är opolär, och lika löser lika. Det är samma mönster som du såg hos alkoholerna. De korta syrorna smakar och luktar surt. De långa smakar ingenting.' },
        // [BILD K3: befintlig k5-l6, Syrorna efter kedjelängd. Ändras: kolumnen ”Används till” för myrsyra → ”myrornas försvar, djurfoder”, för propansyra → namnet ”propionsyra” och ”mot mögel”, för smörsyra → ”härsket smör”. Inget om nässlor. ”Titta efter” utgår. Alt och bildtexter oförändrade]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-l6.svg', bredd: 700, hojd: 368, beskrivning: 'Fem organiska syror ordnade efter kedjelängd, från myrsyra med en kolatom till stearinsyra med arton. Karboxylgruppen ser likadan ut i alla fem, medan kolkedjan blir allt längre.', bildtext: 'När kolkedjan blir längre ändras ämnets egenskaper, medan karboxylgruppen förblir densamma.' },
        { typ: 'rubrik', text: 'Stearinsyra och palmitinsyra är fettsyror' },
        { typ: 'text', text: '*Stearinsyra* har arton kolatomer och *palmitinsyra* sexton. Båda är fasta vid rumstemperatur. Stearinljus görs av en blandning av dem, som kallas *stearin*. Så långa organiska syror kallas *fettsyror|fettsyra*, eftersom de är byggstenar i fett. Hur fett är uppbyggt ser du i text C, och mer om fetterna kommer i delkapitlet om livets molekyler.' }
      ]
    },
    {
      id: 'konservering', titel: 'Organiska syror håller maten fräsch',
      block: [
        { typ: 'rubrik', text: 'Bakterier trivs inte där det är surt' },
        { typ: 'text', text: 'Många bakterier, mögelsvampar och jästsvampar har svårt att växa där det är surt. Därför håller mat som är sur längre. Det är skälet till att vi lägger in sill och gurka i ättika och tillsätter propionsyra i bröd. När organiska syror tillsätts i livsmedel får de ett E-nummer på förpackningen. Ättiksyra är E 260 och propionsyra E 280.' },
        // [BILD K4: ny k5-b2, Inlagd mat. AI-foto: glasburkar med inlagd gurka, rödbetor och sill på en köksbänk, med en flaska ättika bredvid. Inga varumärken eller etiketter med text. Alt: ”Glasburkar med inlagd gurka, rödbetor och sill bredvid en flaska ättika.” Bildtext Standard: ”Ättiksyran i ättikan gör det så surt att bakterierna inte kan växa.” Bildtext Enkel: ”Det sura gör att maten håller längre.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-b2.webp', bredd: 1536, hojd: 1024, beskrivning: 'Glasburkar med inlagd gurka, rödbetor och sill bredvid en flaska ättika.', bildtext: 'Ättiksyran i ättikan gör det så surt att bakterierna inte kan växa.' },
        { typ: 'rubrik', text: 'Mjölksyrabakterier gör maten sur' },
        { typ: 'text', text: 'Ibland är det bakterier som gör maten sur. *Mjölksyrabakterier|mjölksyrabakterie* bildar *mjölksyra* av socker. Det händer när mjölk blir filmjölk eller yoghurt, när vitkål blir surkål och när gräs lagras som djurfoder. Mjölksyran gör miljön så sur att de bakterier som annars skulle förstöra maten inte kan växa. Det är samma princip som när vi lägger in mat i ättika. Mjölksyra är E 270.' },
        { typ: 'rubrik', text: 'Citronsyra finns i frukt' },
        { typ: 'text', text: '*Citronsyra* ger citroner och apelsiner deras sura smak. Den används också som tillsats i saft, godis och sylt, och har då numret E 330. Många andra frukter innehåller organiska syror. Omogen frukt innehåller mycket syra och smakar därför surt.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'De fyra första organiska syrorna är myrsyra (metansyra), ättiksyra (etansyra), propionsyra (propansyra) och smörsyra (butansyra). Kolkedjan blir en kolatom längre för varje syra.',
          'Myrsyra konserverar djurfoder. Ättiksyra finns i vinäger, ättika och ättiksprit och används för att lägga in mat. Propionsyra hindrar mögel i bröd. Smörsyra luktar härsket smör.',
          'Ju längre kolkedjan är, desto högre smältpunkt och sämre löslighet i vatten. Syror med tio kolatomer eller fler är fasta.',
          'Stearinsyra och palmitinsyra är fettsyror. Stearinljus görs av dem.',
          'Organiska syror gör maten sur, så att bakterier och mögel inte kan växa. Mjölksyrabakterier gör mjölksyra i filmjölk och surkål. Citronsyra finns i frukt.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
