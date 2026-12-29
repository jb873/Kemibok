/* Formelfacket – kemins egen uppgiftstyp i Öva (doc/KOMPONENTER-INNEHALL.md, DEL 4.7; Joachim 2026-12-29).
 *
 *   {typ: 'formelfack', id, ord: [orden under facken], fore: [rätt före pilen], efter: [rätt efter pilen]}
 *
 * Eleven trycker på ett ord och sedan på ett fack, Före pilen eller Efter pilen. Plustecknen mellan orden sätts ut av
 * sig själva, och ett tryck på ett ord i ett fack flyttar tillbaka det. Rätta: ✓ eller ✗ vid varje ord i ett fack och
 * ”N av M rätt.”, som Plugg-motorns uppgifter; ordningen inom ett fack spelar ingen roll och facit visas aldrig.
 *
 * Registreras i Plugg-motorn (js/bok-plugg/bok.js) med Bok.blocktyp, motorns väg för nya blocktyper. Motorn ändras inte
 * (js/bok-plugg/KALLA.md). Knapparna, markeringarna och Rätta har motorns klasser (upg-…), så att de ser ut som i de
 * andra uppgifterna; resten står i js/bok-kemi/ova.css. Blockets höjd ändras inte när orden flyttas: ett ord som står i
 * ett fack lämnar en tom plats efter sig bland orden, och varje fack har en osynlig skugga med alla ord, plustecken och
 * rättningstecken, så att facket redan från början är så högt som när alla ord står i det. Orden står i facket i
 * ordlistans ordning (inte i den ordning eleven lade dem), så att de aldrig tar fler rader än skuggan. */
(function () {
  'use strict';
  if (!window.Bok || !Bok.blocktyp) return;
  const SIDOR = [['fore', 'Före pilen'], ['efter', 'Efter pilen']];
  const MARK = { ratt: ['✓', 'Rätt'], fel: ['✗', 'Fel'] };
  const SVG = 'http://www.w3.org/2000/svg';
  const pil = () => {
    const s = document.createElementNS(SVG, 'svg');
    s.setAttribute('viewBox', '0 0 34 16'); s.setAttribute('class', 'ff-pil'); s.setAttribute('aria-hidden', 'true');
    s.innerHTML = '<path d="M3 8H30M24.3 3.6Q27.8 7.1 30 8Q27.8 8.9 24.3 12.4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>';
    return s;
  };

  Bok.blocktyp('formelfack', (d, ctx) => {
    const { h } = ctx;
    const ord = d.ord || [], fore = d.fore || [], efter = d.efter || [];
    // facit: varje ord på precis en sida
    const ratt = ord.map(o => fore.includes(o) && !efter.includes(o) ? 'fore' : efter.includes(o) && !fore.includes(o) ? 'efter' : null);
    if (!ord.length || ratt.some(x => !x) || fore.length + efter.length !== ord.length)
      throw new Error(`formelfacket ${d.id || ''}: varje ord ska stå i precis ett av fore och efter`);

    // elevens svar: sidan för varje ord ('fore', 'efter' eller null), sparat per elev
    const sparat = ctx.hamta('svar', null);
    let plats = ord.map((_, i) => Array.isArray(sparat) && (sparat[i] === 'fore' || sparat[i] === 'efter') ? sparat[i] : null);
    let vald = null, rattat = null;
    const resultat = h('p', { class: 'upg-resultat', 'aria-live': 'polite' });

    const knappar = ord.map((o, i) => {
      const mark = h('span', { class: 'upg-markering' });
      const k = h('button', { type: 'button', class: 'upg-knapp ff-ord', 'aria-pressed': 'false' }, o, mark);
      k.mark = mark;
      k.addEventListener('click', e => {
        e.stopPropagation();
        if (plats[i]) { plats[i] = null; vald = null; spara(); }      // tillbaka bland orden
        else vald = vald === i ? null : i;
        rita();
      });
      return k;
    });
    // de tomma platserna bland orden: samma ord, osynligt, så att raden är lika bred
    const tomma = ord.map(o => h('span', { class: 'upg-knapp ff-ord ff-tom', 'aria-hidden': 'true' }, o, h('span', { class: 'upg-markering' })));
    const fackOrd = {}, fack = {};
    SIDOR.forEach(([s, namn]) => {
      fackOrd[s] = h('div', { class: 'ff-fack-ord' });
      // skuggan: alla ord med plustecken och ✓, osynlig i samma ruta som orden (ova.css), ger fackets höjd
      const skugga = h('div', { class: 'ff-fack-ord ff-skugga', 'aria-hidden': 'true' }, ...ord.flatMap((o, n) => [
        ...(n ? [h('span', { class: 'ff-plus' }, '+')] : []),
        h('span', { class: 'upg-knapp ff-ord' }, o, h('span', { class: 'upg-markering ratt' }, MARK.ratt[0]))]));
      fack[s] = h('div', { class: 'ff-fack', role: 'button', tabindex: '0', 'aria-label': namn, 'data-sida': s },
        h('p', { class: 'ff-fack-namn' }, namn), h('div', { class: 'ff-fack-yta' }, skugga, fackOrd[s]));
      const valj = () => { if (vald === null) return; plats[vald] = s; vald = null; spara(); rita(); };
      fack[s].addEventListener('click', valj);
      fack[s].addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); valj(); } });
    });
    const bank = h('div', { class: 'upg-orden ff-bank' });

    function spara() { rattat = null; resultat.textContent = ''; ctx.spara('svar', plats.some(Boolean) ? plats.slice() : null); }
    function rita() {
      bank.replaceChildren(...ord.map((_, i) => plats[i] ? tomma[i] : knappar[i]));
      SIDOR.forEach(([s]) => {
        const i = ord.map((_, j) => j).filter(j => plats[j] === s);
        fackOrd[s].replaceChildren(...i.flatMap((j, n) => n ? [h('span', { class: 'ff-plus', 'aria-hidden': 'true' }, '+'), knappar[j]] : [knappar[j]]));
        fack[s].classList.toggle('ff-redo', vald !== null);
      });
      knappar.forEach((k, i) => {
        k.setAttribute('aria-pressed', String(vald === i));
        const st = rattat && plats[i] ? rattat[i] : null;
        k.mark.className = 'upg-markering' + (st ? ' ' + st : '');
        k.mark.textContent = st ? MARK[st][0] : '';
        if (st) k.mark.setAttribute('aria-label', MARK[st][1]); else k.mark.removeAttribute('aria-label');
      });
    }

    const rattaKnapp = h('button', { type: 'button', class: 'upg-ratta-knapp' }, 'Rätta');
    const om = h('button', { type: 'button', class: 'upg-om' }, 'Börja om');
    rattaKnapp.addEventListener('click', () => {
      vald = null;
      const status = plats.map((p, i) => p ? (p === ratt[i] ? 'ratt' : 'fel') : null);
      const n = status.filter(x => x === 'ratt').length, utan = plats.filter(p => !p).length;
      rattat = status; rita();
      resultat.textContent = `${n} av ${ord.length} rätt.` + (utan ? ` ${utan} utan svar.` : '');
    });
    om.addEventListener('click', () => { plats = ord.map(() => null); vald = null; spara(); rita(); });

    rita();
    return h('div', { class: 'ff', role: 'group', 'aria-label': 'Reaktionsformel' },
      h('div', { class: 'ff-formel' }, fack.fore, pil(), fack.efter),
      h('aside', { class: 'b-ruta upg-ordbank ff-ordruta' }, h('h4', null, 'Ord'), bank),
      h('div', { class: 'upg-ratta' }, rattaKnapp, om, resultat));
  });
})();
