// bilder-svg-plugg-organisk.js – bilderna till Plugg inför slutprovet, övningsböckerna för Organisk kemi (2026-12-25).
// Kör: node verktyg/bilder-svg-plugg-organisk.js
//
//   oo1-4   Cykelramen och en förstoring av ett nanorör (sexhörningar av kolatomer)              organisk-1/bilder
//   oo1-6   Fyra rutor A–D med två strukturformler i varje (flerval)                            organisk-1/bilder
//   oo1-8   Fyra etenmolekyler, en pil och en bit av en kedja med bara enkelbindningar           organisk-1/bilder
//   oo1-10  Fyra rutor A–D med molekylmodeller (flerval)                                        organisk-1/bilder
//   oo1-11  Två gasbrännare: öppet luftintag och blå låga, stängt luftintag och gul låga med sot organisk-1/bilder
//   oo1-13  Materialet till uppgift 13 uppradat (spritbrännare, värmeljus, våg … brandfilt)      organisk-1/bilder
//   oo2-2   Etanol och pentan som strukturformler, och materialet till uppgift 2 uppradat         organisk-2/bilder
//   oo2-4   Fyra strukturformler A–D (flerval)                                                  organisk-2/bilder
//   oo2-5   En fettmolekyl: glycerol, tre fettsyror och de markerade esterbindningarna           organisk-2/bilder
//   oo2-11  Tre likadana bägare märkta 1, 2 och 3, och materialet till uppgift 11 uppradat        organisk-2/bilder
//
// Beskrivningarna: [BILD ÖO1-x] och [BILD ÖO2-x] i doc/leveranser/plugg/Ovningsbok-Organisk-1-…md och -2-…md. Bilderna
// avslöjar aldrig svaret mer än beskrivningen: flervalsbilderna (ÖO1-6, ÖO1-10, ÖO2-4) har bara bokstäverna A–D, inga
// namn, formler eller markeringar, och ingen färgförklaring; karboxylgruppen i ÖO2-4 är utritad men inte inringad, och
// esterbindningen i etylacetaten är ett vanligt streck. Titlarna nämner inga ämnesnamn i flervalsbilderna.
//
// Stil som bilder-svg-plugg.js (Materias uppgiftsbilder): 440 enheter breda, ingen text under 14 enheter, höjden högst
// 260, platt, transparent bakgrund, Georgia-fallback; bokstaven vid ett alternativ fetstil 18, ramen rx 6. Primitiverna
// och paletten ur lib-svg-bokstav.js, kalottmodellerna ur atommodeller.js. Formerna är lånade, ritade på samma sätt här
// eftersom skripten skriver sina bilder när de laddas:
//   strukturformlerna  bokstavsstilen i lib-svg-bokstav.js (molekyl, H, rita) och bilder-svg-kolvaten.js (etan, eten, etyn,
//                      alkanerna, polyetenkedjan i k2-d2 med ledig bindning och ”…”), bilder-svg-alkoholer.js och
//                      bilder-svg-syror-estrar.js (etanol, ättiksyra, estern, fettmolekylen i k5-l10 med gröna
//                      esterbindningar och ringar). 440 enheter räcker inte för bokens avstånd (46 och 34), så ÖO1-6, ÖO1-8,
//                      ÖO2-2 och ÖO2-4 ritas tätare (ritaTat: rita() med kortare avstånd, dx 30–34 och dy 23–24,
//                      teckengrad 17, strecken slutar strax utanför bokstaven); ÖO2-5 har bokens mått.
//   nanoröret          k1-a7 i bilder-svg-kolatomen.js (honeycomb rullat till en cylinder, bara framsidan, öppen ände);
//                      förstoringen som utsnitt10 i bilder-svg-materia.js (m7-c2/c3: en liten ring och en tunn linje till
//                      den förstorade bilden), här till en stor cirkel som i v2-b2.
//   lågorna            k3-h3 i bilder-svg-fossila.js (blå låga i vätskans ljusblå, gul låga i markeringsgult).
//   kalottmodellerna   atommodeller.js molekyl({ kalott, mittOverst }) som Materias m1-c3 (där kolmonoxiden också är
//                      kalott); kolet som en ensam kolatom som Materias m1-d1.
//   utrustningen       Materia 6 och 8 (bilder-svg-materia.js): bägaren (bagare9), mätglaset (v2-b2), den tunna
//                      termometern (termometer11, här liggande), flaskan med kork (m7-c1), skålen (skal11, här urglas och
//                      porslinsskål), provröret (provror11), ångan (anga11), lågan (flamma9); vågen som v2-b2/b5,
//                      pipetten som np-vt16-12 i bilder-svg-plugg-np.js, tändstickan som m6-d3, tabletten (låg cylinder) i
//                      v2-a4 för värmeljuset.
// Ritade första gången i boken (av samma primitiver och färger, rapporteras): cykelramen, gasbrännaren med luftintag och
// slang, degeltången, spritbrännaren, stativet, tändsticksasken, skyddsglasögonen, brandfilten, tidtagaruret, dragskåpet,
// provrörsstället och den lilla etiketten med siffran på bägarna i ÖO2-11.
//
// Färger utöver lib-svg-bokstav.js, båda redan i bokens figurer: vedens ljusbruna #b08a5c (bilder-svg-materia.js, VED; här
// tändstickorna och provrörsstället) och jodlösningen #b5762a (bilder-svg-vetenskapligt-arbete.js, JOD). Inget annat.
// Varje del bär data-attribut (data-ruta, data-enhet, data-atom, data-sak …): kontrollen sist räknar ur de skrivna filerna.
'use strict';
const path = require('path');
const { INK, SIGN, KOL, SYRE, KVAVE, VATE, VATSKA, GRA, GUL, r2, txt, linje, cirkel, rekt, pil, skrivare, molekyl, H, atomFarg, rita, valens, DX, DY } = require('./lib-svg-bokstav.js');
const AM = require('./atommodeller.js');
const VED = '#b08a5c', JOD = '#b5762a';   // Materias ved (m6-d3) och Vetenskapligt arbetes jodlösning (v2-b4)
const W = 440, MINTEXT = 14, MAXHOJD = 260;
const S1 = skrivare(path.join(__dirname, '..', 'kapitel', 'plugg', 'organisk-kemi', 'organisk-1', 'bilder'));
const S2 = skrivare(path.join(__dirname, '..', 'kapitel', 'plugg', 'organisk-kemi', 'organisk-2', 'bilder'));
const rad = g => g * Math.PI / 180;
// bokstaven vid ett alternativ: fetstil 18; ramen rx 6 (som bilder-svg-plugg.js)
const bokstav = (x, y, b) => txt(x, y, b, `font-size="18" font-weight="bold" data-bokstav="${b}"`);
const ram = (x, y, w, h, id) => rekt(x, y, w, h, 'none', `rx="6" stroke="${INK}" stroke-width="1.5" data-ram="${id}"`);
const etikett = (x, y, t, extra = '') => txt(x, y, t, `font-size="14" data-etikett="1" ${extra}`);

// =====================================================================================================================
// ---------- strukturformler i bokstavsstil, tätare (ritaTat) ----------
// Som rita() i lib-svg-bokstav.js: C och O fetstil i teckengraden, H i 0,86 av den, syret rött, streck 2,2, dubbel- och
// trippelbindning som parallella streck. Med bokens avstånd (DX 46, DY 34) blir två molekyler i rad för breda för 440
// enheter; här är avstånden kortare och strecken slutar en bit från bokstavens kant (halva bokstavens bredd eller höjd i
// streckets riktning + 2,5 åt sidan och 1,8 uppåt och nedåt), så att de syns också på de korta avstånden. Varje bokstav
// står mitt på sin atom (baslinjen 0,35 av sin egen teckengrad under). T = { dx, dy, fs }.
function ritaTat(m, T, tag = '') {
  const FH = r2(T.fs * 0.86), gap = r2(T.fs * 0.38);
  const halv = t => t === 'H' ? [0.37 * FH, 0.35 * FH] : [(t === 'O' ? 0.4 : 0.37) * T.fs, 0.36 * T.fs];
  const kant = (t, ux, uy) => { const [hw, hh] = halv(t); return Math.abs(ux) * (hw + 2.5) + Math.abs(uy) * (hh + 1.8); };
  let s = '';
  for (const b of m.bind) {
    const A = m.atomer[b.a], B = m.atomer[b.b], dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
    const kA = kant(A.t, ux, uy), kB = kant(B.t, ux, uy);
    for (let j = 0; j < b.n; j++) { const o = (j - (b.n - 1) / 2) * gap;
      s += linje(A.x + ux * kA + nx * o, A.y + uy * kA + ny * o, B.x - ux * kB + nx * o, B.y - uy * kB + ny * o, INK, 2.2, `data-bind="${A.t}-${B.t}" data-n="${b.n}" ${tag}`); }
  }
  for (const a of m.atomer) { if (!a) continue; s += txt(a.x, a.y + (a.t === 'H' ? FH : T.fs) * 0.35, a.t, `font-size="${a.t === 'H' ? FH : T.fs}" fill="${atomFarg(a.t)}" ${a.t !== 'H' ? 'font-weight="bold"' : ''} data-atom="${a.t}" ${tag}`); }
  return s;
}
// molekylerna som data (lib: molekyl, H), byggda kring origo; placera() lägger atomernas mitt på (cx, cy)
function byggare(T) {
  const { dx, dy } = T;
  const kedja = (m, n) => { const c = []; for (let i = 0; i < n; i++) { c.push(m.atom('C', i * dx, 0)); if (i) m.bond(c[i - 1], c[i]); } return c; };
  const upNer = (m, c) => { H(m, c, 0, -dy); H(m, c, 0, dy); };
  return {
    alkan(n) { const m = molekyl(), c = kedja(m, n); H(m, c[0], -dx, 0); c.forEach(x => upNer(m, x)); H(m, c[n - 1], dx, 0); return m; },
    eten() { const m = molekyl(), c = kedja(m, 2); m.bind[0].n = 2; c.forEach(x => upNer(m, x)); return m; },
    etyn() { const m = molekyl(), c = kedja(m, 2); m.bind[0].n = 3; H(m, c[0], -dx, 0); H(m, c[1], dx, 0); return m; },
    etanol() { const m = molekyl(), c = kedja(m, 2); H(m, c[0], -dx, 0); c.forEach(x => upNer(m, x)); const o = m.atom('O', 2 * dx, 0); m.bond(c[1], o); H(m, o, dx, 0); return m; },
    metanol() { const m = molekyl(), c = m.atom('C', 0, 0); H(m, c, -dx, 0); upNer(m, c); const o = m.atom('O', dx, 0); m.bond(c, o); H(m, o, dx, 0); return m; },
    // ättiksyra CH₃–C(=O)–OH: karboxylgruppen utritad (=O uppåt, OH åt höger), som etansyra() i bilder-svg-syror-estrar.js
    attiksyra() { const m = molekyl(), c = kedja(m, 2); H(m, c[0], -dx, 0); upNer(m, c[0]); const od = m.atom('O', dx, -dy); m.bond(c[1], od, 2);
      const o = m.atom('O', 2 * dx, 0); m.bond(c[1], o); H(m, o, dx, 0); return m; },
    // etylacetat CH₃–C(=O)–O–CH₂–CH₃ som ester() i bilder-svg-syror-estrar.js, men esterbindningen ett vanligt streck
    etylacetat() { const m = molekyl(), c = kedja(m, 2); H(m, c[0], -dx, 0); upNer(m, c[0]); const od = m.atom('O', dx, -dy); m.bond(c[1], od, 2);
      const o = m.atom('O', 2 * dx, 0); m.bond(c[1], o); const c3 = m.atom('C', 3 * dx, 0), c4 = m.atom('C', 4 * dx, 0); m.bond(o, c3); m.bond(c3, c4);
      upNer(m, c3); upNer(m, c4); H(m, c4, dx, 0); return m; },
  };
}
const xUtstr = m => { const xs = m.atomer.filter(Boolean).map(a => a.x); return [Math.min(...xs), Math.max(...xs)]; };
function placera(m, cx, cy) { const [a, b] = xUtstr(m), fx = cx - (a + b) / 2; m.atomer.forEach(x => { if (x) { x.x += fx; x.y += cy; } }); return m; }
const BOKSTAVBREDD = 13;   // atomcentrum till bokstavens yttre kant, ungefär (för placeringen)
// två molekyler i en ruta [x1, x2], lika mycket luft till vänster, mellan och till höger
function tvaIRuta(m1, m2, x1, x2, cy) {
  const b1 = xUtstr(m1)[1] - xUtstr(m1)[0] + 2 * BOKSTAVBREDD, b2 = xUtstr(m2)[1] - xUtstr(m2)[0] + 2 * BOKSTAVBREDD, luft = (x2 - x1 - b1 - b2) / 3;
  if (luft < 8) throw new Error(`två molekyler ryms inte i rutan (${r2(luft)})`);
  placera(m1, x1 + luft + b1 / 2, cy); placera(m2, x2 - luft - b2 / 2, cy);
}

