/* 📘 STANDARD – ur doc/leveranser/kolatomen/Kap2-D1-A-Kolforeningar-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('standard', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Kol är ett ovanligt mångsidigt grundämne' },
        { typ: 'text', text: 'Kolatomer kan bindas samman på många olika sätt och samtidigt binda till andra atomslag, till exempel väte, syre och kväve. Därför kan kol bilda ett mycket stort antal olika kemiska föreningar. Det finns miljontals kända kolföreningar, och nya framställs hela tiden. Den del av kemin som framför allt handlar om dessa ämnen kallas *organisk kemi*.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'varför organisk kemi heter som den gör, och vad som räknas som *kolföreningar|kolförening*',
          'hur kolatomens fyra bindningar kan fördelas och skrivas med olika formler',
          'hur kolatomer binder till varandra i kedjor, grenar och ringar'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'organisk', titel: 'Organisk kemi handlar om kolföreningar, inte om liv',
      block: [
        { typ: 'rubrik', text: 'Namnet kommer från tron att vissa ämnen krävde liv' },
        { typ: 'text', text: 'Namnet organisk kemi kommer från en tid då kemister trodde att vissa ämnen bara kunde bildas i levande organismer. Ämnen som socker, fett och alkohol hade man hittat i växter och djur, och därför kallades de organiska ämnen. Man trodde att det krävdes någon form av särskild livskraft för att tillverka dem.' },
        { typ: 'rubrik', text: 'Försök i laboratorium visade att livskraften inte behövdes' },
        { typ: 'text', text: 'Under 1800-talet visade kemister att detta inte stämde. Organiska ämnen kunde framställas i laboratorier utan att någon levande organism var inblandad. Ett av de första exemplen var urinämne, som hade hittats i urin. År 1828 lyckades den tyske kemisten Friedrich Wöhler tillverka urinämne av ämnen som räknades som oorganiska. Tanken på en livskraft försvann inte på en gång, men under årtiondena som följde visade fler och fler försök samma sak. Trots att förklaringen med livskraft övergavs behöll man namnet *organisk kemi*.' },
        // [BILD A1: befintlig k1-a1, Organiskt och oorganiskt kol, oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k1-a1.svg', bredd: 760, hojd: 330, beskrivning: 'Två grupper av molekyler. Till vänster metan, etanol, socker och fett, märkta organiska ämnen. Till höger koldioxid och karbonat, märkta oorganiska. Under båda står att alla innehåller kol.', bildtext: 'Gränsen mellan organiskt och oorganiskt följer inte molekylernas byggnad, utan kemins historiska indelning.' },
        { typ: 'rubrik', text: 'Organisk kemi är kemin om kolföreningar' },
        { typ: 'text', text: 'I dag handlar organisk kemi därför inte om huruvida ett ämne är levande eller kommer från en levande organism. Organisk kemi är i stället den del av kemin som studerar *kolföreningar|kolförening* och deras egenskaper och reaktioner.' },
        { typ: 'text', text: 'Nästan alla organiska föreningar innehåller kol tillsammans med väte, och många innehåller också syre, kväve, svavel eller andra atomslag. Exempel på organiska ämnen är metan, etanol, bensin, matolja, socker, proteiner och många plaster.' },
        { typ: 'text', text: 'Det finns samtidigt några enkla kolföreningar som av tradition brukar räknas till den oorganiska kemin. Dit hör koldioxid, kolmonoxid, kolsyra och olika karbonater, till exempel kalksten. Att koldioxid inte räknas som organiskt beror alltså inte på molekylen i sig, utan på hur kemin historiskt har delats in.' }
      ]
    },
    {
      id: 'bindningar', titel: 'Kolatomen bildar fyra bindningar som kan skrivas på flera sätt',
      block: [
        { typ: 'rubrik', text: 'Kolatomen delar sina fyra valenselektroner' },
        { typ: 'text', text: 'Förklaringen till att kol kan bilda så många olika föreningar finns i kolatomens elektroner. En kolatom har fyra valenselektroner. Den delar dem med andra atomer i *kovalenta bindningar|kovalent bindning* (elektronparbindningar), på samma sätt som du läste om i delkapitlet om joner och kemiska bindningar. Med fyra delade elektronpar får kolatomen åtta elektroner i det yttersta skalet. En kolatom bildar därför sammanlagt fyra bindningar.' },
        { typ: 'rubrik', text: 'Kolatomens fyra bindningar kan fördelas på olika sätt' },
        { typ: 'text', text: 'Det enklaste exemplet är metan. I en metanmolekyl binder en kolatom till fyra väteatomer, och kolatomen får därmed sina fyra bindningar. Ämnet skrivs \\(\\ce{CH4}\\).' },
        { typ: 'text', text: 'Bindningarna behöver inte vara fyra stycken till fyra olika atomer. I en *dubbelbindning* delar två atomer på två elektronpar, och i en *trippelbindning* på tre. Summan ska ändå alltid bli fyra: en kolatom kan ha fyra enkelbindningar, två enkelbindningar och en dubbelbindning, eller en enkelbindning och en trippelbindning.' },
        // [BILD A3: befintlig k1-a3, Fyra bindningar kan fördelas olika, oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k1-a3.svg', bredd: 760, hojd: 260, beskrivning: 'Tre molekyler med två kolatomer vardera. I den första sitter kolatomerna ihop med ett streck och bär tre väteatomer var, i den andra med två streck och två väteatomer var, i den tredje med tre streck och en väteatom var. Vid varje molekyl står en uträkning som ger fyra.', bildtext: 'Ett dubbelstreck räknas som två bindningar och ett trippelstreck som tre. Summan blir alltid fyra.' },
        { typ: 'rubrik', text: 'Samma molekyl kan skrivas med olika slags formler' },
        { typ: 'text', text: 'I delkapitlet om grundämnen, molekyler och kemiska föreningar mötte du *summaformeln|summaformel* (som också kallas molekylformel) och *strukturformeln|strukturformel*. Summaformeln visar vilka atomslag som ingår och hur många atomer av varje slag. Strukturformeln visar bindningarna med streck.' },
        { typ: 'text', text: 'När molekylerna blir stora blir strukturformlerna svårlästa. Då används en *kondenserad formel*, där varje kolatom skrivs med sina väteatomer direkt efter sig. Propan har summaformeln \\(\\ce{C3H8}\\), men den kondenserade formeln \\(\\ce{CH3CH2CH3}\\) visar också i vilken ordning atomerna sitter, utan att man behöver rita ut tio streck.' },
        // [BILD A2: propan skriven på tre sätt, struktur: summaformeln C₃H₈, strukturformeln med alla bindningar utritade och den kondenserade formeln CH₃CH₂CH₃, bredvid varandra med namnen under. Ersätter v1:s bild ”Metan skriven på tre sätt”, som upprepade Materia m3-c2]
        { typ: 'figur', namn: 'bild', bild: 'img/k1-a2.svg', bredd: 760, hojd: 250, beskrivning: 'Propan skriven på tre sätt: summaformeln C₃H₈, en strukturformel där tre kolatomer i rad binder åtta väteatomer, och den kondenserade formeln CH₃CH₂CH₃.', bildtext: 'Samma molekyl kan skrivas på tre sätt. Summaformeln räknar atomerna, strukturformeln visar alla bindningar och den kondenserade formeln är en kortform.' }
      ]
    },
    {
      id: 'kedjor', titel: 'Kolatomer binder till varandra i kedjor, grenar och ringar',
      block: [
        { typ: 'rubrik', text: 'Kolatomer binder starkt till varandra' },
        { typ: 'text', text: 'Det är inte bara förmågan att bilda fyra bindningar som gör kol speciellt. En annan mycket viktig egenskap är att kolatomer kan bilda starka bindningar till andra kolatomer.' },
        { typ: 'text', text: 'En kolatom kan binda till en annan kolatom, som kan binda till ytterligare en, och så vidare. Därmed bildas *kolkedjor|kolkedja*. Kedjorna kan bestå av några få kolatomer, men de kan också innehålla hundratals eller tusentals. Det är ovanligt: de flesta grundämnen kan inte bilda långa kedjor med sig själva.' },
        { typ: 'rubrik', text: 'Kedjorna kan grena sig och slutas till ringar' },
        { typ: 'text', text: 'Kolkedjorna behöver inte vara raka. En kolatom kan binda till flera andra kolatomer, vilket gör att kedjan kan förgrena sig. Då bildas en *grenad kolkedja*. Kolatomer kan också kopplas samman så att kedjan sluts och bildar en *ring*.' },
        { typ: 'text', text: 'Det betyder att samma antal kolatomer kan kopplas samman på flera olika sätt. Även om två ämnen innehåller samma atomslag och lika många atomer kan atomerna vara sammanbundna olika. Då bildas olika ämnen med olika egenskaper.' },
        // [BILD A4: befintlig k1-a4, Kedja, gren och ring, oförändrad]
        { typ: 'figur', namn: 'bild', bild: 'img/k1-a4.svg', bredd: 760, hojd: 250, beskrivning: 'Tre strukturer av sex kolatomer vardera: en rak kedja, en grenad kedja och en ring. Över dem står att det är sex kolatomer i alla tre.', bildtext: 'Samma antal kolatomer kan kopplas samman som kedja, gren eller ring, och ger då ämnen med olika egenskaper.' },
        { typ: 'rubrik', text: 'Andra atomslag kan kopplas till kolkedjan' },
        { typ: 'text', text: 'Till kolkedjan kan dessutom andra atomer och atomgrupper bindas. Några väteatomer kan exempelvis ersättas av syre-, kväve- eller halogenatomer. Varje förändring av molekylens uppbyggnad kan påverka ämnets egenskaper.' },
        { typ: 'text', text: 'Ur ett litet antal atomslag kan därför ett enormt antal olika molekyler byggas. Det är grunden för den organiska kemins variation, från enkla ämnen som metan till bränslen, läkemedel, plaster och de stora molekyler som bygger upp levande organismer.' },
        { typ: 'text', text: 'I det här kapitlet möter du de fyra stora grupperna av kolföreningar i tur och ordning: kolväten, som bara innehåller kol och väte, alkoholer, organiska syror och estrar. Sist kommer livets molekyler.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Organisk kemi är kemin om kolföreningar. Namnet kommer från den gamla tron att en livskraft behövdes. Wöhler tillverkade urinämne 1828, och efter hand övergavs tanken.',
          'Några enkla kolföreningar räknas av tradition till den oorganiska kemin: koldioxid, kolmonoxid, kolsyra och karbonater.',
          'Kolatomen har fyra valenselektroner och bildar fyra kovalenta bindningar. De kan vara enkel-, dubbel- eller trippelbindningar, men summan blir alltid fyra.',
          'Summaformeln visar antalet atomer, strukturformeln bindningarna och den kondenserade formeln i vilken ordning atomerna sitter.',
          'Kolatomer binder starkt till varandra i kedjor, grenar och ringar, och andra atomslag kan kopplas på. Därför finns det miljontals kolföreningar.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
