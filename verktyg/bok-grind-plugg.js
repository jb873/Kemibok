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
//   8. godtagna avvikelser: tunna sidor som Joachim har godtagit (GODTAGNA nedan) ger inte rött och skrivs ut som
//      "godtagen (undantagslistan)" med datum och beslut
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
// Godtagna avvikelser (Regel Kontroller och grind, punkt 5, Joachim 2026-12-27): när Joachim har godtagit en avvikelse,
// till exempel en tunn sida, skrivs den in här med datum och beslut. Då ger den inte rött igen och behöver inte frågas om.
// En post gäller ett delkapitel (namnet som grinden skriver det), en bok och sidorna i grindens numrering i varje mått:
// 633 = Chromebook i fönstret, 768 = Chromebook i helskärm, mobil = mobilen ("det här fönstret" räknas som läget som körs).
// Flyttas sidan (ett annat sidnummer) ger den rött igen och prövas på nytt.
const GODTAGNA = [
  { dk: 'plugg/materia/materia-1', bok: 'NP-uppgifter', sidor: { 633: [43] }, datum: '2026-12-24',
    beslut: 'sida 43 i NP Materia 1 godtagen (matchningsuppgiften flyttar hel till nästa sida; bokskalets regel)' },
  { dk: 'plugg/organisk-kemi/organisk-1', bok: 'Uppgifter', sidor: { 633: [7], 768: [19], mobil: [14] }, datum: '2026-12-25',
    beslut: 'Organisk fråga 7 (a): tunna sidor där motorn flyttar ett helt flerval eller en källtext till nästa sida godtas' },
  { dk: 'plugg/organisk-kemi/organisk-1', bok: 'NP-uppgifter', sidor: { 633: [15, 57], 768: [15, 57] }, datum: '2026-12-25',
    beslut: 'Organisk fråga 7 (a): tunna sidor där motorn flyttar ett helt flerval till nästa sida godtas' },
  { dk: 'plugg/vetenskapligt-arbete/va-1', bok: 'NP-uppgifter', sidor: { 633: [123], 768: [121], mobil: [91] }, datum: '2026-12-27',
    beslut: 'VA: faktarutan Protein i vt14:10 delas över två sidor, godtagen (samma slag som Organisk fråga 7)' },
  { dk: 'plugg/vetenskapligt-arbete/va-1', bok: 'Uppgifter', sidor: { 768: [67] }, datum: '2026-12-27',
    beslut: 'VA: sidan före faktabladet i uppgift 15 (faktabladet delat i tre), godtagen' }
];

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

// 8. godtagna avvikelser: efter rubrikregeln tas de tunna sidorna i GODTAGNA bort ur problemen (och PLATS räknas om), och
// de skrivs ut efter problemen
byt("  const riktiga = res.kontroller.filter(x => !x.hoppat), nav = riktiga.filter(x => x.ok).length;",
  "  // PLUGG 8: godtagna avvikelser (GODTAGNA i bok-grind-plugg.js)\n" +
  `  const GODTAGNA = ${JSON.stringify(GODTAGNA)};\n` +
  "  if (res.kontroll && res.kontroll.problem.length) {\n" +
  "    const mattet = m => m === 'Chromebook i fönstret' ? '633' : m === 'Chromebook i helskärm' ? '768' : /^mobilen/.test(m) || lage.mobil ? 'mobil' : lage.H === 633 ? '633' : '768';\n" +
  "    const post = p => { const m = TUNN_RAD.exec(p); if (!m) return null; const bok = (/”(.*)”/.exec(m[1]) || [])[1];\n" +
  "      return GODTAGNA.find(g => g.dk === dk.namn && g.bok === bok && (g.sidor[mattet(m[2])] || []).includes(+m[3])) || null; };\n" +
  "    res.godtagnaPlugg = res.kontroll.problem.filter(post).map(p => `${p} – ${post(p).datum}: ${post(p).beslut}`);\n" +
  "    if (res.godtagnaPlugg.length) {\n" +
  "      res.kontroll.problem = res.kontroll.problem.filter(p => !post(p));\n" +
  "      const forStora = Object.values(res.kontroll.nivaer).some(x => typeof x === 'object' && Object.values(x.matt).some(m => m.for_stora.length));\n" +
  "      res.kontroll.gron = !res.kontroll.problem.length && !forStora;\n" +
  "    }\n" +
  "  }\n" +
  "  const riktiga = res.kontroller.filter(x => !x.hoppat), nav = riktiga.filter(x => x.ok).length;");
byt("      if (r.kontroll) r.kontroll.problem.forEach(p => console.log(`       problem: ${p}`));",
  "      if (r.kontroll) r.kontroll.problem.forEach(p => console.log(`       problem: ${p}`));\n" +
  "      (r.godtagnaPlugg || []).forEach(p => console.log(`       godtagen (undantagslistan): ${p}`)); // PLUGG 8");

// Den genererade grinden läggs i en egen mapp (verktyg/ där, så att __dirname-vägarna inte pekar in i Kemiboken)
const mapp = path.join(os.tmpdir(), 'kemi-plugg-grind', 'verktyg');
fs.mkdirSync(mapp, { recursive: true });
const ut = path.join(mapp, 'bok-grind.js');
fs.writeFileSync(ut, k);
console.log(`Samhällsbokens grind: ${KALLA}`);
console.log(`  ${git.stdout.trim() || '(git okänt)'}${andrad.stdout.trim() ? ' – MED ÄNDRINGAR SOM INTE ÄR COMMITTADE' : ''}, md5 ${md5}`);
console.log(`  körs med 8 byten för Plugg (// PLUGG i ${ut})\n`);
if (process.argv.includes('--torr')) { const c = spawnSync(process.execPath, ['--check', ut], { encoding: 'utf8' });
  console.log(c.status === 0 ? 'GRÖNT den genererade grinden går att läsa (--torr: inte körd)' : 'RÖTT  ' + c.stderr); process.exit(c.status); }
const r = spawnSync(process.execPath, [ut, ...process.argv.slice(2)], { stdio: 'inherit' });
process.exit(r.status === null ? 2 : r.status);
