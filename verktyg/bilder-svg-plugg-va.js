// bilder-svg-plugg-va.js – bilderna till Plugg inför slutprovet, övningsboken för Vetenskapligt arbete (2026-12-26).
// Kör: node verktyg/bilder-svg-plugg-va.js
//
//   ova-2   Pilplantan i krukan vid försökets början och efter fem år: bokens figur v1-a2 (Vetenskapligt arbete D1 A),
//           kopierad oförändrad (arbetsordern Plugg-VA: "återanvänd figur v1-a2")                    vetenskapligt-arbete/va-1/bilder
//   ova-7   Materialet till uppgift 7 uppradat (isbitar, koksalt, strösocker, våg, tesked, skålar …) vetenskapligt-arbete/va-1/bilder
//   ova-8   En bägare på 250 ml (streck för varje 50 ml) och ett mätglas på 50 ml (streck för varje ml) bredvid
//           varandra, med skalorna synliga                                                            vetenskapligt-arbete/va-1/bilder
//
// Beskrivningarna: [BILD ÖVA-x] i doc/leveranser/plugg/Ovningsbok-VA-Undersoka-granska-och-argumentera-v1.md.
// Stil som bilder-svg-plugg-organisk.js (Materias uppgiftsbilder): 440 enheter breda, ingen text under 14 enheter, höjden
// högst 260, platt, transparent bakgrund, Georgia-fallback. Primitiverna och paletten ur lib-svg-bokstav.js. Föremålen och
// raden med namnet under (rad_) är lånade ur bilder-svg-plugg-organisk.js (ÖO1-13), ritade på samma sätt här eftersom
// skripten skriver sina bilder när de laddas: vågen, tidtagaruret, skyddsglasögonen, skålen (skal11), bägaren och mätglaset
// (v2-b2). ÖVA-8 ritar bägaren och mätglaset större, med siffror vid strecken, så att skalorna går att läsa.
// Ritade första gången i boken (av samma primitiver och färger, rapporteras): isbitarna, paketen med koksalt och
// strösocker och teskeden.
// Inga färger utöver lib-svg-bokstav.js. Varje del bär data-attribut (data-sak, data-skala …): kontrollen sist räknar ur
// de skrivna filerna.
'use strict';
const fs = require('fs'), path = require('path');
const { INK, KOL, VATE, VATSKA, GRA, r2, txt, linje, cirkel, rekt, skrivare } = require('./lib-svg-bokstav.js');
const W = 440, MINTEXT = 14, MAXHOJD = 260;
const MAPP = path.join(__dirname, '..', 'kapitel', 'plugg', 'vetenskapligt-arbete', 'va-1', 'bilder');
const S = skrivare(MAPP);
const rad = g => g * Math.PI / 180;
const etikett = (x, y, t, extra = '') => txt(x, y, t, `font-size="14" data-etikett="1" ${extra}`);
const KONTUR = `stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"`;
const kub = (p0, p1, p2, p3, n = 16) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t; return [0, 1].map(j => u * u * u * p0[j] + 3 * u * u * t * p1[j] + 3 * u * t * t * p2[j] + t * t * t * p3[j]); });
const vag = pts => `M${pts.map(p => r2(p[0]) + ' ' + r2(p[1])).join('L')}`;
// skålen (skal11): flat skål med kanten vid y och djupet h
const skalInre = (cx, y, w, h) => kub([cx - w / 2, y], [cx - w / 2 + 4, y + h * 1.25], [cx + w / 2 - 4, y + h * 1.25], [cx + w / 2, y], 24);
const skal = (cx, y, w, h) => `  <path d="${vag(skalInre(cx, y, w, h))}" fill="none" ${KONTUR} data-utrustning="skal"/>\n` + linje(cx - w / 2 - 4, y, cx - w / 2 + 2, y, INK, 1.8) + linje(cx + w / 2 - 2, y, cx + w / 2 + 4, y, INK, 1.8);

// ---------- föremålen i raderna: (cx, yb) mitten och underkanten (bordet) ----------
// paketet med koksalt eller strösocker: ett ljust paket med en vikt flik överst och en pip (ritat här första gången)
const paket = (cx, yb, innehall) => rekt(cx - 17, yb - 44, 34, 44, VATE, `rx="2" stroke="${INK}" stroke-width="1.6" data-del="paket" data-innehall="${innehall}"`) +
  `  <path d="M${cx - 17} ${yb - 44}L${cx - 11} ${yb - 52}H${cx + 11}L${cx + 17} ${yb - 44}" fill="${VATE}" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round" data-del="flik"/>\n` +
  rekt(cx + 4, yb - 58, 8, 7, GRA, `rx="1" stroke="${INK}" stroke-width="1" data-del="pip"`) +
  // kornen: små vita prickar på en rand över paketet, så att det syns att det är ett pulver
  rekt(cx - 12, yb - 30, 24, 12, VATE, `rx="2" stroke="${INK}" stroke-width="1" data-del="rand"`) +
  [[-7, -25], [-2, -22], [3, -26], [8, -23], [-4, -27], [6, -21]].map(([dx, dy]) => cirkel(cx + dx, yb + dy, 1.2, INK, INK, 0.3, 'data-del="korn"')).join('');
