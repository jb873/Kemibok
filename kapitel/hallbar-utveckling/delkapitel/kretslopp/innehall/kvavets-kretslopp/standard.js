/* 📘 STANDARD – ur doc/leveranser/hallbar-utveckling/Kap4-D3-C-Kvavets-kretslopp-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Bakterier gör luftens kväve tillgängligt för växterna' },
        { typ: 'text', text: 'Kvävgas är den vanligaste gasen i luften, men växter behöver kväve i andra former. Bakterier gör kvävet tillgängligt för växterna och kan sedan föra det tillbaka till luften som kvävgas.' },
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
        { typ: 'rubrik', text: 'Alla organismer behöver kväve' },
        { typ: 'text', text: 'Ungefär 78 procent av luften är kvävgas. Atmosfären är det största kväveförrådet i kvävets kretslopp. Alla organismer behöver grundämnet kväve för att bland annat bygga proteiner och arvsmassa.' },
        { typ: 'text', text: 'Växter och djur kan inte använda kvävgas direkt. Kväveatomerna i en kvävgasmolekyl hålls ihop av en stark trippelbindning. Den är svår att bryta. För att kvävet ska kunna ingå i andra föreningar måste atomerna först skiljas åt.' },
        { typ: 'rubrik', text: 'Bakterier och blixtar fixerar kväve' },
        { typ: 'text', text: 'Vissa bakterier kan bryta trippelbindningen och omvandla kvävgas så att det bildas *ammonium*, en sammansatt jon som växter kan ta upp. Omvandlingen kallas *kvävefixering*. Kvävefixerande bakterier finns fritt i marken och i små knölar på rötterna hos ärtväxter som klöver och ärtor.' },
        { typ: 'text', text: 'I rotknölarna lever växten och bakterierna tillsammans. Bakterierna gör kväve tillgängligt för växten och får socker från den. Därför kan ärtväxter växa bra även i jord där det finns lite kväve som rötterna kan ta upp. Även blixtar kan omvandla en liten del av luftens kvävgas till andra kväveföreningar som når marken med regnet.' },
        // [BILD C1: rotknölar hos en ärtväxt, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h3-c1.svg', bredd: 440, hojd: 232, beskrivning: 'En klöverväxt med knölar på rötterna. I en förstorad knöl finns bakterier. Kvävgas från luften går in i knölen, kväve går till växten och socker går till bakterierna.', bildtext: 'Bakterierna i rotknölarna omvandlar luftens kvävgas till ammonium som växten kan använda. Växten ger bakterierna socker.' }
      ]
    },
    {
      id: 'marken', titel: 'Bakterier för kvävet runt i marken',
      block: [
        { typ: 'rubrik', text: 'Kvävet går från växter till djur och tillbaka till marken' },
        { typ: 'text', text: 'Växter tar upp ammonium och *nitrat* genom rötterna. Nitrat är också en sammansatt jon. Växterna använder kvävet i jonerna för att bygga bland annat proteiner. Djur får i sig kväve när de äter växter eller andra djur.' },
        { typ: 'text', text: 'När växter och djur dör bryter nedbrytare ner kväveföreningarna i deras rester. Det sker också när djur lämnar avföring och urin. Vid nedbrytningen kan kvävet frigöras som ammonium. Där det finns syre kan andra bakterier omvandla ammonium till nitrat. Det kallas *nitrifikation*.' },
        { typ: 'rubrik', text: 'Nitrat kan lämna marken med vattnet eller omvandlas till kvävgas' },
        { typ: 'text', text: 'Nitrat löser sig mycket lätt i vatten. Om växterna inte tar upp nitratet kan det följa med regnvatten som sipprar ner i marken eller rinner av från markytan. På så sätt kan nitrat nå grundvatten, sjöar och hav. Vattenlösligheten är ett exempel på hur ett ämnes egenskaper avgör hur det sprids.' },
        { typ: 'text', text: 'I miljöer med lite syre, till exempel i blöt mark och på sjöbottnar, kan vissa bakterier omvandla nitrat till kvävgas. Det kallas *denitrifikation*. När kvävgasen återgår till luften sluts kretsloppet. Kvävet rör sig alltså mellan luften, marken, vattnet och det levande. Bakterier står för flera av de viktigaste omvandlingarna på vägen.' },
        // [BILD C2: kvävets kretslopp, förlopp med numrerade steg]
        { typ: 'figur', namn: 'bild', bild: 'img/h3-c2.svg', bredd: 440, hojd: 232, beskrivning: 'Kvävets kretslopp i sex steg: kvävefixering, växter tar upp ammonium och nitrat, djur äter växter, nedbrytare bildar ammonium, nitrifikation ger nitrat och denitrifikation ger kvävgas. En streckad pil visar nitrat som sköljs ut till vattnet.', bildtext: 'Bakterier står för de viktigaste stegen: kvävefixering, nitrifikation och denitrifikation. Nitrat kan också sköljas ut med vattnet.' }
      ]
    },
    {
      id: 'manniskan', titel: 'Människan har minst fördubblat bildningen av användbara kväveföreningar på land',
      block: [
        { typ: 'rubrik', text: 'Konstgödsel, gödsel och förbränning förändrar kvävets kretslopp' },
        { typ: 'text', text: 'Industrin kan, precis som kvävefixerande bakterier, omvandla luftens kvävgas till föreningar som växter kan använda. Föreningarna används i *konstgödsel*, som tillverkas för att ge växterna näring. Det har gjort det möjligt att få större skördar och producera mat åt fler människor.' },
        { typ: 'text', text: 'Gödsel från djur innehåller också mycket kväve. En del kan avgå till luften som gasen *ammoniak*. När bränslen förbränns vid hög temperatur i motorer och kraftverk kan luftens kvävgas och syrgas reagera och bilda *kväveoxider|kväveoxid*. De kan omvandlas till föreningar som når marken och vattnet med nederbörden.' },
        { typ: 'rubrik', text: 'Överskott av kväve kan följa med vattnet' },
        { typ: 'text', text: 'Människans verksamheter bildar minst lika mycket kväve i användbara former som den naturliga kvävefixeringen på land. Där tillförseln till marken är större än vad växterna tar upp och denitrifikationen för tillbaka till luften kan överskottet läcka ut med vattnet. Kväveföreningar som sprids till vatten och mark kan leda till övergödning och bidra till försurning. Det behandlas i senare avsnitt.' },
        // [BILD C3: kväve till och från en åker, tillförsel och bortförsel, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h3-c3.svg', bredd: 440, hojd: 208, beskrivning: 'Tillförsel och bortförsel av kväve i en åker. Tillförsel: kvävefixering, konstgödsel, gödsel och nederbörd. Bortförsel: skörd, denitrifikation och läckage. Tillförseln är större, och överskottet läcker ut.', bildtext: 'När mer kväve tillförs än skörden och denitrifikationen för bort, läcker överskottet ut med vattnet.' },
        { typ: 'text', text: '*Våtmarker|våtmark* är områden där vatten täcker marken eller där marken är vattenmättad under hela eller delar av året. I de syrefattiga delarna av en våtmark kan bakterier omvandla nitrat till kvävgas. Därför kan våtmarker anläggas nära åkrar för att minska mängden kväve i vattnet innan det rinner vidare till sjöar och hav.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Luften består till ungefär 78 procent av kvävgas, men växter kan inte använda den. Trippelbindningen är för stark.',
          'Vid kvävefixering omvandlar bakterier, till exempel i ärtväxternas rotknölar, kvävgas till ammonium. Även blixtar fixerar lite kväve.',
          'Nedbrytare frigör ammonium, och vid nitrifikation blir det nitrat. Nitrat löser sig lätt i vatten och kan läcka ut. Vid denitrifikation blir nitrat kvävgas igen.',
          'Med konstgödsel, gödsel och förbränning tillför människan minst lika mycket användbart kväve som naturen gör på land. Överskottet kan ge övergödning och försurning. Våtmarker kan ta bort kväve.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