// =====================================================================================================================
// ---------- laboratorieutrustningen (formerna ur Materia 6 och 8 och Vetenskapligt arbete, se huvudet) ----------
const KONTUR = `stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"`;
const kub = (p0, p1, p2, p3, n = 16) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t; return [0, 1].map(j => u * u * u * p0[j] + 3 * u * u * t * p1[j] + 3 * u * t * t * p2[j] + t * t * t * p3[j]); });
const vag = pts => `M${pts.map(p => r2(p[0]) + ' ' + r2(p[1])).join('L')}`;
// bägaren (bagare9): raka sidor, rundade hörn i botten; vätskan från nivån ny till botten
function bagare(cx, top, bot, w, ny, fyll = VATSKA, tag = '') {
  const x1 = cx - w / 2, x2 = cx + w / 2;
  let ut = '';
  if (ny != null) ut += `  <path d="M${r2(x1 + 1)} ${r2(ny)}V${r2(bot - 6)}Q${r2(x1 + 1)} ${r2(bot - 1)} ${r2(x1 + 6)} ${r2(bot - 1)}H${r2(x2 - 6)}Q${r2(x2 - 1)} ${r2(bot - 1)} ${r2(x2 - 1)} ${r2(bot - 6)}V${r2(ny)}Z" fill="${fyll}" data-del="vatska"/>\n`;
  return ut + `  <path d="M${r2(x1)} ${r2(top)}V${r2(bot - 6)}Q${r2(x1)} ${r2(bot)} ${r2(x1 + 6)} ${r2(bot)}H${r2(x2 - 6)}Q${r2(x2)} ${r2(bot)} ${r2(x2)} ${r2(bot - 6)}V${r2(top)}" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" data-del="bagare" ${tag}/>\n`;
}
// mätglaset (v2-b2): smalt glas med pip till vänster, grå fot, skalstreck (långa var femte)
function matglas(cx, yb, h) {
  const bot = yb - 6, top = bot - h;
  let ut = `  <path d="M${cx - 18} ${top}H${cx - 14}V${bot}H${cx + 14}V${top}" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" data-del="matglas"/>\n` + rekt(cx - 26, bot, 52, 6, GRA, `rx="2" stroke="${INK}" stroke-width="1.2"`);
  for (let k = 1; bot - 6 - k * 7 > top + 6; k++) ut += linje(cx - 14, bot - 6 - k * 7, cx - 14 + (k % 5 ? 5 : 10), bot - 6 - k * 7, INK, 1, 'data-skala="1"');
  return ut;
}
// den tunna termometern (termometer11: vitt rör, röd kula), liggande med kulan till vänster
const termometerLiggande = (x1, x2, y) => rekt(x1 + 6, y - 3, x2 - x1 - 6, 6, VATE, `rx="3" stroke="${INK}" stroke-width="1.2" data-del="termometer"`) + cirkel(x1 + 5, y, 5, SYRE, INK, 1.2, 'data-del="termometerkula"');
// flaskan med kork (m7-c1): hals, rundad axel, raka sidor; vätskan från ny
function flaska(cx, top, bot, w, ny, fyll, tag = '') {
  const x1 = cx - w / 2, x2 = cx + w / 2, hals = 7, ax = Math.min(20, (bot - top) * 0.4);
  let ut = '';
  if (ny != null) ut += `  <path d="M${r2(x1 + 1)} ${r2(ny)}V${r2(bot - 6)}Q${r2(x1 + 1)} ${r2(bot - 1)} ${r2(x1 + 6)} ${r2(bot - 1)}H${r2(x2 - 6)}Q${r2(x2 - 1)} ${r2(bot - 1)} ${r2(x2 - 1)} ${r2(bot - 6)}V${r2(ny)}Z" fill="${fyll}" data-del="vatska"/>\n`;
  ut += `  <path d="M${r2(cx - hals)} ${r2(top)}V${r2(top + 6)}C${r2(cx - hals)} ${r2(top + ax * 0.6)} ${r2(x1)} ${r2(top + ax * 0.55)} ${r2(x1)} ${r2(top + ax)}V${r2(bot - 6)}Q${r2(x1)} ${r2(bot)} ${r2(x1 + 6)} ${r2(bot)}H${r2(x2 - 6)}Q${r2(x2)} ${r2(bot)} ${r2(x2)} ${r2(bot - 6)}V${r2(top + ax)}C${r2(x2)} ${r2(top + ax * 0.55)} ${r2(cx + hals)} ${r2(top + ax * 0.6)} ${r2(cx + hals)} ${r2(top + 6)}V${r2(top)}" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" data-del="flaska" ${tag}/>\n`;
  return ut + rekt(cx - hals - 3, top - 8, 2 * hals + 6, 10, GRA, `rx="2" stroke="${INK}" stroke-width="1.3" data-del="kork"`);
}
// skålen (skal11): flat skål med kanten vid y och djupet h; urglaset och porslinsskålen
const skalInre = (cx, y, w, h) => kub([cx - w / 2, y], [cx - w / 2 + 4, y + h * 1.25], [cx + w / 2 - 4, y + h * 1.25], [cx + w / 2, y], 24);
const skal = (cx, y, w, h, fyll = 'none', tag = '') => `  <path d="${vag(skalInre(cx, y, w, h))}${fyll === 'none' ? '' : 'Z'}" fill="${fyll}" ${KONTUR} data-utrustning="skal" ${tag}/>\n` + linje(cx - w / 2 - 4, y, cx - w / 2 + 2, y, INK, 1.8) + linje(cx + w / 2 - 2, y, cx + w / 2 + 4, y, INK, 1.8);
// provröret (provror11): rakt rör med rund botten och kant
const provror = (cx, top, bot, r, tag = '') => `  <path d="M${r2(cx - r)} ${r2(top)}V${r2(bot - r)}A${r} ${r} 0 0 0 ${r2(cx + r)} ${r2(bot - r)}V${r2(top)}" fill="none" ${KONTUR} data-utrustning="provror" ${tag}/>\n` +
  `  <path d="M${r2(cx - r - 3)} ${r2(top - 2)}H${r2(cx - r + 3)}M${r2(cx + r - 3)} ${r2(top - 2)}H${r2(cx + r + 3)}" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>\n`;
// ånga (anga11): en vågig linje
const anga = (x, y1, y2) => { let d = ''; for (let i = 0; i <= 24; i++) { const y = y1 + (y2 - y1) * i / 24; d += `${i ? 'L' : 'M'}${r2(x + 3 * Math.sin(i / 24 * 2 * Math.PI * 1.5))} ${r2(y)}`; }
  return `  <path d="${d}" fill="none" stroke="${INK}" stroke-width="1.3" stroke-linecap="round" data-anga="1"/>\n`; };
// pipetten (np-vt16-12): vitt rör med spets, och en grå gummiblåsa överst; (cx, yb) spetsens nedre ände
const pipett = (cx, yb, L) => rekt(cx - 2.5, yb - L, 5, L - 6, VATE, `stroke="${INK}" stroke-width="1.1" data-del="pipett"`) +
  `  <path d="M${r2(cx - 2.5)} ${r2(yb - 6)}L${r2(cx)} ${r2(yb)}L${r2(cx + 2.5)} ${r2(yb - 6)}" fill="none" stroke="${INK}" stroke-width="1.1" stroke-linejoin="round" data-del="pipettspets"/>\n` +
  rekt(cx - 4.5, yb - L - 12, 9, 13, GRA, `rx="4" stroke="${INK}" stroke-width="1.1" data-del="blasa"`);

