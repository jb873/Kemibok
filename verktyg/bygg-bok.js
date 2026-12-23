// bygg-bok.js – kemins konsument av bokskalets omvandlare (js/bok/omvandlare.js, formatet i js/bok/FORMAT.md).
// Källfilerna i strömformatet (doc/leveranser/…/Kap*-alla-nivaer-v*.md) → en innehållsfil per text och nivå,
// kapitel/<kapitel>/delkapitel/<delkapitel>/innehall/<text>/{standard,enkel,fordjupning}.js, och delkapitlets index.html
// (kemins mall nedan, samma i alla delkapitel). delkapitel.js skrivs för hand: det är data (titel, texter, hjälpmedel).
//
//   node verktyg/bygg-bok.js              alla texter i tabellen
//   node verktyg/bygg-bok.js --koll       skriver ingenting: jämför det som skulle skrivas med filerna (slutkod 1 om något skiljer)
//
// Det kemi-egna (beställningen till det delade biblioteket, doc/leveranser/materia-energi/bestallning-delat-bibliotek.md):
//  - Formlerna: källorna skriver formler med Unicode (H₂O, C + O₂ → CO₂). lib-notation.js gör dem till \ce{} som i kemins
//    tidigare sidor: ett stycke som är en hel reaktion blir en formel på egen rad, \[\ce{…}\]; en hel reaktion som en rad
//    i rader eller en punkt blir \(\ce{…}\); i övrig text blir varje formel \(\ce{…}\) (lib-notation.formler). Bokens
//    MathJax typsätter dem genom motorns krok Bok.typsattning (js/bok-kemi/bok-kemi.js).
//    Ett stycke som är en hel ordformel ("kol + syrgas → koldioxid") är också en formel på egen rad: orden i \text{},
//    pilen \rightarrow, \[\text{kol} + \text{syrgas} \rightarrow \text{koldioxid}\] (KOMPONENTER DEL 8.3, Joachim
//    2026-12-10). En ordformel i löptext, i rader eller i en punkt får bara pilen \(\rightarrow\), som förut.
//  - Figurerna: bildfilerna i delkapitlets img/ med figurtypen bild. Måtten läses ur filen (SVG: viewBox, webp: huvudet).
//    Bildtexterna och beskrivningen (alt) står i verktyg/bok-figurtexter.js. Standard och Enkel har olika bildtexter;
//    bildtexten får \ce{}, beskrivningen (aria-label) står kvar med Unicode. En modellbild i Fördjupningen (KOMPONENTER
//    DEL 3.4, första gången i Materia D5) har i bok-figurtexter.js bara fordjupning (bildtexten) och alt; den står bara i
//    Fördjupningen, och figurerna med standard och enkel står bara i de två nivåerna.
//  - Citattecken: källtexterna använder svenska ”…”, aldrig raka "…" (LEVERANSGUIDE-KEMI-TILLAGG §9, KOMPONENTER DEL 2.5,
//    Joachim 2026-12-11). Bygget varnar för varje block med raka citattecken (också bildtexterna ur bok-figurtexter.js)
//    men skriver ändå; kommentarer i källan (bildmarkeringar o.d.) och huvudets metadatarader räknas inte.
//  - En AI-bild som Joachim gör senare står i bok-figurtexter.js med vantar (vem som gör den). Tills filen ligger i img/
//    står markören kvar som kommentar i innehållsfilen, utan figur, och bygget varnar (VÄNTAR) i stället för att stoppa
//    texten (arbetsordern Kap1-D4-A-D: "Tills bilden finns: lämna markören och rapportera").
//  - Ingen ruta efter Fördjupningens Sammanfattning (fysikens "Vill du gå vidare?"), inga fysiktillägg (E_p, grundform).
'use strict';
const fs = require('fs'), path = require('path');
const ROT = path.join(__dirname, '..');
const O = require('../js/bok/omvandlare.js');
const N = require('./lib-notation.js');
const FIG = require('./bok-figurtexter.js');
const KOLL = process.argv.includes('--koll');

