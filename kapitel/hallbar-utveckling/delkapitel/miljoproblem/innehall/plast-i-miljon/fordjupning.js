/* 📕 FÖRDJUPNING – ur doc/leveranser/hallbar-utveckling/Kap4-D4-E-Plast-i-miljon-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Plastens egenskaper styr både problemen och lösningarna' },
        { typ: 'text', text: 'Standardtexten säger att miljögifter samlas på mikroplast. Här ser vi hur stor skillnaden i halt kan bli, och varför forskare ändå är oense om hur mycket det betyder. Till sist ser vi hur kunskapen om polymerer kan användas för att återvinna plast på ett nytt sätt.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur miljögifter fördelar sig mellan vatten och plast',
          'varför plasten troligen inte är den viktigaste vägen för gifterna in i djuren',
          'hur *kemisk återvinning* skiljer sig från vanlig återvinning'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'fordelning', titel: 'Miljögifterna fördelar sig mellan vatten och plast',
      block: [
        { typ: 'rubrik', text: 'Halten på plasten kan bli en miljon gånger högre' },
        { typ: 'text', text: 'I De sex principerna läste du att ett fettlösligt ämne fördelar sig mellan vatten och fett, så att halten i fettet blir mycket högre än i vattnet. Mellan havsvatten och opolär plast händer samma sak. Forskare har mätt PCB på små plastkulor som har flutit i havet och funnit halter som är upp till en miljon gånger högre än i vattnet omkring. Ju större ytan är i förhållande till mängden plast, desto snabbare tar plasten upp gifterna. Därför tar mikroplast upp gifter snabbare än större plastbitar.' },
        { typ: 'rubrik', text: 'Maten är ändå den största källan' },
        { typ: 'text', text: 'Det betyder inte automatiskt att det mesta av gifterna i ett djur kommer från plasten. Ett djur får i sig mycket mer föda än plast, och födan innehåller själv miljögifter som har samlats genom biomagnifikation. Beräkningar visar att plasten för de flesta djur bara är en liten del av vägen in. Plasten kan också gå åt andra hållet: en ren plastbit som äts kan ta upp gifter från djurets eget fett. Därför är forskare försiktiga med att säga hur stor roll mikroplasten spelar för gifterna. Tillsatserna i plasten, som finns där från början, kan vara ett större problem än gifterna som samlas från vattnet.' }
      ]
    },
    {
      id: 'kemisk', titel: 'Plast kan återvinnas till sina byggstenar',
      block: [
        { typ: 'rubrik', text: 'Mekanisk återvinning nöter på kedjorna' },
        { typ: 'text', text: 'I vanlig återvinning sorteras plasten, tvättas, smälts och formas till nya produkter. Det kallas mekanisk återvinning. Varje gång plasten smälts och formas kan en del av de långa kedjorna brytas, och plasten blir sämre. Plast av olika slag och plast med smuts eller tillsatser är svåra att återvinna på det sättet.' },
        { typ: 'rubrik', text: 'Kemisk återvinning bryter ner polymeren' },
        { typ: 'text', text: 'I *kemisk återvinning* bryts polymerkedjorna ner till mindre molekyler. Vissa plaster, som PET, kan delas upp i sina monomerer igen. Monomererna kan renas och bilda ny plast som är lika bra som ny, alltså motsatsen till den polymerisation du läste om i Organisk kemi. Plast kan också värmas utan syre, så att den sönderdelas till olja och gas. Det kallas pyrolys. Kemisk återvinning kräver mycket energi, och därför används den främst för plast som inte går att återvinna mekaniskt.' },
        // [BILD E4: ny h4-e4, mekanisk och kemisk återvinning som punkter under varandra: mekanisk (sortera, tvätta, smälta, forma), kemisk (bryta kedjorna, monomerer, ny plast) och pyrolys (olja och gas), jämförelse]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-e4.svg', bredd: 440, hojd: 306, beskrivning: 'Tre sätt att återvinna plast, under varandra. Mekanisk återvinning: sortera, tvätta, smälta och forma; kedjorna blir kortare. Kemisk återvinning: kedjorna bryts till monomerer som blir ny plast. Pyrolys: värme utan syre ger olja och gas, korta kolkedjor.', bildtext: 'Mekanisk återvinning gör kedjorna kortare. Kemisk återvinning går tillbaka till monomererna, och pyrolys ger olja och gas.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att miljögifter samlas på mikroplast enligt lika löser lika. Det stämmer. Fördjupningen visar hur stor skillnaden i halt kan bli, men också att plasten för de flesta djur är en liten väg för gifterna jämfört med maten. Den visar också att kunskapen om polymerer gör det möjligt att bryta ner plast till byggstenar som kan användas igen.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Opolära miljögifter fördelar sig mellan vatten och plast, och halten på plasten kan bli upp till en miljon gånger högre än i vattnet.',
          'För de flesta djur kommer ändå det mesta av gifterna via födan. Plastens egna tillsatser kan vara ett större problem.',
          'Mekanisk återvinning smälter och formar om plasten men nöter på kedjorna. Kemisk återvinning bryter ner polymeren till monomerer eller till olja och gas.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
