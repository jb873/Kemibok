// bilder-svg-plugg-np.js – de nationella provens bilder i Plugg inför slutprovet, ritade om i bokens stil (2026-12-23).
// Kör: node verktyg/bilder-svg-plugg-np.js
//
//   np-vt14-7    Stålullen på två vågar, 50,0 g före och 67,0 g efter                       materia-1/bilder
//   np-vt17-10   Järnullen på två vågar, före och efter förbränning                          materia-1/bilder
//   np-vt16-1    Ämne 1 + Ämne 2 → ? och alternativen A–D (partikelbild)                     materia-1/bilder
//   np-vt16-9    Atommodellerna 1904 → 1909 → 1913 (provets stavning ”Thompsons modell”)     materia-1/bilder
//   np-vt18-3    Samma atommodeller (”Thomsons modell”, fetstil som i provet)                materia-1/bilder
//   np-vt15-2    Gastuben med koldioxid och rutorna A–D                                      materia-2/bilder
//   np-vt16-7    Två vattenrör under ett handfat, det ena med droppar (teckning i stället för foto)  materia-2/bilder
//   np-vt19-9    Molekylmodellerna: morotens färgämne, vatten och en fettmolekyl              materia-2/bilder
//   np-vt15-12   Faktarutan: blandningen, natriumkloridkristallen och stearinmolekylen       materia-2/bilder
//   np-vt16-12   Faktarutan ”Kemisk rening” i fyra steg                                     materia-2/bilder
//
// Beskrivningarna: raderna [BILD NP-…] i avskrifterna NP-Materia-1.md och NP-Materia-2.md, ritade efter de renderade
// provsidorna. Partikelbilderna (vt16-1, vt15-2) och atommodellerna har partiklarnas lägen avlästa ur provsidorna och
// skalade, så att antal och uppställning är provets. Sakinnehållet är oförändrat; bara det dekorativa är förenklat
// (vågarnas knappar, kaklet, handen med pipetten, kniven och moroten i vt19-9 är utelämnade eller förenklade).
// Texterna i bilderna är provets, ordagrant (också ”Thompsons” i vt16-9).
//
// Stil som bilder-svg-plugg.js: 440 enheter breda, text minst 14, höjden högst 260, platt, transparent, Georgia-fallback,
// primitiverna och paletten ur lib-svg-bokstav.js och atommodeller.js. Färger utöver lib-svg-bokstav.js, alla redan i
// Materias figurer (bilder-svg-materia.js): jonernas toner #e8d6a6 och #bfd2dc (m5), stålets grå #a2a7ad (m9, FARG9.stal),
// sanden #d9bf8c (m10, SAND10) för det grumliga avloppsvattnet, och atommodeller.js protoner #C64B3A (elektronerna #3D6BA8 är lib:s kväveblå)
// och vita tecken #fff.
// Varje del bär data-attribut (data-ruta, data-enhet, data-atom …): kontrollen sist räknar ur de skrivna filerna.
'use strict';
const path = require('path');
const { INK, SIGN, KOL, SYRE, KVAVE, VATE, VATSKA, GRA, GUL, r2, txt, linje, cirkel, rekt, pil, skrivare } = require('./lib-svg-bokstav.js');
const AM = require('./atommodeller.js');
const JP = '#e8d6a6', JM = '#bfd2dc', STAL = '#a2a7ad', SAND = '#d9bf8c';   // Materias (m5, m9, m10)
const PROTON = AM.F.proton, ELEKTRON = AM.F.elektron, VIT = '#fff';
const W = 440, MINTEXT = 14, MAXHOJD = 260;
const S1 = skrivare(path.join(__dirname, '..', 'kapitel', 'plugg', 'materia', 'materia-1', 'bilder'));
const S2 = skrivare(path.join(__dirname, '..', 'kapitel', 'plugg', 'materia', 'materia-2', 'bilder'));
const rad = g => g * Math.PI / 180;
function slump(fro) { let a = fro >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const bokstav = (x, y, b) => txt(x, y, b, `font-size="18" font-weight="bold" text-anchor="start" data-bokstav="${b[0]}"`);
const ram = (x, y, w, h, id, extra = '') => rekt(x, y, w, h, 'none', `rx="3" stroke="${INK}" stroke-width="1.5" data-ram="${id}" ${extra}`);
const bana = (pts, slut = true) => 'M' + pts.map(p => `${r2(p[0])} ${r2(p[1])}`).join('L') + (slut ? 'Z' : '');
// text på flera rader (radavstånd 17 vid 14)
const rader = (x, y, lista, extra, steg = 17) => lista.map((t, i) => txt(x, y + i * steg, t, extra)).join('');

// =====================================================================================================================
// ---------- vt14:7 och vt17:10. Två vågar med stålull / järnull ----------
// Vågen och tussen ritade som o1-2 i bilder-svg-plugg.js (tussen en tråd i öglor, display), men tussen direkt på vågplattan
// som i provet (ingen skål), och texten under vågen som i provet. Provets röda och gröna knappar bredvid displayen är utelämnade (dekor).
// vt14: tussen lika grå före och efter, som i provet; vt17: tussen något mörkare efter, som i provet (stålets grå före,
// #8A8A8A efter).
function vagbild(S, fil, rubrik, ull, titel) {
  const HH = 136, rnd = slump(20140707), N = 44;
  const pkt = Array.from({ length: N }, (_, k) => { const t = k * 2.39 + rnd() * 0.6, rr = 0.45 + 0.55 * rnd(); return [56 * rr * Math.cos(t), 28 + 22 * rr * Math.sin(t)]; });
  const tuss = (cx, farg, tag) => { const p = pkt.map(([x, y]) => [cx + x, y]), m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    let d = `M${r2(m(p[0], p[1])[0])} ${r2(m(p[0], p[1])[1])}`;
    for (let k = 1; k < p.length - 1; k++) { const q = m(p[k], p[k + 1]); d += `Q${r2(p[k][0])} ${r2(p[k][1])} ${r2(q[0])} ${r2(q[1])}`; }
    return `  <path d="${d}" fill="none" stroke="${farg}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" ${tag}/>\n`; };
  const vag = (cx, id, massa, farg, text) => {
    let ut = `  <g data-panel="${id}">\n` + tuss(cx, farg, `data-ull="${id}" data-farg="${farg}"`);
    ut += rekt(cx - 80, 40, 160, 6, GRA, `stroke="${INK}" stroke-width="1.2" data-del="vagplatta"`);
    ut += rekt(cx - 90, 46, 180, 52, VATE, `rx="6" stroke="${INK}" stroke-width="1.5" data-del="vag"`);
    ut += rekt(cx - 50, 57, 100, 30, 'none', `rx="3" stroke="${INK}" stroke-width="1.3" data-del="display"`);
    ut += txt(cx, 79, `${massa} g`, `font-size="18" font-weight="bold" data-massa="${massa}"`);
    ut += txt(cx, 124, text, `font-size="16" font-weight="bold" data-under="${id}"`);
    return ut + '  </g>\n';
  };
  const ut = vag(110, 'fore', '50,0', ull[0], rubrik[0]) + vag(330, 'efter', '67,0', ull[1], rubrik[1]);
  S.skriv(fil, W, HH, titel, ut);
}
vagbild(S1, 'np-vt14-7.svg', ['Före', 'Efter'], [STAL, STAL], 'En tuss stålull på en våg som visar 50,0 g (före) och samma tuss på en våg som visar 67,0 g (efter)');
vagbild(S1, 'np-vt17-10.svg', ['Före förbränning', 'Efter förbränning'], [STAL, GRA], 'En tuss järnull på en våg som visar 50,0 g före förbränning och 67,0 g efter förbränning');

// =====================================================================================================================
// ---------- vt16:1. Ämne 1 + Ämne 2 → ? och alternativen A–D ----------
// Lägena avlästa ur provsidan (bildens pixlar, 2520 breda) och skalade med 0,1765: rutorna, molekylerna och atomerna
// ligger där de ligger i provet. Gula atomer i lib:s gula, blå i kvävets blå (provet: gult och mörkblått). Atomerna i en
// molekyl går in lite i varandra, som i provet. Ingen ruta har namn på ämnen.
const NP16_1 = (() => {
  const s = 0.1765, X = x => 8 + (x - 55) * s, Y = y => 6 + (y - 95) * s;
  const ruta = (id, x1, y1, x2, y2) => ({ id, x: X(x1), y: Y(y1), w: (x2 - x1) * s, h: (y2 - y1) * s });
  const M = (f, a, b) => ({ f, a: [X(a[0]), Y(a[1])], b: b ? [X(b[0]), Y(b[1])] : null });   // f: atomerna i ordning (G gul, B blå)
  return { s, r: 5.8, X, Y,
    rutor: [ruta('amne1', 337, 203, 748, 655), ruta('amne2', 997, 203, 1409, 655), ruta('fraga', 1805, 203, 2215, 655),
      ruta('A', 55, 937, 600, 1387), ruta('B', 676, 937, 1219, 1387), ruta('C', 1295, 937, 1838, 1387), ruta('D', 1915, 937, 2458, 1387)],
    mol: {
      amne1: [M('GG', [470, 317], [515, 273]), M('GG', [640, 290], [642, 350]), M('GG', [420, 563], [465, 519]), M('GG', [562, 445], [563, 505]), M('GG', [663, 522], [665, 583])],
      amne2: [M('BB', [1102, 325], [1147, 281]), M('BB', [1322, 288], [1324, 349]), M('BB', [1080, 493], [1082, 555]), M('BB', [1197, 430], [1199, 490]), M('BB', [1324, 515], [1327, 575])],
      fraga: [],
      A: [M('GG', [120, 1000], [120, 1055]), M('BB', [210, 1032], [257, 995]), M('BB', [363, 1020], [408, 982]), M('GG', [490, 1045], [537, 1083]), M('BB', [240, 1113], [243, 1177]),
        M('GG', [398, 1118], [400, 1177]), M('GG', [108, 1205], [152, 1165]), M('BB', [500, 1227], [500, 1287]), M('BB', [160, 1337], [207, 1298]), M('GG', [323, 1263], [325, 1325])],
      B: [M('GB', [765, 985], [768, 1040]), M('BG', [1070, 1003], [1118, 1042]), M('GB', [925, 1100], [880, 1140]), M('GB', [855, 1283], [810, 1320]), M('BG', [1130, 1248], [1130, 1308])],
      C: [M('GB', [1385, 985], [1388, 1040]), M('GB', [1540, 980], [1493, 1018]), M('BG', [1690, 1003], [1738, 1042]), M('GB', [1483, 1108], [1437, 1148]), M('BG', [1597, 1095], [1600, 1155]),
        M('BG', [1770, 1120], [1728, 1172]), M('GB', [1395, 1293], [1350, 1305]), M('GB', [1488, 1262], [1490, 1318]), M('GB', [1650, 1270], [1605, 1308]), M('BG', [1775, 1272], [1775, 1330])],
      D: [[2005, 985], [2160, 980], [2385, 1025], [2100, 1110], [2215, 1155], [2140, 1180], [2310, 1195], [2215, 1240], [2040, 1255], [2365, 1330]].map(p => M('G', p))
        .concat([[2285, 985], [2085, 1030], [1975, 1075], [2215, 1060], [2385, 1120], [2015, 1165], [2400, 1235], [1970, 1305], [2110, 1320], [2220, 1330]].map(p => M('B', p))) } };
})();
{
  const o = NP16_1, F = { G: GUL, B: KVAVE }, HH = 240;
  let ut = '';
  for (const r of o.rutor) {
    ut += `  <g data-ruta-ram="${r.id}">\n` + ram(r.x, r.y, r.w, r.h, r.id) + '  </g>\n';
    o.mol[r.id].forEach((m, k) => {
      const at = [m.a, m.b].filter(Boolean);
      ut += `  <g data-molekyl="${m.f}" data-ruta="${r.id}" data-enhet="${r.id}-${k + 1}">\n` + at.map((p, i) => cirkel(p[0], p[1], o.r, F[m.f[i]], INK, 1.1, `data-atom="${m.f[i]}"`)).join('') + '  </g>\n';
    });
  }
  const R = id => o.rutor.find(r => r.id === id);
  ut += txt(R('amne1').x + R('amne1').w / 2, R('amne1').y - 7, 'Ämne 1', 'font-size="15" data-etikett="amne1"');
  ut += txt(R('amne2').x + R('amne2').w / 2, R('amne2').y - 7, 'Ämne 2', 'font-size="15" data-etikett="amne2"');
  ut += txt(o.X(872), o.Y(428) + 6, '+', 'font-size="18" font-weight="bold"');
  ut += txt(R('fraga').x + R('fraga').w / 2, R('fraga').y + R('fraga').h / 2 + 7, '?', 'font-size="20" font-weight="bold" data-fraga="1"');
  // provets ihåliga pil
  const P = [[1477, 418], [1655, 418], [1655, 398], [1745, 428], [1655, 458], [1655, 438], [1477, 438]].map(([x, y]) => [o.X(x), o.Y(y)]);
  ut += `  <path d="${bana(P)}" fill="none" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round" data-del="pil"/>\n`;
  for (const id of ['A', 'B', 'C', 'D']) ut += bokstav(R(id).x + 3, R(id).y - 8, id + '.');
  S1.skriv('np-vt16-1.svg', W, HH, 'Ämne 1 med fem molekyler av två gula atomer och Ämne 2 med fem molekyler av två blå atomer reagerar; fyra rutor A–D visar olika förslag på vad som bildas', ut);
}

// =====================================================================================================================
// ---------- vt16:9 och vt18:3. Thomsons, Rutherfords och Bohrs atommodeller ----------
// Partiklarna i atommodeller.js stil: protonen röd med vitt plus, elektronen blå med vitt minus (provet: lila elektroner).
// Thomson: 11 + och 11 − i en stor cirkel, lägena avlästa ur provsidan och skalade. Rutherford: kärnan ”11+” och 11
// elektroner på tre ellipser som korsar varandra (4, 4 och 3). Bohr: kärnan ”11+” och skalen 2, 8, 1.
function partikel(x, y, r, typ, tag) {
  const a = r * 0.5, fyll = typ === '+' ? PROTON : ELEKTRON, kl = typ === '+' ? 'proton' : 'elektron';
  return `  <g data-partikel="${typ}" ${tag}>\n` + cirkel(x, y, r, fyll, VIT, 1.3, `class="${kl}"`) +
    `  <path d="M${r2(x - a)} ${r2(y)}H${r2(x + a)}${typ === '+' ? `M${r2(x)} ${r2(y - a)}V${r2(y + a)}` : ''}" stroke="${VIT}" stroke-width="1.8" stroke-linecap="round"/>\n  </g>\n`;
}
const karna11 = (x, y, ruta) => cirkel(x, y, 17, PROTON, VIT, 1.3, `class="karna" data-ruta="${ruta}" data-enhet="karna"`) + txt(x, y + 5, '11+', `font-size="14" font-weight="bold" fill="${VIT}" data-karna="11+"`);
const ATOM = { cy: 100, thomson: { cx: 72, R: 64, r: 6.8,
  plus: [[290, 393], [377, 381], [432, 410], [240, 435], [429, 455], [313, 494], [251, 522], [426, 522], [371, 556], [298, 603], [398, 594]],
  minus: [[330, 375], [316, 438], [373, 430], [273, 469], [228, 481], [461, 493], [377, 504], [303, 538], [262, 563], [438, 568], [343, 603]], mitt: [344, 491], Rp: 151 },
  ruth: { cx: 220, a: 62, b: 21, vrid: [90, 28, -28], t: [[12, 134, 221, 301], [14, 135, 215, 305], [124, 210, 340]] },
  bohr: { cx: 366, R: [29, 45, 61], e: [2, 8, 1], start: [-55, -90 + 22.5, -80] }, rE: 6.3 };
function atommodeller(S, fil, namn, fet) {
  const A = ATOM, cy = A.cy, HH = 196, f = fet ? ' font-weight="bold"' : '';
  let ut = '';
  // årtalen
  ut += txt(8, 18, 'År', `font-size="16" text-anchor="start"${f}`);
  ut += txt(A.thomson.cx + 4, 18, '1904', `font-size="16"${f} data-ar="1904"`) + txt(146, 18, '→', `font-size="16"${f}`);
  ut += txt(A.ruth.cx, 18, '1909', `font-size="16"${f} data-ar="1909"`) + txt(293, 18, '→', `font-size="16"${f}`);
  ut += txt(A.bohr.cx, 18, '1913', `font-size="16"${f} data-ar="1913"`);
  // Thomson
  { const T = A.thomson, sk = T.R / T.Rp, P = ([x, y]) => [T.cx + (x - T.mitt[0]) * sk, cy + (y - T.mitt[1]) * sk];
    ut += `  <g data-modell="thomson">\n` + cirkel(T.cx, cy, T.R, 'none', INK, 1.6, 'data-del="atom"');
    T.plus.forEach((p, k) => { const [x, y] = P(p); ut += partikel(x, y, T.r, '+', `data-ruta="thomson" data-enhet="p${k + 1}"`); });
    T.minus.forEach((p, k) => { const [x, y] = P(p); ut += partikel(x, y, T.r, '−', `data-ruta="thomson" data-enhet="e${k + 1}"`); });
    ut += '  </g>\n'; }
  // Rutherford
  { const R = A.ruth, cx = R.cx; let n = 0;
    ut += `  <g data-modell="rutherford">\n`;
    const elPunkt = (v, t) => { const c = Math.cos(rad(v)), s = Math.sin(rad(v)), x = R.a * Math.cos(rad(t)), y = R.b * Math.sin(rad(t)); return [cx + x * c - y * s, cy + x * s + y * c]; };
    R.vrid.forEach((v, i) => { const pts = Array.from({ length: 96 }, (_, k) => elPunkt(v, k * 360 / 96));
      ut += `  <path d="${bana(pts)}" fill="none" stroke="${INK}" stroke-width="1.5" data-ellips="${i + 1}"/>\n`; });
    ut += karna11(cx, cy, 'rutherford');
    R.vrid.forEach((v, i) => R.t[i].forEach(t => { const [x, y] = elPunkt(v, t); ut += partikel(x, y, A.rE, '−', `data-ruta="rutherford" data-enhet="e${++n}" data-ellipsnr="${i + 1}"`); }));
    ut += '  </g>\n'; }
  // Bohr
  { const B = A.bohr, cx = B.cx; let n = 0;
    ut += `  <g data-modell="bohr">\n` + B.R.map((R, i) => cirkel(cx, cy, R, 'none', INK, 1.5, `data-skal="${i + 1}"`)).join('') + karna11(cx, cy, 'bohr');
    B.R.forEach((R, i) => { for (let k = 0; k < B.e[i]; k++) { const g = rad(B.start[i] + k * 360 / B.e[i]);
      ut += partikel(cx + R * Math.cos(g), cy + R * Math.sin(g), A.rE, '−', `data-ruta="bohr" data-enhet="e${++n}" data-skalnr="${i + 1}"`); } });
    ut += '  </g>\n'; }
  // namnen under
  const fs = fet ? 14 : 15;
  ut += txt(A.thomson.cx, 188, namn, `font-size="${fs}"${f} data-namn="thomson"`) + txt(A.ruth.cx, 188, 'Rutherfords modell', `font-size="${fs}"${f} data-namn="rutherford"`) + txt(A.bohr.cx, 188, 'Bohrs modell', `font-size="${fs}"${f} data-namn="bohr"`);
  S.skriv(fil, W, HH, `Tre atommodeller med årtal: ${namn} (1904), Rutherfords modell (1909) och Bohrs modell (1913)`, ut);
}
atommodeller(S1, 'np-vt16-9.svg', 'Thompsons modell', false);
atommodeller(S1, 'np-vt18-3.svg', 'Thomsons modell', true);

// =====================================================================================================================
// ---------- vt15:2. Gastuben med koldioxid och rutorna A–D ----------
// Lägena avlästa ur provsidan (bildens pixlar, 2464 breda) och skalade med 0,18. Koldioxiden som i provet: kolatomen
// mellan två syreatomer, atomerna in i varandra, inga pinnar. A har samma uppställning som fönstret i tuben.
const NP15_2 = (() => {
  const s = 0.18, X = x => 8 + (x - 45) * s, Y = y => 4 + (y - 50) * s;
  const ruta = (id, x1, x2) => ({ id, x: X(x1), y: Y(50), w: (x2 - x1) * s, h: 448 * s, mx: (x1 + x2) / 2 });
  const tub = [[[1088, 903], [1090, 945], [1093, 990]], [[1222, 887], [1200, 925], [1177, 960]], [[1300, 917], [1302, 962], [1305, 1005]],
    [[1128, 1068], [1105, 1105], [1080, 1140]], [[1207, 1048], [1210, 1092], [1212, 1135]], [[1298, 1087], [1322, 1122], [1347, 1160]]];
  // A = tubens mönster flyttat in i rutan A (provets A är samma mönster)
  const flytta = (m, dx, dy) => m.map(mol => mol.map(([x, y]) => [x + dx, y + dy]));
  return { s, X, Y, rC: 4.5, rO: 3.6,
    rutor: [ruta('A', 45, 505), ruta('B', 680, 1138), ruta('C', 1313, 1772), ruta('D', 1947, 2405)],
    tub, mol: { tub, A: flytta(tub, 298 - 1212, 297 - 1025),
      C: [[[1498, 90], [1522, 128], [1547, 163]], [[1697, 85], [1695, 128], [1692, 170]], [[1383, 230], [1380, 273], [1378, 316]],
        [[1685, 272], [1710, 310], [1733, 345]], [[1470, 388], [1447, 425], [1423, 462]], [[1605, 377], [1603, 418], [1600, 462]]],
      D: [[[2088, 198], [2090, 240], [2093, 285]], [[2180, 232], [2157, 268], [2133, 302]], [[2250, 183], [2253, 225], [2256, 268]],
        [[2212, 268], [2215, 312], [2218, 355]], [[2160, 338], [2137, 375], [2112, 410]], [[2262, 320], [2287, 358], [2310, 393]]] },
    B: { C: [[925, 195], [755, 245], [1005, 260], [725, 390], [860, 400], [1085, 420]],
      O: [[865, 125], [1005, 110], [1060, 185], [820, 290], [900, 260], [1100, 300], [795, 365], [930, 345], [1000, 385], [805, 437], [940, 433], [1020, 457]] } };
})();
{
  const o = NP15_2, HH = 260, P = ([x, y]) => [o.X(x), o.Y(y)];
  // D: klungan något glesare (×1,06 kring mitten), så att två molekyler inte går in i varandra i den mindre skalan
  const Dm = o.mol.D.flat(), dmx = Dm.reduce((s, p) => s + p[0], 0) / Dm.length, dmy = Dm.reduce((s, p) => s + p[1], 0) / Dm.length;
  o.mol.D = o.mol.D.map(m => { const cx = m[1][0], cy = m[1][1], nx = dmx + (cx - dmx) * 1.06, ny = dmy + (cy - dmy) * 1.06; return m.map(([x, y]) => [x + nx - cx, y + ny - cy]); });
  const co2 = (m, ruta, k) => { const [a, c, b] = m.map(P);
    return `  <g data-molekyl="CO2" data-ruta="${ruta}" data-enhet="${ruta}-${k + 1}">\n` + cirkel(a[0], a[1], o.rO, SYRE, INK, 1, 'data-atom="O"') + cirkel(b[0], b[1], o.rO, SYRE, INK, 1, 'data-atom="O"') + cirkel(c[0], c[1], o.rC, KOL, INK, 1, 'data-atom="C"') + '  </g>\n'; };
  let ut = '';
  // linjerna från ventilen till rutorna
  const ventil = [1218, 705];
  for (const r of o.rutor) { const b = [r.mx, 515], p1 = [r.mx, 610], p2 = [ventil[0] + (r.mx - ventil[0]) * 0.35, 645];
    const [q0, q1, q2, q3] = [b, p1, p2, ventil].map(P);
    ut += `  <path d="M${r2(q0[0])} ${r2(q0[1])}C${r2(q1[0])} ${r2(q1[1])} ${r2(q2[0])} ${r2(q2[1])} ${r2(q3[0])} ${r2(q3[1])}" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round" data-linje="${r.id}"/>\n`; }
  // tuben
  const T = pts => bana(pts.map(P), true);
  const kropp = [[915, 1185], [915, 850], [935, 790], [1000, 755], [1100, 742], [1330, 742], [1435, 755], [1500, 790], [1530, 850], [1530, 1185]];
  ut += `  <path d="${T([[905, 1185], [1540, 1185], [1540, 1240], [1510, 1262], [935, 1262], [905, 1240]])}" fill="${STAL}" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round" data-del="fot"/>\n`;
  ut += `  <path d="${T(kropp)}" fill="${STAL}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" data-del="tub"/>\n`;
  { const [x, y] = P([1222, 739]); ut += `  <ellipse cx="${r2(x)}" cy="${r2(y)}" rx="${r2(85 * o.s)}" ry="${r2(12 * o.s)}" fill="${STAL}" stroke="${INK}" stroke-width="1.2" data-del="ventil"/>\n`; }
  { const [x, y] = P([1208, 708]); ut += rekt(x, y, 20 * o.s, 28 * o.s, KOL, `rx="1" data-del="munstycke"`); }
  { const [x1, y1] = P([1035, 843]), [x2, y2] = P([1388, 1207]); ut += rekt(x1, y1, x2 - x1, y2 - y1, VATE, `rx="3" stroke="${INK}" stroke-width="1.8" data-del="fonster"`); }
  o.mol.tub.forEach((m, k) => { ut += co2(m, 'tub', k); });
  // rutorna
  for (const r of o.rutor) {
    ut += ram(r.x, r.y, r.w, r.h, r.id) + bokstav(r.x + 6, r.y + 18, r.id + '.');
    if (r.id === 'B') {
      o.B.C.forEach((p, k) => { const [x, y] = P(p); ut += `  <g data-ruta="B" data-enhet="B-C${k + 1}">\n` + cirkel(x, y, o.rC, KOL, INK, 1, 'data-atom="C" data-los="1"') + '  </g>\n'; });
      o.B.O.forEach((p, k) => { const [x, y] = P(p); ut += `  <g data-ruta="B" data-enhet="B-O${k + 1}">\n` + cirkel(x, y, o.rO, SYRE, INK, 1, 'data-atom="O" data-los="1"') + '  </g>\n'; });
    } else o.mol[r.id].forEach((m, k) => { ut += co2(m, r.id, k); });
  }
  { const [x, y] = P([1218, 1420]); ut += txt(x, y, 'Gastub fylld med koldioxid', 'font-size="16" data-etikett="gastub"'); }
  S2.skriv('np-vt15-2.svg', W, HH, 'En gastub fylld med koldioxid, med sex koldioxidmolekyler i ett fönster, och fyra rutor A–D med förslag på hur molekylerna ser ut när de har släppts ut', ut);
}

// =====================================================================================================================
// ---------- vt16:7. Två vattenrör, det ena med droppar ----------
// Provet har ett foto: ett badrumshörn med två rör under handfatet och en förstoring av böjen. Här en teckning: till
// vänster väggen med handfatet och de två rören (den förstorade delen inringad), till höger förstoringen där det vänstra
// röret är täckt av droppar och det högra är torrt. Ingen text, och inget som visar vilket rör som är det kalla.
{
  const HH = 216, C = [318, 108], R = 98, rnd = slump(1607);
  let ut = '';
  // vänster: väggen
  ut += rekt(10, 10, 146, 196, VATE, `stroke="${INK}" stroke-width="1.5" data-del="vagg"`);
  for (let x = 34; x < 156; x += 24) ut += linje(x, 11, x, 186, JM, 1, 'data-del="fog"');
  for (let y = 34; y < 186; y += 24) ut += linje(11, y, 155, y, JM, 1, 'data-del="fog"');
  ut += rekt(11, 186, 144, 19, JM, 'data-del="golv"') + linje(11, 186, 155, 186, INK, 1.2);
  // handfatet
  ut += `  <path d="M66 11Q70 58 118 62L155 62L155 11Z" fill="${VATE}" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round" data-del="handfat"/>\n`;
  // de två rören i den lilla bilden: ner längs väggen och ut åt höger vid golvet
  const ror = (x, yb, r, tag) => { const d = `M${x} 62V${yb - r}Q${x} ${yb} ${x + r} ${yb}H155`;
    return `  <path d="${d}" fill="none" stroke="${INK}" stroke-width="5.5" ${tag}/>\n  <path d="${d}" fill="none" stroke="${STAL}" stroke-width="3" ${tag}/>\n`; };
  ut += ror(98, 176, 9, 'data-ror="liten-vanster"') + ror(110, 168, 7, 'data-ror="liten-hoger"');
  ut += cirkel(106, 170, 14, 'none', INK, 1.3, 'data-del="inringning"');
  // förstoringslinjerna: från den lilla cirkeln till den stora (yttre tangenter, ungefär)
  ut += linje(114, 159, C[0] + R * Math.cos(rad(-128)), C[1] + R * Math.sin(rad(-128)), INK, 1.2, 'data-del="forstoring"');
  ut += linje(115, 181, C[0] + R * Math.cos(rad(118)), C[1] + R * Math.sin(rad(118)), INK, 1.2, 'data-del="forstoring"');
  // höger: förstoringen
  ut += cirkel(C[0], C[1], R, VATE, INK, 2, 'data-del="lupp"');
  const korda = y => Math.sqrt(R * R - (y - C[1]) ** 2);
  ut += linje(C[0] - korda(52), 52, C[0] + korda(52), 52, JM, 1.4, 'data-del="fog"');
  // rören i förstoringen: ner uppifrån, en kvartsbåge och åt höger ut ur cirkeln
  const ROR = [{ id: 'vanster', x: 288, yh: 168, rb: 58, vat: true }, { id: 'hoger', x: 334, yh: 140, rb: 30, vat: false }];
  const banaRor = r => { const yt = C[1] - Math.sqrt(R * R - (r.x - C[0]) ** 2), xs = C[0] + korda(r.yh);
    return { d: `M${r.x} ${r2(yt)}V${r.yh - r.rb}A${r.rb} ${r.rb} 0 0 0 ${r.x + r.rb} ${r.yh}H${r2(xs)}`, yt, xs }; };
  for (const r of ROR) { const b = banaRor(r);
    ut += `  <path d="${b.d}" fill="none" stroke="${INK}" stroke-width="15" data-ror="${r.id}" data-kant="1"/>\n`;
    ut += `  <path d="${b.d}" fill="none" stroke="${STAL}" stroke-width="12" data-ror="${r.id}"/>\n`;
    ut += `  <path d="M${r.x - 2} ${r2(b.yt + 2)}V${r.yh - r.rb}" fill="none" stroke="${VATE}" stroke-width="2" stroke-linecap="round" data-ror="${r.id}" data-glans="1"/>\n`;
    if (r.vat) {   // dropparna: längs röret, på rörets yta (inom ±5 från mittlinjen)
      const punkt = t => { const L1 = r.yh - r.rb - b.yt, L2 = Math.PI * r.rb / 2, L3 = b.xs - r.x - r.rb, s = t * (L1 + L2 + L3);
        if (s < L1) return [r.x, b.yt + s, 0]; if (s < L1 + L2) { const v = (s - L1) / r.rb; return [r.x + r.rb - r.rb * Math.cos(v), r.yh - r.rb + r.rb * Math.sin(v), v]; }
        return [r.x + r.rb + (s - L1 - L2), r.yh, Math.PI / 2]; };
      for (let k = 0; k < 30; k++) { const t = 0.03 + 0.9 * (k + rnd() * 0.6) / 30, [px, py, v] = punkt(t), off = (rnd() - 0.5) * 9, nx = Math.cos(v), ny = -Math.sin(v);
        ut += cirkel(px + nx * off, py + ny * off, r2(1.8 + rnd() * 1.2), VATSKA, INK, 0.6, `data-droppe="${r.id}"`); }
    }
  }
  S2.skriv('np-vt16-7.svg', W, HH, 'Två vattenledningar längs en vägg under ett handfat; i förstoringen är det vänstra röret täckt av små vattendroppar och det högra röret torrt', ut);
}

// =====================================================================================================================
// ---------- kul-och-pinne-modeller för vt19:9 och vt15:12 ----------
// Kulorna i bokens färger (atommodeller.js: kol #3a3a3a, väte #f5f0e4, syre #C0392B), pinnarna grå som i atommodeller.js.
// Molekylen byggs som data (atomer och bindningar); varje pinne bär data-bind="i-j-n", så att kontrollen kan räkna
// bindningarna per atom ur filen.
function molekylData() {
  const m = { a: [], b: [] };
  m.atom = (t, x, y) => { m.a.push({ t, x, y }); return m.a.length - 1; };
  m.bind = (i, j, n = 1) => { m.b.push([i, j, n]); };
  m.fran = (i, t, g, L, n = 1) => { const p = m.a[i], k = m.atom(t, p.x + L * Math.cos(rad(g)), p.y + L * Math.sin(rad(g))); m.bind(i, k, n); return k; };
  m.metyl = (i, g, LC, LH) => { const c = m.fran(i, 'C', g, LC); [-52, 0, 52].forEach(d => m.fran(c, 'H', g + d, LH)); return c; };
  m.ruta = () => { const xs = m.a.map(a => a.x), ys = m.a.map(a => a.y); return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; };
  m.flytta = (dx, dy) => { m.a.forEach(a => { a.x += dx; a.y += dy; }); return m; };
  return m;
}
const KR = { C: 4, H: 2.6, O: 3.8 }, KF = { C: KOL, H: VATE, O: SYRE };
function ritaModell(m, namn, tag, rr = KR) {
  let ut = `  <g data-molekyl="${namn}" ${tag}>\n`;
  m.b.forEach(([i, j, n]) => { const A = m.a[i], B = m.a[j], L = Math.hypot(B.x - A.x, B.y - A.y), nx = -(B.y - A.y) / L, ny = (B.x - A.x) / L;
    for (let k = 0; k < n; k++) { const o = (k - (n - 1) / 2) * 2.4; ut += linje(A.x + nx * o, A.y + ny * o, B.x + nx * o, B.y + ny * o, GRA, n > 1 ? 1.2 : 1.6, `data-bind="${i}-${j}-${n}"`); } });
  m.a.forEach((a, i) => { ut += cirkel(a.x, a.y, rr[a.t], KF[a.t], INK, 0.8, `data-atom="${a.t}" data-i="${i}"`); });
  return ut + '  </g>\n';
}
const teckenforklaring = (x, y, steg, rr) => [['C', '= Kolatom'], ['H', '= Väteatom'], ['O', '= Syreatom']].map(([t, s], i) =>
  cirkel(x, y + i * steg - 5, rr[t] + 1.5, KF[t], INK, 0.8, `data-forklaring="${t}"`) + txt(x + 12, y + i * steg, s, 'font-size="14" text-anchor="start"')).join('');

// ---------- vt19:9. Färgämnet i en morot, vatten och en fettmolekyl ----------
// Färgämnet (betakaroten, C₄₀H₅₆): en kedja av 18 kolatomer i sicksack med fyra metylgrupper, och en sexring med tre
// metylgrupper i vardera änden; bara kol och väte. Den andra halvan är den första vriden ett halvt varv kring mitten.
// Fettmolekylen (C₅₇H₁₁₀O₆): tre raka kedjor av 18 kolatomer (karbonylkolet med syret uppåt först), var och en bunden via
// en syreatom till en kort lodrät kedja av tre kolatomer. Vattenmolekylen i samma skala. Provets kniv, morot och
// skärbräda är dekor och utelämnade; vattenmolekylen och teckenförklaringen står till höger om fettmolekylen.
function karoten() {
  const m = molekylData(), b = 15, LH = 9, LM = 14, dx = b * Math.cos(rad(30)), h = b * Math.sin(rad(30)) / 2;
  // kedjan C7 … C7′ (18 atomer), jämna index uppe, udda nere; metyl på 2, 6, 11, 15
  const kedja = []; for (let k = 0; k < 18; k++) kedja.push(m.atom('C', k * dx, k % 2 ? h : -h));
  for (let k = 1; k < 18; k++) m.bind(kedja[k - 1], kedja[k], k % 2 ? 2 : 1);   // C7=C8, C9=C10 … C15=C15′ … C7′=C8′
  for (let k = 0; k < 18; k++) { const g = k % 2 ? 90 : -90; if ([2, 6, 11, 15].includes(k)) m.metyl(kedja[k], g, LM, LH); else m.fran(kedja[k], 'H', g, LH); }
  // ringen vid C7 (vänster); den högra är samma ring vriden 180° kring kedjans mitt
  const ring = (c7, tecken) => {
    const p = m.a[c7], v0 = tecken > 0 ? 150 : -30, c6x = p.x + b * Math.cos(rad(v0)), c6y = p.y + b * Math.sin(rad(v0));
    const mx = c6x + b * Math.cos(rad(v0)), my = c6y + b * Math.sin(rad(v0)), bas = v0 + 180;   // C6 sitter på vinkeln bas (sett från mitten)
    const R = [0, 1, 2, 3, 4, 5].map(j => m.atom('C', mx + b * Math.cos(rad(bas + 60 * j)), my + b * Math.sin(rad(bas + 60 * j))));   // C6, C5, C4, C3, C2, C1 (C1 med de två metylgrupperna åt kedjans fria sida)
    m.bind(c7, R[0], 1); for (let j = 0; j < 6; j++) m.bind(R[j], R[(j + 1) % 6], j === 0 ? 2 : 1);
    const ut = j => bas + 60 * j;
    m.metyl(R[1], ut(1), LM, LH);                                                        // C5: en metylgrupp
    [2, 3, 4].forEach(j => { m.fran(R[j], 'H', ut(j) - 40, LH); m.fran(R[j], 'H', ut(j) + 40, LH); });   // C4–C2: CH₂
    m.metyl(R[5], ut(5) - 40, LM, LH); m.metyl(R[5], ut(5) + 40, LM, LH);              // C1: två metylgrupper
  };
  ring(kedja[0], 1); ring(kedja[17], -1);
  return m;
}
function fett(gx, y0, dy) {
  const m = molekylData(), LH = 8, dxk = 12;
  const g = [0, 1, 2].map(i => m.atom('C', gx, y0 + i * dy)); m.bind(g[0], g[1]); m.bind(g[1], g[2]);
  m.fran(g[0], 'H', -90, LH); m.fran(g[0], 'H', 180, LH); m.fran(g[1], 'H', 180, LH); m.fran(g[2], 'H', 180, LH); m.fran(g[2], 'H', 90, LH);
  g.forEach(c => { const y = m.a[c].y, o = m.fran(c, 'O', 0, 11), cc = m.fran(o, 'C', 0, 11); m.fran(cc, 'O', -90, 10, 2);
    let f = cc; for (let j = 1; j <= 17; j++) { const k = m.fran(f, 'C', 0, dxk); m.fran(k, 'H', -90, LH); m.fran(k, 'H', 90, LH); if (j === 17) m.fran(k, 'H', 0, LH); f = k; } });
  return m;
}
{
  let ut = txt(8, 15, 'Förenklad molekylmodell av färgämnet i en morot', 'font-size="14" text-anchor="start" data-rubrik="karoten"');
  const k = karoten(), [x1, y1, x2, y2] = k.ruta(); k.flytta(220 - (x1 + x2) / 2, 27 + KR.H - y1);
  ut += ritaModell(k, 'karoten', 'data-ruta="karoten" data-enhet="karoten"');
  const yk = k.ruta()[3] + KR.H;
  const fy = Math.round(yk + 22);
  ut += txt(8, fy, 'Fettmolekyl (matolja består av fettmolekyler)', 'font-size="14" text-anchor="start" data-rubrik="fett"');
  const f = fett(26, fy + 24, 26);
  ut += ritaModell(f, 'fett', 'data-ruta="fett" data-enhet="fett"');
  // höger om fettet: vattenmolekylen och teckenförklaringen
  ut += txt(292, fy + 20, 'Vattenmolekyl', 'font-size="14" text-anchor="start" data-rubrik="vatten"');
  const v = molekylData(), o = v.atom('O', 410, fy + 13); v.fran(o, 'H', 90 + 52.25, 8); v.fran(o, 'H', 90 - 52.25, 8);
  ut += ritaModell(v, 'vatten', 'data-ruta="vatten" data-enhet="vatten"');
  ut += rekt(288, fy + 36, 144, 70, 'none', `rx="3" stroke="${INK}" stroke-width="1.2" data-del="forklaring"`) + teckenforklaring(302, fy + 57, 21, KR);
  S2.skriv('np-vt19-9.svg', W, Math.ceil(Math.max(f.ruta()[3] + KR.H, fy + 106) + 8), 'Kul-och-pinne-modeller av färgämnet i en morot (bara kol och väte, en lång kedja med en ring i vardera änden), en vattenmolekyl och en fettmolekyl med tre långa kolkedjor', ut);
}

// ---------- vt15:12. Faktarutan: blandningen av natriumklorid och stearin ----------
// Ramen ”Fakta”; bägaren med det vita pulvret och två linjer till modellerna. Natriumkloridkristallen som jonerna i m5
// (natriumjon liten med plus i #e8d6a6, kloridjon större med minus i #bfd2dc; provet: lila och grönt), en tät klump i
// mönster. Stearinmolekylen (stearinsyra C₁₈H₃₆O₂) som i provet: karboxylgruppen till vänster (=O uppåt, OH åt vänster)
// och 17 kolatomer i sicksack, två väteatomer på varje och tre på den sista.
function jon(x, y, r, ladd, tag = '') {
  const fyll = ladd === '+' ? JP : JM, h = r2(Math.min(r * 0.46, 6.5)), b = r2(Math.max(1.5, Math.min(r * 0.17, 2.2)));
  let ut = `  <g data-jon="${ladd}" ${tag}>\n` + cirkel(x, y, r, fyll, INK, 1, 'class="jon"');
  ut += `  <path d="M${r2(x - h)} ${r2(y)}H${r2(x + h)}${ladd === '+' ? `M${r2(x)} ${r2(y - h)}V${r2(y + h)}` : ''}" stroke="${INK}" stroke-width="${b}" stroke-linecap="round"/>\n`;
  return ut + '  </g>\n';
}
function stearin(x0, yu, ydn, dx) {
  const m = molekylData(), LH = 9.5;
  const cc = m.atom('C', x0, yu); m.fran(cc, 'O', -90, 15, 2);
  const oh = m.atom('O', x0 - 13, ydn); m.bind(cc, oh); m.fran(oh, 'H', 180, 10);
  let f = cc;
  for (let j = 1; j <= 17; j++) { const nere = j % 2 === 1, k = m.atom('C', x0 + j * dx, nere ? ydn : yu); m.bind(f, k);
    const g = nere ? 90 : -90; m.fran(k, 'H', g - 33, LH); m.fran(k, 'H', g + 33, LH); if (j === 17) m.fran(k, 'H', -12, LH); f = k; }
  return m;
}
{
  const HH = 246, RR = { C: 4.3, H: 2.9, O: 4.1 };
  let ut = rekt(2, 2, 436, HH - 4, 'none', `rx="4" stroke="${INK}" stroke-width="1.5" data-del="faktaruta"`);
  ut += txt(14, 24, 'Fakta', 'font-size="17" font-weight="bold" text-anchor="start" data-rubrik="fakta"');
  // bägaren med pulvret
  ut += rader(112, 64, ['Blandning av natriumklorid', 'och stearin i ett kärl.'], 'font-size="14" data-etikett="blandning"');
  ut += `  <path d="M80 92Q78 88 74 87M80 92V146Q80 152 86 152H138Q144 152 144 146V92" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" data-del="bagare"/>\n`;
  ut += `  <path d="M82 150V136Q90 124 100 128Q108 118 118 124Q128 120 134 128Q140 128 142 134V150Z" fill="${VATE}" stroke="${INK}" stroke-width="1" stroke-linejoin="round" data-del="pulver"/>\n`;
  // kristallen: 5 × 4 joner om vartannat, natriumjon r 6, kloridjon r 8,5, avståndet 17,5
  const KX = 266, KY = 94, P = 17.5;
  ut += rader(318, 22, ['Förenklad modell av', 'en natriumkloridkristall.'], 'font-size="14" data-etikett="kristall"');
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) { const plus = (r + c) % 2 === 0;
    ut += jon(KX + (c - 2) * P, KY + (r - 1.5) * P, plus ? 6 : 8.5, plus ? '+' : '−', `data-ruta="kristall" data-enhet="j${r}-${c}" data-rad="${r}" data-kol="${c}"`); }
  ut += jon(326, 76, 6, '+', 'data-forklaring="1"') + txt(338, 81, '= Natriumjon', 'font-size="14" text-anchor="start"');
  ut += jon(326, 102, 8.5, '−', 'data-forklaring="1"') + txt(338, 107, '= Kloridjon', 'font-size="14" text-anchor="start"');
  // stearinmolekylen
  ut += rader(300, 150, ['Förenklad modell av', 'en stearinmolekyl.'], 'font-size="14" data-etikett="stearin"');
  const st = stearin(160, 205, 219, 15.4);
  ut += ritaModell(st, 'stearin', 'data-ruta="stearin" data-enhet="stearin"', RR);
  ut += teckenforklaring(18, 192, 20, RR);
  // linjerna från pulvret till modellerna
  ut += linje(126, 133, KX - 2.5 * P - 4, KY + 12, INK, 1, 'data-del="linje-kristall"') + linje(110, 140, 150, 182, INK, 1, 'data-del="linje-stearin"');
  S2.skriv('np-vt15-12.svg', W, HH, 'Faktaruta: en bägare med en blandning av natriumklorid och stearin i pulverform, en modell av en natriumkloridkristall av natriumjoner och kloridjoner, och en modell av en stearinmolekyl', ut);
}

