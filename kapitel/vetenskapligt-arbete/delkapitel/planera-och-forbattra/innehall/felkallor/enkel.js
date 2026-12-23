/* 📗 ENKEL – ur doc/leveranser/vetenskapligt-arbete/Kap0-D2-D-Felkallor-och-forbattringar-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Även en noggrann undersökning kan förbättras' },
        { typ: 'text', text: 'Försöket gav 98 sekunder i kallt vatten och 38 sekunder i varmt. Det är en stor skillnad. Men inget försök blir perfekt. Nu ska du leta efter det som kan ha påverkat tiderna, och fundera på hur försöket kan bli bättre.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur man upptäcker och beskriver felkällor',
          'hur felkällor kan påverka resultatet',
          'hur man föreslår och motiverar förbättringar av en undersökning',
          'hur man bedömer om ett resultat är tillförlitligt'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'felkallor', titel: 'Felkällor kan påverka resultatet',
      block: [
        { typ: 'rubrik', text: 'Tre felkällor i försöket' },
        { typ: 'text', text: 'En *felkälla* är något som kan ha påverkat resultatet utan att du ville det. I brustablettförsöket finns till exempel de här:' },
        { typ: 'punkter', punkter: [
          'Det varma vattnet svalnar medan du håller på. Då är det inte 50 °C hela tiden.',
          'Det är svårt att se precis när tabletten är borta. Två personer kan stoppa klockan vid olika tillfällen.',
          'Tabletter som legat framme kan ha tagit upp fukt från luften. Då kan de ha börjat reagera innan försöket.'
        ] },
        // [BILD D1: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/v2-d1.svg', bredd: 440, hojd: 260, beskrivning: 'Tre felkällor under varandra, var och en med en liten bild. Ett glas med en termometer: vattnet svalnar. Ett glas med några bubblor kvar: svårt att se när tabletten är löst. Tabletter bredvid sitt rör: de har tagit upp fukt.', bildtext: 'Det här kan göra att resultatet blir lite fel.' },
        { typ: 'rubrik', text: 'Säg vad som blev fel och hur det påverkade' },
        { typ: 'text', text: '”Vi mätte nog inte så noga” säger ingenting. Skriv i stället vad som hände och vad det gjorde med resultatet: ”Vattnet svalnade. Då gick det lite långsammare, så tiden blev lite för lång.” En felkälla är inte samma sak som ett misstag. Att läsa fel på termometern är ett misstag. Att vattnet svalnar händer även om du gör allt rätt.' }
      ]
    },
    {
      id: 'forbattring', titel: 'En förbättring ska minska en bestämd felkälla',
      block: [
        { typ: 'rubrik', text: 'Fyra led i en förbättring' },
        { typ: 'text', text: 'En *förbättring* är en ändring i metoden som tar bort eller minskar en felkälla. Skriv den i fyra led:' },
        { typ: 'numrerad', punkter: [
          'Felkällan: vattnet svalnar.',
          'Hur det påverkade: tiden blev för lång.',
          'Förbättringen: ställ glaset i ett *vattenbad*, alltså ett större kärl med vatten som håller jämn temperatur.',
          'Varför det blir bättre: temperaturen är densamma hela tiden, så tiden visar verkligen hur snabbt det går vid 50 °C.'
        ] },
        // [BILD D2: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/v2-d2.svg', bredd: 440, hojd: 128, beskrivning: 'Fyra punkter under varandra. Felkälla: vattnet svalnar. Påverkan: tiden kan bli för lång. Förbättring: använd ett vattenbad. Motivering: temperaturen hålls jämn under försöket.', bildtext: 'Först felet, sedan hur det påverkar, hur du gör bättre och varför det hjälper.' },
        { typ: 'text', text: 'För tidtagningen kan du bestämma i förväg att klockan stoppas när den sista biten av tabletten försvinner. Låt samma person ta tiden i alla försök.' },
        { typ: 'rubrik', text: 'Från svag till stark förbättring' },
        { typ: 'numrerad', punkter: [
          '”Vi borde vara mer noggranna.” Här står inte vad som ska ändras.',
          '”Vi borde göra fler försök.” Det är bra, men det passar alla försök och löser inte problemet med att vattnet svalnar.',
          '”Vi borde ha vattnet i ett vattenbad, så att temperaturen inte sjunker och tiden visar hur snabbt det går vid 50 °C.” Här finns både en förbättring och en förklaring.'
        ] },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: en bra förbättring hör ihop med en bestämd felkälla och förklarar varför resultatet blir säkrare.' },
        { typ: 'text', text: 'Det är den sortens förbättring som nationella prov frågar efter.' }
      ]
    },
    {
      id: 'tillforlitlig', titel: 'Flera undersökningar kan göra resultatet mer tillförlitligt',
      block: [
        { typ: 'rubrik', text: 'Fler försök och fler grupper' },
        { typ: 'text', text: 'Ett resultat är *tillförlitligt|tillförlitlig* när du kan lita på det. Om du gör om försöket flera gånger, kan inte ett enda misstag förstöra allt. Dina tre tider låg nära varandra, och det är ett gott tecken. Om en annan grupp gör samma försök och får nästan samma tider, går det att lita ännu mer på resultatet.' },
        // [BILD D3: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/v2-d3.svg', bredd: 440, hojd: 76, beskrivning: 'Två gruppers medeltider under varandra. Grupp 1: 98 sekunder i kallt och 38 sekunder i varmt vatten. Grupp 2: 101 sekunder i kallt och 40 sekunder i varmt vatten.', bildtext: 'Båda grupperna fick nästan samma tider.' },
        { typ: 'rubrik', text: 'Små felkällor ändrar inte slutsatsen' },
        { typ: 'text', text: 'Felkällorna kan ändra tiderna med några sekunder. Men skillnaden mellan 98 och 38 sekunder är mycket större. Därför står slutsatsen kvar. Att skriva om felkällor betyder inte att försöket misslyckades. Det visar att du förstår hur försöket fungerar.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En felkälla är något som kan ha påverkat resultatet.',
          'Skriv vad som blev fel och hur det påverkade tiden.',
          'En förbättring ska höra ihop med en felkälla och förklara varför det blir bättre.',
          'Flera försök och flera grupper med liknande resultat gör resultatet tillförlitligt.',
          'Små felkällor ändrar inte slutsatsen.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
