/* Öva-sidans länkkort (Joachim 2026-12-29): Begreppskort står först bland Plugg-motorns kort på Öva-sidan, men är en
 * egen sida med den befintliga flipcard-motorn (ova/begreppskort.html, skriven av verktyg/bygg-ova-uppgifter.js).
 * Plugg-motorns kort öppnar bara böcker och motorn ändras inte (js/bok-plugg/KALLA.md), så kortet är en vanlig länk som
 * ställs i motorns kortrad (repetitionsböckerna) varje gång motorn ritar den. Det ser ut som motorns kort (ova.css), men
 * har inte dess klass: grinden prövar att varje sådant kort öppnar en bok.
 *
 *   window.OVA_LANKKORT = [{ titel, href, efter }]   i ova/delkapitel.js, före Bok.delkapitel
 *
 * Utan efter står kortet först. Med efter (en repetitionsboks id i delkapitel.js) står det direkt efter bokens kort:
 * Atombyggaren efter Färdighetsträning i M2 och Bindningsbyggaren i M3 (ova.html med byggverktyget; regeln 2026-12-30).
 * Inbäddad (?embed=1, fliken Öva) får länken samma läge, så att sidan stannar i fliken. */
(function () {
  'use strict';
  const kort = () => window.OVA_LANKKORT || [];
  const GRID = '.vill-veta-mer.repetitionsbocker .fordj-kort-grid';
  function lank(k, inbaddad) {
    const a = document.createElement('a'), text = document.createElement('span'), titel = document.createElement('span');
    a.className = 'ova-lankkort';
    a.href = k.href + (inbaddad ? '?embed=1' : '');
    text.className = 'fordj-kort-text'; titel.className = 'fordj-kort-titel'; titel.textContent = k.titel;
    text.append(titel); a.append(text);
    return a;
  }
  function satt() {
    const grid = document.querySelector(GRID);
    if (!grid || !kort().length || grid.querySelector(':scope > .ova-lankkort')) return;
    const inbaddad = document.documentElement.classList.contains('inbaddad');
    // flera kort efter samma bok står i listans ordning (M5: Atombyggaren, Bindningsbyggaren)
    const forst = [], sist = {};
    kort().forEach(k => {
      const fore = k.efter && (sist[k.efter] || grid.querySelector(`:scope > [data-text="repetition-${k.efter}"]`));
      const a = lank(k, inbaddad);
      if (fore) { fore.after(a); sist[k.efter] = a; } else forst.push(a);
    });
    grid.prepend(...forst);
  }
  // motorn ritar korten när sidan byggts och på nytt när en bok stängs (replaceChildren): korten sätts tillbaka då
  new MutationObserver(satt).observe(document.documentElement, { childList: true, subtree: true });
})();
