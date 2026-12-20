// bilder-svg-syror-estrar.js – SVG-bilderna till Organisk kemi 5 "Organiska syror och estrar" (arbetsorder 2026-09-18;
// specar i doc/leveranser/syror-och-estrar/original/dk5-bildspecar.md). Skriver till kapitel/organisk-kemi/delkapitel/syror-och-estrar/img/.
// Kör: node verktyg/bilder-svg-syror-estrar.js
//
//   k5-l1  Etan, etanol och etansyra   1.1   k5-l5  Myrsyra och ättiksyra       2.1   k5-l8   Estrar och deras dofter   3.1
//   k5-l2  Karboxylgruppen             1.1   k5-l6  Syrorna efter kedjelängd    2.2   k5-l9   Esterbildningen           3.2
//   k5-l3  Etanol oxideras             1.2   k5-l7  Smörsyra i två sammanhang   2.3   k5-l10  Fettmolekylen             3.3
//   k5-l4  Svag syra i vatten          1.3
//
// Palett: konturer/text #2d4a35, signaturfärg #5a9668, kol #3a3a3a, syre #C0392B, väte #f5f0e4, vätska #a8c4d8, grått #8A8A8A,
// markering #e8c547. Bokstavsstil (KOMPONENTER 9.5). Två signaler: syre rött; karboxylgruppen inringad med tunn linje i
// signaturfärg (L1, L2, L5, L6, L7, L9). Kontrollerna sist körs på samma molekyldata som ritats (L9: syran lämnar OH, alkoholen H).
//
// Arbetsordern Kap2-D5 A–D (2026-12-20), markörerna i doc/leveranser/syror-och-estrar/Kap2-D5-*.md:
//   ändrade: k5-l3 etanol + syrgas → ättiksyra + vatten, pilen ”reagerar med syre”, syrgasens två syreatomer gulmarkerade
//   hela vägen (raden ”molekylen tar upp syre …” borta) · k5-l4 vätejon H⁺ i stället för H₃O⁺, enkelpil, noten om båda hållen
//   borta · k5-l6 ”Används till” (myrsyra, propionsyra, smörsyra) · k5-l8 Isopentylacetat · k5-l9 CH₃COOCH₂CH₃ och → (pilen
//   valbar i lib-kondensation.js, M3 och M7 har kvar ⇌) · k5-l10 ordreaktionen med ”tre vattenmolekyler”.
//   nya: k5-a1 ättiksyra lämnar en vätejon · k5-a2 laddningen i acetatjonen (modell) · k5-b1 de fyra första syrorna (tabell)
//   · k5-c2 nitroglycerin bildas · k5-c3 polyester (modell) · k5-d1 ett salt av en organisk syra · k5-d2 förtvålning
//   · k5-d3 tvålens jon · k5-d5 så tar tvål bort fett · k5-d6 en micell (modell). Tensiden ritas som Materias m7-c3/c4:
//   runt huvud i signaturfärg, sicksackad svans i textfärg. Fett gult (markeringsfärgen), vattenmolekyler som V i vätskefärg
//   (som Alkoholer k4-k7/k8). Kväve i NO₂ i textfärg (kvävets blå hör till delkapitel 6). k5-l1, l2, l5, l7 oförändrade.
'use strict';
const fs = require('fs'), path = require('path');
const ROT = path.join(__dirname, '..');
const UT = path.join(ROT, 'kapitel', 'organisk-kemi', 'delkapitel', 'syror-och-estrar', 'img');
// primitiver och molekylmodell delade sedan 2026-09-19 (lib-svg-bokstav.js, lyfta härifrån – bilderna byggs byte-identiskt)
const B = require('./lib-svg-bokstav.js');
const { INK, SIGN, KOL, SYRE, VATE, VATSKA, GRA, GUL, FONT, r2, txt, sub, formelO, linje, cirkel, ellips, rekt, pil, DX, DY, FS, molekyl, kedja, H, OH, Odbl, rita, stub, rakna, bindTal, grannar } = B;
const SK = B.skrivare(UT); const skriv = SK.skriv;
const KOND = require('./lib-kondensation.js');
// standardmolekyler
function etan(x0, y) { const m = molekyl(); const [c1, c2] = kedja(m, 2, x0, y); H(m, c1, 0, -DY); H(m, c1, 0, DY); H(m, c1, -DX, 0); H(m, c2, 0, -DY); H(m, c2, 0, DY); H(m, c2, DX, 0); return m; }
function etanol(x0, y, extra = {}) { const m = molekyl(); const [c1, c2] = kedja(m, 2, x0, y); H(m, c1, 0, -DY); H(m, c1, 0, DY); H(m, c1, -DX, 0); H(m, c2, 0, -DY, extra.h1 || {}); H(m, c2, 0, DY, extra.h2 || {}); const [o, h] = OH(m, c2, DX, 0); m.o = o; m.oh = h; m.c2 = c2; return m; }
// etansyra CH3–C(=O)–OH: c2 med dubbelbundet O uppåt och OH åt höger
function etansyra(x0, y) { const m = molekyl(); const [c1, c2] = kedja(m, 2, x0, y); H(m, c1, 0, -DY); H(m, c1, 0, DY); H(m, c1, -DX, 0); m.od = Odbl(m, c2, 0, -DY); const [o, h] = OH(m, c2, DX, 0); m.o = o; m.oh = h; m.c2 = c2; m.c1 = c1; return m; }
function myrsyra(x0, y) { const m = molekyl(); const c = m.atom('C', x0, y); H(m, c, -DX, 0); m.od = Odbl(m, c, 0, -DY); const [o, h] = OH(m, c, DX, 0); m.o = o; m.oh = h; m.c = c; return m; }
function smorsyra(x0, y) { const m = molekyl(); const cs = kedja(m, 4, x0, y); H(m, cs[0], -DX, 0); for (let i = 0; i < 3; i++) { H(m, cs[i], 0, -DY); H(m, cs[i], 0, DY); } m.od = Odbl(m, cs[3], 0, -DY); const [o, h] = OH(m, cs[3], DX, 0); m.o = o; m.oh = h; m.ck = cs[3]; m.cs = cs; return m; }
// ester CH3–C(=O)–O–CH2–CH3: syrans kolatom c2, esterbindning c2–o (o från alkoholen), sedan CH2–CH3
function ester(x0, y) {
  const m = molekyl(); const c1 = m.atom('C', x0, y), c2 = m.atom('C', x0 + DX, y); m.bond(c1, c2);
  H(m, c1, 0, -DY); H(m, c1, 0, DY); H(m, c1, -DX, 0); m.od = Odbl(m, c2, 0, -DY);
  const o = m.atom('O', x0 + 2 * DX, y); m.bond(c2, o, 1, { farg: SIGN, bredd: 3.2, mark: 'esterbindning' });
  const c3 = m.atom('C', x0 + 3 * DX, y), c4 = m.atom('C', x0 + 4 * DX, y); m.bond(o, c3); m.bond(c3, c4);
  H(m, c3, 0, -DY); H(m, c3, 0, DY); H(m, c4, 0, -DY); H(m, c4, 0, DY); H(m, c4, DX, 0);
  m.c2 = c2; m.o = o; m.c3 = c3; return m;
}
// ring runt karboxylgruppen: kolatom c, dubbelbundet O upp, O och H åt höger → ellips
const karboxylRing = (m, c, tag = '') => { const a = m.atomer[c]; return ellips(a.x + DX, a.y - DY * 0.45, DX * 1.45, DY * 1.35, `data-ring="karboxyl" ${tag}`); };
const ohRing = (m, o, tag = '') => { const a = m.atomer[o]; return ellips(a.x + DX / 2, a.y, DX * 0.95, 20, `data-ring="hydroxyl" ${tag}`); };

// ---------- L1. Etan, etanol och etansyra (1.1) ----------
{
  // Textstorleken på sidan (2026-12-20): pilrubrikerna i 17,5 behöver plats – etansyran flyttad åt höger (770 → 815) och
  // den andra pilen börjar efter etanolens ring
  const W = 1000, HH = 330, y = 130, X = [95, 425, 815], PF = 'font-size="17.5" font-style="italic"';
  let ut = '';
  const m1 = etan(X[0], y), m2 = etanol(X[1], y), m3 = etansyra(X[2], y);
  ut += rita(m1, { tag: 'data-molekyl="etan"' });
  ut += rita(m2, { tag: 'data-molekyl="etanol"' }) + ohRing(m2, m2.o, 'data-molekyl="etanol"');
  ut += rita(m3, { tag: 'data-molekyl="etansyra"' }) + karboxylRing(m3, m3.c2, 'data-molekyl="etansyra"');
  const under = (x, grupp, namn, f) => txt(x, 218, grupp, `font-size="14" font-style="italic" fill="${SIGN}"`) + txt(x, 246, namn, 'font-size="17" font-weight="bold"') + txt(x, 272, formelO(f), 'font-size="17"');
  ut += under(X[0] + DX / 2, 'kolväte', 'etan', 'C₂H₆') + under(X[1] + DX / 2, 'alkohol', 'etanol', 'C₂H₅OH') + under(X[2] + DX / 2, 'organisk syra', 'etansyra', 'CH₃COOH');
  ut += pil(X[0] + 2.2 * DX + 6, y, X[1] - 1.3 * DX - 6, y, INK, 1.6) + txt((X[0] + 2.2 * DX + X[1] - 1.3 * DX) / 2, y - 14, '+ en syreatom', PF);
  const P2 = X[1] + 3.45 * DX + 8, mitt2 = (P2 + X[2] - 1.3 * DX - 6) / 2;
  ut += pil(P2, y, X[2] - 1.3 * DX - 6, y, INK, 1.6) + txt(mitt2, y - 34, '+ en syreatom,', PF) + txt(mitt2, y - 12, '− två väteatomer', PF);
  ut += txt(W / 2, HH - 14, 'samma två kolatomer – det som skiljer är hur mycket syre som sitter på', 'font-size="14" font-style="italic"');
  skriv('k5-l1.svg', W, HH, 'Tre molekyler i rad med två kolatomer vardera. Etan utan syre, etanol med en OH-grupp inringad, etansyra med en karboxylgrupp inringad där en syreatom är dubbelbunden', ut);
}

// ---------- L2. Karboxylgruppen (1.1) ----------
{
  const W = 760, HH = 380, x = 400, y = 190, S = 1.5;
  let ut = '';
  const m = molekyl(); const c = m.atom('C', x, y); const od = Odbl(m, c, 0, -DY * S); const [o, h] = OH(m, c, DX * S, 0); const r = m.atom('R', x - DX * S, y, { farg: GRA });
  m.bond(c, r, 1);
  // "resten av molekylen" som ruta i stället för R-bokstav
  const molSvg = rita(m, { tag: 'data-molekyl="karboxyl"', fontsize: FS * 1.4 }).replace(/<text[^>]*data-atom="R"[^>]*>R<\/text>\n/, '');
  ut += rekt(x - DX * S - 70, y - 22, 96, 44, VATE, `rx="6" stroke="${GRA}" stroke-width="1.4" data-del="rest"`) + txt(x - DX * S - 22, y - 2, 'resten av', `font-size="12" fill="${GRA}"`) + txt(x - DX * S - 22, y + 13, 'molekylen', `font-size="12" fill="${GRA}"`);
  ut += molSvg;
  ut += ellips(x + DX * S * 0.85, y - DY * S * 0.45, DX * S * 1.45, DY * S * 1.25, 'data-ring="karboxyl"');
  ut += linje(x + 20, y - DY * S - 6, x + 120, y - DY * S - 40, GRA, 1, 'stroke-dasharray="3 3"') + txt(x + 126, y - DY * S - 44, 'dubbelbunden syreatom', 'font-size="13" font-style="italic" text-anchor="start"');
  ut += linje(x + DX * S * 1.5, y + 18, x + DX * S * 1.5 + 30, y + 70, GRA, 1, 'stroke-dasharray="3 3"') + txt(x + DX * S * 1.5 + 34, y + 84, 'hydroxylgrupp', 'font-size="13" font-style="italic" text-anchor="start"');
  ut += txt(x - 20, y + 62, '2 + 1 + 1 = 4 bindningar', `font-size="14" font-weight="bold" fill="${SIGN}" data-raknare="4"`);
  ut += txt(W / 2, HH - 14, 'alla fyra bindningarna är upptagna – därför sitter gruppen alltid i änden', 'font-size="14" font-style="italic"');
  skriv('k5-l2.svg', W, HH, 'Karboxylgruppen förstorad. Kolatomen har två streck upp till en syreatom, ett streck till en hydroxylgrupp och ett streck till resten av molekylen', ut);
}

