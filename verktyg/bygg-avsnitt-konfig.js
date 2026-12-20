// bygg-avsnitt-konfig.js – per-avsnitt konfiguration för bygg-avsnitt.js och bygg-djupdykning.js
// (det leveransen inte säger maskinläsbart: slug/titel, djupdykningar, bildankare, faktaruta-ankare).
'use strict';
const AVSNITT_REPETITION = {
  1: { slug: 'atomer-molekyler-joner', titel: 'Atomer, molekyler och joner', sub: 'materiens minsta byggstenar',
       dd: [{ slug: 'kvarkar', titel: 'Kvarkar', ikon: '⚛️' }],
       bilder: {
         'atommodell-litium.webp': { aktiv: ['enkel', 'standard'], enkel: 'protoner och neutroner inne i kärnan, elektroner utanför', standard: '**protoner** och **neutroner**.' },
         'attrahera-repellera.webp': { aktiv: ['enkel', 'standard'], enkel: 'snäpper de ihop', standard: '**attraherar** varandra.' },
         'grundamne-forening.webp': { aktiv: ['enkel', 'standard'], enkel: 'bara genom att titta på formeln', standard: 'Genom att titta på vilka atomslag som ingår' },
         'litium-atom-och-jon.webp': { aktiv: ['enkel', 'standard'], enkel: 'Det lilla plustecknet visar att laddningen är positiv', standard: 'Plustecknet visar att partikeln har en positiv laddning' }
       },
       // faktarutan (leveransens ## FAKTARUTA-sektion) läggs efter ankarstycket och den figur som följer det
       faktaruta: { enkel: 'snäpper de ihop', standard: '**attraherar** varandra.' } },
  2: { slug: 'periodiska-systemet', titel: 'Det periodiska systemet', sub: 'hur atomslagen hänger ihop',
       dd: [{ slug: 'adelgaser-som-reagerar', titel: 'Ädelgaser som ändå reagerar', ikon: '💡' }],
       bilder: {
         // leveransen saknar bildspec; spec från Joachim 2026-09-13, bilden är en genererad SVG (verktyg/bilder-svg.js)
         'periodiska-systemet-forenklat.svg': { aktiv: ['enkel', 'standard'], enkel: 'siffra som kallas **atomnummer**', standard: 'och dess **atomnummer**',
           spec: { underdel: 'a', alt: 'Ett förenklat periodiskt system med de tre första perioderna. Väte och helium står ensamma i första raden. Grupp 1, 2, 17 och 18 är färgmarkerade, och varje ruta visar atomnummer och kemisk beteckning.',
             enkel: 'De tre första perioderna. Raderna är perioder, kolumnerna är grupper. De fyra färgade kolumnerna är de som har egna namn.',
             standard: 'Ett förenklat periodiskt system. Lägg märke till luckan i period 2 och 3 — i det fullständiga systemet sitter övergångsmetallerna där, men de tillkommer först i period 4.' } }
       } },
  3: { slug: 'kemiska-bindningar', titel: 'Kemiska bindningar', sub: 'vad som håller ihop ämnen',
       dd: [{ slug: 'koksalt-ofarligt', titel: 'Varför koksalt är ofarligt', ikon: '🧂' }],
       bilder: {
         'jonbindning-natrium-klor.webp': { fil: 'jonbindning-natrium-klor.svg', aktiv: ['enkel', 'standard'], enkel: 'Möts de passar det perfekt', standard: 'kallas\n**jonbindning**' },
         'elektronpar-vate.webp': { fil: 'elektronpar-vate.svg', aktiv: ['enkel', 'standard'], enkel: 'Resultatet är en vätemolekyl', standard: 'det är paret som håller samman' },
         'enkel-dubbel-trippel.webp': { aktiv: ['enkel', 'standard'], enkel: 'där varje atom saknar tre', standard: 'finns en\ntrippelbindning' },
         'molekylmodeller-vatten.webp': { fil: 'molekylmodeller-vatten.svg', aktiv: ['enkel', 'standard'], enkel: 'vilken man väljer beror på vad man vill visa', standard: 'Valet beror på vad som ska framgå' },   // bara Enkel + Standard (beslut 2026-09-13)
         'metallbindning.webp': { aktiv: ['enkel', 'standard'], enkel: 'jonerna ligger i ett hav av elektroner', standard: 'håller på så sätt samman metallen' },
         // underdel A, genererade SVG:er (bilder-svg.js); spec och bildguider levererade 2026-09-13
         'adelgasstruktur.svg': { aktiv: ['enkel', 'standard'], enkel: 'samma uppsättning som en ädelgas har', standard: 'reagerar därför mycket lite' },
         'tre-vagar.svg': { aktiv: ['enkel', 'standard'], enkel: 'jonbindning, kovalent bindning och metallbindning', standard: 'var i det periodiska systemet den står.' }
       } },
  4: { slug: 'vattnets-egenskaper', titel: 'Vattnets egenskaper', sub: 'därför beter sig vatten som det gör',
       dd: [{ slug: 'varfor-is-flyter', titel: 'Varför is flyter', ikon: '🧊' }, { slug: 'ytspanning', titel: 'Ytspänning i verkligheten', ikon: '💧' }],
       bilder: {
         'polar-vattenmolekyl.webp': { fil: 'polar-vattenmolekyl.svg', aktiv: ['enkel', 'standard'], enkel: 'medan vätesidorna blir **svagt positiva**', standard: 'mindre laddningsskillnader inom molekylen' },
         'vatebindning.webp': { fil: 'vatebindning.svg', aktiv: ['enkel', 'standard'], enkel: 'Den attraktionen\nkallas **vätebindning**', standard: 'Attraktionen mellan vattenmolekylerna kallas **vätebindning**' },   // SVG ersätter AI-bilden (tre H per molekyl) 2026-09-13
         'is-och-vatten.webp': { aktiv: ['enkel', 'standard'], enkel: 'plats som is än som flytande vatten.', standard: '**flyter därför på vatten**' }
       } },
  5: { slug: 'losningar', titel: 'Lösningar', sub: 'vad som händer när något löser sig', dd: [],
       bilder: {
         'jon-loses-i-vatten.webp': { aktiv: ['enkel', 'standard'], enkel: 'lossnar jonen\noch sprids ut i vattnet', standard: 'skiljas\nfrån varandra och spridas ut i vattnet' },
         'polart-och-opolart.webp': { aktiv: ['enkel', 'standard'], enkel: 'oljan trängs undan till ett\neget lager', standard: 'Därför blandas olja och vatten dåligt' },
         'mattad-losning.webp': { aktiv: ['enkel', 'standard'], enkel: 'oavsett hur mycket du\nrör om', standard: 'Om mer av ämnet tillsätts kommer det att bli kvar' }
       } }
};
// Syror: titel/slug/underrubrik ur leveransens huvud; alla bilder som kommentarsmarkup (beslut C, 2026-09-13)
// utom stark-och-svag-syra.webp som finns i img/. Inga djupdykningar levererade ännu.
const AVSNITT_SYROR = {
  1: { dd: [],
       bilder: { 'vatejon-och-oxoniumjon.svg': { aktiv: [], standard: 'H₂O + H⁺ → H₃O⁺' },   // endast Standard; efter reaktionsraden
                 'vatejonens-storlek.svg': { aktiv: ['enkel', 'standard'], enkel: 'är **bara en naken kärna**', standard: 'joner den ska samsas med i en lösning.' } },   // bildinventering 2026-09-14
       faktaruta: { standard: 'egentligen oxoniumjoner som' } },
  2: { dd: [{ slug: 'ph-och-mol', titel: 'pH-värdet: oxoniumjoner, hydroxidjoner och mol', ikon: '🧪' },   // Joachims text, doc/leveranser/syror/ph-vardet.md
            { slug: 'indikatorer', titel: 'Indikatorer och mätning av pH', ikon: '🎨' }],                       // Joachims text, indikatorer-och-matning.md (2 B)
       bilder: { 'ph-skalan.svg': { aktiv: [], enkel: 'en tvållösning kan ha 9 eller 10', standard: 'många tvållösningar är basiska' },
                 'indikatorfarger.svg': { aktiv: ['enkel', 'standard'], enkel: 'undersöka pH hemma i köket', standard: 'Därför går det att göra enkla undersökningar av pH även hemma' } } },   // efter rödkålsstycket
  3: { dd: [],
       bilder: { 'stark-och-svag-syra.webp': { aktiv: ['enkel', 'standard'], enkel: 'helt olika många vätejoner i vattnet', standard: 'partiklar som har avgett den' } } },
  4: { dd: [{ slug: 'mol', titel: 'Mol: en brygga mellan atomer och gram', ikon: '⚖️' },   // Joachims text, mol.md – länkas senare även från neutralisation/salter (byggs där ur samma fil)
            { slug: 'koncentration', titel: 'Koncentration och spädning', ikon: '💧' }],   // Joachims text, koncentration-och-spadning.md (4 A)
       bilder: { 'fyra-kombinationerna.svg': { aktiv: [], enkel: 'en syra som avger ogärna', standard: 'Utspädd ättiksyra är ett exempel' },
                 'siv-regeln.svg': { aktiv: ['enkel', 'standard'], enkel: 'Och häll långsamt, så att värmen', standard: '**Häll alltid syra i vatten — aldrig vatten i koncentrerad syra.**' } } },   // sist i 4 C
  5: { dd: [],
       bilder: { 'syra-och-metall.webp': { aktiv: ['enkel', 'standard'], staende: true, enkel: 'tillsammans en vätgasmolekyl', standard: 'metallatomerna avger elektroner' } } }   // grön bakgrund, nycklad 2026-09-13; stående provrör
};
// Baser (leverans 2026-09-13): titel/slug/underrubrik ur huvudet. tva-vagar-till-bas.svg genererad (bilder-svg.js);
// stark-och-svag-bas.webp och fortvalning.webp levererades med grön bakgrund (#00ff00) och nycklades
// 2026-09-13 med verktyg/nyckla-gron.js (filerna i img/ har alfa). Avsnitt 3 återanvänder syrornas
// ph-skalan.svg (fil med sökväg relativt img/; spec i konfigurationen eftersom leveransen inte har någon
// ### `fil`-rad – bildtexter och bildguide ur avsnitt-3.md). Djupdykningen Starka och svaga syror och baser
// (doc/leveranser/syror/starka-och-svaga.md) länkas från avsnitt 2 A via baser/djupdykningar.md.
const AVSNITT_BASER = {
  1: { dd: [],
       bilder: { 'tva-vagar-till-bas.svg': { aktiv: ['enkel', 'standard'], enkel: 'NH₃ + H₂O ⇌ NH₄⁺ + OH⁻', standard: 'NH₃ + H₂O ⇌ NH₄⁺ + OH⁻' },   // efter reaktionsraden
                 'hydroxid-plus-vate.svg': { aktiv: ['enkel', 'standard'], enkel: 'H⁺ + OH⁻ → H₂O', standard: 'H⁺ + OH⁻ → H₂O' } } },   // bildinventering 2026-09-14, efter formeln
  2: { dd: [{ slug: 'starka-och-svaga', titel: 'Starka och svaga syror och baser', ikon: '⚖️' }],
       bilder: { 'stark-och-svag-bas.webp': { aktiv: ['enkel', 'standard'], enkel: 'men helt olika många hydroxidjoner', standard: 'bara till en del med vattnet' },
                 'en-eller-tva-hydroxid.svg': { aktiv: ['enkel', 'standard'], enkel: 'Kalciumjonen har laddningen plus två', standard: 'Det beror på att kalciumjonen har' } } },   // bildinventering 2026-09-14
  3: { dd: [],
       bilder: { 'ph-skalan.svg': { fil: '../../syror/img/ph-skalan.svg', aktiv: ['enkel', 'standard'], enkel: 'Propplösare kan ligga över 13', standard: 'Ju större överskott av hydroxidjoner',
         spec: { underdel: 'a', alt: 'En pH-skala från 0 till 14, färglagd från rött vid låga värden genom grönt vid 7 till blått vid höga. Magsyra ligger vid 1,5, citronsaft vid 2,5, kaffe vid 5, rent vatten vid 7 och tvållösning vid 9,5. Under skalan står surt till vänster, neutralt vid 7 och basiskt till höger.',
           enkel: 'Basiska lösningar ligger till höger på skalan, över 7. Ju fler hydroxidjoner, desto högre pH.',
           standard: 'Samma skala, andra änden. Fler hydroxidjoner betyder färre oxoniumjoner — de två hänger ihop.',
           guide: '- Var på skalan tvållösningen ligger\n- Hur långt från 7 den ligger jämfört med citronsaften\n- Åt vilket håll lösningarna blir mer basiska' } } } },
  4: { dd: [],
       bilder: { 'fortvalning.webp': { aktiv: ['enkel', 'standard'], enkel: 'fast oavsiktlig och på\ndin hud', standard: 'till bland annat ämnen som fungerar som tvål' } } }
};
// Neutralisation (leverans 2026-09-13): två SVG:er (bilder-svg.js) och antacidum.webp (levererad som
// brustablett-i-glas.webp med grön bakgrund, nycklad + beskuren med nyckla-gron.js). Faktarutan i 1 A på
// alla nivåer. Djupdykningen (Joachims text) från 1 C. Alla fem underdelar har fördjupning.
const AVSNITT_NEUTRALISATION = {
  1: { dd: [{ slug: 'neutralisation', titel: 'Neutralisation: när syra och bas reagerar', ikon: '⚗️' }],
       bilder: {
         'neutralisation-partiklar.svg': { aktiv: ['enkel', 'standard'], enkel: 'H⁺ + OH⁻ → H₂O', standard: 'H₃O⁺ + OH⁻ → 2 H₂O' },   // efter reaktionsraden
         'vad-blir-kvar.svg': { aktiv: ['enkel', 'standard'], enkel: 'De simmar omkring precis som förut', standard: 'finns fortfarande kvar lösta i vattnet efteråt' },
         'ett-till-ett.svg': { aktiv: ['enkel', 'standard'], enkel: 'några av dem över, och lösningen blir basisk.', standard: 'Först när mängderna passar ihop kan de sura och basiska egenskaperna neutraliseras helt.' }   // bildinventering 2026-09-14
       },
       faktaruta: { enkel: 'handlar underdel C om', standard: 'kvar är den fortfarande basisk', fordjupning: 'Där finns också mol och mängdberäkningar' } },
  2: { dd: [{ slug: 'titrering', titel: 'Titrering: att bestämma en okänd koncentration', ikon: '🧫' }],   // Joachims text, titrering.md (2 B)
       bilder: { 'antacidum.webp': { aktiv: ['enkel', 'standard'], staende: true, enkel: 'kemi, inte absorption', standard: 'De reagerar kemiskt med den' } } }   // staende: max-height i kemi.css
};
// Försurning (leverans 2026-09-13). AI-bilderna levererade med grön bakgrund,
// nycklade + beskurna (nyckla-gron.js --beskar); diagrammen genererade i bilder-svg.js. Alla underdelar har fördjupning.
const AVSNITT_FORSURNING = {
  1: { dd: [],
       bilder: {
         'sur-nederbord.svg': { aktiv: ['enkel', 'standard'], enkel: 'fler vätejoner', standard: 'havssalt, stoft och naturliga organiska ämnen' },
         'forbranning-till-syra.svg': { aktiv: ['enkel', 'standard'], enkel: 'bara för att det är tillräckligt hett', standard: 'ökar mängden vätejoner och' },
         'grans-overskridande.webp': { aktiv: ['enkel', 'standard'], enkel: 'till stor del kommer utifrån', standard: 'hundratals kilometer från utsläppskällan' }   // levererad som 01_forsurning_utslapp_surt_nedfall
       },
       faktaruta: { enkel: 'inte en exakt gräns', standard: 'än naturen hinner neutralisera', fordjupning: 'samma i en regndroppe som i ett hav' } },
  2: { dd: [],
       bilder: {
         'buffert-tar-slut.svg': { aktiv: ['enkel', 'standard'], enkel: 'Skadan byggdes upp långt innan den syntes', standard: 'betydligt sämre buffertförmåga' },
         'aluminium-i-gal.webp': { aktiv: ['enkel', 'standard'], enkel: 'Sätter aluminiumet igen dem störs båda', standard: 'arter som är känsliga för försurning' },
         'vittrad-sten.webp': { aktiv: ['enkel', 'standard'], enkel: 'Skillnaden är bara hastigheten', standard: 'byggnader, gravstenar och andra' }
       } },
  3: { dd: [],
       bilder: {
         'kalkning.webp': { aktiv: ['enkel', 'standard'], enkel: 'i rinnande vatten finns särskilda doserare', standard: 'Många vatten behöver kalkas återkommande' },
         'svavelutslapp-diagram.svg': { aktiv: ['enkel', 'standard'], enkel: 'nära nivåerna före', standard: '80 procent och ligger nu nära' }
       } }
};
// Salter (leverans 2026-09-14: salter-avsnitt-1-2-komplett.md, -3-4-komplett.md + omarbetade Standard-texter, sammansatta till
// avsnitt-1..4.md). Sex SVG:er ur bilder-svg.js, två AI-bilder nycklade + beskurna. Alla tolv underdelar har fördjupning.
// Faktarutan i 1 C (molekyl och formelenhet, alla nivåer) levererad i chatten 2026-09-14.
const AVSNITT_SALTER = {
  1: { dd: [],
       bilder: {
         'molekyl-mot-gitter.svg': { aktiv: ['enkel', 'standard'], enkel: 'Mönstret kallas ett **jongitter**.', standard: 'gittret fortsätter tills kristallen tar slut' },
         'formelenhet.svg': { aktiv: ['enkel', 'standard'], enkel: 'Formeln säger ingenting om hur många', standard: 'sammansättningen, inte en beskrivning av något man kan plocka ut' }
       },
       faktaruta: { enkel: 'bokföringsbegrepp, inte en partikel', standard: 'Hos salter finns ingen sådan partikel vars innehåll', fordjupning: 'formelenheten är en utmärkt beskrivning av nästan alla salter' } },   // levererad i chatten 2026-09-14
  2: { dd: [],
       bilder: {
         'laddningsbalans.svg': { aktiv: ['enkel', 'standard'], enkel: 'Summan blir noll, och formeln blir **Al₂O₃**', standard: 'Därför blir formeln för aluminiumoxid **Al₂O₃**' },
         'sammansatt-jon.svg': { aktiv: ['enkel', 'standard'], enkel: 'är ett viktigt undantag.', standard: 'utan är utspridd över hela jonen' }
       } },
  3: { dd: [{ slug: 'fallningsreaktioner', titel: 'Fällningsreaktioner', ikon: '⚗️' }],   // Joachims text, fallningsreaktioner.md (3 C); ikon ⚗️ enligt Joachim 2026-09-14
       bilder: {
         'leder-eller-inte.webp': { aktiv: ['enkel', 'standard'], enkel: 'Samma joner, samma laddningar — men nu rörliga.', standard: 'transporteras laddning genom vätskan, och lösningen leder ström' },
         'fallning.webp': { aktiv: ['enkel', 'standard'], enkel: 'grumlig, och efter en stund ligger ett vitt lager på botten', standard: 'lägger sig fällningen som ett vitt lager på botten' }
       } },
  4: { dd: [],
       bilder: {
         'saltbildning.svg': { aktiv: ['enkel', 'standard'], enkel: 'HCl + NaOH → NaCl + H₂O', standard: 'HCl + NaOH → NaCl + H₂O' },   // efter reaktionsraden
         'havsvatten.svg': { aktiv: ['enkel', 'standard'], enkel: 'Räknar man alla lösta salter tillsammans', standard: 'Därutöver finns bland annat sulfatjoner, magnesiumjoner, kalciumjoner och' }
       } }
};
// Organisk kemi 1 Kolatomen: sedan 2026-12-16 en läs-sida i bokskalet (verktyg/bygg-bok.js, arbetsordern Kap2-D1-A-C).
// Avsnittssidorna, djupdykningen och deras bilder och ankare är borttagna; bygg-avsnitt.js vägrar bygga dem (lasSida).
// Kvar är det som flipcards och kapitlets begreppsbank behöver (bygg-flipcards.js).
// Flipcards v2 (arbetsordern Flipcards Organisk 1–4, Joachim 2026-12-19): bara begreppskort, och kortsvar utgår. Avsnitt N är
// text N på läs-sidan; slug och titel är textens id och titel i delkapitel.js (de nya flipcards-JSON-filerna heter så).
// Byggfilen doc/leveranser/<delkapitel>/bygg/flipcards.md skrivs av verktyg/satt-ihop-flipcards.js ur flipcards-<delkapitel>-v2.md.
const AVSNITT_KOLATOMEN = { 1: { slug: 'kolforeningar', titel: 'Kolföreningar' }, 2: { slug: 'kolets-former', titel: 'Kolets former' },
  3: { slug: 'fotosyntes-cellandning', titel: 'Fotosyntes och cellandning' } };
