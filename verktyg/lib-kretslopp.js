// lib-kretslopp.js – kretsloppsbilderna i landskapsstil (arbetsordern HU-D3 kretsloppsbilder, Joachim 2026-12-21;
// KOMPONENTER 9.6). Delas av bilder-svg-materia.js (h3-a1, b2, b3, c2, d1, d3, d4) och bilder-svg-kolatomen.js (k1-a10).
// Stilen bygger på förslag 3 av vattnets kretslopp (h3-a1-forslag-v3.svg):
//   – ämnets väg är en tjock, sammanhängande pil (8–9 enheter i bredden 880) som går runt bilden och sluter sig; grenar
//     som hör till vägen ritas tunnare i samma färg, långsamma flöden tunnare och streckade i en mörkare ton
//   – vägens färg: vatten #2f6f9f, kol #303030, kväve #3a4fb0 (CPK:s #3050F8 dämpad, Joachim 2026-12-22), fosfor #FF8000
//   – genomskärningslandskap: himmel med svag toning, fjäll med snö till vänster, sjö i låglandet (aldrig under ett berg),
//     hav till höger, marken som lager med korn (jorden, grundvattnet som blå porer under en streckad yta, berggrunden)
//   – stegen i gröna cirklar (#5a9668) med vit siffra, etiketten bredvid cirkeln, aldrig över en pil, ett träd eller
//     ett moln; etikettens text #2d4a35, vit på havet
//   – växter och djur som enkla men riktiga former (gran, lövträd, ko, svamp, planta), inga rutor med ordet "djur",
//     inga klubbträd och inga svarta siluetter
// Måtten: 880 enheter breda och högst 603 höga, så att skalan på sidan är 493 / 880 = 0,560 (LEVERANSGUIDE-KEMI-TILLAGG §4):
// all text minst 22 enheter, alltså minst 12,3 px på sidan.
// Varje del som kontrollen behöver bär ett data-attribut: vägens delar data-led (huvudvägen i ordning), data-gren och
// data-langsam; hinder (träd, moln, djur, svamp …) data-hinder="x0 y0 x1 y1"; noder som vägen passerar genom (molnen,
// havet, fjället) data-nod; etiketterna data-etikett och cirklarna data-steg. kontroll() räknar ur den skrivna filen.
'use strict';
const { INK, SIGN, FONT, r2 } = require('./lib-svg-bokstav.js');

const W = 880, H = 600;
const TEXT = 22, SIFFRA = 22, RAD = 27, CR = 16;       // etikett, siffra i cirkeln, radavstånd, cirkelns radie
// kvävets blå är CPK:s #3050F8 dämpad till en mörkare, mindre skarp ton (Joachim 2026-12-22)
const VAG = { vatten: '#2f6f9f', kol: '#303030', kvave: '#3a4fb0', fosfor: '#FF8000' };
// mörkare ton för långsamma flöden: vattnets ur förslaget (#1f4f73), de andra samma färg × 0,65
const mork = h => '#' + [1, 3, 5].map(i => Math.round(parseInt(h.slice(i, i + 2), 16) * 0.65).toString(16).padStart(2, '0')).join('');
const MORK = { vatten: '#1f4f73', kol: mork(VAG.kol), kvave: mork(VAG.kvave), fosfor: mork(VAG.fosfor) };
// förslagets färger (landskapet, träden, molnen) och orderns (väg, cirklar, text, sol)
const F = {
  himmel: ['#e4eef3', '#f6f4ec'], hav: ['#9dbfd4', '#6f9bb8'], berg: ['#b9c2b5', '#8f9d8c'], halo: '#f3dc8a', sol: '#e8c547',
  jord: ['#a88560', '#94714e', '#b9966f'], porer: ['#8aa9b8', '#b39a76', '#a88c68'], grund: '#d6d2c8', gyta: '#1f4f73',
  gras: '#5f8a4e', vattendrag: '#7fa8c2', vag: '#e8f1f6', stam: '#6b4f35', gran: ['#3f6b48', '#4c7a52'],
  lov: ['#7fa065', '#6e9458', '#86a86c'], moln: ['#ffffff', '#c3ced2'], regnmoln: ['#dde3e5', '#9fadb2'], snö: '#fff', regn: '#9dbfd4',
  cirkel: SIGN, text: INK, vit: '#ffffff', ljus: '#f6f4ec',
};
const PALETT = new Set([...Object.values(F).flat(), ...Object.values(VAG), ...Object.values(MORK), '#ffffff', '#fff', 'none'].map(s => s.toLowerCase()));

// ---------- landskapets geometri ----------
// GY markytan i låglandet, SY havsytan, HB havsbotten, BY berggrundens överkant på land, KX kusten (havets vänstra kant).
const G = { GY: 340, SY: 376, HB: 530, BY: 480, KX: 660, KL: 610, GW: 412 };   // KL: där låglandet slutar och kusten börjar
// Djupare jord (Joachim 2026-12-22): i kvävets och fosforns bilder (h3-c2, h3-d1), där det mesta händer i jorden, ligger
// grundvattenytan och berggrunden DJUP enheter längre ner, så att jordlagret rymmer fyra textrader i stället för två.
const DJUP = 50;
const FJALL = [[0, 340], [0, 240], [42, 196], [73, 220], [111, 146], [158, 226], [179, 214], [211, 340]];
const SJO = { x0: 226, x1: 312, botten: 390 };
const HAV = [G.KX, G.SY, W, G.HB];
// markytans höjd vid x (fjället, låglandet, kusten): kontrollen ser efter att ingen väg går genom luften
function markyta(x) {
  let y = G.GY;
  for (let i = 0; i < FJALL.length - 1; i++) { const [x1, y1] = FJALL[i], [x2, y2] = FJALL[i + 1]; if (x >= x1 && x <= x2 && x2 > x1) y = Math.min(y, y1 + (y2 - y1) * (x - x1) / (x2 - x1)); }
  if (x > G.KL && x <= G.KX) y = G.GY + 4 + (x - G.KL) * (G.SY - G.GY - 4) / (G.KX - G.KL);
  if (x > G.KX) y = G.SY;
  return y;
}

