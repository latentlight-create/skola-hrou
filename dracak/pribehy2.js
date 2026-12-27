/* Příběhy, druhá část (zápis viz pribehy1.js). */
'use strict';
PR.more={n:'Moře mlhy',p:'Lodě v oblacích honí ostrov, který utíká',k:'pristav',barvy:['#4b3f86','#faf5ff','#c25a3a'],start:'m1',s:{
m1:{k:'pristav',h:['ruza'],t:'Moře mlhy nemá vodu. Lodě tu plují po mracích a ryby létají jako vrabci. Kapitánka Rezavá Růža hledá posádku. Honí ostrov, který jí pořád utíká.',v:[
 ['Nastoupit na její loď','m2'],
 ['Půjčit si vlastní loďku','m3',{cena:2}],
 ['Schovat se na lodi v sudu','m2',{r:'Sud je plný kyselých okurek. Cestuješ zadarmo, ale ještě týden budeš vonět jako svačina.'}]]},
m2:{k:'paluba',h:['ruza'],t:'Loď Plechová velryba vrže a kýchá páru. „Každý tu něco dělá,“ řekne Růža. „Kormidlo, kuchyně, nebo strážní koš?“',v:[
 ['Kormidlo','m4'],['Kuchyně','m5'],['Strážní koš','m7'],
 ['Ukázat jí tajný pirátský pozdrav','m4',{post:['zlodejka','piratka'],dej:'mapa',r:'Růža zasalutuje, utře si oko a dá ti půlku staré mapy. „Druhou půlku snědl papoušek.“'}]]},
m3:{k:'mlha',h:['svetlo'],t:'Loďka je vana s plachtou. Za hodinu nevíš, kde je nahoře. Pak v mlze něco zabliká. Maják? Ale maják by se neměl houpat.',v:[
 ['Plout za světlem','m_majak'],
 ['Zablikat zpátky lucernou','m6',{vec:'lucerna',r:'Světlo má na čele obrovská ryba. „Konečně si se mnou někdo povídá!“ zabliká. A z vděčnosti tě kousek odtáhne.'}],
 ['{Z} najde cestu nad mlhou','m6',{zv:'leta',r:'{Z} vyletí nad mlhu a zpátky přinese dobrou zprávu, správný směr a jednu zmatenou rybu.'}],
 ['Plout radši na druhou stranu','m4',{r:'Žuch! Narazíš do Plechové velryby. Růža tě vytáhne hákem i s vanou. „Hodíš se mi ke kormidlu!“'}]]},
m_majak:{k:'mlha',h:['ryba'],konec:'smrt',n:'Maják nebyl maják',t:'Byla to lucernička na čele obří mlžné ryby. Vana se jí líbila, tak si ji nechala. Tebe taky.'},
m5:{k:'kuchyne',h:['ploutvicka'],t:'Kuchař Ploutvička míchá polévku z mraků a podá ti solničku. „Kdo ji osolí špatně, jde přes palubu!“',v:[
 ['Nasypat tam celou solničku','m_paluba'],
 ['Nesolit vůbec','m4',{dej:'chleba',r:'„To je geniální!“ rozpláče se kuchař a slzami se polévka osolí sama. Za odměnu dostaneš bochník chleba.'}],
 ['Přidat med','m4',{vec:'med',ber:'med',mince:4,r:'Z polévky je cukrová vata! Celá posádka se lepí, jásá a skládá se ti na čtyři zlaťáky.'}],
 ['Okořenit ji po svém','m4',{post:['carodejnice','bylinarka'],dej:'mapa',r:'Polévka zabublá a na hladině se nakreslí ostrov s očima. Rychle si ho obkreslíš na ubrousek. Je z toho mapa!'}]]},
m_paluba:{k:'mlha',konec:'prusvih',n:'Mrak číslo osm',t:'Polévka zahřmí, zaprší a praskne. Kuchař drží slovo. Přistaneš na mraku číslo osm a čekáš na autobus. Podle jízdního řádu jezdí jednou za sto let.'},
m7:{k:'kos',h:['hejno'],t:'Z koše vidíš celé nebe. Hejno létajících ryb letí divně. Oblétá něco obrovského, co není vidět.',v:[
 ['Zakřičet: Země na obzoru!','m4',{r:'Celá posádka přiběhne k zábradlí a loď se nakloní. Nikde nic. Růža přesto řekne: „Dobrý hlas!“'}],
 ['Zapískat na ryby flétnou','m4',{vec:'fletna',dej:'mapa',r:'Ryby si ti sednou na ramena a jedna vyplivne zmačkaný papír. Půlka mapy!'}],
 ['{Z} prohledá koš','m4',{zv:'mala',dej:'mapa',r:'{Z} vyleze z koše s kusem papíru v zubech. Je to půlka mapy a trochu okousaná.'}],
 ['Chytit se hejna a letět','m_hejno']]},
m_hejno:{k:'mlha',h:['hejno'],konec:'prusvih',n:'Máma čtyř tisíc rybiček',t:'Ryby tě nesou tři dny. Pak tě posadí na mrak a snesou ti k nohám jikry. Teď jsi máma čtyř tisíc rybiček a všechny chtějí pohádku.'},
m4:{k:'boure',h:['vir'],t:'Před lodí se otevře mračný vír. Blýská se v něm a dokola se točí tři ztracené lodě a jeden klavír.',do:'m6',moci:{
 kouzla:['Vyčarovat obří špunt','Špunt sedne, vír udělá glo, glo, glo a je z něj docela slušný rybník.'],
 rostliny:['Hodit do víru semínko','Z víru vyroste leknín velký jako náměstí. Loď po něm přejede a neudělá ani čárku.'],
 kamen:['Zvednout z mlhy skálu','Z mlhy vyskočí skála a loď se od ní odrazí jako míč. Na skále zůstane jen kuchařova bota.'],
 myslenky:['Zeptat se víru, co mu je','„Točí se mi hlava,“ myslí si vír. Poradíš mu, ať se chvíli točí na druhou stranu. Uleví se mu a zmizí.'],
 zrcadlo:['Proplout zrcátkem','Roztáhneš zrcátko tak, až se do něj vejde celá loď. Vyplujete za vírem, jen pravá strana je teď vlevo.'],
 nevid:['Zneviditelnit celou loď','Vír loď hledá, otáčí se za ní a zamotá se sám do sebe. Zbude z něj mašle.'],
 cas:['Zastavit čas','Vír ztuhne jako pudink. Posádka si odskočí zahrát na klavír a pak plujete dál.'],
 pocasi:['Bouřku pořádně seřvat','„A dost!“ křikneš. Bouřka se zastydí, uklidí blesky do mraku a příště prý zavolá předem.']},v:[
 ['Zatočit doleva','m6',{r:'Loď se nakloní, kuchař taky. Vír mine záď o jeden jediný vlásek. Kuchařův.'}],
 ['Zatočit doprava','m_klavir'],
 ['Plout rovně prostředkem','m6',{r:'Uprostřed víru je klid a ticho. Dáte si čaj, zametete palubu a vyplujete druhou stranou.'}],
 ['Napnout plášť jako plachtu','m6',{vec:'plast',r:'Plášť chytí vítr a loď poskočí jako žába. Vír jen sklapne naprázdno.'}]]},
m_klavir:{k:'boure',h:['vir'],konec:'smrt',n:'Poslední písnička',t:'Vír vás vcucne. Poslední, co slyšíš, je docela hezká písnička. Ten klavír hraje sám a teď má konečně publikum.'},
m6:{k:'mlha',h:['ostrov'],t:'Z mlhy vyplave ostrov s palmou. Jakmile se přiblížíte, popojede kousek dál. „Vidíš ho, uličníka?“ řve Růža.',v:[
 ['Vystřelit na něj kotvu','m8',{r:'Kotva se zasekne do písku a ostrov řekne: „Au.“ Přitáhneš se a vyskočíš na pláž.'}],
 ['Zahrát si s ním na schovávanou','m9',{r:'Celá posádka zavře oči a počítá do sta. Ostrov to nevydrží a přijede se podívat, jestli ho hledáte.'}],
 ['Hodit laso na palmu','m8',{vec:'lano',r:'Napoprvé! Růža uznale hvízdne a ty se po laně přesuneš na pláž.'}],
 ['Skočit na pláž přímo z paluby','m8',{post:['jezdkyne','vlkodlacka'],r:'Rozběh, skok, kotoul. Posádka zvedne tabulky s čísly: devět, devět, deset.'}],
 ['Podívat se do půlky mapy','m9',{vec:'mapa',r:'Na kraji je napsáno: „Nehonit. Je plachá.“ Zastavíte motory, počkáte a ostrov přijede sám.'}],
 ['{Z} k ostrovu přičichne','m9',{zv:'cich',r:'Písek, palma… a želva! {Z} kýchne. Ten ostrov je živý! Zastavíte a on se pomalu otočí.'}]]},
m8:{k:'plaz',t:'Sotva stojíš na pláži, ostrov se rozjede! Kopec se zvedá, palmy se klátí a písek se sype do mlhy. Drž se!',do:'m9',moci:{
 kouzla:['Vyčarovat sedlo','Na písku se objeví sedlo velké jako postel. Nasedneš a ostrov zpomalí, protože ho to lechtá.'],
 rostliny:['Zavolat palmy','Palmy se k tobě skloní a chytí tě za ruce jako na kolotoči.'],
 kamen:['Ztěžknout jako balvan','Nohy ti ztěžknou jako kámen. Ostrov sebou může házet, jak chce, ty stojíš.'],
 myslenky:['Poslechnout si ostrov','„Zase mě honí!“ myslí si ostrov. On myslí! Pošleš mu, že jsi hodná, a zastaví.'],
 zrcadlo:['Skočit do lesklé louže','Skočíš do louže a vylezeš z jiné, úplně vpředu. Tam, kde má ostrov hlavu.'],
 nevid:['Zmizet mu z očí','Ostrov tě přestane vidět, uklidní se a zastaví. Počkat… ostrov má oči?'],
 cas:['Zastavit čas','Palmy ztuhnou v předklonu. V klidu dojdeš dopředu a zjistíš, že ostrov má hlavu.'],
 pocasi:['Rozfoukat mlhu','Mlha zmizí a ostrov poprvé po letech vidí na cestu. Přestane se bát a zastaví.']},v:[
 ['{Z} tě vynese na kopec','m9',{zv:'jizda',r:'{Z} běží proti písku, funí a doběhne až nahoru. Odtud je vidět… hlava?'}],
 ['Zatlouct kolík a držet se ho','m9',{vec:'kladivo',r:'Ťuk, ťuk. „To lechtá!“ ozve se zespodu a ostrov se zastaví, aby se mohl zasmát.'}],
 ['Lehnout si do písku a čekat','m9',{r:'Ostrov se lekne, že ti ublížil, a okamžitě zastaví. „Holčičko?“ ozve se zepředu.'}],
 ['Obejmout palmu','m_kokos']]},
m_kokos:{k:'plaz',h:['kokos'],konec:'smrt',n:'Kokos',t:'Palma drží. Kokos ne. Bum.'},
m9:{k:'mlha',h:['zelva'],t:'Z mlhy se zvedne hlava velká jako škola. Ostrov je prastará želva! „Proč mě pořád honíte?“ ptá se smutně. „Já jen hledám svoje vejce.“',v:[
 ['Slíbit jí pomoc','m10'],['Zeptat se na poklad','m_poklad'],['Zavolat Růžu s harpunou','m_potopa'],
 ['Nakreslit jí mapu podle hvězd','m_mapa',{post:['princezna','hvezdarka']}]]},
m_poklad:{k:'plaz',h:['ruza'],konec:'dobry',n:'Poklad pod palmou',t:'„Poklad? Ten mě tlačí pod třetí palmou, prosím, vezmi si ho.“ Růža si koupí novou loď a ta stará je tvoje. I s kuchařem.'},
m_potopa:{k:'mlha',konec:'prusvih',n:'Na dně mlhy',t:'Želva se urazí a ponoří se. I s lodí. I s tebou. Dole v mlze je ticho, vlhko a najdeš tam všechny ztracené ponožky světa.'},
m_mapa:{k:'mlha',h:['zelva','vejce'],konec:'tajny',n:'Želví hvězdářka',t:'Podle tvojí mapy najde želva vejce ještě tu noc. Na krunýři ti postaví hvězdárnu. Je to jediná na světě, která se hýbe, a proto vidí nejvíc.'},
m10:{k:'mlha',h:['vejce','rackove'],t:'Vejce leží na mraku a něco v něm ťuká. Nad ním krouží hladoví mlhoví rackové.',v:[
 ['Zahnat racky křikem','m_chuva'],['Nakrmit racky chlebem','m_racci',{vec:'chleba',ber:'chleba'}],
 ['Postavit kolem vejce ohrádku','m_chuva',{post:['selka','kovarka'],r:'Kůl, prkno, hřebík, hotovo. Rackové ťukají na branku a slušně prosí, jestli můžou dál. Nemůžou.'}],
 ['Sednout si na vejce','m_ostrov'],['Vzít vejce a utéct','m_zlodejka']]},
m_chuva:{k:'plaz',h:['zelva'],konec:'dobry',n:'Želví chůva',t:'Vejce praskne a vykulí se želvička velká jako stůl. Želva pláče radostí, až stoupne mlha. Hlídáš každý pátek a želvička ti říká teto.'},
m_racci:{k:'mlha',h:['rackove'],konec:'tajny',n:'Racčí letka',t:'Rackové dojedí, zasalutují a hlídají vejce, dokud se nevylíhne. Od té doby ti létají nad hlavou v úhledném tvaru srdce. Nebo rohlíku.'},
m_ostrov:{k:'plaz',h:['vejce'],konec:'tajny',n:'Vlastní ostrov',t:'Prask! Vykoukne želvička s jednou maličkou palmou na zádech a řekne ti mami. Máš vlastní ostrov. Zatím velký jako taburet, ale poroste.'},
m_zlodejka:{k:'mlha',h:['zelva'],konec:'prusvih',n:'Pomalá pomsta',t:'Želva se za tebou plazí. Jde strašně pomalu, ale nikdy nespí. Utíkáš už čtrnáct let a vejce ti mezitím vyrostlo nad hlavu.'}
}};
PR.led={n:'Ledové království',p:'Král prohrál jaro v kartách',k:'zima',barvy:['#17406f','#f3fbff','#d8344a'],start:'s1',s:{
s1:{k:'zima',t:'V Ledovém království je zima už sedm let. Král Rampouch totiž prohrál jaro v kartách. Vyhrála ho Sněžná babice a schovala ho do krabice od bot.',v:[
 ['Jít nejdřív za králem','s2'],['Jít rovnou hledat babici','s3'],
 ['Postavit sněhuláka','s3',{dej:'plast',r:'Sněhulák oživne, poděkuje a daruje ti svůj plášť. Stejně mu v něm bylo strašné horko.'}]]},
s2:{k:'ledsal',h:['rampouch'],t:'Král Rampouch sedí na trůnu a svírá poslední kartu. „Ještě jednu hru,“ drmolí. „Vsadím trůn. Nebo ponožky. Nebo tebe!“',v:[
 ['Zahrát si s ním','s3',{dej:'karta',r:'Vyhraješ hned napoprvé, protože král drží karty obráceně. Dostaneš jeho poslední srdcové eso.'}],
 ['Vzít ho s sebou','s_chuva'],
 ['Domluvit mu jako královna','s3',{post:['princezna','hvezdarka'],dej:'karta',mince:3,r:'„Tak dost, Rampouchu!“ Král zrudne, odevzdá ti srdcové eso i tři zlaťáky a slíbí, že půjde spát.'}],
 ['Vytratit se po špičkách','s3']]},
s_chuva:{k:'zima',h:['rampouch'],konec:'prusvih',n:'Královská chůva',t:'Král chce čůrat. Pak pít. Pak domů. Pak zase čůrat. Než dojdete k první závěji, je ti devadesát a on chce čůrat.'},
s3:{k:'rozcestiled',t:'Za hradbami se cesta dělí. Vlevo zamrzlé jezero, vpravo bouda, ze které to štěká, a rovně ledové bludiště.',v:[
 ['Doleva přes jezero','s4'],['Doprava za štěkáním','s5'],['Rovně do bludiště','s6'],
 ['{Z} zná zkratku přes hřeben','s7',{zv:'jizda',r:'{Z} letí po hřebeni a sníh se za vámi zvedá jako šlehačka. Za chvilku vidíš babičin komín.'}]]},
s4:{k:'jezero',h:['stinryby'],t:'Led je průhledný jako okno. Pod ním plave obrovský stín a dělá přesně stejné kroky jako ty.',v:[
 ['Dupnout si','s_stin'],
 ['Jít po špičkách','s6',{r:'Stín jde po špičkách taky. Na druhém břehu ti zamává ploutví. Chtěl si jenom hrát.'}],
 ['Drobit mu chleba do dírky v ledu','s6',{vec:'chleba',ber:'chleba',mince:5,r:'Z dírky vykoukne kapr velký jako skříň. Poděkuje a dá ti pět zlaťáků, které spadly rybářům.'}],
 ['Klouzat se po břiše','s6',{post:['zlodejka','piratka'],dej:'karta',r:'Stín nestíhá! Cestou sebereš ze sněhu srdcové eso. Někdo ho tu ztratil a určitě nehrál poctivě.'}]]},
s_stin:{k:'jezero',h:['stinryby'],konec:'smrt',n:'Křup a ham',t:'Led řekne křup. Stín řekne ham. Pak je zase klid a led zamrzne ještě hladší než předtím.'},
s5:{k:'bouda',h:['husky3'],t:'V boudě bydlí dvanáct huskyů a všichni mluví naráz. „Závod! Závod! Bez musherky nemůžem!“ Postroj ti podávají v zubech.',v:[
 ['Zapřáhnout a vyrazit','s7',{r:'Dvanáct psů má dvanáct názorů na to, kde je vpřed. Ale ta rychlost! Za chvilku jste u babičiny chalupy.'}],
 ['{Z} se jich na něco zeptá','s7',{zv:'cich',dej:'rada',r:'Haf, vrr, haf. Psi prozradí tajemství: Sněžná babice se strašně bojí lechtání. A pak vás tam svezou.'}],
 ['Zavýt s nimi','s7',{post:['jezdkyne','vlkodlacka'],mince:3,r:'Smečka tě přijme. Dostaneš čestné místo na saních a tři zlaťáky, které si psi šetřili na buřty.'}],
 ['Podrbat je všechny','s_drbani']]},
s_drbani:{k:'bouda',h:['husky3'],konec:'prusvih',n:'Věčné drbání',t:'Začneš prvním. Když dojdeš k dvanáctému, první je zase nepodrbaný. A tak pořád dokola. Je to hezký život, jen trochu chlupatý.'},
s6:{k:'bludiste',t:'V ledovém bludišti každou chvíli do něčeho vrazíš nosem. Zleva táhne teplo, zprava se někdo směje a rovně je tma.',v:[
 ['Doleva za teplem','s7',{r:'Teplo jde z krbu, který si tu někdo zapomněl. Ohřeješ si nos a za krbem je východ.'}],
 ['Doprava za smíchem','s_ozvena'],['Rovně do tmy','s_rampouch'],
 ['Do tmy, ale s lucernou','s7',{vec:'lucerna',mince:4,r:'Světlo ukáže obří rampouch přesně nad tvojí hlavou. Obejdeš ho a najdeš měšec se čtyřmi zlaťáky.'}],
 ['Udělat si dveře kladivem','s7',{vec:'kladivo',r:'Ťuk, ťuk, křach. Ze zdi vypadne dokonalý obdélník. Dokonce s kukátkem.'}],
 ['{Z} najde škvíru','s7',{zv:'mala',r:'{Z} proběhne škvírou, zevnitř se do ní opře a ledová stěna se otočí jako tajné dveře.'}]]},
s_ozvena:{k:'bludiste',konec:'prusvih',n:'Honička s ozvěnou',t:'Je to tvůj vlastní smích, jen o hodinu starší. Honíš ho dokola, přijde ti to k smíchu, a tak je ho čím dál víc.'},
s_rampouch:{k:'bludiste',konec:'smrt',n:'Unavený rampouch',t:'Ve tmě visel rampouch. Velký, starý a už moc unavený z visení.'},
s7:{k:'chalupavenku',h:['snehulak'],t:'Před babičinou chalupou stojí sněhulák vysoký jako věž. Místo nosu má zmrzlý smrk. „HESLO!“ zaduní.',do:'s8',moci:{
 kouzla:['Vyčarovat mu cylindr','Sněhulák se rozzáří a odejde se prohlédnout do zamrzlého okna. Sluší mu to a ty jsi uvnitř.'],
 rostliny:['Nechat mu narůst mrkev','Místo smrku má najednou krásnou mrkev. Šilhá na ni a úplně zapomene hlídat.'],
 kamen:['Otevřít chodbu ve skále','Skála se otevře jako dveře do sklepa. Projdeš mu přímo pod zadkem a ještě slyšíš: „Heslo?“'],
 myslenky:['Přečíst heslo v jeho hlavě','Heslo zní „Nezapomeň heslo“. Sněhulák je dojatý, že na to konečně někdo přišel.'],
 zrcadlo:['Projít lesklým ledem','Vkročíš do lesklého ledu u jeho nohou a vykročíš z okna chalupy. Jen setřeseš jinovatku.'],
 nevid:['Projít kolem něj neviditelná','Vidí jen stopy, které se samy dělají do sněhu. „Nemám pít tolik ledového čaje,“ zamumlá.'],
 cas:['Zastavit čas','Sněhulák ztuhne. On ale stál celou dobu, takže si nikdo ničeho nevšimne. Ani on.'],
 pocasi:['Oteplit o jeden stupeň','Oteplí se o stupínek, sněhulákovi upadne nos a on si jde pro nový. Dveře jsou volné.']},v:[
 ['Hádat: „Mrkev!“','s8',{r:'„Mrkev?“ Sněhulákovi ukápne slza. „O té se mi každou noc zdá.“ Heslo to není, ale stejně tě pustí.'}],
 ['Uvázat mu plášť kolem krku','s8',{vec:'plast',ber:'plast',r:'Sněhulák nikdy nic nedostal. Zachumlá se, otevře ti dveře a ještě ti je podrží.'}],
 ['{Z} mu sedne na nos','s8',{zv:'leta',r:'Sněhulák kýchne tak, že mu hlava odletí do údolí. Tělo neví, co má hlídat, a tak uhne.'}],
 ['Proběhnout mu mezi nohama','s_koule']]},
s_koule:{k:'svah',h:['snehulak'],konec:'smrt',n:'Pozor, koule!',t:'Sněhuláci nemají nohy. Mají kouli. A ta se právě rozkutálela.'},
s8:{k:'chalupa',h:['babice'],t:'Sněžná babice je malinká a plete z vánice šálu. Na poličce stojí krabice od bot a zpívají v ní ptáci. „Zahrajeme si o ni?“ mrkne.',v:[
 ['Zahrát si karty','s9'],['Popadnout krabici a utéct','s11'],
 ['Vytáhnout srdcové eso','s10',{vec:'karta',ber:'karta',r:'Babice zbledne. Srdcové eso přebíjí všechno, i vánici. „Kde jsi ho… no dobře, vyhrálas.“'}],
 ['Pozvat ji na čaj s medem','s10',{vec:'med',ber:'med',r:'Babici roztaje rampouch pod nosem. Na čaj ji nikdo nepozval tři sta let.'}],
 ['Zahrát jarní písničku','s10',{vec:'fletna',r:'Ptáci v krabici se přidají a babice si podupává. Vánice jí upadne z klína a promění se v konfety.'}],
 ['Uvařit jí lektvar na rýmu','s10',{post:['carodejnice','bylinarka'],r:'Babice smrká už od doby ledové. Po tvém lektvaru se poprvé pořádně nadechne a rozbrečí se štěstím.'}]]},
s9:{k:'chalupa',h:['babice'],t:'Babice rozdá. Máš samé dvojky a ona se šklebí pod vousy z jinovatky. Jsi na řadě.',v:[
 ['Přiznat, že máš hrozné karty','s10',{r:'Babice vyprskne smíchy. „Sto let mi všichni lžou a ty mi to řekneš rovnou! Vyhrála jsi, holka.“'}],
 ['Zkusit podvádět','s_socha'],
 ['Přečíst jí karty v hlavě','s10',{moc:'myslenky',r:'Babice má v ruce taky samé dvojky! Obě se začnete smát a prohlásíte to za remízu.'}],
 ['Polechtat ji','s10',{vec:'rada',ber:'rada',r:'„Ne! Hihi! Dost! Vzdávám se!“ Karty lítají, vánice taky. Tajná rada od psů byla zlatá.'}]]},
s_socha:{k:'zima',konec:'prusvih',n:'Socha na zahradě',t:'Babice má oči i v zátylku. Luskne a ty stojíš na zahradě jako ledová socha. Vrabci tě mají moc rádi. Možná až moc.'},
s10:{k:'chalupa',h:['babice'],t:'Babice ti podá krabici. „Stejně mi to kytkami lezlo do pletení.“ Pak se zarazí. „Ale co budu celé jaro sama dělat?“',v:[
 ['Otevřít krabici','s_jaro'],['Pozvat babici k vám domů','s_babice'],
 ['Založit jí zahrádku','s_zahradka',{post:['selka','kovarka']}],['Vrátit jaro králi','s_kral']]},
s11:{k:'svah',h:['lavina'],t:'Utíkáš s krabicí z kopce! Za tebou se valí lavina a na ní sedí babice jako na saních. „Vrať to, nebo zaplať!“',do:'s12',moci:{
 kouzla:['Očarovat krabici, ať letí','Krabice povyskočí a vznese se i s tebou. Babice dole uznale hvízdne.'],
 rostliny:['Nechat vyrůst šípkový plot','Ze sněhu vyrazí hustý plot a lavina se v něm zamotá jako vlna.'],
 kamen:['Zvednout skálu','Za tebou vyroste skála a lavina se rozdělí na dvě. Babice odjede tou druhou.'],
 myslenky:['Zjistit, co babice chce','„Jen ať si se mnou zase někdo hraje,“ myslí si. Slíbíš, že přijdeš v neděli na karty, a lavina si lehne.'],
 zrcadlo:['Skočit do rampouchu','V rampouchu se mihne tvůj odraz. Skočíš k němu a vypadneš z rampouchu na vedlejším kopci.'],
 nevid:['Zmizet i s krabicí','Lavina se rozhlédne, pokrčí rameny a jde si lehnout. Kýchneš až za rohem.'],
 cas:['Zastavit čas','Lavina visí nad tebou jako peřina. V klidu sejdeš, zavážeš si botu a pak teprve čas pustíš.'],
 pocasi:['Přivolat teplý vítr','Z laviny je potok a z babice kapitánka. „Júúú!“ slyšíš, jak odplouvá.']},v:[
 ['Zaplatit','s12',{cena:5,r:'„No vidíš, stačilo říct,“ zabrzdí babice, schová zlaťáky do rukavice a popřeje ti hezké jaro.'}],
 ['Zhoupnout se na laně přes strom','s12',{vec:'lano',r:'Lavina projede pod tebou. Babice ti zespodu zamává a zakřičí: „Hezký!“'}],
 ['Vrátit se s krabicí','s10',{r:'Zastavíš a natáhneš k ní ruku s krabicí. Babice je tak překvapená, že i lavina zapomene padat.'}],
 ['Sednout na krabici a jet','s_lavina']]},
s_lavina:{k:'svah',h:['lavina'],konec:'smrt',n:'Zabalená jako palačinka',t:'Krabice je na boty, ne na sáňkování. Lavina tě zabalí jako palačinku. Najdou tě, až přijde jaro. Jenže jaro máš v krabici ty.'},
s12:{k:'svah',h:['krabice'],t:'Stojíš na kopci s krabicí v náručí. Něco uvnitř jemně škrábe na víko a zpod něj trčí kopretina.',v:[
 ['Otevřít ji','s_jaro'],['Nechat si jaro v krabici','s_kapesni'],['Vrátit jaro králi','s_kral'],['Vrátit se pro babici','s_babice']]},
s_jaro:{k:'jaro',konec:'dobry',n:'Jaro je venku',t:'Vyletí vlaštovka, motýl a pak celé jaro naráz. Král roztaje z rampouchů, všichni kýchají pylem a volají ti sláva. Hepčí, sláva!'},
s_babice:{k:'jaro',h:['babice'],konec:'tajny',n:'Babice v mrazáku',t:'Jaro pustíte ven a babice se nastěhuje k vám do mrazáku. Dělá nejlepší zmrzlinu na světě. Jen s ní nikdy nehrajte karty o ledničku.'},
s_zahradka:{k:'jaro',h:['babice'],konec:'tajny',n:'Ledové růže',t:'Vykopeš babici záhon a zasadíte ledové růže. Kvetou i v létě a chutnají po citronu. Na soutěži porazíte i královského zahradníka.'},
s_kral:{k:'ledsal',h:['rampouch'],konec:'prusvih',n:'Prohrál ho znovu',t:'Král ti dojatě poděkuje. Za pět minut jaro znovu prohraje. Tentokrát s vránou. A ta ho nedá nikomu.'},
s_kapesni:{k:'jaro',h:['krabice'],konec:'tajny',n:'Kapesní jaro',t:'Nosíš jaro v krabici od bot. Kam přijdeš, rozkvetou pampelišky, a kde kýchneš, vyrostou tulipány. Paní učitelka tě posadila k oknu.'}
}};
