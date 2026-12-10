/* Bokskalets omvandlare: en källfil i strömformatet (bokskal/FORMAT.md) → en innehållsfil per nivå, Bok.niva(...).
 * Delad av alla böcker (Joachim 2026-12-07): lyft ordagrant ur Fysikbokens verktyg/kap3-omvandlare.js, som nu är en
 * konsument. Ingen bok har en egen variant av formatet; det en bok har för sig själv (vilka texter, var de skrivs, egna
 * rutor efter Fördjupningen) står i bokens konsument, inte här. Körs i node, inte i webbläsaren.
 *
 *   const O = require('…/bokskal/omvandlare.js');
 *   const fel = [];
 *   const delar = O.delar(källtext);                                   // { standard: [rader], enkel: [...], fordjupning: [...] }
 *   const bocker = O.lasAlla(delar, { fel, repeterar, vidare });       // { standard: [avsnitt], … } med bokens norm (nedan)
 *   O.grundform(bocker, tabell);                                       // valfritt: begrepp med stor bokstav
 *   O.figurer(bocker, [{ borjar: '[BILD A1:', figurer: [...] | (niva => [...]) }]);
 *   const text = O.skriv(bocker.standard, { huvud: ['/* … *' + '/'], blockRad: { vidare: b => '…' } });
 *
 * Bokens norm, i alla böcker (Joachim 2026-12-07): rutan "Så bläddrar du" sist i Inledningen, länkblocket (Öva,
 * Självskattning) sist i det sista numrerade avsnittet och länkblocket (Öva, Självskattning, Elevboken) sist i
 * Sammanfattningen. Musikvideon läggs till av motorn (lankTill i bok.js).
 *
 * En nivå får saknas i källan (Joachim 2026-12-07): den blir en tom fil, Bok.niva('<nivå>', { avsnitt: [] }), och
 * boken visar den som "kommer". */
'use strict';

const NIVAER = [['STANDARD', 'standard', '📘'], ['ENKEL', 'enkel', '📗'], ['FÖRDJUPNING', 'fordjupning', '📕']];
const RUTA = { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: ['Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
  'Klicka i innehållet för att gå till en sida.', 'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'] };

