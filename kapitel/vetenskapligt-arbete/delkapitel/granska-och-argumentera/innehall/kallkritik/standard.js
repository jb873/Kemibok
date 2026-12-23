/* 📘 STANDARD – ur doc/leveranser/vetenskapligt-arbete/Kap0-D3-A-Kallkritik-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En webbsida kan se trovärdig ut utan att vara det' },
        { typ: 'text', text: 'På en webbsida säljs en ”kemikaliefri tvättboll” som sägs göra kläderna rena utan tvättmedel. Där finns bilder på glada familjer, citat från nöjda kunder och texten ”Forskning visar att tvättbollen tar bort 99 % av smutsen”, men ingenstans står det vilken forskning som ligger bakom uppgiften.' },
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
        { typ: 'rubrik', text: 'Avsändaren är den som står bakom informationen' },
        { typ: 'text', text: 'En *källa* är det ställe som informationen kommer ifrån, till exempel en webbsida, en tidningsartikel, en bok eller en video. Att granska en källa för att bedöma hur trovärdig den är kallas *källkritik*. Det första man undersöker är vem som står bakom informationen. Den personen eller organisationen kallas *avsändaren|avsändare*, och därefter tar man reda på vilka kunskaper avsändaren har om ämnet. Bakom webbsidan med tvättbollen står företaget som säljer produkten. Företaget kan ha goda kunskaper om hur tvättbollen tillverkas, men det har också ett ekonomiskt intresse av att människor köper den.' },
        { typ: 'rubrik', text: 'Syftet avgör vad avsändaren väljer att berätta' },
        { typ: 'text', text: 'Med *syftet|syfte* menas varför informationen har tagits fram, till exempel för att informera, sälja, påverka eller underhålla. Eftersom företaget bakom tvättbollen vill sälja produkten är det troligt att det lyfter fram fördelarna och utelämnar sådant som skulle kunna minska försäljningen. Myndigheter och forskare är ofta mer trovärdiga när det gäller naturvetenskapliga uppgifter, eftersom deras uppgift vanligtvis är att undersöka och informera. Men även ett företag kan ge korrekta uppgifter, och därför granskar man alltid själva innehållet. Redan ordet ”kemikaliefri” visar att beskrivningen är missvisande. Som du läste i förra delkapitlet består allt material av kemiska ämnen, även vattnet i tvättmaskinen och tvättbollen själv.' },
        // [BILD A1: ny v3-a1, en påhittad webbsida med en tvättboll, en bild på en glad familj, kundomdömen, en köpknapp och påståendet att forskning visar att tvättbollen tar bort 99 % av smutsen, exempel]
        { typ: 'figur', namn: 'bild', bild: 'img/v3-a1.svg', bredd: 440, hojd: 308, beskrivning: 'En påhittad webbsida. Överst står Tvättbollen – tvätta kemikaliefritt. Bredvid en bild av tvättbollen står att forskning visar att den tar bort 99 procent av smutsen. Under finns en bild av en glad familj, två kundomdömen med fem stjärnor och en köpknapp.', bildtext: 'Webbsidan är påhittad. Vem står bakom den, och vad vill avsändaren?' }
      ]
    },
    {
      id: 'belagg', titel: 'Uppgifter behöver stöd i undersökningar som går att kontrollera',
      block: [
        { typ: 'rubrik', text: 'En källhänvisning gör det möjligt att kontrollera uppgifterna' },
        { typ: 'text', text: 'En *källhänvisning* talar om varifrån en uppgift kommer, så att andra kan hitta den ursprungliga undersökningen och granska hur den gjordes. Utan en hänvisning går det inte att kontrollera vilken sorts smuts som användes, hur renheten mättes eller om tvättbollen jämfördes med en tvätt med bara vatten.' },
        { typ: 'text', text: 'Bilder på glada familjer och citat från nöjda kunder är inga vetenskapliga belägg för att tvättbollen fungerar. Kundernas berättelser visar vad några personer tycker, medan en undersökning visar vad som faktiskt har mätts. Vetenskapliga artiklar granskas vanligtvis av andra forskare innan de publiceras, men reklam och inlägg på sociala medier granskas sällan på det sättet.' },
        // [BILD A2: ny v3-a2, två punkter under varandra: ett kundomdöme om tvättbollen; en undersökning där två likadant nedsmutsade tygbitar tvättas, den ena med tvättboll och den andra med bara vatten, jämförelse]
        { typ: 'figur', namn: 'bild', bild: 'img/v3-a2.svg', bredd: 440, hojd: 98, beskrivning: 'Två punkter under varandra. Ett kundomdöme: mina kläder blev renare än någonsin. En undersökning: två likadant nedsmutsade tygbitar tvättas, den ena med tvättboll och den andra med bara vatten.', bildtext: 'Ett kundomdöme visar vad någon tycker. En undersökning visar vad som har mätts.' },
        { typ: 'rubrik', text: 'Tidpunkten och skillnaden mellan fakta och åsikter har betydelse' },
        { typ: 'text', text: 'När man granskar en källa kontrollerar man också *tidpunkten|tidpunkt*, alltså när informationen publicerades eller senast uppdaterades. En äldre undersökning behöver inte vara fel, men ny forskning kan ha ändrat kunskapen inom området. Det är också viktigt att skilja mellan påståenden som går att undersöka och åsikter. ”Tvättbollen tar bort 99 % av smutsen” är en uppgift som går att pröva med mätningar, men att den går att pröva betyder inte att den stämmer. ”Marknadens bästa tvättboll” är däremot en åsikt, så länge det inte framgår vad som menas med ”bästa”.' }
      ]
    },
    {
      id: 'oberoende', titel: 'Oberoende källor gör bedömningen säkrare',
      block: [
        { typ: 'rubrik', text: 'Flera webbsidor kan ha samma ursprung' },
        { typ: 'text', text: 'En *oberoende källa* har tagit fram sina uppgifter utan att hämta dem från den första källan och har inget eget intresse av att påståendet stämmer. Det kan till exempel vara en konsumentorganisation, en myndighet eller ett forskningsinstitut som har gjort en egen undersökning. Om flera webbsidor använder precis samma formulering om tvättbollen kan de ha kopierat varandra eller hämtat uppgiften från företaget, och då finns det fortfarande bara en ursprunglig källa. Även bilder behöver granskas. Bilden av den glada familjen kan ha tagits i ett helt annat sammanhang, och med *omvänd bildsökning* söker man på själva bilden för att se var den har använts tidigare.' },
        { typ: 'rubrik', text: 'En bedömning av trovärdigheten behöver motiveras' },
        { typ: 'text', text: 'När man granskar en källa tar man hänsyn till flera perspektiv:' },
        { typ: 'punkter', punkter: [
          'avsändare – vem som står bakom informationen och vilka kunskaper avsändaren har',
          'syfte – vad avsändaren vill uppnå',
          'källhänvisningar – vilka belägg som finns och om de går att kontrollera',
          'tidpunkt – när uppgifterna publicerades och om det finns nyare kunskap',
          'oberoende källor – om andra undersökningar ger stöd åt uppgifterna'
        ] },
        // [BILD A3: ny v3-a3, de fem perspektiven som punkter under varandra, med ett exempel från tvättbollssidan till varje punkt, översikt]
        { typ: 'figur', namn: 'bild', bild: 'img/v3-a3.svg', bredd: 440, hojd: 158, beskrivning: 'Fem perspektiv under varandra med exempel från tvättbollssidan. Avsändare: företaget som säljer tvättbollen. Syfte: att sälja tvättbollen. Källhänvisningar: ingen hänvisning till forskningen. Tidpunkt: inget datum på sidan. Oberoende källor: inga andra undersökningar nämns.', bildtext: 'De fem perspektiven hjälper dig att bedöma hur trovärdig en källa är.' },
        { typ: 'text', text: 'På nationella prov i kemi finns ofta uppgifter där eleven ska granska en artikel och bedöma hur trovärdig den är. Då räcker det inte att skriva att källan är ”opålitlig”, utan man anger vilket perspektiv bedömningen gäller och motiverar den. En sådan motivering kan vara att webbsidans trovärdighet minskar, eftersom företaget tjänar pengar på försäljningen och dessutom saknar en källhänvisning som gör det möjligt att kontrollera uppgiften om tvättbollens effekt.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Källkritik innebär att man granskar hur trovärdig en källa är.',
          'Avsändarens kunskaper och syfte påverkar hur informationen ska bedömas.',
          'Källhänvisningar gör det möjligt att kontrollera uppgifterna och deras vetenskapliga stöd.',
          'Flera källor ger starkare stöd om de är oberoende av varandra.',
          'En källkritisk bedömning ska alltid motiveras med konkreta exempel från källan.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
