// bilder-svg-ova.js – bilderna till Öva-sidorna (verktyg/bygg-ova-uppgifter.js), ritade i Materias stil (2026-12-29).
// Kör: node verktyg/bilder-svg-ova.js
//
//   om1-f3a  kol + syrgas → koldioxid: atomerna före och efter pilen         Färdighetsträning 3a
//   om1-f3b  svavel + syrgas → svaveldioxid                                  Färdighetsträning 3b
//   om1-f3c  vätgas + syrgas → vatten                                        Färdighetsträning 3c
//   om1-b10  Fyra reaktionsformler A–D med partiklar och ämnesnamn          Bokfråga 10
//   om1-1    Tändstickorna i en öppen skål och i en sluten kolv, på vågar    NP-liknande 5
//   om1-2    Vätgas brinner: före reaktionen och alternativen A–D           NP-liknande 6
// Alla i kapitel/materia/plugg-till-prov/materia-atomen-och-grundamnen/bilder/ (som M2:s och M3:s).
//
//   om2-1    Fyra skalmodeller A–D av en kärna med 8 protoner                NP-liknande 2   (Öva M2, 2026-12-29)
//   om2-2    Thomsons och Rutherfords atommodell bredvid varandra            NP-liknande 9
//   om2-b4   Rutan för kol ur periodiska systemet                            Bokfråga 4
// Skalmodellen som i text B (m2-b3 i bilder-svg-materia.js): kärnan en
// grå skiva (bilden handlar om elektronerna), skalen tunna ringar i textfärgen, elektronerna blå med vitt minus
// (atommodeller.js), åtta i ett skal från −67,5°, annars jämnt från −90°. Kärnan har texten 8 p (källans beskrivning).
// Rutan som syrets ruta m4-a1 (Periodiska systemet), utan etiketterna: de är svaret på frågan. Tecknet C står i rutan,
// som i källan och frågan (”rutan för atomslaget C”) – det enda kemiska tecknet i Öva M1 och M2.
//
//   om3-f2a  En atom, en syremolekyl och en vattenmolekyl (Bild 1–3)         Färdighetsträning 2a  (Öva M3, 2026-12-29)
//   om3-f2b  Tre lådor: syremolekyler, vattenmolekyler, järnatomer (Låda 1–3) Färdighetsträning 2b
//   om3-f7   Ammoniak på fyra sätt (Bild 1–4)                                Färdighetsträning 7a
//   om3-f8   Fyra strukturformler A–D för metan                              Färdighetsträning 8b
//   om3-f16  Etanol och dimetyleter som strukturformler                      Färdighetsträning 16
//   om3-b5   Choklad, kopparplåt, kolbit och syrgastub                       Bokfråga 5
//   om3-1    Vatten på fyra sätt A–D                                         NP-liknande 5
//   om3-2    Kolmonoxid brinner: före och efter pilen                        NP-liknande 6
// Källans marker ÖM3-F2 gäller två delar med bildrader
// (2a och 2b): två bilder, en per del, så att bilden står på samma uppslag som sin uppgift. Bildernas Bild 1, Låda 1 …
// är radernas namn i uppgiften. Modellerna som text C (bilder-svg-materia.js m3-c1, atommodeller.js): pinn-kul med grå
// pinnar, kalott med kulorna in i varandra; kol svart, väte vitt, syre rött, kväve blått (atommodeller.js ATOMFARG).
// Järnatomen grå #8A8A8A (källans ”grå = järnatom”; atommodeller.js har järn orange). Ammoniakens och metanens lägen ritas
// här (atommodeller.js har dem inte), med bibliotekets mått: pinnen 0,85 och kalotten 0,65 av kolradien. Formlerna med
// nedsänkta siffror som Materias fsvg. Kemiska tecken står i M3:s bilder (kapitlet lär ut dem).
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
// Alla bilder i pluggboken Materia, atomen och grundämnen (Plugg till prov, verktyg/bygg-pluggbok.js, 2026-12-30): Öva-sidorna
// har inga bilder längre (de fem färdigheterna i Öva har inga), och bokfrågorna byggs inte.
const PLUGGBILDER = path.join(__dirname, '..', 'kapitel', 'materia', 'plugg-till-prov', 'materia-atomen-och-grundamnen', 'bilder');
const S = skrivare(PLUGGBILDER);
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
// Öva M2 Atomen
const S2 = skrivare(PLUGGBILDER);
const ELEKTRON = AM.F.elektron, PROTON = AM.F.proton;

