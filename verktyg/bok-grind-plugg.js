// bok-grind-plugg.js – Samhällsbokens grind (verktyg/bok-grind.js) körd på Plugg inför slutprovs temasidor
// (kapitel/plugg/<kapitel>/<tema>/), som använder Samhällsbokens bokskal (js/bok-plugg/, Joachims beslut 2026-12-23). Grinden för
// motorn som sidorna använder: Fysikbokens grind prövar resten av Kemiboken (verktyg/bok-grind-kemi.js).
//
//   SAMHALLE=<Samhällsbokens mapp> node verktyg/bok-grind-plugg.js            alla temasidor i fyra lägen
//   SAMHALLE=<…> node verktyg/bok-grind-plugg.js --bara=materia-1             bara de teman vars namn innehåller texten
//   SAMHALLE=<…> node verktyg/bok-grind-plugg.js --hel                        hela grinden: alla teman, med tidsmätningen
//                                                                             (utan --hel mäts inga tider, och --hel går
//                                                                             inte med --bara; Joachim 2026-12-27)
//   SAMHALLE=<…> node verktyg/bok-grind-plugg.js --negativ                    negativ verifiering (felen utan ett visst
//                                                                             Samhällsdelkapitel)
//   SAMHALLE=<…> node verktyg/bok-grind-plugg.js --torr                       skriver bara den genererade grinden (inget
//                                                                             Chrome): prövar att bytena går
//
// Grinden kopieras inte hit. Skriptet läser Samhällsbokens grind från disken vid varje körning, byter ett fåtal rader och
// kör resultatet, så att Plugg alltid prövas med samma grind som Samhällsboken. Varje byte är märkt // PLUGG i den
// genererade filen, och skriptet stannar med ett fel om en rad inte finns exakt en gång (då har grinden ändrats, och
// bytet här måste ses över). Samhällsboken söks i ../Samhallsbok (bredvid Kemiboken) eller där SAMHALLE pekar. Grinden
// ska vara från samma commit som bokskalet i js/bok-plugg/ eller senare (js/bok-plugg/KALLA.md).
//
// Bytena:
//   1. roten är Kemiboken
//   2. mallen är temasidornas index.html (skriven av verktyg/plugg-temasidor.js, lika på alla temasidor)
//   3. delkapitlen: kapitel/plugg/<kapitel>/<tema>/ med delkapitel.js; inga provböcker. Också Öva-sidorna (2026-12-29,
//      verktyg/bygg-ova-uppgifter.js): kapitel/<kapitel>/delkapitel/<delkapitel>/ova/, med samma motor; namnet ova/<kapitel>/<dk>.
//      Och pluggböckerna i Plugg till prov (2026-12-30, verktyg/bygg-pluggbok.js): kapitel/<kapitel>/plugg-till-prov/<pluggbok>/,
//      med temasidornas mall; namnet ptp/<kapitel>/<pluggbok>
//   4. strömformatet och texterna ordagrant: Samhällsbokens texter – hoppas över
//   5. startsidan och kapitelindexet: Samhällsbokens startsida – hoppas över
//   6. Chrome startas och stängs med Samhällsbokens chrome-stad.js (från dess mapp)
//   7. --negativ: bara felen som inte kräver ett visst delkapitel i Samhällsboken (dk i grindens FEL)
//   8. godtagna avvikelser: tunna sidor som Joachim har godtagit (GODTAGNA nedan) ger inte rött och skrivs ut som
//      "godtagen (undantagslistan)" med datum och beslut; de känns igen på innehållet, inte på sidnumret
//   9. tidsmätningen (brytningen och bladvändningen) bara i hela grinden (--hel) och i --negativ
//  10. mallen för en Öva-sida är Öva-sidornas index.html (en mapp djupare än temasidornas, lika på alla Öva-sidor)
//  11. godtagna innehållssidor som rullar (GODTAGNA_INNEHALL nedan, 2026-12-30): sida 1 i en bok vars innehåll stämmer
//      med posten räknas inte som för hög, och skrivs ut som "godtagen (undantagslistan)"
//  12. godtagna sidor som är några px för höga i visningen (GODTAGNA_HOGA nedan, 2026-12-31): känns igen på ett block
//      på sidan och en övre gräns i px, skrivs ut som "godtagen (undantagslistan)"
// Allt som prövar sidorna är oförändrat: scenariot för en sida med bara fristående böcker (hubben, korten, öppna,
// bläddra, innehåll, Esc, ✕, bakåt, adresser, läsplatsen), övningarna, tomma sidor, bladvändningen och kontrolläget.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto');
const { spawnSync } = require('child_process');

