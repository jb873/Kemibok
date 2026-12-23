/* 📗 ENKEL – ur doc/leveranser/vetenskapligt-arbete/Kap0-D2-B-En-planering-som-gar-att-lita-pa-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En rättvis jämförelse kräver en noggrann planering' },
        { typ: 'text', text: 'Tänk dig två elever som testar brustabletter. Den ena har ett stort glas med kallt vatten. Den andra har ett litet glas med varmt vatten. Nu vet ingen om det är temperaturen eller mängden vatten som gör skillnaden. Försöket säger ingenting. Därför behöver man planera.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur man gör en rättvis jämförelse genom att ändra en sak i taget',
          'skillnaden mellan oberoende, beroende och kontrollerade variabler',
          'hur man skriver en metod som andra kan upprepa',
          'hur man bedömer risker innan en undersökning börjar'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'variabler', titel: 'En rättvis undersökning ändrar en sak i taget',
      block: [
        { typ: 'rubrik', text: 'Tre sorters variabler' },
        { typ: 'text', text: 'En *variabel* är något som kan ändras i ett försök. Det finns tre sorter:' },
        { typ: 'punkter', punkter: [
          'Den *oberoende variabeln|oberoende variabel* är det du ändrar. I försöket är det vattnets temperatur.',
          'Den *beroende variabeln|beroende variabel* är det du mäter. Här är det tiden tills tabletten har löst sig.',
          'De *kontrollerade variablerna|kontrollerad variabel* är allt du håller lika. Här är det tablettsorten, vattenmängden, glasen och att du inte rör om.'
        ] },
        // [BILD B1: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/v2-b1.svg', bredd: 440, hojd: 152, beskrivning: 'Tre sorters variabler under varandra. Oberoende variabel: vattnets temperatur. Beroende variabel: tiden tills tabletten har löst sig. Kontrollerade variabler: vattenmängd, tablettsort, glas och omrörning.', bildtext: 'En sak ändrar du, en sak mäter du och resten håller du lika.' },
        { typ: 'rubrik', text: 'Bara en sak får ändras' },
        { typ: 'text', text: 'Om du ändrar två saker samtidigt, till exempel både temperaturen och mängden vatten, vet du inte vilken av dem som gjorde skillnaden. Därför ändrar du bara temperaturen. Allt annat är likadant. Då blir jämförelsen rättvis.' }
      ]
    },
    {
      id: 'metod', titel: 'Metoden ska kunna upprepas av någon annan',
      block: [
        { typ: 'rubrik', text: 'Skriv vad du behöver och hur mycket' },
        { typ: 'text', text: 'En *materiallista* är en lista över allt du behöver. Skriv också hur mycket. Till försöket behövs sex brustabletter av samma sort, 1,2 liter vatten, två likadana glas, ett mätglas, en termometer, ett tidtagarur och skyddsglasögon. Mät vattnet i ett mätglas, inte i en bägare. Mätglaset är smalare och har fler streck, så det blir noggrannare. Håll ögonen i samma höjd som vattenytan när du läser av.' },
        // [BILD B2: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/v2-b2.svg', bredd: 440, hojd: 240, beskrivning: 'En bred bägare med grov skala och ett smalt mätglas med tät skala, båda med 200 milliliter vatten. En förstoring av mätglaset visar vattenytan, som buktar lite nedåt i mitten, och ett öga i samma höjd som ytan.', bildtext: 'Mätglaset mäter noggrannare än bägaren. Titta på vattenytan rakt från sidan.' },
        { typ: 'rubrik', text: 'Skriv metoden i steg' },
        { typ: 'text', text: '*Metoden|metod* beskriver hur du gör. Den ska vara så tydlig att en kompis kan göra likadant. Så här kan den se ut:' },
        { typ: 'numrerad', punkter: [
          'Mät upp 200 ml kallt vatten (omkring 10 °C) och 200 ml varmt vatten (omkring 50 °C). Häll det i var sitt glas.',
          'Mät temperaturen och skriv upp den.',
          'Lägg i tabletten och starta klockan samtidigt. Rör inte om.',
          'Stoppa klockan när tabletten inte syns och det har slutat bubbla. Skriv upp tiden.',
          'Gör likadant med det andra glaset.',
          'Gör om allt tre gånger för varje temperatur, med nytt vatten och nya tabletter.'
        ] },
        { typ: 'text', text: 'Bestäm i förväg när tabletten räknas som ”löst”. Annars stoppar olika personer klockan vid olika tillfällen. Gör flera försök, för ett enda försök kan bli fel av en slump.' }
      ]
    },
    {
      id: 'sakerhet', titel: 'Säkerheten planeras innan undersökningen börjar',
      block: [
        { typ: 'rubrik', text: 'Tänk på riskerna först' },
        { typ: 'text', text: 'En *riskbedömning* betyder att du tänker igenom vad som kan gå fel innan du börjar. I det här försöket kan varmt vatten bränna huden, och ett glas kan gå sönder. Ställ glasen stadigt och var försiktig med det varma vattnet. Ha alltid skyddsglasögon i labbsalen.' },
        { typ: 'rubrik', text: 'Faropiktogram varnar' },
        { typ: 'text', text: 'En *kemikalie* är alla ämnen och blandningar, också de som finns hemma. På farliga produkter sitter *faropiktogram*. Det är symboler som visar hur produkten är farlig. Det finns nio olika. De kan visa att något brinner lätt, fräter eller är giftigt. Diskmedel och tändvätska kan ha faropiktogram.' },
        { typ: 'text', text: 'Häll aldrig kemikalier i vasken om inte läraren säger att det går bra.' },
        // [BILD B3: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/v2-b3.svg', bredd: 440, hojd: 370, beskrivning: 'De nio faropiktogrammen, röda romber med svarta symboler: explosivt, brandfarligt, oxiderande, gas under tryck, frätande, akut giftigt, skadligt eller irriterande, allvarlig hälsofara och miljöfarligt.', bildtext: 'Symbolerna varnar för olika faror.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: ändra bara en sak, håll allt annat lika, skriv bestämda mängder och gör flera försök.' },
        { typ: 'text', text: 'Det är så en bra planering ser ut på nationella prov.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Du ändrar den oberoende variabeln, mäter den beroende och håller de kontrollerade lika.',
          'Materiallistan visar vad som behövs och hur mycket.',
          'Metoden skrivs i steg så att någon annan kan göra likadant.',
          'Flera försök och noggranna mätningar ger ett säkrare resultat.',
          'Tänk på riskerna och läs faropiktogrammen innan du börjar.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