// ---------- föremålen i raderna: (cx, yb) mitten och underkanten (bordet) ----------
const SAK = {
  // spritbrännaren: en låg glasbehållare med etanol (flaskans form), metallhuv och veke
  spritbrannare: { b: 44, h: 54, rita: (cx, yb) => flaska(cx, yb - 40, yb, 44, yb - 20, VATSKA).replace('data-del="kork"', 'data-del="huv"') + linje(cx, yb - 48, cx, yb - 54, KOL, 2.4, 'data-del="veke"') },
  // värmeljuset: tablettens låga cylinder (v2-a4), koppen grå, stearinet ljust ovanpå, veken mörk
  varmeljus: { b: 40, h: 26, rita: (cx, yb) => { const rx = 20, ry = 6, h = 10, y = yb - h - ry;
    return `  <path d="M${r2(cx - rx)} ${r2(y)}V${r2(y + h)}A${rx} ${ry} 0 0 0 ${r2(cx + rx)} ${r2(y + h)}V${r2(y)}" fill="${GRA}" stroke="${INK}" stroke-width="1.2" data-del="kopp"/>\n` +
      `  <ellipse cx="${r2(cx)}" cy="${r2(y)}" rx="${rx}" ry="${ry}" fill="${VATE}" stroke="${INK}" stroke-width="1.2" data-del="stearin"/>\n` + linje(cx, y - 1, cx, y - 8, KOL, 2, 'data-del="veke"'); } },
  // vågen (v2-b2/b5): grå med display
  vag: { b: 92, h: 26, rita: (cx, yb) => rekt(cx - 46, yb - 26, 92, 26, GRA, `rx="4" stroke="${INK}" stroke-width="1.4" data-del="vag"`) +
    rekt(cx - 34, yb - 21, 68, 17, VATE, `rx="2" stroke="${INK}" stroke-width="1" data-del="display"`) + txt(cx, yb - 7.5, '0,0 g', 'font-size="14" data-visning="0,0 g"') },
  matglas: { b: 52, h: 70, rita: (cx, yb) => matglas(cx, yb, 64) },
  matglasLitet: { b: 52, h: 58, rita: (cx, yb) => matglas(cx, yb, 52) },
  bagare: { b: 52, h: 52, rita: (cx, yb) => bagare(cx, yb - 52, yb, 52, null) },
  termometer: { b: 86, h: 10, rita: (cx, yb) => termometerLiggande(cx - 43, cx + 43, yb - 5) },
  // stativet: fotplatta, stång, muff med arm och en stativring
  stativ: { b: 62, h: 88, rita: (cx, yb) => rekt(cx - 30, yb - 7, 60, 7, GRA, `rx="2" stroke="${INK}" stroke-width="1.2" data-del="fot"`) +
    rekt(cx - 20, yb - 88, 5, 81, GRA, `stroke="${INK}" stroke-width="1" data-del="stang"`) + rekt(cx - 22, yb - 66, 9, 10, GRA, `stroke="${INK}" stroke-width="1.1" data-del="muff"`) +
    rekt(cx - 13, yb - 63, 20, 4, GRA, `stroke="${INK}" stroke-width="1" data-del="arm"`) + `  <ellipse cx="${r2(cx + 18)}" cy="${r2(yb - 61)}" rx="12" ry="3.5" fill="none" stroke="${INK}" stroke-width="2" data-del="ring"/>\n` },
  // tändstickorna: asken (ljus, grå plån) och två stickor av ved med röda huvuden (tändstickan som m6-d3)
  tandstickor: { b: 48, h: 30, rita: (cx, yb) => rekt(cx - 24, yb - 14, 48, 14, VATE, `rx="1.5" stroke="${INK}" stroke-width="1.4" data-del="ask"`) + rekt(cx - 24, yb - 5, 48, 5, GRA, `stroke="${INK}" stroke-width="1" data-del="plan"`) +
    linje(cx - 20, yb - 19, cx + 14, yb - 22, VED, 3, 'data-del="tandsticka"') + cirkel(cx + 16, yb - 22.2, 2.8, SYRE, INK, 0.8) +
    linje(cx - 14, yb - 26, cx + 19, yb - 27, VED, 3, 'data-del="tandsticka"') + cirkel(cx + 21, yb - 27.1, 2.8, SYRE, INK, 0.8) },
  // skyddsglasögonen framifrån: två glas med bygel emellan och skalmarna åt sidorna
  glasogon: { b: 74, h: 22, rita: (cx, yb) => rekt(cx - 31, yb - 22, 26, 18, VATE, `rx="7" stroke="${INK}" stroke-width="1.8" data-del="glas"`) + rekt(cx + 5, yb - 22, 26, 18, VATE, `rx="7" stroke="${INK}" stroke-width="1.8" data-del="glas"`) +
    `  <path d="M${cx - 5} ${yb - 15}Q${cx} ${yb - 20} ${cx + 5} ${yb - 15}" fill="none" stroke="${INK}" stroke-width="1.8" data-del="bygel"/>\n` + linje(cx - 31, yb - 17, cx - 37, yb - 13, INK, 1.8) + linje(cx + 31, yb - 17, cx + 37, yb - 13, INK, 1.8) },
  // brandfilten: det röda fodralet med två mörka dragband
  brandfilt: { b: 40, h: 52, rita: (cx, yb) => rekt(cx - 20, yb - 52, 40, 44, SYRE, `rx="4" stroke="${INK}" stroke-width="1.5" data-del="fodral"`) +
    rekt(cx - 12, yb - 10, 6, 10, KOL, `rx="1" data-del="dragband"`) + rekt(cx + 6, yb - 10, 6, 10, KOL, `rx="1" data-del="dragband"`) },
  flaskaEtanol: { b: 34, h: 54, rita: (cx, yb) => flaska(cx, yb - 46, yb, 34, yb - 26, VATSKA, 'data-innehall="etanol"') },
  flaskaPentan: { b: 34, h: 54, rita: (cx, yb) => flaska(cx, yb - 46, yb, 34, yb - 26, VATSKA, 'data-innehall="pentan"') },
  urglas: { b: 92, h: 10, rita: (cx, yb) => skal(cx - 24, yb - 9, 38, 7) + skal(cx + 24, yb - 9, 38, 7) },
  pipetter: { b: 24, h: 58, rita: (cx, yb) => pipett(cx - 7, yb, 46) + pipett(cx + 7, yb, 46) },
  // tidtagaruret: urtavla med fyra streck, två visare, krona och knapp överst
  tidtagarur: { b: 44, h: 50, rita: (cx, yb) => { const r = 20, cy = yb - r - 1;
    let ut = rekt(cx - 4, cy - r - 8, 8, 8, GRA, `rx="1.5" stroke="${INK}" stroke-width="1.1" data-del="krona"`) + cirkel(cx, cy, r, VATE, INK, 1.8, 'data-del="urtavla"');
    for (const g of [0, 90, 180, 270]) ut += linje(cx + (r - 5) * Math.cos(rad(g)), cy + (r - 5) * Math.sin(rad(g)), cx + (r - 1.5) * Math.cos(rad(g)), cy + (r - 1.5) * Math.sin(rad(g)), INK, 1.4);
    return ut + linje(cx, cy, cx, cy - 13, INK, 1.8, 'data-del="visare"') + linje(cx, cy, cx + 9, cy + 5, INK, 1.8, 'data-del="visare"') + cirkel(cx, cy, 1.8, INK, INK, 0.5); } },
  // dragskåpet: skåpet med frånluftskanalen överst, det skjutbara glaset (handtaget) och skåpsluckorna under bänken
  dragskap: { b: 60, h: 66, rita: (cx, yb) => { const w = 60, h = 58, x = cx - w / 2, y = yb - h;
    return rekt(cx - 7, y - 8, 14, 8, GRA, `stroke="${INK}" stroke-width="1.2" data-del="kanal"`) + rekt(x, y, w, h, VATE, `stroke="${INK}" stroke-width="1.8" data-del="skap"`) +
      rekt(x + 5, y + 5, w - 10, 26, 'none', `stroke="${INK}" stroke-width="1.2" data-del="fonster"`) + linje(x + 5, y + 20, x + w - 5, y + 20, INK, 2.4, 'data-del="skjutglas"') +
      linje(x, y + 35, x + w, y + 35, INK, 1.4, 'data-del="bank"') + rekt(x + 5, y + 39, w / 2 - 7, 15, 'none', `stroke="${INK}" stroke-width="1"`) + rekt(cx + 2, y + 39, w / 2 - 7, 15, 'none', `stroke="${INK}" stroke-width="1"`); } },
  // vattenbadet: en bred bägare med hett vatten och ånga
  vattenbad: { b: 70, h: 78, rita: (cx, yb) => bagare(cx, yb - 56, yb, 70, yb - 40) + anga(cx - 16, yb - 44, yb - 76) + anga(cx, yb - 44, yb - 78) + anga(cx + 16, yb - 44, yb - 76) },
  jodlosning: { b: 32, h: 60, rita: (cx, yb) => flaska(cx, yb - 52, yb, 32, yb - 30, JOD, 'data-innehall="jodlosning"') },
  // provrörsstället av ved med fyra provrör
  provrorsstall: { b: 88, h: 66, rita: (cx, yb) => { let ut = '';
    for (const dx of [-30, -10, 10, 30]) ut += provror(cx + dx, yb - 58, yb - 7, 6);
    return ut + rekt(cx - 44, yb - 40, 5, 40, VED, `stroke="${INK}" stroke-width="1.1" data-del="ben"`) + rekt(cx + 39, yb - 40, 5, 40, VED, `stroke="${INK}" stroke-width="1.1" data-del="ben"`) +
      rekt(cx - 44, yb - 40, 88, 6, VED, `stroke="${INK}" stroke-width="1.2" data-del="hyllplan"`) + rekt(cx - 44, yb - 7, 88, 7, VED, `stroke="${INK}" stroke-width="1.2" data-del="bottenplatta"`); } },
};
// en rad föremål med namnet under: lika mycket luft mellan platserna (platsen = föremålets eller namnets bredd, den största)
const textBredd = (t, fs = 14) => t.length * fs * 0.5;
function rad_(lista, yb, x1 = 8, x2 = W - 8) {
  const plats = lista.map(([id, namn]) => Math.max(SAK[id].b, ...namn.map(t => textBredd(t))));
  const luft = (x2 - x1 - plats.reduce((a, b) => a + b, 0)) / Math.max(1, lista.length - 1);
  if (luft < 6) throw new Error(`raden ryms inte (${r2(luft)}): ${lista.map(l => l[0]).join(', ')}`);
  let x = x1, ut = '';
  lista.forEach(([id, namn, extra], i) => { const cx = x + plats[i] / 2;
    ut += `  <g data-sak="${id}">\n` + SAK[id].rita(cx, yb) + '  </g>\n' + namn.map((t, k) => etikett(cx, yb + 18 + k * 16, t, `data-for="${id}"`)).join('') + (extra ? extra(cx, yb) : '');
    x += plats[i] + luft; });
  return ut;
}