const ROT = path.resolve(__dirname, '..');
const SAMHALLE = process.env.SAMHALLE || path.resolve(ROT, '..', 'Samhallsbok');
const KALLA = path.join(SAMHALLE, 'verktyg', 'bok-grind.js');
if (!fs.existsSync(KALLA)) { console.error(`Samhällsbokens grind finns inte: ${KALLA} (sätt SAMHALLE till Samhällsbokens mapp)`); process.exit(2); }

let k = fs.readFileSync(KALLA, 'utf8').replace(/\r\n/g, '\n');
const md5 = crypto.createHash('md5').update(k).digest('hex');
const git = spawnSync('git', ['-C', SAMHALLE, 'log', '-1', '--format=%h %s', '--', 'verktyg/bok-grind.js'], { encoding: 'utf8' });
const andrad = spawnSync('git', ['-C', SAMHALLE, 'status', '--porcelain', '--', 'verktyg/bok-grind.js'], { encoding: 'utf8' });

const byt = (fran, till) => {
  if (k.split(fran).length !== 2) { console.error(`Samhällsbokens grind har ändrats: raden finns inte exakt en gång:\n  ${fran.split('\n')[0]}`); process.exit(2); }
  k = k.replace(fran, () => till);
};
// Godtagna avvikelser (Regel Kontroller och grind, punkt 5, Joachim 2026-12-27): när Joachim har godtagit en avvikelse,
// till exempel en tunn sida, skrivs den in här med datum och beslut. Då ger den inte rött igen och behöver inte frågas om.
// En post gäller ett delkapitel (namnet som grinden skriver det) och en bok, och känns igen på innehållet (Joachim
// 2026-12-27): forst är id för blocket som börjar sidan efter den tunna sidan (det som flyttade dit och lämnade sidan
// tunn), i alla mått; en lista om boken har flera godtagna sidor. Blocken tas ur kontrollägets sidindelning (Bok.sidindelning(), samma brytning och samma
// sidnummer som kontrollägets rad), så att sidan inte blir röd när något före den flyttar. En tunn sida som inte är
// godtagen skrivs ut med sitt innehåll (”innehåll: …”), så att en ny post kan skrivas med det id som står där.
const GODTAGNA = [
  { dk: 'plugg/materia/materia-1', bok: 'NP-uppgifter', forst: 'kemi-plugg-np-m1-u11-2', datum: '2026-12-24',
    beslut: 'sida 43 i NP Materia 1 godtagen (matchningsuppgiften flyttar hel till nästa sida; bokskalets regel)' },
  { dk: 'plugg/organisk-kemi/organisk-1', bok: 'Uppgifter', forst: ['kemi-plugg-o1-u2-a', 'kemi-plugg-o1-u5-citat'], datum: '2026-12-25',
    beslut: 'Organisk fråga 7 (a): motorn flyttar ett helt flerval eller en källtext till nästa sida' },
  { dk: 'plugg/organisk-kemi/organisk-1', bok: 'NP-uppgifter', forst: ['kemi-plugg-np-o1-u3', 'kemi-plugg-np-o1-u17'], datum: '2026-12-25',
    beslut: 'Organisk fråga 7 (a): motorn flyttar ett helt flerval till nästa sida' },
  { dk: 'plugg/vetenskapligt-arbete/va-1', bok: 'NP-uppgifter', forst: 'kemi-plugg-np-va-1-u25-citat', datum: '2026-12-27',
    beslut: 'VA: faktarutan Protein i vt14:10 delas över två sidor (samma slag som Organisk fråga 7)' },
  { dk: 'plugg/vetenskapligt-arbete/va-1', bok: 'Uppgifter', forst: 'kemi-plugg-va-1-u15-tabell', datum: '2026-12-27',
    beslut: 'VA: sidan före faktabladet i uppgift 15 (faktabladet delat i tre)' },
  { dk: 'plugg/hallbar-utveckling/hu-1', bok: 'NP-uppgifter', forst: 'kemi-plugg-np-hu-1-u7', datum: '2026-12-28',
    beslut: 'Plugg-HU fråga 5 (a): motorn flyttar ett helt flerval (vt19:6) till nästa sida, som Organisk fråga 7 (a)' },
  { dk: 'ova/organisk-kemi/kolvaten', bok: 'Färdighetsträning', forst: 'kemi-ova-o2-f4b', datum: '2026-12-31',
    beslut: 'Öva O2 färdighet 4b: ordbanken i matchningen står ensam på sidan, raderna på nästa sida i samma uppslag (motorns regel)' },
  { dk: 'ptp/organisk-kemi/kolvaten-och-branslen', bok: 'Färdighetsträning', forst: ['kemi-ptp-organisk-1-o3-f8',  'kemi-ptp-organisk-1-o3-f9'], datum: '2026-12-31',
    beslut: 'pluggbok I:s färdighetsbok, O3 färdighet 8 och 9: ordbanken i matchningen står ensam på sidan, raderna på nästa sida i samma uppslag (motorns regel)' },
  { dk: 'ptp/organisk-kemi/alkoholer-syror-estrar-och-livets-molekyler', bok: 'Färdighetsträning', forst: ['kemi-ptp-organisk-2-o5-f10',  'kemi-ptp-organisk-2-o6-f6'], datum: '2026-12-31',
    beslut: 'pluggbok II:s färdighetsbok, O5 färdighet 10 och O6 färdighet 6: ordbanken i matchningen står ensam på sidan, raderna på nästa sida i samma uppslag (motorns regel)' },
  { dk: 'ptp/materia/periodiska-systemet-joner-och-bindningar', bok: 'Färdighetsträning', forst: 'kemi-ptp-materia-2-m4-f16', datum: '2027-01-01',
    beslut: 'Materia pluggbok II:s färdighetsbok, M4 färdighet 16: ordbanken i matchningen står ensam på sidan, raderna på nästa sida i samma uppslag (motorns regel, som Organisk)' },
  { dk: 'ptp/materia/amnens-egenskaper-blandningar-och-separation', bok: 'Färdighetsträning', forst: ['kemi-ptp-materia-3-m6-f17', 'kemi-ptp-materia-3-m4-f16', 'kemi-ptp-materia-3-m7-f7'], datum: '2027-01-01',
    beslut: 'Materia pluggbok III:s färdighetsbok, M6 färdighet 17, M4 färdighet 16 och M7 färdighet 7: ordbanken i matchningen står ensam på sidan, raderna på nästa sida i samma uppslag (motorns regel, som Organisk)' },
  { dk: 'ptp/organisk-kemi/repetition-materia', bok: 'Läsa', forst: 'atomen-b7', datum: '2026-12-31',
    beslut: 'Repetition: Materia, sammanfattningen Materia 1A: samma sida som i Materias egen pluggbok (godtagen där), här bara räknad i mobilens körning' }
];
// 11. Godtagna innehållssidor som rullar (Joachim och huvudchatten 2026-12-30): en bok vars innehållsförteckning inte
// ryms på sida 1 ens med motorns minsta text (70 %) och får rulla ("▾ mer längre ner på sidan"); motorn ändras inte.
// Posten känns igen på innehållet: bokens fil (fil, från delkapitlets mapp) ska ha just så många avsnitt (rader), med
// samma första och sista titel. Då räknas sida 1 i den boken (nyckel: motorns boknyckel, repetition-<kortets id>) inte som för hög, varken i
// kontrolläget ("får inte plats") eller i visningen ("FÖR HÖGA"), och raden skrivs ut som godtagen.
const GODTAGNA_INNEHALL = [
  { dk: 'ptp/materia/materia-atomen-och-grundamnen', bok: 'Färdighetsträning', nyckel: 'repetition-fardighetstraning-materia-1',
    fil: 'innehall/fardighetstraning.js', rader: 23, forsta: 'Räkna atomer före och efter pilen',
    sista: 'Vad släckmetoden tar bort (Fördjupning)', datum: '2026-12-30',
    beslut: 'pluggbok I:s färdighetsbok (23 färdigheter): innehållsförteckningen får rulla, motorn ändras inte' },
  { dk: 'ptp/organisk-kemi/kolvaten-och-branslen', bok: 'Färdighetsträning', nyckel: 'repetition-fardighetstraning-organisk-1',
    fil: 'innehall/fardighetstraning.js', rader: 21, forsta: 'Tre sätt att skriva samma molekyl',
    sista: 'Stämmer det om biobränslen?', datum: '2026-12-31',
    beslut: 'Organisk pluggbok I:s färdighetsbok (21 färdigheter): innehållsförteckningen får rulla, som Materias' },
  { dk: 'ptp/organisk-kemi/alkoholer-syror-estrar-och-livets-molekyler', bok: 'Färdighetsträning', nyckel: 'repetition-fardighetstraning-organisk-2',
    fil: 'innehall/fardighetstraning.js', rader: 20, forsta: 'Rita alkoholer',
    sista: 'Tolka data', datum: '2026-12-31',
    beslut: 'Organisk pluggbok II:s färdighetsbok (20 färdigheter): innehållsförteckningen får rulla, som Materias' },
  { dk: 'ptp/materia/periodiska-systemet-joner-och-bindningar', bok: 'Färdighetsträning', nyckel: 'repetition-fardighetstraning-materia-2',
    fil: 'innehall/fardighetstraning.js', rader: 25, forsta: 'Läs rutan',
    sista: 'Trippelbindning (Fördjupning)', datum: '2027-01-01',
    beslut: 'Materia pluggbok II:s färdighetsbok (25 färdigheter): innehållsförteckningen får rulla, som pluggbok I:s' },
  { dk: 'ptp/materia/amnens-egenskaper-blandningar-och-separation', bok: 'Färdighetsträning', nyckel: 'repetition-fardighetstraning-materia-3',
    fil: 'innehall/fardighetstraning.js', rader: 28, forsta: 'Labbrapportens delar',
    sista: 'Vattenverket och reningsverket', datum: '2027-01-01',
    beslut: 'Materia pluggbok III:s färdighetsbok (28 färdigheter): innehållsförteckningen får rulla, som pluggbok I:s' }
];
// 12. Godtagna sidor som är några px för höga i visningen (Joachim 2026-12-31): en post gäller ett delkapitel och en bok och
// känns igen på innehållet: sidan som visningen säger är för hög ska i det här fönstrets sidindelning (Bok.sidindelning(),
// elevens sidor) innehålla blocket id, och vara högst maxPx för hög. Då räknas den inte som FÖR HÖG och skrivs ut som godtagen.
const GODTAGNA_HOGA = [
  { dk: 'ptp/organisk-kemi/kolvaten-och-branslen', bok: 'Uppgifter', id: 'kemi-ptp-organisk-1-u14-2-tabell', maxPx: 4, datum: '2026-12-31',
    beslut: 'Organisk pluggbok I, uppgift 14 (två tabeller) på mobilen: 4 px för hög, godtagen' }
];
// (i sidan, kontrolläget) för varje rad om en tunn sida: blocken på sidan och på sidan efter
const TUNNA_SIDOR = String.raw`(rader) => {
  const ind = Bok.sidindelning(), kort = [...document.querySelectorAll('.fordj-kort[data-text]')];
  const RAD = /^(.*), (Chromebook i fönstret|Chromebook i helskärm|det här fönstret|mobilen \(det här fönstret\)): sida (\d+) är bara (\d+) % fylld$/;
  const sida = x => { if (!x) return null; const d = x.split(' '); return { ids: d[0].split(',').filter(Boolean), fyll: +(d.slice(1).find(y => !y.startsWith('+')) || NaN) }; };
  return rader.map(p => {
    const m = RAD.exec(p); if (!m) return { problem: p, varfor: 'ingen rad om en tunn sida' };
    const fri = /”(.*)”$/.exec(m[1]), k = fri && kort.find(k => k.textContent.includes(fri[1])), t = k && k.dataset.text;
    const nyckel = t ? Object.keys(ind).find(x => x.startsWith(t + '/')) : null, b = nyckel && ind[nyckel] && ind[nyckel][m[2]];
    if (!b) return { problem: p, varfor: 'boken hittades inte i sidindelningen' };
    const nr = +m[3], tunn = sida(b.provad[nr - 1]);
    return { problem: p, bok: nyckel, matt: m[2], nr, tunn, nasta: sida(b.provad[nr]), stammer: !!tunn && Math.round(100 * tunn.fyll) === +m[4] };
  });
}`;
// Tidsmätningen bara i hela grinden (regeln Kontroller och grind, punkt 2 och 4; Joachim 2026-12-27) och i --negativ,
// där felen med tider ska fällas
const HEL = process.argv.includes('--hel') || process.argv.some(a => a === '--negativ' || a.startsWith('--negativ='));
if (process.argv.includes('--hel') && process.argv.some(a => a.startsWith('--bara='))) {
  console.error('--hel är hela grinden (alla teman, med tidsmätningen) och går inte med --bara'); process.exit(2); }