// ---------- 1. Syreatomens skal (flerval med bild) ----------
// Fyra atomer i rad, bokstaven över. Samma kärna och samma skalradier i alla; bara elektronerna skiljer.
const OM2_1 = [['A', [2, 6]], ['B', [8]], ['C', [4, 4]], ['D', [2, 8]]];
{
  const HH = 138, CY = 84, RS = [27, 45], ER = 5, KR = 15, XS = [55, 165, 275, 385];
  let ut = '';
  OM2_1.forEach(([b, skal], i) => {
    const cx = XS[i];
    ut += txt(cx, 20, b, `font-size="17" font-weight="bold" data-bokstav="${b}"`);
    let g = `    <circle class="karna" cx="${cx}" cy="${CY}" r="${KR}" fill="${GRA}" stroke="${INK}" stroke-width="1.2"/>\n` +
      txt(cx, CY + 5, '8 p', 'font-size="14" font-weight="bold" fill="#ffffff" data-karntext="8"').replace(/^ {2}/, '    ');
    skal.forEach((e, k) => { g += `    <circle class="bana" cx="${cx}" cy="${CY}" r="${RS[k]}" fill="none" stroke="${INK}" stroke-width="2.2"/>\n`; });
    skal.forEach((e, k) => { g += AM.elektroner(cx, CY, RS[k], e, ER, e === 8 ? -67.5 : -90); });
    ut += `  <g data-alternativ="${b}" data-e="${skal.join(',')}">\n${g}  </g>\n`;
  });
  S2.skriv('om2-1.svg', W, HH, 'Fyra skalmodeller A–D av en kärna med texten 8 p. A: två elektroner i det inre skalet och sex i det yttre. B: åtta elektroner i ett enda skal. C: fyra elektroner i det inre skalet och fyra i det yttre. D: två elektroner i det inre skalet och åtta i det yttre.', ut);
}

// ---------- 2. Thomsons och Rutherfords atommodell ----------
// Lika stora atomer. Modell 1: en positiv kula (protonens färg, tonad) med plustecken och elektronerna utspridda i sig.
// Modell 2: en mycket liten kärna i mitten, elektronerna runt den och atomens gräns streckad: nästan hela atomen är tom.
// Lika många plustecken som elektroner (atomen är oladdad). Under bara Modell 1 och Modell 2, utan forskarnas namn: de
// skulle avslöja svaret, eftersom frågan nämner Rutherfords medarbetare (Joachim 2026-12-29).
{
  const HH = 212, CY = 98, RA = 82, ER = 6.5, X1 = 110, X2 = 330;
  const EL = [[-40, -46], [22, -58], [52, -14], [-58, 8], [-14, 4], [30, 40], [-30, 52], [62, 30]];
  const PL = [[-6, -36], [-36, -14], [28, -26], [10, 24], [-54, 34], [50, 8], [-8, 58], [40, 62]];
  const plus = (x, y) => `    <path data-plus="1" d="M${r2(x - 5)} ${r2(y)}H${r2(x + 5)}M${r2(x)} ${r2(y - 5)}V${r2(y + 5)}" stroke="${PROTON}" stroke-width="2.4" stroke-linecap="round"/>\n`;
  let g1 = `    <circle class="kula" cx="${X1}" cy="${CY}" r="${RA}" fill="${PROTON}" fill-opacity="0.16" stroke="${PROTON}" stroke-width="2"/>\n`;
  g1 += PL.map(([dx, dy]) => plus(X1 + dx, CY + dy)).join('');
  g1 += AM.elektroner(0, 0, 0, EL.length, ER, 0, { lagen: EL.map(([dx, dy]) => [X1 + dx, CY + dy]) });
  let ut = `  <g data-modell="1" data-plus="${PL.length}" data-e="${EL.length}">\n${g1}  </g>\n`;
  const EL2 = [[-50, -50], [30, -64], [64, -10], [-66, 14], [-22, -26], [26, 30], [-34, 58], [56, 46]];
  let g2 = `    <circle class="grans" cx="${X2}" cy="${CY}" r="${RA}" fill="none" stroke="${INK}" stroke-width="1.4" stroke-dasharray="5 4"/>\n`;
  g2 += `    <circle class="karna" cx="${X2}" cy="${CY}" r="3.5" fill="${PROTON}"/>\n`;
  g2 += AM.elektroner(0, 0, 0, EL2.length, ER, 0, { lagen: EL2.map(([dx, dy]) => [X2 + dx, CY + dy]) });
  ut += `  <g data-modell="2" data-e="${EL2.length}">\n${g2}  </g>\n`;
  ut += txt(X1, CY + RA + 28, 'Modell 1', 'font-size="16" font-weight="bold" data-under="1"');
  ut += txt(X2, CY + RA + 28, 'Modell 2', 'font-size="16" font-weight="bold" data-under="2"');
  S2.skriv('om2-2.svg', W, HH, 'Två atommodeller bredvid varandra. Modell 1: en positiv kula med plustecken och elektroner utspridda i sig, som russin i en bulle. Modell 2: en mycket liten kärna i mitten och elektroner runt den. Atomens gräns är streckad, och nästan hela atomen är tom.', ut);
}

// ---------- B4. Rutan för kol ----------
{
  const HH = 168, B = 140, H = 152, X = (W - B) / 2, Y = 8, cx = W / 2;
  const DELAR = [['atomnummer', '6', 40, 22], ['tecken', 'C', 100, 58], ['namn', 'kol', 128, 19], ['atommassa', '12', 151, 16]];
  let ut = rekt(X, Y, B, H, VATE, `rx="4" stroke="${INK}" stroke-width="2" data-del="ruta"`);
  for (const [del, t, y, fs] of DELAR) ut += txt(cx, y, t, `font-size="${fs}"${del === 'tecken' ? ' font-weight="bold" data-tecken="1"' : ''} data-del="${del}"`);
  S2.skriv('om2-b4.svg', W, HH, 'Kolets ruta i periodiska systemet: överst talet 6, i mitten tecknet C, under det namnet kol och nederst talet 12.', ut);
}

