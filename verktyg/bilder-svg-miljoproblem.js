// bilder-svg-miljoproblem.js – SVG-bilderna till kapitel 4 Hållbar utveckling och kretslopp, delkapitel 4 "Miljöproblem",
// texterna A–F (arbetsordern Kap4-D4-Miljoproblem-A-F, 2026-12-22). Kör: node verktyg/bilder-svg-miljoproblem.js
//
//   h4-a1  Jordens energibalans (landskap)                    h4-d1  Metaller sprids från gruvan (landskap, förlopp 1–4)
//   h4-a2  Tre lägen under varandra (förlopp 1–3)              h4-d2  Biomagnifikation i en näringskedja (förlopp)
//   h4-a3  Självförstärkning med is (slinga 1–4)                h4-d3  Radon i ett hus (landskap, struktur)
//   h4-a4  CCS (landskap, förlopp 1–4)                          h4-d4  Radonets sönderfallskedja (Fördjupning)
//   h4-b1  Ozon bildas (förlopp 1–3)                            h4-e1  Flaskan blir mikroplast (landskap, förlopp 1–4)
//   h4-b2  Freoner och klor i stratosfären (landskap, 1–3)      h4-e2  Gifter på en plastbit i näringskedjan (förlopp 1–3)
//   h4-b3  Ozonhålet sett från sydpolen (struktur)              h4-e3  Biobaserad polyeten och PLA (jämförelse)
//   h4-b4  Marknära ozon (landskap, förlopp 1–3)                h4-e4  Mekanisk och kemisk återvinning (Fördjupning)
//   h4-b5  Klorets slinga (Fördjupning, reaktionskedja)         h4-f1  Linjär och cirkulär ekonomi (jämförelse)
//   h4-c1  Sjön: från näring till döda bottnar (landskap, 1–5)  h4-f2  Avfallstrappan (struktur)
//   h4-c2  Åker, kantzon, bäck och våtmark (landskap, 1–3)      h4-f3  Fyra material med förstoringar (jämförelse)
//   h4-c3  Avloppsvattnet genom reningsverket (förlopp)         h4-f4  Tygkassens livscykel (förlopp 1–5)
//   h4-c4  Östersjöns lager (Fördjupning, struktur)
//
// Två storlekar, som i h3 (KOMPONENTER 9.6):
//   – landskapsbilderna (a1, a4, b2, b4, c1, c2, d1, d3, e1; ordern §2) i kretsloppsstilen med verktyg/lib-kretslopp.js:
//     880 enheter breda, högst 600 höga, texten 22 enheter = 12,3 px på sidan; det som flödar är en tjock, sammanhängande väg
//   – de övriga 440 enheter breda, texten 15 enheter; skalan min(493 / 440, 338 / höjd) ger minst 12 px upp till höjden 422
// Färger: text #2d4a35, signaturfärg #5a9668 (stegen), solljus, UV och energi #e8c547 med kontur (9.4), atomerna som i
// Materia (atommodeller.js: syre #C0392B, klor #6a9e4f, kol #3a3a3a), vatten #a8c4d8, vägarnas färger ur lib-kretslopp.js.
// Värmestrålningen i a1 och a2 är karminröd #a8325e, vågiga pilar (Joachim 2026-12-22, KOMPONENTER 9.4).
'use strict';
const path = require('path'), fs = require('fs');
const B = require('./lib-svg-bokstav.js');
const { INK, SIGN, KOL, SYRE, VATE, VATSKA, GRA, GUL, FONT, r2, txt, linje, cirkel, rekt, skrivare, sub, textKrav } = B;
const AM = require('./atommodeller.js');
const K = require('./lib-kretslopp.js');
const UT = path.join(__dirname, '..', 'kapitel', 'hallbar-utveckling', 'delkapitel', 'miljoproblem', 'img');
const S = skrivare(UT), FIL = id => `h4-${id}.svg`;
const W2 = 440, FS = 15, RAD2 = 19, W = K.W, F = K.F;
const rad = g => g * Math.PI / 180;
const mork = h => '#' + [1, 3, 5].map(i => Math.round(parseInt(h.slice(i, i + 2), 16) * 0.65).toString(16).padStart(2, '0')).join('');
const H4 = {};   // lägen och tal som kontrollen sist behöver

// Färger som inte fanns i boken: värmestrålningen (Joachims val 2026-12-22, KOMPONENTER 9.4), plasten och metallerna (egna val)
const VARME = '#a8325e';
const PLAST = '#9b4f96', METALL = '#5a5a5a', KLOR = AM.ATOMFARG.Cl, SYREF = AM.ATOMFARG.O;

// ---------- gemensamma ritdelar ----------
// gul pil med mörk kontur (solljus, UV, energi; KOMPONENTER 9.4), som en väg i lib-kretslopp (spetsen ingår)
function gulLed(cmds, attr = '', bredd = 8) {
  const s = K.led(cmds, GUL, bredd, attr), d = s.match(/ d="([^"]+)"/)[1];
  return `  <path d="${d}" fill="none" stroke="${INK}" stroke-width="${bredd + 3}" stroke-linecap="round" stroke-linejoin="round"/>\n` +
    s.replace('data-pilspets="1"', `stroke="${INK}" stroke-width="1.5" stroke-linejoin="round" data-pilspets="1"`);
}
const gulRak = (x1, y1, x2, y2, attr = '', bredd = 8) => gulLed([['M', x1, y1], ['L', x2, y2]], attr, bredd);
// vågig pil (strålning): sinus längs sträckan, rak sista bit för spetsen
function vagLed(x1, y1, x2, y2, farg, bredd, attr = '', a = 6, lam = 30, kontur = false) {
  const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len, nx = -uy, ny = ux;
  const rakt = bredd * 2.4 + 16, wl = len - rakt, n = Math.max(1, Math.round(wl / lam)), l = wl / n, steg = Math.ceil(wl / 2.5);
  const cmds = [['M', x1, y1]];
  for (let i = 1; i <= steg; i++) { const s = wl * i / steg, o = a * Math.sin(2 * Math.PI * s / l); cmds.push(['L', x1 + ux * s + nx * o, y1 + uy * s + ny * o]); }
  cmds.push(['L', x2, y2]);
  return kontur ? gulLed(cmds, attr, bredd) : K.led(cmds, farg, bredd, attr);
}
// 440-bilderna: stegets cirkel (signaturfärg, vit siffra) och raderna bredvid ('h', 'v') eller under ('u')
const CR2 = 11;
function steg2(n, cx, cy, rader, sida = 'h', o = {}) {
  let s = `  <g data-steg-grupp="${n}">\n  <circle cx="${r2(cx)}" cy="${r2(cy)}" r="${CR2}" fill="${SIGN}" data-steg="${n}" data-r="${CR2}"/>\n` +
    `  <text x="${r2(cx)}" y="${r2(cy + 5.3)}" fill="#ffffff" font-size="${FS}" font-weight="bold" text-anchor="middle" ${FONT} data-siffra="${n}">${n}</text>\n`;
  [].concat(rader).forEach((r, i) => {
    const t = typeof r === 'object' ? r.t : r, n2 = [].concat(rader).length, x = sida === 'h' ? cx + CR2 + 6 : sida === 'v' ? cx - CR2 - 6 : cx,
      y = sida === 'u' ? cy + CR2 + 17 + i * RAD2 : sida === 'o' ? cy - CR2 - 8 - (n2 - 1 - i) * RAD2 : cy + 5 + i * RAD2;
    s += txt(x, y, t, `font-size="${FS}" text-anchor="${sida === 'h' ? 'start' : sida === 'v' ? 'end' : 'middle'}"${o.fet ? ' font-weight="bold"' : ''}${o.kursiv ? ' font-style="italic"' : ''} data-etikett="1"`);
  });
  return s + '  </g>\n';
}
const t2 = (x, y, t, extra = '') => txt(x, y, t, `font-size="${FS}" ${extra} data-etikett="1"`);
const pil2 = (x1, y1, x2, y2, tag = '', farg = INK, bredd = 2) => B.pil(x1, y1, x2, y2, farg, bredd, `data-pil="1" ${tag}`);
// böjd pil (kvadratisk Bezier) i textfärg, spetsen som i lib-kretslopp
const bage = (x1, y1, kx, ky, x2, y2, tag = '', farg = INK, bredd = 2.2) => K.led([['M', x1, y1], ['Q', kx, ky, x2, y2]], farg, bredd, `data-pil="1" ${tag}`);
// en molekyl ur atommodeller (Materias ritsätt), och de som inte finns där: ozon (vinkeln 117°) och klormonoxid
function egenMolekyl(namn, at, bind, s, tag = '') {
  let ut = `  <g data-molekyl="${namn}" ${tag}>\n`;
  for (const [i, j, n = 1] of bind) {
    const a = at[i], b = at[j], w = s * [0.3, 0.24][n - 1], dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy), px = -dy / l, py = dx / l;
    for (let k = 0; k < n; k++) { const f = (k - (n - 1) / 2) * 2 * w; ut += `    <line class="pinne" x1="${r2(a.x + px * f)}" y1="${r2(a.y + py * f)}" x2="${r2(b.x + px * f)}" y2="${r2(b.y + py * f)}" stroke="#8A8A8A" stroke-width="${r2(w)}" stroke-linecap="round"/>\n`; }
  }
  at.forEach(a => { ut += AM.atomKula(a.x, a.y, a.t, AM.ATOMRADIE[a.t] * s); });
  return ut + '  </g>\n';
}
const syreAtom = (x, y, s, tag = '') => `  <g data-molekyl="O" ${tag}>\n` + AM.atomKula(x, y, 'O', AM.ATOMRADIE.O * s) + '  </g>\n';
const klorAtom = (x, y, s, tag = '') => `  <g data-molekyl="Cl" ${tag}>\n` + AM.atomKula(x, y, 'Cl', AM.ATOMRADIE.Cl * s) + '  </g>\n';
const syrgas = (x, y, s, v = 0, tag = '') => AM.molekyl(x, y, 'O2', { skala: s, vrid: v, extra: tag });
// ozon: mittatomen överst, de två andra snett nedåt (117° mellan bindningarna), en enkel- och en dubbelbindning
function ozon(x, y, s, v = 0, tag = '') {
  const d = AM.ATOMRADIE.O * s * 2 + 0.85 * s, P = g => ({ x: x + d * Math.cos(rad(g + v)), y: y + d * Math.sin(rad(g + v)) });
  const a = [{ t: 'O', x, y }, Object.assign({ t: 'O' }, P(90 - 58.5)), Object.assign({ t: 'O' }, P(90 + 58.5))];
  // centrera på tyngdpunkten
  const cx = (a[0].x + a[1].x + a[2].x) / 3 - x, cy = (a[0].y + a[1].y + a[2].y) / 3 - y;
  a.forEach(q => { q.x -= cx; q.y -= cy; });
  return egenMolekyl('O3', a, [[0, 1, 2], [0, 2, 1]], s, tag);
}
function klormonoxid(x, y, s, v = 0, tag = '') {
  const d = (AM.ATOMRADIE.Cl + AM.ATOMRADIE.O) * s + 0.85 * s, c = Math.cos(rad(v)), sn = Math.sin(rad(v));
  return egenMolekyl('ClO', [{ t: 'Cl', x: x - d / 2 * c, y: y - d / 2 * sn }, { t: 'O', x: x + d / 2 * c, y: y + d / 2 * sn }], [[0, 1, 1]], s, tag);
}
// kraftvärmeverk som i h3-b3 (byggnad och skorsten), x vänsterkant, yb marken
function kraftverk(x, yb, tag = '') {
  return `  <g data-del="kraftverk" ${K.hind(x, yb - 118, x + 76, yb)} ${tag}>\n  <rect x="${x}" y="${yb - 42}" width="76" height="42" fill="${F.regnmoln[1]}"/>\n  <rect x="${x + 10}" y="${yb - 30}" width="12" height="12" fill="${F.regnmoln[0]}"/>\n  <rect x="${x + 56}" y="${yb - 30}" width="12" height="12" fill="${F.regnmoln[0]}"/>\n` +
    `  <rect x="${x + 35}" y="${yb - 110}" width="18" height="70" fill="${F.moln[1]}"/>\n  <rect x="${x + 32}" y="${yb - 118}" width="24" height="9" fill="${F.stam}"/>\n  </g>\n`;
}
// fisk vänd åt höger (v = 1) eller vänster: kropp, stjärt, öga; l längden
function fisk(x, y, l, v = 1, fyll = F.ljus, tag = '') {
  const h = l * 0.36, k = v;
  return `  <g data-del="fisk" ${K.hind(x - l / 2, y - h / 2, x + l / 2, y + h / 2)} ${tag}>\n` +
    `  <path d="M${r2(x + k * l * 0.5)} ${r2(y)} C${r2(x + k * l * 0.2)} ${r2(y - h * 0.75)} ${r2(x - k * l * 0.25)} ${r2(y - h * 0.6)} ${r2(x - k * l * 0.32)} ${r2(y)} C${r2(x - k * l * 0.25)} ${r2(y + h * 0.6)} ${r2(x + k * l * 0.2)} ${r2(y + h * 0.75)} ${r2(x + k * l * 0.5)} ${r2(y)}Z" fill="${fyll}" stroke="${INK}" stroke-width="1.4"/>\n` +
    `  <path d="M${r2(x - k * l * 0.3)} ${r2(y)} L${r2(x - k * l * 0.5)} ${r2(y - h * 0.45)} L${r2(x - k * l * 0.5)} ${r2(y + h * 0.45)}Z" fill="${fyll}" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/>\n` +
    `  <circle cx="${r2(x + k * l * 0.3)}" cy="${r2(y - h * 0.12)}" r="${r2(Math.max(1.6, l * 0.03))}" fill="${INK}"/>\n  </g>\n`;
}