// ---------- defs: toningar och kornmönster, id med prefix (flera bilder kan stå på samma sida) ----------
function defs(p) {
  const lin = (id, [a, b]) => `    <linearGradient id="${p}-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>\n`;
  const korn = (id, [bas, k1, k2], r1, r) => `    <pattern id="${p}-${id}" width="16" height="12" patternUnits="userSpaceOnUse"><rect width="16" height="12" fill="${bas}"/><circle cx="4" cy="4" r="${r1}" fill="${k1}"/><circle cx="12" cy="9" r="${r}" fill="${k2}"/></pattern>\n`;
  return '  <defs>\n' + lin('himmel', F.himmel) + lin('hav', F.hav) + lin('berg', F.berg) + korn('jord', F.jord, 1.5, 1.7) + korn('porer', F.porer, 1.8, 2) + '  </defs>\n';
}

// ---------- landskapet (samma i alla kretsloppsbilder) ----------
// Himlen och berggrunden går till 603 (största höjden), så att landskapet är tecken för tecken lika i alla höjder.
// Ger { bak, hav }: bak ritas först, havet efter det som ska ligga under ytan.
function landskap(p, o = {}) {
  const D = o.djupJord ? DJUP : 0, { GY, SY, HB, KX, KL } = G, BY = G.BY + D, GW = G.GW + D;
  const yta = `M0 ${GY} C150 ${GY - 4} 260 ${GY + 4} 380 ${GY} C460 ${GY - 3} 560 ${GY - 2} ${KL} ${GY + 4} L${KX} ${SY}`;
  const gw = `M0 ${GW} C150 ${GW - 4} 300 ${GW} 420 ${GW - 2} C500 ${GW - 3} 570 ${GW} ${KX} ${GW + 22}`;
  let s = `  <g data-landskap="1">\n`;
  s += `  <rect width="${W}" height="603" fill="url(#${p}-himmel)"/>\n`;
  s += `  <circle cx="40" cy="40" r="29" fill="${F.halo}" opacity="0.45"/>\n  <circle cx="40" cy="40" r="20" fill="${F.sol}" data-del="sol"/>\n`;
  // fjället (bara till vänster), med snö på topparna
  s += `  <path d="M${FJALL.map(q => q.join(' ')).join(' L')}Z" fill="url(#${p}-berg)" data-nod="fjall" data-hinder-ej="1"/>\n`;
  s += `  <path d="M94 167 L111 146 L129 169 L119 166 L111 173 L103 166Z" fill="${F.snö}"/>\n  <path d="M32 206 L42 196 L54 208 L47 205 L42 211Z" fill="${F.snö}"/>\n`;
  // berggrunden, jorden ovanför grundvattenytan, grundvattnet som vattenfyllda porer, grundvattenytan streckad
  s += `  <path d="M0 ${BY} H${KL} L${KX} ${HB} H${W} V603 H0Z" fill="${F.grund}" data-lager="berggrund"/>\n`;
  s += `  <path d="${yta} L${KX} ${HB} L${KL} ${BY} H0Z" fill="url(#${p}-jord)" data-lager="jord"/>\n`;
  s += `  <path d="${gw} L${KX} ${HB} L${KL} ${BY} H0Z" fill="url(#${p}-porer)" data-lager="grundvatten"/>\n`;
  s += `  <path d="${gw}" fill="none" stroke="${F.gyta}" stroke-width="1.5" stroke-dasharray="6 5" data-del="grundvattenyta"/>\n`;
  s += `  <path d="${yta}" fill="none" stroke="${F.gras}" stroke-width="5" stroke-linecap="round" data-del="markyta"/>\n`;
  // sjön i låglandet (inte under fjället), bäcken från fjället och ån till havet
  const { x0, x1, botten } = SJO;
  s += `  <path d="M${x0} ${GY + 1} C${x0 + 20} ${botten} ${x1 - 20} ${botten} ${x1} ${GY} C${x1 - 40} ${GY - 2} ${x0 + 40} ${GY - 2} ${x0} ${GY + 1}Z" fill="url(#${p}-hav)" stroke="${F.hav[1]}" stroke-width="1" data-del="sjo"/>\n`;
  s += `  <path d="M196 318 C206 330 214 338 ${x0} ${GY + 1}" fill="none" stroke="${F.vattendrag}" stroke-width="4" stroke-linecap="round" data-del="back"/>\n`;
  s += `  <path d="M${x1} ${GY} C420 ${GY - 2} 540 ${GY} ${KL} ${GY + 5} L${KX - 2} ${SY}" fill="none" stroke="${F.vattendrag}" stroke-width="5" stroke-linecap="round" data-del="a"/>\n`;
  s += '  </g>\n';
  const hav = `  <g data-landskap="hav">\n  <path d="M${KX} ${SY} H${W} V${HB} H${KX}Z" fill="url(#${p}-hav)" data-hav="${HAV.join(' ')}" data-nod="hav"/>\n` +
    `  <path d="M${KX + 22} ${SY + 14} q10 -4 20 0 t20 0 M${KX + 102} ${SY + 26} q10 -4 20 0 t20 0 M${KX + 182} ${SY + 16} q10 -4 20 0 t20 0" fill="none" stroke="${F.vag}" stroke-width="2" stroke-linecap="round"/>\n  </g>\n`;
  return { bak: s, hav };
}

