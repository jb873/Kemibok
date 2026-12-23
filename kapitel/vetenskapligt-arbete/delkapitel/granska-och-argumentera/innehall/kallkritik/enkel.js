/* 📗 ENKEL – ur doc/leveranser/vetenskapligt-arbete/Kap0-D3-A-Kallkritik-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En webbsida kan se trovärdig ut utan att vara det' },
        { typ: 'text', text: 'På en webbsida säljs en tvättboll. Den sägs göra kläderna rena utan tvättmedel. Sidan har bilder på glada familjer och citat från nöjda kunder. Där står också: ”Forskning visar att tvättbollen tar bort 99 % av smutsen.” Men det står inte vilken forskning. Här lär du dig att avgöra om man kan lita på en sådan sida.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur avsändaren och syftet påverkar informationen',
          'hur man granskar vilka belägg som finns för en uppgift',
          'varför det är viktigt att jämföra flera oberoende källor',
          'hur man motiverar sin bedömning av en källas trovärdighet'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'avsandare', titel: 'Avsändaren och syftet påverkar informationen',
      block: [
        { typ: 'rubrik', text: 'Vem står bakom' },
        { typ: 'text', text: 'En *källa* är där informationen kommer ifrån, till exempel en webbsida eller en video. *Källkritik* betyder att du granskar källan för att se om du kan lita på den. Börja med *avsändaren|avsändare*, alltså den som står bakom. Här är det företaget som säljer tvättbollen. Företaget tjänar pengar om du köper den.' },
        { typ: 'rubrik', text: 'Varför finns informationen' },
        { typ: 'text', text: '*Syftet|syfte* är varför informationen finns. Det kan vara att informera, sälja, påverka eller underhålla. Tvättbollens sida vill sälja. Därför visar den bara det som är bra. Myndigheter och forskare är ofta mer pålitliga, men inte alltid. Ett företag kan också ha rätt. Granska alltid vad som står. Ordet ”kemikaliefri” är fel redan från början. Allt består av kemiska ämnen, också vatten och tvättbollen.' },
        // [BILD A1: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/v3-a1.svg', bredd: 440, hojd: 308, beskrivning: 'En påhittad webbsida. Överst står Tvättbollen – tvätta kemikaliefritt. Bredvid en bild av tvättbollen står att forskning visar att den tar bort 99 procent av smutsen. Under finns en bild av en glad familj, två kundomdömen med fem stjärnor och en köpknapp.', bildtext: 'En påhittad webbsida som vill sälja en tvättboll.' }
      ]
    },
    {
      id: 'belagg', titel: 'Uppgifter behöver stöd i undersökningar som går att kontrollera',
      block: [
        { typ: 'rubrik', text: 'Var kommer uppgiften ifrån' },
        { typ: 'text', text: 'En *källhänvisning* talar om var en uppgift kommer ifrån. Då kan andra kontrollera den. ”Forskning visar” utan att säga vilken forskning går inte att kontrollera. Glada familjer och nöjda kunder är inga belägg. De visar vad några tycker, inte vad någon har mätt. Forskare granskar varandras artiklar innan de publiceras. Reklam och inlägg på sociala medier granskas inte så.' },
        // [BILD A2: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/v3-a2.svg', bredd: 440, hojd: 98, beskrivning: 'Två punkter under varandra. Ett kundomdöme: mina kläder blev renare än någonsin. En undersökning: två likadant nedsmutsade tygbitar tvättas, den ena med tvättboll och den andra med bara vatten.', bildtext: 'Ett omdöme är vad någon tycker. En undersökning är något som har mätts.' },
        { typ: 'rubrik', text: 'När och vad' },
        { typ: 'text', text: 'Kolla *tidpunkten|tidpunkt*, alltså när informationen skrevs. Det kan finnas nyare kunskap. Skilj också på det som går att mäta och det som är en åsikt. ”Tar bort 99 % av smutsen” går att mäta, men det betyder inte att det är sant. ”Marknadens bästa tvättboll” är en åsikt.' }
      ]
    },
    {
      id: 'oberoende', titel: 'Oberoende källor gör bedömningen säkrare',
      block: [
        { typ: 'rubrik', text: 'Leta efter andra källor' },
        { typ: 'text', text: 'En *oberoende källa* har inte hämtat sina uppgifter från företaget och tjänar inget på att tvättbollen säljs. Det kan vara en myndighet eller en konsumentorganisation. Om tio sidor skriver exakt samma mening har de troligen kopierat varandra. Då är det fortfarande bara en källa. Bilder kan också vara lånade från något annat. Med *omvänd bildsökning* söker du på bilden och ser var den har funnits tidigare.' },
        { typ: 'rubrik', text: 'Fem saker att granska' },
        { typ: 'numrerad', punkter: [
          'Avsändare: vem står bakom och vad kan den om ämnet.',
          'Syfte: vad vill avsändaren uppnå.',
          'Källhänvisningar: går uppgifterna att kontrollera.',
          'Tidpunkt: när skrevs det och finns det nyare kunskap.',
          'Oberoende källor: säger andra samma sak utan att ha kopierat.'
        ] },
        // [BILD A3: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/v3-a3.svg', bredd: 440, hojd: 158, beskrivning: 'Fem perspektiv under varandra med exempel från tvättbollssidan. Avsändare: företaget som säljer tvättbollen. Syfte: att sälja tvättbollen. Källhänvisningar: ingen hänvisning till forskningen. Tidpunkt: inget datum på sidan. Oberoende källor: inga andra undersökningar nämns.', bildtext: 'Fem saker att kontrollera när du granskar en källa.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: skriv inte bara att en källa är ”opålitlig” – säg vilket perspektiv det gäller och varför.' },
        { typ: 'text', text: 'Till exempel: ”Sidan är inte så trovärdig, eftersom företaget tjänar pengar på tvättbollen och inte säger vilken forskning det menar.” Det är så nationella prov vill att du motiverar.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Källkritik betyder att du granskar om du kan lita på en källa.',
          'Tänk på vem avsändaren är och vad den vill.',
          'En källhänvisning gör att uppgiften går att kontrollera.',
          'Flera källor är bara starkare om de är oberoende av varandra.',
          'Motivera alltid din bedömning med ett exempel.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
