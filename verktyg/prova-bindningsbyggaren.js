// prova-bindningsbyggaren.js – går igenom Bindningsbyggarens uppdrag i alla delkapitel och prövar dem med verktygets
// egen logik (js/byggverktyg/bindningsbyggaren-logik.js, samma kod som sidan kör).
//
//   node verktyg/prova-bindningsbyggaren.js
//
// För varje uppdrag i kapitel/*/delkapitel/*/data/bindningsbyggaren.json:
//   1. Fälten finns: id, delkapitel, färdighet, uppdragstext, startläge, villkor i varje steg, facit och facitläge.
//   2. Facit: varje steg med sitt facitläge ger "Rätt!", och det sista steget ger "Rätt! " följt av facittexten. Ett
//      steg med två molekyler byggs en i taget (Joachim 2026-12-30): facitläget delas, den första ger "Rätt! Bygg nu …"
//      och den andra, kontrollerad med den första, ger stegets besked. Båda ordningarna prövas.
//   3. Vanliga fel (minst ett per uppdrag): kontrollen säger fel, med rätt kod och med den text som steget, uppdraget,
//      filen eller standardtexterna anger (i den ordningen, först med atomslaget i koden).
//   4. Startläget är inte redan rätt.
// Och reglerna utan uppdrag: formlerna, formelmassorna och avläsningen i skisserna a–c, skalen i jonbindning, att
// samma molekyl ritad på olika sätt är samma ämne och att isomerer är olika, och regelbrotten i fritt bygge (skiss b,
// O–H–H, CH₅): beskedet, atomen som bryter mot regeln och avläsningen.
'use strict';
const fs = require('fs'), path = require('path');
const ROT = path.resolve(__dirname, '..');
const L = require(path.join(ROT, 'js', 'byggverktyg', 'bindningsbyggaren-logik.js'));

const fel = [], ok = [];
const kolla = (villkor, text) => { if (!villkor) fel.push(text); };
const lika = (a, b, text) => kolla(a === b, `${text}: ${JSON.stringify(a)}, väntat ${JSON.stringify(b)}`);

// ---------- reglerna ----------
const vatten = { atomer: ['O', 'H', 'H'], bindningar: [[0, 1], [0, 2]] };
const syrgas = { atomer: ['O', 'O'], bindningar: [[0, 1, 2]] };
lika(L.formelAv(L.rakna(L.lage(vatten), [0, 1, 2])), 'H2O', 'formel vatten');
lika(L.snygg('C2H6O'), 'C₂H₆O', 'nedsänkta siffror');
lika(L.formelAv({ H: 3, N: 1 }), 'NH3', 'ammoniak med kväve först');
lika(L.formelAv({ H: 4, C: 1 }), 'CH4', 'metan med kol först');
lika(L.formelAv({ H: 1, Cl: 1 }), 'HCl', 'väteklorid');
lika(L.formelmassa({ O: 2 }).text, '16 + 16 = 32 u', 'formelmassa O₂ (skiss c)');
lika(L.formelmassa({ Na: 1, Cl: 1 }).text, '23 + 35,5 = 58,5 u', 'formelmassa NaCl (skiss a)');
lika(L.formelmassa({ H: 4, C: 1 }).text, '12 + 4 · 1 = 16 u', 'formelmassa CH₄');
// skiss c: syrgas
{ const a = L.avlasning(syrgas), r = Object.fromEntries(a.rader);
  lika(r.Bindning, 'kovalent', 'skiss c bindning'); lika(r.Elektronpar, '2 (dubbelbindning)', 'skiss c elektronpar');
  lika(r['Yttersta skalet (syre)'], '4 egna + 4 delade = 8', 'skiss c yttersta skalet'); lika(r.Formel, 'O₂', 'skiss c formel');
  lika(r.Formelmassa, '16 + 16 = 32 u', 'skiss c formelmassa'); lika(a.beskrivning, 'två gemensamma elektronpar: dubbelbindning', 'skiss c texten under'); }
