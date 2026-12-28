// bilder-svg-plugg-np-hu.js – de nationella provens bilder i Plugg inför slutprovet, Hållbar utveckling och kretslopp,
// ritade om i bokens stil (arbetsordern Plugg-HU 2026-12-28). Kör: node verktyg/bilder-svg-plugg-np-hu.js
//
//   np-vt15-9   Landskapet vid koppargruvan: älven, avfallshögarna och den planerade odlingsmarken        hu-1/bilder
//   np-vt18-4   Solrosen i genomskärning med konstgödselkulorna på markytan                                hu-1/bilder
//   np-vt17-3   Kväveatomens kretslopp: åskmolnet, kon, ärtväxten och trädet, och var rutorna 1–4 står     hu-2/bilder
//   np-vt13-6   Fosfatjonernas omlopp: Figur 1 (öppen ring med tillförsel och läckage), Figur 2 (sluten ring)
//               och de fyra faktorerna                                                                       hu-2/bilder
//   np-vt18-10  Ozonet ”Före utsläpp” och ”Efter utsläpp” med teckenförklaringen                            hu-2/bilder
//
// Beskrivningarna: raderna [BILD NP-…] i avskrifterna NP-HU-1.md och NP-HU-2.md, ritade efter de renderade provsidorna.
// Texterna i bilderna är provets, ordagrant. Det dekorativa är utelämnat eller förenklat: himlens färg, molnen och solen
// som enkla former; teckningarna i de fyra faktorrutorna i vt13-6 (grävmaskinen, reningsverket, traktorn, komposten)
// står inte med, bara rutornas rubriker. vt17-3 har rutornas text i övningsblocket (flervalet med en rad per ruta), så
// bilden har bara rutornas nummer där rutorna står i provet: kretsloppsstilens gröna cirklar med siffran (KOMPONENTER DEL
// 9, lib-kretslopp.js steg) och ”Ruta 1” … bredvid. Kretsloppsbilderna (vt17-3, vt13-6) har kretsloppsstilens former
// (lib-kretslopp.js: kon, molnen, granen, lövträdet, plantan) i halv storlek, eftersom bilden är 440 enheter bred.
// Avsteg: i vt13-6 är tillförseln vattnets blå och läckaget syrets röda (i provet turkos och laxrosa), och pilarna som går
// runt i ringarna är vita (i provet turkosa som tillförseln). Teckenförklaringen i vt18-10 står i två rader (i provet en,
// men ”Klormonoxidmolekyl” ryms inte i en femtedel av 440).
//
// Stil som bilder-svg-plugg-np-organisk.js: 440 enheter breda, text minst 14 (här 15), höjden högst 260, platt,
// transparent, Georgia-fallback, primitiverna och paletten ur lib-svg-bokstav.js, atomernas färger ur atommodeller.js
// (syre, klor) och landskapets ur lib-kretslopp.js. Kontrollen sist läser de skrivna filerna.
'use strict';
const path = require('path'), fs = require('fs');
const { INK, SIGN, SYRE, VATE, VATSKA, GRA, GUL, r2, txt, linje, rekt, pil, skrivare } = require('./lib-svg-bokstav.js');
const AM = require('./atommodeller.js');
const K = require('./lib-kretslopp.js');
const F = K.F;
const W = 440, FS = 15, MAXHOJD = 260;
const UT1 = path.join(__dirname, '..', 'kapitel', 'plugg', 'hallbar-utveckling', 'hu-1', 'bilder');
const UT2 = path.join(__dirname, '..', 'kapitel', 'plugg', 'hallbar-utveckling', 'hu-2', 'bilder');
const S1 = skrivare(UT1), S2 = skrivare(UT2);
const t2 = (x, y, t, extra = '') => txt(x, y, t, `font-size="${FS}" ${extra} data-etikett="1"`);
const LJUSGUL = '#f2e9b0';   // bilder-svg-materia.js FARG4.fluor, som i bilder-svg-plugg-np-organisk.js
const KLOR = AM.ATOMFARG.Cl, OX = AM.ATOMFARG.O;
// en halvstor del ur lib-kretslopp.js (formerna ritas i 880-skalan)
const halv = (x, y, s, inne) => `  <g transform="translate(${r2(x)} ${r2(y)}) scale(${s})">\n${inne}  </g>\n`;
// kretsloppsstilens steg i liten skala: grön cirkel med vit siffra och etiketten bredvid
const steg = (n, x, y, text, sida = 'h') => `  <circle cx="${x}" cy="${y}" r="11" fill="${F.cirkel}" data-steg="${n}"/>\n` +
  txt(x, y + 5.3, String(n), `font-size="${FS}" font-weight="bold" fill="${F.vit}"`) +
  t2(sida === 'h' ? x + 16 : x - 16, y + 5, text, `text-anchor="${sida === 'h' ? 'start' : 'end'}"`);