// =====================================================================================================================
// ---------- vt16:12. Faktarutan ”Kemisk rening” ----------
// Provets fyra rutor står i rad; med texten i 14 ryms de inte i bredden 440, så här 2 × 2 med pilar 1 → 2, 2 → 3 (en
// vinklad pil ner till vänster) och 3 → 4. Texten till vänster i varje ruta (radbrytningen anpassad), teckningen till
// höger: E-kolven med det grumliga vattnet (sandens ton), kolven som hälls i bägaren, pipetten som droppar i bägaren
// (handen utelämnad), och bägaren med klar, blåaktig vätska och vit fällning på botten.
{
  const HH = 256, CW = 192, CH = 90, X = [10, 238], Y = [48, 158];
  let ut = rekt(2, 2, 436, HH - 4, 'none', `rx="4" stroke="${INK}" stroke-width="1.5" data-del="faktaruta"`);
  ut += txt(14, 24, 'Fakta', 'font-size="17" font-weight="bold" text-anchor="start" data-rubrik="fakta"') + txt(14, 42, 'Kemisk rening', 'font-size="14" font-weight="bold" text-anchor="start" data-rubrik="rening"');
  const STEG = [['Avloppsvatten', 'som innehåller', 'fosfatjoner.'], ['Vattenprov från', 'avloppsvatten.'], ['Järnklorid', 'tillsätts i', 'vattenprov.'], ['Fällning i fast', 'form bildas och', 'sjunker till', 'botten.']];
  const bagare = (x, yb, w, h, vatska, niva, tag) => {   // x mitt, yb botten
    let s = '';
    if (vatska) s += rekt(x - w / 2 + 1, yb - niva, w - 2, niva - 1, vatska, `data-vatska="${tag}"`);
    s += `  <path d="M${x - w / 2 - 3} ${yb - h - 2}L${x - w / 2} ${yb - h + 2}V${yb - 3}Q${x - w / 2} ${yb} ${x - w / 2 + 3} ${yb}H${x + w / 2 - 3}Q${x + w / 2} ${yb} ${x + w / 2} ${yb - 3}V${yb - h}" fill="none" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round" data-del="bagare-${tag}"/>\n`;
    return s; };
  const kolv = (pkt, vatskaPkt, tag) => (vatskaPkt ? `  <path d="${bana(vatskaPkt)}" fill="${SAND}" data-vatska="${tag}"/>\n` : '') +
    `  <path d="${bana(pkt, false)}" fill="none" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round" data-del="kolv-${tag}"/>\n`;
  STEG.forEach((t, i) => {
    const x = X[i % 2], y = Y[Math.floor(i / 2)];
    ut += `  <g data-steg="${i + 1}">\n` + rekt(x, y, CW, CH, VATE, `rx="5" stroke="${INK}" stroke-width="1.2" data-ruta-steg="${i + 1}"`);
    ut += rader(x + 8, y + 20, t, 'font-size="14" text-anchor="start" data-steg-text="1"');
    const px = x + 156, pb = y + CH - 10;
    if (i === 0) {   // E-kolven
      const K = [[px - 4, pb - 60], [px - 4, pb - 40], [px - 22, pb], [px + 22, pb], [px + 4, pb - 40], [px + 4, pb - 60]];
      const f = 14 / 40; ut += kolv(K, [[px - 22 + 18 * f * 0, pb], [px + 22, pb], [px + 22 - 18 * f, pb - 14], [px - 22 + 18 * f, pb - 14]], 'steg1');
    } else if (i === 1) {   // kolven (förminskad, lutad 115°) hälls i bägaren
      ut += bagare(px + 17, pb, 30, 34, SAND, 8, 'steg2');
      const M = [px + 6, pb - 38], sk = 0.72, c = Math.cos(rad(115)), s = Math.sin(rad(115));
      const T = ([dx, dy]) => { const u = dx * sk, v = (dy + 30) * sk; return [M[0] + u * c - v * s, M[1] + u * s + v * c]; };
      const K = [[-4, -30], [-4, -12], [-20, 26], [20, 26], [4, -12], [4, -30]].map(T);
      ut += kolv(K, [[0, -12], [4, -12], [20, 26], [2, 26]].map(T), 'steg2-kolv');
      ut += linje(M[0] + 1, M[1] + 2, M[0] + 2, pb - 9, SAND, 2.2, 'data-del="strale"');
    } else if (i === 2) {   // pipetten droppar i bägaren
      ut += bagare(px, pb, 36, 36, SAND, 20, 'steg3');
      ut += rekt(px - 2, pb - 66, 4, 22, VATE, `stroke="${INK}" stroke-width="1.1" data-del="pipett"`);
      ut += `  <path d="M${px - 2} ${pb - 44}L${px} ${pb - 39}L${px + 2} ${pb - 44}" fill="none" stroke="${INK}" stroke-width="1.1" stroke-linejoin="round" data-del="pipettspets"/>\n`;
      ut += `  <ellipse cx="${px}" cy="${pb - 70}" rx="5" ry="6" fill="${GRA}" stroke="${INK}" stroke-width="1.1" data-del="gummiblasa"/>\n`;
      ut += cirkel(px, pb - 31, 1.8, GUL, INK, 0.6, 'data-del="droppe"');
    } else {   // klar, blåaktig vätska och vit fällning
      ut += bagare(px, pb, 36, 44, VATSKA, 26, 'steg4');
      ut += `  <path d="M${px - 17} ${pb - 1}V${pb - 6}Q${px - 9} ${pb - 9} ${px} ${pb - 7}Q${px + 9} ${pb - 9} ${px + 17} ${pb - 6}V${pb - 1}Z" fill="${VATE}" stroke="${INK}" stroke-width="0.8" data-del="fallning"/>\n`;
    }
    ut += '  </g>\n';
  });
  // pilarna mellan stegen
  ut += pil(X[0] + CW + 4, Y[0] + CH / 2, X[1] - 4, Y[0] + CH / 2, INK, 2, 'data-pil="1-2"');
  { const xa = X[1] + CW / 2, ya = Y[0] + CH + 2, ym = (Y[0] + CH + Y[1]) / 2, xb = X[0] + CW / 2;
    ut += `  <path d="M${xa} ${ya}V${ym}H${xb}" fill="none" stroke="${INK}" stroke-width="2" stroke-linejoin="round" data-pil="2-3"/>\n` + pil(xb, ym, xb, Y[1] - 2, INK, 2, 'data-pil="2-3"'); }
  ut += pil(X[0] + CW + 4, Y[1] + CH / 2, X[1] - 4, Y[1] + CH / 2, INK, 2, 'data-pil="3-4"');
  S2.skriv('np-vt16-12.svg', W, HH, 'Faktaruta Kemisk rening i fyra steg: avloppsvatten med fosfatjoner, ett vattenprov hälls i en bägare, järnklorid tillsätts, och en fällning bildas och sjunker till botten', ut);
}