// kvävgas med trippelbindning och vatten: egna och delade
lika(Object.fromEntries(L.avlasning({ atomer: ['N', 'N'], bindningar: [[0, 1, 3]] }).rader).Elektronpar, '3 (trippelbindning)', 'kvävgas');
lika(Object.fromEntries(L.avlasning(vatten).rader)['Yttersta skalet (syre)'], '4 egna + 4 delade = 8', 'vatten, syrets skal');
lika(L.friBesked(syrgas).ratt, true, 'syrgas är rätt');
// Regelbrott i fritt bygge (Joachim 2026-12-31, variant B, gäller alla regelbrott i fritt bygge): beskedet säger vad
// som är fel och hur det rättas, atomen som bryter mot regeln är röd, avläsningen har ingen formel, strukturformel eller
// formelmassa, och raden Yttersta skalet gäller atomen som bryter mot regeln, röd och med regeln.
const avlRad = (l, k) => (L.avlasning(l).rader.find(r => r[0] === k) || [, ]).slice(1);
// skiss b: en tredje väteatom på syret (som CH₅)
{ const l = { atomer: ['O', 'H', 'H', 'H'], bindningar: [[0, 1], [0, 2], [0, 3]] }, b = L.friBesked(l);
  lika(b.text, 'Syre kan bara ha två bindningar. Ta bort den tredje väteatomen.', 'skiss b beskedet'); lika(b.atom, 0, 'skiss b den röda atomen');
  lika(b.bindning, 2, 'skiss b den röda bindningen'); lika(avlRad(l, 'Yttersta skalet (syre)').join(' | '), '3 egna + 6 delade = 9\nsyre har bara två bindningar | true', 'skiss b yttersta skalet'); }
{ const l = { atomer: ['O', 'H', 'H'], bindningar: [[0, 1], [1, 2]] }, b = L.friBesked(l), rb = L.regelbrott(l);
  lika(b.text, 'Väte kan bara ha en bindning. Flytta den yttre väteatomen så att den binds till syret.', 'O–H–H beskedet');
  lika(`${rb.atom} ${rb.flytta} ${rb.till}`, '1 2 0', 'O–H–H: mittersta vätet bryter mot regeln, det yttre flyttas till syret');
  lika(avlRad(l, 'Yttersta skalet (väte)').join(' | '), '0 egna + 4 delade = 4\nväte rymmer bara 2 | true', 'O–H–H yttersta skalet');
  lika(avlRad(l, 'Formel, strukturformel och formelmassa').join(' | '), 'Molekylen går inte att bygga så | true', 'O–H–H formeln');
  lika(avlRad(l, 'Formel').length + avlRad(l, 'Formelmassa').length, 0, 'O–H–H ingen formel eller formelmassa'); }
{ const l = { atomer: ['C', 'H', 'H', 'H', 'H', 'H'], bindningar: [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5]] }, rb = L.regelbrott(l);
  lika(L.friBesked(l).text, 'Kol kan bara ha fyra bindningar. Ta bort den femte väteatomen.', 'CH₅ beskedet');
  lika(`${rb.atom} ${rb.flytta} ${rb.till}`, '0 5 null', 'CH₅: kolet bryter mot regeln, ingen plats att flytta till');
  lika(avlRad(l, 'Yttersta skalet (kol)').join(' | '), '0 egna + 10 delade = 10\nkol har bara fyra bindningar | true', 'CH₅ yttersta skalet'); }
lika(L.friBesked({ atomer: ['H', 'H', 'H'], bindningar: [[0, 1], [1, 2]] }).text, 'Väte kan bara ha en bindning. Ta bort den andra väteatomen.', 'för många bindningar till väte');
lika(L.friBesked({ atomer: ['O', 'O'], bindningar: [[0, 1, 3]] }).text, 'Syre kan bara ha två bindningar. Tryck på elektronparen mellan de två syreatomerna tills det är en dubbelbindning.', 'syre med trippelbindning');
lika(avlRad({ atomer: ['O', 'Cl', 'Cl'], bindningar: [[0, 1], [1, 2]] }, 'Yttersta skalet (klor)')[0], '5 egna + 4 delade = 9\nklor har bara en bindning', 'O–Cl–Cl yttersta skalet');
lika(L.regelbrott(vatten), null, 'vatten bryter inte mot någon regel');
// skiss a: natrium ger klor en elektron
{ const l = { atomer: ['Na', 'Cl'], overforingar: [[0, 1]] }, a = L.avlasning(l), r = Object.fromEntries(a.rader);
  lika(r.Bindning, 'jonbindning', 'skiss a bindning'); lika(r.Joner, 'Na⁺ och Cl⁻', 'skiss a joner'); lika(r['Laddning totalt'], '0', 'skiss a laddning');
  lika(r.Formel, 'NaCl', 'skiss a formel'); lika(r.Formelmassa, '23 + 35,5 = 58,5 u', 'skiss a formelmassa');
  lika(a.partiklar.map(p => `${p.namn} ${p.skal}`).join(' | '), 'natriumjon Na⁺ 2, 8 | kloridjon Cl⁻ 2, 8, 8', 'skiss a jonerna');
  lika(L.friBesked(l).text, 'Rätt! Båda jonerna har fullt yttersta skal.', 'skiss a beskedet'); }
