// bilder-svg-ova-organisk.js – bilderna till Öva och Plugg till prov i Organisk kemi (arbetsordern Ova-och-Plugg-till-prov-
// Organisk, 2026-12-30), ritade i Materias stil som bilder-svg-plugg-organisk.js.
// Kör: node verktyg/bilder-svg-ova-organisk.js
//
//   oo1-f2   Fyra strukturformler A–D, två möjliga och två omöjliga           Öva O1, färdighet 2   kolatomen/ova/bilder
//   oo3-f3   Fraktioneringstornet med nivåerna 1–5, ugnen och råoljan         Öva O3, färdighet 3   fossila-branslen/ova/bilder
//   oo5-f5   En tensidjon: laddat huvud A och lång svans B                     Öva O5, färdighet 5   syror-och-estrar/ova/bilder
//   oo1-p1   Metan, etan och propan A–C                                        Pluggbok I, 6b        kolvaten-och-branslen/bilder
//   oo1-p2   Tre kolskelett A–C: rak kedja, grenad kedja, glukosens ring      Pluggbok I, 7         kolvaten-och-branslen/bilder
//   oo2-p9   Fyra strukturformler A–D, två rätt och två fel ritade            Pluggbok I, O2 7      kolvaten-och-branslen/bilder
//   oo4-p1   Fyra alkoholer A–D med namn, två rätt och två fel ritade          Pluggbok II, O4 6     alkoholer-…/bilder
//   oo5-p5   Fyra organiska syror A–D med namn, två rätt och två fel ritade    Pluggbok II, O5 6     alkoholer-…/bilder
//   oo6-p12  Fem förenklade sockerformler A–E                                  Pluggbok II, O6 7     alkoholer-…/bilder
//   oo6-p15  En fettmolekyl med pilarna 1–3; fettsyrorna med 0, 1 och 3 dubbelbindningar   O6 10   alkoholer-…/bilder
//   oo6-p17  Glycin med pilarna 1–3 och två glycin ihop med bindningen 4      Pluggbok II, O6 12    alkoholer-…/bilder
//
// Beskrivningarna: raderna [BILD ÖO…] i doc/leveranser/<delkapitel>/Ova-Organisk-O<n>-fardighetstraning-v1.md. Bilderna
// avslöjar aldrig svaret mer än beskrivningen: inga namn utom där beskrivningen har dem (ÖO4-P1, ÖO5-P5), ingen markering
// av rätt och fel, inga fraktionsnamn i tornet och inga gruppnamn vid pilarna.
//
// Kemiskt korrekta formler: varje figur byggs som data (molekyl, H ur lib-svg-bokstav.js) och kontrollräknas sist –
// fyra bindningar per kolatom, två per syreatom, tre per kväveatom och en per väteatom, dubbelbindningen räknad som två.
// Också de figurer som ska vara felritade räknas: kontrollen kräver att just det avsedda felet finns och inget annat
// (ÖO1-F2 C och D, ÖO2-P9 B och C, ÖO4-P1 B och D, ÖO5-P5 B och D; se FEL nedan). Kolskeletten (ÖO1-P2, ÖO6-P12, fettsyrorna
// i ÖO6-P15) ritas utan väteatomer; där räknas att ingen kolatom har mer än fyra bindningar och syret två.
//
// Stil som bilder-svg-plugg-organisk.js: 440 enheter breda, ingen text under 14 enheter, höjden högst 260, platt,
// transparent; bokstaven vid ett alternativ fetstil 18, ramen rx 6; strukturformlerna tätare (ritaTat, dx 34–40, dy 23–26,
// teckengrad 17), fettmolekylen med bokens mått som ÖO2-5. Lånade former: tornet som k3-f2 (bilder-svg-fossila.js),
// tensiden som tensid() (bilder-svg-syror-estrar.js, Materias m7-c3/c4: runt huvud i signaturfärg, sicksackad svans),
// sockerringarna som sockerRing() och fruktosRing() (bilder-svg-livets-molekyler.js; här utan OH-grupper, ”förenklade”),
// kedjorna av ringar som k6-m4 (bryggande syre; i cellulosan är varannan ring vänd), fettet som ÖO2-5, glycinet som
// aminosyran i k6-m8 och peptidbindningen grön som i k6-m7. Pilarna med siffror: en tunn pil i textfärgen och siffran i
// fetstil 18 vid svansen, som bokstäverna vid alternativen.
// Varje del bär data-attribut (data-ruta, data-enhet, data-atom, data-pil …): kontrollen sist räknar ur de skrivna filerna.
'use strict';
const path = require('path');
const { INK, SIGN, KOL, SYRE, KVAVE, VATE, VATSKA, GRA, GUL, r2, txt, linje, cirkel, rekt, pil, skrivare, molekyl, H, atomFarg, rita, bindTal, DX, DY } = require('./lib-svg-bokstav.js');
const W = 440, MINTEXT = 14, MAXHOJD = 260;
// Figurerna till kolumn-kryss med fem rader (Joachim 2026-12-31) har fem rutor i samma storlek som förut och blir högre
const HOJD_FEM = { 'oo1-f2': 330, 'oo1-p2': 330, 'oo2-p9': 330, 'oo5-p5': 330, 'oo4-p1': 390 };
const ROT = path.join(__dirname, '..', 'kapitel', 'organisk-kemi');
const OVA = dk => skrivare(path.join(ROT, 'delkapitel', dk, 'ova', 'bilder'));
const S_O1 = OVA('kolatomen'), S_O3 = OVA('fossila-branslen'), S_O5 = OVA('syror-och-estrar');
const S_P1 = skrivare(path.join(ROT, 'plugg-till-prov', 'kolvaten-och-branslen', 'bilder'));
const S_P2 = skrivare(path.join(ROT, 'plugg-till-prov', 'alkoholer-syror-estrar-och-livets-molekyler', 'bilder'));
const VALENS = { C: 4, O: 2, N: 3, H: 1 };
const bokstav = (x, y, b) => txt(x, y, b, `font-size="18" font-weight="bold" data-bokstav="${b}"`);
const ram = (x, y, w, h, id) => rekt(x, y, w, h, 'none', `rx="6" stroke="${INK}" stroke-width="1.5" data-ram="${id}"`);
const namn = (x, y, t, extra = '') => txt(x, y, t, `font-size="15" font-weight="bold" data-namn="${t}" ${extra}`);
// en numrerad pil: siffran (fetstil 18) vid svansen, en tunn pil i textfärgen till målet
function nrPil(nr, sx, sy, x1, y1, x2, y2) {
  return `  <g data-pil="${nr}" data-spets="${r2(x2)},${r2(y2)}" data-svans="${r2(x1)},${r2(y1)}">\n` + pil(x1, y1, x2, y2, INK, 1.6) +
    txt(sx, sy, String(nr), `font-size="18" font-weight="bold" data-siffra="${nr}"`) + '  </g>\n';
}

