#!/usr/bin/env node
/* bygg-ova-uppgifter.js – Öva-sidan för ett delkapitel (arbetsordern Öva Materia M1, Joachim 2026-12-29): färdighetsträningen
 * som en bok i Plugg-motorn (js/bok-plugg/, Samhällsbokens bokskal), med typerna där: kolumn-kryss, staplad kolumn-kryss,
 * flerval, para ihop och uppgiftsbild, och kemins formelfack (js/bok-kemi/formelfack.js, doc/KOMPONENTER-INNEHALL.md DEL 4.7).
 *
 * Regeln Öva och Plugg till prov (Joachim 2026-12-30, doc/KOMPONENTER-INNEHALL.md): Öva har Begreppskort, Färdighetsträning
 * med högst fem uppgifter (en grunduppgift per viktig färdighet, ova nedan) och verktyg där de finns. Inga bokfrågor och
 * inga NP-liknande frågor: de NP-liknande står i pluggbokens Uppgifter och resten av färdigheterna i pluggbokens
 * Färdighetsträning (verktyg/bygg-pluggbok.js, som använder funktionerna här). Bokfrågorna byggs inte i boken.
 *
 *   node verktyg/bygg-ova-uppgifter.js          skriver Öva-sidan för varje delkapitel i OVA nedan
 *   node verktyg/bygg-ova-uppgifter.js --koll   skriver inget, säger till om en fil inte stämmer med källorna
 *
 * M1 är mallen för alla delkapitel: ett nytt delkapitel är en post i OVA och tre källor i doc/leveranser/<mapp>/, ingen ny
 * kod. Sidan ligger i kapitel/<kapitel>/delkapitel/<delkapitel>/ova/ och byggs som Plugg-temasidorna (index.html,
 * delkapitel.js, innehall/), så att Plugg-grinden prövar den (verktyg/bok-grind-plugg.js). Fliken Öva på delkapitlets
 * sida visar den inbäddad (?embed=1): hjalpmedel.ova = { href: 'ova/index.html' } i delkapitlets delkapitel.js, för hand.
 * Bilderna ritas av verktyg/bilder-svg-ova.js (de fem i Öva har inga bilder; färdigheternas och NP-frågornas bilder ligger
 * i pluggbokens bilder/).
 *
 * Begreppskorten (Joachim 2026-12-29, väg B): en egen sida, ova/begreppskort.html, med den befintliga flipcard-motorn
 * (js/flipcards.js, låst till begreppskort som i den tidigare Öva-fliken: js/ova-arbetssatt.js och css/kemi.css avsnitt 8)
 * och delkapitlets flipcards-källa (doc/leveranser/<mapp>/flipcards-…md) som ova/data/begreppskort.json. Plugg-motorns
 * kort öppnar bara böcker, så kortet Begreppskort först på Öva-sidan är en vanlig länk som js/bok-kemi/ova-lankkort.js
 * ställer först bland motorns kort (window.OVA_LANKKORT i ova/delkapitel.js). Ordningen: Begreppskort, Färdighetsträning,
 * verktyget (regeln 2026-12-30).
 *
 * Källorna:
 *   Färdighetsträning  läses här (formen nedan, vid lasFardigheter). Ingen AI-återkoppling: allt rättas direkt.
 *   NP-liknande        (bara i pluggboken) har Plugg-övningsbokens form och byggs med verktyg/plugg-uppgifter.js; treLed,
 *                      tvaFlerval, andraRaden och smaEtiketter nedan formar dem först
 * Skrivrutorna får skrivmodellen och AI-mallen som i Plugg-övningsböckerna, med bedömningen som ribba. Bedömningen och
 * förlagorna i hakparentes visas aldrig för eleven. ”Återkoppling efter svar” i källorna visas inte: Plugg-motorns
 * uppgifter visar rätt eller fel per rad och antalet rätt (som lucktexten i plugg-uppgifter.js).
 *
 * Numreringen (arbetsordern 2026-12-30): ett urval färdigheter numreras om 1, 2, 3 … i boken, och delarna med dem (källans
 * 6a blir 3a). Uppgifternas id följer källans nummer, så att det eleven sparat i Öva M1 (pushat 2026-12-29) står kvar.
 * Den första färdigheten börjar på högersidan bredvid innehållsförteckningen; de andra på en vänstersida. */
'use strict';
const fs = require('fs'), path = require('path');
const ROT = path.resolve(__dirname, '..');
const KOLL = process.argv.includes('--koll');
const { bygg: byggPlugg, fel: pluggFel } = require('./plugg-uppgifter.js');

/* Öva per delkapitel. ova: färdigheterna i Öva, med källans nummer (arbetsordern 2026-12-30, högst fem); resten står i
 * pluggbokens Färdighetsträning (verktyg/bygg-pluggbok.js). M2:s fil saknar 3, 4, 5, 7, 8 och 11 (Atombyggaren).
 * dela: en uppgift som inte ryms på ett uppslag delas i a och b efter raden n (färdighetens nummer i
 * källan → [n, …]); delarna står som i färdighetsfilen (1a, 1b …).
 * formelIRubrik: [n, …] färdigheter där en del som bara har en reaktionsformel som egen text får formeln i underrubriken
 * (”11a H₂ + O₂ → H₂O”): M3 11a rymdes annars inte på sidan med färdighetens rubrik i Chromebookens fönster (1366×633).
 * lankkort: fler länkkort än Begreppskort (js/bok-kemi/ova-lankkort.js), med efter = bokens id i DELAR: kortet står
 * direkt efter den bokens kort. M2: Atombyggaren och M3: Bindningsbyggaren (delkapitlets ova.html, verktyg/bygg-ova.js)
 * efter Färdighetsträning (regeln 2026-12-30: ett verktyg får ett eget kort efter Färdighetsträning). */