// ---------- L3. Ättiksyra bildas när etanol reagerar med syre (1.2) ----------
const L3 = {};
{
  // etanol + syrgas → ättiksyra + vatten (förebild SK s. 133–134); syrgasens två syreatomer har samma gula markering som
  // den nya syreatomen i ättiksyran och syret i vattnet, så att de kan följas
  const W = 900, HH = 290, y = 130;
  let ut = '';
  const fran = a => { a.bak = cirkel(a.x, a.y, 15, GUL, 'none', 0, 'fill-opacity="0.6" data-fran="syrgas"'); };
  const m1 = etanol(70, y); ut += rita(m1, { tag: 'data-molekyl="etanol"' });
  ut += txt(245, y + 8, '+', 'font-size="22"');
  const o2 = molekyl(); const oa = o2.atom('O', 280, y), ob = o2.atom('O', 280 + DX, y); o2.bond(oa, ob, 2); fran(o2.atomer[oa]); fran(o2.atomer[ob]);
  ut += rita(o2, { tag: 'data-molekyl="syrgas"' });
  ut += pil(362, y, 506, y, INK, 2.5) + txt(434, y - 14, 'reagerar med syre', 'font-size="15" font-weight="bold"');
  const m2 = etansyra(590, y); fran(m2.atomer[m2.od]); ut += rita(m2, { tag: 'data-molekyl="etansyra"' });
  ut += txt(768, y + 8, '+', 'font-size="22"');
  const w = molekyl(); const wo = w.atom('O', 830, y - 8); H(w, wo, -30, 22); H(w, wo, 30, 22); fran(w.atomer[wo]);
  ut += rita(w, { tag: 'data-molekyl="vatten"' });
  const under = (x, namn, f, k) => txt(x, 222, namn, `font-size="16" font-weight="bold" data-rad="${k}"`) + txt(x, 248, formelO(f), 'font-size="16"');
  ut += under(116, 'etanol', 'C₂H₅OH', 'etanol') + under(303, 'syrgas', 'O₂', 'syrgas') + under(636, 'ättiksyra', 'CH₃COOH', 'etansyra') + under(830, 'vatten', 'H₂O', 'vatten');
  L3.m = { etanol: m1, syrgas: o2, etansyra: m2, vatten: w };
  skriv('k5-l3.svg', W, HH, 'Etanol och syrgas till vänster, ättiksyra och vatten till höger. Syreatomerna från syrgasen är markerade och hamnar i ättiksyran och i vattnet.', ut);
}

// ---------- L4. Svag syra i vatten (1.3) ----------
{
  // Textstorleken på sidan (Joachim 2026-12-20): bägaren bredare och rutan smalare, så att figuren blir 790 bred och
  // molekylerna kan ritas i 14 (11 tidigare, 900 bred) – ingen text mindre än i k5-l8 på sidan
  const W = 790, HH = 440, BX = 30, BY = 40, BW = 500, BH = 300, FM = 14;
  let ut = '';
  // bägare
  ut += `  <path d="M${BX} ${BY} L${BX} ${BY + BH} Q${BX} ${BY + BH + 18} ${BX + 18} ${BY + BH + 18} L${BX + BW - 18} ${BY + BH + 18} Q${BX + BW} ${BY + BH + 18} ${BX + BW} ${BY + BH} L${BX + BW} ${BY}" fill="none" stroke="${INK}" stroke-width="2.4"/>\n`;
  ut += `  <path d="M${BX + 3} ${BY + 50} L${BX + 3} ${BY + BH} Q${BX + 3} ${BY + BH + 15} ${BX + 18} ${BY + BH + 15} L${BX + BW - 18} ${BY + BH + 15} Q${BX + BW - 3} ${BY + BH + 15} ${BX + BW - 3} ${BY + BH} L${BX + BW - 3} ${BY + 50} Z" fill="${VATSKA}" fill-opacity="0.45" data-del="vatska"/>\n`;
  // små figurer: hel molekyl = CH₃ + inringat COOH; jon = CH₃ + inringat COO⁻; vätejon = H⁺ (till 2026-12-20 oxoniumjon H₃O⁺)
  const hel = (x, y) => `  <g data-part="hel" transform="translate(${x} ${y})">\n    <text x="-21" y="6" font-size="${FM}" fill="${INK}" text-anchor="middle" ${FONT}>${sub('CH₃')}</text>\n    <ellipse cx="23" cy="0" rx="28" ry="13" fill="none" stroke="${SIGN}" stroke-width="1"/>\n    <text x="23" y="5" font-size="${FM}" text-anchor="middle" ${FONT}><tspan fill="${INK}">C</tspan><tspan fill="${SYRE}">OOH</tspan></text>\n  </g>\n`;
  const jon = (x, y) => `  <g data-part="jon" transform="translate(${x} ${y})">\n    <text x="-21" y="6" font-size="${FM}" fill="${INK}" text-anchor="middle" ${FONT}>${sub('CH₃')}</text>\n    <ellipse cx="21" cy="0" rx="26" ry="13" fill="none" stroke="${SIGN}" stroke-width="1"/>\n    <text x="21" y="5" font-size="${FM}" text-anchor="middle" ${FONT}><tspan fill="${INK}">C</tspan><tspan fill="${SYRE}">OO</tspan><tspan font-size="10" dy="-6">−</tspan></text>\n  </g>\n`;
  const vatejon = (x, y) => `  <g data-part="vatejon" transform="translate(${x} ${y})">\n    <text x="0" y="5" font-size="${FM}" text-anchor="middle" ${FONT}><tspan fill="${INK}">H</tspan><tspan font-size="10" dy="-6">+</tspan></text>\n  </g>\n`;
  const pos = [[150, 120], [230, 105], [310, 125], [400, 110], [470, 135], [170, 175], [260, 165], [350, 180], [440, 185], [140, 230], [220, 225], [300, 240], [390, 230], [480, 245], [160, 290], [250, 300], [340, 295], [430, 310], [200, 330], [290, 340]];
  // platserna från 2026-09-18 (bägaren 90–530), utdragna till den bredare bägaren
  const px = x => BX + (x - 90) * BW / 440;
  pos.forEach(([x, y]) => { ut += hel(px(x), y); });
  ut += jon(478, 276) + vatejon(px(120), 320);   // jonen 2026-12-20 flyttad från (px(490), 290): krockade med molekylen nedanför
  // förklaringsruta
  const RX = 548, RW = 228, RM = RX + RW / 2;
  ut += rekt(RX, 120, RW, 90, VATE, `rx="8" stroke="${INK}" stroke-width="1.2"`) + txt(RM, 156, 'hela molekyler: de flesta', 'font-size="15" font-weight="bold"') + txt(RM, 186, 'joner: några få', 'font-size="15" font-weight="bold"');
  ut += txt(RM, 238, '20 hela molekyler', `font-size="${FM}" font-style="italic" fill="${GRA}"`) + txt(RM, 258, '1 acetatjon + 1 vätejon', `font-size="${FM}" font-style="italic" fill="${GRA}"`);
  // reaktionsformeln med enkelpil (till 2026-12-20: CH₃COOH + H₂O ⇌ CH₃COO⁻ + H₃O⁺ och noten ”går åt båda hållen samtidigt”)
  const fy = 405;
  ut += txt(220, fy + 6, formelO('CH₃COOH'), 'font-size="20" data-formel="vanster"') + pil(296, fy, 356, fy, INK, 1.8, 'data-pil="reaktion"') + txt(460, fy + 6, formelO('CH₃COO⁻') + ' + H<tspan font-size="0.7em" dy="-0.45em">+</tspan>', 'font-size="20" data-formel="hoger"');
  skriv('k5-l4.svg', W, HH, 'Ett bägarglas med ättiksyra i vatten. Tjugo hela syramolekyler simmar omkring, och bara en har avgett sin vätejon. Bredvid står reaktionsformeln', ut);
}

// ---------- L5. Myrsyra och ättiksyra (2.1) ----------
{
  const W = 860, HH = 330, y = 130;
  let ut = '';
  const m1 = myrsyra(200, y); ut += rita(m1, { tag: 'data-molekyl="myrsyra"' });
  ut += ellips(200 + DX * 0.5, y - DY * 0.45, DX * 2.1, DY * 1.45, 'data-ring="karboxyl" data-molekyl="myrsyra"');
  const m2 = etansyra(560, y); ut += rita(m2, { tag: 'data-molekyl="attiksyra"' }) + karboxylRing(m2, m2.c2, 'data-molekyl="attiksyra"');
  ut += `  <ellipse cx="554" cy="${y}" rx="${DX * 0.92}" ry="${DY * 1.4}" fill="none" stroke="${GRA}" stroke-width="1.2" stroke-dasharray="5 4" data-ring="kolkedja"/>\n` + txt(560 - DX * 0.2, y + DY * 1.4 + 18, 'kolkedja', `font-size="12" font-style="italic" fill="${GRA}"`);
  ut += txt(220, 232, 'metansyra', 'font-size="17" font-weight="bold"') + txt(220, 254, 'myrsyra · HC' + `<tspan fill="${SYRE}">OOH</tspan>`, 'font-size="15"');
  ut += txt(583, 232, 'etansyra', 'font-size="17" font-weight="bold"') + txt(583, 254, 'ättiksyra · ' + formelO('CH₃COOH'), 'font-size="15"');
  ut += txt(W / 2, HH - 14, 'hos myrsyra finns ingen kolkedja alls', 'font-size="14" font-style="italic"');
  skriv('k5-l5.svg', W, HH, 'Myrsyra till vänster med en enda kolatom som helt ligger inom den inringade karboxylgruppen. Ättiksyra till höger där en kolatom ligger utanför ringen', ut);
}

// ---------- L6. Syrorna efter kedjelängd (2.2) ----------
{
  const W = 960, HH = 400, AY = 150, SEG = 12, X = [80, 240, 400, 560, 700];
  let ut = '';
  const syror = [['myrsyra', 1, 'vätska', 'myrornas försvar, djurfoder'], ['ättiksyra', 2, 'vätska', 'vinäger, konservering'], ['propionsyra', 3, 'vätska', 'mot mögel'], ['smörsyra', 4, 'vätska', 'härsket smör'], ['stearinsyra', 18, 'fast', 'stearinljus']];
  // skalan med avbrott mellan 4 och 5
  ut += linje(40, AY + 60, X[3] + 90, AY + 60, INK, 1.4) + linje(X[4] - 30, AY + 60, W - 30, AY + 60, INK, 1.4);
  ut += linje(X[3] + 100, AY + 68, X[3] + 110, AY + 52, INK, 1.4, 'data-avbrott="1"') + linje(X[3] + 110, AY + 68, X[3] + 120, AY + 52, INK, 1.4, 'data-avbrott="1"');
  syror.forEach(([namn, n, till, anv], i) => {
    const x = X[i];
    // karboxylgruppen: inringad symbol COOH (identisk i alla fem)
    // (textstorleken på sidan, Joachim 2026-12-20: COOH 17 i en större ring, texterna 17 och raderna glesare)
    ut += ellips(x, AY, 36, 18, `data-ring="karboxyl" data-syra="${namn}"`) + txt(x, AY + 6, `<tspan fill="${INK}">C</tspan><tspan fill="${SYRE}">OOH</tspan>`, `font-size="17" data-syra="${namn}"`);
    // myrsyran: väteatomen före den inringade karboxylgruppen, H–COOH (Joachim 2026-12-20)
    if (n === 1) ut += linje(x - 52, AY, x - 36, AY, INK, 1.6, `data-bind="C-H" data-syra="${namn}"`) + txt(x - 61, AY + 6, 'H', `font-size="17" data-atom="H" data-syra="${namn}"`);
    // kolkedjan som sicksack: n − 1 segment om SEG px (proportion mot kolantalet)
    let d = `M${x + 36} ${AY}`; for (let k = 1; k < n; k++) { d += ` l${SEG} ${k % 2 ? -8 : 8}`; }
    if (n > 1) ut += `  <path d="${d}" fill="none" stroke="${KOL}" stroke-width="2.4" stroke-linejoin="round" data-kedja="${namn}" data-kol="${n}"/>\n`;
    ut += txt(x, AY + 92, namn, 'font-size="17" font-weight="bold"') + txt(x, AY + 118, `${n} kolatom${n > 1 ? 'er' : ''}`, 'font-size="17"');
    ut += rekt(x - 40, AY + 130, 80, 26, till === 'fast' ? GRA : VATSKA, `rx="13" data-tillstand="${till}"`) + txt(x, AY + 149, till, `font-size="17" fill="${till === 'fast' ? '#fff' : INK}"`);
    const rader = anv.length > 18 ? [anv.slice(0, anv.lastIndexOf(' ', 18)), anv.slice(anv.lastIndexOf(' ', 18) + 1)] : [anv];
    rader.forEach((r, k) => { ut += txt(x, AY + 182 + k * 20, r, 'font-size="17" font-style="italic"'); });
  });
  ut += txt(W / 2, HH - 4, 'karboxylgruppen är densamma i alla fem', 'font-size="17" font-style="italic"');
  skriv('k5-l6.svg', W, HH, 'Fem organiska syror ordnade efter kedjelängd, från myrsyra med en kolatom till stearinsyra med arton. Karboxylgruppen ser likadan ut i alla fem, medan kolkedjan blir allt längre', ut);
}

