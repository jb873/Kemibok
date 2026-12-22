/* 📗 ENKEL – ur doc/leveranser/hallbar-utveckling/Kap4-D4-A-Vaxthuseffekten-och-klimatet-alla-nivaer-v4.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Gaserna i atmosfären avgör jordens temperatur' },
        { typ: 'text', text: 'Runt jorden finns ett lager av luft. Det kallas atmosfären. Några av gaserna i luften fungerar nästan som ett täcke. De gör att jorden inte blir så kall. Utan dem skulle nästan hela jorden vara täckt av is. Men om det blir mer av de här gaserna blir jorden för varm. Det är det som händer nu.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur solen, jorden och luften tillsammans bestämmer jordens *energibalans*',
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
        { typ: 'rubrik', text: 'Solen värmer jorden' },
        { typ: 'text', text: 'Solen skickar energi till jorden som ljus. En del av ljuset studsar tillbaka ut i rymden från moln, snö och is. Resten tas upp av marken, haven och luften. Då blir de varma. En mörk yta, som havet eller skogen, tar upp mer energi än en vit yta, som snö.' },
        { typ: 'rubrik', text: 'Jorden strålar ut värme' },
        { typ: 'text', text: 'Allt som är varmt sänder ut strålning. Ju varmare något är, desto mer strålar det. Jorden är mycket kallare än solen. Därför lyser jorden inte, men den sänder ut en osynlig strålning som kallas *värmestrålning*. Du känner värmestrålning när du håller handen nära en varm spisplatta utan att röra den.' },
        { typ: 'rubrik', text: 'Växthusgaserna skickar tillbaka värme' },
        { typ: 'text', text: 'Några gaser i luften kan fånga värmestrålning. De kallas *växthusgaser|växthusgas*. De viktigaste är vattenånga, koldioxid, metan och lustgas. Kvävgas och syrgas, som är det mesta av luften, är inga växthusgaser.' },
        { typ: 'text', text: 'Så här går det till:' },
        { typ: 'numrerad', punkter: [
          'Jorden strålar ut värme.',
          'Växthusgaserna fångar en del av värmen.',
          'Gaserna skickar ut värmen igen, åt alla håll.',
          'En del går ut i rymden, men en del går tillbaka ner mot marken. Det kallas *återstrålning*.'
        ] },
        { typ: 'text', text: 'Marken får alltså värme både från solen och från luften. Därför blir jorden varmare. Det kallas den *naturliga växthuseffekten|naturlig växthuseffekt*.' },
        // [BILD A1: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-a1.svg', bredd: 880, hojd: 560, beskrivning: 'Jordens energibalans. Solstrålning når marken, och en del reflekteras av ett moln ut i rymden. Marken sänder ut värmestrålning som tas upp av växthusgaserna i atmosfären. Atmosfären strålar en del tillbaka mot marken och en del ut i rymden.', bildtext: 'Den gula pilen är solljus. De vågiga pilarna är värmestrålning från marken och från luften.' },
        { typ: 'rubrik', text: 'In och ut måste vara lika' },
        { typ: 'text', text: 'I De sex principerna läste du om tillförsel och bortförsel. Om lika mycket kommer in som går ut är mängden oförändrad. Samma sak gäller energin på jorden. När jorden skickar ut lika mycket energi i rymden som den får från solen är det *energibalans*. Då är temperaturen jämn.' },
        { typ: 'text', text: 'Växthusgaserna gör att värmen åker fram och tillbaka mellan marken och luften innan den kommer ut i rymden. Därför måste jorden vara varmare för att lika mycket ska komma ut. Utan växthusgaser skulle det vara ungefär −18 °C på jorden i medeltal. Med dem är det ungefär +15 °C. Utan den naturliga växthuseffekten skulle vi inte kunna leva här.' }
      ]
    },
    {
      id: 'forstarkt', titel: 'Människan förstärker växthuseffekten',
      block: [
        { typ: 'rubrik', text: 'Mer gas ger mindre ut' },
        { typ: 'text', text: 'Människorna släpper ut mer växthusgaser. Då fångar luften mer av jordens värmestrålning. Mer värme går tillbaka till marken, och mindre kommer ut i rymden. Från solen kommer lika mycket energi som förut. Det kommer alltså in mer än det går ut. Då blir jorden varmare, särskilt haven.' },
        { typ: 'text', text: 'När jorden blir varmare strålar den ut mer. Till slut kan det bli balans igen, men vid en högre temperatur. Det kallas den *förstärkta växthuseffekten|förstärkt växthuseffekt*. Jorden är nu ungefär 1,3 °C varmare än för 150 år sedan.' },
        // [BILD A2: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-a2.svg', bredd: 880, hojd: 600, beskrivning: 'Tre lägen under varandra med lika mycket solstrålning in. 1: naturlig balans, lika mycket ut som in. 2: fler växthusgaser, mer värmestrålning tillbaka mot marken och mindre ut i rymden. 3: ny balans vid högre temperatur.', bildtext: 'Lika mycket solljus i alla tre. I mitten går mindre ut, och därför blir jorden varmare.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: växthusgaserna gör att mindre värme kommer ut i rymden, och därför blir jorden varmare tills det blir en ny balans.' },
        { typ: 'rubrik', text: 'Gaserna kommer från det vi gör' },
        { typ: 'punkter', punkter: [
          'Koldioxid kommer när vi eldar kol, olja och naturgas. Kolet har legat i berget i miljontals år, och nu kommer det ut i luften. Det har du läst om i kolets kretslopp.',
          '*Metan* kommer bland annat från kor och andra idisslare, från gödsel och från soptippar. Metan fångar värme mycket bättre än koldioxid.',
          '*Lustgas* kommer från gödsel på åkrarna.'
        ] }
      ]
    },
    {
      id: 'foljder', titel: 'Ett varmare klimat förändrar naturen',
      block: [
        { typ: 'rubrik', text: 'Havet stiger och vädret blir värre' },
        { typ: 'text', text: 'När isar på land smälter rinner vattnet ut i havet. Varmt vatten tar dessutom lite mer plats än kallt. Därför stiger havet. Sedan år 1900 har det stigit ungefär 20 cm. Det blir också fler värmeböljor, mer torka och fler kraftiga skyfall.' },
        { typ: 'rubrik', text: 'Värmen kan göra sig själv större' },
        { typ: 'text', text: 'I norr finns mark som alltid är frusen. Den kallas *permafrost*. I den finns gamla växtdelar. När marken tinar börjar de brytas ner. Då kommer det ut koldioxid och metan, och det blir ännu varmare.' },
        { typ: 'text', text: 'Is gör samma sak på ett annat sätt:' },
        { typ: 'numrerad', punkter: [
          'Det blir varmare och isen smälter.',
          'Under isen finns mörkt vatten eller mörk mark.',
          'Det mörka tar upp mer solljus än den vita isen.',
          'Det blir ännu varmare, och mer is smälter.'
        ] },
        { typ: 'text', text: 'Det kallas *självförstärkning*.' },
        // [BILD A3: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-a3.svg', bredd: 440, hojd: 290, beskrivning: 'Självförstärkning med is som en slinga i fyra steg: mindre snö och is, mer solljus tas upp, högre temperatur och mer is smälter, så att det blir ännu mindre snö och is.', bildtext: 'Följ pilarna runt. Varje varv blir det lite varmare.' }
      ]
    },
    {
      id: 'atgarder', titel: 'Utsläppen kan minska och kol kan lagras',
      block: [
        { typ: 'rubrik', text: 'Andra sätt att få energi' },
        { typ: 'text', text: 'Vi kan släppa ut mindre genom att använda el från sol, vind och vatten, spara energi, resa på andra sätt och äta mat som ger mindre utsläpp. Vätgas kan också användas som bränsle. När vätgas brinner blir det mest vatten. Men i dag tillverkas vätgas oftast av naturgas, och då blir det koldioxid. Vätgas kan också tillverkas av vatten med hjälp av el. Om elen kommer från sol eller vind blir det nästan inga utsläpp.' },
        { typ: 'rubrik', text: 'Kolet kan sparas' },
        { typ: 'text', text: 'En *kolsänka* tar upp mer kol än den släpper ut. En skog som växer är en kolsänka. Kol kan också sparas i hus byggda av trä. Man kan också fånga koldioxid i skorstenen och pumpa ner den djupt under havsbotten. Det kallas *CCS*.' },
        // [BILD A4: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-a4.svg', bredd: 880, hojd: 600, beskrivning: 'CCS i fyra steg: koldioxid avskiljs vid ett kraftvärmeverk, leds i rör till havs, pumpas ner och lagras i berggrunden djupt under havsbotten.', bildtext: 'Koldioxiden fångas i skorstenen och pumpas ner i berget under havet.' },
        { typ: 'text', text: 'Världens länder har lovat att försöka hålla uppvärmningen under 2 °C, helst 1,5 °C. Det kallas Parisavtalet. Alla åtgärder hjälper inte lika mycket. Därför behöver man jämföra dem.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Solen värmer jorden, och jorden strålar ut värme. När lika mycket energi går ut som kommer in är det energibalans.',
          'Växthusgaserna skickar tillbaka en del av värmen. Det är den naturliga växthuseffekten. Utan den vore jorden ungefär −18 °C.',
          'När det blir mer växthusgaser kommer mindre värme ut. Jorden blir varmare tills det blir balans igen.',
          'Havet stiger, vädret blir mer extremt och smältande is kan göra uppvärmningen ännu större.',
          'Vi kan släppa ut mindre och spara kol i skog, trähus och under havsbotten.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
