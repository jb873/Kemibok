// plugg-teman.js – Plugg inför slutprovs teman (arbetsordern Plugg-Materia 2026-12-23): var temasidan ligger och vilka
// leveranser i doc/leveranser/plugg/ som är dess texter. Delas av verktyg/plugg-lasbok.js, plugg-temasidor.js och
// plugg-uppgifter.js. Ett nytt tema: en post till här, en mapp i kapitel/plugg/ och ett kort på kapitel/plugg/index.html.
'use strict';
const path = require('path');
const ROT = path.join(__dirname, '..');
const LEV = path.join(ROT, 'doc', 'leveranser', 'plugg');

const TEMAN = [
  { mapp: 'materia-1', kapitel: 'Materia', nummer: 1, titel: 'Materia och dess byggstenar', temasida: 'Tema 1',
    lasa: 'Plugg-Materia-1-Materia-och-dess-byggstenar-v2.md',
    ova: 'Ovningsbok-Materia-1-Materia-och-dess-byggstenar-v2.md' },
  { mapp: 'materia-2', kapitel: 'Materia', nummer: 2, titel: 'Ämnens egenskaper, blandningar och separation', temasida: 'Tema 2',
    lasa: 'Plugg-Materia-2-Amnens-egenskaper-blandningar-och-separation-v2.md',
    ova: 'Ovningsbok-Materia-2-Amnens-egenskaper-blandningar-och-separation-v1.md' },
];
const TEMASIDOR = 'Plugg-Materia-temasidor-v1.md';

const mappAv = t => path.join(ROT, 'kapitel', 'plugg', t.mapp);
const q = s => "'" + s.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
const slugg = s => s.toLowerCase().replace(/[åä]/g, 'a').replace(/ö/g, 'o').replace(/é/g, 'e')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

module.exports = { ROT, LEV, TEMAN, TEMASIDOR, mappAv, q, slugg };
