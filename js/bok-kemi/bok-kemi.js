/* Kemibokens krok i bokskalet (js/bok/bok.js): formlerna typsätts med MathJax.
 *
 * Omvandlaren (verktyg/bygg-bok.js) skriver kemins formler som \(\ce{…}\) och hela reaktioner som \[\ce{…}\]. Bokskalet
 * lämnar TeX orört och anropar Bok.typsattning för varje block det bygger. Här typsätts blocket med MathJax, och
 * bokskalet mäter och bryter om sidorna när alla löften är klara.
 *
 * MathJax laddas async (js/mathjax-config.js + js/mathjax/tex-mml-chtml.js). Innan det är laddat finns bara
 * konfigurationen i window.MathJax, så kroken väntar tills MathJax.startup.promise finns (efter sidans första
 * genomgång). Anropen köas efter varandra, som MathJax kräver. Laddas MathJax inte inom TIDSGRANS avvisas löftet:
 * bokskalet anmäler felet (och kontrolläget blir rött) i stället för att vänta för evigt.
 * Block utan TeX ger inget löfte och påverkar inte brytningen. */
(function () {
  'use strict';
  if (!window.Bok || typeof Bok.typsattning !== 'function') return;

  var TEX = /\\\(|\\\[/;
  var TIDSGRANS = 20000, STEG = 50;
  var redo = null, ko = Promise.resolve();

  function mathjaxRedo() {
    if (redo) return redo;
    redo = new Promise(function (ok, nej) {
      var start = Date.now();
      (function titta() {
        var mj = window.MathJax;
        if (mj && mj.startup && mj.startup.promise && typeof mj.typesetPromise === 'function') { ok(mj.startup.promise); return; }
        if (Date.now() - start > TIDSGRANS) { nej(new Error('MathJax laddades inte (js/mathjax/tex-mml-chtml.js)')); return; }
        setTimeout(titta, STEG);
      })();
    });
    return redo;
  }

  Bok.typsattning(function (el) {
    if (!TEX.test(el.textContent)) return undefined;
    var r = ko.then(mathjaxRedo).then(function () { return MathJax.typesetPromise([el]); });
    ko = r.catch(function () {});
    return r;
  });
})();
