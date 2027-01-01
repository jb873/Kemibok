// bindningsbyggaren-logik.js – Bindningsbyggarens regler, utan sidan: formler, formelmassor, skalen, kontrollen av ett
// uppdrag och beskeden (arbetsorder Byggverktyg 2026-12-23, Materia-läget; strukturformelläget är en senare order).
//
// Används av js/byggverktyg/bindningsbyggaren.js i webbläsaren (window.BindningLogik) och av
// verktyg/prova-bindningsbyggaren.js i Node (require), så att testskriptet prövar exakt samma kod som eleven möter.
//
// Ett läge är { atomer: [{ t, x?, y? }], bindningar: [{ a, b, n }], overforingar: [{ fran, till }] }:
//   atomerna (tecknet, och på sidan var de står), de kovalenta bindningarna mellan atom a och b med n elektronpar (1–3,
//   i den ordning de skapades), och elektronerna som flyttats från en atom till en annan (jonbindning).
// Jonbindning gäller när en metall (natrium, magnesium …) finns bland atomerna: då visas alla skal och elektroner
// flyttas, och bindningarna räknas inte. Annars är det kovalent bindning: bara det yttersta skalet, delade elektronpar.
//
// Uppdragen ligger i data, en fil per delkapitel (kapitel/<kapitel>/delkapitel/<dk>/data/bindningsbyggaren.json):
//   { verktyg, delkapitel, besked: {kod: text}, uppdrag: [ … ] }
// Ett uppdrag: { id, delkapitel, fardighet, text, start, steg: [{ text?, villkor, ratt?, besked? }], besked?, facit,
//   facitLage: [läge per steg], vanligaFel: [{ steg, lage, kod }], jon? }. jon: true i ett uppdrag om jonbindning: sidan
//   visar jonbindningens hjälptext och avläsningens rader från början (Joachim 2027-01-01).
// Villkoren (alla valfria): molekyler (formlerna som ska finnas, t.ex. ["NH3", "CH4"]; inga andra), formelmassa (en
//   molekyl med den massan i u), bara (atomslagen som får finnas), olika (molekylerna med samma formel ska vara olika
//   ämnen: atomerna sitter ihop på olika sätt).
// En molekyl i taget på ytan (Joachim 2026-12-30). Ett steg med två formler (uppdrag som jämför två molekyler) byggs i
//   två delar: den första molekylen kontrolleras ensam (den ska ha en av formlerna) och sparas som "Din första molekyl",
//   och den andra kontrolleras tillsammans med den mot hela villkoret. kontrollera(…, forsta) får den sparade molekylen.
//   facitLage har båda molekylerna i ett läge (testskriptet delar det); ett vanligt fel kan ha forsta.
// Kontrollen, i ordningen: en atom med för många bindningar (fullt, H-for-manga), en atom utan fullt yttersta skal
//   (inte-fullt), atomslagen (bara), formlerna (formel), formelmassan (formelmassa), olika ämnen (olika). Vid
//   jonbindning: ett överfullt skal (jon-overfullt), en partikel utan fullt yttersta skal (jon-inte-fullt), laddningen
//   (laddning). Beskedet för en kod: steget, uppdraget, filen och standardtexterna här, i den ordningen; för varje
//   källa prövas först koden med atomslaget (inte-fullt-C) och sedan koden.
(function (rot, fabrik) {
  if (typeof module === 'object' && module.exports) module.exports = fabrik();
  else rot.BindningLogik = fabrik();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // Atomslagen: atomnummer, namnet, bestämd form, valenselektroner, bindningar (kovalent), massan i u (de avrundade
  // atommassorna i text D: väte 1, kol 12, kväve 14, syre 16; klor 35,5 som i skiss a), metall, och jonens namn när
  // atomen tagit upp elektroner. Färgerna: CPK-standarden i doc/KOMPONENTER-INNEHALL.md del 9.1, odämpade; bokstaven
  // är mörk på de ljusa färgerna (väte vitt med mörk kant, arbetsordern för strukturformelläget) och vit på de mörka.
  const ATOMSLAG = {
    H: { Z: 1, namn: 'väte', bestamd: 'Vätet', ve: 1, bindningar: 1, massa: 1, metall: false, negJon: 'hydridjon', farg: '#FFFFFF', text: '#1b2a36' },
    C: { Z: 6, namn: 'kol', bestamd: 'Kolet', ve: 4, bindningar: 4, massa: 12, metall: false, negJon: 'karbidjon', farg: '#303030', text: '#ffffff' },
    N: { Z: 7, namn: 'kväve', bestamd: 'Kvävet', ve: 5, bindningar: 3, massa: 14, metall: false, negJon: 'nitridjon', farg: '#3050F8', text: '#ffffff' },
    O: { Z: 8, namn: 'syre', bestamd: 'Syret', ve: 6, bindningar: 2, massa: 16, metall: false, negJon: 'oxidjon', farg: '#FF0D0D', text: '#ffffff' },
    Na: { Z: 11, namn: 'natrium', bestamd: 'Natriumet', ve: 1, bindningar: 0, massa: 23, metall: true, farg: '#AB5CF2', text: '#ffffff' },
    Mg: { Z: 12, namn: 'magnesium', bestamd: 'Magnesiumet', ve: 2, bindningar: 0, massa: 24, metall: true, farg: '#8AFF00', text: '#1b2a36' },
    Cl: { Z: 17, namn: 'klor', bestamd: 'Kloret', ve: 7, bindningar: 1, massa: 35.5, metall: false, negJon: 'kloridjon', farg: '#1FF01F', text: '#1b2a36' }
  };
  // Verktygslådan, som i skisserna (Ca, K, Al och de färdiga jonerna kommer med uppdragen i M5)
  const LADAN = ['H', 'C', 'N', 'O', 'Na', 'Mg', 'Cl'];
  // Ordningen i formeln: metallerna först, kol före väte (CH₄, C₂H₆O), kväve före väte (NH₃), syre sist (H₂O, Cl₂O)
  const ORDNING = ['Na', 'Mg', 'C', 'N', 'H', 'Cl', 'O'];
  const RYMMER = [2, 8, 8];

  const TEXTER = {
    tomt: 'Välj en atom i rutan till vänster för att börja bygga.',
    fullt: '{Bestamd} är redan fullt. Ta bort {vad}.',
    'H-for-manga': 'Väte har alltid en bindning.',
    'inte-fullt': '{Atomen} har inte fullt yttersta skal.',
    'inte-fullt-H': 'Väte har alltid en bindning.',
    'inte-fullt-C': 'Kol har fyra bindningar.',
    'inte-fullt-N': 'Kväve har tre bindningar.',
    'inte-fullt-O': 'Syre har två bindningar.',
    'inte-fullt-Cl': 'Klor har en bindning.',
    bara: 'Molekylen innehåller ett atomslag som inte ska vara med.',
    formel: 'Formeln stämmer inte med uppdraget. Räkna atomerna av varje slag.',
    formelmassa: 'Lägg ihop massan för varje atom: väte 1 u, kol 12 u, kväve 14 u, syre 16 u.',
    olika: 'Molekylerna är likadana. Bygg den andra så att atomerna sitter ihop på ett annat sätt.',
    'jon-overfullt': '{Partikeln} har redan fullt yttersta skal.',
    'jon-inte-fullt': '{Partikeln} har inte fullt yttersta skal.',
    laddning: 'Saltet ska vara oladdat. Räkna ihop laddningarna.'
  };
  const ORD = ['noll', 'ett', 'två', 'tre', 'fyra', 'fem', 'sex', 'sju', 'åtta'];
  const ORDINAL = ['', 'första', 'andra', 'tredje', 'fjärde', 'femte', 'sjätte'];
  const SIFFROR = { 0: '₀', 1: '₁', 2: '₂', 3: '₃', 4: '₄', 5: '₅', 6: '₆', 7: '₇', 8: '₈', 9: '₉' };
  const UPP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  const stor = s => s.charAt(0).toUpperCase() + s.slice(1);
  const tal = x => String(x).replace('.', ',');

  const lage = l => ({
    atomer: ((l && l.atomer) || []).map(a => typeof a === 'string' ? { t: a } : Object.assign({}, a)),
    bindningar: ((l && l.bindningar) || []).map(b => Array.isArray(b) ? { a: b[0], b: b[1], n: b[2] || 1 } : Object.assign({ n: 1 }, b)),
    overforingar: ((l && l.overforingar) || []).map(o => Array.isArray(o) ? { fran: o[0], till: o[1] } : Object.assign({}, o))
  });
  const arJon = l => l.atomer.some(a => ATOMSLAG[a.t] && ATOMSLAG[a.t].metall);

  // ---------- kovalent: bindningar, egna och delade elektroner ----------
  const bindningarTill = (l, i) => l.bindningar.filter(b => b.a === i || b.b === i);
  const parTill = (l, i) => bindningarTill(l, i).reduce((s, b) => s + b.n, 0);
  const granne = (b, i) => b.a === i ? b.b : b.a;
  // Det yttersta skalet: egna elektroner (de som inte delas) och delade (två per elektronpar)
  function skalInfo(l, i) {
    const a = ATOMSLAG[l.atomer[i].t], par = parTill(l, i), egna = Math.max(0, a.ve - par), delade = 2 * par;
    return { egna, delade, summa: egna + delade, fullt: par === a.bindningar, max: a.Z <= 2 ? 2 : 8 };
  }
  // Egna elektroner som par och ensamma: fyra platser runt atomen (väte en), bindningarna tar en plats per elektronpar
  function egnaGrupper(l, i) {
    const a = ATOMSLAG[l.atomer[i].t], par = parTill(l, i), platser = (a.Z <= 2 ? 1 : 4) - par, e = Math.max(0, a.ve - par);
    if (platser <= 0) return { par: 0, ensamma: 0 };
    const p = Math.max(0, e - platser);
    return { par: p, ensamma: e - 2 * p };
  }

  // Molekylerna: atomerna som hänger ihop genom bindningar (en ensam atom är en egen)
  function molekyler(l) {
    const sett = new Array(l.atomer.length).fill(false), ut = [];
    for (let s = 0; s < l.atomer.length; s++) {
      if (sett[s]) continue;
      const m = [], ko = [s]; sett[s] = true;
      while (ko.length) { const i = ko.shift(); m.push(i); bindningarTill(l, i).forEach(b => { const j = granne(b, i); if (!sett[j]) { sett[j] = true; ko.push(j); } }); }
      ut.push(m.sort((a, b) => a - b));
    }
    return ut;
  }
  const rakna = (l, idx) => { const r = {}; idx.forEach(i => { const t = l.atomer[i].t; r[t] = (r[t] || 0) + 1; }); return r; };
  const ordnade = r => Object.keys(r).sort((x, y) => ORDNING.indexOf(x) - ORDNING.indexOf(y));
  const formelAv = r => ordnade(r).map(t => t + (r[t] > 1 ? r[t] : '')).join('');
  // "H2O" → "H₂O"; laddningen "Na+" → "Na⁺", "Mg2+" → "Mg²⁺"
  const snygg = f => f.replace(/([A-Za-z)])(\d+)/g, (x, a, d) => a + [...d].map(c => SIFFROR[c]).join(''));
  const laddningTecken = q => q === 0 ? '' : (Math.abs(q) > 1 ? [...String(Math.abs(q))].map(c => UPP[c]).join('') : '') + (q > 0 ? '⁺' : '⁻');
  // Formelmassan: varje atomslag med sin massa; en eller två atomer skrivs ut (16 + 16, som i skiss c), fler med gånger
  function formelmassa(r) {
    const delar = [], summa = ordnade(r).reduce((s, t) => {
      const n = r[t], m = ATOMSLAG[t].massa;
      if (n <= 2) for (let k = 0; k < n; k++) delar.push(tal(m)); else delar.push(`${n} · ${tal(m)}`);
      return s + n * m;
    }, 0);
    const s = Math.round(summa * 10) / 10;
    return { summa: s, text: `${delar.join(' + ')} = ${tal(s)} u` };
  }
  // Samma ämne: atomerna sitter ihop på samma sätt (märkning efter grannarna, några varv), oberoende av hur det är ritat
  function struktur(l, idx) {
    let mark = {}; idx.forEach(i => { mark[i] = l.atomer[i].t; });
    for (let v = 0; v < 4; v++) {
      const ny = {};
      idx.forEach(i => { ny[i] = mark[i] + '(' + bindningarTill(l, i).map(b => b.n + mark[granne(b, i)]).sort().join(',') + ')'; });
      mark = ny;
    }
    return idx.map(i => mark[i]).sort().join('|');
  }

  // ---------- jonbindning: elektronerna i varje skal och laddningen ----------
  const grundSkal = Z => { const e = []; let k = Z; for (let i = 0; i < 3 && k > 0; i++) { e.push(Math.min(RYMMER[i], k)); k -= e[i]; } return e; };
  function jonSkal(l, i) {
    const a = ATOMSLAG[l.atomer[i].t], e = grundSkal(a.Z), val = e.length - 1;
    const ut = l.overforingar.filter(o => o.fran === i).length, in_ = l.overforingar.filter(o => o.till === i).length;
    let kvar = ut;
    for (let s = e.length - 1; s >= 0 && kvar > 0; s--) { const d = Math.min(e[s], kvar); e[s] -= d; kvar -= d; }
    e[val] += in_;
    while (e.length > 1 && !e[e.length - 1]) e.pop();
    const laddning = a.Z - e.reduce((x, y) => x + y, 0);
    const y = e.length - 1, overfullt = e.some((x, s) => x > RYMMER[s]);
    return { e, laddning, ut, in: in_, fullt: !overfullt && e[y] === (y === 0 ? 2 : 8), overfullt, valens: val };
  }
  function partikelNamn(t, q, bestamd) {
    const a = ATOMSLAG[t];
    const n = q === 0 ? `${a.namn}atom` : q > 0 ? `${a.namn}jon` : (a.negJon || `${a.namn}jon`);
    return bestamd ? stor(n + 'en') : n;
  }

  // ---------- beskeden ----------
  function hittaText(kallor, kod, t) {
    for (const k of kallor) if (k) { if (t && k[`${kod}-${t}`] !== undefined) return k[`${kod}-${t}`]; if (k[kod] !== undefined) return k[kod]; }
    return '';
  }
  const fyllI = (s, v) => s.replace(/\{(\w+)\}/g, (x, k) => v[k] !== undefined ? v[k] : x);

  // Felen i bygget (gemensamt för fritt bygge och uppdrag): det första, med vad som ska bli rött
  function byggfel(l) {
    if (!l.atomer.length) return { kod: 'tomt' };
    if (arJon(l)) {
      for (let i = 0; i < l.atomer.length; i++) { const s = jonSkal(l, i);
        if (s.overfullt) return { kod: 'jon-overfullt', t: l.atomer[i].t, atom: i, varden: { Partikeln: partikelNamn(l.atomer[i].t, s.laddning, true) } }; }
      for (let i = 0; i < l.atomer.length; i++) { const s = jonSkal(l, i);
        if (!s.fullt) return { kod: 'jon-inte-fullt', t: l.atomer[i].t, atom: i, varden: { Partikeln: partikelNamn(l.atomer[i].t, s.laddning, true) } }; }
      const q = l.atomer.reduce((x, a, i) => x + jonSkal(l, i).laddning, 0);
      if (q !== 0) return { kod: 'laddning' };
      return null;
    }
    // för många bindningar: den bindning som går över gränsen (i den ordning bindningarna gjordes) blir röd
    for (let i = 0; i < l.atomer.length; i++) {
      const a = ATOMSLAG[l.atomer[i].t];
      if (parTill(l, i) <= a.bindningar) continue;
      if (l.atomer[i].t === 'H') return { kod: 'H-for-manga', t: 'H', atom: i, bindning: l.bindningar.indexOf(bindningarTill(l, i)[1] || bindningarTill(l, i)[0]) };
      let summa = 0, vad = 'en bindning', bi = -1, roda = -1;
      for (const b of bindningarTill(l, i)) {
        summa += b.n;
        if (summa > a.bindningar) {
          bi = l.bindningar.indexOf(b);
          if (summa - b.n < a.bindningar) vad = 'ett elektronpar';
          else {
            const j = granne(b, i), t = l.atomer[j].t, lika = bindningarTill(l, i).map(x => granne(x, i)).filter(k => l.atomer[k].t === t);
            const nr = lika.indexOf(j) + 1, namn = `${ATOMSLAG[t].namn}atomen`;
            vad = lika.length > 1 ? `den ${ORDINAL[nr] || nr + ':e'} ${namn}` : namn; roda = j;
          }
          break;
        }
      }
      return { kod: 'fullt', t: l.atomer[i].t, atom: roda >= 0 ? roda : i, bindning: bi, varden: { Bestamd: a.bestamd, vad } };
    }
    for (let i = 0; i < l.atomer.length; i++) {
      const a = ATOMSLAG[l.atomer[i].t];
      if (parTill(l, i) < a.bindningar) return { kod: 'inte-fullt', t: l.atomer[i].t, atom: i, varden: { Atomen: stor(a.namn) + 'atomen' } };
    }
    return null;
  }

  // Fritt bygge: ett bygge som bryter mot en regel (en atom med fler bindningar än den kan ha), Joachim 2026-12-31,
  // variant B. Ger atomen som bryter mot regeln (atom), bindningen som går över gränsen (bindning), atomen som ska
  // flyttas (flytta) och dit (till), och beskedet i två meningar: vad som är fel (vad) och hur det rättas (hur).
  const BIND = ['', 'en', 'två', 'tre', 'fyra'];
  const liten = s => s.charAt(0).toLowerCase() + s.slice(1);
  // regeln i avläsningens rad för yttersta skalet: "väte rymmer bara 2", "kol har bara fyra bindningar"
  const regelText = A => A === ATOMSLAG.H ? `väte rymmer bara ${RYMMER[0]}`
    : `${A.namn} har bara ${BIND[A.bindningar]} bindning${A.bindningar > 1 ? 'ar' : ''}`;
  function regelbrott(l0) {
    const l = lage(l0);
    if (!l.atomer.length || arJon(l)) return null;
    for (let i = 0; i < l.atomer.length; i++) {
      const A = ATOMSLAG[l.atomer[i].t], max = A.bindningar;
      if (parTill(l, i) <= max) continue;
      const vad = `${stor(A.namn)} kan bara ha ${BIND[max]} bindning${max > 1 ? 'ar' : ''}.`;
      let summa = 0, b = null;
      for (const x of bindningarTill(l, i)) { summa += x.n; if (summa > max) { b = x; break; } }
      const j = granne(b, i), J = ATOMSLAG[l.atomer[j].t], bi = l.bindningar.indexOf(b);
      // för många elektronpar i en bindning: gör den enklare
      if (summa - b.n < max) {
        const n = max - (summa - b.n);
        return { atom: i, bindning: bi, flytta: null, till: null, vad,
          hur: `Tryck på elektronparen mellan ${A === J ? `de två ${A.namn}atomerna` : `${liten(A.bestamd)} och ${liten(J.bestamd)}`} tills det är en ${['', 'enkelbindning', 'dubbelbindning'][n]}.` };
      }
      // atomen som ska flyttas: den på bindningen som går över gränsen ("den andra väteatomen" när den är av samma slag)
      const lika = bindningarTill(l, i).map(x => granne(x, i)).filter(k => l.atomer[k].t === l.atomer[j].t);
      const jNamn = l.atomer[j].t === l.atomer[i].t ? `den andra ${J.namn}atomen`
        : lika.length > 1 ? `den ${ORDINAL[lika.indexOf(j) + 1]} ${J.namn}atomen` : `${J.namn}atomen`;
      const ande = bindningarTill(l, j).length === 1;   // atomen sitter bara här: den kan flyttas
      // dit: en annan atom i molekylen med en ledig bindning (flest lediga, den först byggda vid lika)
      let till = -1, fri = 0;
      l.atomer.forEach((a, k) => { if (k === i || k === j || ATOMSLAG[a.t].metall) return; const f = ATOMSLAG[a.t].bindningar - parTill(l, k); if (f > fri) { fri = f; till = k; } });
      // atomen som flyttas sitter ytterst (en bindning): "den yttre väteatomen", så att texten följer pilen (Joachim 2026-12-31)
      if (ande && till >= 0) {
        const T = ATOMSLAG[l.atomer[till].t], flera = l.atomer.filter(a => a.t === l.atomer[till].t).length > 1;
        return { atom: i, bindning: bi, flytta: j, till, vad,
          hur: `Flytta ${l.atomer[j].t === l.atomer[i].t ? `den yttre ${J.namn}atomen` : jNamn} så att den binds till ${flera ? `en ${T.namn}atom som har en ledig bindning` : liten(T.bestamd)}.` };
      }
      return { atom: i, bindning: bi, flytta: ande ? j : null, till: null, vad,
        hur: ande ? `Ta bort ${jNamn}.` : `Bygg om så att ${liten(A.bestamd)} har ${BIND[max]} bindning${max > 1 ? 'ar' : ''}.` };
    }
    return null;
  }

  // Fritt bygge: beskedet när eleven trycker på Kontrollera
  function friBesked(l0) {
    const l = lage(l0), rb = regelbrott(l);
    if (rb) return { ratt: false, kod: 'regelbrott', atom: rb.atom, bindning: rb.bindning, text: `${rb.vad} ${rb.hur}`, regelbrott: rb };
    const f = byggfel(l);
    if (f && f.kod === 'tomt') return { ratt: null, text: TEXTER.tomt };
    if (f) return Object.assign({ ratt: false, text: fyllI(hittaText([TEXTER], f.kod, f.t), f.varden || {}) }, f);
    if (arJon(l)) { const n = l.atomer.length;
      return { ratt: true, text: `Rätt! ${n === 2 ? 'Båda jonerna' : 'Alla jonerna'} har fullt yttersta skal.` }; }
    return { ratt: true, text: `Rätt! ${l.atomer.length === 2 ? 'Båda atomerna har' : 'Varje atom har'} fullt yttersta skal.` };
  }

  // Ett läge med bara atomerna idx (deras bindningar följer med)
  function utdrag(l0, idx) {
    const l = lage(l0), ny = {}; idx.forEach((i, k) => { ny[i] = k; });
    return { atomer: idx.map(i => Object.assign({}, l.atomer[i])), overforingar: [],
      bindningar: l.bindningar.filter(b => ny[b.a] !== undefined && ny[b.b] !== undefined).map(b => ({ a: ny[b.a], b: ny[b.b], n: b.n })) };
  }
  // Två lägen i ett (den första molekylen och den som byggs)
  function sammanfoga(l1, l2) {
    const a = lage(l1), b = lage(l2), n = a.atomer.length;
    return { atomer: a.atomer.concat(b.atomer), overforingar: [],
      bindningar: a.bindningar.concat(b.bindningar.map(x => ({ a: x.a + n, b: x.b + n, n: x.n }))) };
  }
  // Steget jämför två molekyler: de byggs en i taget
  const tvaMolekyler = st => !!(st && st.villkor && st.villkor.molekyler && st.villkor.molekyler.length === 2);

  // Uppdrag: kontrollen av steg i. forsta: den första molekylen, när steget jämför två molekyler och den är klar.
  function kontrollera(data, u, i, l0, forsta) {
    let l = lage(l0);
    const st = u.steg[i], v = st.villkor || {};
    const kallor = [st.besked, u.besked, data && data.besked, TEXTER];
    const fel = (kod, t, extra) => Object.assign({ ratt: false, kod, text: fyllI(hittaText(kallor, kod, t), (extra && extra.varden) || {}) }, extra || {});
    const f = byggfel(l);
    if (f) return fel(f.kod, f.t, f);
    if (tvaMolekyler(st) && !forsta) {
      // den första av två: en molekyl med en av formlerna
      const mol = molekyler(l), formel = formelAv(rakna(l, mol[0]));
      if (v.bara) { const j = l.atomer.findIndex(a => v.bara.indexOf(a.t) < 0); if (j >= 0) return fel('bara', l.atomer[j].t, { atom: j }); }
      if (mol.length !== 1 || v.molekyler.indexOf(formel) < 0) return fel('formel');
      const kvar = v.molekyler.slice(); kvar.splice(kvar.indexOf(formel), 1);
      return { ratt: true, forsta: true, klar: false, text: 'Rätt! ' + (st.forstaRatt ||
        (kvar[0] === formel ? `Bygg nu en annan molekyl med formeln ${snygg(kvar[0])}.` : `Bygg nu ${snygg(kvar[0])}.`)) };
    }
    // den andra: den byggda och den första tillsammans mot hela villkoret
    if (tvaMolekyler(st)) l = lage(sammanfoga(forsta, l));
    const mol = molekyler(l), formler = mol.map(m => formelAv(rakna(l, m)));
    if (v.bara) { const j = l.atomer.findIndex(a => v.bara.indexOf(a.t) < 0); if (j >= 0) return fel('bara', l.atomer[j].t, { atom: j }); }
    if (v.molekyler) {
      const a = formler.slice().sort().join(' '), b = v.molekyler.slice().sort().join(' ');
      if (a !== b) return fel('formel');
    }
    if (v.formelmassa !== undefined) {
      if (!mol.some(m => formelmassa(rakna(l, m)).summa === v.formelmassa)) return fel('formelmassa');
    }
    if (v.olika) {
      const grupper = {};
      mol.forEach(m => { const f2 = formelAv(rakna(l, m)); (grupper[f2] = grupper[f2] || []).push(struktur(l, m)); });
      if (Object.values(grupper).some(g => new Set(g).size < g.length)) return fel('olika');
    }
    const sista = i === u.steg.length - 1;
    return { ratt: true, klar: sista, text: 'Rätt! ' + (sista ? u.facit : st.ratt) };
  }

  // ---------- avläsningen ----------
  // Raderna [[etikett, värde], …] och det som står under bygget. o: { valdAtom } (yttersta skalet för den atomen)
  function avlasning(l0, o) {
    o = o || {};
    const l = lage(l0);
    if (!l.atomer.length) return { typ: 'tom', rader: [['Bindning', '–'], ['Formel', '–'], ['Elektronpar', '–'], ['Formelmassa', '–']] };
    if (arJon(l)) {
      const s = l.atomer.map((a, i) => jonSkal(l, i)), joner = [];
      l.atomer.forEach((a, i) => { if (s[i].laddning) { const j = a.t + laddningTecken(s[i].laddning); if (joner.indexOf(j) < 0) joner.push(j); } });
      const q = s.reduce((x, y) => x + y.laddning, 0), klart = !byggfel(l);
      const pos = s.some(x => x.laddning > 0), neg = s.some(x => x.laddning < 0);
      const r = rakna(l, l.atomer.map((a, i) => i));
      const f = klart ? snygg(formelAv(r)) : '–';
      return { typ: 'jon', klart, formel: f, rader: [['Bindning', pos && neg ? 'jonbindning' : '–'], ['Joner', joner.length ? joner.join(' och ') : '–'],
        ['Laddning totalt', q === 0 ? '0' : (q > 0 ? '+' : '−') + Math.abs(q)], ['Formel', f], ['Formelmassa', klart ? formelmassa(r).text : '–']],
        partiklar: l.atomer.map((a, i) => ({ namn: `${partikelNamn(a.t, s[i].laddning)} ${a.t}${laddningTecken(s[i].laddning)}`, skal: s[i].e.join(', ') })) };
    }
    const mol = molekyler(l).sort((a, b) => b.length - a.length || a[0] - b[0]);
    const klart = !byggfel(l);
    const formler = mol.map(m => snygg(formelAv(rakna(l, m))));
    const parPerMol = mol.map(m => l.bindningar.filter(b => m.indexOf(b.a) >= 0).reduce((s, b) => s + b.n, 0));
    const parText = (p, m) => { const bi = l.bindningar.filter(b => m.indexOf(b.a) >= 0);
      return bi.length === 1 && bi[0].n > 1 ? `${p} (${bi[0].n === 2 ? 'dubbelbindning' : 'trippelbindning'})` : String(p); };
    // yttersta skalet: den valda atomen, annars atomen med flest bindningar i den största molekylen
    let i0 = o.valdAtom !== undefined && o.valdAtom !== null && l.atomer[o.valdAtom] ? o.valdAtom
      : mol[0].slice().sort((a, b) => bindningarTill(l, b).length - bindningarTill(l, a).length || a - b)[0];
    const sk = skalInfo(l, i0);
    const harBindning = l.bindningar.length > 0;
    // Ett bygge som bryter mot en regel får ingen formel, strukturformel eller formelmassa, utan en röd rad om att
    // molekylen inte går att bygga så. Yttersta skalet visas för atomen som bryter mot regeln, rött och med regeln
    // (Joachim 2026-12-31, variant B). Ett tredje fält true i en rad betyder att raden visas röd.
    const rb = regelbrott(l);
    if (rb) { const A = ATOMSLAG[l.atomer[rb.atom].t], skb = skalInfo(l, rb.atom);
      return { typ: 'kovalent', klart: false, regelbrott: rb, molekyler: mol, formel: '–', rader: [
        ['Bindning', 'kovalent'],
        ['Elektronpar', mol.map((m, k) => parText(parPerMol[k], m)).join(' och ')],
        [`Yttersta skalet (${A.namn})`, `${skb.egna} egna + ${skb.delade} delade = ${skb.summa}\n${regelText(A)}`, true],
        ['Formel, strukturformel och formelmassa', 'Molekylen går inte att bygga så', true]], beskrivning: '' }; }
    return { typ: 'kovalent', klart, molekyler: mol, formel: formler.join(' och '), rader: [
      ['Bindning', harBindning ? 'kovalent' : '–'],
      ['Elektronpar', harBindning ? mol.map((m, k) => parText(parPerMol[k], m)).join(' och ') : '–'],
      [`Yttersta skalet (${ATOMSLAG[l.atomer[i0].t].namn})`, `${sk.egna} egna + ${sk.delade} delade = ${sk.summa}`],
      ['Formel', formler.join(' och ')],
      ['Strukturformel', null],
      ['Formelmassa', mol.map(m => (mol.length > 1 ? snygg(formelAv(rakna(l, m))) + ': ' : '') + formelmassa(rakna(l, m)).text).join('\n')]
    ], beskrivning: mol.length === 1 ? parBeskrivning(l, mol[0]) : '' };
  }
  // "två gemensamma elektronpar: dubbelbindning" (skiss c)
  function parBeskrivning(l, m) {
    const bi = l.bindningar.filter(b => m.indexOf(b.a) >= 0), p = bi.reduce((s, b) => s + b.n, 0);
    if (!bi.length) return '';
    if (bi.length === 1) return `${p === 1 ? 'ett gemensamt elektronpar' : ORD[p] + ' gemensamma elektronpar'}: ${['', 'enkelbindning', 'dubbelbindning', 'trippelbindning'][p]}`;
    if (bi.every(b => b.n === 1)) return `${ORD[p] || p} gemensamma elektronpar: ${ORD[bi.length] || bi.length} enkelbindningar`;
    return `${ORD[p] || p} gemensamma elektronpar`;
  }

  return { ATOMSLAG, LADAN, ORDNING, RYMMER, TEXTER, lage, arJon, bindningarTill, parTill, granne, skalInfo, egnaGrupper,
    molekyler, rakna, formelAv, snygg, laddningTecken, formelmassa, struktur, grundSkal, jonSkal, partikelNamn,
    hittaText, fyllI, byggfel, regelbrott, friBesked, kontrollera, avlasning, parBeskrivning, utdrag, sammanfoga, tvaMolekyler };
});
