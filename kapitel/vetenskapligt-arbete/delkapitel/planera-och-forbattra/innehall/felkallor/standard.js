/* 📘 STANDARD – ur doc/leveranser/vetenskapligt-arbete/Kap0-D2-D-Felkallor-och-forbattringar-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Även en noggrann undersökning kan förbättras' },
        { typ: 'text', text: 'I försöket med brustabletterna tog det i genomsnitt 98 sekunder för tabletten att lösas i kallt vatten och 38 sekunder i varmt vatten. Skillnaden är tydlig, men flera saker kan ha påverkat de uppmätta tiderna. Därför återstår en del av undersökningen även när slutsatsen är skriven.' },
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
        { typ: 'rubrik', text: 'Felkällor finns även i noggranna undersökningar' },
        { typ: 'text', text: 'En *felkälla* är något i undersökningen som kan ha påverkat resultatet utan att det var meningen, och den kan finnas både i utrustningen och i sättet att göra undersökningen. I försöket mättes det varma vattnets temperatur till 50 °C, men medan försöket förbereddes och genomfördes svalnade vattnet, så under en del av försöket kan temperaturen ha varit lägre. En annan felkälla är att det är svårt att avgöra precis när tabletten har löst sig och det har slutat bubbla. Några enstaka bubblor kan finnas kvar när tabletten inte längre syns, och olika personer kan därför stoppa tidtagaruret vid olika tillfällen.' },
        { typ: 'text', text: 'Även tabletterna kan påverka resultatet. Om några av dem har legat framme en längre tid kan de ha tagit upp fukt från luften, och då kan ämnena i dem redan ha börjat reagera innan försöket startade.' },
        // [BILD D1: ny v2-d1, tre felkällor som punkter under varandra, var och en med en liten bild: en termometer i ett glas där temperaturen sjunker; ett glas där några bubblor finns kvar fast tabletten inte syns; brustabletter som ligger utanför sin förpackning, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/v2-d1.svg', bredd: 440, hojd: 260, beskrivning: 'Tre felkällor under varandra, var och en med en liten bild. Ett glas med en termometer: vattnet svalnar. Ett glas med några bubblor kvar: svårt att se när tabletten är löst. Tabletter bredvid sitt rör: de har tagit upp fukt.', bildtext: 'Felkällor kan finnas både i utrustningen och i sättet att göra undersökningen.' },
        { typ: 'rubrik', text: 'En felkälla behöver förklaras' },
        { typ: 'text', text: 'Det räcker inte att skriva ”Vi kanske inte mätte tillräckligt noga”, eftersom den beskrivningen varken säger vad som kan ha blivit fel eller hur resultatet kan ha påverkats. En tydligare beskrivning är: ”Det varma vattnet svalnade under försöket. Eftersom tabletten löses långsammare vid lägre temperatur kan den uppmätta tiden ha blivit något längre än den skulle ha blivit om temperaturen hade varit 50 °C hela tiden.” Felkällor och misstag är olika saker. Att råka läsa av fel siffra på termometern är ett misstag, men att vattnet svalnar under försöket är en felkälla som finns även om termometern läses av noggrant.' }
      ]
    },
    {
      id: 'forbattring', titel: 'En förbättring ska minska en bestämd felkälla',
      block: [
        { typ: 'rubrik', text: 'Metoden kan ändras så att resultatet blir säkrare' },
        { typ: 'text', text: 'En *förbättring* är en ändring av metoden som minskar betydelsen av en felkälla, och för att motivera den behöver man förklara hur ändringen gör resultatet säkrare. Problemet med att vattnet svalnar kan minskas genom att temperaturen mäts precis innan tabletten läggs i. Glaset kan dessutom placeras i ett *vattenbad*, ett större kärl med vatten som hålls vid en bestämd temperatur. Vattenbadet håller temperaturen i glaset jämn under hela försöket, och då blir det säkrare att den uppmätta tiden visar hur snabbt tabletten löses vid den temperatur som skulle undersökas.' },
        // [BILD D2: ny v2-d2, fyra punkter under varandra utan pilar: felkälla – vattnet svalnar; påverkan – tiden kan bli för lång; förbättring – använd ett vattenbad; motivering – temperaturen hålls jämn under försöket, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/v2-d2.svg', bredd: 440, hojd: 128, beskrivning: 'Fyra punkter under varandra. Felkälla: vattnet svalnar. Påverkan: tiden kan bli för lång. Förbättring: använd ett vattenbad. Motivering: temperaturen hålls jämn under försöket.', bildtext: 'En förbättring ska minska en bestämd felkälla, och motiveringen förklarar hur.' },
        { typ: 'text', text: 'Problemet med tidtagningen kan minskas genom att man i förväg bestämmer att tidtagaruret ska stoppas när den sista synliga biten av tabletten försvinner. Om samma person dessutom sköter tidtagningen i alla försök minskar risken att olika bedömningar påverkar jämförelsen.' },
        { typ: 'rubrik', text: 'En motiverad förbättring visar mer kunskap' },
        { typ: 'text', text: 'Ett förslag till förbättring kan vara mer eller mindre utvecklat. I förslaget ”Vi borde vara mer noggranna” framgår det inte vad som ska ändras i undersökningen. Förslaget ”Vi borde göra fler försök” är användbart, men det passar nästan alla undersökningar och löser till exempel inte problemet med att vattnet svalnar. Förslaget ”Vi borde hålla vattnet i ett vattenbad, så att temperaturen inte sjunker under försöket och tiden verkligen visar hur snabbt tabletten löses vid 50 °C” visar mest kunskap, eftersom det utgår från en bestämd felkälla och förklarar hur förbättringen påverkar resultatet. På nationella prov i kemi finns ofta uppgifter där eleven ska föreslå och motivera förbättringar av en undersökning.' }
      ]
    },
    {
      id: 'tillforlitlig', titel: 'Flera undersökningar kan göra resultatet mer tillförlitligt',
      block: [
        { typ: 'rubrik', text: 'Upprepade försök stärker tillförlitligheten' },
        { typ: 'text', text: 'Ett resultat är *tillförlitligt|tillförlitlig* när det finns goda skäl att lita på att det inte beror på slumpen eller på felkällor. Genom att upprepa ett försök minskar risken att ett enstaka misstag eller slumpen avgör resultatet. I brustablettförsöket låg de tre tiderna vid varje temperatur nära varandra, och det stärker resultatets tillförlitlighet. Om en annan elevgrupp gör undersökningen med samma metod och får ett liknande resultat, ökar tillförlitligheten ytterligare. Det är samma krav på att resultat ska gå att upprepa som du läste om i delkapitel 1.' },
        // [BILD D3: ny v2-d3, två gruppers resultat under varandra: grupp 1 – 98 s i kallt och 38 s i varmt vatten; grupp 2 – 101 s i kallt och 40 s i varmt vatten, jämförelse]
        { typ: 'figur', namn: 'bild', bild: 'img/v2-d3.svg', bredd: 440, hojd: 76, beskrivning: 'Två gruppers medeltider under varandra. Grupp 1: 98 sekunder i kallt och 38 sekunder i varmt vatten. Grupp 2: 101 sekunder i kallt och 40 sekunder i varmt vatten.', bildtext: 'Två grupper fick liknande resultat. Det gör resultatet mer tillförlitligt.' },
        { typ: 'rubrik', text: 'Felkällorna bedöms i förhållande till resultatet' },
        { typ: 'text', text: 'I exemplet är felkällornas påverkan liten jämfört med skillnaden mellan 98 och 38 sekunder. Även om tidtagningen skiljer sig med några sekunder är skillnaden mellan kallt och varmt vatten fortfarande tydlig. Felkällorna ändrar därför knappast slutsatsen, men de gör att de uppmätta tiderna inte ska läsas som helt säkra. Att diskutera felkällor och föreslå förbättringar är en del av det naturvetenskapliga arbetssättet och inget tecken på att undersökningen har misslyckats. Det visar tvärtom att man förstår hur metoden påverkar resultatet och hur kunskapen kan bli säkrare.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En felkälla är något som kan ha påverkat undersökningens resultat.',
          'En tydlig beskrivning av en felkälla säger också hur resultatet kan ha påverkats.',
          'En förbättring ska vara kopplad till en bestämd felkälla och motiveras.',
          'Upprepade försök med liknande resultat stärker tillförlitligheten.',
          'Genom att bedöma hur mycket felkällorna betyder kan man avgöra hur mycket man kan lita på slutsatsen.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
