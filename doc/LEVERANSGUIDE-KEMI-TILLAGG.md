# Leveransguide — KEMI-TILLÄGG

> Ämnesspecifikt tillägg till `LEVERANSGUIDE-INNEHALL.md` v2.1.
> Läses **tillsammans med** huvuddokumentet, aldrig i stället för.
> Allt som inte står här följer huvuddokumentet oförändrat.

**Senast uppdaterad:** 2026-12-22 (v1.13)
**Gäller:** Kemibok
**Kräver:** `LEVERANSGUIDE-INNEHALL.md` v2.1 + `KOMPONENTER-INNEHALL.md` v1.0 (Kemi)

---

## Varför en egen fil i stället för ändringar i huvuddokumentet

Leveransguiden är **gemensam för alla böcker**. Ändras den för kemis skull driver böckerna
isär, vilket är precis vad plattformsdokumentationen finns för att hindra.

Kemi avviker på nio punkter. De ligger här, samlade, så att huvuddokumentet förblir orört
och skillnaderna är synliga på ett ställe.

---

## 1 — Formelkonvertering: obligatoriskt steg före leverans

Detta steg finns inte i något annat ämne.

### Joachim skriver Unicode, Claude konverterar

Joachim skriver formler i löptexten som han alltid gjort — fetstilt, Unicode:

```
H₃O⁺ + OH⁻ → 2 H₂O
```

Claude konverterar vid bearbetning till `\ce{}`:

```
\ce{H3O+ + OH- -> 2 H2O}
```

Fullständiga regler i `KOMPONENTER-INNEHALL.md` DEL 8.

### Tre sorters notation — blanda inte ihop

| Sort | Exempel | Åtgärd |
|---|---|---|
| Reaktion/jon | H₃O⁺ + OH⁻ → 2 H₂O | → `\ce{...}` |
| Matematiskt uttryck | 1 · 10⁻⁷ mol/dm³ | → vanlig MathJax |
| Enhet i löptext | mol/dm³, °C, pH 7 | **lämnas som Unicode** |

### Kontroll före varje leverans till Code

Sök igenom texten efter: **₀₁₂₃₄₅₆₇₈₉ ⁺ ⁻ →**

Varje träff ska ligga inuti `\ce{}` eller `\(...\)`, eller vara en enhet i löptext. Inget annat.

> ⚠️ **Ingen text går vidare till Code med Unicode-formler kvar.** Renderas de inte ser texten
> *nästan* rätt ut — den upptäcks inte i granskning, utan i klassrummet.

### Radbrytning: formeln och skiljetecknet hålls ihop

En formel i löptexten som följs direkt av skiljetecken (`. , : ;`) bryts aldrig mellan formeln och tecknet. Punkten
efter H₂O hamnar alltså inte ensam på nästa rad. Bokbygget (`verktyg/bygg-bok.js`) sätter ett osynligt
ordskarvstecken (U+2060) mellan formeln och tecknet, i löptexten och i bildtexterna, på samma sätt som för
bindestrecket i ändelser och namn (-ol, 2-propanol). Källtexten skrivs som vanligt; inget behöver markeras
(Joachim 2026-12-20). Regeln gäller läs-sidorna som bokbygget gör, i Materia och Organisk kemi. De äldre
handskrivna sidorna (Syror och baser, Livets molekyler) har den inte.

**I webbläsaren (2026-12-21):** formeln ritas som ett eget block, och då räcker inte ordskarvstecknet. Kemins
bokskript (`js/bok-kemi/bok-kemi.js`) lägger därför formeln och skiljetecknet efter den i ett gemensamt element
(`formel-ihop`, `white-space: nowrap` i `js/bok-kemi/bok-kemi.css`) när formeln har ritats. `js/bok/` är orörd.
Kontrollerat i C Estrar, Enkel s. 4: H₂O och punkten flyttar till nästa rad tillsammans.

---