lika(L.friBesked({ atomer: ['Na', 'Cl'] }).text, 'Natriumatomen har inte fullt yttersta skal.', 'natrium och klor före flytten');
lika(L.friBesked({ atomer: ['Mg', 'Cl', 'Cl'], overforingar: [[0, 1], [0, 2]] }).ratt, true, 'magnesiumklorid');
lika(Object.fromEntries(L.avlasning({ atomer: ['Mg', 'Cl', 'Cl'], overforingar: [[0, 1], [0, 2]] }).rader).Formel, 'MgCl₂', 'magnesiumklorid formel');
lika(L.friBesked({ atomer: ['Mg', 'O'], overforingar: [[0, 1], [0, 1]] }).ratt, true, 'magnesiumoxid');
lika(L.friBesked({ atomer: ['Na', 'Cl'], overforingar: [[0, 1], [0, 1]] }).text, 'Kloridjonen har redan fullt yttersta skal.', 'natrium lämnar två till klor');
// samma molekyl ritad på olika sätt, och isomerer
{ const e1 = L.lage({ atomer: ['C', 'C', 'O', 'H', 'H', 'H', 'H', 'H', 'H'], bindningar: [[0, 1], [1, 2], [2, 8], [0, 3], [0, 4], [0, 5], [1, 6], [1, 7]] });
  const e2 = L.lage({ atomer: ['O', 'H', 'C', 'H', 'H', 'C', 'H', 'H', 'H'], bindningar: [[0, 1], [0, 2], [2, 3], [2, 4], [2, 5], [5, 6], [5, 7], [5, 8]] });
  const d = L.lage({ atomer: ['C', 'O', 'C', 'H', 'H', 'H', 'H', 'H', 'H'], bindningar: [[0, 1], [1, 2], [0, 3], [0, 4], [0, 5], [2, 6], [2, 7], [2, 8]] });
  const alla = l => l.atomer.map((a, i) => i);
  lika(L.struktur(e1, alla(e1)) === L.struktur(e2, alla(e2)), true, 'etanol ritad på två sätt är samma ämne');
  lika(L.struktur(e1, alla(e1)) === L.struktur(d, alla(d)), false, 'etanol och dimetyleter är olika ämnen'); }

