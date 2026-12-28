// bilder-svg-plugg-hu.js – bilderna till Plugg inför slutprovet, övningsböckerna för Hållbar utveckling och kretslopp
// (arbetsordern Plugg-HU 2026-12-28). Kör: node verktyg/bilder-svg-plugg-hu.js
//
//   oh1-8   En sjö i genomskärning: sänken av bly på botten, vattenväxter, småfisk och en gädda      hu-1/bilder
//   oh1-13  En sjö sedd uppifrån med en å in (300 kg fosfor per år) och en å ut (200 kg fosfor per år) hu-1/bilder
//   oh2-14  Östersjön som förenklad karta: åkrar och städer runt kusterna, älvar och döda bottnar       hu-2/bilder
//
// Beskrivningarna: [BILD ÖH1-x] och [BILD ÖH2-x] i doc/leveranser/plugg/Ovningsbok-HU-1-…md och -2-…md. Bilderna avslöjar
// aldrig svaret mer än beskrivningen: ÖH1-8 har inga pilar mellan blyet, växterna och fiskarna (vägen är det eleven ska
// förklara), ÖH1-13 skriver inte ut skillnaden 100 kg (13a) och ÖH2-14 namnger inga principer.
//
// Stil som Materias uppgiftsbilder (bilder-svg-plugg.js): 440 enheter breda, platt, transparent bakgrund, Georgia-fallback.
// Texten 15 enheter som de små bilderna i bilder-svg-miljoproblem.js (h4-c3, h4-c4); på sidan blir bilden högst 45 % av
// sidhöjden (js/bok-plugg/bok.css, .upg-bild), så höjden hålls till 300 och texten blir minst 12 px vid sidhöjden 617.
// Formerna är lånade ur bilder-svg-miljoproblem.js (fisken fisk2 i h4-d2, vassen i h4-c2, sjöns sediment i h4-c1,
// Östersjöns vatten i h4-c4) och ritade på samma sätt här, eftersom det skriptet skriver sina bilder när det laddas.
// Färger: lib-svg-bokstav.js (text, vatten #a8c4d8, grått) och lib-kretslopp.js (växternas gröna, sedimentet, vattnets
// och fosforns vägar). Ritade första gången (rapporteras): blysänket, gäddan, sjön sedd uppifrån och Östersjökartan.
'use strict';
const path = require('path'), fs = require('fs');
const { INK, VATE, VATSKA, GRA, KOL, r2, txt, linje, rekt, pil, skrivare } = require('./lib-svg-bokstav.js');
const K = require('./lib-kretslopp.js');
const F = K.F;
const W = 440, FS = 15, MAXHOJD = 300;
const UT1 = path.join(__dirname, '..', 'kapitel', 'plugg', 'hallbar-utveckling', 'hu-1', 'bilder');
const UT2 = path.join(__dirname, '..', 'kapitel', 'plugg', 'hallbar-utveckling', 'hu-2', 'bilder');
const S1 = skrivare(UT1), S2 = skrivare(UT2);
const t2 = (x, y, t, extra = '') => txt(x, y, t, `font-size="${FS}" ${extra} data-etikett="1"`);

