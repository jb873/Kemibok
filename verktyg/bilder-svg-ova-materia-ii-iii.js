// bilder-svg-ova-materia-ii-iii.js – de nya bilderna till pluggböckerna Materia II och III (arbetsordern Ova-och-pluggbok-
// II-III-Materia, 2027-01-01), i Materias stil. Pluggbok I:s bilder ritas av bilder-svg-ova.js, Organisks av
// bilder-svg-ova-organisk.js.
// Kör: node verktyg/bilder-svg-ova-materia-ii-iii.js
//
//   om4-p1   Syrets ruta med pilarna A–D till tecknet, namnet, atomnumret och atommassan   M4 6    periodiska-systemet-joner-och-bindningar/bilder
//   om6-p5   Fem slutna kärl A–E med partiklar                                          M6 10   amnens-egenskaper-blandningar-och-separation/bilder
//   om6-p13  Uppvärmningskurva för is från −20 °C till 120 °C, de plana delarna A och B  M6 18   amnens-egenskaper-…/bilder
//   om7-p19  Fyra bägare A–D, med och utan bottensats, ljus och mörk färg                M7 9    amnens-egenskaper-…/bilder
//   om8-p26  Destillationsapparat med kokkärl A, kylare B och uppsamlingskärl C          M8 7    amnens-egenskaper-…/bilder
//   om8-p27  Kromatogram av tre tuschpennor A–C                                          M8 8    amnens-egenskaper-…/bilder
//
// Beskrivningarna: raderna [BILD ÖM…] i doc/leveranser/<delkapitel>/Ova-Materia-M<n>-fardighetstraning-v1.md. Bilderna
// avslöjar aldrig svaret mer än beskrivningen: bara bokstäver vid pilarna i rutan (inga ordet atomnummer …), inga namn på
// aggregationsformerna, inga ord vid kurvans plana delar, inga ord mättad/omättad, inga namn på apparatens delar.
//
// Förlagorna i bilder-svg-materia.js, med samma mått och färger: rutan som m4-a1 (syrets ruta), kärlen och partiklarna
// som m6-b1 (allmänna runda partiklar i en ton, KALK; ingen rörelsepil eller vibrationsbåge, de står inte i beskrivningen),
// kurvan som m6-b5, bägarna som bagare9 och de olösta kornen som m7-b2, destillationen som m8-b2 (kolv, trefot, brännare,
// termometer, kylare med kylvatten in och ut) och fläckarna som m8-c1 (gul, röd och blå). Hjälpfunktionerna är kopierade
// härifrån ordagrant (bilder-svg-materia.js är ett skript som skriver alla Materias figurer när det körs, inget bibliotek).
//
// Val som inte står i beskrivningarna (rapporteras): ÖM6-P5 D har partiklar i kopparns färg #C88033 och något mindre
// (”andra sorts partiklar”). ÖM7-P19: bägare A är färglös med vita korn (som saltet i m7-b2); B–D är samma violetta lösning,
// ljus #dcc6e4 och mörk #6e3d80 (violett, som kaliumpermanganat, så att B inte liknar vattnet i A), och C:s bottensats är mörkvioletta kristaller – så att C och D (båda mörka) stämmer kemiskt.
// ÖM8-P27: ett papper med tre banor, bokstaven och tuschens färg (grön, grön, svart) under startlinjen; gul och blå på
// samma höjd i alla tre banorna (samma färgämnen).
//
// Stil: 440 enheter breda, ingen text under 14 enheter, höjden högst 260, platt, transparent, Georgia-fallback. Bokstäverna
// fetstil 18. Varje del bär data-attribut: kontrollen sist läser de skrivna filerna och räknar.
'use strict';
const path = require('path');
const { INK, SIGN, KOL, SYRE, KVAVE, VATE, VATSKA, GRA, GUL, r2, txt, linje, cirkel, rekt, pil, skrivare } = require('./lib-svg-bokstav.js');
const W = 440, MINTEXT = 14, MAXHOJD = 260;
const PTP = path.join(__dirname, '..', 'kapitel', 'materia', 'plugg-till-prov');
const S2 = skrivare(path.join(PTP, 'periodiska-systemet-joner-och-bindningar', 'bilder'));
const S3 = skrivare(path.join(PTP, 'amnens-egenskaper-blandningar-och-separation', 'bilder'));
const rad = g => g * Math.PI / 180;
const KALK = '#d6d2c8', KOPPAR = '#C88033', VED = '#b08a5c', BLA11 = KVAVE;
const LJUS = '#dcc6e4', MORK = '#6e3d80';   // violett lösning (som kaliumpermanganat), skild från vattnets ljusblå
const bokstav = (x, y, b, extra = '') => txt(x, y, b, `font-size="18" font-weight="bold" data-bokstav="${b}" ${extra}`);

