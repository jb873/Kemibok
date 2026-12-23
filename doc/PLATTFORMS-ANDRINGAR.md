# Plattforms-ändringar — Alphaskolans lärplattform

> Pedagogisk arbetsdagbok. Här samlas observationer som *kan* påverka 
> plattformen — innan de blir formella ändringar. Förhindrar drift 
> mellan böcker och kapitel.

**Starta varje arbetsdag med att kolla 🔵-listan.** 
**Veckogenomgång:** söndagar (eller när 🔵-listan har 3-5 poster).

---

## Snabbreferens — tre typer av ändringar

| Typ | Vad | Hantering |
|---|---|---|
| **A** Innehåll | Texten i ett avsnitt, en bild, en faktaformulering | Fixa direkt. Gå vidare. Hör inte hemma här. |
| **B** Mönster | Hur en komponent ser ut eller fungerar (flikar, kort, navigation) | Lägg i 🔵-listan nedan. Ändra INTE direkt i boken. |
| **C** Plattform | Pedagogisk modell (trösklar, lägen, korttyper, kunskapskrav-modell) | Lägg i 🔵-listan nedan. Ändra INTE direkt i boken. |

**Tumregel:** Om upptäckten kan tänkas påverka *ett annat avsnitt eller en annan bok* → det är B eller C. Skriv ner.

---

## Statuskoder

| Symbol | Betydelse |
|---|---|
| 🔵 | Ny observation — att bedöma på nästa veckogenomgång |
| 🟡 | Beslutat — väntar på implementation |
| 🟢 | Implementerat i plattformsspec — väntar migration av befintliga böcker |
| ✅ | Klart överallt |
| ⏸️ | Pausat / skjutet framåt |
| ❌ | Förkastat efter övervägande |

---

## 🔵 Aktiv lista — att bedöma

| Datum | Typ | Var upptäckt | Observation | Förslag |
|---|---|---|---|---|
| | | | | |
| 2026-09-13 | C | Kemibok, Pages-förberedelse | localStorage-nycklarna (`geo-elev-svar-{delkapitel}`, `geo-flipcards-{avsnittsid}-…`, `geo-underdel-{delkapitel}-…`) saknar bok-id. Alla böcker ligger på samma origin (`jb873.github.io`), så ett delkapitel eller avsnitt med samma slug i två böcker blandar elevsvar. Ingen kollision idag. | Prefix per bok i plattformens JS (`elevbok.js`, `flipcards.js`, `avsnitt.js`, `egna-fragor.js`, `elevdata-overforing.js`). **Kandidat för 🟡** — kollisionen är känd och lösningen enkel. |

| 2026-09-13 | B | Kemibok, Öva-fliken | Öva-fliken har ett kemi-eget lager (`js/ova-arbetssatt.js`) med tre arbetssätt ovanpå orörd `flipcards.js`, plus ny komponent kortsvar (`js/kortsvar.js`, `js/kortsvar-gradering.js` portad ur matematikens provbyggare). Fristående kod utan kemiberoenden, placerad i kemi tills klassrummet visat om det fungerar. | Lyft till plattform om det håller (Historia/Geografi har samma behov: årtal, begrepp, flerval); annars kastas. |

| 2026-09-13 | B | Kemibok, avsnitt 3 C (flerradiga bildtexter) | `figcaption` i `.brodtext-bild` är centrerad (ärver `text-align:center`), kursiv, 0.9 rem och `--muted` (5.5:1 på paper – klarar AA). Över två rader hoppar vänsterkanten och texten blir svårläst; de tre dämpningarna (mindre, kursiv, ljusare) samverkar. Samma i Geografi och Historia. | **Kandidat för 🟡.** Rekommenderad lösning: `.brodtext-bild figcaption { display:inline-block; text-align:left; }` – enradiga bildtexter krymper till innehållet och centreras av figuren, flerradiga fyller bredden och vänsterställs; kursiven behålls. Färgen (`--muted`) ändras **inte**: kontrasten klarar kravet (5.5:1), och en mörkare bildtext suddar ut skillnaden mot brödtexten. Plattformsvärde – ändras i alla böcker samtidigt. |