// ---------- L7. Smörsyra i två sammanhang (2.3) ----------
{
  // Textstorleken på sidan (2026-12-20): rutorna högre (110 → 130), rubriken bredvid symbolen och de två kursiva raderna under,
  // centrerade i rutan – i 17 fick texten inte plats bredvid symbolerna
  const W = 960, HH = 430, y = 160, x0 = 380, RF = 'font-size="17" font-style="italic"';
  let ut = '';
  const m = smorsyra(x0, y); ut += rita(m, { tag: 'data-molekyl="smorsyra"' }) + karboxylRing(m, m.ck, 'data-molekyl="smorsyra"');
  ut += txt(x0 + 1.5 * DX, 232, 'smörsyra (butansyra)', 'font-size="15" font-weight="bold"');
  const PL = 110;
  ut += pil(x0 - DX - 30, y + 70, x0 - DX - 30 - PL, y + 70, INK, 3, 'data-pil="vanster"') + pil(x0 + 5 * DX + 30, y + 70, x0 + 5 * DX + 30 + PL, y + 70, INK, 3, 'data-pil="hoger"');
  // vänster ruta: härsket smör (näsa + smörklick)
  ut += rekt(20, 250, 300, 130, GRA, 'fill-opacity="0.18" rx="8" data-ruta="smor"');
  ut += `  <path d="M60 300 q6 -26 10 -34 q16 -6 22 12 q4 14 -8 22 q-10 6 -24 0 Z" fill="${VATE}" stroke="${INK}" stroke-width="1.5" data-symbol="nasa"/>\n` + `  <path d="M100 292 q-4 -10 0 -18 M110 292 q-4 -10 0 -18" fill="none" stroke="${GRA}" stroke-width="1.6" stroke-linecap="round"/>\n`;
  ut += txt(128, 292, 'i härsket smör', 'font-size="17" font-weight="bold" text-anchor="start"') + txt(170, 336, 'luktar illa – en varning', RF) + txt(170, 358, 'om nedbrytning', RF);
  // höger ruta: tarmvägg med celler
  ut += rekt(640, 250, 300, 130, SIGN, 'fill-opacity="0.18" rx="8" data-ruta="tarm"');
  for (let i = 0; i < 5; i++) ut += rekt(656 + i * 22, 268, 18, 34, VATE, `rx="5" stroke="${INK}" stroke-width="1.2" data-symbol="cell"`) + cirkel(665 + i * 22, 285, 4, SIGN, 'none', 0);
  ut += txt(776, 292, 'i tjocktarmen', 'font-size="17" font-weight="bold" text-anchor="start"') + txt(790, 336, 'energikälla åt', RF) + txt(790, 358, 'slemhinnans celler', RF);
  ut += txt(W / 2, HH - 14, 'samma molekyl', 'font-size="17" font-weight="bold"');
  skriv('k5-l7.svg', W, HH, 'Smörsyramolekylen i mitten med två lika stora pilar ut. Den vänstra leder till härsket smör, den högra till tjocktarmens slemhinna', ut);
}

// ---------- L8. Estrar och deras dofter (3.1) ----------
{
  const rader = [['Etylformiat', 'rom', 'hallon'], ['Isopentylacetat', 'banan', 'banan'], ['Propylacetat', 'päron', 'päron'], ['Etylbutanoat', 'ananas', 'ananas'], ['Oktylacetat', 'apelsin', 'apelsin'], ['Metylsalicylat', 'vintergröna', 'björk, vissa salvor']];
  const KX = [40, 300, 540, 820], RH = 40, TOP = 30, W = 860, HH = TOP + 7 * RH + 60;
  let ut = '';
  ut += rekt(KX[0], TOP, KX[3] - KX[0], RH, SIGN, 'data-del="rubrikrad"');
  ['Ester', 'Doften påminner om', 'Finns naturligt i'].forEach((t, i) => { ut += txt(KX[i] + 14, TOP + 26, t, 'font-size="15" font-weight="bold" fill="#fff" text-anchor="start"'); });
  rader.forEach((r, i) => {
    const y = TOP + (i + 1) * RH;
    ut += linje(KX[0], y + RH, KX[3], y + RH, INK, 0.8);
    r.forEach((c, k) => { ut += txt(KX[k] + 14, y + 26, c, `font-size="15" text-anchor="start" data-rad="${i + 1}" data-kolumn="${k + 1}"`); });
  });
  ut += linje(KX[0], TOP, KX[0], TOP + 7 * RH, INK, 1) + linje(KX[3], TOP, KX[3], TOP + 7 * RH, INK, 1);
  ut += txt(W / 2, TOP + 7 * RH + 36, 'en riktig frukt innehåller många estrar samtidigt', `font-size="15" font-weight="bold" fill="${SIGN}"`);
  skriv('k5-l8.svg', W, HH, 'En tabell med sex estrar, vad deras doft påminner om och var de finns naturligt', ut);
}

// ---------- L9. Esterbildningen (3.2) – gemensam uppställning med M3 och M7 (lib-kondensation.js) ----------
const L9 = {};
{
  const { XS, XA } = KOND;
  const steg1 = y1 => {
    const s1 = etansyra(XS, y1), a1 = etanol(XA, y1);
    // markera syrans OH (o + oh) och alkoholens H på syret med gul fylld cirkel bakom
    for (const i of [s1.o, s1.oh]) { const at = s1.atomer[i]; at.bak = KOND.lamnar(at, 'syra-OH'); at.mark = 'syra-OH'; }
    { const at = a1.atomer[a1.oh]; at.bak = KOND.lamnar(at, 'alkohol-H'); at.mark = 'alkohol-H'; }
    L9.steg1 = { syra: s1, alkohol: a1 };
    return rita(s1, { tag: 'data-steg="1" data-molekyl="etansyra"' }) + karboxylRing(s1, s1.c2, 'data-steg="1"')
      + rita(a1, { tag: 'data-steg="1" data-molekyl="etanol"' }) + ohRing(a1, a1.o, 'data-steg="1"')
      + txt(XS + DX / 2, y1 + 72, 'etansyra', 'font-size="14" font-weight="bold"') + txt(XA + DX / 2, y1 + 72, 'etanol', 'font-size="14" font-weight="bold"');
  };
  const steg2 = y2 => {
    const s2 = etansyra(XS, y2), a2 = etanol(XA, y2);
    const s2c = s2.atomer[s2.c2], a2o = a2.atomer[a2.o];
    s2.ta([s2.o, s2.oh]); a2.ta([a2.oh]);
    L9.steg2 = { syra: s2, alkohol: a2 };
    return rita(s2, { tag: 'data-steg="2" data-molekyl="etansyra"' }) + stub(s2c.x, s2c.y, DX, 0, 'data-steg="2" data-molekyl="etansyra"')
      + rita(a2, { tag: 'data-steg="2" data-molekyl="etanol"' }) + stub(a2o.x, a2o.y, DX, 0, 'data-steg="2" data-molekyl="etanol"');
  };
  const steg3 = y3 => {
    const e = ester(300, y3); L9.steg3 = { ester: e };
    const eb = e.atomer[e.c2], eo = e.atomer[e.o];
    return rita(e, { tag: 'data-steg="3" data-molekyl="ester"' }) + KOND.bindRing((eb.x + eo.x) / 2, y3, 'esterbindning', 'esterbindning')
      + txt(300 + 2 * DX, y3 + 100, 'etyletanoat (etylacetat), ' + formelO('CH₃COOCH₂CH₃'), 'font-size="15" font-weight="bold"');
  };
  // Textstorleken på sidan (Joachim 2026-12-20): L9 är så hög att bokens maxhöjd (0,45 × sidhöjden) bestämmer skalan, och
  // texten blev cirka 6 px. Bara k5-l9 ändras nu (M3 och M7 i Livets molekyler har kvar den gemensamma uppställningen, noterat
  // till Livets molekyler): mallens delar flyttas ihop steg för steg (mellanrummen mellan stegen mindre), figuren beskärs i
  // sidled, och texten får minst L9_MINSTA (se MINSTA nedan). Delarna i delar()-ordning: 0–2 steg 1, 3–6 steg 2, 7–8 steg 3,
  // 9–10 ordreaktionen med pilen.
  const DEL = KOND.delar({ steg1, steg2, steg3, steg2text: 'OH från syran och H från alkoholen bildar vatten', steg3etikett: 'Steg 3 – esterbindningen', reaktion: ['alkohol + organisk syra', 'ester + vatten'], enkelpil: true }).delar;
  const UPP = [10, 0, 0, 12, 12, 12, 12, 62, 62, 66, 66], VX = 18;   // rubriken för steg 1 upp 10, annars rör karboxylringen den
  const ut = `  <g transform="translate(-${VX} 0)" data-l9="ihopflyttad">\n` + DEL.map((d, i) => UPP[i] ? `  <g transform="translate(0 -${UPP[i]})">\n${d.s}  </g>\n` : d.s).join('') + '  </g>\n';
  L9.steg2.vatten = KOND.delar({}).vatten;
  skriv('k5-l9.svg', 730, KOND.HH - 66, 'Esterbildningen i tre steg. Först etansyra och etanol med de delar markerade som ska lämna: en OH-grupp från syran och en väteatom från alkoholen. Sedan bildar de tillsammans en vattenmolekyl som lämnar. Sist sitter molekylerna ihop med en esterbindning', ut);
}

// ---------- L10. Fettmolekylen (3.3) ----------
{
  const W = 960, HH = 480, GX = 140, GY0 = 90, GDY = 90;
  let ut = '';
  // glycerolen: lodrät stam, tre kolatomer, varje med ett O åt höger (esterbundet)
  const g = molekyl(); const cs = [];
  for (let i = 0; i < 3; i++) { cs.push(g.atom('C', GX, GY0 + i * GDY)); if (i) g.bond(cs[i - 1], cs[i]); }
  H(g, cs[0], -DX, 0); H(g, cs[0], 0, -DY); H(g, cs[1], -DX, 0); H(g, cs[2], -DX, 0); H(g, cs[2], 0, DY);
  const os = cs.map(c => { const o = g.atom('O', GX + DX, g.atomer[c].y); g.bond(c, o); return o; });
  ut += rita(g, { tag: 'data-molekyl="glycerol"' });
  ut += txt(GX - 10, GY0 + 3 * GDY - 40 + 60, 'glycerol', 'font-size="15" font-weight="bold"');
  // radavståndet 16 → 22 (2026-12-20): texten är 17 sedan textstorleken på sidan, raderna gick in i varandra
  ut += txt(GX - 10, GY0 + 3 * GDY + 46, 'tre hydroxylgrupper,', 'font-size="17" font-style="italic"') + txt(GX - 10, GY0 + 3 * GDY + 68, 'tre platser att binda på', 'font-size="17" font-style="italic"');
  // tre fettsyror: karboxylkol med =O uppåt, bundet till glycerolens O, sedan sicksackkedja av olika längd
  const langd = [14, 10, 17];
  os.forEach((o, i) => {
    const oa = g.atomer[o], cx = oa.x + DX, cy = oa.y;
    const f = molekyl(); const c = f.atom('C', cx, cy); const od = Odbl(f, c, 0, -DY);
    ut += linje(oa.x + 13, oa.y, cx - 13, cy, SIGN, 3.2, `data-bind="O-C" data-mark="esterbindning" data-fettsyra="${i + 1}"`);
    ut += rita(f, { tag: `data-fettsyra="${i + 1}"` });
    let d = `M${cx + 14} ${cy}`; for (let k = 0; k < langd[i]; k++) { d += ` l22 ${k % 2 ? 10 : -10}`; }
    ut += `  <path d="${d}" fill="none" stroke="${KOL}" stroke-width="2.4" stroke-linejoin="round" data-kedja="${i + 1}" data-kol="${langd[i] + 1}"/>\n`;
    ut += ellips((oa.x + cx) / 2, cy - 4, 46, 30, `data-ring="esterbindning" data-fettsyra="${i + 1}"`);
    ut += txt(cx + 14 + langd[i] * 22 + 8, cy + 5, `fettsyra ${i + 1}`, 'font-size="13" font-style="italic" text-anchor="start"');
  });
  ut += txt(GX + 2 * DX, GY0 + 2 * GDY + 62, 'tre esterbindningar', `font-size="15" font-weight="bold" fill="${SIGN}"`);
  ut += txt(W / 2, HH - 40, 'glycerol + tre fettsyror → fett + tre vattenmolekyler', 'font-size="15" font-style="italic"') + txt(W / 2, HH - 18, 'tre vattenmolekyler lämnar, en per bindning', `font-size="12" font-style="italic" fill="${GRA}"`);
  skriv('k5-l10.svg', W, HH, 'En fettmolekyl schematiskt. Glycerolen till vänster med tre bindningar ut, och tre fettsyror av olika längd till höger. De tre esterbindningarna är inringade', ut);
}