// fisken som fisk2 i bilder-svg-miljoproblem.js (h4-d2): kropp, stjärt och öga; v = 1 åt höger, -1 åt vänster
function fisk(x, y, l, hk, fyll, v = 1, tag = '') {
  const h = l * hk, X = d => r2(x + v * d);
  return `  <g data-del="fisk" ${tag}>\n  <path d="M${X(l * 0.5)} ${r2(y)} C${X(l * 0.25)} ${r2(y - h * 0.8)} ${X(-l * 0.2)} ${r2(y - h * 0.62)} ${X(-l * 0.32)} ${r2(y)} C${X(-l * 0.2)} ${r2(y + h * 0.62)} ${X(l * 0.25)} ${r2(y + h * 0.8)} ${X(l * 0.5)} ${r2(y)}Z" fill="${fyll}" stroke="${INK}" stroke-width="1.4"/>\n` +
    `  <path d="M${X(-l * 0.3)} ${r2(y)} L${X(-l * 0.5)} ${r2(y - h * 0.5)} L${X(-l * 0.5)} ${r2(y + h * 0.5)}Z" fill="${fyll}" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/>\n` +
    `  <circle cx="${X(l * 0.32)}" cy="${r2(y - h * 0.12)}" r="2" fill="${INK}"/>\n  </g>\n`;
}
// gäddan: lång och smal med platt nos, ryggfenan långt bak och ljusa fläckar
function gadda(x, y, l, v = 1, tag = '') {
  const h = l * 0.17, X = d => r2(x + v * d);
  let ut = `  <g data-del="gadda" ${tag}>\n`;
  ut += `  <path d="M${X(-l * 0.22)} ${r2(y - h * 0.45)} L${X(-l * 0.3)} ${r2(y - h * 1.05)} L${X(-l * 0.12)} ${r2(y - h * 0.5)}Z" fill="${F.gran[1]}" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round"/>\n`;
  ut += `  <path d="M${X(l * 0.5)} ${r2(y + h * 0.05)} L${X(l * 0.36)} ${r2(y - h * 0.42)} C${X(l * 0.1)} ${r2(y - h * 0.62)} ${X(-l * 0.2)} ${r2(y - h * 0.55)} ${X(-l * 0.34)} ${r2(y)} C${X(-l * 0.2)} ${r2(y + h * 0.55)} ${X(l * 0.1)} ${r2(y + h * 0.6)} ${X(l * 0.36)} ${r2(y + h * 0.4)}Z" fill="${F.gran[1]}" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/>\n`;
  ut += `  <path d="M${X(-l * 0.32)} ${r2(y)} L${X(-l * 0.5)} ${r2(y - h * 0.75)} L${X(-l * 0.44)} ${r2(y)} L${X(-l * 0.5)} ${r2(y + h * 0.75)}Z" fill="${F.gran[1]}" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/>\n`;
  [[0.15, -0.2], [0.0, 0.15], [-0.12, -0.18], [0.27, 0.1], [-0.22, 0.12]].forEach(([dx, dy]) => { ut += `  <ellipse cx="${X(l * dx)}" cy="${r2(y + h * dy)}" rx="3.2" ry="1.8" fill="${F.lov[2]}"/>\n`; });
  ut += `  <circle cx="${X(l * 0.3)}" cy="${r2(y - h * 0.18)}" r="2.2" fill="${INK}"/>\n  </g>\n`;
  return ut;
}
// en vattenväxt: tre böjda stjälkar med smala blad, från botten (yb) och h uppåt
function vaxt(x, yb, h, tag = '') {
  let ut = `  <g data-del="vattenvaxt" ${tag}>\n`;
  [[-6, -4], [0, 0], [6, 5]].forEach(([dx, b], i) => {
    const top = yb - h * (i === 1 ? 1 : 0.78);
    ut += `  <path d="M${x + dx} ${yb} Q${x + dx + b} ${r2((yb + top) / 2)} ${x + dx - b / 2} ${r2(top)}" fill="none" stroke="${F.gran[0]}" stroke-width="2.2" stroke-linecap="round"/>\n`;
    for (let k = 1; k <= 3; k++) {
      const yy = r2(yb - (yb - top) * k / 4), s = k % 2 ? 1 : -1;
      ut += `  <ellipse cx="${r2(x + dx + s * 6)}" cy="${yy}" rx="7" ry="2.4" transform="rotate(${s * -30} ${r2(x + dx + s * 6)} ${yy})" fill="${F.lov[1]}" stroke="${F.gran[0]}" stroke-width="0.8"/>\n`;
    }
  });
  return ut + '  </g>\n';
}
// blysänket: en liten droppe med ögla överst, grått
const sanke = (x, yb, tag = '') => `  <g data-del="sanke" ${tag}>\n  <path d="M${x} ${yb - 11} C${x + 6} ${yb - 6} ${x + 6} ${yb} ${x} ${yb} C${x - 6} ${yb} ${x - 6} ${yb - 6} ${x} ${yb - 11}Z" fill="${GRA}" stroke="${INK}" stroke-width="1.2"/>\n` +
  `  <circle cx="${x}" cy="${yb - 13}" r="2" fill="none" stroke="${INK}" stroke-width="1.1"/>\n  </g>\n`;

