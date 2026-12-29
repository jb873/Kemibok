// bilder-svg-ova.js – bilderna till Öva-sidorna (verktyg/bygg-ova-uppgifter.js), ritade i Materias stil (2026-12-29).
// Kör: node verktyg/bilder-svg-ova.js
//
//   om1-f3a  kol + syrgas → koldioxid: atomerna före och efter pilen         Färdighetsträning 3a
//   om1-f3b  svavel + syrgas → svaveldioxid                                  Färdighetsträning 3b
//   om1-f3c  vätgas + syrgas → vatten                                        Färdighetsträning 3c
//   om1-b10  Fyra reaktionsformler A–D med partiklar och ämnesnamn          Bokfråga 10
//   om1-1    Tändstickorna i en öppen skål och i en sluten kolv, på vågar    NP-liknande 5
//   om1-2    Vätgas brinner: före reaktionen och alternativen A–D           NP-liknande 6
// Alla i kapitel/materia/delkapitel/materia-energi-forandring/ova/bilder/.
//
// Beskrivningarna: raderna [BILD ÖM1-…] i doc/leveranser/materia-energi/Ova-Materia-M1-*.md. Ämnesnamn i ord, inga kemiska
// tecken. Bilderna avslöjar aldrig svaret mer än beskrivningen: inga tal i 3a–3c (eleven räknar), inga ämnesnamn vid
// alternativen i om1-2.
//
// Stil som Materias figurer (bilder-svg-materia.js) och Plugg-bilderna (bilder-svg-plugg.js): 440 enheter breda, ingen text
// under 14 enheter, höjden högst 260, platt, transparent, Georgia-fallback. Atomerna som i M1 (m1-a3, m1-c3): kol #3a3a3a
// radie 9, syre #C0392B 8,5, väte #f5f0e4 5,5; syrgas två syreatomer kant i kant, koldioxid kolet mellan två syreatomer,
// vatten syret med två väteatomer i 104,5°. Svavel #d4c04a (atommodeller.js, som svavlet i m3-b2) med radie 10,4
// (atommodeller.js: 1,15 × kolets). Metallerna i B10 som tre atomer tätt ihop: silver i stålets grå #a2a7ad (m9), koppar
// #C88033 (KOMPONENTER 9.1, m3) och guld mörkt guldbrunt #94700f, så att det skiljer sig tydligt från svavlets ljusa gula och kopparns orange (Joachim
// 2026-12-29). Vågen som o1-2 i bilder-svg-plugg.js.
// Tändstickorna: veden #b08a5c (Materias VED), huvudena i kopparns färg #C88033, brända stickor grå med svarta huvuden.
// Varje del bär data-attribut (data-atom, data-grupp, data-ruta …): kontrollen sist räknar ur de skrivna filerna.
'use strict';
const path = require('path');
const { INK, SIGN, KOL, SYRE, VATE, VATSKA, GRA, r2, txt, linje, cirkel, rekt, pil, skrivare } = require('./lib-svg-bokstav.js');
const AM = require('./atommodeller.js');
const SVAVEL = AM.ATOMFARG.S, SILVER = '#a2a7ad', KOPPAR = '#C88033', GULD = '#94700f', VED = '#b08a5c';
const W = 440, MINTEXT = 14, MAXHOJD = 260;
const S = skrivare(path.join(__dirname, '..', 'kapitel', 'materia', 'delkapitel', 'materia-energi-forandring', 'ova', 'bilder'));
const rad = g => g * Math.PI / 180;
const R = { C: 9, O: 8.5, H: 5.5, S: 10.4, Ag: 8, Cu: 8, Au: 8 };
const FARG = { C: KOL, O: SYRE, H: VATE, S: SVAVEL, Ag: SILVER, Cu: KOPPAR, Au: GULD };