// ================= Arbetsordern Kap2-D5 A–D (2026-12-20): de nya bilderna =================
// laddning på en atom (minus snett upp till höger, som jonformlernas upphöjda tecken) och fristående joner i bokstavsstil
const minus = (a, tag = '') => txt(a.x + 13, a.y - 6, '−', `font-size="17" font-weight="bold" data-laddning="-1" ${tag}`);
const jonText = (x, y, sym, tecken, tag = '') => txt(x, y + FS * 0.35, `${sym}<tspan font-size="0.7em" dy="-0.45em">${tecken}</tspan>`, `font-size="${FS}" ${sym === 'H' ? '' : 'font-weight="bold"'} data-jon="${sym}${tecken === '+' ? '+' : '-'}" ${tag}`);
const rodt = t => `<tspan fill="${SYRE}" data-o="1">${t}</tspan>`;
// organisk syra med n kolatomer, karboxylkolet på x = xk och kedjan åt vänster (tabellen B1: karboxylgrupperna under varandra)
function syraN(n, xk, y) {
  const m = molekyl(); const cs = []; for (let i = 0; i < n; i++) { cs.push(m.atom('C', xk - (n - 1 - i) * DX, y)); if (i) m.bond(cs[i - 1], cs[i]); }
  H(m, cs[0], -DX, 0); for (let i = 0; i < n - 1; i++) { H(m, cs[i], 0, -DY); H(m, cs[i], 0, DY); }
  m.od = Odbl(m, cs[n - 1], 0, -DY); const [o, h] = OH(m, cs[n - 1], DX, 0); m.o = o; m.oh = h; m.ck = cs[n - 1]; return m;
}
// tensiden som modell, i Materias stil (m7-c3/c4): runt huvud i signaturfärg, sicksackad svans i textfärg; (x, y) huvudets
// mitt, g riktningen ut från svansen mot huvudet (grader) – svansen går åt motsatt håll
const TENS = { rh: 7, L: 26, amp: 3, n: 4, bredd: 1.8 };
function tensid(x, y, g, T = TENS, tag = '') {
  const ux = -Math.cos(g * Math.PI / 180), uy = -Math.sin(g * Math.PI / 180), nx = -uy, ny = ux;
  const p0 = [x + ux * T.rh, y + uy * T.rh], pts = [p0];
  for (let k = 1; k <= T.n; k++) { const t = k * T.L / T.n, s = k === T.n ? 0 : (k % 2 ? T.amp : -T.amp); pts.push([p0[0] + ux * t + nx * s, p0[1] + uy * t + ny * s]); }
  const slut = pts[pts.length - 1];
  return `  <g data-tensid="1" data-huvud="${r2(x)},${r2(y)}" data-svansslut="${r2(slut[0])},${r2(slut[1])}" ${tag}>\n` +
    `  <path d="M${pts.map(p => r2(p[0]) + ' ' + r2(p[1])).join('L')}" fill="none" stroke="${INK}" stroke-width="${T.bredd}" stroke-linejoin="round" stroke-linecap="round" data-svans="${T.L}"/>\n` +
    cirkel(x, y, T.rh, SIGN, INK, 1.2, `data-huvudet="${T.rh}"`) + (T.minus ? txt(x, y + T.rh * 0.42, '−', `font-size="${r2(T.rh * 1.3)}" font-weight="bold" fill="#fff"`) : '') + '  </g>\n';
}
const FETT = 'fill-opacity="0.75"';   // fett: markeringsgult med kontur
const vattenV = (x, y, v) => `  <path d="M${r2(x - 10)} ${r2(y - 7)} L${r2(x)} ${r2(y)} L${r2(x + 10)} ${r2(y - 7)}" fill="none" stroke="${VATSKA}" stroke-width="3.2" stroke-linecap="round" transform="rotate(${r2(v)} ${r2(x)} ${r2(y)})" data-vatten="1"/>\n`;
// fettmolekylen i L10:s schematiska stil (glycerol lodrätt, tre fettsyror med sicksackkedja, esterbindningarna inringade)
function fettRitning(GX, GY0, GDY, langd, tag) {
  let ut = ''; const g = molekyl(); const cs = [];
  for (let i = 0; i < 3; i++) { cs.push(g.atom('C', GX, GY0 + i * GDY)); if (i) g.bond(cs[i - 1], cs[i]); }
  H(g, cs[0], -DX, 0); H(g, cs[0], 0, -DY); H(g, cs[1], -DX, 0); H(g, cs[2], -DX, 0); H(g, cs[2], 0, DY);
  const os = cs.map(c => { const o = g.atom('O', GX + DX, g.atomer[c].y); g.bond(c, o); return o; });
  ut += rita(g, { tag: `data-molekyl="glycerol" ${tag}` });
  const f = [];
  os.forEach((o, i) => {
    const oa = g.atomer[o], cx = oa.x + DX, cy = oa.y;
    const m = molekyl(); const c = m.atom('C', cx, cy); Odbl(m, c, 0, -DY); f.push(m);
    ut += linje(oa.x + 13, oa.y, cx - 13, cy, SIGN, 3.2, `data-bind="O-C" data-mark="esterbindning" data-fettsyra="${i + 1}" ${tag}`);
    ut += rita(m, { tag: `data-fettsyra="${i + 1}" ${tag}` });
    let d = `M${cx + 14} ${cy}`; for (let k = 0; k < langd[i]; k++) { d += ` l22 ${k % 2 ? 10 : -10}`; }
    ut += `  <path d="${d}" fill="none" stroke="${KOL}" stroke-width="2.4" stroke-linejoin="round" data-kedja="${i + 1}" data-kol="${langd[i] + 1}" ${tag}/>\n`;
    ut += ellips((oa.x + cx) / 2, cy - 4, 46, 30, `data-ring="esterbindning" data-fettsyra="${i + 1}" ${tag}`);
  });
  return { ut, g, f };
}
const NY = {};   // molekyldata för kontrollerna

// ---------- A1. Ättiksyra lämnar en vätejon (text A, K4; förebild SK s. 132) ----------
{
  const W = 720, HH = 230, y = 110;
  let ut = '';
  const m1 = etansyra(90, y); ut += rita(m1, { tag: 'data-molekyl="attiksyra"' }) + karboxylRing(m1, m1.c2, 'data-molekyl="attiksyra"');
  ut += pil(266, y, 366, y, INK, 2.5);
  const m2 = etansyra(460, y); m2.ta([m2.oh]); ut += rita(m2, { tag: 'data-molekyl="acetatjon"' }) + minus(m2.atomer[m2.o], 'data-molekyl="acetatjon"');
  ut += txt(606, y + 8, '+', 'font-size="22"') + jonText(656, y, 'H', '+', 'data-molekyl="vatejon"');
  ut += txt(136, 196, 'ättiksyra', 'font-size="16" font-weight="bold"') + txt(483, 196, 'acetatjon', 'font-size="16" font-weight="bold"') + txt(656, 196, 'vätejon', 'font-size="16" font-weight="bold"');
  NY.a1 = { attiksyra: m1, acetatjon: m2 };
  skriv('k5-a1.svg', W, HH, 'Ättiksyra delas i en acetatjon med negativ laddning och en vätejon med positiv laddning. Väteatomen som lossnar satt på syret i karboxylgruppen.', ut);
}

// ---------- A2. Laddningen i acetatjonen (text A, K6 Fördjupning; modell) ----------
{
  const W = 720, HH = 250, y = 125;
  let ut = '';
  const m1 = etanol(80, y); m1.ta([m1.oh]); ut += rita(m1, { tag: 'data-molekyl="alkoholjon"' }) + minus(m1.atomer[m1.o], 'data-molekyl="alkoholjon"');
  // acetatjonen: två likvärdiga C–O-bindningar, var och en ett helt och ett streckat streck (laddningen delad)
  const m2 = molekyl(); const [c1, c2] = kedja(m2, 2, 500, y); H(m2, c1, 0, -DY); H(m2, c1, 0, DY); H(m2, c1, -DX, 0);
  const ou = m2.atom('O', 500 + DX, y - DY), or = m2.atom('O', 500 + 2 * DX, y);
  ut += rita(m2, { tag: 'data-molekyl="acetatjon"' });
  const halv = (A, Bt, sida) => { const dx = Bt.x - A.x, dy = Bt.y - A.y, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy * sida, ny = ux * sida, k = 13, o = B.GAP / 2;
    return linje(A.x + ux * k - nx * o, A.y + uy * k - ny * o, Bt.x - ux * k - nx * o, Bt.y - uy * k - ny * o, INK, 2.2, 'data-bind="C-O" data-molekyl="acetatjon"')
      + linje(A.x + ux * k + nx * o, A.y + uy * k + ny * o, Bt.x - ux * k + nx * o, Bt.y - uy * k + ny * o, INK, 2.2, 'stroke-dasharray="4 3" data-bind="C-O" data-halv="1" data-molekyl="acetatjon"'); };
  const C2 = m2.atomer[c2], OU = m2.atomer[ou], OR = m2.atomer[or];
  ut += halv(C2, OU, 1) + halv(C2, OR, -1);
  ut += txt(OU.x, OU.y - 20, '½−', 'font-size="15" font-weight="bold" data-laddning="-0.5"') + txt(OR.x, OR.y + 32, '½−', 'font-size="15" font-weight="bold" data-laddning="-0.5"');
  ut += `  <path d="M${OU.x + 12} ${OU.y - 6} C${OU.x + 56} ${OU.y - 26} ${OR.x + 46} ${OR.y - 34} ${OR.x + 14} ${OR.y - 10}" fill="none" stroke="${INK}" stroke-width="1.4" stroke-dasharray="5 4" data-bage="delad"/>\n`;
  ut += txt(103, 205, 'alkoholjon', 'font-size="16" font-weight="bold"') + txt(103, 229, 'laddningen på en syreatom', 'font-size="14" font-style="italic"');
  ut += txt(523, 205, 'acetatjon', 'font-size="16" font-weight="bold"') + txt(523, 229, 'laddningen delad på två syreatomer', 'font-size="14" font-style="italic"');
  NY.a2 = { alkoholjon: m1, acetatjon: m2, c2, ou, or };
  skriv('k5-a2.svg', W, HH, 'Till vänster en jon från en alkohol, där hela den negativa laddningen sitter på en syreatom. Till höger acetatjonen, där laddningen är delad mellan två syreatomer.', ut);
}

// ---------- B1. De fyra första organiska syrorna (text B, K2; tabell, förebild SpK s. 175 och SK s. 133–134) ----------
// Joachim 2026-12-20: den kondenserade formeln under strukturformeln i samma cell (fem kolumner), texten i samma storlek
// som i tabellen k5-l8 (15 i samma bredd, 860), figuren högre.
// Textstorleken på sidan (Joachim 2026-12-20): figuren är så hög att bokens maxhöjd (0,45 × sidhöjden) bestämmer skalan,
// så texten blev mindre än i k5-l8. Raderna lägre (137) och texten 17,5, kolumnerna breddade för den.
{
  const KX = [10, 120, 440, 575, 695, 870], W = 880, TOP = 12, RUB = 60, RH = 137, HH = TOP + RUB + 4 * RH + 14, FT = 17.5;
  let ut = rekt(KX[0], TOP, KX[5] - KX[0], RUB, SIGN, 'data-del="rubrikrad"');
  [['antal', 'kolatomer'], ['strukturformel och', 'kondenserad formel'], ['systematiskt', 'namn'], ['vardagligt', 'namn'], ['finns i eller', 'används till']].forEach((r, i) => {
    const x = (KX[i] + KX[i + 1]) / 2; r.forEach((t, k) => { ut += txt(x, TOP + 25 + k * 22, t, `font-size="${FT}" font-weight="bold" fill="#fff"`); }); });
  const rader = [[1, 'HCOOH', 'metansyra', 'myrsyra', ['myror,', 'konservering av', 'djurfoder']], [2, 'CH₃COOH', 'etansyra', 'ättiksyra', ['vinäger och ättika,', 'inläggning']],
    [3, 'CH₃CH₂COOH', 'propansyra', 'propionsyra', ['bröd och djurfoder', 'mot mögel']], [4, 'CH₃CH₂CH₂COOH', 'butansyra', 'smörsyra', ['härsket smör']]];
  const mitt = i => (KX[i] + KX[i + 1]) / 2;
  NY.b1 = [];
  rader.forEach(([n, f, sys, vard, anv], i) => {
    const r0 = TOP + RUB + i * RH, y = r0 + 64, yt = r0 + RH / 2 + 6;
    const m = syraN(n, mitt(1) + 41, y); NY.b1.push({ n, m, f });
    ut += rita(m, { tag: `data-rad="${n}"` }) + karboxylRing(m, m.ck, `data-rad="${n}"`);
    ut += txt(mitt(0), yt, String(n), `font-size="${FT}" font-weight="bold" data-rad="${n}" data-kolumn="1"`) + txt(mitt(1), r0 + RH - 12, formelO(f), `font-size="${FT}" data-rad="${n}" data-kolumn="2" data-formel="kondenserad"`);
    ut += txt(mitt(2), yt, sys, `font-size="${FT}" data-rad="${n}" data-kolumn="3"`) + txt(mitt(3), yt, vard, `font-size="${FT}" data-rad="${n}" data-kolumn="4"`);
    anv.forEach((t, k) => { ut += txt(mitt(4), yt + (k - (anv.length - 1) / 2) * 23, t, `font-size="${FT}" data-rad="${n}" data-kolumn="5"`); });
    ut += linje(KX[0], r0 + RH, KX[5], r0 + RH, INK, 0.8);
  });
  ut += linje(KX[0], TOP, KX[0], TOP + RUB + 4 * RH, INK, 1) + linje(KX[5], TOP, KX[5], TOP + RUB + 4 * RH, INK, 1);
  skriv('k5-b1.svg', W, HH, 'Tabell över de fyra första organiska syrorna med strukturformel och kondenserad formel, namn och användning. Kolkedjan blir en kolatom längre för varje rad, och karboxylgruppen är densamma.', ut);
}

