/* 📗 ENKEL – ur doc/leveranser/hallbar-utveckling/Kap4-D1-A-Hallbar-utveckling-alla-nivaer-v3.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En mobiltelefon hänger ihop med miljö, ekonomi och människor' },
        { typ: 'text', text: 'Tänk på din mobiltelefon. Den är liten, men för att den ska finnas har det behövts metaller ur gruvor, energi i fabriker och människor som har arbetat med den. Allt det påverkar naturen, pengarna och människors liv. I den här texten lär du dig vad hållbar utveckling betyder, och varför man måste tänka på alla tre sakerna samtidigt.' },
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
        { typ: 'rubrik', text: 'Hållbar utveckling handlar om dem som kommer efter oss' },
        { typ: 'text', text: '*Hållbar utveckling* betyder att vi ska kunna leva bra i dag, utan att förstöra för dem som kommer efter oss. Våra barn och barnbarn ska också kunna leva bra. Det vi gör i dag får alltså inte ta bort deras möjligheter i framtiden.' },
        { typ: 'rubrik', text: 'Ordet blev känt genom en rapport från FN' },
        { typ: 'text', text: 'Uttrycket blev känt genom en rapport från FN år 1987. Rapporten heter ”Vår gemensamma framtid”, men den kallas ofta Brundtlandrapporten. Det är efter Gro Harlem Brundtland, som ledde arbetet. Hon var då statsminister i Norge.' },
        { typ: 'rubrik', text: 'Exemplet med brunnen' },
        { typ: 'text', text: 'Tänk dig en brunn som ger vatten till många familjer. Vattnet kommer från grundvattnet i marken, och regn fyller långsamt på det. Om familjerna tar upp mer vatten än regnet fyller på, sjunker grundvattnet. Det märks inte direkt, och i början räcker vattnet. Men efter många år kan brunnen bli tom. Då drabbas både familjerna och deras barnbarn. Hur mycket vi använder i dag avgör alltså hur mycket som finns kvar sedan.' },
        // [BILD A1: grundvattnet räcker eller tar slut, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h1-a1.svg', bredd: 440, hojd: 236, beskrivning: 'Två genomskärningar av mark med en brunn. Till vänster ligger grundvattnet kvar på samma nivå. Till höger sjunker grundvattnet med tiden till under brunnens botten.', bildtext: 'Till vänster tas lika mycket vatten som regnet ger. Till höger tas mer, och efter många år är brunnen tom.' }
      ]
    },
    {
      id: 'tre-dimensioner', titel: 'Hållbar utveckling har tre dimensioner',
      block: [
        { typ: 'rubrik', text: 'Tre sidor av samma sak' },
        { typ: 'text', text: 'Hållbar utveckling har tre delar, som kallas dimensioner. Den ena handlar om naturen, den andra om pengar och den tredje om människor. Alla tre behövs.' },
        { typ: 'rubrik', text: 'Ekologisk hållbarhet: naturen' },
        { typ: 'text', text: '*Ekologisk hållbarhet* handlar om naturen och miljön. Det gäller klimatet och naturresurserna. *Naturresurser|naturresurs* är sådant vi hämtar från naturen, till exempel vatten, trä och metaller. Det gäller också alla växter och djur. Att det finns många olika sorters växter, djur och svampar kallas *biologisk mångfald*. Om en skog huggs ner på fel sätt kan många arter försvinna.' },
        { typ: 'rubrik', text: 'Ekonomisk hållbarhet: pengar och resurser' },
        { typ: 'text', text: '*Ekonomisk hållbarhet* betyder att ekonomin ska fungera länge, inte bara just nu. Det handlar också om att inte slösa med resurser. Ett företag som kan göra samma sak med mindre material sparar både pengar och naturresurser.' },
        { typ: 'rubrik', text: 'Social hållbarhet: människor' },
        { typ: 'text', text: '*Social hållbarhet* handlar om människor. Alla ska kunna ha god hälsa, gå i skolan, känna sig trygga och leva under rättvisa villkor. På ett jobb kan det betyda att man får en lön som går att leva på, och att man inte skadas på arbetet.' },
        { typ: 'rubrik', text: 'Alla tre måste fungera samtidigt' },
        // [BILD A2: hållbar utvecklings tre dimensioner, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h1-a2.svg', bredd: 440, hojd: 248, beskrivning: 'Tre cirklar som går in i varandra: ekologisk, ekonomisk och social. Där alla tre möts står hållbar utveckling.', bildtext: 'Hållbar utveckling finns i mitten, där naturen, ekonomin och människorna möts.' },
        { typ: 'text', text: 'De tre dimensionerna går in i varandra. En lösning är bara hållbar om den fungerar för naturen, för ekonomin och för människorna på samma gång. Tänk dig att en fabrik stängs för att skydda miljön, men att alla som jobbade där förlorar sitt arbete. Då är det bra för naturen, men inte för människorna. Därför måste man hitta en lösning som fungerar för alla tre.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: något är hållbart bara om det fungerar för naturen, ekonomin och människorna samtidigt.' }
      ]
    },
    {
      id: 'mobiltelefonen', titel: 'En mobiltelefon berör alla tre dimensionerna',
      block: [
        { typ: 'rubrik', text: 'Mobilen och naturen' },
        { typ: 'text', text: 'Mobilen innehåller metaller som har brutits i gruvor. Gruvorna och fabrikerna behöver mycket energi. Beroende på hur energin tillverkas kan det släppa ut gaser som påverkar klimatet. Vid gruvorna kan farliga ämnen läcka ut i mark och vatten. Det kan också hända när gamla mobiler slängs fel. Om du lämnar mobilen som elavfall kan en del av metallerna användas igen.' },
        { typ: 'rubrik', text: 'Mobilen och pengarna' },
        { typ: 'text', text: 'Det kostar pengar att tillverka mobiler, och det skapar jobb. Företagen betalar för material, energi och löner. De måste sälja så att de får in mer pengar än de betalar ut. För dig som köper en mobil är det billigare med en som håller länge och går att laga, eftersom du inte behöver köpa en ny så ofta.' },
        { typ: 'rubrik', text: 'Mobilen och människorna' },
        { typ: 'text', text: 'Människor bryter metallerna och bygger mobilerna. Ett jobb ger dem en lön som familjen kan leva på. Men det spelar roll hur långa arbetsdagarna är, och om arbetsplatsen skyddar dem mot damm och olyckor.' },
        // [BILD A3: mobiltelefonen i de tre dimensionerna, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h1-a3.svg', bredd: 440, hojd: 246, beskrivning: 'En mobiltelefon och tre kolumner. Ekologisk: metaller, energi, gifter, återvinning. Ekonomisk: kostnader, jobb, en telefon som håller länge. Social: lön, arbetstid, skydd på jobbet.', bildtext: 'Mobilen berör naturen, pengarna och människorna.' },
        { typ: 'rubrik', text: 'Det gäller att väga ihop' },
        { typ: 'text', text: 'Samma mobil kan alltså vara bra på ett sätt och dålig på ett annat. Den ger jobb och pengar, men den kan skada naturen eller ge dåliga arbetsvillkor. Hållbar utveckling handlar om att väga ihop alla tre sidorna och hitta lösningar som fungerar länge.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Hållbar utveckling betyder att leva bra i dag utan att förstöra för framtiden. Uttrycket kommer från Brundtlandrapporten 1987.',
          'Ekologisk hållbarhet handlar om naturen: klimat, naturresurser och biologisk mångfald.',
          'Ekonomisk hållbarhet handlar om pengar och resurser. Social hållbarhet handlar om människors hälsa, skola, trygghet och rättvisa.',
          'Något är hållbart bara om alla tre fungerar samtidigt. Mobilen är ett exempel som berör alla tre.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