// grupperna: atomer {t, x, y} kring (x, y); v = vridning i grader
function grupp(typ, x, y, v = 0) {
  const rot = (dx, dy) => [x + dx * Math.cos(rad(v)) - dy * Math.sin(rad(v)), y + dx * Math.sin(rad(v)) + dy * Math.cos(rad(v))];
  const a = (t, dx, dy) => { const [px, py] = rot(dx, dy); return { t, x: px, y: py }; };
  switch (typ) {
    case 'C': return [a('C', 0, 0)];
    case 'S': return [a('S', 0, 0)];
    case 'O2': return [a('O', -8, 0), a('O', 8, 0)];
    case 'H2': return [a('H', -5.5, 0), a('H', 5.5, 0)];
    case 'CO2': return [a('O', -15, 0), a('O', 15, 0), a('C', 0, 0)];
    case 'SO2': return [a('O', -15.5, 7), a('O', 15.5, 7), a('S', 0, -1.5)];
    case 'H2O': return [a('O', 0, -2), ...[90 - 52.25, 90 + 52.25].map(g => a('H', 10.5 * Math.cos(rad(g)), -2 + 10.5 * Math.sin(rad(g))))];
    case 'Ag': case 'Cu': case 'Au': return [a(typ, -8, 4.6), a(typ, 8, 4.6), a(typ, 0, -9.2)];
    default: throw new Error('okänd grupp ' + typ);
  }
}
const ritaGrupp = (at, tag) => `  <g ${tag}>\n` + at.slice().sort((p, q) => (p.t !== 'H') - (q.t !== 'H'))
  .map(p => cirkel(p.x, p.y, R[p.t], FARG[p.t], INK, 1.2, `data-atom="${p.t}"`)).join('') + '  </g>\n';
const plus = (x, y) => txt(x, y + 6, '+', 'font-size="20" data-tecken="plus"');
const reaktionspil = (x1, x2, y) => pil(x1, y, x2, y, INK, 2, 'data-tecken="pil"');
// teckenförklaringen: en atom och dess namn, i rad
function forklaring(y, lista) {
  const bredd = lista.map(([, namn]) => 30 + namn.length * 7.6), tot = bredd.reduce((a, b) => a + b, 0) + 18 * (lista.length - 1);
  let x = (W - tot) / 2, ut = '';
  lista.forEach(([t, namn], i) => { ut += cirkel(x + R[t], y - 5, R[t], FARG[t], INK, 1.2, `data-forklaring="${t}"`) + txt(x + 2 * R[t] + 6, y, namn, `font-size="14" text-anchor="start" data-forklaring="${t}"`); x += bredd[i] + 18; });
  return ut;
}

