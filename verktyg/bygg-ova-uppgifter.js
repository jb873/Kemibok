#!/usr/bin/env node
/* bygg-ova-uppgifter.js – Öva-sidan för ett delkapitel (arbetsordern Öva Materia M1, Joachim 2026-12-29): färdighetsträning,
 * bokfrågor och NP-liknande frågor som tre böcker i Plugg-motorn (js/bok-plugg/, Samhällsbokens bokskal), med typerna där:
 * kolumn-kryss, staplad kolumn-kryss, flerval, para ihop, skrivruta och uppgiftsbild, och kemins formelfack
 * (js/bok-kemi/formelfack.js, doc/KOMPONENTER-INNEHALL.md DEL 4.7).
 *
 *   node verktyg/bygg-ova-uppgifter.js          skriver Öva-sidan för varje delkapitel i OVA nedan
 *   node verktyg/bygg-ova-uppgifter.js --koll   skriver inget, säger till om en fil inte stämmer med källorna
 *
 * M1 är mallen för alla delkapitel: ett nytt delkapitel är en post i OVA och tre källor i doc/leveranser/<mapp>/, ingen ny
 * kod. Sidan ligger i kapitel/<kapitel>/delkapitel/<delkapitel>/ova/ och byggs som Plugg-temasidorna (index.html,
 * delkapitel.js, innehall/), så att Plugg-grinden prövar den (verktyg/bok-grind-plugg.js). Fliken Öva på delkapitlets
 * sida visar den inbäddad (?embed=1): hjalpmedel.ova = { href: 'ova/index.html' } i delkapitlets delkapitel.js, för hand.
 * Bilderna ritas av verktyg/bilder-svg-ova.js till ova/bilder/.
 *
 * Begreppskorten (Joachim 2026-12-29, väg B): en egen sida, ova/begreppskort.html, med den befintliga flipcard-motorn
 * (js/flipcards.js, låst till begreppskort som i den tidigare Öva-fliken: js/ova-arbetssatt.js och css/kemi.css avsnitt 8)
 * och delkapitlets flipcards-källa (doc/leveranser/<mapp>/flipcards-…md) som ova/data/begreppskort.json. Plugg-motorns
 * kort öppnar bara böcker, så kortet Begreppskort först på Öva-sidan är en vanlig länk som js/bok-kemi/ova-lankkort.js
 * ställer först bland motorns kort (window.OVA_LANKKORT i ova/delkapitel.js). Ordningen: Begreppskort, Färdighetsträning,
 * Bokfrågor, NP-liknande frågor (Joachim 2026-12-29).
 *
 * Källorna:
 *   Färdighetsträning  läses här (formen nedan, vid lasFardigheter). Ingen AI-återkoppling: allt rättas direkt.
 *   Bokfrågor          görs om till Plugg-övningsbokens form (bokfragorTillPlugg) och byggs med verktyg/plugg-uppgifter.js
 *   NP-liknande        har Plugg-övningsbokens form och byggs med verktyg/plugg-uppgifter.js
 * Skrivrutorna får skrivmodellen och AI-mallen som i Plugg-övningsböckerna, med bedömningen som ribba. Bedömningen och
 * förlagorna i hakparentes visas aldrig för eleven. ”Återkoppling efter svar” i källorna visas inte: Plugg-motorns
 * uppgifter visar rätt eller fel per rad och antalet rätt (som lucktexten i plugg-uppgifter.js). */
'use strict';
const fs = require('fs'), path = require('path');
const ROT = path.resolve(__dirname, '..');
const KOLL = process.argv.includes('--koll');
const { bygg: byggPlugg, fel: pluggFel } = require('./plugg-uppgifter.js');

