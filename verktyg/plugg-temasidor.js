#!/usr/bin/env node
// plugg-temasidor.js – skriver temasidorna i Plugg inför slutprov (arbetsordern Plugg-Materia 2026-12-23):
// kapitel/plugg/<kapitel>/<tema>/index.html och delkapitel.js. Temasidan byggs som Samhällsbokens (Inför slutprovet): korten
// överst (Läsa, Podd, Uppgifter, NP-uppgifter) och under dem inledningen i punktform: 1. Beskrivning av området,
// 2. Centralt innehåll, 3. Kärnbegrepp. Ingen inledningsmening. Motorn är js/bok-plugg/ (Samhällsbokens bokskal).
//
//   node verktyg/plugg-temasidor.js          skriver båda filerna för varje tema
//   node verktyg/plugg-temasidor.js --koll   skriver inget, säger till om en fil inte stämmer med källan
//
// Inledningen förs in ordagrant ur doc/leveranser/plugg/Plugg-Materia-temasidor-v1.md:
//   ## Tema <n> · <titel>   ett tema; titeln ska vara temats titel i verktyg/plugg-teman.js
//   ### <N. rubrik>          en del, med rubriken ordagrant; "- punkt" är en punktlista, en rad utan "-" ett stycke
//   Kort: …                  Joachims anteckning om korten, inte elevtext
// Korten: ett kort per bok som finns (innehall/<fil>.js). Podd visas först när podden finns, och då en podd per tema:
// inga tomma kort (ordern §2). Allt annat i källan stoppar verktyget.
'use strict';
const fs = require('fs'), path = require('path');
const { ROT, LEV, TEMAN, TEMASIDOR, mappAv, q } = require('./plugg-teman.js');

const fel = [], stopp = m => { console.error('STOPP: ' + m); process.exit(1); };
// Källorna: Materias och varje annan fil som ett tema anger (temasidor, Organisk kemi 2026-12-25). Ett tema hittas på sin
// fil och sin rubrik ("## Tema 3 · …" är temasida 'Tema 3'). Hållbar utveckling numrerar sina teman I och II, som
// kapitelsidan (arbetsordern Plugg-HU 2026-12-28), så samma nummer får finnas i två filer.
const kallfil = t => t.temasidor || TEMASIDOR;
const nyckel = t => kallfil(t) + '|' + t.temasida;