const SAK = {
  // isbitarna: tre likadana kuber frysta i samma form (vätskans ljusblå), med en ljus glans (ritade här första gången)
  isbitar: { b: 64, h: 40, rita: (cx, yb) => [[-21, 0], [1, 0], [-10, -19]].map(([dx, dy]) => { const x = cx + dx, y = yb + dy - 19;
    return rekt(x, y, 20, 19, VATSKA, `rx="3" stroke="${INK}" stroke-width="1.5" data-del="isbit"`) + linje(x + 4, y + 4, x + 9, y + 4, VATE, 2, 'data-del="glans"'); }).join('') },
  koksalt: { b: 40, h: 58, rita: (cx, yb) => paket(cx, yb, 'koksalt') },
  strosocker: { b: 40, h: 58, rita: (cx, yb) => paket(cx, yb, 'strosocker') },
  // vågen (v2-b2/b5): grå med display
  vag: { b: 92, h: 26, rita: (cx, yb) => rekt(cx - 46, yb - 26, 92, 26, GRA, `rx="4" stroke="${INK}" stroke-width="1.4" data-del="vag"`) +
    rekt(cx - 34, yb - 21, 68, 17, VATE, `rx="2" stroke="${INK}" stroke-width="1" data-del="display"`) + txt(cx, yb - 7.5, '0,0 g', 'font-size="14" data-visning="0,0 g"') },
  // teskeden: liggande, med skaftet åt vänster (ritad här första gången)
  tesked: { b: 64, h: 14, rita: (cx, yb) => rekt(cx - 32, yb - 9, 38, 4, GRA, `rx="2" stroke="${INK}" stroke-width="1.1" data-del="skaft"`) +
    `  <ellipse cx="${r2(cx + 18)}" cy="${r2(yb - 7)}" rx="13" ry="7" fill="${GRA}" stroke="${INK}" stroke-width="1.3" data-del="sked"/>\n` },
  // tre likadana skålar (skal11)
  skalar: { b: 132, h: 14, rita: (cx, yb) => skal(cx - 44, yb - 12, 36, 8) + skal(cx, yb - 12, 36, 8) + skal(cx + 44, yb - 12, 36, 8) },
  // tidtagaruret: urtavla med fyra streck, två visare, krona och knapp överst
  tidtagarur: { b: 44, h: 50, rita: (cx, yb) => { const r = 20, cy = yb - r - 1;
    let ut = rekt(cx - 4, cy - r - 8, 8, 8, GRA, `rx="1.5" stroke="${INK}" stroke-width="1.1" data-del="krona"`) + cirkel(cx, cy, r, VATE, INK, 1.8, 'data-del="urtavla"');
    for (const g of [0, 90, 180, 270]) ut += linje(cx + (r - 5) * Math.cos(rad(g)), cy + (r - 5) * Math.sin(rad(g)), cx + (r - 1.5) * Math.cos(rad(g)), cy + (r - 1.5) * Math.sin(rad(g)), INK, 1.4);
    return ut + linje(cx, cy, cx, cy - 13, INK, 1.8, 'data-del="visare"') + linje(cx, cy, cx + 9, cy + 5, INK, 1.8, 'data-del="visare"') + cirkel(cx, cy, 1.8, INK, INK, 0.5); } },
  // skyddsglasögonen framifrån: två glas med bygel emellan och skalmarna åt sidorna
  glasogon: { b: 74, h: 22, rita: (cx, yb) => rekt(cx - 31, yb - 22, 26, 18, VATE, `rx="7" stroke="${INK}" stroke-width="1.8" data-del="glas"`) + rekt(cx + 5, yb - 22, 26, 18, VATE, `rx="7" stroke="${INK}" stroke-width="1.8" data-del="glas"`) +
    `  <path d="M${cx - 5} ${yb - 15}Q${cx} ${yb - 20} ${cx + 5} ${yb - 15}" fill="none" stroke="${INK}" stroke-width="1.8" data-del="bygel"/>\n` + linje(cx - 31, yb - 17, cx - 37, yb - 13, INK, 1.8) + linje(cx + 31, yb - 17, cx + 37, yb - 13, INK, 1.8) },
};
// en rad föremål med namnet under: lika mycket luft mellan platserna (som rad_ i bilder-svg-plugg-organisk.js)
const textBredd = (t, fs = 14) => t.length * fs * 0.5;
function rad_(lista, yb, x1 = 8, x2 = W - 8) {
  const plats = lista.map(([id, namn]) => Math.max(SAK[id].b, ...namn.map(t => textBredd(t))));
  const luft = (x2 - x1 - plats.reduce((a, b) => a + b, 0)) / Math.max(1, lista.length - 1);
  if (luft < 6) throw new Error(`raden ryms inte (${r2(luft)}): ${lista.map(l => l[0]).join(', ')}`);
  let x = x1, ut = '';
  lista.forEach(([id, namn], i) => { const cx = x + plats[i] / 2;
    ut += `  <g data-sak="${id}">\n` + SAK[id].rita(cx, yb) + '  </g>\n' + namn.map((t, k) => etikett(cx, yb + 18 + k * 16, t, `data-for="${id}"`)).join('');
    x += plats[i] + luft; });
  return ut;
}