// ---------- C2. Nitroglycerin bildas (text C, K5; förebild SK s. 136) ----------
// Som L9: glycerolens OH-grupper inringade, det som lämnar gulmarkerat (glycerolens H, salpetersyrans OH); den nya
// bindningen O–N i signaturfärg och inringad; vattnet i den gula rutan
{
  const W = 860, HH = 345, Y = [80, 160, 240], GX = 80, PX = 560;
  let ut = '';
  const lamn = a => { a.bak = KOND.lamnar(a, 'vatten'); a.mark = 'lamnar'; };
  const glyc = (x, medOH) => { const g = molekyl(); const cs = Y.map(y => g.atom('C', x, y)); g.bond(cs[0], cs[1]); g.bond(cs[1], cs[2]);
    H(g, cs[0], -DX, 0); H(g, cs[0], 0, -DY); H(g, cs[1], -DX, 0); H(g, cs[2], -DX, 0); H(g, cs[2], 0, DY);
    g.os = cs.map(c => medOH ? OH(g, c, DX, 0) : (() => { const o = g.atom('O', x + DX, g.atomer[c].y); g.bond(c, o); return [o]; })()); return g; };
  const g = glyc(GX, true); g.os.forEach(([, h]) => lamn(g.atomer[h]));
  ut += rita(g, { tag: 'data-molekyl="glycerol"' }) + g.os.map(([o]) => ohRing(g, o, 'data-molekyl="glycerol"')).join('');
  const NO2 = (x, y, tag) => txt(x, y + FS * 0.35, formelO('NO₂'), `font-size="${FS}" font-weight="bold" text-anchor="start" data-grupp="NO2" ${tag}`);
  const syror = Y.map((y, i) => { const s = molekyl(); const h = s.atom('H', 236, y), o = s.atom('O', 282, y); s.bond(h, o); lamn(s.atomer[h]); lamn(s.atomer[o]);
    ut += rita(s, { tag: `data-molekyl="salpetersyra" data-nr="${i + 1}"` }) + linje(282 + 13, y, 282 + 30, y, INK, 2.2, 'data-bind="O-N" data-molekyl="salpetersyra"') + NO2(282 + 34, y, 'data-molekyl="salpetersyra"'); return s; });
  ut += pil(385, Y[1], 475, Y[1], INK, 2.5);
  const p = glyc(PX, false); ut += rita(p, { tag: 'data-molekyl="glyceroltrinitrat"' });
  p.os.forEach(([o]) => { const a = p.atomer[o]; ut += linje(a.x + 13, a.y, a.x + 34, a.y, SIGN, 3.2, 'data-bind="O-N" data-mark="ny-bindning" data-molekyl="glyceroltrinitrat"') + ellips(a.x + 23.5, a.y, 24, 17, 'data-ring="ny-bindning"') + NO2(a.x + 38, a.y, 'data-molekyl="glyceroltrinitrat"'); });
  ut += txt(714, Y[1] + 8, '+', 'font-size="22"') + rekt(742, 42, 96, 232, GUL, 'fill-opacity="0.35" rx="8" data-del="vattenruta"');
  const vatten = Y.map(y => { const w = molekyl(); const o = w.atom('O', 790, y - 8); H(w, o, -30, 22); H(w, o, 30, 22); ut += rita(w, { tag: 'data-molekyl="vatten"' }); return w; });
  ut += txt(103, 314, 'glycerol', 'font-size="16" font-weight="bold"') + txt(290, 314, 'salpetersyra', 'font-size="16" font-weight="bold"');
  ut += txt(606, 314, 'glyceroltrinitrat', 'font-size="16" font-weight="bold"') + txt(606, 335, '(nitroglycerin)', 'font-size="14"') + txt(790, 314, 'vatten', 'font-size="16" font-weight="bold"');
  NY.c2 = { glycerol: g, syror, produkt: p, vatten };
  skriv('k5-c2.svg', W, HH, 'Glycerol och tre salpetersyramolekyler bildar glyceroltrinitrat och tre vattenmolekyler. Varje OH-grupp i glycerolen bildar en bindning med en salpetersyramolekyl.', ut);
}

// ---------- C3. Polyester (text C, K6 Fördjupning; modell) ----------
{
  const W = 740, HH = 325, y1 = 60, y2 = 250;
  let ut = '';
  const syraR = (x, w, y, tag) => rekt(x, y - 13, w, 26, VATE, `rx="4" stroke="${INK}" stroke-width="1.6" data-del="syra" ${tag}`);
  const stav = (x, w, y, tag) => rekt(x, y - 5, w, 10, GRA, `rx="5" data-del="glykol" ${tag}`);
  ut += syraR(150, 120, y1, 'data-rad="utgang"') + txt(146, y1 + 6, rodt('HOO') + 'C', 'font-size="17" text-anchor="end"') + txt(274, y1 + 6, formelO('COOH'), 'font-size="17" text-anchor="start"');
  ut += txt(390, y1 + 8, '+', 'font-size="22"');
  ut += stav(500, 60, y1, 'data-rad="utgang"') + txt(496, y1 + 6, rodt('HO'), 'font-size="17" text-anchor="end"') + txt(564, y1 + 6, rodt('OH'), 'font-size="17" text-anchor="start"');
  ut += txt(210, y1 + 44, 'syra', 'font-size="15" font-weight="bold"') + txt(530, y1 + 44, 'alkohol (glykol)', 'font-size="15" font-weight="bold"');
  ut += pil(W / 2, 126, W / 2, 166, INK, 2.2);
  // kedjan: … syra COO glykol OOC syra COO glykol OOC syra …
  let x = 50; const fogar = [];
  ut += txt(x - 8, y2 + 6, '…', 'font-size="20" text-anchor="end"');
  const delar = ['s', 'f1', 'g', 'f2', 's', 'f1', 'g', 'f2', 's'];
  for (const d of delar) {
    if (d === 's') { ut += syraR(x, 96, y2, 'data-rad="kedja"'); x += 96; }
    else if (d === 'g') { ut += stav(x, 50, y2, 'data-rad="kedja"'); x += 50; }
    else { const cx = x + 28; fogar.push(cx);
      ut += txt(cx, y2 + 6, d === 'f1' ? 'C' + rodt('OO') : rodt('OO') + 'C', 'font-size="17" data-fog="1"') + ellips(cx, y2, 30, 19, 'data-ring="esterbindning"');
      ut += pil(cx, y2 - 24, cx, y2 - 56, INK, 1.8, 'data-lamnar="vatten"') + txt(cx, y2 - 64, formelO('H₂O'), 'font-size="14" data-vatten-lamnar="1"'); x += 56; }
  }
  ut += txt(x + 8, y2 + 6, '…', 'font-size="20" text-anchor="start"');
  ut += txt(W / 2, y2 + 50, 'polyester', 'font-size="16" font-weight="bold"');
  NY.c3 = { fogar };
  skriv('k5-c3.svg', W, HH, 'Syror med en karboxylgrupp i varje ände och alkoholer med en OH-grupp i varje ände kopplas ihop växelvis till en lång kedja. Vid varje esterbindning lämnar en vattenmolekyl.', ut);
}

// ---------- D1. Ett salt av en organisk syra (text D, K1; förebild PK s. 122) ----------
{
  const W = 960, HH = 360, y = 110, y2 = 270;
  let ut = '';
  const m1 = etansyra(70, y); ut += rita(m1, { tag: 'data-molekyl="attiksyra"' }) + karboxylRing(m1, m1.c2, 'data-molekyl="attiksyra"');
  ut += pil(252, y, 342, y, INK, 2.5) + txt(297, y - 14, 'vätejonen lämnar', 'font-size="13" font-style="italic"');
  const m2 = etansyra(420, y); m2.ta([m2.oh]); ut += rita(m2, { tag: 'data-molekyl="acetatjon"' }) + minus(m2.atomer[m2.o], 'data-molekyl="acetatjon"');
  ut += pil(528, y + 16, 556, y + 46, INK, 1.6) + jonText(572, y + 64, 'H', '+', 'data-molekyl="vatejon"');
  ut += pil(604, y, 684, y, INK, 2.5);
  const m3 = etansyra(750, y); m3.ta([m3.oh]); ut += rita(m3, { tag: 'data-molekyl="natriumacetat"' }) + minus(m3.atomer[m3.o], 'data-molekyl="natriumacetat"');
  const jb = (yy, tag) => linje(866, yy, 898, yy, INK, 1.4, `stroke-dasharray="4 3" data-jonbindning="1" ${tag}`) + txt(882, yy + 30, 'jonbindning', 'font-size="12" font-style="italic"');
  ut += jb(y, 'data-salt="natriumacetat"') + jonText(926, y, 'Na', '+', 'data-salt="natriumacetat"');
  ut += txt(116, 200, 'ättiksyra', 'font-size="16" font-weight="bold"') + txt(443, 200, 'acetatjon', 'font-size="16" font-weight="bold"');
  ut += txt(818, 200, 'natriumacetat, ' + formelO('CH₃COONa'), 'font-size="16" font-weight="bold"');
  // jämförelsen längst ner, i samma stil och under natriumacetatet
  ut += linje(700, 232, 945, 232, GRA, 0.8, 'stroke-dasharray="2 4"');
  ut += jonText(842, y2, 'Cl', '−', 'data-salt="natriumklorid"') + jb(y2, 'data-salt="natriumklorid"') + jonText(926, y2, 'Na', '+', 'data-salt="natriumklorid"');
  ut += txt(818, y2 + 66, 'natriumklorid, koksalt', 'font-size="16" font-weight="bold"');
  NY.d1 = { attiksyra: m1, acetatjon: m2, natriumacetat: m3 };
  skriv('k5-d1.svg', W, HH, 'Ättiksyra lämnar en vätejon och blir acetatjon. Acetatjonen och en natriumjon hålls ihop av en jonbindning och bildar natriumacetat, på samma sätt som kloridjonen och natriumjonen i koksalt.', ut);
}

// ---------- D2. Förtvålning (text D, K2; förebild SK s. 137) ----------
{
  const W = 900, HH = 660, LANGD = [14, 10, 17];
  let ut = '';
  const fett = fettRitning(80, 70, 72, LANGD, 'data-del="fett"'); ut += fett.ut;
  ut += txt(300, 288, 'fett', 'font-size="16" font-weight="bold"');
  ut += txt(620, 152, '+', 'font-size="22"');
  [70, 142, 214].forEach((yy, i) => { ut += jonText(680, yy, 'Na', '+', 'data-del="lut"') + txt(760, yy + FS * 0.35, formelO('OH⁻'), `font-size="${FS}" font-weight="bold" data-jon="OH-" data-del="lut"`); });
  ut += pil(450, 300, 450, 370, INK, 2.5) + txt(466, 342, 'kokas', 'font-size="16" font-weight="bold" text-anchor="start"');
  // glycerol med tre OH-grupper och tre fettsyrajoner (samma kedjor som i fettet), var och en med en natriumjon
  const YB = [420, 492, 564], GX = 80;
  const g = molekyl(); const cs = YB.map(yy => g.atom('C', GX, yy)); g.bond(cs[0], cs[1]); g.bond(cs[1], cs[2]);
  H(g, cs[0], -DX, 0); H(g, cs[0], 0, -DY); H(g, cs[1], -DX, 0); H(g, cs[2], -DX, 0); H(g, cs[2], 0, DY); cs.forEach(c => OH(g, c, DX, 0));
  ut += rita(g, { tag: 'data-molekyl="glycerol" data-del="produkt"' }) + txt(240, YB[1] + 8, '+', 'font-size="22"');
  const joner = YB.map((yy, i) => { const m = molekyl(); const o = m.atom('O', 352, yy), c = m.atom('C', 398, yy); m.bond(o, c); Odbl(m, c, 0, -DY);
    let d = `M${398 + 14} ${yy}`; for (let k = 0; k < LANGD[i]; k++) { d += ` l22 ${k % 2 ? 10 : -10}`; }
    ut += jonText(300, yy, 'Na', '+', 'data-del="tval"') + rita(m, { tag: `data-fettsyrajon="${i + 1}" data-del="tval"` }) + minus(m.atomer[o], 'data-del="tval"')
      + `  <path d="${d}" fill="none" stroke="${KOL}" stroke-width="2.4" stroke-linejoin="round" data-kedja="${i + 1}" data-kol="${LANGD[i] + 1}" data-del="tval"/>\n`; return m; });
  ut += linje(812, 380, 812, 590, INK, 1.4) + linje(812, 380, 804, 380, INK, 1.4) + linje(812, 590, 804, 590, INK, 1.4) + txt(826, 492, 'tvål', 'font-size="18" font-weight="bold" text-anchor="start"');
  ut += txt(103, 636, 'glycerol', 'font-size="16" font-weight="bold"');
  NY.d2 = { fett, glycerol: g, joner };
  skriv('k5-d2.svg', W, HH, 'En fettmolekyl kokas med natriumhydroxid. De tre esterbindningarna bryts. Det bildas glycerol och tre fettsyrajoner som tillsammans med natriumjoner är tvål.', ut);
}

// ---------- D3. Tvålens jon (text D, K3; förebild SK s. 138) ----------
{
  const W = 700, HH = 300, y = 90, ym = 220, SEG = 26, N = 17;
  let ut = '';
  ut += jonText(50, y, 'Na', '+');
  const m = molekyl(); const o = m.atom('O', 104, y), c = m.atom('C', 150, y); m.bond(o, c); Odbl(m, c, 0, -DY);
  ut += rita(m, { tag: 'data-molekyl="stearatjon"' }) + minus(m.atomer[o], 'data-molekyl="stearatjon"');
  let d = `M${150 + 14} ${y}`; for (let k = 0; k < N; k++) { d += ` l${SEG} ${k % 2 ? 10 : -10}`; }
  ut += `  <path d="${d}" fill="none" stroke="${KOL}" stroke-width="2.4" stroke-linejoin="round" data-kedja="stearat" data-kol="${N + 1}"/>\n`;
  const slut = 164 + N * SEG;
  ut += linje(127, y + 30, 127, ym - 28, GRA, 1, 'stroke-dasharray="3 3"') + linje(slut, y + 16, slut, ym - 12, GRA, 1, 'stroke-dasharray="3 3"');
  ut += tensid(124, ym, 180, { rh: 22, L: slut - 146, amp: 5, n: 16, bredd: 2.6, minus: true }, 'data-modell="stearatjon"');
  ut += txt(124, ym + 52, '<tspan font-weight="bold">hydrofil</tspan>, vattenvänlig, laddad', 'font-size="15"') + txt((146 + slut) / 2 + 40, ym + 52, '<tspan font-weight="bold">hydrofob</tspan>, fettvänlig, opolär', 'font-size="15"');
  NY.d3 = { m, N };
  skriv('k5-d3.svg', W, HH, 'Tvålens negativa jon har ett laddat huvud som dras till vatten och en lång kolvätekedja som dras till fett.', ut);
}

