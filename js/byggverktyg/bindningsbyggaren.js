// bindningsbyggaren.js – Bindningsbyggaren, det andra av byggverktygen i fliken Öva (arbetsorder Byggverktyg,
// 2026-12-23; Materia-läget). Strukturformelläget för Organisk kemi är en senare order och finns inte här.
//
// Monteras på varje <div class="bindningsbyggaren" data-uppdrag="data/bindningsbyggaren.json"> på sidan. Reglerna står
// i js/byggverktyg/bindningsbyggaren-logik.js (BindningLogik, laddas före den här filen); här finns ritningen och
// klicken. Uppställningen följer skisserna (Bindningsbyggaren-skiss-a–c), som Atombyggaren: vänster panel med uppdraget
// och atomerna, mitten med bygget och en rad för besked, höger panel med avläsningen och Kontrollera.
//   Fritt bygge: avläsningen visas direkt.  Uppdrag: avläsningen är dold (frågetecken) tills uppdraget är klart.
// Fel spärras inte: beskedet står i raden under bygget och felet markeras i rött (#a8325e).
// Regelbrott i fritt bygge (en atom med fler bindningar än den kan ha, Joachim 2026-12-31, variant B): atomen som bryter
// mot regeln får en ljusröd yta, beskedet (vad som är fel och hur det rättas) står direkt i raden, en streckad pil går
// från atomen som ska flyttas till den ensamma elektron som den ska bindas med (till atomen om den inte har någon), och
// avläsningen har ingen formel, strukturformel eller formelmassa. Raden Yttersta skalet gäller atomen som bryter mot
// regeln och är röd, med regeln ("väte rymmer bara 2", "kol har bara fyra bindningar").
//
// En molekyl i taget på ytan (Joachim 2026-12-30): molekyler som inte är bundna står aldrig på samma yta. Jonbindningen
// (en metall finns med) räknas som ett bygge. I uppdrag som jämför två molekyler flyttar den första, när den är
// kontrollerad, ut till vänster panel som en liten strukturformel under "Din första molekyl", och ytan blir tom.
// Avläsningen gäller den molekyl som byggs.
//
// Att bygga (mus och pekskärm):
//   - Tryck på en atom i rutan: den läggs till. Den binds (kovalent) till den valda atomen, och är ingen vald till den
//     atom i bygget som har flest lediga bindningar. Tryck på en atom i bygget för att välja den, på en tom plats för
//     att inte välja någon.
//   - Dra en atom: släpps den så att skalet går in i en annan atoms skal binds de. Skulle bygget bli två molekyler går
//     atomen tillbaka. Ta bort atom: lossnar bygget i flera delar blir den största kvar.
//   - De fria elektronparen och de ensamma elektronerna står jämnt fördelade på atomens fria sida, bort från
//     bindningarna och åtskilda från varandra (vattnets två par mitt emot väteatomerna).
//   - Bara det yttersta skalet vid kovalent bindning.
//   - Tryck på ett delat elektronpar: enkel-, dubbel- och trippelbindning i tur och ordning.
//   - Jonbindning (en metall finns med): alla skal visas. Dra en elektron från en atom till en annan, eller tryck på
//     elektronen och sedan på atomen. Tryck på en flyttad elektron (guld) för att flytta tillbaka den.
// Färgerna: atomerna med CPK-färgerna i doc/KOMPONENTER-INNEHALL.md del 9.1 (logiken), elektronerna blå som i
// Atombyggaren, delade och flyttade elektroner guld #a8822a, fel #a8325e. Inget sparas.
(function () {
  'use strict';
  const L = window.BindningLogik;
  const NS = 'http://www.w3.org/2000/svg';
  const F = { elektron: '#3D6BA8', guld: '#a8822a', fel: '#a8325e', skal: '#2d4a35', vald: '#2f5439', text: '#1b2a36' };
  const W = 520, H = 380;
  // Kovalent: bara det yttersta skalet. Radien efter perioden (väte mindre, klor större).
  const RK = { H: 30, C: 44, N: 44, O: 44, Cl: 52, Na: 52, Mg: 52 };
  // Jonbindning: alla skal
  const RJ = [20, 36, 52];
  const KARNA = 13, ER = 5.5;
  // Riktningarna för bindningarna kring en atom (grader, y nedåt): den första fritt, de följande räknade från den
  // första. Kol som ett kors (som metan i Materias figurer), kväve tre åt olika håll, syre vinklat som vattnet i
  // Materias bilder (H–O–H nedåt, 104,5°).
  const FORST = { C: 0, N: 150, O: 142.25, H: 0, Cl: 0 };
  // När alla grannar är ändatomer (bara bundna hit) ställs de som i läroböckerna: en granne vågrätt (O=O som i skiss c),
  // vatten vinklat nedåt som i Materias figurer, metan som ett kors, och ammoniak med väteatomerna till vänster, höger
  // och nedåt, så att det fria elektronparet får en fri sida uppåt (Joachim 2026-12-30: fria par på den fria sidan).
  const STJARNA = { 1: [0], 2: { O: [142.25, 37.75], N: [142.25, 37.75], def: [0, 180] }, 3: { N: [180, 0, 90], def: [0, 180, 90] }, 4: { def: [0, 180, 90, 270] } };
  const SEDAN = { C: [180, 90, 270], N: [-120, 120], O: [-104.5] };

  const h = (tag, attr, ...barn) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attr || {})) {
      if (v === null || v === undefined || v === false) continue;
      if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? '' : v);
    }
    barn.flat().forEach(b => { if (b !== null && b !== undefined && b !== false) e.append(b); });
    return e;
  };
  const s = (tag, attr, text) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attr || {})) e.setAttribute(k, v); if (text !== undefined) e.textContent = text; return e; };
  const r2 = n => Math.round(n * 100) / 100;
  const rad = g => g * Math.PI / 180;
  const vinkel = (a, b) => Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
  const avst = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const vDiff = (a, b) => { const d = Math.abs(((a - b) % 360 + 540) % 360 - 180); return d; };

  function hamta(url) {
    return fetch(url).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).catch(() => new Promise((ja, nej) => {
      const x = new XMLHttpRequest(); x.open('GET', url);
      x.onload = () => { try { ja(JSON.parse(x.responseText)); } catch (e) { nej(e); } };
      x.onerror = () => nej(new Error('kan inte läsa ' + url)); x.send();
    }));
  }

  function montera(rot) {
    // forsta: den första molekylen i ett uppdrag som jämför två (ett läge), annars null
    const st = { lage: L.lage({}), fritt: true, data: null, i: 0, steg: 0, klar: false, besked: null, vald: null, valdE: null, drag: null, forsta: null };

    // ---------- uppställningen ----------
    const knappFritt = h('button', { type: 'button', class: 'niva-knapp aktiv', 'aria-pressed': 'true', onclick: () => valjLage(true) }, 'Fritt bygge');
    const knappUppdrag = h('button', { type: 'button', class: 'niva-knapp', 'aria-pressed': 'false', 'aria-disabled': 'true', onclick: () => valjLage(false) }, 'Uppdrag');
    const lagen = h('div', { class: 'niva-valjare bv-lagen', role: 'group', 'aria-label': 'Läge' }, knappFritt, knappUppdrag);
    const rubrik = h('h2', { class: 'bv-rubrik' });
    const uppdragText = h('div', { class: 'bv-uppdrag' });
    const ladan = h('div', { class: 'bb-ladan' }, L.LADAN.map(t => h('button', { type: 'button', class: 'bb-atomknapp', 'data-atom': t,
      'aria-label': `Lägg till en ${L.ATOMSLAG[t].namn}atom`, onclick: () => laggTill(t) }, t)));
    const hjalp = h('p', { class: 'bv-hjalp' });
    const knappTaBort = h('button', { type: 'button', class: 'bv-nav-knapp', onclick: () => taBort() }, 'Ta bort atom');
    const knappTom = h('button', { type: 'button', class: 'bv-nav-knapp', onclick: () => { st.lage = L.lage({}); st.vald = null; st.valdE = null; andrat(); } }, 'Töm');
    const verktyg = h('div', { class: 'bb-verktyg' }, knappTaBort, knappTom);
    const knappForra = h('button', { type: 'button', class: 'bv-nav-knapp', onclick: () => gaTill(st.i - 1) }, 'Förra');
    const knappOm = h('button', { type: 'button', class: 'bv-nav-knapp', onclick: () => gaTill(st.i) }, 'Börja om');
    const knappNasta = h('button', { type: 'button', class: 'bv-nav-knapp', onclick: () => gaTill(st.i + 1) }, 'Nästa');
    const nav = h('div', { class: 'bv-nav', hidden: true }, knappForra, knappOm, knappNasta);
    const forstaRuta = h('div', { class: 'bb-forsta', hidden: true });
    const vanster = h('div', { class: 'bv-panel bv-vanster' }, uppdragText, forstaRuta,
      h('div', null, h('span', { class: 'bv-etikett' }, 'Atomer'), ladan), hjalp, verktyg, nav);

    const svg = s('svg', { viewBox: `0 0 ${W} ${H}`, class: 'bb-bygge', role: 'group', 'aria-label': 'Bygget' });
    const under = h('div', { class: 'bb-under', 'aria-live': 'polite' });
    const besked = h('p', { class: 'bv-besked', 'aria-live': 'polite' });
    const mitt = h('div', { class: 'bv-mitt' }, svg, under, besked);

    const lista = h('dl', { class: 'bv-avlasning bb-avlasning' });
    const not = h('p', { class: 'bv-not' }, 'Avläsningen visas när uppdraget är klart.');
    const kontrollera = h('button', { type: 'button', class: 'bv-kontrollera', onclick: () => tryckKontrollera() }, 'Kontrollera');
    const hoger = h('div', { class: 'bv-panel bv-hoger' }, h('h3', { class: 'bv-avlasning-rubrik' }, 'Avläsning'), lista, not, kontrollera);

    rot.replaceChildren(lagen, h('div', { class: 'bv-ram bb-ram' }, rubrik, h('div', { class: 'bv-yta' }, vanster, mitt, hoger)));

    // ---------- mått ----------
    const jon = () => L.arJon(st.lage);
    const radie = (t, j) => j ? RJ[L.grundSkal(L.ATOMSLAG[t].Z).length - 1] : RK[t];
    const bindLangd = (ta, tb, n) => { const ra = RK[ta], rb = RK[tb], o = 0.5 * Math.min(ra, rb) * (1 + 0.35 * (n - 1)); return ra + rb - o; };
    const iRutan = (p, r) => ({ x: Math.max(r + 2, Math.min(W - r - 2, p.x)), y: Math.max(r + 2, Math.min(H - r - 2, p.y)) });
    // Krockar platsen med någon annan atom (utom de som räknas upp)?
    const krock = (p, t, utom, j) => st.lage.atomer.some((a, k) => utom.indexOf(k) < 0 && avst(p, a) < radie(t, j) + radie(a.t, j) - (j ? -10 : 6));
    const utanfor = (p, r) => p.x < r + 2 || p.x > W - r - 2 || p.y < r + 2 || p.y > H - r - 2;

    function friPlats(t) {
      const j = jon() || L.ATOMSLAG[t].metall, r = radie(t, j), kand = [];
      for (let y = r + 4; y <= H - r - 4; y += 12) for (let x = r + 4; x <= W - r - 4; x += 12) kand.push({ x, y });
      const mal = st.lage.atomer.length ? { x: W / 2, y: H / 2 } : { x: W / 2, y: H / 2 - 10 };
      kand.sort((a, b) => avst(a, mal) - avst(b, mal));
      const p = kand.find(q => !st.lage.atomer.some(a => avst(q, a) < r + radie(a.t, j) + 18));
      return p || kand[0];
    }
    // Platsen för en ny atom bunden till atom i: först de vanliga riktningarna, annars den friaste
    function bundenPlats(i, t) {
      const a = st.lage.atomer[i], bi = L.bindningarTill(st.lage, i), d = bindLangd(a.t, t, 1);
      const riktningar = bi.map(b => vinkel(a, st.lage.atomer[L.granne(b, i)]));
      const forslag = [];
      if (!bi.length) forslag.push(FORST[a.t] || 0);
      else (SEDAN[a.t] || []).forEach(o => forslag.push(riktningar[0] + o));
      const plats = g => ({ x: a.x + d * Math.cos(rad(g)), y: a.y + d * Math.sin(rad(g)) });
      const ok = g => { const p = plats(g); return !utanfor(p, RK[t]) && !krock(p, t, [i], false) && riktningar.every(x => vDiff(x, g) > 40); };
      for (const g of forslag) if (ok(g)) return plats(g);
      let bast = null, poang = -Infinity;
      for (let g = 0; g < 360; g += 10) {
        const p = plats(g), fri = riktningar.length ? Math.min(...riktningar.map(x => vDiff(x, g))) : 180;
        const v = fri - (krock(p, t, [i], false) ? 400 : 0) - (utanfor(p, RK[t]) ? 800 : 0);
        if (v > poang) { poang = v; bast = p; }
      }
      return iRutan(bast, RK[t]);
    }
    function stjarna(i) {
      const l = st.lage, a = l.atomer[i], bi = L.bindningarTill(l, i), gr = bi.map(b => L.granne(b, i));
      if (!gr.every(k => L.bindningarTill(l, k).length === 1)) return;
      // vinklat (vatten, ammoniak) bara när alla grannar har en bindning (väte, klor) och förblir ändatomer; annars rakt,
      // så att kolatomernas väteatomer inte hamnar över varandra (dimetyleter H₃C–O–CH₃ som i läroböckernas strukturformler)
      const v = STJARNA[gr.length], enkla = gr.every(k => L.ATOMSLAG[l.atomer[k].t].bindningar === 1);
      const vinklar = Array.isArray(v) ? v : v && ((enkla && v[a.t]) || v.def);
      if (!vinklar) return;
      const ny = gr.map((k, n) => { const d = bindLangd(a.t, l.atomer[k].t, bi[n].n); return { x: r2(a.x + d * Math.cos(rad(vinklar[n]))), y: r2(a.y + d * Math.sin(rad(vinklar[n]))) }; });
      // (bara om de nya platserna är fria och ryms)
      if (ny.some((p, n) => utanfor(p, RK[l.atomer[gr[n]].t]) || krock(p, l.atomer[gr[n]].t, [i].concat(gr), false))) return;
      gr.forEach((k, n) => { l.atomer[k].x = ny[n].x; l.atomer[k].y = ny[n].y; });
    }
    function bredvid(i, t) {
      const a = st.lage.atomer[i], d = radie(a.t, true) + radie(t, true) + 26;
      for (const g of [0, 180, 90, 270, 45, 135, 225, 315]) { const p = { x: a.x + d * Math.cos(rad(g)), y: a.y + d * Math.sin(rad(g)) };
        if (!utanfor(p, radie(t, true)) && !krock(p, t, [], true)) return p; }
      return friPlats(t);
    }

    // ---------- ändringar ----------
    function andrat() { st.besked = null; rita(); }
    // En molekyl i taget: utan vald atom binds den nya till den atom som har flest lediga bindningar (den först byggda
    // vid lika), och har ingen några lediga till den först byggda (beskedet säger då att den är full)
    function bindTill() {
      const l = st.lage; let bast = -1, fri = -Infinity;
      l.atomer.forEach((a, k) => { const A = L.ATOMSLAG[a.t]; if (A.metall) return; const f = A.bindningar - L.parTill(l, k); if (f > fri) { fri = f; bast = k; } });
      return bast >= 0 ? bast : null;
    }
    function laggTill(t) {
      const l = st.lage, metall = L.ATOMSLAG[t].metall;
      let p, i = st.vald;
      if ((i === null || !l.atomer[i]) && l.atomer.length && !metall && !jon()) i = bindTill();
      if (i !== null && l.atomer[i]) {
        const kov = !metall && !jon() && !L.ATOMSLAG[l.atomer[i].t].metall;
        p = kov ? bundenPlats(i, t) : bredvid(i, t);
        l.atomer.push({ t, x: r2(p.x), y: r2(p.y) });
        if (kov) { l.bindningar.push({ a: i, b: l.atomer.length - 1, n: 1 }); stjarna(i); }
      } else {
        p = friPlats(t);
        l.atomer.push({ t, x: r2(p.x), y: r2(p.y) });
        st.vald = l.atomer.length - 1;
      }
      st.valdE = null;
      andrat();
    }
    function taBort() {
      const i = st.vald, l = st.lage;
      if (i === null || !l.atomer[i]) return;
      l.atomer.splice(i, 1);
      const ny = k => k > i ? k - 1 : k;
      l.bindningar = l.bindningar.filter(b => b.a !== i && b.b !== i).map(b => ({ a: ny(b.a), b: ny(b.b), n: b.n }));
      l.overforingar = l.overforingar.filter(o => o.fran !== i && o.till !== i).map(o => ({ fran: ny(o.fran), till: ny(o.till) }));
      // en molekyl i taget: lossnar bygget i flera delar blir den största kvar (den först byggda vid lika); är alla
      // delarna ensamma atomer (kolet borttaget ur metan) blir ytan tom
      if (!jon()) {
        const delar = L.molekyler(l);
        if (delar.length > 1) {
          const storst = delar.slice().sort((a, b) => b.length - a.length || a[0] - b[0])[0];
          st.lage = storst.length > 1 ? L.lage(L.utdrag(l, storst)) : L.lage({});   // (platserna följer med)
        }
      }
      st.vald = null; st.valdE = null;
      andrat();
    }
    function bytOrdning(bi) {
      const b = st.lage.bindningar[bi]; if (!b) return;
      b.n = b.n % 3 + 1;
      // atomerna flyttas närmare när skalen delar fler par (den med minst bindningar flyttas)
      const a = st.lage.atomer[b.a], c = st.lage.atomer[b.b], flytta = L.bindningarTill(st.lage, b.a).length <= L.bindningarTill(st.lage, b.b).length ? a : c, fast = flytta === a ? c : a;
      const g = vinkel(fast, flytta), d = bindLangd(a.t, c.t, b.n);
      flytta.x = r2(fast.x + d * Math.cos(rad(g))); flytta.y = r2(fast.y + d * Math.sin(rad(g)));
      andrat();
    }
    function flyttaElektron(fran, till) {
      if (fran === till || !st.lage.atomer[fran] || !st.lage.atomer[till]) return;
      st.lage.overforingar.push({ fran, till }); st.valdE = null; andrat();
    }
    function tillbaka(k) { st.lage.overforingar.splice(k, 1); st.valdE = null; andrat(); }
    // Släppt efter att ha dragits: kovalent binds atomen till den närmaste atom vars skal den går in i. Skulle bygget
    // bli två molekyler (atomen släppt utanför skalen, eller en atom i mitten av molekylen) går allt tillbaka som det
    // var före draget (fore).
    function slapp(i, fore) {
      bindVidSlapp(i);
      if (!jon() && fore && L.molekyler(st.lage).length > 1) st.lage = fore;
    }
    function bindVidSlapp(i) {
      const l = st.lage, a = l.atomer[i];
      if (jon()) return;
      const fore = {};
      L.bindningarTill(l, i).forEach(b => { fore[L.granne(b, i)] = b.n; });
      l.bindningar = l.bindningar.filter(b => b.a !== i && b.b !== i);
      if (L.ATOMSLAG[a.t].metall) return;
      let bast = -1, d0 = Infinity;
      l.atomer.forEach((c, k) => { if (k === i || L.ATOMSLAG[c.t].metall) return; const d = avst(a, c);
        if (d < RK[a.t] + RK[c.t] - 4 && d < d0) { d0 = d; bast = k; } });
      if (bast < 0) return;
      const n = fore[bast] || 1, c = l.atomer[bast], g = vinkel(c, a), d = bindLangd(a.t, c.t, n);
      const p = iRutan({ x: c.x + d * Math.cos(rad(g)), y: c.y + d * Math.sin(rad(g)) }, RK[a.t]);
      a.x = r2(p.x); a.y = r2(p.y);
      l.bindningar.push({ a: bast, b: i, n });
    }

    const u = () => st.data && st.data.uppdrag[st.i];
    function valjLage(fritt) {
      if (!fritt && !st.data) return;
      st.fritt = fritt;
      if (fritt) { st.lage = L.lage({}); st.vald = null; st.valdE = null; st.besked = null; st.forsta = null; rita(); } else gaTill(st.i);
    }
    function gaTill(i) {
      if (!st.data) return;
      st.i = Math.max(0, Math.min(st.data.uppdrag.length - 1, i));
      st.lage = L.lage(u().start); st.steg = 0; st.klar = false; st.besked = null; st.vald = null; st.valdE = null; st.forsta = null;
      // startlägen utan platser: atomerna i en rad
      st.lage.atomer.forEach((a, k) => { if (a.x === undefined) { a.x = 70 + k * 90; a.y = H / 2; } });
      rita();
    }
    function tryckKontrollera() {
      if (!st.fritt && st.klar) { if (st.i < st.data.uppdrag.length - 1) gaTill(st.i + 1); return; }
      if (st.fritt) st.besked = L.friBesked(st.lage);
      else {
        const r = L.kontrollera(st.data, u(), st.steg, st.lage, st.forsta);
        st.besked = r;
        // den första av två molekyler: ut till panelen, och ytan blir tom för den andra
        if (r.ratt && r.forsta) { st.forsta = L.lage(st.lage); st.lage = L.lage({}); st.vald = null; st.valdE = null; }
        else if (r.ratt && r.klar) st.klar = true;
        else if (r.ratt) { st.steg++; st.forsta = null; }
      }
      rita();
    }

    // ---------- pekare: dra och tryck ----------
    const punkt = ev => { const m = svg.getScreenCTM(); if (!m) return { x: 0, y: 0 }; const p = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m.inverse()); return { x: p.x, y: p.y }; };
    svg.addEventListener('pointerdown', ev => {
      const mal = ev.target.closest('[data-atomnr], [data-elektron], [data-bindning], [data-tillbaka]');
      st.drag = { mal: mal ? { atom: mal.getAttribute('data-atomnr'), elektron: mal.getAttribute('data-elektron'), bindning: mal.getAttribute('data-bindning'), tillbaka: mal.getAttribute('data-tillbaka') } : null,
        start: punkt(ev), drar: false, id: ev.pointerId };
      try { svg.setPointerCapture(ev.pointerId); } catch (e) { /* (äldre webbläsare) */ }
    });
    svg.addEventListener('pointermove', ev => {
      const d = st.drag; if (!d || d.id !== ev.pointerId || !d.mal) return;
      const p = punkt(ev);
      if (!d.drar && avst(p, d.start) < 6) return;
      if (!d.drar) d.fore = L.lage(st.lage);   // läget före draget (atomen går tillbaka om bygget skulle delas)
      d.drar = true;
      if (d.mal.atom !== null) { const a = st.lage.atomer[+d.mal.atom], q = iRutan(p, radie(a.t, jon())); a.x = r2(q.x); a.y = r2(q.y); st.besked = null; rita(); }
      else if (d.mal.elektron !== null) { d.spok = p; rita(); }
    });
    const slut = ev => {
      const d = st.drag; st.drag = null;
      if (!d || d.id !== ev.pointerId) return;
      const p = punkt(ev);
      if (d.drar && d.mal && d.mal.atom !== null) { slapp(+d.mal.atom, d.fore); st.vald = +d.mal.atom; andrat(); return; }
      if (d.drar && d.mal && d.mal.elektron !== null) {
        const till = st.lage.atomer.findIndex(a => avst(p, a) < radie(a.t, true) + 10);
        if (till >= 0) flyttaElektron(+d.mal.elektron, till); else rita();
        return;
      }
      if (ev.type === 'pointercancel') { rita(); return; }
      // ett tryck
      if (!d.mal) { if (st.valdE !== null) { const till = st.lage.atomer.findIndex(a => avst(p, a) < radie(a.t, true) + 10); if (till >= 0) { flyttaElektron(st.valdE, till); return; } }
        st.vald = null; st.valdE = null; rita(); return; }
      if (d.mal.tillbaka !== null) { tillbaka(+d.mal.tillbaka); return; }
      if (d.mal.bindning !== null) { bytOrdning(+d.mal.bindning); return; }
      if (d.mal.elektron !== null) { st.valdE = st.valdE === +d.mal.elektron ? null : +d.mal.elektron; rita(); return; }
      if (d.mal.atom !== null) {
        const i = +d.mal.atom;
        if (st.valdE !== null && st.valdE !== i) { flyttaElektron(st.valdE, i); return; }
        st.vald = st.vald === i ? null : i; st.valdE = null; rita();
      }
    };
    svg.addEventListener('pointerup', slut);
    svg.addEventListener('pointercancel', slut);
    svg.addEventListener('keydown', ev => {
      if (ev.key !== 'Enter' && ev.key !== ' ') return;
      const m = ev.target.closest('[data-atomnr], [data-bindning], [data-tillbaka]'); if (!m) return;
      ev.preventDefault();
      if (m.hasAttribute('data-bindning')) bytOrdning(+m.getAttribute('data-bindning'));
      else if (m.hasAttribute('data-tillbaka')) tillbaka(+m.getAttribute('data-tillbaka'));
      else { const i = +m.getAttribute('data-atomnr'); st.vald = st.vald === i ? null : i; rita(); }
    });

    // ---------- ritningen ----------
    function rita() {
      const fritt = st.fritt, up = !fritt && u(), j = jon();
      // ett uppdrag om jonbindning (jon: true i data): jonbindningens hjälptext och avläsning från början, också innan
      // en metall står på ytan (Joachim 2027-01-01, M5 färdighet 8)
      const jonUpp = !!(up && up.jon);
      knappFritt.classList.toggle('aktiv', fritt); knappFritt.setAttribute('aria-pressed', String(fritt));
      knappUppdrag.classList.toggle('aktiv', !fritt); knappUppdrag.setAttribute('aria-pressed', String(!fritt));
      rubrik.textContent = fritt ? 'Bindningsbyggaren · Fritt bygge' : `Bindningsbyggaren · Uppdrag ${st.i + 1} av ${st.data.uppdrag.length}`;
      if (fritt) uppdragText.replaceChildren(h('p', null, 'Bygg en molekyl eller ett salt. Avläsningen visar direkt vad du har byggt.'));
      else {
        const nu = up.steg.length > 1 && !st.klar && up.steg[st.steg].text;
        uppdragText.replaceChildren(...[h('p', { class: 'bv-uppdrag-etikett' }, 'Uppdrag'), h('p', null, up.text),
          nu && h('p', { class: 'bv-steg' }, `Steg ${st.steg + 1} av ${up.steg.length}: ${nu}`)].filter(Boolean));
      }
      // den första av två molekyler, som en liten strukturformel
      forstaRuta.hidden = fritt || !st.forsta;
      forstaRuta.replaceChildren(...(!forstaRuta.hidden ? [h('span', { class: 'bv-etikett' }, 'Din första molekyl'),
        strukturer(st.forsta, L.molekyler(st.forsta), 0.5, 15)] : []));
      hjalp.replaceChildren(...(j || jonUpp
        ? ['Dra en elektron från en atom till en annan för jonbindning. Du kan också trycka på elektronen och sedan på atomen.']
        : ['Lägg atomerna så att skalen går in i varandra för kovalent bindning.',
          'Tryck på en atom för att välja den: nästa atom binds till den. Tryck på ett elektronpar för dubbel- eller trippelbindning.'])
        .map(t => h('span', { class: 'bb-hjalprad' }, t)));
      knappTaBort.disabled = st.vald === null; knappTom.disabled = !st.lage.atomer.length;
      nav.hidden = fritt;
      if (!fritt) { knappForra.disabled = st.i === 0; knappNasta.disabled = st.i === st.data.uppdrag.length - 1; }

      const b = st.besked, visas = fritt || st.klar;
      const avl = L.avlasning(st.lage, { valdAtom: st.vald }), rb = fritt && !jon() ? avl.regelbrott : null;
      ritaBygge(rb ? { ratt: false, atom: rb.atom, bindning: rb.bindning, regelbrott: rb } : b, visas);

      besked.className = 'bv-besked' + (b ? (b.ratt === true ? ' ratt' : b.ratt === false ? ' fel' : '') : '');
      besked.textContent = b ? b.text : fritt ? 'Tryck på Kontrollera när du vill veta om bygget stämmer.' : 'Tryck på Kontrollera när du är klar.';
      // ett regelbrott: vad som är fel och hur det rättas står direkt i raden, utan Kontrollera
      if (rb) { besked.className = 'bv-besked fel bb-felbesked'; besked.replaceChildren(h('strong', null, rb.vad), ' ', rb.hur); }

      // avläsningen och texten under bygget (rader med ett tredje fält true visas röda)
      if (visas) {
        lista.replaceChildren(...avl.rader.map(([k, v, rod]) => h('div', { class: 'bv-avl-rad' + (k === 'Strukturformel' ? ' bb-avl-struktur' : '') + (rod ? ' bb-avl-fel' : '') }, h('dt', null, k),
          h('dd', null, k === 'Strukturformel' && v !== '–' ? strukturer(st.lage, avl.molekyler, 0.5, 15) : String(v).replace(/ u$/gm, '\u00a0u').split('\n').flatMap((x, n) => n ? [h('br'), x] : [x])))));
      } else {
        lista.replaceChildren(...(j || jonUpp ? ['Bindning', 'Joner', 'Laddning totalt', 'Formel', 'Formelmassa']
          : ['Bindning', 'Formel', 'Elektronpar', 'Formelmassa']).map(k => h('div', { class: 'bv-avl-rad' }, h('dt', null, k), h('dd', null, '?'))));
      }
      not.hidden = visas;
      const delar = [];
      if (rb) {
        // ett regelbrott: ingen strukturformel och ingen rad under bilden (beskedet står i raden)
      } else if (avl.typ === 'kovalent' && visas && st.lage.bindningar.length) {
        delar.push(h('div', { class: 'bb-struktur-stor' }, strukturer(st.lage, avl.molekyler, 0.8, 22)));
        if (avl.beskrivning) delar.push(h('p', { class: 'bb-undertext' }, avl.beskrivning));
      } else if (avl.typ === 'jon' && visas && avl.klart) {
        delar.push(h('p', { class: 'bb-undertext' }, '+ och − dras till varandra: jonbindning'), h('p', { class: 'bb-formel-stor' }, avl.formel));
      } else if (avl.typ !== 'jon' && !jonUpp && st.lage.atomer.length) delar.push(h('p', { class: 'bb-undertext' }, 'Delade elektronpar ritas där skalen går in i varandra.'));
      under.replaceChildren(...delar);
      kontrollera.textContent = !fritt && st.klar ? (st.i < st.data.uppdrag.length - 1 ? 'Nästa uppdrag' : 'Alla uppdrag klara') : 'Kontrollera';
      kontrollera.disabled = !fritt && st.klar && st.i === st.data.uppdrag.length - 1;
    }

    // Strukturformlerna, en per molekyl (mols) i läget l, ritade efter var atomerna står
    function strukturer(l, mols, skala, F) {
      const ut = h('span', { class: 'bb-strukturer' });
      (mols || []).forEach(m => {
        const at = m.map(i => l.atomer[i]), minX = Math.min(...at.map(a => a.x)), minY = Math.min(...at.map(a => a.y));
        const pad = F * 0.8, bw = (Math.max(...at.map(a => a.x)) - minX) * skala + 2 * pad, bh = (Math.max(...at.map(a => a.y)) - minY) * skala + 2 * pad;
        const P = i => ({ x: r2((l.atomer[i].x - minX) * skala + pad), y: r2((l.atomer[i].y - minY) * skala + pad) });
        const g = s('svg', { viewBox: `0 0 ${r2(bw)} ${r2(bh)}`, width: r2(bw), height: r2(bh), role: 'img',
          'aria-label': 'Strukturformel ' + L.snygg(L.formelAv(L.rakna(l, m))) });
        l.bindningar.filter(b => m.indexOf(b.a) >= 0).forEach(b => {
          const p = P(b.a), q = P(b.b), d = avst(p, q) || 1, ux = (q.x - p.x) / d, uy = (q.y - p.y) / d, k = F * 0.55;
          for (let n = 0; n < b.n; n++) { const o = (n - (b.n - 1) / 2) * F * 0.2;
            g.append(s('line', { x1: r2(p.x + ux * k - uy * o), y1: r2(p.y + uy * k + ux * o), x2: r2(q.x - ux * k - uy * o), y2: r2(q.y - uy * k + ux * o),
              stroke: F > 18 ? '#1b2a36' : 'currentColor', 'stroke-width': F > 18 ? 1.8 : 1.4 })); }
        });
        m.forEach(i => { const p = P(i); g.append(s('text', { x: p.x, y: r2(p.y + F * 0.35), 'text-anchor': 'middle', 'font-size': F, fill: 'currentColor' }, l.atomer[i].t)); });
        ut.append(g);
      });
      return ut;
    }

    // Vyn: bygget förstorat, minst 300 enheter brett (som skisserna med en molekyl), hela ytan när bygget är stort.
    // Medan en atom eller elektron dras står vyn still.
    const VYMIN = 300;
    function vy() {
      const l = st.lage, j = jon();
      if (!l.atomer.length) { const w0 = VYMIN, h0 = w0 * H / W; return [(W - w0) / 2, (H - h0) / 2, w0, h0]; }
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      l.atomer.forEach(a => { const r = radie(a.t, j) + 14; x0 = Math.min(x0, a.x - r); x1 = Math.max(x1, a.x + r); y0 = Math.min(y0, a.y - r); y1 = Math.max(y1, a.y + r + (j ? 34 : 0)); });
      let w = Math.max(x1 - x0, VYMIN), hh = Math.max(y1 - y0, VYMIN * H / W);
      if (w / hh > W / H) hh = w * H / W; else w = hh * W / H;
      if (w >= W) return [0, 0, W, H];
      const cx = Math.max(w / 2, Math.min(W - w / 2, (x0 + x1) / 2)), cy = Math.max(hh / 2, Math.min(H - hh / 2, (y0 + y1) / 2));
      return [cx - w / 2, cy - hh / 2, w, hh].map(r2);
    }
    function ritaBygge(b, visas) {
      const l = st.lage, j = jon();
      if (!(st.drag && st.drag.drar)) svg.setAttribute('viewBox', vy().join(' '));
      svg.replaceChildren();
      svg.setAttribute('aria-label', l.atomer.length ? `Bygget: ${l.atomer.map(a => L.ATOMSLAG[a.t].namn).join(', ')}` : 'Bygget är tomt');
      const rodAtom = b && b.ratt === false && b.atom !== undefined ? b.atom : -1, rodBindning = b && b.ratt === false && b.bindning !== undefined ? b.bindning : -1;
      if (j) return ritaJoner(rodAtom, visas);
      // skalen först (de går in i varandra), sedan elektronerna och kärnorna
      // ett regelbrott (Joachim 2026-12-31, variant B): en ljusröd yta bakom atomen som bryter mot regeln
      const rb = b && b.regelbrott;
      if (rb) { const a = l.atomer[rb.atom];
        svg.append(s('circle', { class: 'bb-felyta', cx: a.x, cy: a.y, r: RK[a.t] + 8, fill: F.fel, 'fill-opacity': 0.16, stroke: 'none' })); }
      l.atomer.forEach((a, i) => {
        const fel = i === rodAtom, R = RK[a.t];
        svg.append(s('circle', { class: 'bb-skal' + (fel ? ' fel' : ''), cx: a.x, cy: a.y, r: R, fill: 'none', stroke: fel ? F.fel : F.skal, 'stroke-width': fel ? 2.5 : 1.4, 'stroke-opacity': fel ? 1 : 0.55 }));
        if (i === st.vald) svg.append(s('circle', { class: 'bb-vald', cx: a.x, cy: a.y, r: R + 5, fill: 'none', stroke: F.vald, 'stroke-width': 2, 'stroke-dasharray': '5 4' }));
      });
      // de delade elektronparen, där skalen går in i varandra
      l.bindningar.forEach((bd, bi) => {
        const a = l.atomer[bd.a], c = l.atomer[bd.b], d = avst(a, c) || 1, ux = (c.x - a.x) / d, uy = (c.y - a.y) / d;
        const m = (d - RK[c.t] + RK[a.t]) / 2, mx = a.x + ux * m, my = a.y + uy * m;
        const fel = bi === rodBindning || (rodAtom >= 0 && (bd.a === rodAtom || bd.b === rodAtom) && b && b.kod !== 'inte-fullt' && !b.regelbrott);
        const g = s('g', { class: 'bb-par', 'data-bindning': bi, tabindex: 0, role: 'button', 'aria-label': `${['', 'Enkelbindning', 'Dubbelbindning', 'Trippelbindning'][bd.n]} mellan ${L.ATOMSLAG[a.t].namn} och ${L.ATOMSLAG[c.t].namn}. Tryck för att byta.` });
        g.append(s('circle', { cx: r2(mx), cy: r2(my), r: 16, fill: 'transparent' }));
        const antal = 2 * bd.n;
        for (let k = 0; k < antal; k++) { const o = (k - (antal - 1) / 2) * (ER * 2 + 0.6);
          g.append(elektron(mx - uy * o, my + ux * o, fel ? F.fel : F.guld)); }
        svg.append(g);
      });
      // egna elektroner (par och ensamma) där det inte finns bindningar, och kärnan. De ensamma elektronernas platser
      // sparas för pilen vid ett regelbrott.
      const ensamma = l.atomer.map(() => []);
      l.atomer.forEach((a, i) => {
        const R = RK[a.t], gr = L.egnaGrupper(l, i), upptagna = L.bindningarTill(l, i).map(bd => vinkel(a, l.atomer[L.granne(bd, i)]));
        const grupper = []; for (let k = 0; k < gr.par; k++) grupper.push(2); for (let k = 0; k < gr.ensamma; k++) grupper.push(1);
        const vinklar = friaVinklar(upptagna, grupper.length);
        grupper.forEach((n, q) => {
          const bast = vinklar[q], fel = i === rodAtom;
          if (n === 1) ensamma[i].push({ x: a.x + R * Math.cos(rad(bast)), y: a.y + R * Math.sin(rad(bast)) });
          (n === 2 ? [-9, 9] : [0]).forEach(dg => svg.append(elektron(a.x + R * Math.cos(rad(bast + dg)), a.y + R * Math.sin(rad(bast + dg)), fel && b.kod === 'inte-fullt' ? F.fel : F.elektron)));
        });
        svg.append(karna(a, i));
      });
      // en streckad pil från atomen som ska flyttas till den ensamma elektron hos atomen den ska bindas till, som det nya
      // elektronparet bildas med (Joachim 2026-12-31); den närmaste om de är flera, atomen om den inte har någon
      if (rb && rb.flytta !== null && rb.till !== null) {
        const p = l.atomer[rb.flytta], q = l.atomer[rb.till];
        const mal = ensamma[rb.till].slice().sort((e1, e2) => avst(p, e1) - avst(p, e2))[0] || null;
        const T = mal || q, d = avst(p, T) || 1, ux = (T.x - p.x) / d, uy = (T.y - p.y) / d;
        // bågen går åt den sida där elektronen sitter (sett från linjen mellan atomerna), uppåt när den pekar på atomen,
        // högt nog att gå över atomerna emellan
        const kryss = (vx, vy) => (q.x - p.x) * vy - (q.y - p.y) * vx;   // vilken sida om linjen p → q
        let nx = uy, ny = -ux;
        const sida = mal ? kryss(mal.x - p.x, mal.y - p.y) : 0;
        if (Math.abs(sida) > 0.5 ? kryss(nx, ny) * sida < 0 : ny > 0) { nx = -nx; ny = -ny; }
        const mx = (p.x + T.x) / 2 + nx * d * 0.6, my = (p.y + T.y) / 2 + ny * d * 0.6;
        const enh = (x, y, fx, fy) => { const L0 = Math.hypot(fx - x, fy - y) || 1; return [(fx - x) / L0, (fy - y) / L0]; };
        const [ax, ay] = enh(p.x, p.y, mx, my), [bx, by] = enh(T.x, T.y, mx, my), slut = mal ? ER + 3 : KARNA + 7;
        const x1 = p.x + ax * (KARNA + 6), y1 = p.y + ay * (KARNA + 6), x2 = T.x + bx * slut, y2 = T.y + by * slut;
        const g = vinkel({ x: mx, y: my }, { x: x2, y: y2 }), sp = 9;
        svg.append(s('path', { class: 'bb-felpil', d: `M${r2(x1)} ${r2(y1)}Q${r2(mx)} ${r2(my)} ${r2(x2)} ${r2(y2)}`, fill: 'none', stroke: F.fel, 'stroke-width': 2.2, 'stroke-dasharray': '6 4' }),
          s('path', { class: 'bb-felpilspets', d: `M${r2(x2 - sp * Math.cos(rad(g - 28)))} ${r2(y2 - sp * Math.sin(rad(g - 28)))}L${r2(x2)} ${r2(y2)}L${r2(x2 - sp * Math.cos(rad(g + 28)))} ${r2(y2 - sp * Math.sin(rad(g + 28)))}`, fill: 'none', stroke: F.fel, 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
      }
    }
    // Platserna för k grupper av egna elektroner (par och ensamma) kring en atom med bindningar åt hållen upptagna:
    // jämnt på den fria sidan (Joachim 2026-12-30). Luckorna mellan bindningarna får grupperna en i taget, var och en
    // till den lucka där avståndet mellan grannarna blir störst (vid lika den lucka vars mitt ligger närmast uppåt), och
    // i varje lucka står grupperna jämnt fördelade. Utan bindningar står de jämnt runt atomen, den första uppåt.
    function friaVinklar(upptagna, k) {
      if (!k) return [];
      if (!upptagna.length) return Array.from({ length: k }, (x, q) => -90 + 360 * q / k);
      const b = upptagna.map(g => ((g % 360) + 360) % 360).sort((x, y) => x - y);
      const luckor = b.map((g, q) => ({ fran: g, storlek: (q + 1 < b.length ? b[q + 1] : b[0] + 360) - g, n: 0 }));
      const mitt = l => l.fran + l.storlek / 2;
      for (let q = 0; q < k; q++) {
        let bast = luckor[0];
        luckor.forEach(l => { const v = l.storlek / (l.n + 2), v0 = bast.storlek / (bast.n + 2);
          if (v > v0 + 0.01 || (Math.abs(v - v0) <= 0.01 && vDiff(mitt(l), -90) < vDiff(mitt(bast), -90))) bast = l; });
        bast.n++;
      }
      const ut = [];
      luckor.forEach(l => { for (let m = 1; m <= l.n; m++) ut.push(r2(l.fran + l.storlek * m / (l.n + 1))); });
      return ut;
    }
    function elektron(x, y, farg) {
      const g = s('g', { class: 'bb-elektron', 'pointer-events': 'none' }), a = ER * 0.5;
      g.append(s('circle', { cx: r2(x), cy: r2(y), r: ER, fill: farg, stroke: '#fff', 'stroke-width': 1.1 }),
        s('path', { d: `M${r2(x - a)} ${r2(y)}H${r2(x + a)}`, stroke: '#fff', 'stroke-width': 1.5, 'stroke-linecap': 'round' }));
      return g;
    }
    function karna(a, i) {
      const A = L.ATOMSLAG[a.t], g = s('g', { class: 'bb-atom', 'data-atomnr': i, tabindex: 0, role: 'button',
        'aria-label': `${L.ATOMSLAG[a.t].namn}atom${st.vald === i ? ', vald' : ''}`, 'aria-pressed': String(st.vald === i) });
      // träffytan: hela skalet (pekskärm), under elektronparen
      g.append(s('circle', { cx: a.x, cy: a.y, r: Math.max(KARNA + 8, (jon() ? radie(a.t, true) : RK[a.t]) * 0.55), fill: 'transparent' }),
        s('circle', { cx: a.x, cy: a.y, r: KARNA, fill: A.farg, stroke: A.t === 'H' || A.farg === '#FFFFFF' ? '#1b2a36' : 'rgba(27,42,54,.55)', 'stroke-width': a.t === 'H' ? 1.4 : 1 }),
        s('text', { x: a.x, y: r2(a.y + 4.6), 'text-anchor': 'middle', 'font-size': a.t.length > 1 ? 12 : 13.5, fill: A.text, 'pointer-events': 'none', class: 'bb-tecken' }, a.t));
      return g;
    }

    // Jonbindning: alla skal, elektronerna som flyttas guld, en streckad båge från platsen de lämnade (skiss a)
    function ritaJoner(rodAtom, visas) {
      const l = st.lage, b = st.besked, ut = [], pos = [];
      l.atomer.forEach((a, i) => {
        const sk = L.jonSkal(l, i), grund = L.grundSkal(L.ATOMSLAG[a.t].Z), fel = i === rodAtom;
        grund.forEach((x, n) => svg.append(s('circle', { cx: a.x, cy: a.y, r: RJ[n], fill: 'none', stroke: fel && n === grund.length - 1 ? F.fel : F.skal,
          'stroke-width': fel && n === grund.length - 1 ? 2.5 : 1.3, 'stroke-opacity': fel ? 1 : 0.55 })));
        if (i === st.vald) svg.append(s('circle', { cx: a.x, cy: a.y, r: RJ[grund.length - 1] + 6, fill: 'none', stroke: F.vald, 'stroke-width': 2, 'stroke-dasharray': '5 4' }));
        pos.push({ sk, grund });
      });
      // var varje elektron i valensskalet står: mottagna närmast givaren, lämnade platser närmast mottagaren
      const spok = [], lamnad = {}, mottagna = l.atomer.map(() => []);
      l.overforingar.forEach((o, k) => mottagna[o.till].push(k));
      const givna = l.atomer.map(() => []); l.overforingar.forEach((o, k) => givna[o.fran].push(k));
      l.atomer.forEach((a, i) => {
        const { sk, grund } = pos[i], y = grund.length - 1;
        sk.e.forEach((antal, n) => {
          const R = RJ[n];
          const mott = n === y ? mottagna[i] : [];
          const vinklar = []; for (let k = 0; k < antal; k++) vinklar.push(-90 + 360 / antal * k);
          // de mottagna tar platserna närmast givaren
          const fria = vinklar.slice(), plats = {};
          mott.forEach(k => { const g0 = vinkel(a, l.atomer[l.overforingar[k].fran]); let bi = 0;
            fria.forEach((g, q) => { if (vDiff(g, g0) < vDiff(fria[bi], g0)) bi = q; }); plats[k] = fria.splice(bi, 1)[0]; });
          mott.forEach(k => { const g = plats[k], x = a.x + R * Math.cos(rad(g)), yy = a.y + R * Math.sin(rad(g));
            const e = elektron(x, yy, F.guld); e.setAttribute('pointer-events', 'auto'); e.setAttribute('data-tillbaka', k); e.setAttribute('tabindex', 0); e.setAttribute('role', 'button');
            e.setAttribute('aria-label', 'Flyttad elektron. Tryck för att flytta tillbaka den.'); e.querySelector('circle').setAttribute('r', ER + 0.5);
            const t = s('circle', { cx: r2(x), cy: r2(yy), r: 14, fill: 'transparent' }); e.prepend(t);
            svg.append(e); spok.push({ k, till: { x, y: yy } }); });
          const yttersta = n === sk.e.length - 1;
          fria.forEach(g => { const x = a.x + R * Math.cos(rad(g)), yy = a.y + R * Math.sin(rad(g));
            if (yttersta) {
              const e = s('g', { class: 'bb-elektron-drag' + (st.valdE === i ? ' vald' : ''), 'data-elektron': i, role: 'button', 'aria-label': `En elektron i ${L.ATOMSLAG[a.t].namn}atomens yttersta skal. Dra den till en annan atom.` });
              e.append(s('circle', { cx: r2(x), cy: r2(yy), r: 14, fill: 'transparent' }));
              const ee = elektron(x, yy, st.valdE === i ? F.guld : F.elektron); e.append(ee);
              svg.append(e);
            } else svg.append(elektron(x, yy, F.elektron));
          });
        });
        // de lämnade platserna: streckade ringar i valensskalet, närmast mottagaren
        const R = RJ[grund.length - 1], antal = grund[grund.length - 1];
        const vinklar = []; for (let k = 0; k < antal; k++) vinklar.push(-90 + 360 / antal * k);
        givna[i].forEach(k => { const g0 = vinkel(a, l.atomer[l.overforingar[k].till]); let bi = 0;
          vinklar.forEach((g, q) => { if (vDiff(g, g0) < vDiff(vinklar[bi], g0)) bi = q; });
          const g = vinklar.splice(bi, 1)[0], x = a.x + R * Math.cos(rad(g)), yy = a.y + R * Math.sin(rad(g));
          svg.append(s('circle', { cx: r2(x), cy: r2(yy), r: ER, fill: 'none', stroke: F.guld, 'stroke-width': 1.2, 'stroke-dasharray': '2 2' }));
          lamnad[k] = { x, y: yy }; });
        svg.append(karna(a, i));
        if (visas) {
          const p = L.avlasning(l).partiklar[i], R0 = RJ[grund.length - 1];
          svg.append(s('text', { x: a.x, y: r2(a.y + R0 + 20), 'text-anchor': 'middle', class: 'bb-jonnamn' }, p.namn));
          svg.append(s('text', { x: a.x, y: r2(a.y + R0 + 38), 'text-anchor': 'middle', class: 'bb-jonskal' }, p.skal));
        }
      });
      // bågarna: från platsen elektronen lämnade, över, till platsen den kom till
      spok.forEach(q => { q.fran = lamnad[q.k]; if (!q.fran) return; const mx = (q.fran.x + q.till.x) / 2, my = Math.min(q.fran.y, q.till.y) - 60;
        svg.prepend(s('path', { d: `M${r2(q.fran.x)} ${r2(q.fran.y)}Q${r2(mx)} ${r2(my)} ${r2(q.till.x)} ${r2(q.till.y)}`, fill: 'none', stroke: F.guld, 'stroke-width': 2, 'stroke-dasharray': '6 5' })); });
      // en elektron som dras
      if (st.drag && st.drag.spok) svg.append(elektron(st.drag.spok.x, st.drag.spok.y, F.guld));
    }

    rita();
    const url = rot.getAttribute('data-uppdrag');
    if (url) hamta(url).then(d => {
      st.data = d; knappUppdrag.removeAttribute('aria-disabled');
      // ?uppdrag=<id> öppnar ett visst uppdrag (för länkar och skärmbilder)
      const m = /[?&]uppdrag=([^&]+)/.exec(location.search), j = m ? d.uppdrag.findIndex(x => x.id === decodeURIComponent(m[1])) : -1;
      if (j >= 0) { st.i = j; valjLage(false); }
      rot.dispatchEvent(new CustomEvent('bindningsbyggaren-klar', { bubbles: true }));
    }).catch(() => { knappUppdrag.title = 'Uppdragen gick inte att läsa'; });
    rot.bindningsbyggaren = { st, rita, laggTill, taBort, bytOrdning, flyttaElektron, valjLage, gaTill, tryckKontrollera };   // för testerna
  }

  const starta = () => document.querySelectorAll('.bindningsbyggaren').forEach(montera);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', starta); else starta();
})();