// =====================================================================================================================
// Öva M3 Grundämnen, molekyler och kemiska föreningar
const S3 = skrivare(PLUGGBILDER);
const JARN = GRA, PINNF = '#8A8A8A';
// formel med nedsänkta siffror (som fsvg i bilder-svg-materia.js)
const SUB = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9' };
function fsvg(t, F) {
  const d = r2(F * 0.22); let ut = '', nere = false;
  for (const del of t.match(/[₀-₉]+|[^₀-₉]+/g)) {
    if (SUB[del[0]]) { ut += `<tspan font-size="0.7em"${nere ? '' : ` dy="${d}"`}>${[...del].map(c => SUB[c]).join('')}</tspan>`; nere = true; }
    else { ut += nere ? `<tspan dy="${-d}">${del}</tspan>` : del; nere = false; }
  }
  return ut;
}
const ftxt = (x, y, t, F, extra = '') => txt(x, y, fsvg(t, F), `font-size="${F}" ${extra}`);
// en molekyl ur mittatomen och de bundna atomernas riktningar (grader), pinn-kul eller kalott
function mol(cx, cy, mitt, yttre, sk, o = {}) {
  const rm = AM.ATOMRADIE[mitt] * sk, at = [{ t: mitt, x: cx, y: cy, r: rm }];
  yttre.forEach(([t, g]) => { const r = AM.ATOMRADIE[t] * sk, dd = o.kalott ? 0.65 * (rm + r) : rm + r + 0.85 * sk;
    at.push({ t, x: cx + dd * Math.cos(rad(g)), y: cy + dd * Math.sin(rad(g)), r }); });
  let ut = `  <g data-molekyl="${o.namn || mitt}"${o.kalott ? ' data-kalott="1"' : ''}${o.extra ? ' ' + o.extra : ''}>\n`;
  if (!o.kalott) at.slice(1).forEach(a => { ut += `    <line class="pinne" x1="${r2(cx)}" y1="${r2(cy)}" x2="${r2(a.x)}" y2="${r2(a.y)}" stroke="${PINNF}" stroke-width="${r2(sk * 0.3)}" stroke-linecap="round"/>\n`; });
  (o.kalott ? [...at.slice(1), at[0]] : at).forEach(a => { ut += AM.atomKula(a.x, a.y, a.t, a.r, `data-i="${o.namn || mitt}"`); });
  return ut + '  </g>\n';
}
// en ensam atom med teckenförklaringens färg (järn grått)
const kula = (x, y, t, r) => cirkel(x, y, r, t === 'Fe' ? JARN : AM.ATOMFARG[t], INK, 1.2, `data-atom="${t}"`);
const forkl3 = (y, lista) => {
  const bredd = lista.map(([, namn]) => 26 + namn.length * 7.6), tot = bredd.reduce((a, b) => a + b, 0) + 18 * (lista.length - 1);
  let x = (W - tot) / 2, ut = '';
  lista.forEach(([t, namn], i) => { ut += kula(x + 8, y - 5, t, 8).replace('data-atom=', 'data-forklaring=') + txt(x + 22, y, namn, 'font-size="14" text-anchor="start"'); x += bredd[i] + 18; });
  return ut;
};
// strukturformel: atomer {t, x, y} och bindningar [i, j, ordning]
function strukturformel(atomer, bindningar, F = 18, extra = '') {
  let ut = `  <g data-strukturformel="1"${extra ? ' ' + extra : ''}>\n`;
  const kort = F * 0.48;
  bindningar.forEach(([i, j, n = 1]) => { const a = atomer[i], b = atomer[j], dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l;
    for (let k = 0; k < n; k++) { const f = (k - (n - 1) / 2) * 4.5;
      ut += linje(a.x + ux * kort - uy * f, a.y - F * 0.34 + uy * kort + ux * f, b.x - ux * kort - uy * f, b.y - F * 0.34 - uy * kort + ux * f, INK, 1.6, `data-bindning="${i}-${j}"`); } });
  atomer.forEach(a => { ut += txt(a.x, a.y, a.t, `font-size="${F}" font-weight="bold" data-atomtecken="${a.t}"`); });
  return ut + '  </g>\n';
}

// ---------- F2a och F2b. Bilderna och lådorna i radernas ordning (ÖM3-F2) ----------
// Raderna i 2a och 2b heter Bild 1–5 och Låda 1–5 i den ordning de står i källan (bygg-ova-uppgifter.js), och raderna
// blandas efter regeln för kolumn-kryss (Joachim 2026-12-31). Därför läses ordningen ur källan, och bilden ritas i den.
// Fem slag: en ensam syreatom (lådan: tätt packade järnatomer), syremolekyl, vattenmolekyl, vätemolekyl och
// koldioxidmolekyl (svart = kolatom, NY FIGURDEL 2026-12-31).
const M3KALLA = path.join(__dirname, '..', 'doc', 'leveranser', 'grundamnen-molekyler', 'Ova-Materia-M3-fardighetstraning-v1.md');
const F2SLAG = [[/en svart (?:kula med en röd kula på var sida|och två röda)/, 'CO2'], [/ensam röd kula/, 'O'], [/ensamma grå kulor/, 'Fe'], [/två röda kulor/, 'O2'], [/en röd (?:kula med|och) två vita/, 'H2O'],
  [/två vita kulor/, 'H2']];   // (koldioxiden först: dess beskrivning har också ”två röda kulor”)