// =====================================================================================================================
// ---------- strukturformler i bokstavsstil, tätare (ritaTat, som bilder-svg-plugg-organisk.js) ----------
function ritaTat(m, T, tag = '') {
  const FH = r2(T.fs * 0.86), gap = r2(T.fs * 0.38);
  const halv = t => t === 'H' ? [0.37 * FH, 0.35 * FH] : [(t === 'O' ? 0.4 : 0.37) * T.fs, 0.36 * T.fs];
  const kant = (t, ux, uy) => { const [hw, hh] = halv(t); return Math.abs(ux) * (hw + 2.5) + Math.abs(uy) * (hh + 1.8); };
  let s = '';
  for (const b of m.bind) {
    const A = m.atomer[b.a], B = m.atomer[b.b], dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
    const kA = kant(A.t, ux, uy), kB = kant(B.t, ux, uy), farg = b.farg || INK, bredd = b.farg ? 3.2 : 2.2;
    for (let j = 0; j < b.n; j++) { const o = (j - (b.n - 1) / 2) * gap;
      s += linje(A.x + ux * kA + nx * o, A.y + uy * kA + ny * o, B.x - ux * kB + nx * o, B.y - uy * kB + ny * o, farg, bredd, `data-bind="${A.t}-${B.t}" data-n="${b.n}"${b.mark ? ` data-mark="${b.mark}"` : ''} ${tag}`); }
  }
  for (const a of m.atomer) { if (!a) continue; s += txt(a.x, a.y + (a.t === 'H' ? FH : T.fs) * 0.35, a.t, `font-size="${a.t === 'H' ? FH : T.fs}" fill="${atomFarg(a.t)}" ${a.t !== 'H' ? 'font-weight="bold"' : ''} data-atom="${a.t}" ${tag}`); }
  return s;
}
const xUtstr = m => { const xs = m.atomer.filter(Boolean).map(a => a.x); return [Math.min(...xs), Math.max(...xs)]; };
const yUtstr = m => { const ys = m.atomer.filter(Boolean).map(a => a.y); return [Math.min(...ys), Math.max(...ys)]; };
// lägger utsträckningens mitt (x och y) på (cx, cy)
function placera(m, cx, cy) { const [a, b] = xUtstr(m), [c, d] = yUtstr(m), fx = cx - (a + b) / 2, fy = cy - (c + d) / 2; m.atomer.forEach(x => { if (x) { x.x += fx; x.y += fy; } }); return m; }
const kedja = (m, n, dx, y = 0) => { const c = []; for (let i = 0; i < n; i++) { c.push(m.atom('C', i * dx, y)); if (i) m.bond(c[i - 1], c[i]); } return c; };
// valensen per atom: listan över atomer med fel bindningstal, som ”C5” (kolatom med fem bindningar) – tom = korrekt
const valensFel = m => m.atomer.map((a, i) => a && a.t in VALENS && bindTal(m, i) !== VALENS[a.t] ? `${a.t}${bindTal(m, i)}` : null).filter(Boolean).sort();
// kolskelett utan väte: ingen kolatom över fyra bindningar, syret exakt två
const skelettFel = m => m.atomer.map((a, i) => !a ? null : (a.t === 'C' && bindTal(m, i) > 4) || (a.t === 'O' && bindTal(m, i) !== 2) ? `${a.t}${bindTal(m, i)}` : null).filter(Boolean);
const summa = m => { const a = m.atomer.filter(Boolean).map(x => x.t); return ['C', 'H', 'O', 'N'].map(t => [t, a.filter(x => x === t).length]).filter(([, n]) => n).map(([t, n]) => t + n).join(''); };

// en rak alkan med n kolatomer och väteatomerna runt om (ÖO1-F2 E, ÖO1-P1, ÖO2-P9)
function alkan(n, T) { const m = molekyl(), c = kedja(m, n, T.dx); H(m, c[0], -T.dx, 0); c.forEach(x => { H(m, x, 0, -T.dy); H(m, x, 0, T.dy); }); H(m, c[n - 1], T.dx, 0); return m; }
// ---------- radrutorna (som ÖO1-6 och ÖO2-4): fyra rutor under varandra, bokstaven till vänster ----------
const RAD = { BX: 40, BW: 392, BH: 62, Y: i => 1.5 + i * 64.5 };
const MOL = {};   // alla molekyler som data, för kontrollen: MOL[fil][ruta]
function radbild(S, fil, rutor, T, titel, o = {}) {
  let ut = ''; MOL[fil] = {};
  rutor.forEach((r, i) => {
    const y0 = RAD.Y(i), cy = y0 + RAD.BH / 2, mx = o.namnX ? (o.namnX + 58 + RAD.BX + RAD.BW) / 2 : RAD.BX + RAD.BW / 2;
    const m = placera(r.m, mx, cy);
    ut += ram(RAD.BX, y0, RAD.BW, RAD.BH, r.id) + bokstav(20, cy + 6.5, r.id);
    if (r.namn) ut += namn(o.namnX, cy + 5.5, r.namn, 'text-anchor="start"');
    ut += `  <g data-ruta="${r.id}" data-enhet="${r.id}-1">\n` + ritaTat(m, T) + '  </g>\n';
    MOL[fil][r.id] = m;
  });
  S.skriv(fil, W, r2(RAD.Y(rutor.length - 1) + RAD.BH + 1.5), titel, ut);
}

// =====================================================================================================================
// ---------- ÖO1-F2. Vilka strukturformler är möjliga (Öva O1) ----------
// A metan. B eten. C en kolatom med fem streck till H (de fem väteatomerna jämnt runt kolatomen). D H–H–C, där kolatomen har
// tre H till (upp, ner och åt höger) och det mittersta vätet två streck.
const T1 = { dx: 34, dy: 23, fs: 17 };
{
  const T = T1, A = molekyl(), a = A.atom('C', 0, 0); H(A, a, -T.dx, 0); H(A, a, T.dx, 0); H(A, a, 0, -T.dy); H(A, a, 0, T.dy);
  const B = molekyl(), b = kedja(B, 2, T.dx); B.bind[0].n = 2; b.forEach(c => { H(B, c, 0, -T.dy); H(B, c, 0, T.dy); });
  const C = molekyl(), c = C.atom('C', 0, 0);
  for (let k = 0; k < 5; k++) { const v = (-90 + k * 72) * Math.PI / 180; H(C, c, r2(T.dx * 0.95 * Math.cos(v)), r2(T.dy * Math.sin(v))); }
  const D = molekyl(), h1 = D.atom('H', -2 * T.dx, 0), h2 = D.atom('H', -T.dx, 0), d = D.atom('C', 0, 0); D.bond(h1, h2); D.bond(h2, d);
  H(D, d, 0, -T.dy); H(D, d, 0, T.dy); H(D, d, T.dx, 0);
  // E etan (Joachim 2026-12-31, NY FIGURDEL): två kolatomer med enkelbindning och tre väteatomer var
  radbild(S_O1, 'oo1-f2.svg', [{ id: 'A', m: A }, { id: 'B', m: B }, { id: 'C', m: C }, { id: 'D', m: D }, { id: 'E', m: alkan(2, T) }], T,
    'Fem rutor A–E med en strukturformel i varje, ritad med bokstäverna C och H och streck för bindningarna');
}

// ---------- ÖO1-P1. Metan, etan och propan (pluggbok I, 6b) ----------
radbild(S_P1, 'oo1-p1.svg', [{ id: 'A', m: alkan(1, T1) }, { id: 'B', m: alkan(2, T1) }, { id: 'C', m: alkan(3, T1) }], T1,
  'Tre rutor A–C med en strukturformel i varje: en, två och tre kolatomer i rad med väteatomer runt om');

// ---------- ÖO1-P2. Kedja, gren eller ring (pluggbok I, 7) ----------
// Kolskeletten utan väteatomer: A fyra kolatomer i rad; B tre i rad och den fjärde bunden till den mittersta (uppåt);
// C glukosens ring: sex hörn, fem kolatomer och ringens syreatom (uppe till vänster), kolatom 6 utanför, bunden till
// kolatom 5 (till vänster), som sockerRing() i k6-m2 men utan OH-grupperna. Rutorna högre än i radbilderna (80).
// D pentan och E isopentan (Joachim 2026-12-31, NY FIGURDEL): rutorna med kedjor 56 höga, ringens 80.
const P2 = { BH: [56, 56, 80, 56, 56], GAP: 4, R: 32 };
P2.Y = i => 1.5 + P2.BH.slice(0, i).reduce((a, b) => a + b + P2.GAP, 0);
{
  const T = T1, HH = r2(P2.Y(4) + P2.BH[4] + 1.5);
  const A = molekyl(); kedja(A, 4, T.dx);
  const B = molekyl(), b = kedja(B, 3, T.dx); { const g = B.atom('C', T.dx, -30); B.bond(b[1], g); }
  const D = molekyl(); kedja(D, 5, T.dx);
  const E = molekyl(), e = kedja(E, 4, T.dx); { const g = E.atom('C', T.dx, -30); E.bond(e[1], g); }
  // ringen: hörn k på vinkeln 60k (0 = höger, 60 = uppe till höger …, y uppåt negativt); O i hörn 2, C5 i hörn 3, C6 till vänster om C5
  const C = molekyl(), hp = k => [r2(P2.R * Math.cos(k * Math.PI / 3)), r2(-P2.R * Math.sin(k * Math.PI / 3))];
  const ring = [0, 1, 2, 3, 4, 5].map(k => C.atom(k === 2 ? 'O' : 'C', ...hp(k)));
  for (let k = 0; k < 6; k++) C.bond(ring[k], ring[(k + 1) % 6]);
  { const c5 = C.atomer[ring[3]], c6 = C.atom('C', c5.x - T.dx, c5.y); C.bond(ring[3], c6); }
  let ut = ''; MOL['oo1-p2.svg'] = {};
  [['A', A], ['B', B], ['C', C], ['D', D], ['E', E]].forEach(([id, m], i) => {
    const y0 = P2.Y(i), bh = P2.BH[i]; placera(m, RAD.BX + RAD.BW / 2, y0 + bh / 2);
    ut += ram(RAD.BX, y0, RAD.BW, bh, id) + bokstav(20, y0 + bh / 2 + 6.5, id) + `  <g data-ruta="${id}" data-enhet="${id}-1">\n` + ritaTat(m, T) + '  </g>\n';
    MOL['oo1-p2.svg'][id] = m;
  });
  S_P1.skriv('oo1-p2.svg', W, HH, 'Fem rutor A–E med ett kolskelett i varje, utan väteatomer: kolatomer i rad, kolatomer i rad med en kolatom på sidan, en ring med en syreatom och en kolatom utanför, fem kolatomer i rad, och fyra kolatomer i rad med en kolatom på sidan', ut);
}

