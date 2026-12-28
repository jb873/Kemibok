// bok-grind-kemi.js – Fysikbokens grind (verktyg/bok-grind.js) körd på kemins läs-sidor (Joachim 2026-12-10, sätt b).
//
//   node verktyg/bok-grind-kemi.js              alla läs-sidor (kapitel/*/delkapitel/* med Bok.delkapitel) i fyra lägen
//   node verktyg/bok-grind-kemi.js --bara=kretslopp   bara de delkapitel vars namn innehåller texten
//   node verktyg/bok-grind-kemi.js --hel        hela grinden: alla delkapitel, med tidsmätningen (utan --hel mäts inga
//                                               tider, och --hel går inte med --bara; Joachim 2026-12-27)
//   node verktyg/bok-grind-kemi.js --negativ    negativ verifiering: felen läggs in med flit och grinden ska bli röd
//   node verktyg/bok-grind-kemi.js --torr       skriver bara den genererade grinden (ingen Chrome): prövar att bytena går
//   (övriga flaggor, t.ex. --bilder och --visa, går vidare till Fysikens grind)
//
// Grinden kopieras inte hit. Skriptet läser Fysikbokens grind från disken vid varje körning, byter ett fåtal rader och
// kör resultatet, så att kemin alltid prövas med samma grind som Fysikboken. Varje byte är märkt // KEMI i den
// genererade filen, och skriptet stannar med ett fel om en rad inte finns exakt en gång (då har Fysikens grind
// ändrats, och bytet här måste ses över).
//
// Fysikboken söks i ../../Fysik (bredvid GitHub-mappen) eller där miljövariabeln FYSIK pekar.
//
// Bytena:
//   1. roten är Kemiboken
//   2. mallen är kemins index.html (skriven av verktyg/bygg-bok.js, lika i alla läs-sidor)
//   3. delkapitlen: kapitel/<kapitel>/delkapitel/<delkapitel>/ med Bok.delkapitel( i delkapitel.js; inga provböcker
//   4. strömformatet och texterna ordagrant: Fysikens texter och källor – hoppas över
//   5. Kraft och rörelses ordning: Fysikens kapitel – hoppas över
//   6. startsidan och kapitelindexet: Fysikens startsida – hoppas över
//   7. elevboken: kemins prefix för elevens svar (kemi-elev-) i stället för fysikens (fys-elev-); provet körs för de
//      delkapitel som har en elevbok.html med data/fragor.json bredvid (Materia, Joachim 2026-12-17). Provet att
//      geografins frågor ritas som förut kräver Fysikens verktyg/elevbok-geografi och hoppas därför över.
//   8. --negativ: bara felen som inte kräver ett visst Fysikdelkapitel (provboken m.fl., dk i grindens FEL)
//   9. Chrome stängs med Browser.close och dödas (efter sitt eget process-id) bara om den inte avslutats inom tio
//      sekunder: en dödad Chrome lämnar en atom i Windows globala atomtabell, och när den är full slutar Print Screen
//      fungera (Joachim 2026-12-27; Samhällsbokens chrome-stad.js gör samma sak). Gör Fysikens grind det själv
//      (Browser.close finns i den), hoppas bytet över

//  10. tidsmätningen (brytningen och bladvändningen) bara i hela grinden (--hel) och i --negativ
// Allt som prövar läs-sidorna är oförändrat: navigeringsscenariot (hubben med hero-bannern, flikarna, texterna och
// nivåerna, öppna, bläddra, innehåll, Esc, ✕, bakåt, adresser, läsplatsen), tomma sidor, bladvändningen, brytningens
// tider och kontrolläget.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto');
const { spawnSync } = require('child_process');

const ROT = path.resolve(__dirname, '..');
const FYSIK = process.env.FYSIK || path.resolve(ROT, '..', '..', 'Fysik');
const KALLA = path.join(FYSIK, 'verktyg', 'bok-grind.js');
if (!fs.existsSync(KALLA)) { console.error(`Fysikbokens grind finns inte: ${KALLA} (sätt FYSIK till Fysikbokens mapp)`); process.exit(2); }

