/* 📘 STANDARD – ur doc/leveranser/hallbar-utveckling/Kap4-D4-A-Vaxthuseffekten-och-klimatet-alla-nivaer-v4.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Gaserna i atmosfären avgör jordens temperatur' },
        { typ: 'text', text: 'Utan växthusgaserna i atmosfären skulle stora delar av jorden vara täckta av is. Men när människan släpper ut mer av dem stiger jordens temperatur. Förklaringen finns i hur energi överförs mellan solen, jorden och atmosfären.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur solens strålning, jordens utstrålning och atmosfärens återstrålning bestämmer jordens *energibalans*',
          'hur människan förstärker växthuseffekten',
          'vilka följder ett varmare klimat får',
          'hur klimatpåverkan kan minska'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'naturlig', titel: 'Den naturliga växthuseffekten gör jorden beboelig',
      block: [
        { typ: 'rubrik', text: 'Solen värmer jorden, och jorden strålar ut värme' },
        // [BILD A1: ny h4-a1, jordens energibalans: inkommande solstrålning, reflekterad solstrålning, jordens utstrålning, atmosfärens återstrålning och värmestrålning som går ut i rymden, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-a1.svg', bredd: 880, hojd: 560, beskrivning: 'Jordens energibalans. Solstrålning når marken, och en del reflekteras av ett moln ut i rymden. Marken sänder ut värmestrålning som tas upp av växthusgaserna i atmosfären. Atmosfären strålar en del tillbaka mot marken och en del ut i rymden.', bildtext: 'Jordytan får energi både från solen och från atmosfärens återstrålning. I energibalans går lika mycket energi ut i rymden som kommer in.' },
        { typ: 'text', text: 'Solen är jordens viktigaste energikälla. Energin når jorden som strålning, framför allt som synligt ljus. Moln, snö och is reflekterar en del av solstrålningen tillbaka ut i rymden, medan resten tas upp av atmosfären, marken och haven och blir till värme. Mörka ytor som hav och skog tar upp mer av solens energi än ljusa ytor som snö och is.' },
        { typ: 'text', text: 'Allt som är varmare än den absoluta nollpunkten sänder ut strålning, och ju varmare något är, desto mer energi strålar det ut. Eftersom jordytan är mycket kallare än solen sänder den inte ut synligt ljus utan *värmestrålning*, som också kallas infraröd strålning. Den energi som jordytan strålar ut kallas jordens utstrålning. En del av värmestrålningen passerar genom atmosfären och fortsätter ut i rymden, medan resten tas upp av gaser och moln i atmosfären.' },
        { typ: 'rubrik', text: 'Växthusgaserna strålar tillbaka värme mot jordytan' },
        { typ: 'text', text: 'De gaser i atmosfären som kan ta upp värmestrålning kallas *växthusgaser|växthusgas*. De viktigaste är vattenånga, koldioxid, metan och dikväveoxid, som också kallas lustgas. Kvävgas och syrgas, som är det mesta av luften, är inga växthusgaser.' },
        { typ: 'text', text: 'När växthusgaserna tar upp värmestrålning överförs energi till atmosfären, som i sin tur sänder ut värmestrålning åt alla håll. En del går ut i rymden, men en del går tillbaka mot jordytan. Den delen kallas atmosfärens *återstrålning*. Jordytan får alltså energi från två håll, både från solen och från atmosfären, och förlorar därför energi långsammare än den skulle ha gjort utan växthusgaser. Det är den *naturliga växthuseffekten|naturlig växthuseffekt*.' },
        { typ: 'rubrik', text: 'Energibalansen bestämmer jordens medeltemperatur' },
        { typ: 'text', text: 'I delkapitlet De sex principerna läste du att mängden av något är oförändrad när tillförseln och bortförseln är lika stora. Samma princip gäller jordens energi. När jorden och atmosfären tillsammans strålar ut lika mycket energi i rymden som de tar upp från solen råder *energibalans*, och jordens medeltemperatur är stabil. Tar jorden upp mer energi än den strålar ut stiger temperaturen, och strålar den ut mer än den tar upp sjunker temperaturen.' },
        { typ: 'text', text: 'Återstrålningen tillför ingen ny energi utifrån. Den gör att energin går fram och tillbaka mellan jordytan och atmosfären flera gånger innan den lämnar jorden. Därför måste jordytan vara varmare för att lika mycket energi ska nå ut i rymden som kommer in från solen. Utan den naturliga växthuseffekten skulle jordens medeltemperatur vara ungefär −18 °C. Med den är medeltemperaturen omkring +15 °C, alltså ungefär 33 °C högre. Den naturliga växthuseffekten är en förutsättning för livet på jorden som vi känner det.' }
      ]
    },
    {
      id: 'forstarkt', titel: 'Människan förstärker växthuseffekten',
      block: [
        { typ: 'rubrik', text: 'Fler växthusgaser rubbar energibalansen' },
        // [BILD A2: ny h4-a2, tre lägen under varandra: naturlig energibalans, rubbad balans när halten växthusgaser har ökat (mer återstrålning, mindre utstrålning till rymden), ny balans vid högre temperatur; lika mycket inkommande solstrålning i alla tre, förlopp]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-a2.svg', bredd: 880, hojd: 600, beskrivning: 'Tre lägen under varandra med lika mycket solstrålning in. 1: naturlig balans, lika mycket ut som in. 2: fler växthusgaser, mer värmestrålning tillbaka mot marken och mindre ut i rymden. 3: ny balans vid högre temperatur.', bildtext: 'Fler växthusgaser gör att mindre värmestrålning når ut i rymden. Jorden blir varmare tills en ny balans uppstår.' },
        { typ: 'text', text: 'När halten växthusgaser i atmosfären ökar tas en större del av jordens utstrålning upp. Återstrålningen mot jordytan ökar, och till en början når mindre värmestrålning ut i rymden. Solen skickar lika mycket energi som förut, men bortförseln av energi har minskat. Energibalansen rubbas, och energi samlas på jorden, framför allt i haven.' },
        { typ: 'text', text: 'När jordytan och atmosfären blir varmare strålar de ut mer energi. Om halten växthusgaser slutar öka kan det så småningom uppstå en ny energibalans, men vid en högre medeltemperatur. Det liknar hur en sjö får en ny balans när tillförseln av fosfor ändras. Det här kallas den *förstärkta växthuseffekten|förstärkt växthuseffekt*. Sedan slutet av 1800-talet har jordens medeltemperatur stigit med omkring 1,3 °C.' },
        { typ: 'rubrik', text: 'Koldioxid, metan och lustgas kommer från människans verksamhet' },
        { typ: 'text', text: 'När fossila bränslen förbränns förs kol som har legat lagrat i berggrunden i miljontals år tillbaka till luften som koldioxid. Det har du läst om i kolets kretslopp. Före industrialiseringen var koldioxidhalten i atmosfären omkring 280 ppm, och i dag är den omkring 425 ppm.' },
        { typ: 'text', text: '*Metan* kommer bland annat från idisslare, gödsel, risodlingar och soptippar. Metanmolekyler tar upp värmestrålning mycket effektivt, och räknat över 100 år ger metan ungefär 30 gånger så stor uppvärmning som samma massa koldioxid. *Lustgas* bildas bland annat när mikroorganismer i marken omvandlar kväveföreningar från gödsel på åkrarna. Det knyter an till kvävets kretslopp.' }
      ]
    },
    {
      id: 'foljder', titel: 'Ett varmare klimat förändrar naturen',
      block: [
        { typ: 'rubrik', text: 'Havsnivån stiger och extremt väder blir vanligare' },
        { typ: 'text', text: 'När glaciärer och inlandsisar smälter rinner mer vatten ut i haven, och havsvattnet utvidgar sig dessutom när det blir varmare. Sedan omkring 1900 har havsnivån stigit med ungefär 20 cm. Ett varmare klimat ökar också risken för värmeböljor, torka och kraftiga skyfall. Haven tar dessutom upp en del av koldioxiden från luften. Det ändrar havsvattnets kemiska egenskaper, vilket du läser om i kapitlet om syror och baser.' },
        { typ: 'rubrik', text: 'Uppvärmningen kan förstärka sig själv' },
        { typ: 'text', text: '*Permafrost* är mark som har varit frusen i flera år i följd. Den innehåller gamla växtdelar som aldrig har brutits ner. När marken tinar kan mikroorganismer bryta ner dem, och då frigörs koldioxid och metan som värmer klimatet ännu mer. På liknande sätt blottas mörkare mark och vatten när snö och is smälter. De reflekterar mindre solljus och tar upp mer energi, så att ännu mer is smälter. Båda förloppen är exempel på *självförstärkning*: uppvärmningen leder till förändringar som i sin tur ökar uppvärmningen.' },
        // [BILD A3: ny h4-a3, självförstärkning med is: mindre snö och is, mer solljus tas upp, högre temperatur, mer is smälter, slinga]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-a3.svg', bredd: 440, hojd: 290, beskrivning: 'Självförstärkning med is som en slinga i fyra steg: mindre snö och is, mer solljus tas upp, högre temperatur och mer is smälter, så att det blir ännu mindre snö och is.', bildtext: 'Uppvärmningen leder till en förändring som i sin tur ökar uppvärmningen. Slingan förstärker sig själv.' }
      ]
    },
    {
      id: 'atgarder', titel: 'Utsläppen kan minska och kol kan lagras',
      block: [
        { typ: 'rubrik', text: 'Fossila bränslen kan ersättas' },
        { typ: 'text', text: 'Utsläppen kan minska med förnybar el, effektivare energianvändning, andra sätt att resa och transportera varor och mat med lägre klimatpåverkan. Vätgas kan också användas som drivmedel. När vätgas reagerar med syrgas bildas bara vatten, men vid förbränning i luft kan även kväveoxider bildas. I dag framställs vätgas främst ur fossilgas, och då bildas koldioxid redan vid tillverkningen. Med elektrolys kan elektricitet dela upp vatten i vätgas och syrgas, och om elen är förnybar blir utsläppen mycket små.' },
        { typ: 'rubrik', text: 'Kol kan lagras under lång tid' },
        // [BILD A4: ny h4-a4, CCS: koldioxid avskiljs vid ett kraftvärmeverk, transporteras till havs och lagras i berggrunden under havsbotten, förlopp]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-a4.svg', bredd: 880, hojd: 600, beskrivning: 'CCS i fyra steg: koldioxid avskiljs vid ett kraftvärmeverk, leds i rör till havs, pumpas ner och lagras i berggrunden djupt under havsbotten.', bildtext: 'Med CCS fångas koldioxiden vid kraftvärmeverket och lagras djupt under havsbotten i stället för att släppas ut i luften.' },
        { typ: 'text', text: 'En *kolsänka* tar upp mer kol än den avger. Växande skogar och torvmarker kan vara kolsänkor, och kol kan också lagras i träet i byggnader. Vid till exempel kraftvärmeverk kan koldioxid avskiljas från rökgaserna, transporteras bort och lagras i berggrunden djupt under havsbotten. Metoden kallas *CCS*, efter engelskans carbon capture and storage.' },
        { typ: 'text', text: 'Genom Parisavtalet från 2015 enades världens länder om att hålla uppvärmningen väl under 2 °C, med sikte på 1,5 °C. Olika åtgärder har olika stor effekt. För att värdera dem behöver man jämföra hur mycket de minskar utsläppen och hur länge kolet förblir lagrat.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Solen värmer jordytan, som i sin tur sänder ut värmestrålning. När jorden strålar ut lika mycket energi i rymden som den tar upp från solen råder energibalans.',
          'Växthusgaserna tar upp en del av jordens utstrålning och strålar tillbaka en del mot jordytan. Det är den naturliga växthuseffekten, som gör jordens medeltemperatur omkring 33 °C högre.',
          'När halten växthusgaser ökar rubbas energibalansen. Temperaturen stiger tills en ny balans uppstår vid en högre temperatur.',
          'Uppvärmningen höjer havsnivån och ökar risken för extremt väder. Tinande permafrost och smältande is kan förstärka uppvärmningen ytterligare.',
          'Utsläppen kan minska när fossila bränslen ersätts, och kol kan lagras i kolsänkor eller med CCS.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