// Organisk kemi 2 Kolväten: sedan 2026-12-18 en läs-sida i bokskalet (verktyg/bygg-bok.js, arbetsordern Kap2-D2-A-D), som
// Kolatomen. Avsnittssidorna, djupdykningen Namnsystemet och deras bilder och ankare är borttagna; bygg-avsnitt.js vägrar bygga
// dem (lasSida). Kvar är det som flipcards och kapitlets begreppsbank behöver.
// (flipcards v2 som Kolatomen)
const AVSNITT_KOLVATEN = { 1: { slug: 'kolvaten-och-alkaner', titel: 'Kolväten och alkaner' }, 2: { slug: 'de-forsta-kolvatena', titel: 'De första kolvätena' },
  3: { slug: 'isomerer-och-omattade', titel: 'Isomerer och omättade kolväten' }, 4: { slug: 'polymerer', titel: 'Polymerer' } };
// Organisk kemi 3 Fossila bränslen: sedan 2026-12-18 en läs-sida i bokskalet (verktyg/bygg-bok.js, arbetsordern Kap2-D3-A-E),
// som Kolatomen och Kolväten. Avsnittssidorna, djupdykningarna Gasledningar och Grönt stål och deras bilder och ankare är
// borttagna; bygg-avsnitt.js vägrar bygga dem (lasSida). Kvar är det som flipcards och kapitlets
// begreppsbank behöver.
// (flipcards v2 som Kolatomen)
const AVSNITT_FOSSILA = { 1: { slug: 'fossila-branslen-bildas', titel: 'Fossila bränslen bildas' }, 2: { slug: 'olja', titel: 'Olja' },
  3: { slug: 'kol-och-naturgas', titel: 'Kol och naturgas' }, 4: { slug: 'forbranningen', titel: 'Förbränningen' }, 5: { slug: 'biobranslen', titel: 'Biobränslen' } };
