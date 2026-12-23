/* 📕 FÖRDJUPNING – ur doc/leveranser/vetenskapligt-arbete/Kap0-D2-D-Felkallor-och-forbattringar-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Felkällor kan delas in efter hur de påverkar' },
        { typ: 'text', text: 'Standardtexten säger att ”fler försök” inte löser problemet med att vattnet svalnar. Det finns en förklaring till det. Felkällor påverkar resultatet på olika sätt, och det avgör vilken förbättring som hjälper.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'skillnaden mellan ett *systematiskt fel* och ett *slumpfel*',
          'varför fler försök hjälper mot det ena men inte mot det andra',
          'hur ett *blindtest* hindrar förväntningar från att påverka resultatet'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'systematiska-fel', titel: 'Två sorters fel kräver olika förbättringar',
      block: [
        { typ: 'rubrik', text: 'Ett systematiskt fel drar alltid åt samma håll' },
        { typ: 'text', text: 'När det varma vattnet svalnar, blir tiden för lång i varje försök, aldrig för kort. Ett fel som alltid påverkar resultatet åt samma håll kallas *systematiskt fel*. Fler försök hjälper inte mot det, eftersom alla försök får samma fel och medelvärdet blir lika fel. Det enda som hjälper är att ändra metoden, till exempel med ett vattenbad.' },
        { typ: 'rubrik', text: 'Ett slumpfel jämnas ut i medelvärdet' },
        { typ: 'text', text: 'Tidtagningen fungerar annorlunda. Ibland stoppas klockan någon sekund för tidigt och ibland någon sekund för sent. Ett fel som varierar åt båda hållen kallas *slumpfel*. Mot slumpfel hjälper fler försök, eftersom felen åt olika håll tar ut varandra när man räknar medelvärdet. Därför är förbättringen ”Vi borde göra fler försök” rätt mot slumpfel men fel mot systematiska fel.' },
        // [BILD D4: ny v2-d4, två punkter under varandra: systematiskt fel – vattnet svalnar, tiden blir alltid för lång, hjälper inte med fler försök; slumpfel – tidtagningen varierar åt båda hållen, jämnas ut med fler försök, jämförelse]
        { typ: 'figur', namn: 'bild', bild: 'img/v2-d4.svg', bredd: 440, hojd: 158, beskrivning: 'Två punkter under varandra. Systematiskt fel: vattnet svalnar, tiden blir alltid för lång, och det hjälper inte med fler försök. Slumpfel: tidtagningen varierar åt båda hållen och jämnas ut med fler försök.', bildtext: 'Ett systematiskt fel drar åt samma håll varje gång. Ett slumpfel jämnas ut i medelvärdet.' }
      ]
    },
    {
      id: 'blindtest', titel: 'Ett blindtest skyddar mot förväntningar',
      block: [
        { typ: 'rubrik', text: 'Den som vet vad som väntas kan påverkas' },
        { typ: 'text', text: 'Den som tar tiden vet vilket glas som har varmt vatten och tror kanske att tabletten ska lösas snabbare där. Utan att märka det kan personen då stoppa klockan lite tidigare i det varma glaset. Det är ett systematiskt fel som kommer från förväntningarna, inte från utrustningen.' },
        { typ: 'rubrik', text: 'Bedömaren får inte veta vilket glas som är vilket' },
        { typ: 'text', text: 'I ett *blindtest* vet den som bedömer inte vilket prov som är vilket. I brustablettförsöket kan man filma båda glasen och låta en person som inte vet vilket som är varmt avgöra när tabletterna har löst sig. Samma idé användes i slagrutetestet och i dubbelblinda läkemedelsförsök i delkapitel 1. Om ett resultat står sig i ett blindtest, kan det inte förklaras med att någon ville att det skulle bli så.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att en förbättring ska höra ihop med en bestämd felkälla. Det stämmer. Fördjupningen visar varför: systematiska fel kräver en ändrad metod, slumpfel kräver fler försök, och förväntningar kan kräva ett blindtest.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Ett systematiskt fel drar alltid åt samma håll och försvinner inte med fler försök. Metoden måste ändras.',
          'Ett slumpfel varierar åt båda hållen och jämnas ut i medelvärdet när man gör fler försök.',
          'I ett blindtest vet bedömaren inte vilket prov som är vilket, så förväntningar kan inte påverka resultatet.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
