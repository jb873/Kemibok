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
// Organisk kemi 5 Organiska syror och estrar: sedan 2026-12-20 en läs-sida i bokskalet (verktyg/bygg-bok.js, arbetsordern
// Kap2-D5-A-D), som Kolatomen, Kolväten, Fossila bränslen och Alkoholer. Avsnittssidorna, djupdykningen aspirin och deras
// bilder och ankare är borttagna; bygg-avsnitt.js vägrar bygga dem (lasSida). Kvar är det som flipcards och kapitlets
// begreppsbank behöver.
// (flipcards v2 som Kolatomen)
const AVSNITT_SYROR_ESTRAR = { 1: { slug: 'karboxylgruppen', titel: 'Karboxylgruppen' },
  2: { slug: 'organiska-syror-i-vardagen', titel: 'Organiska syror i vardagen' }, 3: { slug: 'estrar', titel: 'Estrar' },
  4: { slug: 'salter-tval-och-tensider', titel: 'Salter, tvål och tensider' } };
// Organisk kemi 6 Livets molekyler: sedan 2026-12-21 en läs-sida i bokskalet (verktyg/bygg-bok.js, arbetsordern Kap2-D6-A-F),
// som Organiska syror och estrar, med sex texter i stället för fyra avsnitt. Avsnittssidorna, djupdykningen laktos och deras
// bilder och ankare är borttagna; bygg-avsnitt.js vägrar bygga dem (lasSida). Kvar är det som flipcards och kapitlets
// begreppsbank behöver.
// (flipcards v2 som Kolatomen)
const AVSNITT_LIVETS = { 1: { slug: 'kolhydrater', titel: 'Kolhydrater' }, 2: { slug: 'fetter', titel: 'Fetter' },
  3: { slug: 'proteiner', titel: 'Proteiner' }, 4: { slug: 'enzymer', titel: 'Enzymer' }, 5: { slug: 'dna', titel: 'DNA' },
  6: { slug: 'vitaminer-och-mineraler', titel: 'Vitaminer och mineraler' } };
// Materia 1–8 (arbetsordern Flipcards Materia 1–8, Joachim 2026-12-19): flipcards med bara begreppskort och kapitlets egen
// begreppsbank (kapitel/materia/data/), som Organisk kemi. Läs-sidorna finns redan (verktyg/bygg-bok.js); här finns bara det
// som flipcards och banken behöver. Avsnitt N är text N; slug och titel är textens id och titel i delkapitel.js. Byggfilen
// doc/leveranser/<delkapitel>/bygg/flipcards.md skrivs av verktyg/satt-ihop-flipcards.js ur flipcards-<delkapitel>-v1.md.
// Banken: id-prefix per delkapitel och löpande avsnittsnummer 1–30 över kapitlet. Alla 185 grundläggande begrepp: dubbletter mot
// andra kapitels banker är tillåtna (Joachim 2026-12-20, KEMI-TILLAGG §11), och inom Materia finns inga.
const AVSNITT_M_MATERIA_ENERGI = { 1: { slug: 'materia-och-energi', titel: 'Materia och energi' }, 2: { slug: 'fysikalisk-eller-kemisk', titel: 'Fysikalisk eller kemisk' }, 3: { slug: 'reaktionsformler', titel: 'Reaktionsformler i ord' } };
const AVSNITT_M_ATOMEN = { 1: { slug: 'atomens-byggstenar', titel: 'Atomens byggstenar' }, 2: { slug: 'elektronskal', titel: 'Elektronskal och valenselektroner' }, 3: { slug: 'isotoper', titel: 'Isotoper' }, 4: { slug: 'radioaktivitet', titel: 'Radioaktivitet och kol-14' } };
const AVSNITT_M_GRUNDAMNEN_MOLEKYLER = { 1: { slug: 'grundamnen-och-foreningar', titel: 'Grundämnen och föreningar' }, 2: { slug: 'metaller', titel: 'Metaller och icke-metaller' }, 3: { slug: 'modeller-och-formler', titel: 'Modeller och formler' }, 4: { slug: 'balansering', titel: 'Balansering' } };
const AVSNITT_M_PERIODISKA_SYSTEMET = { 1: { slug: 'periodiska-systemet', titel: 'Periodiska systemets uppbyggnad' }, 2: { slug: 'adelgaserna', titel: 'Ädelgaserna' }, 3: { slug: 'alkalimetallerna', titel: 'Alkalimetallerna' }, 4: { slug: 'halogenerna', titel: 'Halogenerna' } };
const AVSNITT_M_JONER_OCH_BINDNINGAR = { 1: { slug: 'joner', titel: 'Joner' }, 2: { slug: 'jonbindning', titel: 'Jonbindning' }, 3: { slug: 'kovalent-bindning', titel: 'Kovalent bindning' }, 4: { slug: 'metallbindning', titel: 'Metallbindning' } };
const AVSNITT_M_AMNENS_EGENSKAPER = { 1: { slug: 'undersoka', titel: 'Undersöka ett ämne' }, 2: { slug: 'aggregationsformer', titel: 'Aggregationsformer' }, 3: { slug: 'smaltpunkt-densitet', titel: 'Smältpunkt, kokpunkt och densitet' }, 4: { slug: 'magnetism-analys', titel: 'Magnetism och analys' } };
const AVSNITT_M_RENA_AMNEN_OCH_BLANDNINGAR = { 1: { slug: 'rena-amnen', titel: 'Rena ämnen och blandningar' }, 2: { slug: 'losningar', titel: 'Lösningar' }, 3: { slug: 'suspension-emulsion', titel: 'Suspension och emulsion' } };
const AVSNITT_M_SEPARATIONSMETODER = { 1: { slug: 'mekaniska-metoder', titel: 'Mekaniska metoder' }, 2: { slug: 'indunstning-destillation', titel: 'Indunstning och destillation' }, 3: { slug: 'kromatografi-extraktion', titel: 'Kromatografi och extraktion' }, 4: { slug: 'vattenverk-reningsverk', titel: 'Vattenverk och reningsverk' } };