// ---------- ÖO2-P9. Rätt eller fel ritad (pluggbok I, O2 7) ----------
// A propan. B butan där den andra kolatomen har tre väteatomer (två uppåt i ett V, en nedåt): fem bindningar. C propen,
// dubbelbindningen mellan första och andra kolatomen, och den första kolatomen har tre väteatomer: fem bindningar. D etan.
// dx 40 här, så att V:et i B får plats mellan grannarnas väteatomer.
const T9 = { dx: 40, dy: 23, fs: 17 };
{
  const T = T9;
  const B = molekyl(), b = kedja(B, 4, T.dx); H(B, b[0], -T.dx, 0); H(B, b[3], T.dx, 0);
  b.forEach((c, i) => { if (i === 1) { H(B, c, -11, -T.dy); H(B, c, 11, -T.dy); } else H(B, c, 0, -T.dy); H(B, c, 0, T.dy); });
  const C = molekyl(), c = kedja(C, 3, T.dx); C.bind[0].n = 2;
  H(C, c[0], -T.dx, 0); H(C, c[0], 0, -T.dy); H(C, c[0], 0, T.dy); H(C, c[1], 0, -T.dy); H(C, c[2], 0, -T.dy); H(C, c[2], 0, T.dy); H(C, c[2], T.dx, 0);
  // E etyn H–C≡C–H (Joachim 2026-12-31, NY FIGURDEL)
  const E = molekyl(), e = kedja(E, 2, T.dx); E.bind[0].n = 3; H(E, e[0], -T.dx, 0); H(E, e[1], T.dx, 0);
  radbild(S_P1, 'oo2-p9.svg', [{ id: 'A', m: alkan(3, T) }, { id: 'B', m: B }, { id: 'C', m: C }, { id: 'D', m: alkan(2, T) }, { id: 'E', m: E }], T,
    'Fem rutor A–E med en strukturformel i varje, ritad med bokstäverna C och H och streck för bindningarna');
}

// ---------- ÖO4-P1. Alkoholerna (pluggbok II, O4 6) ----------
// Två gånger två rutor med bokstav och namn överst. OH-grupperna åt höger eller nedåt (O och sedan H, i rad).
// A etanol. B ”glykol” med båda OH-grupperna och ett H på den första kolatomen, tre H på den andra (formeln är möjlig,
// men OH-grupperna sitter fel: en på varje kolatom). C glycerol, en OH-grupp nedåt på varje kolatom. D ”metanol” med
// OH-gruppen bunden via väteatomen: C–H–O–H (vätet har två bindningar).
// E propanol (Joachim 2026-12-31, NY FIGURDEL): OH-gruppen nedåt på den sista kolatomen, som i C; rutan i en tredje rad, i mitten.
const T4 = { dx: 34, dy: 23, fs: 17 }, G4 = { X: [6, 224, 115], Y: [2, 130, 258], CW: 210, CH: 124 };
{
  const T = T4, OHner = (m, c) => { const a = m.atomer[c], o = m.atom('O', a.x, a.y + T.dy); m.bond(c, o); H(m, o, 0, T.dy); };
  const OHhoger = (m, c) => { const a = m.atomer[c], o = m.atom('O', a.x + T.dx, a.y); m.bond(c, o); H(m, o, T.dx, 0); };
  const A = molekyl(), a = kedja(A, 2, T.dx); H(A, a[0], -T.dx, 0); a.forEach(c => { H(A, c, 0, -T.dy); H(A, c, 0, T.dy); }); OHhoger(A, a[1]);
  // B: C2 (vänster) med tre H, C1 (höger) med H uppåt, OH åt höger och OH nedåt
  const B = molekyl(), b = kedja(B, 2, T.dx); H(B, b[0], -T.dx, 0); H(B, b[0], 0, -T.dy); H(B, b[0], 0, T.dy); H(B, b[1], 0, -T.dy); OHhoger(B, b[1]); OHner(B, b[1]);
  const C = molekyl(), c = kedja(C, 3, T.dx); H(C, c[0], -T.dx, 0); H(C, c[2], T.dx, 0); c.forEach(x => { H(C, x, 0, -T.dy); OHner(C, x); });
  const D = molekyl(), d = D.atom('C', 0, 0); H(D, d, -T.dx, 0); H(D, d, 0, -T.dy); H(D, d, 0, T.dy);
  { const hb = D.atom('H', T.dx, 0), o = D.atom('O', 2 * T.dx, 0); D.bond(d, hb); D.bond(hb, o); H(D, o, T.dx, 0); }
  const E = molekyl(), e = kedja(E, 3, T.dx); H(E, e[0], -T.dx, 0); H(E, e[2], T.dx, 0); e.forEach((x, i) => { H(E, x, 0, -T.dy); if (i < 2) H(E, x, 0, T.dy); }); OHner(E, e[2]);
  // B ritas spegelvänd i x (C1 till vänster), så att den första kolatomen står först, som i beskrivningen
  B.atomer.forEach(x => { x.x = -x.x; });
  let ut = ''; MOL['oo4-p1.svg'] = {};
  [['A', 'etanol', A], ['B', 'glykol', B], ['C', 'glycerol', C], ['D', 'metanol', D], ['E', 'propanol', E]].forEach(([id, nm, m], i) => {
    const x0 = i === 4 ? G4.X[2] : G4.X[i % 2], y0 = G4.Y[Math.floor(i / 2)];
    placera(m, x0 + G4.CW / 2, y0 + 36 + (G4.CH - 36) / 2);
    ut += ram(x0, y0, G4.CW, G4.CH, id) + bokstav(x0 + 16, y0 + 24, id) + namn(x0 + 32, y0 + 23.5, nm, 'text-anchor="start"');
    ut += `  <g data-ruta="${id}" data-enhet="${id}-1">\n` + ritaTat(m, T) + '  </g>\n';
    MOL['oo4-p1.svg'][id] = m;
  });
  S_P2.skriv('oo4-p1.svg', W, r2(G4.Y[2] + G4.CH + 2), 'Fem rutor A–E med en alkohol i varje: etanol, glykol, glycerol, metanol och propanol, ritade med bokstäverna C, H och O och streck för bindningarna', ut);
}

