// bilder-svg-plugg.js – bilderna till Plugg inför slutprovet, övningsböckerna för Materia (2026-12-23).
// Kör: node verktyg/bilder-svg-plugg.js
//
//   o1-1   Kol brinner: före reaktionen och alternativen A–D (flerval med partikelbild)    materia-1/bilder
//   o1-2   Stålullen på vågen, 10,0 g före och 11,4 g efter                              materia-1/bilder
//   o1-7   Skalmodeller av natrium och neon                                               materia-1/bilder
//   o1-9   Fyra ämnen A–D som partiklar (vilket är en förening)                           materia-1/bilder
//   o1-15  Koppar (metalljoner och fria elektroner) och koksalt (omväxlande joner)       materia-1/bilder
//   o2-1   Partiklar A–D i fast, flytande och gasform och ett omöjligt läge               materia-2/bilder
//   o2-7   Diskmedelsmolekylen och en fettdroppe omgiven av sådana molekyler              materia-2/bilder
//   o2-13  Kromatogram med pennorna A, B, C och den okända X                              materia-2/bilder
//
// Beskrivningarna: [BILD Ö1-x] och [BILD Ö2-x] i doc/leveranser/plugg/Ovningsbok-Materia-1-…md och -2-…md. Bilderna
// avslöjar aldrig svaret mer än beskrivningen: inga ämnesnamn vid alternativen i Ö1-1 och Ö1-9, inga namn på formerna i
// Ö2-1 och ingen markering av rätt penna i Ö2-13.
//
// Stil som Materias figurer (bilder-svg-materia.js): 440 enheter breda, ingen text under 14 enheter, höjden högst 260,
// platt, transparent bakgrund, Georgia-fallback. Primitiverna och paletten ur lib-svg-bokstav.js, skalmodellerna och
// pinn-kul-modellerna ur atommodeller.js. Några små hjälpfunktioner i bilder-svg-materia.js är inte exporterade (filen
// skriver alla Materias bilder när den laddas), så de är ritade på samma sätt här: atomerna i M1 (kol 9, syre 8,5),
// jonerna i M5 (jon8, fri8), partiklarna i M6 B1 (vibrationsbågar, rörelsepilar) och emulgeringsmedlets molekyl i M7.
//
// Färger utöver lib-svg-bokstav.js, alla redan i Materias figurer: jonernas toner #e8d6a6 (positiv) och #bfd2dc (negativ)
// som m5, de allmänna partiklarna #d6d2c8 som m6-b1, fettet #ecd98c som oljan i m7, och atommodeller.js protoner
// #C64B3A och vita tecken #fff.
// Varje del bär data-attribut (data-ruta, data-enhet, data-atom …): kontrollen sist räknar ur de skrivna filerna.
'use strict';
const path = require('path');
const { INK, SIGN, KOL, SYRE, KVAVE, VATE, VATSKA, GRA, GUL, r2, txt, linje, cirkel, rekt, pil, skrivare } = require('./lib-svg-bokstav.js');
const AM = require('./atommodeller.js');
const JP = '#e8d6a6', JM = '#bfd2dc', KALK = '#d6d2c8', OLJA = '#ecd98c';   // Materias (m5, m6, m7)
const W = 440, MINTEXT = 14, MAXHOJD = 260;
const S1 = skrivare(path.join(__dirname, '..', 'kapitel', 'plugg', 'materia', 'materia-1', 'bilder'));
const S2 = skrivare(path.join(__dirname, '..', 'kapitel', 'plugg', 'materia', 'materia-2', 'bilder'));
const rad = g => g * Math.PI / 180;
// fast slump (samma bild vid varje körning), som bilder-svg-materia.js
function slump(fro) { let a = fro >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
// bokstaven vid ett alternativ: fetstil 18
const bokstav = (x, y, b) => txt(x, y, b, `font-size="18" font-weight="bold" data-bokstav="${b}"`);
const ram = (x, y, w, h, id) => rekt(x, y, w, h, 'none', `rx="6" stroke="${INK}" stroke-width="1.5" data-ram="${id}"`);

// ---------- Ö1-1. Kol brinner (flerval med partikelbild) ----------
// Rutorna under varandra: "Före reaktionen" överst, sedan A–D. Atomerna som i m1-a3 och m1-c3: kol svart r 9, syre rött
// r 8,5, syremolekylen två syreatomer ±8, koldioxiden kol i mitten och syre ±15 (kolet ovanpå). Inga ämnesnamn.
const O1_1 = { BX: 44, BW: 388, BH: 38, RADER: [
  { id: 'fore', y: 24, g: ['C', 'O2', 'C', 'O2'] },
  { id: 'A', y: 76, g: ['CO2', 'CO2'] },
  { id: 'B', y: 122, g: ['O2', 'C', 'C', 'O2'] },
  { id: 'C', y: 168, g: ['C', 'CO2', 'O2'] },
  { id: 'D', y: 214, g: ['CO2', 'O', 'CO2'] }] };
const RADIE1 = { C: 9, O: 8.5 };
const atom1 = (a, extra = '') => cirkel(a.x, a.y, RADIE1[a.t], a.t === 'C' ? KOL : SYRE, INK, 1.2, `data-atom="${a.t}" ${extra}`);
const grupp1 = (typ, x, y, v) => typ === 'C' ? [{ t: 'C', x, y }] : typ === 'O' ? [{ t: 'O', x, y }]
  : typ === 'O2' ? [1, -1].map(s => ({ t: 'O', x: x + s * 8 * Math.cos(rad(v)), y: y + s * 8 * Math.sin(rad(v)) }))
  : [{ t: 'O', x: x - 15, y }, { t: 'O', x: x + 15, y }, { t: 'C', x, y }];
{
  const { BX, BW, BH, RADER } = O1_1, HH = 258, JX = [-10, 8, -6, 12], JY = [-4, 4, -2, 3], VO = [18, -22, 30, -12];
  let ut = txt(BX, 17, 'Före reaktionen', 'font-size="15" text-anchor="start" data-rubrik="fore"');
  for (const r of RADER) {
    ut += ram(BX, r.y, BW, BH, r.id);
    if (r.id !== 'fore') ut += bokstav(22, r.y + BH / 2 + 6.5, r.id);
    r.g.forEach((typ, k) => {
      const x = BX + BW * (k + 0.5) / r.g.length + JX[k], y = r.y + BH / 2 + JY[k];
      ut += `  <g data-ruta="${r.id}" data-enhet="${r.id}-${k + 1}" data-grupp="${typ}">\n` + grupp1(typ, x, y, VO[k]).map(a => atom1(a)).join('') + '  </g>\n';
    });
  }
  S1.skriv('o1-1.svg', W, HH, 'Kolatomer och syremolekyler före reaktionen, och fyra alternativ A–D för partiklarna efter reaktionen', ut);
}

// ---------- Ö1-2. Stålullen på vågen (struktur, före och efter) ----------
// Två lika vågar med en porslinsskål. Stålullen är en tråd i öglor: grå före, mörk (kolets färg) efter, samma form.
// Displayen visar 10,0 g och 11,4 g. En pil mellan bilderna.
{
  const HH = 180, rnd = slump(20261223), N = 34;
  // stålullens öglor: punkter i en ellips (mitt 0, 62, radier 46 och 16), kurvan genom mittpunkterna (kontrollpunkterna
  // är punkterna själva, så kurvan håller sig inne i ellipsen)
  const pkt = Array.from({ length: N }, (_, k) => { const t = k * 2.39 + rnd() * 0.6, rr = 0.45 + 0.55 * rnd(); return [46 * rr * Math.cos(t), 62 + 16 * rr * Math.sin(t)]; });
  const ull = (cx, farg, bredd, tag) => { const p = pkt.map(([x, y]) => [cx + x, y]), m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    let d = `M${r2(m(p[0], p[1])[0])} ${r2(m(p[0], p[1])[1])}`;
    for (let k = 1; k < p.length - 1; k++) { const q = m(p[k], p[k + 1]); d += `Q${r2(p[k][0])} ${r2(p[k][1])} ${r2(q[0])} ${r2(q[1])}`; }
    return `  <path d="${d}" fill="none" stroke="${farg}" stroke-width="${bredd}" stroke-linecap="round" stroke-linejoin="round" ${tag}/>\n`; };
  const vag = (cx, id, massa, farg, bredd, rubrik) => {
    let ut = `  <g data-panel="${id}">\n` + txt(cx, 26, rubrik, 'font-size="16" font-weight="bold"');
    ut += ull(cx, farg, bredd, `data-stalull="${id === 'fore' ? 'gra' : 'mork'}"`);
    ut += `  <path d="M${cx - 60} 70Q${cx - 56} 106 ${cx} 106Q${cx + 56} 106 ${cx + 60} 70Z" fill="${VATE}" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round" data-del="skal"/>\n`;
    ut += rekt(cx - 24, 104, 48, 6, VATE, `stroke="${INK}" stroke-width="1.2" data-del="skalfot"`);
    ut += rekt(cx - 70, 110, 140, 6, GRA, `stroke="${INK}" stroke-width="1.2" data-del="vagplatta"`);
    ut += rekt(cx - 80, 116, 160, 56, VATE, `rx="6" stroke="${INK}" stroke-width="1.5" data-del="vag"`);
    ut += rekt(cx - 46, 128, 92, 30, 'none', `rx="3" stroke="${INK}" stroke-width="1.3" data-del="display"`);
    ut += txt(cx, 150, `${massa} g`, `font-size="18" font-weight="bold" data-massa="${massa}"`);
    return ut + '  </g>\n';
  };
  let ut = vag(100, 'fore', '10,0', GRA, 1.4, 'Före') + vag(340, 'efter', '11,4', KOL, 1.7, 'Efter');
  ut += pil(194, 88, 246, 88, INK, 2.5, 'data-del="pil"');
  S1.skriv('o1-2.svg', W, HH, 'En porslinsskål med grå stålull på en våg som visar 10,0 g, och samma skål med mörk stålull på vågen som visar 11,4 g', ut);
}

// ---------- Ö1-7. Natrium och neon i skalmodell (struktur) ----------
// Som m2-b2: atommodeller.js, skalen på samma radier i båda atomerna, kärnan med protoner och neutroner (natrium-23,
// neon-20). Bredvid varandra, inte under varandra: två modeller under varandra blir över 300 enheter höga.
const O1_7 = [{ namn: 'Natrium', p: 11, n: 12, skal: [2, 8, 1], cx: 112 }, { namn: 'Neon', p: 10, n: 10, skal: [2, 8], cx: 328 }];
{
  const R = [40, 62, 84], rK = 5.2, rE = 6.5, CY = 99, HH = 238;
  let ut = '';
  for (const a of O1_7) {
    ut += AM.modell({ cx: a.cx, cy: CY, p: a.p, n: a.n, rK, rE, skal: a.skal.map((e, k) => ({ R: R[k], e, start: e === 8 ? -67.5 : -90 })) },
      `${a.namn.toLowerCase()}atom`).replace('<g ', `<g data-atomslag="${a.namn}" data-skal="${a.skal.join(',')}" `);
    const yt = CY + R[2] + rE + 24;
    ut += txt(a.cx, yt, `<tspan font-weight="bold">${a.namn}</tspan> ${a.skal.join(', ')}`, `font-size="16" data-under="${a.namn}"`);
    ut += txt(a.cx, yt + 19, `${a.p} protoner`, `font-size="14" data-under="${a.namn}"`);
  }
  S1.skriv('o1-7.svg', W, HH, 'Skalmodeller av en natriumatom (11 protoner, elektronerna 2, 8, 1) och en neonatom (10 protoner, elektronerna 2, 8)', ut);
}

// ---------- Ö1-9. Vilken bild visar en förening (flerval med partikelbild) ----------
// Fyra rutor under varandra. Pinn-kul-modellerna i atommodeller.js (som m3-a2): väte vitt, syre rött, kväve blått.
// Varje molekyl läggs så att dess yttre gräns har mitten på den valda punkten och ryms i rutan.
const O1_9 = { BX: 40, BW: 392, BH: 48, Y: i => 6 + i * 58, SK: 9, RUTOR: [
  { id: 'A', f: 'N', n: 6, v: [0, 0, 0, 0, 0, 0] },
  { id: 'B', f: 'O2', n: 5, v: [20, -30, 65, -10, 40] },
  { id: 'C', f: 'H2O', n: 5, v: [-20, 30, 180, -35, 155] },
  { id: 'D', f: 'H2', n: 5, v: [-35, 15, 80, -60, 25] }] };
{
  const { BX, BW, BH, Y, SK, RUTOR } = O1_9, HH = 234, JX = [-8, 10, -4, 9, -10, 4], JY = [-5, 6, -2, 7, -6, 3];
  const atomerAv = (f, x, y, v) => f === 'N' ? [{ t: 'N', x, y, r: r2(AM.ATOMRADIE.N * SK) }] : AM.molekylAtomer(f, x, y, { skala: SK, vrid: v });
  let ut = '';
  RUTOR.forEach((r, i) => {
    const y0 = Y(i);
    ut += ram(BX, y0, BW, BH, r.id) + bokstav(20, y0 + BH / 2 + 6.5, r.id);
    for (let k = 0; k < r.n; k++) {
      const at = atomerAv(r.f, 0, 0, r.v[k]), x1 = Math.min(...at.map(a => a.x - a.r)), x2 = Math.max(...at.map(a => a.x + a.r)), y1 = Math.min(...at.map(a => a.y - a.r)), y2 = Math.max(...at.map(a => a.y + a.r));
      const fri = (BH - 8 - (y2 - y1)) / 2; if (fri < 0) throw new Error(`o1-9 ${r.id}: molekylen ryms inte i rutans höjd`);
      const jy = Math.max(-fri, Math.min(fri, JY[k])), mx = BX + BW * (k + 0.5) / r.n + JX[k], my = y0 + BH / 2 + jy;
      const ox = mx - (x1 + x2) / 2, oy = my - (y1 + y2) / 2, tag = `data-ruta="${r.id}" data-enhet="${r.id}-${k + 1}"`;
      ut += r.f === 'N' ? `  <g data-molekyl="N" ${tag}>\n` + AM.atomKula(ox, oy, 'N', at[0].r) + '  </g>\n' : AM.molekyl(ox, oy, r.f, { skala: SK, vrid: r.v[k], extra: tag });
    }
  });
  S1.skriv('o1-9.svg', W, HH, 'Fyra rutor A–D med partiklar i fyra olika ämnen: vita kulor är väteatomer, röda syreatomer och blå kväveatomer', ut);
}

// ---------- jonerna (som m5: jon8 och fri8 i bilder-svg-materia.js) ----------
function jon(x, y, r, ladd, tag = '') {
  const fyll = ladd === '+' ? JP : JM, h = r2(Math.min(r * 0.46, 6.5)), b = r2(Math.max(1.7, Math.min(r * 0.17, 2.4)));
  let ut = `  <g data-jon="${ladd}" ${tag}>\n` + cirkel(x, y, r, fyll, INK, 1.2, 'class="jon"');
  ut += ladd === '+' ? `  <path d="M${r2(x - h)} ${r2(y)}H${r2(x + h)}M${r2(x)} ${r2(y - h)}V${r2(y + h)}" stroke="${INK}" stroke-width="${b}" stroke-linecap="round"/>\n`
    : `  <path d="M${r2(x - h)} ${r2(y)}H${r2(x + h)}" stroke="${INK}" stroke-width="${b}" stroke-linecap="round"/>\n`;
  return ut + '  </g>\n';
}
const fri = (x, y, tag = '') => cirkel(x, y, 3.2, SIGN, INK, 0.6, `data-fri="1" ${tag}`);

// ---------- Ö1-15. Koppar och koksalt (struktur, jämförelse) ----------
// Två rutor under varandra, namnet och en förklaring av tecknen till höger. Koppar: tre lager med positiva metalljoner
// (som m5-d1/d3) och fria elektroner i luckorna. Koksalt: natriumjoner (små, +) och kloridjoner (stora, −) om vartannat.
const O1_15 = { BX: 8, BW: 262, BH: 100, Y: [6, 118], D: 30, KOL: 8 };
{
  const { BX, BW, BH, Y, D } = O1_15, HH = 224, rnd = slump(115), LX = 286;
  let ut = ram(BX, Y[0], BW, BH, 'koppar') + ram(BX, Y[1], BW, BH, 'koksalt');
  // koppar: 8 × 3 joner (r 10), elektronerna i luckorna mellan två lager och två kolumner
  { const x0 = BX + BW / 2 - 3.5 * D, y0 = Y[0] + BH / 2 - D; let e = 0;
    for (let r = 0; r < 2; r++) for (let c = 0; c < 7; c++) if ((r + c) % 2 === 0 || c === 3) {
      const x = x0 + c * D + D / 2 + (rnd() - 0.5) * 6, y = y0 + r * D + D / 2 + (rnd() - 0.5) * 4;
      ut += fri(x, y, `data-ruta="koppar" data-enhet="e${++e}"`); }
    for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) ut += jon(x0 + c * D, y0 + r * D, 10, '+', `data-ruta="koppar" data-enhet="j${r}-${c}" data-lager="${r}"`); }
  // koksalt: 8 × 3, natriumjon r 8, kloridjon r 11 (som m5-b3), avståndet 28
  { const P = 28, x0 = BX + BW / 2 - 3.5 * P, y0 = Y[1] + BH / 2 - P;
    for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) { const plus = (r + c) % 2 === 0;
      ut += jon(x0 + c * P, y0 + r * P, plus ? 8 : 11, plus ? '+' : '−', `data-ruta="koksalt" data-enhet="j${r}-${c}" data-rad="${r}" data-kol="${c}"`); } }
  // namnen och tecknen till höger
  ut += txt(LX, Y[0] + 26, 'koppar', 'font-size="16" font-weight="bold" text-anchor="start" data-namn="koppar"');
  ut += jon(LX + 9, Y[0] + 52, 9, '+', 'data-forklaring="1"') + txt(LX + 24, Y[0] + 57, 'metalljon', 'font-size="14" text-anchor="start"');
  ut += fri(LX + 9, Y[0] + 78, 'data-forklaring="1"') + txt(LX + 24, Y[0] + 83, 'fri elektron', 'font-size="14" text-anchor="start"');
  ut += txt(LX, Y[1] + 26, 'koksalt', 'font-size="16" font-weight="bold" text-anchor="start" data-namn="koksalt"');
  ut += jon(LX + 9, Y[1] + 52, 8, '+', 'data-forklaring="1"') + txt(LX + 24, Y[1] + 57, 'natriumjon', 'font-size="14" text-anchor="start"');
  ut += jon(LX + 9, Y[1] + 80, 11, '−', 'data-forklaring="1"') + txt(LX + 24, Y[1] + 85, 'kloridjon', 'font-size="14" text-anchor="start"');
  S1.skriv('o1-15.svg', W, HH, 'Koppar som lager av positiva metalljoner med fria elektroner emellan, och koksalt som ett mönster av omväxlande natriumjoner och kloridjoner', ut);
}

