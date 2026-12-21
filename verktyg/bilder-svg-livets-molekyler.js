// bilder-svg-livets-molekyler.js – SVG-bilderna till Organisk kemi 6 "Livets molekyler". Först tolv bilder (arbetsorder
// 2026-09-19; specar i doc/leveranser/livets-molekyler/original/dk6-bildspecar.md). Sedan arbetsordern Kap2-D6-A-F (2026-12-21):
// sex texter i bokskalet, alla bilder omritade för minst 12 px figurtext, M3 och M7 delade i två, och 20 nya bilder efter
// bildmarkörerna i textkällorna. Skriver till kapitel/organisk-kemi/delkapitel/livets-molekyler/img/.
// Kör: node verktyg/bilder-svg-livets-molekyler.js
//
//   A Kolhydrater   m1 glukos två sätt · m2 tre sockerarter · m3/m3b kondensation · m4 stärkelse och cellulosa ·
//                   a2 stärkelse bryts ner · a3 jod i spiralen (F)
//   B Fetter        m5 fettmolekylen · m6 raka och knyckiga · b1 härdning · b3 cis och trans (F) · b4 omega-3 (F)
//   C Proteiner     m8 aminosyran · m7/m7b peptidbindning · m9 kedja till form · m10 denaturering · c2 nivåerna (F)
//   D Enzymer       d1 enzym och substrat · d2 temperatur · d3 förbränning och cellandning · d5 aktiveringsenergi (F)
//   E DNA           e1 cell till DNA · e2 nukleotid · e3 vriden stege · e4 gen till protein · e5 kopiering · e6 baspar (F)
//   F Vitaminer     f1 de 13 vitaminerna · f2 radikal och antioxidant · f3 jonerna · m12 livets ämnen · f4 C och A (F)
//   (k6-m11 används inte längre och ritas inte om. AI-fotona a1, b2, c1, d4 är markörer i bok-figurtexter.js, vantar.)
//
// Färgsignaler: syre #C0392B, kväve #3D6BA8, grön ring #5a9668 = funktionell grupp, gul = det som lämnar; kvävebaserna
// och aminosyrorna i samma femfärgspalett. Kontrollerna sist körs på samma data som ritats; exit 1 vid FEL.
'use strict';
const path = require('path');
const ROT = path.join(__dirname, '..');
const UT = path.join(ROT, 'kapitel', 'organisk-kemi', 'delkapitel', 'livets-molekyler', 'img');
const B = require('./lib-svg-bokstav.js');
const { INK, SIGN, KOL, SYRE, KVAVE, VATE, VATSKA, GRA, GUL, FONT, r2, txt, sub, formelO, formelON, linje, cirkel, ellips, rekt, pil, DX, DY, FS, molekyl, H, OH, Odbl, rita, stub, rakna, bindTal, grannar, valens, element, antalAtom } = B;
const SK = B.skrivare(UT); const skriv = SK.skriv;
const KOND = require('./lib-kondensation.js');
const fs = require('fs');

// ---------- förenklad sockerring (Haworth-liknande): platt sexhörning, R 38; hörn v0 0° (C1, höger) … v5 300°; ringens O i v1 (60°, uppe till höger).
// Substituenter: C1 OH åt höger, C2 (v5) OH rakt ner, C3 (v4) OH rakt ner, C4 (v3) OH åt vänster (galaktos: uppåt), C5 (v2) CH₂OH radiellt upp-vänster.
// flip speglar ringen i sin vågräta axel (cellulosa: varannan ring vänd) – ringens O hamnar nere till höger, OH-grupperna byter upp/ner.
// Väteatomer på ringens kolatomer ritas inte (spec), men räknas i data: varje ring-C bär 1 H (C1–C5), CH₂OH bär 2 H + OH.
// Ringen större sedan 12 px-kravet (2026-12-21): R 42, bindningarna ut 32, text 17 (var 38, 30 och 13).
const RR = 42, SUBL = 32, RF = 17;
function sockerRing(cx, cy, o = {}) {
  const flip = o.flip ? -1 : 1, tag = o.tag || '', fs_ = o.fontsize || RF;
  const v = k => ({ x: cx + RR * Math.cos(k * Math.PI / 3), y: cy - flip * RR * Math.sin(k * Math.PI / 3) });
  const V = [0, 1, 2, 3, 4, 5].map(v);
  const ringO = o.ringO === undefined ? 1 : o.ringO;   // hörn för ringens syreatom (v1; fruktos: egen ritning)
  let s = `  <path d="M${V.map(p => `${r2(p.x)} ${r2(p.y)}`).join(' L')} Z" fill="none" stroke="${INK}" stroke-width="2" stroke-linejoin="round" data-ringform="${o.hexagon === false ? 5 : 6}" ${tag}/>\n`;
  // ringens syreatom: vit bakgrund + rött O
  s += cirkel(V[ringO].x, V[ringO].y, 13, VATE, 'none', 0) + txt(V[ringO].x, V[ringO].y + 6, 'O', `font-size="${fs_ + 1}" font-weight="bold" fill="${SYRE}" data-atom="O" data-ring-o="${(flip > 0) === (ringO < 3) ? 'upp' : 'ner'}" ${tag}`);
  const data = { C: 5, H: 5, O: 1, subs: [] };   // ringens fem kolatomer med ett väte var + ringens O
  // substituenter: {hörn, typ: 'OH'|'CH2OH'|'bryggaO'|'ledig'|'ledigO', dir:[dx,dy], namn, mark}
  const subs = o.subs || [{ h: 0, typ: 'OH', dir: [1, 0], namn: 'C1-OH' }, { h: 5, typ: 'OH', dir: [0, 1], namn: 'C2-OH' }, { h: 4, typ: 'OH', dir: [0, 1], namn: 'C3-OH' }, { h: 3, typ: 'OH', dir: [-1, 0], namn: 'C4-OH' }, { h: 2, typ: 'CH2OH', dir: [-0.7, -0.7], namn: 'C5-CH2OH' }];
  for (const sb of subs) {
    const p = V[sb.h], dx = sb.dir[0], dy = sb.dir[1] * flip, ex = p.x + dx * SUBL, ey = p.y + dy * SUBL;
    const st = `data-sub="${sb.namn}" ${tag}`;
    if (sb.typ === 'OH' || sb.typ === 'bryggaO' || sb.typ === 'ledigO') {
      s += linje(p.x + dx * 4, p.y + dy * 4, ex - dx * 10, ey - dy * 10, INK, 2, `data-bind="C-O" ${st}`);
      if (sb.markO) s += cirkel(ex, ey, 13, GUL, 'none', 0, `fill-opacity="0.75" data-lamnar="${sb.markO}"`);
      if (sb.gron) s += ellips(ex + dx * 8, ey + dy * 8, 26, 16, `data-ring="hydroxyl" data-gron="${sb.namn}" ${tag}`);
      s += txt(ex, ey + 6, 'O', `font-size="${fs_}" font-weight="bold" fill="${SYRE}" data-atom="O" ${st}`);
      data.O++; data.subs.push(sb.namn);
      if (sb.typ === 'OH') {
        const hx = ex + dx * 24, hy = ey + dy * 24;
        s += linje(ex + dx * 10, ey + dy * 10, hx - dx * 7, hy - dy * 7, INK, 2, `data-bind="O-H" ${st}`);
        if (sb.markH) s += cirkel(hx, hy, 11, GUL, 'none', 0, `fill-opacity="0.75" data-lamnar="${sb.markH}"`);
        s += txt(hx, hy + 6, 'H', `font-size="${fs_ - 1}" fill="${INK}" data-atom="H" ${st}`);
        data.H++;
      } else if (sb.typ === 'ledigO') { s += stub(ex, ey, dx * 30, dy * 30, st); }
    } else if (sb.typ === 'CH2OH') {
      s += linje(p.x + dx * 4, p.y + dy * 4, ex - dx * 14, ey - dy * 14, INK, 2, `data-bind="C-C" ${st}`);
      s += txt(ex + dx * 14, ey + 6 + dy * 14, sub('CH₂') + `<tspan fill="${SYRE}">O</tspan>H`, `font-size="${fs_}" font-weight="bold" data-grupp="CH2OH" ${st}`);
      data.C++; data.H += 3; data.O++; data.subs.push(sb.namn);
    } else if (sb.typ === 'ledig') { s += stub(p.x, p.y, dx * 34, dy * 34, st); }
    else if (sb.typ === 'brygga') { /* bindning ritas av anroparen */ }
  }
  return { svg: s, data, V, cx, cy };
}
// fruktos: femhörning, O i toppen till höger; C2 (höger) bär CH₂OH upp och OH ner, C3/C4 (nedre) OH ner, C5 (vänster) CH₂OH upp-vänster
function fruktosRing(cx, cy, tag = '') {
  const R = 40, V = [0, 1, 2, 3, 4].map(k => ({ x: cx + R * Math.cos(Math.PI / 2 - k * 2 * Math.PI / 5 + 2 * Math.PI / 5 * 0.5), y: cy - R * Math.sin(Math.PI / 2 - k * 2 * Math.PI / 5 + 2 * Math.PI / 5 * 0.5) }));
  // V[0] uppe till höger (O), V[1] nere till höger (C2), V[2] nere (C3), V[3] nere till vänster (C4), V[4] uppe till vänster (C5)
  let s = `  <path d="M${V.map(p => `${r2(p.x)} ${r2(p.y)}`).join(' L')} Z" fill="none" stroke="${INK}" stroke-width="2" stroke-linejoin="round" data-ringform="5" ${tag}/>\n`;
  s += cirkel(V[0].x, V[0].y, 13, VATE, 'none', 0) + txt(V[0].x, V[0].y + 6, 'O', `font-size="${RF}" font-weight="bold" fill="${SYRE}" data-atom="O" data-ring-o="upp" ${tag}`);
  const data = { C: 4, H: 3, O: 1 };   // fyra ringkol: C2 utan H, C3–C5 ett H var
  const oh = (p, dx, dy, namn) => { const ex = p.x + dx * SUBL, ey = p.y + dy * SUBL, hx = ex + dx * 24, hy = ey + dy * 24; data.O++; data.H++;
    return linje(p.x + dx * 4, p.y + dy * 4, ex - dx * 10, ey - dy * 10, INK, 2, `data-bind="C-O" data-sub="${namn}" ${tag}`) + txt(ex, ey + 6, 'O', `font-size="${RF}" font-weight="bold" fill="${SYRE}" data-atom="O" data-sub="${namn}" ${tag}`) + linje(ex + dx * 10, ey + dy * 10, hx - dx * 7, hy - dy * 7, INK, 2, `data-bind="O-H" ${tag}`) + txt(hx, hy + 6, 'H', `font-size="${RF - 1}" data-atom="H" data-sub="${namn}" ${tag}`); };
  const ch2oh = (p, dx, dy, namn) => { const ex = p.x + dx * SUBL, ey = p.y + dy * SUBL; data.C++; data.H += 3; data.O++;
    return linje(p.x + dx * 4, p.y + dy * 4, ex - dx * 14, ey - dy * 14, INK, 2, `data-bind="C-C" data-sub="${namn}" ${tag}`) + txt(ex + dx * 14, ey + 6 + dy * 14, sub('CH₂') + `<tspan fill="${SYRE}">O</tspan>H`, `font-size="${RF}" font-weight="bold" data-grupp="CH2OH" data-sub="${namn}" ${tag}`); };
  s += ch2oh(V[1], 0.85, -0.55, 'C2-CH2OH') + oh(V[1], 0.5, 0.85, 'C2-OH') + oh(V[2], 0, 1, 'C3-OH') + oh(V[3], -0.5, 0.85, 'C4-OH') + ch2oh(V[4], -0.85, -0.55, 'C5-CH2OH');
  return { svg: s, data, V };
}
const std = (r, ...extra) => Object.assign({ C: r.C, H: r.H, O: r.O }, ...extra);
const cnt = d => `${d.C} C, ${d.H} H, ${d.O} O`;

// ---------- M1. Glukos, fullständigt och förenklat (A, K1) ----------
// Minst 12 px figurtext på sidan (2026-12-21): 680 bred (900 förut), den fullständiga ringen R 60 i stället för 78, all text 17.
const M = {};
{
  const W = 680, HH = 420, cy = 175, TF = 'font-size="17"';
  let ut = '';
  // vänster: fullständig strukturformel som explicit molekyl (C i hörnen, H inåt, OH/CH₂OH utåt)
  const cx = 172, R = 70, m = molekyl();
  const v = k => ({ x: cx + R * Math.cos(k * Math.PI / 3), y: cy - R * Math.sin(k * Math.PI / 3) });
  const C = {}; C[1] = m.atom('C', v(0).x, v(0).y); const Or = m.atom('O', v(1).x, v(1).y); C[5] = m.atom('C', v(2).x, v(2).y); C[4] = m.atom('C', v(3).x, v(3).y); C[3] = m.atom('C', v(4).x, v(4).y); C[2] = m.atom('C', v(5).x, v(5).y);
  m.bond(C[1], Or); m.bond(Or, C[5]); m.bond(C[5], C[4]); m.bond(C[4], C[3]); m.bond(C[3], C[2]); m.bond(C[2], C[1]);
  const rad = (i, f) => { const a = m.atomer[i]; const dx = (a.x - cx) / R, dy = (a.y - cy) / R; return { dx: dx * f, dy: dy * f }; };
  for (const k of [1, 2, 3, 4, 5]) { const { dx, dy } = rad(C[k], 1); H(m, C[k], -dx * 28, -dy * 28); }   // H inåt
  for (const k of [1, 2, 3, 4]) { const { dx, dy } = rad(C[k], 1); OH(m, C[k], dx * 36, dy * 36); }     // OH utåt
  { const { dx, dy } = rad(C[5], 1); const c6 = m.atom('C', m.atomer[C[5]].x + dx * 40, m.atomer[C[5]].y + dy * 40); m.bond(C[5], c6);
    H(m, c6, -dy * 30, dx * 30); H(m, c6, dy * 30, -dx * 30); OH(m, c6, dx * 36, dy * 36); }
  ut += rita(m, { tag: 'data-del="fullstandig"', fontsize: 17 });
  M.m1full = m;
  ut += txt(cx, 330, 'fullständig strukturformel', `${TF} font-weight="bold"`) + txt(cx, 354, 'korrekt men svårläst', `${TF} font-style="italic"`);
  ut += pil(318, cy, 380, cy, INK, 2.2);
  // höger: förenklad
  const r = sockerRing(518, cy, { tag: 'data-del="forenklad"' }); ut += r.svg; M.m1enkel = r.data;
  const o = r.V[1];
  ut += linje(o.x + 8, o.y - 12, o.x + 34, o.y - 62, GRA, 1, 'stroke-dasharray="3 3"') + txt(o.x + 34, o.y - 70, 'ringens enda syreatom', `${TF} font-style="italic"`);
  ut += txt(518, 330, 'förenklad strukturformel', `${TF} font-weight="bold"`) + txt(518, 354, 'visar formen och grupperna', `${TF} font-style="italic"`);
  ut += txt(W / 2, HH - 18, 'samma molekyl: glukos, ' + formelO('C₆H₁₂O₆'), `${TF} font-weight="bold"`);
  skriv('k6-m1.svg', W, HH, 'Glukos ritad på två sätt. Till vänster fullständigt med alla atomer, till höger förenklat som en sexhörning där ett hörn är en röd syreatom och OH-grupper sticker ut', ut);
}

// ---------- M2. Tre sockerarter med samma formel (A, K2) ----------
// Minst 12 px figurtext på sidan (2026-12-21): 680 bred (960 förut), ringarna R 42 och text 17.
{
  const W = 680, HH = 360, cy = 160, X = [112, 340, 568], TF = 'font-size="17"';
  let ut = '';
  const g = sockerRing(X[0], cy, { tag: 'data-molekyl="glukos"', subs: [{ h: 0, typ: 'OH', dir: [1, 0], namn: 'C1-OH' }, { h: 5, typ: 'OH', dir: [0, 1], namn: 'C2-OH' }, { h: 4, typ: 'OH', dir: [0, 1], namn: 'C3-OH' }, { h: 3, typ: 'OH', dir: [-1, 0], namn: 'C4-OH', gron: true }, { h: 2, typ: 'CH2OH', dir: [0, -1], namn: 'C5-CH2OH' }] });
  const ga = sockerRing(X[1], cy, { tag: 'data-molekyl="galaktos"', subs: [{ h: 0, typ: 'OH', dir: [1, 0], namn: 'C1-OH' }, { h: 5, typ: 'OH', dir: [0, 1], namn: 'C2-OH' }, { h: 4, typ: 'OH', dir: [0, 1], namn: 'C3-OH' }, { h: 3, typ: 'OH', dir: [-0.85, -0.5], namn: 'C4-OH', gron: true }, { h: 2, typ: 'CH2OH', dir: [0, -1], namn: 'C5-CH2OH' }] });
  const f = fruktosRing(X[2], cy + 6, 'data-molekyl="fruktos"');
  ut += g.svg + ga.svg + f.svg; M.m2 = { glukos: g.data, galaktos: ga.data, fruktos: f.data };
  ['glukos', 'galaktos', 'fruktos'].forEach((n, i) => { ut += txt(X[i], 284, n, `${TF} font-weight="bold"`) + txt(X[i], 308, formelO('C₆H₁₂O₆'), `${TF} data-formel="${n}"`); });
  ut += txt(W / 2, 348, 'samma formel, tre olika ämnen – de är isomerer', `${TF} font-style="italic"`);
  // ”enda skillnaden” ovanför, med streckade linjer till de två gröna ringarna (glukos C4-OH åt vänster, galaktos uppåt vänster)
  const gg = (r, h, d) => ({ x: r.V[h].x + d[0] * SUBL, y: r.V[h].y - d[1] * SUBL });
  { const p1 = gg(g, 3, [-1, 0]), p2 = gg(ga, 3, [-0.85, 0.5]), lx = (X[0] + X[1]) / 2 + 20;
    ut += txt(lx, 30, 'enda skillnaden', `${TF} font-style="italic" fill="${SIGN}"`) + linje(lx - 50, 38, p1.x - 6, p1.y - 18, SIGN, 1, 'stroke-dasharray="3 3"') + linje(lx + 20, 38, p2.x - 4, p2.y - 18, SIGN, 1, 'stroke-dasharray="3 3"'); }
  skriv('k6-m2.svg', W, HH, 'Tre sockerringar. Glukos och galaktos som sexhörningar, fruktos som femhörning. Under alla tre står samma formel C6H12O6', ut);
}

// ---------- kondensationsbilderna M3 och M7 – delade i två figurer var (2026-12-21), som k5-l9 och k5-l9b ----------
// Minst 12 px figurtext på sidan vid 1366 × 768: de tre stegen under varandra blev för höga för bokens maxhöjd (texten cirka
// 5,6 px). Delade i steg 1–2 (k6-m3, k6-m7) och steg 3 med ordreaktionen (k6-m3b, k6-m7b), med var sin markör (A K3 och K8,
// C K2 och K7). Egna mått, inte längre lib-kondensation.js; samma delar och färger som k5-l9: gul markering på det som lämnar,
// vattenrutan, stubbarna, den gröna bindningen, och dubbelpilen som förut (öppen punkt nr 9 i LEVERANSGUIDE-KEMI-TILLAGG).
const KTF = 17;
const kRub = (y, t) => txt(20, y, t, `font-size="${KTF}" font-style="italic" fill="${SIGN}" text-anchor="start"`);
// vattenrutan mellan molekylerna i steg 2, pilen ”lämnar” uppåt ovanför rutan
const kVatten = (wx, wy) => { const w = molekyl(); const wo = w.atom('O', wx, wy - 8); H(w, wo, -30, 22); H(w, wo, 30, 22);
  return { w, s: rekt(wx - 62, wy - 48, 124, 100, GUL, 'fill-opacity="0.35" rx="8" data-del="vattenruta"') + rita(w, { tag: 'data-steg="2" data-molekyl="vatten"' })
    + txt(wx, wy + 42, formelO('H₂O'), `font-size="${KTF}" font-weight="bold"`) + pil(wx, wy - 52, wx, wy - 86, INK, 1.8) + txt(wx + 10, wy - 66, 'lämnar', `font-size="${KTF}" font-style="italic" text-anchor="start"`) }; };
