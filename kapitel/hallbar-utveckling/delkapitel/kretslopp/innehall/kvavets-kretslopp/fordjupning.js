/* 📕 FÖRDJUPNING – ur doc/leveranser/hallbar-utveckling/Kap4-D3-C-Kvavets-kretslopp-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En uppfinning som föder halva jorden' },
        { typ: 'text', text: 'Standardtexten säger att industrin kan göra det som kvävefixerande bakterier gör. Här ser vi hur det går till, varför det kräver så mycket energi, och hur kvävets kretslopp också påverkar luften.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'hur *Haber–Bosch-metoden* omvandlar kvävgas till ammoniak',
          'varför den har så stor betydelse för världens mat',
          'att bakteriernas omvandlingar också bildar *lustgas*'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'haber-bosch', titel: 'Industrin bryter trippelbindningen med tryck, värme och katalysator',
      block: [
        { typ: 'rubrik', text: 'Kvävgas och vätgas blir ammoniak' },
        { typ: 'text', text: 'I början av 1900-talet hittade den tyske kemisten Fritz Haber ett sätt att få kvävgas och vätgas att reagera och bilda ammoniak. Carl Bosch gjorde sedan metoden användbar i stor skala i fabriker. Den kallas *Haber–Bosch-metoden*.' },
        { typ: 'text', text: '\\[\\ce{N2 + 3 H2 -> 2 NH3}\\]' },
        { typ: 'text', text: 'Formeln är balanserad: två kväveatomer och sex väteatomer före pilen, och lika många efter. För att trippelbindningen ska brytas behövs högt tryck, hög temperatur och en *katalysator|katalysator*, ett ämne som gör att reaktionen går snabbare utan att självt förbrukas. Vätgasen tillverkas oftast av naturgas. Därför kräver tillverkningen av konstgödsel mycket energi och ger stora utsläpp av koldioxid.' },
        { typ: 'rubrik', text: 'Hälften av världens mat' },
        { typ: 'text', text: 'Ammoniaken görs om till gödselmedel. Forskare har beräknat att ungefär hälften av alla människor i dag får mat som har odlats med hjälp av kväve från Haber–Bosch-metoden. Utan den skulle jorden inte kunna föda lika många människor. Samtidigt är det samma kväve som läcker ut och ger övergödning. Metoden är därför ett tydligt exempel på en målkonflikt mellan "Ingen hunger" och "Hav och marina resurser".' }
      ]
    },
    {
      id: 'lustgas', titel: 'Kvävets kretslopp påverkar också luften',
      block: [
        { typ: 'rubrik', text: 'Bakterierna bildar lustgas' },
        { typ: 'text', text: 'Vid nitrifikation och denitrifikation bildas en liten del *lustgas|lustgas*, dikväveoxid, i stället för nitrat eller kvävgas. Ju mer kväve som tillförs marken, desto mer lustgas bildas. Lustgas är en kraftig växthusgas, och den bryter också ner ozonlagret. I dag är lustgas det ämne som människan släpper ut som bryter ner ozonlagret mest, eftersom freonerna har fasats ut.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten beskriver kvävets kretslopp som en väg från kvävgas via ammonium och nitrat tillbaka till kvävgas. Det stämmer. Fördjupningen visar hur industrin bryter trippelbindningen, och att en liten del av kvävet tar en sidoväg som påverkar både klimatet och ozonlagret.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Med Haber–Bosch-metoden reagerar kvävgas och vätgas och bildar ammoniak. Det kräver högt tryck, hög temperatur, en katalysator och mycket energi.',
          'Ungefär hälften av alla människor får mat som har odlats med kväve från Haber–Bosch-metoden. Det är en målkonflikt med övergödningen.',
          'Vid nitrifikation och denitrifikation bildas lite lustgas. Lustgas är en kraftig växthusgas och bryter ner ozonlagret.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