// ---------- organismer och föremål ----------
const hind = (x0, y0, x1, y1) => `data-hinder="${r2(x0)} ${r2(y0)} ${r2(x1)} ${r2(y1)}"`;
// gran: stam och två våningar barr i två toner (h = höjden från marken till toppen)
function gran(x, yb, h = 92, tag = '') {
  const k = h / 92, P = pts => pts.map(([dx, dy]) => `${r2(x + dx * k)} ${r2(yb + dy * k)}`).join(' L');
  return `  <g data-del="gran" ${hind(x - 28 * k, yb - h, x + 28 * k, yb)} ${tag}>\n  <rect x="${r2(x - 3 * k)}" y="${r2(yb - 30 * k)}" width="${r2(6 * k)}" height="${r2(30 * k)}" fill="${F.stam}"/>\n` +
    `  <path d="M${P([[0, -60], [28, -20], [-28, -20]])}Z" fill="${F.gran[0]}"/>\n  <path d="M${P([[0, -92], [22, -50], [-22, -50]])}Z" fill="${F.gran[1]}"/>\n  </g>\n`;
}
// lövträd: stam och tre kronor i tre toner
function lovtrad(x, yb, s = 1, tag = '') {
  const c = (dx, dy, r, f) => `  <circle cx="${r2(x + dx * s)}" cy="${r2(yb + dy * s)}" r="${r2(r * s)}" fill="${f}"/>\n`;
  return `  <g data-del="lovtrad" ${hind(x - 34 * s, yb - 97 * s, x + 34 * s, yb)} ${tag}>\n  <rect x="${r2(x - 4 * s)}" y="${r2(yb - 48 * s)}" width="${r2(8 * s)}" height="${r2(48 * s)}" fill="${F.stam}"/>\n` +
    c(-13, -56, 21, F.lov[0]) + c(11, -62, 23, F.lov[1]) + c(0, -78, 19, F.lov[2]) + '  </g>\n';
}
// planta med rötter i jorden (rötterna ljusa mot den bruna jorden)
function planta(x, yb, s = 1, tag = '') {
  const L = (dx, dy, rx, ry, v, f) => `  <ellipse cx="${r2(x + dx * s)}" cy="${r2(yb + dy * s)}" rx="${r2(rx * s)}" ry="${r2(ry * s)}" transform="rotate(${v} ${r2(x + dx * s)} ${r2(yb + dy * s)})" fill="${f}"/>\n`;
  return `  <g data-del="planta" ${hind(x - 24 * s, yb - 46 * s, x + 24 * s, yb)} data-nodruta="${r2(x - 24 * s)} ${r2(yb - 46 * s)} ${r2(x + 24 * s)} ${r2(yb + 24 * s)}" ${tag}>\n` +
    `  <path d="M${r2(x)} ${r2(yb)} l${r2(-10 * s)} ${r2(18 * s)} M${r2(x)} ${r2(yb)} l${r2(2 * s)} ${r2(22 * s)} M${r2(x)} ${r2(yb)} l${r2(11 * s)} ${r2(16 * s)}" fill="none" stroke="${F.ljus}" stroke-width="${r2(1.8 * s)}" stroke-linecap="round" data-del="rotter"/>\n` +
    `  <path d="M${r2(x)} ${r2(yb)} V${r2(yb - 38 * s)}" stroke="${F.lov[1]}" stroke-width="${r2(3 * s)}" stroke-linecap="round"/>\n` +
    L(-11, -16, 12, 6, -30, F.lov[1]) + L(11, -24, 12, 6, 30, F.lov[0]) + L(-9, -34, 10, 5, -40, F.lov[2]) + L(8, -40, 9, 5, 40, F.lov[1]) + '  </g>\n';
}
// ko som betar (huvudet nere vid marken), vänd åt höger (v = 1) eller vänster (v = -1); yb fötterna
function ko(x, yb, v = 1, s = 1, tag = '') {
  const b = 'stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"';
  let k = `  <g data-del="ko" ${v > 0 ? hind(x - 66 * s, yb - 80 * s, x + 70 * s, yb) : hind(x - 70 * s, yb - 80 * s, x + 66 * s, yb)} ${tag}>\n  <g transform="translate(${r2(x)} ${r2(yb)}) scale(${r2(v * s)} ${r2(s)})">\n`;
  // svans, ben med klövar, kropp med fläckar, juver
  k += `  <path d="M-52 -66 C-62 -58 -62 -40 -60 -26" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>\n  <path d="M-63 -28 l3 9 l4 -9Z" fill="${F.stam}"/>\n`;
  [[-44, -36], [-30, -36], [18, -36], [32, -36]].forEach(([dx, dy]) => { k += `  <rect x="${dx}" y="${dy}" width="10" height="36" rx="2" fill="${F.ljus}" ${b}/>\n  <rect x="${dx + 1}" y="-6" width="8" height="5" fill="${F.stam}"/>\n`; });
  k += `  <path d="M-20 -32 C-20 -22 -6 -22 -6 -32Z" fill="${F.jord[2]}" ${b}/>\n`;
  k += `  <rect x="-54" y="-76" width="100" height="46" rx="17" fill="${F.ljus}" ${b}/>\n`;
  k += `  <path d="M-30 -76 C-24 -62 -8 -64 -4 -76Z M8 -56 C16 -66 32 -64 30 -50 C26 -42 12 -42 8 -56Z M-48 -52 C-40 -56 -32 -48 -38 -40 C-44 -36 -50 -42 -48 -52Z" fill="${F.stam}"/>\n`;
  // hals och huvud, sänkt mot marken: huvudet en avlång form snett nedåt, mulen bred
  k += `  <path d="M36 -74 C48 -72 56 -62 60 -50 L52 -36 C46 -44 40 -46 34 -44Z" fill="${F.ljus}" ${b}/>\n`;
  k += `  <g transform="translate(60 -30) rotate(-24)">\n  <rect x="-12" y="-24" width="26" height="42" rx="11" fill="${F.ljus}" ${b}/>\n  <rect x="-13" y="8" width="28" height="16" rx="8" fill="${F.jord[2]}" ${b}/>\n` +
    `  <circle cx="-4" cy="16" r="1.8" fill="${INK}"/>\n  <circle cx="7" cy="16" r="1.8" fill="${INK}"/>\n  <circle cx="7" cy="-10" r="2.4" fill="${INK}"/>\n` +
    `  <path d="M-10 -20 C-22 -24 -28 -20 -26 -14 C-20 -14 -14 -16 -10 -16Z" fill="${F.ljus}" ${b}/>\n  <path d="M2 -24 C2 -32 8 -36 12 -34" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>\n  </g>\n`;
  return k + '  </g>\n  </g>\n';
}
// svamp på marken med svamptrådar i jorden
function svamp(x, yb, s = 1, tag = '') {
  const P = (d) => d.replace(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g, (_, a, c) => `${r2(x + a * s)} ${r2(yb + c * s)}`);
  let k = `  <g data-del="svamp" ${hind(x - 30 * s, yb - 46 * s, x + 46 * s, yb)} data-nodruta="${r2(x - 58 * s)} ${r2(yb - 46 * s)} ${r2(x + 46 * s)} ${r2(yb + 46 * s)}" ${tag}>\n`;
  k += `  <path d="${P('M-4,0 C-30,12 -46,8 -56,22 M2,0 C10,16 30,14 40,28 M0,2 C-4,20 6,30 -2,44')}" fill="none" stroke="${F.ljus}" stroke-width="1.6" stroke-linecap="round" data-del="svamptradar"/>\n`;
  k += `  <path d="${P('M-6,0 C-5,-12 -5,-22 -4,-28 L4,-28 C5,-22 5,-12 6,0Z')}" fill="${F.ljus}" stroke="${INK}" stroke-width="1.6"/>\n`;
  k += `  <path d="${P('M-28,-26 C-26,-46 26,-46 28,-26 C14,-22 -14,-22 -28,-26Z')}" fill="${F.stam}" stroke="${INK}" stroke-width="1.6"/>\n`;
  k += `  <circle cx="${r2(x - 10 * s)}" cy="${r2(yb - 35 * s)}" r="${r2(3 * s)}" fill="${F.ljus}"/>\n  <circle cx="${r2(x + 9 * s)}" cy="${r2(yb - 38 * s)}" r="${r2(2.4 * s)}" fill="${F.ljus}"/>\n`;
  // en mindre svamp bredvid
  k += `  <path d="${P('M25,0 L26,-14 L31,-14 L32,0Z')}" fill="${F.ljus}" stroke="${INK}" stroke-width="1.4"/>\n  <path d="${P('M16,-12 C18,-26 40,-26 42,-12 C34,-10 24,-10 16,-12Z')}" fill="${F.stam}" stroke="${INK}" stroke-width="1.4"/>\n`;
  return k + '  </g>\n';
}
// moln: vitt (bildas) eller grått (regnar); x, y är molnets övre vänstra hörn, s skalan (bredd ≈ 150 s)
function moln(x, y, s = 1, gra = false, tag = '') {
  const [f, k] = gra ? F.regnmoln : F.moln, P = (d) => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_, a, c) => `${r2(x + a * s)} ${r2(y + c * s)}`);
  return `  <path d="${P('M20 66 C4 66 -4 52 6 40 C2 22 24 12 38 22 C46 2 80 0 90 20 C106 10 130 22 126 40 C144 42 146 66 126 66Z')}" fill="${f}" stroke="${k}" stroke-width="1.5" data-del="moln" data-nod="${gra ? 'regnmoln' : 'moln'}" ${hind(x - 4 * s, y, x + 146 * s, y + 66 * s)} ${tag}/>\n`;
}