// ---------- ur bilder-svg-materia.js (ordagrant) ----------
const pa = (c, R, g) => [c[0] + R * Math.cos(rad(g)), c[1] + R * Math.sin(rad(g))];
function klipp10(pts, klipp) {
  let ut = pts;
  klipp.forEach((p, k) => { const q = klipp[(k + 1) % klipp.length], inne = c => (q[0] - p[0]) * (c[1] - p[1]) - (q[1] - p[1]) * (c[0] - p[0]) >= 0;
    const skar = (c, d) => { const a1 = (q[0] - p[0]) * (c[1] - p[1]) - (q[1] - p[1]) * (c[0] - p[0]), a2 = (q[0] - p[0]) * (d[1] - p[1]) - (q[1] - p[1]) * (d[0] - p[0]), t = a1 / (a1 - a2); return [c[0] + t * (d[0] - c[0]), c[1] + t * (d[1] - c[1])]; };
    const inn = ut; ut = [];
    inn.forEach((c, j) => { const d = inn[(j + 1) % inn.length]; if (inne(c)) { ut.push(c); if (!inne(d)) ut.push(skar(c, d)); } else if (inne(d)) ut.push(skar(c, d)); }); });
  return ut;
}
const STRECK9 = 'stroke-dasharray="4 3"';
const skalstreck9 = (x1, x2, y, tag = '') => linje(x1, y, x2, y, INK, 1.2, `data-skalstreck="1" ${tag}`);
const niva9 = (x1, x2, y, tag = '') => linje(x1, y, x2, y, INK, 1.1, `${STRECK9} data-niva="1" ${tag}`);
const flamma9 = (x, yb, h, tag = '') => `  <path d="M${r2(x)} ${r2(yb)}C${r2(x - h * 0.42)} ${r2(yb)} ${r2(x - h * 0.4)} ${r2(yb - h * 0.55)} ${r2(x)} ${r2(yb - h)}C${r2(x + h * 0.4)} ${r2(yb - h * 0.55)} ${r2(x + h * 0.42)} ${r2(yb)} ${r2(x)} ${r2(yb)}Z" fill="${GUL}" stroke="${INK}" stroke-width="1.1" data-flamma="1" ${tag}/>\n`;
function bagare9(cx, top, bot, w, ny, fyll = VATSKA, tag = '') {
  const x1 = cx - w / 2, x2 = cx + w / 2;
  let ut = '';
  if (ny != null) ut += `  <path d="M${r2(x1 + 1)} ${r2(ny)}V${r2(bot - 6)}Q${r2(x1 + 1)} ${r2(bot - 1)} ${r2(x1 + 6)} ${r2(bot - 1)}H${r2(x2 - 6)}Q${r2(x2 - 1)} ${r2(bot - 1)} ${r2(x2 - 1)} ${r2(bot - 6)}V${r2(ny)}Z" fill="${fyll}" data-del="vatska"/>\n`;
  return ut + `  <path d="M${r2(x1)} ${r2(top)}V${r2(bot - 6)}Q${r2(x1)} ${r2(bot)} ${r2(x1 + 6)} ${r2(bot)}H${r2(x2 - 6)}Q${r2(x2)} ${r2(bot)} ${r2(x2)} ${r2(bot - 6)}V${r2(top)}" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" data-del="bagare" ${tag}/>\n`;
}
const KONTUR11 = `stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"`;
const rekt11 = ([x1, y1, x2, y2]) => [[x1, y1], [x2, y1], [x2, y2], [x1, y2]];
const poly11 = (pts, fyll, tag = '', kontur = '') => `  <polygon points="${pts.map(p => r2(p[0]) + ',' + r2(p[1])).join(' ')}" fill="${fyll}" ${kontur} ${tag}/>\n`;
const droppe11 = (x, y, tag = '') => `  <path d="M${r2(x)} ${r2(y - 5)}Q${r2(x + 4)} ${r2(y + 1)} ${r2(x)} ${r2(y + 3)}Q${r2(x - 4)} ${r2(y + 1)} ${r2(x)} ${r2(y - 5)}Z" fill="${VATSKA}" stroke="${INK}" stroke-width="0.9" data-droppe="1" ${tag}/>\n`;
const ledare11 = (x1, y1, x2, y2, tag = '') => linje(x1, y1, x2, y2, INK, 0.9, `data-ledare="1" ${tag}`);
const glasror11 = (d, tag = '') => `  <path d="${d}" fill="none" stroke="${INK}" stroke-width="6" stroke-linejoin="round" ${tag}/>\n  <path d="${d}" fill="none" stroke="${VATE}" stroke-width="3" stroke-linejoin="round" data-del="glasror"/>\n`;
const brannare11 = (cx, yb, h = 24) => `  <g data-utrustning="brannare">\n` + flamma9(cx, yb, h) + rekt(cx - 9, yb, 18, 6, GRA, `stroke="${INK}" stroke-width="1.1"`) + '  </g>\n';
const trefot11 = (cx, y, w, bord) => `  <g data-utrustning="trefot">\n` + linje(cx - w / 2, y, cx + w / 2, y, INK, 2.4) + linje(cx - w / 2 + 6, y, cx - w / 2 - 4, bord, INK, 1.8) + linje(cx + w / 2 - 6, y, cx + w / 2 + 4, bord, INK, 1.8) + '  </g>\n';
const kolvInre11 = (cx, cy, r) => Array.from({ length: 73 }, (_, k) => pa([cx, cy], r - 1, -90 + 5.6 + k * (360 - 11.2) / 72));
const kolv11 = (cx, cy, r, ytop, tag = '') => { const h = Math.sqrt(r * r - 49);
  return `  <path d="M${r2(cx - 7)} ${r2(ytop)}V${r2(cy - h)}A${r} ${r} 0 1 0 ${r2(cx + 7)} ${r2(cy - h)}V${r2(ytop)}" fill="none" ${KONTUR11} data-utrustning="kolv" ${tag}/>\n`; };