// ---------- Ö2-1. Partiklar i tre former (flerval med partikelbild) ----------
// 2 × 2 rutor (fyra under varandra blir för låga rutor för mönstret och de långa pilarna). Partiklarna som m6-b1: en ton
// (#d6d2c8), r 7,5; fast: rutmönster i botten med korta vibrationsbågar; flytande: tätt men oordnat i den nedre delen,
// korta pilar (8); gas: sex långt isär, långa pilar (16); D: tätt i mönster med långa pilar åt alla håll. Inga namn.
const O2_1 = { W: 180, H: 112, X: [28, 252], Y: [6, 130], LX: [14, 236], r: 7.5, P: 24, KORT: 8, LANG: 16 };
{
  const { r, P, KORT, LANG } = O2_1, HH = 248, rnd = slump(21);
  const RUTA = { A: [0, 0], B: [1, 0], C: [0, 1], D: [1, 1] };
  const part = (x, y, id, k) => cirkel(x, y, r, KALK, INK, 1, `data-partikel="1" data-ruta="${id}" data-enhet="${id}-${k}"`);
  const vib = (x, y) => [[155, 205], [-25, 25]].map(([g0, g1]) => { const R = r + 2.6;
    return `  <path d="M${r2(x + R * Math.cos(rad(g0)))} ${r2(y + R * Math.sin(rad(g0)))}A${R} ${R} 0 0 1 ${r2(x + R * Math.cos(rad(g1)))} ${r2(y + R * Math.sin(rad(g1)))}" fill="none" stroke="${INK}" stroke-width="1.2" data-vibration="1"/>\n`; }).join('');
  const rorelse = (x, y, g, L, id) => pil(x + (r + 2) * Math.cos(rad(g)), y + (r + 2) * Math.sin(rad(g)), x + (r + 2 + L) * Math.cos(rad(g)), y + (r + 2 + L) * Math.sin(rad(g)), INK, 1.3, `data-rorelse="${L}" data-ruta="${id}"`);
  const segAvst = (p, q, c) => { const dx = q[0] - p[0], dy = q[1] - p[1], t = Math.max(0, Math.min(1, ((c[0] - p[0]) * dx + (c[1] - p[1]) * dy) / (dx * dx + dy * dy))); return Math.hypot(p[0] + t * dx - c[0], p[1] + t * dy - c[1]); };
  let ut = '';
  for (const [id, [i, j]] of Object.entries(RUTA)) {
    const bx = O2_1.X[i], by = O2_1.Y[j], w = O2_1.W, h = O2_1.H;
    ut += `  <g data-alternativ="${id}">\n` + rekt(bx, by, w, h, 'none', `rx="8" stroke="${INK}" stroke-width="1.8" data-ram="${id}"`) + bokstav(O2_1.LX[i], by + h / 2 + 6.5, id);
    let pkt = [];
    if (id === 'A') {            // fast: 6 × 4 i botten
      const x0 = bx + w / 2 - 2.5 * P, yb = by + h - 16;
      for (let a = 0; a < 6; a++) for (let b = 0; b < 4; b++) pkt.push({ x: x0 + a * P, y: yb - b * P });
      pkt.forEach((p, k) => { ut += part(p.x, p.y, id, k + 1) + vib(p.x, p.y); });
    } else if (id === 'B') {     // flytande: 24 tätt men oordnat i den nedre delen (best candidate, som m6-b1)
      const omr = [bx + r + 3, by + 30, bx + w - r - 3, by + h - r - 3];
      for (let n = 0; n < 24; n++) { const kand = [];
        for (let f = 0; kand.length < 8 && f < 50000; f++) { const x = omr[0] + (omr[2] - omr[0]) * rnd(), y = omr[1] + (omr[3] - omr[1]) * rnd();
          if (pkt.every(q => Math.hypot(q.x - x, q.y - y) >= 2 * r + 1.6)) kand.push({ x, y, d: -Math.abs(y - omr[3]) * 0.02 + Math.min(...pkt.map(q => Math.hypot(q.x - x, q.y - y)), 40) * 0.01 + rnd() * 0.3 }); }
        if (!kand.length) throw new Error(`o2-1 B: partikel ${n + 1} ryms inte`);
        kand.sort((a, b) => b.d - a.d); pkt.push(kand[0]); }
      pkt.forEach((p, k) => { ut += part(p.x, p.y, id, k + 1); });
      // korta pilar på sex partiklar, åt olika håll, där pilen går fri från grannarna och ryms i rutan
      let n = 0; const g0 = [200, 330, 60, 150, 270, 20, 100, 240];
      for (let k = 0; k < pkt.length && n < 6; k += 3) for (let t = 0; t < 8; t++) { const g = g0[(n + t) % 8], p = pkt[k];
        const a = [p.x + (r + 2) * Math.cos(rad(g)), p.y + (r + 2) * Math.sin(rad(g))], b = [p.x + (r + 2 + KORT) * Math.cos(rad(g)), p.y + (r + 2 + KORT) * Math.sin(rad(g))];
        if (b[0] < bx + 3 || b[0] > bx + w - 3 || b[1] < by + 3 || b[1] > by + h - 3 || pkt.some(q => q !== p && segAvst(a, b, [q.x, q.y]) < r + 1)) continue;
        ut += rorelse(p.x, p.y, g, KORT, id); n++; break; }
    } else if (id === 'C') {     // gas: sex långt isär, långa pilar
      const G = [[30, 28, 20], [100, 24, 160], [156, 38, 250], [64, 72, 300], [130, 84, 210], [28, 94, 330]];
      G.forEach(([dx, dy], k) => { pkt.push({ x: bx + dx, y: by + dy }); ut += part(bx + dx, by + dy, id, k + 1); });
      G.forEach(([dx, dy, g]) => { ut += rorelse(bx + dx, by + dy, g, LANG, id); });
    } else {                     // D: 5 × 3 tätt i mönster i mitten, långa pilar utåt från kanten, åt alla håll
      const x0 = bx + w / 2 - 2 * P, y0 = by + h / 2 - P;
      for (let a = 0; a < 5; a++) for (let b = 0; b < 3; b++) pkt.push({ x: x0 + a * P, y: y0 + b * P, a, b });
      pkt.forEach((p, k) => { ut += part(p.x, p.y, id, k + 1); });
      pkt.filter(p => p.a === 0 || p.a === 4 || p.b === 0 || p.b === 2).forEach(p => { const g = Math.round(Math.atan2(p.y - (y0 + P), p.x - (x0 + 2 * P)) * 180 / Math.PI / 45) * 45; ut += rorelse(p.x, p.y, g, LANG, id); });
    }
    ut += '  </g>\n';
  }
  S2.skriv('o2-1.svg', W, HH, 'Fyra rutor A–D med partiklar i ett ämne vid olika temperaturer', ut);
}