// =====================================================================================================================
// ---------- Kontroll: räknat ur de skrivna filerna ----------
const kontroll = [];
const kolla = (namn, ok, info) => kontroll.push({ namn, ok: !!ok, info });
const FILER = [[S1, 'np-vt14-7.svg'], [S1, 'np-vt17-10.svg'], [S1, 'np-vt16-1.svg'], [S1, 'np-vt16-9.svg'], [S1, 'np-vt18-3.svg'],
  [S2, 'np-vt15-2.svg'], [S2, 'np-vt16-7.svg'], [S2, 'np-vt19-9.svg'], [S2, 'np-vt15-12.svg'], [S2, 'np-vt16-12.svg']];
const EXTRA = [JP, JM, STAL, SAND, PROTON, ELEKTRON, VIT].map(s => s.toLowerCase());
const TILLATNA = new Set([INK, SIGN, KOL, SYRE, KVAVE, VATE, VATSKA, GRA, GUL, 'none'].map(s => s.toLowerCase()).concat(EXTRA));
const attrs = a => Object.fromEntries([...a.matchAll(/([\w-]+)="([^"]*)"/g)].map(m => [m[1], m[2]]));
function element(s) {
  const ut = [], stack = [{}];
  for (const m of s.matchAll(/<(\/?)(\w+)([^>]*?)(\/?)>([^<]*)/g)) {
    const [, sl, tag, at, sj] = m;
    if (tag === 'g') { if (sl) stack.pop(); else { const A = attrs(at); if (/transform=/.test(at)) throw new Error('transform används inte'); stack.push(Object.assign({}, stack[stack.length - 1], A)); if (sj) stack.pop(); } continue; }
    if (sl || ['svg', 'title', 'tspan'].includes(tag)) continue;
    const A = attrs(at), arv = stack[stack.length - 1];
    ut.push({ tag, A, ruta: A['data-ruta'] || arv['data-ruta'], enhet: A['data-enhet'] || arv['data-enhet'], arv, text: null, rad: m[0] });
  }
  return ut;
}
const texter = s => [...s.matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/g)].map(m => m[1].replace(/<[^>]+>/g, ''));
function grans(e) {
  const A = e.A, n = v => +v;
  if (e.tag === 'circle') return [n(A.cx) - n(A.r), n(A.cy) - n(A.r), n(A.cx) + n(A.r), n(A.cy) + n(A.r)];
  if (e.tag === 'ellipse') return [n(A.cx) - n(A.rx), n(A.cy) - n(A.ry), n(A.cx) + n(A.rx), n(A.cy) + n(A.ry)];
  if (e.tag === 'rect') return [n(A.x), n(A.y), n(A.x) + n(A.width), n(A.y) + n(A.height)];
  if (e.tag === 'line') return [Math.min(n(A.x1), n(A.x2)), Math.min(n(A.y1), n(A.y2)), Math.max(n(A.x1), n(A.x2)), Math.max(n(A.y1), n(A.y2))];
  if (e.tag === 'polygon') { const t = A.points.split(/[ ,]+/).map(Number), xs = t.filter((_, i) => i % 2 === 0), ys = t.filter((_, i) => i % 2); return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; }
  if (e.tag === 'path') { const xs = [], ys = []; let x = 0, y = 0;
    for (const [, c, arg] of A.d.matchAll(/([A-Za-z])([^A-Za-z]*)/g)) { const t = (arg.match(/-?\d*\.?\d+/g) || []).map(Number);
      if (c === 'Z') continue; if (c !== c.toUpperCase()) throw new Error('relativ bana: ' + A.d.slice(0, 40));
      if (c === 'H') { x = t[t.length - 1]; xs.push(x); ys.push(y); } else if (c === 'V') { y = t[t.length - 1]; xs.push(x); ys.push(y); }
      // bågar används bara som kvartscirklar mellan en lodrät och en vågrät sträcka (rören i vt16-7): hela bågen ligger
      // då i rektangeln mellan ändpunkterna
      else if (c === 'A') { for (let i = 0; i + 7 <= t.length; i += 7) { x = t[i + 5]; y = t[i + 6]; xs.push(x); ys.push(y); } }
      else { for (let i = 0; i + 1 < t.length; i += 2) { xs.push(t[i]); ys.push(t[i + 1]); } x = t[t.length - 2]; y = t[t.length - 1]; } }
    const sw = (+A['stroke-width'] || 0) / 2;
    return [Math.min(...xs) - sw, Math.min(...ys) - sw, Math.max(...xs) + sw, Math.max(...ys) + sw]; }
  if (e.tag === 'text') { const fs = n(A['font-size'] || 16), t = e.fulltext, bred = t.length * fs * (A['font-weight'] === 'bold' ? 0.62 : 0.56);
    const x = n(A.x), ank = A['text-anchor'] || 'start', x1 = ank === 'middle' ? x - bred / 2 : ank === 'end' ? x - bred : x; return [x1, n(A.y) - fs * 0.8, x1 + bred, n(A.y) + fs * 0.25]; }
  return null;
}
// varje tal och varje etikett i BILD-beskrivningen (texten i bilden, sammanfogad med mellanslag i ordning)
const ETIKETTER = {
  'np-vt14-7': ['50,0 g', '67,0 g', 'Före', 'Efter'],
  'np-vt17-10': ['50,0 g', '67,0 g', 'Före förbränning', 'Efter förbränning'],
  'np-vt16-1': ['Ämne 1', 'Ämne 2', '+', '?', 'A.', 'B.', 'C.', 'D.'],
  'np-vt16-9': ['År', '1904', '→', '1909', '1913', 'Thompsons modell', 'Rutherfords modell', 'Bohrs modell', '11+'],
  'np-vt18-3': ['År', '1904', '→', '1909', '1913', 'Thomsons modell', 'Rutherfords modell', 'Bohrs modell', '11+'],
  'np-vt15-2': ['Gastub fylld med koldioxid', 'A.', 'B.', 'C.', 'D.'],
  'np-vt16-7': [],
  'np-vt19-9': ['Förenklad molekylmodell av färgämnet i en morot', 'Vattenmolekyl', 'Fettmolekyl (matolja består av fettmolekyler)', '= Kolatom', '= Väteatom', '= Syreatom'],
  'np-vt15-12': ['Fakta', 'Blandning av natriumklorid och stearin i ett kärl.', 'Förenklad modell av en natriumkloridkristall.', '= Natriumjon', '= Kloridjon',
    'Förenklad modell av en stearinmolekyl.', '= Kolatom', '= Väteatom', '= Syreatom'],
  'np-vt16-12': ['Fakta', 'Kemisk rening', 'Avloppsvatten som innehåller fosfatjoner.', 'Vattenprov från avloppsvatten.', 'Järnklorid tillsätts i vattenprov.', 'Fällning i fast form bildas och sjunker till botten.'] };
