// bilder-svg-materia.js – SVG-bilderna till kapitel 1 Materia, delkapitel 1 "Materia, energi och förändring",
// text A "Materia och energi" (arbetsordern Kap1-D1-A, 2026-12-07), text B "Fysikalisk eller kemisk" och text C
// "Reaktionsformler i ord" (arbetsordern Kap1-D1-B-C, 2026-12-08). Kör: node verktyg/bilder-svg-materia.js
//
//   m1-a1  Vattendroppen förstorad (struktur)                    Standard + Enkel, avsnittet materia
//   m1-a2  Brasans energiomvandling (förlopp, steg 1–3)           Standard + Enkel, avsnittet energi
//          (ny i version 2, arbetsordern Kap1-D1-v2 2026-12-11; ersätter ficklampan, som finns i git-historiken)
//   m1-a3  Atomerna före och efter förbränningen (förlopp, 1–2)   Standard + Enkel, avsnittet bevaras
//   m1-b1  Sockret löses i vatten (förlopp, steg 1–3)              Standard + Enkel, avsnittet fysikalisk
//   m1-b2  Fysikalisk förändring och kemisk reaktion (struktur)   Standard + Enkel, avsnittet kemisk
//   m1-c1  Så läses en reaktionsformel (struktur)                 Standard + Enkel, avsnittet formeln
//   m1-c3  Samma atomslag före och efter pilen (struktur)          Standard + Enkel, avsnittet materiaprincipen
//   (m1-b3 är en AI-bild: nyckla-gron.js. m1-c2 är Kolatomens grundfigur k1-a10 utan utpil: bilder-svg-kolatomen.js.)
//
// Filnamn: m1-a{n} = Materia, delkapitel 1, figurserie A (källfilens A1–A3), m1-b{n} och m1-c{n} serie B och C.
// k1-… är upptaget av Organisk kemi. Ordet "molekyl" står inte i bilderna (det införs i delkapitel 3, ordern B–C).
// Prefixet och sökvägen godkända av Joachim 2026-12-07: kapitel/materia/delkapitel/materia-energi-forandring/img/.
//
// Mått: ritade för bokskalets textspalt, 440 enheter breda (Fysikbokens figurer.js: "ungefär i textspaltens bredd").
// Uppmätt 2026-12-07 på Chromebookens mått (1366 × 633): 440 enheter blir 477 px, så 14 enheter blir 15 px på skärmen.
// Ingen text under 14 enheter. Höjden hålls under ca 245 enheter (0,45 × sidhöjden ≈ 265 px, som bildpilar i bokskalet).
//
// Palett (ordern, KOMPONENTER 9.0/9.4/9.5): konturer och text #2d4a35, signaturfärg #5a9668 (stegnumren), syre #C0392B,
// väte #f5f0e4 med kontur, kol #3a3a3a, grått #8A8A8A, ljusblå vätska #a8c4d8, energi/ljus #e8c547 med kontur #2d4a35.
// Utanför paletten: vedens ljusbruna kontur #b08a5c (ordern anger "ljusbrun" utan färgkod; rapporteras).
// Transparent bakgrund, platt: inga skuggor, gradienter eller filter. Typsnitt: Georgia-fallback som Kolatomen
// (en SVG som läses som fil når inte sidans webbtypsnitt).
// Varje atom bär data-atom (och data-grupp/data-ruta), varje steg data-steg: kontrollen sist räknar ur de skrivna filerna.
'use strict';
const path = require('path');
const { INK, SIGN, KOL, SYRE, VATE, VATSKA, GRA, GUL, r2, txt, linje, cirkel, pil, skrivare } = require('./lib-svg-bokstav.js');
const VED = '#b08a5c';
const UT = path.join(__dirname, '..', 'kapitel', 'materia', 'delkapitel', 'materia-energi-forandring', 'img');
const FIL = n => `m1-a${n}.svg`, FILX = id => `m1-${id}.svg`;
const S = skrivare(UT);
const W = 440, MINTEXT = 14;
const rad = g => g * Math.PI / 180;

// fast slump (samma bild vid varje körning)
function slump(fro) { let a = fro >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// stegetikett: numret i signaturfärg, fetstil, sedan texten
const steg = (x, y, nr, text, anchor = 'start') => txt(x, y, `<tspan font-weight="bold" fill="${SIGN}">${nr}</tspan> ${text}`, `font-size="15" text-anchor="${anchor}" data-steg-etikett="${nr}"`);
// gul linje med mörk kontur (ljus och värme, KOMPONENTER 9.4): först konturen, sedan det gula ovanpå
const gulLinje = (d, tag) => `  <path d="${d}" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" ${tag}/>\n` +
  `  <path d="${d}" fill="none" stroke="${GUL}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" ${tag}/>\n`;
const rak = (x1, y1, x2, y2, tag) => gulLinje(`M${r2(x1)} ${r2(y1)}L${r2(x2)} ${r2(y2)}`, tag);
// vågig linje från (x1,y1) till (x2,y2): sinus med amplitud a och våglängd L längs sträckan
const vagig = (x1, y1, x2, y2, tag, a = 3.5, L = 12) => {
  const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len, nx = -uy, ny = ux, n = Math.ceil(len / 2);
  let d = '';
  for (let i = 0; i <= n; i++) { const s = len * i / n, o = a * Math.sin(2 * Math.PI * s / L); d += `${i ? 'L' : 'M'}${r2(x1 + ux * s + nx * o)} ${r2(y1 + uy * s + ny * o)}`; }
  return gulLinje(d, tag);
};
// bred gul pil från (x1,y1) till (x2,y2) (energi som lämnar, A2): skaftet b tjockt, spetsen 2b hög; ritad längs x och vriden
const gulPil = (x1, y1, x2, y2, b, tag) => {
  const L = Math.hypot(x2 - x1, y2 - y1), c = (x2 - x1) / L, sn = (y2 - y1) / L, bx = L - b * 1.4;
  const P = [[0, -b / 2], [bx, -b / 2], [bx, -b], [L, 0], [bx, b], [bx, b / 2], [0, b / 2]].map(([u, v]) => [x1 + u * c - v * sn, y1 + u * sn + v * c]);
  return `  <polygon points="${P.map(p => r2(p[0]) + ',' + r2(p[1])).join(' ')}" fill="${GUL}" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round" ${tag}/>\n`;
};
const atom = (x, y, r, typ, tag) => cirkel(x, y, r, { O: SYRE, H: VATE, C: KOL, aska: GRA }[typ], INK, typ === 'aska' ? 1 : 1.2, `data-atom="${typ}" ${tag}`);

// ---------- A1. Vattendroppen förstorad (struktur) ----------
const A1 = (() => {
  const HH = 258, dx = 70, dy = 140, R0 = 30, tip = dy - 74;
  let ut = '';
  // droppen: en rund botten och en spets uppåt
  ut += `  <path d="M${dx} ${tip}C${dx + 8} ${tip + 24} ${dx + R0} ${dy - 22} ${dx + R0} ${dy}A${R0} ${R0} 0 0 1 ${dx - R0} ${dy}C${dx - R0} ${dy - 22} ${dx - 8} ${tip + 24} ${dx} ${tip}Z" fill="${VATSKA}" stroke="${INK}" stroke-width="1.5" data-del="droppe"/>\n`;
  ut += txt(dx, dy + R0 + 26, 'Vattendroppe', 'font-size="15"');
  // utsnittet och förstoringen, förbundna med de två yttre tangenterna
  const c1 = [dx + 8, dy + 4], r1 = 8, c2 = [318, 118], R = 108;
  const d = Math.hypot(c2[0] - c1[0], c2[1] - c1[1]), ux = (c2[0] - c1[0]) / d, uy = (c2[1] - c1[1]) / d, al = Math.acos((r1 - R) / d);
  for (const s of [1, -1]) {
    const nx = ux * Math.cos(s * al) - uy * Math.sin(s * al), ny = ux * Math.sin(s * al) + uy * Math.cos(s * al);
    ut += linje(c1[0] + r1 * nx, c1[1] + r1 * ny, c2[0] + R * nx, c2[1] + R * ny, INK, 1.2, 'data-del="forstoringslinje"');
  }
  ut += cirkel(c1[0], c1[1], r1, 'none', INK, 1.5, 'data-del="utsnitt"');
  ut += cirkel(c2[0], c2[1], R, 'none', INK, 1.5, 'data-del="forstoring"');
  // tolv grupper: en syreatom och två väteatomer i 104,5°, utplacerade slumpvis (inget mönster), olika vridning
  const rO = 14, rH = 8.5, OH = 15.5, V = 104.5, ANTAL = 12, MARG = 3;
  const rnd = slump(20261207), grupper = [];
  const atomerFor = (x, y, v) => [{ typ: 'O', x, y, r: rO }, ...[v - V / 2, v + V / 2].map(a => ({ typ: 'H', x: x + OH * Math.cos(rad(a)), y: y + OH * Math.sin(rad(a)), r: rH }))];
  const giltig = (x, y, v, at) => !at.some(a => Math.hypot(a.x - c2[0], a.y - c2[1]) + a.r > R - MARG) &&
    !grupper.some(g => { const d = Math.abs(g.v - v) % 360; return Math.min(d, 360 - d) < 8; }) &&                  // olika vridning
    !grupper.some(g => g.at.some(b => at.some(a => Math.hypot(a.x - b.x, a.y - b.y) < a.r + b.r + 1.5)));       // ingen överlappning
  // jämnt tätt över hela cirkeln (ett utsnitt av en vätska fortsätter utanför): varje ny grupp väljs bland 8 slumpade
  // lägen som ryms, det som ligger längst från grupperna och kanten (best candidate). Lägen och vridningar är slumpade,
  // så inget mönster uppstår; kontrollen mäter det (ψ6, ψ4).
  while (grupper.length < ANTAL) {
    const kand = [];
    for (let f = 0; kand.length < 8 && f < 50000; f++) {
      const rr = (R - 16) * Math.sqrt(rnd()), t = 2 * Math.PI * rnd(), v = Math.floor(rnd() * 360);
      const x = c2[0] + rr * Math.cos(t), y = c2[1] + rr * Math.sin(t), at = atomerFor(x, y, v);
      if (giltig(x, y, v, at)) kand.push({ x, y, v, at, d: Math.min(2 * (R - Math.hypot(x - c2[0], y - c2[1])), ...grupper.map(g => Math.hypot(g.x - x, g.y - y))) });
    }
    if (!kand.length) throw new Error(`A1: grupp ${grupper.length + 1} ryms inte`);
    kand.sort((a, b) => b.d - a.d);
    grupper.push(kand[0]);
  }
  grupper.forEach((g, i) => {
    ut += `  <g data-grupp="${i + 1}" data-vridning="${g.v}">\n`;
    g.at.filter(a => a.typ === 'H').forEach(a => { ut += atom(a.x, a.y, a.r, 'H', ''); });   // vätet under, syret ovanpå
    g.at.filter(a => a.typ === 'O').forEach(a => { ut += atom(a.x, a.y, a.r, 'O', ''); });
    ut += '  </g>\n';
  });
  ut += txt(c2[0], 252, 'Förstorad många miljoner gånger', 'font-size="14"');
  // förklaringen
  ut += cirkel(18, 243, 7, SYRE, INK, 1.2, 'data-del="forklaring"') + txt(30, 248, 'syre', 'font-size="14" text-anchor="start"');
  ut += cirkel(78, 243, 7, VATE, INK, 1.2, 'data-del="forklaring"') + txt(90, 248, 'väte', 'font-size="14" text-anchor="start"');
  S.skriv(FIL(1), W, HH, 'En vattendroppe till vänster. En liten del av den är förstorad i en stor cirkel till höger. I cirkeln ligger många grupper av en röd syreatom och två vita väteatomer tätt men oordnat.', ut);
  return { grupper, c2, R };
})();

// ---------- A2. Brasans energiomvandling (förlopp, steg 1–3, vänster till höger) ----------
// Arbetsordern Kap1-D1-v2 (2026-12-11), med materiachattens granskning samma dag (Joachim). 1: en vedbit (konturen i
// vedens färg, som i A3) och till höger om den tre par syreatomer kant i kant, ritade som syret i A3 (samma text visar syre
// på samma sätt; pinnen visar en bindning, som kommer först i delkapitel 5). Under båda, centrerat: kemisk energi.
// 2: en enkel låga (lysande föremål: #e8c547 med kontur, KOMPONENTER 9.4). 3: fyra breda gula pilar ut från lågan,
// under: sprids ut i rummet. Energin har bara färgen #e8c547; inga ikoner. Samma mått som ficklampan (440 × 206), så att
// läs-sidorna inte ändras när figuren byts.
{
  const HH = 206, rO = 8.5;
  const LX = 216, LY = 110;   // lågans mitt
  let ut = '';
  // 1 veden (liggande klabb: gaveln till vänster med årsringar) och syret till höger om den: par som i A3 (O ±8, r 8,5)
  ut += `  <g data-steg="1" data-del="ved">\n` +
    `  <path d="M20 96H78A6 16 0 0 1 78 128H20" fill="none" stroke="${VED}" stroke-width="2.5" stroke-linejoin="round"/>\n` +
    `  <ellipse cx="20" cy="112" rx="6" ry="16" fill="none" stroke="${VED}" stroke-width="2.5"/>\n` +
    `  <ellipse cx="20" cy="112" rx="2.5" ry="7" fill="none" stroke="${VED}" stroke-width="1.5"/>\n` + '  </g>\n';
  const SYRE = [[114, 74, 20], [126, 110, -15], [110, 146, 10]];
  SYRE.forEach(([x, y, v], i) => { ut += `  <g data-steg="1" data-grupp="syre-${i + 1}">\n` +
    [1, -1].map(k => atom(x + k * 8 * Math.cos(rad(v)), y + k * 8 * Math.sin(rad(v)), rO, 'O', '')).join('') + '  </g>\n'; });
  ut += pil(150, LY, 178, LY, INK, 2.5, 'data-del="pil"');
  // 2 lågan: en huvudtunga och en mindre tunga på varje sida, så att den inte läses som en droppe
  const LAGA = [[0, 164], 'C', [-26, 164], [-36, 146], [-32, 124], 'C', [-30, 112], [-26, 104], [-30, 90], 'C', [-20, 98], [-14, 106], [-12, 114],
    'C', [-14, 96], [-8, 78], [2, 54], 'C', [8, 74], [18, 88], [16, 108], 'C', [22, 100], [26, 92], [26, 80], 'C', [36, 98], [36, 120], [32, 136],
    'C', [28, 154], [18, 164], [0, 164]];
  const lagaD = 'M' + LAGA.map(p => typeof p === 'string' ? p : `${LX + p[0]} ${p[1]}`).join(' ').replace(/ C /g, 'C') + 'Z';
  ut += `  <g data-steg="2" data-del="laga">\n  <path d="${lagaD}" fill="${GUL}" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/>\n  </g>\n`;
  // 3 värme och ljus: pilarna börjar strax utanför lågan (en ellips runt den) och går ut åt höger
  ut += `  <g data-steg="3" data-del="pilar">\n` + [-22, -7, 7, 22].map(g => { const x1 = LX + 37 * Math.cos(rad(g)), y1 = LY + 54 * Math.sin(rad(g));
    return gulPil(x1, y1, x1 + 130 * Math.cos(rad(g)), y1 + 130 * Math.sin(rad(g)), 8, 'data-energi="varme-och-ljus"'); }).join('') + '  </g>\n';
  // etiketterna: stegen överst, förklaringarna under
  const MITT1 = (14 + 126 + 8 + rO) / 2;   // veden och syret tillsammans: gaveln x 14 till det högra syrets kant
  ut += steg(MITT1, 20, 1, 'Ved och syre', 'middle');
  ut += steg(LX, 20, 2, 'Förbränning', 'middle');
  ut += steg(340, 20, 3, 'Värme och ljus', 'middle');
  ut += txt(MITT1, 196, 'kemisk energi', 'font-size="15" data-under="1"');
  ut += txt(340, 196, 'sprids ut i rummet', 'font-size="15" data-under="3"');
  S.skriv(FIL(2), W, HH, 'Tre steg: ved och syre med kemisk energi, förbränning i en låga, och värme och ljus som sprids ut.', ut);
}

// ---------- A3. Atomerna före och efter förbränningen (förlopp, steg 1–2) ----------
// Före: 2 × (C + 2 H + O) i veden, 2 × O₂ från luften, 3 askkorn. Efter: 2 × CO₂, 2 × H₂O, 3 askkorn.
// Räkneraden under varje ruta skrivs ur de ritade atomerna i rutan, och kontrollen räknar om dem ur filen.
{
  const HH = 248, rC = 9, rO = 8.5, rH = 5.5, rA = 4;
  const BOX = { fore: [4, 170], efter: [270, 436] }, Y0 = 4, Y1 = 198;   // 198: förklaringsraden under veden (Joachim 2026-12-07), båda rutorna lika höga
  const atomer = [];   // {ruta, typ, x, y, r, grupp}
  const lagg = (ruta, grupp, typ, x, y) => atomer.push({ ruta, grupp, typ, x, y, r: { C: rC, O: rO, H: rH, aska: rA }[typ] });
  const pol = (x, y, d, v) => [x + d * Math.cos(rad(v)), y + d * Math.sin(rad(v))];
  // vedens grupp: kol i mitten, syre åt ett håll, två väte i 120° från det
  const vedGrupp = (g, x, y, v) => { lagg('fore', g, 'C', x, y); lagg('fore', g, 'O', ...pol(x, y, 14, v)); [v + 120, v + 240].forEach(a => lagg('fore', g, 'H', ...pol(x, y, 12, a))); };
  const syrgas = (g, x, y, v) => { lagg('fore', g, 'O', ...pol(x, y, 8, v)); lagg('fore', g, 'O', ...pol(x, y, 8, v + 180)); };
  const koldioxid = (g, x, y) => { lagg('efter', g, 'C', x, y); lagg('efter', g, 'O', x - 15, y); lagg('efter', g, 'O', x + 15, y); };
  const vatten = (g, x, y, v) => { lagg('efter', g, 'O', x, y); [v - 52.25, v + 52.25].forEach(a => lagg('efter', g, 'H', ...pol(x, y, 10.5, a))); };
  vedGrupp('ved-1', 42, 76, -15); vedGrupp('ved-2', 66, 108, 160);
  [[80, 64], [26, 112], [88, 96]].forEach(([x, y], i) => lagg('fore', 'aska-' + (i + 1), 'aska', x, y));
  syrgas('syre-1', 134, 68, 0); syrgas('syre-2', 138, 102, 25);
  koldioxid('co2-1', 308, 62); koldioxid('co2-2', 316, 94);
  vatten('h2o-1', 394, 58, -80); vatten('h2o-2', 404, 92, -110);
  [[320, 148], [334, 144], [327, 158]].forEach(([x, y], i) => lagg('efter', 'aska-' + (i + 1), 'aska', x, y));

  let ut = '';
  for (const [ruta, [x1, x2]] of Object.entries(BOX)) ut += `  <rect x="${x1}" y="${Y0}" width="${x2 - x1}" height="${Y1 - Y0}" rx="6" fill="none" stroke="${INK}" stroke-width="1.5" data-ruta="${ruta}"/>\n`;
  ut += steg(14, 26, 1, 'Före');
  ut += steg(280, 26, 2, 'Efter');
  // veden: en förenklad bit, bara konturen
  ut += `  <polygon points="16,52 58,44 98,50 104,90 98,130 52,136 14,128 10,88" fill="none" stroke="${VED}" stroke-width="2.5" stroke-linejoin="round" data-del="ved"/>\n`;
  // förklaringsraden för de grå kornen i veden, som förklaringen syre/väte i A1 (kornen ligger utspridda; Joachim 2026-12-07).
  // Förklaringens korn är ingen atom: inget data-atom, så räkningen gäller bara kornen i veden.
  ut += cirkel(20, 149, rA, GRA, INK, 1, 'data-del="forklaring"') + txt(30, 154, 'ämnen som blir aska', 'font-size="14" text-anchor="start"');
  ut += txt(87, 172, 'en liten bit av veden', 'font-size="14"') + txt(87, 188, '(förenklad)', 'font-size="14"');
  ut += txt(136, 26, 'syre från', 'font-size="14"') + txt(136, 42, 'luften', 'font-size="14"');
  ut += txt(312, 120, 'koldioxid', 'font-size="14"') + txt(398, 120, 'vattenånga', 'font-size="14"');
  ut += txt(346, 156, 'aska', 'font-size="14" text-anchor="start"');
  // atomerna, grupp för grupp: väte först, sedan kol och syre ovanpå
  const ordning = { H: 0, aska: 0, C: 1, O: 1 };
  const grupper = [...new Set(atomer.map(a => a.ruta + '|' + a.grupp))];
  grupper.forEach(k => {
    const [ruta, grupp] = k.split('|'), at = atomer.filter(a => a.ruta === ruta && a.grupp === grupp).sort((a, b) => ordning[a.typ] - ordning[b.typ]);
    // i koldioxid ligger kolet ovanpå båda syreatomerna
    if (/^co2/.test(grupp)) at.sort((a, b) => (a.typ === 'C') - (b.typ === 'C'));
    ut += `  <g data-ruta="${ruta}" data-grupp="${grupp}">\n` + at.map(a => atom(a.x, a.y, a.r, a.typ, '')).join('') + '  </g>\n';
  });
  // pilen, ljus och värme som lämnar, och ordet förbränning
  ut += pil(178, 112, 262, 112, INK, 2.5, 'data-del="pil"');
  ut += txt(220, 134, 'förbränning', 'font-size="14"');
  ut += rak(208, 100, 202, 74, 'data-energi="ljus"') + rak(218, 100, 218, 72, 'data-energi="ljus"');
  ut += vagig(230, 100, 230, 72, 'data-energi="varme"', 3, 10) + vagig(241, 100, 245, 74, 'data-energi="varme"', 3, 10);
  ut += txt(220, 60, 'ljus och värme', 'font-size="14"');
  // räkneraden under varje ruta, ur de ritade atomerna
  const antal = ruta => { const n = t => atomer.filter(a => a.ruta === ruta && a.typ === t).length; return { C: n('C'), H: n('H'), O: n('O'), aska: n('aska') }; };
  for (const [ruta, [x1, x2]] of Object.entries(BOX)) {
    const n = antal(ruta), cx = (x1 + x2) / 2;
    ut += txt(cx, 220, `Kol: ${n.C} · Väte: ${n.H}`, `font-size="14" data-rakning="${ruta}"`) + txt(cx, 238, `Syre: ${n.O} · Askkorn: ${n.aska}`, `font-size="14" data-rakning="${ruta}"`);
  }
  S.skriv(FIL(3), W, HH, 'Två rutor. Före: en bit ved med kol-, väte- och syreatomer och tre askkorn, samt två par av syreatomer från luften. Efter: två grupper koldioxid, två grupper vatten och tre askkorn. En pil märkt förbränning med gula linjer för ljus och värme går mellan rutorna. Under båda rutorna står samma antal: kol 2, väte 4, syre 6, askkorn 3.', ut);
}

// ---------- Text B och C (arbetsordern Kap1-D1-B-C, 2026-12-08) ----------
// samma atomstorlekar som A3 (kol 9, syre 8,5, väte 5,5) och samma grupper: vatten (O–H 10,5, 104,5°), syrgas (O–O 16),
// koldioxid (C i mitten, O ±15)
const rC = 9, rO = 8.5, rH = 5.5;
const RADIE = { C: rC, O: rO, H: rH };
const vattenGrupp = (x, y, v) => [{ typ: 'O', x, y }, ...[v - 52.25, v + 52.25].map(a => ({ typ: 'H', x: x + 10.5 * Math.cos(rad(a)), y: y + 10.5 * Math.sin(rad(a)) }))];
const syrgasGrupp = (x, y, v) => [1, -1].map(s => ({ typ: 'O', x: x + s * 8 * Math.cos(rad(v)), y: y + s * 8 * Math.sin(rad(v)) }));
const koldioxidGrupp = (x, y) => [{ typ: 'O', x: x - 15, y }, { typ: 'O', x: x + 15, y }, { typ: 'C', x, y }];   // kolet ovanpå syret
// en grupp atomer som <g>: väte under, kol och syre ovanpå (som A3); attribut på gruppen
const ritaGrupp = (at, gtag) => `  <g ${gtag}>\n` + at.slice().sort((a, b) => (a.typ !== 'H') - (b.typ !== 'H')).map(a => atom(a.x, a.y, RADIE[a.typ], a.typ, '')).join('') + '  </g>\n';
// ingen atom får överlappa en atom i en annan grupp (tätt ihop är kant i kant)
const ingenOverlapp = (namn, grupper) => { for (let i = 0; i < grupper.length; i++) for (let j = i + 1; j < grupper.length; j++) for (const a of grupper[i]) for (const b of grupper[j]) {
  const d = Math.hypot(a.x - b.x, a.y - b.y); if (d < RADIE[a.typ] + RADIE[b.typ] + 0.5) throw new Error(`${namn}: atomerna överlappar (${r2(d)} < ${RADIE[a.typ] + RADIE[b.typ]})`); } };
// best candidate (som A1): varje ny punkt väljs bland 8 slumpade lägen som ryms, den som ligger längst från de andra
function placera(rnd, n, omr, ryms, avstand, namn) {
  const ut = [];
  for (let i = 0; i < n; i++) {
    const kand = [];
    for (let f = 0; kand.length < 8 && f < 50000; f++) { const x = omr[0] + (omr[2] - omr[0]) * rnd(), y = omr[1] + (omr[3] - omr[1]) * rnd(); if (ryms(x, y, ut)) kand.push({ x, y, d: avstand(x, y, ut) }); }
    if (!kand.length) throw new Error(`${namn}: punkt ${i + 1} ryms inte`);
    kand.sort((a, b) => b.d - a.d); ut.push(kand[0]);
  }
  return ut;
}

// ---------- B1. Sockret löses i vatten (förlopp, steg 1–3) ----------
// Tre lika stora rutor, samma utsnitt av vattnet i ett glas. Partiklarna är symboler, inte atomer (ordern): socker en vit
// sexhörning, vatten en liten ljusblå cirkel, båda med kontur. Lika många sockerpartiklar och lika många vattenpartiklar i
// alla tre rutorna (kontrollen räknar ur filen). 1: sockret i en kloss längst ned. 2: fyra partiklar har lossnat från
// klossens kant och ligger bland vattnet. 3: alla utspridda, ingen kloss.
{
  const HH = 232, BW = 138, Y0 = 46, Y1 = 196, XS = [4, 151, 298], NS = 12, NV = 28, rS = 7, rV = 5.5, M = 4;
  const rnd = slump(20261208);
  const sexhorning = (x, y, r, tag) => `  <polygon points="${[0, 1, 2, 3, 4, 5].map(k => { const a = rad(60 * k - 90); return r2(x + r * Math.cos(a)) + ',' + r2(y + r * Math.sin(a)); }).join(' ')}" fill="${VATE}" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round" ${tag}/>\n`;
  const droppe = (x, y, tag) => cirkel(x, y, rV, VATSKA, INK, 1, tag);
  // klossen: tre rader med fyra, kant i kant (bikakemönster), längst ned i rutan och i mitten
  const DXS = rS * Math.sqrt(3);
  const kloss = cx => { const ut = []; for (let rr = 0; rr < 3; rr++) for (let k = 0; k < 4; k++) ut.push({ x: cx + (k - 1.5) * DXS + (rr % 2 ? DXS / 2 : 0) - DXS / 4, y: Y1 - M - rS - rr * 1.5 * rS, rad: rr }); return ut; };
  const iRutan = (x, y, r, x0) => x - r >= x0 + M && x + r <= x0 + BW - M && y - r >= Y0 + M && y + r <= Y1 - M;
  const kant = (x, y, x0) => Math.min(x - x0, x0 + BW - x, y - Y0, Y1 - y);
  const rutor = XS.map((x0, i) => {
    const cx = x0 + BW / 2;
    let socker;
    if (i === 0) socker = kloss(cx);
    else if (i === 1) {
      // den övre raden (fyra) har lossnat och ligger bland vattnet nära klossen
      const kvar = kloss(cx).filter(s => s.rad < 2);
      const lossa = placera(rnd, NS - kvar.length, [cx - 58, Y1 - 78, cx + 58, Y1 - M - rS],
        (x, y, ut) => iRutan(x, y, rS, x0) && [...kvar, ...ut].every(s => Math.hypot(s.x - x, s.y - y) >= 2 * rS + 6),
        (x, y, ut) => Math.min(...[...kvar, ...ut].map(s => Math.hypot(s.x - x, s.y - y))), 'B1 ruta 2');
      socker = [...kvar, ...lossa];
    } else {
      socker = placera(rnd, NS, [x0, Y0, x0 + BW, Y1], (x, y, ut) => iRutan(x, y, rS, x0) && ut.every(s => Math.hypot(s.x - x, s.y - y) >= 2 * rS + 6),
        (x, y, ut) => Math.min(2 * kant(x, y, x0), ...ut.map(s => Math.hypot(s.x - x, s.y - y))), 'B1 ruta 3');
    }
    const vatten = placera(rnd, NV, [x0, Y0, x0 + BW, Y1],
      (x, y, ut) => iRutan(x, y, rV, x0) && socker.every(s => Math.hypot(s.x - x, s.y - y) >= rS + rV + 2.5) && ut.every(v => Math.hypot(v.x - x, v.y - y) >= 2 * rV + 2.5),
      (x, y, ut) => Math.min(2 * kant(x, y, x0), ...socker.map(s => Math.hypot(s.x - x, s.y - y) - rS + rV), ...ut.map(v => Math.hypot(v.x - x, v.y - y))), `B1 ruta ${i + 1}`);
    return { x0, cx, socker, vatten };
  });
  let ut = '';
  const ETIKETT = [['Sockerbiten', 'läggs i'], ['Partiklarna', 'lossnar'], ['Sockret är', 'utspritt']];
  rutor.forEach((r, i) => {
    ut += `  <rect x="${r.x0}" y="${Y0}" width="${BW}" height="${Y1 - Y0}" rx="6" fill="none" stroke="${INK}" stroke-width="1.5" data-ruta="${i + 1}"/>\n`;
    ut += steg(r.cx, 20, i + 1, ETIKETT[i][0], 'middle') + txt(r.cx, 38, ETIKETT[i][1], 'font-size="15"');
    ut += `  <g data-ruta="${i + 1}">\n` + r.vatten.map(v => droppe(v.x, v.y, 'data-partikel="vatten"')).join('') + r.socker.map(s => sexhorning(s.x, s.y, rS, 'data-partikel="socker"')).join('') + '  </g>\n';
  });
  // förklaringen under rutorna (ingen partikel: inget data-partikel)
  ut += sexhorning(152, 215, rS, 'data-del="forklaring"') + txt(164, 220, 'socker', 'font-size="14" text-anchor="start"');
  ut += droppe(244, 215, 'data-del="forklaring"') + txt(255, 220, 'vatten', 'font-size="14" text-anchor="start"');
  S.skriv(FILX('b1'), W, HH, 'Tre rutor i numrerad ordning. 1: vita sexhörningar för socker ligger tätt ihop som en bit bland ljusblå cirklar för vatten. 2: några sexhörningar har lossnat. 3: alla sexhörningar ligger utspridda bland cirklarna.', ut);
}

// ---------- B2. Fysikalisk förändring och kemisk reaktion (struktur) ----------
// Två fält med rubrik överst, en övre och en nedre rad och en nedåtpil emellan. Vänster: tre vattengrupper tätt ihop och
// samma tre långt isär. Höger: två fria kolatomer och två par syreatomer, sedan två grupper koldioxid. Ingen energi.
{
  const HH = 244, Y0 = 4, Y1 = 240, FALT = { vanster: [4, 216], hoger: [224, 436] };
  const G = [
    ['vanster', 'ovre', 'vatten-1', vattenGrupp(86, 84, -100)], ['vanster', 'ovre', 'vatten-2', vattenGrupp(109, 78, -40)], ['vanster', 'ovre', 'vatten-3', vattenGrupp(134, 90, -140)],
    ['vanster', 'nedre', 'vatten-1', vattenGrupp(40, 168, -90)], ['vanster', 'nedre', 'vatten-2', vattenGrupp(110, 162, -20)], ['vanster', 'nedre', 'vatten-3', vattenGrupp(180, 170, -150)],
    ['hoger', 'ovre', 'kol-1', [{ typ: 'C', x: 258, y: 84 }]], ['hoger', 'ovre', 'kol-2', [{ typ: 'C', x: 286, y: 92 }]],
    ['hoger', 'ovre', 'syrgas-1', syrgasGrupp(346, 80, 15)], ['hoger', 'ovre', 'syrgas-2', syrgasGrupp(392, 92, -25)],
    ['hoger', 'nedre', 'koldioxid-1', koldioxidGrupp(296, 166)], ['hoger', 'nedre', 'koldioxid-2', koldioxidGrupp(366, 166)]];
  for (const f of ['vanster', 'hoger']) for (const rd of ['ovre', 'nedre']) ingenOverlapp(`B2 ${f} ${rd}`, G.filter(g => g[0] === f && g[1] === rd).map(g => g[3]));
  let ut = '';
  const RUBRIK = { vanster: ['Fysikalisk förändring:', 'vatten kokar'], hoger: ['Kemisk reaktion:', 'kol brinner'] };
  const RAD = { vanster: ['vatten', 'vattenånga'], hoger: ['kol och syre', 'koldioxid'] };
  const UNDER = { vanster: ['Samma grupper,', 'bara längre isär'], hoger: ['Atomerna sätts ihop', 'på nya sätt'] };
  for (const [f, [x1, x2]] of Object.entries(FALT)) {
    const cx = (x1 + x2) / 2;
    ut += `  <rect x="${x1}" y="${Y0}" width="${x2 - x1}" height="${Y1 - Y0}" rx="6" fill="none" stroke="${INK}" stroke-width="1.5" data-falt="${f}"/>\n`;
    ut += txt(cx, 24, RUBRIK[f][0], 'font-size="15" font-weight="bold" data-rubrik="1"') + txt(cx, 41, RUBRIK[f][1], 'font-size="15" data-rubrik="1"');
    ut += txt(cx, 116, RAD[f][0], 'font-size="14"') + pil(cx, 122, cx, 146, INK, 2.5, 'data-del="pil"') + txt(cx, 198, RAD[f][1], 'font-size="14"');
    ut += txt(cx, 218, UNDER[f][0], 'font-size="14"') + txt(cx, 234, UNDER[f][1], 'font-size="14"');
  }
  for (const [f, rd, g, at] of G) ut += ritaGrupp(at, `data-falt="${f}" data-rad="${rd}" data-grupp="${g}"`);
  S.skriv(FILX('b2'), W, HH, 'Två fält. Vänster: tre grupper av en syreatom och två väteatomer, först tätt ihop som vatten, sedan långt isär som vattenånga. Höger: två kolatomer och två par syreatomer blir två grupper med en kolatom mellan två syreatomer, koldioxid.', ut);
}

// ---------- C1 och C3: reaktionsformeln i ord ----------
// Formeln i bokens brödtextsnitt (Georgia-fallbacken, som all text i bilderna), orden centrerade på sina x; pilen ritad
// som i texten (\rightarrow: tunt skaft, öppen böjd spets). Bredderna räknas inte i node: kontrollen i Chromium
// (rapporten) mäter att klamrarna täcker orden.
const textpil = (x1, x2, y, fs, tag) => { const h = fs * 0.22;
  return `  <path d="M${r2(x1)} ${r2(y)}H${r2(x2)}M${r2(x2 - h * 1.3)} ${r2(y - h)}Q${r2(x2 - h * 0.5)} ${r2(y - h * 0.2)} ${r2(x2)} ${r2(y)}Q${r2(x2 - h * 0.5)} ${r2(y + h * 0.2)} ${r2(x2 - h * 1.3)} ${r2(y + h)}" fill="none" stroke="${INK}" stroke-width="${r2(fs * 0.065)}" stroke-linecap="round" stroke-linejoin="round" ${tag}/>\n`; };
// pos: [[ord, x], …]; pilen '→' ritas mellan x ± 0,6 em på x-höjdens mitt
const formelRad = (y, fs, pos) => pos.map(([t, x]) => t === '→' ? textpil(x - fs * 0.6, x + fs * 0.6, y - fs * 0.3, fs, 'data-term="pil"')
  : txt(x, y, t, `font-size="${fs}" data-term="${t}"`)).join('');
// klammer under orden, spetsen nedåt (i signaturfärg, som etiketterna)
const klammer = (x1, x2, y, h, tag) => { const m = (x1 + x2) / 2, q = h / 2;
  return `  <path d="M${r2(x1)} ${r2(y)}Q${r2(x1)} ${r2(y + q)} ${r2(x1 + q)} ${r2(y + q)}H${r2(m - q)}Q${r2(m)} ${r2(y + q)} ${r2(m)} ${r2(y + h)}Q${r2(m)} ${r2(y + q)} ${r2(m + q)} ${r2(y + q)}H${r2(x2 - q)}Q${r2(x2)} ${r2(y + q)} ${r2(x2)} ${r2(y)}" fill="none" stroke="${SIGN}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" ${tag}/>\n`; };

// ---------- C1. Så läses en reaktionsformel (struktur) ----------
{
  const HH = 148, FS = 26, Y = 96;
  const POS = [['kol', 81], ['+', 118], ['syrgas', 172], ['→', 238], ['koldioxid', 322]];
  let ut = formelRad(Y, FS, POS);
  // etiketterna ovanför: "och" över plustecknet, "reagerar och bildar" över pilen, med en tunn linje ned till tecknet
  ut += txt(118, 40, 'och', `font-size="14" fill="${SIGN}" data-etikett="och"`) + linje(118, 46, 118, 72, SIGN, 1, 'data-etikett="och"');
  ut += txt(238, 40, 'reagerar och bildar', `font-size="14" fill="${SIGN}" data-etikett="pil"`) + linje(238, 46, 238, 80, SIGN, 1, 'data-etikett="pil"');
  // klamrarna under: utgångsämnena (kol + syrgas) och produkten (koldioxid)
  ut += klammer(61, 210, 106, 12, 'data-klammer="utgangsamnen"') + txt(135.5, 138, 'utgångsämnen', `font-size="15" fill="${SIGN}" data-klammer="utgangsamnen"`);
  ut += klammer(266, 378, 106, 12, 'data-klammer="produkt"') + txt(322, 138, 'produkt', `font-size="15" fill="${SIGN}" data-klammer="produkt"`);
  S.skriv(FILX('c1'), W, HH, 'Reaktionsformeln kol plus syrgas pil koldioxid. Under kol och syrgas står utgångsämnen, under koldioxid står produkt. Ovanför plustecknet står och, ovanför pilen står reagerar och bildar.', ut);
}

// ---------- C3. Samma atomslag före och efter pilen (struktur) ----------
// Formeln överst som i C1 men mindre, och under varje ämne dess atomer: kol två kolatomer kant i kant (fast kol), syrgas två
// par syreatomer, koldioxid två grupper. Inga tal i bilden (att räkna atomer kommer i delkapitel 3); kontrollen räknar.
{
  const HH = 128, FS = 20, Y = 36, YA = 78;
  const POS = [['kol', 69], ['+', 108], ['syrgas', 164], ['→', 238], ['koldioxid', 344]];
  const G = [['vanster', 'kol', [{ typ: 'C', x: 60, y: YA }, { typ: 'C', x: 78.5, y: YA }]],
    ['vanster', 'syrgas-1', syrgasGrupp(146, YA, 0)], ['vanster', 'syrgas-2', syrgasGrupp(182, YA, 0)],
    ['hoger', 'koldioxid-1', koldioxidGrupp(316, YA)], ['hoger', 'koldioxid-2', koldioxidGrupp(372, YA)]];
  for (const s of ['vanster', 'hoger']) ingenOverlapp(`C3 ${s}`, G.filter(g => g[0] === s).map(g => g[2]));
  let ut = formelRad(Y, FS, POS);
  for (const [s, g, at] of G) ut += ritaGrupp(at, `data-sida="${s}" data-grupp="${g}"`);
  ut += txt(124, 118, 'atomslag: kol, syre', `font-size="15" fill="${SIGN}" data-atomslag="vanster"`);
  ut += txt(344, 118, 'atomslag: kol, syre', `font-size="15" fill="${SIGN}" data-atomslag="hoger"`);
  S.skriv(FILX('c3'), W, HH, 'Reaktionsformeln kol plus syrgas pil koldioxid. Under kol två svarta kolatomer, under syrgas två par röda syreatomer, under koldioxid två grupper med en svart kolatom mellan två röda syreatomer. Under båda sidorna står atomslag: kol, syre.', ut);
}

// ==================== Delkapitel 2 Atomen (arbetsordern Kap1-D2, 2026-12-08) ====================
// m2-a1  Litiumatomen (struktur; ritad om ur Repetitionens AI-bild, Joachim 2026-12-08)      Standard + Enkel, atomen
// m2-a2  Repellera och attrahera (struktur; ritad om ur Repetitionens AI-bild)               Standard + Enkel, laddningarna
// m2-a3  Väte, kol och syre med atomnummer (struktur)                                        Standard + Enkel, atomslaget
// m2-b1  Skalen K, L, M och N (struktur)                                                     Standard + Enkel, skalen
// m2-b2  Syreatomen och natriumatomen (struktur)                                             Standard + Enkel, syre-och-natrium
// m2-b3  Natrium lämnar en elektron och syre tar upp två (förlopp, steg 1–2)                 Standard + Enkel, valenselektroner
// m2-c1  Kärnorna i kol-12, syre-16 och väte-1 (struktur)                                    Standard + Enkel, masstalet
// m2-c2  Kol-12 och kol-14 jämförda (struktur)                                               Standard + Enkel, isotoper
// m2-c3  Vätets tre isotoper (struktur)                                                      Standard + Enkel, samma-atomslag
// m2-d1  Kol-14 blir kväve-14 (förlopp, steg 1–3)                                            Standard + Enkel, sonderfall
// m2-d2  Halveringstiden för kol-14 (struktur, stapeldiagram)                                Standard + Enkel, halveringstid
// m2-d3  Kol-14-metoden (förlopp, steg 1–4)                                                  Standard + Enkel, halveringstid
// Sökvägen kapitel/materia/delkapitel/atomen/ godkänd av Joachim 2026-12-08.
// Atomerna ritas med kemins atombibliotek verktyg/atommodeller.js (Joachims val 2026-12-08; spec 2026-09-12, som
// Repetitionens skalbilder): proton #C64B3A med vitt +, neutron #8A8A8A, elektron #3D6BA8 med vitt −, skal #2d4a35.
// Markeringar: det som flyttar (elektroner i B3, partikeln i D1) har en gul fylld cirkel bakom sig, som den gula
// markeringen i KOMPONENTER 9.5; det som skiljer (de två extra neutronerna i C2) en i signaturfärgen. Valensskalet i B3
// ritas i signaturfärgen. Alla atomer med elektroner ritas med skal (A3 och C2 Joachim 2026-12-08, C3 2026-12-09).
// D3:s trädkrona som växten i Kolatomens k1-a10 (signaturfärgen tonad 35 %, kontur i signaturfärgen); plankan i vedens färg.
const UT2 = path.join(__dirname, '..', 'kapitel', 'materia', 'delkapitel', 'atomen', 'img');
const S2 = skrivare(UT2), F2 = id => `m2-${id}.svg`;
const AM = require('./atommodeller.js');
const tal = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');   // 11400 → "11 400" (mellanslag som tusentalsavgränsare)

// ---------- B2. Syreatomen och natriumatomen (struktur) ----------
// Skalen inifrån och ut på samma radier i båda atomerna; kärnans partiklar packade tätt (protoner som i A1, neutronerna
// för den vanligaste isotopen: syre-16, natrium-23). Under atomen namnet med fördelningen och antalet protoner.
const B2_ATOMER = [{ namn: 'Syre', p: 8, n: 8, skal: [2, 6], cx: 108 }, { namn: 'Natrium', p: 11, n: 12, skal: [2, 8, 1], cx: 326 }];
{
  const R = [40, 62, 84], rK = 5.2, rE = 6.5, CY = 99, HH = 238;
  let ut = '';
  for (const a of B2_ATOMER) {
    ut += AM.modell({ cx: a.cx, cy: CY, p: a.p, n: a.n, rK, rE, skal: a.skal.map((e, k) => ({ R: R[k], e, start: e === 8 ? -67.5 : -90 })) },
      `${a.namn.toLowerCase()}atom`).replace('<g ', `<g data-atomslag="${a.namn}" data-skal="${a.skal.join(',')}" `);
    const yt = CY + R[2] + rE + 24;
    ut += txt(a.cx, yt, `<tspan font-weight="bold">${a.namn}</tspan> ${a.skal.join(', ')}`, `font-size="16" data-under="${a.namn}"`);
    ut += txt(a.cx, yt + 19, `${a.p} protoner`, `font-size="14" data-under="${a.namn}"`);
  }
  S2.skriv(F2('b2'), W, HH, 'Två atomer i skalmodellen. Syre med åtta protoner, två elektroner i det inre skalet och sex i det yttre, märkt 2, 6. Natrium med elva protoner, två, åtta och en elektron i tre skal, märkt 2, 8, 1.', ut);
}

// ---------- D2. Halveringstiden för kol-14 (stapeldiagram) ----------
// Staplarnas höjd proportionell mot talen (1 000 ↔ HMAX); kontrollen räknar om förhållandet ur filen.
const D2_DATA = [[0, 1000], [5700, 500], [11400, 250], [17100, 125]];
{
  const HH = 222, X0 = 30, Y0 = 186, HMAX = 140, BW = 56, XS = [92, 182, 272, 362];
  let ut = '';
  ut += txt(X0, 18, 'kol-14-atomer kvar', 'font-size="15" text-anchor="start" data-axel="y"');
  ut += linje(X0, 28, X0, Y0, INK, 1.5, 'data-axel="y"') + linje(X0, Y0, 412, Y0, INK, 1.5, 'data-axel="x"');
  ut += txt(418, Y0 + 5, 'tid', 'font-size="15" text-anchor="start" data-axel="x"');
  D2_DATA.forEach(([ar, v], i) => {
    const h = HMAX * v / 1000;
    ut += `  <rect x="${r2(XS[i] - BW / 2)}" y="${r2(Y0 - h)}" width="${BW}" height="${r2(h)}" fill="${SIGN}" data-stapel="${v}"/>\n`;
    ut += txt(XS[i], Y0 - h - 7, tal(v), `font-size="15" data-varde="${v}"`);
    ut += txt(XS[i], Y0 + 20, `${tal(ar)} år`, `font-size="14" data-tid="${ar}"`);
  });
  S2.skriv(F2('d2'), W, HH, 'Stapeldiagram över kol-14-atomer kvar. Vid 0 år 1 000, vid 5 700 år 500, vid 11 400 år 250 och vid 17 100 år 125.', ut);
}

// ---------- D3. Kol-14-metoden (förlopp, steg 1–4) ----------
// Fyra rutor; i varje en enkel teckning och under den en liggande stapel "andel kol-14" (ramen hel bredd, fyllningen andelen).
const D3_STEG = [['Trädet', 'lever', 1], ['Trädet', 'dör', 1], ['Efter', '5 700 år', 0.5], ['Efter', '11 400 år', 0.25]];
{
  const HH = 212, BW = 99, GAP = 12, Y0 = 46, Y1 = 206, MARK = 136, SB = 79;
  const KRONA = `fill="${SIGN}" fill-opacity="0.35" stroke="${SIGN}" stroke-width="2"`;
  let ut = '';
  D3_STEG.forEach(([l1, l2, andel], i) => {
    const bx = 4 + i * (BW + GAP), c = bx + BW / 2;
    ut += steg(c, 18, i + 1, l1, 'middle') + txt(c, 36, l2, 'font-size="15"');
    ut += `  <rect x="${bx}" y="${Y0}" width="${BW}" height="${Y1 - Y0}" rx="6" fill="none" stroke="${INK}" stroke-width="1.5" data-ruta="${i + 1}"/>\n`;
    ut += linje(bx + 10, MARK, bx + BW - 10, MARK, INK, 1.2, `data-del="mark"`);
    if (i === 0) {
      // levande träd (stam och krona) och koldioxiden som pil in från luften
      // etiketten överst i rutan, kronan under den (ingen överlappning), pilen snett ned in i kronans vänstra sida
      const tx = c + 14, ky = 94, kr = 20;
      ut += `  <g data-del="trad">\n  <rect x="${r2(tx - 5)}" y="${ky + kr - 4}" width="10" height="${MARK - ky - kr + 4}" fill="${VED}" stroke="${INK}" stroke-width="1.2"/>\n  <circle cx="${r2(tx)}" cy="${ky}" r="${kr}" ${KRONA}/>\n  </g>\n`;
      ut += txt(bx + 10, 64, 'koldioxid', 'font-size="14" text-anchor="start" data-del="koldioxid"');
      ut += pil(bx + 16, 71, tx - kr * 0.75, ky - kr * 0.55, INK, 2, 'data-del="koldioxid"');
    } else {
      // plankan på marken, två ådringslinjer (ingen text på träet)
      const x1 = c - 34, y1 = MARK - 15;
      ut += `  <g data-del="planka">\n  <rect x="${r2(x1)}" y="${y1}" width="68" height="14" rx="2" fill="${VED}" stroke="${INK}" stroke-width="1.2"/>\n` +
        linje(x1 + 8, y1 + 5, x1 + 40, y1 + 5, INK, 0.8) + linje(x1 + 26, y1 + 10, x1 + 60, y1 + 10, INK, 0.8) + '  </g>\n';
    }
    const sx = c - SB / 2, sy = 150;
    ut += `  <rect x="${r2(sx)}" y="${sy}" width="${r2(SB * andel)}" height="12" fill="${SIGN}" data-andel="${andel}"/>\n`;
    ut += `  <rect x="${r2(sx)}" y="${sy}" width="${SB}" height="12" fill="none" stroke="${INK}" stroke-width="1.2" data-stapelram="${i + 1}"/>\n`;
    ut += txt(c, 180, 'andel kol-14', 'font-size="14"');
    if (i === 0) ut += txt(c, 197, 'som i luften', 'font-size="14"');
  });
  S2.skriv(F2('d3'), W, HH, 'Fyra steg. 1: ett levande träd tar upp koldioxid, andelen kol-14 är full. 2: trädet har dött och blivit en planka, andelen är fortfarande full. 3: efter 5 700 år är andelen halv. 4: efter 11 400 år är andelen en fjärdedel.', ut);
}

// ---------- Atombilderna A1–A3, B1, B3, C1–C3, D1 ----------
// Varje atom eller kärna ligger i en grupp <g data-figurdel> med de väntade antalen (data-p, data-n, data-e); kontrollen
// räknar om protonerna, neutronerna och elektronerna ur filen och jämför dem med texten i bilden.
const ELR = 6.5;                                                     // elektronens radie (som B2)
const grupp = (namn, inneh, extra = '') => `  <g data-figurdel="${namn}" ${extra}>\n${inneh}  </g>\n`;
const ring = (cx, cy, R, farg = INK, bredd = 3, extra = '') => `    <circle class="bana" cx="${r2(cx)}" cy="${r2(cy)}" r="${R}" fill="none" stroke="${farg}" stroke-width="${bredd}" ${extra}/>\n`;
const karnskiva = (cx, cy, r) => `    <circle class="karna" cx="${r2(cx)}" cy="${r2(cy)}" r="${r}" fill="${GRA}" stroke="${INK}" stroke-width="1.2"/>\n`;
const elFria = (lagen, r = ELR, o = {}) => AM.elektroner(0, 0, 0, lagen.length, r, 0, Object.assign({ lagen }, o));
const st = (n, en, fl) => `${n} ${n === 1 ? en : fl}`;

// ---------- A1. Litiumatomen (struktur) ----------
// Som Repetitionens atommodell-litium: 3 protoner och 4 neutroner, två elektroner på den inre banan (vänster och höger),
// en på den yttre (överst). Ingen text i bilden, som förlagan.
{
  const HH = 212, cx = 220, cy = 106;
  S2.skriv(F2('a1'), W, HH, 'Modell av en litiumatom. I mitten en liten kärna med tre röda protoner märkta med plus och fyra grå neutroner utan tecken. Runt kärnan två banor med blå elektroner märkta med minus — två på den inre banan och en på den yttre. Kärnan är mycket liten jämfört med atomen som helhet.',
    grupp('litium', AM.banor(cx, cy, [48, 94]) + AM.karna(cx, cy, 3, 4, 8) + AM.elektroner(cx, cy, 48, 2, 9, 180) + AM.elektroner(cx, cy, 94, 1, 9, -90), 'data-p="3" data-n="4" data-e="3"'));
}

// ---------- A2. Repellera och attrahera (struktur) ----------
// Två halvor: till vänster två protoner långt isär med pilar bort från varandra, till höger en proton och en elektron
// nära varandra med pilar mot varandra. Stora partiklar med tjocka tecken, som förlagan.
{
  const HH = 120, cy = 60, R = 20, o = { tecken: 4, kant: 2 };
  let ut = linje(220, 8, 220, 112, INK, 2, 'data-del="delare"');
  ut += grupp('lika', AM.karna(62, cy, 1, 0, R, o) + AM.karna(152, cy, 1, 0, R, o), 'data-p="2" data-n="0" data-e="0"') + pil(40, cy, 8, cy, INK, 4, 'data-pil="bort"') + pil(174, cy, 208, cy, INK, 4, 'data-pil="bort"');
  ut += grupp('olika', AM.karna(282, cy, 1, 0, R, o) + AM.elektroner(372, cy, 0, 1, R, 0, o), 'data-p="1" data-n="0" data-e="1"') + pil(304, cy, 325, cy, INK, 4, 'data-pil="mot"') + pil(350, cy, 329, cy, INK, 4, 'data-pil="mot"');
  S2.skriv(F2('a2'), W, HH, 'Två halvor. Till vänster två positiva laddningar långt ifrån varandra, med pilar som pekar bort från varandra. Till höger en positiv och en negativ laddning tätt intill varandra, med pilar som pekar mot varandra.', ut);
}

// ---------- A3. Väte, kol och syre med atomnummer (struktur) ----------
// Atomerna i skalmodellen som A1 och B2: kärnan med sina partiklar och elektronerna på skalen (väte 1, kol 2, 4,
// syre 2, 6), samma skalradier i alla tre. Under atomen namnet, antalet protoner, atomnumret och beteckningen.
const A3_ATOMER = [{ namn: 'Väte', sym: 'H', p: 1, n: 0, skal: [1], x: 74 }, { namn: 'Kol', sym: 'C', p: 6, n: 6, skal: [2, 4], x: 220 }, { namn: 'Syre', sym: 'O', p: 8, n: 8, skal: [2, 6], x: 366 }];
const SKALR = [32, 52];                                               // skalradierna i A3 och C2
const skalatom = (cx, cy, p, n, skal, o = {}) => AM.banor(cx, cy, SKALR.slice(0, skal.length)) + AM.karna(cx, cy, p, n, 5.5, o) +
  skal.map((e, k) => AM.elektroner(cx, cy, SKALR[k], e, ELR, -90)).join('');
{
  const HH = 216, cy = 64;
  let ut = '';
  for (const a of A3_ATOMER) {
    ut += grupp(a.namn, skalatom(a.x, cy, a.p, a.n, a.skal), `data-p="${a.p}" data-n="${a.n}" data-e="${a.p}"`);
    ut += txt(a.x, 146, a.namn, `font-size="16" font-weight="bold" data-under="${a.namn}"`) + txt(a.x, 164, st(a.p, 'proton', 'protoner'), `font-size="14" data-karntext="${a.namn}"`) +
      txt(a.x, 182, `atomnummer ${a.p}`, `font-size="14" data-under="${a.namn}"`) + txt(a.x, 205, a.sym, `font-size="18" font-weight="bold" data-under="${a.namn}"`);
  }
  S2.skriv(F2('a3'), W, HH, 'Tre atomer i skalmodellen. Väte med en proton i kärnan och en elektron, atomnummer 1, H. Kol med sex protoner och sex elektroner, två i det inre skalet och fyra i det yttre, atomnummer 6, C. Syre med åtta protoner och åtta elektroner, två i det inre skalet och sex i det yttre, atomnummer 8, O.', ut);
}

// ---------- B1. Skalen K, L, M och N (struktur) ----------
// En kärna och fyra tunna ringar utan elektroner. Skalets bokstav står i ett glapp i ringen (till höger om kärnan),
// antalet platser i en lista bredvid.
{
  const HH = 216, cx = 110, cy = 110, RR = [24, 48, 72, 96], NAMN = ['K', 'L', 'M', 'N'];
  let ut = karnskiva(cx, cy, 9);
  RR.forEach((R, k) => { const g = 11 / R;
    ut += `  <path d="M${r2(cx + R * Math.cos(g))} ${r2(cy + R * Math.sin(g))}A${R} ${R} 0 1 1 ${r2(cx + R * Math.cos(g))} ${r2(cy - R * Math.sin(g))}" fill="none" stroke="${INK}" stroke-width="1.6" data-skal="${NAMN[k]}"/>\n`;
    ut += txt(cx + R, cy + 5, NAMN[k], `font-size="15" font-weight="bold" data-skalnamn="${NAMN[k]}"`); });
  const rad1 = (y, b, t) => txt(228, y, `<tspan font-weight="bold">${b}</tspan>${t}`, 'font-size="15" text-anchor="start" data-lista="1"');
  ut += rad1(64, 'K:', ' högst 2') + rad1(92, 'L:', ' högst 8') + rad1(120, 'M:', ' 8 hos de 20 första') + txt(228, 137, 'atomslagen (högst 18)', 'font-size="15" text-anchor="start" data-lista="1"') + rad1(165, 'N', '');
  S2.skriv(F2('b1'), W, HH, 'En kärna med fyra ringar runt sig. Den innersta, K, rymmer högst 2 elektroner. Nästa, L, högst 8. M får 8 hos de 20 första atomslagen och rymmer högst 18. Ytterst N.', ut);
}

// ---------- B3. Natrium lämnar en elektron och syre tar upp två (förlopp, steg 1–2) ----------
// Två rader, steg 1 → steg 2. Valensskalet i steg 1 i signaturfärgen; elektronerna som flyttar med gul markering.
// Kärnan en enkel skiva (B3 handlar om elektronerna). Neon 2, 8 till höger som jämförelse. Inga laddningar, inget "jon".
{
  const HH = 232, RS = [15, 28, 41], ER = 4.8, BR = 2.2;
  const pa = (cx, cy, R, antal, start, o) => AM.elektroner(cx, cy, R, antal, ER, start, o);
  let ut = '';
  // natrium, steg 1 och 2
  const ny = 50, v = rad(-45);
  ut += grupp('natrium-1', karnskiva(58, ny, 7) + ring(58, ny, RS[0], INK, BR) + ring(58, ny, RS[1], INK, BR) + ring(58, ny, RS[2], SIGN, 3.2, 'data-valensskal="M"') +
    pa(58, ny, RS[0], 2, -90) + pa(58, ny, RS[1], 8, -67.5) + pa(58, ny, RS[2], 1, -45, { markera: { 0: GUL } }), 'data-e="2,8,1"');
  ut += pil(108, ny, 150, ny, INK, 2.5, 'data-steg-pil="natrium"');
  const ut1 = [205 + 56 * Math.cos(v), ny + 56 * Math.sin(v)];
  ut += grupp('natrium-2', karnskiva(205, ny, 7) + ring(205, ny, RS[0], INK, BR) + ring(205, ny, RS[1], INK, BR) + pa(205, ny, RS[0], 2, -90) + pa(205, ny, RS[1], 8, -67.5) +
    pil(205 + 33 * Math.cos(v), ny + 33 * Math.sin(v), 205 + 47 * Math.cos(v), ny + 47 * Math.sin(v), INK, 2, 'data-ut="1"') + elFria([ut1], ER, { markera: { 0: GUL } }), 'data-e="2,8" data-lamnar="1"');
  ut += steg(58, 112, 1, 'Natrium 2, 8, 1', 'middle') + steg(205, 112, 2, '2, 8: L-skalet', 'middle') + txt(205, 129, 'fullt och ytterst', 'font-size="15"');
  // syre, steg 1 och 2: de sex elektronerna står kvar, de två nya kommer i glappen (0° och 180°)
  const sy = 168, sex = [-90, -30, 30, 90, 150, 210];
  const lag = (cx, grader) => grader.map(g => [cx + RS[1] * Math.cos(rad(g)), sy + RS[1] * Math.sin(rad(g))]);
  ut += grupp('syre-1', karnskiva(58, sy, 7) + ring(58, sy, RS[0], INK, BR) + ring(58, sy, RS[1], SIGN, 3.2, 'data-valensskal="L"') + pa(58, sy, RS[0], 2, -90) +
    AM.elektroner(58, sy, RS[1], 6, ER, 0, { lagen: lag(58, sex) }), 'data-e="2,6"');
  ut += pil(102, sy, 150, sy, INK, 2.5, 'data-steg-pil="syre"');
  ut += grupp('syre-2', karnskiva(205, sy, 7) + ring(205, sy, RS[0], INK, BR) + ring(205, sy, RS[1], INK, BR) + pa(205, sy, RS[0], 2, -90) +
    AM.elektroner(205, sy, RS[1], 8, ER, 0, { lagen: lag(205, [...sex, 0, 180]), markera: { 6: GUL, 7: GUL } }), 'data-e="2,8" data-tar-upp="2"');
  ut += steg(58, 222, 1, 'Syre 2, 6', 'middle') + steg(205, 222, 2, '2, 8: L-skalet fullt', 'middle');
  // neon som jämförelse
  ut += linje(292, 12, 292, 220, INK, 1, 'data-del="delare"');
  ut += grupp('neon', karnskiva(368, 110, 7) + ring(368, 110, RS[0], INK, BR) + ring(368, 110, RS[1], INK, BR) + pa(368, 110, RS[0], 2, -90) + pa(368, 110, RS[1], 8, -67.5), 'data-e="2,8"');
  ut += txt(368, 166, '<tspan font-weight="bold">Neon</tspan> 2, 8', 'font-size="15" data-under="neon"');
  S2.skriv(F2('b3'), W, HH, 'Två rader. Natrium med fördelningen 2, 8, 1 lämnar sin yttersta elektron och får 2, 8. Syre med 2, 6 tar upp två elektroner och får 2, 8. Till höger en neonatom med 2, 8 som jämförelse.', ut);
}

// ---------- C1. Kärnorna i kol-12, syre-16 och väte-1 (struktur) ----------
// Tre kärnor utan elektroner. Räkneraden "6 protoner + 6 neutroner = 12" ryms inte på en rad i en tredjedel av
// spalten (14 enheter): den står på två rader, med samma ord.
const C1_KARNOR = [{ namn: 'Kol-12', p: 6, n: 6, x: 80 }, { namn: 'Syre-16', p: 8, n: 8, x: 220 }, { namn: 'Väte-1', p: 1, n: 0, x: 360 }];
{
  const HH = 160, cy = 48;
  let ut = '';
  for (const k of C1_KARNOR) {
    ut += grupp(k.namn, AM.karna(k.x, cy, k.p, k.n, 8), `data-p="${k.p}" data-n="${k.n}" data-e="0"`);
    ut += txt(k.x, 112, k.namn, `font-size="16" font-weight="bold" data-under="${k.namn}"`) + txt(k.x, 132, st(k.p, 'proton', 'protoner') + ' +', `font-size="15" data-under="${k.namn}"`) +
      txt(k.x, 150, `${st(k.n, 'neutron', 'neutroner')} = ${k.p + k.n}`, `font-size="15" data-under="${k.namn}"`);
  }
  S2.skriv(F2('c1'), W, HH, 'Tre atomkärnor. Kol-12 med 6 protoner och 6 neutroner. Syre-16 med 8 protoner och 8 neutroner. Väte-1 med en proton och ingen neutron.', ut);
}

// ---------- C2. Kol-12 och kol-14 jämförda (struktur) ----------
// Två kolatomer i skalmodellen (2, 4, som A3) och en tabell. Det som skiljer (neutroner och masstal hos kol-14, och kol-14:s två extra
// neutroner) i signaturfärgen; de extra neutronerna är de två yttersta i packningen.
{
  const HH = 228, cy = 86, X = [204, 340];
  let ut = '';
  [['Kol-12', 6, 6, {}], ['Kol-14', 6, 8, { markera: { 12: SIGN, 13: SIGN } }]].forEach(([namn, p, n, o], i) => {
    ut += txt(X[i], 18, namn, `font-size="16" font-weight="bold" data-rubrik="${namn}"`);
    ut += grupp(namn, skalatom(X[i], cy, p, n, [2, 4], o), `data-p="${p}" data-n="${n}" data-e="${p}"`);
  });
  ut += linje(40, 152, 400, 152, INK, 1, 'data-del="tabell"');
  [['protoner', 6, 6], ['elektroner', 6, 6], ['neutroner', 6, 8], ['masstal', 12, 14]].forEach(([r, a, b], j) => {
    const y = 172 + j * 18, skiljer = a !== b;
    ut += txt(44, y, r, 'font-size="15" text-anchor="start" data-tabellrad="' + r + '"');
    ut += txt(X[0], y, a, `font-size="15" data-tabell="Kol-12|${r}"`) + txt(X[1], y, b, `font-size="15" ${skiljer ? `fill="${SIGN}" font-weight="bold" ` : ''}data-tabell="Kol-14|${r}"`);
  });
  S2.skriv(F2('c2'), W, HH, 'Två kolatomer i skalmodellen, båda med två elektroner i det inre skalet och fyra i det yttre. Båda har 6 protoner och 6 elektroner. Kol-12 har 6 neutroner och masstalet 12. Kol-14 har 8 neutroner och masstalet 14. Skillnaden är markerad.', ut);
}

// ---------- C3. Vätets tre isotoper (struktur) ----------
const C3_ATOMER = [{ namn: 'Vanligt väte', iso: 'väte-1', n: 0, stab: 'stabil', x: 75 }, { namn: 'Deuterium', iso: 'väte-2', n: 1, stab: 'stabil', x: 220 }, { namn: 'Tritium', iso: 'väte-3', n: 2, stab: 'instabil', x: 365 }];
{
  const HH = 160, cy = 50;
  let ut = '';
  for (const a of C3_ATOMER) {
    // K-skalet med sin enda elektron överst, på samma radie som K-skalet i A3 och C2
    ut += grupp(a.iso, AM.banor(a.x, cy, [SKALR[0]]) + AM.karna(a.x, cy, 1, a.n, 8) + AM.elektroner(a.x, cy, SKALR[0], 1, ELR, -90), `data-p="1" data-n="${a.n}" data-e="1"`);
    ut += txt(a.x, 116, `<tspan font-weight="bold">${a.namn}</tspan>, ${a.iso}`, `font-size="14" data-under="${a.iso}"`) +
      txt(a.x, 134, `1 proton, ${st(a.n, 'neutron', 'neutroner')}`, `font-size="14" data-under="${a.iso}"`) + txt(a.x, 152, a.stab, `font-size="14" data-under="${a.iso}"`);
  }
  S2.skriv(F2('c3'), W, HH, 'Tre väteatomer, var och en med en elektron i det inre skalet. Vanligt väte har bara en proton i kärnan. Deuterium har en proton och en neutron. Tritium har en proton och två neutroner och är märkt instabil.', ut);
}

// ---------- D1. Kol-14 blir kväve-14 (förlopp, steg 1–3) ----------
// Samma lägen i alla tre kärnorna; bara den gulmarkerade partikeln byter typ (neutron → proton). Den markerade är den
// yttersta neutronen som ligger närmast snett upp åt höger, så att elektronen i steg 2 kan lämna kärnan åt det hållet.
{
  const HH = 182, cy = 58, rK = 7, X = [80, 220, 360];
  const pos = AM.packning(14, rK);
  const t1 = pos.map((q, i) => i < 12 ? (i % 2 === 0 ? 'p' : 'n') : 'n');                 // 6 protoner, 8 neutroner (som karna)
  const ytter = pos.map((q, i) => ({ i, q })).filter(({ q }) => q.dist > 1.8 * rK * 1.5);   // det yttre varvet (längre ut än de sex närmaste)
  // den yttersta partikeln närmast snett upp åt höger; är den en proton byter den typ med en yttre neutron (antalen står kvar)
  const m = ytter.slice().sort((a, b) => Math.abs(a.q.v - rad(-50)) - Math.abs(b.q.v - rad(-50)))[0].i;
  if (t1[m] === 'p') { const byt = ytter.map(x => x.i).filter(i => i !== m && t1[i] === 'n').pop(); t1[byt] = 'p'; t1[m] = 'n'; }
  const t2 = t1.map((t, i) => i === m ? 'p' : t);
  const ux = Math.cos(pos[m].v), uy = Math.sin(pos[m].v);
  let ut = '';
  ut += grupp('kol-14', AM.karna(X[0], cy, 6, 8, rK, { typer: t1, markera: { [m]: GUL } }), `data-p="6" data-n="8" data-e="0" data-markerad-index="${m}"`);
  ut += pil(122, cy, 180, cy, INK, 2.5, 'data-steg-pil="1"');
  const el = [X[1] + 58 * ux, cy + 58 * uy];
  ut += grupp('omvandling', AM.karna(X[1], cy, 7, 7, rK, { typer: t2, markera: { [m]: GUL } }) + pil(X[1] + 36 * ux, cy + 36 * uy, X[1] + 50 * ux, cy + 50 * uy, INK, 2, 'data-ut="1"') +
    elFria([el], 5) + txt(el[0] + 10, el[1] + 5, 'elektron', 'font-size="14" text-anchor="start" data-etikett="elektron"'), `data-p="7" data-n="7" data-e="1" data-lamnar="1" data-markerad-index="${m}"`);
  ut += pil(262, cy, 318, cy, INK, 2.5, 'data-steg-pil="2"');
  ut += grupp('kvave-14', AM.karna(X[2], cy, 7, 7, rK, { typer: t2, markera: { [m]: GUL } }), `data-p="7" data-n="7" data-e="0" data-markerad-index="${m}"`);
  // "6 protoner, 8 neutroner" ryms inte på en rad i en tredjedel av spalten: samma ord på två rader
  const rader = (x, id, r1, r2t) => txt(x, 135, r1, `font-size="15" data-under="${id}"`) + txt(x, 152, r2t, `font-size="15" data-under="${id}"`) + txt(x, 174, 'masstal 14', `font-size="15" data-under="${id}"`);
  ut += steg(X[0], 116, 1, 'Kol-14:', 'middle') + rader(X[0], 'kol-14', '6 protoner,', '8 neutroner');
  ut += steg(X[1], 116, 2, 'Neutronen blir', 'middle') + txt(X[1], 135, 'en proton', 'font-size="15"');
  ut += steg(X[2], 116, 3, 'Kväve-14:', 'middle') + rader(X[2], 'kvave-14', '7 protoner,', '7 neutroner');
  S2.skriv(F2('d1'), W, HH, 'Tre steg. 1: en kol-14-kärna med 6 protoner och 8 neutroner, en neutron markerad. 2: den markerade neutronen blir en proton och en elektron lämnar kärnan. 3: en kväve-14-kärna med 7 protoner och 7 neutroner.', ut);
}

// ---------- Kontroll: räknat ur de skrivna filerna ----------
const kontroll = [];
const kolla = (namn, ok, info) => kontroll.push({ namn, ok: !!ok, info });
const attr = (el, n) => { const m = el.match(new RegExp(`\\s${n}="([^"]*)"`)); return m ? m[1] : null; };
const TILLATNA = new Set([INK, SIGN, KOL, SYRE, VATE, VATSKA, GRA, GUL, VED, 'none'].map(s => s.toLowerCase()));
const ALLA = [['A1', FIL(1)], ['A2', FIL(2)], ['A3', FIL(3)], ['B1', FILX('b1')], ['B2', FILX('b2')], ['C1', FILX('c1')], ['C3', FILX('c3')]];
for (const [namn, fil] of ALLA) {
  const s = S.las(fil);
  const vb = s.match(/viewBox="0 0 (\d+) (\d+)"/);
  kolla(`${namn} mått`, +vb[1] === W && +vb[2] <= 260, `${vb[1]} × ${vb[2]}`);
  const storlekar = [...s.matchAll(/font-size="([\d.]+)"/g)].map(m => +m[1]);
  kolla(`${namn} minsta text`, Math.min(...storlekar) >= MINTEXT, `${Math.min(...storlekar)} enheter (${r2(Math.min(...storlekar) * 477 / 440)} px på Chromebook)`);
  const farger = [...s.matchAll(/(?:fill|stroke)="([^"]+)"/g)].map(m => m[1].toLowerCase()), utanfor = [...new Set(farger.filter(f => !TILLATNA.has(f)))];
  kolla(`${namn} palett`, utanfor.length === 0, utanfor.length ? `utanför: ${utanfor.join(', ')}` : `${new Set(farger).size} färger, alla i paletten${namn === 'A3' ? ` (+ vedens ${VED})` : ''}`);
  kolla(`${namn} platt`, !/<(linearGradient|radialGradient|filter|pattern)\b|opacity=/.test(s), 'inga gradienter, filter eller genomskinlighet');
  kolla(`${namn} transparent`, !/<rect[^>]*width="440"[^>]*fill="(?!none)/.test(s), 'ingen bakgrundsyta');
  if (/^[BC]/.test(namn)) kolla(`${namn} inte ordet molekyl`, !/molekyl/i.test(s), 'ordet införs i delkapitel 3');
}
// B1: lika många sockerpartiklar och lika många vattenpartiklar i alla tre rutorna (ordern: 12 och 28 är bildens val)
{
  const s = S.las(FILX('b1'));
  const n = [1, 2, 3].map(r => { const m = s.match(new RegExp(`<g data-ruta="${r}">([\\s\\S]*?)<\\/g>`))[1]; return { socker: (m.match(/data-partikel="socker"/g) || []).length, vatten: (m.match(/data-partikel="vatten"/g) || []).length }; });
  kolla('B1 socker lika i rutorna', n.every(x => x.socker === n[0].socker), n.map((x, i) => `ruta ${i + 1}: ${x.socker}`).join(', '));
  kolla('B1 vatten lika i rutorna', n.every(x => x.vatten === n[0].vatten), n.map((x, i) => `ruta ${i + 1}: ${x.vatten}`).join(', '));
  kolla('B1 inga partiklar utanför rutorna', (s.match(/data-partikel=/g) || []).length === n.reduce((a, x) => a + x.socker + x.vatten, 0), `${(s.match(/data-partikel=/g) || []).length} partiklar i filen`);
  const et = [...s.matchAll(/data-steg-etikett="(\d)"[^>]*><tspan[^>]*>(\d)<\/tspan> ([^<]+)<\/text>\n\s*<text[^>]*>([^<]+)</g)].map(m => `${m[2]} ${m[3]} ${m[4]}`);
  kolla('B1 etiketterna', et.join(' · ') === '1 Sockerbiten läggs i · 2 Partiklarna lossnar · 3 Sockret är utspritt', et.join(' · '));
}
// B2: vänster 3 syre och 6 väte i båda raderna, höger 2 kol och 4 syre i båda raderna
{
  const s = S.las(FILX('b2'));
  const rakna = (f, rd) => { const n = { C: 0, H: 0, O: 0 }; for (const m of s.matchAll(new RegExp(`<g data-falt="${f}" data-rad="${rd}"[^>]*>([\\s\\S]*?)<\\/g>`, 'g'))) for (const a of m[1].matchAll(/data-atom="(\w)"/g)) n[a[1]]++; return n; };
  const t = n => `C${n.C} H${n.H} O${n.O}`;
  const vo = rakna('vanster', 'ovre'), vn = rakna('vanster', 'nedre'), ho = rakna('hoger', 'ovre'), hn = rakna('hoger', 'nedre');
  kolla('B2 vänster: 3 syre och 6 väte i båda raderna', [vo, vn].every(n => n.O === 3 && n.H === 6 && n.C === 0), `övre ${t(vo)} · nedre ${t(vn)}`);
  kolla('B2 höger: 2 kol och 4 syre i båda raderna', [ho, hn].every(n => n.C === 2 && n.O === 4 && n.H === 0), `övre ${t(ho)} · nedre ${t(hn)}`);
  kolla('B2 inga atomer utanför raderna', (s.match(/data-atom=/g) || []).length === [vo, vn, ho, hn].reduce((a, n) => a + n.C + n.H + n.O, 0), `${(s.match(/data-atom=/g) || []).length} atomer i filen`);
  kolla('B2 ingen energi', !/data-energi|#e8c547/i.test(s), 'inget gult, inga energilinjer');
}
// C1: formeln i ordning, etiketterna i signaturfärg, formeln i #2d4a35, inga atomer
{
  const s = S.las(FILX('c1'));
  const termer = [...s.matchAll(/data-term="([^"]+)"/g)].map(m => m[1]).join(' ');
  kolla('C1 formeln', termer === 'kol + syrgas pil koldioxid', termer);
  const formelFarg = [...s.matchAll(/<(?:text|path)[^>]*data-term="[^"]+"[^>]*>/g)].map(m => (m[0].match(/(?:fill|stroke)="(#[0-9a-fA-F]+)"/) || [])[1]);
  const etikettFarg = [...s.matchAll(/<(?:text|line|path)[^>]*data-(?:etikett|klammer)="[^"]+"[^>]*>/g)].map(m => (m[0].match(/(?:fill|stroke)="(#[0-9a-fA-F]+)"/) || [])[1]);
  kolla('C1 färgerna', formelFarg.every(f => f === INK) && etikettFarg.every(f => f === SIGN), `formeln ${[...new Set(formelFarg)]}, etiketterna ${[...new Set(etikettFarg)]}`);
  kolla('C1 etiketterna', ['och', 'reagerar och bildar', 'utgångsämnen', 'produkt'].every(e => s.includes(`>${e}</text>`)), 'och · reagerar och bildar · utgångsämnen · produkt');
  kolla('C1 inga atomer', !/data-atom=/.test(s), 'struktur utan atomer');
}
// C3: lika många kol- och syreatomer på båda sidor om pilen, och inga tal i bilden
{
  const s = S.las(FILX('c3'));
  const rakna = sida => { const n = { C: 0, H: 0, O: 0 }; for (const m of s.matchAll(new RegExp(`<g data-sida="${sida}"[^>]*>([\\s\\S]*?)<\\/g>`, 'g'))) for (const a of m[1].matchAll(/data-atom="(\w)"/g)) n[a[1]]++; return n; };
  const v = rakna('vanster'), h = rakna('hoger');
  kolla('C3 samma antal på båda sidor', v.C === h.C && v.O === h.O && v.H === 0 && h.H === 0, `vänster C${v.C} O${v.O} · höger C${h.C} O${h.O}`);
  kolla('C3 inga tal i bilden', ![...s.matchAll(/>([^<]*)<\/text>/g)].some(m => /\d/.test(m[1])), 'inga siffror i texterna');
  kolla('C3 atomslag-raderna', (s.match(/>atomslag: kol, syre<\/text>/g) || []).length === 2, 'atomslag: kol, syre under båda sidorna');
}
// A1: varje grupp exakt ett syre och två väte; inget mönster
{
  const s = S.las(FIL(1));
  const grp = [...s.matchAll(/<g data-grupp="(\d+)" data-vridning="(\d+)">([\s\S]*?)<\/g>/g)].map(m => ({ nr: +m[1], v: +m[2], O: (m[3].match(/data-atom="O"/g) || []).length, H: (m[3].match(/data-atom="H"/g) || []).length,
    o: (() => { const c = m[3].match(/<circle[^>]*data-atom="O"[^>]*>/)[0]; return [+attr(c, 'cx'), +attr(c, 'cy')]; })() }));
  kolla('A1 antal grupper', grp.length === 12, `${grp.length} grupper`);
  kolla('A1 varje grupp 1 O + 2 H', grp.every(g => g.O === 1 && g.H === 2), grp.map(g => `${g.O}O${g.H}H`).join(' '));
  kolla('A1 atomer utanför grupper', (s.match(/data-atom=/g) || []).length === grp.length * 3, `${(s.match(/data-atom=/g) || []).length} atomer i filen`);
  const v = grp.map(g => g.v).sort((a, b) => a - b), minDiff = Math.min(...v.slice(1).map((x, i) => x - v[i]));
  kolla('A1 olika vridning', minDiff >= 8, `vridningar ${v.join('°, ')}° (minsta skillnad ${minDiff}°)`);
  // Ett mönster (gitter) betyder att riktningarna mellan grannar upprepas: den globala orienteringsordningen
  // ψk = |medelvärdet av e^(ik·θ)| över grannparen är 1 för ett hexagonalt (k = 6) eller kvadratiskt (k = 4) gitter och
  // nära 0 för oordnade lägen. Grannar: syreatomer närmare än 1,4 × medianavståndet till närmaste grupp.
  const avst = (a, b) => Math.hypot(a.o[0] - b.o[0], a.o[1] - b.o[1]);
  const nn = grp.map(g => Math.min(...grp.filter(h => h !== g).map(h => avst(g, h)))).sort((a, b) => a - b), median = nn[nn.length >> 1];
  const par = []; grp.forEach((g, i) => grp.slice(i + 1).forEach(h => { if (avst(g, h) < 1.4 * median) par.push(Math.atan2(h.o[1] - g.o[1], h.o[0] - g.o[0])); }));
  const psi = k => Math.hypot(...['cos', 'sin'].map(f => par.reduce((s, t) => s + Math[f](k * t), 0) / par.length));
  kolla('A1 inget mönster', psi(6) < 0.5 && psi(4) < 0.5, `ψ6 = ${r2(psi(6))}, ψ4 = ${r2(psi(4))} över ${par.length} grannpar (gitter: 1); avstånd till närmaste grupp ${r2(nn[0])}–${r2(nn[nn.length - 1])}`);
}
// A2: stegen 1–3 i ordning från vänster till höger, etiketterna, tre syremolekyler och gult bara för lågan och energin
{
  const s = S.las(FIL(2));
  const xMitt = nr => { const xs = [];
    for (const m of s.matchAll(new RegExp(`<g [^>]*data-steg="${nr}"[^>]*>([\\s\\S]*?)<\\/g>`, 'g'))) for (const el of m[1].match(/<(circle|ellipse|line|polygon|path)[^>]*>/g)) {
      if (/^<(circle|ellipse)/.test(el)) xs.push(+attr(el, 'cx')); else if (/^<line/.test(el)) xs.push(+attr(el, 'x1'), +attr(el, 'x2'));
      else if (/^<polygon/.test(el)) attr(el, 'points').split(' ').forEach(p => xs.push(+p.split(',')[0]));
      else for (const p of attr(el, 'd').matchAll(/[MLC ]\s*([\d.]+)[ ,]([\d.]+)/g)) xs.push(+p[1]); }
    return (Math.min(...xs) + Math.max(...xs)) / 2; };
  const fx = [1, 2, 3].map(xMitt);
  const et = [...s.matchAll(/data-steg-etikett="(\d)"[^>]*><tspan[^>]*>(\d)<\/tspan> ([^<]+)</g)].map(m => `${m[2]} ${m[3]}`);
  const under = [...s.matchAll(/data-under="(\d)"[^>]*>([^<]+)</g)].map(m => `${m[1]}: ${m[2]}`);
  kolla('A2 föremålen 1 → 3 vänster till höger', fx[0] < fx[1] && fx[1] < fx[2], `mitt i x: ved och syre ${r2(fx[0])}, lågan ${r2(fx[1])}, pilarna ${r2(fx[2])}`);
  kolla('A2 etiketterna', et.join(' · ') === '1 Ved och syre · 2 Förbränning · 3 Värme och ljus' && under.join(' · ') === '1: kemisk energi · 3: sprids ut i rummet', [...et, ...under].map(e => `"${e}"`).join(' · '));
  const par = [...s.matchAll(/<g data-steg="1" data-grupp="(syre-\d)">([\s\S]*?)<\/g>/g)].map(m => { const c = [...m[2].matchAll(/<circle[^>]*data-atom="O"[^>]*>/g)].map(e => e[0]);
    return { g: m[1], O: c.length, d: c.length === 2 ? Math.hypot(attr(c[0], 'cx') - attr(c[1], 'cx'), attr(c[0], 'cy') - attr(c[1], 'cy')) : 0, r: c.map(e => +attr(e, 'r')) }; });
  kolla('A2 tre par syreatomer kant i kant som i A3', par.length === 3 && par.every(p => p.O === 2 && Math.abs(p.d - 16) < 0.05 && p.r.every(r => r === 8.5)) && (s.match(/data-atom=/g) || []).length === 6 && !/pinne|data-molekyl/.test(s),
    par.map(p => `${p.g}: ${p.O} O, avstånd ${r2(p.d)}`).join(' · ') + ' · inga pinnar');
  const xs1 = [...s.matchAll(/<g [^>]*data-steg="1"[^>]*>([\s\S]*?)<\/g>/g)].flatMap(m => [...m[1].matchAll(/<(circle|ellipse)[^>]*>/g)].flatMap(e => { const cx = +attr(e[0], 'cx'), r = +(attr(e[0], 'r') || attr(e[0], 'rx')); return [cx - r, cx + r]; }));
  const mitt1 = (Math.min(...xs1) + Math.max(...xs1)) / 2, xu = +(s.match(/<text x="([\d.]+)"[^>]*data-under="1"/) || [])[1];
  kolla('A2 kemisk energi under både veden och syret', Math.abs(xu - mitt1) < 1, `etiketten x ${xu}, veden och syret ${r2(Math.min(...xs1))}–${r2(Math.max(...xs1))} (mitt ${r2(mitt1)})`);
  const gula = [...s.matchAll(/<[^>]*#e8c547[^>]*>/gi)].map(m => m[0]), lagaGul = /data-del="laga">\n\s*<path[^>]*#e8c547/i.test(s);
  kolla('A2 gult bara för lågan och energin', gula.length === 5 && lagaGul && gula.filter(e => /data-energi="varme-och-ljus"/.test(e)).length === 4, `${gula.length} gula element: lågan och ${gula.filter(e => /data-energi/.test(e)).length} pilar`);
}
// A3: lika många atomer av varje slag och lika många askkorn i båda rutorna, och räkneraden stämmer med det ritade
{
  const s = S.las(FIL(3));
  const rakna = ruta => { const n = { C: 0, H: 0, O: 0, aska: 0 }; for (const m of s.matchAll(new RegExp(`<g data-ruta="${ruta}"[^>]*>([\\s\\S]*?)<\\/g>`, 'g'))) for (const a of m[1].matchAll(/data-atom="(\w+)"/g)) n[a[1]]++; return n; };
  const fore = rakna('fore'), efter = rakna('efter');
  kolla('A3 före = efter', ['C', 'H', 'O', 'aska'].every(k => fore[k] === efter[k]), `före C${fore.C} H${fore.H} O${fore.O} aska${fore.aska} · efter C${efter.C} H${efter.H} O${efter.O} aska${efter.aska}`);
  kolla('A3 värdena enligt ordern', fore.C === 2 && fore.H === 4 && fore.O === 6 && fore.aska === 3, 'kol 2, väte 4, syre 6, askkorn 3');
  for (const ruta of ['fore', 'efter']) {
    const n = rakna(ruta), rader = [...s.matchAll(new RegExp(`data-rakning="${ruta}"[^>]*>([^<]+)<`, 'g'))].map(m => m[1]).join(' · ');
    const tal = Object.fromEntries([...rader.matchAll(/(Kol|Väte|Syre|Askkorn): (\d+)/g)].map(m => [m[1], +m[2]]));
    kolla(`A3 räkneraden (${ruta})`, tal.Kol === n.C && tal.Väte === n.H && tal.Syre === n.O && tal.Askkorn === n.aska, rader);
  }
  const allaAtomer = (s.match(/data-atom=/g) || []).length;
  kolla('A3 inga atomer utanför rutornas grupper', allaAtomer === Object.values(fore).concat(Object.values(efter)).reduce((a, b) => a + b), `${allaAtomer} atomer i filen`);
  // grupperna: vedens 2 × (1 C, 2 H, 1 O), 2 × O₂, 2 × CO₂, 2 × H₂O
  const g = [...s.matchAll(/<g data-ruta="\w+" data-grupp="([\w-]+)">([\s\S]*?)<\/g>/g)].map(m => `${m[1]}:` + ['C', 'H', 'O'].map(t => (m[2].match(new RegExp(`data-atom="${t}"`, 'g')) || []).length + t).join(''));
  kolla('A3 grupperna', true, g.filter(x => !/aska/.test(x)).join(' '));
}
// ---------- Kontroll, delkapitel 2 ----------
{
  const TILL2 = new Set([INK, SIGN, VED, GUL, VATE, GRA, AM.F.proton, AM.F.neutron, AM.F.elektron, AM.F.bana, '#fff', 'none'].map(s => s.toLowerCase()));
  for (const [namn, fil] of ['a1', 'a2', 'a3', 'b1', 'b2', 'b3', 'c1', 'c2', 'c3', 'd1', 'd2', 'd3'].map(id => [`m2-${id.toUpperCase()}`, F2(id)])) {
    const s = S2.las(fil), vb = s.match(/viewBox="0 0 (\d+) (\d+)"/);
    kolla(`${namn} mått`, +vb[1] === W && +vb[2] <= 260, `${vb[1]} × ${vb[2]}`);
    const st = Math.min(...[...s.matchAll(/font-size="([\d.]+)"/g)].map(m => +m[1]));
    kolla(`${namn} minsta text`, st >= MINTEXT, `${st} enheter (${r2(st * 477 / 440)} px på Chromebook)`);
    const utanfor = [...new Set([...s.matchAll(/(?:fill|stroke)="([^"]+)"/g)].map(m => m[1].toLowerCase()).filter(f => !TILL2.has(f)))];
    kolla(`${namn} palett`, !utanfor.length, utanfor.length ? `utanför: ${utanfor.join(', ')}` : 'alla i paletten (atomfärgerna ur atommodeller.js)');
    kolla(`${namn} platt`, !/<(linearGradient|radialGradient|filter|pattern)\b/.test(s) && (s.match(/opacity=/g) || []).length === (namn === 'm2-D3' ? 1 : 0), 'inga gradienter eller filter; tonad fyllning bara i D3:s trädkrona (som k1-a10)');
    kolla(`${namn} inte ordet molekyl eller jon`, !/molekyl|\bjon/i.test(s), 'molekyl införs i delkapitel 3, jon i delkapitel 5');
  }
  // B2: protoner, neutroner och elektroner per atom och skal, räknade ur filen och jämförda med texten under atomen
  const s = S2.las(F2('b2'));
  for (const a of B2_ATOMER) {
    const g = s.match(new RegExp(`<g data-atomslag="${a.namn}"[^>]*>([\\s\\S]*?)<\\/g>`))[1];
    const p = (g.match(/class="proton"/g) || []).length, n = (g.match(/class="neutron"/g) || []).length;
    const perSkal = [...new Set([...g.matchAll(/data-bana="(\d+)"/g)].map(m => +m[1]))].sort((x, y) => x - y).map(R => (g.match(new RegExp(`class="elektron" data-bana="${R}"`, 'g')) || []).length);
    const under = [...s.matchAll(new RegExp(`data-under="${a.namn}"[^>]*>([\\s\\S]*?)</text>`, 'g'))].map(m => m[1].replace(/<[^>]+>/g, '')).join(' · ');
    const tUnder = under.match(/(\d+(?:, \d+)*) · (\d+) protoner/);
    kolla(`m2-B2 ${a.namn}`, p === a.p && perSkal.join(', ') === a.skal.join(', ') && tUnder && tUnder[1] === perSkal.join(', ') && +tUnder[2] === p && (s.match(/class="bana"/g) || []).length === 5,
      `${p} protoner, ${n} neutroner, elektroner ${perSkal.join(', ')} (summa ${perSkal.reduce((x, y) => x + y, 0)}) · under: "${under}"`);
  }
  // Atombilderna: varje grupp räknas om ur filen (protoner, neutroner, elektroner, markeringar) och jämförs med de
  // väntade antalen och med texten i bilden
  const grupper = id => [...S2.las(F2(id)).matchAll(/<g data-figurdel="([^"]+)" ([^>]*)>([\s\S]*?)\n  <\/g>/g)].map(m => {
    const a = n => { const x = m[2].match(new RegExp(`data-${n}="([^"]*)"`)); return x ? x[1] : null; };
    const c = k => (m[3].match(new RegExp(`class="${k}"`, 'g')) || []).length;
    const perBana = [...new Set([...m[3].matchAll(/class="elektron" data-bana="(\d+)"/g)].map(x => +x[1]))].filter(R => R > 0).sort((x, y) => x - y)
      .map(R => (m[3].match(new RegExp(`class="elektron" data-bana="${R}"`, 'g')) || []).length);
    return { namn: m[1], p: c('proton'), n: c('neutron'), e: c('elektron'), fria: (m[3].match(/class="elektron" data-bana="0"/g) || []).length, perBana,
      mark: [...m[3].matchAll(/class="markering" data-markerad="(\w+)"/g)].map(x => x[1]), vp: a('p'), vn: a('n'), ve: a('e'), attr: a };
  });
  const texter = (id, sel) => [...S2.las(F2(id)).matchAll(new RegExp(`<text[^>]*${sel}[^>]*>([\\s\\S]*?)</text>`, 'g'))].map(m => m[1].replace(/<[^>]+>/g, '').trim());
  const tx = g => `${g.p}p ${g.n}n ${g.e}e`;
  const pnOk = g => (g.vp === null || g.p === +g.vp) && (g.vn === null || g.n === +g.vn);
  {
    const [li] = grupper('a1');
    kolla('m2-A1 litium', li.p === 3 && li.n === 4 && li.perBana.join() === '2,1', `${tx(li)}, elektroner inre/yttre ${li.perBana.join(' / ')}`);
    const a2 = grupper('a2');
    kolla('m2-A2 lika och olika', a2[0].p === 2 && a2[0].e === 0 && a2[1].p === 1 && a2[1].e === 1 && (S2.las(F2('a2')).match(/data-pil="bort"/g) || []).length === 4 && (S2.las(F2('a2')).match(/data-pil="mot"/g) || []).length === 4,
      `vänster ${tx(a2[0])} (pilar bort), höger ${tx(a2[1])} (pilar mot)`);
  }
  for (const g of grupper('a3')) {
    const kt = texter('a3', `data-karntext="${g.namn}"`)[0], un = texter('a3', `data-under="${g.namn}"`), a = A3_ATOMER.find(x => x.namn === g.namn);
    kolla(`m2-A3 ${g.namn}`, pnOk(g) && g.e === g.p && g.fria === 0 && g.perBana.join(', ') === a.skal.join(', ') && parseInt(kt) === g.p && un[1] === `atomnummer ${g.p}` && un[2] === a.sym,
      `${tx(g)} · skalen ${g.perBana.join(', ')} · "${kt}" · under: ${un.join(' / ')}`);
  }
  {
    const s = S2.las(F2('b1'));
    kolla('m2-B1 fyra skal utan elektroner', (s.match(/data-skal="[KLMN]"/g) || []).length === 4 && !/class="elektron"/.test(s) && texter('b1', 'data-skalnamn').join('') === 'KLMN',
      `skal ${texter('b1', 'data-skalnamn').join(', ')} · lista: ${texter('b1', 'data-lista').join(' · ')}`);
  }
  {
    const g = Object.fromEntries(grupper('b3').map(x => [x.namn, x]));
    const et = texter('b3', 'data-steg-etikett').join(' · ');
    kolla('m2-B3 natrium', g['natrium-1'].perBana.join(', ') === '2, 8, 1' && g['natrium-1'].mark.join() === 'elektron' && g['natrium-2'].perBana.join(', ') === '2, 8' && g['natrium-2'].fria === 1 && g['natrium-2'].mark.join() === 'elektron' && et.includes('Natrium 2, 8, 1'),
      `steg 1 ${g['natrium-1'].perBana.join(', ')} (gul: ${g['natrium-1'].mark.length}) · steg 2 ${g['natrium-2'].perBana.join(', ')} + ${g['natrium-2'].fria} som lämnat (gul)`);
    kolla('m2-B3 syre', g['syre-1'].perBana.join(', ') === '2, 6' && g['syre-1'].mark.length === 0 && g['syre-2'].perBana.join(', ') === '2, 8' && g['syre-2'].mark.length === 2 && et.includes('Syre 2, 6'),
      `steg 1 ${g['syre-1'].perBana.join(', ')} · steg 2 ${g['syre-2'].perBana.join(', ')} (gula: ${g['syre-2'].mark.length})`);
    kolla('m2-B3 neon och valensskalen', g.neon.perBana.join(', ') === '2, 8' && texter('b3', 'data-under="neon"')[0] === 'Neon 2, 8' && (S2.las(F2('b3')).match(/data-valensskal="(\w)"/g) || []).join() === 'data-valensskal="M",data-valensskal="L"',
      `neon ${g.neon.perBana.join(', ')} · valensskal i signaturfärg: natrium M, syre L · etiketter: ${et}`);
  }
  for (const g of grupper('c1')) {
    const un = texter('c1', `data-under="${g.namn}"`), k = C1_KARNOR.find(x => x.namn === g.namn);
    kolla(`m2-C1 ${g.namn}`, pnOk(g) && g.e === 0 && parseInt(un[1]) === g.p && parseInt(un[2]) === g.n && +un[2].split('= ')[1] === g.p + g.n && un[0].endsWith('-' + (g.p + g.n)),
      `${tx(g)} · under: ${un.join(' / ')}`);
  }
  for (const g of grupper('c2')) {
    const tab = r => +texter('c2', `data-tabell="${g.namn}\\|${r}"`)[0];
    kolla(`m2-C2 ${g.namn}`, pnOk(g) && g.e === g.p && tab('protoner') === g.p && tab('elektroner') === g.e && tab('neutroner') === g.n && tab('masstal') === g.p + g.n &&
      g.mark.length === (g.namn === 'Kol-14' ? 2 : 0) && g.mark.every(x => x === 'neutron') && g.fria === 0 && g.perBana.join(', ') === '2, 4',
      `${tx(g)} · skalen ${g.perBana.join(', ')} · tabellen ${['protoner', 'elektroner', 'neutroner', 'masstal'].map(tab).join(', ')} · markerade: ${g.mark.length ? g.mark.length + ' neutroner' : 'inga'}`);
  }
  for (const g of grupper('c3')) {
    const un = texter('c3', `data-under="${g.namn}"`);
    kolla(`m2-C3 ${g.namn}`, pnOk(g) && g.p === 1 && g.e === 1 && g.fria === 0 && g.perBana.join() === '1' && un[1] === `1 proton, ${st(g.n, 'neutron', 'neutroner')}` && un[0].endsWith(g.namn) && +g.namn.split('-')[1] === 1 + g.n,
      `${tx(g)} · under: ${un.join(' / ')}`);
  }
  {
    const g = Object.fromEntries(grupper('d1').map(x => [x.namn, x])), idx = new Set(Object.values(g).map(x => x.attr('markerad-index')));
    const tal = t => t.match(/(\d+) protoner, (\d+) neutroner/).slice(1).map(Number);
    const k1 = tal(texter('d1', 'data-under="kol-14"').join(' ')), k3 = tal(texter('d1', 'data-under="kvave-14"').join(' '));
    kolla('m2-D1 steg 1 kol-14', g['kol-14'].p === 6 && g['kol-14'].n === 8 && g['kol-14'].p + g['kol-14'].n === 14 && k1.join() === '6,8' && g['kol-14'].mark.join() === 'neutron', `${tx(g['kol-14'])} (${g['kol-14'].p + g['kol-14'].n} kärnpartiklar), text ${k1.join('/')}, markerad: ${g['kol-14'].mark}`);
    kolla('m2-D1 steg 2', g.omvandling.p === 7 && g.omvandling.n === 7 && g.omvandling.fria === 1 && g.omvandling.mark.join() === 'proton', `${tx(g.omvandling)} (elektronen lämnar), markerad: ${g.omvandling.mark}`);
    kolla('m2-D1 steg 3 kväve-14', g['kvave-14'].p === 7 && g['kvave-14'].n === 7 && g['kvave-14'].p + g['kvave-14'].n === 14 && k3.join() === '7,7' && g['kvave-14'].mark.join() === 'proton', `${tx(g['kvave-14'])} (${g['kvave-14'].p + g['kvave-14'].n} kärnpartiklar), text ${k3.join('/')}, markerad: ${g['kvave-14'].mark}`);
    kolla('m2-D1 samma partikel markerad i alla steg', idx.size === 1, `index ${[...idx].join()}`);
    kolla('m2-D1 masstal 14 under steg 1 och 3', texter('d1', 'data-under').filter(t => t === 'masstal 14').length === 2, texter('d1', 'data-under').join(' · '));
  }
  // D2: staplarnas höjd i förhållandet 1 000 : 500 : 250 : 125, värdena ovanför stämmer med staplarna
  const d2 = S2.las(F2('d2'));
  const stp = [...d2.matchAll(/<rect[^>]*height="([\d.]+)"[^>]*data-stapel="(\d+)"/g)].map(m => ({ h: +m[1], v: +m[2] }));
  kolla('m2-D2 staplarna proportionella', stp.length === 4 && stp.every(x => Math.abs(x.h / stp[0].h - x.v / 1000) < 1e-9), stp.map(x => `${x.v}: ${x.h}`).join(' · '));
  const varden = [...d2.matchAll(/data-varde="\d+"[^>]*>([^<]+)</g)].map(m => m[1]).join(' · '), tider = [...d2.matchAll(/data-tid="\d+"[^>]*>([^<]+)</g)].map(m => m[1]).join(' · ');
  kolla('m2-D2 värden och tider', varden === '1 000 · 500 · 250 · 125' && tider === '0 år · 5 700 år · 11 400 år · 17 100 år', `${varden} | ${tider}`);
  // D3: fyllningen full, full, halv, en fjärdedel av ramen
  const d3 = S2.las(F2('d3'));
  const fyll = [...d3.matchAll(/width="([\d.]+)"[^>]*data-andel=/g)].map(m => +m[1]), ram = [...d3.matchAll(/width="([\d.]+)"[^>]*data-stapelram=/g)].map(m => +m[1]);
  kolla('m2-D3 staplarna full, full, halv, fjärdedel', fyll.length === 4 && fyll.every((f, i) => Math.abs(f / ram[i] - [1, 1, 0.5, 0.25][i]) < 1e-9), fyll.map((f, i) => `${f}/${ram[i]}`).join(' · '));
  const et = [...d3.matchAll(/data-steg-etikett="(\d)"[^>]*><tspan[^>]*>(\d)<\/tspan> ([^<]+)<\/text>\n\s*<text[^>]*>([^<]+)</g)].map(m => `${m[2]} ${m[3]} ${m[4]}`);
  kolla('m2-D3 etiketterna', et.join(' · ') === '1 Trädet lever · 2 Trädet dör · 3 Efter 5 700 år · 4 Efter 11 400 år', et.join(' · '));
}
// ==================== Delkapitel 3 Grundämnen, molekyler och kemiska föreningar (arbetsordern Kap1-D3, 2026-12-08) ====================
// m3-a1  Vad siffrorna i H₂O och CO₂ betyder (struktur)                Standard + Enkel, molekyl
// m3-a2  Fyra grundämnen (struktur)                                    Standard + Enkel, grundamne
// m3-a4  Syremolekylen och vattenmolekylen (struktur)                  Standard + Enkel, forening
// m3-b1  Metaller leder ström (struktur)                               Standard + Enkel, metaller
// m3-b2  Svavel, kisel och grafit (struktur, jämförelse)               Standard + Enkel, icke-metaller
// m3-b3  Vanliga kemiska beteckningar (struktur)                       Standard + Enkel, beteckningar
// m3-c1  Vattenmolekylen som pinn-kul-modell och kalottmodell          Standard + Enkel, modeller
// m3-c3  Räkneorden i namnen (struktur)                                Standard + Enkel, namn
// m3-d1  Från ord till formel (struktur)                               Standard + Enkel, formler
// m3-d2  Så balanseras väte + syre → vatten (förlopp, steg 1–3)        Standard + Enkel, balansera
// m3-d3  Massan före och efter är lika (struktur)                      Standard + Enkel, formelmassa
// (m3-a3 och m3-c2 är AI-bilder som Joachim levererar: nyckla-gron.js.)
// Sökvägen kapitel/materia/delkapitel/grundamnen-molekyler/ enligt ordern. Molekylerna ritas med atommodeller.js
// (molekyl, molekylAtomer, atomKula) som pinn-kul-modeller: en grå pinne per bunden atom, också vid dubbel- och
// trippelbindning (texten C: "en pinne mellan kulorna"; bindningarnas antal hör till strukturformeln, C2). Kalott bara i C1.
// Strömkretsen (B1, B2) med batteriet och lampan som i den tidigare m1-a2, ficklampan (git-historiken) (grått batteri, lampa i #e8c547 med raka gula strålar).
// Provets färger: koppar #C88033 (KOMPONENTER 9.1), svavel #d4c04a (Salter), kisel grått #8A8A8A, grafit som kol #3a3a3a.
const UT3 = path.join(__dirname, '..', 'kapitel', 'materia', 'delkapitel', 'grundamnen-molekyler', 'img');
const S3 = skrivare(UT3), F3 = id => `m3-${id}.svg`;
const KOPPAR = '#C88033';
const { SUBT, rekt } = require('./lib-svg-bokstav.js');
// formel som SVG-text: index i 0,7 em, baslinjen 0,22 av teckengraden ned och tillbaka före nästa vanliga tecken
// (absoluta dy, så att baslinjen inte vandrar); «…» i signaturfärg och fetstil (bara tecken utan index)
function fsvg(s, F) {
  const d = r2(F * 0.22), seg = [];
  let mark = false;
  for (const c of s) {
    if (c === '«') { mark = true; continue; } if (c === '»') { mark = false; continue; }
    const sub = !!SUBT[c], t = SUBT[c] || c, f = seg[seg.length - 1];
    if (f && f.sub === sub && f.mark === mark) f.t += t; else seg.push({ t, sub, mark });
  }
  let nere = false;
  return seg.map(x => { const a = [];
    if (x.sub) { a.push('font-size="0.7em"'); if (!nere) a.push(`dy="${d}"`); nere = true; } else if (nere) { a.push(`dy="${-d}"`); nere = false; }
    if (x.mark) a.push(`fill="${SIGN}" font-weight="bold" data-markerad="1"`);
    return a.length ? `<tspan ${a.join(' ')}>${x.t}</tspan>` : x.t; }).join('');
}
const ftxt = (x, y, s, F, extra = '') => txt(x, y, fsvg(s, F), `font-size="${F}" ${extra}`);
// geometri för kontrollerna
const avstSeg = (p, q, c) => { const dx = q[0] - p[0], dy = q[1] - p[1], t = Math.max(0, Math.min(1, ((c[0] - p[0]) * dx + (c[1] - p[1]) * dy) / (dx * dx + dy * dy))); return Math.hypot(p[0] + t * dx - c[0], p[1] + t * dy - c[1]); };
const korsar = (p, q, r, s) => { const d = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); return d(p, q, r) * d(p, q, s) < 0 && d(r, s, p) * d(r, s, q) < 0; };
// en rak linje eller en kvadratisk kurva som punktföljd
const kurva = (p, k, q, n = 40) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t; return [u * u * p[0] + 2 * u * t * k[0] + t * t * q[0], u * u * p[1] + 2 * u * t * k[1] + t * t * q[1]]; });
const kant = (fran, a, extra = 2) => { const dx = a.x - fran[0], dy = a.y - fran[1], l = Math.hypot(dx, dy); return [a.x - dx / l * (a.r + extra), a.y - dy / l * (a.r + extra)]; };

// ---------- A1. Vad siffrorna i H₂O och CO₂ betyder (struktur) ----------
// Formeln överst i stor text, uppdelad i sina delar (H₂ | O, C | O₂) som var sin text, så att delarnas spann är kända.
// Tunna linjer från varje del till atomerna den gäller. Vattnet vrids så att raka linjer når atomerna utan att korsa
// varandra eller passera en annan atom (sökning nedan). Koldioxiden är rak: från ovan ligger kolatomen alltid mellan
// syreatomerna, så raka linjer från "C" och "O₂" måste korsas – den står lodrätt och nås med två bågar, kolet från
// vänster och den nedre syreatomen från höger.
const M3A1 = (() => {
  const FS = 36, YF = 46, Y0 = YF + 9, SK = 14.5;
  const em = { H: 0.76, O: 0.75, C: 0.66, '₂': 0.385 };                     // ungefärliga bredder i Georgia (em)
  const bredd = s => [...s].reduce((a, c) => a + em[c] * FS, 0);
  const delar = (cx, d1, d2) => { const w1 = bredd(d1), w2 = bredd(d2), xm = cx - (w2 - w1) / 2;
    return [{ t: d1, x0: xm - w1, x1: xm }, { t: d2, x0: xm, x1: xm + w2 }]; };
  const vatten = { cx: 110, delar: delar(110, 'H₂', 'O') }, kold = { cx: 330, delar: delar(330, 'C', 'O₂') };
  // vattnet: sök vridning och läge
  const start = (del, a) => [Math.max(del.x0 + 4, Math.min(del.x1 - 4, a.x)), Y0];
  let bast = null;
  for (let v = 0; v < 360; v += 2.5) for (let ox = 80; ox <= 140; ox += 2) for (let oy = 112; oy <= 150; oy += 2) {
    const at = AM.molekylAtomer('H2O', ox, oy, { skala: SK, vrid: v });
    if (Math.min(...at.map(a => a.y - a.r)) < Y0 + 26 || Math.max(...at.map(a => a.y + a.r)) > 176) continue;
    const L = [[0, 1], [0, 2], [1, 0]].map(([d, i]) => { const p = start(vatten.delar[d], at[i]); return { p, q: kant(p, at[i]), i }; });
    let min = 1e9, x = false;
    for (const l of L) at.forEach((a, k) => { if (k !== l.i) min = Math.min(min, avstSeg(l.p, l.q, [a.x, a.y]) - a.r); });
    for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) if (korsar(L[i].p, L[i].q, L[j].p, L[j].q)) x = true;
    for (const l of L) for (const k of [1, 2]) if (l.i !== 0 && l.i !== k && korsar(l.p, l.q, [at[0].x, at[0].y], [at[k].x, at[k].y])) x = true;
    if (x) continue;
    const p = Math.min(min, 12) - Math.abs(ox - 110) * 0.15;
    if (!bast || p > bast.p) bast = { p, v, ox, oy };
  }
  vatten.vrid = bast.v; vatten.o = [bast.ox, bast.oy];
  return { FS, YF, Y0, SK, vatten, kold, start };
})();
{
  const { FS, YF, Y0, SK, vatten, kold, start } = M3A1, HH = 214;
  let ut = '';
  const pek = (pts, del, till) => `  <path class="pekare" data-del="${del}" data-till="${till}" d="M${pts.map(p => r2(p[0]) + ' ' + r2(p[1])).join('L')}" fill="none" stroke="${INK}" stroke-width="1.2" stroke-linecap="round"/>\n`;
  // vattnet
  const va = AM.molekylAtomer('H2O', vatten.o[0], vatten.o[1], { skala: SK, vrid: vatten.vrid });
  [[0, 1], [0, 2], [1, 0]].forEach(([d, i]) => { const p = start(vatten.delar[d], va[i]); ut += pek([p, kant(p, va[i])], vatten.delar[d].t, i); });
  ut += AM.molekyl(vatten.o[0], vatten.o[1], 'H2O', { skala: SK, vrid: vatten.vrid, extra: 'data-kolumn="H2O"' });
  // koldioxiden lodrätt: O överst, C, O nederst
  const KX = kold.cx, KY = 132, ko = AM.molekylAtomer('CO2', KX, KY, { skala: SK, vrid: 90 });   // ko[0] C, ko[1] O överst, ko[2] O nederst
  const [dC, dO] = kold.delar;
  const pC = [dC.x0 + (dC.x1 - dC.x0) * 0.45, Y0], qC = [ko[0].x - ko[0].r - 2, ko[0].y];
  ut += pek(kurva(pC, [pC[0] - 6, qC[1] - 4], qC), 'C', 0);
  const pO1 = [Math.max(dO.x0 + 4, Math.min(dO.x1 - 4, ko[1].x)), Y0], pO2 = [dO.x1 - 6, Y0], qO2 = [ko[2].x + ko[2].r + 2, ko[2].y];
  ut += pek([pO1, kant(pO1, ko[1])], 'O₂', 1) + pek(kurva(pO2, [pO2[0] + 22, qO2[1] - 10], qO2), 'O₂', 2);
  ut += AM.molekyl(KX, KY, 'CO2', { skala: SK, vrid: 90, extra: 'data-kolumn="CO2"' });
  // formlerna (delarna som var sin text) och raderna under molekylerna
  for (const k of [vatten, kold]) {
    const [a, b] = k.delar;
    ut += ftxt(a.x1, YF, a.t, FS, `text-anchor="end" data-formeldel="${a.t}"`) + ftxt(b.x0, YF, b.t, FS, `text-anchor="start" data-formeldel="${b.t}"`);
  }
  ut += txt(110, 204, '2 väte + 1 syre', 'font-size="16" data-rakning="H2O"') + txt(330, 204, '1 kol + 2 syre', 'font-size="16" data-rakning="CO2"');
  S3.skriv(F3('a1'), W, HH, 'Formlerna H₂O och CO₂ med molekylerna under. Linjer visar att H₂ är två väteatomer och O en syreatom i vatten, och att C är en kolatom och O₂ två syreatomer i koldioxid.', ut);
}

// ---------- A2. Fyra grundämnen (struktur) ----------
// Fyra rutor: tre molekyler i varje gasruta (olika vridning, som i en gas), järnet som ett utsnitt av tätt packade atomer
// i rader (bara hela atomer). Under rutan namnet och formeln, under alla fyra den gemensamma raden.
const A2_RUTOR = [{ namn: 'syre', f: 'O₂', m: 'O2' }, { namn: 'väte', f: 'H₂', m: 'H2' }, { namn: 'kväve', f: 'N₂', m: 'N2' }, { namn: 'järn', f: 'Fe', m: null }];
{
  const HH = 186, B = 96, X0 = 10, G = 12, Y = 6, SK = 9;
  let ut = '';
  A2_RUTOR.forEach((r, i) => {
    const x = X0 + i * (B + G), cx = x + B / 2;
    ut += `  <g data-ruta="${r.namn}">\n` + rekt(x, Y, B, B, 'none', `rx="6" stroke="${INK}" stroke-width="1.2" data-ram="1"`);
    if (r.m) [[30, 27, 20], [67, 50, -35], [33, 74, 70]].forEach(([dx, dy, v]) => { ut += AM.molekyl(x + dx, Y + dy, r.m, { skala: SK, vrid: v }); });
    else { const rr = AM.ATOMRADIE.Fe * SK, dy = 2 * rr * Math.sqrt(3) / 2;
      for (let j = 0; j < 5; j++) for (let k = 0; k < 4; k++) ut += AM.atomKula(x + 8 + rr + k * 2 * rr + (j % 2) * rr, Y + 6 + rr + j * dy, 'Fe', rr); }
    ut += '  </g>\n';
    ut += txt(cx, Y + B + 20, r.namn, `font-size="15" font-weight="bold" data-namn="${r.namn}"`) + ftxt(cx, Y + B + 40, r.f, 16, `data-formel="${r.namn}"`);
  });
  ut += txt(220, 172, 'ett atomslag i varje', 'font-size="15" data-gemensam="1"');
  S3.skriv(F3('a2'), W, HH, 'Fyra rutor. Syre som molekyler av två syreatomer, väte som två väteatomer, kväve som två kväveatomer och järn som tätt packade järnatomer. Alla innehåller bara ett atomslag.', ut);
}

// ---------- A4. Syremolekylen och vattenmolekylen (struktur) ----------
// Samma innehåll som Repetitionens grundamne-forening.webp, ritat om (benvit bakgrund syns mot boksidan): stora kulor,
// syremolekylen till vänster, vattenmolekylen (väteatomerna nedåt i vinkel) till höger. Etiketten på två rader.
{
  const HH = 172, SK = 22;
  let ut = AM.molekyl(110, 72, 'O2', { skala: SK, extra: 'data-sida="vanster"' }) + AM.molekyl(330, 58, 'H2O', { skala: SK, extra: 'data-sida="hoger"' });
  ut += txt(110, 140, 'grundämne:', 'font-size="16" font-weight="bold" data-etikett="vanster"') + txt(110, 159, 'ett atomslag', 'font-size="16" data-etikett="vanster"');
  ut += txt(330, 140, 'kemisk förening:', 'font-size="16" font-weight="bold" data-etikett="hoger"') + txt(330, 159, 'två atomslag', 'font-size="16" data-etikett="hoger"');
  S3.skriv(F3('a4'), W, HH, 'Till vänster en syremolekyl, två lika stora röda syreatomer sammanbundna. Till höger en vattenmolekyl, en röd syreatom med två mindre vita väteatomer i en vinkel.', ut);
}

// ---------- Strömkretsen (B1, B2) ----------
// Ledningen som en rektangel: lampan mitt på överkanten, batteriet till vänster på underkanten, två klämmor till höger
// på underkanten med provet mellan sig. ljus: 0 släckt (ljus lampa, inga strålar), 1 svagt (tre korta strålar), 2 lyser
// (fem långa). s skalar allt utom linjebredderna.
function krets(cx, top, bot, halv, prov, ljus, s) {
  const xl = cx - halv, xr = cx + halv, bx = xl + 0.18 * halv, bw = 50 * s, tA = cx + 0.15 * halv, tB = cx + 0.62 * halv, kl = 14 * s;
  const ly = top - 23 * s, lr = 13 * s;
  let ut = `  <g data-krets="${prov}" data-ljus="${ljus}">\n`;
  // ledningen: från lampans vänstra sida runt vänsterkanten till batteriet, från batteriets pol till klämma A, från klämma B runt högerkanten till lampan
  ut += `  <path d="M${r2(cx - 9 * s)} ${top}H${r2(xl)}V${bot}H${r2(bx)}M${r2(bx + bw + 6 * s)} ${bot}H${r2(tA - kl)}M${r2(tB + kl)} ${bot}H${r2(xr)}V${top}H${r2(cx + 9 * s)}" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round" data-del="ledning"/>\n`;
  ut += `  <rect x="${r2(bx)}" y="${r2(bot - 10 * s)}" width="${r2(bw)}" height="${r2(20 * s)}" rx="${r2(3 * s)}" fill="${GRA}" stroke="${INK}" stroke-width="1.5" data-del="batteri"/>\n` +
    `  <rect x="${r2(bx + bw)}" y="${r2(bot - 5 * s)}" width="${r2(6 * s)}" height="${r2(10 * s)}" fill="${GRA}" stroke="${INK}" stroke-width="1.5" data-del="batteri"/>\n`;
  // klämmorna: käftar som pekar mot provet
  const kaft = (t, rikt) => `  <polygon points="${[[t - rikt * kl, bot - 6 * s], [t, bot - 2.5 * s], [t, bot + 2.5 * s], [t - rikt * kl, bot + 6 * s]].map(p => r2(p[0]) + ',' + r2(p[1])).join(' ')}" fill="${INK}" data-del="klamma"/>\n`;
  ut += kaft(tA, 1) + kaft(tB, -1);
  // provet mellan klämmorna
  const pw = tB - tA;
  if (prov === 'koppar') ut += `  <path d="M${r2(tA)} ${bot}H${r2(tB)}" stroke="${INK}" stroke-width="${r2(6 * s)}" stroke-linecap="butt" data-del="prov"/>\n  <path d="M${r2(tA)} ${bot}H${r2(tB)}" stroke="${KOPPAR}" stroke-width="${r2(3.6 * s)}" stroke-linecap="butt" data-del="prov"/>\n`;
  else if (prov === 'grafit') ut += `  <rect x="${r2(tA)}" y="${r2(bot - 4.5 * s)}" width="${r2(pw)}" height="${r2(9 * s)}" rx="${r2(2 * s)}" fill="${KOL}" stroke="${INK}" stroke-width="1.2" data-del="prov"/>\n`;
  else { const f = prov === 'svavel' ? '#d4c04a' : GRA, h = 9 * s;   // en klump: oregelbunden, rundad
    const P = [[0, -0.7], [0.18, -1], [0.45, -0.85], [0.7, -1], [0.95, -0.6], [1, 0.1], [0.85, 0.75], [0.55, 1], [0.3, 0.8], [0.05, 1], [0, 0.3]];
    ut += `  <polygon points="${P.map(([u, v]) => r2(tA + u * pw) + ',' + r2(bot + v * h)).join(' ')}" fill="${f}" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round" data-del="prov"/>\n`; }
  // lampan: sockel på ledningen och glaskulan ovanpå
  ut += `  <rect x="${r2(cx - 9 * s)}" y="${r2(top - 10 * s)}" width="${r2(18 * s)}" height="${r2(14 * s)}" fill="${GRA}" stroke="${INK}" stroke-width="1.2" data-del="sockel"/>\n` +
    cirkel(cx, ly, lr, ljus ? GUL : VATE, INK, 1.5, 'data-del="lampa"');
  const str = ljus === 2 ? [-160, -125, -90, -55, -20] : ljus === 1 ? [-125, -90, -55] : [], l1 = lr + 5 * s, l2 = lr + (ljus === 2 ? 24 : 12) * s;
  str.forEach(g => { ut += rak(cx + l1 * Math.cos(rad(g)), ly + l1 * Math.sin(rad(g)), cx + l2 * Math.cos(rad(g)), ly + l2 * Math.sin(rad(g)), `data-strale="${r2(l2 - l1)}"`); });
  return ut + '  </g>\n';
}

// ---------- B1. Metaller leder ström (struktur) ----------
{
  const HH = 196;
  let ut = krets(220, 74, 146, 130, 'koppar', 2, 1);
  ut += txt(220, 184, 'koppar: lampan lyser', 'font-size="16" data-under="koppar"');
  S3.skriv(F3('b1'), W, HH, 'En strömkrets med batteri och lampa. Mellan två klämmor sitter en koppartråd. Lampan lyser.', ut);
}

// ---------- B2. Svavel, kisel och grafit (struktur, jämförelse: inga stegnummer) ----------
// Samma krets som i B1, mindre. Etiketten på två rader (namnet i fetstil, gruppen inom parentes), så att den ryms i en
// tredjedel av spalten.
const B2_PROV = [{ prov: 'svavel', grupp: '(icke-metall)', ljus: 0 }, { prov: 'kisel', grupp: '(halvmetall)', ljus: 1 }, { prov: 'grafit', grupp: '(kol, icke-metall)', ljus: 2 }];
{
  const HH = 176, X = [76, 220, 364];
  let ut = '';
  B2_PROV.forEach((p, i) => {
    ut += krets(X[i], 62, 112, 58, p.prov, p.ljus, 0.62);
    ut += txt(X[i], 146, p.prov, `font-size="15" font-weight="bold" data-under="${p.prov}"`) + txt(X[i], 164, p.grupp, `font-size="15" data-under="${p.prov}"`);
  });
  S3.skriv(F3('b2'), W, HH, 'Tre strömkretsar. Med svavel lyser lampan inte. Med kisel lyser den svagt. Med grafit lyser den.', ut);
}

// ---------- B3. Vanliga kemiska beteckningar (struktur) ----------
// Åtta rutor i två rader, som rutor i ett periodiskt system utan atomnummer: beteckningen stor, namnet under, det
// latinska namnet minst och i signaturfärgen där beteckningen kommer från latin.
const B3_RUTOR = [['H', 'väte'], ['C', 'kol'], ['N', 'kväve'], ['O', 'syre'], ['Na', 'natrium'], ['Fe', 'järn', 'ferrum'], ['Cu', 'koppar', 'cuprum'], ['Au', 'guld', 'aurum']];
{
  const HH = 192, B = 100, H = 86, G = 10, X0 = 5, Y0 = 4;
  let ut = '';
  B3_RUTOR.forEach(([sym, namn, lat], i) => {
    const x = X0 + (i % 4) * (B + G), y = Y0 + Math.floor(i / 4) * (H + G), cx = x + B / 2;
    ut += `  <g data-ruta="${sym}">\n` + rekt(x, y, B, H, 'none', `rx="4" stroke="${INK}" stroke-width="1.2"`) +
      txt(cx, y + 38, sym, `font-size="32" font-weight="bold" data-beteckning="${sym}"`) + txt(cx, y + 60, namn, `font-size="15" data-namn="${sym}"`) +
      (lat ? txt(cx, y + 78, lat, `font-size="14" fill="${SIGN}" data-latin="${sym}"`) : '') + '  </g>\n';
  });
  S3.skriv(F3('b3'), W, HH, 'Åtta rutor med kemiska beteckningar och namn: H väte, C kol, N kväve, O syre, Na natrium, Fe järn från ferrum, Cu koppar från cuprum, Au guld från aurum.', ut);
}

// ---------- C1. Vattenmolekylen som pinn-kul-modell och kalottmodell (struktur) ----------
// Samma atomradier och samma vinkel i båda; i kalottmodellen går kulorna in i varandra och pinnarna saknas.
{
  const HH = 134, SK = 21;
  let ut = AM.molekyl(110, 38, 'H2O', { skala: SK, extra: 'data-modell="pinn-kul"' }) + AM.molekyl(330, 48, 'H2O', { skala: SK, kalott: true, extra: 'data-modell="kalott"' });
  ut += txt(110, 122, 'pinn-kul-modell', 'font-size="16" data-under="pinn-kul"') + txt(330, 122, 'kalottmodell', 'font-size="16" data-under="kalott"');
  S3.skriv(F3('c1'), W, HH, 'Två modeller av en vattenmolekyl. Till vänster en röd syrekula med två vita vätekulor fästa med pinnar. Till höger samma molekyl där kulorna går in i varandra.', ut);
}

// ---------- C3. Räkneorden i namnen (struktur) ----------
const C3_MOL = [{ m: 'CO', f: 'CO', fore: 'kol', ord: 'mono', efter: 'xid', antal: 1, v: 0 }, { m: 'CO2', f: 'CO₂', fore: 'kol', ord: 'di', efter: 'oxid', antal: 2, v: 0 },
  { m: 'SO3', f: 'SO₃', fore: 'svavel', ord: 'tri', efter: 'oxid', antal: 3, v: 0 }, { m: 'CCl4', f: 'CCl₄', fore: 'kol', ord: 'tetra', efter: 'klorid', antal: 4, v: 0 }];
{
  const HH = 154, SK = 13, X = [55, 165, 275, 385];
  let ut = '';
  C3_MOL.forEach((c, i) => {
    ut += AM.molekyl(X[i], 54, c.m, { skala: SK, vrid: c.v, kalott: true, mittOverst: true, extra: `data-namn="${c.fore + c.ord + c.efter}"` });
    ut += txt(X[i], 118, `${c.fore}<tspan fill="${SIGN}" font-weight="bold" data-raknord="${c.ord}">${c.ord}</tspan>${c.efter}`, `font-size="15" data-under="${c.m}"`) + ftxt(X[i], 140, c.f, 17, `data-formel="${c.m}"`);
  });
  S3.skriv(F3('c3'), W, HH, 'Fyra molekyler. Kolmonoxid med en kolatom och en syreatom. Koldioxid med en kolatom och två syreatomer. Svaveltrioxid med en svavelatom och tre syreatomer. Koltetraklorid med en kolatom och fyra kloratomer.', ut);
}

// ---------- D1. Från ord till formel (struktur) ----------
// Tre rader i samma kolumner: orden, formlerna och atomerna; pilen ritad som i m1-c1. Under: före och efter.
{
  const HH = 168, X = { a: 64, plus: 124, b: 188, pil: 256, p: 352 };
  let ut = formelRad(28, 18, [['kol', X.a], ['+', X.plus], ['syrgas', X.b], ['→', X.pil], ['koldioxid', X.p]]).replace(/data-term="/g, 'data-rad="ord" data-term="');
  ut += ftxt(X.a, 70, 'C', 20, 'data-rad="formel" data-term="C"') + txt(X.plus, 70, '+', 'font-size="20" data-rad="formel"') + ftxt(X.b, 70, 'O₂', 20, 'data-rad="formel" data-term="O2"') +
    textpil(X.pil - 12, X.pil + 12, 64, 20, 'data-rad="formel"') + ftxt(X.p, 70, 'CO₂', 20, 'data-rad="formel" data-term="CO2"');
  const Y3 = 110, SK = 11;
  ut += `  <g data-term="C">\n` + AM.atomKula(X.a, Y3, 'C', AM.ATOMRADIE.C * SK) + '  </g>\n';
  ut += txt(X.plus, Y3 + 6, '+', 'font-size="18" data-rad="atomer"') + `  <g data-term="O2">\n` + AM.molekyl(X.b, Y3, 'O2', { skala: SK }) + '  </g>\n';
  ut += textpil(X.pil - 12, X.pil + 12, Y3, 18, 'data-rad="atomer"') + `  <g data-term="CO2">\n` + AM.molekyl(X.p, Y3, 'CO2', { skala: SK }) + '  </g>\n';
  ut += txt((X.a + X.b) / 2, 156, 'före: 1 kol, 2 syre', 'font-size="15" data-rakning="fore"') + txt(X.p, 156, 'efter: 1 kol, 2 syre', 'font-size="15" data-rakning="efter"');
  S3.skriv(F3('d1'), W, HH, 'Reaktionen kol plus syrgas ger koldioxid, skriven med ord, med formlerna C plus O₂ ger CO₂, och som atomer. Före och efter finns en kolatom och två syreatomer.', ut);
}

// ---------- D2. Så balanseras väte + syre → vatten (förlopp, steg 1–3) ----------
// Tre rader: stegnumret, formeln med en text per term (molekylerna under sin term, lika många som koefficienten) och
// räkningen till höger på två rader. Koefficienten som läggs till i steget i signaturfärg och fetstil; det atomslag som
// inte stämmer markerat med en ljus platta bakom raden och fetstil.
// ordning: räkningens två rader som i ordern (rad 2 börjar med syret, som stämmer, och sedan vätet, som inte gör det)
const D2_RADER = [{ k: [1, 1, 1], ny: null, ordning: ['väte', 'syre'] }, { k: [1, 1, 2], ny: 2, ordning: ['syre', 'väte'] }, { k: [2, 1, 2], ny: 0, ordning: ['väte', 'syre'] }];
{
  const HH = 214, SK = 8, X = [62, 104, 136, 170, 222], XR = 276, DY = 66;
  let ut = '';
  D2_RADER.forEach((r, i) => {
    const y = 26 + i * DY, ym = y + 26;
    const term = (j, f) => (r.k[j] > 1 ? (r.ny === j ? `«${r.k[j]}» ` : `${r.k[j]} `) : '') + f;
    ut += txt(14, y, String(i + 1), `font-size="17" font-weight="bold" fill="${SIGN}" data-steg-etikett="${i + 1}"`);
    ut += ftxt(X[0], y, term(0, 'H₂'), 18, `data-rad="${i + 1}" data-term="H2"`) + txt(X[1], y, '+', `font-size="18" data-rad="${i + 1}"`) +
      ftxt(X[2], y, term(1, 'O₂'), 18, `data-rad="${i + 1}" data-term="O2"`) + textpil(X[3] - 11, X[3] + 11, y - 5.4, 18, `data-rad="${i + 1}"`) +
      ftxt(X[4], y, term(2, 'H₂O'), 18, `data-rad="${i + 1}" data-term="H2O"`);
    // molekylerna: sida vid sida under termen
    const grupp = (cx, m, n, bredd) => `  <g data-rad="${i + 1}" data-molekyler="${m}" data-sida="${m === 'H2O' ? 'efter' : 'fore'}">\n` +
      Array.from({ length: n }, (_, k) => AM.molekyl(cx + (k - (n - 1) / 2) * bredd, ym + (m === 'H2O' ? -4 : 0), m, { skala: SK })).join('') + '  </g>\n';
    ut += grupp(X[0], 'H2', r.k[0], 34) + grupp(X[2], 'O2', r.k[1], 36) + grupp(X[4], 'H2O', r.k[2], 44);
    // räkningen: väte och syre före = efter
    const H = [2 * r.k[0], 2 * r.k[2]], O = [2 * r.k[1], r.k[2]];
    r.ordning.map(n => [n, n === 'väte' ? H : O]).forEach(([n, [a, b]], j) => {
      const yy = y + 4 + j * 22, fel = a !== b, t = `${n} ${a} ${fel ? '≠' : '='} ${b}`;
      if (fel) ut += rekt(XR - 6, yy - 15, 92, 21, VATE, `rx="4" stroke="${INK}" stroke-width="0.8" data-markerad="${n}"`);
      ut += txt(XR, yy, t, `font-size="15" text-anchor="start"${fel ? ' font-weight="bold"' : ''} data-rad="${i + 1}" data-rakning="${n}"`);
    });
  });
  S3.skriv(F3('d2'), W, HH, 'Tre rader. 1: H₂ plus O₂ ger H₂O, syret stämmer inte. 2: två H₂O, nu stämmer syret men inte vätet. 3: två H₂ plus O₂ ger två H₂O, fyra väteatomer och två syreatomer på båda sidor.', ut);
}

// ---------- D3. Massan före och efter är lika (struktur) ----------
// En balansvåg i jämvikt: vågrät balk, vågskålarna hänger i trådar från balkens ändar. Molekylerna i skålarna, räkningen under.
{
  const HH = 196, BY = 42, P = 220, SK = 8, PY = 122;
  let ut = `  <rect x="182" y="180" width="76" height="8" rx="2" fill="${INK}" data-del="fot"/>\n` + linje(P, BY, P, 181, INK, 4, 'data-del="pelare"');
  ut += `  <line x1="88" y1="${BY}" x2="352" y2="${BY}" stroke="${INK}" stroke-width="4" stroke-linecap="round" data-balk="1"/>\n` + cirkel(P, BY, 5, INK, INK, 1, 'data-del="led"');
  for (const [cx, sida] of [[100, 'vanster'], [340, 'hoger']]) {
    ut += linje(cx, BY, cx - 60, PY, INK, 1.2, 'data-del="trad"') + linje(cx, BY, cx + 60, PY, INK, 1.2, 'data-del="trad"');
    ut += `  <path d="M${cx - 64} ${PY}H${cx + 64}Q${cx + 50} ${PY + 16} ${cx} ${PY + 16}Q${cx - 50} ${PY + 16} ${cx - 64} ${PY}Z" fill="${VATE}" stroke="${INK}" stroke-width="1.5" data-skal="${sida}"/>\n`;
  }
  ut += `  <g data-skalinnehall="vanster">\n` + AM.molekyl(100, 92, 'O2', { skala: SK }) + AM.molekyl(76, 109, 'H2', { skala: SK }) + AM.molekyl(124, 109, 'H2', { skala: SK }) + '  </g>\n';
  ut += `  <g data-skalinnehall="hoger">\n` + AM.molekyl(316, 100, 'H2O', { skala: SK }) + AM.molekyl(364, 100, 'H2O', { skala: SK }) + '  </g>\n';
  ut += txt(100, 160, '2 · 2 u + 32 u = 36 u', 'font-size="15" data-massa="vanster"') + txt(340, 160, '2 · 18 u = 36 u', 'font-size="15" data-massa="hoger"');
  S3.skriv(F3('d3'), W, HH, 'En balansvåg i jämvikt. Till vänster två vätgasmolekyler och en syrgasmolekyl, 36 u. Till höger två vattenmolekyler, 36 u.', ut);
}

// ---------- Kontroll av delkapitel 3, räknat ur de skrivna filerna ----------
{
  const las3 = id => S3.las(F3(id));
  const TILL3 = new Set([INK, SIGN, GUL, VATE, GRA, KOL, KOPPAR, '#d4c04a', '#8a8a8a', ...Object.values(AM.ATOMFARG), '#fff', 'none'].map(s => s.toLowerCase()));
  for (const id of ['a1', 'a2', 'a4', 'b1', 'b2', 'b3', 'c1', 'c3', 'd1', 'd2', 'd3']) {
    const s = las3(id), namn = 'm3-' + id.toUpperCase();
    const vb = s.match(/viewBox="0 0 (\d+) (\d+)"/);
    kolla(`${namn} mått`, +vb[1] === W && +vb[2] <= 260, `${vb[1]} × ${vb[2]}`);
    const fs = [...s.matchAll(/font-size="([\d.]+)"/g)].map(m => +m[1]);
    kolla(`${namn} minsta text`, Math.min(...fs) >= MINTEXT, `${Math.min(...fs)} enheter (index i 0,7 em som i delkapitel 1 och 2)`);
    const utanfor = [...new Set([...s.matchAll(/(?:fill|stroke)="([^"]+)"/g)].map(m => m[1].toLowerCase()).filter(f => !TILL3.has(f)))];
    kolla(`${namn} palett`, !utanfor.length, utanfor.length ? 'utanför: ' + utanfor.join(', ') : `${new Set([...s.matchAll(/(?:fill|stroke)="([^"]+)"/g)].map(m => m[1].toLowerCase())).size} färger, alla i paletten`);
    kolla(`${namn} platt`, !/<(linearGradient|radialGradient|filter|pattern|clipPath)\b|opacity=/.test(s), 'inga gradienter, filter, urklipp eller genomskinlighet');
  }
  // molekylerna i en fil: varje <g data-molekyl> med sina atomer och pinnar
  // bindningarna: varje pinne bär data-bindning (vilken yttre atom) och data-ordning; en dubbelbindning är två pinnar
  const molekyler = s => [...s.matchAll(/<g data-molekyl="(\w+)"([^>]*)>([\s\S]*?)\n  <\/g>/g)].map(m => { const p = [...m[3].matchAll(/data-bindning="(\d)" data-ordning="(\d)"/g)];
    const bind = [...new Set(p.map(x => x[1]))].map(b => ({ ordning: +p.find(x => x[1] === b)[2], pinnar: p.filter(x => x[1] === b).length }));
    return { m: m[1], attr: m[2], kalott: m[2].includes('data-kalott="1"'), atomer: [...m[3].matchAll(/data-atom="(\w+)" cx="([\d.-]+)" cy="([\d.-]+)" r="([\d.]+)"/g)].map(a => ({ t: a[1], x: +a[2], y: +a[3], r: +a[4] })),
      pinnar: bind.length, bind, streck: (m[3].match(/class="pinne"/g) || []).length }; });
  // bindningarnas ordning per molekyl (Joachim 2026-12-09: dubbel i O₂ och CO₂, trippel i N₂)
  const ORDNING = { H2: [1], O2: [2], N2: [3], H2O: [1, 1], CO2: [2, 2] };
  const ATOMER = { H2: 'HH', O2: 'OO', N2: 'NN', CO: 'CO', H2O: 'OHH', CO2: 'COO', SO3: 'SOOO', CCl4: 'CClClClCl' };
  const sammans = at => at.map(a => a.t).sort().join('');
  const ratt = m => sammans(m.atomer) === [...ATOMER[m.m].matchAll(/[A-Z][a-z]?/g)].map(x => x[0]).sort().join('') &&
    (m.kalott ? m.streck === 0 : m.pinnar === m.atomer.length - 1 && m.bind.every((b, k) => b.pinnar === b.ordning && b.ordning === ORDNING[m.m][k]));
  const bindTxt = m => m.kalott ? 'kalott' : m.bind.map(b => ['', 'enkel', 'dubbel', 'trippel'][b.ordning]).join('+');
  const alla = id => molekyler(las3(id));
  for (const id of ['a1', 'a2', 'a4', 'c1', 'c3', 'd1', 'd2', 'd3']) {
    const ms = alla(id), fel = ms.filter(m => !ratt(m));
    kolla(`m3-${id.toUpperCase()} atomer per molekyl`, ms.length && !fel.length, `${ms.length} molekyler: ${[...new Set(ms.map(m => m.m))].map(f => `${f} ${ms.filter(m => m.m === f).length} st (${sammans(ms.find(m => m.m === f).atomer)}, ${bindTxt(ms.find(m => m.m === f))})`).join(', ')}`);
    // ingen atom överlappar en atom i en annan molekyl
    let min = 1e9; ms.forEach((a, i) => ms.forEach((b, j) => { if (j > i) a.atomer.forEach(p => b.atomer.forEach(q => { min = Math.min(min, Math.hypot(p.x - q.x, p.y - q.y) - p.r - q.r); })); }));
    if (ms.length > 1) kolla(`m3-${id.toUpperCase()} molekylerna överlappar inte`, min >= 1.5, `minsta glipa ${r2(min)} enheter`);
  }
  // A1: linjerna från formeldelarna, räknade ur filen
  {
    const s = las3('a1'), ms = molekyler(s), P = [...s.matchAll(/data-del="([^"]+)" data-till="(\d)" d="([^"]+)"/g)].map(m => ({ del: m[1], till: +m[2], pts: m[3].slice(1).split('L').map(p => p.split(' ').map(Number)) }));
    const v = ms.find(m => m.m === 'H2O'), k = ms.find(m => m.m === 'CO2');
    const mal = p => (p.del === 'H₂' || p.del === 'O' ? v : k).atomer[p.till];
    const typ = P.map(p => `${p.del}→${mal(p).t}`).sort().join(' ');
    kolla('m3-A1 linjerna går till rätt atomer', typ === 'C→C H₂→H H₂→H O₂→O O₂→O O→O' && ratt(v) && ratt(k), typ);
    let min = 1e9, kors = 0;
    P.forEach(p => [v, k].forEach(m => m.atomer.forEach(a => { if (a !== mal(p)) for (let i = 1; i < p.pts.length; i++) min = Math.min(min, avstSeg(p.pts[i - 1], p.pts[i], [a.x, a.y]) - a.r); })));
    P.forEach((p, i) => P.forEach((q, j) => { if (j > i) for (let a = 1; a < p.pts.length; a++) for (let b = 1; b < q.pts.length; b++) if (korsar(p.pts[a - 1], p.pts[a], q.pts[b - 1], q.pts[b])) kors++; }));
    const pinnKors = P.filter(p => [v, k].some(m => m.atomer.slice(1).some((a, i) => a !== mal(p) && m.atomer[0] !== mal(p) && p.pts.some((_, n) => n && korsar(p.pts[n - 1], p.pts[n], [m.atomer[0].x, m.atomer[0].y], [a.x, a.y]))))).length;
    kolla('m3-A1 linjerna korsar inte varandra, pinnarna eller andra atomer', kors === 0 && pinnKors === 0 && min >= 3, `korsningar ${kors}, över pinnar ${pinnKors}, minsta avstånd till en annan atom ${r2(min)} enheter (vattnet vridet ${M3A1.vatten.vrid}°)`);
    const rk = [...s.matchAll(/data-rakning="(\w+)"[^>]*>([^<]+)</g)].map(m => m[2]);
    kolla('m3-A1 raderna under molekylerna', rk.join(' | ') === '2 väte + 1 syre | 1 kol + 2 syre', rk.join(' | '));
  }
  // A2: två atomer per molekyl, ett atomslag per ruta, järnet utan molekyler
  {
    const s = las3('a2'), rutor = [...s.matchAll(/<g data-ruta="([^"]+)">([\s\S]*?)\n  <\/g>\n(?=  <text|  <g data-ruta)/g)];
    const info = rutor.map(([, namn, inn]) => { const ms = molekyler(inn), at = [...inn.matchAll(/data-atom="(\w+)"/g)].map(m => m[1]);
      return { namn, ms: ms.length, tva: ms.every(m => m.atomer.length === 2 && m.pinnar === 1), slag: [...new Set(at)], at: at.length }; });
    kolla('m3-A2 rutorna', info.length === 4 && info.slice(0, 3).every(r => r.ms === 3 && r.tva && r.slag.length === 1) && info[3].ms === 0 && info[3].slag.join() === 'Fe' && !/class="pinne"/.test(rutor[3][2]),
      info.map(r => `${r.namn}: ${r.ms ? r.ms + ' molekyler à 2 atomer' : r.at + ' atomer utan molekyler'}, atomslag ${r.slag.join()}`).join(' · '));
    kolla('m3-A2 namnen och formlerna', [...s.matchAll(/data-namn="[^"]+"[^>]*>([^<]+)</g)].map(m => m[1]).join(',') === 'syre,väte,kväve,järn' && /data-gemensam="1"[^>]*>ett atomslag i varje</.test(s), 'syre, väte, kväve, järn · ett atomslag i varje');
  }
  // A4 och C1
  {
    const ms = alla('a4');
    kolla('m3-A4 syremolekylen och vattenmolekylen', ms.length === 2 && sammans(ms[0].atomer) === 'OO' && sammans(ms[1].atomer) === 'HHO' && new Set(ms[0].atomer.map(a => a.t)).size === 1 && new Set(ms[1].atomer.map(a => a.t)).size === 2,
      `vänster ${sammans(ms[0].atomer)} (ett atomslag), höger ${sammans(ms[1].atomer)} (två atomslag)`);
    const c = alla('c1'), [pk, ka] = c, vink = m => { const [o, h1, h2] = m.atomer, a = Math.atan2(h1.y - o.y, h1.x - o.x) - Math.atan2(h2.y - o.y, h2.x - o.x); return r2(Math.abs(a * 180 / Math.PI)); };
    kolla('m3-C1 samma atomer och vinkel, kalotten utan pinnar och med kulorna i varandra', pk.pinnar === 2 && ka.pinnar === 0 && pk.atomer.map(a => a.r).join() === ka.atomer.map(a => a.r).join() && Math.abs(vink(pk) - vink(ka)) < 0.1 &&
      Math.hypot(ka.atomer[1].x - ka.atomer[0].x, ka.atomer[1].y - ka.atomer[0].y) < ka.atomer[0].r + ka.atomer[1].r, `radier ${pk.atomer.map(a => a.r).join('/')}, vinkel ${vink(pk)}° och ${vink(ka)}°`);
  }
  // B1 och B2: strålarna och etiketterna
  {
    const kr = id => [...las3(id).matchAll(/<g data-krets="(\w+)" data-ljus="(\d)">([\s\S]*?)\n  <\/g>/g)].map(m => ({ prov: m[1], ljus: +m[2], str: [...m[3].matchAll(/data-strale="([\d.]+)"/g)].map(x => +x[1]).filter((_, i) => i % 2 === 0), lampa: (m[3].match(/data-del="lampa"/) ? m[3].match(/fill="([^"]+)"[^>]*data-del="lampa"/)[1] : '') }));
    const [b1] = kr('b1');
    kolla('m3-B1 kopparn: lampan lyser', b1.prov === 'koppar' && b1.str.length === 5 && b1.lampa === GUL && /data-under="koppar"[^>]*>koppar: lampan lyser</.test(las3('b1')), `${b1.str.length} strålar à ${b1.str[0]}, lampan ${b1.lampa}`);
    const b2 = kr('b2'), un = [...las3('b2').matchAll(/data-under="(\w+)"[^>]*>([^<]+)</g)].map(m => m[2]);
    kolla('m3-B2 släckt, svagt, lyser', b2.map(k => k.prov).join() === 'svavel,kisel,grafit' && b2[0].str.length === 0 && b2[0].lampa === VATE && b2[1].str.length === 3 && b2[2].str.length === 5 && b2[1].str[0] < b2[2].str[0] && b2[1].lampa === GUL && b2[2].lampa === GUL,
      b2.map(k => `${k.prov}: ${k.str.length} strålar${k.str.length ? ' à ' + k.str[0] : ''}`).join(' · '));
    kolla('m3-B2 etiketterna, inga stegnummer', un.join(' ') === 'svavel (icke-metall) kisel (halvmetall) grafit (kol, icke-metall)' && !/data-steg-etikett/.test(las3('b2')), un.join(' '));
  }
  // B3
  {
    const s = las3('b3'), sym = [...s.matchAll(/data-beteckning="\w+"[^>]*>([^<]+)</g)].map(m => m[1]), lat = [...s.matchAll(/fill="([^"]+)" data-latin="(\w+)"[^>]*>([^<]+)</g)];
    kolla('m3-B3 rutorna', sym.join(' ') === 'H C N O Na Fe Cu Au' && lat.map(m => `${m[2]} ${m[3]}`).join(', ') === 'Fe ferrum, Cu cuprum, Au aurum' && lat.every(m => m[1] === SIGN),
      `${sym.join(' ')} · latin (signaturfärg): ${lat.map(m => `${m[2]} ${m[3]}`).join(', ')}`);
  }
  // C3: atomerna i varje molekyl stämmer med formeln och räkneordet
  {
    const s = las3('c3'), ms = molekyler(s), TAL = { mono: 1, di: 2, tri: 3, tetra: 4 };
    const rader = C3_MOL.map((c, i) => { const m = ms[i], mt = c.m.match(/^[A-Z][a-z]?/)[0], mi = m.atomer.findIndex(a => a.t === mt), mitt = m.atomer[mi], yttre = m.atomer.filter((_, k) => k !== mi), f = [...s.matchAll(new RegExp(`data-formel="${c.m}"[^>]*>([\\s\\S]*?)</text>`, 'g'))][0][1].replace(/<[^>]+>/g, '');
      const ord = [...s.matchAll(new RegExp(`data-under="${c.m}"[^>]*>([\\s\\S]*?)</text>`, 'g'))][0][1], raknord = ord.match(/data-raknord="(\w+)"/)[1];
      return { ok: m.m === c.m && ratt(m) && yttre.length === TAL[raknord] && f === c.f.replace(/[₀-₉]/g, x => SUBT[x]), t: `${ord.replace(/<[^>]+>/g, '')} ${f}: ${mitt.t} + ${yttre.length} ${yttre[0].t} (${raknord} = ${TAL[raknord]})` }; });
    kolla('m3-C3 molekylerna stämmer med formeln och räkneordet', rader.every(r => r.ok), rader.map(r => r.t).join(' · '));
  }
  // D1: kolumnerna och antalen
  {
    const s = las3('d1'), term = t => { const g = s.match(new RegExp(`<g data-term="${t}">([\\s\\S]*?)\\n  </g>\\n(?=  <(?:text|path|g data-term))`)); return [...g[1].matchAll(/data-atom="(\w+)"/g)].map(m => m[1]); };
    const fore = [...term('C'), ...term('O2')], efter = term('CO2'), n = (a, t) => a.filter(x => x === t).length;
    const rk = [...s.matchAll(/data-rakning="\w+"[^>]*>([^<]+)</g)].map(m => m[1]);
    kolla('m3-D1 atomerna stämmer med formeln och räkningen', n(fore, 'C') === 1 && n(fore, 'O') === 2 && n(efter, 'C') === 1 && n(efter, 'O') === 2 && rk.join(' | ') === `före: ${n(fore, 'C')} kol, ${n(fore, 'O')} syre | efter: ${n(efter, 'C')} kol, ${n(efter, 'O')} syre`,
      `före C${n(fore, 'C')} O${n(fore, 'O')}, efter C${n(efter, 'C')} O${n(efter, 'O')} · ${rk.join(' | ')}`);
    const xs = t => [...s.matchAll(new RegExp(`<text x="([\\d.]+)"[^>]*data-term="${t}"`, 'g'))].map(m => +m[1]);
    kolla('m3-D1 varje ämne rakt under sig självt', xs('kol')[0] === xs('C')[0] && xs('syrgas')[0] === xs('O2')[0] && xs('koldioxid')[0] === xs('CO2')[0], `x: kol/C ${xs('kol')}/${xs('C')}, syrgas/O₂ ${xs('syrgas')}/${xs('O2')}, koldioxid/CO₂ ${xs('koldioxid')}/${xs('CO2')}`);
  }
  // D2: per rad antalet ritade molekyler = koefficienten, atomerna = räkningen, markeringarna
  {
    const s = las3('d2');
    D2_RADER.forEach((r, i) => {
      const g = m => { const x = s.match(new RegExp(`<g data-rad="${i + 1}" data-molekyler="${m}"[^>]*>([\\s\\S]*?)\\n  </g>\\n(?=  <g data-rad|  <rect|  <text)`))[1]; return molekyler(x); };
      const h2 = g('H2'), o2 = g('O2'), vat = g('H2O'), n = (ms, t) => ms.reduce((a, m) => a + m.atomer.filter(x => x.t === t).length, 0);
      const koef = t => { const x = s.match(new RegExp(`data-rad="${i + 1}" data-term="${t}"[^>]*>([\\s\\S]*?)</text>`))[1].replace(/<[^>]+>/g, ''); const m = x.match(/^(\d+) /); return m ? +m[1] : 1; };
      const H = [n(h2, 'H'), n(vat, 'H')], O = [n(o2, 'O'), n(vat, 'O')];
      const rk = [...s.matchAll(new RegExp(`data-rad="${i + 1}" data-rakning="([^"]+)"[^>]*>([^<]+)<`, 'g'))].map(m => m[2]);
      const vantat = r.ordning.map(n => { const [a, b] = n === 'väte' ? H : O; return `${n} ${a} ${a === b ? '=' : '≠'} ${b}`; });
      const rad = s.split('\n').filter(l => l.includes(`data-rad="${i + 1}" data-term`)).join(''), sign = [...rad.matchAll(/data-markerad="1">(\d)</g)].map(m => m[1]);
      kolla(`m3-D2 rad ${i + 1}`, h2.length === koef('H2') && o2.length === koef('O2') && vat.length === koef('H2O') && [...h2, ...o2, ...vat].every(ratt) && rk.join() === vantat.join() &&
        sign.length === (r.ny === null ? 0 : 1) && (r.ny === null || +sign[0] === r.k[r.ny]),
        `${koef('H2')} H₂ + ${koef('O2')} O₂ → ${koef('H2O')} H₂O, ritat ${h2.length}/${o2.length}/${vat.length} · ${rk.join(', ')} · ny koefficient i signaturfärg: ${sign.join() || 'ingen'}`);
    });
    const mk = [...s.matchAll(/data-markerad="(väte|syre)"/g)].map(m => m[1]);
    kolla('m3-D2 markerat atomslag', mk.join() === 'syre,väte', `rad 1: ${mk[0]}, rad 2: ${mk[1]}, rad 3: inget`);
  }
  // D3: två H₂ och en O₂ till vänster, två H₂O till höger, balken vågrät, räkningen
  {
    const s = las3('d3'), sk = sida => molekyler(s.match(new RegExp(`<g data-skalinnehall="${sida}">([\\s\\S]*?)\\n  </g>\\n(?=  <g data-skal|  <text)`))[1]);
    const v = sk('vanster'), h = sk('hoger'), b = s.match(/<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"[^>]*data-balk/);
    const m = [...s.matchAll(/data-massa="\w+"[^>]*>([^<]+)</g)].map(x => x[1]), u = { H2: 2, O2: 32, H2O: 18 }, sum = ms => ms.reduce((a, x) => a + u[x.m], 0);
    kolla('m3-D3 vågskålarna', v.map(x => x.m).sort().join() === 'H2,H2,O2' && h.map(x => x.m).join() === 'H2O,H2O' && [...v, ...h].every(ratt) && sum(v) === 36 && sum(h) === 36 &&
      m.join(' | ') === '2 · 2 u + 32 u = 36 u | 2 · 18 u = 36 u', `vänster ${v.map(x => x.m).join(' + ')} = ${sum(v)} u, höger ${h.map(x => x.m).join(' + ')} = ${sum(h)} u · ${m.join(' | ')}`);
    kolla('m3-D3 balken vågrät', b && b[2] === b[4], b ? `y ${b[2]} och ${b[4]}` : 'ingen balk');
  }
}

// =====================================================================================================================
// Kapitel 4 Hållbar utveckling och kretslopp, delkapitel 1 "Hållbar utveckling", text A "Hållbar utveckling",
// B "Globala målen" och C "Försiktighetsprincipen" (arbetsordern Kap4-D1-A-C, 2026-12-09). Alla på Standard och Enkel.
//
//   h1-a1  Grundvattnet räcker eller tar slut (struktur, jämförelse)
//   h1-a2  Hållbar utvecklings tre dimensioner (struktur, Venndiagram efter Joachims förlaga)
//   h1-a3  Mobiltelefonen i de tre dimensionerna (struktur)
//   h1-b1  Tre mål i de tre dimensionerna (struktur, samma Venndiagram, mindre)
//   h1-b2  Sex mål och kemin (struktur, lista utan radnummer)
//   h1-b3  Mobiltelefonen och de globala målen (struktur)
//   h1-c1  Att vänta på bevis eller agera i tid (förlopp, steg 1–3 i två rader)
//   h1-c2  DDT i en näringskedja (förlopp, steg 1–4)
//   h1-c3  Hur PFAS sprids (förlopp, steg 1–4)
//
// Prefix h1- (kapitel 4, delkapitel 1) som m1–m3 och k1–k6; KOMPONENTER har ingen skriven prefixregel.
// De tre dimensionerna har samma ordning (ekologisk, ekonomisk, social) och samma tonplattor i A2, A3 och B1: de ljusa
// grupptonerna ur periodiska systemet (bilder-svg.js, GRUPPFARG) – grön #c8d8b3, sand #e8d6a6, blå #bfd2dc, samma
// färgfamiljer som i förlagans Venndiagram. Bilderna är platta utan genomskinlighet, så överlappen fylls med den ljusa
// papperstonen #f5f0e4 (väte/VATE) i stället för en blandfärg. FN:s målikoner och målfärger används inte: målen står som
// nummer (signaturfärg) och namn (textfärg). Biblioteket har inga organismkonturer, så C2 har bara namnen (ordern).
// Mobilkonturen (A3, B3) och ägget (C2) är ordnade i arbetsordern; B3:s mobil är tecken för tecken densamma som A3:s.
const UT4 = path.join(__dirname, '..', 'kapitel', 'hallbar-utveckling', 'delkapitel', 'hallbar-utveckling', 'img');
const S4 = skrivare(UT4), F4 = id => `h1-${id}.svg`;
const DIM = ['ekologisk', 'ekonomisk', 'social'];
const TON = { ekologisk: '#c8d8b3', ekonomisk: '#e8d6a6', social: '#bfd2dc' };
// flera rader text under varandra
const flera = (x, y, rader, fs, lh, extra = '') => rader.map((t, i) => txt(x, y + i * lh, t, `font-size="${fs}" ${extra}`)).join('');
// stegnummer på egen rad (förlopp): signaturfärg, fetstil
const nummer = (x, y, n, extra = '') => txt(x, y, n, `font-size="16" font-weight="bold" fill="${SIGN}" data-steg="${n}" ${extra}`);
// enkel kontur av en mobiltelefon: skal, skärm, högtalare, knapp
const telefon = (cx, top, h) => { const w = r2(h * 0.54);
  return `  <g data-del="telefon">\n` + rekt(cx - w / 2, top, w, h, 'none', `rx="${r2(h * 0.1)}" stroke="${INK}" stroke-width="2"`) +
    rekt(cx - w / 2 + 3.5, top + h * 0.14, w - 7, h * 0.7, 'none', `rx="1.5" stroke="${INK}" stroke-width="1.2"`) +
    linje(cx - w * 0.15, top + h * 0.07, cx + w * 0.15, top + h * 0.07, INK, 1.5) + cirkel(cx, top + h * 0.925, r2(h * 0.035), 'none', INK, 1.2) + '  </g>\n'; };
const TELEFON = [220, 4, 54];   // samma mobil i A3 och B3

// Venndiagram med förlagans placering: ekologisk uppe till vänster, social uppe till höger, ekonomisk nere i mitten.
// k1: avståndet mellan de övre mittpunkterna, k2: hur långt under dem den nedre ligger (båda i radier).
const VK1 = 1.2, VK2 = 0.78;
const vennMitt = (cx, cy, r) => ({ ekologisk: [cx - VK1 * r / 2, cy - VK2 * r / 2], social: [cx + VK1 * r / 2, cy - VK2 * r / 2], ekonomisk: [cx, cy + VK2 * r / 2] });
const PAR = [['ekologisk', 'ekonomisk'], ['ekologisk', 'social'], ['ekonomisk', 'social']];
function venn(cx, cy, r) {
  const C = vennMitt(cx, cy, r);
  let ut = '';
  for (const d of DIM) ut += cirkel(C[d][0], C[d][1], r, TON[d], 'none', 0, `data-dimension="${d}"`);
  for (const [a, b] of PAR) {   // överlappet mellan två cirklar: två bågar mellan skärningspunkterna
    const [x1, y1] = C[a], [x2, y2] = C[b], dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy), h = Math.sqrt(r * r - d * d / 4);
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, nx = -dy / d, ny = dx / d, P = [mx + nx * h, my + ny * h], Q = [mx - nx * h, my - ny * h];
    ut += `  <path d="M${r2(P[0])} ${r2(P[1])}A${r} ${r} 0 0 1 ${r2(Q[0])} ${r2(Q[1])}A${r} ${r} 0 0 1 ${r2(P[0])} ${r2(P[1])}Z" fill="${VATE}" data-overlapp="${a}+${b}"/>\n`;
  }
  for (const d of DIM) ut += cirkel(C[d][0], C[d][1], r, 'none', INK, 1.5, `data-kontur="${d}"`);
  return { ut, C };
}
const H1 = {};   // lägen som kontrollerna behöver

// ---------- A1. Grundvattnet räcker eller tar slut (struktur, jämförelse) ----------
// Två genomskärningar med samma brunn och samma regn. Vänster: en grundvattenyta, ovanför brunnens botten.
// Höger: ytan "i dag" (streckad, samma höjd som till vänster) och "om många år" (heldragen, under brunnens botten);
// det blå lagret ritas i det senare läget, så att brunnen står torr – det bildtexten under säger.
{
  const HH = 236, PW = 204, X = [8, 228], YS = 62, YB = 204, BX = 62, BT = 48, BB = 158, WT = 112, WT2 = 182;
  const PANEL = [{ titel: 'uttag = påfyllning', under: 'vattnet räcker', yta: [WT] }, { titel: 'uttag &gt; påfyllning', under: 'brunnen sinar', yta: [WT, WT2] }];
  let ut = '';
  PANEL.forEach((p, i) => {
    const x0 = X[i], vy = p.yta[p.yta.length - 1];
    ut += `  <g data-panel="${i + 1}">\n`;
    ut += txt(x0 + PW / 2, 16, p.titel, 'font-size="15" font-weight="bold"');
    [[18, 27], [40, 39], [96, 25], [124, 40], [154, 28], [184, 41]].forEach(([dx, y]) => {
      ut += `  <path d="M${x0 + dx} ${y}q-4.5 8 0 11.5q4.5 -3.5 0 -11.5Z" fill="${VATSKA}" stroke="${INK}" stroke-width="0.9" data-regn="1"/>\n`; });
    ut += rekt(x0, vy, PW, YB - vy, VATSKA, 'data-del="grundvatten"');
    // brunnen: schaktet, vatten i schaktet upp till ytan om ytan ligger över botten
    ut += rekt(x0 + BX - 8, BT, 16, BB - BT, VATE, 'data-del="schakt"');
    if (vy < BB) ut += rekt(x0 + BX - 8, vy, 16, BB - vy, VATSKA, 'data-del="vatten-i-brunnen"');
    ut += rekt(x0 + BX - 8, BT, 16, BB - BT, 'none', `stroke="${INK}" stroke-width="1.5" data-brunn="${BB}"`);
    ut += rekt(x0, YS, PW, YB - YS, 'none', `stroke="${INK}" stroke-width="1.5" data-del="mark"`) + linje(x0, YS, x0 + PW, YS, INK, 2.5, 'data-del="markyta"');
    if (p.yta.length === 1) ut += linje(x0, WT, x0 + PW, WT, INK, 2, `data-yta="${WT}"`);
    else {
      ut += linje(x0, WT, x0 + PW, WT, INK, 1.5, `stroke-dasharray="6 4" data-yta="${WT}" data-lage="i dag"`) + txt(x0 + PW - 6, WT - 6, 'i dag', 'font-size="14" text-anchor="end"');
      ut += linje(x0, WT2, x0 + PW, WT2, INK, 2, `data-yta="${WT2}" data-lage="om många år"`) + txt(x0 + PW - 6, WT2 - 6, 'om många år', 'font-size="14" text-anchor="end"');
    }
    ut += txt(x0 + PW / 2, 226, p.under, 'font-size="15"') + '  </g>\n';
  });
  H1.a1 = { BB, WT, WT2 };
  S4.skriv(F4('a1'), W, HH, 'Två genomskärningar av mark med en brunn. Till vänster ligger grundvattnet kvar på samma nivå. Till höger sjunker grundvattnet med tiden till under brunnens botten.', ut);
}

// ---------- A2. Hållbar utvecklings tre dimensioner (struktur, Venn) ----------
// Förlagan: samma placering av cirklarna. Förlagans extra text ("hållbarhet" under varje namn, "Miljö och natur",
// "Människor", "Resurser och ekonomi") tas inte med (ordern) utan rapporteras.
{
  const R = 86, CX = 220, CY = 4 + R + VK2 * R / 2, HH = Math.ceil(CY + VK2 * R / 2 + R + 4);
  const { ut: v, C } = venn(CX, CY, R);
  let ut = v;
  const NAMN = { ekologisk: [C.ekologisk[0] - 0.36 * R, C.ekologisk[1] - 0.22 * R], social: [C.social[0] + 0.36 * R, C.social[1] - 0.22 * R], ekonomisk: [C.ekonomisk[0], C.ekonomisk[1] + 0.5 * R] };
  for (const d of DIM) ut += txt(NAMN[d][0], NAMN[d][1], d, `font-size="17" font-weight="bold" data-namn="${d}"`);
  const my = (2 * C.ekologisk[1] + C.ekonomisk[1]) / 3 + 2;
  // texten går över två cirkelkanter (som i förlagan): en smal kant i papperstonen runt bokstäverna håller linjerna borta
  ut += flera(CX, my - 3, ['hållbar', 'utveckling'], 15, 17, `font-weight="bold" stroke="${VATE}" stroke-width="4" stroke-linejoin="round" paint-order="stroke" data-mitt="1"`);
  H1.a2 = { R, C, mitt: [CX, my + 3] };
  S4.skriv(F4('a2'), W, HH, 'Tre cirklar som går in i varandra: ekologisk, ekonomisk och social. Där alla tre möts står hållbar utveckling.', ut);
}

// ---------- A3. Mobiltelefonen i de tre dimensionerna (struktur) ----------
{
  const HH = 246, CW = 142, G = 7, Y0 = 66, Y1 = 244, LH = 16.5;
  const PUNKTER = {
    ekologisk: [['metaller ur gruvor'], ['energi i gruvor', 'och fabriker'], ['gifter kan spridas'], ['metaller kan', 'återvinnas']],
    ekonomisk: [['kostnader för', 'material, energi', 'och löner'], ['arbetstillfällen'], ['en telefon som', 'håller länge är', 'billigare']],
    social: [['lön att leva på'], ['arbetstid'], ['skydd mot damm', 'och olyckor']],
  };
  let ut = telefon(...TELEFON);
  DIM.forEach((d, i) => {
    const x = i * (CW + G);
    ut += `  <g data-kolumn="${d}">\n` + rekt(x, Y0, CW, Y1 - Y0, TON[d], `rx="6" data-dimension="${d}"`);
    ut += txt(x + CW / 2, Y0 + 23, d, 'font-size="17" font-weight="bold" data-rubrik="1"');
    let y = Y0 + 50;
    for (const p of PUNKTER[d]) { ut += txt(x + 9, y, '•', 'font-size="14" text-anchor="start" data-punkt="1"') + flera(x + 19, y, p, 14, LH, 'text-anchor="start"'); y += p.length * LH + 6; }
    ut += '  </g>\n';
  });
  H1.a3 = { PUNKTER };
  S4.skriv(F4('a3'), W, HH, 'En mobiltelefon och tre kolumner. Ekologisk: metaller, energi, gifter, återvinning. Ekonomisk: kostnader, jobb, en telefon som håller länge. Social: lön, arbetstid, skydd på jobbet.', ut);
}

// ---------- B1. Tre mål i de tre dimensionerna (struktur) ----------
// Samma Venndiagram som A2, mindre och utan mitttexten. Målnumren står i sina delar (signaturfärg). Namnen ryms inte i
// delarna: de står utanför cirklarna med en tunn linje till numret, mål 14 till vänster, mål 1 och 8 till höger.
// Mål 1 och 8 ligger längs överlappets mittlinje, bort från mitten där alla tre möts; 8 under 1.
{
  const R = 68, CX = 178, CY = 6 + R + VK2 * R / 2, HH = Math.ceil(CY + VK2 * R / 2 + R + 6), XR = 300;
  const { ut: v, C } = venn(CX, CY, R);
  let ut = v;
  const NAMN = { ekologisk: [C.ekologisk[0] - 0.3 * R, C.ekologisk[1] - 0.42 * R], social: [C.social[0] + 0.3 * R, C.social[1] - 0.42 * R], ekonomisk: [C.ekonomisk[0], C.ekonomisk[1] + 0.68 * R] };
  for (const d of DIM) ut += txt(NAMN[d][0], NAMN[d][1], d, `font-size="15" font-weight="bold" data-namn="${d}"`);
  // överlappet ekonomisk–social: mittpunkt och riktning bort från den ekologiska cirkeln
  const [ex, ey] = C.ekonomisk, [sx, sy] = C.social, dl = Math.hypot(sx - ex, sy - ey), M = [(ex + sx) / 2, (ey + sy) / 2];
  let ax = -(sy - ey) / dl, ay = (sx - ex) / dl;
  if ((M[0] - C.ekologisk[0]) * ax + (M[1] - C.ekologisk[1]) * ay < 0) { ax = -ax; ay = -ay; }
  const langs = t => [M[0] + ax * t * R, M[1] + ay * t * R];
  // målen: [nummer, numrets mitt, namnrader, namnets första baslinje, ankare]
  const p14 = [C.ekologisk[0] - 0.45 * R, C.ekologisk[1] + 0.2 * R], p1 = langs(0.26), p8 = langs(0.6);
  const MAL = [
    ['14', p14, ['Hav och', 'marina', 'resurser'], [2, p14[1] - 10], 'start'],
    ['1', p1, ['Ingen fattigdom'], [XR, p1[1] - 2], 'start'],
    ['8', p8, ['Anständiga', 'arbetsvillkor och', 'ekonomisk tillväxt'], [XR, p1[1] + 26], 'start'],
  ];
  H1.b1 = { R, C, mal: [] };
  for (const [n, [nx, ny], rader, [tx, ty], sida] of MAL) {
    const nb = n.length * 5 + 4, hoger = tx > nx;
    ut += `  <g data-mal="${n}">\n` + txt(nx, ny + 6, n, `font-size="17" font-weight="bold" fill="${SIGN}" data-malnummer="${n}"`);
    // linjen: från numrets kant till namnets första rad
    ut += linje(hoger ? nx + nb : nx - nb, ny, hoger ? tx - 6 : tx + 64, ty - 5, INK, 0.9, 'data-ledare="1"');
    ut += flera(tx, ty, rader, 14, 16, `text-anchor="${sida}" data-malnamn="${n}"`) + '  </g>\n';
    H1.b1.mal.push({ n, x: nx, y: ny });
  }
  S4.skriv(F4('b1'), W, HH, 'Tre cirklar för ekologisk, ekonomisk och social hållbarhet. Mål 14 Hav och marina resurser står i den ekologiska cirkeln. Mål 1 Ingen fattigdom och mål 8 Anständiga arbetsvillkor och ekonomisk tillväxt står där den ekonomiska och den sociala cirkeln överlappar.', ut);
}

// ---------- B2. Sex mål och kemin (struktur, lista) ----------
// Två kolumner: målnummer (signaturfärg) och namn | vad kemin gör. Radnumren 1–6 skrivs inte ut.
{
  const RH = 39, Y0 = 4, XN = 26, XT = 33, XK = 254, LH = 16.5;
  const RADER = [
    ['3', ['God hälsa och', 'välbefinnande'], ['mäta gifter, ta fram', 'läkemedel']],
    ['6', ['Rent vatten och', 'sanitet för alla'], ['rena vatten']],
    ['7', ['Hållbar energi för alla'], ['batterier som', 'lagrar energi']],
    ['12', ['Hållbar konsumtion', 'och produktion'], ['återvinna metaller']],
    ['13', ['Bekämpa klimatförändringarna'], ['förstå och mäta', 'växthusgaser']],
    ['14', ['Hav och marina resurser'], ['mäta näringsämnen', 'och miljögifter']],
  ];
  const HH = Y0 + RADER.length * RH + 4;
  let ut = '';
  RADER.forEach(([n, namn, kemi], i) => {
    const y = Y0 + i * RH, mitt = y + RH / 2, y1 = n2 => mitt - (n2 - 1) * LH / 2 + 5;
    ut += `  <g data-rad="${i + 1}">\n`;
    if (i) ut += linje(4, y, W - 4, y, INK, 0.7, 'data-skiljelinje="1"');
    ut += txt(XN, y1(namn.length), n, `font-size="16" font-weight="bold" fill="${SIGN}" text-anchor="end" data-malnummer="${n}"`);
    ut += flera(XT, y1(namn.length), namn, 15, LH, 'text-anchor="start" data-kolumn="mal"') + flera(XK, y1(kemi.length), kemi, 15, LH, 'text-anchor="start" data-kolumn="kemi"') + '  </g>\n';
  });
  H1.b2 = RADER.map(r => r[0]);
  S4.skriv(F4('b2'), W, HH, 'Lista med sex globala mål: 3 hälsa, 6 rent vatten, 7 energi, 12 konsumtion, 13 klimat och 14 hav, och vad kemin gör för varje mål.', ut);
}

// ---------- B3. Mobiltelefonen och de globala målen (struktur) ----------
// Samma mobil som A3. Fyra rader: delen till vänster, en kort pil, målnumren (signaturfärg) med namnet i mindre text.
{
  const Y0 = 82, RG = 12, LH = 16.5, XD = 168, P1 = 176, P2 = 204, XN = 232, XT = 238;
  const RADER = [
    [['metallerna'], [['12', ['Hållbar konsumtion', 'och produktion']]]],
    [['energin i gruvor', 'och fabriker'], [['7', ['Hållbar energi för alla']], ['13', ['Bekämpa klimatförändringarna']]]],
    [['gifter i vattendrag'], [['3', ['God hälsa och välbefinnande']], ['6', ['Rent vatten och sanitet för alla']]]],
    [['löner, arbetstider', 'och säkerhet'], [['8', ['Anständiga arbetsvillkor och', 'ekonomisk tillväxt']]]],
  ];
  let ut = telefon(...TELEFON), y = Y0;
  RADER.forEach(([del, mal], i) => {
    const nMal = mal.reduce((a, m) => a + m[1].length, 0), n = Math.max(del.length, nMal);
    ut += `  <g data-rad="${i + 1}" data-mal="${mal.map(m => m[0]).join(',')}">\n` + flera(XD, y, del, 15, LH, 'text-anchor="end" data-del-text="1"');
    ut += pil(P1, y - 5, P2, y - 5, INK, 1.8, 'data-pil="1"');
    let yy = y;
    for (const [nr, namn] of mal) { ut += txt(XN, yy, nr, `font-size="16" font-weight="bold" fill="${SIGN}" text-anchor="end" data-malnummer="${nr}"`) + flera(XT, yy, namn, 14, LH, 'text-anchor="start"'); yy += namn.length * LH; }
    ut += '  </g>\n';
    y += n * LH + RG;
  });
  const HH = Math.ceil(y - RG - LH + 8);
  H1.b3 = RADER.map(r => r[1].map(m => m[0]).join(','));
  S4.skriv(F4('b3'), W, HH, 'En mobiltelefon och fyra rader. Metallerna hör till mål 12. Energin till mål 7 och 13. Gifter i vattendrag till mål 3 och 6. Löner och säkerhet till mål 8.', ut);
}

// ---------- C1. Att vänta på bevis eller agera i tid (förlopp, steg 1–3 i två rader) ----------
// Två tidslinjer, lika långa, tiden åt höger. Misstanken (steg 1) står på samma tidpunkt i båda raderna. Undre radens
// steg 2 ligger direkt efter, före övre radens steg 2 – alltså tidigt; i signaturfärg.
{
  const HH = 212, XA = 16, XB = 428, YL = [52, 158];
  const RADER = [
    { titel: 'utan försiktighet', steg: [[30, ['misstanke', 'om risk']], [170, ['ämnet används', 'och sprids']], [410, ['skadan bevisas,', 'förbud'], 'end']] },
    { titel: 'med försiktighet', steg: [[30, ['misstanke', 'om risk']], [118, ['försiktighetsåtgärd:', 'mindre utsläpp'], 'start', true], [318, ['forskningen', 'fortsätter']]] },
  ];
  let ut = '';
  RADER.forEach((r, i) => {
    const y = YL[i];
    ut += `  <g data-tidslinje="${i + 1}">\n` + txt(XA, y - 24, r.titel, 'font-size="15" font-weight="bold" font-style="italic" text-anchor="start" data-rubrik="1"');
    ut += pil(XA, y, XB, y, INK, 2, 'data-tid="1"');
    r.steg.forEach(([x, rader, anchor = 'start', mark], k) => {
      const f = mark ? SIGN : INK, tx = anchor === 'start' ? x - 8 : x + 8;
      ut += cirkel(x, y, 5, f, f, 1, `data-punkt="${k + 1}" data-x="${x}"`);
      ut += txt(tx, y + 24, `<tspan font-weight="bold" fill="${SIGN}">${k + 1}</tspan> ${rader[0]}`, `font-size="15" text-anchor="${anchor}" fill="${f}" data-steg="${k + 1}"${mark ? ' data-markerad="1"' : ''}`);
      ut += txt(anchor === 'start' ? tx + 12 : tx, y + 41, rader[1], `font-size="15" text-anchor="${anchor}" fill="${f}"`);
    });
    if (i === 0) {   // "många år" mellan steg 2 och 3
      const a = r.steg[1][0] + 10, b = r.steg[2][0] - 10, yy = y - 12;
      ut += linje(a, yy, b, yy, INK, 1, 'data-langt="1"') + linje(a, yy - 4, a, yy + 4, INK, 1) + linje(b, yy - 4, b, yy + 4, INK, 1);
      ut += txt((a + b) / 2, yy - 6, 'många år', 'font-size="14" font-style="italic"');
    }
    ut += '  </g>\n';
  });
  H1.c1 = RADER.map(r => r.steg.map(s => s[0]));
  S4.skriv(F4('c1'), W, HH, 'Två tidslinjer. Utan försiktighet: misstanke, ämnet används och sprids i många år, sedan bevis och förbud. Med försiktighet: misstanke, försiktighetsåtgärd direkt, forskningen fortsätter.', ut);
}

// ---------- C2. DDT i en näringskedja (förlopp, steg 1–4) ----------
// Fyra rutor, pilar i ätriktningen. Prickar i signaturfärg för DDT, dubbelt så många för varje steg, inga siffror.
// Under ruta 4 ett ägg med tunt, sprucket skal.
{
  const HH = 226, BW = 92, G = 24, Y0 = 6, Y1 = 150, LH = 17;
  const RUTOR = [['insekter och', 'plankton'], ['små fiskar'], ['större', 'fiskar'], ['rovfågel']], PRICKAR = [2, 4, 8, 16];
  let ut = '';
  RUTOR.forEach((namn, i) => {
    const x = i * (BW + G), cx = x + BW / 2;
    ut += `  <g data-ruta="${i + 1}" data-prickar="${PRICKAR[i]}">\n` + rekt(x + 1, Y0, BW - 2, Y1 - Y0, 'none', `rx="6" stroke="${INK}" stroke-width="1.5"`);
    ut += nummer(cx, Y0 + 22, i + 1) + flera(cx, Y0 + 42, namn, 15, LH);
    const n = PRICKAR[i], kol = 4, rad = Math.ceil(n / kol), sp = 13, yp = Y0 + 102 - (rad - 1) * sp / 2;
    for (let k = 0; k < n; k++) { const r = Math.floor(k / kol), iRad = Math.min(kol, n - r * kol), c = k % kol;
      ut += cirkel(cx + (c - (iRad - 1) / 2) * sp, yp + r * sp, 3.6, SIGN, 'none', 0, 'data-ddt="1"'); }
    ut += '  </g>\n';
    if (i < 3) ut += pil(x + BW + 3, (Y0 + Y1) / 2, x + BW + G - 3, (Y0 + Y1) / 2, INK, 2, 'data-pil="1"');
  });
  // ägget under ruta 4: tunt skal (smal kontur) med en spricka
  const ex = 3 * (BW + G) + BW / 2, ey = 188;
  ut += `  <g data-del="agg">\n  <path d="M${ex} ${ey - 26}C${ex + 15} ${ey - 26} ${ex + 20} ${ey - 4} ${ex + 20} ${ey + 6}C${ex + 20} ${ey + 20} ${ex + 11} ${ey + 28} ${ex} ${ey + 28}C${ex - 11} ${ey + 28} ${ex - 20} ${ey + 20} ${ex - 20} ${ey + 6}C${ex - 20} ${ey - 4} ${ex - 15} ${ey - 26} ${ex} ${ey - 26}Z" fill="${VATE}" stroke="${INK}" stroke-width="1"/>\n`;
  ut += `  <path d="M${ex - 19} ${ey}l7 -5l5 7l6 -8l5 6l6 -5l9 4" fill="none" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round" data-spricka="1"/>\n  </g>\n`;
  ut += txt(ex - 30, ey + 6, 'tunna äggskal', 'font-size="15" text-anchor="end"');
  H1.c2 = { PRICKAR, ex, BW, G };
  S4.skriv(F4('c2'), W, HH, 'En näringskedja i fyra steg: insekter och plankton, små fiskar, större fiskar, rovfågel. Prickar visar att mängden DDT ökar för varje steg. Under rovfågeln ett ägg med tunt sprucket skal.', ut);
}

// ---------- C3. Hur PFAS sprids (förlopp, steg 1–4) ----------
// Fyra rutor i rad med pilar; produkterna under varandra i ruta 1. Under hela raden en tunn linje: "bryts nästan inte ner".
{
  const HH = 186, BW = [100, 88, 90, 100], G = (W - 2 - BW.reduce((a, b) => a + b, 0)) / 3, Y0 = 6, Y1 = 140, LH = 17;
  const STEG = [['produkter'], ['jord och', 'vatten'], ['dricksvatten'], ['människors', 'blod']];
  const PRODUKTER = ['regnjacka', 'stekpanna', 'pizzakartong', 'brandskum'];
  let ut = '', x = 1;
  STEG.forEach((namn, i) => {
    const cx = x + BW[i] / 2;
    ut += `  <g data-ruta="${i + 1}">\n` + rekt(x, Y0, BW[i], Y1 - Y0, 'none', `rx="6" stroke="${INK}" stroke-width="1.5"`);
    ut += nummer(cx, Y0 + 22, i + 1) + flera(cx, Y0 + 42, namn, 15, LH);
    if (i === 0) ut += flera(cx, Y0 + 66, PRODUKTER, 14, 16.5, 'data-produkt="1"');
    ut += '  </g>\n';
    if (i < 3) ut += pil(x + BW[i] + 3, (Y0 + Y1) / 2, x + BW[i] + G - 3, (Y0 + Y1) / 2, INK, 2, 'data-pil="1"');
    x += BW[i] + G;
  });
  ut += linje(1, 156, W - 1, 156, INK, 1, 'data-tunn-linje="1"') + txt(W / 2, 176, 'bryts nästan inte ner', 'font-size="15" font-style="italic"');
  S4.skriv(F4('c3'), W, HH, 'Fyra steg: produkter som regnjacka, stekpanna, pizzakartong och brandskum, sedan jord och vatten, dricksvatten och människors blod. PFAS bryts nästan inte ner.', ut);
}

// ---------- Kontroll av delkapitel h1, räknat ur de skrivna filerna ----------
{
  const las4 = id => S4.las(F4(id));
  const TILL4 = new Set([INK, SIGN, VATE, VATSKA, ...Object.values(TON), 'none'].map(s => s.toLowerCase()));
  const ID4 = ['a1', 'a2', 'a3', 'b1', 'b2', 'b3', 'c1', 'c2', 'c3'];
  for (const id of ID4) {
    const s = las4(id), namn = 'h1-' + id.toUpperCase();
    const vb = s.match(/viewBox="0 0 (\d+) (\d+)"/);
    kolla(`${namn} mått`, +vb[1] === W && +vb[2] <= 260, `${vb[1]} × ${vb[2]}`);
    const fs = [...s.matchAll(/font-size="([\d.]+)"/g)].map(m => +m[1]);
    kolla(`${namn} minsta text`, Math.min(...fs) >= MINTEXT, `${Math.min(...fs)} enheter`);
    const farg = [...s.matchAll(/(?:fill|stroke)="([^"]+)"/g)].map(m => m[1].toLowerCase()), utanfor = [...new Set(farg.filter(f => !TILL4.has(f)))];
    kolla(`${namn} palett`, !utanfor.length, utanfor.length ? 'utanför: ' + utanfor.join(', ') : `${new Set(farg).size} färger, alla i paletten`);
    kolla(`${namn} platt`, !/<(linearGradient|radialGradient|filter|pattern|clipPath|image)\b|opacity=/.test(s), 'inga gradienter, filter, urklipp, inbäddade bilder eller genomskinlighet');
    kolla(`${namn} transparent`, !/<rect[^>]*width="440"[^>]*fill="(?!none)/.test(s), 'ingen bakgrundsyta');
    kolla(`${namn} inga FN-färger`, !/#(e5243b|dda63a|4c9f38|c5192d|ff3a21|26bde2|fcc30b|a21942|fd6925|dd1367|fd9d24|bf8b2e|3f7e44|0a97d9|56c02b|00689d|19486a)/i.test(s), 'ingen av de sjutton målfärgerna');
  }
  // tonplattorna: samma ordning och samma toner i A2, A3 och B1
  const dims = s => [...s.matchAll(/<(?:circle|rect)[^>]*fill="([^"]+)"[^>]*data-dimension="(\w+)"/g)].map(m => `${m[2]}:${m[1]}`);
  const vantat = DIM.map(d => `${d}:${TON[d]}`).join(' ');
  for (const id of ['a2', 'a3', 'b1']) kolla(`h1-${id.toUpperCase()} tonplattor`, dims(las4(id)).join(' ') === vantat, dims(las4(id)).join(' '));
  // Venn: läget räknat mot cirklarna
  const inne = (C, R, x, y) => DIM.filter(d => Math.hypot(x - C[d][0], y - C[d][1]) < R);
  {
    const { R, C, mitt } = H1.a2, s = las4('a2');
    kolla('h1-A2 mitten', inne(C, R, ...mitt).length === 3 && /data-mitt="1">hållbar</.test(s) && /data-mitt="1">utveckling</.test(s), `"hållbar utveckling" där alla tre möts (${inne(C, R, ...mitt).join(', ')})`);
    kolla('h1-A2 förlagans placering', C.ekologisk[0] < C.ekonomisk[0] && C.ekonomisk[0] < C.social[0] && C.ekonomisk[1] > C.ekologisk[1] && C.ekologisk[1] === C.social[1], 'ekologisk uppe till vänster, social uppe till höger, ekonomisk nere i mitten');
    const namnOk = DIM.every(d => { const m = s.match(new RegExp(`<text x="([\\d.]+)" y="([\\d.]+)"[^>]*data-namn="${d}"`)); const i = inne(C, R, +m[1], +m[2] - 5); return i.length === 1 && i[0] === d; });
    kolla('h1-A2 namnen i sina egna delar', namnOk, 'varje namn står i den del av sin cirkel som inte överlappar');
  }
  {
    const { R, C, mal } = H1.b1, s = las4('b1'), d = n => inne(C, R, mal.find(m => m.n === n).x, mal.find(m => m.n === n).y).join('+');
    kolla('h1-B1 målens lägen', d('14') === 'ekologisk' && d('1') === 'ekonomisk+social' && d('8') === 'ekonomisk+social' && mal[1].y < mal[2].y,
      `14 i ${d('14')}, 1 i ${d('1')}, 8 i ${d('8')} under 1`);
    kolla('h1-B1 utan mitttext', !/hållbar|utveckling/.test(s.replace(/<title[^]*?<\/title>/, '')), 'ingen text "hållbar utveckling"');
    const nr = [...s.matchAll(/fill="([^"]+)"[^>]*data-malnummer="(\d+)"/g)].map(m => `${m[2]}:${m[1]}`), nm = [...s.matchAll(/<text [^>]*fill="([^"]+)"[^>]*data-malnamn/g)].map(m => m[1]);
    kolla('h1-B1 nummer och namn', nr.every(x => x.endsWith(SIGN)) && nm.every(f => f === INK) && nr.length === 3, `nummer i signaturfärg (${nr.map(x => x.split(':')[0]).join(', ')}), namn i textfärg`);
  }
  {
    const s = las4('a1'), { BB, WT, WT2 } = H1.a1, p = i => s.split('<g data-panel=')[i];
    kolla('h1-A1 vänster', WT < BB && (p(1).match(/data-yta=/g) || []).length === 1 && /vattnet räcker/.test(p(1)), `en grundvattenyta (y ${WT}) över brunnens botten (y ${BB})`);
    kolla('h1-A1 höger', WT < BB && WT2 > BB && /data-lage="i dag"/.test(p(2)) && /data-lage="om många år"/.test(p(2)) && /brunnen sinar/.test(p(2)), `i dag y ${WT}, om många år y ${WT2}, under brunnens botten y ${BB}`);
    kolla('h1-A1 samma brunn och regn', p(1).match(/data-brunn="[^"]+"/g).join() === p(2).match(/data-brunn="[^"]+"/g).join() && p(1).match(/data-regn/g).length === p(2).match(/data-regn/g).length, 'samma brunn, lika mycket regn');
  }
  {
    const s = las4('a3'), k = d => (s.split(`data-kolumn="${d}"`)[1].split('</g>')[0].match(/data-punkt/g) || []).length;
    kolla('h1-A3 punkterna', DIM.map(k).join('/') === '4/3/3' && !/<polygon/.test(s), `${DIM.map(k).join('/')} punkter, inga pilar`);
  }
  {
    const s = las4('b2'), nr = [...s.matchAll(/data-malnummer="(\d+)"/g)].map(m => m[1]), sign = (s.match(new RegExp(`fill="${SIGN}"`, 'g')) || []).length;
    kolla('h1-B2 listan', nr.join(',') === '3,6,7,12,13,14' && sign === 6 && !/data-steg/.test(s), `målen ${nr.join(', ')} i signaturfärg, inga radnummer`);
  }
  {
    const tel = id => las4(id).match(/<g data-del="telefon">[\s\S]*?<\/g>/)[0];
    kolla('h1-B3 samma mobil som A3', tel('a3') === tel('b3'), 'mobilkonturen tecken för tecken lika');
    kolla('h1-B3 raderna', H1.b3.join(' | ') === '12 | 7,13 | 3,6 | 8' && (las4('b3').match(/<polygon/g) || []).length === 4, `mål per rad: ${H1.b3.join(' | ')}; fyra korta pilar`);
  }
  {
    const [o, u] = H1.c1, s = las4('c1');
    kolla('h1-C1 tidslinjerna', o[0] === u[0] && u[1] < o[1] && o[2] === Math.max(...o, ...u) && /data-markerad="1"/.test(s) && /många år/.test(s),
      `steg 1 samma tidpunkt (x ${o[0]}); undre steg 2 vid x ${u[1]}, före övre steg 2 (x ${o[1]}); övre steg 3 längst till höger (x ${o[2]})`);
    const l = [...s.matchAll(/<line x1="([\d.]+)"[^>]*x2="([\d.]+)"[^>]*data-tid/g)].map(m => +m[2] - +m[1]);
    kolla('h1-C1 lika långa', l.length === 2 && l[0] === l[1], `${l.join(' = ')} enheter`);
  }
  {
    const s = las4('c2'), p = [1, 2, 3, 4].map(i => (s.split(`data-ruta="${i}"`)[1].split('</g>')[0].match(/data-ddt/g) || []).length);
    const ok = p.every((n, i) => !i || n > p[i - 1]);
    kolla('h1-C2 DDT ökar', ok && !/\d+ ?(mg|µg|ppm)/.test(s), `prickar ${p.join(' < ')}, inga siffror för halten`);
    const { ex, BW, G } = H1.c2;
    kolla('h1-C2 ägget under ruta 4', ex > 3 * (BW + G) && ex < 3 * (BW + G) + BW && /data-spricka/.test(s) && /tunna äggskal/.test(s), 'ägg med spricka och texten "tunna äggskal"');
  }
  {
    const s = las4('c3');
    kolla('h1-C3 stegen', (s.match(/data-steg="\d"/g) || []).length === 4 && (s.match(/<polygon/g) || []).length === 3 && (s.match(/data-produkt/g) || []).length === 4 && /bryts nästan inte ner/.test(s),
      'fyra steg, tre pilar, fyra produkter, linjen under raden');
  }
}

// =====================================================================================================================
// Kapitel 4 Hållbar utveckling och kretslopp, delkapitel 2 "De sex principerna", text A "Resurser och spridning",
// B "Halt och tid" och C "Jämvikt och egenskaper" (arbetsordern Kap4-D2-A-C, 2026-12-09). Alla på Standard och Enkel.
//
//   h2-a1  Förnybara och ändliga resurser (struktur, två kolumner)
//   h2-a2  Samma koppar, samlad eller utspridd (struktur, jämförelse)
//   h2-a3  Fyra vägar från en utsläppskälla (struktur)
//   h2-a4  Samlad och spridd förorening (struktur, efter Joachims förlaga)
//   h2-b1  Enheter för halt (struktur, lista)
//   h2-b2  Utspädning (struktur, efter Joachims förlaga)
//   h2-b3  Bioackumulation (struktur)
//   h2-b4  Fördröjd effekt och tröskeleffekt (struktur, jämförelse)
//   h2-c1  Balans, ökning och minskning (struktur, efter Joachims förlaga)
//   h2-c2  Dynamisk jämvikt mellan luft och hav (förlopp, steg 1–3)
//   h2-c3  Buffertverkan med kalk i marken (struktur, jämförelse)
//   h2-c4  Egenskaper och vad de leder till (struktur, lista)
//
// Färger som i h1: text och konturer #2d4a35, signaturfärg #5a9668, vatten #a8c4d8 (h1-a1), papperston #f5f0e4.
// Ämnet (prickarna i A4, B2, B3 och C2) i signaturfärgen, som DDT-prickarna i h1-c2, med en tunn mörk kant så att de
// syns mot vattnet. Kopparn i A2 i kopparfärgen #C88033 (KOMPONENTER 9.1, som m3-b1). Kalken i C3 i en ljus grå ton
// #d6d2c8 (ordern: "en ljus, grå ton"; ingen sådan fanns i paletten). De breda pilarna (C1, C2, B3) är block i textfärgen,
// med bredden i data-bredd: bredden bär betydelsen (ordern). Biblioteket har inga produktkonturer utom mobilen, så A2 har
// sex likadana små rutor med namn (ordern). Fisken i B3 är fossila-verktygets fisksymbol (k3-j2: kropp och stjärt) ritad
// som kontur i stället för fylld, så att prickarna syns i den.
const UT5 = path.join(__dirname, '..', 'kapitel', 'hallbar-utveckling', 'delkapitel', 'sex-principer', 'img');
const S5 = skrivare(UT5), F5 = id => `h2-${id}.svg`;
const KALK = '#d6d2c8';
const { sub: subH2 } = require('./lib-svg-bokstav.js');
const H2 = {};
// ämnet: en prick i signaturfärg med tunn kant
const prick5 = (x, y, tag = 'data-amne="1"', r = 4.2) => cirkel(x, y, r, SIGN, INK, 0.7, tag);
const ram5 = (x, y, w, h, extra = '') => rekt(x, y, w, h, 'none', `rx="6" stroke="${INK}" stroke-width="1.5" ${extra}`);
// bred pil som block: skaftet b brett, spetsen bredare; bredden står i data-bredd
const blockPil = (x1, y1, x2, y2, b, tag = '', farg = INK) => {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
  const hl = Math.min(L * 0.5, 10 + b * 0.5), hb = b / 2 + 6, bx = x2 - ux * hl, by = y2 - uy * hl;
  const P = [[x1 + nx * b / 2, y1 + ny * b / 2], [bx + nx * b / 2, by + ny * b / 2], [bx + nx * hb, by + ny * hb], [x2, y2],
    [bx - nx * hb, by - ny * hb], [bx - nx * b / 2, by - ny * b / 2], [x1 - nx * b / 2, y1 - ny * b / 2]];
  return `  <polygon points="${P.map(p => r2(p[0]) + ',' + r2(p[1])).join(' ')}" fill="${farg}" data-bredd="${b}" ${tag}/>\n`;
};
const regn5 = (x, y) => `  <path d="M${r2(x)} ${r2(y)}q-4.5 8 0 11.5q4.5 -3.5 0 -11.5Z" fill="${VATSKA}" stroke="${INK}" stroke-width="0.9" data-regn="1"/>\n`;
// rutnät: n prickar i kol kolumner, mitten (cx, cy), avstånd dx, dy
const rutnat = (n, kol, cx, cy, dx, dy) => { const rad = Math.ceil(n / kol), ut = [];
  for (let k = 0; k < n; k++) { const r = Math.floor(k / kol), c = k % kol; ut.push([cx + (c - (kol - 1) / 2) * dx, cy + (r - (rad - 1) / 2) * dy]); } return ut; };

// ---------- A1. Förnybara och ändliga resurser (struktur, två kolumner) ----------
{
  const HH = 186, X = [8, 232], LH = 24;
  const KOL5 = [
    { namn: 'förnybara', farg: SIGN, punkter: ['skog', 'vatten', 'biomassa'], under: ['fylls på inom en', 'människas livstid'] },
    { namn: 'ändliga', farg: INK, punkter: ['kol', 'olja', 'naturgas', 'metallmalmer'], under: ['fylls inte på i den takt', 'vi använder dem'] },
  ];
  let ut = linje(220, 6, 220, HH - 6, INK, 0.8, 'data-skiljelinje="1"');
  KOL5.forEach((k, i) => {
    const x = X[i];
    ut += `  <g data-kolumn="${k.namn}">\n` + txt(x, 22, k.namn, `font-size="17" font-weight="bold" fill="${k.farg}" text-anchor="start" data-rubrik="1"`);
    k.punkter.forEach((p, j) => { ut += txt(x + 4, 52 + j * LH, '•', 'font-size="15" text-anchor="start" data-punkt="1"') + txt(x + 18, 52 + j * LH, p, 'font-size="15" text-anchor="start"'); });
    ut += flera(x, 52 + 4 * LH + 4, k.under, 14, 17, 'text-anchor="start" font-style="italic" data-under="1"') + '  </g>\n';
  });
  H2.a1 = KOL5.map(k => k.punkter.length);
  S5.skriv(F5('a1'), W, HH, 'Två kolumner. Förnybara: skog, vatten och biomassa, som fylls på inom en människas livstid. Ändliga: kol, olja, naturgas och metallmalmer, som inte fylls på i den takt vi använder dem.', ut);
}

// ---------- A2. Samma koppar, samlad eller utspridd (struktur, jämförelse) ----------
// Vänster: kabeln i genomskärning, tolv kopparprickar tätt i ledaren. Höger: sex likadana små rutor med produktnamn
// (biblioteket har inga produktkonturer utom mobilen), två kopparprickar i varje.
{
  const HH = 226, Y0 = 30, Y1 = 196, BX = [6, 226], BW = 208;
  let ut = txt(W / 2, 18, 'lika mycket koppar', 'font-size="15" font-weight="bold"');
  // vänster ruta: kabeln
  const cx = BX[0] + BW / 2, cy = 106;
  ut += `  <g data-ruta="samlad">\n` + ram5(BX[0], Y0, BW, Y1 - Y0);
  ut += cirkel(cx, cy, 58, VATE, INK, 2, 'data-del="isolering"') + cirkel(cx, cy, 24, 'none', INK, 1.5, 'data-del="ledare"');
  AM.packning(12, 5).forEach(p => { ut += cirkel(cx + p.x, cy + p.y, 4.2, KOPPAR, 'none', 0, 'data-koppar="1"'); });
  ut += txt(cx, 184, 'kabel', 'font-size="14"') + '  </g>\n';
  // höger ruta: sex produkter
  const PROD = ['mobil', 'laddare', 'hörlurar', 'dator', 'surfplatta', 'klocka'], PW = 88, PH = 46;
  ut += `  <g data-ruta="utspridd">\n` + ram5(BX[1], Y0, BW, Y1 - Y0);
  PROD.forEach((p, k) => {
    const x = BX[1] + 12 + (k % 2) * (PW + 8), y = Y0 + 10 + Math.floor(k / 2) * (PH + 8);
    ut += rekt(x, y, PW, PH, 'none', `rx="4" stroke="${INK}" stroke-width="1.2" data-produkt="${p}"`) + txt(x + PW / 2, y + 18, p, 'font-size="14"');
    [-7, 7].forEach(d => { ut += cirkel(x + PW / 2 + d, y + 33, 4.2, KOPPAR, 'none', 0, 'data-koppar="1"'); });
  });
  ut += '  </g>\n';
  ut += txt(BX[0] + BW / 2, 216, 'samlad: lätt att återvinna', 'font-size="14"') + txt(BX[1] + BW / 2, 216, 'utspridd: svårt att återvinna', 'font-size="14"');
  S5.skriv(F5('a2'), W, HH, 'Till vänster en kabel med tolv kopparatomer samlade i ledaren. Till höger sex små produkter med två kopparatomer i varje. Båda innehåller lika mycket koppar.', ut);
}

// ---------- A3. Fyra vägar från en utsläppskälla (struktur) ----------
// Inga stegnummer: vägarna är inte ett förlopp. Pilarna går ut från källan till var sin rad.
{
  const HH = 184, BX = 4, BW = 110, CY = 92, XT = 168, LH = 17;
  const RADER = [['luft', ['vindar'], 26], ['vatten', ['regn, vattendrag,', 'havsströmmar'], 72], ['mark', ['ner till grundvattnet'], 128], ['organismer', ['näringskedjor'], 172]];
  let ut = rekt(BX, CY - 22, BW, 44, 'none', `rx="6" stroke="${INK}" stroke-width="1.5" data-del="kalla"`) + txt(BX + BW / 2, CY + 5, 'utsläppskälla', 'font-size="15"');
  RADER.forEach(([namn, rader, y]) => {
    ut += `  <g data-vag="${namn}">\n` + pil(BX + BW + 4, CY, XT - 8, y - 5, INK, 1.8, 'data-pil="1"');
    ut += txt(XT, y, `<tspan font-weight="bold">${namn}:</tspan> ${rader[0]}`, 'font-size="15" text-anchor="start"');
    if (rader[1]) ut += txt(XT + (namn.length + 2) * 8.2, y + LH, rader[1], 'font-size="15" text-anchor="start"');
    ut += '  </g>\n';
  });
  S5.skriv(F5('a3'), W, HH, 'En utsläppskälla med fyra pilar: luft med vindar, vatten med regn, vattendrag och havsströmmar, mark ner till grundvattnet, och organismer i näringskedjor.', ut);
}

// ---------- A4. Samlad och spridd förorening (struktur, efter Joachims förlaga) ----------
// Förlagans upplägg: två rutor, pil emellan, 24 prickar tätt i ena hörnet (fyra kolumner, sex rader) och samma 24 jämnt
// fördelade (sex kolumner, fyra rader). Förlagans blå prickar och rutor blir bokens: ämnet i signaturfärg, rutorna som kontur.
{
  const HH = 172, BW = 172, BH = 132, X = [4, 264], Y0 = 4;
  let ut = '';
  ut += `  <g data-ruta="samlad">\n` + ram5(X[0], Y0, BW, BH);
  for (let k = 0; k < 24; k++) ut += prick5(X[0] + 18 + (k % 4) * 13, Y0 + 18 + Math.floor(k / 4) * 13);
  ut += '  </g>\n' + pil(X[0] + BW + 14, Y0 + BH / 2, X[1] - 14, Y0 + BH / 2, INK, 2, 'data-pil="1"');
  ut += `  <g data-ruta="spridd">\n` + ram5(X[1], Y0, BW, BH);
  rutnat(24, 6, X[1] + BW / 2, Y0 + BH / 2, 27, 30).forEach(([x, y]) => { ut += prick5(x, y); });
  ut += '  </g>\n';
  ut += txt(X[0] + BW / 2, 162, 'samlad förorening', 'font-size="15"') + txt(X[1] + BW / 2, 162, 'spridd förorening', 'font-size="15"');
  S5.skriv(F5('a4'), W, HH, 'Två rutor. I den vänstra ligger 24 prickar tätt ihop i ett hörn. I den högra är samma 24 prickar jämnt utspridda.', ut);
}

// ---------- B1. Enheter för halt (struktur, lista) ----------
{
  const RH = 34, Y0 = 4, XE = 8, XB = 104, XD = 286;
  const RADER = [['procent', 'hundradelar', '1 av 100'], ['promille', 'tusendelar', '1 av 1&#160;000'], ['ppm', 'miljondelar', '1 av 1&#160;000&#160;000'], ['mg/l', 'milligram per liter', 'i en liter vatten']];
  let ut = '';
  RADER.forEach(([e, b, d], i) => {
    const y = Y0 + i * RH, ty = y + RH / 2 + 5;
    ut += `  <g data-rad="${i + 1}">\n` + (i ? linje(4, y, W - 4, y, INK, 0.7, 'data-skiljelinje="1"') : '');
    ut += txt(XE, ty, e, `font-size="16" font-weight="bold" fill="${SIGN}" text-anchor="start" data-enhet="1"`) + txt(XB, ty, b, 'font-size="15" text-anchor="start"') + txt(XD, ty, d, 'font-size="15" text-anchor="start"') + '  </g>\n';
  });
  const yl = Y0 + RADER.length * RH;
  ut += linje(4, yl, W - 4, yl, INK, 1.2, 'data-skiljelinje="1"') + txt(XE, yl + 26, 'koldioxid i luften: drygt 400 ppm', 'font-size="15" font-style="italic" text-anchor="start"');
  S5.skriv(F5('b1'), W, Math.ceil(yl + 34), 'Lista över enheter för halt: procent är 1 av 100, promille 1 av 1 000, ppm 1 av 1 000 000, och mg/l är milligram i en liter vatten. Koldioxid i luften är drygt 400 ppm.', ut);
}

// ---------- B2. Utspädning (struktur, efter Joachims förlaga) ----------
// Förlagans upplägg: två bägare, pil med "mer vatten". Tolv prickar tätt i lite vatten, samma tolv glest i mycket vatten.
// "samma mängd" står en gång under båda, med en tunn klammer över båda bägarna.
{
  const HH = 228, BW = 104, BT = 24, BB = 168, X = [30, 306];
  const vatten = [128, 50];   // vattenytans höjd i vänster och höger bägare
  let ut = '';
  X.forEach((x, i) => {
    const cx = x + BW / 2;
    ut += `  <g data-bagare="${i + 1}">\n` + rekt(x + 2, vatten[i], BW - 4, BB - vatten[i] - 2, VATSKA, 'data-del="vatten"');
    const P = i === 0 ? rutnat(12, 4, cx, 148, 18, 11) : rutnat(12, 3, cx, 108, 26, 28);
    P.forEach(([px, py]) => { ut += prick5(px, py); });
    ut += `  <path d="M${x} ${BT}V${BB - 8}Q${x} ${BB} ${x + 8} ${BB}H${x + BW - 8}Q${x + BW} ${BB} ${x + BW} ${BB - 8}V${BT}" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round" data-del="bagare"/>\n`;
    ut += txt(cx, BB + 22, i === 0 ? 'högre halt' : 'lägre halt', 'font-size="15"') + '  </g>\n';
  });
  ut += pil(X[0] + BW + 22, 100, X[1] - 22, 100, INK, 2, 'data-pil="1"') + txt(W / 2, 88, 'mer vatten', 'font-size="15"');
  const k1 = X[0] + BW / 2, k2 = X[1] + BW / 2, ky = 200;
  ut += linje(k1, ky, k2, ky, INK, 1, 'data-klammer="1"') + linje(k1, ky - 6, k1, ky, INK, 1) + linje(k2, ky - 6, k2, ky, INK, 1);
  ut += txt(W / 2, 220, 'samma mängd', 'font-size="15" font-style="italic"');
  S5.skriv(F5('b2'), W, HH, 'Två bägare. Den vänstra har lite vatten och tolv prickar tätt ihop, högre halt. Den högra har mer vatten och samma tolv prickar glesare, lägre halt.', ut);
}

// ---------- B3. Bioackumulation (struktur) ----------
// Fisken: fossila-verktygets fisksymbol (k3-j2, kropp och stjärt) som kontur, större, så att prickarna syns i den.
// Glest med prickar i vattnet, tätt i fisken. Bred pil in (upptag), smal pil ut (utsöndring).
{
  const HH = 210, FX = 214, FY = 96, RX = 74, RY = 40;
  let ut = rekt(4, 4, W - 8, 172, VATSKA, `rx="6" stroke="${INK}" stroke-width="1.5" data-del="vatten"`);
  // prickar i vattnet: få, glest
  const VATTEN = [[34, 120], [70, 156], [150, 160], [300, 28], [392, 48], [410, 112]];
  ut += '  <g data-del="i-vattnet">\n' + VATTEN.map(([x, y]) => prick5(x, y, 'data-amne="1" data-plats="vatten"')).join('') + '  </g>\n';
  // fisken: kroppen (spets till vänster), stjärten till höger
  ut += `  <g data-del="fisk">\n  <path d="M${FX - RX} ${FY}Q${FX} ${FY - 2 * RY} ${FX + RX} ${FY}Q${FX} ${FY + 2 * RY} ${FX - RX} ${FY}Z" fill="${VATE}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>\n`;
  ut += `  <path d="M${FX + RX - 4} ${FY}L${FX + RX + 34} ${FY - 26}L${FX + RX + 34} ${FY + 26}Z" fill="${VATE}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>\n`;
  ut += cirkel(FX - RX + 22, FY - 6, 3, INK, 'none', 0, 'data-del="oga"');
  // prickar i fisken: tätt, ett rutnät innanför kroppen
  const iFisk = [];
  for (let gy = -2; gy <= 2; gy++) for (let gx = -4; gx <= 4; gx++) {
    const x = FX + 6 + gx * 12 + (gy % 2 ? 6 : 0), y = FY + gy * 11, t = (x - FX) / RX;
    if (Math.abs(t) < 0.78 && Math.abs(y - FY) < RY * (1 - t * t) - 7) iFisk.push([x, y]);
  }
  ut += iFisk.map(([x, y]) => prick5(x, y, 'data-amne="1" data-plats="fisk"')).join('') + '  </g>\n';
  // pilarna: in genom munnen, ut vid stjärten
  ut += blockPil(42, 40, FX - RX + 8, FY - 14, 16, 'data-pil="upptag"') + txt(16, 30, 'upptag', 'font-size="15" font-weight="bold" text-anchor="start"');
  ut += blockPil(FX + 40, FY + 32, 330, 146, 5, 'data-pil="utsondring"') + txt(338, 166, 'utsöndring', 'font-size="15" font-weight="bold" text-anchor="start"');
  ut += txt(W / 2, 200, 'upptag större än utsöndring', 'font-size="15" font-style="italic"');
  H2.b3 = { vatten: VATTEN.length, fisk: iFisk.length };
  S5.skriv(F5('b3'), W, HH, 'En fisk i vatten. I vattnet finns få prickar, i fisken många. En bred pil in, upptag, och en smal pil ut, utsöndring.', ut);
}

// ---------- B4. Fördröjd effekt och tröskeleffekt (struktur, jämförelse) ----------
// Två små diagram utan siffror. Vänster: tidsaxeln med "utsläpp" tidigt och "skadan märks" långt senare. Höger: tillförsel
// vågrätt, sjöns tillstånd lodrätt från klar till grumlig; kurvan nästan plan och sedan ett brant hopp vid gränsen.
{
  const HH = 164, YA = 118;
  let ut = '';
  // vänster
  ut += '  <g data-diagram="fordrojd">\n' + txt(102, 16, 'fördröjd effekt', 'font-size="15" font-weight="bold"');
  ut += pil(10, YA, 196, YA, INK, 2, 'data-axel="tid"') + txt(196, YA + 20, 'tid', 'font-size="14" text-anchor="end"');
  ut += cirkel(34, YA, 5, INK, INK, 1, 'data-markering="utslapp" data-x="34"') + txt(34, YA - 14, 'utsläpp', 'font-size="15"');
  ut += cirkel(170, YA, 5, SIGN, SIGN, 1, 'data-markering="skada" data-x="170"') + txt(186, YA - 14, 'skadan märks', 'font-size="15" text-anchor="end"');
  ut += linje(46, YA - 34, 158, YA - 34, INK, 1, 'stroke-dasharray="4 4" data-strack="1"') + '  </g>\n';
  // höger
  const X0 = 270, XE = 432, YT = 50;
  ut += '  <g data-diagram="troskel">\n' + txt(352, 16, 'tröskeleffekt', 'font-size="15" font-weight="bold"');
  ut += pil(X0, YA, XE, YA, INK, 2, 'data-axel="tillforsel"') + pil(X0, YA, X0, YT - 8, INK, 2, 'data-axel="tillstand"');
  ut += txt(XE, YA + 38, 'tillförsel', 'font-size="14" text-anchor="end"') + txt(X0 + 6, YT - 14, 'sjöns tillstånd', 'font-size="14" text-anchor="start"');
  ut += txt(X0 - 6, YA - 4, 'klar', 'font-size="14" text-anchor="end"') + txt(X0 - 6, YT + 12, 'grumlig', 'font-size="14" text-anchor="end"');
  const GX = 368;
  ut += linje(GX, YA, GX, YT, INK, 1.2, 'stroke-dasharray="5 4" data-grans="1"') + txt(GX, YA + 20, 'gräns', 'font-size="14"');
  ut += `  <path d="M${X0 + 6} ${YA - 10}C${X0 + 40} ${YA - 11} ${GX - 40} ${YA - 13} ${GX - 6} ${YA - 18}C${GX} ${YA - 40} ${GX + 2} ${YT + 18} ${GX + 10} ${YT + 12}C${GX + 24} ${YT + 8} ${XE - 30} ${YT + 7} ${XE - 8} ${YT + 6}" fill="none" stroke="${SIGN}" stroke-width="3" stroke-linecap="round" data-kurva="1"/>\n`;
  ut += '  </g>\n';
  S5.skriv(F5('b4'), W, HH, 'Två diagram. Det vänstra visar ett utsläpp och en skada som märks långt senare. Det högra visar en sjö som länge är klar när tillförseln ökar, och som plötsligt blir grumlig vid en gräns.', ut);
}

// ---------- C1. Balans, ökning och minskning (struktur, efter Joachims förlaga) ----------
// Förlagans upplägg i bokens färger: pilarnas bredd visar storleken. Rutan "ämne" i papperstonen.
{
  const HH = 230, BW = 140, G = 10, Y0 = 2, Y1 = 226;
  const RUTOR = [['balans', 12, 12, 'oförändrad mängd'], ['ökning', 20, 7, 'ökande mängd'], ['minskning', 7, 20, 'minskande mängd']];
  let ut = '';
  RUTOR.forEach(([namn, bin, but, res], i) => {
    const x = i * (BW + G), cx = x + BW / 2;
    ut += `  <g data-ruta="${namn}" data-in="${bin}" data-ut="${but}">\n` + ram5(x + 1, Y0, BW - 2, Y1 - Y0);
    ut += txt(cx, 28, namn, 'font-size="17" font-weight="bold"') + txt(cx, 52, 'tillförsel', 'font-size="15"');
    ut += blockPil(cx, 60, cx, 98, bin, 'data-pil="in"');
    ut += rekt(cx - 46, 102, 92, 34, VATE, `rx="4" stroke="${INK}" stroke-width="1.5" data-del="amne"`) + txt(cx, 125, 'ämne', 'font-size="17"');
    ut += blockPil(cx, 140, cx, 178, but, 'data-pil="ut"');
    ut += txt(cx, 196, 'bortförsel', 'font-size="15"') + txt(cx, 216, res, 'font-size="15" font-style="italic"') + '  </g>\n';
  });
  H2.c1 = RUTOR.map(r => [r[1], r[2]]);
  S5.skriv(F5('c1'), W, HH, 'Tre rutor. Balans: lika stor tillförsel och bortförsel ger oförändrad mängd. Ökning: större tillförsel ger ökande mängd. Minskning: större bortförsel ger minskande mängd.', ut);
}

// ---------- C2. Dynamisk jämvikt mellan luft och hav (förlopp, steg 1–3) ----------
// Tre rutor: luft överst, havsvatten under. Vid havsytan en pil nedåt (löser sig) och en uppåt (går upp), bredden visar
// hur mycket. Prickarna är koldioxid, i ämnets färg.
{
  const HH = 186, BW = 140, G = 10, Y0 = 28, YS = 100, Y1 = 180;
  const STEG = [['jämvikt', 4, 4, 6, 6], [`mer ${subH2('CO₂')} i luften`, 8, 4, 12, 6], ['ny jämvikt', 6, 6, 9, 9]];
  let ut = '';
  STEG.forEach(([namn, nl, nv, bned, bupp], i) => {
    const x = i * (BW + G), cx = x + BW / 2;
    ut += `  <g data-steg-ruta="${i + 1}" data-ned="${bned}" data-upp="${bupp}">\n`;
    ut += txt(cx, 18, `<tspan font-weight="bold" fill="${SIGN}">${i + 1}</tspan> ${namn}`, `font-size="15" data-steg="${i + 1}"`);
    ut += rekt(x + 1, YS, BW - 2, Y1 - YS, VATSKA, 'data-del="hav"') + linje(x + 1, YS, x + BW - 1, YS, INK, 2, 'data-del="havsyta"') + ram5(x + 1, Y0, BW - 2, Y1 - Y0);
    const xl = (k, n) => x + BW / 2 + (k - (n - 1) / 2) * Math.min(20, 112 / Math.max(1, n - 1));
    const rad = (n, y1, y2, plats) => { const a = Math.min(n, 6), b = n - a; let s = '';
      for (let k = 0; k < a; k++) s += prick5(xl(k, a), y1, `data-amne="1" data-plats="${plats}"`);
      for (let k = 0; k < b; k++) s += prick5(xl(k, b), y2, `data-amne="1" data-plats="${plats}"`); return s; };
    ut += rad(nl, 40, 54, 'luft') + rad(nv, 160, 172, 'vatten');
    ut += blockPil(x + 46, 76, x + 46, 124, bned, 'data-pil="ned"') + txt(x + 46, 72, 'löser sig', 'font-size="14"');
    ut += blockPil(x + 96, 124, x + 96, 76, bupp, 'data-pil="upp"') + txt(x + 96, 142, 'går upp', 'font-size="14"');
    ut += '  </g>\n';
  });
  H2.c2 = STEG.map(s => ({ luft: s[1], vatten: s[2], ned: s[3], upp: s[4] }));
  S5.skriv(F5('c2'), W, HH, 'Tre bilder av luft över hav. 1: lika mycket koldioxid löser sig som går upp. 2: mer koldioxid i luften, mer löser sig än går upp. 3: ny jämvikt med mer koldioxid i både luft och vatten.', ut);
}

// ---------- C3. Buffertverkan med kalk i marken (struktur, jämförelse) ----------
// Två genomskärningar av mark som i h1-a1, regn ovanför och ett vattendrag till höger i marken.
{
  const HH = 190, PW = 206, X = [4, 230], YS = 52, YB = 140;
  const KORN = [[22, 74], [54, 92], [90, 70], [30, 118], [74, 126], [112, 104], [140, 128], [130, 80], [48, 66], [100, 132]];
  let ut = '';
  [['kalk finns', true, 'pH oförändrat'], ['kalken förbrukad', false, 'pH sjunker']].forEach(([titel, kalk, ph], i) => {
    const x0 = X[i];
    ut += `  <g data-panel="${i + 1}">\n` + txt(x0 + PW / 2, 16, titel, 'font-size="15" font-weight="bold"');
    [16, 46, 80, 112, 146, 180].forEach((dx, k) => { ut += regn5(x0 + dx, 26 + (k % 2) * 8); });
    ut += rekt(x0, YS, PW, YB - YS, 'none', `stroke="${INK}" stroke-width="1.5" data-del="mark"`) + linje(x0, YS, x0 + 150, YS, INK, 2.5, 'data-del="markyta"');
    // vattendraget: en ränna i markytan till höger
    ut += `  <path d="M${x0 + 150} ${YS}Q${x0 + 178} ${YS + 40} ${x0 + PW} ${YS}Z" fill="${VATSKA}" stroke="${INK}" stroke-width="1.5" data-del="vattendrag"/>\n`;
    if (kalk) ut += KORN.map(([dx, dy]) => cirkel(x0 + dx, dy, 5, KALK, INK, 0.8, 'data-kalk="1"')).join('');
    if (kalk) ut += flera(x0 + 4, 162, ['sura ämnen', 'neutraliseras'], 15, 17, 'text-anchor="start"');
    ut += txt(x0 + PW - 2, 162, ph, 'font-size="15" text-anchor="end" data-ph="1"') + '  </g>\n';
  });
  S5.skriv(F5('c3'), W, HH, 'Två genomskärningar av mark med regn. Till vänster finns kalk som neutraliserar sura ämnen, och pH i vattendraget är oförändrat. Till höger är kalken förbrukad och pH sjunker.', ut);
}

// ---------- C4. Egenskaper och vad de leder till (struktur, lista) ----------
{
  const RH = 40, Y0 = 4, XE = 6, XK = 168, LH = 17;
  const RADER = [[['vattenlöslig'], ['följer med vatten, till vattendrag', 'och grundvatten']], [['fettlöslig'], ['lagras i fett, bioackumulation']],
    [['flyktig'], ['avdunstar och sprids med luften']], [['mycket små', 'partiklar'], ['svävar länge, kan andas in djupt']]];
  let ut = '';
  RADER.forEach(([e, k], i) => {
    const y = Y0 + i * RH, mitt = y + RH / 2, y1 = n => mitt - (n - 1) * LH / 2 + 5;
    ut += `  <g data-rad="${i + 1}">\n` + (i ? linje(4, y, W - 4, y, INK, 0.7, 'data-skiljelinje="1"') : '');
    ut += flera(XE, y1(e.length), e, 16, LH, `font-weight="bold" fill="${SIGN}" text-anchor="start" data-egenskap="1"`) + flera(XK, y1(k.length), k, 15, LH, 'text-anchor="start"') + '  </g>\n';
  });
  const yl = Y0 + RADER.length * RH;
  ut += linje(4, yl, W - 4, yl, INK, 1.2, 'data-skiljelinje="1"') + flera(XE, yl + 24, ['PCB: fettlösligt och svårnedbrytbart, finns kvar', 'i fisk, sälar och människor'], 15, 18, 'font-style="italic" text-anchor="start"');
  S5.skriv(F5('c4'), W, Math.ceil(yl + 50), 'Lista med fyra egenskaper: vattenlösliga ämnen följer med vatten, fettlösliga lagras i fett, flyktiga sprids med luften och mycket små partiklar svävar länge och kan andas in. PCB är fettlösligt och svårnedbrytbart.', ut);
}

// ---------- Kontroll av delkapitel h2, räknat ur de skrivna filerna ----------
{
  const las5 = id => S5.las(F5(id));
  const TILL5 = new Set([INK, SIGN, VATE, VATSKA, KOPPAR, KALK, 'none'].map(s => s.toLowerCase()));
  const ID5 = ['a1', 'a2', 'a3', 'a4', 'b1', 'b2', 'b3', 'b4', 'c1', 'c2', 'c3', 'c4'];
  for (const id of ID5) {
    const s = las5(id), namn = 'h2-' + id.toUpperCase();
    const vb = s.match(/viewBox="0 0 (\d+) (\d+)"/);
    kolla(`${namn} mått`, +vb[1] === W && +vb[2] <= 260, `${vb[1]} × ${vb[2]}`);
    const fs = [...s.matchAll(/font-size="([\d.]+)"/g)].map(m => +m[1]);
    kolla(`${namn} minsta text`, Math.min(...fs) >= MINTEXT, `${Math.min(...fs)} enheter`);
    const farg = [...s.matchAll(/(?:fill|stroke)="([^"]+)"/g)].map(m => m[1].toLowerCase()), utanfor = [...new Set(farg.filter(f => !TILL5.has(f)))];
    kolla(`${namn} palett`, !utanfor.length, utanfor.length ? 'utanför: ' + utanfor.join(', ') : `${new Set(farg).size} färger, alla i paletten`);
    kolla(`${namn} platt`, !/<(linearGradient|radialGradient|filter|pattern|clipPath|image)\b|opacity=/.test(s), 'inga gradienter, filter, urklipp, inbäddade bilder eller genomskinlighet');
    kolla(`${namn} transparent`, !/<rect[^>]*width="440"[^>]*fill="(?!none)/.test(s), 'ingen bakgrundsyta');
  }
  const del = (s, attr, v) => s.split(`${attr}="${v}"`)[1].split(/<g data-|$/)[0];
  const antal = (t, re) => (t.match(re) || []).length;
  {
    const s = las5('a1');
    kolla('h2-A1 kolumnerna', H2.a1.join('/') === '3/4' && !/<polygon/.test(s) && /fill="#5a9668"[^>]*data-rubrik/.test(s), `${H2.a1.join(' och ')} punkter, inga pilar, "förnybara" i signaturfärg`);
  }
  {
    const s = las5('a2'), v = antal(del(s, 'data-ruta', 'samlad'), /data-koppar/g), h = antal(del(s, 'data-ruta', 'utspridd'), /data-koppar/g);
    kolla('h2-A2 kopparn', v === 12 && h === 12 && antal(s, /data-produkt=/g) === 6 && /lika mycket koppar/.test(s), `${v} kopparprickar i kabeln, ${h} i sex produkter`);
  }
  {
    const s = las5('a3');
    kolla('h2-A3 vägarna', antal(s, /data-vag=/g) === 4 && antal(s, /<polygon/g) === 4 && !/data-steg/.test(s), 'fyra vägar med var sin pil, inga stegnummer');
  }
  {
    const s = las5('a4'), v = antal(del(s, 'data-ruta', 'samlad'), /data-amne/g), h = antal(del(s, 'data-ruta', 'spridd'), /data-amne/g);
    kolla('h2-A4 prickarna', v === 24 && h === 24, `${v} samlade, ${h} spridda`);
  }
  {
    const s = las5('b1');
    kolla('h2-B1 listan', antal(s, /data-enhet/g) === 4 && /drygt 400 ppm/.test(s), 'fyra enheter i signaturfärg, raden om koldioxid under');
  }
  {
    const s = las5('b2'), v = antal(del(s, 'data-bagare', '1'), /data-amne/g), h = antal(del(s, 'data-bagare', '2'), /data-amne/g);
    kolla('h2-B2 prickarna', v === 12 && h === 12 && /samma mängd/.test(s) && /mer vatten/.test(s), `${v} i lite vatten, ${h} i mer vatten`);
  }
  {
    const s = las5('b3'), bin = +s.match(/data-bredd="([\d.]+)" data-pil="upptag"/)[1], but = +s.match(/data-bredd="([\d.]+)" data-pil="utsondring"/)[1];
    kolla('h2-B3 pilarna och prickarna', bin > but && H2.b3.fisk > 2 * H2.b3.vatten, `upptag ${bin} > utsöndring ${but}; ${H2.b3.fisk} prickar i fisken, ${H2.b3.vatten} i vattnet`);
  }
  {
    const s = las5('b4'), x = [...s.matchAll(/data-markering="\w+" data-x="(\d+)"/g)].map(m => +m[1]);
    kolla('h2-B4 diagrammen', x[0] < x[1] && /data-grans/.test(s) && /klar</.test(s) && /grumlig</.test(s) && !/>\d+</.test(s.replace(/<title[^]*?<\/title>/, '')), `utsläpp vid x ${x[0]}, skadan vid x ${x[1]}; gränsen streckad; inga siffror`);
  }
  {
    const s = las5('c1'), p = [...s.matchAll(/data-ruta="([^"]+)" data-in="(\d+)" data-ut="(\d+)"/g)].map(m => [m[1], +m[2], +m[3]]);
    const ok = p[0][1] === p[0][2] && p[1][1] > p[1][2] && p[2][1] < p[2][2];
    kolla('h2-C1 pilbredderna', ok, p.map(([n, a, b]) => `${n} in ${a} ut ${b}`).join(', '));
  }
  {
    const s = las5('c2'), st = [1, 2, 3].map(i => { const t = del(s, 'data-steg-ruta', i); return { luft: antal(t, /data-plats="luft"/g), vatten: antal(t, /data-plats="vatten"/g),
      ned: +t.match(/data-bredd="([\d.]+)" data-pil="ned"/)[1], upp: +t.match(/data-bredd="([\d.]+)" data-pil="upp"/)[1] }; });
    kolla('h2-C2 prickarna', st[1].luft > st[0].luft && st[2].luft > st[0].luft && st[2].vatten > st[0].vatten, st.map((x, i) => `${i + 1}: luft ${x.luft}, vatten ${x.vatten}`).join('; '));
    kolla('h2-C2 pilbredderna', st[0].ned === st[0].upp && st[1].ned > st[1].upp && st[2].ned === st[2].upp && st[2].ned > st[0].ned, st.map((x, i) => `${i + 1}: ned ${x.ned}, upp ${x.upp}`).join('; '));
  }
  {
    const s = las5('c3'), p = i => s.split('<g data-panel=')[i];
    kolla('h2-C3 kalken', antal(p(1), /data-kalk/g) > 0 && antal(p(2), /data-kalk/g) === 0 && /pH oförändrat/.test(p(1)) && /pH sjunker/.test(p(2)) && antal(p(1), /data-regn/g) === antal(p(2), /data-regn/g), `${antal(p(1), /data-kalk/g)} kalkkorn till vänster, inga till höger; samma regn`);
  }
  {
    const s = las5('c4');
    kolla('h2-C4 listan', antal(s, /data-egenskap/g) === 5 && /PCB/.test(s), 'fyra egenskaper i signaturfärg (en på två rader), PCB-raden under');
  }
}

// =====================================================================================================================
// Kapitel 4 Hållbar utveckling och kretslopp, delkapitel 3 "Kretslopp", text A "Vattnets kretslopp", B "Kolets kretslopp",
// C "Kvävets kretslopp" och D "Fosforns kretslopp" (arbetsordern Kap4-D3-A-D, 2026-12-09). Alla på Standard och Enkel.
//
//   h3-a1  Vattnets kretslopp (förlopp, steg 1–6)                 h3-b1  Kolets kollager (struktur)
//   h3-a2  En snabb molekyl lämnar vattenytan (struktur)          (B2 är Kolatomens k1-a10, refererad, inte kopierad)
//   h3-a3  Torr och fuktig luft i samma volym (struktur)          h3-b3  Det långa kretsloppet och genvägen (förlopp, 1–4)
//   h3-a4  Vattenmolekyler i vatten och i is (struktur)           h3-b4  Koldioxid i luften: tillförsel > bortförsel
//   h3-c1  Rotknölar hos en ärtväxt (struktur)                    h3-d1  Fosfor mellan marken och det levande (förlopp, 1–5)
//   h3-c2  Kvävets kretslopp (förlopp, steg 1–6)                  h3-d2  Nitrat följer med vattnet, fosfat sitter fast
//   h3-c3  Kväve till och från en åker (struktur)                 h3-d3  Fosforns långa väg (förlopp, 1–4)
//                                                                 h3-d4  Från gruvan till havet, och vägen tillbaka (1–6)
//
// Kretsloppsbilderna A1, B2, B3, C2, D1, D3 och D4 ritades om 2026-12-21 i landskapsstilen (arbetsordern HU-D3
// kretsloppsbilder, KOMPONENTER 9.6) med verktyg/lib-kretslopp.js, som också ritar Kolatomens k1-a10: 880 enheter breda,
// all text minst 22 enheter (12,3 px på sidan), ämnets väg som en sammanhängande tjock pil i ämnets färg. De tidigare
// versionerna (genomskärningen 440 × 232 med tunna pilar i textfärgen, och B2 som en anpassad kopia av den gamla k1-a10)
// finns i git-historiken och som filer i img/original/. B2 ritas med samma kod som k1-a10 (kolSnabb), utan utpilen.
// De övriga (A2–A4, B1, B4, C1, C3, D2) är strukturbilder och står kvar i 440 enheters bredd, med färgerna från h1 och h2:
// text #2d4a35, signaturfärg #5a9668, vatten #a8c4d8, papperston #f5f0e4, energi och ljus #e8c547, atomerna som i m1–m3
// (atommodeller.js), berggrunden i den ljusa grå tonen från h2 (#d6d2c8), växter i den gröna tonplattan från h1 (#c8d8b3).
const UT6 = path.join(__dirname, '..', 'kapitel', 'hallbar-utveckling', 'delkapitel', 'kretslopp', 'img');
const S6 = skrivare(UT6), F6 = id => `h3-${id}.svg`;
const BERG = KALK, VAXT = '#c8d8b3', JORD = VED;
const H3 = {};
// stegetikett: numret i signaturfärg, fetstil, sedan texten (som steg() i m1, storlek 14); används också i senare delkapitel
const steg6 = (x, y, nr, text, anchor = 'middle', extra = '') => txt(x, y, `<tspan font-weight="bold" fill="${SIGN}">${nr}</tspan> ${text}`, `font-size="14" text-anchor="${anchor}" data-steg="${nr}" ${extra}`);
const pil6 = (x1, y1, x2, y2, tag = '', bredd = 1.8) => pil(x1, y1, x2, y2, INK, bredd, `data-pil="1" ${tag}`);
const K = require('./lib-kretslopp.js');
const skrivK = (id, h, titel, inneh) => S6.skriv(F6(id), K.W, h, titel, inneh);

// ---------- A1. Vattnets kretslopp (förlopp, steg 1–6) ----------
// Förslag 3 (Joachim 2026-12-21), med texten höjd till 22 enheter och placeringen justerad: molnet bildas över havet där
// avdunstningen slutar, vinden för det i en båge in över land och det regnar ur ett grått moln över fjället. Ytvattnet
// (bäcken, sjön och ån) är en tunnare del av vägen ut i havet; vatten tränger ner i marken och grundvattnet rör sig
// långsamt mot havet (tunna streckade pilar i den mörkare tonen). Huvudvägen: havet → molnet → regnmolnet → fjället → havet.
// Höjden 530 (regelrundan HU-D1–D3, 2026-12-22): 30 enheter berggrund under havsbottnen bort, så att Enkels kolonstycke
// "… Resan går så här:" ryms på sidan med figuren under rubriken "Vattnets resa" (ingen tunn sida).
{
  const p = 'h3a1', HH = 530, L = K.landskap(p, { hojd: HH }), V = K.vag('vatten'), { GY } = K.G;
  let ut = K.defs(p) + L.bak;
  ut += K.gran(436, GY, 80) + K.lovtrad(480, GY - 1, 0.9) + K.gran(524, GY + 1, 80);
  ut += K.moln(34, 66, 1.15, true);
  ut += `  <path d="M66 156 l-6 18 M118 154 l-6 18 M168 158 l-6 18 M78 188 l-6 18 M128 188 l-6 18" fill="none" stroke="${K.F.regn}" stroke-width="2" stroke-linecap="round" data-del="regn"/>\n`;
  ut += L.hav + K.moln(706, 146, 1.12);
  // 1 avdunstning, 2 vinden för molnet in över land, 3 nederbörd, 4 ytvatten till havet (tunnare)
  ut += V.del(1, [['M', 745, 388], ['L', 745, 228]], 'data-via="moln"') + V.parallell(1, [['M', 815, 388], ['L', 815, 228]]);
  ut += V.del(2, [['M', 716, 178], ['C', 620, 50, 340, 40, 210, 100]], 'data-via="regnmoln"');
  ut += V.del(3, [['M', 92, 150], ['L', 92, 234]], 'data-via="fjall"') + V.parallell(3, [['M', 146, 150], ['L', 146, 234]]);
  ut += V.del(4, [['M', 194, 322], ['C', 206, 334, 216, 342, 232, 346], ['C', 256, 350, 284, 350, 306, 347], ['C', 380, 346, 520, 348, 590, 352], ['L', 668, 398]], 'data-via="hav" data-tunn="1"', { bredd: 5 });
  // 5 vatten tränger ner i marken, grundvattnet rör sig långsamt mot havet
  [40, 124, 380].forEach(x => { ut += V.langsam('ner', [['M', x, 352], ['L', x, 400]], '', { streck: '6 4', bredd: 3 }); });
  ut += V.langsam('grundvatten', [['M', 200, 446], ['L', 330, 446]]) + V.langsam('grundvatten', [['M', 370, 446], ['L', 500, 446]]) + V.langsam('grundvatten', [['M', 530, 450], ['C', 580, 456, 630, 470, 694, 492]]);
  ut += K.etikett(440, 36, 'vinden för molnen in över land', { anchor: 'middle', kursiv: true });
  ut += K.steg(1, 706, 252, 'avdunstning', 'v') + K.steg(2, 694, 98, ['kondensation:', 'moln']) + K.steg(3, 196, 192, 'nederbörd') + K.steg(4, 290, 296, 'ytvatten')
    + K.steg(5, 26, 446, 'grundvatten') + K.steg(6, 712, 440, ['tillbaka', 'till havet'], 'h', { vit: true });
  skrivK('a1', HH, 'Vattnets kretslopp i sex steg: vatten avdunstar från havet och kondenserar till ett moln, vinden för molnet in över land, nederbörd faller över fjället, ytvatten rinner i bäck, sjö och å, grundvatten rör sig långsamt i marken och vattnet rinner tillbaka till havet.', ut);
}

// ---------- A2. En snabb molekyl lämnar vattenytan (struktur) ----------
// Tio molekyler i vätskan, nära varandra, med olika långa fartlinjer bakom sig. En i ytan har en lång fartlinje och är på
// väg upp; molekylen som knuffade den ligger precis under, med en kort tunn linje emellan (krocken). Två glesa molekyler
// ovanför ytan: gas.
{
  const HH = 220, YS = 92, SK = 7;
  let ut = rekt(4, YS, W - 8, HH - YS - 4, VATSKA, `stroke="${INK}" stroke-width="1.2" data-del="vatska"`) + linje(4, YS, W - 4, YS, INK, 2.2, 'data-del="vattenyta"');
  // [x, y, vridning, fartlinjens längd, fartriktning i grader]
  const VATSKAN = [[40, 120, 20, 12, 200], [92, 150, 80, 20, 330], [146, 118, 140, 8, 160], [196, 168, 30, 16, 20], [262, 122, 250, 10, 300],
    [312, 162, 190, 22, 150], [362, 124, 60, 14, 210], [408, 172, 310, 9, 30], [60, 186, 120, 18, 250], [148, 192, 220, 11, 100]];
  const fart = (x, y, l, v, tag = '') => { const dx = -Math.cos(rad(v)), dy = -Math.sin(rad(v)), nx = -dy, ny = dx; let s = '';
    for (const o of [-4, 4]) s += linje(x + dx * 14 + nx * o, y + dy * 14 + ny * o, x + dx * (14 + l) + nx * o, y + dy * (14 + l) + ny * o, INK, 1.1, `data-fart="${l}" ${tag}`); return s; };
  VATSKAN.forEach(([x, y, v, l, f]) => { ut += fart(x, y, l, f) + AM.molekyl(x, y, 'H2O', { kalott: true, skala: SK, vrid: v, extra: 'data-plats="vatska"' }); });
  // den snabba molekylen i ytan och den som knuffade den
  const SX = 244, SY2 = YS - 4, KX2 = 236, KY = YS + 34;
  ut += linje(KX2 + 4, KY - 12, SX - 2, SY2 + 12, INK, 0.9, 'data-krock="1"');
  ut += fart(KX2, KY, 6, 300) + AM.molekyl(KX2, KY, 'H2O', { kalott: true, skala: SK, vrid: 170, extra: 'data-plats="vatska" data-knuffade="1"' });
  ut += fart(SX, SY2, 44, 280, 'data-lang="1"') + AM.molekyl(SX, SY2, 'H2O', { kalott: true, skala: SK, vrid: 10, extra: 'data-plats="ytan" data-snabb="1"' });
  ut += txt(SX + 22, 50, 'snabb molekyl lämnar ytan', 'font-size="14" text-anchor="start"') + linje(SX + 20, 46, SX + 10, SY2 - 10, INK, 0.8, 'data-ledare="1"');
  // gas ovanför
  [[60, 30, 40], [150, 52, 200]].forEach(([x, y, v]) => { ut += AM.molekyl(x, y, 'H2O', { kalott: true, skala: SK, vrid: v, extra: 'data-plats="gas"' }); });
  ut += txt(104, 24, 'gas', 'font-size="15" font-style="italic"');
  H3.a2 = { vatska: VATSKAN.length + 1 };
  S6.skriv(F6('a2'), W, HH, 'Vattenmolekyler i en vätska med olika långa fartlinjer. En molekyl i ytan har fått en knuff och lämnar vätskan. Ovanför finns några glesa molekyler som gas.', ut);
}

// ---------- A3. Torr och fuktig luft i samma volym (struktur, jämförelse) ----------
{
  const HH = 232, BW = 200, BH = 160, X = [10, 230], Y0 = 26, SK = 5.2;
  const LAGEN = [[38, 40, 20], [100, 36, 110], [162, 44, 60], [56, 88, 150], [128, 84, 30], [176, 100, 120], [34, 136, 80], [92, 132, 170], [150, 140, 40], [104, 62, 0]];
  const RUTOR = [['torr luft', [...Array(8).fill('N2'), 'O2', 'O2']], ['fuktig luft', [...Array(7).fill('N2'), 'O2', 'H2O', 'H2O']]];
  let ut = '';
  RUTOR.forEach(([namn, mol], i) => {
    const x0 = X[i];
    ut += `  <g data-ruta="${namn}">\n` + txt(x0 + BW / 2, 18, namn, 'font-size="15" font-weight="bold"') + ram5(x0, Y0, BW, BH);
    // samma tio lägen i båda rutorna; vattnet där kväve och syre stod i den torra luften
    const ordning = i === 0 ? mol : ['N2', 'N2', 'H2O', 'N2', 'N2', 'O2', 'N2', 'H2O', 'N2', 'N2'];
    LAGEN.forEach(([dx, dy, v], k) => { ut += AM.molekyl(x0 + dx, Y0 + dy, ordning[k], { skala: SK, vrid: v }); });
    ut += '  </g>\n';
  });
  ut += txt(X[1] + BW / 2, Y0 + BH + 20, 'lättare', 'font-size="15" font-weight="bold" data-lattare="1"');
  ut += txt(W / 2, HH - 8, subH2('H₂O 18 u · N₂ 28 u · O₂ 32 u'), 'font-size="15" data-massor="1"')   // hela raden genom sub: baslinjen tillbaka efter varje index (Joachim 2026-12-22);
  S6.skriv(F6('a3'), W, HH, 'Två rutor med tio molekyler var. Torr luft har kväve- och syremolekyler. Fuktig luft har två vattenmolekyler i stället för en kvävemolekyl och en syremolekyl. Vatten väger 18 u, kväve 28 u och syre 32 u.', ut);
}

// ---------- A4. Vattenmolekyler i flytande vatten och i is (struktur, jämförelse) ----------
// Vänster: tätt och oordnat (fast slump). Höger: syreatomerna i hörnen av sexkanter med hålrum i mitten, färre molekyler.
{
  const HH = 204, BW = 200, BH = 166, X = [10, 230], Y0 = 26, SK = 6.4;
  let ut = '';
  // flytande: best candidate inom rutan
  const rnd = slump(20261209), flyt = [];
  while (flyt.length < 24) {
    let bast = null;
    for (let f = 0; f < 40; f++) { const x = 20 + rnd() * (BW - 40), y = 18 + rnd() * (BH - 36), d = Math.min(...flyt.map(p => Math.hypot(p[0] - x, p[1] - y)), 99);
      if (!bast || d > bast[3]) bast = [x, y, Math.floor(rnd() * 360), d]; }
    flyt.push(bast);
  }
  ut += '  <g data-ruta="flytande">\n' + txt(X[0] + BW / 2, 18, 'flytande vatten', 'font-size="15" font-weight="bold"') + ram5(X[0], Y0, BW, BH);
  flyt.forEach(([x, y, v]) => { ut += AM.molekyl(X[0] + x, Y0 + y, 'H2O', { kalott: true, skala: SK, vrid: v }); });
  ut += '  </g>\n';
  // is: sexkanter (spetsen uppåt), syret i hörnen, vätet mot grannen
  // Spetsen uppåt; två rader, två sexkanter över tre, grannarna delar hörn. Syret i hörnen. Hörnen tillhör två delgitter:
  // de med bindningarna snett nedåt har väteatomerna nedåt (vrid 0), de andra uppåt (vrid 180) – samma mönster överallt.
  const s = 30, hx = s * Math.sqrt(3), C0 = [X[1] + BW / 2, Y0 + BH / 2], horn = [];
  const RINGAR = [[-hx / 2, -s * 0.75], [hx / 2, -s * 0.75], [-hx, s * 0.75], [0, s * 0.75], [hx, s * 0.75]];
  for (const [cx, cy] of RINGAR)
    for (let k = 0; k < 6; k++) { const a = rad(30 + 60 * k), x = C0[0] + cx + s * Math.cos(a), y = C0[1] + cy + s * Math.sin(a);
      if (!horn.some(([x2, y2]) => Math.hypot(x2 - x, y2 - y) < 3)) horn.push([x, y, k % 2 ? 180 : 0]); }
  const is = horn;
  ut += '  <g data-ruta="is">\n' + txt(X[1] + BW / 2, 18, 'is', 'font-size="15" font-weight="bold"') + ram5(X[1], Y0, BW, BH);
  // ringarna: tunna streckade sexkanter bakom molekylerna, så att ringarna och hålrummen syns (utan text om vätebindningar)
  // varje kant en gång (grannringarna delar kanter, annars flyter strecken ihop)
  const kanter = new Set();
  RINGAR.forEach(([cx, cy]) => { for (let k = 0; k < 6; k++) {
    const p = j => [r2(C0[0] + cx + s * Math.cos(rad(30 + 60 * j))), r2(C0[1] + cy + s * Math.sin(rad(30 + 60 * j)))], [a, b] = [p(k), p((k + 1) % 6)].sort((u, w) => u[0] - w[0] || u[1] - w[1]);
    const nyckel = [a, b].map(q => q.map(Math.round).join(',')).join(' ');
    if (!kanter.has(nyckel)) { kanter.add(nyckel); ut += `  <line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${GRA}" stroke-width="1" stroke-dasharray="3 3" data-kant="1"/>\n`; } } });
  ut += '  <g data-ring="5"></g>\n';
  is.forEach(([x, y, v]) => { ut += AM.molekyl(x, y, 'H2O', { kalott: true, skala: SK, vrid: v }); });
  ut += '  </g>\n';
  H3.a4 = { flytande: flyt.length, is: is.length, ringar: RINGAR.length };
  S6.skriv(F6('a4'), W, HH, 'Till vänster vattenmolekyler tätt och oordnat i flytande vatten. Till höger vattenmolekyler i ett sexkantigt mönster med hålrum i is.', ut);
}

// ---------- B1. Kolets kollager (struktur, två grupper) ----------
{
  const LH = 20, GR = [
    ['det korta kretsloppet', 'år och årtionden', ['luften (koldioxid)', 'haven (löst koldioxid)', 'det levande', 'marken (döda växtdelar, humus)']],
    ['det långa kretsloppet', 'miljontals år', ['kalksten', 'kol, olja och naturgas']]];
  let ut = '', y = 20;
  GR.forEach(([namn, tid, lager], i) => {
    if (i) { ut += linje(4, y - 12, W - 4, y - 12, INK, 0.8, 'data-skiljelinje="1"'); y += 8; }
    ut += `  <g data-grupp="${i + 1}">\n` + txt(8, y, namn, 'font-size="16" font-weight="bold" text-anchor="start" data-rubrik="1"') + txt(8, y + 17, tid, 'font-size="14" font-style="italic" text-anchor="start"');
    y += 42;
    lager.forEach(l => { ut += txt(14, y, '•', 'font-size="15" text-anchor="start" data-punkt="1"') + txt(28, y, l, 'font-size="15" text-anchor="start"'); y += LH; });
    ut += '  </g>\n'; y += 16;
  });
  S6.skriv(F6('b1'), W, Math.ceil(y - 22), 'Två grupper av kollager. Det korta kretsloppet: luften, haven, det levande och marken. Det långa kretsloppet: kalksten och fossila bränslen.', ut);
}

// ---------- B2. Kolets snabba kretslopp (samma kod som Kolatomens k1-a10) ----------
// Joachim 2026-12-10: B2 visar k1-a10 utan den streckade pilen; sedan 2026-12-21 ritas båda med kolSnabb i
// lib-kretslopp.js (landskapsstilen), B2 med utpil-gruppen tom. Kontrollen jämför grupperna med k1-a10.svg.
{
  const HH = 560;
  skrivK('b2', HH, 'En sluten cirkel där kol går från atmosfären till växter genom fotosyntes, vidare till djur genom näringskedjan, och tillbaka till atmosfären genom cellandning och nedbrytning.', K.kolSnabb('h3b2', { utpil: false, hojd: HH }));
}

// ---------- B3. Det långa kretsloppet och förbränningen (förlopp, steg 1–4) ----------
// Kolets väg är en sluten slinga: från luften ner i havet, där döda rester begravs (1), som långsam, streckad väg genom
// berggrunden där kalksten och fossila bränslen bildas under miljontals år (2), upp genom vulkanen och genom luften
// tillbaka till havet (3). Vittrad kalksten förs med ån till havet (en tunnare gren). Förbränningen (4) är genvägen: en
// lika tjock, heldragen pil från de fossila bränslena rakt upp genom kraftverkets skorsten till luften, på några årtionden.
// Höjden 560 som de andra landskapsbilderna (Joachim 2026-12-22): steg 2 och "miljontals år" står i berggrunden ovanför
// den långsamma vägen, som går längst ner.
{
  const p = 'h3b3', HH = 560, L = K.landskap(p, { hojd: HH }), V = K.vag('kol'), { GY, HB, KX } = K.G, F = K.F;
  let ut = K.defs(p) + L.bak;
  // fossila bränslen i berggrunden, kalkstensberget vid ån, kalksten under havsbottnen
  ut += `  <ellipse cx="548" cy="500" rx="64" ry="15" fill="${K.VAG.kol}" data-del="fossila"/>\n`;
  ut += `  <path d="M366 341 L382 314 L406 304 L430 312 L446 341Z" fill="${F.ljus}" stroke="${F.regnmoln[1]}" stroke-width="1.5" data-del="kalksten-vittrar" ${K.hind(366, 304, 446, 341)}/>\n`;
  ut += `  <path d="M${KX} ${HB} H${K.W} V552 H${KX + 12}Z" fill="${F.ljus}" stroke="${F.moln[1]}" stroke-width="1" data-del="kalksten"/>\n`;
  ut += L.hav + `  <path d="M${KX} ${HB - 7} H${K.W} V${HB} H${KX}Z" fill="${F.berg[1]}" data-del="doda-rester"/>\n`;
  // vägen: 1 ner i havet, 2 genom berggrunden (långsam), 3 upp genom vulkanen och genom luften tillbaka till havet
  ut += V.del(1, [['M', 852, 388], ['L', 852, 516]]);
  ut += V.langsamDel(2, [['M', 852, 516], ['C', 852, 546, 836, 556, 800, 556], ['L', 220, 556], ['C', 184, 556, 164, 548, 164, 528]]);
  ut += V.del(3, [['M', 164, 528], ['L', 164, 150], ['C', 164, 104, 196, 82, 250, 82], ['L', 790, 82], ['C', 834, 82, 852, 110, 852, 160], ['L', 852, 380]], 'data-via="hav"');
  ut += V.gren('vittring', [['M', 440, 336], ['C', 470, 348, 540, 350, 600, 354], ['L', 668, 398]]);
  // 4 förbränning: genvägen genom skorstenen (pilen först, kraftverket ovanpå)
  ut += V.genvag([['M', 548, 488], ['L', 548, 92]]);
  ut += `  <g data-del="kraftverk" ${K.hind(504, 222, 580, 340)}>\n  <rect x="504" y="298" width="76" height="42" fill="${F.regnmoln[1]}"/>\n  <rect x="514" y="310" width="12" height="12" fill="${F.regnmoln[0]}"/>\n  <rect x="560" y="310" width="12" height="12" fill="${F.regnmoln[0]}"/>\n` +
    `  <rect x="539" y="230" width="18" height="70" fill="${F.moln[1]}"/>\n  <rect x="536" y="222" width="24" height="9" fill="${F.stam}"/>\n  </g>\n`;
  // vulkanen framför fjället (inte över sjön), kratern i toppen
  ut += `  <g data-del="vulkan" ${K.hind(96, 210, 220, 340)}>\n  <path d="M96 341 L148 216 L178 216 L220 341Z" fill="${F.jord[1]}"/>\n  <path d="M148 216 L154 226 L172 226 L178 216Z" fill="${F.stam}"/>\n  </g>\n`;
  ut += K.steg(1, 826, 440, ['döda rester', 'begravs'], 'v', { vit: true }) + K.steg(2, 210, 498, ['fossila bränslen och', 'kalksten bildas'])
    + K.steg(3, 206, 140, 'vulkaner och vittring') + K.steg(4, 578, 160, ['förbränning', { t: 'några årtionden', o: { kursiv: true } }]);
  ut += K.etikett(428, 533, 'miljontals år', { kursiv: true }) + K.etikett(676, 547, 'kalksten') + K.etikett(406, 268, 'vittrad', { anchor: 'middle' }) + K.etikett(406, 295, 'kalksten', { anchor: 'middle' });
  skrivK('b3', HH, 'Det långa kretsloppet i fyra steg: döda rester begravs, fossila bränslen och kalksten bildas under miljontals år, vulkaner och vittring för långsamt tillbaka kolet, och förbränning släpper ut kolet i luften på några årtionden.', ut);
}

// ---------- B4 och C3: tillförsel och bortförsel (samma uppbyggnad som h2-c1 "ökning") ----------
function tillOchFran(id, ruta, till, bort, under, titel) {
  const cx = 96, X2 = 204, LH = 18;
  let ut = txt(cx, 20, 'tillförsel', 'font-size="15"') + blockPil(cx, 28, cx, 74, 20, 'data-pil="in"');
  ut += rekt(cx - 82, 78, 164, 36, VATE, `rx="4" stroke="${INK}" stroke-width="1.5" data-del="amne"`) + txt(cx, 101, ruta, 'font-size="15"');
  ut += blockPil(cx, 118, cx, 160, 7, 'data-pil="ut"') + txt(cx, 178, 'bortförsel', 'font-size="15"') + txt(cx, 200, under, 'font-size="15" font-style="italic"');
  const lista = (rader, y0, typ) => { let y = y0; return rader.map(([t, mark]) => { const [forsta, ...fler] = t.split('|'), y1 = y; y += LH * (1 + fler.length);
    return txt(X2, y1, '•', 'font-size="15" text-anchor="start"') + txt(X2 + 14, y1, forsta + fler.map(r => `<tspan x="${X2 + 14}" dy="${LH}">${r}</tspan>`).join(''),
      `font-size="15" text-anchor="start" data-${typ}="1"${mark ? ` fill="${SIGN}" font-weight="bold"` : ''}`); }).join(''); };
  ut += lista(till, 26, 'till') + lista(bort, 146, 'bort');
  S6.skriv(F6(id), W, 208, titel, ut);
}
tillOchFran('b4', 'koldioxid i luften', [['cellandning'], ['nedbrytning'], ['förbränning av biomassa'], ['förbränning av|fossila bränslen', true]], [['fotosyntes'], ['upptag i haven']], 'ökande mängd',
  'Tillförsel och bortförsel av koldioxid i luften. Tillförseln är cellandning, nedbrytning, förbränning av biomassa och förbränning av fossila bränslen. Bortförseln är fotosyntes och upptag i haven. Tillförseln är större, så mängden ökar.');

// ---------- C1. Rotknölar hos en ärtväxt (struktur) ----------
{
  const HH = 232, LY = 96, PX = 110;
  let ut = linje(4, LY, W - 4, LY, INK, 2.5, 'data-del="markyta"');
  // klövern: stjälk, tre blad, rötter med knölar
  ut += linje(PX, LY, PX, LY - 44, INK, 1.8) + [[-12, -50], [12, -50], [0, -64]].map(([dx, dy]) => cirkel(PX + dx, LY + dy, 10, VAXT, INK, 1.2, 'data-del="blad"')).join('');
  ut += `  <path d="M${PX} ${LY}C${PX - 4} ${LY + 30} ${PX - 30} ${LY + 50} ${PX - 46} ${LY + 90}M${PX} ${LY}C${PX + 2} ${LY + 40} ${PX + 8} ${LY + 70} ${PX + 4} ${LY + 110}M${PX} ${LY + 20}C${PX + 20} ${LY + 40} ${PX + 40} ${LY + 50} ${PX + 56} ${LY + 84}" fill="none" stroke="${INK}" stroke-width="1.6" data-del="rotter"/>\n`;
  const KNOL = [[PX - 26, LY + 52], [PX - 40, LY + 76], [PX + 5, LY + 62], [PX + 4, LY + 94], [PX + 34, LY + 54], [PX + 50, LY + 74]];
  KNOL.forEach(([x, y]) => { ut += cirkel(x, y, 6, VATE, INK, 1.2, 'data-knol="1"'); });
  // förstoringen av knölen till höger
  const [kx, ky] = KNOL[5], F = [348, 156], R = 52;
  ut += linje(kx + 4, ky - 5, F[0] - R * 0.8, F[1] - R * 0.6, INK, 1, 'data-del="forstoringslinje"') + linje(kx + 4, ky + 5, F[0] - R * 0.8, F[1] + R * 0.6, INK, 1, 'data-del="forstoringslinje"');
  ut += cirkel(F[0], F[1], R, VATE, INK, 1.5, 'data-del="forstoring"');
  rutnat(14, 4, F[0], F[1], 16, 16).filter(([x, y]) => Math.hypot(x - F[0], y - F[1]) < R - 10).forEach(([x, y], k) => { ut += cirkel(x + (k % 2) * 3, y, 3.2, SIGN, INK, 0.6, 'data-bakterie="1"'); });
  ut += txt(F[0], F[1] + R + 18, 'bakterier', 'font-size="14"');
  // kvävgas i luften, pil ner till knölarna
  ut += txt(F[0], 22, 'kvävgas i luften', 'font-size="15"') + pil6(F[0], 30, F[0], F[1] - R - 3, 'data-kvavgas="1"');
  // utbytet mellan växten och knölen
  ut += pil6(PX - 34, LY + 46, PX - 8, LY + 14, 'data-utbyte="kvave"') + txt(PX - 38, LY + 22, 'kväve till', 'font-size="14" text-anchor="end"') + txt(PX - 38, LY + 38, 'växten', 'font-size="14" text-anchor="end"');
  ut += pil6(PX + 8, LY + 16, PX + 30, LY + 46, 'data-utbyte="socker"') + txt(PX + 66, LY + 22, 'socker till', 'font-size="14" text-anchor="start"') + txt(PX + 66, LY + 38, 'bakterierna', 'font-size="14" text-anchor="start"');
  S6.skriv(F6('c1'), W, HH, 'En klöverväxt med knölar på rötterna. I en förstorad knöl finns bakterier. Kvävgas från luften går in i knölen, kväve går till växten och socker går till bakterierna.', ut);
}

// ---------- C2. Kvävets kretslopp (förlopp, steg 1–6) ----------
// Omritad efter Joachims svar 2026-12-22: en enda slinga utan korsningar, i djupare jord (KOMPONENTER 9.6). Kvävgasen i
// luften går ner till plantans rötter (1 kvävefixering), in i växten (2), till kon (3) och till svampen; nedbrytarna gör
// ammonium (4) i jorden under svampen, och där blir det nitrat (5). Från nitratet går vägen tillbaka in i växten, och en
// lika tjock väg går upp till luften (6 denitrifikation) och runt till början. Nitratet som sköljs ut är en tunn gren genom
// grundvattnet till havet. Etiketterna står intill det de beskriver: 1 och 2 vid rötterna, 4 och 5 i jorden vid svampen,
// 6 till höger om sin pil längs högerkanten (Joachim 2026-12-22).
{
  const p = 'h3c2', HH = 560, L = K.landskap(p, { hojd: HH, djupJord: true }), V = K.vag('kvave'), { GY } = K.G;
  let ut = K.defs(p) + L.bak + L.hav;
  ut += K.planta(372, GY, 1.5, 'data-nod="planta"') + K.ko(488, GY + 1, -1, 0.85, 'data-nod="ko"') + K.svamp(604, GY + 4, 0.9, 'data-nod="svamp"');
  const N = [604, 412];                                                                             // nitratet i jorden under svampen
  ut += V.del(1, [['M', 318, 118], ['L', 318, 300], ['C', 318, 340, 330, 360, 352, 368]], 'data-via="planta"');
  ut += V.del(2, [['M', 384, 278], ['C', 398, 236, 462, 228, 488, 266]], 'data-via="ko"');
  ut += V.del(3, [['M', 540, 300], ['C', 556, 306, 568, 316, 580, 328]], 'data-via="svamp"');
  ut += V.del(4, [['M', N[0], 358], ['L', ...N]]);
  ut += V.del(5, [['M', ...N], ['C', 596, 424, 574, 428, 530, 428], ['L', 432, 428], ['C', 406, 428, 398, 412, 398, 382]], 'data-via="planta" data-sluter="2"');
  ut += V.parallell(6, [['M', ...N], ['C', 640, 412, 662, 398, 670, 370], ['C', 674, 340, 672, 300, 672, 230], ['C', 672, 136, 646, 104, 584, 104], ['L', 340, 104], ['C', 326, 104, 318, 106, 318, 118]]);
  ut += V.gren('utskoljning', [['M', 640, 414], ['C', 656, 446, 690, 470, 726, 480]]);
  ut += K.etikett(470, 56, 'kvävgas i luften', { anchor: 'middle', kursiv: true }) + K.etikett(680, 518, 'nitrat sköljs ut', { vit: true, kursiv: true });
  ut += K.steg(1, 322, 391, 'kvävefixering', 'v') + K.steg(2, 356, 418, ['växter tar upp', 'ammonium och nitrat'], 'v') + K.steg(3, 420, 186, 'djur äter växter')
    + K.steg(4, 568, 376, ['nedbrytare:', 'ammonium'], 'v') + K.steg(5, 610, 446, 'nitrifikation: nitrat', 'v') + K.steg(6, 778, 222, ['denitrifikation:', 'kvävgas'], 'u');
  skrivK('c2', HH, 'Kvävets kretslopp i sex steg: kvävefixering, växter tar upp ammonium och nitrat, djur äter växter, nedbrytare bildar ammonium, nitrifikation ger nitrat och denitrifikation ger kvävgas. En tunnare gren visar nitrat som sköljs ut till havet.', ut);
}

// ---------- C3. Kväve till och från en åker (som B4) ----------
tillOchFran('c3', 'kväve i åkern', [['kvävefixering'], ['konstgödsel', true], ['gödsel'], ['nederbörd']], [['skörd'], ['denitrifikation'], ['läckage till vatten']], 'överskottet läcker ut',
  'Tillförsel och bortförsel av kväve i en åker. Tillförsel: kvävefixering, konstgödsel, gödsel och nederbörd. Bortförsel: skörd, denitrifikation och läckage. Tillförseln är större, och överskottet läcker ut.');

// ---------- D1. Fosfor går runt mellan marken och det levande (förlopp, steg 1–5) ----------
// Samma landskap med djupare jord (Joachim 2026-12-22). Berget vittrar (1) och fosfatet följer vattnet nerför fjället och
// genom sjön till växtens rötter (2); slingan växten → kon (3) → svampen, som frigör fosfat (4) → genom jorden till den nya
// växtens rötter (5) och tillbaka till växterna. 2 och 5 står i jorden under respektive växts rötter.
{
  const p = 'h3d1', HH = 560, L = K.landskap(p, { hojd: HH, djupJord: true }), V = K.vag('fosfor'), { GY } = K.G;
  let ut = K.defs(p) + L.bak + L.hav;
  ut += `  <g data-nod="vaxter" data-nodruta="324 271 462 384">\n` + K.planta(360, GY, 1.5) + K.planta(440, GY, 0.85) + '  </g>\n';
  ut += K.ko(530, GY + 1, -1, 0.85, 'data-nod="ko"') + K.svamp(612, GY + 4, 0.85, 'data-nod="svamp"');
  ut += V.del(1, [['M', 120, 176], ['C', 150, 230, 180, 290, 204, 326], ['C', 228, 356, 290, 362, 344, 366]], 'data-via="vaxter"');
  ut += V.del(2, [['M', 372, 280], ['C', 392, 234, 470, 228, 506, 268]], 'data-via="ko"');
  ut += V.del(3, [['M', 572, 318], ['C', 578, 330, 584, 342, 590, 354]], 'data-via="svamp"');
  ut += V.del(4, [['M', 612, 362], ['C', 604, 376, 586, 382, 560, 382], ['L', 478, 382], ['C', 462, 382, 452, 376, 446, 366]], 'data-via="vaxter" data-sluter="2"');
  ut += K.steg(1, 36, 100, ['berget vittrar:', 'fosfat']) + K.steg(2, 342, 412, ['växter tar upp', 'fosfat'], 'v') + K.steg(3, 400, 206, 'djur äter växter')
    + K.steg(4, 668, 270, ['nedbrytare', 'frigör fosfat']) + K.steg(5, 440, 420, ['nya växter tar', 'upp fosfat']);
  skrivK('d1', HH, 'Fosforns korta varv på land: berget vittrar och fosfat frigörs, växter tar upp fosfat, djur äter växter, nedbrytare frigör fosfat och nya växter tar upp den igen.', ut);
}

// ---------- D2. Nitrat följer med vattnet, fosfat sitter fast (struktur, jämförelse) ----------
{
  const HH = 210, PW = 206, X = [4, 230], YS = 52, YB = 176;
  let ut = '';
  [['nitrat', 'följer med vattnet'], ['fosfat', 'sitter fast']].forEach(([namn, under], i) => {
    const x0 = X[i];
    ut += `  <g data-panel="${namn}">\n` + txt(x0 + PW / 2, 16, namn, 'font-size="15" font-weight="bold"');
    [16, 46, 80, 112, 146, 180].forEach((dx, k) => { ut += regn5(x0 + dx, 24 + (k % 2) * 8); });
    ut += rekt(x0, YS, PW, YB - YS, 'none', `stroke="${INK}" stroke-width="1.5" data-del="mark"`) + linje(x0, YS, x0 + PW, YS, INK, 2.5, 'data-del="markyta"');
    if (i === 0) {
      // prickarna på väg ner med vattnet, pilar nedåt
      [[40, 74], [40, 104], [40, 136], [100, 88], [100, 120], [100, 152], [160, 70], [160, 102], [160, 134]].forEach(([dx, y]) => { ut += prick5(x0 + dx, y, 'data-amne="1"'); });
      [40, 100, 160].forEach(dx => { ut += pil6(x0 + dx + 14, 66, x0 + dx + 14, 158); });
      ut += txt(x0 + PW / 2, YB + 22, under, 'font-size="15"');
    } else {
      // lerpartiklar nära ytan med fosfat på, och jord som spolas bort vid ytan
      [[40, 70], [86, 64], [132, 76], [62, 96], [112, 100], [160, 92]].forEach(([dx, y]) => {
        ut += `  <ellipse cx="${x0 + dx}" cy="${y}" rx="10" ry="6" fill="${BERG}" stroke="${INK}" stroke-width="0.9" data-lera="1"/>\n` + prick5(x0 + dx, y - 6, 'data-amne="1"', 3.4); });
      ut += `  <ellipse cx="${x0 + 186}" cy="${YS - 6}" rx="9" ry="5" fill="${BERG}" stroke="${INK}" stroke-width="0.9" data-lera="1"/>\n` + prick5(x0 + 186, YS - 11, 'data-amne="1" data-spolas="1"', 3.4);
      ut += pil6(x0 + 150, YS - 6, x0 + 176, YS - 6, 'data-spolas="1"');
      ut += txt(x0 + PW / 2, YB + 22, under, 'font-size="15"') + txt(x0 + PW - 4, 132, 'följer med när', 'font-size="14" text-anchor="end"') + txt(x0 + PW - 4, 148, 'jorden spolas bort', 'font-size="14" text-anchor="end"');
    }
    ut += '  </g>\n';
  });
  S6.skriv(F6('d2'), W, HH, 'Två genomskärningar av mark. Till vänster följer nitrat med regnvattnet ner genom marken. Till höger sitter fosfat fast på lerpartiklar och följer bara med när jorden spolas bort.', ut);
}

// ---------- D3. Fosforns långa väg (förlopp, steg 1–4) ----------
// Samma landskap. Slingan: fosfor från berget når havet med ån (1), sjunker till botten som sediment (2), sedimenten blir
// berg under miljontals år (3, streckad och tunnare: genom berggrunden och upp i fjället) och berget lyfts upp och
// vittrar (4, nerför fjällsidan). Ingen del av vägen går genom luften.
{
  const p = 'h3d3', HH = 600, L = K.landskap(p, { hojd: HH }), V = K.vag('fosfor'), { HB, KX } = K.G;
  let ut = K.defs(p) + L.bak + L.hav + `  <path d="M${KX} ${HB - 7} H${K.W} V${HB} H${KX}Z" fill="${K.F.berg[1]}" data-del="sediment"/>\n`;
  ut += V.del(1, [['M', 196, 324], ['C', 208, 336, 218, 344, 234, 348], ['C', 258, 352, 284, 352, 306, 348], ['C', 380, 346, 520, 348, 590, 352], ['L', 670, 398]], 'data-via="hav"');
  ut += V.del(2, [['M', 680, 402], ['L', 680, 516]]);
  ut += V.langsamDel(3, [['M', 680, 516], ['C', 680, 556, 650, 566, 600, 566], ['L', 160, 566], ['C', 120, 566, 104, 540, 104, 500], ['L', 106, 200]]);
  ut += V.del(4, [['M', 106, 200], ['C', 130, 230, 165, 270, 182, 296], ['C', 188, 306, 192, 314, 196, 324]]);
  ut += K.etikett(470, 40, 'ingen gas: fosfor flyttar aldrig genom luften', { anchor: 'middle', kursiv: true });
  ut += K.steg(1, 436, 296, 'fosfor når havet') + K.steg(2, 704, 420, ['sjunker till', 'botten:', 'sediment'], 'h', { vit: true }) + K.steg(3, 420, 520, 'sediment blir berg')
    + K.steg(4, 36, 100, 'berget lyfts upp och vittrar');
  ut += K.etikett(220, 528, 'miljontals år', { kursiv: true });
  skrivK('d3', HH, 'Fosforns långa väg i fyra steg: fosfor når havet, sjunker till botten som sediment, sedimenten blir berg under miljontals år och berget lyfts upp och vittrar. Ingen pil går genom luften.', ut);
}

// ---------- D4. Fosforns väg från gruvan till havet (förlopp, steg 1–6) ----------
// Inget landskap (ordern): en rad med sex stationer, den tjocka orange vägen mellan dem och returbågen (en tunnare gren i
// samma färg) från avloppet tillbaka till åkern.
{
  const HH = 290, V = K.vag('fosfor'), Y = 64, X = [75, 222, 369, 516, 663, 810];
  const NAMN = [['gruva:', 'fosfatmalm'], ['konstgödsel'], ['åker'], ['mat'], ['avlopp'], ['sjöar och', 'hav']];
  let ut = '';
  X.forEach((x, i) => { ut += `  <g data-nod="station-${i + 1}" data-nodruta="${x - 16} ${Y - 16} ${x + 16} ${Y + 16}">\n` + K.steg(i + 1, x, Y, NAMN[i], 'u') + '  </g>\n'; });
  for (let i = 0; i < 5; i++) ut += V.del(i + 1, [['M', X[i] + 24, Y], ['L', X[i + 1] - 22, Y]], `data-via="station-${i + 2}"`);
  ut += K.etikett(874, 160, 'förlorad som', { anchor: 'end', kursiv: true }) + K.etikett(874, 187, 'resurs', { anchor: 'end', kursiv: true });
  ut += V.gren('tillbaka', [['M', X[4], 116], ['C', X[4], 220, X[2], 220, X[2], 112]]);
  ut += K.etikett(X[3], 238, 'slam och urin tillbaka till åkern', { anchor: 'middle' });
  skrivK('d4', HH, 'Fosforns väg i sex steg: gruva, konstgödsel, åker, mat, avlopp och sjöar och hav. En tunnare båge går från avloppet tillbaka till åkern med slam och urin.', ut);
}

// ---------- Kontroll av delkapitel h3, räknat ur de skrivna filerna ----------
{
  const las6 = id => S6.las(F6(id));
  const TILL6 = new Set([INK, SIGN, VATE, VATSKA, GUL, GRA, KOL, BERG, VAXT, JORD, ...Object.values(AM.ATOMFARG), '#8a8a8a', 'none'].map(s => s.toLowerCase()));
  // strukturbilderna (oförändrade): som förut
  for (const id of ['a2', 'a3', 'a4', 'b1', 'b4', 'c1', 'c3', 'd2']) {
    const s = las6(id), namn = 'h3-' + id.toUpperCase();
    const vb = s.match(/viewBox="0 0 (\d+) (\d+)"/);
    kolla(`${namn} mått`, +vb[1] === W && +vb[2] <= 260, `${vb[1]} × ${vb[2]}`);
    const fs = [...s.matchAll(/font-size="([\d.]+)"/g)].map(m => +m[1]);
    kolla(`${namn} minsta text`, Math.min(...fs) >= MINTEXT, `${Math.min(...fs)} enheter`);
    const farg = [...s.matchAll(/(?:fill|stroke)="([^"]+)"/g)].map(m => m[1].toLowerCase()), utanfor = [...new Set(farg.filter(f => !TILL6.has(f)))];
    kolla(`${namn} palett`, !utanfor.length, utanfor.length ? 'utanför: ' + utanfor.join(', ') : `${new Set(farg).size} färger, alla i paletten`);
    kolla(`${namn} platt`, !/<(linearGradient|radialGradient|filter|pattern|clipPath|image)\b|opacity=/.test(s), 'inga gradienter, filter, urklipp, inbäddade bilder eller genomskinlighet');
  }
  const antal = (t, re) => (t.match(re) || []).length;
  // kretsloppsbilderna (KOMPONENTER 9.6): mått, 12 px, stegen, vägens färg, slingan, inga djurrutor, etiketterna fria, paletten.
  // Kontrollen "platt" gäller inte dem: stilen har toning och kornmönster.
  const KRETS = { a1: { amne: 'vatten', steg: 6 }, b2: { amne: 'kol', steg: 0 }, b3: { amne: 'kol', steg: 4 }, c2: { amne: 'kvave', steg: 6 }, d1: { amne: 'fosfor', steg: 5 },
    d3: { amne: 'fosfor', steg: 4, luft: false }, d4: { amne: 'fosfor', steg: 6, slinga: 'kedja', landskap: false } };
  for (const [id, o] of Object.entries(KRETS)) for (const k of K.kontroll(las6(id), o)) kolla(`h3-${id.toUpperCase()} ${k.namn}`, k.ok, k.info);
  {
    // samma landskap tecken för tecken (utom id-prefixet och himlens höjd) i alla landskapsbilder
    const land = id => (las6(id).match(/<g data-landskap="1">[\s\S]*?\n  <\/g>\n/) || [''])[0].replace(new RegExp(`h3${id}-`, 'g'), 'P-');
    // C2 och D1 har djupare jord (Joachim 2026-12-22): lika med varandra, och skiljer sig från A1 bara i grundvattenytan och berggrunden
    const lika = ['b2', 'b3', 'd3'].filter(id => land(id) === land('a1'));
    kolla('h3 samma landskap', land('a1') && lika.length === 3, `landskapet lika i A1 och ${lika.map(x => x.toUpperCase()).join(', ')}`);
    const utanGrund = t => t.split('\n').filter(r => !/data-lager="(berggrund|jord|grundvatten)"|data-del="grundvattenyta"/.test(r)).join('\n');
    kolla('h3 djupare jord i C2 och D1', land('c2') && land('c2') === land('d1') && land('c2') !== land('a1') && utanGrund(land('c2')) === utanGrund(land('a1')),
      'C2 och D1 lika; mot A1 skiljer bara jordlagren och grundvattenytan');
    const ids = ['a1', 'b2', 'b3', 'c2', 'd1', 'd3'].map(id => [...las6(id).matchAll(/ id="([^"]+)"/g)].map(m => m[1]).filter(x => !['t', 'landskap', 'atmosfar', 'vaxt', 'djur', 'mark', 'pilar', 'utpil', 'geologisk-slinga'].includes(x))).flat();
    kolla('h3 unika id i defs', ids.length && new Set(ids).size === ids.length, `${ids.length} id, alla med bildens prefix`);
  }
  {
    // B2: samma grupper som k1-a10 (samma kod), utpilen tom
    const a10 = require('fs').readFileSync(path.join(__dirname, '..', 'kapitel', 'organisk-kemi', 'delkapitel', 'kolatomen', 'img', 'k1-a10.svg'), 'utf8').replace(/\r\n/g, '\n').replace(/k1a10-/g, 'P-');
    const b2 = las6('b2').replace(/h3b2-/g, 'P-'), grupp = (t, id) => (t.match(new RegExp(`  <g id="${id}">[\\s\\S]*?\\n  </g>\\n(?=  <g id=)`)) || [''])[0];
    const lika = ['landskap', 'atmosfar', 'vaxt', 'djur', 'mark', 'pilar'].filter(id => grupp(b2, id) && grupp(b2, id) === grupp(a10, id));
    kolla('h3-B2 som k1-a10', lika.length === 6 && /<g id="utpil">\n  <\/g>/.test(b2) && /<g id="utpil">\n  <path/.test(a10), `grupperna ${lika.join(', ')} lika med k1-a10.svg; utpilen tom i B2`);
  }
  {
    const s = las6('a1');
    kolla('h3-A1 vinden och grundvattnet', /vinden för molnen in över land/.test(s) && antal(s, /data-nod="regnmoln"/g) === 1 && antal(s, /data-nod="moln"/g) === 1 && antal(s, /data-langsam="grundvatten"/g) === 3 && /data-lager="grundvatten"/.test(s) && /data-del="grundvattenyta"[^>]*|stroke-dasharray="6 5"/.test(s),
      'molnet över havet, regnmolnet över fjället, grundvattnet som porer under en streckad yta, tre långsamma streckade pilar');
  }
  {
    const s = las6('b3');
    kolla('h3-B3 genvägen', antal(s, /<path[^>]*data-genvag/g) === 1 && /data-langsam="berg"/.test(s) && /några årtionden/.test(s) && /miljontals år/.test(s) && />kalksten</.test(s) && />vittrad</.test(s) && /data-gren="vittring"/.test(s) && /data-del="fossila"/.test(s),
      'genvägen (förbränningen) heldragen och lika tjock som huvudvägen, berggrundsdelen streckad, "några årtionden" och "miljontals år", kalksten och vittrad kalksten med gren till havet');
  }
  {
    const s = las6('c2');
    kolla('h3-C2 kvävgasen och utsköljningen', /kvävgas i luften/.test(s) && /data-gren="utskoljning"/.test(s) && /nitrat sköljs ut/.test(s) && ['planta', 'ko', 'svamp'].every(d => s.includes(`data-del="${d}"`)), 'kvävgas i luften, grenen "nitrat sköljs ut", en planta, en ko och en svamp');
  }
  {
    const s = las6('d4'), tb = [...s.matchAll(/<path[^>]*data-gren="tillbaka"[^>]*>/g)].map(m => m[0])[0] || '';
    const d = (tb.match(/d="M([\d.]+) ([\d.]+)/) || []).slice(1).map(Number), t = ((tb.match(/data-spets="([^"]+)"/) || [])[1] || '').split(' ').map(Number);
    kolla('h3-D4 vägen tillbaka', d[0] === 663 && t[0] === 369 && /förlorad som/.test(s) && !/data-landskap/.test(s), `bågen från station 5 (x ${d[0]}) till station 3 (x ${t[0]}), "förlorad som resurs" vid 6, inget landskap`);
  }
}

// =====================================================================================================================
// Kapitel 1 Materia, delkapitel 4 "Periodiska systemet", text A "Periodiska systemets uppbyggnad", B "Ädelgaserna",
// C "Alkalimetallerna" och D "Halogenerna" (arbetsordern Kap1-D4-A-D, 2026-12-14). Alla på Standard och Enkel.
//
//   m4-a1  Syrets ruta (struktur)                                  m4-c1  Skalmodeller av litium, natrium och kalium (struktur)
//   m4-a2  Syre och natrium i tabellen (struktur)                  (m4-c2 är en AI-bild som Joachim gör: nyckla-gron.js)
//   m4-a3  Metaller, icke-metaller och familjer (struktur)         m4-c3  Alkalimetallerna och vad de används till (lista)
//   m4-b1  Skalmodeller av helium, neon och argon (struktur)       m4-d1  Fluor och klor bredvid neon och argon (jämförelse)
//   m4-b2  Neon och natrium (struktur, jämförelse)                 m4-d2  Halogenerna vid rumstemperatur (struktur)
//   m4-b3  Ädelgaserna och vad de används till (lista)             m4-d3  Natrium och klor bildar koksalt (struktur)
//   m4-b4  Hur radon tar sig in i ett hus (förlopp, steg 1–4)      m4-d4  Halogenernas föreningar och användning (lista)
//
// Periodiska systemet: kemin hade en figur, inte en komponent – Repetitionens periodiska-systemet-forenklat.svg
// (bilder-svg.js), med perioderna 1–3 och grupptonerna. Den räcker inte (A3 behöver övergångsmetallerna i period 4–7),
// så tabellen ritas här i samma uppbyggnad (rutor i 18 grupper, rutorna i varje period i grupperna som finns där) med alla
// sju perioderna, utan lantanoider och aktinoider (ordern). Samma funktion (tabell4) ritar A2 och A3. Halvmetallerna är
// trappans sju (bor, kisel, germanium, arsenik, antimon, tellur, astat; underlaget: böckerna skiljer, inget tal i texten);
// i period 7 följer tenness och oganesson raden ovanför (astat, radon). Tonplattorna i A3 är grupptonerna från h1:
// metaller sand #e8d6a6, halvmetaller grön #c8d8b3, icke-metaller blå #bfd2dc.
// Skalmodellerna som m2 (kärnan en grå skiva som i m2-b3, ringarna i textfärg) men med elektronerna i två färger (ordern):
// valenselektronerna i signaturfärgen, de inre i textfärgen, båda med vitt minustecken. Fullt yttersta skal markeras inte.
// Samma skalradier i alla modeller (A2 mindre), så att skalen går att jämföra mellan bilderna.
// Halogenernas färger i D2 (ordern: ljusa toner, ingen genomskinlighet): fluor ljusgul, klor gulgrön, bromångan ljust
// rödbrun, den flytande bromen rödbrun, jodkristallerna gråsvarta; kolvarnas proppar grå. Radonet i B4 som prickar i
// signaturfärgen; marken som i h3 (jordlagret i vedens färg, berggrunden i den ljusa grå tonen #d6d2c8), grunden grå.
// Listorna B3, C3 och D4 som h2-c4: namnet i signaturfärg och fetstil, användningen bredvid, en rad under listan.
const UT7 = path.join(__dirname, '..', 'kapitel', 'materia', 'delkapitel', 'periodiska-systemet', 'img');
const S7 = skrivare(UT7), F7 = id => `m4-${id}.svg`;
const TON4 = { metall: '#e8d6a6', halvmetall: '#c8d8b3', ickemetall: '#bfd2dc' };
const FARG4 = { fluor: '#f2e9b0', klor: '#d4e09c', bromAnga: '#e3b8a8', brom: '#8e3b2a', jod: '#45434a' };

// ---------- periodiska systemet ----------
// grupperna som finns i varje period (utan lantanoider och aktinoider)
const GRUPPER4 = p => p === 1 ? [1, 18] : p <= 3 ? [1, 2, 13, 14, 15, 16, 17, 18] : Array.from({ length: 18 }, (_, i) => i + 1);
const HALV4 = ['2,13', '3,14', '4,14', '4,15', '5,15', '5,16', '6,17', '7,17'];
const ICKE4 = ['1,1', '1,18', '2,14', '2,15', '2,16', '2,17', '2,18', '3,15', '3,16', '3,17', '3,18', '4,16', '4,17', '4,18', '5,17', '5,18', '6,18', '7,18'];
const kat4 = (p, g) => HALV4.includes(`${p},${g}`) ? 'halvmetall' : ICKE4.includes(`${p},${g}`) ? 'ickemetall' : 'metall';
// o: x0, y0, P (steg mellan rutorna), c (rutans sida), stil(p, g) → { fill, stroke, sw }
const rutaXY4 = (o, p, g) => [o.x0 + (g - 1) * o.P, o.y0 + (p - 1) * o.P];
function tabell4(o) {
  let ut = '  <g data-del="tabell">\n';
  for (let p = 1; p <= 7; p++) for (const g of GRUPPER4(p)) {
    const [x, y] = rutaXY4(o, p, g), s = o.stil(p, g);
    ut += `  <rect class="ruta" data-period="${p}" data-grupp="${g}" data-kat="${kat4(p, g)}" x="${r2(x)}" y="${r2(y)}" width="${o.c}" height="${o.c}" rx="1.5" fill="${s.fill}" stroke="${s.stroke}" stroke-width="${s.sw}"${s.extra ? ' ' + s.extra : ''}/>\n`;
  }
  return ut + '  </g>\n';
}

// ---------- skalmodellerna ----------
const R4 = [14, 26, 38, 50], ER4 = 4.6, KR4 = 7;
// en elektron: fylld cirkel med vitt minustecken (som atommodeller.js), i signaturfärg om den är en valenselektron
const elektron4 = (x, y, r, valens, skal) => `    <circle class="elektron" data-skal="${skal}" data-valens="${valens ? 1 : 0}" cx="${r2(x)}" cy="${r2(y)}" r="${r}" fill="${valens ? SIGN : INK}" stroke="#ffffff" stroke-width="1.2"/>\n` +
  `    <path d="M${r2(x - r * 0.5)} ${r2(y)}H${r2(x + r * 0.5)}" stroke="#ffffff" stroke-width="${r2(Math.max(1.2, r * 0.36))}" stroke-linecap="round"/>\n`;
// skal: antalet elektroner inifrån och ut; o.R radierna, o.er elektronens radie, o.kr kärnans radie, o.tom antal tomma platser
// i det yttersta skalet (streckade ringar). Åtta platser i ett skal med 7 eller 8 (start −67,5° som i m2), annars jämnt från −90°.
// m5 (jonerna): o.utanValens ritar det yttersta skalets elektroner i textfärg (natriumjonen har lämnat sin valenselektron);
// o.upptagen ringar in de första platserna i det yttersta skalet med en streckad ring (elektronen kloridjonen har tagit upp,
// på den plats som är tom i kloratomen); o.inre är de inre skalens linjebredd (de inre skalen tunnare).
function skal4(namn, cx, cy, skal, o = {}) {
  const R = o.R || R4, er = o.er || ER4, kr = o.kr || KR4, tom = o.tom || 0, upp = o.upptagen || 0, sista = skal.length - 1;
  let ut = `  <g data-atomslag="${namn}" data-e="${skal.join(',')}"${tom ? ` data-tom="${tom}"` : ''}>\n` + karnskiva(cx, cy, kr);
  skal.forEach((e, k) => { ut += `    <circle class="bana" data-skal="${k + 1}" cx="${r2(cx)}" cy="${r2(cy)}" r="${R[k]}" fill="none" stroke="${INK}" stroke-width="${k < sista && o.inre ? o.inre : o.bana || 2}"/>\n`; });
  skal.forEach((e, k) => {
    const platser = k === sista ? e + tom : e, start = platser >= 7 ? -67.5 : -90;
    for (let i = 0; i < platser; i++) {
      const v = rad(start + 360 / platser * i), x = cx + R[k] * Math.cos(v), y = cy + R[k] * Math.sin(v);
      // den tomma platsen överst till höger (första läget), elektronerna på de andra
      if (k === sista && i < tom) ut += `    <circle class="tom-plats" data-skal="${k + 1}" cx="${r2(x)}" cy="${r2(y)}" r="${er}" fill="${VATE}" stroke="${SIGN}" stroke-width="1.8" stroke-dasharray="2.6 1.6"/>\n`;
      else { ut += elektron4(x, y, er, k === sista && !o.utanValens, k + 1);
        if (k === sista && i < upp) ut += `    <circle class="upptagen" data-skal="${k + 1}" cx="${r2(x)}" cy="${r2(y)}" r="${r2(er + 2.6)}" fill="none" stroke="${SIGN}" stroke-width="1.5" stroke-dasharray="2.6 1.6"/>\n`; }
    }
  });
  return ut + '  </g>\n';
}
const yttre4 = (skal, o = {}) => (o.R || R4)[skal.length - 1] + (o.er || ER4);

// ---------- A1. Syrets ruta (struktur) ----------
// En förstorad ruta som i periodiska systemet: atomnumret överst, tecknet stort, namnet och atommassan under. Etiketterna
// till höger, var och en med en tunn linje till sin del.
{
  const HH = 168, X = 64, Y = 8, B = 140, H = 152, cx = X + B / 2, LX = 296;
  const DELAR = [['atomnummer', '8', 40, 22, 7, 'atomnummer'], ['tecken', 'O', 100, 58, 21, 'kemiskt tecken'], ['namn', 'syre', 128, 19, 18, 'namn'], ['atommassa', '16,00 u', 151, 16, 30, 'atommassa']];
  let ut = rekt(X, Y, B, H, VATE, `rx="4" stroke="${INK}" stroke-width="2" data-del="ruta"`);
  for (const [del, t, y, fs, hb, etikett] of DELAR) {
    const mitt = y - fs * 0.34;
    ut += txt(cx, y, t, `font-size="${fs}"${del === 'tecken' ? ' font-weight="bold"' : ''} data-del="${del}"`);
    ut += linje(cx + hb + 6, mitt, LX - 8, mitt, INK, 1, `data-ledare="${del}"`) + cirkel(cx + hb + 6, mitt, 2, INK, 'none', 0, `data-ledare="${del}"`);
    ut += txt(LX, mitt + 5, etikett, `font-size="15" text-anchor="start" data-etikett="${del}"`);
  }
  S7.skriv(F7('a1'), W, HH, 'Syrets ruta i periodiska systemet: överst atomnumret 8, i mitten det kemiska tecknet O, under det namnet syre och nederst atommassan 16,00 u. Etiketter till höger: atomnummer, kemiskt tecken, namn, atommassa.', ut);
}

// ---------- A2. Syre och natrium i tabellen (struktur) ----------
// Tabellen med period 2 och 3 i papperstonen och tydliga kanter, de andra perioderna med tunna grå kanter. Syres och
// natriums rutor i signaturfärg; från rutan en linje rakt ner genom sin grupp till skalmodellen.
const A2_4 = { x0: 80, y0: 22, P: 16, c: 14 };
{
  const HH = 248, o = A2_4, AO = { R: [10, 18, 26], er: 3.6, kr: 5.5 };
  const MARK = { '2,16': 'syre', '3,1': 'natrium' };
  o.stil = (p, g) => MARK[`${p},${g}`] ? { fill: SIGN, stroke: INK, sw: 1.2, extra: `data-markerad="${MARK[`${p},${g}`]}"` }
    : p === 2 || p === 3 ? { fill: VATE, stroke: INK, sw: 1.1 } : { fill: 'none', stroke: GRA, sw: 0.8 };
  let ut = tabell4(o);
  const mx = g => o.x0 + (g - 1) * o.P + o.c / 2, my = p => o.y0 + (p - 1) * o.P + o.c / 2;
  ut += txt(mx(1), 15, 'grupp 1', 'font-size="14" data-grupp-etikett="1"') + txt(mx(16), 15, 'grupp 16', 'font-size="14" data-grupp-etikett="16"');
  ut += txt(o.x0 - 7, my(2) + 5, 'period 2', 'font-size="14" text-anchor="end" data-period-etikett="2"') + txt(o.x0 - 7, my(3) + 5, 'period 3', 'font-size="14" text-anchor="end" data-period-etikett="3"');
  const botten = o.y0 + 6 * o.P + o.c, cy = botten + 14 + yttre4([2, 8, 1], AO);
  const ATOM = [{ namn: 'Natrium', p: 3, g: 1, skal: [2, 8, 1], rader: ['period 3: tre skal', 'grupp 1: en valenselektron'], tx: 94 },
    { namn: 'Syre', p: 2, g: 16, skal: [2, 6], rader: ['period 2: två skal', 'grupp 16: sex valenselektroner'], tx: mx(16) }];
  for (const a of ATOM) {
    const x = mx(a.g), r = yttre4(a.skal, AO);
    ut += linje(x, my(a.p) + o.c / 2, x, cy - r - 2, SIGN, 2, `data-ledare="${a.namn.toLowerCase()}"`);
    ut += skal4(a.namn, x, cy, a.skal, AO);
    ut += txt(x + r + 7, cy + 5, a.namn, `font-size="15" font-weight="bold" text-anchor="start" data-under="${a.namn}"`);
    ut += flera(a.tx, botten + 14 + 2 * yttre4([2, 8, 1], AO) + 18, a.rader, 14, 16, `data-under="${a.namn}"`);
  }
  S7.skriv(F7('a2'), W, HH, 'Periodiska systemet med period 2 och 3 framhävda. Syres ruta i period 2 och grupp 16 och natriums ruta i period 3 och grupp 1 är gröna, med linjer ner till skalmodellerna. Syre: period 2, två skal, grupp 16, sex valenselektroner. Natrium: period 3, tre skal, grupp 1, en valenselektron.', ut);
}

// ---------- A3. Metaller, icke-metaller och familjer (struktur) ----------
// Tabellen i tre tonplattor (förklaring under). Familjernas namn ovanför grupp 2, 17 och 18, var och en med ett
// streck ner till sin grupp; grupp 2:s namn står ovanför tabellen och halogenernas i period 1, där grupp 17 saknar ruta.
// Övergångsmetallerna med en klammer över grupp 3–12. Alkalimetallerna med en klammer längs grupp 1 från period 2
// (litium–francium) och namnet under tabellen, så att väterutan står utan familjenamn (Joachim 2026-12-15).
const A3_4 = { x0: 23, y0: 30, P: 22, c: 20 };
{
  const HH = 244, o = A3_4;
  o.stil = (p, g) => ({ fill: TON4[kat4(p, g)], stroke: INK, sw: 0.9 });
  let ut = tabell4(o);
  const vx = g => o.x0 + (g - 1) * o.P, mx = g => vx(g) + o.c / 2, ty = p => o.y0 + (p - 1) * o.P;
  // namnet, och ett streck från namnet ner till gruppens översta ruta
  const fam = (namn, g, p, y, anchor) => txt(anchor === 'start' ? vx(g) : vx(g) + o.c, y, namn, `font-size="14" text-anchor="${anchor}" data-familj="${g}"`) +
    linje(mx(g), y + 4, mx(g), ty(p) - 1, INK, 1.2, `data-familj-streck="${g}"`);
  ut += fam('ädelgaser', 18, 1, 21, 'end');
  // alkalimetallerna: klammer till vänster om grupp 1 från litium (period 2) till francium (period 7), stjälken ner till namnet
  const ay1 = ty(2) + 1, ay2 = ty(7) + o.c - 1, ax = vx(1) - 9, ly = ty(7) + o.c + 22;
  ut += `  <path d="M${vx(1) - 3} ${ay1}H${ax}V${ay2}H${vx(1) - 3}M${ax} ${ay2}V${ly - 12}" fill="none" stroke="${INK}" stroke-width="1.2" data-klammer="1" data-fran="2" data-till="7"/>\n`;
  ut += txt(ax - 6, ly, 'alkalimetaller', 'font-size="14" text-anchor="start" data-familj="1"');
  // grupp 2: namnet står ovanför tabellen (i höjd med ädelgaser) med ett långt streck ner till berylliums ruta, så att
  // det inte kan läsas som väterutans namn (Joachim 2026-12-16)
  ut += fam('alkaliska jordartsmetaller', 2, 2, 21, 'start') + fam('halogener', 17, 2, ty(1) + 13, 'end');
  // övergångsmetallerna: namnet över en klammer som spänner över grupp 3–12
  const ky = ty(4) - 5;
  ut += `  <path d="M${vx(3)} ${ky}V${ky - 5}H${vx(12) + o.c}V${ky}" fill="none" stroke="${INK}" stroke-width="1.2" data-klammer="3-12"/>\n`;
  ut += txt((vx(3) + vx(12) + o.c) / 2, ky - 10, 'övergångsmetaller', 'font-size="14" data-familj="3-12"');
  // förklaringen till tonplattorna
  const fy = ly + 26, FORKL = [['metall', 'metaller', 92], ['halvmetall', 'halvmetaller', 196], ['ickemetall', 'icke-metaller', 318]];
  for (const [k, t, x] of FORKL) ut += rekt(x - 20, fy - 11, 14, 14, TON4[k], `rx="1.5" stroke="${INK}" stroke-width="0.9" data-forklaring="${k}"`) + txt(x, fy + 1, t, 'font-size="14" text-anchor="start"');
  S7.skriv(F7('a3'), W, HH, 'Periodiska systemet i tre toner: metaller till vänster och i mitten, icke-metaller uppe till höger och halvmetaller längs en trappa mellan dem. Väte är en icke-metall och står utan familjenamn. En klammer längs grupp 1 från litium till francium: alkalimetaller. Ovanför grupperna står alkaliska jordartsmetaller (grupp 2), övergångsmetaller (grupp 3–12), halogener (grupp 17) och ädelgaser (grupp 18).', ut);
}

// ---------- B1. Skalmodeller av helium, neon och argon (struktur) ----------
const B1_4 = [{ namn: 'Helium', skal: [2], x: 80 }, { namn: 'Neon', skal: [2, 8], x: 220 }, { namn: 'Argon', skal: [2, 8, 8], x: 360 }];
{
  const cy = 50, ny = cy + yttre4([2, 8, 8]) + 22, HH = Math.ceil(ny + 10);
  let ut = '';
  for (const a of B1_4) ut += skal4(a.namn, a.x, cy, a.skal) + txt(a.x, ny, a.namn, `font-size="16" font-weight="bold" data-under="${a.namn}"`);
  S7.skriv(F7('b1'), W, HH, 'Tre skalmodeller i rad. Helium med två elektroner i ett skal, neon med två och åtta, argon med två, åtta och åtta. Elektronerna i det yttersta skalet är gröna.', ut);
}

// ---------- B2. Neon och natrium (struktur, jämförelse) ----------
// Atomnumren står mellan modellerna, var och en med ett streck till sin atom. Modellerna större än i B1 och C1 (skalen,
// elektronerna och kärnan × 1,3), så att natriums enda valenselektron syns tydligt också i bokens bredd (Joachim 2026-12-15).
const B2_4 = { R: [18, 34, 50], er: 6, kr: 9 };
{
  const o = B2_4, cy = 62, NE = 92, NA = 356, rNe = yttre4([2, 8], o), rNa = yttre4([2, 8, 1], o), ny = cy + rNa + 22, HH = Math.ceil(ny + 42);
  let ut = skal4('Neon', NE, cy, [2, 8], o) + skal4('Natrium', NA, cy, [2, 8, 1], o);
  ut += txt(220, cy - 6, 'atomnummer 10', 'font-size="14" data-atomnummer="10"') + linje(166, cy - 11, NE + rNe + 6, cy - 11, INK, 1, 'data-ledare="neon"');
  ut += txt(220, cy + 20, 'atomnummer 11', 'font-size="14" data-atomnummer="11"') + linje(274, cy + 15, NA - rNa - 6, cy + 15, INK, 1, 'data-ledare="natrium"');
  ut += txt(NE, ny, 'Neon', 'font-size="16" font-weight="bold" data-under="Neon"') + flera(NE, ny + 18, ['fullt yttersta skal', 'reagerar nästan aldrig'], 14, 16, 'data-under="Neon"');
  ut += txt(NA, ny, 'Natrium', 'font-size="16" font-weight="bold" data-under="Natrium"') + flera(NA, ny + 18, ['en valenselektron', 'reagerar mycket lätt'], 14, 16, 'data-under="Natrium"');
  S7.skriv(F7('b2'), W, HH, 'Två skalmodeller. Neon, atomnummer 10, med två och åtta elektroner: fullt yttersta skal, reagerar nästan aldrig. Natrium, atomnummer 11, med två, åtta och en elektron: en valenselektron, reagerar mycket lätt.', ut);
}

// ---------- Listorna B3, C3 och D4 (som h2-c4) ----------
function lista4(id, rader, sist, titel) {
  const XE = 6, XK = 104, LH = 17, Y0 = 4;
  let ut = '', y = Y0;
  rader.forEach(([namn, anv], i) => {
    const RH = 16 + anv.length * LH, mitt = y + RH / 2, y1 = mitt - (anv.length - 1) * LH / 2 + 5;
    ut += `  <g data-rad="${i + 1}">\n` + (i ? linje(4, y, W - 4, y, INK, 0.7, 'data-skiljelinje="1"') : '');
    ut += txt(XE, mitt + 5, namn, `font-size="16" font-weight="bold" fill="${SIGN}" text-anchor="start" data-namn="1"`) + flera(XK, y1, anv, 15, LH, 'text-anchor="start" data-anvandning="1"') + '  </g>\n';
    y += RH;
  });
  ut += linje(4, y, W - 4, y, INK, 1.2, 'data-skiljelinje="1"') + txt(XE, y + 24, sist, 'font-size="15" font-style="italic" text-anchor="start" data-sist="1"');
  S7.skriv(F7(id), W, Math.ceil(y + 34), titel, ut);
}
lista4('b3', [['helium', ['ballonger, kylning i magnetkameror']], ['neon', ['skyltar']], ['argon', ['skyddsgas vid svetsning, isolerfönster']], ['krypton', ['isolerfönster']], ['xenon', ['starka lampor']]],
  'används för att de inte reagerar', 'Lista över ädelgaser och vad de används till: helium i ballonger och för kylning i magnetkameror, neon i skyltar, argon som skyddsgas vid svetsning och i isolerfönster, krypton i isolerfönster och xenon i starka lampor. Under listan: används för att de inte reagerar.');
lista4('c3', [['litium', ['batterier i mobiler, datorer och elbilar']], ['natrium', ['koksalt (natriumklorid)']], ['kalium', ['konstgödsel']]],
  'nästan alltid i föreningar', 'Lista: litium i batterier i mobiler, datorer och elbilar, natrium i koksalt (natriumklorid) och kalium i konstgödsel. Under listan: nästan alltid i föreningar.');
lista4('d4', [['klor', ['dödar bakterier i bassänger och dricksvatten,', 'plasten PVC']], ['jod', ['sårvård, joderat salt']], ['fluor', ['fluorid i tandkräm']]],
  'grundämnet giftigt · föreningen nyttig', 'Lista: klor dödar bakterier i bassänger och dricksvatten och används för plasten PVC, jod används vid sårvård och i joderat salt, och fluorid finns i tandkräm. Under listan: grundämnet giftigt, föreningen nyttig.');

// ---------- B4. Hur radon tar sig in i ett hus (förlopp, steg 1–4) ----------
// Genomskärning: luft, jordlager och berggrund som i h3; ett hus med grund på marken. Radonet som prickar i signaturfärgen:
// i berget (1), längs en spricka upp genom berget och jorden (2), in genom en springa i grunden (3), i rummets luft (4).
const B4_4 = { LY: 120, BY: 146, HH: 240, HX1: 244, HX2: 396, GY: 112, SP: 268 };
{
  const { LY, BY, HH, HX1, HX2, GY, SP } = B4_4;
  const prick = (x, y, steg) => cirkel(x, y, 3.2, SIGN, INK, 0.6, `data-radon="${steg}"`);
  let ut = '  <g data-del="mark">\n';
  ut += rekt(0, LY, W, BY - LY, VED, 'data-del="jord"');
  ut += `  <path d="M0 ${BY}H${W}V${HH}H0Z" fill="${KALK}" stroke="${INK}" stroke-width="1" data-del="berggrund"/>\n`;
  ut += linje(0, LY, W, LY, INK, 2.5, 'data-del="markyta"') + '  </g>\n';
  // sprickan i berget, från djupet upp till jorden
  const SPRICKA = [[150, 236], [166, 214], [156, 196], [180, 176], [172, 160], [192, BY]];
  ut += `  <path d="M${SPRICKA.map(p => p.join(' ')).join('L')}" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" data-del="spricka"/>\n`;
  // huset: grunden (grå platta med en springa), väggarna och taket
  ut += `  <g data-del="hus">\n` + rekt(HX1 - 8, GY, SP - 4 - (HX1 - 8), 14, GRA, `stroke="${INK}" stroke-width="1.2" data-del="grund"`) + rekt(SP + 4, GY, HX2 + 8 - SP - 4, 14, GRA, `stroke="${INK}" stroke-width="1.2" data-del="grund"`) +
    rekt(HX1, 50, HX2 - HX1, GY - 50, VATE, `stroke="${INK}" stroke-width="1.8" data-del="vagg"`) +
    `  <path d="M${HX1 - 12} 52L${(HX1 + HX2) / 2} 10L${HX2 + 12} 52Z" fill="${VATE}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" data-del="tak"/>\n  </g>\n`;
  // 1 radonet bildas i berget
  [[34, 210], [52, 222], [70, 206], [90, 220], [108, 208], [126, 224], [60, 230]].forEach(([x, y]) => { ut += prick(x, y, 1); });
  ut += steg6(10, 172, 1, 'uran i berggrunden', 'start') + txt(24, 188, 'sönderfaller: radon', 'font-size="14" text-anchor="start" data-steg-rad="1"');
  // 2 upp genom sprickan och jorden
  [[160, 222], [168, 188], [184, 166], [210, 134], [236, 128]].forEach(([x, y]) => { ut += prick(x, y, 2); });
  ut += pil6(196, 196, 206, 166, 'data-steg-pil="2"') + pil6(204, 143, SP - 8, 133, 'data-steg-pil="2"');
  ut += steg6(218, 182, 2, 'radon tar sig upp genom', 'start') + txt(232, 198, 'sprickor och jord', 'font-size="14" text-anchor="start" data-steg-rad="2"');
  // 3 in genom springan i grunden
  ut += prick(SP, 132, 3) + pil6(SP, 136, SP, 92, 'data-steg-pil="3"');
  ut += steg6(HX1 - 16, 82, 3, 'läcker in', 'end') + txt(HX1 - 16, 98, 'genom grunden', 'font-size="14" text-anchor="end" data-steg-rad="3"');
  // 4 i rummets luft
  [[296, 96], [318, 80], [344, 98], [366, 74], [286, 68]].forEach(([x, y]) => { ut += prick(x, y, 4); });
  ut += steg6(330, 62, 4, 'andas in', 'middle');
  S7.skriv(F7('b4'), W, HH, 'Genomskärning av ett hus på berggrund i fyra steg. 1: uran i berggrunden sönderfaller och radon bildas, prickar i berget. 2: radonet tar sig upp genom sprickor och jord. 3: det läcker in genom grunden. 4: det andas in i huset.', ut);
}

// ---------- C1. Skalmodeller av litium, natrium och kalium (struktur) ----------
const C1_4 = [{ namn: 'Litium', skal: [2, 1], x: 66 }, { namn: 'Natrium', skal: [2, 8, 1], x: 200 }, { namn: 'Kalium', skal: [2, 8, 8, 1], x: 360 }];
{
  const cy = 60, ny = cy + yttre4([2, 8, 8, 1]) + 22, HH = Math.ceil(ny + 10);
  let ut = '';
  for (const a of C1_4) ut += skal4(a.namn, a.x, cy, a.skal) + txt(a.x, ny, a.namn, `font-size="16" font-weight="bold" data-under="${a.namn}"`);
  S7.skriv(F7('c1'), W, HH, 'Tre skalmodeller. Litium med två skal, natrium med tre och kalium med fyra. Alla har en enda grön elektron i det yttersta skalet.', ut);
}

// ---------- D1. Fluor och klor bredvid neon och argon (struktur, jämförelse) ----------
// Två par, åtskilda av ett tunt streck. Den tomma platsen i halogenernas yttersta skal en streckad ring.
const D1_4 = [{ namn: 'Fluor', skal: [2, 7], tom: 1, x: 56, rader: ['sju', 'valenselektroner'] }, { namn: 'Neon', skal: [2, 8], x: 164, rader: ['fullt', 'yttersta skal'] },
  { namn: 'Klor', skal: [2, 8, 7], tom: 1, x: 280, rader: ['sju', 'valenselektroner'] }, { namn: 'Argon', skal: [2, 8, 8], x: 386, rader: ['fullt', 'yttersta skal'] }];
{
  const cy = 50, ny = cy + yttre4([2, 8, 8]) + 22, HH = Math.ceil(ny + 42);
  let ut = linje(222, 8, 222, HH - 8, INK, 1, 'data-del="delare"');
  for (const a of D1_4) ut += skal4(a.namn, a.x, cy, a.skal, { tom: a.tom }) + txt(a.x, ny, a.namn, `font-size="16" font-weight="bold" data-under="${a.namn}"`) +
    flera(a.x, ny + 18, a.rader, 14, 16, `data-under="${a.namn}"`);
  S7.skriv(F7('d1'), W, HH, 'Två par skalmodeller. Fluor med två och sju elektroner och en tom plats bredvid neon med två och åtta. Klor med två, åtta och sju elektroner och en tom plats bredvid argon med två, åtta och åtta.', ut);
}

// ---------- D2. Halogenerna vid rumstemperatur (struktur) ----------
// Fyra slutna rundkolvar med propp. Gasen fyller kolven; bromen är en vätska i botten med ånga ovanför; jodens
// kristaller ligger i botten av en annars tom kolv.
const D2_4 = [{ namn: 'fluor', form: 'gas', x: 60 }, { namn: 'klor', form: 'gas', x: 167 }, { namn: 'brom', form: 'vätska', x: 274 }, { namn: 'jod', form: 'fast', x: 381 }];
{
  const KY = 86, KR = 34, HB = 9, HH = 172;
  let ut = '';
  for (const k of D2_4) {
    const x = k.x, hy = KY - Math.sqrt(KR * KR - HB * HB);
    const kropp = `M${x - HB} 30V${r2(hy)}A${KR} ${KR} 0 1 0 ${x + HB} ${r2(hy)}V30Z`;
    const fyll = k.namn === 'fluor' ? FARG4.fluor : k.namn === 'klor' ? FARG4.klor : k.namn === 'brom' ? FARG4.bromAnga : 'none';
    ut += `  <g data-kolv="${k.namn}" data-form="${k.form}">\n  <path d="${kropp}" fill="${fyll}" data-innehall="${k.namn === 'jod' ? 'luft' : k.namn === 'brom' ? 'anga' : 'gas'}"/>\n`;
    if (k.namn === 'brom') { const yv = KY + 16, hv = Math.sqrt(KR * KR - 16 * 16);
      ut += `  <path d="M${r2(x - hv)} ${yv}A${KR} ${KR} 0 0 0 ${r2(x + hv)} ${yv}Z" fill="${FARG4.brom}" data-innehall="vatska"/>\n`; }
    if (k.namn === 'jod') [[-15, 112, 10], [-4, 114, 8], [8, 111, 11], [19, 113, 8], [2, 105, 8]].forEach(([dx, y, s]) => {
      ut += `  <path d="M${x + dx - s / 2} ${y}L${x + dx} ${y - s * 0.7}L${x + dx + s / 2} ${y}L${x + dx} ${y + s * 0.4}Z" fill="${FARG4.jod}" stroke="${INK}" stroke-width="0.8" data-innehall="kristall"/>\n`; });
    ut += `  <path d="${kropp}" fill="none" stroke="${INK}" stroke-width="2" stroke-linejoin="round" data-del="glas"/>\n`;
    ut += rekt(x - HB - 3, 20, 2 * HB + 6, 14, GRA, `rx="2" stroke="${INK}" stroke-width="1.2" data-del="propp"`) + '  </g>\n';
    ut += txt(x, 146, k.namn, `font-size="16" font-weight="bold" data-under="${k.namn}"`) + txt(x, 163, k.form, `font-size="14" data-under="${k.namn}"`);
  }
  S7.skriv(F7('d2'), W, HH, 'Fyra slutna kolvar. Fluor: ljusgul gas. Klor: gulgrön gas. Brom: rödbrun vätska i botten med rödbrun ånga ovanför. Jod: gråsvarta kristaller i botten, fast.', ut);
}

// ---------- D3. Natrium och klor bildar koksalt (struktur) ----------
// Tre rutor med plus och pil som i en reaktionsformel (pilen som i m1-c1). Inga joner, inga elektroner.
const D3_4 = [{ namn: 'natrium', rader: ['mjuk metall', 'reagerar häftigt'], x: 4, w: 114 }, { namn: 'klor', rader: ['giftig', 'gulgrön gas'], x: 144, w: 114 },
  { namn: 'natriumklorid', rader: ['vitt salt', 'ofarligt', 'finns i maten'], x: 304, w: 132 }];
{
  const BY = 8, BH = 104, HH = 120, cy = BY + BH / 2;
  let ut = '';
  for (const r of D3_4) {
    const BW = r.w;
    ut += rekt(r.x, BY, BW, BH, 'none', `rx="6" stroke="${INK}" stroke-width="1.6" data-ruta="${r.namn}"`);
    const y0 = cy - (r.rader.length * 17 + 20) / 2 + 14;
    ut += txt(r.x + BW / 2, y0, r.namn, `font-size="16" font-weight="bold" data-namn="${r.namn}"`) + flera(r.x + BW / 2, y0 + 22, r.rader, 14, 17, `data-egenskap="${r.namn}"`);
  }
  ut += txt(131, cy + 8, '+', 'font-size="24" data-term="plus"') + textpil(268, 294, cy, 24, 'data-term="pil"');
  S7.skriv(F7('d3'), W, HH, 'Tre rutor som en reaktionsformel: natrium, en mjuk metall som reagerar häftigt, plus klor, en giftig gulgrön gas, ger natriumklorid, ett vitt salt som är ofarligt och finns i maten.', ut);
}

// ---------- Kontroll av delkapitel m4, räknat ur de skrivna filerna ----------
{
  const las7 = id => S7.las(F7(id));
  const TILL7 = new Set([INK, SIGN, VATE, GRA, VED, KALK, '#ffffff', ...Object.values(TON4), ...Object.values(FARG4), 'none'].map(s => s.toLowerCase()));
  const ID7 = ['a1', 'a2', 'a3', 'b1', 'b2', 'b3', 'b4', 'c1', 'c3', 'd1', 'd2', 'd3', 'd4'];
  for (const id of ID7) {
    const s = las7(id), namn = 'm4-' + id.toUpperCase();
    const vb = s.match(/viewBox="0 0 (\d+) (\d+)"/);
    kolla(`${namn} mått`, +vb[1] === W && +vb[2] <= 250, `${vb[1]} × ${vb[2]}`);
    const fs = [...s.matchAll(/font-size="([\d.]+)"/g)].map(m => +m[1]);
    kolla(`${namn} minsta text`, Math.min(...fs) >= MINTEXT, `${Math.min(...fs)} enheter`);
    const farg = [...s.matchAll(/(?:fill|stroke)="([^"]+)"/g)].map(m => m[1].toLowerCase()), utanfor = [...new Set(farg.filter(f => !TILL7.has(f)))];
    kolla(`${namn} palett`, !utanfor.length, utanfor.length ? 'utanför: ' + utanfor.join(', ') : `${new Set(farg).size} färger, alla i paletten`);
    kolla(`${namn} platt`, !/<(linearGradient|radialGradient|filter|pattern|clipPath|image)\b|opacity=/.test(s), 'inga gradienter, filter, urklipp, inbäddade bilder eller genomskinlighet');
  }
  const antal = (t, re) => (t.match(re) || []).length;
  // skalmodellerna: antalet elektroner i varje skal räknat ur filen, valenselektronerna (bara yttersta skalet) i signaturfärg
  const VANTAT = { a2: { Natrium: '2,8,1', Syre: '2,6' }, b1: { Helium: '2', Neon: '2,8', Argon: '2,8,8' }, b2: { Neon: '2,8', Natrium: '2,8,1' },
    c1: { Litium: '2,1', Natrium: '2,8,1', Kalium: '2,8,8,1' }, d1: { Fluor: '2,7', Neon: '2,8', Klor: '2,8,7', Argon: '2,8,8' } };
  for (const [id, atomer] of Object.entries(VANTAT)) {
    const s = las7(id), rapport = [];
    let ok = true;
    for (const [namn, e] of Object.entries(atomer)) {
      const g = (s.match(new RegExp(`<g data-atomslag="${namn}"[\\s\\S]*?\\n  </g>`)) || [''])[0], skal = e.split(',').map(Number);
      const per = skal.map((_, k) => antal(g, new RegExp(`class="elektron" data-skal="${k + 1}"`, 'g')));
      const valens = [...g.matchAll(/class="elektron" data-skal="(\d)" data-valens="(\d)"[^>]*fill="([^"]+)"/g)].every(m => (+m[1] === skal.length) === (m[2] === '1') && (m[3] === (m[2] === '1' ? SIGN : INK)));
      const ringar = antal(g, /class="bana"/g), tom = antal(g, /class="tom-plats"/g);
      const rätt = per.join(',') === e && valens && ringar === skal.length && tom === (skal[skal.length - 1] === 7 ? 1 : 0);
      ok = ok && rätt; rapport.push(`${namn} ${per.join(', ')}${tom ? ' + tom plats' : ''}`);
    }
    kolla(`m4-${id.toUpperCase()} skalmodellerna`, ok, rapport.join('; ') + ' (valenselektronerna gröna, de inre i textfärg)');
  }
  // tabellen: 90 rutor (2 + 8 + 8 + 4 × 18), 18 grupper och 7 perioder
  for (const id of ['a2', 'a3']) {
    const s = las7(id), rutor = [...s.matchAll(/class="ruta" data-period="(\d)" data-grupp="(\d+)" data-kat="(\w+)"/g)];
    kolla(`m4-${id.toUpperCase()} tabellen`, rutor.length === 90 && new Set(rutor.map(m => m[2])).size === 18 && new Set(rutor.map(m => m[1])).size === 7,
      `${rutor.length} rutor, ${new Set(rutor.map(m => m[2])).size} grupper, ${new Set(rutor.map(m => m[1])).size} perioder, inga lantanoider eller aktinoider`);
  }
  {
    const s = las7('a2'), mark = [...s.matchAll(/data-period="(\d)" data-grupp="(\d+)"[^>]*fill="([^"]+)"[^>]*data-markerad="(\w+)"/g)];
    const tydliga = [...s.matchAll(/data-period="(\d)"[^>]*fill="([^"]+)"/g)].filter(m => m[2] === VATE).every(m => m[1] === '2' || m[1] === '3');
    kolla('m4-A2 syre och natrium', mark.length === 2 && mark.some(m => m[1] === '2' && m[2] === '16' && m[4] === 'syre') && mark.some(m => m[1] === '3' && m[2] === '1' && m[4] === 'natrium') && mark.every(m => m[3] === SIGN) && tydliga,
      'syre i period 2 grupp 16 och natrium i period 3 grupp 1 i signaturfärg; bara period 2 och 3 i papperstonen');
  }
  {
    const s = las7('a3'), rutor = [...s.matchAll(/data-period="(\d)" data-grupp="(\d+)" data-kat="(\w+)"[^>]*fill="([^"]+)"/g)];
    const n = k => rutor.filter(m => m[3] === k).length, vate = rutor.find(m => m[1] === '1' && m[2] === '1');
    const tonRatt = rutor.every(m => m[4] === TON4[m[3]]);
    const fam = ['1', '2', '17', '18', '3-12'].every(g => s.includes(`data-familj="${g}"`)) && ['alkalimetaller', 'alkaliska jordartsmetaller', 'övergångsmetaller', 'halogener', 'ädelgaser'].every(t => s.includes(`>${t}</text>`));
    kolla('m4-A3 tonerna och familjerna', tonRatt && vate[3] === 'ickemetall' && n('halvmetall') === 8 && fam && antal(s, /data-forklaring=/g) === 3,
      `${n('metall')} metaller, ${n('halvmetall')} halvmetaller, ${n('ickemetall')} icke-metaller (väte icke-metall); fem familjenamn; förklaring med tre toner`);
    // alkalimetallerna: klammern börjar vid litiums ruta (period 2), inget familjenamn eller streck vid väterutan
    const k = s.match(/<path d="M[\d.]+ ([\d.]+)H[\d.]+V([\d.]+)[^"]*"[^>]*data-klammer="1"/), o = A3_4, ty = p => o.y0 + (p - 1) * o.P;
    const fy = +(s.match(/data-familj="1"/) && s.match(/<text[^>]*y="([\d.]+)"[^>]*data-familj="1"/)[1]);
    kolla('m4-A3 alkalimetallerna utan väte', k && +k[1] > ty(1) + o.c && Math.abs(+k[1] - ty(2)) <= 2 && Math.abs(+k[2] - (ty(7) + o.c)) <= 2 && fy > ty(7) + o.c && !/data-familj-streck="1"/.test(s),
      k ? `klammer y ${k[1]}–${k[2]} (litium–francium), namnet under tabellen (y ${fy}); väterutan utan familjenamn` : 'ingen klammer');
  }
  {
    const s = las7('a1'), delar = ['atomnummer', 'tecken', 'namn', 'atommassa'].filter(d => s.includes(`data-del="${d}"`) && s.includes(`data-etikett="${d}"`) && s.includes(`data-ledare="${d}"`));
    kolla('m4-A1 rutans delar', delar.length === 4 && />8</.test(s) && />O</.test(s) && />syre</.test(s) && />16,00 u</.test(s), '8, O, syre och 16,00 u, var och en med etikett och linje');
  }
  {
    const s = las7('b4'), steg = [...new Set([...s.matchAll(/data-steg="(\d)"/g)].map(m => +m[1]))].sort().join(',');
    const prickar = [1, 2, 3, 4].map(k => antal(s, new RegExp(`data-radon="${k}"`, 'g')));
    kolla('m4-B4 stegen', steg === '1,2,3,4' && prickar.every(n => n > 0) && /data-del="berggrund"[^>]*/.test(s) && s.includes(`fill="${KALK}"`) && !/\d+ ?Bq/.test(s),
      `steg ${steg}; radonprickar ${prickar.join(', ')} i steg 1–4; berggrunden i h3:s grå; inga halter`);
  }
  {
    const s = las7('d2'), kolvar = [...s.matchAll(/data-kolv="(\w+)" data-form="([^"]+)"/g)].map(m => `${m[1]} ${m[2]}`).join(', ');
    kolla('m4-D2 kolvarna', kolvar === 'fluor gas, klor gas, brom vätska, jod fast' && antal(s, /data-innehall="kristall"/g) >= 4 && /data-innehall="vatska"/.test(s), kolvar);
  }
  {
    const s = las7('d3');
    kolla('m4-D3 inga joner', ['natrium', 'klor', 'natriumklorid'].every(n => s.includes(`data-ruta="${n}"`)) && /data-term="pil"/.test(s) && /data-term="plus"/.test(s) && !/jon|elektron|[⁺⁻]/.test(s), 'tre rutor, plus och pil; inga joner eller elektroner');
  }
  for (const [id, n] of [['b3', 5], ['c3', 3], ['d4', 3]]) {
    const s = las7(id);
    kolla(`m4-${id.toUpperCase()} listan`, antal(s, /data-rad="/g) === n && antal(s, /data-sist="1"/g) === 1, `${n} rader och en rad under listan`);
  }
}

// ============================================================================================================
// Materia delkapitel 5 Joner och kemiska bindningar (arbetsordern Kap1-D5-A-D, 2026-12-15), prefix m5-:
//   m5-a1  Atom och jon (struktur, jämförelse)                   m5-b4  Fast salt och saltlösning (struktur, jämförelse)
//   m5-a2  Elektronen går från natrium till klor (förlopp, 1–3)  m5-b5  Koksalt löses i vatten (förlopp, 1–3)
//   m5-a3  Gruppen visar laddningen (struktur)                   m5-b6  Två kristallmönster (Fördjupning)
//   m5-a4  Atomens och jonens storlek (Fördjupning)              m5-c1  Vätgas och klorgas bildas (förlopp, 1–3)
//   m5-b1  Jonkristallen i natriumklorid (struktur, SVG + foto)  m5-c2  Vattenmolekylen (struktur)
//   m5-b2  Laddningarna tar ut varandra (struktur)               m5-c3  Syrgasmolekylen (struktur)
//   m5-b3  Därför spricker en saltkristall (förlopp, 1–4)        m5-c4  Polär och opolär molekyl (struktur, jämförelse)
//   m5-c5  Prickformeln för vatten (Fördjupning)                 m5-d1  Metallbindning i koppar (struktur)
//   m5-d2  Fria elektroner i en metalltråd (jämförelse)          m5-d3  Därför går en metall att böja (förlopp, 1–4)
//   m5-d4  De tre bindningarna (struktur, jämförelse)            m5-d5  Grafitens lager (Fördjupning)
// Jonerna: ritsättet från Salter (bilder-svg.js, jongittret: cirklar i schackmönster med laddningen i jonen), med två
// toner för hela delkapitlet: positiv jon i metallernas ton och negativ jon i icke-metallernas ton från m4-a3 (metaller
// bildar positiva joner, icke-metaller negativa); laddningen står i jonen i textfärg (+, −, 2+, 2−), så att jonerna går
// att skilja också utan färg. Den positiva jonen ritas mindre än den negativa (Na⁺ 102 pm, Cl⁻ 181 pm).
// Skalmodellerna som m4 (skal4): valenselektronerna i signaturfärg, de inre i textfärg. Molekylerna (C1–C4): alla
// elektroner i varje atoms yttersta skal syns; de gemensamma paren ligger där skalen skär varandra och räknas till båda
// atomerna; de inre skalen tunnare (Joachim 2026-12-15). Vattenmolekylen alltid vinklad (104,5°), atomerna i m1:s
// färger (syre #C0392B, väte papperstonen). Fria elektroner: små prickar i signaturfärg. Bildtexterna i bok-figurtexter.js.
const UT8 = path.join(__dirname, '..', 'kapitel', 'materia', 'delkapitel', 'joner-och-bindningar', 'img');
const S8 = skrivare(UT8), F8 = id => `m5-${id}.svg`;
const JP = TON4.metall, JM = TON4.ickemetall, VINKEL = 104.5;
const FOTO8 = path.join(__dirname, '..', 'doc', 'leveranser', 'joner-och-bindningar', 'm5-b1-foto.webp');
const M5 = {};   // lägen som kontrollerna behöver

// formel som SVG-text med nedsänkta index och upphöjd laddning (Na⁺, Mg²⁺, CaCl₂), baslinjen återställd efteråt
const SUP8 = { '⁺': '+', '⁻': '−', '²': '2', '³': '3' };
function fsvg8(s, F) {
  const seg = [];
  for (const c of s) { const typ = SUBT[c] ? 'sub' : SUP8[c] ? 'sup' : 'bas', t = SUBT[c] || SUP8[c] || c, f = seg[seg.length - 1];
    if (f && f.typ === typ) f.t += t; else seg.push({ typ, t }); }
  let niva = 0;
  return seg.map(x => { const mal = x.typ === 'sub' ? F * 0.22 : x.typ === 'sup' ? -F * 0.4 : 0, d = r2(mal - niva); niva = mal; const a = [];
    if (x.typ !== 'bas') a.push('font-size="0.7em"'); if (d) a.push(`dy="${d}"`);
    return a.length ? `<tspan ${a.join(' ')}>${x.t}</tspan>` : x.t; }).join('');
}
const ftxt8 = (x, y, s, F, extra = '') => txt(x, y, fsvg8(s, F), `font-size="${F}" ${extra}`);
// en jon: cirkel i jonens ton, laddningen i textfärg (+ och − som streck, 2+ och 2− som text)
function jon8(x, y, r, ladd, o = {}) {
  const pos = ladd.includes('+'), fyll = o.fyll || (pos ? JP : JM), tecken = o.tecken || INK, h = r2(Math.min(r * 0.46, 6.5)), b = r2(Math.max(1.7, Math.min(r * 0.17, 2.4)));
  let ut = `  <g data-jon="${ladd}"${o.tag ? ' ' + o.tag : ''}>\n` + cirkel(x, y, r, fyll, INK, 1.2, 'class="jon"');
  if (ladd === '+') ut += `  <path d="M${r2(x - h)} ${r2(y)}H${r2(x + h)}M${r2(x)} ${r2(y - h)}V${r2(y + h)}" stroke="${tecken}" stroke-width="${b}" stroke-linecap="round"/>\n`;
  else if (ladd === '−') ut += `  <path d="M${r2(x - h)} ${r2(y)}H${r2(x + h)}" stroke="${tecken}" stroke-width="${b}" stroke-linecap="round"/>\n`;
  else ut += txt(x, y + 5, ladd, `font-size="14" font-weight="bold" fill="${tecken}"`);
  return ut + '  </g>\n';
}
const fri8 = (x, y, r = 3.2, tag = '') => cirkel(x, y, r, SIGN, INK, 0.6, `data-fri="1" ${tag}`);
// böjd pil (kvadratisk kurva) med spets i slutet
function kurvpil8(p0, k, p1, farg = INK, b = 1.8, tag = '') {
  const dx = p1[0] - k[0], dy = p1[1] - k[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, s = b * 4.2, bx = p1[0] - ux * s, by = p1[1] - uy * s;
  return `  <path d="M${r2(p0[0])} ${r2(p0[1])}Q${r2(k[0])} ${r2(k[1])} ${r2(bx)} ${r2(by)}" fill="none" stroke="${farg}" stroke-width="${b}" stroke-linecap="round" ${tag}/>\n` +
    `  <polygon points="${r2(p1[0])},${r2(p1[1])} ${r2(bx - uy * s * 0.55)},${r2(by + ux * s * 0.55)} ${r2(bx + uy * s * 0.55)},${r2(by - ux * s * 0.55)}" fill="${farg}" ${tag}/>\n`;
}
const dubbelpil8 = (x1, y1, x2, y2, b = 1.5, tag = '') => { const mx = (x1 + x2) / 2, my = (y1 + y2) / 2; return pil(mx, my, x1, y1, INK, b, tag) + pil(mx, my, x2, y2, INK, b, tag); };
// skärningspunkterna mellan två cirklar
function snitt8(a, ra, b, rb) {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy), l = (ra * ra - rb * rb + d * d) / (2 * d), h = Math.sqrt(ra * ra - l * l);
  const mx = a[0] + dx * l / d, my = a[1] + dy * l / d;
  return [[mx + h * dy / d, my - h * dx / d], [mx - h * dy / d, my + h * dx / d]];
}
const pa = (c, R, g) => [c[0] + R * Math.cos(rad(g)), c[1] + R * Math.sin(rad(g))];
const par8 = (c, R, g, d = 12) => [pa(c, R, g - d), pa(c, R, g + d)];   // ett elektronpar kring vinkeln g
// en atom i en molekyl (skalmodell): kärnan, de inre skalen tunna med sina elektroner (textfärg), det yttersta skalet;
// elektronerna i det yttersta skalet ritas för sig (egna + gemensamma) av molekylen, efter alla skalen
function matom8(namn, c, R, inre, o = {}) {
  const er = o.er || 3.4;
  let ut = `  <g data-atom8="${namn}" data-cx="${r2(c[0])}" data-cy="${r2(c[1])}" data-yttre="${R[R.length - 1]}">\n` + karnskiva(c[0], c[1], o.kr || 5);
  R.forEach((r, k) => { ut += `    <circle class="bana" data-skal="${k + 1}" cx="${r2(c[0])}" cy="${r2(c[1])}" r="${r}" fill="none" stroke="${INK}" stroke-width="${k < R.length - 1 ? 1 : 2}"/>\n`; });
  inre.forEach((e, k) => { const start = e >= 7 ? -67.5 : -90; for (let i = 0; i < e; i++) { const [x, y] = pa(c, R[k], start + 360 / e * i); ut += elektron4(x, y, er, false, k + 1); } });
  return ut + '  </g>\n';
}
const yel8 = (pkt, er = 3.4, typ = 'egen') => pkt.map(([x, y]) => elektron4(x, y, er, true, 'y').replace('class="elektron"', `class="elektron" data-typ="${typ}"`)).join('');
// en vattenmolekyl som kulor (m1: syre 8,5, väte 5,5, O–H 10,5, 104,5°), v = vinkeln mellan syret och vätenas mitt
const vatten8 = (x, y, v, tag = '') => ritaGrupp(vattenGrupp(x, y, v), `data-vatten="1" data-v="${r2(v)}" ${tag}`);

// ---------- A1. Atom och jon (struktur, jämförelse) ----------
const AO5 = { R: [10, 19, 28], er: 3.8, kr: 5.5 };
const A1_5 = [{ namn: 'natriumatom', skal: [2, 8, 1], x: 55, rader: ['11 protoner', '11 elektroner', 'laddning 0'] },
  { namn: 'natriumjon', skal: [2, 8], x: 165, jon: 'Na⁺', o: { utanValens: true }, rader: ['11 protoner', '10 elektroner', 'laddning +1'] },
  { namn: 'kloratom', skal: [2, 8, 7], x: 275, o: { tom: 1 }, rader: ['17 protoner', '17 elektroner', 'laddning 0'] },
  { namn: 'kloridjon', skal: [2, 8, 8], x: 385, jon: 'Cl⁻', o: { upptagen: 1 }, rader: ['17 protoner', '18 elektroner', 'laddning −1'] }];
{
  const cy = 52, ny = cy + 28 + AO5.er + 20, HH = Math.ceil(ny + 18 + 2 * 16 + 8);
  let ut = linje(220, 8, 220, HH - 8, INK, 1, 'data-del="delare"');
  for (const a of A1_5) {
    ut += skal4(a.namn, a.x, cy, a.skal, Object.assign({}, AO5, a.o || {}));
    if (a.jon) ut += ftxt8(a.x, 15, a.jon, 17, `data-jontecken="${a.namn}"`);
    ut += txt(a.x, ny, a.namn, `font-size="14" font-weight="bold" data-under="${a.namn}"`) + flera(a.x, ny + 18, a.rader, 14, 16, `data-under="${a.namn}"`);
  }
  S8.skriv(F8('a1'), W, HH, 'Skalmodeller av natriumatom och natriumjon samt kloratom och kloridjon med antal protoner och elektroner. Natriumjonen har laddningen plus ett och kloridjonen minus ett.', ut);
}

// ---------- A2. Elektronen går från natrium till klor (förlopp, steg 1–3) ----------
// Två rader: atomerna (steg 1) med en böjd pil från natriums valenselektron till den tomma platsen i klors yttersta skal
// (steg 2), och jonerna (steg 3). Den överflyttade elektronen har kloridjonens streckade ring.
{
  const NA = 110, CL = 330, cy1 = 62, er = AO5.er;
  const l1 = cy1 + 28 + er + 14, cy2 = l1 + 15 + 10 + 32, l2 = cy2 + 28 + er + 14, HH = Math.ceil(l2 + 15 + 6);
  let ut = skal4('natriumatom', NA, cy1, [2, 8, 1], AO5) + skal4('kloratom', CL, cy1, [2, 8, 7], Object.assign({ tom: 1 }, AO5));
  const fran = [NA, cy1 - 28], till = pa([CL, cy1], 28, -67.5);
  ut += kurvpil8([fran[0] + 3, fran[1] - er - 3], [224, cy1 - 72], [till[0] - 2, till[1] - er - 4], INK, 1.8, 'data-overgang="1"');
  ut += steg6(NA, l1, 1, 'natriumatom') + txt(NA, l1 + 15, '2, 8, 1', 'font-size="14"') + txt(CL, l1, 'kloratom', 'font-size="14"') + txt(CL, l1 + 15, '2, 8, 7', 'font-size="14"');
  ut += steg6(220, cy1 + 4, 2, 'elektronen går över');
  ut += skal4('natriumjon', NA, cy2, [2, 8], Object.assign({ utanValens: true }, AO5)) + skal4('kloridjon', CL, cy2, [2, 8, 8], Object.assign({ upptagen: 1 }, AO5));
  ut += txt(NA, l2, `<tspan font-weight="bold" fill="${SIGN}">3</tspan> natriumjon ${fsvg8('Na⁺', 14)}`, 'font-size="14" data-steg="3"') + txt(NA, l2 + 15, '2, 8 som neon', 'font-size="14"');
  ut += txt(CL, l2, `kloridjon ${fsvg8('Cl⁻', 14)}`, 'font-size="14"') + txt(CL, l2 + 15, '2, 8, 8 som argon', 'font-size="14"');
  S8.skriv(F8('a2'), W, HH, 'Tre steg: en natriumatom och en kloratom, natriumatomens valenselektron går över till kloratomen, och kvar blir en natriumjon med samma elektroner som neon och en kloridjon med samma elektroner som argon.', ut);
}

// ---------- A3. Gruppen visar laddningen (struktur) ----------
// Tabellen från m4 (tabell4): huvudgrupperna i papperstonen med tydliga kanter, övergångsmetallerna i ljus grå ton utan
// text. Laddningen ovanför grupp 1, 2, 13, 16 och 17 i signaturfärg, ett exempel under tabellen; exemplen för grupper
// som står bredvid varandra (1–2, 16–17) på två rader så att de inte krockar.
const A3_5 = { x0: 5, y0: 34, P: 24, c: 22 };
const A3_LADD = [[1, '+1', 'Na⁺', 0], [2, '+2', 'Mg²⁺', 1], [13, '+3', 'Al³⁺', 0], [16, '−2', 'O²⁻', 0], [17, '−1', 'Cl⁻', 1]];
{
  const o = A3_5, bot = o.y0 + 6 * o.P + o.c, HH = bot + 46;
  o.stil = (p, g) => g >= 3 && g <= 12 ? { fill: KALK, stroke: GRA, sw: 0.8 } : { fill: VATE, stroke: INK, sw: 1 };
  let ut = tabell4(o);
  const mx = g => o.x0 + (g - 1) * o.P + o.c / 2;
  for (const [g, l, ex, rad2] of A3_LADD) {
    ut += txt(mx(g), o.y0 - 8, l, `font-size="16" font-weight="bold" fill="${SIGN}" data-laddning="${g}"`);
    ut += ftxt8(mx(g), bot + 18 + rad2 * 17, ex, 15, `data-exempel="${g}"`);
  }
  S8.skriv(F8('a3'), W, HH, 'Periodiska systemet med jonladdningarna plus ett i grupp 1, plus två i grupp 2, plus tre i grupp 13, minus två i grupp 16 och minus ett i grupp 17, med natriumjon, magnesiumjon, aluminiumjon, oxidjon och kloridjon som exempel.', ut);
}

// ---------- A4. Atomens och jonens storlek (Fördjupning, struktur) ----------
// Fyra cirklar i samma skala (radierna i pm: Na 186, Na⁺ 102, Cl 99, Cl⁻ 181; 44 px för 186 pm), atomerna bara som kontur,
// jonerna i jontonerna med laddningen. Inga siffror.
const A4_5 = [{ namn: 'natriumatom', pm: 186, x: 56 }, { namn: 'natriumjon', pm: 102, x: 168, ladd: '+' }, { namn: 'kloratom', pm: 99, x: 270 }, { namn: 'kloridjon', pm: 181, x: 376, ladd: '−' }];
{
  const k = 44 / 186, cy = 54, ny = cy + 44 + 24, HH = ny + 10;
  let ut = linje(220, 8, 220, HH - 8, INK, 1, 'data-del="delare"');
  for (const a of A4_5) {
    const r = r2(a.pm * k);
    ut += a.ladd ? jon8(a.x, cy, r, a.ladd, { tag: `data-storlek="${a.namn}" data-r="${r}"` }) : cirkel(a.x, cy, r, 'none', INK, 2, `data-storlek="${a.namn}" data-r="${r}"`);
    ut += txt(a.x, ny, a.namn, `font-size="14" font-weight="bold" data-under="${a.namn}"`);
  }
  S8.skriv(F8('a4'), W, HH, 'Natriumatom, natriumjon, kloratom och kloridjon i samma skala. Natriumjonen är mycket mindre än atomen och kloridjonen större än atomen.', ut);
}

// ---------- B1. Jonkristallen i natriumklorid (struktur, SVG + foto) ----------
// Vänster: 3 × 3 × 3 joner i sned parallellprojektion, natriumjon där summan av lägena är udda (mitten (1,1,1) är en
// natriumjon), kloridjon där den är jämn. Kulor och pinnar, så att mittjonen syns; dess sex närmaste kloridjoner och
// pinnarna till dem i signaturfärg. Höger: Joachims AI-foto (nycklat med nyckla-gron.js efter en avgröning av motivet,
// nerskalat till 600 px) inbäddat i SVG:n, eftersom en SVG i <img> inte läser andra filer.
{
  const S = 50, dx = 24, dy = 18, ox = 30, oy = 190, rNa = 7.5, rCl = 12.5, HH = 246;
  const P = (i, j, k) => [ox + i * S + k * dx, oy - j * S - k * dy];
  const lagen = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) for (let k = 0; k < 3; k++) lagen.push([i, j, k]);
  const na = ([i, j, k]) => (i + j + k) % 2 === 1, mitt = l => l.join() === '1,1,1', granne = l => Math.abs(l[0] - 1) + Math.abs(l[1] - 1) + Math.abs(l[2] - 1) === 1;
  let ut = '  <g data-del="kristall">\n';
  for (const a of lagen) for (const b of lagen) { const d = b.map((v, n) => v - a[n]); if (d.filter(v => v).length === 1 && d.some(v => v === 1)) {
    const [x1, y1] = P(...a), [x2, y2] = P(...b), sign = (mitt(a) && granne(b)) || (mitt(b) && granne(a));
    ut += linje(x1, y1, x2, y2, sign ? SIGN : INK, sign ? 2.4 : 1, sign ? 'data-pinne="mitt"' : 'data-pinne="1"'); } }
  // bakifrån och fram: k = 2 längst bak
  for (const l of lagen.slice().sort((a, b) => b[2] - a[2] || a[1] - b[1])) {
    const [x, y] = P(...l);
    ut += jon8(x, y, na(l) ? rNa : rCl, na(l) ? '+' : '−', granne(l) ? { fyll: SIGN, tecken: '#ffffff', tag: 'data-granne="1"' } : { tag: mitt(l) ? 'data-mitt="1"' : '' });
  }
  ut += '  </g>\n' + txt(110, 236, 'jonerna i kristallen', 'font-size="15" data-etikett="kristall"');
  const foto = require('fs').readFileSync(FOTO8).toString('base64'), FW = 196, FH = Math.round(FW * 648 / 600);
  ut += `  <image x="230" y="4" width="${FW}" height="${FH}" href="data:image/webp;base64,${foto}" data-foto="saltkorn"/>\n`;
  ut += txt(328, 236, 'saltkorn i förstoring', 'font-size="15" data-etikett="foto"');
  M5.b1 = { na: lagen.filter(na).length, cl: lagen.filter(l => !na(l)).length };
  S8.skriv(F8('b1'), W, HH, 'Till vänster en modell av natriumklorid där natriumjoner och kloridjoner sitter om vartannat i en kub och en natriumjon har sex kloridjoner runt sig. Till höger förstorade saltkorn formade som kuber.', ut);
}

// ---------- B2. Laddningarna tar ut varandra (struktur) ----------
// Jonerna i skala (Ca²⁺ 100 pm, Cl⁻ 181, Na⁺ 102, O²⁻ 140), summan och formeln under varje grupp.
const B2_5 = [{ cx: 110, joner: [['−', 26], ['2+', 15], ['−', 26]], summa: '+2 −1 −1 = 0', formel: 'CaCl₂', namn: ['Cl⁻', 'Ca²⁺', 'Cl⁻'] },
  { cx: 330, joner: [['+', 15], ['2−', 21], ['+', 15]], summa: '+1 +1 −2 = 0', formel: 'Na₂O', namn: ['Na⁺', 'O²⁻', 'Na⁺'] }];
{
  const cy = 40, HH = 142;
  let ut = linje(220, 8, 220, HH - 8, INK, 1, 'data-del="delare"');
  for (const g of B2_5) {
    const [a, b, c] = g.joner, xs = [g.cx - b[1] - a[1] - 1, g.cx, g.cx + b[1] + c[1] + 1];
    ut += `  <g data-grupp="${g.formel}">\n` + g.joner.map(([l, r], n) => jon8(xs[n], cy, r, l)).join('') + '  </g>\n';
    ut += g.namn.map((t, n) => ftxt8(xs[n], cy + 46, t, 14, 'data-jonnamn="1"')).join('');
    ut += txt(g.cx, cy + 72, g.summa, `font-size="16" data-summa="${g.formel}"`) + ftxt8(g.cx, cy + 92, g.formel, 17, `font-weight="bold" data-formel="${g.formel}"`);
  }
  S8.skriv(F8('b2'), W, HH, 'En kalciumjon med laddningen plus två och två kloridjoner med minus ett ger kalciumklorid. Två natriumjoner med plus ett och en oxidjon med minus två ger natriumoxid. Summan blir noll.', ut);
}

// ---------- B3 och D3. Lager som förskjuts (förlopp, steg 1–4, samma uppställning och storlek) ----------
// Fyra rutor 2 × 2, var och en med stegets text överst (två rader) och tre lager med fem joner. Steg 2: ett slag (bred pil)
// mot det översta lagret, som har flyttats ett halvt steg; steg 3: lagret har flyttats ett helt steg. Saltet: lika laddningar
// hamnar över varandra (korta dubbelpilar), steg 4 kristallen spricker (det översta lagret lossnar längs en spricka).
// Metallen: de fria elektronerna (prickar) följer med (korta pilar i steg 3), steg 4 metallen håller ihop.
const LAG8 = { PW: 220, PH: 122, D: 28, RY: 28, X0: 54, Y0: 55 };
function lagerfigur(id, typ, texter, titel) {
  const { PW, PH, D, RY, X0, Y0 } = LAG8, HH = 2 * PH;
  const rnd = slump(typ === 'salt' ? 5 : 8);
  let ut = linje(PW, 6, PW, HH - 6, INK, 0.8, 'data-del="delare"') + linje(6, PH, W - 6, PH, INK, 0.8, 'data-del="delare"');
  texter.forEach((rader, s) => {
    const px = (s % 2) * PW, py = Math.floor(s / 2) * PH, forsk = [0, D / 2, D, D][s], spricka = typ === 'salt' ? [0, 0, 4, 12][s] : 0;
    ut += `  <g data-steg-ruta="${s + 1}">\n` + steg6(px + 8, py + 18, s + 1, rader[0], 'start') + (rader[1] ? txt(px + 22, py + 34, rader[1], 'font-size="14" text-anchor="start"') : '');
    const jx = (r, c) => px + X0 + c * D + (r === 0 ? forsk : 0), jy = r => py + Y0 + r * RY - (r === 0 ? spricka : 0);
    // metallen: fria elektroner mellan jonerna (i luckorna mellan två lager), före jonerna
    if (typ === 'metall') for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) {
      const forsk2 = r === 0 ? forsk / 2 : 0, x = px + X0 + c * D + D / 2 + forsk2 + (rnd() - 0.5) * 6, y = py + Y0 + r * RY + RY / 2 + (rnd() - 0.5) * 4;
      if ((r + c) % 2 === 0 || c === 3) { ut += fri8(x, y); if (s === 2 && r === 0) ut += pil(x + 4, y, x + 13, y, INK, 1.1, 'data-foljer="1"'); }
    }
    if (typ === 'salt' && s === 3) {   // sprickan: en sicksack i gapet under det översta lagret
      const y = py + Y0 + RY / 2 - spricka / 2 + 1; let d = `M${r2(px + X0 - 16)} ${r2(y)}`;
      for (let n = 1; n <= 12; n++) d += `L${r2(px + X0 - 16 + n * 13.5)} ${r2(y + (n % 2 ? -3 : 3))}`;
      ut += `  <path d="${d}" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round" data-spricka="1"/>\n`;
    }
    for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) {
      if (typ === 'salt') { const plus = (r + c) % 2 === 0; ut += jon8(jx(r, c), jy(r), plus ? 8 : 11, plus ? '+' : '−', { tag: `data-lager="${r}"` }); }
      else ut += jon8(jx(r, c), jy(r), 10, '+', { tag: `data-lager="${r}"` });
    }
    if (s === 1) ut += blockPil(px + 8, jy(0), px + X0 - 16, jy(0), 7, 'data-slag="1"');
    // plusjonerna i översta lagret (kolumn 0 och 2) står nu över plusjoner: en kort dubbelpil i glappet
    if (typ === 'salt' && s === 2) for (const c of [0, 2]) ut += dubbelpil8(jx(0, c), jy(0) + 9.5, jx(0, c), jy(1) - 9.5, 1.3, 'data-stoter="1"');
    ut += '  </g>\n';
  });
  S8.skriv(F8(id), W, HH, titel, ut);
}
lagerfigur('b3', 'salt', [['lager av joner'], ['ett slag förskjuter', 'ett lager'], ['lika laddningar bredvid', 'varandra stöter bort varandra'], ['kristallen spricker']],
  'Fyra steg: lager av omväxlande positiva och negativa joner, ett lager förskjuts, joner med samma laddning hamnar bredvid varandra och stöter bort varandra, och kristallen spricker.');
lagerfigur('d3', 'metall', [['lager av metalljoner', 'med fria elektroner'], ['ett slag får ett lager', 'att glida'], ['elektronerna flyttar med'], ['metallen håller ihop']],
  'Fyra steg: lager av positiva metalljoner med fria elektroner emellan, ett lager glider åt sidan, elektronerna fördelar sig mellan jonerna igen, och metallen håller ihop.');

// ---------- B4. Fast salt och saltlösning (struktur, jämförelse) ----------
// Två bägare, var och en med två elektroder och en krets med batteri och lampa överst (batteriet som i m3-b1: knappen är
// pluspolen, så den vänstra elektroden är negativ och den högra positiv). Vänster: fast salt mellan elektroderna, lampan
// släckt. Höger: saltlösning (vätskans ton), positiva joner med kort pil mot den negativa elektroden och negativa mot den
// positiva, lampan tänd (gula strålar, KOMPONENTER 9.4). Inga vattenmolekyler.
{
  const HH = 226;
  let ut = linje(220, 8, 220, HH - 8, INK, 1, 'data-del="delare"');
  for (const [cx, los] of [[110, false], [330, true]]) {
    const bx1 = cx - 62, bx2 = cx + 62, by1 = 96, by2 = 196, ex = 40, top = 36, etop = 66, ebot = 186;
    ut += `  <g data-bagare="${los ? 'losning' : 'fast'}" data-lampa="${los ? 'tand' : 'slackt'}">\n`;
    if (los) ut += `  <path d="M${bx1 + 1} 118V${by2 - 8}Q${bx1 + 1} ${by2 - 1} ${bx1 + 8} ${by2 - 1}H${bx2 - 8}Q${bx2 - 1} ${by2 - 1} ${bx2 - 1} ${by2 - 8}V118Z" fill="${VATSKA}" data-del="losning"/>\n`;
    ut += `  <path d="M${bx1} ${by1}V${by2 - 8}Q${bx1} ${by2} ${bx1 + 8} ${by2}H${bx2 - 8}Q${bx2} ${by2} ${bx2} ${by2 - 8}V${by1}" fill="none" stroke="${INK}" stroke-width="2" data-del="bagare"/>\n`;
    // ledningen: vänster elektrod upp, batteriet, lampan, ner till höger elektrod
    ut += `  <path d="M${cx - ex} ${etop}V${top}H${cx - 26}M${cx + 4} ${top}H${cx + 12}M${cx + 24} ${top}H${cx + ex}V${etop}" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round" data-del="ledning"/>\n`;
    ut += rekt(cx - 26, top - 7, 26, 14, GRA, `rx="2" stroke="${INK}" stroke-width="1.4" data-del="batteri"`) + rekt(cx, top - 3.5, 4, 7, GRA, `stroke="${INK}" stroke-width="1.2" data-del="batteri"`);
    ut += rekt(cx + 12, top - 6, 12, 12, GRA, `stroke="${INK}" stroke-width="1.2" data-del="sockel"`) + cirkel(cx + 18, top - 17, 9, los ? GUL : VATE, INK, 1.5, 'data-del="lampa"');
    if (los) [-150, -115, -65, -30].forEach(g => { ut += rak(cx + 18 + 13 * Math.cos(rad(g)), top - 17 + 13 * Math.sin(rad(g)), cx + 18 + 22 * Math.cos(rad(g)), top - 17 + 22 * Math.sin(rad(g)), 'data-strale="1"'); });
    for (const s of [-1, 1]) ut += rekt(cx + s * ex - 4, etop, 8, ebot - etop, GRA, `stroke="${INK}" stroke-width="1.2" data-elektrod="${s < 0 ? 'negativ' : 'positiv'}"`);
    ut += txt(cx - ex - 12, 90, '−', 'font-size="20" font-weight="bold" data-pol="negativ"') + txt(cx + ex + 12, 90, '+', 'font-size="20" font-weight="bold" data-pol="positiv"');
    if (!los) { for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) { const plus = (r + c) % 2 === 0; ut += jon8(cx - 22 + c * 22, by2 - 13 - r * 21, plus ? 7.5 : 10, plus ? '+' : '−', { tag: 'data-fast="1"' }); } }
    else {
      for (const [x, y, l] of [[cx + 12, 127, '+'], [cx - 20, 147, '−'], [cx + 16, 166, '+'], [cx - 16, 184, '−']]) {
        const r = l === '+' ? 7.5 : 10, rikt = l === '+' ? -1 : 1;
        ut += jon8(x, y, r, l, { tag: 'data-rorlig="1"' }) + pil(x + rikt * (r + 2), y, x + rikt * (r + 13), y, INK, 1.3, `data-mot="${l === '+' ? 'negativ' : 'positiv'}"`);
      }
    }
    ut += '  </g>\n' + txt(cx, 218, los ? 'saltlösning' : 'fast salt', `font-size="15" font-weight="bold" data-under="${los ? 'losning' : 'fast'}"`);
  }
  S8.skriv(F8('b4'), W, HH, 'Två kretsar. I den ena sitter jonerna fast i ett fast salt och lampan lyser inte. I den andra rör sig jonerna i en saltlösning mot elektroderna och lampan lyser.', ut);
}

// ---------- B5. Koksalt löses i vatten (förlopp, steg 1–3) ----------
// Tre rutor bredvid varandra med kristallens yta nederst (två lager). Vattenmolekylerna som i m1 (vinklade, 104,5°):
// syresidan mot natriumjonerna, en vätesida mot kloridjonerna. Den natriumjon som dras loss är den tredje i översta lagret.
{
  const PW = 147, HH = 204, yk = [152, 178], D = 28, rP = 9, rM = 13;
  let ut = linje(PW, 6, PW, HH - 6, INK, 0.8, 'data-del="delare"') + linje(2 * PW, 6, 2 * PW, HH - 6, INK, 0.8, 'data-del="delare"');
  const TEXT = [['vattenmolekyler', 'vid kristallen'], ['en jon dras loss'], ['jonen omges av', 'vattenmolekyler']];
  // syret mot jonen: molekylens syre på avståndet d från jonens mitt i riktningen g, vätena bort från jonen
  const motPlus = (jx, jy, g, d) => vatten8(jx + d * Math.cos(rad(g)), jy + d * Math.sin(rad(g)), g, 'data-mot="plus"');
  // ett väte mot jonen: vätet på avståndet d i riktningen g, syret bakom det
  const motMinus = (jx, jy, g, d) => { const hx = jx + d * Math.cos(rad(g)), hy = jy + d * Math.sin(rad(g)), v = g + 180 + 52.25;
    return vatten8(hx + 10.5 * Math.cos(rad(g)), hy + 10.5 * Math.sin(rad(g)), v, 'data-mot="minus"'); };
  for (let s = 0; s < 3; s++) {
    const px = s * PW, x0 = px + PW / 2 - 1.5 * D, loss = 2;   // kolumn 2 i översta lagret är natriumjonen som dras loss
    ut += `  <g data-steg-ruta="${s + 1}">\n` + steg6(px + 8, 18, s + 1, TEXT[s][0], 'start') + (TEXT[s][1] ? txt(px + 22, 34, TEXT[s][1], 'font-size="14" text-anchor="start"') : '');
    for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) {
      if (s > 0 && r === 0 && c === loss) continue;
      const plus = (r + c) % 2 === 0; ut += jon8(x0 + c * D, yk[r], plus ? rP : rM, plus ? '+' : '−', { tag: 'data-kristall="1"' });
    }
    if (s === 0) { ut += motPlus(x0, yk[0], -90, rP + 11.5) + motMinus(x0 + D, yk[0], -90, rM + 7.5) + motPlus(x0 + 2 * D, yk[0], -90, rP + 11.5) + motMinus(x0 + 3 * D, yk[0], -90, rM + 7.5);
      ut += vatten8(px + 40, 66, 30) + vatten8(px + 104, 74, 160); }
    if (s === 1) { const jx = x0 + 2 * D + 4, jy = yk[0] - 40;
      ut += jon8(jx, jy, rP, '+', { tag: 'data-loss="1"' }) + motPlus(jx, jy, -150, rP + 11.5) + motPlus(jx, jy, -30, rP + 11.5) + motPlus(jx, jy, 90 + 60, rP + 11.5);
      ut += motMinus(x0 + D, yk[0], -100, rM + 7.5) + vatten8(px + 34, 70, 20); }
    if (s === 2) { const jx = px + PW / 2, jy = 84;
      ut += jon8(jx, jy, rP, '+', { tag: 'data-loss="1"' });
      for (const g of [-90, -30, 30, 90, 150, 210]) ut += motPlus(jx, jy, g, rP + 11.5); }
    ut += '  </g>\n';
  }
  S8.skriv(F8('b5'), W, HH, 'Tre steg: vinklade vattenmolekyler vid saltkristallen med syresidan mot natriumjonerna och vätesidan mot kloridjonerna, en jon dras loss, och jonen omges av vattenmolekyler.', ut);
}

// ---------- B6. Två kristallmönster (Fördjupning, struktur) ----------
// Kulor och pinnar i sned parallellprojektion. Natriumklorid: en natriumjon med sex kloridjoner (±x, ±y, ±z);
// cesiumklorid: en cesiumjon i mitten av en kub med åtta kloridjoner i hörnen (Cs⁺ 167 pm, nästan som Cl⁻ 181 pm).
{
  const dx = 24, dy = 18, HH = 206, cy = 92;
  let ut = linje(220, 8, 220, HH - 8, INK, 1, 'data-del="delare"');
  // natriumklorid
  { const cx = 110, S = 52, G = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]], P = ([i, j, k]) => [cx + i * S + k * dx, cy - j * S - k * dy];
    const ordn = G.slice().sort((a, b) => b[2] - a[2]);
    ut += '  <g data-monster="natriumklorid">\n';
    for (const g of G) { const [x, y] = P(g); ut += linje(cx, cy, x, y, INK, 1.4, 'data-pinne="1"'); }
    for (const g of ordn.filter(g => g[2] >= 0)) ut += jon8(...P(g), 15, '−', { tag: 'data-granne="1"' });
    ut += jon8(cx, cy, 8.5, '+', { tag: 'data-mitt="natrium"' });
    for (const g of ordn.filter(g => g[2] < 0)) ut += jon8(...P(g), 15, '−', { tag: 'data-granne="1"' });
    ut += '  </g>\n'; }
  // cesiumklorid
  { const cx = 330, S = 66, P = (i, j, k) => [cx + (i - 0.5) * S + (k - 0.5) * dx, cy - (j - 0.5) * S - (k - 0.5) * dy], H = [];
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) for (let k = 0; k < 2; k++) H.push([i, j, k]);
    ut += '  <g data-monster="cesiumklorid">\n';
    for (const a of H) for (const b of H) { const d = b.map((v, n) => v - a[n]); if (d.filter(v => v).length === 1 && d.some(v => v === 1)) ut += linje(...P(...a), ...P(...b), GRA, 1, 'data-kant="1"'); }
    for (const h of H) ut += linje(cx, cy, ...P(...h), INK, 1.4, 'data-pinne="1"');
    for (const h of H.filter(h => h[2] === 1)) ut += jon8(...P(...h), 15, '−', { tag: 'data-granne="1"' });
    ut += jon8(cx, cy, 14, '+', { tag: 'data-mitt="cesium"' });
    for (const h of H.filter(h => h[2] === 0)) ut += jon8(...P(...h), 15, '−', { tag: 'data-granne="1"' });
    ut += '  </g>\n'; }
  ut += txt(110, 178, 'natriumklorid', 'font-size="15" font-weight="bold"') + txt(110, 196, '6 grannar', 'font-size="15" data-grannar="6"');
  ut += txt(330, 178, 'cesiumklorid', 'font-size="15" font-weight="bold"') + txt(330, 196, '8 grannar', 'font-size="15" data-grannar="8"');
  S8.skriv(F8('b6'), W, HH, 'Kristallmönstret i natriumklorid med sex grannar och i cesiumklorid med åtta grannar runt varje jon.', ut);
}

// ---------- C1. Vätgas och klorgas bildas (förlopp, steg 1–3, två kolumner) ----------
// Ordern ställer väte och klor i var sin rad; här står de i var sin kolumn (väte till vänster, klor till höger) och stegen
// uppifrån och ned, så att klorets tre skal får plats i bokens bredd. Väte: ett skal (18); klor: skalen 8, 17 och 34.
// Det yttersta skalets elektroner är större (ey) än de inre (er), så att klors 6 egna + 2 gemensamma går att räkna i
// bokens bredd (Joachim 2026-12-16); paren står ±13° kring sin vinkel.
const C1_5 = { HX: 104, CX: 318, RH: [18], RCl: [8, 17, 34] };
{
  const { HX, CX, RH, RCl } = C1_5, er = 3.2, ey = 5.2, d = 13, y1 = 80, y2 = 177, HH = 250;
  let ut = txt(HX, 15, 'väte', 'font-size="15" font-weight="bold"') + txt(CX, 15, 'klor', 'font-size="15" font-weight="bold"');
  ut += steg6(8, 34, 1, 'två atomer', 'start');
  // steg 1: fria atomer, valenselektronerna i det yttersta skalet (väte 1, klor 7 som tre par och en ensam mot grannen)
  const H1 = [[HX - 33, y1], [HX + 33, y1]], R = RCl[2], o8 = { er };
  ut += `  <g data-steg-del="1" data-molekyl="väte">\n` + H1.map((c, n) => matom8('väte', c, RH, [], o8) + yel8([pa(c, RH[0], n ? 180 : 0)], ey)).join('') + '  </g>\n';
  const C1a = [[CX - 46, y1], [CX + 46, y1]];
  ut += `  <g data-steg-del="1" data-molekyl="klor">\n` + C1a.map((c, n) => { const m = n ? 180 : 0;
    return matom8('klor', c, RCl, [2, 8], o8) + yel8([...par8(c, R, m + 90, d), ...par8(c, R, m + 180, d), ...par8(c, R, m + 270, d), pa(c, R, m)], ey); }).join('') + '  </g>\n';
  ut += steg6(8, 132, 2, 'skalen går in i varandra, ett gemensamt elektronpar', 'start');
  // steg 2: molekylerna, det gemensamma paret där skalen skär varandra
  const H2 = [[HX - 12.5, y2], [HX + 12.5, y2]], Cl2 = [[CX - 28, y2], [CX + 28, y2]];
  ut += `  <g data-steg-del="2" data-molekyl="väte">\n` + H2.map(c => matom8('väte', c, RH, [], o8)).join('') + yel8(snitt8(H2[0], RH[0], H2[1], RH[0]), ey, 'gemensam') + '  </g>\n';
  ut += `  <g data-steg-del="2" data-molekyl="klor">\n` + Cl2.map(c => matom8('klor', c, RCl, [2, 8], o8)).join('') +
    Cl2.map((c, n) => { const m = n ? 180 : 0; return yel8([...par8(c, R, m + 90, d), ...par8(c, R, m + 180, d), ...par8(c, R, m + 270, d)], ey); }).join('') + yel8(snitt8(Cl2[0], R, Cl2[1], R), ey, 'gemensam') + '  </g>\n';
  ut += txt(HX, 229, `<tspan font-weight="bold" fill="${SIGN}">3</tspan> fullt yttersta skal: 2`, 'font-size="14" data-steg="3"') + txt(HX, 247, 'H–H', 'font-size="17" font-weight="bold" data-strukturformel="H–H"');
  ut += txt(CX, 229, '6 egna + 2 gemensamma = 8', 'font-size="14"') + txt(CX, 247, 'Cl–Cl', 'font-size="17" font-weight="bold" data-strukturformel="Cl–Cl"');
  M5.c1 = { H2, Cl2 };
  S8.skriv(F8('c1'), W, HH, 'Två väteatomer och två kloratomer bildar molekyler genom att dela på ett elektronpar. I molekylerna har varje väteatom två elektroner och varje kloratom åtta i yttersta skalet. Strukturformlerna H–H och Cl–Cl står bredvid.', ut);
}

// ---------- C2 och C4. Vattenmolekylen i skalmodell (vinklad, 104,5°) ----------
// Syret: skalen 12 och 26, vätena: skalet 16, på avståndet 34 från syret. De gemensamma paren där syrets och vätets skal
// skär varandra; syrets fyra egna elektroner som två par uppåt. forsk: de gemensamma paren flyttade mot syret (C4, polär).
function vattenskal(cx, cy, o = {}) {
  const k = o.k || 1, d = 34 * k, RO = [12 * k, 26 * k].map(r2), RH = r2(16 * k), er = r2(3.4 * Math.sqrt(k)), O = [cx, cy], H = [90 + VINKEL / 2, 90 - VINKEL / 2].map(g => pa(O, d, g));
  let ut = `  <g data-vattenskal="1" data-vinkel="${VINKEL}">\n` + matom8('syre', O, RO, [2], { er }) + H.map(c => matom8('väte', c, [RH], [], { er })).join('');
  ut += yel8([...par8(O, RO[1], -90 - 42, 11), ...par8(O, RO[1], -90 + 42, 11)], er);
  for (const c of H) { const p = snitt8(O, RO[1], c, RH), f = o.forsk || 0, ux = (O[0] - c[0]) / d, uy = (O[1] - c[1]) / d;
    ut += yel8(p.map(([x, y]) => [x + ux * f, y + uy * f]), er, 'gemensam'); }
  return { ut: ut + '  </g>\n', O, H };
}
{
  const HH = 184, v = vattenskal(150, 68, { k: 1.15 });
  let ut = v.ut + txt(150, 24, 'syre', 'font-size="14"') + v.H.map(c => txt(c[0] + (c[0] < 150 ? -16 : 16), c[1] + 42, 'väte', 'font-size="14"')).join('');
  ut += txt(150, 156, 'syre: 4 egna + 4 gemensamma = 8', 'font-size="14"') + txt(150, 174, 'väte: 2', 'font-size="14"');
  ut += txt(350, 76, 'H–O–H', 'font-size="22" font-weight="bold" data-strukturformel="H–O–H"');
  M5.c2 = v;
  S8.skriv(F8('c2'), W, HH, 'Vinklad skalmodell av en vattenmolekyl där syreatomen har åtta elektroner i yttersta skalet, varav två gemensamma elektronpar med var sin väteatom. Strukturformeln H–O–H står bredvid.', ut);
}

// ---------- C3. Syrgasmolekylen (struktur) ----------
// Två syreatomer (skalen 12 och 26) på avståndet 36; två gemensamma par (fyra elektroner) i överlappet, två par uppifrån
// och ned; varje atom har två egna par bort från grannen.
{
  const cx = 150, cy = 50, HH = 118, A = [[cx - 18, cy], [cx + 18, cy]];
  let ut = '  <g data-molekyl="syrgas">\n' + A.map(c => matom8('syre', c, [12, 26], [2])).join('');
  ut += A.map((c, n) => { const m = n ? 0 : 180; return yel8([...par8(c, 26, m - 58, 11), ...par8(c, 26, m + 58, 11)]); }).join('');
  ut += yel8([[cx - 4.2, cy - 8], [cx + 4.2, cy - 8], [cx - 4.2, cy + 8], [cx + 4.2, cy + 8]], 3.4, 'gemensam') + '  </g>\n';
  ut += txt(cx, 104, '4 egna + 4 gemensamma = 8', 'font-size="14"') + txt(350, 58, 'O=O', 'font-size="22" font-weight="bold" data-strukturformel="O=O"');
  M5.c3 = A;
  S8.skriv(F8('c3'), W, HH, 'Skalmodell av en syrgasmolekyl där atomerna delar på två elektronpar och båda har åtta elektroner i yttersta skalet. Strukturformeln O=O står bredvid.', ut);
}

// ---------- C4. Polär och opolär molekyl (struktur, jämförelse) ----------
{
  const HH = 176, v = vattenskal(110, 68, { forsk: 5 });
  let ut = linje(220, 8, 220, HH - 8, INK, 1, 'data-del="delare"') + v.ut;
  ut += txt(110, 22, 'svagt negativ sida', 'font-size="14" data-sida="negativ"') + txt(110, 132, 'svagt positiv sida', 'font-size="14" data-sida="positiv"');
  const H = [[319, 68], [341, 68]];
  ut += '  <g data-molekyl="vätgas">\n' + H.map(c => matom8('väte', c, [16], [])).join('') + yel8(snitt8(H[0], 16, H[1], 16), 3.4, 'gemensam') + '  </g>\n';
  ut += txt(330, 132, 'jämnt fördelat', 'font-size="14"');
  ut += txt(110, 160, 'polär', 'font-size="16" font-weight="bold"') + txt(330, 160, 'opolär', 'font-size="16" font-weight="bold"');
  M5.c4 = v;
  S8.skriv(F8('c4'), W, HH, 'En vinklad vattenmolekyl med svagt negativ sida vid syret och svagt positiv sida vid vätena, bredvid en vätgasmolekyl med jämnt fördelade elektroner. Vatten är polärt och vätgas opolär.', ut);
}

// ---------- C5. Prickformeln för vatten (Fördjupning, struktur) ----------
// Vänster: H, O och H med de bindande paren mellan bokstäverna och de fria paren ovanför och under syret (prickar i
// signaturfärg). Höger: molekylen som kulor och pinnar (syre r 14, väte r 9, pinnarna 40), vinkelbågen och δ−, δ+.
{
  const HH = 164, y = 86, pr = (x, yy) => cirkel(x, yy, 3, SIGN, INK, 0.6, 'data-prick="1"');
  let ut = linje(212, 8, 212, HH - 8, INK, 1, 'data-del="delare"');
  ut += txt(40, y + 9, 'H', 'font-size="26" font-weight="bold"') + txt(106, y + 9, 'O', 'font-size="26" font-weight="bold"') + txt(172, y + 9, 'H', 'font-size="26" font-weight="bold"');
  ut += `  <g data-par="bindande">\n` + pr(73, y - 5) + pr(73, y + 5) + pr(139, y - 5) + pr(139, y + 5) + '  </g>\n';
  ut += `  <g data-par="fritt">\n` + pr(101, y - 22) + pr(111, y - 22) + pr(101, y + 22) + pr(111, y + 22) + '  </g>\n';
  ut += linje(106, y - 28, 106, 36, INK, 0.9, 'data-ledare="1"') + txt(106, 30, 'fritt elektronpar', 'font-size="14"');
  ut += linje(106, y + 28, 106, 128, INK, 0.9, 'data-ledare="1"') + txt(106, 146, 'fritt elektronpar', 'font-size="14"');
  const O = [326, 60], H = [90 + VINKEL / 2, 90 - VINKEL / 2].map(g => pa(O, 44, g));
  ut += `  <g data-kulmodell="1" data-vinkel="${VINKEL}">\n` + H.map(h => linje(O[0], O[1], h[0], h[1], GRA, 4)).join('');
  ut += cirkel(O[0], O[1], 14, SYRE, INK, 1.2, 'data-atom="O"') + H.map(h => cirkel(h[0], h[1], 9, VATE, INK, 1.2, 'data-atom="H"')).join('');
  const b0 = pa(O, 22, 90 + VINKEL / 2), b1 = pa(O, 22, 90 - VINKEL / 2);
  ut += `  <path d="M${r2(b0[0])} ${r2(b0[1])}A22 22 0 0 0 ${r2(b1[0])} ${r2(b1[1])}" fill="none" stroke="${INK}" stroke-width="1.2" data-vinkelbage="1"/>\n  </g>\n`;
  ut += txt(O[0], O[1] + 46, 'ca 105°', 'font-size="14"');
  ut += txt(O[0], O[1] - 22, 'δ−', 'font-size="16"') + H.map(h => txt(h[0] + (h[0] < O[0] ? -16 : 16), h[1] + 22, 'δ+', 'font-size="16"')).join('');
  S8.skriv(F8('c5'), W, HH, 'Prickformeln för vatten med två bindande och två fria elektronpar runt syreatomen, och den vinklade molekylen med en vinkel på ungefär 105 grader.', ut);
}

// ---------- D1. Metallbindning i koppar (struktur) ----------
// 7 × 4 positiva metalljoner i ett regelbundet mönster, fria elektroner (prickar) i luckorna mellan dem, ungefär en per jon.
{
  const D = 38, x0 = 26, y0 = 26, r = 12, HH = 168, rnd = slump(51);
  let ut = '', fria = [];
  for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) for (const [ax, ay] of [[0.5, 0.5], [0.5, 0], [0, 0.5]]) {
    if (rnd() < 0.42) fria.push([x0 + (i + ax) * D + (rnd() - 0.5) * 6, y0 + (j + ay) * D + (rnd() - 0.5) * 5 + (ay === 0 ? 0 : 0)]);
  }
  fria = fria.filter(([x, y]) => { for (let i = 0; i < 7; i++) for (let j = 0; j < 4; j++) if (Math.hypot(x - x0 - i * D, y - y0 - j * D) < r + 5) return false; return true; });
  for (let i = 0; i < 7; i++) for (let j = 0; j < 4; j++) ut += jon8(x0 + i * D, y0 + j * D, r, '+', { tag: 'data-metalljon="1"' });
  ut += fria.map(([x, y]) => fri8(x, y)).join('');
  const [ex, ey] = fria.filter(([x, y]) => [0, 1, 2, 3].every(j => Math.abs(y - y0 - j * D) > 14)).sort((a, b) => b[0] - a[0])[0];
  ut += linje(x0 + 6 * D + r + 3, y0, 300, y0, INK, 0.9, 'data-ledare="jon"') + txt(306, y0 + 5, 'positiv metalljon', 'font-size="15" text-anchor="start"');
  ut += linje(ex + 5, ey, 300, ey, INK, 0.9, 'data-ledare="elektron"') + txt(306, ey + 5, 'fri elektron', 'font-size="15" text-anchor="start"');
  M5.d1 = { joner: 28, fria: fria.length };
  S8.skriv(F8('d1'), W, HH, 'Positiva metalljoner i ett regelbundet mönster med fria elektroner utspridda mellan dem.', ut);
}

// ---------- D2. Fria elektroner i en metalltråd (struktur, jämförelse) ----------
// Två utsnitt av samma tråd (rundade rutor) med 5 × 3 metalljoner och fria elektroner med korta pilar: åt olika håll
// utan strömkälla, åt samma håll (åt höger) med strömkälla. Jonerna utan pilar.
{
  const HH = 150, D = 34, r = 10, rnd = slump(23);
  let ut = linje(220, 8, 220, HH - 8, INK, 1, 'data-del="delare"');
  const FRIA = [[0.5, 0.5], [1.5, 1.5], [2.5, 0.5], [3.5, 1.5], [1.5, 0.5], [3.5, 0.5], [0.5, 1.5], [2.5, 1.5], [-0.5, 1.5], [4.5, 0.5]], OLIKA = [0, 90, 180, 270, 180, 90, 0, 270, 90, 180];
  for (const [cx, ord] of [[110, false], [330, true]]) {
    const x0 = cx - 2 * D, y0 = 54;
    ut += `  <g data-trad="${ord ? 'stromkalla' : 'utan'}">\n` + rekt(cx - 100, 28, 200, 100, 'none', `rx="10" stroke="${INK}" stroke-width="1.6" data-del="trad"`);
    for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) ut += jon8(x0 + i * D, y0 + j * D, r, '+', { tag: 'data-metalljon="1"' });
    FRIA.forEach(([a, b], n) => { const x = x0 + a * D, y = y0 + b * D, g = ord ? 0 : OLIKA[n];
      ut += fri8(x, y) + pil(x + 4.5 * Math.cos(rad(g)), y + 4.5 * Math.sin(rad(g)), x + 14 * Math.cos(rad(g)), y + 14 * Math.sin(rad(g)), INK, 1.1, `data-riktning="${g}"`); });
    ut += '  </g>\n' + txt(cx, 18, ord ? 'kopplad till en strömkälla' : 'utan strömkälla', 'font-size="15" font-weight="bold"');
  }
  S8.skriv(F8('d2'), W, HH, 'Två delar av en metalltråd. Utan strömkälla rör sig de fria elektronerna åt olika håll, med strömkälla åt samma håll medan metalljonerna sitter kvar.', ut);
}

// ---------- D4. De tre bindningarna (struktur, jämförelse) ----------
// Tre kolumner: namnet och atomslagen överst, en liten modell (natriumklorid som jongitter, vattenmolekylen som kulor med
// strukturformeln, koppar med fria elektroner) och egenskaperna under varandra.
{
  const KOL = [{ x: 73, namn: 'jonbindning', slag: ['metall + icke-metall'], eg: ['hög smältpunkt', 'spröd', 'leder ström som', 'smält eller löst'], fort: [3] },
    { x: 220, namn: 'kovalent bindning', slag: ['icke-metall +', 'icke-metall'], eg: ['ofta gas eller', 'vätska', 'leder inte ström'], fort: [1] },
    { x: 367, namn: 'metallbindning', slag: ['metall + metall'], eg: ['leder ström', 'glänser', 'går att böja'], fort: [] }];
  const HH = 216, my = 92;
  let ut = linje(146.5, 8, 146.5, HH - 8, INK, 1, 'data-del="delare"') + linje(293.5, 8, 293.5, HH - 8, INK, 1, 'data-del="delare"');
  for (const k of KOL) {
    ut += txt(k.x, 18, k.namn, 'font-size="15" font-weight="bold" data-bindning="1"') + flera(k.x, 36, k.slag, 14, 16);
    let y = 154;
    k.eg.forEach((e, n) => { ut += txt(k.x - 60, y, (k.fort.includes(n) ? '  ' : '• ') + e, 'font-size="14" text-anchor="start" data-egenskap="1"'); y += 17; });
  }
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const plus = (r + c) % 2 === 0; ut += jon8(73 + (c - 1) * 24, my + (r - 1) * 24, plus ? 7.5 : 10.5, plus ? '+' : '−'); }
  ut += vatten8(220, my - 8, 90) + txt(220, my + 34, 'H–O–H', 'font-size="16" font-weight="bold" data-strukturformel="H–O–H"');
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) ut += jon8(367 + (c - 1) * 25, my + (r - 1) * 25, 9.5, '+', { tag: 'data-metalljon="1"' });
  for (const [a, b] of [[-0.5, -0.5], [0.5, 0.5], [0.5, -0.5], [-0.5, 0.5], [0, -0.5]]) ut += fri8(367 + a * 25 + (b > 0 ? 2 : -2), my + b * 25 + (a === 0 ? 0 : 1));
  S8.skriv(F8('d4'), W, HH, 'Jämförelse av jonbindning i natriumklorid, kovalent bindning i vatten och metallbindning i koppar, med vilka atomslag som ingår och ämnenas egenskaper.', ut);
}

// ---------- D5. Grafitens lager (Fördjupning, struktur) ----------
// Två lager av kolatomer i sexkanter (platt över- och undersida) sedda snett ovanifrån: djupet 0,5 och snett åt höger (0,5).
// Bindningarna mellan grannarna (bindningslängd 20), kolatomerna i kolets färg. De rörliga elektronerna som prickar i
// signaturfärg mitt i det översta lagrets sexkanter, en dubbelpil längs lagret och etiketten ovanför.
{
  const a = 19, sk = 0.5, sned = 0.5, HH = 196, r3 = Math.sqrt(3) * a;
  // gittret vridet 90°: u = sidled (längs lagret), v = djupet
  const atomer = []; for (let i = -6; i < 6; i++) for (let j = 0; j < 12; j++) for (const b of [0, 1]) {
    const v = i * r3 + j * r3 / 2, u = j * 1.5 * a + b * a;
    if (v >= -0.1 && v <= 2.5 * r3 + 0.1 && u >= -0.1 && u <= 12 * a + 0.1) atomer.push([u, v]); }
  const bind = []; atomer.forEach((p, n) => atomer.forEach((q, m) => { if (m > n && Math.abs(Math.hypot(p[0] - q[0], p[1] - q[1]) - a) < 0.5) bind.push([n, m]); }));
  const kvar = atomer.map((_, n) => bind.filter(x => x.includes(n)).length >= 2);
  const mitt = []; for (let i = -6; i < 6; i++) for (let j = 0; j < 12; j++) { const c = [j * 1.5 * a + a / 2, i * r3 + j * r3 / 2 + r3 / 2];
    if (atomer.filter((p, n) => kvar[n] && Math.abs(Math.hypot(p[0] - c[0], p[1] - c[1]) - a) < 0.5).length === 6) mitt.push(c); }
  const lager = (ox, oy, topp) => {
    const P = ([u, v]) => [ox + u + v * sned, oy + v * sk];
    let ut = `  <g data-lager="${topp ? 'overst' : 'under'}">\n`;
    for (const [n, m] of bind) if (kvar[n] && kvar[m]) ut += linje(...P(atomer[n]), ...P(atomer[m]), INK, 1.6, 'data-bindning="1"');
    if (topp) mitt.forEach(c => { ut += fri8(...P(c), 3.2, 'data-rorlig="1"'); });
    atomer.forEach((p, n) => { if (kvar[n]) ut += cirkel(...P(p), 4.5, KOL, INK, 0.8, 'data-kol="1"'); });
    return ut + '  </g>\n';
  };
  let ut = lager(92, 136, false) + lager(80, 62, true);
  ut += dubbelpil8(80, 48, 342, 48, 1.6, 'data-langs="1"') + txt(211, 34, 'elektroner som kan röra sig längs lagret', 'font-size="14"');
  S8.skriv(F8('d5'), W, HH, 'Lager av kolatomer i sexkanter i grafit, där en elektron per kolatom kan röra sig längs lagret.', ut);
}

// ---------- Kontroll av delkapitel m5, räknat ur de skrivna filerna ----------
{
  const las8 = id => S8.las(F8(id)), antal = (t, re) => (t.match(re) || []).length;
  const TILL8 = new Set([INK, SIGN, VATE, GRA, KALK, JP, JM, SYRE, KOL, VATSKA, GUL, '#ffffff', 'none'].map(s => s.toLowerCase()));
  const ID8 = ['a1', 'a2', 'a3', 'a4', 'b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'c1', 'c2', 'c3', 'c4', 'c5', 'd1', 'd2', 'd3', 'd4', 'd5'];
  for (const id of ID8) {
    const s = las8(id), namn = 'm5-' + id.toUpperCase(), vb = s.match(/viewBox="0 0 (\d+) (\d+)"/);
    kolla(`${namn} mått`, +vb[1] === W && +vb[2] <= 250, `${vb[1]} × ${vb[2]}`);
    const fs = [...s.matchAll(/font-size="([\d.]+)"/g)].map(m => +m[1]);
    kolla(`${namn} minsta text`, Math.min(...fs) >= MINTEXT, `${Math.min(...fs)} enheter`);
    const farg = [...s.matchAll(/(?:fill|stroke)="([^"]+)"/g)].map(m => m[1].toLowerCase()), utanfor = [...new Set(farg.filter(f => !TILL8.has(f)))];
    kolla(`${namn} palett`, !utanfor.length, utanfor.length ? 'utanför: ' + utanfor.join(', ') : `${new Set(farg).size} färger, alla i paletten`);
    const bild = id === 'b1' ? antal(s, /<image /g) === 1 && /href="data:image\/webp;base64,/.test(s) : !/<image\b/.test(s);
    kolla(`${namn} platt`, bild && !/<(linearGradient|radialGradient|filter|pattern|clipPath)\b|opacity=/.test(s), id === 'b1' ? 'fotot inbäddat (webp), inga gradienter, filter eller genomskinlighet' : 'inga gradienter, filter, urklipp, inbäddade bilder eller genomskinlighet');
  }
  // A1 och A2: elektronerna per skal, valenselektronerna, den tomma platsen och den upptagna elektronen
  const VANTAT8 = { a1: { natriumatom: ['2,8,1', 1, 0, 0], natriumjon: ['2,8', 0, 0, 0], kloratom: ['2,8,7', 7, 1, 0], kloridjon: ['2,8,8', 8, 0, 1] } };
  VANTAT8.a2 = VANTAT8.a1;
  for (const [id, atomer] of Object.entries(VANTAT8)) {
    const s = las8(id), rapport = []; let ok = true;
    for (const [namn, [e, val, tom, upp]] of Object.entries(atomer)) {
      const g = (s.match(new RegExp(`<g data-atomslag="${namn}"[\\s\\S]*?\\n  </g>`)) || [''])[0], skal = e.split(',');
      const per = skal.map((_, k) => antal(g, new RegExp(`class="elektron" data-skal="${k + 1}"`, 'g'))).join(',');
      const v = antal(g, /data-valens="1"/g), t = antal(g, /class="tom-plats"/g), u = antal(g, /class="upptagen"/g);
      const r = per === e && v === val && t === tom && u === upp; ok = ok && r; rapport.push(`${namn} ${per} (${v} gröna${t ? ', tom plats' : ''}${u ? ', upptagen' : ''})`);
    }
    kolla(`m5-${id.toUpperCase()} atomerna och jonerna`, ok, rapport.join('; '));
  }
  { const s = las8('a1'); kolla('m5-A1 texterna', ['11 protoner', '10 elektroner', 'laddning +1', '18 elektroner', 'laddning −1'].every(t => s.includes(`>${t}<`)) && antal(s, /data-jontecken=/g) === 2, 'protoner, elektroner och laddning under varje; Na⁺ och Cl⁻ ovanför jonerna'); }
  { const s = las8('a2'); kolla('m5-A2 stegen', [1, 2, 3].every(n => new RegExp(`data-steg="${n}"`).test(s)) && /data-overgang="1"/.test(s) && /som neon/.test(s) && /som argon/.test(s), 'steg 1–3, en böjd pil, neon och argon'); }
  { const s = las8('a3'), l = [...s.matchAll(/data-laddning="(\d+)">([^<]+)</g)].map(m => `${m[1]}:${m[2]}`).join(' '), ex = antal(s, /data-exempel=/g);
    const ljus = [...s.matchAll(/data-grupp="(\d+)"[^>]*fill="([^"]+)"/g)].every(m => (+m[1] >= 3 && +m[1] <= 12) === (m[2] === KALK));
    kolla('m5-A3 laddningarna', l === '1:+1 2:+2 13:+3 16:−2 17:−1' && ex === 5 && ljus && antal(s, /class="ruta"/g) === 90, `${l}; ${ex} exempel; övergångsmetallerna i ljus ton`); }
  { const s = las8('a4'), r = Object.fromEntries([...s.matchAll(/data-storlek="(\w+)" data-r="([\d.]+)"/g)].map(m => [m[1], +m[2]]));
    kolla('m5-A4 storlekarna', r.natriumjon < r.natriumatom * 0.6 && r.kloridjon > r.kloratom * 1.7 && Math.abs(r.natriumatom - 44) < 0.1 && !/>\d+ ?pm</.test(s), Object.entries(r).map(([k, v]) => `${k} ${v}`).join(', ')); }
  { const s = las8('b1'), g = antal(s, /data-granne="1"/g), mitt = /data-mitt="1"/.test(s), na = antal(s, /data-jon="\+"/g), cl = antal(s, /data-jon="−"/g);
    kolla('m5-B1 kristallen', na === 13 && cl === 14 && g === 6 && mitt && antal(s, /data-pinne="mitt"/g) === 6, `${na} natriumjoner, ${cl} kloridjoner, 3 × 3 × 3; mittjonen och dess sex grannar i signaturfärg`); }
  { const s = las8('b2'), sum = (t) => t.split(' ').filter(x => /^[+−]\d$/.test(x)).reduce((a, x) => a + (x[0] === '+' ? 1 : -1) * +x[1], 0);
    const rad = [...s.matchAll(/data-summa="[^"]+">([^<]+)</g)].map(m => m[1]);
    kolla('m5-B2 summorna', rad.length === 2 && rad.every(t => sum(t) === 0 && / = 0$/.test(t)), rad.join(' · ')); }
  { const b = las8('b3'), d = las8('d3'), vb = t => t.match(/viewBox="[^"]+"/)[0];
    kolla('m5-B3 och D3 samma uppställning', vb(b) === vb(d) && antal(b, /data-steg="\d"/g) === 4 && antal(d, /data-steg="\d"/g) === 4 && antal(b, /data-stoter="1"/g) >= 2 && /data-spricka/.test(b) && !/data-spricka/.test(d) && antal(d, /data-fri="1"/g) > 10,
      `${vb(b)}, steg 1–4 i båda; saltet: dubbelpilar och spricka; metallen: fria elektroner, ingen spricka`); }
  { const s = las8('b4'); kolla('m5-B4 kretsarna', /data-bagare="fast" data-lampa="slackt"/.test(s) && /data-bagare="losning" data-lampa="tand"/.test(s) && antal(s, /<line[^>]*data-mot="negativ"/g) === 2 && antal(s, /<line[^>]*data-mot="positiv"/g) === 2 && !/data-vatten/.test(s),
    'fast salt: lampan släckt; saltlösning: lampan tänd, positiva joner mot den negativa elektroden och negativa mot den positiva; inga vattenmolekyler'); }
  // vattenmolekylerna: alltid vinklade (B5, C2, C4, C5, D4)
  for (const id of ['b5', 'c2', 'c4', 'c5', 'd4']) { const s = las8(id), n = antal(s, /data-vatten="1"/g) + antal(s, /data-vattenskal="1" data-vinkel="104.5"/g) + antal(s, /data-kulmodell="1" data-vinkel="104.5"/g);
    let ok = n > 0;
    for (const m of s.matchAll(/<g data-vatten="1"[\s\S]*?\n  <\/g>/g)) { const c = [...m[0].matchAll(/cx="([\d.-]+)" cy="([\d.-]+)" r="([\d.]+)"/g)].map(x => x.slice(1).map(Number)), O = c.find(x => x[2] === 8.5), H = c.filter(x => x[2] === 5.5);
      const v = Math.abs(Math.atan2(H[0][1] - O[1], H[0][0] - O[0]) - Math.atan2(H[1][1] - O[1], H[1][0] - O[0])) * 180 / Math.PI; if (Math.abs(Math.min(v, 360 - v) - VINKEL) > 0.5) ok = false; }
    kolla(`m5-${id.toUpperCase()} vattnet vinklat`, ok, `${n} vattenmolekyler, alla med 104,5°`); }
  { const s = las8('b5'); kolla('m5-B5 stegen', antal(s, /data-steg="\d"/g) === 3 && antal(s, /data-loss="1"/g) === 2 && antal(s, /data-mot="plus"/g) >= 9 && antal(s, /data-mot="minus"/g) >= 2, 'steg 1–3; syret mot natriumjonerna, vätet mot kloridjonerna; jonen lossnar och omges'); }
  { const s = las8('b6'), [na, cs] = s.split('data-monster="cesiumklorid"'), n = antal(na, /data-granne="1"/g), c = antal(cs, /data-granne="1"/g);
    kolla('m5-B6 grannarna', n === 6 && c === 8 && />6 grannar</.test(s) && />8 grannar</.test(s), `natriumklorid ${n}, cesiumklorid ${c}`); }
  // molekylerna: elektronerna i varje atoms yttersta skal (på skalet, inom 0,6), gemensamma räknas till båda
  // valenselektronerna (data-typ) på eller innanför atomens yttersta skal; de gemensamma ligger i överlappet och räknas till båda
  const raknaSkal = (s, del) => { const atomer = [...del.matchAll(/data-atom8="(\S+)" data-cx="([\d.]+)" data-cy="([\d.]+)" data-yttre="([\d.]+)"/g)].map(m => ({ namn: m[1], c: [+m[2], +m[3]], R: +m[4] }));
    const el = [...del.matchAll(/class="elektron" data-typ="(\w+)"[^>]*cx="([\d.]+)" cy="([\d.]+)"/g)].map(m => [+m[2], +m[3]]);
    return atomer.map(a => `${a.namn} ${el.filter(e => Math.hypot(e[0] - a.c[0], e[1] - a.c[1]) <= a.R + 0.6).length}`); };
  { const s = las8('c1'), d = s.split('data-steg-del="2"').slice(1);
    const r = d.map(t => raknaSkal(s, t).join(', ')).join(' · ');
    kolla('m5-C1 fulla skal', r === 'väte 2, väte 2 · klor 8, klor 8' && antal(s, /data-typ="gemensam"/g) === 4 && /H–H/.test(s) && /Cl–Cl/.test(s), r + '; ett gemensamt par i varje molekyl; H–H och Cl–Cl'); }
  for (const id of ['c2', 'c3']) { const s = las8(id), r = raknaSkal(s, s).join(', '), vantat = id === 'c2' ? 'syre 8, väte 2, väte 2' : 'syre 8, syre 8';
    kolla(`m5-${id.toUpperCase()} fulla skal`, r === vantat && antal(s, /data-typ="gemensam"/g) === 4, r + '; två gemensamma par'); }
  { const s = las8('c4'); kolla('m5-C4 sidorna', /svagt negativ sida/.test(s) && /svagt positiv sida/.test(s) && /jämnt fördelat/.test(s) && />polär</.test(s) && />opolär</.test(s) && !/δ/.test(s), 'svagt negativ och svagt positiv sida, jämnt fördelat, polär och opolär; inga δ'); }
  { const s = las8('c5'); kolla('m5-C5 paren', antal((s.match(/data-par="bindande"[\s\S]*?<\/g>/) || [''])[0], /data-prick/g) === 4 && antal((s.match(/data-par="fritt"[\s\S]*?<\/g>/) || [''])[0], /data-prick/g) === 4 && /ca 105°/.test(s) && /δ−/.test(s) && antal(s, /δ\+/g) === 2,
    'två bindande och två fria par, ca 105°, δ− och δ+'); }
  { const s = las8('d1'); kolla('m5-D1 joner och elektroner', antal(s, /data-metalljon="1"/g) === 28 && antal(s, /data-fri="1"/g) >= 15 && /positiv metalljon/.test(s) && /fri elektron/.test(s), `28 metalljoner, ${antal(s, /data-fri="1"/g)} fria elektroner i signaturfärg, etiketterna`); }
  { const s = las8('d2'), [d0, d1] = s.split('data-trad="stromkalla"'), del = t => t === 'utan' ? d0 : d1, rikt = t => new Set([...del(t).matchAll(/data-riktning="(\d+)"/g)].map(m => m[1])).size;
    kolla('m5-D2 riktningarna', rikt('utan') >= 3 && rikt('stromkalla') === 1, `utan strömkälla ${rikt('utan')} riktningar, med strömkälla en riktning; jonerna utan pilar`); }
  { const s = las8('d4'); kolla('m5-D4 kolumnerna', antal(s, /data-bindning="1"/g) === 3 && /H–O–H/.test(s) && antal(s, /data-egenskap="1"/g) === 10, 'tre bindningar, vattnet med strukturformel, egenskaperna under varandra'); }
  { const s = las8('d5'), k = antal(s, /data-kol="1"/g), f = antal(s, /data-rorlig="1"/g);
    kolla('m5-D5 lagren', antal(s, /data-lager=/g) === 2 && f >= 6 && /data-langs="1"/.test(s) && /längs lagret/.test(s), `2 lager, ${k} kolatomer, ${f} rörliga elektroner och en dubbelpil längs det översta lagret`); }
}

// ===== m6 början =====
// =====================================================================================================================
// Kapitel 1 Materia, delkapitel 6 "Ämnens egenskaper" (arbetsordern Kap1-D6-A-D, 2026-12-16): figurerna m6-a1..d3.
//   m6-a1 undersökningen av två vita pulver (förlopp 1–3) · m6-a2 labbrapportens delar (struktur)
//   m6-b1 de tre aggregationsformerna · m6-b2 övergångarna · m6-b3 avdunstning och kokning · m6-b4 tre temperaturskalor
//   m6-b5 uppvärmningskurvan för vatten (Fördjupning) · m6-c1 smältpunkter · m6-c2 lika stora kuber · m6-c3 volymen med
//   mätglas (förlopp 1–4) · m6-c4 flyta och sjunka · m6-c5 vattenmolekyler i is och i vatten · m6-c6 vätebindningar
//   (Fördjupning) · m6-d1 metallerna och magneten · m6-d2 järn ur svavel (förlopp 1–3) · m6-d3 de tre gasproven.
// Ordern: partiklarna i B1 allmänna runda i en ton (inga vattenmolekyler), vattenmolekylen alltid vinklad med D5:s
// atomfärger, färger som liknar ämnet där färgen bär betydelse, en gemensam stil för termometrar och skalor (B4, B5, C1),
// ingen genomskinlighet. Färger utöver paletten (rapporteras): metallerna (FARG9), svavel (som m3-b2), matolja,
// smält socker. Värmepilarna i B2: tar upp värme i syrets röda, avger värme i kvävets blå (lib-svg-bokstav).
// =====================================================================================================================
const UT9 = path.join(__dirname, '..', 'kapitel', 'materia', 'delkapitel', 'amnens-egenskaper', 'img');
const S9 = skrivare(UT9), F9 = id => `m6-${id}.svg`;
const { KVAVE } = require('./lib-svg-bokstav.js');
const M6 = {};   // lägen som kontrollerna behöver
const FARG9 = { jarn: GRA, kobolt: '#8e98a8', nickel: '#b8b3a2', stal: '#a2a7ad', aluminium: '#d2d5d8', koppar: KOPPAR,
  silver: '#e2e2e0', guld: '#d4ad3a', bly: '#6f7580', svavel: '#d4c04a', olja: '#ecd98c', socker: '#8a5a2b' };
const VARM9 = SYRE, KALL9 = KVAVE, STRECK9 = 'stroke-dasharray="4 3"';
const PART9 = KALK;   // de allmänna partiklarna i B1 (en ton)

// gemensam stil för termometrar och skalor (B4, B5, C1): röret med kulan, skalstrecken och de streckade nivålinjerna
function termometer9(x, top, bot, tag = '') {   // röret från top till bot, kulan under (r 9)
  const k = bot + 7, f = Math.sqrt(81 - 36);
  return `  <path d="M${r2(x - 6)} ${r2(top + 6)}A6 6 0 0 1 ${r2(x + 6)} ${r2(top + 6)}V${r2(k - f)}A9 9 0 1 1 ${r2(x - 6)} ${r2(k - f)}Z" fill="${VATE}" stroke="${INK}" stroke-width="1.4" data-termometer="1" ${tag}/>\n`;
}
const skalstreck9 = (x1, x2, y, tag = '') => linje(x1, y, x2, y, INK, 1.2, `data-skalstreck="1" ${tag}`);
const niva9 = (x1, x2, y, tag = '') => linje(x1, y, x2, y, INK, 1.1, `${STRECK9} data-niva="1" ${tag}`);
const flamma9 = (x, yb, h, tag = '') => `  <path d="M${r2(x)} ${r2(yb)}C${r2(x - h * 0.42)} ${r2(yb)} ${r2(x - h * 0.4)} ${r2(yb - h * 0.55)} ${r2(x)} ${r2(yb - h)}C${r2(x + h * 0.4)} ${r2(yb - h * 0.55)} ${r2(x + h * 0.42)} ${r2(yb)} ${r2(x)} ${r2(yb)}Z" fill="${GUL}" stroke="${INK}" stroke-width="1.1" data-flamma="1" ${tag}/>\n`;
// en bägare utan pip: raka sidor, rundade hörn i botten; vätskan (fyll) från nivå ny till botten
function bagare9(cx, top, bot, w, ny, fyll = VATSKA, tag = '') {
  const x1 = cx - w / 2, x2 = cx + w / 2;
  let ut = '';
  if (ny != null) ut += `  <path d="M${r2(x1 + 1)} ${r2(ny)}V${r2(bot - 6)}Q${r2(x1 + 1)} ${r2(bot - 1)} ${r2(x1 + 6)} ${r2(bot - 1)}H${r2(x2 - 6)}Q${r2(x2 - 1)} ${r2(bot - 1)} ${r2(x2 - 1)} ${r2(bot - 6)}V${r2(ny)}Z" fill="${fyll}" data-del="vatska"/>\n`;
  return ut + `  <path d="M${r2(x1)} ${r2(top)}V${r2(bot - 6)}Q${r2(x1)} ${r2(bot)} ${r2(x1 + 6)} ${r2(bot)}H${r2(x2 - 6)}Q${r2(x2)} ${r2(bot)} ${r2(x2)} ${r2(bot - 6)}V${r2(top)}" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" data-del="bagare" ${tag}/>\n`;
}
// en stavmagnet: två halvor (syrets röda och grått), N och S i vitt
function magnet9(x, y, w, h, staende = true, tag = '') {
  let ut = `  <g data-magnet="1" ${tag}>\n`;
  if (staende) ut += rekt(x - w / 2, y, w, h / 2, SYRE, `stroke="${INK}" stroke-width="1.3"`) + rekt(x - w / 2, y + h / 2, w, h / 2, GRA, `stroke="${INK}" stroke-width="1.3"`) +
    txt(x, y + h / 4 + 5, 'N', 'font-size="14" font-weight="bold" fill="#ffffff"') + txt(x, y + 3 * h / 4 + 5, 'S', 'font-size="14" font-weight="bold" fill="#ffffff"');
  else ut += rekt(x, y - h / 2, w / 2, h, SYRE, `stroke="${INK}" stroke-width="1.3"`) + rekt(x + w / 2, y - h / 2, w / 2, h, GRA, `stroke="${INK}" stroke-width="1.3"`) +
    txt(x + w / 4, y + 5, 'N', 'font-size="14" font-weight="bold" fill="#ffffff"') + txt(x + 3 * w / 4, y + 5, 'S', 'font-size="14" font-weight="bold" fill="#ffffff"');
  return ut + '  </g>\n';
}
// en oregelbunden metallbit (klump), bredd w, höjd h
const KLUMP9 = [[0, -0.7], [0.2, -1], [0.5, -0.85], [0.78, -1], [1, -0.5], [0.95, 0.3], [0.8, 1], [0.5, 0.85], [0.22, 1], [0, 0.45]];
const klump9 = (x, y, w, h, fyll, tag = '') => `  <polygon points="${KLUMP9.map(([u, v]) => r2(x - w / 2 + u * w) + ',' + r2(y + v * h / 2)).join(' ')}" fill="${fyll}" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round" ${tag}/>\n`;

// ---------- A1. Undersökningen av två vita pulver (förlopp, steg 1–3) ----------
// Stegen i rader uppifrån och ned med texten till vänster; kolumnerna A och B till höger (ordern: två kolumner).
// 1: bägarna med vatten och pulvret som faller ner. 2: en krets med batteri och lampa i varje bägare (som m5-b4),
// lampan tänd vid A och släckt vid B. 3: en sked över en låga, A vitt, B brunt (smält socker).
{
  const HH = 248, KX = { A: 252, B: 372 };
  let ut = txt(KX.A, 16, 'pulver A', 'font-size="15" font-weight="bold"') + txt(KX.B, 16, 'pulver B', 'font-size="15" font-weight="bold"');
  ut += steg6(6, 42, 1, 'lika mycket pulver i', 'start') + txt(20, 58, 'lika mycket destillerat', 'font-size="14" text-anchor="start"') + txt(20, 74, 'vatten', 'font-size="14" text-anchor="start"');
  ut += steg6(6, 126, 2, 'leder lösningen', 'start') + txt(20, 142, 'ström?', 'font-size="14" text-anchor="start"');
  ut += steg6(6, 218, 3, 'värm försiktigt', 'start');
  for (const k of ['A', 'B']) {
    const cx = KX[k];
    // steg 1: vatten i bägaren, pulvret faller ner och en liten hög på botten
    ut += `  <g data-steg-del="1" data-pulver="${k}">\n` + bagare9(cx, 40, 84, 56, 56);
    for (const [dx, dy] of [[-6, 28], [3, 33], [-1, 41], [7, 46], [-8, 50]]) ut += cirkel(cx + dx, dy, 2.2, VATE, INK, 0.6, 'data-korn="1"');
    ut += `  <path d="M${cx - 12} 83Q${cx} 74 ${cx + 12} 83Z" fill="${VATE}" stroke="${INK}" stroke-width="0.8" data-hog="1"/>\n  </g>\n`;
    // steg 2: krets med batteri och lampa, två elektroder i lösningen
    const tand = k === 'A', top = 116, ex = 14;
    ut += `  <g data-steg-del="2" data-pulver="${k}" data-lampa="${tand ? 'tand' : 'slackt'}">\n` + bagare9(cx, 128, 172, 60, 138);
    ut += `  <path d="M${cx - ex} 134V${top}H${cx - 20}M${cx - 2} ${top}H${cx + 6}M${cx + 16} ${top}H${cx + ex + 8}V${top + 6}H${cx + ex}V134" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" data-del="ledning"/>\n`;
    ut += rekt(cx - 20, top - 5, 16, 10, GRA, `rx="1.5" stroke="${INK}" stroke-width="1.2" data-del="batteri"`) + rekt(cx - 4, top - 2.5, 2.5, 5, GRA, `stroke="${INK}" stroke-width="1" data-del="batteri"`);
    ut += rekt(cx + 6, top - 5, 10, 10, GRA, `stroke="${INK}" stroke-width="1.1" data-del="sockel"`) + cirkel(cx + 11, top - 13, 7, tand ? GUL : VATE, INK, 1.3, 'data-del="lampa"');
    if (tand) [-150, -115, -65, -30].forEach(g => { ut += rak(cx + 11 + 10 * Math.cos(rad(g)), top - 13 + 10 * Math.sin(rad(g)), cx + 11 + 17 * Math.cos(rad(g)), top - 13 + 17 * Math.sin(rad(g)), 'data-strale="1"').replace('stroke-width="5"', 'stroke-width="3.2"'); });
    for (const s of [-1, 1]) ut += rekt(cx + s * ex - 3, 134, 6, 32, GRA, `stroke="${INK}" stroke-width="1" data-elektrod="1"`);
    ut += '  </g>\n';
    // steg 3: skeden över lågan
    const sy = 206;
    ut += `  <g data-steg-del="3" data-pulver="${k}" data-sked="${tand ? 'vitt' : 'brunt'}">\n`;
    ut += linje(cx + 14, sy - 1, cx + 52, sy - 10, INK, 3) + `  <ellipse cx="${cx}" cy="${sy}" rx="17" ry="6.5" fill="${GRA}" stroke="${INK}" stroke-width="1.3" data-del="sked"/>\n`;
    ut += tand ? `  <path d="M${cx - 11} ${sy - 1}Q${cx} ${sy - 9} ${cx + 11} ${sy - 1}Z" fill="${VATE}" stroke="${INK}" stroke-width="0.8" data-innehall="vitt"/>\n`
      : `  <ellipse cx="${cx}" cy="${sy - 0.5}" rx="12" ry="3.6" fill="${FARG9.socker}" stroke="${INK}" stroke-width="0.8" data-innehall="brunt"/>\n`;
    ut += flamma9(cx, 240, 24) + rekt(cx - 9, 240, 18, 6, GRA, `stroke="${INK}" stroke-width="1.1" data-del="brannare"`) + '  </g>\n';
  }
  ut += linje(312, 26, 312, HH - 4, INK, 1, 'data-del="delare"');
  S9.skriv(F9('a1'), W, HH, 'Tre steg: två pulver löses i lika mycket vatten, lösning A får en lampa att lysa men inte lösning B, och när pulvren värms förblir A vitt medan B smälter och blir brunt.', ut);
}

// ---------- A2. Labbrapportens delar (struktur) ----------
// Sju rader under varandra: en punkt, namnet i fetstil och en kort rad efter, i en egen kolumn.
const A2_6 = [['frågeställning', 'vad vill du ta reda på?'], ['hypotes', 'vad tror du, och varför?'], ['material', 'vad behövs?'],
  ['genomförande', 'hur, steg för steg?'], ['resultat', 'vad såg och mätte du?'], ['tolkning', 'vad betyder resultatet?'],
  ['diskussion', 'stöds hypotesen? felkällor? förbättringar?']];
{
  const LH = 27, Y0 = 22, HH = Y0 + 6 * LH + 14;
  let ut = '';
  A2_6.forEach(([namn, rad], i) => { const y = Y0 + i * LH;
    ut += cirkel(12, y - 5, 4, SIGN, INK, 0.8, `data-punkt="${i + 1}"`) + txt(24, y, namn, `font-size="15" font-weight="bold" text-anchor="start" data-del="${namn}" data-ordning="${i + 1}"`) +
      txt(152, y, rad, 'font-size="14" text-anchor="start"'); });
  S9.skriv(F9('a2'), W, HH, 'Labbrapportens sju delar i ordning: frågeställning, hypotes, material, genomförande, resultat, tolkning och diskussion, med en kort förklaring till varje del.', ut);
}

// ---------- B1. De tre aggregationsformerna (struktur) ----------
// Tre lika stora slutna kärl. Fast: partiklarna i ett rutmönster, korta vibrationsstreck på vartannat; flytande: tätt
// men oordnat i den nedre delen, korta pilar; gas: få partiklar långt isär, längre pilar åt olika håll.
const B1_6 = { w: 126, h: 128, y: 8, x: [12, 157, 302], r: 7.5 };
{
  const { w, h, y, x, r } = B1_6, HH = 168, rnd = slump(61);
  let ut = '';
  const kar = (x0, form) => rekt(x0, y, w, h, 'none', `rx="8" stroke="${INK}" stroke-width="1.8" data-kar="${form}"`);
  const part = (px, py, tag = '') => cirkel(px, py, r, PART9, INK, 1, `data-partikel="1" ${tag}`);
  const vib = (px, py) => [-1, 1].map(s => { const a0 = rad(s < 0 ? 155 : -25), a1 = rad(s < 0 ? 205 : 25), R = r + 2.6;
    return `  <path d="M${r2(px + R * Math.cos(a0))} ${r2(py + R * Math.sin(a0))}A${R} ${R} 0 0 ${s < 0 ? 1 : 1} ${r2(px + R * Math.cos(a1))} ${r2(py + R * Math.sin(a1))}" fill="none" stroke="${INK}" stroke-width="1.2" data-vibration="1"/>\n`; }).join('');
  const rorelse = (px, py, g, L) => pil(px + (r + 2) * Math.cos(rad(g)), py + (r + 2) * Math.sin(rad(g)), px + (r + 2 + L) * Math.cos(rad(g)), py + (r + 2 + L) * Math.sin(rad(g)), INK, 1.3, `data-rorelse="${L}"`);
  // fast form: 5 × 4 i ett rutmönster i den nedre delen, korta vibrationsbågar på båda sidor om varje partikel
  { const P = 24, x0 = x[0] + w / 2 - 2 * P, yb = y + h - 16; ut += `  <g data-form="fast">\n` + kar(x[0], 'fast');
    for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) { const px = x0 + i * P, py = yb - j * P; ut += part(px, py) + vib(px, py); }
    ut += '  </g>\n'; }
  // flytande form: tätt men oordnat i kärlets nedre tre fjärdedelar, korta pilar
  { const omr = [x[1] + r + 3, y + 36, x[1] + w - r - 3, y + h - r - 3];
    const pkt = placera(rnd, 21, omr, (px, py, ut0) => ut0.every(q => Math.hypot(q.x - px, q.y - py) >= 2 * r + 1.6), (px, py, ut0) => -Math.abs(py - omr[3]) * 0.02 + Math.min(...ut0.map(q => Math.hypot(q.x - px, q.y - py)), 40) * 0.01 + rnd() * 0.3, 'm6-b1 flytande');
    ut += `  <g data-form="flytande">\n` + kar(x[1], 'flytande') + pkt.map(p => part(p.x, p.y)).join('');
    const pil6r = [[0, 200], [4, 330], [9, 60], [13, 150], [17, 270], [20, 20]];
    for (const [n, g] of pil6r) ut += rorelse(pkt[n].x, pkt[n].y, g, 9);
    ut += '  </g>\n'; M6.b1 = { flytande: pkt.length }; }
  // gasform: sex partiklar långt isär, längre pilar
  { const G = [[28, 30, 20], [96, 26, 150], [60, 64, 300], [26, 102, 330], [100, 92, 210], [66, 104, 30]];
    ut += `  <g data-form="gas">\n` + kar(x[2], 'gas') + G.map(([dx, dy]) => part(x[2] + dx, y + dy)).join('') + G.map(([dx, dy, g]) => rorelse(x[2] + dx, y + dy, g, 18)).join('') + '  </g>\n'; }
  [['fast form', 0], ['flytande form', 1], ['gasform', 2]].forEach(([t, i]) => { ut += txt(x[i] + w / 2, y + h + 22, t, `font-size="15" font-weight="bold" data-under="${i}"`); });
  S9.skriv(F9('b1'), W, HH, 'Tre kärl med partiklar: tätt i ett mönster i fast form, tätt men oordnat i flytande form och långt isär i gasform.', ut);
}

// ---------- B2. Övergångarna mellan aggregationsformerna (struktur) ----------
// Gas överst, fast nere till vänster, flytande nere till höger. Två pilar mellan varje par: den som tar upp värme
// (smälta, förångas, sublimera) i rött och utanför, den som avger värme (stelna, kondensera, gas → fast) i blått och
// innanför. Pilen gas → fast har inget namn; ”(frost)” som i källfilens bildmarkör. Förklaringen under.
const B2_6 = { gas: [220, 30], fast: [72, 186], flytande: [368, 186], bw: 100, bh: 34 };
{
  const HH = 248, { bw, bh } = B2_6;
  let ut = '';
  for (const namn of ['gas', 'fast', 'flytande']) { const [cx, cy] = B2_6[namn];
    ut += rekt(cx - bw / 2, cy - bh / 2, bw, bh, VATE, `rx="7" stroke="${INK}" stroke-width="1.6" data-ruta="${namn}"`) + txt(cx, cy + 5.5, namn, 'font-size="16" font-weight="bold"'); }
  const PIL = (p, q, farg, tag) => pil(p[0], p[1], q[0], q[1], farg, 2.2, `data-overgang="1" ${tag}`);
  const steg2 = (a, b, n, utNamn, inNamn, utAnk, inAnk, utOff, inOff, t = 0.5) => {
    const P = (p, k) => [p[0] + k * n[0], p[1] + k * n[1]], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], mi = [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])];
    return PIL(P(a, 7), P(b, 7), VARM9, `data-varme="upp" data-namn="${utNamn}"`) + PIL(P(b, -7), P(a, -7), KALL9, `data-varme="av" data-namn="${inNamn || 'utan namn'}"`) +
      txt(m[0] + utOff[0], m[1] + utOff[1], utNamn, `font-size="15" text-anchor="${utAnk}" fill="${VARM9}" data-pilnamn="${utNamn}"`) +
      txt(mi[0] + inOff[0], mi[1] + inOff[1], inNamn || '(frost)', `font-size="15" text-anchor="${inAnk}" fill="${KALL9}" data-pilnamn="${inNamn || 'frost'}"`); };
  const nrm = (a, b, ut0) => { const d = [b[0] - a[0], b[1] - a[1]], L = Math.hypot(...d); const n = [d[1] / L, -d[0] / L]; return (n[0] * ut0[0] + n[1] * ut0[1]) > 0 ? n : [-n[0], -n[1]]; };
  const fa = [108, 168], ga1 = [178, 48], fl = [332, 168], ga2 = [262, 48];
  ut += steg2([126, 186], [314, 186], [0, 1], 'smälta', 'stelna', 'middle', 'middle', [0, 28], [0, -16]);
  ut += steg2(fa, ga1, nrm(fa, ga1, [-1, -1]), 'sublimera', null, 'end', 'start', [-24, -4], [16, 12], 0.32);
  ut += steg2(fl, ga2, nrm(fl, ga2, [1, -1]), 'förångas', 'kondensera', 'start', 'end', [24, -4], [-16, 12], 0.32);
  // förklaringen
  ut += pil(84, 236, 116, 236, VARM9, 2.2, 'data-forklaring="upp"') + txt(124, 241, 'tar upp värme', 'font-size="14" text-anchor="start"');
  ut += pil(256, 236, 288, 236, KALL9, 2.2, 'data-forklaring="av"') + txt(296, 241, 'avger värme', 'font-size="14" text-anchor="start"');
  S9.skriv(F9('b2'), W, HH, 'Fast, flytande och gas med pilar emellan: smälta och stelna, förångas och kondensera, sublimera från fast till gas och direkt från gas till fast som frost.', ut);
}

// ---------- B3. Avdunstning och kokning (struktur, jämförelse) ----------
// Vänster: en skål med vatten, enstaka vinklade vattenmolekyler lämnar ytan (korta pilar uppåt). Höger: en kastrull på
// en låga med gasbubblor i hela vätskan. Texten under: namnet i fetstil och två rader.
{
  const HH = 246;
  let ut = linje(220, 8, 220, HH - 8, INK, 1, 'data-del="delare"');
  // vänster: skålen
  ut += `  <g data-sida="avdunstning">\n` + bagare9(110, 112, 172, 156, 130);
  for (const [x, y, v] of [[62, 96, 60], [118, 68, 120], [160, 100, 250]]) ut += vatten8(x, y, v, 'data-lamnar="1"') + pil(x, y - 14, x, y - 30, INK, 1.4, 'data-upp="1"');
  ut += vatten8(92, 129, 100, 'data-ytan="1"') + '  </g>\n';
  // höger: kastrullen, lågan och bubblorna
  const kx = 330, top = 84, bot = 158, kw = 140;
  ut += `  <g data-sida="kokning">\n` + bagare9(kx, top, bot, kw, 96);
  ut += linje(kx - kw / 2 - 18, top + 8, kx - kw / 2, top + 8, INK, 4) + linje(kx + kw / 2, top + 8, kx + kw / 2 + 18, top + 8, INK, 4);
  for (const [dx, y, r] of [[-48, 148, 4], [-22, 138, 5.5], [8, 150, 3.5], [36, 134, 6], [54, 148, 4], [-38, 120, 5], [-6, 112, 6.5], [24, 118, 4.5], [50, 108, 3.5], [-56, 104, 3], [-18, 100, 3.5]])
    ut += cirkel(kx + dx, y, r, VATE, INK, 1, 'data-bubbla="1"');
  for (const dx of [-40, -14, 12, 38]) ut += flamma9(kx + dx, 180, 18);
  ut += rekt(kx - 60, 180, 120, 6, GRA, `stroke="${INK}" stroke-width="1.1" data-del="brannare"`) + '  </g>\n';
  for (const [x, rad1, r2_, r3] of [[110, 'avdunstning', 'vid alla temperaturer,', 'bara från ytan'], [330, 'kokning', 'vid kokpunkten,', 'i hela vätskan']])
    ut += txt(x, 210, rad1, 'font-size="15" font-weight="bold"') + txt(x, 226, r2_, 'font-size="14"') + txt(x, 242, r3, 'font-size="14"');
  S9.skriv(F9('b3'), W, HH, 'Till vänster lämnar enstaka molekyler en vattenyta. Till höger bildas gasbubblor i hela det kokande vattnet.', ut);
}

// ---------- B4. Tre temperaturskalor (struktur) ----------
// Tre termometrar (Celsius, kelvin, Fahrenheit) och tre streckade linjer genom alla tre; värdena till höger om varje
// termometer, linjernas namn till vänster. Höjden följer kelvin (lika stora steg i Celsius och kelvin).
const B4_6 = { X: [196, 286, 376], K0: 206, PER_K: 0.41, rader: [['vatten kokar', ['100 °C', '373 K', '212 °F'], 373], ['vatten fryser', ['0 °C', '273 K', '32 °F'], 273], ['absoluta nollpunkten', ['−273 °C', '0 K', '−460 °F'], 0]] };
{
  const HH = 238, { X, K0, PER_K, rader } = B4_6, yK = k => K0 - k * PER_K;
  let ut = '';
  ['Celsius', 'kelvin', 'Fahrenheit'].forEach((t, i) => { ut += txt(X[i] + 22, 22, t, `font-size="15" font-weight="bold" data-skala="${t}"`) + termometer9(X[i], 34, 214, `data-skala="${t}"`); });
  for (const [namn, varden, k] of rader) { const y = yK(k);
    ut += niva9(6, X[2] + 60, y, `data-rad="${namn}"`) + txt(6, y - 5, namn, `font-size="14" text-anchor="start" data-radnamn="${namn}"`);
    varden.forEach((v, i) => { ut += skalstreck9(X[i] - 6, X[i] + 6, y) + txt(X[i] + 10, y - 5, v, `font-size="14" text-anchor="start" data-varde="${i}" data-y="${r2(y)}"`); }); }
  S9.skriv(F9('b4'), W, HH, 'Tre termometrar för Celsius, kelvin och Fahrenheit med vattnets kokpunkt, vattnets fryspunkt och absoluta nollpunkten markerade på alla tre.', ut);
}

// ---------- B5. Uppvärmningskurvan för vatten (Fördjupning, struktur) ----------
// Temperaturen (°C) mot tiden: från −20 °C upp till 0 °C, vågrätt medan isen smälter, upp till 100 °C, vågrätt medan
// vattnet kokar, sedan upp igen. De vågräta sträckorna i signaturfärg. Inga siffror på tidsaxeln.
const B5_6 = { X0: 62, Y0: 214, yT: t => 172 - t * 1.2 };
{
  const HH = 236, { X0, Y0, yT } = B5_6;
  let ut = pil(X0, Y0 + 2, X0, 14, INK, 1.6, 'data-axel="temperatur"') + pil(X0 - 2, Y0, 424, Y0, INK, 1.6, 'data-axel="tid"');
  ut += txt(X0 + 8, 20, 'temperatur (°C)', 'font-size="14" text-anchor="start"') + txt(424, Y0 + 20, 'tid', 'font-size="14" text-anchor="end"');
  for (const t of [-20, 0, 100]) ut += skalstreck9(X0 - 6, X0, yT(t)) + txt(X0 - 10, yT(t) + 5, t < 0 ? '−' + -t : String(t), 'font-size="14" text-anchor="end" data-tick="' + t + '"');
  const P = [[X0, yT(-20)], [112, yT(0)], [196, yT(0)], [290, yT(100)], [382, yT(100)], [416, yT(124)]];
  ut += niva9(X0, 112, yT(0)) + niva9(X0, 290, yT(100));
  ut += `  <path d="M${P.map(p => r2(p[0]) + ' ' + r2(p[1])).join('L')}" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" data-kurva="1"/>\n`;
  ut += linje(...P[1], ...P[2], SIGN, 4, 'data-plata="0"') + linje(...P[3], ...P[4], SIGN, 4, 'data-plata="100"');
  ut += txt((P[1][0] + P[2][0]) / 2, yT(0) - 10, 'is smälter', 'font-size="14"') + txt((P[3][0] + P[4][0]) / 2, yT(100) + 22, 'vatten kokar', 'font-size="14"');
  S9.skriv(F9('b5'), W, HH, 'Uppvärmningskurva för vatten där temperaturen står still vid 0 °C medan isen smälter och vid 100 °C medan vattnet kokar.', ut);
}

// ---------- C1. Smältpunkter (struktur) ----------
// En termometer (B4:s stil) från −273 °C till 1 600 °C i rätt skala. Ämnena till höger med en linje till sin
// smältpunkt; namnen sprids ut där punkterna ligger tätt. Ämnets sort i en egen kolumn. Rumstemperaturen streckad.
const C1_6 = { X: 140, TOP: 18, BOT: 214, amnen: [['järn', 1538, 'metall', 30], ['natriumklorid', 801, 'salt', 107], ['vatten', 0, 'molekyler', 176], ['kvicksilver', -39, 'metall', 198], ['syre', -218, 'molekyler', 220]] };
{
  const HH = 240, { X, TOP, BOT, amnen } = C1_6, yT = t => BOT - (t + 273) * (BOT - TOP) / 1873;
  let ut = termometer9(X, TOP - 6, BOT + 2);
  for (const t of [1500, 1000, 500, -273]) ut += skalstreck9(X - 12, X - 6, yT(t), `data-tick="${t}"`) + txt(X - 16, yT(t) + 5, (t < 0 ? '−' + -t : tal(t)) + ' °C', 'font-size="14" text-anchor="end"');
  ut += niva9(6, X - 6, yT(20), 'data-rumstemperatur="20"') + txt(6, yT(20) - 6, 'rumstemperatur', 'font-size="14" text-anchor="start"');
  for (const [namn, t, sort, ly] of amnen) { const y = yT(t);
    ut += cirkel(X, y, 3.4, SIGN, INK, 0.8, `data-smaltpunkt="${t}" data-y="${r2(y)}"`) + linje(X + 7, y, 178, ly - 5, INK, 0.9, 'data-ledare="1"');
    ut += txt(184, ly, `${namn} ${t < 0 ? '−' + -t : tal(t)} °C`, `font-size="14" text-anchor="start" data-amne="${namn}"`) + txt(352, ly, sort, `font-size="14" text-anchor="start" fill="${SIGN}" data-sort="${sort}"`); }
  M6.c1 = { yT };
  S9.skriv(F9('c1'), W, HH, 'En temperaturskala med smältpunkterna för syre, kvicksilver, vatten, natriumklorid och järn, och vilken sorts ämne varje är.', ut);
}

// ---------- C2. Lika stora kuber med olika massa (struktur) ----------
// Fem lika stora kuber (snett framifrån), var och en på en våg med massan i fönstret; ”1 cm³” över varje, namnet under.
const C2_6 = [['vatten', '1 g', VATSKA], ['aluminium', '2,7 g', FARG9.aluminium], ['järn', '7,9 g', FARG9.jarn], ['bly', '11,3 g', FARG9.bly], ['guld', '19,3 g', FARG9.guld]];
{
  const HH = 132, s = 38, d = 10;
  let ut = '';
  C2_6.forEach(([namn, massa, farg], i) => { const cx = 46 + i * 87, x0 = cx - s / 2 - d / 2, y0 = 34;
    ut += txt(cx, 18, '1 cm³', 'font-size="14"');
    ut += `  <g data-kub="${namn}" data-sida="${s}">\n` + rekt(x0, y0, s, s, farg, `stroke="${INK}" stroke-width="1.2" data-sida-fram="1"`) +
      `  <path d="M${r2(x0)} ${y0}l${d} ${-d}h${s}l${-d} ${d}Z" fill="${farg}" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round"/>\n` +
      `  <path d="M${r2(x0 + s)} ${y0}l${d} ${-d}v${s}l${-d} ${d}Z" fill="${farg}" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round"/>\n` + '  </g>\n';
    ut += rekt(cx - 37, y0 + s + 1, 74, 26, KALK, `rx="3" stroke="${INK}" stroke-width="1.3" data-vag="${namn}"`) + rekt(cx - 27, y0 + s + 5, 54, 18, VATE, `rx="2" stroke="${INK}" stroke-width="0.9"`);
    ut += txt(cx, y0 + s + 19, massa, `font-size="14" data-massa="${namn}"`) + txt(cx, y0 + s + 50, namn, 'font-size="15" font-weight="bold"'); });
  S9.skriv(F9('c2'), W, HH, 'Fem kuber på en kubikcentimeter var, av vatten, aluminium, järn, bly och guld, med massorna 1, 2,7, 7,9, 11,3 och 19,3 gram.', ut);
}

// ---------- C3. Volymen med mätglas (förlopp, steg 1–4) ----------
// Tre mätglas och en uträkning. Skalan på mätglaset: 0 vid botten, 10 cm³ per 18 enheter, streck var 10:e (långa) och
// var 5:e (korta). Metallbiten hänger i en tråd.
const C3_6 = { X: [56, 168, 280], BOT: 196, PER: 1.8 };
{
  const HH = 214, { X, BOT, PER } = C3_6, yV = v => BOT - 6 - v * PER;
  let ut = '';
  const glas = (cx, v, steg) => { let s = `  <g data-matglas="${steg}" data-volym="${v}">\n`;
    s += `  <path d="M${cx - 14} ${r2(yV(v))}V${BOT - 2}H${cx + 14}V${r2(yV(v))}Z" fill="${VATSKA}" data-del="vatska"/>\n`;
    s += `  <path d="M${cx - 19} 40H${cx - 15}V${BOT}H${cx + 15}V40" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" data-del="glas"/>\n`;
    s += rekt(cx - 28, BOT, 56, 7, GRA, `rx="2" stroke="${INK}" stroke-width="1.2" data-del="fot"`);
    for (let m = 10; m <= 75; m += 5) s += linje(cx - 15, yV(m), cx - 15 + (m % 10 ? 5 : 9), yV(m), INK, 1, 'data-gradering="1"');
    return s + '  </g>\n'; };
  const avlas = (cx, v) => linje(cx + 17, yV(v), cx + 24, yV(v), INK, 1.2) + txt(cx + 27, yV(v) + 5, `${v} cm³`, `font-size="14" text-anchor="start" data-avlasning="${v}"`);
  ut += steg6(X[0], 20, 1, 'läs av') + glas(X[0], 50, 1) + avlas(X[0], 50);
  ut += steg6(X[1], 20, 2, 'sänk ner biten') + glas(X[1], 50, 2) + linje(X[1], 26, X[1], 60, INK, 1, 'data-trad="1"') + klump9(X[1], 66, 20, 13, GRA, 'data-bit="1"') + pil(X[1] - 26, 52, X[1] - 26, 84, INK, 1.6, 'data-ner="1"');
  ut += steg6(X[2], 20, 3, 'läs av igen') + glas(X[2], 60, 3) + linje(X[2], 26, X[2], 180, INK, 1, 'data-trad="1"') + klump9(X[2], 186, 20, 13, GRA, 'data-bit="1"') + avlas(X[2], 60);
  ut += steg6(384, 20, 4, 'volymen =') + txt(384, 104, '60 − 50 =', 'font-size="15"') + txt(384, 126, '10 cm³', 'font-size="16" font-weight="bold" data-svar="10"');
  S9.skriv(F9('c3'), W, HH, 'Fyra steg: ett mätglas med vatten till 50 kubikcentimeter, en metallbit sänks ner, vattnet står vid 60, och bitens volym är 10 kubikcentimeter.', ut);
}

// ---------- C4. Flyta och sjunka (struktur) ----------
// En bägare med vatten och ett tunt lager matolja överst. Korkbiten högt i oljeytan, isbiten med större delen under
// vattenytan, järnspiken på botten. Densiteten vid varje, med en linje till ämnet, och enheten överst.
const C4_6 = { cx: 118, top: 30, bot: 214, w: 170, olja: 84, vatten: 102 };
{
  const HH = 226, { cx, top, bot, w, olja, vatten } = C4_6, x1 = cx - w / 2, x2 = cx + w / 2;
  let ut = bagare9(cx, top, bot, w, vatten);
  ut += rekt(x1 + 1, olja, w - 2, vatten - olja, FARG9.olja, 'data-del="olja"') + linje(x1 + 1, vatten, x2 - 1, vatten, INK, 0.8, 'data-gransyta="1"');
  ut += rekt(cx - 66, olja - 14, 30, 18, VED, `rx="3" stroke="${INK}" stroke-width="1.2" data-foremal="kork" data-topp="${olja - 14}" data-botten="${olja + 4}"`);
  ut += rekt(cx + 4, vatten - 8, 32, 32, VATE, `rx="3" stroke="${INK}" stroke-width="1.2" data-foremal="is" data-topp="${vatten - 8}" data-botten="${vatten + 24}"`);
  ut += `  <path d="M${cx - 30} ${bot - 9}H${cx + 34}L${cx + 44} ${bot - 6.5}L${cx + 34} ${bot - 4}H${cx - 30}Z" fill="${GRA}" stroke="${INK}" stroke-width="1.1" data-foremal="spik" data-botten="${bot - 4}"/>\n` +
    rekt(cx - 34, bot - 14, 4, 15, GRA, `stroke="${INK}" stroke-width="1.1"`);
  // densiteterna
  ut += txt(252, 26, 'densitet (g/cm³)', 'font-size="14" font-weight="bold" text-anchor="start"');
  const L = [['kork 0,2', [cx - 36, olja - 8], 58], ['olja 0,92', [x2 - 10, (olja + vatten) / 2], 92], ['is 0,92', [cx + 36, vatten + 10], 124], ['vatten 1,0', [x2 - 10, 160], 160], ['järn 7,9', [cx + 44, bot - 6.5], 204]];
  for (const [t, p, y] of L) ut += linje(p[0] + 2, p[1], 246, y - 5, INK, 0.9, 'data-ledare="1"') + txt(252, y, t, `font-size="14" text-anchor="start" data-densitet="${t}"`);
  S9.skriv(F9('c4'), W, HH, 'En bägare med vatten och olja överst, där en korkbit och en isbit flyter och en järnspik ligger på botten, med densiteten för varje ämne.', ut);
}

// ---------- C5. Vattenmolekyler i is och i vatten (struktur, jämförelse) ----------
// Två lika stora rutor. Is: fyra sexkantiga ringar med sex vinklade molekyler var och ett tydligt tomt hål i mitten
// (Joachim 2026-12-16). Flytande vatten: fler molekyler, tätare och oordnade (slumpade lägen och vinklar).
const C5_6 = { y: 8, h: 186, x: [10, 230], w: 200, a: 28 };
{
  const HH = 222, { y, h, x, w, a } = C5_6, rnd = slump(66), IN = 15;
  let ut = '';
  // isen: fyra sexkantiga ringar (två gånger två), var och en med sex syreatomer i hörnen (kant a). I varje molekyl
  // ligger ett väte längs ringens kant mot nästa syre (motsols runt ringen) och det andra pekar ut från ringen
  // (104,5° från det första, åt det håll som är längst från ringens mitt). Hålet i mitten är tomt.
  const RINGAR = [[x[0] + 52, y + 49], [x[0] + 148, y + 49], [x[0] + 52, y + 137], [x[0] + 148, y + 137]];
  const vinkelTill = (p, q) => Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI;
  const ringar = RINGAR.map(c => { const O = Array.from({ length: 6 }, (_, k) => pa(c, a, k * 60));
    return { c, mol: O.map((o, k) => { const e = vinkelTill(o, O[(k + 1) % 6]);
      const v = [e + VINKEL / 2, e - VINKEL / 2].map(v0 => ({ v: v0, h2: pa(o, 10.5, v0 + (v0 > e ? VINKEL / 2 : -VINKEL / 2)) }))
        .sort((p, q) => Math.hypot(q.h2[0] - c[0], q.h2[1] - c[1]) - Math.hypot(p.h2[0] - c[0], p.h2[1] - c[1]))[0].v;
      return { o, v, nasta: O[(k + 1) % 6] }; }) }; });
  // minsta mellanrum mellan atomer i olika molekyler (kontrollen)
  const allaAt = ringar.flatMap((r, ri) => r.mol.flatMap((mo, k) => vattenGrupp(mo.o[0], mo.o[1], mo.v).map(at => ({ ...at, i: ri * 6 + k }))));
  let minGap = Infinity;
  for (let i = 0; i < allaAt.length; i++) for (let j = i + 1; j < allaAt.length; j++) if (allaAt[i].i !== allaAt[j].i) minGap = Math.min(minGap, Math.hypot(allaAt[i].x - allaAt[j].x, allaAt[i].y - allaAt[j].y) - RADIE[allaAt[i].typ] - RADIE[allaAt[j].typ]);
  ut += rekt(x[0], y, w, h, 'none', `rx="6" stroke="${INK}" stroke-width="1.6" data-ruta="is"`);
  ut += `  <g data-is="1" data-kant="${a}">\n` + ringar.map((r, ri) => `  <g data-ring="${ri + 1}" data-cx="${r2(r.c[0])}" data-cy="${r2(r.c[1])}">\n` + r.mol.map(mo => vatten8(mo.o[0], mo.o[1], mo.v)).join('') + '  </g>\n').join('') + '  </g>\n';
  const horn = ringar.flatMap(r => r.mol), bast = { min: minGap };
  // flytande vatten: fler molekyler, tätare, slumpade
  const n = 39;   // som i den förra versionen (Joachim 2026-12-16: behåll flytande vatten)
  const omr = [x[1] + IN, y + IN, x[1] + w - IN, y + h - IN];
  const pkt = placera(rnd, n, omr, (px, py, ut0) => ut0.every(q => Math.hypot(q.x - px, q.y - py) >= 22), (px, py, ut0) => Math.min(...ut0.map(q => Math.hypot(q.x - px, q.y - py)), 60) * 0.02 + rnd(), 'm6-c5 vatten');
  ut += rekt(x[1], y, w, h, 'none', `rx="6" stroke="${INK}" stroke-width="1.6" data-ruta="vatten"`);
  ut += `  <g data-flytande="1">\n` + pkt.map(p => vatten8(p.x, p.y, Math.floor(rnd() * 360))).join('') + '  </g>\n';
  ut += txt(x[0] + w / 2, y + h + 22, 'is', 'font-size="15" font-weight="bold"') + txt(x[1] + w / 2, y + h + 22, 'flytande vatten', 'font-size="15" font-weight="bold"');
  M6.c5 = { is: horn.length, vatten: pkt.length, min: bast.min, ringar };
  S9.skriv(F9('c5'), W, HH, 'Vattenmolekyler i is i ett öppet sexkantigt mönster med tomrum, bredvid tätare och oordnade vattenmolekyler i flytande vatten.', ut);
}

// ---------- C6. Vätebindningar (Fördjupning, struktur) ----------
// Fyra vattenmolekyler som kulor och pinnar (D5:s färger: syre rött, väte ljust; C5 i m5: vinkeln 104,5°), i en
// sicksack. En väteatom i varje molekyl pekar mot syreatomen i nästa; vätebindningen streckad. δ+ vid den väteatomen,
// δ− vid syreatomen den pekar mot. Namnet ”vätebindning” en gång, med en linje till den mittersta.
const C6_6 = { O: [[52, 132], [150, 84], [252, 136], [352, 88]], rO: 12, rH: 8, L: 28 };
{
  const HH = 196, { O, rO, rH, L } = C6_6;
  let ut = '';
  const vinkel = (p, q) => Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI;
  const mol = O.map((o, i) => {
    // donatorväte mot nästa syre; det andra vätet 104,5° bort, åt det håll som är bort från kedjan (växlar upp/ned)
    const g = i < O.length - 1 ? vinkel(o, O[i + 1]) : vinkel(O[i - 1], o) - 40;
    const s = i % 2 ? -1 : 1, g2 = g + s * VINKEL;
    return { o, h: [pa(o, L, g), pa(o, L, g2)], g }; });
  mol.forEach((m, i) => { ut += `  <g data-kulmodell="1" data-vinkel="${VINKEL}" data-molekyl="${i + 1}">\n` + m.h.map(h => linje(m.o[0], m.o[1], h[0], h[1], GRA, 4)).join('') +
    cirkel(m.o[0], m.o[1], rO, SYRE, INK, 1.2, 'data-atom="O"') + m.h.map((h, k) => cirkel(h[0], h[1], rH, VATE, INK, 1.2, `data-atom="H" data-donator="${k === 0 && i < 3 ? 1 : 0}"`)).join('') + '  </g>\n'; });
  for (let i = 0; i < 3; i++) { const h = mol[i].h[0], o = O[i + 1], g = vinkel(h, o), p = pa(h, rH + 3, g), q = pa(o, rO + 3, g + 180);
    ut += linje(p[0], p[1], q[0], q[1], INK, 1.6, `${STRECK9} data-vatebindning="${i + 1}"`);
    // δ+ vid vätet, δ− vid syret: på den sida av bindningen som är bort från molekylernas andra väte
    const n = [-Math.sin(rad(g)), Math.cos(rad(g))], sd = i % 2 ? -1 : 1;
    ut += txt(h[0] + sd * n[0] * 18, h[1] + sd * n[1] * 18 + 5, 'δ+', 'font-size="15" data-delta="+"') + txt(o[0] + sd * n[0] * 22 - Math.cos(rad(g)) * 4, o[1] + sd * n[1] * 22 + 5, 'δ−', 'font-size="15" data-delta="−"'); }
  { const h = mol[1].h[0], o = O[2], m = [(h[0] + o[0]) / 2, (h[1] + o[1]) / 2];
    ut += linje(m[0] + 3, m[1] + 6, 236, 176, INK, 0.9, 'data-ledare="1"') + txt(236, 190, 'vätebindning', 'font-size="15"'); }
  M6.c6 = { mol, O };
  S9.skriv(F9('c6'), W, HH, 'Fyra vattenmolekyler där väteatomen i en molekyl är bunden med en streckad vätebindning till syreatomen i nästa.', ut);
}

// ---------- D1. Vilka metaller som dras till en magnet (struktur) ----------
// Stavmagneten stående i mitten. Till vänster järn, kobolt, nickel och en stålspik med korta streck mot magneten; till
// höger aluminium, koppar, silver och guld som ligger kvar. Namnet under varje bit, färger som liknar metallen.
const D1_6 = { drar: [['järn', FARG9.jarn, 70, 64], ['kobolt', FARG9.kobolt, 158, 64], ['nickel', FARG9.nickel, 70, 150], ['stålspik', FARG9.stal, 158, 150]],
  kvar: [['aluminium', FARG9.aluminium, 282, 64], ['koppar', FARG9.koppar, 370, 64], ['silver', FARG9.silver, 282, 150], ['guld', FARG9.guld, 370, 150]] };
{
  const HH = 196, MX = 220;
  let ut = magnet9(MX, 30, 28, 128);
  const bit = (namn, farg, x, y, drar) => { let s = `  <g data-metall="${namn}" data-drar="${drar ? 1 : 0}">\n`;
    if (namn === 'stålspik') s += `  <path d="M${x - 26} ${y - 3}H${x + 18}L${x + 28} ${y}L${x + 18} ${y + 3}H${x - 26}Z" fill="${farg}" stroke="${INK}" stroke-width="1.1"/>\n` + rekt(x - 29, y - 9, 4, 18, farg, `stroke="${INK}" stroke-width="1.1"`);
    else if (namn === 'nickel' || namn === 'silver') s += `  <ellipse cx="${x}" cy="${y}" rx="17" ry="12" fill="${farg}" stroke="${INK}" stroke-width="1.2"/>\n`;
    else s += klump9(x, y, 34, 24, farg);
    // dragningen: tre korta streck på bitens sida mot magneten
    if (drar) for (const dy of [-7, 0, 7]) s += linje(x - (namn === 'stålspik' ? 44 : 34), y + dy, x - (namn === 'stålspik' ? 36 : 24), y + dy, INK, 1.4, 'data-drag="1"');
    return s + '  </g>\n' + txt(x, y + 32, namn, 'font-size="15"'); };
  for (const [n, f, x, y] of D1_6.drar) ut += bit(n, f, x, y, true);
  for (const [n, f, x, y] of D1_6.kvar) ut += bit(n, f, x, y, false);
  S9.skriv(F9('d1'), W, HH, 'En magnet med järn, kobolt, nickel och stål som dras till den, och aluminium, koppar, silver och guld som inte gör det.', ut);
}

// ---------- D2. Järn ur svavel (förlopp, steg 1–3) ----------
// Tre kolumner. 1: ett papper med grå järnfilspån (korta streck) och gult svavelpulver (prickar). 2: magneten (liggande,
// som i D1) förs över, med en pil. 3: filspånen sitter på magnetens ände, svavlet ligger kvar på papperet.
{
  const HH = 172, X = [74, 220, 366], PY = 140, rnd = slump(68);
  let ut = '';
  const papper = cx => `  <path d="M${cx - 62} ${PY + 14}L${cx - 48} ${PY - 12}H${cx + 62}L${cx + 48} ${PY + 14}Z" fill="${VATE}" stroke="${INK}" stroke-width="1.3" data-del="papper"/>\n`;
  const spar = Array.from({ length: 34 }, () => [rnd() * 80 - 40, rnd() * 16 - 8, rnd() * 180]);
  const sv = Array.from({ length: 38 }, () => [rnd() * 84 - 42, rnd() * 18 - 9]);
  const filspan = (x, y, g) => linje(x - 3 * Math.cos(rad(g)), y - 3 * Math.sin(rad(g)), x + 3 * Math.cos(rad(g)), y + 3 * Math.sin(rad(g)), KOL, 2, 'data-filspan="1"');
  const svavel = (x, y) => cirkel(x, y, 2.1, FARG9.svavel, INK, 0.5, 'data-svavel="1"');
  // 1
  ut += steg6(X[0], 18, 1, 'blandning') + `  <g data-steg-del="1">\n` + papper(X[0]) + sv.map(([dx, dy]) => svavel(X[0] + dx, PY + dy)).join('') + spar.map(([dx, dy, g]) => filspan(X[0] + dx, PY + dy, g)).join('') + '  </g>\n';
  // 2
  ut += steg6(X[1], 18, 2, 'för magneten över') + `  <g data-steg-del="2">\n` + papper(X[1]) + sv.map(([dx, dy]) => svavel(X[1] + dx, PY + dy)).join('') + spar.slice(8).map(([dx, dy, g]) => filspan(X[1] + dx, PY + dy, g)).join('');
  ut += magnet9(X[1] - 40, 74, 80, 24, false) + spar.slice(0, 8).map(([dx, , g], k) => filspan(X[1] - 30 + dx * 0.7, 96 + (k % 4) * 6, g)).join('') + pil(X[1] - 44, 50, X[1] + 44, 50, INK, 1.8, 'data-rorelse="1"') + '  </g>\n';
  // 3
  ut += steg6(X[2], 18, 3, 'järnet fastnar,') + txt(X[2], 36, 'svavlet blir kvar', 'font-size="14"') + `  <g data-steg-del="3">\n` + papper(X[2]) + sv.map(([dx, dy]) => svavel(X[2] + dx, PY + dy)).join('');
  ut += magnet9(X[2] - 40, 74, 80, 24, false) + spar.map(([dx, dy, g], k) => filspan(X[2] - 38 + (k % 12) * 3.4 + (k % 3), 89 + Math.floor(k / 12) * 4.5 + (k % 2) * 1.5, g)).join('') + '  </g>\n';
  ut += linje(147, 26, 147, HH - 6, INK, 1, 'data-del="delare"') + linje(293, 26, 293, HH - 6, INK, 1, 'data-del="delare"');
  S9.skriv(F9('d2'), W, HH, 'Tre steg: en blandning av grå järnfilspån och gult svavelpulver, en magnet förs över, och järnet fastnar på magneten medan svavlet ligger kvar.', ut);
}

// ---------- D3. De tre gasproven (struktur) ----------
// Tre provrör bredvid varandra med gasens namn ovanför och vad man ser under. Koldioxid: ett glasrör ner i grumligt
// kalkvatten (ljust med prickar), bubblor. Syrgas: en trästicka med låga i röret. Vätgas: en brinnande tändsticka vid
// mynningen och ”poff”.
{
  const HH = 238, X = [74, 220, 366], top = 52, bot = 186;
  let ut = '';
  const ror = (cx, tag) => `  <path d="M${cx - 17} ${top}V${bot - 15}A15 15 0 0 0 ${cx + 15} ${bot - 15}V${top}" fill="none" stroke="${INK}" stroke-width="1.8" ${tag}/>\n` +
    `  <path d="M${cx - 20} ${top - 2}H${cx - 14}M${cx + 12} ${top - 2}H${cx + 18}" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>\n`;
  // koldioxid
  { const cx = X[0] - 1, ny = 116;
    ut += `  <g data-gasprov="koldioxid">\n` + `  <path d="M${cx - 15} ${ny}V${bot - 15}A15 15 0 0 0 ${cx + 15} ${bot - 15}V${ny}Z" fill="${VATE}" data-kalkvatten="grumligt"/>\n`;
    for (const [dx, dy] of [[-8, 130], [5, 138], [-3, 150], [9, 158], [-9, 164], [2, 172], [7, 124], [-5, 178]]) ut += cirkel(cx + dx, dy, 1.6, KALK, KALK, 0.5, 'data-grums="1"');
    ut += ror(cx, '') + `  <path d="M${cx + 50} 32H${cx + 4}V${bot - 26}" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>\n  <path d="M${cx + 50} 32H${cx + 4}V${bot - 26}" fill="none" stroke="${VATE}" stroke-width="2.4" stroke-linejoin="round" data-del="glasror"/>\n`;
    for (const [dx, y, r] of [[2, 150, 3], [-2, 136, 2.6], [3, 124, 2.2]]) ut += cirkel(cx + dx, y, r, VATE, INK, 0.9, 'data-bubbla="1"');
    ut += '  </g>\n'; }
  // syrgas: stickan snett ner i röret, lågan vid änden
  { const cx = X[1];
    ut += `  <g data-gasprov="syrgas">\n` + ror(cx, '') + linje(cx + 40, 14, cx - 2, 120, VED, 4.5, 'data-del="sticka"') + flamma9(cx - 4, 140, 30, 'data-flammar="1"') + '  </g>\n'; }
  // vätgas: tändstickan vid mynningen och ”poff”
  { const cx = X[2];
    ut += `  <g data-gasprov="vatgas">\n` + ror(cx, '') + linje(cx + 46, 30, cx + 16, 44, VED, 3.5, 'data-del="tandsticka"') + flamma9(cx + 12, 46, 18) + txt(cx - 28, 52, 'poff', 'font-size="16" font-style="italic" font-weight="bold" text-anchor="end" data-poff="1"') + '  </g>\n'; }
  [['koldioxid', 'kalkvattnet grumlas'], ['syrgas', 'stickan flammar upp'], ['vätgas', 'en liten smäll']].forEach(([gas, under], i) => {
    ut += txt(X[i], i === 0 ? 14 : 14, gas, `font-size="15" font-weight="bold" data-gas="${gas}"`) + txt(X[i], bot + 26, under, `font-size="14" data-under="${gas}"`); });
  S9.skriv(F9('d3'), W, HH, 'Tre provrör: koldioxid gör kalkvatten grumligt, en glödande trästicka flammar upp i syrgas, och vätgas ger en liten smäll när en tändsticka hålls vid mynningen.', ut);
}

// ---------- Kontroll av delkapitel m6, räknat ur de skrivna filerna ----------
{
  const las9 = id => S9.las(F9(id)), antal = (t, re) => (t.match(re) || []).length;
  const TILL9 = new Set([INK, SIGN, VATE, GRA, KALK, SYRE, KOL, VATSKA, GUL, VED, KVAVE, ...Object.values(FARG9), '#ffffff', 'none'].map(s => s.toLowerCase()));
  const ID9 = ['a1', 'a2', 'b1', 'b2', 'b3', 'b4', 'b5', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'd1', 'd2', 'd3'];
  for (const id of ID9) {
    const s = las9(id), namn = 'm6-' + id.toUpperCase(), vb = s.match(/viewBox="0 0 (\d+) (\d+)"/);
    kolla(`${namn} mått`, +vb[1] === W && +vb[2] <= 250, `${vb[1]} × ${vb[2]}`);
    const fs = [...s.matchAll(/font-size="([\d.]+)"/g)].map(m => +m[1]);
    kolla(`${namn} minsta text`, Math.min(...fs) >= MINTEXT, `${Math.min(...fs)} enheter`);
    const farg = [...s.matchAll(/(?:fill|stroke)="([^"]+)"/g)].map(m => m[1].toLowerCase()), utanfor = [...new Set(farg.filter(f => !TILL9.has(f)))];
    kolla(`${namn} palett`, !utanfor.length, utanfor.length ? 'utanför: ' + utanfor.join(', ') : `${new Set(farg).size} färger, alla i paletten`);
    kolla(`${namn} platt`, !/<image\b/.test(s) && !/<(linearGradient|radialGradient|filter|pattern|clipPath)\b|opacity=/.test(s), 'inga gradienter, filter, urklipp, bilder eller genomskinlighet');
  }
  { const s = las9('a1'), st = [1, 2, 3].every(n => antal(s, new RegExp(`data-steg-del="${n}" data-pulver="[AB]"`, 'g')) === 2 && new RegExp(`data-steg="${n}"`).test(s));
    kolla('m6-A1 stegen', st && /data-pulver="A" data-lampa="tand"/.test(s) && /data-pulver="B" data-lampa="slackt"/.test(s) && /data-pulver="A" data-sked="vitt"/.test(s) && /data-pulver="B" data-sked="brunt"/.test(s) && antal(s, /data-strale=/g) > 0 && !/data-strale/.test(s.split('data-lampa="slackt"')[1].split('data-steg-del="3"')[0]),
      'steg 1–3 i kolumnerna A och B; lampan tänd vid A, släckt vid B; A vitt och B brunt i skeden'); }
  { const s = las9('a2'), o = [...s.matchAll(/data-del="([^"]+)" data-ordning="(\d)"/g)].map(m => m[1]).join(', ');
    kolla('m6-A2 delarna', o === A2_6.map(a => a[0]).join(', '), o); }
  { const s = las9('b1'), del = f => (s.split(`data-form="${f}"`)[1] || '').split('data-form=')[0], n = f => antal(del(f), /data-partikel="1"/g);
    kolla('m6-B1 formerna', n('fast') === 20 && n('flytande') === 21 && n('gas') === 6 && antal(del('fast'), /data-vibration/g) > 0 && antal(del('flytande'), /<line[^>]*data-rorelse="9"/g) === 6 && antal(del('gas'), /<line[^>]*data-rorelse="18"/g) === 6 && !/data-vatten/.test(s),
      `fast ${n('fast')} i mönster med vibrationsstreck, flytande ${n('flytande')} med korta pilar, gas ${n('gas')} med längre pilar; inga vattenmolekyler`); }
  { const s = las9('b2'), upp = [...s.matchAll(/<line[^>]*data-varme="upp" data-namn="([^"]+)"/g)].map(m => m[1]).sort().join(', '), av = [...s.matchAll(/<line[^>]*data-varme="av" data-namn="([^"]+)"/g)].map(m => m[1]).sort().join(', ');
    const f = t => (s.match(new RegExp(`<line[^>]*data-varme="${t}"[^>]*>`, 'g')) || []).every(l => l.includes(`stroke="${t === 'upp' ? VARM9 : KALL9}"`));
    kolla('m6-B2 övergångarna', upp === 'förångas, smälta, sublimera' && av === 'kondensera, stelna, utan namn' && f('upp') && f('av') && /tar upp värme/.test(s) && /avger värme/.test(s) && /\(frost\)/.test(s),
      `tar upp värme (rött): ${upp}; avger värme (blått): ${av}, ”(frost)”; förklaringen under`); }
  // vattnet vinklat (B3, C5)
  for (const id of ['b3', 'c5']) { const s = las9(id); let ok = true, n = 0;
    for (const m of s.matchAll(/<g data-vatten="1"[\s\S]*?\n  <\/g>/g)) { n++; const c = [...m[0].matchAll(/cx="([\d.-]+)" cy="([\d.-]+)" r="([\d.]+)"/g)].map(x => x.slice(1).map(Number)), O = c.find(x => x[2] === 8.5), H = c.filter(x => x[2] === 5.5);
      const v = Math.abs(Math.atan2(H[0][1] - O[1], H[0][0] - O[0]) - Math.atan2(H[1][1] - O[1], H[1][0] - O[0])) * 180 / Math.PI; if (Math.abs(Math.min(v, 360 - v) - VINKEL) > 0.5) ok = false; }
    kolla(`m6-${id.toUpperCase()} vattnet vinklat`, ok && n > 0, `${n} vattenmolekyler, alla med 104,5°`); }
  { const s = las9('b3'), k = s.split('data-sida="kokning"')[1] || '';
    kolla('m6-B3 avdunstning och kokning', antal(s, /data-lamnar="1"/g) === 3 && antal(k, /data-bubbla="1"/g) >= 8 && /bara från ytan/.test(s) && /i hela vätskan/.test(s), `3 molekyler lämnar ytan; ${antal(k, /data-bubbla="1"/g)} bubblor i hela vätskan`); }
  { const s = las9('b4'), v = [...s.matchAll(/data-varde="(\d)" data-y="([\d.]+)"/g)].map(m => [+m[1], +m[2]]), rad = [0, 3, 6].map(i => v.slice(i, i + 3));
    const k = B4_6.rader.map(r => r[2]), steg = (k[0] - k[1]) / (k[1] - k[2]);
    kolla('m6-B4 skalorna', antal(s, /data-termometer="1"/g) === 3 && rad.every(r => r.length === 3 && new Set(r.map(x => x[1])).size === 1) && /212 °F/.test(s) && /−460 °F/.test(s) && /373 K/.test(s) && Math.abs(steg - 100 / 273) < 0.001,
      'tre termometrar; varje linje på samma höjd i alla tre; 100/273 °C mellan linjerna som i kelvin'); }
  { const s = las9('b5'), p = [...s.matchAll(/data-plata="(\d+)"[^>]*/g)], y = t => r2(B5_6.yT(t));
    kolla('m6-B5 kurvan', p.length === 2 && new RegExp(`y1="${y(0)}" x2="[\\d.]+" y2="${y(0)}" stroke="${SIGN}"`).test(s) && new RegExp(`y1="${y(100)}" x2="[\\d.]+" y2="${y(100)}" stroke="${SIGN}"`).test(s) && /is smälter/.test(s) && /vatten kokar/.test(s) && !/data-tick="[^-01]/.test(s.split('data-axel="tid"')[1] || ''),
      'vågrätt vid 0 °C (is smälter) och 100 °C (vatten kokar); inga siffror på tidsaxeln'); }
  { const s = las9('c1'), p = [...s.matchAll(/data-smaltpunkt="(-?\d+)" data-y="([\d.]+)"/g)].map(m => [+m[1], +m[2]]);
    const ok = p.length === 5 && p.every(([t, y]) => Math.abs(y - M6.c1.yT(t)) < 0.01), sort = [...s.matchAll(/data-sort="([^"]+)"/g)].map(m => m[1]).join(', ');
    kolla('m6-C1 smältpunkterna', ok && sort === 'metall, salt, molekyler, metall, molekyler' && /data-rumstemperatur/.test(s), `fem punkter i rätt skala (−273 till 1 600 °C); sorterna ${sort}; rumstemperaturen streckad`); }
  { const s = las9('c2'), m = [...s.matchAll(/data-massa="(\w+|järn)">([^<]+)</g)].map(x => `${x[1]} ${x[2]}`).join(', ');
    kolla('m6-C2 kuberna', antal(s, /data-kub="[^"]+" data-sida="38"/g) === 5 && antal(s, />1 cm³</g) === 5 && m === 'vatten 1 g, aluminium 2,7 g, järn 7,9 g, bly 11,3 g, guld 19,3 g', `fem lika stora kuber; ${m}`); }
  { const s = las9('c3'), v = [...s.matchAll(/data-matglas="(\d)" data-volym="(\d+)"/g)].map(m => m[2]).join(',');
    kolla('m6-C3 stegen', [1, 2, 3, 4].every(n => new RegExp(`data-steg="${n}"`).test(s)) && v === '50,50,60' && /data-avlasning="50"/.test(s) && /data-avlasning="60"/.test(s) && /60 − 50 =/.test(s) && /data-svar="10"/.test(s), `steg 1–4; vattnet ${v} cm³; 60 − 50 = 10 cm³`); }
  { const s = las9('c4'), f = n => { const m = s.match(new RegExp(`data-foremal="${n}"(?: data-topp="([\\d.]+)")? data-botten="([\\d.]+)"`)); return m && { topp: +m[1], botten: +m[2] }; };
    const k = f('kork'), is = f('is'), sp = f('spik'), o = C4_6;
    kolla('m6-C4 flyta och sjunka', k.botten < o.vatten && k.topp < o.olja && (o.vatten - is.topp) < (is.botten - o.vatten) && sp.botten > o.bot - 6 && antal(s, /data-densitet=/g) === 5,
      'korken högt i oljeytan, isen med större delen under vattenytan, spiken på botten; fem densiteter'); }
  { const { ringar } = M6.c5, H = (o, v) => [pa(o, 10.5, v - VINKEL / 2), pa(o, 10.5, v + VINKEL / 2)];
    const ok = ringar.length === 4 && ringar.every(r => r.mol.length === 6 && r.mol.every(mo => { const [h1, h2] = H(mo.o, mo.v), d = p => Math.hypot(p[0] - r.c[0], p[1] - r.c[1]);
      const mot = [h1, h2].find(hh => Math.abs(Math.atan2(hh[1] - mo.o[1], hh[0] - mo.o[0]) - Math.atan2(mo.nasta[1] - mo.o[1], mo.nasta[0] - mo.o[0])) < 0.01), ut0 = [h1, h2].find(hh => hh !== mot);
      return mot && d(ut0) > d(mo.o); }));
    const hal = Math.min(...ringar.flatMap(r => r.mol.flatMap(mo => H(mo.o, mo.v).map(hh => Math.hypot(hh[0] - r.c[0], hh[1] - r.c[1]) - 5.5)).concat(r.mol.map(mo => Math.hypot(mo.o[0] - r.c[0], mo.o[1] - r.c[1]) - 8.5))));
    kolla('m6-C5 is och vatten', ok && M6.c5.vatten > M6.c5.is && M6.c5.min > 2 && hal > 15, `is: 4 ringar med 6 molekyler, ett väte längs kanten mot nästa syre och ett utåt; tomt hål med radie ${r2(hal)}; flytande ${M6.c5.vatten}; minsta mellanrum ${r2(M6.c5.min)}`); }
  { const s = las9('c6'), { mol, O } = M6.c6;
    const pekar = mol.slice(0, 3).every((m, i) => { const h = m.h[0], g1 = Math.atan2(h[1] - m.o[1], h[0] - m.o[0]), g2 = Math.atan2(O[i + 1][1] - m.o[1], O[i + 1][0] - m.o[0]); return Math.abs(g1 - g2) < 0.01; });
    const vink = mol.every(m => { const a = Math.atan2(m.h[0][1] - m.o[1], m.h[0][0] - m.o[0]) - Math.atan2(m.h[1][1] - m.o[1], m.h[1][0] - m.o[0]), v = Math.abs(a * 180 / Math.PI); return Math.abs(Math.min(v, 360 - v) - VINKEL) < 0.5; });
    kolla('m6-C6 vätebindningarna', pekar && vink && antal(s, /data-vatebindning=/g) === 3 && antal(s, /data-delta="\+"/g) === 3 && antal(s, /data-delta="−"/g) === 3 && /vätebindning</.test(s),
      'fyra vinklade molekyler; väte pekar mot nästa syre; tre streckade vätebindningar med δ+ och δ−'); }
  { const s = las9('d1'), d = [...s.matchAll(/data-metall="([^"]+)" data-drar="1"/g)].map(m => m[1]).join(', '), k = [...s.matchAll(/data-metall="([^"]+)" data-drar="0"/g)].map(m => m[1]).join(', ');
    kolla('m6-D1 metallerna', d === 'järn, kobolt, nickel, stålspik' && k === 'aluminium, koppar, silver, guld' && antal(s, /data-drag="1"/g) === 12, `dras: ${d}; ligger kvar: ${k}`); }
  { const s = las9('d2'), del = n => (s.split(`data-steg-del="${n}"`)[1] || '').split('data-steg-del=')[0], f = n => antal(del(n), /data-filspan="1"/g), sv = n => antal(del(n), /data-svavel="1"/g);
    kolla('m6-D2 stegen', [1, 2, 3].every(n => new RegExp(`data-steg="${n}"`).test(s)) && f(1) === f(3) && sv(1) === sv(3) && /data-magnet/.test(del(2)) && /data-magnet/.test(del(3)),
      `steg 1–3; ${f(1)} filspån och ${sv(1)} svavelkorn; i steg 3 sitter filspånen på magneten och svavlet ligger kvar`); }
  { const s = las9('d3'); kolla('m6-D3 gasproven', ['koldioxid', 'syrgas', 'vatgas'].every(g => s.includes(`data-gasprov="${g}"`)) && /data-kalkvatten="grumligt"/.test(s) && /data-flammar="1"/.test(s) && /data-poff="1"/.test(s) && ['kalkvattnet grumlas', 'stickan flammar upp', 'en liten smäll'].every(t => s.includes(`>${t}<`)),
      'koldioxid i grumligt kalkvatten, stickan flammar upp i syrgas, poff vid vätgas; texterna under'); }
}
// ===== m6 slut =====

// ===== m7 början =====
// =====================================================================================================================
// Kapitel 1 Materia, delkapitel 7 "Rena ämnen och blandningar" (arbetsordern Kap1-D7-A-C, 2026-12-16): figurerna m7-a1..c4.
//   m7-a1 grundämne, kemisk förening och blandning · m7-a2 indelningen av ämnen · m7-a3 ren metall och legering
//   m7-b1 socker löses i vatten (förlopp 1–3) · m7-b2 omättad och mättad lösning · m7-b3 lika löser lika
//   m7-b4 löslighetskurvor (Fördjupning, diagram) · m7-c1 en suspension får stå (förlopp 1–3)
//   m7-c2 lösning, suspension och emulsion · m7-c3 emulgeringsmedel runt en oljedroppe · m7-c4 diskmedel tar bort fett
//   (förlopp 1–4).
// Ordern: vattenmolekylen vinklad med D5:s atomfärger; partiklar i förstorade rutor som m6-b1 och m6-c5, med en tunn
// linje från en liten utsnittsring i bägaren (som m1-a1) till rutan; bägare och vätskor som m6-c4; grumlig vätska med
// prickar; emulgeringsmedlets molekyl med ett runt huvud i signaturfärg och en svans i textfärg, samma i C3 och C4;
// ingen genomskinlighet. Färger utöver paletten (rapporteras): sand och lera (nya), tenn som m6:s stål.
// =====================================================================================================================
const UT10 = path.join(__dirname, '..', 'kapitel', 'materia', 'delkapitel', 'rena-amnen-och-blandningar', 'img');
const S10 = skrivare(UT10), F10 = id => `m7-${id}.svg`;
const M7 = {};   // lägen som kontrollerna behöver
const SAND10 = '#d9bf8c', LERA10 = '#8f6440', OLJA10 = FARG9.olja, TENN10 = FARG9.stal;
const RSOCKER = 10;   // sockermolekylen: en sexkant (ordern), vit som sexhörningen i m1-b1

const sexkant10 = (x, y, r = RSOCKER, tag = '') => `  <polygon points="${[0, 1, 2, 3, 4, 5].map(k => { const a = rad(60 * k - 90); return r2(x + r * Math.cos(a)) + ',' + r2(y + r * Math.sin(a)); }).join(' ')}" fill="${VATE}" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round" data-socker="1" ${tag}/>\n`;
const ruta10 = (x, y, w, h, tag = '') => rekt(x, y, w, h, 'none', `rx="6" stroke="${INK}" stroke-width="1.6" data-forstoring="1" ${tag}`);
// utsnittet i bägaren (en liten ring, som m1-a1) och en tunn linje till den förstorade rutans överkant
const utsnitt10 = (x, y, tx, ty) => cirkel(x, y, 6, 'none', INK, 1.2, 'data-del="utsnitt"') + linje(x + (tx - x) * 6 / Math.hypot(tx - x, ty - y), y + (ty - y) * 6 / Math.hypot(tx - x, ty - y), tx, ty, INK, 1, 'data-del="forstoringslinje"');
// grumlig vätska: små prickar utan kontur (lera) eller med tunn kontur (olja)
const prickar10 = (rnd, n, omr, farg, r, kontur = 'none', tag = '') => Array.from({ length: n }, () => cirkel(omr[0] + (omr[2] - omr[0]) * rnd(), omr[1] + (omr[3] - omr[1]) * rnd(), r, farg, kontur, kontur === 'none' ? 0 : 0.5, `data-prick="1" ${tag}`)).join('');
// vattenmolekyler i en ruta: varje ny molekyl (läge och vridning) väljs bland tio som inte krockar, den som ligger längst
// från de andra; hinder är cirklar {x, y, r} (sexkanter, korn, droppar). Mellanrum minst 2 mellan atomer.
function vattenIRuta10(rnd, n, omr, hinder, namn, krock = null) {
  const ut = [], atomer = hinder.map(h => ({ x: h.x, y: h.y, r: h.r }));
  for (let i = 0; i < n; i++) {
    const kand = [];
    for (let f = 0; kand.length < 10 && f < 80000; f++) {
      const x = omr[0] + 8 + (omr[2] - omr[0] - 16) * rnd(), y = omr[1] + 8 + (omr[3] - omr[1] - 16) * rnd(), v = rnd() * 360;
      const at = vattenGrupp(x, y, v).map(a => ({ x: a.x, y: a.y, r: RADIE[a.typ] }));
      if (at.some(a => a.x - a.r < omr[0] + 3 || a.x + a.r > omr[2] - 3 || a.y - a.r < omr[1] + 3 || a.y + a.r > omr[3] - 3)) continue;
      if (at.some(a => atomer.some(b => Math.hypot(a.x - b.x, a.y - b.y) < a.r + b.r + 2))) continue;
      if (krock && at.some(krock)) continue;
      kand.push({ x, y, v, at, d: Math.min(...ut.map(q => Math.hypot(q.x - x, q.y - y)), ...hinder.map(h => Math.hypot(h.x - x, h.y - y) - h.r + 8), 80) });
    }
    if (!kand.length) throw new Error(`${namn}: vattenmolekyl ${i + 1} ryms inte`);
    kand.sort((a, b) => b.d - a.d); ut.push(kand[0]); atomer.push(...kand[0].at);
  }
  return ut;
}
const minGap10 = grupper => { let m = Infinity; for (let i = 0; i < grupper.length; i++) for (let j = i + 1; j < grupper.length; j++) for (const a of grupper[i]) for (const b of grupper[j]) m = Math.min(m, Math.hypot(a.x - b.x, a.y - b.y) - a.r - b.r); return m; };
const vattenAtomer10 = w => vattenGrupp(w.x, w.y, w.v).map(a => ({ x: a.x, y: a.y, r: RADIE[a.typ] }));
// emulgeringsmedlets molekyl (C3, C4): ett runt huvud (r 6) och en sicksackad svans (16 lång) inåt, mot g + 180°
const MOL10 = { rh: 6, L: 16, amp: 2.4, n: 4 };
function molekyl10(x, y, g, tag = '') {   // (x, y) huvudets mitt; svansen går från huvudets kant åt motsatt håll mot g
  const { rh, L, amp, n } = MOL10, ux = -Math.cos(rad(g)), uy = -Math.sin(rad(g)), nx = -uy, ny = ux;
  const p0 = [x + ux * rh, y + uy * rh], pts = [p0];
  for (let k = 1; k <= n; k++) { const t = k * L / n, s = k === n ? 0 : (k % 2 ? amp : -amp); pts.push([p0[0] + ux * t + nx * s, p0[1] + uy * t + ny * s]); }
  const slut = pts[pts.length - 1];
  return `  <g data-emulgator="1" data-huvud="${r2(x)},${r2(y)}" data-svansslut="${r2(slut[0])},${r2(slut[1])}" ${tag}>\n` +
    `  <path d="M${pts.map(p => r2(p[0]) + ' ' + r2(p[1])).join('L')}" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" data-svans="${L}"/>\n` +
    cirkel(x, y, rh, SIGN, INK, 1, `data-huvudet="${rh}"`) + '  </g>\n';
}
// en droppe (cirkel) med molekyler runt om: huvudena precis utanför ytan, svansarna in i droppen
const droppeMed10 = (c, R, n, g0 = 0, tag = '') => Array.from({ length: n }, (_, k) => { const g = g0 + k * 360 / n; return molekyl10(c[0] + (R + MOL10.rh) * Math.cos(rad(g)), c[1] + (R + MOL10.rh) * Math.sin(rad(g)), g, tag); }).join('');

// ---------- A1. Grundämne, kemisk förening och blandning (struktur) ----------
// Tre lika stora rutor. Grundämne: järnatomer (en färg) tätt i ett mönster. Kemisk förening: likadana vinklade
// vattenmolekyler. Blandning: grupper av järnatomer och svavelatomer om vartannat, utan bindningar och utan kontakt.
const A1_7 = { x: [4, 152, 300], y: 6, s: 136, r: 9.5 };
{
  const { x, y, s, r } = A1_7, HH = 176, rnd = slump(71);
  let ut = '';
  // grundämne: sju rader, 6 och 5 om vartannat, kant i kant
  const fe = [];
  for (let rr = 0; rr < 7; rr++) for (let k = 0; k < (rr % 2 ? 5 : 6); k++) fe.push([x[0] + 20.5 + k * 19 + (rr % 2 ? 9.5 : 0), y + 19 + rr * 16.5]);
  ut += rekt(x[0], y, s, s, 'none', `rx="6" stroke="${INK}" stroke-width="1.6" data-ruta="grundamne"`);
  ut += `  <g data-del="grundamne">\n` + fe.map(([px, py]) => cirkel(px, py, r, FARG9.jarn, INK, 1.1, 'data-atom="Fe"')).join('') + '  </g>\n';
  // kemisk förening: vattenmolekyler
  const vat = vattenIRuta10(rnd, 11, [x[1], y, x[1] + s, y + s], [], 'm7-a1 förening');
  ut += rekt(x[1], y, s, s, 'none', `rx="6" stroke="${INK}" stroke-width="1.6" data-ruta="forening"`);
  ut += `  <g data-del="forening">\n` + vat.map(w => vatten8(w.x, w.y, w.v)).join('') + '  </g>\n';
  // blandning: sex grupper med fyra atomer, järn och svavel om vartannat (3 × 2), lite vridna
  const GRUPP = [[-9.5, 0], [9.5, 0], [0, -16.5], [0, 16.5]], VRID = [12, -20, 35, -8, 25, -30];
  const grupper = [];
  [0, 1].forEach(rr => [0, 1, 2].forEach(k => { const amne = (rr + k) % 2 ? 'S' : 'Fe', cx = x[2] + 26 + k * 42, cy = y + 36 + rr * 64, v = rad(VRID[rr * 3 + k]);
    grupper.push({ amne, at: GRUPP.map(([u, w]) => ({ x: cx + u * Math.cos(v) - w * Math.sin(v), y: cy + u * Math.sin(v) + w * Math.cos(v), r })) }); }));
  ut += rekt(x[2], y, s, s, 'none', `rx="6" stroke="${INK}" stroke-width="1.6" data-ruta="blandning"`);
  ut += `  <g data-del="blandning">\n` + grupper.map(g => g.at.map(a => cirkel(a.x, a.y, r, g.amne === 'Fe' ? FARG9.jarn : FARG9.svavel, INK, 1.1, `data-atom="${g.amne}"`)).join('')).join('') + '  </g>\n';
  ['grundämne', 'kemisk förening', 'blandning'].forEach((t, i) => { ut += txt(x[i] + s / 2, y + s + 24, t, 'font-size="15" font-weight="bold"'); });
  M7.a1 = { vat: vat.map(vattenAtomer10), grupper, fe };
  S10.skriv(F10('a1'), W, HH, 'Tre rutor: ett grundämne med bara en sorts atomer, en kemisk förening med likadana vattenmolekyler, och en blandning med två sorters partiklar.', ut);
}

// ---------- A2. Indelningen av ämnen (struktur) ----------
// Två kolumner (rena ämnen, blandningar), punkterna under varandra som m6-a2: punkt i signaturfärg, namnet i fetstil och
// exemplen på raden under. En tunn lodrät linje mellan kolumnerna.
const A2_7 = [{ x: 8, rubrik: 'rena ämnen', delar: [['grundämnen', ['guld, kol']], ['kemiska föreningar', ['koksalt, socker, vatten']]] },
  { x: 232, rubrik: 'blandningar', delar: [['homogena', ['saltvatten, kranvatten,', 'luft, mässing']], ['heterogena', ['sand och vatten,', 'olja och vatten, granit']]] }];
{
  const HH = 172;
  let ut = linje(220, 6, 220, HH - 6, INK, 1, 'data-del="delare"');
  for (const k of A2_7) {
    ut += txt(k.x, 22, k.rubrik, `font-size="16" font-weight="bold" text-anchor="start" data-rubrik="${k.rubrik}"`);
    let y = 54;
    k.delar.forEach(([namn, ex], i) => {
      ut += cirkel(k.x + 4, y - 5, 4, SIGN, INK, 0.8, 'data-punkt="1"') + txt(k.x + 16, y, namn, `font-size="15" font-weight="bold" text-anchor="start" data-del="${namn}" data-kolumn="${k.rubrik}"`);
      ex.forEach((e, j) => { ut += txt(k.x + 16, y + 19 + j * 18, e, 'font-size="14" text-anchor="start" data-exempel="1"'); });
      y += 19 + ex.length * 18 + 16;
    });
  }
  S10.skriv(F10('a2'), W, HH, 'Indelning av ämnen: rena ämnen delas in i grundämnen och kemiska föreningar, blandningar i homogena och heterogena, med exempel på varje.', ut);
}

// ---------- A3. Ren metall och legering (struktur, jämförelse) ----------
// Samma ritsätt som m5-d3: positiva metalljoner (r 10, +) i tre raka lager och fria elektroner (prickar). Pilen går i
// glidplanet mellan det översta och mittersta lagret: i koppar hela vägen förbi lagret, i brons stoppas den av en större
// tennatom (r 15) som sticker upp i glidplanet. De fria elektronerna ligger i luckorna mellan de två nedre lagren, så att
// pilen har fritt i glidplanet.
const A3_7 = { PW: 220, D: 28, RY: 28, X0: 40, Y0: 52, r: 10, rT: 15, tenn: [[0, 5], [1, 3], [2, 1]] };
{
  const { PW, D, RY, X0, Y0, r, rT, tenn } = A3_7, HH = 182;
  let ut = linje(PW, 8, PW, HH - 8, INK, 0.8, 'data-del="delare"');
  for (const [i, typ] of [[0, 'koppar'], [1, 'brons']]) {
    const px = i * PW, glid = Y0 + RY / 2;
    ut += `  <g data-metall="${typ}">\n` + txt(px + PW / 2, 22, typ, 'font-size="15" font-weight="bold"');
    for (let k = 0; k < 5; k++) ut += fri8(px + X0 + D / 2 + k * D, Y0 + RY + RY / 2);
    const tennHar = typ === 'brons' ? tenn : [];
    for (let rr = 0; rr < 3; rr++) for (let c = 0; c < 6; c++) {
      const t = tennHar.some(([a, b]) => a === rr && b === c);
      ut += jon8(px + X0 + c * D, Y0 + rr * RY, t ? rT : r, '+', { fyll: t ? TENN10 : JP, tag: `data-lager="${rr}" data-atomslag="${t ? 'tenn' : 'koppar'}"` });
    }
    const x2 = typ === 'brons' ? px + X0 + 3 * D - Math.sqrt(Math.max(0, rT * rT - (Y0 + RY - glid) ** 2)) - 1.5 : px + PW - 10;
    ut += pil(px + 12, glid, x2, glid, INK, 1.8, `data-glidpil="${typ}" data-slut="${r2(x2)}"`);
    ut += txt(px + PW / 2, HH - 14, typ === 'koppar' ? 'lagren kan glida' : 'lagren fastnar', 'font-size="15"');
    if (typ === 'brons') { const tx = px + X0 + D, ty = Y0 + 2 * RY; ut += linje(tx + 11, ty + 11, tx + 22, ty + 22, INK, 0.9, 'data-ledare="tenn"') + txt(tx + 25, ty + 27, 'tennatom', 'font-size="14" text-anchor="start"'); }
    ut += '  </g>\n';
  }
  S10.skriv(F10('a3'), W, HH, 'Till vänster koppar, där lager av lika stora metalljoner kan glida. Till höger brons, där större tennatomer hindrar lagren från att glida.', ut);
}

// ---------- B1. Socker löses i vatten (förlopp, steg 1–3) ----------
// Tre glas med en förstorad ruta under varje och en linje från en utsnittsring i glaset. Sockermolekylen en vit sexkant,
// vattnet vinklade molekyler. Lika många sockermolekyler (7) och vattenmolekyler (10) i alla tre rutorna. 1: sockret i en
// bit (4 + 3 kant i kant) längst ned. 2: den övre raden har lossnat och ligger bland vattnet. 3: alla utspridda.
const B1_7 = { X: [74, 220, 366], gt: 40, gb: 96, gw: 54, by: 108, bw: 136, bh: 112, NS: 7, NV: 8 };
{
  const { X, gt, gb, gw, by, bw, bh, NS, NV } = B1_7, HH = 250, rnd = slump(72), DS = 18.6;
  let ut = '';
  const rutor = X.map((cx, i) => {
    const x0 = cx - bw / 2, omr = [x0, by, x0 + bw, by + bh];
    const bit = [...[0, 1, 2, 3].map(k => ({ x: cx + (k - 1.5) * DS, y: by + bh - 15, rad: 0 })), ...[0, 1, 2].map(k => ({ x: cx + (k - 1) * DS, y: by + bh - 15 - 16.1, rad: 1 }))];
    let socker;
    if (i === 0) socker = bit;
    else if (i === 1) {
      const kvar = bit.filter(s => s.rad === 0);
      const lossa = placera(rnd, NS - kvar.length, [x0 + 16, by + 18, x0 + bw - 16, by + bh - 40],
        (px, py, u) => [...kvar, ...u].every(s => Math.hypot(s.x - px, s.y - py) >= 2 * RSOCKER + 14) && py < by + bh - 36,
        (px, py, u) => -Math.abs(py - (by + bh - 52)) * 0.3 + Math.min(...[...u].map(s => Math.hypot(s.x - px, s.y - py)), 60), 'm7-b1 ruta 2');
      socker = [...kvar, ...lossa];
    } else socker = [[40, 24], [96, 22], [22, 57], [68, 55], [114, 58], [42, 90], [95, 88]].map(([u, v]) => ({ x: x0 + u + (rnd() - 0.5) * 6, y: by + v + (rnd() - 0.5) * 6 }));   // jämnt: 2 + 3 + 2
    const vat = vattenIRuta10(rnd, NV, omr, socker.map(s => ({ x: s.x, y: s.y, r: RSOCKER })), `m7-b1 ruta ${i + 1}`);
    return { cx, x0, socker, vat };
  });
  const ETIKETT = [['sockerbit', 'i vatten'], ['molekylerna', 'lossnar'], ['jämnt', 'fördelat']];
  rutor.forEach((rr, i) => {
    const { cx, x0 } = rr;
    ut += `  <g data-steg-del="${i + 1}">\n` + steg6(cx, 15, i + 1, ETIKETT[i][0]) + txt(cx + 6, 31, ETIKETT[i][1], 'font-size="14"');
    ut += bagare9(cx, gt, gb, gw, gt + 10);
    if (i < 2) { const k = i === 0 ? 16 : 11; ut += rekt(cx - k / 2, gb - 1.5 - k, k, k, VATE, `stroke="${INK}" stroke-width="1.1" data-sockerbit="${k}"`); }
    const [ux, uy] = i < 2 ? [cx + (i === 0 ? 8 : 5.5), gb - (i === 0 ? 17.5 : 12.5)] : [cx, (gt + gb) / 2 + 6];
    ut += utsnitt10(ux, uy, cx, by);
    ut += ruta10(x0, by, bw, bh, `data-ruta="${i + 1}"`);
    ut += rr.vat.map(w => vatten8(w.x, w.y, w.v)).join('') + rr.socker.map(s => sexkant10(s.x, s.y)).join('');
    ut += '  </g>\n';
  });
  // förklaringen under rutorna
  ut += sexkant10(118, 240, RSOCKER, 'data-forklaring="1"').replace(' data-socker="1"', '') + txt(133, 245, 'sockermolekyl', 'font-size="14" text-anchor="start"');
  ut += vatten8(268, 239, -90, 'data-forklaring="1"').replace('data-vatten="1"', 'data-vattenforklaring="1"') + txt(286, 245, 'vattenmolekyl', 'font-size="14" text-anchor="start"');
  M7.b1 = rutor.map(rr => ({ ns: rr.socker.length, nv: rr.vat.length, gap: Math.min(minGap10(rr.vat.map(vattenAtomer10)), ...rr.vat.map(vattenAtomer10).flat().map(a => Math.min(...rr.socker.map(s => Math.hypot(a.x - s.x, a.y - s.y) - a.r - RSOCKER)))) }));
  S10.skriv(F10('b1'), W, HH, 'Tre steg: en sockerbit i vatten, sockermolekyler lossnar och sprids ut mellan vattenmolekylerna, och till slut är sockret jämnt fördelat i hela glaset.', ut);
}

// ---------- B2. Omättad och mättad lösning (struktur, jämförelse) ----------
// Två lika bägare med koksaltlösning och en termometer i var, ”20 °C”. Några saltkorn faller ner i båda. Den mättade har
// olöst salt (små vita korn) på botten. Under varje bägare vad som händer med mer salt.
const B2_7 = { X: [110, 330], top: 40, bot: 150, w: 112, ny: 62 };
{
  const { X, top, bot, w, ny } = B2_7, HH = 216;
  let ut = linje(220, 8, 220, HH - 8, INK, 0.8, 'data-del="delare"');
  const korn = (x, y, tag = '') => rekt(x - 3, y - 3, 6, 6, VATE, `stroke="${INK}" stroke-width="0.8" ${tag}`);
  [['omättad', ['mer salt löser sig']], ['mättad', ['mer salt blir liggande', 'på botten']]].forEach(([namn, under], i) => {
    const cx = X[i];
    ut += `  <g data-losning="${namn}">\n` + txt(cx, 22, namn, 'font-size="15" font-weight="bold"') + bagare9(cx, top, bot, w, ny);
    for (const [dx, dy] of [[-14, 34], [-4, 44], [-16, 52], [2, 30]]) ut += korn(cx + dx, dy, 'data-faller="1"');
    if (namn === 'mättad') { let n = 0; for (let rr = 0; rr < 4; rr++) for (let k = 0; k < 9 - 2 * rr; k++) { ut += korn(cx - 22 + (k - (8 - 2 * rr) / 2) * 6.4 + 14, bot - 5 - rr * 6, 'data-olost="1"'); n++; } M7.b2 = n; }
    ut += termometer9(cx + 38, top - 14, bot - 24, 'data-del="termometer"') + txt(cx + 50, top - 2, '20 °C', 'font-size="14" text-anchor="start" data-temperatur="20"');
    under.forEach((t, j) => { ut += txt(cx, bot + 26 + j * 18, t, 'font-size="14" data-under="1"'); });
    ut += '  </g>\n';
  });
  S10.skriv(F10('b2'), W, HH, 'Två bägare med saltlösning: en omättad som kan lösa mer salt och en mättad med olöst salt på botten.', ut);
}

// ---------- B3. Lika löser lika (struktur, jämförelse) ----------
// Tre bägare. Vatten och socker: klar (ljusblå). Vatten och olja: oljan i ett eget lager överst. Lacknafta och olja: klar
// (lacknafta är färglös: VATE). Under: vad som hänt, och ”polärt löser polärt” och ”opolärt löser opolärt”.
const B3_7 = { X: [74, 220, 366], top: 34, bot: 146, w: 92, ny: 56, olja: 80 };
{
  const { X, top, bot, w, ny, olja } = B3_7, HH = 216;
  let ut = '';
  [['vatten och socker', VATSKA, 'löst', 'polärt löser polärt'], ['vatten och olja', VATSKA, 'löser sig inte', null], ['lacknafta och olja', VATE, 'löst', 'opolärt löser opolärt']].forEach(([namn, fyll, res, regel], i) => {
    const cx = X[i];
    ut += `  <g data-bagare="${namn}">\n` + txt(cx, 20, namn, 'font-size="15" font-weight="bold"') + bagare9(cx, top, bot, w, ny, fyll);
    if (i === 1) ut += rekt(cx - w / 2 + 1, ny, w - 2, olja - ny, OLJA10, `data-del="olja" data-topp="${ny}" data-botten="${olja}"`) + linje(cx - w / 2 + 1, olja, cx + w / 2 - 1, olja, INK, 0.8, 'data-gransyta="1"');
    ut += txt(cx, bot + 24, res, 'font-size="14" data-resultat="1"');
    if (regel) ut += txt(cx, bot + 56, regel, 'font-size="14" font-weight="bold" data-regel="1"');
    ut += '  </g>\n';
  });
  ut += linje(16, B3_7.bot + 38, 424, B3_7.bot + 38, INK, 0.8, 'data-del="delare"');
  S10.skriv(F10('b3'), W, HH, 'Tre bägare: socker löst i vatten, olja som ligger i ett eget lager på vatten, och olja löst i lacknafta.', ut);
}

// ---------- B4. Löslighetskurvor (Fördjupning, diagram) ----------
// Samma diagramstil som m6-b5: axlar med pilar, skalstreck och siffror i 14. Gram per 100 g vatten (0–250) mot
// temperaturen (0–100 °C). Värdena ur underlaget (CRC) som punkter; kurvan genom punkterna är den andragradskurva som går
// genom de tre (för kaliumnitrat ger den 65 g vid 40 °C och 111 g vid 60 °C, nära tabellvärdena 64 och 110).
const B4_7 = { X0: 62, Y0: 208, xT: t => 62 + t * 3.4, yG: g => 208 - g * 0.7,
  kurvor: [{ namn: 'kaliumnitrat', p: [[0, 13], [20, 32], [100, 246]] }, { namn: 'koksalt', p: [[0, 35.7], [20, 36.0], [100, 39.2]] }] };
{
  const HH = 248, { X0, Y0, xT, yG } = B4_7;
  let ut = pil(X0, Y0 + 2, X0, 14, INK, 1.6, 'data-axel="massa"') + pil(X0 - 2, Y0, 430, Y0, INK, 1.6, 'data-axel="temperatur"');
  ut += txt(X0 + 8, 20, 'g per 100 g vatten', 'font-size="14" text-anchor="start"') + txt(430, Y0 + 38, 'temperatur (°C)', 'font-size="14" text-anchor="end"');
  for (const g of [0, 50, 100, 150, 200, 250]) ut += skalstreck9(X0 - 6, X0, yG(g)) + txt(X0 - 10, yG(g) + 5, String(g), `font-size="14" text-anchor="end" data-tick-g="${g}"`);
  for (const t of [0, 20, 40, 60, 80, 100]) ut += linje(xT(t), Y0, xT(t), Y0 + 6, INK, 1.2, 'data-skalstreck="1"') + txt(xT(t), Y0 + 21, String(t), `font-size="14" data-tick-t="${t}"`);
  const andra = p => { const [[t0, g0], [t1, g1], [t2, g2]] = p, b = (g1 - g0) / (t1 - t0), a = ((g2 - g1) / (t2 - t1) - b) / (t2 - t0); return t => g0 + b * (t - t0) + a * (t - t0) * (t - t1); };
  M7.b4 = {};
  for (const k of B4_7.kurvor) {
    const f = andra(k.p), pts = Array.from({ length: 51 }, (_, i) => [xT(i * 2), yG(f(i * 2))]);
    M7.b4[k.namn] = f;
    ut += `  <path d="M${pts.map(p => r2(p[0]) + ' ' + r2(p[1])).join('L')}" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" data-kurva="${k.namn}"/>\n`;
    ut += k.p.map(([t, g]) => cirkel(xT(t), yG(g), 3.6, SIGN, INK, 1, `data-punkt="${k.namn}" data-t="${t}" data-g="${g}"`)).join('');
  }
  ut += txt(xT(66), yG(M7.b4.kaliumnitrat(66)) - 8, 'kaliumnitrat', 'font-size="14" text-anchor="end" data-namn="kaliumnitrat"');
  ut += txt(xT(60), yG(M7.b4.koksalt(60)) - 10, 'koksalt', 'font-size="14" data-namn="koksalt"');
  S10.skriv(F10('b4'), W, HH, 'Löslighetskurvor för koksalt och kaliumnitrat från 0 till 100 grader. Koksaltets kurva är nästan vågrät kring 36–39 gram, kaliumnitratets stiger från 13 till 246 gram.', ut);
}

// ---------- C1. En suspension får stå (förlopp, steg 1–3) ----------
// Tre likadana flaskor med lerigt vatten. 1: sandkorn och lerprickar överallt. 2: sanden i ett lager på botten, lerprickarna
// kvar i vattnet. 3: ett lerlager ovanpå sanden, klart vatten ovanför. Namnen på lagren vid den tredje flaskan.
const C1_7 = { X: [66, 202, 338], top: 36, bot: 208, w: 80, ny: 76, sand: 16, lera: 9 };
{
  const { X, top, bot, w, ny, sand, lera } = C1_7, HH = 216, rnd = slump(73);
  let ut = '';
  const flaska = (cx, tag) => { const x1 = cx - w / 2, x2 = cx + w / 2;
    return `  <path d="M${r2(cx - 11)} ${top}V${top + 12}C${r2(cx - 11)} ${top + 22} ${r2(x1)} ${top + 20} ${r2(x1)} ${top + 34}V${bot - 8}Q${r2(x1)} ${bot} ${r2(x1 + 8)} ${bot}H${r2(x2 - 8)}Q${r2(x2)} ${bot} ${r2(x2)} ${bot - 8}V${top + 34}C${r2(x2)} ${top + 20} ${r2(cx + 11)} ${top + 22} ${r2(cx + 11)} ${top + 12}V${top}" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" data-del="flaska" ${tag}/>\n` +
      rekt(cx - 14, top - 10, 28, 12, GRA, `rx="2" stroke="${INK}" stroke-width="1.3" data-del="kork"`); };
  const fyll = (cx, y1, y2, farg, tag) => { const x1 = cx - w / 2 + 1, x2 = cx + w / 2 - 1, botten = y2 >= bot - 1;
    return botten ? `  <path d="M${r2(x1)} ${y1}V${bot - 8}Q${r2(x1)} ${bot - 1} ${r2(x1 + 7)} ${bot - 1}H${r2(x2 - 7)}Q${r2(x2)} ${bot - 1} ${r2(x2)} ${bot - 8}V${y1}Z" fill="${farg}" ${tag}/>\n`
      : rekt(x1, y1, x2 - x1, y2 - y1, farg, tag); };
  const STEG = ['nyskakad', 'efter en stund', 'efter lång tid'];
  const NLERA = 70, NSAND = 14;
  X.forEach((cx, i) => {
    const x1 = cx - w / 2, x2 = cx + w / 2, sy = bot - 1 - sand, ly = sy - lera;
    ut += `  <g data-steg-del="${i + 1}">\n` + steg6(cx, 16, i + 1, STEG[i]);
    ut += fyll(cx, ny, bot, VATSKA, 'data-del="vatten"');
    if (i >= 1) ut += fyll(cx, sy, bot, SAND10, 'data-lager="sand"') + linje(x1 + 1, sy, x2 - 1, sy, INK, 0.8, 'data-gransyta="sand"');
    if (i === 2) ut += fyll(cx, ly, sy, LERA10, 'data-lager="lera"') + linje(x1 + 1, ly, x2 - 1, ly, INK, 0.8, 'data-gransyta="lera"');
    if (i < 2) ut += prickar10(rnd, NLERA, [x1 + 4, ny + 4, x2 - 4, (i === 0 ? bot : sy) - 4], LERA10, 1.7, 'none', 'data-lera="1"');
    if (i === 0) ut += prickar10(rnd, NSAND, [x1 + 6, ny + 8, x2 - 6, bot - 6], SAND10, 3, INK, 'data-sand="1"');
    ut += flaska(cx, `data-flaska="${i + 1}"`) + '  </g>\n';
    if (i === 2) {
      ut += linje(x2 - 6, (ly + sy) / 2, x2 + 14, (ly + sy) / 2 - 8, INK, 0.9, 'data-ledare="lera"') + txt(x2 + 17, (ly + sy) / 2 - 4, 'lera', 'font-size="14" text-anchor="start"');
      ut += linje(x2 - 6, sy + sand / 2, x2 + 14, sy + sand / 2 + 8, INK, 0.9, 'data-ledare="sand"') + txt(x2 + 17, sy + sand / 2 + 13, 'sand', 'font-size="14" text-anchor="start"');
    }
  });
  S10.skriv(F10('c1'), W, HH, 'Tre steg med en flaska lerigt vatten: först grumligt överallt, sedan sand på botten och fortfarande grumligt, och till sist ett lerlager ovanpå sanden och klart vatten.', ut);
}

// ---------- C2. Lösning, suspension och emulsion (struktur, jämförelse) ----------
// Tre bägare med var sin förstorade ruta. Lösning: klar, sockermolekyler (sexkanter) jämnt bland vattenmolekylerna.
// Suspension: grumlig av lerprickar; i rutan två kantiga lerkorn. Emulsion: grumlig av oljeprickar; i rutan två runda
// oljedroppar. Kornen och dropparna är mycket större än vattenmolekylerna (diameter minst fem gånger en vattenmolekyls,
// 5 × 32) och går ut över rutans kant (Joachim 2026-12-16): ett nere till höger och ett i hörnet uppe till vänster, med
// vattenmolekylerna i bandet emellan. Det som ligger utanför rutan skärs bort geometriskt (inget urklipp).
const C2_7 = { X: [74, 220, 366], top: 28, bot: 96, w: 76, ny: 40, by: 114, bw: 136, bh: 118, NV: 8, NV2: 6, VD: 32,
  stora: [{ u: 132, v: 124, r: 86, g: 8 }, { u: -20, v: -24, r: 86, g: 40 }] };
// Sutherland–Hodgman: en polygon skuren mot en konvex polygon (rutan med rundade hörn, rx 6, medurs)
function klipp10(pts, klipp) {
  let ut = pts;
  klipp.forEach((p, k) => { const q = klipp[(k + 1) % klipp.length], inne = c => (q[0] - p[0]) * (c[1] - p[1]) - (q[1] - p[1]) * (c[0] - p[0]) >= 0;
    const skar = (c, d) => { const a1 = (q[0] - p[0]) * (c[1] - p[1]) - (q[1] - p[1]) * (c[0] - p[0]), a2 = (q[0] - p[0]) * (d[1] - p[1]) - (q[1] - p[1]) * (d[0] - p[0]), t = a1 / (a1 - a2); return [c[0] + t * (d[0] - c[0]), c[1] + t * (d[1] - c[1])]; };
    const inn = ut; ut = [];
    inn.forEach((c, j) => { const d = inn[(j + 1) % inn.length]; if (inne(c)) { ut.push(c); if (!inne(d)) ut.push(skar(c, d)); } else if (inne(d)) ut.push(skar(c, d)); }); });
  return ut;
}
const rundRuta10 = ([x1, y1, x2, y2], R = 6) => [[x2 - R, y1 + R, -90], [x2 - R, y2 - R, 0], [x1 + R, y2 - R, 90], [x1 + R, y1 + R, 180]].flatMap(([cx, cy, g0]) => [0, 1, 2, 3, 4, 5, 6].map(k => pa([cx, cy], R, g0 + k * 15)));
const inutiPoly10 = (pts, x, y) => { let inn = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inn = !inn; } return inn; };
const avstPoly10 = (pts, x, y) => Math.min(...pts.map((p, k) => avstSeg(p, pts[(k + 1) % pts.length], [x, y])));
{
  const { X, top, bot, w, ny, by, bw, bh, NV, NV2, stora } = C2_7, HH = 238, rnd = slump(74);
  let ut = '';
  const KORN = [1.06, 0.95, 1.1, 0.97, 1.05, 0.94, 1.09, 0.96, 1.03, 0.95, 1.1, 0.96];   // ett kantigt korn: tolv hörn
  const TYP = [['lösning', null], ['suspension', LERA10], ['emulsion', OLJA10]];
  M7.c2 = {};
  TYP.forEach(([namn, prick], i) => {
    const cx = X[i], x0 = cx - bw / 2, omr = [x0, by, x0 + bw, by + bh];
    ut += `  <g data-blandning="${namn}">\n` + txt(cx, 18, namn, 'font-size="15" font-weight="bold"') + bagare9(cx, top, bot, w, ny);
    if (prick) ut += prickar10(rnd, 46, [cx - w / 2 + 4, ny + 4, cx + w / 2 - 4, bot - 4], prick, prick === OLJA10 ? 2 : 1.7, prick === OLJA10 ? INK : 'none', 'data-grumlig="1"');
    ut += utsnitt10(cx, (ny + bot) / 2 + 2, cx, by);
    if (i === 0) {   // lösningen som förut
      ut += ruta10(x0, by, bw, bh, `data-ruta="${namn}"`);
      const LAGE = [[30, 28], [104, 26], [67, 60], [30, 93], [104, 91]];   // jämnt fördelat
      const part = LAGE.map(([u, v]) => ({ x: x0 + u + (rnd() - 0.5) * 6, y: by + v + (rnd() - 0.5) * 6 }));
      const vat = vattenIRuta10(rnd, NV, omr, part.map(p => ({ x: p.x, y: p.y, r: RSOCKER + 1 })), `m7-c2 ${namn}`);
      ut += vat.map(v => vatten8(v.x, v.y, v.v)).join('') + part.map(p => sexkant10(p.x, p.y)).join('');
      M7.c2[namn] = { n: part.length, gap: minGap10([...vat.map(vattenAtomer10), ...part.map(p => [{ x: p.x, y: p.y, r: RSOCKER + 1 }])]) };
    } else {
      // de stora kornen (polygoner med tolv hörn) och dropparna (cirklar som polygoner med 120 hörn), skurna mot rutan
      const former = stora.map(({ u, v, r, g }) => { const c = [x0 + u, by + v], n = i === 1 ? 12 : 120;
        const pts = Array.from({ length: n }, (_, k) => pa(c, r * (i === 1 ? KORN[(k + g) % 12] : 1), g * 7 + k * 360 / n));
        return { c, r, pts, synlig: klipp10(pts, rundRuta10(omr)) }; });
      const krock = a => former.some(f => inutiPoly10(f.pts, a.x, a.y) || avstPoly10(f.pts, a.x, a.y) < a.r + 2);
      const vat = vattenIRuta10(rnd, NV2, omr, [], `m7-c2 ${namn}`, krock);
      ut += former.map(f => `  <polygon points="${f.synlig.map(p => r2(p[0]) + ',' + r2(p[1])).join(' ')}" fill="${prick}" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round" ${i === 1 ? 'data-korn' : 'data-droppe'}="1" data-diameter="${r2(2 * Math.min(...f.pts.map(p => Math.hypot(p[0] - f.c[0], p[1] - f.c[1]))))}"/>\n`).join('');
      ut += vat.map(v => vatten8(v.x, v.y, v.v)).join('') + ruta10(x0, by, bw, bh, `data-ruta="${namn}"`);
      const gap = Math.min(minGap10(vat.map(vattenAtomer10)), ...vat.flatMap(vattenAtomer10).map(a => Math.min(...former.map(f => inutiPoly10(f.pts, a.x, a.y) ? -1 : avstPoly10(f.pts, a.x, a.y) - a.r))));
      M7.c2[namn] = { n: former.length, gap, minD: Math.min(...former.map(f => 2 * Math.min(...f.pts.map(p => Math.hypot(p[0] - f.c[0], p[1] - f.c[1]))))), utanfor: former.every(f => f.pts.some(p => p[0] < omr[0] || p[0] > omr[2] || p[1] < omr[1] || p[1] > omr[3])) };
    }
    ut += '  </g>\n';
  });
  S10.skriv(F10('c2'), W, HH, 'Tre bägare: en klar lösning med enskilda molekyler, en grumlig suspension med små fasta korn och en grumlig emulsion med små oljedroppar.', ut);
}

// ---------- C3. Emulgeringsmedel runt en oljedroppe (struktur) ----------
// En gul oljedroppe i ljusblått vatten (en rundad ruta), 14 molekyler runt om: huvudet precis utanför oljeytan, svansen in
// i droppen. Namnen vid molekylen som pekar åt höger: ”vattenvänlig del” vid huvudet, ”fettvänlig del” vid svansen.
const C3_7 = { c: [148, 110], R: 46, n: 14 };
{
  const { c, R, n } = C3_7, HH = 216;
  let ut = rekt(36, 10, 224, 200, VATSKA, `rx="8" stroke="${INK}" stroke-width="1.6" data-del="vatten"`);
  ut += cirkel(c[0], c[1], R, OLJA10, INK, 1.4, 'data-del="oljedroppe"');
  ut += droppeMed10(c, R, n, 0);
  const hx = c[0] + R + MOL10.rh, sx = c[0] + R - MOL10.L * 0.55;
  ut += linje(hx + MOL10.rh + 2, c[1] - 3, 300, 82, INK, 0.9, 'data-ledare="huvud"') + txt(304, 86, 'vattenvänlig del', 'font-size="14" text-anchor="start"');
  ut += linje(sx, c[1] + 2, 300, 144, INK, 0.9, 'data-ledare="svans"') + txt(304, 148, 'fettvänlig del', 'font-size="14" text-anchor="start"');
  S10.skriv(F10('c3'), W, HH, 'En oljedroppe i vatten omgiven av emulgeringsmedlets molekyler, med den fettvänliga svansen in i droppen och det vattenvänliga huvudet ut mot vattnet.', ut);
}

// ---------- C4. Diskmedel tar bort fett (förlopp, steg 1–4) ----------
// Fyra rutor 2 × 2 (som m5-d3), var och en ett utsnitt av en tallriksyta i vatten. 1: en fettklump på tallriken.
// 2: diskmedlets molekyler sitter med svansen i fettet och huvudet ut. 3: fettet har dragit ihop sig till en droppe som
// lyfter från ytan, molekyler runt om. 4: droppen med molekyler runt om förs bort (pil), tallriken ren.
const C4_7 = { PW: 220, PH: 124, vy: 28, ty: 102, tb: 116, R: 22 };
{
  const { PW, PH, vy, ty, tb, R } = C4_7, HH = 2 * PH;
  let ut = linje(PW, 6, PW, HH - 6, INK, 0.8, 'data-del="delare"') + linje(6, PH, W - 6, PH, INK, 0.8, 'data-del="delare"');
  const STEG = ['fett på tallriken', 'diskmedlet fastnar i fettet', 'fettet lossnar som en droppe', 'droppen sköljs bort'];
  const klumpBred = 46, klumpHog = 28;
  M7.c4 = [];
  STEG.forEach((t, s) => {
    const px = (s % 2) * PW, py = Math.floor(s / 2) * PH, cx = px + 92;
    ut += `  <g data-steg-ruta="${s + 1}">\n` + steg6(px + 10, py + 18, s + 1, t, 'start');
    ut += rekt(px + 10, py + vy, PW - 20, ty - vy, VATSKA, 'data-del="vatten"') + rekt(px + 10, py + ty, PW - 20, tb - ty, VATE, `stroke="${INK}" stroke-width="1.3" data-del="tallrik"`);
    const yt = py + ty;
    if (s < 2) {
      ut += `  <path d="M${r2(cx - klumpBred)} ${yt}C${r2(cx - klumpBred)} ${r2(yt - klumpHog * 1.3)} ${r2(cx + klumpBred)} ${r2(yt - klumpHog * 1.3)} ${r2(cx + klumpBred)} ${yt}Z" fill="${OLJA10}" stroke="${INK}" stroke-width="1.3" data-del="fett"/>\n`;
      if (s === 1) {   // sex molekyler längs fettets yta, svansen in i fettet (vinkelrätt mot ytan)
        const yta = u => { const v = 1 - u, a = [cx - klumpBred, yt], b = [cx - klumpBred, yt - klumpHog * 1.3], c2 = [cx + klumpBred, yt - klumpHog * 1.3], d = [cx + klumpBred, yt];
          const p = [0, 1].map(j => v * v * v * a[j] + 3 * v * v * u * b[j] + 3 * v * u * u * c2[j] + u * u * u * d[j]), dp = [0, 1].map(j => 3 * v * v * (b[j] - a[j]) + 6 * v * u * (c2[j] - b[j]) + 3 * u * u * (d[j] - c2[j]));
          return { p, g: Math.atan2(-dp[0], dp[1]) * 180 / Math.PI }; };
        const mol = [0.16, 0.28, 0.4, 0.6, 0.72, 0.84].map(u => { const { p, g } = yta(u); return molekyl10(p[0] + MOL10.rh * Math.cos(rad(g)), p[1] + MOL10.rh * Math.sin(rad(g)), g, 'data-i-fettet="1"'); });
        ut += mol.join('');
        ut += molekyl10(px + 186, py + 48, 200) + molekyl10(px + 170, py + 76, 120);
      }
    } else {
      const dc = s === 2 ? [cx, yt - R - MOL10.rh * 2 - 3] : [px + 118, py + vy + R + MOL10.rh * 2 + 4];
      ut += cirkel(dc[0], dc[1], R, OLJA10, INK, 1.3, 'data-del="fettdroppe"') + droppeMed10(dc, R, 8, 22.5);
      if (s === 3) ut += pil(dc[0] + R + 2 * MOL10.rh + 6, dc[1], px + 204, dc[1], INK, 1.8, 'data-del="bort"');
      M7.c4.push({ s: s + 1, dc });
    }
    ut += '  </g>\n';
  });
  S10.skriv(F10('c4'), W, HH, 'Fyra steg: fett på en tallrik, diskmedlets molekyler fastnar i fettet, fettet lossnar som en droppe omgiven av diskmedel, och droppen sköljs bort.', ut);
}

// ---------- Kontroll av delkapitel m7, räknat ur de skrivna filerna ----------
{
  const las10 = id => S10.las(F10(id)), antal = (t, re) => (t.match(re) || []).length;
  const TILL10 = new Set([INK, SIGN, VATE, GRA, KALK, SYRE, KOL, VATSKA, GUL, VED, KVAVE, JP, SAND10, LERA10, ...Object.values(FARG9), '#ffffff', 'none'].map(s => s.toLowerCase()));
  const ID10 = ['a1', 'a2', 'a3', 'b1', 'b2', 'b3', 'b4', 'c1', 'c2', 'c3', 'c4'];
  for (const id of ID10) {
    const s = las10(id), namn = 'm7-' + id.toUpperCase(), vb = s.match(/viewBox="0 0 (\d+) (\d+)"/);
    kolla(`${namn} mått`, +vb[1] === W && +vb[2] <= 250, `${vb[1]} × ${vb[2]}`);
    const fs = [...s.matchAll(/font-size="([\d.]+)"/g)].map(m => +m[1]);
    kolla(`${namn} minsta text`, Math.min(...fs) >= MINTEXT, `${Math.min(...fs)} enheter`);
    const farg = [...s.matchAll(/(?:fill|stroke)="([^"]+)"/g)].map(m => m[1].toLowerCase()), utanfor = [...new Set(farg.filter(f => !TILL10.has(f)))];
    kolla(`${namn} palett`, !utanfor.length, utanfor.length ? 'utanför: ' + utanfor.join(', ') : `${new Set(farg).size} färger, alla i paletten`);
    kolla(`${namn} platt`, !/<image\b/.test(s) && !/<(linearGradient|radialGradient|filter|pattern|clipPath)\b|opacity=/.test(s), 'inga gradienter, filter, urklipp, bilder eller genomskinlighet');
  }
  // vattnet vinklat (A1, B1, C2)
  for (const id of ['a1', 'b1', 'c2']) { const s = las10(id); let ok = true, n = 0;
    for (const m of s.matchAll(/<g data-vatten="1"[\s\S]*?\n  <\/g>/g)) { n++; const c = [...m[0].matchAll(/cx="([\d.-]+)" cy="([\d.-]+)" r="([\d.]+)"/g)].map(x => x.slice(1).map(Number)), O = c.find(x => x[2] === 8.5), H = c.filter(x => x[2] === 5.5);
      const v = Math.abs(Math.atan2(H[0][1] - O[1], H[0][0] - O[0]) - Math.atan2(H[1][1] - O[1], H[1][0] - O[0])) * 180 / Math.PI; if (Math.abs(Math.min(v, 360 - v) - VINKEL) > 0.5) ok = false; }
    kolla(`m7-${id.toUpperCase()} vattnet vinklat`, ok && n > 0, `${n} vattenmolekyler, alla med 104,5°`); }
  { const s = las10('a1'), del = d => (s.split(`data-del="${d}"`)[1] || '').split('</g>')[0], fy = d => new Set([...del(d).matchAll(/<circle[^>]*fill="([^"]+)"[^>]*data-atom/g)].map(m => m[1]));
    const { grupper, vat } = M7.a1, blGap = minGap10(grupper.map(g => g.at)), vGap = minGap10(vat);
    kolla('m7-A1 rutorna', fy('grundamne').size === 1 && antal(s.split('data-del="forening"')[1].split('data-del="blandning"')[0], /data-vatten="1"/g) === 11 && fy('blandning').size === 2 && !/<line/.test(del('blandning')) && blGap > 2 && vGap >= 2,
      `grundämne en färg (${M7.a1.fe.length} järnatomer); förening 11 vattenmolekyler (mellanrum ${r2(vGap)}); blandning 3 grupper järn och 3 svavel utan bindningar, minsta mellanrum ${r2(blGap)}`); }
  { const s = las10('a2'), o = [...s.matchAll(/data-del="([^"]+)" data-kolumn="([^"]+)"/g)].map(m => `${m[2]}: ${m[1]}`).join(', ');
    kolla('m7-A2 indelningen', o === 'rena ämnen: grundämnen, rena ämnen: kemiska föreningar, blandningar: homogena, blandningar: heterogena' && ['guld, kol', 'koksalt, socker, vatten', 'luft, mässing', 'olja och vatten, granit'].every(t => s.includes(`>${t}<`)), o); }
  { const s = las10('a3'), del = t => (s.split(`data-metall="${t}"`)[1] || '').split('data-metall=')[0], tenn = t => antal(del(t), /data-atomslag="tenn"/g);
    const slut = t => +(del(t).match(/data-slut="([\d.]+)"/) || [])[1], { PW, X0, D, RY, rT } = A3_7, tx = PW + X0 + 3 * D;
    kolla('m7-A3 koppar och brons', tenn('koppar') === 0 && tenn('brons') === 3 && slut('koppar') > X0 + 5 * D + 10 && Math.abs(slut('brons') - (tx - Math.sqrt(rT * rT - (RY / 2) ** 2) - 1.5)) < 0.02 && />lagren kan glida</.test(s) && />lagren fastnar</.test(s) && antal(s, /data-fri="1"/g) === 10,
      `koppar 18 lika joner, pilen förbi lagret; brons 3 större tennatomer, pilen stannar vid tennatomen (x ${slut('brons')}); 5 fria elektroner i varje`); }
  { const s = las10('b1'), ok = M7.b1.every(r => r.ns === B1_7.NS && r.nv === B1_7.NV && r.gap >= 1.9), st = [1, 2, 3].every(n => new RegExp(`data-steg="${n}"`).test(s));
    kolla('m7-B1 stegen', ok && st && antal(s, /data-del="forstoringslinje"/g) === 3 && antal(s, /data-sockerbit=/g) === 2 && antal(s, /data-socker="1"/g) === 21,
      `steg 1–3; ${B1_7.NS} sockermolekyler och ${B1_7.NV} vattenmolekyler i varje ruta (minsta mellanrum ${M7.b1.map(r => r2(r.gap)).join(', ')}); sockerbiten i glas 1 och 2; tre förstoringslinjer`); }
  { const s = las10('b2'), om = (s.split('data-losning="omättad"')[1] || '').split('data-losning=')[0], ma = s.split('data-losning="mättad"')[1] || '';
    kolla('m7-B2 lösningarna', antal(om, /data-olost/g) === 0 && antal(ma, /data-olost/g) === M7.b2 && M7.b2 > 10 && antal(s, />20 °C</g) === 2 && />mer salt löser sig</.test(s) && />mer salt blir liggande</.test(s),
      `omättad utan olöst salt, mättad med ${M7.b2} korn på botten; 20 °C vid båda`); }
  { const s = las10('b3'), b = n => (s.split(`data-bagare="${n}"`)[1] || '').split('data-bagare=')[0];
    kolla('m7-B3 lika löser lika', !/data-del="olja"/.test(b('vatten och socker')) && /data-del="olja" data-topp="56" data-botten="80"/.test(b('vatten och olja')) && !/data-del="olja"/.test(b('lacknafta och olja')) && />polärt löser polärt</.test(b('vatten och socker')) && />opolärt löser opolärt</.test(b('lacknafta och olja')) && />löser sig inte</.test(b('vatten och olja')),
      'socker löst, oljan i ett eget lager överst på vattnet, olja löst i lacknafta; regeln under den första och den tredje'); }
  { const s = las10('b4'), p = [...s.matchAll(/cx="([\d.]+)" cy="([\d.]+)"[^>]*data-punkt="([^"]+)" data-t="(\d+)" data-g="([\d.]+)"/g)];
    const ok = p.length === 6 && p.every(m => Math.abs(+m[1] - B4_7.xT(+m[4])) < 0.01 && Math.abs(+m[2] - B4_7.yG(+m[5])) < 0.01 && Math.abs(M7.b4[m[3]](+m[4]) - +m[5]) < 1e-6);
    kolla('m7-B4 kurvorna', ok && /data-tick-g="250"/.test(s) && /data-tick-t="100"/.test(s), `6 punkter (koksalt 35,7/36,0/39,2; kaliumnitrat 13/32/246) i skala, kurvorna går genom dem; axlarna 0–250 g och 0–100 °C`); }
  { const s = las10('c1'), del = n => (s.split(`data-steg-del="${n}"`)[1] || '').split('data-steg-del=')[0], fl = [1, 2, 3].map(n => (del(n).match(/<path d="([^"]+)"[^>]*data-del="flaska"/) || [])[1]);
    const rel = d => d.replace(/[\d.]+/g, '#'), lika = fl.every(d => d && rel(d) === rel(fl[0]));
    kolla('m7-C1 stegen', lika && antal(del(1), /data-lera="1"/g) === 70 && antal(del(1), /data-sand="1"/g) === 14 && !/data-lager/.test(del(1)) && antal(del(2), /data-lera="1"/g) === 70 && /data-lager="sand"/.test(del(2)) && !/data-lager="lera"/.test(del(2)) && /data-lager="sand"/.test(del(3)) && /data-lager="lera"/.test(del(3)) && !/data-prick/.test(del(3)),
      'tre likadana flaskor; 1 sand och lera överallt; 2 sanden på botten, leran kvar; 3 lerlager på sanden och klart vatten'); }
  { const s = las10('c2'), b = n => (s.split(`data-blandning="${n}"`)[1] || '').split('data-blandning=')[0], g = n => M7.c2[n].gap;
    kolla('m7-C2 de tre', !/data-grumlig/.test(b('lösning')) && /data-grumlig/.test(b('suspension')) && /data-grumlig/.test(b('emulsion')) && antal(b('lösning'), /data-socker="1"/g) === 5 && antal(b('suspension'), /data-korn="1"/g) === 2 && antal(b('emulsion'), /data-droppe="1"/g) === 2 && ['suspension', 'emulsion'].every(n => M7.c2[n].minD >= 5 * C2_7.VD && M7.c2[n].utanfor) && antal(s, /data-del="forstoringslinje"/g) === 3 && ['lösning', 'suspension', 'emulsion'].every(n => g(n) >= 1.9),
      `lösningen klar med 5 molekyler; suspensionen grumlig med 2 kantiga korn, emulsionen grumlig med 2 droppar, minsta diameter ${r2(M7.c2.suspension.minD)} och ${r2(M7.c2.emulsion.minD)} (5 × ${C2_7.VD} = ${5 * C2_7.VD}), ut över rutans kant; minsta mellanrum ${['lösning', 'suspension', 'emulsion'].map(n => r2(g(n))).join(', ')}`); }
  // molekylerna: svansen inåt (svansens slut närmare droppens mitt än huvudet), samma mått i C3 och C4
  const molKoll = (s, c) => [...s.matchAll(/data-huvud="([\d.]+),([\d.]+)" data-svansslut="([\d.]+),([\d.]+)"/g)].map(m => m.slice(1).map(Number));
  { const s = las10('c3'), m = molKoll(s), { c, R } = C3_7, inat = m.every(([hx, hy, sx, sy]) => Math.hypot(sx - c[0], sy - c[1]) < R - 8 && Math.abs(Math.hypot(hx - c[0], hy - c[1]) - R - MOL10.rh) < 0.02);
    kolla('m7-C3 droppen', m.length >= 12 && m.length <= 16 && inat && />vattenvänlig del</.test(s) && />fettvänlig del</.test(s) && antal(s, new RegExp(`fill="${SIGN}"[^>]*data-huvudet="${MOL10.rh}"`, 'g')) === m.length,
      `${m.length} molekyler med huvudet (signaturfärg) precis utanför oljeytan och svansen inne i droppen; namnen vid en molekyl`); }
  { const s = las10('c4'), del = n => (s.split(`data-steg-ruta="${n}"`)[1] || '').split('data-steg-ruta=')[0];
    const same = antal(s, new RegExp(`data-huvudet="${MOL10.rh}"`, 'g')) === antal(s, /data-emulgator="1"/g) && antal(s, new RegExp(`data-svans="${MOL10.L}"`, 'g')) === antal(s, /data-emulgator="1"/g);
    const drop = M7.c4.every(({ s: st, dc }) => molKoll(del(st)).every(([hx, hy, sx, sy]) => Math.hypot(sx - dc[0], sy - dc[1]) < Math.hypot(hx - dc[0], hy - dc[1])));
    kolla('m7-C4 stegen', [1, 2, 3, 4].every(n => new RegExp(`data-steg="${n}"`).test(s)) && same && drop && /data-del="fett"/.test(del(1)) && !/data-emulgator/.test(del(1)) && antal(del(2), /data-emulgator/g) === 8 && [...del(2).matchAll(/data-huvud="([\d.]+),([\d.]+)" data-svansslut="([\d.]+),([\d.]+)" data-i-fettet/g)].filter(m => +m[4] > +m[2] && +m[4] < C4_7.ty).length === 6 && /data-del="fettdroppe"/.test(del(3)) && /data-del="bort"/.test(del(4)) && !/data-del="fett"/.test(del(4)),
      'steg 1–4; samma molekyl som i C3 (huvud r 6, svans 16); svansarna i fettet och in i dropparna; tallriken ren i steg 4'); }
}
// ===== m7 slut =====

// ===== m8 början =====
// =====================================================================================================================
// Kapitel 1 Materia, delkapitel 8 "Separationsmetoder" (arbetsordern Kap1-D8-A-D, 2026-12-16): figurerna m8-a1..d5.
//   m8-a1 filtrering · m8-a2 sedimentation och dekantering (förlopp 1–3) · m8-a3 centrifugering av blod
//   m8-b1 indunstning (förlopp 1–3) · m8-b2 destillation (förlopp 1–5) · m8-b3 indunstning och destillation jämförda
//   m8-c1 kromatografi av svart tusch (förlopp 1–3) · m8-c2 extraktion i separertratt (förlopp 1–4)
//   m8-d1 flockning och fällning · m8-d2 vattenverket (förlopp 1–5) · m8-d3 reningsverket (förlopp 1–5)
//   m8-d4 egenskap och metod · m8-d5 sand, salt och järnfilspån (förlopp 1–3).
// Ordern: en gemensam stil för laboratorieutrustningen (bägare, tratt, kolv, kylare, skål, provrör, låga), byggd på
// m6-a1 och m6-d3 och ritad en gång här; ämnenas färger från m7 (vatten ljusblått, lera, sand, olja gul, salt vitt);
// grumligt med prickar; anläggningarna (D2, D3) som schematiska bassänger i rad med vattnets väg som pilar; ingen
// genomskinlighet. Färger utöver paletten (rapporteras): blod (mörkrött, ny), plasma som oljans gula.
// =====================================================================================================================
const UT11 = path.join(__dirname, '..', 'kapitel', 'materia', 'delkapitel', 'separationsmetoder', 'img');
const S11 = skrivare(UT11), F11 = id => `m8-${id}.svg`;
const M8 = {};   // lägen som kontrollerna behöver
const BLOD11 = '#9b2c24', PLASMA11 = OLJA10, SALT11 = VATE, BLA11 = KVAVE;
const KONTUR11 = `stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"`;

// ---------- geometri ----------
const rekt11 = ([x1, y1, x2, y2]) => [[x1, y1], [x2, y1], [x2, y2], [x1, y2]];        // medurs på skärmen (för klipp10)
const poly11 = (pts, fyll, tag = '', kontur = '') => `  <polygon points="${pts.map(p => r2(p[0]) + ',' + r2(p[1])).join(' ')}" fill="${fyll}" ${kontur} ${tag}/>\n`;
const kub11 = (p0, p1, p2, p3, n = 16) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t; return [0, 1].map(j => u * u * u * p0[j] + 3 * u * u * t * p1[j] + 3 * u * t * t * p2[j] + t * t * t * p3[j]); });
const rot11 = (p, c, g) => { const a = rad(g), dx = p[0] - c[0], dy = p[1] - c[1]; return [c[0] + dx * Math.cos(a) - dy * Math.sin(a), c[1] + dx * Math.sin(a) + dy * Math.cos(a)]; };
const vag11 = pts => `M${pts.map(p => r2(p[0]) + ' ' + r2(p[1])).join('L')}`;
// skikt i ett kärl: kärlets insida (polygon) skuren mot ett vågrätt band y1..y2
const skikt11 = (inre, y1, y2, fyll, tag = '') => { const p = klipp10(inre, rekt11([-1e4, y1, 1e4, y2])); return p.length > 2 ? poly11(p, fyll, tag) : ''; };
// prickar inne i en polygon (grumligt), slumpade och sparade bara om de ligger inne
const prickarI11 = (rnd, n, inre, farg, r, tag = '') => { const xs = inre.map(p => p[0]), ys = inre.map(p => p[1]); let ut = '', k = 0;
  for (let f = 0; k < n && f < 20000; f++) { const x = Math.min(...xs) + (Math.max(...xs) - Math.min(...xs)) * rnd(), y = Math.min(...ys) + (Math.max(...ys) - Math.min(...ys)) * rnd();
    if (inutiPoly10(inre, x, y) && avstPoly10(inre, x, y) > r + 1.5) { ut += cirkel(x, y, r, farg, 'none', 0, `data-prick="1" ${tag}`); k++; } }
  return ut; };
const kristall11 = (x, y, s = 6, tag = '') => rekt(x - s / 2, y - s / 2, s, s, SALT11, `stroke="${INK}" stroke-width="0.8" data-kristall="1" ${tag}`);
const anga11 = (x, y1, y2, tag = '') => { let d = ''; for (let i = 0; i <= 24; i++) { const y = y1 + (y2 - y1) * i / 24; d += `${i ? 'L' : 'M'}${r2(x + 3 * Math.sin(i / 24 * 2 * Math.PI * 1.5))} ${r2(y)}`; }
  return `  <path d="${d}" fill="none" stroke="${INK}" stroke-width="1.3" stroke-linecap="round" data-anga="1" ${tag}/>\n`; };
const glasror11 = (d, tag = '') => `  <path d="${d}" fill="none" stroke="${INK}" stroke-width="6" stroke-linejoin="round" ${tag}/>\n  <path d="${d}" fill="none" stroke="${VATE}" stroke-width="3" stroke-linejoin="round" data-del="glasror"/>\n`;
const rinner11 = (d, tag = '') => `  <path d="${d}" fill="none" stroke="${INK}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" ${tag}/>\n  <path d="${d}" fill="none" stroke="${VATSKA}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" data-del="strale"/>\n`;
const droppe11 = (x, y, tag = '') => `  <path d="M${r2(x)} ${r2(y - 5)}Q${r2(x + 4)} ${r2(y + 1)} ${r2(x)} ${r2(y + 3)}Q${r2(x - 4)} ${r2(y + 1)} ${r2(x)} ${r2(y - 5)}Z" fill="${VATSKA}" stroke="${INK}" stroke-width="0.9" data-droppe="1" ${tag}/>\n`;
const ledare11 = (x1, y1, x2, y2, tag = '') => linje(x1, y1, x2, y2, INK, 0.9, `data-ledare="1" ${tag}`);

// ---------- laboratorieutrustningen (en gång, återanvänds i alla figurer) ----------
// Bägaren är m6:s (bagare9). Insidan som polygon, för skikt och prickar:
const bagareInre11 = (cx, top, bot, w) => [[cx - w / 2 + 1, top], [cx + w / 2 - 1, top], [cx + w / 2 - 1, bot - 1], [cx - w / 2 + 1, bot - 1]];
// brännaren: lågan och foten som i m6-a1; foten står på bordet vid yb + 6
const brannare11 = (cx, yb, h = 24) => `  <g data-utrustning="brannare">\n` + flamma9(cx, yb, h) + rekt(cx - 9, yb, 18, 6, GRA, `stroke="${INK}" stroke-width="1.1"`) + '  </g>\n';
// trefoten: nätet (en vågrät linje) och två ben ner till bordet
const trefot11 = (cx, y, w, bord) => `  <g data-utrustning="trefot">\n` + linje(cx - w / 2, y, cx + w / 2, y, INK, 2.4) + linje(cx - w / 2 + 6, y, cx - w / 2 - 4, bord, INK, 1.8) + linje(cx + w / 2 - 6, y, cx + w / 2 + 4, bord, INK, 1.8) + '  </g>\n';
// skålen (indunstningsskål): en flat skål med kanten vid y och djupet h; insidan som polygon
const skalInre11 = (cx, y, w, h) => kub11([cx - w / 2, y], [cx - w / 2 + 4, y + h * 1.25], [cx + w / 2 - 4, y + h * 1.25], [cx + w / 2, y], 24);
const skal11 = (cx, y, w, h, tag = '') => `  <path d="${vag11(skalInre11(cx, y, w, h))}" fill="none" ${KONTUR11} data-utrustning="skal" ${tag}/>\n` + linje(cx - w / 2 - 4, y, cx - w / 2 + 2, y, INK, 1.8) + linje(cx + w / 2 - 2, y, cx + w / 2 + 4, y, INK, 1.8);
// tratten med vikt filterpapper: konen från kanten (top, bredd w) ner till pipen (höjd h), pipen s lång; papperet en kon
const trattPapper11 = (cx, top, w, h) => [[cx - w / 2 + 5, top - 3], [cx + w / 2 - 5, top - 3], [cx, top + h - 6]];
const tratt11 = (cx, top, w, h, s, tag = '') => `  <path d="M${r2(cx - w / 2)} ${r2(top)}L${r2(cx - 4)} ${r2(top + h)}V${r2(top + h + s)}M${r2(cx + w / 2)} ${r2(top)}L${r2(cx + 4)} ${r2(top + h)}V${r2(top + h + s)}" fill="none" ${KONTUR11} data-utrustning="tratt" ${tag}/>\n`;
const papper11 = (cx, top, w, h) => poly11(trattPapper11(cx, top, w, h), VATE, 'data-del="filterpapper"', `stroke="${INK}" stroke-width="1.1" stroke-linejoin="round"`);
// rundkolven: en kula (radie r) med hals (bredd 14) upp till ytop; insidan som polygon
const kolvInre11 = (cx, cy, r) => Array.from({ length: 73 }, (_, k) => pa([cx, cy], r - 1, -90 + 5.6 + k * (360 - 11.2) / 72));
const kolv11 = (cx, cy, r, ytop, tag = '') => { const h = Math.sqrt(r * r - 49);
  return `  <path d="M${r2(cx - 7)} ${r2(ytop)}V${r2(cy - h)}A${r} ${r} 0 1 0 ${r2(cx + 7)} ${r2(cy - h)}V${r2(ytop)}" fill="none" ${KONTUR11} data-utrustning="kolv" ${tag}/>\n`; };
// provröret (m6-d3): rakt rör med rund botten (radie r) och kant; insidan som polygon
const provrorInre11 = (cx, top, bot, r) => [[cx - r + 1, top], ...Array.from({ length: 19 }, (_, k) => pa([cx, bot - r], r - 1, 180 - k * 10)), [cx + r - 1, top]];
const provror11 = (cx, top, bot, r, tag = '') => `  <path d="M${r2(cx - r)} ${r2(top)}V${r2(bot - r)}A${r} ${r} 0 0 0 ${r2(cx + r)} ${r2(bot - r)}V${r2(top)}" fill="none" ${KONTUR11} data-utrustning="provror" ${tag}/>\n` +
  `  <path d="M${r2(cx - r - 3)} ${r2(top - 2)}H${r2(cx - r + 3)}M${r2(cx + r - 3)} ${r2(top - 2)}H${r2(cx + r + 3)}" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>\n`;
// kylaren: innerröret från p1 till p2 och en mantel med kylvatten (ljusblått) runt mitten; kylvattnet in vid den nedre
// änden och ut vid den övre (blå pilar)
function kylare11(p1, p2, tag = '') {
  const L = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]), u = [(p2[0] - p1[0]) / L, (p2[1] - p1[1]) / L], n = [-u[1], u[0]], b = 13;
  const P = t => [p1[0] + u[0] * L * t, p1[1] + u[1] * L * t], hor = (t, s) => { const p = P(t); return [p[0] + n[0] * b * s, p[1] + n[1] * b * s]; };
  const mantel = [hor(0.1, -1), hor(0.9, -1), hor(0.9, 1), hor(0.1, 1)];
  const inn = hor(0.82, 1), utt = hor(0.18, -1), inn2 = [inn[0] + n[0] * 14, inn[1] + n[1] * 14], utt2 = [utt[0] - n[0] * 14, utt[1] - n[1] * 14];
  let ut = `  <g data-utrustning="kylare" ${tag}>\n` + glasror11(`M${r2(inn[0])} ${r2(inn[1])}L${r2(inn2[0])} ${r2(inn2[1])}M${r2(utt[0])} ${r2(utt[1])}L${r2(utt2[0])} ${r2(utt2[1])}`);
  ut += poly11(mantel, VATSKA, 'data-del="kylvatten"', `stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"`) + glasror11(`M${r2(p1[0])} ${r2(p1[1])}L${r2(p2[0])} ${r2(p2[1])}`, 'data-del="innerror"');
  const pin = [inn2[0] + n[0] * 22, inn2[1] + n[1] * 22], put = [utt2[0] - n[0] * 22, utt2[1] - n[1] * 22];
  ut += pil(pin[0], pin[1], inn2[0] + n[0] * 2, inn2[1] + n[1] * 2, BLA11, 2, 'data-kylvatten="in"') + pil(utt2[0] - n[0] * 2, utt2[1] - n[1] * 2, put[0], put[1], BLA11, 2, 'data-kylvatten="ut"');
  return { svg: ut + '  </g>\n', P, n, pin, put };
}
// separertratten: propp, hals, en päronformad kropp som smalnar av mot kranen och pipen under; insidan som polygon
const sepInre11 = (cx, top, bot, w) => { const yb = top + (bot - top) * 0.42;
  const v = kub11([cx - 8, top + 14], [cx - 8, top + 30], [cx - w / 2, yb - 26], [cx - w / 2, yb], 12), h = kub11([cx + w / 2, yb], [cx + w / 2, yb - 26], [cx + 8, top + 30], [cx + 8, top + 14], 12);
  return [[cx - 8, top + 4], ...v, [cx - 4, bot - 2], [cx + 4, bot - 2], ...h, [cx + 8, top + 4]]; };
// propp = false (C2 steg 4, 2026-12-21): proppen är avtagen vid avtappningen och ritas inte i halsen – annars bildas ett
// undertryck i tratten och vätskan rinner dåligt. Den som ritar steget lägger proppen bredvid.
function separertratt11(cx, top, bot, w, oppen, tag = '', propp = true) {
  const inre = sepInre11(cx, top, bot, w).map(([x, y]) => [x + Math.sign(x - cx) * 1, y]);
  let ut = `  <path d="${vag11(inre)}" fill="none" ${KONTUR11} data-utrustning="separertratt" ${tag}/>\n`;
  ut += `  <path d="M${r2(cx - 4)} ${r2(bot)}V${r2(bot + 30)}M${r2(cx + 4)} ${r2(bot)}V${r2(bot + 30)}" fill="none" ${KONTUR11}/>\n`;
  if (propp) ut += rekt(cx - 10, top - 6, 20, 12, GRA, `rx="2" stroke="${INK}" stroke-width="1.2" data-del="propp"`);
  ut += rekt(cx - 7, bot + 8, 14, 9, GRA, `stroke="${INK}" stroke-width="1.2" data-del="kran"`) +
    (oppen ? rekt(cx - 2, bot + 1, 4, 23, INK, `data-kran="oppen"`) : rekt(cx - 13, bot + 10.5, 26, 4, INK, 'data-kran="stangd"'));
  return ut;
}
// en tunn termometer för kolvens hals (röret vitt, kulan röd)
const termometer11 = (x, top, bot) => rekt(x - 3, top, 6, bot - top, VATE, `rx="3" stroke="${INK}" stroke-width="1.2" data-del="termometer"`) + cirkel(x, bot + 3, 5, SYRE, INK, 1.2, 'data-del="termometerkula"');

// ---------- A1. Filtrering (struktur) ----------
// Till vänster tratten med filterpapper över en bägare: lerigt vatten i papperet, leran samlas i spetsen, klart filtrat
// droppar ner. Till höger en förstorad ruta vid papperet (linje från en utsnittsring, som m7): papperet i genomskärning
// med en por; vattenmolekyler och joner går igenom poren, ett lerkorn (minst fem gånger så brett som en vattenmolekyl,
// som m7-c2) ligger på papperet och stannar.
const A1_8 = { cx: 84, top: 36, w: 100, h: 76, s: 44, bx: 210, by: 8, bw: 226, bh: 236, band: [150, 180], por: [76, 118] };
{
  const { cx, top, w, h, s, bx, by, bw, bh, band, por } = A1_8, HH = 250, rnd = slump(81);
  let ut = '';
  // bägaren med filtratet
  ut += bagare9(cx, 150, 236, 80, 206) + droppe11(cx, top + h + s + 14);
  // tratten och papperet; i papperet lerigt vatten och leran i spetsen
  const pap = trattPapper11(cx, top, w, h), inre = klipp10(pap, rekt11([-1e4, top + 10, 1e4, 1e4]));
  ut += tratt11(cx, top, w, h, s) + papper11(cx, top, w, h) + poly11(inre, VATSKA, 'data-del="lerigt"') + skikt11(pap, top + h - 26, 1e4, LERA10, 'data-del="lera"') + prickarI11(rnd, 26, klipp10(pap, rekt11([-1e4, top + 12, 1e4, top + h - 28])), LERA10, 1.6, 'data-lera="1"');
  ut += ledare11(cx + 34, top + 4, 158, top - 12) + txt(162, top - 8, 'filter', 'font-size="14" text-anchor="start" data-namn="filter"');
  ut += ledare11(cx + 30, 222, 158, 222) + txt(162, 227, 'filtrat', 'font-size="14" text-anchor="start" data-namn="filtrat"');
  // utsnittet vid papperets vägg och linjen till rutan
  const us = [cx + 18, top + h - 30];
  ut += cirkel(us[0], us[1], 6, 'none', INK, 1.2, 'data-del="utsnitt"') + linje(us[0] + 6, us[1] - 1, bx, by + band[0] + 14, INK, 1, 'data-del="forstoringslinje"');
  // rutan: papperet (två block med poren emellan), lerkornet ovanpå, vatten och joner
  const omr = [bx, by, bx + bw, by + bh], klippR = rundRuta10(omr), b1 = by + band[0], b2 = by + band[1], p1 = bx + por[0], p2 = bx + por[1];
  const block = [[bx, b1, p1, b2], [p2, b1, bx + bw, b2]];
  const KORN = [1.06, 0.95, 1.1, 0.97, 1.05, 0.94, 1.09, 0.96, 1.03, 0.95, 1.1, 0.96];
  let korn = Array.from({ length: 12 }, (_, k) => pa([0, 0], 86 * KORN[k], 8 + k * 30));
  const kMax = Math.max(...korn.map(p => p[1])), kc = [(p1 + p2) / 2, b1 - 0.5 - kMax];
  korn = korn.map(p => [p[0] + kc[0], p[1] + kc[1]]);
  const kornD = 2 * Math.min(...korn.map(p => Math.hypot(p[0] - kc[0], p[1] - kc[1])));
  ut += poly11(klipp10(korn, klippR), LERA10, `data-lerkorn="1" data-diameter="${r2(kornD)}"`, `stroke="${INK}" stroke-width="1.3" stroke-linejoin="round"`);
  ut += block.map(([x1, y1, x2, y2]) => poly11(klipp10(rekt11([x1, y1, x2, y2]), klippR), VATE, 'data-del="papper"', `stroke="${INK}" stroke-width="1.3"`)).join('');
  // joner: en i poren, två under papperet (natriumjon liten, kloridjon större, som D5)
  const joner = [{ x: (p1 + p2) / 2 + 7, y: b1 + 22, r: 7, l: '+' }, { x: bx + 30, y: b2 + 28, r: 10, l: '−' }, { x: bx + 196, y: b2 + 30, r: 7, l: '+' }];
  const krock = a => inutiPoly10(korn, a.x, a.y) || avstPoly10(korn, a.x, a.y) < a.r + 2 || block.some(([x1, y1, x2, y2]) => a.x + a.r + 2 > x1 && a.x - a.r - 2 < x2 && a.y + a.r + 2 > y1 && a.y - a.r - 2 < y2);
  const hinder = joner.map(j => ({ x: j.x, y: j.y, r: j.r }));
  const iPor = vattenIRuta10(rnd, 1, [p1, b1 - 6, p2, b2 + 6], hinder, 'm8-a1 por', a => krock(a) && !(a.x > p1 + a.r + 1 && a.x < p2 - a.r - 1));
  const ovan = vattenIRuta10(rnd, 2, [bx + 166, by, bx + bw, b1], hinder, 'm8-a1 ovan', krock);
  const under = vattenIRuta10(rnd, 3, [bx, b2, bx + bw, by + bh], hinder, 'm8-a1 under', krock);
  const vat = [...iPor, ...ovan, ...under];
  ut += vat.map(v => vatten8(v.x, v.y, v.v)).join('') + joner.map(j => jon8(j.x, j.y, j.r, j.l, { tag: 'data-passerar="1"' })).join('');
  ut += ruta10(bx, by, bw, bh, 'data-ruta="por"');
  ut += ledare11(p2 - 3, b1 + 16, p2 + 30, b1 + 16) + txt(p2 + 34, b1 + 21, 'por', 'font-size="14" text-anchor="start" data-namn="por"');
  M8.a1 = { kornD, por: p2 - p1, vat: vat.length, iPor: iPor.length, under: under.length };
  S11.skriv(F11('a1'), W, HH, 'En tratt med filterpapper där lera stannar i filtret och klart filtrat rinner ner i en bägare. En förstorad ruta visar vattenmolekyler och joner som passerar en por och ett lerkorn som stannar.', ut);
}

// ---------- A2. Sedimentation och dekantering (förlopp, steg 1–3) ----------
// 1: en grumlig suspension. 2: kornen har sjunkit till ett sediment på botten, klart vatten ovanför. 3: bägaren lutas och
// det klara vattnet rinner över i en annan bägare; sedimentet stannar. Vätskeytan är alltid vågrät.
const A2_8 = { X: [62, 186, 318], top: 62, bot: 196, w: 84, ny: 86, sed: 14, lut: 40 };
{
  const { X, top, bot, w, ny, sed, lut } = A2_8, HH = 230, rnd = slump(82);
  let ut = '';
  const ETIKETT = [['suspension'], ['sedimentet', 'har sjunkit'], ['häll av', 'försiktigt']];
  ETIKETT.forEach(([a, b], i) => { const x = i < 2 ? X[i] : 340; ut += steg6(x, 16, i + 1, a) + (b ? txt(x + 6, 32, b, 'font-size="14"') : ''); });
  // 1 och 2
  [0, 1].forEach(i => { const cx = X[i], inre = bagareInre11(cx, ny, bot, w);
    ut += `  <g data-steg-del="${i + 1}">\n` + bagare9(cx, top, bot, w, ny);
    if (i === 0) ut += prickarI11(rnd, 70, inre, LERA10, 1.7, 'data-lera="1"');
    else ut += skikt11(inre, bot - 1 - sed, bot, LERA10, 'data-sediment="1"') + linje(cx - w / 2 + 1, bot - 1 - sed, cx + w / 2 - 1, bot - 1 - sed, INK, 0.8);
    ut += '  </g>\n'; });
  // 3: den lutade bägaren (vriden kring sitt nedre vänstra hörn) och den mottagande bägaren
  const c = [X[2], 118], R = p => rot11(p, c, lut), x1 = c[0] - w / 2, x2 = c[0] + w / 2, d0 = c[1] - (bot + top) / 2;
  const inreL = [[x1 + 1, top + d0], [x2 - 1, top + d0], [x2 - 1, bot + d0 - 1], [x1 + 1, bot + d0 - 1]].map(R);
  const kant = R([x2, top + d0]), niva = kant[1] + 4;
  const sedL = [[x1 + 1, bot + d0 - 1 - sed], [x2 - 1, bot + d0 - 1 - sed], [x2 - 1, bot + d0 - 1], [x1 + 1, bot + d0 - 1]].map(R);
  const vatten = klipp10(inreL, rekt11([-1e4, niva, 1e4, 1e4]));
  ut += `  <g data-steg-del="3">\n` + poly11(vatten, VATSKA, 'data-del="vatten"') + poly11(sedL, LERA10, 'data-sediment="1"');
  const kontur = [[x1, top + d0], [x1, bot + d0 - 6], [x1 + 6, bot + d0], [x2 - 6, bot + d0], [x2, bot + d0 - 6], [x2, top + d0]].map(R);
  ut += `  <path d="${vag11(kontur)}" fill="none" ${KONTUR11} data-del="bagare" data-lutad="${lut}"/>\n`;
  const mx = 412, mtop = 150, mbot = 218, mw = 48;
  ut += bagare9(mx, mtop, mbot, mw, mbot - 20, VATSKA, 'data-mottagare="1"');
  ut += rinner11(`M${r2(kant[0] + 1)} ${r2(kant[1] + 2)}C${r2(kant[0] + 14)} ${r2(kant[1] + 4)} ${r2(mx - 6)} ${r2(kant[1] + 20)} ${r2(mx - 4)} ${r2(mbot - 21)}`, 'data-dekantering="1"');
  ut += '  </g>\n';
  M8.a2 = { kant, niva, lut };
  S11.skriv(F11('a2'), W, HH, 'Tre steg: en grumlig suspension, kornen har sjunkit till botten och vattnet är klart, och vattnet hälls försiktigt över i en annan bägare medan sedimentet stannar.', ut);
}

// ---------- A3. Centrifugering av blod (struktur) ----------
// Till vänster rotorn ovanifrån med fyra provrör som pekar utåt (botten ytterst) och en böjd pil för rotationen. Till höger
// ett provrör före (jämnt mörkrött) och ett efter (röda blodkroppar i botten, gul plasma överst), med namnen.
const A3_8 = { c: [104, 120], R: 84, ror: [24, 78], rr: 9, X: [262, 318], top: 54, bot: 200, r: 13, gr: 138 };
{
  const { c, R, ror, rr, X, top, bot, r, gr } = A3_8, HH = 236;
  let ut = cirkel(c[0], c[1], R, KALK, INK, 1.8, 'data-del="rotor"');
  for (const g of [45, 135, 225, 315]) {   // provröret ritat stående rakt nedåt (mynningen inåt, botten utåt) och vridet till g
    const t0 = c[1] + ror[0], b0 = c[1] + ror[1], V = p => rot11(p, c, g - 90);
    const fyll = klipp10(provrorInre11(c[0], t0, b0, rr), rekt11([-1e4, t0 + 8, 1e4, 1e4])).map(V);
    const kont = [[c[0] - rr, t0], [c[0] - rr, b0 - rr], ...Array.from({ length: 13 }, (_, k) => pa([c[0], b0 - rr], rr, 180 - k * 15)), [c[0] + rr, t0]].map(V);
    ut += `  <g data-rotorror="${g}">\n` + poly11(fyll, BLOD11, 'data-blod="1"') + `  <path d="${vag11(kont)}" fill="none" ${KONTUR11}/>\n  </g>\n`;
  }
  ut += cirkel(c[0], c[1], 12, GRA, INK, 1.4, 'data-del="nav"');
  // rotationen: en böjd pil utanför rotorn
  const bage = Array.from({ length: 31 }, (_, k) => pa(c, R + 12, -150 + k * 2.6));
  ut += `  <path d="${vag11(bage.slice(0, -2))}" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round" data-rotation="1"/>\n` + pil(...bage[bage.length - 4], ...pa(c, R + 12, -150 + 30 * 2.6 + 4), INK, 2, 'data-rotation="1"');
  ut += txt(c[0], HH - 8, 'centrifug', 'font-size="15" font-weight="bold"');
  // före och efter
  [['före', null], ['efter', gr]].forEach(([namn, g], i) => { const cx = X[i], inre = provrorInre11(cx, top, bot, r);
    ut += `  <g data-prov="${namn}">\n` + txt(cx, top - 16, namn, 'font-size="15" font-weight="bold"');
    if (g == null) ut += skikt11(inre, top + 22, 1e4, BLOD11, 'data-blod="1"');
    else ut += skikt11(inre, top + 22, g, PLASMA11, 'data-plasma="1"') + skikt11(inre, g, 1e4, BLOD11, 'data-blodkroppar="1"') + linje(cx - r + 1, g, cx + r - 1, g, INK, 0.8);
    ut += provror11(cx, top, bot, r) + '  </g>\n'; });
  ut += ledare11(X[1] + r - 3, (top + 22 + gr) / 2, X[1] + 30, (top + 22 + gr) / 2) + txt(X[1] + 34, (top + 22 + gr) / 2 + 5, 'blodplasma', 'font-size="14" text-anchor="start" data-namn="plasma"');
  ut += ledare11(X[1] + r - 3, (gr + bot) / 2, X[1] + 30, (gr + bot) / 2) + txt(X[1] + 34, (gr + bot) / 2 - 3, 'röda', 'font-size="14" text-anchor="start" data-namn="blodkroppar"') + txt(X[1] + 34, (gr + bot) / 2 + 14, 'blodkroppar', 'font-size="14" text-anchor="start"');
  S11.skriv(F11('a3'), W, HH, 'En centrifug sedd ovanifrån med provrör som snurrar, och ett blodprov före och efter centrifugering, med röda blodkroppar i botten och gul plasma överst.', ut);
}

// ---------- B1. Indunstning (förlopp, steg 1–3) ----------
// Samma uppställning tre gånger: skålen på en trefot över brännaren. 1: klar saltlösning. 2: mindre vätska, ångstreck
// uppåt. 3: torr skål med vita saltkristaller.
const B1_8 = { X: [74, 220, 366], y: 110, w: 100, d: 26, tf: 142, bord: 206, niva: [118, 128, null] };
{
  const { X, y, w, d, tf, bord, niva } = B1_8, HH = 214;
  let ut = '';
  const ETIKETT = [['saltlösning', 'värms'], ['vattnet', 'förångas'], ['saltet blir', 'kvar']];
  X.forEach((cx, i) => {
    const inre = skalInre11(cx, y, w, d);
    ut += `  <g data-steg-del="${i + 1}">\n` + steg6(cx, 16, i + 1, ETIKETT[i][0]) + txt(cx + 6, 32, ETIKETT[i][1], 'font-size="14"');
    if (niva[i]) ut += poly11(klipp10(inre, rekt11([-1e4, niva[i], 1e4, 1e4])), VATSKA, `data-losning="${niva[i]}"`);
    if (i === 1) for (const dx of [-24, 0, 24]) ut += anga11(cx + dx, niva[i] - 8, niva[i] - 52);
    if (i === 2) { const KR = [[-22, 6], [-12, 3], [-2, 1], [8, 2], [18, 5], [-17, -2], [-6, -4], [4, -5], [13, -2], [-1, -11]]; for (const [dx, dy] of KR) ut += kristall11(cx + dx, y + d - 7 + dy); }
    ut += skal11(cx, y, w, d) + trefot11(cx, tf, w + 6, bord) + brannare11(cx, bord - 6, 28) + '  </g>\n';
  });
  S11.skriv(F11('b1'), W, HH, 'Tre steg: en skål med saltlösning över en låga, vattnet förångas, och vita saltkristaller ligger kvar i den torra skålen.', ut);
}

// ---------- B2. Destillation (förlopp, steg 1–5) ----------
// Kolven med saltvatten på en trefot över brännaren, termometern i halsen vid sidoröret, sidoröret till kylaren som lutar
// nedåt åt höger, kylvattnet in nedtill och ut upptill (blå pilar), bägaren under kylarens ände. Stegen med nummer vid
// den del de gäller.
const B2_8 = { kx: 92, ky: 146, kr: 42, hals: 54, arm: 74, k1: [150, 92], k2: [346, 178], bx: 362 };
{
  const { kx, ky, kr, hals, arm, k1, k2, bx } = B2_8, HH = 250, bord = 244;
  let ut = '';
  // kolven med saltvattnet, trefot och brännare
  ut += poly11(klipp10(kolvInre11(kx, ky, kr), rekt11([-1e4, ky + 6, 1e4, 1e4])), VATSKA, 'data-saltvatten="1"');
  ut += kolv11(kx, ky, kr, hals) + rekt(kx - 10, hals - 8, 20, 10, GRA, `rx="2" stroke="${INK}" stroke-width="1.2" data-del="propp"`);
  ut += trefot11(kx, ky + kr + 2, 96, bord) + brannare11(kx, bord - 6, 30);
  ut += termometer11(kx, hals - 22, arm + 2);
  // ångan stiger i halsen
  ut += pil(kx - 0, ky - 18, kx, ky - kr + 4, INK, 1.4, 'data-anga-pil="1"');
  // sidoröret och kylaren
  ut += glasror11(`M${kx + 7} ${arm}L${r2(k1[0])} ${r2(k1[1])}`, 'data-del="sidoror"');
  const ky_ = kylare11(k1, k2);
  ut += ky_.svg;
  // kondenserade droppar i innerrörets nedre del och destillatet som droppar ner i bägaren
  for (const t of [0.62, 0.74, 0.86]) { const p = ky_.P(t); ut += cirkel(p[0], p[1] + 0.5, 1.6, VATSKA, INK, 0.6, 'data-kondens="1"'); }
  ut += bagare9(bx, 196, bord - 2, 50, bord - 18, VATSKA, 'data-destillat="1"') + droppe11(k2[0] + 6, k2[1] + 12) + droppe11(k2[0] + 6, k2[1] + 30);
  ut += txt(ky_.pin[0] + 8, ky_.pin[1] + 6, 'in', 'font-size="14" text-anchor="start"') + txt(ky_.put[0] + 8, ky_.put[1] + 2, 'ut', 'font-size="14" text-anchor="start"');
  // stegen
  ut += steg6(kx + 12, 22, 2, 'ångan stiger', 'start') + ledare11(kx + 16, 28, kx + 5, hals - 12);
  const m = ky_.P(0.5);
  ut += steg6(m[0] + 4, m[1] - 64, 3, 'ångan kyls och', 'start') + txt(m[0] + 18, m[1] - 48, 'kondenserar', 'font-size="14" text-anchor="start"') + ledare11(m[0] + 22, m[1] - 43, m[0] + 6, m[1] - 15);
  ut += steg6(150, 204, 1, 'saltvattnet värms', 'start') + ledare11(148, 199, kx + 30, ky + 18);
  ut += steg6(150, 222, 5, 'saltet blir kvar', 'start') + ledare11(148, 217, kx + 26, ky + 28);
  ut += steg6(150, 242, 4, 'destillatet droppar ner', 'start') + ledare11(310, 237, bx - 26, bord - 10);
  S11.skriv(F11('b2'), W, HH, 'En destillationsuppställning i fem steg: saltvatten värms i en kolv, ångan stiger förbi en termometer, kondenserar i en kylare med kallt vatten runt, droppar ner i en bägare, och saltet blir kvar i kolven.', ut);
}

// ---------- B3. Indunstning och destillation jämförda (struktur) ----------
// Två kolumner med punkter under varandra som m6-a2 och m7-a2: rubriken i fetstil, punkterna i signaturfärg.
const B3_8 = [{ x: 8, rubrik: 'indunstning', rader: [['vätskan förångas och', 'försvinner'], ['det lösta ämnet tas', 'tillvara'], ['exempel: havssalt']] },
  { x: 232, rubrik: 'destillation', rader: [['vätskan förångas och', 'kondenseras igen'], ['vätskan tas tillvara'], ['exempel: destillerat', 'vatten']] }];
{
  const HH = 186;
  let ut = linje(220, 6, 220, HH - 6, INK, 1, 'data-del="delare"');
  for (const k of B3_8) {
    ut += txt(k.x, 22, k.rubrik, `font-size="16" font-weight="bold" text-anchor="start" data-rubrik="${k.rubrik}"`);
    let y = 54;
    k.rader.forEach(rad => { ut += cirkel(k.x + 4, y - 5, 4, SIGN, INK, 0.8, 'data-punkt="1"');
      rad.forEach((t, j) => { ut += txt(k.x + 16, y + j * 19, t, `font-size="15" text-anchor="start" data-kolumn="${k.rubrik}"`); });
      y += rad.length * 19 + 16; });
  }
  S11.skriv(F11('b3'), W, HH, 'Jämförelse av indunstning, där det lösta ämnet tas tillvara, och destillation, där vätskan tas tillvara.', ut);
}

// ---------- C1. Kromatografi av svart tusch (förlopp, steg 1–3) ----------
// Tre bägare med lite vatten och en pappersremsa som hänger från en pinne. Startlinjen och den svarta pricken ovanför
// vattenytan. 1: torr remsa. 2: vattnet har sugits upp förbi pricken, färgerna börjar dela sig. 3: kromatogrammet med en
// gul, en röd och en blå fläck på olika höjd, den svarta pricken borta.
const C1_8 = { X: [74, 220, 366], top: 62, bot: 214, w: 84, ny: 190, rt: 56, rb: 204, rw: 26, start: 172, front: [null, 128, 74], flack: [[GUL, 92], [SYRE, 116], [BLA11, 142]] };
{
  const { X, top, bot, w, ny, rt, rb, rw, start, front, flack } = C1_8, HH = 222;
  let ut = '';
  const ETIKETT = [['prick ovanför', 'vattenytan'], ['vattnet', 'sugs upp'], ['kromatogram']];
  X.forEach((cx, i) => {
    ut += `  <g data-steg-del="${i + 1}">\n` + steg6(cx, 16, i + 1, ETIKETT[i][0]) + (ETIKETT[i][1] ? txt(cx + 6, 32, ETIKETT[i][1], 'font-size="14"') : '');
    ut += bagare9(cx, top, bot, w, ny);
    ut += rekt(cx - rw / 2, rt, rw, rb - rt, VATE, `stroke="${INK}" stroke-width="1.1" data-del="remsa"`);
    const f = front[i] || ny;
    ut += rekt(cx - rw / 2 + 0.6, f, rw - 1.2, rb - f - 0.6, VATSKA, `data-vat="${f}"`);
    ut += linje(cx - rw / 2 + 2, start, cx + rw / 2 - 2, start, GRA, 1, 'data-startlinje="1"');
    if (i === 0) ut += cirkel(cx, start, 4.5, KOL, INK, 0.6, 'data-prick="svart"');
    // steg 2: samma ordning som i kromatogrammet (gul överst, sedan röd, sedan blå), tätare och närmare startlinjen
    if (i === 1) flack.forEach(([farg], k) => { const y = start - 8 - (2 - k) * 7; ut += `  <ellipse cx="${cx}" cy="${y}" rx="5" ry="3.6" fill="${farg}" stroke="${INK}" stroke-width="0.5" data-flack="${k}" data-hojd="${y}"/>\n`; });
    if (i === 2) flack.forEach(([farg, y], k) => { ut += `  <ellipse cx="${cx}" cy="${y}" rx="7" ry="5" fill="${farg}" stroke="${INK}" stroke-width="0.6" data-flack="${k}" data-hojd="${y}"/>\n`; });
    ut += linje(cx - w / 2 - 8, rt, cx + w / 2 + 8, rt, VED, 5, 'data-del="pinne"') + '  </g>\n';
  });
  S11.skriv(F11('c1'), W, HH, 'Tre steg: en svart tuschprick på en pappersremsa i vatten, vattnet sugs upp förbi pricken, och färdiga fläckar i gult, rött och blått på olika höjd.', ut);
}

// ---------- C2. Extraktion i separertratt (förlopp, steg 1–4) ----------
// Samma separertratt fyra gånger, med en bägare under. 1: färglös opolär vätska överst, blått vatten underst. 2: tratten
// lutad och skakad (rörelsestreck), vätskorna blandade (blå prickar i det färglösa). 3: två lager igen, det övre blått och
// det undre nästan färglöst (ljusblått som vatten). 4: kranen öppen, vattnet rinner ner i bägaren, det blå lagret kvar.
// Steg 4 rättat 2026-12-21 (kompletterande arbetsorder Materia, punkt 4): proppen är avtagen vid avtappningen och ligger
// bredvid bägaren; i steg 1–3 sitter den i. Tidigare satt proppen kvar i steg 4 (git-historiken).
const C2_8 = { X: [56, 164, 276, 386], top: 54, bot: 178, w: 66, yta: 84, grans: 124 };
{
  const { X, top, bot, w, yta, grans } = C2_8, HH = 250, rnd = slump(83);
  let ut = '';
  const ETIKETT = [['två lager'], ['skaka'], ['färgämnet', 'har flyttat'], ['tappa ut det', 'undre lagret']];
  X.forEach((cx, i) => {
    const inre = sepInre11(cx, top, bot, w);
    ut += `  <g data-steg-del="${i + 1}">\n` + steg6(cx, 16, i + 1, ETIKETT[i][0]) + (ETIKETT[i][1] ? txt(cx + 6, 32, ETIKETT[i][1], 'font-size="14"') : '');
    let tratt = '';
    if (i === 0) tratt += skikt11(inre, yta, grans, VATE, 'data-lager="opolart" data-farg="ofargat"') + skikt11(inre, grans, 1e4, BLA11, 'data-lager="vatten" data-farg="blatt"');
    if (i === 1) { const bland = klipp10(inre, rekt11([-1e4, yta - 4, 1e4, 1e4])); tratt += poly11(bland, VATE, 'data-blandat="1"') + prickarI11(rnd, 46, bland, BLA11, 2.2, 'data-bla-prick="1"'); }
    if (i === 2) tratt += skikt11(inre, yta, grans, BLA11, 'data-lager="opolart" data-farg="blatt"') + skikt11(inre, grans, 1e4, VATSKA, 'data-lager="vatten" data-farg="ljust"');
    if (i === 3) { const ny = yta + (grans - yta) + 26; tratt += skikt11(inre, ny, 1e4, BLA11, 'data-lager="opolart" data-farg="blatt"'); }
    if (i > 0 && i < 3) tratt += '';
    tratt += separertratt11(cx, top, bot, w, i === 3, '', i !== 3);
    if (i === 1) { const c = [cx, (top + bot) / 2]; ut += `  <g transform="rotate(-38 ${c[0]} ${c[1]})" data-lutad="1">\n${tratt}  </g>\n`;
      for (const [dx, dy, l] of [[-46, -38, 12], [-50, -22, 14], [42, 40, 12], [46, 56, 14]]) ut += linje(cx + dx, top + 60 + dy, cx + dx + (dx < 0 ? -l : l), top + 60 + dy - 4, INK, 1.4, 'data-rorelse="1"'); }
    else ut += tratt;
    ut += bagare9(cx, 214, 246, 48, i === 3 ? 226 : null, VATSKA, 'data-bagare="1"');
    if (i === 3) ut += rinner11(`M${cx} ${bot + 31}V${226}`, 'data-tappas="1"') + rekt(cx + 30, 234, 20, 12, GRA, `rx="2" stroke="${INK}" stroke-width="1.2" data-del="propp" data-propp="avtagen"`);
    ut += '  </g>\n';
  });
  S11.skriv(F11('c2'), W, HH, 'Fyra steg med en separertratt: en färglös opolär vätska över blått vatten, tratten skakas, den opolära vätskan har blivit blå och vattnet nästan färglöst, och vattnet tappas ut genom kranen.', ut);
}

// ---------- C3. GC-MS i tre steg (förlopp, steg 1–3; arbetsordern Materia 8C v2, 2026-12-21) ----------
// Tre steg från vänster till höger, som C1 (bredden räcker för 12 px: 14 enheter blir 15,7 px på sidan).
// 1 gaskromatograf: ett provrör med provet, ångan (förångas) går genom ett glasrör in i ett långt hoprullat rör; ut ur
// spolens nedre ände (till vänster) kommer tre små moln (gult, rött, blått) efter varandra längs utloppet, märkta "ämnena kommer ut vid
// olika tider". 2 masspektrometer: det blå molnet går in i en låda där en molekyl (fyra kulor i rad) ritas sönder i
// bitar (två kulor, en, en). 3 mönster: ett stapeldiagram utan siffror med sex staplar av olika höjd, märkt "ämnets
// fingeravtryck". Staplarna i det blå ämnets färg: det är det blå ämnets mönster.
const C3_8 = { X: [74, 220, 366], spole: { x1: 40, x2: 108, y0: 46, dy: 13, n: 5 }, ut: 146, moln: [[GUL, 72], [SYRE, 102], [BLA11, 132]],
  lada: [166, 84, 108, 80], staplar: [26, 58, 16, 72, 38, 22], bas: 164, sx: 318, sb: 9, sd: 17 };
{
  const { X, spole, ut: uy, moln, lada, staplar, bas, sx, sb, sd } = C3_8, HH = 232;
  const smaMoln = (cx, yb, farg, tag) => { const s = 0.3, x0 = cx - 42 * s;
    return `  <path d="M${r2(x0)} ${r2(yb)}a${r2(18 * s)} ${r2(18 * s)} 0 0 1 ${r2(22 * s)} ${r2(-26 * s)}a${r2(24 * s)} ${r2(24 * s)} 0 0 1 ${r2(44 * s)} ${r2(-4 * s)}a${r2(18 * s)} ${r2(18 * s)} 0 0 1 ${r2(18 * s)} ${r2(30 * s)}Z" fill="${farg}" stroke="${INK}" stroke-width="1.1" ${tag}/>\n`; };
  let ut = '';
  // 1. gaskromatografen
  ut += `  <g data-steg-del="1">\n` + steg6(X[0], 16, 1, 'gaskromatograf');
  { const vx = 18, vt = 62, vb = 104, vr = 8, mitt = (spole.x1 + spole.x2) / 2, rx = (spole.x2 - spole.x1) / 2;
    ut += skikt11(provrorInre11(vx, vt, vb, vr), 88, 1e4, VATSKA, 'data-prov="1"');
    moln.forEach(([f], k) => { ut += cirkel(vx - 3 + k * 3, 94 + (k % 2) * 4, 1.8, f, 'none', 0, 'data-provprick="1"'); });
    ut += provror11(vx, vt, vb, vr, 'data-provror="1"') + anga11(vx, 84, 66, 'data-forangas="1"');
    // glasröret från provröret upp till spolens övre ände
    ut += glasror11(`M${vx} ${vt + 4}V${spole.y0 - 14}H${spole.x1}V${spole.y0}`, 'data-in="1"');
    // spolen: ett hoprullat rör, varven som ellipser under varandra
    for (let i = 0; i < spole.n; i++) { const y = spole.y0 + 8 + i * spole.dy;
      ut += `  <ellipse cx="${mitt}" cy="${y}" rx="${rx}" ry="7" fill="none" stroke="${INK}" stroke-width="5" data-varv="${i + 1}"/>\n` +
        `  <ellipse cx="${mitt}" cy="${y}" rx="${rx}" ry="7" fill="none" stroke="${VATE}" stroke-width="2.4"/>\n`; }
    // utloppet: ner från spolens nedre ände och åt höger mot masspektrometern
    const ny = spole.y0 + 8 + (spole.n - 1) * spole.dy + 7;
    ut += glasror11(`M${spole.x1} ${ny - 7}V${uy}H${lada[0] - 2}`, 'data-utlopp="1"');
    moln.forEach(([f, x], k) => { ut += smaMoln(x, uy + 3, f, `data-moln="${k}"`); });
    ut += txt(X[0], 190, 'ämnena kommer ut', 'font-size="14" data-etikett="tider"') + txt(X[0], 207, 'vid olika tider', 'font-size="14" data-etikett="tider"'); }
  ut += '  </g>\n';
  // 2. masspektrometern: lådan, molekylen hel till vänster, bitarna till höger
  ut += `  <g data-steg-del="2">\n` + steg6(X[1], 16, 2, 'masspektrometer');
  { const [lx, ly, lw, lh] = lada, my = ly + lh / 2 - 8;
    ut += rekt(lx, ly, lw, lh, VATE, `stroke="${INK}" stroke-width="1.8" rx="4" data-lada="1"`);
    const kula = (x, y, tag) => cirkel(x, y, 5.5, BLA11, INK, 1, tag);
    let hel = linje(lx + 14, my, lx + 14 + 3 * 11, my, INK, 1.6);
    for (let i = 0; i < 4; i++) hel += kula(lx + 14 + i * 11, my, 'data-hel="1"');
    ut += hel + pil6(lx + 54, my, lx + 70, my, 'data-sonder="1"', 1.4);
    // bitarna: två kulor, en, en
    ut += linje(lx + 80, my - 20, lx + 91, my - 16, INK, 1.6) + kula(lx + 80, my - 20, 'data-bit="1"') + kula(lx + 91, my - 16, 'data-bit="1"');
    ut += kula(lx + 94, my + 6, 'data-bit="2"') + kula(lx + 80, my + 24, 'data-bit="3"');
  }
  ut += '  </g>\n';
  // 3. mönstret: stapeldiagram utan siffror
  ut += `  <g data-steg-del="3">\n` + steg6(X[2], 16, 3, 'mönster');
  { const ax = sx - 8, bx = sx + staplar.length * sd;
    staplar.forEach((h, i) => { ut += rekt(sx + i * sd, bas - h, sb, h, BLA11, `stroke="${INK}" stroke-width="0.9" data-stapel="${h}"`); });
    ut += linje(ax, bas, bx, bas, INK, 1.6, 'data-axel="x"') + linje(ax, bas, ax, bas - 86, INK, 1.6, 'data-axel="y"');
    ut += txt(X[2], 190, 'ämnets', 'font-size="14" data-etikett="fingeravtryck"') + txt(X[2], 207, 'fingeravtryck', 'font-size="14" data-etikett="fingeravtryck"'); }
  ut += '  </g>\n';
  // pilen från lådan till diagrammet
  ut += pil6(lada[0] + lada[2] + 4, lada[1] + lada[3] / 2, sx - 16, lada[1] + lada[3] / 2, 'data-till="3"');
  S11.skriv(F11('c3'), W, HH, 'Tre steg: ett prov förångas och går genom ett långt hoprullat rör, där ämnena kommer ut vid olika tider. Varje ämne slås sönder i en masspektrometer och ger ett eget mönster av staplar, som ett fingeravtryck.', ut);
  M8.c3 = { HH };
}

// ---------- D1. Flockning och fällning jämförda (struktur) ----------
// Två kolumner med en ruta vatten överst, en pil ned och en ruta under. Flockning: små lerkorn utspridda → samma korn
// ihopklumpade i en flock; ”inget nytt ämne bildas”. Fällning: lösta joner (små ringar med laddning) och ett tillsatt
// ämne → små fasta korn av ett nytt ämne (vita, kantiga); ”kemisk reaktion, nytt ämne”.
const D1_8 = { X: [110, 330], bw: 180, y1: 34, y2: 104, y3: 138, y4: 208 };
{
  const { X, bw, y1, y2, y3, y4 } = D1_8, HH = 246, rnd = slump(84);
  let ut = linje(220, 8, 220, HH - 8, INK, 0.8, 'data-del="delare"');
  const ruta = (cx, ya, yb, tag) => rekt(cx - bw / 2, ya, bw, yb - ya, VATSKA, `rx="6" stroke="${INK}" stroke-width="1.6" ${tag}`);
  // flockning
  { const cx = X[0], N = 22;
    const pkt = placera(rnd, N, [cx - bw / 2 + 10, y1 + 10, cx + bw / 2 - 10, y2 - 10], (x, y, u) => u.every(q => Math.hypot(q.x - x, q.y - y) >= 16), (x, y, u) => Math.min(...u.map(q => Math.hypot(q.x - x, q.y - y)), 40), 'm8-d1 flock');
    const flock = []; const fc = [cx, (y3 + y4) / 2];
    for (let k = 0; flock.length < N; k++) { const g = k * 137.5, rr = 4.2 * Math.sqrt(k + 0.5); flock.push([fc[0] + rr * Math.cos(rad(g)) * 1.25, fc[1] + rr * Math.sin(rad(g)) * 0.9]); }
    ut += `  <g data-kolumn="flockning">\n` + txt(cx, 20, 'flockning', 'font-size="15" font-weight="bold"') + ruta(cx, y1, y2, 'data-ruta="fore"') + ruta(cx, y3, y4, 'data-ruta="efter"');
    ut += pkt.map(p => cirkel(p.x, p.y, 3.4, LERA10, INK, 0.6, 'data-lerkorn="fore"')).join('') + flock.map(([x, y]) => cirkel(x, y, 3.4, LERA10, INK, 0.6, 'data-lerkorn="flock"')).join('');
    ut += pil(cx, y2 + 4, cx, y3 - 4, INK, 2, 'data-pil="1"') + txt(cx, y4 + 24, 'inget nytt ämne bildas', 'font-size="14" data-under="1"') + '  </g>\n';
    M8.d1 = { fore: pkt.length, flock: flock.length }; }
  // fällning
  { const cx = X[1];
    ut += `  <g data-kolumn="fallning">\n` + txt(cx, 20, 'fällning', 'font-size="15" font-weight="bold"') + ruta(cx, y1, y2, 'data-ruta="fore"') + ruta(cx, y3, y4, 'data-ruta="efter"');
    const NEG = [[-70, 16], [-38, 42], [-6, 18], [26, 46], [60, 22], [-54, 56], [10, 58]];
    ut += NEG.map(([dx, dy]) => jon8(cx + dx, y1 + dy, 8, '−', { tag: 'data-lost="1"' })).join('');
    // det tillsatta ämnet: positiva joner som kommer in uppifrån till höger (pil och namn)
    const POS = [[52, 50], [74, 40], [-22, 34]];
    ut += POS.map(([dx, dy]) => jon8(cx + dx, y1 + dy, 6.5, '+', { tag: 'data-tillsatt="1"' })).join('');
    ut += pil(cx - 30, y2 + 4, cx - 30, y3 - 4, INK, 2, 'data-pil="1"') + txt(cx - 20, (y2 + y3) / 2 + 5, '+ tillsatt ämne', 'font-size="14" text-anchor="start" data-namn="tillsatt"');
    // de fasta kornen
    const KORN = [[-56, 26, 0], [-12, 46, 30], [36, 22, 60], [64, 52, 15], [-60, 58, 45]];
    const korn = (x, y, v) => poly11([[-6, -5], [5, -6], [7, 3], [0, 7], [-7, 3]].map(p => rot11([x + p[0], y + p[1]], [x, y], v)), KALK, 'data-fast="1"', `stroke="${INK}" stroke-width="0.9" stroke-linejoin="round"`);
    ut += KORN.map(([dx, dy, v]) => korn(cx + dx, y3 + dy, v)).join('');
    ut += txt(cx, y4 + 24, 'kemisk reaktion, nytt ämne', 'font-size="14" data-under="1"') + '  </g>\n'; }
  S11.skriv(F11('d1'), W, HH, 'Till vänster flockning, där små lerkorn klumpar ihop sig till en flock. Till höger fällning, där lösta joner reagerar med ett tillsatt ämne och bildar små fasta korn av ett nytt ämne.', ut);
}

// ---------- D2 och D3. Vattenverket och reningsverket (förlopp, steg 1–5) ----------
// Schematiska bassänger (rundade rutor med vatten) i rad från vänster till höger, vattnets väg med pilar mellan dem.
// Stegen med nummer och namn växelvis under och över bassängerna, så att namnen får plats.
const BAS8 = { y: 92, h: 56 };
const bassang11 = (x, w, tag = '') => rekt(x, BAS8.y, w, BAS8.h, 'none', `rx="5" stroke="${INK}" stroke-width="1.8" ${tag}`);
const bassangVatten11 = (x, w, farg = VATSKA) => rekt(x + 1, BAS8.y + 8, w - 2, BAS8.h - 9, farg, 'data-del="vatten"');
const etikett11 = (cx, nr, rader, over) => { const y0 = over ? BAS8.y - 14 - (rader.length - 1) * 17 : BAS8.y + BAS8.h + 22;
  return steg6(cx, y0, nr, rader[0]) + rader.slice(1).map((t, j) => txt(cx + 6, y0 + 17 * (j + 1), t, 'font-size="14"')).join(''); };
const galler11 = (x, w) => [0.3, 0.45, 0.6, 0.75].map(f => linje(x + w * f, BAS8.y + 4, x + w * f, BAS8.y + BAS8.h - 2, INK, 2, 'data-galler="1"')).join('');
const sjo11 = (x, w, tag = '') => `  <path d="M${x} ${BAS8.y + 20}Q${x + w / 2} ${BAS8.y + 12} ${x + w} ${BAS8.y + 20}V${BAS8.y + BAS8.h - 6}Q${x + w / 2} ${BAS8.y + BAS8.h + 4} ${x} ${BAS8.y + BAS8.h - 6}Z" fill="${VATSKA}" stroke="${INK}" stroke-width="1.4" ${tag}/>\n`;
const flodPil11 = (x1, x2) => pil(x1, BAS8.y + 30, x2, BAS8.y + 30, INK, 2, 'data-vattnets-vag="1"');
{
  // D2 vattenverket: sjö → 1 galler → 2 flockningsmedel → 3 bassäng → 4 sandfilter → 5 desinfektion → kran
  const HH = 206, rnd = slump(85), bw = 52, X = [56, 124, 192, 260, 328];
  let ut = sjo11(4, 40, 'data-del="sjo"') + txt(24, BAS8.y + BAS8.h + 22, 'sjö', 'font-size="14" font-weight="bold"');
  const ETIKETT = [['galler', '(filtrering)'], ['flockningsmedel', '(flockning)'], ['bassäng', '(sedimentation)'], ['sandfilter', '(filtrering)'], ['desinfektion']];
  X.forEach((x, i) => {
    ut += `  <g data-steg-del="${i + 1}">\n` + bassangVatten11(x, bw);
    const omr = [x + 3, BAS8.y + 11, x + bw - 3, BAS8.y + BAS8.h - 3];
    if (i === 0) ut += prickarI11(rnd, 14, rekt11(omr), LERA10, 1.6, 'data-lera="1"') + galler11(x, bw) + [[0.16, 0.3], [0.2, 0.62], [0.12, 0.8]].map(([fx, fy]) => rekt(x + bw * fx - 3, BAS8.y + BAS8.h * fy - 2, 7, 4, VED, `stroke="${INK}" stroke-width="0.6" data-skrap="1"`)).join('');
    if (i === 1) { ut += prickarI11(rnd, 10, rekt11(omr), LERA10, 1.6, 'data-lera="1"');
      for (const [fx, fy] of [[0.3, 0.45], [0.7, 0.7]]) for (let k = 0; k < 7; k++) ut += cirkel(x + bw * fx + 4.5 * Math.cos(k * 2.4) * Math.sqrt(k) / 1.4, BAS8.y + BAS8.h * fy + 4.5 * Math.sin(k * 2.4) * Math.sqrt(k) / 1.4, 2, LERA10, INK, 0.4, 'data-flock="1"');
      ut += pil(x + bw / 2, BAS8.y - 9, x + bw / 2, BAS8.y + 7, INK, 1.6, 'data-tillsats="1"'); }
    if (i === 2) ut += rekt(x + 1, BAS8.y + BAS8.h - 9, bw - 2, 8, LERA10, 'data-sediment="1"');
    if (i === 3) ut += rekt(x + 1, BAS8.y + 30, bw - 2, BAS8.h - 31, SAND10, 'data-sand="1"') + linje(x + 1, BAS8.y + 30, x + bw - 1, BAS8.y + 30, INK, 0.8);
    ut += bassang11(x, bw, `data-bassang="${i + 1}"`) + etikett11(x + bw / 2, i + 1, ETIKETT[i], i % 2 === 1) + '  </g>\n';
    if (i < 4) ut += flodPil11(x + bw + 2, X[i + 1] - 2);
  });
  ut += flodPil11(44, X[0] - 2);
  // kranen: ett rör från sista bassängen, en pip nedåt och en droppe
  const kx = X[4] + bw + 4;
  ut += glasror11(`M${kx} ${BAS8.y + 30}H${kx + 46}V${BAS8.y + 44}`, 'data-del="kran"').replace(new RegExp(`stroke="${VATE}"`), `stroke="${GRA}"`) + droppe11(kx + 46, BAS8.y + 58);
  ut += txt(kx + 30, BAS8.y + 14, 'kran', 'font-size="14" font-weight="bold"');
  S11.skriv(F11('d2'), W, HH, 'Ett vattenverk i fem steg från sjö till kran: galler, flockningsmedel, sedimentationsbassäng, sandfilter och desinfektion.', ut);
}
{
  // D3 reningsverket: avlopp → 1 galler → 2 sand och slam sjunker → 3 bakterier → 4 fosfat fälls ut → 5 renat vatten ut → sjö
  const HH = 206, rnd = slump(86), bw = 58, X = [52, 132, 212, 292];
  let ut = rekt(2, BAS8.y + 22, 40, 16, VATSKA, `stroke="${INK}" stroke-width="1.4" data-del="avlopp"`) + prickarI11(rnd, 6, rekt11([4, BAS8.y + 24, 40, BAS8.y + 36]), LERA10, 1.4) +
    txt(22, BAS8.y - 10, 'avlopp', 'font-size="14" font-weight="bold"');
  const ETIKETT = [['galler', '(mekanisk rening)'], ['sand och slam sjunker', '(mekanisk rening)'], ['bakterier', '(biologisk rening)'], ['fosfat fälls ut', '(kemisk rening)']];
  X.forEach((x, i) => {
    ut += `  <g data-steg-del="${i + 1}">\n` + bassangVatten11(x, bw);
    const omr = [x + 3, BAS8.y + 11, x + bw - 3, BAS8.y + BAS8.h - (i === 1 || i === 3 ? 12 : 3)];
    ut += prickarI11(rnd, [16, 10, 6, 0][i], rekt11(omr), LERA10, 1.6, 'data-lera="1"');
    if (i === 0) ut += galler11(x, bw) + [[0.16, 0.3], [0.2, 0.62], [0.12, 0.8]].map(([fx, fy]) => rekt(x + bw * fx - 3, BAS8.y + BAS8.h * fy - 2, 7, 4, VED, `stroke="${INK}" stroke-width="0.6" data-skrap="1"`)).join('');
    if (i === 1) ut += rekt(x + 1, BAS8.y + BAS8.h - 9, bw - 2, 8, SAND10, 'data-sediment="sand"') + rekt(x + 1, BAS8.y + BAS8.h - 13, bw - 2, 4, LERA10, 'data-sediment="slam"');
    if (i === 2) for (const [fx, fy, v] of [[0.25, 0.4, 20], [0.55, 0.32, -30], [0.75, 0.6, 10], [0.35, 0.75, -15], [0.62, 0.85, 35]]) ut += `  <rect x="${r2(x + bw * fx - 5)}" y="${r2(BAS8.y + BAS8.h * fy - 2.5)}" width="10" height="5" rx="2.5" fill="${SIGN}" stroke="${INK}" stroke-width="0.6" transform="rotate(${v} ${r2(x + bw * fx)} ${r2(BAS8.y + BAS8.h * fy)})" data-bakterie="1"/>\n`;
    if (i === 3) { ut += rekt(x + 1, BAS8.y + BAS8.h - 7, bw - 2, 6, KALK, 'data-sediment="fosfat"') + linje(x + 1, BAS8.y + BAS8.h - 7, x + bw - 1, BAS8.y + BAS8.h - 7, INK, 0.6);
      for (const [fx, fy] of [[0.3, 0.45], [0.6, 0.6], [0.45, 0.78], [0.75, 0.35]]) ut += kristall11(x + bw * fx, BAS8.y + BAS8.h * fy, 4.5, 'data-fosfat="1"');
      ut += pil(x + bw / 2, BAS8.y - 9, x + bw / 2, BAS8.y + 7, INK, 1.6, 'data-tillsats="1"'); }
    ut += bassang11(x, bw, `data-bassang="${i + 1}"`) + etikett11(x + bw / 2, i + 1, ETIKETT[i], i % 2 === 1) + '  </g>\n';
    if (i < 3) ut += flodPil11(x + bw + 2, X[i + 1] - 2);
  });
  ut += flodPil11(44, X[0] - 2);
  const sx = 392;
  ut += `  <g data-steg-del="5">\n` + flodPil11(X[3] + bw + 2, sx - 2) + sjo11(sx, 44, 'data-del="sjo"') + txt(sx + 22, BAS8.y - 10, 'sjö', 'font-size="14" font-weight="bold"');
  ut += steg6(438, BAS8.y + BAS8.h + 22, 5, 'renat vatten ut', 'end') + '  </g>\n';
  S11.skriv(F11('d3'), W, HH, 'Ett reningsverk i fem steg från avlopp till sjö: galler, sedimentation av sand och slam, biologisk rening med bakterier, fällning av fosfat och renat vatten ut.', ut);
}

// ---------- D4. Egenskap och metod (struktur) ----------
// Fem rader som m6-a2: en punkt i signaturfärg, egenskapen i fetstil och metoderna efter.
const D4_8 = [['kornstorlek', 'filtrering'], ['densitet', 'sedimentation, dekantering,', 'centrifugering'], ['löslighet', 'extraktion, kromatografi'], ['kokpunkt', 'indunstning, destillation'], ['magnetism', 'magnet']];
{
  let y = 24, ut = '';
  D4_8.forEach(([eg, ...met], i) => {
    ut += cirkel(12, y - 5, 4, SIGN, INK, 0.8, `data-punkt="${i + 1}"`) + txt(24, y, eg, `font-size="15" font-weight="bold" text-anchor="start" data-egenskap="${eg}"`);
    met.forEach((m, j) => { ut += txt(150, y + j * 19, m, `font-size="15" text-anchor="start" data-metod="${eg}"`); });
    y += 19 * met.length + 12;
  });
  const HH = y - 6;
  S11.skriv(F11('d4'), W, HH, 'Fem egenskaper och de separationsmetoder som bygger på dem: kornstorlek och filtrering, densitet och sedimentation, dekantering och centrifugering, löslighet och extraktion och kromatografi, kokpunkt och indunstning och destillation, magnetism och magnet.', ut);
}

// ---------- D5. Sand, salt och järnfilspån (förlopp, steg 1–3) ----------
// 1: en magnet över bägaren drar ut järnfilspånen; sanden på botten. 2: tratten med filter: sanden stannar i papperet,
// filtratet (saltlösningen) i bägaren. 3: skålen över lågan med saltkristallerna kvar. Under varje vad som tagits ut.
const D5_8 = { X: [74, 220, 366] };
{
  const { X } = D5_8, HH = 248, rnd = slump(87);
  let ut = '';
  const STEG = ['magnet', 'filtrering', 'indunstning'], UNDER = ['järn', 'sand', 'salt'];
  // 1
  { const cx = X[0], top = 112, bot = 212, w = 84, ny = 132;
    ut += `  <g data-steg-del="1">\n` + bagare9(cx, top, bot, w, ny) + skikt11(bagareInre11(cx, ny, bot, w), bot - 15, bot, SAND10, 'data-sand="1"') + linje(cx - w / 2 + 1, bot - 15, cx + w / 2 - 1, bot - 15, INK, 0.8);
    ut += magnet9(cx, 34, 26, 56, true, 'data-del="magnet"');
    for (let k = 0; k < 14; k++) { const x = cx - 14 + (k % 7) * 4.6 + (rnd() - 0.5) * 2, y = 94 + Math.floor(k / 7) * 6 + rnd() * 3, v = rnd() * 180;
      ut += linje(x - 3 * Math.cos(rad(v)), y - 3 * Math.sin(rad(v)), x + 3 * Math.cos(rad(v)), y + 3 * Math.sin(rad(v)), GRA, 2, 'data-filspan="1"'); }
    ut += '  </g>\n'; }
  // 2
  { const cx = X[1], top = 66, w = 90, h = 70, s = 40;
    const pap = trattPapper11(cx, top, w, h);
    ut += `  <g data-steg-del="2">\n` + bagare9(cx, 150, 212, 74, 184) + tratt11(cx, top, w, h, s) + papper11(cx, top, w, h) + skikt11(pap, top + h - 30, 1e4, SAND10, 'data-sand="1"') + droppe11(cx, top + h + s + 12) + '  </g>\n'; }
  // 3
  { const cx = X[2], y = 132, w = 100, d = 26;
    ut += `  <g data-steg-del="3">\n`;
    for (const [dx, dy] of [[-22, 6], [-12, 3], [-2, 1], [8, 2], [18, 5], [-17, -2], [-6, -4], [4, -5], [13, -2]]) ut += kristall11(cx + dx, y + d - 7 + dy);
    ut += skal11(cx, y, w, d) + trefot11(cx, 164, w + 6, 212) + brannare11(cx, 206, 26) + '  </g>\n'; }
  X.forEach((cx, i) => { ut += steg6(cx, 18, i + 1, STEG[i]) + txt(cx, 238, UNDER[i], `font-size="15" font-weight="bold" data-under="${UNDER[i]}"`); });
  S11.skriv(F11('d5'), W, HH, 'Tre steg: en magnet drar ut järnfilspånen, en filtrering fångar sanden, och indunstning av filtratet ger saltet.', ut);
}

// ---------- Kontroll av delkapitel m8, räknat ur de skrivna filerna ----------
{
  const las11 = id => S11.las(F11(id)), antal = (t, re) => (t.match(re) || []).length;
  const TILL11 = new Set([INK, SIGN, VATE, GRA, KALK, SYRE, KOL, VATSKA, GUL, VED, KVAVE, JP, JM, SAND10, LERA10, BLOD11, ...Object.values(FARG9), '#ffffff', 'none'].map(s => s.toLowerCase()));
  const ID11 = ['a1', 'a2', 'a3', 'b1', 'b2', 'b3', 'c1', 'c2', 'c3', 'd1', 'd2', 'd3', 'd4', 'd5'];
  for (const id of ID11) {
    const s = las11(id), namn = 'm8-' + id.toUpperCase(), vb = s.match(/viewBox="0 0 (\d+) (\d+)"/);
    kolla(`${namn} mått`, +vb[1] === W && +vb[2] <= 250, `${vb[1]} × ${vb[2]}`);
    const fs = [...s.matchAll(/font-size="([\d.]+)"/g)].map(m => +m[1]);
    kolla(`${namn} minsta text`, Math.min(...fs) >= MINTEXT, `${Math.min(...fs)} enheter`);
    const farg = [...s.matchAll(/(?:fill|stroke)="([^"]+)"/g)].map(m => m[1].toLowerCase()), utanfor = [...new Set(farg.filter(f => !TILL11.has(f)))];
    kolla(`${namn} palett`, !utanfor.length, utanfor.length ? 'utanför: ' + utanfor.join(', ') : `${new Set(farg).size} färger, alla i paletten`);
    kolla(`${namn} platt`, !/<image\b/.test(s) && !/<(linearGradient|radialGradient|filter|pattern|clipPath)\b|opacity=/.test(s), 'inga gradienter, filter, urklipp, bilder eller genomskinlighet');
  }
  // förloppen: stegen numrerade 1..n, strukturerna utan nummer
  for (const [id, n] of [['a2', 3], ['b1', 3], ['b2', 5], ['c1', 3], ['c2', 4], ['c3', 3], ['d2', 5], ['d3', 5], ['d5', 3]]) { const s = las11(id), st = [...s.matchAll(/data-steg="(\d)"/g)].map(m => +m[1]).sort().join(',');
    kolla(`m8-${id.toUpperCase()} stegen`, st === Array.from({ length: n }, (_, i) => i + 1).join(','), `steg ${st}`); }
  for (const id of ['a1', 'a3', 'b3', 'd1', 'd4']) kolla(`m8-${id.toUpperCase()} struktur utan steg`, !/data-steg="/.test(las11(id)), 'bara namn');
  // utrustningen ritas av samma funktioner
  { const u = id => [...new Set([...las11(id).matchAll(/data-utrustning="([^"]+)"/g)].map(m => m[1]))].sort().join(', ');
    kolla('m8 utrustningen', u('a1') === 'tratt' && u('b1') === 'brannare, skal, trefot' && u('b2') === 'brannare, kolv, kylare, trefot' && u('c2') === 'separertratt' && u('a3') === 'provror' && u('d5') === 'brannare, skal, tratt, trefot',
      `a1 ${u('a1')}; a3 ${u('a3')}; b1 ${u('b1')}; b2 ${u('b2')}; c2 ${u('c2')}; d5 ${u('d5')}`); }
  { const s = las11('a1'), { kornD, por, iPor, under } = M8.a1;
    kolla('m8-A1 filtrering', kornD >= 5 * C2_7.VD && kornD > por && iPor === 1 && under >= 3 && antal(s, /data-passerar="1"/g) === 3 && ['filter', 'por', 'filtrat'].every(n => s.includes(`data-namn="${n}"`)) && /data-del="lera"/.test(s),
      `lerkornet ${r2(kornD)} brett (minst 5 × ${C2_7.VD}), poren ${por}; en vattenmolekyl i poren, ${under} under papperet, tre joner; namnen filter, por, filtrat`); }
  { const s = las11('a2'), { kant, niva } = M8.a2;
    kolla('m8-A2 dekanteringen', /data-steg-del="1"[\s\S]*data-lera="1"/.test(s) && /data-steg-del="2"[\s\S]*data-sediment/.test(s) && /data-lutad="40"/.test(s) && /data-dekantering/.test(s) && niva > kant[1], `steg 3: bägaren lutad 40°, vattenytan vågrät vid kanten (${r2(niva)}), sedimentet kvar`); }
  { const s = las11('a3'); kolla('m8-A3 centrifugen', antal(s, /data-rotorror=/g) === 4 && /data-rotation/.test(s) && /data-prov="före"/.test(s) && /data-plasma="1"/.test(s) && /data-blodkroppar="1"/.test(s) && />blodplasma</.test(s) && />blodkroppar</.test(s),
      'fyra provrör i rotorn, böjd pil; före jämnt, efter med blodkroppar i botten och plasma överst; namnen'); }
  { const s = las11('b1'); kolla('m8-B1 indunstningen', antal(s, /data-losning=/g) === 2 && antal(s, /data-anga="1"/g) === 3 && antal(s, /data-kristall="1"/g) === 10, 'lösning i steg 1 och 2, ånga i steg 2, kristaller i steg 3'); }
  { const s = las11('b2'); kolla('m8-B2 destillationen', /data-kylvatten="in"/.test(s) && /data-kylvatten="ut"/.test(s) && /data-del="termometer"/.test(s) && /data-destillat/.test(s) && antal(s, /<line[^>]*data-kylvatten/g) === 2 && (s.match(/<line[^>]*data-kylvatten="[^"]+"[^>]*>/g) || []).every(l => l.includes(`stroke="${BLA11}"`)),
      'kolv, termometer, kylare med kylvatten in nedtill och ut upptill (blå pilar), bägare under'); }
  { const s = las11('b3'), o = [...s.matchAll(/data-rubrik="([^"]+)"/g)].map(m => m[1]).join(', '); kolla('m8-B3 kolumnerna', o === 'indunstning, destillation' && ['det lösta ämnet tas', 'vätskan tas tillvara', 'exempel: havssalt'].every(t => s.includes(`>${t}<`)), o); }
  { const s = las11('c1'), del = n => (s.split(`data-steg-del="${n}"`)[1] || '').split('data-steg-del=')[0];
    const hojd = n => [...del(n).matchAll(/data-flack="(\d)" data-hojd="(\d+)"/g)].map(m => [+m[1], +m[2]]), h = hojd(3).map(x => x[1]), h2 = hojd(2);
    const ordning = n => hojd(n).sort((a, b) => a[1] - b[1]).map(x => C1_8.flack[x[0]][0] === GUL ? 'gul' : C1_8.flack[x[0]][0] === SYRE ? 'röd' : 'blå').join(' ');
    const spann = v => Math.max(...v) - Math.min(...v);
    kolla('m8-C1 kromatogrammet', /data-prick="svart"/.test(del(1)) && !/data-prick="svart"/.test(del(3)) && h.length === 3 && new Set(h).size === 3 && Math.max(...h) < C1_8.start && Math.min(...h) > C1_8.front[2] && C1_8.start < C1_8.ny
      && h2.length === 3 && ordning(2) === 'gul röd blå' && ordning(3) === 'gul röd blå' && spann(h2.map(x => x[1])) < spann(h) && Math.min(...h2.map(x => x[1])) > C1_8.front[1] && Math.min(...h2.map(x => x[1])) > Math.min(...h),
      `pricken ovanför vattenytan i steg 1; uppifrån ${ordning(2)} i steg 2 (tätt, nära startlinjen) och ${ordning(3)} i steg 3, mellan startlinjen och vätskefronten, pricken borta`); }
  { const s = las11('c2'), del = n => (s.split(`data-steg-del="${n}"`)[1] || '').split('data-steg-del=')[0];
    kolla('m8-C2 extraktionen', /data-lager="opolart" data-farg="ofargat"/.test(del(1)) && /data-lager="vatten" data-farg="blatt"/.test(del(1)) && /data-lutad/.test(del(2)) && /data-rorelse/.test(del(2)) && /data-lager="opolart" data-farg="blatt"/.test(del(3)) && /data-lager="vatten" data-farg="ljust"/.test(del(3)) && /data-kran="oppen"/.test(del(4)) && /data-tappas/.test(del(4)) && !/data-lager="vatten"/.test(del(4))
      && /data-del="propp"/.test(del(1)) && /data-del="propp"/.test(del(2)) && /data-del="propp"/.test(del(3)) && !/data-propp="avtagen"/.test(del(1) + del(2) + del(3))
      && antal(del(4), /data-del="propp"/g) === 1 && /data-propp="avtagen"/.test(del(4)),
      '1 färglöst över blått; 2 lutad och skakad; 3 det övre blått, det undre ljust; 4 kranen öppen, vattnet ut, det blå kvar; proppen i under steg 1–3, avtagen bredvid bägaren i steg 4'); }
  { const s = las11('c3'), del = n => s.split('data-steg-del="' + n + '"')[1].split('data-steg-del=')[0], h = [...s.matchAll(/data-stapel="(\d+)"/g)].map(m => +m[1]);
    kolla('m8-C3 GC-MS', antal(del(1), /data-varv=/g) === 5 && antal(del(1), /data-moln=/g) === 3 && /data-forangas/.test(del(1)) && antal(del(2), /data-hel=/g) === 4 && antal(del(2), /data-bit=/g) === 4 && h.length === 6 && new Set(h).size === 6 && !/>[^<]*\d[^<]*</.test(del(3).replace(/<tspan[^>]*>\d<\/tspan>/, '')) && />ämnena kommer ut</.test(s) && />fingeravtryck</.test(s),
      `spolen 5 varv, 3 moln ut, molekylen (4 kulor) i 3 bitar, 6 staplar (${h.join(', ')}) utan siffror`); }
  { const s = las11('d1'); kolla('m8-D1 flockning och fällning', antal(s, /data-lerkorn="fore"/g) === antal(s, /data-lerkorn="flock"/g) && antal(s, /data-lost="1"/g) === 7 && antal(s, /data-fast="1"/g) === 5 && />inget nytt ämne bildas</.test(s) && />kemisk reaktion, nytt ämne</.test(s),
      `flockning: ${M8.d1.fore} lerkorn före och samma antal i flocken; fällning: 7 lösta joner och ett tillsatt ämne blir 5 fasta korn`); }
  { const s = las11('d2'); kolla('m8-D2 vattenverket', antal(s, /data-bassang=/g) === 5 && antal(s, /<line[^>]*data-vattnets-vag/g) === 5 && ['galler', 'flockningsmedel', 'bassäng', 'sandfilter', 'desinfektion'].every(t => s.includes(`</tspan> ${t}<`)), 'fem bassänger i rad, vattnets väg med pilar från sjö till kran'); }
  { const s = las11('d3'); kolla('m8-D3 reningsverket', antal(s, /data-bassang=/g) === 4 && antal(s, /<line[^>]*data-vattnets-vag/g) === 5 && ['galler', 'sand och slam sjunker', 'bakterier', 'fosfat fälls ut', 'renat vatten ut'].every(t => s.includes(`</tspan> ${t}<`)), 'fyra bassänger och utsläppet, vattnets väg med pilar från avlopp till sjö'); }
  { const s = las11('d4'), o = [...s.matchAll(/data-egenskap="([^"]+)"/g)].map(m => m[1]).join(', '); kolla('m8-D4 raderna', o === 'kornstorlek, densitet, löslighet, kokpunkt, magnetism', o); }
  { const s = las11('d5'), u = [...s.matchAll(/data-under="([^"]+)"/g)].map(m => m[1]).join(', ');
    kolla('m8-D5 stegen', u === 'järn, sand, salt' && /data-magnet/.test(s) && antal(s, /data-filspan/g) === 14 && /data-steg-del="2"[\s\S]*data-sand="1"/.test(s) && antal(s.split('data-steg-del="3"')[1], /data-kristall/g) === 9, `under: ${u}; magnet med filspån, sand i filtret, saltkristaller i skålen`); }
}
// ===== m8 slut =====

const fel = kontroll.filter(k => !k.ok);
kontroll.forEach(k => console.log(`${k.ok ? 'OK ' : 'FEL'} ${k.namn}: ${k.info}`));
console.log(`\n${S.antal} filer skrivna till ${path.relative(path.join(__dirname, '..'), UT)}, ${S2.antal} till ${path.relative(path.join(__dirname, '..'), UT2)}, ${S3.antal} till ${path.relative(path.join(__dirname, '..'), UT3)}, ${S4.antal} till ${path.relative(path.join(__dirname, '..'), UT4)}, ${S5.antal} till ${path.relative(path.join(__dirname, '..'), UT5)}, ${S6.antal} till ${path.relative(path.join(__dirname, '..'), UT6)}, ${S7.antal} till ${path.relative(path.join(__dirname, '..'), UT7)}, ${S8.antal} till ${path.relative(path.join(__dirname, '..'), UT8)}, ${S9.antal} till ${path.relative(path.join(__dirname, '..'), UT9)}, ${S10.antal} till ${path.relative(path.join(__dirname, '..'), UT10)}, ${S11.antal} till ${path.relative(path.join(__dirname, '..'), UT11)} – ${fel.length ? fel.length + ' FEL' : 'alla kontroller gröna'}`);
process.exitCode = fel.length ? 1 : 0;
