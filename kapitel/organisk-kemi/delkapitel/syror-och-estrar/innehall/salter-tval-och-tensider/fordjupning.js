/* 📕 FÖRDJUPNING – ur doc/leveranser/syror-och-estrar/Kap2-D5-D-Salter-tval-och-tensider-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Tensiderna i vattnet' },
        { typ: 'text', text: 'Standardtexten visar hur tensider omger en fettdroppe. Här ser vi att tensiderna bildar sådana klot även utan fett, varför tvål fungerar sämre i vatten med mycket kalk, och vad som händer med tensiderna när de har spolats ut.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad en *micell* är',
          'varför tvål bildar fällning i *hårt vatten*',
          'hur tensider bryts ner i naturen, och varför fosfat inte längre finns i tvättmedel'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'micell', titel: 'Tensiderna bildar miceller',
      block: [
        { typ: 'rubrik', text: 'Klot med svansarna inåt' },
        { typ: 'text', text: 'Löser man lite tvål i vatten samlas tensiderna först vid ytan. När ytan är full börjar de bilda små klot inne i vattnet. I varje klot pekar svansarna inåt, mot varandra, och de laddade huvudena utåt mot vattnet. Ett sådant klot kallas *micell*. Ett klot består av omkring hundra tensider.' },
        { typ: 'text', text: 'I mitten av micellen finns ett litet område helt utan vatten. Där kan fett lösas. När du tvättar hamnar fettet inne i micellerna och följer med vattnet ut. Fettdropparna i Standardtexten är alltså miceller med fett i mitten.' },
        // [BILD K6: ny k5-d6, En micell. Modell. Ett tvärsnitt av ett klot där tensiderna i samma stil som k5-d3 sitter i en cirkel med huvudena utåt och svansarna inåt. I mitten en liten gul fettdroppe. Runt klotet små vattenmolekyler. Alt: ”Tvärsnitt av en micell: tensider i en cirkel med de laddade huvudena utåt mot vattnet och svansarna inåt. I mitten en liten fettdroppe.” Bildtext Fördjupning: ”I micellen pekar svansarna inåt. Där inne kan fett lösas.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k5-d6.svg', bredd: 600, hojd: 440, beskrivning: 'Tvärsnitt av en micell: tensider i en cirkel med de laddade huvudena utåt mot vattnet och svansarna inåt. I mitten en liten fettdroppe.', bildtext: 'I micellen pekar svansarna inåt. Där inne kan fett lösas.' }
      ]
    },
    {
      id: 'hart-vatten', titel: 'Tvål fungerar sämre i hårt vatten',
      block: [
        { typ: 'rubrik', text: 'Kalcium bildar kalktvål' },
        { typ: 'text', text: 'I vissa delar av Sverige innehåller kranvattnet mycket kalciumjoner och magnesiumjoner. Det kallas *hårt vatten*. Natriumstearat löser sig i vatten, men kalciumstearat gör det inte. Möter tvålens jon kalciumjoner bildas därför ett svårlösligt salt, *kalktvål*. Det är den grå beläggningen i badkar och handfat. Tvålen som har bildat kalktvål kan inte längre ta bort fett, och man behöver mer tvål för att det ska löddra.' },
        { typ: 'rubrik', text: 'Syntetiska tensider klarar hårt vatten' },
        { typ: 'text', text: 'Många syntetiska tensider har en annan laddad grupp än karboxylatjonen, och deras kalciumsalter löser sig i vatten. Därför fungerar de bra även i hårt vatten. Det var ett av skälen till att de ersatte tvål i tvättmedel under 1900-talet.' }
      ]
    },
    {
      id: 'miljo', titel: 'Tensider i miljön',
      block: [
        { typ: 'rubrik', text: 'Tensiderna måste kunna brytas ner' },
        { typ: 'text', text: 'Allt som tvättas bort hamnar i avloppet. De första syntetiska tensiderna hade grenade kolkedjor som bakterierna i reningsverken hade svårt att bryta ner. På 1950- och 1960-talen bildades skumberg i åar och sjöar. Tensiderna byttes då mot sorter med raka kedjor, som bryts ner. Tvål bryts ner lätt, eftersom fettsyrorna är samma ämnen som finns i naturen.' },
        { typ: 'rubrik', text: 'Fosfat togs bort ur tvättmedel' },
        { typ: 'text', text: 'Tvättmedel innehöll förr fosfat, som gjorde vattnet mjukare så att tensiderna fungerade bättre. Fosfat är ett näringsämne för växter och alger. När det släpptes ut bidrog det till övergödning. I dag är fosfat förbjudet i tvättmedel för hushåll i EU. Övergödningen tar kapitlet Hållbar utveckling upp.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att tensider omger fettdroppar så att de kan sköljas bort. Det stämmer. Fördjupningen visar att dropparna är miceller, som tensiderna bildar av sig själva. Den visar också att tvålens jon och kalciumjoner bildar ett svårlösligt salt, och att en tensid måste kunna brytas ner när den har gjort sitt jobb.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Tensider i vatten bildar miceller, klot med svansarna inåt och huvudena utåt. Fett löses i micellens mitt.',
          'I hårt vatten bildar tvålens jon och kalciumjoner ett svårlösligt salt, kalktvål. Syntetiska tensider klarar hårt vatten bättre.',
          'Tensider måste kunna brytas ner i reningsverk och natur. Tvål bryts ner lätt.',
          'Fosfat i tvättmedel bidrog till övergödning och är förbjudet i tvättmedel för hushåll i EU.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
