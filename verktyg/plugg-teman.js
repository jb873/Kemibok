// plugg-teman.js – Plugg inför slutprovs teman (arbetsordern Plugg-Materia 2026-12-23): var temasidan ligger och vilka
// leveranser i doc/leveranser/plugg/ som är dess texter. Delas av verktyg/plugg-lasbok.js, plugg-temasidor.js och
// plugg-uppgifter.js. Ett nytt tema: en post till här, en mapp i kapitel/plugg/<kapitlets mapp>/ och ett kort på kapitlets
// sida (kapitel/plugg/<kapitlets mapp>/index.html). Kapitlets mapp heter som bokens (kapitel/materia/ → kapitel/plugg/materia/,
// Joachim 2026-12-26: Plugg ser ut som boken, med en kapitelsida per kapitel och temasidorna under den).
'use strict';
const path = require('path');
const ROT = path.join(__dirname, '..');
const LEV = path.join(ROT, 'doc', 'leveranser', 'plugg');

const TEMAN = [
  // Vetenskapligt arbete (arbetsordern Plugg-VA 2026-12-26): ett tema, först och utan temanummer, som kapitlet i boken
  // (nummer 0: temasidans källa har "## Tema · …" utan nummer)
  { mapp: 'va-1', kmapp: 'vetenskapligt-arbete', kapitel: 'Vetenskapligt arbete', nummer: 0, titel: 'Undersöka, granska och argumentera',
    temasida: 'Tema', lasa: 'Plugg-VA-Undersoka-granska-och-argumentera-v1.md',
    ova: 'Ovningsbok-VA-Undersoka-granska-och-argumentera-v1.md', temasidor: 'Plugg-VA-temasida-v1.md', np: 'NP-VA.md' },
  { mapp: 'materia-1', kmapp: 'materia', kapitel: 'Materia', nummer: 1, titel: 'Materia och dess byggstenar', temasida: 'Tema 1',
    // Läsa: två böcker, sammanfattningarna 1A och 1B ur pluggböckerna i Plugg till prov (verktyg/bygg-pluggbok.js), så att
    // varje text bara finns i en fil (Joachim 2026-12-30). Ersätter sammanfattning v3. Kortets ingress är bokens namn.
    lasaFran: [
      { id: 'plugg-materia-1a', boktitel: 'Materia, atomen och grundämnen', fil: '../../../materia/plugg-till-prov/materia-atomen-och-grundamnen/innehall/lasa.js' },
      { id: 'plugg-materia-1b', boktitel: 'Periodiska systemet, joner och bindningar', fil: '../../../materia/plugg-till-prov/periodiska-systemet-joner-och-bindningar/innehall/lasa.js' }
    ],
    ova: 'Ovningsbok-Materia-1-Materia-och-dess-byggstenar-v3.md' },
  { mapp: 'materia-2', kmapp: 'materia', kapitel: 'Materia', nummer: 2, titel: 'Ämnens egenskaper, blandningar och separation', temasida: 'Tema 2',
    lasa: 'Plugg-Materia-2-Amnens-egenskaper-blandningar-och-separation-v4.md',
    ova: 'Ovningsbok-Materia-2-Amnens-egenskaper-blandningar-och-separation-v1.md' },
  // Organisk kemi (arbetsordern Plugg-Organisk 2026-12-25): teman 3 och 4, byggda som Materias
  { mapp: 'organisk-1', kmapp: 'organisk-kemi', kapitel: 'Organisk kemi', nummer: 3, titel: 'Kolväten och bränslen', temasida: 'Tema 3',
    lasa: 'Plugg-Organisk-1-Kolvaten-och-branslen-v1.md',
    ova: 'Ovningsbok-Organisk-1-Kolvaten-och-branslen-v1.md', temasidor: 'Plugg-Organisk-temasidor-v1.md', np: 'NP-Organisk-1.md' },
  { mapp: 'organisk-2', kmapp: 'organisk-kemi', kapitel: 'Organisk kemi', nummer: 4, titel: 'Alkoholer, syror, estrar och livets molekyler', temasida: 'Tema 4',
    lasa: 'Plugg-Organisk-2-Alkoholer-syror-estrar-och-livets-molekyler-v1.md',
    ova: 'Ovningsbok-Organisk-2-Alkoholer-syror-estrar-och-livets-molekyler-v1.md', temasidor: 'Plugg-Organisk-temasidor-v1.md', np: 'NP-Organisk-2.md' },
  // Hållbar utveckling och kretslopp (arbetsordern Plugg-HU 2026-12-28): två teman, numrerade I och II i källan som på
  // kapitelsidan (nummer används bara i kommentarer; temasidan hittas på temasidor + temasida)
  { mapp: 'hu-1', kmapp: 'hallbar-utveckling', kapitel: 'Hållbar utveckling och kretslopp', nummer: 'I', titel: 'Hållbar utveckling och de sex principerna',
    temasida: 'Tema I', lasa: 'Plugg-HU-1-Hallbar-utveckling-och-de-sex-principerna-v1.md',
    ova: 'Ovningsbok-HU-1-Hallbar-utveckling-och-de-sex-principerna-v1.md', temasidor: 'Plugg-HU-temasidor-v1.md', np: 'NP-HU-1.md' },
  { mapp: 'hu-2', kmapp: 'hallbar-utveckling', kapitel: 'Hållbar utveckling och kretslopp', nummer: 'II', titel: 'Kretslopp och miljöproblem',
    temasida: 'Tema II', lasa: 'Plugg-HU-2-Kretslopp-och-miljoproblem-v1.md',
    ova: 'Ovningsbok-HU-2-Kretslopp-och-miljoproblem-v1.md', temasidor: 'Plugg-HU-temasidor-v1.md', np: 'NP-HU-2.md' },
];
const TEMASIDOR = 'Plugg-Materia-temasidor-v1.md';   // temasidornas källa, om temat inte har en egen (temasidor)

const mappAv = t => path.join(ROT, 'kapitel', 'plugg', t.kmapp, t.mapp);
const q = s => "'" + s.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
const slugg = s => s.toLowerCase().replace(/[åä]/g, 'a').replace(/ö/g, 'o').replace(/é/g, 'e')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

module.exports = { ROT, LEV, TEMAN, TEMASIDOR, mappAv, q, slugg };
