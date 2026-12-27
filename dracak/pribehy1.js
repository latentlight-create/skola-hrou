/* Příběhy, první část. Scéna: k kulisa, h kdo je na jevišti, t text, v volby [nápis, kam, {r výsledek, moc, zv, vec, post, cena, mince, dej, ber}],
   moci {moc:[nápis, výsledek]} + do = kam to vede. Konec: konec druh, n název. */
'use strict';
window.PR={};
PR.les={n:'Bdělý hvozd',p:'Les, kterému někdo ukradl noc',k:'les',barvy:['#2f5a35','#fff8df','#d98a1f'],start:'l1',s:{
l1:{k:'les',h:['veverka'],t:'V Bdělém hvozdu už sto hodin svítí slunce. Někdo ukradl noc a nikdo nemůže usnout. Veverka před tebou zívne tak, že si málem spolkne ocas.',v:[
 ['Zeptat se veverky, kdo to byl','l2',{r:'„Viděla jsem pytel tmy. Kapalo z něj,“ šeptá veverka. Pak usne ve stoje. Přesně na tři vteřiny.'}],
 ['Jít po černých kapkách na zemi','l2',{r:'Kapky jsou studené, lepkavé a svítí v nich malinké hvězdy. To není inkoust. To je noc!'}],
 ['Lehnout si a zkusit usnout','l_ovce']]},
l_ovce:{k:'les',h:['ovce'],konec:'prusvih',n:'Předsedkyně stáda',t:'Počítáš ovce. U tisící se ovce zastaví a zvolí tě předsedkyní stáda. Odmítnout nejde, už ti pletou svetr.'},
l2:{k:'rozcesti',t:'Kapky tmy se ztrácejí na rozcestí. Vlevo někdo chrápe, vpravo bzučí městečko a rovně fouká z propasti.',v:[
 ['Doleva za chrápáním','l3'],['Doprava do městečka','l4'],['Rovně k propasti','l5'],
 ['{Z} chytí stopu','l6',{zv:'cich',r:'{Z} strčí čumák do kapky, kýchne hvězdu a vyrazí. Vede tě zkratkou, kterou znají jen čumáky.'}]]},
l3:{k:'les',h:['pohovka'],t:'Uprostřed mýtiny stojí pohovka. Má polštáře, chrápe a vypadá strašně měkce. Po sto hodinách bez spánku…',v:[
 ['Lehnout si na ni','l_pohovka'],
 ['Poslouchat, co mluví ze spaní','l5',{r:'„Malý trol,“ mumlá pohovka, „bojí se tmy… má ji ve sklenici od okurek…“ To je důležité!'}],
 ['Klepnout ji kladivem do nohy','l5',{vec:'kladivo',mince:4,r:'Pohovka kýchne a vyplivne dva poutníky, deštník a čtyři zlaťáky. Poutníci děkují. Deštník ne.'}]]},
l_pohovka:{k:'les',h:['pohovka'],konec:'smrt',n:'Pohovkojedka obecná',t:'Pohovka otevře jedno oko, potom pusu a spolkne tě i s polštářem. Byla to pohovkojedka obecná. Aspoň sis konečně zdřímla.'},
l4:{k:'houbov',h:['starostka'],t:'V Houbově mají všichni kruhy pod očima. Starostka Bedla usíná do polévky. Na trhu prodávají poslední kousky tmy.',v:[
 ['Koupit kapesní tmu','l5',{cena:4,dej:'tma',r:'Prodavač ti zabalí hrstku tmy do skleničky. „Neotvírat před spaním,“ varuje.'}],
 ['Ochutnat modrou houbu','l_houba'],
 ['Zahrát jim ukolébavku','l5',{vec:'fletna',dej:'klic',r:'Celé Houbovo usne jako špalek. Starostka ti ze spaní vtiskne do ruky klíč. „Od trolího domku,“ zamumlá.'}],
 ['Uvařit jim čaj na spaní','l5',{post:['carodejnice','bylinarka'],dej:'klic',r:'Po tvém čaji chrápe i kašna. Starostka ti ze spaní podá klíč od trolího domku.'}],
 ['Jít dál k propasti','l5']]},
l_houba:{k:'houbov',konec:'prusvih',n:'Muchomůrka číslo 12',t:'Houba chutná po jahodách. Pak ti naroste klobouk, nohy zapustí kořeny a starostka ti přidělí číslo popisné dvanáct. Jsi muchomůrka. Slušná, ale muchomůrka.'},
l5:{k:'propast',h:['most'],t:'Přes propast vede most, jenže se urazil. Nikdo mu nikdy neřekl dobrý den, a tak se sroloval jako koberec.',do:'l6',moci:{
 kouzla:['Vykouzlit jiný most','Z ničeho vyroste duhový most. Starý most žárlí tak, že se honem rozvine vedle něj.'],
 rostliny:['Zavolat liánu','Z kraje propasti vyrazí liána, ovine ti pas a jemně tě přenese. Na druhé straně tě ještě pohladí po vlasech.'],
 kamen:['Poskládat kamenné schody','Dupneš a z propasti stoupají kameny, jeden za druhým. Ten poslední se ti ukloní.'],
 myslenky:['Přečíst mostu myšlenky','„Nikdo mě nikdy nepochválil,“ myslí si most. Řekneš mu, že má krásná prkna, a rozvine se ti až k nohám.'],
 zrcadlo:['Projít kaluží','V kaluži se zrcadlí druhý břeh. Vkročíš do ní a vykročíš tam. Jen máš jednu ponožku mokrou.'],
 nevid:['Zmizet a přejít potají','Most tě nevidí, a tak si z nudy protáhne prkna. Přeběhneš dřív, než zjistí, co ho to lechtá.'],
 cas:['Zastavit čas','Čas se zastaví i s listím, které zrovna padá přes propast. Přejdeš po něm jako po schodech.'],
 pocasi:['Nechat se přenést větrem','Vítr tě nadnese jako pampelišku. Letíš jen chvilku, ale stihneš i zamávat.']},v:[
 ['Omluvit se mostu a pozdravit','l6',{r:'Most chvíli dělá, že neslyší. Pak se rozvine. „A příště rovnou dobrý den,“ zaskřípe.'}],
 ['Zhoupnout se na laně','l6',{vec:'lano',r:'Lano drží, vítr sviští a ty křičíš tak nahlas, že ti ozvěna zatleská.'}],
 ['Naskočit na {Zu} a skočit','l6',{zv:'jizda',r:'{Z} se rozběhne, odrazí a letí. Dopadnete tak měkce, že si toho propast ani nevšimne.'}],
 ['Slézt dolů do propasti','l5b']]},
l5b:{k:'dno',h:['netopyri'],t:'Na dně propasti je rozlitá tma. Opravdová! Něco v ní má šest očí a cinká lžící.',v:[
 ['Posvítit si lucernou','l6',{vec:'lucerna',r:'Šest očí patří třem netopýrům, kteří se dělí o jednu zmrzlinu. Dají ti líznout a ukážou schody nahoru.'}],
 ['Nabrat trochu tmy do kapsy','l6',{dej:'tma',r:'Tma studí jako kompot a lechtá mezi prsty. Po hmatu najdeš schody a vylezeš ven.'}],
 ['Zeptat se, co je k večeři','l_vecere']]},
l_vecere:{k:'dno',h:['netopyri'],konec:'smrt',n:'Host u večeře',t:'„Zvědavá holka na houbách,“ odpoví tma velice zdvořile. Lžíce cinkne a je konec. Prý jsi chutnala trochu po malinách.'},
l6:{k:'trolidum',h:['jezek'],t:'Z komína trolího domku uniká noc jako kouř. Dveře mají zámek velký jako pizza a před nimi spí hlídací ježek.',v:[
 ['Odemknout trolím klíčem','l7',{vec:'klic',ber:'klic',r:'Klíč se otočí, zámek zívne a dveře se otevřou. Ježek se jen převalí.'}],
 ['Otevřít zámek vlásenkou','l7',{post:['zlodejka','piratka'],r:'Cvak, cvak, cvak. Takový zámek otvíráš i poslepu a s rukou v sádře.'}],
 ['{Z} proleze klíčovou dírkou','l7',{zv:'mala',r:'{Z} zmizí v dírce, zevnitř něco spadne, někdo řekne „pardon“ a dveře jsou otevřené.'}],
 ['Slušně zaklepat','l7',{r:'„Dál!“ ozve se zevnitř. Celou dobu bylo odemčeno. Ten zámek je jenom na ozdobu.'}],
 ['Vzbudit ježka','l_jezek']]},
l_jezek:{k:'trolidum',h:['jezek'],konec:'prusvih',n:'Polštářek na špendlíky',t:'Ježek se lekne a vystřelí všechny bodliny naráz. Zbytek příběhu strávíš s pinzetou. Ježek se omlouvá a nahý si jde pro svetr.'},
l7:{k:'sklep',h:['trol'],t:'Ve sklepě sedí malinký trol a objímá sklenici od okurek. Převaluje se v ní celá noc i s měsícem. „Nedám! Ve tmě jsou příšery!“',v:[
 ['Vytrhnout mu sklenici','l8'],['Sednout si vedle něj','l9',{r:'Sedíte a mlčíte. Trol popotáhne, opře se o tebe a podá ti sklenici, ať mu ji chvilku podržíš.'}],
 ['Přečíst si, čeho se bojí','l9',{moc:'myslenky',r:'Trol se nejvíc bojí šustění pod postelí. Prozradíš mu, že je to jen ponožka, která hledá druhou. Uleví se mu.'}],
 ['Vyrobit mu noční lampičku','l_lampa',{post:['selka','kovarka']}],
 ['Říct mu, že ta příšera jsi ty','l10']]},
l_lampa:{k:'lesnoc',h:['trolik'],konec:'dobry',n:'Lampička pro trola',t:'Z plechovky a světlušky vyrobíš lampičku. Trol ti za ni noc vrátí. Celý hvozd konečně usne a z trolího okénka svítí malé žluté světýlko.'},
l8:{k:'sklep',h:['trolik','sklenice'],t:'Přetahujete se, až sklenice vyletí do vzduchu! Jestli se rozbije, noc se rozlije po sklepě a nikdo ji už neposbírá.',do:'l9',moci:{
 kouzla:['Nechat ji vznášet se','Sklenice zůstane viset ve vzduchu, otočí se a způsobně ti vpluje do dlaní.'],
 rostliny:['Udělat mechovou peřinu','Z podlahy vyraší mech měkký jako peřina. Sklenice do něj žuchne a ani necinkne.'],
 kamen:['Přivolat kamennou ruku','Z podlahy se zvedne kamenná ruka a chytí sklenici dvěma prsty. Má dokonce nalakované nehty.'],
 myslenky:['Zjistit, kam ji trol hodil','V trolově hlavě vidíš, kam sklenice dopadne. Stoupneš si tam a jen natáhneš ruce.'],
 zrcadlo:['Skočit do zrcadla na zdi','Do jednoho zrcadla vběhneš, z druhého vyskočíš a chytíš sklenici zezadu. Trol zatleská.'],
 nevid:['Zmizet a chytit ji','Sklenice najednou visí ve vzduchu sama od sebe. Trol vykulí oči a uctivě se jí ukloní.'],
 cas:['Zastavit čas','Všechno ztuhne, i slza na trolově nose. Sundáš sklenici ze vzduchu jako jablko ze stromu.'],
 pocasi:['Fouknout pod ni větřík','Větřík sklenici nadzvedne, pohoupe a položí ti ji do klína.']},v:[
 ['{Z} ji chytí v letu','l9',{zv:'leta',r:'{Z} udělá ve sklepě looping, chňapne sklenici a přistane ti s ní na rameni.'}],
 ['Natáhnout plášť jako síť','l9',{vec:'plast',r:'Sklenice se v plášti zhoupne jako miminko v houpací síti.'}],
 ['Skočit po ní jako šelma','l9',{post:['jezdkyne','vlkodlacka'],r:'Skok, salto, chňap! Trol zapomene brečet a chce, abys to udělala ještě jednou.'}],
 ['Zavřít oči a doufat','l_rozlita']]},
l_rozlita:{k:'lesnoc',konec:'prusvih',n:'Chodící noc',t:'Křach! Noc se rozlije a vsákne se do tebe. Od té doby jsi celá tmavě modrá a svítí na tobě hvězdy. Sluší ti to, jen kolem tebe všichni usínají.'},
l9:{k:'sklep',h:['trolik','sklenice'],t:'Držíš celou noc v rukou. Měsíc ťuká zevnitř na sklo. Malý trol se na tebe dívá a čeká, co uděláš.',v:[
 ['Pustit noc ven','l_dobrou'],['Nechat si noc pro sebe','l_pani'],
 ['Rozdělit se s ním o chleba','l_svacina',{vec:'chleba',ber:'chleba'}],
 ['Dát mu jeho vlastní kousek tmy','l_krotitel',{vec:'tma',ber:'tma'}],
 ['Naučit ho jména hvězd','l_hvezdy',{post:['princezna','hvezdarka']}]]},
l_dobrou:{k:'lesnoc',h:['trolik'],konec:'dobry',n:'Dobrou noc, hvozde',t:'Otevřeš víčko a noc vyletí nad les i s hvězdami. Všechno naráz usne. Trol se tě drží za ruku a zjistí, že tma má vlastní lampičky.'},
l_pani:{k:'lesnoc',konec:'tajny',n:'Paní noci',t:'Zavřeš víčko a schováš noc do batohu. Od té doby ji půjčuješ po hodinách. Děti tě milují, kohouti tě nemůžou vystát.'},
l_svacina:{k:'lesnoc',h:['trolik'],konec:'tajny',n:'Půlnoční svačina',t:'Trol nikdy nejedl chleba. Sní i papír a sám otevře víčko, aby byla půlnoc. Od té doby máte každou půlnoc svačinu a on ti schovává patku.'},
l_krotitel:{k:'lesnoc',h:['trolik'],konec:'tajny',n:'Krotitelka tmy',t:'Trol dostane malou tmu, která se vejde do dlaně. Pojmenuje ji Líza, krmí ji a venčí. A kdo má doma vlastní tmu, ten se té velké nebojí.'},
l_hvezdy:{k:'lesnoc',h:['trolik'],konec:'dobry',n:'Hvězdná škola',t:'Vypustíš noc a ukážeš trolovi Velký vůz, Malý vůz i Rozbitý vůz bez kola. Do rána umí celou oblohu a učí to ježka.'},
l10:{k:'sklep',h:['trolmama','trol'],t:'Trol zaječí a po schodech seběhne jeho máma. Je velká jako stodola. „KDO MI STRAŠÍ PRCKA?!“',v:[
 ['Omluvit se a nabídnout med','l9',{vec:'med',ber:'med',r:'Máma ochutná a roztaje jako máslo. „Vychované děvče,“ řekne a pohladí tě celou rukou. Prcek ti půjčí sklenici.'}],
 ['Ukázat na ježka','l9',{r:'Ježek se tak urazí, že odejde z příběhu. Máma se rozesměje, posadí tě vedle prcka a jde vařit kaši.'}],
 ['Zařvat taky','l_placka']]},
l_placka:{k:'sklep',h:['trolmama'],konec:'prusvih',n:'Placatá vítězka',t:'Vyhraješ v řevu o celou vteřinu! Cenou za první místo je trolí objetí. Od té doby se vejdeš do obálky.'}
}};
PR.hory={n:'Dračí hory',p:'Drak má škytavku a hoří z toho kopce',k:'hory',barvy:['#5b2035','#fff1e4','#d9531e'],start:'d1',s:{
d1:{k:'hory',t:'Dračí hory se třesou. Drak Burácel má škytavku a při každém škytnutí mu vyletí z nosu ohnivá koule. Zatím shořelo jen královo pyžamo.',v:[
 ['Přihlásit se u krále','d2'],['Jít rovnou nahoru za drakem','d3'],
 ['Vsadit se, že shoří i koruna','d3',{mince:4,r:'Škyt! Koruna je na uhel a ty máš o čtyři zlaťáky víc. Král tě posílá do hor, a to rychle.'}]]},
d2:{k:'sal',h:['kral'],t:'Král sedí na trůnu v županu. „Zkoušeli jsme vodu, leknutí i stoj na hlavě! Rytíř Kulička se ještě nevrátil. Pomůžeš nám?“',v:[
 ['Vzít si ohnivzdorný plášť','d3',{dej:'plast',r:'Král ti dá plášť, který voní po spálených toastech. „Poslední majitel ho moc chválil. Chvilku.“'}],
 ['Říct si o zálohu','d3',{mince:3,r:'Král s povzdechem odpočítá tři zlaťáky. Pak sám škytne a všichni si lehnou na zem.'}],
 ['Požádat o královskou knihovnu','d3',{post:['princezna','hvezdarka'],dej:'rada',r:'Ve staré knize stojí: Drak škytá jedině tehdy, když mu něco uvízne v krku. To se bude hodit!'}],
 ['Posadit se na trůn','d_trun']]},
d_trun:{k:'sal',konec:'prusvih',n:'Náhradní král',t:'„Konečně!“ vykřikne král, hodí ti žezlo a uteče k moři. Teď vládneš ty. Čeká tě čtyři sta dopisů a žádné pyžamo.'},
d3:{k:'hory',t:'Cesta se dělí na tři. Vlevo úzká stezka nad propastí, vpravo jeskyně, ze které voní buchty, a rovně ohořelý svah.',v:[
 ['Doleva na stezku','d4'],['Doprava za buchtami','d5'],['Rovně do svahu','d6'],
 ['{Z} obhlédne cestu shora','d7',{zv:'leta',r:'{Z} najde skrytý komín ve skále. Vyšplháte jím rovnou k drakovi a ohnivé koule létají daleko pod vámi.'}]]},
d4:{k:'hory',h:['koza'],t:'Uprostřed úzké stezky stojí koza a nehne se. „Mýtné,“ řekne. „Dva zlaťáky, nebo mi řekni něco hezkého.“',v:[
 ['Zaplatit','d6',{cena:2,r:'Koza zlaťáky sežere, krkne a uhne o tři centimetry. Protáhneš se.'}],
 ['Říct jí něco hezkého','d6',{r:'„Máte vousy jako pan profesor.“ Koza zčervená až po rohy a pustí tě.'}],
 ['Nabídnout jí chleba','d7',{vec:'chleba',ber:'chleba',r:'Koza sežere chleba, papír i tvoji levou tkaničku. Pak tě vezme na záda a vyskáče s tebou až nahoru.'}],
 ['Přečíst jí myšlenky','d6',{moc:'myslenky',mince:2,r:'Koza se bojí výšek! Převedeš ji na louku a ona ti dá dva zlaťáky, ať to zůstane mezi vámi.'}],
 ['Kozu přeskočit','d_koza']]},
d_koza:{k:'hory',h:['koza'],konec:'smrt',n:'Koza byla výš',t:'Skočíš krásně. Koza taky, jen o kousek výš. Dolů je to daleko a cestou máš čas si říct, že příště radši tu lichotku.'},
d5:{k:'jeskyne',h:['kulicka'],t:'V jeskyni peče buchty rytíř Kulička. „K drakovi nejdu,“ šeptá. „Tady je teplo a mám rozdělané těsto.“',v:[
 ['Ochutnat jednu buchtu','d6',{dej:'rada',r:'Je tvrdá jako kámen a uvízne ti v krku. Škyt! Počkat… Co když drakovi taky něco uvízlo v krku?'}],
 ['Poradit mu s těstem','d6',{post:['selka','kovarka'],dej:'rada',r:'Do těsta patří droždí, ne štěrk! Kulička ti z vděčnosti prozradí: „Něco drakovi zacinkalo v krku. Slyšel jsem to.“'}],
 ['Jít radši dál','d6'],['Sníst celý plech','d_buchta']]},
d_buchta:{k:'jeskyne',h:['kulicka'],konec:'prusvih',n:'Holka jako buchta',t:'Sníš jich dvanáct a ony v tobě vykynou. Dokutálíš se z hor až do vesnice, kde si tě děti spletou s míčem. Prohrály s tebou tři nula.'},
d6:{k:'vrchol',h:['ohen'],t:'Škyt! Z vrcholu se valí ohnivá koule velká jako stodola. A valí se přímo na tebe.',do:'d7',moci:{
 kouzla:['Proměnit ji v něco jiného','Luskneš a z ohnivé koule je obří meruňka. Prokutálí se kolem a nádherně voní.'],
 rostliny:['Postavit hradbu z kaktusů','Vyroste kaktus vysoký jako dům. Koule se o něj píchne, zasyčí a splaskne.'],
 kamen:['Zvednout skálu','Skála se postaví jako štít. Koule se rozprskne a na kameni po ní zbude mastný flek.'],
 myslenky:['Přečíst myšlenky ohně','Oheň myslí jen na to, kudy k potoku, protože je mu horko. Ukážeš mu cestu a on poděkuje.'],
 zrcadlo:['Poslat ji do zrcadla','Koule vletí do zrcadla a vyletí o tři kopce dál. Tam zrovna někdo nemohl zapálit táborák.'],
 nevid:['Zmizet','Koule tě nevidí, zaváhá a radši uhne. Ohnivé koule jsou překvapivě slušné.'],
 cas:['Zastavit čas','Koule visí ve vzduchu. Obejdeš ji a ještě si na ní stihneš opéct špekáček.'],
 pocasi:['Přivolat liják','Z jediného mráčku se spustí liják. Z koule zbude uhlík jako hrášek a ještě zakašle.']},v:[
 ['Schovat se pod plášť','d7',{vec:'plast',r:'Fúúú! Přežene se to přes tebe. Plášť jen líně zakouří a voní po toastech o trochu víc.'}],
 ['Ujet na {Zu}','d7',{zv:'jizda',r:'{Z} vyrazí tak rychle, že koule zůstane stát a jen se diví.'}],
 ['Lehnout si do potoka','d7',{r:'Koule přeletí, voda zasyčí a ty jsi skoro vůbec neuvařená. Raci kolem tebe si oddechnou.'}],
 ['Zkusit ji sfouknout','d_svicka']]},
d_svicka:{k:'vrchol',h:['ohen'],konec:'smrt',n:'Všechno nejlepší',t:'Nadechneš se, foukneš a něco si přeješ. Mělo to být něco o ohnivých koulích.'},
d7:{k:'vrchol',h:['drak'],t:'Drak Burácel je velký jako kostel a oči má plné slz. „Promiň, škyt, já už, škyt, nemůžu.“',v:[
 ['Vylekat ho','d8'],['Podívat se mu do krku','d9'],
 ['„Vím, že ti něco uvízlo v krku“','d9',{vec:'rada',ber:'rada',mince:2,r:'Drak úlevou vydechne. Za sto let se ho na to nikdo nezeptal! Dá ti dva zlaťáky a sám otevře tlamu.'}],
 ['Zahrát mu na flétnu','d9',{vec:'fletna',r:'Drak se uklidní a začne škytat do rytmu. Dole ve vesnici tancují. Teď ti dovolí podívat se do krku.'}],
 ['{Z} očichá drakovi tlamu','d9',{zv:'cich',r:'{Z} strčí čumák mezi zuby, vyskočí a štěká. Vzadu v krku něco je! Voní to po stříbře.'}],
 ['Namíchat sirup proti škytavce','d_sirup',{post:['carodejnice','bylinarka']}]]},
d_sirup:{k:'hory',h:['draksip'],konec:'dobry',n:'Královská dračí lékařka',t:'Drak polkne, zaboulí očima a… nic. Ticho! Pak říhne tak, že z hor spadnou všechny mraky. Král tě jmenuje dračí lékařkou a kupuje si nové pyžamo.'},
d8:{k:'vrchol',h:['drak'],t:'Jenže jak se leká něco, co je velké jako kostel? Drak na tebe zvědavě kouká a škytá.',v:[
 ['Zařvat BAF!','d_baf'],['Říct mu, že zítra píše písemku','d_pisemka'],
 ['Udělat lucernou stín příšery','d9',{vec:'lucerna',r:'Na skále vyroste stín obří myši. Drak nadskočí, hora se posune o metr a v krku mu něco zacinká!'}],
 ['Zavýt a skočit mu na záda','d_jizda',{post:['jezdkyne','vlkodlacka']}]]},
d_baf:{k:'vrchol',h:['drak'],konec:'smrt',n:'BAF',t:'Drak se lekne. Opravdu hodně. Tak hodně, že tě leknutím spolkne. Škytavka je pryč, to zas jo. Vesnice ti postaví pomník s nápisem BAF.'},
d_pisemka:{k:'hory',h:['draksip'],konec:'dobry',n:'Písemka z násobilky',t:'Drak zbledne, ztuhne a škytavka je pryč. Od té doby ho každé úterý doučuješ sedmičky. Šest krát sedm mu pořád vychází oheň.'},
d_jizda:{k:'vrchol',h:['draksip'],konec:'tajny',n:'Jízda na Burácelovi',t:'Drak vyletí leknutím do nebe a ty s ním. Ve třetím mraku škytavka zmizí. Dolů se vám ale už nechce ani jednomu.'},
d9:{k:'krk',h:['trpyt'],t:'V dračím krku je horko jako v peci. Úplně vzadu se něco třpytí. Rychle, tlama se pomalu zavírá!',do:'d10',moci:{
 kouzla:['Přivolat tu věc k sobě','Třpytivá věc ti sama vletí do ruky. A s ní ještě tři staré ponožky.'],
 rostliny:['Podepřít tlamu stromem','Mezi zuby vyroste bříza a drží čelist nahoře. Drak poprvé v životě voní po lese.'],
 kamen:['Postavit kamenný sloup','Sloup podepře tlamu jako strop. Máš dokonce čas přečíst si nápis na zubu: Mám tě rád, mami.'],
 myslenky:['Poslat mu do hlavy: Nekousat!','„Ahá, promiň,“ odpoví ti drak taky v hlavě a drží jako socha.'],
 zrcadlo:['Sáhnout skrz lesklý zub','Strčíš ruku do lesklého zubu a ona vykoukne až vzadu v krku. Hmat, chňap a máš to.'],
 nevid:['Vklouznout tam neviditelná','Drak nic nevidí, tak nic nezavírá. Proběhneš tam a zpátky, jen jsi trochu oslintaná.'],
 cas:['Zastavit čas','Tlama se zastaví na půl cesty. Času máš tolik, že drakovi rovnou vyčistíš zuby.'],
 pocasi:['Udělat v krku průvan','Draka průvan zašimrá, zakašle a třpytivá věc ti přiletí rovnou do dlaně.']},v:[
 ['Přivázat se lanem k zubu','d10',{vec:'lano',r:'Spustíš se po laně, chňapneš tu věc a vyhoupneš se ven dřív, než zuby cvaknou.'}],
 ['Podepřít čelist kladivem','d10',{vec:'kladivo',ber:'kladivo',r:'Kladivo drží! Vyběhneš s třpytivou věcí ven a kladivo si drak nechá jako párátko.'}],
 ['{Z} pro to skočí','d10',{zv:'mala',r:'{Z} proběhne mezi zuby tam a zpátky a hodí ti tu věc k nohám. Pak si uraženě myje kožíšek.'}],
 ['Prostě skočit dovnitř','d_karty']]},
d_karty:{k:'krk',h:['kulicka'],konec:'prusvih',n:'Pátá do karet',t:'Cvak. V žaludku je překvapivě útulno. Mají tam koberec, svíčky a čtyři ztracení rytíři hrají karty. „Sláva, konečně pátá!“'},
d10:{k:'vrchol',h:['draksip'],t:'Je to stříbrný zvoneček! Drak přestane škytat a zašeptá: „Ten je po mojí mamince. Hledal jsem ho sto let.“',v:[
 ['Vrátit mu ho','d_pritel'],['Zazvonit na něj','d_hejno'],['Schovat si ho do kapsy','d_cink'],
 ['Vyměnit ho za poklad','d_obchod',{post:['zlodejka','piratka']}],
 ['Dát mu na bolavý krk med','d_karamel',{vec:'med',ber:'med'}]]},
d_pritel:{k:'hory',h:['draksip'],konec:'dobry',n:'Dračí kamarádka',t:'Drak si zvoneček pověsí na ocas. Kdykoli zazvoní, víš, že letí na návštěvu. A že máš uklidit všechno, co hoří.'},
d_hejno:{k:'hory',h:['draksip'],konec:'tajny',n:'Dračí rodina',t:'Z mraků se snese čtrnáct draků. Burácelova rodina! Celou tu dobu čekala na zazvonění. Dostaneš místo u stolu. Bude to pálivé.'},
d_cink:{k:'hory',konec:'prusvih',n:'Cink, cink, cink',t:'Zvoneček ti cinká při každém kroku a drak ho slyší na sto kilometrů. Od té doby chodíš velmi, velmi pomalu.'},
d_obchod:{k:'vrchol',h:['draksip'],konec:'dobry',n:'Dobrý obchod',t:'Drak dostane zvoneček a ty hromadu zlata, která se nevejde ani do vchodu. Bydlíš teď vedle ní. Zloději se bojí tvého souseda.'},
d_karamel:{k:'hory',h:['draksip'],konec:'tajny',n:'Karamelový drak',t:'Drak spolkne med i s tvojí rukavicí. Pak si odkašle a místo ohně vyletí z nosu karamel. Hory jsou teď nejsladší místo na světě a trochu lepí.'}
}};
PR.mesto={n:'Zrcadlové město',p:'Utekl ti vlastní odraz',k:'mesto',barvy:['#3a2558','#f1fbf8','#c2417a'],start:'z1',s:{
z1:{k:'mesto',h:['odraz'],t:'V Zrcadlovém městě chodí lidé pozpátku a zdraví se „Nashledanou“. Podíváš se do výlohy. Tvůj odraz vyplázne jazyk, zamává a uteče.',v:[
 ['Běžet za ním','z2'],['Zavolat strážníka','z2',{r:'„To je dnes třetí utečený odraz,“ povzdychne si strážník a píše zprávu gumou. „Zkuste Křivé náměstí.“'}],
 ['Vypláznout jazyk taky','z2',{mince:3,r:'Odraz se urazí a hodí po tobě měšec se třemi zlaťáky. Tomu se říká výhra.'}]]},
z2:{k:'mesto',h:['straznik'],t:'Na Křivém náměstí se cesta dělí. Vlevo je bazar odrazů, vpravo kavárna vzhůru nohama a rovně věž, kde jdou hodiny pozpátku.',v:[
 ['Doleva na bazar','z3'],['Doprava do kavárny','z4'],['Rovně k věži','z5'],
 ['{Z} jde po tvém vlastním pachu','z6',{zv:'cich',r:'Voníš prý po mýdle a po průšvihu. {Z} tě vede po střechách a cestou uloví jednu palačinku.'}]]},
z3:{k:'bazar',h:['prodavac'],t:'Na bazaru prodávají odrazy z druhé ruky. „Tenhle je skoro nový,“ chválí prodavač. „Patřil vévodovi. Jen má jeho knír.“',v:[
 ['Koupit odraz s knírem','z_knir',{cena:5}],
 ['Zeptat se na svůj odraz','z5',{r:'„Ta drzá? Utíkala k věži a sebrala mi čtyři lízátka!“'}],
 ['Zkoušet jeden odraz za druhým','z5',{r:'Vyzkoušíš vévodu, kominíka i jednu krávu. Kráva ti moc sluší. Pak ti dojde, že vlastně hledáš sebe.'}],
 ['Vyměnit chleba za zrcátko','z5',{vec:'chleba',ber:'chleba',dej:'zrcatko',r:'Dostaneš zrcátko, které nikdy nelže. Hned ti oznámí, že máš drobek na bradě.'}],
 ['Nenápadně prohledat krámek','z5',{post:['zlodejka','piratka'],dej:'zrcatko',r:'Pod pultem leží zrcátko, které nikdy nelže. Necháš za něj na pultě knoflík, ať je to férové.'}]]},
z_knir:{k:'bazar',h:['prodavac'],konec:'prusvih',n:'Slečna Knírová',t:'V každém zrcadle máš od teď knír. Vévodovi sluhové tě zdraví a ty je necháš. Svůj starý odraz už nehledáš, ten s knírem je totiž moc milý.'},
z4:{k:'kavarna',h:['cisnik'],t:'V kavárně sedí hosté na stropě a kakao teče nahoru. „Dnes máme polévku včerejší,“ hlásí číšník. „Zítra bude předevčírem.“',v:[
 ['Dát si kakao','z_kakao'],
 ['Objednat si pozpátku','z5',{post:['princezna','hvezdarka'],dej:'zrcatko',r:'„Oakak mísorp!“ Číšník se dojetím ukloní. Místo kakaa ti přinese zrcátko, které nikdy nelže.'}],
 ['Zeptat se, kdo je tu nejdrzejší','z5',{r:'Všichni ukážou na prázdnou židli. Leží na ní olízané lízátko a stopy vedou k věži.'}],
 ['Osladit jim polévku medem','z5',{vec:'med',ber:'med',mince:5,r:'Hosté jásají a hážou ti spropitné. Padá sice nahoru, ale pět zlaťáků stihneš chytit.'}]]},
z_kakao:{k:'kavarna',h:['cisnik'],konec:'smrt',n:'Vypitá kakaem',t:'Napiješ se. Jenže tady je všechno obráceně, a tak si kakao usrkne tebe. Prý jsi byla trochu horká, ale dobrá.'},
z5:{k:'vez',t:'Do věže vede tisíc schodů. Jenže jezdí dolů, když jdeš nahoru. Po dvou minutách jsi o patro níž, než jsi začínala.',do:'z6',moci:{
 kouzla:['Začarovat schody','Řekneš schodům, že jsou výtah. Uvěří ti a v každém patře cinknou.'],
 rostliny:['Vyšplhat po břečťanu','Po věži se rozběhne břečťan a ty po něm. Nahoře ti podá kytičku.'],
 kamen:['Vysunout cihly ze zdi','Cihly se vysouvají jedna po druhé a skládají ti nové schodiště. Poslední řekne „hop“.'],
 myslenky:['Zjistit, co si schody myslí','Schody dělají všechno naschvál. Řekneš nahlas: „Hrozně chci dolů!“ a za chvilku jsi nahoře.'],
 zrcadlo:['Projít zrcadlem v přízemí','Jedním zrcadlem dovnitř, druhým na střeše ven. V Zrcadlovém městě máš velkou výhodu.'],
 nevid:['Vyplížit se nahoru','Schody tě nevidí, a tak si dají přestávku na kafe. Vyběhneš je po špičkách.'],
 cas:['Zastavit čas','Věžní hodiny leknutím ztuhnou a schody s nimi. Vyjdeš nahoru úplně v klidu.'],
 pocasi:['Nechat se vynést vichrem','Vichr tě vezme pod paže a vysadí na římse. Holubi ti dají osm bodů z deseti.']},v:[
 ['Jít pozpátku','z6',{r:'No jasně! Couváš dolů, a přitom stoupáš. Nahoře se jen divíš, jak jednoduché to bylo.'}],
 ['Zachytit lanem ručičku hodin','z6',{vec:'lano',r:'Ručička tě vyveze od šesti až ke dvanácti. Jen to trvá půl hodiny a houpe to.'}],
 ['{Z} tě vynese oknem','z6',{zv:'leta',r:'{Z} máchá křídly, funí a tvrdí, že jsi snědla moc koláčů. Ale dokáže to!'}],
 ['Popohnat ručičky hodin','z_mimino']]},
z_mimino:{k:'vez',h:['straznik'],konec:'prusvih',n:'Zpátky do kočárku',t:'Hodiny se roztočí pozpátku a ty s nimi. Je ti sedm, pět, tři, půl. Bé! Strážník ti koupí dudlík a začínáš znovu od kaše.'},
z6:{k:'strecha',h:['odraz'],t:'Na střeše sedí tvůj odraz a cpe se lízátkem. „Ty se mnou nikam nechodíš,“ stěžuje si. „Pořád jen ráno čistit zuby!“',v:[
 ['Slíbit jí výlet','z8'],['Skočit po ní','z7'],
 ['Nastavit jí pravdomluvné zrcátko','z_pravda',{vec:'zrcatko',ber:'zrcatko'}],
 ['Vyzvat ji na závod po střechách','z8',{post:['jezdkyne','vlkodlacka'],r:'Doběhnete přesně nastejno. Jak jinak! Obě se svalíte na taškách a řehtáte se.'}],
 ['Zahrát jí na flétnu','z8',{vec:'fletna',r:'Odraz musí tancovat přesně pozpátku. Zamotá si nohy, posadí se vedle tebe a chce přídavek.'}]]},
z_pravda:{k:'strecha',h:['odraz'],konec:'tajny',n:'Co řeklo zrcátko',t:'„Stýská se ti po ní,“ řekne zrcátko odrazu. „A tobě taky,“ řekne tobě. Je ticho. Pak se rozbrečíte, smějete a jdete domů na palačinky.'},
z7:{k:'zrcadla',h:['tisic'],t:'Odraz proskočí okénkem do sálu tisíce zrcadel. Teď se kolem tebe chechtá tisíc {Jp} a jen jedna je ta pravá.',do:'z8',moci:{
 kouzla:['Začarovat zrcadlům kýchavku','Zrcadla kýchnou a odrazy se rozprsknou. Zůstane jen jedna a podává ti kapesník.'],
 rostliny:['Nechat vyrůst kopřivy','Falešné odrazy stojí v kopřivách úplně klidně. Jen jedna poskakuje a křičí au.'],
 kamen:['Dupnout, až podlaha poskočí','Tisíc odrazů nic. Jen jedna plácne na zadek a směje se.'],
 myslenky:['Poslouchat myšlenky','V sále je ticho. Jen z jednoho rohu slyšíš: „Hlavně se nesmát, hlavně se nesmát.“'],
 zrcadlo:['Proběhnout všemi zrcadly','Proběhneš jedním po druhém a v posledním do ní vrazíš. „To je podvod!“ směje se.'],
 nevid:['Zneviditelnit se','Když zmizíš ty, zmizí i odrazy. Zůstane jen jedna a tváří se velice nenápadně.'],
 cas:['Zastavit čas','Všechny ztuhnou. V klidu je obejdeš, až najdeš tu, která má na bradě lízátko.'],
 pocasi:['Udělat mlhu','Zrcadla se zamlží a oslepnou. V mlze zůstane jen jedna a kašle.']},v:[
 ['{Z} zatahá tu pravou za tkaničku','z8',{zv:'mala',r:'{Z} proběhne sálem, chytí tkaničku a nepustí. Falešné odrazy totiž tkaničky jen předstírají.'}],
 ['Posvítit lucernou','z8',{vec:'lucerna',r:'V zrcadlech se rozsvítí tisíc světel. Jen jedna si zakryje oči a řekne: „Hej!“'}],
 ['Přehodit přes zrcadla plášť','z8',{vec:'plast',r:'Zakrýváš jedno zrcadlo za druhým. Pod posledním se plášť chichotá.'}],
 ['Chytit první, která je po ruce','z_cizi'],
 ['Rozbít to kladivem','z_smula',{vec:'kladivo'}]]},
z_cizi:{k:'zrcadla',h:['odraz'],konec:'prusvih',n:'Odraz z Norska',t:'Chytíš jednu za ruku a jdete domů. Je moc milá, jen píše levou a mluví norsky. Máma si toho všimla až ve čtvrtek.'},
z_smula:{k:'zrcadla',konec:'smrt',n:'Sedm tisíc let smůly',t:'Křach! Tisíc zrcadel krát sedm let smůly. Hned ve dveřích ti na hlavu spadne skříň, potom kočka a potom druhá skříň.'},
z8:{k:'strecha',h:['odraz'],t:'Odraz se posadí vedle tebe. „Vrátím se,“ řekne. „Ale vyměníme si na pět minut místa. Ty budeš v zrcadle a já venku.“',v:[
 ['Souhlasit na pět minut','z9'],['Podat jí ruku a jít domů','z_kamaradka'],
 ['Vyrobit jí v zrcadle dveře','z_dvere',{post:['selka','kovarka']}],
 ['Uvařit lektvar pro dvě','z_dvojce',{post:['carodejnice','bylinarka']}]]},
z_kamaradka:{k:'mesto',h:['odraz'],konec:'dobry',n:'Kamarádka ze zrcadla',t:'Odraz chvilku přemýšlí a pak tvoji ruku stiskne. Od té doby na tebe mrká, kdykoli si čistíš zuby. A někdy ti poradí, kde máš druhou ponožku.'},
z_dvere:{k:'mesto',h:['odraz'],konec:'tajny',n:'Dveře do zrcadla',t:'Přiděláš na zrcadlo panty a kliku. Odraz teď chodí ven, kdy chce. Úkoly si dělíte napůl, jenom ty její jsou psané pozpátku.'},
z_dvojce:{k:'mesto',h:['odraz'],konec:'tajny',n:'Dvojčata přes noc',t:'Po lektvaru z vás jsou opravdická dvojčata. Jeden pokoj, dvě postele. A nikdo nikdy nezjistí, která rozbila tu vázu.'},
z9:{k:'zazrcadlo',h:['odraz'],t:'Za zrcadlem je dort k obědu a úkoly píšou učitelé. Pět minut dávno uběhlo. Odraz venku dělá, že tě neslyší.',v:[
 ['Zaťukat na sklo','z_zasklem'],['Dělat na ni strašné obličeje','z_obliceje'],
 ['Projít zrcadlem ven','z_ven',{moc:'zrcadlo'}],
 ['Ťuknout kladívkem do rámu','z_ven',{vec:'kladivo'}],['{Z} vyrazí sklo kopytem','z_ven',{zv:'jizda'}],
 ['Zůstat. Dort je dort','z_kralovna']]},
z_zasklem:{k:'zazrcadlo',h:['odraz'],konec:'prusvih',n:'Za sklem',t:'Odraz si češe vlasy a píská si. Od teď musíš opakovat všechno po ní. Nejhorší je, že vůbec neumí tancovat.'},
z_obliceje:{k:'mesto',h:['odraz'],konec:'dobry',n:'Mistryně v šklebení',t:'Odraz musí každý obličej udělat taky! Po třetím prasátku prosí o milost a pustí tě ven. Cestou domů ji ještě bolí tváře.'},
z_ven:{k:'mesto',h:['odraz'],konec:'dobry',n:'Zadní vchod',t:'Rám zapraská a ty vypadneš ven i s kusem dortu. Odraz se omluví a dort si sníte napůl. Zrcadlově.'},
z_kralovna:{k:'zazrcadlo',konec:'tajny',n:'Královna zrcadel',t:'Zůstaneš. Za týden tě zvolí královnou a první zákon zní: Dort dvakrát denně. Když doma někdo koukne do zrcadla, královsky zamáváš.'}
}};
