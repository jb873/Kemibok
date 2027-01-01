#!/usr/bin/env node
/* plugg-uppgifter.js – för in övningsböckerna (doc/leveranser/plugg/Ovningsbok-Materia-<n>-….md) i temasidornas
 * Uppgifter-bok, kapitel/plugg/<tema>/innehall/ovningar.js (arbetsordern Plugg-Materia 2026-12-23). Byggt som
 * Samhällsbokens verktyg/md-till-uppgifter.js och uppgifter-gemensamt.js: samma övningsblock ({typ: 'uppgift'},
 * js/bok-plugg/README.md, Övningar), samma skrivmodell och AI-mall per öppen uppgift. Bara läsningen av källan är
 * kemins, eftersom övningsböckernas form är en annan.
 *
 *   node verktyg/plugg-uppgifter.js                      skriver båda böckerna
 *   node verktyg/plugg-uppgifter.js --koll               skriver inget, säger till om en bok inte stämmer med källan
 *   node verktyg/plugg-uppgifter.js --utan-skrivmodell   PROV, committas aldrig: de öppna uppgifterna får en markerad
 *                                                        platshållare i stället för skrivmodellen och AI-mallen
 *   node verktyg/plugg-uppgifter.js --np <mapp>          också NP-uppgifterna: <mapp>/NP-Materia-<n>.md, avskriften ur
 *                                                        mappen NP Kemi (samma form som övningsböckerna, med en rad
 *                                                        "Källa: …" först och bedömningsanvisningens nivåbeskrivningar).
 *                                                        Avskriften ligger inte i repot, som i Samhällsboken (md-till-np.js).
 *                                                        Bilderna är ritade efter provet ("Modellen ritad efter …").
 *
 * Eleven ser aldrig bedömningen (Joachims beslut 2026-12-23): ingen nivå, inga belägg, inget facit. Bedömningen används
 * bara som ribba i AI-mallen ("Vad ett mycket välutvecklat svar visar"), som A-kriteriet i Samhällsboken.
 *
 * Källans form (en uppgift):
 *   ## Uppgift <n> · <titel>          ett avsnitt (ny sida per uppgift); Typ ur översiktens tabell styr slaget
 *   stycke                            uppgiftens text, ordagrant (*ord* är kursiv och blir vanlig text, som i Samhällsboken)
 *   1. … / - A. …                     de två listorna i en para ihop-uppgift, eller flervalets alternativ (- A. …)
 *   a) … / b) …                       deluppgifterna
 *   [BILD Ö1-x: beskrivning]          uppgiftens bild (slag 'bild'), bara om filen finns i temats bilder/ (o1-x.svg)
 *   **Bedömning** / **Bedömning a**   bedömningen: "- E: …", "- C: …", "- A: …", "- Facit: 1E, 2A …", "- Inget belägg: …"
 * Slagen (Typ i översikten):
 *   flerval, flerval med bild         → 'flerval': en rad, frågan och alternativen (- A. … eller bokstäverna A–D i bilden)
 *   para ihop                         → 'matchning': raderna är listan A–E, begreppen listan 1–5; facit "1E" = rad E,
 *                                       begrepp 1. Används ett alternativ två gånger (Ö2-5) → 'kryss' med A–C som kolumner
 *   para ihop i två grupper (Ö1-10)   → a 'matchning', b 'kryss' (SARSKILT nedan)
 *   lucktext med ordbank (Ö1-3, v2)   → 'lucktext': "Ordbank: a · b · …", meningen med "[lucka N]" (en rad per lucka, som
 *                                       Samhällsbokens "en rad med två luckor blir två rader"), facit under **Rätt svar**:
 *                                       "- a och b, i valfri ordning." ger luckorna samma olika (valfri ordning, inte samma
 *                                       begrepp två gånger). v3: numrerade meningar med en lucka var och facit "1 a, 2 b."
 *                                       blir en rad per mening, i bestämd ordning, som Samhällsbokens lucktext.
 *                                       **Återkoppling efter svar** visas inte: Samhällsbokens lucktext
 *                                       visar bara ✓/✗ och antal rätt. Raden "Typ: …" är en anteckning och förs inte in.
 *   flerval … och förklara (Ö2-13)    → a 'flerval', b 'oppen'
 *   allt annat                        → 'oppen': skrivmodellens avsnitt efter Typ (MODELL nedan), prompten ifylld
 * Stoppar om något inte stämmer. */
'use strict';
const fs = require('fs'), path = require('path');
const { ROT, LEV, TEMAN, mappAv, slugg } = require('./plugg-teman.js');

const ARG = process.argv.slice(2), KOLL = ARG.includes('--koll'), PROV = ARG.includes('--utan-skrivmodell');
const MODELLFIL = path.join(LEV, 'Plugg-Kemi-skrivmodell-v2.md'), MALLFIL = path.join(LEV, 'ai-mall-kemi.txt');   // Samhällsbokens mall med de två ändringarna i Plugg-Kemi-AI-mall-andringar-v1.md
const PLATSHALLARE = '[klistras in av eleven]';
const HJALP = 'Klistra in i skolans Google-AI i Classroom. Det du har skrivit i rutan följer med.';   // Samhällsbokens rad
const BILDKALLA = 'Bild: Kemiboken';
// NP-bilder som inte ritas om: dekor (personer, broschyren) och rutorna i para ihop, vars text står i övningsblocket
const UTELAMNADE = new Set(['NP-vt13-3', 'NP-vt15-8', 'NP-vt19-5', 'NP-vt16-3', 'NP-vt17-6',
  // Organisk kemi: träden (vt14:2, vt15:4), fotot av grillkolen (vt15:1), gasolbehållaren (vt19:1), DNA-spiralen (vt14:9),
  // och rutorna vars text står i uppgiften (molnen vt15:10 som citat, vt19:2 som listor, förpackningarna vt18:17 som tabell)
  'NP-vt14-2', 'NP-vt15-4', 'NP-vt15-1', 'NP-vt19-1', 'NP-vt14-9', 'NP-vt15-10', 'NP-vt19-2', 'NP-vt18-17',
  // Hållbar utveckling: piktogrammet (vt13:5), tatueringen (vt15:5), älgen (vt16:4) och kläderna (vt18:11), och personerna
  // med pratbubblor (vt13:7, vt14:3, vt17:4), vars text står i uppgiften som citat, som molnen i vt15:10
  'NP-vt13-5', 'NP-vt15-5', 'NP-vt16-4', 'NP-vt18-11', 'NP-vt13-7', 'NP-vt14-3', 'NP-vt17-4']);

const fel = [], kolla = (v, t) => { if (!v) fel.push(t); };

// Motorns märkning (Samhällsbokens stil och ren): **fet** blir *fet*, *kursiv* blir vanlig text
const stil = s => s.replace(/\*\*(.+?)\*\*/g, '\u0000$1\u0001').replace(/\*(.+?)\*/g, '$1').replace(/[\u0000\u0001]/g, '*').trim();
const ren = s => s.replace(/\*\*(.+?)\*\*/g, '$1').replace(/\*(.+?)\*/g, '$1').trim();

