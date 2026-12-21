/* 📗 ENKEL – ur doc/leveranser/hallbar-utveckling/Kap4-D3-D-Fosforns-kretslopp-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En fosforatom kan gå många varv på land och sedan vila i miljontals år' },
        { typ: 'text', text: 'Fosfor är det sista ämnet i delkapitlet om kretslopp. Det har ett mycket långsamt kretslopp. En fosforatom kan gå runt mellan marken och växterna många gånger. Men om den hamnar på havets botten kan det ta miljontals år innan den kommer tillbaka.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur *fosfat* frigörs ur berggrunden och går runt mellan marken och det levande',
          'varför fosforns kretslopp är så långsamt',
          'hur människan har gjort kretsloppet till en enkelriktad väg, och hur fosforn kan föras tillbaka'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'berggrunden', titel: 'Fosforn kommer från berggrunden',
      block: [
        { typ: 'rubrik', text: 'Fosforn börjar i berget' },
        { typ: 'text', text: 'Berget består av *mineral*. Det är naturliga ämnen som berget är byggt av. I vissa mineral finns grundämnet fosfor. Berget vittrar, alltså bryts ner långsamt av regn, frost och växternas rötter. Då frigörs *fosfat*. Fosfat är en sammansatt jon som består av fosfor och syre. Fosfaten löser sig i vattnet i marken, och växterna tar upp den med rötterna.' },
        { typ: 'rubrik', text: 'Allt levande behöver fosfor' },
        { typ: 'text', text: 'Alla växter och djur behöver fosfor. Fosfor finns i arvsmassan. Den behövs också när cellerna använder energi. Dina ben och tänder innehåller mycket fosfor. Djur och människor får fosfor från maten.' },
        { typ: 'rubrik', text: 'Ett kort varv' },
        { typ: 'text', text: 'Fosforn kan gå runt många gånger på land:' },
        { typ: 'numrerad', punkter: [
          'Berget vittrar, och fosfat frigörs i marken.',
          'Växterna tar upp fosfat med rötterna.',
          'Djuren äter växterna och får fosforn.',
          'Växter och djur dör, och nedbrytare frigör fosfaten igen.',
          'Nya växter tar upp fosfaten, och varvet börjar om.'
        ] },
        // [BILD D1: fosfor går runt mellan marken och det levande, förlopp med numrerade steg]
        { typ: 'figur', namn: 'bild', bild: 'img/h3-d1.svg', bredd: 880, hojd: 560, beskrivning: 'Fosforns korta varv på land: berget vittrar och fosfat frigörs, växter tar upp fosfat, djur äter växter, nedbrytare frigör fosfat och nya växter tar upp den igen.', bildtext: 'Följ siffrorna. Fosforn går från berget till växter och djur och tillbaka till marken.' },
        { typ: 'rubrik', text: 'Fler ämnen från berget' },
        { typ: 'text', text: 'Fosfor är ett *mineralnäringsämne*. Det betyder att växter tar upp det ur marken och att det från början kommer från berget. Kalium, kalcium och magnesium är också mineralnäringsämnen. De går liknande vägar: från berget till marken, genom växter och djur, och till slut med vattnet ut i havet.' }
      ]
    },
    {
      id: 'langsamt', titel: 'Fosforns kretslopp är mycket långsamt',
      block: [
        { typ: 'rubrik', text: 'Fosfor kan inte flyga' },
        { typ: 'text', text: 'Kol och kväve kan flytta genom luften som gas. Fosfor kan inte det. Fosfor bildar ingen gas i kretsloppet. Den måste flytta med vatten, med jord eller med det som lever.' },
        { typ: 'rubrik', text: 'Fosfat fastnar i jorden' },
        { typ: 'text', text: 'Du har läst att nitrat lätt följer med regnvattnet. Fosfat gör inte det. Fosfat fastnar på små jordpartiklar, särskilt i lerjord. Men om regnet spolar bort själva jorden från en åker, följer fosforn med jorden ut i bäckar och sjöar.' },
        // [BILD D2: nitrat följer med vattnet, fosfat sitter fast på jordpartiklar, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h3-d2.svg', bredd: 440, hojd: 210, beskrivning: 'Två genomskärningar av mark. Till vänster följer nitrat med regnvattnet ner genom marken. Till höger sitter fosfat fast på lerpartiklar och följer bara med när jorden spolas bort.', bildtext: 'Nitratet åker med vattnet ner. Fosfaten sitter fast på jorden.' },
        { typ: 'rubrik', text: 'Lite fosfor gör stor skillnad' },
        { typ: 'text', text: 'I många sjöar finns det bara lite fosfat. Då är det fosforn som bestämmer hur mycket alger och växter som kan växa. Om det kommer lite mer fosfor kan det växa mycket mer. Det har betydelse för övergödningen, som du läser om senare.' },
        { typ: 'rubrik', text: 'Miljontals år på havsbotten' },
        { typ: 'text', text: 'Fosfor som kommer ut i havet sjunker så småningom till botten, med döda djur och små partiklar. Lagren på botten kallas *sediment|sediment*. Med tiden blir sedimenten till berg. Det kan ta miljontals år innan berget lyfts upp till ytan och vittrar igen. Därför är fosforns kretslopp det långsammaste av alla kretslopp i det här delkapitlet.' },
        // [BILD D3: fosforns långa väg via havsbotten och berggrund, förlopp med numrerade steg]
        { typ: 'figur', namn: 'bild', bild: 'img/h3-d3.svg', bredd: 880, hojd: 600, beskrivning: 'Fosforns långa väg i fyra steg: fosfor når havet, sjunker till botten som sediment, sedimenten blir berg under miljontals år och berget lyfts upp och vittrar. Ingen pil går genom luften.', bildtext: 'Steg 2 till 4 tar miljontals år. Fosforn kan inte ta vägen genom luften.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: fosfor kan inte flytta genom luften, och därför går fosforns kretslopp mycket långsamt.' }
      ]
    },
    {
      id: 'manniskan', titel: 'Människan har gjort en del av fosforns kretslopp till en enkelriktad väg',
      block: [
        { typ: 'rubrik', text: 'Fosfor från gruvor' },
        { typ: 'text', text: 'Bönder gödslar åkrarna med fosfor. Den fosforn kommer från *fosfatmalm|fosfatmalm*, som bryts i gruvor. Det finns stora gruvor bara i ett fåtal länder. Fosfatmalm tar slut, eftersom det tar miljontals år att bilda ny. Den är en ändlig resurs.' },
        { typ: 'rubrik', text: 'En väg utan återvändo' },
        { typ: 'text', text: 'Fosforn följer en lång väg. Från gruvan blir den konstgödsel. Konstgödseln sprids på åkern, och grödorna tar upp fosforn. Vi äter maten, och fosforn hamnar i avloppet. Mycket av den rinner till slut ut i sjöar och hav. Där är den så utspridd att vi inte kan få tillbaka den. Atomerna finns kvar, men de är förlorade som resurs. Kretsloppet har blivit en enkelriktad väg.' },
        { typ: 'rubrik', text: 'Vägen tillbaka' },
        { typ: 'text', text: 'Det går att få tillbaka en del av fosforn. I reningsverk tillsätter man ämnen som får fosfaten att bli fasta korn. Kornen sjunker till botten. Det kallas *kemisk fällning*. Det som samlas på botten kallas *slam|slam*. Slam och urin innehåller mycket fosfor. Om de kan spridas på åkrarna utan att skadliga ämnen följer med, kommer fosforn tillbaka till jorden.' },
        // [BILD D4: fosforns väg från gruvan till havet och vägen tillbaka, förlopp med numrerade steg]
        { typ: 'figur', namn: 'bild', bild: 'img/h3-d4.svg', bredd: 880, hojd: 290, beskrivning: 'Fosforns väg i sex steg: gruva, konstgödsel, åker, mat, avlopp och sjöar och hav. En tunnare båge går från avloppet tillbaka till åkern med slam och urin.', bildtext: 'Siffrorna visar vägen till havet. Den tunnare bågen visar vägen tillbaka.' },
        { typ: 'rubrik', text: 'Allt hänger ihop' },
        { typ: 'text', text: 'Nu har du läst om fyra kretslopp: vattnets, kolets, kvävets och fosforns. De hänger ihop. Vattnet bär med sig kol, kväve och fosfor. Och människan har ändrat alla fyra.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Fosfor kommer från berget. När berget vittrar frigörs fosfat, som växterna tar upp. Fosforn kan gå många varv mellan marken och det levande.',
          'Fosfor kan inte flytta som gas. Fosfat fastnar i jorden och följer bara med när jorden spolas bort.',
          'Fosfor som hamnar på havsbotten kan stanna i miljontals år. Därför är fosforns kretslopp mycket långsamt.',
          'Fosfatmalm tar slut. Människan har gjort kretsloppet till en enkelriktad väg, men fosfor kan föras tillbaka med slam och urin.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
