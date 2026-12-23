// bilder-svg-vetenskapligt-arbete.js – SVG-bilderna till kapitlet Vetenskapligt arbete (arbetsordern
// Vetenskapligt-arbete-kapitel, 2026-12-23): 37 figurer efter bildmarkörerna i textkällorna (doc/leveranser/vetenskapligt-arbete/).
// Kör: node verktyg/bilder-svg-vetenskapligt-arbete.js
//
//   v1 Vad är naturvetenskap?          a1 tjära i en grop · a2 van Helmonts pil · a3 tre atommodeller · a4 flogiston och syre (F)
//                                      b1 två laboratorier · b2 kännetecken · b3 slagrutan och rören · b4 slumpens stapeldiagram (F)
//   v2 Planera och förbättra           a1 två glas och två tabletter · a2 hypotesens två delar · a3 partiklar i kallt och varmt vatten ·
//                                      a4 hel och krossad tablett (F) · b1 variablerna · b2 bägare och mätglas · b3 de nio faropiktogrammen ·
//                                      b4 kontrollprov (F) · b5 mätserie på våg (F) · c1 stapeldiagram · c2 resultat och tolkning ·
//                                      c3 försöket och förklaringen · c4 linjediagram (F) · d1 tre felkällor · d2 kedjan · d3 två grupper ·
//                                      d4 systematiskt fel och slumpfel (F)
//   v3 Granska och argumentera         a1 den påhittade webbsidan · a2 kundomdöme och undersökning · a3 fem perspektiv · a4 AI-texten (F)
//                                      b1 påstående för och emot · b2 tre sorters argument · b3 osakligt och sakligt · b4 tre tankefel (F)
//                                      c1 faktabladet sorterat · c2 textens fyra delar · c3 motargument och bemötande · c4 tre perspektiv (F)
//
// Ordern: punktfigurer byggs med bokens komponent för sådana modeller (Materia m6-a2, labbrapportens delar: en grön punkt,
// namnet i fetstil och en kort rad), utan pilar och dekorativa ikoner. Diagrammen (v1-b4, v2-c1, v2-c4) i bokens diagramstil
// (Materia m2-d2: axlarna i #2d4a35, axelns rubrik överst till vänster, staplar i signaturfärgen), lodräta axeln från noll.
// Partiklarna i v2-a3 som i Materia (vattenmolekylen vinklad, syre rött och väte ljust, som m6-b3 och m8). Faropiktogrammen
// i v2-b3 är de officiella GHS-symbolerna (verktyg/ghs-piktogram/, se KALLOR.md där), oförändrade.
// Laboratorieutrustningen (bägare, provrör, termometer, låga) ritas som i Materia 6 och 8; landskapets jord, gräs och träd
// som i Hållbar utveckling (lib-kretslopp.js). Färger utanför paletten (rapporteras): jodlösning #b5762a och blåsvart
// #1e2433 (v2-b4), tjära (KOL), krukan i Materias kopparton #C88033 (v1-a2), webbsidans knapp i signaturfärgen.
//
// Mått: 440 enheter breda som Materia. textKrav (LEVERANSGUIDE-KEMI-TILLAGG §4) höjer för liten text och beskär sist;
// kontrollen räknar ur de skrivna filerna (antal figurer per delkapitel, ingen text utanför bilden, data-attributen).
'use strict';
const fs = require('fs'), path = require('path');
const B = require('./lib-svg-bokstav.js');
const { INK, SIGN, KOL, SYRE, KVAVE, VATE, VATSKA, GRA, GUL, r2, txt, linje, cirkel, rekt, pil } = B;
const AM = require('./atommodeller.js');
const K = require('./lib-kretslopp.js');
const ROT = path.join(__dirname, '..');
const MAPP = { v1: 'vad-ar-naturvetenskap', v2: 'planera-och-forbattra', v3: 'granska-och-argumentera' };
const UT = dk => path.join(ROT, 'kapitel', 'vetenskapligt-arbete', 'delkapitel', MAPP[dk], 'img');
const SKR = Object.fromEntries(Object.keys(MAPP).map(dk => [dk, B.skrivare(UT(dk))]));
const W = 440;
const skriv = (id, HH, titel, ut) => { const dk = id.slice(0, 2); SKR[dk].skriv(`${id}.svg`, W, HH, titel, ut); };
const rad = g => g * Math.PI / 180;
const KOPPAR = '#C88033', JOD = '#b5762a', BLASVART = '#1e2433', VED = '#b08a5c', VIT = '#ffffff';

// ---------- text med breddkontroll ----------
// Georgias bredd uppskattad i överkant: 0,5 em per tecken (fetstil 0,56). Kontrollen sist: ingen text utanför bilden.
const BREDD = [];
const bredd = (t, fs, fet) => String(t).replace(/<[^>]+>/g, '').length * fs * (fet ? 0.56 : 0.5);
function T(id, x, y, t, fs = 14, o = {}) {
  const ank = o.ank || 'start', w = bredd(t, fs, o.fet), x0 = ank === 'start' ? x : ank === 'end' ? x - w : x - w / 2;
  BREDD.push({ id, t, x0, x1: x0 + w });
  return txt(x, y, t, `font-size="${fs}" text-anchor="${ank}"${o.fet ? ' font-weight="bold"' : ''}${o.fill ? ` fill="${o.fill}"` : ''} ${o.extra || ''}`);
}
const flera = (id, x, y, rader, fs, lh, o = {}) => rader.map((t, i) => T(id, x, y + i * lh, t, fs, o)).join('');

// ---------- punktfigur (Materia m6-a2) ----------
// rader: [{ namn, text: [rader] }]. kol: textens x på samma rad som namnet (som m6-a2, x 152); utan kol står texten under
// namnet (för långa namn). Punkten #5a9668 med kontur, namnet fetstil 15, texten 14. Ger { ut, y } (y: nästa lediga rad).
function punktfigur(id, rader, o = {}) {
  const LH = 18, MELLAN = o.mellan || 12, X = o.x || 24;
  let y = o.y0 || 22, ut = '';
  rader.forEach((r, i) => {
    ut += `  <g data-punktrad="${i + 1}">\n` + cirkel(X - 12, y - 5, 4, SIGN, INK, 0.8, `data-punkt="${i + 1}"`);
    if (r.namn) ut += T(id, X, y, r.namn, 15, { fet: true, extra: `data-namn="${r.namn}"` });
    const tx = o.kol || X, ty = o.kol || !r.namn ? y : y + LH;
    ut += flera(id, tx, ty, r.text || [], 14, LH) + '  </g>\n';
    y = Math.max(y, ty + ((r.text || []).length - 1) * LH) + LH + MELLAN;
  });
  return { ut, y };
}
// rubrik över en grupp punkter (fetstil 15, utan punkt)
const rubrik = (id, x, y, t, o = {}) => T(id, x, y, t, 15, Object.assign({ fet: true, extra: 'data-rubrik="1"' }, o));
// stegetikett som i Materia (steg6): numret i signaturfärg, fetstil
const steg = (id, x, y, nr, t) => { BREDD.push({ id, t: nr + ' ' + t, x0: x, x1: x + bredd(nr + ' ' + t, 14) }); return txt(x, y, `<tspan font-weight="bold" fill="${SIGN}">${nr}</tspan> ${t}`, `font-size="14" text-anchor="start" data-steg="${nr}"`); };
const ledare = (x1, y1, x2, y2) => linje(x1, y1, x2, y2, INK, 0.9, 'data-ledare="1"');

// ---------- utrustning (som Materia 6 och 8) ----------
const flamma = (x, yb, h, tag = '') => `  <path d="M${r2(x)} ${r2(yb)}C${r2(x - h * 0.42)} ${r2(yb)} ${r2(x - h * 0.4)} ${r2(yb - h * 0.55)} ${r2(x)} ${r2(yb - h)}C${r2(x + h * 0.4)} ${r2(yb - h * 0.55)} ${r2(x + h * 0.42)} ${r2(yb)} ${r2(x)} ${r2(yb)}Z" fill="${GUL}" stroke="${INK}" stroke-width="1.1" data-flamma="1" ${tag}/>\n`;
// bägare utan pip (Materia bagare9): vätskan från nivån ny till botten
function bagare(cx, top, bot, w, ny, fyll = VATSKA, tag = '') {
  const x1 = cx - w / 2, x2 = cx + w / 2;
  let ut = '';
  if (ny != null) ut += `  <path d="M${r2(x1 + 1)} ${r2(ny)}V${r2(bot - 6)}Q${r2(x1 + 1)} ${r2(bot - 1)} ${r2(x1 + 6)} ${r2(bot - 1)}H${r2(x2 - 6)}Q${r2(x2 - 1)} ${r2(bot - 1)} ${r2(x2 - 1)} ${r2(bot - 6)}V${r2(ny)}Z" fill="${fyll}" data-del="vatska"/>\n`;
  return ut + `  <path d="M${r2(x1)} ${r2(top)}V${r2(bot - 6)}Q${r2(x1)} ${r2(bot)} ${r2(x1 + 6)} ${r2(bot)}H${r2(x2 - 6)}Q${r2(x2)} ${r2(bot)} ${r2(x2)} ${r2(bot - 6)}V${r2(top)}" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" data-del="bagare" ${tag}/>\n`;
}
// dricksglas: lite smalare i botten än upptill
function glas(cx, top, bot, w, ny, fyll = VATSKA, tag = '') {
  const wb = w * 0.82, x = (y, s) => cx + s * (wb / 2 + (w - wb) / 2 * (bot - y) / (bot - top));
  let ut = '';
  if (ny != null) ut += `  <path d="M${r2(x(ny, -1) + 1)} ${r2(ny)}L${r2(x(bot, -1) + 1)} ${r2(bot - 1)}H${r2(x(bot, 1) - 1)}L${r2(x(ny, 1) - 1)} ${r2(ny)}Z" fill="${fyll}" data-del="vatska"/>\n`;
  return ut + `  <path d="M${r2(x(top, -1))} ${r2(top)}L${r2(x(bot, -1))} ${r2(bot)}H${r2(x(bot, 1))}L${r2(x(top, 1))} ${r2(top)}" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" data-del="glas" ${tag}/>\n`;
}
// provrör (Materia provror11): rakt rör med rund botten och kant; vätskan från ny
function provror(cx, top, bot, r, ny, fyll, tag = '') {
  let ut = '';
  if (ny != null) ut += `  <path d="M${r2(cx - r + 1)} ${r2(ny)}V${r2(bot - r)}A${r - 1} ${r - 1} 0 0 0 ${r2(cx + r - 1)} ${r2(bot - r)}V${r2(ny)}Z" fill="${fyll}" data-del="vatska"/>\n`;
  return ut + `  <path d="M${r2(cx - r)} ${r2(top)}V${r2(bot - r)}A${r} ${r} 0 0 0 ${r2(cx + r)} ${r2(bot - r)}V${r2(top)}" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" data-utrustning="provror" ${tag}/>\n` +
    `  <path d="M${r2(cx - r - 3)} ${r2(top - 2)}H${r2(cx - r + 3)}M${r2(cx + r - 3)} ${r2(top - 2)}H${r2(cx + r + 3)}" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>\n`;
}
// tunn termometer (Materia termometer11): röret vitt, kulan röd
const termometer = (x, top, bot) => rekt(x - 3, top, 6, bot - top, VATE, `rx="3" stroke="${INK}" stroke-width="1.2" data-del="termometer"`) + cirkel(x, bot + 3, 5, SYRE, INK, 1.2, 'data-del="termometerkula"');
// brustablett sedd snett från sidan: en låg cylinder
const tablett = (cx, y, rx = 16, ry = 5, h = 6, tag = '') => `  <path d="M${r2(cx - rx)} ${r2(y)}V${r2(y + h)}A${rx} ${ry} 0 0 0 ${r2(cx + rx)} ${r2(y + h)}V${r2(y)}" fill="${VATE}" stroke="${INK}" stroke-width="1.2" data-tablett="1" ${tag}/>\n` +
  `  <ellipse cx="${r2(cx)}" cy="${r2(y)}" rx="${rx}" ry="${ry}" fill="${VATE}" stroke="${INK}" stroke-width="1.2"/>\n`;