// de tre delarna (FIGURER-delen sist hör inte till någon bok)
function delar(kalltext) {
  const r = kalltext.replace(/\r/g, '').split('\n');
  const ut = {};
  let cur = null;
  for (const l of r) {
    const m = /^# (📘|📗|📕) (STANDARD|ENKEL|FÖRDJUPNING)/.exec(l);
    if (m) { cur = NIVAER.find(n => n[0] === m[2])[1]; ut[cur] = []; continue; }
    if (/^# FIGURER/.test(l)) { cur = null; continue; }
    if (cur) ut[cur].push(l);
  }
  return ut;
}

// En nivå. val: fel (lista att fylla), repeterar ("Det här repeterar du:" godtas), vidare(niva) → block | false | null
// (rutan efter Fördjupningens Sammanfattning: false = ingen ruta med avsikt, null = fel som konsumenten beskriver).
function las(rad, niva, val = {}) {
  const fel = val.fel || [];
  const avs = [];
  let a = null, stycke = [];
  const slut = () => { if (!stycke.length) return; a.block.push(stycke.length === 1 ? { typ: 'text', text: stycke[0] } : { typ: 'rader', rader: stycke }); stycke = []; };
  for (let i = 0; i < rad.length; i++) {
    const l = rad[i]; let m;
    if (!l.trim() || /^={3,}/.test(l) || /^# /.test(l)) { slut(); continue; }
    if ((m = /^## (.+?) \((numrerad|onumrerad)(?:, id: ([a-z0-9-]+))?\)$/.exec(l))) {
      slut();
      a = { id: m[3] || (m[1] === 'Inledning' ? 'inledning' : m[1] === 'Sammanfattning' ? 'sammanfattning' : null), titel: m[1], numrerad: m[2] === 'numrerad', block: [] };
      if (!a.id) fel.push(`${niva}: avsnittet ”${m[1]}” saknar id`);
      avs.push(a); continue;
    }
    if (!a) { fel.push(`${niva}: före första avsnittet: ${l}`); continue; }
    if (l.startsWith('### ')) { slut(); a.block.push({ typ: 'rubrik', text: l.slice(4) }); continue; }
    if (l === 'Det här lär du dig:') { slut(); a.block.push({ typ: 'underrubrik', text: 'Det här lär du dig' }); continue; }
    if (l === 'Det här repeterar du:' && val.repeterar) { slut(); a.block.push({ typ: 'underrubrik', text: 'Det här repeterar du' }); continue; }
    if ((m = /^\[FORMEL: (.+?) – (.+)\]$/.exec(l))) { slut(); a.block.push({ typ: 'formel', uttryck: m[1], forklaring: m[2] }); continue; }
    // en formel utan förklaring: bara uttrycket
    if ((m = /^\[FORMEL: ([^–]+)\]$/.exec(l))) { slut(); a.block.push({ typ: 'formel', uttryck: m[1] }); continue; }
    if (/^\[BILD/.test(l)) { slut(); a.block.push({ kommentar: l }); continue; }
    // [EXEMPEL: rubrik] … [/EXEMPEL]: stycken (tomma rader emellan), var och en med sina rader
    if ((m = /^\[EXEMPEL: (.+)\]$/.exec(l)) && rad.slice(i + 1).findIndex(x => x === '[/EXEMPEL]') >= 0 &&
        rad.slice(i + 1).findIndex(x => x === '[/EXEMPEL]') < (rad.slice(i + 1).findIndex(x => /^##? |^\[EXEMPEL/.test(x)) + 1 || Infinity)) {
      slut(); const st = [[]];
      while (rad[++i] !== '[/EXEMPEL]') { if (rad[i].trim()) st[st.length - 1].push(rad[i]); else if (st[st.length - 1].length) st.push([]); }
      if (!st[st.length - 1].length) st.pop();
      if (!st.length) fel.push(`${niva}: exemplet ”${m[1]}” har inga rader`);
      if (!/^Svar:/.test(st[st.length - 1][st[st.length - 1].length - 1] || '')) fel.push(`${niva}: exemplet ”${m[1]}” slutar inte med Svar:`);
      a.block.push({ typ: 'exempel', rubrik: m[1], stycken: st }); continue; }
    // [EXEMPEL: rubrik] + raderna under, [RUTA: rubrik] + punkterna under
    if ((m = /^\[EXEMPEL: (.+)\]$/.exec(l))) { slut(); const rr = [];
      while (i + 1 < rad.length && rad[i + 1].trim()) rr.push(rad[++i]);
      if (!rr.length) fel.push(`${niva}: exemplet ”${m[1]}” har inga rader`);
      a.block.push({ typ: 'exempel', rubrik: 'Exempel: ' + m[1], rader: rr }); continue; }
    if ((m = /^\[RUTA: (.+)\]$/.exec(l))) { slut(); const ps = [];
      while (i + 1 < rad.length && rad[i + 1].startsWith('- ')) ps.push(rad[++i].slice(2));
      if (!ps.length) fel.push(`${niva}: rutan ”${m[1]}” har inga punkter`);
      a.block.push({ typ: 'ruta', rubrik: m[1], punkter: ps }); continue; }
    if (/^\[/.test(l) || /^#/.test(l)) fel.push(`${niva}: okänd märkning: ${l}`);
    if (l.startsWith('- ')) { slut(); const ps = [l.slice(2)]; while (i + 1 < rad.length && rad[i + 1].startsWith('- ')) ps.push(rad[++i].slice(2));
      a.block.push({ typ: 'punkter', punkter: ps }); continue; }
    if (/^\d+\. /.test(l)) { slut(); const ps = [l]; while (i + 1 < rad.length && /^\d+\. /.test(rad[i + 1])) ps.push(rad[++i]);
      ps.forEach((p, k) => { if (!p.startsWith((k + 1) + '. ')) fel.push(`${niva}: den numrerade listan hoppar: ${p}`); });
      a.block.push({ typ: 'numrerad', punkter: ps.map(p => p.replace(/^\d+\. /, '')) }); continue; }
    stycke.push(l);
  }
  slut();
  // bokens norm (alla böcker)
  const inl = avs.find(x => x.id === 'inledning'), sam = avs.find(x => x.id === 'sammanfattning'), numr = avs.filter(x => x.numrerad);
  if (!inl || !sam || !numr.length) fel.push(`${niva}: Inledning, numrerade avsnitt och Sammanfattning behövs`);
  else {
    inl.block.push(Object.assign({}, RUTA));
    numr[numr.length - 1].block.push({ typ: 'lank', till: ['ova', 'sjalvskattning'] });
    sam.block.push({ typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] });
    // bokens egen ruta efter Fördjupningens Sammanfattning (Fysik: "Vill du gå vidare?")
    if (niva === 'fordjupning' && val.vidare) { const vb = val.vidare(niva);
      if (vb === null) fel.push(val.vidareFel || `${niva}: rutan efter Sammanfattningen saknas`); else if (vb) sam.block.push(vb); }
  }
  return avs;
}

// En nivå som saknas i källan (ingen rubrik, eller rubriken utan text) blir en tom bok: inga avsnitt, inga fel. Den
// skrivs som en tom fil och boken visar nivån som "kommer" (Joachim 2026-12-07, kemitillägget §3: Fördjupningen kan
// saknas). En källa utan någon nivå alls är fel.
const saknas = r => !r || r.every(l => !l.trim() || /^={3,}/.test(l));
function lasAlla(d, val = {}) {
  if (NIVAER.every(([, n]) => saknas(d[n]))) (val.fel || []).push('källan har ingen nivå (# 📘 STANDARD, # 📗 ENKEL, # 📕 FÖRDJUPNING)');
  return Object.fromEntries(NIVAER.map(([, n]) => [n, saknas(d[n]) ? [] : las(d[n], n, val)]));
}

// Ändrar textfälten i alla block (text, rader, punkter … – konsumentens egna regler, t.ex. index eller grundform)
function iText(bocker, falt, fn) {
  const f = s => typeof s === 'string' ? fn(s) : Array.isArray(s) ? s.map(f) : s;
  for (const avs of Object.values(bocker)) for (const a of avs) for (const b of a.block) for (const k of falt) if (b[k]) b[k] = f(b[k]);
}
// begrepp med stor bokstav utan grundform: grundformen med liten bokstav (eller ur tabellen)
const grundform = (bocker, G) => iText(bocker, ['text', 'rader', 'punkter', 'stycken'], s =>
  s.replace(/\*([^*]+)\*/g, (m, o) => /^[A-ZÅÄÖ]/.test(o) && !o.includes('|') ? `*${o}|${G[o] || o[0].toLowerCase() + o.slice(1)}*` : m));

// figurerna efter sina bildmarkeringar: [{ borjar: '[BILD A1:', figurer: [block, …] }]. figurer kan vara en funktion av
// nivån (niva => [block, …]) när figuren skiljer mellan nivåerna, t.ex. bildtexten på Standard och Enkel.
function figurer(bocker, tabell) {
  for (const [n, avs] of Object.entries(bocker)) for (const F of tabell) {
    const fig = typeof F.figurer === 'function' ? F.figurer(n) : F.figurer;
    for (const a of avs) a.block = a.block.flatMap(b => b.kommentar && b.kommentar.startsWith(F.borjar) ? [b, ...fig] : [b]);
  }
}

const q = s => "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
const js = v => Array.isArray(v) ? '[' + v.map(js).join(', ') + ']'
  : v && typeof v === 'object' ? '{ ' + Object.entries(v).map(([k, x]) => `${k}: ${js(x)}`).join(', ') + ' }'
  : typeof v === 'string' ? q(v) : String(v);
function blockText(b, blockRad = {}) {
  if (b.kommentar) return `        // ${b.kommentar}`;
  if (blockRad[b.typ]) return blockRad[b.typ](b);
  if (['punkter', 'numrerad'].includes(b.typ)) return `        { typ: '${b.typ}', punkter: [\n` + b.punkter.map(x => '          ' + q(x)).join(',\n') + '\n        ] }';
  if (b.typ === 'ruta') return `        { typ: 'ruta', rubrik: ${q(b.rubrik)}, punkter: [\n` + b.punkter.map(x => '          ' + q(x)).join(',\n') + '\n        ] }';
  if (b.typ === 'rader') return `        { typ: 'rader', rader: [\n` + b.rader.map(x => '          ' + q(x)).join(',\n') + '\n        ] }';
  if (b.typ === 'exempel' && b.stycken) return `        { typ: 'exempel', rubrik: ${q(b.rubrik)}, stycken: [\n` +
    b.stycken.map(st => '          [' + st.map((x, k) => (k ? '           ' : '') + q(x)).join(',\n') + ']').join(',\n') + '\n        ] }';
  if (b.typ === 'exempel') return `        { typ: 'exempel', rubrik: ${q(b.rubrik)}, rader: [\n` + b.rader.map(x => '          ' + q(x)).join(',\n') + '\n        ] }';
  return '        ' + js(b);
}
// En nivås innehållsfil: huvud (kommentarraderna överst), sedan Bok.niva('<nivå>', { avsnitt: [...] }).
// blockRad: { typ: b => 'rad' } för block som boken skriver på sitt eget sätt (Fysik: vidare).
// En tom nivå (inga avsnitt) skrivs som bokformatets tomma fil: Bok.niva('<nivå>', { avsnitt: [] });
function skriv(niva, avs, val = {}) {
  const ut = [...(val.huvud || [])];
  if (!avs.length) { ut.push(`Bok.niva('${niva}', { avsnitt: [] });`, ''); return ut.join('\n'); }
  ut.push(`Bok.niva('${niva}', {`, '  avsnitt: [');
  avs.forEach((a, ai) => {
    ut.push('    {', `      id: '${a.id}', titel: ${q(a.titel)}${a.numrerad ? '' : ', numrerad: false'},`, '      block: [');
    const bl = a.block.map(b => blockText(b, val.blockRad)), verk = a.block.map(b => !b.kommentar), sista = verk.lastIndexOf(true);
    bl.forEach((x, i) => ut.push(x + (verk[i] && i !== sista ? ',' : '')));
    ut.push('      ]', '    }' + (ai < avs.length - 1 ? ',' : ''));
  });
  ut.push('  ]', '});', '');
  return ut.join('\n');
}
// sammanfattning av en nivå (till konsolen)
const summering = avs => { const alla = avs.flatMap(a => a.block);
  return `${avs.map(a => a.id).join(' · ')} – ${alla.filter(b => b.kommentar).length} bildmarkeringar, ${alla.filter(b => b.typ === 'figur').length} figurer, ` +
    `${alla.filter(b => b.typ === 'formel').length} formler, ${alla.filter(b => b.typ === 'numrerad').length} numrerade listor`; };
// begreppen som är markerade på en nivå (för Joachims strykning)
const begrepp = avs => { const ord = [];
  avs.flatMap(a => a.block).forEach(b => [].concat(b.text || [], b.punkter || [], b.rader || []).forEach(t => {
    for (const m of String(t).matchAll(/\*([^*|]+)(?:\|([^*]+))?\*/g)) ord.push(m[2] && m[2] !== m[1] ? `${m[1]} (${m[2]})` : m[1]); }));
  return ord; };

module.exports = { NIVAER, RUTA, delar, las, lasAlla, iText, grundform, figurer, q, js, blockText, skriv, summering, begrepp };
