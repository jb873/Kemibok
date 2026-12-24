// atombyggaren.js – Atombyggaren, det första av byggverktygen i fliken Öva (arbetsorder Byggverktyg, 2026-12-23).
//
// Monteras på varje <div class="atombyggaren" data-uppdrag="data/atombyggaren.json"> på sidan. Reglerna står i
// js/byggverktyg/atombyggaren-logik.js (AtomLogik, laddas före den här filen); här finns bara ritningen och klicken.
// Uppställningen följer skisserna (Atombyggaren-skiss-a–c): vänster panel med uppdraget och räknarna, mitten med
// atomen och en rad för besked, höger panel med avläsningen och Kontrollera.
//   Fritt bygge: avläsningen visas direkt; Kontrollera prövar skalreglerna.
//   Uppdrag:     avläsningen är dold (frågetecken) tills uppdraget är klart.
// Fel spärras inte: beskedet står i raden under atomen och felet markeras i rött (#a8325e).
// Färgerna är Materias atomfigurers (verktyg/atommodeller.js): proton #C64B3A med vitt plus, neutron #8A8A8A,
// elektron #3D6BA8 med vitt minus. Inget sparas: verktyget börjar om när sidan laddas.
(function () {
  'use strict';
  const L = window.AtomLogik;
  const NS = 'http://www.w3.org/2000/svg';
  const F = { proton: '#C64B3A', neutron: '#8A8A8A', elektron: '#3D6BA8', fel: '#a8325e', skal: '#2d4a35' };
  const W = 440, C = W / 2, RADIER = [74, 112, 150, 188], ER = 9, KR = 7;

  const h = (tag, attr, ...barn) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attr || {})) {
      if (v === null || v === undefined || v === false) continue;
      if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? '' : v);
    }
    barn.flat().forEach(b => { if (b !== null && b !== undefined && b !== false) e.append(b); });
    return e;
  };
  const s = (tag, attr) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attr || {})) e.setAttribute(k, v); return e; };
  const r2 = n => Math.round(n * 100) / 100;

  // Hexagonal tätpackning som i figurerna (atommodeller.js): de punkter som ligger närmast mitten
  function packning(antal, r) {
    const d = 1.8 * r, pts = [];
    for (let i = -6; i <= 6; i++) for (let j = -6; j <= 6; j++) {
      const x = d * (i + j / 2), y = d * j * Math.sqrt(3) / 2;
      pts.push({ x, y, dist: Math.hypot(x, y), v: Math.atan2(y, x) });
    }
    pts.sort((a, b) => (a.dist - b.dist) || (a.v - b.v));
    return pts.slice(0, antal);
  }

  // JSON: fetch, och från en fil på disken (file://) XMLHttpRequest
  function hamta(url) {
    return fetch(url).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).catch(() => new Promise((ja, nej) => {
      const x = new XMLHttpRequest(); x.open('GET', url);
      x.onload = () => { try { ja(JSON.parse(x.responseText)); } catch (e) { nej(e); } };
      x.onerror = () => nej(new Error('kan inte läsa ' + url)); x.send();
    }));
  }

  function montera(rot) {
    const st = { lage: L.lage({}), fritt: true, data: null, i: 0, steg: 0, klar: false, karna: null, besked: null };

    // ---------- uppställningen ----------
    const knappFritt = h('button', { type: 'button', class: 'niva-knapp aktiv', 'aria-pressed': 'true', onclick: () => valjLage(true) }, 'Fritt bygge');
    const knappUppdrag = h('button', { type: 'button', class: 'niva-knapp', 'aria-pressed': 'false', 'aria-disabled': 'true', onclick: () => valjLage(false) }, 'Uppdrag');
    const lagen = h('div', { class: 'niva-valjare bv-lagen', role: 'group', 'aria-label': 'Läge' }, knappFritt, knappUppdrag);
    const rubrik = h('h2', { class: 'bv-rubrik' });
    const uppdragText = h('div', { class: 'bv-uppdrag' });
    const raknare = (del, namn) => {
      const ut = h('output', { class: 'bv-tal', 'aria-live': 'polite' }, '0');
      const minus = h('button', { type: 'button', class: 'bv-pm', 'aria-label': `En ${namn === 'Protoner' ? 'proton' : 'neutron'} färre`, onclick: () => andra(del, -1) }, '−');
      const plus = h('button', { type: 'button', class: 'bv-pm', 'aria-label': `En ${namn === 'Protoner' ? 'proton' : 'neutron'} till`, onclick: () => andra(del, 1) }, '+');
      return { rad: h('div', { class: 'bv-raknare', 'data-del': del }, h('span', { class: 'bv-etikett' }, namn), h('div', { class: 'bv-pm-rad' }, minus, ut, plus)), ut, minus, plus };
    };
    const rp = raknare('p', 'Protoner'), rn = raknare('n', 'Neutroner');
    const elektronDel = h('div', { class: 'bv-elektroner' }, h('span', { class: 'bv-etikett' }, 'Elektroner'),
      h('p', { class: 'bv-hjalp' }, 'Klicka på ett skal för att lägga till, på en elektron för att ta bort.'));
    const knappForra = h('button', { type: 'button', class: 'bv-nav-knapp', onclick: () => gaTill(st.i - 1) }, 'Förra');
    const knappOm = h('button', { type: 'button', class: 'bv-nav-knapp', onclick: () => gaTill(st.i) }, 'Börja om');
    const knappNasta = h('button', { type: 'button', class: 'bv-nav-knapp', onclick: () => gaTill(st.i + 1) }, 'Nästa');
    const nav = h('div', { class: 'bv-nav', hidden: true }, knappForra, knappOm, knappNasta);
    const vanster = h('div', { class: 'bv-panel bv-vanster' }, uppdragText, rp.rad, rn.rad, elektronDel, nav);

    const svg = s('svg', { viewBox: `0 0 ${W} ${W}`, class: 'bv-atom', role: 'img' });
    const besked = h('p', { class: 'bv-besked', 'aria-live': 'polite' });
    const mitt = h('div', { class: 'bv-mitt' }, svg, besked);

    const lista = h('dl', { class: 'bv-avlasning' });
    const not = h('p', { class: 'bv-not' }, 'Avläsningen visas när uppdraget är klart.');
    const kontrollera = h('button', { type: 'button', class: 'bv-kontrollera', onclick: () => tryckKontrollera() }, 'Kontrollera');
    const hoger = h('div', { class: 'bv-panel bv-hoger' }, h('h3', { class: 'bv-avlasning-rubrik' }, 'Avläsning'), lista, not, kontrollera);

    rot.replaceChildren(lagen, h('div', { class: 'bv-ram' }, rubrik, h('div', { class: 'bv-yta' }, vanster, mitt, hoger)));

    // ---------- ändringar ----------
    function andra(del, d) {
      const max = L.MAX[del], v = st.lage[del] + d;
      if (v < 0 || v > max) return;
      st.lage[del] = v; nollstallBesked(); rita();
    }
    function laggTill(skal) {
      const e = st.lage.e;
      if (e[skal] >= L.MAX.perSkal[skal] || L.summa(e) >= L.MAX.e) return;
      e[skal]++; nollstallBesked(); rita();
    }
    function taBort(skal) { if (st.lage.e[skal] > 0) { st.lage.e[skal]--; nollstallBesked(); rita(); } }
    function nollstallBesked() { st.besked = null; }

    const u = () => st.data && st.data.uppdrag[st.i];
    function valjLage(fritt) {
      if (!fritt && !st.data) return;
      st.fritt = fritt;
      if (fritt) { st.lage = L.lage({}); st.besked = null; rita(); } else gaTill(st.i);
    }
    function gaTill(i) {
      if (!st.data) return;
      st.i = Math.max(0, Math.min(st.data.uppdrag.length - 1, i));
      st.lage = L.lage(u().start); st.steg = 0; st.klar = false; st.besked = null;
      st.karna = { p: st.lage.p, n: st.lage.n };
      rita();
    }
    function tryckKontrollera() {
      if (!st.fritt && st.klar) { if (st.i < st.data.uppdrag.length - 1) gaTill(st.i + 1); return; }
      if (st.fritt) st.besked = L.friBesked(st.lage);
      else {
        const r = L.kontrollera(st.data, u(), st.steg, st.lage, { karna: st.karna });
        st.besked = r;
        if (r.ratt && r.klar) st.klar = true;
        else if (r.ratt) { st.steg++; st.karna = { p: st.lage.p, n: st.lage.n }; }
      }
      rita();
    }

    // ---------- ritningen ----------
    function rita() {
      const fritt = st.fritt, up = !fritt && u(), karnVy = up && up.visa === 'karna';
      knappFritt.classList.toggle('aktiv', fritt); knappFritt.setAttribute('aria-pressed', String(fritt));
      knappUppdrag.classList.toggle('aktiv', !fritt); knappUppdrag.setAttribute('aria-pressed', String(!fritt));
      rubrik.textContent = fritt ? 'Atombyggaren · Fritt bygge' : `Atombyggaren · Uppdrag ${st.i + 1} av ${st.data.uppdrag.length}`;

      // vänster: uppdraget eller instruktionen
      if (fritt) uppdragText.replaceChildren(h('p', null, 'Bygg vilken atom du vill. Avläsningen visar direkt vad du har byggt.'));
      else {
        const nu = up.steg.length > 1 && !st.klar && up.steg[st.steg].text;
        // (replaceChildren skriver null som text: bara de delar som finns)
        uppdragText.replaceChildren(...[h('p', { class: 'bv-uppdrag-etikett' }, 'Uppdrag'), h('p', null, up.text),
          nu && h('p', { class: 'bv-steg' }, `Steg ${st.steg + 1} av ${up.steg.length}: ${nu}`)].filter(Boolean));
      }
      elektronDel.hidden = !!karnVy;
      nav.hidden = fritt;
      if (!fritt) { knappForra.disabled = st.i === 0; knappNasta.disabled = st.i === st.data.uppdrag.length - 1; }
      rp.ut.textContent = st.lage.p; rn.ut.textContent = st.lage.n;
      rp.minus.disabled = st.lage.p === 0; rp.plus.disabled = st.lage.p === L.MAX.p;
      rn.minus.disabled = st.lage.n === 0; rn.plus.disabled = st.lage.n === L.MAX.n;
      const b = st.besked, mark = (b && b.mark) || [];
      rp.rad.classList.toggle('fel', mark.indexOf('p') >= 0);
      rn.rad.classList.toggle('fel', mark.indexOf('n') >= 0);

      ritaAtom(karnVy, b);

      // besked
      besked.className = 'bv-besked' + (b ? (b.ratt === true ? ' ratt' : b.ratt === false ? ' fel' : '') : '');
      besked.textContent = b ? b.text : fritt ? 'Tryck på Kontrollera när du vill veta om skalen är rätt fyllda.'
        : 'Tryck på Kontrollera när du är klar.';

      // avläsningen
      const visas = fritt || st.klar;
      const rader = L.avlasning(st.lage, fritt ? { fritt: true } : { typ: up.typ, laddning: !!st.data.laddning, visa: up.visa });
      lista.replaceChildren(...rader.map(([k, v]) => h('div', { class: 'bv-avl-rad' }, h('dt', null, k), h('dd', null, visas ? v : '?'))));
      not.hidden = visas;
      kontrollera.textContent = !fritt && st.klar ? (st.i < st.data.uppdrag.length - 1 ? 'Nästa uppdrag' : 'Alla uppdrag klara') : 'Kontrollera';
      kontrollera.disabled = !fritt && st.klar && st.i === st.data.uppdrag.length - 1;
    }

    function ritaAtom(karnVy, b) {
      const e = st.lage.e, roda = new Set(((b && b.roda) || []).map(([i, k]) => i + ':' + k));
      const felSkal = b && b.skal !== undefined && b.roda ? b.skal
        : b && (b.mark || []).indexOf('skal') >= 0 ? Math.max(0, L.ytterst(e)) : -1;
      svg.replaceChildren();
      svg.setAttribute('aria-label', `Atom med ${st.lage.p} protoner, ${st.lage.n} neutroner` + (karnVy ? '' : ` och elektronerna ${L.fordelning(e)}`));
      if (!karnVy) RADIER.forEach((R, i) => {
        const fel = i === felSkal;
        svg.append(s('circle', { class: 'bv-skal' + (fel ? ' fel' : ''), cx: C, cy: C, r: R, fill: 'none', stroke: fel ? F.fel : F.skal,
          'stroke-width': fel ? 2.5 : 1.5, 'stroke-opacity': fel ? 1 : 0.5 }));
        const v = -44 * Math.PI / 180, t = s('text', { class: 'bv-skal-namn' + (fel ? ' fel' : ''), x: r2(C + (R + 14) * Math.cos(v)), y: r2(C + (R + 14) * Math.sin(v)),
          'text-anchor': 'middle', 'dominant-baseline': 'middle' });
        t.textContent = L.SKAL[i]; svg.append(t);
        // träffytan: ett brett, osynligt band längs skalet (pekskärm)
        const traff = s('circle', { class: 'bv-skal-traff', 'data-skal': L.SKAL[i], cx: C, cy: C, r: R, fill: 'none', stroke: 'transparent', 'stroke-width': 22,
          tabindex: 0, role: 'button', 'aria-label': `Lägg till en elektron i ${L.SKAL[i]}-skalet` });
        traff.addEventListener('click', () => laggTill(i));
        traff.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); laggTill(i); } });
        svg.append(traff);
      });
      // kärnan: protoner och neutroner blandade, ritade utifrån och in (som i figurerna)
      const pos = packning(st.lage.p + st.lage.n, KR);
      let p = st.lage.p, n = st.lage.n;
      const typer = pos.map((q, i) => { let t; if (p && n) t = i % 2 === 0 ? 'p' : 'n'; else t = p ? 'p' : 'n'; if (t === 'p') p--; else n--; return t; });
      pos.map((q, i) => ({ q, t: typer[i] })).reverse().forEach(({ q, t }) => {
        const x = r2(C + q.x), y = r2(C + q.y);
        svg.append(s('circle', { class: t === 'p' ? 'proton' : 'neutron', cx: x, cy: y, r: KR, fill: t === 'p' ? F.proton : F.neutron, stroke: '#fff', 'stroke-width': 1.2 }));
        if (t === 'p') { const a = KR * 0.5; svg.append(s('path', { d: `M${r2(x - a)} ${y}H${r2(x + a)}M${x} ${r2(y - a)}V${r2(y + a)}`, stroke: '#fff', 'stroke-width': 1.6, 'stroke-linecap': 'round', 'pointer-events': 'none' })); }
      });
      if (karnVy) return;
      // elektronerna jämnt fördelade på skalet, den första överst
      e.forEach((antal, i) => {
        for (let k = 0; k < antal; k++) {
          const v = (-90 + 360 / antal * k) * Math.PI / 180, x = r2(C + RADIER[i] * Math.cos(v)), y = r2(C + RADIER[i] * Math.sin(v)), a = ER * 0.5;
          const fel = roda.has(i + ':' + k);
          const g = s('g', { class: 'elektron' + (fel ? ' fel' : ''), 'data-skal': L.SKAL[i], tabindex: 0, role: 'button', 'aria-label': `Ta bort en elektron i ${L.SKAL[i]}-skalet` });
          g.append(s('circle', { cx: x, cy: y, r: 15, fill: 'transparent' }),
            s('circle', { cx: x, cy: y, r: ER, fill: fel ? F.fel : F.elektron, stroke: '#fff', 'stroke-width': 1.5 }),
            s('path', { d: `M${r2(x - a)} ${y}H${r2(x + a)}`, stroke: '#fff', 'stroke-width': 2, 'stroke-linecap': 'round' }));
          g.addEventListener('click', ev => { ev.stopPropagation(); taBort(i); });
          g.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); taBort(i); } });
          svg.append(g);
        }
      });
    }

    rita();
    const url = rot.getAttribute('data-uppdrag');
    if (url) hamta(url).then(d => {
      st.data = d; knappUppdrag.removeAttribute('aria-disabled');
      // ?uppdrag=<id> öppnar ett visst uppdrag (för länkar och skärmbilder)
      const m = /[?&]uppdrag=([^&]+)/.exec(location.search), j = m ? d.uppdrag.findIndex(x => x.id === decodeURIComponent(m[1])) : -1;
      if (j >= 0) { st.i = j; valjLage(false); }
      rot.dispatchEvent(new CustomEvent('atombyggaren-klar', { bubbles: true }));
    }).catch(() => { knappUppdrag.title = 'Uppdragen gick inte att läsa'; });
    rot.atombyggaren = { st, rita, andra, laggTill, taBort, valjLage, gaTill, tryckKontrollera };   // för testerna
  }

  const starta = () => document.querySelectorAll('.atombyggaren').forEach(montera);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', starta); else starta();
})();