function f2Ordning(del) {
  const t = require('fs').readFileSync(M3KALLA, 'utf8'), a = t.indexOf(`**${del}**`), b = t.indexOf('\n**', a + 4), bit = t.slice(a, b > 0 && b < t.indexOf('Bildmarkör', a) ? b : t.indexOf('Bildmarkör', a));
  return [...bit.matchAll(/^\| \[bild: ([^\]]+)\] \|/gm)].map(m => { const f = F2SLAG.find(([re]) => re.test(m[1])); return f ? f[1] : '?' + m[1]; });
}
// en molekyl av ett slag, mitten på (cx, cy), vriden v grader
function f2Mol(slag, cx, cy, sk, v = 0) {
  const d = t => AM.ATOMRADIE[t === 'O2' ? 'O' : t] * sk;
  if (slag === 'O2' || slag === 'H2') { const t = slag[0], dd = 2 * d(t) + 0.85 * sk, ux = Math.cos(rad(v)), uy = Math.sin(rad(v));
    return mol(cx - ux * dd / 2, cy - uy * dd / 2, t, [[t, v]], sk, { namn: slag }); }
  if (slag === 'H2O') return mol(cx, cy - 0.3 * sk, 'O', [['H', 90 + 52.25 + v], ['H', 90 - 52.25 + v]], sk, { namn: 'H2O' });
  if (slag === 'CO2') return mol(cx, cy, 'C', [['O', v], ['O', v + 180]], sk, { namn: 'CO2' });
  return kula(cx, cy, slag, AM.ATOMRADIE[slag] * sk);
}
const F2 = { a: f2Ordning('2a'), b: f2Ordning('2b') };
{
  const HH = 124, X = [44, 132, 220, 308, 396], Y = 46, SK = 11;
  let ut = '';
  F2.a.forEach((slag, i) => { ut += `  <g data-bild="${i + 1}" data-slag="${slag}">\n` + f2Mol(slag, X[i], Y, SK) + '  </g>\n'; });
  X.forEach((x, i) => { ut += txt(x, 92, `Bild ${i + 1}`, `font-size="16" font-weight="bold" data-etikett="${i + 1}"`); });
  ut += forkl3(HH - 8, [['O', 'syreatom'], ['H', 'väteatom'], ['C', 'kolatom']]);
  const BESKR = { O: 'en ensam röd kula', O2: 'två röda kulor som sitter ihop', H2O: 'en röd kula med två vita kulor', H2: 'två vita kulor som sitter ihop', CO2: 'en svart kula med en röd kula på var sida' };
  S3.skriv('om3-f2a.svg', W, HH, F2.a.map((x, i) => `Bild ${i + 1}: ${BESKR[x]}.`).join(' ') + ' Röd kula är en syreatom, vit kula en väteatom och svart kula en kolatom.', ut);
}
// Lådorna 80 × 104, fem molekyler i varje (järnatomerna tätt packade), på lägen som inte går in i varandra eller i kanten
{
  const HH = 172, BW = 80, BX = [4, 92, 180, 268, 356], BY = 6, BH = 104, SK = 5.3;
  const LAGEN = { O2: [[20, 22, 0], [58, 20, 20], [40, 52, -15], [20, 82, 10], [60, 80, -25]], H2: [[20, 22, 0], [58, 20, 20], [40, 52, -15], [20, 82, 10], [60, 80, -25]],
    H2O: [[20, 22, 0], [58, 20, 20], [40, 50, -15], [20, 78, 10], [60, 78, -25]], CO2: [[24, 24, -35], [56, 28, -35], [40, 56, 0], [24, 84, 30], [56, 82, 30]] };
  let ut = '';
  BX.forEach((x, i) => { ut += rekt(x, BY, BW, BH, 'none', `rx="4" stroke="${INK}" stroke-width="1.6" data-lada="${i + 1}"`); });
  F2.b.forEach((slag, i) => {
    let g = '';
    if (slag === 'Fe') { const r = AM.ATOMRADIE.O * SK * 1.05;
      for (let rad3 = 0; rad3 < 9; rad3++) for (let k = 0; k < 8; k++) { const x = BX[i] + 3 + r + k * 2 * r + (rad3 % 2) * r, y = BY + 3 + r + rad3 * r * 1.75;
        if (x + r < BX[i] + BW - 3 && y + r < BY + BH - 3) g += kula(x, y, 'Fe', r); } }
    else g = LAGEN[slag].map(([x, y, v]) => f2Mol(slag, BX[i] + x, BY + y, SK, v)).join('');
    ut += `  <g data-lada-innehall="${i + 1}" data-slag="${slag}">\n${g}  </g>\n`;
  });
  BX.forEach((x, i) => { ut += txt(x + BW / 2, BY + BH + 22, `Låda ${i + 1}`, `font-size="16" font-weight="bold" data-etikett="${i + 1}"`); });
  ut += forkl3(HH - 10, [['O', 'syreatom'], ['H', 'väteatom'], ['Fe', 'järnatom'], ['C', 'kolatom']]);
  const BESKR = { O2: 'många molekyler av två röda kulor', H2O: 'många molekyler av en röd och två vita kulor', Fe: 'många ensamma grå kulor tätt packade', H2: 'många molekyler av två vita kulor', CO2: 'många molekyler av en svart och två röda kulor' };
  S3.skriv('om3-f2b.svg', W, HH, F2.b.map((x, i) => `Låda ${i + 1}: ${BESKR[x]}.`).join(' ') + ' Röd kula är en syreatom, vit kula en väteatom, grå kula en järnatom och svart kula en kolatom.', ut);
}

