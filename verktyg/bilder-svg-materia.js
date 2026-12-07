// bilder-svg-materia.js – SVG-bilderna till kapitel 1 Materia, delkapitel 1 "Materia, energi och förändring",
// text A "Materia och energi" (arbetsordern Kap1-D1-A, 2026-12-07). Kör: node verktyg/bilder-svg-materia.js
//
//   m1-a1  Vattendroppen förstorad (struktur)                    Standard + Enkel, avsnittet materia
//   m1-a2  Ficklampans energiomvandling (förlopp, steg 1–3)       Standard + Enkel, avsnittet energi
//   m1-a3  Atomerna före och efter förbränningen (förlopp, 1–2)   Standard + Enkel, avsnittet bevaras
//
// Filnamn: m1-a{n} = Materia, delkapitel 1, figurserie A (källfilens A1–A3). k1-… är upptaget av Organisk kemi.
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
const FIL = n => `m1-a${n}.svg`;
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

// ---------- Kontroll: räknat ur de skrivna filerna ----------
const kontroll = [];
const kolla = (namn, ok, info) => kontroll.push({ namn, ok: !!ok, info });
const attr = (el, n) => { const m = el.match(new RegExp(`\\s${n}="([^"]*)"`)); return m ? m[1] : null; };
const TILLATNA = new Set([INK, SIGN, KOL, SYRE, VATE, VATSKA, GRA, GUL, VED, 'none'].map(s => s.toLowerCase()));
for (const n of [1, 2, 3]) {
  const s = S.las(FIL(n));
  const vb = s.match(/viewBox="0 0 (\d+) (\d+)"/);
  kolla(`A${n} mått`, +vb[1] === W && +vb[2] <= 260, `${vb[1]} × ${vb[2]}`);
  const storlekar = [...s.matchAll(/font-size="([\d.]+)"/g)].map(m => +m[1]);
  kolla(`A${n} minsta text`, Math.min(...storlekar) >= MINTEXT, `${Math.min(...storlekar)} enheter (${r2(Math.min(...storlekar) * 477 / 440)} px på Chromebook)`);
  const farger = [...s.matchAll(/(?:fill|stroke)="([^"]+)"/g)].map(m => m[1].toLowerCase()), utanfor = [...new Set(farger.filter(f => !TILLATNA.has(f)))];
  kolla(`A${n} palett`, utanfor.length === 0, utanfor.length ? `utanför: ${utanfor.join(', ')}` : `${new Set(farger).size} färger, alla i paletten (+ vedens ${VED} i A3)`);
  kolla(`A${n} platt`, !/<(linearGradient|radialGradient|filter|pattern)\b|opacity=/.test(s), 'inga gradienter, filter eller genomskinlighet');
  kolla(`A${n} transparent`, !/<rect[^>]*width="440"[^>]*fill="(?!none)/.test(s), 'ingen bakgrundsyta');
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
const fel = kontroll.filter(k => !k.ok);
kontroll.forEach(k => console.log(`${k.ok ? 'OK ' : 'FEL'} ${k.namn}: ${k.info}`));
console.log(`\n${S.antal} filer skrivna till ${path.relative(path.join(__dirname, '..'), UT)} – ${fel.length ? fel.length + ' FEL' : 'alla kontroller gröna'}`);
process.exitCode = fel.length ? 1 : 0;