// ---------- ÖO5-P5. Syrorna (pluggbok II, O5 6) ----------
// Radrutor med bokstav och namn till vänster. Karboxylkolet med =O uppåt och OH åt höger. A myrsyra H–COOH. B ättiksyra
// där det andra kolet har enkelstreck till båda syreatomerna (kolet tre bindningar, det övre syret en). C ättiksyra.
// D ”smörsyra” med fem kolatomer: fyra med väte och karboxylgruppen sist (formeln är möjlig, men smörsyra har fyra).
const T5 = { dx: 32, dy: 21, fs: 17 };
{
  const T = T5, karboxyl = (m, c, dubbel = true) => { const a = m.atomer[c], od = m.atom('O', a.x, a.y - T.dy), o = m.atom('O', a.x + T.dx, a.y); m.bond(c, od, dubbel ? 2 : 1); m.bond(c, o); H(m, o, T.dx, 0); };
  const syra = (n, dubbel = true) => { const m = molekyl(), c = kedja(m, n, T.dx); H(m, c[0], -T.dx, 0); for (let i = 0; i < n - 1; i++) { H(m, c[i], 0, -T.dy); H(m, c[i], 0, T.dy); } karboxyl(m, c[n - 1], dubbel); return m; };
  radbild(S_P2, 'oo5-p5.svg', [{ id: 'A', namn: 'myrsyra', m: syra(1) }, { id: 'B', namn: 'ättiksyra', m: syra(2, false) }, { id: 'C', namn: 'ättiksyra', m: syra(2) }, { id: 'D', namn: 'smörsyra', m: syra(5) }, { id: 'E', namn: 'propionsyra', m: syra(3) }], T,
    'Fem rutor A–E med en organisk syra i varje: myrsyra, ättiksyra, ättiksyra, smörsyra och propionsyra, ritade med bokstäverna C, H och O och streck för bindningarna', { namnX: 52 });
}

// =====================================================================================================================
// ---------- ÖO3-F3. Fraktioneringstornet (Öva O3) ----------
// Som k3-f2: tornet med rundade hörn, hyllor mellan nivåerna, uttagspilar åt höger, ugnen under med en röd pil upp i
// tornet och råoljan in från vänster. Fem nivåer märkta 1 (högst upp) till 5 (längst ner); inga fraktionsnamn.
const F3 = { TX: 160, TW: 110, TT: 8, TB: 192, N: 5 };
{
  const o = F3, HH = 252, DYN = (o.TB - o.TT - 52) / (o.N - 1);
  let ut = `  <rect x="${o.TX}" y="${o.TT}" width="${o.TW}" height="${o.TB - o.TT}" rx="30" fill="${VATE}" stroke="${INK}" stroke-width="2" data-del="torn"/>\n`;
  ut += rekt(o.TX + 14, o.TB + 14, o.TW - 28, 34, GUL, `rx="6" stroke="${INK}" stroke-width="1.5" data-del="ugn"`) + txt(o.TX + o.TW / 2, o.TB + 36.5, 'ugn', 'font-size="15" font-weight="bold" data-etikett="ugn"');
  ut += pil(o.TX + o.TW / 2, o.TB + 14, o.TX + o.TW / 2, o.TB - 6, SYRE, 2.5, 'data-del="uppvarmd"');
  ut += pil(76, o.TB + 31, o.TX + 12, o.TB + 31, INK, 2.2, 'data-del="in"') + txt(70, o.TB + 36, 'råolja', 'font-size="15" font-weight="bold" text-anchor="end" data-etikett="raolja"');
  F3.niva = [];
  for (let i = 0; i < o.N; i++) {
    const y = o.TT + 26 + i * DYN;
    if (i < o.N - 1) ut += linje(o.TX + 10, y + DYN / 2, o.TX + o.TW - 10, y + DYN / 2, INK, 1.2, 'data-del="hylla"');
    ut += pil(o.TX + o.TW, y, o.TX + o.TW + 40, y, INK, 2, `data-uttag="${i + 1}"`) + txt(o.TX + o.TW + 56, y + 6.5, String(i + 1), `font-size="18" font-weight="bold" data-niva="${i + 1}"`);
    F3.niva.push(y);
  }
  S_O3.skriv('oo3-f3.svg', W, HH, 'Ett fraktioneringstorn i genomskärning med fem nivåer, märkta 1 högst upp till 5 längst ner. Råolja leds in i en ugn under tornet och värms, och leds sedan in längst ner i tornet', ut);
}

// ---------- ÖO5-F5. Tensidjonen (Öva O5) ----------
// Som tensid() i bilder-svg-syror-estrar.js, förstorad: runt huvud i signaturfärg med ett minus, sicksackad svans i
// textfärgen åt vänster. A ovanför huvudet, B ovanför en klammer över svansen.
const F5 = { HX: 352, HY: 78, RH: 24, X0: 40, N: 18, AMP: 9 };
{
  const o = F5, HH = 120, p0 = o.HX - o.RH, L = p0 - o.X0;
  let d = `M${p0} ${o.HY}`;
  for (let k = 1; k <= o.N; k++) d += `L${r2(p0 - k * L / o.N)} ${k === o.N ? o.HY : o.HY + (k % 2 ? -o.AMP : o.AMP)}`;
  let ut = `  <g data-tensid="1">\n  <path d="${d}" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" data-svans="${o.N}"/>\n` +
    cirkel(o.HX, o.HY, o.RH, SIGN, INK, 1.6, 'data-huvudet="1"') + txt(o.HX, o.HY + 9, '−', `font-size="30" font-weight="bold" fill="${VATE}" data-laddning="-"`) + '  </g>\n';
  const ky = o.HY - o.AMP - 14;
  ut += `  <path d="M${o.X0} ${ky + 6}V${ky}H${p0 - 6}V${ky + 6}" fill="none" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round" data-del="klammer"/>\n`;
  ut += bokstav((o.X0 + p0) / 2, ky - 8, 'B') + bokstav(o.HX, o.HY - o.RH - 12, 'A');
  S_O5.skriv('oo5-f5.svg', W, HH, 'En tensidjon: ett runt, negativt laddat huvud märkt A, och en lång sicksackad svans av kol och väte märkt B', ut);
}

// =====================================================================================================================
// ---------- ÖO6-P12. Sockerarterna (pluggbok II, O6 7) ----------
// Förenklade ringar utan OH-grupper: sexhörning (som sockerRing, ringens O uppe till höger), femhörning (som fruktosRing,
// O uppe till höger), två sexringar bundna med ett syre, och kedjor av fyra ringar med syre emellan (som k6-m4) och en
// ledig bindning med ”…” i varje ände. I D vänder alla ringar åt samma håll (O uppe), i E är varannan ring vänd (O nere).
const P12 = { R: 22, FS: 15, STEG: 86 };
function ring6(cx, cy, flip, tag) {
  const R = P12.R, f = flip ? -1 : 1, V = [0, 1, 2, 3, 4, 5].map(k => [cx + R * Math.cos(k * Math.PI / 3), cy - f * R * Math.sin(k * Math.PI / 3)]);
  return { V, O: V[1], svg: `  <path d="M${V.map(p => `${r2(p[0])} ${r2(p[1])}`).join(' L')} Z" fill="none" stroke="${INK}" stroke-width="2" stroke-linejoin="round" data-ringform="6" data-ring-o="${flip ? 'ner' : 'upp'}" ${tag}/>\n` + ringO(V[1], tag) };
}
function ring5(cx, cy, tag) {
  const R = P12.R, V = [0, 1, 2, 3, 4].map(k => { const v = Math.PI / 2 - k * 2 * Math.PI / 5 + Math.PI / 5; return [cx + R * Math.cos(v), cy - R * Math.sin(v)]; });
  return { V, O: V[0], svg: `  <path d="M${V.map(p => `${r2(p[0])} ${r2(p[1])}`).join(' L')} Z" fill="none" stroke="${INK}" stroke-width="2" stroke-linejoin="round" data-ringform="5" data-ring-o="upp" ${tag}/>\n` + ringO(V[0], tag) };
}
const ringO = (p, tag) => cirkel(p[0], p[1], 10, VATE, 'none', 0) + txt(p[0], p[1] + 5.3, 'O', `font-size="${P12.FS}" font-weight="bold" fill="${SYRE}" data-atom="O" data-i-ring="1" ${tag}`);
// en brygga C1–O–C4 mellan två ringars hörn (vänster ringens hörn 0, höger ringens hörn 3)
const brygga = (a, b, tag) => { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
  return linje(a[0] + 3, a[1], mx - 9, my, INK, 2, `data-bind="C-O" ${tag}`) + linje(mx + 9, my, b[0] - 3, b[1], INK, 2, `data-bind="O-C" ${tag}`) + txt(mx, my + 5.3, 'O', `font-size="${P12.FS}" font-weight="bold" fill="${SYRE}" data-atom="O" data-brygga="1" ${tag}`); };