// ---------- F7. Ammoniak på fyra sätt ----------
const NH3_V = [['H', 150], ['H', 30], ['H', 90]];
{
  const HH = 132, X = [55, 165, 275, 385], Y = 46, SK = 14;
  let ut = mol(X[0], Y - 8, 'N', NH3_V, SK, { namn: 'NH3', extra: 'data-bild="1"' }) + mol(X[1], Y - 4, 'N', NH3_V, SK, { namn: 'NH3', kalott: true, extra: 'data-bild="2"' });
  ut += ftxt(X[2], Y + 9, 'NH₃', 26, 'font-weight="bold" data-bild="3" data-formel="NH3"');
  const s = 30, a = [{ t: 'N', x: X[3], y: Y + 2 }, { t: 'H', x: X[3] - s, y: Y + 2 }, { t: 'H', x: X[3] + s, y: Y + 2 }, { t: 'H', x: X[3], y: Y + 2 + s }];
  ut += strukturformel(a, [[0, 1], [0, 2], [0, 3]], 19, 'data-bild="4"');
  X.forEach((x, i) => { ut += txt(x, 114, `Bild ${i + 1}`, `font-size="16" font-weight="bold" data-etikett="${i + 1}"`); });
  S3.skriv('om3-f7.svg', W, HH, 'Ammoniak på fyra sätt. Bild 1: en blå kula med tre vita, pinnar emellan. Bild 2: en blå kula med tre vita som går in i varandra. Bild 3: formeln N H 3. Bild 4: N i mitten med streck till tre H.', ut);
}

// ---------- F8. Fyra strukturformler A–D för metan ----------
{
  // C (H–H–C–H–H på en rad) är bredast: kolumnerna är olika breda, så att alla streck blir lika långa
  const HH = 132, X = [48, 148, 268, 392], Y = 74, s = 28, F = 18;
  const P = (x, dx, dy, t = 'H') => ({ t, x: x + dx * s, y: Y + dy * s });
  let ut = '';
  const alt = {
    A: x => [[P(x, 0, 0, 'C'), P(x, 0, -1), P(x, 0, 1), P(x, -1, 0), P(x, 1, 0)], [[0, 1], [0, 2], [0, 3], [0, 4]]],
    B: x => [[P(x, 0, 0, 'C'), P(x, 0, -1), P(x, -1, 0), P(x, 1, 0)], [[0, 1], [0, 2], [0, 3]]],
    C: x => [[P(x, -2, 0), P(x, -1, 0), P(x, 0, 0, 'C'), P(x, 1, 0), P(x, 2, 0)], [[0, 1], [1, 2], [2, 3], [3, 4]]],
    D: x => [[P(x, 0, 0, 'C'), P(x, 0, -1), P(x, -1, 0), P(x, 1, 0)], [[0, 1], [0, 2], [0, 3, 2]]]
  };
  Object.entries(alt).forEach(([b, f], i) => { const [at, bi] = f(X[i]);
    ut += txt(X[i], 20, b, `font-size="17" font-weight="bold" data-bokstav="${b}"`) + strukturformel(at, bi, F, `data-alternativ="${b}"`); });
  S3.skriv('om3-f8.svg', W, HH, 'Fyra strukturformler A–D. A: C i mitten med streck till fyra H, uppe, nere, höger och vänster. B: C i mitten med streck till tre H. C: H–H–C–H–H på en rad. D: C i mitten med två streck till ett H och streck till två H.', ut);
}

// ---------- F16. Etanol och dimetyleter ----------
{
  const HH = 160, s = 34, Y = 66, F = 18;
  const rad5 = (x0, tecken) => tecken.map((t, i) => ({ t, x: x0 + i * s, y: Y }));
  // etanol H–C–C–O–H, väte över och under kolen; dimetyleter H–C–O–C–H, väte över och under kolen
  const bygg = (x0, tecken) => { const at = rad5(x0, tecken), bi = [[0, 1], [1, 2], [2, 3], [3, 4]];
    tecken.forEach((t, i) => { if (t === 'C') { at.push({ t: 'H', x: at[i].x, y: Y - s }, { t: 'H', x: at[i].x, y: Y + s }); bi.push([i, at.length - 2], [i, at.length - 1]); } });
    return [at, bi]; };
  const [a1, b1] = bygg(42, ['H', 'C', 'C', 'O', 'H']), [a2, b2] = bygg(262, ['H', 'C', 'O', 'C', 'H']);
  let ut = strukturformel(a1, b1, F, 'data-amne="etanol"') + strukturformel(a2, b2, F, 'data-amne="dimetyleter"');
  ut += txt(110, HH - 14, 'etanol', 'font-size="16" font-weight="bold" data-namn="etanol"') + txt(330, HH - 14, 'dimetyleter', 'font-size="16" font-weight="bold" data-namn="dimetyleter"');
  S3.skriv('om3-f16.svg', W, HH, 'Två strukturformler. Vänster etanol: H–C–C–O–H med två väteatomer på varje kolatom. Höger dimetyleter: H–C–O–C–H med två väteatomer på varje kolatom.', ut);
}

