/* 📗 ENKEL – ur doc/leveranser/hallbar-utveckling/Kap4-D4-F-Atervinning-och-livscykelanalys-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En gammal mobiltelefon kan bli råvara till en ny' },
        { typ: 'text', text: 'Många har en gammal mobil liggande i en låda hemma. I mobilen finns metaller som har brutits i gruvor runt om i världen. Metallerna finns kvar fast mobilen är trasig. Om de tas tillvara behövs färre nya gruvor.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'skillnaden mellan en *linjär ekonomi* och en *cirkulär ekonomi*',
          'hur *avfallstrappan* hjälper oss att hushålla med resurser',
          'varför vissa material är lättare att återvinna än andra',
          'hur en *livscykelanalys* används för att jämföra produkter'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'kretsekonomi', titel: 'Resurserna kan användas flera gånger',
      block: [
        { typ: 'rubrik', text: 'Rak linje eller kretslopp' },
        { typ: 'text', text: 'Förr tänkte man ofta så här: vi tar något ur naturen, gör en sak av det, använder saken och slänger den. Det är som en rak linje. Det kallas *linjär ekonomi*. Då tar resurserna slut, och soporna blir fler och fler.' },
        { typ: 'text', text: 'I en *cirkulär ekonomi* gör man i stället som naturen. Saker används länge, lagas och används igen. När de inte går att använda längre blir materialet till nya saker. Atomerna försvinner aldrig. Men det är mycket lättare att använda dem igen om de finns samlade än om de har spridits ut.' },
        // [BILD F1: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-f1.svg', bredd: 440, hojd: 300, beskrivning: 'Linjär och cirkulär ekonomi. Linjär: råvaror, tillverkning, användning och avfall på en rak linje. Cirkulär: tillverkning, användning, reparera och återanvända, materialåtervinning och tillbaka till tillverkningen i en slinga.', bildtext: 'Överst blir allt avfall. Nederst går materialet runt igen.' },
        { typ: 'rubrik', text: 'Avfallstrappan' },
        { typ: 'text', text: '*Avfallstrappan* visar vad som är bäst att göra med saker vi inte vill ha. Det bästa står överst:' },
        { typ: 'numrerad', punkter: [
          'Förebygga: köp mindre, laga det som går sönder och släng inte mat i onödan.',
          'Återanvända: köp begagnat eller ge bort det du inte behöver.',
          '*Materialåtervinning*: materialet blir nya saker.',
          '*Energiåtervinning*: soporna eldas, och värmen värmer upp hus.',
          '*Deponering*: soporna läggs på en soptipp. Det är det sämsta.'
        ] },
        // [BILD F2: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-f2.svg', bredd: 440, hojd: 282, beskrivning: 'Avfallstrappan i fem steg uppifrån: förebygga, återanvända, materialåtervinning, energiåtervinning och deponering. Ju högre upp, desto mindre resurser och energi går åt.', bildtext: 'Börja högst upp. Bäst är att inte göra något avfall alls.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: det bästa är att inte skapa sopor alls, och det näst bästa är att använda saker igen.' }
      ]
    },
    {
      id: 'atervinning', titel: 'Olika material är olika lätta att återvinna',
      block: [
        { typ: 'rubrik', text: 'Metall och glas går att återvinna om och om igen' },
        { typ: 'text', text: 'Metall kan smältas om hur många gånger som helst. Metallatomerna finns ju kvar. Att göra en ny aluminiumburk av en gammal kräver bara en tjugondel av energin jämfört med att göra den av malm. Glas kan också smältas om utan att bli sämre. Därför finns det pant på burkar och flaskor. I Sverige kommer ungefär nio av tio pantburkar tillbaka.' },
        { typ: 'text', text: 'En mobil innehåller ett tjugotal metaller. Några är sällsynta, och några är giftiga. Därför ska mobilen lämnas in som elavfall och inte slängas i soporna.' },
        { typ: 'rubrik', text: 'Papper, plast och kläder är svårare' },
        { typ: 'punkter', punkter: [
          'Papper kan återvinnas 5–7 gånger. Varje gång blir fibrerna kortare, och till sist håller de inte ihop.',
          'Plast blir lite sämre varje gång den smälts om. Olika sorters plast är svåra att blanda.',
          'Kläder är svårast. En tröja kan vara gjord av både bomull och plastfibrer som är svåra att skilja åt. Sedan 2025 ska kläder och tyger samlas in för sig i hela EU.'
        ] },
        // [BILD F3: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-f3.svg', bredd: 440, hojd: 316, beskrivning: 'Fyra material med förstoringar: en aluminiumburk med metallatomer, ett papper med korta och långa fibrer, en plastflaska med polymerkedjor och ett klädesplagg med blandade fibrer av bomull och polyester.', bildtext: 'Metall går lätt att återvinna. Papper, plast och kläder är svårare.' }
      ]
    },
    {
      id: 'livscykelanalys', titel: 'En livscykelanalys visar produktens miljöpåverkan',
      block: [
        { typ: 'rubrik', text: 'Hela livet räknas' },
        { typ: 'text', text: 'En *livscykelanalys* följer en sak genom hela livet:' },
        { typ: 'numrerad', punkter: [
          'Råvaran tas fram.',
          'Saken tillverkas.',
          'Saken transporteras till affären.',
          'Någon använder den.',
          'Den blir avfall.'
        ] },
        { typ: 'text', text: 'I varje steg räknar man hur mycket energi och vatten som går åt och hur mycket som släpps ut. Olika växthusgaser räknas om till hur mycket koldioxid de motsvarar. Det kallas *koldioxidekvivalenter|koldioxidekvivalent*.' },
        // [BILD F4: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-f4.svg', bredd: 440, hojd: 290, beskrivning: 'Tygkassens livscykel i fem steg under varandra: bomullsodling, tillverkning, transport, användning och avfall. I varje steg räknas energi, vatten och utsläpp.', bildtext: 'En tygkasse följs från bomullsodlingen till avfallet. Miljöpåverkan från alla steg räknas ihop.' },
        { typ: 'rubrik', text: 'Tygkassen och plastpåsen' },
        { typ: 'text', text: 'En tygkasse kräver mer resurser att tillverka än en plastpåse. Den blir bättre för miljön först när den har använts många gånger. Resultatet av en livscykelanalys beror på vad man räknar med. Därför är det bra att ta reda på vem som har gjort den. Ett företag som säljer en vara kan vilja att resultatet ser bra ut.' },
        { typ: 'text', text: 'Om vi använder saker längre och sprider mindre blir alla miljöproblemen i det här kapitlet mindre: växthuseffekten, övergödningen, metallerna och plasten.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'I en linjär ekonomi blir saker sopor. I en cirkulär ekonomi används de igen.',
          'Avfallstrappan: förebygga är bäst, sedan återanvända, återvinna, elda och sist soptipp.',
          'Metall och glas kan återvinnas många gånger. Papper, plast och kläder är svårare.',
          'En livscykelanalys följer en sak från råvara till avfall.',
          'Om vi använder resurserna längre blir många miljöproblem mindre.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