function ringkedja(x0, cy, n, flipVar, tag) {
  let s = ''; const r = [];
  for (let i = 0; i < n; i++) { const g = ring6(x0 + i * P12.STEG, cy, flipVar && i % 2 === 1, `${tag} data-enhet-ring="${i + 1}"`); r.push(g); s += g.svg; if (i) s += brygga(r[i - 1].V[0], g.V[3], tag); }
  const a = r[0].V[3], b = r[n - 1].V[0];
  s += linje(a[0] - 3, a[1], a[0] - 20, a[1], INK, 2, `data-bind="ledig" ${tag}`) + txt(a[0] - 22, a[1] + 6, '…', `font-size="20" text-anchor="end" data-del="fortsatter" ${tag}`);
  s += linje(b[0] + 3, b[1], b[0] + 20, b[1], INK, 2, `data-bind="ledig" ${tag}`) + txt(b[0] + 22, b[1] + 6, '…', `font-size="20" text-anchor="start" data-del="fortsatter" ${tag}`);
  return { s, r };
}
{
  const HH = 258, BOX = { A: [6, 2, 104, 84], B: [116, 2, 104, 84], C: [226, 2, 208, 84], D: [6, 92, 428, 80], E: [6, 178, 428, 80] };
  let ut = ''; P12.data = {};
  for (const [id, [x, y, w, h]] of Object.entries(BOX)) ut += ram(x, y, w, h, id) + bokstav(x + 15, y + 23, id);
  const cyA = BOX.A[1] + 48;
  { const g = ring6(BOX.A[0] + 60, cyA, false, 'data-ruta="A"'); ut += g.svg; P12.data.A = { ringar: [6], bryggor: 0 }; }
  { const g = ring5(BOX.B[0] + 60, cyA + 2, 'data-ruta="B"'); ut += g.svg; P12.data.B = { ringar: [5], bryggor: 0 }; }
  { const g1 = ring6(BOX.C[0] + 66, cyA, false, 'data-ruta="C" data-enhet-ring="1"'), g2 = ring6(BOX.C[0] + 66 + P12.STEG, cyA, false, 'data-ruta="C" data-enhet-ring="2"');
    ut += g1.svg + g2.svg + brygga(g1.V[0], g2.V[3], 'data-ruta="C"'); P12.data.C = { ringar: [6, 6], bryggor: 1 }; }
  const x0 = BOX.D[0] + 214 - 1.5 * P12.STEG;
  { const k = ringkedja(x0, BOX.D[1] + 46, 4, false, 'data-ruta="D"'); ut += k.s; }
  { const k = ringkedja(x0, BOX.E[1] + 44, 4, true, 'data-ruta="E"'); ut += k.s; }
  S_P2.skriv('oo6-p12.svg', W, HH, 'Fem rutor A–E med förenklade formler: en sexring, en femring, två sexringar bundna med en syreatom, en kedja av ringar som alla vänder åt samma håll och en kedja av ringar där varannan ring är vänd', ut);
}

// ---------- ÖO6-P15. Fettmolekylen med pilarna 1–3 (pluggbok II, O6 10) ----------
// Som ÖO2-5 med bokens mått (DX 46, DY 34), men utan gröna bindningar, ringar och etiketter. Fettsyrorna med 18 kolatomer
// (karboxylkolet och en sicksackad kedja med 17 led): den översta bara enkelbindningar, den mittersta en dubbelbindning
// (mellan kolatom 9 och 10), den nedersta tre (9–10, 12–13, 15–16), dubbelbindningen som ett andra streck under ledet.
// Pil 1 åt höger mot glycerolens kolkedja, pil 2 uppåt mot den nedersta esterbindningen, pil 3 uppåt mot den nedersta fettsyran.
const P15 = { GX: 96, GY0: 48, GDY: 66, KS: 12.5, LED: 17, DUBBEL: [[], [8], [8, 11, 14]] };
{
  const o = P15, HH = 260;
  const g = molekyl(), cs = [];
  for (let i = 0; i < 3; i++) { cs.push(g.atom('C', o.GX, o.GY0 + i * o.GDY)); if (i) g.bond(cs[i - 1], cs[i]); }
  H(g, cs[0], -DX, 0); H(g, cs[0], 0, -DY); H(g, cs[1], -DX, 0); H(g, cs[2], -DX, 0); H(g, cs[2], 0, DY);
  const os = cs.map(c => { const oo = g.atom('O', o.GX + DX, g.atomer[c].y); g.bond(c, oo); return oo; });
  // karboxylkolen med =O hör till samma molekyl (för valensen); kedjans första led binder karboxylkolet (räknas som en bindning)
  const ck = os.map(oi => { const a = g.atomer[oi], c = g.atom('C', a.x + DX, a.y); g.bond(oi, c, 1, { mark: 'esterbindning' }); const od = g.atom('O', a.x + DX, a.y - DY); g.bond(c, od, 2); return c; });
  P15.fett = g; P15.ck = ck; P15.kedjor = [];
  let ut = rita(g, { tag: 'data-molekyl="fett"' });
  ck.forEach((c, i) => {
    const a = g.atomer[c], cx = a.x, cy = a.y, pts = [[cx + 14, cy]];
    for (let k = 1; k <= o.LED; k++) pts.push([cx + 14 + k * o.KS, k % 2 ? cy - 8 : cy]);
    ut += `  <path d="M${pts.map(p => `${r2(p[0])} ${r2(p[1])}`).join('L')}" fill="none" stroke="${KOL}" stroke-width="2.4" stroke-linejoin="round" data-kedja="${i + 1}" data-kol="${o.LED + 1}" data-dubbel="${o.DUBBEL[i].length}"/>\n`;
    for (const k of o.DUBBEL[i]) { const p = pts[k], q = pts[k + 1], L = Math.hypot(q[0] - p[0], q[1] - p[1]), ux = (q[0] - p[0]) / L, uy = (q[1] - p[1]) / L, nx = -uy, ny = ux, s = ny > 0 ? 4.6 : -4.6;
      ut += linje(p[0] + ux * 3 + nx * s, p[1] + uy * 3 + ny * s, q[0] - ux * 3 + nx * s, q[1] - uy * 3 + ny * s, KOL, 2.2, `data-dubbelstreck="${k}" data-kedja="${i + 1}"`); }
    P15.kedjor.push(pts);
  });
  const y2 = o.GY0 + o.GDY, y3 = o.GY0 + 2 * o.GDY, eb = (o.GX + DX + o.GX + 2 * DX) / 2;
  ut += nrPil(1, 16, (y2 + y3) / 2 + 6.5, 28, (y2 + y3) / 2, o.GX - 10, (y2 + y3) / 2);
  ut += nrPil(2, eb, 254, eb, 236, eb, y3 + 9);
  ut += nrPil(3, 330, 254, 330, 236, 330, y3 + 8);
  P15.mal = { 1: [o.GX, (y2 + y3) / 2], 2: [eb, y3], 3: [330, y3 - 4] };
  S_P2.skriv('oo6-p15.svg', W, HH, 'En fettmolekyl: till vänster glycerol med tre kolatomer, till höger tre fettsyror. Den översta har bara enkelbindningar, den mittersta en dubbelbindning och den nedersta tre. Pil 1 pekar på glycerolen, pil 2 på en bindning mellan glycerolen och en fettsyra, pil 3 på en fettsyrekedja', ut);
}

