/* 📕 FÖRDJUPNING – ur doc/leveranser/materia-energi/Kap1-D1-B-Fysikalisk-eller-kemisk-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Fördjupningen skärper gränsen mellan fysikaliskt och kemiskt' },
        { typ: 'text', text: 'Standardtexten skiljer fysikaliska förändringar från kemiska reaktioner med frågan om ett nytt ämne har bildats. Här tittar vi på vad som händer mellan atomerna, och vi ser att gränsen inte alltid är så skarp som den låter. Två vanliga tumregler stämmer dessutom bara ibland: att reaktioner ger ifrån sig energi, och att de inte går att göra om.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'att en kemisk reaktion är att *kemiska bindningar|kemisk bindning* bryts och nya bildas',
          'att gränsen mellan fysikaliskt och kemiskt ibland är svår att dra',
          'att en del reaktioner tar upp energi i stället för att avge den',
          'att många kemiska reaktioner går att vända'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'bindningarna', titel: 'Gränsen går vid bindningarna',
      block: [
        { typ: 'rubrik', text: 'Atomerna hålls ihop av bindningar' },
        { typ: 'text', text: 'Atomerna i ett ämne hålls ihop av starka krafter som kallas *kemiska bindningar|kemisk bindning*. Mellan ämnets partiklar finns också krafter, men de är mycket svagare. Det är skillnaden mellan de två sorternas krafter som skiljer fysikaliska förändringar från kemiska reaktioner.' },
        { typ: 'text', text: 'För ämnen som består av molekyler, alltså grupper av atomer som sitter ihop, gäller en tydlig regel. Vid en fysikalisk förändring påverkas bara de svaga krafterna mellan partiklarna. När vatten kokar dras partiklarna isär, men inuti varje partikel sitter syreatomen och de två väteatomerna kvar som förut. Vid en kemisk reaktion bryts de starka bindningarna inuti partiklarna, och nya bindningar bildas. Det är det som gör att ett nytt ämne uppstår.' },
        { typ: 'text', text: 'Regeln gäller inte salter och metaller. De består inte av molekyler, utan av atomer eller laddade atomer som alla hålls ihop med starka bindningar. När salt eller järn smälter bryts en del av de starka bindningarna. Ändå är smältningen en fysikalisk förändring, eftersom det fortfarande är samma ämne och inget nytt ämne har bildats.' },
        { typ: 'rubrik', text: 'Ibland är gränsen svår att dra' },
        { typ: 'text', text: 'När koksalt löses i vatten delas saltet upp i laddade delar, atomer som har fått en elektrisk laddning, och de sprids ut i vattnet. Delarna har släppt från varandra, och vattnet drar i dem. Ändå kommer saltet tillbaka när vattnet avdunstar. Kemister räknar det oftast som en fysikalisk förändring, men exemplet visar att indelningen är en modell. Naturen har ingen skarp gräns, bara bindningar som är olika starka.' }
      ]
    },
    {
      id: 'energi-in', titel: 'En del reaktioner tar upp energi',
      block: [
        { typ: 'rubrik', text: 'Kalla reaktioner finns också' },
        { typ: 'text', text: 'Standardtexten säger att värme och ljus kan vara tecken på en kemisk reaktion. Det stämmer för förbränning, men alla reaktioner avger inte energi. En reaktion som avger energi kallas *exoterm*. En reaktion som tar upp energi från omgivningen kallas *endoterm*. Då blir det kallare där reaktionen sker.' },
        { typ: 'text', text: 'Bikarbonat och ättika är ett exempel. Om du håller i glaset när de bubblar kan du märka att det blir lite kallare. Fotosyntesen är ett större exempel. Växterna tar upp energi från solljuset och bygger med den nya ämnen av koldioxid och vatten.' }
      ]
    },
    {
      id: 'vanda', titel: 'Många kemiska reaktioner går att vända',
      block: [
        { typ: 'rubrik', text: 'Ett ägg går inte att göra rått, men ett batteri går att ladda' },
        { typ: 'text', text: 'Ett stekt ägg blir aldrig rått igen, och det är lätt att tro att det gäller alla kemiska reaktioner. Men många reaktioner går att vända om man tillför energi. När ett uppladdningsbart batteri laddas ur sker en kemisk reaktion. När du laddar det igen driver elektrisk energi reaktionen åt andra hållet, och de ursprungliga ämnena bildas på nytt.' },
        { typ: 'text', text: 'I naturen sker samma sak i stor skala. I fotosyntesen bildar växterna socker och syre av koldioxid och vatten. I cellandningen går det åt andra hållet: socker och syre blir koldioxid och vatten igen.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Att fysikaliska förändringar ofta går att göra om och kemiska reaktioner ofta inte gör det är en användbar tumregel. Den fungerar för de flesta exempel i vardagen. Men den kan inte avgöra vad som är en kemisk reaktion. Det enda säkra svaret får man genom att fråga om bindningar har brutits och nya har bildats, alltså om ett nytt ämne har uppstått.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Vid en kemisk reaktion bryts starka bindningar och nya bildas, så att ett nytt ämne uppstår. För ämnen av molekyler påverkas bara de svaga krafterna mellan partiklarna vid en fysikalisk förändring. Salter och metaller är undantag.',
          'Gränsen är inte alltid skarp. När salt löses i vatten släpper saltets delar från varandra, men det räknas oftast som en fysikalisk förändring.',
          'Exoterma reaktioner avger energi. Endoterma reaktioner tar upp energi, till exempel fotosyntesen.',
          'Många kemiska reaktioner går att vända om man tillför energi, som när ett batteri laddas.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