const VA = 'kapitel/vetenskapligt-arbete/delkapitel', MATERIA = 'kapitel/materia/delkapitel', HU = 'kapitel/hallbar-utveckling/delkapitel', ORG = 'kapitel/organisk-kemi/delkapitel';
const DK = {
  v1: { mapp: `${VA}/vad-ar-naturvetenskap`, leverans: 'doc/leveranser/vetenskapligt-arbete' },
  v2: { mapp: `${VA}/planera-och-forbattra`, leverans: 'doc/leveranser/vetenskapligt-arbete' },
  v3: { mapp: `${VA}/granska-och-argumentera`, leverans: 'doc/leveranser/vetenskapligt-arbete' },
  m1: { mapp: `${MATERIA}/materia-energi-forandring`, leverans: 'doc/leveranser/materia-energi' },
  m2: { mapp: `${MATERIA}/atomen`, leverans: 'doc/leveranser/atomen' },
  m3: { mapp: `${MATERIA}/grundamnen-molekyler`, leverans: 'doc/leveranser/grundamnen-molekyler' },
  m4: { mapp: `${MATERIA}/periodiska-systemet`, leverans: 'doc/leveranser/periodiska-systemet' },
  m5: { mapp: `${MATERIA}/joner-och-bindningar`, leverans: 'doc/leveranser/joner-och-bindningar' },
  m6: { mapp: `${MATERIA}/amnens-egenskaper`, leverans: 'doc/leveranser/amnens-egenskaper' },
  m7: { mapp: `${MATERIA}/rena-amnen-och-blandningar`, leverans: 'doc/leveranser/rena-amnen-och-blandningar' },
  m8: { mapp: `${MATERIA}/separationsmetoder`, leverans: 'doc/leveranser/separationsmetoder' },
  h1: { mapp: `${HU}/hallbar-utveckling`, leverans: 'doc/leveranser/hallbar-utveckling' },
  h2: { mapp: `${HU}/sex-principer`, leverans: 'doc/leveranser/hallbar-utveckling' },
  h3: { mapp: `${HU}/kretslopp`, leverans: 'doc/leveranser/hallbar-utveckling' },
  h4: { mapp: `${HU}/miljoproblem`, leverans: 'doc/leveranser/hallbar-utveckling' },
  k1: { mapp: `${ORG}/kolatomen`, leverans: 'doc/leveranser/kolatomen' },
  k2: { mapp: `${ORG}/kolvaten`, leverans: 'doc/leveranser/kolvaten' },
  k3: { mapp: `${ORG}/fossila-branslen`, leverans: 'doc/leveranser/fossila-branslen' },
  k4: { mapp: `${ORG}/alkoholer`, leverans: 'doc/leveranser/alkoholer' },
  k5: { mapp: `${ORG}/syror-och-estrar`, leverans: 'doc/leveranser/syror-och-estrar' },
  k6: { mapp: `${ORG}/livets-molekyler`, leverans: 'doc/leveranser/livets-molekyler' },
};
// [delkapitel, serie, text-id (ordern), källfil, figurerna]
// Figurerna: utan lista alla bildfiler <delkapitel>-<serie>* i img/. Kolatomen (k1) byggdes med den gamla modellen och har
// en serie, k1-a1 … k1-a10, för alla tre texterna: där står textens figurer i listan (arbetsordern Kap2-D1-A-C, 2026-12-16;
// k1-a10 används inte längre i Kolatomen men ligger kvar i img/: Fossila bränslens k3-e2 ritas ur den, Materias m1-c2
// är en kopia av den och Hållbar utvecklings h3-b2 ritas med samma kod, lib-kretslopp.js, sedan 2026-12-21). Kolväten (k2, arbetsordern Kap2-D2-A-D, 2026-12-18) likadant: serierna
// k2-b1 … b7, c1 … c3 och d1 … d3 följer de gamla avsnitten, inte texterna (text A har b1–b4, text B b5–b7). Fossila bränslen
// (k3, arbetsordern Kap2-D3-A-E, 2026-12-18) likadant, med en ny indelning: serierna e … j följer de gamla avsnitten och k är
// text E. k3-e2 (kretsloppen) och k3-j3 (metallerna i näringskedjan) används inte längre men ligger kvar i img/, eftersom
// Hållbar utveckling kan behöva dem (ordern). k3-e4 är en modellbild i Fördjupningen (bara fordjupning i bok-figurtexter.js).
// Alkoholer (k4, arbetsordern Kap2-D4-A-C, 2026-12-19) har en serie, k4-k1 … k4-k9, för alla tre texterna: text A har k1–k4,
// text B k5–k7 och text C k8–k9.
// Organiska syror och estrar (k5, arbetsordern Kap2-D5-A-D, 2026-12-20): markörerna börjar om på K1 i varje text och
// pekar på bildfiler med andra namn (befintliga k5-l1 … l10, nya k5-a1 … d6). Figurlistan är där en karta markör → fil.
// Livets molekyler (k6, arbetsordern Kap2-D6-A-F, 2026-12-21) likadant: befintliga k6-m1 … m12 (m11 används inte längre men
// ligger kvar i img/), nya k6-a1 … f4.
const TEXTER = [
  // Vetenskapligt arbete (v1–v3, arbetsordern Vetenskapligt arbete 2026-12-23): markören A1 pekar på v1-a1 osv.
  ['v1', 'a', 'ny-kunskap', 'Kap0-D1-A-Hur-ny-kunskap-vaxer-fram-alla-nivaer-v1.md'],
  ['v1', 'b', 'pseudovetenskap', 'Kap0-D1-B-Naturvetenskap-och-pseudovetenskap-alla-nivaer-v1.md'],
  ['v2', 'a', 'fraga-och-hypotes', 'Kap0-D2-A-Fran-fraga-till-hypotes-alla-nivaer-v1.md'],
  ['v2', 'b', 'planering', 'Kap0-D2-B-En-planering-som-gar-att-lita-pa-alla-nivaer-v1.md'],
  ['v2', 'c', 'resultat-och-slutsats', 'Kap0-D2-C-Fran-resultat-till-slutsats-alla-nivaer-v1.md'],
  ['v2', 'd', 'felkallor', 'Kap0-D2-D-Felkallor-och-forbattringar-alla-nivaer-v1.md'],
  ['v3', 'a', 'kallkritik', 'Kap0-D3-A-Kallkritik-alla-nivaer-v1.md'],
  ['v3', 'b', 'sakliga-argument', 'Kap0-D3-B-Sakliga-argument-alla-nivaer-v1.md'],
  ['v3', 'c', 'argumenterande-text', 'Kap0-D3-C-Att-skriva-en-argumenterande-text-alla-nivaer-v1.md'],
  ['m1', 'a', 'materia-och-energi', 'Kap1-D1-A-Materia-och-energi-alla-nivaer-v2.md'],
  ['m1', 'b', 'fysikalisk-eller-kemisk', 'Kap1-D1-B-Fysikalisk-eller-kemisk-alla-nivaer-v2.md'],
  ['m1', 'c', 'reaktionsformler', 'Kap1-D1-C-Reaktionsformler-alla-nivaer-v2.md'],
  ['m2', 'a', 'atomens-byggstenar', 'Kap1-D2-A-Atomens-byggstenar-alla-nivaer-v1.md'],
  ['m2', 'b', 'elektronskal', 'Kap1-D2-B-Elektronskal-alla-nivaer-v1.md'],
  ['m2', 'c', 'isotoper', 'Kap1-D2-C-Isotoper-alla-nivaer-v1.md'],
  ['m2', 'd', 'radioaktivitet', 'Kap1-D2-D-Radioaktivitet-alla-nivaer-v1.md'],
  ['m3', 'a', 'grundamnen-och-foreningar', 'Kap1-D3-A-Grundamnen-molekyler-foreningar-alla-nivaer-v1.md'],
  ['m3', 'b', 'metaller', 'Kap1-D3-B-Metaller-icke-metaller-alla-nivaer-v1.md'],
  ['m3', 'c', 'modeller-och-formler', 'Kap1-D3-C-Modeller-och-formler-alla-nivaer-v1.md'],
  ['m3', 'd', 'balansering', 'Kap1-D3-D-Balansering-alla-nivaer-v2.md'],
  ['m4', 'a', 'periodiska-systemet', 'Kap1-D4-A-Periodiska-systemet-alla-nivaer-v1.md'],
  ['m4', 'b', 'adelgaserna', 'Kap1-D4-B-Adelgaserna-alla-nivaer-v1.md'],
  ['m4', 'c', 'alkalimetallerna', 'Kap1-D4-C-Alkalimetallerna-alla-nivaer-v1.md'],
  ['m4', 'd', 'halogenerna', 'Kap1-D4-D-Halogenerna-alla-nivaer-v1.md'],
  ['m5', 'a', 'joner', 'Kap1-D5-A-Joner-alla-nivaer-v1.md'],
  ['m5', 'b', 'jonbindning', 'Kap1-D5-B-Jonbindning-alla-nivaer-v1.md'],
  ['m5', 'c', 'kovalent-bindning', 'Kap1-D5-C-Kovalent-bindning-alla-nivaer-v1.md'],
  ['m5', 'd', 'metallbindning', 'Kap1-D5-D-Metallbindning-alla-nivaer-v1.md'],
  ['m6', 'a', 'undersoka', 'Kap1-D6-A-Undersoka-egenskaper-alla-nivaer-v1.md'],
  ['m6', 'b', 'aggregationsformer', 'Kap1-D6-B-Aggregationsformer-alla-nivaer-v1.md'],
  ['m6', 'c', 'smaltpunkt-densitet', 'Kap1-D6-C-Smaltpunkt-kokpunkt-densitet-alla-nivaer-v1.md'],
  ['m6', 'd', 'magnetism-analys', 'Kap1-D6-D-Magnetism-och-analys-alla-nivaer-v1.md'],
  ['m7', 'a', 'rena-amnen', 'Kap1-D7-A-Rena-amnen-och-blandningar-alla-nivaer-v1.md'],
  ['m7', 'b', 'losningar', 'Kap1-D7-B-Losningar-alla-nivaer-v1.md'],
  ['m7', 'c', 'suspension-emulsion', 'Kap1-D7-C-Suspension-och-emulsion-alla-nivaer-v1.md'],
  ['m8', 'a', 'mekaniska-metoder', 'Kap1-D8-A-Mekaniska-metoder-alla-nivaer-v1.md'],
  ['m8', 'b', 'indunstning-destillation', 'Kap1-D8-B-Indunstning-och-destillation-alla-nivaer-v1.md'],
  ['m8', 'c', 'kromatografi-extraktion', 'Kap1-D8-C-Kromatografi-och-extraktion-alla-nivaer-v2.md'],
  ['m8', 'd', 'vattenverk-reningsverk', 'Kap1-D8-D-Vattenverk-och-reningsverk-alla-nivaer-v1.md'],
  ['h1', 'a', 'hallbar-utveckling', 'Kap4-D1-A-Hallbar-utveckling-alla-nivaer-v3.md'],
  ['h1', 'b', 'globala-malen', 'Kap4-D1-B-Globala-malen-alla-nivaer-v2.md'],
  ['h1', 'c', 'forsiktighetsprincipen', 'Kap4-D1-C-Forsiktighetsprincipen-alla-nivaer-v2.md'],
  ['h2', 'a', 'resurser-och-spridning', 'Kap4-D2-A-Resurser-och-spridning-alla-nivaer-v3.md'],
  ['h2', 'b', 'halt-och-tid', 'Kap4-D2-B-Halt-och-tid-alla-nivaer-v2.md'],
  ['h2', 'c', 'jamvikt-och-egenskaper', 'Kap4-D2-C-Jamvikt-och-egenskaper-alla-nivaer-v1.md'],
  ['h3', 'a', 'vattnets-kretslopp', 'Kap4-D3-A-Vattnets-kretslopp-alla-nivaer-v3.md'],
  ['h3', 'b', 'kolets-kretslopp', 'Kap4-D3-B-Kolets-kretslopp-alla-nivaer-v2.md'],
  ['h3', 'c', 'kvavets-kretslopp', 'Kap4-D3-C-Kvavets-kretslopp-alla-nivaer-v2.md'],
  ['h3', 'd', 'fosforns-kretslopp', 'Kap4-D3-D-Fosforns-kretslopp-alla-nivaer-v1.md'],
  // Miljöproblem (h4, arbetsordern Kap4-D4-A-F, 2026-12-22): markören A1 pekar på h4-a1 osv.
  ['h4', 'a', 'vaxthuseffekten', 'Kap4-D4-A-Vaxthuseffekten-och-klimatet-alla-nivaer-v4.md'],
  ['h4', 'b', 'ozonskiktet', 'Kap4-D4-B-Ozonskiktet-alla-nivaer-v1.md'],
  ['h4', 'c', 'overgodning', 'Kap4-D4-C-Overgodning-och-avloppsvattnet-alla-nivaer-v2.md'],
  ['h4', 'd', 'metaller-och-radon', 'Kap4-D4-D-Metaller-och-radon-alla-nivaer-v2.md'],
  ['h4', 'e', 'plast-i-miljon', 'Kap4-D4-E-Plast-i-miljon-alla-nivaer-v1.md'],
  ['h4', 'f', 'atervinning', 'Kap4-D4-F-Atervinning-och-livscykelanalys-alla-nivaer-v2.md'],
  ['k1', 'a', 'kolforeningar', 'Kap2-D1-A-Kolforeningar-alla-nivaer-v3.md', ['a1', 'a2', 'a3', 'a4']],
  ['k1', 'a', 'kolets-former', 'Kap2-D1-B-Kolets-former-alla-nivaer-v4.md', ['a5', 'a6', 'a7']],
  ['k1', 'a', 'fotosyntes-cellandning', 'Kap2-D1-C-Fotosyntes-och-cellandning-alla-nivaer-v3.md', ['a8', 'a9']],
  ['k2', 'b', 'kolvaten-och-alkaner', 'Kap2-D2-A-Kolvaten-och-alkaner-alla-nivaer-v3.md', ['b1', 'b2', 'b3', 'b4']],
  ['k2', 'b', 'de-forsta-kolvatena', 'Kap2-D2-B-De-forsta-kolvatena-alla-nivaer-v3.md', ['b5', 'b6', 'b7']],
  ['k2', 'c', 'isomerer-och-omattade', 'Kap2-D2-C-Isomerer-och-omattade-kolvaten-alla-nivaer-v3.md', ['c1', 'c2', 'c3']],
  ['k2', 'd', 'polymerer', 'Kap2-D2-D-Polymerer-alla-nivaer-v3.md', ['d1', 'd2', 'd3']],
  ['k3', 'e', 'fossila-branslen-bildas', 'Kap2-D3-A-Fossila-branslen-bildas-alla-nivaer-v2.md', ['e1', 'f1', 'g1', 'e3', 'e4']],
  ['k3', 'f', 'olja', 'Kap2-D3-B-Olja-alla-nivaer-v3.md', ['f2', 'f3']],
  ['k3', 'g', 'kol-och-naturgas', 'Kap2-D3-C-Kol-och-naturgas-alla-nivaer-v2.md', ['g3', 'g2', 'h1']],
  ['k3', 'h', 'forbranningen', 'Kap2-D3-D-Forbranningen-alla-nivaer-v2.md', ['h2', 'h3', 'j1', 'j2']],
  ['k3', 'k', 'biobranslen', 'Kap2-D3-E-Biobranslen-alla-nivaer-v2.md', ['k1', 'k2', 'k3']],
  ['k4', 'k', 'alkoholer-har-en-hydroxylgrupp', 'Kap2-D4-A-Alkoholer-har-en-hydroxylgrupp-alla-nivaer-v3.md', ['k1', 'k2', 'k3', 'k4']],
  ['k4', 'k', 'metanol-och-etanol', 'Kap2-D4-B-Metanol-och-etanol-alla-nivaer-v3.md', ['k5', 'k6', 'k7']],
  ['k4', 'k', 'alkoholer-med-flera-hydroxylgrupper', 'Kap2-D4-C-Alkoholer-med-flera-hydroxylgrupper-alla-nivaer-v3.md', ['k8', 'k9']],
  ['k5', 'k', 'karboxylgruppen', 'Kap2-D5-A-Karboxylgruppen-alla-nivaer-v3.md', { K1: 'l1', K2: 'l2', K3: 'l3', K4: 'a1', K5: 'l4', K6: 'a2' }],
  ['k5', 'k', 'organiska-syror-i-vardagen', 'Kap2-D5-B-Organiska-syror-i-vardagen-alla-nivaer-v3.md', { K1: 'l5', K2: 'b1', K3: 'l6', K4: 'b2' }],
  ['k5', 'k', 'estrar', 'Kap2-D5-C-Estrar-alla-nivaer-v4.md', { K1: 'l9', K2: 'l8', K3: 'c1', K4: 'l10', K5: 'c2', K6: 'c3', K7: 'l9b' }],
  ['k5', 'k', 'salter-tval-och-tensider', 'Kap2-D5-D-Salter-tval-och-tensider-alla-nivaer-v1.md', { K1: 'd1', K2: 'd2', K3: 'd3', K4: 'd4', K5: 'd5', K6: 'd6' }],
  ['k6', 'k', 'kolhydrater', 'Kap2-D6-A-Kolhydrater-alla-nivaer-v3.md', { K1: 'm1', K2: 'm2', K3: 'm3', K4: 'm4', K5: 'a1', K6: 'a2', K7: 'a3', K8: 'm3b' }],
  ['k6', 'k', 'fetter', 'Kap2-D6-B-Fetter-alla-nivaer-v3.md', { K1: 'm5', K2: 'm6', K3: 'b2', K4: 'b1', K5: 'b3', K6: 'b4' }],
  ['k6', 'k', 'proteiner', 'Kap2-D6-C-Proteiner-alla-nivaer-v3.md', { K1: 'm8', K2: 'm7', K3: 'm9', K4: 'c1', K5: 'm10', K6: 'c2', K7: 'm7b' }],
  ['k6', 'k', 'enzymer', 'Kap2-D6-D-Enzymer-alla-nivaer-v1.md', { K1: 'd1', K2: 'd2', K3: 'd3', K4: 'd4', K5: 'd5' }],
  ['k6', 'k', 'dna', 'Kap2-D6-E-DNA-alla-nivaer-v1.md', { K1: 'e1', K2: 'e2', K3: 'e3', K4: 'e4', K5: 'e5', K6: 'e6' }],
  ['k6', 'k', 'vitaminer-och-mineraler', 'Kap2-D6-F-Vitaminer-och-mineraler-alla-nivaer-v2.md', { K1: 'f1', K2: 'f2', K3: 'f3', K4: 'm12', K5: 'f4' }],
];