// ---------- ÖO6-P17. Glycin och peptidbindningen (pluggbok II, O6 12) ----------
// Glycin H₂N–CH₂–COOH som aminosyran i k6-m8 (aminogruppen till vänster, =O uppåt, OH åt höger), men sidokedjan är glycinets
// väteatom (uppåt på mittkolet). Pil 1 mot aminogruppen, pil 2 mot karboxylgruppen, pil 3 mot sidokedjan. Under: två glycin
// ihop, H₂N–CH₂–CO–NH–CH₂–COOH, peptidbindningen C–N grön och tjock (som k6-m7), pil 4 mot den.
const T17 = { dx: 38, dy: 26, fs: 17 }, P17 = {};
{
  const T = T17, HH = 260;
  const glycin = (m, x0, y, slut) => { const n = m.atom('N', x0, y); H(m, n, -0.75 * T.dx, -0.7 * T.dy); H(m, n, -0.75 * T.dx, 0.7 * T.dy);
    const ca = m.atom('C', x0 + T.dx, y); m.bond(n, ca); const hs = H(m, ca, 0, -T.dy); H(m, ca, 0, T.dy);
    const c = m.atom('C', x0 + 2 * T.dx, y); m.bond(ca, c); const od = m.atom('O', x0 + 2 * T.dx, y - T.dy); m.bond(c, od, 2);
    let o = null; if (slut) { o = m.atom('O', x0 + 3 * T.dx, y); m.bond(c, o); H(m, o, T.dx, 0); }
    return { n, ca, c, od, o, hs }; };
  const G = molekyl(), g = glycin(G, 0, 0, true); placera(G, W / 2 - 6, 70);
  // dipeptiden: första glycinet utan OH, kvävet i det andra med ett väte (nedåt) i stället för två
  const P = molekyl(), g1 = glycin(P, 0, 0, false);
  const n2 = P.atom('N', 3 * T.dx, 0); P.bond(g1.c, n2, 1, { farg: SIGN, mark: 'peptidbindning' }); H(P, n2, 0, T.dy);
  const ca2 = P.atom('C', 4 * T.dx, 0); P.bond(n2, ca2); H(P, ca2, 0, -T.dy); H(P, ca2, 0, T.dy);
  const c2 = P.atom('C', 5 * T.dx, 0); P.bond(ca2, c2); const od2 = P.atom('O', 5 * T.dx, -T.dy); P.bond(c2, od2, 2); const o2 = P.atom('O', 6 * T.dx, 0); P.bond(c2, o2); H(P, o2, T.dx, 0);
  placera(P, W / 2, 196);
  let ut = `  <g data-molekyl="glycin" data-enhet="glycin">\n` + ritaTat(G, T) + '  </g>\n' + `  <g data-molekyl="dipeptid" data-enhet="dipeptid">\n` + ritaTat(P, T) + '  </g>\n';
  const A = i => G.atomer[i], N = A(g.n), HS = A(g.hs), C = A(g.c), O = A(g.o);
  ut += nrPil(1, N.x - 66, N.y + 6.5, N.x - 54, N.y, N.x - 13, N.y);
  ut += nrPil(3, HS.x - 52, HS.y - 14, HS.x - 40, HS.y - 12, HS.x - 10, HS.y - 2);
  ut += nrPil(2, C.x, C.y + 64, C.x, C.y + 46, C.x, C.y + 13); // rakt upp mot karboxylgruppens kolatom, inte mot OH (Joachim 2026-12-31)
  const pa = P.atomer[g1.c], pb = P.atomer[n2], mx = (pa.x + pb.x) / 2;
  ut += nrPil(4, mx - 30, 252, mx - 22, 238, mx - 2, pa.y + 8);
  P17.G = G; P17.P = P; P17.mal = { 1: [N.x, N.y], 2: [C.x, C.y], 3: [HS.x, HS.y], 4: [mx, pa.y] };
  S_P2.skriv('oo6-p17.svg', W, HH, 'Överst strukturformeln för glycin med pilarna 1–3: pil 1 mot kväveatomen med sina två väteatomer, pil 2 underifrån mot kolatomen i karboxylgruppen (kolatomen med dubbelbindningen till syre och OH-gruppen), pil 3 mot väteatomen på mittkolet. Under den två glycin som sitter ihop, och den gröna bindningen mellan dem märkt 4', ut);
}

// =====================================================================================================================
// ---------- Kontroll: räknat ur data och ur de skrivna filerna (som bilder-svg-plugg-organisk.js) ----------
const kontroll = [];
const kolla = (namn_, ok, info) => kontroll.push({ namn: namn_, ok: !!ok, info });
// de avsedda felen: { fil: { ruta: [atomer med fel bindningstal] } } – allt annat ska vara korrekt
const FEL = {
  'oo1-f2.svg': { A: [], B: [], C: ['C5'], D: ['H2'], E: [] },
  'oo1-p1.svg': { A: [], B: [], C: [] },
  'oo2-p9.svg': { A: [], B: ['C5'], C: ['C5'], D: [], E: [] },
  'oo4-p1.svg': { A: [], B: [], C: [], D: ['H2'], E: [] },
  'oo5-p5.svg': { A: [], B: ['C3', 'O1'], C: [], D: [], E: [] },
};
const SUMMA = {
  'oo1-f2.svg': { A: 'C1H4', B: 'C2H4', C: 'C1H5', D: 'C1H5', E: 'C2H6' },
  'oo1-p1.svg': { A: 'C1H4', B: 'C2H6', C: 'C3H8' },
  'oo2-p9.svg': { A: 'C3H8', B: 'C4H11', C: 'C3H7', D: 'C2H6', E: 'C2H2' },
  'oo4-p1.svg': { A: 'C2H6O1', B: 'C2H6O2', C: 'C3H8O3', D: 'C1H5O1', E: 'C3H8O1' },
  'oo5-p5.svg': { A: 'C1H2O2', B: 'C2H4O2', C: 'C2H4O2', D: 'C5H10O2', E: 'C3H6O2' },
};
for (const [fil, rutor] of Object.entries(FEL)) for (const [id, fel] of Object.entries(rutor)) {
  const m = MOL[fil][id], v = valensFel(m), s = summa(m);
  kolla(`${fil.replace('.svg', '')} ${id} bindningarna`, v.join(',') === fel.join(',') && s === SUMMA[fil][id], `${s}; ${v.length ? `avsett fel: ${v.join(', ')} (atomslag och bindningstal)` : 'alla atomer rätt bindningstal'}`);
}
// de avsedda felen sitter där beskrivningen säger
{ const m = MOL['oo4-p1.svg'].B, c1 = m.atomer.findIndex((a, i) => a.t === 'C' && m.bind.filter(b => (b.a === i || b.b === i)).filter(b => m.atomer[b.a === i ? b.b : b.a].t === 'O').length === 2);
  kolla('oo4-p1 B båda OH på samma kolatom', c1 >= 0, 'en kolatom binder båda syreatomerna, den andra tre väteatomer'); }
{ const m = MOL['oo4-p1.svg'].C, ok = m.atomer.every((a, i) => a.t !== 'C' || m.bind.filter(b => (b.a === i || b.b === i) && m.atomer[b.a === i ? b.b : b.a].t === 'O').length === 1);
  kolla('oo4-p1 C en OH-grupp per kolatom', ok, 'glycerol: tre kolatomer med en OH-grupp var'); }
{ const m = MOL['oo4-p1.svg'].D, h = m.atomer.findIndex((a, i) => a.t === 'H' && bindTal(m, i) === 2), gr = m.bind.filter(b => b.a === h || b.b === h).map(b => m.atomer[b.a === h ? b.b : b.a].t).sort().join('');
  kolla('oo4-p1 D OH via väteatomen', gr === 'CO', `vätet med två bindningar binder ${gr}`); }
{ const m = MOL['oo2-p9.svg'].E, t = m.bind.filter(b => b.n === 3).length; kolla('oo2-p9 E etyn', t === 1 && m.bind.length === 3, 'en trippelbindning mellan kolatomerna, ett väte på var'); }
{ const m = MOL['oo4-p1.svg'].E, c = m.atomer.map((a, i) => a.t === 'C' ? i : -1).filter(i => i >= 0), o = c.map(i => m.bind.filter(b => (b.a === i || b.b === i) && m.atomer[b.a === i ? b.b : b.a].t === 'O').length);
  kolla('oo4-p1 E propanol, OH på den sista', c.length === 3 && o.join(',') === '0,0,1', `OH-grupper per kolatom: ${o.join(', ')}`); }
{ const m = MOL['oo5-p5.svg'].B, dbl = m.bind.filter(b => b.n === 2).length; kolla('oo5-p5 B utan dubbelbindning', dbl === 0, 'inga dubbelbindningar i B'); }
{ const m = MOL['oo5-p5.svg'].D, c = m.atomer.filter(a => a.t === 'C').length; kolla('oo5-p5 D fem kolatomer', c === 5 && m.bind.filter(b => b.n === 2).length === 1, `${c} kolatomer, en C=O`); }
{ const m = MOL['oo2-p9.svg'].C, i = m.bind.find(b => b.n === 2), c0 = [i.a, i.b].find(k => m.bind.filter(b => (b.a === k || b.b === k) && m.atomer[b.a === k ? b.b : b.a].t === 'H').length === 3);
  kolla('oo2-p9 C väte för mycket vid dubbelbindningen', c0 !== undefined && bindTal(m, c0) === 5, 'den första kolatomen: dubbelbindning och tre väteatomer'); }