const ALLA = {};
for (const [S, f] of FILER) {
  const s = S.las(f), namn = f.replace('.svg', ''), vb = s.match(/viewBox="0 0 ([\d.]+) ([\d.]+)" width="([\d.]+)" height="([\d.]+)"/);
  const els = element(s), tx = texter(s); let ti = 0; els.filter(e => e.tag === 'text').forEach(e => { e.fulltext = tx[ti++]; });
  ALLA[namn] = { s, els, tx };
  kolla(`${namn} mått`, vb && +vb[1] === W && +vb[2] <= MAXHOJD && vb[3] === vb[1] && vb[4] === vb[2], vb ? `${vb[1]} × ${vb[2]}` : 'viewBox saknas');
  kolla(`${namn} titel`, /<title id="t">[^<]{10,}<\/title>/.test(s), (s.match(/<title id="t">([^<]*)</) || [])[1]);
  const fs = [...s.matchAll(/font-size="([^"]+)"/g)].map(m => m[1]), tal = fs.map(Number);
  if (fs.length) kolla(`${namn} minsta text`, tal.every(v => !isNaN(v)) && Math.min(...tal) >= MINTEXT, `${Math.min(...tal)} enheter (${r2(Math.min(...tal) * 477 / 440)} px på målskärmen)`);
  else kolla(`${namn} minsta text`, true, 'ingen text i bilden (som i provet)');
  const farger = [...s.matchAll(/(?:fill|stroke)="([^"]+)"/g)].map(m => m[1].toLowerCase()), utanfor = [...new Set(farger.filter(c => !TILLATNA.has(c)))];
  const LIB = [INK, SIGN, KOL, SYRE, KVAVE, VATE, VATSKA, GRA, GUL].map(x => x.toLowerCase()), extra = [...new Set(farger.filter(c => EXTRA.includes(c) && !LIB.includes(c)))];
  kolla(`${namn} palett`, !utanfor.length, utanfor.length ? `utanför: ${utanfor.join(', ')}` : `${new Set(farger).size} färger${extra.length ? `, utöver lib: ${extra.join(', ')}` : ', alla i lib-svg-bokstav.js'}`);
  kolla(`${namn} platt och transparent`, !/<(linearGradient|radialGradient|filter|pattern|clipPath|mask)\b|opacity=/.test(s) && !/<rect[^>]*width="440"/.test(s), 'inga gradienter, filter, urklipp, genomskinlighet eller bakgrundsyta');
  const H = +vb[2], ute = els.map(e => [e, grans(e)]).filter(([, g]) => g && (g[0] < 0 || g[1] < 0 || g[2] > W || g[3] > H));
  kolla(`${namn} inom viewBox`, !ute.length, ute.length ? ute.slice(0, 3).map(([e, g]) => `${e.tag} ${g.map(r2).join(',')}`).join('; ') : `alla ${els.length} element inom 0–${W} × 0–${H} (text uppskattad)`);
  const kulor = els.filter(e => e.tag === 'circle' && e.enhet && e.ruta).map(e => ({ x: +e.A.cx, y: +e.A.cy, r: +e.A.r, enhet: e.enhet, ruta: e.ruta }));
  if (kulor.length) { let min = Infinity; const fel = [];
    for (let i = 0; i < kulor.length; i++) for (let j = i + 1; j < kulor.length; j++) { const a = kulor[i], b = kulor[j]; if (a.ruta !== b.ruta || a.enhet === b.enhet) continue;
      const d = Math.hypot(a.x - b.x, a.y - b.y) - a.r - b.r; min = Math.min(min, d); if (d < 0.5) fel.push(`${a.ruta} ${a.enhet}/${b.enhet} (${r2(d)})`); }
    kolla(`${namn} ingen överlappning`, !fel.length, fel.length ? fel.slice(0, 4).join('; ') : `${kulor.length} kulor, minsta mellanrum mellan olika partiklar ${r2(min)}`); }
  const hel = tx.join(' ').replace(/\s+/g, ' '), saknas = ETIKETTER[namn].filter(t => !hel.includes(t));
  kolla(`${namn} etiketter`, !saknas.length, saknas.length ? `saknas: ${saknas.join(' | ')}` : ETIKETTER[namn].length ? `alla ${ETIKETTER[namn].length} finns: ${ETIKETTER[namn].join(' · ')}` : 'inga etiketter i provets bild, ingen text här');
}