// ---------- F3a–c. Räkna atomer före och efter pilen ----------
// En rad: utgångsämnena med plustecken, pilen, produkterna. Inga ämnesnamn och inga tal (formeln står i uppgiften, eleven
// räknar). Teckenförklaringen under.
const F3 = [
  { fil: 'om1-f3a.svg', fore: [['C'], ['O2']], efter: [['CO2']], forkl: [['C', 'kolatom'], ['O', 'syreatom']],
    titel: 'En svart kolatom och en syremolekyl av två röda syreatomer före pilen. Efter pilen en koldioxidmolekyl: en kolatom mellan två syreatomer.' },
  { fil: 'om1-f3b.svg', fore: [['S'], ['O2']], efter: [['SO2']], forkl: [['S', 'svavelatom'], ['O', 'syreatom']],
    titel: 'En gul svavelatom och en syremolekyl av två röda syreatomer före pilen. Efter pilen en svaveldioxidmolekyl: en svavelatom med två syreatomer.' },
  { fil: 'om1-f3c.svg', fore: [['H2', 'H2'], ['O2']], efter: [['H2O', 'H2O']], forkl: [['H', 'väteatom'], ['O', 'syreatom']],
    titel: 'Två vätemolekyler av två vita väteatomer och en syremolekyl av två röda syreatomer före pilen. Efter pilen två vattenmolekyler: en syreatom med två väteatomer.' }
];
for (const f of F3) {
  const HH = 96, Y = 38, BR = 44;                      // BR: en grupps bredd
  // lägena från vänster: varje ämne är en eller flera grupper (BR breda), plus mellan ämnena, pilen före produkterna
  const delar = [];
  f.fore.forEach((amne, i) => { if (i) delar.push({ plus: true, w: 28 }); delar.push({ amne, sida: 'fore', w: amne.length * BR }); });
  delar.push({ pil: true, w: 64 });
  f.efter.forEach((amne, i) => { if (i) delar.push({ plus: true, w: 28 }); delar.push({ amne, sida: 'efter', w: amne.length * BR }); });
  const tot = delar.reduce((a, d) => a + d.w, 0);
  let x = (W - tot) / 2, ut = '', n = 0;
  for (const d of delar) {
    if (d.plus) ut += plus(x + d.w / 2, Y);
    else if (d.pil) ut += reaktionspil(x + 12, x + d.w - 12, Y);
    else d.amne.forEach((g, k) => { ut += ritaGrupp(grupp(g, x + BR * (k + 0.5), Y), `data-sida="${d.sida}" data-grupp="${g}" data-enhet="${++n}"`); });
    x += d.w;
  }
  ut += forklaring(HH - 14, f.forkl);
  S.skriv(f.fil, W, HH, f.titel, ut);
}

// ---------- B10. Fyra reaktioner A–D ----------
// Fyra rader under varandra, bokstaven först. I varje rad partiklarna i formelns ordning och ämnesnamnet under. Kol och
// svavel som en atom, metallerna som tre atomer tätt ihop, syrgas, koldioxid, vatten och svaveldioxid som molekyler.
const B10 = [
  ['A', [['C', 'kol'], ['O2', 'syrgas']], [['CO2', 'koldioxid']]],
  ['B', [['C', 'kol'], ['O2', 'syrgas']], [['H2O', 'vatten']]],
  ['C', [['Ag', 'silver'], ['Cu', 'koppar']], [['Au', 'guld']]],
  ['D', [['S', 'svavel'], ['O2', 'syrgas']], [['SO2', 'svaveldioxid']]]
];
{
  const HH = 260, Y0 = 24, STEG = 51, XS = { a: 112, plus: 164, b: 216, pil1: 262, pil2: 316, p: 372 };
  let ut = '';
  B10.forEach(([b, fore, efter], i) => {
    const y = Y0 + i * STEG;
    ut += `  <g data-ruta="${b}">\n`;
    ut += txt(30, y + 6, b, `font-size="18" font-weight="bold" data-bokstav="${b}"`);
    ut += ritaGrupp(grupp(fore[0][0], XS.a, y), `data-sida="fore" data-grupp="${fore[0][0]}"`) + txt(XS.a, y + 32, fore[0][1], 'font-size="15" data-namn="fore"');
    ut += plus(XS.plus, y);
    ut += ritaGrupp(grupp(fore[1][0], XS.b, y), `data-sida="fore" data-grupp="${fore[1][0]}"`) + txt(XS.b, y + 32, fore[1][1], 'font-size="15" data-namn="fore"');
    ut += reaktionspil(XS.pil1, XS.pil2, y);
    ut += ritaGrupp(grupp(efter[0][0], XS.p, y), `data-sida="efter" data-grupp="${efter[0][0]}"`) + txt(XS.p, y + 32, efter[0][1], 'font-size="15" data-namn="efter"');
    ut += '  </g>\n';
  });
  // bildförklaringen i två rader: icke-metallerna, sedan metallerna (silver, koppar och guld, Joachim 2026-12-29)
  ut += forklaring(HH - 27, [['C', 'kol'], ['O', 'syre'], ['H', 'väte'], ['S', 'svavel']]);
  ut += forklaring(HH - 5, [['Ag', 'silver'], ['Cu', 'koppar'], ['Au', 'guld']]);
  S.skriv('om1-b10.svg', W, HH, 'Fyra reaktionsformler med partiklar och ämnesnamn. A: kol plus syrgas pil koldioxid. B: kol plus syrgas pil vatten. C: silver plus koppar pil guld. D: svavel plus syrgas pil svaveldioxid. Under: svart kolatom, röd syreatom, vit väteatom, gul svavelatom, grå silveratom, orange kopparatom och mörkt guldbrun guldatom.', ut);
}

