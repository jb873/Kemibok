/* 📗 ENKEL – ur doc/leveranser/vetenskapligt-arbete/Kap0-D1-B-Naturvetenskap-och-pseudovetenskap-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Allt som låter vetenskapligt är inte vetenskap' },
        { typ: 'text', text: 'En person går över en äng med en klyka av en gren i händerna. Plötsligt pekar klykan ner mot marken. Personen säger att det finns vatten där. Det enda sättet att veta om det stämmer är att pröva hur ofta det blir rätt.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad som kännetecknar ett naturvetenskapligt arbetssätt',
          'hur man känner igen pseudovetenskap',
          'hur ett påstående kan prövas genom ett rättvist experiment',
          'varför enskilda människors berättelser inte räcker som belägg'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'kannetecken', titel: 'Naturvetenskapliga förklaringar går att pröva',
      block: [
        { typ: 'rubrik', text: 'Det måste gå att se om förklaringen är fel' },
        { typ: 'text', text: 'En naturvetenskaplig förklaring måste gå att pröva. Det ska finnas ett resultat som visar att den är fel, om den är fel. Van Helmonts hypotes om pilträdet gick att pröva. Han kunde väga jorden, och då såg han att jorden inte hade minskat. Om en förklaring passar vad som än händer, går den inte att pröva.' },
        { typ: 'rubrik', text: 'Andra ska kunna göra om försöket' },
        { typ: 'text', text: 'Forskare skriver ner noga hur de har gjort. Då kan andra göra samma försök. Det kallas *upprepbarhet*. Om andra får samma resultat blir det lättare att lita på. Andra forskare granskar också arbetet innan det publiceras. Forskarna ändrar uppfattning när nya resultat visar något annat. Det räcker inte att någon tycker annorlunda.' },
        // [BILD B1: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/v1-b1.svg', bredd: 440, hojd: 236, beskrivning: 'Två laboratorier bredvid varandra. I båda står en forskare vid en våg med en likadan bägare. Vågen visar 12,4 gram i det ena laboratoriet och 12,3 gram i det andra.', bildtext: 'Två forskare gör samma sak på olika ställen. De får nästan samma resultat.' }
      ]
    },
    {
      id: 'pseudovetenskap', titel: 'Pseudovetenskap ger sken av att vara vetenskap',
      block: [
        { typ: 'rubrik', text: 'Det låter vetenskapligt men är det inte' },
        { typ: 'text', text: '*Pseudovetenskap* låter som vetenskap men går inte att pröva, eller håller inte när man prövar. ”Pseudo” betyder falsk. Så här kan man känna igen den:' },
        { typ: 'punkter', punkter: [
          'Man berättar om enstaka personer som det har fungerat för.',
          'Man pratar inte om alla gånger det inte fungerade.',
          'Man säger att det bara fungerar om man tror på det.'
        ] },
        { typ: 'text', text: 'Det sista gör att förklaringen aldrig kan visas vara fel. Om det inte fungerar säger man bara att personen inte trodde tillräckligt.' },
        // [BILD B2: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/v1-b2.svg', bredd: 440, hojd: 250, beskrivning: 'Två listor under varandra. Naturvetenskap: går att pröva, bygger på undersökningar, upprepas och granskas, ändras efter nya belägg. Pseudovetenskap: går inte att motsäga, bygger på enskilda berättelser, misslyckanden förklaras bort, kräver att man tror på det.', bildtext: 'Naturvetenskap går att pröva. Pseudovetenskap går inte att pröva.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: en vetenskaplig förklaring kan prövas och visas vara fel, men pseudovetenskap är byggd så att den aldrig kan visas vara fel.' },
        { typ: 'rubrik', text: 'Exempel på pseudovetenskap' },
        { typ: 'text', text: 'En *slagruta* är en klyka av en gren som sägs peka ner när man går över vatten under marken. Vissa säger också att slagrutan hittar ”strålning” i marken som gör en sjuk. Men när man har prövat det noga har det inte fungerat. *Astrologi* är tron att stjärnorna när man föddes bestämmer hur man är. Reklam kan också låta vetenskaplig. ”Kemikaliefri” betyder ingenting, för allt runt omkring oss är gjort av kemiska ämnen. Alkemin räknas inte som pseudovetenskap. Alkemisterna var några av de första som prövade på ett ordnat sätt.' }
      ]
    },
    {
      id: 'provning', titel: 'Ett rättvist experiment skiljer en fungerande metod från slumpen',
      block: [
        { typ: 'rubrik', text: 'Ett test med gömda rör' },
        { typ: 'text', text: 'Så kan man pröva en slagruta:' },
        { typ: 'numrerad', punkter: [
          'Man gräver ner flera rör. Bara några har vatten i sig.',
          'Personen med slagrutan får inte veta vilka rör som har vatten.',
          'Inte heller den som leder försöket vet det. Då kan hen inte råka visa svaret.',
          'Personen går över rören och säger var vattnet finns.'
        ] },
        { typ: 'text', text: 'När den som testas inte vet svaret kallas det ett *blindtest*.' },
        // [BILD B3: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/v1-b3.svg', bredd: 440, hojd: 262, beskrivning: 'Marken i genomskärning med tio rör i rad. Fem av rören är fyllda med vatten och fem är tomma. Ovanför går en person med en slagruta.', bildtext: 'Några rör har vatten och några är tomma. Kan slagrutan visa vilka?' },
        { typ: 'rubrik', text: 'Jämför med att gissa' },
        { typ: 'text', text: 'Man gör testet många gånger. Sedan jämför man med hur många rätt man skulle få om man bara gissade. Sådana test har gjorts, och slagrutan gav inte fler rätt än gissningar. Tänk likadant när någon säger att något fungerar. Fråga efter undersökningar, inte bara efter en berättelse om någon som det fungerade för.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En naturvetenskaplig förklaring måste kunna visas vara fel.',
          'Andra forskare ska kunna kontrollera och göra om försöket.',
          'Pseudovetenskap låter vetenskaplig men går inte att pröva.',
          'I ett blindtest vet den som testas inte svaret.',
          'Undersökningar är bättre belägg än enstaka berättelser.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