const kLamnar = (x, y) => txt(x, y, 'dessa två lämnar', `font-size="${KTF}" font-style="italic" fill="${INK}"`) + linje(x - 62, y + 8, x + 62, y + 8, GUL, 3);
// ordreaktionen med dubbelpil (kondensation åt höger, hydrolys åt vänster), som i M3 och M7 förut
const kReaktion = (W, fy, v, h) => txt(W / 2 - 50, fy, v, `font-size="${KTF}" font-style="italic" text-anchor="end"`) + txt(W / 2 + 50, fy, h, `font-size="${KTF}" font-style="italic" text-anchor="start"`)
  + linje(W / 2 - 38, fy - 9, W / 2 + 38, fy - 9, INK, 1.6) + linje(W / 2 + 38, fy - 9, W / 2 + 31, fy - 14, INK, 1.6) + linje(W / 2 - 38, fy - 3, W / 2 + 38, fy - 3, INK, 1.6) + linje(W / 2 - 38, fy - 3, W / 2 - 31, fy + 2, INK, 1.6);
// ---------- M3. Två sockerringar kopplas ihop (A, K3 och K8) ----------
{
  const W = 660, Y1 = 134, Y2 = 392, LC = 150, RC = 500, MX = (LC + RC) / 2;
  const stdSubs = (c1, c4) => [c1, { h: 5, typ: 'OH', dir: [0, 1], namn: 'C2-OH' }, { h: 4, typ: 'OH', dir: [0, 1], namn: 'C3-OH' }, c4, { h: 2, typ: 'CH2OH', dir: [0, -1], namn: 'C5-CH2OH' }];   // CH₂OH rakt upp
  let ut = kRub(30, 'Steg 1 – utgångsämnena');
  {
    const l = sockerRing(LC, Y1, { tag: 'data-steg="1" data-molekyl="glukos-v"', subs: stdSubs({ h: 0, typ: 'OH', dir: [1, 0], namn: 'C1-OH', markO: 'vanster-OH', markH: 'vanster-OH' }, { h: 3, typ: 'OH', dir: [-1, 0], namn: 'C4-OH' }) });
    const r = sockerRing(RC, Y1, { tag: 'data-steg="1" data-molekyl="glukos-h"', subs: stdSubs({ h: 0, typ: 'OH', dir: [1, 0], namn: 'C1-OH' }, { h: 3, typ: 'OH', dir: [-1, 0], namn: 'C4-OH', markH: 'hoger-H' }) });
    M.m3s1 = { v: l.data, h: r.data };
    ut += l.svg + r.svg + txt(LC, Y1 + 122, 'glukos', `font-size="${KTF}" font-weight="bold"`) + txt(RC, Y1 + 122, 'glukos', `font-size="${KTF}" font-weight="bold"`) + kLamnar(MX, Y1 - 44);
  }
  ut += kRub(Y2 - 108, 'Steg 2 – vattnet lämnar');
  {
    const l = sockerRing(LC, Y2, { tag: 'data-steg="2" data-molekyl="glukos-v"', subs: stdSubs({ h: 0, typ: 'ledig', dir: [1, 0], namn: 'C1-ledig' }, { h: 3, typ: 'OH', dir: [-1, 0], namn: 'C4-OH' }) });
    const r = sockerRing(RC, Y2, { tag: 'data-steg="2" data-molekyl="glukos-h"', subs: stdSubs({ h: 0, typ: 'OH', dir: [1, 0], namn: 'C1-OH' }, { h: 3, typ: 'ledigO', dir: [-1, 0], namn: 'C4-O' }) });
    M.m3s2 = { v: l.data, h: r.data };
    const v = kVatten(MX, Y2 - 6); M.m3s2.vatten = v.w;
    ut += l.svg + r.svg + v.s + txt(W / 2, Y2 + 124, 'OH från den ena och H från den andra bildar vatten', `font-size="${KTF}" font-style="italic"`);
  }
  skriv('k6-m3.svg', W, Y2 + 136, 'Två glukosringar kopplas ihop, steg 1 och 2. Först är en OH-grupp i den ena ringen och en väteatom i den andra markerade, sedan bildar de en vattenmolekyl som lämnar', ut);
}
{
  const W = 520, Y3 = 140, ox = W / 2, lc = ox - 46 - RR, rc = ox + 46 + RR;
  const stdSubs = (c1, c4) => [c1, { h: 5, typ: 'OH', dir: [0, 1], namn: 'C2-OH' }, { h: 4, typ: 'OH', dir: [0, 1], namn: 'C3-OH' }, c4, { h: 2, typ: 'CH2OH', dir: [0, -1], namn: 'C5-CH2OH' }];
  let ut = kRub(30, 'Steg 3 – glykosidbindningen');
  const l = sockerRing(lc, Y3, { tag: 'data-steg="3" data-molekyl="maltos"', subs: stdSubs({ h: 0, typ: 'brygga', dir: [1, 0], namn: 'C1-brygga' }, { h: 3, typ: 'OH', dir: [-1, 0], namn: 'C4-OH' }) });
  const r = sockerRing(rc, Y3, { tag: 'data-steg="3" data-molekyl="maltos"', subs: stdSubs({ h: 0, typ: 'OH', dir: [1, 0], namn: 'C1-OH' }, { h: 3, typ: 'brygga', dir: [-1, 0], namn: 'C4-brygga' }) });
  M.m3s3 = { v: l.data, h: r.data };
  ut += l.svg + r.svg;
  ut += linje(lc + RR + 4, Y3, ox - 12, Y3, SIGN, 3.2, 'data-bind="C-O" data-mark="glykosidbindning" data-steg="3"') + linje(ox + 12, Y3, rc - RR - 4, Y3, SIGN, 3.2, 'data-bind="O-C" data-mark="glykosidbindning" data-steg="3"');
  ut += txt(ox, Y3 + 6, 'O', `font-size="${RF}" font-weight="bold" fill="${SYRE}" data-atom="O" data-brygga="1" data-steg="3"`);
  ut += KOND.bindRing(ox, Y3, 'glykosidbindning', 'glykosidbindning', 118);
  ut += txt(ox, Y3 + 148, 'maltos, ' + formelO('C₁₂H₂₂O₁₁'), `font-size="${KTF}" font-weight="bold"`);
  ut += kReaktion(W, Y3 + 188, 'två monosackarider', 'en disackarid + vatten');
  skriv('k6-m3b.svg', W, Y3 + 200, 'Två glukosringar kopplas ihop, steg 3. Ringarna sitter ihop med en glykosidbindning via en syreatom. Under står maltos med sin formel och ordreaktionen två monosackarider ger en disackarid och vatten', ut);
}

// ---------- M4. Stärkelse och cellulosa (A, K4) ----------
// Minst 12 px figurtext på sidan (2026-12-21): 700 bred (960 förut), namnen ovanför kedjorna i stället för till vänster,
// ringarna R 42 och text 17–18.
{
  const W = 700, HH = 540, X0 = 108, STEG = 2 * RR + 76, TF = 'font-size="19"';
  let ut = '';
  const kedjaRingar = (y, flipVar, namn, boj) => {
    let s = ''; const d = [];
    for (let i = 0; i < 4; i++) {
      const cx = X0 + i * STEG, cy = y + (boj ? [0, -8, -8, 0][i] : 0), flip = flipVar && i % 2 === 1;
      const c1 = i < 3 ? { h: 0, typ: 'brygga', dir: [1, 0], namn: 'C1-brygga' } : { h: 0, typ: 'OH', dir: [1, 0], namn: 'C1-OH' };
      const c4 = i > 0 ? { h: 3, typ: 'brygga', dir: [-1, 0], namn: 'C4-brygga' } : { h: 3, typ: 'OH', dir: [-1, 0], namn: 'C4-OH' };
      const r = sockerRing(cx, cy, { flip, tag: `data-kedja="${namn}" data-enhet="${i + 1}"`, subs: [c1, { h: 5, typ: 'OH', dir: [0, 1], namn: 'C2-OH', gron: true }, { h: 4, typ: 'OH', dir: [0, 1], namn: 'C3-OH' }, c4, { h: 2, typ: 'CH2OH', dir: [-0.7, -0.7], namn: 'C5-CH2OH' }] });
      s += r.svg; d.push(r.data);
      if (i < 3) { const ncy = y + (boj ? [0, -8, -8, 0][i + 1] : 0), ox = cx + STEG / 2; s += linje(cx + RR + 4, cy, ox - 12, cy + (ncy - cy) / 2, INK, 2, `data-bind="C-O" data-kedja="${namn}"`) + linje(ox + 12, cy + (ncy - cy) / 2, cx + STEG - RR - 4, ncy, INK, 2, `data-bind="O-C" data-kedja="${namn}"`) + txt(ox, cy + (ncy - cy) / 2 + 6, 'O', `font-size="${RF}" font-weight="bold" fill="${SYRE}" data-atom="O" data-brygga="1" data-kedja="${namn}"`); }
    }
    return { svg: s, d };
  };
  const st = kedjaRingar(128, false, 'starkelse', true), ce = kedjaRingar(378, true, 'cellulosa', false);
  ut += st.svg + ce.svg; M.m4 = { st: st.d, ce: ce.d };
  ut += txt(16, 22, 'stärkelse', `${TF} font-weight="bold" text-anchor="start"`) + txt(114, 22, '– alla ringar åt samma håll', `${TF} font-style="italic" text-anchor="start"`);
  ut += txt(16, 256, 'cellulosa', `${TF} font-weight="bold" text-anchor="start"`) + txt(114, 256, '– varannan ring vänd', `${TF} font-style="italic" text-anchor="start"`);
  // vätebindningar till nästa kedja under cellulosan
  [1, 2, 3].forEach(i => { const x = X0 + (i - 0.5) * STEG; ut += linje(x, 468, x, 490, GRA, 1.4, 'stroke-dasharray="4 4" data-vatebindning="1"'); });
  ut += txt(X0 + 1.5 * STEG, 512, 'kedjorna kan ligga tätt', `${TF} font-style="italic" fill="${GRA}"`);
  ut += txt(W / 2, HH + 2, 'röd = ringens syreatom · grön ring = samma OH-grupp i varje ring', `${TF} font-style="italic" fill="${GRA}"`);
  skriv('k6-m4.svg', W, HH + 14, 'Två kedjor av fyra sockerringar. I den övre är alla ringar vända åt samma håll. I den nedre är varannan ring vänd ett halvt varv, och kedjan blir rakare', ut);
}

// ---------- M5. Fettmolekylen (B, K1) ----------
// Minst 12 px figurtext på sidan (2026-12-21): 640 bred (960 förut), kedjorna 14 per kolatom i stället för 20 och raderna
// 90 isär i stället för 120, som k5-l10. Text 17.
{
  const W = 640, HH = 400, GX = 92, GY0 = 70, GDY = 96, KS = 14, TF = 'font-size="17"';
  let ut = '';
  const g = molekyl(); const cs = [];
  for (let i = 0; i < 3; i++) { cs.push(g.atom('C', GX, GY0 + i * GDY)); if (i) g.bond(cs[i - 1], cs[i]); }
  H(g, cs[0], -DX, 0); H(g, cs[0], 0, -DY); H(g, cs[1], -DX, 0); H(g, cs[2], -DX, 0); H(g, cs[2], 0, DY);
  const os = cs.map(c => { const o = g.atom('O', GX + DX, g.atomer[c].y); g.bond(c, o); return o; });
  ut += rita(g, { tag: 'data-molekyl="glycerol"' }) + txt(GX - 10, GY0 + 2 * GDY + DY + 36, 'glycerol', `${TF} font-weight="bold"`);
  const langd = [12, 16, 18], knyck = [false, true, false];
  os.forEach((o, i) => {
    const oa = g.atomer[o], cx = oa.x + DX, cy = oa.y, f = molekyl(); const c = f.atom('C', cx, cy); Odbl(f, c, 0, -DY);
    ut += linje(oa.x + 13, oa.y, cx - 13, cy, SIGN, 3.2, `data-bind="O-C" data-mark="esterbindning" data-fettsyra="${i + 1}"`) + rita(f, { tag: `data-fettsyra="${i + 1}"` });
    ut += ellips(cx + 6, cy - 12, 30, 30, `data-ring="karboxyl" data-fettsyra="${i + 1}"`);
    // kedjan: n − 1 segment om 14; den mellersta med en knyck (dubbelbindning) vid segment 7
    let x = cx + 14, y = cy, d = `M${x} ${y}`, ang = 0, dbl = '';
    for (let k = 0; k < langd[i] - 1; k++) {
      if (knyck[i] && k === 7) { ang = -0.38; dbl = `  <line x1="${r2(x - 5)}" y1="${r2(y + 6)}" x2="${r2(x + 5)}" y2="${r2(y + 6)}" stroke="${SIGN}" stroke-width="2.2" data-dubbel="1"/>\n`; }
      const seg = KS, up = k % 2 ? 7 : -7; const ddx = seg * Math.cos(ang) + (-up) * Math.sin(ang), ddy = up * Math.cos(ang) + seg * Math.sin(ang);
      x += ddx; y += ddy; d += ` L${r2(x)} ${r2(y)}`;
    }
    ut += `  <path d="${d}" fill="none" stroke="${KOL}" stroke-width="2.4" stroke-linejoin="round" data-kedja="${i + 1}" data-kol="${langd[i]}" data-knyck="${knyck[i] ? 1 : 0}"/>\n` + dbl;
    ut += txt(x + 10, y + 6, `fettsyra ${i + 1} · ${langd[i]} C`, `${TF} font-style="italic" text-anchor="start"`);
    ut += ellips((oa.x + cx) / 2, cy, 34, 18, `data-ring="esterbindning" data-fettsyra="${i + 1}"`);
  });
  ut += txt(GX + 2.4 * DX, GY0 + 2 * GDY + DY + 36, 'tre esterbindningar', `${TF} font-weight="bold" fill="${SIGN}" text-anchor="start"`);
  ut += txt(W / 2, HH - 14, 'glycerol + tre fettsyror → fett + tre vattenmolekyler', `${TF} font-style="italic"`);
  skriv('k6-m5.svg', W, HH, 'En fettmolekyl. Till vänster glycerol med tre bindningar ut, till höger tre fettsyror av olika längd. Den mellersta har en knyck. De tre esterbindningarna är inringade', ut);
}

// ---------- M6. Raka och knyckiga kedjor (B, K2) ----------
// Minst 12 px figurtext på sidan (2026-12-21): 680 bred (960 förut), panelerna 310 breda och kedjorna 12 segment i
// stället för 16. Text 17.
{
  const W = 680, HH = 440, PW = 310, NS = 12, TF = 'font-size="17"';
  let ut = '';
  const panel = (x0, knyck, tag) => {
    let s = rekt(x0, 20, PW, 250, VATE, `rx="8" stroke="${INK}" stroke-width="1.2" data-panel="${tag}"`);
    const pts = []; const gap = knyck ? 27 : 26, y0 = knyck ? 32 : 62;
    for (let i = 0; i < 6; i++) {
      let x = x0 + 20, y = y0 + i * gap, d = `M${x} ${y}`, ang = 0; const p = [[x, y]];
      for (let k = 0; k < NS; k++) { if (knyck && k === 7 - i) { /* knycken förskjuten per kedja (nedre först) så att mellanrummen öppnar sig efter knycken */ ang = 0.42; s += `  <line x1="${r2(x - 5)}" y1="${r2(y + 6)}" x2="${r2(x + 5)}" y2="${r2(y + 6)}" stroke="${SIGN}" stroke-width="2.2" data-dubbel="1" data-panel="${tag}"/>\n`; }
        const up = k % 2 ? 7 : -7, ddx = 22 * Math.cos(ang) + (-up) * Math.sin(ang), ddy = up * Math.cos(ang) + 22 * Math.sin(ang); x += ddx; y += ddy; d += ` L${r2(x)} ${r2(y)}`; p.push([x, y]); }
      s += `  <path d="${d}" fill="none" stroke="${KOL}" stroke-width="2.2" stroke-linejoin="round" data-kedja="${i + 1}" data-panel="${tag}"/>\n`; pts.push(p);
    }
    // van der Waals-krafter: korta streckade linjer mellan grannkedjor där de ligger nära (< 34)
    let n = 0;
    for (let i = 0; i < 5; i++) for (let k = 1; k < NS; k += 2) { const a = pts[i][k], b = pts[i + 1][k]; const dist = Math.hypot(a[0] - b[0], a[1] - b[1]); if (dist < 34) { s += linje(a[0], a[1] + 4, b[0], b[1] - 4, GRA, 1.2, `stroke-dasharray="3 3" data-vdw="1" data-panel="${tag}"`); n++; } }
    return { svg: s, n };
  };
  const m = panel(20, false, 'mattade'), o = panel(350, true, 'omattade'); ut += m.svg + o.svg; M.m6 = { m: m.n, o: o.n };
  ut += txt(175, 300, 'mättade', `${TF} font-weight="bold"`) + txt(175, 324, 'raka kedjor, packas tätt', `${TF} font-style="italic"`) + txt(175, 348, 'fast vid rumstemperatur', `${TF} font-weight="bold" fill="${GRA}"`);
  ut += txt(505, 300, 'omättade', `${TF} font-weight="bold"`) + txt(505, 324, 'knyckiga kedjor, packas glest', `${TF} font-style="italic"`) + txt(505, 348, 'flytande vid rumstemperatur', `${TF} font-weight="bold" fill="${VATSKA}"`);
  ut += txt(W / 2, 392, 'fler kontaktpunkter betyder starkare attraktion', `${TF} font-style="italic"`) + txt(W / 2, 416, 'och högre smältpunkt', `${TF} font-style="italic"`);
  skriv('k6-m6.svg', W, HH, 'Till vänster sex raka fettsyrekedjor som ligger tätt packade med många attraktionslinjer mellan sig. Till höger sex kedjor med en knyck var, som inte kan packas lika tätt och har färre attraktionslinjer', ut);
}

