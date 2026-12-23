/* 📕 FÖRDJUPNING – ur doc/leveranser/vetenskapligt-arbete/Kap0-D2-A-Fran-fraga-till-hypotes-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En hypotes kan säga mer än att något är större eller mindre' },
        { typ: 'text', text: 'Standardtexten jämför kallt och varmt vatten. Här ser vi hur en hypotes kan beskriva ett samband över flera temperaturer, och hur samma sätt att motivera kan användas när man i stället ändrar tablettens form.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad en hypotes om ett *samband* är och hur den prövas',
          'hur man motiverar en hypotes med partiklarnas kontaktyta',
          'varför en motivering måste passa ihop med det som ändras'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'samband', titel: 'En hypotes kan beskriva ett samband',
      block: [
        { typ: 'rubrik', text: 'Från två mätpunkter till flera' },
        { typ: 'text', text: 'Med bara kallt och varmt vatten kan man bara säga vilket som går snabbast. Om man i stället löser tabletter i vatten med till exempel 10, 20, 30, 40 och 50 °C, kan man pröva en hypotes om ett *samband*: ”Jag tror att ju varmare vattnet är, desto kortare tid tar det, eftersom partiklarna rör sig snabbare och krockar oftare ju högre temperaturen är.” En sådan hypotes kan motsägas på fler sätt än den enkla. Om tiden till exempel blir kortare upp till 30 °C men sedan inte ändras mer, stämmer sambandet bara en bit.' },
        { typ: 'rubrik', text: 'Resultatet kan visas i ett diagram' },
        { typ: 'text', text: 'När man har flera temperaturer blir det lättare att se sambandet om man ritar ett diagram med temperaturen på den vågräta axeln och tiden på den lodräta. Hur man redovisar resultat tas upp i text C.' }
      ]
    },
    {
      id: 'yta', titel: 'Kontaktytan påverkar också',
      block: [
        { typ: 'rubrik', text: 'En krossad tablett har större yta' },
        { typ: 'text', text: 'Man kan också undersöka om tablettens form spelar roll. En hypotes kan vara: ”Jag tror att en krossad tablett löses snabbare än en hel, eftersom fler partiklar i tabletten kommer i kontakt med vattnet samtidigt.” När tabletten krossas blir den totala ytan mot vattnet större, och fler partiklar kan reagera på en gång. Det kallas att ämnet är finfördelat.' },
        // [BILD A4: ny v2-a4, en hel tablett och samma tablett krossad i små bitar under varandra, med ytan mot vattnet markerad i båda, jämförelse]
        { typ: 'figur', namn: 'bild', bild: 'img/v2-a4.svg', bredd: 440, hojd: 242, beskrivning: 'Två glas med vatten under varandra. I det övre ligger en hel tablett, och bara dess utsida är markerad. I det nedre ligger samma tablett krossad i många små bitar, och alla bitarnas ytor är markerade.', bildtext: 'En krossad tablett har större yta mot vattnet, så fler partiklar kan reagera på en gång.' },
        { typ: 'rubrik', text: 'Motiveringen ska höra ihop med det som ändras' },
        { typ: 'text', text: 'I försöket med temperaturen handlar motiveringen om hur snabbt partiklarna rör sig. I försöket med den krossade tabletten handlar den om ytan. En motivering om temperatur passar inte i ett försök där bara formen ändras. Det är ett vanligt misstag att skriva en motivering som stämmer i sig men inte förklarar just det man undersöker.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att en hypotes ska motiveras med kemikunskap, till exempel partiklarnas rörelse. Det stämmer. Fördjupningen visar att en hypotes också kan beskriva ett samband över flera mätpunkter, och att motiveringen måste höra ihop med det som ändras i försöket.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En hypotes om ett samband, som ”ju varmare, desto snabbare”, prövas med flera mätpunkter och kan motsägas på fler sätt.',
          'En krossad tablett har större yta mot vattnet, så fler partiklar kan reagera samtidigt.',
          'Motiveringen måste förklara just det som ändras i försöket.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