## 2 — Flipcards: bara begreppskort

Kemins flipcards består bara av begreppskort, med nivån `grundlaggande` eller `fordjupning` (Joachim 2026-12-19).

- Grundläggande är begrepp som står i Standard och Enkel.
- Fördjupning är begrepp som bara står i Fördjupning.
- Korten bygger på begreppen som är markerade i texterna och på begrepp som elevboken frågar efter.
- Modellkort och formelkort används inte.

Öva-sidan väntar på ett gemensamt utförande för flipcards och de NP-liknande frågorna. Den utformas en gång för hela
boken, Materia inräknad, när frågeformatet är klart (Joachim 2026-12-19). Till dess står Öva som ”kommer” i
delkapitlen i bokskalet.

---

## 3 — Fördjupningsnivån: kan saknas, och är något annat

Fullständig beskrivning i `KOMPONENTER-INNEHALL.md` DEL 2.4. För leveransen:

### Fördjupning är inte obligatorisk i kemi

Ett avsnitt är **levererbart och publicerbart utan fördjupningstext.** Där standardmodellen
håller hela vägen finns ingen sannare modell att ge.

Detta bryter mot huvuddokumentets leveransordning (Fas 2, punkt 6), där Enkel och Fördjupning
produceras tillsammans när Standard godkänts. **I kemi produceras Enkel direkt; fördjupningen
kommer separat, efter att Joachim undervisat avsnittet.**

### Fördjupningen är en sannare modell, inte mer nyans

| Standardnivå | Fördjupning |
|---|---|
| Syra avger vätejoner | Protonöverföring |
| Elektronskal | Orbitaler |
| Bindning som streck | Elektronpar som delas ojämnt |

Syfte: gymnasieförberedande, mot teknik och natur.

### Modellplacering — obligatoriskt

En fördjupning som byter modell **måste säga det uttryckligen** och säga varför den enklare
modellen inte var fel. Annars läser eleven två nivåer som motsäger varandra och drar slutsatsen
att någon av dem ljuger.

### Två ingångar

**Beställd** (Joachim ser ett behov i klassrummet) eller **föreslagen** (Claude ser att
standardtexten vilar på en modell som bara räcker en bit).

**Claude föreslår, Joachim avgör.** Claude skriver aldrig en fördjupning självsvåldigt.

### Röst

Fördjupningen är **Joachims röst** när han skrivit den — till skillnad från i historia, där den
var Claudes produkt ur standardtexten. Claude stryker, stramar åt, fångar kemiska fel,
konverterar formler. Skriver aldrig om meningar för att de låter bättre.

---

## 4 — Bilder: tre sorter, och bild i fördjupning

### Kemi har bild på fördjupningsnivå

Övriga ämnen har det inte. Skälet: i kemi är referenten **osynlig**. Bilden ersätter inte
analys — den ger analysen ett objekt att handla om.

Detta är en dokumenterad splittring av en tidigare delad regel. Se
`KOMPONENTER-INNEHALL.md` DEL 3.4.

### Tre sorter, olika regler

| Sort | Nivåer | Klass |
|---|---|---|
| **Strukturformel** (kolkedjor, ringar) | Alla, inkl. fördjupning | `strukturformel` |
| **Modellbild** (partikelnivå, elektroner, förlopp) | Alla, inkl. fördjupning | `brodtext-bild` |
| **Illustration** (foto, labbuppställning) | Enkel + Standard | `brodtext-bild` |

Strukturformler är **notation, inte illustration** — de skapas som bilder av tekniska skäl, inte
för att förenkla. Code ritar aldrig kolkedjor.

### Färgkonvention — gäller alla bilder med atomer

Atomer har **samma färg genom hela boken**, CPK-grund. Tabell i `KOMPONENTER-INNEHALL.md` DEL 9.
Plocka de rader som gäller och klistra in i prompten.

Ingen gemensam promptmall — bilderna promptas individuellt.