| 2026-09-15 | B | Kemibok, Organisk kemi 1 Kolatomen (fotosyntesformeln) | `verktyg/lib-notation.js` (Unicode → mhchem, delad av alla kemins byggverktyg) har fått stöd för **märkt pil** `→[text]` → `\ce{->[text]}`, t.ex. `→[ljus]`; `arReaktion()` godtar den i fristående reaktionsrader så att de blir display-formler. Ombygge av alla 23 sidor i Syror och baser efter ändringen gav **noll diff**. | Konventionen `→[etikett]` i leveranser dokumenteras i KEMI-TILLAGG §1 vid nästa revision; samma skrivsätt kan användas för andra reaktionsvillkor (värme, katalysator). |

| 2026-09-15 | B | Kemibok, Organisk kemi 1 Kolatomen (djupdykningen Diamanten) | `verktyg/bygg-djupdykning.js` (delad byggkod för alla kemins djupdykningar) sätter nu **tusentalsgrupper** (`1 200`, `100 000`, Avogadros tal) med `&nbsp;` så att de inte bryts över radslut – tidigare kunde "1" och "200" hamna på olika rader. Byggaren tar också kapitlet ur konfigurationen, tolkar `##`-rubriker, punktlistor och `---`, och sätter den avslutande rubriken *Om du vill veta mer* som h3. Ombygge av Syror och basers tretton djupdykningar: **identiska frånsett `&nbsp;`** (tre sidor berörda: starka-och-svaga, mol, ph-och-mol). | Samma regel bör gälla brödtext i avsnittssidorna (`bygg-avsnitt.js`) och i andra böcker – kandidat för plattformens byggverktyg när de delas. |

| 2026-09-16 | B | Kemibok, Kolväten (kortsvar, arbetsorder 7) | **Tyst parserfel i `verktyg/bygg-kortsvar.js`** (delad byggkod för alla kemins kortsvar): i tabellformen svalde sista `**Flerval N:**`-raden den efterföljande `**Tolerans N:**`-raden, så Syror avsnitt 5 fråga 12 hade ett fjärde svarsalternativ som löd *"Salt löses i vatten **Tolerans 6:** 1 (beslut 2026-09-13: …)"*. Ingen byggvarning, inget konsolfel – en elev fick ett obegripligt alternativ utan att någon märkte det. Upptäckt av en slump vid sökning efter fetstilsmarkörer i Kolvätens kortsvar. Rättat (Tolerans-raden avslutar nu Flerval-blocket); alla 26 kortsvarsfiler i Syror och baser ombyggda, **bara den filen ändrades**. Samtidigt: kortsvar.js sätter frågetext som `textContent`, så `**fet**` i leveransen syntes som asterisker (Kolatomen 1, Kolväten 1) – byggaren tar nu bort markörerna. | Byggverktygen saknar en kontroll som fångar sådant: ett svarsalternativ som innehåller `**`, `Tolerans`, `Flerval` eller är påfallande långt borde stoppa bygget. Kandidat för en generell "leveransrest"-kontroll i alla kemins byggare (kortsvar, flipcards, avsnitt). |
| 2026-09-18 | B | Kemibok, Alkoholer (kortsvar, Öva-ordern) | `js/kortsvar-gradering.js` (delad rättningsmotor för alla kemins kortsvar) godtar nu en **lista med exakt godkända värden** för typen `tal` (`svar: [15, 12]`, i leveransen `S: 15 | 12`); facit visar det första. Behövdes när texten säger "ungefär tolv till femton procent" – en tolerans hade också godkänt 18. Samma dag byttes Organiska syror och estrars fråga 15 (fem till sex procent) från tolerans ±1 till listan `6 | 5`, som annars hade godkänt 7. `verktyg/bygg-kortsvar.js` läser listan, självtestet rättar mot första värdet. | Regeln återkommer varje gång en text anger ett intervall. Bör följa med om graderaren lyfts till plattform. |