// ---------- aminosyror (bokstavsstil, explicit molekyl): N–Cα(H)(R)–C(=O)–OH; R som ruta i signaturfärg ----------
const rutaR = (x, y) => rekt(x - 15, y - 13, 30, 26, SIGN, 'fill-opacity="0.18" rx="4" stroke="' + SIGN + '" stroke-width="1.2" data-sidokedja="1"');
function aminosyra(x0, y, o = {}) {
  const m = molekyl(); const n = m.atom('N', x0, y); const ca = m.atom('C', x0 + DX, y); const c = m.atom('C', x0 + 2 * DX, y); m.bond(n, ca); m.bond(ca, c);
  const h1 = H(m, n, -0.75 * DX, -0.7 * DY, o.hN1 || {}); const h2 = H(m, n, -0.75 * DX, 0.7 * DY);
  H(m, ca, 0, DY); const r = m.atom('R', x0 + DX, y - DY, { farg: SIGN, bak: rutaR(x0 + DX, y - DY) }); m.bond(ca, r);
  const od = Odbl(m, c, 0, -DY); const [oo, oh] = OH(m, c, DX, 0, o.OH || {});
  Object.assign(m, { n, ca, c, h1, h2, od, o: oo, oh, r }); return m;
}
const aminoRing = (m, tag = '') => { const a = m.atomer[m.n]; return ellips(a.x - 14, a.y, 44, 38, `data-ring="amino" ${tag}`); };
const karboxylRing = (m, tag = '') => { const a = m.atomer[m.c]; return ellips(a.x + DX * 0.85, a.y - DY * 0.45, DX * 1.4, DY * 1.3, `data-ring="karboxyl" ${tag}`); };
const M7 = {};
// ---------- M7. Två aminosyror kopplas ihop (C, K2 och K7) ----------
{
  const W = 640, Y1 = 122, Y2 = 298, XL = 52, XR = 412, MX = (XL + 2 * DX + 34 + XR - 34) / 2;
  let ut = kRub(30, 'Steg 1 – utgångsämnena');
  {
    const l = aminosyra(XL, Y1), r = aminosyra(XR, Y1);
    for (const i of [l.o, l.oh]) { const a = l.atomer[i]; a.bak = KOND.lamnar(a, 'vanster-OH'); a.mark = 'vanster-OH'; }
    { const a = r.atomer[r.h1]; a.bak = KOND.lamnar(a, 'hoger-H'); a.mark = 'hoger-H'; }
    M7.steg1 = { v: l, h: r };
    ut += rita(l, { tag: 'data-steg="1" data-molekyl="aminosyra-v"' }) + karboxylRing(l, 'data-steg="1"') + rita(r, { tag: 'data-steg="1" data-molekyl="aminosyra-h"' }) + aminoRing(r, 'data-steg="1"')
      + txt(XL + DX, Y1 + 76, 'aminosyra', `font-size="${KTF}" font-weight="bold"`) + txt(XR + DX, Y1 + 76, 'aminosyra', `font-size="${KTF}" font-weight="bold"`);
  }
  ut += kRub(Y2 - 76, 'Steg 2 – vattnet lämnar');
  {
    const l = aminosyra(XL, Y2), r = aminosyra(XR, Y2); const lc = l.atomer[l.c], rn = r.atomer[r.n];
    l.ta([l.o, l.oh]); r.ta([r.h1]); M7.steg2 = { v: l, h: r };
    const v = kVatten(MX, Y2 - 6); M7.steg2.vatten = v.w;
    ut += rita(l, { tag: 'data-steg="2" data-molekyl="aminosyra-v"' }) + stub(lc.x, lc.y, DX, 0, 'data-steg="2" data-molekyl="aminosyra-v"') + rita(r, { tag: 'data-steg="2" data-molekyl="aminosyra-h"' }) + stub(rn.x, rn.y, -0.75 * DX, -0.7 * DY, 'data-steg="2" data-molekyl="aminosyra-h"')
      + v.s + txt(W / 2, Y2 + 82, 'OH från karboxylgruppen och H från aminogruppen bildar vatten', `font-size="${KTF}" font-style="italic"`);
  }
  // ”dessa två lämnar” i steg 1, ovanför mellanrummet mellan karboxylringen och aminoringen (inte över ringen)
  ut += kLamnar(MX + 30, Y1 - 80);
  skriv('k6-m7.svg', W, Y2 + 96, 'Två aminosyror kopplas ihop, steg 1 och 2. Den vänstra lämnar en OH-grupp från sin karboxylgrupp och den högra en väteatom från sin aminogrupp. De bildar en vattenmolekyl som lämnar', ut);
}
{
  const W = 540, Y3 = 110, x0 = 104;
  let ut = kRub(30, 'Steg 3 – peptidbindningen');
  const m = molekyl();
  const n1 = m.atom('N', x0, Y3), ca1 = m.atom('C', x0 + DX, Y3), c1 = m.atom('C', x0 + 2 * DX, Y3); m.bond(n1, ca1); m.bond(ca1, c1);
  H(m, n1, -0.75 * DX, -0.7 * DY); H(m, n1, -0.75 * DX, 0.7 * DY); H(m, ca1, 0, DY); const r1 = m.atom('R', x0 + DX, Y3 - DY, { farg: SIGN, bak: rutaR(x0 + DX, Y3 - DY) }); m.bond(ca1, r1); Odbl(m, c1, 0, -DY);
  const n2 = m.atom('N', x0 + 3 * DX, Y3); m.bond(c1, n2, 1, { farg: SIGN, bredd: 3.2, mark: 'peptidbindning' }); H(m, n2, 0, DY);
  const ca2 = m.atom('C', x0 + 4 * DX, Y3), c2 = m.atom('C', x0 + 5 * DX, Y3); m.bond(n2, ca2); m.bond(ca2, c2); H(m, ca2, 0, DY); const r2_ = m.atom('R', x0 + 4 * DX, Y3 - DY, { farg: SIGN, bak: rutaR(x0 + 4 * DX, Y3 - DY) }); m.bond(ca2, r2_); Odbl(m, c2, 0, -DY); OH(m, c2, DX, 0);
  M7.steg3 = { peptid: m, c1, n2 };
  ut += rita(m, { tag: 'data-steg="3" data-molekyl="peptid"' }) + KOND.bindRing(x0 + 2.5 * DX, Y3, 'peptidbindning', 'peptidbindning', 84);
  ut += txt(W / 2, Y3 + 118, 'dipeptid – två aminosyror i kedja', `font-size="${KTF}" font-weight="bold"`);
  ut += kReaktion(W, Y3 + 158, 'aminosyra + aminosyra', 'peptid + vatten');
  skriv('k6-m7b.svg', W, Y3 + 170, 'Två aminosyror kopplas ihop, steg 3. Kvar blir en peptidbindning mellan karboxylgruppens kolatom och aminogruppens kväveatom. Under står ordreaktionen aminosyra plus aminosyra ger peptid och vatten', ut);
}

// ---------- M8. Aminosyrans uppbyggnad (C, K1) ----------
// Minst 12 px figurtext på sidan (2026-12-21): 640 bred (900 förut), sidokedjans förklaring i två rader ovanför. Text 17.
{
  const W = 640, HH = 380, S = 1.5, x = 330, y = 190, TF = 'font-size="17"';
  let ut = '';
  const m = molekyl(); const ca = m.atom('C', x, y); const n = m.atom('N', x - DX * S, y); m.bond(ca, n); H(m, n, -DX * 0.7 * S, -DY * 0.6 * S); H(m, n, -DX * 0.7 * S, DY * 0.6 * S);
  const c = m.atom('C', x + DX * S, y); m.bond(ca, c); Odbl(m, c, 0, -DY * S); OH(m, c, DX * S, 0);
  H(m, ca, 0, DY * S); const r = m.atom('R', x, y - DY * S, { farg: SIGN, bak: rekt(x - 22, y - DY * S - 19, 44, 38, SIGN, `fill-opacity="0.18" rx="5" stroke="${SIGN}" stroke-width="1.4" data-sidokedja="1"`) }); m.bond(ca, r);
  M.m8 = m;
  ut += rita(m, { tag: 'data-molekyl="aminosyra"', fontsize: FS * 1.3 });
  ut += ellips(x - DX * S - 18, y, 62, 52, 'data-ring="amino"') + ellips(x + DX * S * 1.9, y - DY * S * 0.4, DX * S * 1.4, DY * S * 1.2, 'data-ring="karboxyl"');
  ut += txt(x - DX * S - 40, y + 84, 'aminogrupp –NH₂'.replace('NH₂', formelON('NH₂')), `${TF} font-weight="bold"`) + txt(x - DX * S - 40, y + 106, 'kan ta upp en vätejon', `${TF} font-style="italic"`) + txt(x - DX * S - 40, y + 128, '– basisk', `${TF} font-style="italic"`);
  ut += txt(x + DX * S * 1.9 + 20, y + 84, 'karboxylgrupp –COOH'.replace('COOH', formelO('COOH')), `${TF} font-weight="bold"`) + txt(x + DX * S * 1.9 + 20, y + 106, 'kan avge en vätejon', `${TF} font-style="italic"`) + txt(x + DX * S * 1.9 + 20, y + 128, '– sur', `${TF} font-style="italic"`);
  ut += linje(x + 24, y - DY * S - 18, x + 60, y - DY * S - 66, GRA, 1, 'stroke-dasharray="3 3"') + txt(x + 64, y - DY * S - 94, 'sidokedja R – det enda som', `${TF} font-style="italic" text-anchor="start"`) + txt(x + 64, y - DY * S - 72, 'skiljer aminosyrorna åt', `${TF} font-style="italic" text-anchor="start"`);
  ut += txt(W / 2, HH - 14, 'alla tjugo aminosyror ser likadana ut – utom i rutan', `${TF} font-style="italic"`);
  skriv('k6-m8.svg', W, HH, 'En aminosyra. I mitten en kolatom med fyra bindningar: en aminogrupp till vänster med blå kväveatom, en karboxylgrupp till höger med röda syreatomer, en sidokedja märkt R uppåt och en väteatom nedåt', ut);
}

// ---------- M9/M10: aminosyror som rutor; veckad form på samma koordinater i båda ----------
const ENH = [['G', '#a8c4d8'], ['A', '#e8c547'], ['L', '#5a9668'], ['S', '#c9a1a1'], ['K', '#8A8A8A']];
const enhet = (x, y, i, tag) => rekt(x - 17, y - 15, 34, 30, ENH[i][1], `fill-opacity="0.55" rx="5" stroke="${INK}" stroke-width="1.3" data-enhet="${i + 1}" ${tag}`) + txt(x, y + 6, ENH[i][0], `font-size="17" font-weight="bold" ${tag}`);
const VECK = [[0, 0], [44, -38], [92, -8], [70, 44], [22, 56]];   // veckad form: fem rutor längs en följbar slinga
const veckad = (x0, y0, tag, svaga) => { let s = ''; const P = VECK.map(([dx, dy]) => [x0 + dx, y0 + dy]);
  for (let i = 0; i < 4; i++) s += linje(P[i][0], P[i][1], P[i + 1][0], P[i + 1][1], SIGN, 3, `data-bind="peptid" ${tag}`);
  if (svaga) { s += linje(P[0][0] + 10, P[0][1] - 6, P[2][0] - 10, P[2][1] - 2, GRA, 1.2, `stroke-dasharray="3 3" data-svag="1" ${tag}`) + linje(P[1][0] + 8, P[1][1] + 10, P[3][0] - 6, P[3][1] - 8, GRA, 1.2, `stroke-dasharray="3 3" data-svag="1" ${tag}`) + linje(P[0][0] + 6, P[0][1] + 12, P[4][0] - 4, P[4][1] - 10, GRA, 1.2, `stroke-dasharray="3 3" data-svag="1" ${tag}`); }
  P.forEach(([x, y], i) => { s += enhet(x, y, i, tag); }); return s; };
// ---------- M9. Från kedja till form (C, K3) ----------
// Minst 12 px figurtext på sidan (2026-12-21): de tre stegen under varandra (580 bred) i stället för i rad (960). Text 17.
{
  const W = 580, HH = 466, TF = 'font-size="17"', LX = 300, RUB = `${TF} font-style="italic" fill="${SIGN}" text-anchor="start"`;
  let ut = '';
  ut += txt(20, 24, 'Steg 1 – aminosyror', RUB);
  [0, 1, 2, 3, 4].forEach(i => { ut += enhet(60 + i * 46 + (i % 2 ? 6 : -6), 70 + (i % 2 ? 18 : -14), i, 'data-steg="1"'); });
  ut += txt(LX, 76, 'tjugo att välja mellan', `${TF} font-weight="bold" text-anchor="start"`);
  ut += pil(152, 108, 152, 138, INK, 2);
  ut += txt(20, 160, 'Steg 2 – kedja', RUB);
  [0, 1, 2, 3, 4].forEach(i => { const x = 60 + i * 50; if (i) ut += linje(x - 50 + 17, 200, x - 17, 200, SIGN, 3, 'data-bind="peptid" data-steg="2"'); ut += enhet(x, 200, i, 'data-steg="2"'); });
  ut += txt(LX, 184, 'polypeptid', `${TF} font-weight="bold" text-anchor="start"`) + txt(LX, 208, 'ordningen bestämmer', `${TF} font-style="italic" text-anchor="start"`) + txt(LX, 230, 'vilket protein det blir', `${TF} font-style="italic" text-anchor="start"`);
  ut += pil(152, 230, 152, 260, INK, 2);
  ut += txt(20, 282, 'Steg 3 – veckad form', RUB);
  ut += veckad(110, 352, 'data-steg="3"', true);
  ut += txt(LX, 330, 'protein', `${TF} font-weight="bold" text-anchor="start"`) + txt(LX, 354, 'formen avgör funktionen', `${TF} font-style="italic" text-anchor="start"`) + txt(LX, 378, 'svaga bindningar håller formen', `${TF} font-style="italic" fill="${GRA}" text-anchor="start"`);
  ut += txt(W / 2, HH - 8, 'samma fem enheter i alla tre stegen', `${TF} font-style="italic"`);
  skriv('k6-m9.svg', W, HH, 'Tre steg. Först fem lösa aminosyror, sedan samma fem hopkopplade till en rak kedja, sist kedjan vikt till en tredimensionell form med streckade linjer som visar svaga bindningar mellan delar av kedjan', ut);
}
// ---------- M10. Denaturering (C, K5) ----------
// Minst 12 px figurtext på sidan (2026-12-21): 680 bred (960 förut). Text 17.
{
  const W = 680, HH = 370, TF = 'font-size="17"';
  let ut = '';
  ut += veckad(78, 150, 'data-lage="veckat"', true) + txt(124, 250, 'fungerar', `${TF} font-weight="bold"`);
  // pilen: värme eller ändrat pH, med termometer och pH
  ut += pil(228, 150, 410, 150, INK, 2.6) + txt(319, 130, 'värme eller ändrat pH', `${TF} font-weight="bold"`);
  ut += rekt(286, 162, 8, 34, VATE, `rx="4" stroke="${INK}" stroke-width="1.3" data-symbol="termometer"`) + cirkel(290, 200, 7, SYRE, INK, 1.3) + rekt(288, 174, 4, 24, SYRE) + txt(350, 196, 'pH', `font-size="17" font-weight="bold" fill="${VATSKA}" data-symbol="ph"`);
  // uppveckad kedja: samma fem enheter, oregelbunden men hel
  const P = [[448, 112], [500, 170], [552, 120], [604, 178], [656, 136]];
  for (let i = 0; i < 4; i++) ut += linje(P[i][0], P[i][1], P[i + 1][0], P[i + 1][1], SIGN, 3, 'data-bind="peptid" data-lage="denaturerat"');
  P.forEach(([x, y], i) => { ut += enhet(x, y, i, 'data-lage="denaturerat"'); });
  ut += txt(552, 250, 'fungerar inte', `${TF} font-weight="bold"`);
  // tillbaka: streckad, överkryssad
  ut += linje(410, 284, 228, 284, GRA, 1.6, 'stroke-dasharray="6 5" data-pil="tillbaka"') + `  <polygon points="228,284 242,278 242,290" fill="${GRA}" data-pil="tillbaka"/>\n` + linje(312, 274, 326, 294, SYRE, 2.4) + linje(326, 274, 312, 294, SYRE, 2.4) + txt(319, 316, 'går oftast inte', `${TF} font-style="italic" fill="${GRA}"`);
  ut += txt(W / 2, HH - 10, 'kedjan är hel – det är formen som är borta', `${TF} font-weight="bold"`);
  skriv('k6-m10.svg', W, HH, 'Till vänster ett veckat protein som fungerar, till höger samma kedja uppveckad och utan form. Kedjan är hel i båda bilderna. En överkryssad pil tillbaka visar att det oftast inte går att ångra', ut);
}

// ---------- M11. Tre näringsämnen, tre nedbrytningsvägar (4.1) ----------
{
  const W = 960, HH = 400, Y = [80, 180, 280];
  let ut = '';
  const atom = (x, y, t, tag) => cirkel(x, y, 12, t === 'C' ? KOL : t === 'H' ? VATE : t === 'O' ? SYRE : KVAVE, INK, 1.2, `data-atomslag="${t}" ${tag}`) + txt(x, y + 5, t, `font-size="13" font-weight="bold" fill="${t === 'C' || t === 'O' || t === 'N' ? '#fff' : INK}" ${tag}`);
  [['kolhydrat', ['C', 'H', 'O']], ['fett', ['C', 'H', 'O']], ['protein', ['C', 'H', 'O', 'N']]].forEach(([namn, at], r) => {
    const y = Y[r], tag = `data-rad="${r + 1}"`;
    ut += txt(60, y + 5, namn, `font-size="16" font-weight="bold" text-anchor="start" ${tag}`);
    at.forEach((t, i) => { ut += atom(200 + i * 34, y, t, tag); });
    ut += pil(340, y - 12, 420, y - 12, INK, 2, `data-pil="co2" ${tag}`) + txt(432, y - 7, formelO('CO₂'), `font-size="16" text-anchor="start" ${tag}`);
    ut += pil(340, y + 12, 420, y + 12, INK, 2, `data-pil="h2o" ${tag}`) + txt(432, y + 17, formelO('H₂O'), `font-size="16" text-anchor="start" ${tag}`);
    if (r === 2) { ut += pil(340, y + 40, 480, y + 40, SIGN, 3.4, `data-pil="urea" ${tag}`) + txt(492, y + 45, 'urea, ' + formelON('CO(NH₂)₂'), `font-size="16" font-weight="bold" text-anchor="start" ${tag}`) + txt(492, y + 63, 'lämnar med urinen', `font-size="12" font-style="italic" text-anchor="start" ${tag}`);
      ut += linje(302, y + 12, 290, y + 50, GRA, 1, 'stroke-dasharray="3 3"') + txt(200, y + 66, 'kan varken bli koldioxid eller vatten', 'font-size="12" font-style="italic" text-anchor="start"'); }
  });
  ut += txt(W / 2, HH - 14, 'kvävet behöver en egen väg ut', 'font-size="15" font-weight="bold"');
  skriv('k6-m11.svg', W, HH, 'Tre rader som visar hur kolhydrat, fett och protein bryts ner. De två första ger koldioxid och vatten. Proteinet innehåller dessutom kväve och ger därför också urea, som lämnar med urinen', ut);
}

// ---------- M12. Livets ämnen i jämförelse (F, K4) ----------
// Arbetsordern Kap2-D6-A-F: en rad till, DNA (nukleotider) mellan proteiner och vitaminer; bindningen för DNA med textens ord
// (text E: fosfatgruppen binder ihop nukleotiderna). Minst 12 px figurtext på sidan (2026-12-21): 680 bred (940 förut), text 17.
{
  const rader = [['Kolhydrater', 'sockerenheter', 'glykosidbindning', 'ja'], ['Fetter', 'glycerol + fettsyror', 'esterbindning', 'ja'], ['Proteiner', 'aminosyror', 'peptidbindning', 'ja'], ['DNA', 'nukleotider', 'via fosfatgruppen', 'ja'], ['Vitaminer', 'varierande', 'varierande', 'ja'], ['Mineralämnen', 'enskilda atomer', 'inga', 'nej']];
  const KX = [12, 152, 336, 512, 668], RH = 40, TOP = 12, W = 680, N = rader.length, HH = TOP + (N + 1) * RH + 76, TF = 'font-size="17"';
  let ut = rekt(KX[0], TOP, KX[4] - KX[0], RH, SIGN, 'data-del="rubrikrad"');
  ['Grupp', 'Byggd av', 'Bindning', 'Innehåller kol'].forEach((t, i) => { ut += txt(KX[i] + 12, TOP + 26, t, `${TF} font-weight="bold" fill="#fff" text-anchor="start"`); });
  rader.forEach((r, i) => {
    const y = TOP + (i + 1) * RH, mineral = i === N - 1;
    if (mineral) ut += rekt(KX[0], y, KX[4] - KX[0], RH, GRA, 'fill-opacity="0.22" data-del="mineralrad"');
    ut += linje(KX[0], y + RH, KX[4], y + RH, INK, 0.8);
    r.forEach((c, k) => { ut += txt(KX[k] + 12, y + 26, c, `${TF} text-anchor="start" ${mineral && k > 0 ? 'font-weight="bold"' : ''} data-rad="${i + 1}" data-kolumn="${k + 1}"`); });
  });
  ut += linje(KX[2] + 4, TOP + RH + 4, KX[2] + 4, TOP + 4 * RH - 4, SIGN, 2.4, 'data-del="kondensation"');
  ut += linje(KX[0], TOP, KX[0], TOP + (N + 1) * RH, INK, 1) + linje(KX[4], TOP, KX[4], TOP + (N + 1) * RH, INK, 1);
  ut += txt(W / 2, TOP + (N + 1) * RH + 32, 'de fem översta byggs och bryts ner', `${TF} font-style="italic"`) + txt(W / 2, TOP + (N + 1) * RH + 56, 'den nedersta ska bara finnas på plats', `${TF} font-style="italic"`);
  skriv('k6-m12.svg', W, HH, 'En tabell med sex grupper av ämnen. Kolhydrater, fetter, proteiner och DNA byggs av enheter. Vitaminer varierar. Mineralämnen är enskilda atomer och joner utan kol', ut);
}

