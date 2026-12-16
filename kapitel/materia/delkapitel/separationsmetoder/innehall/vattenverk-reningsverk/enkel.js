/* 📗 ENKEL – ur doc/leveranser/separationsmetoder/Kap1-D8-D-Vattenverk-och-reningsverk-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Vattnet renas två gånger' },
        { typ: 'text', text: 'Vattnet i kranen kommer ofta från en sjö. Innan det når dig har det renats i ett vattenverk. När du har spolat ner det i avloppet renas det igen i ett reningsverk. Båda använder metoderna du har lärt dig i det här delkapitlet.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad *flockning* och *fällning* är, och vad som skiljer dem åt',
          'hur ett *vattenverk* gör dricksvatten och hur ett *reningsverk* renar avloppsvatten',
          'hur man väljer separationsmetod efter ämnenas egenskaper, och hur flera metoder kan kombineras'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'flockning', titel: 'Flockning och fällning tar bort det som är svårt att få bort',
      block: [
        { typ: 'rubrik', text: 'Flockning' },
        { typ: 'text', text: 'Ibland är kornen i vattnet så små att de nästan inte sjunker. De kan också vara så små att de går igenom ett filter. Då använder man *flockning*.' },
        { typ: 'text', text: 'Så här går flockning till:' },
        { typ: 'numrerad', punkter: [
          'Vattnet är grumligt av mycket små lerkorn.',
          'Man tillsätter ett *flockningsmedel*.',
          'De små kornen klumpar ihop sig till större flockar.',
          'Flockarna sjunker till botten eller fastnar i ett filter.'
        ] },
        { typ: 'text', text: 'Flockning fungerar bara på korn som inte har löst sig.' },
        { typ: 'rubrik', text: 'Fällning' },
        { typ: 'text', text: 'Ett ämne som är löst kan inte filtreras bort. Men ibland kan man göra om det till ett fast ämne. Det kallas *fällning*.' },
        { typ: 'text', text: 'Så här går fällning till:' },
        { typ: 'numrerad', punkter: [
          'Ett ämne är löst i vattnet.',
          'Man tillsätter ett annat ämne.',
          'Ämnena reagerar och bildar ett nytt ämne som inte löser sig.',
          'Det nya ämnet blir små fasta korn. Man säger att det faller ut.',
          'Kornen sjunker eller filtreras bort.'
        ] },
        // [BILD D1: flockning och fällning jämförda, struktur: till vänster flockning, mycket små lerkorn i vatten och samma korn ihopklumpade till en stor flock efter att flockningsmedel tillsatts, ”inget nytt ämne bildas”. Till höger fällning, lösta joner i vattnet och ett tillsatt ämne som reagerar med dem så att små fasta korn av ett nytt ämne bildas, ”kemisk reaktion, nytt ämne”]
        { typ: 'figur', namn: 'bild', bild: 'img/m8-d1.svg', bredd: 440, hojd: 246, beskrivning: 'Till vänster flockning, där små lerkorn klumpar ihop sig till en flock. Till höger fällning, där lösta joner reagerar med ett tillsatt ämne och bildar små fasta korn av ett nytt ämne.', bildtext: 'Flockning: korn klumpar ihop sig. Fällning: ett nytt ämne bildas.' },
        { typ: 'text', text: 'Fällning är annorlunda än alla andra metoder i delkapitlet. Vid fällning sker en kemisk reaktion, och ett nytt ämne bildas. I reningsverk används fällning för att ta bort fosfat.' }
      ]
    },
    {
      id: 'vattenverk', titel: 'Vattenverk och reningsverk använder flera metoder efter varandra',
      block: [
        { typ: 'rubrik', text: 'Vattenverket' },
        { typ: 'text', text: 'Ett *vattenverk* gör dricksvatten av vatten från en sjö. Så här går det till:' },
        { typ: 'numrerad', punkter: [
          'Ett galler tar bort grenar och löv. Det är filtrering.',
          'Man tillsätter flockningsmedel. Små korn blir till flockar.',
          'Flockarna sjunker till botten i stora bassänger. Det är sedimentation.',
          'Vattnet rinner genom ett sandfilter. Det är filtrering igen.',
          'Vattnet desinficeras, till exempel med klor eller UV-ljus. Det dödar bakterier.'
        ] },
        // [BILD D2: vattenverket, förlopp: 1. galler (filtrering), 2. flockningsmedel tillsätts (flockning), 3. bassäng där flockarna sjunker (sedimentation), 4. sandfilter (filtrering), 5. desinfektion, sedan till kranen. Varje steg med sitt namn och metoden inom parentes]
        { typ: 'figur', namn: 'bild', bild: 'img/m8-d2.svg', bredd: 440, hojd: 206, beskrivning: 'Ett vattenverk i fem steg från sjö till kran: galler, flockningsmedel, sedimentationsbassäng, sandfilter och desinfektion.', bildtext: 'Från sjön till kranen i fem steg.' },
        { typ: 'text', text: '*Desinfektion* är ingen separationsmetod. Den tar inte bort något, den gör bakterierna ofarliga.' },
        { typ: 'text', text: 'Vatten från marken, grundvatten, har redan runnit genom sand och grus. Det behöver mindre rening. Ofta tar man bort järn och mangan.' },
        { typ: 'rubrik', text: 'Reningsverket' },
        { typ: 'text', text: 'Ett *reningsverk* renar avloppsvattnet innan det släpps ut i en sjö eller i havet. Så här går det till:' },
        { typ: 'numrerad', punkter: [
          '*Mekanisk rening*: ett galler tar bort skräp, och sand och slam sjunker i bassänger.',
          '*Biologisk rening*: bakterier bryter ner lösta ämnen och bildar slam som sjunker.',
          '*Kemisk rening*: fosfat fälls ut och sjunker.',
          'Det renade vattnet släpps ut.'
        ] },
        // [BILD D3: reningsverket, förlopp: 1. avloppsvatten in, galler (mekanisk rening), 2. bassäng där sand och slam sjunker (mekanisk rening), 3. bassäng med bakterier (biologisk rening), 4. fosfat fälls ut och sjunker (kemisk rening), 5. renat vatten ut i sjön]
        { typ: 'figur', namn: 'bild', bild: 'img/m8-d3.svg', bredd: 440, hojd: 206, beskrivning: 'Ett reningsverk i fem steg från avlopp till sjö: galler, sedimentation av sand och slam, biologisk rening med bakterier, fällning av fosfat och renat vatten ut.', bildtext: 'Från avloppet till sjön i flera steg.' },
        { typ: 'text', text: 'Det mesta fosfatet i avloppet kommer från urin och avföring. Varför det måste tas bort lär du dig i kapitlet om hållbar utveckling.' }
      ]
    },
    {
      id: 'valja-metod', titel: 'Ämnenas egenskaper avgör vilken metod som passar',
      block: [
        { typ: 'rubrik', text: 'Välj metod efter egenskap' },
        { typ: 'text', text: 'Varje metod bygger på att ämnena är olika i något. Olika kornstorlek: filtrering. Olika densitet: sedimentation, dekantering och centrifugering. Olika löslighet: extraktion och kromatografi. Olika kokpunkt: indunstning och destillation. Magnetiskt eller inte: magnet.' },
        // [BILD D4: egenskap och metod, struktur: fem rader med punkter under varandra, egenskapen till vänster och metoderna till höger: kornstorlek – filtrering, densitet – sedimentation, dekantering, centrifugering, löslighet – extraktion, kromatografi, kokpunkt – indunstning, destillation, magnetism – magnet]
        { typ: 'figur', namn: 'bild', bild: 'img/m8-d4.svg', bredd: 440, hojd: 192, beskrivning: 'Fem egenskaper och de separationsmetoder som bygger på dem: kornstorlek och filtrering, densitet och sedimentation, dekantering och centrifugering, löslighet och extraktion och kromatografi, kokpunkt och indunstning och destillation, magnetism och magnet.', bildtext: 'Välj metod efter egenskap.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: för att välja metod tar man reda på vilken egenskap ämnena skiljer sig i.' },
        { typ: 'rubrik', text: 'Flera metoder efter varandra' },
        { typ: 'text', text: 'Så här skiljer du sand, salt och järnfilspån i vatten åt:' },
        { typ: 'numrerad', punkter: [
          'Dra ut järnfilspånen med en magnet.',
          'Filtrera. Sanden stannar i filtret.',
          'Saltet är löst och följer med vattnet genom filtret.',
          'Indunsta filtratet. Då blir saltet kvar.'
        ] },
        // [BILD D5: sand, salt och järnfilspån i vatten skiljs åt, förlopp: 1. en magnet drar ut järnfilspånen, 2. blandningen filtreras och sanden stannar i filtret, 3. filtratet med det lösta saltet indunstas och saltet blir kvar. Under varje steg vad som tagits ut]
        { typ: 'figur', namn: 'bild', bild: 'img/m8-d5.svg', bredd: 440, hojd: 248, beskrivning: 'Tre steg: en magnet drar ut järnfilspånen, en filtrering fångar sanden, och indunstning av filtratet ger saltet.', bildtext: 'Följ siffrorna. Järnet, sanden och saltet tas ut ett i taget.' },
        { typ: 'text', text: 'Om du vill ha kvar vattnet destillerar du i stället för att indunsta.' },
        { typ: 'rubrik', text: 'Hela kapitlet hänger ihop' },
        { typ: 'text', text: 'För att skilja ämnen åt måste du förstå deras egenskaper. Egenskaperna beror på vilka partiklar ämnena består av och hur partiklarna hålls ihop. Det är det hela kapitlet om materia har handlat om.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Vid flockning klumpar små korn ihop sig till flockar.',
          'Vid fällning bildas ett nytt fast ämne genom en kemisk reaktion.',
          'Vattenverket renar med galler, flockning, sedimentation, sandfilter och desinfektion.',
          'Reningsverket har mekanisk, biologisk och kemisk rening.',
          'Varje metod bygger på en egenskap, och flera metoder kan användas efter varandra.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
