/* 📘 STANDARD – ur doc/leveranser/amnens-egenskaper/Kap1-D6-D-Magnetism-och-analys-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En magnet och ett reagens kan avslöja ämnen' },
        { typ: 'text', text: 'En magnet kan hjälpa oss att skilja järn från aluminium. En kemisk reaktion kan avslöja om en osynlig gas är koldioxid. Genom att undersöka både fysikaliska och kemiska egenskaper kan vi identifiera ämnen som är svåra att skilja åt med ögat.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vilka tre vanliga metaller som är *magnetiska|magnetisk* och hur magnetism används för att analysera ämnen',
          'skillnaden mellan *fysikaliska egenskaper|fysikalisk egenskap* och *kemiska egenskaper|kemisk egenskap*',
          'vad ett *reagens* är, hur de tre gasproven går till och hur analyser används i vardagen'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'magnetism', titel: 'Järn, kobolt och nickel dras till en magnet',
      block: [
        { typ: 'rubrik', text: 'Tre vanliga metaller är magnetiska' },
        { typ: 'text', text: 'Ett ämne som tydligt dras till en magnet kallas *magnetiskt|magnetisk*. De tre vanliga metaller som dras till en magnet vid rumstemperatur är järn, kobolt och nickel.' },
        { typ: 'text', text: 'Stål består till största delen av järn. Därför dras också många föremål av stål till en magnet, till exempel spikar, skruvar och gem.' },
        { typ: 'text', text: 'De flesta andra metaller, som aluminium, koppar, silver och guld, dras inte märkbart till en vanlig magnet. Att ett ämne är en metall betyder alltså inte att det är magnetiskt.' },
        // [BILD D1: vilka metaller som dras till en magnet, struktur: en magnet i mitten, till vänster järn, kobolt, nickel och stål som dras till den, till höger aluminium, koppar, silver och guld som ligger kvar, namn under varje bit]
        { typ: 'figur', namn: 'bild', bild: 'img/m6-d1.svg', bredd: 440, hojd: 196, beskrivning: 'En magnet med järn, kobolt, nickel och stål som dras till den, och aluminium, koppar, silver och guld som inte gör det.', bildtext: 'Järn, kobolt och nickel dras till en magnet, och stål som mest är järn. De flesta andra metaller gör det inte.' },
        { typ: 'rubrik', text: 'En magnet kan sortera och avslöja ämnen' },
        { typ: 'text', text: 'Magnetism är en egenskap som kan användas för att analysera ett ämne. Om en grå metallbit dras till en magnet kan den vara av järn. Däremot kan man utesluta att den består av rent aluminium.' },
        { typ: 'text', text: 'Magnetism kan också användas för att skilja olika ämnen åt. På en återvinningsanläggning kan stora magneter lyfta ut burkar av stål ur en blandning av metallskrot. Aluminiumburkarna blir kvar och kan sorteras på annat sätt.' },
        { typ: 'text', text: 'Samma princip används i ett vanligt skolförsök. Om järnfilspån blandas med svavelpulver kan en magnet dra ut järnfilspånen ur blandningen. Svavlet blir kvar.' },
        // [BILD D2: en magnet skiljer järn från svavel, förlopp: 1. en blandning av grå järnfilspån och gult svavelpulver på ett papper, 2. en magnet förs över blandningen, 3. järnfilspånen fastnar på magneten och det gula svavlet ligger kvar]
        { typ: 'figur', namn: 'bild', bild: 'img/m6-d2.svg', bredd: 440, hojd: 172, beskrivning: 'Tre steg: en blandning av grå järnfilspån och gult svavelpulver, en magnet förs över, och järnet fastnar på magneten medan svavlet ligger kvar.', bildtext: 'Magneten drar ut järnet ur blandningen. Svavlet blir kvar.' }
      ]
    },
    {
      id: 'egenskaper', titel: 'Många egenskaper skiljer ämnen åt',
      block: [
        { typ: 'rubrik', text: 'Ämnen kan beskrivas med många egenskaper' },
        { typ: 'text', text: 'Smältpunkt, kokpunkt, densitet och magnetism är bara några av de egenskaper som kan användas för att känna igen ett ämne.' },
        { typ: 'text', text: 'Färg, lukt, glans och hårdhet är andra exempel. Man kan också undersöka hur lätt ett ämne löser sig i vatten och hur bra det leder elektrisk ström och värme.' },
        { typ: 'text', text: 'Dessa egenskaper kallas *fysikaliska egenskaper|fysikalisk egenskap*. De kan undersökas utan att ämnet omvandlas till ett nytt ämne.' },
        { typ: 'text', text: 'Ett ämnes *kemiska egenskaper|kemisk egenskap* beskriver hur det reagerar med andra ämnen. Till dem hör bland annat om ämnet kan brinna och om det är frätande.' },
        { typ: 'text', text: 'I laborationssalen smakar man aldrig på ett ämne. Om läraren har bedömt att det är säkert att undersöka lukten fläktar man försiktigt lite luft mot näsan med handen. Man håller aldrig näsan direkt över kärlet.' },
        { typ: 'rubrik', text: 'Flera egenskaper tillsammans ger ett säkert svar' },
        { typ: 'text', text: 'En enda egenskap räcker sällan för att avgöra vilket ämne man har. En blank, grå metallbit kan till exempel vara av både järn och aluminium.' },
        { typ: 'text', text: 'Om metallbiten dras till en magnet och har densiteten 7,9 g/cm³ är den troligen av järn. Om den inte dras till en magnet och har densiteten 2,7 g/cm³ är den troligen av aluminium.' },
        { typ: 'text', text: 'Det är här det naturvetenskapliga arbetssättet kommer in. Utifrån sin hypotes väljer man vilka egenskaper som ska undersökas. Sedan jämför man resultaten med de egenskaper som ämnet är känt för att ha.' }
      ]
    },
    {
      id: 'reagens', titel: 'Reagens visar att ett visst ämne finns',
      block: [
        { typ: 'rubrik', text: 'Ett reagens reagerar med ett bestämt ämne' },
        { typ: 'text', text: 'Ibland är det svårt att identifiera ett ämne genom att undersöka dess fysikaliska egenskaper. Då kan man använda en kemisk reaktion.' },
        { typ: 'text', text: 'Ett *reagens* är ett ämne som ger en tydlig reaktion med ett visst ämne som man söker efter. Reaktionen kan till exempel göra att en lösning ändrar färg eller blir grumlig.' },
        { typ: 'text', text: 'Genom att känna till hur reagenset reagerar kan man avgöra om det sökta ämnet finns i ett prov.' },
        { typ: 'rubrik', text: 'Tre gasprov visar vilken gas det är' },
        { typ: 'text', text: 'Koldioxid, syrgas och vätgas är färglösa gaser. De ser likadana ut men reagerar på olika sätt.' },
        { typ: 'text', text: 'Koldioxid kan påvisas med *kalkvatten*, en klar och färglös lösning. När koldioxid leds ner i kalkvattnet bildas ett vitt fast ämne som gör vätskan grumlig. Kalkvatten är alltså ett reagens på koldioxid.' },
        { typ: 'text', text: 'Syrgas kan påvisas med en *glödande trästicka*. När stickan förs ner i syrgas flammar den upp och börjar brinna igen. Det beror på att syrgas underlättar förbränning.' },
        { typ: 'text', text: 'Vätgas kan påvisas med *knallgasprovet*. När en brinnande tändsticka hålls vid mynningen av ett provrör med vätgas blandad med luft hörs en liten smäll. Den uppstår när vätgasen reagerar snabbt med luftens syrgas.' },
        // [BILD D3: de tre gasproven, struktur: tre provrör bredvid varandra. Koldioxid: gasen leds ner i kalkvatten som blir grumligt vitt. Syrgas: en glödande trästicka flammar upp i provröret. Vätgas: en brinnande tändsticka vid mynningen och ordet ”poff”. Gasens namn över varje provrör och vad som syns under]
        { typ: 'figur', namn: 'bild', bild: 'img/m6-d3.svg', bredd: 440, hojd: 238, beskrivning: 'Tre provrör: koldioxid gör kalkvatten grumligt, en glödande trästicka flammar upp i syrgas, och vätgas ger en liten smäll när en tändsticka hålls vid mynningen.', bildtext: 'Tre färglösa gaser avslöjas av tre olika prov.' },
        { typ: 'text', text: 'Gasproven görs bara med små mängder i provrör och tillsammans med läraren.' },
        { typ: 'rubrik', text: 'Analyser används varje dag' },
        { typ: 'text', text: 'Inom sjukvården används reagensstickor som ändrar färg när det finns socker i ett urinprov. Ett graviditetstest påvisar ett särskilt hormon i urinen.' },
        { typ: 'text', text: 'Inom idrotten används dopingprov för att upptäcka förbjudna ämnen. Kemister analyserar också dricksvatten, luft och mark för att upptäcka föroreningar.' },
        { typ: 'text', text: 'Genom att undersöka ett ämnes egenskaper, en i taget och flera tillsammans, kan man ta reda på vilket ämne det är.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Järn, kobolt och nickel är de tre vanliga metaller som dras till en magnet. Stål är mest järn och dras också. Aluminium, koppar, silver och guld gör det inte.',
          'En magnet kan användas både för att analysera ett ämne och för att skilja ämnen åt, till exempel järn från svavel.',
          'Fysikaliska egenskaper kan undersökas utan att ämnet förändras. Kemiska egenskaper beskriver hur ämnet reagerar. Flera egenskaper tillsammans ger ett säkrare svar.',
          'Ett reagens ger en tydlig reaktion med ett visst ämne. Kalkvatten grumlas av koldioxid, en glödande trästicka flammar upp i syrgas och vätgas ger en liten smäll i knallgasprovet.',
          'Analyser används i vardagen, till exempel i sjukvården, vid dopingprov och vid kontroll av dricksvatten.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
