/* 📘 STANDARD – ur doc/leveranser/hallbar-utveckling/Kap4-D1-A-Hallbar-utveckling-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En mobiltelefon hänger ihop med miljö, ekonomi och människor' },
        { typ: 'text', text: 'En mobiltelefon gör det lätt att hålla kontakt med andra. För att tillverka den behövs material, energi och människor som arbetar i gruvor och fabriker. Telefonen är ett exempel på hur våra vardagsval hänger ihop med miljön, ekonomin och människors levnadsvillkor.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad *hållbar utveckling* betyder och var begreppet kommer ifrån',
          'vad *ekologisk hållbarhet*, *ekonomisk hållbarhet* och *social hållbarhet* är',
          'varför de tre dimensionerna måste vägas samman, med mobiltelefonen som exempel'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'framtiden', titel: 'Hållbar utveckling handlar om framtida generationer',
      block: [
        { typ: 'rubrik', text: 'Dagens behov får inte ta framtidens möjligheter' },
        { typ: 'text', text: '*Hållbar utveckling* är en utveckling som tillgodoser dagens behov utan att äventyra framtida generationers möjligheter att tillgodose sina behov. Det innebär att människor ska kunna leva ett bra liv i dag samtidigt som de som kommer efter oss får möjlighet att göra detsamma.' },
        { typ: 'text', text: 'Definitionen kommer från FN-rapporten ”Vår gemensamma framtid” från 1987. Den brukar kallas Brundtlandrapporten efter Gro Harlem Brundtland, som ledde arbetet och var Norges statsminister när rapporten kom ut.' },
        { typ: 'rubrik', text: 'Det vi använder i dag påverkar vad som finns kvar' },
        { typ: 'text', text: 'En brunn kan ge en familj vatten till matlagning och tvätt. Om många hushåll använder samma grundvatten och pumpar upp vatten snabbare än det fylls på, kan tillgången minska. Det kan räcka gott under en tid, men på längre sikt kan både familjerna som bor där i dag och deras barnbarn få svårare att få tag på vatten. Hur mycket vatten som används i dag påverkar alltså vilka möjligheter som finns kvar i framtiden.' },
        // [BILD A1: grundvattnet räcker eller tar slut, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h1-a1.svg', bredd: 440, hojd: 236, beskrivning: 'Två genomskärningar av mark med en brunn. Till vänster ligger grundvattnet kvar på samma nivå. Till höger sjunker grundvattnet med tiden till under brunnens botten.', bildtext: 'Om vi pumpar upp lika mycket som regnet fyller på räcker vattnet. Pumpar vi upp mer sjunker grundvattnet, och till slut når brunnen inte ner till vattnet.' }
      ]
    },
    {
      id: 'tre-dimensioner', titel: 'Hållbar utveckling har tre dimensioner',
      block: [
        { typ: 'rubrik', text: 'Ekologisk hållbarhet handlar om miljö och natur' },
        { typ: 'text', text: '*Ekologisk hållbarhet* handlar om att skydda klimatet och naturen och att använda naturresurser så att de räcker över tid. *Naturresurser|naturresurs* är sådant som vi hämtar från naturen, till exempel vatten, trä och metaller. När vi använder en resurs påverkar vi ofta också miljön runt omkring. Hur skog brukas påverkar till exempel både tillgången på virke och vilka djur, växter och svampar som kan leva där. Variationen av levande organismer och deras livsmiljöer kallas *biologisk mångfald*.' },
        { typ: 'rubrik', text: 'Ekonomisk och social hållbarhet handlar om ekonomi och människor' },
        { typ: 'text', text: '*Ekonomisk hållbarhet* handlar om att ekonomin ska fungera på lång sikt och att resurser används effektivt. Ett företag som kan tillverka samma vara med mindre materialspill sparar både råvaror och pengar. Det behöver också kunna täcka sina kostnader över tid för att verksamheten ska kunna fortsätta.' },
        { typ: 'text', text: '*Social hållbarhet* handlar om människors hälsa, utbildning, trygghet och rättvisa levnadsvillkor. På en arbetsplats kan det betyda att de anställda får en lön som går att leva på och att de har en arbetsmiljö där de kan arbeta utan att skadas.' },
        { typ: 'rubrik', text: 'De tre dimensionerna överlappar varandra' },
        { typ: 'text', text: 'De tre dimensionerna överlappar varandra. En lösning behöver fungera ekologiskt, ekonomiskt och socialt för att vara hållbar. Om en förändring förbättrar miljön men människor samtidigt förlorar sin försörjning, räcker miljövinsten inte för att göra lösningen hållbar som helhet. Då behöver förändringen också ta hänsyn till hur de berörda ska kunna försörja sig.' },
        // [BILD A2: hållbar utvecklings tre dimensioner, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h1-a2.svg', bredd: 440, hojd: 248, beskrivning: 'Tre cirklar som går in i varandra: ekologisk, ekonomisk och social. Där alla tre möts står hållbar utveckling.', bildtext: 'En lösning är hållbar först när den fungerar ekologiskt, ekonomiskt och socialt samtidigt.' }
      ]
    },
    {
      id: 'mobiltelefonen', titel: 'En mobiltelefon berör alla tre dimensionerna',
      block: [
        { typ: 'rubrik', text: 'Mobiltelefonen har en ekologisk sida' },
        { typ: 'text', text: 'En mobiltelefon innehåller metaller som har utvunnits ur material från gruvor. Både gruvbrytningen och tillverkningen av telefonens delar kräver energi. Hur energin produceras påverkar i sin tur utsläppen som bidrar till klimatförändringen. Vid gruvbrytning kan skadliga ämnen spridas till mark och vatten. Sådana ämnen kan också spridas om uttjänta telefoner slängs och hanteras fel. När en telefon lämnas som elavfall kan en del av metallerna tas till vara och användas igen.' },
        { typ: 'rubrik', text: 'Mobiltelefonen har en ekonomisk och en social sida' },
        { typ: 'text', text: 'Att tillverka mobiltelefoner kostar pengar och skapar arbetstillfällen. Företagen behöver betala för bland annat material, energi och löner. För att tillverkningen ska vara lönsam behöver intäkterna från försäljningen täcka kostnaderna och ge ett överskott. En telefon som håller länge och går att reparera kan också bli billigare för den som använder den, eftersom den behöver bytas ut mer sällan.' },
        { typ: 'text', text: 'Den sociala sidan handlar bland annat om arbetsvillkoren för dem som bryter metallerna och bygger telefonerna. En lön kan ge en familj en tryggare försörjning. Samtidigt spelar det roll hur lång arbetsdagen är och hur arbetsplatsen skyddar de anställda mot till exempel damm och olyckor.' },
        // [BILD A3: mobiltelefonen i de tre dimensionerna, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h1-a3.svg', bredd: 440, hojd: 246, beskrivning: 'En mobiltelefon och tre kolumner. Ekologisk: metaller, energi, gifter, återvinning. Ekonomisk: kostnader, jobb, en telefon som håller länge. Social: lön, arbetstid, skydd på jobbet.', bildtext: 'Samma telefon påverkar miljön, ekonomin och människorna som tillverkar den.' },
        { typ: 'text', text: 'Samma mobiltelefon kan alltså bidra till arbetstillfällen och lönsamhet samtidigt som tillverkningen belastar miljön eller innebär en svår arbetsmiljö. Hållbar utveckling handlar om att väga samman de tre dimensionerna och söka lösningar som fungerar för både människor, miljö och ekonomi över tid.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Hållbar utveckling tillgodoser dagens behov utan att äventyra framtida generationers möjligheter. Definitionen kommer från Brundtlandrapporten 1987.',
          'Ekologisk hållbarhet handlar om klimat, naturresurser och biologisk mångfald.',
          'Ekonomisk hållbarhet handlar om en ekonomi som fungerar på lång sikt och resurser som används effektivt. Social hållbarhet handlar om hälsa, utbildning, trygghet och rättvisa levnadsvillkor.',
          'De tre dimensionerna överlappar. En lösning är hållbar bara om den fungerar i alla tre, som exemplet med mobiltelefonen visar.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