// ======================================================================================================================
// TEXT A. Växthuseffekten och klimatet
// ======================================================================================================================

// ---------- A1. Jordens energibalans (landskap, struktur) ----------
// Solen i landskapets hörn är i rymden; atmosfärens växthusgaser är ett band mellan två streckade linjer. Solstrålningen
// (gul, rak) når marken, och en del reflekteras av ett moln ut i rymden. Värmestrålningen (vågig, karminröd) går från
// marken upp i bandet; därifrån går en del tillbaka mot marken (återstrålning) och en del ut i rymden. Ordningen från
// vänster (Joachim 2026-12-22): solstrålning in → jordens utstrålning upp → återstrålning ner → ut i rymden.
const BAND = [92, 142];
function bandet(p, x0 = 0, x1 = W, y = BAND) {
  return `  <g data-del="vaxthusgaser">\n` + [y[0], y[1]].map(v => `  <path d="M${x0} ${v} H${x1}" stroke="${INK}" stroke-width="1.6" stroke-dasharray="8 6" fill="none"/>\n`).join('') + '  </g>\n';
}
{
  const p = 'h4a1', HH = 560, L = K.landskap(p), { GY } = K.G, UPP = 524, NED = 604, UTX = 690;
  let ut = K.defs(p) + L.bak + L.hav + bandet(p);
  ut += K.moln(372, 176, 0.9);
  // solstrålningen: till marken och till molnet, som reflekterar en del ut i rymden
  ut += gulRak(64, 62, 352, 334, 'data-gren="sol-in"');
  ut += gulRak(70, 50, 392, 184, 'data-gren="sol-moln"') + gulRak(430, 176, 400, 14, 'data-gren="reflekteras"');
  // värmestrålningen: upp från marken, ner mot marken, ut i rymden
  ut += vagLed(UPP, GY - 4, UPP, 120, VARME, 8, `data-gren="utstralning" data-x="${UPP}"`);
  ut += vagLed(NED, 120, NED, GY - 4, VARME, 8, `data-gren="aterstralning" data-x="${NED}"`);
  ut += vagLed(UTX, 120, UTX, 12, VARME, 8, `data-gren="ut-i-rymden" data-x="${UTX}"`);
  ut += K.etikett(230, 34, 'rymden', { fet: true, anchor: 'middle' }) + K.etikett(870, 126, 'växthusgaser', { anchor: 'end', kursiv: true });
  ut += K.etikett(288, 262, 'solstrålning') + K.etikett(386, 66, 'reflekteras', { anchor: 'end' });
  ut += K.etikett(UPP - 16, 300, 'jordens', { anchor: 'end' }) + K.etikett(UPP - 16, 327, 'utstrålning', { anchor: 'end' });
  ut += K.etikett(NED + 18, 300, 'återstrålning');
  ut += K.etikett(UTX + 18, 56, 'ut i rymden');
  H4.a1 = { upp: UPP, ned: NED, ut: UTX };
  S.skriv(FIL('a1'), W, HH, 'Jordens energibalans. Solstrålning når marken, och en del reflekteras av ett moln ut i rymden. Marken sänder ut värmestrålning som tas upp av växthusgaserna i atmosfären. Atmosfären strålar en del tillbaka mot marken och en del ut i rymden.', ut);
}

// ---------- A2. Tre lägen under varandra (förlopp, steg 1–3) ----------
// Tre band: samma solstrålning in i alla tre; värmestrålningens pilar i olika bredd, i samma ordning som i A1 (Joachim
// 2026-12-22): upp från marken till vänster, tillbaka mot marken till höger om den, ut i rymden längst till höger.
// 1 balans: ut lika bred som in. 2 fler växthusgaser: mer tillbaka, mindre ut. 3 ny balans: marken varmare (bredare pil
// upp), ut lika bred som in igen.
{
  const HH = 600, PH = 200, UPP = 290, NED = 370, UTX = 450;
  const LAGE = [
    { upp: 10, ned: 6, ut: 8, rader: ['naturlig balans', 'in = ut'] },
    { upp: 10, ned: 10, ut: 4, rader: ['mer växthusgaser:', 'mindre ut, in > ut'] },
    { upp: 14, ned: 12, ut: 8, rader: ['ny balans: in = ut', 'högre temperatur'] }];
  let ut = '';
  LAGE.forEach((l, i) => {
    const y0 = i * PH, gy = y0 + 160;
    ut += `  <g data-lage="${i + 1}">\n`;
    if (i) ut += `  <path d="M0 ${y0} H${W}" stroke="${INK}" stroke-width="1" fill="none" data-skiljelinje="1"/>\n`;
    ut += `  <rect x="0" y="${gy}" width="540" height="${PH - 168}" fill="${F.jord[0]}"/>\n  <path d="M0 ${gy} H540" stroke="${F.gras}" stroke-width="5" fill="none"/>\n`;
    ut += bandet('', 0, 540, [y0 + 52, y0 + 92]);
    ut += gulRak(30, y0 + 14, 120, gy - 4, `data-gren="sol-${i + 1}"`, 8);
    ut += vagLed(UPP, gy - 4, UPP, y0 + 72, VARME, l.upp, `data-gren="upp-${i + 1}" data-x="${UPP}"`, 5, 26);
    ut += vagLed(NED, y0 + 72, NED, gy - 4, VARME, l.ned, `data-gren="ned-${i + 1}" data-x="${NED}"`, 5, 26);
    ut += vagLed(UTX, y0 + 72, UTX, y0 + 8, VARME, l.ut, `data-gren="ut-${i + 1}" data-x="${UTX}"`, 4, 22);
    if (!i) ut += K.etikett(UTX + 20, 34, 'ut i rymden') + K.etikett(UPP - 18, 128, 'från marken', { anchor: 'end' }) + K.etikett(NED + 18, 128, 'tillbaka');
    ut += K.steg(i + 1, 580, y0 + 70, l.rader, 'h');
    ut += '  </g>\n';
  });
  H4.a2 = { upp: UPP, ned: NED, ut: UTX };
  S.skriv(FIL('a2'), W, HH, 'Tre lägen under varandra med lika mycket solstrålning in. 1: naturlig balans, lika mycket ut som in. 2: fler växthusgaser, mer värmestrålning tillbaka mot marken och mindre ut i rymden. 3: ny balans vid högre temperatur.', ut);
}

// ---------- A3. Självförstärkning med is (slinga, steg 1–4) ----------
// Fyra lägen runt en slinga, medurs: mindre snö och is → mer solljus tas upp → högre temperatur → mer is smälter → (1).
{
  const HH = 290, C = [220, 148], R = 100;
  const LAGEN = [[0, -1, 'mindre snö och is', 'o'], [1, 0, 'mer solljus|tas upp', 'h'], [0, 1, 'högre temperatur', 'u'], [-1, 0, 'mer is|smälter', 'v']];
  let ut = '';
  const P = LAGEN.map(([dx, dy]) => [C[0] + dx * R * 1.1, C[1] + dy * R * 0.92]);
  // bågarna medurs mellan cirklarna
  for (let i = 0; i < 4; i++) {
    const a = P[i], b = P[(i + 1) % 4], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], ut2 = [m[0] - C[0], m[1] - C[1]], l = Math.hypot(...ut2);
    const k = [m[0] + ut2[0] / l * 42, m[1] + ut2[1] / l * 42], f = (q, mot, d) => { const vx = mot[0] - q[0], vy = mot[1] - q[1], vl = Math.hypot(vx, vy); return [q[0] + vx / vl * d, q[1] + vy / vl * d]; };
    const s = f(a, k, CR2 + 12), e = f(b, k, CR2 + 12);
    ut += bage(s[0], s[1], k[0], k[1], e[0], e[1], `data-bage="${i + 1}"`, INK, 2.4);
  }
  LAGEN.forEach(([dx, dy, t, sida], i) => {
    const [x, y] = P[i], rader = t.split('|');
    ut += steg2(i + 1, x, y, rader, sida);
  });
  ut += t2(C[0], C[1] + 5, 'självförstärkning', 'font-style="italic"');
  S.skriv(FIL('a3'), W2, HH, 'Självförstärkning med is som en slinga i fyra steg: mindre snö och is, mer solljus tas upp, högre temperatur och mer is smälter, så att det blir ännu mindre snö och is.', ut);
}

// ---------- A4. CCS (landskap, förlopp, steg 1–4) ----------
// Koldioxidens väg i kolets färg: avskiljs vid kraftvärmeverket (1), leds i rör under marken till kusten och längs
// havsbotten (2), pumpas ner genom berggrunden (3) och lagras i ett poröst lager djupt under havsbotten (4).
{
  const p = 'h4a4', HH = 600, L = K.landskap(p), V = K.vag('kol'), { GY, HB } = K.G;
  let ut = K.defs(p) + L.bak + L.hav;
  // lagret där koldioxiden lagras: poröst berg med koldioxid i porerna, under ett tätt lager
  ut += `  <path d="M690 556 C740 548 820 548 880 552 V594 C820 598 740 598 690 592Z" fill="${F.jord[2]}" stroke="${INK}" stroke-width="1.2" data-del="lager"/>\n`;
  [[712, 572], [736, 582], [760, 566], [786, 584], [812, 570], [836, 582], [860, 566], [772, 574], [860, 584]].forEach(([x, y]) => { ut += `  <circle cx="${x}" cy="${y}" r="4" fill="${K.VAG.kol}" data-co2="1"/>\n`; });
  ut += kraftverk(470, GY);
  ut += V.del(1, [['M', 508, GY - 20], ['L', 508, GY + 22], ['C', 508, GY + 34, 518, GY + 40, 532, GY + 40], ['L', 600, GY + 40], ['C', 636, GY + 40, 648, 410, 652, 470], ['C', 656, 510, 668, 520, 690, 520], ['L', 744, 520]]);
  ut += V.del(2, [['M', 744, 520], ['L', 744, 568]]);
  ut += K.steg(1, 430, 290, ['koldioxid', 'avskiljs'], 'v') + K.steg(2, 610, 430, ['leds i rör', 'till havs'], 'v');
  ut += K.steg(3, 700, 466, ['pumpas', 'ner'], 'h', { vit: true }) + K.steg(4, 640, 552, ['lagras i', 'berggrunden'], 'v');
  S.skriv(FIL('a4'), W, HH, 'CCS i fyra steg: koldioxid avskiljs vid ett kraftvärmeverk, leds i rör till havs, pumpas ner och lagras i berggrunden djupt under havsbotten.', ut);
  H4.a4 = true;
}