// ---------- vt15-9. Landskapet vid koppargruvan ----------
{
  const HH = 220;
  let ut = '';
  // berggrunden och marken (sluttar mot höger)
  ut += `  <path d="M0 196 L440 206 V220 H0Z" fill="${GRA}" data-del="berggrund"/>\n`;
  ut += `  <path d="M0 196 L440 206 L440 158 C380 158 300 160 240 160 L205 160 L198 134 L180 132 L176 116 L158 114 L150 100 L136 98 C110 74 80 56 62 56 C46 56 20 80 0 88Z" fill="${F.gras}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round" data-del="mark"/>\n`;
  ut += `  <path d="M42 64 C50 56 56 56 62 56 C70 56 80 60 88 66 L78 70 L70 64 L60 72 L52 66Z" fill="${F.vit}" stroke="${INK}" stroke-width="1" data-del="sno"/>\n`;
  // gruvans skärning: grå trappsteg
  ut += `  <path d="M136 98 L150 100 L158 114 L176 116 L180 132 L198 134 L205 160 L168 160 L160 140 L146 138 L140 120 L132 118Z" fill="${F.grund}" stroke="${INK}" stroke-width="1.2" data-del="gruva"/>\n`;
  // granarna på berget och de små plantorna på slätten
  [[40, 108, 22], [64, 98, 24], [88, 104, 22], [60, 130, 20], [100, 126, 22], [120, 112, 20]].forEach(([x, y, h]) => { ut += K.gran(x, y, h); });
  [[300, 160, 22], [330, 160, 20], [262, 162, 20]].forEach(([x, y, h]) => { ut += K.gran(x, y, h); });
  [[360, 159], [390, 160], [420, 160], [280, 166]].forEach(([x, y]) => { ut += halv(x, y, 0.35, K.planta(0, 0, 1)); });
  // älven: två grenar från berget som går ihop och rinner längs bildens botten till höger; bäcken genom skärningen
  ut += `  <path d="M60 110 C80 140 110 168 150 176 M84 104 C96 130 120 160 150 176 C230 186 330 190 444 192" fill="none" stroke="${VATSKA}" stroke-width="5" stroke-linecap="round" data-del="alv"/>\n`;
  ut += `  <path d="M144 120 C160 134 170 140 182 150 C192 160 200 168 210 178" fill="none" stroke="${VATSKA}" stroke-width="3" stroke-linecap="round" data-del="back"/>\n`;
  // avfallshögarna: mörka klumpar, en liten vid skärningens fot och en större intill älven
  const hog = (cx, cy, b, h) => { let s = ''; for (let r = 0; r < h; r++) for (let k = -b + r; k <= b - r; k++) s += `  <circle cx="${r2(cx + k * 5.2)}" cy="${r2(cy - r * 4.6)}" r="3" fill="${GRA}" stroke="${INK}" stroke-width="0.9"/>\n`; return `  <g data-del="avfallshog">\n${s}  </g>\n`; };
  ut += hog(186, 158, 2, 3) + hog(232, 180, 4, 4);
  // molnen med regn, solen
  ut += halv(30, 8, 0.45, K.moln(0, 0, 1, true) + K.moln(60, -10, 1, true)) + halv(200, 14, 0.4, K.moln(0, 0, 1));
  for (let k = 0; k < 6; k++) ut += linje(44 + k * 9, 40, 40 + k * 9, 56, GRA, 1.4);
  ut += `  <circle cx="406" cy="34" r="14" fill="${GUL}" stroke="${INK}" stroke-width="1.4" data-del="sol"/>\n`;
  for (let k = 0; k < 12; k++) { const v = k * Math.PI / 6; ut += linje(406 + 18 * Math.cos(v), 34 + 18 * Math.sin(v), 406 + 26 * Math.cos(v), 34 + 26 * Math.sin(v), INK, 1); }
  // etiketterna, provets text
  ut += t2(64, 152, 'Älv', 'text-anchor="middle"');
  ut += t2(222, 92, 'Avfallshögar från', 'text-anchor="middle"') + t2(222, 110, 'koppargruva', 'text-anchor="middle"');
  ut += pil(206, 116, 190, 144, INK, 1.4) + pil(232, 116, 234, 162, INK, 1.4);
  ut += t2(372, 106, 'Planerad', 'text-anchor="middle"') + t2(372, 124, 'odlingsmark', 'text-anchor="middle"') + pil(378, 130, 384, 154, INK, 1.4);
  S1.skriv('np-vt15-9.svg', W, HH, 'Ett landskap: ett berg med granar och en älv som rinner ner från berget, en koppargruva med avfallshögar intill älven, och längre ner längs älven en slätt med planerad odlingsmark. Regnmoln över berget och en sol.', ut);
}

