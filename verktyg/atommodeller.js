// atommodeller.js – genererar img/repetition/atommodell-kol.svg och atom-och-jon.svg
// Bohr-modeller som SVG (AI-bildgeneratorn klarar inte entydig elektronplacering).
// Kör: node verktyg/atommodeller.js   Färger och regler enligt Joachims spec 2026-09-12:
// proton #C64B3A med vitt +, neutron #8A8A8A, elektron #3D6BA8 med vitt −,
// banor #2d4a35 3px utan fyllning, transparent bakgrund, elektroner med lika vinkelsteg.
// Verifiering: rendera i Chromium via verktyg/verifiera.js (900 px bredd); skärmbilder sparas inte i repot.
//
// STATUS 2026-09-13: de genererade SVG-filerna togs bort ur repot (commit 79841c2) –
// avsnittens atommodeller är AI-genererade webp i delkapitel/repetition/img/. Ingen sida
// använder generatorns utdata just nu. Behålls för framtida atommodeller där
// elektronplacering måste vara entydig; skriver till img/repetition/ vid körning.
'use strict';
const fs = require('fs'), path = require('path');
const UT = path.join(__dirname, '..', 'img', 'repetition');   // körs från valfri cwd
const F = { proton: '#C64B3A', neutron: '#8A8A8A', elektron: '#3D6BA8', bana: '#2d4a35' };
const r2 = n => Math.round(n * 100) / 100;

// Hexagonal tätpackning: de N gitterpunkter som ligger närmast mitten – ger en
// kompakt klump utan spikar. Partiklarna ritas med lätt överlapp (gitteravstånd 1.8·r – hålen i packningen stängs, tecknen förblir fria).
function packning(antal, r) {
  const d = 1.8 * r, pts = [];
  for (let i = -5; i <= 5; i++) for (let j = -5; j <= 5; j++) {
    const x = d * (i + j / 2), y = d * j * Math.sqrt(3) / 2;
    pts.push({ x, y, dist: Math.hypot(x, y), v: Math.atan2(y, x) });
  }
  pts.sort((a, b) => (a.dist - b.dist) || (a.v - b.v));
  return pts.slice(0, antal);
}

// Valfritt (o, tillagt 2026-12-08 för kemibokens delkapitel 2; utan o blir utdata byte för byte som förut):
//   o.typer    ['p'|'n', …] i packningsordning (inifrån och ut) – samma lägen i flera steg, bara en partikel byter typ
//   o.markera  { index: färg } – en fylld cirkel bakom partikeln (som den gula markeringen i KOMPONENTER 9.5)
//   o.tecken   tjockleken på + och − (standard 2); o.kant kantens tjocklek (standard 1.5)
function karna(cx, cy, protoner, neutroner, r, o = {}) {
  // typ tilldelas i närhetsordning (blandad klump), men ritas UTIFRÅN OCH IN så att
  // inre partiklar ligger överst och inget tecken täcks av en granne
  const pos = packning(protoner + neutroner, r);
  let p = protoner, n = neutroner, ut = '';
  const typer = o.typer || pos.map((q, i) => { let typ; if (p && n) { typ = (i % 2 === 0) ? 'p' : 'n'; } else { typ = p ? 'p' : 'n'; } if (typ === 'p') { p--; } else { n--; } return typ; });
  const markera = o.markera || {}, tecken = o.tecken || 2, kant = o.kant || 1.5;
  pos.map((q, i) => ({ q, i, typ: typer[i] })).reverse().forEach(({ q, i, typ }) => {
    const x = r2(cx + q.x), y = r2(cy + q.y);
    if (markera[i]) ut += `    <circle class="markering" data-markerad="${typ === 'p' ? 'proton' : 'neutron'}" cx="${x}" cy="${y}" r="${r2(r + 3.2)}" fill="${markera[i]}"/>\n`;
    ut += `    <circle class="${typ === 'p' ? 'proton' : 'neutron'}" cx="${x}" cy="${y}" r="${r}" fill="${typ === 'p' ? F.proton : F.neutron}" stroke="#fff" stroke-width="${kant}"${markera[i] ? ' data-markerad="1"' : ''}/>\n`;
    if (typ === 'p') {
      const a = r * 0.5;
      ut += `    <path d="M${r2(x - a)} ${y}H${r2(x + a)}M${x} ${r2(y - a)}V${r2(y + a)}" stroke="#fff" stroke-width="${tecken}" stroke-linecap="round"/>\n`;
    }
  });
  return ut;
}