// ---------- 1. Tändstickorna i en öppen skål och i en sluten kolv ----------
// Två rader, Försök 1 och Försök 2, med vågen före och efter och en pil mellan. Vågen som o1-2: plattan, kroppen och
// displayen med massan. Försök 1: en porslinsskål med tio tändstickor; efter: korta brända stickor. Försök 2: en glaskolv
// med ballongen över öppningen; efter: brända stickor, dimma på insidan och ballongen något uppblåst.
{
  const HH = 260, CX = [104, 336];
  const vag = (cx, ytop, massa, id) => rekt(cx - 62, ytop, 124, 5, GRA, `stroke="${INK}" stroke-width="1.2" data-del="vagplatta"`) +
    rekt(cx - 70, ytop + 5, 140, 30, VATE, `rx="5" stroke="${INK}" stroke-width="1.5" data-del="vag"`) +
    rekt(cx - 34, ytop + 10, 68, 20, '#fff', `rx="2" stroke="${INK}" stroke-width="1" data-del="display"`) +
    txt(cx, ytop + 25.5, `${massa} g`, `font-size="15" data-massa="${massa}" data-panel="${id}"`);
  // tändstickorna: tio stickor i en hög; brända är kortare, grå och har svarta huvuden
  const stickor = (cx, ybot, bredd, brand, tag) => {
    let s = '';
    for (let k = 0; k < 10; k++) {
      const v = -14 + (k * 37) % 28, L = brand ? 16 + (k * 7) % 8 : 34, x = cx - bredd / 2 + 8 + (k * 53) % (bredd - 16), y = ybot - 3 - (k % 3) * 3;
      const x1 = x - L / 2 * Math.cos(rad(v)), y1 = y - L / 2 * Math.sin(rad(v)), x2 = x + L / 2 * Math.cos(rad(v)), y2 = y + L / 2 * Math.sin(rad(v));
      s += linje(x1, y1, x2, y2, brand ? GRA : VED, 2.6, `data-sticka="${brand ? 'brand' : 'hel'}" ${tag}`);
      s += cirkel(x2, y2, 2.8, brand ? KOL : KOPPAR, 'none', 0, `data-huvud="${brand ? 'brant' : 'helt'}" ${tag}`);
    }
    return s;
  };
  const skal = (cx, yplatta) => `  <path d="M${cx - 40} ${yplatta - 22}Q${cx - 34} ${yplatta} ${cx} ${yplatta}Q${cx + 34} ${yplatta} ${cx + 40} ${yplatta - 22}Z" fill="${VATE}" stroke="${INK}" stroke-width="1.5" data-del="skal"/>\n`;
  // glaskolven: en kula (radie 24) med hals upp till ytop; ballongen över halsen
  const kolv = (cx, yplatta, uppblast) => {
    const r = 25, cy = yplatta - r, hx = 7, yhals = cy - r + 3, ytop = yhals - 18;
    const vinkel = Math.asin(hx / r), xa = cx - hx, ya = cy - r * Math.cos(vinkel);
    let s = `  <path d="M${r2(xa)} ${ytop}V${r2(ya)}A${r} ${r} 0 1 0 ${r2(cx + hx)} ${r2(ya)}V${ytop}" fill="${VATSKA}" fill-opacity="0.18" stroke="${INK}" stroke-width="1.5" data-del="kolv"/>\n`;
    const bh = uppblast ? 17 : 10, bw = uppblast ? 13 : 9.5;
    s += `  <path d="M${cx - hx - 1.5} ${ytop + 5}Q${cx - bw - 2} ${ytop - bh * 0.55} ${cx} ${ytop - bh}Q${cx + bw + 2} ${ytop - bh * 0.55} ${cx + hx + 1.5} ${ytop + 5}Z" fill="${VATE}" stroke="${INK}" stroke-width="1.3" data-del="ballong" data-uppblast="${uppblast ? 'ja' : 'nej'}"/>\n`;
    return { s, cy, r };
  };
  let ut = '';
  // Försök 1
  ut += txt(14, 20, '<tspan font-weight="bold">Försök 1</tspan>  Vågen är nollställd med den tomma skålen.', 'font-size="15" text-anchor="start" data-rubrik="forsok-1"');
  const Y1 = 58;
  ut += `  <g data-forsok="1" data-panel="fore">\n` + stickor(CX[0], Y1 - 6, 70, false, 'data-forsok="1"') + skal(CX[0], Y1) + vag(CX[0], Y1, '1,0', 'f1-fore') + '  </g>\n';
  ut += `  <g data-forsok="1" data-panel="efter">\n` + stickor(CX[1], Y1 - 6, 70, true, 'data-forsok="1"') + skal(CX[1], Y1) + vag(CX[1], Y1, '0,3', 'f1-efter') + '  </g>\n';
  ut += pil(196, Y1 + 8, 244, Y1 + 8, INK, 2, 'data-pil="forsok-1"');
  // Försök 2
  ut += txt(14, 114, '<tspan font-weight="bold">Försök 2</tspan>  Kolven har en ballong tätt över öppningen.', 'font-size="15" text-anchor="start" data-rubrik="forsok-2"');
  // (kolven med ballongen är 82 enheter hög: ballongens topp en bit under rubriken Försök 2)
  const Y2 = 204;
  for (const [i, brand] of [[0, false], [1, true]]) {
    const k = kolv(CX[i], Y2, brand);
    ut += `  <g data-forsok="2" data-panel="${brand ? 'efter' : 'fore'}">\n` + k.s;
    // stickorna i kolvens botten, dimman som små droppar på insidan efteråt
    for (let j = 0; j < 10; j++) {
      const L = brand ? 12 : 22, v = -18 + (j * 29) % 36, x = CX[i] - 12 + (j * 17) % 24, y = Y2 - 7 - (j % 3) * 2.5;
      const x1 = x - L / 2 * Math.cos(rad(v)), y1 = y - L / 2 * Math.sin(rad(v)), x2 = x + L / 2 * Math.cos(rad(v)), y2 = y + L / 2 * Math.sin(rad(v));
      ut += linje(x1, y1, x2, y2, brand ? GRA : VED, 2, `data-sticka="${brand ? 'brand' : 'hel'}" data-forsok="2"`) + cirkel(x2, y2, 2.2, brand ? KOL : KOPPAR, 'none', 0, `data-huvud="${brand ? 'brant' : 'helt'}" data-forsok="2"`);
    }
    if (brand) for (let j = 0; j < 14; j++) { const g = rad(200 + j * 10.5), rr = k.r - 4; ut += cirkel(CX[i] + rr * Math.cos(g), k.cy + rr * Math.sin(g), 1.4, VATSKA, 'none', 0, 'data-del="dimma"'); }
    ut += vag(CX[i], Y2, '151,0', brand ? 'f2-efter' : 'f2-fore') + '  </g>\n';
  }
  ut += pil(196, Y2 + 8, 244, Y2 + 8, INK, 2, 'data-pil="forsok-2"');
  ut += txt(CX[0], Y2 + 52, 'före', 'font-size="14" fill="' + SIGN + '" data-etikett="fore"') + txt(CX[1], Y2 + 52, 'efter', 'font-size="14" fill="' + SIGN + '" data-etikett="efter"');
  S.skriv('om1-1.svg', W, HH, 'Försök 1: en porslinsskål med tio tändstickor på en våg som visar 1,0 gram, och efteråt skålen med brända stickor på vågen som visar 0,3 gram. Försök 2: en glaskolv med en ballong över öppningen och tio tändstickor på en våg som visar 151,0 gram, och efteråt samma kolv med brända stickor, lite dimma på insidan och ballongen något uppblåst, på vågen som visar 151,0 gram.', ut);
}