// ======================================================================================================================
// TEXT B. Ozonskiktet
// ======================================================================================================================

// ---------- B1. Ozon bildas (förlopp, steg 1–2) ----------
// Rad 1: UV-strålningen (vågig, gul med kontur, samma färg som solljuset enligt ordern) delar en syremolekyl i två fria
// syreatomer. Rad 2: en fri syreatom och en syremolekyl bildar ozon. Formlerna under molekylerna.
{
  const HH = 214, SK = 12, Y1 = 64, Y2 = 160, FY = 32;
  let ut = vagLed(14, 16, 82, 52, GUL, 5, 'data-uv="1"', 4, 18, true) + t2(16, 82, 'UV', 'text-anchor="start" font-style="italic"');
  ut += syrgas(110, Y1, SK) + pil2(146, Y1, 172, Y1) + syreAtom(192, Y1, SK) + t2(212, Y1 + 5, '+') + syreAtom(232, Y1, SK);
  ut += t2(110, Y1 + FY, sub('O₂')) + t2(192, Y1 + FY, 'O') + t2(232, Y1 + FY, 'O');
  ut += syreAtom(30, Y2, SK) + t2(54, Y2 + 5, '+') + syrgas(92, Y2, SK) + pil2(128, Y2, 156, Y2) + ozon(196, Y2, SK);
  ut += t2(30, Y2 + FY, 'O') + t2(92, Y2 + FY, sub('O₂')) + t2(196, Y2 + FY + 6, sub('O₃'));
  ut += steg2(1, 264, Y1 - 5, ['UV-strålning delar', 'en syremolekyl']) + steg2(2, 264, Y2 - 14, ['en fri syreatom och', 'en syremolekyl', 'bildar ozon']);
  S.skriv(FIL('b1'), W2, HH, 'Ozon bildas i två steg. UV-strålning delar en syremolekyl, O₂, i två fria syreatomer. En fri syreatom och en syremolekyl bildar ozon, O₃.', ut);
}

// ---------- B2. Freoner till stratosfären, klor bryter ner ozon (landskap, förlopp) ----------
// Klorets väg i klorets färg (#6a9e4f, som i Materia): freoner släpps ut från husen, stiger under flera år till
// ozonskiktet, där UV-strålningen frigör kloratomer, och samma kloratom går runt i en slinga och bryter ner ozon.
// Inga siffercirklar: de gröna cirklarna går inte att skilja från klorets gröna väg, så etiketterna står vid vägen.
function hus(x, yb, b = 46, h = 34, tag = '') {
  return `  <g data-del="hus" ${K.hind(x - 4, yb - h - 24, x + b + 4, yb)} ${tag}>\n  <rect x="${x}" y="${yb - h}" width="${b}" height="${h}" fill="${F.ljus}" stroke="${INK}" stroke-width="1.6"/>\n` +
    `  <path d="M${x - 4} ${yb - h} L${x + b / 2} ${yb - h - 24} L${x + b + 4} ${yb - h}Z" fill="${F.stam}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>\n` +
    `  <rect x="${x + b / 2 - 6}" y="${yb - 18}" width="12" height="18" fill="${F.jord[2]}" stroke="${INK}" stroke-width="1.2"/>\n  </g>\n`;
}
{
  const p = 'h4b2', HH = 560, L = K.landskap(p), { GY } = K.G, OZ = [60, 150];
  let ut = K.defs(p) + L.bak + L.hav + bandet(p, 150, W, OZ);
  [[200, 122], [300, 74], [336, 132], [430, 80], [520, 78], [852, 128], [856, 76]].forEach(([x, y], i) => { ut += ozon(x, y, 5.5, i * 40); });
  ut += hus(380, GY + 2) + hus(436, GY + 2, 40, 30);
  ut += K.led([['M', 410, 288], ['C', 420, 240, 470, 200, 500, 176], ['C', 520, 160, 532, 150, 540, 140]], KLOR, 9, 'data-led="1"');
  ut += vagLed(72, 58, 528, 132, GUL, 6, 'data-uv="1"', 5, 26, true);
  // slingan: kloratomen går runt och runt i ozonskiktet
  const c = [592, 104], rr = 30;
  ut += K.led([['M', c[0] - rr, c[1] + 6], ['C', c[0] - rr, c[1] - 40, c[0] + rr, c[1] - 40, c[0] + rr, c[1]], ['C', c[0] + rr, c[1] + 40, c[0] - 12, c[1] + 42, c[0] - rr + 2, c[1] + 16]], KLOR, 6, 'data-led="2" data-slinga="1"');
  ut += klorAtom(c[0] - rr, c[1] + 10, 7);
  ut += K.etikett(142, 112, 'ozonskiktet', { kursiv: true, anchor: 'end' }) + K.etikett(250, 44, 'UV-strålning');
  ut += K.etikett(480, 302, 'freoner släpps ut') + K.etikett(526, 228, 'stiger under flera år') + K.etikett(560, 180, 'UV frigör kloratomer');
  ut += K.etikett(640, 86, 'samma kloratom') + K.etikett(640, 113, 'bryter ner ozon') + K.etikett(640, 140, 'gång på gång');
  S.skriv(FIL('b2'), W, HH, 'Freoner släpps ut vid marken och stiger under flera år upp till ozonskiktet. Där frigör UV-strålning kloratomer, och samma kloratom bryter ner ozon gång på gång.', ut);
}

// ---------- B3. Ozonhålet sett från sydpolen (struktur) ----------
// Jorden ovanifrån med Antarktis i mitten; ozonet som punkter i syrets färg, glesa över Antarktis (ozonhålet, streckat).
{
  const HH = 290, C = [146, 145], R = 128, HR = 66;
  let ut = cirkel(C[0], C[1], R, VATSKA, INK, 1.6, 'data-del="jorden"');
  // Antarktis: en ungefärlig kontur med halvön mot Sydamerika (uppåt till vänster)
  const kont = [[0, -58], [22, -54], [44, -40], [58, -18], [62, 8], [52, 30], [36, 48], [10, 56], [-16, 52], [-38, 40], [-52, 22], [-48, 2], [-56, -14], [-70, -30], [-84, -48], [-78, -50], [-58, -36], [-36, -40], [-18, -54]];
  ut += `  <path d="M${kont.map(([x, y]) => r2(C[0] + x) + ' ' + r2(C[1] + y)).join(' L')}Z" fill="${F.ljus}" stroke="${INK}" stroke-width="1.4" data-del="antarktis"/>\n`;
  // ozonet: punkter i ett rutnät, de flesta borta inne i hålet
  let n = 0, nHal = 0;
  for (let y = C[1] - R + 12; y < C[1] + R; y += 16) for (let x = C[0] - R + 12 + ((Math.round(y / 16)) % 2) * 8; x < C[0] + R; x += 16) {
    const d = Math.hypot(x - C[0], y - C[1]); if (d > R - 8) continue;
    if (Math.abs(x - C[0]) < 44 && Math.abs(y - (C[1] + 2)) < 14) continue;   // plats för ordet Antarktis
    if (d < HR) { if ((Math.round(x / 16) + Math.round(y / 16)) % 3) continue; nHal++; }
    ut += `  <circle cx="${r2(x)}" cy="${r2(y)}" r="2.6" fill="${SYREF}" data-ozon="1"/>\n`; n++;
  }
  ut += `  <circle cx="${C[0]}" cy="${C[1]}" r="${HR}" fill="none" stroke="${INK}" stroke-width="1.6" stroke-dasharray="6 4" data-del="ozonhalet"/>\n`;
  ut += t2(C[0], C[1] + 7, 'Antarktis', 'font-style="italic"');
  ut += linje(C[0] + HR * 0.7, C[1] - HR * 0.7, 300, 62, INK, 1, 'data-ledare="1"') + t2(304, 58, 'ozonhålet:', 'text-anchor="start"') + t2(304, 77, 'lite ozon', 'text-anchor="start"');
  ut += linje(C[0] + R * 0.82, C[1] + R * 0.3, 300, 200, INK, 1, 'data-ledare="1"') + t2(304, 196, 'ozonskiktet', 'text-anchor="start"') + t2(304, 215, 'runt omkring', 'text-anchor="start"');
  ut += `  <circle cx="310" cy="262" r="2.6" fill="${SYREF}"/>\n` + t2(320, 267, '= ozon', 'text-anchor="start"');
  H4.b3 = { n, nHal };
  S.skriv(FIL('b3'), W2, HH, 'Jorden sedd från sydpolen med Antarktis i mitten. Ozonet är punkter. Över Antarktis är punkterna glesa: det är ozonhålet. Runt omkring är ozonskiktet tätare.', ut);
}

// ---------- B4. Marknära ozon (landskap, förlopp, steg 1–3) ----------
// Utsläppen (kväveoxider och kolväten) från kraftvärmeverket och bilen är en grå väg som möter solljuset; därifrån går
// ozonet (syrets färg) ner till människan, grödorna och skogen.
function bil(x, yb, tag = '') {
  return `  <g data-del="bil" ${K.hind(x, yb - 30, x + 70, yb)} ${tag}>\n  <path d="M${x} ${yb - 8} V${yb - 20} L${x + 14} ${yb - 20} L${x + 22} ${yb - 30} H${x + 50} L${x + 58} ${yb - 20} H${x + 70} V${yb - 8}Z" fill="${F.regnmoln[0]}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>\n` +
    `  <circle cx="${x + 16}" cy="${yb - 6}" r="6" fill="${F.regnmoln[1]}" stroke="${INK}" stroke-width="1.6"/>\n  <circle cx="${x + 54}" cy="${yb - 6}" r="6" fill="${F.regnmoln[1]}" stroke="${INK}" stroke-width="1.6"/>\n  </g>\n`;
}
function manniska(x, yb, tag = '') {
  return `  <g data-del="manniska" ${K.hind(x - 12, yb - 62, x + 12, yb)} ${tag}>\n  <circle cx="${x}" cy="${yb - 54}" r="8" fill="${F.ljus}" stroke="${INK}" stroke-width="1.6"/>\n` +
    `  <path d="M${x - 9} ${yb - 42} H${x + 9} L${x + 11} ${yb - 20} H${x + 6} L${x + 5} ${yb} H${x + 1} L${x} ${yb - 18} L${x - 1} ${yb} H${x - 5} L${x - 6} ${yb - 20} H${x - 11}Z" fill="${F.ljus}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>\n  </g>\n`;
}
{
  const p = 'h4b4', HH = 560, L = K.landskap(p), { GY } = K.G, Z = [512, 172], GR = mork(GRA);
  let ut = K.defs(p) + L.bak + L.hav;
  ut += kraftverk(330, GY) + `  <path d="M392 ${GY + 1} H470" stroke="${F.regnmoln[1]}" stroke-width="6" fill="none" data-del="vag"/>\n` + bil(400, GY);
  ut += manniska(540, GY) + K.planta(584, GY, 0.9) + K.gran(626, GY + 8, 74) + K.lovtrad(678, GY + 20, 0.62);
  // 1 utsläpp: från skorstenen och från bilen (gren) till platsen där solljuset möter dem
  ut += K.led([['M', 369, 214], ['C', 380, 190, 420, 176, Z[0] - 14, Z[1]]], GR, 9, 'data-led="1"');
  ut += K.led([['M', 474, 316], ['C', 484, 280, 494, 230, Z[0] - 6, Z[1] + 14]], GR, 5, 'data-gren="bil"');
  ut += gulRak(70, 56, Z[0] - 4, Z[1] - 12, 'data-gren="sol"');
  // 3 ozonet ner till människan, grödan och skogen
  ut += K.led([['M', Z[0] + 8, Z[1] + 4], ['C', 560, 190, 600, 220, 604, 262]], SYREF, 9, 'data-led="2"');
  ut += K.steg(1, 300, 160, ['kväveoxider', 'och kolväten'], 'v') + K.steg(2, 600, 118, ['reagerar', 'i solljus'], 'h');
  ut += K.steg(3, 648, 196, ['marknära ozon', 'skadar människor,', 'grödor och skog'], 'h');
  S.skriv(FIL('b4'), W, HH, 'Marknära ozon i tre steg: kväveoxider och kolväten från trafik och industrier reagerar i solljus och bildar marknära ozon, som skadar människor, grödor och skog.', ut);
}

