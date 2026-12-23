/* 📘 STANDARD – ur doc/leveranser/vetenskapligt-arbete/Kap0-D1-B-Naturvetenskap-och-pseudovetenskap-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Allt som låter vetenskapligt är inte vetenskap' },
        { typ: 'text', text: 'En människa går över en äng med en träklyka i händerna. Plötsligt böjer sig klykan ner mot marken, och personen säger att det finns vatten där nere. För att avgöra om metoden fungerar behöver man undersöka hur ofta den ger rätt resultat.' },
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
        { typ: 'rubrik', text: 'En förklaring måste kunna visa sig vara fel' },
        { typ: 'text', text: 'En grundregel inom naturvetenskapen är att en förklaring ska gå att pröva. Det måste alltså finnas något resultat som skulle kunna motsäga den. I förra texten läste du om van Helmonts försök med pilträdet. Hypotesen att trädet byggde upp sin massa av jord gick att pröva, eftersom det gick att mäta hur mycket jordens massa förändrades, och när resultatet motsade hypotesen behövdes en annan förklaring. Om en förklaring däremot passar lika bra vilket resultat ett experiment än ger, går det inte att avgöra om den stämmer.' },
        { typ: 'rubrik', text: 'Andra forskare ska kunna upprepa undersökningen' },
        { typ: 'text', text: 'En forskare måste beskriva sin undersökning så noggrant att andra kan göra den på samma sätt. Det kallas *upprepbarhet*, och om flera forskare får liknande resultat ökar trovärdigheten. Innan en undersökning publiceras i en vetenskaplig tidskrift granskas den vanligtvis av andra forskare, som bland annat bedömer om undersökningen är tillförlitlig och om resultaten stöder slutsatserna. En vetenskaplig förklaring kan behöva ändras när nya undersökningar ger resultat som motsäger den. Det är alltså nya belägg som gör att forskarna ändrar uppfattning. Att någon har en annan åsikt räcker inte.' },
        // [BILD B1: ny v1-b1, två forskare i olika laboratorier gör samma undersökning med likadan utrustning och jämför sina mätresultat, jämförelse]
        { typ: 'figur', namn: 'bild', bild: 'img/v1-b1.svg', bredd: 440, hojd: 236, beskrivning: 'Två laboratorier bredvid varandra. I båda står en forskare vid en våg med en likadan bägare. Vågen visar 12,4 gram i det ena laboratoriet och 12,3 gram i det andra.', bildtext: 'När två forskare gör samma undersökning på var sitt ställe och får liknande resultat blir resultatet mer trovärdigt.' }
      ]
    },
    {
      id: 'pseudovetenskap', titel: 'Pseudovetenskap ger sken av att vara vetenskap',
      block: [
        { typ: 'rubrik', text: 'Vetenskapliga ord kan användas utan vetenskapliga belägg' },
        { typ: 'text', text: '*Pseudovetenskap* är påståenden och förklaringar som ger sken av att vara vetenskapliga, men som inte går att pröva eller som saknar stöd när de prövas noggrant. Ordet ”pseudo” betyder falsk eller skenbar. Ett vanligt kännetecken är att man hänvisar till enskilda människors berättelser i stället för till ordnade undersökningar. De tillfällen då en metod verkar fungera lyfts fram, medan misslyckandena förklaras bort. Ibland påstår man också att en metod bara fungerar om den som använder den ”tror på” den. Då kan varje misslyckande förklaras med att personen inte trodde tillräckligt, och på så sätt blir det omöjligt att motsäga förklaringen.' },
        // [BILD B2: ny v1-b2, kännetecken på naturvetenskap och på pseudovetenskap som två listor under varandra: går att pröva – går inte att motsäga; undersökningar – enskilda berättelser; upprepas och granskas – misslyckanden förklaras bort; ändras efter nya belägg – kräver att man tror på det, jämförelse]
        { typ: 'figur', namn: 'bild', bild: 'img/v1-b2.svg', bredd: 440, hojd: 250, beskrivning: 'Två listor under varandra. Naturvetenskap: går att pröva, bygger på undersökningar, upprepas och granskas, ändras efter nya belägg. Pseudovetenskap: går inte att motsäga, bygger på enskilda berättelser, misslyckanden förklaras bort, kräver att man tror på det.', bildtext: 'Naturvetenskap går att pröva och ändras efter nya belägg. Pseudovetenskap går inte att motsäga.' },
        { typ: 'rubrik', text: 'Pseudovetenskap finns både i gamla föreställningar och i reklam' },
        { typ: 'text', text: 'En *slagruta* är oftast en klyka av en trädgren som sägs böja sig neråt när den som håller i den går över vatten under marken. Slagrutor har också använts för att leta efter så kallad ”jordstrålning” och ”currylinjer”, som påstås kunna orsaka sjukdomar, men noggranna undersökningar har inte gett stöd åt de påståendena. Ett annat exempel är *astrologi*, föreställningen att stjärnornas och planeternas lägen när en människa föds avgör hennes personlighet.' },
        { typ: 'text', text: 'Även i reklam förekommer uttryck som ”detoxa kroppen” och ”kemikaliefri”. Utan en förklaring av vilka ämnen som ska tas bort är det svårt att pröva det första påståendet, och det andra saknar kemisk mening, eftersom allt material omkring oss består av kemiska ämnen. Alkemin räknas däremot inte som pseudovetenskap. Den växte fram innan den moderna naturvetenskapen fanns och bidrog med metoder och redskap som fortfarande används.' }
      ]
    },
    {
      id: 'provning', titel: 'Ett rättvist experiment skiljer en fungerande metod från slumpen',
      block: [
        { typ: 'rubrik', text: 'Slagrutan kan prövas med dolda vattenrör' },
        { typ: 'text', text: 'För att undersöka om en slagruta fungerar kan man gräva ner flera vattenrör bredvid varandra. Bara några av rören innehåller vatten, och den som använder slagrutan ska försöka avgöra vilka. Försöket är *blint|blindtest* när den som testas inte känner till svaret i förväg. Om inte heller försöksledaren känner till svaret minskar dessutom risken för att blickar, rörelser eller andra omedvetna signaler påverkar resultatet.' },
        // [BILD B3: ny v1-b3, marken i genomskärning med nedgrävda vattenrör där några innehåller vatten och andra är tomma, och ovanför en person med en slagruta, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/v1-b3.svg', bredd: 440, hojd: 262, beskrivning: 'Marken i genomskärning med tio rör i rad. Fem av rören är fyllda med vatten och fem är tomma. Ovanför går en person med en slagruta.', bildtext: 'Bara några av rören har vatten. Den som håller slagrutan ska avgöra vilka, utan att veta svaret i förväg.' },
        { typ: 'rubrik', text: 'Resultatet jämförs med vad slumpen kan ge' },
        { typ: 'text', text: 'Den som använder slagrutan får göra försöket många gånger, och mellan försöken ändras det slumpmässigt vilka rör som innehåller vatten. Sedan jämförs antalet rätt med det resultat man kan vänta sig om någon bara gissar. Sådana kontrollerade försök har gjorts, utan att slagrutegångarna som grupp har lyckats bättre än slumpen. Resultaten ger därför inget stöd för att slagrutan kan upptäcka vatten. Samma sätt att tänka är användbart i vardagen. När någon påstår att en produkt eller metod fungerar behöver man fråga efter undersökningar och belägg, eftersom en berättelse om ett lyckat resultat inte säger något om hur många gånger metoden har misslyckats.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En naturvetenskaplig förklaring måste kunna prövas och motsägas av resultat.',
          'Vetenskapliga undersökningar ska kunna granskas och upprepas av andra.',
          'Pseudovetenskap ger sken av att vara vetenskap utan att uppfylla vetenskapens krav.',
          'Ett blindtest minskar risken för att förväntningar påverkar resultatet.',
          'Ordnade undersökningar ger bättre underlag för slutsatser än enskilda berättelser.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
