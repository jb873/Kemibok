// satt-ihop-alkoholer.js – sätter ihop byggfilerna för Alkoholers flipcards och kortsvar (Organisk kemi 4):
//   doc/leveranser/alkoholer/flipcards.md, kortsvar.md → doc/leveranser/alkoholer/original/bygg/flipcards.md och kortsvar.md,
//   som verktyg/bygg-flipcards.js och bygg-kortsvar.js läser. Kör: node verktyg/satt-ihop-alkoholer.js
// Sedan 2026-12-19 är Alkoholer en läs-sida i bokskalet (verktyg/bygg-bok.js, arbetsordern Kap2-D4-A-C), som Kolatomen,
// Kolväten och Fossila bränslen. Delen som satte ihop byggfilerna till de gamla avsnittssidorna (avsnitt-N.md med kärnpunkter,
// knapptitlar, bildspecar och djupdykningen) är borttagen, liksom verktyg/rensa-alkoholer.js, som bara tog fram deras
// leveransfiler; de gamla leveransfilerna och byggfilerna ligger i doc/leveranser/alkoholer/original/. Flipcards och kortsvar
// är orörda tills Joachim beslutar om dem; avsnittens titlar läses fortfarande ur original/avsnitt-N.md.
'use strict';
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..', 'doc', 'leveranser', 'alkoholer');
const UT = path.join(R, 'original', 'bygg');
fs.mkdirSync(UT, { recursive: true });
const finns = f => fs.existsSync(path.join(R, f));
const norm = f => fs.readFileSync(path.join(R, f), 'utf8').replace(/\r\n/g, '\n');