// 1–2
byt("const ROT = path.resolve(__dirname, '..');", `const ROT = ${JSON.stringify(ROT)}; // PLUGG 1`);
byt("const MALL = path.join(ROT, 'mall', 'delkapitel', 'index.html');",
  "const MALL = path.join(ROT, 'kapitel', 'plugg', 'materia', 'materia-1', 'index.html'); // PLUGG 2: plugg-temasidor.js skriver mallen");
// 3
byt("function delkapitel() {\n  const ut = [];",
  "function delkapitel() {\n  const ut = [];\n  // PLUGG 3: kapitel/plugg/<kapitel>/<tema>/ med delkapitel.js, inga provböcker\n" +
  "  const pm = path.join(ROT, 'kapitel', 'plugg');\n" +
  "  for (const kap of fs.readdirSync(pm)) { const km = path.join(pm, kap); if (!fs.statSync(km).isDirectory()) continue;\n" +
  "    for (const d of fs.readdirSync(km)) { const mapp = path.join(km, d); if (fs.existsSync(path.join(mapp, 'delkapitel.js'))) ut.push({ namn: `plugg/${kap}/${d}`, mapp, prov: false }); } }\n" +
  "  // PLUGG 3: Öva-sidorna, kapitel/<kapitel>/delkapitel/<dk>/ova/ (verktyg/bygg-ova-uppgifter.js), med sin egen mall (PLUGG 10)\n" +
  "  for (const kap of fs.readdirSync(path.join(ROT, 'kapitel'))) { const dm = path.join(ROT, 'kapitel', kap, 'delkapitel'); if (!fs.existsSync(dm)) continue;\n" +
  "    for (const d of fs.readdirSync(dm)) { const mapp = path.join(dm, d, 'ova'); if (fs.existsSync(path.join(mapp, 'delkapitel.js'))) ut.push({ namn: `ova/${kap}/${d}`, mapp, prov: false, mall: OVA_MALL }); } }\n" +
  "  // PLUGG 3: pluggböckerna i Plugg till prov, kapitel/<kapitel>/plugg-till-prov/<pluggbok>/ (verktyg/bygg-pluggbok.js), med temasidornas mall\n" +
  "  for (const kap of fs.readdirSync(path.join(ROT, 'kapitel'))) { const pm = path.join(ROT, 'kapitel', kap, 'plugg-till-prov'); if (!fs.existsSync(pm)) continue;\n" +
  "    for (const d of fs.readdirSync(pm)) { const mapp = path.join(pm, d); if (fs.existsSync(path.join(mapp, 'delkapitel.js'))) ut.push({ namn: `ptp/${kap}/${d}`, mapp, prov: false }); } }\n" +
  "  return BARA ? ut.filter(d => d.namn.includes(BARA)) : ut;");
