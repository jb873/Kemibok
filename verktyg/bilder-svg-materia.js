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
// m2-b2  Syreatomen och natriumatomen (struktur) – SVG-versionen i jämförelsen med Fysikbokens skalmodell (ordern avsnitt 2)
// m2-d2  Halveringstiden för kol-14 (struktur, stapeldiagram)
// m2-d3  Kol-14-metoden (förlopp, steg 1–4)
// Sökvägen är Codes förslag (ordern: "till exempel kapitel/materia/delkapitel/atomen/"), inte beslutad.
// Atomerna ritas med kemins atombibliotek verktyg/atommodeller.js (Joachims spec 2026-09-12, som Repetitionens
// skalbilder): proton #C64B3A med vitt +, neutron #8A8A8A, elektron #3D6BA8 med vitt −, skal #2d4a35 3 px.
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
  const TILL2 = new Set([INK, SIGN, VED, AM.F.proton, AM.F.neutron, AM.F.elektron, AM.F.bana, '#fff', 'none'].map(s => s.toLowerCase()));
  for (const [namn, fil] of [['m2-B2', F2('b2')], ['m2-D2', F2('d2')], ['m2-D3', F2('d3')]]) {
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
  // D2: staplarnas höjd i förhållandet 1 000 : 500 : 250 : 125, värdena ovanför stämmer med staplarna
  const d2 = S2.las(F2('d2'));
  const st = [...d2.matchAll(/<rect[^>]*height="([\d.]+)"[^>]*data-stapel="(\d+)"/g)].map(m => ({ h: +m[1], v: +m[2] }));
  kolla('m2-D2 staplarna proportionella', st.length === 4 && st.every(x => Math.abs(x.h / st[0].h - x.v / 1000) < 1e-9), st.map(x => `${x.v}: ${x.h}`).join(' · '));
  const varden = [...d2.matchAll(/data-varde="\d+"[^>]*>([^<]+)</g)].map(m => m[1]).join(' · '), tider = [...d2.matchAll(/data-tid="\d+"[^>]*>([^<]+)</g)].map(m => m[1]).join(' · ');
  kolla('m2-D2 värden och tider', varden === '1 000 · 500 · 250 · 125' && tider === '0 år · 5 700 år · 11 400 år · 17 100 år', `${varden} | ${tider}`);
  // D3: fyllningen full, full, halv, en fjärdedel av ramen
  const d3 = S2.las(F2('d3'));
  const fyll = [...d3.matchAll(/width="([\d.]+)"[^>]*data-andel=/g)].map(m => +m[1]), ram = [...d3.matchAll(/width="([\d.]+)"[^>]*data-stapelram=/g)].map(m => +m[1]);
  kolla('m2-D3 staplarna full, full, halv, fjärdedel', fyll.length === 4 && fyll.every((f, i) => Math.abs(f / ram[i] - [1, 1, 0.5, 0.25][i]) < 1e-9), fyll.map((f, i) => `${f}/${ram[i]}`).join(' · '));
  const et = [...d3.matchAll(/data-steg-etikett="(\d)"[^>]*><tspan[^>]*>(\d)<\/tspan> ([^<]+)<\/text>\n\s*<text[^>]*>([^<]+)</g)].map(m => `${m[2]} ${m[3]} ${m[4]}`);
  kolla('m2-D3 etiketterna', et.join(' · ') === '1 Trädet lever · 2 Trädet dör · 3 Efter 5 700 år · 4 Efter 11 400 år', et.join(' · '));
}
const fel = kontroll.filter(k => !k.ok);
kontroll.forEach(k => console.log(`${k.ok ? 'OK ' : 'FEL'} ${k.namn}: ${k.info}`));
console.log(`\n${S.antal} filer skrivna till ${path.relative(path.join(__dirname, '..'), UT)}, ${S2.antal} till ${path.relative(path.join(__dirname, '..'), UT2)} – ${fel.length ? fel.length + ' FEL' : 'alla kontroller gröna'}`);
process.exitCode = fel.length ? 1 : 0;