function kylare11(p1, p2, tag = '') {
  const L = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]), u = [(p2[0] - p1[0]) / L, (p2[1] - p1[1]) / L], n = [-u[1], u[0]], b = 13;
  const P = t => [p1[0] + u[0] * L * t, p1[1] + u[1] * L * t], hor = (t, s) => { const p = P(t); return [p[0] + n[0] * b * s, p[1] + n[1] * b * s]; };
  const mantel = [hor(0.1, -1), hor(0.9, -1), hor(0.9, 1), hor(0.1, 1)];
  const inn = hor(0.82, 1), utt = hor(0.18, -1), inn2 = [inn[0] + n[0] * 14, inn[1] + n[1] * 14], utt2 = [utt[0] - n[0] * 14, utt[1] - n[1] * 14];
  let ut = `  <g data-utrustning="kylare" ${tag}>\n` + glasror11(`M${r2(inn[0])} ${r2(inn[1])}L${r2(inn2[0])} ${r2(inn2[1])}M${r2(utt[0])} ${r2(utt[1])}L${r2(utt2[0])} ${r2(utt2[1])}`);
  ut += poly11(mantel, VATSKA, 'data-del="kylvatten"', `stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"`) + glasror11(`M${r2(p1[0])} ${r2(p1[1])}L${r2(p2[0])} ${r2(p2[1])}`, 'data-del="innerror"');
  const pin = [inn2[0] + n[0] * 22, inn2[1] + n[1] * 22], put = [utt2[0] - n[0] * 22, utt2[1] - n[1] * 22];
  ut += pil(pin[0], pin[1], inn2[0] + n[0] * 2, inn2[1] + n[1] * 2, BLA11, 2, 'data-kylvatten="in"') + pil(utt2[0] - n[0] * 2, utt2[1] - n[1] * 2, put[0], put[1], BLA11, 2, 'data-kylvatten="ut"');
  return { svg: ut + '  </g>\n', P, n, pin, put, hor };
}
const termometer11 = (x, top, bot) => rekt(x - 3, top, 6, bot - top, VATE, `rx="3" stroke="${INK}" stroke-width="1.2" data-del="termometer"`) + cirkel(x, bot + 3, 5, SYRE, INK, 1.2, 'data-del="termometerkula"');

