/* 📗 ENKEL – ur doc/leveranser/hallbar-utveckling/Kap4-D2-A-Resurser-och-spridning-alla-nivaer-v3.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Sex principer hjälper oss att analysera miljöproblem' },
        { typ: 'text', text: 'När forskare undersöker ett miljöproblem undersöker de ofta samma saker: hur mycket som finns av ämnet, vart det tar vägen och hur länge det stannar. Det kan samlas i sex principer: resurser, spridning, halt, tid, jämvikt och egenskaper. I den här texten lär du dig de två första.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'skillnaden mellan *förnybara resurser|förnybar resurs* och *ändliga resurser|ändlig resurs*',
          'varför atomer som finns kvar ändå kan vara svåra att återvinna',
          'hur ämnen *sprids|spridning (principen)* med luft, vatten, mark, levande organismer och genom *diffusion*'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'resurser', titel: 'Jordens resurser är begränsade',
      block: [
        { typ: 'rubrik', text: 'Allt vi använder kommer från jorden' },
        { typ: 'text', text: 'En *resurs|resurser (principen)* är något som vi hämtar från naturen och använder, till exempel trä, vatten, olja eller metaller. Jorden är stor, men det finns ändå inte hur mycket som helst. Det är den första principen: jordens resurser är begränsade.' },
        { typ: 'rubrik', text: 'Vissa resurser växer upp igen' },
        { typ: 'text', text: '*Förnybara resurser|förnybar resurs* kommer tillbaka av sig själva, och det går så fort att en människa hinner se det hända. En skog som huggs ner kan växa upp igen. Allt material från växter och djur kallas *biomassa*, och det förnyas när nya växter växer. Vatten är också förnybart, eftersom regnet fyller på vattnet i sjöar och i marken.' },
        { typ: 'rubrik', text: 'Andra resurser tar slut' },
        { typ: 'text', text: '*Ändliga resurser|ändlig resurs* fylls inte på i den takt vi använder dem. Kol, olja och naturgas bildas visserligen fortfarande, men det går så långsamt att det tar miljontals år. Därför räknas de som ändliga. Metaller hämtas ur malm i gruvor. När malmen har brutits är den borta ur gruvan.' },
        // [BILD A1: förnybara och ändliga resurser, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h2-a1.svg', bredd: 440, hojd: 186, beskrivning: 'Två kolumner. Förnybara: skog, vatten och biomassa, som fylls på inom en människas livstid. Ändliga: kol, olja, naturgas och metallmalmer, som inte fylls på i den takt vi använder dem.', bildtext: 'Till vänster det som växer upp eller fylls på igen. Till höger det som tar slut.' },
        { typ: 'rubrik', text: 'Även det förnybara kan ta slut' },
        { typ: 'text', text: 'Också en förnybar resurs kan ta slut, om vi tar för mycket. Om skogen huggs snabbare än den växer blir det mindre och mindre skog. Det vatten som finns nere i marken kallas *grundvatten*. Om vi pumpar upp grundvatten snabbare än regnet fyller på, sjunker det. Till slut kan brunnen bli tom.' }
      ]
    },
    {
      id: 'atomerna', titel: 'Atomerna försvinner inte men de kan spridas',
      block: [
        { typ: 'rubrik', text: 'Atomerna finns alltid kvar' },
        { typ: 'text', text: 'Du har lärt dig *materiaprincipen*: atomer försvinner aldrig, och nya atomer bildas inte. Tänk på kopparn i en sladd eller i en mobil. När mobilen går sönder finns kopparatomerna kvar. Därför kan koppar användas igen och igen, till exempel i en ny sladd.' },
        { typ: 'rubrik', text: 'Utspridd koppar är svår att få tillbaka' },
        // [BILD A2: samma koppar samlad i en kabel eller utspridd i många produkter, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h2-a2.svg', bredd: 440, hojd: 226, beskrivning: 'Till vänster en kabel med tolv kopparatomer samlade i ledaren. Till höger sex små produkter med två kopparatomer i varje. Båda innehåller lika mycket koppar.', bildtext: 'Lika mycket koppar. Till vänster samlad, till höger utspridd i många saker.' },
        { typ: 'text', text: 'Att ta vara på material i gamla saker och använda dem igen kallas *återvinning*. I en sladd sitter kopparn samlad i mitten. Den är lätt att få loss. Men tänk dig att samma mängd koppar i stället finns i små bitar i hundra olika saker. Då måste alla sakerna samlas in och sorteras, och kopparn måste skiljas från plast och andra metaller. Det blir mycket mer arbete och kostar mer pengar.' },
        { typ: 'rubrik', text: 'När ämnet har spridits i naturen' },
        { typ: 'text', text: 'Om ett ämne har spridits ut i naturen är det ännu svårare. Atomerna finns kvar, men de är så utspridda att det inte går att samla ihop dem. Ämnet är då förlorat som resurs. Därför behöver vi veta hur ämnen sprids.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: atomerna försvinner aldrig, men när ett ämne har spridits ut kan vi inte få tillbaka det.' }
      ]
    },
    {
      id: 'spridning', titel: 'Ämnen kan spridas långt från utsläppskällan',
      block: [
        { typ: 'rubrik', text: 'Ämnen följer med luften, vattnet och djuren' },
        { typ: 'text', text: 'Den andra principen är *spridning|spridning (principen)*. Den säger att ämnen kan hamna långt bort från platsen där de släpptes ut. Den platsen kallas *utsläppskällan|utsläppskälla*. Ämnen kan spridas på flera sätt:' },
        { typ: 'numrerad', punkter: [
          'Vinden för med sig gaser och små partiklar långa sträckor.',
          'Regnet tar med ämnena ner till marken, sjöarna och åarna. Vattendragen för dem vidare till havet, och havsströmmarna för dem ännu längre.',
          'Vatten som sipprar ner genom marken tar med ämnen till grundvattnet.',
          'Djur som äter växter och andra djur för ämnen vidare i näringskedjan. Det har du läst om tidigare, när DDT samlades i rovfåglar.'
        ] },
        // [BILD A3: fyra vägar som ämnen sprids från en utsläppskälla, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h2-a3.svg', bredd: 440, hojd: 184, beskrivning: 'En utsläppskälla med fyra pilar: luft med vindar, vatten med regn, vattendrag och havsströmmar, mark ner till grundvattnet, och organismer i näringskedjor.', bildtext: 'Fyra vägar som ett ämne kan ta från platsen där det släpptes ut.' },
        { typ: 'rubrik', text: 'Ämnen sprider sig också av sig själva' },
        { typ: 'text', text: 'Lägg en tepåse i en kopp vatten och låt bli att röra. Först blir vattnet brunt bara närmast påsen. Sedan sprider sig färgen långsamt, tills hela koppen är brun. Det beror på att de små partiklarna i vattnet hela tiden rör sig åt alla håll. Därför sprids ämnet från där det finns mycket till där det finns lite. Det kallas *diffusion*. Hur mycket det finns av ett ämne i en viss volym kallas *koncentration*. Diffusion sker alltså från hög till låg koncentration.' },
        // [BILD A4: samlad och spridd förorening, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h2-a4.svg', bredd: 440, hojd: 172, beskrivning: 'Två rutor. I den vänstra ligger 24 prickar tätt ihop i ett hörn. I den högra är samma 24 prickar jämnt utspridda.', bildtext: 'Först är alla prickarna samlade. Sedan har de spridit sig. Det är lika många prickar.' },
        { typ: 'rubrik', text: 'Ett utsläpp kan märkas på en annan plats' },
        { typ: 'text', text: 'Med vinden, vattnet, djuren och diffusionen kan ett ämne alltså flytta långt. Ett utsläpp på ett ställe kan därför skada naturen på en helt annan plats.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Det finns sex principer för att förstå miljöproblem: resurser, spridning, halt, tid, jämvikt och egenskaper.',
          'Förnybara resurser, som skog och vatten, kommer tillbaka men kan ta slut om vi tar för mycket. Ändliga resurser, som olja och metaller ur gruvor, fylls inte på.',
          'Atomer försvinner aldrig. Men om ett ämne har spridits ut är det svårt att få tillbaka.',
          'Ämnen sprids med vind, vatten, mark och djur. De sprids också av sig själva från hög till låg koncentration. Det kallas diffusion.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
