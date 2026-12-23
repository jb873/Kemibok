/* 📘 STANDARD – ur doc/leveranser/syror-och-estrar/Kap2-D5-D-Salter-tval-och-tensider-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Koksalt och tvål är båda salter' },
        { typ: 'text', text: 'Koksalt och tvål har en sak gemensamt. Båda är salter som består av positiva och negativa joner. Skillnaden är att den negativa jonen i tvål kommer från en fettsyra och har en lång kolvätekedja. Det är den negativa jonens uppbyggnad som förklarar hur tvål kan ta bort fett och smuts.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur organiska syror bildar salter och vad salterna används till',
          'hur tvål tillverkas av fett och lut',
          'hur *tensidernas|tensid* uppbyggnad gör att de kan ta bort fett och smuts'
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
        { typ: 'rubrik', text: 'En metalljon ersätter syrans vätejon' },
        { typ: 'text', text: 'I text A läste du att en organisk syra kan lämna ifrån sig väteatomen i karboxylgruppen som en vätejon, \\(\\ce{H+}\\)⁠. Kvar blir en negativt laddad jon. När ättiksyra lämnar ifrån sig en vätejon bildas till exempel acetatjonen, \\(\\ce{CH3COO-}\\)⁠. Den negativa jonen som bildas när en organisk syra lämnar ifrån sig en vätejon kallas en *karboxylatjon*.' },
        { typ: 'text', text: 'Om en positiv metalljon ersätter vätejonen bildas ett salt. Den positiva metalljonen och den negativa karboxylatjonen hålls ihop av jonbindningar. Det är samma typ av bindning som håller ihop natriumjoner och kloridjoner i vanligt koksalt. När natriumjoner och acetatjoner bildar ett salt heter det *natriumacetat*. Dess kemiska formel är \\(\\ce{CH3COONa}\\)⁠.' },
        // [BILD K1: ny k5-d1, Ett salt av en organisk syra. Förebild PK s. 122. Vänster: ättiksyra som strukturformel med karboxylgruppen inringad. Pil märkt ”vätejonen lämnar”. Mitten: acetatjonen med minustecken på syreatomen, och en vätejon H⁺ som går åt sidan. Höger: acetatjonen bredvid en natriumjon Na⁺, med en streckad linje märkt ”jonbindning” mellan syret och natriumjonen. Under höger: ”natriumacetat, CH₃COONa”. Längst ner en jämförelse i samma stil: kloridjon Cl⁻ och natriumjon Na⁺, ”natriumklorid, koksalt”. Syret rött som i k5-l2. Alt: ”Ättiksyra lämnar en vätejon och blir acetatjon. Acetatjonen och en natriumjon hålls ihop av en jonbindning och bildar natriumacetat, på samma sätt som kloridjonen och natriumjonen i koksalt.” Bildtext Standard: ”Natriumacetat och koksalt är båda salter: en positiv natriumjon och en negativ jon.” Bildtext Enkel: ”Acetatjonen och natriumjonen bildar saltet natriumacetat, precis som kloridjonen och natriumjonen bildar koksalt.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-d1.svg', bredd: 650, hojd: 398, beskrivning: 'Ättiksyra lämnar en vätejon och blir acetatjon. Acetatjonen och en natriumjon hålls ihop av en jonbindning och bildar natriumacetat, på samma sätt som kloridjonen och natriumjonen i koksalt.', bildtext: 'Natriumacetat och koksalt är båda salter: en positiv natriumjon och en negativ jon.' },
        { typ: 'rubrik', text: 'Salternas namn slutar på -⁠at' },
        { typ: 'text', text: 'I Materia mötte du sammansatta joner med namn som slutar på -⁠at, till exempel nitrat och sulfat. Även de negativa jonerna från organiska syror har namn som slutar på -⁠at. Ättiksyra bildar acetatjoner, propionsyra bildar propionatjoner och stearinsyra bildar stearatjoner.' },
        { typ: 'text', text: 'När man namnger saltet kommer den positiva jonens namn först och den negativa jonens namn sist, precis som för andra salter. Natriumjoner och acetatjoner bildar natriumacetat. Kalciumjoner och propionatjoner bildar kalciumpropionat. Natriumjoner och stearatjoner bildar *natriumstearat*.' },
        { typ: 'rubrik', text: 'Salter av organiska syror används i vardagen' },
        { typ: 'text', text: 'Natriumacetat används bland annat i återanvändbara värmedynor. Inuti dynan finns en övermättad lösning av natriumacetat. När man böjer en liten metallplatta i dynan börjar natriumacetatet bilda kristaller. Då avges värme och dynan blir varm.' },
        { typ: 'text', text: 'Andra salter av organiska syror används som konserveringsmedel, ämnen som gör att livsmedel håller längre. Kalciumpropionat, E 282, används bland annat för att förhindra att bröd möglar. Natriumbensoat, E 211, är ett salt av bensoesyra och används bland annat i saft och sylt.' }
      ]
    },
    {
      id: 'tval', titel: 'Tvål är ett salt av en fettsyra',
      block: [
        { typ: 'rubrik', text: 'Natriumstearat är ett vanligt ämne i tvål' },
        { typ: 'text', text: 'Stearinsyra och palmitinsyra är exempel på fettsyror. De har långa kolvätekedjor och en karboxylgrupp i ena änden. När stearinsyra lämnar ifrån sig en vätejon bildas en stearatjon. Tillsammans med en natriumjon bildar den saltet natriumstearat, \\(\\ce{C17H35COONa}\\)⁠.' },
        { typ: 'text', text: '*Tvål* består av salter av fettsyror. En vanlig fast tvål innehåller natriumstearat och natriumsalter av andra fettsyror, till exempel natriumpalmitat. Vilka salter som finns i tvålen beror på vilka fetter som har använts vid tillverkningen. Fettsyrorna kan komma från både djurfett och växtoljor.' },
        { typ: 'rubrik', text: 'Fett och lut används för att tillverka tvål' },
        { typ: 'text', text: 'I text C läste du att fett är estrar som har bildats av glycerol och tre fettsyror. Mellan glycerolen och fettsyrorna finns tre esterbindningar. Vid tvåltillverkning utnyttjar man att esterbindningarna kan brytas igen.' },
        { typ: 'text', text: 'Fettet kokas med *lut*, som i det här fallet är natriumhydroxid löst i vatten. Natriumhydroxid består av natriumjoner och hydroxidjoner, \\(\\ce{OH-}\\)⁠. Det är ett exempel på en bas. Vad ordet ”bas” betyder förklaras i kapitlet om syror och baser. Lut är mycket frätande och måste hanteras med skyddsglasögon och lämpliga skyddshandskar.' },
        { typ: 'text', text: 'När fettet reagerar med natriumhydroxiden bryts fettets tre esterbindningar. Då bildas glycerol och fettsyrornas natriumsalter. Reaktionen kallas *förtvålning*.' },
        { typ: 'text', text: '\\[\\text{fett} + \\text{natriumhydroxid} \\rightarrow \\text{tvål} + \\text{glycerol}\\]' },
        { typ: 'text', text: 'Om fettet innehåller stearinsyra bildas natriumstearat. Om det innehåller palmitinsyra bildas natriumpalmitat.' },
        // [BILD K2: ny k5-d2, Förtvålning. Förebild SK s. 137. Vänster: fettmolekylen i samma schematiska stil som k5-l10, glycerol med tre fettsyror och de tre esterbindningarna inringade. Plus tre natriumjoner och tre hydroxidjoner (OH⁻). Pil märkt ”kokas”. Höger: glycerol med tre OH-grupper, och tre fettsyrajoner (lång sicksack med COO⁻ i änden), var och en med en natriumjon bredvid, märkta ”tvål”. Alt: ”En fettmolekyl kokas med natriumhydroxid. De tre esterbindningarna bryts. Det bildas glycerol och tre fettsyrajoner som tillsammans med natriumjoner är tvål.” Bildtext Standard: ”Luten bryter fettets tre esterbindningar. Kvar blir glycerol och tvål.” Bildtext Enkel: ”Fettet delas i glycerol och tre delar tvål.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-d2.svg', bredd: 900, hojd: 642, beskrivning: 'En fettmolekyl kokas med natriumhydroxid. De tre esterbindningarna bryts. Det bildas glycerol och tre fettsyrajoner som tillsammans med natriumjoner är tvål.', bildtext: 'Luten bryter fettets tre esterbindningar. Kvar blir glycerol och tvål.' },
        { typ: 'rubrik', text: 'Fabrikstillverkning gjorde tvål tillgänglig för fler' },
        { typ: 'text', text: 'Människor har tillverkat tvål i tusentals år, men under 1800-talet började tvål tillverkas i stor skala i fabriker. När fler människor fick tillgång till tvål förbättrades hygienen och smittspridningen minskade.' }
      ]
    },
    {
      id: 'tensider', titel: 'Tensider tar bort smuts och fett',
      block: [
        { typ: 'rubrik', text: 'Tvålens negativa jon har två olika delar' },
        { typ: 'text', text: 'I Materia läste du hur emulgeringsmedel kan hålla fett och vatten blandade. Här ser du hur tvålens kemiska uppbyggnad gör detta möjligt. Stearatjonen i tvål har två delar med helt olika egenskaper.' },
        { typ: 'text', text: 'I ena änden finns den negativt laddade delen som har bildats när karboxylgruppen lämnade ifrån sig en vätejon. Den dras till vattenmolekylerna. En sådan vattenvänlig del kallas *hydrofil*.' },
        { typ: 'text', text: 'Resten av stearatjonen består av en lång, opolär kolvätekedja. Den dras till fett och olja men har svårt att blandas med vatten. Den fettvänliga delen är *hydrofob*, vilket betyder ungefär vattenskyende.' },
        // [BILD K3: ny k5-d3, Tvålens jon. Förebild SK s. 138. Stearatjonen ritad på två sätt ovanför varandra. Överst: kondenserad strukturformel med sicksackkedja och COO⁻ i änden, och en natriumjon bredvid. Under: samma jon som modell, ett runt huvud märkt ”hydrofil, vattenvänlig, laddad” och en lång svans märkt ”hydrofob, fettvänlig, opolär”. Alt: ”Tvålens negativa jon har ett laddat huvud som dras till vatten och en lång kolvätekedja som dras till fett.” Bildtext Standard: ”Ett laddat, vattenvänligt huvud och en lång, fettvänlig svans.” Bildtext Enkel: ”Huvudet dras till vatten. Svansen dras till fett.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-d3.svg', bredd: 700, hojd: 254, beskrivning: 'Tvålens negativa jon har ett laddat huvud som dras till vatten och en lång kolvätekedja som dras till fett.', bildtext: 'Ett laddat, vattenvänligt huvud och en lång, fettvänlig svans.' },
        { typ: 'rubrik', text: 'Tensider sänker vattnets ytspänning' },
        { typ: 'text', text: 'Ämnen som har en vattenvänlig och en fettvänlig del och som sänker vattnets ytspänning kallas *tensider|tensid*. Tvål är ett exempel på en tensid.' },
        { typ: 'text', text: 'Vattenmolekylerna dras till varandra. Vid vattenytan gör denna dragning att ytan uppför sig ungefär som en tunn, elastisk hinna. Det kallas *ytspänning*. Ytspänningen gör bland annat att vatten kan bilda runda droppar på en yta.' },
        { typ: 'text', text: 'Tensider samlas vid vattenytan och minskar ytspänningen. Då kan vattnet lättare breda ut sig och tränga in mellan fibrerna i ett tyg. Tensider kallas därför också *ytaktiva ämnen|ytaktivt ämne*.' },
        // [BILD K4: ny k5-d4, Ytspänning. AI-foto i två delar sida vid sida, samma tyg och samma ljus: vänster en rund vattendroppe som ligger kvar ovanpå ett mörkt tyg, höger samma sorts droppe med lite diskmedel som har brett ut sig och sugits in i tyget. Inga varumärken. Alt: ”Till vänster ligger en vattendroppe kvar som en kula på tyget. Till höger har en droppe med diskmedel brett ut sig och sugits in.” Bildtext Standard: ”Tensiden sänker ytspänningen, så att vattnet kan tränga in i tyget.” Bildtext Enkel: ”Med tensid sjunker vattnet in i tyget.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-d4.webp', bredd: 1536, hojd: 1024, beskrivning: 'Till vänster ligger en vattendroppe kvar som en kula på tyget. Till höger har en droppe med diskmedel brett ut sig och sugits in.', bildtext: 'Tensiden sänker ytspänningen, så att vattnet kan tränga in i tyget.' },
        { typ: 'rubrik', text: 'Tensider omger fettet så att det kan sköljas bort' },
        { typ: 'text', text: 'När tvål kommer i kontakt med en fettfläck tränger de fettvänliga kolvätekedjorna in i fettet. De vattenvänliga ändarna är samtidigt vända ut mot vattnet. När man gnuggar lossnar fettet i små droppar. Varje fettdroppe omges av tensider med de vattenvänliga ändarna utåt.' },
        { typ: 'text', text: 'Tensiderna hindrar fettdropparna från att slås ihop igen och minskar risken för att fettet fastnar på nytt. Fettet och den smuts som sitter i det kan sedan sköljas bort med vattnet.' },
        // [BILD K5: ny k5-d5, Så tar tvål bort fett. Förebild SK s. 139. Tre steg i rad, i samma stil som modellen i k5-d3: 1) en fettfläck på ett tyg, där tensidernas svansar har trängt in i fettet och huvudena pekar ut i vattnet. 2) fettet lyfts från tyget när man gnuggar. 3) en fri fettdroppe i vattnet, helt omgiven av tensider med huvudena utåt. Under varje steg en kort rad: ”svansarna tränger in i fettet”, ”fettet lossnar”, ”fettdroppen sköljs bort”. Alt: ”Tre steg: tensidernas svansar tränger in i en fettfläck, fettet lossnar från tyget, och fettdroppen omges av tensider och följer med vattnet.” Bildtext Standard: ”Svansarna fäster i fettet och huvudena i vattnet. Fettet lossnar och sköljs bort.” Bildtext Enkel: ”Tvålen griper fettet med svansen och vattnet med huvudet.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-d5.svg', bredd: 960, hojd: 268, beskrivning: 'Tre steg: tensidernas svansar tränger in i en fettfläck, fettet lossnar från tyget, och fettdroppen omges av tensider och följer med vattnet.', bildtext: 'Svansarna fäster i fettet och huvudena i vattnet. Fettet lossnar och sköljs bort.' },
        { typ: 'rubrik', text: 'Syntetiska tensider fungerar på samma sätt' },
        { typ: 'text', text: 'I moderna tvättmedel och diskmedel används ofta *syntetiska tensider|syntetisk tensid*. De framställs genom kemiska reaktioner med råvaror från bland annat råolja och växtoljor. Precis som tvål har de en hydrofil och en hydrofob del. Det är denna kombination som gör att de kan hjälpa vatten att ta bort fett och smuts.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Organiska syror kan bilda salter när syrans vätejon ersätts av en metalljon. Salternas namn slutar på -⁠at.',
          'Tvål består av salter av fettsyror, till exempel natriumstearat.',
          'Vid förtvålning reagerar fett med lut. Esterbindningarna bryts och det bildas tvål och glycerol.',
          'Tensider har en vattenvänlig, hydrofil del och en fettvänlig, hydrofob del. De sänker vattnets ytspänning.',
          'Tvål och syntetiska tensider omger små fettdroppar så att fett och smuts kan sköljas bort med vatten.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
