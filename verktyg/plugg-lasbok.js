#!/usr/bin/env node
// plugg-lasbok.js – för in temats läsbok (doc/leveranser/plugg/Plugg-Materia-<n>-….md) i temasidans Läsa-bok,
// kapitel/plugg/<tema>/innehall/repetition.js. Portat från Samhällsbokens verktyg/md-till-repetitionsbok.js (samma
// utdata, samma motor: js/bok-plugg/). Ändra källan och kör verktyget igen – skriv inte i repetition.js.
//
//   node verktyg/plugg-lasbok.js            alla teman
//   node verktyg/plugg-lasbok.js materia-1  bara det temat
//   node verktyg/plugg-lasbok.js --koll     skriver inget, säger till om någon bok inte stämmer med källan
//
// Så förs källan in (ordagrant, bara formen ändras):
//   # rubrik                         kommentar i leveransen – förs inte in
//   ## rubrik (numrerad, id: x)      ett numrerat avsnitt med id x (ett avsnitt per delkapitel)
//   ## rubrik (onumrerad)            ett avsnitt utan nummer (Inledning, Sammanfattning); id:t är rubriken som slugg
//   ### rubrik                       en rubrik i texten (påståenden; "Det här brukar proven pröva" står kvar)
//   stycke                           ett textblock
//   - punkt / 1. punkt               en punktlista / en numrerad lista
//   *ord* eller *ord|grundform*      ett begrepp (kemins märkning i leveranserna): *ord* i boken, motorns enda markering
//                                    (fetstil i accentfärgen). Grundformen är begreppsbankens och står inte i boken.
//   **ord**                          fetstil blir också *ord*, som i Samhällsboken
// Formlerna står som de står i källan (H₂O, →): Samhällsbokens motor har ingen typsättningskrok för MathJax.
// Stoppar om ett avsnitt saknar märkningen (numrerad/onumrerad), om två avsnitt får samma id eller om en markering
// står kvar oparad.
'use strict';
const fs = require('fs'), path = require('path');
const { ROT, LEV, TEMAN, mappAv, q, slugg } = require('./plugg-teman.js');

const fel = [];
const inline = s => s.replace(/\*\*([^*]+?)\*\*/g, '*$1*').replace(/\*([^*|]+)\|[^*]+\*/g, '*$1*');