### Figurtext: minst 12 px på sidan vid 1366×768

All text i en figur, även atombokstäverna i strukturformler, ska bli **minst 12 px på sidan** vid 1366×768
(Joachim 2026-12-21). Det som räknas är storleken på skärmen, inte i SVG-filen:

- Bokens spalt är 493 px bred vid 1366×768, och en figur får vara högst 338 px hög (45 % av sidans höjd).
- Skalan blir k = min(493 / bredd, 338 / höjd), där bredd och höjd är figurens viewBox. Texten på sidan är
  k × font-size. För 12 px krävs font-size ≥ 12 / k.
- Nedsänkta och upphöjda tecken (index och laddningar) skrivs i em (0,7em) och räknas inte för sig; de följer
  texten de sitter i.
- En bred eller hög figur blir liten på sidan. Ställ hellre delarna under varandra, eller dela figuren i två med var
  sin markör, än att krympa texten.

`textKrav` i `verktyg/lib-svg-bokstav.js` räknar ut kravet för varje figur, höjer för liten text till gränsen och
beskär figuren till innehållet. Generatorerna för Syror och estrar och Livets molekyler anropar den efter sista figuren.
Sedan 2026-12-22 anropar också generatorerna för Kolatomen, Kolväten, Fossila bränslen och Alkoholer den, och alla figurer i
Organisk kemi som står i boken uppfyller kravet (öppen punkt nr 11 löst). Figurer med en skalad grupp (`scale(…)`) räknas med
skalan: textKrav ser bara font-size, så en nerskalad molekyl ritas i full storlek i stället (k2-b4 är skalad 0,8 och klarar ändå 12 px).

---

## 5 — Djupdykningar: färre än i historia

Huvuddokumentets riktmärke är 1–3 per avsnitt. **Kemi: 0–2, ofta noll.**

Djupdykningar föddes ur historias "frågor utan enkla svar". Kemi har färre sådana, och det som i
historia blivit en djupdykning blir i kemi oftare en **fördjupning**.

**Gränsen mot fördjupning.** Fördjupningen ger en **sannare modell** av det standardtexten beskrev —
den svarar på *hur det egentligen fungerar*. Djupdykningen ger **berättelsen och konsekvenserna** —
den svarar på *vad det betyder i världen*. Samma fenomen kan därför förekomma på båda ställena utan
att bli upprepning.

---

## 6 — Matris: verbval för kemi

Huvuddokumentets tre kanoniska verb gäller oförändrat (`Kan beskriva` / `Kan redogöra för` /
`Kan förklara`), liksom regeln att gruppera 3–4 begrepp per moment.

Kemispecifik anmärkning: moment som handlar om **formler och mängdförhållanden** hör till
`kategori: "fardighet"`, inte `"begrepp"` — eleven ska kunna göra något, inte bara förklara ett
ord.

✅ `"Kan balansera enkla reaktionsformler"` → `fardighet`
✅ `"Kan redogöra för begreppen syra, bas och neutralisation"` → `begrepp`

---

## 7 — Enkelnivån i kemi: uppackad, inte kortad

Detta är kemins största avvikelse från DELAD-basen när det gäller textproduktion, och den beror
på ämnets natur.

### Varför kemi är annorlunda

I historia och geografi går Enkel att göra kortare än Standard. Man tar bort nyanser, resonemang
och undantag, och kärnan står kvar.

I kemi finns sällan nyanser att ta bort. "Antalet protoner bestämmer atomslaget" är redan minimal
— stryker man något försvinner en definition eleven behöver. Texten är tydlig fakta, och det är
precis den fakta eleven ska förstå.

**Enkel i kemi är därför inte kortare. Den är långsammare.** Samma innehåll, men med fler steg
emellan.

Det betyder att **Enkel ofta är kemins längsta nivå**. Leveransguidens spann (Enkel 250–400,
kortast av nivåerna) gäller inte här. Räkna med 400–700 ord per underdel, och låt innehållet
avgöra.

