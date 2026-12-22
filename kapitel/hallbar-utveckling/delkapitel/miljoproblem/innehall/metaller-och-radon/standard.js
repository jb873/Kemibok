/* 📘 STANDARD – ur doc/leveranser/hallbar-utveckling/Kap4-D4-D-Metaller-och-radon-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Metaller och radon kan påverka vår hälsa' },
        { typ: 'text', text: 'I berggrunden finns metaller som vi behöver för att tillverka allt från byggnader till elektronik. Där finns också ämnen som kan skada människor och andra organismer när de sprids i miljön. Vissa når oss genom maten och dricksvattnet, medan andra följer med luften vi andas.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'varför vissa metaller är särskilt skadliga för människor och miljö',
          'hur metaller sprids och samlas i näringskedjor',
          'hur *radon* bildas och kommer in i våra bostäder',
          'hur radonhalten kan mätas och sänkas'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'tungmetaller', titel: 'Vissa metaller är giftiga redan i låga halter',
      block: [
        { typ: 'rubrik', text: 'Gruvdrift ökar spridningen av metaller' },
        { typ: 'text', text: 'Metaller finns naturligt i berggrunden, oftast bundna i olika mineral. När berget vittrar frigörs små mängder metaller som sprids till mark och vatten. När människan bryter malm i gruvor, framställer metaller och använder dem i olika produkter ökar spridningen kraftigt. Även efter att en gruva har stängts kan gruvavfallet fortsätta att läcka metaller till omgivningen i hundratals år. Människor som odlar grönsaker nära gamla gruvor kan därför få i sig metaller som växterna har tagit upp ur jorden.' },
        { typ: 'rubrik', text: 'Tungmetaller kan lagras i kroppen' },
        { typ: 'text', text: 'Vissa metaller, som järn och zink, behöver kroppen i små mängder. Andra metaller har ingen känd uppgift i kroppen och kan orsaka skador redan i låga halter. *Tungmetaller|tungmetall* är ett samlingsnamn för metaller med hög densitet, och till de mest miljöfarliga hör bly, kvicksilver och kadmium. Eftersom metallerna är grundämnen kan de inte brytas ner. Enligt materiaprincipen finns atomerna kvar, även när de ingår i nya kemiska föreningar, och metallerna kan därför bara flyttas mellan olika platser.' },
        { typ: 'text', text: 'Bly lagras bland annat i skelettet och kan skada nervsystemet. Barn är särskilt känsliga, eftersom deras nervsystem fortfarande utvecklas. Även kvicksilver kan skada nervsystemet. Kadmium samlas framför allt i njurarna och kan skada både njurarna och skelettet.' },
        // [BILD D1: ny h4-d1, metaller sprids från en gruva och gruvavfall till mark, grundvatten och odlingar, förlopp]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-d1.svg', bredd: 880, hojd: 560, beskrivning: 'Metaller sprids i tre steg: metaller lakas ut ur gruvavfallet, sprids i marken och grundvattnet och tas upp av grödorna på en åker.', bildtext: 'Metaller lakas ut ur gruvavfallet och kan nå grödorna genom marken och grundvattnet.' }
      ]
    },
    {
      id: 'spridning', titel: 'Metaller sprids genom vatten, luft och näringskedjor',
      block: [
        { typ: 'rubrik', text: 'Kvicksilver samlas i rovfiskar' },
        { typ: 'text', text: 'Surt vatten löser lättare ut många metaller ur marken, och därför kan försurade sjöar och brunnar få högre metallhalter. I sjöarnas bottensediment kan bakterier dessutom omvandla kvicksilver till *metylkvicksilver*. Det är en kemisk förening som lätt tas upp av levande organismer och lagras i deras kroppar. När små vattenlevande djur äts av småfisk förs metylkvicksilvret vidare, och en rovfisk som äter många småfiskar får i sig det metylkvicksilver som har samlats i dem alla.' },
        { typ: 'text', text: 'Att halten av ett ämne ökar för varje steg i en näringskedja kallas *biomagnifikation*. Därför kan rovfiskar som gädda och abborre innehålla höga halter av metylkvicksilver. Livsmedelsverket rekommenderar att man begränsar hur ofta man äter vissa insjöfiskar, och särskilt stränga råd gäller för gravida, ammande och kvinnor som planerar att få barn.' },
        // [BILD D2: ny h4-d2, en näringskedja från plankton via småfisk till abborre och gädda där halten metylkvicksilver ökar för varje steg, förlopp]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-d2.svg', bredd: 440, hojd: 212, beskrivning: 'En näringskedja från plankton via småfisk och abborre till gädda. Under varje djur visar punkterna halten metylkvicksilver, som ökar för varje steg.', bildtext: 'Varje djur äter många av dem i steget före. Därför ökar halten metylkvicksilver för varje steg.' },
        { typ: 'rubrik', text: 'Kadmium och bly kan nå oss genom maten' },
        { typ: 'text', text: 'Som du läste i fosforns kretslopp tillverkas fosforgödsel av fosfatmalm. Malmen kan innehålla kadmium, som följer med gödseln ut på åkrarna, och kadmium når också marken genom nedfall från luften. Grödor som vete och potatis tar upp kadmium ur jorden, och för den som inte röker kommer det mesta kadmiumet från maten.' },
        { typ: 'text', text: 'Tidigare tillsattes bly i bensin. När blyet togs bort sjönk halterna i miljön kraftigt, vilket syns tydligt i mossa som har samlats in i Sverige sedan 1970-talet. Bly används fortfarande i viss ammunition, och kött från till exempel en skjuten älg kan därför innehålla små blyfragment runt skottkanalen. Metaller är också ändliga resurser som kan återvinnas, vilket du läser om i texten om återvinning.' }
      ]
    },
    {
      id: 'radon', titel: 'Radon från berggrunden kan samlas i våra bostäder',
      block: [
        { typ: 'rubrik', text: 'Berggrunden påverkar grundvattnet och inomhusluften' },
        { typ: 'text', text: 'Grundvatten renas när det sipprar genom sand och grus, men det kan samtidigt ta upp ämnen från berggrunden, bland annat radon, fluorid, arsenik och uran. Därför bör vattnet i en egen brunn analyseras regelbundet.' },
        { typ: 'text', text: 'Som du läste i delkapitlet om periodiska systemet är *radon* en radioaktiv ädelgas som bildas när uran i berggrunden sönderfaller i flera steg. Eftersom radon nästan aldrig reagerar med andra ämnen kan gasen spridas genom marken och tränga in i hus genom sprickor i grunden. Radon kan också frigöras från brunnsvatten och från *blåbetong*, ett byggmaterial som användes i Sverige från 1929 till slutet av 1970-talet.' },
        { typ: 'rubrik', text: 'Radonhalten kan mätas och sänkas' },
        { typ: 'text', text: 'När radon sönderfaller bildas andra radioaktiva ämnen som kan fastna på dammpartiklar. När vi andas in partiklarna kan de fastna i lungorna, där strålningen kan orsaka lungcancer. Enligt Strålsäkerhetsmyndigheten orsakar radon i bostäder omkring 500 fall av lungcancer varje år i Sverige, och de flesta som drabbas är rökare. Radonhalten mäts i becquerel per kubikmeter luft, Bq/m³, och referensnivån för bostäder är 200 Bq/m³. Halten kan mätas med små dosor under vinterhalvåret. Är den för hög kan den sänkas genom bättre ventilation, genom att täta husgrunden eller med en radonsug, som suger bort luft från marken under huset.' },
        // [BILD D3: ny h4-d3, ett hus i genomskärning där radon kommer in genom grunden och frigörs från brunnsvatten och väggar av blåbetong, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-d3.svg', bredd: 880, hojd: 600, beskrivning: 'Ett hus i genomskärning. Radon från uranet i berggrunden kommer in genom sprickor i grunden. Radon frigörs också ur vattnet från brunnen och från väggar av blåbetong.', bildtext: 'Radon kan komma in i huset genom grunden, frigöras ur brunnsvattnet och avges från blåbetong.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Bly, kvicksilver och kadmium är giftiga grundämnen som inte kan brytas ner. Gruvdrift och användning sprider dem mycket mer än naturen gör.',
          'Metylkvicksilver samlas i näringskedjor och kan nå höga halter i rovfiskar.',
          'Kadmium når oss främst genom maten, medan bly bland annat kan finnas i viltkött.',
          'Radon är en radioaktiv ädelgas som bildas när uran sönderfaller, och den kan orsaka lungcancer.',
          'Radonhalten i bostäder kan mätas och sänkas med bland annat ventilation och tätning av grunden.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