// ---------- 2. Vätgas brinner (flerval med partikelbild) ----------
// Som o1-1 i bilder-svg-plugg.js: rutorna under varandra, ”Före reaktionen” överst, sedan A–D. Inga ämnesnamn vid
// alternativen. Teckenförklaringen under.
{
  const BX = 44, BW = 388, BH = 34, HH = 256;
  const RADER = [
    { id: 'fore', y: 24, g: ['H2', 'O2', 'H2', 'H2', 'O2', 'H2'] },
    { id: 'A', y: 68, g: ['H2O', 'H2O', 'H2O', 'H2O'] },
    { id: 'B', y: 110, g: ['H2O', 'H2O'] },
    { id: 'C', y: 152, g: ['H2O', 'O2', 'H2O', 'H2O', 'H2O'] },
    { id: 'D', y: 194, g: ['H2', 'O2', 'H2', 'O2', 'H2', 'H2'] }];
  const VO = [10, -25, 35, -10, 20, -30];
  let ut = txt(BX, 17, 'Före reaktionen', 'font-size="15" text-anchor="start" data-rubrik="fore"');
  for (const r of RADER) {
    ut += rekt(BX, r.y, BW, BH, 'none', `rx="6" stroke="${INK}" stroke-width="1.5" data-ram="${r.id}"`);
    if (r.id !== 'fore') ut += txt(22, r.y + BH / 2 + 6.5, r.id, `font-size="18" font-weight="bold" data-bokstav="${r.id}"`);
    r.g.forEach((typ, k) => {
      const x = BX + BW * (k + 0.5) / r.g.length, y = r.y + BH / 2 + (typ === 'H2O' ? 1 : 0);
      ut += ritaGrupp(grupp(typ, x, y, typ === 'H2O' ? 0 : VO[k]), `data-ruta="${r.id}" data-enhet="${r.id}-${k + 1}" data-grupp="${typ}"`);
    });
  }
  ut += forklaring(HH - 10, [['H', 'väteatom'], ['O', 'syreatom']]);
  S.skriv('om1-2.svg', W, HH, 'Vätemolekyler och syremolekyler före reaktionen, och fyra alternativ A–D för partiklarna när allt har reagerat. Vit kula är en väteatom, röd kula en syreatom.', ut);
}

