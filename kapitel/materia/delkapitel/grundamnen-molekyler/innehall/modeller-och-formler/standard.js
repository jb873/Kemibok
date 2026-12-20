/* 📘 STANDARD – ur doc/leveranser/grundamnen-molekyler/Kap1-D3-C-Modeller-och-formler-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En formel och en modell visar olika saker' },
        { typ: 'text', text: 'En vattenmolekyl består av två väteatomer och en syreatom. En formel kan visa vilka atomer som ingår, medan en modell också kan visa hur de sitter ihop och vilken form molekylen har.' },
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
        { typ: 'rubrik', text: 'Pinn-kul-modellen visar bindningarna' },
        { typ: 'text', text: 'I en *pinn-kul-modell* visas atomerna som kulor. Det som håller ihop två atomer i en molekyl kallas en *kemisk bindning* och visas som en pinne mellan kulorna. Pinnarna gör det lätt att se vilka atomer som sitter ihop och vilka vinklar bindningarna bildar. I en modell av vatten pekar till exempel de två pinnarna ut från syreatomen i olika riktningar. Därför ser molekylen böjd ut.' },
        { typ: 'text', text: 'Kulornas färger är överenskomna. Kol visas som svart, väte som vitt, syre som rött och kväve som blått. En vattenmolekyl visas därför med en röd kula och två vita. Färgerna hjälper oss att känna igen de olika atomslagen. Pinnarna är en del av modellen. I verkligheten finns det inga pinnar mellan atomerna.' },
        { typ: 'rubrik', text: 'Kalottmodellen visar molekylens form' },
        { typ: 'text', text: 'I en *kalottmodell* visas atomerna som kulor som går in i varandra. Den ger en bättre bild av förhållandet mellan atomernas storlek och hur nära varandra de sitter. Det gör det lättare att se molekylens yttre form och hur mycket plats den tar. Bindningarna är däremot svårare att urskilja, eftersom de inte visas som pinnar.' },
        // [BILD C1: vattenmolekylen som pinn-kul-modell och kalottmodell]
        { typ: 'figur', namn: 'bild', bild: 'img/m3-c1.svg', bredd: 440, hojd: 134, beskrivning: 'Två modeller av en vattenmolekyl. Till vänster en röd syrekula med två vita vätekulor fästa med pinnar. Till höger samma molekyl där kulorna går in i varandra.', bildtext: 'Samma vattenmolekyl i två modeller. Pinn-kul-modellen visar bindningarna, kalottmodellen visar molekylens form.' },
        { typ: 'text', text: 'Båda modellerna är förenklingar. Pinn-kul-modellen passar när vi vill följa en bindning från en atom till en annan eller jämföra vinklar. Kalottmodellen passar när vi vill se molekylens yttre form.' }
      ]
    },
    {
      id: 'formler', titel: 'Formler beskriver molekyler med bokstäver och siffror',
      block: [
        { typ: 'rubrik', text: 'Summaformeln visar vilka atomer som finns' },
        { typ: 'text', text: 'En *summaformel* visar vilka atomslag som finns i en molekyl och hur många atomer det finns av varje slag. Vatten har summaformeln \\(\\ce{H2O}\\) och koldioxid har summaformeln \\(\\ce{CO2}\\)⁠. Tvåan i \\(\\ce{H2O}\\) hör till H och visar att det finns två väteatomer. Tvåan i \\(\\ce{CO2}\\) hör till O och visar att det finns två syreatomer.' },
        { typ: 'text', text: 'Metan har summaformeln \\(\\ce{CH4}\\)⁠. En metanmolekyl innehåller alltså en kolatom och fyra väteatomer. Ammoniak har summaformeln \\(\\ce{NH3}\\) och innehåller en kväveatom och tre väteatomer per molekyl. Summaformeln ger oss antalen, men visar inte hur atomerna sitter ihop.' },
        { typ: 'rubrik', text: 'Strukturformeln visar hur atomerna sitter ihop' },
        { typ: 'text', text: 'I en *strukturformel* skrivs varje atom med sin kemiska beteckning. Varje streck står för en bindning. Vattnets strukturformel skrivs H–O–H. Den visar att de två väteatomerna är bundna till syreatomen. Formeln ritas ofta på en rak rad även om vattenmolekylen är böjd.' },
        { typ: 'text', text: 'I metanets strukturformel står kolatomen i mitten. Från den går ett streck till var och en av de fyra väteatomerna. När vi ritar strukturformler för de vanliga molekylerna i det här avsnittet har väte alltid ett streck. Syre har två, kväve har tre och kol har fyra. Varför atomerna bildar det antalet bindningar kommer i ett senare delkapitel.' },
        // [BILD C2: summaformel och strukturformel för vatten, metan och ammoniak]
        { typ: 'figur', namn: 'bild', bild: 'img/m3-c2.webp', bredd: 1800, hojd: 600, beskrivning: 'Tre strukturformler. Vatten: H, O, H med ett streck mellan varje väte och syret. Metan: C i mitten med fyra streck till fyra H. Ammoniak: N i mitten med tre streck till tre H.', bildtext: 'I strukturformeln är varje streck en bindning. Väte har ett streck, syre två, kväve tre och kol fyra.' }
      ]
    },
    {
      id: 'namn', titel: 'Namnet på en förening visar hur många atomer den har',
      block: [
        { typ: 'rubrik', text: 'Räkneord talar om antalet' },
        { typ: 'text', text: 'Många namn på kemiska föreningar innehåller *räkneord* från grekiskan. ”Mono” betyder ett, ”di” betyder två, ”tri” betyder tre, ”tetra” betyder fyra och ”penta” betyder fem. Räkneordet står framför den del av namnet som det gäller.' },
        { typ: 'text', text: 'I kolmonoxid, CO, visar ”mono” att molekylen innehåller en syreatom. I koldioxid, \\(\\ce{CO2}\\)⁠, visar ”di” att molekylen innehåller två syreatomer. Räkneordet ”mono” brukar utelämnas framför det första atomslaget i namnet. Därför börjar båda namnen med bara ”kol”.' },
        { typ: 'text', text: 'I svaveltrioxid, \\(\\ce{SO3}\\)⁠, visar ”tri” att det finns tre syreatomer. I koltetraklorid, \\(\\ce{CCl4}\\)⁠, står ”tetra” framför ”klorid” och visar att det finns fyra kloratomer. Räkneordet och den nedsänkta siffran ger alltså samma information.' },
        // [BILD C3: räkneorden i kolmonoxid, koldioxid, svaveltrioxid och koltetraklorid]
        { typ: 'figur', namn: 'bild', bild: 'img/m3-c3.svg', bredd: 440, hojd: 154, beskrivning: 'Fyra molekyler. Kolmonoxid med en kolatom och en syreatom. Koldioxid med en kolatom och två syreatomer. Svaveltrioxid med en svavelatom och tre syreatomer. Koltetraklorid med en kolatom och fyra kloratomer.', bildtext: 'Räkneordet i namnet och den lilla siffran i formeln visar samma sak.' },
        { typ: 'rubrik', text: 'Vissa föreningar har egna namn' },
        { typ: 'text', text: 'En del vanliga föreningar har egna namn som saknar räkneord. Hit hör vatten, \\(\\ce{H2O}\\)⁠, metan, \\(\\ce{CH4}\\)⁠, och ammoniak, \\(\\ce{NH3}\\)⁠. Namnet ammoniak anger exempelvis inget antal. Det kan vi i stället läsa av i summaformeln, där trean efter H visar att det finns tre väteatomer i varje ammoniakmolekyl.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En pinn-kul-modell visar atomerna som kulor och bindningarna som pinnar. En kalottmodell visar molekylens form. Färgerna är överenskomna: kol svart, väte vitt, syre rött, kväve blått.',
          'En summaformel visar vilka atomer som finns och hur många, till exempel \\(\\ce{CH4}\\)⁠. En strukturformel visar hur de sitter ihop, till exempel H–O–H.',
          'I strukturformler har väte ett streck, syre två, kväve tre och kol fyra.',
          'Räkneorden mono, di, tri, tetra och penta i ett namn visar antalet atomer: koldioxid, \\(\\ce{CO2}\\)⁠, har två syreatomer.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
