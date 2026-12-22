/* 📕 FÖRDJUPNING – ur doc/leveranser/hallbar-utveckling/Kap4-D3-B-Kolets-kretslopp-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Kolatomerna visar var den nya koldioxiden kommer ifrån' },
        { typ: 'text', text: 'Standardtexten säger att den ökande halten koldioxid kommer från fossila bränslen. Det är inte bara en slutsats av räkningar. Kolatomerna själva bär ett spår av var de kommer ifrån. Här ser vi hur forskare läser det spåret, och vilken roll havet spelar.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur *kol-14* visar att den nya koldioxiden kommer från fossila bränslen',
          'att havet är ett mycket större kollager än luften',
          'varför halten koldioxid i luften går upp och ner varje år'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'kol14', titel: 'Kol-14 avslöjar den fossila koldioxiden',
      block: [
        { typ: 'rubrik', text: 'Gammalt kol har ingen kol-14 kvar' },
        { typ: 'text', text: 'I kapitlet om atomen läste du att kol-14 är en radioaktiv isotop med en halveringstid på ungefär 5 700 år. Kol-14 bildas hela tiden högt upp i atmosfären, och alla levande organismer tar upp en liten andel av den. Fossila bränslen har legat i berget i miljontals år. Under den tiden har all kol-14 hunnit sönderfalla. Koldioxid från fossila bränslen innehåller därför bara kol-12 och kol-13.' },
        { typ: 'rubrik', text: 'Andelen kol-14 i luften har sjunkit' },
        { typ: 'text', text: 'När fossil koldioxid blandas in i luften sjunker andelen kol-14 i luftens koldioxid. Det har forskare mätt, bland annat i trädens årsringar. Om den nya koldioxiden hade kommit från vulkaner eller från haven skulle mönstret ha sett annorlunda ut. Mätningarna visar alltså att den nya koldioxiden till stor del kommer från kol som har legat i berget mycket länge.' }
      ]
    },
    {
      id: 'havet', titel: 'Havet är ett stort kollager',
      block: [
        { typ: 'rubrik', text: 'Det mesta kolet utanför berget finns i havet' },
        { typ: 'text', text: 'Haven innehåller ungefär femtio gånger mer kol än luften. Det mesta finns inte som löst koldioxid, utan i joner som bildas när koldioxiden reagerar med vattnet. Haven har tagit upp en stor del av den koldioxid som människor har släppt ut, och det har bromsat ökningen i luften. Ytvattnet blandas bara långsamt med det djupa havet, och därför tar det hundratals år innan haven har hunnit ta upp sin del fullt ut.' },
        { typ: 'rubrik', text: 'Kurvan som andas' },
        { typ: 'text', text: 'Sedan 1958 mäts halten koldioxid i luften på vulkanen Mauna Loa på Hawaii. Kurvan stiger år för år, men den går också upp och ner varje år. På norra halvklotet, där det finns mest land och skog, tar växterna upp mycket koldioxid under sommaren, och halten sjunker. På vintern dominerar nedbrytningen, och halten stiger. Kurvan visar alltså det korta kretsloppet, ovanpå den långsamma ökningen från det långa.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten beskriver två kretslopp och säger att förbränningen av fossila bränslen flyttar kol mellan dem. Det stämmer. Fördjupningen visar hur forskare kan se det med kol-14, och att haven tar upp en stor del av kolet, men långsamt.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Fossila bränslen innehåller ingen kol-14, eftersom den har hunnit sönderfalla. När fossil koldioxid blandas in sjunker andelen kol-14 i luften, och det har forskare mätt.',
          'Haven innehåller ungefär femtio gånger mer kol än luften och har tagit upp en stor del av utsläppen, men långsamt.',
          'Halten koldioxid mätt på Mauna Loa stiger år för år och går upp och ner med årstiderna, eftersom växterna på norra halvklotet tar upp koldioxid på sommaren.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