### Fyra tekniker

**Tal i stället för regler.** Standard säger "antalet protoner bestämmer atomslaget". Enkel säger
"1 proton är väte, 6 är kol, 8 är syre — alltid".

**Ett begrepp per stycke.** Laddning, repellera, attrahera och neutral introduceras i fyra
separata steg i stället för i ett.

**Frågan ställs innan den besvaras.** "Varför flyger inte kärnan isär?" får en egen rubrik, så att
eleven hinner undra innan svaret kommer.

**Något att haka upp det på.** Magneter för laddningar. En miljon atomer tunnare än ett hårstrå.

---

### 7.1 Formregel: stycken, inte rader

**Detta är en hård regel och den bryts lätt.**

Enkel brödtext skrivs i **sammanhållna stycken om tre till fem meningar**. Meningar som hör ihop
står i samma stycke.

Rubriker används för att orientera läsaren, inte för att bryta upp texten.

#### Varför regeln finns

Enkelnivån frestar till korta rader. Det *ser* lättläst ut — mycket luft, korta enheter, snabbt
att skanna. Men effekten blir motsatt: en text där varje mening står för sig läser som en
punktlista utan punkter, och den blir hackig snarare än lugn. Det bryter dessutom mot DELAD-basens
regel att Enkel ska vara löpande prosa utan punktlistor i brödtexten.

Luft hjälper. Radbrytning mellan meningar som hör ihop gör det inte.

#### Exempel

❌ **Fel — rader:**

> Protoner och elektroner har något som kallas elektrisk laddning.
>
> Protonerna är positiva. Vi skriver det med ett plustecken: **+**
>
> Elektronerna är negativa. Vi skriver det med ett minustecken: **−**
>
> Neutronerna har ingen laddning alls. De är neutrala — det är därifrån namnet kommer.

✅ **Rätt — stycke:**

> Protoner och elektroner har något som kallas **elektrisk laddning**. Protonerna är positiva, och
> vi skriver det med ett plustecken. Elektronerna är negativa, och de skrivs med ett minustecken.
> Neutronerna har ingen laddning alls — de är neutrala, och det är därifrån namnet kommer.

Samma information, samma ordning, samma begrepp. Skillnaden är att det andra går att läsa.

#### Kontroll före leverans

Gå igenom varje Enkel-text och räkna meningar per stycke. Finns stycken med **en enda mening**
som inte är en avsiktlig markering — slå ihop dem med det som hör till.

Undantaget är en mening som *ska* stå ensam för att den bär avsnittets kärna, till exempel:

> Nu kommer det viktigaste i hela avsnittet: **det är antalet protoner som bestämmer vilket ämne
> atomen är.**

Ett sådant per underdel, inte fler.

**Formregeln gäller Enkel brödtext, inte djupdykningar.** Djupdykningar är berättande texter där
enmeningsstycken kan bära rytm. Kontrollen ska rapportera dem men inte flagga dem som fel.

---

### 7.2 Röst och ägarskap på Enkel

Enkel-texten är **Claudes produkt** ur Joachims standardtext. Till skillnad från Standard och
Fördjupning, som är Joachims röst, skrivs Enkel av Claude och granskas av Joachim.

Det betyder att Claude får omformulera fritt — men inte lägga till sakinnehåll som inte finns i
standardtexten. Uppackning betyder fler steg genom samma material, inte nytt material.

---

## 8 — Kortsvar: utgår

Kortsvar utgår (Joachim 2026-12-19). Det de prövade läggs i egna NP-liknande frågor per delkapitel.

---

## 9 — Citattecken: svenska ”…”, aldrig raka "…"

Joachim 2026-12-11. **Alla källtexter använder svenska citattecken ”…”** – samma tecken före och efter, som i
svensk typografi. Raka citattecken "…" används aldrig, varken i löptext, rubriker, punkter, rader eller bildtexter.

