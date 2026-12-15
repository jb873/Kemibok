/* 📕 FÖRDJUPNING – ur doc/leveranser/joner-och-bindningar/Kap1-D5-C-Kovalent-bindning-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Formen avgör om en molekyl är polär' },
        { typ: 'text', text: 'Standardtexten visar att vattenmolekylen är vinklad och polär. Här ser vi ett snabbare sätt att rita elektronerna, varför vattenmolekylen blir vinklad, vad förmågan att dra i elektroner kallas, och varför koldioxid är opolär fast den innehåller syre.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur en molekyl skrivs med *prickformel* och vad ett *fritt elektronpar* är',
          'vad *elektronegativitet* är och hur den varierar i periodiska systemet',
          'varför koldioxid är opolär och hur en mikrovågsugn värmer maten'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'prickformler', titel: 'Prickformler visar alla valenselektroner',
      block: [
        { typ: 'rubrik', text: 'Bara det yttersta skalet ritas' },
        { typ: 'text', text: 'I en *prickformel* ritar man bara valenselektronerna, som prickar runt det kemiska tecknet. Ett gemensamt elektronpar ritas som två prickar mellan atomerna, eller som ett streck. Det är ett kortare sätt att visa samma sak som skalmodellen.' },
        { typ: 'rubrik', text: 'Vattnet har två fria elektronpar' },
        { typ: 'text', text: 'I prickformeln för vatten syns att syreatomen har åtta valenselektroner. Fyra av dem ingår i bindningarna till väteatomerna. De fyra andra bildar två elektronpar som bara hör till syreatomen. Ett sådant elektronpar kallas ett *fritt elektronpar*.' },
        { typ: 'text', text: 'Alla fyra elektronparen runt syreatomen är negativt laddade och stöter bort varandra. De sprider sig därför så långt ifrån varandra som möjligt, ungefär mot hörnen av en pyramid med triangulär bas. De två bindningarna till väte trycks då ihop till en vinkel på ungefär 105 grader. Det är därför vattenmolekylen är vinklad.' },
        // [BILD C5: prickformeln för vatten med två bindande och två fria elektronpar runt syreatomen, och den vinklade molekylen med vinkeln ungefär 105 grader, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m5-c5.svg', bredd: 440, hojd: 164, beskrivning: 'Prickformeln för vatten med två bindande och två fria elektronpar runt syreatomen, och den vinklade molekylen med en vinkel på ungefär 105 grader.', bildtext: 'De två fria elektronparen trycker ihop bindningarna. Därför är vattenmolekylen vinklad.' },
        { typ: 'rubrik', text: 'Kväve delar tre elektronpar' },
        { typ: 'text', text: 'Kväveatomen har fem valenselektroner och saknar tre. I kvävgasmolekylen \\(\\ce{N2}\\) delar de två kväveatomerna därför tre elektronpar. Det kallas en trippelbindning och skrivs N≡N. Trippelbindningen är mycket stark, och det är en förklaring till att kvävgasen i luften reagerar så sällan.' }
      ]
    },
    {
      id: 'elektronegativitet', titel: 'Elektronegativitet är förmågan att dra i elektroner',
      block: [
        { typ: 'rubrik', text: 'Fluor drar hårdast' },
        { typ: 'text', text: 'Hur hårt en atom drar i delade elektroner kallas *elektronegativitet*. Den ökar mot övre högra hörnet av periodiska systemet, ädelgaserna oräknade. Fluor har högst elektronegativitet och syre näst högst. Väte och kol har betydligt lägre.' },
        { typ: 'text', text: 'När två olika atomslag delar på ett elektronpar hamnar elektronerna närmare atomen med högst elektronegativitet. Bindningen blir då polär. Ju större skillnaden är, desto mer polär blir bindningen. Om skillnaden är mycket stor, som mellan natrium och klor, går elektronen helt över och det bildas joner. Kovalent bindning och jonbindning är alltså två ytterligheter med många mellanlägen.' }
      ]
    },
    {
      id: 'koldioxid', titel: 'Koldioxid är opolär fast bindningarna är polära',
      block: [
        { typ: 'rubrik', text: 'Den raka formen tar ut laddningarna' },
        { typ: 'text', text: 'Koldioxidmolekylen har strukturformeln O=C=O. Syre drar hårdare i elektronerna än kol, så varje bindning är polär. Men molekylen är rak, och syreatomerna sitter på var sin sida om kolatomen. De två bindningarna drar lika mycket åt motsatta håll och tar ut varandra. Molekylen har ingen negativ och positiv sida och är därför opolär.' },
        { typ: 'text', text: 'Vattenmolekylen har också två polära bindningar. Men eftersom den är vinklad hamnar båda väteatomerna på samma sida, och då tar bindningarna inte ut varandra.' },
        { typ: 'rubrik', text: 'Mikrovågsugnen vrider vattenmolekyler' },
        { typ: 'text', text: 'En mikrovågsugn sänder ut strålning där det elektriska fältet byter riktning miljarder gånger per sekund. De polära vattenmolekylerna i maten vrider sig fram och tillbaka efter fältet och stöter mot molekylerna runt omkring. Rörelseenergin sprids, och maten blir varm. Ett torrt porslinsfat utan vatten blir därför knappt varmt av själva strålningen.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att syreatomen drar hårdare i elektronerna och att vattenmolekylen är vinklad. Det stämmer. Fördjupningen visar varför den är vinklad och att det är formen som avgör om en molekyl med polära bindningar blir polär.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En prickformel visar valenselektronerna som prickar. Vattnets syreatom har två bindande och två fria elektronpar. De stöter bort varandra, och därför är molekylen vinklad, ungefär 105 grader.',
          'Kvävgas har en trippelbindning, N≡N, som är mycket stark.',
          'Elektronegativitet är hur hårt en atom drar i delade elektroner. Fluor drar hårdast och syre näst hårdast. Stor skillnad ger polär bindning, mycket stor skillnad ger joner.',
          'Koldioxid är rak, och de polära bindningarna tar ut varandra. Molekylen är opolär. Vattnet är vinklat och polärt.',
          'I en mikrovågsugn vrider sig de polära vattenmolekylerna fram och tillbaka, och maten blir varm.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