// =====================================================================================================================
// ÖM4-P1 Syrets ruta med pilarna A–D (M4 färdighet 6)
// Rutan som m4-a1 (samma mått och text). Till höger i stället för etiketterna en bokstav och en pil till sin del:
// A tecknet, B namnet, C atomnumret, D atommassan (källans tabell). Bokstäverna står i delarnas ordning uppifrån.
const P1_4 = [['atomnummer', '8', 40, 22, 7, 'C'], ['tecken', 'O', 100, 58, 21, 'A'], ['namn', 'syre', 128, 19, 18, 'B'], ['atommassa', '16,00 u', 151, 16, 30, 'D']];
{
  const HH = 168, X = 110, Y = 8, B = 140, H = 152, cx = X + B / 2, LX = 340;
  let ut = rekt(X, Y, B, H, VATE, `rx="4" stroke="${INK}" stroke-width="2" data-del="ruta"`);
  for (const [del, t, y, fs, hb, b] of P1_4) {
    const mitt = y - fs * 0.34;
    ut += txt(cx, y, t, `font-size="${fs}"${del === 'tecken' ? ' font-weight="bold"' : ''} data-del="${del}"`);
    ut += pil(LX - 14, mitt, cx + hb + 6, mitt, INK, 1.6, `data-pil="${b}" data-till="${del}"`);
    ut += bokstav(LX, mitt + 6, b, `text-anchor="start" data-vid="${del}"`);
  }
  S2.skriv('om4-p1.svg', W, HH, 'Syrets ruta i periodiska systemet: överst talet 8, i mitten tecknet O, under det namnet syre och nederst 16,00 u. Pilar från bokstäverna till delarna: C till talet 8, A till tecknet O, B till namnet syre och D till 16,00 u.', ut);
}

// =====================================================================================================================
// ÖM6-P5 Fem rutor A–E med partiklar (M6 färdighet 5)
// Fem lika slutna kärl som m6-b1 (rx 8), bokstaven över. Partiklarna som m6-b1 (radie 7,5 där, 6,5 här i de smalare
// kärlen, ton KALK). A och D ett rutmönster i kärlets nedre del; D andra sorts partiklar (kopparns färg, radie 5,5).
// B tätt men oordnat i den nedre delen; C fem partiklar långt isär i hela kärlet; E tre.
const P5_6 = { w: 78, h: 104, y: 32, x: [4, 91.5, 179, 266.5, 354], r: 6.5 };
const P5_PART = (() => {
  const { w, h, y, x, r } = P5_6, bot = y + h;
  const rut = (x0, n, m, P, rr) => { const a = []; const xs = x0 + w / 2 - (n - 1) * P / 2; for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) a.push([xs + i * P, bot - rr - 3 - j * P]); return a; };
  return {
    A: { farg: KALK, r, p: rut(x[0], 5, 3, 13.6, r) },
    B: { farg: KALK, r, p: [[10, 11], [24, 14], [38, 10], [52, 13], [67, 10], [15, 28], [29, 28], [44, 27], [61, 26], [9, 42], [38, 41], [55, 40], [24, 52]].map(([dx, dy]) => [x[1] + dx, bot - dy]) },
    C: { farg: KALK, r, p: [[16, 16], [60, 26], [34, 52], [14, 86], [62, 88]].map(([dx, dy]) => [x[2] + dx, y + dy]) },
    D: { farg: KOPPAR, r: 5.5, p: rut(x[3], 5, 4, 11.6, 5.5) },
    E: { farg: KALK, r, p: [[20, 24], [58, 58], [24, 88]].map(([dx, dy]) => [x[4] + dx, y + dy]) }
  };
})();
{
  const { w, h, y, x } = P5_6, HH = y + h + 6;
  let ut = '';
  ['A', 'B', 'C', 'D', 'E'].forEach((b, i) => {
    const d = P5_PART[b];
    ut += bokstav(x[i] + w / 2, 22, b) + `  <g data-ruta="${b}" data-antal="${d.p.length}">\n` + rekt(x[i], y, w, h, 'none', `rx="8" stroke="${INK}" stroke-width="1.8" data-kar="${b}"`);
    ut += d.p.map(([px, py]) => cirkel(px, py, d.r, d.farg, INK, 1, `data-partikel="${b}"`)).join('') + '  </g>\n';
  });
  S3.skriv('om6-p5.svg', W, HH, 'Fem slutna kärl A–E med partiklar. A: tätt i ett mönster. B: tätt men oordnat. C: fem partiklar långt isär. D: tätt i ett mönster, andra sorts partiklar. E: tre partiklar långt isär.', ut);
}