*(Tom rad ovan är till för nya poster — fyll på underifrån)*

### Exempel på hur en post fylls i:

| Datum | Typ | Var upptäckt | Observation | Förslag |
|---|---|---|---|---|
| 2026-06-15 | C | Demografi-pilot, klassrum | 15 ord + nyckelord = för högt tröskel. Eleverna skrev korrekt men "fel" ord, blev blockerade. | 8 ord, inga nyckelord, dynamisk upplåsning |

---

## 🟡 Beslutat — väntar implementation

| Datum | Beslut | Påverkar | Status |
|---|---|---|---|
| 2026-12-07 | Bokskalet får kroken `Bok.typsattning(fn)`: motorn mäter om efter MathJax. Inga `<sub>`-formler. | Alla böcker i bokformatet; Kemi först (Materia D1 text B) | Beställd: `doc/leveranser/materia-energi/bestallning-delat-bibliotek.md` del A |
| 2026-12-07 | Figurtypen `bild` (bildfil som figur, maxhöjd 0,45 som `bildpilar`) läggs i det delade biblioteket, inte i ett ämne | Alla böcker i bokformatet | Beställd: samma dokument, del B |
| 2026-12-07 | Omvandlaren och strömformatets beskrivning lyfts till det delade biblioteket (kopia + md5 som bok.js). Inget ämne får en egen variant av formatet | Fysik (blir konsument), Kemi, Matematik | Förslag i samma dokument, del C, väntar Joachims godkännande innan fysikens filer rörs |
| 2026-06-15 | Begreppsbank: 15→8 ord, inga nyckelord, dynamisk upplåsning | Demografi-pilot, alla framtida ämnen | Arbetsorder skickad till Code |
| 2026-06-14 | Föreläsning blir egen flik bredvid Läs | Geologi, alla framtida avsnitt | Väntar tills Geologi-innehåll klart |
| 2026-06-14 | Historia byter till plattformens fonter (Marcellus SC + EB Garamond) | Historiabok Projekt 4 (50 filer) | Väntar tills Medeltiden är klar som ny mall |
| 2026-06-14 | Historia använder kapitel→delkapitel→avsnitt-terminologi | Hela Historiaboken | Migreras med Projekt 4 |

---

## 🟢 Implementerat i spec — väntar migration