// 10. Öva-sidornas mall (bygg-ova-uppgifter.js skriver den, lika på alla Öva-sidor): den första Öva-sidans index.html
byt("const MALL = path.join(ROT, 'kapitel', 'plugg', 'materia', 'materia-1', 'index.html'); // PLUGG 2: plugg-temasidor.js skriver mallen",
  "const MALL = path.join(ROT, 'kapitel', 'plugg', 'materia', 'materia-1', 'index.html'); // PLUGG 2: plugg-temasidor.js skriver mallen\n" +
  "const OVA_MALL = path.join(ROT, 'kapitel', 'materia', 'delkapitel', 'materia-energi-forandring', 'ova', 'index.html'); // PLUGG 10: bygg-ova-uppgifter.js skriver Öva-sidornas mall");
byt("    const lika = fs.existsSync(path.join(dk.mapp, 'index.html')) && Buffer.compare(fs.readFileSync(path.join(dk.mapp, 'index.html')), mall) === 0;",
  "    const lika = fs.existsSync(path.join(dk.mapp, 'index.html')) && Buffer.compare(fs.readFileSync(path.join(dk.mapp, 'index.html')), dk.mall ? fs.readFileSync(dk.mall) : mall) === 0; // PLUGG 10");
// 4–5
byt("if (!BARA || STROM_MAPPAR.some(m => m.includes(BARA))) {", "if (false) { // PLUGG 4: strömformatet och ordagrant är Samhällsbokens");
byt("for (const lage of [LAGEN[0], LAGEN[3]]) {\n      const r = await medOmkorning(() => provaSidorna(lage)",
  "for (const lage of []) { // PLUGG 5: Samhällsbokens startsida och kapitelindex\n      const r = await medOmkorning(() => provaSidorna(lage)");
