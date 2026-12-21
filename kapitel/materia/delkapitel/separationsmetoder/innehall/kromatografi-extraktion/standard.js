/* 📘 STANDARD – ur doc/leveranser/separationsmetoder/Kap1-D8-C-Kromatografi-och-extraktion-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Ämnen löser sig olika bra' },
        { typ: 'text', text: 'Svart tusch kan innehålla flera olika färgämnen. I ett teblad finns många ämnen som ger teet dess färg och smak. Genom att utnyttja att ämnen löser sig olika bra i olika lösningsmedel kan man skilja dem åt.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur *kromatografi* skiljer ämnen åt, och varför ämnena vandrar olika långt',
          'vad *gaskromatografi* och *masspektrometri* är, och hur de används',
          'hur *extraktion* drar ut ett ämne med ett lösningsmedel',
          'hur ett ämne kan flyttas från en vätska till en annan i en *separertratt*'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'kromatografi', titel: 'Kromatografi skiljer ämnen som följer med vätskan olika långt',
      block: [
        { typ: 'rubrik', text: 'Färgen i en tuschpenna består av flera ämnen' },
        { typ: 'text', text: '*Kromatografi* är en separationsmetod som bland annat kan användas för att undersöka vilka färgämnen som ingår i svart tusch.' },
        { typ: 'text', text: 'På ett laboratorium kan man sätta en liten prick med en svart tuschpenna en bit upp på en remsa av filterpapper. Remsans nedre kant ställs i en bägare med vatten. Pricken måste vara ovanför vattenytan.' },
        { typ: 'text', text: 'Vattnet sugs långsamt uppåt i papperet. När vattnet passerar den svarta pricken löser det upp färgämnena och för dem med sig uppåt.' },
        { typ: 'text', text: 'Efter en stund kan det synas flera färgade fläckar på olika höjd. Den svarta färgen bestod alltså av en blandning av flera färgämnen.' },
        { typ: 'text', text: 'Det färdiga papperet med de åtskilda färgfläckarna kallas ett *kromatogram*.' },
        // [BILD C1: kromatografi av svart tusch, förlopp: 1. en svart prick en bit upp på en pappersremsa, remsans nederkant i vatten och pricken ovanför vattenytan, 2. vattnet har sugits upp förbi pricken och färgerna börjar dela sig, 3. det färdiga kromatogrammet med en gul, en röd och en blå fläck på olika höjd]
        { typ: 'figur', namn: 'bild', bild: 'img/m8-c1.svg', bredd: 440, hojd: 222, beskrivning: 'Tre steg: en svart tuschprick på en pappersremsa i vatten, vattnet sugs upp förbi pricken, och färdiga fläckar i gult, rött och blått på olika höjd.', bildtext: 'Färgämnena följer med vattnet olika långt. Den svarta färgen var en blandning.' },
        { typ: 'rubrik', text: 'Ämnena vandrar olika långt eftersom de löser sig olika bra' },
        { typ: 'text', text: 'Ett färgämne som löser sig bra i vattnet och inte fastnar så lätt på papperet följer med vattnet långt upp på remsan.' },
        { typ: 'text', text: 'Ett annat färgämne kan dras starkare till papperet. Det fastnar då oftare och blir kvar längre på samma plats medan vattnet fortsätter uppåt.' },
        { typ: 'text', text: 'Hur långt ett ämne kommer beror alltså både på hur bra det löser sig i vätskan och hur hårt det fastnar på papperet.' },
        { typ: 'text', text: 'Här har regeln ”lika löser lika” betydelse. Eftersom vatten är polärt löser det många polära ämnen bra. Ett färgämne som inte löser sig i vatten blir kvar vid den ursprungliga pricken. Då kan man använda ett annat lösningsmedel, till exempel sprit.' },
        { typ: 'rubrik', text: 'Kromatografi används för att analysera blandningar' },
        { typ: 'text', text: 'Kromatografi används framför allt för att analysera blandningar på laboratorier. Med noggrannare utrustning kan kemister ta reda på både vilka ämnen ett prov innehåller och hur mycket det finns av varje ämne.' },
        { typ: 'text', text: 'Vid dopingprov används kromatografi för att upptäcka förbjudna ämnen hos idrottare. Metoden används också för att upptäcka föroreningar i vatten och mark och för att kontrollera vilka färgämnen som finns i livsmedel.' },
        { typ: 'rubrik', text: 'Gaskromatografi och masspektrometri hittar och känner igen ämnen' },
        { typ: 'text', text: 'På laboratorier används ofta två metoder tillsammans. Den första är *gaskromatografi*. Den bygger på samma idé som kromatografin på papper, men provet förångas först. Gasen förs sedan genom ett mycket långt och tunt rör. Ämnena i provet fastnar olika mycket i röret och kommer därför ut i andra änden vid olika tider. Gaskromatografin skiljer alltså ämnena åt.' },
        { typ: 'text', text: 'Den andra metoden är *masspektrometri*. När ett ämne kommer ut ur röret leds det in i en masspektrometer. Där slås molekylerna sönder i mindre bitar, och instrumentet mäter massan på bitarna. Varje ämne går sönder på sitt eget sätt och ger ett eget mönster. Mönstret fungerar som ett fingeravtryck. Genom att jämföra det med mönster från kända ämnen kan kemisterna ta reda på vilket ämne det är. Masspektrometern känner alltså igen ämnena.' },
        { typ: 'text', text: 'När metoderna kopplas ihop kallas det *GC-⁠MS|GC-MS*. Först skiljer gaskromatografin ämnena åt, och sedan känner masspektrometern igen dem ett i taget. Metoden kan hitta mycket små mängder av ett ämne. Den används vid dopingkontroller, för att hitta gifter och föroreningar i miljön, och inom kriminaltekniken, till exempel för att ta reda på vilken narkotika ett beslag innehåller eller om en brand har startats med bensin.' },
        // [BILD C3: ny m8-c3, GC-MS. Modell i tre steg från vänster till höger, som punkter under varandra om bredden kräver det (12 px-regeln). 1: ”gaskromatograf”: ett prov förångas och går in i ett långt hoprullat rör; ut kommer tre små moln i olika färg efter varandra, märkta ”ämnena kommer ut vid olika tider”. 2: ”masspektrometer”: ett av molnen går in i en låda där molekylen ritas sönder i några bitar. 3: ”mönster”: ett enkelt stapeldiagram utan siffror med 5–6 staplar av olika höjd, märkt ”ämnets fingeravtryck”. Alt: ”Ett prov förångas och går genom ett långt rör, där ämnena kommer ut vid olika tider. Varje ämne slås sönder i en masspektrometer och ger ett eget mönster av staplar, som ett fingeravtryck.” Bildtext Standard: ”Gaskromatografin skiljer ämnena åt, masspektrometern känner igen dem.” Bildtext Enkel: ”Först sorteras ämnena, sedan känns de igen.”]
        { typ: 'figur', namn: 'bild', bild: 'img/m8-c3.svg', bredd: 440, hojd: 232, beskrivning: 'Ett prov förångas och går genom ett långt rör, där ämnena kommer ut vid olika tider. Varje ämne slås sönder i en masspektrometer och ger ett eget mönster av staplar, som ett fingeravtryck.', bildtext: 'Gaskromatografin skiljer ämnena åt, masspektrometern känner igen dem.' }
      ]
    },
    {
      id: 'extraktion', titel: 'Extraktion drar ut ett ämne med hjälp av ett lösningsmedel',
      block: [
        { typ: 'rubrik', text: 'Kaffe och te är exempel på extraktion' },
        { typ: 'text', text: 'Vid *extraktion* använder man ett lösningsmedel för att dra ut ett eller flera ämnen ur en blandning. De ämnen som man vill få fram löser sig i lösningsmedlet, medan andra ämnen blir kvar.' },
        { typ: 'text', text: 'När man brygger kaffe fungerar det varma vattnet som lösningsmedel. Vattnet löser ut smakämnen och färgämnen ur kaffepulvret. De delar av kaffepulvret som inte löser sig blir kvar som kaffesump.' },
        { typ: 'text', text: 'Vid kaffebryggning kombineras alltså två separationsmetoder. Först extraheras smakämnena och färgämnena ur kaffepulvret. Sedan skiljs kaffet från kaffesumpen genom filtrering.' },
        { typ: 'text', text: 'När man brygger te sker samma sak. Det varma vattnet löser ut ämnen ur tebladen, medan själva bladen blir kvar i tepåsen eller tesilen.' },
        { typ: 'text', text: 'Även vid framställning av socker används extraktion. Sockerbetor skärs i tunna strimlor och sockret extraheras med varmt vatten.' },
        { typ: 'rubrik', text: 'Lösningsmedlet väljs efter lika löser lika' },
        { typ: 'text', text: 'Vilket lösningsmedel som passar bäst beror på egenskaperna hos det ämne som ska extraheras.' },
        { typ: 'text', text: 'Vattenlösliga ämnen kan extraheras med vatten. Fettlösliga ämnen kan i stället extraheras med olja eller något annat opolärt lösningsmedel.' },
        { typ: 'text', text: 'Det orangea färgämnet i morötter är opolärt och löser sig därför mycket bättre i olja än i vatten. När morötter steks extraheras en del av färgämnet ur morötterna och övergår till stekoljan. Det är därför oljan blir orange.' }
      ]
    },
    {
      id: 'tva-vatskor', titel: 'Ett ämne kan flytta från en vätska till en annan',
      block: [
        { typ: 'rubrik', text: 'Två vätskor som inte blandas kan användas' },
        { typ: 'text', text: 'Extraktion kan också användas för att skilja ett löst ämne från en vätska med hjälp av en annan vätska. De båda vätskorna måste då kunna bilda skilda lager, som vatten och olja.' },
        { typ: 'text', text: 'På ett laboratorium används en *separertratt*. Det är ett kärl med en öppning upptill och en kran i botten.' },
        { typ: 'text', text: 'I separertratten kan man till exempel ha vatten med ett blått färgämne och en opolär vätska. Om färgämnet löser sig bättre i den opolära vätskan går en stor del av det över dit när vätskorna skakas tillsammans.' },
        { typ: 'text', text: 'När blandningen får stå bildas åter två lager. Den opolära vätskan har blivit blå och vattnet kan ha blivit nästan färglöst.' },
        { typ: 'text', text: 'Genom att öppna kranen kan man tappa ut det undre lagret. Det övre lagret blir kvar i separertratten.' },
        // [BILD C2: extraktion i en separertratt, förlopp: 1. separertratten med en färglös opolär vätska överst och blått vatten underst, 2. tratten skakas med proppen i, 3. två lager igen, nu är den opolära vätskan blå och vattnet nästan färglöst, 4. kranen öppnas och vattnet tappas ut i en bägare medan det blå lagret blir kvar]
        { typ: 'figur', namn: 'bild', bild: 'img/m8-c2.svg', bredd: 440, hojd: 250, beskrivning: 'Fyra steg med en separertratt: en färglös opolär vätska över blått vatten, tratten skakas, den opolära vätskan har blivit blå och vattnet nästan färglöst, och vattnet tappas ut genom kranen.', bildtext: 'Färgämnet löser sig bättre i den opolära vätskan och flyttar dit. Lagren tappas ut var för sig.' },
        { typ: 'rubrik', text: 'Metoden används för att rena och framställa ämnen' },
        { typ: 'text', text: 'Med hjälp av extraktion kan man ta bort föroreningar ur vatten. Inom industrin används metoden också för att framställa och rena doftämnen och läkemedel.' },
        { typ: 'text', text: 'Både kromatografi och extraktion bygger på att ämnen löser sig olika bra i olika lösningsmedel.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Vid kromatografi följer ämnena i en blandning med en vätska olika långt på ett papper. Resultatet kallas ett kromatogram.',
          'Ett ämne som löser sig bra i vätskan och fastnar lite på papperet kommer långt. Ett ämne som fastnar mer stannar tidigare.',
          'Kromatografi används främst för analys, till exempel vid dopingprov och kontroll av livsmedel.',
          'Gaskromatografi skiljer ämnen åt i gasform. Masspektrometri känner igen ett ämne på mönstret när molekylerna slås sönder. Tillsammans kallas metoderna GC-⁠MS och används vid dopingkontroller, miljöanalyser och kriminalteknik.',
          'Vid extraktion drar ett lösningsmedel ut ett ämne ur en blandning, som när man brygger kaffe. Lösningsmedlet väljs efter lika löser lika.',
          'I en separertratt kan ett ämne flyttas från en vätska till en annan som det löser sig bättre i. Lagren tappas sedan ut var för sig.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
