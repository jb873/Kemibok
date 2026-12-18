/* 📕 FÖRDJUPNING – ur doc/leveranser/kolvaten/Kap2-D2-B-De-forsta-kolvatena-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Samma molekyler, olika förklaringar' },
        { typ: 'text', text: 'Standardtexten beskriver naturgas och biogas som två källor till samma ämne, säger att propan och butan blir vätska under tryck och att längre molekyler hänger ihop bättre. Här ser vi vad som skiljer kolet i de två gaserna åt, varför metan inte går att pressa till vätska och vad attraktionen mellan kolvätemolekylerna beror på.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'varför kolet i biogas och kolet i naturgas räknas olika, fast molekylen är densamma',
          'vad *kritisk temperatur* är, och varför gasolen i flaskor är propan',
          'hur attraktionen mellan molekylerna växer med kedjans längd'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'biogas', titel: 'Biogas och naturgas är samma molekyl men inte samma kol',
      block: [
        { typ: 'rubrik', text: 'Molekylen går inte att skilja' },
        { typ: 'text', text: 'En metanmolekyl ur en rötkammare går inte att skilja från en ur berggrunden. Det är samma kolatom, samma fyra väteatomer och samma förbränning. Ändå räknas de olika, och skälet har ingenting med molekylen att göra.' },
        { typ: 'rubrik', text: 'Det som skiljer är var kolet har varit' },
        { typ: 'text', text: 'Kolet i biogas kom ur luften för något år sedan. En växt tog upp koldioxid genom fotosyntesen, växten blev matavfall eller gödsel, och i rötkammaren blev kolet metan. När gasen brinner går kolet tillbaka till luften. Lika mycket kol tas upp som avges, inom ett kretslopp som går runt på några år.' },
        { typ: 'text', text: 'Kolet i naturgas kom också ur luften, men för hundratals miljoner år sedan. Sedan dess har det legat inlåst i berggrunden, utanför kretsloppet. När naturgas brinner tillförs luften kol som har varit borta i geologisk tid.' },
        { typ: 'text', text: 'Skillnaden är alltså inte kemisk utan handlar om tid, om hur länge kolatomen har varit borta från kretsloppet. Det betyder inte att biogas saknar påverkan. Metan som läcker ut oförbränd är en kraftig växthusgas oavsett var kolet kommer ifrån.' }
      ]
    },
    {
      id: 'kritisk', titel: 'Metan går inte att pressa till vätska',
      block: [
        { typ: 'rubrik', text: 'Varje ämne har en kritisk temperatur' },
        { typ: 'text', text: 'Standardtexten säger att propan och butan blir vätska under måttligt tryck. Det betyder inte att alla gaser blir vätska om man bara pressar hårt nog. Metan blir aldrig vätska vid rumstemperatur, hur högt trycket än är.' },
        { typ: 'text', text: 'Förklaringen är att varje ämne har en *kritisk temperatur*. Över den rör sig molekylerna så snabbt att ingen attraktion kan hålla dem samlade i en vätska. Tryck pressar ihop dem, men de blir ändå ingen vätska. Under den kritiska temperaturen räcker det däremot med tryck.' },
        { typ: 'text', text: 'Metan har den kritiska temperaturen −83 °C, etan 32 °C, propan 97 °C och butan 152 °C. Propan och butan ligger alltså långt över rumstemperatur och går att pressa till vätska i en tub. Metan ligger mer än hundra grader under och kan det inte. Därför måste metan kylas till −162 °C för att bli vätska. Den kallas då flytande naturgas och fraktas i fartyg som i praktiken är enorma termosar.' },
        { typ: 'rubrik', text: 'Därför är gasolen i flaskor propan' },
        { typ: 'text', text: 'När gasol används måste vätskan i flaskan förångas. Butan kokar vid −0,5 °C. En kall vinterdag förångas butan därför knappt, och trycket i flaskan räcker inte. Propan kokar vid −42 °C och förångas även i sträng kyla. Det är skälet till att gasolen i flaskor i Sverige är nästan bara propan, medan butan fungerar bra i en tändare som man bär i fickan.' }
      ]
    },
    {
      id: 'attraktion', titel: 'Attraktionen växer med kedjans längd',
      block: [
        { typ: 'rubrik', text: 'Elektronerna ger en svag attraktion' },
        { typ: 'text', text: 'I delkapitlet om ämnens egenskaper såg du i Fördjupningen att molekyler utan laddade sidor ändå dras till varandra, genom *van der Waals-krafter*. Elektronerna rör sig hela tiden, och i varje ögonblick kan de ligga något tätare i ena änden av molekylen. Det gör grannmolekylen tillfälligt ojämn på samma sätt, och de två ojämnheterna dras till varandra.' },
        { typ: 'rubrik', text: 'En lång molekyl har många kontaktpunkter' },
        { typ: 'text', text: 'Varje sådan kontakt är mycket svag. Men en lång kolvätemolekyl ligger an mot sina grannar längs hela sin längd och har många kontaktpunkter samtidigt. Summan blir stor. Varje ny \\(\\ce{CH2}\\)-grupp lägger till ungefär lika mycket kontaktyta, och därför stiger kokpunkten så regelbundet med kedjans längd.' },
        { typ: 'text', text: 'Det förklarar också något som kommer i texten om isomerer. En grenad molekyl är mer hoptryckt och har mindre yta att ligga an med. Den hålls därför sämre fast och kokar vid lägre temperatur än en rak molekyl med lika många atomer.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att naturgas och biogas är samma ämne, att propan och butan blir vätska under tryck och att större molekyler dras starkare till varandra. Allt det stämmer. Fördjupningen visar att kolets ursprung avgör hur förbränningen påverkar luften, att tryck bara räcker under den kritiska temperaturen och att attraktionen mellan molekylerna kommer av att elektronerna aldrig står stilla.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Metan i biogas och naturgas är samma molekyl. Kolet i biogas kom ur luften nyligen, kolet i naturgas har varit borta från kretsloppet i hundratals miljoner år.',
          'Över sin kritiska temperatur blir ett ämne inte vätska, hur högt trycket än är. Metan måste därför kylas till −162 °C.',
          'Gasolen i flaskor är propan, eftersom butan inte förångas när det är kallt.',
          'Van der Waals-krafterna är svaga, men en lång molekyl har många kontaktpunkter. Därför stiger kokpunkten med kedjans längd.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