// Organisk kemi 4 Alkoholer: sedan 2026-12-19 en läs-sida i bokskalet (verktyg/bygg-bok.js, arbetsordern Kap2-D4-A-C), som
// Kolatomen, Kolväten och Fossila bränslen. Avsnittssidorna, djupdykningen Nobel och deras bilder och ankare är borttagna;
// bygg-avsnitt.js vägrar bygga dem (lasSida). Kvar är det som flipcards och kapitlets
// begreppsbank behöver.
// (flipcards v2 som Kolatomen)
const AVSNITT_ALKOHOLER = { 1: { slug: 'alkoholer-har-en-hydroxylgrupp', titel: 'Alkoholer har en hydroxylgrupp' },
  2: { slug: 'metanol-och-etanol', titel: 'Metanol och etanol' }, 3: { slug: 'alkoholer-med-flera-hydroxylgrupper', titel: 'Alkoholer med flera hydroxylgrupper' } };
// Organisk kemi 5 "Organiska syror och estrar" (arbetsorder 2026-09-18). Placering enligt bildspecen ("vid N:e rubriken",
// dk5-bildspecar.md), på alla nivåer efter det stycke som bär bildens innehåll (samma princip som Fossila och Alkoholer).
// Avvikelser från rubriknumret (rapporterade): L2 under Standard-rubrik 2 (gruppen och dess fyra bindningar), inte 3 (namnen);
// L7 under 2.3:s tredje rubrik (2.3 har tre, specen säger fjärde); L8 under Standard-rubrik 1 (esternas dofter), inte 2.
const AVSNITT_SYROR_ESTRAR = {
  1: { dd: [],
       bilder: {
         'k5-l1.svg': { aktiv: ['enkel', 'standard', 'fordjupning'], standard: 'Ställ tre ämnen bredvid varandra.', enkel: 'Titta på tre ämnen som alla har två kolatomer.', fordjupning: 'Etanol är inte en syra.' },
         'k5-l2.svg': { aktiv: ['enkel', 'standard', 'fordjupning'], standard: 'Den fjärde går till resten av molekylen.', enkel: 'sitter **alltid i änden** av kolkedjan', fordjupning: 'och en resonansstabiliserad jon är betydligt mer stabil.' },
         'k5-l3.svg': { aktiv: ['enkel', 'standard', 'fordjupning'], standard: 'precis som definitionen säger.', enkel: 'Oxideras den blir det **etansyra, CH₃COOH**', fordjupning: 'Det är en **karboxylsyra**.' },
         'k5-l4.svg': { aktiv: ['enkel', 'standard', 'fordjupning'], standard: 'Många molekyler finns kvar oförändrade i lösningen.', enkel: 'Det handlar om **hur stor andel** av molekylerna som faktiskt', fordjupning: 'De övriga nittionio är hela.' }
       } },
  2: { dd: [{ slug: 'aspirin', titel: 'Barken som blev en tablett', ikon: '💊' }],   // djupdykning från 2.2 (ordern 2026-09-18)
       bilder: {
         'k5-l5.svg': { aktiv: ['enkel', 'standard', 'fordjupning'], standard: 'och den sitter i karboxylgruppen. Det finns alltså ingen', enkel: 'Formeln är **HCOOH**.', fordjupning: 'Myrsyra har ingen kedja alls och är därför starkast av dem.' },
         'k5-l6.svg': { aktiv: ['enkel', 'standard', 'fordjupning'], standard: 'är ämnet **fast vid rumstemperatur**.', enkel: '**fast** vid rumstemperatur.', fordjupning: 'Det som ändras är hur stor del av molekylen den utgör.' },
         'k5-l7.svg': { aktiv: ['enkel', 'standard', 'fordjupning'], standard: 'När bakterierna bryter ner fibrerna bildas bland annat **smörsyra**.', enkel: 'Det är alltså **exakt samma molekyl** som luktar härsket smör.', fordjupning: 'Smörsyra är en av dem.' }
       } },
  3: { dd: [],
       bilder: {
         'k5-l8.svg': { aktiv: ['enkel', 'standard', 'fordjupning'], standard: 'påminner starkt om banan', enkel: 'En tredje om ananas.', fordjupning: 'de som näsan råkar vara känsligast för.' },
         'k5-l9.svg': { aktiv: ['enkel', 'standard', 'fordjupning'], standard: 'OH och H bildar tillsammans **H₂O**.', enkel: 'kopplas alkoholen och syran ihop', fordjupning: 'omvandlas till ester, och där stannar det.' },
         'k5-l10.svg': { aktiv: ['enkel', 'standard', 'fordjupning'], standard: 'Det betyder tre platser där esterbindningar kan bildas.', enkel: 'Den hade **tre** hydroxylgrupper.', fordjupning: 'En **omättad** har minst en dubbelbindning.' }
       } }
};
// Organisk kemi 6 "Livets molekyler" (arbetsorder 2026-09-19). Placering enligt bildspecen ("vid N:e rubriken", dk6-bildspecar.md),
// på alla nivåer efter det stycke som bär bildens innehåll (samma princip som Fossila, Alkoholer och Syror och estrar).
const AVSNITT_LIVETS = {
  1: { dd: [{ slug: 'laktos', titel: 'Enzymet som skulle ha slutat', ikon: '🥛' }],   // djupdykning från 1.2 (ordern 2026-09-19)
       bilder: {
         'k6-m1.svg': { aktiv: ['enkel', 'standard', 'fordjupning'], standard: 'Därför ritas sockerringar förenklat.', enkel: 'Därför ritas sockerringar förenklat.', fordjupning: 'kallar den just **stolformen**.' },
         'k6-m2.svg': { aktiv: ['enkel', 'standard', 'fordjupning'], standard: 'eftersom atomerna sitter ihop på olika sätt. De är **isomerer** —', enkel: 'har sex kolatomer, tolv väteatomer och sex syreatomer.', fordjupning: 'eftersom molekylerna hela tiden öppnar och sluter sig.' },
         'k6-m3.svg': { aktiv: ['enkel', 'standard', 'fordjupning'], standard: 'tillsammans och bildar **vatten**.', enkel: 'Så här går det till.', fordjupning: 'Svaret är **hur mycket vatten som finns**.' },
         'k6-m4.svg': { aktiv: ['enkel', 'standard', 'fordjupning'], standard: 'Ringarna hamnar då vända åt samma håll, och kedjan böjer', enkel: 'Uppåt eller nedåt.', fordjupning: 'där båda glukosringarna är vända likadant.' }
       } },
  2: { dd: [],
       bilder: {
         'k6-m5.svg': { aktiv: ['enkel', 'standard', 'fordjupning'], standard: 'grupp kan reagera med karboxylgruppen hos en **fettsyra**.', enkel: 'Alkoholen är **glycerol**, och den har **tre hydroxylgrupper**.', fordjupning: 'Den har en karboxylgrupp i ena änden och en lång kolkedja i den' },
         'k6-m6.svg': { aktiv: ['enkel', 'standard', 'fordjupning'], standard: 'vrida på**.', enkel: 'Det går inte — knyckarna kommer i vägen.', fordjupning: 'Då fortsätter kedjan nästan rakt, trots' }
       } },
  3: { dd: [],
       bilder: {
         'k6-m7.svg': { aktiv: ['enkel', 'standard', 'fordjupning'], standard: 'bildar de **vatten**.', enkel: 'från karboxylgruppen och ett **H** från aminogruppen.', fordjupning: 'än universums ålder att hitta rätt.' },
         'k6-m8.svg': { aktiv: ['enkel', 'standard', 'fordjupning'], standard: 'Den brukar markeras med bokstaven **R**.', enkel: 'poängen med den.', fordjupning: 'kallas **zwitterjon**, av tyskans ord för tvekönad.' },
         'k6-m9.svg': { aktiv: ['enkel', 'standard', 'fordjupning'], standard: 'måste kedjan **vikas** till en bestämd', enkel: 'måste kedjan vikas till en bestämd **tredimensionell form**.', fordjupning: 'varje steg begränsar vad som kan hända härnäst.' },
         'k6-m10.svg': { aktiv: ['enkel', 'standard', 'fordjupning'], standard: 'Det är den tredimensionella **formen** som kollapsar.', enkel: 'Kedjan är inte avklippt — den finns kvar, hel.', fordjupning: 'till exakt samma form, med full funktion.' }
       } },
  4: { dd: [],
       bilder: {
         'k6-m11.svg': { aktiv: ['enkel', 'standard', 'fordjupning'], standard: 'och varje molekyl innehåller två kväveatomer.', enkel: 'Varje molekyl innehåller **två** kväveatomer.', fordjupning: 'men den här processen kostar.' },
         'k6-m12.svg': { aktiv: ['enkel', 'standard', 'fordjupning'], standard: 'varierande slag.', enkel: '**Vitaminer** är organiska molekyler av mycket varierande slag.', fordjupning: 'byggda efter deras storlek och laddning.' }
       } }
};
// Materia 1–8 (arbetsordern Flipcards Materia 1–8, Joachim 2026-12-19): flipcards med bara begreppskort och kapitlets egen
// begreppsbank (kapitel/materia/data/), som Organisk kemi. Läs-sidorna finns redan (verktyg/bygg-bok.js); här finns bara det
// som flipcards och banken behöver. Avsnitt N är text N; slug och titel är textens id och titel i delkapitel.js. Byggfilen
// doc/leveranser/<delkapitel>/bygg/flipcards.md skrivs av verktyg/satt-ihop-flipcards.js ur flipcards-<delkapitel>-v1.md.
// Banken: id-prefix per delkapitel och löpande avsnittsnummer 1–30 över kapitlet. uteslut: dubblettkontrollen 2026-12-20 mot
// bankerna i Organisk kemi och Syror och baser (Hållbar utveckling har ingen bank), Joachims regel 2026-09-15: lägg inte in en
// andra version. 185 kandidater, 49 träffar. Joachim avgör vilket kapitel som ska äga dem (ordern: Materia är den naturliga ägaren).
const AVSNITT_M_MATERIA_ENERGI = { 1: { slug: 'materia-och-energi', titel: 'Materia och energi' }, 2: { slug: 'fysikalisk-eller-kemisk', titel: 'Fysikalisk eller kemisk' }, 3: { slug: 'reaktionsformler', titel: 'Reaktionsformler i ord' } };
const AVSNITT_M_ATOMEN = { 1: { slug: 'atomens-byggstenar', titel: 'Atomens byggstenar' }, 2: { slug: 'elektronskal', titel: 'Elektronskal och valenselektroner' }, 3: { slug: 'isotoper', titel: 'Isotoper' }, 4: { slug: 'radioaktivitet', titel: 'Radioaktivitet och kol-14' } };
const AVSNITT_M_GRUNDAMNEN_MOLEKYLER = { 1: { slug: 'grundamnen-och-foreningar', titel: 'Grundämnen och föreningar' }, 2: { slug: 'metaller', titel: 'Metaller och icke-metaller' }, 3: { slug: 'modeller-och-formler', titel: 'Modeller och formler' }, 4: { slug: 'balansering', titel: 'Balansering' } };
const AVSNITT_M_PERIODISKA_SYSTEMET = { 1: { slug: 'periodiska-systemet', titel: 'Periodiska systemets uppbyggnad' }, 2: { slug: 'adelgaserna', titel: 'Ädelgaserna' }, 3: { slug: 'alkalimetallerna', titel: 'Alkalimetallerna' }, 4: { slug: 'halogenerna', titel: 'Halogenerna' } };
const AVSNITT_M_JONER_OCH_BINDNINGAR = { 1: { slug: 'joner', titel: 'Joner' }, 2: { slug: 'jonbindning', titel: 'Jonbindning' }, 3: { slug: 'kovalent-bindning', titel: 'Kovalent bindning' }, 4: { slug: 'metallbindning', titel: 'Metallbindning' } };
const AVSNITT_M_AMNENS_EGENSKAPER = { 1: { slug: 'undersoka', titel: 'Undersöka ett ämne' }, 2: { slug: 'aggregationsformer', titel: 'Aggregationsformer' }, 3: { slug: 'smaltpunkt-densitet', titel: 'Smältpunkt, kokpunkt och densitet' }, 4: { slug: 'magnetism-analys', titel: 'Magnetism och analys' } };
const AVSNITT_M_RENA_AMNEN_OCH_BLANDNINGAR = { 1: { slug: 'rena-amnen', titel: 'Rena ämnen och blandningar' }, 2: { slug: 'losningar', titel: 'Lösningar' }, 3: { slug: 'suspension-emulsion', titel: 'Suspension och emulsion' } };
const AVSNITT_M_SEPARATIONSMETODER = { 1: { slug: 'mekaniska-metoder', titel: 'Mekaniska metoder' }, 2: { slug: 'indunstning-destillation', titel: 'Indunstning och destillation' }, 3: { slug: 'kromatografi-extraktion', titel: 'Kromatografi och extraktion' }, 4: { slug: 'vattenverk-reningsverk', titel: 'Vattenverk och reningsverk' } };