```
Plus betyder ”och”, och pilen betyder ”reagerar och bildar”.
```

Regeln gäller det eleven läser. Huvudets metadatarader (`# …` överst i källfilen) och kommentarer
(`[BILD …]`) räknas inte.

### Kontroll före varje leverans till Code

Sök igenom texten efter **"**. Varje träff i elevtexten ska bli ”.

**Vad vaktar den:** `verktyg/bygg-bok.js` varnar för varje block med raka citattecken i det eleven läser, också
bildtexterna ur `verktyg/bok-figurtexter.js` (en varning per block och en summa sist; bygget skriver ändå, och
`--koll` ändrar inte slutkod för det). Grinden (`verktyg/bok-grind-kemi.js`) har ingen egen kontroll: den kör
Fysikbokens grind, och tecknet är en kemiregel. Se också `KOMPONENTER-INNEHALL.md` DEL 2.5.

---

## 10 — Grindar och skärmbilder: kontrollera ledigt minne först

Joachim 2026-12-19, efter att datorn låst sig två gånger med fullt minne. Gränserna ändrade 2026-12-20, eftersom
datorn inte får mer än cirka 3,2 GB ledigt ens med allt stängt. Gäller Code i alla kemiordrar.

- **Före varje grind och varje skärmbildskörning:** kontrollera att minst 2,5 GB minne är ledigt. Är det mindre:
  starta inte, utan säg till Joachim.
- **En webbläsare i taget, en sida i taget.** Körningen öppnar bara en webbläsare och bara en sida åt gången, och
  stänger webbläsaren efteråt. Kör en grind i taget och ingen skärmbildskörning samtidigt.
- **Ingen annan session samtidigt.** Starta inte när en annan session kör en grind eller en webbläsare.
- **Under körningen:** sjunker ledigt minne under 1,5 GB, avbryt körningen och rapportera till Joachim.
- **Efteråt:** stäng alla webbläsare som körningen startade (headless Chrome och Chromium) och kontrollera att inga
  finns kvar. Stäng bara det du själv har startat.
- **Inga köskript.** Grinden körs direkt när laddaren sitter i och minnet räcker, inte via skript som väntar i
  bakgrunden.
- **Underagenter:** varje uppdrag till en underagent som kan starta en webbläsare (rendering, skärmbilder, grind)
  ska innehålla minnesregeln uttryckligen: kontrollera ledigt minne först och avstå under 2,5 GB ledigt, en
  webbläsare och en sida i taget, avbryt under 1,5 GB, och stäng webbläsaren efteråt (Joachim 2026-12-20).

---

## 11 — Begreppsbanken: centrala begrepp repeteras mellan kapitlen

Joachim 2026-12-20. Ersätter för kemin regeln från 2026-09-15 (”lägg inte in en andra version”).

- **Mellan kapitel är dubbletter tillåtna.** Varje kapitels begreppsbank innehåller alla grundläggande begrepp som har
  kort i kapitlets delkapitel, också när samma begrepp finns i ett annat kapitels bank. Centrala begrepp ska repeteras.
- **Inom ett kapitel finns varje begrepp en gång.** Har två delkapitel kort för samma begrepp, går begreppet till banken
  från det delkapitel som äger det. Det andra delkapitlet utesluter det (`bank.uteslut` i `verktyg/bygg-avsnitt-konfig.js`).
- **Dubblettkontrollen** före varje ny bank gäller därför bara det egna kapitlet.
- Syror och basers bank ändras inte nu. Den följer regeln när kapitlet förs över till bokformatet.

---

## Öppna punkter — Code inventerar och rapporterar

Bygg ingenting på gissningar. Rapportera först, invänta godkännande.

