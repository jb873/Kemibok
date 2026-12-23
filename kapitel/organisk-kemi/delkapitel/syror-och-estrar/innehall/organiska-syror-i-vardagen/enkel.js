/* 📗 ENKEL – ur doc/leveranser/syror-och-estrar/Kap2-D5-B-Organiska-syror-i-vardagen-alla-nivaer-v3.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Samma grupp, olika kedjor' },
        { typ: 'text', text: 'Alla organiska syror har en karboxylgrupp. Det som skiljer dem åt är kolkedjan. En del har ingen kolkedja alls. Andra har lång kedja. Det gör att syrorna får olika egenskaper. Vi använder dem för att mat ska hålla längre, i djurfoder och i stearinljus.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vilka de fyra första organiska syrorna är och vad vi använder dem till',
          'hur kolkedjans längd ändrar syrornas egenskaper',
          'varför syror gör att maten håller längre'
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
        { typ: 'rubrik', text: 'Myrsyra' },
        { typ: 'text', text: 'Den enklaste organiska syran heter metansyra. Den kallas oftast *myrsyra*. Formeln är HCOOH.' },
        { typ: 'text', text: 'Myrsyra har bara en kolatom, och den sitter i karboxylgruppen. Det finns ingen kolkedja.' },
        { typ: 'text', text: 'Vissa myror sprutar myrsyra när de försvarar sig. Det svider. Du har kanske hört att brännässlor svider av myrsyra. Men brännhåren innehåller mest andra ämnen. Myrsyra finns bara i liten mängd.' },
        { typ: 'text', text: 'Bönder använder myrsyra när de lagrar gräs som djurfoder. Då ruttnar inte gräset.' },
        // [BILD K1: befintlig k5-l5, Myrsyra och ättiksyra. Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-l5.svg', bredd: 520, hojd: 277, beskrivning: 'Myrsyra till vänster med en enda kolatom som helt ligger inom den inringade karboxylgruppen. Ättiksyra till höger där en kolatom ligger utanför ringen.', bildtext: 'Myrsyra är bara karboxylgruppen. Ättiksyra har en kolatom till.' },
        { typ: 'rubrik', text: 'Ättiksyra' },
        { typ: 'text', text: 'Etansyra kallas oftast *ättiksyra*. Formeln är \\(\\ce{CH3COOH}\\)⁠. Den har två kolatomer.' },
        { typ: 'text', text: 'Ättiksyra ger vinäger dess sura smak. Vinäger har ungefär 5 procent ättiksyra. *Ättika* har 12 procent och *ättiksprit* 24 procent. Vi lägger in sill, gurka och rödbetor i ättika. Ättiksyra finns också i ketchup och dressing.' },
        { typ: 'rubrik', text: 'Propionsyra' },
        { typ: 'text', text: 'Propansyra kallas ofta *propionsyra*. Den har tre kolatomer. Propionsyra hindrar mögel. Därför finns den i en del bröd och i djurfoder.' },
        { typ: 'rubrik', text: 'Smörsyra' },
        { typ: 'text', text: 'Butansyra kallas oftast *smörsyra*. Den har fyra kolatomer. Smörsyra luktar illa. Det är den du känner när smör har blivit gammalt, och den finns i svett.' },
        // [BILD K2: ny k5-b1, De fyra första organiska syrorna. Som i Standard. Bildtext Enkel som i markören i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-b1.svg', bredd: 943, hojd: 638, beskrivning: 'Tabell över de fyra första organiska syrorna med formel, namn och användning. Kolkedjan blir en kolatom längre för varje rad, och karboxylgruppen är densamma.', bildtext: 'För varje rad blir kedjan en kolatom längre. Karboxylgruppen är densamma.' }
      ]
    },
    {
      id: 'kedjan', titel: 'Kolkedjan ändrar egenskaperna',
      block: [
        { typ: 'rubrik', text: 'Längre kedja, högre smältpunkt' },
        { typ: 'text', text: 'Karboxylgruppen ser likadan ut i alla organiska syror. Det som ändras är kolkedjan.' },
        { typ: 'text', text: 'De fyra första syrorna är vätskor. Ju längre kolkedjan är, desto starkare dras molekylerna till varandra. Då blir smältpunkten högre. Syror med tio kolatomer eller fler är fasta.' },
        // [BILD K3: befintlig k5-l6, Syrorna efter kedjelängd. Ändras som i Standard. Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-l6.svg', bredd: 700, hojd: 368, beskrivning: 'Fem organiska syror ordnade efter kedjelängd, från myrsyra med en kolatom till stearinsyra med arton. Karboxylgruppen ser likadan ut i alla fem, medan kolkedjan blir allt längre.', bildtext: 'Samma grupp i alla fem. Det är kedjan som växer.' },
        { typ: 'rubrik', text: 'Längre kedja, sämre löslighet' },
        { typ: 'text', text: 'De korta syrorna löser sig bra i vatten. Karboxylgruppen dras till vattenmolekylerna. Men kolkedjan är opolär. Lika löser lika. Ju längre kedjan är, desto sämre löser sig syran i vatten. De korta syrorna smakar surt. De långa smakar ingenting.' },
        { typ: 'rubrik', text: 'Fettsyror' },
        { typ: 'text', text: '*Stearinsyra* har arton kolatomer. *Palmitinsyra* har sexton. Båda är fasta. Stearinljus görs av en blandning av dem, som kallas *stearin*.' },
        { typ: 'text', text: 'Så långa syror kallas *fettsyror|fettsyra*. De är byggstenar i fett. Det läser du mer om i text C.' }
      ]
    },
    {
      id: 'konservering', titel: 'Organiska syror håller maten fräsch',
      block: [
        { typ: 'rubrik', text: 'Bakterier trivs inte i surt' },
        { typ: 'text', text: 'Bakterier och mögel har svårt att växa där det är surt. Därför håller sur mat längre. Det är därför vi lägger in mat i ättika.' },
        // [BILD K4: ny k5-b2, Inlagd mat. Som i Standard. Bildtext Enkel som i markören i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-b2.webp', bredd: 1536, hojd: 1024, beskrivning: 'Glasburkar med inlagd gurka, rödbetor och sill bredvid en flaska ättika.', bildtext: 'Det sura gör att maten håller längre.' },
        { typ: 'rubrik', text: 'Mjölksyra' },
        { typ: 'text', text: 'Det finns bakterier som gör maten sur. De heter *mjölksyrabakterier|mjölksyrabakterie*. De gör *mjölksyra* av socker. Det händer när mjölk blir filmjölk och när vitkål blir surkål. Mjölksyran gör att maten håller längre.' },
        { typ: 'rubrik', text: 'Citronsyra' },
        { typ: 'text', text: '*Citronsyra* finns i citroner och apelsiner. Den ger den sura smaken. Citronsyra tillsätts också i saft och godis.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: de fyra första organiska syrorna är myrsyra, ättiksyra, propionsyra och smörsyra, och organiska syror gör att maten håller längre.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'De fyra första organiska syrorna är myrsyra, ättiksyra, propionsyra och smörsyra.',
          'Ättiksyra finns i vinäger och ättika. Vi lägger in mat i ättika.',
          'Ju längre kolkedjan är, desto högre smältpunkt. Långa syror löser sig inte i vatten.',
          'Stearinsyra och palmitinsyra är fettsyror. Stearinljus görs av dem.',
          'Sura ämnen gör att bakterier inte kan växa. Därför håller sur mat längre.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
