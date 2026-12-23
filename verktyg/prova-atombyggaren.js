// prova-atombyggaren.js – går igenom Atombyggarens uppdrag i alla delkapitel och prövar dem med verktygets egen logik
// (js/byggverktyg/atombyggaren-logik.js, samma kod som sidan kör).
//
//   node verktyg/prova-atombyggaren.js
//
// För varje uppdrag i kapitel/*/delkapitel/*/data/atombyggaren.json:
//   1. Fälten finns: id, delkapitel, färdighet, typ, uppdragstext, startläge, villkor i varje steg, facit och facitläge.
//   2. Facit: varje steg med sitt facitläge ger "Rätt!", och det sista steget ger "Rätt! " följt av facittexten.
//   3. Vanliga fel (minst ett per uppdrag): kontrollen säger fel, med rätt kod och med den text som steget,
//      uppdraget, filen eller standardtexterna anger (i den ordningen).
//   4. Startläget är inte redan rätt (utom när uppdraget bara ska läsas av, typ masstal med en given kärna).
//   5. Skalreglerna: alla 20 atomslag fyllda rätt ger inget regelfel, och överfulla skal och yttre före inre ger det.
// Skriptet stannar med kod 1 vid första felet i en rad och skriver alla fel.
'use strict';
const fs = require('fs'), path = require('path');
const ROT = path.resolve(__dirname, '..');
const L = require(path.join(ROT, 'js', 'byggverktyg', 'atombyggaren-logik.js'));

const fel = [], ok = [];
const kolla = (villkor, text) => { if (!villkor) fel.push(text); };

// 5. Skalreglerna för de 20 första atomslagen
const fyll = z => { const e = [0, 0, 0, 0]; for (let i = 0, kvar = z; i < 4 && kvar > 0; i++) { e[i] = Math.min(L.RYMMER[i], kvar); kvar -= e[i]; } return e; };
for (let z = 1; z <= 20; z++) kolla(!L.regelfel(fyll(z)), `regel: atomnummer ${z} fyllt ${fyll(z)} ger ett regelfel`);
[[[3, 5], 'K-fullt'], [[2, 9, 2], 'L-fullt'], [[2, 8, 9], 'M-fullt'], [[1, 3], 'inre-forst'], [[2, 7, 1], 'inre-forst'],
  [[2, 8, 7, 1], 'M-fore-N'], [[2, 8, 6, 2], 'M-fore-N']].forEach(([e, kod]) => {
  const r = L.regelfel(e.concat([0, 0, 0, 0]).slice(0, 4));
  kolla(r && r.kod === kod, `regel: ${e} ska ge ${kod}, gav ${r && r.kod}`);
});
const k3 = L.regelfel([3, 5, 0, 0]);
kolla(k3 && L.TEXTER[k3.kod] + k3.tillagg === 'K-skalet rymmer högst 2 elektroner. Flytta en till L.', 'regel: K-skalets text som i skissen');

