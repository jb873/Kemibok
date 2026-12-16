/* 📕 FÖRDJUPNING – ur doc/leveranser/rena-amnen-och-blandningar/Kap1-D7-C-Suspension-och-emulsion-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Mellan lösning och suspension finns kolloider' },
        { typ: 'text', text: 'Standardtexten skiljer på lösningar, där enskilda molekyler är utspridda, och suspensioner och emulsioner, där korn och droppar är så stora att de sjunker eller flyter upp. Men det finns blandningar däremellan. Här ser vi vad de kallas, hur man känner igen dem med en ficklampa och varför mjölken i affären inte får något gräddlager.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad en *kolloid* är, och exempel på kolloider i vardagen',
          'hur *Tyndalleffekten* skiljer en kolloid från en lösning',
          'vad *homogenisering* är, och varför mjölk är vit'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'kolloider', titel: 'En kolloid har partiklar som inte sjunker',
      block: [
        { typ: 'rubrik', text: 'Partiklarna är små men inte så små som molekyler' },
        { typ: 'text', text: 'I en *kolloid* är partiklarna eller dropparna så små att de inte sjunker till botten eller flyter upp, men mycket större än enskilda molekyler. De är för små för att synas i ett vanligt mikroskop, men stora nog att sprida ljus. Därför ser många kolloider grumliga eller vita ut, trots att de inte skiljer sig om de får stå.' },
        { typ: 'text', text: 'Kolloider finns överallt. Dimma och moln är små vattendroppar i luft. Rök är små fasta partiklar i luft. Skum, som vispad grädde, är gasbubblor i en vätska. Gelé är en vätska som hålls fast i ett nät av långa molekyler. Mjölk är både en emulsion och en kolloid, eftersom den innehåller både fettdroppar och mycket små proteinkorn.' }
      ]
    },
    {
      id: 'tyndall', titel: 'Tyndalleffekten avslöjar en kolloid',
      block: [
        { typ: 'rubrik', text: 'Ljusstrålen syns i en kolloid men inte i en lösning' },
        { typ: 'text', text: 'Om man lyser med en ficklampa genom ett glas saltvatten syns ingen ljusstråle i vattnet. Saltets joner är för små för att sprida ljuset. Om man i stället häller några droppar mjölk i vattnet syns strålen tydligt, som en ljus stång genom glaset. Mjölkens partiklar sprider ljuset åt sidorna. Det kallas *Tyndalleffekten*.' },
        { typ: 'text', text: 'Samma sak syns när solstrålar faller in genom en skog en dimmig morgon, eller när en strålkastare lyser genom dimma. Dropparna i dimman sprider ljuset, och strålen syns. Tyndalleffekten är ett enkelt sätt att skilja en kolloid från en äkta lösning.' }
      ]
    },
    {
      id: 'homogenisering', titel: 'Mjölken homogeniseras',
      block: [
        { typ: 'rubrik', text: 'Mindre fettdroppar flyter inte upp' },
        { typ: 'text', text: 'Mjölk direkt från kon har ganska stora fettdroppar. Om den får stå flyter fettet upp och bildar ett lager grädde överst, eftersom fett har lägre densitet än vatten. På mejeriet pressas mjölken med högt tryck genom mycket smala öppningar. Fettdropparna slås då sönder till så små droppar att de inte längre flyter upp. Det kallas *homogenisering*. Mjölken blir jämn hela vägen.' },
        { typ: 'rubrik', text: 'Mjölken är vit av både fett och protein' },
        { typ: 'text', text: 'Mjölkens fettdroppar och proteinkorn sprider ljuset, och därför ser mjölken vit ut. Det är inte bara fettet. Även skummjölk, som nästan inte innehåller något fett, är vit, eftersom proteinkornen finns kvar.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten delar in blandningarna i lösningar, suspensioner och emulsioner. Det stämmer. Fördjupningen visar att det finns kolloider däremellan, där partiklarna är små nog att stanna kvar men stora nog att sprida ljus.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'I en kolloid är partiklarna så små att de inte sjunker eller flyter upp, men stora nog att sprida ljus. Dimma, rök, skum, gelé och mjölk är kolloider.',
          'Tyndalleffekten: en ljusstråle syns i en kolloid men inte i en äkta lösning.',
          'Vid homogenisering slås mjölkens fettdroppar sönder så att grädden inte flyter upp. Mjölken är vit av både fett och protein.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
