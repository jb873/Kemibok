/* 📗 ENKEL – ur doc/leveranser/vetenskapligt-arbete/Kap0-D2-A-Fran-fraga-till-hypotes-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('enkel', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En brustablett kan väcka en naturvetenskaplig fråga' },
        { typ: 'text', text: 'Du har säkert sett en brustablett i ett glas vatten. Det bubblar, och till slut är tabletten borta. Ämnena i tabletten reagerar med varandra i vattnet, och då bildas koldioxid. Det är den som bubblar. Ibland går det fort och ibland långsamt. Det kan man undersöka.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur man formulerar en frågeställning som går att undersöka',
          'skillnaden mellan en frågeställning och en hypotes',
          'hur man motiverar en hypotes med hjälp av kemikunskap'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'fragestallning', titel: 'En frågeställning måste gå att undersöka',
      block: [
        { typ: 'rubrik', text: 'Frågan måste gå att mäta' },
        { typ: 'text', text: 'En *frågeställning* är den fråga som undersökningen ska svara på. Svaret måste gå att mäta eller se. Jämför de här två frågorna:' },
        { typ: 'punkter', punkter: [
          '”Vilken tablett är bäst?” Den går inte att undersöka. ”Bäst” kan betyda godast, billigast eller snabbast.',
          '”Löses en brustablett snabbare i varmt vatten än i kallt vatten?” Den går att undersöka, för man kan mäta tiden med en klocka.'
        ] },
        // [BILD A1: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/v2-a1.svg', bredd: 440, hojd: 214, beskrivning: 'Två likadana glas med lika mycket vatten, kallt till vänster och varmt till höger, där ånga stiger. Bredvid varje glas ligger en brustablett av samma sort.', bildtext: 'Glasen och tabletterna är likadana. Bara vattnets temperatur är olika.' },
        { typ: 'rubrik', text: 'Frågan säger vad som ska ändras och mätas' },
        { typ: 'text', text: 'I frågan om brustabletten är det vattnets temperatur som ändras. Det som mäts är tiden tills tabletten har löst sig. Tabletterna måste vara av samma sort. Annars vet man inte om det är vattnet eller tabletten som gör skillnaden. Mer om det läser du i nästa text. Frågeställningen är det man vill veta. Hypotesen, som kommer nu, är det man tror att svaret blir.' }
      ]
    },
    {
      id: 'hypotes', titel: 'En hypotes är ett motiverat svar på frågeställningen',
      block: [
        { typ: 'rubrik', text: 'Jag tror att … eftersom …' },
        { typ: 'text', text: 'En *hypotes* är inte en gissning. Den bygger på något man redan vet. Man kan skriva den så här:' },
        { typ: 'numrerad', punkter: [
          '”Jag tror att …” – här skriver du vad du tror ska hända.',
          '”… eftersom …” – här skriver du varför. Den delen kallas *motivering*.'
        ] },
        { typ: 'text', text: 'Exempel: ”Jag tror att tabletten löses snabbare i varmt vatten, eftersom partiklarna i varmt vatten rör sig snabbare.”' },
        // [BILD A2: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/v2-a2.svg', bredd: 440, hojd: 140, beskrivning: 'Hypotesen i två delar. Förväntat resultat: jag tror att tabletten löses snabbare i varmt vatten. Motivering: eftersom partiklarna i varmt vatten rör sig snabbare.', bildtext: 'Först står vad du tror. Efter ”eftersom” står varför du tror det.' },
        { typ: 'rubrik', text: 'Hypotesen måste kunna vara fel' },
        { typ: 'text', text: 'Innan du gör försöket ska du veta vilket resultat som skulle visa att hypotesen är fel. Om tabletten löses lika snabbt i kallt och varmt vatten är hypotesen fel. Det är den också om tabletten löses snabbare i det kalla vattnet.' }
      ]
    },
    {
      id: 'motivering', titel: 'En bra motivering bygger på kemikunskap',
      block: [
        { typ: 'rubrik', text: 'Partiklarna rör sig snabbare när det är varmt' },
        { typ: 'text', text: 'Allt består av små partiklar som rör sig hela tiden. Ju varmare det är, desto snabbare rör de sig. I varmt vatten krockar partiklarna oftare och hårdare. Då reagerar ämnena i tabletten snabbare. Att förklara med partiklar kallas *partikelmodellen|partikelmodell*. Du läser mer om den i kapitlet Materia.' },
        // [BILD A3: samma bild som i Standard]
        { typ: 'figur', namn: 'bild', bild: 'img/v2-a3.svg', bredd: 440, hojd: 262, beskrivning: 'Två förstoringar av vatten under varandra. I det kalla vattnet har vattenmolekylerna korta pilar och rör sig långsamt. I det varma vattnet har de långa pilar och rör sig snabbare.', bildtext: 'Partiklarna rör sig snabbare i varmt vatten. Långa pilar betyder snabb rörelse.' },
        { typ: 'rubrik', text: 'Tre hypoteser – från svag till stark' },
        { typ: 'numrerad', punkter: [
          '”Jag tror att det går snabbare i varmt vatten.” Här står bara vad du tror, inte varför.',
          '”Jag tror att det går snabbare i varmt vatten, eftersom varmt vatten löser saker bättre.” Här finns ett varför, men det förklarar ingenting.',
          '”Jag tror att det går snabbare i varmt vatten, eftersom partiklarna rör sig snabbare och krockar oftare, så att ämnena i tabletten reagerar snabbare.” Här använder du kemi för att förklara.'
        ] },
        { typ: 'text', text: 'Nu kommer det viktigaste i hela texten: en bra hypotes säger både vad du tror och varför, och varför-delen ska förklaras med kemi.' },
        { typ: 'text', text: 'Det är just sådana hypoteser som prövas på nationella prov. Och om hypotesen visar sig vara fel är det inget misslyckande. Då har du lärt dig något nytt, precis som van Helmont.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En frågeställning måste gå att svara på genom att mäta eller se.',
          'Frågan ska visa vad som ändras och vad som mäts.',
          'En hypotes säger vad du tror och varför.',
          'Den bästa motiveringen förklarar med kemi, till exempel med partiklar.',
          'Också en hypotes som är fel ger ny kunskap.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