// ---------- B5. Klorets slinga (Fördjupning, reaktionskedja) ----------
// Kloratomen till vänster, klormonoxiden till höger. Övre bågen: Cl + O₃ → ClO + O₂; undre: ClO + O → Cl + O₂.
// Det som går in och ut ritas vid bågarna; formlerna står överst och nederst.
{
  const HH = 300, SK = 10, A = [96, 150], Bp = [344, 150];
  let ut = klorAtom(A[0], A[1], SK + 3) + klormonoxid(Bp[0], Bp[1], SK + 3);
  ut += t2(A[0], A[1] + 34, 'Cl') + t2(Bp[0], Bp[1] + 34, 'ClO');
  ut += bage(A[0] + 4, A[1] - 22, 220, 30, Bp[0] - 4, Bp[1] - 24, 'data-bage="1"', KLOR, 3) + bage(Bp[0] - 4, Bp[1] + 48, 220, 272, A[0] + 4, A[1] + 48, 'data-bage="2"', KLOR, 3);
  // in och ut vid bågarna
  ut += ozon(150, 60, 6.5) + pil2(160, 74, 172, 86) + t2(124, 54, sub('O₃'), 'text-anchor="end"');
  ut += pil2(270, 86, 284, 72) + syrgas(300, 60, 6.5) + t2(322, 54, sub('O₂'), 'text-anchor="start"');
  ut += syreAtom(150, 244, 6.5) + pil2(160, 230, 172, 218) + t2(136, 260, 'O', 'text-anchor="end"');
  ut += pil2(270, 218, 284, 232) + syrgas(300, 244, 6.5) + t2(322, 262, sub('O₂'), 'text-anchor="start"');
  ut += t2(W2 / 2, 20, sub('Cl + O₃ → ClO + O₂'), 'data-formel="1"') + t2(W2 / 2, HH - 10, sub('ClO + O → Cl + O₂'), 'data-formel="2"');
  ut += t2(W2 / 2, A[1] + 6, 'kloratomen', 'font-style="italic"') + t2(W2 / 2, A[1] + 25, 'kommer tillbaka', 'font-style="italic"');
  S.skriv(FIL('b5'), W2, HH, 'Klorets slinga i två steg. Överst: en kloratom och en ozonmolekyl bildar klormonoxid och en syremolekyl. Nederst: klormonoxid och en fri syreatom bildar en kloratom och en syremolekyl. Kloratomen kommer tillbaka och kan börja om.', ut);
}

// ======================================================================================================================
// TEXT C. Övergödning och avloppsvattnet
// ======================================================================================================================

// kubisk Bezier: punkten vid t, och x-lägena där kurvan skär höjden y (för sjöns kant)
const bez = (p0, p1, p2, p3, t) => { const u = 1 - t; return [0, 1].map(k => u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k]); };
function kantVid(p0, p1, p2, p3, y) { const x = []; let f = bez(p0, p1, p2, p3, 0); for (let i = 1; i <= 400; i++) { const q = bez(p0, p1, p2, p3, i / 400); if ((f[1] - y) * (q[1] - y) <= 0) x.push((f[0] + q[0]) / 2); f = q; } return x; }

// ---------- C1. Sjön i genomskärning: från näring till döda bottnar (landskap, förlopp, steg 1–5) ----------
// En större sjö i låglandet (över den lilla). Kväve och fosfor (tunna pilar i kvävets och fosforns färg) rinner från åkern
// till ytan, där algerna blommar (ett grönt lager). Döda alger sjunker (den tjocka vägen, mörkgrön) till botten, där
// bakterier bryter ner dem och förbrukar syrgas; under den streckade linjen är det syrebrist och döda bottnar.
{
  const p = 'h4c1', HH = 600, L = K.landskap(p), { GY } = K.G;
  const S0 = [222, GY + 1], S1 = [236, 548], S2 = [548, 548], S3 = [560, GY + 1], ALG = F.gras;
  let ut = K.defs(p) + L.bak + L.hav;
  ut += `  <path d="M${S0.join(' ')} C${S1.join(' ')} ${S2.join(' ')} ${S3.join(' ')} C${S3[0] - 60} ${GY - 2} ${S0[0] + 60} ${GY - 2} ${S0.join(' ')}Z" fill="url(#${p}-hav)" stroke="${F.hav[1]}" stroke-width="1" data-del="sjo"/>\n`;
  // bottnens sediment och syrebristens gräns
  ut += `  <path d="M${S0.join(' ')} C${S1.join(' ')} ${S2.join(' ')} ${S3.join(' ')}" fill="none" stroke="${F.berg[1]}" stroke-width="8" data-del="sediment"/>\n`;
  const YB = 452, kx = kantVid(S0, S1, S2, S3, YB);
  ut += `  <path d="M${r2(kx[0] + 6)} ${YB} H${r2(kx[1] - 6)}" stroke="${F.vit}" stroke-width="2" stroke-dasharray="8 6" fill="none" data-del="syregrans"/>\n`;
  // algblomningen vid ytan
  ut += `  <path d="M240 ${GY + 1} H544 V${GY + 11} C480 ${GY + 14} 320 ${GY + 14} 240 ${GY + 11}Z" fill="${ALG}" stroke="${F.gran[0]}" stroke-width="1" data-del="alger"/>\n`;
  // åkern mellan sjön och kusten
  ut += K.planta(596, GY + 2, 0.55) + K.planta(634, GY + 8, 0.55);
  // 1 kväve och fosfor till ytan
  ut += K.led([['M', 612, 352], ['C', 600, 372, 560, 372, 520, 344]], K.VAG.kvave, 6, 'data-gren="kvave"') + K.led([['M', 650, 360], ['C', 630, 392, 540, 396, 496, 346]], K.VAG.fosfor, 6, 'data-gren="fosfor"');
  // 3 döda alger sjunker till botten
  ut += K.led([['M', 360, GY + 16], ['L', 360, 490]], F.gran[0], 9, 'data-led="1"');
  [[344, 372], [376, 392], [344, 420], [376, 446], [346, 470]].forEach(([x, y]) => { ut += `  <circle cx="${x}" cy="${y}" r="3.5" fill="${ALG}" stroke="${F.gran[0]}" stroke-width="1" data-dod-alg="1"/>\n`; });
  // bakterier vid botten
  [[330, 482], [390, 484], [404, 472], [318, 470]].forEach(([x, y], i) => { ut += `  <ellipse cx="${x}" cy="${y}" rx="5" ry="2.6" transform="rotate(${i * 50 - 40} ${x} ${y})" fill="${F.ljus}" stroke="${INK}" stroke-width="1" data-bakterie="1"/>\n`; });
  ut += K.steg(1, 666, 262, ['kväve och', 'fosfor tillförs']) + K.steg(2, 400, 296, 'algblomning');
  ut += K.steg(3, 400, 396, ['döda alger', 'sjunker'], 'h', { vit: true });
  ut += K.steg(4, 236, 530, ['bakterier bryter ner', 'och förbrukar syrgas']) + K.steg(5, 520, 530, ['syrebrist:', 'döda bottnar']);
  S.skriv(FIL('c1'), W, HH, 'En sjö i genomskärning i fem steg: kväve och fosfor tillförs från åkern, algerna blommar vid ytan, döda alger sjunker, bakterier bryter ner dem och förbrukar syrgas, och vid botten blir det syrebrist och döda bottnar.', ut);
}

// ---------- C2. Åker, kantzon, bäck och våtmark (landskap, förlopp, steg 1–3) ----------
// Tre vägar från åkern: jord (jordens färg) som stannar i kantzonen, fosfor (fosforns färg) som följer bäcken till
// våtmarken och stannar i sedimentet, och nitrat (kvävets färg) som går genom marken till våtmarken och därifrån upp i
// luften som kvävgas.
function vass(x, yb, h = 34) {
  return `  <path d="M${x} ${yb} q-3 ${-h / 2} -1 ${-h} M${x + 6} ${yb} q2 ${-h / 2} 4 ${-h + 6} M${x + 12} ${yb} q-1 ${-h / 2} 1 ${-h + 2}" fill="none" stroke="${F.gran[0]}" stroke-width="2.4" stroke-linecap="round" data-del="vass"/>\n`;
}
{
  const p = 'h4c2', HH = 560, L = K.landskap(p, { djupJord: true }), { GY } = K.G;
  let ut = K.defs(p) + L.bak + L.hav;
  // åkern med grödor, kantzonen med gräs och buskar, våtmarken med vass och sediment
  ut += `  <path d="M322 ${GY + 2} H430" stroke="${F.stam}" stroke-width="5" fill="none" data-del="aker"/>\n`;
  ut += K.planta(340, GY, 0.6) + K.planta(372, GY, 0.6) + K.planta(404, GY, 0.6);
  ut += K.lovtrad(448, GY, 0.32) + K.lovtrad(472, GY, 0.28);
  ut += `  <path d="M500 ${GY + 1} C510 ${GY + 26} 590 ${GY + 26} 600 ${GY + 3}Z" fill="${F.vattendrag}" stroke="${F.hav[1]}" stroke-width="1" data-del="vatmark"/>\n`;
  ut += `  <path d="M514 ${GY + 14} C530 ${GY + 24} 572 ${GY + 24} 588 ${GY + 12}" fill="none" stroke="${F.berg[1]}" stroke-width="5" data-del="sediment"/>\n`;
  ut += vass(508, GY + 2) + vass(584, GY + 2, 30);
  // 1 jord till kantzonen
  ut += K.led([['M', 392, GY - 12], ['C', 412, GY - 16, 430, GY - 12, 444, GY - 2]], F.stam, 7, 'data-led="1"');
  // 2 fosfor längs bäcken till våtmarkens sediment
  ut += K.led([['M', 392, GY + 12], ['C', 450, GY + 16, 500, GY + 18, 536, GY + 18]], K.VAG.fosfor, 7, 'data-led="2"');
  // 3 nitrat genom marken till våtmarken, kvävgas upp i luften
  ut += K.led([['M', 380, GY + 66], ['C', 450, GY + 76, 560, GY + 76, 584, GY + 30], ['C', 596, GY - 20, 604, GY - 140, 606, GY - 230]], K.VAG.kvave, 7, 'data-led="3"');
  ut += K.etikett(372, GY - 50, 'åker', { anchor: 'middle' }) + K.etikett(456, GY - 50, 'kantzon', { anchor: 'middle' }) + K.etikett(546, GY - 50, 'våtmark', { anchor: 'middle' });
  ut += K.steg(1, 262, 196, ['jord fastnar', 'i kantzonen'], 'h') + K.steg(2, 640, 262, ['fosfor stannar', 'i sedimentet'], 'h');
  ut += K.steg(3, 650, 150, ['nitrat blir', 'kvävgas'], 'h');
  S.skriv(FIL('c2'), W, HH, 'En åker med kantzon, en bäck och en våtmark i tre steg: kantzonen fångar jord, fosfor stannar i våtmarkens sediment och nitrat blir kvävgas som går tillbaka till luften.', ut);
}

