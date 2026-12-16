/* 📗 ENKEL – ur doc/leveranser/amnens-egenskaper/Kap1-D6-D-Magnetism-och-analys-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En magnet och ett reagens kan avslöja ämnen' },
        { typ: 'text', text: 'En järnbit och en aluminiumbit kan se nästan likadana ut. Men håll en magnet mot dem, så ser du skillnad direkt. Och koldioxid syns inte alls, men den kan avslöjas av en vätska som blir grumlig. I den här texten lär du dig sådana knep.' },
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
        { typ: 'rubrik', text: 'Tre metaller' },
        { typ: 'text', text: 'Något som dras till en magnet är *magnetiskt|magnetisk*. Tre vanliga metaller är magnetiska: järn, kobolt och nickel. Stål är mest järn. Därför fastnar spikar, skruvar och gem på en magnet.' },
        { typ: 'rubrik', text: 'Inte alla metaller' },
        { typ: 'text', text: 'De flesta metaller dras inte till en magnet. Aluminium, koppar, silver och guld fastnar inte. En metall är alltså inte alltid magnetisk.' },
        // [BILD D1: vilka metaller som dras till en magnet, struktur: en magnet i mitten, till vänster järn, kobolt, nickel och stål som dras till den, till höger aluminium, koppar, silver och guld som ligger kvar, namn under varje bit]
        { typ: 'figur', namn: 'bild', bild: 'img/m6-d1.svg', bredd: 440, hojd: 196, beskrivning: 'En magnet med järn, kobolt, nickel och stål som dras till den, och aluminium, koppar, silver och guld som inte gör det.', bildtext: 'Fyra fastnar, fyra fastnar inte.' },
        { typ: 'rubrik', text: 'Magneten avslöjar' },
        { typ: 'text', text: 'Om en grå metallbit fastnar på en magnet kan den vara järn. Den kan inte vara aluminium.' },
        { typ: 'rubrik', text: 'Magneten sorterar' },
        { typ: 'text', text: 'Magneter kan också skilja ämnen åt. På en återvinningscentral lyfter stora magneter upp stålburkar ur skrotet. Aluminiumburkarna blir kvar.' },
        { typ: 'text', text: 'Så här skiljer du järn från svavel:' },
        { typ: 'numrerad', punkter: [
          'Blanda grått järnfilspån med gult svavelpulver.',
          'För en magnet över blandningen.',
          'Järnet fastnar på magneten.',
          'Det gula svavlet blir kvar.'
        ] },
        // [BILD D2: en magnet skiljer järn från svavel, förlopp: 1. en blandning av grå järnfilspån och gult svavelpulver på ett papper, 2. en magnet förs över blandningen, 3. järnfilspånen fastnar på magneten och det gula svavlet ligger kvar]
        { typ: 'figur', namn: 'bild', bild: 'img/m6-d2.svg', bredd: 440, hojd: 172, beskrivning: 'Tre steg: en blandning av grå järnfilspån och gult svavelpulver, en magnet förs över, och järnet fastnar på magneten medan svavlet ligger kvar.', bildtext: 'Följ siffrorna. Magneten sorterar.' }
      ]
    },
    {
      id: 'egenskaper', titel: 'Många egenskaper skiljer ämnen åt',
      block: [
        { typ: 'rubrik', text: 'Fysikaliska egenskaper' },
        { typ: 'text', text: 'Ett ämne har många egenskaper. Färg, lukt, glans och hårdhet. Om det löser sig i vatten. Om det leder ström och värme. Smältpunkt, kokpunkt och densitet hör också hit.' },
        { typ: 'text', text: 'Sådana egenskaper kan du undersöka utan att ämnet blir ett nytt ämne. De kallas *fysikaliska egenskaper|fysikalisk egenskap*.' },
        { typ: 'rubrik', text: 'Kemiska egenskaper' },
        { typ: 'text', text: 'Andra egenskaper handlar om hur ämnet reagerar med andra ämnen, till exempel om det kan brinna eller är frätande. De kallas *kemiska egenskaper|kemisk egenskap*.' },
        { typ: 'rubrik', text: 'Smaka aldrig' },
        { typ: 'text', text: 'I laborationssalen smakar du aldrig på något. Om läraren säger att du får lukta, fläktar du lite luft mot näsan med handen. Du sticker aldrig ner näsan i kärlet.' },
        { typ: 'rubrik', text: 'Flera egenskaper ger säkrare svar' },
        { typ: 'text', text: 'En egenskap räcker sällan. En blank grå metallbit kan vara järn eller aluminium. Om den fastnar på en magnet och har densiteten 7,9 g/cm³ är den troligen järn. Om den inte fastnar och har densiteten 2,7 g/cm³ är den troligen aluminium.' },
        { typ: 'text', text: 'Vilka egenskaper du ska undersöka väljer du utifrån din hypotes.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: ett ämne känns igen på sina egenskaper, och ju fler egenskaper du undersöker, desto säkrare blir svaret.' }
      ]
    },
    {
      id: 'reagens', titel: 'Reagens visar att ett visst ämne finns',
      block: [
        { typ: 'rubrik', text: 'Ett reagens' },
        { typ: 'text', text: 'Ibland räcker det inte att titta och mäta. Då kan du använda en kemisk reaktion. Ett *reagens* är ett ämne som reagerar på ett tydligt sätt med just det ämne du letar efter. Det kan till exempel byta färg eller bli grumligt.' },
        { typ: 'rubrik', text: 'Tre gasprov' },
        { typ: 'text', text: 'Koldioxid, syrgas och vätgas ser likadana ut. De är osynliga. Men de reagerar olika.' },
        { typ: 'text', text: '*Kalkvatten* avslöjar koldioxid. Kalkvatten är klart. När du bubblar ner koldioxid i det blir det grumligt och vitt.' },
        { typ: 'text', text: 'En *glödande trästicka* avslöjar syrgas. Blås ut en brinnande sticka så att den bara glöder. För ner den i syrgas. Då flammar den upp och brinner igen.' },
        { typ: 'text', text: '*Knallgasprovet* avslöjar vätgas. Håll en brinnande tändsticka vid öppningen av ett provrör med vätgas och luft. Det hörs ett litet ”poff”.' },
        // [BILD D3: de tre gasproven, struktur: tre provrör bredvid varandra. Koldioxid: gasen leds ner i kalkvatten som blir grumligt vitt. Syrgas: en glödande trästicka flammar upp i provröret. Vätgas: en brinnande tändsticka vid mynningen och ordet ”poff”. Gasens namn över varje provrör och vad som syns under]
        { typ: 'figur', namn: 'bild', bild: 'img/m6-d3.svg', bredd: 440, hojd: 238, beskrivning: 'Tre provrör: koldioxid gör kalkvatten grumligt, en glödande trästicka flammar upp i syrgas, och vätgas ger en liten smäll när en tändsticka hålls vid mynningen.', bildtext: 'Kalkvatten, glödande sticka och knallgasprov.' },
        { typ: 'text', text: 'Gasproven gör du bara med små mängder och tillsammans med läraren.' },
        { typ: 'rubrik', text: 'Analyser i vardagen' },
        { typ: 'text', text: 'Sådana analyser används hela tiden. På vårdcentralen visar en sticka om det finns socker i urinen. Ett graviditetstest visar om ett visst hormon finns. Idrottare lämnar dopingprov. Och kemister kontrollerar att dricksvattnet är rent.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Järn, kobolt och nickel är magnetiska. De flesta andra metaller är det inte.',
          'En magnet kan avslöja järn och skilja järn från andra ämnen.',
          'Fysikaliska egenskaper kan undersökas utan att ämnet ändras. Kemiska egenskaper handlar om hur ämnet reagerar.',
          'Ett reagens avslöjar ett visst ämne. Kalkvatten blir grumligt av koldioxid, en glödande sticka flammar upp i syrgas och vätgas säger ”poff”.',
          'Analyser används i vården, i idrotten och för att kontrollera dricksvatten.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