// ---------- Ö2-7. Diskmedelsmolekylen och fettdroppen (struktur) ----------
// Molekylen som emulgeringsmedlet i m7-c3/c4: ett runt huvud i signaturfärg (vattenvänligt) och en sicksackad svans i
// textfärg (fettvänlig). Vänster: en molekyl förstorad med namnen på delarna. Höger: en fettdroppe (oljans gula som m7)
// i vatten med 14 molekyler runt om, huvudet precis utanför fettet och svansen in i det.
function molekyl(x, y, g, s = 1, tag = '') {   // (x, y) huvudets mitt; svansen åt motsatt håll mot g; s = förstoring
  const rh = 6 * s, L = 16 * s, amp = 2.4 * s, n = 4, ux = -Math.cos(rad(g)), uy = -Math.sin(rad(g)), nx = -uy, ny = ux;
  const p0 = [x + ux * rh, y + uy * rh], pts = [p0];
  for (let k = 1; k <= n; k++) { const t = k * L / n, a = k === n ? 0 : (k % 2 ? amp : -amp); pts.push([p0[0] + ux * t + nx * a, p0[1] + uy * t + ny * a]); }
  const slut = pts[pts.length - 1];
  return `  <g data-diskmedel="1" data-huvud="${r2(x)},${r2(y)}" data-svansslut="${r2(slut[0])},${r2(slut[1])}" ${tag}>\n` +
    `  <path d="M${pts.map(p => r2(p[0]) + ' ' + r2(p[1])).join('L')}" fill="none" stroke="${INK}" stroke-width="${r2(1.6 * Math.sqrt(s))}" stroke-linejoin="round" stroke-linecap="round" data-svans="${r2(L)}"/>\n` +
    cirkel(x, y, r2(rh), SIGN, INK, r2(Math.sqrt(s)), `data-huvudet="${r2(rh)}" ${tag.replace(/data-enhet="[^"]*"/, '')}`) + '  </g>\n';
}
const O2_7 = { c: [309, 110], R: 50, n: 14, stor: 2.6, hx: 72, hy: 104 };
{
  const { c, R, n, stor, hx, hy } = O2_7, HH = 216;
  // vänster: den förstorade molekylen, huvudet till vänster och svansen åt höger
  let ut = txt(92, 30, 'diskmedelsmolekyl', 'font-size="15" font-weight="bold" data-rubrik="molekyl"');
  ut += molekyl(hx, hy, 180, stor, 'data-forstorad="1"');
  const rh = 6 * stor, sm = hx + rh + 8 * stor;   // svansens mitt
  ut += linje(sm, hy - 3 * stor - 3, sm, 76, INK, 0.9, 'data-ledare="svans"') + txt(sm, 68, 'fettvänlig del', 'font-size="14" data-del="fettvanlig"');
  ut += linje(hx, hy + rh + 3, hx, 138, INK, 0.9, 'data-ledare="huvud"') + txt(hx, 156, 'vattenvänlig del', 'font-size="14" data-del="vattenvanlig"');
  // höger: fettdroppen i vatten
  ut += rekt(186, 8, 246, 202, VATSKA, `rx="8" stroke="${INK}" stroke-width="1.6" data-del="vatten"`);
  ut += cirkel(c[0], c[1], R, OLJA, INK, 1.4, 'data-del="fettdroppe"');
  ut += txt(c[0], c[1] + 5, 'fett', 'font-size="15" data-namn="fett"') + txt(400, 32, 'vatten', 'font-size="15" data-namn="vatten"');
  for (let k = 0; k < n; k++) { const g = k * 360 / n; ut += molekyl(c[0] + (R + 6) * Math.cos(rad(g)), c[1] + (R + 6) * Math.sin(rad(g)), g, 1, `data-runt="1" data-ruta="droppe" data-enhet="m${k + 1}"`); }
  S2.skriv('o2-7.svg', W, HH, 'En diskmedelsmolekyl med en vattenvänlig och en fettvänlig del, och en fettdroppe i vatten omgiven av sådana molekyler med den fettvänliga delen in i fettet', ut);
}