// o.markera { index: färg } och o.tecken/o.kant som i karna; o.lagen [[x, y], …] ritar elektronerna på givna lägen
// (utan skal) i stället för jämnt på cirkeln med radien R
function elektroner(cx, cy, R, antal, r, startGrader, o = {}) {
  let ut = '';
  const markera = o.markera || {}, tecken = o.tecken || 2, kant = o.kant || 1.5;
  for (let i = 0; i < antal; i++) {
    const v = ((startGrader + (360 / antal) * i) * Math.PI) / 180;
    const x = r2(o.lagen ? o.lagen[i][0] : cx + R * Math.cos(v)), y = r2(o.lagen ? o.lagen[i][1] : cy + R * Math.sin(v)), a = r * 0.5;
    if (markera[i]) ut += `    <circle class="markering" data-markerad="elektron" cx="${x}" cy="${y}" r="${r2(r + 3.2)}" fill="${markera[i]}"/>\n`;
    ut += `    <circle class="elektron" data-bana="${R}" cx="${x}" cy="${y}" r="${r}" fill="${F.elektron}" stroke="#fff" stroke-width="${kant}"${markera[i] ? ' data-markerad="1"' : ''}/>\n`;
    ut += `    <path d="M${r2(x - a)} ${y}H${r2(x + a)}" stroke="#fff" stroke-width="${tecken}" stroke-linecap="round"/>\n`;
  }
  return ut;
}

function banor(cx, cy, radier) {
  return radier.map(R => `    <circle class="bana" cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${F.bana}" stroke-width="3"/>\n`).join('');
}

// Modell: {cx, cy, p, n, rK (kärnpartikelradie), skal: [{R, e, start}], rE}
function modell(m, titel) {
  return `  <g aria-label="${titel}">\n` + banor(m.cx, m.cy, m.skal.map(s => s.R)) +
    karna(m.cx, m.cy, m.p, m.n, m.rK) +
    m.skal.map(s => elektroner(m.cx, m.cy, s.R, s.e, m.rE, s.start)).join('') + `  </g>\n`;
}

// ---------- Molekyler som pinn-kul- och kalottmodell (tillagt 2026-12-08 för kemibokens kapitel 1, delkapitel 3) ----------
// Färgerna är bokens dämpade CPK-färger (KOMPONENTER 9.1): väte, kol, syre och kväve som i strukturformlerna (9.5),
// natrium #9b7cc4 och klor #6a9e4f som jonerna i Neutralisation och Salter (Joachim 2026-09-13), svavel #d4c04a som i
// Salter. Järn ur tabellen i 9.1 (#E06633, ordern för delkapitel 3).
// Pinn-kul som Repetitionens kulpinnmodell (bilder-svg.js): grå pinnar mellan kulorna, kulorna med kontur #2d4a35.
// Bindningarna ritas som de är (Joachim 2026-12-09): dubbelpinne i O₂ och mellan C och O i CO₂, trippelpinne i N₂, så
// att bilderna stämmer med strukturformlerna (syre två streck, kol fyra). Flera pinnar är parallella och smalare.
// Kalott: kulorna går in i varandra, ingen pinne; mittatomen ritas först, de yttre ovanpå.
const ATOMFARG = { H: '#f5f0e4', C: '#3a3a3a', N: '#3D6BA8', O: '#C0392B', S: '#d4c04a', Cl: '#6a9e4f', Fe: '#E06633', Na: '#9b7cc4' };
const ATOMRADIE = { H: 0.62, C: 1, N: 0.95, O: 0.93, S: 1.15, Cl: 1.15, Fe: 1.05, Na: 1.2 };   // i kolatomens radie
const PINNE = 0.85, KALOTT = 0.65, PINNFARG = '#8A8A8A', KONTUR = '#2d4a35';
// Geometri: mittatomen (index 0) i origo, de bundna atomerna i riktningarna nedan (grader, 0 = höger, 90 = nedåt) och
// bindningens ordning (1 om den saknas). CO och SO₃ ritas bara som kalottmodeller (C3) och har ingen ordning angiven.
const GEOMETRI = {
  H2: ['H', [['H', 0]]], O2: ['O', [['O', 0, 2]]], N2: ['N', [['N', 0, 3]]], CO: ['C', [['O', 0]]],
  H2O: ['O', [['H', 90 + 52.25], ['H', 90 - 52.25]]],            // 104,5° mellan bindningarna, väteatomerna nedåt
  CO2: ['C', [['O', 180, 2], ['O', 0, 2]]], SO3: ['S', [['O', -90], ['O', 150], ['O', 30]]],
  CCl4: ['C', [['Cl', -90], ['Cl', 180], ['Cl', 0], ['Cl', 90]]],  // som strukturformeln: kors (plant)
};
// atomerna med absoluta lägen: o.skala (enheter per kolradie), o.vrid (grader), o.kalott
function molekylAtomer(formel, cx, cy, o = {}) {
  const s = o.skala || 10, [mitt, yttre] = GEOMETRI[formel], vr = (o.vrid || 0) * Math.PI / 180;
  const rm = ATOMRADIE[mitt] * s, at = [{ t: mitt, x: 0, y: 0, r: rm }];
  yttre.forEach(([t, g, n = 1]) => { const r = ATOMRADIE[t] * s, d = o.kalott ? KALOTT * (rm + r) : rm + r + PINNE * s, v = g * Math.PI / 180;
    at.push({ t, x: d * Math.cos(v), y: d * Math.sin(v), r, n }); });
  // tvåatomiga molekyler centreras mitt emellan atomerna
  const fx = at.length === 2 ? at[1].x / 2 : 0, fy = at.length === 2 ? at[1].y / 2 : 0;
  return at.map(a => { const x = a.x - fx, y = a.y - fy;
    return { t: a.t, r: r2(a.r), n: a.n, x: r2(cx + x * Math.cos(vr) - y * Math.sin(vr)), y: r2(cy + x * Math.sin(vr) + y * Math.cos(vr)) }; });
}
const atomKula = (x, y, t, r, extra = '') => `    <circle class="atom" data-atom="${t}" cx="${r2(x)}" cy="${r2(y)}" r="${r2(r)}" fill="${ATOMFARG[t]}" stroke="${KONTUR}" stroke-width="1.2"${extra ? ' ' + extra : ''}/>\n`;
// en molekyl som <g data-molekyl="H2O"> (kalott: data-kalott="1"); bindningarna går från mittatomen till var och en av
// de andra, varje pinne med data-bindning (vilken atom) och data-ordning (1, 2 eller 3)
function molekyl(cx, cy, formel, o = {}) {
  const at = molekylAtomer(formel, cx, cy, o), s = o.skala || 10;
  let ut = `  <g data-molekyl="${formel}"${o.kalott ? ' data-kalott="1"' : ''}${o.extra ? ' ' + o.extra : ''}>\n`;
  if (!o.kalott) at.slice(1).forEach((a, k) => {
    const n = a.n || 1, w = s * [0.3, 0.24, 0.2][n - 1], dx = a.x - at[0].x, dy = a.y - at[0].y, l = Math.hypot(dx, dy), px = -dy / l, py = dx / l;
    for (let j = 0; j < n; j++) { const f = (j - (n - 1) / 2) * 2 * w;
      ut += `    <line class="pinne" data-bindning="${k + 1}" data-ordning="${n}" x1="${r2(at[0].x + px * f)}" y1="${r2(at[0].y + py * f)}" x2="${r2(a.x + px * f)}" y2="${r2(a.y + py * f)}" stroke="${PINNFARG}" stroke-width="${r2(w)}" stroke-linecap="round"/>\n`; } });
  // o.mittOverst (kalott): mittatomen ritas sist, så att den syns och går att räkna (C3)
  (o.mittOverst ? [...at.slice(1), at[0]] : at).forEach(a => { ut += atomKula(a.x, a.y, a.t, a.r); });
  return ut + '  </g>\n';
}