// vt14:7 och vt17:10: displayerna, texten under och tussens färg
for (const [namn, fore, efter, lika] of [['np-vt14-7', 'Före', 'Efter', true], ['np-vt17-10', 'Före förbränning', 'Efter förbränning', false]]) {
  const { s } = ALLA[namn], farg = id => (s.match(new RegExp(`data-ull="${id}" data-farg="([^"]+)"`)) || [])[1];
  const ok = new RegExp(`data-panel="fore"[\\s\\S]*data-massa="50,0">50,0 g<[\\s\\S]*>${fore}<`).test(s) && new RegExp(`data-panel="efter"[\\s\\S]*data-massa="67,0">67,0 g<[\\s\\S]*>${efter}<`).test(s);
  kolla(`${namn} vågarna`, ok && (lika ? farg('fore') === farg('efter') : farg('fore') !== farg('efter')), `före 50,0 g (”${fore}”), efter 67,0 g (”${efter}”); tussen ${farg('fore')} → ${farg('efter')}${lika ? ' (lika, som i provet)' : ' (mörkare efter, som i provet)'}`);
}
// vt16:1: molekylerna per ruta
{ const { els } = ALLA['np-vt16-1'];
  const rakna = id => { const enh = {}; els.filter(e => e.ruta === id && e.A['data-atom']).forEach(e => { (enh[e.enhet] = enh[e.enhet] || []).push(e.A['data-atom']); });
    const typ = {}; Object.values(enh).forEach(a => { const k = a.sort().join(''); typ[k] = (typ[k] || 0) + 1; }); return typ; };
  const FORV = { amne1: { GG: 5 }, amne2: { BB: 5 }, fraga: {}, A: { GG: 5, BB: 5 }, B: { BG: 5 }, C: { BG: 10 }, D: { G: 10, B: 10 } };
  const t = m => Object.entries(m).map(([k, v]) => `${v} × ${k}`).join(' + ') || 'tom';
  for (const [id, f] of Object.entries(FORV)) { const g = rakna(id);
    kolla(`np-vt16-1 ${id}`, Object.keys(f).length === Object.keys(g).length && Object.entries(f).every(([k, v]) => g[k] === v), `${t(g)} (G gul atom, B blå atom; provet: ${t(f)})`); } }
