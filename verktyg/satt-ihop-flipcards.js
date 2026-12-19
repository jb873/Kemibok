// satt-ihop-flipcards.js – skriver om flipcards v2 (bara begreppskort, Joachim 2026-12-19) för Organisk kemi 1–4 till det
// format som verktyg/bygg-flipcards.js läser, doc/leveranser/<delkapitel>/bygg/flipcards.md. Bygg sedan JSON-filerna och
// kapitlets begreppsbank med bygg-flipcards.js, som förut (arbetsordern Flipcards Organisk 1–4, 2026-12-19).
//
//   node verktyg/satt-ihop-flipcards.js          skriver de fyra byggfilerna
//   node verktyg/satt-ihop-flipcards.js --koll   skriver inget; slutkod 1 om en byggfil skiljer sig från källan
//
// Källan: ”# Avsnitt N — Titel”, ”## Begreppskort, grundlaggande|fordjupning”, ”**n. Begrepp**” följt av förklaringen.
// Kortets framsida är begreppet och baksidan förklaringen, som i de tidigare begreppskorten. Avsnittens titlar ska vara
// texternas titlar i delkapitel.js (avsnitt N = text N), och leverantörens kontrollräkning ska stämma åt båda hållen.
'use strict';
const fs = require('fs'), path = require('path');
const ROT = path.join(__dirname, '..');
const KOLL = process.argv.includes('--koll');
const DK = {
  kolatomen: 'flipcards-kolatomen-v2.md',
  kolvaten: 'flipcards-kolvaten-v2.md',
  'fossila-branslen': 'flipcards-fossila-branslen-v2.md',
  alkoholer: 'flipcards-alkoholer-v2.md'
};
const NIVA = { grundlaggande: 'grundläggande', fordjupning: 'fördjupning' };
let fel = 0, skiljer = 0;
for (const [dk, kalla] of Object.entries(DK)) {
  const md = fs.readFileSync(path.join(ROT, 'doc', 'leveranser', dk, kalla), 'utf8').replace(/\r\n/g, '\n');
  // texternas titlar i delkapitlets sida
  const sida = fs.readFileSync(path.join(ROT, 'kapitel', 'organisk-kemi', 'delkapitel', dk, 'delkapitel.js'), 'utf8');
  const texter = [...sida.replace(/^[\s\S]*?texter: \[/, '').replace(/\][\s\S]*$/, '').matchAll(/\{ id: '([^']+)', titel: '([^']+)' \}/g)].map(m => ({ id: m[1], titel: m[2] }));
  const avsnitt = [...md.matchAll(/^# Avsnitt (\d+) — ([^\n]+)\n([\s\S]*?)(?=^# Avsnitt |(?![\s\S]))/gm)];
  const rakna = {}, ut = [`# Flipcards – ${dk}, sammansatt av verktyg/satt-ihop-flipcards.js ur doc/leveranser/${dk}/${kalla}. Ändra källan, inte den här filen.`, ''];
  avsnitt.forEach((a, i) => {
    const N = +a[1], titel = a[2].trim();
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
  // kortnumren löper 1–n över hela filen
  const nr = [...md.matchAll(/^\*\*(\d+)\. /gm)].map(m => +m[1]);
  if (nr.some((n, i) => n !== i + 1)) { console.error(`FEL ${dk}: kortnumren löper inte 1–${nr.length}`); fel++; }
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