// ==================== Nya figurer (arbetsordern Kap2-D6-A-F, 2026-12-21) ====================
// Ritade efter bildmarkörerna i textkällorna (Kap2-D6-A–F). Text 17 och högst 680 bred, så att figurtexten blir minst 12 px
// på sidan (textKrav nedan höjer det som ändå skulle hamna under). Data för kontrollerna sparas i N.
const N = {};
const TF17 = 'font-size="17"';
// liten sockerring (sexhörning med ringens syreatom i hörnet uppe till höger), som de stora i M1–M4 men utan grupperna
const miniRing = (cx, cy, R, tag = '', extra = '') => { const V = [0, 1, 2, 3, 4, 5].map(k => [cx + R * Math.cos(k * Math.PI / 3), cy - R * Math.sin(k * Math.PI / 3)]);
  return `  <path d="M${V.map(p => `${r2(p[0])} ${r2(p[1])}`).join(' L')} Z" fill="${VATE}" stroke="${INK}" stroke-width="2" stroke-linejoin="round" data-ring="glukos" ${tag} ${extra}/>\n`
    + cirkel(V[1][0], V[1][1], 9, VATE, 'none', 0, extra) + txt(V[1][0], V[1][1] + 6, 'O', `${TF17} font-weight="bold" fill="${SYRE}" data-atom="O" ${tag} ${extra}`); };
// sicksackkedja (skelettformel): n hörn, segmentlängd L, första segmentet i vinkeln a0 (grader, y nedåt). Hörnen svänger
// omväxlande ±60°; vid en cis-dubbelbindning (segment d) svänger hörnet efter den åt samma håll som hörnet före, och kedjan
// får en knyck på 60° (trans och raka kedjor: vanlig växling).
function sicksack(x0, y0, n, L, a0, o = {}) {
  const P = [[x0, y0]]; let a = a0 * Math.PI / 180, s = a0 < 0 ? 1 : -1;
  for (let i = 1; i < n; i++) { const p = P[i - 1]; P.push([p[0] + L * Math.cos(a), p[1] + L * Math.sin(a)]);
    if (o.cis !== undefined && i === o.cis + 1) s = -s;   // cis: samma sväng som förra hörnet
    a += s * Math.PI / 3; s = -s; }
  return P;
}
const sida = (A, B_, Q) => Math.sign((B_[0] - A[0]) * (Q[1] - A[1]) - (B_[1] - A[1]) * (Q[0] - A[0]));
// ritar kedjan; dubbel: segmentindex med dubbelbindning (andra strecket på samma sida som hörnet före, kortare)
function ritaKedja(P, o = {}) {
  let s = `  <polyline points="${P.map(p => `${r2(p[0])},${r2(p[1])}`).join(' ')}" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" ${o.tag || ''}/>\n`;
  for (const d of o.dubbel || []) { const A = P[d], Bp = P[d + 1], Q = P[d - 1] || P[d + 2], dx = Bp[0] - A[0], dy = Bp[1] - A[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
    let nx = -uy, ny = ux;
    if ((Q[0] - A[0]) * nx + (Q[1] - A[1]) * ny < 0) { nx = -nx; ny = -ny; }
    const f = o.farg || INK; s += linje(A[0] + ux * 6 + nx * 6.5, A[1] + uy * 6 + ny * 6.5, Bp[0] - ux * 6 + nx * 6.5, Bp[1] - uy * 6 + ny * 6.5, f, 2.4, `data-dubbel="${d}" ${o.tag || ''}`);
    if (o.farg) s += linje(A[0], A[1], Bp[0], Bp[1], f, 2.6, `${o.tag || ''}`); }
  return s;
}
// väte på ett hörn, utåt (mot vinkelns bisektris), i given färg
const hornH = (P, i, farg, tag = '') => { const p = P[i], a = P[i - 1], b = P[i + 1], u1 = [(a[0] - p[0]), (a[1] - p[1])], u2 = [(b[0] - p[0]), (b[1] - p[1])];
  const l1 = Math.hypot(...u1), l2 = Math.hypot(...u2); let dx = -(u1[0] / l1 + u2[0] / l2), dy = -(u1[1] / l1 + u2[1] / l2); const l = Math.hypot(dx, dy); dx /= l; dy /= l;
  return { s: linje(p[0] + dx * 4, p[1] + dy * 4, p[0] + dx * 18, p[1] + dy * 18, farg, 2.2, tag) + txt(p[0] + dx * 28, p[1] + dy * 28 + 6, 'H', `${TF17} fill="${farg}" ${farg !== INK ? 'font-weight="bold"' : ''} data-atom="H" ${tag}`), x: p[0] + dx * 28, y: p[1] + dy * 28 }; };
// karboxylgruppen: P[0] är C1 (i texten HOOC), kedjan börjar där texten slutar
const hooc = (P, tag = '') => txt(P[0][0] - 8, P[0][1] + 6, formelO('HOOC'), `${TF17} font-weight="bold" text-anchor="end" data-grupp="COOH" ${tag}`);

// ---------- A2. Stärkelse bryts ner (A, K6) ----------
// Tre rader: sex ringar i kedja → tre maltos → sex glukos. Den gröna H₂O står vid varje bindning som bryts i nästa steg.
{
  const W = 660, HH = 446, R = 24, ST = 92, X0 = 50, Y = [78, 228, 378], NX = 556;
  let ut = '';
  const bro = (x1, x2, y, tag) => { const xm = (x1 + x2) / 2; return linje(x1 + R, y, xm - 9, y, INK, 2, `data-bind="glykosid" ${tag}`) + linje(xm + 9, y, x2 - R, y, INK, 2, `data-bind="glykosid" ${tag}`) + txt(xm, y + 6, 'O', `${TF17} font-weight="bold" fill="${SYRE}" data-atom="O" ${tag}`); };
  const vatten = (x, y, tag) => txt(x, y - 46, formelO('H₂O'), `${TF17} font-weight="bold" fill="${SIGN}" data-vatten="1" ${tag}`) + pil(x, y - 40, x, y - 16, SIGN, 1.6, tag);
  const rad = (y, xs, bindn, bryts, namn) => { const tag = `data-rad="${namn}"`; let s = '';
    for (const [a, b] of bindn) s += bro(xs[a], xs[b], y, tag);
    xs.forEach(x => { s += miniRing(x, y, R, tag); });
    for (const [a, b] of bryts) s += vatten((xs[a] + xs[b]) / 2, y, tag);
    s += txt(NX, y + 6, namn, `${TF17} font-weight="bold" text-anchor="start" ${tag}`);
    return s; };
  const xs1 = [0, 1, 2, 3, 4, 5].map(i => X0 + i * ST), xs2 = [0, 1, 2].flatMap(k => [X0 + k * 2 * ST, X0 + k * 2 * ST + ST]);
  const b1 = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]], b2 = [[0, 1], [2, 3], [4, 5]];
  ut += rad(Y[0], xs1, b1, [[1, 2], [3, 4]], 'stärkelse') + rad(Y[1], xs2, b2, b2, 'maltos') + rad(Y[2], xs1, [], [], 'glukos');
  N.a2 = { bind: [b1.length, b2.length, 0], ringar: [6, 6, 6], vatten: [2, 3] };
  ut += pil(594, Y[0] + 26, 594, Y[1] - 22, INK, 2) + txt(582, (Y[0] + Y[1]) / 2 + 6, 'amylas, vatten', `${TF17} font-style="italic" text-anchor="end"`);
  ut += pil(594, Y[1] + 26, 594, Y[2] - 22, INK, 2) + txt(582, (Y[1] + Y[2]) / 2 + 6, 'enzym, vatten', `${TF17} font-style="italic" text-anchor="end"`);
  ut += txt(W / 2, HH - 12, 'en vattenmolekyl går åt för varje bindning som bryts', `${TF17} font-style="italic" fill="${SIGN}"`);
  skriv('k6-a2.svg', W, HH, 'En stärkelsekedja av sex glukosringar bryts först till tre maltosmolekyler och sedan till sex glukosmolekyler. Vid varje steg används vatten', ut);
}

// ---------- A3. Jod i stärkelsens spiral (A, K7, Fördjupning) ----------
// Amylos som en spiral av små sexhörningar sedd från sidan (sex ringar per varv); ringarna bakom svagare. Jodatomerna lila (CPK).
{
  const W = 600, HH = 310, n = 15, X0 = 62, DXr = 34, YC = 160, A = 66, R = 15, JOD = '#940094';
  const ring = [...Array(n)].map((_, i) => { const t = i * 2 * Math.PI / 6; return { x: X0 + i * DXr, y: YC - A * Math.cos(t), z: Math.sin(t) }; });
  let bak = '', fram = '';
  for (let i = 0; i < n - 1; i++) { const p = ring[i], q = ring[i + 1], z = (p.z + q.z) / 2, l = linje(p.x, p.y, q.x, q.y, INK, 2, `data-kedja="amylos" ${z < 0 ? 'opacity="0.35"' : ''}`); if (z < 0) bak += l; else fram += l; }
  const sexh = (cx, cy, tag, extra) => `  <path d="M${[0, 1, 2, 3, 4, 5].map(k => `${r2(cx + R * Math.cos(k * Math.PI / 3))} ${r2(cy - R * Math.sin(k * Math.PI / 3))}`).join(' L')} Z" fill="${VATE}" stroke="${INK}" stroke-width="2" stroke-linejoin="round" data-ring="glukos" ${tag} ${extra}/>\n`;
  ring.forEach((p, i) => { const s = sexh(p.x, p.y, `data-enhet="${i + 1}"`, p.z < -0.01 ? 'opacity="0.35"' : ''); if (p.z < -0.01) bak += s; else fram += s; });
  let jod = ''; const JX = [...Array(11)].map((_, i) => 92 + i * 42);
  JX.forEach(x => { jod += cirkel(x, YC, 13, JOD, INK, 1, 'data-atom="I"') + txt(x, YC + 6, 'I', `${TF17} font-weight="bold" fill="#fff"`); });
  let ut = bak + jod + fram;
  ut += txt(W / 2, 34, 'kedja av glukosringar som en spiral', `${TF17} font-style="italic" fill="${INK}"`) + linje(W / 2 - 40, 42, ring[6].x + 4, ring[6].y - R - 4, GRA, 1, 'stroke-dasharray="3 3"');
  ut += txt(W / 2, HH - 14, 'jodatomer i spiralens mitt', `${TF17} font-style="italic" fill="${JOD}"`) + linje(W / 2 + 6, HH - 32, JX[5] + 2, YC + 15, GRA, 1, 'stroke-dasharray="3 3"');
  N.a3 = { ringar: n, jod: JX.length };
  skriv('k6-a3.svg', W, HH, 'En kedja av glukosringar vrider sig till en spiral. I spiralens mitt ligger en rad jodatomer', ut);
}

// ---------- B1. Härdning (B, K4) ----------
// Oljesyra (18 kolatomer, cis-dubbelbindning mellan C9 och C10) + vätgas → stearinsyra, rak. P[k] = C(k+1); C1 i texten HOOC.
{
  const W = 600, HH = 420, L = 28;
  let ut = '';
  const P1 = sicksack(92, 216, 18, L, -30, { cis: 8 });   // segment 8: P[8]–P[9] = C9=C10
  ut += ritaKedja(P1, { dubbel: [8], farg: SIGN, tag: 'data-rad="fore"' }) + hooc(P1, 'data-rad="fore"');
  { const m = [(P1[8][0] + P1[9][0]) / 2, (P1[8][1] + P1[9][1]) / 2]; ut += txt(m[0] - 70, m[1] - 52, 'dubbelbindning', `${TF17} font-style="italic" fill="${SIGN}"`) + linje(m[0] - 50, m[1] - 44, m[0] - 6, m[1] - 10, GRA, 1, 'stroke-dasharray="3 3"'); }
  // + H–H till höger om knycken
  { const x = 470, y = 214; ut += txt(x, y + 6, '+', `${TF17} font-weight="bold"`) + txt(x + 26, y + 6, 'H', `${TF17} font-weight="bold" data-atom="H" data-molekyl="vatgas"`) + linje(x + 36, y, x + 58, y, INK, 2.2) + txt(x + 68, y + 6, 'H', `${TF17} font-weight="bold" data-atom="H" data-molekyl="vatgas"`); }
  ut += pil(300, 246, 300, 296, INK, 2.2) + txt(314, 278, 'katalysator', `${TF17} font-style="italic" text-anchor="start"`);
  const P2 = sicksack(92, 350, 18, L, -30);
  ut += ritaKedja(P2, { tag: 'data-rad="efter"' }) + hooc(P2, 'data-rad="efter"');
  const h9 = hornH(P2, 8, SIGN, 'data-ny="1"'), h10 = hornH(P2, 9, SIGN, 'data-ny="1"');
  ut += h9.s + h10.s + ellips((h9.x + h10.x) / 2, (h9.y + h10.y) / 2 - 2, 30, 46, 'data-ring="nya-vaten"') + txt((h9.x + h10.x) / 2 + 36, 404, 'två nya väteatomer', `${TF17} font-style="italic" fill="${SIGN}" text-anchor="start"`);
  N.b1 = { P1, P2 };
  skriv('k6-b1.svg', W, HH, 'En omättad fettsyra med en dubbelbindning och en knyck reagerar med vätgas. Efteråt är dubbelbindningen en enkelbindning, två väteatomer har tillkommit och kedjan är rak', ut);
}

// ---------- B3. Cis och trans (B, K5, Fördjupning) ----------
{
  const W = 600, HH = 350, L = 28;
  let ut = '';
  ut += txt(20, 28, 'cis', `${TF17} font-weight="bold" text-anchor="start"`) + txt(56, 28, '– kedjan fortsätter på samma sida: knyck', `${TF17} font-style="italic" text-anchor="start"`);
  const Pc = sicksack(132, 200, 14, L, -30, { cis: 6 });
  ut += ritaKedja(Pc, { dubbel: [6], farg: SIGN, tag: 'data-form="cis"' }) + hooc(Pc, 'data-form="cis"') + hornH(Pc, 6, INK, 'data-form="cis"').s + hornH(Pc, 7, INK, 'data-form="cis"').s;
  ut += txt(20, 254, 'trans', `${TF17} font-weight="bold" text-anchor="start"`) + txt(70, 254, '– kedjan fortsätter på var sin sida: nästan rak', `${TF17} font-style="italic" text-anchor="start"`);
  const Pt = sicksack(132, 318, 14, L, -30);
  ut += ritaKedja(Pt, { dubbel: [6], farg: SIGN, tag: 'data-form="trans"' }) + hooc(Pt, 'data-form="trans"') + hornH(Pt, 6, INK, 'data-form="trans"').s + hornH(Pt, 7, INK, 'data-form="trans"').s;
  N.b3 = { Pc, Pt };
  skriv('k6-b3.svg', W, HH, 'Två fettsyror med en dubbelbindning var. I cis-formen fortsätter kedjan på samma sida och får en knyck. I trans-formen fortsätter den på var sin sida och blir nästan rak', ut);
}

// ---------- B4. Omega-3 räknas från änden (B, K6, Fördjupning) ----------
// Alfa-linolensyra: 18 kolatomer (P[k] = C(k+1), C1 i texten HOOC), dubbelbindningar C9=C10, C12=C13, C15=C16. Omega-numren 1, 2, 3 på
// C18, C17, C16. Kedjan ritad rak (sicksack), som markören säger; dubbelbindningarna som dubbla streck.
{
  const W = 620, HH = 210, L = 30;
  const P = sicksack(84, 150, 18, L, -30);
  const C = k => P[k - 1], seg = k => k - 1;    // segmentet Ck–C(k+1)
  let ut = ritaKedja(P, { dubbel: [seg(9), seg(12), seg(15)] }) + hooc(P);
  [18, 17, 16].forEach((k, i) => { const p = C(k), upp = p[1] < 150 - 1; ut += txt(k === 18 ? p[0] + 16 : p[0], k === 18 ? p[1] + 6 : upp ? p[1] - 12 : p[1] + 28, String(i + 1), `${TF17} font-weight="bold" fill="${SIGN}" data-omega="${i + 1}" data-c="${k}"`); });
  { const e = C(18); ut += txt(e[0] + 16, 40, 'omega-änden', `${TF17} font-style="italic" fill="${SIGN}"`) + pil(e[0] + 16, 50, e[0] + 16, e[1] - 14, SIGN, 1.6); }
  N.b4 = { P, dubbel: [9, 12, 15], omega: [18, 17, 16] };
  skriv('k6-b4.svg', W, HH, 'En fettsyra med 18 kolatomer och tre dubbelbindningar. Kolatomerna räknas från änden utan karboxylgrupp, och den första dubbelbindningen börjar vid kolatom nummer tre', ut);
}