// ---------- C3. Avloppsvattnets väg genom reningsverket (förlopp) ----------
// Vattnet (vattnets färg) går in, genom reningsverket och ut renat; slammet (jordens färg) går till rötkammaren, där
// biogas och rötslam bildas, och rötslammet förs till åkern.
const ruta2 = (x, y, w, h, rader, tag = '') => `  <g ${tag}>\n` + rekt(x, y, w, h, VATE, `rx="5" stroke="${INK}" stroke-width="1.5"`) +
  rader.map((t, i) => t2(x + w / 2, y + 22 + i * RAD2, t, i ? '' : 'font-weight="bold"')).join('') + '  </g>\n';
{
  const HH = 268, VV = K.VAG.vatten, BR = F.stam;
  let ut = ruta2(128, 20, 150, 86, ['reningsverket', 'galler och sand', 'bakterier', 'kemisk fällning'], 'data-ruta="reningsverk"');
  ut += K.led([['M', 10, 63], ['L', 126, 63]], VV, 5, 'data-gren="in"') + t2(8, 44, 'avloppsvatten', 'text-anchor="start"');
  ut += K.led([['M', 280, 63], ['L', 330, 63]], VV, 5, 'data-gren="ut"') + t2(336, 58, 'renat', 'text-anchor="start"') + t2(336, 77, 'vatten ut', 'text-anchor="start"');
  ut += t2(298, 112, 'läkemedelsrester', 'text-anchor="start" font-style="italic"') + t2(298, 131, 'finns kvar', 'text-anchor="start" font-style="italic"');
  ut += K.led([['M', 203, 108], ['L', 203, 150]], BR, 5, 'data-gren="slam"') + t2(222, 134, 'slam', 'text-anchor="start"');
  ut += ruta2(128, 152, 150, 48, ['rötkammare', 'utan syre'], 'data-ruta="rotkammare"');
  ut += K.led([['M', 280, 176], ['L', 330, 176]], BR, 5, 'data-gren="biogas"') + t2(336, 172, 'biogas', 'text-anchor="start"') + t2(336, 191, 'till fordon', 'text-anchor="start"');
  ut += K.led([['M', 203, 202], ['L', 203, 236]], BR, 5, 'data-gren="rotslam"') + t2(203, 258, 'rötslam: näring till åkern');
  S.skriv(FIL('c3'), W2, HH, 'Avloppsvattnets väg genom reningsverket: vattnet renas med galler och sand, bakterier och kemisk fällning och går ut renat, men läkemedelsrester finns kvar. Slammet rötas utan syre till biogas och rötslam, som ger näring till åkern.', ut);
}

// ---------- C4. Östersjöns lager (Fördjupning, struktur) ----------
// Genomskärning från Nordsjön (vänster) över tröskeln i sunden till Östersjön. Sötare vatten överst, saltare vid botten,
// skiktet streckat; inflödet av saltvatten längs botten, sötvatten från älvarna och syrgas som bara når det övre lagret.
{
  const HH = 250, YT = 44, YS = 122, BOT = 222;
  const botten = `M0 ${BOT - 40} L92 ${BOT - 40} C110 ${BOT - 40} 120 150 140 150 C160 150 170 ${BOT} 196 ${BOT} H440 V${HH} H0Z`;
  let ut = rekt(0, YT, W2, YS - YT, VATSKA, 'data-lager="sotare"') + rekt(0, YS, W2, BOT - YS, F.hav[1], 'data-lager="saltare"');
  ut += `  <path d="${botten}" fill="${F.grund}" stroke="${INK}" stroke-width="1.4" data-del="botten"/>\n`;
  ut += linje(0, YT, W2, YT, INK, 1.6, 'data-del="ytan"') + `  <path d="M150 ${YS} H440" stroke="${INK}" stroke-width="1.6" stroke-dasharray="7 5" fill="none" data-del="skiktet"/>\n`;
  // inflödet: längs botten över tröskeln och ner i djupet
  ut += K.led([['M', 20, 168], ['C', 80, 168, 110, 136, 140, 136], ['C', 166, 136, 180, 200, 230, 204], ['L', 300, 204]], K.MORK.vatten, 5, 'data-gren="inflode"');
  ut += K.led([['M', 432, 30], ['C', 420, 52, 400, 60, 372, 62]], K.VAG.vatten, 4, 'data-gren="alvar"');
  [204, 240].forEach(x => { ut += pil2(x, 18, x, 58); });
  ut += t2(8, 30, 'Nordsjön', 'text-anchor="start" font-weight="bold"') + t2(330, 30, 'Östersjön', 'text-anchor="end" font-weight="bold"');
  ut += t2(310, 92, 'sötare vatten', 'text-anchor="start"') + t2(178, 116, 'skiktet', 'text-anchor="start" font-style="italic"');
  ut += t2(436, 150, 'saltare vatten', 'text-anchor="end" fill="#ffffff"') + t2(436, 196, 'syrebrist', 'text-anchor="end" fill="#ffffff"');
  ut += t2(8, 136, 'salt vatten', 'text-anchor="start" fill="#ffffff"') + t2(160, 244, 'sunden', 'text-anchor="middle"');
  ut += t2(192, 30, 'syrgas', 'text-anchor="end"');
  S.skriv(FIL('c4'), W2, HH, 'Östersjön i genomskärning. Sötare vatten från älvarna ligger överst och saltare vatten vid botten, med ett skikt emellan. Salt vatten från Nordsjön strömmar in längs botten genom sunden. Syrgas från luften når bara det övre lagret, och vid botten är det syrebrist.', ut);
}

// ======================================================================================================================
// TEXT D. Metaller och radon
// ======================================================================================================================

// ---------- D1. Metaller sprids från gruvan (landskap, förlopp, steg 1–3) ----------
// Metallernas väg (mörkgrå, METALL) från gruvavfallet ner i marken, genom grundvattnet och upp i grödornas rötter.
// Djupare jord som i h3-c2 och h3-d1, så att grundvattnet rymmer sin etikett.
{
  const p = 'h4d1', HH = 560, L = K.landskap(p, { djupJord: true }), { GY } = K.G;
  let ut = K.defs(p) + L.bak + L.hav;
  // gruvans ingång i fjällets fot och högen med gruvavfall
  ut += `  <path d="M180 ${GY} V${GY - 26} C180 ${GY - 40} 204 ${GY - 40} 204 ${GY - 26} V${GY}Z" fill="${F.stam}" stroke="${INK}" stroke-width="1.6" data-del="gruva"/>\n`;
  ut += `  <path d="M352 ${GY + 1} C362 ${GY - 30} 380 ${GY - 42} 402 ${GY - 44} C424 ${GY - 42} 444 ${GY - 30} 456 ${GY + 1}Z" fill="${F.berg[1]}" stroke="${INK}" stroke-width="1.6" data-del="gruvavfall" ${K.hind(352, GY - 44, 456, GY)}/>\n`;
  [[376, GY - 14], [398, GY - 28], [420, GY - 12], [438, GY - 4], [388, GY - 2]].forEach(([x, y]) => { ut += `  <circle cx="${x}" cy="${y}" r="5" fill="${F.berg[0]}" stroke="${INK}" stroke-width="1"/>\n`; });
  ut += K.planta(548, GY, 1.1) + K.planta(592, GY + 2, 0.85);
  ut += K.led([['M', 404, GY + 8], ['C', 404, 420, 420, 480, 462, 484], ['L', 510, 484], ['C', 546, 484, 552, 430, 550, GY + 30]], METALL, 9, 'data-led="1"');
  ut += K.etikett(160, 296, 'gruva', { anchor: 'middle' });
  ut += K.steg(1, 350, 220, ['metaller lakas ut', 'ur gruvavfallet']) + K.steg(2, 280, 500, ['sprids i', 'grundvattnet']) + K.steg(3, 640, 270, ['grödor tar upp', 'metallerna']);
  S.skriv(FIL('d1'), W, HH, 'Metaller sprids i tre steg: metaller lakas ut ur gruvavfallet, sprids i marken och grundvattnet och tas upp av grödorna på en åker.', ut);
}

// ---------- D2. Biomagnifikation i en näringskedja (förlopp) ----------
// Plankton → småfisk → abborre → gädda, med pilar "äts av". Under varje: punkter för metylkvicksilvret, fler för varje steg.
function fisk2(x, y, l, hk, fyll, tag = '') {
  const h = l * hk;
  return `  <g data-del="fisk" ${tag}>\n  <path d="M${r2(x + l * 0.5)} ${r2(y)} C${r2(x + l * 0.25)} ${r2(y - h * 0.8)} ${r2(x - l * 0.2)} ${r2(y - h * 0.62)} ${r2(x - l * 0.32)} ${r2(y)} C${r2(x - l * 0.2)} ${r2(y + h * 0.62)} ${r2(x + l * 0.25)} ${r2(y + h * 0.8)} ${r2(x + l * 0.5)} ${r2(y)}Z" fill="${fyll}" stroke="${INK}" stroke-width="1.4"/>\n` +
    `  <path d="M${r2(x - l * 0.3)} ${r2(y)} L${r2(x - l * 0.5)} ${r2(y - h * 0.5)} L${r2(x - l * 0.5)} ${r2(y + h * 0.5)}Z" fill="${fyll}" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/>\n` +
    `  <circle cx="${r2(x + l * 0.32)}" cy="${r2(y - h * 0.12)}" r="2" fill="${INK}"/>\n  </g>\n`;
}
{
  const HH = 212, Y = 58, X = [42, 140, 254, 376], ANTAL = [2, 6, 12, 24];
  let ut = '';
  [[34, Y - 6, 20], [48, Y + 6, 120], [30, Y + 10, 60]].forEach(([x, y, v]) => { ut += `  <ellipse cx="${x}" cy="${y}" rx="7" ry="3.5" transform="rotate(${v} ${x} ${y})" fill="${F.lov[2]}" stroke="${INK}" stroke-width="1" data-del="plankton"/>\n`; });
  ut += fisk2(X[1], Y, 48, 0.36, F.ljus) + fisk2(X[2], Y, 76, 0.4, F.lov[0]) + fisk2(X[3], Y, 108, 0.24, F.lov[1]);
  for (let i = 0; i < 3; i++) ut += pil2(X[i] + [16, 30, 44][i], Y, X[i + 1] - [30, 44, 60][i], Y);
  ['plankton', 'småfisk', 'abborre', 'gädda'].forEach((n, i) => { ut += t2(X[i], Y + 44, n); });
  // punkterna: sex i bredd, nedifrån och upp
  ANTAL.forEach((n, i) => { for (let k = 0; k < n; k++) { const x = X[i] + ((k % 6) - 2.5) * 11, y = 160 - Math.floor(k / 6) * 11; ut += `  <circle cx="${r2(x)}" cy="${y}" r="3.6" fill="${METALL}" data-hg="${i}"/>\n`; } });
  ut += `  <circle cx="14" cy="192" r="3.6" fill="${METALL}"/>\n` + t2(24, 197, '= metylkvicksilver: halten ökar för varje steg', 'text-anchor="start"');
  H4.d2 = ANTAL;
  S.skriv(FIL('d2'), W2, HH, 'En näringskedja från plankton via småfisk och abborre till gädda. Under varje djur visar punkterna halten metylkvicksilver, som ökar för varje steg.', ut);
}

