// bilder-svg-plugg-np-va.js – de nationella provens nya bilder i Plugg inför slutprovet, Vetenskapligt arbete (2026-12-26).
// Kör: node verktyg/bilder-svg-plugg-np-va.js
//
//   np-vt15-11   ”En tröjas livscykel”: Råvaruproduktion → Tillverkning av tyg → Användning → Avfall i en cirkel   va-1/bilder
//   np-vt16-11   Matkasse 1 och Matkasse 2 med förpackningarna och bokstäverna M, P och G, och förklaringen        va-1/bilder
//
// Beskrivningarna: raderna [BILD NP-…] i avskriften NP-VA.md, ritade efter de renderade provsidorna. Övriga NP-bilder i
// temat är kopior av bilderna i Materia 2 och Organisk 1–2 (samma uppgift, samma bild).
// Sakinnehållet är provets; det dekorativa är förenklat:
//   vt15:11  tröjan i mitten är utelämnad (dekor); rubriken står i stället i cirkelns mitt, och de fyra orden står
//            vågrätt vid sina pilar i stället för böjda längs dem. Ordningen medurs är provets.
//   vt16:11  provets två spalter med tre förpackningar i varje kasse står här som en spalt med sex rader (texten i 14 ryms
//            inte i två spalter); ordningen är provets, vänster spalt först. Förpackningarna är förenklade till påse,
//            flaska och burk, utan provets färger; namnen och bokstäverna är provets (”Soja-färs”, ”Tortilla bröd” och
//            ”Taco krydda” på en rad).
// Texterna i bilderna är provets, ordagrant.
//
// Stil som bilder-svg-plugg-np.js: 440 enheter breda, text minst 14, höjden högst 260, platt, transparent, Georgia-fallback,
// primitiverna och paletten ur lib-svg-bokstav.js (inga färger utöver den). Varje del bär data-attribut (data-steg,
// data-vara, data-material …): kontrollen sist räknar ur de skrivna filerna.
'use strict';
const path = require('path');
const { INK, SIGN, VATE, GRA, r2, txt, linje, cirkel, rekt, skrivare } = require('./lib-svg-bokstav.js');
const W = 440, MINTEXT = 14, MAXHOJD = 260;
const S = skrivare(path.join(__dirname, '..', 'kapitel', 'plugg', 'vetenskapligt-arbete', 'va-1', 'bilder'));
const rad = g => g * Math.PI / 180;
const bana = (pts, slut = false) => 'M' + pts.map(p => `${r2(p[0])} ${r2(p[1])}`).join('L') + (slut ? 'Z' : '');