// =====================================================================================================================
// ÖM6-P13 Uppvärmningskurva för is (M6 färdighet 18, Fördjupning)
// Som m6-b5: temperaturen mot tiden från −20 °C, vågrätt vid 0 °C, upp till 100 °C, vågrätt, upp till 120 °C. De plana
// delarna i signaturfärg med bokstaven A och B över (i stället för m6-b5:s ord, som är svaret). Skalan −20, 0, 100, 120.
const P13_6 = { X0: 62, Y0: 214, yT: t => 178 - t * 1.25 };
{
  const HH = 236, { X0, Y0, yT } = P13_6;
  let ut = pil(X0, Y0 + 2, X0, 14, INK, 1.6, 'data-axel="temperatur"') + pil(X0 - 2, Y0, 424, Y0, INK, 1.6, 'data-axel="tid"');
  ut += txt(X0 + 8, 20, 'temperatur (°C)', 'font-size="14" text-anchor="start"') + txt(424, Y0 + 20, 'tid', 'font-size="14" text-anchor="end"');
  for (const t of [-20, 0, 100, 120]) ut += skalstreck9(X0 - 6, X0, yT(t)) + txt(X0 - 10, yT(t) + 5, t < 0 ? '−' + -t : String(t), `font-size="14" text-anchor="end" data-tick="${t}"`);
  const P = [[X0, yT(-20)], [112, yT(0)], [196, yT(0)], [290, yT(100)], [382, yT(100)], [412, yT(120)]];
  ut += niva9(X0, 112, yT(0)) + niva9(X0, 290, yT(100)) + niva9(X0, 412, yT(120));
  ut += `  <path d="M${P.map(p => r2(p[0]) + ' ' + r2(p[1])).join('L')}" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" data-kurva="1"/>\n`;
  ut += linje(...P[1], ...P[2], SIGN, 4, 'data-plata="0"') + linje(...P[3], ...P[4], SIGN, 4, 'data-plata="100"');
  ut += bokstav((P[1][0] + P[2][0]) / 2, yT(0) - 12, 'A', 'data-vid="0"') + bokstav((P[3][0] + P[4][0]) / 2, yT(100) + 26, 'B', 'data-vid="100"');
  S3.skriv('om6-p13.svg', W, HH, 'Uppvärmningskurva för is: temperaturen stiger från −20 °C, står still vid 0 °C (plan del A), stiger till 100 °C, står still där (plan del B) och stiger sedan till 120 °C.', ut);
}

// =====================================================================================================================
// ÖM7-P19 Fyra bägare A–D (M7 färdighet 6)
// Fyra lika bägare (bagare9), bokstaven över. A: färglös lösning med vita olösta korn på botten (m7-b2). B: ljust violett, inget
// på botten. C: mörkt violett med olösta kristaller på botten. D: mörkt violett, inget på botten.
const P19_7 = { X: [62, 167, 272, 377], top: 36, bot: 140, w: 76, ny: 58,
  bagare: { A: { fyll: VATSKA, korn: VATE, farg: 'fargLos' }, B: { fyll: LJUS, korn: null, farg: 'ljus' }, C: { fyll: MORK, korn: '#3f1f4c', farg: 'mork' }, D: { fyll: MORK, korn: null, farg: 'mork' } } };
{
  const { X, top, bot, w, ny, bagare } = P19_7, HH = bot + 8;
  let ut = '';
  ['A', 'B', 'C', 'D'].forEach((b, i) => {
    const cx = X[i], d = bagare[b];
    ut += bokstav(cx, 22, b) + `  <g data-bagare="${b}" data-farg="${d.farg}" data-bottensats="${d.korn ? 'ja' : 'nej'}">\n` + bagare9(cx, top, bot, w, ny, d.fyll);
    if (d.korn) for (let rr = 0; rr < 3; rr++) for (let k = 0; k < 9 - 2 * rr; k++)
      ut += rekt(cx + (k - (8 - 2 * rr) / 2) * 6.6 - 3, bot - 8 - rr * 6, 6, 6, d.korn, `stroke="${INK}" stroke-width="0.8" data-olost="1"`);
    ut += '  </g>\n';
  });
  S3.skriv('om7-p19.svg', W, HH, 'Fyra bägare med lösning. A: färglös med olösta korn på botten. B: ljust violett, inget på botten. C: mörkt violett med olösta kristaller på botten. D: mörkt violett, inget på botten.', ut);
}

