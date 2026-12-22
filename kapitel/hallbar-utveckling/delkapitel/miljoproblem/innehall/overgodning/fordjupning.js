/* 📕 FÖRDJUPNING – ur doc/leveranser/hallbar-utveckling/Kap4-D4-C-Overgodning-och-avloppsvattnet-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Kväve och fosfor beter sig olika i vatten' },
        { typ: 'text', text: 'Standardtexten behandlar kväve och fosfor tillsammans. Här ser vi att de beter sig olika. Det förklarar varför reningsverket behöver två olika miljöer för att ta bort kväve, och varför man i Östersjön satsar särskilt på att minska fosforn.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'varför bakterierna i reningsverket behöver en miljö med syre och en utan syre för att ta bort kväve',
          'varför Östersjön är särskilt känslig för övergödning',
          'vad det betyder att ett näringsämne är *begränsande|begränsande näringsämne*'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'kvaverening', titel: 'Kvävereningen kräver två olika miljöer',
      block: [
        { typ: 'rubrik', text: 'Först med syre, sedan utan' },
        { typ: 'text', text: 'Kväve i avloppsvatten finns mest som ammonium, som kommer från urinen. Ammonium kan inte göras om till kvävgas direkt. Det sker i två steg, som du känner igen från kvävets kretslopp:' },
        { typ: 'numrerad', punkter: [
          'Nitrifikation: bakterier gör om ammonium till nitrat. De här bakterierna behöver syre, och därför blåser man in luft i bassängen.',
          'Denitrifikation: andra bakterier gör om nitratet till kvävgas, som går ut i luften. De här bakterierna klarar sig utan syrgas och gör om nitratet just när syrgas saknas. Därför måste vattnet sedan gå till en bassäng utan luft.'
        ] },
        { typ: 'text', text: 'Reningsverket härmar alltså två miljöer som finns i naturen: den syrerika marken och den syrefria bottnen i en våtmark. Det är ett skäl till att kvävereningen är svårare och dyrare än fosforreningen, och till att en mindre andel av kvävet tas bort.' }
      ]
    },
    {
      id: 'ostersjon', titel: 'Östersjön är särskilt känslig',
      block: [
        { typ: 'rubrik', text: 'Vattnet ligger i två lager och byts långsamt' },
        { typ: 'text', text: 'Östersjön är ett innanhav med bräckt vatten. Saltare vatten från Nordsjön, som har högre densitet, kommer in genom de smala sunden och lägger sig vid botten, medan sötare vatten från älvarna ligger ovanpå. Mellan dem finns ett skikt där salthalten ändras snabbt, och det hindrar vattnet från att blandas. Syrgas från luften når därför bara det övre lagret. Bottenvattnet får nytt syre bara när stora mängder salt och syrerikt vatten strömmar in från Nordsjön, vilket sker med flera års mellanrum. Det tar dessutom omkring 30 år innan vattnet i hela Östersjön har bytts ut. Det som släpps ut stannar alltså länge, och syrebristen vid botten blir lätt bestående.' },
        // [BILD C4: ny h4-c4, Östersjön i genomskärning: sötare vatten överst, saltare vatten vid botten, skiktet mellan dem och inflöde från Nordsjön, struktur]
        { typ: 'figur', namn: 'bild', bild: 'img/h4-c4.svg', bredd: 440, hojd: 250, beskrivning: 'Östersjön i genomskärning. Sötare vatten från älvarna ligger överst och saltare vatten vid botten, med ett skikt emellan. Salt vatten från Nordsjön strömmar in längs botten genom sunden. Syrgas från luften når bara det övre lagret, och vid botten är det syrebrist.', bildtext: 'Skiktet hindrar vattnet från att blandas. Bottenvattnet får syre bara när saltvatten strömmar in från Nordsjön.' },
        { typ: 'rubrik', text: 'Det begränsande näringsämnet avgör vad som hjälper' },
        { typ: 'text', text: 'Alger behöver både kväve och fosfor i ett visst förhållande. Det ämne som tar slut först kallas det *begränsande näringsämnet|begränsande näringsämne*, eftersom det bestämmer hur mycket som kan växa. I många sjöar är det fosfor, och i stora delar av havet är det kväve. I Östersjön finns det dessutom cyanobakterier, som ofta kallas blågröna alger. De kan ta upp kvävgas direkt ur luften, precis som de kvävefixerande bakterierna på land. Om fosfor finns i överskott kan de alltså växa även när kvävet tar slut. Därför är det särskilt viktigt att minska fosforn i Östersjön, och det är ett skäl till att reningsverken tar bort så stor andel av den.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att för mycket kväve och fosfor ger övergödning och syrebrist. Det stämmer. Fördjupningen visar att de två ämnena beter sig olika, att kvävet kräver två steg i reningsverket, och att Östersjöns lager och långsamma vattenomsättning gör att övergödningen där blir svår att vända.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Kväve tas bort i två steg. Nitrifikationen kräver syre, och denitrifikationen sker utan syrgas. Därför behöver reningsverket två olika bassänger.',
          'Östersjön har saltare vatten vid botten och sötare vatten ovanpå. Lagren blandas dåligt, och vattnet byts bara ut på omkring 30 år.',
          'Det begränsande näringsämnet avgör hur mycket som kan växa. Cyanobakterier kan ta upp kvävgas ur luften, och därför är fosforn särskilt viktig att minska i Östersjön.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
