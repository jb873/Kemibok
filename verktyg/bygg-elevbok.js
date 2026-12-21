// bygg-elevbok.js – Elevboken i läs-sidornas delkapitel, som i Fysikboken (Joachim 2026-12-17, alternativ A): Materias åtta
// delkapitel och Organisk kemis Kolatomen och Kolväten (arbetsordern Kap2-D2-A-D, 2026-12-18, "på samma sätt som för Materia")
// och Fossila bränslen (arbetsordern Kap2-D3-A-E, 2026-12-18), Alkoholer (arbetsordern Kap2-D4-A-C, 2026-12-19) och
// Organiska syror och estrar (arbetsordern Kap2-D5-A-D, 2026-12-20) och Livets molekyler (arbetsordern Kap2-D6-A-F,
// 2026-12-21).
//
//   node verktyg/bygg-elevbok.js           skriver data/fragor.json och elevbok.html i varje delkapitel
//   node verktyg/bygg-elevbok.js --koll    skriver inget, säger om filerna skiljer sig från källan
//
// Källorna (Joachims elevböcker), en per kapitel, med "## N Delkapitel", "### X Text" och frågorna som punkter:
//   Materia: doc/leveranser/materia-elevbok/Elevbok-Materia-v3.md (godkänd 2026-12-21; v2 godkänd 2026-12-17)
//   Organisk kemi: doc/leveranser/organisk-elevbok/Elevbok-Organisk-kemi-v6.md (godkänd 2026-12-21), avsnitten 1 Kolatomen,
//   2 Kolväten, 3 Fossila bränslen (text A–E), 4 Alkoholer (text A–C), 5 Organiska syror och estrar (text A–D) och 6 Livets
//   molekyler (text A–F). v4 flyttar
//   frågan om etanol som bränsle från Alkoholer till Fossila bränslen E och märker förslagen i Kolatomen och Kolväten
//   **[godkänd]**; frågetexterna där är oförändrade från v1. v5 lägger till delkapitel 5 och lämnar 1–4 orörda. v6 lägger
//   till delkapitel 6 och frågan om katalysatorn i Fossila bränslen D (tre frågor där i stället för två) och lämnar resten
//   orört; noten under rubriken 6 står före den första texten och läses inte (v1, v3, v4 och v5 i original/). Ett
//   delkapitel får elevboken när det är en läs-sida (har delkapitel.js); "### Flyttas ut ur Kolatomen" läses inte.
//
// Som i Fysikboken (Rörelse och kraft, Fysik/README.md "Elevboken"):
// - en elevbok.html per delkapitel, med plattformens moduler (js/elevbok.js, avsnitt.js, egna-fragor.js,
//   avsnitt-elevbok.js, elevdata-overforing.js) och css/elevbok.css, och hjalpmedel.elevbok = { href: 'elevbok.html' };
// - frågorna i delkapitlets egen data/fragor.json, ett avsnitt per delkapitel, numrerade 1–n i textordning och utan
//   rubriker per text;
// - med ?embed=1 (fliken Elevboken och länken inifrån boken) visas bara frågorna;
// - kemins prefix kemi-elev- (window.ELEVBOK_PREFIX), så att svaren inte blandas med geografins på samma ursprung.
//   ?prova=prefix är grindens negativa prov: då används plattformens standard geo-elev-.
//
// Id:n byts aldrig (elevernas svar sparas under dem): DELKAPITEL_ID = delkapitlets id i delkapitel.js (kemi-atomen …),
// avsnittet a<N>_<mapp>, frågan q_d<N><text>_<nr i texten> (q_d8a_1 = delkapitel 8, text A, fråga 1).
//
// Frågetexten ordagrant ur källan, utan markeringarna **[rättad]**, **[flyttad]**, **[ny]**, **[förslag]**, **[godkänd]** och parentesen
// efter dem (den gamla formuleringen), utan anteckningen till Joachim i 4B och utan den gamla formuleringen i 5D
// (Joachim 2026-12-17). Organisk kemi likadant, och utan anteckningarna "(Användningen besvaras i text B.)" i Kolväten A
// (arbetsordern) och skälet efter **[förslag]** i Kolväten D (en anteckning till Joachim, som i Materia 4B). Alla frågor
// är "grund".
'use strict';
const fs = require('fs'), path = require('path');
const ROT = path.resolve(__dirname, '..');
const KAPITEL = [
  { mapp: 'materia', namn: 'Materia', kalla: 'doc/leveranser/materia-elevbok/Elevbok-Materia-v3.md', godkand: '2026-12-21' },
  { mapp: 'organisk-kemi', namn: 'Organisk kemi', kalla: 'doc/leveranser/organisk-elevbok/Elevbok-Organisk-kemi-v6.md', godkand: '2026-12-21' }
];
const KOLL = process.argv.includes('--koll');

