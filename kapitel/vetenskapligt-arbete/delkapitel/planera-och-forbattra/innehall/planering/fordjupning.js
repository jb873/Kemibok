/* 📕 FÖRDJUPNING – ur doc/leveranser/vetenskapligt-arbete/Kap0-D2-B-En-planering-som-gar-att-lita-pa-alla-nivaer-v1.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'En planering kan göras ännu säkrare' },
        { typ: 'text', text: 'Standardtexten visar hur man ändrar en sak i taget och håller resten lika. Här ser vi två sätt som gör en planering ännu säkrare: att jämföra med prov där svaret redan är känt, och att mäta flera gånger under samma försök i stället för bara en gång.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'vad ett positivt och ett negativt *kontrollprov* är',
          'varför kontrollprov visar att metoden fungerar',
          'hur en *mätserie* med jämna mellanrum ger mer information än en enda mätning'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'kontrollprov', titel: 'Kontrollprov visar att metoden fungerar',
      block: [
        { typ: 'rubrik', text: 'Ett känt prov att jämföra med' },
        { typ: 'text', text: 'Om man vill undersöka om ett okänt vitt pulver innehåller stärkelse kan man droppa jodlösning på det, eftersom stärkelse blir blåsvart med jod. Men ett resultat från bara det okända pulvret säger inte så mycket. Om ingen färg syns kan det bero på att jodlösningen är för gammal. Därför gör man också ett *kontrollprov*, alltså ett prov där svaret redan är känt. Ett positivt kontrollprov innehåller säkert stärkelse, till exempel potatismjöl, och ska bli blåsvart. Ett negativt kontrollprov innehåller säkert ingen stärkelse, till exempel rent vatten, och ska inte ändra färg.' },
        // [BILD B4: ny v2-b4, tre provrör under varandra med jodlösning: det okända provet, ett positivt kontrollprov med potatismjöl och ett negativt kontrollprov med rent vatten, jämförelse]
        { typ: 'figur', namn: 'bild', bild: 'img/v2-b4.svg', bredd: 440, hojd: 238, beskrivning: 'Tre provrör med jodlösning. Det okända provet och det positiva kontrollprovet med potatismjöl har blivit blåsvarta. Det negativa kontrollprovet med rent vatten har kvar jodlösningens gulbruna färg.', bildtext: 'Kontrollproven visar att jodlösningen fungerar. Först då går det att lita på det okända provet.' },
        { typ: 'rubrik', text: 'Kontrollproven gör resultatet tolkbart' },
        { typ: 'text', text: 'Om det positiva kontrollprovet blir blåsvart och det negativa inte ändrar färg, vet man att metoden fungerar. Först då kan man lita på det man ser hos det okända provet. På nationella prov kan en planering med kontrollprov eller en referenslösning ge den högsta nivån, eftersom den visar att eleven har tänkt på hur resultatet ska kunna tolkas.' }
      ]
    },
    {
      id: 'matserie', titel: 'En mätserie ger mer än en enda mätning',
      block: [
        { typ: 'rubrik', text: 'Mät med jämna mellanrum' },
        { typ: 'text', text: 'I Standardtexten mäts bara tiden tills tabletten har löst sig. Men brustablettens reaktion kan också följas medan den pågår. Om glaset med vatten och tabletten står på en våg, minskar massan efter hand, eftersom koldioxiden lämnar glaset som gas. Läser man av massan var 15:e sekund får man en *mätserie* som visar hur snabbt reaktionen går i början, i mitten och mot slutet.' },
        // [BILD B5: ny v2-b5, ett glas med en brustablett på en våg och en tabell med massan avläst var 15:e sekund, uppställning]
        { typ: 'figur', namn: 'bild', bild: 'img/v2-b5.svg', bredd: 440, hojd: 196, beskrivning: 'Ett glas med vatten och en brustablett som bubblar står på en våg som visar 254,2 gram. Bredvid står en tabell där massan har lästs av var 15:e sekund, från 254,6 gram vid start till 253,8 gram efter 60 sekunder.', bildtext: 'Massan minskar när koldioxiden lämnar glaset, snabbt i början och långsamt mot slutet.' },
        { typ: 'rubrik', text: 'Mätserien visar förloppet' },
        { typ: 'text', text: 'En enda tid säger bara när reaktionen är klar. En mätserie visar hela förloppet och gör det möjligt att jämföra kallt och varmt vatten vid varje tidpunkt. Det kräver mer av planeringen: man måste bestämma i förväg hur ofta man läser av och vad som ska räknas som start.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten säger att en bra planering ändrar en sak i taget, håller resten lika och upprepar försöket. Det gäller fortfarande. Kontrollprov och mätserier bygger vidare på samma idé och gör det ännu lättare att lita på resultatet.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Ett positivt kontrollprov ska ge utslag och ett negativt ska inte göra det. Tillsammans visar de att metoden fungerar.',
          'En mätserie med jämna mellanrum visar hur en förändring går till, inte bara när den är klar.',
          'Båda bygger på samma grund som Standardtexten: en sak ändras, resten hålls lika.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
