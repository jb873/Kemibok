// bok-grind-plugg.js – Samhällsbokens grind (verktyg/bok-grind.js) körd på Plugg inför slutprovs temasidor
// (kapitel/plugg/<kapitel>/<tema>/), som använder Samhällsbokens bokskal (js/bok-plugg/, Joachims beslut 2026-12-23). Grinden för
// motorn som sidorna använder: Fysikbokens grind prövar resten av Kemiboken (verktyg/bok-grind-kemi.js).
//
//   SAMHALLE=<Samhällsbokens mapp> node verktyg/bok-grind-plugg.js            alla temasidor i fyra lägen
//   SAMHALLE=<…> node verktyg/bok-grind-plugg.js --bara=materia-1             bara de teman vars namn innehåller texten
//   SAMHALLE=<…> node verktyg/bok-grind-plugg.js --negativ                    negativ verifiering (felen utan ett visst
//                                                                             Samhällsdelkapitel)
//   SAMHALLE=<…> node verktyg/bok-grind-plugg.js --torr                       skriver bara den genererade grinden (inget
//                                                                             Chrome): prövar att bytena går
//
// Grinden kopieras inte hit. Skriptet läser Samhällsbokens grind från disken vid varje körning, byter ett fåtal rader och
// kör resultatet, så att Plugg alltid prövas med samma grind som Samhällsboken. Varje byte är märkt // PLUGG i den
// genererade filen, och skriptet stannar med ett fel om en rad inte finns exakt en gång (då har grinden ändrats, och
// bytet här måste ses över). Samhällsboken söks i ../Samhallsbok (bredvid Kemiboken) eller där SAMHALLE pekar. Grinden
// ska vara från samma commit som bokskalet i js/bok-plugg/ eller senare (js/bok-plugg/KALLA.md).
//
// Bytena:
//   1. roten är Kemiboken
//   2. mallen är temasidornas index.html (skriven av verktyg/plugg-temasidor.js, lika på alla temasidor)
//   3. delkapitlen: kapitel/plugg/<kapitel>/<tema>/ med delkapitel.js; inga provböcker
//   4. strömformatet och texterna ordagrant: Samhällsbokens texter – hoppas över
//   5. startsidan och kapitelindexet: Samhällsbokens startsida – hoppas över
//   6. Chrome startas och stängs med Samhällsbokens chrome-stad.js (från dess mapp)
//   7. --negativ: bara felen som inte kräver ett visst delkapitel i Samhällsboken (dk i grindens FEL)
// Allt som prövar sidorna är oförändrat: scenariot för en sida med bara fristående böcker (hubben, korten, öppna,
// bläddra, innehåll, Esc, ✕, bakåt, adresser, läsplatsen), övningarna, tomma sidor, bladvändningen och kontrolläget.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto');
const { spawnSync } = require('child_process');

const ROT = path.resolve(__dirname, '..');
const SAMHALLE = process.env.SAMHALLE || path.resolve(ROT, '..', 'Samhallsbok');
const KALLA = path.join(SAMHALLE, 'verktyg', 'bok-grind.js');
if (!fs.existsSync(KALLA)) { console.error(`Samhällsbokens grind finns inte: ${KALLA} (sätt SAMHALLE till Samhällsbokens mapp)`); process.exit(2); }

let k = fs.readFileSync(KALLA, 'utf8').replace(/\r\n/g, '\n');
const md5 = crypto.createHash('md5').update(k).digest('hex');
const git = spawnSync('git', ['-C', SAMHALLE, 'log', '-1', '--format=%h %s', '--', 'verktyg/bok-grind.js'], { encoding: 'utf8' });
const andrad = spawnSync('git', ['-C', SAMHALLE, 'status', '--porcelain', '--', 'verktyg/bok-grind.js'], { encoding: 'utf8' });

const byt = (fran, till) => {
  if (k.split(fran).length !== 2) { console.error(`Samhällsbokens grind har ändrats: raden finns inte exakt en gång:\n  ${fran.split('\n')[0]}`); process.exit(2); }
  k = k.replace(fran, () => till);
};
// 1–2
byt("const ROT = path.resolve(__dirname, '..');", `const ROT = ${JSON.stringify(ROT)}; // PLUGG 1`);
byt("const MALL = path.join(ROT, 'mall', 'delkapitel', 'index.html');",
  "const MALL = path.join(ROT, 'kapitel', 'plugg', 'materia', 'materia-1', 'index.html'); // PLUGG 2: plugg-temasidor.js skriver mallen");
// 3
byt("function delkapitel() {\n  const ut = [];",
  "function delkapitel() {\n  const ut = [];\n  // PLUGG 3: kapitel/plugg/<kapitel>/<tema>/ med delkapitel.js, inga provböcker\n" +
  "  const pm = path.join(ROT, 'kapitel', 'plugg');\n" +
  "  for (const kap of fs.readdirSync(pm)) { const km = path.join(pm, kap); if (!fs.statSync(km).isDirectory()) continue;\n" +
  "    for (const d of fs.readdirSync(km)) { const mapp = path.join(km, d); if (fs.existsSync(path.join(mapp, 'delkapitel.js'))) ut.push({ namn: `plugg/${kap}/${d}`, mapp, prov: false }); } }\n" +
  "  return BARA ? ut.filter(d => d.namn.includes(BARA)) : ut;");
// 4–5
byt("if (!BARA || STROM_MAPPAR.some(m => m.includes(BARA))) {", "if (false) { // PLUGG 4: strömformatet och ordagrant är Samhällsbokens");
byt("for (const lage of [LAGEN[0], LAGEN[3]]) {\n      const r = await medOmkorning(() => provaSidorna(lage)",
  "for (const lage of []) { // PLUGG 5: Samhällsbokens startsida och kapitelindex\n      const r = await medOmkorning(() => provaSidorna(lage)");
// 6
byt("const chromeStad = require('./chrome-stad');", `const chromeStad = require(${JSON.stringify(path.join(SAMHALLE, 'verktyg', 'chrome-stad.js'))}); // PLUGG 6`);
// 7
byt("for (const [namn, kod] of Object.entries(FEL).filter(([n]) => !NEGATIV_BARA || n.includes(NEGATIV_BARA)))",
  "for (const [namn, kod] of Object.entries(FEL).filter(([n, x]) => /* PLUGG 7 */ !x.dk && (!NEGATIV_BARA || n.includes(NEGATIV_BARA))))");

// Den genererade grinden läggs i en egen mapp (verktyg/ där, så att __dirname-vägarna inte pekar in i Kemiboken)
const mapp = path.join(os.tmpdir(), 'kemi-plugg-grind', 'verktyg');
fs.mkdirSync(mapp, { recursive: true });
const ut = path.join(mapp, 'bok-grind.js');
fs.writeFileSync(ut, k);
console.log(`Samhällsbokens grind: ${KALLA}`);
console.log(`  ${git.stdout.trim() || '(git okänt)'}${andrad.stdout.trim() ? ' – MED ÄNDRINGAR SOM INTE ÄR COMMITTADE' : ''}, md5 ${md5}`);
console.log(`  körs med 7 byten för Plugg (// PLUGG i ${ut})\n`);
if (process.argv.includes('--torr')) { const c = spawnSync(process.execPath, ['--check', ut], { encoding: 'utf8' });
  console.log(c.status === 0 ? 'GRÖNT den genererade grinden går att läsa (--torr: inte körd)' : 'RÖTT  ' + c.stderr); process.exit(c.status); }
const r = spawnSync(process.execPath, [ut, ...process.argv.slice(2)], { stdio: 'inherit' });
process.exit(r.status === null ? 2 : r.status);
