/* 📗 ENKEL – ur doc/leveranser/fossila-branslen/Kap2-D3-C-Kol-och-naturgas-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Kol och naturgas är två helt olika bränslen' },
        { typ: 'text', text: 'Kol är svarta stenar som grävs upp ur gruvor. Naturgas är en gas som pumpas upp ur berget. Båda är fossila bränslen, och tillsammans ger de ungefär hälften av all energi i världen.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad kol och torv är',
          'hur kol blir *koks* genom *torrdestillation*, och hur koks används för att göra järn',
          'hur *naturgas* används och fraktas'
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
        { typ: 'text', text: 'Det som grävs upp i en kolgruva är inte rent kol. Det är ett material som mest består av kol, men som också innehåller vatten, svavel, andra kolföreningar och olika mineralämnen.' },
        { typ: 'text', text: 'Ju mer kol det finns i materialet, desto bättre är det som bränsle.' },
        { typ: 'rubrik', text: 'Stenkol och brunkol' },
        { typ: 'text', text: 'Stenkol innehåller 75 till 90 procent kol. Det drev ångmaskinerna under industrialiseringen. I dag används det för att göra el och stål.' },
        { typ: 'text', text: 'Brunkol är yngre. Det innehåller mindre kol och mycket vatten. Det måste torkas innan det kan användas, och det ger ändå mindre energi än stenkol.' },
        { typ: 'rubrik', text: 'Torv används lite' },
        { typ: 'text', text: 'Torv är halvt förmultnade växter från mossar och kärr. Ungefär en sjundedel av Sverige är torvmark.' },
        { typ: 'text', text: 'Men torv används nästan inte alls som bränsle i Sverige. Färsk torv är nästan bara vatten och måste torkas länge. Det kostar mycket energi.' },
        // [BILD G3: befintlig k3-g3, Torv i genomskärning (AI-bild). Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k3-g3.webp', bredd: 1254, hojd: 1254, beskrivning: 'En torvmark i genomskärning. Överst växer mossa och tuvull. Under ytan ligger ett tjockt lager mörkbrun torv där man fortfarande kan se rester av växtdelar. Vatten står kvar i torven.', bildtext: 'Torv är växter som bara delvis brutits ner. Vattnet är det som håller nedbrytningen borta.' }
      ]
    },
    {
      id: 'koks', titel: 'Koks framställs ur stenkol och används till järn',
      block: [
        { typ: 'rubrik', text: 'Upphettning utan luft' },
        { typ: 'text', text: 'För att göra järn duger inte vanligt stenkol. Då behövs ett renare material. Det får man genom *torrdestillation*:' },
        { typ: 'numrerad', punkter: [
          'Stenkol hettas upp till ungefär 1 000 °C.',
          'Ingen luft släpps in. Utan syre kan kolet inte brinna.',
          'Gaser och tjära drivs ut ur kolet.',
          'Kvar blir *koks*, som är nästan rent kol.'
        ] },
        { typ: 'text', text: 'Gaserna är mest vätgas och metan. De kan användas som bränsle.' },
        { typ: 'rubrik', text: 'Trä kan också torrdestilleras' },
        { typ: 'text', text: 'Samma sak går att göra med trä. Då blir det träkol, som i en grill. Ur träet kommer också en vätska med metanol, som därför kallas träsprit.' },
        { typ: 'text', text: 'Förr gjorde man träkol i kolmilor. Det var stora högar av ved som täcktes med jord, så att veden glödde utan att brinna upp.' },
        { typ: 'rubrik', text: 'Koks behövs för att göra järn' },
        { typ: 'text', text: 'Järn finns inte som rent järn i marken. Det sitter ihop med syre i järnmalm. För att få fram järnet måste syret tas bort.' },
        { typ: 'text', text: 'Det gör man i en masugn. Där tar kolet syret från järnmalmen, och kvar blir smält järn.' },
        { typ: 'text', text: 'Men syret försvinner inte. Det följer med kolet och blir koldioxid. Därför ger ståltillverkning mycket stora utsläpp av koldioxid. Det går inte att rena bort, eftersom det är en del av själva reaktionen.' },
        // [BILD G2: befintlig k3-g2, Från stenkol till järn. Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k3-g2.svg', bredd: 800, hojd: 400, beskrivning: 'Till vänster en sluten ugn där stenkol hettas till 1000 grader utan luft, så att tjära och gaser drivs ut och koks blir kvar. Till höger en masugn där koks och järnmalm går in, luft blåses in nedtill, smält järn kommer ut i botten och koldioxid upptill.', bildtext: 'Först drivs det flyktiga ut ur stenkolet. Sedan använder man koksen för att få syret ur järnmalmen.' }
      ]
    },
    {
      id: 'naturgas', titel: 'Naturgas transporteras i rör eller som vätska',
      block: [
        { typ: 'rubrik', text: 'Naturgas är nästan bara metan' },
        { typ: 'text', text: 'Naturgas är nästan bara metan, \\(\\ce{CH4}\\)⁠. Den finns i hålrum i berget, under havsbotten och på land. Den används till uppvärmning, el och som bränsle i bilar och bussar.' },
        { typ: 'rubrik', text: 'Gas är svår att frakta' },
        { typ: 'text', text: 'En gas tar mycket plats. Därför går det inte att lasta naturgas på en vanlig båt.' },
        { typ: 'text', text: 'I stället byggs långa rörledningar. Det andra sättet är att kyla gasen till −162 °C. Då blir den flytande och kan fraktas i fartyg.' },
        { typ: 'text', text: 'Två rörledningar under Östersjön, som heter Nord Stream, byggdes för att föra gas från Ryssland till Tyskland. De sprängdes 2022 och används inte.' },
        // [BILD H1: befintlig k3-h1, Rör eller fartyg. Bildtext Enkel oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k3-h1.svg', bredd: 800, hojd: 338, beskrivning: 'Till vänster en rörledning över en havsbotten mellan två landmassor. Till höger en anläggning som kyler gasen till minus 162 grader, ett fartyg som fraktar den, och en mottagningsanläggning.', bildtext: 'Gas går inte att lasta på vilken båt som helst. Antingen ett rör, eller extrem kyla.' },
        { typ: 'rubrik', text: 'Naturgas ger minst koldioxid' },
        { typ: 'text', text: 'Naturgas ger mindre koldioxid än olja och kol när den brinner. Men den är ändå ett fossilt bränsle, och kolet i den kommer från berget. Om metan läcker ut utan att brinna värmer det dessutom jorden mycket.' },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: kol är ett fast bränsle som kan göras om till koks genom torrdestillation, och naturgas är nästan bara metan som fraktas i rör eller som vätska.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Kol innehåller mest kol men också vatten, svavel och andra ämnen. Stenkol ger mest energi.',
          'Torv används mycket lite som bränsle i Sverige.',
          'Vid torrdestillation hettas stenkol upp utan luft, och kvar blir koks. Trä ger träkol.',
          'Koks används för att göra järn. Då bildas koldioxid.',
          'Naturgas är nästan bara metan. Den ger minst koldioxid av de fossila bränslena.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
