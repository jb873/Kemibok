/* Rubriknummer – numret först i en underrubrik i kemins uppgiftsböcker (Joachim 2026-12-30, variant b).
 *
 * Rubrikerna står i Marcellus SC, där 1 liknar ett I och alla bokstäver är kapitäler: "1a" lästes som "IA". Numret
 * först i en underrubrik ("1a", "3a Förbränning av kol", "12") skrivs därför i brödtextens typsnitt och i guld, som
 * numret i avsnittsrubriken (.avsnittsnr, "3" i "3 Bygg reaktionsformeln"): motorns klass .nr (EB Garamond halvfet,
 * utan kapitäler) och rubrik-nr (guldet, js/bok-kemi/bok-kemi.css). Resten av rubriken står som förut.
 *
 * Gäller alla uppgiftsböcker i Kemiboken: Öva (ova/index.html, verktyg/bygg-ova-uppgifter.js), pluggböckerna (Plugg till
 * prov, verktyg/bygg-pluggbok.js) och Plugg inför slutprov (verktyg/plugg-temasidor.js). Mallarna laddar filen efter
 * motorn.
 *
 * Registreras i Plugg-motorn (js/bok-plugg/bok.js) med Bok.blocktyp, motorns väg för blocktyper, och ersätter motorns
 * underrubrik: h3.b-rubrik med symboler(inline(text)). Motorn ändras inte (js/bok-plugg/KALLA.md). Motorns symboler,
 * som märker enheter och bokstavssymboler i rubriker (span.sym, så att g inte blir G), är inte åtkomlig utifrån, så den
 * står här som en kopia (bok.js rad 97–114). Ändras motorns lista säger bok-kalla-koll till, eftersom motorn då inte
 * längre stämmer med KALLA.md. Då ska kopian här följa med. */
(function () {
  'use strict';
  if (!window.Bok || !Bok.blocktyp) return;

  // kopia av motorns ENHETER, SYM_ORD, SYM och symboler (js/bok-plugg/bok.js)
  const ENHETER = ['km/h', 'm/s²', 'm/s', 'g/cm³', 'kg/m³', 'kg/dm³', 'kWh', 'cm³', 'dm³', 'm³', 'mm²', 'cm²', 'm²', '°C',
    'kPa', 'hPa', 'MPa', 'Pa', 'kHz', 'Hz', 'dB', 'kN', 'mN', 'N', 'kJ', 'MJ', 'J', 'kW', 'MW', 'W', 'kg', 'mg', 'g', 'ton',
    'km', 'dm', 'cm', 'mm', 'nm', 'm', 'min', 'ms', 'h', 's', 'dl', 'cl', 'ml', 'l', 'K', 'mA', 'A', 'kV', 'V', 'Ω', '%'];
  const SYM_ORD = [...new Set([...ENHETER.filter(e => !['min', 'ton'].includes(e)), 'N/kg', 'g', 'm', 'F', 'v', 's', 't'])]
    .sort((a, b) => b.length - a.length).map(e => e.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&'));
  const SYM = new RegExp(`(?<![\\p{L}\\p{N}/])(?:${SYM_ORD.join('|')})(?![\\p{L}\\p{N}/²³])`, 'gu');
  const symboler = html => html.split(/(<[^>]*>)/).map((d, i) => i % 2 ? d : d.replace(SYM, x => `<span class="sym">${x}</span>`)).join('');

  // numret: ett eller två siffror och högst en bokstav, följt av mellanslag eller rubrikens slut ("1a", "3a …", "12";
  // inte "1800-talet" eller "2,5 g")
  const NR = /^(\d{1,2}[a-zåäö]?)(?=\s|$)/;

  Bok.blocktyp('underrubrik', (d, ctx) => {
    const { h, inline } = ctx, text = String(d.text == null ? '' : d.text), m = NR.exec(text);
    if (!m) return h('h3', { class: 'b-rubrik', html: symboler(inline(text)) });
    const rest = text.slice(m[1].length);
    return h('h3', { class: 'b-rubrik' }, h('span', { class: 'nr rubrik-nr' }, m[1]), rest && h('span', { html: symboler(inline(rest)) }));
  });
})();