// vt16:9 och vt18:3: partiklarna i modellerna
for (const namn of ['np-vt16-9', 'np-vt18-3']) {
  const { els, tx } = ALLA[namn], p = (ruta, typ) => els.filter(e => e.tag === 'circle' && e.ruta === ruta && e.A.class === typ).length;
  kolla(`${namn} Thomson`, p('thomson', 'proton') === 11 && p('thomson', 'elektron') === 11, `${p('thomson', 'proton')} + och ${p('thomson', 'elektron')} − i en stor cirkel`);
  const ell = [1, 2, 3].map(i => els.filter(e => e.ruta === 'rutherford' && e.A.class === 'elektron' && e.arv['data-ellipsnr'] === String(i)).length);
  kolla(`${namn} Rutherford`, p('rutherford', 'karna') === 1 && p('rutherford', 'elektron') === 11 && els.filter(e => e.A['data-ellips']).length === 3, `kärnan 11+ och ${p('rutherford', 'elektron')} elektroner på tre ellipser (${ell.join(', ')})`);
  const skal = [1, 2, 3].map(i => els.filter(e => e.ruta === 'bohr' && e.A.class === 'elektron' && e.arv['data-skalnr'] === String(i)).length);
  kolla(`${namn} Bohr`, p('bohr', 'karna') === 1 && skal.join(',') === '2,8,1', `kärnan 11+ och skalen ${skal.join(', ')}`);
  kolla(`${namn} kärnorna`, tx.filter(t => t === '11+').length === 2, `”11+” ${tx.filter(t => t === '11+').length} gånger`);
}
// vt15:2: molekylerna per ruta; A samma uppställning som tuben; C utspridd, D hopklumpad
{ const { els } = ALLA['np-vt15-2'];
  const mol = id => { const enh = {}; els.filter(e => e.ruta === id && e.A['data-atom']).forEach(e => { (enh[e.enhet] = enh[e.enhet] || []).push(e); }); return Object.values(enh); };
  const sam = id => { const t = {}; mol(id).forEach(a => { const k = a.map(e => e.A['data-atom']).sort().join(''); t[k] = (t[k] || 0) + 1; }); return t; };
  const t = m => Object.entries(m).map(([k, v]) => `${v} × ${k}`).join(' + ');
  for (const [id, f] of Object.entries({ tub: { COO: 6 }, A: { COO: 6 }, B: { C: 6, O: 12 }, C: { COO: 6 }, D: { COO: 6 } })) { const g = sam(id);
    kolla(`np-vt15-2 ${id === 'tub' ? 'tuben' : id}`, Object.keys(f).length === Object.keys(g).length && Object.entries(f).every(([k, v]) => g[k] === v), `${t(g)}`); }
  const mitt = id => mol(id).map(a => { const c = a.find(e => e.A['data-atom'] === 'C'); return [+c.A.cx, +c.A.cy]; });
  const rel = id => { const m = mitt(id); return m.map(p => [r2(p[0] - m[0][0]), r2(p[1] - m[0][1])].join(',')).join(' '); };
  kolla('np-vt15-2 A som tuben', rel('A') === rel('tub'), 'samma uppställning, flyttad');
  const spr = id => { const m = mitt(id); let s = 0, n = 0; for (let i = 0; i < m.length; i++) for (let j = i + 1; j < m.length; j++) { s += Math.hypot(m[i][0] - m[j][0], m[i][1] - m[j][1]); n++; } return r2(s / n); };
  kolla('np-vt15-2 C utspridd, D tät', spr('C') > 1.4 * spr('A') && spr('D') < spr('A'), `medelavstånd mellan molekylerna: tuben/A ${spr('A')}, C ${spr('C')}, D ${spr('D')}`); }