// ---------- D5. Så tar tvål bort fett (text D, K5; förebild SK s. 139) ----------
{
  const W = 960, HH = 280, PW = 300, VY = 20, TY = 200, TB = 226;
  let ut = '';
  const rad = v => v * Math.PI / 180, deg = v => v * 180 / Math.PI;
  const panel = (px, i) => { let s = rekt(px, VY, PW, TY - VY, VATSKA, `fill-opacity="0.35" data-del="vatten" data-steg="${i}"`) + rekt(px, TY, PW, TB - TY, VATE, `stroke="${INK}" stroke-width="1.3" data-del="tyg" data-steg="${i}"`);
    for (let x = px + 6; x < px + PW - 12; x += 10) s += linje(x, TB - 3, x + 8, TY + 3, GRA, 0.8); return s; };
  const PX = [10, 330, 650];
  NY.d5 = [];
  // 1: fettfläcken på tyget (en kurva), svansarna in i fettet och huvudena ut i vattnet
  { const px = PX[0], cx = px + 150; ut += panel(px, 1);
    const a = [cx - 80, TY], b = [cx - 80, TY - 80], c = [cx + 80, TY - 80], e = [cx + 80, TY];
    ut += `  <path d="M${a[0]} ${a[1]}C${b[0]} ${b[1]} ${c[0]} ${c[1]} ${e[0]} ${e[1]}Z" fill="${GUL}" ${FETT} stroke="${INK}" stroke-width="1.3" data-del="fett" data-steg="1"/>\n`;
    const yta = u => { const v = 1 - u, p = [0, 1].map(j => v * v * v * a[j] + 3 * v * v * u * b[j] + 3 * v * u * u * c[j] + u * u * u * e[j]), dp = [0, 1].map(j => 3 * v * v * (b[j] - a[j]) + 6 * v * u * (c[j] - b[j]) + 3 * u * u * (e[j] - c[j])); return { p, g: deg(Math.atan2(-dp[0], dp[1])) }; };
    const t = [0.2, 0.32, 0.44, 0.56, 0.68, 0.8].map(u => { const { p, g } = yta(u); return tensid(p[0] + TENS.rh * Math.cos(rad(g)), p[1] + TENS.rh * Math.sin(rad(g)), g, TENS, 'data-i-fettet="1" data-steg="1"'); });
    ut += t.join('') + tensid(px + 262, 52, 200, TENS, 'data-steg="1"') + tensid(px + 40, 70, -30, TENS, 'data-steg="1"');
    NY.d5.push({ i: 1, a, b, c, e }); }
  // 2: fettet lyfts från tyget, tensider runt om; pilar uppåt
  { const px = PX[1], cx = px + 150, cy = 130, rx = 64, ry = 34; ut += panel(px, 2);
    ut += `  <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${GUL}" ${FETT} stroke="${INK}" stroke-width="1.3" data-del="fett" data-steg="2"/>\n`;
    for (let k = 0; k < 14; k++) { const t = rad(k * 360 / 14 + 10), p = [cx + rx * Math.cos(t), cy + ry * Math.sin(t)], nn = [Math.cos(t) / rx, Math.sin(t) / ry], L = Math.hypot(...nn), g = deg(Math.atan2(nn[1] / L, nn[0] / L));
      ut += tensid(p[0] + TENS.rh * nn[0] / L, p[1] + TENS.rh * nn[1] / L, g, TENS, 'data-i-fettet="1" data-steg="2"'); }
    ut += pil(cx - 108, TY - 6, cx - 108, TY - 56, INK, 1.8, 'data-steg="2"') + pil(cx + 108, TY - 6, cx + 108, TY - 56, INK, 1.8, 'data-steg="2"');
    NY.d5.push({ i: 2, cx, cy, rx, ry }); }
  // 3: fri fettdroppe helt omgiven av tensider, sköljs bort; tyget rent
  { const px = PX[2], dc = [px + 110, 108], R = 32; ut += panel(px, 3);
    ut += cirkel(dc[0], dc[1], R, GUL, INK, 1.3, `${FETT} data-del="fettdroppe" data-steg="3"`);
    for (let k = 0; k < 12; k++) { const g = k * 30 + 15; ut += tensid(dc[0] + (R + TENS.rh) * Math.cos(rad(g)), dc[1] + (R + TENS.rh) * Math.sin(rad(g)), g, TENS, 'data-i-fettet="1" data-steg="3"'); }
    ut += pil(dc[0] + R + 2 * TENS.rh + 8, dc[1], px + 282, dc[1], INK, 1.8, 'data-del="bort" data-steg="3"');
    NY.d5.push({ i: 3, dc, R }); }
  ['svansarna tränger in i fettet', 'fettet lossnar', 'fettdroppen sköljs bort'].forEach((t, i) => { ut += txt(PX[i] + PW / 2, 258, t, `font-size="16" data-rad="${i + 1}"`); });
  skriv('k5-d5.svg', W, HH, 'Tre steg: tensidernas svansar tränger in i en fettfläck, fettet lossnar från tyget, och fettdroppen omges av tensider och följer med vattnet.', ut);
}

// ---------- D6. En micell (text D, K6 Fördjupning; modell) ----------
{
  const W = 600, HH = 440, C = [300, 220], R = 120, N = 22, T6 = { rh: 10, L: 72, amp: 4, n: 6, bredd: 2 };
  let ut = cirkel(C[0], C[1], 46, GUL, INK, 1.3, `${FETT} data-del="fettdroppe"`);
  for (let k = 0; k < N; k++) { const g = k * 360 / N; ut += tensid(C[0] + R * Math.cos(g * Math.PI / 180), C[1] + R * Math.sin(g * Math.PI / 180), g, T6); }
  for (let k = 0; k < 18; k++) { const v = (k * 20 + (k % 2 ? 7 : -4)) * Math.PI / 180, r = 166 + (k % 3) * 14; ut += vattenV(C[0] + r * Math.cos(v), C[1] + r * Math.sin(v), (k * 47) % 360); }
  NY.d6 = { C, R };
  skriv('k5-d6.svg', W, HH, 'Tvärsnitt av en micell: tensider i en cirkel med de laddade huvudena utåt mot vattnet och svansarna inåt. I mitten en liten fettdroppe.', ut);
}