// Skrivmodellens avsnitt efter uppgiftens Typ. Namnen är avsnittens rubriker i skrivmodell-kemi.md.
const MODELL = {
  'förklara': ['Förklara'], 'förklara med skalmodell': ['Förklara'], 'förklara metod och begränsning': ['Förklara'],
  'kort svar': ['Förklara'], 'resonera': ['Resonera'], 'hypotes och planera': ['Hypotes', 'Planera'], 'planera': ['Planera'],
  'utvärdera': ['Utvärdera'], 'räkna och förklara': ['Räkna', 'Förklara'], 'flerval med kromatogram och förklara': ['Förklara'],
  'beskriv': ['Förklara'], 'jämför': ['Förklara'], 'flerval och förklara': ['Förklara'],   // NP-uppgifternas typer
  // Organisk kemi (arbetsordern Plugg-Organisk 2026-12-25, svarstyperna per uppgift). Källkritik har ett eget avsnitt i
  // skrivmodellen v2 (Joachim 2026-12-25: ÖO1-5, ÖO2-13 och NP vt17:12b). NP:s "söka information" är ett kort svar och får
  // Förklara. Para ihop som öppen uppgift (NP vt18:1, se OPPEN) har ingen skrivmodell.
  'flerval + förklara': ['Förklara'], 'förklara möjlighet och risk': ['Förklara'], 'förklara med bild': ['Förklara'],
  'förklara levnadsvillkor': ['Förklara'], 'söka information': ['Förklara'],
  'resonera med faktaruta': ['Resonera'], 'förklara och resonera': ['Resonera'], 'källkritik': ['Källkritik'],
  'argumenterande text': ['Resonera'], 'argumentera, kort text': ['Resonera'], 'argumentera (kort text)': ['Resonera'],
  'hypotes': ['Hypotes'], 'para ihop': [],
  // Vetenskapligt arbete (arbetsordern Plugg-VA 2026-12-26, svarstyperna per uppgift): 3a Förklara + 3b Planera, 6 och 9a
  // Planera, 10b Räkna + 10c Förklara (10a tabellen som Materias NP vt18:21a), 11 Utvärdera, 13b Resonera. Kort svar
  // (8a, 9b, 12a) har ingen egen ruta. 10c Förklara i stället för orderns Utvärdera: uppgiften ber om en slutsats och en
  // förklaring, inte om en förbättring (Joachim 2026-12-27, fråga 4 (b)).
  'förklara och planera ett blindtest': ['Förklara', 'Planera'], 'variabler': ['Planera'], 'riskbedömning': ['Planera'],
  'tabell, medelvärde, slutsats': ['Räkna', 'Förklara'], 'förbättra': ['Utvärdera'], 'sortera argument och bemöta': ['Resonera'],
  // Hållbar utveckling och kretslopp (arbetsordern Plugg-HU 2026-12-28, svarstyperna per uppgift): kort svar (ÖH1 4a, 11a,
  // 13a, 15a, ÖH2 13a) har ingen egen ruta; Räkna ÖH1 9a och ÖH2 10a, Förklara 10b–c i en ruta. Ordna (ÖH2 9a) är ett
  // kolumn-kryss (ORDNA nedan); rangordna (ÖH2 12a) står som text före skrivrutan, som Materias NP 7 (Joachim 2026-12-28).
  'kort svar + förklara': ['Förklara'], 'räkna + förklara': ['Räkna', 'Förklara'], 'tolka tabell + förklara': ['Förklara'],
  'flerval × 2 + förklara': ['Förklara'], 'förklara med faktaruta': ['Förklara'], 'ordna + förklara': ['Förklara'],
  'rangordna + resonera': ['Resonera'], 'resonera (kort text)': ['Resonera'],
  // Öva Materia M3 (NP-liknande 2): kort svar + motivera som kort svar + förklara ovan
  'kort svar + motivera': ['Förklara'],
  // Plugg till prov Organisk (arbetsordern 2026-12-30): pluggböckernas Uppgifter ur bokurvalen, svarstyperna i källorna.
  // Räkna har ett eget avsnitt i skrivmodellen v2; tolka resultat är en slutsats med förklaring (Förklara)
  'vem har rätt': ['Förklara'], 'förklara med begrepp': ['Förklara'], 'räkna': ['Räkna'], 'välja + motivera': ['Förklara'],
  'tolka resultat': ['Förklara'], 'beskriva': ['Förklara'], 'beskriva med begrepp': ['Förklara'], 'sant/falskt + motivera': ['Förklara'],
  // Plugg till prov Materia II och III (arbetsordern 2026-12-31): ta ställning och argumentera som argumentera, kort text
  // (Resonera); rita och rita + förklara har förklaringen i rutan (ritningen bedöms inte där); värdera påståenden som
  // sant/falskt + motivera (Förklara)
  'ta ställning': ['Resonera'], 'argumentera': ['Resonera'], 'rita': ['Förklara'], 'rita + förklara': ['Förklara'],
  'värdera påståenden': ['Förklara'],
};
// Typ som inte är översiktens (temats mapp → uppgiftens nummer → typ): VA 8 står som "flerval + förklara" i översikten men
// 8a har inga alternativ (ordern: 8a kort svar, 8b Förklara)
const TYP = { 'va-1': { 8: 'förklara' },
  // ÖH1-13 står som "räkna + förklara" i översikten, men ordern har 13a som kort svar och bara 9a som Räkna
  'hu-1': { 13: 'förklara' } };
// Påståenden som sorteras i grupper som används mer än en gång (ordern Plugg-VA, uppgift 13a): ett flerval med en rad per
// påstående och samma alternativ på varje rad, efter deluppgift a). Facit ur bedömningens rad "Rätt: 1 osakligt, 2 …".
const SORTERA = { 'va-1': { 13: { alternativ: ['Naturvetenskapligt argument', 'Ekonomiskt argument', 'Värdering', 'Osakligt argument'],
  ord: ['naturvetenskapligt', 'ekonomiskt', 'värdering', 'osakligt'] } },
  // ÖH1-6 (arbetsordern Plugg-HU: "som VA 13a med två alternativ"): hela uppgiften är sorteringen, utan skrivruta. Listan
  // (- skog …) blir flervalets rader, facit ur E-raden "Förnybara: a och b. Ändliga: c, d och e." (grupper)
  'hu-1': { 6: { alternativ: ['Förnybar', 'Ändlig'], grupper: ['Förnybara', 'Ändliga'] } } };
// Ordna (ÖH2-9a, Joachim 2026-12-28, fråga 1 (a)): stegen i listan blir bokskalets kolumn-kryss med kolumnerna 1–n (stegets
// plats), direkt efter deluppgift a); skrivrutan gäller b). ordning: listans steg (1 = det första i listan) i rätt ordning,
// som a-radens "Rätt ordning: … → …" (antalet steg kontrolleras mot den). Rangordna (ÖH2-12a, NP vt13:7) står kvar som text
// före skrivrutan (fråga 2 (a): två godtagna ordningar, och ingen rätt ordning i NP).
const ORDNA = { 'hu-2': { 9: { ordning: [2, 4, 5, 1, 6, 3] } } };
// Påståenden A–H som kryssas i två kolumner (Plugg till prov Organisk, pluggbok II, arbetsordern 2026-12-30: "uppgifter med
// kolumn-kryss rättas direkt, enligt källan"): listan - A. … blir kolumn-krysset där den stod, med facit ur bedömningens rad
// "- Facit: A rätt, B fel, …". Med oppen står skrivrutan efter (uppgift 11: kolumn-kryss och skrivruta ger tillsammans en
// uppgift), med ribban ur bedömningen. Temats mapp är pluggbokens (ptp-<kort>, verktyg/bygg-pluggbok.js).
const KRYSS = { 'ptp-organisk-2': { 1: { kolumner: ['Rätt', 'Fel'] }, 11: { kolumner: ['Sant', 'Falskt'], oppen: true } } };
// Flerval med flera rätt (Plugg till prov Materia II, uppgift 1, arbetsordern 2026-12-31: ”flerval med flera rätt plus
// skrivruta”): listan - A. … blir motorns urval (ett kryss per rätt alternativ, valfritt många) där den stod, med facit ur
// bedömningens rad ”- Facit: C, F, H.”. Med oppen står skrivrutan efter, med ribban ur bedömningen, som KRYSS.
const URVAL = { 'ptp-materia-2': { 1: { oppen: true } } };
// Para ihop som öppen uppgift (temats mapp → NP-uppgiftens nummer): NP vt18:1 godtar två kombinationer, som bokskalets
// matchning inte kan rätta (Joachim 2026-12-25, fråga 5 (b)). Listan A–C står som text, båda kombinationerna i prompten.
const OPPEN = { 'organisk-1': [14] };
// En tabell som är högre än sidan delas efter raden n, med samma kolumnrubriker (Joachim 2026-12-25, fråga 2 (a)); en lista
// delar efter flera rader. VA:s faktablad i uppgift 15 (arbetsordern Plugg-VA: "dela det som RME-tabellen") är för högt
// för två delar (raderna 374, 120, 261 och 374 px på en sida om 617 px vid 1366×633), så det delas i tre.
// HU:s faktablad i ÖH2-15 (Julgranen i aulan, tre rader med långa celler) delas som VA:s, en rad per del (arbetsordern
// Plugg-HU 2026-12-28: "faktablad som faktaruta"; grinden: tabellen ryms inte på en sida)
const DELA_TABELL = { 'kemi-plugg-o1-u15-tabell': 3, 'kemi-plugg-va-1-u15-tabell': [1, 3], 'kemi-plugg-hu-2-u15-tabell': [1, 2] };
// NP-uppgifter som slås ihop till ett avsnitt, så att innehållsförteckningen ryms på sida 1 (Joachim 2026-12-25, fråga 1 (a)):
// deluppgifter ur samma provuppgift, bara där det behövs. Upprepade block (ingressen, bilden, artikeln) står bara en gång.
const SLA_IHOP = {
  'organisk-1': [[[5, 6], 'Grafen: nackdel och trovärdighet'], [[8, 9, 10], 'Fotosyntes: ämnen och energi'], [[12, 13], 'Fotosyntesens energi']],
  'organisk-2': [[[14, 15], 'DNA och levnadsvillkor']],
  // Hållbar utveckling (arbetsordern Plugg-HU 2026-12-28): tema I i filens ordning, källkritiken vt18:15a–b ihop som Organisk
  // vt17:12a–b; tema II i två avsnitt, Kretslopp och Miljöproblem, och innehållsförteckningen följer dem (som Vetenskapligt arbete)
  'hu-1': [[[9, 10], 'Flamskyddsmedel: nackdel och trovärdighet']],
  'hu-2': [[[1, 2, 3, 4, 5, 6, 7, 8], 'Kretslopp', { rubriker: true }],
    [[9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25], 'Miljöproblem', { rubriker: true }]],
  // Vetenskapligt arbete (arbetsordern Plugg-VA 2026-12-26: "sex avsnitt i den ordning filen anger … Innehållsförteckningen
  // följer dem"): ett avsnitt per färdighet, och varje uppgift börjar med sin titel som underrubrik (rubriker: true)
  'va-1': [[[1, 2, 3], 'Hypotes', { rubriker: true }], [[4, 5, 6, 7, 8, 9, 10], 'Planering', { rubriker: true }],
    [[11, 12, 13, 14, 15], 'Förbättring', { rubriker: true }], [[16, 17, 18, 19, 20, 21], 'Källkritik', { rubriker: true }],
    [[22, 23], 'Sakliga argument', { rubriker: true }], [[24, 25, 26, 27, 28, 29, 30], 'Argumenterande text', { rubriker: true }]],
};
// Uppgifter med två delar av olika slag (temats mapp → uppgiftens nummer)
const SARSKILT = {
  'materia-1': { 10: { b: { slag: 'kryss', kolumner: ['Grundämne', 'Kemisk förening'],
    facit: f => { const m = f.match(/grundämnen ([\d och,]+); föreningar ([\d och,]+)/); return m && [m[1], m[2]].map(x => x.match(/\d/g).map(Number)); } } } },
};

