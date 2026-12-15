/* 📕 FÖRDJUPNING – ur doc/leveranser/joner-och-bindningar/Kap1-D5-D-Metallbindning-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Metaller är inte lika' },
        { typ: 'text', text: 'Standardtexten visar vad alla metaller har gemensamt. Men natrium kan skäras med kniv och smälter redan under 100 °C, medan volfram tål flera tusen grader. Här ser vi varför metaller skiljer sig åt, varför en varm tråd leder sämre, och varför en icke-metall ändå kan leda ström.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'varför smältpunkten skiljer sig mycket mellan olika metaller',
          'varför en metall leder ström sämre när den blir varm',
          'varför *grafit* leder ström fast kol är en icke-metall'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'smaltpunkt', titel: 'Smältpunkten skiljer sig mellan metaller',
      block: [
        { typ: 'rubrik', text: 'Fler fria elektroner ger ofta starkare bindning' },
        { typ: 'text', text: 'Natrium har en valenselektron per atom, och natriumjonerna är stora. Varje jon hålls därför ganska svagt, och natrium smälter redan vid 98 °C. Aluminium lämnar tre valenselektroner per atom till de fria elektronerna. Jonerna får större laddning och dragningen blir starkare. Aluminium smälter vid 660 °C.' },
        { typ: 'text', text: 'Fler fria elektroner och mindre joner ger ofta starkare metallbindning, men det är ingen exakt regel. Järn smälter vid 1 538 °C och volfram vid 3 422 °C, den högsta smältpunkten av alla metaller. Därför användes volfram i glödtråden i gamla glödlampor. Kvicksilver smälter redan vid −39 °C och är därför flytande vid rumstemperatur.' }
      ]
    },
    {
      id: 'temperatur', titel: 'Metaller leder sämre när de blir varma',
      block: [
        { typ: 'rubrik', text: 'Metalljonerna kommer i vägen' },
        { typ: 'text', text: 'De positiva metalljonerna sitter inte helt stilla. De vibrerar kring sina platser i mönstret, och ju varmare metallen är, desto mer vibrerar de. De fria elektronerna som rör sig genom metallen krockar då oftare med jonerna. Därför leder en metall ström sämre när den blir varm.' },
        { typ: 'text', text: 'Det kan användas för att mäta temperatur. En tunn platinatråd leder ström olika bra beroende på hur varm den är, och därför kan den användas som termometer.' }
      ]
    },
    {
      id: 'grafit', titel: 'Grafit är en icke-metall som leder ström',
      block: [
        { typ: 'rubrik', text: 'Varje kolatom har en elektron över' },
        { typ: 'text', text: '*Grafit* är en form av grundämnet kol, och det finns i blyertspennor. I grafit sitter kolatomerna i platta lager. Varje kolatom är bunden med kovalenta bindningar till tre andra kolatomer i samma lager. Kolatomen har fyra valenselektroner, så en elektron per atom blir över. De elektronerna kan röra sig längs lagret, ungefär som de fria elektronerna i en metall. Därför leder grafit ström, fast kol är en icke-metall.' },
        // [BILD D5: grafitens lager, kolatomer i sexkanter där varje atom är bunden till tre andra, med de rörliga elektronerna längs lagret, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m5-d5.svg', bredd: 440, hojd: 196, beskrivning: 'Lager av kolatomer i sexkanter i grafit, där en elektron per kolatom kan röra sig längs lagret.', bildtext: 'Varje kolatom är bunden till tre andra. Den fjärde valenselektronen kan röra sig längs lagret.' },
        { typ: 'text', text: 'Det visar att det är de rörliga laddningarna som avgör om ett ämne leder ström, inte om ämnet kallas metall eller icke-metall.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att metaller leder ström och har hög smältpunkt, och att icke-metallernas molekyler vanligtvis inte leder. Det stämmer för de flesta ämnen. Fördjupningen visar att metallbindningen kan vara olika stark, och att även en icke-metall kan leda om den har rörliga elektroner.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Metallbindningen är olika stark i olika metaller. Natrium smälter vid 98 °C, aluminium vid 660 °C, järn vid 1 538 °C och volfram vid 3 422 °C. Kvicksilver är flytande.',
          'När en metall blir varm vibrerar metalljonerna mer, de fria elektronerna krockar oftare och metallen leder ström sämre.',
          'Grafit är kol, en icke-metall, men leder ström eftersom en elektron per kolatom kan röra sig längs lagren.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