// ---------- vägen ----------
// En del av vägen ges som kommandon [['M', x, y], ['C', x1, y1, x2, y2, x, y], ['Q', x1, y1, x, y], ['L', x, y]] med
// absoluta koordinater. Slutpunkten är pilspetsen: strecket kortas så mycket som spetsen är lång (sista kommandot delas).
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
function punkt(start, c, t) {
  if (c[0] === 'L') return lerp(start, [c[1], c[2]], t);
  if (c[0] === 'Q') { const p1 = [c[1], c[2]], p2 = [c[3], c[4]]; return lerp(lerp(start, p1, t), lerp(p1, p2, t), t); }
  const p1 = [c[1], c[2]], p2 = [c[3], c[4]], p3 = [c[5], c[6]], a = lerp(start, p1, t), b = lerp(p1, p2, t), d = lerp(p2, p3, t);
  return lerp(lerp(a, b, t), lerp(b, d, t), t);
}
// första delen [0, t] av ett kommando (de Casteljau)
function dela(start, c, t) {
  if (c[0] === 'L') return ['L', ...lerp(start, [c[1], c[2]], t)];
  if (c[0] === 'Q') { const p1 = [c[1], c[2]], p2 = [c[3], c[4]], a = lerp(start, p1, t), b = lerp(p1, p2, t); return ['Q', ...a, ...lerp(a, b, t)]; }
  const p1 = [c[1], c[2]], p2 = [c[3], c[4]], p3 = [c[5], c[6]], a = lerp(start, p1, t), b = lerp(p1, p2, t), d = lerp(p2, p3, t), ab = lerp(a, b, t), bd = lerp(b, d, t);
  return ['C', ...a, ...ab, ...lerp(ab, bd, t)];
}
const ande = c => c[0] === 'L' ? [c[1], c[2]] : c[0] === 'Q' ? [c[3], c[4]] : [c[5], c[6]];
function sampla(cmds, n = 40) {
  const ut = []; let p = [cmds[0][1], cmds[0][2]]; ut.push(p);
  for (const c of cmds.slice(1)) { for (let i = 1; i <= n; i++) ut.push(punkt(p, c, i / n)); p = ande(c); }
  return ut;
}
const dstr = cmds => cmds.map(c => c[0] + c.slice(1).map(r2).join(' ')).join(' ');
// spetsens mått efter streckets bredd
const spets = b => ({ L: b * 2.4 + 6, B: b * 1.35 + 4 });
// led(cmds, farg, bredd, attr, o): strecket och spetsen (o.pil = false: utan spets; o.streck: streckat; o.opacitet)
function led(cmds, farg, bredd, attr = '', o = {}) {
  const sist = cmds[cmds.length - 1], fore = cmds.length > 1 ? (cmds.length > 2 ? ande(cmds[cmds.length - 2]) : [cmds[0][1], cmds[0][2]]) : null;
  const tip = ande(sist), extra = (o.streck ? ` stroke-dasharray="${o.streck}"` : '') + (o.opacitet ? ` opacity="${o.opacitet}"` : '');
  if (o.pil === false) return `  <path d="${dstr(cmds)}" fill="none" stroke="${farg}" stroke-width="${bredd}" stroke-linecap="round" stroke-linejoin="round"${extra} ${attr}/>\n`;
  const { L, B } = spets(bredd);
  // t där sträckan från t till 1 är L
  const n = 200, pts = Array.from({ length: n + 1 }, (_, i) => punkt(fore, sist, i / n));
  let acc = 0, t = 0;
  for (let i = n; i > 0; i--) { acc += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (acc >= L) { t = (i - 1) / n; break; } }
  const kort = [...cmds.slice(0, -1), dela(fore, sist, t)], bas = punkt(fore, sist, t);
  const ux = (tip[0] - bas[0]) / Math.hypot(tip[0] - bas[0], tip[1] - bas[1]), uy = (tip[1] - bas[1]) / Math.hypot(tip[0] - bas[0], tip[1] - bas[1]);
  // basen lite bakom strecket, så att strecket inte syns vid sidan av spetsen
  const bx = bas[0] + ux * 1, by = bas[1] + uy * 1;
  const poly = [tip, [bx - uy * B, by + ux * B], [bx + uy * B, by - ux * B]].map(q => q.map(r2).join(',')).join(' ');
  return `  <path d="${dstr(kort)}" fill="none" stroke="${farg}" stroke-width="${bredd}" stroke-linecap="${o.streck ? 'butt' : 'round'}" stroke-linejoin="round"${extra} ${attr} data-spets="${r2(tip[0])} ${r2(tip[1])}"/>\n` +
    `  <polygon points="${poly}" fill="${farg}"${o.opacitet ? ` opacity="${o.opacitet}"` : ''} data-pilspets="1"/>\n`;
}
// huvudvägens k:te del (tjock), en gren (tunnare, samma färg), ett långsamt flöde (tunnare, streckat, mörkare)
const BRED = 9, GREN = 5, LANGSAM = 4;
const vag = (amne) => ({
  del: (k, cmds, attr = '', o = {}) => led(cmds, VAG[amne], o.bredd || BRED, `data-led="${k}" data-amne="${amne}" ${attr}`, o),
  parallell: (k, cmds, attr = '', o = {}) => led(cmds, VAG[amne], o.bredd || BRED, `data-parallell="${k}" data-amne="${amne}" ${attr}`, o),
  // en långsam del av själva huvudvägen (sediment som blir berg): tunnare, streckad, mörkare
  langsamDel: (k, cmds, attr = '', o = {}) => led(cmds, MORK[amne], o.bredd || LANGSAM, `data-led="${k}" data-tunn="1" data-langsam="${o.namn || 'berg'}" data-amne="${amne}" ${attr}`, Object.assign({ streck: '10 7' }, o)),
  genvag: (cmds, attr = '', o = {}) => led(cmds, VAG[amne], o.bredd || BRED, `data-genvag="1" data-amne="${amne}" ${attr}`, o),
  gren: (namn, cmds, attr = '', o = {}) => led(cmds, VAG[amne], o.bredd || GREN, `data-gren="${namn}" data-amne="${amne}" ${attr}`, o),
  langsam: (namn, cmds, attr = '', o = {}) => led(cmds, MORK[amne], o.bredd || LANGSAM, `data-langsam="${namn}" data-amne="${amne}" ${attr}`, Object.assign({ streck: '10 7' }, o)),
});