const DELKAPITEL = {
  // bank: id-prefix och avsnittsoffset i kapitlets begreppsbank (en fil per kapitel; id/avsnitt unika över delkapitlen)
  repetition: { titel: 'Bakgrund och repetition', avsnitt: AVSNITT_REPETITION, bank: { idPrefix: '', avsnittOffset: 0 } },
  // uteslut: grundläggande begreppskort som INTE går till banken (kortet finns kvar som flipcard), term → skäl
  syror: { titel: 'Syror', avsnitt: AVSNITT_SYROR, bank: { idPrefix: 'S', avsnittOffset: 5, uteslut: { 'koncentration': 'finns redan i repetition avsnitt 5, där eleven möter begreppet först (Joachim 2026-09-13)' } } },
  baser: { titel: 'Baser', avsnitt: AVSNITT_BASER, bank: { idPrefix: 'B', avsnittOffset: 10 } },
  neutralisation: { titel: 'Neutralisation', avsnitt: AVSNITT_NEUTRALISATION, bank: { idPrefix: 'N', avsnittOffset: 14, uteslut: { 'neutralisation': 'finns redan i baser avsnitt 4, där eleven möter begreppet först (Joachim 2026-09-13)' } } },
  forsurning: { titel: 'Försurning', avsnitt: AVSNITT_FORSURNING, bank: { idPrefix: 'F', avsnittOffset: 16 } },
  salter: { titel: 'Salter', avsnitt: AVSNITT_SALTER, bank: { idPrefix: 'Sa', avsnittOffset: 19, uteslut: {
    'salt': 'finns redan i neutralisation avsnitt 1, där eleven möter begreppet först (Joachim 2026-09-14)',
    'jonbindning': 'finns redan i repetition avsnitt 3, där eleven möter begreppet först (Joachim 2026-09-14)',
    'sammansatt jon': 'finns redan i repetition avsnitt 1, där eleven möter begreppet först (Joachim 2026-09-14)' } } },
  // Organisk kemi: eget kapitel (kapitel/organisk-kemi/), byggfiler i undermappen bygg/; bank läggs till i order 3
  kolatomen: { titel: 'Kolatomen', kapitel: { id: 'organisk-kemi', titel: 'Organisk kemi' }, byggmapp: 'bygg', avsnitt: AVSNITT_KOLATOMEN,
    lasSida: 'kapitel/organisk-kemi/delkapitel/kolatomen/ (verktyg/bygg-bok.js)',
    // egen begreppsbank per kapitel (kapitel/organisk-kemi/data/). uteslut: kapitelöverskridande dubbletter mot Syror och baser
    // (repetition avsnitt 3) – Joachims regel 2026-09-15: lägg inte in en andra version, skriv inte om den befintliga
    // Dubblettkontroll 2026-12-19 (flipcards v2, Joachims regel 2026-09-15: lägg inte in en andra version): 30 kandidater, sex träffar. Glukos ägs av Kolatomen, som inför begreppet (utesluts i Livets molekyler).
    bank: { idPrefix: '', avsnittOffset: 0, uteslut: {
      'kovalent bindning': 'finns redan i Syror och baser, repetition avsnitt 3',
      'dubbelbindning': 'finns redan i Syror och baser, repetition avsnitt 3 (Joachim 2026-09-15)',
      'trippelbindning': 'finns redan i Syror och baser, repetition avsnitt 3 (Joachim 2026-09-15)',
      'summaformel': 'finns redan i Syror och baser, repetition avsnitt 3',
      'strukturformel': 'finns redan i Syror och baser, repetition avsnitt 3 (Joachim 2026-09-15)' } } },
  kolvaten: { titel: 'Kolväten', kapitel: { id: 'organisk-kemi', titel: 'Organisk kemi' }, byggmapp: 'bygg', avsnitt: AVSNITT_KOLVATEN,
    lasSida: 'kapitel/organisk-kemi/delkapitel/kolvaten/ (verktyg/bygg-bok.js)',
    // kapitlets bank delas med Kolatomen: id-prefix v (kv1-b1 …) och avsnitt 4–7 så att id/avsnitt är unika. uteslut: dubblett mot
    // Syror och baser (Joachims regel 2026-09-15: lägg inte in en andra version). Kontroll 2026-09-16: 38 kandidater mot 26 + 167 – en träff.
    // Dubblettkontroll 2026-12-19 (flipcards v2, Joachims regel 2026-09-15: lägg inte in en andra version): 20 kandidater, en träff.
    bank: { idPrefix: 'v', avsnittOffset: 3, uteslut: {
      'enkelbindning': 'finns redan i Syror och baser, repetition avsnitt 3 (arbetsorder 6 Kolväten, 2026-09-16)' } } },
  'fossila-branslen': { titel: 'Fossila bränslen', kapitel: { id: 'organisk-kemi', titel: 'Organisk kemi' }, byggmapp: 'bygg', avsnitt: AVSNITT_FOSSILA,
    lasSida: 'kapitel/organisk-kemi/delkapitel/fossila-branslen/ (verktyg/bygg-bok.js)',
    // kapitlets bank delas med Kolatomen och Kolväten: id-prefix f, avsnitt 8–12. Dubblettkontroll 2026-09-16 (arbetsorder flipcards
    // delkapitel 3): 46 kandidater mot 63 + 167 – sju träffar, uteslutna enligt Joachims regel (lägg inte in en andra version)
    // Dubblettkontroll 2026-12-19 (flipcards v2, Joachims regel 2026-09-15: lägg inte in en andra version): 30 kandidater, tre träffar (naturgas, biogas, växthusgas och etanol har inget kort här, enligt leveransen).
    bank: { idPrefix: 'f', avsnittOffset: 7, uteslut: {
      'katalysator': 'finns redan i Syror och baser, försurning avsnitt 3',
      'svaveldioxid': 'finns redan i Syror och baser, försurning avsnitt 1',
      'kväveoxider': 'finns redan i Syror och baser, försurning avsnitt 1' } } },
  alkoholer: { titel: 'Alkoholer', kapitel: { id: 'organisk-kemi', titel: 'Organisk kemi' }, byggmapp: 'bygg', avsnitt: AVSNITT_ALKOHOLER,
    lasSida: 'kapitel/organisk-kemi/delkapitel/alkoholer/ (verktyg/bygg-bok.js)',
    // kapitlets bank delas med de övriga delkapitlen: id-prefix a, avsnitt 13–15. Dubblettkontroll 2026-09-18 (Öva-ordern):
    // 28 kandidater mot 125 + 167 – två träffar: myrsyra (utesluten) och glycerol, som Alkoholer äger (Joachim 2026-09-18:
    // definitionen ska komma från det delkapitel som förklarar ämnet) – utesluts i Organiska syror och estrar i stället
    // Dubblettkontroll 2026-12-19 (flipcards v2, Joachims regel 2026-09-15: lägg inte in en andra version): 19 kandidater, tre träffar. Glycerol ägs fortfarande av Alkoholer.
    bank: { idPrefix: 'a', avsnittOffset: 12, uteslut: {
      'lika löser lika': 'finns redan i Syror och baser, repetition avsnitt 5',
      'myrsyra': 'finns redan i Syror och baser, syror avsnitt 5',
      'ättiksyra': 'finns redan i Syror och baser, syror avsnitt 5' } } },
  'syror-och-estrar': { titel: 'Organiska syror och estrar', kapitel: { id: 'organisk-kemi', titel: 'Organisk kemi' }, byggmapp: 'bygg', avsnitt: AVSNITT_SYROR_ESTRAR,
    // kapitlets bank delas med de fyra tidigare delkapitlen: id-prefix e, avsnitt 16–18. uteslut fylls av dubblettkontrollen
    // (arbetsorder 2026-09-18 §4: alla 28 kandidater mot kapitelbanken och Syror och basers 167).
    // Dubblettkontroll 2026-09-18: 28 kandidater mot 102 + 167 – fem träffar, alla i Syror och baser
    bank: { idPrefix: 'e', avsnittOffset: 15, uteslut: {
      'svag syra': 'finns redan i Syror och baser, syror avsnitt 3',
      'myrsyra': 'finns redan i Syror och baser, syror avsnitt 5',
      'ättiksyra': 'finns redan i Syror och baser, syror avsnitt 5',
      'citronsyra': 'finns redan i Syror och baser, syror avsnitt 5',
      'katalysator': 'finns redan i Syror och baser, försurning avsnitt 3',
      'glycerol': 'ägs av Alkoholer avsnitt 3 (kapitlets bank), som inför begreppet (Joachim 2026-09-18)' } } },
  'livets-molekyler': { titel: 'Livets molekyler', kapitel: { id: 'organisk-kemi', titel: 'Organisk kemi' }, byggmapp: 'bygg', avsnitt: AVSNITT_LIVETS,
    // kapitlets bank delas med de fem tidigare delkapitlen: id-prefix l, avsnitt 19–22. uteslut fylls av dubblettkontrollen
    // (arbetsorder 2026-09-19 §5: alla 37 kandidater mot kapitelbanken och Syror och basers 167).
    // Dubblettkontroll 2026-09-19: 37 kandidater mot 151 + 167 – fem träffar
    bank: { idPrefix: 'l', avsnittOffset: 18, uteslut: {
      'glukos': 'finns redan i Kolatomen avsnitt 3 (kapitlets bank, flipcards v2 2026-12-19)',
      'fettsyra': 'finns redan i Organiska syror och estrar avsnitt 2 (kapitlets bank)',
      'ammoniak': 'finns redan i Syror och baser, baser avsnitt 1',
      'jon': 'finns redan i Syror och baser, repetition avsnitt 1',
      'grundämne': 'finns redan i Syror och baser, repetition avsnitt 1' } } },
  'materia-energi': { titel: 'Materia, energi och förändring', kapitel: { id: 'materia', titel: 'Materia' }, byggmapp: 'bygg', avsnitt: AVSNITT_M_MATERIA_ENERGI,
    lasSida: 'kapitel/materia/delkapitel/materia-energi-forandring/ (verktyg/bygg-bok.js)',
    bank: { idPrefix: '', avsnittOffset: 0, uteslut: {
      'kemisk energi': 'finns redan i Organisk kemi, Kolatomen, avsnittet Fotosyntes och cellandning',
      'fotosyntes': 'finns redan i Organisk kemi, Kolatomen, avsnittet Fotosyntes och cellandning',
      'cellandning': 'finns redan i Organisk kemi, Kolatomen, avsnittet Fotosyntes och cellandning',
      'atomslag': 'finns redan i Syror och baser, Bakgrund och repetition, avsnittet Atomer, molekyler och joner' } } },
  'atomen': { titel: 'Atomen', kapitel: { id: 'materia', titel: 'Materia' }, byggmapp: 'bygg', avsnitt: AVSNITT_M_ATOMEN,
    lasSida: 'kapitel/materia/delkapitel/atomen/ (verktyg/bygg-bok.js)',
    bank: { idPrefix: 't', avsnittOffset: 3, uteslut: {
      'atomkärna': 'finns redan i Syror och baser, Bakgrund och repetition, avsnittet Atomer, molekyler och joner',
      'proton': 'finns redan i Syror och baser, Bakgrund och repetition, avsnittet Atomer, molekyler och joner',
      'neutron': 'finns redan i Syror och baser, Bakgrund och repetition, avsnittet Atomer, molekyler och joner',
      'elektron': 'finns redan i Syror och baser, Bakgrund och repetition, avsnittet Atomer, molekyler och joner',
      'repellera': 'finns redan i Syror och baser, Bakgrund och repetition, avsnittet Atomer, molekyler och joner',
      'attrahera': 'finns redan i Syror och baser, Bakgrund och repetition, avsnittet Atomer, molekyler och joner',
      'atomnummer': 'finns redan i Syror och baser, Bakgrund och repetition, avsnittet Det periodiska systemet',
      'valenselektron': 'finns redan i Syror och baser, Bakgrund och repetition, avsnittet Atomer, molekyler och joner',
      'valensskal': 'finns redan i Syror och baser, Bakgrund och repetition, avsnittet Det periodiska systemet' } } },
  'grundamnen-molekyler': { titel: 'Grundämnen, molekyler och kemiska föreningar', kapitel: { id: 'materia', titel: 'Materia' }, byggmapp: 'bygg', avsnitt: AVSNITT_M_GRUNDAMNEN_MOLEKYLER,
    lasSida: 'kapitel/materia/delkapitel/grundamnen-molekyler/ (verktyg/bygg-bok.js)',
    bank: { idPrefix: 'g', avsnittOffset: 7, uteslut: {
      'molekyl': 'finns redan i Syror och baser, Bakgrund och repetition, avsnittet Atomer, molekyler och joner',
      'grundämne': 'finns redan i Syror och baser, Bakgrund och repetition, avsnittet Atomer, molekyler och joner',
      'kemisk förening': 'finns redan i Syror och baser, Bakgrund och repetition, avsnittet Atomer, molekyler och joner',
      'metall': 'finns redan i Syror och baser, Bakgrund och repetition, avsnittet Det periodiska systemet',
      'icke-metall': 'finns redan i Syror och baser, Bakgrund och repetition, avsnittet Det periodiska systemet',
      'halvmetall': 'finns redan i Syror och baser, Bakgrund och repetition, avsnittet Det periodiska systemet',
      'grafit': 'finns redan i Organisk kemi, Kolatomen, avsnittet Kolets former',
      'kemisk bindning': 'finns redan i Syror och baser, Bakgrund och repetition, avsnittet Kemiska bindningar',
      'kalottmodell': 'finns redan i Syror och baser, Bakgrund och repetition, avsnittet Kemiska bindningar',
      'summaformel': 'finns redan i Syror och baser, Bakgrund och repetition, avsnittet Kemiska bindningar',
      'strukturformel': 'finns redan i Syror och baser, Bakgrund och repetition, avsnittet Kemiska bindningar' } } },
  'periodiska-systemet': { titel: 'Periodiska systemet', kapitel: { id: 'materia', titel: 'Materia' }, byggmapp: 'bygg', avsnitt: AVSNITT_M_PERIODISKA_SYSTEMET,
    lasSida: 'kapitel/materia/delkapitel/periodiska-systemet/ (verktyg/bygg-bok.js)',
    bank: { idPrefix: 'p', avsnittOffset: 11, uteslut: {
      'period': 'finns redan i Syror och baser, Bakgrund och repetition, avsnittet Det periodiska systemet',
      'grupp': 'finns redan i Syror och baser, Bakgrund och repetition, avsnittet Det periodiska systemet',
      'alkalimetall': 'finns redan i Syror och baser, Bakgrund och repetition, avsnittet Det periodiska systemet',
      'alkalisk jordartsmetall': 'finns redan i Syror och baser, Bakgrund och repetition, avsnittet Det periodiska systemet',
      'halogen': 'finns redan i Syror och baser, Bakgrund och repetition, avsnittet Det periodiska systemet',
      'ädelgas': 'finns redan i Syror och baser, Bakgrund och repetition, avsnittet Det periodiska systemet',
      'ädelgasstruktur': 'finns redan i Syror och baser, Bakgrund och repetition, avsnittet Kemiska bindningar',
      'reaktiv': 'finns redan i Organisk kemi, Kolväten, avsnittet Isomerer och omättade kolväten',
      'salt': 'finns redan i Syror och baser, Neutralisation, avsnittet Vad neutralisation är' } } },
  'joner-och-bindningar': { titel: 'Joner och kemiska bindningar', kapitel: { id: 'materia', titel: 'Materia' }, byggmapp: 'bygg', avsnitt: AVSNITT_M_JONER_OCH_BINDNINGAR,
    lasSida: 'kapitel/materia/delkapitel/joner-och-bindningar/ (verktyg/bygg-bok.js)',
    bank: { idPrefix: 'j', avsnittOffset: 15, uteslut: {
      'jon': 'finns redan i Syror och baser, Bakgrund och repetition, avsnittet Atomer, molekyler och joner',
      'sammansatt jon': 'finns redan i Syror och baser, Bakgrund och repetition, avsnittet Atomer, molekyler och joner',
      'kloridjon': 'finns redan i Syror och baser, Syror, avsnittet Vad är en syra?',
      'jonbindning': 'finns redan i Syror och baser, Bakgrund och repetition, avsnittet Kemiska bindningar',
      'kovalent bindning': 'finns redan i Syror och baser, Bakgrund och repetition, avsnittet Kemiska bindningar',
      'elektronpar': 'finns redan i Syror och baser, Bakgrund och repetition, avsnittet Kemiska bindningar',
      'dubbelbindning': 'finns redan i Syror och baser, Bakgrund och repetition, avsnittet Kemiska bindningar',
      'metallbindning': 'finns redan i Syror och baser, Bakgrund och repetition, avsnittet Kemiska bindningar' } } },
  'amnens-egenskaper': { titel: 'Ämnens egenskaper', kapitel: { id: 'materia', titel: 'Materia' }, byggmapp: 'bygg', avsnitt: AVSNITT_M_AMNENS_EGENSKAPER,
    lasSida: 'kapitel/materia/delkapitel/amnens-egenskaper/ (verktyg/bygg-bok.js)',
    bank: { idPrefix: 'e', avsnittOffset: 19, uteslut: {
      'densitet': 'finns redan i Syror och baser, Bakgrund och repetition, avsnittet Vattnets egenskaper' } } },
  'rena-amnen-och-blandningar': { titel: 'Rena ämnen och blandningar', kapitel: { id: 'materia', titel: 'Materia' }, byggmapp: 'bygg', avsnitt: AVSNITT_M_RENA_AMNEN_OCH_BLANDNINGAR,
    lasSida: 'kapitel/materia/delkapitel/rena-amnen-och-blandningar/ (verktyg/bygg-bok.js)',
    bank: { idPrefix: 'r', avsnittOffset: 23, uteslut: {
      'lösning': 'finns redan i Syror och baser, Bakgrund och repetition, avsnittet Lösningar',
      'lösningsmedel': 'finns redan i Syror och baser, Bakgrund och repetition, avsnittet Lösningar',
      'löst ämne': 'finns redan i Syror och baser, Bakgrund och repetition, avsnittet Lösningar',
      'löslighet': 'finns redan i Syror och baser, Bakgrund och repetition, avsnittet Lösningar',
      'mättad lösning': 'finns redan i Syror och baser, Bakgrund och repetition, avsnittet Lösningar',
      'lika löser lika': 'finns redan i Syror och baser, Bakgrund och repetition, avsnittet Lösningar' } } },
  'separationsmetoder': { titel: 'Separationsmetoder', kapitel: { id: 'materia', titel: 'Materia' }, byggmapp: 'bygg', avsnitt: AVSNITT_M_SEPARATIONSMETODER,
    lasSida: 'kapitel/materia/delkapitel/separationsmetoder/ (verktyg/bygg-bok.js)',
    bank: { idPrefix: 's', avsnittOffset: 26, uteslut: {
      'fällning': 'finns redan i Syror och baser, Salter, avsnittet Salter i vatten' } } }
};
module.exports = { DELKAPITEL };