| Datum | Ändring | Spec-version | Migration kvar |
|---|---|---|---|
| 2026-12-23 | **En egen kopia av Samhällsbokens bokskal för Plugg inför slutprov** (Joachims beslut). Plugg byggs som Samhällsbokens *Inför slutprovet*, och komponenterna ska återanvändas exakt: flervalet, matchningen (para ihop), urvalet, temasidans inledning, boktiteln, det öppna svaret över hela uppslaget och Ladda ned PDF. De finns bara i Samhällsbokens kopia av motorn, inte i Fysikbokens som resten av Kemiboken använder (`js/bok/`). Kopian ligger i `js/bok-plugg/` och används bara av `kapitel/plugg/`. De andra böckerna i Kemiboken är orörda. `verktyg/bok-kalla-koll.js` prövar båda kopiorna mot sina md5-summor. | Kemibokens `js/bok-plugg/` = Samhällsboken `bokskal/` 1835a76, utan `figurer.js` (md5 i `js/bok-plugg/KALLA.md`) | **Plugg flyttas över till `js/bok/` när Fysikboken har tagit in Samhällsbokens tillägg** och bokskalet har kopierats till Kemiboken på nytt. Då byts sökvägarna i Plugg-sidornas `index.html` till `js/bok/`, grinden körs för Plugg, och `js/bok-plugg/` tas bort. |
| 2026-12-17 | **Kolonregeln i bokskalet** (Joachims beslut, upptäckt i Kemibokens Kolatomen). Ett stycke som slutar med kolon står på samma sida som det som följer, på samma sätt som bokskalet redan håller ihop ett stycke med sina formelblock, figurer och EXEMPEL-rader (samma grupp i `enheter`, samma undantag: gruppen delas om den inte ryms på en sida, eller om stycket annars lämnar sin sida under 40 %). Det gäller bara två fall: **en formel på egen rad** (ett stycke som bara är en formel, `\[…\]`): meningen följer med formeln, och figurerna efter formeln följer som efter vilket stycke som helst; **en numrerad lista** (`{typ: 'numrerad'}`, ett block): meningen står med listans första punkt, och det som står efter listan binds inte. Rubriker, punktlistor och vanliga stycken efter ett kolon följer som förut. I `bok.js`: tre nya konstanter efter `MED_STYCKET` (`FORMELRAD`, `kolonFoljer(p, fore)`, `medStycket(p, fore)`), och de används på tre ställen: `enheter` (gruppen), delningen av en grupp som inte ryms (`medStycket` i stället för `MED_STYCKET.includes`) och `regelkoll` (en formel eller lista efter kolon som står skild från meningen fast undantaget inte gäller är ett brott, så att grinden prövar regeln). Uppslagsregeln (`MED_UPPSLAG`) är inte ändrad. I Kemiboken: 21 av 71 kolonställen var skilda i något av grindens fyra lägen; 17 står nu ihop i alla lägen, 4 är kvar (listor direkt efter ett avsnitts början, där undantaget gäller), inga nya sidor under 40 %. | Bokskalet: Kemibokens `js/bok/bok.js` = Fysikboken `bokskal/bok.js` 8b2474e + kolonregeln (md5 i `js/bok/KALLA.md`) | **Fysikboken:** ta in ändringen i `bokskal/bok.js` (diffen mot 8b2474e i Kemibokens commit "Bokskalet: kolonregeln …") och kör grinden, som visar vad regeln flyttar i Fysikboken. Sedan kopieras bokskalet till Kemiboken på nytt (`js/bok/KALLA.md`). **Övriga böcker i bokformatet** får regeln med nästa kopia av bokskalet. |
| 2026-10-01 | **V14 — medlemskap garanterar inte mätning.** En sida i grindens lista måste ge minst en mätpunkt; noll blad/rader/ytor är rött, utom med ett dokumenterat skäl som grinden prövar. Komplement till V9 (som garanterar att sidan är i listan). Belagt: en sida kom in i nämnar-grindens lista, gav noll blad, fick ingen utskriven rad, och grinden slutade grön. Vakten tvingar fram valet mellan en **avsiktlig** nolla (skäl med bevis) och en **oavsiktlig** nolla (fynd att utreda) — förut var båda tyst gröna. | DELAD-BAS v1.4 | Byggd i matte (`verktyg/matpunkt.js`, inbyggd i fyra grindar). Byggs i övriga fyra ämnen. Två av mattens svep står utanför räckvidden med skäl i modulen, eftersom deras mätenhet inte är blad per sida. |
| 2026-10-01 | **Verifieringsreglerna utökade till V1–V13 + A1.** V11 en grind får inte ha en väg ut som hoppar mätningen · V12 kör den negativa verifieringen i exakt det läge grinden ska köras i · V13 mät aldrig något som beror på vem eller var provet körs. Alla tre belagda i matematikbygget samma dag de skrevs: V11 och V12 ur en grind som var grön för tre injicerade fel (`if(vs.length < 2) return`), V13 ur `document.fonts.check` som mäter maskinen i stället för sidan. **Regel före vakt** — vakterna byggs i en senare omgång; V12 kan inte vaktas mekaniskt och är disciplin. | DELAD-BAS v1.3 | V11 och V13 saknar vakt i alla fem repon. V13 är en skärpning av V3 och V4 och canoniseras som egen rad eftersom fånget är distinkt (miljöberoende) — går att vika in i V3/V4 i stället om det är att föredra. |
| 2026-10-01 | Verifieringsreglerna kanoniserade: tio verifieringsregler (V1–V10) + en arkitekturregel (A1) i KOMPONENTER DEL 6, med kolumnen *vad vaktar den* per ämne. Av de elva stod **en** nedskriven förut (V1, headless — som prosa i Kemis och Svenskas DEL 6; Geografi och Historia hade den inte). **V10, äkta oberoende slump med runs-test, fanns inte nedskriven någonstans.** Inget ersatt: headless-posten står kvar ordagrant och utökas. | DELAD-BAS v1.2 | Nio av elva rader är tomma i alla ämnen utom matte. Två grindar byggs nu i matte (ny sida in i grindarnas listor; runs-test på generatorernas slump) och saknar motsvarighet i övriga ämnen. Geografi, Historia och Svenska har inget verifieringsverktyg i repot alls. |
| 2026-06-15 | Plattformsspec för elevbok/begreppsbank/självskattning/elevdata | Lager 2-3 v0.1 | Geografi: harmoniseras till `as-`-prefix vid BEM-migration |

