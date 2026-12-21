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
  // Minst 12 px figurtext på sidan (Joachim 2026-12-21): de tre molekylerna under varandra med pilarna och pilmärkningen
  // mellan, namnen till höger – hög och smal i stället för bred (till 2026-12-21 i rad, 1000 bred: 8,6 px på sidan).
  const W = 560, X = 150, Y = [60, 210, 360], TF = 'font-size="17"', NX = X + 3.45 * DX + 34;
  let ut = '';
  const m1 = etan(X, Y[0]), m2 = etanol(X, Y[1]), m3 = etansyra(X, Y[2]);
  ut += rita(m1, { tag: 'data-molekyl="etan"' });
  ut += rita(m2, { tag: 'data-molekyl="etanol"' }) + ohRing(m2, m2.o, 'data-molekyl="etanol"');
  ut += rita(m3, { tag: 'data-molekyl="etansyra"' }) + karboxylRing(m3, m3.c2, 'data-molekyl="etansyra"');
  const namn = (y, grupp, n, f) => txt(NX, y - 20, grupp, `${TF} font-style="italic" fill="${SIGN}" text-anchor="start"`) + txt(NX, y + 6, n, `${TF} font-weight="bold" text-anchor="start"`) + txt(NX, y + 32, formelO(f), `${TF} text-anchor="start"`);
  ut += namn(Y[0], 'kolväte', 'etan', 'C₂H₆') + namn(Y[1], 'alkohol', 'etanol', 'C₂H₅OH') + namn(Y[2] + 6, 'organisk syra', 'etansyra', 'CH₃COOH');
  // pilarna nedåt under kolkedjan, märkningen till höger om pilen
  const PX = X + DX / 2;
  ut += pil(PX, Y[0] + 50, PX, Y[1] - 52, INK, 1.8) + txt(PX + 18, (Y[0] + Y[1]) / 2 + 6, '+ en syreatom', `${TF} font-style="italic" text-anchor="start"`);
  ut += pil(PX, Y[1] + 50, PX, Y[2] - 58, INK, 1.8) + txt(PX + 18, (Y[1] + Y[2]) / 2 - 6, '+ en syreatom,', `${TF} font-style="italic" text-anchor="start"`) + txt(PX + 18, (Y[1] + Y[2]) / 2 + 16, '− två väteatomer', `${TF} font-style="italic" text-anchor="start"`);
  const HH = Y[2] + 100;
  ut += txt(W / 2, HH - 8, 'samma två kolatomer – det som skiljer är hur mycket syre som sitter på', `${TF} font-style="italic"`);
  skriv('k5-l1.svg', W, HH, 'Tre molekyler under varandra med två kolatomer vardera, med pilar mellan. Etan utan syre, etanol med en OH-grupp inringad, etansyra med en karboxylgrupp inringad där en syreatom är dubbelbunden', ut);
}

// ---------- L2. Karboxylgruppen (1.1) ----------
{
  const W = 760, HH = 380, x = 400, y = 190, S = 1.5;
  let ut = '';
  const m = molekyl(); const c = m.atom('C', x, y); const od = Odbl(m, c, 0, -DY * S); const [o, h] = OH(m, c, DX * S, 0); const r = m.atom('R', x - DX * S, y, { farg: GRA });
  m.bond(c, r, 1);
  // "resten av molekylen" som ruta i stället för R-bokstav
  const molSvg = rita(m, { tag: 'data-molekyl="karboxyl"', fontsize: FS * 1.4 }).replace(/<text[^>]*data-atom="R"[^>]*>R<\/text>\n/, '');
  // rutan bredare och högre sedan 12 px-kravet (2026-12-21): texten är 18,5 på sidan i stället för 12
  ut += rekt(x - DX * S - 116, y - 28, 142, 56, VATE, `rx="6" stroke="${GRA}" stroke-width="1.4" data-del="rest"`) + txt(x - DX * S - 45, y - 4, 'resten av', `font-size="12" fill="${GRA}"`) + txt(x - DX * S - 45, y + 18, 'molekylen', `font-size="12" fill="${GRA}"`);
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
  // Minst 12 px figurtext på sidan (2026-12-21): två rader i stället för en (900 bred), etanol + syrgas överst, pilen nedåt
  // med märkningen till höger, ättiksyra + vatten under
  const W = 420, Y = [70, 330], X0 = 90, TF = 'font-size="17"';
  let ut = '';
  const fran = a => { a.bak = cirkel(a.x, a.y, 15, GUL, 'none', 0, 'fill-opacity="0.6" data-fran="syrgas"'); };
  const m1 = etanol(X0, Y[0]); ut += rita(m1, { tag: 'data-molekyl="etanol"' });
  ut += txt(X0 + 3.95 * DX, Y[0] + 8, '+', 'font-size="22"');
  const o2 = molekyl(); const oa = o2.atom('O', X0 + 4.75 * DX, Y[0]), ob = o2.atom('O', X0 + 5.75 * DX, Y[0]); o2.bond(oa, ob, 2); fran(o2.atomer[oa]); fran(o2.atomer[ob]);
  ut += rita(o2, { tag: 'data-molekyl="syrgas"' });
  const PX = X0 + 2.6 * DX;
  ut += pil(PX, Y[0] + 132, PX, Y[1] - 62, INK, 2.5) + txt(PX + 16, (Y[0] + 132 + Y[1] - 62) / 2 + 6, 'reagerar med syre', `${TF} font-weight="bold" text-anchor="start"`);
  const m2 = etansyra(X0, Y[1]); fran(m2.atomer[m2.od]); ut += rita(m2, { tag: 'data-molekyl="etansyra"' });
  ut += txt(X0 + 3.95 * DX, Y[1] + 8, '+', 'font-size="22"');
  const w = molekyl(); const wo = w.atom('O', X0 + 5.25 * DX, Y[1] - 8); H(w, wo, -30, 22); H(w, wo, 30, 22); fran(w.atomer[wo]);
  ut += rita(w, { tag: 'data-molekyl="vatten"' });
  const under = (x, y, namn, f, k) => txt(x, y + 72, namn, `${TF} font-weight="bold" data-rad="${k}"`) + txt(x, y + 98, formelO(f), TF);
  ut += under(X0 + DX, Y[0], 'etanol', 'C₂H₅OH', 'etanol') + under(X0 + 5.25 * DX, Y[0], 'syrgas', 'O₂', 'syrgas') + under(X0 + DX, Y[1], 'ättiksyra', 'CH₃COOH', 'etansyra') + under(X0 + 5.25 * DX, Y[1], 'vatten', 'H₂O', 'vatten');
  const HH = Y[1] + 110;
  L3.m = { etanol: m1, syrgas: o2, etansyra: m2, vatten: w };
  skriv('k5-l3.svg', W, HH, 'Etanol och syrgas överst, ättiksyra och vatten under, med en pil mellan. Syreatomerna från syrgasen är markerade och hamnar i ättiksyran och i vattnet.', ut);
}