// =====================================================================================================================
// ÖM8-P26 Destillationsapparaten (M8 färdighet 5)
// Som m8-b2 utan stegen: kolven med saltvatten på trefoten över brännaren, termometern i halsen, sidoröret till kylaren
// med kylvatten in och ut, bägaren med destillat under kylarens ände. Bokstäverna med en tunn linje till sin del:
// A kokkärlet, B kylaren, C uppsamlingskärlet.
const P26_8 = { kx: 104, ky: 146, kr: 42, hals: 54, arm: 74, k1: [162, 92], k2: [346, 178], bx: 362 };
{
  const { kx, ky, kr, hals, arm, k1, k2, bx } = P26_8, HH = 250, bord = 244;
  let ut = '';
  ut += `  <g data-del-namn="kokkarl">\n` + poly11(klipp10(kolvInre11(kx, ky, kr), rekt11([-1e4, ky + 6, 1e4, 1e4])), VATSKA, 'data-saltvatten="1"');
  ut += kolv11(kx, ky, kr, hals) + rekt(kx - 10, hals - 8, 20, 10, GRA, `rx="2" stroke="${INK}" stroke-width="1.2" data-del="propp"`) + '  </g>\n';
  ut += trefot11(kx, ky + kr + 2, 96, bord) + brannare11(kx, bord - 6, 30);
  ut += termometer11(kx, hals - 22, arm + 2);
  ut += glasror11(`M${kx + 7} ${arm}L${r2(k1[0])} ${r2(k1[1])}`, 'data-del="sidoror"');
  const ky_ = kylare11(k1, k2, 'data-del-namn="kylare"');
  ut += ky_.svg;
  ut += `  <g data-del-namn="uppsamlingskarl">\n` + bagare9(bx, 196, bord - 2, 50, bord - 18, VATSKA, 'data-destillat="1"') + '  </g>\n' + droppe11(k2[0] + 6, k2[1] + 12) + droppe11(k2[0] + 6, k2[1] + 30);
  ut += txt(ky_.pin[0] + 8, ky_.pin[1] + 6, 'in', 'font-size="14" text-anchor="start"') + txt(ky_.put[0] + 8, ky_.put[1] + 2, 'ut', 'font-size="14" text-anchor="start"');
  // bokstäverna: A till vänster om kolven, B över kylarens mitt, C till vänster om bägaren
  ut += bokstav(24, ky + 6, 'A', 'data-vid="kokkarl"') + ledare11(34, ky, kx - kr - 2, ky, 'data-till="kokkarl"');
  const m = ky_.hor(0.58, -1);
  ut += bokstav(m[0] + 34, m[1] - 34, 'B', 'data-vid="kylare"') + ledare11(m[0] + 28, m[1] - 30, m[0] + 2, m[1] - 2, 'data-till="kylare"');
  ut += bokstav(bx - 64, 238, 'C', 'data-vid="uppsamlingskarl"') + ledare11(bx - 54, 232, bx - 27, 232, 'data-till="uppsamlingskarl"');
  S3.skriv('om8-p26.svg', W, HH, 'En destillationsapparat: en kolv med saltvatten över en brännare (A), ett rör till en kylare med kallt vatten in och ut (B), och en bägare under kylarens ände där destillatet droppar ner (C).', ut);
}