const bubbla = (x, y, r) => cirkel(x, y, r, VATE, INK, 0.9, 'data-bubbla="1"');
// ånga som i Materia 8 (anga11): en vågig linje
const anga = (x, y1, y2) => { let d = ''; for (let i = 0; i <= 24; i++) { const y = y1 + (y2 - y1) * i / 24; d += `${i ? 'L' : 'M'}${r2(x + 3 * Math.sin(i / 24 * 2 * Math.PI * 1.5))} ${r2(y)}`; }
  return `  <path d="${d}" fill="none" stroke="${INK}" stroke-width="1.3" stroke-linecap="round" data-anga="1"/>\n`; };
// gul markering med mörk kontur (KOMPONENTER 9.4/9.5): först konturen, sedan det gula ovanpå
const gulKant = (d, tag = '') => `  <path d="${d}" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round" ${tag}/>\n  <path d="${d}" fill="none" stroke="${GUL}" stroke-width="3" stroke-linejoin="round" data-yta="1" ${tag}/>\n`;
// våg med display
const vag = (cx, y, w, visning) => rekt(cx - w / 2, y, w, 26, GRA, `rx="4" stroke="${INK}" stroke-width="1.4" data-del="vag"`) +
  rekt(cx - 34, y + 5, 68, 17, VATE, `rx="2" stroke="${INK}" stroke-width="1" data-del="display"`) + T('vag', cx, y + 19, visning, 14, { ank: 'middle', extra: `data-visning="${visning}"` });
// en enkel person bakom en bänk (huvud och axlar, labbrock), eller stående (ben)
function person(cx, yAxel, o = {}) {
  let ut = `  <g data-person="1">\n`;
  if (o.ben) ut += `  <path d="M${cx - 9} ${yAxel + 54}L${cx - 11} ${yAxel + 96}M${cx + 9} ${yAxel + 54}L${cx + 11} ${yAxel + 96}" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>\n`;
  ut += `  <path d="M${cx - 22} ${yAxel + 60}V${yAxel + 14}Q${cx - 22} ${yAxel} ${cx - 8} ${yAxel}H${cx + 8}Q${cx + 22} ${yAxel} ${cx + 22} ${yAxel + 14}V${yAxel + 60}Z" fill="${VATE}" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/>\n`;
  ut += cirkel(cx, yAxel - 15, 13, K.F.jord[2], INK, 1.5, 'data-huvud="1"');
  return ut + '  </g>\n';
}

// ---------- partiklar (Materia: vattenmolekylen vinklad, O–H 10,5, 104,5°) ----------
const RADIE = { O: 8.5, H: 5.5 };
const vatten = (x, y, v) => [[x + 10.5 * Math.cos(rad(v - 52.25)), y + 10.5 * Math.sin(rad(v - 52.25))], [x + 10.5 * Math.cos(rad(v + 52.25)), y + 10.5 * Math.sin(rad(v + 52.25))]]
  .map(([hx, hy]) => cirkel(hx, hy, RADIE.H, VATE, INK, 1.2, 'data-atom="H"')).join('') + cirkel(x, y, RADIE.O, SYRE, INK, 1.2, 'data-atom="O"');
