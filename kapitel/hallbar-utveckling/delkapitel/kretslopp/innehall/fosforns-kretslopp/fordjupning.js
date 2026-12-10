/* 📕 FÖRDJUPNING – ur doc/leveranser/hallbar-utveckling/Kap4-D3-D-Fosforns-kretslopp-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Fosfatens kemi avgör var den hamnar' },
        { typ: 'text', text: 'Standardtexten säger att fosfat binds till jordpartiklar och att fosfor kan föras tillbaka med slam och urin. Här ser vi varför fosfaten fastnar, när den släpper, och varför det är svårare än det låter att sluta kretsloppet.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'att fosfat bildar svårlösliga föreningar med järn, aluminium och kalcium',
          'varför syrefria bottnar kan släppa ut fosfor igen',
          'vilka svårigheter som finns när fosfor ska återföras till åkrarna'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'jorden', titel: 'Fosfat binds till metalljoner',
      block: [
        { typ: 'rubrik', text: 'Svårlösliga föreningar i jorden' },
        { typ: 'text', text: 'Fosfat är en negativ jon. I jorden finns positiva joner av bland annat järn, aluminium och kalcium. Fosfaten binds till dem och bildar föreningar som är svårlösliga i vatten. I sur jord binds fosfaten främst till järn och aluminium, i kalkrik jord till kalcium. Därför finns ofta mycket fosfor i jorden, men bara en liten del är löst och kan tas upp av växterna. Samma kemi används i reningsverket, där man tillsätter salter av järn eller aluminium för att fälla ut fosfaten.' },
        { typ: 'rubrik', text: 'Syrefria bottnar släpper fosforn' },
        { typ: 'text', text: 'På en sjö- eller havsbotten med syre sitter fosfaten fast vid järnföreningar i bottnen. Om syret tar slut omvandlas järnföreningarna, och fosfaten släpper. Då läcker fosfor från bottnen upp i vattnet. Fosfor som har samlats i bottnen under många år kan alltså börja läcka ut igen, även om tillförseln utifrån minskar. Det är ett skäl till att det tar lång tid att minska övergödningen i ett hav. Det tar vi upp under miljöproblemen.' }
      ]
    },
    {
      id: 'sluta', titel: 'Att sluta kretsloppet är svårare än det låter',
      block: [
        { typ: 'rubrik', text: 'Urinen innehåller mycket av fosforn' },
        { typ: 'text', text: 'Ungefär hälften av fosforn och det mesta av kvävet i hushållens avloppsvatten kommer från urin. Urinen innehåller dessutom mycket lite av tungmetaller och andra skadliga ämnen. Med toaletter som samlar urinen för sig kan näringen föras direkt till åkrarna. Det används i dag mest i mindre skala.' },
        { typ: 'rubrik', text: 'Slammet för med sig annat' },
        { typ: 'text', text: 'Slam från ett reningsverk innehåller allt som har hamnat i avloppet. Där kan det finnas tungmetaller som kadmium, rester av läkemedel och mikroplast. Om slammet sprids på åkrar kan de ämnena hamna i jorden och i maten. Därför finns regler för hur mycket av sådana ämnen slammet får innehålla. Att utvinna ren fosfor ur slammet är ett sätt att få tillbaka fosforn utan att få med sig resten.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att fosfat binds i jorden och att fosfor kan föras tillbaka. Det stämmer. Fördjupningen visar att bindningen beror på metalljoner och syre, och att återföringen kräver att man håller isär fosforn och de skadliga ämnena.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Fosfat binds till joner av järn, aluminium och kalcium och bildar svårlösliga föreningar. Samma kemi används vid fällning i reningsverk.',
          'När syret tar slut på en botten släpper fosfaten från järnföreningarna och läcker ut i vattnet.',
          'Urin innehåller ungefär hälften av fosforn i hushållens avloppsvatten och lite skadliga ämnen.',
          'Slam kan innehålla tungmetaller, läkemedelsrester och mikroplast. Därför utvinner man gärna ren fosfor ur slammet.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
