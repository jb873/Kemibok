/* 📕 FÖRDJUPNING – ur doc/leveranser/materia-energi/Kap1-D1-C-Reaktionsformler-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En reaktionsformel är en sammanfattning' },
        { typ: 'text', text: 'Standardtexten visar reaktionsformler som beskriver vad som går in i en reaktion och vad som kommer ut. Formlerna stämmer, men de säger inte allt. Här ser vi vad de lämnar utanför: stegen på vägen, vad som händer när det inte finns syrgas nog, och vilka atomer som hamnar var.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'att formeln för en reaktion kan sammanfatta många steg',
          'att det bildas giftig *kolmonoxid* när det finns för lite syrgas',
          'att syret som växterna släpper ut kommer från vattnet, inte från koldioxiden'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'manga-steg', titel: 'En formel kan dölja många steg',
      block: [
        { typ: 'rubrik', text: 'Cellandningen sker inte i ett enda steg' },
        { typ: 'text', text: 'Formeln för cellandningen ser ut som en enda reaktion: druvsocker och syrgas in, koldioxid, vatten och energi ut. I cellen går det inte till så. Druvsockret bryts ner bit för bit i mer än tjugo reaktioner efter varandra, och i varje steg tar ett särskilt protein, ett enzym, hand om just den reaktionen. Energin frigörs inte på en gång som i en brasa, utan i små portioner som cellen kan ta vara på. Om all energi frigjordes på en gång skulle den mest bli värme.' },
        { typ: 'text', text: 'Fotosyntesen är på samma sätt en hel kedja av reaktioner. I en del av den fångar bladgrönt ljusets energi. I en annan del byggs druvsocker av koldioxid, steg för steg.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Formeln i standardtexten är en sammanfattning av alla stegen tillsammans. Den stämmer, eftersom det som går in och det som kommer ut är detsamma som i de många stegen. Men den beskriver resultatet, inte vägen dit. Så fungerar de flesta reaktionsformler.' }
      ]
    },
    {
      id: 'kolmonoxid', titel: 'Med för lite syrgas bildas kolmonoxid',
      block: [
        { typ: 'rubrik', text: 'Förbränningen beror på hur mycket syrgas som finns' },
        { typ: 'text', text: 'Formeln för förbränning av kol, där det bildas koldioxid, gäller när det finns gott om syrgas. Om det finns för lite, till exempel i en eldstad där spjället har stängts för tidigt eller i en grill som tagits in i ett tält, bildas i stället *kolmonoxid*. Kolmonoxid innehåller mindre syre än koldioxid:' },
        { typ: 'text', text: '\\[\\text{kol} + \\text{syrgas} \\rightarrow \\text{kolmonoxid}\\]' },
        { typ: 'rubrik', text: 'Kolmonoxid är giftig' },
        { typ: 'text', text: 'Kolmonoxid är en gas utan färg och lukt, så den märks inte. Den fastnar i blodet på de platser där syret annars skulle sitta, och den fastnar mycket hårdare än syre. Då kan blodet inte längre föra ut syre till kroppen. Den som har andats in kolmonoxid behandlas med ren syrgas, eftersom mycket syrgas får kolmonoxiden att släppa från blodet snabbare. Därför ska man aldrig grilla eller elda inomhus eller i ett tält, och därför finns det kolmonoxidvarnare.' }
      ]
    },
    {
      id: 'syret-fran-vattnet', titel: 'Syret i luften kommer från vattnet',
      block: [
        { typ: 'rubrik', text: 'Formeln säger inte vilka atomer som hamnar var' },
        { typ: 'text', text: 'I fotosyntesens formel finns syre i både koldioxid och vatten. Formeln säger inte om syrgasen som växten släpper ut kommer från koldioxiden eller från vattnet. Länge trodde forskarna att den kom från koldioxiden.' },
        { typ: 'rubrik', text: 'Forskarna märkte syreatomerna' },
        { typ: 'text', text: 'År 1941 löste forskarna frågan med en *isotop*, en variant av syreatomen som har lite större massa än den vanliga. De gav växter vatten där syreatomerna var av den tunga sorten, och koldioxid med vanligt syre. Syrgasen som växterna släppte ut innehöll den tunga sorten. Syret i syrgasen kommer alltså från vattnet. Syreatomerna i koldioxiden hamnar i stället i druvsockret. Du kommer att läsa mer om isotoper i nästa delkapitel.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'En reaktionsformel sammanfattar vad som går in och vad som kommer ut. Cellandningen och fotosyntesen består i själva verket av många steg efter varandra.',
          'Med för lite syrgas bildas kolmonoxid i stället för koldioxid. Kolmonoxid är giftig och märks inte, eftersom den saknar färg och lukt.',
          'Forskare har märkt syreatomerna med en isotop med större massa och visat att syrgasen från fotosyntesen kommer från vattnet.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
