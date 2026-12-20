/* 📘 STANDARD – ur doc/leveranser/kolvaten/Kap2-D2-B-De-forsta-kolvatena-alla-nivaer-v3.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'De första kolvätena och vad de används till' },
        { typ: 'text', text: 'De fyra första alkanerna, metan, etan, propan och butan, är de kolväten man oftast möter först. Alla fyra är gaser vid rumstemperatur, men de används på olika sätt. Skillnaden mellan dem är bara en kolatom i taget, och ändå får det betydelse för hur ämnena bildas, hur de lagras och vad de används till.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'var *metan* finns i naturen, vilka namn gasen har och hur den påverkar klimatet',
          'hur etan, propan och butan används, och varför *gasol* går att förvara som vätska',
          'vilka egenskaper kolväten har: energi, kokpunkt, aggregationsform och löslighet'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'metan', titel: 'Metan är det enklaste kolvätet',
      block: [
        { typ: 'rubrik', text: 'Metan har en enda kolatom' },
        { typ: 'text', text: 'Metan är det enklaste av alla kolväten. Summaformeln är \\(\\ce{CH4}\\)⁠: en kolatom och fyra väteatomer. Något enklare kolväte finns inte, och därför står metan först i alkanserien.' },
        { typ: 'rubrik', text: 'Metan bildas där syret tagit slut' },
        { typ: 'text', text: 'Metan bildas när organiskt material bryts ner i miljöer med lite eller inget syre. Döda växtdelar, gödsel och annat organiskt material bryts då ner av mikroorganismer på ett sätt som ger metan. Därför kallas gasen ibland *sumpgas*.' },
        { typ: 'text', text: 'Sådana syrefria miljöer finns i kärr, mossar, bottenslam, risfält och soptippar. Bubblor som stiger ur ett gyttjigt kärr innehåller ofta metan. Kolatomerna i den metanen kom en gång från luften, genom fotosyntesen.' },
        // [BILD B5: befintlig k2-b5, Metan bubblar upp ur ett kärr (AI-bild). Alt och bildtexter oförändrade]
        { typ: 'figur', namn: 'bild', bild: 'img/k2-b5.webp', bredd: 1254, hojd: 1254, beskrivning: 'Ett kärr i genomskärning. Ur det mörka bottenslammet stiger små bubblor i strängar upp genom vattnet och spricker vid ytan. Vass växer upp genom vattnet.', bildtext: 'I syrefritt bottenslam bryts dött växtmaterial ner så att metan bildas.' },
        { typ: 'text', text: 'Metan finns också i berggrunden. I kolflötser kan gasen vara instängd och frigöras vid brytning. Då kallas den *gruvgas*. Blandningar av metan och luft kan explodera, och gruvgas har orsakat många olyckor. Gruvarbetarna använde särskilda säkerhetslampor som avslöjade gasen innan den hann bli farlig.' },
        { typ: 'text', text: 'En tredje källa är idisslare. I kornas och fårens matsmältning bryts växtmaterial ner av mikroorganismer, och metan bildas.' },
        { typ: 'rubrik', text: 'Metan är huvudbeståndsdelen i naturgas och biogas' },
        { typ: 'text', text: '*Naturgas* kommer ur berggrunden och har bildats under mycket lång tid av organiskt material djupt nere i marken. *Biogas* bildas i stället i rötkammare, där matavfall, gödsel eller avloppsslam bryts ner i syrefri miljö och gasen samlas in. Båda används till uppvärmning, matlagning och som fordonsbränsle.' },
        { typ: 'rubrik', text: 'Metan påverkar klimatet' },
        { typ: 'text', text: 'Metan är en *växthusgas*. Molekyl för molekyl påverkar metan klimatet mycket mer än koldioxid. Därför spelar det roll att metan släpps ut från idisslare, risfält och soptippar, och att naturgas och biogas läcker ut utan att förbrännas. När metan brinner blir den i stället koldioxid och vatten. Hur växthusgaserna påverkar klimatet kan du läsa om i kapitlet om hållbar utveckling.' }
      ]
    },
    {
      id: 'gasol', titel: 'Etan, propan och butan används som bränslen',
      block: [
        { typ: 'rubrik', text: 'Etan finns i naturgas och används i industrin' },
        { typ: 'text', text: 'Det näst enklaste kolvätet är etan, \\(\\ce{C2H6}\\)⁠. Det finns ofta tillsammans med metan i naturgas.' },
        { typ: 'text', text: 'Etan används sällan som bränsle i vardagen. I stället är det en viktig råvara i industrin, där ämnet byggs om till andra kolföreningar, bland annat eten, som används vid tillverkning av plast. Etan är alltså viktigt inte för att vi eldar med det, utan för att det är en utgångspunkt för annan kemisk industri.' },
        { typ: 'rubrik', text: 'Propan och butan blir gasol' },
        { typ: 'text', text: 'Efter etan kommer propan, \\(\\ce{C3H8}\\)⁠, och butan, \\(\\ce{C4H10}\\)⁠. Båda är gaser vid vanligt tryck, men de har en egenskap som gör dem användbara: de övergår till vätska under måttligt tryck.' },
        { typ: 'text', text: 'Det är hela idén med *gasol*, som består av propan, butan eller en blandning. I en gasolbehållare är mycket av innehållet flytande, och därför ryms mycket bränsle i liten volym. Gasol används i grillar, campingkök, gasolvärmare och gasolsvetsar. Gasolen i flaskor är i Sverige nästan bara propan, medan en tändare innehåller butan. I en genomskinlig tändare syns butanen som vätska längst ner och gas ovanför. När ventilen öppnas strömmar gas ut, och ny vätska förångas och ersätter den.' },
        // [BILD B6: befintlig k2-b6, Butan i en tändare. Alt och bildtexter oförändrade]
        { typ: 'figur', namn: 'bild', bild: 'img/k2-b6.svg', bredd: 520, hojd: 340, beskrivning: 'En genomskinlig tändare i genomskärning. Nedre delen är fylld med flytande butan, övre delen med gas. Små pilar vid vätskeytan visar att vätska förångas, och en pil upptill visar gas som strömmar ut genom ventilen.', bildtext: 'Under tryck är butan flytande. När ventilen öppnas strömmar gas ut, och ny vätska förångas för att ersätta den.' },
        { typ: 'text', text: 'Metan och gasol är luktfria. Den lukt man känner när gasol läcker kommer från ett luktämne som tillsätts, så att en läcka ska märkas innan den hinner bli farlig.' },
        { typ: 'rubrik', text: 'Kolväten är energirika' },
        { typ: 'text', text: 'Kolväten innehåller mycket kemisk energi, och den frigörs när de brinner. Vid fullständig förbränning med syrgas bildas koldioxid och vatten. Förbränningen av metan kan skrivas:' },
        { typ: 'text', text: '\\[\\ce{CH4 + 2 O2 -> CO2 + 2 H2O}\\]' },
        { typ: 'text', text: 'Samma sak gäller alla kolväten. Därför används de som bränslen. Vad som händer vid förbränningen, och varför olika kolväten passar till olika bränslen, kan du läsa om i nästa delkapitel, om fossila bränslen.' }
      ]
    },
    {
      id: 'egenskaper', titel: 'Kolvätenas egenskaper följer av molekylerna',
      block: [
        { typ: 'rubrik', text: 'Kokpunkten stiger med kedjans längd' },
        { typ: 'text', text: 'Jämför man de första alkanerna syns ett tydligt mönster: kokpunkten stiger när kolkedjan blir längre. Metan kokar vid ungefär −162 °C. Butan kokar vid ungefär −0,5 °C, alltså nära rumstemperatur. Pentan, med bara en kolatom till, kokar vid 36 °C och är en vätska vid rumstemperatur.' },
        { typ: 'text', text: 'Mönstret är lika regelbundet som mönstret i summaformlerna. När kedjan växer ändras inte bara formeln utan också ämnets egenskaper.' },
        // [BILD B7: befintlig k2-b7, Kokpunkten stiger med kedjans längd. Alt: ”att alkaner med arton kolatomer eller fler är fasta” → ”att alkaner med sjutton kolatomer eller fler är fasta”. Kontrollera att färgfältet i bilden stämmer: fast från sjutton kolatomer. Bildtexterna oförändrade]
        { typ: 'figur', namn: 'bild', bild: 'img/k2-b7.svg', bredd: 780, hojd: 400, beskrivning: 'En kurva som visar kokpunkten för de tio första alkanerna. Kokpunkten stiger stadigt från metan vid minus 162 grader till dekan vid 174 grader. En streckad linje vid 20 grader markerar rumstemperatur. Under axeln visar färgfält att de fyra första är gaser och de följande vätskor, och längst till höger att alkaner med sjutton kolatomer eller fler är fasta.', bildtext: 'Kokpunkten stiger regelbundet med kedjelängden, och det är därför de kortaste alkanerna är gaser medan de längre är vätskor eller fasta ämnen.' },
        { typ: 'rubrik', text: 'Därför är korta kolväten gaser och långa fasta' },
        { typ: 'text', text: 'Vid rumstemperatur gäller en tumregel för alkaner med raka kedjor: en till fyra kolatomer ger gaser, fem till sexton ger vätskor, och sjutton eller fler ger fasta ämnen.' },
        { typ: 'text', text: 'Det är därför metan, etan, propan och butan är gaser, medan kolvätena i bensin och fotogen är vätskor. Ännu längre kolväten bildar fasta ämnen som paraffin och ingår i asfalt.' },
        { typ: 'rubrik', text: 'Längre molekyler hänger ihop bättre' },
        { typ: 'text', text: 'Som du såg i delkapitlet om ämnens egenskaper betyder kokning att molekylerna får så mycket energi att de lämnar vätskan och blir gas.' },
        { typ: 'text', text: 'Större molekyler dras till varandra starkare än mindre. Ju längre en kolvätemolekyl är, desto bättre fastnar den vid sina grannar, och desto mer energi krävs för att slita loss den. Därför har längre kolväten högre kokpunkt. De små molekylerna lossnar lätt och blir gaser, medan de större hålls kvar och blir vätskor eller fasta ämnen.' },
        { typ: 'rubrik', text: 'Kolväten löser sig inte i vatten' },
        { typ: 'text', text: 'Kolvätemolekyler har inga laddade sidor. De är opolära. Vattenmolekyler är polära och dras starkare till varandra än till kolvätena. Därför löser sig kolväten inte i vatten. Det är samma regel som du mötte i texten om lösningar i delkapitlet om rena ämnen och blandningar: lika löser lika.' },
        { typ: 'text', text: 'Kolväten är i stället bra lösningsmedel för andra opolära ämnen, som fett. Därför kan bensin och lacknafta lösa upp fett och färg. Flytande kolväten har dessutom lägre densitet än vatten. Olja som läcker ut i havet blandas därför inte med vattnet utan lägger sig som ett lager på ytan.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Metan, \\(\\ce{CH4}\\)⁠, bildas där organiskt material bryts ner utan syre. Den kallas sumpgas, gruvgas, naturgas eller biogas beroende på var den kommer ifrån.',
          'Metan är en kraftig växthusgas. Blandad med luft kan den explodera.',
          'Etan är en råvara i industrin. Propan och butan blir gasol, som kan förvaras som vätska under tryck.',
          'Kolväten är energirika. När de brinner fullständigt bildas koldioxid och vatten.',
          'Kokpunkten stiger med kedjans längd. Alkaner med en till fyra kolatomer är gaser, fem till sexton vätskor och sjutton eller fler fasta.',
          'Kolväten är opolära och löser sig inte i vatten, men de löser fett.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