// Delkapitlets sida: kemins mall, ordagrant i alla delkapitel (som Fysik/mall/delkapitel/index.html, men fyra nivåer
// djupt och med kemins MathJax). Ordningen: bokskalets css, kemins patina, MathJax (konfigurationen före, skriptet async),
// motorn, kroken och sist delkapitlets data.
const MALL = `<!DOCTYPE html>
<html lang="sv">
<!-- Delkapitlets sida. KEMINS MALL ORDAGRANT (skriven av verktyg/bygg-bok.js) – ändra ingenting här.
     Allt som skiljer delkapitlen åt är data: delkapitel.js och innehall/<text>/<nivå>.js. Motorn är js/bok/ (en kopia av
     Fysikbokens bokskal/, se js/bok/KALLA.md); det kemi-egna är js/bok-kemi/ (patinan och MathJax-kroken). -->
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Kemi</title>
<link rel="stylesheet" href="../../../../js/bok/bok.css">
<link rel="stylesheet" href="../../../../js/bok-kemi/bok-kemi.css">
<script src="../../../../js/mathjax-config.js"></script>
<script src="../../../../js/mathjax/tex-mml-chtml.js" id="MathJax-script" async></script>
<script src="../../../../js/bok/bok.js"></script>
<script src="../../../../js/bok-kemi/bok-kemi.js"></script>
</head>
<body>
<script src="delkapitel.js"></script>
<script src="../../../../js/elevfeedback.js" defer></script>
</body>
</html>
`;

