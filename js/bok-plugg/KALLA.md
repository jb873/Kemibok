# js/bok-plugg/ – kopia av Samhällsbokens bokskal, bara för Plugg inför slutprov

Den här mappen är en **orörd kopia** av `bokskal/` i Samhällsboken (jb873/Samhallsbok). Ändra ingenting här. Den används
bara av sidorna i `kapitel/plugg/` (Joachims beslut 2026-12-23). Alla andra böcker i Kemiboken använder `js/bok/`,
kopian av Fysikbokens bokskal.

- **Varför en egen kopia:** Plugg inför slutprov byggs som Samhällsbokens *Inför slutprovet*, och komponenterna ska
  återanvändas exakt. Flervalet, matchningen (para ihop), urvalet, temasidans inledning, boktiteln, det öppna svaret
  över hela uppslaget och Ladda ned PDF finns bara i Samhällsbokens kopia av motorn, inte i Fysikbokens än.
- **Flytten:** när Fysikboken har tagit in Samhällsbokens tillägg flyttas Plugg över till `js/bok/` och den här mappen tas
  bort. Det står i `doc/PLATTFORMS-ANDRINGAR.md`.
- **Källa:** Samhällsboken, `bokskal/`, commit `1835a76ac54988b031238038d04f87e9f72f5d59` (2026-12-07, "Temasidorna: korten
  överst, inledningen efter dem"), som är den senaste ändringen i `bokskal/` på origin/main (1980cf5, 2026-12-23).
- **Kopierad:** 2026-12-23, med `git archive HEAD bokskal`.
- **Inte kopierad:** `bokskal/figurer.js`, Samhällsbokens egna figurer. Kemin ritar sina figurer som bildfiler, och
  uppgifternas bilder är uppgiftsbilder (`slag: 'bild'`).
- **Det kemi-egna** ligger utanför mappen: färgerna och MathJax-kroken i `js/bok-kemi/`, som i de andra böckerna.

## Rättningar i kopian

Kopian är orörd utom rättningarna här. Varje rättning ska göras likadant i Samhällsbokens `bokskal/bok.js`.

- **2026-12-29, strukturkoll (Joachims beslut):** länkarna i löptexten letades med `JSON.stringify(b)` på varje post. En
  övningsrad som redan ritats (kolumn-kryss, flerval, lucktext, matchning, urval) pekar via `grupp.rader[].d` tillbaka
  på sig själv, så kontrolläget kraschade (”Converting circular structure to JSON”) när sidan laddades med `?kontroll`
  och en adress som öppnar boken på ett uppslag med en sådan övning (grinden gör det). Rättning: `grupp` hoppas över,
  `JSON.stringify(b, (k, v) => k === 'grupp' ? undefined : v)`. Hittat med Öva M1 (kapitel/materia/…/ova/). Summan för
  `bok.js` nedan är efter rättningen.

## Kända fel, inte rättade

Fel som har hittats men inte rättas i kopian nu. De rättas i motorn tillsammans med Samhällsboken (Joachims beslut).

- **2026-12-29, lucktextens begreppsruta (hittat med Öva M3, färdighet 10):** ett ord i rutan tonas som använt när ett
  svar *börjar med* ordet (`givna.some(x => x === o || x.startsWith(o))`, `bok.js` rad 509). Skriver eleven CO2 tonas
  därför C, O och CO, fast bara CO2 är använt. Rättningen av svaren påverkas inte. Samma mönster finns i kontrollen av
  olika svar (`d.olika`, rad 410), som Öva M3 inte använder. Rättas: jämför hela ordet, inte början.

## Summorna

`verktyg/bok-kalla-koll.js` kontrollerar att varje fil har summan nedan och att mappen inte har några andra filer (utom
den här och typsnittens licenser). Summorna är för filerna som de ligger i git: textfilerna med LF, typsnitten byte för
byte. De är desamma som git-blobbarna i Samhällsboken vid källcommiten.

| Fil | md5 |
|---|---|
| `README.md` | `86cd20d67549e1a33c728ca9c68e2320` |
| `bok.css` | `650e1cd54a8e09f2a9da03789b4bf051` |
| `bok.js` | `e1c52d19ad4f89663a24ee725eb46eff` |
| `pdf/jspdf-LICENSE.txt` | `441d0386af7aeed67cf0643d3fcaff0b` |
| `pdf/jspdf.umd.min.js` | `5224faf1086ff46ffd69a46e0ce4cd13` |
| `pdf/pdf.js` | `8129cdbbe675dc3d7c703f04887d9e60` |
| `pdf/typsnitt-pdf.js` | `c5ffbe341c916bcc34ce930019c33e6e` |
| `typsnitt/EBGaramond-wght.ttf` | `90a58d69f647565a751b7400d2493344` |
| `typsnitt/Marcellus-Regular.ttf` | `bb551feb34fe60fd58f9b5913dd05073` |
| `typsnitt/MarcellusSC-Regular.ttf` | `6c4b86cb0aeea480e0112d55752335c6` |
| `typsnitt/OFL_EBGaramond.txt` | `9166a25d533447579c7c3af6dc8e0bdb` |
| `typsnitt/OFL_Marcellus.txt` | `01a1cab828bd461d41adc5ca176b8217` |
| `typsnitt/OFL_MarcellusSC.txt` | `01a1cab828bd461d41adc5ca176b8217` |
