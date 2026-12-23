/* 📘 STANDARD – ur doc/leveranser/vetenskapligt-arbete/Kap0-D2-A-Fran-fraga-till-hypotes-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En brustablett kan väcka en naturvetenskaplig fråga' },
        { typ: 'text', text: 'När en brustablett läggs i ett glas vatten börjar det bubbla, och efter en stund har tabletten löst sig. Ämnena i tabletten reagerar med varandra när de kommer i kontakt med vattnet, och då bildas koldioxid, som syns som bubblor. Men tiden det tar för tabletten att lösas kan variera.' },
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
        { typ: 'rubrik', text: 'Frågeställningen bestämmer vad undersökningen ska handla om' },
        { typ: 'text', text: 'En *frågeställning* är den fråga som undersökningen ska besvara. För att den ska fungera i en naturvetenskaplig undersökning måste svaret gå att få fram genom att mäta eller observera något. En elev som ska undersöka brustabletter skulle kunna skriva frågeställningen ”Vilken tablett är bäst?”. Problemet är att ordet ”bäst” kan betyda olika saker för olika människor, till exempel smaken, priset eller hur snabbt tabletten löses, och därför behöver frågeställningen bli tydligare. Frågeställningen ”Löses en brustablett snabbare i varmt vatten än i kallt vatten?” går däremot att undersöka, eftersom det går att mäta hur lång tid det tar för tabletten att lösas.' },
        // [BILD A1: ny v2-a1, två likadana glas med kallt och varmt vatten och bredvid varje glas en brustablett av samma sort, jämförelse]
        { typ: 'figur', namn: 'bild', bild: 'img/v2-a1.svg', bredd: 440, hojd: 214, beskrivning: 'Två likadana glas med lika mycket vatten, kallt till vänster och varmt till höger, där ånga stiger. Bredvid varje glas ligger en brustablett av samma sort.', bildtext: 'Bara vattnets temperatur skiljer. Glasen, vattenmängden och tabletterna är likadana.' },
        { typ: 'rubrik', text: 'En tydlig frågeställning visar vad som ska ändras och mätas' },
        { typ: 'text', text: 'Av frågeställningen om brustabletten framgår det att det är vattnets temperatur som ska ändras, och att det som ska mätas är tiden tills tabletten har löst sig. I alla försök ska brustabletterna vara av samma sort. Annars kan en skillnad bero på tabletterna i stället för på temperaturen. I nästa text läser du mer om vad som behöver hållas lika för att jämförelsen ska bli rättvis. Frågeställningen och hypotesen har olika uppgifter. Frågeställningen talar om vad man vill veta, medan hypotesen talar om vilket svar man tror att undersökningen kommer att ge.' }
      ]
    },
    {
      id: 'hypotes', titel: 'En hypotes är ett motiverat svar på frågeställningen',
      block: [
        { typ: 'rubrik', text: 'Hypotesen bygger på det man redan vet' },
        { typ: 'text', text: 'En *hypotes* ska bygga på tidigare kunskaper och erfarenheter. När man formulerar en hypotes behöver man därför fundera över vilka kunskaper som kan hjälpa till att förutsäga resultatet. En användbar mall är ”Jag tror att …, eftersom …”. Den första delen talar om vilket resultat man väntar sig, och delen efter ”eftersom” kallas *motivering* och förklarar varför man väntar sig just det resultatet. En hypotes om brustabletten kan formuleras så här: ”Jag tror att tabletten löses snabbare i varmt vatten, eftersom partiklarna i varmt vatten rör sig snabbare.”' },
        // [BILD A2: ny v2-a2, hypotesen om brustabletten uppdelad i två delar under varandra: det förväntade resultatet och motiveringen efter ”eftersom”, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/v2-a2.svg', bredd: 440, hojd: 140, beskrivning: 'Hypotesen i två delar. Förväntat resultat: jag tror att tabletten löses snabbare i varmt vatten. Motivering: eftersom partiklarna i varmt vatten rör sig snabbare.', bildtext: 'Hypotesen säger vilket resultat du väntar dig, och motiveringen efter ”eftersom” säger varför.' },
        { typ: 'rubrik', text: 'Det måste finnas ett resultat som motsäger hypotesen' },
        { typ: 'text', text: 'Som du läste i förra delkapitlet måste en naturvetenskaplig förklaring gå att pröva. Därför behöver man redan före undersökningen kunna säga vilket resultat som skulle motsäga hypotesen. Om brustabletten löstes lika snabbt i kallt och i varmt vatten, skulle resultatet motsäga hypotesen, och detsamma gäller om tabletten löstes snabbare i det kalla vattnet.' }
      ]
    },
    {
      id: 'motivering', titel: 'En bra motivering bygger på kemikunskap',
      block: [
        { typ: 'rubrik', text: 'Partiklarnas rörelse kan förklara hur snabbt ämnen reagerar' },
        { typ: 'text', text: 'Alla ämnen består av små partiklar som hela tiden rör sig, och ju högre temperaturen är, desto snabbare rör sig partiklarna i genomsnitt. När ämnena i brustabletten löses i vattnet kommer deras partiklar i kontakt med varandra. Vid högre temperatur krockar partiklarna oftare och med mer energi, och då kan fler krockar leda till en kemisk reaktion under samma tid. Det här sättet att förklara ämnens egenskaper och förändringar kallas *partikelmodellen|partikelmodell*, och du kommer att läsa mer om den i kapitlet Materia.' },
        // [BILD A3: ny v2-a3, två förstoringar av partiklar i kallt och i varmt vatten under varandra, där pilar av olika längd visar att partiklarna rör sig snabbare i det varma vattnet, jämförelse]
        { typ: 'figur', namn: 'bild', bild: 'img/v2-a3.svg', bredd: 440, hojd: 262, beskrivning: 'Två förstoringar av vatten under varandra. I det kalla vattnet har vattenmolekylerna korta pilar och rör sig långsamt. I det varma vattnet har de långa pilar och rör sig snabbare.', bildtext: 'I varmt vatten rör sig partiklarna snabbare. Pilarnas längd visar hur snabbt de rör sig.' },
        { typ: 'rubrik', text: 'Motiveringen visar vilka kunskaper man använder' },
        { typ: 'text', text: 'Samma hypotes om brustabletten kan skrivas med olika utförliga motiveringar. I hypotesen ”Jag tror att det går snabbare i varmt vatten” framgår det vilket resultat eleven väntar sig, och hypotesen går att pröva, men det framgår inte varför eleven tror att det blir så. I hypotesen ”Jag tror att det går snabbare i varmt vatten, eftersom varmt vatten löser saker bättre” finns en motivering, men den förklarar inte varför temperaturen skulle påverka hur snabbt tabletten löses. Hypotesen ”Jag tror att det går snabbare i varmt vatten, eftersom partiklarna rör sig snabbare och krockar oftare, så att ämnena i tabletten reagerar snabbare” visar däremot hur eleven använder sina kemikunskaper för att förklara sambandet mellan temperaturen och hur snabbt ämnena reagerar. Det är just förmågan att motivera en hypotes med naturvetenskapliga kunskaper som också prövas på nationella prov.' },
        { typ: 'text', text: 'En hypotes som visar sig vara fel är inget misslyckande. Precis som i van Helmonts undersökning av pilträdet kan ett resultat som motsäger hypotesen leda till nya frågor och ny kunskap.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En frågeställning ska gå att besvara genom mätningar eller observationer.',
          'En tydlig frågeställning visar vad som ska ändras och vad som ska mätas.',
          'En hypotes säger vilket resultat man väntar sig och varför.',
          'En bra motivering använder kemikunskaper för att förklara det förväntade resultatet.',
          'Både resultat som stöder och resultat som motsäger en hypotes kan ge ny kunskap.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
