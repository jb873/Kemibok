// atombyggaren-logik.js – Atombyggarens regler, utan sidan: avläsningen, skalreglerna och kontrollen av ett uppdrag.
//
// Används av js/byggverktyg/atombyggaren.js i webbläsaren (window.AtomLogik) och av verktyg/prova-atombyggaren.js i
// Node (require), så att testskriptet prövar exakt samma kod som eleven möter. Inget här ritar något.
//
// Ett läge är { p, n, e: [K, L, M, N] }: protoner, neutroner och elektronerna i varje skal.
// Uppdragen ligger i data, en fil per delkapitel (kapitel/<kapitel>/delkapitel/<dk>/data/atombyggaren.json):
//   { verktyg, delkapitel, laddning (visas laddningen i uppdragen), besked: {kod: text}, uppdrag: [ … ] }
// Ett uppdrag: { id, delkapitel, fardighet, typ, text, start, visa?, steg: [{ text?, villkor, ratt?, besked? }],
//   besked?, facit, facitLage: [läge per steg], vanligaFel: [{ steg, lage, kod }] }
// Villkoren (alla valfria): p, n (tal eller lista med tillåtna tal), A (masstal), inteP (ett annat atomslag än),
//   e (antal elektroner), laddning, skal ([2, 8, 1]), neutral, karna (elektronerna prövas inte), karnaOrord (kärnan
//   ska vara som när steget började). Typerna atom, skal, masstal, isotop, jon och sonderfall styr avläsningens rader;
//   visa: 'karna' visar bara kärnan (sönderfallet: inga skal, ingen laddning).
// Beskeden: koden för det första villkoret som inte stämmer ger texten, i ordningen steget, uppdraget, filen och
//   standardtexterna här. Skalreglerna (överfullt skal, yttre skal före inre) prövas först, i alla uppdrag med skal.
(function (rot, fabrik) {
  if (typeof module === 'object' && module.exports) module.exports = fabrik();
  else rot.AtomLogik = fabrik();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // Atomnummer 1–20: namn, tecken, neutronerna i den vanligaste isotopen, period och grupp
  const ATOMER = [null,
    ['väte', 'H', 0, 1, 1], ['helium', 'He', 2, 1, 18], ['litium', 'Li', 4, 2, 1], ['beryllium', 'Be', 5, 2, 2],
    ['bor', 'B', 6, 2, 13], ['kol', 'C', 6, 2, 14], ['kväve', 'N', 7, 2, 15], ['syre', 'O', 8, 2, 16],
    ['fluor', 'F', 10, 2, 17], ['neon', 'Ne', 10, 2, 18], ['natrium', 'Na', 12, 3, 1], ['magnesium', 'Mg', 12, 3, 2],
    ['aluminium', 'Al', 14, 3, 13], ['kisel', 'Si', 14, 3, 14], ['fosfor', 'P', 16, 3, 15], ['svavel', 'S', 16, 3, 16],
    ['klor', 'Cl', 18, 3, 17], ['argon', 'Ar', 22, 3, 18], ['kalium', 'K', 20, 4, 1], ['kalcium', 'Ca', 20, 4, 2]
  ].map(a => a && { namn: a[0], tecken: a[1], vanligN: a[2], period: a[3], grupp: a[4] });

  const SKAL = ['K', 'L', 'M', 'N'];
  const RYMMER = [2, 8, 8, 8];                     // för atomnummer 1–20 (M får 8 innan N börjar fyllas)
  // Gränserna är bara till för ritningen: fel spärras inte, men kärnan och skalen måste få plats
  const MAX = { p: 20, n: 24, e: 24, perSkal: [4, 10, 10, 10] };

  // Standardtexterna. Skalreglerna och de vanliga felen står i bilagan (Bilaga-uppdrag-byggverktyg-Materia.md);
  // filen och uppdraget kan byta vilken text som helst.
  const TEXTER = {
    'K-fullt': 'K-skalet rymmer högst 2 elektroner.',
    'L-fullt': 'L-skalet rymmer högst 8 elektroner.',
    'M-fullt': 'Hos de 20 första atomslagen får M-skalet 8 elektroner innan N-skalet börjar fyllas.',
    'M-fore-N': 'Hos de 20 första atomslagen får M-skalet 8 elektroner innan N-skalet börjar fyllas.',
    'inre-forst': 'Fyll de inre skalen först.',
    p: 'Antalet protoner stämmer inte med atomslaget i uppdraget.',
    'p-samma': 'Det är fortfarande samma atomslag. Atomslaget ändras bara när antalet protoner ändras.',
    A: 'Masstalet är protoner plus neutroner. Elektronerna räknas inte.',
    n: 'Antalet neutroner stämmer inte. Neutronerna är masstalet minus protonerna.',
    karna: 'Kärnan ändras inte när en jon bildas.',
    'laddning-upp': 'En positiv jon har lämnat elektroner. Den tar inte upp några.',
    laddning: 'Laddningen är protoner minus elektroner.',
    e: 'Räkna elektronerna en gång till.',
    skal: 'Elektronfördelningen stämmer inte med uppdraget.',
    neutral: 'Atomen är inte neutral. Jämför antalet protoner och elektroner.'
  };
  const ORD = ['', 'en', 'två', 'tre', 'fyra'];
  // Vad som markeras i rött för varje kod: räknarna (protoner, neutroner) eller det yttersta skalet med elektroner
  const MARK = { p: ['p'], 'p-samma': ['p'], A: ['n'], n: ['n'], karna: ['p', 'n'],
    'laddning-upp': ['skal'], laddning: ['skal'], e: ['skal'], skal: ['skal'], neutral: ['skal'] };

  const summa = e => e.reduce((a, b) => a + b, 0);
  const trimma = e => { const x = e.slice(); while (x.length && !x[x.length - 1]) x.pop(); return x; };
  const fordelning = e => { const t = trimma(e); return t.length ? t.join(', ') : '–'; };
  const ytterst = e => { let y = -1; e.forEach((x, i) => { if (x > 0) y = i; }); return y; };
  const stor = s => s.charAt(0).toUpperCase() + s.slice(1);
  const enAv = (v, x) => Array.isArray(v) ? v.indexOf(x) >= 0 : v === x;
  const lage = l => ({ p: l.p || 0, n: l.n || 0, e: [0, 1, 2, 3].map(i => (l.e && l.e[i]) || 0) });

  // Skalreglerna: det första felet inifrån och ut, med elektronerna som ska bli röda ([skal, index]).
  function regelfel(e) {
    for (let i = 0; i < 4; i++) if (e[i] > RYMMER[i]) {
      const over = e[i] - RYMMER[i], roda = [];
      for (let k = RYMMER[i]; k < e[i]; k++) roda.push([i, k]);
      const kod = SKAL[i] + '-fullt';
      // K och L: som i skissen ("Flytta en till L."), M: regeln om de 20 första atomslagen säger redan vart
      const tillagg = i < 2 ? ` Flytta ${ORD[over] || over} till ${SKAL[i + 1]}.` : '';
      return { kod: i < 3 ? kod : 'M-fullt', skal: i, roda, tillagg };
    }
    const y = ytterst(e);
    for (let i = 0; i < y; i++) if (e[i] < RYMMER[i]) {
      const roda = [];
      for (let j = i + 1; j <= y; j++) for (let k = 0; k < e[j]; k++) roda.push([j, k]);
      const kod = y === 3 && i === 2 && e[0] === 2 && e[1] === 8 ? 'M-fore-N' : 'inre-forst';
      return { kod, skal: i, roda, tillagg: '' };
    }
    return null;
  }

  const laddningText = (p, e) => { const q = p - e; return q === 0 ? '0 (atom)' : `${Math.abs(q)}${q > 0 ? '+' : '−'} (jon)`; };
  const KARNTYPER = ['masstal', 'isotop', 'sonderfall'];

  // Avläsningens rader [[etikett, värde], …]. o: { fritt, typ, laddning, visa }
  function avlasning(l, o) {
    o = o || {};
    const s = lage(l), a = ATOMER[s.p], A = s.p + s.n, e = summa(s.e), y = ytterst(s.e);
    const v = {
      Atomslag: a ? `${stor(a.namn)} (${a.tecken})` : '–',
      Atomnummer: s.p ? String(s.p) : '–',
      Masstal: A ? String(A) : '–',
      Neutroner: s.p ? `${A} − ${s.p} = ${s.n}` : String(s.n),
      Laddning: s.p || e ? laddningText(s.p, e) : '–',
      Elektronfördelning: fordelning(s.e),
      Valenselektroner: y >= 0 ? String(s.e[y]) : '–',
      Isotop: a ? `${a.namn}-${A}` : '–'
    };
    let rader;
    if (o.fritt) {
      rader = ['Atomslag', 'Atomnummer', 'Masstal', 'Laddning', 'Elektronfördelning', 'Valenselektroner'];
      if (a && s.n !== a.vanligN) rader.push('Isotop');            // en annan isotop än den vanligaste
    } else if (KARNTYPER.indexOf(o.typ) >= 0) {
      rader = ['Atomslag', 'Atomnummer', 'Masstal', 'Neutroner'];
      if (o.laddning && o.visa !== 'karna') rader.push('Laddning');
      rader.push('Isotop');
    } else {
      rader = ['Atomslag', 'Atomnummer', 'Masstal'];
      if (o.laddning) rader.push('Laddning');
      rader.push('Elektronfördelning', 'Valenselektroner');
    }
    return rader.map(r => [r, v[r]]);
  }

  // Fritt bygge: beskedet när eleven trycker på Kontrollera
  function friBesked(l) {
    const s = lage(l), e = summa(s.e), a = ATOMER[s.p];
    if (!s.p && !e) return { ratt: null, text: 'Lägg till protoner i kärnan. Klicka sedan på ett skal för att lägga till elektroner.' };
    const r = regelfel(s.e);
    if (r) return { ratt: false, kod: r.kod, text: TEXTER[r.kod] + r.tillagg, roda: r.roda, skal: r.skal };
    if (!s.p) return { ratt: false, kod: 'p', text: 'Kärnan har inga protoner. Atomslaget bestäms av antalet protoner.', mark: ['p'] };
    if (!e) return { ratt: null, text: 'Kärnan är klar. Klicka på ett skal för att lägga till elektroner.' };
    const y = ytterst(s.e), v = s.e[y];
    if (e === s.p) return { ratt: true, text: `Skalen är rätt fyllda. ${stor(a.namn)} har ${v} valenselektron${v === 1 ? '' : 'er'}.` };
    const q = s.p - e;
    return { ratt: true, text: `Skalen är rätt fyllda. Partikeln är en jon med laddningen ${Math.abs(q)}${q > 0 ? '+' : '−'}.` };
  }

  // Uppdrag: kontrollen av steg i. ctx.karna är kärnan när steget började (för karnaOrord).
  function kontrollera(data, u, i, l, ctx) {
    const s = lage(l), st = u.steg[i], v = st.villkor || {}, e = summa(s.e);
    const bes = Object.assign({}, TEXTER, (data && data.besked) || {}, u.besked || {}, st.besked || {});
    const fel = kod => ({ ratt: false, kod, text: bes[kod], mark: MARK[kod] || [] });
    if (u.visa !== 'karna') {
      const r = regelfel(s.e);
      if (r) return { ratt: false, kod: r.kod, text: bes[r.kod] + r.tillagg, roda: r.roda, skal: r.skal };
    }
    if (v.karnaOrord && ctx && ctx.karna && (s.p !== ctx.karna.p || s.n !== ctx.karna.n)) return fel('karna');
    if (v.p !== undefined && !enAv(v.p, s.p)) return fel('p');
    if (v.inteP !== undefined && s.p === v.inteP) return fel('p-samma');
    if (v.A !== undefined && s.p + s.n !== v.A) return fel('A');
    if (v.n !== undefined && !enAv(v.n, s.n)) return fel('n');
    if (u.visa !== 'karna' && !v.karna) {
      if (v.laddning !== undefined && v.laddning > 0 && e > s.p) return fel('laddning-upp');
      if (v.laddning !== undefined && s.p - e !== v.laddning) return fel('laddning');
      if (v.e !== undefined && e !== v.e) return fel('e');
      if (v.skal && fordelning(s.e) !== v.skal.join(', ')) return fel('skal');
      if (v.neutral && e !== s.p) return fel('neutral');
    }
    const sista = i === u.steg.length - 1;
    return { ratt: true, klar: sista, text: 'Rätt! ' + (sista ? u.facit : st.ratt) };
  }

  return { ATOMER, SKAL, RYMMER, MAX, TEXTER, lage, summa, fordelning, ytterst, regelfel, avlasning, friBesked, kontrollera };
});