// ---------- siffror och etiketter ----------
const etikett = (x, y, t, o = {}) => `  <text x="${r2(x)}" y="${r2(y)}" fill="${o.vit ? F.vit : F.text}" font-size="${o.fs || TEXT}" text-anchor="${o.anchor || 'start'}" ${FONT}${o.kursiv ? ' font-style="italic"' : ''}${o.fet ? ' font-weight="bold"' : ''} data-etikett="1">${t}</text>\n`;
// steg n: cirkeln vid (cx, cy), raderna till höger (sida 'h') eller vänster ('v') om den, eller under ('u')
function steg(n, cx, cy, rader, sida = 'h', o = {}) {
  let s = `  <g data-steg-grupp="${n}">\n  <circle cx="${r2(cx)}" cy="${r2(cy)}" r="${CR}" fill="${F.cirkel}" data-steg="${n}"/>\n` +
    `  <text x="${r2(cx)}" y="${r2(cy + 7.6)}" fill="${F.vit}" font-size="${SIFFRA}" font-weight="bold" text-anchor="middle" ${FONT} data-siffra="${n}">${n}</text>\n`;
  [].concat(rader).forEach((r, i) => {
    const t = typeof r === 'object' ? r.t : r, x = sida === 'h' ? cx + CR + 7 : sida === 'v' ? cx - CR - 7 : cx, y = sida === 'u' ? cy + CR + 22 + i * RAD : cy + 8 + i * RAD;
    s += etikett(x, y, t, Object.assign({ anchor: sida === 'h' ? 'start' : sida === 'v' ? 'end' : 'middle' }, o, typeof r === 'object' ? r.o : {}));
  });
  return s + '  </g>\n';
}

