/* 📗 ENKEL – ur doc/leveranser/hallbar-utveckling/Kap4-D3-C-Kvavets-kretslopp-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Bakterier gör luftens kväve tillgängligt för växterna' },
        { typ: 'text', text: 'Du andas in kvävgas hela tiden. Nästan fyra femtedelar av luften är kvävgas. Ändå kan varken du eller växterna använda den. Det är bakterier som gör kvävet användbart. I den här texten får du följa kvävet på dess resa.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'varför växter inte kan använda kvävgas, och vad *kvävefixering* är',
          'hur bakterier för kvävet runt genom *nitrifikation* och *denitrifikation*',
          'hur människan har ändrat kvävets kretslopp med *konstgödsel* och förbränning'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'kvavgas', titel: 'Luften är full av kvävgas som växterna inte kan använda',
      block: [
        { typ: 'rubrik', text: 'Allt levande behöver kväve' },
        { typ: 'text', text: 'Ungefär 78 procent av luften är kvävgas. Luften är alltså det största förrådet av kväve. Alla växter och djur behöver kväve för att bygga proteiner och arvsmassa.' },
        { typ: 'rubrik', text: 'Kvävgasen är för svår att bryta' },
        { typ: 'text', text: 'I en kvävgasmolekyl sitter två kväveatomer ihop med en trippelbindning. Det är tre bindningar på en gång, och de är mycket svåra att bryta. Växter och djur kan inte bryta dem. Därför kan de inte använda kvävgasen i luften.' },
        { typ: 'rubrik', text: 'Bakterier gör jobbet' },
        { typ: 'text', text: 'Vissa bakterier kan bryta trippelbindningen. De gör om kvävgas till *ammonium*, som växter kan ta upp. Det kallas *kvävefixering*. Sådana bakterier finns i marken. De finns också i små knölar på rötterna hos ärtväxter, till exempel klöver och ärtor. Där hjälper bakterierna och växten varandra. Bakterierna ger växten kväve, och växten ger bakterierna socker. Därför kan ärtor och klöver växa bra i mager jord. Blixtar kan också göra om lite kvävgas, och det kommer ner till marken med regnet.' },
        // [BILD C1: rotknölar hos en ärtväxt, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h3-c1.svg', bredd: 440, hojd: 232, beskrivning: 'En klöverväxt med knölar på rötterna. I en förstorad knöl finns bakterier. Kvävgas från luften går in i knölen, kväve går till växten och socker går till bakterierna.', bildtext: 'Bakterierna ger växten kväve, och växten ger bakterierna socker. De hjälper varandra.' }
      ]
    },
    {
      id: 'marken', titel: 'Bakterier för kvävet runt i marken',
      block: [
        { typ: 'rubrik', text: 'Kvävets resa' },
        { typ: 'text', text: 'Kvävet går runt i flera steg:' },
        { typ: 'numrerad', punkter: [
          'Bakterier gör om kvävgas från luften till ammonium. Det är kvävefixering.',
          'Växter tar upp ammonium och *nitrat* med rötterna och bygger proteiner.',
          'Djur äter växterna och får kvävet.',
          'När växter och djur dör, eller när djur bajsar och kissar, bryter nedbrytare ner resterna. Då bildas ammonium igen.',
          'Andra bakterier gör om ammonium till nitrat. Det kräver syre och kallas *nitrifikation*.',
          'Där det finns lite syre, till exempel i blöt mark, gör vissa bakterier om nitrat till kvävgas. Den går ut i luften. Det kallas *denitrifikation*. Nu är kretsloppet slutet.'
        ] },
        // [BILD C2: kvävets kretslopp, förlopp med numrerade steg]
        { typ: 'figur', namn: 'bild', bild: 'img/h3-c2.svg', bredd: 440, hojd: 232, beskrivning: 'Kvävets kretslopp i sex steg: kvävefixering, växter tar upp ammonium och nitrat, djur äter växter, nedbrytare bildar ammonium, nitrifikation ger nitrat och denitrifikation ger kvävgas. En streckad pil visar nitrat som sköljs ut till vattnet.', bildtext: 'Följ siffrorna. Kvävet går från luften via bakterierna till växter och djur, och tillbaka till luften.' },
        { typ: 'rubrik', text: 'Nitrat följer med vattnet' },
        { typ: 'text', text: 'Nitrat löser sig mycket lätt i vatten. Om växterna inte hinner ta upp nitratet kan regnet skölja med det ner i grundvattnet eller ut i bäckar, sjöar och hav. Det är ett exempel på principen om egenskaper: ett ämne som löser sig i vatten sprids med vattnet.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: kvävet går runt mellan luften, marken, vattnet och det levande, och det är bakterier som sköter de viktigaste stegen.' }
      ]
    },
    {
      id: 'manniskan', titel: 'Människan har minst fördubblat bildningen av användbara kväveföreningar på land',
      block: [
        { typ: 'rubrik', text: 'Fabriker gör samma sak som bakterierna' },
        { typ: 'text', text: 'Fabriker kan göra om kvävgas från luften till ämnen som växter kan använda. De ämnena blir *konstgödsel*. Med konstgödsel växer grödorna mycket bättre, och det går att odla mat till många fler människor.' },
        { typ: 'rubrik', text: 'Mer kväve från gödsel och avgaser' },
        { typ: 'text', text: 'Gödsel från kor och grisar innehåller mycket kväve. En del av det går upp i luften som gasen *ammoniak*. När bilar och kraftverk förbränner bränsle blir det mycket varmt. Då reagerar luftens kvävgas med syrgas och bildar *kväveoxider|kväveoxid*. De kommer ner till marken och vattnet med regnet.' },
        { typ: 'rubrik', text: 'För mycket kväve läcker ut' },
        { typ: 'text', text: 'I dag tillför människor minst lika mycket användbart kväve som all naturlig kvävefixering på land. Tänk på tillförsel och bortförsel. När det kommer mer kväve till åkern än växterna tar upp, läcker resten ut med vattnet. Det kan leda till övergödning och försurning. Det läser du om senare.' },
        // [BILD C3: kväve till och från en åker, tillförsel och bortförsel, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h3-c3.svg', bredd: 440, hojd: 208, beskrivning: 'Tillförsel och bortförsel av kväve i en åker. Tillförsel: kvävefixering, konstgödsel, gödsel och nederbörd. Bortförsel: skörd, denitrifikation och läckage. Tillförseln är större, och överskottet läcker ut.', bildtext: 'Det kommer in mer kväve än det går ut. Resten läcker ut i vattnet.' },
        { typ: 'rubrik', text: 'Våtmarker renar vattnet' },
        { typ: 'text', text: 'En *våtmark|våtmark* är ett område där marken är blöt hela eller delar av året. Där finns lite syre, och bakterierna gör om nitrat till kvävgas. Därför gräver man ibland våtmarker nära åkrar. Då försvinner en del av kvävet innan vattnet rinner vidare till sjöar och hav.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Luften är till största delen kvävgas, men växter kan inte använda den eftersom trippelbindningen är för stark.',
          'Bakterier gör om kvävgas till ammonium. Det kallas kvävefixering. Sedan går kvävet runt genom växter, djur och nedbrytare.',
          'Bakterier gör om ammonium till nitrat, och nitrat till kvävgas igen. Nitrat löser sig lätt i vatten och kan läcka ut.',
          'Människan tillför mycket kväve med konstgödsel, gödsel och avgaser. Överskottet kan läcka ut. Våtmarker kan ta bort en del.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