// ---------- Ö2-13. Vilken penna (kromatogram) ----------
// Papperet (som remsan i m8-c1) med startlinjen i grått och bokstäverna under den. Fläckarna som m8-c1: gult, syrets röda
// och kvävets blå. B och X har samma fläckar på samma höjder; A:s blå fläck på samma höjd som B:s blå (samma färgämne).
const O2_13 = { PX: 40, PY: 10, PW: 300, PH: 216, KOL: { A: 77.5, B: 152.5, C: 227.5, X: 302.5 }, START: 190, HOG: 58, MITT: 116, LAG: 160,
  FLACK: { A: [['bla', 'HOG']], B: [['gul', 'LAG'], ['bla', 'HOG']], C: [['rod', 'MITT']], X: [['gul', 'LAG'], ['bla', 'HOG']] } };
{
  const o = O2_13, HH = 234, FARG = { gul: GUL, rod: SYRE, bla: KVAVE };
  let ut = rekt(o.PX, o.PY, o.PW, o.PH, VATE, `stroke="${INK}" stroke-width="1.4" data-del="papper"`);
  ut += linje(o.PX + 8, o.START, o.PX + o.PW - 8, o.START, GRA, 1.4, 'data-startlinje="1"') + txt(o.PX + o.PW + 8, o.START + 5, 'startlinje', 'font-size="14" text-anchor="start"');
  for (const [k, x] of Object.entries(o.KOL)) {
    ut += `  <g data-kolumn="${k}">\n`;
    for (const [f, niva] of o.FLACK[k]) ut += `  <ellipse cx="${x}" cy="${o[niva]}" rx="9" ry="6.5" fill="${FARG[f]}" stroke="${INK}" stroke-width="0.6" data-flack="${f}" data-hojd="${o[niva]}"/>\n`;
    ut += bokstav(x, o.START + 26, k) + '  </g>\n';
  }
  S2.skriv('o2-13.svg', W, HH, 'Kromatogram med fyra kolumner: pennorna A, B och C och den okända pennan X, med färgade fläckar på olika höjd över startlinjen', ut);
}

