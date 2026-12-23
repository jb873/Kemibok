// satt-ihop-flipcards.js – skriver om flipcards med bara begreppskort (Joachim 2026-12-19) till det format som
// verktyg/bygg-flipcards.js läser, doc/leveranser/<delkapitel>/bygg/flipcards.md. Bygg sedan JSON-filerna och kapitlets
// begreppsbank med bygg-flipcards.js, som förut. Gäller Organisk kemi 1–4 (arbetsordern Flipcards Organisk 1–4) och
// Materia 1–8 (arbetsordern Flipcards Materia 1–8), båda 2026-12-19, och Organisk kemi 5 (arbetsordern Kap2-D5, 2026-12-20) och 6 (arbetsordern Kap2-D6, 2026-12-21),
// och Hållbar utveckling 1–4 (arbetsordern HU-flipcards och begreppsbank, 2026-12-22),
// och Vetenskapligt arbete 1–3 (arbetsordern Vetenskapligt-arbete-kapitel §5, 2026-12-23).
//
//   node verktyg/satt-ihop-flipcards.js          skriver byggfilerna
//   node verktyg/satt-ihop-flipcards.js --koll   skriver inget; slutkod 1 om en byggfil skiljer sig från källan
//
// Källan: ”# Avsnitt N — Titel”, ”## Begreppskort, grundlaggande|fordjupning”, ”**n. Begrepp**” följt av förklaringen.
// Kortets framsida är begreppet och baksidan förklaringen, som i de tidigare begreppskorten. Avsnittens titlar ska vara
// texternas titlar i delkapitel.js (avsnitt N = text N), och leverantörens kontrollräkning ska stämma åt båda hållen.
'use strict';
const fs = require('fs'), path = require('path');
const ROT = path.join(__dirname, '..');
const KOLL = process.argv.includes('--koll');
// delkapitel (= mappen i doc/leveranser/) → källfilen och läs-sidans mapp
const ORG = 'kapitel/organisk-kemi/delkapitel', MAT = 'kapitel/materia/delkapitel', HU = 'kapitel/hallbar-utveckling/delkapitel',
  VA = 'kapitel/vetenskapligt-arbete/delkapitel';