// fast slump (samma bild vid varje körning)
function slump(fro) { let a = fro >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// =====================================================================================================================
// v1 Vad är naturvetenskap?
// =====================================================================================================================

// ---------- v1-a1 Tjära framställs i en grop (förlopp, 1–3) ----------
// Marken i genomskärning: en trattformad grop full av ved under ett lager jord och torv, en liten låga i toppen;
// tjäran rinner ner genom gropens botten i ett rör till ett kärl i en grop under. Stegen till höger med ledare.
{
  const id = 'v1-a1', GY = 92, CX = 132, HW = 104, BOT = 196, SX = 268;
  let ut = rekt(0, GY, SX - 10, 160, K.F.jord[2], 'data-del="mark"') + linje(0, GY, SX - 10, GY, K.F.gras, 3, 'data-del="markyta"');
  // gropen och veden: trattens insida fylld med ved, kluvna vedträn som lutar in mot mitten
  ut += `  <path d="M${CX - HW} ${GY}L${CX - 8} ${BOT}H${CX + 8}L${CX + HW} ${GY}Z" fill="${VED}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round" data-del="grop"/>\n`;
  for (let y = GY + 12; y < BOT - 10; y += 13) { const hw = 8 + (HW - 8) * (BOT - y) / (BOT - GY);
    for (const s of [-1, 1]) ut += linje(CX + s * (hw - 6), y, CX + s * 10, y + 9, K.F.stam, 1.3, 'data-ved="1"'); }
  // täckningen: jord och torv i en låg kulle, gräset överst, en liten låga i toppen
  ut += `  <path d="M${CX - HW - 12} ${GY}Q${CX - 60} ${GY - 44} ${CX} ${GY - 44}Q${CX + 60} ${GY - 44} ${CX + HW + 12} ${GY}Z" fill="${K.F.jord[1]}" stroke="${INK}" stroke-width="1.4" data-del="tacke"/>\n`;
  ut += `  <path d="M${CX - HW - 6} ${GY - 4}Q${CX - 60} ${GY - 46} ${CX} ${GY - 46}Q${CX + 60} ${GY - 46} ${CX + HW + 6} ${GY - 4}" fill="none" stroke="${K.F.gras}" stroke-width="3" data-del="torv"/>\n`;
  ut += flamma(CX, GY - 46, 22);
  // röret och kärlet: tjäran (KOL) rinner ner i ett kärl i en grop under tratten
  ut += rekt(CX - 34, BOT + 14, 68, 46, VATE, `stroke="${INK}" stroke-width="1.2" data-del="kammare"`);
  ut += rekt(CX - 4, BOT - 2, 8, 22, GRA, `stroke="${INK}" stroke-width="1.2" data-del="ror"`);
  ut += `  <path d="M${CX - 22} ${BOT + 28}V${BOT + 52}Q${CX - 22} ${BOT + 58} ${CX - 16} ${BOT + 58}H${CX + 16}Q${CX + 22} ${BOT + 58} ${CX + 22} ${BOT + 52}V${BOT + 28}" fill="${KOPPAR}" stroke="${INK}" stroke-width="1.5" data-del="kar"/>\n`;
  ut += rekt(CX - 20, BOT + 44, 40, 12, KOL, 'data-del="tjara"');
  for (const y of [BOT + 26, BOT + 36]) ut += `  <path d="M${CX} ${y - 4}Q${CX + 3.5} ${y + 1} ${CX} ${y + 3}Q${CX - 3.5} ${y + 1} ${CX} ${y - 4}Z" fill="${KOL}" data-droppe="1"/>\n`;
  // stegen
  ut += steg(id, SX, 40, 1, 'trä hettas upp') + T(id, SX + 14, 57, 'under jord och torv') + ledare(SX - 4, 48, CX + 76, 66);
  ut += steg(id, SX, 140, 2, 'tjäran rinner ner') + T(id, SX + 14, 157, 'mot gropens botten') + ledare(SX - 4, 146, CX + 12, 182);
  ut += steg(id, SX, 222, 3, 'tjäran samlas') + T(id, SX + 14, 239, 'i ett kärl') + ledare(SX - 4, 228, CX + 24, 244);
  skriv(id, 262, 'Marken i genomskärning med en trattformad grop full av ved under ett lager jord och torv. Tjäran rinner ner genom gropens botten till ett kärl.', ut);
}

// ---------- v1-a2 Van Helmonts pil före och efter fem år (jämförelse) ----------
// Samma kruka två gånger: en liten planta vid början och ett stort träd efter fem år; massorna under.
{
  const id = 'v1-a2', X = [110, 330], TOP = 176, BOTK = 234;
  let ut = T(id, X[0], 18, 'försökets början', 15, { fet: true, ank: 'middle' }) + T(id, X[1], 18, 'efter fem år', 15, { fet: true, ank: 'middle' });
  ut += linje(220, 8, 220, 300, INK, 1, 'data-del="delare"');
  X.forEach((cx, i) => {
    ut += `  <g data-kruka="${i + 1}">\n` + `  <path d="M${cx - 56} ${TOP}L${cx - 42} ${BOTK}H${cx + 42}L${cx + 56} ${TOP}Z" fill="${KOPPAR}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round" data-del="kruka"/>\n`;
    ut += rekt(cx - 52, TOP - 2, 104, 12, K.F.jord[0], `stroke="${INK}" stroke-width="1.2" data-del="jord"`);
    ut += (i ? K.lovtrad(cx, TOP - 2, 1.45) : K.planta(cx, TOP - 2, 0.9)) + '  </g>\n';
  });
  ut += flera(id, X[0], 258, ['plantans massa: 2 kg', 'jordens massa: 90 kg'], 14, 19, { ank: 'middle' });
  ut += flera(id, X[1], 258, ['trädets massa: 72 kg', 'jorden: 60 g mindre'], 14, 19, { ank: 'middle' });
  skriv(id, 290, 'Två krukor. Till vänster en liten pilplanta vid försökets början, med plantans massa 2 kilogram och jordens 90 kilogram. Till höger ett stort träd efter fem år, med trädets massa 72 kilogram och jorden 60 gram mindre.', ut);
}

// ---------- v1-a3 Tre atommodeller i den ordning de togs fram (struktur) ----------
// Raderna uppifrån: Dalton (massiv kula), Thomson (elektroner i en positiv massa), Bohr (kärna och skal, litium som m2-a1).
{
  const id = 'v1-a3', CX = 56, Y = [40, 116, 194], TX = 120;   // tätare rader: lägre figur, samma text (tunn sida 2026-12-23)
  let ut = '';
  ut += `  <g data-modell="dalton">\n` + cirkel(CX, Y[0], 32, GRA, INK, 1.6) + '  </g>\n';
  ut += `  <g data-modell="thomson">\n` + cirkel(CX, Y[1], 34, VATE, INK, 1.6);
  for (const [dx, dy] of [[-18, -8], [6, -24], [22, 6], [8, 24], [-22, 16], [2, 0]]) ut += `  <path d="M${CX + dx - 4} ${Y[1] + dy}H${CX + dx + 4}M${CX + dx} ${Y[1] + dy - 4}V${Y[1] + dy + 4}" stroke="${AM.F.proton}" stroke-width="2" stroke-linecap="round" data-plus="1"/>\n`;
  ut += AM.elektroner(0, 0, 0, 5, 6, 0, { lagen: [[CX - 6, Y[1] - 18], [CX + 19, Y[1] - 9], [CX - 19, Y[1] + 1], [CX + 11, Y[1] + 17], [CX - 9, Y[1] + 25]].map(([x, y]) => [x, y]) }) + '  </g>\n';
  ut += `  <g data-modell="bohr">\n` + AM.banor(CX, Y[2], [19, 36]).replace(/stroke-width="3"/g, 'stroke-width="1.8"') + AM.karna(CX, Y[2], 3, 4, 4.2) + AM.elektroner(CX, Y[2], 19, 2, 5.5, 180) + AM.elektroner(CX, Y[2], 36, 1, 5.5, -45) + '  </g>\n';
  [['Dalton, början av 1800-talet', 'en massiv kula utan inre delar'], ['Thomson, 1897', 'elektroner i en positiv massa'], ['Bohr, 1913', 'en kärna med elektroner i skal']]
    .forEach(([n, t], i) => { ut += T(id, TX, Y[i] - 4, n, 15, { fet: true, extra: `data-ordning="${i + 1}"` }) + T(id, TX, Y[i] + 15, t); });
  skriv(id, 240, 'Tre atommodeller under varandra. Daltons atom är en massiv grå kula. Thomsons atom är en kula med positiv laddning och blå elektroner utspridda i den. Bohrs atom har en liten kärna med elektroner i två skal runt omkring.', ut);
}

// ---------- v1-a4 Flogiston och syre (Fördjupning, jämförelse) ----------
// Två rader: en metallbit som flogiston (gula prickar) lämnar, och en metallbit med syreatomer (röda) på ytan.
{
  const id = 'v1-a4', CX = 62, Y = [58, 168], TX = 130;
  const klump = (y, tag) => `  <polygon points="${[[0, -0.7], [0.2, -1], [0.5, -0.85], [0.78, -1], [1, -0.5], [0.95, 0.3], [0.8, 1], [0.5, 0.85], [0.22, 1], [0, 0.45]].map(([u, v]) => r2(CX - 34 + u * 68) + ',' + r2(y + v * 22)).join(' ')}" fill="${GRA}" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round" ${tag}/>\n`;
  let ut = `  <g data-forklaring="flogiston">\n` + klump(Y[0] + 10, 'data-metall="1"');
  for (const [dx, dy] of [[-20, -26], [4, -36], [22, -24], [-8, -48], [14, -54]]) ut += cirkel(CX + dx, Y[0] + dy, 4, GUL, INK, 0.9, 'data-flogiston="1"');
  ut += '  </g>\n' + `  <g data-forklaring="syre">\n` + klump(Y[1], 'data-metall="1"');
  for (const [dx, dy] of [[-30, -16], [-12, -26], [12, -24], [32, -10], [30, 14], [6, 22], [-20, 20], [-36, 6]]) ut += cirkel(CX + dx, Y[1] + dy, 7, SYRE, INK, 1, 'data-atom="O"');
  ut += '  </g>\n';
  ut += T(id, TX, Y[0] - 14, 'flogistonteorin', 15, { fet: true }) + flera(id, TX, Y[0] + 5, ['flogiston lämnar metallen', 'massan borde minska'], 14, 18);
  ut += T(id, TX, Y[1] - 14, 'förklaringen med syre', 15, { fet: true }) + flera(id, TX, Y[1] + 5, ['syre förenas med metallen', 'massan ökar'], 14, 18);
  skriv(id, 210, 'Två förklaringar under varandra. Överst lämnar gula prickar för flogiston en metallbit, och massan borde minska. Under sitter röda syreatomer på metallbitens yta, och massan ökar.', ut);
}

// ---------- v1-b1 Två laboratorier gör samma undersökning (jämförelse) ----------
{
  const id = 'v1-b1', X = [110, 330], BANK = 168;
  let ut = linje(220, 8, 220, 236, INK, 1, 'data-del="delare"');
  X.forEach((cx, i) => {
    ut += `  <g data-laboratorium="${i + 1}">\n` + T(id, cx, 18, `laboratorium ${i + 1}`, 15, { fet: true, ank: 'middle' });
    ut += person(cx + 50, 76) + rekt(cx - 96, BANK, 192, 10, K.F.jord[0], `stroke="${INK}" stroke-width="1.3" data-del="bank"`);
    ut += vag(cx - 22, BANK - 26, 96, i ? '12,3 g' : '12,4 g') + bagare(cx - 22, BANK - 84, BANK - 28, 50, BANK - 58);
    ut += '  </g>\n' + T(id, cx, 204, 'mätresultat:', 14, { ank: 'middle' }) + T(id, cx, 224, i ? '12,3 g' : '12,4 g', 15, { fet: true, ank: 'middle', extra: `data-resultat="${i + 1}"` });
  });
  skriv(id, 236, 'Två laboratorier bredvid varandra. I båda står en forskare vid en våg med en likadan bägare. Vågen visar 12,4 gram i det ena laboratoriet och 12,3 gram i det andra.', ut);
}

// ---------- v1-b2 Kännetecken på naturvetenskap och pseudovetenskap (jämförelse) ----------
{
  const id = 'v1-b2';
  let ut = rubrik(id, 4, 18, 'naturvetenskap');
  const a = punktfigur(id, ['går att pröva', 'bygger på undersökningar', 'upprepas och granskas', 'ändras efter nya belägg'].map(t => ({ text: [t] })), { y0: 44, mellan: 4 });
  ut += a.ut + rubrik(id, 4, a.y + 10, 'pseudovetenskap');
  const b = punktfigur(id, ['går inte att motsäga', 'bygger på enskilda berättelser', 'misslyckanden förklaras bort', 'kräver att man tror på det'].map(t => ({ text: [t] })), { y0: a.y + 36, mellan: 4 });
  ut += b.ut;
  skriv(id, b.y, 'Två listor under varandra. Naturvetenskap: går att pröva, bygger på undersökningar, upprepas och granskas, ändras efter nya belägg. Pseudovetenskap: går inte att motsäga, bygger på enskilda berättelser, misslyckanden förklaras bort, kräver att man tror på det.', ut);
}

// ---------- v1-b3 Slagrutan och de nedgrävda rören (struktur) ----------
// Tio rör i rad under marken, fem med vatten (ljusblå) och fem tomma; ovanför en person som håller en klyka.
const B3_ROR = [1, 0, 0, 1, 1, 0, 1, 0, 0, 1];
{
  const id = 'v1-b3', GY = 132, RY = 186;
  let ut = rekt(0, GY, W, 86, K.F.jord[2], 'data-del="mark"') + linje(0, GY, W, GY, K.F.gras, 3, 'data-del="markyta"');
  B3_ROR.forEach((v, i) => { ut += cirkel(40 + i * 40, RY, 12, v ? VATSKA : VATE, INK, 2.2, `data-ror="${v ? 'vatten' : 'tomt'}"`); });
  // personen med slagrutan: klykan hålls framför kroppen och pekar framåt
  const px = 120;
  ut += person(px, GY - 96, { ben: true });
  ut += `  <path d="M${px - 14} ${GY - 62}L${px + 34} ${GY - 50}M${px + 14} ${GY - 66}L${px + 34} ${GY - 50}L${px + 76} ${GY - 58}" fill="none" stroke="${VED}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" data-del="slagruta"/>\n`;
  ut += T(id, 250, GY - 62, 'slagruta', 14) + ledare(246, GY - 66, px + 80, GY - 60);
  ut += cirkel(22, 246, 9, VATSKA, INK, 1.8) + T(id, 38, 251, 'rör med vatten') + cirkel(212, 246, 9, VATE, INK, 1.8) + T(id, 228, 251, 'tomt rör');
  skriv(id, 262, 'Marken i genomskärning med tio rör i rad. Fem av rören är fyllda med vatten och fem är tomma. Ovanför går en person med en slagruta.', ut);
}

// ---------- v1-b4 Slumpens fördelning: 0–10 rätt av 10 (Fördjupning, stapeldiagram) ----------
// Binomialfördelning n = 10, p = 0,5: P(k) = C(10, k) / 1024. Staplarna för 7–10 rätt i gult med kontur (markering).
const BINOM = [...Array(11)].map((_, k) => { let c = 1; for (let i = 0; i < k; i++) c = c * (10 - i) / (i + 1); return 100 * c / 1024; });
{
  const id = 'v1-b4', X0 = 50, Y0 = 224, PER = 7, XS = k => 72 + k * 34, BW = 22;
  let ut = T(id, X0 - 30, 16, 'sannolikhet (%)', 14, { extra: 'data-axel="y"' });
  ut += linje(X0, 26, X0, Y0, INK, 1.5, 'data-axel="y"') + linje(X0, Y0, 430, Y0, INK, 1.5, 'data-axel="x"');
  for (let p = 0; p <= 25; p += 5) ut += linje(X0 - 5, Y0 - p * PER, X0, Y0 - p * PER, INK, 1.2) + T(id, X0 - 8, Y0 - p * PER + 5, String(p), 14, { ank: 'end', extra: `data-tick="${p}"` });
  BINOM.forEach((v, k) => { const h = v * PER, mark = k >= 7;
    ut += rekt(XS(k) - BW / 2, Y0 - h, BW, h, mark ? GUL : SIGN, `${mark ? `stroke="${INK}" stroke-width="1.2" data-markerad="1"` : ''} data-stapel="${k}" data-varde="${r2(v)}"`);
    ut += T(id, XS(k), Y0 + 19, String(k), 14, { ank: 'middle' }); });
  ut += T(id, 240, Y0 + 42, 'antal rätt av 10', 14, { ank: 'middle', extra: 'data-axel="x"' });
  const sju = BINOM.slice(7).reduce((s, v) => s + v, 0);
  ut += rekt(282, 44, 14, 14, GUL, `stroke="${INK}" stroke-width="1.2"`) + T(id, 302, 56, '7 eller fler rätt:') + T(id, 302, 74, `${Math.round(sju)} % av gångerna`, 14, { extra: `data-summa="${r2(sju)}"` });
  skriv(id, 272, 'Stapeldiagram över hur ofta ren gissning ger 0 till 10 rätt av 10. Flest gånger blir det 5 rätt, ungefär 25 procent. Staplarna för 7, 8, 9 och 10 rätt är markerade och blir tillsammans 17 procent.', ut);
}

// =====================================================================================================================
// v2 Planera och förbättra en undersökning
// =====================================================================================================================

// ---------- v2-a1 Två glas med kallt och varmt vatten och var sin tablett (jämförelse) ----------
{
  const id = 'v2-a1', X = [96, 300], TOP = 60, BOT = 186;   // högre glas: sidan med figuren minst 40 % i mobilen (2026-12-23)
  let ut = linje(10, BOT, 430, BOT, INK, 1.4, 'data-del="bord"');
  X.forEach((cx, i) => {
    ut += `  <g data-glas="${i ? 'varmt' : 'kallt'}">\n` + glas(cx, TOP, BOT, 84, TOP + 22) + tablett(cx + 82, BOT - 12) + '  </g>\n';
    if (i) for (const dx of [-18, 0, 18]) ut += anga(cx + dx, TOP - 8, TOP - 46);
    ut += T(id, cx, BOT + 24, i ? 'varmt vatten' : 'kallt vatten', 15, { fet: true, ank: 'middle' });
  });
  ut += T(id, X[1] + 82, 140, 'brustablett', 14, { ank: 'middle' }) + ledare(X[1] + 82, 147, X[1] + 82, BOT - 20);
  skriv(id, 216, 'Två likadana glas med lika mycket vatten, kallt till vänster och varmt till höger, där ånga stiger. Bredvid varje glas ligger en brustablett av samma sort.', ut);
}

// ---------- v2-a2 Hypotesens två delar (struktur) ----------
{
  const id = 'v2-a2';
  const p = punktfigur(id, [{ namn: 'förväntat resultat', text: ['”Jag tror att tabletten löses snabbare', 'i varmt vatten,'] },
    { namn: 'motivering', text: ['<tspan font-weight="bold">eftersom</tspan> partiklarna i varmt vatten', 'rör sig snabbare.”'] }]);
  skriv(id, p.y, 'Hypotesen i två delar. Förväntat resultat: jag tror att tabletten löses snabbare i varmt vatten. Motivering: eftersom partiklarna i varmt vatten rör sig snabbare.', p.ut);
}

// ---------- v2-a3 Partiklar i kallt och varmt vatten (jämförelse) ----------
// Två förstoringar under varandra med tio vattenmolekyler var; pilarna är korta i det kalla och långa i det varma vattnet.
{
  const id = 'v2-a3', BX = 128, BW = 304, BH = 112, BY = [8, 142], rnd = slump(23);
  let ut = '';
  BY.forEach((y0, i) => {
    const L = i ? 22 : 9;
    ut += `  <g data-vatten="${i ? 'varmt' : 'kallt'}" data-pil="${L}">\n` + rekt(BX, y0, BW, BH, 'none', `rx="8" stroke="${INK}" stroke-width="1.6" data-del="forstoring"`);
    const M = [...Array(10)].map((_, k) => ({ x: BX + 34 + (k % 5) * 59 + (rnd() - 0.5) * 12, y: y0 + 32 + Math.floor(k / 5) * 50 + (rnd() - 0.5) * 8, v: rnd() * 360 }));
    // pilens riktning: slumpad tills hela pilen ligger inne i rutan och minst 20 från de andra molekylernas mitt
    const avst = (px, py, ax, ay, bx, by) => { const dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy))); return Math.hypot(px - ax - t * dx, py - ay - t * dy); };
    for (const m of M) {
      let a, b;
      for (let f = 0; ; f++) {
        const g = rnd() * 360; a = [m.x + 18 * Math.cos(rad(g)), m.y + 18 * Math.sin(rad(g))]; b = [m.x + (18 + L) * Math.cos(rad(g)), m.y + (18 + L) * Math.sin(rad(g))];
        if (b[0] > BX + 6 && b[0] < BX + BW - 6 && b[1] > y0 + 6 && b[1] < y0 + BH - 6 && M.every(o => o === m || avst(o.x, o.y, ...a, ...b) > 20)) break;
        if (f > 500) throw new Error('v2-a3: ingen plats för pilen');
      }
      ut += vatten(m.x, m.y, m.v) + pil(...a, ...b, INK, 1.3, `data-rorelse="${L}"`);
    }
    ut += '  </g>\n' + flera(id, 4, y0 + BH / 2 - 4, i ? ['varmt', 'vatten'] : ['kallt', 'vatten'], 15, 19, { fet: true });
  });
  skriv(id, 262, 'Två förstoringar av vatten under varandra. I det kalla vattnet har vattenmolekylerna korta pilar och rör sig långsamt. I det varma vattnet har de långa pilar och rör sig snabbare.', ut);
}