// Inledningen per tema ur källan
const inledning = {};
let tema = null, del = null, block = null;
for (const fil of new Set(TEMAN.map(kallfil))) for (const r0 of fs.readFileSync(path.join(LEV, fil), 'utf8').replace(/\r\n/g, '\n').split('\n')) {
  const r = r0.trimEnd();
  let m;
  // ("## Tema · …" utan nummer: Vetenskapligt arbete, som inte har något temanummer, nummer 0 i plugg-teman.js)
  if ((m = /^## (Tema(?: (?:\d+|[IVX]+))?) · (.+)$/.exec(r))) { tema = { nr: m[1], titel: m[2].trim(), delar: [] }; inledning[fil + '|' + m[1]] = tema; del = block = null; continue; }
  if (/^# /.test(r) || !tema) continue;
  if (r === '' || r === '---') { block = null; continue; }
  if (/^Kort: /.test(r)) continue;
  if ((m = /^### (\d\. .+)$/.exec(r))) { del = { rubrik: m[1].trim(), block: [] }; tema.delar.push(del); block = null; continue; }
  if (!del) stopp(`tema ${tema.nr}: text före den första delen: "${r}"`);
  if ((m = /^- (.+)$/.exec(r))) {
    if (!block || block.typ !== 'lista') { block = { typ: 'lista', punkter: [] }; del.block.push(block); }
    block.punkter.push(m[1].trim()); continue;
  }
  if (/^[-*>|#]|\*\*/.test(r)) stopp(`tema ${tema.nr}: okänd form: "${r}"`);
  if (!block || block.typ !== 'text') { block = { typ: 'text', text: r.trim() }; del.block.push(block); }
  else block.text += ' ' + r.trim();
}

const blockJs = b => b.typ === 'lista'
  ? `{ typ: 'lista', punkter: [\n${b.punkter.map(p => '          ' + q(p)).join(',\n')}\n        ] }`
  : `{ typ: 'text', text: ${q(b.text)} }`;

// Korten i ordningen Läsa, Podd, Uppgifter, NP-uppgifter. id:n är nycklarna för det eleven sparat – byt dem aldrig.
// Ett tema med lasaFran (plugg-teman.js) har ett Läsa-kort per bok, med bokens namn som ingress, och böckerna läses ur
// pluggböckerna i Plugg till prov (Joachim 2026-12-30: varje text finns bara i en fil).
const KORT = t => [
  ...(t.lasaFran || []).map(l => ({ fil: 'repetition', finns: path.join(mappAv(t), l.fil), post: `{ id: '${l.id}', titel: 'Läsa', boktitel: ${q(l.boktitel)}, ingress: ${q(l.boktitel)}, fil: '${l.fil}' }` })),
  ...(t.lasaFran ? [] : [{ fil: 'repetition', post: `{ id: 'plugg-${t.mapp}', titel: 'Läsa', boktitel: ${q(t.titel)}, fil: 'innehall/repetition.js' }` }]),
  { fil: 'podd', post: `{ id: 'podd-${t.mapp}', titel: 'Podd', fil: 'innehall/podd.js' }` },
  { fil: 'ovningar', post: `{ id: 'ova-${t.mapp}', titel: 'Uppgifter', fil: 'innehall/ovningar.js' }` },
  { fil: 'nationella-prov', post: `{ id: 'np-${t.mapp}', titel: 'NP-uppgifter', fil: 'innehall/nationella-prov.js' }` },
];

// Temasidorna ligger under sitt kapitel (kapitel/plugg/<kapitel>/<tema>/) och numreras inom kapitlet, som korten på
// kapitelsidan (Joachim 2026-12-26)
const nrIKapitlet = t => TEMAN.filter(x => x.kmapp === t.kmapp).indexOf(t) + 1;

function delkapitel(t) {
  const inl = inledning[nyckel(t)];
  if (!inl) stopp(`${t.mapp}: inget "## ${t.temasida} · …" i ${kallfil(t)}`);
  if (inl.titel !== t.titel) stopp(`${t.mapp}: källans titel "${inl.titel}" är inte temats "${t.titel}"`);
  const rubriker = inl.delar.map(d => d.rubrik.split('.')[0]).join(',');
  if (rubriker !== '1,2,3') stopp(`${t.mapp}: delarna är ${rubriker}, väntade 1, 2 och 3`);
  const kort = KORT(t).filter(k => fs.existsSync(k.finns || path.join(mappAv(t), 'innehall', k.fil + '.js')));
  (t.lasaFran || []).forEach(l => { if (!fs.existsSync(path.join(mappAv(t), l.fil))) stopp(`${t.mapp}: Läsa-boken ${l.fil} finns inte (kör verktyg/bygg-pluggbok.js först)`); });
  if (!kort.length || kort[0].fil !== 'repetition') stopp(`${t.mapp}: ingen Läsa-bok (kör verktyg/plugg-lasbok.js först)`);
  const delar = inl.delar.map(d => `      { rubrik: ${q(d.rubrik)}, block: [\n        ${d.block.map(blockJs).join(',\n        ')}\n      ] }`).join(',\n');
  return `/* Plugg inför slutprov, ${t.kapitel}, ${t.nummer ? t.temasida.replace("Tema", "tema") : "temat"}: ${t.titel}. Skriven av verktyg/plugg-temasidor.js – ändra inte
 * här: ändra källan (doc/leveranser/plugg/) eller verktyget och kör det igen.
 * Temasidan byggs som Samhällsbokens Inför slutprovet (arbetsordern Plugg-Materia 2026-12-23): bara fristående böcker
 * (nivaer: [], flikar: false), korten överst och inledningen under dem. Motorn är js/bok-plugg/ (Samhällsbokens
 * bokskal, js/bok-plugg/KALLA.md); fälten beskrivs i js/bok-plugg/README.md (Fristående böcker). */
Bok.delkapitel({
  id: 'kemi-plugg-${t.mapp}',   // nyckeln för det eleven sparat – byt det aldrig
  amne: 'Kemi',
  smulor: [{ text: 'Kemi', href: '../../../../index.html' },
           { text: 'Plugg inför slutprov', href: '../../index.html' },
           { text: ${q(t.kapitel)}, href: '../index.html' }],
  nummer: ${nrIKapitlet(t)},   // temats nummer på kapitelsidan (I, II), inte i hela Plugg
  titel: ${q(t.titel)},
  undertitel: null,
  overrad: ${q('Kemi · Plugg inför slutprov · ' + t.kapitel)},
  nivaer: [],
  flikar: false,

  // INLEDNING – ur doc/leveranser/plugg/${kallfil(t)}, ordagrant. Motorn ritar den direkt efter korten.
  inledning: {
    delar: [
${delar}
    ]
  },
  // /INLEDNING

  // Korten: Läsa (titeln i boken är temats namn, boktitel), Podd när den finns, Uppgifter och NP-uppgifter.
  // id:n är nycklarna för det eleven sparat – byt dem aldrig. Adresserna: index.html#repetition-<id>
  repetitionsbocker: [
${kort.map(k => '    ' + k.post).join(',\n')}
  ],

  hjalpmedel: {}
});
`;
}

// Sidan: Samhällsbokens mall för delkapitlets sida, med kemins sökvägar (js/bok-plugg/ och kemins färger).
const INDEX = `<!DOCTYPE html>
<html lang="sv">
<!-- Temasidan i Plugg inför slutprov. Skriven av verktyg/plugg-temasidor.js – ändra ingenting här. Som Samhällsbokens
     mall för delkapitlets sida, med motorn i js/bok-plugg/ (Samhällsbokens bokskal, js/bok-plugg/KALLA.md) och
     kemins färger (js/bok-kemi/bok-kemi.css) och rubriknumren (js/bok-kemi/rubriknummer.js). Allt som skiljer temana åt är
     data: delkapitel.js och innehall/. -->
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Kemi</title>
<link rel="stylesheet" href="../../../../js/bok-plugg/bok.css">
<link rel="stylesheet" href="../../../../js/bok-kemi/bok-kemi.css">
<script src="../../../../js/bok-plugg/bok.js"></script>
<script src="../../../../js/bok-kemi/rubriknummer.js"></script>
</head>
<body>
<script src="delkapitel.js"></script>
<script src="../../../../js/elevfeedback.js" defer></script>
</body>
</html>
`;

const koll = process.argv.includes('--koll');
for (const t of TEMAN) {
  const filer = [['delkapitel.js', delkapitel(t)], ['index.html', INDEX]];
  for (const [namn, text] of filer) {
    const ut = path.join(mappAv(t), namn), rel = path.relative(ROT, ut).replace(/\\/g, '/');
    if (koll) {
      const nu = fs.existsSync(ut) ? fs.readFileSync(ut, 'utf8').replace(/\r\n/g, '\n') : null;
      if (nu !== text) fel.push(`${rel} stämmer inte (kör node verktyg/plugg-temasidor.js)`);
    } else fs.writeFileSync(ut, text);
  }
  const inl = inledning[nyckel(t)];
  console.log(`${t.mapp} ${t.titel}: ${inl.delar.map(d => `${d.rubrik.split('.')[0]}: ${d.block.map(b => b.typ === 'lista' ? b.punkter.length + ' punkter' : 'stycke').join(' + ')}`).join(', ')}`);
}
if (fel.length) { console.error('RÖTT\n  ' + fel.join('\n  ')); process.exitCode = 1; }
else console.log(koll ? 'GRÖNT temasidorna stämmer med källan' : 'Skrivet.');
