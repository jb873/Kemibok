/* 📘 STANDARD – ur doc/leveranser/fossila-branslen/Kap2-D3-C-Kol-och-naturgas-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Kol och naturgas är två helt olika bränslen' },
        { typ: 'text', text: 'Kol och naturgas står tillsammans för ungefär hälften av världens energi. Kol ger drygt en fjärdedel och naturgas ungefär en fjärdedel. Men bränslena är mycket olika. Kol är ett fast material som bryts i gruvor och som har använts i flera hundra år. Naturgas är nästan bara metan och måste transporteras i rör eller kylas till vätska.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad stenkol, brunkol och torv innehåller och används till',
          'hur *torrdestillation* ger *koks*, och varför ståltillverkning ger så mycket koldioxid',
          'hur *naturgas* används och transporteras, och varför den ger minst koldioxid av de fossila bränslena'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'kol', titel: 'Kol och torv är fasta bränslen',
      block: [
        { typ: 'rubrik', text: 'Kol är inte rent kol' },
        { typ: 'text', text: 'Det man bryter i en kolgruva är inte grundämnet kol i ren form. Det är ett material som till största delen består av kol, men som också innehåller andra kolföreningar, vatten, svavel och olika mineralämnen. Hur stor andelen kol är varierar mellan olika sorter, och det är just den andelen som avgör kvaliteten. Hur kolet bildades kan du läsa om i texten om hur fossila bränslen bildas.' },
        { typ: 'rubrik', text: 'Stenkol ger mest energi' },
        { typ: 'text', text: 'Stenkol innehåller 75 till 90 procent kol. Det drev ångmaskinerna under industrialiseringen. I dag används det framför allt i kraftverk för att göra el och i ståltillverkningen.' },
        { typ: 'text', text: 'Brunkol är yngre och innehåller 60 till 70 procent kol. Det innehåller dessutom mycket vatten och måste torkas innan det kan användas. Även torkat ger brunkol mindre energi per kilo än stenkol.' },
        { typ: 'rubrik', text: 'Torv är ett bränsle i liten skala' },
        { typ: 'text', text: 'Torv är det första steget i serien, halvt förmultnade växtdelar från mossar och kärr. Ungefär en sjundedel av Sveriges yta är torvmark. Som bränsle används torv ändå mycket lite i Sverige. Råtorv innehåller 80 till 90 procent vatten och måste torkas, vilket kostar både tid och energi. Efter torkningen är kolhalten 55 till 60 procent, alltså lägre än i brunkol. Torv innehåller också svavel, precis som kol.' },
        // [BILD G3: befintlig k3-g3, Torv i genomskärning (AI-bild). Alt och bildtexter oförändrade]
        { typ: 'figur', namn: 'bild', bild: 'img/k3-g3.webp', bredd: 1254, hojd: 1254, beskrivning: 'En torvmark i genomskärning. Överst växer mossa och tuvull. Under ytan ligger ett tjockt lager mörkbrun torv där man fortfarande kan se rester av växtdelar. Vatten står kvar i torven.', bildtext: 'I den vattenmättade torven når inget syre ner, och därför fortsätter lagret att växa.' }
      ]
    },
    {
      id: 'koks', titel: 'Koks framställs ur stenkol och används till järn',
      block: [
        { typ: 'rubrik', text: 'Torrdestillation driver ut det som förångas' },
        { typ: 'text', text: 'Stenkol går att använda direkt som bränsle, men för att framställa järn duger det inte. Då krävs ett renare material. Det framställs genom *torrdestillation*. Stenkol hettas upp till ungefär 1 000 °C utan tillgång till luft. Eftersom det inte finns något syre kan kolet inte brinna. I stället drivs de ämnen ut som förångas.' },
        { typ: 'text', text: 'Det som avgår är gaser och tjära. Gaserna är mest vätgas och metan, med lite kolmonoxid, och de används som bränsle. Tjäran blir råvara i kemisk industri.' },
        { typ: 'rubrik', text: 'Kvar blir koks' },
        { typ: 'text', text: 'Kvar i ugnen ligger *koks*, ett poröst material som är nästan rent kol. Koks ryker inte lika mycket som stenkol när det brinner, eftersom de flyktiga ämnena redan är borta.' },
        { typ: 'text', text: 'Även trä kan torrdestilleras. Då blir träkol kvar, samma material som du mötte i delkapitlet om kolatomen. Vätskan som avgår innehåller bland annat metanol, som därför också kallas träsprit. Förr gjordes träkol i kolmilor, stora högar av ved som fick glöda under ett lager jord så att luften stängdes ute.' },
        { typ: 'rubrik', text: 'Koks används för att framställa järn' },
        { typ: 'text', text: 'Järn finns inte som järn i marken. Det sitter bundet till syre i järnmalm. För att få fram järn måste syret bort, och det är där koksen kommer in. I masugnen tar kolet syret från järnmalmen, och kvar blir smält järn.' },
        { typ: 'text', text: 'Syret försvinner inte. Det följer med kolet och bildar koldioxid. Det är därför ståltillverkning ger så stora utsläpp. Koldioxiden är inte ett spill som kan renas bort, den är en del av själva reaktionen.' },
        // [BILD G2: befintlig k3-g2, Från stenkol till järn. Alt och bildtexter oförändrade]
        { typ: 'figur', namn: 'bild', bild: 'img/k3-g2.svg', bredd: 800, hojd: 400, beskrivning: 'Till vänster en sluten ugn där stenkol hettas till 1000 grader utan luft, så att tjära och gaser drivs ut och koks blir kvar. Till höger en masugn där koks och järnmalm går in, luft blåses in nedtill, smält järn kommer ut i botten och koldioxid upptill.', bildtext: 'Torrdestillationen sker utan luft, masugnen med. Skillnaden avgör vad som händer med kolet.' }
      ]
    },
    {
      id: 'naturgas', titel: 'Naturgas transporteras i rör eller som vätska',
      block: [
        { typ: 'rubrik', text: 'Naturgas är nästan bara metan' },
        { typ: 'text', text: 'Naturgas består till största delen av metan, \\(\\ce{CH4}\\)⁠, som du mötte i delkapitlet om kolväten. Den finns i hålrum i berggrunden, både under havsbotten och på land, och används till uppvärmning, el, industri och som bränsle i fordon.' },
        { typ: 'rubrik', text: 'Gasen måste transporteras i rör eller kylas' },
        { typ: 'text', text: 'En gas tar mycket större plats än en vätska. Naturgas går därför inte att lasta på en vanlig båt som olja. I stället byggs rörledningar, ofta mycket långa. Den andra vägen är att kyla gasen till −162 °C, så att den blir flytande naturgas. Då kan den fraktas i fartyg. Det är dyrare, men fartyget kan gå vart som helst.' },
        { typ: 'text', text: 'Rörledningarna gör länder beroende av varandra. Två ledningar under Östersjön, Nord Stream, byggdes för att föra rysk naturgas till Tyskland. De skadades av sprängningar 2022 och används inte. I Sverige används lite naturgas, eftersom det bara finns ett rörnät i sydvästra delen av landet.' },
        // [BILD H1: befintlig k3-h1, Rör eller fartyg. Kontrollera att bildtexten och alt-texten inte beskriver Nord Stream som i drift. Annars oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k3-h1.svg', bredd: 800, hojd: 330, beskrivning: 'Till vänster en rörledning över en havsbotten mellan två landmassor. Till höger en anläggning som kyler gasen till minus 162 grader, ett fartyg som fraktar den, och en mottagningsanläggning.', bildtext: 'Rörledningen är billigare men går bara mellan två punkter. Flytande naturgas är dyrare men kan gå vart som helst.' },
        { typ: 'rubrik', text: 'Naturgas ger minst koldioxid av de fossila bränslena' },
        { typ: 'text', text: 'Naturgas ger mindre koldioxid för samma mängd energi än olja, och bara ungefär hälften så mycket som kol. Varför det är så förklaras i texten om förbränningen. Den innehåller dessutom mindre svavel och tungmetaller.' },
        { typ: 'text', text: 'Men naturgas är fortfarande ett fossilt bränsle. Kolet kommer från berggrunden och tillförs luften när gasen brinner. Och metan som läcker ut utan att brinna är en kraftig växthusgas.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Kol är inte rent kol utan innehåller också andra kolföreningar, vatten, svavel och mineralämnen. Stenkol har mest kol och ger mest energi.',
          'Torv är det första steget i serien och används mycket lite som bränsle i Sverige.',
          'Vid torrdestillation hettas stenkol upp utan luft. Gaser och tjära drivs ut, och kvar blir koks. Trä ger på samma sätt träkol och träsprit.',
          'I masugnen tar kolet syret från järnmalmen. Då bildas koldioxid, som är en del av själva reaktionen.',
          'Naturgas är nästan bara metan. Den transporteras i rör eller som flytande gas och ger minst koldioxid av de fossila bränslena, men läckt metan är en kraftig växthusgas.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