// =====================================================================================================================
// ---------- Kontroll: räknat ur de skrivna filerna ----------
const kontroll = [];
const kolla = (namn, ok, info) => kontroll.push({ namn, ok: !!ok, info });
const FILER = [[S1, 'o1-1.svg'], [S1, 'o1-2.svg'], [S1, 'o1-7.svg'], [S1, 'o1-9.svg'], [S1, 'o1-15.svg'], [S2, 'o2-1.svg'], [S2, 'o2-7.svg'], [S2, 'o2-13.svg']];
const TILLATNA = new Set([INK, SIGN, KOL, SYRE, KVAVE, VATE, VATSKA, GRA, GUL, JP, JM, KALK, OLJA, AM.F.proton, AM.F.neutron, AM.F.elektron, AM.F.bana, '#fff', 'none'].map(s => s.toLowerCase()));
const attrs = a => Object.fromEntries([...a.matchAll(/([\w-]+)="([^"]*)"/g)].map(m => [m[1], m[2]]));
// alla element i filen med sina attribut och sina g-förfäders attribut (data-ruta, data-enhet ärvs)
function element(s) {
  const ut = [], stack = [{}];
  for (const m of s.matchAll(/<(\/?)(\w+)([^>]*?)(\/?)>([^<]*)/g)) {
    const [, sl, tag, at, sj, inre] = m;
    if (tag === 'g') { if (sl) stack.pop(); else { const A = attrs(at); if (/transform=/.test(at)) throw new Error('transform används inte'); stack.push(Object.assign({}, stack[stack.length - 1], A)); if (sj) stack.pop(); } continue; }
    if (sl || ['svg', 'title', 'tspan'].includes(tag)) continue;
    const A = attrs(at), arv = stack[stack.length - 1];
    ut.push({ tag, A, ruta: A['data-ruta'] || arv['data-ruta'], enhet: A['data-enhet'] || arv['data-enhet'], arv, text: tag === 'text' ? m[0].replace(/<[^>]+>/g, '').replace(/\n.*/s, '') : null, rad: m[0] });
  }
  return ut;
}
// textens fulla innehåll (med tspan) för varje <text>
const texter = s => [...s.matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/g)].map(m => m[1].replace(/<[^>]+>/g, ''));
// utsträckning i x och y för varje ritat element (bana: kontrollpunkterna, en båge med radien runt slutpunkten – en yttre gräns)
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
      else if (c === 'A') { for (let i = 0; i + 7 <= t.length; i += 7) { const R = Math.max(t[i], t[i + 1]); x = t[i + 5]; y = t[i + 6]; xs.push(x - R, x + R); ys.push(y - R, y + R); } }
      else { for (let i = 0; i + 1 < t.length; i += 2) { xs.push(t[i]); ys.push(t[i + 1]); } x = t[t.length - 2]; y = t[t.length - 1]; } }
    return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; }
  if (e.tag === 'text') { const fs = n(A['font-size'] || 16), b = (e.rad.match(/<text\b[^>]*>([\s\S]*?)<\/text>/) ? 0 : 0), t = e.fulltext || e.text, bred = t.length * fs * (A['font-weight'] === 'bold' ? 0.62 : 0.56);
    const x = n(A.x), ank = A['text-anchor'] || 'start', x1 = ank === 'middle' ? x - bred / 2 : ank === 'end' ? x - bred : x; return [x1, n(A.y) - fs * 0.8, x1 + bred, n(A.y) + fs * 0.25 + b]; }
  return null;
}
const las = (S, f) => S.las(f);
const ALLA = {};
for (const [S, f] of FILER) {
  const s = las(S, f), namn = f.replace('.svg', ''), vb = s.match(/viewBox="0 0 ([\d.]+) ([\d.]+)" width="([\d.]+)" height="([\d.]+)"/);
  const els = element(s), tx = texter(s); let ti = 0; els.filter(e => e.tag === 'text').forEach(e => { e.fulltext = tx[ti++]; });
  ALLA[namn] = { s, els };
  kolla(`${namn} mått`, vb && +vb[1] === W && +vb[2] <= MAXHOJD && vb[3] === vb[1] && vb[4] === vb[2], vb ? `${vb[1]} × ${vb[2]}` : 'viewBox saknas');
  kolla(`${namn} titel`, /<title id="t">[^<]{10,}<\/title>/.test(s), (s.match(/<title id="t">([^<]*)</) || [])[1]);
  const fs = [...s.matchAll(/font-size="([^"]+)"/g)].map(m => m[1]), tal = fs.map(Number);
  kolla(`${namn} minsta text`, fs.length && tal.every(v => !isNaN(v)) && Math.min(...tal) >= MINTEXT, `${Math.min(...tal)} enheter (${r2(Math.min(...tal) * 477 / 440)} px på målskärmen)`);
  const farger = [...s.matchAll(/(?:fill|stroke)="([^"]+)"/g)].map(m => m[1].toLowerCase()), utanfor = [...new Set(farger.filter(c => !TILLATNA.has(c)))];
  const extra = [...new Set(farger.filter(c => [JP, JM, KALK, OLJA, AM.F.proton, '#fff'].map(x => x.toLowerCase()).includes(c)))];
  kolla(`${namn} palett`, !utanfor.length, utanfor.length ? `utanför: ${utanfor.join(', ')}` : `${new Set(farger).size} färger${extra.length ? `, utöver lib: ${extra.join(', ')}` : ', alla i lib-svg-bokstav.js'}`);
  kolla(`${namn} platt och transparent`, !/<(linearGradient|radialGradient|filter|pattern)\b|opacity=/.test(s) && !/<rect[^>]*width="440"/.test(s), 'inga gradienter, filter, genomskinlighet eller bakgrundsyta');
  const H = +vb[2], ute = els.map(e => [e, grans(e)]).filter(([, g]) => g && (g[0] < 0 || g[1] < 0 || g[2] > W || g[3] > H));
  kolla(`${namn} inom viewBox`, !ute.length, ute.length ? ute.slice(0, 3).map(([e, g]) => `${e.tag} ${g.map(r2).join(',')}`).join('; ') : `alla ${els.length} element inom 0–${W} × 0–${H} (text uppskattad)`);
  // inga partiklar i samma ruta överlappar (mellan olika molekyler, atomer, joner, elektroner och partiklar)
  const kulor = els.filter(e => e.tag === 'circle' && e.enhet && e.ruta).map(e => ({ x: +e.A.cx, y: +e.A.cy, r: +e.A.r, enhet: e.enhet, ruta: e.ruta }));
  if (kulor.length) { let min = Infinity, fel = [];
    for (let i = 0; i < kulor.length; i++) for (let j = i + 1; j < kulor.length; j++) { const a = kulor[i], b = kulor[j]; if (a.ruta !== b.ruta || a.enhet === b.enhet) continue;
      const d = Math.hypot(a.x - b.x, a.y - b.y) - a.r - b.r; min = Math.min(min, d); if (d < 0.5) fel.push(`${a.ruta} ${a.enhet}/${b.enhet}`); }
    kolla(`${namn} ingen överlappning`, !fel.length, fel.length ? fel.slice(0, 4).join('; ') : `${kulor.length} kulor, minsta mellanrum ${r2(min)}`); }
}