// ---------- D3. Radon i ett hus (landskap, struktur) ----------
// Huset i genomskärning med källare i jorden. Radonet (signaturfärgen, som prickarna i Materias m4-b4) kommer upp ur
// berggrunden genom sprickor i grunden, frigörs ur brunnsvattnet och avges från väggarna av blåbetong. Inga siffror.
{
  const p = 'h4d3', HH = 600, L = K.landskap(p, { djupJord: true }), { GY } = K.G, RA = SIGN, BB = F.regnmoln[1];
  const X0 = 330, X1 = 480, TAK = 220, KG = GY + 52;
  let ut = K.defs(p) + L.bak + L.hav;
  // väggar av blåbetong, rum, källare, bottenplatta med sprickor, tak
  ut += `  <g data-del="hus" ${K.hind(X0 - 10, TAK - 60, X1 + 10, KG + 8)}>\n`;
  ut += `  <rect x="${X0}" y="${TAK}" width="${X1 - X0}" height="${KG - TAK}" fill="${BB}" stroke="${INK}" stroke-width="1.6"/>\n`;
  ut += `  <rect x="${X0 + 10}" y="${TAK + 10}" width="${X1 - X0 - 20}" height="${GY - TAK - 16}" fill="${F.ljus}"/>\n  <rect x="${X0 + 10}" y="${GY + 4}" width="${X1 - X0 - 20}" height="${KG - GY - 12}" fill="${F.ljus}"/>\n`;
  ut += `  <rect x="${X0 - 8}" y="${KG - 8}" width="${396 - X0 + 8}" height="10" fill="${F.grund}" stroke="${INK}" stroke-width="1.2" data-del="bottenplatta"/>\n  <rect x="412" y="${KG - 8}" width="${X1 + 8 - 412}" height="10" fill="${F.grund}" stroke="${INK}" stroke-width="1.2" data-del="bottenplatta"/>\n`;
  ut += `  <path d="M${X0 - 12} ${TAK} L${(X0 + X1) / 2} ${TAK - 56} L${X1 + 12} ${TAK}Z" fill="${F.stam}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>\n  </g>\n`;
  // brunnen till höger om huset, ner i berggrunden
  const BX = 530;
  ut += `  <rect x="${BX - 7}" y="${GY - 10}" width="14" height="${560 - GY + 10}" fill="${F.vattendrag}" stroke="${INK}" stroke-width="1.4" data-del="brunn"/>\n`;
  ut += `  <path d="M${BX - 7} ${GY - 4} H${X1}" stroke="${INK}" stroke-width="3" fill="none" data-del="ledning"/>\n`;
  // radonet: genom sprickor i grunden (huvudvägen), ur brunnsvattnet och ur väggarna
  ut += K.led([['M', 404, 590], ['L', 404, KG - 18]], RA, 9, 'data-led="1"');
  ut += K.led([['M', BX, 556], ['L', BX, GY + 16], ['C', BX, GY - 10, BX - 20, GY - 30, BX - 60, GY - 34]], RA, 5, 'data-gren="brunn"');
  ut += K.led([['M', X0 + 4, 268], ['L', X0 + 40, 268]], RA, 4, 'data-gren="vagg"') + K.led([['M', X1 - 4, 250], ['L', X1 - 40, 250]], RA, 4, 'data-gren="vagg2"');
  ut += K.etikett(320, 252, 'väggar av', { anchor: 'end' }) + K.etikett(320, 279, 'blåbetong', { anchor: 'end' });
  ut += K.etikett(388, 432, 'radon genom', { anchor: 'end' }) + K.etikett(388, 459, 'sprickor i grunden', { anchor: 'end' });
  ut += K.etikett(548, 260, 'radon ur') + K.etikett(548, 287, 'brunnsvattnet');
  ut += K.etikett(388, 560, 'uran i berggrunden:', { anchor: 'end' }) + K.etikett(388, 587, 'radon bildas', { anchor: 'end' });
  S.skriv(FIL('d3'), W, HH, 'Ett hus i genomskärning. Radon från uranet i berggrunden kommer in genom sprickor i grunden. Radon frigörs också ur vattnet från brunnen och från väggar av blåbetong.', ut);
}

// ---------- D4. Radonets sönderfallskedja (Fördjupning, punkter under varandra) ----------
{
  const HH = 268, Y0 = 50, DY = 46, XN = 40, XT = 262;
  const RADER = [['uran-238', '4,5 miljarder år'], ['radium-226', '1 600 år'], ['radon-222', '3,8 dygn'], ['radondöttrar (polonium)', 'minuter'], ['bly-206', 'stabilt']];
  let ut = t2(XN - 14, 20, 'ämne', 'text-anchor="start" font-style="italic"') + t2(XT, 20, 'halveringstid', 'text-anchor="start" font-style="italic"');
  RADER.forEach(([n, t], i) => {
    const y = Y0 + i * DY, radon = i === 2;
    ut += `  <circle cx="${XN - 14}" cy="${y - 5}" r="6" fill="${radon ? SIGN : F.ljus}" stroke="${INK}" stroke-width="1.4" data-led="${i + 1}"/>\n`;
    ut += t2(XN, y, n, `text-anchor="start"${radon ? ` font-weight="bold" fill="${SIGN}"` : ''}`) + t2(XT, y, t, `text-anchor="start"${radon ? ` font-weight="bold" fill="${SIGN}"` : ''}`);
    if (i < RADER.length - 1) ut += pil2(XN - 14, y + 3, XN - 14, y + DY - 14);
  });
  S.skriv(FIL('d4'), W2, HH, 'Radonets sönderfallskedja som punkter under varandra: uran-238, halveringstid 4,5 miljarder år; radium-226, 1 600 år; radon-222, 3,8 dygn; radondöttrar som polonium, minuter; bly-206, stabilt.', ut);
}

// ======================================================================================================================
// TEXT E. Plast i miljön
// ======================================================================================================================

// plastbit: en oregelbunden bit i plastens färg (fast slump per frö)
function plastbit(x, y, r, fro, tag = '') {
  const rnd = (() => { let a = fro >>> 0; return () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; }; })();
  const n = 6, P = Array.from({ length: n }, (_, i) => { const v = 2 * Math.PI * i / n + rnd() * 0.6, rr = r * (0.65 + rnd() * 0.45); return [x + rr * Math.cos(v), y + rr * Math.sin(v)]; });
  return `  <path d="M${P.map(q => q.map(r2).join(' ')).join(' L')}Z" fill="${PLAST}" stroke="${INK}" stroke-width="${r > 6 ? 1.2 : 0.8}" stroke-linejoin="round" data-plast="1" ${tag}/>\n`;
}
// plastflaska liggande (v = 0) eller stående (v = -90), mitt (x, y), längd l
function flaska(x, y, l, v = 0, fyll = PLAST, tag = '') {
  const h = l * 0.36, n = l * 0.14;
  return `  <g data-del="flaska" transform="rotate(${v} ${r2(x)} ${r2(y)})" ${tag}>\n  <path d="M${r2(x - l / 2)} ${r2(y - h / 2 + 4)} Q${r2(x - l / 2)} ${r2(y - h / 2)} ${r2(x - l / 2 + 4)} ${r2(y - h / 2)} H${r2(x + l / 2 - n - 8)} C${r2(x + l / 2 - n)} ${r2(y - h / 2)} ${r2(x + l / 2 - n)} ${r2(y - h / 4)} ${r2(x + l / 2 - n + 4)} ${r2(y - h / 5)} H${r2(x + l / 2)} V${r2(y + h / 5)} H${r2(x + l / 2 - n + 4)} C${r2(x + l / 2 - n)} ${r2(y + h / 4)} ${r2(x + l / 2 - n)} ${r2(y + h / 2)} ${r2(x + l / 2 - n - 8)} ${r2(y + h / 2)} H${r2(x - l / 2 + 4)} Q${r2(x - l / 2)} ${r2(y + h / 2)} ${r2(x - l / 2)} ${r2(y + h / 2 - 4)}Z" fill="${fyll}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>\n` +
    `  <rect x="${r2(x + l / 2 - 2)}" y="${r2(y - h / 4)}" width="${r2(l * 0.06)}" height="${r2(h / 2)}" fill="${F.regnmoln[1]}" stroke="${INK}" stroke-width="1.2"/>\n  </g>\n`;
}

// ---------- E1. Flaskan faller sönder till mikroplast (landskap, förlopp, steg 1–3) ----------
// Plastens väg i plastens färg (PLAST): från flaskan på stranden ut i havet, där bitarna blir allt mindre, till
// mikroplasten, som visas i en förstoring. Solljuset (gult) gör plasten spröd.
{
  const p = 'h4e1', HH = 560, L = K.landskap(p), { GY } = K.G, MP = [848, 470], FC = [800, 196], FR = 70;
  let ut = K.defs(p) + L.bak + L.hav;
  ut += flaska(580, GY - 9, 64, -8);
  ut += gulRak(70, 56, 566, GY - 26, 'data-gren="sol"');
  [[700, 398, 13, 1], [728, 410, 10, 2], [772, 424, 7, 3], [792, 436, 6, 4]].forEach(([x, y, r, f]) => { ut += plastbit(x, y, r, f); });
  [[832, 462], [842, 476], [856, 466], [864, 480], [848, 490], [870, 460]].forEach(([x, y], i) => { ut += plastbit(x, y, 3, 10 + i); });
  ut += K.led([['M', 616, GY - 2], ['C', 640, 350, 660, 380, 686, 390]], PLAST, 9, 'data-led="1"');
  ut += K.led([['M', 744, 412], ['C', 760, 420, 770, 430, 780, 444]], PLAST, 6, 'data-led="2"');
  ut += K.led([['M', 800, 446], ['C', 812, 456, 818, 462, 824, 466]], PLAST, 4, 'data-led="3"');
  // förstoringen av mikroplasten: ledlinjer från bitarna till cirkeln
  ut += linje(MP[0] - 14, MP[1] - 14, FC[0] - FR * 0.5, FC[1] + FR * 0.87, INK, 1.2, 'data-ledare="1"') + linje(MP[0] + 14, MP[1] - 14, FC[0] + FR * 0.5, FC[1] + FR * 0.87, INK, 1.2, 'data-ledare="1"');
  ut += `  <circle cx="${FC[0]}" cy="${FC[1]}" r="${FR}" fill="${F.hav[0]}" stroke="${INK}" stroke-width="2" data-del="forstoring"/>\n`;
  [[770, 180, 14, 21], [812, 166, 11, 22], [834, 212, 13, 23], [786, 226, 10, 24], [820, 240, 8, 25]].forEach(([x, y, r, f]) => { ut += plastbit(x, y, r, f); });
  ut += `  <path d="M760 150 C776 142 790 156 806 146" fill="none" stroke="${PLAST}" stroke-width="3" stroke-linecap="round" data-fiber="1"/>\n`;
  ut += K.steg(1, 296, 120, ['solljuset gör', 'plasten spröd']) + K.steg(2, 690, 474, ['vågor och', 'nötning'], 'h', { vit: true });
  ut += K.steg(3, 712, 112, ['mikroplast:', 'mindre än 5 mm'], 'v');
  S.skriv(FIL('e1'), W, HH, 'En plastflaska blir mikroplast i tre steg: solljuset gör plasten spröd, vågor och nötning får den att spricka i allt mindre bitar, och till slut blir den mikroplast, mindre än 5 millimeter, som syns i en förstoring.', ut);
}