// ---------- v2-a4 Hel och krossad tablett (Fördjupning, jämförelse) ----------
// Två glas under varandra; ytan mot vattnet markerad med gul kant runt tabletten och runt varje bit.
{
  const id = 'v2-a4', CX = 70, Y = [10, 128], TX = 150, rnd = slump(7);
  let ut = '';
  Y.forEach((y0, i) => {
    const bot = y0 + 100;
    ut += `  <g data-tablett-form="${i ? 'krossad' : 'hel'}">\n` + bagare(CX, y0 + 6, bot, 110, y0 + 24);
    if (!i) { const d = `M${CX - 26} ${bot - 16}H${CX + 26}V${bot - 5}H${CX - 26}Z`; ut += `  <path d="${d}" fill="${VATE}"/>\n` + gulKant(d, 'data-bit="1"'); }
    else for (let k = 0; k < 10; k++) { const x = CX - 38 + (k % 5) * 19 + rnd() * 3, y = bot - 11 - Math.floor(k / 5) * 14 - rnd() * 2, s = 5 + rnd() * 1.2;
      const d = `M${r2(x - s)} ${r2(y - s * 0.7)}L${r2(x + s)} ${r2(y - s)}L${r2(x + s * 0.8)} ${r2(y + s * 0.8)}L${r2(x - s * 0.9)} ${r2(y + s * 0.6)}Z`; ut += `  <path d="${d}" fill="${VATE}"/>\n` + gulKant(d, 'data-bit="1"'); }
    ut += '  </g>\n' + T(id, TX, y0 + 48, i ? 'krossad tablett' : 'hel tablett', 15, { fet: true }) + T(id, TX, y0 + 67, i ? 'stor yta mot vattnet' : 'liten yta mot vattnet');
  });
  ut += rekt(TX, 228, 22, 10, VATE) + gulKant(`M${TX} 228H${TX + 22}V238H${TX}Z`) + T(id, TX + 32, 238, 'ytan mot vattnet');
  skriv(id, 246, 'Två glas med vatten under varandra. I det övre ligger en hel tablett, och bara dess utsida är markerad. I det nedre ligger samma tablett krossad i många små bitar, och alla bitarnas ytor är markerade.', ut);
}