// ---------- ÖH1-8. Blysänket i sjön ----------
// Sjön i genomskärning: ytan överst, botten som en båge med sediment (h4-c1). Sänkena ligger på botten till vänster,
// vattenväxterna växer upp från botten, småfiskarna simmar mellan växterna och gäddan längre ut. Etiketterna står i vattnet.
{
  const HH = 250, YT = 40;
  const botten = `M0 ${YT + 40} C40 ${YT + 150} 120 ${HH - 18} 220 ${HH - 16} C320 ${HH - 18} 400 ${YT + 150} 440 ${YT + 40}`;
  let ut = `  <path d="${botten} V${YT} H0Z" fill="${VATSKA}" data-del="sjo"/>\n`;
  ut += `  <path d="${botten} V${HH} H0Z" fill="${F.grund}" data-del="mark"/>\n`;
  ut += `  <path d="${botten}" fill="none" stroke="${F.berg[1]}" stroke-width="7" data-del="sediment"/>\n`;
  ut += linje(0, YT, W, YT, INK, 1.6, 'data-del="ytan"');
  // vattenväxterna från botten
  ut += vaxt(184, 228, 92) + vaxt(250, 232, 100) + vaxt(322, 220, 84);
  // sänkena på botten (botten vid x 96–136 ligger vid y ≈ 214–222)
  [[98, 216], [112, 219], [130, 222]].forEach(([x, y]) => { ut += sanke(x, y); });
  // småfiskarna mellan växterna, gäddan längre ut till höger
  ut += fisk(214, 152, 30, 0.42, F.ljus, 1) + fisk(282, 134, 28, 0.42, F.ljus, -1) + fisk(288, 180, 30, 0.42, F.ljus, 1);
  ut += gadda(366, 110, 104, -1);
  ut += t2(100, 182, 'sänken av bly', 'text-anchor="middle"') + linje(108, 187, 112, 202, INK, 1);
  ut += t2(70, 84, 'vattenväxter', 'text-anchor="start"') + linje(120, 90, 180, 150, INK, 1);
  ut += t2(232, 74, 'småfiskar', 'text-anchor="middle"') + linje(240, 80, 276, 126, INK, 1);
  ut += t2(366, 150, 'gädda', 'text-anchor="middle"');
  // (luften över ytan tas bort: bilden flyttas upp YT − 16)
  ut = `  <g transform="translate(0 ${16 - YT})">\n${ut}  </g>\n`;
  S1.skriv('oh1-8.svg', W, HH - (YT - 16), 'En sjö i genomskärning. På botten ligger tre sänken av bly. Vattenväxter växer upp från botten, småfiskar simmar mellan växterna och en gädda simmar längre ut i sjön.', ut);
}

// ---------- ÖH1-13. Fosforn i sjön ----------
// Sjön sedd uppifrån, en å in från vänster och en å ut till höger; längs åarna fosforns pil (lib-kretslopp, fosforns färg)
// med talen. Skillnaden (100 kg) står inte i bilden: den är uppgift 13a.
{
  const HH = 210, CX = 220, CY = 118;
  let ut = '';
  const a = (d, tag) => `  <path d="${d}" fill="none" stroke="${F.hav[1]}" stroke-width="14" stroke-linecap="round" ${tag}/>\n  <path d="${d}" fill="none" stroke="${VATSKA}" stroke-width="10" stroke-linecap="round"/>\n`;
  ut += a(`M-8 150 C40 140 70 100 130 110`, 'data-del="a-in"') + a(`M310 118 C360 126 390 160 448 150`, 'data-del="a-ut"');
  ut += `  <path d="M${CX - 104} ${CY} C${CX - 104} ${CY - 66} ${CX - 20} ${CY - 70} ${CX + 20} ${CY - 62} C${CX + 80} ${CY - 54} ${CX + 100} ${CY - 30} ${CX + 98} ${CY} C${CX + 96} ${CY + 46} ${CX + 40} ${CY + 66} ${CX - 10} ${CY + 62} C${CX - 70} ${CY + 58} ${CX - 104} ${CY + 40} ${CX - 104} ${CY}Z" fill="${VATSKA}" stroke="${F.hav[1]}" stroke-width="2" data-del="sjo"/>\n`;
  ut += t2(CX, CY + 6, 'sjön', 'font-style="italic"');
  ut += K.led([['M', 14, 118], ['C', 50, 108, 70, 82, 108, 82]], K.VAG.fosfor, 6, 'data-gren="in"');
  ut += K.led([['M', 330, 148], ['C', 370, 160, 396, 186, 432, 182]], K.VAG.fosfor, 6, 'data-gren="ut"');
  ut += t2(8, 28, 'in:', 'text-anchor="start" font-weight="bold"') + t2(8, 48, '300 kg fosfor per år', 'text-anchor="start"');
  ut += t2(432, 66, 'ut:', 'text-anchor="end" font-weight="bold"') + t2(432, 86, '200 kg fosfor per år', 'text-anchor="end"');
  ut += t2(60, 190, 'å in', 'text-anchor="middle" font-style="italic"') + t2(388, 132, 'å ut', 'text-anchor="middle" font-style="italic"');
  S1.skriv('oh1-13.svg', W, HH, 'En sjö sedd uppifrån. En å rinner in i sjön från vänster och för med sig 300 kg fosfor per år. En å rinner ut ur sjön till höger och för bort 200 kg fosfor per år.', ut);
}