// ---------- L4. Svag syra i vatten (1.3) ----------
{
  // Minst 12 px figurtext på sidan (2026-12-21): 680 bred (790 sedan 2026-12-20, 900 dessförinnan), molekylerna i 17 i ett
  // glest rutnät med små förskjutningar (4 × 6 platser: 20 hela molekyler, jonen, vätejonen och två tomma), rutan smalare med fyra rader
  const W = 680, HH = 440, BX = 20, BY = 40, BW = 440, BH = 300, FM = 17;
  let ut = '';
  // bägare
  ut += `  <path d="M${BX} ${BY} L${BX} ${BY + BH} Q${BX} ${BY + BH + 18} ${BX + 18} ${BY + BH + 18} L${BX + BW - 18} ${BY + BH + 18} Q${BX + BW} ${BY + BH + 18} ${BX + BW} ${BY + BH} L${BX + BW} ${BY}" fill="none" stroke="${INK}" stroke-width="2.4"/>\n`;
  ut += `  <path d="M${BX + 3} ${BY + 50} L${BX + 3} ${BY + BH} Q${BX + 3} ${BY + BH + 15} ${BX + 18} ${BY + BH + 15} L${BX + BW - 18} ${BY + BH + 15} Q${BX + BW - 3} ${BY + BH + 15} ${BX + BW - 3} ${BY + BH} L${BX + BW - 3} ${BY + 50} Z" fill="${VATSKA}" fill-opacity="0.45" data-del="vatska"/>\n`;
  // små figurer: hel molekyl = CH₃ + inringat COOH; jon = CH₃ + inringat COO⁻; vätejon = H⁺ (till 2026-12-20 oxoniumjon H₃O⁺)
  const hel = (x, y) => `  <g data-part="hel" transform="translate(${x} ${y})">\n    <text x="-21" y="6" font-size="${FM}" fill="${INK}" text-anchor="middle" ${FONT}>${sub('CH₃')}</text>\n    <ellipse cx="23" cy="0" rx="28" ry="13" fill="none" stroke="${SIGN}" stroke-width="1"/>\n    <text x="23" y="5" font-size="${FM}" text-anchor="middle" ${FONT}><tspan fill="${INK}">C</tspan><tspan fill="${SYRE}">OOH</tspan></text>\n  </g>\n`;
  const jon = (x, y) => `  <g data-part="jon" transform="translate(${x} ${y})">\n    <text x="-21" y="6" font-size="${FM}" fill="${INK}" text-anchor="middle" ${FONT}>${sub('CH₃')}</text>\n    <ellipse cx="21" cy="0" rx="26" ry="13" fill="none" stroke="${SIGN}" stroke-width="1"/>\n    <text x="21" y="5" font-size="${FM}" text-anchor="middle" ${FONT}><tspan fill="${INK}">C</tspan><tspan fill="${SYRE}">OO</tspan><tspan font-size="0.7em" dy="-0.45em">−</tspan></text>\n  </g>\n`;
  const vatejon = (x, y) => `  <g data-part="vatejon" transform="translate(${x} ${y})">\n    <text x="0" y="5" font-size="${FM}" text-anchor="middle" ${FONT}><tspan fill="${INK}">H</tspan><tspan font-size="0.7em" dy="-0.45em">+</tspan></text>\n  </g>\n`;
  // rutnätet: kolumn c, rad r, förskjutning (dx, dy) så att det inte ser stelt ut; jonen och vätejonen på två av platserna
  const FX = [0, 10, -8, 6, -12, 4], FY = [0, -6, 5, -3, 7, -5], plats = (c, r) => [BX + 64 + c * 104 + FX[(c + 2 * r) % 6], BY + 78 + r * 40 + FY[(r + c) % 6]];
  for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++) {
    const [x, y] = plats(c, r);
    if (r === 1 && c === 0) ut += vatejon(x - 10, y);
    else if (r === 4 && c === 3) ut += jon(x, y);
    else if (!(r === 5 && (c === 0 || c === 2))) ut += hel(x, y);
  }
  // förklaringsruta
  const RX = 476, RW = 196, RM = RX + RW / 2;
  ut += rekt(RX, 110, RW, 120, VATE, `rx="8" stroke="${INK}" stroke-width="1.2"`) + txt(RM, 140, 'hela molekyler:', `font-size="${FM}" font-weight="bold"`) + txt(RM, 164, 'de flesta', `font-size="${FM}"`)
    + txt(RM, 194, 'joner:', `font-size="${FM}" font-weight="bold"`) + txt(RM, 218, 'några få', `font-size="${FM}"`);
  ut += txt(RM, 260, '20 hela molekyler', `font-size="${FM}" font-style="italic" fill="${GRA}"`) + txt(RM, 284, '1 acetatjon +', `font-size="${FM}" font-style="italic" fill="${GRA}"`) + txt(RM, 306, '1 vätejon', `font-size="${FM}" font-style="italic" fill="${GRA}"`);
  // reaktionsformeln med enkelpil (till 2026-12-20: CH₃COOH + H₂O ⇌ CH₃COO⁻ + H₃O⁺ och noten ”går åt båda hållen samtidigt”)
  const fy = 405;
  ut += txt(150, fy + 6, formelO('CH₃COOH'), 'font-size="20" data-formel="vanster"') + pil(226, fy, 286, fy, INK, 1.8, 'data-pil="reaktion"') + txt(390, fy + 6, formelO('CH₃COO⁻') + ' + H<tspan font-size="0.7em" dy="-0.45em">+</tspan>', 'font-size="20" data-formel="hoger"');
  skriv('k5-l4.svg', W, HH, 'Ett bägarglas med ättiksyra i vatten. Tjugo hela syramolekyler simmar omkring, och bara en har avgett sin vätejon. Bredvid står reaktionsformeln', ut);
}