function omvandla(md, namn) {
  const rader = md.replace(/\r\n/g, '\n').split('\n');
  const avsnitt = [];
  let akt = null, stycke = [], lista = null;
  const slutStycke = () => { if (stycke.length) akt.block.push({ typ: 'text', text: inline(stycke.join(' ')) }); stycke = []; };
  const slutLista = () => { if (lista) akt.block.push(lista); lista = null; };
  const slut = () => { slutStycke(); slutLista(); };
  for (const r of rader) {
    const t = r.trim();
    let m;
    if (!t) { if (akt) slut(); continue; }
    if (/^# /.test(t)) continue;
    if ((m = t.match(/^## (.+)$/))) {
      if (akt) slut();
      const mk = m[1].match(/^(.+?) \((numrerad, id: ([a-z0-9-]+)|onumrerad)\)$/);
      if (!mk) { fel.push(`${namn}: avsnittet ”${m[1]}” saknar (numrerad, id: …) eller (onumrerad)`); continue; }
      akt = { titel: mk[1].trim(), numrerad: !!mk[3], id: mk[3] || slugg(mk[1]), block: [], egnaRubriker: false };
      avsnitt.push(akt);
      continue;
    }
    if (!akt) { fel.push(`${namn}: text före det första avsnittet: ”${t.slice(0, 40)}”`); continue; }
    if ((m = t.match(/^### (.+)$/))) { slut(); akt.egnaRubriker = true; akt.block.push({ typ: 'rubrik', text: m[1].trim() }); continue; }
    if ((m = t.match(/^- (.+)$/)) || (m = t.match(/^\d+\. (.+)$/))) {
      slutStycke();
      const typ = /^- /.test(t) ? 'punkter' : 'numrerad';
      if (lista && lista.typ !== typ) slutLista();
      if (!lista) lista = { typ, punkter: [] };
      lista.punkter.push(inline(m[1].trim()));
      continue;
    }
    slutLista();
    stycke.push(t);
  }
  if (akt) slut();
  const ids = new Set();
  for (const a of avsnitt) {
    if (ids.has(a.id)) fel.push(`${namn}: två avsnitt har id:t ${a.id}`);
    ids.add(a.id);
    if (!a.egnaRubriker) a.block.unshift({ typ: 'rubrik', text: a.titel });
    for (const b of a.block) for (const x of b.punkter || [b.text])
      if ((x.match(/\*/g) || []).length % 2) fel.push(`${namn}: en oparad markering i ”${x.slice(0, 50)}…”`);
  }
  return avsnitt;
}

function skriv(avsnitt, kalla) {
  const blockText = b => b.typ === 'punkter' || b.typ === 'numrerad'
    ? `{ typ: '${b.typ}', punkter: [\n${b.punkter.map(p => '          ' + q(p)).join(',\n')}\n        ] }`
    : `{ typ: '${b.typ}', text: ${q(b.text)} }`;
  return `/* Läsa-boken – skriven av verktyg/plugg-lasbok.js ur ${kalla}. Ändra inte här: ändra källan och kör
 * verktyget. Texten är den godkända leveransen, ordagrant. */
Bok.niva('repetitionsbok', {
  avsnitt: [
${avsnitt.map(a => `    {
      id: ${q(a.id)}, titel: ${q(a.titel)}, numrerad: ${a.numrerad},
      block: [
${a.block.map(b => '        ' + blockText(b)).join(',\n')}
      ]
    }`).join(',\n')}
  ]
});
`;
}

// (omvandla och skriv används också av verktyg/bygg-pluggbok.js: pluggböckernas Läsa i Plugg till prov)
module.exports = { omvandla, skriv, fel };

if (require.main === module) {
  const arg = process.argv.slice(2), koll = arg.includes('--koll'), bara = arg.find(a => !a.startsWith('--'));
  const utfall = [];
  for (const t of TEMAN) {
    if (bara && t.mapp !== bara) continue;
    if (!t.lasa) continue;   // (Läsa ur Plugg till prov, lasaFran: verktyg/bygg-pluggbok.js skriver böckerna)
    const kalla = path.join(LEV, t.lasa), avsnitt = omvandla(fs.readFileSync(kalla, 'utf8'), t.lasa);
    const ut = path.join(mappAv(t), 'innehall', 'repetition.js');
    const text = skriv(avsnitt, 'doc/leveranser/plugg/' + t.lasa);
    const ord = avsnitt.flatMap(a => a.block.filter(b => b.typ !== 'rubrik').flatMap(b => b.punkter || [b.text]))
      .join(' ').split(/\s+/).filter(Boolean).length;
    const rel = path.relative(ROT, ut).replace(/\\/g, '/');
    if (koll) {
      const nu = fs.existsSync(ut) ? fs.readFileSync(ut, 'utf8').replace(/\r\n/g, '\n') : null;
      if (nu !== text) fel.push(`${rel} stämmer inte med källan (kör node verktyg/plugg-lasbok.js)`);
    } else { fs.mkdirSync(path.dirname(ut), { recursive: true }); fs.writeFileSync(ut, text); }
    utfall.push(`${t.mapp}: ${avsnitt.length} avsnitt (${avsnitt.filter(a => a.numrerad).length} numrerade), ${ord} ord → ${rel}`);
  }
  console.log(utfall.join('\n'));
  if (fel.length) { console.error('RÖTT\n  ' + fel.join('\n  ')); process.exitCode = 1; }
  else console.log(koll ? 'GRÖNT läsböckerna stämmer med källorna' : 'Skrivet.');
}