// Filerna
const filer = [];
for (const kap of fs.readdirSync(path.join(ROT, 'kapitel'))) {
  const dm = path.join(ROT, 'kapitel', kap, 'delkapitel');
  if (!fs.existsSync(dm)) continue;
  for (const d of fs.readdirSync(dm)) { const f = path.join(dm, d, 'data', 'atombyggaren.json'); if (fs.existsSync(f)) filer.push(f); }
}
const forvantadText = (data, u, i, kod) => [u.steg[i].besked, u.besked, data.besked, L.TEXTER].find(b => b && b[kod] !== undefined)[kod];
const sammanlagt = {};
for (const f of filer) {
  const rel = path.relative(ROT, f).replace(/\\/g, '/');
  let data;
  try { data = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { fel.push(`${rel}: går inte att läsa (${e.message})`); continue; }
  kolla(data.verktyg === 'atombyggaren', `${rel}: verktyg ska vara atombyggaren`);
  const ids = new Set();
  sammanlagt[data.delkapitel] = data.uppdrag.length;
  for (const u of data.uppdrag) {
    const v = `${rel} ${u.id}`;
    // 1. fälten
    for (const k of ['id', 'delkapitel', 'fardighet', 'typ', 'text', 'start', 'steg', 'facit', 'facitLage', 'vanligaFel'])
      kolla(u[k] !== undefined && u[k] !== '', `${v}: fältet ${k} saknas`);
    if (!Array.isArray(u.steg) || !Array.isArray(u.facitLage)) continue;
    kolla(!ids.has(u.id), `${v}: id finns två gånger`); ids.add(u.id);
    kolla(u.delkapitel === data.delkapitel, `${v}: delkapitel ${u.delkapitel} men filen gäller ${data.delkapitel}`);
    kolla(u.facitLage.length === u.steg.length, `${v}: ett facitläge per steg`);
    u.steg.forEach((s, i) => { kolla(s.villkor && Object.keys(s.villkor).length, `${v}: steg ${i + 1} saknar villkor`);
      if (i < u.steg.length - 1) kolla(s.ratt && s.text, `${v}: steg ${i + 1} saknar text eller besked vid rätt`); });
    kolla(u.vanligaFel.length >= 1, `${v}: inget vanligt fel att pröva`);
    // 2. facit, steg för steg; kärnan när steget började är förra stegets facit (eller startläget)
    let karna = { p: u.start.p || 0, n: u.start.n || 0 };
    u.steg.forEach((s, i) => {
      const r = L.kontrollera(data, u, i, u.facitLage[i], { karna });
      kolla(r.ratt === true, `${v}: facit i steg ${i + 1} ger fel (${r.kod}: ${r.text})`);
      if (i === u.steg.length - 1) kolla(r.klar && r.text === 'Rätt! ' + u.facit, `${v}: sista steget ger inte facittexten`);
      else kolla(!r.klar && r.text === 'Rätt! ' + s.ratt, `${v}: steg ${i + 1} ger inte sitt besked vid rätt`);
      karna = { p: u.facitLage[i].p, n: u.facitLage[i].n };
    });
    // 3. vanliga fel
    u.vanligaFel.forEach((vf, j) => {
      const k = vf.karna || (vf.steg > 0 ? { p: u.facitLage[vf.steg - 1].p, n: u.facitLage[vf.steg - 1].n } : { p: u.start.p || 0, n: u.start.n || 0 });
      const r = L.kontrollera(data, u, vf.steg, vf.lage, { karna: k });
      const reg = L.regelfel(L.lage(vf.lage).e);
      const vantat = forvantadText(data, u, vf.steg, vf.kod) + (reg && u.visa !== 'karna' ? reg.tillagg : '');
      kolla(r.ratt === false && r.kod === vf.kod, `${v}: vanligt fel ${j + 1} ger ${r.ratt ? 'rätt' : r.kod}, väntat ${vf.kod}`);
      kolla(r.text === vantat && !!vantat, `${v}: vanligt fel ${j + 1} ger texten "${r.text}", väntat "${vantat}"`);
    });
    // 4. startläget
    if (u.typ !== 'masstal') { const r = L.kontrollera(data, u, 0, u.start, { karna: { p: u.start.p || 0, n: u.start.n || 0 } });
      kolla(!r.ratt, `${v}: startläget är redan rätt`); }
    ok.push(u.id);
  }
}
console.log(`Atombyggaren: ${filer.length} filer, ${ok.length} uppdrag (${Object.entries(sammanlagt).map(([d, n]) => `${d} ${n}`).join(', ')})`);
if (fel.length) { console.log(`RÖTT: ${fel.length} fel\n  ` + fel.join('\n  ')); process.exit(1); }
console.log('GRÖNT: facit ger rätt i varje steg, och varje vanligt fel ger rätt besked');