// ---------- ÖH2-14. Östersjön (förenklad karta) ----------
// Konturerna i longitud och latitud (förenklade, 10–30° Ö, 53,8–61,2° N; Bottenhavet fortsätter norr om bildens kant).
// Projektion: x = (lon − 10) · 40,4 · cos 57°, y = (61,2 − lat) · 40,4. Land i papperets ljusa ton, hav i vattnets blå;
// åkrarna som små gröna fält, städerna som mörka rutor, älvarna i vattnets väg, de döda bottnarna som gråa fält med
// streckad kant. En teckenförklaring på land nere till höger (Litauen och Belarus).
{
  const HH = 300, KX = 40.4 * Math.cos(57 * Math.PI / 180), KY = 40.4;
  const P = ([lo, la]) => [r2((lo - 10) * KX), r2((61.2 - la) * KY)];
  const poly = (pts, attr) => `  <path d="M${pts.map(p => P(p).join(' ')).join(' L')}Z" ${attr}/>\n`;
  const ostersjon = [[12.72, 56.05], [12.92, 55.85], [13.0, 55.6], [12.85, 55.4], [13.35, 55.35], [14.2, 55.38], [14.35, 55.6], [14.2, 55.95],
    [14.75, 56.15], [15.6, 56.12], [16.3, 56.4], [16.4, 56.65], [16.5, 57.0], [16.6, 57.5], [16.7, 57.9], [16.75, 58.3], [16.9, 58.55],
    [17.5, 58.75], [18.0, 58.9], [18.4, 59.1], [18.9, 59.35], [18.85, 59.75], [18.6, 60.1], [18.3, 60.35], [17.6, 60.5], [17.2, 60.65],
    [17.3, 61.0], [17.2, 61.3], [21.5, 61.3], [21.45, 60.9], [21.3, 60.5], [21.6, 60.25], [22.0, 60.0], [22.9, 59.85], [23.5, 59.95],
    [24.3, 60.05], [25.0, 60.15], [26.0, 60.35], [27.0, 60.5], [28.5, 60.55], [29.4, 60.15], [30.2, 59.98], [30.2, 59.85], [29.0, 59.85],
    [28.0, 59.47], [27.0, 59.45], [26.0, 59.6], [25.0, 59.5], [24.3, 59.4], [23.5, 59.2], [23.45, 58.95], [23.6, 58.7], [23.8, 58.5],
    [24.5, 58.35], [24.35, 57.9], [24.4, 57.4], [24.1, 57.05], [23.6, 56.97], [23.1, 57.1], [22.6, 57.6], [22.6, 57.75], [21.7, 57.55],
    [21.5, 57.25], [21.0, 56.8], [21.0, 56.4], [21.05, 56.0], [21.1, 55.7], [21.15, 55.3], [20.95, 55.05], [20.5, 54.95], [20.0, 54.92],
    [19.6, 54.45], [19.0, 54.35], [18.6, 54.4], [18.5, 54.75], [17.5, 54.78], [16.5, 54.55], [15.5, 54.18], [14.6, 53.98], [14.2, 53.92],
    [13.8, 54.1], [13.65, 54.4], [13.4, 54.68], [13.1, 54.45], [12.5, 54.45], [12.1, 54.18], [11.5, 54.0], [11.0, 54.0], [10.85, 54.1],
    [11.1, 54.3], [10.2, 54.45], [9.9, 54.5], [9.9, 54.8], [10.9, 54.75], [11.5, 54.6], [11.9, 54.57], [12.15, 54.7], [12.5, 54.95],
    [12.3, 55.25], [12.2, 55.45], [12.6, 55.68], [12.55, 55.9], [12.6, 56.04]];
  const kattegatt = [[12.6, 56.04], [12.2, 56.12], [11.8, 56.0], [11.2, 55.95], [10.9, 56.3], [10.95, 56.45], [10.45, 56.55], [10.3, 56.9],
    [10.4, 57.3], [10.55, 57.6], [10.65, 57.75], [9.9, 57.9], [9.9, 59.0], [10.5, 59.05], [11.1, 59.0], [11.2, 58.6], [11.5, 58.2],
    [11.8, 57.9], [11.95, 57.65], [12.3, 57.2], [12.85, 56.65], [12.75, 56.25], [12.72, 56.05]];
  const oar = { gotland: [[18.1, 57.25], [18.7, 57.9], [19.35, 57.95], [18.9, 57.4], [18.55, 56.9], [18.2, 57.0]],
    oland: [[16.4, 56.2], [16.6, 56.25], [17.15, 57.35], [16.95, 57.35], [16.5, 56.6]],
    bornholm: [[14.7, 55.25], [14.9, 55.3], [15.15, 55.15], [15.0, 55.0], [14.75, 55.05]],
    saaremaa: [[21.8, 58.3], [22.3, 58.6], [23.3, 58.55], [23.0, 58.2], [22.1, 57.95]],
    hiiumaa: [[22.3, 58.85], [22.9, 59.1], [23.05, 58.85], [22.6, 58.7]],
    aland: [[19.6, 60.1], [20.3, 60.0], [20.5, 60.3], [19.9, 60.4], [19.5, 60.3]] };
  const DOD = '#8f9d8c';   // sedimentets grå (lib-kretslopp F.berg[1]), här de döda bottnarna
  const dod = [[20.2, 57.4, 0.75, 0.75], [17.9, 58.1, 0.35, 0.5], [15.9, 55.4, 0.55, 0.2], [19.4, 54.9, 0.4, 0.25], [25.0, 59.75, 1.6, 0.12], [19.8, 56.4, 0.45, 0.35]];
  const alvar = [[[19.0, 53.75], [18.85, 54.05], [18.95, 54.36]], [[14.75, 53.75], [14.5, 53.85], [14.3, 53.93]], [[23.2, 55.0], [22.0, 55.1], [21.2, 55.3]],
    [[26.2, 56.15], [25.0, 56.6], [24.1, 57.04]], [[28.1, 58.9], [28.05, 59.46]], [[15.9, 60.25], [16.8, 60.5], [17.3, 60.64]], [[26.8, 61.25], [26.9, 60.47]]];
  const stader = [[18.0, 59.33], [24.94, 60.2], [24.75, 59.4], [24.2, 56.93], [18.6, 54.3], [12.45, 55.68], [21.2, 55.71], [20.5, 54.68], [12.1, 54.05], [13.1, 55.62], [22.3, 60.47]];
  const akrar = [[13.6, 55.65], [14.0, 55.5], [11.6, 54.75], [11.8, 55.4], [17.0, 54.3], [18.0, 54.15], [15.6, 53.95], [22.3, 56.6], [25.6, 59.15], [26.6, 59.2],
    [23.0, 60.42], [16.2, 58.35], [17.7, 59.9], [16.1, 56.9], [12.9, 54.2], [21.6, 57.0]];
  let ut = rekt(0, 0, W, HH, VATE, 'data-del="land"');
  ut += poly(ostersjon, `fill="${VATSKA}" stroke="${F.hav[1]}" stroke-width="1.2" stroke-linejoin="round" data-del="ostersjon"`);
  ut += poly(kattegatt, `fill="${VATSKA}" stroke="${F.hav[1]}" stroke-width="1.2" stroke-linejoin="round" data-del="kattegatt"`);
  for (const [n, o] of Object.entries(oar)) ut += poly(o, `fill="${VATE}" stroke="${F.hav[1]}" stroke-width="1" data-o="${n}"`);
  for (const [lo, la, rlo, rla] of dod) { const [x, y] = P([lo, la]); ut += `  <ellipse cx="${x}" cy="${y}" rx="${r2(rlo * KX)}" ry="${r2(rla * KY)}" fill="${DOD}" stroke="${INK}" stroke-width="1" stroke-dasharray="4 3" data-del="dod-botten"/>\n`; }
  for (const a of alvar) ut += `  <path d="M${a.map(p => P(p).join(' ')).join(' L')}" fill="none" stroke="${K.VAG.vatten}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" data-del="alv"/>\n`;
  for (const p of akrar) { const [x, y] = P(p); ut += [[-6, -3], [4, 1]].map(([dx, dy]) => rekt(x + dx - 4.5, y + dy - 3, 9, 6, F.lov[2], `stroke="${F.gras}" stroke-width="0.8" data-del="aker"`)).join(''); }
  for (const p of stader) { const [x, y] = P(p); ut += rekt(x - 3.5, y - 3.5, 7, 7, KOL, 'data-del="stad"'); }
  ut += t2(178, 214, 'Östersjön', 'font-style="italic"');
  // teckenförklaringen
  const LX = 300, LY = 214, RAD = 21;
  ut += rekt(LX - 8, LY - 16, 146, 4 * RAD + 10, VATE, `stroke="${INK}" stroke-width="1" rx="4" data-del="forklaring"`);
  ut += rekt(LX, LY - 7, 9, 6, F.lov[2], `stroke="${F.gras}" stroke-width="0.8"`) + rekt(LX + 8, LY - 3, 9, 6, F.lov[2], `stroke="${F.gras}" stroke-width="0.8"`) + t2(LX + 26, LY + 2, 'åkrar', 'text-anchor="start"');
  ut += rekt(LX + 4, LY + RAD - 7, 7, 7, KOL) + t2(LX + 26, LY + RAD + 2, 'städer', 'text-anchor="start"');
  ut += linje(LX, LY + 2 * RAD - 3, LX + 18, LY + 2 * RAD - 3, K.VAG.vatten, 2.4) + t2(LX + 26, LY + 2 * RAD + 2, 'älvar', 'text-anchor="start"');
  ut += `  <ellipse cx="${LX + 9}" cy="${LY + 3 * RAD - 3}" rx="9" ry="5" fill="${DOD}" stroke="${INK}" stroke-width="1" stroke-dasharray="4 3"/>\n` + t2(LX + 26, LY + 3 * RAD + 2, 'döda bottnar', 'text-anchor="start"');
  S2.skriv('oh2-14.svg', W, HH, 'En förenklad karta över Östersjön. Runt kusterna finns åkrar och städer, och flera älvar rinner ut i havet. Områden med döda bottnar är markerade i de djupa delarna av havet och i Finska viken.', ut);
}

// ---------- kontrollen: måtten och textens storlek ur de skrivna filerna ----------
const fel = [];
for (const [mapp, fil] of [[UT1, 'oh1-8.svg'], [UT1, 'oh1-13.svg'], [UT2, 'oh2-14.svg']]) {
  const s = fs.readFileSync(path.join(mapp, fil), 'utf8'), vb = s.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  if (!vb || +vb[1] !== W || +vb[2] > MAXHOJD) fel.push(`${fil}: måtten ${vb ? vb[1] + ' × ' + vb[2] : '?'}`);
  for (const m of s.matchAll(/font-size="([\d.]+)"/g)) if (+m[1] < FS) fel.push(`${fil}: text ${m[1]} < ${FS}`);
}
if (fel.length) { console.error('RÖTT\n  ' + fel.join('\n  ')); process.exitCode = 1; }
else console.log('GRÖNT 3 bilder (oh1-8, oh1-13, oh2-14): 440 breda, högst 300 höga, texten minst 15');