// Tidsmätningen bara i hela grinden (regeln Kontroller och grind, punkt 2 och 4; Joachim 2026-12-27) och i --negativ,
// där felen med tider ska fällas
const HEL = process.argv.includes('--hel') || process.argv.some(a => a === '--negativ' || a.startsWith('--negativ='));
if (process.argv.includes('--hel') && process.argv.some(a => a.startsWith('--bara='))) {
  console.error('--hel är hela grinden (alla delkapitel, med tidsmätningen) och går inte med --bara'); process.exit(2); }

let k = fs.readFileSync(KALLA, 'utf8');
const md5 = crypto.createHash('md5').update(k.replace(/\r\n/g, '\n')).digest('hex');
const git = spawnSync('git', ['-C', FYSIK, 'log', '-1', '--format=%h %s', '--', 'verktyg/bok-grind.js'], { encoding: 'utf8' });
const andrad = spawnSync('git', ['-C', FYSIK, 'status', '--porcelain', '--', 'verktyg/bok-grind.js'], { encoding: 'utf8' });

const byt = (fran, till) => {
  if (k.split(fran).length !== 2) { console.error(`Fysikens grind har ändrats: raden finns inte exakt en gång:\n  ${fran.split('\n')[0]}`); process.exit(2); }
  k = k.replace(fran, () => till);
};
// 1–2
byt("const ROT = path.resolve(__dirname, '..');", `const ROT = ${JSON.stringify(ROT)}; // KEMI 1`);
byt("const MALL = path.join(ROT, 'mall', 'delkapitel', 'index.html');",
  "const MALL = path.join(ROT, 'kapitel', 'materia', 'delkapitel', 'materia-energi-forandring', 'index.html'); // KEMI 2: bygg-bok.js skriver mallen");
// 3
byt("function delkapitel() {\n  const ut = [];",
  "function delkapitel() {\n  const ut = [];\n  // KEMI 3: kapitel/<kapitel>/delkapitel/<delkapitel>/ med Bok.delkapitel (inte de äldre sidorna), inga provböcker\n" +
  "  for (const kap of fs.readdirSync(path.join(ROT, 'kapitel'))) { const dm = path.join(ROT, 'kapitel', kap, 'delkapitel'); if (!fs.existsSync(dm)) continue;\n" +
  "    for (const d of fs.readdirSync(dm)) { const mapp = path.join(dm, d), f = path.join(mapp, 'delkapitel.js');\n" +
  "      if (fs.existsSync(f) && fs.readFileSync(f, 'utf8').includes('Bok.delkapitel(')) ut.push({ namn: `${kap}/${d}`, mapp, prov: false }); } }\n" +
  "  return BARA ? ut.filter(d => d.namn.includes(BARA)) : ut;");
// 4–7
byt("if (!BARA || STROM_MAPPAR.some(m => m.includes(BARA))) {", "if (false) { // KEMI 4: strömformatet och ordagrant är Fysikens");
byt("if (!BARA || ['kraft_och_rorelse', 'atomen_repetition',", "if (false && ['kraft_och_rorelse', 'atomen_repetition', // KEMI 5\n");
byt("for (const lage of [LAGEN[0], LAGEN[3]]) {\n      const r = await medOmkorning(() => provaSidorna(lage)",
  "for (const lage of []) { // KEMI 6: Fysikens startsida och kapitelindex\n      const r = await medOmkorning(() => provaSidorna(lage)");
byt("const ELEV_PREFIX = 'fys-elev-';", "const ELEV_PREFIX = 'kemi-elev-'; // KEMI 7: kemins prefix för elevens svar");
// 8
byt("for (const [namn, kod] of Object.entries(FEL).filter(([n]) => !NEGATIV_BARA || n.includes(NEGATIV_BARA)))",
  "for (const [namn, kod] of Object.entries(FEL).filter(([n, x]) => /* KEMI 8 */ !x.dk && (!NEGATIV_BARA || n.includes(NEGATIV_BARA))))");