// ---------- formlerna ----------
const UNI = /[₀-₉⁺⁻→⇌]/;
const ren = s => s.replace(/\*\*/g, '').trim();
// en sträng i löptext: fet reaktion → ett \ce, annars varje formel för sig (som bygg-avsnitt.js)
function lop(s) {
  if (!UNI.test(s) && !/10[⁰-⁹]/.test(s)) return s;
  if (N.arReaktion(ren(s), { energi: true })) return `\\(\\ce{${N.ceify(ren(s))}}\\)`;
  const t = s.replace(/\*\*([^*]+)\*\*/g, (m, x) => N.arReaktion(x) ? `§§${N.ceify(x)}§§` : m);
  return t.split('§§').map((d, k) => k % 2 ? `\\(\\ce{${d}}\\)` : N.formler(d)).join('');
}
// en hel ordformel: ord med små bokstäver, + mellan ämnena och en pil – "koldioxid + vatten + ljusenergi → druvsocker + syrgas"
const ORD = /^[a-zåäö]+(?: [a-zåäö]+)*$/;
const arOrdformel = s => { const d = s.split(' → '); return d.length === 2 && d.every(x => x.split(' + ').every(t => ORD.test(t))); };
const ordTex = s => s.split(' → ').map(x => x.split(' + ').map(t => `\\text{${t}}`).join(' + ')).join(' \\rightarrow ');
// ett stycke som är ett helt matematiskt uttryck i ord och tal ("densitet = massa / volym", "(80 + 82 + 81) / 3 = 81 °C"):
// en formel på egen rad som ordformeln (DEL 8.3), med vanlig MathJax (DEL 8.1): orden i \text{}, decimalkomma {,},
// · → \cdot, ≈ → \approx, enheten °C/°F som ^{\circ}\text{C} (gradtecknet i \text{} blir en lös ring) (från Materia D6, 2026-12-16)
const MATTE = /^[A-Za-zÅÄÖåäö0-9 ()+\-−·\/=≈,°]+$/;
const arMatte = s => MATTE.test(s) && /[=≈]/.test(s);
// En enhet direkt efter ett tal ("44 u", Kolatomen C Fördjupning 2026-12-17) får det smala mellanrummet \, som gradtecknet:
// annars skrivs "44u" (MathJax tar bort mellanslag).
// Ett tal med tusentalsgrupper (”1 028 u”, Fossila bränslen D Fördjupning 2026-12-18) får samma smala mellanrum mellan
// grupperna, annars skriver MathJax ”1028” (bygg-djupdykning.js håller ihop grupperna med &nbsp; i löptext av samma skäl).
const matteTex = s => s.replace(/(\d{1,3}(?: \d{3})+(?!\d)(?:,\d+)?|\d+(?:,\d+)?)|\s*°([CF])|([A-Za-zÅÄÖåäö]+(?: [A-Za-zÅÄÖåäö]+)*)|[·≈−]/g, (m, tal, enhet, ord) =>
  tal ? tal.replace(',', '{,}').replace(/ /g, '\\,') : enhet ? `\\,^{\\circ}\\text{${enhet}}` : ord ? `\\text{${ord}}` : { '·': '\\cdot', '≈': '\\approx', '−': '-' }[m])
  .replace(/(\d) \\text\{/g, '$1\\,\\text{');
// Kolväten (arbetsordern Kap2-D2-A-D, 2026-12-18): ett stycke som är en allmän formel (CₙH₂ₙ₊₂) är en formel på egen rad,
// ett matematiskt uttryck som i de gamla Kolväten-sidorna och i löptexten (lib-notation: \mathrm{C}_{n}\mathrm{H}_{2n+2},
// aldrig \ce, KOMPONENTER DEL 9.5). Ett stycke som bara är formler med · emellan (Enkel: ”CH₄ · C₂H₆ · C₃H₈ · C₄H₁₀”) är
// också en formel på egen rad: varje formel i \ce, punkten \cdot.
// Alkoholer (arbetsordern Kap2-D4-A-C, 2026-12-19): ett stycke som är en hel kondenserad formel med streck och parentes
// (glykolens HO–CH₂–CH₂–OH, glycerolens HO–CH₂–CH(OH)–CH₂–OH) är ingen reaktion men står på egen rad med \ce{}, så att
// strecken och parentesen syns som i källan.
const arKondenserad = s => s.includes('–') && /[₀-₉]/.test(s) && /^(?:[A-Z][a-z]?[₀-₉]*|\(|\)|–)+$/.test(s);
const arFormelrad = s => s.includes(' · ') && /[₀-₉]/.test(s) && s.split(' · ').every(t => /^(?:[A-Z][a-z]?[₀-₉]*)+$/.test(t));
// Bindestrecket i en ändelse (-an, -en, -ol, -diol, -triol) och i ett namn som börjar med siffra och bindestreck
// (1-propanol, 2-buten, 2-metylpropan: en siffra för platsen) bryts inte: ett ordskarvstecken (U+2060, syns inte) efter
// strecket, samma metod som bokskalet använder för intervallet 80–90 (bindTal i js/bok/bok.js). Ett bindestreck mellan
// två ord (OH-gruppen), efter ett årtal (1800-talet), i kol-14-metoden och direkt efter en formel (\(\ce{CH2}\)-grupp)
// får brytas som förut. TeX (\(…\), \[…\]) rörs inte. (Joachims order 2026-12-19, Alkoholer-skärmbilderna punkt 5:
// ”-” sist på raden före ”en”, och ”2-propanol” delad mellan två rader.)
// En formel i löptexten (\(…\)) direkt följd av skiljetecken (. , : ;) bryts inte mellan formeln och tecknet: samma
// ordskarvstecken efter formeln. (Joachims order 2026-12-20, Syror och estrar-skärmbilderna punkt 3: punkten efter
// H₂O ensam på nästa rad.)
// GC-MS bryts inte efter strecket: samma ordskarvstecken (Joachims order Materia 8C, 2026-12-21). Bara GC-MS; PE-HD och
// PE-LD (Kolväten) är inte ändrade. Som begrepp (*GC-MS*) får länken grundformen utan ordskarvstecken (*GC-MS|GC-MS*).
const bindFormel = s => s.replace(/\\\)(?=[.,:;])/g, '\\)⁠');
const TEX_DEL = /(\\\(.*?\\\)|\\\[.*?\\\])/;
const bindStreck = s => s.split(TEX_DEL).map((d, k) => k % 2 ? d : d
  .replace(/(^|[\s(”’*])-(?=\p{Ll})/gu, (m, fore, i) => i === 0 && k > 0 ? m : fore + '-⁠')
  .replace(/(?<![\p{L}\p{N},.\-])(\d(?:,\d)*)-(?=\p{L})/gu, '$1-⁠')
  .replace(/\*GC-MS\*/g, '*GC-MS|GC-MS*').replace(/(?<![\p{L}\p{N}|])GC-(?=MS(?![\p{L}]))/gu, 'GC-⁠')).join('');
// omvandlarens norm (rutan "Så bläddrar du") är plattformens text: pilarna där är tangenterna, inga formler
const arNormrutan = b => b.typ === 'ruta' && b.rubrik === O.RUTA.rubrik;
function formler(bocker) {
  for (const avs of Object.values(bocker)) for (const a of avs) {
    // (en allmän formel får stå kvar i titeln som Unicode, Kolväten A Fördjupning ”Regeln CₙH₂ₙ₊₂ gäller bara öppna kedjor”:
    // sidhuvudet och innehållsförteckningen typsätts inte, så titeln står som text överallt, 2026-12-18)
    if (UNI.test(a.titel.replace(/(?:[A-Z][a-z]?[₀-₉ₙ₊₋]*)*[A-Z][a-z]?[₀-₉₊₋]*ₙ[₀-₉ₙ₊₋]*(?:[A-Z][a-z]?[₀-₉ₙ₊₋]*)*/g, ''))) throw new Error(`avsnittets titel har en formel (sidhuvudet typsätts inte): ${a.titel}`);
    a.block = a.block.map(b => {
      if (b.kommentar || arNormrutan(b)) return b;
      // ett stycke som är en hel ordformel: en formel på egen rad med pilen \rightarrow (KOMPONENTER DEL 8.3)
      if (b.typ === 'text' && arMatte(ren(b.text))) return { typ: 'text', text: `\\[${matteTex(ren(b.text))}\\]` };
      if (b.typ === 'text' && N.arAllmanFormel(ren(b.text))) return { typ: 'text', text: `\\[${N.allmanTex(ren(b.text))}\\]` };
      if (b.typ === 'text' && arFormelrad(ren(b.text))) return { typ: 'text', text: `\\[${ren(b.text).split(' · ').map(t => `\\ce{${N.ceify(t)}}`).join(' \\cdot ')}\\]` };
      if (b.typ === 'text' && arKondenserad(ren(b.text))) return { typ: 'text', text: `\\[\\ce{${N.ceify(ren(b.text))}}\\]` };
      if (b.typ === 'text' && arOrdformel(ren(b.text))) return { typ: 'text', text: `\\[${ordTex(ren(b.text))}\\]` };
      // Organiska syror och estrar (2026-12-20): källan skriver reaktionsformeln som \(\ce{…}\) i ett eget stycke. Den står på
      // egen rad, \[\ce{…}\], som reaktionsformlerna i Alkoholer (ordern: ”reaktionsformler med \ce{} på egen rad”).
      if (b.typ === 'text' && /^\\\(\\ce\{[^]*\}\\\)$/.test(b.text.trim()) && !/\\\)[^]*\\\(/.test(b.text)) return { typ: 'text', text: `\\[${b.text.trim().slice(2, -2)}\\]` };
      // ett stycke som är en hel reaktion: en formel på egen rad (FORMAT.md, som kemins div.formel)
      if (b.typ === 'text' && UNI.test(b.text) && N.arReaktion(ren(b.text), { energi: true })) return { typ: 'text', text: `\\[\\ce{${N.ceify(ren(b.text))}}\\]` };
      const f = v => typeof v === 'string' ? bindFormel(bindStreck(lop(v))) : Array.isArray(v) ? v.map(f) : v;
      const ut = Object.assign({}, b);
      for (const k of ['text', 'rader', 'punkter', 'stycken', 'rubrik']) if (ut[k]) ut[k] = f(ut[k]);
      return ut;
    });
  }
}

// ---------- figurerna ----------
function matt(fil) {
  const buf = fs.readFileSync(fil);
  if (fil.endsWith('.svg')) { const m = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(buf.toString('utf8')); return [+m[1], +m[2]]; }
  // webp: RIFF....WEBP och VP8X / VP8 / VP8L
  const typ = buf.toString('ascii', 12, 16);
  if (typ === 'VP8X') return [1 + buf.readUIntLE(24, 3), 1 + buf.readUIntLE(27, 3)];
  if (typ === 'VP8 ') return [buf.readUInt16LE(26) & 0x3fff, buf.readUInt16LE(28) & 0x3fff];
  if (typ === 'VP8L') { const b = buf.readUInt32LE(21); return [1 + (b & 0x3fff), 1 + ((b >> 14) & 0x3fff)]; }
  throw new Error('okänt webp-huvud: ' + fil);
}
// lista: bildfilerna (markören är filnamnet), eller en karta markör → bildfil (k5). Med karta räknas inte en AI-bild som
// väntar (vantar i bok-figurtexter.js) och inte finns i img/ än.
const kartaFor = lista => lista && !Array.isArray(lista) ? lista : null;
function figurtabell(dk, serie, fel, lista) {
  const img = path.join(ROT, DK[dk].mapp, 'img'), karta = kartaFor(lista);
  const namn = karta ? Object.values(karta) : lista;
  const filer = fs.readdirSync(img).filter(f => namn ? namn.includes(f.slice(dk.length + 1).replace(/\.(svg|webp)$/, '')) : f.startsWith(`${dk}-${serie}`));
  const vantas = namn ? namn.filter(x => karta && FIG[`${dk}-${x}`] && FIG[`${dk}-${x}`].vantar && !filer.some(f => f.startsWith(`${dk}-${x}.`))).length : 0;
  if (namn && filer.length + vantas !== namn.length) fel.push(`figurlistan ${namn.join(', ')}: ${filer.length} bildfiler i img/`);
  return filer.map(f => {
    const nyck = f.replace(/\.(svg|webp)$/, ''), fid = nyck.slice(dk.length + 1);
    const id = karta ? Object.keys(karta).find(k => karta[k] === fid) : fid.toUpperCase(), t = FIG[nyck];
    if (!t) { fel.push(`${f}: saknas i verktyg/bok-figurtexter.js`); return null; }
    const [bredd, hojd] = matt(path.join(img, f));
    // nivåerna figuren står i: Fördjupningen om den har en fordjupning-bildtext, annars Standard och Enkel
    const nivaer = t.fordjupning ? ['fordjupning'] : ['standard', 'enkel'];
    return { borjar: `[BILD ${id}:`, id, fil: f, nivaer, figurer: niva => !nivaer.includes(niva) ? [] :
      [{ typ: 'figur', namn: 'bild', bild: 'img/' + f, bredd, hojd, beskrivning: t.alt, bildtext: bindFormel(bindStreck(lop(t[niva]))) }] };
  }).filter(Boolean);
}

// markdown-tabell (| … |-rader, Vetenskapligt arbete D2 C 2026-12-23) → bokskalets tabellblock (b-tabell i js/bok/bok.css):
// omvandlaren läser raderna som ett radblock, och här blir det rubriker och rader. Kolumnernas antal måste stämma.
function tabeller(bocker, fel) {
  const celler = r => r.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim());
  for (const [n, avs] of Object.entries(bocker)) for (const a of avs) a.block.forEach((b, i) => {
    if (b.typ !== 'rader' || !b.rader.every(r => r.trim().startsWith('|'))) return;
    if (b.rader.length < 3 || !/^\|?[\s:|-]+\|?$/.test(b.rader[1])) { fel.push(`${n}, ”${a.titel}”: tabellen saknar rubrikrad och |---|-rad`); return; }
    const rubriker = celler(b.rader[0]), rader = b.rader.slice(2).map(celler);
    if (rader.some(r => r.length !== rubriker.length)) fel.push(`${n}, ”${a.titel}”: tabellens rader har inte lika många kolumner som rubriken`);
    a.block[i] = { typ: 'tabell', rubriker, rader };
  });
}

