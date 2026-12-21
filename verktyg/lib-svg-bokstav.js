// lib-svg-bokstav.js – gemensamma SVG-primitiver och molekylmodellen i bokstavsstil (KOMPONENTER 9.5), delade av
// bilder-svg-*.js från och med Livets molekyler (2026-09-19). Lyft ordagrant ur bilder-svg-syror-estrar.js så att de tidigare
// bilderna byggs byte-identiskt (kontrollerat med git diff vid lyftet).
//
// Färgsignaler i strukturformlerna: syre #C0392B (delkapitel 4), kväve #3D6BA8 (delkapitel 6), grön ring #5a9668 runt den
// funktionella grupp som är bildens poäng (delkapitel 5, utvidgad i 6), gul markering #e8c547 på det som lämnar (L9, M3, M7).
'use strict';
const fs = require('fs'), path = require('path');
const INK = '#2d4a35', SIGN = '#5a9668', KOL = '#3a3a3a', SYRE = '#C0392B', KVAVE = '#3D6BA8', VATE = '#f5f0e4', VATSKA = '#a8c4d8', GRA = '#8A8A8A', GUL = '#e8c547';
const FONT = `font-family="Georgia, 'Times New Roman', serif"`;
const r2 = x => Math.round(x * 100) / 100;
const svg = (w, h, titel, inneh) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-labelledby="t">
  <title id="t">${titel}</title>
