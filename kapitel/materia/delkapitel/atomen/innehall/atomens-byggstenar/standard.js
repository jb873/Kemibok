/* 📘 STANDARD – ur doc/leveranser/atomen/Kap1-D2-A-Atomens-byggstenar-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Atomen har tre sorters byggstenar' },
        { typ: 'text', text: 'Allt omkring oss är byggt av atomer. Den här texten handlar om vad en atom själv består av: en kärna med protoner och neutroner, och elektroner runt kärnan. Du får också veta vad som håller ihop atomen och vad som skiljer ett atomslag från ett annat.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vilka *elementarpartiklar|elementarpartikel* en atom består av och vilken laddning de har',
          'hur liten en atom är och var dess massa finns',
          'att lika laddningar *repellerar|repellera* och olika laddningar *attraherar|attrahera*',
          'att antalet protoner, *atomnumret|atomnummer*, bestämmer atomslaget'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'atomen', titel: 'Allt är byggt av atomer med en liten kärna',
      block: [
        { typ: 'rubrik', text: 'All materia består av atomer' },
        { typ: 'text', text: 'All materia omkring oss är uppbyggd av mycket små partiklar. Luften vi andas, vattnet vi dricker, maten vi äter och våra egna kroppar består av atomer. Atomer är så små att de inte går att se med vanliga mikroskop. Ändå vet vi mycket om hur de är uppbyggda.' },
        { typ: 'text', text: 'En atom är ungefär en tiondels miljarddels meter bred. Det skulle behövas omkring tio miljoner atomer på rad för att nå en millimeter. Trots att atomen är så liten är kärnan mycket mindre. Om kärnan förstorades så att den blev stor som en ärta, skulle hela atomen i samma skala kunna vara några hundra meter bred.' },
        { typ: 'text', text: 'Nästan hela atomen är alltså tomrum i den meningen att kärnan och elektronerna själva tar upp ytterst lite plats. Det är området där elektronerna finns som ger atomen dess storlek.' },
        { typ: 'rubrik', text: 'Atomen har en kärna och elektroner' },
        { typ: 'text', text: 'En atom består av en *atomkärna* och *elektroner|elektron* som rör sig runt kärnan. I atomkärnan finns *protoner|proton* och *neutroner|neutron*.' },
        { typ: 'text', text: 'Protonerna har positiv elektrisk laddning. Elektronerna har negativ elektrisk laddning. Neutronerna saknar laddning och är därför neutrala.' },
        { typ: 'text', text: 'Protoner, neutroner och elektroner är atomens byggstenar. De brukar kallas *elementarpartiklar|elementarpartikel*.' },
        // [BILD A1: litiumatomen, återanvänd atommodell-litium.webp]
        { typ: 'figur', namn: 'bild', bild: 'img/m2-a1.svg', bredd: 440, hojd: 212, beskrivning: 'Modell av en litiumatom. I mitten en liten kärna med tre röda protoner märkta med plus och fyra grå neutroner utan tecken. Runt kärnan två banor med blå elektroner märkta med minus — två på den inre banan och en på den yttre. Kärnan är mycket liten jämfört med atomen som helhet.', bildtext: 'Litiumatomen har tre protoner och fyra neutroner i kärnan, och tre elektroner runt den. Lägg märke till hur liten kärnan är — nästan hela atomen är tom.' },
        { typ: 'text', text: 'Nästan hela atomens massa finns i kärnan. En proton och en neutron har ungefär lika stor massa. En elektron har däremot bara ungefär en tvåtusendel av en protons massa. Det skulle alltså behövas ungefär två tusen elektroner för att tillsammans få lika stor massa som en enda proton. Kärnan står därför för nästan hela massan även om den upptar en mycket liten del av atomens utrymme.' }
      ]
    },
    {
      id: 'laddningarna', titel: 'Laddningarna håller ihop atomen',
      block: [
        { typ: 'rubrik', text: 'Lika laddningar repellerar, olika attraherar' },
        { typ: 'text', text: 'Elektriska laddningar påverkar varandra på två sätt. Två laddningar med samma tecken — två positiva eller två negativa — stöter bort varandra. Vi säger att de *repellerar|repellera* varandra.' },
        { typ: 'text', text: 'Två laddningar med olika tecken — en positiv och en negativ — dras mot varandra. Vi säger att de *attraherar|attrahera* varandra.' },
        // [BILD A2: repellera och attrahera, återanvänd attrahera-repellera.webp]
        { typ: 'figur', namn: 'bild', bild: 'img/m2-a2.svg', bredd: 440, hojd: 120, beskrivning: 'Två halvor. Till vänster två positiva laddningar långt ifrån varandra, med pilar som pekar bort från varandra. Till höger en positiv och en negativ laddning tätt intill varandra, med pilar som pekar mot varandra.', bildtext: 'Två laddningar med samma tecken repellerar varandra. Två med olika tecken attraherar varandra. Regeln gäller lika för protoner och elektroner.' },
        { typ: 'text', text: 'Det är en av kemins grundregler. Den förklarar inte bara hur atomen hålls ihop, utan också mycket av det vi kommer att arbeta med framöver.' },
        { typ: 'rubrik', text: 'En annan kraft håller ihop kärnan' },
        { typ: 'text', text: 'Men den väcker också en fråga. I atomkärnan sitter flera protoner tätt tillsammans, och alla är positiva — de borde repellera varandra och driva isär kärnan.' },
        { typ: 'text', text: 'Att det inte sker beror på att det finns en annan kraft som verkar inne i kärnan. Den är mycket stark, men bara på extremt korta avstånd, och den håller ihop både protoner och neutroner. Neutronerna bidrar till den kraften utan att tillföra någon laddning, och det är därför de behövs.' }
      ]
    },
    {
      id: 'atomslaget', titel: 'Protonerna bestämmer atomslaget',
      block: [
        { typ: 'rubrik', text: 'Antalet protoner bestämmer atomslaget' },
        { typ: 'text', text: 'Det är antalet protoner i atomkärnan som bestämmer vilket *atomslag* atomen tillhör. Alla väteatomer har en proton. Alla kolatomer har sex protoner, och alla syreatomer har åtta. Atomer med samma antal protoner tillhör alltså samma atomslag.' },
        { typ: 'text', text: 'Antalet protoner i kärnan kallas *atomnummer*. Väte har atomnummer 1, kol har atomnummer 6 och syre har atomnummer 8. Atomnumret står vid varje atomslag i det periodiska systemet. Där kan vi läsa av hur många protoner kärnan innehåller. Eftersom en hel atom har lika många elektroner som protoner visar atomnumret också hur många elektroner atomen har. En kolatom har därför sex elektroner runt kärnan.' },
        // [BILD A3: väte, kol och syre med atomnummer, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/m2-a3.svg', bredd: 440, hojd: 216, beskrivning: 'Tre atomer. Väte med en proton i kärnan och en elektron, atomnummer 1, H. Kol med sex protoner och sex elektroner, atomnummer 6, C. Syre med åtta protoner och åtta elektroner, atomnummer 8, O.', bildtext: 'Atomnumret är antalet protoner i kärnan. En hel atom har lika många elektroner som protoner.' },
        { typ: 'rubrik', text: 'En hel atom är neutral' },
        { typ: 'text', text: 'En vanlig atom är elektriskt neutral. Det betyder att den har lika många protoner som elektroner. En syreatom har åtta protoner och åtta elektroner. De positiva och negativa laddningarna tar ut varandra.' },
        { typ: 'text', text: 'Neutronerna påverkar inte atomens laddning. Däremot kan atomer av samma atomslag ha olika många neutroner. Sådana varianter av samma atomslag kallas *isotoper|isotop*.' },
        { typ: 'rubrik', text: 'Valenselektronerna sitter ytterst' },
        { typ: 'text', text: 'Elektronerna befinner sig på olika avstånd från kärnan. De elektroner som finns längst ut kallas *valenselektroner|valenselektron*. De är särskilt viktiga inom kemin, eftersom det är de som avgör hur atomen reagerar med andra atomer.' },
        { typ: 'text', text: 'Vi återkommer till dem när vi arbetar med det periodiska systemet och med kemiska bindningar.' },
        { typ: 'rubrik', text: 'Varje atomslag har en beteckning' },
        { typ: 'text', text: 'Varje atomslag har en egen kemisk beteckning. Väte skrivs H, syre O, kol C och natrium Na. Alla atomslag finns ordnade i det periodiska systemet.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En atom har en atomkärna med protoner och neutroner, och elektroner runt kärnan. De tre kallas elementarpartiklar.',
          'Protonerna är positiva, elektronerna negativa och neutronerna neutrala. Lika laddningar repellerar, olika attraherar. En stark kraft inne i kärnan håller ihop protonerna och neutronerna.',
          'Kärnan är mycket liten jämfört med atomen, men nästan hela massan finns där. En elektron har ungefär en tvåtusendel av en protons massa.',
          'Antalet protoner, atomnumret, bestämmer atomslaget. En hel atom har lika många elektroner som protoner och är neutral.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
