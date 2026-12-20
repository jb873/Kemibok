/* 📕 FÖRDJUPNING – ur doc/leveranser/syror-och-estrar/Kap2-D5-C-Estrar-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Näsan, jämvikten och två stora estrar' },
        { typ: 'text', text: 'Standardtexten visar hur en ester bildas och att estrar doftar. Här ser vi hur känslig näsan är, varför förestringen aldrig går hela vägen, och två estrar som har förändrat vardagen: ett läkemedel och en plast.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad *tröskelvärde* är, och varför näsan känner igen molekylernas form',
          'varför förestringen stannar när ungefär två tredjedelar har blivit ester, och vad *jämvikt* betyder',
          'varför aspirin är en ester, och hur *polyester* bildas'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'nasan', titel: 'Näsan är mycket känslig',
      block: [
        { typ: 'rubrik', text: 'Lite räcker' },
        { typ: 'text', text: 'För många estrar räcker ungefär en miljarddels gram per liter luft för att näsan ska känna lukten. Den lägsta halt som känns kallas ämnets *tröskelvärde*, och det skiljer sig mycket mellan olika ämnen. Etylacetat märks först vid ganska hög halt. Vissa svavelföreningar märks vid en tusendel av det.' },
        { typ: 'text', text: 'En doft består därför sällan av det ämne som finns mest av. Den består av de ämnen som näsan är känsligast för. En banan innehåller hundratals ämnen som avdunstar, men bara ett tjugotal bidrar märkbart till doften.' },
        { typ: 'rubrik', text: 'Näsan känner igen formen' },
        { typ: 'text', text: 'Två molekyler med samma atomer men spegelvänd form kan lukta helt olika. Det visar att näsans receptorer känner igen molekylens form, inte bara vilka atomer den har.' }
      ]
    },
    {
      id: 'jamvikt', titel: 'Förestringen stannar halvvägs',
      block: [
        { typ: 'rubrik', text: 'Två tredjedelar blir ester' },
        { typ: 'text', text: 'Blandar man lika mängder etanol och ättiksyra och väntar tillräckligt länge blir ungefär två tredjedelar ester. Sedan händer inget mer som går att mäta. Syran och alkoholen har inte tagit slut. Reaktionen fortsätter, men ester bryts ner till alkohol och syra lika fort som den bildas. Det läget kallas *jämvikt*.' },
        { typ: 'rubrik', text: 'Så får man mer ester' },
        { typ: 'text', text: 'Vill man få ut mer ester kan man ta bort vattnet, så att estern inte kan brytas ner igen. Svavelsyran hjälper till med det, eftersom den binder vatten. Man kan också tillsätta mer av alkoholen. Katalysatorn ändrar däremot inte hur mycket ester det blir. Den gör bara att jämvikten nås snabbare.' }
      ]
    },
    {
      id: 'aspirin', titel: 'Aspirin är en ester',
      block: [
        { typ: 'rubrik', text: 'En syra som skadade magen' },
        { typ: 'text', text: 'Ett ämne ur barken från pil, salicin, har länge använts mot feber och värk. På 1800-talet framställde kemister salicylsyra ur salicinet. Salicylsyran hjälpte, men den irriterade magen. Salicylsyra har både en karboxylgrupp och en OH-grupp på samma molekyl.' },
        { typ: 'rubrik', text: 'OH-gruppen blev en ester' },
        { typ: 'text', text: 'År 1897 lät Felix Hoffmann på företaget Bayer salicylsyrans OH-grupp reagera med ett ämne tillverkat av ättiksyra. OH-gruppen blev en esterbindning, medan karboxylgruppen satt kvar. Det nya ämnet, acetylsalicylsyra, var lättare för magen. Det började säljas 1899 under namnet aspirin. Acetylsalicylsyra är alltså både en syra och en ester.' }
      ]
    },
    {
      id: 'polyester', titel: 'Polyester bildar långa kedjor',
      block: [
        { typ: 'rubrik', text: 'Två grupper i varje ände' },
        { typ: 'text', text: 'I en vanlig förestring har syran en karboxylgrupp och alkoholen en OH-grupp, och reaktionen ger en ester. Om syran har en karboxylgrupp i varje ände och alkoholen en OH-grupp i varje ände, kan esterbindningar bildas i båda ändarna. Då kan molekylerna kopplas ihop i en lång kedja, och en vattenmolekyl lämnar för varje ny bindning. Kedjan kallas *polyester*, och den är en polymer, som polyeten i delkapitlet om kolväten.' },
        { typ: 'rubrik', text: 'PET finns i flaskor och kläder' },
        { typ: 'text', text: 'Den vanligaste polyestern heter PET. Den görs av en syra med två karboxylgrupper och glykol, som du mötte bland alkoholerna med flera hydroxylgrupper. PET används i plastflaskor och, som polyesterfiber, i kläder och fleece.' },
        // [BILD K6: ny k5-c3, Polyester. Modell, inte foto. Överst: en syra ritad som en rektangel med COOH i båda ändarna, och en alkohol (glykol) ritad som en kort stav med OH i båda ändarna. Under: en kedja där syra och alkohol växlar, med varje esterbindning markerad i signaturfärg och en vattenmolekyl som lämnar vid varje bindning. Alt: ”Syror med en karboxylgrupp i varje ände och alkoholer med en OH-grupp i varje ände kopplas ihop växelvis till en lång kedja. Vid varje esterbindning lämnar en vattenmolekyl.” Bildtext Fördjupning: ”Med två grupper i varje molekyl kan esterbindningarna fortsätta i en kedja: en polyester.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-c3.svg', bredd: 740, hojd: 281, beskrivning: 'Syror med en karboxylgrupp i varje ände och alkoholer med en OH-grupp i varje ände kopplas ihop växelvis till en lång kedja. Vid varje esterbindning lämnar en vattenmolekyl.', bildtext: 'Med två grupper i varje molekyl kan esterbindningarna fortsätta i en kedja: en polyester.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att en alkohol och en syra bildar en ester och vatten, och att estrar doftar. Det stämmer. Fördjupningen visar att näsan känner igen molekylernas form, att reaktionen når en jämvikt i stället för att gå hela vägen, och att samma esterbindning finns i ett läkemedel och, upprepad tusentals gånger, i en plast.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Den lägsta halt av ett ämne som näsan kan känna kallas tröskelvärde. Näsan känner igen molekylernas form.',
          'Förestringen når jämvikt: med lika mängder etanol och ättiksyra blir ungefär två tredjedelar ester. Tar man bort vattnet bildas mer ester.',
          'Aspirin, acetylsalicylsyra, är en ester av salicylsyra. Karboxylgruppen sitter kvar, så ämnet är också en syra.',
          'Om syran och alkoholen har två grupper var bildas en lång kedja, en polyester. PET används i flaskor och kläder.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