---

## ⏸️ Pausat / skjutet framåt

| Datum | Vad | Anledning |
|---|---|---|
| 2026-06-10 | Elevbok-stödläraren | Eleverna skriver i frågerutorna, inte i sammanfattning. Återupptas om elevbehov dyker upp. |
| 2026-06-14 | Dark mode | Vintageatlas-paletten är hela designens kärna. Bryts av dark mode. |
| 2026-06-14 | AI-stöd i läromedlet | Tills kostnadseffektiv lösning finns. |

---

## ✅ Klart överallt (för historik)

| Datum | Ändring |
|---|---|
| 2026-06-14 | Geografibokens palett kodifierad som plattformens Lager 1 |
| 2026-06-14 | Marcellus SC + EB Garamond låsta på plattformsnivå |
| 2026-06-14 | Geografi-piloten klar (6 avsnitt × 3 nivåer, 145 flipcards, 11 djupdykningar) |

---

## ❌ Förkastat

| Datum | Förslag | Anledning |
|---|---|---|
| | | |

---

## Veckogenomgång — söndag (eller när 🔵-listan har 3-5 poster)

**Tid:** ~30 minuter

**Steg:**

1. **Gå igenom 🔵-listan post för post.**
   - För varje: är det A (fel kategori — flytta ut)? B eller C (rätt)?
   - Bedöm pedagogiskt: är det rätt riktning?
   - Bedöm omfattning: är det en isolerad ändring eller pekar det på något större?

2. **Tre möjliga utfall per post:**
   - 🟡 **Godkänd** → flytta till 🟡-listan + skapa arbetsorder till ramverks-chatten
   - ❌ **Förkastad** → flytta till ❌-listan med kort motivering
   - 🔵 **Behöver mer underlag** → behåll i 🔵, anteckna vad som behöver utforskas först

3. **Granska 🟡-listan:**
   - Vilka kan släppas till implementation den här veckan?
   - Vilka väntar på något (t.ex. annan komponent klar)?
   - Finns det blockeringar att hantera?

4. **Granska 🟢-listan:**
   - Vilka migrationer ska göras den här veckan?
   - Behövs prioritering om kö växer?

5. **Reflektera över mönster:**
   - Dyker liknande observationer upp upprepade gånger?
   - Då pekar de mot något större — kanske en arkitektur-ändring snarare än enskild komponent.

**När det är klart:** stäng filen, fortsätt arbeta tryggt vetande att inget glöms.

---

## Regler

**1. Ändra aldrig direkt i en bok när du upptäcker B eller C.**
Lägg i 🔵-listan. Geologi-kapitlet får ha sin ofullständighet en dag till.

**2. Innehållsproduktion-chatten lägger till i 🔵.**
Den ändrar aldrig plattformen själv.

**3. Ramverks-chatten är den som flyttar mellan listor.**
Veckogenomgång görs där.

**4. Code-chatten implementerar 🟡 och 🟢.**
Den uppdaterar inte den här filen — det gör ramverks-chatten efter Code rapporterat klart.

**5. När i tvivel — skriv ner.**
Hellre en post för mycket än en ändring som glöms.
