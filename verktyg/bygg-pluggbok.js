#!/usr/bin/env node
/* bygg-pluggbok.js – Plugg till prov sist i ett kapitel och dess pluggböcker (regeln Öva och Plugg till prov, Joachim
 * 2026-12-30, doc/KOMPONENTER-INNEHALL.md; arbetsordern Öva och Plugg till prov Materia).
 *
 *   node verktyg/bygg-pluggbok.js          skriver sidan Plugg till prov och varje pluggbok i PLUGGBOCKER
 *   node verktyg/bygg-pluggbok.js --koll   skriver inget, säger till om en fil inte stämmer med källorna
 *
 * Sidan Plugg till prov (kapitel/<kapitel>/plugg-till-prov/index.html) är en kapitelsida med ett kort per pluggbok i
 * ordning I, II, III (kapitel-kort, som kapitel/plugg/<kapitel>/index.html). En pluggbok som inte är skriven än är ett
 * dimmat kort med ”Kommer senare.” (som Syror och baser i kapitel/plugg/index.html).
 *
 * En pluggbok (kapitel/<kapitel>/plugg-till-prov/<mapp>/) byggs som en temasida i Plugg inför slutprov
 * (verktyg/plugg-temasidor.js): Plugg-motorn (js/bok-plugg/), bara fristående böcker, korten överst och inledningen
 * (beskrivning, centralt innehåll, kärnbegrepp) under dem. Korten, i regelns ordning:
 *   Läsa               sammanfattningen, ur doc/leveranser/plugg/ med verktyg/plugg-lasbok.js (omvandla); titeln i boken
 *                      är pluggbokens namn, utan nummer
 *   Podd               en tom bok: motorn visar kortet dimmat (”kommer”), som Poddar i Samhällsbokens Inför slutprovet
 *   Uppgifter          urvalet av NP-liknande frågor (doc/leveranser/plugg/Pluggbok-…-urval-…md), ordagrant ur Öva-
 *                      filernas NP-liknande frågor, numrerade 1, 2, 3 …; en hänvisning ”uppgift n” till en annan fråga i
 *                      samma källa får den nya numret (M3 7: ”formeln från uppgift 6” blir ”uppgift 14”). Byggs med
 *                      verktyg/plugg-uppgifter.js, formade som i Öva (treLed, tvaFlerval i verktyg/bygg-ova-uppgifter.js)
 *   Färdighetsträning  resten av delkapitlens färdigheter (de som inte står i Öva), numrerade om i följd, med
 *                      lasFardigheter i verktyg/bygg-ova-uppgifter.js
 * index.html är temasidornas (samma mall). Bilderna (färdigheterna och de NP-liknande) ligger i pluggbokens bilder/ och ritas av verktyg/bilder-svg-ova.js.
 * Uppgifternas id: kemi-ptp-<kort>-u<n> och kemi-ptp-<kort>-<delkapitel>-f<källans nummer>. */
'use strict';
const fs = require('fs'), path = require('path');
const ROT = path.resolve(__dirname, '..');
const KOLL = process.argv.includes('--koll');
const O = require('./bygg-ova-uppgifter.js');
const { omvandla, skriv: lasbokText, fel: lasFel } = require('./plugg-lasbok.js');
const { bygg: byggPlugg, fel: pluggFel } = require('./plugg-uppgifter.js');
const LEV = path.join(ROT, 'doc', 'leveranser', 'plugg');
const { fel, kolla } = O;

/* Kapitlen med Plugg till prov. pluggbocker i ordning I, II, III; en pluggbok utan kalla är ”Kommer senare”.
 * np: delkapitlets NP-liknande frågor (källan i doc/leveranser/<Öva-postens lev>/); urvalets ”M1 uppgift 3” är M1:s.
 * fardigheter: källans nummer på färdigheterna i pluggboken (resten efter Öva), per delkapitel (Öva-postens kod). */
