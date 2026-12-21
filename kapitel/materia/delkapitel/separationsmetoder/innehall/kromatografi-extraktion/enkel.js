/* 📗 ENKEL – ur doc/leveranser/separationsmetoder/Kap1-D8-C-Kromatografi-och-extraktion-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Ämnen löser sig olika bra' },
        { typ: 'text', text: 'Svart tusch ser ut att vara en enda färg. Men den kan bestå av flera färger blandade. Och när du gör te hamnar smaken i vattnet, medan bladen blir kvar. Båda sakerna bygger på att ämnen löser sig olika bra.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur *kromatografi* skiljer ämnen åt, och varför ämnena vandrar olika långt',
          'vad *gaskromatografi* och *masspektrometri* är',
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
        { typ: 'rubrik', text: 'Så går det till' },
        { typ: 'text', text: '*Kromatografi* kan visa vilka färger som finns i svart tusch. Så här gör man:' },
        { typ: 'numrerad', punkter: [
          'Sätt en liten svart prick med tusch en bit upp på en remsa av filterpapper.',
          'Ställ remsan i en bägare med lite vatten. Pricken ska vara ovanför vattenytan.',
          'Vattnet sugs uppåt i papperet.',
          'När vattnet når pricken löser det färgerna och tar med dem uppåt.',
          'Efter en stund syns flera färgade fläckar på olika höjd.'
        ] },
        // [BILD C1: kromatografi av svart tusch, förlopp: 1. en svart prick en bit upp på en pappersremsa, remsans nederkant i vatten och pricken ovanför vattenytan, 2. vattnet har sugits upp förbi pricken och färgerna börjar dela sig, 3. det färdiga kromatogrammet med en gul, en röd och en blå fläck på olika höjd]
        { typ: 'figur', namn: 'bild', bild: 'img/m8-c1.svg', bredd: 440, hojd: 222, beskrivning: 'Tre steg: en svart tuschprick på en pappersremsa i vatten, vattnet sugs upp förbi pricken, och färdiga fläckar i gult, rött och blått på olika höjd.', bildtext: 'Följ siffrorna. Svart blir gult, rött och blått.' },
        { typ: 'text', text: 'Det svarta var alltså en blandning av flera färgämnen. Papperet med fläckarna kallas ett *kromatogram*.' },
        { typ: 'rubrik', text: 'Färgerna vandrar olika långt' },
        { typ: 'text', text: 'Ett färgämne som löser sig bra i vatten följer med vattnet långt upp. Ett färgämne som fastnar mer på papperet stannar tidigare. Därför hamnar färgerna på olika höjd. Det handlar om lika löser lika. Om ett färgämne inte löser sig i vatten alls stannar det vid pricken. Då kan man prova sprit i stället.' },
        { typ: 'rubrik', text: 'Kromatografi i laboratoriet' },
        { typ: 'text', text: 'På laboratorier används kromatografi för att se vilka ämnen ett prov innehåller. Så kan man hitta förbjudna ämnen i dopingprov, gifter i vatten och färgämnen i mat.' },
        { typ: 'rubrik', text: 'Gaskromatografi och masspektrometri' },
        { typ: 'text', text: 'På laboratorier används ofta två metoder efter varandra:' },
        { typ: 'numrerad', punkter: [
          '*Gaskromatografi* sorterar ämnena. Provet görs till gas och skickas genom ett långt, tunt rör. Ämnena fastnar olika mycket i röret, så de kommer ut ett i taget.',
          '*Masspektrometri* känner igen ämnena. Varje ämne slås sönder i små bitar, och instrumentet mäter bitarnas massa. Varje ämne ger ett eget mönster, som ett fingeravtryck.'
        ] },
        { typ: 'text', text: 'Tillsammans kallas metoderna *GC-⁠MS|GC-MS*. De kan hitta mycket små mängder av ett ämne. Polisen använder dem för att ta reda på vad ett beslag innehåller. De används också för att hitta doping och gifter i naturen.' },
        // [BILD C3: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/m8-c3.svg', bredd: 440, hojd: 232, beskrivning: 'Ett prov förångas och går genom ett långt rör, där ämnena kommer ut vid olika tider. Varje ämne slås sönder i en masspektrometer och ger ett eget mönster av staplar, som ett fingeravtryck.', bildtext: 'Först sorteras ämnena, sedan känns de igen.' }
      ]
    },
    {
      id: 'extraktion', titel: 'Extraktion drar ut ett ämne med hjälp av ett lösningsmedel',
      block: [
        { typ: 'rubrik', text: 'Kaffe är extraktion' },
        { typ: 'text', text: 'Vid *extraktion* använder man ett lösningsmedel för att dra ut ett ämne ur en blandning. Det du vill ha löser sig. Resten blir kvar.' },
        { typ: 'text', text: 'Så här blir det kaffe:' },
        { typ: 'numrerad', punkter: [
          'Varmt vatten rinner genom kaffepulvret.',
          'Vattnet löser ut smakämnen och färgämnen. Det är extraktion.',
          'Kaffesumpen löser sig inte. Den stannar i filtret. Det är filtrering.',
          'Kaffet rinner ner i kannan.'
        ] },
        { typ: 'text', text: 'Te fungerar på samma sätt. Socker görs också så: sockret dras ut ur sockerbetor med varmt vatten.' },
        { typ: 'rubrik', text: 'Välj rätt lösningsmedel' },
        { typ: 'text', text: 'Lika löser lika. Ämnen som löser sig i vatten dras ut med vatten. Fettlösliga ämnen dras ut med olja. Det orangea färgämnet i morötter löser sig i olja. När du steker morötter hamnar färgen i oljan. Det är också extraktion.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: kromatografi och extraktion fungerar eftersom ämnen löser sig olika bra i olika lösningsmedel.' }
      ]
    },
    {
      id: 'tva-vatskor', titel: 'Ett ämne kan flytta från en vätska till en annan',
      block: [
        { typ: 'rubrik', text: 'Två vätskor som inte blandas' },
        { typ: 'text', text: 'Ett ämne kan också flyttas från en vätska till en annan. Vätskorna får inte blandas med varandra, som vatten och olja. Man använder en *separertratt*. Det är en tratt med en kran i botten.' },
        { typ: 'text', text: 'Så här går det till:' },
        { typ: 'numrerad', punkter: [
          'I tratten finns vatten med ett blått färgämne och en opolär vätska. De ligger i två lager.',
          'Man sätter i proppen och skakar.',
          'Färgämnet löser sig bättre i den opolära vätskan. Det flyttar dit.',
          'Vätskorna lägger sig i två lager igen. Nu är den opolära vätskan blå och vattnet nästan färglöst.',
          'Man öppnar kranen och tappar ut det undre lagret. Det övre lagret blir kvar.'
        ] },
        // [BILD C2: extraktion i en separertratt, förlopp: 1. separertratten med en färglös opolär vätska överst och blått vatten underst, 2. tratten skakas med proppen i, 3. två lager igen, nu är den opolära vätskan blå och vattnet nästan färglöst, 4. kranen öppnas och vattnet tappas ut i en bägare medan det blå lagret blir kvar]
        { typ: 'figur', namn: 'bild', bild: 'img/m8-c2.svg', bredd: 440, hojd: 250, beskrivning: 'Fyra steg med en separertratt: en färglös opolär vätska över blått vatten, tratten skakas, den opolära vätskan har blivit blå och vattnet nästan färglöst, och vattnet tappas ut genom kranen.', bildtext: 'Följ siffrorna. Den blå färgen byter vätska.' },
        { typ: 'rubrik', text: 'Används i industrin' },
        { typ: 'text', text: 'Så kan man ta bort föroreningar ur vatten. Industrin gör också doftämnen och läkemedel på det här sättet.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Vid kromatografi följer färgämnena med vattnet olika långt på ett papper.',
          'Det som löser sig bra kommer långt. Det som fastnar på papperet stannar tidigt.',
          'Gaskromatografi sorterar ämnen. Masspektrometri känner igen dem på mönstret, som ett fingeravtryck.',
          'Vid extraktion drar ett lösningsmedel ut ett ämne, som när du gör kaffe.',
          'Lika löser lika avgör vilket lösningsmedel som passar.',
          'I en separertratt kan ett ämne flytta till en annan vätska som det löser sig bättre i.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
