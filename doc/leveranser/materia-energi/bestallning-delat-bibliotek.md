# Beställning till det delade bokbiblioteket (bokskalet) — från Kemi, Materia D1

**Datum:** 2026-12-07 · **Från:** Kemiboken, arbetsordern Kap1-D1-A · **Beslut:** Joachim 2026-12-07 (svar på rapporten, punkt 2, 5, 6; svar på beställningen: C godkänd, norm, kopia,
delkapitelsidan med Podd; svar på flikraden: Podd sist, tom nivå)

Det delade biblioteket är i dag Fysikbokens `bokskal/` (motorn fryst 2026-10-31, commit `0c26430`). Matematiken har en
byte-identisk kopia (`js/bok/`, md5 i `KALLA.md`), och Kemi får samma sorts kopia (punkt 1). Ändringarna nedan görs därför
**en gång, i källan**, och når böckerna som nya kopior med ny md5. Ingen bok får en egen variant.

| Del | Vad | Status |
|---|---|---|
| A | Kroken: mäta om efter typsättning (MathJax), med formelskyddet i `inline()` | Beslutad, byggs i källan |
| B | Figurtypen `bild` (bildfil som figur), maxhöjd 0,45 | Beslutad, byggs i källan |
| C | Omvandlaren och formatbeskrivningen lyfts till biblioteket | Godkänd (Joachim 2026-12-07), byggs i källan |

Gemensamt mottagningskrav för A–C: **Fysikens böcker ändras inte.** Före och efter körs `verktyg/brytning-jamfor.js` (alla
böcker, Chromebookens två mått och mobilen) och `verktyg/bok-grind.js`. Sidindelningen ska vara identisk och grinden grön,
eftersom ingen fysikbok använder kroken eller `bild`.

---

## A — Kroken: mäta om efter typsättning

**Behov.** Kemins formler skrivs `\(\ce{…}\)` och renderas av MathJax med mhchem (KOMPONENTER DEL 8). Text B i Materia
har reaktionsformler. Motorn mäter blockens höjd när den bryter sidorna. Om MathJax ändrar ett block efteråt blir måtten
fel, och sidor svämmar över. I dag finns inget sätt att be motorn mäta om. `<sub>`-formler används inte (Joachim
2026-12-07).

**Förslag till API.**

```js
Bok.typsattning(fn)   // fn(element) → Promise | undefined
```

- Motorn anropar `fn` på varje blocks element **när det skapas** (`postElement`, det enda stället där elementen byggs).
- Returnerar `fn` ett löfte väntar motorn in alla löften och gör sedan **samma sak som när typsnitten laddats**:
  brytningarna nollställs (`b.brytningar = {}`), och är boken öppen läggs den ut och ritas om. Kontrolläget (`?kontroll`)
  körs först när typsättningen är klar.
- Utan registrerad `fn` händer ingenting (Fysik och Matematik påverkas inte).

**Konsumenten (Kemi, utanför kopian, `js/bok-kemi/`).** En liten fil registrerar
`Bok.typsattning(el => /\\\(|\\\[/.test(el.textContent) ? MathJax.typesetPromise([el]) : undefined)`. MathJax laddas
självhostat som i dag (`js/mathjax/`, `js/mathjax-config.js`). Konsumenten måste vänta på `MathJax.startup.promise` innan
den typsätter. `KemiFormler.typeset` svarar klart direkt om MathJax inte har laddats än, och då skulle motorn mäta
blocken före typsättningen.

**Att verifiera i headless Chromium (V1, V12) innan kroken räknas som klar:**

1. En formel i ett stycke, i en punkt, i en bildtext och i en ruta renderas (ingen rå `\ce{` kvar i DOM).
2. Brytningen efter typsättning har inga sidor som svämmar över (`Bok.matSidor()` på båda Chromebookmåtten).
3. MathJax kan typsätta element som inte är inkopplade i dokumentet ännu (block på sidor som inte visas). Går det inte
   behöver kroken köras när elementet först hamnar i DOM. Det avgörs av provet, inte av antagande.
4. Motorns textbehandling (`inline()`) skadar inte TeX: understrecksregeln (`F_N` → index), hårda mellanslag mellan tal och
   enhet (`bindTal`) och begreppsmarkeringen `*…*`. Prov med `\(\ce{2 H2O}\)` och `\(1 \cdot 10^{-7}\) mol/dm³`.