/* Skrivmodellen: avsnitten "**Rubrik** (vad)" med punkter och underpunkter (Samhällsbokens lasModell) */
function lasModell(md) {
  const modell = [];
  for (const rad of md.replace(/\r\n/g, '\n').split('\n')) {
    const rubrik = rad.match(/^\*\*(.+?)\*\*\s*(\(.*\))?\s*$/);
    if (rubrik) { modell.push({ rubrik: rubrik[1], vad: rubrik[2] ? rubrik[2].slice(1, -1) : null, punkter: [] }); continue; }
    const p = rad.match(/^(\s*)- (.+)$/);
    if (p && modell.length) {
      const lista = modell[modell.length - 1].punkter;
      if (p[1].length && lista.length) lista[lista.length - 1].under.push(p[2]); else lista.push({ text: p[2], under: [] });
    }
  }
  return modell;
}
const tillBok = delar => delar.map(d => ({ rubrik: d.rubrik, vad: d.vad,
  punkter: d.punkter.map(p => Object.assign({ text: stil(p.text) }, p.under.length ? { under: p.under.map(stil) } : {})) }));
const tillPrompt = delar => delar.map(d => [d.rubrik + (d.vad ? ` (${d.vad})` : ''),
  ...d.punkter.flatMap(p => [`- ${ren(p.text)}`, ...p.under.map(x => `  - ${ren(x)}`)])].join('\n')).join('\n\n');

let MODELLEN = null, MALL = null;
if (fs.existsSync(MODELLFIL) && fs.existsSync(MALLFIL)) {
  MODELLEN = lasModell(fs.readFileSync(MODELLFIL, 'utf8'));
  MALL = fs.readFileSync(MALLFIL, 'utf8').replace(/\r\n/g, '\n').trim();
  kolla(['[uppgiftens text]', '[A-kriteriet]', '[skrivmodellen]', PLATSHALLARE].every(p => MALL.includes(p)), `${path.basename(MALLFIL)}: en platshållare saknas`);
} else if (PROV) {
  MODELLEN = ['Förklara', 'Resonera', 'Hypotes', 'Planera', 'Utvärdera', 'Räkna'].map(r => ({ rubrik: r, vad: 'PROV – skrivmodellen kommer', punkter: [
    { text: 'Platshållare: kemichatten skriver skrivmodellen.', under: [] }] }));
  MALL = 'PROV – AI-mallen kommer.\n\n[uppgiftens text]\n\n[A-kriteriet]\n\n[skrivmodellen]\n\n' + PLATSHALLARE;
} else {
  console.error(`STOPP: skrivmodellen och AI-mallen saknas (${path.relative(ROT, MODELLFIL)}, ${path.relative(ROT, MALLFIL)}).\n` +
    'Kemichatten skriver dem. Prova utan dem: --utan-skrivmodell (committas aldrig).');
  process.exit(1);
}

function oppen(id, nr, text, kriterium, typ) {
  const namn = MODELL[typ];
  kolla(namn, `uppgift ${nr}: ingen skrivmodell för typen ”${typ}”`);
  const delar = (namn || []).map(r => MODELLEN.find(d => d.rubrik === r)).filter(Boolean);
  // Räkna är valfritt (kemichatten väljer om räkneuppgifterna får ett eget avsnitt): saknas det räcker Förklara
  kolla(namn && delar.length === namn.filter(r => r !== 'Räkna' || MODELLEN.some(d => d.rubrik === 'Räkna')).length,
    `uppgift ${nr}: skrivmodellen saknar ett av avsnitten ${(namn || []).join(', ')}`);
  // Utan skrivmodell (NP vt18:1) står inte rubriken för den i prompten (Joachim 2026-12-26)
  const mall = delar.length ? MALL : MALL.replace(/^[^\n]*\n\[skrivmodellen\]\n\n?/m, '');
  const prompt = mall.replace('[uppgiftens text]', () => text).replace('[A-kriteriet]', () => kriterium).replace('[skrivmodellen]', () => tillPrompt(delar));
  kolla(!/\[(uppgiftens text|A-kriteriet|skrivmodellen)\]/.test(prompt) && prompt.split(PLATSHALLARE).length === 2, `uppgift ${nr}: prompten blev inte ifylld`);
  // Två delar (Hypotes + Planera, Räkna + Förklara) blir två rutor efter varandra (Joachim 2026-12-24, fråga 3b): en ruta
  // med båda är högre än sidan, och bokskalet delar aldrig en ruta. Den första delen står som ett eget block med
  // bokskalets skrivmodellsruta (blocktypen uppgiftsmodell), den sista i den öppna uppgiften. AI-mallen får båda.
  const bok = tillBok(delar);
  return [...bok.slice(0, -1).map((del, k) => ({ typ: 'uppgiftsmodell', id: `${id}-modell-${k + 1}`, delar: [del] })),
    Object.assign({ typ: 'uppgift', id, slag: 'oppen' }, bok.length ? { skrivmodell: bok.slice(-1) } : {}, { prompt, platshallare: PLATSHALLARE, hjalp: HJALP, till: 'uppslag' })];
}