// =====================================================================================================================
// ---------- ÖO1-4. Cykelramen och nanoröret (struktur) ----------
// Till vänster cykeln: ramen i kolets färg (kolfiber), hjulen med däck och fälg. En utsnittsring på styrröret och en linje
// till en stor cirkel (förstoringen) med nanoröret som k1-a7: ett nät av sexhörningar rullat till ett rör,
// bara framsidan, öppet i högra änden. Inga etiketter (markören nämner inga).
function honeycomb(a, kolumner, rader) {   // som bilder-svg-kolatomen.js: hörn och kanter utan dubbletter
  const horn = [], index = new Map(), kanter = new Set();
  const id = (x, y) => { const k = r2(x) + ',' + r2(y); if (!index.has(k)) { index.set(k, horn.length); horn.push([x, y]); } return index.get(k); };
  for (let i = 0; i < kolumner; i++) for (let j = 0; j < rader; j++) {
    const cx = i * 1.5 * a, cy = j * Math.sqrt(3) * a + (i % 2 ? Math.sqrt(3) * a / 2 : 0);
    const P = [0, 1, 2, 3, 4, 5].map(k => id(cx + a * Math.cos(k * Math.PI / 3), cy + a * Math.sin(k * Math.PI / 3)));
    for (let k = 0; k < 6; k++) { const p = P[k], q = P[(k + 1) % 6]; kanter.add(p < q ? p + '-' + q : q + '-' + p); }
  }
  return { horn, kanter: [...kanter].map(s => s.split('-').map(Number)) };
}
const O1_4 = { BAK: [60, 168], FRAM: [190, 168], R: 44, BB: [118, 172], SADEL: [106, 104], STYRE: [170, 106], STYRE2: [175, 124], UTSNITT: [172.5, 115], r1: 9, C2: [338, 116], R2: 94 };
{
  const o = O1_4, HH = 220, ram_ = (p, q, b = 4.5, tag = '') => linje(p[0], p[1], q[0], q[1], KOL, b, `data-del="ram" ${tag}`);
  let ut = '  <g data-cykel="1">\n';
  for (const [id, c] of [['bak', o.BAK], ['fram', o.FRAM]]) ut += cirkel(c[0], c[1], o.R, 'none', KOL, 3.5, `data-hjul="${id}"`) + cirkel(c[0], c[1], o.R - 5, 'none', INK, 1, 'data-del="falg"') + cirkel(c[0], c[1], 3, INK, INK, 0.5, 'data-del="nav"');
  ut += ram_(o.BAK, o.BB, 3.5) + ram_(o.BAK, o.SADEL, 3.5) + ram_(o.BB, o.SADEL) + ram_(o.SADEL, o.STYRE, 4.5, 'data-ror="over"') + ram_(o.BB, o.STYRE2) + ram_(o.STYRE2, o.STYRE, 5) + ram_(o.STYRE2, o.FRAM, 3.5);
  ut += linje(o.SADEL[0], o.SADEL[1], o.SADEL[0] - 3, o.SADEL[1] - 12, GRA, 3, 'data-del="sadelstolpe"') + rekt(o.SADEL[0] - 17, o.SADEL[1] - 18, 30, 6, KOL, 'rx="3" data-del="sadel"');
  ut += linje(o.STYRE[0], o.STYRE[1], o.STYRE[0] - 3, o.STYRE[1] - 10, GRA, 3, 'data-del="styrstam"') + linje(o.STYRE[0] - 14, o.STYRE[1] - 11, o.STYRE[0] + 10, o.STYRE[1] - 13, KOL, 3.5, 'data-del="styre"');
  ut += cirkel(o.BB[0], o.BB[1], 8, 'none', INK, 1.6, 'data-del="drev"') + linje(o.BB[0], o.BB[1], o.BB[0] + 9, o.BB[1] + 13, INK, 2.4, 'data-del="vev"') + rekt(o.BB[0] + 3, o.BB[1] + 12, 13, 4, GRA, `stroke="${INK}" stroke-width="0.8" data-del="pedal"`);
  ut += '  </g>\n';
  // förstoringen: en utsnittsring på styrröret och en tunn linje till den stora cirkeln (som utsnitt10 i Materias m7-c2/c3;
  // de två tangenterna i v2-b2 skulle gå tvärs över framhjulet)
  const c1 = o.UTSNITT, r1 = o.r1, c2 = o.C2, R = o.R2, d = Math.hypot(c2[0] - c1[0], c2[1] - c1[1]), ux = (c2[0] - c1[0]) / d, uy = (c2[1] - c1[1]) / d;
  ut += cirkel(c1[0], c1[1], r1, 'none', INK, 1.4, 'data-del="utsnitt"') + linje(c1[0] + ux * r1, c1[1] + uy * r1, c2[0] - ux * R, c2[1] - uy * R, INK, 1.1, 'data-del="forstoringslinje"');
  // nanoröret (k1-a7): a 10, sex sexhörningar runt om, nio kolumner
  { const a = 10, n = 6, kol = 9, hc = honeycomb(a, kol, n), omkrets = n * Math.sqrt(3) * a, Rr = omkrets / (2 * Math.PI) * 1.9;
    const cx = c2[0], cy = c2[1], x0 = cx - (kol * 1.5 * a) / 2 + a * 0.25;
    const P = hc.horn.map(([x, y]) => { const th = (y / omkrets) * 2 * Math.PI; return [x0 + x, cy - Rr * Math.sin(th), Math.cos(th)]; });
    ut += '  <g data-nanoror="1">\n';
    hc.kanter.forEach(([i, j]) => { if (P[i][2] > -0.02 && P[j][2] > -0.02) ut += linje(P[i][0], P[i][1], P[j][0], P[j][1], INK, 1.6, 'data-kant="1"'); });
    ut += `  <ellipse cx="${r2(x0 + kol * 1.5 * a - a * 0.5)}" cy="${cy}" rx="${r2(Rr * 0.28)}" ry="${r2(Rr)}" fill="none" stroke="${INK}" stroke-width="1.8" data-del="oppning"/>\n`;
    ut += `  <ellipse cx="${r2(x0 - a * 0.5)}" cy="${cy}" rx="${r2(Rr * 0.28)}" ry="${r2(Rr)}" fill="none" stroke="${INK}" stroke-width="1.2" stroke-dasharray="3 3" data-del="bakkant"/>\n  </g>\n`;
    O1_4.ror = { x1: x0 - a * 0.5 - Rr * 0.28, x2: x0 + kol * 1.5 * a - a * 0.5 + Rr * 0.28, y1: cy - Rr, y2: cy + Rr }; }
  ut += cirkel(c2[0], c2[1], R, 'none', INK, 1.6, 'data-del="forstoring"');
  S1.skriv('oo1-4.svg', W, HH, 'En cykel med ram av kolfiber, och en förstoring av en bit av ramen som visar ett nanorör: ett rör av sexhörningar av kolatomer', ut);
}

// ---------- ÖO1-6. Gasolens molekyler (flerval med strukturformler) ----------
// Fyra rutor under varandra (som Ö1-1 och Ö1-9), två strukturformler i varje. ritaTat med dx 34, dy 23 och teckengrad
// 17, så att fyra rutor ryms i 260. Etanol och metanol med OH åt höger (som etanol() i syror och estrar), så att alla
// formler är lika höga. Inga namn och inga formler, bara bokstäverna.
const O1_6 = { T: { dx: 34, dy: 23, fs: 17 }, BX: 40, BW: 392, BH: 62, Y: i => 1.5 + i * 64.5, RUTOR: [
  { id: 'A', m: ['alkan:3', 'alkan:4'], C: [3, 4], H: [8, 10] }, { id: 'B', m: ['alkan:1', 'alkan:2'], C: [1, 2], H: [4, 6] },
  { id: 'C', m: ['eten', 'etyn'], C: [2, 2], H: [4, 2] }, { id: 'D', m: ['etanol', 'metanol'], C: [2, 1], H: [6, 4] }] };
const bygg = (B, s) => { const [f, n] = s.split(':'); return n ? B[f](+n) : B[f](); };
{
  const o = O1_6, B = byggare(o.T), HH = 260;
  let ut = '';
  O1_6.mol = {};
  o.RUTOR.forEach((r, i) => {
    const y0 = o.Y(i), m = r.m.map(s => bygg(B, s));
    tvaIRuta(m[0], m[1], o.BX, o.BX + o.BW, y0 + o.BH / 2);
    ut += ram(o.BX, y0, o.BW, o.BH, r.id) + bokstav(20, y0 + o.BH / 2 + 6.5, r.id);
    m.forEach((x, k) => { ut += `  <g data-ruta="${r.id}" data-enhet="${r.id}-${k + 1}">\n` + ritaTat(x, o.T) + '  </g>\n'; });
    O1_6.mol[r.id] = m;
  });
  S1.skriv('oo1-6.svg', W, HH, 'Fyra rutor A–D med två strukturformler i varje, ritade med bokstäverna C, H och O och streck för bindningarna', ut);
}

// ---------- ÖO1-8. Från eten till polyeten (struktur, förlopp) ----------
// Överst fyra etenmolekyler i en rad (dubbelbindningen som två streck, som k2-c2), en pil nedåt, under den en bit av en
// kedja med åtta kolatomer, bara enkelbindningar, två väteatomer på varje kolatom och en ledig bindning med ”…” i
// varje ände (som k2-d2). Inga gröna streck (det vore en del av svaret) och inga etiketter. Raden överst i stället för
// en stapel till vänster: Joachim 2026-12-25 (fråga 6 (a)), staplade blev väteraderna 14 enheter isär, som en stege.
const O1_8 = { T: { dx: 30, dy: 24, fs: 17 }, EX: i => 70 + i * 100, EY: 33, KX: 63, KY: 150, N: 8 };
{
  const o = O1_8, B = byggare(o.T), HH = 190, ky = o.KY, dx = o.T.dx;
  let ut = '';
  for (let i = 0; i < 4; i++) { const m = placera(B.eten(), o.EX(i), o.EY); ut += `  <g data-sida="eten" data-enhet="eten-${i + 1}">\n` + ritaTat(m, o.T) + '  </g>\n'; }
  ut += pil(220, 72, 220, 110, INK, 2.5, 'data-del="pil"');
  // kedjan: åtta kolatomer, väte upp och ner, enkelbindningar; de lediga bindningarna i ändarna
  const k = molekyl(), cs = [];
  for (let i = 0; i < o.N; i++) { cs.push(k.atom('C', o.KX + 22 + dx + i * dx, ky)); if (i) k.bond(cs[i - 1], cs[i]); H(k, cs[i], 0, -o.T.dy); H(k, cs[i], 0, o.T.dy); }
  O1_8.kedja = k;
  const x0 = k.atomer[cs[0]].x, x7 = k.atomer[cs[o.N - 1]].x, in_ = 0.37 * o.T.fs + 2.5;
  ut += '  <g data-sida="polyeten">\n' + ritaTat(k, o.T);
  ut += linje(x0 - in_, ky, x0 - dx + 4, ky, INK, 2.2, 'data-bind="ledig"') + txt(x0 - dx + 2, ky + 7, '…', 'font-size="22" text-anchor="end" data-del="fortsatter"');
  ut += linje(x7 + in_, ky, x7 + dx - 4, ky, INK, 2.2, 'data-bind="ledig"') + txt(x7 + dx - 2, ky + 7, '…', 'font-size="22" text-anchor="start" data-del="fortsatter"') + '  </g>\n';
  S1.skriv('oo1-8.svg', W, HH, 'Överst fyra etenmolekyler i en rad, med en dubbelbindning mellan kolatomerna. En pil nedåt. Under den en bit av en lång kedja av kolatomer med bara enkelbindningar och två väteatomer på varje kolatom', ut);
}

