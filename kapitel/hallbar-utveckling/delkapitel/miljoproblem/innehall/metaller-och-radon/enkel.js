/* 📗 ENKEL – ur doc/leveranser/hallbar-utveckling/Kap4-D4-D-Metaller-och-radon-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Metaller och radon kan påverka vår hälsa' },
        { typ: 'text', text: 'Vi behöver metaller till nästan allt, från cyklar till mobiler. Men vissa metaller är giftiga om de hamnar i maten eller vattnet. I berget finns också en osynlig gas, radon, som kan ta sig in i våra hus.' },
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
        { typ: 'rubrik', text: 'Gruvor sprider metaller' },
        { typ: 'text', text: 'Metaller finns i berget. När vi bryter berget i gruvor och gör saker av metallerna, sprids de mycket mer än de annars skulle göra. Avfallet från en gruva kan läcka metaller i hundratals år, även när gruvan är stängd. Om man odlar grönsaker nära en gammal gruva kan grönsakerna ta upp metaller från jorden.' },
        { typ: 'rubrik', text: 'Tungmetaller stannar i kroppen' },
        { typ: 'text', text: 'Kroppen behöver lite järn och zink. Men andra metaller är giftiga redan i små mängder. De farligaste kallas *tungmetaller|tungmetall*. Det är bly, kvicksilver och kadmium. Metaller är grundämnen. De kan inte brytas ner och försvinna. De bara flyttar runt.' },
        { typ: 'punkter', punkter: [
          'Bly sätter sig i skelettet och kan skada hjärnan och nerverna. Barn är extra känsliga.',
          'Kvicksilver kan också skada nerverna.',
          'Kadmium sätter sig i njurarna och kan skada njurarna och skelettet.'
        ] },
        // [BILD D1: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-d1.svg', bredd: 880, hojd: 560, beskrivning: 'Metaller sprids i tre steg: metaller lakas ut ur gruvavfallet, sprids i marken och grundvattnet och tas upp av grödorna på en åker.', bildtext: 'Metallerna går från gruvan till maten.' }
      ]
    },
    {
      id: 'spridning', titel: 'Metaller sprids genom vatten, luft och näringskedjor',
      block: [
        { typ: 'rubrik', text: 'Kvicksilvret samlas i fisken' },
        { typ: 'text', text: 'I en sjö kan bakterier göra om kvicksilver till *metylkvicksilver*. Det är lätt för djur att ta upp och svårt för dem att bli av med. Så här samlas det:' },
        { typ: 'numrerad', punkter: [
          'Små djur i vattnet får i sig lite metylkvicksilver.',
          'En småfisk äter många små djur och får i sig allt deras metylkvicksilver.',
          'En gädda äter många småfiskar och får i sig ännu mer.'
        ] },
        { typ: 'text', text: 'För varje steg blir halten högre. Det kallas *biomagnifikation*. Därför är det mest metylkvicksilver i stora rovfiskar som gädda och abborre. Livsmedelsverket råder därför gravida att inte äta sådan fisk för ofta. Surt vatten gör också att mer metaller lossnar från marken.' },
        // [BILD D2: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-d2.svg', bredd: 440, hojd: 212, beskrivning: 'En näringskedja från plankton via småfisk och abborre till gädda. Under varje djur visar punkterna halten metylkvicksilver, som ökar för varje steg.', bildtext: 'Gäddan har mest kvicksilver, eftersom den har ätit många fiskar.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: metaller kan inte brytas ner, och vissa av dem samlas i djuren och blir mer och mer för varje steg i näringskedjan.' },
        { typ: 'rubrik', text: 'Kadmium och bly i maten' },
        { typ: 'text', text: 'Konstgödsel görs av fosfatmalm, och malmen kan innehålla kadmium. När bonden gödslar hamnar kadmiumet på åkern. Vete och potatis tar upp det, och så kommer det in i vår mat.' },
        { typ: 'text', text: 'Förr fanns det bly i bensinen. När blyet togs bort blev det mycket mindre bly i naturen. Bly finns fortfarande i en del ammunition. Kött från en älg som har skjutits kan därför ha små bitar av bly runt skottet. Metaller kan också återvinnas. Det läser du om senare.' }
      ]
    },
    {
      id: 'radon', titel: 'Radon från berggrunden kan samlas i våra bostäder',
      block: [
        { typ: 'rubrik', text: 'Radon kommer från berget' },
        { typ: 'text', text: 'I berget finns uran. Uran är radioaktivt och sönderfaller långsamt till andra ämnen. Ett av dem är *radon*. Radon är en gas, och den syns inte och luktar inte. Gasen kan sippra upp genom marken och in i huset genom sprickor i grunden. Den kan också komma från vattnet i en egen brunn och från en sorts betong, *blåbetong*, som byggdes in i många hus mellan 1929 och slutet av 1970-talet. Vattnet i en egen brunn kan också innehålla andra ämnen från berget, och därför bör man låta undersöka det.' },
        // [BILD D3: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-d3.svg', bredd: 880, hojd: 600, beskrivning: 'Ett hus i genomskärning. Radon från uranet i berggrunden kommer in genom sprickor i grunden. Radon frigörs också ur vattnet från brunnen och från väggar av blåbetong.', bildtext: 'Radonet kommer in genom marken, vattnet och väggarna.' },
        { typ: 'rubrik', text: 'Radon kan mätas och tas bort' },
        { typ: 'text', text: 'När radon sönderfaller bildas nya radioaktiva ämnen. De fastnar på damm, och när vi andas in dammet hamnar de i lungorna. Där kan strålningen ge lungcancer. I Sverige får omkring 500 personer per år lungcancer av radon i bostaden. De flesta av dem röker också.' },
        { typ: 'text', text: 'Man kan mäta radon med små dosor som får stå i huset under vintern. Halten mäts i becquerel per kubikmeter, Bq/m³. Är den högre än 200 Bq/m³ bör man göra något. Man kan vädra bättre, täta grunden eller sätta in en radonsug, som suger bort luften under huset.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Bly, kvicksilver och kadmium är giftiga metaller som inte kan brytas ner. Gruvor sprider dem.',
          'Metylkvicksilver samlas i fisk. Ju högre upp i näringskedjan, desto mer.',
          'Kadmium kan komma in i maten via konstgödsel. Bly kan finnas i kött från vilt.',
          'Radon är en radioaktiv gas från berget som kan ge lungcancer.',
          'Radon kan mätas och tas bort med bättre ventilation, tätning eller radonsug.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
