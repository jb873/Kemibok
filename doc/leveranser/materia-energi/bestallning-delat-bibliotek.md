# Beställning till det delade bokbiblioteket (bokskalet) — från Kemi, Materia D1

**Datum:** 2026-12-07 · **Från:** Kemiboken, arbetsordern Kap1-D1-A · **Beslut:** Joachim 2026-12-07 (svar på rapporten, punkt 2, 5, 6)

Det delade biblioteket är i dag Fysikbokens `bokskal/` (motorn fryst 2026-10-31, commit `0c26430`). Matematiken har en
byte-identisk kopia (`js/bok/`, md5 i `KALLA.md`), och Kemi får samma sorts kopia (punkt 1). Ändringarna nedan görs därför
**en gång, i källan**, och når böckerna som nya kopior med ny md5. Ingen bok får en egen variant.

| Del | Vad | Status |
|---|---|---|
| A | Kroken: mäta om efter typsättning (MathJax) | Beslutad, beställs |
| B | Figurtypen `bild` (bildfil som figur), maxhöjd 0,45 | Beslutad, beställs |
| C | Omvandlaren och formatbeskrivningen lyfts till biblioteket | **Förslag – godkänns innan fysikens filer rörs** |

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
självhostat som i dag (`js/mathjax/`, `js/mathjax-config.js`).

**Att verifiera i headless Chromium (V1, V12) innan kroken räknas som klar:**

1. En formel i ett stycke, i en punkt, i en bildtext och i en ruta renderas (ingen rå `\ce{` kvar i DOM).
2. Brytningen efter typsättning har inga sidor som svämmar över (`Bok.matSidor()` på båda Chromebookmåtten).
3. MathJax kan typsätta element som inte är inkopplade i dokumentet ännu (block på sidor som inte visas). Går det inte
   behöver kroken köras när elementet först hamnar i DOM. Det avgörs av provet, inte av antagande.
4. Motorns textbehandling (`inline()`) skadar inte TeX: understrecksregeln (`F_N` → index), hårda mellanslag mellan tal och
   enhet (`bindTal`) och begreppsmarkeringen `*…*`. Prov med `\(\ce{2 H2O}\)` och `\(1 \cdot 10^{-7}\) mol/dm³`.
5. Negativt prov: avregistrerad krok → formlerna står råa och kontrolläget rapporterar överfulla sidor.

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
   - Tilläggen ("Så bläddrar du", länkblocken, Vill du gå vidare, index, grundform) blir **val** som konsumenten slår på.
     Modulen innehåller mekanismen, konsumenten bestämmer innehållet.
2. **`bokskal/FORMAT.md`** blir strömformatets beskrivning, flyttad ur kommentarhuvudet, med vad varje märkning blir för
   block. Det är den beskrivning texterna skrivs efter, i alla böcker.
3. **Fysikens `verktyg/kap3-omvandlare.js`** blir en tunn konsument: tabellen över texter, `vidare-rutor.js`,
   kommentarhuvudena och anropen till modulen.
4. **Kemi** får ingen egen omvandlare. Kemi har bara en konsument på samma sätt: en tabell över texterna, kemins
   figurtabeller med `bild` och vilka tillägg kemi använder.
5. **Kopian:** `omvandlare.js` och `FORMAT.md` följer med i bokskalets kopia, med md5 i samma `KALLA.md` och samma grind.
   De ligger i `js/bok/` bredvid bok.js. De serveras men används inte av sidan. En kopia och en grind är enklare att hålla
   samman än två.

**Mottagningskrav för C.** Fysiken har ett utmapp-läge (`node verktyg/kap3-omvandlare.js --text X <utmapp>`). Alla texter
i tabellen (30 texter, kapitel 2 och 3) skrivs med den gamla och den nya omvandlaren till var sin tom mapp och ska
bli **byte-identiska**. `verktyg/ordagrant.js` ska vara grön.

**Utanför förslaget:** `kap1-omvandlare.js`, `nasta-steg-omvandlare.js` och `iv-dd-omvandlare.js`. Det är fysikens äldre
omvandlare för innehåll som redan är skrivet. De lämnas orörda.

**Frågor till Joachim (C):**

1. Är "Så bläddrar du" och länkblocken (Öva, Självskattning, Elevboken) **bokens norm**, alltså på som standard i alla
   böcker, eller fysikens val? Förslaget ovan gör dem till val som varje bok slår på.
2. Ska `omvandlare.js` ligga i `js/bok/` med resten av kopian (förslaget), eller i en egen mapp `verktyg/bok/` med en egen
   KALLA?

---

## Ordning

1. A och B byggs i bokskalet (beslutade). C byggs efter godkännande.
2. Kemi kopierar bokskalet **en gång**, när A–C ligger i källan: `js/bok/` med `KALLA.md` och md5-grind (punkt 1), och
   `js/bok-kemi/` med patinan och MathJax-kroken.
3. Matematikens kopia är md5-låst och påverkas inte. Den kan byta till den nya versionen när matematiken vill.