// 6
byt("const chromeStad = require('./chrome-stad');", `const chromeStad = require(${JSON.stringify(path.join(SAMHALLE, 'verktyg', 'chrome-stad.js'))}); // PLUGG 6`);
// 7
byt("for (const [namn, kod] of Object.entries(FEL).filter(([n]) => !NEGATIV_BARA || n.includes(NEGATIV_BARA)))",
  "for (const [namn, kod] of Object.entries(FEL).filter(([n, x]) => /* PLUGG 7 */ !x.dk && (!NEGATIV_BARA || n.includes(NEGATIV_BARA))))");

// 8. godtagna avvikelser: de tunna sidornas block tas ur kontrolläget när sidan laddas; efter rubrikregeln tas de tunna
// sidorna i GODTAGNA bort ur problemen (och PLATS räknas om). De skrivs ut efter problemen, och en tunn sida som inte är
// godtagen med sitt innehåll.
byt("const TUNN_RAD =", `const GODTAGNA_PLUGG = ${JSON.stringify(GODTAGNA)}; // PLUGG 8\nconst TUNNA_SIDOR_PLUGG = ${JSON.stringify(TUNNA_SIDOR)}; // PLUGG 8\nconst TUNN_RAD =`);
byt("    res.kontroll = JSON.parse(await c.ev('document.body.dataset.kontroll || \"null\"'));",
  "    res.kontroll = JSON.parse(await c.ev('document.body.dataset.kontroll || \"null\"'));\n" +
  "    // PLUGG 8: de tunna sidornas block (sidan och sidan efter) ur kontrollägets sidindelning\n" +
  "    if (res.kontroll && res.kontroll.problem.some(p => TUNN_RAD.test(p)))\n" +
  "      res.tunnaSidor = await c.ev(`(${TUNNA_SIDOR_PLUGG})(${JSON.stringify(res.kontroll.problem.filter(p => TUNN_RAD.test(p)))})`).catch(e => [{ varfor: 'grinden: ' + e.message }]);");
