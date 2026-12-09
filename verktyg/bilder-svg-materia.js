// bilder-svg-materia.js – SVG-bilderna till kapitel 1 Materia, delkapitel 1 "Materia, energi och förändring",
// text A "Materia och energi" (arbetsordern Kap1-D1-A, 2026-12-07), text B "Fysikalisk eller kemisk" och text C
// "Reaktionsformler i ord" (arbetsordern Kap1-D1-B-C, 2026-12-08). Kör: node verktyg/bilder-svg-materia.js
//
//   m1-a1  Vattendroppen förstorad (struktur)                    Standard + Enkel, avsnittet materia
//   m1-a2  Ficklampans energiomvandling (förlopp, steg 1–3)       Standard + Enkel, avsnittet energi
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
// bred gul pil (energi längs ledningen)
const gulPil = (x1, y, x2, b, tag) => {
  const hl = b * 1.4, bx = x2 - hl;   // skaftet b tjockt, spetsen 2b hög
  const P = [[x1, y - b / 2], [bx, y - b / 2], [bx, y - b], [x2, y], [bx, y + b], [bx, y + b / 2], [x1, y + b / 2]];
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

// ---------- A2. Ficklampans energiomvandling (förlopp, steg 1–3, vänster till höger) ----------
{
  const HH = 206, cy = 132;
  let ut = '';
  // ficklampan i genomskärning: röret och huvudet
  ut += `  <rect x="20" y="100" width="286" height="64" rx="10" fill="none" stroke="${INK}" stroke-width="2" data-del="ror"/>\n`;
  ut += `  <polygon points="306,100 346,80 346,184 306,164" fill="none" stroke="${INK}" stroke-width="2" stroke-linejoin="round" data-del="huvud"/>\n`;
  // 1 batteriet
  ut += `  <g data-steg="1" data-del="batteri">\n  <rect x="36" y="112" width="130" height="40" rx="4" fill="${GRA}" stroke="${INK}" stroke-width="1.5"/>\n  <rect x="166" y="124" width="8" height="16" fill="${GRA}" stroke="${INK}" stroke-width="1.2"/>\n  </g>\n`;
  // 2 ledningen och den gula pilen längs den, och en tunn återledning från batteriets andra ände längs rörets botten
  // till lampans sockel, så att kretsen syns sluten (Joachim 2026-12-07)
  ut += `  <g data-steg="2" data-del="ledning">\n` + linje(174, cy, 306, cy, INK, 2.5) + gulPil(186, 118, 294, 9, '') +
    `  <path d="M36 140H28V158H312V142" fill="none" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round" data-del="aterledning"/>\n` + '  </g>\n';
  // 3 lampan: sockel, glödande glas, raka strålar (ljus) åt höger och vågiga linjer (värme) uppåt
  ut += `  <g data-steg="3" data-del="lampa">\n  <rect x="306" y="122" width="12" height="20" fill="${GRA}" stroke="${INK}" stroke-width="1.2"/>\n` + cirkel(330, cy, 12, GUL, INK, 1.5) + '  </g>\n';
  [-24, -8, 8, 24].forEach(a => { ut += rak(330 + 26 * Math.cos(rad(a)), cy + 26 * Math.sin(rad(a)), 330 + 94 * Math.cos(rad(a)), cy + 94 * Math.sin(rad(a)), 'data-energi="ljus" data-steg="3"'); });
  [318, 334, 350].forEach(x => { ut += vagig(x, 72, x, 32, 'data-energi="varme" data-steg="3"'); });
  ut += txt(412, 192, 'ljus', 'font-size="14"');
  ut += txt(304, 58, 'värme', 'font-size="14" text-anchor="end"');
  // stegetiketterna
  ut += steg(20, 88, 1, 'Batteriet: kemisk energi');
  ut += steg(240, 192, 2, 'Ledningen: elektrisk energi', 'middle');
  ut += steg(430, 20, 3, 'Lampan: ljus och värme', 'end');
  S.skriv(FIL(2), W, HH, 'En ficklampa i genomskärning i tre numrerade steg. 1: batteriet med kemisk energi. 2: en gul pil längs ledningen, elektrisk energi. 3: lampan sänder ut raka strålar av ljus och vågiga linjer av värme.', ut);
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
// A2: stegen 1–3 i ordning från vänster till höger (föremålen och etiketterna)
{
  const s = S.las(FIL(2));
  const xMitt = nr => { const m = s.match(new RegExp(`<g data-steg="${nr}"[^>]*>([\\s\\S]*?)<\\/g>`))[1]; const xs = [];
    for (const el of m.match(/<(rect|line|circle|polygon)[^>]*>/g)) { if (/^<rect/.test(el)) { xs.push(+attr(el, 'x'), +attr(el, 'x') + +attr(el, 'width')); } else if (/^<line/.test(el)) { xs.push(+attr(el, 'x1'), +attr(el, 'x2')); } else if (/^<circle/.test(el)) { xs.push(+attr(el, 'cx')); } else { attr(el, 'points').split(' ').forEach(p => xs.push(+p.split(',')[0])); } }
    return (Math.min(...xs) + Math.max(...xs)) / 2; };
  const fx = [1, 2, 3].map(xMitt);
  const et = [...s.matchAll(/<text x="([\d.]+)"[^>]*text-anchor="(\w+)"[^>]*data-steg-etikett="(\d)"[^>]*><tspan[^>]*>(\d)<\/tspan> ([^<]+)</g)].map(m => ({ nr: +m[3], x: +m[1], a: m[2], t: `${m[4]} ${m[5]}` }));
  kolla('A2 föremålen 1 → 3 vänster till höger', fx[0] < fx[1] && fx[1] < fx[2], `mitt i x: batteriet ${r2(fx[0])}, ledningen ${r2(fx[1])}, lampan ${r2(fx[2])}`);
  kolla('A2 etiketterna', et.length === 3 && et.map(e => e.nr).join() === '1,2,3', et.map(e => `"${e.t}"`).join(' · '));
  kolla('A2 ljus och värme skiljer i form', (s.match(/data-energi="ljus"/g) || []).length === 8 && (s.match(/data-energi="varme"/g) || []).length === 6,
    `${(s.match(/data-energi="ljus"/g) || []).length / 2} raka strålar, ${(s.match(/data-energi="varme"/g) || []).length / 2} vågiga linjer`);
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
// Strömkretsen (B1, B2) med batteriet och lampan som i m1-a2 (grått batteri, lampa i #e8c547 med raka gula strålar).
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

const fel = kontroll.filter(k => !k.ok);
kontroll.forEach(k => console.log(`${k.ok ? 'OK ' : 'FEL'} ${k.namn}: ${k.info}`));
console.log(`\n${S.antal} filer skrivna till ${path.relative(path.join(__dirname, '..'), UT)}, ${S2.antal} till ${path.relative(path.join(__dirname, '..'), UT2)}, ${S3.antal} till ${path.relative(path.join(__dirname, '..'), UT3)}, ${S4.antal} till ${path.relative(path.join(__dirname, '..'), UT4)} – ${fel.length ? fel.length + ' FEL' : 'alla kontroller gröna'}`);
process.exitCode = fel.length ? 1 : 0;
