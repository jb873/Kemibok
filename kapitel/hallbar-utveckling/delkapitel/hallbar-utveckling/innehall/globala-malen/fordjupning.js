/* 📕 FÖRDJUPNING – ur doc/leveranser/hallbar-utveckling/Kap4-D1-B-Globala-malen-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Målen är lättare att skriva än att nå' },
        { typ: 'text', text: 'Standardtexten säger att arbetet med ett mål kan försvåra ett annat. Här ser vi några sådana krockar där kemin står i centrum, och hur länderna mäter om de närmar sig målen.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad en *målkonflikt* är, med exempel från kemin',
          'att målen är uppdelade i *delmål* som mäts med *indikatorer|indikator*'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'malkonflikter', titel: 'Målen kan krocka med varandra',
      block: [
        { typ: 'rubrik', text: 'Konstgödsel ger mat men kan ge övergödning' },
        { typ: 'text', text: 'Målet "Ingen hunger" handlar om att alla ska ha mat. Konstgödsel med kväve och fosfor gör att åkrarna ger mycket mer skörd. Men när regnet sköljer ut gödsel som växterna inte har tagit upp, kan kvävet och fosforn hamna i sjöar och hav och ge övergödning. Det försvårar målet "Hav och marina resurser". Det är en *målkonflikt*: två mål som båda är viktiga drar åt olika håll.' },
        { typ: 'rubrik', text: 'Batterier behöver metaller ur gruvor' },
        { typ: 'text', text: 'Elbilar och batterier som lagrar solenergi hjälper målen om energi och klimat. Men batterierna innehåller metaller som litium och kobolt, som måste brytas i gruvor. Gruvbrytningen kan förorena vatten och ge svåra arbetsvillkor, och då försvåras målen om vatten, hälsa och arbetsvillkor.' },
        { typ: 'rubrik', text: 'Kemin kan minska krockarna' },
        { typ: 'text', text: 'Kemister arbetar med att minska konflikterna, till exempel genom att utveckla batterier med mindre av de svåraste metallerna, återvinna metaller ur gamla batterier och sprida gödsel så att mer tas upp av växterna. Men en del konflikter går inte att lösa helt. Då måste man väga målen mot varandra.' }
      ]
    },
    {
      id: 'indikatorer', titel: 'Målen mäts med delmål och indikatorer',
      block: [
        { typ: 'rubrik', text: '17 mål blir 169 delmål' },
        { typ: 'text', text: 'Ett mål som "Rent vatten och sanitet för alla" är för brett för att mäta direkt. Därför är de 17 målen uppdelade i 169 *delmål*. Ett delmål kan till exempel handla om att minska föroreningarna i vatten eller om att mer avloppsvatten ska renas.' },
        { typ: 'rubrik', text: 'Indikatorer är det man faktiskt mäter' },
        { typ: 'text', text: 'För varje delmål finns *indikatorer|indikator*, alltså mätbara värden som visar om utvecklingen går åt rätt håll. Det kan vara hur stor andel av avloppsvattnet som renas, eller hur mycket plastskräp som hittas längs kusterna. Många indikatorer bygger på kemiska analyser: halter av ämnen i vatten, luft och mark. Därför behövs kemister för att följa upp målen, inte bara för att nå dem.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En målkonflikt uppstår när två viktiga mål drar åt olika håll. Konstgödsel ger mer mat men kan ge övergödning. Batterier hjälper klimatet men kräver gruvbrytning.',
          'De 17 målen är uppdelade i 169 delmål som mäts med indikatorer. Många indikatorer bygger på kemiska analyser.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
