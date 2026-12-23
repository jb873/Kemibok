/* 📘 STANDARD – ur doc/leveranser/vetenskapligt-arbete/Kap0-D1-A-Hur-ny-kunskap-vaxer-fram-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Människan har använt kemi i tusentals år' },
        { typ: 'text', text: 'Långt innan det fanns kemister kunde människor framställa metaller, färga tyger och tillverka läkemedel. De hade lärt sig genom erfarenhet vilka metoder som fungerade, men att förklara vad som egentligen hände när ämnen förändrades var betydligt svårare.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'skillnaden mellan erfarenhet och naturvetenskaplig kunskap',
          'hur forskare prövar hypoteser genom undersökningar',
          'hur vetenskapliga teorier och modeller växer fram',
          'varför forskare granskar varandras resultat'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'erfarenhet', titel: 'Människan har länge samlat kunskap genom erfarenhet',
      block: [
        { typ: 'rubrik', text: 'Människor lärde sig genom att pröva sig fram' },
        { typ: 'text', text: 'Under vikingatiden framställde människor tjära genom att hetta upp trä i en grop med begränsad tillgång till luft, och tjäran användes bland annat för att skydda skeppens trä mot vatten. Vikingarna kunde också framställa mjöd genom att låta honung och vatten jäsa. Genom att upprepa arbetet och ändra sina metoder lärde sig människor vad som gav bäst resultat, och kunskapen fördes vidare från generation till generation. På så sätt samlade de på sig en stor kunskap om ämnen och deras egenskaper genom *erfarenhet*.' },
        // [BILD A1: ny v1-a1, tjära framställs i en grop: trä hettas upp under ett lager av jord och torv, och tjäran rinner ner i ett kärl under gropen, förlopp]
        { typ: 'figur', namn: 'bild', bild: 'img/v1-a1.svg', bredd: 440, hojd: 250, beskrivning: 'Marken i genomskärning med en trattformad grop full av ved under ett lager jord och torv. Tjäran rinner ner genom gropens botten till ett kärl.', bildtext: 'Veden hettas upp med lite luft, så att den inte brinner upp. Tjäran rinner då ut ur veden och samlas under gropen.' },
        { typ: 'rubrik', text: 'Att kunna göra något är inte samma sak som att kunna förklara det' },
        { typ: 'text', text: 'Vikingarna visste hur de skulle framställa mjöd, men de kände inte till de kemiska reaktioner som sker när socker omvandlas till alkohol och koldioxid. Även alkemisterna utvecklade metoder och redskap som fortfarande används i kemiska laboratorier, och du läser mer om dem i kapitlet Materia. En central uppgift för *naturvetenskapen|naturvetenskap* är att undersöka naturen och hitta förklaringar till varför saker händer. Förklaringarna måste kunna prövas genom observationer och undersökningar.' }
      ]
    },
    {
      id: 'arbetssatt', titel: 'Naturvetenskapen prövar förklaringar genom undersökningar',
      block: [
        { typ: 'rubrik', text: 'En observation kan leda till en hypotes' },
        { typ: 'text', text: 'En *observation* är en iakttagelse av något som händer. Den kan göras med sinnena eller med hjälp av mätinstrument, och den väcker ofta en fråga som leder till en undersökning. Ett exempel är att en liten planta med tiden kan växa till ett stort träd. Under lång tid var en vanlig förklaring att trädet hämtade det material det behövde för att växa ur jorden. En *hypotes* är ett motiverat förslag till svar på en fråga, och den måste gå att pröva. Om trädet bygger upp sin massa av jord borde jordens massa minska ungefär lika mycket som trädets massa ökar. För att pröva en hypotes kan man göra ett *experiment*, ett försök där man undersöker vad som händer under bestämda förhållanden.' },
        { typ: 'rubrik', text: 'Ett experiment kan visa att en förklaring är felaktig' },
        { typ: 'text', text: 'På 1600-talet planterade forskaren Jan Baptist van Helmont en liten pilplanta i en kruka med jord. Han bestämde först plantans massa och den torra jordens massa, och under fem år vattnade han sedan plantan och lät den växa. När han mätte massan på nytt hade trädet ökat i massa med ungefär 70 kg, medan den torra jorden bara hade minskat med omkring 60 gram. Resultatet motsade alltså hypotesen att trädet byggde upp nästan hela sin massa av jord.' },
        // [BILD A2: ny v1-a2, van Helmonts pilplanta i krukan vid försökets början och efter fem år, med trädets och jordens massa före och efter, jämförelse]
        { typ: 'figur', namn: 'bild', bild: 'img/v1-a2.svg', bredd: 440, hojd: 290, beskrivning: 'Två krukor. Till vänster en liten pilplanta vid försökets början, med plantans massa 2 kilogram och jordens 90 kilogram. Till höger ett stort träd efter fem år, med trädets massa 72 kilogram och jorden 60 gram mindre.', bildtext: 'Trädet ökade i massa med ungefär 70 kg, men jorden minskade bara med omkring 60 gram. Massan kunde alltså inte komma från jorden.' },
        { typ: 'text', text: 'Utifrån resultatet drog van Helmont en *slutsats*: den ökade massan måste ha kommit från vattnet. Men han hade förbisett att trädet också tog upp ämnen ur luften. I dag vet vi att det mesta av trädets torra massa kommer från koldioxid som trädet tar upp i fotosyntesen. Försöket visar att ett resultat kan motsäga en hypotes utan att avslöja vilken förklaring som är den riktiga, och därför leder en undersökning ofta vidare till nya frågor och nya experiment.' },
        { typ: 'text', text: 'Ibland börjar en upptäckt med en slump. Penicillinet upptäcktes när en forskare lade märke till att bakterier inte växte i närheten av en mögelsvamp, men för att göra upptäckten till ett läkemedel krävdes många års planerad forskning.' }
      ]
    },
    {
      id: 'teori', titel: 'Vetenskapliga förklaringar prövas och utvecklas',
      block: [
        { typ: 'rubrik', text: 'Forskare granskar varandras resultat' },
        { typ: 'text', text: 'Forskare publicerar sina undersökningar så att andra kan *granska|granskning* dem, alltså undersöka hur arbetet har gjorts och om resultaten ger stöd åt slutsatserna. Andra forskare måste också kunna upprepa undersökningen, och när flera forskare oberoende av varandra får samma resultat blir resultatet mer trovärdigt.' },
        { typ: 'text', text: 'En vetenskaplig *teori* är en sammanhängande förklaring som har prövats många gånger och har starkt stöd. Observationer och undersökningsresultat som stöder en förklaring kallas *belägg*. I vardagen används ordet ”teori” ibland om en gissning, men inom naturvetenskapen har ordet en annan betydelse. En teori förklarar hur olika fakta hänger ihop, och den kan ändras om nya resultat motsäger den.' },
        { typ: 'rubrik', text: 'Modeller hjälper oss att förstå verkligheten' },
        { typ: 'text', text: 'En *modell* är en förenklad beskrivning av verkligheten som hjälper oss att förklara och förutsäga vad som händer. Atommodellerna är ett exempel. När forskare har fått nya kunskaper om atomens byggnad har de också ändrat modellerna, och det läser du mer om i kapitlet Materia. Naturvetenskaplig kunskap är alltså aldrig färdig. Genom att förklaringar hela tiden prövas och granskas kan kunskapen bli allt bättre.' },
        // [BILD A3: ny v1-a3, tre atommodeller under varandra i den ordning de togs fram, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/v1-a3.svg', bredd: 440, hojd: 240, beskrivning: 'Tre atommodeller under varandra. Daltons atom är en massiv grå kula. Thomsons atom är en kula med positiv laddning och blå elektroner utspridda i den. Bohrs atom har en liten kärna med elektroner i två skal runt omkring.', bildtext: 'Atommodellen har ändrats när forskarna har fått nya kunskaper. Varje modell förklarade det man kunde mäta på sin tid.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Erfarenhet kan visa att något fungerar utan att förklara varför.',
          'En hypotes är ett motiverat svar som går att pröva.',
          'Resultatet av en undersökning kan stödja eller motsäga en hypotes.',
          'En vetenskaplig teori är en förklaring som har starkt stöd i många undersökningar.',
          'Forskare granskar och upprepar varandras undersökningar, så att kunskapen kan utvecklas.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
