/* Obsah encyklopedie „Lada + Zorka = Psi“. Bloky stejné jako u koní:
   text, foto, fotky, vis, cisla, karty, slovnik, kun (= nakreslený pes), widget.
   Kvíz: {q, a:[správně, špatně, špatně], proc, foto?, kun?} */

const KAPITOLY=[
/* ------------------------------------------------------------------ */
{id:'pes',nazev:'Seznam se: pes',ikona:'🐶',barva:'#e07a3f',kun:{plemeno:'labrador',huba:'otevrena',ocas_n:'nahoru'},
 uvod:'Pes je nejstarší kamarád člověka. Žijeme spolu déle než s jakýmkoli jiným zvířetem – a psi nás pořád umí rozesmát.',
 bloky:[
  {t:'foto',f:'labrador',p:'Labradorský retrívr – jeden z nejoblíbenějších psů na světě.'},
  {t:'text',h:'Kdo je pes?',p:['Pes je **savec** – štěňata pijí mléko od maminky. Patří mezi **šelmy**, stejně jako vlk, liška nebo kočka. Má ostré zuby a skvělý nos.',
     'Je to **psovitá šelma**. Jeho nejbližší příbuzný je **vlk**. Ze stejné rodiny jsou i lišky, šakalové a kojoti.']},
  {t:'slovnik',h:'Psí rodina',a:[['pes','psí tatínek (samec)'],['fena','psí maminka (samice)'],['štěně','psí miminko'],['vrh','všechna štěňata, která se narodila najednou'],['smečka','skupina psů nebo vlků, kteří drží spolu'],['plemeno','psi, kteří vypadají podobně a mají podobné vlastnosti – třeba jezevčík nebo husky']]},
  {t:'cisla',h:'Pes v číslech',a:[['15 cm – 1 m','tak vysoký bývá pes v kohoutku: od čivavy po irského vlkodava'],['10–15 let','tak dlouho se pes průměrně dožívá'],['42','zubů má dospělý pes – ty jich budeš mít 32'],['38–39 °C','je normální teplota psa – víc než tvých 36,6'],['18','prstů má pes: vpředu 5, vzadu 4'],['asi 350','psích plemen je na světě']]},
  {t:'vis',p:'Nejstarší pes na světě byl australský honácký pes **Bluey**. Dožil se **29 let**!'},
  {t:'text',h:'Proč jsou psi tak úžasní?',p:['Psi umí číst lidské tváře. Poznají, jestli se zlobíš, nebo jsi veselá. Rozumí ukazování prstem – to neumí ani šimpanz!',
     'Chytrý pes se naučí desítky slov. Border kolie jménem **Chaser** znala jména **víc než 1 000 hraček** a každou uměla přinést.']},
  {t:'vis',p:'„Jeden psí rok je sedm lidských“ je **pověra**. Ve skutečnosti je roční štěně dospělé asi jako **patnáctiletý** člověk – a pak stárne pomaleji.'}
 ],
 kviz:[
  {q:'Jak se říká psí mamince?',a:['fena','klisna','kočka'],proc:'Psí maminka je fena, tatínek pes a miminko štěně.'},
  {q:'Kdo je nejbližší příbuzný psa?',a:['vlk','medvěd','kočka'],proc:'Pes pochází z vlka.'},
  {q:'Kolik zubů má dospělý pes?',a:['42','12','100'],proc:'42 zubů – o deset víc než dospělý člověk.'},
  {q:'Kolik prstů má pes na předních nohou?',a:['pět','dva','žádný'],proc:'Vpředu pět (jeden je vysoko – paspárek), vzadu čtyři.'},
  {q:'Je pravda, že jeden psí rok je sedm lidských?',a:['ne, je to pověra','ano, přesně','ano, ale jen v zimě'],proc:'Roční pes je dospělý asi jako patnáctiletý člověk.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'puvod',nazev:'Z vlka pes',ikona:'🐺',barva:'#7d7466',kun:{plemeno:'vlk'},
 uvod:'Každý pes – i ta nejmenší čivava – má za praprapředka vlka. Jak se z divokého vlka stal domácí mazlíček?',
 bloky:[
  {t:'foto',f:'vlk',p:'Vlk obecný. Před tisíci lety se někteří vlci začali držet u lidí.'},
  {t:'text',h:'Jak to začalo',p:['Před více než **15 000 lety**, v době ledové, žili lidé jako lovci. Kolem jejich táborů se potulovali vlci a sbírali zbytky jídla.',
     'Ti nejodvážnější a nejklidnější vlci zůstávali u lidí. Hlídali tábor, pomáhali s lovem a lidé jim dávali jídlo. Po mnoha generacích z nich byli **první psi**.',
     'Pes je **úplně první zvíře, které si člověk ochočil** – dřív než krávu, ovci nebo koně.']},
  {t:'widget',w:'zvlka'},
  {t:'vis',p:'V Německu našli hrob z doby před **14 000 lety**, kde byl pohřbený pes vedle lidí. Už tehdy byli psi členy rodiny.'},
  {t:'text',h:'Psi na míru',p:['Lidé si pak psy vybírali podle toho, co potřebovali. Ti, kdo hlídali ovce, chovali **pastevecké psy**. Lovci chovali **lovecké psy** s výborným nosem. Na severu potřebovali silné **tažné psy**, kteří utáhnou saně.',
     'Tak vznikla **plemena** – od obřích dog až po malinké čivavy. Všechna ale pořád patří k jednomu druhu a mohou mít spolu štěňata.']},
  {t:'foto',f:'dingo',p:'Dingo z Austrálie – pes, který kdysi zdivočel a žije volně.'},
  {t:'text',h:'Československý vlčák – vlk a pes v jednom',p:['V roce **1955** začal **Karel Hartl** v Československu křížit německé ovčáky s **karpatskými vlky**. Chtěl psa, který bude silný a vytrvalý jako vlk, ale poslušný jako ovčák.',
     'Tak vzniklo české plemeno **československý vlčák**. Vypadá skoro jako vlk – a umí i vlčí vytí.']},
  {t:'foto',f:'vlcak',p:'Československý vlčák – české plemeno, které vzniklo z vlka a ovčáka.'}
 ],
 kviz:[
  {q:'Z jakého zvířete pochází pes?',a:['z vlka','z lišky','z medvěda'],proc:'Všichni psi pocházejí z vlků.'},
  {q:'Které zvíře si člověk ochočil úplně první?',a:['psa','krávu','kočku'],proc:'Pes byl první – už před více než 15 000 lety.'},
  {q:'Jak se jmenuje české plemeno, které vzniklo z vlka a ovčáka?',a:['československý vlčák','pražský krysařík','český fousek'],proc:'Vlčáka začal šlechtit Karel Hartl v roce 1955.'},
  {q:'Proč vznikla různá psí plemena?',a:['lidé chovali psy na různou práci','psi spadli z Měsíce','kvůli počasí'],proc:'Pastevečtí, lovečtí, tažní psi… každý na něco jiného.'},
  {q:'Jak se jmenuje divoký pes z Austrálie?',a:['dingo','husky','vlkodav'],proc:'Dingo žije volně v Austrálii.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'telo',nazev:'Nos, uši a tlapky',ikona:'👃',barva:'#3f8fd2',kun:{plemeno:'bigl'},
 uvod:'Pes poznává svět hlavně nosem. Slyší i to, co ty ne, a chodí po špičkách. Pojď se podívat, jak je psí tělo stavěné.',
 bloky:[
  {t:'widget',w:'anatomie'},
  {t:'text',h:'Superčumák',p:['Psí nos je jeho **superschopnost**. Člověk má v nose asi 5 milionů čichových buněk, pes až **300 milionů**. Čich mu prozradí, kdo šel kolem, co jedl a kam běžel.',
     'Mokrý čumák pomáhá chytat pachy. A každý pes má na čumáku **vlastní vzorek** – otisk čumáku je jako tvůj otisk prstu.']},
  {t:'widget',w:'cich'},
  {t:'foto',f:'nos',p:'Psí čumák zblízka. Každý pes má na něm jiný vzorek.'},
  {t:'text',h:'Uši a oči',p:['Pes slyší i **vysoké tóny**, které ty neslyšíš – proto na psa funguje píšťalka, kterou lidé neslyší. Uši umí natočit za zvukem.',
     'Barvy vidí pes jinak: **modrou a žlutou** dobře, **červenou a zelenou** si plete. Zato vidí lépe za šera a všimne si každého pohybu.']},
  {t:'widget',w:'vidi'},
  {t:'text',h:'Tlapky',p:['Pes chodí **po prstech** – pata je vysoko na noze. Na tlapkách má **polštářky**, které tlumí kroky a chrání před chladem i horkem.',
     'Pes se skoro nepotí. Pot má jen na polštářcích tlapek. Když je mu horko, **vyplazí jazyk a rychle dýchá** – tak se ochlazuje.']},
  {t:'vis',p:'Psí **fousky** (hmatové chlupy) na čumáku a nad očima cítí i nepatrný pohyb vzduchu. Pomáhají psovi ve tmě.'},
  {t:'vis',p:'Štěně má **28 mléčných zubů**. Kolem půl roku mu vypadnou a dorostou mu **42 trvalých zubů**.'}
 ],
 kviz:[
  {q:'Kolik čichových buněk má pes?',a:['až 300 milionů','asi 10','stejně jako člověk'],proc:'Člověk jich má asi 5 milionů, pes až 300 milionů.'},
  {q:'Co je na každém psím čumáku jiné?',a:['vzorek – jako otisk prstu','barva duhy','počet nosních dírek'],proc:'Otisk čumáku je jedinečný.'},
  {q:'Kterou barvu vidí pes dobře?',a:['modrou','červenou','žádnou'],proc:'Modrou a žlutou vidí dobře, červenou a zelenou si plete.'},
  {q:'Jak se pes ochlazuje, když je mu horko?',a:['vyplazí jazyk a rychle dýchá','svlékne si kožich','skočí do lednice'],proc:'Pes se skoro nepotí – ochlazuje se dýcháním.'},
  {q:'Po čem pes chodí?',a:['po prstech','po patách','po kolenou'],proc:'Pata psa je vysoko na noze, chodí po prstech.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'chody',nazev:'Jak pes chodí a běhá',ikona:'🐕',barva:'#d1495b',kun:{plemeno:'chrt'},
 uvod:'Pes umí jít, klusat, cválat i letět jako šíp. A nejrychlejší pes na světě předběhne i auto ve městě.',
 bloky:[
  {t:'widget',w:'chody'},
  {t:'karty',a:[['🚶','Krok','Pomalá procházka. Nohy jdou jedna po druhé, pes si přitom čichá ke všemu kolem.'],
                ['🥁','Klus','Nohy jdou **do křížku**. Vytrvalý chod – v klusu pes vydrží běžet hodně dlouho.'],
                ['🎠','Cval','Rychlý houpavý běh. Pes v něm dohoní míček.'],
                ['🚀','Trysk','Plná rychlost. Pes se natahuje a skrčuje jako pružina – a na chvilku letí vzduchem.']]},
  {t:'text',h:'Nejrychlejší psi',p:['Nejrychlejší je **chrt** (greyhound). Uběhne až **70 km/h** – rychleji, než smí jezdit auto ve městě. Má dlouhé nohy, hluboký hrudník s velkým srdcem a ohebná záda.',
     'Chrti jsou ale sprinteři: rychle vyběhnou, a pak rádi celý den prospí na gauči. Proto se jim říká „gaučoví závodníci“.']},
  {t:'foto',f:'chrt',p:'Chrt – nejrychlejší pes na světě.'},
  {t:'text',h:'Vytrvalci a skokani',p:['Psi ze severu, jako **husky**, nejsou nejrychlejší, ale vydrží běžet celý den. Klusem utáhnou saně stovky kilometrů.',
     'V **agility** běhají psi slalom, tunely a skáčou přes překážky. Nejlepší jsou v tom border kolie – chytré a rychlé.']},
  {t:'foto',f:'agility',p:'Agility: pes skáče přes překážku.'},
  {t:'vis',p:'Většina psů umí plavat bez učení – „pádlují“ všema čtyřma. Proto se tomu stylu plavání říká **čubička**. Mopsové a buldočci to ale kvůli těžké hlavě moc neumí.'}
 ],
 kviz:[
  {q:'Který pes je nejrychlejší?',a:['chrt','jezevčík','mops'],proc:'Chrt uběhne až 70 km/h.'},
  {q:'Ve kterém chodu jdou nohy do křížku?',a:['v klusu','v kroku','ve spánku'],proc:'V klusu jde levá přední s pravou zadní.'},
  {q:'Jak rychle uběhne chrt?',a:['až 70 km/h','5 km/h','300 km/h'],proc:'Rychleji než auto ve městě.'},
  {q:'Jak se jmenuje sport se slalomem, tunely a překážkami?',a:['agility','hokej','balet'],proc:'Agility – psí překážková dráha.'},
  {q:'Proč se chrtům říká „gaučoví závodníci“?',a:['rychle běhají, ale rádi spí na gauči','mají na zádech gauč','závodí v obýváku'],proc:'Chrti jsou sprinteři – a pak rádi odpočívají.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'jidlo',nazev:'Co pes jí',ikona:'🦴',barva:'#4c9f50',kun:{plemeno:'retrivr',huba:'otevrena',ocas_n:'vrti'},
 uvod:'Pes by snědl skoro všechno – ale ne všechno mu dělá dobře. Některé lidské jídlo je pro psy dokonce jedovaté!',
 bloky:[
  {t:'text',h:'Masožravec, který nepohrdne mrkví',p:['Pes je šelma, takže jeho hlavní jídlo je **maso**. Za tisíce let s lidmi se ale naučil trávit i rýži, zeleninu nebo obiloviny.',
     'Nejlepší je **krmivo pro psy** – granule nebo konzervy, ve kterých je všechno, co pes potřebuje. A k tomu vždycky **čistá voda**.']},
  {t:'karty',h:'Co psovi prospívá',a:[['🥩','Maso','Hlavní psí jídlo. Kuřecí, hovězí, ryba…'],['🥣','Granule','Krmivo pro psy, ve kterém je všechno potřebné.'],['🥕','Mrkev','Zdravý křupavý pamlsek.'],['🍎','Jablko bez jadřinců','Kousek jako odměna.'],['🦴','Žvýkací kost pro psy','Čistí zuby a zabaví psa.'],['💧','Voda','Čistá a pořád. Hlavně v létě!']]},
  {t:'karty',h:'Co psovi NIKDY nedávej',zle:true,a:[['🍫','Čokoláda','Je pro psy jedovatá – čím tmavší, tím horší.'],['🍇','Hrozny a rozinky','Můžou psovi poškodit ledviny.'],['🧅','Cibule a česnek','Škodí psí krvi.'],['🍬','Žvýkačky a bonbony bez cukru','Sladidlo xylitol je pro psy velmi nebezpečné.'],['🍗','Vařené kuřecí kosti','Tříští se na ostré střepy.'],['☕','Káva a čaj','Kofein psům škodí.']]},
  {t:'vis',p:'Nikdy psovi **nebeř jídlo** a nesahej mu do misky, když jí. I hodný pes může své jídlo bránit.'},
  {t:'vis',p:'Pes nemá rád, když ho krmí ze stolu – vlastně to nemají rádi jeho majitelé 😄. Pes, který žebrá u stolu, se to naučil od lidí.'},
  {t:'widget',w:'hraOdkaz',hra:'nakrm'}
 ],
 kviz:[
  {q:'Co je pro psy jedovaté?',a:['čokoláda','mrkev','voda'],proc:'Čokoláda obsahuje látku, která psům škodí.'},
  {q:'Proč psovi nedávat vařené kuřecí kosti?',a:['tříští se na ostré střepy','jsou moc studené','pes je nemá rád'],proc:'Ostré střepy můžou psovi ublížit.'},
  {q:'Co je hlavní psí jídlo?',a:['maso','tráva','dort'],proc:'Pes je šelma.'},
  {q:'Co psovi nikdy nedávat?',a:['hrozny a rozinky','granule','vodu'],proc:'Hrozny můžou poškodit ledviny.'},
  {q:'Co dělat, když pes jí?',a:['nechat ho v klidu','vzít mu misku','strkat mu ruku do misky'],proc:'I hodný pes může jídlo bránit.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'spanek',nazev:'Jak pes spí',ikona:'💤',barva:'#5b5fc7',kun:{plemeno:'labrador',poza:'lezi',oko:'zavrene',hlava:'dole'},
 uvod:'Pes je mistr spánku. Dospělý pes prospí půl dne a štěně skoro celý den. A co se mu asi zdá?',
 bloky:[
  {t:'widget',w:'spanek'},
  {t:'cisla',a:[['12–14 h','spí dospělý pes denně'],['18–20 h','spí štěně – roste ve spánku'],['10 h','potřebuješ ty']]},
  {t:'text',h:'Proč se točí dokola?',p:['Než si pes lehne, často se několikrát **zatočí dokola**. To mají psi po vlcích: v přírodě si tak udupali trávu nebo sníh do pelíšku a zkontrolovali, že tam není had.',
     'Když je zima, stočí se do **klubíčka** a čumák si schová do ocasu. Když je teplo, natáhne se na boku nebo leží na zádech s tlapkami nahoře.']},
  {t:'fotky',a:[['spiKlubko','Stočený do klubíčka – takhle šetří teplo.'],['chrtKlubko','Chrt v klubíčku na polštáři.']]},
  {t:'text',h:'Psí sny',p:['Psi mají sny jako lidé. Ve spánku občas **cukají tlapkami**, vrtí ocasem, tiše štěkají nebo kňučí. Asi se jim zdá o běhání, o míčku nebo o tobě.',
     'Spícího psa **nebuď** a nelekej. Kdyby se vyděsil ze snu, mohl by se ohnat. Raději na něj tiše promluv z dálky.']},
  {t:'vis',p:'Pes, který spí na zádech s břichem nahoru, se cítí **úplně v bezpečí** – břicho je jeho nejzranitelnější místo.'}
 ],
 kviz:[
  {q:'Kolik hodin denně spí dospělý pes?',a:['12 až 14 hodin','jednu hodinu','vůbec nespí'],proc:'Psi spí půl dne.'},
  {q:'Proč se pes před spaním točí dokola?',a:['dělali to už vlci, aby si udělali pelíšek','protože tancuje','protože ho honí ocas'],proc:'Vlci si tak udupali trávu nebo sníh.'},
  {q:'Co dělá pes, když se mu něco zdá?',a:['cuká tlapkami a kňučí','zpívá','vstane a jde vařit'],proc:'Psi mají sny jako lidé.'},
  {q:'Co znamená, když pes spí na zádech?',a:['cítí se úplně v bezpečí','je nemocný','chce jíst'],proc:'Břicho nahoře = důvěra.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'rec',nazev:'Psí řeč',ikona:'🗣️',barva:'#d85c9c',kun:{plemeno:'kolie',poza:'ukloni',ocas_n:'vrti',huba:'otevrena'},
 uvod:'Pes mluví celým tělem: ocasem, ušima, očima i tím, jak stojí. Kdo psí řeči rozumí, ví, kdy si pes chce hrát – a kdy chce mít klid.',
 bloky:[
  {t:'widget',w:'rec'},
  {t:'karty',h:'Co znamená…',a:[['🐾','Úklona','Přední nohy dole, zadek nahoře: „Pojď si hrát!“'],['😮','Zívání a olizování','Pes je nervózní a uklidňuje sám sebe i ostatní.'],['🙃','Břicho nahoru','„Věřím ti“ – nebo „Nechci se prát.“'],['🦔','Naježená srst na hřbetě','Pes je hodně rozrušený. Dej mu prostor.'],['🐕','Vrtění ocasem','Pozor: ne vždycky znamená radost! Záleží, jak pes stojí a jak vrtí.'],['🙈','Ocas mezi nohama','Pes se bojí.']]},
  {t:'karty',h:'Štěkání, vytí, vrčení',a:[['📣','Štěkání','„Pozor, někdo jde!“ nebo „Pojď si hrát!“'],['🐺','Vytí','Volání na dálku – jako vlci.'],['😠','Vrčení','Varování: „Přestaň, nelíbí se mi to!“'],['🥺','Kňučení','„Chci ven“, „Bolí mě to“ nebo „Kde jsi?“']]},
  {t:'text',h:'Jak bezpečně k cizímu psovi',p:['1. Nejdřív se **zeptej majitele**, jestli můžeš psa pohladit.',
     '2. Nech psa, ať si **očichá tvou ruku** (dlaň dolů). Nechoď na něj zpředu nad hlavou.',
     '3. Pohlaď ho po **boku nebo na hrudníku**, ne po hlavě shora. Psi nemají rádi objímání.',
     '4. Když pes odejde, **nechoď za ním** – chce mít klid.']},
  {t:'text',h:'Buď strom!',p:['Když k tobě běží cizí pes, **neutíkej a nekřič**. Utíkání v psovi probudí chuť honit.',
     '**Zůstaň stát jako strom**: ruce dej k tělu, dívej se do země nebo na své nohy a počítej si potichu. Pes tě většinou očichá a odejde.']},
  {t:'widget',w:'hraOdkaz',hra:'strom'}
 ],
 kviz:[
  {q:'Co znamená, když pes udělá úklonu (zadek nahoru)?',a:['chce si hrát','zlobí se','chce spát'],proc:'Úklona = výzva ke hře.',kun:{plemeno:'labrador',poza:'ukloni',ocas_n:'vrti',huba:'otevrena'}},
  {q:'Co uděláš, když k tobě běží cizí pes?',a:['zůstanu stát jako strom','začnu utíkat','začnu křičet'],proc:'Utíkání v psovi probudí chuť honit.'},
  {q:'Znamená vrtění ocasem vždycky radost?',a:['ne, záleží na celém těle','ano, vždycky','ne, znamená hlad'],proc:'Ocas může vrtět i nervózní pes.'},
  {q:'Co znamená ocas stažený mezi nohy?',a:['pes se bojí','pes se těší','pes je unavený'],proc:'Stažený ocas = strach.',kun:{plemeno:'bigl',poza:'krci',usi_n:'vzad',ocas_n:'mezi_nohy'}},
  {q:'Co uděláš jako první, když chceš pohladit cizího psa?',a:['zeptám se majitele','obejmu ho','zatahám ho za ocas'],proc:'Vždycky nejdřív majitel!'},
  {q:'Co znamená vrčení?',a:['varování: přestaň','radost','smích'],proc:'Pes vrčením říká, že se mu něco nelíbí.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'stenata',nazev:'Štěňata',ikona:'🍼',barva:'#e0a91f',kun:{plemeno:'stene',barva:'zlata',huba:'otevrena',ocas_n:'vrti'},
 uvod:'Štěňata se rodí slepá a hluchá, ale za pár týdnů z nich jsou malí rošťáci, kteří všechno okusují a se vším si hrají.',
 bloky:[
  {t:'fotky',a:[['kojeni','Fena kojí svá štěňata.'],['stenataNova','Novorozená štěňata zlatého retrívra.']]},
  {t:'text',h:'Jak štěně roste',p:['Fena nosí štěňata v bříšku jen asi **9 týdnů**. Najednou se jich narodí několik – to je **vrh**. Malí psi mívají 2–4 štěňata, velcí i 10 a víc.',
     'Štěňata se rodí **slepá a hluchá**. Oči otevřou asi za **dva týdny**, slyšet začnou o něco později. Zatím jen pijí mléko, spí a hřejí se u maminky.']},
  {t:'karty',h:'Štěněcí kalendář',a:[['🌙','1.–2. týden','Spí, pije mléko, plazí se k mamince.'],['👀','2.–3. týden','Otevře oči a začne slyšet.'],['🐾','3.–4. týden','Vstane na nožičky a zkouší první krůčky.'],['🎾','5.–8. týden','Hraje si se sourozenci, učí se, co je hra a co už bolí.'],['🏡','8.–10. týden','Může odejít do nové rodiny.'],['🦷','3.–6. měsíc','Mění zuby – a proto všechno okusuje!']]},
  {t:'foto',f:'stene',p:'Štěně zlatého retrívra.'},
  {t:'text',h:'Štěně se učí',p:['Štěně potřebuje poznat co nejvíc lidí, zvířat, zvuků a míst, dokud je malé. Psí trenéři tomu říkají **socializace**. Pes, který jako štěně poznal svět, se pak tolik nebojí.',
     'Štěně se učí hrou a **odměnou** – pamlskem, pochvalou nebo hračkou. Křik a trestání ho nic nenaučí, jen ho vystraší.']},
  {t:'vis',p:'**Dalmatinci se rodí úplně bílí!** Černé puntíky se jim objeví až po pár týdnech.'}
 ],
 kviz:[
  {q:'Jak dlouho nosí fena štěňata v bříšku?',a:['asi 9 týdnů','rok','jeden den'],proc:'Jen asi 9 týdnů – kratší dobu než člověk.'},
  {q:'Jaká se štěňata rodí?',a:['slepá a hluchá','s otevřenýma očima a štěkají','už umí plavat a běhat'],proc:'Oči otevřou asi za dva týdny.'},
  {q:'Jak se říká všem štěňatům, která se narodila najednou?',a:['vrh','stádo','hejno'],proc:'Vrh štěňat.'},
  {q:'Proč štěně všechno okusuje?',a:['mění zuby','zlobí','má hlad na boty'],proc:'Mezi 3. a 6. měsícem mu rostou nové zuby.'},
  {q:'Jaké se rodí štěňata dalmatina?',a:['úplně bílá','s puntíky','černá'],proc:'Puntíky se objeví až po pár týdnech.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'srst',nazev:'Srst a barvy',ikona:'🎨',barva:'#b5612a',kun:{plemeno:'dalmatin'},
 uvod:'Psi bývají hladcí i chlupatí, kudrnatí i drsní, puntíkatí i žíhaní. Psí srst je zkrátka svět sám pro sebe.',
 bloky:[
  {t:'widget',w:'srst'},
  {t:'widget',w:'barvy'},
  {t:'text',h:'Proč mají psi tolik druhů srsti?',p:['Srst psa chrání před zimou, deštěm i sluncem. Severští psi mají **dvojitý kožich** – hustou podsadu, která hřeje, a delší krycí chlupy, které nepropustí sníh.',
     'Kudrnatá srst pudla skoro nelíná, ale musí se stříhat. Drsná srst teriérů chránila psy, kteří lezli do nor a prodírali se křovím.']},
  {t:'vis',p:'**Pálení** se u psů neříká ohni, ale rezavým znakům na černé srsti – nad očima, na tlamě, na hrudi a na nohou. Mají je třeba rotvajler, dobrman nebo chodský pes.'},
  {t:'vis',p:'Psi **línají** – na jaře a na podzim jim vypadává stará srst a roste nová. Proto se musí česat!'},
  {t:'widget',w:'hraOdkaz',hra:'malir'}
 ],
 kviz:[
  {q:'Jakou srst má pudl?',a:['kudrnatou','drsnou','žádnou'],proc:'Kudrnatá srst skoro nelíná, ale musí se stříhat.',kun:{plemeno:'pudl'}},
  {q:'Co je „pálení“ na psí srsti?',a:['rezavé znaky na černé srsti','popálenina','spálený kožich'],proc:'Rezavé znaky nad očima, na tlamě a na nohou.'},
  {q:'Jak se jmenuje tento pes s puntíky?',kun:{plemeno:'dalmatin'},a:['dalmatin','husky','jezevčík'],proc:'Dalmatin – bílý s černými puntíky.'},
  {q:'Proč mají severští psi dvojitý kožich?',a:['aby jim nebyla zima','aby byli těžší','aby líp plavali'],proc:'Hustá podsada hřeje a krycí chlupy nepropustí sníh.'},
  {q:'Co je línání?',a:['výměna staré srsti za novou','kouzlo','psí tanec'],proc:'Na jaře a na podzim.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'plemena',nazev:'Plemena psů',ikona:'🏆',barva:'#7a5bd1',kun:{plemeno:'ovcak'},
 uvod:'Na světě je kolem 350 psích plemen. Některá by se vešla do kabelky, jiná jsou vyšší než ty. A Česko má svá vlastní!',
 bloky:[
  {t:'widget',w:'velikost'},
  {t:'widget',w:'plemena'},
  {t:'text',h:'Česká plemena',p:['Česko má několik vlastních plemen: **český fousek** (lovecký pes s fousy), **český teriér**, **chodský pes** z Chodska, maličký **pražský krysařík** a **československý vlčák**.',
     'Chodský pes prý hlídal se strážci hranic – **Chody**. Ti měli na korouhvi psí hlavu, a proto se jim říkalo **psohlavci**. Přečti si o nich knihu Aloise Jiráska!']},
  {t:'vis',p:'Nejvyšší pes v historii byla německá doga **Zeus**. V kohoutku měřil **112 cm** – na zadních nohou byl vyšší než dospělý muž.'},
  {t:'vis',p:'**Basenji** neštěká! Místo toho vydává zvláštní zvuky podobné jódlování.'},
  {t:'vis',p:'**Čau-čau** má **modrý jazyk**!'}
 ],
 kviz:[
  {q:'Které plemeno je nejmenší?',a:['čivava','doga','bernardýn'],proc:'Čivava je nejmenší pes na světě.',foto:'civava'},
  {q:'Které plemeno je české?',a:['český fousek','dalmatin','husky'],proc:'Český fousek je lovecký pes s fousy.'},
  {q:'Kterému psovi se říká „psohlavci“ podle Chodů?',a:['chodský pes','jezevčík','pudl'],proc:'Chodové měli na korouhvi psí hlavu.'},
  {q:'Který pes neumí štěkat a „jódluje“?',a:['basenji','bígl','husky'],proc:'Basenji vydává zvuky podobné jódlování.'},
  {q:'Který pes má modrý jazyk?',foto:'chowchow',a:['čau-čau','labrador','čivava'],proc:'Čau-čau má modrý jazyk.'},
  {q:'Který pes má dlouhé tělo a krátké nožičky?',kun:{plemeno:'jezevcik'},a:['jezevčík','chrt','doga'],proc:'Jezevčík lezl do nor za jezevci.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'sever',nazev:'Husky a psí spřežení',ikona:'❄️',barva:'#2aa3b8',kun:{plemeno:'husky',postroj:true,snih:true},specialni:true,
 uvod:'Mráz, sníh a saně, které táhne smečka psů. Seznam se se severskými psy – vytrvalci, kteří kdysi zachránili celé město.',
 bloky:[
  {t:'foto',f:'sprezeniTym',p:'Psí spřežení – smečka huskyů táhne saně.'},
  {t:'text',h:'Psi ze severu',p:['**Sibiřského huskyho** vyšlechtil kmen Čukčů na Sibiři. Psi jim tahali saně po zamrzlé tundře. Husky je středně velký, lehký a vydrží běžet celý den.',
     'Má **dvojitý kožich** – v mrazu spí venku ve sněhu a čumák si přikryje huňatým ocasem. Oči má modré, hnědé, nebo **každé jinak**!']},
  {t:'widget',w:'sprezeni'},
  {t:'karty',h:'Kdo je kdo ve spřežení',a:[['⭐','Vůdčí pes','Běží vpředu, poslouchá povely a vybírá cestu. Nejchytřejší pes týmu.'],['🐕','Psi za vůdcem','Pomáhají spřežení projet zatáčky.'],['💪','Týmoví psi','Uprostřed – hlavní tahouni.'],['🛷','Koloví psi','Nejblíž saním. Nejsilnější, aby saně nesklouzly.'],['🧑','Mašér','Člověk na saních. Psy vede povely a stará se o ně.']]},
  {t:'text',h:'Povely mašéra',p:['Psi se neovládají otěžemi, ale **hlasem**. Mašéři po celém světě používají anglické povely: **„Hike!“** = jeď, **„Gee!“** = doprava, **„Haw!“** = doleva, **„Whoa!“** = stůj. Vyzkoušej si je nahoře se spřežením!']},
  {t:'text',h:'Balto a Togo zachránili město',p:['V zimě roku **1925** vypukla v aljašském městečku **Nome** nebezpečná nemoc – záškrt. Lék byl ale daleko a letadla v mrazu nelétala. Lidé proto poslali lék štafetou psích spřežení – přes **1 000 kilometrů** sněhem a vánicí.',
     'Nejdelší a nejnebezpečnější část běžel pes **Togo** se svým mašérem Leonhardem Seppalou. Poslední úsek vedl pes **Balto**. Lék dorazil za necelý týden a děti v Nome se uzdravily.',
     'Baltovi postavili sochu v newyorském Central Parku. A na památku se dodnes na Aljašce jezdí slavný závod **Iditarod**.']},
  {t:'fotky',a:[['balto','Pes Balto v roce 1925.'],['baltoSocha','Socha Balta v Central Parku v New Yorku.']]},
  {t:'foto',f:'togo',p:'Leonhard Seppala se svými psy. Vpředu Togo, hrdina štafety s lékem.'},
  {t:'text',h:'Spřežení u nás',p:['I v Česku se jezdí závody psích spřežení. Nejslavnější je **Šediváčkův long** v Orlických horách – mašéři se psy na něm jedou několik dní a spí venku ve sněhu.']},
  {t:'widget',w:'hraOdkaz',hra:'sprezeni'},
  {t:'vis',p:'Na Aljašce se ve spřežení často zapřahá **aljašský malamut** – větší a silnější než husky. Je to tahoun, ne sprinter.'}
 ],
 kviz:[
  {q:'Který povel znamená „doprava“?',a:['Gee!','Haw!','Whoa!'],proc:'Gee = doprava, Haw = doleva, Whoa = stůj, Hike = jeď.'},
  {q:'Co psi přivezli do města Nome v roce 1925?',a:['lék proti nemoci','dárky','poštu od Ježíška'],proc:'Lék proti záškrtu – štafetou přes 1 000 km.'},
  {q:'Který pes běžel nejdelší část štafety s lékem?',a:['Togo','Hačikó','Šemík'],proc:'Togo s mašérem Seppalou. Poslední úsek vedl Balto.'},
  {q:'Jakou barvu očí může mít husky?',a:['modrou, hnědou, nebo každé jinak','jen zelenou','jen fialovou'],proc:'Husky mívá i každé oko jiné.'},
  {q:'Jak se jmenuje člověk, který řídí psí spřežení?',a:['mašér','kapitán','dirigent'],proc:'Mašér psy vede hlasem.'},
  {q:'Kde se jezdí Šediváčkův long?',a:['v Orlických horách','na Sahaře','v moři'],proc:'Nejslavnější český závod psích spřežení.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'hrdinove',nazev:'Psí hrdinové a pomocníci',ikona:'🦸',barva:'#b5543a',kun:{plemeno:'bernardyn',obojek:true},
 uvod:'Psi vodí nevidomé, hledají lidi pod lavinou, čenichají nemoci a jeden pes dokonce obletěl Zemi. Seznam se s psími hrdiny!',
 bloky:[
  {t:'karty',h:'Psi v práci',a:[['🦮','Vodicí pes','Vede nevidomého člověka – zastaví u obrubníku, obejde překážku.'],['🏔️','Záchranářský pes','Hledá lidi pod sněhem po lavině nebo v troskách domů.'],['👮','Policejní pes','Stopuje zloděje a hledá zakázané věci.'],['🐑','Pastevecký pes','Shání ovce do stáda a hlídá je.'],['🩺','Pes, který čichá nemoci','Dokáže vyčenichat i některé nemoci dřív než lékař.'],['💛','Canisterapie','Psi navštěvují nemocné, staré lidi a děti a pomáhají jim být veselejší.']]},
  {t:'foto',f:'vodici',p:'Vodicí pes vede nevidomého člověka.'},
  {t:'text',h:'Barry – zachránce z Alp',p:['Ve švýcarských Alpách stojí klášter u průsmyku **Velký Svatý Bernard**. Mniši tam chovali velké psy, kteří hledali lidi ztracené ve sněhu – a podle kláštera se jim dodnes říká **bernardýni**.',
     'Nejslavnější z nich, **Barry**, zachránil před 200 lety **přes 40 lidí**. Dnes je k vidění v muzeu ve švýcarském Bernu.']},
  {t:'fotky',a:[['barryBern','Barry v Přírodovědném muzeu v Bernu.'],['bernardyn','Dnešní bernardýn.']]},
  {t:'text',h:'Věrný Hačikó',p:['V Japonsku žil pes **Hačikó** (plemeno akita). Každý den čekal na nádraží Šibuja na svého pána, až se vrátí z práce. Jednou se pán nevrátil – onemocněl a zemřel.',
     'Hačikó ale na nádraží chodil čekat **skoro deset let**, každý den. Lidé ho měli rádi a postavili mu sochu. Dodnes je to v Japonsku symbol věrnosti.']},
  {t:'fotky',a:[['hachiko','Hačikó – fotka z doby, kdy žil.'],['hachikoSocha','Socha Hačikóa u nádraží Šibuja v Tokiu.']]},
  {t:'text',h:'Psi ve vesmíru',p:['V roce **1960** obletěly Zemi v kosmické lodi dvě fenky – **Belka a Strelka**. Strávily ve vesmíru celý den a **vrátily se zdravé**! Strelka pak dokonce měla štěňata.',
     'Až po psech se do vesmíru vydal první člověk, Jurij Gagarin.']},
  {t:'foto',f:'belka',p:'Belka – jedna ze dvou fenek, které obletěly Zemi a vrátily se.'},
  {t:'vis',p:'Psí nos dokáže najít člověka zasypaného **několik metrů pod sněhem**. Jeden záchranářský pes prohledá lavinu rychleji než 20 lidí.'}
 ],
 kviz:[
  {q:'Kolik lidí zachránil bernardýn Barry?',a:['přes 40','jednoho','žádného'],proc:'Barry zachraňoval lidi ztracené ve sněhu v Alpách.'},
  {q:'Na koho čekal Hačikó na nádraží?',a:['na svého pána','na vlak s párky','na kamaráda psa'],proc:'Čekal skoro deset let – symbol věrnosti.'},
  {q:'Jak se jmenovaly fenky, které obletěly Zemi a vrátily se?',a:['Belka a Strelka','Lady a Tramp','Žeryk a Ťapka'],proc:'Belka a Strelka v roce 1960.'},
  {q:'Co dělá vodicí pes?',a:['vede nevidomého člověka','vodí krávy k vodě','hlídá akvárium'],proc:'Zastaví u obrubníku a obejde překážky.'},
  {q:'Jak se říká návštěvám psů u nemocných lidí?',a:['canisterapie','psí pošta','psí škola'],proc:'Psi pomáhají lidem být veselejší.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'pece',nazev:'Pes v rodině',ikona:'🏠',barva:'#8a6b4f',kun:{plemeno:'jackrussell',obojek:true,ocas_n:'vrti',huba:'otevrena'},
 uvod:'Pes je kamarád na celý život – ale potřebuje taky hodně péče. Co všechno pes potřebuje, aby byl šťastný?',
 bloky:[
  {t:'karty',h:'Co pes potřebuje',a:[['🚶','Venčení','Několikrát denně ven – na procházku, očichat svět a vyčůrat se.'],['🎾','Hraní a pohyb','Běhání, aportování, hledání pamlsků. Unuděný pes zlobí.'],['🥣','Jídlo a voda','Pravidelně a ve stejnou dobu. Voda vždycky.'],['🪮','Česání','Hlavně při línání. Dlouhosrstí psi denně.'],['🩺','Veterinář','Očkování proti vzteklině a prohlídky jednou za rok.'],['💛','Rodina','Pes nechce být sám. Je to smečkové zvíře.']]},
  {t:'text',h:'Psí škola',p:['Pes se naučí sedni, lehni, zůstaň i přijď. Nejlépe se učí **odměnou**: když udělá, co chceš, dostane pamlsek nebo pochvalu. Krátce a často – a vždycky s úsměvem.',
     'V **psí škole** se pes učí s dalšími psy a lidé se učí rozumět psovi.']},
  {t:'karty',h:'Na procházku s sebou',a:[['🦮','Vodítko a obojek nebo postroj',''],['💩','Sáčky na hromádky','Po psovi se vždycky uklízí!'],['🍖','Pamlsky','Na odměnu za přivolání.'],['💧','Voda','Hlavně v létě.'],['🏷️','Známka s telefonem','Kdyby se pes ztratil.']]},
  {t:'vis',p:'V Česku musí mít každý pes **čip** – maličký kousek pod kůží s číslem. Když se pes ztratí, veterinář čip přečte a najde majitele.'},
  {t:'text',h:'Chceme psa!',p:['Pes se dožívá 10–15 let. Než si ho rodina pořídí, musí si říct: Kdo s ním bude chodit ven – i když prší? Kdo se o něj postará o prázdninách? Máme na něj čas a místo?',
     'Krásná možnost je vzít si psa z **útulku**. Spousta hodných psů tam čeká na novou rodinu.']},
  {t:'widget',w:'hraOdkaz',hra:'vykoupej'}
 ],
 kviz:[
  {q:'Jak se pes nejlépe učí?',a:['odměnou','křikem','vůbec se neučí'],proc:'Pamlsek nebo pochvala – a krátce a často.'},
  {q:'Co musí mít v Česku každý pes?',a:['čip','klobouk','řidičák'],proc:'Čip pomůže najít majitele ztraceného psa.'},
  {q:'Co se dělá s psí hromádkou na chodníku?',a:['uklidí se do sáčku','nechá se tam','hodí se sousedovi'],proc:'Po psovi se vždycky uklízí.'},
  {q:'Proti jaké nemoci se psi musí očkovat?',a:['proti vzteklině','proti rýmě','proti štěkání'],proc:'Očkování proti vzteklině je povinné.'},
  {q:'Odkud si můžeš vzít psa, který hledá nový domov?',a:['z útulku','z obchodu s botami','z knihovny'],proc:'V útulku čeká spousta hodných psů.'}
 ]}
];

/* ---------- barvy a vzory ---------- */
const BARVY_INFO=[
  {k:'cerna',jmeno:'Černý',o:{plemeno:'labrador',barva:'cerna'},p:'Celý černý a lesklý – třeba labrador nebo novofundlanďan.'},
  {k:'cokoladova',jmeno:'Čokoládový',o:{plemeno:'labrador',barva:'cokoladova'},p:'Hnědý jako čokoláda. Labradoři bývají černí, žlutí, nebo čokoládoví.'},
  {k:'zluta',jmeno:'Žlutý',o:{plemeno:'labrador',barva:'zluta'},p:'Světle žlutý až krémový – nejčastější barva labradorů.'},
  {k:'zlata',jmeno:'Zlatý',o:{plemeno:'retrivr'},p:'Zlatý jako med – proto „zlatý retrívr“.'},
  {k:'cervena',jmeno:'Ryzí',o:{plemeno:'shiba'},p:'Rezavě červený jako liška. Typický pro šibu nebo irského setra.'},
  {k:'bila',jmeno:'Bílý',o:{plemeno:'samojed'},p:'Sněhově bílý – samojed vypadá jako obláček.'},
  {k:'paleni',jmeno:'Černý s pálením',o:{plemeno:'chodsky'},p:'Černá srst s rezavými znaky nad očima, na tlamě, hrudi a nohou.'},
  {k:'tricolor',jmeno:'Trikolóra',o:{plemeno:'bigl'},p:'Tři barvy: černá, hnědá a bílá. Typický bígl nebo basset.'},
  {k:'skvrny',jmeno:'Puntíkatý',o:{plemeno:'dalmatin'},p:'Bílý s černými puntíky – dalmatin. Rodí se celý bílý!'},
  {k:'zihani',jmeno:'Žíhaný',o:{plemeno:'buldocek'},p:'Tmavé proužky na hnědé srsti, trochu jako tygr.'},
  {k:'merle',jmeno:'Merle (mramorovaný)',o:{plemeno:'kolie',barva:'modra',vzor:'merle'},p:'Šedá srst s černými mramorovými fleky. Často mívá modré oči.'},
  {k:'husky',jmeno:'Huskyovská maska',o:{plemeno:'husky'},p:'Tmavý hřbet a čepice, bílý obličej jako maska a bílé břicho.'},
  {k:'maska',jmeno:'S maskou',o:{plemeno:'mops'},p:'Světlé tělo a černá maska na čumáku a uších – mops nebo doga.'},
  {k:'strakaty',jmeno:'Strakatý',o:{plemeno:'jackrussell'},p:'Bílý s barevnými fleky – třeba jack russell teriér.'}
];
const SRST_INFO=[
  {k:'kratka',jmeno:'Krátká',o:{plemeno:'labrador'},p:'Hladká a krátká. Snadno se o ni pečuje.'},
  {k:'dlouha',jmeno:'Dlouhá',o:{plemeno:'retrivr'},p:'Dlouhá a měkká, s třásněmi na nohou a ocase.'},
  {k:'hunata',jmeno:'Huňatá',o:{plemeno:'samojed'},p:'Dvojitý kožich – hustá podsada hřeje i v mrazu.'},
  {k:'kudrnata',jmeno:'Kudrnatá',o:{plemeno:'pudl'},p:'Samé kudrliny. Skoro nelíná, ale musí se stříhat.'},
  {k:'drsna',jmeno:'Drsná',o:{plemeno:'terier'},p:'Tvrdé chlupy jako drátky. Často s fousy a obočím.'},
  {k:'hedvabna',jmeno:'Hedvábná',o:{plemeno:'yorksir'},p:'Dlouhá, rovná a lesklá až na zem – jako vlasy.'}
];

/* ---------- plemena ---------- */
const PLEMENA=[
  {id:'labrador',jmeno:'Labradorský retrívr',zeme:'Velká Británie',vlajka:'🇬🇧',vyska:'55–57 cm',vyskaCm:56,skupina:'stredni',foto:'labrador',super:'Nejlepší kamarád rodin a vodicí pes.',p:'Hodný, chytrý a miluje vodu – jeho předci pomáhali rybářům v kanadském Newfoundlandu. Ochotně se učí, a proto bývá vodicím i záchranářským psem.'},
  {id:'retrivr',jmeno:'Zlatý retrívr',zeme:'Skotsko',vlajka:'🏴',vyska:'51–61 cm',vyskaCm:56,skupina:'stredni',foto:'retrivr',super:'Zlatý kamarád, který aportuje cokoli.',p:'Přátelský, trpělivý s dětmi a rád nosí věci v tlamě – opatrně, aby je nepoškodil.'},
  {id:'ovcak',jmeno:'Německý ovčák',zeme:'Německo',vlajka:'🇩🇪',vyska:'55–65 cm',vyskaCm:62,skupina:'velci',foto:'ovcak',super:'Policista, záchranář i hlídač.',p:'Velmi učenlivý a odvážný. Pracuje u policie, armády i jako záchranář.'},
  {id:'husky',jmeno:'Sibiřský husky',zeme:'Rusko (Sibiř)',vlajka:'❄️',vyska:'50–60 cm',vyskaCm:55,skupina:'sever',foto:'husky',super:'Vytrvalec, který táhne saně celý den.',p:'Má dvojitý kožich a modré nebo různobarevné oči. Rád běhá a místo štěkání vyje.'},
  {id:'malamut',jmeno:'Aljašský malamut',zeme:'USA (Aljaška)',vlajka:'❄️',vyska:'58–64 cm',vyskaCm:61,skupina:'sever',foto:'malamut',super:'Silák severu.',p:'Větší a silnější než husky. Utáhne těžké náklady na saních.'},
  {id:'samojed',jmeno:'Samojed',zeme:'Rusko (Sibiř)',vlajka:'❄️',vyska:'51–60 cm',vyskaCm:55,skupina:'sever',foto:'samojed',super:'Bílý obláček s úsměvem.',p:'Huňatý bílý pes, kterému se koutky tlamy zvedají do „samojedího úsměvu“.'},
  {id:'jezevcik',jmeno:'Jezevčík',zeme:'Německo',vlajka:'🇩🇪',vyska:'20–27 cm',vyskaCm:23,skupina:'mali',foto:'jezevcik',super:'Dlouhé tělo, krátké nožičky, velká odvaha.',p:'Byl vyšlechtěn, aby lezl do nor za jezevci a liškami. Je statečný a tvrdohlavý.'},
  {id:'civava',jmeno:'Čivava',zeme:'Mexiko',vlajka:'🇲🇽',vyska:'15–23 cm',vyskaCm:18,skupina:'mali',foto:'civava',super:'Nejmenší pes na světě.',p:'Váží jen 1–3 kg, ale má velké sebevědomí. Ráda se zahřívá v klíně.'},
  {id:'pudl',jmeno:'Pudl',zeme:'Francie',vlajka:'🇫🇷',vyska:'45–60 cm',vyskaCm:52,skupina:'stredni',foto:'pudl',super:'Jeden z nejchytřejších psů.',p:'Kudrnatá srst skoro nelíná. Pudl byl kdysi pes, který lovcům aportoval kachny z vody.'},
  {id:'dalmatin',jmeno:'Dalmatin',zeme:'Chorvatsko',vlajka:'🇭🇷',vyska:'54–61 cm',vyskaCm:58,skupina:'stredni',foto:'dalmatin',super:'Puntíky!',p:'Kdysi běhal vedle kočárů a hasičských povozů. Štěňata se rodí bílá, puntíky jim narostou později.'},
  {id:'bigl',jmeno:'Bígl',zeme:'Anglie',vlajka:'🏴',vyska:'33–40 cm',vyskaCm:37,skupina:'mali',foto:'bigl',super:'Superčumák do kapsy.',p:'Lovecký pes, který jde za nosem kamkoli. Je veselý a rád „zpívá“.'},
  {id:'kolie',jmeno:'Border kolie',zeme:'Velká Británie',vlajka:'🇬🇧',vyska:'46–56 cm',vyskaCm:52,skupina:'stredni',foto:'kolie',super:'Nejchytřejší pes světa.',p:'Pastevecký pes, který shání ovce pohledem. Potřebuje hodně práce a pohybu.'},
  {id:'mops',jmeno:'Mops',zeme:'Čína',vlajka:'🇨🇳',vyska:'25–30 cm',vyskaCm:28,skupina:'mali',foto:'mops',super:'Vrásčitý klaun.',p:'Má placatý obličej, kroucený ocásek a rád se mazlí. Hodně chrápe!'},
  {id:'buldocek',jmeno:'Francouzský buldoček',zeme:'Francie',vlajka:'🇫🇷',vyska:'27–35 cm',vyskaCm:30,skupina:'mali',foto:'buldocek',super:'Netopýří uši.',p:'Malý silný pes s velkýma ušima. Je přítulný a rád odpočívá.'},
  {id:'corgi',jmeno:'Velškorgi pembroke',zeme:'Wales',vlajka:'🏴',vyska:'25–30 cm',vyskaCm:28,skupina:'mali',foto:'corgi',super:'Oblíbený pes britské královny.',p:'Malý pastevecký pes, který kdysi oháněl krávy kousáním do pat. Královna Alžběta II. jich měla přes 30.'},
  {id:'jackrussell',jmeno:'Jack russell teriér',zeme:'Anglie',vlajka:'🏴',vyska:'25–30 cm',vyskaCm:28,skupina:'mali',foto:'jackrussell',super:'Malý skokan s velkou energií.',p:'Skočí i výš, než je sám vysoký. Pořád by si hrál.'},
  {id:'bernsky',jmeno:'Bernský salašnický pes',zeme:'Švýcarsko',vlajka:'🇨🇭',vyska:'58–70 cm',vyskaCm:64,skupina:'velci',foto:'bernsky',super:'Hodný obr ze švýcarských hor.',p:'Kdysi tahal vozíky s mlékem a sýrem. Je klidný a miluje děti.'},
  {id:'bernardyn',jmeno:'Bernardýn',zeme:'Švýcarsko',vlajka:'🇨🇭',vyska:'65–90 cm',vyskaCm:75,skupina:'velci',foto:'bernardyn',super:'Zachránce z Alp.',p:'Obří pes, který kdysi hledal lidi ztracené ve sněhu. Váží i přes 80 kg.'},
  {id:'doga',jmeno:'Německá doga',zeme:'Německo',vlajka:'🇩🇪',vyska:'72–90 cm',vyskaCm:80,skupina:'velci',foto:'doga',super:'Jeden z nejvyšších psů.',p:'Obr s jemnou povahou. Na zadních nohou je vyšší než dospělý člověk.'},
  {id:'chrt',jmeno:'Greyhound (chrt)',zeme:'Anglie',vlajka:'🏴',vyska:'68–76 cm',vyskaCm:71,skupina:'velci',foto:'chrt',super:'Nejrychlejší pes – až 70 km/h.',p:'Štíhlý sprinter s dlouhýma nohama. Doma je to ale klidný gaučový pes.'},
  {id:'vlkodav',jmeno:'Irský vlkodav',zeme:'Irsko',vlajka:'🇮🇪',vyska:'79–90 cm',vyskaCm:85,skupina:'velci',foto:'vlkodav',super:'Nejvyšší psí plemeno.',p:'Kdysi lovil vlky. Dnes je to něžný obr s drsnou srstí.'},
  {id:'shiba',jmeno:'Šiba',zeme:'Japonsko',vlajka:'🇯🇵',vyska:'35–41 cm',vyskaCm:38,skupina:'mali',foto:'shiba',super:'Malá liška z Japonska.',p:'Čistotná jako kočka, nezávislá a chytrá. Ocas nosí zatočený nad hřbetem.'},
  {id:'vlcak',jmeno:'Československý vlčák',zeme:'Česko',vlajka:'🇨🇿',vyska:'60–65 cm',vyskaCm:63,skupina:'velci',foto:'vlcak',ceske:true,super:'Půl vlk, půl pes.',p:'Vznikl v roce 1955 zkřížením ovčáka s karpatským vlkem. Je vytrvalý a umí výt.'},
  {id:'fousek',jmeno:'Český fousek',zeme:'Česko',vlajka:'🇨🇿',vyska:'58–66 cm',vyskaCm:62,skupina:'velci',foto:'fousek',ceske:true,super:'Lovec s fousy.',p:'Starobylé české lovecké plemeno. Má drsnou srst a vousy na čumáku.'},
  {id:'chodsky',jmeno:'Chodský pes',zeme:'Česko',vlajka:'🇨🇿',vyska:'49–55 cm',vyskaCm:52,skupina:'stredni',foto:'chodsky',ceske:true,super:'Pes psohlavců z Chodska.',p:'Pastevecký pes od Domažlic. Je chytrý, přítulný a dobře hlídá.'},
  {id:'krysarik',jmeno:'Pražský krysařík',zeme:'Česko',vlajka:'🇨🇿',vyska:'20–23 cm',vyskaCm:21,skupina:'mali',foto:'krysarik',ceske:true,super:'Malinký pes českých králů.',p:'Prý chytal krysy na hradech a pobíhal i u královských stolů. Je jedním z nejmenších psů.'},
  {id:'terier',jmeno:'Český teriér',zeme:'Česko',vlajka:'🇨🇿',vyska:'25–32 cm',vyskaCm:29,skupina:'mali',foto:'terier',ceske:true,super:'Klidný teriér s fousy.',p:'Vyšlechtil ho František Horák v roce 1949. Má hedvábnou srst a dlouhé fousy.'},
  {id:'yorksir',jmeno:'Jorkšírský teriér',zeme:'Anglie',vlajka:'🏴',vyska:'20–23 cm',vyskaCm:21,skupina:'mali',foto:'yorksir',super:'Hedvábné vlasy až na zem.',p:'Malý odvážný pes s dlouhou lesklou srstí. Kdysi chytal myši v dílnách.'},
  {id:'kokr',jmeno:'Anglický kokršpaněl',zeme:'Anglie',vlajka:'🏴',vyska:'38–41 cm',vyskaCm:40,skupina:'mali',foto:'kokr',super:'Dlouhé uši a veselá povaha.',p:'Lovecký pes, který vyplašuje ptáky z křoví. Pořád vrtí ocáskem.'},
  {id:'basset',jmeno:'Baset',zeme:'Francie',vlajka:'🇫🇷',vyska:'33–38 cm',vyskaCm:35,skupina:'mali',foto:'basset',super:'Nejdelší uši.',p:'Má krátké nohy, dlouhé tělo a obří uši, které mu pomáhají „shrnovat“ pachy k nosu.'},
  {id:'bloodhound',jmeno:'Bladhaund (svatohubertský pes)',zeme:'Belgie',vlajka:'🇧🇪',vyska:'58–69 cm',vyskaCm:64,skupina:'velci',foto:'bloodhound',super:'Nejlepší čumák ze všech psů.',p:'Dokáže sledovat stopu starou i několik dní. Pomáhá hledat ztracené lidi.'},
  {id:'basenji',jmeno:'Basenji',zeme:'Kongo',vlajka:'🌍',vyska:'40–43 cm',vyskaCm:42,skupina:'mali',foto:'basenji',super:'Pes, který neštěká.',p:'Místo štěkání „jódluje“. Je čistotný jako kočka.'},
  {id:'chowchow',jmeno:'Čau-čau',zeme:'Čína',vlajka:'🇨🇳',vyska:'46–56 cm',vyskaCm:50,skupina:'stredni',foto:'chowchow',super:'Modrý jazyk!',p:'Vypadá jako malý lev s hřívou a má modročerný jazyk.'},
  {id:'novofundland',jmeno:'Novofundlandský pes',zeme:'Kanada',vlajka:'🇨🇦',vyska:'66–71 cm',vyskaCm:69,skupina:'velci',foto:'novofundland',super:'Vodní záchranář.',p:'Obří plavec s blánami mezi prsty. Dokáže vytáhnout tonoucího z vody.'}
];

/* ---------- psí řeč ---------- */
const NALADY=[
  {k:'stastny',jmeno:'Šťastný',o:{plemeno:'labrador',huba:'otevrena',ocas_n:'vrti'},p:'Tlama pootevřená, jazyk venku, ocas vrtí celým zadkem.',rada:'Pes se raduje. Můžeš na něj mluvit vlídným hlasem.'},
  {k:'hra',jmeno:'Chce si hrát',o:{plemeno:'labrador',poza:'ukloni',ocas_n:'vrti',huba:'otevrena'},p:'**Úklona**: přední nohy dole, zadek nahoře, ocas vrtí.',rada:'To je pozvánka ke hře! Hoď mu míček.'},
  {k:'strach',jmeno:'Bojí se',o:{plemeno:'labrador',poza:'krci',usi_n:'vzad',ocas_n:'mezi_nohy'},p:'Přikrčený, uši dozadu, **ocas mezi nohama**.',rada:'Nech ho být a nehrň se k němu. Potřebuje klid.'},
  {k:'zlost',jmeno:'Zlobí se',o:{plemeno:'labrador',huba:'zuby',usi_n:'vpred',ocas_n:'nahoru'},p:'**Cení zuby**, vrčí, stojí strnule a ocas drží nahoře.',rada:'Pozor! Pomalu couvni, nedívej se mu do očí a odejdi.'},
  {k:'klid',jmeno:'Odpočívá',o:{plemeno:'labrador',poza:'lezi',oko:'pul'},p:'Leží, oči přivřené, tělo uvolněné.',rada:'Pes odpočívá. Nech ho spát a neruš ho.'}
];

/* ---------- z vlka pes ---------- */
const ZVLKA=[
  {jmeno:'Vlk',kdy:'před více než 15 000 lety',o:{plemeno:'vlk'},p:'Divocí vlci žili ve smečkách a lovili. Někteří se začali zdržovat u lidských táborů.'},
  {jmeno:'První psi',kdy:'doba ledová',o:{plemeno:'dingo'},p:'Krotcí vlci zůstali u lidí. Pomáhali s lovem a hlídali – a pomalu se z nich stali psi.'},
  {jmeno:'Pastevečtí psi',kdy:'když lidé začali chovat ovce',o:{plemeno:'kolie'},p:'Psi pomáhali shánět a hlídat stáda.'},
  {jmeno:'Lovečtí psi',kdy:'středověk',o:{plemeno:'bigl'},p:'Psi s nejlepším nosem a vytrvalostí pomáhali lovcům.'},
  {jmeno:'Psi pro radost',kdy:'dnes',o:{plemeno:'civava'},p:'Dnes je většina psů hlavně kamarádem a členem rodiny.'}
];

/* ---------- anatomie ---------- */
const ANATOMIE=[
  {k:'nos',jmeno:'Čumák',p:'Až 300 milionů čichových buněk. Vzorek na čumáku je jedinečný jako otisk prstu.'},
  {k:'fousky',jmeno:'Fousky',p:'Hmatové chlupy cítí i pohyb vzduchu. Pomáhají ve tmě.'},
  {k:'oko',jmeno:'Oko',p:'Pes vidí lépe za šera než ty a všimne si každého pohybu. Modrou a žlutou vidí dobře.'},
  {k:'ucho',jmeno:'Ucho',p:'Slyší i vysoké tóny, které ty neslyšíš. Uši ukazují, jakou má pes náladu.'},
  {k:'zuby',jmeno:'Zuby',p:'Dospělý pes jich má 42. Největší jsou špičáky.'},
  {k:'krk',jmeno:'Krk',p:'Sem patří obojek – musí mezi něj a krk projít dva prsty.'},
  {k:'kohoutek',jmeno:'Kohoutek',p:'Nejvyšší místo na zádech. Tady se měří, jak je pes vysoký.'},
  {k:'hrbet',jmeno:'Hřbet',p:'Ohebná páteř – při trysku se natahuje a skrčuje jako pružina.'},
  {k:'ocas',jmeno:'Ocas',p:'Pomáhá udržet rovnováhu v zatáčkách a mluví – vrtěním i tím, jak vysoko ho pes nese.'},
  {k:'hrud',jmeno:'Hrudník',p:'Uvnitř je srdce a plíce. Rychlí psi mají hluboký hrudník.'},
  {k:'bricho',jmeno:'Břicho',p:'Nejzranitelnější místo. Když ho pes ukáže, věří ti.'},
  {k:'stehno',jmeno:'Stehno',p:'Silné svaly odrážejí psa dopředu a nahoru.'},
  {k:'hlezno',jmeno:'Hlezno',p:'Je to vlastně pata! Pes chodí po prstech.'},
  {k:'tlapka',jmeno:'Tlapka',p:'Polštářky tlumí kroky. Jen tady se pes potí.'},
  {k:'drapky',jmeno:'Drápky',p:'Pes je nemůže zatáhnout jako kočka. Při chůzi se obrušují.'}
];

/* ---------- krmení (hra) ---------- */
const KRMENI=[
  {ik:'🥩',jmeno:'kousek masa',ok:true,p:'Mňam! Maso je hlavní psí jídlo.'},
  {ik:'🥣',jmeno:'granule pro psy',ok:true,p:'Je v nich všechno, co pes potřebuje.'},
  {ik:'🥕',jmeno:'mrkev',ok:true,p:'Zdravý křupavý pamlsek.'},
  {ik:'🍎',jmeno:'kousek jablka',ok:true,p:'Bez jadřinců je to dobrá odměna.'},
  {ik:'💧',jmeno:'čistá voda',ok:true,p:'Voda musí být pořád k dispozici.'},
  {ik:'🦴',jmeno:'žvýkací kost pro psy',ok:true,p:'Zabaví psa a čistí mu zuby.'},
  {ik:'🍚',jmeno:'vařená rýže',ok:true,p:'Trocha rýže psovi neublíží – hodí se i při bolavém bříšku.'},
  {ik:'🐟',jmeno:'vařená ryba bez kostí',ok:true,p:'Ryba je zdravá – ale bez kostí!'},
  {ik:'🍫',jmeno:'čokoláda',ok:false,p:'Čokoláda je pro psy jedovatá!'},
  {ik:'🍇',jmeno:'hrozny',ok:false,p:'Hrozny a rozinky můžou psovi poškodit ledviny.'},
  {ik:'🧅',jmeno:'cibule',ok:false,p:'Cibule a česnek škodí psí krvi.'},
  {ik:'🍬',jmeno:'žvýkačka bez cukru',ok:false,p:'Sladidlo xylitol je pro psy velmi nebezpečné.'},
  {ik:'🍗',jmeno:'vařené kuřecí kosti',ok:false,p:'Tříští se na ostré střepy.'},
  {ik:'☕',jmeno:'káva',ok:false,p:'Kofein psům škodí.'},
  {ik:'🌰',jmeno:'ořechy makadamie',ok:false,p:'Makadamové ořechy jsou pro psy jedovaté.'},
  {ik:'🍭',jmeno:'lízátko',ok:false,p:'Sladkosti psům nepatří.'}
];

/* ---------- bezpečně se psem (hra „Co uděláš?“) ---------- */
const SITUACE=[
  {q:'Na procházce k tobě běží cizí pes bez vodítka. Co uděláš?',a:['zůstanu stát jako strom a dívám se do země','začnu utíkat','začnu na něj křičet a mávat'],proc:'Utíkání v psovi probudí chuť honit. Buď strom!'},
  {q:'Před obchodem je přivázaný pes. Chceš ho pohladit.',a:['nepohladím ho – majitel tu není a nemůžu se zeptat','rychle ho pohladím po hlavě','obejmu ho kolem krku'],proc:'Cizího psa hladíme jen se svolením majitele.'},
  {q:'Kamarádčin pes spí v pelíšku.',a:['nechám ho spát','vzbudím ho, ať si hraje','lehnu si k němu'],proc:'Spícího psa nebudíme – mohl by se leknout.'},
  {q:'Pes právě jí ze své misky.',a:['nechám ho v klidu jíst','vezmu mu misku','dám mu ruku do misky'],proc:'I hodný pes může své jídlo bránit.'},
  {q:'Majitel ti dovolil psa pohladit. Jak to uděláš?',a:['nechám ho očichat ruku a pohladím ho po boku','sáhnu mu rovnou na hlavu shora','pevně ho obejmu'],proc:'Ruku dlaní dolů, hladit po boku nebo hrudi.'},
  {q:'Pes vrčí a cení zuby.',a:['pomalu couvnu a odejdu','podívám se mu zpříma do očí','vezmu mu hračku'],proc:'Vrčení je varování. Dej psovi prostor.'},
  {q:'Pes ti skočil na nohy a chce si hrát, ale ty se bojíš.',a:['zkřížím ruce, otočím se bokem a zavolám dospělého','začnu ječet a utíkat','zatáhnu ho za ocas'],proc:'Klid a otočení bokem psa uklidní. Pomoc dospělého je vždycky správně.'},
  {q:'Pes má stažený ocas mezi nohama a třese se.',a:['nechám ho být – bojí se','běžím ho obejmout','začnu na něj pískat'],proc:'Vystrašený pes potřebuje klid a prostor.'},
  {q:'Pes se ti ztratil na procházce. Co uděláš?',a:['řeknu to hned dospělému','půjdu ho hledat sama do lesa','nic, on se vrátí'],proc:'Dospělí vědí, kde hledat – a ztraceného psa pomůže najít čip.'},
  {q:'Na dvoře za plotem štěká velký pes.',a:['projdu klidně kolem a nedráždím ho','strčím ruku přes plot','zaštěkám na něj'],proc:'Pes hlídá svůj dvůr. Nedráždi ho.'}
];