// =====================================================================================================================
// Kontrollen: läser de skrivna filerna och räknar
const kontroll = [], kolla = (namn, ok, info) => kontroll.push({ namn, ok: !!ok, info });
const FILER = ['om1-f3a.svg', 'om1-f3b.svg', 'om1-f3c.svg', 'om1-b10.svg', 'om1-1.svg', 'om1-2.svg'];
for (const f of FILER) {
  const s = S.las(f), vb = s.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/), fs = [...s.matchAll(/font-size="([\d.]+)"/g)].map(m => +m[1]);
  kolla(`${f} måtten`, vb && +vb[1] === W && +vb[2] <= MAXHOJD, vb ? `${vb[1]} × ${vb[2]}` : 'ingen viewBox');
  kolla(`${f} ingen text under ${MINTEXT}`, fs.every(x => x >= MINTEXT), `minst ${Math.min(...fs)}`);
  // (bokstäverna vid alternativen och raderna, A–D, är inga tecken)
  const texter = [...s.matchAll(/<text ([^>]*)>([\s\S]*?)<\/text>/g)].filter(m => !/data-bokstav=/.test(m[1])).map(m => m[2].replace(/<[^>]+>/g, ''));
  kolla(`${f} inga kemiska tecken`, texter.every(t => !/\b(?:C|O|H|S|Ag|Cu|Au)\b|[₀-₉]/.test(t)), texter.join(' | '));
}
// atomerna per sida och ruta
const raknaAtomer = (s, filter) => { const ut = {}; for (const m of s.matchAll(/<g ([^>]*)>([\s\S]*?)<\/g>/g)) if (filter(m[1])) for (const a of m[2].matchAll(/data-atom="(\w+)"/g)) ut[a[1]] = (ut[a[1]] || 0) + 1; return ut; };
const lika = (a, b) => JSON.stringify(Object.entries(a).sort()) === JSON.stringify(Object.entries(b).sort());
const F3_VANTAT = { 'om1-f3a.svg': { C: 1, O: 2 }, 'om1-f3b.svg': { S: 1, O: 2 }, 'om1-f3c.svg': { H: 4, O: 2 } };
for (const [f, v] of Object.entries(F3_VANTAT)) {
  const s = S.las(f), fore = raknaAtomer(s, a => /data-sida="fore"/.test(a)), efter = raknaAtomer(s, a => /data-sida="efter"/.test(a));
  kolla(`${f} samma atomer före och efter`, lika(fore, v) && lika(efter, v), `före ${JSON.stringify(fore)}, efter ${JSON.stringify(efter)}`);
}
{ const s = S.las('om1-2.svg'), r = id => raknaAtomer(s, a => a.includes(`data-ruta="${id}"`));
  const v = { fore: { H: 8, O: 4 }, A: { H: 8, O: 4 }, B: { H: 4, O: 2 }, C: { H: 8, O: 6 }, D: { H: 8, O: 4 } };
  kolla('om1-2 atomerna i rutorna', Object.entries(v).every(([id, x]) => lika(r(id), x)), Object.keys(v).map(id => `${id} ${JSON.stringify(r(id))}`).join(', '));
  kolla('om1-2 D oreagerad, A vatten', /data-ruta="D"[^>]*data-grupp="H2"/.test(s) && !/data-ruta="A"[^>]*data-grupp="(H2|O2)"/.test(s), ''); }
{ const s = S.las('om1-b10.svg'), namn = [...s.matchAll(/data-namn="\w+">([^<]+)</g)].map(m => m[1]);
  kolla('om1-b10 ämnesnamnen', namn.join(',') === 'kol,syrgas,koldioxid,kol,syrgas,vatten,silver,koppar,guld,svavel,syrgas,svaveldioxid', namn.join(', ')); }
{ const s = S.las('om1-1.svg'), m = [...s.matchAll(/data-massa="([\d,]+)"/g)].map(x => x[1]);
  kolla('om1-1 massorna', m.join(' ') === '1,0 0,3 151,0 151,0', m.join(' '));
  kolla('om1-1 tio stickor i varje', ['1', '2'].every(f => (s.match(new RegExp(`data-sticka="hel" data-forsok="${f}"`, 'g')) || []).length === 10 &&
    (s.match(new RegExp(`data-sticka="brand" data-forsok="${f}"`, 'g')) || []).length === 10), '');
  kolla('om1-1 ballongen uppblåst bara efter, dimman bara efter', /data-uppblast="nej"[\s\S]*data-uppblast="ja"/.test(s) && (s.match(/data-del="dimma"/g) || []).length === 14, ''); }

const roda = kontroll.filter(k => !k.ok);
kontroll.forEach(k => console.log(`${k.ok ? 'GRÖNT' : 'RÖTT '}  ${k.namn}${k.info ? ': ' + k.info : ''}`));
console.log(`${S.antal} bilder skrivna. ${roda.length ? 'RÖTT: ' + roda.length + ' kontroller' : 'GRÖNT'}`);
if (roda.length) process.exitCode = 1;