// ---------- vt18-4. Solrosen och konstgödseln ----------
{
  const HH = 230, GY = 160;
  let ut = rekt(0, GY, W, 14, F.jord[2], 'data-del="ovre-lager"') + rekt(0, GY + 14, W, HH - GY - 14, F.jord[1], 'data-del="jord"');
  ut += linje(0, GY, W, GY, INK, 1.4, 'data-del="markyta"');
  // rötterna under stjälken
  const rot = [[0, 0, -18, 26], [0, 0, 16, 30], [0, 8, -26, 44], [0, 8, 24, 46], [0, 0, 0, 56], [-10, 16, -30, 30], [10, 18, 32, 34]];
  ut += `  <g data-del="rotter">\n` + rot.map(([a, b, c, d]) => `  <path d="M${220 + a} ${GY + 2 + b} Q${220 + (a + c) / 2 + 4} ${GY + 2 + (b + d) / 2} ${220 + c} ${GY + 2 + d}" fill="none" stroke="${F.ljus}" stroke-width="1.6" stroke-linecap="round"/>\n`).join('') + '  </g>\n';
  // stjälken, bladen och blomman
  ut += linje(220, GY, 220, 46, F.gran[0], 4, 'data-del="stjalk"');
  [[220, 140, 1], [220, 118, -1], [220, 96, 1], [220, 76, -1]].forEach(([x, y, s]) => { ut += `  <path d="M${x} ${y} C${x + s * 12} ${y - 14} ${x + s * 30} ${y - 10} ${x + s * 34} ${y + 6} C${x + s * 24} ${y + 8} ${x + s * 10} ${y + 6} ${x} ${y}Z" fill="${F.gran[1]}" stroke="${INK}" stroke-width="1" data-del="blad"/>\n`; });
  for (let k = 0; k < 16; k++) { const v = k * Math.PI / 8; ut += `  <ellipse cx="${r2(220 + 20 * Math.cos(v))}" cy="${r2(34 + 20 * Math.sin(v))}" rx="10" ry="4.5" transform="rotate(${r2(v * 180 / Math.PI)} ${r2(220 + 20 * Math.cos(v))} ${r2(34 + 20 * Math.sin(v))})" fill="${GUL}" stroke="${INK}" stroke-width="0.8"/>\n`; }
  ut += `  <circle cx="220" cy="34" r="13" fill="${F.stam}" stroke="${INK}" stroke-width="1" data-del="blomma"/>\n`;
  // konstgödselkulorna på markytan
  for (let x = 14; x < 440; x += 22) if (Math.abs(x - 220) > 6) ut += `  <circle cx="${x}" cy="${GY - 3}" r="3.2" fill="${F.vit}" stroke="${INK}" stroke-width="0.9" data-del="kula"/>\n`;
  ut += t2(20, 104, 'Konstgödsel', 'text-anchor="start"') + pil(70, 112, 98, 150, INK, 1.6);
  S1.skriv('np-vt18-4.svg', W, HH, 'En solros i genomskärning: blomman, stjälken med blad och rötterna i jorden. På markytan ligger små vita kulor av konstgödsel, och en pil från texten Konstgödsel pekar på en av dem.', ut);
}