${inneh}</svg>
`;
const txt = (x, y, t, extra = '') => `  <text x="${r2(x)}" y="${r2(y)}" ${/fill=/.test(extra) ? '' : `fill="${INK}"`} ${/font-size=/.test(extra) ? '' : 'font-size="16"'} ${/text-anchor=/.test(extra) ? '' : 'text-anchor="middle"'} ${FONT} ${extra}>${t}</text>\n`;
// upphöjda siffror i laddningar (PO₄³⁻, Mg²⁺; Livets molekyler F, 2026-12-21)
const SUPT = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9' };
const SUBT = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9' };
// Index: tspan i 0.7em, så dy="0.3em" där är 0.21 em i textens storlek; tillbaka därför med -0.21em (till 2026-12-21
// -0.3em, och varje index lyfte resten av raden 0.09 em – Joachims order 2026-12-21, de nedsänkta siffrorna).
const sub = s => s.replace(/([₀-₉]+)([^₀-₉]*)/g, (_, ix, rest) => `<tspan font-size="0.7em" dy="0.3em">${[...ix].map(c => SUBT[c]).join('')}</tspan>` + (rest ? `<tspan dy="-0.21em">${rest}</tspan>` : ''));
// formel med syret i syrefärg: varje O-följd (med ev. H eller ⁻ efter) röd – C₂H₅OH → …<tspan>OH</tspan>, CH₃COOH → CH₃C<tspan>OOH</tspan>
// (tspan-baslinjen följs explicit: index 0.21 em ner, laddning 0.315 em upp i textens em, och återställs i nästa segment – tomma tspan ignoreras)
const formelO = s => {
  const seg = []; for (const c of s) { const typ = SUBT[c] ? 'sub' : /[⁺⁻]/.test(c) || SUPT[c] ? 'sup' : 'bas', t = SUBT[c] || SUPT[c] || (c === '⁻' ? '−' : c === '⁺' ? '+' : c), rod = /[O⁻]/.test(c) || (c === 'H' && seg.length && seg[seg.length - 1].rod && /O$/.test(seg[seg.length - 1].t));
    const f = seg[seg.length - 1]; if (f && f.typ === typ && f.rod === rod) { f.t += t; } else { seg.push({ typ, t, rod }); } }
  let dy = 0, ut = '';
  // mal och dy i textens em; en index- eller laddnings-tspan (0.7em) räknar dy i sin egen storlek, därav / 0.7 (2026-12-21)
  for (const x of seg) { const mal = x.typ === 'sub' ? 0.21 : x.typ === 'sup' ? -0.315 : 0, d = (mal - dy) / (x.typ !== 'bas' ? 0.7 : 1); dy = mal;
    ut += `<tspan${x.typ !== 'bas' ? ' font-size="0.7em"' : ''}${d ? ` dy="${r2(d)}em"` : ''}${x.rod ? ` fill="${SYRE}" data-o="1"` : ''}>${x.t}</tspan>`; }
  return ut + (dy ? `<tspan dy="${r2(-dy)}em">​</tspan>` : '');
};
// formel med syre rött och kväve blått (Livets molekyler: NH₂, CO(NH₂)₂)
const formelON = s => {
  const seg = []; for (const c of s) { const typ = SUBT[c] ? 'sub' : /[⁺⁻]/.test(c) || SUPT[c] ? 'sup' : 'bas', t = SUBT[c] || SUPT[c] || (c === '⁻' ? '−' : c === '⁺' ? '+' : c);
    const f = seg[seg.length - 1], farg = /[O⁻]/.test(c) || (c === 'H' && f && f.farg === 'O' && /O$/.test(f.t)) ? 'O' : c === 'N' ? 'N' : '';
    if (f && f.typ === typ && f.farg === farg) { f.t += t; } else { seg.push({ typ, t, farg }); } }
  let dy = 0, ut = '';
  // mal och dy i textens em; en index- eller laddnings-tspan (0.7em) räknar dy i sin egen storlek, därav / 0.7 (2026-12-21)
  for (const x of seg) { const mal = x.typ === 'sub' ? 0.21 : x.typ === 'sup' ? -0.315 : 0, d = (mal - dy) / (x.typ !== 'bas' ? 0.7 : 1); dy = mal;
    ut += `<tspan${x.typ !== 'bas' ? ' font-size="0.7em"' : ''}${d ? ` dy="${r2(d)}em"` : ''}${x.farg === 'O' ? ` fill="${SYRE}" data-o="1"` : x.farg === 'N' ? ` fill="${KVAVE}" data-n="1"` : ''}>${x.t}</tspan>`; }
  return ut + (dy ? `<tspan dy="${r2(-dy)}em">​</tspan>` : '');
};
const linje = (x1, y1, x2, y2, farg = INK, bredd = 2, extra = '') => `  <line x1="${r2(x1)}" y1="${r2(y1)}" x2="${r2(x2)}" y2="${r2(y2)}" stroke="${farg}" stroke-width="${bredd}" stroke-linecap="round" ${extra}/>\n`;
const cirkel = (x, y, r, fyll, kontur = INK, bredd = 1.2, extra = '') => `  <circle cx="${r2(x)}" cy="${r2(y)}" r="${r}" fill="${fyll}" stroke="${kontur}" stroke-width="${bredd}" ${extra}/>\n`;
const ellips = (x, y, rx, ry, extra = '') => `  <ellipse cx="${r2(x)}" cy="${r2(y)}" rx="${r2(rx)}" ry="${r2(ry)}" fill="none" stroke="${SIGN}" stroke-width="1.4" ${extra}/>\n`;
const rekt = (x, y, w, h, fyll, extra = '') => `  <rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" fill="${fyll}" ${extra}/>\n`;
const pil = (x1, y1, x2, y2, farg = INK, bredd = 2.5, extra = '') => {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, s = bredd * 4, bx = x2 - ux * s, by = y2 - uy * s;
  return `  <line x1="${r2(x1)}" y1="${r2(y1)}" x2="${r2(bx)}" y2="${r2(by)}" stroke="${farg}" stroke-width="${bredd}" stroke-linecap="round" ${extra}/>
  <polygon points="${r2(x2)},${r2(y2)} ${r2(bx - uy * s * 0.5)},${r2(by + ux * s * 0.5)} ${r2(bx + uy * s * 0.5)},${r2(by - ux * s * 0.5)}" fill="${farg}" ${extra}/>\n`;
};
// skrivare för en bildmapp: skriv(fil, w, h, titel, inneh) + räknare
function skrivare(UT) { fs.mkdirSync(UT, { recursive: true }); const S = { antal: 0 }; S.skriv = (fil, w, h, titel, inneh) => { fs.writeFileSync(path.join(UT, fil), svg(w, h, titel, inneh)); S.antal++; }; S.las = f => fs.readFileSync(path.join(UT, f), 'utf8'); return S; }