const OVA = [
  { kap: 'materia', dk: 'materia-energi-forandring', kod: 'm1', lev: 'materia-energi',
    fardigheter: 'Ova-Materia-M1-fardighetstraning-v1.md', ova: [1, 2, 6, 7, 9],
    begreppskort: 'flipcards-materia-energi-v1.md',
    dela: { 2: [4], 4: [2] } },
  { kap: 'materia', dk: 'atomen', kod: 'm2', lev: 'atomen',
    fardigheter: 'Ova-Materia-M2-fardighetstraning-v1.md', ova: [1, 9, 10, 12, 13],
    begreppskort: 'flipcards-atomen-v1.md',
    lankkort: [{ titel: 'Atombyggaren', href: '../ova.html', efter: 'fardighetstraning' }],
    dela: {} },
  { kap: 'materia', dk: 'grundamnen-molekyler', kod: 'm3', lev: 'grundamnen-molekyler',
    fardigheter: 'Ova-Materia-M3-fardighetstraning-v1.md', ova: [1, 4, 5, 9, 11],
    begreppskort: 'flipcards-grundamnen-molekyler-v1.md',
    formelIRubrik: [11],
    lankkort: [{ titel: 'Bindningsbyggaren', href: '../ova.html', efter: 'fardighetstraning' }],
    dela: {} },
  // M4–M8 (arbetsordern Öva och pluggbok II–III Materia, 2026-12-31): källorna är skrivna i M1:s form ur de godkända filerna,
  // med Öva som 1–5 och pluggböckernas färdigheter efter (verktyg/bygg-pluggbok.js). M4 och M5: Atombyggaren (delkapitlets
  // ova.html, uppdragen i data/atombyggaren.json) efter Färdighetsträning, och i M5 även Bindningsbyggaren
  // (data/bindningsbyggaren.json, samma ova.html, under Atombyggaren; Joachim 2027-01-01). M6–M8 har inget verktyg.
  { kap: 'materia', dk: 'periodiska-systemet', kod: 'm4', lev: 'periodiska-systemet',
    fardigheter: 'Ova-Materia-M4-fardighetstraning-v1.md', ova: [1, 2, 3, 4, 5],
    begreppskort: 'flipcards-periodiska-systemet-v1.md',
    lankkort: [{ titel: 'Atombyggaren', href: '../ova.html', efter: 'fardighetstraning' }],
    dela: {} },
  { kap: 'materia', dk: 'joner-och-bindningar', kod: 'm5', lev: 'joner-och-bindningar',
    fardigheter: 'Ova-Materia-M5-fardighetstraning-v1.md', ova: [1, 2, 3, 4, 5],
    begreppskort: 'flipcards-joner-och-bindningar-v1.md',
    lankkort: [{ titel: 'Atombyggaren', href: '../ova.html', efter: 'fardighetstraning' },
      { titel: 'Bindningsbyggaren', href: '../ova.html', efter: 'fardighetstraning' }],
    dela: {} },
  { kap: 'materia', dk: 'amnens-egenskaper', kod: 'm6', lev: 'amnens-egenskaper',
    fardigheter: 'Ova-Materia-M6-fardighetstraning-v1.md', ova: [1, 2, 3, 4, 5],
    begreppskort: 'flipcards-amnens-egenskaper-v1.md', dela: {} },
  { kap: 'materia', dk: 'rena-amnen-och-blandningar', kod: 'm7', lev: 'rena-amnen-och-blandningar',
    fardigheter: 'Ova-Materia-M7-fardighetstraning-v1.md', ova: [1, 2, 3, 4, 5],
    begreppskort: 'flipcards-rena-amnen-och-blandningar-v1.md', dela: {} },
  { kap: 'materia', dk: 'separationsmetoder', kod: 'm8', lev: 'separationsmetoder',
    fardigheter: 'Ova-Materia-M8-fardighetstraning-v1.md', ova: [1, 2, 3, 4, 5],
    begreppskort: 'flipcards-separationsmetoder-v2.md', dela: {} },
  // Organisk kemi O1–O6 (arbetsordern Öva och Plugg till prov Organisk, 2026-12-30): källorna är skrivna i M1:s form ur
  // de godkända filerna, med Öva som 1–5 och pluggbokens färdigheter efter (verktyg/bygg-pluggbok.js)
  { kap: 'organisk-kemi', dk: 'kolatomen', kod: 'o1', lev: 'kolatomen',
    fardigheter: 'Ova-Organisk-O1-fardighetstraning-v1.md', ova: [1, 2, 3, 4, 5],
    begreppskort: 'flipcards-kolatomen-v2.md', dela: {} },
  { kap: 'organisk-kemi', dk: 'kolvaten', kod: 'o2', lev: 'kolvaten',
    fardigheter: 'Ova-Organisk-O2-fardighetstraning-v1.md', ova: [1, 2, 3, 4, 5],
    begreppskort: 'flipcards-kolvaten-v2.md', dela: {} },
  { kap: 'organisk-kemi', dk: 'fossila-branslen', kod: 'o3', lev: 'fossila-branslen',
    fardigheter: 'Ova-Organisk-O3-fardighetstraning-v1.md', ova: [1, 2, 3, 4, 5],
    begreppskort: 'flipcards-fossila-branslen-v2.md', dela: {} },
  { kap: 'organisk-kemi', dk: 'alkoholer', kod: 'o4', lev: 'alkoholer',
    fardigheter: 'Ova-Organisk-O4-fardighetstraning-v1.md', ova: [1, 2, 3, 4, 5],
    begreppskort: 'flipcards-alkoholer-v2.md', dela: {} },
  { kap: 'organisk-kemi', dk: 'syror-och-estrar', kod: 'o5', lev: 'syror-och-estrar',
    fardigheter: 'Ova-Organisk-O5-fardighetstraning-v1.md', ova: [1, 2, 3, 4, 5],
    begreppskort: 'flipcards-syror-och-estrar-v2.md', dela: {} },
  { kap: 'organisk-kemi', dk: 'livets-molekyler', kod: 'o6', lev: 'livets-molekyler',
    fardigheter: 'Ova-Organisk-O6-fardighetstraning-v1.md', ova: [1, 2, 3, 4, 5],
    begreppskort: 'flipcards-livets-molekyler-v2.md', dela: {} }
];
// Böckerna efter Begreppskort: bara Färdighetsträning (regeln 2026-12-30)
const DELAR = [
  { kalla: 'fardigheter', id: 'fardighetstraning', titel: 'Färdighetsträning' }
];
const MAX_OVA = 5;
const BILDKALLA = 'Bild: Kemiboken';
// Öva-sidans index.html, lika för alla delkapitel (Plugg-temasidornas mall en mapp djupare, utan elevfeedback): det
// inbäddade läget (?embed=1) sätts innan sidan ritas, som i ova.html med byggverktygen
const MALL = `<!DOCTYPE html>
<html lang="sv">
<!-- Öva-sidan för ett delkapitel. Skriven av verktyg/bygg-ova-uppgifter.js – ändra ingenting här. Som Plugg-temasidorna,
     med motorn i js/bok-plugg/ (Samhällsbokens bokskal, js/bok-plugg/KALLA.md), kemins färger (js/bok-kemi/bok-kemi.css),
     formelfacket (js/bok-kemi/formelfack.js) och rubriknumren (js/bok-kemi/rubriknummer.js). Allt som skiljer delkapitlen åt
     är data: delkapitel.js och innehall/. -->
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Kemi</title>
<script>
  // Inbäddad (fliken Öva): bara korten och böckerna – klassen sätts innan sidan ritas
  if (/[?&]embed=1(&|$)/.test(location.search)) document.documentElement.classList.add('inbaddad');
</script>
<link rel="stylesheet" href="../../../../../js/bok-plugg/bok.css">
<link rel="stylesheet" href="../../../../../js/bok-kemi/bok-kemi.css">
<link rel="stylesheet" href="../../../../../js/bok-kemi/ova.css">
<script src="../../../../../js/bok-plugg/bok.js"></script>
<script src="../../../../../js/bok-kemi/formelfack.js"></script>
<script src="../../../../../js/bok-kemi/rubriknummer.js"></script>
<script src="../../../../../js/bok-kemi/ova-lankkort.js"></script>
</head>
<body>
<script src="delkapitel.js"></script>
</body>
</html>
`;
// Begreppskortens sida, lika för alla delkapitel utom brödsmulorna och titeln: den tidigare Öva-flikens väljare
// (.ova-valjare, js/ova-arbetssatt.js) med ett arbetssätt, Plugga begrepp, ovanpå js/flipcards.js (orörd). css/kemi.css
// avsnitt 8 döljer flipcard-motorns egen startskärm; ova.css döljer läget Nivå 2 (modellkort utgår, 2026-12-19).
const BEGREPP_MALL = (kapNamn, nr, titel, kod) => `<!DOCTYPE html>
<html lang="sv">
<!-- Begreppskorten för ${titel} på Öva-sidan. Skriven av verktyg/bygg-ova-uppgifter.js – ändra ingenting här.
     Korten: data/begreppskort.json, ur delkapitlets flipcards-källa i doc/leveranser/. Motorn: js/flipcards.js (orörd). -->
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Begreppskort – ${titel}</title>
<script>
  // Inbäddad (fliken Öva): ingen banner – klassen sätts innan sidan ritas
  if (/[?&]embed=1(&|$)/.test(location.search)) document.documentElement.classList.add('inbaddad');
</script>
<link rel="stylesheet" href="../../../../../css/geografi.css">
<link rel="stylesheet" href="../../../../../css/kemi.css">
<link rel="stylesheet" href="../../../../../css/flipcards.css">
<link rel="stylesheet" href="../../../../../css/fonts.css">
<link rel="stylesheet" href="../../../../../js/bok-kemi/ova.css">
</head>
<body class="ova-begreppskort">
<header class="hero-banner">
  <div class="hero-inner">
    <nav class="brodsmulor" aria-label="Brödsmulor">
      <a href="../../../../../index.html">Kemi</a><span class="skiljare" aria-hidden="true">›</span>
      <a href="../../../index.html">${kapNamn}</a><span class="skiljare" aria-hidden="true">›</span>
      <a href="../index.html"><span class="nr">${nr}</span>. ${titel}</a><span class="skiljare" aria-hidden="true">›</span>
      <a href="index.html">Öva</a><span class="skiljare" aria-hidden="true">›</span>
      <span class="aktuell" aria-current="page">Begreppskort</span>
    </nav>
    <h1>Begreppskort</h1>
    <p class="subtitel">— ${titel} —</p>
  </div>
</header>
<main class="sida ova-sida">
  <p class="ova-tillbaka"><a href="index.html" data-inbaddad>Tillbaka till Öva</a></p>
  <section class="flik-innehall" data-flik="ova" aria-label="Begreppskort">
    <div class="ova-valjare" role="group" aria-label="Arbetssätt">
      <button type="button" class="ova-kort" data-arbetssatt="begrepp">
        <span class="ova-kort-titel">Plugga begrepp</span>
        <span class="ova-kort-beskr">Vänd kort. Ett begrepp i taget, snabb repetition.</span>
      </button>
    </div>
    <div class="flipcards-mount" data-fil="data/begreppskort.json" data-avsnitt="kemi-ova-${kod}-begreppskort">
      <p class="flipcards-laddar">Laddar begreppskorten…</p>
    </div>
  </section>
</main>
<script>
  // Inbäddad: länken tillbaka stannar i fliken
  if (document.documentElement.classList.contains('inbaddad'))
    document.querySelectorAll('a[data-inbaddad]').forEach(a => { a.href += '?embed=1'; });
</script>
<script src="../../../../../js/textbyggar-stodlarare.js" defer></script>
<script src="../../../../../js/flipcards.js" defer></script>
<script src="../../../../../js/ova-arbetssatt.js" defer></script>
</body>
</html>
`;
// Begreppskorten ur delkapitlets flipcards-källa (formen i verktyg/satt-ihop-flipcards.js): ”# Avsnitt N — Titel”,
// ”## Begreppskort, grundlaggande|fordjupning”, ”**n. Begrepp**” och förklaringen på raderna efter. Framsidan är
// begreppet och baksidan förklaringen; id k<avsnitt>-b<n i avsnittet>, som i kapitel/<kapitel>/data/flipcards/.
// Leverantörens kontrollräkning (”N kort: a + b + c.”) ska stämma.
function lasBegreppskort(md, namn) {
  const kort = [], antal = {};
  let avsnitt = 0, niva = null, k = null;
  for (const rad of md.replace(/\r\n/g, '\n').split('\n')) {
    let m;
    if ((m = /^# Avsnitt (\d+)\s+—/.exec(rad))) { avsnitt = +m[1]; niva = null; k = null; continue; }
    if ((m = /^## Begreppskort, (grundlaggande|fordjupning)\s*$/.exec(rad))) { niva = m[1]; k = null; continue; }
    if (/^#/.test(rad) || rad.trim() === '---') { niva = /^## /.test(rad) ? null : niva; k = null; continue; }
    if (avsnitt && niva && (m = /^\*\*\d+\. (.+)\*\*\s*$/.exec(rad))) {
      antal[avsnitt] = (antal[avsnitt] || 0) + 1;
      k = { id: `k${avsnitt}-b${antal[avsnitt]}`, type: 'begrepp', niva, fraga: m[1].trim(), svar: '' };
      kort.push(k); continue;
    }
    if (k && rad.trim()) k.svar += (k.svar ? ' ' : '') + rad.trim();
    else if (k) k = null;
  }
  kolla(kort.length && kort.every(x => x.svar), `${namn}: inga begreppskort, eller ett kort utan förklaring`);
  const rakning = /^(\d+) kort: ([\d +]+)\.$/m.exec(md.replace(/\r\n/g, '\n'));
  kolla(rakning && +rakning[1] === kort.length && rakning[2].split('+').map(x => +x.trim()).join() === Object.values(antal).join(),
    `${namn}: kontrollräkningen stämmer inte (${kort.length} kort: ${Object.values(antal).join(' + ')})`);
  return kort;
}

const ROMERSK = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];

const fel = [], kolla = (v, t) => { if (!v) fel.push(t); };
const stil = s => s.replace(/\*\*(.+?)\*\*/g, '\u0000$1\u0001').replace(/\*(.+?)\*/g, '$1').replace(/[\u0000\u0001]/g, '*').trim();
const q = s => "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
const delar = s => s.split(' · ').map(x => x.trim()).filter(Boolean);
const lika = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();
// alternativ i blandad ordning, samma varje gång (”rätt först, blandas i boken”): ett frö ur texten
function blanda(lista, fro) {
  let h = 2166136261;
  for (const c of fro) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  const a = lista.slice();
  for (let i = a.length - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function bild(o, kod, beskrivning) {
  const fil = `bilder/${kod.toLowerCase().replace('ö', 'o')}.svg`, abs = path.join(o.mapp, fil);
  kolla(fs.existsSync(abs), `${o.dk}: bilden ${kod} saknas (${path.relative(ROT, abs)}; verktyg/bilder-svg-ova.js, bilder-svg-ova-materia-ii-iii.js eller bilder-svg-ova-organisk.js ritar den)`);
  const vb = fs.existsSync(abs) && fs.readFileSync(abs, 'utf8').match(/viewBox="[\d.]+ [\d.]+ ([\d.]+) ([\d.]+)"/);
  return { typ: 'uppgift', id: `${o.prefix}-${kod.toLowerCase().replace('ö', 'o')}-bild`, slag: 'bild',
    bild: { fil, bredd: vb ? Math.round(+vb[1]) : 0, hojd: vb ? Math.round(+vb[2]) : 0, beskrivning, kalla: BILDKALLA } };
}

/* ---------- Färdighetsträningen ----------
 * Källans form (en färdighet):
 *   ## <n> <titel>                       ett avsnitt (motorn numrerar dem: n ska vara 1, 2, 3 …)
 *   rader med text                       instruktionen, före varje del
 *   **<n><x>** text / **<n><x> titel**   en del (1a, 1b …): en ny sida, med delens namn som underrubrik och texten efter
 *   Kolumner: a · b                      kolumn-kryss; Val (staplade …): a · b · c är flerval med samma val under varje kort
 *   Begreppsruta: a · b                  para ihop (matchning), eller kolumn-kryss om ett begrepp står två gånger i facit
 *   Rad 1: a · b / Rad 2, Varför?: …     flerval med två rader per formel (tabellen | Formel | Rad 1 | Rad 2 |)
 *   | Formel | Alternativ … |            flerval, en rad per formel; det rätta står först i källan och blandas här
 *   | Rad | Alternativ … |               (samma, M2)
 *   Alternativ: a (rätt) · b · c         flerval med en rad: frågan är det sista stycket före (M2 17); blandas här
 *   Alternativ (flera rätt): a (rätt) · b   flerval med flera rätt, motorns urval (Materia M4 15 och M6 8, 2026-12-31):
 *                                        frågan står kvar som text före, alternativen blandas här
 *   Ord: a · b / Rätt: före pilen …      formelfacket (”Rätt: före pilen a, b. Efter pilen c, d.”)
 *   [lucka] + [lucka] → … / Rätt: … → …  lucktext, en rad per lucka (M3 10); ”(valfri ordning)” efter facit: luckorna
 *                                        godkänner svaren i valfri ordning (Organisk O5 11a, produkterna)
 *   rader med en [lucka] var / Rätt: a · b   lucktext med en rad per rad i källan, facit i radernas ordning (Organisk O2 6, O5 5)
 *   > | a | b | / > | 1 | 2 |             uppgiftens tabell (motorns slag tabell), före övningen (Organisk O6 15)
 *   | <rad> | Rätt |                     raderna och det rätta svaret (kolumnens, valets eller begreppets namn)
 *   [BILD ÖM1-x: beskrivning]            uppgiftens bild, där den står
 *   Återkoppling efter svar: … / Rättas …   anteckningar, visas inte
 *   Atombyggaren: … / Not till Code: …   anteckningar, visas inte (”Visa raderna utan årtal”: årtalen inom parentes sist
 *                                        i raderna stryks, M2 15b)
 *   [förlaga]                            hakparentes i texten: förlagan, visas inte
 *   *Fördjupning*                        står kvar i uppgiften, och avsnittets titel får ” (Fördjupning)” (innehållet)
 *
 * urval: källans nummer på de färdigheter som ska med (alla saknade nummer stoppar). start: bokens första nummer (1).
 * Färdigheterna numreras om i följd, och delarna med dem (källans 6a blir 3a); uppgifternas id följer källans nummer. */
function lasFardigheter(o, md, urval, start = 1) {
  const avsnitt = [];
  const sektioner = md.replace(/\r\n/g, '\n').split(/^## (?=\d+ )/m).slice(1);
  const finns = sektioner.map(s => +s.match(/^(\d+)/)[1]);
  kolla(Array.isArray(urval) && urval.length, `${o.fardigheter}: inget urval av färdigheter`);
  (urval || []).forEach(n => kolla(finns.includes(n), `${o.fardigheter}: färdighet ${n} i urvalet finns inte i källan`));
  let forra = 0, bokNr = start - 1;
  sektioner.forEach(sek => {
    const rader = sek.split('\n'), m0 = rader[0].match(/^(\d+) (.+?)(?: \(.*\))?$/), nr = +m0[1];
    kolla(nr > forra, `${o.fardigheter}: färdighet ${nr} står efter ${forra}`);
    forra = nr;
    if (!(urval || []).includes(nr)) return;
    bokNr++;
    // delens namn i boken: samma bokstav efter bokens nummer (källans 6a blir 3a)
    const bokNamn = n => n && n.replace(/^\d+/, bokNr);
    let utanArtal = false, bildmarkor = null, bildtext = '';
    const fordjupning = rader.slice(1).some(r => r.trim() === '*Fördjupning*');
    const titel = m0[2].trim() + (fordjupning ? ' (Fördjupning)' : '');
    const gemensam = { text: [] }, delarna = [];
    let d = gemensam;
    for (const r0 of rader.slice(1)) {
      let r = r0.trim();
      let m;
      if (!r || r === '---') continue;
      if ((m = r.match(/^\*\*(\d+[a-z])(?: ([^*]+))?\*\*\s*(.*)$/))) {
        d = { namn: m[1], titel: m[2] ? m[2].trim() : null, text: [], tabell: [] };
        delarna.push(d);
        if (!(r = m[3].trim())) continue;
      }
      // kolumnerna eller begreppsrutan sist på frågans rad (M3: ”**1c** Rätt eller fel? Kolumner: Rätt · Fel”): delen
      // har en egen fråga, och färdighetens gemensamma instruktion står inte före den (egenRam)
      if ((m = r.match(/^(.+?)\s+(Kolumner|Begreppsruta): (.+)$/))) { d.text.push(m[1].replace(/ ?\[(?!BILD )[^\]]*\]/g, '')); r = `${m[2]}: ${m[3]}`; }
      if (d !== gemensam && /^(Kolumner|Begreppsruta): /.test(r) && d.text.length) d.egenRam = true;
      // bilden till raderna [bild: …] (M3 2 och 7a): ”Bildmarkör: ÖM3-F2.”, och texten före den (”Under bilderna: …”)
      // står i bilden, inte i boken
      if ((m = r.match(/^(.*?)\s*Bildmarkör: (Ö[\w-]+)\.?$/))) { bildmarkor = m[2]; bildtext = m[1].replace(/^Under bilderna: /, '').trim(); continue; }
      if ((m = r.match(/^Ordbank: (.+)$/))) { gemensam.ordbank = delar(m[1]); continue; }
      if (/\[lucka\]/.test(r)) { d.luckrad = r; (d.luckrader = d.luckrader || []).push(r); continue; }
      if (d.luckrader && d.luckrader.length > 1 && (m = r.match(/^Rätt: (.+ · .+)$/))) { d.luckSvar = delar(m[1]); continue; }
      if ((m = r.match(/^Rätt: ([A-E])\.$/))) { d.rattBokstav = m[1]; continue; }
      if ((m = r.match(/^Rätt: (.+→.+?)(?: \(([^)]*)\))?$/))) { d.luckRatt = m[1].trim(); d.valfri = m[2] === 'valfri ordning'; continue; }
      if (/^>\s*\|/.test(r)) { (d.datatabell = d.datatabell || []).push(r.replace(/^>\s*/, '')); continue; }
      if ((m = r.match(/^- (.+)$/))) { (d.alternativ = d.alternativ || []).push(m[1].trim()); continue; }
      if (/^Facit kontrollerat:/.test(r)) continue;
      if ((m = r.match(/^Kolumner: (.+)$/))) { d.kolumner = delar(m[1]); continue; }
      if ((m = r.match(/^Val \(staplade[^)]*\): (.+)$/))) { d.kolumner = delar(m[1]); d.staplad = true; continue; }
      if ((m = r.match(/^Begreppsruta: (.+)$/))) { d.begrepp = delar(m[1]); continue; }
      if ((m = r.match(/^Rad 1: (.+)$/))) { d.rad1 = delar(m[1]); continue; }
      if ((m = r.match(/^Rad 2, (.+?): (.+)$/))) { d.rad2 = { text: m[1].trim(), alt: delar(m[2]) }; continue; }
      if ((m = r.match(/^Ord: (.+)$/))) { d.ord = delar(m[1]); continue; }
      if ((m = r.match(/^Rätt: före pilen (.+?)\. Efter pilen (.+?)\.$/))) { d.fore = m[1].split(', ').map(x => x.trim()); d.efter = m[2].split(', ').map(x => x.trim()); continue; }
      if ((m = r.match(/^\[BILD (Ö[\w-]+): (.+)\]$/))) { d.bild = { kod: m[1], beskrivning: m[2].trim() }; continue; }
      if ((m = r.match(/^Alternativ: (.+)$/))) { d.alternativ = delar(m[1]); continue; }
      if ((m = r.match(/^Alternativ \(flera rätt\): (.+)$/))) { d.urval = delar(m[1]); continue; }
      if (/^Not till Code:/.test(r)) { if (/utan årtal/.test(r)) utanArtal = true; continue; }
      if (/^Återkoppling efter /.test(r) || /^Rättas /.test(r) || /^Atombyggaren: /.test(r)) continue;
      if (/^\|/.test(r)) { (d.tabell = d.tabell || []).push(r.replace(/^\||\|$/g, '').split('|').map(c => c.trim())); continue; }
      d.text.push(r.replace(/ ?\[(?!BILD )[^\]]*\]/g, ''));             // förlagan i hakparentes
    }
    if (!delarna.length) delarna.push(Object.assign({ namn: null, titel: null, text: [] }, gemensam, { text: [] }));
    // raderna som är bilder ([bild: …], M3 2 och 7a): bilden är färdighetens bildmarkör, med delens bokstav om fler delar har
    // sådana rader (ÖM3-F2 → ÖM3-F2a och ÖM3-F2b)
    const arBild = c => /^\[bild: /i.test(c[0] || '');
    const bildDelar = delarna.filter(x => (x.tabell || []).some(arBild));
    // en del ärver det gemensamma (kolumnerna, ordbanken …) och har instruktionen först
    const ut = [];
    delarna.forEach((dd, di) => {
      // en del utan fråga, när färdigheten inte har någon gemensam (M3 5b: bara ”Kolumner: …”), har frågan från delen före
      if (dd.namn && !dd.text.length && !gemensam.text.length && di && delarna[di - 1].text.length) dd.text = delarna[di - 1].text.slice();
      const del = Object.assign({}, gemensam, dd, { text: dd.text });
      const tab = (del.tabell && del.tabell.length ? del.tabell : gemensam.tabell || []).filter(c => !c.every(x => /^:?-+:?$/.test(x)));
      let huvud = tab[0] || [], kropp = tab.slice(1).map(c => utanArtal ? [c[0].replace(/\s*\([^)]*\d[^)]*\)$/, ''), ...c.slice(1)] : c);
      if (kropp.some(arBild)) {
        kolla(bildmarkor && kropp.every(arBild), `färdighet ${nr}: rader med [bild: …] behöver en Bildmarkör, och alla rader ska vara bilder`);
        const kod = (bildmarkor || 'ÖM?') + (bildDelar.length > 1 ? del.namn.replace(/^\d+/, '') : '');
        const etikett = c => /låda/i.test(c[0]) ? 'Låda' : 'Bild', beskr = c => c[0].replace(/^\[bild: /i, '').replace(/\]$/, '');
        del.bild = { kod, beskrivning: kropp.map((c, k) => `${etikett(c)} ${k + 1}: ${beskr(c)}.`).join(' ') + (bildtext ? ' ' + bildtext : '') };
        kropp = kropp.map((c, k) => [`${etikett(c)} ${k + 1}`, ...c.slice(1)]);
      }
      const id = `${o.prefix}-f${del.namn || nr}`;   // (källans nummer: det eleven sparat står kvar när urvalet ändras)
      const blocks = [];
      const uppg = [];
      if (del.ord) {
        kolla(del.fore && del.efter, `färdighet ${del.namn || nr}: formelfacket saknar raden Rätt`);
        uppg.push({ typ: 'formelfack', id, ord: del.ord, fore: del.fore || [], efter: del.efter || [] });
        kolla(del.ord.every(x => (del.fore || []).concat(del.efter || []).filter(y => y === x).length === 1) &&
          (del.fore || []).length + (del.efter || []).length === del.ord.length, `färdighet ${del.namn || nr}: varje ord ska stå i precis ett fack i raden Rätt`);
      } else if (del.rad1 && del.rad2) {
        kolla(lika(huvud[0] || '', 'Formel') && huvud.length === 3, `färdighet ${nr}: tabellen ska vara | Formel | Rad 1 | Rad 2 |`);
        const rader = kropp.flatMap(c => [
          { text: stil(c[0]), alternativ: del.rad1, svar: del.rad1.findIndex(x => lika(x, c[1])) },
          { text: stil(del.rad2.text), alternativ: del.rad2.alt, svar: del.rad2.alt.findIndex(x => lika(x, c[2])) }]);
        uppg.push({ typ: 'uppgift', id, slag: 'flerval', rader });
      } else if (del.luckrader && del.luckrader.length > 1) {
        // en rad per rad i källan, med en lucka var och facit ”Rätt: a · b · …” i radernas ordning (Organisk O2 6, O5 5)
        const svar = del.luckSvar || [];
        kolla(svar.length === del.luckrader.length && del.luckrader.every(x => x.split('[lucka]').length === 2),
          `färdighet ${nr}: ${del.luckrader.length} rader med en lucka var men ${svar.length} svar`);
        kolla(svar.every(x => (del.ordbank || []).includes(x)), `färdighet ${nr}: ett svar står inte i ordbanken`);
        uppg.push({ typ: 'uppgift', id, slag: 'lucktext', ordbank: del.ordbank || [], rader: del.luckrader.map((x, k) => {
          const [fore, efter] = x.split('[lucka]');
          return { fore: stil(fore.trim()), efter: stil(efter.trim()), svar: [svar[k]] }; }) });
      } else if (del.luckrad) {
        // lucktext (M3 10): ”[lucka] + [lucka] → [lucka]” med facit ”Rätt: C + O₂ → CO₂”, en rad per lucka (motorn har ett
        // fält per rad) med texten mellan luckorna efter fältet. Svaren godkänns också med vanliga siffror (O2), som eleven
        // skriver på tangentbordet. Ordbanken står i det gemensamma.
        const bit = del.luckrad.split('[lucka]'), esc = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const mm = (del.luckRatt || '').match(new RegExp('^' + bit.map(x => esc(x.trim())).join('\\s*(.+?)\\s*') + '$'));
        kolla(mm, `färdighet ${nr}: facit ”${del.luckRatt}” passar inte luckorna ”${del.luckrad}”`);
        const svar = mm ? mm.slice(1) : [], siffror = x => x.replace(/[₀-₉]/g, c => String(c.charCodeAt(0) - 0x2080));
        kolla(svar.every(x => (del.ordbank || []).includes(x)), `färdighet ${nr}: ett svar står inte i ordbanken`);
        // (valfri ordning: varje lucka godkänner alla svaren, och samma svar två gånger räknas bara en gång, README Lucktexten)
        const alla = [...new Set(svar.flatMap(x => [x, siffror(x)]))];
        uppg.push({ typ: 'uppgift', id, slag: 'lucktext', ordbank: del.ordbank || [], rader: svar.map((x, k) => Object.assign({
          fore: k ? '' : bit[0].trim(), efter: bit[k + 1].trim(), svar: del.valfri ? alla : [...new Set([x, siffror(x)])] }, del.valfri ? { olika: 'a' } : {})) });
      } else if (del.rattBokstav) {
        // flerval där bilden har alternativen A–D (M3 8b): frågan är delens sista stycke
        const bokst = del.bild ? [...del.bild.beskrivning.matchAll(/(?:^|\. )([A-E]): /g)].map(x => x[1]) : [];
        kolla(bokst.length >= 2 && bokst.includes(del.rattBokstav), `färdighet ${nr}: bilden saknar alternativen eller det rätta ${del.rattBokstav}`);
        const fraga = (del.text.length ? del.text : gemensam.text).pop() || '';
        uppg.push({ typ: 'uppgift', id, slag: 'flerval', rader: [{ text: stil(fraga), alternativ: bokst, svar: bokst.indexOf(del.rattBokstav) }] });
      } else if (del.urval) {
        // flerval med flera rätt (motorns urval): frågan står kvar som text före, de rätta är de med ”(rätt)”
        const alt = del.urval.map(x => x.replace(/ \(rätt\)$/, '')), bl = blanda(alt, (del.text.length ? del.text : gemensam.text).join(' '));
        const ratt = del.urval.filter(x => / \(rätt\)$/.test(x)).map(x => bl.indexOf(x.replace(/ \(rätt\)$/, '')));
        kolla(ratt.length >= 2 && ratt.length < alt.length, `färdighet ${nr}: Alternativ (flera rätt) ska ha minst två ”(rätt)” och minst ett fel`);
        uppg.push({ typ: 'uppgift', id, slag: 'urval', alternativ: bl, svar: ratt.sort((a, b) => a - b) });
      } else if (del.alternativ) {
        // ett flerval med en rad: frågan är det sista stycket, och det står bara i raden
        const ratt = del.alternativ.find(x => / \(rätt\)$/.test(x)), alt = del.alternativ.map(x => x.replace(/ \(rätt\)$/, ''));
        kolla(ratt && del.alternativ.filter(x => / \(rätt\)$/.test(x)).length === 1, `färdighet ${nr}: Alternativ ska ha precis ett ”(rätt)”`);
        // (utan delar står texten i det gemensamma: där tas frågan, och det finns bara en del)
        const fraga = (del.text.length ? del.text : gemensam.text).pop() || '', bl = blanda(alt, fraga);
        kolla(fraga, `färdighet ${nr}: flervalet med en rad saknar frågan före Alternativ`);
        uppg.push({ typ: 'uppgift', id, slag: 'flerval', rader: [{ text: stil(fraga), alternativ: bl, svar: bl.indexOf((ratt || '').replace(/ \(rätt\)$/, '')) }] });
      } else if (/^Alternativ/.test(huvud[1] || '')) {
        uppg.push({ typ: 'uppgift', id, slag: 'flerval', rader: kropp.map(c => {
          const alt = delar(c[1]), bl = blanda(alt, c[0]);
          return { text: stil(c[0]), alternativ: bl, svar: bl.indexOf(alt[0]) }; }) });
      } else if (del.begrepp) {
        // para ihop; står ett begrepp två gånger i facit blir det kolumn-kryss med begreppen som kolumner (motorns
        // matchning godtar inte samma begrepp två gånger, som NP; plugg-uppgifter.js gör likadant, Ö2-5)
        const svar = kropp.map(c => del.begrepp.findIndex(x => lika(x, c[1]))), dubbel = new Set(svar).size < svar.length;
        uppg.push({ typ: 'uppgift', id, slag: dubbel ? 'kryss' : 'matchning', [dubbel ? 'kolumner' : 'alternativ']: del.begrepp,
          rader: kropp.map((c, j) => ({ text: stil(c[0]), svar: svar[j] })) });
      } else if (del.staplad) {
        // staplade val: ett flerval med samma val under varje kort (ser ut som det staplade kolumn-krysset). Motorn delar
        // ett flerval med ett kort på en sida, men ett kolumn-kryss bara med två rader på varje sida, och korten är höga
        // (plugg-uppgifter.js gör likadant: SORTERA, VA 13a och HU 6)
        uppg.push({ typ: 'uppgift', id, slag: 'flerval', rader: kropp.map(c => ({ text: stil(c[0]), alternativ: del.kolumner,
          svar: del.kolumner.findIndex(x => lika(x, c[1])) })) });
      } else if (del.kolumner) {
        uppg.push(Object.assign({ typ: 'uppgift', id, slag: 'kryss', kolumner: del.kolumner },
          { rader: kropp.map(c => ({ text: stil(c[0]), svar: del.kolumner.findIndex(x => lika(x, c[1])) })) }));
      } else kolla(false, `färdighet ${del.namn || nr}: okänd form (inga kolumner, inget begrepp, inga ord)`);
      // uppgiftens tabell (> | … |): motorns slag tabell, före övningen; den första raden är kolumnernas namn
      if (del.datatabell) {
        const r = del.datatabell.filter(x => !/^\|[\s|:-]+\|$/.test(x)).map(x => x.replace(/^\||\|$/g, '').split('|').map(c => stil(c.trim())));
        kolla(r.length > 1 && r.every(x => x.length === r[0].length), `färdighet ${nr}: tabellens rader har olika många celler`);
        uppg.unshift({ typ: 'uppgift', id: `${id}-tabell`, slag: 'tabell', rubriker: r[0], rader: r.slice(1) });
      }
      uppg.filter(u => u.slag !== 'lucktext' && u.slag !== 'tabell').forEach(u => (u.rader || []).forEach((r, k) => kolla(r.svar >= 0, `färdighet ${del.namn || nr}: rad ${k + 1} saknar ett rätt svar som står bland alternativen`)));
      // dela (o.dela): en del per bit, med samma instruktion
      const n = (o.dela[nr] || []).slice().sort((a, b) => a - b);
      let bitar = [{ namn: bokNamn(del.namn), uppg }];
      if (n.length) {
        kolla(!del.namn && uppg.length === 1 && uppg[0].rader, `färdighet ${nr}: bara en uppgift utan delar kan delas`);
        const u = uppg[0], steg = del.rad1 ? 2 : 1, gr = [0, ...n.map(x => x * steg), u.rader.length];
        bitar = gr.slice(0, -1).map((fran, i) => ({ namn: `${bokNr}${String.fromCharCode(97 + i)}`,
          uppg: [Object.assign({}, u, { id: `${o.prefix}-f${nr}${String.fromCharCode(97 + i)}`, rader: u.rader.slice(fran, gr[i + 1]) })] }));
      }
      const gem = dd.egenRam ? gemensam.text.filter(t => /^\*Fördjupning\*$/.test(t)) : gemensam.text;
      // (formelIRubrik: delens egen text är bara en formel – den står i underrubriken i stället)
      const iRubrik = (o.formelIRubrik || []).includes(nr) && del.namn && !del.titel && del.text.length === 1 && /^[A-Za-z₀-₉0-9 +]+→[A-Za-z₀-₉0-9 +]+$/.test(del.text[0]);
      bitar.forEach(b => ut.push({ namn: b.namn, titel: iRubrik ? del.text[0] : del.titel, text: [...gem, ...(iRubrik ? [] : del.text)], gemensam: gem.length, bild: del.bild, uppg: b.uppg }));
    });
    const block = [], bildId = new Set();
    ut.forEach((b, i) => {
      // varje del börjar på en vänstersida, så att den står på ett uppslag (som Plugg-böckernas kryss och flerval).
      // Formelfacket delas aldrig och ryms på en sida: där räcker ny sida, så att 6b står bredvid 6a utan tom sida.
      // (Formelfacken: instruktionen står bara i den första delen, som i källan – med den rymdes ett fack med fem ord
      // inte på samma sida som sin rubrik i 1366×633.)
      const ff = b.uppg.every(u => u.typ === 'formelfack');
      if (i) block.push(ff ? { typ: 'sidbrytning' } : { typ: 'sidbrytning', till: 'vanster' });
      if (b.namn) block.push({ typ: 'underrubrik', text: b.namn + (b.titel ? ' ' + b.titel : '') });
      (ff && i ? b.text.slice(b.gemensam) : b.text).forEach(t => block.push({ typ: 'text', text: stil(t) }));
      if (b.bild) { const bb = bild(o, b.bild.kod, b.bild.beskrivning); if (bildId.has(bb.id)) bb.id += '-' + (b.namn || i); bildId.add(bb.id); block.push(bb); }
      block.push(...b.uppg);
    });
    // (den första på högersidan bredvid innehållsförteckningen, arbetsordern 2026-12-30; de andra på en vänstersida)
    avsnitt.push(Object.assign({ id: `fardighet-${bokNr}`, titel }, bokNr > start ? { till: 'vanster' } : {}, { block }));
  });
  return avsnitt;
}

/* ---------- De NP-liknande frågorna i Plugg-övningsbokens form (pluggbokens Uppgifter, verktyg/bygg-pluggbok.js) ---------- */
// a), b) och c) på rader direkt efter varandra (ett stycke i källan) blir var sitt stycke, som när de står med tomrad
// emellan (NP-liknande M2 4 och 7)
const deluppgifter = md => md.split(/\n\s*\n/).map(st => {
  const r = st.split('\n');
  return r.length > 1 && r.every(x => /^[a-z]\) /.test(x)) ? r.join('\n\n') : st;
}).join('\n\n');
// Para ihop i tre led (M3 NP 4, som NP vt16:3): tabellen | Grundämne | Egenskap | Användning | med raderna
// | 1. … | A. … | a. … | blir listan 1–n och två listor med bokstäver, och facit ”Rätt: 1 C b, 2 D d, …” två facitrader
// (”- Facit:” och ”- Facit användning:”). Plugg bygger då två para ihop efter varandra, en matchning per lista: tre led
// finns inte i motorn (arbetsordern Öva M3: två para ihop efter varandra). Den andra listans små bokstäver skrivs med
// stora här (Plugg läser listor med - A. …) och får tillbaka sina små i blocket (smaEtiketter). Ger uppgifternas nummer.
function treLed(md) {
  const nr = [];
  const ut = md.split(/(?=^## Uppgift \d+ · )/m).map(u => {
    const m = u.match(/^\| [^|\n]+ \| [^|\n]+ \| [^|\n]+ \|\n\|[-| ]+\|\n((?:\| \d+\. [^|\n]+ \| [A-Z]\. [^|\n]+ \| [a-z]\. [^|\n]+ \|\n?)+)/m);
    const f = u.match(/Rätt: ((?:\d+ [A-Z] [a-z](?:, )?)+)\.?$/m);
    if (!m || !f) return u;
    nr.push(+u.match(/^## Uppgift (\d+)/)[1]);
    const rader = m[1].trim().split('\n').map(r => r.split('|').slice(1, -1).map(x => x.trim()));
    const listor = [rader.map(r => r[0]).join('\n'), rader.map(r => `- ${r[1]}`).join('\n'), rader.map(r => `- ${r[2][0].toUpperCase()}${r[2].slice(1)}`).join('\n')].join('\n\n') + '\n';
    const par = f[1].split(', ').map(x => x.split(' '));
    const facit = `- Facit: ${par.map(p => p[0] + p[1]).join(', ')}\n- Facit användning: ${par.map(p => p[0] + p[2].toUpperCase()).join(', ')}`;
    return u.replace(m[0], listor).replace(/^(.*Rätt: (?:\d+ [A-Z] [a-z](?:, )?)+\.?)$/m, `$1\n${facit}`);
  }).join('');
  return { md: ut, nr };
}
// Flerval × 2 (M3 NP 5): två frågor till samma bild A–D, facit ”E: a A och b B.”. Plugg gör b) till en skrivruta; här blir
// uppgiften ett flerval med två rader (bokskalets flerval har en rad per fråga, som NP vt17:3). Källan skrivs om så att
// Plugg bygger a) med facit ”E: A.”, och b) läggs till som rad två efteråt (andraRaden). Ger {nr, text, svar} per uppgift.
function tvaFlerval(md) {
  const extra = [];
  const ut = md.split(/(?=^## Uppgift \d+ · )/m).map(u => {
    const f = u.match(/^- E: a ([A-E]) och b ([A-E])\b.*$/m), b = u.match(/^b\) .+$/m);
    if (!f || !b || !/^a\) /m.test(u)) return u;
    extra.push({ nr: +u.match(/^## Uppgift (\d+)/)[1], text: b[0], svar: f[2].charCodeAt(0) - 65 });
    return u.replace(/\n?^b\) .+$/m, '').replace(f[0], `- E: ${f[1]}.`);
  }).join('');
  return { md: ut, extra };
}
function andraRaden(avsnitt, extra) {
  for (const x of extra) {
    const a = avsnitt.find(y => y.id === `uppgift-${x.nr}`), fv = a ? a.block.filter(b => b.slag === 'flerval') : [];
    kolla(fv.length === 1 && fv[0].rader.length === 1, `NP-liknande ${x.nr}: väntade ett flerval med en rad`);
    if (fv[0]) fv[0].rader.push({ text: stil(x.text), alternativ: fv[0].rader[0].alternativ.slice(), svar: x.svar });
  }
}
// (den andra matchningen i en uppgift med tre led: etiketterna a.–d. som i källan)
function smaEtiketter(avsnitt, nr) {
  for (const n of nr) {
    const a = avsnitt.find(x => x.id === `uppgift-${n}`), m = a ? a.block.filter(b => b.slag === 'matchning') : [];
    kolla(m.length === 2, `NP-liknande ${n}: väntade två para ihop (tre led), fick ${m.length}`);
    if (m[1]) m[1].rader.forEach(r => { r.etikett = r.etikett.toLowerCase(); });
  }
}
function skrivFil(fil, text, utfall) {
  const rel = path.relative(ROT, fil).replace(/\\/g, '/');
  const nu = fs.existsSync(fil) ? fs.readFileSync(fil, 'utf8').replace(/\r\n/g, '\n') : null;
  if (KOLL) { kolla(nu === text, `${rel} stämmer inte med källorna (kör node verktyg/bygg-ova-uppgifter.js)`); return; }
  if (nu !== text) { fs.mkdirSync(path.dirname(fil), { recursive: true }); fs.writeFileSync(fil, text); utfall.push('  skriven: ' + rel); }
}

// AI-mallen i Öva och pluggböckerna: ”högstadiet (åk 7–9)” i stället för Plugg-mallens ”årskurs 9” (Joachim 2026-12-29)
function hogstadiet(avsnitt, namn) {
  const j = JSON.stringify(avsnitt);
  kolla(j.includes('årskurs 9'), `${namn}: AI-mallen säger inte längre ”årskurs 9” (bygg-ova-uppgifter.js byter den)`);
  return JSON.parse(j.split('årskurs 9').join('högstadiet (åk 7–9)'));
}
// delkapitlets info ur dess delkapitel.js
function delkapitelInfo(o) {
  const dkMapp = path.join(ROT, 'kapitel', o.kap, 'delkapitel', o.dk);
  let info = null;
  new Function('Bok', fs.readFileSync(path.join(dkMapp, 'delkapitel.js'), 'utf8'))({ delkapitel: x => { info = x; } });
  return { dkMapp, info, kapNamn: info.smulor.map(x => typeof x === 'string' ? x : x.text).slice(-1)[0] };
}
const levFil = (o, f) => path.join(ROT, 'doc', 'leveranser', o.lev, f);

module.exports = { OVA, lasFardigheter, treLed, tvaFlerval, andraRaden, smaEtiketter, deluppgifter, hogstadiet, delkapitelInfo,
  levFil, skrivFil, stil, fel, kolla, BILDKALLA };

if (require.main === module) {
  const utfall = [];
  for (const o of OVA) {
    const { dkMapp, info, kapNamn } = delkapitelInfo(o);
    o.mapp = path.join(dkMapp, 'ova');
    o.prefix = `kemi-ova-${o.kod}`;
    const ova = info.hjalpmedel && info.hjalpmedel.ova;
    kolla(ova && ova.href === 'ova/index.html', `${o.kap}/${o.dk}: delkapitel.js saknar hjalpmedel.ova = { href: 'ova/index.html' }`);
    kolla(o.ova.length <= MAX_OVA, `${o.dk}: ${o.ova.length} färdigheter i Öva, högst ${MAX_OVA} (regeln 2026-12-30)`);
    (o.lankkort || []).forEach(k => {
      kolla(DELAR.some(d => d.id === k.efter), `${o.dk}: länkkortet ${k.titel} står efter ”${k.efter}”, som inte är en bok i DELAR`);
      kolla(fs.existsSync(path.join(o.mapp, k.href)), `${o.dk}: länkkortet ${k.titel} leder till ${k.href}, som inte finns`);
    });
    const bocker = { fardigheter: lasFardigheter(o, fs.readFileSync(levFil(o, o.fardigheter), 'utf8'), o.ova) };
    fel.push(...pluggFel.splice(0));

    // böckerna
    for (const d of DELAR) {
      const json = JSON.stringify({ avsnitt: bocker[d.kalla] }, null, 1);
      skrivFil(path.join(o.mapp, 'innehall', d.id + '.js'), `/* GENERERAD av verktyg/bygg-ova-uppgifter.js ur doc/leveranser/${o.lev}/${o[d.kalla]} – skriv inte i den här filen för hand.
 * ${d.titel} på Öva-sidan: färdigheterna ${o.ova.join(', ')} i källan, numrerade 1–${o.ova.length} (regeln Öva och Plugg till prov,
 * 2026-12-30). Övningarna ({typ: 'uppgift'}) beskrivs i js/bok-plugg/README.md (Övningar), formelfacket i
 * doc/KOMPONENTER-INNEHALL.md (DEL 4.7). Facit står här (rättningen sker i webbläsaren) men ritas aldrig. */
Bok.niva('repetitionsbok', ${json});
`, utfall);
    }
    // böcker som inte längre står i Öva (bokfrågorna och de NP-liknande, regeln 2026-12-30) tas bort
    for (const gammal of ['bokfragor', 'np-liknande']) {
      const fil = path.join(o.mapp, 'innehall', gammal + '.js');
      if (fs.existsSync(fil)) { if (KOLL) kolla(false, `${path.relative(ROT, fil)} ska inte finnas (kör verktyget)`); else { fs.unlinkSync(fil); utfall.push('  borttagen: ' + path.relative(ROT, fil).replace(/\\/g, '/')); } }
    }
    // delkapitel.js: bara korten, inga nivåer och inga flikar (som Plugg-temasidorna)
    skrivFil(path.join(o.mapp, 'delkapitel.js'), `/* Öva-sidan för ${info.titel} (Kapitel ${ROMERSK[info.nummer] ? info.nummer : '?'} ${kapNamn}). Skriven av verktyg/bygg-ova-uppgifter.js – ändra inte här.
 * Byggd som Plugg-temasidorna: Plugg-motorn (js/bok-plugg/), bara fristående böcker (nivaer: [], flikar: false), korten
 * överst. Fliken Öva på delkapitlets sida visar sidan inbäddad (?embed=1, js/bok-kemi/ova.css). */
// Begreppskorten: en egen sida med flipcard-motorn, först bland korten (js/bok-kemi/ova-lankkort.js)${(o.lankkort || []).map(k =>
  `\n// ${k.titel}: ${k.href}, efter kortet ${DELAR.find(d => d.id === k.efter).titel}`).join('')}
window.OVA_LANKKORT = [{ titel: 'Begreppskort', href: 'begreppskort.html' }${(o.lankkort || []).map(k =>
  `,\n  { titel: ${q(k.titel)}, href: ${q(k.href)}, efter: ${q(`ova-${o.kod}-${k.efter}`)} }`).join('')}];
Bok.delkapitel({
  id: 'kemi-ova-${o.dk}',   // nyckeln för det eleven sparat – byt det aldrig
  amne: 'Kemi',
  smulor: [{ text: 'Kemi', href: '../../../../../index.html' },
           { text: ${q(kapNamn)}, href: '../../../index.html' },
           { text: ${q(`${info.nummer}. ${info.titel}`)}, href: '../index.html' }],
  titel: 'Öva',
  undertitel: ${q(info.titel)},
  overrad: ${q(`Kemi · ${kapNamn} · Öva`)},
  nivaer: [],
  flikar: false,
  // Korten efter Begreppskort: Färdighetsträning och verktyget (regeln Öva och Plugg till prov, 2026-12-30).
  // id:n är nycklarna för det eleven sparat – byt dem aldrig. Adresserna: index.html#repetition-<id>
  repetitionsbocker: [
${DELAR.map(d => `    { id: 'ova-${o.kod}-${d.id}', titel: ${q(d.titel)}, fil: 'innehall/${d.id}.js' }`).join(',\n')}
  ],
  hjalpmedel: {}
});
`, utfall);
    // index.html: mallen, lika för alla Öva-sidor
    skrivFil(path.join(o.mapp, 'index.html'), MALL, utfall);
    // begreppskorten: data/begreppskort.json och begreppskort.html
    const begrepp = lasBegreppskort(fs.readFileSync(levFil(o, o.begreppskort), 'utf8'), o.begreppskort);
    skrivFil(path.join(o.mapp, 'data', 'begreppskort.json'), JSON.stringify({
      titel: info.titel, delkapitel: o.lev, kort_totalt: begrepp.length,
      _kommentar: `Begreppskorten på Öva-sidan för ${info.titel}. Skriven av verktyg/bygg-ova-uppgifter.js ur doc/leveranser/${o.lev}/${o.begreppskort} – ändra inte här.`,
      begreppskort: begrepp, modellkort: [] }, null, 1) + '\n', utfall);
    skrivFil(path.join(o.mapp, 'begreppskort.html'), BEGREPP_MALL(kapNamn, info.nummer, info.titel, o.kod), utfall);
    utfall.push(`${o.kap}/${o.dk}: Begreppskort ${begrepp.length}, Färdighetsträning ${bocker.fardigheter.length} (källans ${o.ova.join(', ')}) → ${path.relative(ROT, o.mapp).replace(/\\/g, '/')}/`);
  }

  console.log(utfall.join('\n'));
  if (fel.length) { console.error('RÖTT\n  ' + fel.join('\n  ')); process.exitCode = 1; }
  else console.log(KOLL ? 'GRÖNT Öva-sidorna stämmer med källorna' : 'Skrivet.');
}
