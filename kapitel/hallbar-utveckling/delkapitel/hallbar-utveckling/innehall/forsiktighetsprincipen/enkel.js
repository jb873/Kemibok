/* 📗 ENKEL – ur doc/leveranser/hallbar-utveckling/Kap4-D1-C-Forsiktighetsprincipen-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det kan ta lång tid att upptäcka att ett ämne är skadligt' },
        { typ: 'text', text: 'Ibland använder människor ett ämne i många år innan någon upptäcker att det är farligt. Då har skadan ofta redan hänt. Försiktighetsprincipen är ett sätt att undvika det. Den säger att man ska vara försiktig redan när man misstänker att något kan vara farligt, och inte vänta tills man vet säkert.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad *försiktighetsprincipen* är och var den finns i svensk lag',
          'vad asbest, freoner och DDT visar om att vänta för länge',
          'hur principen används för PFAS i dag'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'grundtanken', titel: 'Man ska förebygga skador även när riskerna är osäkra',
      block: [
        { typ: 'rubrik', text: 'Var försiktig redan när du misstänker en risk' },
        { typ: 'text', text: '*Försiktighetsprincipen* betyder att man ska förhindra skador på människor och natur, även om forskarna inte är säkra på hur farligt något är. Om det finns skäl att tro att ett ämne kan skada, ska man göra något redan då. Man ska alltså inte vänta på att allt är bevisat.' },
        { typ: 'text', text: 'Det man gör kallas en *försiktighetsåtgärd*. Ett exempel är att släppa ut mindre av ett ämne medan forskarna undersöker det.' },
        { typ: 'rubrik', text: 'Det kan vara för sent att vänta på bevis' },
        { typ: 'text', text: 'Det kan ta många år att bevisa att ett ämne är farligt. En sjukdom kan komma långsamt, kanske efter tjugo eller trettio år. Under tiden kan ämnet spridas över stora områden. Om man väntar tills allt är bevisat kan det vara för sent. Då har skadan redan hänt, och den kan vara svår att laga.' },
        // [BILD C1: att vänta på bevis eller agera i tid, förlopp med numrerade steg]
        { typ: 'figur', namn: 'bild', bild: 'img/h1-c1.svg', bredd: 440, hojd: 212, beskrivning: 'Två tidslinjer. Utan försiktighet: misstanke, ämnet används och sprids i många år, sedan bevis och förbud. Med försiktighet: misstanke, försiktighetsåtgärd direkt, forskningen fortsätter.', bildtext: 'Överst väntar man på bevis, och under tiden sprids ämnet. Underst är man försiktig direkt.' },
        { typ: 'rubrik', text: 'Principen står i lagen' },
        { typ: 'text', text: 'I Sverige finns försiktighetsprincipen i en lag som heter *miljöbalken*. Den lagen ska skydda människors hälsa och miljön. Den som använder eller säljer kemiska produkter måste vara försiktig redan när det finns skäl att tro att något kan skada. Hur försiktig man måste vara beror på hur stor risken är.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: man ska vara försiktig redan när man misstänker en risk, inte vänta tills skadan är bevisad.' }
      ]
    },
    {
      id: 'historien', titel: 'Historien visar vad som händer när man inte är försiktig',
      block: [
        { typ: 'rubrik', text: 'Tre ämnen som användes för länge' },
        { typ: 'text', text: 'Här kommer tre ämnen som användes i många år innan man förstod hur farliga de var. De visar vad som kan hända när man väntar för länge.' },
        { typ: 'rubrik', text: 'Asbest gav lungsjukdomar' },
        { typ: 'text', text: '*Asbest* är mineral som består av små fibrer. Asbest användes länge i hus, som isolering och skydd mot brand. Men om fibrerna lossnar kan man andas in dem. Då kan man få allvarliga sjukdomar i lungorna. Sjukdomen kan komma flera årtionden senare. I Sverige förbjöds asbest i början av 1980-talet.' },
        { typ: 'rubrik', text: 'Freoner skadade ozonlagret' },
        { typ: 'text', text: '*Freoner|freon* är gaser som fanns i kylskåp och sprayflaskor. Länge trodde man att de var ofarliga. Sedan upptäckte forskare att freonerna steg högt upp i luften och förstörde en del av *ozonlagret|ozonskiktet*. Ozonlagret skyddar oss mot solens farliga ultravioletta strålning. År 1987 kom världens länder överens om att sluta använda sådana ämnen, steg för steg.' },
        { typ: 'rubrik', text: 'DDT samlades i djuren' },
        { typ: 'text', text: '*DDT* användes för att döda insekter. DDT bryts ner mycket långsamt och stannar länge i naturen. Ämnet fördes vidare när djur åt varandra. En sådan kedja, där varje djur blir mat åt nästa, kallas en *näringskedja*. En rovfågel äter många bytesdjur, och därför fick den i sig mycket DDT. Hos vissa rovfåglar blev äggskalen tunna, och äggen gick sönder när fåglarna ruvade. I Sverige förbjöds DDT på 1970-talet.' },
        // [BILD C2: DDT i en näringskedja, förlopp med numrerade steg]
        { typ: 'figur', namn: 'bild', bild: 'img/h1-c2.svg', bredd: 440, hojd: 226, beskrivning: 'En näringskedja i fyra steg: insekter och plankton, små fiskar, större fiskar, rovfågel. Prickar visar att mängden DDT ökar för varje steg. Under rovfågeln ett ägg med tunt sprucket skal.', bildtext: 'Varje djur äter många av djuren före. Därför blir det mer och mer DDT, och mest i rovfågeln.' }
      ]
    },
    {
      id: 'pfas', titel: 'PFAS är ett exempel där principen används i dag',
      block: [
        { typ: 'rubrik', text: 'PFAS finns i många saker' },
        { typ: 'text', text: '*PFAS* är ett namn på en stor grupp ämnen. Det finns tusentals olika. Vissa PFAS gör att vatten och fett inte fastnar, till exempel på regnkläder och pizzakartonger. PFAS har också funnits i stekpannor och i skum som används för att släcka bränder.' },
        { typ: 'rubrik', text: 'PFAS försvinner inte' },
        { typ: 'text', text: 'PFAS är mycket svåra att bryta ner. När de har kommit ut i naturen stannar de kvar länge. Man har hittat PFAS i jorden, i dricksvattnet och i människors blod.' },
        // [BILD C3: hur PFAS sprids från produkter till människor, förlopp med numrerade steg]
        { typ: 'figur', namn: 'bild', bild: 'img/h1-c3.svg', bredd: 440, hojd: 186, beskrivning: 'Fyra steg: produkter som regnjacka, stekpanna, pizzakartong och brandskum, sedan jord och vatten, dricksvatten och människors blod. PFAS bryts nästan inte ner.', bildtext: 'PFAS går från sakerna vi använder ut i naturen, in i dricksvattnet och vidare till oss.' },
        { typ: 'rubrik', text: 'Man agerar innan man vet allt' },
        { typ: 'text', text: 'För de flesta PFAS vet man inte exakt hur farliga de är. Det skulle ta mycket lång tid att undersöka tusentals ämnen ett och ett. Därför arbetar myndigheterna med att begränsa hela gruppen på en gång. Vissa PFAS är redan begränsade. Så kan utsläppen minska medan forskarna fortsätter att undersöka ämnena. Det är försiktighetsprincipen: det är bättre att vara försiktig för tidigt än att upptäcka skadan för sent.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Försiktighetsprincipen betyder att man ska vara försiktig redan när man misstänker att något kan skada, och inte vänta på bevis.',
          'Principen står i en svensk lag som heter miljöbalken.',
          'Asbest, freoner och DDT användes länge innan man förstod hur farliga de var. Asbest gav lungsjukdomar, freoner skadade ozonlagret och DDT samlades i djuren.',
          'PFAS är tusentals ämnen som är svåra att bryta ner. Nu försöker man begränsa hela gruppen, fast man inte vet allt om dem.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
