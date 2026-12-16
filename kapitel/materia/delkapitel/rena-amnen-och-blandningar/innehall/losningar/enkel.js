/* 📗 ENKEL – ur doc/leveranser/rena-amnen-och-blandningar/Kap1-D7-B-Losningar-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Vissa ämnen löser sig i varandra' },
        { typ: 'text', text: 'Lägg en sockerbit i te. Efter en stund syns den inte längre, men teet smakar sött. Sockret har löst sig. Häll lite olja i vatten, så händer inget sådant. Oljan lägger sig överst. I den här texten får du veta varför.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad en *lösning*, ett *lösningsmedel* och ett *löst ämne* är, och vad *löslighet* betyder',
          'skillnaden mellan *mättad lösning* och *omättad lösning*, och hur ett ämne löser sig snabbare',
          'vad *lika löser lika* betyder, och varför gaser löser sig sämre i varmt vatten'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'losning', titel: 'En lösning består av ett lösningsmedel och ett löst ämne',
      block: [
        { typ: 'rubrik', text: 'Orden' },
        { typ: 'text', text: 'En *lösning* är en homogen blandning där ett ämne har löst sig i ett annat. Ämnet som löser kallas *lösningsmedel*. Oftast är det vatten. Ämnet som har löst sig kallas *löst ämne*.' },
        { typ: 'rubrik', text: 'Så löser sig socker' },
        { typ: 'text', text: 'Så här går det till när socker löser sig i vatten:' },
        { typ: 'numrerad', punkter: [
          'Sockerbiten ligger i vattnet.',
          'Vattenmolekylerna dras till sockermolekylerna i sockerbitens yta.',
          'Sockermolekylerna lossnar en och en.',
          'De sprids ut mellan vattenmolekylerna.',
          'Till slut syns inget socker. Men det finns kvar, och vattnet smakar sött.'
        ] },
        // [BILD B1: socker löses i vatten, förlopp: 1. en sockerbit i ett glas vatten, 2. sockermolekyler lossnar från sockerbiten och sprids ut mellan vattenmolekylerna, 3. sockermolekylerna är jämnt fördelade i hela vattnet och sockerbiten är borta. Förstorad ruta med vinklade vattenmolekyler och sockermolekyler]
        { typ: 'figur', namn: 'bild', bild: 'img/m7-b1.svg', bredd: 440, hojd: 250, beskrivning: 'Tre steg: en sockerbit i vatten, sockermolekyler lossnar och sprids ut mellan vattenmolekylerna, och till slut är sockret jämnt fördelat i hela glaset.', bildtext: 'Följ siffrorna. Sockret försvinner inte, det sprids ut.' },
        { typ: 'text', text: 'Salt löser sig på samma sätt, men där är det joner som dras loss och sprids ut.' },
        { typ: 'text', text: 'Lösningar behöver inte vara vätskor. Luft är en lösning av gaser. Mässing är en fast lösning av metaller.' },
        { typ: 'rubrik', text: 'Det finns en gräns' },
        { typ: 'text', text: 'Du kan inte lösa hur mycket socker som helst i ett glas vatten. Hur mycket som kan lösas kallas ämnets *löslighet*. I 100 g vatten kan du lösa ungefär 36 g salt eller 204 g socker, om vattnet är rumsvarmt.' },
        { typ: 'text', text: 'När inget mer kan lösa sig är lösningen *mättad|mättad lösning*. Det du lägger i efter det blir liggande på botten. Om det går att lösa mer är lösningen *omättad|omättad lösning*.' },
        // [BILD B2: omättad och mättad lösning, struktur, jämförelse: två bägare med koksaltlösning vid 20 °C, den omättade klar, den mättade med olöst salt på botten, under varje en rad om vad som händer om man tillsätter mer salt]
        { typ: 'figur', namn: 'bild', bild: 'img/m7-b2.svg', bredd: 440, hojd: 216, beskrivning: 'Två bägare med saltlösning: en omättad som kan lösa mer salt och en mättad med olöst salt på botten.', bildtext: 'Den mättade lösningen är full.' },
        { typ: 'text', text: 'En lösning med lite löst ämne är *utspädd|utspädd lösning*. En lösning med mycket löst ämne är *koncentrerad|koncentrerad lösning*.' },
        { typ: 'rubrik', text: 'Snabbare' },
        { typ: 'text', text: 'Tre saker gör att ett fast ämne löser sig snabbare. Varmt vatten, eftersom partiklarna rör sig snabbare. Små bitar, eftersom strösocker har större yta än en sockerbit. Och omrörning.' },
        { typ: 'rubrik', text: 'Mer i varmt vatten' },
        { typ: 'text', text: 'I varmt vatten kan oftast mer lösas. Vid 100 °C kan 487 g socker lösas i 100 g vatten. Men salt är ett undantag. Det går bara att lösa lite mer salt i kokande vatten än i kallt.' }
      ]
    },
    {
      id: 'lika-loser-lika', titel: 'Lika löser lika',
      block: [
        { typ: 'rubrik', text: 'Vatten är polärt' },
        { typ: 'text', text: 'Vattenmolekylen har en svagt positiv sida och en svagt negativ sida. Den är polär. Därför dras vattenmolekylerna till joner och till andra polära molekyler, som socker. Så kan vatten lösa salt och socker.' },
        { typ: 'rubrik', text: 'Olja är opolärt' },
        { typ: 'text', text: 'Oljans molekyler är opolära. Vattenmolekylerna dras mycket mer till varandra än till oljan. Vattnet håller ihop, och oljan hålls utanför. Oljan har dessutom lägre densitet, så den lägger sig överst. Fett är också opolärt. Därför går fettfläckar inte bort med bara vatten.' },
        // [BILD B3: lika löser lika, struktur, jämförelse: tre bägare. Vatten och socker: sockret löst, polärt i polärt. Vatten och olja: två lager, vattenmolekylerna håller ihop och oljan ligger överst. Lacknafta och olja: oljan löst, opolärt i opolärt. Under: ”polärt löser polärt” och ”opolärt löser opolärt”]
        { typ: 'figur', namn: 'bild', bild: 'img/m7-b3.svg', bredd: 440, hojd: 216, beskrivning: 'Tre bägare: socker löst i vatten, olja som ligger i ett eget lager på vatten, och olja löst i lacknafta.', bildtext: 'Lika löser lika.' },
        { typ: 'rubrik', text: 'Lika löser lika' },
        { typ: 'text', text: 'Olja och fett löser sig i stället i lacknafta, som också är opolärt. Därför tvättar man penslar med oljefärg i lacknafta.' },
        { typ: 'text', text: 'Regeln heter ”*lika löser lika*”. Polära ämnen löser sig i vatten. Opolära ämnen löser sig i opolära lösningsmedel.' },
        { typ: 'text', text: 'Ett exempel från köket: det orangea färgämnet i morötter är opolärt. När du steker morötter blir oljan orange, men kokvattnet blir nästan inte färgat alls.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: lika löser lika, alltså polärt löser polärt och opolärt löser opolärt.' }
      ]
    },
    {
      id: 'gaser', titel: 'Gaser kan lösas i vatten',
      block: [
        { typ: 'rubrik', text: 'Bubblor i läsk' },
        { typ: 'text', text: 'I läsk är koldioxid löst under högt tryck. När du öppnar flaskan sjunker trycket. Då kan inte all koldioxid stanna i vätskan, och den bubblar ut.' },
        { typ: 'rubrik', text: 'Syre för fiskar' },
        { typ: 'text', text: 'Lite av luftens syre löser sig i vatten. Fiskar tar upp det lösta syret med sina gälar. Utan löst syre kan fiskar inte leva.' },
        { typ: 'rubrik', text: 'Sämre i varmt vatten' },
        { typ: 'text', text: 'Gaser löser sig tvärtom mot de flesta fasta ämnen. De löser sig sämre i varmt vatten. Vid 0 °C finns ungefär 14,6 mg syre i en liter vatten. Vid 30 °C finns bara ungefär hälften.' },
        { typ: 'text', text: 'Du kan se det själv. Ställ ett glas kallt vatten i solen. Efter en stund syns små bubblor på insidan av glaset. Det är luft som har varit löst.' },
        { typ: 'text', text: 'En varm sommar kan syret i en grund sjö ta slut. Då kan fiskarna dö.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'I en lösning har ett ämne löst sig i ett lösningsmedel, oftast vatten.',
          'En mättad lösning kan inte lösa mer. En omättad kan det.',
          'Värme, små bitar och omrörning gör att ämnen löser sig snabbare.',
          'Lika löser lika: polärt löser polärt och opolärt löser opolärt. Därför löser vatten salt och socker men inte olja.',
          'Gaser kan lösa sig i vatten, men sämre när vattnet är varmt.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