/* Öva per delkapitel. dela: en uppgift som inte ryms på ett uppslag delas i a och b efter raden n (färdighetens nummer i
 * källan → [n, …]); delarna står som i färdighetsfilen (1a, 1b …).
 * omnumrera: färdighetsfilen hoppar över de färdigheter som görs i ett byggverktyg (M2: 3, 4, 5, 7, 8 och 11 i
 * Atombyggaren), men motorn numrerar avsnitten 1, 2, 3 …: i boken får färdigheterna och deras delar numren i följd
 * (M2: 15a blir 9a).
 * formelIRubrik: [n, …] färdigheter där en del som bara har en reaktionsformel som egen text får formeln i underrubriken
 * (”11a H₂ + O₂ → H₂O”): M3 11a rymdes annars inte på sidan med färdighetens rubrik i Chromebookens fönster (1366×633).
 * lankkort: fler länkkort än Begreppskort (js/bok-kemi/ova-lankkort.js), med efter = bokens id i DELAR: kortet står
 * direkt efter den bokens kort. M2: Atombyggaren (delkapitlets ova.html, verktyg/bygg-ova.js) efter Färdighetsträning,
 * förslag 2026-12-29. */
const OVA = [
  { kap: 'materia', dk: 'materia-energi-forandring', kod: 'm1', lev: 'materia-energi',
    fardigheter: 'Ova-Materia-M1-fardighetstraning-v1.md', bokfragor: 'Ova-Materia-M1-bokfragor-v1.md', np: 'Ova-Materia-M1-NP-liknande-v1.md',
    begreppskort: 'flipcards-materia-energi-v1.md',
    dela: { 2: [4], 4: [2] } },
  { kap: 'materia', dk: 'atomen', kod: 'm2', lev: 'atomen',
    fardigheter: 'Ova-Materia-M2-fardighetstraning-v1.md', bokfragor: 'Ova-Materia-M2-bokfragor-v1.md', np: 'Ova-Materia-M2-NP-liknande-v2.md',
    begreppskort: 'flipcards-atomen-v1.md',
    omnumrera: true,
    lankkort: [{ titel: 'Atombyggaren', href: '../ova.html', efter: 'fardighetstraning' }],
    dela: {} },
  // M3: NP 4 är para ihop i tre led, byggd som två para ihop efter varandra (treLed nedan)
  { kap: 'materia', dk: 'grundamnen-molekyler', kod: 'm3', lev: 'grundamnen-molekyler',
    fardigheter: 'Ova-Materia-M3-fardighetstraning-v1.md', bokfragor: 'Ova-Materia-M3-bokfragor-v1.md', np: 'Ova-Materia-M3-NP-liknande-v1.md',
    begreppskort: 'flipcards-grundamnen-molekyler-v1.md',
    formelIRubrik: [11],
    dela: {} }
];
// De tre böckerna, i den ordning korten står efter Begreppskort (Joachim 2026-12-29; rubrikerna som i källfilerna).
const DELAR = [
  { kalla: 'fardigheter', id: 'fardighetstraning', titel: 'Färdighetsträning' },
  { kalla: 'bokfragor', id: 'bokfragor', titel: 'Bokfrågor' },
  { kalla: 'np', id: 'np-liknande', titel: 'NP-liknande frågor' }
];
const BILDKALLA = 'Bild: Kemiboken';
// Öva-sidans index.html, lika för alla delkapitel (Plugg-temasidornas mall en mapp djupare, utan elevfeedback): det
// inbäddade läget (?embed=1) sätts innan sidan ritas, som i ova.html med byggverktygen
const MALL = `<!DOCTYPE html>
<html lang="sv">
<!-- Öva-sidan för ett delkapitel. Skriven av verktyg/bygg-ova-uppgifter.js – ändra ingenting här. Som Plugg-temasidorna,
     med motorn i js/bok-plugg/ (Samhällsbokens bokskal, js/bok-plugg/KALLA.md), kemins färger (js/bok-kemi/bok-kemi.css)
     och formelfacket (js/bok-kemi/formelfack.js). Allt som skiljer delkapitlen åt är data: delkapitel.js och innehall/. -->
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
  kolla(fs.existsSync(abs), `${o.dk}: bilden ${kod} saknas (${path.relative(ROT, abs)}; verktyg/bilder-svg-ova.js ritar den)`);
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
 *   Ord: a · b / Rätt: före pilen …      formelfacket (”Rätt: före pilen a, b. Efter pilen c, d.”)
 *   | <rad> | Rätt |                     raderna och det rätta svaret (kolumnens, valets eller begreppets namn)
 *   [BILD ÖM1-x: beskrivning]            uppgiftens bild, där den står
 *   Återkoppling efter svar: … / Rättas …   anteckningar, visas inte
 *   Atombyggaren: … / Not till Code: …   anteckningar, visas inte (”Visa raderna utan årtal”: årtalen inom parentes sist
 *                                        i raderna stryks, M2 15b)
 *   [förlaga]                            hakparentes i texten: förlagan, visas inte */
function lasFardigheter(o, md) {
  const avsnitt = [];
  const sektioner = md.replace(/\r\n/g, '\n').split(/^## (?=\d+ )/m).slice(1);
  let forra = 0;
  sektioner.forEach((sek, si) => {
    const rader = sek.split('\n'), m0 = rader[0].match(/^(\d+) (.+?)(?: \(.*\))?$/), nr = +m0[1], bokNr = si + 1;
    kolla(o.omnumrera ? nr > forra : nr === bokNr, `${o.fardigheter}: färdighet ${nr} står som nummer ${bokNr}`);
    forra = nr;
    // delens namn i boken: med omnumrera samma bokstav efter bokens nummer (15a → 9a)
    const bokNamn = n => n && o.omnumrera ? n.replace(/^\d+/, bokNr) : n;
    let utanArtal = false, bildmarkor = null, bildtext = '';
    const titel = m0[2].trim();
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
      if (/\[lucka\]/.test(r)) { d.luckrad = r; continue; }
      if ((m = r.match(/^Rätt: ([A-E])\.$/))) { d.rattBokstav = m[1]; continue; }
      if ((m = r.match(/^Rätt: (.+→.+?)(?: \([^)]*\))?$/))) { d.luckRatt = m[1].trim(); continue; }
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
      const id = `${o.prefix}-f${bokNamn(del.namn) || bokNr}`;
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
      } else if (del.luckrad) {
        // lucktext (M3 10): ”[lucka] + [lucka] → [lucka]” med facit ”Rätt: C + O₂ → CO₂”, en rad per lucka (motorn har ett
        // fält per rad) med texten mellan luckorna efter fältet. Svaren godkänns också med vanliga siffror (O2), som eleven
        // skriver på tangentbordet. Ordbanken står i det gemensamma.
        const bit = del.luckrad.split('[lucka]'), esc = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const mm = (del.luckRatt || '').match(new RegExp('^' + bit.map(x => esc(x.trim())).join('\\s*(.+?)\\s*') + '$'));
        kolla(mm, `färdighet ${nr}: facit ”${del.luckRatt}” passar inte luckorna ”${del.luckrad}”`);
        const svar = mm ? mm.slice(1) : [], siffror = x => x.replace(/[₀-₉]/g, c => String(c.charCodeAt(0) - 0x2080));
        kolla(svar.every(x => (del.ordbank || []).includes(x)), `färdighet ${nr}: ett svar står inte i ordbanken`);
        uppg.push({ typ: 'uppgift', id, slag: 'lucktext', ordbank: del.ordbank || [], rader: svar.map((x, k) => ({
          fore: k ? '' : bit[0].trim(), efter: bit[k + 1].trim(), svar: [...new Set([x, siffror(x)])] })) });
      } else if (del.rattBokstav) {
        // flerval där bilden har alternativen A–D (M3 8b): frågan är delens sista stycke
        const bokst = del.bild ? [...del.bild.beskrivning.matchAll(/(?:^|\. )([A-E]): /g)].map(x => x[1]) : [];
        kolla(bokst.length >= 2 && bokst.includes(del.rattBokstav), `färdighet ${nr}: bilden saknar alternativen eller det rätta ${del.rattBokstav}`);
        const fraga = (del.text.length ? del.text : gemensam.text).pop() || '';
        uppg.push({ typ: 'uppgift', id, slag: 'flerval', rader: [{ text: stil(fraga), alternativ: bokst, svar: bokst.indexOf(del.rattBokstav) }] });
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
      uppg.filter(u => u.slag !== 'lucktext').forEach(u => (u.rader || []).forEach((r, k) => kolla(r.svar >= 0, `färdighet ${del.namn || nr}: rad ${k + 1} saknar ett rätt svar som står bland alternativen`)));
      // dela (o.dela): en del per bit, med samma instruktion
      const n = (o.dela[nr] || []).slice().sort((a, b) => a - b);
      let bitar = [{ namn: bokNamn(del.namn), uppg }];
      if (n.length) {
        kolla(!del.namn && uppg.length === 1 && uppg[0].rader, `färdighet ${nr}: bara en uppgift utan delar kan delas`);
        const u = uppg[0], steg = del.rad1 ? 2 : 1, gr = [0, ...n.map(x => x * steg), u.rader.length];
        bitar = gr.slice(0, -1).map((fran, i) => ({ namn: `${bokNr}${String.fromCharCode(97 + i)}`,
          uppg: [Object.assign({}, u, { id: `${o.prefix}-f${bokNr}${String.fromCharCode(97 + i)}`, rader: u.rader.slice(fran, gr[i + 1]) })] }));
      }
      const gem = dd.egenRam ? gemensam.text.filter(t => /^\*Fördjupning\*$/.test(t)) : gemensam.text;
      // (formelIRubrik: delens egen text är bara en formel – den står i underrubriken i stället)
      const iRubrik = (o.formelIRubrik || []).includes(nr) && del.namn && !del.titel && del.text.length === 1 && /^[A-Za-z₀-₉0-9 +]+→[A-Za-z₀-₉0-9 +]+$/.test(del.text[0]);
      bitar.forEach(b => ut.push({ namn: b.namn, titel: iRubrik ? del.text[0] : del.titel, text: [...gem, ...(iRubrik ? [] : del.text)], gemensam: gem.length, bild: del.bild, uppg: b.uppg }));
    });
    const block = [];
    ut.forEach((b, i) => {
      // varje del börjar på en vänstersida, så att den står på ett uppslag (som Plugg-böckernas kryss och flerval).
      // Formelfacket delas aldrig och ryms på en sida: där räcker ny sida, så att 6b står bredvid 6a utan tom sida.
      // (Formelfacken: instruktionen står bara i den första delen, som i källan – med den rymdes ett fack med fem ord
      // inte på samma sida som sin rubrik i 1366×633.)
      const ff = b.uppg.every(u => u.typ === 'formelfack');
      if (i) block.push(ff ? { typ: 'sidbrytning' } : { typ: 'sidbrytning', till: 'vanster' });
      if (b.namn) block.push({ typ: 'underrubrik', text: b.namn + (b.titel ? ' ' + b.titel : '') });
      (ff && i ? b.text.slice(b.gemensam) : b.text).forEach(t => block.push({ typ: 'text', text: stil(t) }));
      if (b.bild) block.push(bild(o, b.bild.kod, b.bild.beskrivning));
      block.push(...b.uppg);
    });
    avsnitt.push({ id: `fardighet-${bokNr}`, titel, till: 'vanster', block });
  });
  return avsnitt;
}

/* ---------- Bokfrågorna i Plugg-övningsbokens form ----------
 * ”## Fråga n · titel” blir ”## Uppgift n · titel”; översiktens Typ står i fjärde kolumnen (skrivruta → förklara, Plugg-
 * skrivmodellens avsnitt Förklara); förlagan i hakparentes tas bort; elevernas repliker (”A: ”…”” på var sin rad) blir ett
 * citat med ett stycke per replik, som pratbubblorna i Plugg; en bild över flera rader blir en rad; a) och b) blir var sitt
 * stycke. En fråga med Typ ”kolumn-kryss X/Y” byggs här (påståendena ur tabellen | Påstående | Rätt |). */
const BOKTYP = { 'skrivruta': 'förklara', 'skrivruta med bild': 'förklara med bild' };
// a), b) och c) på rader direkt efter varandra (ett stycke i källan) blir var sitt stycke, som när de står med tomrad
// emellan (bokfrågorna; NP-liknande M2 4 och 7)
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
function bokfragorTillPlugg(md) {
  md = md.replace(/\r\n/g, '\n');
  // översikten utan Typ (M2: | Nr | Innehåll | Nivåer | Text |, alla skrivrutor): typen sätts in, med bild om frågan har en
  if (/^\| Nr \| Innehåll \| Nivåer \|/m.test(md))
    md = md.replace(/^\| (\d+) \| ([^|]+) \|(.*)$/gm, (x, nr, inn, rest) => {
      const fr = (md.split(new RegExp(`^## Fråga ${nr} · `, 'm'))[1] || '').split(/^## /m)[0];
      return `| ${nr} | ${inn.trim()} | ${/\[BILD /.test(fr) ? 'skrivruta med bild' : 'skrivruta'} |${rest}`;
    });
  const kryss = {};
  md = md.replace(/^\| (\d+) \| ([^|]+) \| ([^|]+) \|(.*)$/gm, (x, nr, inn, typ, rest) => {
    typ = typ.trim();
    const k = typ.match(/^kolumn-kryss (.+)$/);
    if (k) { kryss[nr] = k[1].split('/').map(s => s.trim()); return `| ${nr} | ${inn.trim()} | - | förklara |${rest}`; }
    kolla(BOKTYP[typ], `bokfrågorna: fråga ${nr} har typen ”${typ}”, som verktyget inte känner`);
    return `| ${nr} | ${inn.trim()} | - | ${BOKTYP[typ] || typ} |${rest}`;
  });
  md = md.replace(/^## Fråga (\d+) · /gm, '## Uppgift $1 · ');
  // (bilden: en rad, och beskrivningen utan förlagan och ritanvisningen – den blir bildens alt-text)
  md = md.replace(/\[BILD ([^\]]*)\]/g, (x, b) => '[BILD ' + b.split('\n').map(s => s.trim()).filter(Boolean).join('; ').replace(/:; /, ': ')
    .replace(/ i [A-ZÅÄÖ]{2}:s stil/g, '').replace(/, inga kemiska tecken/g, '') + ']');
  md = md.replace(/ ?\[(?!BILD )[^\]\n]*\]/g, '');                                   // förlagan i hakparentes
  // (replikerna kan stå mitt i ett stycke, fråga 8: texten före och efter blir egna stycken)
  const replik = x => /^[A-Z]: ”/.test(x);
  md = md.split(/\n\s*\n/).map(st => {
    const r = st.split('\n');
    if (r.filter(replik).length > 1) {
      const i = r.findIndex(replik), j = r.length - r.slice().reverse().findIndex(replik);
      if (r.slice(i, j).every(replik)) return [r.slice(0, i).join('\n'), r.slice(i, j).map(x => '> ' + x).join('\n>\n'), r.slice(j).join('\n')].filter(Boolean).join('\n\n');
    }
    return st;
  }).join('\n\n');
  md = deluppgifter(md);
  // kolumn-kryss: frågan byggs här, Plugg-verktyget får en platshållare
  const tabeller = {};
  for (const nr of Object.keys(kryss)) {
    const re = new RegExp(`(## Uppgift ${nr} · [^\\n]*\\n)([\\s\\S]*?)(\\n\\*\\*Bedömning\\*\\*[\\s\\S]*?)(?=\\n---|\\n## |$)`);
    md = md.replace(re, (x, rubrik, kropp, bed) => {
      const rad = kropp.split('\n').filter(r => /^\|/.test(r) && !/^\|[\s|:-]+\|$/.test(r)).map(r => r.replace(/^\||\|$/g, '').split('|').map(c => c.trim()));
      tabeller[nr] = { text: kropp.split('\n').filter(r => r.trim() && !/^\|/.test(r)).map(r => r.trim()), rader: rad.slice(1) };
      return `${rubrik}\nPlatshållare.\n\n**Bedömning**\n- E: platshållare.\n`;
    });
  }
  return { md, kryss, tabeller };
}