// ---------- vt17-3. Kväveatomens kretslopp ----------
{
  const HH = 240, GY = 196;
  let ut = rekt(0, GY + 6, W, HH - GY - 6, F.jord[0], 'data-del="jord"') + `  <path d="M0 ${GY} C120 ${GY - 6} 260 ${GY + 8} 440 ${GY} V${GY + 8} H0Z" fill="${F.gras}" data-del="gras"/>\n`;
  // åskmolnet med regn och blixt
  ut += halv(14, 10, 0.5, K.moln(0, 0, 1, true) + K.moln(50, 16, 1, true));
  for (let k = 0; k < 6; k++) ut += linje(32 + k * 9, 52, 26 + k * 9, 72, K.VAG.kvave, 1.4);
  ut += `  <path d="M52 44 L44 66 L52 66 L44 90 L62 60 L54 60 L60 44Z" fill="${GUL}" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round" data-del="blixt"/>\n`;
  // kon, ärtväxten och trädet med rötterna i jorden
  ut += halv(76, GY + 2, 0.62, K.ko(0, 0, 1, 1));
  ut += halv(214, GY + 4, 0.75, K.planta(0, 0, 1)) + halv(234, GY + 4, 0.6, K.planta(0, 0, 1));
  ut += K.lovtrad(380, GY + 2, 0.9);
  ut += `  <path d="M380 ${GY + 4} l-10 18 M380 ${GY + 4} l2 22 M380 ${GY + 4} l11 16" fill="none" stroke="${F.ljus}" stroke-width="1.4" stroke-linecap="round"/>\n`;
  // rutornas nummer där rutorna står i provet
  ut += steg(1, 132, 40, 'Ruta 1') + steg(4, 316, 40, 'Ruta 4') + steg(2, 46, 118, 'Ruta 2') + steg(3, 204, 118, 'Ruta 3');
  S2.skriv('np-vt17-3.svg', W, HH, 'Ett landskap i genomskärning: ett åskmoln med regn och blixt, en ko som betar, en ärtväxt och ett träd med rötterna i jorden. Siffrorna 1–4 visar var rutorna 1–4 står: ruta 1 vid åskmolnet, ruta 2 vid kon, ruta 3 vid ärtväxten och ruta 4 vid trädet.', ut);
}

