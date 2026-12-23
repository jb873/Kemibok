// bok-kalla-koll.js – grinden för kopiorna av bokskalet: varje fil i js/bok/ har md5 som i js/bok/KALLA.md, och mappen har
// inga andra filer än de som står där (utom KALLA.md själv och licenserna). Kopian ändras aldrig här (KALLA.md).
// Samma prov för js/bok-plugg/, kopian av Samhällsbokens bokskal som bara Plugg inför slutprov använder (Joachim
// 2026-12-23, js/bok-plugg/KALLA.md).
//
//   node verktyg/bok-kalla-koll.js             slutkod 0 om kopian är orörd, annars 1 och filerna som skiljer
//   node verktyg/bok-kalla-koll.js --negativ   prövar att grinden fäller: en ändrad, en saknad och en extra fil
//                                              (i en kopia i OS-temp, js/bok/ rörs inte)
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto');
const ROT = path.join(__dirname, '..'), BOK = path.join(ROT, 'js', 'bok');
const KOPIOR = ['bok', 'bok-plugg'];

// Summan för filen som den ligger i git: textfilerna med LF (git kan checka ut dem med CRLF), typsnitten byte för byte.
const BINAR = /\.(ttf|otf|woff2?)$/i;
const md5 = fil => { let b = fs.readFileSync(fil); if (!BINAR.test(fil)) b = Buffer.from(b.toString('latin1').replace(/\r\n/g, '\n'), 'latin1');
  return crypto.createHash('md5').update(b).digest('hex'); };
function tabell(kalla) {
  const rader = [...kalla.matchAll(/^\| `([^`]+)` \| `([0-9a-f]{32})` \|$/gm)].map(m => [m[1], m[2]]);
  if (!rader.length) throw new Error('KALLA.md har ingen md5-tabell');
  return rader;
}
function filer(mapp, rel = '') {
  return fs.readdirSync(path.join(mapp, rel), { withFileTypes: true }).flatMap(d =>
    d.isDirectory() ? filer(mapp, path.posix.join(rel, d.name)) : [path.posix.join(rel, d.name)]);
}
// [fel] för mappen mot tabellen i dess KALLA.md
function prova(mapp) {
  const fel = [], rader = tabell(fs.readFileSync(path.join(mapp, 'KALLA.md'), 'utf8'));
  for (const [fil, summa] of rader) {
    const abs = path.join(mapp, fil);
    if (!fs.existsSync(abs)) { fel.push(`${fil} saknas`); continue; }
    const s = md5(abs);
    if (s !== summa) fel.push(`${fil} har ändrats (md5 ${s}, KALLA.md ${summa})`);
  }
  const kanda = new Set(rader.map(([f]) => f));
  for (const f of filer(mapp)) if (!kanda.has(f) && f !== 'KALLA.md' && !/(^|\/)(OFL|LICENS|LICENSE)[^/]*$/i.test(f))
    fel.push(`${f} står inte i KALLA.md`);
  return fel;
}

if (process.argv.includes('--negativ')) {
  const fall = [
    ['en ändrad fil', m => fs.appendFileSync(path.join(m, 'bok.js'), '\n// ändrad\n'), /bok\.js har ändrats/],
    ['en saknad fil', m => fs.rmSync(path.join(m, 'bok.css')), /bok\.css saknas/],
    ['en extra fil', m => fs.writeFileSync(path.join(m, 'extra.js'), ''), /extra\.js står inte i KALLA\.md/],
  ];
  let ok = true;
  for (const [namn, gor, vantat] of fall) {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'kemi-bokkalla-'));
    fs.cpSync(BOK, tmp, { recursive: true });
    if (prova(tmp).length) { console.log(`RÖTT  kopian i temp är inte orörd före provet (${namn})`); ok = false; }
    gor(tmp);
    const fel = prova(tmp), fallde = fel.some(f => vantat.test(f));
    console.log(`${fallde ? 'GRÖNT' : 'RÖTT '} grinden fäller ${namn}: ${fel.join('; ') || 'inget fel hittat'}`);
    ok = ok && fallde;
    fs.rmSync(tmp, { recursive: true, force: true });
  }
  process.exitCode = ok ? 0 : 1;
} else {
  for (const namn of KOPIOR) {
    const mapp = path.join(ROT, 'js', namn), fel = prova(mapp);
    if (fel.length) { console.log(`RÖTT  js/${namn}/ skiljer sig från KALLA.md:\n  ` + fel.join('\n  ')); process.exitCode = 1; }
    else console.log(`GRÖNT js/${namn}/ är orörd: ${tabell(fs.readFileSync(path.join(mapp, 'KALLA.md'), 'utf8')).length} filer med md5 som i KALLA.md`);
  }
}