// Bedömningen: rader per nivå, facit och punkterna som räknas. Delad bedömning (**Bedömning a** …) ger en per del.
function lasBedomning(text) {
  const delar = {};
  for (const bit of text.split(/^\*\*Bedömning( [a-z])?\*\*.*$/m).reduce((a, x, i, all) => (i % 2 ? a.push([x ? x.trim() : '', all[i + 1]]) : 0, a), [])) {
    const [del, kropp] = bit, nivaer = {}, punkter = [];
    let facit = null, iPunkter = false;
    const facitAlla = [], radDelar = {};
    for (const r of kropp.split('\n')) {
      let m;
      if ((m = r.match(/^- (E|C|A): (.+)$/))) { nivaer[m[1]] = m[2].trim(); iPunkter = false; }
      // Organisk kemi: delad bedömning på raderna ("- a E: …", "- b C: …") i stället för "**Bedömning a**"
      else if ((m = r.match(/^- ([a-z]) (E|C|A): (.+)$/))) { (radDelar[m[1]] = radDelar[m[1]] || {})[m[2]] = m[3].trim(); iPunkter = false; }
      else if ((m = r.match(/^- Facit( [a-z])?: (.+)$/))) { facit = facit || m[2].trim(); facitAlla.push(m[2].trim()); }
      else if ((m = r.match(/^- Facit [a-zåäö]+: (.+)$/))) facitAlla.push(m[1].trim());   // "Facit användning: …" (NP vt16:3)
      else if (/^- Punkter som räknas:/.test(r)) iPunkter = true;
      else if (iPunkter && (m = r.match(/^\s+- (.+)$/))) punkter.push(m[1].trim());
    }
    // para ihop med delpoäng (Organisk Ö2-7, som NP vt14:1): facit står i nivåraden ("C: alla rätt: 1C, 2D, 3A, 4B.")
    if (!facit) { const f = Object.values(nivaer).map(x => x.match(/\b(\d[A-Z](?:, \d[A-Z])+)\b/)).find(Boolean); if (f) { facit = f[1]; facitAlla.push(f[1]); } }
    if (Object.keys(radDelar).length && !Object.keys(nivaer).length) Object.entries(radDelar).forEach(([d, n]) => { delar[d] = { nivaer: n, facit: null, facitAlla: [], punkter: [] }; });
    else delar[del] = { nivaer, facit, facitAlla, punkter };
  }
  return delar;
}
// Ribban: den högsta nivån som finns. "som C, …" tar med C-raden, och punkterna som räknas står under.
function ribba(b) {
  const n = b.nivaer, hogst = n.A ? 'A' : n.C ? 'C' : 'E';
  const rader = [];
  if (hogst === 'A' && /^som C\b/.test(n.A) && n.C) rader.push(ren(n.C));
  rader.push(ren(n[hogst]));
  if (b.punkter.length) rader.push(...b.punkter.map(p => '- ' + ren(p)));
  return rader.join('\n');
}

function bild(t, kod, beskrivning, kalla = BILDKALLA) {
  let fil = `bilder/${kod.toLowerCase().replace('ö', 'o').replace(':', '-')}.svg`, abs = path.join(t.dir || mappAv(t), fil);   // (t.dir: Öva-sidans mapp, verktyg/bygg-ova-uppgifter.js)
  // en bild som bara finns i en annan pluggboks bilder/ (t.bildmappar, Repetition: Materia): adressen räknas från sidan,
  // så att filen bara finns på ett ställe
  if (!fs.existsSync(abs)) for (const m of t.bildmappar || []) { const a = path.join(m, path.basename(fil));
    if (fs.existsSync(a)) { abs = a; fil = path.relative(t.dir, a).replace(/\\/g, '/'); break; } }
  if (!fs.existsSync(abs)) return null;
  const vb = fs.readFileSync(abs, 'utf8').match(/viewBox="[\d.]+ [\d.]+ ([\d.]+) ([\d.]+)"/);
  kolla(vb, `${fil}: ingen viewBox`);
  return { typ: 'uppgift', id: `${kod}-bild`, slag: 'bild', bild: { fil, bredd: vb ? Math.round(+vb[1]) : 0, hojd: vb ? Math.round(+vb[2]) : 0, beskrivning, kalla } };
}

/* En text eller faktaruta i uppgiften (Organisk kemi 2026-12-25: "visas som citat, som NP:s artiklar"): ett stycke där varje
 * rad börjar med ">". Bokskalets citat och tabell (Samhällsbokens slag 'citat' och 'tabell', lasStimulus i Samhällsbokens
 * uppgifter-gemensamt.js). En fetstilt första rad är rubriken; ">" ensam skiljer stycken; rader i följd som börjar med "- "
 * är en lista; en sista rad "Källa: …" är källraden. Är resten en markdowntabell blir det en tabell med rubriken. */
function lasCitat(stycke, id) {
  const r = stycke.split('\n').map(x => x.replace(/^>\s?/, '').trim()), rubrik = /^\*\*[^*]+\*\*$/.test(r[0]) ? r[0].slice(2, -2) : null;
  const kropp = (rubrik ? r.slice(1) : r);
  const tab = kropp.filter(Boolean);
  if (tab.length > 1 && tab.every(x => /^\|/.test(x))) {
    const rader = tab.filter(x => !/^\|[\s|:-]+\|$/.test(x)).map(x => x.replace(/^\||\|$/g, '').split('|').map(c => c.trim()));
    kolla(rader.length > 1 && rader.every(x => x.length === rader[0].length), `${id}: tabellens rader har olika många celler`);
    return { block: Object.assign({ typ: 'uppgift', id: `${id}-tabell`, slag: 'tabell' }, rubrik ? { rubrik: stil(rubrik) } : {},
      { rubriker: rader[0].map(stil), rader: rader.slice(1).map(x => x.map(stil)) }),
      prompt: [].concat(rubrik ? [ren(rubrik)] : [], rader.map(x => x.map(ren).join(' | '))).join('\n') };
  }
  const st = [];
  let ny = true;
  for (const x of kropp) {
    if (!x) { ny = true; continue; }
    if (/^- /.test(x)) { if (!ny && Array.isArray(st[st.length - 1])) st[st.length - 1].push(x.slice(2)); else st.push([x.slice(2)]); }
    else if (!ny && typeof st[st.length - 1] === 'string' && !/^– /.test(x)) st[st.length - 1] += ' ' + x;   // en replik ("– …") börjar ett nytt stycke
    else st.push(x);
    ny = false;
  }
  const kalla = st.length > 1 && typeof st[st.length - 1] === 'string' && /^Källa: /.test(st[st.length - 1]) ? st.pop() : null;
  kolla(st.length, `${id}: ett citat utan text`);
  const listText = x => Array.isArray(x) ? x.map(p => `- ${ren(p)}`).join('\n') : ren(x);
  return { block: Object.assign({ typ: 'uppgift', id: `${id}-citat`, slag: 'citat' }, rubrik ? { rubrik: stil(rubrik) } : {},
    { rader: st.map(x => Array.isArray(x) ? x.map(stil) : stil(x)) }, kalla ? { kalla: stil(kalla) } : {}),
    prompt: [].concat(rubrik ? [ren(rubrik)] : [], st.map(listText), kalla ? [ren(kalla)] : []).join('\n') };
}

const bokstav = s => s.charCodeAt(0) - 65;