// Ö1-1: atomerna per ruta och gruppernas sammansättning
{
  const { s, els } = ALLA['o1-1'], rakna = id => { const a = els.filter(e => e.ruta === id && e.A['data-atom']); return { C: a.filter(e => e.A['data-atom'] === 'C').length, O: a.filter(e => e.A['data-atom'] === 'O').length }; };
  const grupper = id => { const m = {}; for (const g of s.matchAll(new RegExp(`<g data-ruta="${id}" data-enhet="[^"]+" data-grupp="(\\w+)">([\\s\\S]*?)</g>`, 'g'))) {
    const c = (g[2].match(/data-atom="C"/g) || []).length, o = (g[2].match(/data-atom="O"/g) || []).length, typ = c === 1 && o === 2 ? 'CO2' : c === 1 && !o ? 'C' : !c && o === 2 ? 'O2' : !c && o === 1 ? 'O' : '?';
    if (typ !== g[1]) m.fel = true; m[typ] = (m[typ] || 0) + 1; } return m; };
  const FORV = { fore: { C: 2, O2: 2 }, A: { CO2: 2 }, B: { C: 2, O2: 2 }, C: { CO2: 1, C: 1, O2: 1 }, D: { CO2: 2, O: 1 } };
  const t = m => Object.entries(m).filter(([k]) => k !== 'fel').map(([k, v]) => `${v} ${k}`).join(' + ');
  for (const id of ['fore', 'A', 'B', 'C', 'D']) { const g = grupper(id), n = rakna(id), f = FORV[id];
    kolla(`o1-1 ${id === 'fore' ? 'före' : id}: grupperna`, !g.fel && Object.keys(f).length === Object.keys(g).length && Object.entries(f).every(([k, v]) => g[k] === v), `${t(g)} (atomer C ${n.C}, O ${n.O})`); }
  const f = rakna('fore'), d = rakna('D'), c = rakna('C'), a = rakna('A');
  kolla('o1-1 atomantalet', f.C === 2 && f.O === 4 && a.C === 2 && a.O === 4 && c.C === 2 && c.O === 4 && d.C === 2 && d.O === 5,
    `före C2 O4; A C${a.C} O${a.O} och C C${c.C} O${c.O} stämmer med före; D C${d.C} O${d.O}: en syreatom för mycket`);
  const ord = texter(s); kolla('o1-1 inga ämnesnamn', ord.join('|') === 'Före reaktionen|A|B|C|D', ord.join(', '));
}
// Ö1-2: displayerna och stålullen
{ const { s } = ALLA['o1-2'];
  kolla('o1-2 vågen', /data-panel="fore"[\s\S]*data-stalull="gra"[\s\S]*data-massa="10,0">10,0 g</.test(s) && /data-panel="efter"[\s\S]*data-stalull="mork"[\s\S]*data-massa="11,4">11,4 g</.test(s) &&
    new RegExp(`stroke="${KOL}"[^>]*data-stalull="mork"`).test(s) && new RegExp(`stroke="${GRA}"[^>]*data-stalull="gra"`).test(s), 'före 10,0 g med grå stålull, efter 11,4 g med mörk'); }