byt("  const riktiga = res.kontroller.filter(x => !x.hoppat), nav = riktiga.filter(x => x.ok).length;",
  "  // PLUGG 8: godtagna avvikelser (GODTAGNA i bok-grind-plugg.js), kända på blocket som börjar sidan efter den tunna\n" +
  "  if (res.kontroll && res.kontroll.problem.length) {\n" +
  "    const info = p => (res.tunnaSidor || []).find(x => x.problem === p), x0 = p => info(p).nasta.ids[0];\n" +
  "    const post = p => { const m = TUNN_RAD.exec(p), x = info(p); if (!m || !x || !x.nasta) return null; const bok = (/”(.*)”/.exec(m[1]) || [])[1];\n" +
  "      return GODTAGNA_PLUGG.find(g => g.dk === dk.namn && g.bok === bok && [].concat(g.forst).includes(x.nasta.ids[0])) || null; };\n" +
  "    res.godtagnaPlugg = res.kontroll.problem.filter(post).map(p => `${p} – ${post(p).datum}: ${post(p).beslut} (sidan efter börjar med ${x0(p)})`);\n" +
  "    res.tunnaInnehall = res.kontroll.problem.filter(p => TUNN_RAD.test(p) && !post(p)).map(p => { const x = info(p);\n" +
  "      return `${p}: ` + (!x ? 'blocken inte tagna' : x.varfor || `sidan slutar med ${x.tunn && x.tunn.ids.slice(-1)[0]}, sidan efter börjar med ${x.nasta && x.nasta.ids[0]}`); });\n" +
  "    if (res.godtagnaPlugg.length) {\n" +
  "      res.kontroll.problem = res.kontroll.problem.filter(p => !post(p));\n" +
  "      const forStora = Object.values(res.kontroll.nivaer).some(x => typeof x === 'object' && Object.values(x.matt).some(m => m.for_stora.length));\n" +
  "      res.kontroll.gron = !res.kontroll.problem.length && !forStora;\n" +
  "    }\n" +
  "  }\n" +
  "  const riktiga = res.kontroller.filter(x => !x.hoppat), nav = riktiga.filter(x => x.ok).length;");
byt("      if (r.kontroll) r.kontroll.problem.forEach(p => console.log(`       problem: ${p}`));",
  "      if (r.kontroll) r.kontroll.problem.forEach(p => console.log(`       problem: ${p}`));\n" +
  "      (r.godtagnaPlugg || []).forEach(p => console.log(`       godtagen (undantagslistan): ${p}`)); // PLUGG 8\n" +
  "      (r.tunnaInnehall || []).forEach(p => console.log(`       innehåll: ${p}`)); // PLUGG 8");
