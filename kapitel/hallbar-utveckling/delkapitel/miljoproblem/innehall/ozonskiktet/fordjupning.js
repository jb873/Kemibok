/* 📕 FÖRDJUPNING – ur doc/leveranser/hallbar-utveckling/Kap4-D4-B-Ozonskiktet-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Reaktionerna i stratosfären går att följa steg för steg' },
        { typ: 'text', text: 'Standardtexten beskriver hur ozon bildas och hur klor bryter ner det. Här skriver vi ut reaktionerna steg för steg. Då syns det varför mängden ozon kan ligga i balans, och varför en kloratom kan bryta ner så många ozonmolekyler. Till sist ser vi att ämnena som ersatte freonerna skapade ett nytt problem.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'reaktionerna när ozon bildas och bryts ner naturligt',
          'reaktionerna när klor bryter ner ozon, och varför kloret inte förbrukas',
          'varför ersättarna för freonerna blev ett klimatproblem'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'bildning', titel: 'Ozon bildas och bryts ner i två steg',
      block: [
        { typ: 'rubrik', text: 'Bildningen' },
        { typ: 'text', text: 'Den fria syreatomen skrivs O. När UV-strålning med mycket energi träffar en syremolekyl delas den i två fria syreatomer:' },
        { typ: 'text', text: '\\(\\ce{O2}\\) + UV-strålning \\(\\rightarrow\\) O + O' },
        { typ: 'text', text: 'En fri syreatom är mycket reaktiv. När den möter en syremolekyl förenas de till ozon:' },
        { typ: 'text', text: '\\[\\ce{O + O2 -> O3}\\]' },
        { typ: 'rubrik', text: 'Den naturliga nedbrytningen' },
        { typ: 'text', text: 'Ozonet tar upp UV-strålning med något lägre energi. Då delas ozonmolekylen i en syremolekyl och en fri syreatom:' },
        { typ: 'text', text: '\\(\\ce{O3}\\) + UV-strålning \\(\\rightarrow\\) \\(\\ce{O2}\\) + O' },
        { typ: 'text', text: 'Den fria syreatomen kan förenas med en ny syremolekyl, så att ozon bildas igen. Det är så ozonet fångar UV-strålning om och om igen. Ibland möter den fria syreatomen i stället en ozonmolekyl, och då blir de två syremolekyler:' },
        { typ: 'text', text: '\\[\\ce{O + O3 -> O2 + O2}\\]' },
        { typ: 'text', text: 'De fyra reaktionerna pågår hela tiden. Utan människans påverkan är bildningen och nedbrytningen lika stora, och mängden ozon ligger i balans.' }
      ]
    },
    {
      id: 'klor', titel: 'Kloratomen bryter ner ozon och bildas tillbaka',
      block: [
        { typ: 'rubrik', text: 'Freonen ger fria kloratomer' },
        { typ: 'text', text: 'En vanlig freon är diklordifluormetan, \\(\\ce{CCl2F2}\\)⁠. Den användes i kylskåp. I stratosfären delar UV-strålningen freonmolekylen, så att en kloratom lossnar:' },
        { typ: 'text', text: '\\(\\ce{CCl2F2}\\) + UV-strålning \\(\\rightarrow\\) \\(\\ce{CClF2}\\) + Cl' },
        { typ: 'rubrik', text: 'Två steg som upprepas' },
        { typ: 'text', text: 'Kloratomen reagerar med en ozonmolekyl. Då bildas klormonoxid, ClO, och en syremolekyl:' },
        { typ: 'text', text: '\\[\\ce{Cl + O3 -> ClO + O2}\\]' },
        { typ: 'text', text: 'Klormonoxiden möter sedan en fri syreatom. Syreatomerna förenas till en syremolekyl, och kloratomen blir fri igen:' },
        { typ: 'text', text: '\\[\\ce{ClO + O -> Cl + O2}\\]' },
        { typ: 'text', text: 'Om man lägger ihop de två stegen tar kloratomen och klormonoxiden ut varandra, och kvar blir:' },
        { typ: 'text', text: '\\[\\ce{O3 + O -> O2 + O2}\\]' },
        { typ: 'text', text: 'Det är samma reaktion som i den naturliga nedbrytningen, men kloret får den att gå mycket snabbare. Kloratomen finns kvar efter varje varv och kan börja om. Därför är den en katalysator. Den bryter ner ozon tills den till slut reagerar med till exempel metan och binds i väteklorid. Då kan det ha hunnit gå tusentals varv.' },
        // [BILD B5: ny h4-b5, klorets kretslopp: Cl + O₃ → ClO + O₂ och ClO + O → Cl + O₂ som en slinga där kloratomen kommer tillbaka, reaktionskedja]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-b5.svg', bredd: 440, hojd: 300, beskrivning: 'Klorets slinga i två steg. Överst: en kloratom och en ozonmolekyl bildar klormonoxid och en syremolekyl. Nederst: klormonoxid och en fri syreatom bildar en kloratom och en syremolekyl. Kloratomen kommer tillbaka och kan börja om.', bildtext: 'Kloratomen förbrukas i det första steget och bildas tillbaka i det andra. Den är en katalysator.' },
        { typ: 'rubrik', text: 'Upptäckten' },
        { typ: 'text', text: 'År 1974 visade kemisterna Mario Molina och Sherwood Rowland att freoner kan nå stratosfären och frigöra klor som bryter ner ozon. Det var den varning som nämns i texten om försiktighetsprincipen. Elva år senare mätte forskare ozonhålet över Antarktis. Molina och Rowland fick Nobelpriset i kemi 1995, tillsammans med Paul Crutzen, som hade visat att kväveoxider också kan bryta ner ozon.' }
      ]
    },
    {
      id: 'ersattare', titel: 'Ersättarna löste ett problem men skapade ett annat',
      block: [
        { typ: 'rubrik', text: 'Ämnen utan klor skonar ozonet' },
        { typ: 'text', text: 'När freonerna förbjöds ersattes de först av ämnen som innehåller mindre klor och bryts ner snabbare. De förbjuds nu också. Senare kom HFC-ämnen (fluorkolväten), som inte innehåller något klor alls. De bryter inte ner ozon.' },
        { typ: 'rubrik', text: 'Men de är starka växthusgaser' },
        { typ: 'text', text: 'HFC-ämnena visade sig vara mycket kraftiga växthusgaser. Vissa av dem ger tusentals gånger mer uppvärmning än samma massa koldioxid. Därför kom Kigaliavtalet 2016, ett tillägg till Montrealprotokollet om att minska HFC-ämnena. I nya kylskåp används i stället ofta isobutan, ett kolväte som varken bryter ner ozon eller är en kraftig växthusgas. Exemplet visar varför ett nytt ämne behöver prövas brett innan det tas i bruk, även när det ersätter något som är skadligt.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att ozon bildas och bryts ner hela tiden, och att klor fungerar som katalysator. Det stämmer. Reaktionskedjan visar hur det går till: kloratomen bryter ner ozonet och bildas tillbaka i varje varv. Den visar också att den naturliga balansen och nedbrytningen med klor bygger på samma slags reaktioner.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Ozon bildas när UV-strålning delar syremolekyler och en fri syreatom förenas med en syremolekyl. Ozon bryts ner när det tar upp UV-strålning eller möter en fri syreatom.',
          'En kloratom från en freon bryter ner en ozonmolekyl och blir klormonoxid. När klormonoxiden möter en fri syreatom blir kloratomen fri igen och kan börja om.',
          'Kloret förbrukas inte, och därför är det en katalysator som kan bryta ner tusentals ozonmolekyler.',
          'HFC-ämnena, som ersatte freonerna, skonar ozonet men är kraftiga växthusgaser. Därför ska de också minskas.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