| # | Fråga | Varför den är öppen |
|---|---|---|
| 1 | Behöver kemi `avsnittslista.json` alls? | Den driver Historias sticky tidslinje-header. Kemi har ingen sådan header. Om filen ändå krävs av annan JS: `ar`-fältet passar inte kemi — samma öppna fråga som Geografi har (huvuddokumentet DEL 7 föreslår `underrubrik`). |
| 2 | Tom array eller utelämnad sektion för `redogorelsekort`? | Vad `flipcards.js` faktiskt tål. |
| 3 | Tillåter flipcards-fälten HTML? | Avgör om `\ce{}` kan användas på kort. |
| 4 | MathJax: självhostad + mhchem + omkörning efter flipcards | `KOMPONENTER-INNEHALL.md` DEL 8.5. Verifieras i headless Chromium på både löptextformel och kortformel. |
| 5 | Disabled nivåknapp när fördjupning saknas | Nytt plattformsbeteende. Knappen får inte leda till tom vit yta. |
| 6 | `faktaruta` — CSS byggs och verifieras | Kemins enda helt nya komponent. `KOMPONENTER-INNEHALL.md` DEL 4.6. |
| 7 | Exakt `kallfil`-sökväg i kemis fyra-nivåers struktur | Geografis exempel är skrivet för platt struktur. |
| 8 | Syror och baser: begreppsbankens förklaring av *katalysator* (försurning avsnitt 3) beskriver bilens katalysator, inte begreppet | Rättas när Syror och baser förs över till bokformatet (Joachim 2026-12-19). |
| 9 | ~~Livets molekyler: alla tolv figurer (k6-m1 – k6-m12) har för liten text på sidan~~ | Löst 2026-12-21 (arbetsordern Kap2-D6-A-F): alla figurer omritade, minsta text på sidan 12,2 px; k6-m3 och k6-m7 delade i två (k6-m3b, k6-m7b), som k5-l9. |
| 10 | ~~Formel följd av skiljetecken bryts i webbläsaren~~ | Löst 2026-12-21 i `js/bok-kemi/bok-kemi.js` (§1). |
| 11 | ~~Figurer i Organisk kemi under 12 px på sidan (§4), uppmätta 2026-12-21.~~ Kolatomen: k1-a4, a8, a9. Kolväten: k2-b1, b2, b3, b4, b6, b7, c1, c2, c3, d1, d2, d3. Fossila bränslen: k3-e1, e3, f1, f2, f3, g1, g2, h1, h2, h3, j1, j2. Alkoholer: k4-k1 – k4-k9 (alla nio). | Minsta text på sidan 5,5–11,4 px; de flesta behöver font-size 18,5–22 i SVG-filen. Löst 2026-12-22 (Joachims order): textKrav i alla fyra generatorerna, bokstavsstilens teckengrad 22, och figurer som inte tålde större text omställda (delarna under varandra, två rader text, k2-b4 i 2 × 2, k3-f3 och k4-k8 utan nerskalning). Livets molekyler (k6) uppfyllde kravet redan; k6-m11, k1-a10, k3-e2 och k3-j3 står inte i boken. |

---

## Revisionshistorik

- **v1.13 (2026-12-22):** §4 – generatorerna för Kolatomen, Kolväten, Fossila bränslen och Alkoholer anropar också `textKrav`,
  och figurerna där uppfyller 12 px-kravet. Öppna punkter: nr 11 löst.
- **v1.12 (2026-12-21):** §4 – beräkningen av 12 px-kravet flyttad till `textKrav` i `verktyg/lib-svg-bokstav.js`, som
  också Livets molekyler använder. Öppna punkter: nr 9 löst (Livets molekyler omritad), nr 11 utan Livets molekyler.
- **v1.11 (2026-12-21):** §1 – formeln och skiljetecknet hålls ihop i webbläsaren av `js/bok-kemi/bok-kemi.js`
  (öppen punkt nr 10 löst). §4 – nytt krav: all figurtext, även atombokstäverna, minst 12 px på sidan vid 1366×768
  (Joachim 2026-12-21). Öppna punkter: nr 9 utvidgad till alla figurer i Livets molekyler, ny nr 11 (figurer i Organisk
  kemi under 12 px).
