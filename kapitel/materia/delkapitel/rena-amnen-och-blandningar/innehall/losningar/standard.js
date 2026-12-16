/* 📘 STANDARD – ur doc/leveranser/rena-amnen-och-blandningar/Kap1-D7-B-Losningar-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Vissa ämnen löser sig i varandra' },
        { typ: 'text', text: 'Socker löser sig i vatten, men olja gör det inte. Även gaser kan lösa sig i vatten, vilket gör det möjligt för fiskar att andas. Vilka ämnen som löser sig i varandra beror på hur deras partiklar är byggda och hur de dras till varandra.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad en *lösning*, ett *lösningsmedel* och ett *löst ämne* är, och vad *löslighet* betyder',
          'skillnaden mellan *mättad lösning* och *omättad lösning*, och hur ett ämne löser sig snabbare',
          'vad *lika löser lika* betyder, och varför gaser löser sig sämre i varmt vatten'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'losning', titel: 'En lösning består av ett lösningsmedel och ett löst ämne',
      block: [
        { typ: 'rubrik', text: 'Det lösta ämnet sprids ut bland lösningsmedlets partiklar' },
        { typ: 'text', text: 'En *lösning* är en homogen blandning där ett ämne är löst i ett annat. Det ämne som löser upp det andra kallas *lösningsmedel*. Det vanligaste lösningsmedlet är vatten. Det ämne som har lösts upp kallas *löst ämne*.' },
        { typ: 'text', text: 'När socker löses i vatten skiljs sockermolekylerna från varandra och sprids ut mellan vattenmolekylerna. Sockret syns inte längre, men det finns kvar. Vattnet smakar fortfarande sött.' },
        // [BILD B1: socker löses i vatten, förlopp: 1. en sockerbit i ett glas vatten, 2. sockermolekyler lossnar från sockerbiten och sprids ut mellan vattenmolekylerna, 3. sockermolekylerna är jämnt fördelade i hela vattnet och sockerbiten är borta. Förstorad ruta med vinklade vattenmolekyler och sockermolekyler]
        { typ: 'figur', namn: 'bild', bild: 'img/m7-b1.svg', bredd: 440, hojd: 250, beskrivning: 'Tre steg: en sockerbit i vatten, sockermolekyler lossnar och sprids ut mellan vattenmolekylerna, och till slut är sockret jämnt fördelat i hela glaset.', bildtext: 'Sockermolekylerna lossnar och sprids ut mellan vattenmolekylerna. Sockret syns inte, men det finns kvar.' },
        { typ: 'text', text: 'När koksalt löses i vatten drar vattenmolekylerna loss jonerna från saltkristallen. Jonerna sprids sedan ut mellan vattenmolekylerna.' },
        { typ: 'text', text: 'Lösningar behöver inte vara flytande. Luft är en lösning av olika gaser. En homogen legering som mässing är ett exempel på en fast lösning.' },
        { typ: 'rubrik', text: 'En mättad lösning kan inte lösa mer' },
        { typ: 'text', text: 'Det finns en gräns för hur mycket av ett ämne som kan lösas i en viss mängd lösningsmedel vid en bestämd temperatur. Den gränsen kallas ämnets *löslighet*.' },
        { typ: 'text', text: 'Vid 20 °C kan ungefär 36 g koksalt lösas i 100 g vatten. Vid samma temperatur kan ungefär 204 g socker lösas i lika mycket vatten.' },
        { typ: 'text', text: 'När inget mer av ämnet kan lösas är lösningen *mättad|mättad lösning*. Tillsätter man mer blir det liggande på botten. En lösning som kan lösa mer av ämnet är *omättad|omättad lösning*.' },
        // [BILD B2: omättad och mättad lösning, struktur, jämförelse: två bägare med koksaltlösning vid 20 °C, den omättade klar, den mättade med olöst salt på botten, under varje en rad om vad som händer om man tillsätter mer salt]
        { typ: 'figur', namn: 'bild', bild: 'img/m7-b2.svg', bredd: 440, hojd: 216, beskrivning: 'Två bägare med saltlösning: en omättad som kan lösa mer salt och en mättad med olöst salt på botten.', bildtext: 'En mättad lösning kan inte lösa mer. Det som läggs i efter det blir liggande på botten.' },
        { typ: 'text', text: 'En lösning med låg halt av det lösta ämnet kallas *utspädd|utspädd lösning*. En lösning med hög halt kallas *koncentrerad|koncentrerad lösning*. Halten anger hur mycket löst ämne det finns i en viss mängd lösning.' },
        { typ: 'rubrik', text: 'Värme, finfördelning och omrörning gör att ämnen löser sig snabbare' },
        { typ: 'text', text: 'Ett fast ämne löser sig oftast snabbare i varmt vatten eftersom partiklarna rör sig snabbare. Strösocker löser sig snabbare än en sockerbit eftersom en större yta kommer i kontakt med vattnet. Omrörning gör också att sockret löser sig snabbare.' },
        { typ: 'text', text: 'För de flesta fasta ämnen ökar även lösligheten när temperaturen stiger. Vid 100 °C kan ungefär 487 g socker lösas i 100 g vatten.' },
        { typ: 'text', text: 'Koksaltets löslighet förändras däremot mycket lite. Vid 100 °C kan ungefär 39 g koksalt lösas i 100 g vatten.' }
      ]
    },
    {
      id: 'lika-loser-lika', titel: 'Lika löser lika',
      block: [
        { typ: 'rubrik', text: 'Vatten löser salter och polära ämnen' },
        { typ: 'text', text: 'Vattenmolekylen är polär. Den har en svagt positiv sida och en svagt negativ sida.' },
        { typ: 'text', text: 'Vattenmolekylerna dras därför till både positiva och negativa joner. De dras också till andra polära molekyler, till exempel sockermolekyler. Det förklarar varför vatten kan lösa både många salter och socker.' },
        { typ: 'rubrik', text: 'Olja och vatten blandas inte' },
        { typ: 'text', text: 'Oljans molekyler är opolära. Vattenmolekylerna dras mycket starkare till varandra än till oljans molekyler. Därför håller vattenmolekylerna ihop och oljan bildar ett eget lager.' },
        { typ: 'text', text: 'Eftersom oljan har lägre densitet än vattnet lägger den sig överst.' },
        // [BILD B3: lika löser lika, struktur, jämförelse: tre bägare. Vatten och socker: sockret löst, polärt i polärt. Vatten och olja: två lager, vattenmolekylerna håller ihop och oljan ligger överst. Lacknafta och olja: oljan löst, opolärt i opolärt. Under: ”polärt löser polärt” och ”opolärt löser opolärt”]
        { typ: 'figur', namn: 'bild', bild: 'img/m7-b3.svg', bredd: 440, hojd: 216, beskrivning: 'Tre bägare: socker löst i vatten, olja som ligger i ett eget lager på vatten, och olja löst i lacknafta.', bildtext: 'Polära ämnen löser sig i vatten. Opolära ämnen, som olja, löser sig i opolära lösningsmedel som lacknafta.' },
        { typ: 'text', text: 'Fett består också till stor del av opolära molekyler. Det är därför svårt att få bort fettfläckar med enbart vatten.' },
        { typ: 'rubrik', text: 'Opolära ämnen löser sig i opolära lösningsmedel' },
        { typ: 'text', text: 'Fett och olja löser sig i opolära lösningsmedel som lacknafta. Därför används lacknafta för att rengöra penslar som har använts till oljefärg.' },
        { typ: 'text', text: 'Regeln brukar sammanfattas med uttrycket ”*lika löser lika*”. Polära ämnen och många salter löser sig i polära lösningsmedel. Opolära ämnen löser sig i opolära lösningsmedel.' },
        { typ: 'text', text: 'Det orangea färgämnet i morötter är opolärt. Det löser sig i olja men knappt i vatten. Därför blir stekoljan orange när man steker morötter.' }
      ]
    },
    {
      id: 'gaser', titel: 'Gaser kan lösas i vatten',
      block: [
        { typ: 'rubrik', text: 'Kolsyrade drycker innehåller löst koldioxid' },
        { typ: 'text', text: 'I läsk och kolsyrat vatten har koldioxid lösts under högt tryck. När flaskan öppnas sjunker trycket. Då minskar koldioxidens löslighet och en del av gasen lämnar vätskan i form av bubblor.' },
        { typ: 'rubrik', text: 'Fiskar andas syre som är löst i vattnet' },
        { typ: 'text', text: 'När luft kommer i kontakt med vatten löser sig en del av luftens syrgas i vattnet.' },
        { typ: 'text', text: 'Fiskar tar upp det lösta syret genom sina gälar. Tillgången till löst syre är därför avgörande för djurlivet i sjöar och hav.' },
        { typ: 'rubrik', text: 'Gaser löser sig sämre i varmt vatten' },
        { typ: 'text', text: 'Till skillnad från de flesta fasta ämnen löser sig gaser sämre ju varmare vattnet blir.' },
        { typ: 'text', text: 'Vid normalt lufttryck kan en liter sötvatten i jämvikt med luften innehålla ungefär 14,6 mg syre vid 0 °C. Vid 30 °C är motsvarande mängd bara 7,6 mg.' },
        { typ: 'text', text: 'När ett glas kallt vatten står i solen bildas ofta små bubblor på glasets insida. Det är luft som har varit löst i vattnet och som frigörs när temperaturen stiger.' },
        { typ: 'text', text: 'Under en varm sommar kan vattnet i en grund sjö bli så varmt att syret förbrukas snabbare än det tillförs. Då kan syret ta slut och fiskar dö.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En lösning är en homogen blandning av ett lösningsmedel och ett löst ämne. Det lösta ämnet sprids ut som molekyler eller joner.',
          'Lösligheten är hur mycket som kan lösas. En mättad lösning kan inte lösa mer, en omättad kan det. Utspädd och koncentrerad beskriver halten.',
          'Värme, finfördelning och omrörning gör att ett fast ämne löser sig snabbare. Lösligheten ökar oftast med temperaturen, men för koksalt nästan inte alls.',
          'Lika löser lika: polära ämnen och salter löser sig i vatten, opolära ämnen som olja och fett i opolära lösningsmedel som lacknafta.',
          'Gaser kan lösas i vatten, som koldioxid i läsk och syre för fiskar. Gaser löser sig sämre i varmt vatten.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