// =====================================================================================================================
// ---------- vt15:11. En tröjas livscykel ----------
// Fyra böjda pilar på en ellips runt mitten, medurs; orden vid pilarnas mitt: överst, till höger, nederst och till vänster.
const LIVSCYKEL = { HH: 214 };
{
  const { HH } = LIVSCYKEL, CX = 220, CY = 107, RX = 150, RY = 78;
  let ut = rekt(2, 2, 436, HH - 4, 'none', `rx="4" stroke="${SIGN}" stroke-width="2" data-del="ram"`);
  ut += txt(CX, CY - 4, 'En tröjas', 'font-size="18" font-weight="bold" data-rubrik="1"') + txt(CX, CY + 18, 'livscykel', 'font-size="18" font-weight="bold" data-rubrik="1"');
  const P = g => [CX + RX * Math.cos(rad(g)), CY + RY * Math.sin(rad(g))];
  // pilarna mellan orden: från g1 till g2 (medurs = växande vinkel i skärmens koordinater)
  const BAGAR = [[-58, -18, '1-2'], [18, 58, '2-3'], [122, 162, '3-4'], [198, 238, '4-1']];
  for (const [g1, g2, id] of BAGAR) {
    const pts = Array.from({ length: 25 }, (_, i) => P(g1 + (g2 - g1) * i / 24));
    const slut = pts[pts.length - 1], fore = pts[pts.length - 3], dx = slut[0] - fore[0], dy = slut[1] - fore[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, s = 11;
    const spets = [slut[0] + ux * 4, slut[1] + uy * 4], bas = [slut[0] - ux * s * 0.6, slut[1] - uy * s * 0.6];
    ut += `  <path d="${bana(pts)}" fill="none" stroke="${SIGN}" stroke-width="3" stroke-linecap="round" data-pil="${id}"/>\n`;
    ut += `  <polygon points="${r2(spets[0])},${r2(spets[1])} ${r2(bas[0] - uy * s * 0.55)},${r2(bas[1] + ux * s * 0.55)} ${r2(bas[0] + uy * s * 0.55)},${r2(bas[1] - ux * s * 0.55)}" fill="${SIGN}" data-pil="${id}"/>\n`;
  }
  // orden: provets ordning medurs från toppen
  ut += txt(CX, CY - RY + 5, 'Råvaruproduktion', 'font-size="15" data-steg="1"');
  ut += txt(CX + RX, CY - 3, 'Tillverkning', 'font-size="15" data-steg="2"') + txt(CX + RX, CY + 15, 'av tyg', 'font-size="15" data-steg="2"');
  ut += txt(CX, CY + RY + 5, 'Användning', 'font-size="15" data-steg="3"');
  ut += txt(CX - RX, CY + 5, 'Avfall', 'font-size="15" data-steg="4"');
  S.skriv('np-vt15-11.svg', W, HH, 'En tröjas livscykel: fyra pilar i en cirkel medurs, från Råvaruproduktion till Tillverkning av tyg, Användning och Avfall och tillbaka till Råvaruproduktion', ut);
}

// =====================================================================================================================
// ---------- vt16:11. Val av matkasse ----------
// Två kassar (en ljus ruta med handtag) med sex rader var: förpackningen, namnet och bokstaven i en cirkel med ett kort
// streck emellan, som i provet. I mitten förklaringen: tre rutor Metall M, Plast P och Glas G.
const KASSE = {
  1: [['Majs', 'pase', 'P'], ['Soja-färs', 'pase', 'P'], ['Tortilla bröd', 'pase', 'P'], ['Dryck', 'flaska', 'P'], ['Taco krydda', 'burk', 'G'], ['Tacosås', 'flaska', 'G']],
  2: [['Dryck', 'burk', 'M'], ['Taco krydda', 'pase', 'P'], ['Tacosås', 'flaska', 'P'], ['Majs', 'pase', 'P'], ['Soja-färs', 'pase', 'P'], ['Tortilla bröd', 'pase', 'P']] };
const MATKASSE = { HH: 258 };
{
  const { HH } = MATKASSE, KW = 170, X = { 1: 4, 2: W - 4 - KW }, YT = 26, RH = 32;
  const bokstav = (x, y, b, extra = '') => cirkel(x, y, 11, VATE, INK, 1.4, `data-bokstav-ring="${b}" ${extra}`) + txt(x, y + 5, b, `font-size="15" font-weight="bold" data-bokstav="${b}" ${extra}`);
  // förpackningarna, mitten (x, y): påse med tandad över- och underkant, flaska med hals och kapsyl, burk med lock
  const FORP = {
    pase: (x, y) => `  <path d="${bana([[x - 11, y - 12], [x - 7, y - 14], [x - 3, y - 12], [x + 1, y - 14], [x + 5, y - 12], [x + 9, y - 14], [x + 11, y - 12], [x + 11, y + 12], [x + 7, y + 14], [x + 3, y + 12], [x - 1, y + 14], [x - 5, y + 12], [x - 9, y + 14], [x - 11, y + 12]], true)}" fill="${VATE}" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round" data-forp="pase"/>\n`,
    flaska: (x, y) => `  <path d="M${x - 3} ${y - 11}V${y - 7}Q${x - 7} ${y - 4} ${x - 7} ${y + 1}V${y + 12}Q${x - 7} ${y + 14} ${x - 5} ${y + 14}H${x + 5}Q${x + 7} ${y + 14} ${x + 7} ${y + 12}V${y + 1}Q${x + 7} ${y - 4} ${x + 3} ${y - 7}V${y - 11}Z" fill="${VATE}" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round" data-forp="flaska"/>\n` +
      rekt(x - 4, y - 15, 8, 4, GRA, `stroke="${INK}" stroke-width="1" data-del="kapsyl"`),
    burk: (x, y) => rekt(x - 8, y - 11, 16, 25, VATE, `rx="2" stroke="${INK}" stroke-width="1.4" data-forp="burk"`) + rekt(x - 9, y - 14, 18, 4, GRA, `rx="1" stroke="${INK}" stroke-width="1" data-del="lock"`) };
  let ut = '';
  for (const k of [1, 2]) {
    const x0 = X[k], y0 = YT, h = HH - YT - 4;
    ut += `  <g data-kasse="${k}">\n`;
    ut += `  <path d="M${x0 + 50} ${y0}V${y0 - 10}Q${x0 + 50} ${y0 - 20} ${x0 + 60} ${y0 - 20}H${x0 + KW - 60}Q${x0 + KW - 50} ${y0 - 20} ${x0 + KW - 50} ${y0 - 10}V${y0}" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" data-del="handtag"/>\n`;
    ut += rekt(x0, y0, KW, h, VATE, `rx="5" stroke="${INK}" stroke-width="1.6" data-del="kasse"`);
    ut += txt(x0 + KW / 2, y0 + 20, `Matkasse ${k}`, 'font-size="16" font-weight="bold" data-rubrik="kasse"');
    KASSE[k].forEach(([namn, forp, b], i) => {
      const y = y0 + 45 + i * RH, xf = x0 + 18, xb = x0 + KW - 18;
      ut += `  <g data-vara="${namn}" data-material="${b}">\n` + FORP[forp](xf, y);
      ut += txt(xf + 18, y + 5, namn, 'font-size="14" text-anchor="start" data-namn="1"');
      ut += linje(xb - 24, y, xb - 11, y, INK, 1.2) + bokstav(xb, y, b) + '  </g>\n';
    });
    ut += '  </g>\n';
  }
  // förklaringen i mitten
  const LX = X[1] + KW + 8, LW = X[2] - 8 - LX, LH = 66;
  [['Metall', 'M'], ['Plast', 'P'], ['Glas', 'G']].forEach(([namn, b], i) => {
    const y = YT + 12 + i * (LH + 10);
    ut += `  <g data-forklaring="${b}">\n` + rekt(LX, y, LW, LH, 'none', `rx="4" stroke="${INK}" stroke-width="1.6" data-del="forklaring"`);
    ut += txt(LX + LW / 2, y + 24, namn, 'font-size="16" font-weight="bold"') + bokstav(LX + LW / 2, y + 46, b, 'data-i-forklaring="1"') + '  </g>\n';
  });
  S.skriv('np-vt16-11.svg', W, HH, 'Matkasse 1 och Matkasse 2 med sex förpackningar var, märkta M för metall, P för plast och G för glas. Matkasse 1: Majs P, Soja-färs P, Tortilla bröd P, Dryck (flaska) P, Taco krydda G, Tacosås G. Matkasse 2: Dryck (burk) M, Taco krydda P, Tacosås P, Majs P, Soja-färs P, Tortilla bröd P', ut);
}

// =====================================================================================================================
// ---------- Kontroll: räknat ur de skrivna filerna ----------
const kontroll = [];
const kolla = (namn, ok, info) => kontroll.push({ namn, ok: !!ok, info });
const TILLATNA = new Set([INK, SIGN, VATE, GRA, 'none'].map(s => s.toLowerCase()));
const texter = s => [...s.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)].map(m => {
  const a = Object.fromEntries([...m[1].matchAll(/([\w-]+)="([^"]*)"/g)].map(x => [x[1], x[2]])), fs = +a['font-size'];
  const bred = m[2].length * fs * (a['font-weight'] === 'bold' ? 0.62 : 0.56), x = +a.x, ank = a['text-anchor'];
  const x1 = ank === 'middle' ? x - bred / 2 : ank === 'end' ? x - bred : x;
  return { t: m[2], a, ruta: [x1, +a.y - fs * 0.8, x1 + bred, +a.y + fs * 0.25] }; });
const ETIKETTER = {
  'np-vt15-11': ['En tröjas', 'livscykel', 'Råvaruproduktion', 'Tillverkning', 'av tyg', 'Användning', 'Avfall'],
  'np-vt16-11': ['Matkasse 1', 'Matkasse 2', 'Metall', 'Plast', 'Glas', 'Majs', 'Soja-färs', 'Tortilla bröd', 'Dryck', 'Taco krydda', 'Tacosås'] };
for (const f of ['np-vt15-11', 'np-vt16-11']) {
  const s = S.las(f + '.svg'), vb = s.match(/viewBox="0 0 ([\d.]+) ([\d.]+)" width="([\d.]+)" height="([\d.]+)"/), H = +vb[2];
  kolla(`${f} måtten`, +vb[1] === W && H <= MAXHOJD && vb[3] === vb[1] && vb[4] === vb[2], `${vb[1]} × ${vb[2]}`);
  kolla(`${f} titel`, /<title id="t">[^<]{10,}<\/title>/.test(s), (s.match(/<title id="t">([^<]*)</) || [])[1]);
  const storlekar = [...s.matchAll(/font-size="([\d.]+)"/g)].map(m => +m[1]);
  kolla(`${f} texten`, storlekar.every(x => x >= MINTEXT), `minst ${Math.min(...storlekar)} (krav ${MINTEXT})`);
  const farger = [...new Set([...s.matchAll(/(?:fill|stroke)="([^"]+)"/g)].map(m => m[1].toLowerCase()))];
  kolla(`${f} färgerna`, farger.every(c => TILLATNA.has(c)), farger.join(' ') + ' (alla i lib-svg-bokstav.js)');
  kolla(`${f} platt och transparent`, !/<(linearGradient|radialGradient|filter|pattern|clipPath|mask)\b|opacity=|transform=/.test(s), 'inga gradienter, filter, urklipp, genomskinlighet eller transformer');
  const tal = [...s.matchAll(/\b(?:x|x1|x2|cx)="([\d.-]+)"|\b(?:y|y1|y2|cy)="([\d.-]+)"/g)];
  const xs = tal.filter(m => m[1]).map(m => +m[1]), ys = tal.filter(m => m[2]).map(m => +m[2]);
  const tx = texter(s), ute = tx.filter(t => t.ruta[0] < 2 || t.ruta[2] > W - 2 || t.ruta[1] < 0 || t.ruta[3] > H);
  kolla(`${f} inom bilden`, xs.every(v => v >= 0 && v <= W) && ys.every(v => v >= 0 && v <= H) && !ute.length, ute.length ? 'text utanför: ' + ute.map(t => t.t).join(', ') : `x ${r2(Math.min(...xs))}–${r2(Math.max(...xs))}, y ${r2(Math.min(...ys))}–${r2(Math.max(...ys))}; texten (uppskattad) inom`);
  const hel = tx.map(t => t.t).join(' | '), saknas = ETIKETTER[f].filter(t => !tx.some(x => x.t === t));
  kolla(`${f} etiketterna`, !saknas.length, saknas.length ? 'saknas: ' + saknas.join(', ') : hel);
  // ingen text över en annan text
  const krock = []; for (let i = 0; i < tx.length; i++) for (let j = i + 1; j < tx.length; j++) { const a = tx[i].ruta, b = tx[j].ruta; if (a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3]) krock.push(`${tx[i].t}/${tx[j].t}`); }
  kolla(`${f} ingen text över annan text`, !krock.length, krock.length ? krock.join('; ') : `${tx.length} texter`);
}
{ const s = S.las('np-vt15-11.svg'), steg = [...s.matchAll(/data-steg="(\d)">([^<]*)</g)].map(m => m[1] + m[2]);
  const pilar = [...new Set([...s.matchAll(/data-pil="([\d-]+)"/g)].map(m => m[1]))];
  kolla('np-vt15-11 ordningen', steg.join(',') === '1Råvaruproduktion,2Tillverkning,2av tyg,3Användning,4Avfall' && pilar.join(',') === '1-2,2-3,3-4,4-1', `medurs: ${steg.join(' ')}; pilarna ${pilar.join(', ')}`); }
{ const s = S.las('np-vt16-11.svg');
  const kasse = k => { const g = s.split(`data-kasse="${k}"`)[1].split('data-kasse=')[0]; return [...g.matchAll(/data-vara="([^"]+)" data-material="(\w)">\n {2}<(?:path|rect)[^>]*data-forp="(\w+)"/g)].map(m => `${m[1]} ${m[3]} ${m[2]}`); };
  const f = k => KASSE[k].map(([n, p, b]) => `${n} ${p} ${b}`).join(', ');
  for (const k of [1, 2]) kolla(`np-vt16-11 Matkasse ${k}`, kasse(k).join(', ') === f(k), kasse(k).join(', '));
  const b = k => kasse(k).map(x => x.slice(-1)).join('');
  kolla('np-vt16-11 bokstäverna', b(1) === 'PPPPGG' && b(2) === 'MPPPPP' && (s.match(/data-i-forklaring/g) || []).length === 6, `kasse 1 ${b(1)}, kasse 2 ${b(2)}; förklaringen M, P, G`); }

let rott = 0;
for (const k of kontroll) { if (!k.ok) rott++; console.log(`${k.ok ? 'GRÖNT' : 'RÖTT '}  ${k.namn}: ${k.info}`); }
console.log(`\n${kontroll.length - rott} av ${kontroll.length} gröna. ${S.antal} bilder skrivna.`);
if (rott) process.exit(1);