function bygg(t, bok) {
  // (bok.md: källan redan läst och omformad, verktyg/bygg-ova-uppgifter.js)
  const md = (bok.md != null ? bok.md : fs.readFileSync(bok.kalla, 'utf8')).replace(/\r\n/g, '\n').replace(/^\s*<!--[\s\S]*?-->\s*$/gm, '');
  // Översiktens tabell: Nr → Typ
  const typer = {};
  for (const r of md.split('\n')) { const m = r.match(/^\| (\d+) \| [^|]+ \| [^|]+ \| ([^|]+) \|/); if (m) typer[+m[1]] = m[2].trim(); }
  const bitar = md.split(/\n## Uppgift (\d+) · (.+)\n/).slice(1), uppgifter = [];
  for (let i = 0; i < bitar.length; i += 3) uppgifter.push({ nr: +bitar[i], titel: bitar[i + 1].trim(), kropp: bitar[i + 2].split(/\n---\s*(\n|$)/)[0] });
  kolla(uppgifter.every((u, k) => u.nr === k + 1), `${path.basename(bok.kalla)}: uppgifterna är inte numrerade 1, 2, 3 …`);
  const prefix = bok.prefix || `kemi-plugg-${bok.np ? 'np-' : ''}${t.mapp.replace('materia-', 'm').replace('organisk-', 'o')}`, avsnitt = [], saknadeBilder = [], bedomText = [];
  const raknat = {};

  for (const u of uppgifter) {
    const typ = ((TYP[t.mapp] || {})[u.nr] && !bok.np) ? TYP[t.mapp][u.nr] : typer[u.nr];
    kolla(typ, `uppgift ${u.nr}: ingen Typ i översikten`);
    const ib = u.kropp.search(/^\*\*(Bedömning|Rätt svar)/m);
    kolla(ib > 0, `uppgift ${u.nr}: ingen bedömning`);
    const elev = u.kropp.slice(0, ib), bed = lasBedomning(u.kropp.slice(ib));
    bedomText.push(u.kropp.slice(ib));
    const id = `${prefix}-u${u.nr}`, block = [], stycken = elev.split(/\n\s*\n/).map(s => s.trim()).filter(Boolean);
    // en fetstilt rad för sig direkt före ett citat är citatets rubrik (NP:s artiklar, "**Text 1**" i Samhällsboken)
    // (bara ett citat utan rubrik: vt19:15 har frågan i fetstil före faktarutan "**Fakta**", och frågan är inte rutans rubrik)
    for (let k = stycken.length - 2; k >= 0; k--) if (/^\*\*[^*]+\*\*$/.test(stycken[k]) && stycken[k + 1].split('\n').every(x => /^[>|]/.test(x)) && !/^> \*\*[^*]+\*\*$/m.test(stycken[k + 1].split('\n')[0])) stycken.splice(k, 2, '> ' + stycken[k] + '\n' + stycken[k + 1]);
    const numrerad = [], bokstaver = [], listor = [], deluppg = [], prompt = [];
    let ordbank = null, luckrad = null, luckrader = null, stim = 0;
    let fraga = null, kallrad = null;
    const listPlats = [];                                                    // var listorna stod (öppen uppgift: där står de som text)
    for (const s of stycken) {
      const rader = s.split('\n').map(x => x.trim());
      let m;
      if (/^Typ: /.test(s)) continue;                                        // anteckning, inte elevtext
      // en text, faktaruta eller tabell (en markdowntabell, NP:s tabeller): bokskalets citat eller tabell
      if (rader.every(x => /^[>|]/.test(x))) { const c = lasCitat(s, id + (++stim > 1 ? `-${stim}` : '')); block.push(c.block); prompt.push(c.prompt); continue; }
      if ((m = s.match(/^Ordbank: (.+)$/))) { ordbank = m[1].split(' · ').map(x => x.trim()); continue; }
      if (/\[lucka \d+\]/.test(s)) { luckrad = rader.join(' '); luckrader = rader; continue; }
      if (bok.np && (m = s.match(/^Källa: (.+)$/))) { kallrad = m[1].trim(); block.push({ typ: 'text', text: s }); }
      else if ((m = s.match(/^\[BILD ((?:Ö|NP-)[\w:-]+): (.+)\]$/))) {
        const b = bild(t, m[1], m[2], bok.np ? `Modellen ritad efter ${(kallrad || '').replace(/^NP kemi /, 'nationella provet i kemi ')}` : BILDKALLA);
        if (b) block.push(b); else if (!UTELAMNADE.has(m[1])) saknadeBilder.push(m[1]);
      } else if (rader.every(x => /^\d+\. /.test(x))) { numrerad.push(...rader.map(x => x.replace(/^\d+\. /, ''))); listPlats.push({ vid: block.length, rader }); }
      // en lista med bokstäver (- A. …, i NP också - X. …): varje lista för sig, med sina egna bokstäver
      else if (rader.every(x => /^- [A-Z]\. /.test(x))) { listor.push({ bokstaver: rader.map(x => x[2]), texter: rader.map(x => x.replace(/^- [A-Z]\. /, '')) }); listPlats.push({ vid: block.length, rader: rader.map(x => x.slice(2)) }); }
      else if (/^[a-z]\) /.test(s)) { deluppg.push(s); block.push({ typ: 'text', text: stil(s.split('\n').join(' ')), del: s[0] }); prompt.push(ren(s)); }
      // en fråga som punkt (NP vt19:9: "- Ett av lösningsmedlen … Vilket?", "- Använd molekylmodellerna …"): en deluppgift
      // (NP vt13:8 har båda frågorna i samma stycke, en rad var)
      else if (rader.every(x => /^- /.test(x)) && (rader.length === 1 || (bok.np && /^flerval/.test(typ) && !rader.every(x => /^- [A-Z]\. /.test(x))))) rader.forEach(x => { const d = String.fromCharCode(97 + deluppg.length); deluppg.push(x);
        block.push({ typ: 'text', text: stil(x.slice(2)), del: d }); prompt.push(ren(x)); });
      // kolumnrubrikerna i en para ihop-uppgift ("Upptäckter", "Beskrivningar"): listorna står i övningsblocket
      else if (/^para ihop/.test(typ) && /^[A-ZÅÄÖ][a-zåäö]+$/.test(s)) continue;
      // en punktlista i uppgiftstexten (NP vt19:15a "- Skriv en hypotes … - Motivera …", vt14:10 "Du ska i inlägget:"):
      // bokskalets punkter, som i läsboken (Materia 2:s fyra listor också, Joachim 2026-12-25, fråga 8 (a))
      // (vt14:10: en punkt med fetstilt rubrik och texten indragen på raden under – raden under fortsätter punkten)
      else if (rader.length > 1 && /^- /.test(rader[0])) {
        // (en punkt som bara är en fetstilt rubrik: rubriken får ett kolon före texten på raden under, som skrivmodellens
        // "Påstående:" – i provet står texten på en egen rad, och en punkt kan inte brytas, Joachim 2026-12-26)
        const p = []; rader.forEach(x => { if (/^- /.test(x)) p.push(x.slice(2)); else p[p.length - 1] = p[p.length - 1].replace(/^\*\*([^*]+?)\*\*$/, '**$1:**') + ' ' + x; });
        block.push({ typ: 'punkter', punkter: p.map(stil) }); prompt.push(ren(rader.join('\n'))); }
      else { block.push({ typ: 'text', text: stil(rader.join(' ')) }); prompt.push(ren(rader.join(' '))); fraga = block[block.length - 1]; }
    }
    if (listor.length) bokstaver.push(...listor[0].texter);
    // Listorna står i övningsblocket, inte som text. I den öppna uppgiften står alternativen i prompten.
    const listPrompt = [...numrerad.map((x, k) => `${k + 1}. ${ren(x)}`), ...listor.flatMap(l => l.texter.map((x, k) => `${l.bokstaver[k]}. ${ren(x)}`))];
    const fullPrompt = () => [...prompt, ...(listPrompt.length ? [listPrompt.join('\n')] : [])].join('\n\n');
    const sarskilt = (SARSKILT[t.mapp] || {})[u.nr], oppenPar = !!bok.np && (OPPEN[t.mapp] || []).includes(u.nr);
    const sortera = !bok.np && (SORTERA[t.mapp] || {})[u.nr], ordna = !bok.np && (ORDNA[t.mapp] || {})[u.nr], kryss = !bok.np && (KRYSS[t.mapp] || {})[u.nr];
    const urval = !bok.np && (URVAL[t.mapp] || {})[u.nr];
    let slag;

    if (/^lucktext/.test(typ)) {
      const ratt = ((u.kropp.slice(ib).split(/^\*\*Rätt svar\*\*$/m)[1] || '').match(/^- (.+)$/m) || [])[1] || '';
      // v3 (Ö1-3, 2026-12-24): numrerade meningar med en lucka var, som Samhällsbokens lucktext ("1. … [lucka 1]."),
      // facit "1 a, 2 b." i bestämd ordning. Varje mening blir en rad med egen text före och efter luckan.
      const numrerade = !!luckrader && luckrader.length > 1 && luckrader.every(x => /^\d+\. [^\[]*\[lucka \d+\][^\[]*$/.test(x));
      if (numrerade) {
        const fm = ratt.match(/^(\d+ [^,.]+(?:, \d+ [^,.]+)*)\./), svar = fm ? fm[1].split(', ').map(x => x.replace(/^\d+ /, '').trim()) : [];
        kolla(ordbank, `uppgift ${u.nr}: ordbanken saknas`);
        kolla(svar.length === luckrader.length, `uppgift ${u.nr}: ${luckrader.length} meningar men ${svar.length} svar`);
        svar.forEach(x => kolla(ordbank && ordbank.includes(x), `uppgift ${u.nr}: facit ”${x}” står inte i ordbanken`));
        block.push({ typ: 'uppgift', id, slag: 'lucktext', ordbank: ordbank || [], rader: luckrader.map((x, k) => {
          const [fore, efter] = x.replace(/^\d+\. /, '').split(/\[lucka \d+\]/);
          return { fore: stil(fore.trim()), efter: stil(efter.trim()), svar: [svar[k]] }; }) });
        slag = 'lucktext';
      } else {
      const m = ratt.match(/^(.+?)(, i valfri ordning)?\./), svar = m ? m[1].split(' och ').map(x => x.trim()) : [];
      const delar = (luckrad || '').split(/\[lucka \d+\]/);
      kolla(ordbank && luckrad, `uppgift ${u.nr}: ordbanken eller meningen med luckor saknas`);
      kolla(svar.length === delar.length - 1, `uppgift ${u.nr}: ${delar.length - 1} luckor men ${svar.length} svar`);
      svar.forEach(x => kolla(ordbank && ordbank.includes(x), `uppgift ${u.nr}: facit ”${x}” står inte i ordbanken`));
      const valfri = !!(m && m[2]);
      block.push({ typ: 'uppgift', id, slag: 'lucktext', ordbank: ordbank || [], rader: svar.map((x, k) => Object.assign(
        { fore: stil(delar[k].trim()), efter: k === svar.length - 1 ? stil(delar[k + 1].trim()) : '', svar: valfri ? svar.slice() : [x] },
        valfri ? { olika: 'a' } : {})) });
      slag = 'lucktext';
      }
    } else if (/^flerval/.test(typ) && listor.length > 1) {
      // flerval i rutor (NP vt17:3, arbetsordern Plugg-HU): fyra rutor med en påbörjad mening och två alternativ var. Bokskalets
      // flerval med en rad per ruta (raden har egna alternativ); radens text är rutans fetstilta mening "**Ruta 1. …**", som
      // står där i stället för som text. Facit "- Facit: 1A, 2D, 3E, 4H" (rutans nummer och bokstaven).
      const rutor = block.filter(b => b.typ === 'text' && /^\*Ruta \d+\. .+\*$/.test(b.text));
      const fm = ((bed[''] || {}).facit || '').match(/^(\d[A-Z](?:, \d[A-Z])+)/), fac = fm ? fm[1].split(', ') : [];
      kolla(rutor.length === listor.length && fac.length === listor.length, `uppgift ${u.nr}: ${listor.length} listor, ${rutor.length} rutor och ${fac.length} i facit`);
      const rad = listor.map((l, k) => { const m = rutor[k] ? rutor[k].text.match(/^\*(Ruta \d+\.) (.+)\*$/) : null;
        return { etikett: m ? m[1] : '', text: m ? m[2] : '', alternativ: l.texter.map((x, j) => stil(`${l.bokstaver[j]}. ${x}`)), svar: fac[k] ? l.bokstaver.indexOf(fac[k][1]) : -1 }; });
      const i0 = block.indexOf(rutor[0]);
      rutor.forEach(r => block.splice(block.indexOf(r), 1));
      block.splice(i0 >= 0 ? i0 : block.length, 0, { typ: 'uppgift', id, slag: 'flerval', rader: rad });
      slag = 'flerval';
    } else if (/^flerval/.test(typ)) {
      // frågan: deluppgift a) om den finns (Ö2-13), annars det sista stycket före alternativen, annars deluppgiften (NP vt17:1b,
      // där deluppgiften b) står för sig och är själva frågan)
      // (en ensam deluppgift som står efter stycket är frågan: vt17:1b, där stycket före är ett påstående)
      const enDel = deluppg.length === 1 ? block.find(b => b.del) : null, efter = enDel && fraga && block.indexOf(enDel) > block.indexOf(fraga);
      const del = deluppg.length ? block.find(b => b.del === 'a') || (efter ? enDel : null) || fraga || block.find(b => b.del) : fraga;
      kolla(del, `uppgift ${u.nr}: hittar inte flervalets fråga`);
      const alt = bokstaver.length ? bokstaver.map((x, k) => `${String.fromCharCode(65 + k)}. ${x}`)
        : (() => { const m = [del, ...block].filter(Boolean).map(b => (b.text || '').match(/([A-E])\*{0,2}\s?[–-]\s?\*{0,2}([A-E])/)).find(Boolean); return m ? Array.from({ length: bokstav(m[2]) - bokstav(m[1]) + 1 }, (_, k) => String.fromCharCode(65 + bokstav(m[1]) + k)) : []; })();
      const b0 = bed[''] || bed.a || {}, f = ((b0.nivaer || {}).E || '').match(/(?:^|: )([A-E])\.$/);
      kolla(alt.length >= 2, `uppgift ${u.nr}: flervalet har färre än två alternativ`);
      kolla(f, `uppgift ${u.nr}: hittar inte flervalets facit i E-raden`);
      const rad = { text: del ? del.text : '', alternativ: alt.map(stil), svar: f ? bokstav(f[1]) : -1 };
      // frågan står i flervalets rad, inte två gånger: blocket med frågan tas bort och flervalet står där det stod
      const i = del ? block.indexOf(del) : block.length;
      block.splice(i, del ? 1 : 0, { typ: 'uppgift', id: deluppg.length ? `${id}-a` : id, slag: 'flerval', rader: [rad] });
      if (deluppg.length > 1) {
        const ib2 = block.findIndex(b => b.del === 'b');
        const b = block[ib2];
        const rb = bed.b || Object.assign({}, b0, { nivaer: Object.fromEntries(Object.entries(b0.nivaer).filter(([k]) => k !== 'E')) });
        block.splice(ib2 + 1, 0, ...oppen(`${id}-b`, u.nr, fullPrompt(), ribba(rb), typ));
        slag = 'flerval+oppen';
      } else slag = 'flerval';
    } else if (/^para ihop/.test(typ) && !oppenPar && /^[A-Z]\d\b/.test(((bed[''] || {}).facit || '').trim())) {
      // facit med bokstaven först ("A1, B2, C2, D1", NP vt15:4a och vt18:1): raderna är listan A–D och alternativen siffrorna
      // 1–n (listan 1. … eller "siffra 1–3" i texten, när siffrorna bara står i bilden). Används en siffra två gånger blir det
      // kolumn-kryss med siffrornas texter som kolumner (som Ö2-5), annars en matchning. Bara den första kombinationen i facit.
      const l = listor[0] || { bokstaver: [], texter: [] }, fm = bed[''].facit.match(/([A-Z]\d(?:, [A-Z]\d)+)/);
      const p = fm ? fm[1].split(', ').map(x => [l.bokstaver.indexOf(x[0]), +x[1] - 1]) : [];
      let alt = numrerad.map(stil);
      if (!alt.length) { const r = elev.match(/(\d)\s?[–-]\s?(\d)/); if (r) alt = Array.from({ length: +r[2] - +r[1] + 1 }, (_, k) => String(+r[1] + k)); }
      kolla(p.length && p.length === l.texter.length && p.every(x => x[0] >= 0 && x[1] < alt.length), `uppgift ${u.nr}: facit ”${bed[''].facit}” passar inte listorna`);
      const flera = new Set(p.map(x => x[1])).size < p.length;
      const rader = l.texter.map((x, j) => ({ etikett: `${l.bokstaver[j]}.`, text: stil(x), svar: (p.find(q => q[0] === j) || [0, -1])[1] }));
      block.push(flera ? { typ: 'uppgift', id, slag: 'kryss', kolumner: alt, rader } : { typ: 'uppgift', id, slag: 'matchning', alternativ: alt, rader });
      slag = flera ? 'kryss' : 'matchning';
    } else if (/^para ihop/.test(typ) && !oppenPar) {
      const b0 = bed[''];
      const parAv = (fs, l) => { const m = (fs || '').match(/((?:\d[A-Z](?:, )?)+)/); return m ? m[1].split(', ').map(x => [+x[0] - 1, l.bokstaver.indexOf(x[1])]) : []; };
      const par = parAv(b0.facit, listor[0] || { bokstaver: [] });
      // provets exempel ("En korrekt kombination är: 1:B:X", NP vt16:3): exempelraden står ifylld och räknas inte
      const ex = elev.match(/(\d):([A-Z])(?::([A-Z]))?\b/);
      const extra = listor.slice(1).map((l, k) => { const p = parAv(b0.facitAlla[k + 1], l);
        kolla(p.length === numrerad.length, `uppgift ${u.nr}: facit för lista ${k + 2} har ${p.length} par`);
        return { typ: 'uppgift', id: `${id}-${k + 2}`, slag: 'matchning', alternativ: numrerad.map(stil),
          rader: l.texter.map((x, j) => Object.assign({ etikett: `${l.bokstaver[j]}.`, text: stil(x), svar: (p.find(q => q[1] === j) || [-1])[0] },
            ex && ex[3] === l.bokstaver[j] ? { exempel: true } : {})) }; });
      kolla(par.length === numrerad.length && numrerad.length, `uppgift ${u.nr}: facit har ${par.length} par men listan ${numrerad.length} rader`);
      const dubbel = new Set(par.map(p => p[1])).size < par.length;
      const parBlock = dubbel
        // ett alternativ två gånger: kolumn-kryss, raderna 1–4 och kolumnerna A–C
        ? { typ: 'uppgift', id: sarskilt ? `${id}-a` : id, slag: 'kryss', kolumner: bokstaver.map(stil),
            rader: numrerad.map((x, k) => ({ etikett: `${k + 1}.`, text: stil(x), svar: (par.find(p => p[0] === k) || [])[1] })) }
        : { typ: 'uppgift', id: sarskilt ? `${id}-a` : id, slag: 'matchning', alternativ: numrerad.map(stil),
            rader: bokstaver.map((x, k) => Object.assign({ etikett: `${listor[0].bokstaver[k]}.`, text: stil(x), svar: (par.find(p => p[1] === k) || [-1])[0] },
              ex && ex[2] === listor[0].bokstaver[k] ? { exempel: true } : {})) };
      if (!dubbel) kolla(parBlock.rader.length === numrerad.length, `uppgift ${u.nr}: listan A–${String.fromCharCode(64 + bokstaver.length)} och listan 1–${numrerad.length} är inte lika långa`);
      // paret står där a) står, eller sist i texten
      const ia = block.findIndex(b => b.del === 'a');
      block.splice(ia >= 0 ? ia + 1 : block.length, 0, parBlock, ...extra);
      slag = dubbel ? 'kryss' : 'matchning';
      if (sarskilt && sarskilt.b) {
        const g = sarskilt.b.facit(b0.facit);
        kolla(g, `uppgift ${u.nr}: hittar inte facit b`);
        const ib2 = block.findIndex(b => b.del === 'b');
        block.splice(ib2 + 1, 0, { typ: 'uppgift', id: `${id}-b`, slag: 'kryss', kolumner: sarskilt.b.kolumner,
          rader: numrerad.map((x, k) => ({ etikett: `${k + 1}.`, text: stil(x), svar: g ? g.findIndex(l => l.includes(k + 1)) : -1 })) });
        slag += '+kryss';
      }
    } else if (sortera && sortera.grupper) {
      const ip = block.findIndex(b => b.typ === 'punkter'), poster = ip >= 0 ? block[ip].punkter : [];
      const e = (((bed[''] || {}).nivaer || {}).E) || '';
      const grupp = sortera.grupper.map(g => { const m = e.match(new RegExp(g + ': ([^.]+)\\.')); return m ? m[1].split(/, | och /).map(x => x.trim()) : []; });
      const svar = poster.map(p => grupp.findIndex(l => l.includes(ren(p))));
      kolla(ip >= 0 && svar.every(x => x >= 0) && [].concat(...grupp).length === poster.length, `uppgift ${u.nr}: sorteringens facit passar inte listan`);
      if (ip >= 0) block.splice(ip, 1, { typ: 'uppgift', id, slag: 'flerval', rader: poster.map((p, k) => ({ text: p, alternativ: sortera.alternativ, svar: svar[k] })) });
      slag = 'flerval';
    } else if (kryss) {
      const l = listor[0] || { bokstaver: [], texter: [] }, f = (bed[''] || {}).facit || '';
      const svar = l.bokstaver.map(b => { const m = f.match(new RegExp(`(?:^|, )${b} ([a-zåäö]+)`)); return m ? kryss.kolumner.findIndex(k => k.toLowerCase() === m[1]) : -1; });
      kolla(l.texter.length && svar.every(x => x >= 0), `uppgift ${u.nr}: facit ”${f}” passar inte listan och kolumnerna ${kryss.kolumner.join(', ')}`);
      const kb = { typ: 'uppgift', id: kryss.oppen ? `${id}-a` : id, slag: 'kryss', kolumner: kryss.kolumner,
        rader: l.texter.map((x, k) => ({ etikett: `${l.bokstaver[k]}.`, text: stil(x), svar: svar[k] })) };
      block.splice(listPlats.length ? listPlats[0].vid : block.length, 0, kb);
      if (kryss.oppen) block.push(...oppen(id, u.nr, fullPrompt(), ribba(bed['']), typ));
      slag = kryss.oppen ? 'kryss+oppen' : 'kryss';
    } else if (urval) {
      const l = listor[0] || { bokstaver: [], texter: [] }, fm = ((bed[''] || {}).facit || '').match(/^([A-Z](?:, [A-Z])*)\.?$/);
      const svar = fm ? fm[1].split(', ').map(b => l.bokstaver.indexOf(b)) : [];
      kolla(l.texter.length && svar.length >= 2 && svar.every(x => x >= 0), `uppgift ${u.nr}: facit ”${(bed[''] || {}).facit}” passar inte listan`);
      const ub = { typ: 'uppgift', id: urval.oppen ? `${id}-a` : id, slag: 'urval',
        alternativ: l.texter.map((x, k) => stil(`${l.bokstaver[k]}. ${x}`)), svar: svar.sort((a, b) => a - b) };
      block.splice(listPlats.length ? listPlats[0].vid : block.length, 0, ub);
      if (urval.oppen) block.push(...oppen(id, u.nr, fullPrompt(), ribba(bed['']), typ));
      slag = urval.oppen ? 'urval+oppen' : 'urval';
    } else {
      // öppen: hela uppgiften, med ribban ur bedömningen (delad bedömning: a) och b) var för sig)
      const delarna = Object.keys(bed);
      const kriterium = (sortera || ordna) && bed.b ? ribba(bed.b)   // (VA 13, ÖH2-9: a) rättas i flervalet eller krysset, skrivrutan är b)
        : delarna.length > 1 ? delarna.map(d => `${d}) ${ribba(bed[d])}`).join('\n') : ribba(bed[delarna[0]]);
      // (para ihop som öppen uppgift: listan står som text före skrivrutan, en rad per bokstav)
      if (oppenPar) listor.forEach(l => l.texter.forEach((x, k) => block.push({ typ: 'text', text: `${l.bokstaver[k]}. ${stil(x)}` })));
      // annars står listorna (elevens planering 1–5, metoderna A–D i Materia 2:s NP 7, 10 och 12) som text där de stod i
      // provet, en rad var som vt18:1 – utan dem saknas provets text i boken
      else if (sortera) {
        // (VA 13a: påståendena 1–5 blir flervalets rader direkt efter deluppgift a), och skrivrutan gäller b)
        const fa = ((bed.a || {}).nivaer || {}).E || '', rm = fa.match(/Rätt: (.+)$/);
        const svar = numrerad.map((_, k) => { const m = rm && rm[1].match(new RegExp(`(?:^|, )${k + 1} ([a-zåäö]+)`)); return m ? sortera.ord.indexOf(m[1]) : -1; });
        kolla(svar.every(x => x >= 0), `uppgift ${u.nr}: hittar inte facit för påståendena i a-raden`);
        const ia = block.findIndex(b => b.del === 'a');
        block.splice(ia + 1, 0, { typ: 'uppgift', id: `${id}-a`, slag: 'flerval',
          rader: numrerad.map((x, k) => ({ etikett: `${k + 1}.`, text: stil(x), alternativ: sortera.alternativ, svar: svar[k] })) });
      } else if (ordna) {
        const ip = block.findIndex(b => b.typ === 'punkter'), steg = ip >= 0 ? block[ip].punkter : [], n = steg.length;
        const fa = ((bed.a || {}).nivaer || {}).E || '', rm = fa.match(/Rätt ordning: (.+?)\.?$/);
        kolla(rm && rm[1].split(' → ').length === n && ordna.ordning.length === n && new Set(ordna.ordning).size === n,
          `uppgift ${u.nr}: ordningen passar inte listan och a-radens "Rätt ordning"`);
        if (ip >= 0) block.splice(ip, 1);
        const ia = block.findIndex(b => b.del === 'a');
        block.splice(ia + 1, 0, { typ: 'uppgift', id: `${id}-a`, slag: 'kryss', kolumner: Array.from({ length: n }, (_, k) => String(k + 1)),
          rader: steg.map((x, k) => ({ text: x, svar: ordna.ordning.indexOf(k + 1) })) });
      } else for (const l of listPlats.slice().reverse()) block.splice(l.vid, 0, ...l.rader.map(x => ({ typ: 'text', text: stil(x) })));
      block.push(...oppen(id, u.nr, fullPrompt(), kriterium, typ));
      slag = 'oppen';
    }
    // Bilden står före övningsblocket (flervalets bilder A–D, kromatogrammet), som på NP: i källan står den efter frågan
    // (citat och tabeller är källtext, inte övningsblock: bilden står efter faktarutan som i provet, vt19:15)
    const forst = block.findIndex(b => b.typ === 'uppgift' && !/^(bild|citat|tabell)$/.test(b.slag));
    for (let k = block.length - 1; k > forst; k--) if (block[k].slag === 'bild') block.splice(forst, 0, ...block.splice(k, 1));
    for (const b of block) delete b.del;
    for (const b of block) if (b.typ === 'uppgift' && b.rader && !/^(citat|tabell)$/.test(b.slag)) b.rader.forEach((r, k) => kolla(Array.isArray(r.svar) ? r.svar.length > 0 : r.svar >= 0, `uppgift ${u.nr}: rad ${k + 1} saknar facit`));
    for (let k = block.length - 1; k >= 0; k--) { const b = block[k], n = [].concat(DELA_TABELL[b.id] || []).filter(x => x < (b.rader || []).length);
      if (b.slag === 'tabell' && n.length) block.splice(k, 1, ...[0, ...n].map((fran, i) => Object.assign({}, b, { id: i ? `${b.id}-${i + 1}` : b.id,
        rader: b.rader.slice(fran, n[i]) }, i ? { rubrik: undefined } : {}))); }
    block.forEach(b => { if (b.rubrik === undefined && 'rubrik' in b) delete b.rubrik; });
    raknat[slag] = (raknat[slag] || 0) + 1;
    avsnitt.push(Object.assign({ id: `uppgift-${u.nr}`, titel: u.titel }, /^(flerval|kryss)$/.test(slag) ? { till: 'vanster' } : {}, { block }));
  }

  // Sammanslagna avsnitt (SLA_IHOP): det första avsnittets id och början, de följande avsnittens block utom de som redan
  // står i avsnittet (samma innehåll, id oräknat); övningsblocken och källraderna står alltid kvar. Ett block tas bort bara
  // om det står i en del ur samma provuppgift (källraden utan deluppgiftens bokstav): olika prov behåller hela sin text.
  // Med rubriker börjar varje del med sin titel som underrubrik.
  if (bok.np) for (const [nr, titel, val = {}] of SLA_IHOP[t.mapp] || []) {
    const delar = nr.map(n => avsnitt.find(a => a.id === `uppgift-${n}`));
    kolla(delar.every(Boolean), `sammanslagningen ${nr.join('+')}: ett avsnitt saknas`);
    if (!delar.every(Boolean)) continue;
    // (en bild är densamma om filen är densamma: bildtexten nämner deluppgiften, "… uppgift 12a")
    const nyckel = b => b.slag === 'bild' ? 'bild:' + b.bild.fil : JSON.stringify(Object.assign({}, b, { id: undefined }));
    const prov = d => ((d.block.find(b => /^Källa: /.test(b.text || '')) || {}).text || d.id).replace(/(\d)[a-z](?:–[a-z])?$/, '$1');
    const rubrik = d => val.rubriker ? [{ typ: 'underrubrik', text: d.titel }] : [];
    const ihop = Object.assign({}, delar[0], { titel, block: [...rubrik(delar[0]), ...delar[0].block] }), fran = ihop.block.map(() => prov(delar[0]));
    for (const d of delar.slice(1)) {
      for (const b of rubrik(d)) { ihop.block.push(b); fran.push(prov(d)); }
      for (const b of d.block) {
        const fast = b.typ === 'uppgift' && !/^(bild|citat|tabell)$/.test(b.slag) || b.typ === 'uppgiftsmodell' || /^Källa: /.test(b.text || '');
        if (fast || !ihop.block.some((x, i) => fran[i] === prov(d) && nyckel(x) === nyckel(b))) { ihop.block.push(b); fran.push(prov(d)); }
      }
    }
    avsnitt.splice(avsnitt.indexOf(delar[0]), 1, ihop);
    delar.slice(1).forEach(d => avsnitt.splice(avsnitt.indexOf(d), 1));
  }
  // Bedömningen står aldrig i boken utanför prompten: ingen rad ur den (de första 40 tecknen) i boken utan prompterna
  const json = JSON.stringify({ avsnitt }, null, 1), utanPrompt = JSON.stringify({ avsnitt }, (k, v) => k === 'prompt' ? undefined : v);
  bedomText.join('\n').split('\n').map(r => r.replace(/^\s*- (?:[ECA]|Inget belägg|Facit(?: [a-z])?): /, '').trim()).filter(r => r.length > 30)
    .forEach(r => kolla(!utanPrompt.includes(r.slice(0, 40)), `bedömningen står i boken: ”${r.slice(0, 40)}…”`));
  return { uppgifter: uppgifter.length, avsnitt, json, raknat, saknadeBilder };
}

// Öva (verktyg/bygg-ova-uppgifter.js, 2026-12-29) bygger sina uppgifter med samma funktion: skrivmodellen, AI-mallen,
// flervalet, para ihop och bilderna blir desamma som i Plugg. Körs filen själv skrivs Plugg-böckerna, som förut.
module.exports = { bygg, fel };
if (require.main === module) {
const iNp = ARG.indexOf('--np'), NPMAPP = iNp >= 0 ? ARG[iNp + 1] : null;
const bocker = t => [{ kalla: path.join(LEV, t.ova), namn: 'doc/leveranser/plugg/' + t.ova, ut: 'ovningar.js' }]
  .concat(NPMAPP ? [{ kalla: path.join(NPMAPP, t.np || `NP-Materia-${t.nummer}.md`), namn: `${t.np || `NP-Materia-${t.nummer}.md`} (avskrift ur NP Kemi, ligger inte i repot)`, ut: 'nationella-prov.js', np: true }] : []);
const utfall = [];
for (const t of TEMAN) for (const bok of bocker(t)) {
  const r = bygg(t, bok), ut = path.join(mappAv(t), 'innehall', bok.ut), rel = path.relative(ROT, ut).replace(/\\/g, '/');
  const text = `/* GENERERAD av verktyg/plugg-uppgifter.js ur ${bok.namn} – skriv inte i den här filen för hand.
 * Uppgifter-boken till temat: övningarna ({typ: 'uppgift'}) beskrivs i js/bok-plugg/README.md (Övningar). Facit står
 * här (rättningen sker i webbläsaren; det är övningar, inte prov) men ritas aldrig. Bedömningen står bara i prompterna. */
Bok.niva('repetitionsbok', ${r.json});
`;
  if (KOLL) {
    const nu = fs.existsSync(ut) ? fs.readFileSync(ut, 'utf8').replace(/\r\n/g, '\n') : null;
    kolla(nu === text, `${rel} stämmer inte med källan (kör node verktyg/plugg-uppgifter.js)`);
  } else if (!fel.length) fs.writeFileSync(ut, text);
  utfall.push(`${t.mapp}: ${r.uppgifter} uppgifter (${Object.entries(r.raknat).map(([k, v]) => `${k} ${v}`).join(', ')})` +
    (r.saknadeBilder.length ? `; bilderna saknas än: ${r.saknadeBilder.join(', ')}` : '') + ` → ${rel}`);
}
console.log(utfall.join('\n'));
if (fel.length) { console.error('RÖTT\n  ' + fel.join('\n  ')); process.exitCode = 1; }
else console.log(KOLL ? 'GRÖNT övningsböckerna stämmer med källorna' : PROV ? 'Skrivet (PROV utan skrivmodell – committas inte).' : 'Skrivet.');
}
