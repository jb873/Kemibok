/* 📕 FÖRDJUPNING – ur doc/leveranser/livets-molekyler/Kap2-D6-A-Kolhydrater-alla-nivaer-v3.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Formen avgör vad kolhydraterna gör' },
        { typ: 'text', text: 'Standardtexten ritar glukos som en platt sexhörning och säger att ringarna i stärkelse och cellulosa är vända på olika sätt. Här ser vi vad det betyder närmare: hur ringen verkligen ser ut, varför glukos finns i två former, vad som håller ihop fibrerna, varför jod färgar stärkelse och hur kor kan få energi ur cellulosa.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'att sockerringen är veckad och öppnar sig hela tiden, och vad *alfa-glukos* och *beta-glukos* är',
          'att *vätebindningar|vätebindning* håller ihop cellulosans kedjor',
          'att stärkelse består av *amylos* och *amylopektin*, och varför jod blir blåsvart i stärkelse',
          'varför kor kan bryta ner cellulosa men inte människor'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'ringen', titel: 'Sockerringen är inte platt',
      block: [
        { typ: 'rubrik', text: 'Ringen är veckad' },
        { typ: 'text', text: 'En sexhörning på papper ser plan ut. Men runt varje kolatom pekar bindningarna ut med ungefär 109 graders vinkel, samma vinkel som i metan. En plan sexhörning skulle kräva 120 grader. Ringen viker sig därför, och den vanligaste formen liknar en fåtölj sedd från sidan. Kemister kallar den *stolformen*. I stolformen pekar OH-grupperna antingen ut från ringen eller upp och ner från den, och det avgör hur molekylen kan binda till andra.' },
        { typ: 'rubrik', text: 'Ringen öppnar sig hela tiden' },
        { typ: 'text', text: 'I vattenlösning öppnar sig glukosringen, blir en rak kedja ett ögonblick och sluter sig igen. Bara en liten del av molekylerna är öppna samtidigt, men varje molekyl öppnas och sluts många gånger. När ringen sluts kan OH-gruppen vid den första kolatomen hamna antingen nedåt eller uppåt. Formerna kallas *alfa-glukos* och *beta-glukos*, och i en glukoslösning finns båda samtidigt.' },
        { typ: 'text', text: 'Det är just den OH-gruppen som avgör vilken polysackarid det blir. Stärkelse och glykogen byggs av alfa-glukos. Cellulosa byggs av beta-glukos, och det är därför varannan ring i cellulosan blir vriden.' }
      ]
    },
    {
      id: 'fibrerna', titel: 'Vätebindningar håller ihop fibrerna',
      block: [
        { typ: 'rubrik', text: 'Tusentals svaga bindningar blir starka' },
        { typ: 'text', text: 'Standardtexten säger att cellulosans raka kedjor håller ihop i buntar. Det som håller ihop dem är *vätebindningar|vätebindning*. En vätebindning bildas mellan en väteatom som sitter på en syreatom och en syreatom i en annan molekyl. Det är samma slags krafter mellan molekyler som förklarar att vatten har hög kokpunkt, i Fördjupningen i Materia.' },
        { typ: 'text', text: 'Varje vätebindning är svag. Men cellulosans raka kedjor ligger så nära varandra att OH-grupperna på en kedja når OH-grupperna på nästa, längs hela kedjan. Mellan två kedjor finns tusentals vätebindningar, och tillsammans håller de kedjorna så hårt att vatten inte tränger in. Därför löser sig cellulosa inte i vatten, och därför kan trä bära ett helt träd.' }
      ]
    },
    {
      id: 'spiralen', titel: 'Stärkelsen är en spiral',
      block: [
        { typ: 'rubrik', text: 'Amylos och amylopektin' },
        { typ: 'text', text: 'Stärkelse är en blandning av två ämnen. *Amylos* består av raka kedjor av alfa-glukos som vrider sig till en spiral. *Amylopektin* har förgreningar, så att molekylen liknar en buske. I potatisstärkelse är ungefär en fjärdedel amylos och resten amylopektin. Glykogenet hos djur liknar amylopektin, men det är ännu mer förgrenat. Förgreningarna ger många ändar där enzymerna kan börja klippa, och därför kan kroppen snabbt få ut glukos ur glykogenet när musklerna behöver energi.' },
        { typ: 'rubrik', text: 'Jodet lägger sig i spiralen' },
        { typ: 'text', text: 'Jodlösningen innehåller jod i form av små kedjor av jodatomer. När den möter amylos glider jodkedjorna in i spiralen och lägger sig i mitten, som en tråd i en fjäder. Där absorberar de ljus på ett annat sätt än i lösningen, och färgen blir blåsvart. Socker kan inte bilda någon spiral, och därför ger det ingen färg. Om stärkelselösningen värms upp sträcks spiralen ut, och färgen försvinner tills lösningen svalnat.' },
        // [BILD K7: ny k6-a3, Jod i stärkelsens spiral. Modell, inte foto. En amyloskedja ritad som en spiral av sexhörningar (glukosringar), sedd från sidan. I spiralens mitt en rad lila kulor märkta I (jod). Alt: ”En kedja av glukosringar vrider sig till en spiral. I spiralens mitt ligger en rad jodatomer.” Bildtext Fördjupning: ”Jodet lägger sig i amylosens spiral, och då blir färgen blåsvart.”]
        { typ: 'figur', namn: 'bild', bild: 'img/k6-a3.svg', bredd: 600, hojd: 302, beskrivning: 'En kedja av glukosringar vrider sig till en spiral. I spiralens mitt ligger en rad jodatomer.', bildtext: 'Jodet lägger sig i amylosens spiral, och då blir färgen blåsvart.' }
      ]
    },
    {
      id: 'kon', titel: 'Kon får energi ur cellulosa',
      block: [
        { typ: 'rubrik', text: 'Bakterierna har enzymet' },
        { typ: 'text', text: 'Enzymet som bryter glykosidbindningarna i cellulosa heter *cellulas*. Människan har det inte, och kor har det inte heller. Ändå kan en ko leva på gräs, som till stor del är cellulosa. Förklaringen är att kons största magsäck, våmmen, är full av bakterier som har cellulas. Bakterierna bryter ner cellulosan, och kon får energi ur det som bildas. Termiter klarar trä på samma sätt, med hjälp av mikroorganismer i tarmen.' },
        { typ: 'rubrik', text: 'Hydrolysen går långsamt utan enzym' },
        { typ: 'text', text: 'Kroppen består till stor del av vatten, och hydrolysen förbrukar vatten. Glykosidbindningarna borde alltså brytas av sig själva. Det gör de också, men så långsamt att det inte märks. Ett enzym kan göra samma hydrolys miljontals gånger snabbare. Det är därför det är enzymerna, och inte vattnet, som bestämmer vilka kolhydrater som bryts ner och när.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten ritar glukos som en platt sexhörning, säger att ringarna i stärkelse och cellulosa är vända på olika sätt och att raka kedjor håller ihop i fibrer. Det stämmer. Fördjupningen visar att ringen är veckad, att vändningen beror på en enda OH-grupp, att fibrerna hålls ihop av tusentals vätebindningar och att stärkelsens spiral förklarar jodfärgen.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Sockerringen är veckad i en stolform. I lösning öppnar och sluter den sig hela tiden, och glukos finns då som alfa-glukos och beta-glukos.',
          'Stärkelse och glykogen byggs av alfa-glukos, cellulosa av beta-glukos.',
          'Vätebindningar mellan cellulosans raka kedjor gör fibrerna starka och olösliga i vatten.',
          'Stärkelse består av amylos, som bildar en spiral, och förgrenat amylopektin. Jod lägger sig i amylosens spiral och blir blåsvart.',
          'Kor kan leva på gräs eftersom bakterierna i våmmen har enzymet cellulas.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