// ---------- L5. Myrsyra och ättiksyra (2.1) ----------
// Bredden 520 (till 2026-12-21: 860, med 120–140 tomma enheter på var sida). Figuren visas i spaltens bredd, så en
// smalare figur ger större text på sidan: skalan 493/520 = 0,95 mot 0,57 (Joachim 2026-12-21, k5-l5 såg liten ut).
const L5 = { W: 520, xm: 90, xa: 326 };
{
  const W = L5.W, HH = 330, y = 130, XM = L5.xm, XA = L5.xa;
  let ut = '';
  const m1 = myrsyra(XM, y); ut += rita(m1, { tag: 'data-molekyl="myrsyra"' });
  ut += ellips(XM + DX * 0.5, y - DY * 0.45, DX * 2.1, DY * 1.45, 'data-ring="karboxyl" data-molekyl="myrsyra"');
  const m2 = etansyra(XA, y); ut += rita(m2, { tag: 'data-molekyl="attiksyra"' }) + karboxylRing(m2, m2.c2, 'data-molekyl="attiksyra"');
  ut += `  <ellipse cx="${XA - 6}" cy="${y}" rx="${DX * 0.92}" ry="${DY * 1.4}" fill="none" stroke="${GRA}" stroke-width="1.2" stroke-dasharray="5 4" data-ring="kolkedja"/>\n` + txt(XA - DX * 0.2, y + DY * 1.4 + 18, 'kolkedja', `font-size="12" font-style="italic" fill="${GRA}"`);
  ut += txt(XM + 20, 232, 'metansyra', 'font-size="17" font-weight="bold"') + txt(XM + 20, 254, 'myrsyra · HC' + `<tspan fill="${SYRE}">OOH</tspan>`, 'font-size="15"');
  ut += txt(XA + 23, 232, 'etansyra', 'font-size="17" font-weight="bold"') + txt(XA + 23, 254, 'ättiksyra · ' + formelO('CH₃COOH'), 'font-size="15"');
  ut += txt(W / 2, HH - 14, 'hos myrsyra finns ingen kolkedja alls', 'font-size="14" font-style="italic"');
  skriv('k5-l5.svg', W, HH, 'Myrsyra till vänster med en enda kolatom som helt ligger inom den inringade karboxylgruppen. Ättiksyra till höger där en kolatom ligger utanför ringen', ut);
}