const AVSNITT_HU_HALLBAR = { 1: { slug: 'hallbar-utveckling', titel: 'Hållbar utveckling' }, 2: { slug: 'globala-malen', titel: 'Globala målen' }, 3: { slug: 'forsiktighetsprincipen', titel: 'Försiktighetsprincipen' } };
const AVSNITT_HU_SEX_PRINCIPER = { 1: { slug: 'resurser-och-spridning', titel: 'Resurser och spridning' }, 2: { slug: 'halt-och-tid', titel: 'Halt och tid' }, 3: { slug: 'jamvikt-och-egenskaper', titel: 'Jämvikt och egenskaper' } };
const AVSNITT_HU_KRETSLOPP = { 1: { slug: 'vattnets-kretslopp', titel: 'Vattnets kretslopp' }, 2: { slug: 'kolets-kretslopp', titel: 'Kolets kretslopp' }, 3: { slug: 'kvavets-kretslopp', titel: 'Kvävets kretslopp' }, 4: { slug: 'fosforns-kretslopp', titel: 'Fosforns kretslopp' } };
const AVSNITT_HU_MILJOPROBLEM = { 1: { slug: 'vaxthuseffekten', titel: 'Växthuseffekten och klimatet' }, 2: { slug: 'ozonskiktet', titel: 'Ozonskiktet' }, 3: { slug: 'overgodning', titel: 'Övergödning och avloppsvattnet' }, 4: { slug: 'metaller-och-radon', titel: 'Metaller och radon' }, 5: { slug: 'plast-i-miljon', titel: 'Plast i miljön' }, 6: { slug: 'atervinning', titel: 'Återvinning och livscykelanalys' } };
const AVSNITT_VA_NATURVETENSKAP = { 1: { slug: 'ny-kunskap', titel: 'Hur ny kunskap växer fram' }, 2: { slug: 'pseudovetenskap', titel: 'Naturvetenskap och pseudovetenskap' } };
const AVSNITT_VA_PLANERA = { 1: { slug: 'fraga-och-hypotes', titel: 'Från fråga till hypotes' }, 2: { slug: 'planering', titel: 'En planering som går att lita på' }, 3: { slug: 'resultat-och-slutsats', titel: 'Från resultat till slutsats' }, 4: { slug: 'felkallor', titel: 'Felkällor och förbättringar' } };
const AVSNITT_VA_GRANSKA = { 1: { slug: 'kallkritik', titel: 'Källkritik' }, 2: { slug: 'sakliga-argument', titel: 'Sakliga argument' }, 3: { slug: 'argumenterande-text', titel: 'Att skriva en argumenterande text' } };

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
    // egen begreppsbank per kapitel (kapitel/organisk-kemi/data/). Dubbletter mot andra kapitels banker är tillåtna (Joachim
    // 2026-12-20, KEMI-TILLAGG §11; ersätter regeln 2026-09-15). uteslut gäller bara dubbletter inom kapitlet.
    // Glukos ägs av Kolatomen, som inför begreppet (utesluts i Livets molekyler).
    bank: { idPrefix: '', avsnittOffset: 0 } },
  kolvaten: { titel: 'Kolväten', kapitel: { id: 'organisk-kemi', titel: 'Organisk kemi' }, byggmapp: 'bygg', avsnitt: AVSNITT_KOLVATEN,
    lasSida: 'kapitel/organisk-kemi/delkapitel/kolvaten/ (verktyg/bygg-bok.js)',
    // kapitlets bank delas med Kolatomen: id-prefix v (kv1-b1 …) och avsnitt 4–7 så att id/avsnitt är unika.
    bank: { idPrefix: 'v', avsnittOffset: 3 } },
  'fossila-branslen': { titel: 'Fossila bränslen', kapitel: { id: 'organisk-kemi', titel: 'Organisk kemi' }, byggmapp: 'bygg', avsnitt: AVSNITT_FOSSILA,
    lasSida: 'kapitel/organisk-kemi/delkapitel/fossila-branslen/ (verktyg/bygg-bok.js)',
    // kapitlets bank delas med Kolatomen och Kolväten: id-prefix f, avsnitt 8–12.
    bank: { idPrefix: 'f', avsnittOffset: 7 } },
  alkoholer: { titel: 'Alkoholer', kapitel: { id: 'organisk-kemi', titel: 'Organisk kemi' }, byggmapp: 'bygg', avsnitt: AVSNITT_ALKOHOLER,
    lasSida: 'kapitel/organisk-kemi/delkapitel/alkoholer/ (verktyg/bygg-bok.js)',
    // kapitlets bank delas med de övriga delkapitlen: id-prefix a, avsnitt 13–15. Glycerol ägs av Alkoholer (Joachim 2026-09-18:
    // definitionen ska komma från det delkapitel som förklarar ämnet) och utesluts i Organiska syror och estrar.
    bank: { idPrefix: 'a', avsnittOffset: 12 } },
  'syror-och-estrar': { titel: 'Organiska syror och estrar', kapitel: { id: 'organisk-kemi', titel: 'Organisk kemi' }, byggmapp: 'bygg', avsnitt: AVSNITT_SYROR_ESTRAR,
    lasSida: 'kapitel/organisk-kemi/delkapitel/syror-och-estrar/ (verktyg/bygg-bok.js)',
    // kapitlets bank delas med de fyra tidigare delkapitlen: id-prefix e, avsnitt 16–19 (fyra texter sedan 2026-12-20). uteslut: dubbletter inom kapitlet
    // (dubblettkontroll 2026-12-20, KEMI-TILLAGG §11). Katalysator, myrsyra och ättiksyra ägs av delkapitlen före, där de
    // uteslöts mot Syror och baser fram till 2026-12-20 och nu kommer tillbaka.
    bank: { idPrefix: 'e', avsnittOffset: 15, uteslut: {
      'katalysator': 'finns redan i Fossila bränslen avsnitt 4 (kapitlets bank)',
      'myrsyra': 'finns redan i Alkoholer avsnitt 2 (kapitlets bank)',
      'ättiksyra': 'finns redan i Alkoholer avsnitt 2 (kapitlets bank)',
      'glycerol': 'ägs av Alkoholer avsnitt 3 (kapitlets bank), som inför begreppet (Joachim 2026-09-18)' } } },
  'livets-molekyler': { titel: 'Livets molekyler', kapitel: { id: 'organisk-kemi', titel: 'Organisk kemi' }, byggmapp: 'bygg', avsnitt: AVSNITT_LIVETS,
    lasSida: 'kapitel/organisk-kemi/delkapitel/livets-molekyler/ (verktyg/bygg-bok.js)',
    // kapitlets bank delas med de fem tidigare delkapitlen: id-prefix l, avsnitt 20–25 (sex texter sedan 2026-12-21).
    // Ingen uteslut: flipcards v2 (2026-12-21) har inga kort för begrepp som tidigare delkapitel i kapitlet äger (glukos,
    // stärkelse, cellulosa, isomer, polymer, monomer, additionsreaktion, fri radikal, fettsyra, karboxylgrupp,
    // vätebindning, cis och trans, aktiveringsenergi, katalysator, jäsning, cellandning), så dubblettkontrollen inom
    // kapitlet (KEMI-TILLAGG §11) är ren utan undantag. Glukos och fettsyra, som uteslöts till 2026-12-21, har inget kort här längre.
    bank: { idPrefix: 'l', avsnittOffset: 19 } },
  'materia-energi': { titel: 'Materia, energi och förändring', kapitel: { id: 'materia', titel: 'Materia' }, byggmapp: 'bygg', avsnitt: AVSNITT_M_MATERIA_ENERGI,
    lasSida: 'kapitel/materia/delkapitel/materia-energi-forandring/ (verktyg/bygg-bok.js)',
    bank: { idPrefix: '', avsnittOffset: 0 } },
  'atomen': { titel: 'Atomen', kapitel: { id: 'materia', titel: 'Materia' }, byggmapp: 'bygg', avsnitt: AVSNITT_M_ATOMEN,
    lasSida: 'kapitel/materia/delkapitel/atomen/ (verktyg/bygg-bok.js)',
    bank: { idPrefix: 't', avsnittOffset: 3 } },
  'grundamnen-molekyler': { titel: 'Grundämnen, molekyler och kemiska föreningar', kapitel: { id: 'materia', titel: 'Materia' }, byggmapp: 'bygg', avsnitt: AVSNITT_M_GRUNDAMNEN_MOLEKYLER,
    lasSida: 'kapitel/materia/delkapitel/grundamnen-molekyler/ (verktyg/bygg-bok.js)',
    bank: { idPrefix: 'g', avsnittOffset: 7 } },
  'periodiska-systemet': { titel: 'Periodiska systemet', kapitel: { id: 'materia', titel: 'Materia' }, byggmapp: 'bygg', avsnitt: AVSNITT_M_PERIODISKA_SYSTEMET,
    lasSida: 'kapitel/materia/delkapitel/periodiska-systemet/ (verktyg/bygg-bok.js)',
    bank: { idPrefix: 'p', avsnittOffset: 11 } },
  'joner-och-bindningar': { titel: 'Joner och kemiska bindningar', kapitel: { id: 'materia', titel: 'Materia' }, byggmapp: 'bygg', avsnitt: AVSNITT_M_JONER_OCH_BINDNINGAR,
    lasSida: 'kapitel/materia/delkapitel/joner-och-bindningar/ (verktyg/bygg-bok.js)',
    bank: { idPrefix: 'j', avsnittOffset: 15 } },
  'amnens-egenskaper': { titel: 'Ämnens egenskaper', kapitel: { id: 'materia', titel: 'Materia' }, byggmapp: 'bygg', avsnitt: AVSNITT_M_AMNENS_EGENSKAPER,
    lasSida: 'kapitel/materia/delkapitel/amnens-egenskaper/ (verktyg/bygg-bok.js)',
    bank: { idPrefix: 'e', avsnittOffset: 19 } },
  'rena-amnen-och-blandningar': { titel: 'Rena ämnen och blandningar', kapitel: { id: 'materia', titel: 'Materia' }, byggmapp: 'bygg', avsnitt: AVSNITT_M_RENA_AMNEN_OCH_BLANDNINGAR,
    lasSida: 'kapitel/materia/delkapitel/rena-amnen-och-blandningar/ (verktyg/bygg-bok.js)',
    bank: { idPrefix: 'r', avsnittOffset: 23 } },
  'separationsmetoder': { titel: 'Separationsmetoder', kapitel: { id: 'materia', titel: 'Materia' }, byggmapp: 'bygg', avsnitt: AVSNITT_M_SEPARATIONSMETODER,
    lasSida: 'kapitel/materia/delkapitel/separationsmetoder/ (verktyg/bygg-bok.js)',
    bank: { idPrefix: 's', avsnittOffset: 26 } },
  'hallbar-utveckling': { titel: 'Hållbar utveckling', kapitel: { id: 'hallbar-utveckling', titel: 'Hållbar utveckling och kretslopp' }, byggmapp: 'bygg', avsnitt: AVSNITT_HU_HALLBAR,
    lasSida: 'kapitel/hallbar-utveckling/delkapitel/hallbar-utveckling/ (verktyg/bygg-bok.js)',
    // kapitlets bank (Hållbar utveckling D1–D4, arbetsordern HU-flipcards 2026-12-22): id-prefix och avsnitt löpande över
    // delkapitlen. Kortfilerna har redan ett kort per begrepp i kapitlet, där begreppet först förklaras, så ingen uteslut.
    bank: { idPrefix: '', avsnittOffset: 0 } },
  'sex-principer': { titel: 'De sex principerna', kapitel: { id: 'hallbar-utveckling', titel: 'Hållbar utveckling och kretslopp' }, byggmapp: 'bygg', avsnitt: AVSNITT_HU_SEX_PRINCIPER,
    lasSida: 'kapitel/hallbar-utveckling/delkapitel/sex-principer/ (verktyg/bygg-bok.js)',
    bank: { idPrefix: 'p', avsnittOffset: 3 } },
  'kretslopp': { titel: 'Kretslopp', kapitel: { id: 'hallbar-utveckling', titel: 'Hållbar utveckling och kretslopp' }, byggmapp: 'bygg', avsnitt: AVSNITT_HU_KRETSLOPP,
    lasSida: 'kapitel/hallbar-utveckling/delkapitel/kretslopp/ (verktyg/bygg-bok.js)',
    bank: { idPrefix: 'k', avsnittOffset: 6 } },
  'miljoproblem': { titel: 'Miljöproblem', kapitel: { id: 'hallbar-utveckling', titel: 'Hållbar utveckling och kretslopp' }, byggmapp: 'bygg', avsnitt: AVSNITT_HU_MILJOPROBLEM,
    lasSida: 'kapitel/hallbar-utveckling/delkapitel/miljoproblem/ (verktyg/bygg-bok.js)',
    bank: { idPrefix: 'm', avsnittOffset: 10 } },
  'vad-ar-naturvetenskap': { titel: 'Vad är naturvetenskap?', kapitel: { id: 'vetenskapligt-arbete', titel: 'Vetenskapligt arbete' }, byggmapp: 'bygg', avsnitt: AVSNITT_VA_NATURVETENSKAP,
    lasSida: 'kapitel/vetenskapligt-arbete/delkapitel/vad-ar-naturvetenskap/ (verktyg/bygg-bok.js)',
    // kapitlets bank (Vetenskapligt arbete D1–D3, arbetsordern Vetenskapligt-arbete-kapitel §5, 2026-12-23): id-prefix och
    // avsnitt löpande över delkapitlen. Kortfilerna har ett kort per begrepp i kapitlet, där det först förklaras: ingen uteslut.
    bank: { idPrefix: '', avsnittOffset: 0 } },
  'planera-och-forbattra': { titel: 'Planera och förbättra en undersökning', kapitel: { id: 'vetenskapligt-arbete', titel: 'Vetenskapligt arbete' }, byggmapp: 'bygg', avsnitt: AVSNITT_VA_PLANERA,
    lasSida: 'kapitel/vetenskapligt-arbete/delkapitel/planera-och-forbattra/ (verktyg/bygg-bok.js)',
    bank: { idPrefix: 'p', avsnittOffset: 2 } },
  'granska-och-argumentera': { titel: 'Granska och argumentera', kapitel: { id: 'vetenskapligt-arbete', titel: 'Vetenskapligt arbete' }, byggmapp: 'bygg', avsnitt: AVSNITT_VA_GRANSKA,
    lasSida: 'kapitel/vetenskapligt-arbete/delkapitel/granska-och-argumentera/ (verktyg/bygg-bok.js)',
    bank: { idPrefix: 'g', avsnittOffset: 6 } }
};
module.exports = { DELKAPITEL };