// ---------- uppdragen ----------
const filer = [];
for (const kap of fs.readdirSync(path.join(ROT, 'kapitel'))) {
  const dm = path.join(ROT, 'kapitel', kap, 'delkapitel');
  if (!fs.existsSync(dm)) continue;
  for (const d of fs.readdirSync(dm)) { const f = path.join(dm, d, 'data', 'bindningsbyggaren.json'); if (fs.existsSync(f)) filer.push(f); }
}
const sammanlagt = {};
for (const f of filer) {
  const rel = path.relative(ROT, f).replace(/\\/g, '/');
  let data;
  try { data = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { fel.push(`${rel}: går inte att läsa (${e.message})`); continue; }
  kolla(data.verktyg === 'bindningsbyggaren', `${rel}: verktyg ska vara bindningsbyggaren`);
  const ids = new Set();
  sammanlagt[data.delkapitel] = data.uppdrag.length;
  for (const u of data.uppdrag) {
    const v = `${rel} ${u.id}`;
    for (const k of ['id', 'delkapitel', 'fardighet', 'text', 'start', 'steg', 'facit', 'facitLage', 'vanligaFel'])
      kolla(u[k] !== undefined && u[k] !== '', `${v}: fältet ${k} saknas`);
    if (!Array.isArray(u.steg) || !Array.isArray(u.facitLage)) continue;
    kolla(!ids.has(u.id), `${v}: id finns två gånger`); ids.add(u.id);
    kolla(u.delkapitel === data.delkapitel, `${v}: delkapitel ${u.delkapitel} men filen gäller ${data.delkapitel}`);
    kolla(u.facitLage.length === u.steg.length, `${v}: ett facitläge per steg`);
    u.steg.forEach((s, i) => { kolla(s.villkor && Object.keys(s.villkor).length, `${v}: steg ${i + 1} saknar villkor`);
      if (i < u.steg.length - 1) kolla(s.ratt && s.text, `${v}: steg ${i + 1} saknar text eller besked vid rätt`); });
    kolla(u.vanligaFel.length >= 1, `${v}: inget vanligt fel att pröva`);
    u.steg.forEach((s, i) => {
      let r;
      if (L.tvaMolekyler(s)) {
        const mol = L.molekyler(L.lage(u.facitLage[i])), del = mol.map(m => L.utdrag(u.facitLage[i], m));
        kolla(mol.length === 2, `${v}: facitläget i steg ${i + 1} ska ha två molekyler`);
        for (const [a, b] of [[1, 0], [0, 1]]) {
          const r1 = L.kontrollera(data, u, i, del[a]);
          kolla(r1.ratt === true && r1.forsta && !r1.klar && /^Rätt! Bygg nu /.test(r1.text), `${v}: första molekylen (${a + 1}) ger ${r1.text}`);
          r = L.kontrollera(data, u, i, del[b], del[a]);
        }
        kolla(L.kontrollera(data, u, i, u.facitLage[i]).ratt === false, `${v}: båda molekylerna på en gång godtas inte som den första`);
      } else r = L.kontrollera(data, u, i, u.facitLage[i]);
      kolla(r.ratt === true, `${v}: facit i steg ${i + 1} ger fel (${r.kod}: ${r.text})`);
      if (i === u.steg.length - 1) kolla(r.klar && r.text === 'Rätt! ' + u.facit, `${v}: sista steget ger inte facittexten`);
      else kolla(!r.klar && r.text === 'Rätt! ' + s.ratt, `${v}: steg ${i + 1} ger inte sitt besked vid rätt`);
    });
    u.vanligaFel.forEach((vf, j) => {
      const r = L.kontrollera(data, u, vf.steg, vf.lage, vf.forsta);
      if (vf.forsta) kolla(L.kontrollera(data, u, vf.steg, vf.forsta).forsta === true, `${v}: vanligt fel ${j + 1}: den första molekylen ska vara rätt`);
      const b = L.byggfel(L.lage(vf.lage));
      const vantat = L.fyllI(L.hittaText([u.steg[vf.steg].besked, u.besked, data.besked, L.TEXTER], vf.kod, b && b.kod === vf.kod ? b.t : undefined), (b && b.varden) || {});
      kolla(r.ratt === false && r.kod === vf.kod, `${v}: vanligt fel ${j + 1} ger ${r.ratt ? 'rätt' : r.kod}, väntat ${vf.kod}`);
      kolla(r.text === vantat && !!vantat, `${v}: vanligt fel ${j + 1} ger texten "${r.text}", väntat "${vantat}"`);
    });
    // jon: true (jonbindning): facit är ett salt, och avläsningen visar joner och laddning, inga elektronpar
    const sista = u.facitLage[u.facitLage.length - 1];
    if (u.jon) { const k = L.avlasning(sista).rader.map(r => r[0]);
      kolla(L.arJon(L.lage(sista)) && k.includes('Joner') && k.includes('Laddning totalt') && !k.includes('Elektronpar'),
        `${v}: jon-uppdraget ska ha ett salt som facit, med joner och laddning i avläsningen (${k.join(', ')})`); }
    else kolla(!L.arJon(L.lage(sista)), `${v}: facit är ett salt, men uppdraget saknar jon: true`);
    const r0 = L.kontrollera(data, u, 0, u.start);
    kolla(!r0.ratt, `${v}: startläget är redan rätt`);
    ok.push(u.id);
  }
}
console.log(`Bindningsbyggaren: ${filer.length} filer, ${ok.length} uppdrag (${Object.entries(sammanlagt).map(([d, n]) => `${d} ${n}`).join(', ')})`);
if (fel.length) { console.log(`RÖTT: ${fel.length} fel\n  ` + fel.join('\n  ')); process.exit(1); }
console.log('GRÖNT: reglerna stämmer med skisserna, facit ger rätt i varje steg, och varje vanligt fel ger rätt besked');
