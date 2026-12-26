// bilder-svg-plugg-np-organisk.js – de nationella provens bilder i Plugg inför slutprovet, Organisk kemi, ritade om i
// bokens stil (2026-12-25). Kör: node verktyg/bilder-svg-plugg-np-organisk.js
//
//   np-vt13-8    Kulmodeller A–E (metanol, ammoniak, svavelsyra, vatten, koldioxid) och teckenförklaringen   organisk-1/bilder
//   np-vt17-12   Grafen: ett nät av sexhörningar med en kolatom i varje hörn och förstoringen ”Kolatom”    organisk-1/bilder
//   np-vt18-1    Ämnesutbytet mellan en människa och en tomatplanta, pilarna 1–3                         organisk-1/bilder
//   np-vt19-1a   ”Modeller av molekyler” A–D: molekylerna i gasolbehållaren (flerval)                      organisk-1/bilder
//   np-vt19-1b   ”Modeller av molekyler” A–D: molekylerna efter förbränningen (flerval)                    organisk-1/bilder
//   np-vt18-5    Gaserna när stearin brinner, rutorna A–D med provets bildtexter (flerval)                 organisk-1/bilder
//   np-vt15-7    Schemat ”Aspekter” med fyra pilar till fyra rutor                                         organisk-1/bilder
//   np-vt16-6    Flödesschemat: pappersbrukets utsläpp → alger i rör → olja och rent vatten                organisk-1/bilder
//   np-vt15-6    Tabellen Ämne, Kokpunkt (°C), Molekylmodeller: metanol 65°C och etanol 79°C              organisk-2/bilder
//   np-vt17-14   ”Molekylmodeller:” metanol, etanol och kolvätet i fotogen, och rutan ”Atommodeller:”      organisk-2/bilder
//   np-vt19-15   Glasburken med vitkål och förstoringen med mjölksyrabakterierna                           organisk-2/bilder
//   np-vt14-10a  Bloggarens cirkeldiagram: protein 20%, kolhydrater 40%, fett 40%                          organisk-2/bilder
//   np-vt14-10b  Stapeldiagrammet: fettsyrorna i lax, mjölk och rapsolja (staplarna efter avläsningen)     organisk-2/bilder
//   np-vt19-14   Cirkeldiagrammen Kostråd 1 och Kostråd 2                                                 organisk-2/bilder
//
// Beskrivningarna: raderna [BILD NP-…] i avskrifterna NP-Organisk-1.md och NP-Organisk-2.md, ritade efter de renderade
// provsidorna. Partikelbilderna (vt19-1a, vt19-1b, vt18-5) har molekylernas lägen och vinklar avlästa ur provsidorna och
// skalade, så att antal och uppställning är provets; molekylerna som i Materias vt15-2 (atomerna går lite in i varandra,
// inga pinnar). Kul-och-pinne-modellerna (vt13-8, vt15-6, vt17-14) som Materias vt19-9 och vt15-12: grå pinnar, kulorna med
// kontur. Texterna i bilderna är provets, ordagrant; tal och andelar som i provet. Bara det dekorativa är utelämnat eller
// förenklat: maten i vt14-10a (köttbit, ärtor, lax, ris, potatis, smör, oljekaraff), skuggorna, ljuset och bordets färg i
// vt19-15, perspektivet i grafennätet (vt17-12 ritat plant), kvinnans ansikte och tomatplantans detaljer (vt18-1: en platt
// symbol för en människa och en för en planta i kruka, pilarna 1–3 som i provet).
// Avsteg som har med bredden att göra: vt15-7 har texten i de fyra rutorna i normal vikt (i provet fetstil; ”växthuseffekten”
// ryms inte i fetstil 14 i en fjärdedel av 440), vt16-6 har nya radbrytningar i fältens texter. vt18-1 har inte listan A–C
// (den står som text i avskriften under bilden). vt13-8 har dubbelpinnar mellan C och O i koldioxiden och mellan S och de två
// syreatomerna utan väte i svavelsyran, som bokens modeller (atommodeller.js); provet ritar alla pinnar enkla.
//
// Stil som bilder-svg-plugg-np.js: 440 enheter breda, text minst 14, höjden högst 260, platt, transparent, Georgia-fallback,
// primitiverna och paletten ur lib-svg-bokstav.js och atommodeller.js. Färger utöver lib-svg-bokstav.js, alla redan i bokens
// figurer: svavel #d4c04a och den lila #9b7cc4 (atommodeller.js, ATOMFARG S och Na), den blå tonen #bfd2dc (Materia m5, JM),
// växttonen #c8d8b3 (bilder-svg-materia.js och -fossila.js, VAXT), den ljusgula #f2e9b0 (bilder-svg-materia.js, FARG4.fluor),
// kopparn #C88033 (krukan, som i bilder-svg-vetenskapligt-arbete.js) och vita tecken #fff.
// Varje del bär data-attribut (data-ruta, data-enhet, data-atom, data-sektor …): kontrollen sist räknar ur de skrivna filerna.
'use strict';
const path = require('path');
const { INK, SIGN, KOL, SYRE, KVAVE, VATE, VATSKA, GRA, GUL, r2, txt, linje, cirkel, rekt, pil, skrivare } = require('./lib-svg-bokstav.js');
const AM = require('./atommodeller.js');
const SVAVEL = AM.ATOMFARG.S, LILA = AM.ATOMFARG.Na, JM = '#bfd2dc', VAXT = '#c8d8b3', LJUSGUL = '#f2e9b0', KOPPAR = '#C88033', VIT = '#fff';
const W = 440, MINTEXT = 14, MAXHOJD = 260;
const S1 = skrivare(path.join(__dirname, '..', 'kapitel', 'plugg', 'organisk-kemi', 'organisk-1', 'bilder'));
const S2 = skrivare(path.join(__dirname, '..', 'kapitel', 'plugg', 'organisk-kemi', 'organisk-2', 'bilder'));
const rad = g => g * Math.PI / 180;
function slump(fro) { let a = fro >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const bokstav = (x, y, b) => txt(x, y, b, `font-size="18" font-weight="bold" text-anchor="start" data-bokstav="${b[0]}"`);
const ram = (x, y, w, h, id, extra = '') => rekt(x, y, w, h, 'none', `rx="3" stroke="${INK}" stroke-width="1.5" data-ram="${id}" ${extra}`);
const bana = (pts, slut = true) => 'M' + pts.map(p => `${r2(p[0])} ${r2(p[1])}`).join('L') + (slut ? 'Z' : '');
const rader = (x, y, lista, extra, steg = 17) => lista.map((t, i) => txt(x, y + i * steg, t, extra)).join('');
const KF = { C: KOL, H: VATE, O: SYRE, N: KVAVE, S: SVAVEL };
const formel = at => { const n = t => at.filter(x => x === t).length, d = t => n(t) ? t + (n(t) > 1 ? n(t) : '') : ''; return d('C') + d('H') + d('N') + d('O') + d('S'); };

// =====================================================================================================================
// ---------- kalottmolekyler för vt19-1a, vt19-1b och vt18-5 ----------
// Som koldioxiden i Materias vt15-2: atomerna går lite in i varandra (avståndet 0,88 × summan av radierna), inga pinnar.
// Väte ritas först, sedan syre, sist kol, så att den mittre atomen ligger överst (som i provet). Lägena (mitt eller, för
// vattnet, syreatomen) och vinklarna är avlästa ur provsidan i bildpunkter i rutan och skalas med s.
function kalott(typ, x, y, v, R) {
  const d = (a, b) => 0.88 * (R[a] + R[b]), u = [Math.cos(rad(v)), Math.sin(rad(v))], at = [];
  const p = (t, k) => at.push({ t, x: x + u[0] * k, y: y + u[1] * k });
  if (typ === 'H2' || typ === 'O2') { const t = typ[0], h = d(t, t) / 2; p(t, -h); p(t, h); }
  else if (typ === 'CO2') { p('O', -d('C', 'O')); p('O', d('C', 'O')); p('C', 0); }
  else if (typ === 'CO') { const h = d('C', 'O') / 2; p('O', -h); p('C', h); }   // v: från syret mot kolet
  else if (typ === 'C') p('C', 0);
  else if (typ === 'H2O') { [52.25, -52.25].forEach(g => at.push({ t: 'H', x: x + d('O', 'H') * Math.cos(rad(v + g)), y: y + d('O', 'H') * Math.sin(rad(v + g)) })); at.push({ t: 'O', x, y }); }   // (x, y) syret, v: mellan väteatomerna
  else if (/^C\dH/.test(typ)) {   // rak kedja: kolatomerna längs v, två väteatomer vinkelrätt vid varje, en i vardera änden
    const n = +typ[1], cc = d('C', 'C'), ch = d('C', 'H'), nv = [-u[1], u[0]];
    for (let k = 0; k < n; k++) { const s = (k - (n - 1) / 2) * cc, cx = x + u[0] * s, cy = y + u[1] * s;
      [1, -1].forEach(t => at.push({ t: 'H', x: cx + nv[0] * ch * t, y: cy + nv[1] * ch * t }));
      if (k === 0) at.push({ t: 'H', x: cx - u[0] * ch, y: cy - u[1] * ch }); if (k === n - 1) at.push({ t: 'H', x: cx + u[0] * ch, y: cy + u[1] * ch }); }
    for (let k = 0; k < n; k++) { const s = (k - (n - 1) / 2) * cc; at.push({ t: 'C', x: x + u[0] * s, y: y + u[1] * s }); }
  } else throw new Error('okänd molekyl ' + typ);
  const ord = { H: 0, O: 1, C: 2 };
  return at.map(a => Object.assign(a, { r: R[a.t] })).sort((a, b) => ord[a.t] - ord[b.t]);
}
const ritaKalott = (at, typ, ruta, k) => `  <g data-molekyl="${typ}" data-ruta="${ruta}" data-enhet="${ruta}-${k}">\n` + at.map(a => cirkel(a.x, a.y, a.r, KF[a.t], INK, 1, `data-atom="${a.t}"`)).join('') + '  </g>\n';
// fyra rutor i rad; mol[id] = [[typ, x, y, v], …] i provets bildpunkter relativt rutans övre vänstra hörn
function fyraRutor(o) {
  let ut = '';
  for (const [i, id] of ['A', 'B', 'C', 'D'].entries()) {
    const x0 = o.X[i], y0 = o.Y;
    ut += ram(x0, y0, o.w, o.h, id);
    o.mol[id].forEach(([typ, x, y, v], k) => { ut += ritaKalott(kalott(typ, x0 + x * o.s, y0 + y * o.s, v || 0, o.R), typ, id, k + 1); });
  }
  return ut;
}

// ---------- vt19:1a och 1b. ”Modeller av molekyler” A–D ----------
// Provets rutor 563 × 420 bildpunkter, här 102 × 76 (s = 0,1812). Bokstaven i rutans övre vänstra hörn, som i provet.
// Radierna som i Materias vt15-2 (kol 4,5, syre 3,6) och väte 3,0. Inga ämnesnamn.
const NP19_1 = { X: [4, 114, 224, 334], Y: 24, w: 102, h: 76.1, s: 102 / 563, R: { C: 4.5, O: 3.6, H: 3.0 } };
const NP19_1A = { A: [['C3H8', 156, 171, -38], ['C3H8', 293, 310, 35], ['C4H10', 405, 135, 5]],
  B: [['CO2', 205, 95, -20], ['CO2', 392, 90, 80], ['CO2', 63, 200, 105], ['CO2', 345, 220, 37], ['CO2', 228, 330, -40],
    ['H2', 510, 80, 65], ['H2', 193, 205, -20], ['H2', 85, 350, 0], ['H2', 410, 330, 0]],
  C: [['O2', 260, 83, 40], ['O2', 485, 68, -60], ['O2', 199, 250, 0], ['O2', 382, 310, 88],
    ['H2', 92, 148, -10], ['H2', 372, 132, 65], ['H2', 492, 285, -10], ['H2', 92, 355, -10]],
  D: [['CO', 186, 88, -20], ['CO', 473, 100, 70], ['CO', 288, 305, 230], ['C', 260, 165], ['C', 160, 250], ['C', 430, 240],
    ['H2', 75, 165, 0], ['H2', 358, 150, 65], ['H2', 477, 305, -10], ['H2', 75, 375, -10]] };
const NP19_1B = { A: [['CO2', 273, 106, -20], ['CO2', 337, 301, 50], ['O2', 145, 168, 130], ['O2', 465, 108, 0], ['O2', 403, 201, 55], ['O2', 223, 328, 130]],
  B: [['H2O', 204, 70, 45], ['H2O', 494, 73, 122], ['H2O', 127, 270, -108], ['H2O', 420, 345, -24], ['CO2', 277, 176, -37], ['CO2', 457, 198, 50], ['CO2', 230, 370, 0]],
  C: [['H2', 204, 66, -10], ['H2', 462, 198, -10], ['H2', 282, 366, -10], ['O2', 291, 106, 120], ['O2', 159, 175, 0], ['O2', 452, 331, 0],
    ['H2O', 447, 101, -80], ['H2O', 279, 276, -26], ['H2O', 126, 336, -80]],
  D: [['CO2', 268, 51, 0], ['CO2', 472, 220, -45], ['CO2', 238, 273, 38], ['H2', 118, 146, -10], ['H2', 353, 153, 60], ['H2', 108, 331, -10], ['H2', 418, 351, -10]] };
for (const [fil, mol, titel] of [['np-vt19-1a.svg', NP19_1A, 'Fyra rutor A–D med modeller av molekyler: kolväten med tre och fyra kolatomer, koldioxid och väte, syre och väte, kolmonoxid, kolatomer och väte'],
  ['np-vt19-1b.svg', NP19_1B, 'Fyra rutor A–D med modeller av molekyler: koldioxid och syre, koldioxid och vatten, vatten, syre och väte, koldioxid och väte']]) {
  let ut = txt(4, 16, 'Modeller av molekyler', 'font-size="15" text-anchor="start" data-rubrik="modeller"');
  ut += fyraRutor(Object.assign({ mol }, NP19_1));
  ['A', 'B', 'C', 'D'].forEach((id, i) => { ut += bokstav(NP19_1.X[i] + 6, NP19_1.Y + 18, id + '.'); });
  S1.skriv(fil, W, 106, titel, ut);
}

// ---------- vt18:5. Stearin brinner: rutorna A–D med bildtexterna ----------
// Provets rutor 495 × 410 bildpunkter, här 100 × 83 (s = 0,202); bokstaven ovanför rutan och bildtexten under, som i provet.
// Atomerna något större än i vt19-1 (provets molekyler är större i rutan).
const NP18_5 = { X: [4, 114, 224, 334], Y: 26, w: 100, h: 82.8, s: 100 / 495, R: { C: 5.4, O: 4.6, H: 3.8 },
  mol: { A: [['H2O', 90, 65, 55], ['H2O', 360, 85, 61], ['H2O', 108, 245, 72], ['H2', 217, 173, 10], ['H2', 377, 248, -10], ['H2', 268, 332, 12]],
    B: [['H2O', 88, 65, 55], ['H2O', 378, 70, 37], ['H2O', 121, 257, 82], ['CO2', 233, 150, 0], ['CO2', 321, 237, 0], ['CO2', 323, 343, 0]],
    C: [['O2', 77, 50, 14], ['O2', 424, 45, -12], ['O2', 82, 358, -15], ['CO2', 142, 210, 20], ['CO2', 337, 178, 13], ['CO2', 380, 357, 0]],
    D: [['O2', 80, 50, 0], ['O2', 415, 60, 15], ['O2', 95, 338, 20], ['H2', 160, 180, -15], ['H2', 387, 210, 0], ['H2', 400, 345, -10]] },
  text: { A: ['Vattenånga', 'och vätgas'], B: ['Koldioxid', 'och vattenånga'], C: ['Koldioxid', 'och syrgas'], D: ['Syrgas', 'och vätgas'] } };
{
  const o = NP18_5;
  let ut = fyraRutor(o);
  ['A', 'B', 'C', 'D'].forEach((id, i) => { ut += bokstav(o.X[i], 18, id + '.') + rader(o.X[i], o.Y + o.h + 18, o.text[id], `font-size="14" text-anchor="start" data-bildtext="${id}"`); });
  S1.skriv('np-vt18-5.svg', W, 152, 'Fyra rutor A–D med modeller av gasmolekyler och bildtexterna Vattenånga och vätgas, Koldioxid och vattenånga, Koldioxid och syrgas, Syrgas och vätgas', ut);
}

// =====================================================================================================================
// ---------- kul-och-pinne-modeller (vt13-8, vt15-6, vt17-14), som molekylData/ritaModell i bilder-svg-plugg-np.js ----------
function molekylData() {
  const m = { a: [], b: [] };
  m.atom = (t, x, y) => { m.a.push({ t, x, y }); return m.a.length - 1; };
  m.bind = (i, j, n = 1) => { m.b.push([i, j, n]); };
  m.fran = (i, t, g, L, n = 1) => { const p = m.a[i], k = m.atom(t, p.x + L * Math.cos(rad(g)), p.y + L * Math.sin(rad(g))); m.bind(i, k, n); return k; };
  return m;
}
function ritaModell(m, namn, tag, rr) {
  let ut = `  <g data-molekyl="${namn}" ${tag}>\n`;
  m.b.forEach(([i, j, n]) => { const A = m.a[i], B = m.a[j], L = Math.hypot(B.x - A.x, B.y - A.y), nx = -(B.y - A.y) / L, ny = (B.x - A.x) / L;
    for (let k = 0; k < n; k++) { const o = (k - (n - 1) / 2) * 2.4; ut += linje(A.x + nx * o, A.y + ny * o, B.x + nx * o, B.y + ny * o, GRA, n > 1 ? 1.2 : 1.6, `data-bind="${i}-${j}-${n}"`); } });
  m.a.forEach((a, i) => { ut += cirkel(a.x, a.y, rr[a.t], KF[a.t], INK, 0.8, `data-atom="${a.t}" data-i="${i}"`); });
  return ut + '  </g>\n';
}
// en rak kedja (från vänster): t = ['H', 'C', 'O', …], steg L; vid varje C väte uppåt och nedåt (LV), utom där upp/ned anges
function rakModell(x0, y, lista, L, LV) {
  const m = molekylData(); let f = null;
  lista.forEach((e, k) => { const [t, extra] = Array.isArray(e) ? e : [e, null], i = m.atom(t, x0 + k * L, y); if (f !== null) m.bind(f, i); f = i;
    if (t === 'C') (extra || ['upp', 'ned']).forEach(s => m.fran(i, 'H', s === 'upp' ? -90 : 90, LV)); });
  return m;
}

// ---------- vt13:8. Fem föreningar A–E och teckenförklaringen ----------
// Lägena avlästa ur provsidan (bildpunkter på sidan, 1623 breda) och skalade med 0,39; teckenförklaringen till vänster i
// provets ordning och stavning (gemener). Inga namn eller formler i bilden.
{
  // Molekylerna förstorade 1,5 gånger kring sin mittatom och kulorna 1,35 gånger (Joachim 2026-12-25: väteatomerna var
  // svåra att se); lägena och bokstäverna som i provet. Teckenförklaringens kulor och radavstånd 1,25 gånger.
  const s = 0.39, X = x => 8 + (x - 316) * s, Y = y => 6 + (y - 1245) * s, K = 1.5, RR0 = { H: 3.6, C: 5.6, N: 5.4, O: 5.2, S: 6.4 }, HH = 190;
  const RR = Object.fromEntries(Object.entries(RR0).map(([t, r]) => [t, Math.round(r * 135) / 100]));
  const MOD = {
    A: { c: ['C', 677, 1388], at: [['H', 677, 1348, 0], ['H', 637, 1388, 0], ['H', 677, 1428, 0], ['O', 715, 1388, 0], ['H', 731, 1428, 4]] },
    B: { c: ['N', 982, 1388], at: [['H', 947, 1366, 0], ['H', 1016, 1368, 0], ['H', 982, 1428, 0]] },
    C: { c: ['S', 1293, 1370], at: [['O', 1293, 1330, 0, 2], ['O', 1253, 1370, 0, 2], ['O', 1331, 1370, 0], ['H', 1370, 1370, 3], ['O', 1293, 1408, 0], ['H', 1293, 1446, 5]] },
    D: { c: ['O', 668, 1652], at: [['H', 628, 1652, 0], ['H', 686, 1615, 0]] },
    E: { c: ['C', 985, 1636], at: [['O', 946, 1636, 0, 2], ['O', 1024, 1636, 0, 2]] } };
  // at: [atom, x, y, bunden till, ordning] där 0 = mittatomen, annars index (1-baserat) i listan. Provet ritar alla pinnar
  // enkla; här som i bokens modeller (atommodeller.js: ”bindningarna ritas som de är”): dubbelpinne mellan C och O i
  // koldioxiden och mellan S och de två syreatomerna utan väte i svavelsyran.
  let ut = '';
  for (const [id, d] of Object.entries(MOD)) {
    const m = molekylData(), cx = X(d.c[1]), cy = Y(d.c[2]), c = m.atom(d.c[0], cx, cy);
    d.at.forEach(([t, x, y, b, n]) => { const i = m.atom(t, cx + K * (X(x) - cx), cy + K * (Y(y) - cy)); m.bind(b ? b : c, i, n || 1); });
    ut += ritaModell(m, id, `data-ruta="${id}" data-enhet="${id}"`, RR);
  }
  [['A', 637, 1265], ['B', 945, 1265], ['C', 1252, 1265], ['D', 637, 1542], ['E', 945, 1542]].forEach(([b, x, y]) => { ut += bokstav(X(x), Y(y) + 7, b + '.'); });
  [['O', '= syreatom'], ['C', '= kolatom'], ['H', '= väteatom'], ['S', '= svavelatom'], ['N', '= kväveatom']].forEach(([t, s_], k) => { const y = Y(1328) + k * 21;
    ut += cirkel(X(330), y, Math.round((RR0[t] + 0.6) * 125) / 100, KF[t], INK, 0.8, `data-forklaring="${t}"`) + txt(X(330) + 14, y + 5, s_, 'font-size="14" text-anchor="start"'); });
  S1.skriv('np-vt13-8.svg', W, HH, 'Kulmodeller av fem föreningar A–E och en teckenförklaring: röd kula syreatom, svart kolatom, vit väteatom, gul svavelatom och blå kväveatom', ut);
}

// ---------- vt17:12. Grafen ----------
// Nätet av sexhörningar ritat plant (provet: lätt snett ovanifrån), en kolatom i varje hörn och en grå pinne längs varje
// kant. Etiketten ”Grafen” med en linje in i nätet; till höger förstoringscirkeln med en enda kolatom och etiketten
// ”Kolatom”, och två linjer från en liten cirkel kring ett hörn i nätet till förstoringen.
{
  const HH = 112, a = 10, hw = Math.sqrt(3) * a, ram_ = [68, 12, 306, 104];
  const hörn = new Map(), kant = new Set(), nyckel = (x, y) => `${Math.round(x * 10)},${Math.round(y * 10)}`;
  for (let j = 0; j < 8; j++) for (let i = 0; i < 16; i++) {
    const cx = ram_[0] + hw / 2 + i * hw + (j % 2 ? hw / 2 : 0), cy = ram_[1] + a + j * 1.5 * a;
    const v = [0, 1, 2, 3, 4, 5].map(k => [cx + a * Math.cos(rad(30 + 60 * k)), cy + a * Math.sin(rad(30 + 60 * k))]);
    if (v.some(([x, y]) => x < ram_[0] - 0.1 || x > ram_[2] + 0.1 || y < ram_[1] - 0.1 || y > ram_[3] + 0.1)) continue;
    v.forEach(([x, y]) => hörn.set(nyckel(x, y), [x, y]));
    v.forEach((p, k) => { const q = v[(k + 1) % 6], A = nyckel(...p), B = nyckel(...q); kant.add(A < B ? `${A}|${B}` : `${B}|${A}`); });
  }
  let ut = '';
  for (const k of kant) { const [A, B] = k.split('|').map(x => hörn.get(x)); ut += linje(A[0], A[1], B[0], B[1], GRA, 1.6, 'data-del="kant"'); }
  let n = 0; for (const [x, y] of hörn.values()) ut += cirkel(x, y, 2.6, KOL, INK, 0.6, `data-atom="C" data-ruta="nat" data-enhet="c${++n}"`);
  // det hörn som förstoras: längst till höger på mittraden
  const mitt = (ram_[1] + ram_[3]) / 2, valt = [...hörn.values()].filter(([, y]) => Math.abs(y - mitt) < 9).sort((p, q) => q[0] - p[0])[0];
  const C = [384, 66], R = 36;
  ut += cirkel(valt[0], valt[1], 5, 'none', INK, 1.1, 'data-del="liten-cirkel"');
  ut += linje(valt[0] + 1, valt[1] - 5, C[0] + R * Math.cos(rad(232)), C[1] + R * Math.sin(rad(232)), INK, 1.1, 'data-del="forstoring"');
  ut += linje(valt[0] + 1, valt[1] + 5, C[0] + R * Math.cos(rad(128)), C[1] + R * Math.sin(rad(128)), INK, 1.1, 'data-del="forstoring"');
  ut += cirkel(C[0], C[1], R, VATE, INK, 1.8, 'data-del="lupp"') + cirkel(C[0], C[1], 16, KOL, INK, 1, 'data-atom="C" data-forstorad="1"');
  ut += txt(C[0], 20, 'Kolatom', 'font-size="15" data-etikett="kolatom"');
  ut += txt(6, 22, 'Grafen', 'font-size="15" text-anchor="start" data-etikett="grafen"') + linje(30, 28, 112, 58, INK, 1.1, 'data-del="ledare"');
  S1.skriv('np-vt17-12.svg', W, HH, 'Grafen: ett plant nät av sexhörningar med en kolatom i varje hörn, och en förstoring av ett hörn som visar en kolatom', ut);
}

// ---------- vt18:1. Ämnesutbytet mellan en människa och en tomatplanta ----------
// Provet har en tecknad kvinna och en tomatplanta i kruka. Här platta symboler: en människa (huvud och axlar, tröjan i
// växttonens gröna som i provet) och en planta i kruka (stjälk, blad, röda och gula tomater, krukan i kopparfärg). Pilarna
// som i provet: breda, böjda och blå med vita siffror; 1 och 2 från plantan till människan, 3 från människan till plantan.
function bandpil(T, C, E, nr, fran, till) {
  const L = Math.hypot(E[0] - C[0], E[1] - C[1]), u = [(E[0] - C[0]) / L, (E[1] - C[1]) / L], nv = [-u[1], u[0]], spets = [E[0] + u[0] * 18, E[1] + u[1] * 18];
  const B = [0.25 * T[0] + 0.5 * C[0] + 0.25 * E[0], 0.25 * T[1] + 0.5 * C[1] + 0.25 * E[1]];
  return `  <g data-pil="${nr}" data-fran="${fran}" data-till="${till}" data-svans="${r2(T[0])}" data-spets="${r2(spets[0])}">\n` +
    `  <path d="M${r2(T[0])} ${r2(T[1])}Q${r2(C[0])} ${r2(C[1])} ${r2(E[0])} ${r2(E[1])}" fill="none" stroke="${KVAVE}" stroke-width="16" data-del="band"/>\n` +
    `  <polygon points="${r2(spets[0])},${r2(spets[1])} ${r2(E[0] + nv[0] * 16)},${r2(E[1] + nv[1] * 16)} ${r2(E[0] - nv[0] * 16)},${r2(E[1] - nv[1] * 16)}" fill="${KVAVE}" data-del="spets"/>\n` +
    txt(B[0], B[1] + 5, String(nr), `font-size="14" font-weight="bold" fill="${VIT}" data-siffra="${nr}"`) + '  </g>\n';
}
const blad = (x, y, v, L, b) => { const u = [Math.cos(rad(v)), Math.sin(rad(v))], nv = [-u[1], u[0]], e = [x + u[0] * L, y + u[1] * L], m = [x + u[0] * L / 2, y + u[1] * L / 2];
  return `  <path d="M${r2(x)} ${r2(y)}Q${r2(m[0] + nv[0] * b)} ${r2(m[1] + nv[1] * b)} ${r2(e[0])} ${r2(e[1])}Q${r2(m[0] - nv[0] * b)} ${r2(m[1] - nv[1] * b)} ${r2(x)} ${r2(y)}Z" fill="${SIGN}" stroke="${INK}" stroke-width="1" data-del="blad"/>\n`; };
{
  const HH = 210;
  let ut = `  <g data-symbol="manniska">\n`;
  ut += `  <path d="M28 190Q28 130 76 124Q124 130 124 190Z" fill="${SIGN}" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round" data-del="axlar"/>\n`;
  ut += cirkel(76, 84, 32, VATE, INK, 1.5, 'data-del="huvud"') + '  </g>\n';
  ut += `  <g data-symbol="planta">\n`;
  ut += `  <path d="M364 156C360 124 368 84 362 26" fill="none" stroke="${SIGN}" stroke-width="3.5" stroke-linecap="round" data-del="stjalk"/>\n`;
  [[363, 128, 330, 116], [364, 108, 398, 92], [363, 82, 328, 64], [362, 58, 398, 42], [362, 40, 340, 24]].forEach(([x1, y1, x2, y2]) => { ut += linje(x1, y1, x2, y2, SIGN, 2.2, 'data-del="gren"'); });
  [[330, 116, 200, 22, 8], [398, 92, -20, 22, 8], [328, 64, 205, 22, 8], [398, 42, -25, 22, 8], [340, 24, 215, 18, 7], [362, 26, -80, 16, 6], [364, 140, 20, 20, 7], [362, 96, 160, 18, 7], [346, 110, 160, 18, 7], [384, 70, -10, 18, 7]]
    .forEach(([x, y, v, L, b]) => { ut += blad(x, y, v, L, b); });
  [[342, 96, SYRE], [353, 103, SYRE], [338, 110, GUL], [380, 112, SYRE], [392, 119, SYRE], [346, 50, SYRE], [357, 57, GUL], [380, 62, SYRE]].forEach(([x, y, f], k) => { ut += cirkel(x, y, 6, f, INK, 1, `data-del="tomat" data-ruta="tomater" data-enhet="t${k + 1}"`); });
  ut += rekt(328, 154, 72, 10, KOPPAR, `rx="2" stroke="${INK}" stroke-width="1.3" data-del="krukkant"`);
  ut += `  <path d="M334 164L340 204H388L394 164Z" fill="${KOPPAR}" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round" data-del="kruka"/>\n  </g>\n`;
  ut += bandpil([300, 72], [240, 44], [178, 54], 1, 'planta', 'manniska');
  ut += bandpil([300, 128], [240, 100], [178, 110], 2, 'planta', 'manniska');
  ut += bandpil([156, 166], [206, 194], [272, 178], 3, 'manniska', 'planta');
  S1.skriv('np-vt18-1.svg', W, HH, 'En människa och en tomatplanta i kruka med tre pilar: pil 1 och pil 2 går från plantan till människan och pil 3 från människan till plantan', ut);
}

// ---------- vt15:7. Schemat ”Aspekter” ----------
// En bred ruta ”Aspekter” och fyra rutor i rad, med fyra ihåliga pilar nedåt (som provets). Rutorna i bokens ljusa ton
// (provet: ljusgult). Texten i de fyra rutorna i normal vikt, så att ”växthuseffekten” ryms (provet: fetstil).
{
  const HH = 132, BW = 105, BX = [2, 112.33, 222.67, 333], BY = 58, BH = 68;
  const TEXT = [['Användning av', 'naturresurser'], ['Transport'], ['Påverkan på', 'växthuseffekten'], ['Påverkan på', 'ekosystemet']];
  let ut = rekt(2, 4, 436, 40, VATE, `rx="6" stroke="${INK}" stroke-width="1.5" data-ruta-schema="aspekter"`) + txt(220, 31, 'Aspekter', 'font-size="20" font-weight="bold" data-rubrik="aspekter"');
  BX.forEach((x, i) => { ut += `  <g data-aspekt="${i + 1}">\n` + rekt(x, BY, BW, BH, VATE, `rx="6" stroke="${INK}" stroke-width="1.5" data-ruta-schema="${i + 1}"`) + rader(x + BW / 2, TEXT[i].length > 1 ? 98 : 106, TEXT[i], 'font-size="14" data-aspekt-text="1"') + '  </g>\n'; });
  BX.forEach((x, i) => { const c = x + BW / 2;
    ut += `  <path d="M${r2(c - 5)} 38V56H${r2(c - 13)}L${r2(c)} 74L${r2(c + 13)} 56H${r2(c + 5)}V38" fill="${VATE}" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round" data-pil="${i + 1}"/>\n`; });
  S1.skriv('np-vt15-7.svg', W, HH, 'Schema: rutan Aspekter med pilar till fyra rutor: Användning av naturresurser, Transport, Påverkan på växthuseffekten och Påverkan på ekosystemet', ut);
}

// ---------- vt16:6. Flödesschemat: alger som odlas på pappersbrukets utsläpp ----------
// Tre fält i växttonen (provet: ljusgrönt) med breda pilar åt höger. Vänster: fabriken med skorsten och rök (”Koldioxid”)
// och röret som släpper ut vatten i marken (”Näringsämnen”). Mitten: ”Energi från solen” med solen och en pil nedåt till
// det liggande röret med grön vätska. Höger: E-kolven med grön vätska och bägaren med blå vätska. Texterna ordagrant,
// radbrytningarna anpassade till bredden.
{
  const HH = 232, F = { L: [2, 140], M: [156, 148], R: [320, 118] }, Y0 = 2, FH = 226;
  const blockpil = (x1, x2, y, hs, hh, tag) => `  <path d="${bana([[x1, y - hs], [x2 - 16, y - hs], [x2 - 16, y - hh], [x2, y], [x2 - 16, y + hh], [x2 - 16, y + hs], [x1, y + hs]])}" fill="${VAXT}" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round" ${tag}/>\n`;
  let ut = '';
  // vänster fält
  ut += rekt(F.L[0], Y0, F.L[1], FH, VAXT, `rx="5" stroke="${INK}" stroke-width="1.2" data-falt="utslapp"`);
  ut += rader(10, 20, ['Utsläpp av', 'koldioxid och', 'näringsämnen', 'från pappersbruk'], 'font-size="14" font-weight="bold" text-anchor="start" data-rubrik="utslapp"');
  ut += rekt(9, 80, 124, 140, VATE, 'rx="3" data-del="panel"');
  ut += txt(71, 98, 'Koldioxid', 'font-size="14" data-etikett="koldioxid"');
  ut += `  <path d="M57 120Q52 114 58 109Q64 104 58 98M63 120Q60 113 66 108Q72 103 67 104" fill="none" stroke="${GRA}" stroke-width="1.6" stroke-linecap="round" data-del="rok"/>\n`;
  ut += rekt(54, 120, 7, 30, KOPPAR, `stroke="${INK}" stroke-width="1" data-del="skorsten"`) + rekt(52, 146, 30, 20, KOPPAR, `stroke="${INK}" stroke-width="1" data-del="fabrik"`);
  ut += rekt(70, 151, 4, 4, KOL, 'data-del="fonster"') + rekt(76, 151, 4, 4, KOL, 'data-del="fonster"');
  ut += linje(16, 166, 126, 166, INK, 1.4, 'data-del="mark"');
  ut += `  <path d="M50 170L60 176" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="butt" data-del="ror"/>\n  <path d="M50 170L60 176" fill="none" stroke="${GRA}" stroke-width="4.5" data-del="ror"/>\n`;
  ut += `  <path d="M61 177Q68 182 68 194" fill="none" stroke="${KVAVE}" stroke-width="4" stroke-linecap="round" data-del="utslappsvatten"/>\n`;
  ut += `  <ellipse cx="68" cy="196" rx="12" ry="3" fill="${VATSKA}" stroke="${INK}" stroke-width="0.8" data-del="pol"/>\n`;
  ut += txt(71, 214, 'Näringsämnen', 'font-size="14" data-etikett="naringsamnen"');
  // mitten: övre rutan med solen, nedre med röret
  const mx = F.M[0] + F.M[1] / 2;
  ut += rekt(F.M[0], Y0, F.M[1], 90, VAXT, `rx="5" stroke="${INK}" stroke-width="1.2" data-falt="solen"`);
  ut += rekt(F.M[0], 112, F.M[1], 116, VAXT, `rx="5" stroke="${INK}" stroke-width="1.2" data-falt="alger"`);
  ut += txt(mx, 22, 'Energi från solen', 'font-size="14" font-weight="bold" data-rubrik="solen"');
  ut += cirkel(mx, 58, 22, VATE, 'none', 0, 'data-del="solruta"');
  for (let k = 0; k < 12; k++) { const g = rad(k * 30); ut += linje(mx + 12 * Math.cos(g), 58 + 12 * Math.sin(g), mx + 19 * Math.cos(g), 58 + 19 * Math.sin(g), INK, 1, 'data-del="straale"'); }
  ut += cirkel(mx, 58, 9, GUL, INK, 1, 'data-del="sol"');
  ut += `  <path d="${bana([[mx - 9, 84], [mx + 9, 84], [mx + 9, 112], [mx + 20, 112], [mx, 140], [mx - 20, 112], [mx - 9, 112]])}" fill="${VAXT}" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round" data-pil="ner"/>\n`;
  ut += rekt(mx - 63, 146, 126, 15, VATE, `rx="7" stroke="${INK}" stroke-width="1.4" data-del="algror"`) + rekt(mx - 59, 152, 118, 6, SIGN, 'rx="3" data-del="algvatska"');
  ut += rekt(mx - 67, 172, 134, 48, VATE, 'rx="3" data-del="panel"') + rader(mx, 192, ['Alger odlas i', 'genomskinliga rör.'], 'font-size="14" data-etikett="alger"');
  // höger fält
  ut += rekt(F.R[0], Y0, F.R[1], FH, VAXT, `rx="5" stroke="${INK}" stroke-width="1.2" data-falt="produkter"`);
  ut += rekt(326, 12, 106, 206, VATE, 'rx="3" data-del="panel"');
  ut += rader(332, 34, ['Vegetabilisk', 'olja utvinns', 'ur algerna.'], 'font-size="14" text-anchor="start" data-etikett="olja"');
  ut += `  <path d="M406 108L420 108L417 101L411 101Z" fill="${SIGN}" data-del="olja"/>\n`;
  ut += `  <path d="M409 78V90L402 108Q402 110 404 110H422Q424 110 424 108L417 90V78" fill="none" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round" data-del="e-kolv"/>\n`;
  ut += rader(332, 140, ['Rent vatten', 'bildas.'], 'font-size="14" text-anchor="start" data-etikett="vatten"');
  ut += rekt(398, 186, 24, 16, VATSKA, 'data-del="vatten"');
  ut += `  <path d="M394 166L397 168V202Q397 204 399 204H421Q423 204 423 202V168" fill="none" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round" data-del="bagare"/>\n`;
  // pilarna åt höger
  ut += blockpil(134, 166, 153, 11, 22, 'data-pil="1"') + blockpil(298, 330, 153, 11, 22, 'data-pil="2"');
  S1.skriv('np-vt16-6.svg', W, HH, 'Flödesschema: utsläpp av koldioxid och näringsämnen från ett pappersbruk, alger som odlas i genomskinliga rör med energi från solen, och vegetabilisk olja och rent vatten som bildas', ut);
}

// =====================================================================================================================
// ---------- vt15:6. Tabellen med kokpunkterna och molekylmodellerna ----------
// Tabellens rader i bokens ljusa toner (provet: lila, metanolraden mörkast). Modellerna som i provet: H–O–C med tre
// väteatomer på kolet, och H–O–C–C med två väteatomer på varje kol och en tredje på det sista.
{
  const HH = 140, RR = { C: 4.5, H: 3.2, O: 4.3 };
  let ut = rekt(2, 34, 436, 50, JM, 'data-rad="metanol"') + rekt(2, 84, 436, 50, VATE, 'data-rad="etanol"');
  ut += linje(2, 4, 438, 4, INK, 1.5) + linje(2, 34, 438, 34, INK, 0.8) + linje(2, 134, 438, 134, INK, 1.5);
  ut += txt(20, 24, 'Ämne', 'font-size="15" font-weight="bold" text-anchor="start" data-kolumn="amne"') + txt(205, 24, 'Kokpunkt (°C)', 'font-size="15" font-weight="bold" data-kolumn="kokpunkt"') + txt(350, 24, 'Molekylmodeller', 'font-size="15" font-weight="bold" data-kolumn="modeller"');
  ut += txt(20, 64, 'Metanol', 'font-size="15" text-anchor="start"') + txt(205, 64, '65°C', 'font-size="15" data-kokpunkt="metanol"');
  ut += txt(20, 114, 'Etanol', 'font-size="15" text-anchor="start"') + txt(205, 114, '79°C', 'font-size="15" data-kokpunkt="etanol"');
  const met = rakModell(331, 59, ['H', 'O', ['C', ['upp', 'ned']], 'H'], 12.5, 11), eta = rakModell(325, 109, ['H', 'O', 'C', 'C', 'H'], 12.5, 11);
  ut += ritaModell(met, 'metanol', 'data-ruta="metanol" data-enhet="metanol"', RR) + ritaModell(eta, 'etanol', 'data-ruta="etanol" data-enhet="etanol"', RR);
  S2.skriv('np-vt15-6.svg', W, HH, 'Tabell: metanol har kokpunkten 65 °C och etanol 79 °C, med en kul-och-pinne-modell av varje molekyl', ut);
}

// ---------- vt17:14. ”Molekylmodeller:” och ”Atommodeller:” ----------
// Ramen med de tre modellerna och namnen ovanför (provets radbrytningar), och den mindre rutan med teckenförklaringen
// under till vänster, i provets ordning. Kolvätet i fotogen: en rak kedja av 14 kolatomer.
{
  const HH = 196, RR = { C: 4.5, H: 3.2, O: 4.3 }, Y = 86;
  let ut = rekt(2, 4, 436, 102, 'none', `rx="2" stroke="${INK}" stroke-width="1.8" data-del="ram"`);
  ut += txt(12, 22, 'Molekylmodeller:', 'font-size="14" font-weight="bold" text-anchor="start" data-rubrik="molekylmodeller"');
  ut += txt(12, 42, 'Metanolmolekyl', 'font-size="14" text-anchor="start" data-namn="metanol"');
  ut += rader(120, 42, ['Etanolmolekyl', 'i tändvätska'], 'font-size="14" text-anchor="start" data-namn="etanol"');
  ut += rader(222, 42, ['Kolvätemolekyl', 'i fotogen'], 'font-size="14" text-anchor="start" data-namn="kolvate"');
  const met = rakModell(22, Y, ['H', 'C', 'O', 'H'], 12.5, 10);
  const eta = rakModell(130, Y, ['H', 'C', 'C', 'O', 'H'], 12.5, 10);
  const kol = rakModell(232, Y, ['H'].concat(Array(14).fill('C'), ['H']), 13.1, 10);
  ut += ritaModell(met, 'metanol', 'data-ruta="metanol" data-enhet="metanol"', RR) + ritaModell(eta, 'etanol', 'data-ruta="etanol" data-enhet="etanol"', RR) + ritaModell(kol, 'kolvate', 'data-ruta="kolvate" data-enhet="kolvate"', RR);
  ut += rekt(4, 114, 128, 78, 'none', `rx="2" stroke="${INK}" stroke-width="1.5" data-del="forklaring"`);
  ut += txt(12, 131, 'Atommodeller:', 'font-size="14" font-weight="bold" text-anchor="start" data-rubrik="atommodeller"');
  [['O', '= Syreatom'], ['H', '= Väteatom'], ['C', '= Kolatom']].forEach(([t, s], i) => { const y = 150 + i * 18;
    ut += cirkel(20, y - 5, RR[t] + 1, KF[t], INK, 0.8, `data-forklaring="${t}"`) + txt(32, y, s, 'font-size="14" text-anchor="start"'); });
  S2.skriv('np-vt17-14.svg', W, HH, 'Kul-och-pinne-modeller av en metanolmolekyl, en etanolmolekyl i tändvätska och en kolvätemolekyl i fotogen med 14 kolatomer, och en teckenförklaring för syre-, väte- och kolatomer', ut);
}

// ---------- vt19:15. Burken med vitkål och mjölksyrabakterierna ----------
// Lägena avlästa ur provsidan (bildpunkter på sidan, 1647 breda) och skalade med 0,5. Burken utan lock fylld med kålen
// (ljusgul, några ljusa strimlor), bordskanten som en linje (provets skugga och bordets färg utelämnade). Förstoringen med
// sju prickar på provets platser; etiketten ”Mjölksyrabakterie” med ett streck till en prick.
{
  const s = 0.5, X = x => 10 + (x - 380) * s, Y = y => 6 + (y - 650) * s, HH = 250, P = pts => pts.map(([x, y]) => `${r2(X(x))} ${r2(Y(y))}`), rnd = slump(1915);
  let ut = linje(X(380), Y(922), X(500), Y(922), INK, 1.6, 'data-del="bordskant"') + linje(X(805), Y(922), X(1220), Y(922), INK, 1.6, 'data-del="bordskant"');
  const [a, b, c, d, e, f, g, h, i, j, k, l] = P([[512, 712], [512, 772], [490, 800], [495, 845], [497, 880], [500, 1020], [505, 1082], [600, 1088], [650, 1086], [720, 1088], [800, 1082], [800, 1020]]);
  const [m2, n2, o2, p2, q2] = P([[805, 880], [806, 845], [800, 800], [778, 772], [778, 712]]);
  ut += `  <path d="M${a}L${b}C${c} ${d} ${e}L${f}C${g} ${h} ${i}C${j} ${k} ${l}L${m2}C${n2} ${o2} ${p2}L${q2}Z" fill="${LJUSGUL}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" data-del="burk"/>\n`;
  // strimlorna
  for (let n = 0; n < 16; n++) { const x = 525 + rnd() * 250, y = 800 + rnd() * 250, v = (rnd() - 0.5) * 60, L = 22 + rnd() * 16;
    ut += linje(X(x), Y(y), X(x + L * Math.cos(rad(v))), Y(y + L * Math.sin(rad(v))), VATE, 1.6, 'data-del="strimla"'); }
  ut += `  <path d="M${P([[512, 772]])}Q${P([[645, 800]])} ${P([[778, 772]])}" fill="none" stroke="${INK}" stroke-width="1.2" data-del="gangor"/>\n`;
  ut += `  <ellipse cx="${r2(X(645))}" cy="${r2(Y(712))}" rx="${r2(133 * s)}" ry="${r2(36 * s)}" fill="${LJUSGUL}" stroke="${INK}" stroke-width="1.8" data-del="oppning"/>\n`;
  ut += `  <ellipse cx="${r2(X(645))}" cy="${r2(Y(718))}" rx="${r2(118 * s)}" ry="${r2(26 * s)}" fill="none" stroke="${INK}" stroke-width="0.8" data-del="kant-inne"/>\n`;
  ut += txt(X(450), Y(680), 'Vitkål', 'font-size="15" text-anchor="start" data-etikett="vitkal"') + linje(X(463), Y(697), X(630), Y(750), INK, 1, 'data-del="ledare-vitkal"');
  // förstoringen
  const C = [X(1023), Y(805)], R = 83 * s, sm = [X(731), Y(897)];
  ut += cirkel(sm[0], sm[1], 2.8, 'none', INK, 1, 'data-del="liten-cirkel"');
  ut += linje(sm[0] + 1.5, sm[1] - 2, C[0] + R * Math.cos(rad(210)), C[1] + R * Math.sin(rad(210)), INK, 1, 'data-del="forstoring"');
  ut += linje(sm[0] + 2.5, sm[1] + 1, C[0] + R * Math.cos(rad(100)), C[1] + R * Math.sin(rad(100)), INK, 1, 'data-del="forstoring"');
  ut += cirkel(C[0], C[1], r2(R), LJUSGUL, INK, 1.6, 'data-del="lupp"');
  [[995, 763], [1025, 768], [958, 800], [1027, 830], [1053, 836], [983, 852], [1023, 857]].forEach(([x, y], n) => { ut += cirkel(X(x), Y(y), 2.2, KOL, 'none', 0, `data-bakterie="${n + 1}" data-ruta="lupp" data-enhet="b${n + 1}"`); });
  ut += txt(X(1010), Y(680), 'Mjölksyrabakterie', 'font-size="15" data-etikett="bakterie"') + linje(X(1027), Y(695), X(1025), Y(762), INK, 1, 'data-del="ledare-bakterie"');
  S2.skriv('np-vt19-15.svg', W, HH, 'En glasburk fylld med strimlad vitkål och en förstoring av en liten del av burken med sju små prickar, mjölksyrabakterier', ut);
}

// ---------- cirkeldiagrammen (vt14-10a, vt19-14) ----------
// Sektorerna med vinklar i grader (0 = höger, medurs); varje sektor bär data-sektor och data-andel, och data-fran/data-till.
const sektor = (c, R, v0, v1, fyll, namn, andel, extra = '', kant = INK) => {
  const p = v => [c[0] + R * Math.cos(rad(v)), c[1] + R * Math.sin(rad(v))], [x0, y0] = p(v0), [x1, y1] = p(v1);
  return `  <path d="M${r2(c[0])} ${r2(c[1])}L${r2(x0)} ${r2(y0)}A${R} ${R} 0 ${v1 - v0 > 180 ? 1 : 0} 1 ${r2(x1)} ${r2(y1)}Z" fill="${fyll}" stroke="${kant}" stroke-width="1" stroke-linejoin="round" data-sektor="${namn}" data-andel="${andel}" data-fran="${v0}" data-till="${v1}" ${extra}/>\n`;
};
// korsstreck i en sektor (högst 180°): linjerna i ±45°, klippta mot cirkeln och sektorns två kanter (ingen clipPath)
function korsstreck(c, R, v0, v1, steg, farg) {
  let ut = '';
  const n0 = [-Math.sin(rad(v0)), Math.cos(rad(v0))], n1 = [Math.sin(rad(v1)), -Math.cos(rad(v1))];   // inåtriktade normaler
  for (const g of [45, -45]) { const u = [Math.cos(rad(g)), Math.sin(rad(g))], nv = [-u[1], u[0]];
    for (let o = -R + steg / 2; o < R; o += steg) {
      const q = [c[0] + nv[0] * o, c[1] + nv[1] * o], w = Math.sqrt(R * R - o * o) - 0.8; let t0 = -w, t1 = w;
      for (const n of [n0, n1]) { const a = (q[0] - c[0]) * n[0] + (q[1] - c[1]) * n[1], b = u[0] * n[0] + u[1] * n[1];   // a + b t ≥ 0
        if (Math.abs(b) < 1e-9) { if (a < 0) { t0 = 1; t1 = 0; } } else if (b > 0) t0 = Math.max(t0, -a / b); else t1 = Math.min(t1, -a / b); }
      if (t1 - t0 > 0.5) ut += linje(q[0] + u[0] * t0, q[1] + u[1] * t0, q[0] + u[0] * t1, q[1] + u[1] * t1, farg, 0.8, 'data-del="streck"');
    } }
  return ut;
}

// ---------- vt14:10a. Bloggarens rekommendation ----------
// Cirkeldiagrammet med provets andelar och sektorernas lägen: protein 20 % (ljus), kolhydrater 40 % (lila), fett 40 % (vit).
// Rutorna med samma färg som sin sektor och en blockpil till den, texten som i provet; provets teckningar av maten utelämnade.
{
  const HH = 178, c = [232, 90], R = 80;
  const blockpil = (x1, x2, y, fyll, tag) => { const r = x2 > x1 ? 1 : -1, hx = x2 - r * 15;
    return `  <path d="${bana([[x1, y - 7], [hx, y - 7], [hx, y - 15], [x2, y], [hx, y + 15], [hx, y + 7], [x1, y + 7]])}" fill="${fyll}" stroke="${KVAVE}" stroke-width="1.4" stroke-linejoin="round" ${tag}/>\n`; };
  let ut = blockpil(110, 167, 46, JM, 'data-pil="protein"') + blockpil(110, 162, 128, LILA, 'data-pil="kolhydrater"') + blockpil(340, 305, 60, VIT, 'data-pil="fett"');
  ut += sektor(c, R, -90, 54, VIT, 'fett', 40) + sektor(c, R, 54, 198, LILA, 'kolhydrater', 40) + sektor(c, R, 198, 270, JM, 'protein', 20);
  ut += cirkel(c[0], c[1], R, 'none', KVAVE, 1.6, 'data-del="kant"');
  const etikett = (v, t, namn) => txt(c[0] + 0.58 * R * Math.cos(rad(v)), c[1] + 0.58 * R * Math.sin(rad(v)) + 6, t, `font-size="18" data-andel-text="${namn}"`);
  ut += etikett(234, '20%', 'protein') + etikett(126, '40%', 'kolhydrater') + etikett(-18, '40%', 'fett');
  ut += rekt(4, 4, 112, 84, JM, `rx="3" stroke="${KVAVE}" stroke-width="1.6" data-ruta-naring="protein"`) + txt(12, 23, 'Protein:', 'font-size="15" font-weight="bold" text-anchor="start"') + rader(12, 42, ['Kött', 'Bönor', 'Fisk'], 'font-size="14" text-anchor="start"');
  ut += rekt(4, 98, 112, 66, LILA, `rx="3" stroke="${KVAVE}" stroke-width="1.6" data-ruta-naring="kolhydrater"`) + txt(12, 117, 'Kolhydrater:', 'font-size="15" font-weight="bold" text-anchor="start"') + rader(12, 136, ['Ris', 'Potatis'], 'font-size="14" text-anchor="start"');
  ut += rekt(334, 28, 102, 66, VIT, `rx="3" stroke="${KVAVE}" stroke-width="1.6" data-ruta-naring="fett"`) + txt(342, 47, 'Fett:', 'font-size="15" font-weight="bold" text-anchor="start"') + rader(342, 66, ['Rapsolja', 'Smör'], 'font-size="14" text-anchor="start"');
  S2.skriv('np-vt14-10a.svg', W, HH, 'Cirkeldiagram över bloggarens rekommendation: protein 20 procent (kött, bönor, fisk), kolhydrater 40 procent (ris, potatis) och fett 40 procent (rapsolja, smör)', ut);
}

// ---------- vt14:10b. Stapeldiagrammet över fettsyrorna ----------
// Liggande staplar, fyra per livsmedel, längderna efter avläsningen mot provets stödlinjer (i provet står inga tal vid
// staplarna, och här inte heller). Teckenförklaringen till höger som i provet; färgerna i samma ordning från ljust till
// mörkt: enkelomättat ljusblått, fleromättat lila, mättat blått, övrigt vitt med blå kant.
const NP14_10B = { varden: { lax: [41.9, 26.0, 22.3, 9.7], mjolk: [22.9, 1.9, 65.7, 6.4], rapsolja: [59.6, 30.3, 6.5, 3.9] },
  X0: 110, K: 2.43, slag: [['Enkelomättat fett', JM], ['Fleromättat fett', LILA], ['Mättat fett', KVAVE], ['Övrigt fett', VIT]] };
{
  const o = NP14_10B, HH = 182, X0 = NP14_10B.X0, K = NP14_10B.K, BH = 9, G = j => 8 + j * 50;
  let ut = '';
  for (let v = 0; v <= 70; v += 10) { ut += linje(X0 + v * K, 4, X0 + v * K, 158, v ? GRA : INK, v ? 1 : 2, `data-stod="${v}"`) + txt(X0 + v * K, 175, String(v), `font-size="14" data-tal="${v}"`); }
  Object.entries(o.varden).forEach(([id, vv], j) => vv.forEach((v, k) => {
    ut += rekt(X0 + 1, G(j) + k * BH, v * K - 1, BH - 1, o.slag[k][1], `${k === 3 ? `stroke="${KVAVE}" stroke-width="1"` : ''} data-stapel="${id}" data-slag="${k}" data-varde="${v}"`); }));
  ut += txt(104, G(0) + 23, 'Lax', 'font-size="15" text-anchor="end"');
  ut += txt(104, G(1) + 16, 'Mjölk', 'font-size="15" text-anchor="end"') + txt(104, G(1) + 32, '(3% fetthalt)', 'font-size="14" text-anchor="end"');
  ut += txt(104, G(2) + 23, 'Rapsolja', 'font-size="15" text-anchor="end"');
  o.slag.forEach(([t, f], k) => { const y = 58 + k * 22; ut += rekt(287, y - 10, 15, 11, f, `rx="2" ${k === 3 ? `stroke="${KVAVE}" stroke-width="1"` : ''} data-forklaring="${k}"`) + txt(306, y, t, 'font-size="14" text-anchor="start"'); });
  S2.skriv('np-vt14-10b.svg', W, HH, 'Liggande stapeldiagram över andelen enkelomättat, fleromättat, mättat och övrigt fett i lax, mjölk med 3 procent fetthalt och rapsolja, med en skala från 0 till 70', ut);
}

// ---------- vt19:14. Kostråd 1 och Kostråd 2 ----------
// Sektorerna som i provet: kolhydrater vita, fett ljust med lila rutmönster (korsstreck), protein helfärgat lila. Provet har
// ingen teckenförklaring: färgerna knyter an till de färgade faktarutorna, som i boken är citat utan färg. Därför en
// teckenförklaring under diagrammen (Joachim 2026-12-25, fråga 4 (a)), ritad som i vt14:10b: en ruta 15 × 11 och texten.
{
  const HH = 232, R = 80, C1 = [110, 110], C2 = [330, 110];
  const fett = (c, v0, v1, andel, del, kant = INK) => sektor(c, R, v0, v1, JM, 'fett', andel, del ? 'data-delsektor="1"' : '', kant) + korsstreck(c, R, v0, v1, 6, LILA);
  // fettet i Kostråd 1 (234°) ritas i två delar (korsstrecket klarar högst 180°): delarna utan kant och en gemensam
  // kontur, så att skarven vid 54° inte ser ut som en egen sektor
  const kontur = (c, v0, v1) => { const p = v => [c[0] + R * Math.cos(rad(v)), c[1] + R * Math.sin(rad(v))], [x0, y0] = p(v0), [x1, y1] = p(v1);
    return `  <path d="M${r2(c[0])} ${r2(c[1])}L${r2(x0)} ${r2(y0)}A${R} ${R} 0 ${v1 - v0 > 180 ? 1 : 0} 1 ${r2(x1)} ${r2(y1)}Z" fill="none" stroke="${INK}" stroke-width="1" stroke-linejoin="round" data-del="kontur"/>\n`; };
  let ut = txt(C1[0], 18, 'Kostråd 1', 'font-size="16" font-weight="bold" data-rubrik="1"') + txt(C2[0], 18, 'Kostråd 2', 'font-size="16" font-weight="bold" data-rubrik="2"');
  // Kostråd 1: kolhydrater 25 % (180–270), protein 10 % (144–180), fett 65 % (−90–144, ritad i två delar)
  ut += '  <g data-diagram="1">\n' + sektor(C1, R, 180, 270, VIT, 'kolhydrater', 25) + sektor(C1, R, 144, 180, LILA, 'protein', 10) + fett(C1, -90, 54, 65, false, 'none') + fett(C1, 54, 144, 65, true, 'none') + kontur(C1, -90, 144) + cirkel(C1[0], C1[1], R, 'none', INK, 1.4) + '  </g>\n';
  // Kostråd 2: kolhydrater 50 % (90–270), fett 25 % (−90–0), protein 25 % (0–90)
  ut += '  <g data-diagram="2">\n' + sektor(C2, R, 90, 270, VIT, 'kolhydrater', 50) + fett(C2, -90, 0, 25) + sektor(C2, R, 0, 90, LILA, 'protein', 25) + cirkel(C2[0], C2[1], R, 'none', INK, 1.4) + '  </g>\n';
  const t = (c, dx, dy, s) => txt(c[0] + dx, c[1] + dy + 6, s, 'font-size="16" font-weight="bold" data-andel-text="1"');
  ut += t(C1, -34, -27, '25 %') + t(C1, -50, 14, '10 %') + t(C1, 36, 13, '65 %') + t(C2, -32, 0, '50 %') + t(C2, 33, -27, '25 %') + t(C2, 32, 28, '25 %');
  // teckenförklaringen: rutan för fett får samma korsstreck (steg 4), klippt mot rutan i skriptet
  const ruta = (x, f, extra) => rekt(x, 210, 15, 11, f, `rx="2" stroke="${INK}" stroke-width="1" ${extra}`);
  const rutstreck = x => { let s = ''; for (const g of [1, -1]) for (let o = -11; o <= 15; o += 4) { const p = []; for (let t = 0; t <= 15; t += 0.25) { const y = g > 0 ? t - o : 11 - (t - o); if (y >= 0 && y <= 11) p.push([x + t, 210 + y]); }
    if (p.length > 1) s += linje(p[0][0], p[0][1], p[p.length - 1][0], p[p.length - 1][1], LILA, 0.8, 'data-del="rutstreck"'); } return s; };
  [['kolhydrater', VIT, 82], ['fett', JM, 212], ['protein', LILA, 287]].forEach(([n, f, x]) => {
    ut += ruta(x, f, `data-forklaring="${n}"`) + (n === 'fett' ? rutstreck(x) : '') + txt(x + 20, 220, n, 'font-size="14" text-anchor="start"'); });
  S2.skriv('np-vt19-14.svg', W, HH, 'Två cirkeldiagram. Kostråd 1: kolhydrater 25 procent, protein 10 procent och fett 65 procent. Kostråd 2: kolhydrater 50 procent, fett 25 procent och protein 25 procent. Under diagrammen en teckenförklaring: vit kolhydrater, rutmönstrad fett, lila protein', ut);
}

// =====================================================================================================================
// ---------- Kontroll: räknat ur de skrivna filerna ----------
const kontroll = [];
const kolla = (namn, ok, info) => kontroll.push({ namn, ok: !!ok, info });
const FILER = [[S1, 'np-vt13-8.svg'], [S1, 'np-vt17-12.svg'], [S1, 'np-vt18-1.svg'], [S1, 'np-vt19-1a.svg'], [S1, 'np-vt19-1b.svg'], [S1, 'np-vt18-5.svg'], [S1, 'np-vt15-7.svg'], [S1, 'np-vt16-6.svg'],
  [S2, 'np-vt15-6.svg'], [S2, 'np-vt17-14.svg'], [S2, 'np-vt19-15.svg'], [S2, 'np-vt14-10a.svg'], [S2, 'np-vt14-10b.svg'], [S2, 'np-vt19-14.svg']];
const EXTRA = [SVAVEL, LILA, JM, VAXT, LJUSGUL, KOPPAR, VIT].map(s => s.toLowerCase());
const LIB = [INK, SIGN, KOL, SYRE, KVAVE, VATE, VATSKA, GRA, GUL].map(x => x.toLowerCase());
const TILLATNA = new Set(LIB.concat(EXTRA, ['none']));
const attrs = a => Object.fromEntries([...a.matchAll(/([\w-]+)="([^"]*)"/g)].map(m => [m[1], m[2]]));
function element(s) {
  const ut = [], stack = [{}];
  for (const m of s.matchAll(/<(\/?)(\w+)([^>]*?)(\/?)>([^<]*)/g)) {
    const [, sl, tag, at, sj] = m;
    if (tag === 'g') { if (sl) stack.pop(); else { const A = attrs(at); if (/transform=/.test(at)) throw new Error('transform används inte'); stack.push(Object.assign({}, stack[stack.length - 1], A)); if (sj) stack.pop(); } continue; }
    if (sl || ['svg', 'title', 'tspan'].includes(tag)) continue;
    const A = attrs(at), arv = stack[stack.length - 1];
    if (A.transform) throw new Error('transform används inte');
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
      // bågar bara i cirkeldiagrammens sektorer: hela bågen ligger i cirkeln, vars kant kontrolleras med cirkel-elementet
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
  'np-vt13-8': ['A.', 'B.', 'C.', 'D.', 'E.', '= syreatom', '= kolatom', '= väteatom', '= svavelatom', '= kväveatom'],
  'np-vt17-12': ['Kolatom', 'Grafen'],
  'np-vt18-1': ['1', '2', '3'],
  'np-vt19-1a': ['Modeller av molekyler', 'A.', 'B.', 'C.', 'D.'],
  'np-vt19-1b': ['Modeller av molekyler', 'A.', 'B.', 'C.', 'D.'],
  'np-vt18-5': ['A.', 'Vattenånga och vätgas', 'B.', 'Koldioxid och vattenånga', 'C.', 'Koldioxid och syrgas', 'D.', 'Syrgas och vätgas'],
  'np-vt15-7': ['Aspekter', 'Användning av naturresurser', 'Transport', 'Påverkan på växthuseffekten', 'Påverkan på ekosystemet'],
  'np-vt16-6': ['Utsläpp av koldioxid och näringsämnen från pappersbruk', 'Koldioxid', 'Näringsämnen', 'Energi från solen', 'Alger odlas i genomskinliga rör.', 'Vegetabilisk olja utvinns ur algerna.', 'Rent vatten bildas.'],
  'np-vt15-6': ['Ämne', 'Kokpunkt (°C)', 'Molekylmodeller', 'Metanol', '65°C', 'Etanol', '79°C'],
  'np-vt17-14': ['Molekylmodeller:', 'Metanolmolekyl', 'Etanolmolekyl i tändvätska', 'Kolvätemolekyl i fotogen', 'Atommodeller:', '= Syreatom', '= Väteatom', '= Kolatom'],
  'np-vt19-15': ['Vitkål', 'Mjölksyrabakterie'],
  'np-vt14-10a': ['20%', '40%', '40%', 'Protein:', 'Kött', 'Bönor', 'Fisk', 'Kolhydrater:', 'Ris', 'Potatis', 'Fett:', 'Rapsolja', 'Smör'],
  'np-vt14-10b': ['0', '10', '20', '30', '40', '50', '60', '70', 'Lax', 'Mjölk (3% fetthalt)', 'Rapsolja', 'Enkelomättat fett', 'Fleromättat fett', 'Mättat fett', 'Övrigt fett'],
  'np-vt19-14': ['Kostråd 1', 'Kostråd 2', '25 %', '10 %', '65 %', '50 %', '25 %', '25 %', 'kolhydrater', 'fett', 'protein'] };
// all text i bilden ska finnas i listan (inga ord som provet inte har)
const ALLA = {};
for (const [S, f] of FILER) {
  const s = S.las(f), namn = f.replace('.svg', ''), vb = s.match(/viewBox="0 0 ([\d.]+) ([\d.]+)" width="([\d.]+)" height="([\d.]+)"/);
  const els = element(s), tx = texter(s); let ti = 0; els.filter(e => e.tag === 'text').forEach(e => { e.fulltext = tx[ti++]; });
  ALLA[namn] = { s, els, tx };
  kolla(`${namn} mått`, vb && +vb[1] === W && +vb[2] <= MAXHOJD && vb[3] === vb[1] && vb[4] === vb[2], vb ? `${vb[1]} × ${vb[2]}` : 'viewBox saknas');
  kolla(`${namn} titel`, /<title id="t">[^<]{10,}<\/title>/.test(s), (s.match(/<title id="t">([^<]*)</) || [])[1]);
  const fs = [...s.matchAll(/font-size="([^"]+)"/g)].map(m => m[1]), tal = fs.map(Number);
  kolla(`${namn} minsta text`, fs.length && tal.every(v => !isNaN(v)) && Math.min(...tal) >= MINTEXT, `${Math.min(...tal)} enheter (${r2(Math.min(...tal) * 477 / 440)} px på målskärmen)`);
  const farger = [...s.matchAll(/(?:fill|stroke)="([^"]+)"/g)].map(m => m[1].toLowerCase()), utanfor = [...new Set(farger.filter(c => !TILLATNA.has(c)))];
  const extra = [...new Set(farger.filter(c => EXTRA.includes(c) && !LIB.includes(c)))];
  kolla(`${namn} palett`, !utanfor.length, utanfor.length ? `utanför: ${utanfor.join(', ')}` : `${new Set(farger).size} färger${extra.length ? `, utöver lib: ${extra.join(', ')}` : ', alla i lib-svg-bokstav.js'}`);
  kolla(`${namn} platt och transparent`, !/<(linearGradient|radialGradient|filter|pattern|clipPath|mask|animate\w*|set)\b|opacity=/.test(s) && !/<rect[^>]*width="440"/.test(s), 'inga gradienter, filter, mönster, urklipp, animering, genomskinlighet eller bakgrundsyta');
  const H = +vb[2], ute = els.map(e => [e, grans(e)]).filter(([, g]) => g && (g[0] < 0 || g[1] < 0 || g[2] > W || g[3] > H));
  kolla(`${namn} inom viewBox`, !ute.length, ute.length ? ute.slice(0, 3).map(([e, g]) => `${e.tag} ${g.map(r2).join(',')} ${e.fulltext || ''}`).join('; ') : `alla ${els.length} element inom 0–${W} × 0–${H} (text uppskattad)`);
  const kulor = els.filter(e => e.tag === 'circle' && e.enhet && e.ruta).map(e => ({ x: +e.A.cx, y: +e.A.cy, r: +e.A.r, enhet: e.enhet, ruta: e.ruta }));
  if (kulor.length) { let min = Infinity; const fel = [];
    for (let i = 0; i < kulor.length; i++) for (let j = i + 1; j < kulor.length; j++) { const a = kulor[i], b = kulor[j]; if (a.ruta !== b.ruta || a.enhet === b.enhet) continue;
      const d = Math.hypot(a.x - b.x, a.y - b.y) - a.r - b.r; min = Math.min(min, d); if (d < 0.5) fel.push(`${a.ruta} ${a.enhet}/${b.enhet} (${r2(d)})`); }
    kolla(`${namn} ingen överlappning`, !fel.length, fel.length ? fel.slice(0, 4).join('; ') : `${kulor.length} kulor, minsta mellanrum mellan olika partiklar ${r2(min)}`); }
  const hel = tx.join(' ').replace(/\s+/g, ' '), saknas = ETIKETTER[namn].filter(t => !hel.includes(t));
  kolla(`${namn} etiketter`, !saknas.length, saknas.length ? `saknas: ${saknas.join(' | ')}` : `alla ${ETIKETTER[namn].length} finns: ${ETIKETTER[namn].join(' · ')}`);
  // ingen text utöver provets: varje textrad ska vara en del av någon etikett
  const fria = tx.filter(t => !ETIKETTER[namn].some(e => e.includes(t.trim())));
  kolla(`${namn} ingen egen text`, !fria.length, fria.length ? `text som inte står i provet: ${fria.join(' | ')}` : `${tx.length} textrader, alla ur provet`);
}

// partikelbilderna: molekylerna per ruta, och ingen atom under bokstaven
const molPerRuta = (els, id) => { const enh = {}; els.filter(e => e.ruta === id && e.A['data-atom']).forEach(e => { (enh[e.enhet] = enh[e.enhet] || []).push(e.A['data-atom']); });
  const t = {}; Object.values(enh).forEach(a => { const k = formel(a); t[k] = (t[k] || 0) + 1; }); return t; };
const lika = (f, g) => Object.keys(f).length === Object.keys(g).length && Object.entries(f).every(([k, v]) => g[k] === v);
const visa = m => Object.entries(m).map(([k, v]) => `${v} × ${k}`).join(' + ') || 'tom';
for (const [namn, FORV] of [['np-vt19-1a', { A: { C3H8: 2, C4H10: 1 }, B: { CO2: 5, H2: 4 }, C: { O2: 4, H2: 4 }, D: { CO: 3, C: 3, H2: 4 } }],
  ['np-vt19-1b', { A: { CO2: 2, O2: 4 }, B: { CO2: 3, H2O: 4 }, C: { H2O: 3, O2: 3, H2: 3 }, D: { CO2: 3, H2: 4 } }],
  ['np-vt18-5', { A: { H2O: 3, H2: 3 }, B: { H2O: 3, CO2: 3 }, C: { CO2: 3, O2: 3 }, D: { O2: 3, H2: 3 } }]]) {
  const { els, tx } = ALLA[namn];
  for (const [id, f] of Object.entries(FORV)) { const g = molPerRuta(els, id); kolla(`${namn} ${id}`, lika(f, g), `${visa(g)} (provet: ${visa(f)})`); }
  // varje kula inne i sin ruta, och inte under bokstaven (vt19)
  const ramar = Object.fromEntries(els.filter(e => e.A['data-ram']).map(e => [e.A['data-ram'], grans(e)]));
  const utanfor = els.filter(e => e.tag === 'circle' && e.ruta).filter(e => { const g = grans(e), r = ramar[e.ruta]; return g[0] < r[0] + 1 || g[1] < r[1] + 1 || g[2] > r[2] - 1 || g[3] > r[3] - 1; });
  const bokst = namn === 'np-vt18-5' ? [] : els.filter(e => e.tag === 'circle' && e.ruta).filter(e => { const g = grans(e), r = ramar[e.ruta]; return g[0] < r[0] + 26 && g[1] < r[1] + 22; });
  kolla(`${namn} kulorna i rutorna`, !utanfor.length && !bokst.length, utanfor.length ? `${utanfor.length} kulor utanför sin ruta` : bokst.length ? `${bokst.length} kulor under bokstaven i ${[...new Set(bokst.map(e => e.ruta))].join(', ')}` : 'alla kulor inne i sin ruta och fria från bokstaven');
  kolla(`${namn} inga ämnesnamn`, tx.every(t => /^(Modeller av molekyler|[A-D]\.)$/.test(t) || (namn === 'np-vt18-5' && Object.values(NP18_5.text).flat().includes(t))), tx.join(', '));
}
// kul-och-pinne: sammansättning och valens
function molekylerI(s) {
  const ut = {};
  for (const g of s.matchAll(/<g data-molekyl="(\w+)"[^>]*>([\s\S]*?)<\/g>/g)) {
    const at = [...g[2].matchAll(/data-atom="(\w+)" data-i="(\d+)"/g)].map(m => m[1]), bind = [...g[2].matchAll(/data-bind="(\d+)-(\d+)-(\d)"/g)].map(m => [+m[1], +m[2], +m[3]]);
    const par = new Map(); bind.forEach(([i, j, n]) => par.set(`${i}-${j}`, n));
    const tal = at.map(() => 0); for (const [k, n] of par) { const [i, j] = k.split('-').map(Number); tal[i] += n; tal[j] += n; }
    const V = { C: 4, H: 1, O: 2, N: 3, S: 6 }, fel = at.map((t, i) => tal[i] === V[t] ? null : `${t}${i}:${tal[i]}`).filter(Boolean);
    ut[g[1]] = { f: formel(at), fel };
  }
  return ut;
}
const visaMol = x => `${x.f}${x.fel.length ? ' valensfel ' + x.fel.slice(0, 4).join(' ') : ', rätt antal bindningar'}`;
{ const m = molekylerI(ALLA['np-vt13-8'].s);
  for (const [id, f] of Object.entries({ A: 'CH4O', B: 'H3N', C: 'H2O4S', D: 'H2O', E: 'CO2' })) kolla(`np-vt13-8 ${id}`, m[id] && m[id].f === f && !m[id].fel.length, m[id] ? visaMol(m[id]) + (/[CE]/.test(id) ? ' (dubbelpinnar till syret utan väte; provet ritar alla pinnar enkla)' : '') : 'saknas');
  kolla('np-vt13-8 teckenförklaringen', ['O', 'C', 'H', 'S', 'N'].every(t => ALLA['np-vt13-8'].s.includes(`data-forklaring="${t}"`)), 'syre, kol, väte, svavel och kväve, i provets ordning'); }
{ const m = molekylerI(ALLA['np-vt15-6'].s);
  kolla('np-vt15-6 metanol', m.metanol && m.metanol.f === 'CH4O' && !m.metanol.fel.length, visaMol(m.metanol) + ' (H–O–CH₃)');
  kolla('np-vt15-6 etanol', m.etanol && m.etanol.f === 'C2H6O' && !m.etanol.fel.length, visaMol(m.etanol) + ' (H–O–CH₂–CH₃)'); }
{ const m = molekylerI(ALLA['np-vt17-14'].s);
  kolla('np-vt17-14 metanol', m.metanol && m.metanol.f === 'CH4O' && !m.metanol.fel.length, visaMol(m.metanol));
  kolla('np-vt17-14 etanol', m.etanol && m.etanol.f === 'C2H6O' && !m.etanol.fel.length, visaMol(m.etanol));
  kolla('np-vt17-14 kolvätet', m.kolvate && m.kolvate.f === 'C14H30' && !m.kolvate.fel.length, visaMol(m.kolvate) + ' (rak kedja, inget syre)'); }
// vt17-12: nätet, varje inre atom med tre grannar
{ const { els, s } = ALLA['np-vt17-12'], at = els.filter(e => e.ruta === 'nat').map(e => [+e.A.cx, +e.A.cy]), kanter = els.filter(e => e.A['data-del'] === 'kant').map(e => [[+e.A.x1, +e.A.y1], [+e.A.x2, +e.A.y2]]);
  const grad = at.map(p => kanter.filter(k => k.some(q => Math.hypot(q[0] - p[0], q[1] - p[1]) < 0.05)).length);
  kolla('np-vt17-12 nätet', at.length >= 60 && grad.every(g => g >= 2 && g <= 3) && grad.filter(g => g === 3).length > at.length / 2 && /data-forstorad="1"/.test(s), `${at.length} kolatomer, ${kanter.length} kanter, ${grad.filter(g => g === 3).length} atomer med tre grannar; förstoringen med en kolatom`); }
// vt18-1: pilarnas riktning
{ const { s } = ALLA['np-vt18-1'], p = [...s.matchAll(/data-pil="(\d)" data-fran="(\w+)" data-till="(\w+)" data-svans="([\d.]+)" data-spets="([\d.]+)"/g)].map(m => ({ nr: m[1], fran: m[2], till: m[3], svans: +m[4], spets: +m[5] }));
  const ok = p.length === 3 && p.every(x => (x.fran === 'planta') === (x.spets < x.svans)) && p.map(x => x.fran).join() === 'planta,planta,manniska';
  kolla('np-vt18-1 pilarna', ok && /data-symbol="manniska"/.test(s) && /data-symbol="planta"/.test(s), p.map(x => `${x.nr}: ${x.fran} → ${x.till}`).join(', ') + ' (människan till vänster, plantan till höger)'); }
// vt15-7: fyra pilar och fyra rutor
{ const { s } = ALLA['np-vt15-7']; kolla('np-vt15-7 schemat', (s.match(/data-pil="\d"/g) || []).length === 4 && (s.match(/data-ruta-schema="\d"/g) || []).length === 4, 'rutan Aspekter, fyra pilar nedåt och fyra rutor'); }
// vt16-6: tre fält och två pilar åt höger, pilen från solen nedåt
{ const { s } = ALLA['np-vt16-6']; kolla('np-vt16-6 schemat', ['utslapp', 'solen', 'alger', 'produkter'].every(f => s.includes(`data-falt="${f}"`)) && /data-pil="1"/.test(s) && /data-pil="2"/.test(s) && /data-pil="ner"/.test(s) && /data-del="e-kolv"/.test(s) && /data-del="bagare"/.test(s), 'tre fält (mitten i två delar), två pilar åt höger, pilen från solen ner till röret, E-kolven och bägaren'); }
// vt19-15: sju prickar i förstoringen
{ const { els } = ALLA['np-vt19-15'], b = els.filter(e => e.A['data-bakterie']), lupp = els.find(e => e.A['data-del'] === 'lupp');
  const inne = b.every(e => Math.hypot(+e.A.cx - +lupp.A.cx, +e.A.cy - +lupp.A.cy) < +lupp.A.r - 3);
  kolla('np-vt19-15 bakterierna', b.length === 7 && inne, `${b.length} prickar, alla inne i förstoringen`); }
// cirkeldiagrammen: vinklarna = andelarna
for (const namn of ['np-vt14-10a', 'np-vt19-14']) {
  const { els } = ALLA[namn], sek = els.filter(e => e.A['data-sektor']);
  const grupper = {}; sek.forEach(e => { const k = (e.arv['data-diagram'] || '1') + ':' + e.A['data-sektor']; grupper[k] = grupper[k] || { andel: +e.A['data-andel'], grader: 0 }; grupper[k].grader += +e.A['data-till'] - +e.A['data-fran']; });
  const fel = Object.entries(grupper).filter(([, g]) => Math.abs(g.grader - g.andel * 3.6) > 0.01);
  const summa = {}; Object.entries(grupper).forEach(([k, g]) => { const d = k.split(':')[0]; summa[d] = (summa[d] || 0) + g.andel; });
  kolla(`${namn} sektorerna`, !fel.length && Object.values(summa).every(v => v === 100), Object.entries(grupper).map(([k, g]) => `${k} ${g.andel} % = ${r2(g.grader)}°`).join(', '));
}
{ const { s } = ALLA['np-vt19-14'], streck = (s.match(/data-del="streck"/g) || []).length;
  kolla('np-vt19-14 rutmönstret', streck > 40 && !/<pattern|clipPath/.test(s), `fettet korsstreckat med ${streck} streck, klippta mot sektorerna i skriptet`); }
// vt14-10b: staplarna i avläsningens längd
{ const { els } = ALLA['np-vt14-10b'], st = els.filter(e => e.A['data-stapel']);
  const fel = st.filter(e => Math.abs(+e.A.width + 1 - +e.A['data-varde'] * NP14_10B.K) > 0.02);
  kolla('np-vt14-10b staplarna', st.length === 12 && !fel.length, st.map(e => `${e.A['data-stapel']}[${e.A['data-slag']}] ${e.A['data-varde']}`).join(' · ') + ' (avläst, inga tal i bilden)'); }

let rott = 0;
for (const k of kontroll) { if (!k.ok) rott++; console.log(`${k.ok ? 'GRÖNT' : 'RÖTT '}  ${k.namn}: ${k.info}`); }
console.log(`\n${kontroll.length - rott} av ${kontroll.length} gröna. ${S1.antal + S2.antal} bilder skrivna.`);
if (rott) process.exit(1);