// mjuk kurva genom punkterna (Catmull-Rom som kubiska Bézier); sluten om z
const mjuk = (P, z = false) => { const n = P.length, g = i => z ? P[(i + n) % n] : P[Math.max(0, Math.min(n - 1, i))]; let d = `M${r2(P[0][0])} ${r2(P[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
    d += ` C${r2(p1[0] + (p2[0] - p0[0]) / 6)} ${r2(p1[1] + (p2[1] - p0[1]) / 6)} ${r2(p2[0] - (p3[0] - p1[0]) / 6)} ${r2(p2[1] - (p3[1] - p1[1]) / 6)} ${r2(p2[0])} ${r2(p2[1])}`; }
  return d + (z ? ' Z' : ''); };
const SVAVEL = '#FFFF30';

// ---------- C2. Proteinets nivåer (C, K6, Fördjupning) ----------
// Tre steg under varandra som M9 (markören säger från vänster till höger; i rad blev texten för liten, 12 px-regeln).
{
  const W = 580, HH = 416, LX = 380, RUB = `${TF17} font-weight="bold" text-anchor="start"`, KUR = `${TF17} font-style="italic" text-anchor="start"`;
  let ut = '';
  // 1 ordning: kulor i rad
  const KF = ENH.map(e => e[1]);
  for (let i = 0; i < 9; i++) { const x = 40 + i * 34; if (i) ut += linje(x - 34 + 13, 50, x - 13, 50, INK, 2, 'data-steg="1"'); ut += cirkel(x, 50, 13, KF[i % 5], INK, 1.3, `data-steg="1" data-kula="${i + 1}"`); }
  ut += txt(LX, 46, 'ordning', RUB) + txt(LX, 68, 'aminosyrorna i rad', KUR);
  ut += pil(170, 76, 170, 104, INK, 2);
  // 2 spiral och veck: en spiral (sedd från sidan) och ett veckat band, vätebindningar streckade
  { const y0 = 170, pts = []; for (let t = 0; t <= 4; t += 0.05) pts.push([36 + 26 * t + 13 * Math.sin(2 * Math.PI * t), y0 - 30 * Math.cos(2 * Math.PI * t)]);
    ut += `  <polyline points="${pts.map(p => `${r2(p[0])},${r2(p[1])}`).join(' ')}" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" data-steg="2" data-del="spiral"/>\n`;
    for (let k = 0; k < 4; k++) { const x = 36 + 26 * k; ut += linje(x + 9, y0 - 30, x + 17, y0 - 30, GRA, 1.6, 'stroke-dasharray="3 3" data-vatebindning="spiral"'); }
    const e = pts[pts.length - 1];
    // bandet: två strängar fram och tillbaka (sicksack), med U-svängar
    const zig = (x1, x2, y) => { const p = []; for (let x = x1, j = 0; x <= x2 + 0.1; x += 16, j++) p.push([x, y + (j % 2 ? 5 : -5)]); return p; };
    const s1 = zig(184, 312, 140), s2 = zig(184, 312, 176).reverse(), s3 = zig(184, 312, 212);
    const band = [e, [168, 150], ...s1, [330, 146], [334, 158], ...s2.map(p => p), [166, 186], [166, 200], ...s3];
    ut += `  <path d="${mjuk(band)}" fill="none" stroke="${INK}" stroke-width="2.6" data-steg="2" data-del="veck"/>\n`;
    for (const x of [200, 232, 264, 296]) { ut += linje(x, 148, x, 168, GRA, 1.4, 'stroke-dasharray="3 3" data-vatebindning="veck"') + linje(x, 184, x, 204, GRA, 1.4, 'stroke-dasharray="3 3" data-vatebindning="veck"'); }
  }
  ut += txt(LX, 160, 'spiral och veck', RUB) + txt(LX, 182, 'vätebindningar', KUR) + txt(LX, 204, '(streckade)', KUR);
  ut += pil(170, 232, 170, 260, INK, 2);
  // 3 form: hela kedjan ihopvikt till ett klot, låst av en svavelbrygga
  { const cx = 170, cy = 324, pk = t => { const a = 2 * Math.PI * 2 * t + Math.PI, rr = 66 - 56 * t + 5 * Math.sin(16 * Math.PI * t); return [cx + rr * Math.cos(a), cy + 0.8 * rr * Math.sin(a)]; };   // två varv inåt
    const P = []; for (let t = 0; t <= 1.0001; t += 0.02) P.push(pk(t));
    ut += `  <path d="${mjuk(P)}" fill="none" stroke="${INK}" stroke-width="2.6" data-steg="3" data-del="klot"/>\n`;
    for (const [t1, t2] of [[0.1, 0.6], [0.4, 0.9]]) { const a = pk(t1), b = pk(t2); ut += linje(a[0], a[1], b[0], b[1], GRA, 1.4, 'stroke-dasharray="3 3" data-vatebindning="form"'); }
    const s1 = pk(0.25), s2 = pk(0.75);   // samma riktning, varv 1 och 2: 28 isär
    ut += linje(s1[0], s1[1], s2[0], s2[1], INK, 2.4, 'data-del="svavelbrygga"') + cirkel(s1[0], s1[1], 12, SVAVEL, INK, 1.3, 'data-atom="S"') + txt(s1[0], s1[1] + 6, 'S', `${TF17} font-weight="bold"`) + cirkel(s2[0], s2[1], 12, SVAVEL, INK, 1.3, 'data-atom="S"') + txt(s2[0], s2[1] + 6, 'S', `${TF17} font-weight="bold"`);
    ut += linje(s1[0] + 14, s1[1] + 4, 300, 336, GRA, 1, 'stroke-dasharray="3 3"') + txt(304, 342, 'svavelbrygga', `${TF17} font-style="italic" text-anchor="start"`);
  }
  ut += txt(LX, 300, 'form', RUB) + txt(LX, 322, 'hela kedjan ihopvikt', KUR);
  N.c2 = true;
  skriv('k6-c2.svg', W, HH, 'Tre steg. Först en rad aminosyror. Sedan bildar kedjan en spiral och ett veckat band som hålls ihop av vätebindningar. Sist viks allt ihop till ett klot som låses av en svavelbrygga', ut);
}

// ---------- D1. Enzymet och substratet (D, K1) ----------
// Enzymet grått med en urgröpning (aktivt centrum), substratet i signaturfärg och format så att det passar; i steg 3 delat.
{
  const W = 680, HH = 330, CX = [112, 340, 568], EY = 222, ER = 64, NW = 36, ND = 26;
  const enzym = (cx, tag) => { const top = EY - ER, a = Math.asin((NW / 2) / ER), sx = cx + ER * Math.sin(a), sy = EY - ER * Math.cos(a);
    return `  <path d="M${r2(cx - NW / 2)} ${r2(sy)} L${r2(cx - NW / 2)} ${r2(sy + ND)} L${r2(cx + NW / 2)} ${r2(sy + ND)} L${r2(sx)} ${r2(sy)} A${ER} ${ER} 0 1 1 ${r2(cx - NW / 2)} ${r2(sy)} Z" fill="${GRA}" fill-opacity="0.35" stroke="${INK}" stroke-width="2" stroke-linejoin="round" data-del="enzym" ${tag}/>\n`; };
  const notchY = EY - ER * Math.cos(Math.asin((NW / 2) / ER));   // urgröpningens överkant
  // substratet: ett T – foten (NW × ND, passar i urgröpningen) och en tvärslå ovanpå; delas i två lika halvor
  const halva = (x, y, sid, tag) => { const s = sid < 0 ? -1 : 1, f = (dx, dy) => `${r2(x + s * dx)} ${r2(y + dy)}`;
    return `  <path d="M${f(0, 0)} L${f(0, -ND - 20)} L${f(34, -ND - 20)} L${f(34, -ND)} L${f(NW / 2 - 1, -ND)} L${f(NW / 2 - 1, 0)} Z" fill="${SIGN}" fill-opacity="0.75" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round" data-del="substrat" ${tag}/>\n`; };
  const substrat = (x, y, tag) => halva(x, y, -1, tag) + halva(x, y, 1, tag);   // y = fotens underkant
  let ut = '';
  CX.forEach((cx, i) => { ut += enzym(cx, `data-steg="${i + 1}"`) + txt(cx, EY + ER + 26, 'enzym', `${TF17} font-weight="bold"`); });
  // 1: substratet ovanför
  ut += substrat(CX[0], notchY + ND - 70, 'data-steg="1"') + txt(CX[0], notchY + ND - 70 - ND - 34, 'substrat', `${TF17} font-weight="bold" fill="${SIGN}"`);
  ut += txt(CX[0], EY + 8, 'aktivt', `${TF17} font-style="italic"`) + txt(CX[0], EY + 28, 'centrum', `${TF17} font-style="italic"`) + linje(CX[0], EY - 10, CX[0], notchY + ND + 2, GRA, 1, 'stroke-dasharray="3 3"');
  // 2: i urgröpningen
  ut += substrat(CX[1], notchY + ND, 'data-steg="2"');
  // 3: två produkter som lossnar, enzymet oförändrat
  ut += `  <g transform="translate(-30 -66) rotate(-14 ${CX[2]} ${notchY})">\n` + halva(CX[2], notchY + ND, -1, 'data-steg="3" data-produkt="1"') + '  </g>\n'
    + `  <g transform="translate(30 -66) rotate(14 ${CX[2]} ${notchY})">\n` + halva(CX[2], notchY + ND, 1, 'data-steg="3" data-produkt="2"') + '  </g>\n';
  ut += txt(CX[2], 38, 'produkter', `${TF17} font-weight="bold" fill="${SIGN}"`);
  ut += pil(CX[0] + 82, EY - 10, CX[1] - 82, EY - 10, INK, 2.2) + pil(CX[1] + 82, EY - 10, CX[2] - 82, EY - 10, INK, 2.2);
  N.d1 = { notchY };
  skriv('k6-d1.svg', W, HH, 'Ett enzym med en urgröpning som kallas aktivt centrum. En molekyl som passar fäster i urgröpningen, delas i två delar som lossnar, och enzymet är oförändrat efteråt', ut);
}

// ---------- D2. Temperatur och enzym (D, K2) ----------
// Diagram utan siffror: kurvan stiger, når toppen vid kroppstemperatur och faller sedan brant.
{
  const W = 620, HH = 390, X0 = 90, X1 = 570, Y0 = 320, YT = 78, TP = 0.6;
  const f = t => t <= TP ? Math.pow(t / TP, 1.8) : Math.max(0, 1 - Math.pow((t - TP) / 0.22, 2));
  const P = []; for (let t = 0; t <= TP + 0.22 + 1e-9; t += 0.01) P.push([X0 + t * (X1 - X0), Y0 - f(t) * (Y0 - YT)]);
  const px = X0 + TP * (X1 - X0);
  let ut = pil(X0, Y0, X0, 40, INK, 2) + pil(X0, Y0, X1 + 20, Y0, INK, 2);
  ut += `  <polyline points="${P.map(p => `${r2(p[0])},${r2(p[1])}`).join(' ')}" fill="none" stroke="${SIGN}" stroke-width="3.2" stroke-linejoin="round" data-del="kurva"/>\n`;
  ut += linje(px, YT + 6, px, Y0, GRA, 1.2, 'stroke-dasharray="5 4" data-del="kroppstemperatur"') + txt(px, Y0 + 24, 'kroppstemperatur', `${TF17} font-style="italic" fill="${GRA}"`);
  ut += txt(px, YT - 16, 'enzymet fungerar bäst', `${TF17} font-weight="bold"`);
  { const t = TP + 0.12, x = X0 + t * (X1 - X0), y = Y0 - f(t) * (Y0 - YT); ut += txt(x + 16, y - 4, 'enzymet', `${TF17} font-style="italic" text-anchor="start"`) + txt(x + 16, y + 18, 'denatureras', `${TF17} font-style="italic" text-anchor="start"`); }
  ut += txt(X1 + 20, Y0 + 52, 'temperatur', `${TF17} font-weight="bold" text-anchor="end"`);
  ut += txt(0, 0, 'hur snabbt reaktionen går', `${TF17} font-weight="bold" transform="translate(${X0 - 22} ${(Y0 + 40) / 2}) rotate(-90)"`);
  N.d2 = { topp: px };
  skriv('k6-d2.svg', W, HH, 'Ett diagram där reaktionen går snabbare när temperaturen stiger, upp till en topp vid kroppstemperatur. Vid högre temperatur faller kurvan brant, eftersom enzymet denatureras', ut);
}

// ---------- D3. Förbränning och cellandning (D, K3) ----------
// Två diagram bredvid varandra med samma start- och slutnivå: ett stort steg med en låga, och en trappa med ett enzym per steg.
{
  const W = 680, HH = 380, YS = 92, YE = 316, ST = 6;
  let ut = '';
  const enzymSymbol = (x, y, tag = '') => `  <path d="M${r2(x - 5)} ${r2(y - 9.3)} L${r2(x - 5)} ${r2(y - 3)} L${r2(x + 5)} ${r2(y - 3)} L${r2(x + 5)} ${r2(y - 9.3)} A10.6 10.6 0 1 1 ${r2(x - 5)} ${r2(y - 9.3)} Z" fill="${GRA}" fill-opacity="0.45" stroke="${INK}" stroke-width="1.3" data-del="enzym" ${tag}/>\n`;
  const gnista = (x, y, r, tag = '') => [0, 1, 2, 3, 4, 5, 6, 7].map(k => { const a = k * Math.PI / 4, r1 = k % 2 ? r * 0.45 : r; return linje(x + Math.cos(a) * 2, y + Math.sin(a) * 2, x + Math.cos(a) * r1, y + Math.sin(a) * r1, GUL, 2.4, tag); }).join('');
  // vänster: förbränning
  const LX = 170;
  ut += txt(LX, 28, 'förbränning', `${TF17} font-weight="bold"`) + txt(LX, YS - 12, 'glukos + syrgas', TF17) + linje(LX - 70, YS, LX + 70, YS, INK, 2.4, 'data-niva="start"');
  ut += pil(LX - 30, YS + 6, LX - 30, YE - 6, INK, 5, 'data-steg="forbranning"');
  // lågan: gul, bredvid pilen
  ut += `  <path d="M${LX + 18} 236 C${LX + 0} 214 ${LX + 10} 196 ${LX + 22} 176 C${LX + 26} 196 ${LX + 40} 200 ${LX + 36} 182 C${LX + 52} 204 ${LX + 56} 226 ${LX + 40} 238 Z" fill="${GUL}" stroke="${INK}" stroke-width="1.2" data-del="laga"/>\n`;
  ut += txt(LX + 12, 136, 'all energi', `${TF17} font-style="italic" text-anchor="start"`) + txt(LX + 12, 158, 'på en gång', `${TF17} font-style="italic" text-anchor="start"`);
  ut += linje(LX - 70, YE, LX + 70, YE, INK, 2.4, 'data-niva="slut"') + txt(LX, YE + 26, 'koldioxid + vatten', TF17);
  // höger: cellandning, trappa
  const RX0 = 390, RX1 = 610, sx = (RX1 - RX0) / ST, sy = (YE - YS) / ST;
  ut += txt((RX0 + RX1) / 2, 28, 'cellandning', `${TF17} font-weight="bold"`) + txt(RX0 + 30, YS - 12, 'glukos + syrgas', TF17);
  let d = `M${RX0 - 30} ${YS}`; for (let k = 0; k < ST; k++) d += ` L${r2(RX0 + (k + 1) * sx - 10)} ${r2(YS + k * sy)} L${r2(RX0 + (k + 1) * sx - 10)} ${r2(YS + (k + 1) * sy)}`; d += ` L${RX1 + 40} ${YE}`;
  ut += `  <path d="${d}" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" data-del="trappa"/>\n`;
  for (let k = 0; k < ST; k++) { const x = RX0 + (k + 1) * sx - 10, y = YS + (k + 0.5) * sy; ut += enzymSymbol(x + 16, y + 6, `data-trappsteg="${k + 1}"`) + gnista(x - 14, y, 8, 'data-gnista="1"'); }
  ut += txt(RX0 - 12, 250, 'lite energi', `${TF17} font-style="italic" text-anchor="start"`) + txt(RX0 - 12, 272, 'i varje steg', `${TF17} font-style="italic" text-anchor="start"`);
  { const x = RX0 + 6 * sx - 10 + 16, y = YS + 5.5 * sy + 6; ut += txt(x + 14, y - 30, 'enzym', `${TF17} font-style="italic" fill="${GRA}" text-anchor="start"`) + linje(x + 22, y - 26, x + 6, y - 12, GRA, 1, 'stroke-dasharray="3 3"'); }
  ut += txt(RX1 - 10, YE + 26, 'koldioxid + vatten', TF17);
  ut += linje(340, 18, 340, HH - 20, GRA, 1, 'stroke-dasharray="2 4"');
  N.d3 = { steg: ST };
  skriv('k6-d3.svg', W, HH, 'Två diagram. Vid förbränning går glukos och syrgas i ett enda steg till koldioxid och vatten, och all energi frigörs på en gång. Vid cellandning sker samma sak i en trappa av små steg, med ett enzym i varje steg', ut);
}

// ---------- D5. Aktiveringsenergi med och utan enzym (D, K5, Fördjupning) ----------
{
  const W = 620, HH = 380, X0 = 80, XA = 170, XB = 490, X1 = 580, YS = 220, YP = 290;
  const bas = u => YS + (YP - YS) * (3 * u * u - 2 * u * u * u);
  const kurva = h => { const P = [[X0 + 20, YS]]; for (let x = XA; x <= XB; x += 4) { const u = (x - XA) / (XB - XA); P.push([x, bas(u) - h * Math.pow(Math.sin(Math.PI * u), 2)]); } P.push([X1, YP]); return P; };
  const Pu = kurva(185), Pm = kurva(90), topp = P => P.reduce((a, p) => p[1] < a[1] ? p : a);
  const tu = topp(Pu), tm = topp(Pm);
  let ut = pil(X0, 340, X0, 30, INK, 2) + pil(X0, 340, X1 + 20, 340, INK, 2);
  ut += txt(0, 0, 'energi', `${TF17} font-weight="bold" transform="translate(${X0 - 18} 185) rotate(-90)"`) + txt(X1 + 20, 368, 'reaktionens förlopp', `${TF17} font-weight="bold" text-anchor="end"`);
  ut += `  <polyline points="${Pu.map(p => `${r2(p[0])},${r2(p[1])}`).join(' ')}" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" data-kurva="utan"/>\n`;
  ut += `  <polyline points="${Pm.map(p => `${r2(p[0])},${r2(p[1])}`).join(' ')}" fill="none" stroke="${SIGN}" stroke-width="3.2" stroke-linejoin="round" data-kurva="med"/>\n`;
  // tröskelpilarna vid sidan: från substratets nivå (streckad) upp till toppens nivå (streckad)
  const PL = 206, PR = 462, streck = 'stroke-dasharray="4 4"';
  ut += linje(XA, YS, PR + 8, YS, GRA, 1, streck) + linje(PL - 8, tu[1], tu[0] - 8, tu[1], GRA, 1, streck) + linje(tm[0] + 8, tm[1], PR + 8, tm[1], GRA, 1, streck);
  ut += pil(PL, YS, PL, tu[1] + 2, INK, 1.8, 'data-trosk="utan"') + pil(PR, YS, PR, tm[1] + 2, SIGN, 1.8, 'data-trosk="med"');
  ut += txt(tu[0], tu[1] - 14, 'utan enzym', `${TF17} font-weight="bold"`);
  ut += txt(tm[0], tm[1] - 22, 'med enzym', `${TF17} font-weight="bold" fill="${SIGN}"`);
  ut += txt(X0 + 52, YS - 12, 'substrat', `${TF17} font-style="italic"`) + txt(X1 - 40, YP + 26, 'produkter', `${TF17} font-style="italic"`);
  N.d5 = { tu, tm, start: [Pu[0][1], Pm[0][1]], slut: [Pu[Pu.length - 1][1], Pm[Pm.length - 1][1]] };
  skriv('k6-d5.svg', W, HH, 'Ett energidiagram med två kurvor. Båda börjar och slutar på samma nivå, men kurvan utan enzym har en hög topp och kurvan med enzym en mycket lägre topp', ut);
}

// ---------- DNA-figurerna (E) ----------
// Kvävebaserna i fyra färger ur samma palett som aminosyrorna i M9 (inga nya färger): A gul, T blå, C rosa, G grå. Fosfat
// orange (CPK-fosfor), sockret en femhörning. Nya halvor i E5 i signaturfärg, som markören säger.
const FOSFOR = '#FF8000', BAS = { A: '#e8c547', T: '#a8c4d8', C: '#c9a1a1', G: '#8A8A8A' }, PAR = { A: 'T', T: 'A', C: 'G', G: 'C' };
const femh = (cx, cy, r, extra = '') => `  <path d="M${[0, 1, 2, 3, 4].map(k => { const a = -Math.PI / 2 + k * 2 * Math.PI / 5; return `${r2(cx + r * Math.cos(a))} ${r2(cy + r * Math.sin(a))}`; }).join(' L')} Z" fill="${VATE}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" data-del="socker" ${extra}/>\n`;
const fosfat = (cx, cy, r, extra = '') => cirkel(cx, cy, r, FOSFOR, INK, 1.4, `data-del="fosfat" ${extra}`) + (r >= 14 ? txt(cx, cy + 6, 'P', `${TF17} font-weight="bold"`) : '');
const basRuta = (x, y, w, h, b, extra = '', kant = INK) => rekt(x, y, w, h, BAS[b], `fill-opacity="0.6" rx="4" stroke="${kant}" stroke-width="${kant === INK ? 1.3 : 2.2}" data-bas="${b}" ${extra}`) + txt(x + w / 2, y + h / 2 + 6, b, `${TF17} font-weight="bold" ${extra}`);

