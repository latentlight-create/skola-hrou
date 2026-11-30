/* Obsah encyklopedie „Tea + Zorka = koně“.
   Bloky kapitol:
     {t:'text', h, p}            odstavec (p může být pole odstavců), **tučně**
     {t:'foto', f, p}            fotka z FOTO + popisek
     {t:'fotky', a:[[f,p],[f,p]]} dvě fotky vedle sebe
     {t:'vis', p}                rámeček „Víš, že…?“
     {t:'cisla', a:[[číslo, popis]]}
     {t:'karty', a:[[ikona, nadpis, text]]}
     {t:'slovnik', a:[[slovo, význam]]}
     {t:'kun', o:{…}, p}         nakreslený kůň (kun.js)
     {t:'widget', w:'…'}         interaktivní část (app.js)
   Kvíz: {q, a:[správně, špatně, špatně], proc, foto?, kun?}  – odpovědi se zamíchají. */

const KAPITOLY=[
/* ------------------------------------------------------------------ */
{id:'kun',nazev:'Seznam se: kůň',ikona:'🐴',barva:'#e07a3f',kun:{barva:'hnedak',odznak:'hvezda'},
 uvod:'Kůň je velké, silné a chytré zvíře. Lidé s ním žijí už tisíce let – a pořád nás umí okouzlit.',
 bloky:[
  {t:'foto',f:'arab',p:'Arabský kůň – jedno z nejstarších koňských plemen.'},
  {t:'text',h:'Kdo je kůň?',p:['Kůň je **savec** – hříbě pije mléko od maminky. Je to **býložravec**: jí trávu, seno a obilí, maso nikdy.',
     'Na nohou nemá prsty, ale **kopyta**. Patří do rodiny koňovitých, kam patří i **zebry a osli**. A jeho vzdálení bratranci? Nosorožec a tapír!']},
  {t:'slovnik',h:'Koňská rodina',a:[['hřebec','koňský tatínek'],['klisna','koňská maminka'],['hříbě','koňské miminko'],['valach','hřebec, kterému veterinář udělal malou operaci, aby byl klidnější'],['stádo','koňská parta, která žije spolu'],['pony','malý dospělý kůň – měří méně než 148 cm']]},
  {t:'cisla',h:'Kůň v číslech',a:[['1–1,8 m','tak vysoký bývá kůň – měří se v kohoutku'],['500 kg','váží běžný jezdecký kůň – jako 20 dětí jako ty'],['25–30 let','tak dlouho se kůň dožívá'],['4 kg','váží koňské srdce'],['205','kostí má kůň – ty jich máš 206'],['36–44','zubů má dospělý kůň']]},
  {t:'vis',p:'Nejstarší kůň na světě se jmenoval **Old Billy**. Žil v Anglii, tahal čluny po kanálu a dožil se **62 let**!',f:'oldBilly'},
  {t:'text',h:'Proč jsou koně tak zvláštní?',p:['Kůň je v přírodě **kořist** – lovili ho vlci a velké kočky. Proto je ostražitý, lekavý a umí utéct rychle jako vítr. Když se ale cítí v bezpečí, je to klidný a hodný kamarád.',
     'Koně jsou chytří. Pamatují si cestu domů, poznají své lidi a naučí se spoustu věcí – od skákání přes překážky až po tanec.']},
  {t:'vis',p:'Kůň **nemůže zvracet** a dýchá **jenom nosem**. Pusou dýchat neumí.'}
 ],
 kviz:[
  {q:'Jak se říká koňské mamince?',a:['klisna','hřebec','valach'],proc:'Klisna je maminka, hřebec tatínek a hříbě miminko.'},
  {q:'Jak se říká koňskému miminku?',a:['hříbě','kůzle','tele'],proc:'Kůzle je miminko kozy a tele krávy. Koňské je hříbě.'},
  {q:'Co kůň jí?',a:['trávu, seno a obilí','maso a ryby','hmyz'],proc:'Kůň je býložravec – maso nejí nikdy.'},
  {q:'Čím kůň dýchá?',a:['jenom nosem','jenom pusou','nosem i pusou'],proc:'Kůň dýchá jen nosem, proto má tak velké nozdry.'},
  {q:'Kdo je koňův příbuzný?',a:['zebra','kráva','pes'],proc:'Zebry a osli patří do stejné rodiny jako kůň – do koňovitých.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'puvod',nazev:'Odkud se vzali koně',ikona:'🦴',barva:'#a8763e',kun:{barva:'prevalsky',typ:'prevalsky'},
 uvod:'Koňský příběh začal před 55 miliony let. Tehdy byl prakoník velký jako liška a schovával se v pralese.',
 bloky:[
  {t:'widget',w:'evoluce'},
  {t:'text',h:'Z prstů kopyto',p:['Prakoník měl na předních nohou **čtyři prsty** a na zadních tři. Žil v lese a okusoval listí.',
     'Pak se lesy změnily v travnaté pláně. Kdo chtěl přežít, musel umět rychle utíkat. Koně rostli, nohy se jim prodlužovaly a prsty mizely – až zůstal **jediný prostřední prst s velkým nehtem: kopyto**.']},
  {t:'foto',f:'eohippus',p:'Kostra prakoně (Eohippus). Všimni si, jak byl malý a měl prsty.'},
  {t:'text',h:'Koně se narodili v Americe',p:['První koně žili v **Severní Americe**. Tehdy byla Amerika s Asií spojená souší, a tak koně přešli do Asie a Evropy.',
     'V Americe pak koně asi před 11 000 lety **vymřeli**. Vrátili se tam až před 500 lety na lodích Španělů. Některým koním se podařilo utéct – a z nich jsou dnešní **mustangové**.']},
  {t:'foto',f:'lascaux',p:'Koně a jiná zvířata namalovaná pravěkými lidmi v jeskyni Lascaux ve Francii. Je jim asi 17 000 let!'},
  {t:'text',h:'Jak si lidé koně ochočili',p:['Asi před **4 000 lety** si lidé ve stepích (dnes je tam Rusko) koně ochočili. Nejdřív kvůli mléku, pak zjistili, že kůň utáhne vůz a unese jezdce.',
     'A svět se změnil: lidé mohli rychle cestovat, obchodovat a posílat zprávy daleko.']},
  {t:'foto',f:'prevalskyStado',p:'Koně Převalského zase volně běhají po mongolských stepích.'},
  {t:'text',h:'Kůň Převalského – zachránění divoši',p:['Kůň Převalského je **divoký kůň z Mongolska**. Má vzpřímenou hřívu jako kartáč, světlý čumák a tmavé nohy. Nedá se osedlat.',
     'V přírodě úplně zmizel – naposledy ho tam lidé viděli v roce 1969. Zachránily ho **zoologické zahrady**. A hlavně **pražská zoo**, která vede jejich rodokmen (plemennou knihu) a od roku 2011 je **vozí letadlem zpátky do Mongolska**.']},
  {t:'vis',p:'Kůň Převalského má **66 chromozomů**, náš domácí kůň jen 64. Jsou to opravdu jiní koně!'},
  {t:'foto',f:'mustang',p:'Mustang v Nevadě (USA). Mustangové jsou potomci koní, kteří kdysi utekli Španělům.'}
 ],
 kviz:[
  {q:'Jak velký byl prakoník?',a:['jako liška','jako slon','jako myš'],proc:'Prakoník byl malý jako liška a žil v lese.'},
  {q:'Kolik prstů měl prakoník na předních nohou?',a:['čtyři','jeden','deset'],proc:'Vpředu měl čtyři prsty, vzadu tři. Dnešní kůň má jen jeden – kopyto.'},
  {q:'Kde se koně kdysi vyvinuli?',a:['v Severní Americe','v Austrálii','na Islandu'],proc:'První koně žili v Severní Americe a odtud přešli do Asie a Evropy.'},
  {q:'Kdo pomáhá vracet koně Převalského do Mongolska?',a:['pražská zoo','hasiči','pošta'],proc:'Pražská zoo vede jejich rodokmen a vozí je letadlem do Mongolska.'},
  {q:'Odkud pocházejí mustangové?',a:['z koní, kteří utekli Španělům','z jednorožců','z Mongolska'],proc:'Mustangové jsou zdivočelí koně – potomci koní, které do Ameriky přivezli Španělé.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'telo',nazev:'Tělo a smysly',ikona:'👁️',barva:'#3f8fd2',kun:{barva:'ryzak',odznak:'lysina',ponozky:[1,0,1,0]},
 uvod:'Koňské tělo je stavěné na běh. A smysly má nastavené tak, aby si včas všiml nebezpečí.',
 bloky:[
  {t:'widget',w:'anatomie'},
  {t:'text',h:'Jak kůň vidí',p:['Kůň má oči **po stranách hlavy**, a tak vidí skoro kolem dokola. Hodí se to – i když se pase s hlavou u země, všimne si vlka, který se plíží zezadu.',
     'Má ale dvě **slepá místa**: přímo před nosem a přímo za zadkem. Proto ke koni nikdy nechoď zezadu – mohl by se leknout.']},
  {t:'widget',w:'pohled'},
  {t:'foto',f:'oko',p:'Koňské oko je obrovské – kůň má největší oči ze všech savců, kteří žijí na souši.'},
  {t:'text',h:'Barvy, zvuky a vůně',p:['Barvy vidí kůň jinak než my. **Modrou a žlutou** pozná dobře, **červená** mu splývá se zelenou a šedou.',
     'Slyší i tišší a vyšší zvuky než ty. A každé ucho umí otočit zvlášť – jedním poslouchá před sebou, druhým za sebou.',
     'Čichem pozná kamaráda, svého člověka i to, jestli je voda čistá.']},
  {t:'cisla',a:[['350°','skoro tolik kolem sebe kůň vidí'],['1 cm','tolik naroste kopyto za měsíc'],['10','svalů hýbe každým uchem']]},
  {t:'vis',p:'**Koleno** na přední noze koně je vlastně jako tvoje **zápěstí**. A **hlezno** vzadu je jako tvoje **pata**. Kůň totiž chodí po špičkách – po jediném prstu!'},
  {t:'vis',p:'Koňské **zuby rostou celý život**. Podle nich se dá odhadnout, kolik je koni let.'}
 ],
 kviz:[
  {q:'Kde se měří, jak je kůň vysoký?',a:['v kohoutku','na špičkách uší','na ocase'],proc:'Kohoutek je nejvyšší místo na hřbetě, hned za hřívou.'},
  {q:'Kde kůň nevidí?',a:['přímo za sebou','po stranách','na louce vedle sebe'],proc:'Slepá místa má přímo před nosem a přímo za sebou. Proto se k němu nechodí zezadu.'},
  {q:'Co je kopyto?',a:['obří nehet na jediném prstu','bota z gumy','kost z kolena'],proc:'Kopyto je rohovina – jako tvůj nehet, jen mnohem větší a tvrdší.'},
  {q:'Co prozradí kaštánek na noze?',a:['který kůň to je – každý ho má jiný','kolik mu je let','co měl k snídani'],proc:'Kaštánky jsou jako otisky prstů. Každý kůň je má jiné.'},
  {q:'Kterou barvu kůň pozná nejhůř?',a:['červenou','modrou','žlutou'],proc:'Červená koním splývá se zelenou a šedou.'},
  {q:'Čemu se podobá koleno na přední noze koně?',a:['tvému zápěstí','tvému kolenu','tvému lokti'],proc:'Koňské „koleno“ je ve skutečnosti zápěstí.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'chody',nazev:'Jak kůň chodí a běhá',ikona:'🐎',barva:'#d1495b',kun:{barva:'vranik',ponozky:[0,0,1,1]},
 uvod:'Kůň umí jít krokem, klusat, cválat i letět jako vítr. Každý chod má svůj rytmus – zkus ho poslouchat!',
 bloky:[
  {t:'widget',w:'chody',chody:['krok','klus','cval','trysk']},
  {t:'karty',a:[['🚶','Krok','Nejpomalejší chod. Kopyta dopadají jedno po druhém: ťap – ťap – ťap – ťap. **Čtyři doby**, asi 6 km/h.'],
                ['🥁','Klus','Nohy jdou **do křížku** – levá přední s pravou zadní. **Dvě doby**: klap – klap. Jezdec poskakuje, a tak „vysedá“.'],
                ['🎠','Cval','Houpavý chod na **tři doby**: ta – da – dam. Pak má kůň na chvilku všechny nohy ve vzduchu!'],
                ['🚀','Trysk','Nejrychlejší chod. Dostihový kůň uběhne **60 až 70 km/h** – rychleji, než smí auto jet ve městě.']]},
  {t:'text',h:'Létá kůň?',p:['Před 150 lety se lidé hádali: má cválající kůň někdy **všechny nohy ve vzduchu**? Lidské oko to nepozná – je to moc rychlé.',
     'V roce 1878 to vyřešil fotograf **Eadweard Muybridge**. Postavil vedle dráhy řadu fotoaparátů a kůň je při běhu sám spouštěl nataženými provázky. A výsledek? Ano, kůň na chviličku letí! Nohy má ale **schované pod břichem**, ne roztažené jako na starých obrazech.']},
  {t:'foto',f:'muybridge',p:'Muybridgeovy fotky poskládané za sebou – první „film“ o koni. Najdeš chvilku, kdy letí?',mala:true},
  {t:'vis',p:'Nejvyšší skok na světě: kůň **Huaso** přeskočil v roce 1949 v Chile laťku ve výšce **2,47 metru**!'},
  {t:'vis',p:'Na krátké trati (400 metrů) je nejrychlejší **quarter horse** – americký kovbojský kůň. Dostihového koně na startu předběhne.'},
  {t:'text',h:'Umíš i ty chodit jako kůň?',p:['Zkus si to s kamarádkou: jedna je přední nohy, druhá zadní. V kroku dupejte postupně „levá zadní – levá přední – pravá zadní – pravá přední“. A v klusu do křížku!',
     'A víš, že některé koně umí ještě další chody? **Islandský kůň** jich má pět – mrkni do kapitoly o islanďanech.']}
 ],
 kviz:[
  {q:'Kolik dob má krok?',a:['čtyři','dvě','jednu'],proc:'V kroku dopadá každé kopyto zvlášť: 1–2–3–4.'},
  {q:'Ve kterém chodu jdou nohy do křížku?',a:['v klusu','v kroku','ve trysku'],proc:'V klusu jde levá přední s pravou zadní a naopak.'},
  {q:'Který chod je nejrychlejší?',a:['trysk','krok','klus'],proc:'Trysk je koňský sprint – až 70 km/h.'},
  {q:'Má cválající kůň někdy všechny nohy ve vzduchu?',a:['ano, na chviličku','nikdy','jen v noci'],proc:'Muybridgeovy fotky ukázaly, že kůň na chvilku letí.'},
  {q:'Kdo to poprvé vyfotil?',a:['Eadweard Muybridge','malíř Josef Lada','král Karel IV.'],proc:'Fotograf Eadweard Muybridge v roce 1878.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'jidlo',nazev:'Co kůň jí a pije',ikona:'🥕',barva:'#4c9f50',kun:{barva:'palomino',hlava:'pase'},
 uvod:'Kůň je býložravec a skoro pořád něco chroupe. Má malý žaludek, a tak jí málo, ale často.',
 bloky:[
  {t:'kun',o:{barva:'palomino',hlava:'pase',usi:'stranou'},p:'Na pastvině se kůň pase až 16 hodin denně.'},
  {t:'text',h:'Celý den u jídla',p:['Kůň ukusuje trávu **předními zuby** a velkými **stoličkami** ji pořádně rozžvýká. Na pastvině se pase až **16 hodin denně** – skoro pořád!',
     'Jeho žaludek je přitom malý, jen asi jako velký kbelík. Ale střeva má dlouhá **až 30 metrů**. V nich se tráva pomalu tráví.']},
  {t:'cisla',a:[['16 h','denně se kůň pase'],['8–10 kg','sena sní za den'],['25–50 l','vody vypije za den – jako 3 až 5 kbelíků'],['30 m','měří koňská střeva']]},
  {t:'karty',h:'Co koni chutná',a:[['🌱','Tráva','Nejlepší jídlo na světě. Hlavně čerstvá na jaře.'],['🌾','Seno','Usušená tráva. V zimě a ve stáji je základem jídelníčku.'],['🥣','Oves','Obilí pro sílu – hlavně pro koně, kteří hodně pracují.'],['🥕','Mrkev a jablka','Pamlsky! Ale jen pár kousků, ne celý pytel.'],['🧂','Liz se solí','Kůň ho olizuje, aby měl dost soli a minerálů.'],['💧','Voda','Čistá a pořád. Kůň vypije i 50 litrů denně.']]},
  {t:'karty',h:'Co koni nedávej',zle:true,a:[['🍫','Čokoláda','Je pro koně jedovatá.'],['🌲','Tis','Keř s červenými bobulemi. Pro koně smrtelně jedovatý!'],['✂️','Tráva ze sekačky','Rychle kvasí a koně z ní bolí břicho.'],['🍞','Hodně pečiva','Kvasí v břiše. Suchý rohlík jen výjimečně a kousek.'],['🌰','Žaludy','Ve velkém množství jsou pro koně jedovaté.'],['🌭','Maso','Kůň je býložravec. Maso mu nesmí do pusy.']]},
  {t:'vis',p:'Pamlsek dávej koni na **otevřené dlani** s prsty u sebe. Kůň totiž nevidí, co má přímo pod nosem – a tvoje prsty by si mohl splést s mrkví!'},
  {t:'vis',p:'Protože kůň **neumí zvracet**, musí lidé dávat velký pozor, co mu dávají jíst.'},
  {t:'widget',w:'hraOdkaz',hra:'nakrm'}
 ],
 kviz:[
  {q:'Kolik hodin denně se kůň pase na pastvině?',a:['až 16 hodin','jednu hodinu','vůbec, jí jen v noci'],proc:'Kůň má malý žaludek, a tak jí málo, ale skoro pořád.'},
  {q:'Jak správně dát koni pamlsek?',a:['na otevřené dlani','v sevřené pěsti','mezi prsty'],proc:'Na otevřené dlani s prsty u sebe – aby prsty nebyly jako mrkvičky.'},
  {q:'Která rostlina je pro koně smrtelně jedovatá?',a:['tis','pampeliška','jetel'],proc:'Tis je velmi jedovatý. Pampelišky a jetel koně rádi spapají.'},
  {q:'Proč koním škodí tráva ze sekačky?',a:['rychle jim kvasí v břiše','je moc zelená','je moc studená'],proc:'Posekaná tráva se zahřeje a kvasí – a koně z ní bolí břicho.'},
  {q:'Kolik vody kůň vypije za den?',a:['25 až 50 litrů','jednu skleničku','tisíc litrů'],proc:'Tolik jako tři až pět kbelíků.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'spanek',nazev:'Jak kůň spí',ikona:'🌙',barva:'#5b5fc7',kun:{barva:'grosak',oko:'zavrene',usi:'ospale',noha:'odpociva'},
 uvod:'Kůň umí spát vestoje! Ale aby se mu zdály sny, musí si lehnout.',
 bloky:[
  {t:'widget',w:'spanek'},
  {t:'text',h:'Spánek vestoje',p:['Kůň má v nohách zvláštní **zámek**. Zamkne si kloub na zadní noze a může dřímat vestoje, aniž by spadl.',
     'Jednu zadní nohu si přitom často povolí a opře jen o špičku kopyta. Hlavu má svěšenou, oči přivřené a spodní pysk mu povisne.']},
  {t:'text',h:'Sny jen vleže',p:['Na **hluboký spánek se sny** si kůň musí lehnout. Natáhne se na bok, a když se mu něco zdá, cuká nohama nebo tiše frká.',
     'Vleže ale kůň nespí dlouho. Je velký a těžký a ležet dlouho mu nedělá dobře.']},
  {t:'fotky',a:[['spiLezi','Kůň odpočívá vleže, nohy má složené pod sebou.'],['spiBok','Hluboký spánek – kůň leží natažený na boku.']]},
  {t:'cisla',a:[['3 h','spí kůň za celý den – ty potřebuješ asi 10 hodin'],['1 h','z toho prospí vleže, většinou po kouscích']]},
  {t:'text',h:'Někdo musí hlídat',p:['Ve stádě **nikdy nespí všichni najednou**. Jeden kůň vždycky stojí a hlídá, jestli se neblíží nebezpečí. Pak se vystřídají.']},
  {t:'vis',p:'Když se kůň necítí v bezpečí nebo nemá kamarády, **nelehne si** – a pak je nevyspalý a mrzutý. Proto by kůň nikdy neměl žít sám.'}
 ],
 kviz:[
  {q:'Umí kůň spát vestoje?',a:['ano','ne','jen ve vodě'],proc:'Má v nohách „zámek“, díky kterému nespadne.'},
  {q:'Kdy se koni zdají sny?',a:['když leží','když běží','když jí'],proc:'Hluboký spánek se sny přichází jen vleže.'},
  {q:'Co dělá jeden kůň, když ostatní ve stádě spí?',a:['hlídá','vaří večeři','zpívá ukolébavku'],proc:'Vždycky jeden hlídá – a pak se vystřídají.'},
  {q:'Kolik hodin kůň za den naspí?',a:['asi 3 hodiny','12 hodin','vůbec nespí'],proc:'Kůň spí jen asi tři hodiny, a to po kouscích.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'stado',nazev:'Život ve stádě',ikona:'💞',barva:'#d85c9c',kun:{barva:'ryzakSvetly',typ:'hribe'},
 uvod:'Kůň nerad bývá sám. V přírodě žije ve stádě – v koňské rodině, kde má každý své místo.',
 bloky:[
  {t:'text',h:'Kdo vede stádo?',p:['Stádo často vede zkušená klisna – **vůdčí klisna**. Ví, kde roste dobrá tráva a kde je voda. Když se rozeběhne, ostatní ji následují.',
     '**Hřebec** stádo hlídá a brání ho. Často běží vzadu a pohání ty, kdo se loudají.']},
  {t:'foto',f:'drbani',p:'Kamarádi se navzájem drbou zuby na krku a na hřbetě.'},
  {t:'text',h:'Nejlepší kamarádi',p:['Koně mají své **nejlepší kamarády**. Stojí spolu, pasou se spolu a navzájem se **drbou zuby** na krku a na hřbetě – tam, kam by sami nedosáhli.',
     'V létě stojí kamarádi vedle sebe „hlava – ocas“ a ocasem si navzájem odhánějí mouchy z obličeje. Chytré, ne?']},
  {t:'widget',w:'rec'},
  {t:'karty',h:'Jak koně mluví',a:[['📣','Ržání','Hlasité volání: „Kde jste? Tady jsem!“'],['😮‍💨','Frkání','Krátké fouknutí nosem. Když je kůň zvědavý nebo se něčeho lekne.'],['🥰','Tiché brumlání','Když vidí kamaráda, svého člověka – nebo kbelík s ovsem.'],['😤','Kvičení','Když se potkají dva cizí koně a ještě si nevěří.']]},
  {t:'text',h:'Hříbě',p:['Klisna nosí hříbě v bříšku **11 měsíců**. Hříbě se narodí a **do hodiny se postaví** na vratké nohy. Za pár hodin už běhá za maminkou.',
     'Nohy má skoro tak dlouhé jako dospělý kůň – proto vypadá, jako by chodilo na chůdách. A kopýtka má po narození **měkká jako polštářky**, aby maminku v bříšku nezranilo.']},
  {t:'fotky',a:[['hribeNove','Pár hodin staré hříbě s maminkou.'],['hribeHafl','Hříbě haflinga se drží u mámy.']]},
  {t:'vis',p:'Koně si pamatují lidi i po letech a poznají, jestli se na ně **usmíváš, nebo mračíš**.'},
  {t:'vis',p:'Koňský obličej umí **17 různých pohybů** – víc než obličej šimpanze!'}
 ],
 kviz:[
  {q:'Kdo často vede stádo?',a:['zkušená klisna','nejmenší hříbě','pes'],proc:'Vůdčí klisna ví, kde je tráva a voda.'},
  {q:'Jak dlouho nosí klisna hříbě v bříšku?',a:['11 měsíců','jeden týden','pět let'],proc:'Skoro celý rok – 11 měsíců.'},
  {q:'Co znamenají uši přitisknuté dozadu?',a:['kůň se zlobí','kůň má radost','kůň spí'],proc:'Uši naplocho dozadu jsou varování: „Nech mě být!“',kun:{barva:'hnedak',usi:'vzad',ocas:'mava'}},
  {q:'Kdy se hříbě poprvé postaví?',a:['asi do hodiny po narození','za rok','až v pěti letech'],proc:'Hříbě musí umět rychle běhat za maminkou.'},
  {q:'Proč se koně navzájem drbou zuby?',a:['jsou kamarádi a drbou se tam, kam nedosáhnou','chtějí se kousnout','mají hlad'],proc:'Je to koňské kamarádství.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'barvy',nazev:'Barvy a odznaky',ikona:'🎨',barva:'#e0a91f',kun:{barva:'hnedak',vzor:'strakac',ponozky:[2,0,2,0]},
 uvod:'Koně jsou černí, hnědí, zlatí, bílí, puntíkatí i strakatí. Koňáci mají pro každou barvu své jméno.',
 bloky:[
  {t:'widget',w:'barvy'},
  {t:'vis',p:'**Bělouši se rodí tmaví!** Hříbě bělouše je hnědé nebo černé a bělá postupně, jak stárne. Úplně bílý bývá až dospělý kůň.'},
  {t:'text',h:'Odznaky – bílé značky',p:['Mnoho koní má na hlavě nebo na nohou **bílé odznaky**. Podle nich koně poznáš, i když mají stejnou barvu.',
     'Na hlavě to bývá **hvězda** (bílý flíček na čele) nebo **lysina** (bílý pruh přes celý obličej). Na nohou **korunka** těsně nad kopytem, **ponožka** a **punčocha**, která sahá až ke kolenu.']},
  {t:'widget',w:'odznaky'},
  {t:'vis',p:'Pod srstí má kůň kůži. Bělouš má kůži **černou**, krémový kůň **růžovou** – a proto mívá růžový čumák a modré oči.'},
  {t:'widget',w:'hraOdkaz',hra:'malir'}
 ],
 kviz:[
  {q:'Jakou barvu má tento kůň?',kun:{barva:'hnedak'},a:['hnědák','vraník','bělouš'],proc:'Hnědé tělo a černá hříva, ocas a nohy – to je hnědák.'},
  {q:'Jakou barvu má tento kůň?',kun:{barva:'ryzak',odznak:'lysina'},a:['ryzák','plavák','grošák'],proc:'Rezavý jako liška, se stejně rezavou hřívou – ryzák.'},
  {q:'Jaké se rodí hříbě bělouše?',a:['tmavé','bílé','puntíkaté'],proc:'Bělouši bělají postupně, až s věkem.'},
  {q:'Co je lysina?',a:['bílý pruh přes obličej','pleš na hlavě','druh sedla'],proc:'Lysina je bílý pruh od čela až k nosu.'},
  {q:'Jak se říká takovému koni?',kun:{barva:'hnedak',vzor:'strakac',ponozky:[2,2,2,2]},a:['strakáč','tygr','myšák'],proc:'Velké bílé fleky – strakáč.'},
  {q:'Jakou barvu má tento kůň?',kun:{barva:'vranik'},a:['vraník','hnědák','palomino'],proc:'Celý černý – vraník.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'plemena',nazev:'Plemena koní',ikona:'🏆',barva:'#7a5bd1',kun:{barva:'belous',typ:'tahoun'},
 uvod:'Plemen koní je na světě přes 300. Jedni jsou maličcí, jiní obři, jedni rychlí, jiní silní. Každé plemeno v něčem vyniká.',
 bloky:[
  {t:'widget',w:'velikost'},
  {t:'widget',w:'plemena'},
  {t:'vis',p:'**Pony není hříbě!** Pony je dospělý malý kůň, který měří méně než 148 cm.'},
  {t:'vis',p:'Nejvyšší kůň v historii byl shire **Sampson** z Anglie. Měřil v kohoutku **2,19 metru** – víc než dospělý muž!'},
  {t:'vis',p:'Česko má svá plemena: **starokladrubského koně**, **koně Kinský**, **českého teplokrevníka** i **slezského norika**. A chová se tu i spousta huculů.'}
 ],
 kviz:[
  {q:'Které plemeno je největší?',foto:'shire',a:['shire','falabella','shetlandský pony'],proc:'Shire je obr mezi koňmi.'},
  {q:'Které plemeno se chová v Kladrubech nad Labem?',a:['starokladrubský kůň','mustang','fríský kůň'],proc:'Kladruby jsou nejstarší český hřebčín – a jsou na seznamu UNESCO.'},
  {q:'Kterému koni se srst leskne jako zlato?',foto:'achal',a:['achaltekinskému','frískému','huculovi'],proc:'Achaltekinci mají kovově lesklou srst.'},
  {q:'Co je pony?',a:['malý dospělý kůň','koňské miminko','kůň s puntíky'],proc:'Pony měří méně než 148 cm, ale je dospělý.'},
  {q:'Kde tančí lipicáni?',foto:'lipican',a:['ve Španělské jezdecké škole ve Vídni','v pražském metru','na Měsíci'],proc:'Lipicáni jsou slavní tanečníci z Vídně.'},
  {q:'Který kůň je černý krasavec s dlouhou vlnitou hřívou?',foto:'fris',a:['fríský kůň','haflinger','falabella'],proc:'Fríský kůň z Nizozemska.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'island',nazev:'Islandský kůň',ikona:'❄️',barva:'#2aa3b8',kun:{barva:'palomino',typ:'island',snih:true},specialni:true,
 uvod:'Malý, chlupatý, odvážný – a s chodem, který neumí skoro žádný jiný kůň. Seznam se s islandským koněm!',
 bloky:[
  {t:'foto',f:'islandZima',p:'Islandští koně v zimě. Hustá srst, hříva jako peřina – a sníh jim nevadí.'},
  {t:'text',h:'Kůň Vikingů',p:['Na Island ho přivezli **Vikingové** na lodích před více než 1 100 lety. Na lodi bylo málo místa, a tak brali jen ty nejlepší koně.',
     'Islandský kůň je malý – měří asi **130 až 145 cm** – ale Islanďané mu nikdy neřeknou pony. Je silný, unese i dospělého a je to **opravdový kůň**!']},
  {t:'text',h:'Žádní cizí koně',p:['Už od roku **982** je zakázáno přivézt na Island jiného koně. A když islandský kůň z ostrova odjede, **už se nikdy nesmí vrátit**!',
     'Díky tomu jsou islandští koně čistokrevní už přes tisíc let a na ostrově nejsou koňské nemoci, které jinde trápí koně.']},
  {t:'text',h:'Pět chodů',p:['Většina koní umí tři chody: krok, klus a cval. Islandský kůň jich umí **pět**! Navíc **tölt** a **mimochod** (islandsky skeið).',
     'Vyzkoušej si to: postav koni na sedlo sklenici vody a zkus ho rozběhnout klusem… a pak töltem.']},
  {t:'widget',w:'tolt'},
  {t:'foto',f:'island',p:'Tak vypadá tölt: kůň vysoko zvedá přední nohy, hlavu nese hrdě – a jezdec sedí klidně jako v křesle.'},
  {t:'karty',a:[['🛋️','Tölt','Měkký jako houpací křeslo. Nohy dopadají jedna po druhé jako v kroku, ale kůň běží rychle – až 30 km/h. Říká se, že v töltu udržíš plnou sklenici a nevylít ani kapku.'],
                ['🏹','Mimochod (skeið)','„Létající mimochod“: obě nohy na stejné straně najednou. Kůň letí jako šíp až 45–50 km/h. Umí to jen někteří koně.']]},
  {t:'text',h:'Zimní kabát',p:['V zimě islandskému koni naroste **hustá dvojitá srst**. Zahřeje tak dobře, že mu **sníh na hřbetě ani neroztaje** – teplo totiž neuteče ven.',
     'Proto můžou islandští koně být venku celou zimu, i když fouká a sněží.']},
  {t:'widget',w:'snih'},
  {t:'vis',p:'Islanďané mají pro barvy svých koní **přes sto jmen**. Islandský kůň totiž může mít skoro jakoukoli barvu.'},
  {t:'text',h:'Osminohý Sleipnir',p:['Ve vikingských pověstech má bůh Odin **osminohého koně Sleipnira**. Byl nejrychlejší na světě a uměl běhat i po nebi.',
     'Na Islandu je kaňon **Ásbyrgi** ve tvaru podkovy. Podle pověsti je to **otisk Sleipnirova kopyta**!']},
  {t:'fotky',a:[['sleipnir','Sleipnir na vikingském kameni z ostrova Gotland. Spočítáš mu nohy?'],['asbyrgi','Kaňon Ásbyrgi – obří „otisk kopyta“.']]},
  {t:'text',h:'Koně a ovce',p:['Na podzim jezdí islandští farmáři na koních do hor a shánějí ovce, které se tam celé léto volně pásly. Koně to milují – jsou šikovní, jistí na kamenech a nebojí se vody ani větru.']},
  {t:'vis',p:'Islandský kůň dospívá pomalu – jezdit se na něm začíná až ve **4–5 letech** – a dožívá se často **přes 30 let**.'},
  {t:'foto',f:'islandTolt',p:'Vyjížďka na islandských koních ve sněhu.'}
 ],
 kviz:[
  {q:'Kolik chodů umí islandský kůň?',a:['pět','tři','deset'],proc:'Krok, klus, cval, tölt a mimochod.'},
  {q:'Ve kterém chodu se nevylije sklenice vody?',a:['v töltu','v klusu','ve cvalu'],proc:'Tölt je měkký jako houpací křeslo.'},
  {q:'Co se stane, když islandský kůň odjede z Islandu?',a:['už se nesmí vrátit','dostane medaili','změní barvu'],proc:'Pravidlo chrání islandské koně před nemocemi.'},
  {q:'Kdo přivezl koně na Island?',a:['Vikingové','Římané','tučňáci'],proc:'Vikingové na lodích před více než 1 100 lety.'},
  {q:'Proč islandskému koni neroztaje sníh na hřbetě?',a:['má tak hustou srst, že teplo neuteče','protože je studený','protože sníh je z cukru'],proc:'Hustá dvojitá srst funguje jako peřina.'},
  {q:'Jak se jmenoval Odinův osminohý kůň?',a:['Sleipnir','Šemík','Pegas'],proc:'Sleipnir – nejrychlejší kůň vikingských pověstí.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'lide',nazev:'Koně a lidé',ikona:'🏰',barva:'#b5543a',kun:{barva:'belous',uzdecka:true},
 uvod:'Bez koní by naše dějiny vypadaly úplně jinak. Koně orali pole, táhli vozy, nosili rytíře i poštu.',
 bloky:[
  {t:'karty',h:'Koně v práci',a:[['🌾','Na poli','Táhli pluh a vozy se senem. Traktory přišly až před sto lety.'],['🛡️','S rytíři','Válečný kůň unesl rytíře v těžkém brnění.'],['✉️','S poštou','Poštovní koně se na stanicích střídali, aby zprávy letěly rychle.'],['⛏️','V dolech','Malí poníci tahali vozíky s uhlím hluboko pod zemí.'],['🚋','V tramvaji','V Praze jezdila tramvaj tažená koňmi – koňka.'],['👮','U policie','Jízdní policisté na koních jsou vidět i dnes.']]},
  {t:'foto',f:'konka',p:'Koňka v Praze. Jezdila tu od roku 1875 a koně ji tahali třicet let, než ji nahradily elektrické tramvaje.'},
  {t:'text',h:'Koně dnes',p:['Dnes koně hlavně sportují a dělají lidem radost. V **drezuře** kůň s jezdcem předvádějí ladné cviky jako tanec. V **parkuru** skáčou přes barevné překážky. Ve **voltiži** cvičí gymnasté na cválajícím koni.',
     'Koně také pomáhají léčit lidi – říká se tomu **hipoterapie**. Pohyb koně v kroku je podobný lidské chůzi a pomáhá dětem i dospělým.']},
  {t:'text',h:'Velká pardubická',p:['Nejslavnější český dostih se běží v **Pardubicích** už od roku **1874**. Trať je dlouhá skoro **7 kilometrů** a koně s jezdci přeskakují **31 překážek**. Nejobávanější je **Taxisův příkop** – vysoký živý plot a za ním široký příkop.']},
  {t:'text',h:'Kladruby – císařští koně',p:['Hřebčín v **Kladrubech nad Labem** chová koně už od 16. století. Starokladrubští **bělouši** táhli slavnostní kočáry císařů, **vraníci** jezdili s kočáry při smutečních slavnostech.',
     'Kladruby jsou dnes zapsané na seznamu **světového dědictví UNESCO**. A starokladrubský kůň má zvláštní **klabonosou hlavu** – s nosem zahnutým jako beran.']},
  {t:'fotky',a:[['kladrubyKocar','Šestispřeží starokladrubských běloušů.'],['kladrubyHlava','Klabonosá hlava starokladrubského koně.']]},
  {t:'text',h:'Pověst o Šemíkovi',p:['Vladyka **Horymír** měl věrného koně **Šemíka**. Když měl být Horymír popraven, poprosil, aby se mohl ještě naposledy projet. Na hradbách **Vyšehradu** mu Šemík pošeptal: „Drž se!“ – a skočil s ním přes hradby dolů do **Vltavy**.',
     'Doplavali do bezpečí a Šemík doběhl až domů do **Neumětel**. Tam ale únavou padl. Horymír ho pochoval a Šemíkův hrob tam prý najdeš dodnes. Pověst si můžeš přečíst ve Starých pověstech českých od Aloise Jiráska.']},
  {t:'foto',f:'horymir',p:'Horymírův skok na Šemíkovi z Vyšehradu (obrázek Věnceslava Černého).'},
  {t:'karty',h:'Slavní koně',a:[['⚔️','Bukefalos','Kůň Alexandra Velikého. Jen Alexandr ho zkrotil: všiml si, že se kůň bojí vlastního stínu, a otočil ho ke slunci.'],['🪽','Pegas','Okřídlený kůň z řeckých bájí.'],['🌩️','Sleipnir','Osminohý kůň vikingského boha Odina.'],['🪵','Trojský kůň','Obří dřevěný kůň, ve kterém se schovali vojáci.'],['🌰','Jurášek','Bílý kůň Popelky ze Tří oříšků pro Popelku.'],['🦄','Jednorožec','Pohádkový kůň s rohem na čele. Ve skutečnosti neexistuje – ale kdo ví?']]},
  {t:'vis',p:'Podkova pro štěstí se podle pověry věší **otevřenou stranou nahoru**, aby štěstí nevypadlo.'}
 ],
 kviz:[
  {q:'Jak se jmenoval kůň, který skočil s Horymírem z Vyšehradu?',a:['Šemík','Jurášek','Bukefalos'],proc:'Šemík skočil přes hradby do Vltavy.'},
  {q:'Jak se jmenuje nejslavnější český dostih?',a:['Velká pardubická','Malá brněnská','Pražský sprint'],proc:'Velká pardubická se běží od roku 1874.'},
  {q:'Co byla koňka?',a:['tramvaj, kterou tahali koně','koňská čepice','druh koláče'],proc:'Koňka jezdila v Praze od roku 1875.'},
  {q:'Jak se jmenuje sport, kde kůň skáče přes překážky?',a:['parkur','fotbal','šachy'],proc:'V parkuru skáče kůň přes barevné překážky.'},
  {q:'Kterého koně zkrotil Alexandr Veliký?',a:['Bukefala','Pegase','Sleipnira'],proc:'Otočil ho ke slunci, aby neviděl svůj stín.'}
 ]},

/* ------------------------------------------------------------------ */
{id:'staj',nazev:'Ve stáji',ikona:'🪮',barva:'#8a6b4f',kun:{barva:'tmavyHnedak',sedlo:true,uzdecka:true,odznak:'hvezda'},
 uvod:'Kůň potřebuje kamarády, pohyb, čistá kopyta a člověka, který mu rozumí. Co všechno se ve stáji dělá?',
 bloky:[
  {t:'text',h:'Bezpečně ke koni',p:['Ke koni choď **zepředu a trochu šikmo**, aby tě viděl, a mluv na něj. **Nikdy nechoď těsně za zadek** – kdyby se lekl, mohl by kopnout.',
     'Kolem koně se neběhá a nekřičí se. Když ho hladíš, začni na krku nebo na plecí – tam to má rád.']},
  {t:'karty',h:'Čím se kůň čistí',a:[['🟠','Hřbílko','Gumové kartáčování v kroužcích. Uvolní bláto a staré chlupy.'],['🧹','Kartáč','Smete prach. Vždycky po srsti, od hlavy k ocasu.'],['🪮','Hřebínek','Na hřívu a ocas. Pomalu, ať to netahá.'],['🪝','Kopytní háček','Vyčistí kopyta zespodu – od paty ke špičce.'],['🧽','Houbička','Na oči, nozdry a pod ocasem. Každé místo jinou.']]},
  {t:'karty',h:'Co si kůň obléká',a:[['🪑','Sedlo','Na něm sedí jezdec. Pod ním je měkká dečka.'],['🔗','Uzdečka','Kožené řemínky na hlavě, v puse má kůň udidlo.'],['➰','Otěže','Jezdec jimi koni naznačuje, kam má jít.'],['🦶','Třmeny','Opěrky na nohy jezdce.'],['🪢','Ohlávka','S ní se kůň vodí na vodítku.'],['⛑️','Přilba','Pro jezdce! Bez přilby se na koně nesedá.']]},
  {t:'text',h:'Kovář a podkovy',p:['Kopyta rostou pořád. Každých **6 až 8 týdnů** přijde **podkovář**: zastřihne kopyta a případně přibije nové podkovy.',
     'Koně to nebolí! Podkova se přibíjí do rohoviny, která necítí – jako když si stříháš nehty.']},
  {t:'foto',f:'kovar',p:'Podkovář nasazuje koni podkovu.'},
  {t:'text',h:'Koňská koupel',p:['Kůň se rád **vyválí** v písku nebo v hlíně. Je to jeho koupel, drbání i zábava zároveň. Pak se pořádně otřepe jako pes.']},
  {t:'foto',f:'valeni',p:'Válení v písku – koňská radost.'},
  {t:'widget',w:'hraOdkaz',hra:'vycisti'}
 ],
 kviz:[
  {q:'Odkud přicházíš ke koni?',a:['zepředu šikmo, aby tě viděl','potichu zezadu','skokem shora'],proc:'Kůň tě musí vidět, jinak se může leknout.'},
  {q:'Čím se čistí kopyta?',a:['kopytním háčkem','zubním kartáčkem','lžící'],proc:'Kopytním háčkem od paty ke špičce.'},
  {q:'Jak často chodí podkovář?',a:['každých 6–8 týdnů','jednou za 10 let','každý den'],proc:'Kopyta rostou pořád, tak se musí zastřihávat.'},
  {q:'Bolí koně přibíjení podkovy?',a:['ne, rohovina necítí','ano, hrozně','jen v zimě'],proc:'Je to jako stříhání nehtů.'},
  {q:'Co si musí jezdec vždycky vzít na hlavu?',a:['přilbu','korunu','čepici s bambulí'],proc:'Přilba chrání hlavu při pádu.'}
 ]}
];

/* ---------- barvy koní (pro galerii) ---------- */
const BARVY_INFO=[
  {k:'hnedak',o:{barva:'hnedak',odznak:'hvezda'},p:'Hnědé tělo, ale **hříva, ocas a nohy dole jsou černé**. Nejčastější barva koní.'},
  {k:'ryzak',o:{barva:'ryzak',odznak:'lysina'},p:'Rezavě červený **jako liška**. Hříva je stejně rezavá nebo světlejší.'},
  {k:'vranik',o:{barva:'vranik'},p:'**Celý černý** jako uhel – od uší až po kopyta.'},
  {k:'belous',o:{barva:'belous'},p:'Bílý kůň. Ale pozor: bělouši se **rodí tmaví** a bělají až s věkem.'},
  {k:'grosak',o:{barva:'grosak'},p:'Šedý bělouš se světlými **kolečky** – „groši“. Jako by měl na sobě mince.'},
  {k:'palomino',o:{barva:'palomino',odznak:'hvezdaLysina',ponozky:[1,0,0,0]},p:'**Zlatý** kůň se světlou, skoro bílou hřívou. Jako z pohádky.'},
  {k:'plavak',o:{barva:'plavak'},p:'Žlutohnědé tělo, tmavá hříva a nohy. Po hřbetě má tmavý **úhoří pruh** a na nohou někdy **pruhy jako zebra**.'},
  {k:'mysak',o:{barva:'mysak'},p:'Šedohnědý **jako myška**, s tmavou hlavou a úhořím pruhem po hřbetě.'},
  {k:'kremovy',o:{barva:'kremovy'},p:'**Krémově bílý**, s růžovou kůží a **modrýma očima**.'},
  {k:'strakac',jmeno:'Strakáč',o:{barva:'hnedak',vzor:'strakac',ponozky:[2,2,2,2]},p:'Velké **bílé fleky** jako kravička. Strakáč může být hnědý, černý i ryzý.'},
  {k:'tygr',jmeno:'Tygr',o:{barva:'vranik',vzor:'tygr'},p:'Bílý s tmavými **puntíky** jako dalmatin. Koňáci mu říkají tygr, i když tygr má pruhy!'},
  {k:'deka',jmeno:'S dekou',o:{barva:'hnedak',vzor:'deka'},p:'Na zadku má bílou „**deku**“ s puntíky. Typické pro plemeno appaloosa.'}
];

/* ---------- plemena ---------- */
const PLEMENA=[
  {id:'island',jmeno:'Islandský kůň',zeme:'Island',vlajka:'🇮🇸',vyska:'130–145 cm',vyskaCm:138,foto:'island',kun:{barva:'palomino',typ:'island'},
   super:'Umí pět chodů a nebojí se sněhu.',p:'Přivezli ho Vikingové. Je malý, ale silný jako opravdový kůň. Jeho slavný chod tölt je měkký jako houpací křeslo.'},
  {id:'arab',jmeno:'Arabský plnokrevník',zeme:'Arábie',vlajka:'🏜️',vyska:'145–155 cm',vyskaCm:150,foto:'arab',
   super:'Vydrží běžet celý den pouští.',p:'Jedno z nejstarších plemen. Má prohnutý nos, velké oči a ocas nese vysoko jako prapor. Má o jedno žebro méně než ostatní koně.'},
  {id:'plnokrevnik',jmeno:'Anglický plnokrevník',zeme:'Anglie',vlajka:'🇬🇧',vyska:'155–170 cm',vyskaCm:163,foto:'plnokrevnik',
   super:'Nejrychlejší dostihový kůň – až 70 km/h.',p:'Běhá dostihy po celém světě. Je štíhlý, dlouhonohý a ohnivý.'},
  {id:'kladruby',jmeno:'Starokladrubský kůň',zeme:'Česko',vlajka:'🇨🇿',vyska:'165–175 cm',vyskaCm:170,foto:'kladrubyKocar',ceske:true,
   super:'Nejstarší české plemeno, kůň císařů.',p:'Chová se v Kladrubech nad Labem už od 16. století. Bělouši táhli slavnostní kočáry, vraníci smuteční. Má klabonosou hlavu.'},
  {id:'kinsky',jmeno:'Kůň Kinský',zeme:'Česko',vlajka:'🇨🇿',vyska:'160–170 cm',vyskaCm:165,foto:'kinsky',ceske:true,
   super:'„Zlatí koně z Čech“.',p:'Chová ho šlechtický rod Kinských už přes 300 let. Bývá zlatavé barvy a je šikovný v drezuře, parkuru i v terénu.'},
  {id:'hucul',jmeno:'Huculský kůň',zeme:'Karpaty',vlajka:'⛰️',vyska:'130–145 cm',vyskaCm:138,foto:'hucul',ceske:true,
   super:'Jistě našlapuje i po kamenech.',p:'Horský koník z Karpat. Je odolný, hodný a vydrží hodně. Chová se i v Česku.'},
  {id:'teplokrevnik',jmeno:'Český teplokrevník',zeme:'Česko',vlajka:'🇨🇿',vyska:'160–170 cm',vyskaCm:165,foto:'teplokrevnik',ceske:true,
   super:'Skáče parkury a dělá drezuru.',p:'Sportovní kůň, který je klidný a ochotný. Hodí se pro závody i na vyjížďky.'},
  {id:'fris',jmeno:'Fríský kůň',zeme:'Nizozemsko',vlajka:'🇳🇱',vyska:'155–170 cm',vyskaCm:162,foto:'fris',kun:{barva:'vranik',typ:'tahoun'},
   super:'Černý krasavec, hvězda filmů.',p:'Vždycky černý, s dlouhou vlnitou hřívou a chlupatými „rousy“ na nohou. Vypadá jako kůň z pohádky.'},
  {id:'shire',jmeno:'Shire',zeme:'Anglie',vlajka:'🇬🇧',vyska:'až 190 cm',vyskaCm:180,foto:'shire',kun:{barva:'vranik',typ:'tahoun',ponozky:[2,2,2,2],odznak:'lysina'},
   super:'Obr mezi koňmi – váží až tunu.',p:'Největší koně na světě. Dřív táhli těžké vozy s pivem a pluhy. Jsou silní, ale hodní jako beránci.'},
  {id:'shetland',jmeno:'Shetlandský pony',zeme:'Skotsko',vlajka:'🏴',vyska:'do 107 cm',vyskaCm:100,foto:'shetland',kun:{barva:'tmavyHnedak',typ:'island'},
   super:'Malý silák.',p:'Pochází ze Shetlandských ostrovů, kde fouká a je zima. Je malý, ale na svou velikost jeden z nejsilnějších koní. Kdysi pracoval v dolech.'},
  {id:'falabella',jmeno:'Falabella',zeme:'Argentina',vlajka:'🇦🇷',vyska:'70–85 cm',vyskaCm:76,foto:'falabella',
   super:'Jeden z nejmenších koní světa.',p:'Je menší než velký pes! Hříbátko se narodí velké asi jako malý pejsek.'},
  {id:'lipican',jmeno:'Lipicán',zeme:'Slovinsko',vlajka:'🇸🇮',vyska:'150–160 cm',vyskaCm:155,foto:'lipican',
   super:'Tančí ve Španělské jezdecké škole ve Vídni.',p:'Lipicáni se rodí tmaví a bělají postupně. Umí slavné skoky a cviky jako baletní tanečníci.'},
  {id:'haflinger',jmeno:'Haflinger',zeme:'Rakousko',vlajka:'🇦🇹',vyska:'138–150 cm',vyskaCm:145,foto:'haflinger',kun:{barva:'ryzakSvetly'},
   super:'Hodný horský kůň pro celou rodinu.',p:'Vždycky ryzák se světlou hřívou. Pochází z hor v Tyrolsku a je klidný, silný a přátelský.'},
  {id:'achal',jmeno:'Achaltekinský kůň',zeme:'Turkmenistán',vlajka:'🇹🇲',vyska:'147–163 cm',vyskaCm:155,foto:'achal',kun:{barva:'zlaty'},
   super:'Srst se leskne jako zlato.',p:'Štíhlý pouštní kůň s kovově lesklou srstí. Vydrží horko i dlouhé cesty bez vody.'},
  {id:'prevalsky',jmeno:'Kůň Převalského',zeme:'Mongolsko',vlajka:'🇲🇳',vyska:'120–140 cm',vyskaCm:130,foto:'prevalsky',kun:{barva:'prevalsky',typ:'prevalsky'},
   super:'Divoký kůň, který přežil.',p:'Hřívu má vzpřímenou jako kartáč a čumák světlý. Zachránily ho zoologické zahrady, hlavně ta pražská.'},
  {id:'fjord',jmeno:'Fjordský kůň',zeme:'Norsko',vlajka:'🇳🇴',vyska:'135–150 cm',vyskaCm:142,foto:'fjord',kun:{barva:'fjord',typ:'island'},
   super:'Dvoubarevná hříva.',p:'Plavý kůň z Norska. Hřívu mu zastřihávají do oblouku, aby byl vidět černý pruh uprostřed.'},
  {id:'mustang',jmeno:'Mustang',zeme:'USA',vlajka:'🇺🇸',vyska:'140–150 cm',vyskaCm:145,foto:'mustang',
   super:'Volný kůň Divokého západu.',p:'Potomek koní, kteří kdysi utekli Španělům. Dnes žije ve stádech na prériích a v horách Ameriky.'},
  {id:'appaloosa',jmeno:'Appaloosa',zeme:'USA',vlajka:'🇺🇸',vyska:'145–160 cm',vyskaCm:152,foto:'appaloosa',kun:{barva:'hnedak',vzor:'deka'},
   super:'Puntíky!',p:'Puntíkatý kůň, kterého chovali indiáni kmene Nez Percé. Každý má puntíky jinak.'},
  {id:'knabstrup',jmeno:'Knabstrupper',zeme:'Dánsko',vlajka:'🇩🇰',vyska:'150–160 cm',vyskaCm:155,foto:'knabstrup',kun:{barva:'vranik',vzor:'tygr'},
   super:'Puntíkatý jako dalmatin.',p:'Dánský kůň s puntíky. Koňáci takové barvě říkají tygr.'},
  {id:'quarter',jmeno:'Quarter horse',zeme:'USA',vlajka:'🇺🇸',vyska:'145–160 cm',vyskaCm:152,foto:'quarter',
   super:'Nejrychlejší na 400 metrů.',p:'Kovbojský kůň: svalnatý, rychlý a šikovný při práci s krávami.'},
  {id:'andalus',jmeno:'Andaluský kůň',zeme:'Španělsko',vlajka:'🇪🇸',vyska:'152–162 cm',vyskaCm:157,foto:'andalus',
   super:'Kůň králů a rytířů.',p:'Ušlechtilý kůň s dlouhou hřívou, často bělouš. Je chytrý a rád se učí.'},
  {id:'norik',jmeno:'Norik',zeme:'Rakousko',vlajka:'🇦🇹',vyska:'155–165 cm',vyskaCm:160,foto:'norik',
   super:'Silný tahoun z Alp.',p:'Těžký a klidný kůň z hor. V Česku se chová slezský norik, který tahá dřevo z lesa.'}
];

/* ---------- koňská řeč ---------- */
const NALADY=[
  {k:'zvedavy',jmeno:'Zvědavý',o:{barva:'hnedak',usi:'vpred',oko:'',ocas:''},p:'**Uši natočené dopředu**, hlava nahoře, dívá se přímo na tebe. „Co to je? Ukaž!“',rada:'Klidně ho pozdrav a nech ho očichat tvoji ruku.'},
  {k:'spokojeny',jmeno:'Spokojený a ospalý',o:{barva:'hnedak',usi:'ospale',oko:'pul',noha:'odpociva'},p:'**Uši volně do stran**, oči přivřené, hlava dole, jedna zadní noha odpočívá.',rada:'Kůň odpočívá. Mluv na něj, než k němu přijdeš, ať se nelekne.'},
  {k:'zlobi',jmeno:'Naštvaný',o:{barva:'hnedak',usi:'vzad',ocas:'mava'},p:'**Uši přitisknuté dozadu** naplocho a ocas švihá ze strany na stranu.',rada:'Pozor! Teď ho nech být a odejdi do bezpečí.'},
  {k:'vystraseny',jmeno:'Vystrašený',o:{barva:'hnedak',usi:'nastrazene',oko:'vydesene',ocas:'nahoru'},p:'**Hlava vysoko**, oči vykulené, až je vidět bělmo, ocas zvednutý. Chystá se utéct!',rada:'Zůstaň v klidu, mluv tiše a nestoupej si mu do cesty.'}
];

/* ---------- vývoj koně ---------- */
const EVOLUCE=[
  {jmeno:'Eohippus (prakoník)',kdy:'před 55 miliony let',vyska:35,prsty:[4,3],p:'Velký jako liška. Žil v pralese a okusoval listí.'},
  {jmeno:'Mesohippus',kdy:'před 35 miliony let',vyska:60,prsty:[3,3],p:'Velký jako velký pes. Měl už jen tři prsty.'},
  {jmeno:'Merychippus',kdy:'před 15 miliony let',vyska:100,prsty:[3,3],p:'Žil na travnatých pláních a chodil už hlavně po prostředním prstu.'},
  {jmeno:'Pliohippus',kdy:'před 10 miliony let',vyska:125,prsty:[1,1],p:'Jako jeden z prvních měl jen jeden prst – kopyto.'},
  {jmeno:'Equus – dnešní kůň',kdy:'od 4 milionů let po dnešek',vyska:160,prsty:[1,1],p:'Rychlý běžec s kopyty. Patří k němu kůň, zebra i osel.'}
];

/* ---------- body na těle (anatomie) ---------- */
const ANATOMIE=[
  {k:'usi',jmeno:'Uši',x:330,y:18,p:'Každé ucho otočí zvlášť. Podle uší poznáš, jakou má kůň náladu.'},
  {k:'oko',jmeno:'Oko',x:348,y:60,p:'Největší oko ze všech savců na souši. Vidí skoro dokola.'},
  {k:'nozdry',jmeno:'Nozdry',x:381,y:103,p:'Kůň dýchá jen nosem. Čichem pozná kamaráda i čistou vodu.'},
  {k:'pysky',jmeno:'Pysky',x:372,y:118,p:'Šikovné jako prsty – vyberou z trávy i malý kousek mrkve. Hmatové chlupy kolem nich pomáhají ve tmě.'},
  {k:'hriva',jmeno:'Hříva',x:280,y:62,p:'Chrání krk před mouchami, deštěm a zimou.'},
  {k:'ofina',jmeno:'Ofina',x:346,y:42,p:'Chrání oči před sluncem a hmyzem.'},
  {k:'kohoutek',jmeno:'Kohoutek',x:246,y:94,p:'Nejvyšší místo hřbetu. Tady se měří, jak je kůň vysoký.'},
  {k:'hrbet',jmeno:'Hřbet',x:198,y:106,p:'Sem se dává sedlo.'},
  {k:'zad',jmeno:'Záď',x:128,y:98,p:'Silné svaly na zádi jsou koňský motor – odrážejí ho dopředu.'},
  {k:'ocas',jmeno:'Ocas',x:80,y:170,p:'Plácačka na mouchy. Koňáci mu říkají ohon. Zvednutý ocas znamená, že je kůň rozjařený nebo vystrašený.'},
  {k:'hrud',jmeno:'Hruď',x:294,y:160,p:'Uvnitř je velké srdce (4 kg) a obří plíce pro běh.'},
  {k:'bricho',jmeno:'Břicho',x:205,y:190,p:'Uvnitř jsou střeva dlouhá až 30 metrů.'},
  {k:'koleno',jmeno:'Koleno',x:272,y:232,p:'Je to vlastně zápěstí, jako máš ty na ruce!'},
  {k:'hlezno',jmeno:'Hlezno',x:124,y:234,p:'Je to vlastně pata. Kůň chodí po špičkách!'},
  {k:'kastanek',jmeno:'Kaštánek',x:262,y:216,p:'Rohovitý mozolek na vnitřní straně nohy. Každý kůň ho má jiný – jako otisk prstu.'},
  {k:'spenka',jmeno:'Spěnka',x:280,y:284,p:'Kousek nohy nad kopytem. Funguje jako pérování.'},
  {k:'kopyto',jmeno:'Kopyto',x:288,y:296,p:'Obří nehet na jediném prstu. Roste asi 1 cm za měsíc.'}
];

/* ---------- krmení (hra) ---------- */
const KRMENI=[
  {ik:'🥕',jmeno:'mrkev',ok:true,p:'Mňam! Mrkev je oblíbený pamlsek.'},
  {ik:'🍎',jmeno:'jablko',ok:true,p:'Jablko koně miluje. Jen pár kousků.'},
  {ik:'🌾',jmeno:'seno',ok:true,p:'Seno je základ koňského jídelníčku.'},
  {ik:'🌱',jmeno:'čerstvá tráva',ok:true,p:'Nejlepší jídlo na světě!'},
  {ik:'🥣',jmeno:'oves',ok:true,p:'Oves dodá sílu.'},
  {ik:'💧',jmeno:'čistá voda',ok:true,p:'Kůň vypije až 50 litrů za den.'},
  {ik:'🧂',jmeno:'liz se solí',ok:true,p:'Sůl a minerály – kůň liz rád olizuje.'},
  {ik:'🍌',jmeno:'banán',ok:true,p:'Kousek banánu je pro koně v pořádku – jako pamlsek.'},
  {ik:'🍫',jmeno:'čokoláda',ok:false,p:'Čokoláda je pro koně jedovatá!'},
  {ik:'🌲',jmeno:'větvička tisu',ok:false,p:'Tis je pro koně smrtelně jedovatý!'},
  {ik:'✂️',jmeno:'tráva ze sekačky',ok:false,p:'Rychle kvasí a koně z ní bolí břicho.'},
  {ik:'🌭',jmeno:'párek',ok:false,p:'Kůň je býložravec – maso nejí.'},
  {ik:'🍭',jmeno:'lízátko',ok:false,p:'Sladkosti koním nepatří.'},
  {ik:'🌰',jmeno:'hromada žaludů',ok:false,p:'Žaludy jsou pro koně ve velkém množství jedovaté.'},
  {ik:'🍕',jmeno:'pizza',ok:false,p:'Lidské jídlo koni nedávej!'},
  {ik:'🥤',jmeno:'limonáda',ok:false,p:'Kůň pije jen čistou vodu.'}
];