// =====================================================================================================================
// ---------- ÖVA-2. Pilplantan (bokens figur v1-a2, oförändrad) ----------
const V1A2 = path.join(__dirname, '..', 'kapitel', 'vetenskapligt-arbete', 'delkapitel', 'vad-ar-naturvetenskap', 'img', 'v1-a2.svg');
fs.copyFileSync(V1A2, path.join(MAPP, 'ova-2.svg')); S.antal++;

// ---------- ÖVA-7. Materialet uppradat (struktur) ----------
// Föremålen i uppgiftens ordning i två rader, namnet under varje. Inget är uppställt.
{
  const HH = 250;
  let ut = rad_([['isbitar', ['isbitar']], ['koksalt', ['koksalt']], ['strosocker', ['strösocker']], ['vag', ['våg']], ['tesked', ['tesked']]], 100);
  ut += rad_([['skalar', ['tre likadana skålar']], ['tidtagarur', ['tidtagarur']], ['glasogon', ['skyddsglasögon']]], 214);
  S.skriv('ova-7.svg', W, HH, 'Materialet uppradat: isbitar frysta i samma form, ett paket koksalt, ett paket strösocker, våg, tesked, tre likadana skålar, tidtagarur och skyddsglasögon', ut);
}

// ---------- ÖVA-8. Bägaren och mätglaset (skalorna) ----------
// Till vänster en bägare på 250 ml med pip, streck och siffror för varje 50 ml. Till höger ett smalt mätglas på 50 ml med
// grå fot, ett streck för varje milliliter, längre streck för var femte och siffror för var tionde. Båda är tomma och
// står på samma bord; namnet under. Mätglasets streck ligger tätare än bägarens.
const O8 = {};
{
  const HH = 256, yb = 222;
  let ut = '';
  // bägaren: bred, rundade hörn i botten, pip överst till vänster
  const bx = 128, bw = 150, btop = 46, x1 = bx - bw / 2, x2 = bx + bw / 2;
  ut += `  <g data-sak="bagare">\n  <path d="M${r2(x1 - 8)} ${btop - 6}Q${r2(x1)} ${btop - 4} ${r2(x1)} ${btop + 6}V${yb - 6}Q${r2(x1)} ${yb} ${r2(x1 + 6)} ${yb}H${r2(x2 - 6)}Q${r2(x2)} ${yb} ${r2(x2)} ${yb - 6}V${btop}" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" data-del="bagare"/>\n`;
  const b0 = yb - 6, bml = 32 / 50;   // 0 ml vid botten, 32 enheter per 50 ml
  O8.bagare = [];
  for (let v = 50; v <= 250; v += 50) { const y = r2(b0 - v * bml); O8.bagare.push(y);
    ut += linje(x1, y, x1 + 22, y, INK, 1.4, `data-skala="bagare" data-ml="${v}"`) + txt(x1 + 28, y + 5, String(v), 'font-size="14" text-anchor="start" data-siffra="bagare"'); }
  ut += txt(x1 + 62, O8.bagare[4] + 5, 'ml', 'font-size="14" text-anchor="start" data-enhet-text="bagare"') + '  </g>\n';
  ut += etikett(bx, yb + 22, 'bägare, 250 ml', 'data-for="bagare"');
  // mätglaset: smalt glas med pip till vänster och grå fot; 0 ml strax över foten
  const mx = 330, mtop = 26, mbot = yb - 8, m0 = mbot - 4, mml = (m0 - (mtop + 14)) / 50;
  ut += `  <g data-sak="matglas">\n  <path d="M${mx - 22} ${mtop}H${mx - 17}V${mbot}H${mx + 17}V${mtop}" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" data-del="matglas"/>\n` +
    rekt(mx - 32, mbot, 64, 8, GRA, `rx="2" stroke="${INK}" stroke-width="1.2" data-del="fot"`);
  O8.matglas = [];
  for (let v = 1; v <= 50; v++) { const y = r2(m0 - v * mml), lang = v % 10 === 0 ? 16 : v % 5 === 0 ? 11 : 6; O8.matglas.push(y);
    ut += linje(mx - 17, y, mx - 17 + lang, y, INK, v % 5 ? 0.8 : 1.2, `data-skala="matglas" data-ml="${v}"`);
    if (v % 10 === 0) ut += txt(mx + 24, y + 5, String(v), 'font-size="14" text-anchor="start" data-siffra="matglas"'); }
  ut += txt(mx + 46, mtop + 16, 'ml', 'font-size="14" text-anchor="start" data-enhet-text="matglas"') + '  </g>\n';
  ut += etikett(mx, yb + 22, 'mätglas, 50 ml', 'data-for="matglas"');
  O8.mml = mml; O8.bml = bml * 50;
  S.skriv('ova-8.svg', W, HH, 'Två tomma kärl bredvid varandra. Till vänster en bred bägare på 250 ml med ett streck och en siffra för varje 50 ml: 50, 100, 150, 200 och 250. Till höger ett smalt mätglas på 50 ml med ett streck för varje milliliter och siffror för var tionde: 10, 20, 30, 40 och 50', ut);
}

