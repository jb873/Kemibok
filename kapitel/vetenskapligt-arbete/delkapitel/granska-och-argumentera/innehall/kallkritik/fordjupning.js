/* 📕 FÖRDJUPNING – ur doc/leveranser/vetenskapligt-arbete/Kap0-D3-A-Kallkritik-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Texter och bilder kan skapas av AI' },
        { typ: 'text', text: 'Allt fler texter och bilder på nätet är skapade med AI-verktyg. De kan vara till stor hjälp, men de gör också källkritiken svårare. Här ser vi hur de fem perspektiven från Standardtexten används när avsändaren är en AI.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'varför en AI-skapad text kan låta saklig men ändå innehålla fel',
          'hur man kontrollerar källhänvisningar i en AI-text',
          'hur man granskar en bild som kan vara skapad av AI'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'ai-text', titel: 'En AI-text kan låta säker och ändå vara fel',
      block: [
        { typ: 'rubrik', text: 'AI förutsäger ord, den kontrollerar inte fakta' },
        { typ: 'text', text: 'Ett AI-verktyg som skriver text har tränats på mycket stora mängder text och skriver ord som brukar följa på varandra. Det gör att texten ofta låter saklig och säker, men verktyget kontrollerar inte alltid om det som står stämmer. En AI-text om tvättbollen kan därför innehålla procentsatser som ingen har mätt, och till och med källhänvisningar till artiklar som inte finns. Att en text är välskriven säger alltså ingenting om att den är sann.' },
        { typ: 'rubrik', text: 'Källhänvisningarna måste kontrolleras' },
        { typ: 'text', text: 'Det första man gör med en AI-text är att leta upp källorna den hänvisar till och se om de finns och om de säger det som påstås. Sedan jämför man med oberoende källor, precis som i Standardtexten. Avsändaren är också svår att bedöma: det är den person eller sida som publicerat texten som ansvarar för den, och det är den man granskar. Verktyg som påstår att de kan avslöja om en text är skriven av AI är inte pålitliga, så man kan inte lita på dem i stället för att granska innehållet.' },
        // [BILD A4: ny v3-a4, tre kontroller av en AI-text som punkter under varandra: finns källorna – säger de det som påstås – stöder oberoende källor uppgiften, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/v3-a4.svg', bredd: 440, hojd: 152, beskrivning: 'Tre kontroller under varandra. Finns källorna: leta upp artiklarna som texten hänvisar till. Säger källorna det som påstås: läs vad källan själv skriver. Stöder oberoende källor uppgiften: jämför med andra undersökningar.', bildtext: 'En AI-text kan låta säker och ändå vara fel. Kontrollera källorna och jämför med oberoende källor.' }
      ]
    },
    {
      id: 'ai-bild', titel: 'En AI-bild kan se ut som ett foto',
      block: [
        { typ: 'rubrik', text: 'Bilder kan visa något som aldrig hänt' },
        { typ: 'text', text: 'AI-verktyg kan skapa bilder som ser ut som foton, till exempel av en tvättboll som gör en mycket smutsig tröja vit. En sådan bild är inget belägg alls, eftersom ingen tvätt har gjorts. Ibland finns små fel i bilden, som konstiga händer, text som inte går att läsa eller skuggor som går åt olika håll, men sådana fel blir allt ovanligare och går inte att lita på.' },
        { typ: 'rubrik', text: 'Samma granskning gäller för bilder' },
        { typ: 'text', text: 'Omvänd bildsökning kan visa om en bild har funnits tidigare och i vilket sammanhang. Om en bild bara finns på den sida som vill sälja något, och ingen oberoende källa visar samma sak, har den lite värde som belägg. Frågan är alltså inte bara om bilden är äkta, utan om den visar något som har undersökts.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att man granskar avsändare, syfte, källhänvisningar, tidpunkt och oberoende källor. Det gäller också för AI-skapade texter och bilder. Skillnaden är att det blir ännu viktigare att kontrollera källhänvisningarna och jämföra med oberoende källor, eftersom texten och bilden kan se trovärdiga ut utan att bygga på något.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En AI-text kan låta saklig men innehålla fel och källhänvisningar som inte finns.',
          'Källorna i en AI-text kontrolleras: finns de, och säger de det som påstås.',
          'En AI-skapad bild är inget belägg, och omvänd bildsökning och oberoende källor hjälper till att granska den.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