// ---------- bygget ----------
let skillnader = 0, skrivna = 0, raka = 0, vantar = 0;
const alla = [];
const skrivFil = (fil, text) => {
  const ful = path.join(ROT, fil), finns = fs.existsSync(ful) ? fs.readFileSync(ful, 'utf8') : null;
  if (KOLL) { if (finns !== text) { skillnader++; console.log('SKILJER  ' + fil); } return; }
  if (finns !== text) { fs.mkdirSync(path.dirname(ful), { recursive: true }); fs.writeFileSync(ful, text); skrivna++; }
};
for (const dk of Object.keys(DK)) skrivFil(`${DK[dk].mapp}/index.html`, MALL);
let felTotalt = 0;
for (const [dk, serie, id, kalla, lista] of TEXTER) {
  const fel = [], kallfil = `${DK[dk].leverans}/${kalla}`;
  // kortformen [BILD K1] (samma bild igen, i Enkel; Livets molekyler 2026-12-21) läses som [BILD K1: …], så att figuren hittar den
  const kalltext = fs.readFileSync(path.join(ROT, kallfil), 'utf8').replace(/^\[BILD ([A-Z]\d+)\](?=\r?$)/gm, '[BILD $1: samma bild som i Standard]');
  const bocker = O.lasAlla(O.delar(kalltext), { fel, vidare: () => false });
  formler(bocker);
  tabeller(bocker, fel);
  const tab = figurtabell(dk, serie, fel, lista);
  // varje bildmarkering har en figur och varje figur en markering, i de nivåer figuren hör till
  for (const n of ['standard', 'enkel', 'fordjupning']) {
    const mark = bocker[n].flatMap(a => a.block).map(b => b.kommentar && /^\[BILD ([A-Z]\d+):/.exec(b.kommentar)).filter(Boolean).map(m => m[1]);
    const ids = tab.filter(t => t.nivaer.includes(n)).map(t => t.id);
    // en AI-bild som Joachim inte har gjort än (vantar i bok-figurtexter.js): markören står kvar som kommentar, ingen figur
    mark.filter(m => !ids.includes(m)).forEach(m => { const karta = kartaFor(lista), nyck = `${dk}-${karta ? karta[m] : m.toLowerCase()}`;
      if (FIG[nyck] && FIG[nyck].vantar) { if (n === 'standard') { vantar++; console.warn(`VÄNTAR ${kalla}: ${nyck} (${FIG[nyck].vantar}) finns inte i img/ – markören står kvar, ingen figur`); } }
      else fel.push(`${n}: [BILD ${m}] har ingen bildfil i img/`); });
    ids.filter(m => !mark.includes(m)).forEach(m => fel.push(`${n}: bildfilen för ${m} har ingen markering`));
  }
  O.figurer(bocker, tab);
  // rester: formeltecken utanför \( \) och \[ \]
  for (const [n, avs] of Object.entries(bocker)) for (const a of avs) for (const b of a.block) {
    if (b.kommentar || b.typ === 'figur' || arNormrutan(b)) continue;
    const rest = JSON.stringify(b).replace(/\\\\\(.*?\\\\\)|\\\\\[.*?\\\\\]/g, '');
    if (UNI.test(rest)) fel.push(`${n}, ”${a.titel}”: formeltecken utanför \\ce: ${JSON.stringify(b).slice(0, 120)}`);
  }
  // raka citattecken i det eleven läser (varning, inte fel)
  for (const [n, avs] of Object.entries(bocker)) for (const a of avs) for (const b of a.block) {
    if (b.kommentar) continue;
    const j = JSON.stringify(b);
    if (j.includes('\\"')) { raka++; console.warn(`VARNING ${kalla}, ${n}, ”${a.titel}”: raka citattecken – skriv ”…”: ${j.slice(0, 120)}`); }
  }
  if (fel.length) { felTotalt += fel.length; console.error(`FEL ${kalla}:\n  ` + fel.join('\n  ')); continue; }
  for (const [kod, n] of O.NIVAER) {
    const huvud = [`/* ${kod === 'STANDARD' ? '📘' : kod === 'ENKEL' ? '📗' : '📕'} ${kod} – ur ${kallfil},`,
      ` * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */`];
    skrivFil(`${DK[dk].mapp}/innehall/${id}/${n}.js`, O.skriv(n, bocker[n], { huvud }));
    alla.push(`${dk}/${id}/${n}: ${bocker[n].length ? O.summering(bocker[n]) : 'tom'}`);
  }
}
alla.forEach(x => console.log('  ' + x));
if (vantar) console.warn(`VÄNTAR: ${vantar} bild${vantar === 1 ? '' : 'er'} som inte finns än (se ovan) – bygg om när bildfilen ligger i img/`);
if (raka) console.warn(`VARNING: ${raka} block med raka citattecken (se ovan) – källtexterna ska ha svenska ”…”`);
if (felTotalt) { console.error(`${felTotalt} fel – inget skrivet för texterna med fel`); process.exitCode = 1; }
else if (KOLL) { console.log(skillnader ? `${skillnader} filer skiljer` : 'alla filer som bygget skulle skriva dem'); process.exitCode = skillnader ? 1 : 0; }
else console.log(`${TEXTER.length} texter, ${skrivna} filer skrivna`);
