/* 📘 STANDARD – ur doc/leveranser/separationsmetoder/Kap1-D8-D-Vattenverk-och-reningsverk-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Vattnet renas två gånger' },
        { typ: 'text', text: 'Vattnet som kommer ur kranen har ofta passerat genom flera olika filter och bassänger. När vi har använt vattnet behöver det renas på nytt innan det släpps ut i naturen. Både vattenverk och reningsverk kombinerar flera separationsmetoder för att få bort olika slags föroreningar.' },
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
        { typ: 'rubrik', text: 'Flockning samlar mycket små korn till större flockar' },
        { typ: 'text', text: 'I en suspension kan de fasta partiklarna vara så små att de sjunker mycket långsamt. Ett exempel är lerpartiklar som gör vattnet i en sjö grumligt.' },
        { typ: 'text', text: 'Om man ska rena stora mängder vatten tar det för lång tid att vänta på att alla lerpartiklar ska sedimentera. Partiklarna kan dessutom vara så små att de passerar genom ett vanligt filter.' },
        { typ: 'text', text: 'Vid *flockning* tillsätter man ett ämne som kallas *flockningsmedel*. Det får de små partiklarna att klumpa ihop sig till större samlingar som kallas flockar.' },
        { typ: 'text', text: 'Flockarna sjunker snabbare än de enskilda partiklarna och är lättare att fånga upp i ett filter. De kan därför avlägsnas genom sedimentation eller filtrering.' },
        { typ: 'text', text: 'Flockning används för att samla ihop små fasta partiklar som redan finns i vattnet och som inte har löst sig.' },
        { typ: 'rubrik', text: 'Fällning bygger på en kemisk reaktion' },
        { typ: 'text', text: 'Ett ämne som är löst i vatten kan inte skiljas från vattnet med ett vanligt filter. Däremot kan man ibland omvandla det lösta ämnet till ett fast ämne som är lättare att skilja bort.' },
        { typ: 'text', text: 'Vid *fällning* tillsätter man ett ämne som reagerar med något som är löst i vattnet. Då bildas ett nytt ämne som är mycket svårlösligt. Det bildar små fasta korn. Man säger att ämnet faller ut.' },
        { typ: 'text', text: 'De fasta kornen kan sedan avlägsnas genom sedimentation eller filtrering.' },
        // [BILD D1: flockning och fällning jämförda, struktur: till vänster flockning, mycket små lerkorn i vatten och samma korn ihopklumpade till en stor flock efter att flockningsmedel tillsatts, ”inget nytt ämne bildas”. Till höger fällning, lösta joner i vattnet och ett tillsatt ämne som reagerar med dem så att små fasta korn av ett nytt ämne bildas, ”kemisk reaktion, nytt ämne”]
        { typ: 'figur', namn: 'bild', bild: 'img/m8-d1.svg', bredd: 440, hojd: 246, beskrivning: 'Till vänster flockning, där små lerkorn klumpar ihop sig till en flock. Till höger fällning, där lösta joner reagerar med ett tillsatt ämne och bildar små fasta korn av ett nytt ämne.', bildtext: 'Vid flockning klumpar små olösta korn ihop sig. Vid fällning bildas ett nytt fast ämne genom en reaktion.' },
        { typ: 'text', text: 'I reningsverk används fällning bland annat för att få bort lösta fosfatjoner ur avloppsvatten.' },
        { typ: 'text', text: 'Fällning skiljer sig från de andra separationsmetoderna i delkapitlet genom att den bygger på en kemisk reaktion. De andra metoderna skiljer ämnen åt utan att nya ämnen behöver bildas.' }
      ]
    },
    {
      id: 'vattenverk', titel: 'Vattenverk och reningsverk använder flera metoder efter varandra',
      block: [
        { typ: 'rubrik', text: 'Vattenverket gör dricksvatten' },
        { typ: 'text', text: 'Ett *vattenverk* renar vatten så att det kan användas som dricksvatten. Om vattnet hämtas från en sjö eller ett vattendrag kan reningen gå till på följande sätt.' },
        { typ: 'text', text: 'Först passerar vattnet genom ett galler som fångar upp grenar, löv och andra större föremål. Det är en form av filtrering.' },
        { typ: 'text', text: 'Sedan tillsätts ett flockningsmedel. De små partiklarna bildar flockar som får sjunka till botten i stora bassänger. Här kombineras flockning och sedimentation.' },
        { typ: 'text', text: 'Därefter rinner vattnet genom ett sandfilter. Små partiklar som fortfarande finns kvar fastnar mellan sandkornen. Även detta är filtrering.' },
        { typ: 'text', text: 'Till sist kan vattnet genomgå *desinfektion* för att oskadliggöra bakterier och andra mikroorganismer. Det kan ske med klor eller UV-ljus. Desinfektion är ingen separationsmetod.' },
        // [BILD D2: vattenverket, förlopp: 1. galler (filtrering), 2. flockningsmedel tillsätts (flockning), 3. bassäng där flockarna sjunker (sedimentation), 4. sandfilter (filtrering), 5. desinfektion, sedan till kranen. Varje steg med sitt namn och metoden inom parentes]
        { typ: 'figur', namn: 'bild', bild: 'img/m8-d2.svg', bredd: 440, hojd: 206, beskrivning: 'Ett vattenverk i fem steg från sjö till kran: galler, flockningsmedel, sedimentationsbassäng, sandfilter och desinfektion.', bildtext: 'Vattenverket använder flera separationsmetoder efter varandra och desinficerar sedan vattnet.' },
        { typ: 'text', text: 'Vattenverk kan också använda grundvatten. Det har redan renats på sin väg genom sand och grus i marken och behöver därför ofta mindre behandling. Däremot behöver man ofta ta bort järn och mangan.' },
        { typ: 'rubrik', text: 'Reningsverket renar avloppsvatten' },
        { typ: 'text', text: 'Ett *reningsverk* renar avloppsvatten från hushåll och industrier innan vattnet släpps ut i en sjö eller i havet.' },
        { typ: 'text', text: 'Vid *mekanisk rening* fångar galler upp skräp. Sand och slam får sedan sedimentera i bassänger.' },
        { typ: 'text', text: 'Vid *biologisk rening* bryter bakterier ner lösta organiska ämnen. Bakterierna växer och bildar tillsammans med andra partiklar ett slam som kan avlägsnas genom sedimentation.' },
        { typ: 'text', text: 'Vid *kemisk rening* tillsätts ämnen som gör att fosfat fälls ut. Det mesta av fosfatet i hushållens avloppsvatten kommer från urin och avföring.' },
        // [BILD D3: reningsverket, förlopp: 1. avloppsvatten in, galler (mekanisk rening), 2. bassäng där sand och slam sjunker (mekanisk rening), 3. bassäng med bakterier (biologisk rening), 4. fosfat fälls ut och sjunker (kemisk rening), 5. renat vatten ut i sjön]
        { typ: 'figur', namn: 'bild', bild: 'img/m8-d3.svg', bredd: 440, hojd: 206, beskrivning: 'Ett reningsverk i fem steg från avlopp till sjö: galler, sedimentation av sand och slam, biologisk rening med bakterier, fällning av fosfat och renat vatten ut.', bildtext: 'Reningsverket renar avloppsvattnet mekaniskt, biologiskt och kemiskt innan det släpps ut.' },
        { typ: 'text', text: 'Varför det är viktigt att få bort fosfor och kväve ur avloppsvattnet förklaras i kapitlet om hållbar utveckling.' }
      ]
    },
    {
      id: 'valja-metod', titel: 'Ämnenas egenskaper avgör vilken metod som passar',
      block: [
        { typ: 'rubrik', text: 'Varje metod bygger på en egenskap' },
        { typ: 'text', text: 'För att välja en separationsmetod behöver man först ta reda på vilka egenskaper som skiljer ämnena i blandningen åt.' },
        { typ: 'text', text: 'Skillnader i kornstorlek utnyttjas vid filtrering. Skillnader i densitet utnyttjas vid sedimentation, dekantering och centrifugering.' },
        { typ: 'text', text: 'Skillnader i löslighet utnyttjas vid extraktion och kromatografi. Skillnader i kokpunkt gör det möjligt att använda indunstning och destillation. Om ett ämne är magnetiskt kan det skiljas från andra ämnen med en magnet.' },
        // [BILD D4: egenskap och metod, struktur: fem rader med punkter under varandra, egenskapen till vänster och metoderna till höger: kornstorlek – filtrering, densitet – sedimentation, dekantering, centrifugering, löslighet – extraktion, kromatografi, kokpunkt – indunstning, destillation, magnetism – magnet]
        { typ: 'figur', namn: 'bild', bild: 'img/m8-d4.svg', bredd: 440, hojd: 192, beskrivning: 'Fem egenskaper och de separationsmetoder som bygger på dem: kornstorlek och filtrering, densitet och sedimentation, dekantering och centrifugering, löslighet och extraktion och kromatografi, kokpunkt och indunstning och destillation, magnetism och magnet.', bildtext: 'Varje separationsmetod bygger på en egenskap som skiljer ämnena åt.' },
        { typ: 'rubrik', text: 'Flera metoder kan kombineras' },
        { typ: 'text', text: 'En blandning av sand, koksalt och järnfilspån i vatten kan delas upp med flera separationsmetoder efter varandra.' },
        { typ: 'text', text: 'Först dras järnfilspånen ut med en magnet. Sedan filtreras blandningen. Sanden stannar kvar i filtret, medan det lösta saltet följer med vattnet genom filtret.' },
        { typ: 'text', text: 'Till sist indunstas filtratet. Vattnet förångas och saltet blir kvar. Om man även vill ta tillvara vattnet används destillation i stället för indunstning.' },
        // [BILD D5: sand, salt och järnfilspån i vatten skiljs åt, förlopp: 1. en magnet drar ut järnfilspånen, 2. blandningen filtreras och sanden stannar i filtret, 3. filtratet med det lösta saltet indunstas och saltet blir kvar. Under varje steg vad som tagits ut]
        { typ: 'figur', namn: 'bild', bild: 'img/m8-d5.svg', bredd: 440, hojd: 248, beskrivning: 'Tre steg: en magnet drar ut järnfilspånen, en filtrering fångar sanden, och indunstning av filtratet ger saltet.', bildtext: 'Tre egenskaper, tre metoder efter varandra: magnetism, kornstorlek och kokpunkt.' },
        { typ: 'text', text: 'Här knyts hela kapitlet om materia ihop. För att kunna skilja ämnen åt behöver man förstå deras egenskaper. Egenskaperna beror i sin tur på vilka partiklar ämnena består av, hur partiklarna är ordnade och hur de hålls ihop.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Vid flockning klumpar mycket små olösta korn ihop sig till flockar som kan sedimentera eller filtreras bort.',
          'Vid fällning reagerar ett tillsatt ämne med något som är löst, och ett nytt svårlösligt ämne faller ut. Fällning är den enda metoden i delkapitlet som bygger på en kemisk reaktion.',
          'Ett vattenverk använder galler, flockning, sedimentation och sandfilter, och desinficerar sedan vattnet.',
          'Ett reningsverk har mekanisk, biologisk och kemisk rening. Fosfat fälls ut i den kemiska reningen.',
          'Varje separationsmetod bygger på en egenskap: kornstorlek, densitet, löslighet, kokpunkt eller magnetism. Flera metoder kan kombineras.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
