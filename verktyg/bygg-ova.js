// bygg-ova.js – övningssidan ova.html i de delkapitel som har ett byggverktyg (arbetsorder Byggverktyg, 2026-12-23).
//
//   node verktyg/bygg-ova.js           skriver ova.html i varje delkapitel med byggverktygsdata
//   node verktyg/bygg-ova.js --koll    skriver inget, säger om någon sida skiljer sig från det skriptet skulle skriva
//
// Fliken Öva fungerar som fliken Elevboken (js/bok/bok.js): har hjalpmedel.ova en adress visas sidan inbäddad
// (?embed=1) i fliken, under övningsböckernas kort om delkapitlet har några. ova.html byggs därför som elevbok.html
// (verktyg/bygg-elevbok.js): bokens stilmallar, hero-bannern när sidan öppnas för sig, och bara övningarna inbäddad.
// Byggverktygen står i ordningen Atombyggaren, Bindningsbyggaren, Balanseraren, var och en med sina uppdrag i
// delkapitlets data/<verktyg>.json. Adressen ova: { href: 'ova.html' } skrivs för hand i delkapitel.js.
// Har delkapitlet en Öva-sida med övningsböcker (ova/index.html, verktyg/bygg-ova-uppgifter.js; M2 Atomen 2026-12-29) är
// fliken Öva den sidan (ova: { href: 'ova/index.html' }), och ova.html öppnas från dess kort Atombyggaren: då heter sidan
// efter verktyget, brödsmulorna går via Öva och en länk leder tillbaka till Öva (inbäddad stannar den i fliken).
'use strict';
const fs = require('fs'), path = require('path');
const ROT = path.resolve(__dirname, '..');
const KOLL = process.argv.includes('--koll');
const ROMERSK = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
const VERKTYG = [{ id: 'atombyggaren', namn: 'Atombyggaren', js: ['atombyggaren-logik.js', 'atombyggaren.js'] },
  { id: 'bindningsbyggaren', namn: 'Bindningsbyggaren', js: ['bindningsbyggaren-logik.js', 'bindningsbyggaren.js'] }];

let skrivna = 0, skiljer = 0;
const fel = [];
for (const kap of fs.readdirSync(path.join(ROT, 'kapitel'))) {
  const KAP = path.join(ROT, 'kapitel', kap, 'delkapitel');
  if (!fs.existsSync(KAP)) continue;
  for (const mapp of fs.readdirSync(KAP)) {
    const dir = path.join(KAP, mapp), dkjs = path.join(dir, 'delkapitel.js');
    if (!fs.existsSync(dkjs)) continue;
    const verktyg = VERKTYG.filter(v => fs.existsSync(path.join(dir, 'data', v.id + '.json')));
    if (!verktyg.length) continue;
    let info = null;
    new Function('Bok', fs.readFileSync(dkjs, 'utf8'))({ delkapitel: x => { info = x; } });
    const ova = info.hjalpmedel && info.hjalpmedel.ova;
    const ovaSida = fs.existsSync(path.join(dir, 'ova', 'index.html')), href = ovaSida ? 'ova/index.html' : 'ova.html';
    if (!ova || ova.href !== href) fel.push(`${kap}/${mapp}: delkapitel.js saknar hjalpmedel.ova = { href: '${href}' }`);
    const namn = ovaSida ? verktyg.map(v => v.namn).join(', ') : 'Öva';
    const smula = info.smulor[info.smulor.length - 1];
    const kapNamn = typeof smula === 'string' ? smula : smula.text;
    const delar = verktyg.map(v => `  <section class="ova-del" aria-label="${v.namn}">
    <div class="${v.id}" data-uppdrag="data/${v.id}.json"></div>
  </section>`).join('\n');
    const skript = verktyg.flatMap(v => v.js).map(f => `<script src="../../../../js/byggverktyg/${f}"></script>`).join('\n');
    const html = `<!DOCTYPE html>
<html lang="sv">
<!-- Öva för Avsnitt ${ROMERSK[info.nummer]}. ${info.titel}: byggverktygen (js/byggverktyg/) med delkapitlets uppdrag i data/.
     Fliken Öva på delkapitlets sida öppnar sidan inbäddad (?embed=1): då visas bara övningarna. Inget sparas.
     Skriven av verktyg/bygg-ova.js – ändra där. -->
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${namn} – ${info.titel}</title>
<script>
  // Inbäddad (fliken Öva): bara övningarna – klassen sätts innan sidan ritas
  if (/[?&]embed=1(&|$)/.test(location.search)) document.documentElement.classList.add('inbaddad');
</script>
<link rel="stylesheet" href="../../../../js/bok/bok.css">
<link rel="stylesheet" href="../../../../js/bok-kemi/bok-kemi.css">
<link rel="stylesheet" href="../../../../css/byggverktyg.css">
</head>
<body>
<header class="hero-banner">
  <div class="hero-inner">
    <nav class="brodsmulor" aria-label="Brödsmulor">
      <a href="../../../../index.html">Kemi</a><span class="skiljare" aria-hidden="true">›</span>
      <a href="../../index.html">${kapNamn}</a><span class="skiljare" aria-hidden="true">›</span>
      <a href="index.html"><span class="nr">${info.nummer}</span>. ${info.titel}</a><span class="skiljare" aria-hidden="true">›</span>
${ovaSida ? `      <a href="ova/index.html">Öva</a><span class="skiljare" aria-hidden="true">›</span>
` : ''}      <span class="aktuell" aria-current="page">${namn}</span>
    </nav>
    <span class="avsnitt-label">Avsnitt ${ROMERSK[info.nummer]}</span>
    <h1>${namn}</h1>
    <p class="subtitel">— ${info.titel} —</p>
  </div>
</header>
<main class="sida ova-sida">
${ovaSida ? `  <p class="ova-tillbaka"><a href="ova/index.html" data-inbaddad>Tillbaka till Öva</a></p>
` : ''}${delar}
  <p class="footnote">Kemi · ${kapNamn}</p>
</main>
${ovaSida ? `<script>
  // Inbäddad: länken tillbaka stannar i fliken
  if (document.documentElement.classList.contains('inbaddad'))
    document.querySelectorAll('a[data-inbaddad]').forEach(a => { a.href += '?embed=1'; });
</script>
` : ''}${skript}
</body>
</html>
`;
    const fil = path.join(dir, 'ova.html');
    const fore = fs.existsSync(fil) ? fs.readFileSync(fil, 'utf8').replace(/\r/g, '') : null;
    skrivna++;
    if (fore === html) continue;
    skiljer++;
    if (KOLL) console.log(`skiljer sig: ${path.relative(ROT, fil)}`);
    else fs.writeFileSync(fil, html);
  }
}
if (fel.length) { console.log('FEL:\n  ' + fel.join('\n  ')); process.exitCode = 1; }
console.log(`${skrivna} övningssidor, ${skiljer} ${KOLL ? 'skiljer sig' : 'skrivna om'}`);
if (KOLL && skiljer) process.exitCode = 1;