// ---------- L6. Syrorna efter kedjelängd (2.2) ----------
{
  // Minst 12 px figurtext på sidan (2026-12-21): en syra per rad i stället för fem kolumner (960 bred). Strukturen till
  // vänster med kedjan i full längd (skalavbrottet mellan smörsyra och stearinsyra behövs inte längre), namn och antal
  // kolatomer, användningen under, tillståndet till höger.
  const W = 700, Y0 = 40, RAD = 66, SEG = 12, X = 100, TX = 370, TF = 'font-size="17"';
  let ut = '';
  const syror = [['myrsyra', 1, 'vätska', 'myrornas försvar, djurfoder'], ['ättiksyra', 2, 'vätska', 'vinäger, konservering'], ['propionsyra', 3, 'vätska', 'mot mögel'], ['smörsyra', 4, 'vätska', 'härsket smör'], ['stearinsyra', 18, 'fast', 'stearinljus']];
  syror.forEach(([namn, n, till, anv], i) => {
    const y = Y0 + i * RAD;
    // karboxylgruppen: inringad symbol COOH (identisk i alla fem)
    ut += ellips(X, y, 36, 18, `data-ring="karboxyl" data-syra="${namn}"`) + txt(X, y + 6, `<tspan fill="${INK}">C</tspan><tspan fill="${SYRE}">OOH</tspan>`, `${TF} data-syra="${namn}"`);
    // myrsyran: väteatomen före den inringade karboxylgruppen, H–COOH (Joachim 2026-12-20)
    if (n === 1) ut += linje(X - 52, y, X - 36, y, INK, 1.6, `data-bind="C-H" data-syra="${namn}"`) + txt(X - 61, y + 6, 'H', `${TF} data-atom="H" data-syra="${namn}"`);
    // kolkedjan som sicksack: n − 1 segment om SEG (proportion mot kolantalet)
    let d = `M${X + 36} ${y}`; for (let k = 1; k < n; k++) { d += ` l${SEG} ${k % 2 ? -8 : 8}`; }
    if (n > 1) ut += `  <path d="${d}" fill="none" stroke="${KOL}" stroke-width="2.4" stroke-linejoin="round" data-kedja="${namn}" data-kol="${n}"/>\n`;
    ut += txt(TX, y - 3, `<tspan font-weight="bold">${namn}</tspan> · ${n} kolatom${n > 1 ? 'er' : ''}`, `${TF} text-anchor="start"`) + txt(TX, y + 20, anv, `${TF} font-style="italic" text-anchor="start"`);
    ut += rekt(W - 92, y - 13, 80, 26, till === 'fast' ? GRA : VATSKA, `rx="13" data-tillstand="${till}"`) + txt(W - 52, y + 6, till, `${TF} fill="${till === 'fast' ? '#fff' : INK}"`);
  });
  const HH = Y0 + 4 * RAD + 74;
  ut += txt(W / 2, HH - 8, 'karboxylgruppen är densamma i alla fem', `${TF} font-style="italic"`);
  skriv('k5-l6.svg', W, HH, 'Fem organiska syror under varandra efter kedjelängd, från myrsyra med en kolatom till stearinsyra med arton. Karboxylgruppen ser likadan ut i alla fem, medan kolkedjan blir allt längre', ut);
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

// ---------- L9. Esterbildningen (3.2) – delad i två figurer (Joachim 2026-12-21) ----------
// Minst 12 px figurtext på sidan vid 1366 × 768: de tre stegen under varandra blev för höga för bokens maxhöjd (texten
// cirka 6–9,6 px). Delad i k5-l9 (steg 1–2) och k5-l9b (steg 3 och ordreaktionen), med var sin markör (K1 och K7 i C).
// Egna mått, inte längre lib-kondensation.js (M3 och M7 har kvar den gemensamma uppställningen, öppen punkt nr 9);
// samma delar och färger: gul markering på det som lämnar, vattenrutan, stubbarna, den gröna esterbindningen.
const L9 = {};
{
  const TF = 17, XS = 110, XA = 470, Y1 = 104, Y2 = 312, W = 650;   // Y1: karboxylringens topp (Y1 − 61) under rubriken
  const rub = (y, t) => txt(20, y, t, `font-size="${TF}" font-style="italic" fill="${SIGN}" text-anchor="start"`);
  let ut = rub(30, 'Steg 1 – utgångsämnena');
  const s1 = etansyra(XS, Y1), a1 = etanol(XA, Y1);
  for (const i of [s1.o, s1.oh]) { const at = s1.atomer[i]; at.bak = KOND.lamnar(at, 'syra-OH'); at.mark = 'syra-OH'; }
  { const at = a1.atomer[a1.oh]; at.bak = KOND.lamnar(at, 'alkohol-H'); at.mark = 'alkohol-H'; }
  L9.steg1 = { syra: s1, alkohol: a1 };
  ut += rita(s1, { tag: 'data-steg="1" data-molekyl="etansyra"' }) + karboxylRing(s1, s1.c2, 'data-steg="1"')
    + rita(a1, { tag: 'data-steg="1" data-molekyl="etanol"' }) + ohRing(a1, a1.o, 'data-steg="1"')
    + txt(XS + DX / 2, Y1 + 74, 'etansyra', `font-size="${TF}" font-weight="bold"`) + txt(XA + DX / 2, Y1 + 74, 'etanol', `font-size="${TF}" font-weight="bold"`);
  const LX = (XS + 3.45 * DX + XA - DX) / 2;   // mellan syrans ring och alkoholens första väteatom
  ut += txt(LX, Y1 - 36, 'dessa två lämnar', `font-size="${TF}" font-style="italic" fill="${INK}"`) + linje(LX - 62, Y1 - 28, LX + 62, Y1 - 28, GUL, 3);
  ut += rub(Y2 - 76, 'Steg 2 – vattnet lämnar');
  const s2 = etansyra(XS, Y2), a2 = etanol(XA, Y2), s2c = s2.atomer[s2.c2], a2o = a2.atomer[a2.o];
  s2.ta([s2.o, s2.oh]); a2.ta([a2.oh]);
  ut += rita(s2, { tag: 'data-steg="2" data-molekyl="etansyra"' }) + stub(s2c.x, s2c.y, DX, 0, 'data-steg="2" data-molekyl="etansyra"')
    + rita(a2, { tag: 'data-steg="2" data-molekyl="etanol"' }) + stub(a2o.x, a2o.y, DX, 0, 'data-steg="2" data-molekyl="etanol"');
  // vattenrutan mellan syrans stubbe och alkoholen, pilen ”lämnar” uppåt till höger om rutan
  const wx = (s2c.x + DX + XA - DX) / 2 - 14, wy = Y2 - 10;
  const w = molekyl(); const wo = w.atom('O', wx, wy - 8); H(w, wo, -30, 22); H(w, wo, 30, 22);
  ut += rekt(wx - 62, wy - 48, 124, 100, GUL, 'fill-opacity="0.35" rx="8" data-del="vattenruta"') + rita(w, { tag: 'data-steg="2" data-molekyl="vatten"' })
    + txt(wx, wy + 42, formelO('H₂O'), `font-size="${TF}" font-weight="bold"`) + pil(wx + 70, wy - 10, wx + 70, wy - 70, INK, 1.8) + txt(wx + 78, wy - 56, 'lämnar', `font-size="${TF}" font-style="italic" text-anchor="start"`);
  ut += txt(W / 2, Y2 + 86, 'OH från syran och H från alkoholen bildar vatten', `font-size="${TF}" font-style="italic"`);
  L9.steg2 = { syra: s2, alkohol: a2, vatten: w };
  skriv('k5-l9.svg', W, Y2 + 100, 'Esterbildningen, steg 1 och 2. Först etansyra och etanol med de delar markerade som ska lämna: en OH-grupp från syran och en väteatom från alkoholen. Sedan bildar de tillsammans en vattenmolekyl som lämnar', ut);
}
{
  const TF = 17, W = 520, Y3 = 96, X0 = 168;   // estern (H vid X0 − DX till X0 + 5 DX) mitt i bilden
  let ut = txt(20, 30, 'Steg 3 – esterbindningen', `font-size="${TF}" font-style="italic" fill="${SIGN}" text-anchor="start"`);
  const e = ester(X0, Y3); L9.steg3 = { ester: e };
  const eb = e.atomer[e.c2], eo = e.atomer[e.o];
  ut += rita(e, { tag: 'data-steg="3" data-molekyl="ester"' }) + B.ellips((eb.x + eo.x) / 2, Y3, 30, 20, 'data-ring="esterbindning" data-steg="3"')
    + linje((eb.x + eo.x) / 2, Y3 + 22, (eb.x + eo.x) / 2, Y3 + 52, SIGN, 1.2) + txt((eb.x + eo.x) / 2, Y3 + 70, 'esterbindning', `font-size="${TF}" font-weight="bold" fill="${SIGN}"`);
  ut += txt(W / 2, Y3 + 108, 'etyletanoat (etylacetat), ' + formelO('CH₃COOCH₂CH₃'), `font-size="${TF}" font-weight="bold"`);
  const fy = Y3 + 150;
  ut += txt(W / 2 - 50, fy, 'alkohol + organisk syra', `font-size="${TF}" font-style="italic" text-anchor="end"`) + pil(W / 2 - 38, fy - 6, W / 2 + 38, fy - 6, INK, 1.6, 'data-pil="reaktion"')
    + txt(W / 2 + 50, fy, 'ester + vatten', `font-size="${TF}" font-style="italic" text-anchor="start"`);
  skriv('k5-l9b.svg', W, fy + 14, 'Esterbildningen, steg 3. Resten av syran och resten av alkoholen sitter ihop med en esterbindning mellan syrans kolatom och alkoholens syreatom. Under står etyletanoat med sin formel och ordreaktionen alkohol plus organisk syra ger ester plus vatten', ut);
}

// ---------- L10. Fettmolekylen (3.3) ----------
{
  // Minst 12 px figurtext på sidan (2026-12-21): kedjorna 14 per kolatom i stället för 22, glycerolens text och
  // ordreaktionen i två kolumner under molekylen – 640 bred i stället för 960
  const W = 640, GX = 110, GY0 = 60, GDY = 80, KS = 14, TF = 'font-size="17"';
  let ut = '';
  // glycerolen: lodrät stam, tre kolatomer, varje med ett O åt höger (esterbundet)
  const g = molekyl(); const cs = [];
  for (let i = 0; i < 3; i++) { cs.push(g.atom('C', GX, GY0 + i * GDY)); if (i) g.bond(cs[i - 1], cs[i]); }
  H(g, cs[0], -DX, 0); H(g, cs[0], 0, -DY); H(g, cs[1], -DX, 0); H(g, cs[2], -DX, 0); H(g, cs[2], 0, DY);
  const os = cs.map(c => { const o = g.atom('O', GX + DX, g.atomer[c].y); g.bond(c, o); return o; });
  ut += rita(g, { tag: 'data-molekyl="glycerol"' });
  const TY = GY0 + 2 * GDY + 92;   // texterna under molekylen, under ”tre esterbindningar”
  ut += txt(GX, TY, 'glycerol', `${TF} font-weight="bold"`) + txt(GX, TY + 24, 'tre hydroxylgrupper,', `${TF} font-style="italic"`) + txt(GX, TY + 48, 'tre platser att binda på', `${TF} font-style="italic"`);
  // tre fettsyror: karboxylkol med =O uppåt, bundet till glycerolens O, sedan sicksackkedja av olika längd
  const langd = [14, 10, 17];
  os.forEach((o, i) => {
    const oa = g.atomer[o], cx = oa.x + DX, cy = oa.y;
    const f = molekyl(); const c = f.atom('C', cx, cy); const od = Odbl(f, c, 0, -DY);
    ut += linje(oa.x + 13, oa.y, cx - 13, cy, SIGN, 3.2, `data-bind="O-C" data-mark="esterbindning" data-fettsyra="${i + 1}"`);
    ut += rita(f, { tag: `data-fettsyra="${i + 1}"` });
    let d = `M${cx + 14} ${cy}`; for (let k = 0; k < langd[i]; k++) { d += ` l${KS} ${k % 2 ? 8 : -8}`; }
    ut += `  <path d="${d}" fill="none" stroke="${KOL}" stroke-width="2.4" stroke-linejoin="round" data-kedja="${i + 1}" data-kol="${langd[i] + 1}"/>\n`;
    ut += ellips((oa.x + cx) / 2, cy - 4, 46, 30, `data-ring="esterbindning" data-fettsyra="${i + 1}"`);
    ut += txt(cx + 14 + langd[i] * KS + 8, cy + 5, `fettsyra ${i + 1}`, `${TF} font-style="italic" text-anchor="start"`);
  });
  ut += txt(GX + 2 * DX, GY0 + 2 * GDY + 58, 'tre esterbindningar', `${TF} font-weight="bold" fill="${SIGN}"`);
  const RX = 432, HH = TY + 64;
  ut += txt(RX, TY + 24, 'glycerol + tre fettsyror → fett + tre vattenmolekyler', `${TF} font-style="italic"`) + txt(RX, TY + 48, 'tre vattenmolekyler lämnar, en per bindning', `${TF} font-style="italic" fill="${GRA}"`);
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
  // etiketterna x 103 → 150 (2026-12-21): i 17,5 klipptes den kursiva raden i vänsterkanten
  ut += txt(150, 205, 'alkoholjon', 'font-size="16" font-weight="bold"') + txt(150, 231, 'laddningen på en syreatom', 'font-size="14" font-style="italic"');
  ut += txt(523, 205, 'acetatjon', 'font-size="16" font-weight="bold"') + txt(523, 231, 'laddningen delad på två syreatomer', 'font-size="14" font-style="italic"');
  NY.a2 = { alkoholjon: m1, acetatjon: m2, c2, ou, or };
  skriv('k5-a2.svg', W, HH, 'Till vänster en jon från en alkohol, där hela den negativa laddningen sitter på en syreatom. Till höger acetatjonen, där laddningen är delad mellan två syreatomer.', ut);
}

// ---------- B1. De fyra första organiska syrorna (text B, K2; tabell, förebild SpK s. 175 och SK s. 133–134) ----------
// Joachim 2026-12-20: den kondenserade formeln under strukturformeln i samma cell (fem kolumner), texten i samma storlek
// som i tabellen k5-l8 (15 i samma bredd, 860), figuren högre.
// Textstorleken på sidan (Joachim 2026-12-20): figuren är så hög att bokens maxhöjd (0,45 × sidhöjden) bestämmer skalan,
// så texten blev mindre än i k5-l8. Raderna lägre (137) och texten 17,5, kolumnerna breddade för den.
// Minst 12 px figurtext på sidan (2026-12-21): samma fem kolumner, raderna 130 höga (bredden bestämmer då skalan, inte
// maxhöjden) och användningen bruten på tre rader. Kolumnerna så breda som texten i 23 kräver: 943 bred, skala 0,523, 12 px.
{
  const KX = [8, 129, 441, 605, 747, 935], W = 943, TOP = 12, RUB = 62, RH = 138, HH = TOP + RUB + 4 * RH + 14, FT = 23;
  let ut = rekt(KX[0], TOP, KX[5] - KX[0], RUB, SIGN, 'data-del="rubrikrad"');
  [['antal', 'kolatomer'], ['strukturformel och', 'kondenserad formel'], ['systematiskt', 'namn'], ['vardagligt', 'namn'], ['finns i eller', 'används till']].forEach((r, i) => {
    const x = (KX[i] + KX[i + 1]) / 2; r.forEach((t, k) => { ut += txt(x, TOP + 26 + k * 25, t, `font-size="${FT}" font-weight="bold" fill="#fff"`); }); });
  const rader = [[1, 'HCOOH', 'metansyra', 'myrsyra', ['myror,', 'konservering av', 'djurfoder']], [2, 'CH₃COOH', 'etansyra', 'ättiksyra', ['vinäger och', 'ättika,', 'inläggning']],
    [3, 'CH₃CH₂COOH', 'propansyra', 'propionsyra', ['bröd och', 'djurfoder', 'mot mögel']], [4, 'CH₃CH₂CH₂COOH', 'butansyra', 'smörsyra', ['härsket smör']]];
  const mitt = i => (KX[i] + KX[i + 1]) / 2;
  NY.b1 = [];
  rader.forEach(([n, f, sys, vard, anv], i) => {
    const r0 = TOP + RUB + i * RH, y = r0 + 64, yt = r0 + RH / 2 + 6;
    const m = syraN(n, mitt(1) + 41, y); NY.b1.push({ n, m, f });
    ut += rita(m, { tag: `data-rad="${n}"` }) + karboxylRing(m, m.ck, `data-rad="${n}"`);
    ut += txt(mitt(0), yt, String(n), `font-size="${FT}" font-weight="bold" data-rad="${n}" data-kolumn="1"`) + txt(mitt(1), r0 + RH - 6, formelO(f), `font-size="${FT}" data-rad="${n}" data-kolumn="2" data-formel="kondenserad"`);
    ut += txt(mitt(2), yt, sys, `font-size="${FT}" data-rad="${n}" data-kolumn="3"`) + txt(mitt(3), yt, vard, `font-size="${FT}" data-rad="${n}" data-kolumn="4"`);
    anv.forEach((t, k) => { ut += txt(mitt(4), yt + (k - (anv.length - 1) / 2) * 26, t, `font-size="${FT}" data-rad="${n}" data-kolumn="5"`); });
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
  // Minst 12 px figurtext på sidan (2026-12-21): två rader i stället för en (960 bred). Överst ättiksyra → acetatjon + H⁺,
  // pilen nedåt till natriumacetatet under acetatjonen, och koksaltet som jämförelse nere till vänster.
  const W = 650, y = 80, y2 = 300, TF = 'font-size="17"';
  let ut = '';
  const m1 = etansyra(70, y); ut += rita(m1, { tag: 'data-molekyl="attiksyra"' }) + karboxylRing(m1, m1.c2, 'data-molekyl="attiksyra"');
  ut += pil(252, y, 342, y, INK, 2.5) + txt(297, y - 16, 'vätejonen lämnar', `${TF} font-style="italic"`);
  const m2 = etansyra(420, y); m2.ta([m2.oh]); ut += rita(m2, { tag: 'data-molekyl="acetatjon"' }) + minus(m2.atomer[m2.o], 'data-molekyl="acetatjon"');
  ut += pil(528, y + 16, 556, y + 46, INK, 1.6) + jonText(574, y + 66, 'H', '+', 'data-molekyl="vatejon"');
  ut += txt(116, y + 90, 'ättiksyra', `${TF} font-weight="bold"`) + txt(443, y + 90, 'acetatjon', `${TF} font-weight="bold"`);
  ut += pil(443, y + 108, 443, y2 - 58, INK, 2.5);
  const m3 = etansyra(420, y2); m3.ta([m3.oh]); ut += rita(m3, { tag: 'data-molekyl="natriumacetat"' }) + minus(m3.atomer[m3.o], 'data-molekyl="natriumacetat"');
  const jb = (x, yy, tag) => linje(x, yy, x + 32, yy, INK, 1.4, `stroke-dasharray="4 3" data-jonbindning="1" ${tag}`) + txt(x + 16, yy + 30, 'jonbindning', `${TF} font-style="italic"`);
  ut += jb(536, y2, 'data-salt="natriumacetat"') + jonText(596, y2, 'Na', '+', 'data-salt="natriumacetat"');
  ut += txt(480, y2 + 90, 'natriumacetat, ' + formelO('CH₃COONa'), `${TF} font-weight="bold"`);
  // jämförelsen: koksalt till vänster, avskild med en prickad linje
  ut += linje(300, y2 - 50, 300, y2 + 100, GRA, 0.8, 'stroke-dasharray="2 4"');
  ut += jonText(110, y2, 'Cl', '−', 'data-salt="natriumklorid"') + jb(126, y2, 'data-salt="natriumklorid"') + jonText(186, y2, 'Na', '+', 'data-salt="natriumklorid"');
  ut += txt(150, y2 + 90, 'natriumklorid, koksalt', `${TF} font-weight="bold"`);
  const HH = y2 + 104;
  NY.d1 = { attiksyra: m1, acetatjon: m2, natriumacetat: m3 };
  skriv('k5-d1.svg', W, HH, 'Överst lämnar ättiksyra en vätejon och blir acetatjon. Under hålls acetatjonen och en natriumjon hålls ihop av en jonbindning och bildar natriumacetat, på samma sätt som kloridjonen och natriumjonen i koksalt.', ut);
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
// Textstorleken på sidan (Joachim 2026-12-21, LEVERANSGUIDE-KEMI-TILLAGG §4): all text i figurerna, också atombokstäverna,
// minst 12 px på sidan vid 1366 × 768. Bilden visas i spaltens bredd (493 px) eller mindre, om den är så hög att bokens
// maxhöjd för figurer (0,45 × sidhöjden, 338 px) bestämmer: skalan k = min(493 / bredd, 338 / höjd), med höjden efter
// beskärningen nedan. Varje text under 12 / k (i figurens enheter, uppåt till halv enhet) höjs till den. Index och
// laddningar (tspan i 0.7em) är delar av en formel och följer textens storlek. (Till 2026-12-21: MINSTA per figur, mot
// k5-l8:s 8,6 px.) Uppmätt i boken med $S/fb/mat-figurer.js; spalten och maxhöjden är bokens vid 1366 × 768.
const SPALT = 493, MAXH = 338, KRAV = 12;
const MINSTA = {};
for (const f of fs.readdirSync(UT).filter(f => /^k5-.*\.svg$/.test(f))) {
  const p = path.join(UT, f), s = fs.readFileSync(p, 'utf8'), m = s.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  const [lo, hi] = utstrackning(s), h = Math.min(+m[2], Math.ceil(hi + MARG)) - Math.max(0, Math.floor(lo - MARG));
  const F = Math.ceil(2 * KRAV / Math.min(SPALT / +m[1], MAXH / h)) / 2; MINSTA[f] = F;
  fs.writeFileSync(p, s.replace(/<text\b[^>]*>/g, t => t.replace(/font-size="([\d.]+)"/, (m, v) => +v < F ? `font-size="${F}"` : m))
    .replace(/<tspan\b[^>]*font-size="(\d[\d.]*)"[^>]*>/g, t => t.replace(/font-size="([\d.]+)"/, (m, v) => +v < F ? `font-size="${F}"` : m)));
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
  const ALLA = [...Array.from({ length: 10 }, (_, i) => `l${i + 1}`), 'l9b', 'a1', 'a2', 'b1', 'c2', 'c3', 'd1', 'd2', 'd3', 'd5', 'd6'];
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
  const s = las('k5-l5.svg'); const m1 = myrsyra(L5.xm, 130), ring = element(s, e => e['data-ring'] === 'karboxyl' && e['data-molekyl'] === 'myrsyra')[0];
  const inne = m1.atomer.every(a => ((a.x - +ring.cx) / +ring.rx) ** 2 + ((a.y - +ring.cy) / +ring.ry) ** 2 <= 1);
  const e1 = element(s, x => x['data-molekyl'] === 'myrsyra'), e2 = element(s, x => x['data-molekyl'] === 'attiksyra');
  kolla('L5 myrsyra', fmt(m1) === '1 C, 2 H, 2 O' && inne && e1.filter(x => x['data-bind'] === 'C-H').length === 1 && e1.filter(x => x['data-bind'] === 'O-H').length === 1, `${fmt(m1)}; ringen omfattar alla ${m1.atomer.length} atomer; ett väte på kolet, ett på syret`);
  const m2 = etansyra(L5.xa, 130), ring2 = element(s, e => e['data-ring'] === 'karboxyl' && e['data-molekyl'] === 'attiksyra')[0];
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
  // sedan 2026-12-21 rader med kedjorna i full längd: inget skalavbrott (till 2026-12-21 mellan position 4 och 5)
  kolla('L6 inget avbrott', avbrott.length === 0, 'kedjorna i full längd, proportionella mot kolantalet');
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
  const s = las('k5-l9.svg') + las('k5-l9b.svg');   // sedan 2026-12-21 två figurer: steg 1–2 och steg 3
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
  kolla('L6 används till', ['myrornas försvar, djurfoder', 'propionsyra', 'mot mögel', 'härsket smör'].every(t => s6.includes(`>${t}<`)) && !/nässlor|propansyra|mögelhämmare|>lukt</.test(s6), 'myrsyra ”myrornas försvar, djurfoder”, propionsyra ”mot mögel”, smörsyra ”härsket smör”; inget om nässlor');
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