// ---------- bokstavsstil: molekyl som data (atomer {t, x, y, …}, bindningar {a, b, n, …}) ----------
const DX = 46, DY = 34, FS = 19, GAP = 7.2;
function molekyl() {
  const m = { atomer: [], bind: [] };
  m.atom = (t, x, y, extra = {}) => { m.atomer.push(Object.assign({ t, x, y }, extra)); return m.atomer.length - 1; };
  m.bond = (a, b, n = 1, extra = {}) => { m.bind.push(Object.assign({ a, b, n }, extra)); return m; };
  m.ta = (ix) => { // ta bort atomer (index) och deras bindningar
    const bort = new Set(ix); m.atomer = m.atomer.map((a, i) => bort.has(i) ? null : a); m.bind = m.bind.filter(b => !bort.has(b.a) && !bort.has(b.b)); return m;
  };
  return m;
}
function kedja(m, n, x0, y) { const ix = []; for (let i = 0; i < n; i++) { ix.push(m.atom('C', x0 + i * DX, y)); if (i) m.bond(ix[i - 1], ix[i]); } return ix; }
const H = (m, c, dx, dy, extra = {}) => { const a = m.atomer[c]; const i = m.atom('H', a.x + dx, a.y + dy, extra); m.bond(c, i, 1, extra); return i; };
const OH = (m, c, dx, dy, extra = {}) => { const a = m.atomer[c]; const o = m.atom('O', a.x + dx, a.y + dy, extra); m.bond(c, o, 1, extra); const h = m.atom('H', a.x + 2 * dx, a.y + 2 * dy, extra); m.bond(o, h, 1, extra); return [o, h]; };
const Odbl = (m, c, dx, dy, extra = {}) => { const a = m.atomer[c]; const o = m.atom('O', a.x + dx, a.y + dy, extra); m.bond(c, o, 2, extra); return o; };
const atomFarg = t => t === 'O' ? SYRE : t === 'N' ? KVAVE : INK;
function rita(m, o = {}) {
  const tag = o.tag || '', fs_ = o.fontsize || FS, farg = atomFarg;
  let s = '';
  for (const b of m.bind) {
    const A = m.atomer[b.a], B = m.atomer[b.b], dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
    const kA = A.t === 'H' ? 9 : 13, kB = B.t === 'H' ? 9 : 13;
    for (let j = 0; j < b.n; j++) { const o2 = (j - (b.n - 1) / 2) * GAP; s += linje(A.x + ux * kA + nx * o2, A.y + uy * kA + ny * o2, B.x - ux * kB + nx * o2, B.y - uy * kB + ny * o2, b.farg || INK, b.bredd || 2.2, `data-bind="${A.t}-${B.t}" ${b.mark ? `data-mark="${b.mark}"` : ''} ${b.streckad ? 'stroke-dasharray="4 3"' : ''} ${tag}`); }
  }
  for (const a of m.atomer) { if (!a) continue; if (a.bak) s += a.bak; s += txt(a.x, a.y + fs_ * 0.35, a.t, `font-size="${a.t === 'H' ? fs_ * 0.86 : fs_}" fill="${a.farg || farg(a.t)}" ${a.t !== 'H' ? 'font-weight="bold"' : ''} data-atom="${a.t}" ${a.mark ? `data-mark="${a.mark}"` : ''} ${tag}`); }
  return s;
}
// stub: ledig bindning som slutar i tomma intet (steg 2 i kondensationsbilderna)
const stub = (x, y, dx, dy, tag) => linje(x + dx * 0.3, y + dy * 0.3, x + dx * 0.8, y + dy * 0.8, GUL, 2.6, `data-stub="1" ${tag}`);
const rakna = m => ({ C: m.atomer.filter(a => a && a.t === 'C').length, H: m.atomer.filter(a => a && a.t === 'H').length, O: m.atomer.filter(a => a && a.t === 'O').length, N: m.atomer.filter(a => a && a.t === 'N').length });
const bindTal = (m, i) => m.bind.filter(b => b.a === i || b.b === i).reduce((s, b) => s + b.n, 0);
const grannar = (m, i) => m.bind.filter(b => b.a === i || b.b === i).map(b => b.a === i ? b.b : b.a);
const VALENS = { C: 4, O: 2, H: 1, N: 3 };
const valens = m => m.atomer.every((a, i) => !a || !(a.t in VALENS) || bindTal(m, i) === VALENS[a.t]);
// element ur en SVG-fil (för kontrollerna)
const element = (s, filter) => [...s.matchAll(/<(text|circle|line|rect|path|ellipse|polygon|tspan|g)\b([^>]*)>/g)].map(m => { const at = { _tag: m[1] }; for (const a of m[2].matchAll(/([a-z0-9-]+)="([^"]*)"/g)) at[a[1]] = a[2]; return at; }).filter(filter);
const antalAtom = (els, t) => els.filter(e => e['data-atom'] === t).length;


// ---------- beskärning (Joachim 2026-12-20; flyttad hit ur bilder-svg-syror-estrar.js 2026-12-21, används också av Livets molekyler): ingen tom yta över eller under innehållet ----------
// Höjden blir innehållets utsträckning plus MARG upptill och nertill, och innehållet flyttas upp med en yttre
// <g transform="translate(0 −y0)">, så att viewBox fortfarande börjar i 0 0 (bygg-bok.js läser måtten så); bredden är oförändrad. Utsträckningen räknas ur
// koordinaterna: text (y − 0,8 och + 0,25 teckenhöjd), cirkel, ellips, rektangel, linje, bana och polygon, med translate på g.
// (L9 undantogs till 2026-12-20, då den fick egna mått för textstorleken.)
const MARG = 12;
function utstrackning(s) {
  const tal = t => (t.match(/-?\d*\.?\d+(?:e-?\d+)?/g) || []).map(Number);
  const banaY = d => { const ys = []; let x = 0, y = 0; for (const [, c, arg] of d.matchAll(/([MLHVCSQTAZmlhvcsqtaz])([^MLHVCSQTAZmlhvcsqtaz]*)/g)) {
    if (/z/i.test(c)) continue; const a = tal(arg), C = c.toUpperCase(), rel = c !== C, n = { M: 2, L: 2, T: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, A: 7 }[C];
    for (let i = 0; i + n <= a.length; i += n) { const g = a.slice(i, i + n);
      if (C === 'H') x = rel ? x + g[0] : g[0]; else if (C === 'V') y = rel ? y + g[0] : g[0];
      else { const p = C === 'A' ? [[g[5], g[6]]] : Array.from({ length: n / 2 }, (_, k) => [g[2 * k], g[2 * k + 1]]);
        p.forEach(([, py]) => ys.push(rel ? y + py : py)); x = rel ? x + p[p.length - 1][0] : p[p.length - 1][0]; y = rel ? y + p[p.length - 1][1] : p[p.length - 1][1]; }
      ys.push(y); } } return ys; };
  let lo = Infinity, hi = -Infinity; const stack = [0];
  for (const [, sl, tag, at, sj] of s.matchAll(/<(\/?)(\w+)([^>]*?)(\/?)>/g)) {
    if (tag === 'g') { if (sl) stack.pop(); else { const t = at.match(/translate\(([-\d.]+)[ ,]+([-\d.]+)\)/); stack.push(stack[stack.length - 1] + (t ? +t[2] : 0)); if (sj) stack.pop(); } continue; }
    if (sl || ['svg', 'title', 'desc', 'defs', 'tspan', 'marker'].includes(tag)) continue;
    const A = Object.fromEntries([...at.matchAll(/([\w-]+)="([^"]*)"/g)].map(m => [m[1], m[2]])); let dy = stack[stack.length - 1], ys = [];
    if (tag === 'text') { const fs = parseFloat(A['font-size'] || '16'), y = +(A.y || 0); ys = [y - fs * 0.8, y + fs * 0.25]; }
    else if (tag === 'circle') ys = [+A.cy - +A.r, +A.cy + +A.r];
    else if (tag === 'ellipse') ys = [+A.cy - +A.ry, +A.cy + +A.ry];
    else if (tag === 'rect') ys = [+(A.y || 0), +(A.y || 0) + +A.height];
    else if (tag === 'line') ys = [+A.y1, +A.y2];
    else if (tag === 'path' && A.d) ys = banaY(A.d);
    else if (tag === 'polygon' || tag === 'polyline') ys = tal(A.points).filter((_, i) => i % 2);
    const t = A.transform && A.transform.match(/translate\(([-\d.]+)[ ,]+([-\d.]+)\)/); if (t) dy += +t[2];
    for (const v of ys) { lo = Math.min(lo, v + dy); hi = Math.max(hi, v + dy); }
  }
  return [lo, hi];
}
// Textstorleken på sidan (Joachim 2026-12-21, LEVERANSGUIDE-KEMI-TILLAGG §4): all text i figurerna, också atombokstäverna,
// minst 12 px på sidan vid 1366 × 768. Bilden visas i spaltens bredd (493 px) eller mindre, om den är så hög att bokens
// maxhöjd för figurer (0,45 × sidhöjden, 338 px) bestämmer: skalan k = min(493 / bredd, 338 / höjd), med höjden efter
// beskärningen nedan. Varje text under 12 / k (i figurens enheter, uppåt till halv enhet) höjs till den. Index och
// laddningar (tspan i 0.7em) är delar av en formel och följer textens storlek. (Till 2026-12-21: MINSTA per figur, mot
// k5-l8:s 8,6 px.) Uppmätt i boken med $S/fb/mat-figurer.js; spalten och maxhöjden är bokens vid 1366 × 768.
const SPALT = 493, MAXH = 338, KRAV = 12;
// textKrav(UT, valj): höj texten och beskär alla SVG-filer i UT som valj(filnamn) godtar; ger minsta font-size per fil.
function textKrav(UT, valj) {
const MINSTA = {};
for (const f of fs.readdirSync(UT).filter(valj)) {
  const p = path.join(UT, f), s = fs.readFileSync(p, 'utf8'), m = s.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  const [lo, hi] = utstrackning(s), h = Math.min(+m[2], Math.ceil(hi + MARG)) - Math.max(0, Math.floor(lo - MARG));
  const F = Math.ceil(2 * KRAV / Math.min(SPALT / +m[1], MAXH / h)) / 2; MINSTA[f] = F;
  fs.writeFileSync(p, s.replace(/<text\b[^>]*>/g, t => t.replace(/font-size="([\d.]+)"/, (m, v) => +v < F ? `font-size="${F}"` : m))
    .replace(/<tspan\b[^>]*font-size="(\d[\d.]*)"[^>]*>/g, t => t.replace(/font-size="([\d.]+)"/, (m, v) => +v < F ? `font-size="${F}"` : m)));
}
for (const f of fs.readdirSync(UT).filter(valj)) {
  const s = fs.readFileSync(path.join(UT, f), 'utf8'), m = s.match(/viewBox="0 0 ([\d.]+) ([\d.]+)" width="([\d.]+)" height="([\d.]+)"/);
  const [lo, hi] = utstrackning(s), y0 = Math.max(0, Math.floor(lo - MARG)), y1 = Math.min(+m[2], Math.ceil(hi + MARG));
  if (y0 === 0 && y1 === +m[2]) continue;
  const i = s.indexOf('</title>\n') + 9, j = s.lastIndexOf('</svg>');
  fs.writeFileSync(path.join(UT, f), s.slice(0, i).replace(m[0], `viewBox="0 0 ${m[1]} ${y1 - y0}" width="${m[3]}" height="${y1 - y0}"`)
    + (y0 ? `<g transform="translate(0 -${y0})" data-beskuren="${y0}">\n${s.slice(i, j)}</g>\n` : s.slice(i, j)) + s.slice(j));
}
return MINSTA;
}

module.exports = { textKrav, utstrackning, MARG, INK, SIGN, KOL, SYRE, KVAVE, VATE, VATSKA, GRA, GUL, FONT, r2, svg, txt, SUBT, sub, formelO, formelON, linje, cirkel, ellips, rekt, pil, skrivare,
  DX, DY, FS, GAP, molekyl, kedja, H, OH, Odbl, atomFarg, rita, stub, rakna, bindTal, grannar, valens, element, antalAtom };