// ---------- ÖO1-10. Stearinljuset (flerval med molekylmodeller) ----------
// Fyra rutor under varandra (som Ö1-1), fyra partiklar i varje: kalottmodellerna i atommodeller.js (som Materias m1-c3,
// där kolmonoxiden också ritas som kalott; i en pinn-kul-modell måste kolmonoxidens bindning anges, se atommodeller.js).
// Kolet som ensamma kolatomer (som m1-d1). Kol svart, syre rött, väte ljust. Inga namn, formler eller färgförklaring.
const O1_10 = { BX: 44, BW: 388, BH: 50, Y: i => 4 + i * 60, SK: 12, RUTOR: [
  { id: 'A', g: [['CO2', 0], ['H2O', 20], ['CO2', -25], ['H2O', 170]] },
  { id: 'B', g: [['O2', 30], ['CO2', 15], ['O2', -40], ['CO2', -10]] },
  { id: 'C', g: [['H2O', -15], ['H2', 30], ['H2O', 160], ['H2', -50]] },
  { id: 'D', g: [['CO', 25], ['C', 0], ['CO', -30], ['C', 0]] }] };
{
  const o = O1_10, HH = 242, JX = [-6, 8, -4, 6], JY = [-3, 4, 2, -4];
  let ut = '';
  o.RUTOR.forEach((r, i) => {
    const y0 = o.Y(i);
    ut += ram(o.BX, y0, o.BW, o.BH, r.id) + bokstav(22, y0 + o.BH / 2 + 6.5, r.id);
    r.g.forEach(([f, v], k) => {
      const mx = o.BX + o.BW * (k + 0.5) / r.g.length + JX[k], tag = `data-ruta="${r.id}" data-enhet="${r.id}-${k + 1}"`;
      if (f === 'C') { const rr = AM.ATOMRADIE.C * o.SK; ut += `  <g data-molekyl="C" ${tag}>\n` + AM.atomKula(mx, y0 + o.BH / 2 + JY[k], 'C', rr) + '  </g>\n'; return; }
      const at = AM.molekylAtomer(f, 0, 0, { skala: o.SK, vrid: v, kalott: true }), y1 = Math.min(...at.map(a => a.y - a.r)), y2 = Math.max(...at.map(a => a.y + a.r)), x1 = Math.min(...at.map(a => a.x - a.r)), x2 = Math.max(...at.map(a => a.x + a.r));
      const fri = (o.BH - 8 - (y2 - y1)) / 2; if (fri < 0) throw new Error(`oo1-10 ${r.id}: ${f} ryms inte i rutans höjd`);
      const my = y0 + o.BH / 2 + Math.max(-fri, Math.min(fri, JY[k]));
      ut += AM.molekyl(mx - (x1 + x2) / 2, my - (y1 + y2) / 2, f, { skala: o.SK, vrid: v, kalott: true, mittOverst: true, extra: tag });
    });
  });
  S1.skriv('oo1-10.svg', W, HH, 'Fyra rutor A–D med molekylmodeller av två olika ämnen i varje ruta: svarta kulor är kolatomer, röda syreatomer och ljusa väteatomer', ut);
}

// ---------- ÖO1-11. Gul eller blå låga (struktur, jämförelse) ----------
// Två likadana gasbrännare: fot, rör, luftintagets ring och en kort slang. Vänster: luftintaget öppet (ett mörkt hål i
// ringen), blå låga (vätskans ljusblå, som k3-h3). Höger: luftintaget stängt (inget hål), gul låga (markeringsgult, som
// k3-h3) och en porslinsskål (skålens form, skal11) i lågan, hållen med en degeltång, med sot på undersidan.
const O1_11 = { X: [110, 318], YB: 236, ROR: 96 };
const laga = (cx, yb, s, farg, tag) => { const p = (dx, dy) => `${r2(cx + dx * s)} ${r2(yb + dy * s)}`;
  return `  <path d="M${p(0, 0)}C${p(-44, -40)} ${p(-40, -90)} ${p(-6, -140)}C${p(4, -110)} ${p(22, -100)} ${p(14, -80)}C${p(40, -60)} ${p(40, -20)} ${p(0, 0)}Z" fill="${farg}" stroke="${INK}" stroke-width="2" data-laga="${tag}"/>\n`; };
function brannare(cx, yb, oppen) {
  const top = yb - O1_11.ROR;
  let ut = `  <path d="M${cx + 6} ${yb - 14}H${cx + 30}Q${cx + 44} ${yb - 14} ${cx + 50} ${yb - 4}" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>\n  <path d="M${cx + 6} ${yb - 14}H${cx + 30}Q${cx + 44} ${yb - 14} ${cx + 50} ${yb - 4}" fill="none" stroke="${GRA}" stroke-width="4" stroke-linecap="round" data-del="slang"/>\n`;
  ut += rekt(cx - 6, top, 12, O1_11.ROR - 6, GRA, `stroke="${INK}" stroke-width="1.3" data-del="ror"`) + rekt(cx - 30, yb - 8, 60, 8, GRA, `rx="3" stroke="${INK}" stroke-width="1.3" data-del="fot"`);
  ut += rekt(cx - 9, yb - 38, 18, 16, GRA, `stroke="${INK}" stroke-width="1.3" data-del="luftintag" data-luftintag="${oppen ? 'oppet' : 'stangt'}"`);
  if (oppen) ut += rekt(cx - 4, yb - 34, 8, 8, KOL, 'data-del="hal"');
  return ut;
}
{
  const o = O1_11, HH = 244, yb = o.YB, top = yb - o.ROR;
  let ut = '';
  // vänster: öppet luftintag, blå låga
  ut += `  <g data-brannare="vanster">\n` + laga(o.X[0], top, 0.45, VATSKA, 'bla') + brannare(o.X[0], yb, true) + '  </g>\n';
  ut += txt(o.X[0] - 20, yb - 52, 'luftintaget', 'font-size="14" text-anchor="end" data-etikett="1"') + txt(o.X[0] - 20, yb - 36, 'öppet', 'font-size="14" text-anchor="end" data-etikett="1"') + linje(o.X[0] - 18, yb - 40, o.X[0] - 11, yb - 32, INK, 0.9, 'data-ledare="1"');
  // höger: stängt luftintag, gul låga, porslinsskålen i lågan med sot under, degeltången
  { const cx = o.X[1], sy = top - 82, sw = 64, sd = 11, inre = skalInre(cx, sy, sw, sd), botten = inre.slice(6, 19);
    ut += `  <g data-brannare="hoger">\n` + laga(cx, top, 0.56, GUL, 'gul') + brannare(cx, yb, false);
    ut += `  <path d="${vag(inre)}Z" fill="${VATE}" ${KONTUR} data-del="porslinsskal"/>\n` + linje(cx - sw / 2 - 4, sy, cx - sw / 2 + 2, sy, INK, 1.8) + linje(cx + sw / 2 - 2, sy, cx + sw / 2 + 4, sy, INK, 1.8);
    ut += `  <path d="${vag(botten)}" fill="none" stroke="${KOL}" stroke-width="4.5" stroke-linecap="round" data-sot="1"/>\n`;
    ut += linje(cx + sw / 2 + 2, sy - 2, cx + 106, sy - 40, GRA, 3, 'data-del="degeltang"') + linje(cx + sw / 2 - 2, sy + 4, cx + 106, sy - 33, GRA, 3, 'data-del="degeltang"') + '  </g>\n';
    const bs = botten[3];
    ut += txt(cx - 52, sy + 14, 'sot', 'font-size="14" text-anchor="end" data-etikett="1"') + linje(cx - 49, sy + 10, bs[0] - 3, bs[1] + 2, INK, 0.9, 'data-ledare="1"');
    O1_11.skal = { sy, botten: r2(Math.max(...inre.map(p => p[1]))), topp: r2(top - 140 * 0.56) }; }
  ut += txt(o.X[1] + 20, yb - 52, 'luftintaget', 'font-size="14" text-anchor="start" data-etikett="1"') + txt(o.X[1] + 20, yb - 36, 'stängt', 'font-size="14" text-anchor="start" data-etikett="1"') + linje(o.X[1] + 18, yb - 40, o.X[1] + 11, yb - 32, INK, 0.9, 'data-ledare="1"');
  S1.skriv('oo1-11.svg', W, HH, 'Två gasbrännare. Den vänstra har öppet luftintag och en blå låga. Den högra har stängt luftintag och en gul låga, och en porslinsskål som hålls i lågan har fått sot på undersidan', ut);
}

// ---------- ÖO1-13. Materialet uppradat (struktur) ----------
// Föremålen i uppgiftens ordning i två rader, namnet under varje. Inget är uppställt eller tänt.
{
  const HH = 256;
  let ut = rad_([['spritbrannare', ['spritbrännare']], ['varmeljus', ['värmeljus']], ['vag', ['våg']], ['matglas', ['mätglas']], ['bagare', ['bägare']]], 100);
  ut += rad_([['termometer', ['termometer']], ['stativ', ['stativ']], ['tandstickor', ['tändstickor']], ['glasogon', ['skyddsglasögon']], ['brandfilt', ['brandfilt']]], 232);
  S1.skriv('oo1-13.svg', W, HH, 'Materialet uppradat: spritbrännare med etanol, värmeljus av stearin, våg, mätglas, bägare, termometer, stativ, tändstickor, skyddsglasögon och brandfilt', ut);
}