// ---------- Kolets snabba kretslopp (k1-a10 och h3-b2): samma kod i båda verktygen ----------
// Grundfigur (KOMPONENTER 9.3): grupperna atmosfar, vaxt, djur, mark, pilar, utpil och den tomma geologisk-slinga.
// Huvudvägen: atmosfären → fotosyntes → trädet → näringskedja → kon → (döda rester) → svampen → nedbrytning → atmosfären.
// Grenar (tunnare): cellandning från trädet och från kon, döda blad från trädet till svampen. utpil (o.utpil): en blek,
// streckad början på den långsamma vägen ner i berggrunden, som delkapitel 3 (fossila bränslen) bygger vidare på.
function kolSnabb(p, o = {}) {
  const L = landskap(p, { hojd: o.hojd }), V = vag('kol'), { GY } = G;
  let s = defs(p) + `  <g id="landskap">\n` + L.bak + L.hav + '  </g>\n';
  s += `  <g id="atmosfar">\n` + etikett(470, 44, 'atmosfären', { anchor: 'middle', fet: true }) + etikett(470, 71, 'koldioxid', { anchor: 'middle', kursiv: true }) + '  </g>\n';
  s += `  <g id="vaxt">\n` + lovtrad(362, GY, 1.45, 'data-nod="trad"') + etikett(362, GY + 38, 'växt', { anchor: 'middle', fet: true }) + '  </g>\n';
  s += `  <g id="djur">\n` + ko(502, GY + 1, -1, 0.9, 'data-nod="ko"') + etikett(474, GY + 38, 'djur', { anchor: 'middle', fet: true }) + '  </g>\n';
  s += `  <g id="mark">\n` + svamp(592, GY + 4, 0.9, 'data-nod="svamp"') + etikett(648, GY + 38, 'nedbrytare', { anchor: 'end', fet: true }) + etikett(648, GY + 65, 'svamp och bakterier', { anchor: 'end', kursiv: true }) + '  </g>\n';
  s += '  <g id="pilar">\n';
  s += V.del(1, [['M', 268, 128], ['C', 280, 168, 296, 200, 322, 232]], 'data-via="trad"') + etikett(262, 186, 'fotosyntes', { anchor: 'end', kursiv: true });
  s += V.del(2, [['M', 410, 274], ['C', 426, 276, 440, 282, 454, 292]], 'data-via="ko"') + etikett(488, 234, 'näringskedja', { anchor: 'middle', kursiv: true });
  s += V.del(3, [['M', 556, 318], ['C', 560, 328, 566, 340, 572, 350]], 'data-via="svamp"');
  s += V.del(4, [['M', 616, 300], ['C', 690, 298, 770, 290, 782, 222], ['C', 794, 150, 740, 102, 600, 100], ['C', 480, 98, 380, 98, 324, 104], ['C', 298, 106, 278, 112, 268, 128]]);
  s += etikett(650, 326, 'nedbrytning', { anchor: 'start', kursiv: true });
  s += V.gren('cellandning-vaxt', [['M', 376, 200], ['C', 382, 166, 388, 138, 394, 110]]) + etikett(408, 164, 'cellandning', { anchor: 'start', kursiv: true });
  s += V.gren('cellandning-djur', [['M', 554, 282], ['C', 570, 230, 582, 170, 592, 108]]) + etikett(606, 208, 'cellandning', { anchor: 'start', kursiv: true });
  s += '  </g>\n';
  s += `  <g id="utpil">\n` + (o.utpil === false ? '' : led([['M', 640, GY + 76], ['C', 644, 460, 648, 504, 652, 548]], MORK.kol, LANGSAM, 'data-langsam="utpil" data-amne="kol"', { streck: '10 7', opacitet: 0.45 })) + '  </g>\n';
  s += `  <g id="geologisk-slinga"><!-- reserverad: delkapitel 3 lägger sin del här, i berggrunden under utpilen --></g>\n`;
  return s;
}

