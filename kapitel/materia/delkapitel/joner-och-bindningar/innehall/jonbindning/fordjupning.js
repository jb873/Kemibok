/* 📕 FÖRDJUPNING – ur doc/leveranser/joner-och-bindningar/Kap1-D5-B-Jonbindning-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Alla salter är inte lika' },
        { typ: 'text', text: 'Natriumklorid är det salt vi känner bäst, men det finns tusentals salter. De smälter vid olika temperaturer, de kan innehålla sammansatta joner och deras joner kan sitta i olika mönster. Här ser vi vad som avgör det.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'varför jonernas laddning påverkar hur högt saltets smältpunkt är',
          'hur formeln skrivs för ett salt med *sammansatta joner|sammansatt jon*',
          'att jonerna i olika salter kan sitta i olika mönster'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'laddningen', titel: 'Större laddning ger starkare bindning',
      block: [
        { typ: 'rubrik', text: 'Magnesiumoxid smälter vid nästan 3 000 °C' },
        { typ: 'text', text: 'Jonbindningen blir starkare ju större laddningar jonerna har och ju närmare varandra de kommer. I natriumklorid har jonerna laddningen plus ett och minus ett. I magnesiumoxid har jonerna laddningen plus två och minus två, och de är dessutom mindre. Dragningen mellan dem blir därför mycket starkare.' },
        { typ: 'text', text: 'Det syns på smältpunkten. Natriumklorid smälter vid 801 °C, men magnesiumoxid smälter först vid 2 852 °C. Magnesiumoxid används därför för att klä insidan av ugnar som ska tåla mycket hög temperatur.' }
      ]
    },
    {
      id: 'sammansatta', titel: 'Salter kan innehålla sammansatta joner',
      block: [
        { typ: 'rubrik', text: 'Den sammansatta jonen hålls ihop som en enhet' },
        { typ: 'text', text: 'En sammansatt jon fungerar i ett salt som en enda jon. Kalciumkarbonat består av kalciumjoner \\(\\ce{Ca^2+}\\) och karbonatjoner \\(\\ce{CO3^2-}\\)⁠. Laddningarna tar ut varandra en mot en, och formeln blir \\(\\ce{CaCO3}\\)⁠.' },
        { typ: 'rubrik', text: 'Parentesen visar att jonen finns flera gånger' },
        { typ: 'text', text: 'Behövs fler än en sammansatt jon skrivs den inom parentes, med siffran efter. I kalciumnitrat behövs två nitratjoner \\(\\ce{NO3-}\\) för varje kalciumjon \\(\\ce{Ca^2+}\\)⁠. Formeln blir \\(\\ce{Ca(NO3)2}\\)⁠. I ammoniumsulfat behövs två ammoniumjoner \\(\\ce{NH4+}\\) för varje sulfatjon \\(\\ce{SO4^2-}\\)⁠. Formeln blir \\(\\ce{(NH4)2SO4}\\)⁠.' },
        { typ: 'text', text: 'Kalciumnitrat och ammoniumsulfat används i konstgödsel, eftersom växterna tar upp kväve i form av nitratjoner och ammoniumjoner. Det kommer du att möta igen i kapitlet om kretslopp och övergödning.' }
      ]
    },
    {
      id: 'monster', titel: 'Jonerna kan sitta i olika mönster',
      block: [
        { typ: 'rubrik', text: 'Antalet grannar beror på jonernas storlek' },
        { typ: 'text', text: 'I natriumklorid har varje jon sex närmaste grannar. I cesiumklorid har varje jon i stället åtta. Cesiumjonen är mycket större än natriumjonen, och därför får fler kloridjoner plats runt den. Vilket mönster ett salt bildar beror alltså på jonernas storlek och laddning.' },
        // [BILD B6: kristallmönstren i natriumklorid (sex grannar) och cesiumklorid (åtta grannar) bredvid varandra, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m5-b6.svg', bredd: 440, hojd: 206, beskrivning: 'Kristallmönstret i natriumklorid med sex grannar och i cesiumklorid med åtta grannar runt varje jon.', bildtext: 'Cesiumjonen är större än natriumjonen, och därför får åtta kloridjoner plats runt den.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att salter har hög smältpunkt. Det stämmer. Fördjupningen visar att hur hög den blir beror på jonernas laddning och storlek, och att formeln för ett salt med sammansatta joner byggs efter samma regel om att laddningarna ska ta ut varandra.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Jonbindningen blir starkare med större laddningar och mindre joner. Natriumklorid smälter vid 801 °C och magnesiumoxid vid 2 852 °C.',
          'En sammansatt jon fungerar som en enda jon i saltet. Behövs flera skrivs den inom parentes, som i \\(\\ce{Ca(NO3)2}\\) och \\(\\ce{(NH4)2SO4}\\)⁠.',
          'Jonerna i olika salter kan sitta i olika mönster. I natriumklorid har varje jon sex grannar och i cesiumklorid åtta.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
