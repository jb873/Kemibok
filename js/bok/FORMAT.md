# Strömformatet — källfilen till en text i bokformatet

Delas av alla böcker (Joachim 2026-12-07). En källfil innehåller **en text på alla nivåer**. Bokskalets omvandlare
(`bokskal/omvandlare.js`) gör om den till en innehållsfil per nivå, `Bok.niva('<nivå>', { avsnitt: [...] })`. Ingen bok
har en egen variant av formatet. Det som är en boks eget står i bokens konsument (Fysik: `verktyg/kap3-omvandlare.js`).

## Filens delar

| Rad | Blir |
|---|---|
| `# 📘 STANDARD` · `# 📗 ENKEL` · `# 📕 FÖRDJUPNING` | börjar nivåns bok; allt till nästa sådan rad hör till nivån |
| `# FIGURER …` | resten av filen läses inte (bildspecar och liknande) |
| övriga `# …`-rader och `====`-rader | kommentarer, läses inte (huvudet överst: innehåll, version, avsnittens id) |

## Inne i en nivå

| Källan | Blir | Anmärkning |
|---|---|---|
| `## Titel (numrerad, id: x)` | ett numrerat avsnitt med id `x` | id: a–z, 0–9, `-` |
| `## Inledning (onumrerad)` · `## Sammanfattning (onumrerad)` | onumrerade avsnitt, id `inledning` / `sammanfattning` | ett annat onumrerat avsnitt behöver `, id: x` |
| `### Rubrik` | `{typ: 'rubrik'}` | |
| `Det här lär du dig:` | liten rubrik utan kolon, `{typ: 'underrubrik'}` | punkterna under den är en punktlista |
| `Det här repeterar du:` | som ovan, i repetitionstexter | bokens konsument slår på det |
| ett stycke (en rad, tom rad före och efter) | `{typ: 'text'}` | |
| rader i följd utan tom rad emellan | `{typ: 'rader'}`, var och en på sin rad | mellanled, uppställningar |
| `- punkt` (i följd) | `{typ: 'punkter'}` | |
| `1. punkt`, `2. …` (i följd) | `{typ: 'numrerad'}` | numreringen får inte hoppa |
| `[FORMEL: uttryck – förklaring]` · `[FORMEL: uttryck]` | `{typ: 'formel'}` | |
| `[EXEMPEL: rubrik]` + raderna under (till tom rad) | exempelruta "Exempel: rubrik" | |
| `[EXEMPEL: rubrik]` … `[/EXEMPEL]` | exempel i stycken (tomma rader inne i rutan) | sista raden börjar med `Svar:` |
| `[RUTA: rubrik]` + punkterna under | `{typ: 'ruta'}` | |
| `[BILD X: …]` | står kvar som kommentar; figuren läggs in efter den | figuren kommer ur bokens figurtabell (nedan) |
| någon annan `[…]`- eller `#`-rad | **fel**: okänd märkning | |

## Markering i texten

Textens enda markering: `*begrepp*` (betonat; länk till begreppslistan när den finns), `*böjd form|grundform*` när
begreppet står böjt, `[[täljare|nämnare]]` (bråk), `<sub>`/`<sup>` och index med understreck (`F_N`). Formler i kemi
skrivs `\(\ce{…}\)` och typsätts av bokens MathJax genom motorns krok `Bok.typsattning`. En formel på egen rad,
`\[\ce{…}\]`, står som ett eget stycke (som kemins `div.formel`). Den får 1em ovanför och under, men inte överst eller
underst på en sida (Joachim 2026-12-08). Motorn mäter marginalen som en del av blocket.

## Bokens norm — läggs till av omvandlaren i alla böcker

- rutan **"Så bläddrar du"** sist i Inledningen
- länkblocket **Öva · Självskattning** sist i det sista numrerade avsnittet
- länkblocket **Öva · Självskattning · Elevboken** sist i Sammanfattningen (motorn lägger till Musikvideo)

Varje nivå som finns i källan måste ha Inledning, minst ett numrerat avsnitt och Sammanfattning.

**En nivå får saknas** (Joachim 2026-12-07; kemins Fördjupning kan saknas, kemitillägget §3). Saknas nivåns rubrik i
källan, eller står rubriken utan text, blir nivån en tom fil, `Bok.niva('fordjupning', { avsnitt: [] });`, och boken
visar nivån som "kommer". En källa utan någon nivå alls är fel.

## Figurerna

Bokens konsument ger en tabell `[{ borjar: '[BILD A1:', figurer: [block, …] }]`. Varje block läggs in efter
markeringen på alla nivåer. Skiljer figuren mellan nivåerna (t.ex. bildtexten på Standard och Enkel) är `figurer` en
funktion av nivån: `figurer: niva => [...]`. En bildfil är figuren `bild`:

```js
{ typ: 'figur', namn: 'bild', bild: 'img/m1-a1.svg', bredd: 440, hojd: 258, beskrivning: '…', bildtext: '…' }
```