// 11. godtagna innehållssidor som rullar (GODTAGNA_INNEHALL ovan). Funktionerna nedan körs i den genererade grinden
// (källtexten läggs in där): innehallGodtagen ger posterna för ett delkapitel vars bokfil stämmer med posten, och
// godtaKontroll / godtaVisning tar bort sida 1 i den boken ur kontrollägets "får inte plats" och visningens "FÖR HÖGA".
function innehallGodtagen(dk) {
  return GODTAGNA_INNEHALL_PLUGG.filter(g => {
    if (g.dk !== dk.namn) return false;
    let d = null;
    try { new Function('Bok', fs.readFileSync(path.join(dk.mapp, g.fil), 'utf8'))({ niva: (n, x) => { d = x; } }); } catch (e) { return false; }
    const t = d && d.avsnitt ? d.avsnitt.map(a => a.titel) : [];
    return t.length === g.rader && t[0] === g.forsta && t[t.length - 1] === g.sista;
  });
}
function godtaKontroll(res, dk) {
  if (!res.kontroll) return;
  for (const g of innehallGodtagen(dk)) for (const [nyck, x] of Object.entries(res.kontroll.nivaer))
    if (typeof x === 'object' && (nyck === g.nyckel || nyck.startsWith(g.nyckel + '/'))) for (const [mnamn, m] of Object.entries(x.matt)) {
      const ett = m.for_stora.filter(s => s.sida === 1);
      if (!ett.length) continue;
      m.for_stora = m.for_stora.filter(s => s.sida !== 1);
      (res.godtagnaInnehall = res.godtagnaInnehall || []).push(`${g.bok}, ${mnamn}: innehållssidan (sida 1) rullar, +${ett[0].px} px – ${g.datum}: ${g.beslut} (${g.rader} avsnitt, ”${g.forsta}” … ”${g.sista}”)`);
    }
  const forStora = Object.values(res.kontroll.nivaer).some(x => typeof x === 'object' && Object.values(x.matt).some(m => m.for_stora.length));
  res.kontroll.gron = !res.kontroll.problem.length && !forStora;
}
function godtaVisning(res, dk, tom) {
  const gi = innehallGodtagen(dk);
  for (const x of tom) {
    if (!/^visningen:/.test(x.namn) || x.ok || !/^FÖR HÖGA: /.test(x.detalj)) continue;
    const hoga = x.detalj.slice('FÖR HÖGA: '.length).split('; '), godt = s => gi.find(g => s.startsWith(g.bok + ' s.1 ('));
    hoga.filter(godt).forEach(s => (res.godtagnaInnehall = res.godtagnaInnehall || []).push(`visningen: ${s} – ${godt(s).datum}: ${godt(s).beslut}`));
    const kvar = hoga.filter(s => !godt(s));
    if (kvar.length) x.detalj = 'FÖR HÖGA: ' + kvar.join('; ');
    else { x.ok = true; x.detalj = 'godtagen innehållssida (undantagslistan): ' + hoga.join('; '); }
  }
}
// 12. godtagna för höga sidor (GODTAGNA_HOGA ovan): körs i den genererade grinden efter godtaVisning
async function godtaHoga(c, res, dk, tom) {
  const poster = GODTAGNA_HOGA_PLUGG.filter(g => g.dk === dk.namn);
  if (!poster.length) return;
  for (const x of tom) {
    if (!/^visningen:/.test(x.namn) || x.ok || !/^FÖR HÖGA: /.test(x.detalj)) continue;
    const hoga = x.detalj.slice('FÖR HÖGA: '.length).split('; '), godk = [];
    for (const s of hoga) {
      const m = /^(.*) s\.(\d+) \(\+(\d+) px\)$/.exec(s); if (!m) continue;
      const ids = await c.ev(`(() => { const I = Bok.sidindelning(), k = [...document.querySelectorAll('.fordj-kort[data-text]')].find(k => k.textContent.includes(${JSON.stringify(m[1])}));
        const n = k && Object.keys(I).find(x => x.startsWith(k.dataset.text + '/')), b = n && (I[n]['mobilen (det här fönstret)'] || I[n]['det här fönstret']);
        const e = b && b.elev && b.elev[${+m[2] - 1}]; return e ? String(e).split(' ')[0].split(',') : []; })()`).catch(() => []);
      const g = poster.find(g => g.bok === m[1] && +m[3] <= g.maxPx && ids.includes(g.id));
      if (g) { godk.push(s); (res.godtagnaInnehall = res.godtagnaInnehall || []).push(`visningen: ${s} – ${g.datum}: ${g.beslut} (sidan har ${g.id})`); }
    }
    const kvar = hoga.filter(s => !godk.includes(s));
    if (!godk.length) continue;
    if (kvar.length) x.detalj = 'FÖR HÖGA: ' + kvar.join('; ');
    else { x.ok = true; x.detalj = 'godtagen för hög sida (undantagslistan): ' + hoga.join('; '); }
  }
}
byt("const TUNN_RAD =", `const GODTAGNA_HOGA_PLUGG = ${JSON.stringify(GODTAGNA_HOGA)}; // PLUGG 12\n${godtaHoga}\nconst TUNN_RAD =`);
byt("const TUNN_RAD =", `const GODTAGNA_INNEHALL_PLUGG = ${JSON.stringify(GODTAGNA_INNEHALL)}; // PLUGG 11\n` +
  `${innehallGodtagen}\n${godtaKontroll}\n${godtaVisning}\nconst TUNN_RAD =`);
