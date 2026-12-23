/* 📘 STANDARD – ur doc/leveranser/vetenskapligt-arbete/Kap0-D2-B-En-planering-som-gar-att-lita-pa-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En rättvis jämförelse kräver en noggrann planering' },
        { typ: 'text', text: 'Två elever undersöker hur snabbt en brustablett löses i kallt och i varmt vatten. Den ena använder ett stort glas med kallt vatten och den andra ett litet glas med varmt vatten. Om tiderna skiljer sig åt går det inte att avgöra om skillnaden beror på temperaturen eller på mängden vatten.' },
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
        { typ: 'rubrik', text: 'Det finns tre sorters variabler' },
        { typ: 'text', text: 'När frågeställningen och hypotesen är formulerade är nästa steg att planera undersökningen. Då behöver man bestämma vad som ska ändras, vad som ska mätas och vad som ska hållas lika. En *variabel* är något som kan ändras eller variera i en undersökning, och variablerna delas in i tre grupper efter vilken roll de har. Den *oberoende variabeln|oberoende variabel* är det man själv ändrar för att se vilken påverkan det har, i försöket med brustabletten vattnets temperatur. Den *beroende variabeln|beroende variabel* är det man mäter för att se om förändringen har någon effekt, här tiden tills brustabletten har löst sig. De *kontrollerade variablerna|kontrollerad variabel* är allt annat som kan påverka resultatet och som därför ska hållas lika i alla försök.' },
        // [BILD B1: ny v2-b1, de tre sorternas variabler som punkter under varandra utan pilar: oberoende variabel – vattnets temperatur; beroende variabel – tiden tills tabletten har löst sig; kontrollerade variabler – vattenmängd, tablettsort, glas och omrörning, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/v2-b1.svg', bredd: 440, hojd: 152, beskrivning: 'Tre sorters variabler under varandra. Oberoende variabel: vattnets temperatur. Beroende variabel: tiden tills tabletten har löst sig. Kontrollerade variabler: vattenmängd, tablettsort, glas och omrörning.', bildtext: 'Den oberoende variabeln ändrar du, den beroende variabeln mäter du och de kontrollerade variablerna håller du lika.' },
        { typ: 'rubrik', text: 'Allt annat som kan påverka resultatet hålls lika' },
        { typ: 'text', text: 'I brustablettförsöket ska tabletterna vara av samma sort, glasen av samma storlek och form, och det ska vara lika mycket vatten i varje glas. Även omrörning kan påverka hur snabbt tabletten löses, och därför rör man inte om i något av glasen. Om både temperaturen och vattenmängden ändrades samtidigt skulle det inte gå att avgöra vilken av förändringarna som orsakade en skillnad. Genom att bara ändra den oberoende variabeln blir jämförelsen rättvis.' }
      ]
    },
    {
      id: 'metod', titel: 'Metoden ska kunna upprepas av någon annan',
      block: [
        { typ: 'rubrik', text: 'Material och mängder behöver anges tydligt' },
        { typ: 'text', text: 'En *materiallista* räknar upp all utrustning och alla ämnen som behövs för undersökningen, och hur mycket som behövs av varje ämne. Till brustablettförsöket behövs sex brustabletter av samma sort, 1,2 liter vatten (200 ml per försök), två likadana glas, ett mätglas, en termometer, ett tidtagarur och skyddsglasögon. Mätredskapen väljs efter hur noggrann mätningen behöver vara. En bägare har ofta en ganska grov skala, medan ett mätglas är smalare och har tätare markeringar, vilket gör det möjligt att mäta volymen noggrannare. Vid avläsningen ska ögonen vara i samma höjd som vätskeytan.' },
        // [BILD B2: ny v2-b2, en bägare och ett mätglas med samma volym vatten, och en förstoring som visar hur vattenytan läses av med ögonen i samma höjd, jämförelse]
        { typ: 'figur', namn: 'bild', bild: 'img/v2-b2.svg', bredd: 440, hojd: 240, beskrivning: 'En bred bägare med grov skala och ett smalt mätglas med tät skala, båda med 200 milliliter vatten. En förstoring av mätglaset visar vattenytan, som buktar lite nedåt i mitten, och ett öga i samma höjd som ytan.', bildtext: 'Mätglaset har tätare skala än bägaren och mäter volymen noggrannare. Läs av med ögonen i samma höjd som vätskeytan.' },
        { typ: 'rubrik', text: 'En tydlig metod beskriver försöket steg för steg' },
        { typ: 'text', text: 'Undersökningens *metod* beskriver hur försöket ska genomföras. Beskrivningen ska vara så tydlig att någon annan kan följa den och få ett resultat som går att jämföra med det första.' },
        { typ: 'text', text: 'En planering för brustablettförsöket kan se ut så här:' },
        { typ: 'numrerad', punkter: [
          'Mät upp 200 ml kallt vatten (omkring 10 °C) och 200 ml varmt vatten (omkring 50 °C) med mätglaset och häll vattnet i var sitt glas.',
          'Mät temperaturen i det första glaset med termometern och anteckna den.',
          'Lägg i en brustablett och starta tidtagaruret samtidigt. Rör inte om.',
          'Stoppa tidtagaruret när tabletten inte längre syns och det har slutat bubbla. Anteckna tiden.',
          'Gör försöket på samma sätt med det andra glaset.',
          'Upprepa försöket med nytt vatten och nya tabletter så att varje temperatur undersöks tre gånger. Kontrollera temperaturen före varje försök.'
        ] },
        { typ: 'text', text: 'Redan i planeringen bestäms vilket ögonblick som räknas som att tabletten är ”löst”, annars kan olika personer stoppa tidtagaruret vid olika tillfällen. Ett enstaka försök kan dessutom påverkas av slumpen, och genom att upprepa försöket flera gånger får man ett säkrare underlag.' }
      ]
    },
    {
      id: 'sakerhet', titel: 'Säkerheten planeras innan undersökningen börjar',
      block: [
        { typ: 'rubrik', text: 'En riskbedömning visar hur olyckor kan förebyggas' },
        { typ: 'text', text: 'En *riskbedömning* innebär att man i förväg tar reda på vilka risker som finns och hur man kan skydda sig mot dem. I brustablettförsöket är riskerna små, men varmt vatten kan orsaka skållskador, och glas som går sönder kan ge skärsår. Därför ska glasen stå stadigt på arbetsbänken och det varma vattnet hanteras försiktigt. I labbsalen används alltid skyddsglasögon vid laborationer.' },
        { typ: 'rubrik', text: 'Faropiktogram visar vilka faror som finns' },
        { typ: 'text', text: 'Ordet *kemikalie* används om alla kemiska ämnen och blandningar, och kemikalier finns alltså också i hemmet, till exempel i köket och badrummet. På förpackningar till farliga kemikalier finns *faropiktogram*, symboler som visar vilka faror en produkt har. Det finns nio olika faropiktogram, och de kan till exempel visa att ett ämne är brandfarligt, frätande eller giftigt. Även vanliga hushållsprodukter som diskmedel och tändvätska kan ha sådana symboler. Kemikalier får inte hällas i vasken utan att läraren har sagt att det går bra, och brandfarliga vätskor samlas in i särskilda behållare.' },
        // [BILD B3: ny v2-b3, de nio faropiktogrammen med sina betydelser och exempel på hur symbolerna sitter på förpackningar till hushållsprodukter, översikt]
        { typ: 'figur', namn: 'bild', bild: 'img/v2-b3.svg', bredd: 440, hojd: 370, beskrivning: 'De nio faropiktogrammen, röda romber med svarta symboler: explosivt, brandfarligt, oxiderande, gas under tryck, frätande, akut giftigt, skadligt eller irriterande, allvarlig hälsofara och miljöfarligt.', bildtext: 'De nio faropiktogrammen visar vilka faror en produkt har.' },
        { typ: 'text', text: 'På nationella prov i kemi finns uppgifter där eleven ska skriva en planering. En bra planering anger bestämda mängder, ändrar en sak i taget, håller resten lika, innehåller flera försök och beskriver tydligt hur mätningen ska göras.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Den oberoende variabeln ändras, den beroende variabeln mäts och de kontrollerade variablerna hålls lika.',
          'Materiallistan anger vilken utrustning och vilka mängder som behövs.',
          'Metoden ska vara så tydlig att någon annan kan upprepa undersökningen.',
          'Noggranna mätningar och upprepade försök gör undersökningen säkrare.',
          'En riskbedömning och kunskap om faropiktogram hjälper till att förebygga olyckor.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
