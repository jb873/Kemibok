/* Öva-sidans länkkort (Joachim 2026-12-29): Begreppskort står först bland Plugg-motorns kort på Öva-sidan, men är en
 * egen sida med den befintliga flipcard-motorn (ova/begreppskort.html, skriven av verktyg/bygg-ova-uppgifter.js).
 * Plugg-motorns kort öppnar bara böcker och motorn ändras inte (js/bok-plugg/KALLA.md), så kortet är en vanlig länk som
 * ställs först i motorns kortrad (repetitionsböckerna) varje gång motorn ritar den. Det ser ut som motorns kort
 * (ova.css), men har inte dess klass: grinden prövar att varje sådant kort öppnar en bok.
 *
 *   window.OVA_LANKKORT = [{ titel, href }]   i ova/delkapitel.js, före Bok.delkapitel
 *
 * Inbäddad (?embed=1, fliken Öva) får länken samma läge, så att sidan stannar i fliken. */
(function () {
  'use strict';
  const kort = () => window.OVA_LANKKORT || [];
  const GRID = '.vill-veta-mer.repetitionsbocker .fordj-kort-grid';
  function satt() {
    const grid = document.querySelector(GRID);
    if (!grid || !kort().length || (grid.firstElementChild && grid.firstElementChild.classList.contains('ova-lankkort'))) return;
    const inbaddad = document.documentElement.classList.contains('inbaddad');
    grid.prepend(...kort().map(k => {
      const a = document.createElement('a'), text = document.createElement('span'), titel = document.createElement('span');
      a.className = 'ova-lankkort';
      a.href = k.href + (inbaddad ? '?embed=1' : '');
      text.className = 'fordj-kort-text'; titel.className = 'fordj-kort-titel'; titel.textContent = k.titel;
      text.append(titel); a.append(text);
      return a;
    }));
  }
  // motorn ritar korten när sidan byggts och på nytt när en bok stängs (replaceChildren): kortet sätts tillbaka då
  new MutationObserver(satt).observe(document.documentElement, { childList: true, subtree: true });
})();
