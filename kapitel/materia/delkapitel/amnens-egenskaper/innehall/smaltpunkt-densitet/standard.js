/* 📘 STANDARD – ur doc/leveranser/amnens-egenskaper/Kap1-D6-C-Smaltpunkt-kokpunkt-densitet-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Ämnen som ser likadana ut kan skiljas åt' },
        { typ: 'text', text: 'Vatten och etanol är båda färglösa vätskor. Guld och mässing kan ha nästan samma färg och glans. Genom att mäta egenskaper som smältpunkt, kokpunkt och densitet kan man skilja ämnen åt även när de ser likadana ut.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur smältpunkt och kokpunkt kan användas för att känna igen ett ämne, och varför de skiljer sig mellan ämnen',
          'vad *densitet* är och hur den räknas ut',
          'varför vissa saker flyter, och varför is flyter på vatten'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'smaltpunkt', titel: 'Varje rent ämne har en egen smältpunkt och kokpunkt',
      block: [
        { typ: 'rubrik', text: 'Smältpunkten och kokpunkten kan användas för att känna igen ett ämne' },
        { typ: 'text', text: 'Ett rent ämne har en bestämd smältpunkt och kokpunkt vid normalt lufttryck. Det spelar ingen roll hur mycket av ämnet man har. En liten mängd vatten kokar vid samma temperatur som en stor mängd.' },
        { typ: 'text', text: 'Därför kan man använda smältpunkten och kokpunkten för att analysera ett okänt ämne.' },
        { typ: 'text', text: 'En färglös vätska som kokar vid 78 °C är troligen etanol. Vatten kokar först vid 100 °C.' },
        { typ: 'text', text: 'Kvicksilver smälter vid −39 °C och kokar vid 357 °C. Syre smälter redan vid −218 °C och kokar vid −183 °C.' },
        { typ: 'text', text: 'Två olika ämnen kan ha nästan samma smältpunkt eller kokpunkt. Därför brukar man undersöka flera egenskaper för att bli säkrare på vilket ämne det är.' },
        { typ: 'rubrik', text: 'Bindningarna förklarar varför smältpunkterna skiljer sig' },
        { typ: 'text', text: 'Hur mycket värme som behövs för att ett ämne ska smälta beror bland annat på hur hårt partiklarna hålls ihop.' },
        { typ: 'text', text: 'Ämnen som består av molekyler har ofta låga smältpunkter. Molekylerna hålls ganska svagt ihop med varandra. Syre är till exempel en gas redan vid temperaturer långt under 0 °C.' },
        { typ: 'text', text: 'I salter hålls jonerna ihop av starka jonbindningar. Därför har salter i allmänhet höga smältpunkter. Natriumklorid smälter vid 801 °C.' },
        { typ: 'text', text: 'De flesta metaller har också höga smältpunkter. Järn smälter vid 1 538 °C. Kvicksilver är ett undantag och är flytande vid rumstemperatur.' },
        // [BILD C1: smältpunkter på en lodrät temperaturskala från −273 °C till 1 600 °C, struktur: syre −218 °C och vatten 0 °C märkta ”molekyler”, kvicksilver −39 °C och järn 1 538 °C märkta ”metaller”, natriumklorid 801 °C märkt ”salt”, en streckad linje vid rumstemperatur]
        { typ: 'figur', namn: 'bild', bild: 'img/m6-c1.svg', bredd: 440, hojd: 240, beskrivning: 'En temperaturskala med smältpunkterna för syre, kvicksilver, vatten, natriumklorid och järn, och vilken sorts ämne varje är.', bildtext: 'Ämnen av molekyler har ofta låg smältpunkt. Salter och de flesta metaller har hög.' },
        { typ: 'text', text: 'De kemiska bindningar som vi tidigare har studerat förklarar alltså egenskaper som vi kan mäta.' }
      ]
    },
    {
      id: 'densitet', titel: 'Densitet är massa per volym',
      block: [
        { typ: 'rubrik', text: 'Densiteten visar hur mycket massa som ryms i en viss volym' },
        { typ: 'text', text: 'En liter järn har mycket större massa än en liter vatten, trots att volymen är densamma.' },
        { typ: 'text', text: 'Ett ämnes *densitet* talar om hur stor massa en viss volym av ämnet har. Inom kemin anges densiteten ofta i *gram per kubikcentimeter*, g/cm³.' },
        { typ: 'text', text: 'Vatten har densiteten ungefär 1,0 g/cm³. Det betyder att en kubikcentimeter vatten har massan ett gram.' },
        { typ: 'text', text: 'Inom fysiken används ofta enheten kilogram per kubikmeter, kg/m³. En densitet på 1 g/cm³ är samma sak som 1 000 kg/m³.' },
        { typ: 'text', text: 'Etanol har lägre densitet än vatten, 0,79 g/cm³. Aluminium har densiteten 2,7 g/cm³, järn 7,9 g/cm³ och bly 11,3 g/cm³. Guld har ännu högre densitet, 19,3 g/cm³.' },
        // [BILD C2: lika stora kuber på 1 cm³ av vatten, aluminium, järn, bly och guld, struktur: varje kub på en våg med massan 1 g, 2,7 g, 7,9 g, 11,3 g och 19,3 g, namnet under]
        { typ: 'figur', namn: 'bild', bild: 'img/m6-c2.svg', bredd: 440, hojd: 132, beskrivning: 'Fem kuber på en kubikcentimeter var, av vatten, aluminium, järn, bly och guld, med massorna 1, 2,7, 7,9, 11,3 och 19,3 gram.', bildtext: 'Lika stor volym, olika massa. Densiteten är massan för varje kubikcentimeter.' },
        { typ: 'rubrik', text: 'Densiteten räknas ut med massa och volym' },
        { typ: 'text', text: 'För att bestämma densiteten hos ett föremål behöver man känna till dess massa och volym. Sedan dividerar man massan med volymen.' },
        { typ: 'text', text: '\\[\\text{densitet} = \\text{massa} / \\text{volym}\\]' },
        { typ: 'text', text: 'En metallbit har massan 27 g och volymen 10 cm³. När man dividerar 27 med 10 får man densiteten 2,7 g/cm³. Metallen är därför troligen aluminium.' },
        { typ: 'text', text: 'Volymen hos en oregelbunden metallbit kan bestämmas med hjälp av ett mätglas med vatten. När metallbiten sänks ner helt stiger vattenytan. Skillnaden mellan avläsningarna före och efter visar metallbitens volym.' },
        // [BILD C3: att mäta volymen med ett mätglas, förlopp: 1. mätglas med vatten, vattenytan läses av vid 50 cm³, 2. metallbiten sänks ner helt, 3. vattenytan läses av vid 60 cm³, 4. volymen är skillnaden, 10 cm³]
        { typ: 'figur', namn: 'bild', bild: 'img/m6-c3.svg', bredd: 440, hojd: 214, beskrivning: 'Fyra steg: ett mätglas med vatten till 50 kubikcentimeter, en metallbit sänks ner, vattnet står vid 60, och bitens volym är 10 kubikcentimeter.', bildtext: 'Vattenytan stiger lika mycket som bitens volym.' },
        { typ: 'rubrik', text: 'Densiteten beror på atomerna och hur tätt de sitter' },
        { typ: 'text', text: 'Ett ämnes densitet beror på hur stor massa atomerna har och hur tätt de sitter tillsammans.' },
        { typ: 'text', text: 'En guldatom har mycket större massa än en aluminiumatom. Det är en viktig förklaring till att guld har mycket högre densitet än aluminium.' }
      ]
    },
    {
      id: 'flyta', titel: 'Densiteten avgör vad som flyter',
      block: [
        { typ: 'rubrik', text: 'Det som har lägre densitet än vätskan flyter' },
        { typ: 'text', text: 'Ett föremål flyter om dess genomsnittliga densitet är lägre än vätskans densitet.' },
        { typ: 'text', text: 'Kork har densiteten ungefär 0,2 g/cm³ och flyter därför på vatten. Matolja har densiteten ungefär 0,92 g/cm³ och lägger sig ovanpå vattnet. En järnspik har högre densitet än vatten och sjunker.' },
        // [BILD C4: vad som flyter och sjunker i vatten, struktur: en bägare med vatten och ett lager matolja överst, en korkbit flyter högt, en isbit flyter med det mesta under ytan, en järnspik ligger på botten, densiteten skriven vid varje föremål]
        { typ: 'figur', namn: 'bild', bild: 'img/m6-c4.svg', bredd: 440, hojd: 226, beskrivning: 'En bägare med vatten och olja överst, där en korkbit och en isbit flyter och en järnspik ligger på botten, med densiteten för varje ämne.', bildtext: 'Det som har lägre densitet än vattnet flyter. Det som har högre sjunker.' },
        { typ: 'text', text: 'Ett fartyg av stål kan ändå flyta. Inne i fartyget finns stora utrymmen fyllda med luft. Hela fartygets genomsnittliga densitet blir därför lägre än vattnets.' },
        { typ: 'rubrik', text: 'Is flyter eftersom molekylerna ligger glesare' },
        { typ: 'text', text: 'De flesta ämnen har högre densitet i fast form än i flytande form. Vatten är ett undantag. Is har densiteten ungefär 0,92 g/cm³ och flyter därför på vatten.' },
        { typ: 'text', text: 'När vatten fryser ordnar sig de vinklade vattenmolekylerna i ett glest, sexkantigt mönster. Det blir mer tomrum mellan molekylerna än i flytande vatten. Samma massa tar då större plats och densiteten minskar.' },
        // [BILD C5: vattenmolekyler i is och i flytande vatten, struktur, jämförelse: till vänster is, vinklade vattenmolekyler i ett öppet sexkantigt mönster med tomrum, till höger flytande vatten, vinklade molekyler tätare och oordnade. Lika stor ruta runt båda]
        { typ: 'figur', namn: 'bild', bild: 'img/m6-c5.svg', bredd: 440, hojd: 222, beskrivning: 'Vattenmolekyler i is i ett öppet sexkantigt mönster med tomrum, bredvid tätare och oordnade vattenmolekyler i flytande vatten.', bildtext: 'I is sitter molekylerna i ett glest mönster. Samma massa tar större plats, och isen flyter.' },
        { typ: 'text', text: 'Det är därför en full glasflaska med vatten kan spricka i frysen.' },
        { typ: 'text', text: 'Det är också därför sjöar fryser uppifrån. Isen lägger sig som ett lock på ytan. Under isen finns flytande vatten där fiskar och andra djur kan överleva vintern.' },
        { typ: 'rubrik', text: 'Densitet kan avslöja ett falskt guldmynt' },
        { typ: 'text', text: 'Ett mynt som ser ut att vara av rent guld visar sig ha densiteten 8,9 g/cm³. Rent guld har densiteten 19,3 g/cm³. Myntet består därför troligen av koppar eller mässing. Genom att mäta massan och volymen kan man alltså avslöja ett falskt guldmynt.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Ett rent ämne har en bestämd smältpunkt och kokpunkt. De kan användas för att känna igen ämnet.',
          'Ämnen av molekyler har ofta låg smältpunkt, eftersom molekylerna hålls svagt ihop. Salter och de flesta metaller har hög smältpunkt.',
          'Densitet är massa per volym och anges i kemin ofta i g/cm³. Vatten har densiteten 1,0 g/cm³. Man räknar ut densiteten genom att dividera massan med volymen.',
          'Densiteten beror på hur stor massa atomerna har och hur tätt de sitter.',
          'Det som har lägre densitet än vätskan flyter. Is flyter på vatten, eftersom molekylerna i is ligger i ett glesare mönster än i flytande vatten.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