// ================= KONTROLLER =================
// ---------- beskärning (Joachim 2026-12-20): ingen tom yta över eller under innehållet ----------
// Höjden blir innehållets utsträckning plus MARG upptill och nertill, och innehållet flyttas upp med en yttre
// <g transform="translate(0 −y0)">, så att viewBox fortfarande börjar i 0 0 (bygg-bok.js läser måtten så); bredden är oförändrad. Utsträckningen räknas ur
// koordinaterna: text (y − 0,8 och + 0,25 teckenhöjd), cirkel, ellips, rektangel, linje, bana och polygon, med translate på g.
// (L9 undantogs till 2026-12-20, då den fick egna mått för textstorleken.)
const MARG = 12;
function utstrackning(s) {
  const tal = t => (t.match(/-?\d*\.?\d+(?:e-?\d+)?/g) || []).map(Number);
  const banaY = d => { const ys = []; let x = 0, y = 0; for (const [, c, arg] of d.matchAll(/([MLHVCSQTAZmlhvcsqtaz])([^MLHVCSQTAZmlhvcsqtaz]*)/g)) {
    if (/z/i.test(c)) continue; const a = tal(arg), C = c.toUpperCase(), rel = c !== C, n = { M: 2, L: 2, T: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, A: 7 }[C];
    for (let i = 0; i + n <= a.length; i += n) { const g = a.slice(i, i + n);
      if (C === 'H') x = rel ? x + g[0] : g[0]; else if (C === 'V') y = rel ? y + g[0] : g[0];
      else { const p = C === 'A' ? [[g[5], g[6]]] : Array.from({ length: n / 2 }, (_, k) => [g[2 * k], g[2 * k + 1]]);
        p.forEach(([, py]) => ys.push(rel ? y + py : py)); x = rel ? x + p[p.length - 1][0] : p[p.length - 1][0]; y = rel ? y + p[p.length - 1][1] : p[p.length - 1][1]; }
      ys.push(y); } } return ys; };
  let lo = Infinity, hi = -Infinity; const stack = [0];
  for (const [, sl, tag, at, sj] of s.matchAll(/<(\/?)(\w+)([^>]*?)(\/?)>/g)) {
    if (tag === 'g') { if (sl) stack.pop(); else { const t = at.match(/translate\(([-\d.]+)[ ,]+([-\d.]+)\)/); stack.push(stack[stack.length - 1] + (t ? +t[2] : 0)); if (sj) stack.pop(); } continue; }
    if (sl || ['svg', 'title', 'desc', 'defs', 'tspan', 'marker'].includes(tag)) continue;
    const A = Object.fromEntries([...at.matchAll(/([\w-]+)="([^"]*)"/g)].map(m => [m[1], m[2]])); let dy = stack[stack.length - 1], ys = [];
    if (tag === 'text') { const fs = parseFloat(A['font-size'] || '16'), y = +(A.y || 0); ys = [y - fs * 0.8, y + fs * 0.25]; }
    else if (tag === 'circle') ys = [+A.cy - +A.r, +A.cy + +A.r];
    else if (tag === 'ellipse') ys = [+A.cy - +A.ry, +A.cy + +A.ry];
    else if (tag === 'rect') ys = [+(A.y || 0), +(A.y || 0) + +A.height];
    else if (tag === 'line') ys = [+A.y1, +A.y2];
    else if (tag === 'path' && A.d) ys = banaY(A.d);
    else if (tag === 'polygon' || tag === 'polyline') ys = tal(A.points).filter((_, i) => i % 2);
    const t = A.transform && A.transform.match(/translate\(([-\d.]+)[ ,]+([-\d.]+)\)/); if (t) dy += +t[2];
    for (const v of ys) { lo = Math.min(lo, v + dy); hi = Math.max(hi, v + dy); }
  }
  return [lo, hi];
}
// Textstorleken på sidan (Joachim 2026-12-20): ingen text i en k5-figur får bli mindre på sidan än texten i k5-l8 (15 i 860 →
// 8,6 px i bokens spalt, 493 px vid 1366 × 768). Bilden visas i spaltens bredd, eller mindre om den är så hög att bokens
// maxhöjd (0,45 × sidhöjden, cirka 315 px) bestämmer. MINSTA: den minsta textstorleken (i figurens enheter) som ger 8,6 px på
// sidan, uppåt till halv enhet; varje text under den höjs till den (också atombokstäverna, H 16,34). Uppmätt med
// mätningen i boken 2026-12-20 (alla nivåer, 1366 × 768: minst 8,6 px i alla k5-figurer); b1, l4, l6 och l9 är dessutom
// omritade, och i l1, l7 och l10 har texter flyttats så att de större texterna inte krockar.
const MINSTA = { 'k5-l1.svg': 17.5, 'k5-l2.svg': 13.5, 'k5-l3.svg': 16, 'k5-l4.svg': 14, 'k5-l5.svg': 15, 'k5-l6.svg': 17, 'k5-l7.svg': 17, 'k5-l9.svg': 17.5,
  'k5-l10.svg': 17, 'k5-b1.svg': 17.5, 'k5-c2.svg': 15, 'k5-d1.svg': 17, 'k5-d2.svg': 17.5, 'k5-d5.svg': 17 };
for (const [f, F] of Object.entries(MINSTA)) {
  const p = path.join(UT, f), s = fs.readFileSync(p, 'utf8');
  fs.writeFileSync(p, s.replace(/<text\b[^>]*>/g, t => t.replace(/font-size="([\d.]+)"/, (m, v) => +v < F ? `font-size="${F}"` : m)));
}
for (const f of fs.readdirSync(UT).filter(f => /^k5-.*\.svg$/.test(f))) {
  const s = fs.readFileSync(path.join(UT, f), 'utf8'), m = s.match(/viewBox="0 0 ([\d.]+) ([\d.]+)" width="([\d.]+)" height="([\d.]+)"/);
  const [lo, hi] = utstrackning(s), y0 = Math.max(0, Math.floor(lo - MARG)), y1 = Math.min(+m[2], Math.ceil(hi + MARG));
  if (y0 === 0 && y1 === +m[2]) continue;
  const i = s.indexOf('</title>\n') + 9, j = s.lastIndexOf('</svg>');
  fs.writeFileSync(path.join(UT, f), s.slice(0, i).replace(m[0], `viewBox="0 0 ${m[1]} ${y1 - y0}" width="${m[3]}" height="${y1 - y0}"`)
    + (y0 ? `<g transform="translate(0 -${y0})" data-beskuren="${y0}">\n${s.slice(i, j)}</g>\n` : s.slice(i, j)) + s.slice(j));
}

const las = SK.las;
const element = (s, filter) => [...s.matchAll(/<(text|circle|line|rect|path|ellipse|polygon|tspan|g)\b([^>]*)>/g)].map(m => { const at = { _tag: m[1] }; for (const a of m[2].matchAll(/([a-z0-9-]+)="([^"]*)"/g)) at[a[1]] = a[2]; return at; }).filter(filter);
const rapport = []; function kolla(n, ok, t) { rapport.push(`${ok ? 'OK ' : 'FEL'} ${n}: ${t}`); if (!ok) process.exitCode = 1; }
const antalAtom = (els, t) => els.filter(e => e['data-atom'] === t).length;
const fmt = m => { const r = rakna(m); return `${r.C} C, ${r.H} H, ${r.O} O`; };
const valens = m => m.atomer.every((a, i) => !a || (a.t === 'C' ? bindTal(m, i) === 4 : a.t === 'O' ? bindTal(m, i) === 2 : a.t === 'H' ? bindTal(m, i) === 1 : true));
{ // syre rött och karboxylring i alla bilder där de förekommer
  const ALLA = [...Array.from({ length: 10 }, (_, i) => `l${i + 1}`), 'a1', 'a2', 'b1', 'c2', 'c3', 'd1', 'd2', 'd3', 'd5', 'd6'];
  for (const id of ALLA) {
    const s = las(`k5-${id}.svg`);
    const alla = element(s, e => e['data-atom'] === 'O' || e['data-o'] === '1'), roda = alla.filter(e => e.fill === SYRE).length;
    const tsp = (s.match(/<tspan fill="#C0392B"[^>]*>O+[^<]*<\/tspan>/g) || []).length;
    kolla(`${id.toUpperCase()} syre i #C0392B`, alla.length === roda, `${roda} av ${alla.length} syreatomer/O-markeringar röda${tsp ? `, ${tsp} O-tspan i rött` : ''}`);
    kolla(`${id.toUpperCase()} orden`, !/Titta efter|oxidation|molekylformel|oxonium|⇌/i.test(s), 'inget ”Titta efter”, ”oxidation”, ”molekylformel”, ”oxonium” eller ⇌ i bilden');
  }
  for (const [id, vantat] of [['l1', 1], ['l2', 1], ['l5', 2], ['l6', 5], ['l7', 1], ['l9', 1], ['a1', 1], ['b1', 4], ['d1', 1]]) {
    const s = las(`k5-${id}.svg`); const r = element(s, e => e['data-ring'] === 'karboxyl');
    kolla(`${id.toUpperCase()} karboxylring`, r.length === vantat && r.every(e => e.stroke === SIGN), `${r.length} ring(ar) i signaturfärg (väntat ${vantat})`);
  }
}
{ // L1
  const s = las('k5-l1.svg'); const M = { etan: etan(0, 0), etanol: etanol(0, 0), etansyra: etansyra(0, 0) }, V = { etan: '2 C, 6 H, 0 O', etanol: '2 C, 6 H, 1 O', etansyra: '2 C, 4 H, 2 O' };
  for (const [n, m] of Object.entries(M)) { const e = element(s, x => x['data-molekyl'] === n); kolla(`L1 ${n}`, `${antalAtom(e, 'C')} C, ${antalAtom(e, 'H')} H, ${antalAtom(e, 'O')} O` === V[n] && valens(m), `${antalAtom(e, 'C')} C, ${antalAtom(e, 'H')} H, ${antalAtom(e, 'O')} O; kol 4 streck, syre 2 (data)`); }
  const dbl = element(s, x => x['data-molekyl'] === 'etansyra' && x['data-bind'] === 'C-O').length;
  kolla('L1 dubbelbindning', dbl === 3, `etansyra: ${dbl} C–O-streck (2 i dubbelbindningen + 1 till hydroxylgruppen)`);
}
{ // L2
  const s = las('k5-l2.svg'); const e = element(s, x => x['data-molekyl'] === 'karboxyl');
  const co = e.filter(x => x['data-bind'] === 'C-O').length, cr = e.filter(x => x['data-bind'] === 'C-R').length, oh = e.filter(x => x['data-bind'] === 'O-H').length;
  kolla('L2 fyra streck 2-1-1', co === 3 && cr === 1 && oh === 1 && antalAtom(e, 'O') === 2 && antalAtom(e, 'H') === 1, `från kolatomen: ${co} streck till syre (2 + 1) + ${cr} till resten = 4; ${antalAtom(e, 'O')} O, ${antalAtom(e, 'H')} H (på syret: ${oh} O–H-streck, 0 C–H)`);
}
{ // L3
  const s = las('k5-l3.svg'); const { etanol: m1, syrgas, etansyra: m2, vatten } = L3.m;
  const sum = ms => ms.map(rakna).reduce((a, r) => ({ C: a.C + r.C, H: a.H + r.H, O: a.O + r.O }), { C: 0, H: 0, O: 0 }), v = sum([m1, syrgas]), h = sum([m2, vatten]);
  const ritat = n => { const e = element(s, x => x['data-molekyl'] === n); return `${antalAtom(e, 'C')}${antalAtom(e, 'H')}${antalAtom(e, 'O')}`; };
  kolla('L3 balans', v.C === h.C && v.H === h.H && v.O === h.O && [m1, syrgas, m2, vatten].every(valens) && ritat('etanol') === '261' && ritat('syrgas') === '002' && ritat('etansyra') === '242' && ritat('vatten') === '021',
    `vänster ${v.C} C, ${v.H} H, ${v.O} O = höger ${h.C} C, ${h.H} H, ${h.O} O (etanol + syrgas → ättiksyra + vatten); kol 4 streck, syre 2, väte 1`);
  const fran = element(s, x => x['data-fran'] === 'syrgas').length, od = m2.atomer[m2.od], wo = vatten.atomer[0];
  kolla('L3 syret följs', fran === 4 && syrgas.atomer.every(a => a.bak) && od.bak && wo.bak && grannar(m2, m2.od).includes(m2.c2) && bindTal(m2, m2.od) === 2, `${fran} gula markeringar: syrgasens två syreatomer, ättiksyrans dubbelbundna syre och vattnets syre`);
  kolla('L3 pilen', />reagerar med syre</.test(s) && !/tar upp syre/.test(s), 'pilen märkt ”reagerar med syre”, raden ”molekylen tar upp syre …” borta');
}
{ // L4
  const s = las('k5-l4.svg'); const n = t => element(s, e => e['data-part'] === t);
  const p = [...n('jon'), ...n('vatejon')].map(e => e.transform.match(/translate\(([\d.]+) ([\d.]+)\)/).slice(1).map(Number));
  const avst = Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]);
  kolla('L4 proportion', n('hel').length === 20 && n('jon').length === 1 && n('vatejon').length === 1 && avst > 150, `${n('hel').length} hela molekyler, ${n('jon').length} acetatjon, ${n('vatejon').length} vätejon; jonerna ${Math.round(avst)} px isär`);
  kolla('L4 enkelpil', /data-formel="vanster"/.test(s) && /data-formel="hoger"/.test(s) && element(s, e => e['data-pil'] === 'reaktion' && e._tag === 'polygon').length === 1 && !/båda hållen/.test(s), 'reaktionsformeln CH₃COOH → CH₃COO⁻ + H⁺ med enkelpil under bägaren');
}
{ // L5
  const s = las('k5-l5.svg'); const m1 = myrsyra(200, 130), ring = element(s, e => e['data-ring'] === 'karboxyl' && e['data-molekyl'] === 'myrsyra')[0];
  const inne = m1.atomer.every(a => ((a.x - +ring.cx) / +ring.rx) ** 2 + ((a.y - +ring.cy) / +ring.ry) ** 2 <= 1);
  const e1 = element(s, x => x['data-molekyl'] === 'myrsyra'), e2 = element(s, x => x['data-molekyl'] === 'attiksyra');
  kolla('L5 myrsyra', fmt(m1) === '1 C, 2 H, 2 O' && inne && e1.filter(x => x['data-bind'] === 'C-H').length === 1 && e1.filter(x => x['data-bind'] === 'O-H').length === 1, `${fmt(m1)}; ringen omfattar alla ${m1.atomer.length} atomer; ett väte på kolet, ett på syret`);
  const m2 = etansyra(560, 130), ring2 = element(s, e => e['data-ring'] === 'karboxyl' && e['data-molekyl'] === 'attiksyra')[0];
  const ute = m2.atomer.filter(a => ((a.x - +ring2.cx) / +ring2.rx) ** 2 + ((a.y - +ring2.cy) / +ring2.ry) ** 2 > 1);
  kolla('L5 ättiksyra', fmt(m2) === '2 C, 4 H, 2 O' && ute.length === 4 && ute.filter(a => a.t === 'C').length === 1 && element(s, e => e['data-ring'] === 'kolkedja').length === 1, `${fmt(m2)}; utanför karboxylringen: ${ute.map(a => a.t).join('')} (CH₃), markerad med grå ring`);
}
{ // L6
  const s = las('k5-l6.svg'); const ked = element(s, e => e['data-kedja']);
  const segs = ked.map(e => ({ n: +e['data-kol'], seg: (e.d.match(/ l/g) || []).length }));
  const ringar = element(s, e => e['data-ring'] === 'karboxyl');
  const lika = new Set(ringar.map(e => e.rx + '/' + e.ry + '/' + e.stroke)).size === 1;
  const avbrott = element(s, e => e['data-avbrott']).map(e => +e.x1);
  kolla('L6 kedjor', segs.every(x => x.seg === x.n - 1) && segs.length === 4 && lika, `segment per kolatom: ${segs.map(x => `${x.n} C → ${x.seg}`).join(', ')} (myrsyra 0); fem identiska karboxylringar: ${lika}`);
  kolla('L6 avbrott', avbrott.length === 2 && avbrott.every(x => x > 560 && x < 700), `avbrottet vid x ${avbrott.join('/')} – mellan position 4 (x 560) och 5 (x 700)`);
  const till = element(s, e => e['data-tillstand']).map(e => e['data-tillstand'] + ':' + e.fill);
  kolla('L6 tillstånd', till.join(' ') === `vätska:${VATSKA} vätska:${VATSKA} vätska:${VATSKA} vätska:${VATSKA} fast:${GRA}`, till.join(' '));
}
{ // L7
  const s = las('k5-l7.svg'); const e = element(s, x => x['data-molekyl'] === 'smorsyra');
  const pv = element(s, x => x['data-pil'] === 'vanster' && x._tag === 'line')[0], ph = element(s, x => x['data-pil'] === 'hoger' && x._tag === 'line')[0];
  const lv = Math.abs(+pv.x2 - +pv.x1), lh = Math.abs(+ph.x2 - +ph.x1);
  kolla('L7 en molekyl, två lika pilar', antalAtom(e, 'C') === 4 && antalAtom(e, 'H') === 8 && antalAtom(e, 'O') === 2 && valens(smorsyra(0, 0)) && lv === lh && pv['stroke-width'] === ph['stroke-width'], `${antalAtom(e, 'C')} C, ${antalAtom(e, 'H')} H, ${antalAtom(e, 'O')} O; pilar ${lv} och ${lh} px, bredd ${pv['stroke-width']}/${ph['stroke-width']}`);
}
{ // L8
  const s = las('k5-l8.svg'); const rader = new Set(element(s, e => e['data-rad']).map(e => e['data-rad'])).size;
  kolla('L8 tabell', rader === 6 && !/<image/.test(s) && element(s, e => e['data-del'] === 'rubrikrad')[0].fill === SIGN, `${rader} rader, rubrikrad i signaturfärg, inga bilder`);
}
{ // L9 – den kritiska
  const s = las('k5-l9.svg');
  const { syra, alkohol } = L9.steg1;
  // vad lämnar syran? de atomer med mark syra-OH: måste vara exakt ett O bundet till karboxylkolet och ett H bundet till det O:et
  const sl = syra.atomer.map((a, i) => ({ a, i })).filter(x => x.a.mark === 'syra-OH');
  const sO = sl.filter(x => x.a.t === 'O'), sH = sl.filter(x => x.a.t === 'H');
  const syraOk = sO.length === 1 && sH.length === 1 && grannar(syra, sO[0].i).includes(syra.c2) && grannar(syra, sH[0].i).includes(sO[0].i) && bindTal(syra, sO[0].i) === 2;
  const al = alkohol.atomer.map((a, i) => ({ a, i })).filter(x => x.a.mark === 'alkohol-H');
  const alkOk = al.length === 1 && al[0].a.t === 'H' && alkohol.atomer[grannar(alkohol, al[0].i)[0]].t === 'O';
  kolla('L9 syran lämnar OH', syraOk, `markerat i syran: ${sl.map(x => x.a.t).join(' + ')} – syret enkelbundet till karboxylkolet, vätet bundet till det syret`);
  kolla('L9 alkoholen lämnar H', alkOk, `markerat i alkoholen: ${al.map(x => x.a.t).join(' + ')} – vätet sitter på syret, inte på kolet`);
  const svgS = element(s, e => e['data-lamnar'] === 'syra-OH').length, svgA = element(s, e => e['data-lamnar'] === 'alkohol-H').length;
  kolla('L9 markeringar i SVG', svgS === 2 && svgA === 1, `${svgS} gula markeringar i syran (O + H), ${svgA} i alkoholen (H)`);
  const s2 = L9.steg2, r1s = rakna(syra), r2s = rakna(s2.syra), r1a = rakna(alkohol), r2a = rakna(s2.alkohol), rw = rakna(s2.vatten);
  kolla('L9 steg 2', r1s.O - r2s.O === 1 && r1s.H - r2s.H === 1 && r1a.H - r2a.H === 1 && r1a.O === r2a.O && rw.H === 2 && rw.O === 1 && element(s, e => e['data-stub']).length === 2, `syran förlorar 1 O + 1 H, alkoholen 1 H, vattnet ${rw.H} H + ${rw.O} O; två lediga bindningar`);
  const e = L9.steg3.ester, re = rakna(e);
  const eb = e.bind.find(b => b.mark === 'esterbindning'), ebC = e.atomer[eb.a].t === 'C' ? eb.a : eb.b, ebO = eb.a === ebC ? eb.b : eb.a;
  const cHarDubbelO = e.bind.some(b => b.n === 2 && (b.a === ebC || b.b === ebC)), oTillCH2 = grannar(e, ebO).filter(i => i !== ebC).every(i => e.atomer[i].t === 'C');
  kolla('L9 steg 3', re.C === 4 && re.H === 8 && re.O === 2 && valens(e) && cHarDubbelO && oTillCH2 && r1s.C + r1a.C === re.C && r1s.H + r1a.H === re.H + rw.H && r1s.O + r1a.O === re.O + rw.O, `estern ${fmt(e)}, kol 4 streck, syre 2; esterbindningen går från karboxylkolet (med dubbelbundet O) till alkoholens syre (vidare till CH₂); atombalans: ${fmt(syra)} + ${fmt(alkohol)} = ester + ${fmt(s2.vatten)}`);
  kolla('L9 enkelpil', /alkohol \+ organisk syra/.test(s) && /ester \+ vatten/.test(s) && element(s, e => e['data-pil'] === 'reaktion' && e._tag === 'polygon').length === 1, 'ordreaktionen alkohol + organisk syra → ester + vatten under bilden');
  kolla('L9 esterns formel', s.includes(formelO('CH₃COOCH₂CH₃')) && !/–C<tspan/.test(s), 'etyletanoat skrivs CH₃COOCH₂CH₃ (utan bindestreck)');
}
{ // L10
  const s = las('k5-l10.svg'); const ringar = element(s, e => e['data-ring'] === 'esterbindning'), bind = element(s, e => e['data-mark'] === 'esterbindning'), ked = element(s, e => e['data-kedja']);
  const g = element(s, e => e['data-molekyl'] === 'glycerol');
  kolla('L10 tre esterbindningar', ringar.length === 3 && bind.length === 3 && ked.length === 3 && new Set(ked.map(e => e['data-kol'])).size === 3 && antalAtom(g, 'C') === 3 && antalAtom(g, 'O') === 3, `${ringar.length} ringar, ${bind.length} markerade bindningar, ${ked.length} fettsyror med ${ked.map(e => e['data-kol']).join('/')} kolatomer (olika långa); glycerol ${antalAtom(g, 'C')} C, ${antalAtom(g, 'O')} O`);
}
{ // texterna som arbetsordern 2026-12-20 ändrade i L6, L8 och L10
  const s6 = las('k5-l6.svg'), s8 = las('k5-l8.svg'), s10 = las('k5-l10.svg');
  kolla('L6 används till', ['myrornas försvar,', 'djurfoder', 'propionsyra', 'mot mögel', 'härsket smör'].every(t => s6.includes(`>${t}<`)) && !/nässlor|propansyra|mögelhämmare|>lukt</.test(s6), 'myrsyra ”myrornas försvar, djurfoder”, propionsyra ”mot mögel”, smörsyra ”härsket smör”; inget om nässlor');
  kolla('L8 isopentylacetat', />Isopentylacetat</.test(s8) && !/>Pentylacetat</.test(s8), 'raden ”Isopentylacetat · banan · banan”');
  kolla('L10 ordreaktion', />glycerol \+ tre fettsyror → fett \+ tre vattenmolekyler</.test(s10) && />tre vattenmolekyler lämnar, en per bindning</.test(s10), 'ordreaktionen med ”tre vattenmolekyler”, noten kvar');
}
const laddningar = s => element(s, e => e['data-laddning']).map(e => +e['data-laddning']);
{ // A1
  const s = las('k5-a1.svg'), { attiksyra, acetatjon } = NY.a1, ra = rakna(attiksyra), rj = rakna(acetatjon);
  const oMinus = acetatjon.atomer[acetatjon.o], bortH = attiksyra.atomer[attiksyra.oh];
  kolla('A1 ättiksyra → acetatjon + vätejon', valens(attiksyra) && fmt(attiksyra) === '2 C, 4 H, 2 O' && fmt(acetatjon) === '2 C, 3 H, 2 O' && ra.H - rj.H === 1 && grannar(attiksyra, attiksyra.oh)[0] === attiksyra.o && bindTal(acetatjon, acetatjon.o) === 1 && laddningar(s).join() === '-1' && element(s, e => e['data-jon'] === 'H+').length === 1,
    `ättiksyra ${fmt(attiksyra)}, acetatjon ${fmt(acetatjon)} med minus på syret som förlorat vätet (1 bindning), vätejonen H⁺ för sig; laddning −1 + 1 = 0; väteatomen satt på syret (x ${bortH.x}, minus vid x ${oMinus.x})`);
}
{ // A2
  const s = las('k5-a2.svg'), { alkoholjon, acetatjon, c2, ou, or } = NY.a2, l = laddningar(s);
  const halva = element(s, e => e['data-halv'] === '1').length, cBind = 1 + 2 * 1.5;
  kolla('A2 laddningen', fmt(alkoholjon) === '2 C, 5 H, 1 O' && fmt(acetatjon) === '2 C, 3 H, 2 O' && l.filter(x => x === -1).length === 1 && l.filter(x => x === -0.5).length === 2 && halva === 2 && cBind === 4 && bindTal(acetatjon, c2) === 1 && /data-bage="delad"/.test(s),
    `alkoholjonen ${fmt(alkoholjon)} med ett helt minus; acetatjonen ${fmt(acetatjon)} med ½− på vardera syret (summa −1), två C–O-bindningar på 1½ (helt + streckat), kolet 1 + 1½ + 1½ = ${cBind}; streckad båge`);
}
{ // B1
  const s = las('k5-b1.svg'); const r = NY.b1.map(({ n, m, f }) => { const k = rakna(m), C = [...f.matchAll(/C([₀-₉]?)/g)].length, Hf = [...f.matchAll(/H([₀-₉]?)/g)].reduce((a, x) => a + (x[1] ? +B.SUBT[x[1]] : 1), 0);
    return { n, ok: valens(m) && k.C === n && k.H === 2 * n && k.O === 2 && C === n && Hf === 2 * n, t: `${n}: ${fmt(m)}, ${f}` }; });
  const xk = new Set(NY.b1.map(({ m }) => m.atomer[m.ck].x)).size;
  kolla('B1 tabellen', r.every(x => x.ok) && xk === 1 && new Set(element(s, e => e['data-rad']).map(e => e['data-rad'])).size === 4, r.map(x => x.t).join(' · ') + '; karboxylkolen under varandra, en kolatom till per rad');
}
{ // C2
  const s = las('k5-c2.svg'), { glycerol, syror, produkt, vatten } = NY.c2;
  const N = t => element(s, e => e['data-grupp'] === 'NO2' && e['data-molekyl'] === t).length;   // NO₂ = 1 N + 2 O per grupp
  const v = rakna(glycerol), sy = syror.map(rakna).reduce((a, r) => ({ H: a.H + r.H, O: a.O + r.O }), { H: 0, O: 0 }), p = rakna(produkt), w = vatten.map(rakna).reduce((a, r) => ({ H: a.H + r.H, O: a.O + r.O }), { H: 0, O: 0 });
  const vO = v.O + sy.O + 2 * N('salpetersyra'), hO = p.O + 2 * N('glyceroltrinitrat') + w.O, vH = v.H + sy.H, hH = p.H + w.H;
  kolla('C2 balans', valens(glycerol) && v.C === 3 && v.H === 8 && v.O === 3 && N('salpetersyra') === 3 && N('glyceroltrinitrat') === 3 && p.C === 3 && vH === hH && vO === hO && w.O === 3,
    `glycerol ${fmt(glycerol)} + 3 HONO₂ → glyceroltrinitrat (${fmt(produkt)} + 3 NO₂) + 3 H₂O; väte ${vH} = ${hH}, syre ${vO} = ${hO}, kväve 3 = 3, kol 3 = 3`);
  const lamn = element(s, e => e['data-lamnar'] === 'vatten').length, ny = element(s, e => e['data-mark'] === 'ny-bindning' && e.stroke === SIGN).length;
  const pOk = produkt.atomer.every((a, i) => !a || a.t !== 'O' || bindTal(produkt, i) === 1);   // + bindningen till NO₂ = 2
  kolla('C2 markeringar', lamn === 9 && element(s, e => e['data-ring'] === 'hydroxyl').length === 3 && ny === 3 && element(s, e => e['data-ring'] === 'ny-bindning').length === 3 && pOk,
    `${lamn} gula markeringar (3 × glycerolens H + salpetersyrans H och O = 3 vatten), 3 OH-grupper inringade, 3 nya O–N-bindningar i signaturfärg och inringade; produktens syre: C + N = 2 bindningar`);
}
{ // C3
  const s = las('k5-c3.svg');
  kolla('C3 kedjan', NY.c3.fogar.length === 4 && element(s, e => e['data-ring'] === 'esterbindning' && e.stroke === SIGN).length === 4 && element(s, e => e['data-vatten-lamnar'] === '1').length === 4 && element(s, e => e['data-del'] === 'syra').length === 4 && element(s, e => e['data-del'] === 'glykol').length === 3,
    '4 esterbindningar i signaturfärg, 4 vattenmolekyler som lämnar; syra (1 + 3) och glykol (1 + 2) växlar');
}
{ // D1
  const s = las('k5-d1.svg'), { attiksyra, acetatjon, natriumacetat } = NY.d1;
  const jon = t => element(s, e => e['data-jon'] === t).length;
  kolla('D1 salterna', valens(attiksyra) && fmt(acetatjon) === '2 C, 3 H, 2 O' && fmt(natriumacetat) === '2 C, 3 H, 2 O' && laddningar(s).length === 2 && jon('H+') === 1 && jon('Na+') === 2 && jon('Cl-') === 1 && element(s, e => e['data-jonbindning'] === '1').length === 2 && s.includes(formelO('CH₃COONa')) && />natriumklorid, koksalt</.test(s),
    'ättiksyra → acetatjon (−) + H⁺; natriumacetat: acetatjon − och Na⁺ med streckad jonbindning; koksalt: Cl⁻ och Na⁺ på samma sätt');
}
{ // D2
  const s = las('k5-d2.svg'), { fett, glycerol, joner } = NY.d2;
  const kTop = element(s, e => e['data-kedja'] && e['data-del'] === 'fett').map(e => e['data-kol']).join('/'), kTval = element(s, e => e['data-kedja'] && e['data-del'] === 'tval').map(e => e['data-kol']).join('/');
  const ohH = glycerol.atomer.filter(a => a.t === 'O').length, na = element(s, e => e['data-jon'] === 'Na+').length, oh = element(s, e => e['data-jon'] === 'OH-').length;
  kolla('D2 förtvålning', element(s, e => e['data-ring'] === 'esterbindning').length === 3 && valens(glycerol) && fmt(glycerol) === '3 C, 8 H, 3 O' && ohH === 3 && kTop === kTval && na === 6 && oh === 3 && joner.every(m => fmt(m) === '1 C, 0 H, 2 O') && element(s, e => e['data-laddning'] === '-1' && e['data-del'] === 'tval').length === 3 && />tvål</.test(s),
    `fettet med 3 inringade esterbindningar + 3 Na⁺ + 3 OH⁻ → glycerol ${fmt(glycerol)} + 3 fettsyrajoner (COO⁻, kedjor ${kTval} kolatomer som i fettet ${kTop}) med var sin Na⁺`);
}
{ // D3
  const s = las('k5-d3.svg'), k = element(s, e => e['data-kedja'] === 'stearat')[0], seg = (k.d.match(/ l/g) || []).length;
  kolla('D3 stearatjonen', seg === 17 && +k['data-kol'] === 18 && laddningar(s).join() === '-1' && element(s, e => e['data-jon'] === 'Na+').length === 1 && element(s, e => e['data-tensid'] === '1').length === 1 && /hydrofil<\/tspan>, vattenvänlig, laddad/.test(s) && /hydrofob<\/tspan>, fettvänlig, opolär/.test(s),
    `17 kedjekolatomer + karboxylkolet = ${k['data-kol']} (C₁₇H₃₅COO⁻), minus på syret, Na⁺ bredvid; modellen med huvud och svans märkta`);
}
{ // D5, D6: svansarna in mot fettet
  const s5 = las('k5-d5.svg'), t5 = [...s5.matchAll(/data-huvud="([\d.]+),([\d.]+)" data-svansslut="([\d.]+),([\d.]+)" data-i-fettet="1" data-steg="(\d)"/g)].map(m => [...m.slice(1, 5).map(Number), +m[5]]);
  const d2 = NY.d5[1], d3 = NY.d5[2];
  const inne2 = t5.filter(t => t[4] === 2).every(t => ((t[2] - d2.cx) / d2.rx) ** 2 + ((t[3] - d2.cy) / d2.ry) ** 2 < 1), inne3 = t5.filter(t => t[4] === 3).every(t => Math.hypot(t[2] - d3.dc[0], t[3] - d3.dc[1]) < d3.R);
  const ut1 = t5.filter(t => t[4] === 1).every(t => t[3] > t[1]);
  kolla('D5 stegen', [1, 2, 3].every(i => t5.some(t => t[4] === i)) && inne2 && inne3 && ut1 && ['svansarna tränger in i fettet', 'fettet lossnar', 'fettdroppen sköljs bort'].every(t => s5.includes(`>${t}<`)),
    `${t5.length} tensider vid fettet: svansarna inne i fettet i alla tre stegen, huvudena utanför; tre rader under stegen`);
  const s6 = las('k5-d6.svg'), { C } = NY.d6, t6 = [...s6.matchAll(/data-huvud="([\d.]+),([\d.]+)" data-svansslut="([\d.]+),([\d.]+)"/g)].map(m => m.slice(1).map(Number));
  kolla('D6 micellen', t6.length === 22 && t6.every(t => Math.hypot(t[2] - C[0], t[3] - C[1]) < 46 && Math.hypot(t[0] - C[0], t[1] - C[1]) > 100) && element(s6, e => e['data-vatten'] === '1').length === 18,
    `${t6.length} tensider med huvudena utåt och svansarna in i fettdroppen (r 46); 18 vattenmolekyler runt om`);
}
console.log(`${SK.antal} SVG skrivna till ${path.relative(ROT, UT)}`);
console.log(rapport.join('\n'));
