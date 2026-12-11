/* 📘 STANDARD – ur doc/leveranser/materia-energi/Kap1-D1-C-Reaktionsformler-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En reaktionsformel får plats på en rad' },
        { typ: 'text', text: 'När kol brinner reagerar det med syrgas i luften och bildar koldioxid. Med en reaktionsformel kan vi skriva den förändringen på en enda rad. Samma sätt att skriva hjälper oss att se hur fotosyntes och cellandning hänger ihop.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad en *reaktionsformel* är och hur den läses',
          'vad *utgångsämnen|utgångsämne* och *produkter|produkt* är',
          'hur förbränning, fotosyntes och cellandning skrivs som reaktionsformler',
          'varför samma atomslag måste finnas på båda sidor om pilen'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'formeln', titel: 'En reaktionsformel beskriver en reaktion med ord',
      block: [
        { typ: 'rubrik', text: 'Utgångsämnena står före pilen och produkterna efter' },
        { typ: 'text', text: 'En *reaktionsformel* är ett kort sätt att visa vilka ämnen som deltar i en kemisk reaktion och vilka ämnen som bildas. När formeln skrivs med ord använder vi ämnenas namn. En pil skiljer det som reagerar från det som bildas.' },
        { typ: 'text', text: 'De ämnen som reagerar kallas *utgångsämnen|utgångsämne*. De står till vänster om pilen. De nya ämnen som bildas kallas *produkter|produkt* och står till höger. Plustecknet betyder ”och”. Pilen betyder ”reagerar och bildar”. När kol brinner kan reaktionen skrivas så här.' },
        { typ: 'text', text: '\\[\\text{kol} + \\text{syrgas} \\rightarrow \\text{koldioxid}\\]' },
        { typ: 'text', text: 'Formeln läses högt som ”kol och syrgas reagerar och bildar koldioxid”. Kol och syrgas är alltså utgångsämnena. Koldioxid är produkten. *Syrgas* är den gasform av syre som finns i luften. När kol brinner kommer syrgasen från luften omkring kolet.' },
        // [BILD C1: så läses en reaktionsformel, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m1-c1.svg', bredd: 440, hojd: 148, beskrivning: 'Reaktionsformeln kol plus syrgas pil koldioxid. Under kol och syrgas står utgångsämnen, under koldioxid står produkt. Ovanför plustecknet står och, ovanför pilen står reagerar och bildar.', bildtext: 'Utgångsämnena står före pilen och produkten efter. Plus betyder "och", och pilen betyder "reagerar och bildar".' }
      ]
    },
    {
      id: 'kretsloppet', titel: 'Kolets kretslopp kan skrivas med reaktionsformler',
      block: [
        { typ: 'rubrik', text: 'Vid förbränning avges energi' },
        { typ: 'text', text: 'När kol brinner sker en *förbränning*. Kolet reagerar med syrgas och bildar koldioxid. Samtidigt avges energi i form av värme och ljus. Det märks till exempel när grillkol glöder och värmer luften ovanför grillen.' },
        { typ: 'text', text: '\\[\\text{kol} + \\text{syrgas} \\rightarrow \\text{koldioxid} + \\text{energi}\\]' },
        { typ: 'rubrik', text: 'Vid fotosyntesen tar växten upp energi från solljuset' },
        { typ: 'text', text: 'I växternas blad sker *fotosyntes*. Växten tar upp koldioxid från luften och använder vatten som den har tagit upp genom rötterna. Med energi från solljuset kan växten bilda druvsocker och syrgas. En del av syrgasen lämnar bladet och kommer ut i luften. Druvsockret kan växten bland annat använda för att bygga upp nya delar, som blad och rötter.' },
        { typ: 'text', text: '\\[\\text{koldioxid} + \\text{vatten} + \\text{ljusenergi} \\rightarrow \\text{druvsocker} + \\text{syrgas}\\]' },
        { typ: 'rubrik', text: 'Vid cellandningen frigörs energi ur maten' },
        { typ: 'text', text: 'Vid *cellandning* reagerar druvsocker med syrgas. Då bildas koldioxid och vatten, och energi frigörs. Det är så människor och djur får användbar energi ur maten. När du cyklar använder dina muskler energi som frigörs vid cellandningen. Växter har också cellandning. De kan använda druvsocker som de själva har bildat vid fotosyntesen.' },
        { typ: 'text', text: '\\[\\text{druvsocker} + \\text{syrgas} \\rightarrow \\text{koldioxid} + \\text{vatten} + \\text{energi}\\]' },
        { typ: 'rubrik', text: 'Förbränning, fotosyntes och cellandning hänger ihop' },
        { typ: 'text', text: 'Druvsocker och syrgas är produkter i fotosyntesen och utgångsämnen i cellandningen. Koldioxid och vatten går åt vid fotosyntesen och bildas vid cellandningen. Följer vi en kolatom kan den först finnas i koldioxid i luften. Vid fotosyntesen kan den hamna i druvsocker i en växt. Om ett djur äter växten kan kolatomen senare återvända till luften som en del av koldioxiden i djurets utandningsluft. Att kolatomer cirkulerar på det här sättet mellan luften och det levande är en del av *kolets kretslopp*.' },
        // [BILD C2: kolets snabba kretslopp, återanvänd k1-a10]
        { typ: 'figur', namn: 'bild', bild: 'img/m1-c2.webp', bredd: 1254, hojd: 1254, beskrivning: 'Kolets kretslopp. Överst ett moln med koldioxid. Pilar går från molnet till en buske, från busken till ett rådjur, från busken och rådjuret upp till molnet, från busken och rådjuret ned till ett jordlager med svampar och löv, och från jordlagret upp till molnet.', bildtext: 'Kolatomerna går runt mellan luften och det levande. Fotosyntesen tar koldioxid ur luften, och cellandningen lämnar tillbaka den.' }
      ]
    },
    {
      id: 'materiaprincipen', titel: 'En reaktionsformel måste stämma med materiaprincipen',
      block: [
        { typ: 'rubrik', text: 'Samma atomslag finns före och efter pilen' },
        { typ: 'text', text: 'Enligt materiaprincipen försvinner inga atomer och inga nya atomer bildas vid en kemisk reaktion. Därför måste samma *atomslag*, alltså samma sorter av atomer, finnas på båda sidor om pilen. I formeln där kol och syrgas reagerar finns kolatomer i kolet och syreatomer i syrgasen. Efter pilen finns båda atomslagen i koldioxiden.' },
        // [BILD C3: samma atomslag före och efter pilen, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m1-c3.svg', bredd: 440, hojd: 128, beskrivning: 'Reaktionsformeln kol plus syrgas pil koldioxid. Under kol två svarta kolatomer, under syrgas två par röda syreatomer, under koldioxid två grupper med en svart kolatom mellan två röda syreatomer. Under båda sidorna står atomslag: kol, syre.', bildtext: 'Kol och syre finns både före och efter pilen. Formeln stämmer med materiaprincipen.' },
        { typ: 'text', text: 'Vid fotosyntesen kommer kolatomerna från koldioxiden och väteatomerna från vattnet. Både koldioxid och vatten innehåller syreatomer. På högra sidan innehåller druvsockret kol, väte och syre, och syrgasen innehåller syre. Kol, väte och syre finns alltså både före och efter pilen.' },
        { typ: 'rubrik', text: 'Alkemisterna kunde aldrig göra guld' },
        { typ: 'text', text: 'För flera hundra år sedan försökte *alkemister|alkemist* göra guld av billigare metaller, som koppar och silver. De lyckades aldrig. Materiaprincipen förklarar varför. Vid en kemisk reaktion bildas inga nya atomslag. Om det inte finns några guldatomer från början kan det inte heller bli guld, hur metallerna än blandas, värms eller reagerar.' },
        { typ: 'rubrik', text: 'Energi skrivs med men är inget ämne' },
        { typ: 'text', text: 'Energi kan skrivas in i formeln för att visa att den tas upp eller avges. I fotosyntesen står ljusenergin till vänster om pilen eftersom växten tar upp energi från solljuset. I förbränningen står energin till höger eftersom den avges som värme och ljus. Energi är inte materia och består inte av atomer. När vi kontrollerar vilka atomslag som finns före och efter pilen tittar vi därför på ämnena i formeln.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En reaktionsformel visar en kemisk reaktion på en rad. Utgångsämnena står till vänster om pilen och produkterna till höger. Plus betyder "och", och pilen betyder "reagerar och bildar".',
          'Vid förbränning reagerar kol och syrgas och bildar koldioxid, och energi avges.',
          'Vid fotosyntesen bildas druvsocker och syrgas av koldioxid och vatten med hjälp av ljusenergi. Vid cellandningen bildas koldioxid och vatten av druvsocker och syrgas, och energi frigörs. Tillsammans är de en del av kolets kretslopp.',
          'Samma atomslag måste finnas på båda sidor om pilen, eftersom inga atomer försvinner. Därför kunde alkemisterna aldrig göra guld. Energi kan skrivas med, men den är inget ämne.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
