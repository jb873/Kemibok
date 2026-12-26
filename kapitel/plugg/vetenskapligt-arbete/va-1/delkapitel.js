/* Plugg inför slutprov, Vetenskapligt arbete, temat: Undersöka, granska och argumentera. Skriven av verktyg/plugg-temasidor.js – ändra inte
 * här: ändra källan (doc/leveranser/plugg/) eller verktyget och kör det igen.
 * Temasidan byggs som Samhällsbokens Inför slutprovet (arbetsordern Plugg-Materia 2026-12-23): bara fristående böcker
 * (nivaer: [], flikar: false), korten överst och inledningen under dem. Motorn är js/bok-plugg/ (Samhällsbokens
 * bokskal, js/bok-plugg/KALLA.md); fälten beskrivs i js/bok-plugg/README.md (Fristående böcker). */
Bok.delkapitel({
  id: 'kemi-plugg-va-1',   // nyckeln för det eleven sparat – byt det aldrig
  amne: 'Kemi',
  smulor: [{ text: 'Kemi', href: '../../../../index.html' },
           { text: 'Plugg inför slutprov', href: '../../index.html' },
           { text: 'Vetenskapligt arbete', href: '../index.html' }],
  nummer: 1,   // temats nummer på kapitelsidan (I, II), inte i hela Plugg
  titel: 'Undersöka, granska och argumentera',
  undertitel: null,
  overrad: 'Kemi · Plugg inför slutprov · Vetenskapligt arbete',
  nivaer: [],
  flikar: false,

  // INLEDNING – ur doc/leveranser/plugg/Plugg-VA-temasida-v1.md, ordagrant. Motorn ritar den direkt efter korten.
  inledning: {
    delar: [
      { rubrik: '1. Beskrivning av området', block: [
        { typ: 'lista', punkter: [
          'Hur naturvetenskaplig kunskap prövas, hur en undersökning planeras och förbättras, och hur källor och argument granskas.',
          'Delkapitel 1–3 i Vetenskapligt arbete: vad är naturvetenskap, planera och förbättra en undersökning, granska och argumentera.'
        ] }
      ] },
      { rubrik: '2. Centralt innehåll', block: [
        { typ: 'lista', punkter: [
          'Skillnaden mellan erfarenhet och naturvetenskaplig kunskap, och hur hypoteser, teorier och modeller prövas och granskas.',
          'Skillnaden mellan naturvetenskap och pseudovetenskap, och hur ett blindtest skiljer en metod från slumpen.',
          'Frågeställningar som går att undersöka, och hypoteser med en motivering som bygger på kemikunskap.',
          'Planering med variabler, materiallista, metod och riskbedömning.',
          'Resultat i tabeller och diagram, medelvärden, tolkning och slutsats.',
          'Felkällor, förbättringar och hur ett resultat blir tillförlitligt.',
          'Källkritik: avsändare, syfte, källhänvisningar, tidpunkt och oberoende källor.',
          'Sakliga och osakliga argument, och hur en argumenterande text byggs upp.'
        ] }
      ] },
      { rubrik: '3. Kärnbegrepp', block: [
        { typ: 'lista', punkter: [
          'naturvetenskap, erfarenhet, observation, experiment, hypotes, slutsats, belägg, teori, modell, granskning',
          'pseudovetenskap, upprepbarhet, blindtest',
          'frågeställning, motivering, variabel, oberoende variabel, beroende variabel, kontrollerad variabel',
          'materiallista, metod, riskbedömning, kemikalie, faropiktogram',
          'resultat, tabell, tabellhuvud, medelvärde, diagram, stapeldiagram, tolkning',
          'felkälla, förbättring, tillförlitlig',
          'källa, källkritik, avsändare, syfte, källhänvisning, tidpunkt, oberoende källa, omvänd bildsökning',
          'påstående, argument, sakligt argument, naturvetenskapligt argument, ekonomiskt argument, värdering, osakligt argument, känsloladdade ord, personangrepp',
          'argumenterande text, ställningstagande, motargument'
        ] }
      ] }
    ]
  },
  // /INLEDNING

  // Korten: Läsa (titeln i boken är temats namn, boktitel), Podd när den finns, Uppgifter och NP-uppgifter.
  // id:n är nycklarna för det eleven sparat – byt dem aldrig. Adresserna: index.html#repetition-<id>
  repetitionsbocker: [
    { id: 'plugg-va-1', titel: 'Läsa', boktitel: 'Undersöka, granska och argumentera', fil: 'innehall/repetition.js' },
    { id: 'ova-va-1', titel: 'Uppgifter', fil: 'innehall/ovningar.js' },
    { id: 'np-va-1', titel: 'NP-uppgifter', fil: 'innehall/nationella-prov.js' }
  ],

  hjalpmedel: {}
});