// =====================================================================================================================
// ÖM8-P27 Kromatogrammet (M8 färdighet 7)
// Ett papper med startlinjen nere och vätskefronten streckad uppe. Tre banor; under startlinjen bokstaven och tuschens
// färg. A grön: en gul och en blå fläck. B grön: samma två fläckar på samma höjd. C svart: gul, röd och blå (som m8-c1).
const P27_8 = { x1: 96, x2: 344, y1: 8, y2: 196, start: 176, front: 30, banor: [['A', 'grön', 150], ['B', 'grön', 220], ['C', 'svart', 290]],
  hojd: { gul: 62, rod: 100, bla: 138 }, flackar: { A: ['gul', 'bla'], B: ['gul', 'bla'], C: ['gul', 'rod', 'bla'] } };
{
  const { x1, x2, y1, y2, start, front, banor, hojd, flackar } = P27_8, HH = 250, FARG = { gul: GUL, rod: SYRE, bla: BLA11 };
  let ut = rekt(x1, y1, x2 - x1, y2 - y1, VATE, `stroke="${INK}" stroke-width="1.4" data-del="papper"`);
  ut += linje(x1 + 6, start, x2 - 6, start, GRA, 1.2, 'data-startlinje="1"') + linje(x1 + 6, front, x2 - 6, front, INK, 1, `${STRECK9} data-front="1"`);
  for (const [b, farg, cx] of banor) {
    ut += `  <g data-bana="${b}" data-tusch="${farg}">\n` + flackar[b].map(f => `  <ellipse cx="${cx}" cy="${hojd[f]}" rx="9" ry="6" fill="${FARG[f]}" stroke="${INK}" stroke-width="0.6" data-flack="${f}" data-hojd="${hojd[f]}"/>\n`).join('') + '  </g>\n';
    ut += bokstav(cx, y2 + 24, b) + txt(cx, y2 + 44, farg, `font-size="14" data-farg="${farg}"`);
  }
  S3.skriv('om8-p27.svg', W, HH, 'Ett kromatogram med tre banor. A, grön tusch: en gul och en blå fläck. B, grön tusch: samma gula och blå fläck på samma höjd som A. C, svart tusch: en gul, en röd och en blå fläck.', ut);
}