// ---------- E1. Från cell till DNA (E, K1) ----------
{
  const W = 680, HH = 262, CY = 120;
  let ut = '';
  // 1 cell med cellkärnan
  ut += ellips(88, CY, 74, 56, `fill="${VATSKA}" fill-opacity="0.3" stroke="${INK}" stroke-width="1.6" data-del="cell"`).replace(`fill="none" stroke="${SIGN}" stroke-width="1.4" `, '');
  ut += cirkel(104, CY - 6, 20, GRA, INK, 1.4, 'fill-opacity="0.4" data-del="karna-liten"');
  // 2 cellkärnan med kromosomer
  const K2 = 262, KR = 64; ut += cirkel(K2, CY, KR, GRA, INK, 1.6, 'fill-opacity="0.22" data-del="cellkarna"');
  const miniX = (x, y, s, a = 0) => `  <g transform="rotate(${a} ${x} ${y})">\n` + linje(x - s * 0.4, y - s, x + s * 0.4, y + s, SIGN, 5) + linje(x + s * 0.4, y - s, x - s * 0.4, y + s, SIGN, 5) + '  </g>\n';
  [[236, 92, 0], [290, 100, 30], [240, 146, -25], [282, 150, 10], [262, 122, 60]].forEach(([x, y, a]) => { ut += miniX(x, y, 12, a); });
  // 3 en kromosom
  const K3 = 432; ut += linje(K3 - 22, CY - 62, K3 + 22, CY + 62, SIGN, 20) + linje(K3 + 22, CY - 62, K3 - 22, CY + 62, SIGN, 20);
  ut += rekt(K3 + 6, CY + 30, 26, 26, 'none', `stroke="${INK}" stroke-width="1.4" data-del="utsnitt"`);
  // 4 DNA som dubbelspiral
  const K4 = 600, Y0 = CY - 70, Y1 = CY + 70, per = 70, s1 = [], s2 = []; let steg = '';
  for (let y = Y0; y <= Y1; y += 2) { const f = 2 * Math.PI * (y - Y0) / per; s1.push([K4 + 26 * Math.sin(f), y]); s2.push([K4 - 26 * Math.sin(f), y]); }
  const ord = 'ATCGGACTTA'; let j = 0;
  for (let y = Y0 + 7; y < Y1; y += 14) { const f = 2 * Math.PI * (y - Y0) / per, xa = K4 + 26 * Math.sin(f), xb = K4 - 26 * Math.sin(f), b = ord[j++ % ord.length]; if (Math.abs(xa - xb) < 8) continue;
    const xm = (xa + xb) / 2; steg += linje(xa, y, xm, y, BAS[b], 4) + linje(xm, y, xb, y, BAS[PAR[b]], 4); }
  ut += steg + `  <polyline points="${s1.map(p => `${r2(p[0])},${r2(p[1])}`).join(' ')}" fill="none" stroke="${INK}" stroke-width="3"/>\n` + `  <polyline points="${s2.map(p => `${r2(p[0])},${r2(p[1])}`).join(' ')}" fill="none" stroke="${INK}" stroke-width="3"/>\n`;
  // förstoringslinjer
  const z = (x1, y1, x2, y2) => linje(x1, y1, x2, y2, GRA, 1, 'stroke-dasharray="3 3" data-del="zoom"');
  ut += z(104, CY - 26, K2 - 34, CY - 54) + z(104, CY + 14, K2 - 34, CY + 54);
  ut += z(298, 88, K3 - 40, CY - 62) + z(298, 112, K3 - 40, CY + 62);
  ut += z(K3 + 32, CY + 30, K4 - 30, Y0) + z(K3 + 32, CY + 56, K4 - 30, Y1);
  ['cell', 'cellkärna', 'kromosom', 'DNA'].forEach((t, i) => { ut += txt([88, K2, K3, K4][i], HH - 16, t, `${TF17} font-weight="bold" data-steg="${i + 1}"`); });
  skriv('k6-e1.svg', W, HH, 'Fyra steg där bilden zoomar in: en cell, cellkärnan med kromosomer, en kromosom, och DNA-molekylen som en dubbelspiral', ut);
}

// ---------- E2. En nukleotid (E, K2) ----------
{
  const W = 640, HH = 300;
  let ut = '';
  const Y = 84; ut += linje(214, Y, 280, Y, INK, 2.4) + linje(340, Y, 380, Y, INK, 2.4);
  ut += fosfat(196, Y, 24, 'data-stor="1"') + femh(310, Y + 4, 34, 'data-stor="1"') + rekt(380, Y - 22, 84, 44, GRA, `fill-opacity="0.25" rx="5" stroke="${INK}" stroke-width="1.6" data-del="kvavebas"`);
  ut += txt(196, Y + 64, 'fosfatgrupp', `${TF17} font-weight="bold"`) + txt(310, Y + 64, 'socker', `${TF17} font-weight="bold"`) + txt(422, Y + 64, 'kvävebas', `${TF17} font-weight="bold"`);
  ['A', 'T', 'C', 'G'].forEach((b, i) => { const x0 = 44 + i * 150, y = 226;
    ut += linje(x0 + 14, y, x0 + 34, y, INK, 2) + linje(x0 + 70, y, x0 + 82, y, INK, 2) + fosfat(x0, y, 14, `data-nukleotid="${b}"`) + femh(x0 + 52, y + 2, 20, `data-nukleotid="${b}"`) + basRuta(x0 + 82, y - 17, 40, 34, b, `data-nukleotid="${b}"`); });
  ut += txt(W / 2, HH - 12, 'fyra sorters nukleotider – bara kvävebasen skiljer', `${TF17} font-style="italic"`);
  skriv('k6-e2.svg', W, HH, 'En nukleotid består av en fosfatgrupp, ett socker och en kvävebas. Under visas de fyra sorternas nukleotider, som bara skiljer sig i kvävebasen: A, T, C och G', ut);
}

// ---------- E3. DNA som en vriden stege (E, K3) ----------
{
  const W = 640, HH = 340, PARS = ['A', 'T', 'C', 'G', 'A'];
  let ut = '';
  // vänster: vriden
  const HX = 112, Y0 = 34, Y1 = 316, per = 140, s1 = [], s2 = [];
  for (let y = Y0; y <= Y1; y += 2) { const f = 2 * Math.PI * (y - Y0) / per; s1.push([HX + 52 * Math.sin(f), y]); s2.push([HX - 52 * Math.sin(f), y]); }
  let j = 0; for (let y = Y0 + 10; y < Y1; y += 16) { const f = 2 * Math.PI * (y - Y0) / per, xa = HX + 52 * Math.sin(f), xb = HX - 52 * Math.sin(f), b = 'ATCGGACTTAGCAT'[j++ % 14]; if (Math.abs(xa - xb) < 10) continue;
    const xm = (xa + xb) / 2; ut += linje(xa, y, xm, y, BAS[b], 5, 'data-del="spiralsteg"') + linje(xm, y, xb, y, BAS[PAR[b]], 5, 'data-del="spiralsteg"'); }
  ut += `  <polyline points="${s1.map(p => `${r2(p[0])},${r2(p[1])}`).join(' ')}" fill="none" stroke="${INK}" stroke-width="3.4"/>\n` + `  <polyline points="${s2.map(p => `${r2(p[0])},${r2(p[1])}`).join(' ')}" fill="none" stroke="${INK}" stroke-width="3.4"/>\n`;
  ut += pil(196, 176, 268, 176, GRA, 2) + txt(232, 160, 'sträckt ut', `${TF17} font-style="italic" fill="${GRA}"`);
  // höger: rak stege
  const LX = 352, RX = 600, RY = k => 54 + k * 58;
  ut += linje(LX, RY(0) - 24, LX, RY(4) + 24, INK, 2) + linje(RX, RY(0) - 24, RX, RY(4) + 24, INK, 2);
  PARS.forEach((b, k) => { const y = RY(k), mid = (LX + RX) / 2;
    ut += basRuta(LX + 18, y - 15, mid - LX - 18, 30, b, `data-steg="${k + 1}" data-sida="v"`) + basRuta(mid, y - 15, RX - 18 - mid, 30, PAR[b], `data-steg="${k + 1}" data-sida="h"`);
    ut += femh(LX, y + 2, 17, `data-steg="${k + 1}"`) + femh(RX, y + 2, 17, `data-steg="${k + 1}"`);
    if (k < 4) ut += fosfat(LX, y + 29, 9) + fosfat(RX, y + 29, 9); });
  ut += txt(LX - 26, RY(0) + 8, 'socker', `${TF17} font-style="italic" text-anchor="end"`) + txt(LX - 26, RY(0) + 36, 'fosfat', `${TF17} font-style="italic" text-anchor="end"`);
  N.e3 = PARS.map(b => [b, PAR[b]]);
  skriv('k6-e3.svg', W, HH, 'DNA ritat som en vriden stege och som en rak stege. Sidorna är socker och fosfat. Stegpinnarna är kvävebaser i par: A mot T och C mot G', ut);
}

// ---------- E4. Från gen till protein (E, K4) ----------
{
  const W = 640, HH = 256, GR = ['TAC', 'GGA', 'CTT', 'AAG'], X0 = 150, GS = 124, BS = 34, YB = 58, YK = 206;
  let ut = txt(20, YB + 6, 'DNA', `${TF17} font-weight="bold" text-anchor="start"`) + txt(20, YK + 6, 'aminosyror', `${TF17} font-weight="bold" text-anchor="start"`);
  GR.forEach((g, i) => { const gx = X0 + i * GS;
    ut += rekt(gx - 22, YB - 26, 3 * BS + 10, 52, 'none', `rx="6" stroke="${GRA}" stroke-width="1.4" data-grupp="${i + 1}"`);
    [...g].forEach((b, k) => { ut += basRuta(gx - 15 + k * BS, YB - 17, 30, 34, b, `data-grupp="${i + 1}"`); });
    const kx = gx + BS - 5; ut += pil(kx, YB + 30, kx, YK - 26, INK, 1.8);
    if (i) ut += linje(kx - GS + 22, YK, kx - 22, YK, SIGN, 3, 'data-bind="peptid"');
  });
  GR.forEach((g, i) => { const kx = X0 + i * GS + BS - 5; ut += cirkel(kx, YK, 22, ENH[i][1], INK, 1.4, `fill-opacity="0.7" data-aminosyra="${i + 1}"`); });
  N.e4 = { baser: GR.join('').length, grupper: GR.length };
  skriv('k6-e4.svg', W, HH, 'En bit DNA med tolv kvävebaser delas i fyra grupper om tre. Varje grupp motsvarar en aminosyra, och de fyra aminosyrorna kopplas ihop i samma ordning', ut);
}

// ---------- E5. DNA kopieras (E, K5) ----------
{
  const W = 640, HH = 436, OVER = 'ACTGA', RS = 52, D = 32;
  let ut = '';
  // stege: x0 första steget, y mitten; farger [övre, undre] = INK (gammal) eller SIGN (ny)
  const stege = (x0, y, farg, tag) => { let s = linje(x0 - 22, y - D, x0 + 4 * RS + 22, y - D, farg[0], 4, `data-strang="${farg[0] === SIGN ? 'ny' : 'gammal'}" ${tag}`) + linje(x0 - 22, y + D, x0 + 4 * RS + 22, y + D, farg[1], 4, `data-strang="${farg[1] === SIGN ? 'ny' : 'gammal'}" ${tag}`);
    [...OVER].forEach((b, k) => { const x = x0 + k * RS; s += basRuta(x - 12, y - D + 3, 24, D - 4, b, `data-par="${k + 1}" data-halva="o" ${tag}`, farg[0]) + basRuta(x - 12, y + 1, 24, D - 4, PAR[b], `data-par="${k + 1}" data-halva="u" ${tag}`, farg[1]); });
    return s; };
  ut += kRub(24, '1 – DNA-stegen');
  ut += stege(216, 76, [INK, INK], 'data-rad="1"');
  ut += kRub(146, '2 – stegen öppnas som en dragkedja');
  { const x0 = 216, y = 214, xs = x0 + RS + 26, xe = x0 + 4 * RS + 30, lut = 50 / (xe - xs), yo = x => y - D - Math.max(0, x - xs) * lut, yu = x => y + D + Math.max(0, x - xs) * lut;
    ut += `  <polyline points="${x0 - 22},${y - D} ${xs},${y - D} ${xe},${r2(yo(xe))}" fill="none" stroke="${INK}" stroke-width="4" data-rad="2"/>\n` + `  <polyline points="${x0 - 22},${y + D} ${xs},${y + D} ${xe},${r2(yu(xe))}" fill="none" stroke="${INK}" stroke-width="4" data-rad="2"/>\n`;
    [...OVER].forEach((b, k) => { const x = x0 + k * RS; ut += basRuta(x - 12, yo(x) + 3, 24, D - 4, b, `data-rad="2" data-par="${k + 1}"`) + basRuta(x - 12, yu(x) - D + 1, 24, D - 4, PAR[b], `data-rad="2" data-par="${k + 1}"`); }); }
  ut += kRub(326, '3 – två likadana stegar');
  ut += stege(64, 380, [INK, SIGN], 'data-rad="3" data-kopia="1"') + stege(384, 380, [SIGN, INK], 'data-rad="3" data-kopia="2"');
  ut += txt(W - 20, 24, 'gammal halva', `${TF17} font-weight="bold" text-anchor="end"`) + linje(W - 150, 34, W - 20, 34, INK, 4);
  ut += txt(W - 20, 64, 'ny halva', `${TF17} font-weight="bold" fill="${SIGN}" text-anchor="end"`) + linje(W - 110, 74, W - 20, 74, SIGN, 4);
  N.e5 = OVER;
  skriv('k6-e5.svg', W, HH, 'En DNA-stege öppnas som en dragkedja. Längs varje halva byggs en ny halva med rätt baspar. Det blir två likadana stegar, var och en med en gammal och en ny halva', ut);
}

// ---------- E6. Baspar och vätebindningar (E, K6, Fördjupning) ----------
// A och G dubbelringar (sexring + femring), T och C enkelringar; två respektive tre streckade vätebindningar.
{
  const R = 36, a30 = R * Math.cos(Math.PI / 6), sP = R, RP = sP / (2 * Math.sin(Math.PI / 5)), apot = sP / (2 * Math.tan(Math.PI / 5));
  const BL = 60, GAP = 70, LINK = 22;
  const sex = (cx, cy, b, tag) => `  <path d="M${[0, 1, 2, 3, 4, 5].map(k => { const a = Math.PI / 6 + k * Math.PI / 3; return `${r2(cx + R * Math.cos(a))} ${r2(cy + R * Math.sin(a))}`; }).join(' L')} Z" fill="${BAS[b]}" fill-opacity="0.6" stroke="${INK}" stroke-width="2" stroke-linejoin="round" data-ring="sex" ${tag}/>\n`;
  const fem = (px, py, b, hoger, tag) => `  <path d="M${[0, 1, 2, 3, 4].map(k => { const a = (hoger ? Math.PI : 0) + Math.PI / 5 + k * 2 * Math.PI / 5; return `${r2(px + RP * Math.cos(a))} ${r2(py + RP * Math.sin(a))}`; }).join(' L')} Z" fill="${BAS[b]}" fill-opacity="0.6" stroke="${INK}" stroke-width="2" stroke-linejoin="round" data-ring="fem" ${tag}/>\n`;
  const BR = BL + LINK + RP + apot + a30 + a30 + GAP + 2 * a30 + LINK;   // högra ryggraden
  const W = Math.round(BR + 60), HH = 330;
  let ut = linje(BL, 30, BL, 290, INK, 3, 'stroke-dasharray="8 6" data-del="ryggrad"') + linje(BR, 30, BR, 290, INK, 3, 'stroke-dasharray="8 6" data-del="ryggrad"');
  const par = (y, v, h, n) => { const tag = `data-par="${v}${h}"`; let s = '', xv, xh;
    if (v === 'A' || v === 'G') { const px = BL + LINK + RP, cx = px + apot + a30; s += linje(BL, y, px - RP, y, INK, 2.2) + fem(px, y, v, false, tag) + sex(cx, y, v, tag); xv = cx + a30; s += txt(cx, y + 8, v, `font-size="22" font-weight="bold" ${tag}`); }
    else { const cx = BL + LINK + a30; s += linje(BL, y, cx - a30, y, INK, 2.2) + sex(cx, y, v, tag); xv = cx + a30; s += txt(cx, y + 8, v, `font-size="22" font-weight="bold" ${tag}`); }
    xh = xv + GAP;
    if (h === 'A' || h === 'G') { const cx = xh + a30, px = cx + a30 + apot; s += sex(cx, y, h, tag) + fem(px, y, h, true, tag) + linje(px + RP, y, BR, y, INK, 2.2) + txt(cx, y + 8, h, `font-size="22" font-weight="bold" ${tag}`); }
    else { const cx = xh + a30; s += sex(cx, y, h, tag) + linje(cx + a30, y, BR, y, INK, 2.2) + txt(cx, y + 8, h, `font-size="22" font-weight="bold" ${tag}`); }
    const dy = n === 2 ? [-9, 9] : [-13, 0, 13]; dy.forEach(d => { s += linje(xv + 6, y + d, xh - 6, y + d, GRA, 2.2, `stroke-dasharray="5 4" data-vatebindning="${v}${h}"`); });
    s += txt((xv + xh) / 2, y + 64, n === 2 ? 'två vätebindningar' : 'tre vätebindningar', `${TF17} font-style="italic"`);
    return s; };
  ut += par(86, 'A', 'T', 2) + par(220, 'C', 'G', 3);
  N.e6 = { BR };
  skriv('k6-e6.svg', W, HH, 'Två baspar. Mellan A och T finns två streckade vätebindningar, mellan C och G tre. A och G är dubbelringar, T och C enkelringar', ut);
}

// ---------- F1. De 13 vitaminerna (F, K1) ----------
{
  const W = 640, KX = [12, 318, 628], RH = 40, TOP = 12, TF = TF17;
  let ut = rekt(KX[0], TOP, KX[2] - KX[0], RH, SIGN, 'data-del="rubrikrad"') + txt(KX[0] + 14, TOP + 26, 'fettlösliga', `${TF} font-weight="bold" fill="#fff" text-anchor="start"`) + txt(KX[1] + 14, TOP + 26, 'vattenlösliga', `${TF} font-weight="bold" fill="#fff" text-anchor="start"`);
  const rad = (x, y, bok, vad, k) => txt(x + 14, y + 26, `<tspan font-weight="bold">${bok}</tspan>  ${vad}`, `${TF} text-anchor="start" data-vitamin="${bok}" data-kolumn="${k}"`);
  [['A', 'syn'], ['D', 'skelett'], ['E', 'skyddar fettsyror'], ['K', 'blodets levring']].forEach(([b, v], i) => { const y = TOP + (i + 1) * RH; ut += rad(KX[0], y, b, v, 'fett') + linje(KX[0], y + RH, KX[1], y + RH, INK, 0.8); });
  ut += rad(KX[1], TOP + RH, 'C', 'bindväv, järnupptag', 'vatten') + linje(KX[1], TOP + 2 * RH, KX[2], TOP + 2 * RH, INK, 0.8);
  const BY = TOP + 2 * RH + 12, BB = ['B1', 'B2', 'B3', 'B5', 'B6', 'B7', 'B9', 'B12'];
  ut += rekt(KX[1] + 12, BY, KX[2] - KX[1] - 24, 112, SIGN, `fill-opacity="0.12" rx="8" stroke="${SIGN}" stroke-width="1.6" data-del="b-ruta"`) + txt((KX[1] + KX[2]) / 2, BY + 26, 'hjälper enzymerna', `${TF} font-style="italic" fill="${SIGN}"`);
  BB.forEach((b, i) => { ut += txt(KX[1] + 46 + (i % 4) * 68, BY + 62 + Math.floor(i / 4) * 32, b, `${TF} font-weight="bold" data-vitamin="${b}" data-kolumn="vatten"`); });
  const HH0 = TOP + 5 * RH + 12;
  ut += linje(KX[1], TOP, KX[1], HH0 - 12 + 4, INK, 1) + linje(KX[0], TOP, KX[0], TOP + 5 * RH, INK, 1) + linje(KX[2], TOP, KX[2], HH0 - 12 + 4, INK, 1);
  N.f1 = { fett: 4, vatten: 1 + BB.length };
  skriv('k6-f1.svg', W, HH0 + 8, 'En tabell med de fyra fettlösliga vitaminerna A, D, E och K och de nio vattenlösliga, C och åtta B-vitaminer, med vad de gör', ut);
}