// ---------- vt13-6. Fosfatjonernas omlopp ----------
{
  const HH = 240, BLA = K.VAG.vatten, ROD = SYRE;
  const ring = (cx, cy, r, fran, till) => { const P = v => [r2(cx + r * Math.sin(v * Math.PI / 180)), r2(cy - r * Math.cos(v * Math.PI / 180))];
    const [x1, y1] = P(fran), [x2, y2] = P(till); return `  <path d="M${x1} ${y1} A${r} ${r} 0 ${till - fran > 180 ? 1 : 0} 1 ${x2} ${y2}" fill="none" stroke="${SIGN}" stroke-width="14" data-del="ring"/>\n`; };
  const runt = (cx, cy, r, v) => { const a = v * Math.PI / 180, b = (v + 22) * Math.PI / 180;
    return pil(cx + r * Math.sin(a), cy - r * Math.cos(a), cx + r * Math.sin(b), cy - r * Math.cos(b), F.vit, 1.8, 'data-del="runt"'); };
  const ut1 = (cx, cy, v) => { const a = v * Math.PI / 180; return pil(cx + 54 * Math.sin(a), cy - 54 * Math.cos(a), cx + 70 * Math.sin(a), cy - 70 * Math.cos(a), ROD, 3, 'data-del="lackage"'); };
  let ut = '';
  // teckenförklaringen
  ut += rekt(2, 8, 132, 54, 'none', `stroke="${SIGN}" stroke-width="1.4"`) + rekt(2, 70, 132, 54, 'none', `stroke="${SIGN}" stroke-width="1.4"`);
  ut += K.led([['M', 8, 20], ['Q', 18, 38, 36, 38]], BLA, 5) + t2(42, 31, 'Tillförsel av', 'text-anchor="start"') + t2(42, 49, 'fosfatjoner', 'text-anchor="start"');
  ut += K.led([['M', 8, 82], ['Q', 18, 100, 36, 100]], ROD, 5) + t2(42, 93, 'Läckage av', 'text-anchor="start"') + t2(42, 111, 'fosfatjoner', 'text-anchor="start"');
  // Figur 1: öppen ring, tillförsel in och läckage ut
  const C1 = [200, 70], C2 = [366, 70], R = 44;
  ut += ring(C1[0], C1[1], R, -60, 210);
  [-30, 50, 130].forEach(v => { ut += runt(C1[0], C1[1], R, v); });
  [15, 50, 90, 135, 175].forEach(v => { ut += ut1(C1[0], C1[1], v); });
  ut += K.led([['M', 140, 10], ['Q', 146, 38, 158, 44]], BLA, 6, 'data-del="tillforsel"');
  ut += t2(C1[0], C1[1] + 5, 'Figur 1', 'font-weight="bold"');
  // pilen mellan figurerna (ofylld)
  ut += `  <path d="M278 66 H298 V60 L310 70 L298 80 V74 H278Z" fill="${F.vit}" stroke="${INK}" stroke-width="1.2" data-del="till-figur-2"/>\n`;
  // Figur 2: sluten ring
  ut += `  <circle cx="${C2[0]}" cy="${C2[1]}" r="${R}" fill="none" stroke="${SIGN}" stroke-width="14" data-del="ring"/>\n`;
  [0, 60, 120, 180, 240, 300].forEach(v => { ut += runt(C2[0], C2[1], R, v); });
  ut += t2(C2[0], C2[1] + 5, 'Figur 2', 'font-weight="bold"');
  // faktorerna
  ut += t2(2, 168, 'Faktorer som påverkar mängden fosfatjoner i omlopp', 'text-anchor="start"');
  [[['Brytning av', 'fosfater']], [['Reningsverk']], [['Jordbruk']], [['Kompost']]].forEach(([rader], k) => {
    const x = 2 + k * 110;
    ut += rekt(x, 178, 106, 56, LJUSGUL, `stroke="${SIGN}" stroke-width="1.4" data-ruta="faktor"`);
    rader.forEach((r, i) => { ut += t2(x + 53, 200 + i * 18 + (rader.length === 1 ? 9 : 0), r); });
  });
  S2.skriv('np-vt13-6.svg', W, HH, 'Figur 1: en grön ring som inte är sluten, med tillförsel av fosfatjoner in i ringen och läckage av fosfatjoner ut från ringen. Figur 2: en sluten grön ring utan tillförsel och läckage. Under figurerna fyra faktorer som påverkar mängden fosfatjoner i omlopp: brytning av fosfater, reningsverk, jordbruk och kompost.', ut);
}