// =====================================================================================================================
// ---------- Kontroll: räknat ur de skrivna filerna ----------
const kontroll = [];
const kolla = (namn, ok, info) => kontroll.push({ namn, ok: !!ok, info });
const TILLATNA = new Set([INK, KOL, VATE, VATSKA, GRA, 'none'].map(s => s.toLowerCase()));
for (const f of ['ova-7.svg', 'ova-8.svg']) {
  const s = S.las(f), vb = s.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  kolla(`${f} måtten`, +vb[1] === W && +vb[2] <= MAXHOJD, `${vb[1]} × ${vb[2]} (bredd ${W}, höjd högst ${MAXHOJD})`);
  const storlekar = [...s.matchAll(/font-size="([\d.]+)"/g)].map(m => +m[1]);
  kolla(`${f} texten`, storlekar.every(x => x >= MINTEXT), `minst ${Math.min(...storlekar)} (krav ${MINTEXT})`);
  const farger = [...new Set([...s.matchAll(/(?:fill|stroke)="([^"]+)"/g)].map(m => m[1].toLowerCase()))];
  kolla(`${f} färgerna`, farger.every(c => TILLATNA.has(c)), farger.join(' '));
  const y = [...s.matchAll(/\by2?="([\d.-]+)"|\bcy="([\d.-]+)"/g)].map(m => +(m[1] || m[2]));
  kolla(`${f} inom bilden`, y.every(v => v >= 0 && v <= +vb[2]), `y ${Math.min(...y)}–${Math.max(...y)}`);
}
kolla('ova-2 är bokens v1-a2', fs.readFileSync(V1A2).equals(fs.readFileSync(path.join(MAPP, 'ova-2.svg'))), 'byte för byte');
{ const s = S.las('ova-7.svg'), saker = [...s.matchAll(/data-sak="([^"]+)"/g)].map(m => m[1]);
  kolla('ova-7 materialet', saker.join(',') === 'isbitar,koksalt,strosocker,vag,tesked,skalar,tidtagarur,glasogon', saker.join(', '));
  kolla('ova-7 tre skålar och tre isbitar', (s.match(/data-utrustning="skal"/g) || []).length === 3 && (s.match(/data-del="isbit"/g) || []).length === 3, 'räknat'); }
{ const s = S.las('ova-8.svg');
  const b = [...s.matchAll(/data-skala="bagare" data-ml="(\d+)"/g)].map(m => +m[1]), m = [...s.matchAll(/data-skala="matglas" data-ml="(\d+)"/g)].map(m => +m[1]);
  kolla('ova-8 bägarens skala', b.join(',') === '50,100,150,200,250', `streck vid ${b.join(', ')} ml`);
  kolla('ova-8 mätglasets skala', m.length === 50 && m[49] === 50, `${m.length} streck, 1–50 ml`);
  kolla('ova-8 strecken', O8.mml >= 3 && O8.bml >= 25, `mätglaset ${r2(O8.mml)} enheter per ml, bägaren ${r2(O8.bml)} per 50 ml`); }

let rott = 0;
for (const k of kontroll) { if (!k.ok) rott++; console.log(`${k.ok ? 'GRÖNT' : 'RÖTT '}  ${k.namn}: ${k.info}`); }
console.log(`\n${kontroll.length - rott} av ${kontroll.length} gröna. ${S.antal} bilder skrivna.`);
if (rott) process.exit(1);