const DK = {
  kolatomen: { kalla: 'flipcards-kolatomen-v2.md', sida: `${ORG}/kolatomen` },
  kolvaten: { kalla: 'flipcards-kolvaten-v2.md', sida: `${ORG}/kolvaten` },
  'fossila-branslen': { kalla: 'flipcards-fossila-branslen-v2.md', sida: `${ORG}/fossila-branslen` },
  alkoholer: { kalla: 'flipcards-alkoholer-v2.md', sida: `${ORG}/alkoholer` },
  'syror-och-estrar': { kalla: 'flipcards-syror-och-estrar-v2.md', sida: `${ORG}/syror-och-estrar` },
  'livets-molekyler': { kalla: 'flipcards-livets-molekyler-v2.md', sida: `${ORG}/livets-molekyler` },
  'materia-energi': { kalla: 'flipcards-materia-energi-v1.md', sida: `${MAT}/materia-energi-forandring` },
  atomen: { kalla: 'flipcards-atomen-v1.md', sida: `${MAT}/atomen` },
  'grundamnen-molekyler': { kalla: 'flipcards-grundamnen-molekyler-v1.md', sida: `${MAT}/grundamnen-molekyler` },
  'periodiska-systemet': { kalla: 'flipcards-periodiska-systemet-v1.md', sida: `${MAT}/periodiska-systemet` },
  'joner-och-bindningar': { kalla: 'flipcards-joner-och-bindningar-v1.md', sida: `${MAT}/joner-och-bindningar` },
  // avsnitt 1 heter ”Undersöka egenskaper” i leveransen och ”Undersöka ett ämne” på läs-sidan: textens titel gäller
  'amnens-egenskaper': { kalla: 'flipcards-amnens-egenskaper-v1.md', sida: `${MAT}/amnens-egenskaper`, annanRubrik: { 1: 'Undersöka egenskaper' } },
  'rena-amnen-och-blandningar': { kalla: 'flipcards-rena-amnen-och-blandningar-v1.md', sida: `${MAT}/rena-amnen-och-blandningar` },
  separationsmetoder: { kalla: 'flipcards-separationsmetoder-v2.md', sida: `${MAT}/separationsmetoder` },
  'hallbar-utveckling': { kalla: 'flipcards-hu-hallbar-utveckling-v1.md', sida: `${HU}/hallbar-utveckling` },
  'sex-principer': { kalla: 'flipcards-hu-sex-principer-v1.md', sida: `${HU}/sex-principer` },
  'kretslopp': { kalla: 'flipcards-hu-kretslopp-v1.md', sida: `${HU}/kretslopp` },
  'miljoproblem': { kalla: 'flipcards-hu-miljoproblem-v1.md', sida: `${HU}/miljoproblem` },
  'vad-ar-naturvetenskap': { kalla: 'flipcards-va-vad-ar-naturvetenskap-v1.md', sida: `${VA}/vad-ar-naturvetenskap` },
  'planera-och-forbattra': { kalla: 'flipcards-va-planera-och-forbattra-v1.md', sida: `${VA}/planera-och-forbattra` },
  'granska-och-argumentera': { kalla: 'flipcards-va-granska-och-argumentera-v1.md', sida: `${VA}/granska-och-argumentera` }
};
const NIVA = { grundlaggande: 'grundläggande', fordjupning: 'fördjupning' };
let fel = 0, skiljer = 0;
for (const [dk, { kalla, sida: sidMapp, annanRubrik = {} }] of Object.entries(DK)) {
  const md = fs.readFileSync(path.join(ROT, 'doc', 'leveranser', dk, kalla), 'utf8').replace(/\r\n/g, '\n');
  // texternas titlar i delkapitlets sida
  const sida = fs.readFileSync(path.join(ROT, sidMapp, 'delkapitel.js'), 'utf8');
  const texter = [...sida.replace(/^[\s\S]*?texter: \[/, '').replace(/\n  \],[\s\S]*$/, '').matchAll(/\{ id: '([^']+)', titel: '([^']+)'/g)].map(m => ({ id: m[1], titel: m[2] }));
  // avsnitten heter ”# Avsnitt N — rubrik” eller ”# Text A — rubrik” (Vetenskapligt arbete 2026-12-23: bokstaven är textens, A = 1)
  const avsnitt = [...md.matchAll(/^# (?:Avsnitt (\d+)|Text ([A-Z])) — ([^\n]+)\n([\s\S]*?)(?=^# Avsnitt |^# Text [A-Z] — |(?![\s\S]))/gm)]
    .map(m => [m[0], m[1] || String(m[2].charCodeAt(0) - 64), m[3], m[4]]);
  const rakna = {}, ut = [`# Flipcards – ${dk}, sammansatt av verktyg/satt-ihop-flipcards.js ur doc/leveranser/${dk}/${kalla}. Ändra källan, inte den här filen.`, ''];
  avsnitt.forEach((a, i) => {
    const N = +a[1], rubrik = a[2].trim();
    const titel = annanRubrik[N] === rubrik && texter[i] ? texter[i].titel : rubrik;   // känd avvikande rubrik: textens titel
    if (N !== i + 1) { console.error(`FEL ${dk}: avsnitt ${N} står på plats ${i + 1}`); fel++; }
    if (!texter[i] || texter[i].titel !== titel) { console.error(`FEL ${dk} avsnitt ${N}: ”${titel}” är inte text ${i + 1} i delkapitel.js (”${texter[i] && texter[i].titel}”)`); fel++; }
    const delar = [...a[3].matchAll(/^## Begreppskort, (grundlaggande|fordjupning)\n([\s\S]*?)(?=^## |^---|(?![\s\S]))/gm)];
    const kort = delar.map(d => ({ niva: d[1], kort: [...d[2].matchAll(/^\*\*(\d+)\. ([^*\n]+)\*\*\n([\s\S]*?)(?=\n\n|\n*(?![\s\S]))/gm)].map(k => ({ nr: +k[1], term: k[2].trim(), svar: k[3].replace(/\n/g, ' ').trim() })) }));
    const antal = kort.reduce((s, d) => s + d.kort.length, 0);
    for (const d of kort) { rakna[`${d.niva} ${N}`] = d.kort.length; }
    ut.push(`# AVSNITT ${N} — ${titel}`, `**${antal} kort:** ${antal} begreppskort, 0 modellkort`, '');
    for (const d of kort) {
      ut.push(`## Begreppskort — ${NIVA[d.niva]}`, '');
      for (const k of d.kort) { ut.push(`**${k.term}**`, `F: ${k.term}`, `S: ${k.svar}`, ''); }
    }
  });
  if (avsnitt.length !== texter.length) { console.error(`FEL ${dk}: ${avsnitt.length} avsnitt, ${texter.length} texter`); fel++; }
  // kortnumren löper 1–n över hela filen, eller 1–n i varje avsnitt (Livets molekyler v2, 2026-12-21), eller 1–n i varje
  // nivå i varje avsnitt (Vetenskapligt arbete, 2026-12-23)
  const nr = [...md.matchAll(/^\*\*(\d+)\. /gm)].map(m => +m[1]);
  const perAvsnitt = avsnitt.every(a => [...a[3].matchAll(/^\*\*(\d+)\. /gm)].every((m, i) => +m[1] === i + 1));
  const perNiva = avsnitt.every(a => [...a[3].matchAll(/^## Begreppskort, [a-z]+\n([\s\S]*?)(?=^## |^---|(?![\s\S]))/gm)].every(d => [...d[1].matchAll(/^\*\*(\d+)\. /gm)].every((m, i) => +m[1] === i + 1)));
  if (nr.some((n, i) => n !== i + 1) && !perAvsnitt && !perNiva) { console.error(`FEL ${dk}: kortnumren löper inte 1–${nr.length}, varken över filen, i varje avsnitt eller i varje nivå`); fel++; }
  // leverantörens kontrollräkning, båda hållen
  for (const r of md.matchAll(/^\| Begreppskort \| (grundlaggande|fordjupning) \|((?: [^|]+ \|)+)$/gm)) {
    const tal = r[2].split('|').map(s => s.replace(/\*/g, '').trim()).filter(Boolean).map(Number), summa = tal.pop();
    tal.forEach((t, i) => { const har = rakna[`${r[1]} ${i + 1}`] || 0; if (har !== t) { console.error(`FEL ${dk} avsnitt ${i + 1} ${r[1]}: tabellen säger ${t}, filen har ${har}`); fel++; } });
    if (tal.reduce((s, t) => s + t, 0) !== summa) { console.error(`FEL ${dk} ${r[1]}: tabellens summa ${summa} stämmer inte`); fel++; }
  }
  const fil = path.join(ROT, 'doc', 'leveranser', dk, 'bygg', 'flipcards.md'), text = ut.join('\n');
  const finns = fs.existsSync(fil) ? fs.readFileSync(fil, 'utf8') : null;
  if (KOLL) { if (finns !== text) { console.log('SKILJER  ' + path.relative(ROT, fil)); skiljer++; } }
  else if (finns !== text) { fs.mkdirSync(path.dirname(fil), { recursive: true }); fs.writeFileSync(fil, text); }
  const per = avsnitt.map((a, i) => `${i + 1}: ${rakna[`grundlaggande ${i + 1}`] || 0}+${rakna[`fordjupning ${i + 1}`] || 0}`).join(' · ');
  console.log(`${dk}: ${nr.length} kort (avsnitt grundläggande+fördjupning ${per})`);
}
if (fel) { console.error(`${fel} fel`); process.exitCode = 1; }
else if (KOLL) { console.log(skiljer ? `${skiljer} byggfiler skiljer` : 'byggfilerna stämmer med källorna'); process.exitCode = skiljer ? 1 : 0; }
