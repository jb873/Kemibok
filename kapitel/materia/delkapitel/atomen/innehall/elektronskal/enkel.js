/* 📗 ENKEL – ur doc/leveranser/atomen/Kap1-D2-B-Elektronskal-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Elektronerna är ordnade i skal' },
        { typ: 'text', text: 'Du vet redan att en atom har en kärna med protoner, och att elektronerna finns runt kärnan. En atom har lika många elektroner som protoner. Men elektronerna ligger inte huller om buller. De är ordnade i lager som kallas skal. I den här texten får du se hur skalen fylls, och varför de yttersta elektronerna är så viktiga.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur elektronerna fördelas i *elektronskal*',
          'hur syre och natrium är uppbyggda',
          'vad *valensskalet* och *valenselektroner|valenselektron* är',
          'varför ett fullt valensskal gör en atom stabil'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'skalen', titel: 'Elektronerna finns i skal på olika avstånd från kärnan',
      block: [
        { typ: 'rubrik', text: 'Skalen har namn efter bokstäver' },
        { typ: 'text', text: 'Elektronerna finns i *elektronskal* runt kärnan. Skalen ligger på olika avstånd från kärnan, ungefär som lagren i en lök. Det innersta skalet heter K. Sedan kommer L, sedan M och sedan N. Bokstäverna går alltså i ordning inifrån och ut.' },
        { typ: 'rubrik', text: 'Varje skal har bara plats för ett visst antal' },
        { typ: 'text', text: 'K-skalet är litet. Det har plats för högst 2 elektroner. L-skalet är större och har plats för högst 8. Hos de 20 första atomslagen får M-skalet också 8 elektroner innan nästa skal börjar användas. M-skalet kan egentligen rymma 18, men resten av platserna används först av atomslag som har fler än 20 elektroner.' },
        { typ: 'rubrik', text: 'Skalen fylls inifrån' },
        { typ: 'text', text: 'Elektronerna hamnar alltid i det innersta skalet först. Först när K-skalet är fullt börjar elektronerna hamna i L-skalet. Först när L-skalet är fullt börjar de hamna i M-skalet. Det fungerar som att fylla platser i en bio från första raden och bakåt.' },
        // [BILD B1: skalen K, L, M och N runt kärnan, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m2-b1.svg', bredd: 440, hojd: 216, beskrivning: 'En kärna med fyra ringar runt sig. Den innersta, K, rymmer högst 2 elektroner. Nästa, L, högst 8. M får 8 hos de 20 första atomslagen och rymmer högst 18. Ytterst N.', bildtext: 'Fyra skal runt kärnan, från K längst in till N längst ut. Elektronerna fyller det innersta skalet först.' },
        { typ: 'rubrik', text: 'Skalen är en modell' },
        { typ: 'text', text: 'När vi ritar skalen ser de ut som ringar runt kärnan. Men elektronerna åker inte runt i ringar, så som planeterna går runt solen. Skalen är en *skalmodell*, ett förenklat sätt att hålla ordning på elektronerna. Den är ändå mycket användbar, eftersom den visar hur många elektroner som finns längst ut. Och det är de som bestämmer hur atomen reagerar.' }
      ]
    },
    {
      id: 'syre-och-natrium', titel: 'Syre och natrium visar hur skalen byggs upp',
      block: [
        { typ: 'rubrik', text: 'Syre: 8 elektroner' },
        { typ: 'text', text: 'Syre har atomnummer 8. Det betyder att en syreatom har 8 protoner, och därför också 8 elektroner. Nu fördelar vi dem. De första 2 elektronerna går in i K-skalet. Då är K fullt, och 6 elektroner är kvar. Alla 6 får plats i L-skalet, som ju rymmer 8. Syre har alltså 2 elektroner i K-skalet och 6 i L-skalet.' },
        { typ: 'text', text: 'Det skriver man kort som 2, 6. Det första talet är K-skalet och det andra är L-skalet. Lägger du ihop dem får du 8, och det stämmer med atomnumret.' },
        { typ: 'rubrik', text: 'Natrium: 11 elektroner' },
        { typ: 'text', text: 'Natrium har atomnummer 11, alltså 11 protoner och 11 elektroner. De första 2 går in i K-skalet. Då är 9 kvar. Av dem får 8 plats i L-skalet, och nu är L också fullt. Då är 1 elektron kvar. Den måste gå till nästa skal, M-skalet.' },
        { typ: 'text', text: 'Det skrivs 2, 8, 1. Lägg ihop: 2 + 8 + 1 = 11. Lägg märke till en sak. Natrium har fler elektroner än syre, men bara 1 i sitt yttersta skal. Det beror på att den sista elektronen hamnar ensam i ett nytt skal.' },
        // [BILD B2: syreatomen och natriumatomen i skalmodellen, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m2-b2.svg', bredd: 440, hojd: 238, beskrivning: 'Två atomer i skalmodellen. Syre med åtta protoner, två elektroner i det inre skalet och sex i det yttre, märkt 2, 6. Natrium med elva protoner, två, åtta och en elektron i tre skal, märkt 2, 8, 1.', bildtext: 'Räkna elektronerna i varje skal och jämför med talen under atomerna.' }
      ]
    },
    {
      id: 'valenselektroner', titel: 'Valenselektronerna avgör hur atomen reagerar',
      block: [
        { typ: 'rubrik', text: 'Det yttersta skalet har ett eget namn' },
        { typ: 'text', text: 'Det yttersta skalet som har elektroner kallas *valensskalet*. Elektronerna där kallas *valenselektroner|valenselektron*. Hos syre är L-skalet valensskal, och där finns 6 valenselektroner. Hos natrium är M-skalet valensskal, och där finns 1 valenselektron. Du kan läsa av det direkt: det sista talet i 2, 6 och 2, 8, 1 är antalet valenselektroner.' },
        { typ: 'rubrik', text: 'Ett fullt skal är stabilt' },
        { typ: 'text', text: 'Neon har 10 elektroner: 2 i K-skalet och 8 i L-skalet. Båda skalen är fulla, så neon har ett fullt valensskal. En atom med fullt valensskal är stabil. Det betyder att den nästan aldrig reagerar med andra atomer. Neon reagerar nästan inte alls.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: det är valenselektronerna som bestämmer hur en atom reagerar.' },
        { typ: 'rubrik', text: 'Natrium och syre kan få fulla skal' },
        { typ: 'text', text: 'Natrium har bara 1 elektron i sitt yttersta skal. Den elektronen kan natrium lätt lämna ifrån sig när det reagerar. Då blir M-skalet tomt, och det fulla L-skalet blir ytterst. Syre har 6 elektroner i L-skalet och saknar 2 för att det ska bli fullt. När syre reagerar kan det ta upp 2 elektroner. Då har L-skalet 8, och skalet är fullt. Båda kan alltså lätt få fulla skal, och det är därför de reagerar så lätt.' },
        // [BILD B3: natrium lämnar en elektron och syre tar upp två, numrerade steg]
        { typ: 'figur', namn: 'bild', bild: 'img/m2-b3.svg', bredd: 440, hojd: 232, beskrivning: 'Två rader. Natrium med fördelningen 2, 8, 1 lämnar sin yttersta elektron och får 2, 8. Syre med 2, 6 tar upp två elektroner och får 2, 8. Till höger en neonatom med 2, 8 som jämförelse.', bildtext: 'Följ de gula elektronerna. Natrium blir av med en, syre får två. Efteråt har båda 8 elektroner ytterst, precis som neon.' },
        { typ: 'rubrik', text: 'Lika många valenselektroner, liknande egenskaper' },
        { typ: 'text', text: 'Atomslag som har lika många valenselektroner beter sig ofta på liknande sätt. I det periodiska systemet står många av dem i samma lodräta kolumn. Det kommer du att läsa mer om senare.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Elektronerna finns i skal: K, L, M och N inifrån och ut. Skalen fylls inifrån. K har plats för 2 och L för 8. Hos de 20 första atomslagen får M 8.',
          'Syre har 8 elektroner: 2, 6. Natrium har 11 elektroner: 2, 8, 1.',
          'Det yttersta skalet med elektroner är valensskalet. Elektronerna där är valenselektroner. Det sista talet visar hur många de är.',
          'Ett fullt valensskal gör atomen stabil, som hos neon. Natrium lämnar lätt sin enda valenselektron, och syre tar lätt upp två.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