// ---------- vt18-10. Ozonet före och efter utsläpp ----------
// Lägena ur provsidan (skalan 0,3205 från provets bild, x − 22 och y − 15), atomerna r 6 som kulor med kontur.
{
  const s = 0.3205, X = x => r2((x - 22) * s), Y = y => r2((y - 15) * s), R = 6;
  const atom = (x, y, f) => `  <circle cx="${x}" cy="${y}" r="${R}" fill="${f}" stroke="${INK}" stroke-width="1"/>\n`;
  const O2 = (x, y) => `  <g data-molekyl="O2">\n${atom(x - 5.5, y, OX)}${atom(x + 5.5, y, OX)}  </g>\n`;
  const O = (x, y) => `  <g data-molekyl="O">\n${atom(x, y, OX)}  </g>\n`;
  const O3 = (x, y) => `  <g data-molekyl="O3">\n${atom(x - 5.5, y - 3, OX)}${atom(x + 5.5, y - 3, OX)}${atom(x, y + 6, OX)}  </g>\n`;
  const Cl = (x, y) => `  <g data-molekyl="Cl">\n${atom(x, y, KLOR)}  </g>\n`;
  const ClO = (x, y) => `  <g data-molekyl="ClO">\n${atom(x - 5.5, y, KLOR)}${atom(x + 5.5, y, OX)}  </g>\n`;
  const bage = (x1, y1, kx, ky, x2, y2, b = 3.2) => K.led([['M', X(x1), Y(y1)], ['Q', X(kx), Y(ky), X(x2), Y(y2)]], INK, b, 'data-pil="1"');
  let ut = rekt(1, 1, 213, 143, 'none', `stroke="${INK}" stroke-width="1.2"`) + rekt(226, 1, 213, 143, 'none', `stroke="${INK}" stroke-width="1.2"`);
  ut += t2(108, 22, 'Före utsläpp', 'font-weight="bold"') + t2(332, 22, 'Efter utsläpp', 'font-weight="bold"');
  // Före utsläpp
  ut += O2(X(338), Y(125)) + O2(X(488), Y(125)) + O(X(455), Y(268)) + O(X(516), Y(250)) + O2(X(614), Y(250)) + O(X(410), Y(346)) + O3(X(337), Y(392));
  ut += O(X(125), Y(297)) + O(X(184), Y(277)) + O2(X(278), Y(277));
  ut += bage(418, 140, 480, 165, 505, 225) + bage(530, 290, 520, 370, 405, 400) + bage(295, 378, 240, 360, 215, 305) + bage(232, 236, 245, 175, 290, 150);
  // Efter utsläpp
  ut += O2(X(1082), Y(135)) + O2(X(1220), Y(135)) + O(X(1240), Y(250)) + O(X(1165), Y(270)) + O2(X(1340), Y(250)) + O(X(1125), Y(346)) + O3(X(1040), Y(392));
  ut += Cl(X(792), Y(388)) + Cl(X(851), Y(408)) + O(X(781), Y(297)) + O(X(843), Y(282)) + O2(X(924), Y(292)) + ClO(X(790), Y(185)) + ClO(X(872), Y(185));
  ut += bage(1135, 140, 1195, 165, 1220, 218) + bage(1245, 290, 1235, 370, 1120, 400) + bage(995, 405, 950, 395, 898, 372);
  ut += pil(X(822), Y(350), X(815), Y(312), INK, 1.4) + pil(X(806), Y(248), X(799), Y(206), INK, 1.4);
  // teckenförklaringen i två rader
  ut += rekt(1, 154, 438, 68, 'none', `stroke="${INK}" stroke-width="1.2"`);
  const tf = (x, y, sym, t) => sym + t2(x + 30, y + 5, t, 'text-anchor="start"');
  ut += tf(10, 174, O2(22, 174), 'Syremolekyl') + tf(150, 174, O(166, 174), 'Syreatom') + tf(290, 174, O3(306, 172), 'Ozonmolekyl');
  ut += tf(10, 204, Cl(22, 204), 'Kloratom') + tf(150, 204, ClO(166, 204), 'Klormonoxidmolekyl');
  S2.skriv('np-vt18-10.svg', W, 224, 'Två rutor. Före utsläpp: ett slutet kretslopp där syremolekyler delas till syreatomer, syreatomer och syremolekyler bildar ozon, och ozonet delas igen till syremolekyler och syreatomer. Efter utsläpp: ozonet reagerar med kloratomer, och klormonoxidmolekyler bildas, så att kretsloppet inte är slutet. Under rutorna en teckenförklaring: syremolekyl, syreatom, ozonmolekyl, kloratom och klormonoxidmolekyl.', ut);
}

// ---------- kontrollen ----------
const fel = [];
for (const [mapp, fil] of [[UT1, 'np-vt15-9.svg'], [UT1, 'np-vt18-4.svg'], [UT2, 'np-vt17-3.svg'], [UT2, 'np-vt13-6.svg'], [UT2, 'np-vt18-10.svg']]) {
  const s = fs.readFileSync(path.join(mapp, fil), 'utf8'), vb = s.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  if (!vb || +vb[1] !== W || +vb[2] > MAXHOJD) fel.push(`${fil}: måtten ${vb ? vb[1] + ' × ' + vb[2] : '?'}`);
  // text inuti en halvstor grupp finns inte (formerna ur lib-kretslopp har ingen text)
  for (const m of s.matchAll(/font-size="([\d.]+)"/g)) if (+m[1] < FS) fel.push(`${fil}: text ${m[1]} < ${FS}`);
}
if (fel.length) { console.error('RÖTT\n  ' + fel.join('\n  ')); process.exitCode = 1; }
else console.log('GRÖNT 5 NP-bilder: 440 breda, högst 260 höga, texten minst 15');