// 9 (hoppas över när Fysikens grind själv stänger Chrome med Browser.close; Joachim 2026-12-28: samma stängning i alla repon)
if (!k.includes("method: 'Browser.close'")) byt("    if (proc.exitCode === null && proc.signalCode === null) {\n      proc.kill();",
  "    if (proc.exitCode === null && proc.signalCode === null) { // KEMI 9: Browser.close först (atomtabellen)\n" +
  "      try { const v = await hamtaJson(`http://127.0.0.1:${port}/json/version`), b = new WebSocket(v.webSocketDebuggerUrl);\n" +
  "        await Promise.race([new Promise((ok, fel) => { b.onopen = ok; b.onerror = fel; }), vanta(3000)]);\n" +
  "        if (b.readyState === 1) b.send(JSON.stringify({ id: 1, method: 'Browser.close' }));\n" +
  "        await Promise.race([new Promise(r => proc.once('exit', r)), vanta(10000)]); try { b.close(); } catch (e) { /* stängd */ }\n" +
  "      } catch (e) { /* Chrome svarar inte: den dödas nedan, efter sitt eget process-id */ }\n" +
  "    }\n" +
  "    if (proc.exitCode === null && proc.signalCode === null) {\n      proc.kill();");

// 10. tidsmätningen bara i hela grinden: brytningens prov och bladvändningens tidtagning hoppas över (en rad säger det)
byt("const BARA = (process.argv.find(a => a.startsWith('--bara=')) || '').slice(7);",
  "const BARA = (process.argv.find(a => a.startsWith('--bara=')) || '').slice(7);\n" +
  `const HEL_KEMI = ${HEL}; // KEMI 10: tidsmätningen bara i hela grinden (--hel) och i --negativ`);
byt("  if (batteri()) k.push({ namn: 'blad: tidtagning med CPU:n strypt 6 gånger – ej mätt (datorn går på batteri)', ok: true, detalj: '' });",
  "  if (!HEL_KEMI || batteri()) k.push({ namn: 'blad: tidtagning med CPU:n strypt 6 gånger – ej mätt (' + (HEL_KEMI ? 'datorn går på batteri' : 'ändringskörning; tiderna mäts i hela grinden, --hel') + ')', ok: true, detalj: '' }); // KEMI 10");
byt("    await c.send('Emulation.setCPUThrottlingRate', { rate: 6 });\n    res.brytTid = await c.ev('Bok.brytTid(5)');",
  "    if (HEL_KEMI) { // KEMI 10: brytningens tider bara i hela grinden\n" +
  "    await c.send('Emulation.setCPUThrottlingRate', { rate: 6 });\n    res.brytTid = await c.ev('Bok.brytTid(5)');");
byt("      ok: !over.length, detalj: over.map(b => `${b.bok} median ${b.median} ms (max ${b.max})`).join(', ') });\n    if (BILDER)",
  "      ok: !over.length, detalj: over.map(b => `${b.bok} median ${b.median} ms (max ${b.max})`).join(', ') });\n    } // KEMI 10\n    if (BILDER)");

// Den genererade grinden läggs i en egen mapp (verktyg/ där, så att __dirname-vägarna inte pekar in i Kemiboken)
const mapp = path.join(os.tmpdir(), 'kemi-bok-grind', 'verktyg');
fs.mkdirSync(mapp, { recursive: true });
const ut = path.join(mapp, 'bok-grind.js');
fs.writeFileSync(ut, k);
console.log(`Fysikbokens grind: ${KALLA}`);
console.log(`  ${git.stdout.trim() || '(git okänt)'}${andrad.stdout.trim() ? ' – MED ÄNDRINGAR SOM INTE ÄR COMMITTADE' : ''}, md5 ${md5}`);
console.log(`  körs med 10 byten för kemin (// KEMI i ${ut}); tidsmätningen ${HEL ? 'på (hela grinden)' : 'av (ändringskörning; hela grinden med --hel)'}\n`);
if (process.argv.includes('--torr')) { const c = spawnSync(process.execPath, ['--check', ut], { encoding: 'utf8' });   // som Plugg-grinden
  console.log(c.status === 0 ? 'GRÖNT den genererade grinden går att läsa (--torr: inte körd)' : 'RÖTT  ' + c.stderr); process.exit(c.status); }
const r = spawnSync(process.execPath, [ut, ...process.argv.slice(2)], { stdio: 'inherit' });
process.exit(r.status === null ? 2 : r.status);