// ---------- F2. Radikal och antioxidant (F, K2) ----------
// Radikalen en kula med en stjärna (i bläckfärg, inte röd eller gul: stjärnan betyder ”reaktiv”, inte energi eller syre).
{
  const W = 680, HH = 330, Y1 = 92, Y2 = 236;
  const stjarna = (x, y, r) => [0, 1, 2].map(k => { const a = k * Math.PI / 3; return linje(x - r * Math.cos(a), y - r * Math.sin(a), x + r * Math.cos(a), y + r * Math.sin(a), INK, 2.4, 'data-del="stjarna"'); }).join('');
  const radikal = (x, y, aktiv, tag) => cirkel(x, y, 17, VATE, INK, 1.8, `data-del="radikal" ${tag}`) + (aktiv ? stjarna(x + 15, y - 15, 9) : '');
  const kedja = (x0, y, n, tag) => { const P = []; for (let i = 0; i < n; i++) P.push([x0 + i * 22, y + (i % 2 ? 11 : -11)]); return P; };
  const poly = (P, tag) => `  <polyline points="${P.map(p => `${r2(p[0])},${r2(p[1])}`).join(' ')}" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" ${tag}/>\n`;
  const anti = (x, y, tag) => rekt(x, y - 20, 120, 40, SIGN, `fill-opacity="0.2" rx="20" stroke="${SIGN}" stroke-width="1.8" data-del="antioxidant" ${tag}`) + txt(x + 60, y + 6, 'antioxidant', `${TF17} font-weight="bold" fill="${SIGN}" ${tag}`);
  let ut = '';
  // rad 1: radikalen träffar fettsyran, som går av
  ut += txt(48, Y1 - 36, 'fri radikal', `${TF17} font-weight="bold"`) + radikal(48, Y1, true, 'data-rad="1"') + pil(80, Y1, 150, Y1, INK, 2.2);
  { const P = kedja(176, Y1, 16); ut += poly(P.slice(0, 8), 'data-rad="1" data-kedja="del1"') + `  <g transform="rotate(10 ${r2(P[8][0])} ${r2(P[8][1])}) translate(16 4)">\n` + poly(P.slice(8), 'data-rad="1" data-kedja="del2"') + '  </g>\n';
    ut += txt((P[7][0] + P[8][0]) / 2 + 8, Y1 - 30, 'går av', `${TF17} font-style="italic"`) + txt(300, Y1 + 72, 'fettsyran går sönder', `${TF17} font-weight="bold"`); }
  // rad 2: radikalen reagerar med antioxidanten först
  ut += radikal(48, Y2, true, 'data-rad="2"') + txt(84, Y2 + 6, '+', `${TF17} font-weight="bold"`) + anti(100, Y2, 'data-rad="2"') + pil(232, Y2, 286, Y2, INK, 2.2);
  ut += radikal(316, Y2, false, 'data-rad="2" data-efter="1"') + anti(344, Y2, 'data-rad="2" data-efter="1"') + txt(404, Y2 + 50, 'båda oskadliga', `${TF17} font-style="italic"`);
  { const P = kedja(492, Y2, 8); ut += poly(P, 'data-rad="2" data-kedja="hel"') + txt(568, Y2 + 50, 'fettsyran hel', `${TF17} font-weight="bold"`); }
  N.f2 = true;
  skriv('k6-f2.svg', W, HH, 'Två händelser. Överst träffar en fri radikal en fettsyra, som går sönder. Nederst reagerar radikalen med en antioxidant först, och fettsyran förblir hel', ut);
}

// ---------- F3. Växten tar upp joner (F, K3) ----------
{
  const W = 680, HH = 420, SX = 176, MARK = 236;
  let ut = rekt(14, MARK, 352, HH - MARK - 14, GRA, 'fill-opacity="0.16" rx="6" data-del="jord"') + linje(14, MARK, 366, MARK, INK, 1.6) + txt(30, MARK + 26, 'jord', `${TF17} font-style="italic" fill="${GRA}" text-anchor="start"`);
  // rötter
  const rot = [[SX, MARK, SX - 4, 300], [SX - 4, 300, SX - 60, 340], [SX - 4, 300, SX + 8, 372], [SX, MARK + 20, SX + 70, 300], [SX + 70, 300, SX + 110, 336], [SX - 60, 340, SX - 104, 352], [SX + 8, 372, SX + 50, 392]];
  rot.forEach(([a, b, c, d]) => { ut += linje(a, b, c, d, INK, 2.2, 'data-del="rot"'); });
  // stjälk och blad
  ut += linje(SX, MARK, SX, 64, SIGN, 5, 'data-del="stjalk"');
  [[SX - 38, 118, -30], [SX + 34, 78, 30], [SX - 34, 176, -20]].forEach(([x, y, a]) => { ut += `  <ellipse cx="${x}" cy="${y}" rx="36" ry="14" transform="rotate(${a} ${x} ${y})" fill="${SIGN}" fill-opacity="0.55" stroke="${INK}" stroke-width="1.2" data-del="blad"/>\n`; });
  // jonerna i jorden med pilar in i roten
  const jon = (x, y, f, mx, my) => txt(x, y, formelON(f), `${TF17} font-weight="bold" data-jon="${f}"`) + pil(x + Math.sign(mx - x) * 30, y - 6, mx, my, INK, 1.4);
  ut += jon(56, 308, 'NO₃⁻', SX - 66, 334) + jon(306, 278, 'PO₄³⁻', SX + 76, 300) + jon(112, 402, 'K⁺', SX - 100, 358) + jon(300, 396, 'Mg²⁺', SX + 54, 392);
  // rutorna
  const RX = 412, RW = 256, RH_ = 44, RY = [44, 112, 180, 248];
  [['kväve', 'proteiner och DNA'], ['fosfor', 'DNA'], ['magnesium', 'klorofyll'], ['kalium', 'vattenbalans']].forEach(([a, b], i) => {
    ut += rekt(RX, RY[i], RW, RH_, VATE, `rx="6" stroke="${INK}" stroke-width="1.4" data-ruta="${a}"`) + txt(RX + 14, RY[i] + 28, `<tspan font-weight="bold">${a}</tspan> → ${b}`, `${TF17} text-anchor="start"`);
    ut += pil(SX + 6, 130 + i * 26, RX - 6, RY[i] + RH_ / 2, GRA, 1.4); });
  N.f3 = true;
  skriv('k6-f3.svg', W, HH, 'En växt tar upp nitrat-, fosfat-, kalium- och magnesiumjoner genom rötterna. Kvävet används till proteiner och DNA, fosforn till DNA, magnesiumet till klorofyll och kaliumet till vattenbalansen', ut);
}

// ---------- F4. C-vitamin och A-vitamin (F, K5, Fördjupning) ----------
// Förenklade strukturformler (skelett). C-vitamin (askorbinsyra): femring med ringens O, C=O, C=C med två OH, sidokedja
// CH(OH)–CH₂OH: 6 O, 4 OH. A-vitamin (retinol): sexring med tre metylgrupper och en dubbelbindning, kedja med fyra
// dubbelbindningar och två metylgrupper, OH sist: 20 C, 1 O.
{
  const W = 600, HH = 404;
  let ut = '';
  const OHt = (x, y, anchor = 'middle', tag = '') => txt(x, y + 6, formelO('OH'), `${TF17} font-weight="bold" text-anchor="${anchor}" data-grupp="OH" ${tag}`);
  const Ot = (x, y, tag = '') => cirkel(x, y, 10, VATE, 'none', 0) + txt(x, y + 6, 'O', `${TF17} font-weight="bold" fill="${SYRE}" data-atom="O" ${tag}`);
  const bind = (a, b, k1 = 0, k2 = 0, extra = '') => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy); return linje(a[0] + dx / L * k1, a[1] + dy / L * k1, b[0] - dx / L * k2, b[1] - dy / L * k2, INK, 2.4, extra); };
  const dubbel = (a, b, c, k1 = 0, k2 = 0) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L; let nx = -uy, ny = ux; if ((c[0] - a[0]) * nx + (c[1] - a[1]) * ny < 0) { nx = -nx; ny = -ny; }
    return linje(a[0] + ux * (k1 + 6) + nx * 6.5, a[1] + uy * (k1 + 6) + ny * 6.5, b[0] - ux * (k2 + 6) + nx * 6.5, b[1] - uy * (k2 + 6) + ny * 6.5, INK, 2.4, 'data-dubbel="1"'); };
  // C-vitamin
  { const cx = 250, cy = 110, R = 40, V = [0, 1, 2, 3, 4].map(k => { const a = (-90 + k * 72) * Math.PI / 180; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; });
    const [O1, C1, C2, C3, C4] = V, tag = 'data-molekyl="c-vitamin"';
    ut += bind(O1, C1, 11) + bind(C1, C2) + bind(C2, C3) + dubbel(C2, C3, [cx, cy]) + bind(C3, C4) + bind(C4, O1, 0, 11);
    const ut_ = (p, ang, l) => [p[0] + l * Math.cos(ang * Math.PI / 180), p[1] + l * Math.sin(ang * Math.PI / 180)];
    const Ok = ut_(C1, -18, 40); ut += bind(C1, Ok, 0, 11) + dubbel(C1, Ok, [Ok[0], Ok[1] - 20], 0, 11) + Ot(Ok[0], Ok[1], tag);
    const o2 = ut_(C2, 54, 36); ut += bind(C2, o2, 0, 12) + OHt(o2[0] + 6, o2[1] + 4, 'start', tag);
    const o3 = ut_(C3, 126, 36); ut += bind(C3, o3, 0, 12) + OHt(o3[0] - 6, o3[1] + 4, 'end', tag);
    const C5 = ut_(C4, 198, 42); ut += bind(C4, C5);
    const o5 = ut_(C5, -90, 34); ut += bind(C5, o5, 0, 12) + OHt(o5[0], o5[1] - 4, 'middle', tag);
    const C6 = ut_(C5, 150, 42); ut += bind(C5, C6);
    const o6 = ut_(C6, 210, 34); ut += bind(C6, o6, 0, 12) + OHt(o6[0] - 4, o6[1], 'end', tag);
    ut += Ot(O1[0], O1[1], tag);
    ut += txt(410, 96, 'C-vitamin', `${TF17} font-weight="bold" text-anchor="start"`) + txt(410, 120, 'vattenlösligt', `${TF17} font-style="italic" text-anchor="start"`); }
  ut += linje(20, 202, W - 20, 202, GRA, 1, 'stroke-dasharray="2 4"');
  // A-vitamin
  { const cx = 76, cy = 300, R = 34, V = [0, 1, 2, 3, 4, 5].map(k => { const a = (-90 + k * 60) * Math.PI / 180; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; });
    // V[0] C1 överst (två metyl), V[1] C6 uppe till höger (kedjan), V[2] C5 nere till höger (metyl, C5=C6), V[3] C4, V[4] C3, V[5] C2
    for (let k = 0; k < 6; k++) ut += bind(V[k], V[(k + 1) % 6]);
    ut += dubbel(V[1], V[2], [cx, cy]);
    const m = (p, ang, l = 30) => linje(p[0], p[1], p[0] + l * Math.cos(ang * Math.PI / 180), p[1] + l * Math.sin(ang * Math.PI / 180), INK, 2.4, 'data-metyl="1"');
    ut += m(V[0], -130) + m(V[0], -50) + m(V[2], 30);
    const P = sicksack(V[1][0], V[1][1], 11, 34, -30);   // P[0] = C6, P[1] = C7 … P[9] = C15, P[10] = syret i OH
    ut += ritaKedja(P.slice(0, 10), { dubbel: [1, 3, 5, 7] });
    // metylgrupperna på C9 och C13: ett streck utåt från hörnet
    const metyl = i => { const p = P[i], a = P[i - 1], b = P[i + 1]; let dx = 2 * p[0] - a[0] - b[0], dy = 2 * p[1] - a[1] - b[1]; const l = Math.hypot(dx, dy); return linje(p[0], p[1], p[0] + dx / l * 30, p[1] + dy / l * 30, INK, 2.4, 'data-metyl="1"'); };
    ut += metyl(3) + metyl(7);
    ut += bind(P[9], P[10], 0, 14) + OHt(P[10][0] + 4, P[10][1], 'middle', 'data-molekyl="a-vitamin"');
    ut += txt(410, 368, 'A-vitamin', `${TF17} font-weight="bold" text-anchor="start"`) + txt(410, 392, 'fettlösligt', `${TF17} font-style="italic" text-anchor="start"`);
    N.f4 = { chainP: P }; }
  skriv('k6-f4.svg', W, HH, 'C-vitamin är en liten molekyl med många OH-grupper och löser sig i vatten. A-vitamin är en lång kolvätekedja med en enda OH-grupp och löser sig i fett', ut);
}

// Beskärning och minst 12 px figurtext på sidan (LEVERANSGUIDE-KEMI-TILLAGG §4): lib-svg-bokstav.js textKrav, som i
// Organiska syror och estrar. k6-m11 används inte längre och ritas inte om (arbetsordern Kap2-D6-A-F §2).
const MINSTA = B.textKrav(UT, f => /^k6-.*\.svg$/.test(f) && f !== 'k6-m11.svg');