// ---------- kontroll, räknad ur den skrivna filen ----------
// o: { amne, steg: n, slinga: true|'kedja', hav: true (vit text på havet), luft: false (ingen väg i luften), landskap: true }
function attrs(tag) { const a = {}; for (const m of tag.matchAll(/([\w-]+)="([^"]*)"/g)) a[m[1]] = m[2]; return a; }
function banaPunkter(d) {
  const cmds = [], tok = d.match(/[MLCQ]|-?\d*\.?\d+/g); let i = 0, c = null;
  while (i < tok.length) { if (/[MLCQ]/.test(tok[i])) c = tok[i++]; const n = { M: 2, L: 2, Q: 4, C: 6 }[c]; cmds.push([c, ...tok.slice(i, i + n).map(Number)]); i += n; if (c === 'M') c = 'L'; }
  return sampla(cmds, 30);
}
const textBredd = (t, fs) => [...t.replace(/<[^>]+>/g, '')].length * fs * 0.55;
function kontroll(s, o) {
  const ut = [], kolla = (namn, ok, info) => ut.push({ namn, ok: !!ok, info });
  const vb = s.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/), w = +vb[1], h = +vb[2], k = Math.min(493 / w, 338 / h);
  kolla('mått och skala', w === W && h <= 603, `${w} × ${h}, skala ${r2(k)} på sidan`);
  const fs = [...s.matchAll(/<text\b[^>]*font-size="([\d.]+)"/g)].map(m => +m[1]), min = Math.min(...fs);
  kolla('minsta text', min * k >= 12, `${min} enheter × ${r2(k)} = ${r2(min * k)} px (krav 12)`);
  const st = [...new Set([...s.matchAll(/data-steg="(\d+)"/g)].map(m => +m[1]))].sort((a, b) => a - b).join(',');
  kolla('stegen', st === Array.from({ length: o.steg }, (_, i) => i + 1).join(','), `steg ${st || '–'}`);
  // vägen: färgen per kretslopp, huvudvägen tjock, grenar tunnare, långsamma streckade i mörkare ton
  const delar = [...s.matchAll(/<path\b[^>]*data-(?:led|gren|langsam|parallell|genvag)="[^"]*"[^>]*>/g)].map(m => attrs(m[0]));
  const tjock = a => (a['data-led'] && !a['data-tunn']) || a['data-parallell'] || a['data-genvag'];
  const huvud = delar.filter(a => a['data-led']).sort((a, b) => a['data-led'] - b['data-led']);
  const fargOk = delar.every(a => a.stroke === (a['data-langsam'] ? MORK[o.amne] : VAG[o.amne]));
  const bredd = delar.filter(tjock).every(a => +a['stroke-width'] >= 8 && +a['stroke-width'] <= 9) && delar.filter(a => !tjock(a)).every(a => +a['stroke-width'] < 8);
  const langsam = delar.filter(a => a['data-langsam']).every(a => a['stroke-dasharray']);
  kolla('vägens färg och bredd', huvud.length && fargOk && bredd && langsam, `${huvud.length} delar i huvudvägen, ${delar.length - huvud.length} andra; ${VAG[o.amne]} (långsamt ${MORK[o.amne]}), huvudvägen 8–9${huvud.some(a => a['data-tunn']) ? ' (ån tunnare)' : ''}, grenarna tunnare, de långsamma streckade`);
  // sammanhängande: varje dels spets är nästa dels början, eller båda ligger i samma nod (molnet, havet, fjället, trädet …)
  const noder = {}; for (const m of s.matchAll(/<[^>]*data-nod="([^"]+)"[^>]*>/g)) { const a = attrs(m[0]); const b = (a['data-nodruta'] || a['data-hinder'] || '').split(' ').map(Number); noder[m[1]] = b.length === 4 ? b : a['data-hav'] ? a['data-hav'].split(' ').map(Number) : null; }
  noder.fjall = noder.fjall || [0, 140, 211, 345];
  const inom = (q, b, m = 12) => b && q[0] >= b[0] - m && q[0] <= b[2] + m && q[1] >= b[1] - m && q[1] <= b[3] + m;
  const start = a => banaPunkter(a.d)[0], tip = a => a['data-spets'].split(' ').map(Number);
  const glapp = [];
  // den sista delen sluter slingan vid den första, eller vid den del som data-sluter anger (D1: fosforn går in i slingan)
  const n = huvud.length, sista = o.slinga === 'kedja' ? n - 1 : n, sluter = n && huvud.find(a => a['data-led'] === huvud[n - 1]['data-sluter']);
  for (let i = 0; i < sista; i++) {
    const a = huvud[i], b = i === n - 1 && sluter ? sluter : huvud[(i + 1) % n], p = tip(a), q = start(b), via = a['data-via'];
    const ok = Math.hypot(p[0] - q[0], p[1] - q[1]) <= 3 || (via && inom(p, noder[via]) && inom(q, noder[via]));
    if (!ok) glapp.push(`${a['data-led']}→${b['data-led']}${via ? ' (via ' + via + ')' : ''}`);
  }
  kolla(o.slinga === 'kedja' ? 'vägen är en sammanhängande kedja' : 'vägen är en sluten slinga', n >= 2 && !glapp.length, glapp.length ? 'glapp: ' + glapp.join(', ') : `${n} delar, ${o.slinga === 'kedja' ? 'från 1 till ' + n : sluter ? `1–${n}, den sista sluter slingan vid ${sluter['data-led']}` : 'den sista slutar där den första börjar'}`);
  // inga rutor med ordet "djur", inga svarta siluetter (stora fyllda former i textfärgen eller svart)
  const texter = [...s.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)].map(m => ({ a: attrs(m[1]), t: m[2].replace(/<[^>]+>/g, '') }));
  const rutor = [...s.matchAll(/<rect\b[^>]*>/g)].map(m => attrs(m[0])).filter(a => a.width && a.height && +a.width < w)
    .filter(r => texter.some(({ a }) => +a.x > +r.x && +a.x < +r.x + +r.width && +a.y > +r.y && +a.y < +r.y + +r.height));
  const djur = texter.filter(x => /\bdjur\b/.test(x.t) && !/äter|djur\s/.test(x.t)).length;
  kolla('ingen ruta med ordet djur', !rutor.length, `ingen text i en ruta${djur ? `; ordet djur bara som etikett (${djur})` : ''}`);
  const svart = [...s.matchAll(/<(path|ellipse|rect|polygon|circle)\b[^>]*fill="(#2d4a35|#000000|#000|black)"[^>]*>/gi)].map(m => attrs(m[0])).filter(a => !(a.r && +a.r <= 3));
  kolla('inga svarta siluetter', !svart.length, svart.length ? `${svart.length} mörka fyllda former` : 'mörkt bara i text, konturer och ögon');
  // palett
  const farg = [...s.matchAll(/(?:fill|stroke|stop-color)="([^"]+)"/g)].map(m => m[1].toLowerCase()).filter(f => !f.startsWith('url('));
  const utanfor = [...new Set(farg.filter(f => !PALETT.has(f)))];
  kolla('palett', !utanfor.length, utanfor.length ? 'utanför: ' + utanfor.join(', ') : `${new Set(farg).size} färger, alla ur ordern och förslaget`);
  // etiketter och cirklar: inte över vägen, hinder eller varandra, innanför bilden; vit på havet, annars #2d4a35
  const tr = (s.match(/<g transform="translate\(0 -([\d.]+)\)"/) || [0, 0])[1] * 1;
  const rutorT = [];
  for (const m of s.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const a = attrs(m[1]); if (a['data-siffra']) continue;
    const fz = +a['font-size'], x = +a.x, y = +a.y, b = textBredd(m[2], fz), x0 = a['text-anchor'] === 'middle' ? x - b / 2 : a['text-anchor'] === 'end' ? x - b : x;
    rutorT.push({ t: m[2].replace(/<[^>]+>/g, ''), b: [x0, y - 0.72 * fz, x0 + b, y + 0.2 * fz], fill: a.fill });
  }
  const cirklar = [...s.matchAll(/<circle\b[^>]*data-steg="(\d+)"[^>]*>/g)].map(m => { const a = attrs(m[0]); return { t: 'cirkel ' + m[1], b: [+a.cx - CR, +a.cy - CR, +a.cx + CR, +a.cy + CR] }; });
  const hinder = [...s.matchAll(/<[^>]*data-hinder="([^"]+)"[^>]*>/g)].map(m => { const a = attrs(m[0]); return { t: a['data-del'] || 'hinder', b: m[1].split(' ').map(Number) }; });
  const vagP = delar.flatMap(a => banaPunkter(a.d).map(q => ({ q, r: +a['stroke-width'] / 2 + 2, t: a['data-led'] ? 'vägen ' + a['data-led'] : 'grenen ' + (a['data-gren'] || a['data-langsam']) })))
    .concat([...s.matchAll(/<polygon\b[^>]*data-pilspets="1"[^>]*>/g)].flatMap(m => { const p = attrs(m[0]).points.split(' ').map(q => q.split(',').map(Number)); const c = [(p[0][0] + p[1][0] + p[2][0]) / 3, (p[0][1] + p[1][1] + p[2][1]) / 3]; return [...p, c].map(q => ({ q, r: 2, t: 'pilspets' })); }));
  const over = (a, b, m = 0) => a[0] < b[2] - m && a[2] > b[0] + m && a[1] < b[3] - m && a[3] > b[1] + m;
  const krock = [];
  const alla = [...rutorT, ...cirklar];
  alla.forEach((e, i) => {
    if (e.b[0] < 0 || e.b[2] > w || e.b[1] + tr < 0 || e.b[3] > h + tr) krock.push(`"${e.t}" utanför bilden`);
    for (const v of vagP) if (v.q[0] + v.r > e.b[0] && v.q[0] - v.r < e.b[2] && v.q[1] + v.r > e.b[1] && v.q[1] - v.r < e.b[3]) { krock.push(`"${e.t}" över ${v.t}`); break; }
    for (const hb of hinder) if (over(e.b, hb.b, 1)) { krock.push(`"${e.t}" över ${hb.t}`); break; }
    for (let j = i + 1; j < alla.length; j++) if (over(e.b, alla[j].b, 1)) krock.push(`"${e.t}" över "${alla[j].t}"`);
  });
  kolla('etiketterna fria', !krock.length, krock.length ? krock.slice(0, 6).join('; ') + (krock.length > 6 ? ` … (${krock.length})` : '') : `${rutorT.length} textrader och ${cirklar.length} cirklar fria från vägen, ${hinder.length} hinder och varandra`);
  if (o.landskap !== false) {
    const hv = HAV, ihav = e => (e.b[0] + e.b[2]) / 2 > hv[0] && (e.b[1] + e.b[3]) / 2 > hv[1] && (e.b[1] + e.b[3]) / 2 < hv[3];
    const fel = rutorT.filter(e => ihav(e) ? e.fill !== F.vit : e.fill !== F.text);
    kolla('etikettens färg', !fel.length, fel.length ? fel.map(e => e.t).join(', ') : 'vit på havet, annars #2d4a35');
  }
  if (o.luft === false) {
    const iLuft = delar.flatMap(a => banaPunkter(a.d)).filter(q => q[1] < markyta(q[0]) - 6);
    kolla('ingen väg genom luften', !iLuft.length && /ingen gas/.test(s), iLuft.length ? `${iLuft.length} punkter ovanför marken, t.ex. ${iLuft[0].map(Math.round).join(', ')}` : 'vägen går bara i marken, vattnet och berget; raden "ingen gas" står kvar');
  }
  return ut;
}

module.exports = { W, H, G, DJUP, F, VAG, MORK, PALETT, TEXT, SIFFRA, RAD, CR, BRED, GREN, LANGSAM, markyta, defs, landskap, gran, lovtrad, planta, ko, svamp, moln, hind,
  led, vag, etikett, steg, kolSnabb, kontroll, sampla };
