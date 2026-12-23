/* 📘 STANDARD – ur doc/leveranser/hallbar-utveckling/Kap4-D2-A-Resurser-och-spridning-alla-nivaer-v3.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Sex principer hjälper oss att analysera miljöproblem' },
        { typ: 'text', text: 'Sex principer fungerar som verktyg för att analysera miljöproblem. De handlar om resurser, spridning, halt, tid, jämvikt och egenskaper. I det här avsnittet börjar vi med resurser och spridning, två principer som tillsammans förklarar varför ett ämne kan finnas kvar men ändå vara svårt att använda igen.' },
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
        { typ: 'rubrik', text: 'Vissa resurser förnyas och andra tar slut' },
        { typ: 'text', text: 'Principen om *resurser|resurser (principen)* säger att jordens resurser är begränsade. Hur länge en resurs räcker beror både på hur mycket som finns och på hur snabbt den förnyas jämfört med hur snabbt vi använder den.' },
        { typ: 'text', text: '*Förnybara resurser|förnybar resurs* kan återbildas eller fyllas på i naturen inom en människas livstid. Skog och annan *biomassa*, alltså material från levande eller nyligen levande organismer, förnyas när till exempel träd och andra växter växer. Vatten är också en förnybar resurs. Nederbörd kan fylla på vatten i marken och i sjöar.' },
        { typ: 'text', text: '*Ändliga resurser|ändlig resurs*, som också kallas icke förnybara resurser, finns i begränsad mängd och fylls inte på i samma takt som vi använder dem. Kol, olja och naturgas bildas så långsamt att de inte hinner nybildas i den takt vi använder dem. Även metallmalmer är ändliga resurser. När malm bryts minskar den mängd som finns kvar i fyndigheten.' },
        // [BILD A1: förnybara och ändliga resurser, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h2-a1.svg', bredd: 440, hojd: 186, beskrivning: 'Två kolumner. Förnybara: skog, vatten och biomassa, som fylls på inom en människas livstid. Ändliga: kol, olja, naturgas och metallmalmer, som inte fylls på i den takt vi använder dem.', bildtext: 'Förnybara resurser fylls på i naturen, men kan ändå överutnyttjas. Ändliga resurser fylls inte på i den takt vi använder dem.' },
        { typ: 'rubrik', text: 'Även förnybara resurser kan överutnyttjas' },
        { typ: 'text', text: 'En förnybar resurs räcker över tid bara om vi inte tar ut mer än vad som hinner växa till eller fyllas på. Om skog avverkas snabbare än den växer upp minskar mängden skog. Samma sak gäller *grundvatten*, det vatten som finns i markens porer och bergets sprickor. Om vatten pumpas upp snabbare än nederbörden hinner fylla på kan grundvattennivån sjunka. Då kan det bli svårare att få vatten ur en brunn.' }
      ]
    },
    {
      id: 'atomerna', titel: 'Atomerna försvinner inte men de kan spridas',
      block: [
        { typ: 'rubrik', text: 'Materien förstörs aldrig' },
        { typ: 'text', text: 'Enligt *materiaprincipen* försvinner inga atomer och inga nya atomer bildas vid en kemisk reaktion. Atomerna kan däremot ingå i nya kemiska föreningar. Kopparatomerna i en kabel eller en mobiltelefon finns kvar även när produkten har slutat fungera. Metaller kan därför i princip användas om och om igen. Om kopparn tas till vara kan den till exempel bli en del av en ny kabel.' },
        { typ: 'rubrik', text: 'Återvinning blir svår när ämnen sprids och blandas' },
        { typ: 'text', text: '*Återvinning* innebär att material i gamla produkter tas till vara och används på nytt. I en kabel sitter kopparn samlad i ledaren. Den är därför förhållandevis lätt att skilja från materialet runt omkring. Om samma mängd koppar i stället är fördelad i små delar i många produkter behöver delarna samlas in, sorteras och skiljas från andra material. Det tar mer arbete och blir dyrare.' },
        // [BILD A2: samma koppar samlad i en kabel eller utspridd i många produkter, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h2-a2.svg', bredd: 440, hojd: 226, beskrivning: 'Till vänster en kabel med tolv kopparatomer samlade i ledaren. Till höger sex små produkter med två kopparatomer i varje. Båda innehåller lika mycket koppar.', bildtext: 'Lika mycket koppar i båda rutorna. När den sitter samlad i en kabel är den lätt att få tillbaka, utspridd i många produkter blir det svårt och dyrt.' },
        { typ: 'text', text: 'Om ett ämne har spridits ut i naturen kan det vara så utspritt att det i praktiken är förlorat som resurs. Atomerna finns kvar, men det går inte att samla in dem på ett rimligt sätt. För att förstå var de hamnar behöver vi titta på hur ämnen sprids.' }
      ]
    },
    {
      id: 'spridning', titel: 'Ämnen kan spridas långt från utsläppskällan',
      block: [
        { typ: 'rubrik', text: 'Luft, vatten, mark och levande organismer för ämnen vidare' },
        { typ: 'text', text: 'Principen om *spridning|spridning (principen)* säger att ämnen kan föras långt från *utsläppskällan|utsläppskälla*, alltså platsen där de släpps ut. Vindar kan föra med sig gaser och små partiklar över långa sträckor. Regn kan föra ämnen från luften ner till marken eller till vattendrag. Därifrån kan vattnet föra dem vidare, och när de når havet kan havsströmmar sprida dem ännu längre.' },
        { typ: 'text', text: 'Ämnen kan också följa med vatten som sipprar ner genom marken och når grundvattnet. Levande organismer kan föra ämnen vidare i näringskedjor när djur äter växter eller andra djur. DDT är ett exempel som du har mött tidigare. Det fördes vidare när rovfåglar åt djur som redan hade fått i sig ämnet.' },
        // [BILD A3: fyra vägar som ämnen sprids från en utsläppskälla, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h2-a3.svg', bredd: 440, hojd: 184, beskrivning: 'En utsläppskälla med fyra pilar: luft med vindar, vatten med regn, vattendrag och havsströmmar, mark ner till grundvattnet, och organismer i näringskedjor.', bildtext: 'Från utsläppskällan kan ett ämne föras vidare med luft, vatten, mark och levande organismer.' },
        { typ: 'rubrik', text: 'Diffusion sprider ämnen genom partiklarnas rörelse' },
        { typ: 'text', text: '*Diffusion* innebär att ett ämne sprids från ett område med hög *koncentration*, där det finns mycket av ämnet per volym, till ett område med lägre koncentration. Partiklarna rör sig hela tiden åt olika håll. Sammantaget rör sig fler partiklar från området med hög koncentration till området med låg koncentration än åt andra hållet.' },
        { typ: 'text', text: 'Om en tepåse får ligga stilla i en kopp kan man se hur färgen först syns närmast påsen och sedan sprider sig i vattnet, även utan omrörning. Genom diffusion och genom transport med luft, vatten eller levande organismer kan ett utsläpp på ett ställe påverka miljön på en helt annan plats.' },
        // [BILD A4: samlad och spridd förorening, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h2-a4.svg', bredd: 440, hojd: 172, beskrivning: 'Två rutor. I den vänstra ligger 24 prickar tätt ihop i ett hörn. I den högra är samma 24 prickar jämnt utspridda.', bildtext: 'Partiklarna rör sig hela tiden, och därför sprids ämnet från hög till låg koncentration. Antalet partiklar är detsamma.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Sex principer hjälper oss att analysera miljöproblem: resurser, spridning, halt, tid, jämvikt och egenskaper.',
          'Förnybara resurser fylls på inom en människas livstid men kan överutnyttjas. Ändliga resurser, som kol, olja, naturgas och metallmalmer, fylls inte på i den takt vi använder dem.',
          'Atomer försvinner aldrig, men när ett ämne sprids och blandas blir det svårt och dyrt att återvinna.',
          'Ämnen kan spridas långt från utsläppskällan med luft, vatten, mark och levande organismer. Genom diffusion sprids ett ämne från hög till låg koncentration.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