// =====================================================================================================================
// Kontrollen: läser de skrivna filerna och räknar
const kontroll = [], kolla = (namn, ok, info = '') => kontroll.push({ namn, ok: !!ok, info });
const FILER = [[S2, 'om4-p1.svg'], [S3, 'om6-p5.svg'], [S3, 'om6-p13.svg'], [S3, 'om7-p19.svg'], [S3, 'om8-p26.svg'], [S3, 'om8-p27.svg']];
for (const [S, f] of FILER) {
  const s = S.las(f), vb = s.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/), fs = [...s.matchAll(/font-size="([\d.]+)"/g)].map(m => +m[1]);
  kolla(`${f} måtten`, vb && +vb[1] === W && +vb[2] <= MAXHOJD, vb ? `${vb[1]} × ${vb[2]}` : 'ingen viewBox');
  kolla(`${f} ingen text under ${MINTEXT}`, fs.every(x => x >= MINTEXT), `minst ${Math.min(...fs)}`);
  const xs = [...s.matchAll(/ (?:x|cx|x1|x2)="(-?[\d.]+)"/g)].map(m => +m[1]);
  kolla(`${f} inom bredden`, xs.every(x => x >= 0 && x <= W), `${Math.min(...xs)}–${Math.max(...xs)}`);
}
{ const s = S2.las('om4-p1.svg'), p = [...s.matchAll(/data-pil="(\w)" data-till="(\w+)"/g)].map(m => m[1] + '=' + m[2]).sort().join(' ');
  kolla('om4-p1 pilarna', p === 'A=tecken A=tecken B=namn B=namn C=atomnummer C=atomnummer D=atommassa D=atommassa', p);
  const t = [...s.matchAll(/data-del="(\w+)">([^<]+)</g)].map(m => m[1] + '=' + m[2]).join(' ');
  kolla('om4-p1 rutans innehåll', t === 'atomnummer=8 tecken=O namn=syre atommassa=16,00 u', t);
  kolla('om4-p1 inga ord för delarna', !/>(?:atomnummer|kemiskt tecken|namn|atommassa)</.test(s)); }
{ const s = S3.las('om6-p5.svg');
  const n = b => (s.match(new RegExp(`data-partikel="${b}"`, 'g')) || []).length;
  kolla('om6-p5 antal', n('A') === 15 && n('B') === 13 && n('C') === 5 && n('D') === 20 && n('E') === 3, ['A', 'B', 'C', 'D', 'E'].map(b => b + n(b)).join(' '));
  const { w, h, y, x } = P5_6;
  const fel = [];
  ['A', 'B', 'C', 'D', 'E'].forEach((b, i) => { const d = P5_PART[b];
    d.p.forEach(([px, py], k) => { if (px - d.r < x[i] + 2 || px + d.r > x[i] + w - 2 || py - d.r < y + 2 || py + d.r > y + h - 2) fel.push(`${b}${k} utanför`);
      d.p.forEach(([qx, qy], j) => { if (j > k && Math.hypot(px - qx, py - qy) < 2 * d.r + 0.5) fel.push(`${b}${k}–${j} överlappar`); }); }); });
  kolla('om6-p5 partiklarna i kärlen, ingen överlappar', !fel.length, fel.join(', '));
  const min = b => { const p = P5_PART[b].p; return Math.min(...p.flatMap(([px, py], k) => p.filter((_, j) => j !== k).map(([qx, qy]) => Math.hypot(px - qx, py - qy)))); };
  kolla('om6-p5 tätt i A, B och D, långt isär i C och E', ['A', 'B', 'D'].every(b => min(b) < 2 * P5_PART[b].r + 3) && ['C', 'E'].every(b => min(b) > 4 * P5_PART[b].r), ['A', 'B', 'C', 'D', 'E'].map(b => `${b} ${r2(min(b))}`).join(', '));
  kolla('om6-p5 D andra sorts partiklar', /fill="#C88033"[^>]*data-partikel="D"/.test(s) && !/fill="#C88033"[^>]*data-partikel="[ABCE]"/.test(s)); }
{ const s = S3.las('om6-p13.svg'), tk = [...s.matchAll(/data-tick="(-?\d+)"/g)].map(m => m[1]).join();
  kolla('om6-p13 skalan −20 till 120', tk === '-20,0,100,120', tk);
  kolla('om6-p13 plana delarna A och B', /data-plata="0"/.test(s) && /data-plata="100"/.test(s) && /data-bokstav="A" data-vid="0"/.test(s) && /data-bokstav="B" data-vid="100"/.test(s));
  kolla('om6-p13 inga ord vid delarna', !/smälter|kokar/.test(s.replace(/<title[\s\S]*?<\/title>/, ''))); }
{ const s = S3.las('om7-p19.svg'), b = [...s.matchAll(/data-bagare="(\w)" data-farg="(\w+)" data-bottensats="(\w+)">([\s\S]*?)  <\/g>/g)].map(m => `${m[1]} ${m[2]} ${m[3]} ${(m[4].match(/data-olost/g) || []).length}`);
  kolla('om7-p19 bägarna', b.join(', ') === 'A fargLos ja 21, B ljus nej 0, C mork ja 21, D mork nej 0', b.join(', ')); }
{ const s = S3.las('om8-p26.svg'), b = [...s.matchAll(/data-bokstav="(\w)" data-vid="(\w+)"/g)].map(m => m[1] + '=' + m[2]).join(' ');
  kolla('om8-p26 bokstäverna', b === 'A=kokkarl B=kylare C=uppsamlingskarl', b);
  kolla('om8-p26 delarna', /data-del-namn="kokkarl"[\s\S]*data-utrustning="kolv"/.test(s) && /data-utrustning="kylare" data-del-namn="kylare"/.test(s) && /data-del-namn="uppsamlingskarl"[\s\S]*data-destillat="1"/.test(s));
  kolla('om8-p26 inga namn på delarna', !/>(?:kokkärl|kylare|uppsamlingskärl)</.test(s)); }
{ const s = S3.las('om8-p27.svg'), bana = b => [...(s.match(new RegExp(`data-bana="${b}"[^>]*>([\\s\\S]*?)  </g>`)) || ['', ''])[1].matchAll(/data-flack="(\w+)" data-hojd="(\d+)"/g)].map(m => m[1] + m[2]).join();
  kolla('om8-p27 A och B samma fläckar på samma höjd', bana('A') === bana('B') && bana('A') === `gul${P27_8.hojd.gul},bla${P27_8.hojd.bla}`, `A ${bana('A')}; B ${bana('B')}`);
  kolla('om8-p27 C tre fläckar', bana('C').split(',').length === 3, bana('C'));
  kolla('om8-p27 tuscharna', /data-bana="A" data-tusch="grön"/.test(s) && /data-bana="B" data-tusch="grön"/.test(s) && /data-bana="C" data-tusch="svart"/.test(s)); }

const roda = kontroll.filter(k => !k.ok);
kontroll.forEach(k => console.log(`${k.ok ? 'GRÖNT' : 'RÖTT '}  ${k.namn}${k.info ? ': ' + k.info : ''}`));
console.log(`${S2.antal + S3.antal} bilder skrivna. ${roda.length ? 'RÖTT: ' + roda.length + ' kontroller' : 'GRÖNT'}`);
if (roda.length) process.exitCode = 1;