// Ö1-7: protoner, neutroner och elektronerna skal för skal
{ const { s } = ALLA['o1-7'];
  const del = n => s.split(`data-atomslag="${n}"`)[1].split('</g>')[0];
  const info = n => { const d = del(n), R = [...d.matchAll(/class="elektron" data-bana="(\d+)"/g)].map(m => m[1]); return { p: (d.match(/class="proton"/g) || []).length, n: (d.match(/class="neutron"/g) || []).length, e: [...new Set(R)].map(r => R.filter(x => x === r).length).join(',') }; };
  const na = info('Natrium'), ne = info('Neon');
  kolla('o1-7 natrium', na.p === 11 && na.e === '2,8,1', `${na.p} protoner, ${na.n} neutroner, elektronerna ${na.e}`);
  kolla('o1-7 neon', ne.p === 10 && ne.e === '2,8', `${ne.p} protoner, ${ne.n} neutroner, elektronerna ${ne.e}`); }
// Ö1-9: varje ruta ett slags partikel; bara C har två atomslag i samma partikel
{ const { s, els } = ALLA['o1-9'], FORV = { A: ['N', 'N'], B: ['O2', 'OO'], C: ['H2O', 'HHO'], D: ['H2', 'HH'] };
  for (const [id, [f, at]] of Object.entries(FORV)) {
    const enh = [...new Set(els.filter(e => e.ruta === id && e.A['data-atom']).map(e => e.enhet))];
    const sams = enh.map(u => els.filter(e => e.enhet === u && e.A['data-atom']).map(e => e.A['data-atom']).sort().join(''));
    const mol = [...s.matchAll(new RegExp(`data-molekyl="(\\w+)"[^>]*data-ruta="${id}"`, 'g'))].map(m => m[1]);
    kolla(`o1-9 ${id}`, enh.length >= 5 && sams.every(x => x === at) && mol.length === enh.length && mol.every(m => m === f), `${enh.length} × ${at.split('').join('+')}`); }
  const ord = texter(s); kolla('o1-9 inga ämnesnamn', ord.join('|') === 'A|B|C|D', ord.join(', ')); }