// ---------- ÖO2-2. Etanol och pentan, och materialet (struktur) ----------
// Överst strukturformlerna bredvid varandra (ritaTat, dx 34, dy 24) med namnen under. Under dem materialet i två rader:
// flaskorna med etanol och pentan (båda färglösa, vätskans ljusblå), två urglas, pipetter, mätglas, tidtagarur och dragskåp.
const O2_2 = { T: { dx: 34, dy: 24, fs: 17 }, Y: 34 };
{
  const o = O2_2, B = byggare(o.T), HH = 260, e = B.etanol(), p = B.alkan(5);
  tvaIRuta(e, p, 0, W, o.Y);
  O2_2.mol = { etanol: e, pentan: p };
  let ut = `  <g data-molekyl="etanol">\n` + ritaTat(e, o.T) + '  </g>\n' + `  <g data-molekyl="pentan">\n` + ritaTat(p, o.T) + '  </g>\n';
  const mitt = m => (xUtstr(m)[0] + xUtstr(m)[1]) / 2;
  ut += txt(mitt(e), o.Y + 52, 'etanol', 'font-size="15" font-weight="bold" data-namn="etanol"') + txt(mitt(p), o.Y + 52, 'pentan', 'font-size="15" font-weight="bold" data-namn="pentan"');
  ut += rad_([['flaskaEtanol', ['etanol']], ['flaskaPentan', ['pentan']], ['urglas', ['två urglas']], ['pipetter', ['pipetter']]], 146, 40, W - 40);
  ut += rad_([['matglasLitet', ['mätglas']], ['tidtagarur', ['tidtagarur']], ['dragskap', ['dragskåp']]], 236, 70, W - 70);
  S2.skriv('oo2-2.svg', W, HH, 'Strukturformlerna för etanol och pentan bredvid varandra, och materialet uppradat: flaskor med etanol och pentan, två urglas, pipetter, mätglas, tidtagarur och dragskåp', ut);
}

// ---------- ÖO2-4. Vilken är en organisk syra (flerval med strukturformler) ----------
// Fyra rutor under varandra som ÖO1-6, en strukturformel i varje (ritaTat, dx 34, dy 23). Karboxylgruppen i B utritad
// (C=O och O–H) men inte inringad; esterbindningen i D ett vanligt streck. Inga namn eller formler.
const O2_4 = { T: { dx: 34, dy: 23, fs: 17 }, BX: 40, BW: 392, BH: 62, Y: i => 1.5 + i * 64.5, RUTOR: [['A', 'etanol'], ['B', 'attiksyra'], ['C', 'alkan:2'], ['D', 'etylacetat']] };
{
  const o = O2_4, B = byggare(o.T), HH = 260;
  let ut = '';
  O2_4.mol = {};
  o.RUTOR.forEach(([id, f], i) => {
    const y0 = o.Y(i), m = placera(bygg(B, f), o.BX + o.BW / 2, y0 + o.BH / 2);
    ut += ram(o.BX, y0, o.BW, o.BH, id) + bokstav(20, y0 + o.BH / 2 + 6.5, id) + `  <g data-ruta="${id}" data-enhet="${id}-1">\n` + ritaTat(m, o.T) + '  </g>\n';
    O2_4.mol[id] = m;
  });
  S2.skriv('oo2-4.svg', W, HH, 'Fyra rutor A–D med en strukturformel i varje, ritad med bokstäverna C, H och O och streck för bindningarna', ut);
}

// ---------- ÖO2-5. Fettet är en ester (struktur) ----------
// Fettmolekylen som k5-l10 (bilder-svg-syror-estrar.js) med bokens mått (DX 46, DY 34, teckengrad 19): glycerolen lodrätt
// till vänster, varje kolatom med ett O åt höger; tre fettsyror med karboxylkolet (=O uppåt) och en sicksackad kolkedja
// av olika längd. Esterbindningarna (O–C) gröna och tjocka, med en tunn grön ring som i k5-l10. Etiketterna som markören
// nämner: glycerol, fettsyra (vid varje kedja) och esterbindning (med en ledare till den nedersta).
const O2_5 = { GX: 56, GY0: 48, GDY: 72, KS: 14, LANGD: [12, 10, 14] };
{
  const o = O2_5, HH = 260;
  let ut = '';
  const g = molekyl(), cs = [];
  for (let i = 0; i < 3; i++) { cs.push(g.atom('C', o.GX, o.GY0 + i * o.GDY)); if (i) g.bond(cs[i - 1], cs[i]); }
  H(g, cs[0], -DX, 0); H(g, cs[0], 0, -DY); H(g, cs[1], -DX, 0); H(g, cs[2], -DX, 0); H(g, cs[2], 0, DY);
  const os = cs.map(c => { const oo = g.atom('O', o.GX + DX, g.atomer[c].y); g.bond(c, oo); return oo; });
  ut += rita(g, { tag: 'data-molekyl="glycerol"' });
  O2_5.glycerol = g; O2_5.ringar = [];
  os.forEach((oi, i) => {
    const oa = g.atomer[oi], cx = oa.x + DX, cy = oa.y, f = molekyl(), c = f.atom('C', cx, cy);
    const od = f.atom('O', cx, cy - DY); f.bond(c, od, 2);
    ut += linje(oa.x + 13, oa.y, cx - 13, cy, SIGN, 3.2, `data-bind="O-C" data-mark="esterbindning" data-fettsyra="${i + 1}"`);
    ut += rita(f, { tag: `data-fettsyra="${i + 1}"` });
    let d = `M${cx + 14} ${cy}`, x = cx + 14;
    for (let k = 0; k < o.LANGD[i]; k++) { x += o.KS; d += `L${r2(x)} ${k % 2 ? cy : cy - 8}`; }   // som l14 ±8 i k5-l10
    ut += `  <path d="${d}" fill="none" stroke="${KOL}" stroke-width="2.4" stroke-linejoin="round" data-kedja="${i + 1}" data-kol="${o.LANGD[i] + 1}"/>\n`;
    const rx = (oa.x + cx) / 2, ry = cy - 4;
    ut += `  <ellipse cx="${r2(rx)}" cy="${r2(ry)}" rx="46" ry="30" fill="none" stroke="${SIGN}" stroke-width="1.4" data-ring="esterbindning" data-fettsyra="${i + 1}"/>\n`;
    O2_5.ringar.push([rx, ry]);
    ut += txt(x + 8, cy + 5, 'fettsyra', `font-size="15" font-style="italic" text-anchor="start" data-etikett="fettsyra" data-fettsyra="${i + 1}"`);
  });
  ut += txt(o.GX, 250, 'glycerol', 'font-size="15" font-weight="bold" data-etikett="glycerol"');
  const [rx, ry] = O2_5.ringar[2];
  ut += linje(rx + 18, ry + 30, 192, 238, SIGN, 1.2, 'data-ledare="esterbindning"') + txt(196, 250, 'esterbindning', `font-size="15" font-weight="bold" fill="${SIGN}" text-anchor="start" data-etikett="esterbindning"`);
  S2.skriv('oo2-5.svg', W, HH, 'En fettmolekyl. Till vänster glycerol med tre kolatomer, och till höger tre fettsyror med kolkedjor av olika längd. De tre esterbindningarna mellan glycerolens syreatomer och fettsyrornas kolatomer är gröna och inringade', ut);
}

// ---------- ÖO2-11. Tre bägare och materialet (struktur) ----------
// Överst tre likadana bägare med samma ljusa vätska till samma höjd, var och en med en liten vit etikett med siffran
// (fetstil 18), och vattenbadet och jodlösningen. Under dem resten av materialet med namnen.
{
  const HH = 256, yb1 = 100;
  let ut = '';
  const BX = [40, 108, 176];
  BX.forEach((cx, i) => { ut += `  <g data-sak="bagare-${i + 1}" data-bagare="${i + 1}">\n` + bagare(cx, yb1 - 64, yb1, 54, yb1 - 44) + rekt(cx - 11, yb1 - 32, 22, 22, VATE, `rx="2" stroke="${INK}" stroke-width="1.1" data-del="etikett"`) +
    txt(cx, yb1 - 14.5, String(i + 1), `font-size="18" font-weight="bold" data-nummer="${i + 1}"`) + '  </g>\n'; });
  ut += rad_([['vattenbad', ['vattenbad']], ['jodlosning', ['jodlösning']]], yb1, 236, W - 14);
  ut += rad_([['provrorsstall', ['provrör i', 'provrörsställ']], ['pipetter', ['pipetter']], ['matglas', ['mätglas']], ['termometer', ['termometer']], ['glasogon', ['skyddsglasögon']]], 214);
  S2.skriv('oo2-11.svg', W, HH, 'Tre likadana bägare med en färglös vätska, märkta 1, 2 och 3, och materialet uppradat: vattenbad med hett vatten, jodlösning, provrör i ett provrörsställ, pipetter, mätglas, termometer och skyddsglasögon', ut);
}