const MARK = /\s*\*\*\[(rättad|flyttad|ny|förslag|godkänd)\]\*\*(\s*\([^()]*\))?/g;
// Arbetsordern Kap2-D4-A-C (Elevbok v4): frågetexten utan markeringarna och utan texten efter dem (”Ny fråga (NP vt15:6).”);
// allt från den första markeringen till radens slut tas bort. En fråga som fortsätter på en indragen rad (”**[flyttad]** (från
// Alkoholer, där texten bara tar upp / kemin och hänvisar hit)”) läses som en rad.
// Materia v3 (ordern Materia 8C, 2026-12-21): också den daterade formen **[ny 2026-12-21]**.
const MARK_TILL_SLUT = /\s*\*\*\[(rättad|flyttad|ny|förslag|godkänd)(?:(?:: | \d{4}-)[^\]]*)?\]\*\*[\s\S]*$/;
const STRYK = [' (Radon tas bara upp kort här, resten i Hållbar utveckling.)', ' (”leds elektrisk i metallbindningar”)',
  ' (Användningen besvaras i text B.)', ' Texten förklarar polymerisationen utförligt med bild, men elevboken frågar inte efter den.'];
// Frågor som kom till efter att id:na sattes (ordern Materia 8C och elevbok v3, 2026-12-21): de får nästa lediga nummer
// i sin text, efter de befintliga, var de än står i listan. Så behåller de befintliga frågorna sina id:n (elevernas
// svar sparas under dem). Frågan känns igen på början av texten; varje rad måste träffa exakt en fråga.
const SENARE = [
  ['Materia', 1, 'A', 'Vad händer med energin vid en kemisk reaktion?'],
  ['Materia', 6, 'D', 'Vad är ett reagens?'],
  ['Materia', 8, 'C', 'Vad är gaskromatografi och masspektrometri?']
];
const ROMERSK = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
let antalTexter = 0, antalFragor = 0, antalDk = 0, skiljer = 0;
const fel = [], rapport = [];
for (const KP of KAPITEL) {
const KALLA = path.join(ROT, KP.kalla);
const KAP = path.join(ROT, 'kapitel', KP.mapp, 'delkapitel');

// delkapitlen ur delkapitel.js: mapp, id, nummer, titel, texter
const delkapitel = fs.readdirSync(KAP).filter(d => fs.existsSync(path.join(KAP, d, 'delkapitel.js'))).map(mapp => {
  let info = null;
  new Function('Bok', fs.readFileSync(path.join(KAP, mapp, 'delkapitel.js'), 'utf8'))({ delkapitel: x => { info = x; } });
  return { mapp, id: info.id, nummer: info.nummer, titel: info.titel, texter: info.texter.map(t => t.titel) };
}).sort((a, b) => a.nummer - b.nummer);

// källan
const kalla = {};
let dk = null, text = null;
for (const rad of fs.readFileSync(KALLA, 'utf8').replace(/\r/g, '').split('\n')) {
  let m;
  if ((m = /^## (\d+) (.+)$/.exec(rad))) { dk = kalla[m[1]] = { titel: m[2].trim(), texter: [] }; text = null; }
  else if (/^## /.test(rad)) { dk = null; text = null; }
  else if (dk && (m = /^### ([A-Z]) (.+)$/.exec(rad))) { text = { bokstav: m[1], titel: m[2].trim(), fragor: [] }; dk.texter.push(text); }
  else if (/^### /.test(rad)) text = null;             // en rubrik som inte är en text (Organisk kemi: "Flyttas ut ur Kolatomen")
  else if (text && (m = /^- (.+)$/.exec(rad))) text.fragor.push(m[1]);
  else if (text && text.fragor.length && /^  +\S/.test(rad)) text.fragor[text.fragor.length - 1] += ' ' + rad.trim();
}
for (const d of Object.values(kalla)) for (const t of d.texter) t.fragor = t.fragor.map(raa => {
  let f = raa.replace(MARK_TILL_SLUT, '').replace(MARK, '');
  for (const s of STRYK) f = f.split(s).join('');
  f = f.trim();
  if (/\*\*|\[|\]/.test(f)) fel.push(`markering kvar: ${f}`);
  return f;
});

const skrivOm = (fil, innehall) => {
  const fore = fs.existsSync(fil) ? fs.readFileSync(fil, 'utf8').replace(/\r/g, '') : null;
  if (fore === innehall) return;
  skiljer++;
  if (KOLL) { console.log(`SKILJER  ${path.relative(ROT, fil)}`); return; }
  fs.mkdirSync(path.dirname(fil), { recursive: true });
  fs.writeFileSync(fil, innehall);
};

for (const d of delkapitel) {
  const k = kalla[d.nummer];
  if (!k) { fel.push(`delkapitel ${d.nummer} ${d.titel}: saknas i källan`); continue; }
  if (k.titel !== d.titel) fel.push(`delkapitel ${d.nummer}: källan "${k.titel}", delkapitel.js "${d.titel}"`);
  if (k.texter.length !== d.texter.length) fel.push(`delkapitel ${d.nummer}: ${k.texter.length} texter i källan, ${d.texter.length} i delkapitel.js`);
  k.texter.forEach((t, i) => { if (t.titel !== d.texter[i]) fel.push(`${d.nummer}${t.bokstav}: källan "${t.titel}", delkapitel.js "${d.texter[i]}"`); });
  const senare = (t, fraga) => SENARE.some(([kp, n, b, borjan]) => kp === KP.namn && n === d.nummer && b === t.bokstav && fraga.startsWith(borjan));
  for (const [kp, n, b, borjan] of SENARE) if (kp === KP.namn && n === d.nummer) { const t = k.texter.find(x => x.bokstav === b), antal = t ? t.fragor.filter(f => f.startsWith(borjan)).length : 0;
    if (antal !== 1) fel.push(`${kp} ${n}${b}: den senare frågan ”${borjan}” träffar ${antal} frågor`); }
  const fragor = k.texter.flatMap(t => { const bas = t.fragor.filter(f => !senare(t, f)).length; let nr = 0, sen = 0;
    return t.fragor.map(fraga => ({ id: `q_d${d.nummer}${t.bokstav.toLowerCase()}_${senare(t, fraga) ? bas + ++sen : ++nr}`, typ: 'grund', fraga })); });
  antalTexter += k.texter.length; antalFragor += fragor.length;
  const avsnittId = `a${d.nummer}_${d.mapp}`;
  const data = {
    delkapitel: d.id,
    _kommentar: `Elevboken för Avsnitt ${ROMERSK[d.nummer]}. ${d.titel}, ordagrant ur ${KP.kalla} ` +
      `(Joachim, godkänd ${KP.godkand}), skriven av verktyg/bygg-elevbok.js. Frågorna i textordning (${k.texter.map(t => `${t.bokstav} ${t.fragor.length}`).join(', ')}), ` +
      'numrerade 1–n, utan rubriker per text. q-id:na är stabila och byts aldrig: q_d<delkapitel><text>_<nr i texten>.',
    avsnitt: [{ id: avsnittId, nummer: d.nummer, titel: d.titel, fragor }]
  };
  skrivOm(path.join(KAP, d.mapp, 'data', 'fragor.json'), JSON.stringify(data, null, 2) + '\n');
  skrivOm(path.join(KAP, d.mapp, 'elevbok.html'), `<!DOCTYPE html>
<html lang="sv">
<!-- Elevboken för Avsnitt ${ROMERSK[d.nummer]}. ${d.titel}: plattformens elevbok (js/, ur Fysikboken och Geografibok) med kemins frågor i
     data/fragor.json, som i Fysikboken. Fliken Elevboken på delkapitlets sida och länken inifrån boken öppnar sidan
     inbäddad (?embed=1): då visas bara frågorna. Kemins svar sparas under prefixet kemi-elev-.
     Skriven av verktyg/bygg-elevbok.js – ändra där. -->
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Elevboken – ${d.titel}</title>
<script>
  // Inbäddad (fliken och länken inifrån boken): bara frågorna – klassen sätts innan sidan ritas
  if (/[?&]embed=1(&|$)/.test(location.search)) document.documentElement.classList.add('inbaddad');
</script>
<link rel="stylesheet" href="../../../../js/bok/bok.css">
<link rel="stylesheet" href="../../../../js/bok-kemi/bok-kemi.css">
<link rel="stylesheet" href="../../../../css/elevbok.css">
</head>
<body>
<header class="hero-banner">
  <div class="hero-inner">
    <nav class="brodsmulor" aria-label="Brödsmulor">
      <a href="../../../../index.html">Kemi</a><span class="skiljare" aria-hidden="true">›</span>
      <a href="../../index.html">${KP.namn}</a><span class="skiljare" aria-hidden="true">›</span>
      <a href="index.html"><span class="nr">${d.nummer}</span>. ${d.titel}</a><span class="skiljare" aria-hidden="true">›</span>
      <span class="aktuell" aria-current="page">Elevboken</span>
    </nav>
    <span class="avsnitt-label">Avsnitt ${ROMERSK[d.nummer]}</span>
    <h1>Elevboken</h1>
    <p class="subtitel">— ${d.titel} —</p>
  </div>
</header>
<main class="sida elevbok-sida">
  <div id="elevdata-verktyg"></div>
  <div class="elevbok-fragor">
    <p class="laddar-fragor">Laddar frågor …</p>
  </div>
  <p class="footnote">Kemi · ${KP.namn}</p>
</main>
<script>
  // Plattformens parametrar. Kemins prefix (kemi-elev-), så att svaren inte blandas med geografins på samma ursprung
  // (jb873.github.io). ?prova=prefix är grindens negativa prov: då används plattformens standard.
  // DATA_BAS: frågorna ligger i delkapitlets egen data/ (Kemibokens avsnitt-elevbok.js letar annars i kapitlets).
  window.ELEVBOK_PREFIX = /[?&]prova=prefix(&|$)/.test(location.search) ? 'geo-elev-' : 'kemi-elev-';
  window.DATA_BAS = 'data/';
  const AVSNITT_ID = '${avsnittId}';
  const DELKAPITEL_ID = '${d.id}';
</script>
<script src="../../../../js/elevbok.js"></script>
<script src="../../../../js/avsnitt.js"></script>
<script src="../../../../js/egna-fragor.js" defer></script>
<script src="../../../../js/avsnitt-elevbok.js" defer></script>
<script src="../../../../js/elevdata-overforing.js" defer></script>
<script>
  // Spara mitt arbete / Ladda från fil: bara kemins nycklar för det här delkapitlet
  addEventListener('DOMContentLoaded', () => ElevdataOverforing.montera(document.getElementById('elevdata-verktyg'),
    { scope: 'kapitel', scopeId: DELKAPITEL_ID, amne: 'kemi' }));
</script>
</body>
</html>
`);
}

antalDk += delkapitel.length;
for (const d of delkapitel) { const k = kalla[d.nummer]; if (k) rapport.push(`  ${KP.namn} ${d.nummer} ${d.titel}: ${k.texter.map(t => `${t.bokstav} ${t.fragor.length}`).join(', ')} = ${k.texter.reduce((s, t) => s + t.fragor.length, 0)}`); }
}
console.log(`${antalDk} delkapitel, ${antalTexter} texter, ${antalFragor} frågor` +
  (KOLL ? ` – ${skiljer ? skiljer + ' filer skiljer' : 'alla filer som källan'}` : ` – ${skiljer} filer skrivna`));
rapport.forEach(r => console.log(r));
if (fel.length) { fel.forEach(f => console.error('FEL ' + f)); process.exit(1); }
if (KOLL && skiljer) process.exit(1);