const KAPITEL = [
  { kap: 'materia', namn: 'Materia', pluggbocker: [
    { mapp: 'materia-atomen-och-grundamnen', kort: 'materia-1', titel: 'Materia, atomen och grundämnen',
      beskrivning: 'Delkapitel 1–3: Materia, energi och förändring, Atomen, Grundämnen, molekyler och kemiska föreningar',
      lasa: 'Plugg-Materia-1A-Materia-atomen-och-grundamnen-v1.md', temasidor: 'Pluggbok-Materia-temasidor-v1.md',
      urval: 'Pluggbok-Materia-1-urval-NP-liknande-v1.md',
      np: { m1: 'Ova-Materia-M1-NP-liknande-v1.md', m2: 'Ova-Materia-M2-NP-liknande-v2.md', m3: 'Ova-Materia-M3-NP-liknande-v1.md' },
      fardigheter: { m1: [3, 4, 5, 8, 10], m2: [2, 6, 14, 15, 16, 17], m3: [2, 3, 6, 7, 8, 10, 12, 13, 14, 15, 16, 17] } },
    // II: bara Läsa än (1B), som tema I i Plugg inför slutprov läser härifrån; kortet är dimmat tills pluggboken är klar
    { mapp: 'periodiska-systemet-joner-och-bindningar', kommer: true, titel: 'Periodiska systemet, joner och bindningar',
      beskrivning: 'Delkapitel 4–5. Kommer senare.', lasa: 'Plugg-Materia-1B-Periodiska-systemet-joner-och-bindningar-v1.md' },
    { titel: 'Ämnens egenskaper, blandningar och separation', beskrivning: 'Delkapitel 6–8. Kommer senare.' }
  ] }
];

const q = s => "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
const ROMERSK = ['', 'I', 'II', 'III', 'IV', 'V'];
const utfall = [];
const skriv = (fil, text) => O.skrivFil(fil, text, utfall);
const rel = f => path.relative(ROT, f).replace(/\\/g, '/');