// =====================================================================================================================
// ---------- Kontroll: räknat ur de skrivna filerna (som bilder-svg-plugg.js) ----------
const kontroll = [];
const kolla = (namn, ok, info) => kontroll.push({ namn, ok: !!ok, info });
const FILER = [[S1, 'oo1-4.svg'], [S1, 'oo1-6.svg'], [S1, 'oo1-8.svg'], [S1, 'oo1-10.svg'], [S1, 'oo1-11.svg'], [S1, 'oo1-13.svg'], [S2, 'oo2-2.svg'], [S2, 'oo2-4.svg'], [S2, 'oo2-5.svg'], [S2, 'oo2-11.svg']];
const TILLATNA = new Set([INK, SIGN, KOL, SYRE, KVAVE, VATE, VATSKA, GRA, GUL, VED, JOD, ...Object.values(AM.ATOMFARG).filter(f => [VATE, KOL, SYRE].includes(f)), 'none'].map(s => s.toLowerCase()));
const attrs = a => Object.fromEntries([...a.matchAll(/([\w-]+)="([^"]*)"/g)].map(m => [m[1], m[2]]));
// alla element i filen med sina attribut och sina g-förfäders attribut (data-ruta, data-enhet, data-sak ärvs)
function element(s) {
  const ut = [], stack = [{}];
  for (const m of s.matchAll(/<(\/?)(\w+)([^>]*?)(\/?)>([^<]*)/g)) {
    const [, sl, tag, at, sj] = m;
    if (tag === 'g') { if (sl) stack.pop(); else { const A = attrs(at); if (/transform=/.test(at)) throw new Error('transform används inte'); stack.push(Object.assign({}, stack[stack.length - 1], A)); if (sj) stack.pop(); } continue; }
    if (sl || ['svg', 'title', 'tspan'].includes(tag)) continue;
    const A = attrs(at), arv = stack[stack.length - 1];
    ut.push({ tag, A, ruta: A['data-ruta'] || arv['data-ruta'], enhet: A['data-enhet'] || arv['data-enhet'], sak: A['data-sak'] || arv['data-sak'], arv, text: tag === 'text' ? m[0].replace(/<[^>]+>/g, '').replace(/\n.*/s, '') : null, rad: m[0] });
  }
  return ut;
}
// texterna utom atombokstäverna i strukturformlerna
const texter = s => [...s.matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/g)].filter(m => !/data-atom=/.test(m[0])).map(m => m[1].replace(/<[^>]+>/g, ''));
// utsträckning i x och y för varje ritat element (bana: punkterna, en båge med radien runt slutpunkten – en yttre gräns)
function grans(e, k = 1) {
  const A = e.A, n = v => +v;
  if (e.tag === 'circle') return [n(A.cx) - n(A.r), n(A.cy) - n(A.r), n(A.cx) + n(A.r), n(A.cy) + n(A.r)];
  if (e.tag === 'ellipse') return [n(A.cx) - n(A.rx), n(A.cy) - n(A.ry), n(A.cx) + n(A.rx), n(A.cy) + n(A.ry)];
  if (e.tag === 'rect') return [n(A.x), n(A.y), n(A.x) + n(A.width), n(A.y) + n(A.height)];
  if (e.tag === 'line') return [Math.min(n(A.x1), n(A.x2)), Math.min(n(A.y1), n(A.y2)), Math.max(n(A.x1), n(A.x2)), Math.max(n(A.y1), n(A.y2))];
  if (e.tag === 'polygon') { const t = A.points.split(/[ ,]+/).map(Number), xs = t.filter((_, i) => i % 2 === 0), ys = t.filter((_, i) => i % 2); return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; }
  if (e.tag === 'path') { const xs = [], ys = []; let x = 0, y = 0;
    for (const [, c, arg] of A.d.matchAll(/([A-Za-z])([^A-Za-z]*)/g)) { const t = (arg.match(/-?\d*\.?\d+/g) || []).map(Number);
      if (c === 'Z') continue; if (c !== c.toUpperCase()) throw new Error('relativ bana: ' + A.d.slice(0, 40));
      if (c === 'H') { x = t[t.length - 1]; xs.push(x); ys.push(y); } else if (c === 'V') { y = t[t.length - 1]; xs.push(x); ys.push(y); }
      else if (c === 'A') { for (let i = 0; i + 7 <= t.length; i += 7) { x = t[i + 5]; y = t[i + 6]; xs.push(x - t[i], x + t[i]); ys.push(y - t[i + 1], y + t[i + 1]); } }
      else { for (let i = 0; i + 1 < t.length; i += 2) { xs.push(t[i]); ys.push(t[i + 1]); } x = t[t.length - 2]; y = t[t.length - 1]; } }
    return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; }
  if (e.tag === 'text') { const fs = n(A['font-size'] || 16), t = e.fulltext || e.text, bred = t.length * fs * (A['font-weight'] === 'bold' ? 0.62 : 0.56) * k;
    const x = n(A.x), ank = A['text-anchor'] || 'start', x1 = ank === 'middle' ? x - bred / 2 : ank === 'end' ? x - bred : x; return [x1, n(A.y) - fs * 0.72, x1 + bred, n(A.y) + fs * 0.22]; }
  return null;
}
const skar = (a, b, m = 0) => a[0] < b[2] + m && b[0] < a[2] + m && a[1] < b[3] + m && b[1] < a[3] + m;
const ALLA = {};
for (const [S, f] of FILER) {
  const s = S.las(f), namn = f.replace('.svg', ''), vb = s.match(/viewBox="0 0 ([\d.]+) ([\d.]+)" width="([\d.]+)" height="([\d.]+)"/);
  const els = element(s), tx = [...s.matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/g)].map(m => m[1].replace(/<[^>]+>/g, '')); let ti = 0; els.filter(e => e.tag === 'text').forEach(e => { e.fulltext = tx[ti++]; });
  ALLA[namn] = { s, els };
  kolla(`${namn} mått`, vb && +vb[1] === W && +vb[2] <= MAXHOJD && vb[3] === vb[1] && vb[4] === vb[2], vb ? `${vb[1]} × ${vb[2]}` : 'viewBox saknas');
  kolla(`${namn} titel`, /<title id="t">[^<]{10,}<\/title>/.test(s), (s.match(/<title id="t">([^<]*)</) || [])[1]);
  const fs = [...s.matchAll(/font-size="([^"]+)"/g)].map(m => m[1]), tal = fs.map(Number);
  kolla(`${namn} minsta text`, tal.every(v => !isNaN(v)) && (!fs.length || Math.min(...tal) >= MINTEXT), fs.length ? `${Math.min(...tal)} enheter (${r2(Math.min(...tal) * 477 / 440)} px på målskärmen)` : 'ingen text');
  const farger = [...s.matchAll(/(?:fill|stroke)="([^"]+)"/g)].map(m => m[1].toLowerCase()), utanfor = [...new Set(farger.filter(c => !TILLATNA.has(c)))];
  const extra = [...new Set(farger.filter(c => [VED, JOD].map(x => x.toLowerCase()).includes(c)))];
  kolla(`${namn} palett`, !utanfor.length, utanfor.length ? `utanför: ${utanfor.join(', ')}` : `${new Set(farger).size} färger${extra.length ? `, utöver lib: ${extra.join(', ')}` : ', alla i lib-svg-bokstav.js'}`);
  kolla(`${namn} platt och transparent`, !/<(linearGradient|radialGradient|filter|pattern|animate\w*)\b|opacity=/.test(s) && !/<rect[^>]*width="440"/.test(s), 'inga gradienter, filter, animationer, genomskinlighet eller bakgrundsyta');
  const Hh = +vb[2], ute = els.map(e => [e, grans(e)]).filter(([, g]) => g && (g[0] < 0 || g[1] < 0 || g[2] > W || g[3] > Hh));
  kolla(`${namn} inom viewBox`, !ute.length, ute.length ? ute.slice(0, 3).map(([e, g]) => `${e.tag} ${e.text || ''} ${g.map(r2).join(',')}`).join('; ') : `alla ${els.length} element inom 0–${W} × 0–${Hh} (text uppskattad)`);
  // texterna krockar inte med varandra (bredden uppskattad: 0,5 em per tecken, fetstil 0,55)
  const T_ = els.filter(e => e.tag === 'text' && !e.A['data-atom']).map(e => [e, grans(e, 0.9)]);
  const krock = []; for (let i = 0; i < T_.length; i++) for (let j = i + 1; j < T_.length; j++) if (skar(T_[i][1], T_[j][1])) krock.push(`${T_[i][0].fulltext}/${T_[j][0].fulltext}`);
  kolla(`${namn} texterna fria`, !krock.length, krock.length ? krock.slice(0, 4).join('; ') : `${T_.length} texter utan atombokstäverna, ingen krock`);
  // partiklarna i samma ruta överlappar inte (mellan olika molekyler och atomer)
  const kulor = els.filter(e => e.tag === 'circle' && e.enhet && e.ruta).map(e => ({ x: +e.A.cx, y: +e.A.cy, r: +e.A.r, enhet: e.enhet, ruta: e.ruta }));
  if (kulor.length) { let min = Infinity; const fel = [];
    for (let i = 0; i < kulor.length; i++) for (let j = i + 1; j < kulor.length; j++) { const a = kulor[i], b = kulor[j]; if (a.ruta !== b.ruta || a.enhet === b.enhet) continue;
      const d = Math.hypot(a.x - b.x, a.y - b.y) - a.r - b.r; min = Math.min(min, d); if (d < 0.5) fel.push(`${a.ruta} ${a.enhet}/${b.enhet}`); }
    kolla(`${namn} ingen överlappning`, !fel.length, fel.length ? fel.slice(0, 4).join('; ') : `${kulor.length} kulor, minsta mellanrum ${r2(min)}`); }
  // föremålen i raderna: ritningarna krockar inte med varandra eller med någon text
  const saker = [...new Set(els.filter(e => e.sak).map(e => e.sak))];
  if (saker.length) { const box = Object.fromEntries(saker.map(id => { const g = els.filter(e => e.sak === id && e.tag !== 'text').map(e => grans(e)).filter(Boolean);
      return [id, [Math.min(...g.map(b => b[0])), Math.min(...g.map(b => b[1])), Math.max(...g.map(b => b[2])), Math.max(...g.map(b => b[3]))]]; }));
    const fel = [];
    for (let i = 0; i < saker.length; i++) for (let j = i + 1; j < saker.length; j++) if (skar(box[saker[i]], box[saker[j]], 2)) fel.push(`${saker[i]}/${saker[j]}`);
    for (const [e, g] of T_) for (const id of saker) if (e.sak !== id && !e.A['data-nummer'] && !e.A['data-visning'] && skar(g, box[id], 1)) fel.push(`${e.fulltext}/${id}`);
    kolla(`${namn} föremålen fria`, !fel.length, fel.length ? fel.slice(0, 4).join('; ') : `${saker.length} föremål, inga krockar med varandra eller med namnen`); }
}

// atomer och bindningar per enhet ur filen
const enhetAtomer = (els, u) => { const a = els.filter(e => e.enhet === u && e.A['data-atom']).map(e => e.A['data-atom']); return { C: a.filter(x => x === 'C').length, H: a.filter(x => x === 'H').length, O: a.filter(x => x === 'O').length }; };
const enhetBind = (els, u) => els.filter(e => e.enhet === u && e.A['data-bind']).map(e => `${e.A['data-bind']}${e.A['data-n']}`);
// ÖO1-6: varje ruta två molekyler med rätt antal atomer, alla bindningstal rätt; bara bokstäverna som text
{ const { s, els } = ALLA['oo1-6'];
  for (const r of O1_6.RUTOR) {
    const a = [1, 2].map(k => enhetAtomer(els, `${r.id}-${k}`)), ok = a.every((x, k) => x.C === r.C[k] && x.H === r.H[k]) && O1_6.mol[r.id].every(valens);
    const dbl = [1, 2].map(k => [...new Set(enhetBind(els, `${r.id}-${k}`).filter(b => /C-C[23]/.test(b)))].join('') || 'enkel');
    kolla(`oo1-6 ${r.id}`, ok, a.map((x, k) => `C${x.C}H${x.H}${x.O ? 'O' + x.O : ''} (${dbl[k]})`).join(' och ') + ', bindningstalen rätt'); }
  kolla('oo1-6 C: dubbel- och trippelbindning', enhetBind(els, 'C-1').filter(b => b === 'C-C2').length === 2 && enhetBind(els, 'C-2').filter(b => b === 'C-C3').length === 3, 'två streck mellan kolatomerna i den ena, tre i den andra');
  const ord = texter(s); kolla('oo1-6 inga namn', ord.join('|') === 'A|B|C|D', ord.join(', ')); }