// kolskeletten
{ const M = MOL['oo1-p2.svg'], fel = Object.values(M).flatMap(skelettFel), gren = M.B.atomer.findIndex((a, i) => bindTal(M.B, i) === 3);
  const ring = M.C.bind.length - (M.C.atomer.length - 1) === 1, o = M.C.atomer.filter(a => a.t === 'O').length, c = M.C.atomer.filter(a => a.t === 'C').length;
  const gE = M.E.atomer.findIndex((a, i) => bindTal(M.E, i) === 3);
  kolla('oo1-p2 D pentan och E isopentan', summa(M.D) === 'C5' && M.D.atomer.every((_, i) => bindTal(M.D, i) <= 2) && summa(M.E) === 'C5' && gE >= 0 && M.E.bind.length === 4,
    'D fem kolatomer i rad, E fyra i rad och en på sidan (en kolatom med tre grannar)');
  kolla('oo1-p2 kolskeletten', !fel.length && summa(M.A) === 'C4' && M.A.atomer.every((_, i) => bindTal(M.A, i) <= 2) && summa(M.B) === 'C4' && gren >= 0 && ring && c === 6 && o === 1,
    'A fyra kolatomer i rad, B en kolatom med tre grannar, C en ring (sex hörn, en av dem syre) och en kolatom utanför; ingen kolatom över fyra bindningar'); }
// fettmolekylen: valens med kedjorna räknade (första ledet en bindning till karboxylkolet), kedjornas dubbelbindningar
{ const g = P15.fett; P15.ck.forEach(c => { g.bind.push({ a: c, b: -1, n: 1 }); });
  const v = g.atomer.map((a, i) => a.t in VALENS && bindTal(g, i) !== VALENS[a.t] ? `${a.t}${bindTal(g, i)}` : null).filter(Boolean);
  g.bind.splice(-3);
  kolla('oo6-p15 glycerol och esterbindningarna', !v.length && summa(g) === 'C6H5O6', `glycerol C3H5 + tre O–C(=O); alla atomer rätt bindningstal (kedjans första led räknat)`);
  const d = P15.DUBBEL, inteGrannar = d.every(l => l.every((k, j) => !j || k - l[j - 1] >= 2)), inom = d.every(l => l.every(k => k >= 1 && k < P15.LED));
  kolla('oo6-p15 fettsyrorna', inteGrannar && inom && d.map(l => l.length).join(',') === '0,1,3', `18 kolatomer var; dubbelbindningar ${d.map(l => l.length).join(', ')} (överst, mitten, nederst), aldrig två i rad, ingen på karboxylkolet: varje kolatom i kedjan högst fyra bindningar`); }
// glycinet och dipeptiden
{ const G = P17.G, P = P17.P;
  kolla('oo6-p17 glycin', !valensFel(G).length && summa(G) === 'C2H5O2N1', `${summa(G)} (H₂N–CH₂–COOH), alla atomer rätt bindningstal`);
  kolla('oo6-p17 dipeptiden', !valensFel(P).length && summa(P) === 'C4H8O3N2' && P.bind.filter(b => b.mark === 'peptidbindning').length === 1, `${summa(P)} (två glycin minus en vattenmolekyl), en peptidbindning C–N, alla atomer rätt bindningstal`); }