// ---------- B5. Choklad, kopparplåt, kolbit och syrgastub ----------
{
  const HH = 150, X = [55, 165, 275, 385], YB = 112, CHOKLAD = '#6b4226', CHOKLAD_L = '#8a5a3a';
  let ut = '';
  // choklad: två bitar ur en kaka, med rutorna
  const bit = (x, y, v) => { let g = `  <g transform="rotate(${v} ${x + 22} ${y + 16})" data-del="chokladbit">\n` + rekt(x, y, 44, 32, CHOKLAD, `rx="2" stroke="${INK}" stroke-width="1.2"`);
    g += linje(x + 22, y + 3, x + 22, y + 29, CHOKLAD_L, 1.5) + linje(x + 3, y + 16, x + 41, y + 16, CHOKLAD_L, 1.5); return g + '  </g>\n'; };
  ut += bit(X[0] - 40, 42, -8) + bit(X[0] - 6, 62, 10);
  // kopparplåt i perspektiv med två ljusa streck
  ut += `  <path data-del="kopparplat" d="M${X[1] - 44} 92L${X[1] - 20} 40L${X[1] + 46} 40L${X[1] + 22} 92Z" fill="${KOPPAR}" stroke="${INK}" stroke-width="1.4"/>\n`;
  ut += linje(X[1] - 12, 82, X[1] + 4, 50, '#e8b27a', 2) + linje(X[1] - 2, 82, X[1] + 14, 50, '#e8b27a', 2);
  // kolbit
  ut += `  <path data-del="kolbit" d="M${X[2] - 34} 80L${X[2] - 26} 52L${X[2] - 4} 40L${X[2] + 24} 46L${X[2] + 36} 70L${X[2] + 22} 94L${X[2] - 12} 96Z" fill="${KOL}" stroke="${INK}" stroke-width="1.4"/>\n`;
  ut += linje(X[2] - 18, 58, X[2] + 2, 50, '#6a6a6a', 2);
  // syrgastub: kroppen, den vita skuldran och ventilen
  ut += `  <g data-del="syrgastub">\n` + rekt(X[3] - 18, 34, 36, 66, '#5d6b75', `rx="6" stroke="${INK}" stroke-width="1.4"`);
  ut += `    <path d="M${X[3] - 18} 46Q${X[3] - 18} 24 ${X[3]} 22Q${X[3] + 18} 24 ${X[3] + 18} 46Z" fill="#f5f0e4" stroke="${INK}" stroke-width="1.4"/>\n`;
  ut += rekt(X[3] - 5, 10, 10, 13, INK, 'rx="1.5"') + rekt(X[3] - 12, 13, 24, 5, INK, 'rx="2"') + '  </g>\n';
  ['choklad', 'kopparplåt', 'kolbit', 'syrgastub'].forEach((n, i) => { ut += txt(X[i], YB + 22, n, `font-size="15" data-namn="${n}"`); });
  S3.skriv('om3-b5.svg', W, HH, 'Fyra bilder i rad: två chokladbitar, en kopparplåt, en svart kolbit och en syrgastub med vit skuldra och ventil.', ut);
}

// ---------- 1. Vatten på fyra sätt (NP-liknande 5) ----------
// Som F7: pinn-kul, kalott, summaformeln och strukturformeln i en rad, bokstäverna A–D under. Strukturformeln H–O–H på en
// rak rad (källan): den visar inte att molekylen är böjd, det är uppgiftens poäng.
{
  const HH = 124, X = [55, 165, 275, 385], Y = 46, SK = 15, VV = [['H', 90 + 52.25], ['H', 90 - 52.25]];
  let ut = mol(X[0], Y - 10, 'O', VV, SK, { namn: 'H2O', extra: 'data-alternativ="A"' }) + mol(X[1], Y - 6, 'O', VV, SK, { namn: 'H2O', kalott: true, extra: 'data-alternativ="B"' });
  ut += ftxt(X[2], Y + 9, 'H₂O', 26, 'font-weight="bold" data-alternativ="C" data-formel="H2O"');
  const s = 32, a = [{ t: 'H', x: X[3] - s, y: Y + 7 }, { t: 'O', x: X[3], y: Y + 7 }, { t: 'H', x: X[3] + s, y: Y + 7 }];
  ut += strukturformel(a, [[0, 1], [1, 2]], 19, 'data-alternativ="D"');
  ['A', 'B', 'C', 'D'].forEach((b, i) => { ut += txt(X[i], 106, b, `font-size="18" font-weight="bold" data-bokstav="${b}"`); });
  S3.skriv('om3-1.svg', W, HH, 'Vatten på fyra sätt. A: en röd kula med två vita, pinnar emellan, i en vinkel. B: en röd kula med två vita som går in i varandra. C: formeln H 2 O. D: H–O–H på en rak rad.', ut);
}