// ---------- v2-b1 Variablerna (struktur) ----------
{
  const id = 'v2-b1';
  const p = punktfigur(id, [{ namn: 'oberoende variabel', text: ['vattnets temperatur'] }, { namn: 'beroende variabel', text: ['tiden tills tabletten har löst sig'] },
    { namn: 'kontrollerade variabler', text: ['vattenmängd, tablettsort, glas och omrörning'] }]);
  skriv(id, p.y, 'Tre sorters variabler under varandra. Oberoende variabel: vattnets temperatur. Beroende variabel: tiden tills tabletten har löst sig. Kontrollerade variabler: vattenmängd, tablettsort, glas och omrörning.', p.ut);
}

// ---------- v2-b2 Bägare och mätglas, avläsning i ögonhöjd (jämförelse) ----------
// Samma volym i en bred bägare (grov skala) och ett smalt mätglas (tät skala); en förstoring av mätglasets yta med ett öga
// i samma höjd (streckad linje till menisken).
{
  const id = 'v2-b2', BOT = 206, YM = 96;
  let ut = bagare(56, 86, BOT, 84, 150);
  for (const [y, t] of [[176, '100'], [150, '200'], [124, '300']]) ut += linje(16, y, 26, y, INK, 1.2, 'data-skala="grov"') + T(id, 28, y + 5, t, 14);
  ut += T(id, 56, BOT + 22, 'bägare', 15, { fet: true, ank: 'middle' });
  // mätglaset: 0 vid botten, 200 ml vid YM
  const mx = 152, per = (BOT - 8 - YM) / 200;
  ut += `  <path d="M${mx - 13} ${YM}V${BOT - 2}H${mx + 13}V${YM}Z" fill="${VATSKA}" data-del="vatska"/>\n`;
  ut += `  <path d="M${mx - 18} 30H${mx - 14}V${BOT}H${mx + 14}V30" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" data-del="matglas"/>\n` + rekt(mx - 26, BOT, 52, 6, GRA, `rx="2" stroke="${INK}" stroke-width="1.2"`);
  for (let v = 20; v <= 260; v += 10) { const y = BOT - 8 - v * per; if (y < 36) break; ut += linje(mx - 14, y, mx - 14 + (v % 50 ? 5 : 10), y, INK, 1, 'data-skala="tat"'); }
  ut += T(id, mx, BOT + 22, 'mätglas', 15, { fet: true, ank: 'middle' });
  // förstoringen: utsnittet runt ytan och den stora cirkeln, förbundna med tangenterna
  const c1 = [mx, YM], r1 = 16, c2 = [336, 112], R = 88;
  const d = Math.hypot(c2[0] - c1[0], c2[1] - c1[1]), ux = (c2[0] - c1[0]) / d, uy = (c2[1] - c1[1]) / d, al = Math.acos((r1 - R) / d);
  for (const s of [1, -1]) { const nx = ux * Math.cos(s * al) - uy * Math.sin(s * al), ny = ux * Math.sin(s * al) + uy * Math.cos(s * al);
    ut += linje(c1[0] + r1 * nx, c1[1] + r1 * ny, c2[0] + R * nx, c2[1] + R * ny, INK, 1.1, 'data-del="forstoringslinje"'); }
  ut += cirkel(c1[0], c1[1], r1, 'none', INK, 1.4, 'data-del="utsnitt"');
  // inne i förstoringen: glasets väggar, vattnet med menisk, skalstrecken och ögat
  const ym = c2[1] + 6, xv = c2[0] - 14, xh = c2[0] + 40;
  ut += `  <path d="M${xv} ${ym - 9}Q${(xv + xh) / 2} ${ym + 9} ${xh} ${ym - 9}V${c2[1] + 78}H${xv}Z" fill="${VATSKA}" data-del="menisk"/>\n`;
  ut += linje(xv, c2[1] - 70, xv, c2[1] + 80, INK, 2.2) + linje(xh, c2[1] - 64, xh, c2[1] + 74, INK, 2.2);
  for (const k of [-2, -1, 0, 1, 2]) ut += linje(xh - (k ? 8 : 16), ym + k * 26, xh, ym + k * 26, INK, 1.3, 'data-skalstreck="1"');
  ut += T(id, xh + 6, ym + 5, '200', 14);
  const ex = c2[0] - 58;
  ut += `  <path d="M${ex - 13} ${ym}Q${ex} ${ym - 11} ${ex + 13} ${ym}Q${ex} ${ym + 11} ${ex - 13} ${ym}Z" fill="${VATE}" stroke="${INK}" stroke-width="1.4" data-del="oga"/>\n` + cirkel(ex + 4, ym, 4.5, INK, INK, 0.5);
  ut += linje(ex + 16, ym, (xv + xh) / 2, ym, INK, 1.2, 'stroke-dasharray="4 3" data-del="siktlinje"');
  ut += cirkel(c2[0], c2[1], R, 'none', INK, 1.6, 'data-del="forstoring"');
  ut += flera(id, c2[0], 228, ['ögonen i samma höjd', 'som vätskeytan'], 14, 18, { ank: 'middle' });
  skriv(id, 252, 'En bred bägare med grov skala och ett smalt mätglas med tät skala, båda med 200 milliliter vatten. En förstoring av mätglaset visar vattenytan, som buktar lite nedåt i mitten, och ett öga i samma höjd som ytan.', ut);
}

// ---------- v2-b3 De nio faropiktogrammen (översikt) ----------
// De officiella GHS-symbolerna (verktyg/ghs-piktogram/, oförändrade) i tre rader, betydelsen under varje.
const GHS = [['explos', ['explosivt']], ['flamme', ['brandfarligt']], ['rondflam', ['oxiderande']], ['bottle', ['gas under tryck']], ['acid', ['frätande']],
  ['skull', ['akut giftigt']], ['exclam', ['skadligt eller', 'irriterande']], ['silhouette', ['allvarlig', 'hälsofara']], ['pollu', ['miljöfarligt']]];