// ---------- Öva (arbetsorder 6, 2026-09-16): flipcards.md → bygg/flipcards.md; kortsvar.md → bygg/kortsvar.md när den finns ----------
// Samma leveransformat som Kolatomen (satt-ihop-kolatomen.js): "# Avsnitt N — Titel", "## Begreppskort, grundlaggande" osv.,
// "**N. Term**" + definition (+ "**[formel]**", "*Bankformulering:* **Bankterm** — text"). Leveransens italic-noter
// "*Kontrollera mot banken …*" tas bort. Begreppskortens framsida = termen, baksida = definitionen.
if (finns('flipcards.md')) {
  const fc = norm('flipcards.md');
  const TITLAR = {}; for (const N of [1, 2, 3]) { if (finns(`original/avsnitt-${N}.md`)) TITLAR[N] = norm(`original/avsnitt-${N}.md`).match(/^# Avsnitt \d — ([^\n]+)/)[1].trim(); }
  let fut = `# Flipcards — delkapitel Alkoholer (byggfil)\n\n> Sammansatt av verktyg/satt-ihop-alkoholer.js ur flipcards.md – redigera inte här.\n> Framsidan på begreppskorten är termen; baksidan definitionen. Bankformuleringar under Begreppsbanken.\n`;
  const bankRader = []; const fcAntal = { b: 0, m: 0, bg: 0, bf: 0, mg: 0, mf: 0, formel: 0 }; const perAvsnitt = {};
  for (const a of fc.matchAll(/\n# Avsnitt (\d)(?: — [^\n]*)?\n([\s\S]*?)(?=\n# Avsnitt |\n---\n\n## Att kontrollera|$)/g)) {
    const N = +a[1]; let ut = ''; let nb = 0, nm = 0; perAvsnitt[N] = { bg: 0, bf: 0, mg: 0, mf: 0 };
    for (const s of a[2].matchAll(/\n## (Begreppskort|Modellkort), (grundlaggande|fordjupning)\n([\s\S]*?)(?=\n## |\n---|$)/g)) {
      const typ = s[1], niva = s[2] === 'grundlaggande' ? 'grundläggande' : 'fördjupning';
      ut += `\n## ${typ} — ${niva}\n\n`;
      const block = s[3].replace(/^\*Kontrollera mot banken[^\n]*\*\s*$/gm, '');
      for (const k of block.matchAll(/\*\*(\d+)\. ([^*]+)\*\*\n([\s\S]*?)(?=\n\n\*\*\d+\. |\n*$(?![\s\S]))/g)) {
        const titel = k[2].replace(/\n/g, ' ').trim(); let kropp = k[3].trim();
        const formel = /\*\*\[formel\]\*\*/.test(kropp); kropp = kropp.replace(/\n?\*\*\[formel\]\*\*/, '');
        const bm = kropp.match(/\n?\*Bankformulering:\* \*\*([^*]+)\*\* — ([\s\S]*)$/);
        if (bm) { kropp = kropp.slice(0, bm.index).trim(); bankRader.push({ titel, term: bm[1].trim(), def: bm[2].replace(/\s*\n\s*/g, ' ').trim() }); }
        const svar = kropp.replace(/\s*\n\s*/g, ' ').trim();
        const nyckel = (typ === 'Begreppskort' ? 'b' : 'm') + (s[2] === 'grundlaggande' ? 'g' : 'f');
        if (typ === 'Begreppskort') { nb++; fcAntal.b++; } else { nm++; fcAntal.m++; }
        fcAntal[nyckel]++; perAvsnitt[N][nyckel]++;
        if (formel) fcAntal.formel++;
        ut += `**${titel}**${formel ? ' [formel]' : ''}\nF: ${titel}\nS: ${svar}\n\n`;
      }
    }
    fut += `\n---\n\n# AVSNITT ${N} — ${TITLAR[N]}\n**${nb + nm} kort:** ${nb} begreppskort, ${nm} modellkort\n${ut}`;
  }
  fut += `\n---\n\n## Begreppsbanken\n\nEndast grundläggande begreppskort. Bankformuleringar (kortets term → bankterm) ur leveransen:\n\n`;
  for (const b of bankRader) { fut += `**${b.titel}** → **${b.term}** — ${b.def}\n\n`; }
  fs.writeFileSync(path.join(UT, 'flipcards.md'), fut);
  console.log(`bygg/flipcards.md: ${fcAntal.b + fcAntal.m} kort = begrepp ${fcAntal.b} (grund ${fcAntal.bg}, fördj ${fcAntal.bf}) + modell ${fcAntal.m} (grund ${fcAntal.mg}, fördj ${fcAntal.mf}); [formel] ${fcAntal.formel}; bankformuleringar ${bankRader.length}`);
  console.log('   per avsnitt: ' + Object.entries(perAvsnitt).map(([N, p]) => `A${N} ${p.bg}+${p.bf}+${p.mg}+${p.mf}=${p.bg + p.bf + p.mg + p.mf}`).join(' | '));
}

// ---------- kortsvar (arbetsorder 7, 2026-09-16): kortsvar.md → bygg/kortsvar.md, blockform (KEMI-TILLAGG §8) ----------
// "**N.** `typ`" + fråga (+ "A) … D) …") + "**Svar:**" + "*Förklaring:*" → "## kN-sn · typ" med F/A/S/E. Formelsvar som
// \ce-inmatning (ceify); reaktioner godtar samma varianter som Kolatomen (->, →, märkt pil); ord med "(x)" → alternativ.
// Allmän formel som svar (fråga 32, CₙH₂ₙ): första alternativet är mhchem-formen C_{$n$}H_{$2n$} (facit renderar 2n nedsänkt
// med kursivt n – kontrollerat 2026-09-16), andra alternativet den skrivbara formen CnH2n som rättningen jämför mot.
if (finns('kortsvar.md')) {
  const { ceify, arAllmanFormel } = require('./lib-notation.js');
  const SUBN = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', 'ₙ': 'n', '₊': '+', '₋': '-' };
  const allmanCe = t => t.replace(/([A-Z][a-z]?)([₀-₉ₙ₊₋]*)/g, (_, el, ix) => el + (ix ? `_{$${[...ix].map(c => SUBN[c]).join('')}$}` : ''));
  const allmanPlain = t => t.replace(/[₀-₉ₙ₊₋]/g, c => SUBN[c]);
  const ks = norm('kortsvar.md');
  const TITLAR = {}; for (const N of [1, 2, 3]) { if (finns(`original/avsnitt-${N}.md`)) TITLAR[N] = norm(`original/avsnitt-${N}.md`).match(/^# Avsnitt \d — ([^\n]+)/)[1].trim(); }
  let kut = `# Kortsvar — delkapitel Alkoholer (byggfil)\n\n> Sammansatt av verktyg/satt-ihop-alkoholer.js ur kortsvar.md – redigera inte här. Blockform (KEMI-TILLAGG §8).\n`;
  const ksAntal = {}, perAvsnitt = {};
  for (const a of ks.matchAll(/\n# Avsnitt (\d)(?: — [^\n]*)?\n([\s\S]*?)(?=\n# Avsnitt |\n---\n\n## Att kontrollera|$)/g)) {
    const N = +a[1]; let n = 0; perAvsnitt[N] = {};
    kut += `\n---\n\n# AVSNITT ${N} — ${TITLAR[N]}\nantal_per_omgang: 10\n`;
    for (const q of a[2].matchAll(/\*\*(\d+)\.\*\* `([a-z-]+)`\n([\s\S]*?)\n\*\*Svar:\*\* ([^\n]+)\n\*Förklaring:\* ([\s\S]*?)(?=\n\n\*\*\d+\.\*\*|\n*$(?![\s\S]))/g)) {
      n++; const typ = q[2], svarRaa = q[4].trim(), forkl = q[5].replace(/\s*\n\s*/g, ' ').trim();
      let ftext = q[3].replace(/\s*\n\s*/g, ' ').trim(); let alt = null;
      if (typ === 'flerval') { const i = ftext.search(/\sA\) /); if (i < 0) throw new Error(`fråga ${q[1]}: alternativ saknas`); alt = ftext.slice(i).trim().split(/\s*[A-D]\)\s*/).filter(Boolean).map(x => x.trim()); ftext = ftext.slice(0, i).trim(); if (alt.length !== 4) throw new Error(`fråga ${q[1]}: ${alt.length} alternativ`); }
      let S;
      if (typ === 'flerval') { S = String('ABCD'.indexOf(svarRaa)); if (S === '-1') throw new Error(`fråga ${q[1]}: svar ${svarRaa}`); }
      else if (typ === 'formel' && arAllmanFormel(svarRaa)) { S = `${allmanCe(svarRaa)} | ${allmanPlain(svarRaa)}`; }
      else if (typ === 'formel') { const c = ceify(svarRaa); S = /->/.test(c) ? [...new Set([c, c.replace(/->\[[^\]]+\]/, '->'), c.replace(/->\[[^\]]+\]|->/, '→'), c.replace(/->(\[[^\]]+\])/, '→$1')])].join(' | ') : c; }
      else if (typ === 'ord') { const m = svarRaa.match(/^(.+?) \((.+)\)$/); S = m ? `${m[1]} | ${m[2]}` : svarRaa; const p = svarRaa.match(/^(i|en|ett|på) (.+)$/); if (p) { S += ` | ${p[2]}`; } }   // "i rörledning" (fråga 42): även ordet utan preposition godkänns
      else { S = svarRaa; }
      // undantag ur leveransens "Att kontrollera" (Öva-ordern Alkoholer 2026-09-18 §2): fråga 15 svar 15 men 12 ska godkännas → lista
      if (typ === 'tal' && q[1] === '15') { S = '15 | 12'; }
      ksAntal[typ] = (ksAntal[typ] || 0) + 1; perAvsnitt[N][typ] = (perAvsnitt[N][typ] || 0) + 1;
      kut += `\n## k${N}-s${n} · ${typ}\nF: ${ftext}\n${alt ? 'A: ' + alt.join(' | ') + '\n' : ''}S: ${S}\nE: ${forkl}\n`;
    }
    if (n !== 12) throw new Error(`kortsvar avsnitt ${N}: ${n} frågor`);
  }
  fs.writeFileSync(path.join(UT, 'kortsvar.md'), kut);
  const tot = Object.values(ksAntal).reduce((a, b) => a + b, 0);
  console.log(`bygg/kortsvar.md: ${tot} frågor ${JSON.stringify(ksAntal)} | per avsnitt: ${Object.entries(perAvsnitt).map(([N, p]) => `A${N} ${Object.values(p).reduce((a, b) => a + b, 0)} (${['tal', 'ord', 'formel', 'flerval'].map(t => p[t] || 0).join('/')})`).join(', ')}`);
}