// ---------- 2. Kolmonoxid brinner (NP-liknande 6) ----------
// Före pilen två kolmonoxidmolekyler och en syremolekyl, efter pilen två koldioxidmolekyler, i en rad som en
// reaktionsformel utan plustecken (om1-2 har inga heller). Pinn-kul som F2a. Teckenförklaringen under.
{
  const HH = 92, Y = 34, SK = 11, gap = 14;
  const dd = t => AM.ATOMRADIE.C * SK + AM.ATOMRADIE[t] * SK + 0.85 * SK, rO = AM.ATOMRADIE.O * SK, rC = AM.ATOMRADIE.C * SK;
  let x = 12, ut = '  <g data-sida="fore">\n';
  // (molekylerna i ordningen kolmonoxid, syremolekyl, kolmonoxid; x är vänsterkanten)
  [['C', 'CO'], ['O', 'O2'], ['C', 'CO']].forEach(([m, n]) => { const r0 = m === 'C' ? rC : rO, d0 = m === 'C' ? dd('O') : 2 * rO + 0.85 * SK;
    ut += mol(x + r0, Y, m, [['O', 0]], SK, { namn: n }); x += r0 + d0 + rO + gap; });
  ut += '  </g>\n' + reaktionspil(x - gap + 10, x - gap + 44, Y);
  x = x - gap + 56; ut += '  <g data-sida="efter">\n';
  for (let k = 0; k < 2; k++) { const c = x + rO + dd('O'); ut += mol(c, Y, 'C', [['O', 0], ['O', 180]], SK, { namn: 'CO2' }); x = c + dd('O') + rO + 18; }
  ut += '  </g>\n' + forkl3(HH - 10, [['C', 'kolatom'], ['O', 'syreatom']]);
  S3.skriv('om3-2.svg', W, HH, 'Före pilen två molekyler med en svart och en röd kula och en molekyl med två röda kulor. Efter pilen två molekyler med en svart kula mellan två röda. Svart kula är en kolatom, röd kula en syreatom.', ut);
}

// =====================================================================================================================
// Kontrollen: läser de skrivna filerna och räknar
const kontroll = [], kolla = (namn, ok, info) => kontroll.push({ namn, ok: !!ok, info });
const FILER = ['om1-f3a.svg', 'om1-f3b.svg', 'om1-f3c.svg', 'om1-b10.svg', 'om1-1.svg', 'om1-2.svg', 'om2-1.svg', 'om2-2.svg', 'om2-b4.svg',
  'om3-f2a.svg', 'om3-f2b.svg', 'om3-f7.svg', 'om3-f8.svg', 'om3-f16.svg', 'om3-b5.svg', 'om3-1.svg', 'om3-2.svg'];