// ---------- E2. Gifter på en plastbit förs in i näringskedjan (förlopp, steg 1–3) ----------
function djurplankton(x, y, s = 1, tag = '') {
  return `  <g data-del="djurplankton" ${tag}>\n  <path d="M${r2(x - 16 * s)} ${r2(y)} C${r2(x - 14 * s)} ${r2(y - 12 * s)} ${r2(x + 10 * s)} ${r2(y - 12 * s)} ${r2(x + 16 * s)} ${r2(y)} C${r2(x + 10 * s)} ${r2(y + 10 * s)} ${r2(x - 14 * s)} ${r2(y + 10 * s)} ${r2(x - 16 * s)} ${r2(y)}Z" fill="${F.ljus}" stroke="${INK}" stroke-width="1.4"/>\n` +
    `  <path d="M${r2(x - 12 * s)} ${r2(y - 6 * s)} C${r2(x - 24 * s)} ${r2(y - 26 * s)} ${r2(x - 34 * s)} ${r2(y - 22 * s)} ${r2(x - 40 * s)} ${r2(y - 14 * s)} M${r2(x - 12 * s)} ${r2(y - 4 * s)} C${r2(x - 26 * s)} ${r2(y - 12 * s)} ${r2(x - 36 * s)} ${r2(y - 4 * s)} ${r2(x - 42 * s)} ${r2(y + 4 * s)} M${r2(x + 14 * s)} ${r2(y + 2 * s)} L${r2(x + 26 * s)} ${r2(y + 10 * s)}" fill="none" stroke="${INK}" stroke-width="1.4" stroke-linecap="round"/>\n` +
    `  <circle cx="${r2(x - 9 * s)}" cy="${r2(y - 2 * s)}" r="1.8" fill="${INK}"/>\n  </g>\n`;
}
{
  const HH = 206, Y = 66, X = [70, 218, 366], GIFT = KOL;
  let ut = rekt(0, 8, W2, 116, VATSKA, `data-del="vatten"`);
  // få gifter i vattnet, många på plastbiten
  [[20, 28], [150, 110], [290, 24], [420, 100], [126, 30], [330, 112]].forEach(([x, y]) => { ut += `  <circle cx="${x}" cy="${y}" r="2.6" fill="${GIFT}" data-gift="vatten"/>\n`; });
  ut += plastbit(X[0], Y, 26, 41);
  [[-14, -8], [-4, -14], [8, -10], [16, 0], [8, 10], [-6, 12], [-16, 4], [0, 0], [-6, -4], [6, 4]].forEach(([dx, dy]) => { ut += `  <circle cx="${X[0] + dx}" cy="${Y + dy}" r="2.6" fill="${GIFT}" data-gift="plast"/>\n`; });
  ut += djurplankton(X[1] + 8, Y, 1.4) + plastbit(X[1] + 4, Y + 1, 6, 42);
  ut += fisk2(X[2] + 6, Y, 96, 0.36, F.lov[0]) + djurplankton(X[2] - 4, Y + 1, 0.55);
  ut += pil2(X[0] + 34, Y, X[1] - 54, Y) + pil2(X[1] + 40, Y, X[2] - 50, Y);
  ut += steg2(1, X[0] - 48, 150, ['gifter samlas', 'på plastbiten'], 'h') + steg2(2, X[1] - 50, 150, ['djurplankton', 'äter plasten'], 'h') + steg2(3, X[2] - 54, 150, ['en fisk äter', 'planktonet'], 'h');
  S.skriv(FIL('e2'), W2, HH, 'Miljögifter i tre steg: gifterna samlas på en plastbit i havet, ett djurplankton äter plastbiten och en fisk äter djurplanktonet. På plasten är halten av gifter högre än i vattnet.', ut);
}

// ---------- E3. Biobaserad polyeten och PLA (jämförelse) ----------
// Två rader och tre kolumner: plasten och råvaran, vad som händer i havet och i en industriell kompost.
{
  const HH = 216, KX = [8, 170, 312], RY = [76, 160];
  let ut = t2(KX[1], 24, 'i havet', 'text-anchor="start" font-style="italic"') + t2(KX[2], 24, 'i industriell', 'text-anchor="start" font-style="italic"') + t2(KX[2], 43, 'kompost', 'text-anchor="start" font-style="italic"');
  ut += linje(4, 52, W2 - 4, 52, INK, 1) + linje(4, 132, W2 - 4, 132, INK, 0.8);
  const rad3 = (y, kol, rader, extra = '') => rader.map((t, i) => t2(KX[kol], y + i * RAD2, t, `text-anchor="start" ${typeof extra === 'function' ? extra(i) : extra}`)).join('');
  ut += rad3(RY[0], 0, ['biobaserad', 'polyeten', 'av sockerrör'], i => i < 2 ? 'font-weight="bold"' : 'font-style="italic"');
  ut += rad3(RY[0], 1, ['bryts ner', 'mycket långsamt']) + rad3(RY[0], 2, ['bryts ner', 'mycket långsamt']);
  ut += rad3(RY[1], 0, ['PLA', 'av majs eller', 'sockerrör'], i => i < 1 ? 'font-weight="bold"' : 'font-style="italic"');
  ut += rad3(RY[1], 1, ['bryts ner', 'mycket långsamt']) + rad3(RY[1], 2, ['bryts ner'], `font-weight="bold" fill="${SIGN}"`);
  S.skriv(FIL('e3'), W2, HH, 'Jämförelse av två bioplaster. Biobaserad polyeten av sockerrör bryts ner mycket långsamt både i havet och i en industriell kompost. PLA av majs eller sockerrör bryts ner mycket långsamt i havet men bryts ner i en industriell kompost.', ut);
}

// ---------- E4. Mekanisk och kemisk återvinning (Fördjupning, punkter under varandra) ----------
// Tre delar under varandra med stegen som en rad och kolkedjorna i Materias ritsätt (kolatomerna utan väte).
function kedja(x, y, n, tag = '', s = 5.5) {
  const d = s * 2.6, P = Array.from({ length: n }, (_, i) => [x + i * d, y + (i % 2 ? 5 : -5)]);
  let ut = `  <g data-kedja="${n}" ${tag}>\n`;
  for (let i = 1; i < n; i++) ut += `    <line x1="${r2(P[i - 1][0])}" y1="${r2(P[i - 1][1])}" x2="${r2(P[i][0])}" y2="${r2(P[i][1])}" stroke="#8A8A8A" stroke-width="${r2(s * 0.5)}" stroke-linecap="round"/>\n`;
  P.forEach(([px, py]) => { ut += AM.atomKula(px, py, 'C', s); });
  return { ut: ut + '  </g>\n', slut: x + (n - 1) * d };
}
function monomer(x, y, tag = '', s = 5.5) {
  const d = s * 2.6;
  return `  <g data-monomer="1" ${tag}>\n    <line x1="${r2(x)}" y1="${r2(y - 2)}" x2="${r2(x + d)}" y2="${r2(y - 2)}" stroke="#8A8A8A" stroke-width="${r2(s * 0.35)}"/>\n    <line x1="${r2(x)}" y1="${r2(y + 2)}" x2="${r2(x + d)}" y2="${r2(y + 2)}" stroke="#8A8A8A" stroke-width="${r2(s * 0.35)}"/>\n` +
    AM.atomKula(x, y, 'C', s) + AM.atomKula(x + d, y, 'C', s) + '  </g>\n';
}
{
  const HH = 306, DEL = [{ y: 0, rubrik: 'mekanisk återvinning', rad: 'sortera, tvätta, smälta, forma', not: 'kedjorna blir kortare' },
    { y: 102, rubrik: 'kemisk återvinning', rad: 'bryta kedjorna, monomerer, ny plast', not: 'ny plast lika bra som ny' },
    { y: 204, rubrik: 'pyrolys', rad: 'värme utan syre: olja och gas', not: '' }];
  let ut = '';
  DEL.forEach((d, i) => {
    const y = d.y, yk = y + 70;
    if (i) ut += linje(4, y + 2, W2 - 4, y + 2, INK, 0.8, 'data-skiljelinje="1"');
    ut += t2(8, y + 22, d.rubrik, 'text-anchor="start" font-weight="bold"') + t2(8, y + 42, d.rad, 'text-anchor="start"');
    const a = kedja(14, yk, 9); ut += a.ut + pil2(a.slut + 14, yk, a.slut + 42, yk);
    const x0 = a.slut + 54;
    if (i === 0) { const b = kedja(x0, yk - 14, 5), c = kedja(x0 + 10, yk + 16, 4); ut += b.ut + c.ut + t2(x0 + 82, yk + 5, d.not, 'text-anchor="start" font-style="italic"'); }
    if (i === 1) { for (let k = 0; k < 3; k++) ut += monomer(x0 + k * 34, yk); ut += pil2(x0 + 96, yk, x0 + 118, yk); const c = kedja(x0 + 130, yk, 7); ut += c.ut; }
    if (i === 2) { ut += kedja(x0, yk - 10, 4).ut + kedja(x0 + 60, yk - 10, 3).ut + kedja(x0 + 110, yk - 10, 5).ut;
      ut += AM.atomKula(x0 + 6, yk + 16, 'C', 5.5) + kedja(x0 + 40, yk + 16, 2).ut + AM.atomKula(x0 + 94, yk + 16, 'C', 5.5) + kedja(x0 + 124, yk + 16, 2).ut; }
  });
  S.skriv(FIL('e4'), W2, HH, 'Tre sätt att återvinna plast, under varandra. Mekanisk återvinning: sortera, tvätta, smälta och forma; kedjorna blir kortare. Kemisk återvinning: kedjorna bryts till monomerer som blir ny plast. Pyrolys: värme utan syre ger olja och gas, korta kolkedjor.', ut);
}

// ======================================================================================================================
// TEXT F. Återvinning och livscykelanalys
// ======================================================================================================================

// ---------- F1. Linjär och cirkulär ekonomi (jämförelse) ----------
{
  const HH = 300, Y1 = 64, C = [220, 210];
  let ut = t2(8, 22, 'linjär ekonomi', 'text-anchor="start" font-weight="bold"');
  const ORD = [['råvaror', 34], ['tillverkning', 138], ['användning', 262], ['avfall', 386]];
  const BR = [48, 76, 78, 36]; let xo = 8;
  ORD.forEach(([t], i) => { ut += t2(xo, Y1, t, 'text-anchor="start"'); xo += BR[i] + 8; if (i < 3) { ut += pil2(xo, Y1 - 5, xo + 32, Y1 - 5); xo += 40; } });
  ut += linje(4, 96, W2 - 4, 96, INK, 0.8, 'data-skiljelinje="1"') + t2(8, 124, 'cirkulär ekonomi', 'text-anchor="start" font-weight="bold"');
  // slingan medurs: tillverkning → användning → reparera och återanvända → materialåtervinning → tillverkning
  const N = [[C[0] - 138, C[1], ['tillverkning']], [C[0], C[1] - 52, ['användning']], [C[0] + 138, C[1], ['reparera och', 'återanvända']], [C[0], C[1] + 62, ['materialåtervinning']]];
  N.forEach(([x, y, r]) => { r.forEach((t, k) => { ut += t2(x, y + 5 + (k - (r.length - 1) / 2) * RAD2, t); }); });
  ut += bage(100, C[1] - 16, 108, C[1] - 52, 168, C[1] - 56) + bage(272, C[1] - 56, 332, C[1] - 52, 346, C[1] - 26);
  ut += bage(350, C[1] + 26, 344, C[1] + 58, 306, C[1] + 60) + bage(134, C[1] + 60, 92, C[1] + 58, 84, C[1] + 16);
  S.skriv(FIL('f1'), W2, HH, 'Linjär och cirkulär ekonomi. Linjär: råvaror, tillverkning, användning och avfall på en rak linje. Cirkulär: tillverkning, användning, reparera och återanvända, materialåtervinning och tillbaka till tillverkningen i en slinga.', ut);
}