// vt16:7: dropparna bara på det vänstra röret i förstoringen, ingen text
{ const { s, tx } = ALLA['np-vt16-7'], d = [...s.matchAll(/data-droppe="(\w+)"/g)].map(m => m[1]);
  kolla('np-vt16-7 dropparna', d.length >= 20 && d.every(x => x === 'vanster') && /data-ror="hoger"/.test(s) && !tx.length, `${d.length} droppar, alla på det vänstra röret; det högra torrt; ingen text`); }
// molekylerna i vt19:9 och vt15:12: sammansättning och valens, räknat ur filen
function molekylerI(s) {
  const ut = {};
  for (const g of s.matchAll(/<g data-molekyl="(\w+)"[^>]*>([\s\S]*?)<\/g>/g)) {
    const at = [...g[2].matchAll(/data-atom="(\w+)" data-i="(\d+)"/g)].map(m => m[1]), bind = [...g[2].matchAll(/data-bind="(\d+)-(\d+)-(\d)"/g)].map(m => [+m[1], +m[2], +m[3]]);
    const par = new Map(); bind.forEach(([i, j, n]) => par.set(`${i}-${j}`, n));   // en dubbelbindning är två streck med samma data-bind
    const tal = at.map(() => 0); for (const [k, n] of par) { const [i, j] = k.split('-').map(Number); tal[i] += n; tal[j] += n; }
    const V = { C: 4, H: 1, O: 2 }, fel = at.map((t, i) => tal[i] === V[t] ? null : `${t}${i}:${tal[i]}`).filter(Boolean);
    const n = t => at.filter(x => x === t).length;
    ut[g[1]] = { C: n('C'), H: n('H'), O: n('O'), fel, kedjor: null };
  }
  return ut;
}
{ const m = molekylerI(ALLA['np-vt19-9'].s), f = x => `C${x.C} H${x.H} O${x.O}${x.fel.length ? ' valensfel ' + x.fel.slice(0, 4).join(' ') : ', varje atom med rätt antal bindningar'}`;
  kolla('np-vt19-9 färgämnet', m.karoten && m.karoten.C === 40 && m.karoten.H === 56 && m.karoten.O === 0 && !m.karoten.fel.length, f(m.karoten) + ' (betakaroten C₄₀H₅₆, inget syre)');
  kolla('np-vt19-9 vattnet', m.vatten && m.vatten.O === 1 && m.vatten.H === 2 && !m.vatten.fel.length, f(m.vatten));
  kolla('np-vt19-9 fettet', m.fett && m.fett.C === 57 && m.fett.H === 110 && m.fett.O === 6 && !m.fett.fel.length, f(m.fett) + ' (tre kedjor av 18 kolatomer)'); }
{ const { s, els } = ALLA['np-vt15-12'], m = molekylerI(s);
  kolla('np-vt15-12 stearinet', m.stearin && m.stearin.C === 18 && m.stearin.H === 36 && m.stearin.O === 2 && !m.stearin.fel.length, `C${m.stearin.C} H${m.stearin.H} O${m.stearin.O}${m.stearin.fel.length ? ' valensfel ' + m.stearin.fel.join(' ') : ', varje atom med rätt antal bindningar'}`);
  const sj = [...s.matchAll(/data-jon="([+−])" data-ruta="kristall" data-enhet="[^"]+" data-rad="(\d)" data-kol="(\d)"/g)].map(x => ({ l: x[1], r: +x[2], c: +x[3] }));
  const vid = (r, c) => sj.find(j => j.r === r && j.c === c), omv = sj.every(j => [[1, 0], [0, 1]].every(([dr, dc]) => { const g = vid(j.r + dr, j.c + dc); return !g || g.l !== j.l; }));
  kolla('np-vt15-12 kristallen', sj.length === 20 && omv && els.filter(e => e.tag === 'circle' && e.arv['data-forklaring']).length === 2, `${sj.filter(j => j.l === '+').length} natriumjoner och ${sj.filter(j => j.l === '−').length} kloridjoner om vartannat, teckenförklaringen med båda`); }
// vt16:12: fyra steg och tre pilar i ordning
{ const { s } = ALLA['np-vt16-12'];
  kolla('np-vt16-12 stegen', (s.match(/data-ruta-steg="\d"/g) || []).length === 4 && ['1-2', '2-3', '3-4'].every(p => s.includes(`data-pil="${p}"`)) && /data-fallning|data-del="fallning"/.test(s) && /data-del="pipett"/.test(s), 'fyra rutor, pilarna 1 → 2 → 3 → 4, pipetten i steg 3 och fällningen i steg 4'); }

let rott = 0;
for (const k of kontroll) { if (!k.ok) rott++; console.log(`${k.ok ? 'GRÖNT' : 'RÖTT '}  ${k.namn}: ${k.info}`); }
console.log(`\n${kontroll.length - rott} av ${kontroll.length} gröna. ${S1.antal + S2.antal} bilder skrivna.`);
if (rott) process.exit(1);