byt("    // PLUGG 8: de tunna sidornas block (sidan och sidan efter) ur kontrollägets sidindelning\n",
  "    godtaKontroll(res, dk); // PLUGG 11: en godtagen innehållssida som rullar\n" +
  "    // PLUGG 8: de tunna sidornas block (sidan och sidan efter) ur kontrollägets sidindelning\n");
byt("    const tom = await provaTommaSidor(c, lage);\n",
  "    const tom = await provaTommaSidor(c, lage);\n    godtaVisning(res, dk, tom); // PLUGG 11\n    await godtaHoga(c, res, dk, tom); // PLUGG 12\n");
byt("      (r.tunnaInnehall || []).forEach(p => console.log(`       innehåll: ${p}`)); // PLUGG 8",
  "      (r.tunnaInnehall || []).forEach(p => console.log(`       innehåll: ${p}`)); // PLUGG 8\n" +
  "      (r.godtagnaInnehall || []).forEach(p => console.log(`       godtagen (undantagslistan): ${p}`)); // PLUGG 11");
// 9. tidsmätningen bara i hela grinden: brytningens prov och bladvändningens tidtagning hoppas över (en rad säger det)
byt("const BARA = (process.argv.find(a => a.startsWith('--bara=')) || '').slice(7);",
  "const BARA = (process.argv.find(a => a.startsWith('--bara=')) || '').slice(7);\n" +
  `const HEL_PLUGG = ${HEL}; // PLUGG 9: tidsmätningen bara i hela grinden (--hel) och i --negativ`);
byt("  if (batteri()) k.push({ namn: 'blad: tidtagning med CPU:n strypt 6 gånger – ej mätt (datorn går på batteri)', ok: true, detalj: '' });",
  "  if (!HEL_PLUGG || batteri()) k.push({ namn: 'blad: tidtagning med CPU:n strypt 6 gånger – ej mätt (' + (HEL_PLUGG ? 'datorn går på batteri' : 'ändringskörning; tiderna mäts i hela grinden, --hel') + ')', ok: true, detalj: '' }); // PLUGG 9");
byt("    await c.send('Emulation.setCPUThrottlingRate', { rate: 6 });\n    res.brytTid = await c.ev('Bok.brytTid(5)');",
  "    if (HEL_PLUGG) { // PLUGG 9: brytningens tider bara i hela grinden\n" +
  "    await c.send('Emulation.setCPUThrottlingRate', { rate: 6 });\n    res.brytTid = await c.ev('Bok.brytTid(5)');");
byt("      ok: !over.length, detalj: over.map(b => `${b.bok} median ${b.median} ms (max ${b.max})`).join(', ') });\n    if (BILDER)",
  "      ok: !over.length, detalj: over.map(b => `${b.bok} median ${b.median} ms (max ${b.max})`).join(', ') });\n    } // PLUGG 9\n    if (BILDER)");

// Den genererade grinden läggs i en egen mapp (verktyg/ där, så att __dirname-vägarna inte pekar in i Kemiboken)
const mapp = path.join(os.tmpdir(), 'kemi-plugg-grind', 'verktyg');
fs.mkdirSync(mapp, { recursive: true });
const ut = path.join(mapp, 'bok-grind.js');
fs.writeFileSync(ut, k);
console.log(`Samhällsbokens grind: ${KALLA}`);
console.log(`  ${git.stdout.trim() || '(git okänt)'}${andrad.stdout.trim() ? ' – MED ÄNDRINGAR SOM INTE ÄR COMMITTADE' : ''}, md5 ${md5}`);
console.log(`  körs med 11 byten för Plugg (// PLUGG i ${ut}); tidsmätningen ${HEL ? 'på (hela grinden)' : 'av (ändringskörning; hela grinden med --hel)'}\n`);
if (process.argv.includes('--torr')) { const c = spawnSync(process.execPath, ['--check', ut], { encoding: 'utf8' });
  console.log(c.status === 0 ? 'GRÖNT den genererade grinden går att läsa (--torr: inte körd)' : 'RÖTT  ' + c.stderr); process.exit(c.status); }
const r = spawnSync(process.execPath, [ut, ...process.argv.slice(2)], { stdio: 'inherit' });
process.exit(r.status === null ? 2 : r.status);