// ================= KONTROLLER =================
const las = SK.las;
const rapport = []; function kolla(n, ok, t) { rapport.push(`${ok ? 'OK ' : 'FEL'} ${n}: ${t}`); if (!ok) process.exitCode = 1; }
{ // syre rött, kväve blått, gröna ringar
  for (const i of [1, 2, 3, '3b', 4, 5, 6, 7, '7b', 8, 9, 10, 11, 12]) {
    const s = las(`k6-m${i}.svg`);
    const o = element(s, e => e['data-atom'] === 'O' || e['data-o'] === '1' || e['data-atomslag'] === 'O'), oR = o.filter(e => e.fill === SYRE).length;
    const n = element(s, e => e['data-atom'] === 'N' || e['data-n'] === '1' || e['data-atomslag'] === 'N'), nB = n.filter(e => e.fill === KVAVE).length;
    kolla(`M${i} syre rött / kväve blått`, o.length === oR && n.length === nB, `${oR}/${o.length} syre röda, ${nB}/${n.length} kväve blå`);
  }
  for (const [i, vantat] of [[7, ['karboxyl', 'amino']], ['7b', ['peptidbindning']], [8, ['amino', 'karboxyl']], [11, []]]) { const s = las(`k6-m${i}.svg`); const r = element(s, e => e['data-ring']).map(e => e['data-ring']); if (vantat.length) kolla(`M${i} gröna ringar`, vantat.every(v => r.includes(v)) && element(s, e => e['data-ring']).every(e => e.stroke === SIGN), r.join(', ')); }
  kolla('M7/M8/M11 kväve finns', [7, 8, 11].every(i => element(las(`k6-m${i}.svg`), e => (e['data-atom'] === 'N' || e['data-atomslag'] === 'N') && e.fill === KVAVE).length > 0), 'blå kväveatomer i alla tre');
}
{ // M1
  const r = rakna(M.m1full); kolla('M1 fullständig', r.C === 6 && r.H === 12 && r.O === 6 && valens(M.m1full), `${r.C} C, ${r.H} H, ${r.O} O; alla valenser rätt`);
  const e = M.m1enkel; const s = las('k6-m1.svg'); const horn = element(s, x => x['data-del'] === 'forenklad' && x['data-ringform'])[0];
  kolla('M1 förenklad', e.C === 6 && e.H === 12 && e.O === 6 && horn['data-ringform'] === '6' && e.subs.filter(x => /OH$/.test(x)).length === 5 && e.subs.includes('C5-CH2OH'), `${cnt(e)} (data); sexhörning med ringens O; ${e.subs.filter(x => /OH$/.test(x)).length} OH-grupper, C6 utanför ringen`);
}
{ // M2
  const { glukos, galaktos, fruktos } = M.m2; const s = las('k6-m2.svg');
  const form = n => element(s, e => e['data-molekyl'] === n && e['data-ringform'])[0]['data-ringform'];
  kolla('M2 tre isomerer', [glukos, galaktos, fruktos].every(d => d.C === 6 && d.H === 12 && d.O === 6) && form('glukos') === '6' && form('galaktos') === '6' && form('fruktos') === '5', `${cnt(glukos)} · ${cnt(galaktos)} · ${cnt(fruktos)}; hörn 6/6/5`);
  const gr = element(s, e => e['data-gron']); kolla('M2 markerad OH', gr.length === 2 && gr.every(e => e['data-gron'] === 'C4-OH'), `markerad: ${gr.map(e => e['data-gron']).join(', ')} – samma kolatom, olika riktning`);
}
{ // M3
  // sedan 2026-12-21 två figurer: steg 1–2 och steg 3
  const s = las('k6-m3.svg') + las('k6-m3b.svg'), v = M.m3s1.v, h = M.m3s1.h, pv = M.m3s3.v, ph = M.m3s3.h;
  const prod = { C: pv.C + ph.C, H: pv.H + ph.H, O: pv.O + ph.O + 1 };   // + bryggans O
  kolla('M3 atombalans', v.C === 6 && v.H === 12 && v.O === 6 && h.H === 12 && prod.C === 12 && prod.H === 22 && prod.O === 11, `steg 1: ${cnt(v)} + ${cnt(h)}; steg 3 maltos ${cnt(prod)} + vatten 2 H, 1 O`);
  const lam = element(s, e => e['data-lamnar']); const vO = lam.filter(e => e['data-lamnar'] === 'vanster-OH').length, hH = lam.filter(e => e['data-lamnar'] === 'hoger-H').length;
  kolla('M3 vänster lämnar OH, höger H', vO === 2 && hH === 1 && element(s, e => e['data-sub'] === 'C1-ledig').length > 0 && element(s, e => e['data-sub'] === 'C4-O' && e['data-atom'] === 'O').length === 1, `${vO} gula markeringar i vänstra ringen (O + H på C1), ${hH} i högra (H på C4-OH); steg 2: ledig bindning på vänster C1, syret kvar på höger C4`);
  kolla('M3 glykosidbindning', element(s, e => e['data-ring'] === 'glykosidbindning').length === 1 && element(s, e => e['data-brygga'] === '1' && e.fill === SYRE).length === 1, 'grön ring på bryggan, bryggans syre rött');
}
{ // M4
  const s = las('k6-m4.svg'); const os = n => element(s, e => e['data-kedja'] === n && e['data-ring-o']).map(e => e['data-ring-o']);
  const st = os('starkelse'), ce = os('cellulosa'), gr = n => element(s, e => e['data-kedja'] === n && e['data-gron']).length;
  kolla('M4 stärkelse', st.length === 4 && st.every(x => x === 'upp') && M.m4.st.every(d => d.C === 6), `fyra ringar, ringens O: ${st.join(' ')}; ${gr('starkelse')} gröna markeringar på rad`);
  kolla('M4 cellulosa', ce.length === 4 && ce.join(' ') === 'upp ner upp ner' && M.m4.ce.every(d => d.C === 6), `fyra ringar, ringens O: ${ce.join(' ')}; ${gr('cellulosa')} gröna markeringar växlar`);
  kolla('M4 vätebindningar', element(s, e => e['data-vatebindning']).length === 3, '3 streckade linjer under cellulosan');
}
{ // M5
  const s = las('k6-m5.svg'); const k = element(s, e => e['data-kedja']); const ringar = element(s, e => e['data-ring'] === 'esterbindning').length, kb = element(s, e => e['data-ring'] === 'karboxyl').length;
  const g = element(s, e => e['data-molekyl'] === 'glycerol');
  kolla('M5 fettmolekylen', ringar === 3 && kb === 3 && k.length === 3 && k.map(e => e['data-kol']).join('/') === '12/16/18' && k.filter(e => e['data-knyck'] === '1').length === 1 && k[1]['data-knyck'] === '1' && antalAtom(g, 'C') === 3 && antalAtom(g, 'O') === 3 && k.every(e => (e.d.match(/ L/g) || []).length === +e['data-kol'] - 1), `3 esterbindningar, 3 karboxylringar; fettsyror ${k.map(e => e['data-kol']).join('/')} C (segment = kol − 1), knyck på den mellersta; glycerol 3 C, 3 O`);
}
{ // M6
  const s = las('k6-m6.svg'); const n = t => element(s, e => e['data-panel'] === t && e['data-kedja']).length, v = t => element(s, e => e['data-panel'] === t && e['data-vdw']).length, d = element(s, e => e['data-dubbel'] && e['data-panel'] === 'omattade').length;
  kolla('M6 packning', n('mattade') === 6 && n('omattade') === 6 && v('mattade') >= 2 * v('omattade') && d === 6, `6 + 6 kedjor; attraktionslinjer ${v('mattade')} mot ${v('omattade')}; ${d} dubbelbindningar markerade vid knyckarna`);
}
{ // M7 – den kritiska
  const s = las('k6-m7.svg') + las('k6-m7b.svg'); const { v, h } = M7.steg1;   // sedan 2026-12-21 två figurer: steg 1–2 och steg 3
  const vl = v.atomer.map((a, i) => ({ a, i })).filter(x => x.a && x.a.mark === 'vanster-OH'), hl = h.atomer.map((a, i) => ({ a, i })).filter(x => x.a && x.a.mark === 'hoger-H');
  const vO = vl.find(x => x.a.t === 'O'), vH = vl.find(x => x.a.t === 'H');
  const vOk = vl.length === 2 && vO && vH && grannar(v, vO.i).includes(v.c) && grannar(v, vH.i).includes(vO.i) && bindTal(v, vO.i) === 2;
  const hOk = hl.length === 1 && hl[0].a.t === 'H' && h.atomer[grannar(h, hl[0].i)[0]].t === 'N';
  kolla('M7 vänster lämnar OH (karboxyl)', vOk, `markerat: ${vl.map(x => x.a.t).join(' + ')} – syret enkelbundet till karboxylkolet, vätet på det syret`);
  kolla('M7 höger lämnar H (amino)', hOk, `markerat: ${hl.map(x => x.a.t).join(' + ')} – vätet sitter på kväveatomen`);
  const p = M7.steg3.peptid, rp = rakna(p), r1 = rakna(v), r2s = rakna(h);
  const pb = p.bind.find(b => b.mark === 'peptidbindning'), pC = p.atomer[pb.a].t === 'C' ? pb.a : pb.b, pN = pb.a === pC ? pb.b : pb.a;
  kolla('M7 steg 3', valens(p) && p.atomer[pN].t === 'N' && p.bind.some(b => b.n === 2 && (b.a === pC || b.b === pC)) && r1.C + r2s.C === rp.C && r1.H + r2s.H === rp.H + 2 && r1.O + r2s.O === rp.O + 1 && r1.N + r2s.N === rp.N, `peptidbindningen C–N från karboxylkolet (med =O) till kvävet; alla valenser (C 4, N 3, O 2); atombalans (${r1.C + r2s.C} C, ${r1.H + r2s.H} H, ${r1.O + r2s.O} O, ${r1.N + r2s.N} N) = dipeptid (${rp.C}, ${rp.H}, ${rp.O}, ${rp.N}) + H₂O`);
  kolla('M7 steg 2', rakna(M7.steg2.v).O === r1.O - 1 && rakna(M7.steg2.v).H === r1.H - 1 && rakna(M7.steg2.h).H === r2s.H - 1 && element(s, e => e['data-stub']).length === 2, 'vänster förlorar O + H, höger H; två lediga bindningar');
}
{ // M8
  const m = M.m8; const ca = 0; const gr = grannar(m, ca).map(i => m.atomer[i].t).sort().join('');
  kolla('M8 fyra bindningar', bindTal(m, ca) === 4 && gr === 'CHNR' && rakna(m).N === 1 && rakna(m).O === 2 && valens(m), `mittkolatomen: ${gr.split('').join(', ')} (4); 1 N, 2 O; ${element(las('k6-m8.svg'), e => e['data-ring']).length} gröna ringar`);
}
{ // M9, M10
  const s9 = las('k6-m9.svg'), s10 = las('k6-m10.svg');
  const enh = (s, f) => element(s, e => e['data-enhet'] && f(e)).map(e => e['data-enhet']).join('');
  kolla('M9 fem enheter', enh(s9, e => e['data-steg'] === '1') === '12345' && enh(s9, e => e['data-steg'] === '2') === '12345' && enh(s9, e => e['data-steg'] === '3') === '12345' && element(s9, e => e['data-bind'] === 'peptid' && e['data-steg'] === '2').length === 4 && element(s9, e => e['data-svag']).length === 3, 'samma fem i samma ordning i alla tre stegen; 4 peptidbindningar i kedjan; 3 svaga bindningar i veckningen');
  const vk = enh(s10, e => e['data-lage'] === 'veckat'), dn = enh(s10, e => e['data-lage'] === 'denaturerat');
  const bv = element(s10, e => e['data-bind'] === 'peptid' && e['data-lage'] === 'veckat').length, bd = element(s10, e => e['data-bind'] === 'peptid' && e['data-lage'] === 'denaturerat').length;
  kolla('M10 kedjan hel i båda lägena', vk === '12345' && dn === '12345' && bv === 4 && bd === 4 && element(s10, e => e['data-svag'] && e['data-lage'] === 'veckat').length === 3 && element(s10, e => e['data-svag'] && e['data-lage'] === 'denaturerat').length === 0, `veckat ${vk.length} enheter / ${bv} bindningar, denaturerat ${dn.length} / ${bd}; svaga bindningar bara i det veckade`);
  const v9 = element(s9, e => e['data-steg'] === '3' && e['data-enhet']).map(e => e.x + ',' + e.y), v10 = element(s10, e => e['data-lage'] === 'veckat' && e['data-enhet']).map(e => e.x + ',' + e.y);
  kolla('M10 = M9 steg 3', v9.map((p, i) => { const [a, b] = p.split(','), [c, d] = v10[i].split(','); return (a - c) === (v9[0].split(',')[0] - v10[0].split(',')[0]) && (b - d) === (v9[0].split(',')[1] - v10[0].split(',')[1]); }).every(Boolean), 'samma veckade form (samma inbördes koordinater)');
}
{ // M11
  const s = las('k6-m11.svg'); const pil = r => element(s, e => e['data-rad'] === String(r) && e['data-pil'] && e._tag === 'line').map(e => e['data-pil']);
  const nb = element(s, e => e['data-atomslag'] === 'N');
  kolla('M11 tre rader', pil(1).join(',') === pil(2).join(',') && pil(3).length === pil(1).length + 1 && pil(3).includes('urea') && nb.length === 1 && nb[0]['data-rad'] === '3' && nb[0].fill === KVAVE, `rad 1 och 2: ${pil(1).join('+')}; rad 3: ${pil(3).join('+')}; kväve bara i rad 3, blått`);
  kolla('M11 urea', /CO\(NH/.test(s.replace(/<[^>]+>/g, '')), 'CO(NH₂)₂ med parentes i etiketten');
}
{ // M12
  const s = las('k6-m12.svg'); const b = [1, 2, 3].map(r => element(s, e => e['data-rad'] === String(r) && e['data-kolumn'] === '3')[0]);
  const nej = element(s, e => e['data-kolumn'] === '4');
  kolla('M12 tabell', b.length === 3 && element(s, e => e['data-del'] === 'mineralrad').length === 1 && (s.match(/data-rad="\d" data-kolumn="1"/g) || []).length === 6 && nej.length === 6 && /data-rad="4" data-kolumn="1">DNA</.test(s), `6 rader, DNA på rad 4; bindningskolumnen glykosid/ester/peptid; mineralraden ensam med grå bakgrund och "nej"`);
}
{ // kondensationsbilderna (M3, M7, delade 2026-12-21 som L9): samma delar i alla fyra delfigurerna
  const d = { m3: las('k6-m3.svg'), m7: las('k6-m7.svg'), m3b: las('k6-m3b.svg'), m7b: las('k6-m7b.svg') };
  const st12 = n => />Steg 1 – utgångsämnena</.test(d[n]) && />Steg 2 – vattnet lämnar</.test(d[n]) && />dessa två lämnar</.test(d[n]) && /data-del="vattenruta"/.test(d[n]) && />lämnar</.test(d[n]) && element(d[n], e => e['data-lamnar']).length === 3;
  kolla('kondensation steg 1–2', st12('m3') && st12('m7'), 'M3 och M7: stegrubrikerna 1–2, ”dessa två lämnar”, tre gula markeringar, vattenrutan och ”lämnar”');
  kolla('kondensation steg 3', /Steg 3 – glykosidbindningen/.test(d.m3b) && /Steg 3 – peptidbindningen/.test(d.m7b) && element(d.m3b, e => e['data-ring'] === 'glykosidbindning').length === 1 && element(d.m7b, e => e['data-ring'] === 'peptidbindning').length === 1, 'M3b och M7b: stegrubriken namnger bindningen (glykosid-, peptidbindningen), grön ring på den nya bindningen');
}
{ // nya figurer (arbetsordern Kap2-D6-A-F, 2026-12-21)
  const texter = s => [...s.matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/g)].map(m => m[1].replace(/<[^>]+>/g, '').replace(/\u200b/g, ''));
  { const s = las('k6-a2.svg'), n = (rad, f) => element(s, e => e['data-rad'] === rad && f(e)).length;
    const ringar = ['stärkelse', 'maltos', 'glukos'].map(r => n(r, e => e['data-ring'] === 'glukos')), bind = ['stärkelse', 'maltos', 'glukos'].map(r => n(r, e => e['data-bind'] === 'glykosid') / 2), vatten = ['stärkelse', 'maltos'].map(r => n(r, e => e['data-vatten']));
    kolla('A2 stärkelse → maltos → glukos', ringar.join() === '6,6,6' && bind.join() === '5,3,0' && vatten[0] === bind[0] - bind[1] && vatten[1] === bind[1] - bind[2], `ringar ${ringar.join(', ')}; bindningar ${bind.join(', ')}; en vattenmolekyl per bindning som bryts (${vatten.join(' + ')})`); }
  { const s = las('k6-a3.svg'); kolla('A3 spiral med jod', element(s, e => e['data-ring'] === 'glukos').length === 15 && element(s, e => e['data-atom'] === 'I').length === 11, '15 glukosringar i spiralen, 11 jodatomer i mitten'); }
  const cis = (P, d) => sida(P[d], P[d + 1], P[d - 1]) === sida(P[d], P[d + 1], P[d + 2]);
  const rak = P => P.every((p, i) => i < 1 || i > P.length - 3 || !cis(P, i));
  { const { P1, P2 } = N.b1, s = las('k6-b1.svg');
    kolla('B1 härdning', P1.length === 18 && P2.length === 18 && cis(P1, 8) && rak(P2) && element(s, e => e['data-ny'] && e['data-atom'] === 'H').length === 2 && element(s, e => e['data-rad'] === 'fore' && e['data-dubbel']).length === 1 && element(s, e => e['data-rad'] === 'efter' && e['data-dubbel']).length === 0, '18 kolatomer före och efter; cis-dubbelbindning C9=C10 före (knyck), rak kedja utan dubbelbindning efter, två nya H i signaturfärg'); }
  { const { Pc, Pt } = N.b3; kolla('B3 cis och trans', cis(Pc, 6) && !cis(Pt, 6), 'cis: kedjan på samma sida om dubbelbindningen; trans: på var sin sida'); }
  { const { P, dubbel, omega } = N.b4, s = las('k6-b4.svg'), om = element(s, e => e['data-omega']).map(e => `${e['data-omega']}:C${e['data-c']}`).join(' ');
    const forsta = 18 - (Math.max(...dubbel) + 1) + 1;
    kolla('B4 omega-3', P.length === 18 && element(s, e => e['data-dubbel']).length === 3 && om === '1:C18 2:C17 3:C16' && forsta === 3, `18 kolatomer; dubbelbindningar C9=C10, C12=C13, C15=C16; omega-numren ${om}; första dubbelbindningen från omega-änden vid kolatom ${forsta}`); }
  { const s = las('k6-c2.svg'); kolla('C2 proteinets nivåer', element(s, e => e['data-kula']).length === 9 && element(s, e => e['data-atom'] === 'S').length === 2 && element(s, e => e['data-del'] === 'svavelbrygga').length === 1 && ['spiral', 'veck', 'form'].every(v => element(s, e => e['data-vatebindning'] === v).length >= 2), 'ordning (9 kulor), spiral och veck med streckade vätebindningar, form med svavelbrygga S–S'); }
  { const s = las('k6-d1.svg'), d = element(s, e => e['data-del'] === 'enzym').map(e => e.d.replace(/[\d.]+/g, '#'));
    kolla('D1 enzym och substrat', d.length === 3 && new Set(d).size === 1 && element(s, e => e['data-produkt']).length === 2 && element(s, e => e['data-steg'] === '2' && e['data-del'] === 'substrat').length === 2, 'samma enzymform i alla tre stegen (oförändrat), substratet i urgröpningen i steg 2, två produkter i steg 3'); }
  for (const f of ['k6-d2.svg', 'k6-d5.svg']) kolla(`${f} utan siffror`, !texter(las(f)).some(t => /\d/.test(t)), 'inga siffror i diagrammet');
  { const s = las('k6-d3.svg'), t = texter(s); kolla('D3 förbränning och cellandning', element(s, e => e['data-trappsteg']).length === 6 && t.filter(x => x === 'glukos + syrgas').length === 2 && t.filter(x => x === 'koldioxid + vatten').length === 2, 'samma start och slut i båda; sex trappsteg med var sitt enzym'); }
  { const { tu, tm, start, slut } = N.d5; kolla('D5 aktiveringsenergi', start[0] === start[1] && slut[0] === slut[1] && tm[1] > tu[1] + 40 && slut[0] > start[0], `samma start- och slutnivå; toppen med enzym ${Math.round(tm[1] - tu[1])} lägre; produkterna lägre än substratet`); }
  { const s2 = las('k6-e2.svg'), s3 = las('k6-e3.svg'), s4 = las('k6-e4.svg'), s5 = las('k6-e5.svg'), s6 = las('k6-e6.svg');
    const fa = s => element(s, e => e['data-bas']).map(e => `${e['data-bas']}${e.fill}`);
    kolla('E2 fyra nukleotider', element(s2, e => e['data-bas']).map(e => e['data-bas']).join('') === 'ATCG' && fa(s3).every(x => fa(s2).includes(x)), 'A, T, C, G; samma basfärger som i E3–E5');
    const v = element(s3, e => e['data-sida'] === 'v' && e['data-bas']).map(e => e['data-bas']), h = element(s3, e => e['data-sida'] === 'h' && e['data-bas']).map(e => e['data-bas']);
    kolla('E3 baspar', v.length === 5 && v.every((b, i) => PAR[b] === h[i]) && v.join('') === 'ATCGA', `stegpinnar ${v.map((b, i) => b + '–' + h[i]).join(', ')}`);
    kolla('E4 tre baser per aminosyra', element(s4, e => e['data-bas']).length === 12 && element(s4, e => e['data-aminosyra']).length === 4 && element(s4, e => e._tag === 'rect' && e['data-grupp'] && !e['data-bas']).length === 4, '12 baser, 4 grupper om tre, 4 aminosyror');
    const par = (rad, kopia) => element(s5, e => e['data-rad'] === rad && (!kopia || e['data-kopia'] === kopia) && e['data-halva'] && e['data-bas']).map(e => e['data-bas']).join('');
    const strang = k => element(s5, e => e['data-kopia'] === k && e['data-strang']).map(e => e['data-strang']).sort().join();
    kolla('E5 kopiering', par('3', '1') === par('1') && par('3', '2') === par('1') && strang('1') === 'gammal,ny' && strang('2') === 'gammal,ny', `samma baspar i originalet och båda kopiorna (${par('1')}); varje kopia en gammal och en ny halva`);
    const vb = p => element(s6, e => e['data-vatebindning'] === p).length, fem = b => element(s6, e => e['data-ring'] === 'fem' && e['data-par'].includes(b)).length;
    kolla('E6 vätebindningar', vb('AT') === 2 && vb('CG') === 3 && fem('A') === 1 && fem('G') === 1 && element(s6, e => e['data-ring'] === 'fem').length === 2, 'A–T två, C–G tre; A och G dubbelringar, T och C enkelringar'); }
  { const s = las('k6-f1.svg'), v = k => element(s, e => e['data-kolumn'] === k).length;
    kolla('F1 13 vitaminer', v('fett') === 4 && v('vatten') === 9, `${v('fett')} fettlösliga + ${v('vatten')} vattenlösliga = ${v('fett') + v('vatten')}`); }
  { const s = las('k6-f3.svg'), j = element(s, e => e['data-jon']).map(e => e['data-jon']).sort().join(' ');
    kolla('F3 jonerna', j === 'K⁺ Mg²⁺ NO₃⁻ PO₄³⁻' && element(s, e => e['data-ruta']).length === 4, `joner ${j}; fyra rutor`); }
  { const s = las('k6-f4.svg'), c = f => element(s, e => e['data-molekyl'] === 'c-vitamin' && f(e)).length, a = f => element(s, e => e['data-molekyl'] === 'a-vitamin' && f(e)).length;
    const cO = c(e => e['data-atom'] === 'O') + c(e => e['data-grupp'] === 'OH');
    kolla('F4 C- och A-vitamin', cO === 6 && c(e => e['data-grupp'] === 'OH') === 4 && a(e => e['data-grupp'] === 'OH') === 1 && element(s, e => e['data-metyl']).length === 5 && element(s, e => e['data-dubbel']).length === 7, 'C-vitamin 6 O varav 4 OH; A-vitamin en OH, fem metylgrupper, fem dubbelbindningar (C-vitamin två)'); }
}
{ // orden i alla figurer
  for (const fil of require('fs').readdirSync(UT).filter(f => /^k6-.*\.svg$/.test(f) && f !== 'k6-m11.svg')) kolla(`${fil} orden`, !/Titta efter|molekylformel/i.test(las(fil)), 'inget ”Titta efter” och inget ”molekylformel”');
}
console.log(`${SK.antal} SVG skrivna till ${path.relative(ROT, UT)}`);
console.log(rapport.join('\n'));