// Ö1-15: koppar bara positiva joner och fria elektroner; koksalt omväxlande, grannar med olika laddning
{ const { s, els } = ALLA['o1-15'];
  const kj = els.filter(e => e.ruta === 'koppar' && e.A.class === 'jon'), ke = els.filter(e => e.ruta === 'koppar' && e.A['data-fri']);
  kolla('o1-15 koppar', kj.length === 24 && kj.every(e => e.arv['data-jon'] === '+') && ke.length >= 6 && new Set(kj.map(e => e.arv['data-lager'])).size === 3, `${kj.length} positiva metalljoner i 3 lager, ${ke.length} fria elektroner`);
  const sj = [...s.matchAll(/data-jon="([+−])" data-ruta="koksalt" data-enhet="[^"]+" data-rad="(\d)" data-kol="(\d)"/g)].map(m => ({ l: m[1], r: +m[2], c: +m[3] }));
  const vid = (r, c) => sj.find(j => j.r === r && j.c === c), omv = sj.every(j => [[1, 0], [0, 1]].every(([dr, dc]) => { const g = vid(j.r + dr, j.c + dc); return !g || g.l !== j.l; }));
  kolla('o1-15 koksalt', sj.length === 24 && omv && sj.filter(j => j.l === '+').length === 12, `${sj.filter(j => j.l === '+').length} natriumjoner och ${sj.filter(j => j.l === '−').length} kloridjoner, grannarna alltid med olika laddning`); }
// Ö2-1: mönster eller inte, vibrationer och pilarnas längd per ruta, pilarna fria från partiklarna, inga namn
{ const { s, els } = ALLA['o2-1'];
  const del = id => s.split(`data-alternativ="${id}"`)[1].split('data-alternativ=')[0];
  const pkt = id => els.filter(e => e.ruta === id && e.A['data-partikel']).map(e => [+e.A.cx, +e.A.cy]);
  const monster = p => new Set(p.map(q => q[0])).size * new Set(p.map(q => q[1])).size === p.length;
  const pilar = id => [...del(id).matchAll(/<line[^>]*data-rorelse="(\d+)"/g)].map(m => +m[1]);
  const vib = id => (del(id).match(/data-vibration/g) || []).length;
  const r = O2_1.r, minAvst = id => Math.min(...pkt(id).flatMap((a, i) => pkt(id).slice(i + 1).map(b => Math.hypot(a[0] - b[0], a[1] - b[1]))));
  const A = pkt('A'), B = pkt('B'), C = pkt('C'), D = pkt('D');
  kolla('o2-1 A fast', monster(A) && vib('A') === 2 * A.length && !pilar('A').length, `${A.length} i rutmönster, korta vibrationsbågar, inga pilar`);
  kolla('o2-1 B flytande', !monster(B) && B.length === A.length && minAvst('B') < 2 * r + 4 && pilar('B').length === 6 && pilar('B').every(L => L === O2_1.KORT) && !vib('B'), `${B.length} tätt men oordnat, ${pilar('B').length} korta pilar (${O2_1.KORT})`);
  kolla('o2-1 C gas', C.length === 6 && minAvst('C') > 5 * r && pilar('C').length === 6 && pilar('C').every(L => L === O2_1.LANG), `${C.length} långt isär (minst ${r2(minAvst('C'))}), långa pilar (${O2_1.LANG})`);
  const riktn = [...del('D').matchAll(/<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"[^>]*data-rorelse/g)].map(m => Math.round(Math.atan2(+m[4] - +m[2], +m[3] - +m[1]) * 4 / Math.PI));
  kolla('o2-1 D mönster med långa pilar', monster(D) && minAvst('D') === O2_1.P && pilar('D').every(L => L === O2_1.LANG) && new Set(riktn.map(v => (v + 8) % 8)).size === 8 && !vib('D'), `${D.length} i mönster, ${pilar('D').length} långa pilar åt alla åtta håll`);
  // pilarna går fria från alla partiklar i rutan
  const segAvst = (p, q, c) => { const dx = q[0] - p[0], dy = q[1] - p[1], t = Math.max(0, Math.min(1, ((c[0] - p[0]) * dx + (c[1] - p[1]) * dy) / (dx * dx + dy * dy))); return Math.hypot(p[0] + t * dx - c[0], p[1] + t * dy - c[1]); };
  const krock = ['A', 'B', 'C', 'D'].flatMap(id => [...del(id).matchAll(/<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"[^>]*data-rorelse/g)].filter(m => pkt(id).some(c => segAvst([+m[1], +m[2]], [+m[3], +m[4]], c) < r + 0.5)).map(() => id));
  kolla('o2-1 pilarna fria', !krock.length, krock.length ? `pil genom partikel i ${krock.join(', ')}` : 'ingen pil går genom en partikel');
  const ord = texter(s); kolla('o2-1 inga namn på formerna', ord.join('|') === 'A|B|C|D', ord.join(', ')); }
// Ö2-7: huvudena utanför fettet, svansarna inne; namnen på delarna
{ const { s } = ALLA['o2-7'], { c, R } = O2_7;
  const runt = [...s.matchAll(/data-huvud="([\d.]+),([\d.]+)" data-svansslut="([\d.]+),([\d.]+)" data-runt="1"/g)].map(m => [Math.hypot(+m[1] - c[0], +m[2] - c[1]), Math.hypot(+m[3] - c[0], +m[4] - c[1])]);
  kolla('o2-7 molekylerna runt droppen', runt.length === O2_7.n && runt.every(([h, sv]) => h > R + 3 && sv < R - 6), `${runt.length} molekyler, huvudet utanför fettet och svansen ${r2(R - Math.max(...runt.map(x => x[1])))} in i det`);
  kolla('o2-7 delarna', /data-forstorad="1"/.test(s) && />fettvänlig del</.test(s) && />vattenvänlig del</.test(s) && />diskmedelsmolekyl</.test(s), 'förstorad molekyl med vattenvänlig och fettvänlig del'); }
// Ö2-13: B och X lika, A bara blå, C bara röd, ingen markering
{ const { s } = ALLA['o2-13'];
  const fl = k => [...s.split(`data-kolumn="${k}"`)[1].split('</g>')[0].matchAll(/data-flack="(\w+)" data-hojd="([\d.]+)"/g)].map(m => `${m[1]}@${m[2]}`).sort().join(' ');
  kolla('o2-13 fläckarna', fl('B') === fl('X') && fl('A') === `bla@${O2_13.HOG}` && fl('C') === `rod@${O2_13.MITT}` && fl('B') === `bla@${O2_13.HOG} gul@${O2_13.LAG}`, `A ${fl('A')} · B ${fl('B')} · C ${fl('C')} · X ${fl('X')}`);
  kolla('o2-13 ingen markering', !new RegExp(SIGN, 'i').test(s) && !/data-ratt|data-markerad/.test(s) && texter(s).join('|') === 'startlinje|A|B|C|X', texter(s).join(', ')); }

let rott = 0;
for (const k of kontroll) { if (!k.ok) rott++; console.log(`${k.ok ? 'GRÖNT' : 'RÖTT '}  ${k.namn}: ${k.info}`); }
console.log(`\n${kontroll.length - rott} av ${kontroll.length} gröna. ${S1.antal + S2.antal} bilder skrivna.`);
if (rott) process.exit(1);