5. Negativt prov: avregistrerad krok → formlerna står råa och kontrolläget rapporterar överfulla sidor.

**Formelskyddet ingår i A (Joachim 2026-12-07).** Provet i punkt 4 visade att `inline()` skadar TeX:
`\(c_1 V_1\)` blev `<sub>`-taggar och fick ett hårt mellanslag före enheten, så att MathJax inte kunde sätta formeln.
`inline()` och `symboler` lämnar därför allt mellan `\(…\)` och `\[…\]` orört och behandlar bara texten utanför. Ingen
fysiktext innehåller `\(` eller `\[`, så fysikens böcker påverkas inte.

**Formler på egen rad ingår också i formelskyddet (Joachim 2026-12-08).** MathJax ger en formel på egen rad (`\[…\]`)
`margin: 1em 0`. Marginalen läckte ut genom blocket: brytningen mätte inte den, men en riktig sida gjorde det.
Kontrolläget sa därför att elevens brytning skilde sig från den provade, och en sida kunde börja med ett tomrum.
Avståndet behålls (1em ovanför och under). När typsättningen av ett block är klar märker motorn en formel som står först
eller sist i blocket, och då blir marginalen blockets egen. Sidans första och sista block har ingen marginal, så ingen
sida börjar med ett tomrum. Provboken har samma uppslag i boken och i kontrolläget och inga problem i kontrolläget på
1366×633, 1366×768 och 390×664.

---

## B — Figurtypen `bild`

**Behov.** Alla böcker behöver bildfiler (SVG och webp) som figurer. I dag kan motorn bara rita figurer från
`figurer.js`. Fysikens foton går via `bildpilar`, som kräver pilar.

**Förslag.** En inbyggd figur i **motorn** (bok.js), inte i `figurer.js`. Matematiken och Kemi kopierar bara bok.js och
bok.css, och `figurer.js` är 5 535 rader fysikfigurer.

```js
{ typ: 'figur', namn: 'bild', bild: 'img/m1-a1.svg', bredd: 440, hojd: 258, beskrivning: '…', bildtext: '…' }
```

- Ritas som `bildpilar` utan pilar: `<svg viewBox="0 0 440 {440·hojd/bredd}"><image href="…"/></svg>`. Höjden är känd
  innan bilden laddats, så brytningen blir rätt.
- `typ: 'figur'` gör att motorns regler gäller oförändrat: figuren står med stycket före, uppslagsregeln och 40 %-regeln, och figuren delas aldrig.
- **Maxhöjd 0,45 × sidhöjden** (som `bildpilar`, Joachim 2026-12-07), via ett data-attribut och en rad i bok.css.
- `beskrivning` krävs och blir `aria-label`. Saknas den, eller saknas `bredd`/`hojd`, rapporterar `?kontroll` det.
- Adressen räknas om för en bok från ett annat delkapitel med den befintliga `omBild` i `normalisera`, som redan läser `b.bild`.
- En bildfil som inte laddar anmäls (som `uppgiftsbild` gör).

**Att verifiera:** SVG och webp laddar från `file://` och från en server; figuren står på samma uppslag som stycket i
Chromebookens två mått; maxhöjden gäller; negativt prov med en fil som saknas.

---

## C — Omvandlaren och formatbeskrivningen till biblioteket (FÖRSLAG)

**Läget.** Strömformatet (källfilen med `# 📘 STANDARD`, `## Titel (numrerad, id: x)`, `*begrepp|grundform*`,
`[BILD …]`, `[FORMEL: …]`, `[EXEMPEL: …]`, `[RUTA: …]` …) beskrivs bara i huvudet på fysikens `verktyg/kap3-omvandlare.js`.
Samma fil innehåller både den generella tolkningen och fysikens egna saker: tabellen över texter med sökvägar,
fysikkapitlens tillägg (rutan "Så bläddrar du", länkblocken, "Vill du gå vidare?" ur `vidare-rutor.js`, `E_p`/`E_k`,
grundform vid stor bokstav) och kommentarhuvudena i de skrivna filerna.

**Förslaget.**

