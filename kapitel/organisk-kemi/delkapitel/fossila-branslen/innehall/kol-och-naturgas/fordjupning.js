/* 📕 FÖRDJUPNING – ur doc/leveranser/fossila-branslen/Kap2-D3-C-Kol-och-naturgas-alla-nivaer-v2.md,
 * omvandlad av verktyg/bygg-bok.js (js/bok/omvandlare.js). Ändra källan och bygg om, inte den här filen. */
Bok.niva('fordjupning', {
  avsnitt: [
    {
      id: 'inledning', titel: 'Inledning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Gränserna är suddigare än de ser ut' },
        { typ: 'text', text: 'Standardtexten delar in kol i sorter, säger att kolet tar syret från järnet och att naturgas ger minst koldioxid. Här ser vi att kolsorterna är stadier i en enda process, vad som egentligen händer i masugnen och varför naturgasens fördel kan försvinna.' },
        { typ: 'underrubrik', text: 'Det här lär du dig' },
        { typ: 'punkter', punkter: [
          'varför torv, brunkol, stenkol och *antracit* är stadier i samma process',
          'hur kolmonoxiden gör arbetet i masugnen, och hur vätgas kan ersätta kolet',
          'varför läckt metan kan göra naturgas lika dålig för klimatet som kol'
        ] },
        { typ: 'ruta', rubrik: 'Så bläddrar du', punkter: [
          'Pilarna bredvid boken, ← och → på tangentbordet, eller svep.',
          'Klicka i innehållet för att gå till en sida.',
          'Stäng eller Esc tar dig tillbaka till delkapitlet. Boken minns var du var.'
        ] }
      ]
    },
    {
      id: 'kolserien', titel: 'Kolserien är en enda process',
      block: [
        { typ: 'rubrik', text: 'Samma material i olika stadier' },
        { typ: 'text', text: 'Torv, brunkol och stenkol är inte tre ämnen. De är samma material i olika stadier av en process som kallas förkolning. Vatten, syre och väte drivs gradvis ut ur det organiska materialet, medan kolet blir kvar. Ju längre processen har gått, desto mindre av allt annat finns kvar.' },
        { typ: 'text', text: 'Det finns ett fjärde stadium: *antracit*, med över 90 procent kol. Antracit är så förkolnat att det knappt ryker när det brinner och brinner nästan utan låga, eftersom de flyktiga ämnena som ger en låga är borta.' },
        { typ: 'rubrik', text: 'Djupet avgör lika mycket som åldern' },
        { typ: 'text', text: 'Var ett kolfält hamnar i serien beror inte bara på åldern, utan på hur djupt det begravdes och hur varmt det blev. Ett ungt kol som hamnat djupt kan vara mer förkolnat än ett gammalt som legat nära ytan. Det förklarar också varför koks liknar antracit. Torrdestillationen gör på några timmar vid 1 000 °C det som naturen gör på miljontals år: driver ut allt flyktigt och lämnar kolet kvar.' }
      ]
    },
    {
      id: 'masugnen', titel: 'Kolmonoxiden gör arbetet i masugnen',
      block: [
        { typ: 'rubrik', text: 'Kolet möter inte malmen direkt' },
        { typ: 'text', text: 'Standardtexten säger att kolet i masugnen tar syret från järnmalmen. Det stämmer om man ser på vad som går in och vad som kommer ut, men det är inte koksen själv som möter malmen. Först reagerar koksen med syret i den luft som blåses in nedtill. Vid de höga temperaturerna bildas kolmonoxid. Sedan stiger kolmonoxiden genom malmen och tar syret ur järnoxiden:' },
        { typ: 'text', text: '\\[\\ce{Fe2O3 + 3 CO -> 2 Fe + 3 CO2}\\]' },
        { typ: 'text', text: 'Kolmonoxiden är en gas och kan tränga in i varje por i malmen. Fast koks kan bara röra malmen där bitarna råkar ligga mot varandra. Det är alltså kontaktytan som avgör, samma princip som gör aktivt kol användbart, som du såg i delkapitlet om kolatomen.' },
        { typ: 'rubrik', text: 'Vätgas kan ta kolets plats' },
        { typ: 'text', text: 'Ståltillverkning står för omkring 7 till 9 procent av världens utsläpp av koldioxid, ungefär två ton koldioxid för varje ton stål. Koldioxiden går inte att rena bort, eftersom den bildas i själva reaktionen. Men syret i järnmalmen kan också tas om hand av vätgas:' },
        { typ: 'text', text: '\\[\\ce{Fe2O3 + 3 H2 -> 2 Fe + 3 H2O}\\]' },
        { typ: 'text', text: 'Samma järnoxid, samma järn, men syret hamnar i vatten i stället för i koldioxid. Försök med den metoden pågår bland annat i Sverige. Om metoden ska minska utsläppen måste vätgasen framställas utan fossila bränslen.' }
      ]
    },
    {
      id: 'lackage', titel: 'Naturgasens fördel kan läcka ut',
      block: [
        { typ: 'rubrik', text: 'Övergångsbränslet' },
        { typ: 'text', text: 'Naturgas ger ungefär hälften så mycket koldioxid som kol för samma mängd energi. Därför har naturgas kallats ett bränsle för övergången, något man går över till på vägen bort från kolet.' },
        { typ: 'rubrik', text: 'Metanet som aldrig brinner' },
        { typ: 'text', text: 'Men naturgas läcker vid borrhålet, i rörledningar, vid pumpstationer och i ledningsnäten under städerna. Metan är en mycket kraftigare växthusgas än koldioxid, omkring 80 gånger kraftigare per kilo räknat över tjugo år. Läckaget behöver därför inte vara stort för att äta upp fördelen. Läcker mer än några få procent av gasen ut oförbränd blir naturgas inte bättre än kol ur klimatsynpunkt.' },
        { typ: 'text', text: 'Hur stort läckaget är har varit svårt att mäta. Mätningar från flygplan och satelliter har under senare år visat högre siffror än vad industrin själv har rapporterat.' },
        { typ: 'rubrik', text: 'Den enklare modellen var inte fel' },
        { typ: 'text', text: 'Standardtexten delar in kol i sorter, säger att kolet tar syret från järnet och att naturgas ger minst koldioxid. Allt det stämmer. Fördjupningen visar att sorterna är stadier i samma process, att det är kolmonoxiden som gör arbetet i masugnen, och att ett bränsles påverkan på klimatet börjar redan där det hämtas upp, inte först i lågan.' },
        { typ: 'lank', till: ['ova', 'sjalvskattning'] }
      ]
    },
    {
      id: 'sammanfattning', titel: 'Sammanfattning', numrerad: false,
      block: [
        { typ: 'rubrik', text: 'Det viktigaste' },
        { typ: 'punkter', punkter: [
          'Torv, brunkol, stenkol och antracit är stadier i förkolningen. Djupet och värmen avgör lika mycket som åldern.',
          'I masugnen bildar koksen först kolmonoxid, och det är kolmonoxiden som tar syret ur järnoxiden.',
          'Med vätgas i stället för kol bildas vatten i stället för koldioxid.',
          'Läckt metan är omkring 80 gånger kraftigare än koldioxid över tjugo år. Därför kan läckage äta upp naturgasens fördel.'
        ] },
        { typ: 'lank', till: ['ova', 'sjalvskattning', 'elevbok'] }
      ]
    }
  ]
});
