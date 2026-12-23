/* 📗 ENKEL – ur doc/leveranser/vetenskapligt-arbete/Kap0-D1-A-Hur-ny-kunskap-vaxer-fram-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Människan har använt kemi i tusentals år' },
        { typ: 'text', text: 'Långt innan det fanns kemister kunde människor göra metaller, färga tyger och göra mediciner. De visste hur man gjorde, för de hade provat många gånger. Men de kunde inte förklara vad som hände.' },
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
        { typ: 'rubrik', text: 'Man lärde sig genom att prova' },
        { typ: 'text', text: 'Vikingarna gjorde tjära av trä. De värmde trä i en grop där det kom in lite luft. Tjäran smorde de på sina skepp så att träet inte blev blött. Vikingarna gjorde också mjöd. Det är en dryck av honung och vatten som får jäsa. De provade, ändrade och provade igen tills det blev bra. Sedan lärde de sina barn. Kunskap som man får på det sättet kallas *erfarenhet*.' },
        // [BILD A1: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/v1-a1.svg', bredd: 440, hojd: 250, beskrivning: 'Marken i genomskärning med en trattformad grop full av ved under ett lager jord och torv. Tjäran rinner ner genom gropens botten till ett kärl.', bildtext: 'Veden blir varm under jorden. Då rinner tjära ut och samlas i ett kärl.' },
        { typ: 'rubrik', text: 'Att kunna göra är inte att kunna förklara' },
        { typ: 'text', text: 'Vikingarna kunde göra mjöd. Men de visste inte varför honungen blev till en dryck med alkohol. Att förklara varför saker händer är en viktig uppgift för *naturvetenskapen|naturvetenskap*. Förklaringarna måste gå att pröva. Alkemisterna, som du läser om i kapitlet Materia, var några av de första som prövade på ett ordnat sätt.' }
      ]
    },
    {
      id: 'arbetssatt', titel: 'Naturvetenskapen prövar förklaringar genom undersökningar',
      block: [
        { typ: 'rubrik', text: 'Från observation till hypotes' },
        { typ: 'text', text: 'Naturvetenskap börjar ofta med en *observation*. Det betyder att man ser eller mäter något. Så här kan det gå till:' },
        { typ: 'numrerad', punkter: [
          'Man ser att en liten planta blir ett stort träd.',
          'Man undrar var trädet får allt material ifrån.',
          'Man ger ett förslag på svar som går att pröva: trädet tar sitt material från jorden. Ett sådant förslag kallas en *hypotes*.',
          'Man prövar hypotesen med ett *experiment*, alltså ett försök.'
        ] },
        { typ: 'rubrik', text: 'Van Helmonts träd' },
        { typ: 'text', text: 'För ungefär 400 år sedan gjorde forskaren van Helmont ett sådant försök. Han planterade en liten pil i en kruka med jord. Han mätte massan på både plantan och jorden. Sedan vattnade han plantan i fem år.' },
        { typ: 'text', text: 'När han mätte igen hade trädet ökat med ungefär 70 kg. Men jorden hade bara minskat med ungefär 60 gram. Om trädet tagit allt från jorden borde jorden ha minskat lika mycket som trädet ökat. Hypotesen stämde alltså inte.' },
        // [BILD A2: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/v1-a2.svg', bredd: 440, hojd: 290, beskrivning: 'Två krukor. Till vänster en liten pilplanta vid försökets början, med plantans massa 2 kilogram och jordens 90 kilogram. Till höger ett stort träd efter fem år, med trädets massa 72 kilogram och jorden 60 gram mindre.', bildtext: 'Trädets massa ökade mycket, men jordens massa minskade nästan inte alls. Trädet byggdes inte av jord.' },
        { typ: 'text', text: 'Van Helmont drog en *slutsats*: trädet måste ha växt av vattnet. Men det var också fel. Han hade glömt luften. I dag vet vi att trädet mest byggs av koldioxid från luften, i fotosyntesen.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: ett försök kan visa att en förklaring är fel, men det betyder inte att man vet vad som är rätt. Därför leder ett försök ofta till nya försök.' },
        { typ: 'text', text: 'Ibland upptäcker man något av en slump. En forskare såg att bakterier inte växte nära en mögelsvamp. Så upptäcktes penicillinet. Men det tog många år av forskning innan det blev en medicin.' }
      ]
    },
    {
      id: 'teori', titel: 'Vetenskapliga förklaringar prövas och utvecklas',
      block: [
        { typ: 'rubrik', text: 'Forskare kollar varandras arbete' },
        { typ: 'text', text: 'När forskare har gjort en undersökning berättar de hur de gjorde och vad de kom fram till. Då kan andra forskare *granska|granskning* arbetet, alltså kontrollera att det är rätt gjort. Andra forskare ska också kunna göra om försöket. Om de får samma resultat blir det lättare att lita på.' },
        { typ: 'text', text: 'En förklaring som har prövats många gånger och stämmer kallas en *teori*. Resultat som stöder förklaringen kallas *belägg*. I vardagen kan ”teori” betyda en gissning. Men i naturvetenskap betyder det tvärtom en förklaring som har mycket stöd. En teori kan ändå ändras om man får nya resultat.' },
        { typ: 'rubrik', text: 'Modeller gör det lättare att förstå' },
        { typ: 'text', text: 'En *modell* är en förenklad bild av verkligheten. Den hjälper oss att förstå och förutsäga. Atommodellerna är ett exempel. Forskarna har ändrat dem när de har lärt sig mer om atomen. Det läser du om i kapitlet Materia. Naturvetenskaplig kunskap blir aldrig helt färdig. Den blir bättre hela tiden.' },
        // [BILD A3: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/v1-a3.svg', bredd: 440, hojd: 240, beskrivning: 'Tre atommodeller under varandra. Daltons atom är en massiv grå kula. Thomsons atom är en kula med positiv laddning och blå elektroner utspridda i den. Bohrs atom har en liten kärna med elektroner i två skal runt omkring.', bildtext: 'Modellen av atomen har ändrats flera gånger, när forskarna har lärt sig mer.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Erfarenhet visar att något fungerar, men inte varför.',
          'En hypotes är ett förslag på svar som går att pröva.',
          'Ett försök kan stödja eller motsäga en hypotes.',
          'En teori är en förklaring som har prövats många gånger.',
          'Forskare kontrollerar och upprepar varandras försök.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