for (const f of FILER) {
  const s = (/^om3/.test(f) ? S3 : /^om2/.test(f) ? S2 : S).las(f), vb = s.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/), fs = [...s.matchAll(/font-size="([\d.]+)"/g)].map(m => +m[1]);
  kolla(`${f} måtten`, vb && +vb[1] === W && +vb[2] <= MAXHOJD, vb ? `${vb[1]} × ${vb[2]}` : 'ingen viewBox');
  kolla(`${f} ingen text under ${MINTEXT}`, fs.every(x => x >= MINTEXT), `minst ${Math.min(...fs)}`);
  // (bokstäverna vid alternativen och raderna, A–D, är inga tecken)
  const texter = [...s.matchAll(/<text ([^>]*)>([\s\S]*?)<\/text>/g)].filter(m => !/data-bokstav=|data-tecken=/.test(m[1])).map(m => m[2].replace(/<[^>]+>/g, ''));
  if (!/^om3/.test(f)) kolla(`${f} inga kemiska tecken`, texter.every(t => !/\b(?:C|O|H|S|Ag|Cu|Au)\b|[₀-₉]/.test(t)), texter.join(' | '));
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
{ const s = S2.las('om2-1.svg');
  for (const m of s.matchAll(/<g data-alternativ="(\w)" data-e="([\d,]+)">([\s\S]*?)<\/g>/g)) {
    const per = [...m[3].matchAll(/class="elektron" data-bana="([\d.]+)"/g)].reduce((a, x) => (a[x[1]] = (a[x[1]] || 0) + 1, a), {});
    kolla(`om2-1 ${m[1]} elektronerna per skal`, Object.keys(per).sort((a, b) => a - b).map(k => per[k]).join(',') === m[2] && m[2] === OM2_1.find(x => x[0] === m[1])[1].join(','), JSON.stringify(per));
  }
  kolla('om2-1 fyra alternativ', (s.match(/data-alternativ=/g) || []).length === 4, ''); }
{ const s = S2.las('om2-2.svg'), m1 = s.match(/<g data-modell="1"[\s\S]*?<\/g>/)[0];
  kolla('om2-2 inga forskarnamn', !/Thomson|Rutherford/.test(s), '');
  kolla('om2-2 modell 1 lika många plus som elektroner', (m1.match(/data-plus="1"/g) || []).length === (m1.match(/class="elektron"/g) || []).length, ''); }
{ const s = S2.las('om2-b4.svg'), t = [...s.matchAll(/data-del="(\w+)">([^<]+)</g)].map(m => m[1] + '=' + m[2]);
  kolla('om2-b4 rutans innehåll', t.join(' ') === 'atomnummer=6 tecken=C namn=kol atommassa=12', t.join(' ')); }
{ const s = S3.las('om3-f2b.svg'), lada = i => (s.match(new RegExp(`data-lada-innehall="${i}" data-slag="\\w+">([\\s\\S]*?)\\n  </g>\\n  (?:<g data-lada|<text)`)) || ['', ''])[1];
  const n = (i, t) => (lada(i).match(new RegExp(`data-atom="${t}"`, 'g')) || []).length;
  const VANT = { O2: { O: 10 }, H2O: { O: 5, H: 10 }, H2: { H: 10 }, CO2: { C: 5, O: 10 } };
  const ok = F2.b.every((slag, k) => { const i = k + 1; if (slag === 'Fe') return n(i, 'Fe') >= 15 && ['O', 'H', 'C'].every(t => !n(i, t));
    return ['O', 'H', 'C', 'Fe'].every(t => n(i, t) === (VANT[slag][t] || 0)); });
  kolla('om3-f2b lådorna', ok && F2.b.length === 5, F2.b.map((slag, k) => `${k + 1} ${slag}: ` + ['O', 'H', 'C', 'Fe'].map(t => `${t}${n(k + 1, t)}`).join(' ')).join(', ')); }
{ const a = S3.las('om3-f2a.svg'), ia = [...a.matchAll(/data-bild="(\d)" data-slag="(\w+)"/g)].map(m => m[2]), ib = [...S3.las('om3-f2b.svg').matchAll(/data-lada-innehall="(\d)" data-slag="(\w+)"/g)].map(m => m[2]);
  kolla('om3-f2 fem olika slag', ia.slice().sort().join() === 'CO2,H2,H2O,O,O2' && ib.slice().sort().join() === 'CO2,Fe,H2,H2O,O2', `2a ${ia.slice().sort()}, 2b ${ib.slice().sort()}`);
  kolla('om3-f2 i radernas ordning', ia.join() === f2Ordning('2a').join() && ib.join() === f2Ordning('2b').join() && !ia.concat(ib).some(x => x.startsWith('?')) && ia.length === 5 && ib.length === 5,
    `2a ${ia.join(', ')}; 2b ${ib.join(', ')} (källans rader: ${f2Ordning('2a').join(', ')}; ${f2Ordning('2b').join(', ')})`);
  const at = slag => (a.match(new RegExp(`data-slag="${slag}">([\\s\\S]*?)\\n  </g>`)) || ['', ''])[1], c = (slag, t) => (at(slag).match(new RegExp(`data-atom="${t}"`, 'g')) || []).length;
  kolla('om3-f2a atomerna', c('O', 'O') === 1 && c('O2', 'O') === 2 && c('H2O', 'O') === 1 && c('H2O', 'H') === 2 && c('H2', 'H') === 2 && c('CO2', 'C') === 1 && c('CO2', 'O') === 2,
    'en syreatom, O₂, H₂O, H₂ och CO₂ (kolatomen i mitten)'); }
{ const s = S3.las('om3-f8.svg'), alt = b => (s.match(new RegExp(`data-alternativ="${b}">([\\s\\S]*?)</g>`)) || ['', ''])[1];
  const h = b => (alt(b).match(/data-atomtecken="H"/g) || []).length, st = b => (alt(b).match(/data-bindning=/g) || []).length;
  kolla('om3-f8 vätena och strecken', [h('A'), h('B'), h('C'), h('D')].join() === '4,3,4,3' && [st('A'), st('B'), st('C'), st('D')].join() === '4,3,4,4', `H ${['A', 'B', 'C', 'D'].map(h)}, streck ${['A', 'B', 'C', 'D'].map(st)}`); }
{ const s = S3.las('om3-2.svg'), p = s.indexOf('data-tecken="pil"'), sida = n => n === 'fore' ? s.slice(0, p) : s.slice(p, s.indexOf('data-forklaring=')), tal = (n, t) => (sida(n).match(new RegExp(`data-atom="${t}"`, 'g')) || []).length;
  kolla('om3-2 två kolatomer och fyra syreatomer på båda sidor', p > 0 && ['fore', 'efter'].every(n => tal(n, 'C') === 2 && tal(n, 'O') === 4), ['fore', 'efter'].map(n => `${n} C${tal(n, 'C')} O${tal(n, 'O')}`).join(', ')); }
{ const s = S3.las('om3-1.svg');
  kolla('om3-1 A–D', ['A', 'B', 'C', 'D'].every(b => s.includes(`data-alternativ="${b}"`) && s.includes(`data-bokstav="${b}"`))); }
{ const s = S3.las('om3-f16.svg'), amne = n => (s.match(new RegExp(`data-amne="${n}">([\\s\\S]*?)</g>`)) || ['', ''])[1], t = (n, x) => (amne(n).match(new RegExp(`data-atomtecken="${x}"`, 'g')) || []).length;
  kolla('om3-f16 samma summaformel C₂H₆O', ['etanol', 'dimetyleter'].every(n => t(n, 'C') === 2 && t(n, 'H') === 6 && t(n, 'O') === 1), ['etanol', 'dimetyleter'].map(n => `${n} C${t(n, 'C')} H${t(n, 'H')} O${t(n, 'O')}`).join(', ')); }

const roda = kontroll.filter(k => !k.ok);
kontroll.forEach(k => console.log(`${k.ok ? 'GRÖNT' : 'RÖTT '}  ${k.namn}${k.info ? ': ' + k.info : ''}`));
console.log(`${S.antal + S2.antal + S3.antal} bilder skrivna. ${roda.length ? 'RÖTT: ' + roda.length + ' kontroller' : 'GRÖNT'}`);
if (roda.length) process.exitCode = 1;
