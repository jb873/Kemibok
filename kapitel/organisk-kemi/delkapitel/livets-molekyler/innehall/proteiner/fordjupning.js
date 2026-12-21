/* 📕 FÖRDJUPNING – ur doc/leveranser/livets-molekyler/Kap2-D6-C-Proteiner-alla-nivaer-v3.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Formen byggs i flera steg' },
        { typ: 'text', text: 'Standardtexten säger att kedjan viks till en bestämd form som hålls på plats av svaga bindningar. Här ser vi hur formen byggs upp i flera nivåer, vilka bindningar som håller den, hur kedjan kan hitta rätt form så snabbt, och ett försök som visade att formen finns inskriven i ordningen på aminosyrorna.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'att ett protein har flera nivåer av struktur, och vad *vätebindningar|vätebindning* och *svavelbryggor|svavelbrygga* gör',
          'hur en kedja kan vika sig rätt på bråkdelen av en sekund',
          'vad Anfinsens försök visade om denaturering'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'nivaer', titel: 'Proteinet har flera nivåer',
      block: [
        { typ: 'rubrik', text: 'Ordning, spiral och veck' },
        { typ: 'text', text: 'Kemister beskriver proteinets form i nivåer. Den första nivån är ordningen på aminosyrorna i kedjan. På nästa nivå bildar korta delar av kedjan spiraler och veckade band. De hålls ihop av *vätebindningar|vätebindning* mellan peptidbindningarna längs kedjan. En vätebindning bildas mellan en väteatom som sitter på kväve eller syre och en syreatom längre bort, samma slags kraft mellan molekyler som du har mött i Materia och i texten om kolhydrater. Spiralerna och banden viks sedan ihop till proteinets hela tredimensionella form. Vissa proteiner, som hemoglobin, består dessutom av flera kedjor som passar ihop. Hemoglobin har fyra.' },
        { typ: 'rubrik', text: 'Svavelbryggor låser formen' },
        { typ: 'text', text: 'Två av aminosyrorna har svavel i sidokedjan. När två sådana sidokedjor kommer nära varandra kan svavelatomerna bindas ihop med en kovalent bindning, en *svavelbrygga|svavelbrygga*. Svavelbryggor är mycket starkare än vätebindningar och låser formen. Hår innehåller många svavelbryggor i keratinet. Vid en permanent bryts bryggorna med kemikalier, håret formas på spolar, och sedan bildas nya bryggor som håller den nya formen.' },
        // [BILD K6: ny k6-c2, Proteinets nivåer. Förebild SK s. 170–171. Modell i tre steg från vänster till höger. 1: en rad färgade kulor (aminosyror) märkt ”ordning”. 2: samma kedja med en spiral och ett veckat band, med streckade linjer för vätebindningar, märkt ”spiral och veck”. 3: hela kedjan ihopvikt till ett klot, med en gul svavelbrygga S–S markerad, märkt ”form”. Alt: ”Tre steg. Först en rad aminosyror. Sedan bildar kedjan en spiral och ett veckat band som hålls ihop av vätebindningar. Sist viks allt ihop till ett klot som låses av en svavelbrygga.” Bildtext Fördjupning: ”Ordning, spiral och veck, och hela formen. Vätebindningar och svavelbryggor håller ihop den.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-c2.svg', bredd: 580, hojd: 354, beskrivning: 'Tre steg. Först en rad aminosyror. Sedan bildar kedjan en spiral och ett veckat band som hålls ihop av vätebindningar. Sist viks allt ihop till ett klot som låses av en svavelbrygga.', bildtext: 'Ordning, spiral och veck, och hela formen. Vätebindningar och svavelbryggor håller ihop den.' }
      ]
    },
    {
      id: 'veckning', titel: 'Kedjan hittar sin form själv',
      block: [
        { typ: 'rubrik', text: 'Veckningen sker i steg' },
        { typ: 'text', text: 'En kedja med hundra aminosyror kan i princip vikas på ett ofattbart stort antal sätt. Om kedjan prövade sig fram slumpmässigt skulle det ta längre tid än universums ålder att hitta rätt. Ändå viker sig ett protein på bråkdelen av en sekund. Förklaringen är att veckningen sker i steg. Små delar av kedjan hittar snabbt sina spiraler och veck, delarna hittar sedan varandra, och varje steg begränsar vad som kan hända härnäst.' },
        { typ: 'rubrik', text: 'Hjälp i trängseln' },
        { typ: 'text', text: 'Inne i en cell är det trångt, och en halvvikt kedja kan fastna i andra molekyler innan den är klar. Därför finns hjälpproteiner som håller nya kedjor avskilda tills veckningen är färdig. Vissa sjukdomar beror på proteiner som har vikts fel och sedan klumpar ihop sig.' }
      ]
    },
    {
      id: 'anfinsen', titel: 'Denaturering går ibland att ångra',
      block: [
        { typ: 'rubrik', text: 'Enzymet vek sig tillbaka' },
        { typ: 'text', text: 'År 1961 gjorde den amerikanske forskaren Christian Anfinsen ett försök med enzymet ribonukleas. Han tillsatte ämnen som bröt de bindningar som höll formen, så att kedjan vecklades ut och enzymet slutade fungera. Sedan tog han försiktigt bort ämnena igen. Då vek sig enzymet tillbaka av sig självt, till samma form och med full funktion. Försöket visade att all information om formen finns i ordningen på aminosyrorna. Anfinsen fick nobelpriset i kemi 1972.' },
        { typ: 'rubrik', text: 'Ägget blir inte rått igen' },
        { typ: 'text', text: 'Ett stekt ägg kan ändå inte bli rått igen. Skillnaden är att äggvitan innehåller enormt många proteinmolekyler tätt ihop. När de vecklas ut fastnar de i varandra innan de hinner vika sig tillbaka, och de bildar ett nätverk av hopklumpade kedjor. En ensam molekyl kan hitta tillbaka till sin form. Många molekyler i en klump kan det inte.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att kedjan viks till en bestämd form som hålls på plats av svaga bindningar, och att denaturering oftast inte går att ångra. Det stämmer. Fördjupningen visar att de svaga bindningarna är vätebindningar, att svavelbryggor låser formen, att kedjan hittar formen i steg, och att det är trängseln, inte kemin, som gör att ett stekt ägg inte kan bli rått igen.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Proteinets form byggs i nivåer: ordningen på aminosyrorna, spiraler och veck, och hela den tredimensionella formen. Vissa proteiner består av flera kedjor.',
          'Vätebindningar håller ihop spiralerna och vecken. Svavelbryggor mellan svavelhaltiga sidokedjor låser formen, till exempel i hår.',
          'Kedjan viker sig i steg och hittar sin form på bråkdelen av en sekund.',
          'Anfinsens försök visade att all information om formen finns i ordningen på aminosyrorna. Ett ägg kan inte bli rått igen eftersom kedjorna klumpar ihop sig.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
