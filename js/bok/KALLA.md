# js/bok/ – kopia av Fysikbokens bokskal

Den här mappen är en **orörd kopia** av `bokskal/` i Fysikboken. Ändra ingenting här. Det som är kemins eget
(patinan och MathJax-kroken) ligger i `js/bok-kemi/`, och kemins omvandling av källtexterna i `verktyg/bygg-bok.js`.
En ändring i motorn görs i Fysikboken och kopieras hit på nytt, med ny källcommit och nya summor nedan.

- **Källa:** Fysikboken, `bokskal/`, commit `8b2474e110eb64fdc7d522668bc3a86281e2cfec`
  (2026-12-10, "Motorn: nivåknappen prövar nivån vid klicket, och ett andra Stäng backar inte ur delkapitlet"), som är
  pushad till origin/main.
- **Kopierad:** 2026-12-10, med `git archive 8b2474e bokskal`. Mot den förra kopian (355b068) är bara `bok.js` ändrad.
- **Inte kopierad:** `bokskal/figurer.js`, Fysikbokens egna fysikfigurer. Kemin ritar sina figurer som bildfiler
  (figurtypen `bild`).
- **Mottagningen i Fysikboken:** `bok-grind.js` med `--bara=ljud_och_ljus_repetition`, `--bara=rorelse_och_kraft`
  och `--bara=provbok`, en i taget, är grön enligt källcommiten. Hela grinden är inte körd.

## Summorna

`verktyg/bok-kalla-koll.js` kontrollerar att varje fil har summan nedan och att mappen inte har några andra filer
(utom den här och typsnittens licenser). Summorna är för filerna som de ligger i git: textfilerna med LF (radsluten
i arbetskopian räknas inte, eftersom git kan checka ut dem med CRLF), typsnitten byte för byte. De är desamma som
git-blobbarna i Fysikboken vid källcommiten.

| Fil | md5 |
|---|---|
| `FORMAT.md` | `9e2384348c6bc45343ab3dd03d3bb243` |
| `bok.css` | `f9f7c7de1e1dfe54ec9288adb07cf4ed` |
| `bok.js` | `d076a583f2647728d8b2340cc6db2f32` |
| `omvandlare.js` | `bd9b66ba0390a256b67ae502f4c86e9e` |
| `typsnitt/EBGaramond-wght.ttf` | `90a58d69f647565a751b7400d2493344` |
| `typsnitt/Marcellus-Regular.ttf` | `bb551feb34fe60fd58f9b5913dd05073` |
| `typsnitt/MarcellusSC-Regular.ttf` | `6c4b86cb0aeea480e0112d55752335c6` |
| `typsnitt/OFL_EBGaramond.txt` | `9166a25d533447579c7c3af6dc8e0bdb` |
| `typsnitt/OFL_Marcellus.txt` | `01a1cab828bd461d41adc5ca176b8217` |
| `typsnitt/OFL_MarcellusSC.txt` | `01a1cab828bd461d41adc5ca176b8217` |
