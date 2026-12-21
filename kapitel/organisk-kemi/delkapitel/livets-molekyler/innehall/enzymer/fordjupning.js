/* 📕 FÖRDJUPNING – ur doc/leveranser/livets-molekyler/Kap2-D6-D-Enzymer-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Hur enzymet gör reaktionen snabbare' },
        { typ: 'text', text: 'Standardtexten säger att ett enzym får en reaktion att gå snabbare och att substratet passar i enzymet som en nyckel i ett lås. Här ser vi vad det är enzymet egentligen gör med reaktionen, varför nyckelbilden är för stel, hur enzymer kan stängas av och varför vissa enzymer tål kokande vatten.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur ett enzym sänker *aktiveringsenergin*',
          'att det aktiva centrumet formar sig efter substratet',
          'hur metalljoner och läkemedel kan stänga av enzymer',
          'varför enzymer från vissa bakterier tål höga temperaturer'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'aktiveringsenergi', titel: 'Enzymet sänker tröskeln',
      block: [
        { typ: 'rubrik', text: 'Samma reaktion, lägre tröskel' },
        { typ: 'text', text: 'I Fördjupningen till texten om förbränningen läste du att en reaktion behöver en knuff för att komma igång. Bindningar måste brytas innan nya kan bildas, och den energi som krävs kallas *aktiveringsenergi*. En katalysator sänker tröskeln. Ett enzym gör samma sak. När substratet sitter i det aktiva centrumet håller enzymet det i en form där vissa bindningar redan är försvagade. Då behövs mycket mindre energi för att reaktionen ska ske, och den kan ske vid kroppstemperatur.' },
        { typ: 'text', text: 'Enzymet ändrar inte hur mycket energi reaktionen ger eller kräver totalt. Det ändrar bara hur hög tröskeln är. Därför kan samma enzym i princip få en reaktion att gå åt båda hållen, och det är förhållandena i cellen som avgör åt vilket håll den går.' },
        // [BILD K5: ny k6-d5, Aktiveringsenergi med och utan enzym. Diagram utan siffror. Vågrät axel ”reaktionens förlopp”, lodrät axel ”energi”. Två kurvor som börjar på samma nivå (”substrat”) och slutar på samma lägre nivå (”produkter”). Den ena kurvan har en hög topp, märkt ”utan enzym”. Den andra har en låg topp i signaturfärg, märkt ”med enzym”. Pilar som visar tröskelns höjd i båda fallen. Alt: ”Ett energidiagram med två kurvor. Båda börjar och slutar på samma nivå, men kurvan utan enzym har en hög topp och kurvan med enzym en mycket lägre topp.” Bildtext Fördjupning: ”Enzymet sänker tröskeln, aktiveringsenergin. Start och slut är desamma.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-d5.svg', bredd: 620, hojd: 362, beskrivning: 'Ett energidiagram med två kurvor. Båda börjar och slutar på samma nivå, men kurvan utan enzym har en hög topp och kurvan med enzym en mycket lägre topp.', bildtext: 'Enzymet sänker tröskeln, aktiveringsenergin. Start och slut är desamma.' },
        { typ: 'rubrik', text: 'Miljontals gånger snabbare' },
        { typ: 'text', text: 'Sänkningen räcker långt. Vissa enzymer gör en reaktion många miljoner gånger snabbare än den skulle gå utan enzym. Ett enda enzym kan omvandla tusentals substratmolekyler i sekunden.' }
      ]
    },
    {
      id: 'passform', titel: 'Det aktiva centrumet formar sig efter substratet',
      block: [
        { typ: 'rubrik', text: 'En hand som griper' },
        { typ: 'text', text: 'Nyckeln och låset förklarar varför ett enzym bara passar vissa molekyler. Men bilden är för stel. Ett enzym är ett protein, och proteinkedjor kan röra sig lite. När substratet kommer nära ändrar det aktiva centrumet form och sluter sig runt substratet. Det liknar mer en hand som griper om ett föremål än en nyckel som vrids i ett lås. Det är när enzymet sluter sig som bindningarna i substratet försvagas.' },
        { typ: 'rubrik', text: 'Därför räcker en liten skillnad' },
        { typ: 'text', text: 'Det aktiva centrumet måste passa substratet både i form och i hur laddningarna är fördelade. Därför kan en mycket liten skillnad stänga ute en molekyl helt. I text A läste du att stärkelse och cellulosa bara skiljer sig i hur en enda OH-grupp är vänd i glukosen. Det räcker för att amylas inte ska passa cellulosan.' }
      ]
    },
    {
      id: 'hamning', titel: 'Enzymer kan stängas av',
      block: [
        { typ: 'rubrik', text: 'Metalljoner förstör formen' },
        { typ: 'text', text: 'I texten om proteiner läste du att joner av bly och kvicksilver kan förstöra ett proteins form. När det sker med ett enzym slutar det fungera. Blyjoner binder till svavelatomerna i vissa sidokedjor och ändrar enzymets form. Det är en av förklaringarna till att bly är giftigt, även i små mängder.' },
        { typ: 'rubrik', text: 'Läkemedel stänger av bestämda enzymer' },
        { typ: 'text', text: 'Många läkemedel fungerar genom att stänga av ett bestämt enzym. En molekyl som liknar substratet kan fästa i det aktiva centrumet och sitta kvar där, så att det riktiga substratet inte kommer in. Aspirin, som du läste om i delkapitlet om organiska syror och estrar, stänger av ett enzym som bildar ämnen som ger feber och värk. Aspirinmolekylen fäster i enzymets aktiva centrum och överför en del av sig själv till enzymet, så att enzymet inte längre kan arbeta.' }
      ]
    },
    {
      id: 'varme', titel: 'Vissa enzymer tål värme',
      block: [
        { typ: 'rubrik', text: 'Bakterier i heta källor' },
        { typ: 'text', text: 'De flesta enzymer denatureras om temperaturen blir mycket högre än den som organismen lever i. Men det finns bakterier som lever i heta källor och vid vulkaner, där vattnet är nära kokpunkten. Deras enzymer har fler och starkare bindningar som håller formen, och de fungerar vid temperaturer där människans enzymer har denaturerats för länge sedan. Sådana enzymer är värdefulla för industrin, eftersom många processer går fortare vid hög temperatur.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att ett enzym gör reaktionen snabbare, att substratet passar som en nyckel i ett lås och att för mycket värme förstör enzymet. Det stämmer. Fördjupningen visar att enzymet sänker aktiveringsenergin, att det aktiva centrumet formar sig efter substratet, att enzymer kan stängas av av metalljoner och läkemedel, och att vissa enzymer är byggda för att tåla värme.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Ett enzym sänker aktiveringsenergin, tröskeln som reaktionen måste komma över. Det ändrar inte hur mycket energi reaktionen ger.',
          'Det aktiva centrumet ändrar form och sluter sig runt substratet, som en hand som griper.',
          'Metalljoner som bly kan förstöra enzymers form. Läkemedel som aspirin stänger av bestämda enzymer.',
          'Enzymer från bakterier i heta källor tål höga temperaturer och används i industrin.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