module.exports = { packning, karna, elektroner, banor, modell, F, r2, ATOMFARG, ATOMRADIE, molekylAtomer, molekyl, atomKula };

if (require.main === module) {
// ---------- Kol ----------
{
  const W = 260, c = 130;
  const kol = { cx: c, cy: c, p: 6, n: 6, rK: 9, rE: 8, skal: [{ R: 62, e: 2, start: -90 }, { R: 112, e: 4, start: -45 }] };
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${W}" width="${W}" height="${W}" role="img" aria-labelledby="t">
  <title id="t">Kolatom: kärna med 6 protoner och 6 neutroner, 2 elektroner på inre banan och 4 på yttre</title>
${modell(kol, 'Kolatom')}</svg>
`;
  fs.mkdirSync(UT, { recursive: true });
  fs.writeFileSync(path.join(UT, 'atommodell-kol.svg'), svg);
}

// ---------- Natriumatom och natriumjon ----------
{
  const H = 350, halv = 350, c = 175;
  const skalNa = [{ R: 80, e: 2, start: -90 }, { R: 122, e: 8, start: -67.5 }, { R: 162, e: 1, start: -90 }];
  const skalJon = [{ R: 80, e: 2, start: -90 }, { R: 122, e: 8, start: -67.5 }, { R: 162, e: 0, start: -90 }];
  const bas = { p: 11, n: 12, rK: 9.5, rE: 8 };
  const na = Object.assign({ cx: c, cy: c, skal: skalNa }, bas);
  const jon = Object.assign({ cx: halv + c, cy: c, skal: skalJon }, bas);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${2 * halv} ${H}" width="${2 * halv}" height="${H}" role="img" aria-labelledby="t">
  <title id="t">Natriumatom (vänster) och natriumjon (höger): samma kärna med 11 protoner och 12 neutroner; atomen har 2, 8 och 1 elektroner på tre banor, jonen har 2 och 8 och en tom yttersta bana</title>
  <line class="delare" x1="${halv}" y1="12" x2="${halv}" y2="${H - 12}" stroke="${F.bana}" stroke-width="3"/>
${modell(na, 'Natriumatom')}${modell(jon, 'Natriumjon')}</svg>
`;
  fs.writeFileSync(path.join(UT, 'atom-och-jon.svg'), svg);
}
console.log('skrivet');
}