function skrivFil(fil, text, utfall) {
  const rel = path.relative(ROT, fil).replace(/\\/g, '/');
  const nu = fs.existsSync(fil) ? fs.readFileSync(fil, 'utf8').replace(/\r\n/g, '\n') : null;
  if (KOLL) { kolla(nu === text, `${rel} stämmer inte med källorna (kör node verktyg/bygg-ova-uppgifter.js)`); return; }
  if (nu !== text) { fs.mkdirSync(path.dirname(fil), { recursive: true }); fs.writeFileSync(fil, text); utfall.push('  skriven: ' + rel); }
}

const utfall = [];
for (const o of OVA) {
  const dkMapp = path.join(ROT, 'kapitel', o.kap, 'delkapitel', o.dk);
  o.mapp = path.join(dkMapp, 'ova');
  o.prefix = `kemi-ova-${o.kod}`;
  let info = null;
  new Function('Bok', fs.readFileSync(path.join(dkMapp, 'delkapitel.js'), 'utf8'))({ delkapitel: x => { info = x; } });
  const ova = info.hjalpmedel && info.hjalpmedel.ova;
  kolla(ova && ova.href === 'ova/index.html', `${o.kap}/${o.dk}: delkapitel.js saknar hjalpmedel.ova = { href: 'ova/index.html' }`);
  const kapNamn = info.smulor.map(x => typeof x === 'string' ? x : x.text).slice(-1)[0];
  const lev = f => path.join(ROT, 'doc', 'leveranser', o.lev, f);
  const t = { mapp: 'ova-' + o.kod, dir: o.mapp };

  // AI-mallen i Öva: ”högstadiet (åk 7–9)” i stället för Plugg-mallens ”årskurs 9” (Joachim 2026-12-29; bara i Öva)
  const hogstadiet = avsnitt => {
    const j = JSON.stringify(avsnitt);
    kolla(j.includes('årskurs 9'), `${o.dk}: AI-mallen säger inte längre ”årskurs 9” (bygg-ova-uppgifter.js byter den)`);
    return JSON.parse(j.split('årskurs 9').join('högstadiet (åk 7–9)'));
  };
  (o.lankkort || []).forEach(k => {
    kolla(DELAR.some(d => d.id === k.efter), `${o.dk}: länkkortet ${k.titel} står efter ”${k.efter}”, som inte är en bok i DELAR`);
    kolla(fs.existsSync(path.join(o.mapp, k.href)), `${o.dk}: länkkortet ${k.titel} leder till ${k.href}, som inte finns`);
  });
  const bocker = {};
  // färdighetsträningen
  bocker.fardigheter = lasFardigheter(o, fs.readFileSync(lev(o.fardigheter), 'utf8'));
  // bokfrågorna
  {
    const b = bokfragorTillPlugg(fs.readFileSync(lev(o.bokfragor), 'utf8'));
    const r = byggPlugg(t, { md: b.md, kalla: lev(o.bokfragor), prefix: `${o.prefix}-bok` });
    for (const [nr, kol] of Object.entries(b.kryss)) {
      const a = r.avsnitt.find(x => x.id === `uppgift-${nr}`), tb = b.tabeller[nr];
      kolla(a && tb && tb.rader.length, `bokfrågorna: fråga ${nr} (kolumn-kryss) saknar påståenden`);
      if (!a || !tb) continue;
      a.block = [...tb.text.map(x => ({ typ: 'text', text: stil(x) })), { typ: 'uppgift', id: `${o.prefix}-bok-u${nr}`, slag: 'kryss', kolumner: kol,
        rader: tb.rader.map((c, k) => { const s = kol.findIndex(x => lika(x, c[1])); kolla(s >= 0, `bokfrågorna: fråga ${nr} rad ${k + 1}: ”${c[1]}” är ingen kolumn`); return { text: stil(c[0]), svar: s }; }) }];
      a.till = 'vanster';
    }
    r.saknadeBilder.forEach(x => kolla(false, `bokfrågorna: bilden ${x} saknas`));
    bocker.bokfragor = hogstadiet(r.avsnitt);
  }
  // NP-liknande frågorna (np: null – källan saknas än – ger ingen bok)
  if (o.np) {
    const tl = treLed(fs.readFileSync(lev(o.np), 'utf8').replace(/\r\n/g, '\n')), tf = tvaFlerval(tl.md);
    const r = byggPlugg(t, { md: deluppgifter(tf.md), kalla: lev(o.np), prefix: `${o.prefix}-np` });
    r.saknadeBilder.forEach(x => kolla(false, `NP-liknande: bilden ${x} saknas`));
    smaEtiketter(r.avsnitt, tl.nr);
    andraRaden(r.avsnitt, tf.extra);
    bocker.np = hogstadiet(r.avsnitt);
  }
  fel.push(...pluggFel.splice(0));

  // böckerna
  const delarna = DELAR.filter(d => o[d.kalla]);
  for (const d of delarna) {
    const json = JSON.stringify({ avsnitt: bocker[d.kalla] }, null, 1);
    skrivFil(path.join(o.mapp, 'innehall', d.id + '.js'), `/* GENERERAD av verktyg/bygg-ova-uppgifter.js ur doc/leveranser/${o.lev}/${o[d.kalla]} – skriv inte i den här filen för hand.
 * ${d.titel} på Öva-sidan: övningarna ({typ: 'uppgift'}) beskrivs i js/bok-plugg/README.md (Övningar), formelfacket i
 * doc/KOMPONENTER-INNEHALL.md (DEL 4.7). Facit står här (rättningen sker i webbläsaren) men ritas aldrig. Bedömningen står
 * bara i prompterna. */
Bok.niva('repetitionsbok', ${json});
`, utfall);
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
  // Korten efter Begreppskort (Joachim 2026-12-29). id:n är nycklarna för det eleven sparat – byt dem aldrig.
  // Adresserna: index.html#repetition-<id>
  repetitionsbocker: [
${delarna.map(d => `    { id: 'ova-${o.kod}-${d.id}', titel: ${q(d.titel)}, fil: 'innehall/${d.id}.js' }`).join(',\n')}
  ],
  hjalpmedel: {}
});
`, utfall);
  // index.html: mallen, lika för alla Öva-sidor
  skrivFil(path.join(o.mapp, 'index.html'), MALL, utfall);
  // begreppskorten: data/begreppskort.json och begreppskort.html
  const begrepp = lasBegreppskort(fs.readFileSync(lev(o.begreppskort), 'utf8'), o.begreppskort);
  skrivFil(path.join(o.mapp, 'data', 'begreppskort.json'), JSON.stringify({
    titel: info.titel, delkapitel: o.lev, kort_totalt: begrepp.length,
    _kommentar: `Begreppskorten på Öva-sidan för ${info.titel}. Skriven av verktyg/bygg-ova-uppgifter.js ur doc/leveranser/${o.lev}/${o.begreppskort} – ändra inte här.`,
    begreppskort: begrepp, modellkort: [] }, null, 1) + '\n', utfall);
  skrivFil(path.join(o.mapp, 'begreppskort.html'), BEGREPP_MALL(kapNamn, info.nummer, info.titel, o.kod), utfall);
  const antal = [`Begreppskort ${begrepp.length}`, ...delarna.map(d => `${d.titel} ${bocker[d.kalla].length}`)].join(', ');
  utfall.push(`${o.kap}/${o.dk}: ${antal} → ${path.relative(ROT, o.mapp).replace(/\\/g, '/')}/`);
}

console.log(utfall.join('\n'));
if (fel.length) { console.error('RÖTT\n  ' + fel.join('\n  ')); process.exitCode = 1; }
else console.log(KOLL ? 'GRÖNT Öva-sidorna stämmer med källorna' : 'Skrivet.');