function ghsSymbol(namn, x, y, s) {
  const k = fs.readFileSync(path.join(__dirname, 'ghs-piktogram', `GHS-pictogram-${namn}.svg`), 'utf8').replace(/<!--[^]*?-->/g, '').replace(/<\?xml[^>]*>/g, '');
  const oppna = k.match(/<svg\b[^>]*>/)[0], vb = (oppna.match(/viewBox="([^"]+)"/) || [])[1] || `0 0 ${parseFloat(oppna.match(/width="([\d.]+)/)[1])} ${parseFloat(oppna.match(/height="([\d.]+)/)[1])}`;
  const inne = k.slice(k.indexOf(oppna) + oppna.length, k.lastIndexOf('</svg>')).replace(/<metadata[^]*?<\/metadata>/g, '').replace(/<sodipodi:[^>]*\/>/g, '').replace(/<sodipodi:[^]*?<\/sodipodi:[^>]*>/g, '')
    .replace(/\s(?:inkscape|sodipodi):[\w-]+="[^"]*"/g, '').trim();
  return `  <svg x="${r2(x)}" y="${r2(y)}" width="${s}" height="${s}" viewBox="${vb}" data-ghs="${namn}">\n${inne}\n  </svg>\n`;
}
{
  const id = 'v2-b3', S = 76, CW = 146, RH = 122;
  let ut = '';
  GHS.forEach(([namn, text], i) => { const cx = 74 + (i % 3) * CW, y0 = 6 + Math.floor(i / 3) * RH;
    ut += ghsSymbol(namn, cx - S / 2, y0, S) + flera(id, cx, y0 + S + 18, text, 14, 17, { ank: 'middle', extra: 'data-betydelse="1"' }); });
  skriv(id, 3 * RH + 4, 'De nio faropiktogrammen, röda romber med svarta symboler: explosivt, brandfarligt, oxiderande, gas under tryck, frätande, akut giftigt, skadligt eller irriterande, allvarlig hälsofara och miljöfarligt.', ut);
}

// ---------- v2-b4 Tre provrör med jodlösning: okänt prov och två kontrollprov (Fördjupning, jämförelse) ----------
{
  const id = 'v2-b4', X = [74, 220, 366], TOP = 20, BOT = 152;
  const prov = [[['okänt prov'], [], BLASVART], [['positivt', 'kontrollprov'], ['potatismjöl'], BLASVART], [['negativt', 'kontrollprov'], ['rent vatten'], JOD]];
  let ut = '';
  prov.forEach(([namn, extra, farg], i) => {
    ut += `  <g data-prov="${i + 1}" data-farg="${farg === JOD ? 'oforandrad' : 'blasvart'}">\n` + provror(X[i], TOP, BOT, 15, 74, farg) + '  </g>\n';
    ut += flera(id, X[i], BOT + 24, namn, 15, 18, { fet: true, ank: 'middle' }) + flera(id, X[i], BOT + 24 + namn.length * 18, extra, 14, 18, { ank: 'middle' });
  });
  ut += flera(id, X[0], BOT + 78, ['blir blåsvart'], 14, 18, { ank: 'middle' });
  ut += flera(id, X[1], BOT + 78, ['blir blåsvart'], 14, 18, { ank: 'middle' }) + flera(id, X[2], BOT + 78, ['ändrar inte färg'], 14, 18, { ank: 'middle' });
  skriv(id, BOT + 92, 'Tre provrör med jodlösning. Det okända provet och det positiva kontrollprovet med potatismjöl har blivit blåsvarta. Det negativa kontrollprovet med rent vatten har kvar jodlösningens gulbruna färg.', ut);
}

// ---------- v2-b5 Mätserie: glaset på vågen och massan var 15:e sekund (Fördjupning, uppställning) ----------
// Värdena är påhittade men rimliga (minskar snabbt i början, långsamt mot slutet); de står inte i texten.
const B5_SERIE = [[0, '254,6'], [15, '254,2'], [30, '254,0'], [45, '253,9'], [60, '253,8'], [75, '253,8']];
{
  const id = 'v2-b5', CX = 98, VY = 176;
  let ut = vag(CX, VY, 150, '254,2 g') + glas(CX, VY - 112, VY - 2, 82, VY - 84);
  ut += tablett(CX, VY - 18, 18, 5, 5);
  for (const [dx, dy, r] of [[-14, -34, 3], [6, -44, 4], [16, -30, 2.5], [-4, -58, 3], [10, -70, 2.5], [-18, -64, 2]]) ut += bubbla(CX + dx, VY + dy, r);
  // tabellen
  const TX = 250, TW = 172, RH = 24, TY = 30;
  ut += `  <g data-tabell="1">\n` + rekt(TX, TY, TW, RH * (B5_SERIE.length + 1), 'none', `stroke="${INK}" stroke-width="1.3"`) + linje(TX + 70, TY, TX + 70, TY + RH * (B5_SERIE.length + 1), INK, 1.1);
  ut += T(id, TX + 35, TY + 17, 'tid (s)', 14, { fet: true, ank: 'middle' }) + T(id, TX + 121, TY + 17, 'massa (g)', 14, { fet: true, ank: 'middle' });
  B5_SERIE.forEach(([t, m], i) => { const y = TY + RH * (i + 1); ut += linje(TX, y, TX + TW, y, INK, i ? 0.8 : 1.3) + T(id, TX + 35, y + 17, String(t), 14, { ank: 'middle', extra: `data-tid="${t}"` }) + T(id, TX + 121, y + 17, m, 14, { ank: 'middle', extra: 'data-massa="1"' }); });
  ut += '  </g>\n';
  skriv(id, 214, 'Ett glas med vatten och en brustablett som bubblar står på en våg som visar 254,2 gram. Bredvid står en tabell där massan har lästs av var 15:e sekund, från 254,6 gram vid start till 253,8 gram efter 60 sekunder.', ut);
}

// ---------- v2-c1 Stapeldiagram: medeltiden vid 10 °C och 50 °C ----------
const C1_DATA = [[10, 98], [50, 38]];
function axlar(id, X0, Y0, XE, YMAX, steg_, per, yRubrik) {
  let ut = T(id, X0 - 34, 16, yRubrik, 14, { extra: 'data-axel="y"' }) + linje(X0, 28, X0, Y0, INK, 1.5, 'data-axel="y"') + linje(X0, Y0, XE, Y0, INK, 1.5, 'data-axel="x"');
  for (let v = 0; v <= YMAX; v += steg_) ut += linje(X0 - 5, Y0 - v * per, X0, Y0 - v * per, INK, 1.2) + T(id, X0 - 8, Y0 - v * per + 5, String(v), 14, { ank: 'end', extra: `data-tick="${v}"` });
  return ut;
}
{
  const id = 'v2-c1', X0 = 56, Y0 = 214, PER = 1.7, XS = [170, 320], BW = 72;
  let ut = axlar(id, X0, Y0, 420, 100, 20, PER, 'medeltid (s)');
  C1_DATA.forEach(([t, s], i) => { const h = s * PER;
    ut += rekt(XS[i] - BW / 2, Y0 - h, BW, h, SIGN, `data-stapel="${t}" data-varde="${s}"`) + T(id, XS[i], Y0 - h - 8, `${s} s`, 15, { fet: true, ank: 'middle' }) + T(id, XS[i], Y0 + 20, String(t), 14, { ank: 'middle' }); });
  ut += T(id, 245, Y0 + 44, 'vattnets temperatur (°C)', 14, { ank: 'middle', extra: 'data-axel="x"' });
  skriv(id, 268, 'Stapeldiagram med vattnets temperatur på den vågräta axeln och medeltiden i sekunder på den lodräta, som börjar vid noll. Stapeln för 10 grader når 98 sekunder och stapeln för 50 grader når 38 sekunder.', ut);
}

// ---------- v2-c2 Resultat och tolkning (struktur) ----------
{
  const id = 'v2-c2';
  const p = punktfigur(id, [{ namn: 'resultat', text: ['medeltiden var 98 s vid 10 °C', 'och 38 s vid 50 °C'] }, { namn: 'tolkning', text: ['tabletten löstes mer än dubbelt så snabbt', 'i det varma vattnet'] }], { kol: 120 });
  skriv(id, p.y, 'Två punkter under varandra. Resultat: medeltiden var 98 sekunder vid 10 grader och 38 sekunder vid 50 grader. Tolkning: tabletten löstes mer än dubbelt så snabbt i det varma vattnet.', p.ut);
}

// ---------- v2-c3 Det försöket visade och förklaringen (struktur) ----------
{
  const id = 'v2-c3';
  const p = punktfigur(id, [{ namn: 'försöket visade', text: ['tabletten löstes snabbare i varmt vatten'] }, { namn: 'förklaringen', text: ['partiklarna rör sig snabbare och krockar oftare'] }]);
  skriv(id, p.y, 'Två punkter under varandra. Försöket visade att tabletten löstes snabbare i varmt vatten. Förklaringen är att partiklarna rör sig snabbare och krockar oftare.', p.ut);
}

// ---------- v2-c4 Linjediagram med fem temperaturer (Fördjupning) ----------
const C4_DATA = [[10, 98], [20, 72], [30, 55], [40, 45], [50, 38]];
{
  const id = 'v2-c4', X0 = 56, Y0 = 214, PER = 1.7, XT = t => X0 + t * 6;
  let ut = axlar(id, X0, Y0, 426, 100, 20, PER, 'medeltid (s)');
  for (let t = 0; t <= 60; t += 10) ut += linje(XT(t), Y0, XT(t), Y0 + 5, INK, 1.2) + T(id, XT(t), Y0 + 21, String(t), 14, { ank: 'middle' });
  ut += `  <polyline points="${C4_DATA.map(([t, s]) => r2(XT(t)) + ',' + r2(Y0 - s * PER)).join(' ')}" fill="none" stroke="${SIGN}" stroke-width="2.4" stroke-linejoin="round" data-linje="1"/>\n`;
  C4_DATA.forEach(([t, s]) => { ut += cirkel(XT(t), Y0 - s * PER, 4.5, SIGN, INK, 1.2, `data-punkt="${t}" data-varde="${s}"`) + T(id, XT(t) + 8, Y0 - s * PER - 9, `${s} s`, 14); });
  ut += T(id, 240, Y0 + 44, 'vattnets temperatur (°C)', 14, { ank: 'middle', extra: 'data-axel="x"' });
  skriv(id, 268, 'Linjediagram med vattnets temperatur på den vågräta axeln och medeltiden i sekunder på den lodräta, som börjar vid noll. Fem punkter: 98 sekunder vid 10 grader, 72 vid 20, 55 vid 30, 45 vid 40 och 38 vid 50. Linjen sjunker allt långsammare.', ut);
}

// ---------- v2-d1 Tre felkällor med var sin liten bild (struktur) ----------
{
  const id = 'v2-d1', TX = 96, Y = [10, 96, 182];
  let ut = '';
  // 1: glas med termometer
  ut += `  <g data-bild="1">\n` + glas(40, Y[0] + 14, Y[0] + 74, 50, Y[0] + 28) + termometer(46, Y[0], Y[0] + 58) + '  </g>\n';
  // 2: glas med några bubblor kvar
  ut += `  <g data-bild="2">\n` + glas(40, Y[1] + 14, Y[1] + 74, 50, Y[1] + 28);
  for (const [dx, dy, r] of [[-8, 62, 2.5], [6, 54, 2], [-2, 44, 2.5]]) ut += bubbla(40 + dx, Y[1] + dy, r);
  ut += '  </g>\n';
  // 3: tabletter utanför sitt rör
  ut += `  <g data-bild="3">\n` + rekt(6, Y[2] + 20, 26, 46, GRA, `rx="4" stroke="${INK}" stroke-width="1.3" data-del="forpackning"`) + tablett(50, Y[2] + 58, 12, 4, 4) + tablett(76, Y[2] + 58, 12, 4, 4) + '  </g>\n';
  ut += T(id, TX, Y[0] + 30, 'vattnet svalnar', 15, { fet: true }) + T(id, TX, Y[0] + 49, 'temperaturen sjunker under försöket');
  ut += T(id, TX, Y[1] + 30, 'svårt att se när tabletten är löst', 15, { fet: true }) + T(id, TX, Y[1] + 49, 'några bubblor finns kvar');
  ut += T(id, TX, Y[2] + 30, 'tabletterna har tagit upp fukt', 15, { fet: true }) + T(id, TX, Y[2] + 49, 'de har legat utanför förpackningen');
  skriv(id, 260, 'Tre felkällor under varandra, var och en med en liten bild. Ett glas med en termometer: vattnet svalnar. Ett glas med några bubblor kvar: svårt att se när tabletten är löst. Tabletter bredvid sitt rör: de har tagit upp fukt.', ut);
}

// ---------- v2-d2 Felkälla, påverkan, förbättring och motivering (struktur, utan pilar) ----------
{
  const id = 'v2-d2';
  const p = punktfigur(id, [{ namn: 'felkälla', text: ['vattnet svalnar'] }, { namn: 'påverkan', text: ['tiden kan bli för lång'] },
    { namn: 'förbättring', text: ['använd ett vattenbad'] }, { namn: 'motivering', text: ['temperaturen hålls jämn under försöket'] }], { kol: 128 });
  skriv(id, p.y, 'Fyra punkter under varandra. Felkälla: vattnet svalnar. Påverkan: tiden kan bli för lång. Förbättring: använd ett vattenbad. Motivering: temperaturen hålls jämn under försöket.', p.ut);
}

// ---------- v2-d3 Två gruppers resultat (jämförelse) ----------
{
  const id = 'v2-d3', XK = [196, 336];
  let ut = T(id, XK[0], 16, 'kallt vatten', 14, { fet: true, ank: 'middle' }) + T(id, XK[1], 16, 'varmt vatten', 14, { fet: true, ank: 'middle' });
  [['grupp 1', '98 s', '38 s'], ['grupp 2', '101 s', '40 s']].forEach(([g, k, v], i) => { const y = 42 + i * 25;   // tätare rader (tunn sida 2026-12-23)
    ut += `  <g data-grupp="${i + 1}">\n` + cirkel(12, y - 5, 4, SIGN, INK, 0.8, `data-punkt="${i + 1}"`) + T(id, 24, y, g, 15, { fet: true }) + T(id, XK[0], y, k, 15, { ank: 'middle' }) + T(id, XK[1], y, v, 15, { ank: 'middle' }) + '  </g>\n'; });
  skriv(id, 76, 'Två gruppers medeltider under varandra. Grupp 1: 98 sekunder i kallt och 38 sekunder i varmt vatten. Grupp 2: 101 sekunder i kallt och 40 sekunder i varmt vatten.', ut);
}

// ---------- v2-d4 Systematiskt fel och slumpfel (Fördjupning, jämförelse) ----------
{
  const id = 'v2-d4';
  const p = punktfigur(id, [{ namn: 'systematiskt fel', text: ['vattnet svalnar', 'tiden blir alltid för lång', 'hjälper inte med fler försök'] },
    { namn: 'slumpfel', text: ['tidtagningen varierar åt båda hållen', 'jämnas ut med fler försök'] }]);
  skriv(id, p.y, 'Två punkter under varandra. Systematiskt fel: vattnet svalnar, tiden blir alltid för lång, och det hjälper inte med fler försök. Slumpfel: tidtagningen varierar åt båda hållen och jämnas ut med fler försök.', p.ut);
}

// =====================================================================================================================
// v3 Granska och argumentera
// =====================================================================================================================

// ---------- v3-a1 Den påhittade webbsidan för tvättbollen (exempel) ----------
// Påhittad: adressen slutar på .exempel (ingen riktig toppdomän), inget företagsnamn eller logotyp.
{
  const id = 'v3-a1';
  let ut = rekt(4, 4, 432, 300, VIT, `rx="8" stroke="${INK}" stroke-width="1.6" data-del="fonster"`) + rekt(4, 4, 432, 30, VATE, `rx="8" stroke="${INK}" stroke-width="1.6"`) + rekt(5, 24, 430, 10, VATE);
  ut += linje(4, 34, 436, 34, INK, 1.2) + rekt(60, 10, 320, 18, VIT, `rx="9" stroke="${INK}" stroke-width="1"`) + T(id, 220, 24, 'www.tvattbollen.exempel', 13, { ank: 'middle', extra: 'data-adress="1"' });
  ut += T(id, 220, 62, 'Tvättbollen – tvätta kemikaliefritt!', 17, { fet: true, ank: 'middle' });
  // tvättbollen
  ut += cirkel(76, 120, 34, '#bfd2dc', INK, 1.6, 'data-del="tvattboll"');
  for (let k = 0; k < 10; k++) { const a = k * 36; ut += cirkel(76 + 24 * Math.cos(rad(a)), 120 + 24 * Math.sin(rad(a)), 4, VATE, INK, 0.9); }
  ut += cirkel(76, 120, 5, VATE, INK, 0.9);
  ut += flera(id, 136, 104, ['Forskning visar att tvättbollen', 'tar bort 99 % av smutsen!'], 16, 22, { fet: true, extra: 'data-pastaende="1"' });
  // familjen: en bild med tre glada ansikten
  ut += rekt(20, 172, 170, 84, K.F.himmel[0], `stroke="${INK}" stroke-width="1.2" data-del="familjebild"`);
  [[62, 206, 16, K.F.lov[1]], [104, 200, 17, KVAVE], [146, 214, 12, SYRE]].forEach(([x, y, r, f]) => {
    ut += `  <path d="M${x - r * 1.5} 256Q${x - r * 1.4} ${y + r + 6} ${x} ${y + r + 6}Q${x + r * 1.4} ${y + r + 6} ${x + r * 1.5} 256Z" fill="${f}" stroke="${INK}" stroke-width="1.1"/>\n` + cirkel(x, y, r, K.F.jord[2], INK, 1.2) +
      `  <path d="M${x - r * 0.45} ${y + r * 0.25}Q${x} ${y + r * 0.7} ${x + r * 0.45} ${y + r * 0.25}" fill="none" stroke="${INK}" stroke-width="1.4" stroke-linecap="round" data-leende="1"/>\n`; });
  // kundomdömena
  const stjarnor = (x, y) => [0, 1, 2, 3, 4].map(i => { const cx = x + i * 15; return `  <polygon points="${[...Array(10)].map((_, k) => { const rr = k % 2 ? 2.8 : 6.5, a = rad(-90 + k * 36); return r2(cx + rr * Math.cos(a)) + ',' + r2(y + rr * Math.sin(a)); }).join(' ')}" fill="${GUL}" stroke="${INK}" stroke-width="0.8"/>\n`; }).join('');
  ut += `  <g data-kundomdome="1">\n` + stjarnor(214, 180) + T(id, 206, 204, '”Renare än någonsin!” – Anna') + '  </g>\n';
  ut += `  <g data-kundomdome="2">\n` + stjarnor(214, 226) + T(id, 206, 250, '”Bästa köpet i år!” – Johan') + '  </g>\n';
  // köpknappen
  ut += rekt(140, 266, 160, 30, SIGN, `rx="15" stroke="${INK}" stroke-width="1.2" data-del="kopknapp"`) + T(id, 220, 286, 'Köp nu – 249 kr', 15, { fet: true, ank: 'middle', fill: VIT });
  skriv(id, 308, 'En påhittad webbsida. Överst står Tvättbollen – tvätta kemikaliefritt. Bredvid en bild av tvättbollen står att forskning visar att den tar bort 99 procent av smutsen. Under finns en bild av en glad familj, två kundomdömen med fem stjärnor och en köpknapp.', ut);
}

// ---------- v3-a2 Kundomdöme och undersökning (jämförelse) ----------
{
  const id = 'v3-a2';
  const p = punktfigur(id, [{ namn: 'kundomdöme', text: ['”Mina kläder blev renare än någonsin!”'] },
    { namn: 'undersökning', text: ['två likadant nedsmutsade tygbitar tvättas,', 'den ena med tvättboll och den andra', 'med bara vatten'] }], { kol: 140, mellan: 6 });   // texten bredvid namnet: lägre figur (tunn sida 2026-12-23)
  skriv(id, p.y, 'Två punkter under varandra. Ett kundomdöme: mina kläder blev renare än någonsin. En undersökning: två likadant nedsmutsade tygbitar tvättas, den ena med tvättboll och den andra med bara vatten.', p.ut);
}

// ---------- v3-a3 De fem perspektiven med exempel från tvättbollssidan (översikt) ----------
{
  const id = 'v3-a3';
  const p = punktfigur(id, [{ namn: 'avsändare', text: ['företaget som säljer tvättbollen'] }, { namn: 'syfte', text: ['att sälja tvättbollen'] },
    { namn: 'källhänvisningar', text: ['ingen hänvisning till forskningen'] }, { namn: 'tidpunkt', text: ['inget datum på sidan'] },
    { namn: 'oberoende källor', text: ['inga andra undersökningar nämns'] }], { kol: 172 });
  skriv(id, p.y, 'Fem perspektiv under varandra med exempel från tvättbollssidan. Avsändare: företaget som säljer tvättbollen. Syfte: att sälja tvättbollen. Källhänvisningar: ingen hänvisning till forskningen. Tidpunkt: inget datum på sidan. Oberoende källor: inga andra undersökningar nämns.', p.ut);
}

// ---------- v3-a4 Tre kontroller av en AI-text (Fördjupning, struktur) ----------
{
  const id = 'v3-a4';
  const p = punktfigur(id, [{ namn: 'finns källorna', text: ['leta upp artiklarna som texten hänvisar till'] },
    { namn: 'säger källorna det som påstås', text: ['läs vad källan själv skriver'] },
    { namn: 'stöder oberoende källor uppgiften', text: ['jämför med andra undersökningar'] }]);
  skriv(id, p.y, 'Tre kontroller under varandra. Finns källorna: leta upp artiklarna som texten hänvisar till. Säger källorna det som påstås: läs vad källan själv skriver. Stöder oberoende källor uppgiften: jämför med andra undersökningar.', p.ut);
}

// ---------- v3-b1 Påståendet med två argument för och två emot (struktur) ----------
{
  const id = 'v3-b1';
  let ut = rekt(4, 4, 432, 34, VATE, `rx="6" stroke="${INK}" stroke-width="1.3" data-pastaende="1"`) + T(id, 220, 27, '”Kommunen borde byta ut gummigranulatet.”', 15, { fet: true, ank: 'middle' });
  const p = punktfigur(id, [{ namn: 'för', text: ['mindre spridning av mikroplast'] }, { namn: 'för', text: ['mindre plast som samlas i naturen'] },
    { namn: 'emot', text: ['kostnaden för bytet'] }, { namn: 'emot', text: ['risken för sämre spelegenskaper', 'med ett annat material'] }], { y0: 70, kol: 84, mellan: 28 });   // luftigare: sidan med figuren minst 40 %, också i mobilen (2026-12-23)
  skriv(id, p.y, 'Påståendet kommunen borde byta ut gummigranulatet överst, och under det fyra punkter. För: mindre spridning av mikroplast. För: mindre plast som samlas i naturen. Emot: kostnaden för bytet. Emot: risken för sämre spelegenskaper med ett annat material.', ut + p.ut);
}

// ---------- v3-b2 Tre sorters argument (struktur) ----------
{
  const id = 'v3-b2';
  const p = punktfigur(id, [{ namn: 'naturvetenskap', text: ['spridning av mikroplast'] }, { namn: 'ekonomi', text: ['kostnaden för att byta material'] },
    { namn: 'värdering', text: ['barns möjlighet att spela fotboll', 'året runt'] }], { kol: 160, mellan: 4 });   // tätare: ryms med stycket efter (tunn sida 2026-12-23)
  skriv(id, p.y, 'Tre sorters argument under varandra. Naturvetenskap: spridning av mikroplast. Ekonomi: kostnaden för att byta material. Värdering: barns möjlighet att spela fotboll året runt.', p.ut);
}

// ---------- v3-b3 Osakligt och sakligt (jämförelse) ----------
{
  const id = 'v3-b3';
  const p = punktfigur(id, [{ namn: 'osakligt', text: ['”Den där giftiga gummimattan måste bort.”'] },
    { namn: 'sakligt', text: ['”En undersökning av dikena runt planen kan', 'visa hur mycket granulat som har spridits.”'] }]);
  skriv(id, p.y, 'Två punkter under varandra. Osakligt: den där giftiga gummimattan måste bort. Sakligt: en undersökning av dikena runt planen kan visa hur mycket granulat som har spridits.', p.ut);
}

// ---------- v3-b4 Tre tankefel (Fördjupning, struktur) ----------
{
  const id = 'v3-b4';
  const p = punktfigur(id, [{ namn: 'ett enstaka exempel', text: ['”Förra vintern var kall.”'] }, { namn: 'samband som orsak', text: ['mer mikroplast nära orter med många planer'] },
    { namn: 'fel expert', text: ['en känd idrottare uttalar sig om kemikalier'] }]);
  skriv(id, p.y, 'Tre tankefel under varandra. Ett enstaka exempel: förra vintern var kall. Samband som orsak: mer mikroplast nära orter med många planer. Fel expert: en känd idrottare uttalar sig om kemikalier.', p.ut);
}

// ---------- v3-c1 Faktabladet sorterat i för och emot (struktur) ----------
{
  const id = 'v3-c1';
  let ut = rubrik(id, 4, 18, 'för att byta material');
  const a = punktfigur(id, [['spridningen av mikroplast minskar'], ['mindre svårnedbrytbar plast hamnar i naturen'], ['konstgräsplanen kan behållas och användas', 'många timmar']].map(t => ({ text: t })), { y0: 44, mellan: 4 });
  ut += a.ut + rubrik(id, 4, a.y + 10, 'emot att byta material');
  const b = punktfigur(id, [['det kostar pengar att ta bort granulatet', 'och köpa nytt material'], ['kork och sand kan ge sämre spelegenskaper']].map(t => ({ text: t })), { y0: a.y + 36, mellan: 4 });
  skriv(id, b.y, 'Uppgifterna från faktabladet i två grupper under varandra. För att byta material: spridningen av mikroplast minskar, mindre svårnedbrytbar plast hamnar i naturen, konstgräsplanen kan behållas. Emot: det kostar pengar, och kork och sand kan ge sämre spelegenskaper.', ut + b.ut);
}

// ---------- v3-c2 Textens fyra delar (struktur) ----------
{
  const id = 'v3-c2';
  const p = punktfigur(id, [{ namn: 'ställningstagande', text: ['den uppfattning man har valt'] }, { namn: 'argument', text: ['fakta och förklaringar som stöder ställningstagandet'] },
    { namn: 'motargument och bemötande', text: ['en annan uppfattning och ett svar på den'] }, { namn: 'avslutning', text: ['återkommer till ställningstagandet'] }]);
  skriv(id, p.y, 'Textens fyra delar under varandra: ställningstagande, argument, motargument och bemötande, och avslutning, med en kort förklaring till varje del.', p.ut);
}

// ---------- v3-c3 Motargument och bemötande (struktur) ----------
{
  const id = 'v3-c3';
  const p = punktfigur(id, [{ namn: 'motargument', text: ['bytet kostar pengar'] }, { namn: 'bemötande', text: ['mikroplast som har spridits går inte att samla', 'in igen och finns kvar länge'] }]);
  skriv(id, p.y, 'Två punkter under varandra. Motargument: bytet kostar pengar. Bemötande: mikroplast som har spridits går inte att samla in igen och finns kvar länge.', p.ut);
}

// ---------- v3-c4 Tre perspektiv (Fördjupning, struktur) ----------
{
  const id = 'v3-c4';
  const p = punktfigur(id, [{ namn: 'ekologiskt', text: ['mikroplast sprids och blir kvar'] }, { namn: 'ekonomiskt', text: ['bytet kostar pengar'] },
    { namn: 'socialt', text: ['planen ska kunna användas många timmar'] }], { kol: 132 });
  skriv(id, p.y, 'Tre perspektiv under varandra med ett argument var. Ekologiskt: mikroplast sprids och blir kvar. Ekonomiskt: bytet kostar pengar. Socialt: planen ska kunna användas många timmar.', p.ut);
}

// ---------- 12 px-kravet (§4) och beskärningen ----------
const MINSTA = Object.assign({}, ...Object.keys(MAPP).map(dk => B.textKrav(UT(dk), f => /^v\d-[a-d]\d\.svg$/.test(f))));

// ---------- kontroll, räknat ur de skrivna filerna ----------
let fel = 0;
const kolla = (namn, ok, info) => { console.log(`${ok ? 'OK ' : 'FEL'} ${namn}: ${info}`); if (!ok) fel++; };
const las = id => fs.readFileSync(path.join(UT(id.slice(0, 2)), `${id}.svg`), 'utf8');
const VANTAT = { v1: ['a1', 'a2', 'a3', 'a4', 'b1', 'b2', 'b3', 'b4'], v2: ['a1', 'a2', 'a3', 'a4', 'b1', 'b2', 'b3', 'b4', 'b5', 'c1', 'c2', 'c3', 'c4', 'd1', 'd2', 'd3', 'd4'],
  v3: ['a1', 'a2', 'a3', 'a4', 'b1', 'b2', 'b3', 'b4', 'c1', 'c2', 'c3', 'c4'] };
for (const [dk, lista] of Object.entries(VANTAT)) {
  const filer = fs.readdirSync(UT(dk)).filter(f => /^v\d-[a-d]\d\.svg$/.test(f)).sort();
  kolla(`${dk} figurerna`, filer.join() === lista.map(x => `${dk}-${x}.svg`).join(), `${filer.length} filer (väntat ${lista.length})`);
}
kolla('totalt', Object.values(VANTAT).flat().length === 37, `${Object.values(VANTAT).flat().length} figurer`);
const utanfor = BREDD.filter(b => b.id !== 'vag' && (b.x0 < 0 || b.x1 > W));
kolla('texten ryms i bredden', !utanfor.length, utanfor.length ? utanfor.map(b => `${b.id} ”${b.t}” ${r2(b.x0)}–${r2(b.x1)}`).join('; ') : `alla ${BREDD.length} texter inom 0–${W} (uppskattat)`);
{ const s = las('v2-b3'); kolla('v2-b3 piktogrammen', (s.match(/data-ghs=/g) || []).length === 9 && (s.match(/data-betydelse=/g) || []).length === 11, '9 GHS-symboler, betydelsen under varje'); }
{ const s = las('v1-b4'), st = [...s.matchAll(/data-stapel="(\d+)" data-varde="([\d.]+)"/g)], m = (s.match(/data-markerad="1"/g) || []).length;
  kolla('v1-b4 staplarna', st.length === 11 && m === 4 && Math.abs(st.reduce((x, y) => x + +y[2], 0) - 100) < 0.1, `${st.length} staplar, ${m} markerade, summan ${r2(st.reduce((x, y) => x + +y[2], 0))} %`); }
{ const s = las('v2-c1'), st = [...s.matchAll(/data-stapel="(\d+)" data-varde="(\d+)"/g)].map(m => m.slice(1).map(Number));
  kolla('v2-c1 staplarna', JSON.stringify(st) === JSON.stringify(C1_DATA) && /data-tick="0"/.test(s), `${JSON.stringify(st)}, axeln från 0`); }
{ const s = las('v2-c4'), pk = [...s.matchAll(/data-punkt="(\d+)" data-varde="(\d+)"/g)].map(m => m.slice(1).map(Number));
  kolla('v2-c4 punkterna', JSON.stringify(pk) === JSON.stringify(C4_DATA) && /data-tick="0"/.test(s), `${pk.length} punkter, axeln från 0`); }
{ const s = las('v2-a3'), k = s.match(/data-vatten="kallt" data-pil="(\d+)"/), v = s.match(/data-vatten="varmt" data-pil="(\d+)"/);
  kolla('v2-a3 pilarna', k && v && +v[1] > 2 * +k[1] && (s.match(/data-atom="O"/g) || []).length === 20, `kallt ${k && k[1]}, varmt ${v && v[1]}, 20 vattenmolekyler`); }
{ const s = las('v1-b3'), v = (s.match(/data-ror="vatten"/g) || []).length, t = (s.match(/data-ror="tomt"/g) || []).length; kolla('v1-b3 rören', v === 5 && t === 5, `${v} med vatten, ${t} tomma`); }
for (const id of ['v2-a2', 'v2-b1', 'v2-c2', 'v2-c3', 'v2-d2', 'v2-d4', 'v3-a2', 'v3-a3', 'v3-a4', 'v3-b1', 'v3-b2', 'v3-b3', 'v3-b4', 'v3-c2', 'v3-c3', 'v3-c4', 'v1-b2', 'v3-c1']) {
  const s = las(id); kolla(`${id} utan pilar`, !/<polygon[^>]*points="[^"]*"[^>]*fill="#2d4a35"/.test(s) && !/data-rorelse/.test(s), 'punktfigur utan pilar'); }
console.log('minsta font-size per figur (efter textKrav):', Object.entries(MINSTA).map(([f, v]) => `${f.replace('.svg', '')} ${v}`).join(', '));
console.log(fel ? `${fel} FEL` : 'Alla kontroller OK.');
process.exit(fel ? 1 : 0);