- **v1.10 (2026-12-20):** §1 – en formel följd av skiljetecken (. , : ;) bryts inte mellan formeln och tecknet;
  bokbygget håller ihop dem med ett ordskarvstecken, som bindestrecksregeln (Joachim 2026-12-20). Öppna punkter: nr 9
  (k6-m3 och k6-m7 i Livets molekyler har för liten text på sidan, som k5-l9 hade) och nr 10 (ordskarvstecknet räcker
  inte i webbläsaren).
- **v1.9 (2026-12-20):** §10 – nya gränser: starta vid minst 2,5 GB ledigt, avbryt och rapportera under 1,5 GB.
  En webbläsare och en sida i taget, ingen annan sessions grind eller webbläsare samtidigt (Joachim 2026-12-20).
- **v1.8 (2026-12-20):** §10 – varje uppdrag till en underagent ska innehålla minnesregeln uttryckligen (avstå
  under 4 GB ledigt, stäng webbläsaren efteråt), efter att en underagent renderade figurer med 3,77 GB ledigt.
- **v1.7 (2026-12-20):** §11 tillagt – dubbletter mellan kapitlens begreppsbanker är tillåtna, inom ett kapitel finns
  varje begrepp en gång (Joachim 2026-12-20). Ersätter regeln från 2026-09-15 för kemin.
- **v1.6 (2026-12-19):** §10 tillagt – kontrollera att minst 4 GB minne är ledigt före varje grind och
  skärmbildskörning, en körning i taget, stäng alla webbläsare efteråt, inga köskript (Joachim 2026-12-19).
- **v1.5 (2026-12-19):** §2 flipcards är bara begreppskort (grundläggande och fördjupning); modellkort och
  formelkort används inte. Öva-sidan väntar på ett gemensamt utförande för flipcards och NP-liknande frågor. §8 Kortsvar
  utgår (Joachim 2026-12-19). Den tidigare texten i §2 och §8 finns i git-historiken. Öppna punkter: nr 8
  (katalysator i Syror och basers begreppsbank).
- **v1.4 (2026-12-11):** §9 tillagt – svenska citattecken ”…” i alla källtexter, aldrig raka "…" (Joachim
  2026-12-11). `verktyg/bygg-bok.js` varnar för raka citattecken. 164 raka citattecken i tolv av läs-sidornas
  källfiler och en bildtext ersatta samma dag.
- **v1.3 (2026-09-13):** §5 gränsen mellan fördjupning (sannare modell, *hur*) och djupdykning
  (berättelse och konsekvenser, *vad det betyder*). §7.1 formregeln gäller Enkel brödtext, inte
  djupdykningar; kontrollen rapporterar enmeningsstycken där utan att flagga dem som fel.
- **v1.2 (2026-09-13):** §8 Kortsvar tillagt – leveransschema för Testa dig själv (fasta frågor
  med facit och obligatorisk förklaring), sex svarstyper, tolerans/enhet/alternativ.
- **v1.1 (2026-09-12):** §7 tillagt — Enkelnivån i kemi är uppackad, inte kortad, och skrivs i
  sammanhållna stycken om 3–5 meningar. Formregeln (§7.1) tillagd efter att levererade texter vid
  upprepade tillfällen glidit mot rad-per-mening, trots att principen var överenskommen.
- **v1.0 (2026-09-12):** Första versionen. Skriven som tillägg till gemensam LEVERANSGUIDE v2.1
  i stället för som egen fullständig guide, så att huvuddokumentet förblir delat mellan alla
  böcker. Sex avvikelser dokumenterade: formelkonvertering, två korttyper, fördjupning som
  frivillig och som sannare modell, bild i fördjupning, färre djupdykningar, verbval för formler.