// ---------- ur filerna: mått, text, palett, inom viewBox, krockar ----------
const FILER = [[S_O1, 'oo1-f2.svg'], [S_O3, 'oo3-f3.svg'], [S_O5, 'oo5-f5.svg'], [S_P1, 'oo1-p1.svg'], [S_P1, 'oo1-p2.svg'], [S_P1, 'oo2-p9.svg'], [S_P2, 'oo4-p1.svg'], [S_P2, 'oo5-p5.svg'], [S_P2, 'oo6-p12.svg'], [S_P2, 'oo6-p15.svg'], [S_P2, 'oo6-p17.svg']];
const TILLATNA = new Set([INK, SIGN, KOL, SYRE, KVAVE, VATE, VATSKA, GRA, GUL, 'none'].map(s => s.toLowerCase()));
const attrs = a => Object.fromEntries([...a.matchAll(/([\w-]+)="([^"]*)"/g)].map(m => [m[1], m[2]]));
function element(s) {
  const ut = [], stack = [{}];
  for (const m of s.matchAll(/<(\/?)(\w+)([^>]*?)(\/?)>([^<]*)/g)) {
    const [, sl, tag, at, sj] = m;
    if (tag === 'g') { if (sl) stack.pop(); else { const A = attrs(at); if (/transform=/.test(at)) throw new Error('transform används inte'); stack.push(Object.assign({}, stack[stack.length - 1], A)); if (sj) stack.pop(); } continue; }
    if (sl || ['svg', 'title', 'tspan'].includes(tag)) continue;
    const A = attrs(at), arv = stack[stack.length - 1];
    ut.push({ tag, A, arv, text: tag === 'text' ? m[0].replace(/<[^>]+>/g, '').replace(/\n.*/s, '') : null });
  }
  return ut;
}
function grans(e) {
  const A = e.A, n = v => +v;
  if (e.tag === 'circle') return [n(A.cx) - n(A.r), n(A.cy) - n(A.r), n(A.cx) + n(A.r), n(A.cy) + n(A.r)];
  if (e.tag === 'ellipse') return [n(A.cx) - n(A.rx), n(A.cy) - n(A.ry), n(A.cx) + n(A.rx), n(A.cy) + n(A.ry)];
  if (e.tag === 'rect') return [n(A.x), n(A.y), n(A.x) + n(A.width), n(A.y) + n(A.height)];
  if (e.tag === 'line') return [Math.min(n(A.x1), n(A.x2)), Math.min(n(A.y1), n(A.y2)), Math.max(n(A.x1), n(A.x2)), Math.max(n(A.y1), n(A.y2))];
  if (e.tag === 'polygon') { const t = A.points.split(/[ ,]+/).map(Number), xs = t.filter((_, i) => i % 2 === 0), ys = t.filter((_, i) => i % 2); return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; }
  if (e.tag === 'path') { const t = (A.d.match(/-?\d*\.?\d+/g) || []).map(Number), xs = [], ys = [];
    let x = 0, y = 0; for (const [, c, arg] of A.d.matchAll(/([A-Za-z])([^A-Za-z]*)/g)) { const v = (arg.match(/-?\d*\.?\d+/g) || []).map(Number); if (c === 'Z') continue;
      if (c === 'H') { x = v[v.length - 1]; } else if (c === 'V') { y = v[v.length - 1]; } else { x = v[v.length - 2]; y = v[v.length - 1]; } xs.push(x); ys.push(y); }
    return t.length ? [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)] : null; }
  if (e.tag === 'text') { const fs = n(A['font-size'] || 16), bred = e.text.length * fs * (A['font-weight'] === 'bold' ? 0.62 : 0.56);
    const x = n(A.x), ank = A['text-anchor'] || 'middle', x1 = ank === 'middle' ? x - bred / 2 : ank === 'end' ? x - bred : x; return [x1, n(A.y) - fs * 0.72, x1 + bred, n(A.y) + fs * 0.22]; }
  return null;
}
const skar = (a, b, m = 0) => a[0] < b[2] + m && b[0] < a[2] + m && a[1] < b[3] + m && b[1] < a[3] + m;
// avståndet från punkten p till sträckan a–b
const avst = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy))); return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy); };
const ALLA = {};
for (const [S, f] of FILER) {
  const s = S.las(f), nm = f.replace('.svg', ''), vb = s.match(/viewBox="0 0 ([\d.]+) ([\d.]+)" width="([\d.]+)" height="([\d.]+)"/);
  const els = element(s); ALLA[nm] = { s, els };
  kolla(`${nm} mått`, vb && +vb[1] === W && +vb[2] <= (HOJD_FEM[nm] || MAXHOJD), vb ? `${vb[1]} × ${vb[2]}` : 'viewBox saknas');
  kolla(`${nm} titel`, /<title id="t">[^<]{10,}<\/title>/.test(s), (s.match(/<title id="t">([^<]*)</) || [])[1]);
  const tal = [...s.matchAll(/font-size="([^"]+)"/g)].map(m => +m[1]);
  kolla(`${nm} minsta text`, tal.every(v => !isNaN(v)) && Math.min(...tal) >= MINTEXT, `${Math.min(...tal)} enheter`);
  const farger = [...s.matchAll(/(?:fill|stroke)="([^"]+)"/g)].map(m => m[1].toLowerCase()), utanfor = [...new Set(farger.filter(c => !TILLATNA.has(c)))];
  kolla(`${nm} palett`, !utanfor.length, utanfor.length ? `utanför: ${utanfor.join(', ')}` : `${new Set(farger).size} färger, alla i lib-svg-bokstav.js`);
  kolla(`${nm} platt och transparent`, !/<(linearGradient|radialGradient|filter|pattern|animate\w*)\b|opacity=/.test(s), 'inga gradienter, filter, animationer eller genomskinlighet');
  const Hh = +vb[2], ute = els.map(e => [e, grans(e)]).filter(([, g]) => g && (g[0] < 0 || g[1] < 0 || g[2] > W || g[3] > Hh));
  kolla(`${nm} inom viewBox`, !ute.length, ute.length ? ute.slice(0, 3).map(([e, g]) => `${e.tag} ${e.text || ''} ${g.map(r2).join(',')}`).join('; ') : `alla ${els.length} element inom 0–${W} × 0–${Hh} (text uppskattad)`);
  // all text (också atombokstäverna) fri från varandra
  const T_ = els.filter(e => e.tag === 'text').map(e => [e, grans(e)]);
  const krock = []; for (let i = 0; i < T_.length; i++) for (let j = i + 1; j < T_.length; j++) if (skar(T_[i][1], T_[j][1], -1)) krock.push(`${T_[i][0].text}/${T_[j][0].text}`);
  kolla(`${nm} texterna fria`, !krock.length, krock.length ? krock.slice(0, 5).join('; ') : `${T_.length} texter, ingen krock`);
  // pilarna går inte genom någon bokstav utom vid spetsen (minst 9 enheter från varje bokstavs mitt)
  const pilar = els.filter(e => e.tag === 'line' && e.arv['data-pil']);
  if (pilar.length) { const fel = [];
    for (const p of pilar) { const a = [+p.A.x1, +p.A.y1], b = [+p.A.x2, +p.A.y2];
      for (const [t, g] of T_) { if (t.arv['data-pil'] === p.arv['data-pil']) continue; const c = [(g[0] + g[2]) / 2, (g[1] + g[3]) / 2]; if (avst(c, a, b) < 9) fel.push(`pil ${p.arv['data-pil']}/${t.text}`); } }
    kolla(`${nm} pilarna fria`, !fel.length, fel.length ? fel.slice(0, 4).join('; ') : `${pilar.length} pilar, ingen genom en bokstav`); }
}
// texterna utom atombokstäverna: bara det beskrivningen nämner
const texter = s => [...s.matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/g)].filter(m => !/data-atom=/.test(m[0])).map(m => m[1].replace(/<[^>]+>/g, ''));
const VANTADE = { 'oo1-f2': 'A|B|C|D|E', 'oo1-p1': 'A|B|C', 'oo1-p2': 'A|B|C|D|E', 'oo2-p9': 'A|B|C|D|E', 'oo4-p1': 'A|etanol|B|glykol|C|glycerol|D|metanol|E|propanol', 'oo5-p5': 'A|myrsyra|B|ättiksyra|C|ättiksyra|D|smörsyra|E|propionsyra',
  'oo3-f3': 'ugn|råolja|1|2|3|4|5', 'oo5-f5': '−|B|A', 'oo6-p12': 'A|B|C|D|E|…|…|…|…', 'oo6-p15': '1|2|3', 'oo6-p17': '1|3|2|4' };
for (const [nm, v] of Object.entries(VANTADE)) { const t = texter(ALLA[nm].s); kolla(`${nm} bara beskrivningens texter`, t.join('|') === v, t.join(', ')); }
// ringarna i ÖO6-P12
{ const { s } = ALLA['oo6-p12'], ring = id => [...s.matchAll(new RegExp(`data-ringform="(\\d)" data-ring-o="(\\w+)" data-ruta="${id}"`, 'g'))].map(m => m[1] + m[2]);
  const brygg = id => (s.match(new RegExp(`data-brygga="1" data-ruta="${id}"`, 'g')) || []).length;
  const ok = ring('A').join() === '6upp' && ring('B').join() === '5upp' && ring('C').join() === '6upp,6upp' && brygg('C') === 1 &&
    ring('D').join() === '6upp,6upp,6upp,6upp' && brygg('D') === 3 && ring('E').join() === '6upp,6ner,6upp,6ner' && brygg('E') === 3;
  kolla('oo6-p12 ringarna', ok, `A ${ring('A')} · B ${ring('B')} · C ${ring('C')} (${brygg('C')} brygga) · D ${ring('D')} · E ${ring('E')}; varje ring ett syre, bryggorna C–O–C`); }
// tornet: fem nivåer uppifrån, råoljan in i ugnen
{ const { s } = ALLA['oo3-f3'], n = [1, 2, 3, 4, 5].every(i => s.includes(`data-uttag="${i}"`) && s.includes(`data-niva="${i}">${i}<`)), stig = F3.niva.every((y, i) => !i || y > F3.niva[i - 1]);
  kolla('oo3-f3 nivåerna', n && stig && (s.match(/data-del="hylla"/g) || []).length === 4, 'fem uttag märkta 1 (överst) till 5 (nederst), fyra hyllor emellan, ugnen under och råoljan in i ugnen'); }
// tensiden
{ const { s } = ALLA['oo5-f5']; kolla('oo5-f5 tensiden', /data-huvudet="1"/.test(s) && new RegExp(`fill="${SIGN}"[^>]*data-huvudet`).test(s) && /data-laddning="-"/.test(s) && /data-svans="18"/.test(s), 'runt huvud i signaturfärg med minus, sicksackad svans med 18 led'); }
// pilarnas mål: spetsen nära sitt mål
for (const [nm, mal] of [['oo6-p15', P15.mal], ['oo6-p17', P17.mal]]) {
  const sp = [...ALLA[nm].s.matchAll(/data-pil="(\d)" data-spets="([\d.]+),([\d.]+)"/g)].map(m => [m[1], +m[2], +m[3]]);
  const d = sp.map(([nr, x, y]) => [nr, Math.hypot(x - mal[nr][0], y - mal[nr][1])]);
  kolla(`${nm} pilarnas mål`, d.length === Object.keys(mal).length && d.every(([, v]) => v < 30), d.map(([nr, v]) => `pil ${nr} ${r2(v)} från målet`).join(', '));
}

let rott = 0;
for (const k of kontroll) { if (!k.ok) rott++; console.log(`${k.ok ? 'GRÖNT' : 'RÖTT '}  ${k.namn}: ${k.info}`); }
console.log(`\n${kontroll.length - rott} av ${kontroll.length} gröna. ${S_O1.antal + S_O3.antal + S_O5.antal + S_P1.antal + S_P2.antal} bilder skrivna.`);
if (rott) process.exit(1);