1. **`bokskal/omvandlare.js`**, en node-modul utan sökvägar och utan fysikinnehåll, lyfts ur `kap3-omvandlare.js`. Den
   ändras inte i sak.
   - `las(källtext, val)` ger `{ standard, enkel, fordjupning }` med avsnitten och blocken, plus en lista med fel.
     Tolkningen är exakt den som finns i dag.
   - `figurer(böcker, tabell)` lägger in figurerna efter sina `[BILD …]`-markeringar, som i dag. **Ett tillägg:** en
     posts `figurer` får vara en funktion av nivån (`niva => [...]`). Kemin behöver det, eftersom bildtexten skiljer
     mellan Standard och Enkel för samma figur. Fysikens tabeller (listor) fungerar som förut.
   - `skriv(avsnitt, huvud)` ger `Bok.niva(...)`-filens text, tecken för tecken som i dag.
   - **Bokens norm, i alla böcker (Joachim 2026-12-07):** rutan "Så bläddrar du" sist i Inledningen och länkblocken
     (Öva, Självskattning, Elevboken) läggs alltid till av modulen. De är inget val per bok.
   - Fysikens egna tillägg ("Vill du gå vidare?", index `E_p`/`E_k`, grundform vid stor bokstav) är val som
     konsumenten slår på. Modulen innehåller mekanismen, konsumenten bestämmer innehållet.
   - **En nivå får saknas (Joachim 2026-12-07, kemitillägget §3).** En nivå som inte finns i källan blir en tom fil,
     `Bok.niva('fordjupning', { avsnitt: [] });`, och boken visar den som "kommer", som bokformatet redan gör.
2. **`bokskal/FORMAT.md`** blir strömformatets beskrivning, flyttad ur kommentarhuvudet, med vad varje märkning blir för
   block. Det är den beskrivning texterna skrivs efter, i alla böcker.
3. **Fysikens `verktyg/kap3-omvandlare.js`** blir en tunn konsument: tabellen över texter, `vidare-rutor.js`,
   kommentarhuvudena och anropen till modulen.
4. **Kemi** får ingen egen omvandlare. Kemi har bara en konsument på samma sätt: en tabell över texterna, kemins
   figurtabeller med `bild` och vilka tillägg kemi använder.
5. **Kopian (Joachim 2026-12-07):** `omvandlare.js` och `FORMAT.md` ligger i `js/bok/` bredvid bok.js, med md5 i samma
   `KALLA.md` och samma grind. En KALLA och en grind. De serveras men används inte av sidan.

**Mottagningskrav för C.** Fysiken har ett utmapp-läge (`node verktyg/kap3-omvandlare.js --text X <utmapp>`). Alla texter
i tabellen (28 texter, källorna i kapitel 2 och 3) skrivs med den gamla och den nya omvandlaren till var sin tom mapp och
ska bli **byte-identiska**. `verktyg/ordagrant.js` ska vara grön. (Den första versionen av beställningen sa 30 texter. Det
var en felräkning: tabellen har 28.)

**Utanför förslaget:** `kap1-omvandlare.js`, `nasta-steg-omvandlare.js` och `iv-dd-omvandlare.js`. Det är fysikens äldre
omvandlare för innehåll som redan är skrivet. De lämnas orörda.

**Joachims beslut (C), 2026-12-07:**

1. "Så bläddrar du" och länkblocken (Öva, Självskattning, Elevboken) är **bokens norm** i alla böcker, inte ett val per
   bok.
2. `omvandlare.js` ligger i `js/bok/` med resten av kopian. En KALLA och en grind.
3. En nivå som saknas i källan blir en tom fil och visas som "kommer". Kemin har inte alltid tre nivåer.

**Delkapitelsidan (Joachim 2026-12-07).** Den fungerar som fysikens i alla böcker: flikarna Föreläsning · Läs · Öva ·
Elevboken · Musikvideo, texterna A–D och nivåerna. En flik för **Podd** läggs till sist, efter Musikvideo. Den är tonad och
"kommer" så länge den saknar adress. I mobilen får flikraden brytas på två rader, eftersom mobilen inte styr layouten.

---

## Ordning

1. A och B byggs i bokskalet (beslutade). C byggs efter godkännande.
2. Kemi kopierar bokskalet **en gång**, när A–C ligger i källan: `js/bok/` med `KALLA.md` och md5-grind (punkt 1), och
   `js/bok-kemi/` med patinan och MathJax-kroken.
3. Matematikens kopia är md5-låst och påverkas inte. Den kan byta till den nya versionen när matematiken vill.
