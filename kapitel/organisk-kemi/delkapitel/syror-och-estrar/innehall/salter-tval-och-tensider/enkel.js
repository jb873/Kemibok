/* 📗 ENKEL – ur doc/leveranser/syror-och-estrar/Kap2-D5-D-Salter-tval-och-tensider-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Tvål är ett salt' },
        { typ: 'text', text: 'Du vet att koksalt är ett salt. Det består av positiva och negativa joner. Tvål är också ett salt. Men den negativa jonen i tvål är lång. Den kommer från en fettsyra. Det är just den långa jonen som gör att tvål kan ta bort fett.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur organiska syror bildar salter',
          'hur tvål görs av fett och lut',
          'hur *tensider|tensid* tar bort fett och smuts'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'salter', titel: 'Organiska syror bildar salter',
      block: [
        { typ: 'rubrik', text: 'Vätejonen byts mot en metalljon' },
        { typ: 'text', text: 'I text A läste du att en organisk syra kan lämna ifrån sig en vätejon, \\(\\ce{H+}\\)⁠. Kvar blir en negativ jon. Ättiksyra blir acetatjon, \\(\\ce{CH3COO-}\\)⁠. En sådan jon kallas *karboxylatjon*.' },
        { typ: 'text', text: 'Om en positiv metalljon tar vätejonens plats bildas ett salt. Natriumjoner och acetatjoner bildar saltet *natriumacetat*. Jonerna hålls ihop av jonbindningar, precis som i koksalt.' },
        // [BILD K1: ny k5-d1, Ett salt av en organisk syra. Som i Standard. Bildtext Enkel som i markören i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-d1.svg', bredd: 650, hojd: 398, beskrivning: 'Ättiksyra lämnar en vätejon och blir acetatjon. Acetatjonen och en natriumjon hålls ihop av en jonbindning och bildar natriumacetat, på samma sätt som kloridjonen och natriumjonen i koksalt.', bildtext: 'Acetatjonen och natriumjonen bildar saltet natriumacetat, precis som kloridjonen och natriumjonen bildar koksalt.' },
        { typ: 'rubrik', text: 'Namnen slutar på -⁠at' },
        { typ: 'text', text: 'Du känner redan till joner som heter nitrat och sulfat. Jonerna från organiska syror slutar också på -⁠at:' },
        { typ: 'punkter', punkter: [
          'ättiksyra ger acetatjon',
          'propionsyra ger propionatjon',
          'stearinsyra ger stearatjon'
        ] },
        { typ: 'text', text: 'Saltets namn börjar med metalljonen. Natriumjon och acetatjon blir natriumacetat. Kalciumjon och propionatjon blir kalciumpropionat.' },
        { typ: 'rubrik', text: 'Salterna används i vardagen' },
        { typ: 'text', text: 'Natriumacetat finns i värmedynor. När du böjer metallplattan i dynan bildas kristaller, och dynan blir varm.' },
        { typ: 'text', text: 'Kalciumpropionat gör att bröd inte möglar. Natriumbensoat finns i saft och sylt så att de håller längre.' }
      ]
    },
    {
      id: 'tval', titel: 'Tvål är ett salt av en fettsyra',
      block: [
        { typ: 'rubrik', text: 'Tvål består av långa joner' },
        { typ: 'text', text: 'Stearinsyra är en fettsyra med en lång kolkedja. När den lämnar ifrån sig en vätejon blir den en stearatjon. Stearatjonen och en natriumjon bildar *natriumstearat*. Det är ett vanligt ämne i *tvål*. Tvål består av salter av fettsyror.' },
        { typ: 'rubrik', text: 'Tvål görs av fett och lut' },
        { typ: 'text', text: 'Fett är estrar. I text C såg du att ett fett är glycerol med tre fettsyror, ihopsatta med tre esterbindningar.' },
        { typ: 'text', text: 'När man gör tvål kokar man fett med *lut*. Lut är natriumhydroxid löst i vatten. Natriumhydroxid är en bas. Vad en bas är får du lära dig i kapitlet om syror och baser.' },
        { typ: 'text', text: 'Lut är mycket frätande. Man måste ha skyddsglasögon och handskar när man arbetar med lut.' },
        { typ: 'text', text: 'Så här går det till:' },
        { typ: 'numrerad', punkter: [
          'Fettet kokas med luten.',
          'Fettets tre esterbindningar bryts.',
          'Glycerolen lossnar.',
          'Fettsyrorna bildar salter med natriumjonerna. Det är tvål.'
        ] },
        { typ: 'text', text: '\\[\\text{fett} + \\text{natriumhydroxid} \\rightarrow \\text{tvål} + \\text{glycerol}\\]' },
        { typ: 'text', text: 'Reaktionen kallas *förtvålning*.' },
        // [BILD K2: ny k5-d2, Förtvålning. Som i Standard. Bildtext Enkel som i markören i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-d2.svg', bredd: 900, hojd: 642, beskrivning: 'En fettmolekyl kokas med natriumhydroxid. De tre esterbindningarna bryts. Det bildas glycerol och tre fettsyrajoner som tillsammans med natriumjoner är tvål.', bildtext: 'Fettet delas i glycerol och tre delar tvål.' },
        { typ: 'rubrik', text: 'Tvål gav bättre hygien' },
        { typ: 'text', text: 'Människor har gjort tvål i tusentals år. På 1800-talet började man göra tvål i fabriker. Då kunde fler köpa tvål. Hygienen blev bättre, och färre blev sjuka av smitta.' }
      ]
    },
    {
      id: 'tensider', titel: 'Tensider tar bort smuts och fett',
      block: [
        { typ: 'rubrik', text: 'Två delar i samma jon' },
        { typ: 'text', text: 'Tvålens jon har två delar.' },
        { typ: 'text', text: 'Huvudet är laddat. Det dras till vatten. Den delen kallas *hydrofil*, som betyder vattenvänlig.' },
        { typ: 'text', text: 'Svansen är en lång kolkedja. Den dras till fett. Den delen kallas *hydrofob*. Den är fettvänlig.' },
        // [BILD K3: ny k5-d3, Tvålens jon. Som i Standard. Bildtext Enkel: ”Huvudet dras till vatten. Svansen dras till fett.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-d3.svg', bredd: 700, hojd: 254, beskrivning: 'Tvålens negativa jon har ett laddat huvud som dras till vatten och en lång kolvätekedja som dras till fett.', bildtext: 'Huvudet dras till vatten. Svansen dras till fett.' },
        { typ: 'rubrik', text: 'Tensider sänker ytspänningen' },
        { typ: 'text', text: 'Ämnen med en vattenvänlig och en fettvänlig del kallas *tensider|tensid*. Tvål är en tensid.' },
        { typ: 'text', text: 'Vattenmolekylerna dras till varandra. Därför fungerar vattenytan nästan som en tunn hinna. Det kallas *ytspänning*. Ytspänningen gör att vatten bildar runda droppar.' },
        { typ: 'text', text: 'Tensider minskar ytspänningen. Då breder vattnet ut sig och kan tränga in i tyg.' },
        // [BILD K4: ny k5-d4, Ytspänning. Som i Standard. Bildtext Enkel som i markören i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-d4.webp', bredd: 1536, hojd: 1024, beskrivning: 'Till vänster ligger en vattendroppe kvar som en kula på tyget. Till höger har en droppe med diskmedel brett ut sig och sugits in.', bildtext: 'Med tensid sjunker vattnet in i tyget.' },
        { typ: 'rubrik', text: 'Så tar tvål bort fett' },
        { typ: 'numrerad', punkter: [
          'Svansarna tränger in i fettfläcken.',
          'Huvudena pekar ut mot vattnet.',
          'När du gnuggar lossnar fettet i små droppar.',
          'Tensiderna sitter runt varje droppe.',
          'Dropparna sköljs bort med vattnet.'
        ] },
        // [BILD K5: ny k5-d5, Så tar tvål bort fett. Som i Standard. Bildtext Enkel som i markören i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-d5.svg', bredd: 960, hojd: 268, beskrivning: 'Tre steg: tensidernas svansar tränger in i en fettfläck, fettet lossnar från tyget, och fettdroppen omges av tensider och följer med vattnet.', bildtext: 'Tvålen griper fettet med svansen och vattnet med huvudet.' },
        { typ: 'rubrik', text: 'Diskmedel fungerar likadant' },
        { typ: 'text', text: 'Diskmedel och tvättmedel innehåller *syntetiska tensider|syntetisk tensid*. De tillverkas i fabrik. De har också ett vattenvänligt huvud och en fettvänlig svans, och de tar bort fett på samma sätt.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: tvål är ett salt av en fettsyra, och tvålens jon har ett vattenvänligt huvud och en fettvänlig svans. Därför kan tvål ta bort fett.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Organiska syror bildar salter när vätejonen byts mot en metalljon. Namnen slutar på -⁠at.',
          'Tvål är salter av fettsyror, till exempel natriumstearat.',
          'Tvål görs av fett och lut. Fettets esterbindningar bryts. Det kallas förtvålning.',
          'Tensider har ett vattenvänligt huvud och en fettvänlig svans. De sänker ytspänningen.',
          'Tensiderna omger fettet så att det kan sköljas bort.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
