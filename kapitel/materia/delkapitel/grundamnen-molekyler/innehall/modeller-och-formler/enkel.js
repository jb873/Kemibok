/* 📗 ENKEL – ur doc/leveranser/grundamnen-molekyler/Kap1-D3-C-Modeller-och-formler-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En formel och en modell visar olika saker' },
        { typ: 'text', text: 'Molekyler är alldeles för små för att se. Därför använder kemister två sätt att visa dem. Det ena är modeller, som ser ut som små kulor. Det andra är formler, som är skrivna med bokstäver och siffror. I den här texten lär du dig båda, och dessutom hur du kan räkna ut antalet atomer ur namnet på en förening.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur en *pinn-kul-modell* och en *kalottmodell* visar en molekyl',
          'skillnaden mellan *summaformel* och *strukturformel*',
          'hur *räkneord* i namnet visar hur många atomer en förening har'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'modeller', titel: 'Modeller visar hur atomerna sitter ihop',
      block: [
        { typ: 'rubrik', text: 'Kulor och pinnar' },
        { typ: 'text', text: 'I en *pinn-kul-modell* är atomerna kulor. Mellan kulorna sitter pinnar. En pinne visar att två atomer sitter ihop. Det som håller ihop atomerna kallas en *kemisk bindning*. Med pinnarna är det lätt att se vilken atom som sitter ihop med vilken.' },
        { typ: 'rubrik', text: 'Varje atomslag har en färg' },
        { typ: 'text', text: 'Kulorna har olika färger, och färgerna är bestämda. Kol är svart, väte är vitt, syre är rött och kväve är blått. En vattenmolekyl ser alltså ut som en röd kula med två vita kulor fast i sig. Kom ihåg att pinnarna bara finns i modellen. Mellan riktiga atomer finns inga pinnar.' },
        { typ: 'rubrik', text: 'Kulor som går ihop' },
        { typ: 'text', text: 'I en *kalottmodell* sitter kulorna så tätt att de går in i varandra. Då ser man bättre hur molekylen ser ut på utsidan och hur stor plats den tar. Men det blir svårare att se vilka atomer som sitter ihop.' },
        // [BILD C1: vattenmolekylen som pinn-kul-modell och kalottmodell]
        { typ: 'figur', namn: 'bild', bild: 'img/m3-c1.svg', bredd: 440, hojd: 134, beskrivning: 'Två modeller av en vattenmolekyl. Till vänster en röd syrekula med två vita vätekulor fästa med pinnar. Till höger samma molekyl där kulorna går in i varandra.', bildtext: 'Till vänster syns pinnarna mellan atomerna. Till höger går kulorna ihop, och då syns formen bättre.' },
        { typ: 'rubrik', text: 'Två modeller för olika saker' },
        { typ: 'text', text: 'Båda modellerna är förenklingar. Ingen av dem är ”rätt”. Man väljer den modell som visar det man vill visa: pinn-kul-modellen för att se bindningarna, kalottmodellen för att se formen.' }
      ]
    },
    {
      id: 'formler', titel: 'Formler beskriver molekyler med bokstäver och siffror',
      block: [
        { typ: 'rubrik', text: 'Summaformeln räknar atomerna' },
        { typ: 'text', text: 'En *summaformel* talar om vilka atomer en molekyl har och hur många det finns av varje. Vattnets summaformel är \\(\\ce{H2O}\\)⁠: två väteatomer och en syreatom. Koldioxid är \\(\\ce{CO2}\\)⁠: en kolatom och två syreatomer. Metan är \\(\\ce{CH4}\\)⁠: en kolatom och fyra väteatomer. Ammoniak är \\(\\ce{NH3}\\)⁠: en kväveatom och tre väteatomer.' },
        { typ: 'rubrik', text: 'Men summaformeln visar inte formen' },
        { typ: 'text', text: 'Summaformeln säger bara hur många atomer det finns. Den säger ingenting om vilka atomer som sitter ihop med vilka.' },
        { typ: 'rubrik', text: 'Strukturformeln visar vem som sitter ihop med vem' },
        { typ: 'text', text: 'I en *strukturformel* ritar man ut atomerna med sina bokstäver, och sätter ett streck för varje bindning. Vatten skrivs H–O–H. Strecken visar att båda väteatomerna sitter fast i syreatomen, inte i varandra. I metan står C i mitten, och från den går fyra streck, ett till varje H.' },
        // [BILD C2: summaformel och strukturformel för vatten, metan och ammoniak]
        { typ: 'figur', namn: 'bild', bild: 'img/m3-c2.webp', bredd: 1800, hojd: 600, beskrivning: 'Tre strukturformler. Vatten: H, O, H med ett streck mellan varje väte och syret. Metan: C i mitten med fyra streck till fyra H. Ammoniak: N i mitten med tre streck till tre H.', bildtext: 'Räkna strecken från varje atom: H har ett, O två, N tre och C fyra.' },
        { typ: 'rubrik', text: 'Räkna strecken' },
        { typ: 'text', text: 'I de här molekylerna har varje atomslag ett bestämt antal streck. Väte har alltid ett streck. Syre har två. Kväve har tre. Kol har fyra. Varför det är så får du lära dig senare. Nu räcker det att du kommer ihåg antalen.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: summaformeln visar hur många atomer det finns, strukturformeln visar hur de sitter ihop.' }
      ]
    },
    {
      id: 'namn', titel: 'Namnet på en förening visar hur många atomer den har',
      block: [
        { typ: 'rubrik', text: 'Räkneord från grekiskan' },
        { typ: 'text', text: 'Många namn på kemiska föreningar innehåller små räkneord från grekiskan. ”Mono” betyder ett, ”di” betyder två, ”tri” betyder tre, ”tetra” betyder fyra och ”penta” betyder fem. De kallas *räkneord*.' },
        { typ: 'rubrik', text: 'Så läser du namnet' },
        { typ: 'text', text: 'Räkneordet står precis framför det atomslag som det räknar. Kolmonoxid, CO, har en syreatom. Koldioxid, \\(\\ce{CO2}\\)⁠, har två syreatomer. Svaveltrioxid, \\(\\ce{SO3}\\)⁠, har tre syreatomer. Koltetraklorid, \\(\\ce{CCl4}\\)⁠, har fyra kloratomer. Räkneordet säger alltså samma sak som den lilla siffran i formeln.' },
        // [BILD C3: räkneorden i kolmonoxid, koldioxid, svaveltrioxid och koltetraklorid]
        { typ: 'figur', namn: 'bild', bild: 'img/m3-c3.svg', bredd: 440, hojd: 154, beskrivning: 'Fyra molekyler. Kolmonoxid med en kolatom och en syreatom. Koldioxid med en kolatom och två syreatomer. Svaveltrioxid med en svavelatom och tre syreatomer. Koltetraklorid med en kolatom och fyra kloratomer.', bildtext: 'Mono är ett, di är två, tri är tre och tetra är fyra. Räkna atomerna och jämför.' },
        { typ: 'rubrik', text: 'Ingen etta först' },
        { typ: 'text', text: 'Framför det första atomslaget brukar man inte skriva ”mono”. Det heter koldioxid, inte monokoldioxid, fast det bara finns en kolatom.' },
        { typ: 'rubrik', text: 'Några föreningar har egna namn' },
        { typ: 'text', text: 'Vissa vanliga föreningar har namn som inte följer reglerna: vatten, \\(\\ce{H2O}\\)⁠, metan, \\(\\ce{CH4}\\)⁠, och ammoniak, \\(\\ce{NH3}\\)⁠. Där får du läsa antalet i formeln i stället.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Pinn-kul-modellen visar atomer som kulor och bindningar som pinnar. Kalottmodellen visar molekylens form. Kol är svart, väte vitt, syre rött och kväve blått.',
          'Summaformeln visar antalet atomer, till exempel \\(\\ce{CH4}\\)⁠. Strukturformeln visar hur de sitter ihop, till exempel H–O–H.',
          'Väte har ett streck, syre två, kväve tre och kol fyra.',
          'Mono, di, tri, tetra och penta betyder ett, två, tre, fyra och fem. Koldioxid har två syreatomer.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
