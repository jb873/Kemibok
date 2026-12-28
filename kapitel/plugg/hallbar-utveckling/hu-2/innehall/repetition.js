/* Läsa-boken – skriven av verktyg/plugg-lasbok.js ur doc/leveranser/plugg/Plugg-HU-2-Kretslopp-och-miljoproblem-v1.md. Ändra inte här: ändra källan och kör
 * verktyget. Texten är den godkända leveransen, ordagrant. */
Bok.niva('repetitionsbok', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Miljöproblem är kretslopp som har rubbats' },
        { typ: 'text', text: 'Det här är en sammanfattning av de två sista delkapitlen i Hållbar utveckling och kretslopp. Det första handlar om fyra kretslopp: vattnets, kolets, kvävets och fosforns. Det andra handlar om sex miljöproblem. De hänger ihop. Den förstärkta växthuseffekten är kolets kretslopp ur balans, och övergödningen är kvävets och fosforns. Därför används de sex principerna från förra temat hela vägen: resurser, spridning, halt, tid, jämvikt och egenskaper.' },
        { typ: 'text', text: 'Det här repeterar du:' },
        { typ: 'punkter', punkter: [
          'vattnets, kolets, kvävets och fosforns kretslopp',
          'växthuseffekten och klimatet',
          'ozonskiktet',
          'övergödningen och avloppsvattnet',
          'metaller och radon',
          'plast i miljön',
          'återvinning och livscykelanalys'
        ] }
      ]
    },
    {
      id: 'kretslopp', titel: 'Ämnena går i kretslopp mellan luft, vatten, mark och det levande', numrerad: true,
      block: [
        { typ: 'rubrik', text: 'Solen driver vattnets kretslopp' },
        { typ: 'text', text: 'Ett *kretslopp* är ett förlopp där ett ämne hela tiden förflyttas och återkommer. Vatten *avdunstar* från hav, sjöar och växter, *kondenserar* till moln och faller som *nederbörd*. En del rinner av som *ytvatten*, en del sjunker ner och blir *grundvatten*, och till sist når vattnet havet igen. Solen ger energin. Omkring 97 procent av jordens vatten är saltvatten, och det mesta av sötvattnet är bundet som is. Därför behöver sötvattnet användas sparsamt.' },
        { typ: 'rubrik', text: 'Partikelmodellen förklarar vattnets resa' },
        { typ: 'text', text: 'Vattenmolekylerna rör sig hela tiden. Vid ytan kan en molekyl få så hög fart att den lämnar vätskan, och det sker vid alla temperaturer. Det är framför allt snabba molekyler som lämnar, så det som blir kvar kyls, på samma sätt som huden kyls när svett avdunstar. Varm och fuktig luft har lägre *densitet* och stiger, kyls av och kondenserar till moln. Is har lägre densitet än vatten och flyter, så sjöar fryser uppifrån. Inga vattenmolekyler försvinner på vägen.' },
        { typ: 'rubrik', text: 'Kolet flyttar mellan kollager' },
        { typ: 'text', text: 'Kol finns i *kollager*: luften, haven, det levande, marken och berggrunden. I det *korta kretsloppet* flyttar kolet på år och årtionden. Fotosyntesen tar upp koldioxid, och cellandning, *nedbrytare* och förbränning av biomassa släpper ut den igen. Mellan luft och hav råder dynamisk jämvikt. I det *långa kretsloppet* lagras kol i *fossila bränslen* och kalksten och återvänder på miljontals år, bland annat genom vulkaner.' },
        { typ: 'rubrik', text: 'Förbränningen kopplar ihop kolets två kretslopp' },
        { typ: 'text', text: 'När vi förbränner fossila bränslen flyttas kol från det långa kretsloppet till det korta på några årtionden. Tillförseln av koldioxid till luften blir större än vad växter och hav hinner ta upp, och halten ökar. Kolet i ved och andra *biobränslen* kommer från det korta kretsloppet och kan tas upp igen av ny skog, men det tar ofta många årtionden. Kolet går i kretslopp, men energin gör det inte: den kommer från solen och avges till slut som värme.' },
        { typ: 'rubrik', text: 'Bakterier för kvävet runt' },
        { typ: 'text', text: 'Ungefär 78 procent av luften är kvävgas, men växterna kan inte använda den eftersom trippelbindningen är för stark. Vid *kvävefixering* omvandlar bakterier, till exempel i ärtväxternas rotknölar, kvävgas till *ammonium*. När döda organismer bryts ner frigörs ammonium, som bakterier omvandlar till *nitrat* vid *nitrifikation*. Vid *denitrifikation*, i syrefattig miljö, blir nitrat kvävgas igen. Nitrat löser sig lätt i vatten och kan läcka ut till grundvatten, sjöar och hav.' },
        { typ: 'rubrik', text: 'Människan har ändrat kvävets kretslopp' },
        { typ: 'text', text: 'Med *konstgödsel* omvandlar industrin luftens kvävgas till föreningar som växterna kan använda, och det har gett större skördar. Gödsel avger *ammoniak*, och förbränning vid hög temperatur bildar *kväveoxider*. Människan bildar nu minst lika mycket användbart kväve som den naturliga kvävefixeringen på land. Det som växterna inte tar upp kan läcka ut och ge övergödning. *Våtmarker* kan ta bort kväve genom denitrifikation.' },
        { typ: 'rubrik', text: 'Fosforns kretslopp är det långsammaste' },
        { typ: 'text', text: 'Fosfor kommer från mineral i berggrunden. När berget vittrar frigörs *fosfat*, som växterna tar upp och som kan gå många varv mellan marken och det levande. Kretsloppet har ingen gasfas. Fosfat binds till jordpartiklar och följer med när regn spolar bort jord. Fosfor som hamnar i *sediment* på havsbotten kan bli berg igen först efter miljontals år. I många sjöar är fosfor det ämne som begränsar hur mycket alger kan växa.' },
        { typ: 'rubrik', text: 'Människan har gjort fosforns väg enkelriktad' },
        { typ: 'text', text: '*Fosfatmalm* är en ändlig resurs. Fosforn går från gruvan till konstgödsel, åkrar, mat och avlopp, och mycket hamnar i sjöar och hav. Där är den i praktiken förlorad som resurs, fast atomerna finns kvar. I reningsverk kan fosfat tas bort genom *kemisk fällning* och hamna i *slammet*. Fosforn i slam och urin kan föras tillbaka till åkrarna, om det kan ske utan att skadliga ämnen följer med.' },
        { typ: 'text', text: 'De fyra kretsloppen hänger ihop. Vattnet för med sig föreningar som innehåller kol, kväve och fosfor, och människans verksamhet har förändrat flödena i alla fyra.' },
        { typ: 'rubrik', text: 'Det här brukar proven pröva' },
        { typ: 'text', text: 'Proven frågar ofta efter ett kretslopp i flera steg: hur en kolatom från en grillad kotlett kan hamna i luften och sedan i en växt, eller hur kväve blir tillgängligt för växter. Förbränning, materians uppbyggnad och fotosyntes ska kopplas ihop. Ett steg ger E, två ger C, och alla tre sammankopplade ger A. Proven frågar också vad som händer när fosfor läcker ur kretsloppet och varför fosfor är svår att få tillbaka.' }
      ]
    },
    {
      id: 'miljoproblem', titel: 'Människan har rubbat kretsloppen och skapat miljöproblem', numrerad: true,
      block: [
        { typ: 'rubrik', text: 'Den naturliga växthuseffekten gör jorden beboelig' },
        { typ: 'text', text: 'Solen värmer jordytan, och jordytan strålar ut *värmestrålning*. *Växthusgaser* som vattenånga, koldioxid, metan och lustgas tar upp en del av den och strålar tillbaka en del mot jordytan. Det är den *naturliga växthuseffekten*. Den höjer jordens medeltemperatur från omkring −18 °C till +15 °C. När jorden strålar ut lika mycket energi som den tar emot råder *energibalans*. Det är principen om tillförsel och bortförsel, tillämpad på energi.' },
        { typ: 'rubrik', text: 'Människan förstärker växthuseffekten' },
        { typ: 'text', text: 'När halten växthusgaser ökar minskar bortförseln av energi. Energibalansen rubbas och temperaturen stiger tills en ny balans uppstår vid en högre temperatur. Koldioxidhalten har ökat från omkring 280 ppm till omkring 425 ppm. *Metan* kommer bland annat från idisslare och soptippar och ger ungefär 30 gånger så stor uppvärmning som samma massa koldioxid. Uppvärmningen höjer havsnivån och ger mer extremt väder. Tinande *permafrost* och smältande is ger *självförstärkning*.' },
        { typ: 'rubrik', text: 'Klimatpåverkan kan minska' },
        { typ: 'text', text: 'Utsläppen minskar när fossila bränslen ersätts med förnybar el, när energin används effektivare och när vi reser och transporterar på andra sätt. Vätgas bildar bara vatten när den reagerar med syrgas, men framställs i dag mest ur fossilgas.' },
        { typ: 'text', text: 'Kol kan också lagras. En *kolsänka*, som växande skog, tar upp mer kol än den avger. Med *CCS* kan koldioxid avskiljas och lagras i berggrunden. Genom Parisavtalet från 2015 enades världens länder om att hålla uppvärmningen väl under 2 °C. För att värdera åtgärder jämför man hur mycket de minskar utsläppen och hur länge kolet förblir lagrat.' },
        { typ: 'text', text: 'Principerna i problemet: jämvikt (tillförsel och bortförsel av energi, både vid jordytan och i kolets kretslopp), halt (ppm koldioxid), tid (koldioxid finns kvar i hundratals år) och tröskeleffekter (självförstärkning).' },
        { typ: 'rubrik', text: 'Freoner bröt ner ozonskiktet' },
        { typ: 'text', text: '*Ozonskiktet* i stratosfären tar upp det mesta av solens farligaste *UV-strålning*. Ozon bildas och bryts ner hela tiden och låg länge i balans. *Freoner* är så stabila att de hinner spridas upp till stratosfären. Där frigörs kloratomer som fungerar som *katalysatorer*: en enda kloratom kan bryta ner tusentals ozonmolekyler. *Montrealprotokollet* från 1987 har fasat ut nästan alla ozonnedbrytande ämnen, men skiktet över Antarktis väntas återhämta sig först omkring 2066.' },
        { typ: 'text', text: 'Utan ozonskiktet skulle fler drabbas av hudcancer och grå starr, och växter och plankton skulle skadas. Ozonhålet och växthuseffekten är två olika problem. Ozonhålet släpper in mer UV-strålning, växthuseffekten handlar om värmestrålning. *Marknära ozon* bildas av avgaser i solljus och irriterar luftvägarna. Samma ämne skyddar högt upp och skadar där vi andas.' },
        { typ: 'text', text: 'Principerna i problemet: spridning (freonerna når stratosfären), egenskaper (stabiliteten), jämvikt (bildning och nedbrytning av ozon) och tid (lång återhämtningstid).' },
        { typ: 'rubrik', text: 'Övergödning ger syrebrist' },
        { typ: 'text', text: 'När mer kväve och fosfor tillförs än vad som förs bort växer alger mycket mer än vanligt, och det kallas *övergödning*. Döda alger sjunker och bryts ner av bakterier som förbrukar syrgas. Det kan ge *syrebrist* och *döda bottnar*, som i stora delar av Östersjön. Varmt vatten löser mindre syrgas. Syrefria bottnar släpper dessutom ut fosfor från sedimenten, så övergödningen förstärker sig själv.' },
        { typ: 'text', text: 'Näringen kommer från jordbruket, avloppsvatten och förbränning. *Våtmarker* och *kantzoner* fångar upp näringsämnen. Reningsverk tar bort omkring 95 procent av fosforn och en del av kvävet. Slammet kan bli *biogas* och gödsel, men kan innehålla metaller och läkemedelsrester. Läkemedel ska lämnas till apoteket, eftersom reningsverken inte tar bort allt.' },
        { typ: 'text', text: 'Principerna i problemet: halt (för mycket näring), jämvikt (tillförsel och bortförsel), tid (tröskeleffekt när en sjö snabbt blir grumlig) och egenskaper (nitrat löser sig, fosfat följer jordpartiklar).' },
        { typ: 'rubrik', text: 'Metaller kan inte brytas ner' },
        { typ: 'text', text: 'Bly, kvicksilver och kadmium är *tungmetaller* som skadar redan i låga halter. Bly kan skada nervsystemet, och barn är särskilt känsliga. De är grundämnen och kan bara flyttas, aldrig brytas ner. Gruvdrift sprider dem mycket mer än naturen gör, och gruvavfall kan läcka i hundratals år. Bakterier kan göra kvicksilver till *metylkvicksilver*, som ökar för varje steg i näringskedjan, *biomagnifikation*, och når höga halter i gädda och abborre. Därför finns kostråd om insjöfisk.' },
        { typ: 'text', text: 'Kadmium når oss genom maten, delvis från fosforgödsel, och bly kan finnas i viltkött. När blyet togs bort ur bensinen sjönk halterna i miljön kraftigt, vilket syns i mossa som samlats in sedan 1970-talet.' },
        { typ: 'text', text: '*Radon* är en radioaktiv ädelgas som bildas när uran i berggrunden sönderfaller. Den kan tränga in i hus genom grunden och orsaka lungcancer. Halten kan mätas och sänkas med ventilation, tätning och radonsug.' },
        { typ: 'text', text: 'Principerna i problemet: spridning (från gruvor, via vatten och näringskedjor), halt (biomagnifikation), tid (gruvavfall läcker länge) och resurser (metaller är ändliga och kan återvinnas).' },
        { typ: 'rubrik', text: 'Plast blir mikroplast' },
        { typ: 'text', text: 'Plast bryts ner mycket långsamt, men UV-strålning och nötning får den att spricka i allt mindre bitar. Bitar under 5 millimeter kallas *mikroplast*. Den kommer också från bildäck, konstgräs och fleece. Djur kan förväxla plast med föda, och mikroplast har hittats i mat, dricksvatten och människokroppen. *Tillsatser* som *mjukgörare* och *flamskyddsmedel* kan läcka ut. Många plaster är opolära, så opolära miljögifter som PCB och DDT samlas på plastbitarna enligt ”lika löser lika”.' },
        { typ: 'text', text: '*Biobaserad plast* tillverkas av förnybara råvaror men behöver inte vara nedbrytbar. *Nedbrytbar plast*, som PLA, bryts ofta ner bara i industriell kompost. Hur mycket en påse belastar miljön beror på råvaran, hur många gånger den används och var den hamnar.' },
        { typ: 'text', text: 'Principerna i problemet: tid (långsam nedbrytning), spridning (med vind, floder och hav), egenskaper (opolär plast drar till sig miljögifter) och resurser (råvaran kan vara fossil eller förnybar).' },
        { typ: 'rubrik', text: 'Återvinning sluter kretsloppet' },
        { typ: 'text', text: 'I en *linjär ekonomi* blir produkter till avfall. I en *cirkulär ekonomi* används produkter och material så länge som möjligt, som i naturens kretslopp. *Avfallstrappan* visar ordningen: förebygga, återanvända, *materialåtervinning*, *energiåtervinning* och sist *deponering*. Metaller och glas kan återvinnas många gånger. Att återvinna aluminium kräver bara omkring 5 procent av energin för nytt aluminium. Papper, plast och textilier är svårare, eftersom fibrer och kedjor blir kortare eller materialen är blandade.' },
        { typ: 'text', text: 'En *livscykelanalys* undersöker en produkts miljöpåverkan från råvara till avfall. Växthusgaser räknas om till *koldioxidekvivalenter*. En tygkasse kräver mer resurser än en plastpåse och behöver användas många gånger för att bli det bättre valet. Resultatet beror på vad som räknas med, och därför behövs källkritik.' },
        { typ: 'text', text: 'Principerna i problemet: resurser (ändliga råvaror kan användas igen) och spridning (samlade atomer är lätta att återvinna, utspridda är i praktiken förlorade). Genom att hushålla med resurserna och minska spridningen kan flera miljöproblem begränsas samtidigt.' },
        { typ: 'rubrik', text: 'Det här brukar proven pröva' },
        { typ: 'text', text: 'Det här är provens största område. Proven ber dig resonera om följder i flera led: ett drivmedel, återvinning av textil, plastpåsar. Ett led är en följd med en naturvetenskaplig förklaring, och två led betyder att förklaringen själv får en följd. Varje år finns en argumenterande text med faktablad, till exempel om förpackningar, skoltröjor eller matkassar. Proven frågar också om övergödningens orsak och följd och om källkritik. Principerna hjälper dig att hitta stegen. Ekonomiska argument räknas inte.' }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Vattnet avdunstar, kondenserar och faller som nederbörd, och solen driver kretsloppet.',
          'Kolet flyttar snabbt i det korta kretsloppet och på miljontals år i det långa. Förbränning av fossila bränslen flyttar kol från det långa till det korta, och halten koldioxid ökar.',
          'Bakterier fixerar, omvandlar och återför kvävet. Fosfor kommer från berggrunden och har inget kretslopp genom luften.',
          'Fler växthusgaser rubbar jordens energibalans, och temperaturen stiger tills en ny balans uppstår.',
          'Freoner bröt ner ozonskiktet. Montrealprotokollet har gjort att det återhämtar sig, men det tar årtionden.',
          'Övergödning ger algblomning, syrebrist och döda bottnar. Våtmarker och reningsverk minskar tillförseln.',
          'Metaller kan inte brytas ner. Metylkvicksilver ökar i näringskedjan. Radon från berggrunden kan ge lungcancer.',
          'Plast blir mikroplast, läcker tillsatser och drar till sig miljögifter.',
          'En cirkulär ekonomi och avfallstrappan hushållar med resurserna. En livscykelanalys jämför produkter från råvara till avfall.',
          'De sex principerna förklarar alla miljöproblemen: var ämnet kommer ifrån, hur det sprids, vilka halter det når, hur länge det finns kvar, vilken balans som rubbas och vilka egenskaper som avgör vägen.'
        ] }
      ]
    }
  ]
});