// ÖO1-8: fyra eten med en dubbelbindning var; kedjan åtta kolatomer, bara enkelbindningar, två väten per kolatom
{ const { s, els } = ALLA['oo1-8'];
  const eten = [1, 2, 3, 4].map(i => ({ a: enhetAtomer(els, `eten-${i}`), cc: enhetBind(els, `eten-${i}`).filter(b => b === 'C-C2').length }));
  kolla('oo1-8 etenmolekylerna', eten.every(e => e.a.C === 2 && e.a.H === 4 && e.cc === 2), eten.map(e => `C${e.a.C}H${e.a.H}, ${e.cc} streck`).join(' · '));
  const kd = els.filter(e => e.arv['data-sida'] === 'polyeten'), kc = kd.filter(e => e.A['data-atom'] === 'C').length, kh = kd.filter(e => e.A['data-atom'] === 'H').length;
  const fler = kd.filter(e => e.A['data-n'] && e.A['data-n'] !== '1').length, ledig = kd.filter(e => e.A['data-bind'] === 'ledig').length;
  kolla('oo1-8 kedjan', kc === 8 && kh === 16 && !fler && ledig === 2 && (s.match(/>…</g) || []).length === 2,
    `${kc} kolatomer, ${kh} väteatomer, bara enkelbindningar, ledig bindning och ”…” i båda ändarna`);
  kolla('oo1-8 ingen markering', !new RegExp(SIGN, 'i').test(s) && !new RegExp(GUL, 'i').test(s) && texter(s).join('|') === '…|…', 'inga gröna eller gula streck, inga etiketter'); }
// ÖO1-10: sammansättningen per ruta
{ const { s, els } = ALLA['oo1-10'];
  const FORV = { A: 'CO2,CO2,H2O,H2O', B: 'CO2,CO2,O2,O2', C: 'H2,H2,H2O,H2O', D: 'C,C,CO,CO' }, SAMM = { CO2: 'COO', H2O: 'HHO', O2: 'OO', H2: 'HH', CO: 'CO', C: 'C' };
  for (const [id, f] of Object.entries(FORV)) {
    const enh = [...new Set(els.filter(e => e.ruta === id && e.A['data-atom']).map(e => e.enhet))];
    const mol = enh.map(u => { const a = els.filter(e => e.enhet === u && e.A['data-atom']).map(e => e.A['data-atom']).sort().join(''); return Object.keys(SAMM).find(k => SAMM[k] === a) || '?' + a; }).sort();
    kolla(`oo1-10 ${id}`, mol.join(',') === f, mol.join(' + ')); }
  const ord = texter(s); kolla('oo1-10 inga namn', ord.join('|') === 'A|B|C|D', ord.join(', ')); }
// ÖO1-11: lågornas färger, luftintagen, sotet och skålen
{ const { s } = ALLA['oo1-11'];
  const v = s.split('data-brannare="hoger"')[0], h = s.split('data-brannare="hoger"')[1];
  kolla('oo1-11 vänster', new RegExp(`fill="${VATSKA}"[^>]*data-laga="bla"`).test(v) && /data-luftintag="oppet"/.test(v) && /data-del="hal"/.test(v) && !/data-sot/.test(v), 'blå låga, luftintaget öppet med hål, inget sot');
  kolla('oo1-11 höger', new RegExp(`fill="${GUL}"[^>]*data-laga="gul"`).test(h) && /data-luftintag="stangt"/.test(h) && !/data-del="hal"/.test(h) && /data-sot="1"/.test(h) && /data-del="porslinsskal"/.test(h) && O1_11.skal.topp > O1_11.skal.sy,
    `gul låga, luftintaget stängt, porslinsskålen i lågan (lågans topp ${O1_11.skal.topp} under skålens kant ${O1_11.skal.sy}), sot på undersidan`);
  kolla('oo1-11 etiketterna', texter(s).join('|') === 'luftintaget|öppet|sot|luftintaget|stängt', texter(s).join(', ')); }
// ÖO1-4: cykeln, förstoringen och nanoröret inne i den stora cirkeln
{ const { s } = ALLA['oo1-4'], o = O1_4, r = o.ror, inne = (x, y) => Math.hypot(x - o.C2[0], y - o.C2[1]) < o.R2 - 3;
  const kanter = (s.match(/data-kant="1"/g) || []).length;
  kolla('oo1-4 cykeln', (s.match(/data-hjul=/g) || []).length === 2 && (s.match(/data-del="ram"/g) || []).length === 7, 'två hjul och ramens sju rör i kolets färg');
  kolla('oo1-4 nanoröret', kanter > 60 && [[r.x1, r.y1], [r.x2, r.y1], [r.x1, r.y2], [r.x2, r.y2]].every(([x, y]) => inne(x, y)) && Math.hypot(o.UTSNITT[0] - (o.STYRE2[0] + o.STYRE[0]) / 2, o.UTSNITT[1] - (o.STYRE2[1] + o.STYRE[1]) / 2) < 1 && Math.abs(o.UTSNITT[1] - o.C2[1]) < 2 && o.C2[1] < o.FRAM[1] - o.R - 6,
    `${kanter} kanter av sexhörningar, röret helt inne i förstoringen, utsnittet på styrröret och linjen vågrät ovanför framhjulet`);
  kolla('oo1-4 inga etiketter', !texter(s).length, 'markören nämner inga'); }
// ÖO2-4: en molekyl per ruta, rätt sammansättning och bindningstal; B har C=O och O–H på samma kolatom; inga namn eller ringar
{ const { s, els } = ALLA['oo2-4'], FORV = { A: [2, 6, 1], B: [2, 4, 2], C: [2, 6, 0], D: [4, 8, 2] };
  for (const [id, [c, h, ox]] of Object.entries(FORV)) { const a = enhetAtomer(els, `${id}-1`), b = enhetBind(els, `${id}-1`);
    kolla(`oo2-4 ${id}`, a.C === c && a.H === h && a.O === ox && valens(O2_4.mol[id]), `C${a.C}H${a.H}${a.O ? 'O' + a.O : ''}, ${b.filter(x => x === 'C-O2').length / 2} C=O, ${b.filter(x => x === 'O-H1').length} O–H`); }
  const m = O2_4.mol.B, ck = m.bind.find(b => b.n === 2).a, kring = m.bind.filter(b => b.a === ck || b.b === ck).map(b => m.atomer[b.a === ck ? b.b : b.a].t + b.n).sort().join(',');
  kolla('oo2-4 B karboxylgruppen', kring === 'C1,O1,O2', `karboxylkolet binder ${kring}: utritad, inte inringad`);
  kolla('oo2-4 ingen markering', !new RegExp(SIGN, 'i').test(s) && !/<ellipse/.test(s) && texter(s).join('|') === 'A|B|C|D', 'inga ringar, inga gröna streck, inga namn'); }
// ÖO2-2: etanol och pentan bredvid varandra, materialet
{ const { s, els } = ALLA['oo2-2'];
  const a = n => { const x = els.filter(e => e.arv['data-molekyl'] === n && e.A['data-atom']).map(e => e.A['data-atom']); return `C${x.filter(t => t === 'C').length}H${x.filter(t => t === 'H').length}O${x.filter(t => t === 'O').length}`; };
  kolla('oo2-2 strukturformlerna', a('etanol') === 'C2H6O1' && a('pentan') === 'C5H12O0' && valens(O2_2.mol.etanol) && valens(O2_2.mol.pentan) && xUtstr(O2_2.mol.etanol)[1] < xUtstr(O2_2.mol.pentan)[0], `etanol ${a('etanol')}, pentan ${a('pentan')}, bredvid varandra`);
  const saker = [...new Set(els.filter(e => e.sak).map(e => e.sak))];
  kolla('oo2-2 materialet', saker.join(',') === 'flaskaEtanol,flaskaPentan,urglas,pipetter,matglasLitet,tidtagarur,dragskap' && (s.match(/data-utrustning="skal"/g) || []).length === 2 && (s.match(/data-del="pipett"/g) || []).length === 2, saker.join(', ') + ' (två urglas, två pipetter)'); }
// ÖO2-5: glycerolen, tre fettsyror, tre markerade esterbindningar
{ const { s, els } = ALLA['oo2-5'];
  const g = els.filter(e => e.arv['data-molekyl'] === 'glycerol' || e.A['data-molekyl'] === 'glycerol').map(e => e.A['data-atom']).filter(Boolean);
  const eb = els.filter(e => e.A['data-mark'] === 'esterbindning' && e.A.stroke === SIGN).length, ringar = (s.match(/data-ring="esterbindning"/g) || []).length;
  kolla('oo2-5 glycerolen', g.filter(t => t === 'C').length === 3 && g.filter(t => t === 'O').length === 3 && g.filter(t => t === 'H').length === 5, 'tre kolatomer, tre syreatomer (de esterbundna), fem väteatomer');
  kolla('oo2-5 esterbindningarna', eb === 3 && ringar === 3 && (s.match(/data-kedja=/g) || []).length === 3, `${eb} gröna esterbindningar med ${ringar} ringar, tre fettsyrekedjor`);
  kolla('oo2-5 etiketterna', texter(s).join('|') === 'fettsyra|fettsyra|fettsyra|glycerol|esterbindning', texter(s).join(', ')); }
// ÖO2-11: tre likadana bägare 1–3, materialet
{ const { s, els } = ALLA['oo2-11'];
  const b = [1, 2, 3].map(i => s.split(`data-bagare="${i}"`)[1].split('</g>')[0]), vatska = b.map(x => (x.match(/<path d="([^"]+)" fill="([^"]+)" data-del="vatska"/) || [])[0]);
  const lika = b.map(x => x.replace(/[\d.]+/g, '#').replace(/data-bagare="\d"/, '')).every((x, i, a) => x === a[0]);
  kolla('oo2-11 bägarna', vatska.every(Boolean) && lika && [1, 2, 3].every(i => new RegExp(`data-nummer="${i}">${i}<`).test(s)), 'tre likadana bägare med samma vätska till samma höjd, märkta 1, 2 och 3');
  const saker = [...new Set(els.filter(e => e.sak).map(e => e.sak))].filter(x => !/^bagare-/.test(x));
  kolla('oo2-11 materialet', saker.join(',') === 'vattenbad,jodlosning,provrorsstall,pipetter,matglas,termometer,glasogon' && new RegExp(`fill="${JOD}"`).test(s), saker.join(', ')); }
// ÖO1-13: materialet
{ const { els } = ALLA['oo1-13'], saker = [...new Set(els.filter(e => e.sak).map(e => e.sak))];
  kolla('oo1-13 materialet', saker.join(',') === 'spritbrannare,varmeljus,vag,matglas,bagare,termometer,stativ,tandstickor,glasogon,brandfilt', saker.join(', ')); }

let rott = 0;
for (const k of kontroll) { if (!k.ok) rott++; console.log(`${k.ok ? 'GRÖNT' : 'RÖTT '}  ${k.namn}: ${k.info}`); }
console.log(`\n${kontroll.length - rott} av ${kontroll.length} gröna. ${S1.antal + S2.antal} bilder skrivna.`);
if (rott) process.exit(1);