// ---------- F2. Avfallstrappan (struktur) ----------
{
  const HH = 282, Y0 = 56, DY = 44, BH = 36, XS = 14;
  const STEG = ['förebygga', 'återanvända', 'materialåtervinning', 'energiåtervinning', 'deponering'];
  let ut = '';
  STEG.forEach((t, i) => {
    const x = 8 + i * XS * 2, y = Y0 + i * DY;
    ut += rekt(x, y, 330 - x, BH, VATE, `stroke="${INK}" stroke-width="1.4" data-trappsteg="${i + 1}"`);
    ut += t2(x + 12, y + 24, `<tspan font-weight="bold" fill="${SIGN}">${i + 1}</tspan> ${t}`, 'text-anchor="start"');
  });
  ut += pil2(380, Y0 + 4 * DY + BH, 380, Y0, '', INK, 2.4);
  ut += t2(W2 - 4, 18, 'högre upp: mindre resurser', 'text-anchor="end" font-style="italic"') + t2(W2 - 4, 37, 'och energi går åt', 'text-anchor="end" font-style="italic"');
  S.skriv(FIL('f2'), W2, HH, 'Avfallstrappan i fem steg uppifrån: förebygga, återanvända, materialåtervinning, energiåtervinning och deponering. Ju högre upp, desto mindre resurser och energi går åt.', ut);
}

// ---------- F3. Fyra material med förstoringar (jämförelse) ----------
// I varje ruta föremålet till vänster och en förstoring av materialet till höger: aluminiumets atomer (CPK #BFA6A6),
// pappersfibrer (korta och långa), plastens polymerkedjor (plastens färg) och blandade fibrer (bomull ljus, polyester i
// plastens färg).
{
  const HH = 316, CW = 220, CH = 156, R = 40, AL = '#BFA6A6';
  const lappar = [];
  const ruta = (k, foremal, struktur, namn, under) => {
    const x0 = (k % 2) * CW, y0 = Math.floor(k / 2) * CH, fc = [x0 + 150, y0 + 52], oc = [x0 + 50, y0 + 56];
    let ut = `  <g data-material="${namn}">\n` + foremal(oc[0], oc[1]);
    ut += linje(oc[0] + 22, oc[1] - 10, fc[0] - R * 0.8, fc[1] - R * 0.6, INK, 1) + linje(oc[0] + 22, oc[1] + 10, fc[0] - R * 0.8, fc[1] + R * 0.6, INK, 1);
    ut += `  <circle cx="${fc[0]}" cy="${fc[1]}" r="${R}" fill="${F.ljus}" stroke="${INK}" stroke-width="1.6" data-del="forstoring"/>\n` + struktur(fc[0], fc[1]);
    ut += t2(x0 + CW / 2, y0 + 118, namn, 'font-weight="bold"') + t2(x0 + CW / 2, y0 + 137, under, 'font-style="italic"');
    return ut + '  </g>\n';
  };
  let ut = '';
  // aluminiumburken: atomer tätt packade
  ut += ruta(0, (x, y) => `  <rect x="${x - 18}" y="${y - 34}" width="36" height="68" rx="5" fill="${AL}" stroke="${INK}" stroke-width="1.6" data-del="burk"/>\n  <path d="M${x - 18} ${y - 26} H${x + 18} M${x - 18} ${y + 26} H${x + 18}" stroke="${INK}" stroke-width="1.2"/>\n`,
    (x, y) => { let s = ''; for (let r = -3; r <= 3; r++) for (let c = -3; c <= 3; c++) { const px = x + c * 11 + (r % 2 ? 5.5 : 0), py = y + r * 9.5; if (Math.hypot(px - x, py - y) < R - 6) s += `  <circle cx="${r2(px)}" cy="${r2(py)}" r="5" fill="${AL}" stroke="${INK}" stroke-width="0.8" data-atom="Al"/>\n`; } return s; },
    'aluminiumburk', 'metallatomer');
  // papperet: korta och långa fibrer
  ut += ruta(1, (x, y) => `  <path d="M${x - 24} ${y - 32} H${x + 12} L${x + 24} ${y - 20} V${y + 32} H${x - 24}Z M${x + 12} ${y - 32} V${y - 20} H${x + 24}" fill="${F.ljus}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round" data-del="papper"/>\n`,
    (x, y) => [[-30, -14, 50, 8], [-26, 4, 34, -6], [-10, 20, 40, 12], [-28, -26, 16, -30], [6, -20, 28, -4], [-24, 26, -4, 30], [10, 0, 30, 18]].map(([a, b, c, d]) => `  <path d="M${x + a} ${y + b} Q${x + (a + c) / 2} ${y + (b + d) / 2 - 6} ${x + c} ${y + d}" fill="none" stroke="${F.stam}" stroke-width="2.6" stroke-linecap="round" data-fiber="papper"/>\n`).join(''),
    'papper', 'korta och långa fibrer');
  // plastflaskan: polymerkedjor
  ut += ruta(2, (x, y) => flaska(x, y, 66, -90, VATSKA),
    (x, y) => [-18, -6, 6, 18].map((dy, i) => `  <path d="M${x - 32} ${y + dy} q8 -8 16 0 t16 0 t16 0 t16 0" fill="none" stroke="${PLAST}" stroke-width="2.6" stroke-linecap="round" data-kedja-plast="${i}" transform="translate(0 ${i % 2 ? 2 : -2})"/>\n`).join(''),
    'plastflaska', 'polymerkedjor');
  // tröjan: blandade fibrer, bomull och polyester
  ut += ruta(3, (x, y) => `  <path d="M${x - 12} ${y - 30} L${x - 30} ${y - 22} L${x - 36} ${y - 4} L${x - 24} ${y} V${y + 32} H${x + 24} V${y} L${x + 36} ${y - 4} L${x + 30} ${y - 22} L${x + 12} ${y - 30} C${x + 8} ${y - 22} ${x - 8} ${y - 22} ${x - 12} ${y - 30}Z" fill="${F.lov[0]}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round" data-del="troja"/>\n`,
    (x, y) => [[-30, -16, 30, -10, 0], [-28, 0, 32, 6, 1], [-30, 16, 28, 20, 0], [-24, -28, 24, -22, 1], [-20, 28, 22, 26, 1]].map(([a, b, c, d, pe]) => `  <path d="M${x + a} ${y + b} Q${x} ${y + (b + d) / 2 + (pe ? 8 : -8)} ${x + c} ${y + d}" fill="none" stroke="${pe ? PLAST : F.jord[2]}" stroke-width="3" stroke-linecap="round" data-fiber="${pe ? 'polyester' : 'bomull'}"/>\n`).join(''),
    'klädesplagg', 'blandade fibrer');
  S.skriv(FIL('f3'), W2, HH, 'Fyra material med förstoringar: en aluminiumburk med metallatomer, ett papper med korta och långa fibrer, en plastflaska med polymerkedjor och ett klädesplagg med blandade fibrer av bomull och polyester.', ut);
}

// ---------- F4. Tygkassens livscykel (förlopp, steg 1–5) ----------
// De fem stegen under varandra och en rad under (Joachim 2026-12-22: inga kolumner med ikoner).
{
  const HH = 290, Y0 = 26, DY = 50;
  const STEG = ['bomullsodling', 'tillverkning', 'transport', 'användning', 'avfall'];
  let ut = '';
  STEG.forEach((t, i) => {
    const y = Y0 + i * DY;
    ut += steg2(i + 1, 22, y, [t], 'h');
    if (i < STEG.length - 1) ut += pil2(22, y + CR2 + 2, 22, y + DY - CR2 - 3);
  });
  ut += t2(11, Y0 + 4 * DY + 48, 'I varje steg räknas energi, vatten och utsläpp.', 'text-anchor="start"');
  S.skriv(FIL('f4'), W2, HH, 'Tygkassens livscykel i fem steg under varandra: bomullsodling, tillverkning, transport, användning och avfall. I varje steg räknas energi, vatten och utsläpp.', ut);
}

// ======================================================================================================================
// Kontroll, räknad ur de skrivna filerna: mått och 12 px (LEVERANSGUIDE-KEMI-TILLAGG §4), paletten, etiketterna fria från
// vägar, pilar, hinder och varandra (lib-kretslopp), att alla 25 bilder finns och ordningen på värmestrålningens pilar.
// ======================================================================================================================
const kontroll = [], kolla = (namn, ok, info) => kontroll.push({ namn, ok: !!ok, info });
const ALLA = ['a1', 'a2', 'a3', 'a4', 'b1', 'b2', 'b3', 'b4', 'b5', 'c1', 'c2', 'c3', 'c4', 'd1', 'd2', 'd3', 'd4', 'e1', 'e2', 'e3', 'e4', 'f1', 'f2', 'f3', 'f4'];
const PAL = new Set([...K.PALETT, INK, SIGN, KOL, SYRE, VATE, VATSKA, GRA, GUL, VARME, PLAST, METALL, KLOR, SYREF, mork(GRA), '#8a8a8a', '#bfa6a6', '#ffffff', 'none', ...Object.values(AM.ATOMFARG)].map(x => x.toLowerCase()));
const MINSTA = {};
function prova(namn, s) {
  const vb = s.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/), w = +vb[1], h = +vb[2], k = Math.min(493 / w, 338 / h);
  const fs_ = [...s.matchAll(/<text\b[^>]*font-size="([\d.]+)"/g)].map(m => +m[1]), px = Math.min(...fs_) * k;
  MINSTA[namn] = Math.round(px * 10) / 10;
  kolla(`${namn} mått och 12 px`, (w === W || w === W2) && h <= 603 && px >= 12, `${w} × ${h}, skala ${r2(k)}, minsta text ${Math.min(...fs_)} enheter = ${r2(px)} px`);
  const farg = [...s.matchAll(/(?:fill|stroke|stop-color)="([^"]+)"/g)].map(m => m[1].toLowerCase()).filter(x => !x.startsWith('url('));
  const utanfor = [...new Set(farg.filter(x => !PAL.has(x)))];
  kolla(`${namn} palett`, !utanfor.length, utanfor.length ? 'utanför: ' + utanfor.join(', ') : `${new Set(farg).size} färger`);
  const fri = K.kontroll(s, { amne: 'kol', steg: 0, landskap: false }).find(x => x.namn === 'etiketterna fria');
  kolla(`${namn} etiketterna fria`, fri.ok, fri.info);
}
for (const id of ALLA) { const fil = path.join(UT, FIL(id)); kolla(`h4-${id} finns`, fs.existsSync(fil), FIL(id)); if (fs.existsSync(fil)) prova('h4-' + id, S.las(FIL(id))); }
for (const id of ['a1', 'a2']) {
  // ordningen från vänster (Joachim 2026-12-22): sol in, upp från marken, ner mot marken, ut i rymden – ur filen
  const s = S.las(FIL(id)), x = g => +(s.match(new RegExp('data-gren="' + g + '" data-x="([0-9.]+)"')) || [])[1];
  const [upp, ned, utx] = id === 'a1' ? [x('utstralning'), x('aterstralning'), x('ut-i-rymden')] : [x('upp-1'), x('ned-1'), x('ut-1')];
  kolla(`h4-${id} ordningen: upp, ner, ut i rymden`, upp < ned && ned < utx, `upp ${upp}, ner ${ned}, ut ${utx}`);
  kolla(`h4-${id} värmestrålningen karminröd`, s.includes(`stroke="${VARME}"`) && !/#d9663a/i.test(s), VARME);
}
{
  const b3 = H4.b3; kolla('h4-B3 glesare ozon över Antarktis', b3.nHal * 4 < b3.n, `${b3.n} punkter, ${b3.nHal} inne i hålet`);
  kolla('h4-D2 halten ökar för varje steg', H4.d2.every((n, i) => !i || n > H4.d2[i - 1]), H4.d2.join(' < '));
}

const fel = kontroll.filter(x => !x.ok);
for (const x of kontroll) console.log(`${x.ok ? 'OK ' : 'FEL'} ${x.namn}: ${x.info}`);
console.log(`\n${S.antal} bilder skrivna till ${path.relative(process.cwd(), UT)}; ${kontroll.length - fel.length} av ${kontroll.length} kontroller OK`);
console.log('minsta text per bild (px): ' + Object.entries(MINSTA).map(([n, v]) => n.slice(3) + ' ' + String(v).replace('.', ',')).join(' · '));
if (fel.length) process.exitCode = 1;