// ---------- Inledningen (som verktyg/plugg-temasidor.js): ## Pluggbok · <titel>, ### 1.–3., punkter ----------
function lasInledning(fil, titel) {
  const md = fs.readFileSync(path.join(LEV, fil), 'utf8').replace(/\r\n/g, '\n');
  const bit = md.split(/^## Pluggbok · /m).slice(1).find(b => b.split('\n')[0].trim() === titel);
  kolla(bit, `${fil}: inget ”## Pluggbok · ${titel}”`);
  const delar = [];
  for (const r of (bit || '').split('\n').slice(1)) {
    let m;
    if (!r.trim() || r.trim() === '---') continue;
    if ((m = /^### (\d\. .+)$/.exec(r))) { delar.push({ rubrik: m[1].trim(), punkter: [] }); continue; }
    if ((m = /^- (.+)$/.exec(r)) && delar.length) { delar[delar.length - 1].punkter.push(m[1].trim()); continue; }
    kolla(false, `${fil}: okänd rad under ${titel}: ”${r}”`);
  }
  kolla(delar.map(d => d.rubrik.split('.')[0]).join() === '1,2,3', `${fil}: ${titel} ska ha delarna 1, 2 och 3`);
  return delar;
}

// ---------- Uppgifter: urvalet av NP-liknande frågor ----------
function byggUppgifter(pb, dir) {
  const urvalMd = fs.readFileSync(path.join(LEV, pb.urval), 'utf8').replace(/\r\n/g, '\n');
  const urval = [...urvalMd.matchAll(/^\| (\d+) \| M(\d) uppgift (\d+) \|/gm)].map(m => ({ ny: +m[1], kod: 'm' + m[2], nr: +m[3] }));
  kolla(urval.length && urval.every((u, k) => u.ny === k + 1), `${pb.urval}: urvalet är inte numrerat 1, 2, 3 …`);
  const nytt = {};                                                     // kod → källans nummer → nya numret
  urval.forEach(u => { (nytt[u.kod] = nytt[u.kod] || {})[u.nr] = u.ny; });
  const kallor = {}, treLedNr = [], extra = [];
  for (const kod of Object.keys(nytt)) {
    const o = O.OVA.find(x => x.kod === kod);
    kolla(o && pb.np[kod], `${pb.urval}: ingen källa för ${kod.toUpperCase()}`);
    if (!o || !pb.np[kod]) continue;
    const raw = fs.readFileSync(O.levFil(o, pb.np[kod]), 'utf8').replace(/\r\n/g, '\n');
    const tl = O.treLed(raw), tf = O.tvaFlerval(tl.md), md = O.deluppgifter(tf.md);
    const typer = {}, sek = {};
    for (const r of md.split('\n')) { const m = r.match(/^\| (\d+) \| ([^|]+) \| ([^|]+) \| ([^|]+) \|/); if (m) typer[+m[1]] = m.slice(2, 5).map(x => x.trim()); }
    for (const s of md.split(/(?=^## Uppgift \d+ · )/m).slice(1)) sek[+s.match(/^## Uppgift (\d+)/)[1]] = s.split(/\n---\s*(?:\n|$)/)[0].trimEnd();
    tl.nr.forEach(n => { if (nytt[kod][n]) treLedNr.push(nytt[kod][n]); });
    tf.extra.forEach(x => { if (nytt[kod][x.nr]) extra.push(Object.assign({}, x, { nr: nytt[kod][x.nr] })); });
    kallor[kod] = { typer, sek, fil: pb.np[kod] };
  }
  const rader = [], delar = [];
  for (const u of urval) {
    const k = kallor[u.kod], s = k && k.sek[u.nr], t = k && k.typer[u.nr];
    kolla(s && t, `${pb.urval}: ${u.kod.toUpperCase()} uppgift ${u.nr} finns inte i källan`);
    if (!s || !t) continue;
    rader.push(`| ${u.ny} | ${t[0]} | ${t[1]} | ${t[2]} |`);
    // rubriken får det nya numret; en hänvisning till en annan uppgift i samma källa likaså (den måste vara med i urvalet)
    const kropp = s.replace(/^## Uppgift \d+ · /, `## Uppgift ${u.ny} · `).replace(/\b(uppgift) (\d+)\b/g, (x, ord, n) => {
      kolla(nytt[u.kod][+n], `${k.fil} uppgift ${u.nr} hänvisar till uppgift ${n}, som inte är med i urvalet`);
      return `${ord} ${nytt[u.kod][+n] || n}`;
    });
    delar.push(kropp);
  }
  const md = `## Översikt\n\n| Nr | Text | Innehåll | Typ |\n|---|---|---|---|\n${rader.join('\n')}\n\n---\n\n${delar.join('\n\n---\n\n')}\n`;
  const r = byggPlugg({ mapp: 'ptp-' + pb.kort, dir }, { md, kalla: path.join(LEV, pb.urval), prefix: `kemi-ptp-${pb.kort}` });
  r.saknadeBilder.forEach(x => kolla(false, `${pb.urval}: bilden ${x} saknas i ${rel(dir)}/bilder/ (verktyg/bilder-svg-ova.js)`));
  O.smaEtiketter(r.avsnitt, treLedNr);
  O.andraRaden(r.avsnitt, extra);
  return { avsnitt: O.hogstadiet(r.avsnitt, pb.urval), urval };
}

// ---------- Färdighetsträning: resten av färdigheterna, numrerade om i följd ----------
function byggFardigheter(pb, dir) {
  const alla = [];
  for (const [kod, urval] of Object.entries(pb.fardigheter)) {
    const ova = O.OVA.find(x => x.kod === kod);
    kolla(ova, `${pb.titel}: ingen Öva-post med koden ${kod}`);
    if (!ova) continue;
    kolla(urval.every(n => !ova.ova.includes(n)), `${pb.titel}: ${kod.toUpperCase()} har en färdighet både i Öva och i pluggboken`);
    const o = Object.assign({}, ova, { mapp: dir, prefix: `kemi-ptp-${pb.kort}-${kod}` });
    alla.push(...O.lasFardigheter(o, fs.readFileSync(O.levFil(ova, ova.fardigheter), 'utf8'), urval, alla.length + 1));
  }
  // den första på högersidan bredvid innehållsförteckningen, de andra på en vänstersida (som i Öva)
  return alla.map((a, i) => Object.assign({ id: a.id, titel: a.titel }, i ? { till: 'vanster' } : {}, { block: a.block }));
}

const bokFil = (kalla, text, data) => `/* GENERERAD av verktyg/bygg-pluggbok.js ur ${kalla} – skriv inte i den här filen för hand.
 * ${text} Övningarna ({typ: 'uppgift'}) beskrivs i js/bok-plugg/README.md (Övningar). Facit står här (rättningen sker i
 * webbläsaren) men ritas aldrig. Bedömningen står bara i prompterna. */
Bok.niva('repetitionsbok', ${JSON.stringify(data, null, 1)});
`;

// index.html: temasidornas, ordagrant (verktyg/plugg-temasidor.js skriver den): samma motor och samma mall, så att Plugg-grinden
// prövar pluggböckerna mot samma mall som temasidorna. (Ingen uppgift i pluggböckerna är ett formelfack.)
const MALL = path.join(ROT, 'kapitel', 'plugg', 'materia', 'materia-1', 'index.html');   // (byte för byte, som grinden jämför)

// Läsa (också för en pluggbok som inte är klar: tema I i Plugg inför slutprov läser 1B ur pluggbok II)
function lasbok(k, pb) {
  const dir = path.join(ROT, 'kapitel', k.kap, 'plugg-till-prov', pb.mapp);
  const lasa = omvandla(fs.readFileSync(path.join(LEV, pb.lasa), 'utf8'), pb.lasa);
  skriv(path.join(dir, 'innehall', 'lasa.js'), lasbokText(lasa, 'doc/leveranser/plugg/' + pb.lasa));
  if (pb.kommer) utfall.push(`${k.kap}/plugg-till-prov/${pb.mapp}: bara Läsa ${lasa.length} avsnitt (pluggboken kommer senare)`);
  return lasa;
}

function pluggbok(k, pb, nr) {
  const dir = path.join(ROT, 'kapitel', k.kap, 'plugg-till-prov', pb.mapp);
  const lasa = lasbok(k, pb);
  // Podd: en tom bok (kortet dimmat)
  skriv(path.join(dir, 'innehall', 'podd.js'), `/* Podd – kommer senare (regeln Öva och Plugg till prov, 2026-12-30). En tom bok: motorn visar kortet dimmat
 * ("kommer"), som Poddar i Samhällsbokens Inför slutprovet. Skriven av verktyg/bygg-pluggbok.js. */
Bok.niva('repetitionsbok', { avsnitt: [] });
`);
  // Uppgifter och Färdighetsträning
  const upp = byggUppgifter(pb, dir);
  skriv(path.join(dir, 'innehall', 'uppgifter.js'), bokFil(`doc/leveranser/plugg/${pb.urval}`,
    `Uppgifter i pluggboken ${pb.titel}: ${upp.urval.length} NP-liknande frågor ur ${Object.values(pb.np).join(', ')}, numrerade om.`, { avsnitt: upp.avsnitt }));
  const far = byggFardigheter(pb, dir);
  skriv(path.join(dir, 'innehall', 'fardighetstraning.js'), bokFil(Object.keys(pb.fardigheter).map(kod => O.OVA.find(x => x.kod === kod).fardigheter).join(', '),
    `Färdighetsträning i pluggboken ${pb.titel}: färdigheterna som inte står i Öva (${Object.entries(pb.fardigheter).map(([kod, u]) => `${kod.toUpperCase()} ${u.join(', ')}`).join('; ')}), numrerade 1–${far.length}.`, { avsnitt: far }));
  // delkapitel.js
  const inl = lasInledning(pb.temasidor, pb.titel);
  skriv(path.join(dir, 'delkapitel.js'), `/* Plugg till prov, ${k.namn}, pluggbok ${ROMERSK[nr]}: ${pb.titel}. Skriven av verktyg/bygg-pluggbok.js – ändra inte här:
 * ändra källorna (doc/leveranser/plugg/) eller verktyget och kör det igen.
 * Byggd som temasidorna i Plugg inför slutprov (regeln Öva och Plugg till prov, 2026-12-30): bara fristående böcker
 * (nivaer: [], flikar: false), korten överst och inledningen under dem. Motorn är js/bok-plugg/. */
Bok.delkapitel({
  id: 'kemi-plugg-till-prov-${pb.mapp}',   // nyckeln för det eleven sparat – byt det aldrig
  amne: 'Kemi',
  smulor: [{ text: 'Kemi', href: '../../../../index.html' },
           { text: ${q(k.namn)}, href: '../../index.html' },
           { text: 'Plugg till prov', href: '../index.html' }],
  nummer: ${nr},   // pluggbokens plats på sidan Plugg till prov (I, II, III); namnet har inget nummer
  titel: ${q(pb.titel)},
  undertitel: null,
  overrad: ${q(`Kemi · ${k.namn} · Plugg till prov`)},
  nivaer: [],
  flikar: false,

  // INLEDNING – ur doc/leveranser/plugg/${pb.temasidor}, ordagrant. Motorn ritar den direkt efter korten.
  inledning: {
    delar: [
${inl.map(d => `      { rubrik: ${q(d.rubrik)}, block: [\n        { typ: 'lista', punkter: [\n${d.punkter.map(p => '          ' + q(p)).join(',\n')}\n        ] }\n      ] }`).join(',\n')}
    ]
  },
  // /INLEDNING

  // Korten: Läsa (titeln i boken är pluggbokens namn), Podd (dimmad tills podden finns), Uppgifter och Färdighetsträning.
  // id:n är nycklarna för det eleven sparat – byt dem aldrig. Adresserna: index.html#repetition-<id>
  repetitionsbocker: [
    { id: 'lasa-${pb.kort}', titel: 'Läsa', boktitel: ${q(pb.titel)}, fil: 'innehall/lasa.js' },
    { id: 'podd-${pb.kort}', titel: 'Podd', fil: 'innehall/podd.js' },
    { id: 'uppgifter-${pb.kort}', titel: 'Uppgifter', fil: 'innehall/uppgifter.js' },
    { id: 'fardighetstraning-${pb.kort}', titel: 'Färdighetsträning', fil: 'innehall/fardighetstraning.js' }
  ],

  hjalpmedel: {}
});
`);
  const ix = path.join(dir, 'index.html'), mall = fs.readFileSync(MALL);
  if (KOLL) kolla(fs.existsSync(ix) && Buffer.compare(fs.readFileSync(ix), mall) === 0, `${rel(ix)} är inte temasidornas mall (kör node verktyg/bygg-pluggbok.js)`);
  else if (!fs.existsSync(ix) || Buffer.compare(fs.readFileSync(ix), mall) !== 0) { fs.writeFileSync(ix, mall); utfall.push('  skriven: ' + rel(ix)); }
  utfall.push(`${k.kap}/plugg-till-prov/${pb.mapp}: Läsa ${lasa.length} avsnitt, Uppgifter ${upp.avsnitt.length}, Färdighetsträning ${far.length}`);
}

// ---------- Sidan Plugg till prov: en kapitelsida med pluggböckerna ----------
function kapitelsida(k) {
  const kort = k.pluggbocker.map((pb, i) => {
    const inne = `
          <span class="romersk">${ROMERSK[i + 1]}</span>
          <span class="kap-text">
            <span class="kap-titel">${pb.titel}</span>
            <p class="kap-beskrivning">${pb.beskrivning}</p>
          </span>
          <span class="pil" aria-hidden="true">→</span>`;
    return pb.mapp && !pb.kommer
      ? `      <li>\n        <a class="kapitel-kort kap-${i + 1}" href="${pb.mapp}/index.html">${inne}\n        </a>\n      </li>`
      : `      <li>\n        <span class="kapitel-kort kap-${i + 1} dimmad">${inne.replace(/\n *<span class="pil"[^\n]*/, '')}\n        </span>\n      </li>`;   // (utan pil: Joachim 2026-12-30)
  }).join('\n\n');
  skriv(path.join(ROT, 'kapitel', k.kap, 'plugg-till-prov', 'index.html'), `<!DOCTYPE html>
<html lang="sv">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Plugg till prov – ${k.namn} – Kemi</title>
  <link rel="stylesheet" href="../../../css/geografi.css">
  <link rel="stylesheet" href="../../../css/kemi.css">
  <link rel="stylesheet" href="../../../css/kapitelstart.css">
  <link rel="stylesheet" href="../../../css/fonts.css">
</head>
<body>
  <header class="hero-banner">
    <div class="hero-inner">
      <nav class="brodsmulor" aria-label="Brödsmulor">
        <a href="../../../index.html">Kemi</a>
        <span class="skiljare" aria-hidden="true">›</span>
        <a href="../index.html">${k.namn}</a>
        <span class="skiljare" aria-hidden="true">›</span>
        <span class="aktuell" aria-current="page">Plugg till prov</span>
      </nav>
      <span class="avsnitt-label">${k.namn}</span>
      <h1>Plugg till prov</h1>
    </div>
  </header>

  <main class="sida">

    <!-- Plugg till prov sist i kapitlet (regeln Öva och Plugg till prov, 2026-12-30): en pluggbok per kort, i ordning I, II,
         III. Skriven av verktyg/bygg-pluggbok.js – ändra inte här. En pluggbok som inte är skriven än är dimmad. -->
    <ul class="innehallsforteckning">

${kort}

    </ul>

    <div class="footnote">Kemi · ${k.namn} · Plugg till prov</div>

  </main>
  <script src="../../../js/elevfeedback.js" defer></script>
</body>
</html>
`);
}

for (const k of KAPITEL) {
  kapitelsida(k);
  k.pluggbocker.forEach((pb, i) => { if (pb.mapp && !pb.kommer) pluggbok(k, pb, i + 1); else if (pb.lasa) lasbok(k, pb); });
}
fel.push(...lasFel.splice(0), ...pluggFel.splice(0));
console.log(utfall.join('\n'));
if (fel.length) { console.error('RÖTT\n  ' + fel.join('\n  ')); process.exitCode = 1; }
else console.log(KOLL ? 'GRÖNT Plugg till prov stämmer med källorna' : 'Skrivet.');
