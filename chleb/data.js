/* Příběh chleba – obsah podle Zorčiny učebnice prvouky (Řemesla a obchod, str. 12–13). */
'use strict';

/* fotky z Wikimedia Commons – autor a licence u každé */
var OBRAZY={
  psenice:{...wm('b/b4/Wheat_close-up.JPG'),t:'Pšenice',p:'Klasy pšenice jsou krátké a baculaté a v létě zezlátnou.',k:'Bluemoose · Wikimedia Commons, CC BY-SA 3.0'},
  zito:{...wm('7/70/Rye_Mature_Grain_Summer.jpg'),t:'Žito',p:'Žito má dlouhé tenké klasy s dlouhými osinami, jako by mělo vousy.',k:'Tappancs (Pixabay) · Wikimedia Commons, CC0'},
  zrna:{...wm('4/41/Tarwe_korrels_Triticum_aestivum.jpg'),t:'Zrna pšenice',p:'Z každého klasu vypadne spousta zrnek a právě z nich se mele mouka.',k:'Rasbak · Wikimedia Commons, CC BY-SA 3.0'},
  zaci_stroj:{...wm('c/c9/Drie_paarden_voor_een_maaimachine_voor_graan_in_de_Purmer_die_het_graan_tevens_t%2C_Bestanddeelnr_189-0669.jpg'),t:'Žací stroj s koňmi',p:'Dřív žací stroj táhli koně a posečené obilí se vázalo do snopů.',k:'Willem van de Poll · Wikimedia Commons, CC0'},
  mlaceni:{...wm('c/cb/Porcijunkulovo%2C_%C4%8Cakovec%2C_2015.-_mla%C4%87enje_%C5%BEita.jpg'),t:'Mlácení cepy',p:'Dřív lidé tloukli do klasů dřevěnými cepy, aby z nich vypadla zrna.',k:'Silverije · Wikimedia Commons, CC BY-SA 4.0'},
  kombajn:{...wm('7/7e/Kombajn_New_Holland_TX68_se%C4%8De_pole_mezi_Slatinkami_a_L%C3%ADpami%2C_okres_Prost%C4%9Bjov.jpg'),t:'Kombajn',p:'Kombajn obilí poseče, vymlátí z něj zrna a slámu nechá ležet na poli.',k:'Jiří Komárek · Wikimedia Commons, CC BY-SA 4.0'},
  vodni_mlyn:{...wm('5/5a/B%C3%BDkovice%2C_Por%C4%8D%C5%AFv_ml%C3%BDn_%286401%29.jpg'),t:'Vodní mlýn',p:'Voda točí velkým dřevěným kolem a to uvnitř pohání mlýnské kameny.',k:'Martin Strachoň · Wikimedia Commons, CC BY-SA 4.0'},
  mlynske_kameny:{...wm('0/0c/Zubrnice_ml%C3%BDnsk%C3%A1_kola.jpg'),t:'Mlýnské kameny',p:'Mezi dvěma těžkými kameny se zrno rozdrtí na mouku.',k:'Karelj · Wikimedia Commons, Public domain'},
  moderni_mlyn:{...wm('7/7d/Walzenstuhl_Antares.jpg',{stredni:true}),t:'Moderní mlýn',p:'Dnes mouku melou stroje s ocelovými válci, které se točí proti sobě.',k:'Bühler Group · Wikimedia Commons, CC BY-SA 3.0'},
  hnetac:{...wm('1/1f/V%C3%BDroba_chleba_%287%29.JPG'),t:'Hnětací stroj',p:'V pekárně těsto nehněte ruka, ale velký stroj s ohnutým ramenem.',k:'Chmee2 · Wikimedia Commons, CC BY 3.0'},
  osatka:{...wm('a/ae/V%C3%BDroba_chleba_%2831%29.JPG'),t:'Těsto v ošatkách',p:'V proutěných ošatkách těsto odpočívá a kyne, až je skoro dvakrát větší.',k:'Chmee2 · Wikimedia Commons, CC BY 3.0'},
  pec:{...wm('7/7b/V%C3%BDroba_chleba_%2839%29.JPG'),t:'Pec v pekárně',p:'Pekař vytahuje upečené bochníky z horké pece dlouhou dřevěnou lopatou.',k:'Chmee2 · Wikimedia Commons, CC BY 3.0'},
  chleb:{...wm('d/d0/Chl%C3%A9b_%C5%A0umava_kulat%C3%BD.jpg'),t:'Chléb Šumava',p:'Kulatý bochník z žitné a pšeničné mouky, takový chleba jíme doma.',k:'Pohled 111 · Wikimedia Commons, CC BY-SA 4.0'},
  rohlik:{...wm('9/93/V%C3%BDroba_rohl%C3%ADku_%2825%29.JPG'),t:'Rohlíky',p:'Rohlík je nejoblíbenější pečivo v Česku, na snídani i ke svačině.',k:'Chmee2 · Wikimedia Commons, CC BY 3.0'},
  houska:{...wm('8/83/Houska.jpg'),t:'Houska',p:'Houska je spletená z několika pramenů těsta a nahoře posypaná solí.',k:'Ludek · Wikimedia Commons, CC BY-SA 3.0'},
  veka:{...wm('3/3b/Veka.JPG'),t:'Veka',p:'Dlouhá bílá veka se krájí na plátky, třeba na chlebíčky.',k:'Michal Klajban · Wikimedia Commons, CC BY 3.0'},
  bageta:{...wm('2/20/Baguette-246424.jpg'),t:'Bageta',p:'Dlouhé křupavé pečivo, které k nám přišlo z Francie.',k:'cocoparisienne · Wikimedia Commons, CC0'},
  dalamanek:{...wm('0/03/Dalam%C3%A1nek_01.JPG'),t:'Dalamánek',p:'Dalamánek je tmavší pečivo, protože je v něm i žitná mouka.',k:'Feťour · Wikimedia Commons, Public domain'},
  preclik:{...wm('9/9b/Bairisch_%22BREZE%22.jpg'),t:'Preclík',p:'Preclík má tvar zatočeného uzlu a bývá posypaný solí.',k:'Hammerwerfer 1 · Wikimedia Commons, CC0'},
  loupak:{...wm('9/9d/Loup%C3%A1ky.jpg'),t:'Loupáky',p:'Sladký zatočený rohlíček z máslového těsta, nahoře posypaný mákem.',k:'Pohled 111 · Wikimedia Commons, CC BY-SA 4.0'},
  kolac:{...wm('1/1d/Kolace.jpg'),t:'Koláče',p:'Kulaté koláče s mákem, tvarohem, povidly nebo ovocem.',k:'Jakub Holzer (WMCZ) · Wikimedia Commons, CC BY-SA 4.0'},
  vanocka:{...wm('e/e1/Vanocka.jpg'),t:'Vánočka',p:'Sladká pletená vánočka s rozinkami a mandlemi patří k Vánocům.',k:'Ludek · Wikimedia Commons, CC BY-SA 3.0'}
};

const SKUPINY={uc:['Učíme se','i:graduation-cap|🎓'],zab:['Zábava','i:party-popper|🎉'],zk:['Zkoušení','i:pencil|✏️'],navic:['Zajímavosti navíc','i:sparkles|✨']};
const PECIVO=['rohlik','houska','veka','bageta','chleb','vanocka','kolac','preclik','loupak','dalamanek'];
const PEC_POPIS={rohlik:'Rohlík – dlouhý a zahnutý, často posypaný solí.',houska:'Houska – kulatá a nahoře pletená, často s mákem.',veka:'Veka – dlouhá a měkká, krájí se třeba na chlebíčky.',
  bageta:'Bageta – dlouhá a tenká, s křupavou kůrkou.',chleb:'Chléb – velký bochník s kůrkou.',vanocka:'Vánočka – pletená a sladká, peče se na Vánoce.',kolac:'Koláč – kulatý a sladký, s povidly nebo tvarohem.',
  preclik:'Preclík – zatočený a posypaný solí.',loupak:'Loupák – sladký a lesklý, stočený jako rohlíček.',dalamanek:'Dalamánek – tmavší kulaté pečivo z žitné a pšeničné mouky.'};
const SMYSLY_JM={psenicna:'pšeničná hladká',zitna:'žitná',hruba:'pšeničná hrubá'};
const SMYSLY={
  psenicna:{zrak:'bílá a jemná',hmat:'jemná jako pudr – když ji zmáčkneš, drží tvar',cich:'voní jen slabě',sluch:'skoro nic – jen tiše šustí'},
  zitna:{zrak:'šedohnědá, tmavší',hmat:'jemná a měkká',cich:'voní silněji, po obilí',sluch:'tiše šustí'},
  hruba:{zrak:'nažloutlá, jsou vidět zrníčka',hmat:'zrnitá jako písek, sype se',cich:'voní slabě, po obilí',sluch:'chrastí jako písek!'}};

const ZKOUSENI=[
  ['Vyjmenuj suroviny a náčiní pro výrobu chleba.','<b>Suroviny:</b> pšeničná a žitná mouka, voda, sůl, kmín a kvásek. <b>Náčiní:</b> díže, vařečka (míchadlo), ošatka, pec, lopata a váha.'],
  ['Jak vzniká chleba? Vyprávěj příběh chleba.','V létě dozraje obilí. Žací stroj ho sklidí, hospodář vymlátí zrna a odveze je do <b>mlýna</b>. Mlynář umele <b>mouku</b> a ta jde v pytlích do <b>pekárny</b>. Pekař zadělá <b>těsto</b>, nechá ho vykynout, vypracuje <b>bochníky</b>, dá je do ošatek a upeče je v <b>peci</b>.'],
  ['Co dělá hospodář?','V létě sklízí <b>obilí</b> (žito a pšenici) žacím strojem, vymlátí z klasů <b>zrna</b> a odveze je do mlýna.'],
  ['Co dělá mlynář?','Ve mlýně umele ze zrní <b>mouku</b>. Umí mlít mouku různé <b>hrubosti</b> – hladkou, polohrubou i hrubou. Mouka v pytlích putuje do pekárny.'],
  ['Co dělá pekař?','Smíchá pšeničnou a žitnou mouku s vodou, solí, kmínem a kváskem, vypracuje <b>těsto</b> a nechá ho v teple vykynout. Pak vypracuje <b>bochníky</b>, dá je do <b>ošatek</b> a upeče je ve vyhřáté <b>peci</b>.'],
  ['Co je kvásek?','Kašička z <b>mouky a vody</b>, ve které žijí maličké <b>kvasinky</b>. Dělají bublinky, a proto těsto <b>kyne</b>.'],
  ['Jak můžeš zkoumat mouku?','Svými smysly: <b>zrakem</b> (barva), <b>hmatem</b> (jemná, nebo zrnitá), <b>čichem</b> (vůně) a <b>sluchem</b> – zatřesu s moukou v uzavřené nádobě.'],
  ['Vyjmenuj další druhy pečiva.','Třeba <b>rohlík, houska, veka, bageta, dalamánek, preclík, loupák, koláč, vánočka</b>…'],
  ['Co dnes ve mlýně a v pekárně dělají stroje?','Většinu práce: obilí sklízí <b>kombajn</b>, mouku melou <b>stroje v mlýně</b>, těsto hněte <b>hnětací stroj</b> a chleby jezdí po <b>pásu</b> do velkých pecí.'],
  ['Proč pekaři začínají pracovat už ve tři hodiny ráno?','Aby bylo ráno v pekařství <b>čerstvé a křupavé</b> pečivo.'],
  ['Co najdeš na obalu chleba?','<b>Složení</b> – z jaké mouky je chleba upečený a jaké další přísady obsahuje.'],
  ['Jak dlouho trvalo umlít mouku na jeden chleba ručním mlýnkem?','Asi <b>30 minut</b> – celou půlhodinu točení klikou.']
];

/* sloty do písemky: [před, správně, po, možnosti, vysvětlení] */
const S=(pred,ok,po,opts,proc)=>({pred,ok,po,opts:shuffle(opts),proc});
const SN=(co,ok)=>S(co+' – ',ok,'',['surovina','náčiní'],`${co[0].toUpperCase()+co.slice(1)} je ${ok}.`);

const EX=[
  {id:'pribeh',sk:'uc',title:'Příběh chleba',desc:'Pět obrázků: od pole přes mlýn až do pece',barva:'#e3a92b',ik:'pribeh',pecivo:'chleb',kroky:()=>[
    {typ:'pribeh',cast:'1 · Na poli',n:1,text:'V létě dozrály obilné klasy <b>žita</b> a <b>pšenice</b>. <b>Žací stroj</b> sklízí obilí z pole, <b>hospodář</b> pak <b>vymlátí</b> z klasů <b>zrna</b> a odveze je do <b>mlýna</b>.',
      q:'Kdy dozrálo obilí?',ok:'v létě',ne:['v zimě','na jaře'],proc:'Ano – obilí dozrává v létě. Klasy zezlátnou a může se sklízet.'},
    {typ:'pribeh',cast:'2 · Ve mlýně',n:2,text:'Ve <b>mlýně</b> <b>mlynář</b> umele ze zrní <b>mouku</b>. Umí mlít mouku různé <b>hrubosti</b>. Mouka v <b>pytlích</b> putuje do <b>pekárny</b>.',
      q:'Kdo umele ze zrní mouku?',ok:'mlynář',ne:['pekař','hospodář'],proc:'Mlynář ve mlýně mele mouku.'},
    {typ:'pribeh',cast:'3 · V pekárně',n:3,text:'<b>Pekař</b> smíchá pšeničnou a žitnou <b>mouku</b> s <b>vodou</b>, <b>solí</b>, <b>kmínem</b> a <b>kváskem</b>. Vypracuje <b>těsto</b>. Těsto v klidu a v teple <b>vykyne</b>.',
      q:'Kde těsto vykyne?',ok:'v klidu a v teple',ne:['v lednici','venku na mrazu'],proc:'V klidu a v teple těsto vykyne – nafoukne se.'},
    {typ:'pribeh',cast:'4 · Bochníky',n:4,text:'Pekař vypracuje z těsta několik <b>bochníků</b>, které uloží na další vykynutí do <b>ošatky</b>.',
      q:'Kam pekař uloží bochníky, aby ještě vykynuly?',ok:'do ošatky',ne:['do pytle','do mlýna'],proc:'Do ošatky – to je košík, ve kterém bochník kyne.'},
    {typ:'pribeh',cast:'5 · V peci',n:5,text:'Ve vyhřáté <b>peci</b> bochníky chleba <b>upeče</b>.',
      q:'Kde se bochníky upečou?',ok:'ve vyhřáté peci',ne:['ve mlýně','na poli'],proc:'Ve vyhřáté peci – a chleba je hotový!'}]},

  {id:'seradit',sk:'uc',title:'Co bylo dřív?',desc:'Seřaď příběh a zjisti, kdo co dělá',barva:'#4f9a34',ik:'seradit',pecivo:'rohlik',kroky:()=>[
    {typ:'poradi',cast:'Seřaď obrázky',zadani:'Seřaď obrázky, jak jde chleba od pole až na stůl',pod:'Ťukni na obrázky postupně: 1, 2, 3, 4, 5.',konec:'Přesně tak: pole → mlýn → těsto → bochníky → pec!',
      items:[{n:1,t:'Žně na poli'},{n:2,t:'Mlýn'},{n:3,t:'Pekař zadělává těsto'},{n:4,t:'Bochníky do ošatek'},{n:5,t:'Pečení v peci'}]},
    {typ:'serie',cast:'Kdo to dělá?',zadani:'Kdo to dělá?',pod:'Hospodář, mlynář, nebo pekař?',opts:['hospodář','mlynář','pekař'],fix:true,nahodne:true,konec:'Hospodář na poli, mlynář ve mlýně, pekař v pekárně!',items:[
      {q:'sklízí obilí z pole',ok:'hospodář',proc:'Obilí z pole sklízí hospodář.'},
      {q:'vymlátí z klasů zrna',ok:'hospodář',proc:'Zrna z klasů vymlátí hospodář.'},
      {q:'odveze zrna do mlýna',ok:'hospodář',proc:'Hospodář odveze zrna do mlýna.'},
      {q:'umele ze zrní mouku',ok:'mlynář',proc:'Mouku mele mlynář.'},
      {q:'umí mlít mouku různé hrubosti',ok:'mlynář',proc:'Mlynář umí mlít hladkou, polohrubou i hrubou mouku.'},
      {q:'smíchá mouku s vodou, solí, kmínem a kváskem',ok:'pekař',proc:'Těsto zadělává pekař.'},
      {q:'vypracuje z těsta bochníky',ok:'pekař',proc:'Bochníky dělá pekař.'},
      {q:'upeče chleba v peci',ok:'pekař',proc:'Chleba peče pekař.'}]},
    {typ:'serie',cast:'Co z toho vznikne?',zadani:'Co z toho vznikne?',pod:'Vyber, co přijde potom.',konec:'Klas → zrna → mouka → těsto → bochníky → chléb!',items:[
      {q:'Z klasů se vymlátí…',obr:'ik:klas',ok:'zrna',opts:['zrna','mouka','chléb'],proc:'Z klasů se vymlátí zrna.'},
      {q:'Ze zrní se umele…',obr:'ik:zrna',ok:'mouka',opts:['mouka','těsto','zrna'],proc:'Ze zrní se umele mouka.'},
      {q:'Mouka, voda, sůl, kmín a kvásek – z toho je…',obr:'ik:dize',ok:'těsto',opts:['těsto','mouka','chléb'],proc:'Z toho všeho pekař vypracuje těsto.'},
      {q:'Z těsta pekař vypracuje…',obr:'ik:testo',ok:'bochníky',opts:['bochníky','zrna','mouku'],proc:'Z těsta jsou bochníky.'},
      {q:'V peci se z bochníků upeče…',obr:'ik:pec',ok:'chléb',opts:['chléb','těsto','zrní'],proc:'A je tu chléb!'}]}]},

  {id:'pole',sk:'uc',title:'Na poli',desc:'Žito a pšenice, klas a zrno, mlácení',barva:'#c9952a',ik:'pole',pecivo:'houska',kroky:()=>[
    {typ:'quiz',cast:'Obilí',text:'Chleba se peče z <b>obilí</b>. Na chleba se u nás pěstuje hlavně <b>pšenice</b> a <b>žito</b>. Obilí roste na poli a v létě <b>dozraje</b> – klasy zezlátnou a jsou plné zrn.',obr:'foto:psenice|ik:klas',
      q:'Ze kterých dvou obilí se peče chleba?',ok:'z pšenice a žita',ne:['z kukuřice a rýže','z hrachu a fazolí'],proc:'Pšenice a žito – z jejich zrn se mele mouka na chleba.'},
    {typ:'najdi',cast:'Části obilí',svg:'rostlina',zadani:'Prohlédni si obilí',pod:'Ťukni na tu část rostliny, kterou hledáš.',konec:'Klas, zrno, stéblo, list i kořen – všechno víš!',
      jm:{klas:'klas',zrno:'zrno',steblo:'stéblo',list:'list',koren:'kořen'},items:[
      {w:'klas',t:'klas',proc:'Klas je nahoře a schovávají se v něm zrna.'},{w:'zrno',t:'zrno',proc:'Zrno – z něj se mele mouka. Pod lupou je zvětšené.'},
      {w:'steblo',t:'stéblo',proc:'Stéblo je dlouhé a duté. Když uschne, je z něj sláma.'},{w:'list',t:'list',proc:'Listy obilí jsou dlouhé a úzké.'},{w:'koren',t:'kořen',proc:'Kořeny drží rostlinu v zemi a sají vodu.'}]},
    {typ:'quiz',cast:'Žito a pšenice',text:'<b>Žito</b> má na klasech dlouhé <b>osiny</b> – tenké „vousky“ – a mouka z něj je <b>tmavší</b>. Z <b>pšenice</b> je <b>světlá</b> mouka. Do našeho chleba se dávají obě.',obr:'foto:zito|ik:klas',
      q:'Která mouka je tmavší?',ok:'žitná',ne:['pšeničná'],proc:'Žitná mouka je tmavší – proto je i chleba hnědý.'},
    {typ:'quiz',cast:'Mlácení',text:'Zrna jsou schovaná v klasech. Aby z nich vypadla, musí se klasy <b>vymlátit</b>. Dřív se do nich tlouklo dřevěnými <b>cepy</b> – to je dlouhá hůl a na ní kratší hůlka.',obr:'foto:mlaceni|ik:cepy',
      q:'Čím se dřív mlátila zrna z klasů?',ok:'cepy',ne:['kladivem','lžící'],proc:'Cepy – a zrna vyskakovala z klasů.'},
    {typ:'mlat',cast:'Mlácení',zadani:'Vymlať zrna z klasů!',pod:'Ťukej na klasy – každý klas potřebuje 3 rány cepem.',konec:'Hospodář vymlátil zrna a veze je do mlýna.'},
    {typ:'quiz',cast:'Dnes',text:'Dřív se obilí sklízelo <b>kosou</b> nebo <b>žacím strojem</b>, který táhli koně, a mlátilo se <b>cepy</b>. Dnes obilí sklízí obrovský <b>kombajn</b> – obilí posekne a hned z klasů vymlátí zrna.',obr:'foto:kombajn|emo:🚜',
      q:'Jak se jmenuje stroj, který dnes obilí sklízí i mlátí?',ok:'kombajn',ne:['traktor','bagr'],proc:'Kombajn udělá práci za mnoho lidí i koní.'}]},

  {id:'mlyn',sk:'uc',title:'Ve mlýně',desc:'Jak voda mele mouku a co je hrubost mouky',barva:'#2f7fc1',ik:'mlyn',pecivo:'veka',kroky:()=>[
    {typ:'mlyn',cast:'Vodní mlýn',zadani:'Umel mouku ve vodním mlýně',pod:'Udělej to jako mlynář.',konec:'Ze zrní je mouka! Mlynář ji nasype do pytlů a ty pojedou do pekárny.'},
    {typ:'quiz',cast:'Mlýnské kolo',text:'Ve <b>vodním mlýně</b> teče voda na velké <b>mlýnské kolo</b> a točí jím. Kolo otáčí <b>mlýnskými kameny</b> a ty drtí zrno na mouku. Jsou i <b>větrné mlýny</b> – ty pohání vítr.',obr:'foto:vodni_mlyn|scena:2',
      q:'Co pohání vodní mlýn?',ok:'voda',ne:['koně','oheň'],proc:'Voda točí mlýnským kolem.'},
    {typ:'hrubost',cast:'Hrubost mouky',zadani:'Mlynář umí mlít mouku různé hrubosti',pod:'Seřaď mouky od nejjemnější po nejhrubší. Ťukni postupně 1, 2, 3.',konec:'Hladká – polohrubá – hrubá. Čím hrubší mouka, tím větší zrníčka.'},
    {typ:'serie',cast:'Která mouka?',zadani:'Hladká, polohrubá, nebo hrubá?',opts:['hladká','polohrubá','hrubá'],fix:true,konec:'Jsi mlynářka!',items:[
      {q:'Je jemná jako pudr.',ok:'hladká',proc:'Hladká mouka je nejjemnější.'},
      {q:'Má největší zrníčka, je zrnitá jako písek.',ok:'hrubá',proc:'Hrubá mouka má největší zrníčka.'},
      {q:'Je přesně mezi hladkou a hrubou.',ok:'polohrubá',proc:'Polohrubá – napůl hrubá.'},
      {q:'Mlynář ji namele nejjemněji.',ok:'hladká',proc:'Nejjemnější je hladká mouka.'}]},
    {typ:'quiz',cast:'Mlýnské kameny',text:'Uvnitř mlýna se točí dva těžké <b>mlýnské kameny</b>. Zrno se nasype mezi ně a kameny ho rozdrtí na <b>mouku</b>.',obr:'foto:mlynske_kameny',q:'Co rozdrtí zrno na mouku?',ok:'mlýnské kameny',ne:['mlynářova kočka','voda'],proc:'Mlýnské kameny – točí se a drtí zrno.'},
    {typ:'quiz',cast:'Kam dál?',obr:'scena:2',q:'Kam putuje mouka v pytlích?',ok:'do pekárny',ne:['zpátky na pole','k hospodáři do stodoly'],proc:'Do pekárny – tam z ní pekař upeče chleba.'}]},

  {id:'mouka',sk:'uc',title:'Zkoumej mouku',desc:'Laboratoř smyslů: zrak, hmat, čich, sluch',barva:'#8e44ad',ik:'mouka',pecivo:'dalamanek',kroky:()=>[
    {typ:'smysly',cast:'Laboratoř',zadani:'Laboratoř: zkoumej mouku všemi smysly',pod:'Jako v úkolu z učebnice – zrakem, hmatem, čichem a sluchem (u sluchu zatřeseš krabičkou s moukou).',konec:'Výborně, vědkyně! Každá mouka vypadá, voní i zní trochu jinak.'},
    {typ:'serie',cast:'Kterým smyslem?',zadani:'Kterým smyslem to poznáš?',opts:['zrakem','hmatem','čichem','sluchem'],fix:true,nahodne:true,konec:'Zrak, hmat, čich a sluch – čtyři smysly na zkoumání mouky!',items:[
      {q:'Jakou barvu má mouka.',ok:'zrakem',proc:'Barvu vidíš očima – zrakem.'},
      {q:'Jestli je mouka jemná, nebo zrnitá.',ok:'hmatem',proc:'Mezi prsty ucítíš, jestli je jemná jako pudr, nebo zrnitá – hmatem.'},
      {q:'Jak mouka voní.',ok:'čichem',proc:'Vůni poznáš nosem – čichem.'},
      {q:'Jak mouka chrastí v uzavřené krabičce.',ok:'sluchem',proc:'Chrastění slyšíš ušima – sluchem.'}]},
    {typ:'serie',cast:'Která mouka?',zadani:'Která mouka to je?',opts:['pšeničná hladká','žitná','pšeničná hrubá'],fix:true,konec:'Poznáš mouku jako mlynář!',items:[
      {q:'Je ze všech nejtmavší.',ok:'žitná',proc:'Žitná mouka je šedohnědá.'},
      {q:'Chrastí jako písek.',ok:'pšeničná hrubá',proc:'Hrubá mouka má zrníčka, a proto chrastí.'},
      {q:'Je bílá a jemná jako pudr.',ok:'pšeničná hladká',proc:'Hladká pšeničná mouka je bílá a jemná.'}]},
    {typ:'tip',cast:'Doma',emo:'🔬',nadpis:'Zkus to doma!',html:'<p>Popros maminku nebo tatínka o trochu různých druhů mouky – třeba hladkou, hrubou a žitnou.</p><ol><li>Nasyp každou na talířek a <b>prohlédni</b> si ji.</li><li>Promni ji mezi prsty. Je <b>jemná</b>, nebo <b>zrnitá</b>?</li><li>Přičichni. Jak <b>voní</b>?</li><li>Dej lžičku do krabičky s víčkem a <b>zatřes</b>. Co slyšíš?</li></ol>',konec:'Až to vyzkoušíš, můžeš o tom vyprávět ve škole!'}]},

  {id:'suroviny',sk:'uc',title:'Suroviny a náčiní',desc:'Co pekař potřebuje – a najdi to v pekárně',barva:'#c0392b',ik:'suroviny',pecivo:'bageta',kroky:()=>[
    {typ:'quiz',cast:'Co je co?',text:'<b>Suroviny</b> jsou věci, ze kterých se chleba udělá – třeba mouka nebo voda. <b>Náčiní</b> jsou věci, se kterými pekař pracuje – třeba díže, ošatka nebo pec.',obr:'ik:dize',
      q:'Je mouka surovina, nebo náčiní?',ok:'surovina',ne:['náčiní'],proc:'Mouka je surovina – chleba je z ní.'},
    {typ:'kosiky',cast:'Roztřiď',zadani:'Surovina, nebo náčiní?',pod:'Ťukni na správný košík.',konec:'Suroviny: pšeničná i žitná mouka, voda, sůl, kmín a kvásek. Náčiní: díže, vařečka, ošatka, pec, lopata a váha.',
      kose:[{id:'sur',t:'Suroviny',pod:'z toho se chleba udělá',barva:'#4f9a34'},{id:'nac',t:'Náčiní',pod:'s tím pekař pracuje',barva:'#8a4b1f'}],items:[
      {obr:'ik:psenicna',t:'pšeničná mouka',kos:'sur',proc:'Pšeničná mouka je surovina.'},{obr:'ik:zitna',t:'žitná mouka',kos:'sur',proc:'Žitná mouka je surovina.'},
      {obr:'ik:voda',t:'voda',kos:'sur',proc:'Voda je surovina.'},{obr:'ik:sul',t:'sůl',kos:'sur',proc:'Sůl je surovina.'},{obr:'ik:kmin',t:'kmín',kos:'sur',proc:'Kmín je surovina – koření do chleba.'},
      {obr:'ik:kvasek',t:'kvásek',kos:'sur',proc:'Kvásek je surovina – díky němu těsto kyne.'},
      {obr:'ik:dize',t:'díže',kos:'nac',proc:'Díže je náčiní – velká dřevěná nádoba, ve které se míchá těsto.'},{obr:'ik:vareka',t:'vařečka',kos:'nac',proc:'Vařečka (míchadlo) je náčiní – míchá se s ní těsto.'},
      {obr:'ik:osatka',t:'ošatka',kos:'nac',proc:'Ošatka je náčiní – košík, ve kterém bochník kyne.'},{obr:'ik:pec',t:'pec',kos:'nac',proc:'Pec je náčiní – peče se v ní chleba.'},
      {obr:'ik:lopata',t:'lopata',kos:'nac',proc:'Lopata je náčiní – pekař na ní sází chleba do pece.'},{obr:'ik:vaha',t:'váha',kos:'nac',proc:'Váha je náčiní – pekař na ní váží mouku.'}]},
    {typ:'najdi',cast:'Pekárna',svg:'pekarna',zadani:'Najdi v pekárně',pod:'Ťukni na věc, kterou hledáš.',konec:'Všechno jsi našla – pekárna je připravená!',
      jm:{pec:'pec',lopata:'lopata',dize:'díže',vareka:'vařečka',osatka:'ošatka',vaha:'váha',psenicna:'pytel pšeničné mouky',zitna:'pytel žitné mouky',kvasek:'sklenice s kváskem',sul:'miska se solí',kmin:'sklenička s kmínem',noz:'nůž na chleba',voda:'džbán s vodou'},items:[
      {w:'dize',t:'díži',proc:'Díže – v ní pekař míchá těsto.'},{w:'osatka',t:'ošatku',proc:'Ošatka – v ní bochník kyne.'},{w:'lopata',t:'lopatu',proc:'Lopata – na ní jde chleba do pece.'},
      {w:'pec',t:'pec',proc:'Pec – tady se chleba upeče.'},{w:'vaha',t:'váhu',proc:'Váha – na ní se váží mouka.'},{w:'kvasek',t:'kvásek',proc:'Kvásek je ve sklenici.'},
      {w:'sul',t:'sůl',proc:'Sůl je v misce.'},{w:'kmin',t:'kmín',proc:'Kmín je ve skleničce.'},{w:'voda',t:'vodu',proc:'Voda je ve džbánu.'}]}]},

  {id:'kvasek',sk:'uc',title:'Kouzelný kvásek',desc:'Co je kvásek a proč těsto kyne',barva:'#d08a12',ik:'kvasek',pecivo:'preclik',kroky:()=>[
    {typ:'quiz',cast:'Co je kvásek?',text:'<b>Kvásek</b> je kašička z mouky a vody, ve které žijí maličké <b>kvasinky</b>. Jsou tak malinké, že je neuvidíš. Jedí mouku a dělají <b>bublinky</b> – a díky bublinkám těsto <b>kyne</b>, nafoukne se. Chleba s kváskem je nadýchaný a trochu <b>kyselý</b>.',obr:'foto:kvasek|ik:kvasek',
      q:'Proč těsto s kváskem kyne?',ok:'kvasinky v něm dělají bublinky',ne:['pekař do něj fouká','je v něm moc soli'],proc:'Kvasinky dělají bublinky a těsto se nafoukne.'},
    {typ:'kvasek',cast:'Pěstuj kvásek',zadani:'Vypěstuj si kvásek',pod:'Každý den ho nakrm lžící mouky a lžící vody – a pak počkej do zítra.',konec:'Kvásek je živý a připravený – pekař ho přidá do těsta a těsto vykyne!',
      dny:['2. den: objevily se první bublinky!','3. den: kvásek vyrostl a voní kysele.','4. den: bublá jako o závod!']},
    {typ:'serie',cast:'Pravda, nebo nesmysl?',zadani:'Pravda, nebo nesmysl?',opts:['pravda','nesmysl'],fix:true,barvy:['#4f9a34','#d94a3a'],nahodne:true,konec:'O kvásku víš všechno!',items:[
      {q:'V kvásku žijí maličké kvasinky.',ok:'pravda',proc:'Ano, kvasinky jsou v kvásku.'},
      {q:'Kvasinky jsou velké jako mravenci.',ok:'nesmysl',proc:'Kvasinky jsou tak malé, že je bez mikroskopu neuvidíš.'},
      {q:'Kvásek se krmí moukou a vodou.',ok:'pravda',proc:'Ano – mouka a voda.'},
      {q:'Chleba s kváskem je trochu kyselý.',ok:'pravda',proc:'Ano, proto se mu říká i kvasový chleba.'},
      {q:'Těsto nejlépe kyne v mrazáku.',ok:'nesmysl',proc:'Těsto kyne v klidu a v teple.'},
      {q:'Díky kvásku je chleba nadýchaný.',ok:'pravda',proc:'Ano, bublinky v něm udělají dírky.'}]},
    {typ:'tip',cast:'Pokus',emo:'🫙',nadpis:'Pokus z učebnice: kvásek doma',html:'<p>Zjisti, co je kvásek, a pokus se ho sehnat! Můžeš poprosit v pekárně, nebo si ho s rodiči založit:</p><ol><li>Do čisté sklenice dej 2 lžíce <b>žitné mouky</b> a 2 lžíce <b>vlažné vody</b> a zamíchej.</li><li>Sklenici přikryj utěrkou a nech ji v teple.</li><li>Každý den přidej lžíci mouky a lžíci vody.</li><li>Gumičkou si označ, kam kvásek sahá – a pozoruj, jak <b>kyne</b> a bublá!</li></ol>',konec:'Pozoruj ho každý den – za pár dní začne bublat.'}]},

  {id:'pekar',sk:'uc',title:'Pekař peče chleba',desc:'Zadělej, hněť, nech vykynout a upeč',barva:'#8a4b1f',ik:'pekar',pecivo:'kolac',kroky:()=>[
    {typ:'diz',cast:'Zadělávání',zadani:'Zadělej těsto v díži',pod:'Ťukni na všechno, co pekař dává do těsta. Pozor na věci, které tam nepatří!',konec:'Všechno je v díži. Teď se z toho musí vypracovat těsto.',
      dobre:[{ik:'psenicna',t:'pšeničná mouka',proc:'Pšeničná mouka – ano!'},{ik:'zitna',t:'žitná mouka',proc:'Žitná mouka – ano!'},{ik:'voda',t:'voda',proc:'Voda – bez ní by těsto nebylo.'},
        {ik:'sul',t:'sůl',proc:'Sůl – aby chleba nebyl mdlý.'},{ik:'kmin',t:'kmín',proc:'Kmín – chleba krásně voní.'},{ik:'kvasek',t:'kvásek',proc:'Kvásek – díky němu těsto vykyne.'}],
      spatne:[{emo:'🧦',t:'ponožka',proc:'Ponožka do chleba nepatří! 😄'},{emo:'🍫',t:'čokoláda',proc:'Čokoláda do chleba nepatří.'},{emo:'🥕',t:'mrkev',proc:'Mrkev do našeho chleba nepatří.'},{emo:'🍬',t:'bonbony',proc:'Bonbony? To by byl divný chleba!'}]},
    {typ:'hnet',cast:'Hnětení',zadani:'Vypracuj těsto',pod:'Ťukej na těsto a hněť ho.',konec:'Těsto je hladké a pružné. Teď musí vykynout.'},
    {typ:'kyne',cast:'Kynutí',zadani:'Nech těsto vykynout',pod:'Těsto v klidu a v teple vykyne.',q:'Kam dáš těsto kynout?',mista:[
      ['do tepla, přikryté utěrkou',1,'Přesně tak – v klidu a v teple těsto vykyne. Je ho najednou mnohem víc!'],['do lednice',0,'V chladu těsto skoro nekyne. Potřebuje teplo.'],['do rozpálené pece',0,'To by se upeklo dřív, než by vykynulo!']]},
    {typ:'bochniky',cast:'Bochníky',zadani:'Vytvaruj bochníky',pod:'Pekař vypracuje z těsta několik bochníků a uloží je do ošatek.',konec:'Bochníky jsou v ošatkách a ještě jednou vykynou.'},
    {typ:'pec',cast:'Pečení',zadani:'Upeč chleba ve vyhřáté peci',pod:'Dej chleba do pece a vytáhni ho lopatou, až bude zlatohnědý.',cil:3,konec:'Tři krásné bochníky! Voní celá pekárna.'}]},

  {id:'hodiny',sk:'uc',title:'Ve tři ráno',desc:'Kdy vstává pekař, hodiny a ruční mlýnek',barva:'#16a085',ik:'hodiny',pecivo:'loupak',kroky:()=>[
    {typ:'quiz',cast:'Brzy ráno',text:'Abychom měli ráno v pekařství <b>čerstvé a křupavé</b> pečivo, musí pekaři začít zadělávat těsto už kolem <b>tří hodin ráno</b>. To ještě všichni spí!',obr:'emo:⏰',
      q:'Proč pekař vstává tak brzy?',ok:'aby bylo ráno čerstvé pečivo',ne:['protože nemůže spát','aby stihl oběd'],proc:'Aby bylo ráno v pekařství čerstvé a křupavé pečivo.'},
    {typ:'hodiny',cast:'Budík',zadani:'Nastav pekaři budík',cil:'3:00 – tři hodiny ráno',h:3,m:0,start:9,startM:30,konec:'Crrr! Pekař vstává a jde zadělávat těsto.'},
    {typ:'hodiny',cast:'Pekárna otvírá',text:'Těsto vykyne, bochníky se upečou – a pekárna může otevřít třeba v <b>6 hodin</b> ráno. Pečivo je ještě teplé!',obr:'pec:rohlik',zadani:'Nastav, kdy pekárna otvírá',cil:'6:00 – šest hodin ráno',h:6,m:0,start:2,startM:15,konec:'V šest hodin je v pekárně čerstvé pečivo.'},
    {typ:'quiz',cast:'Ruční mlýnek',text:'Dřív se mouka mlela i doma v <b>ručním mlýnku</b> – točilo se klikou. Víš, že ručně umlít mouku na <b>jeden chleba</b> trvalo <b>30 minut</b>? To je celá půlhodina!',obr:'foto:rucni_mlynek|ik:mlynek',
      q:'Jak dlouho trvalo ručně umlít mouku na jeden chleba?',ok:'30 minut',ne:['3 minuty','3 dny'],proc:'30 minut – půl hodiny točení klikou.'},
    {typ:'mlynek',cast:'Zkus to!',zadani:'Zkus si ruční mlýnek',pod:'Otoč klikou desetkrát. Každé otočení je jako 3 minuty točení.',konec:'Uf! 10 otočení × 3 minuty = 30 minut. Mlýn to zvládne mnohem rychleji.'}]},

  {id:'drivdnes',sk:'uc',title:'Dřív a dnes',desc:'Co dnes ve mlýně a v pekárně dělají stroje',barva:'#5d6d7e',ik:'drivdnes',pecivo:'vanocka',kroky:()=>[
    {typ:'pary',cast:'Spoj dvojice',zadani:'Dřív a dnes',pod:'Dnes většinu práce ve mlýně i v pekárně zastanou stroje. Spoj, co patří k sobě.',konec:'Všechno spojeno! Stroje dnes udělají práci za mnoho lidí.',pary:[
      {id:'zne',a:{t:'žací stroj tažený koňmi',obr:'foto:zaci_stroj|scena:1'},b:{t:'kombajn',obr:'foto:kombajn|emo:🚜'},proc:'Místo koní a žacího stroje dnes jezdí kombajn.'},
      {id:'mlyn',a:{t:'vodní mlýn s kolem',obr:'foto:vodni_mlyn|scena:2'},b:{t:'moderní mlýn se stroji',obr:'foto:moderni_mlyn|emo:🏭'},proc:'Dnes mouku melou stroje na elektřinu.'},
      {id:'hnet',a:{t:'pekař míchá těsto v díži',obr:'scena:3'},b:{t:'hnětací stroj',obr:'foto:hnetac|emo:⚙️'},proc:'Těsto dnes hněte stroj.'},
      {id:'pec',a:{t:'pec, do které se sází lopatou',obr:'scena:5'},b:{t:'velká pec a pás s chleby',obr:'foto:linka|emo:🏭'},proc:'Dnes jezdí chleby po pásu a pečou se ve velkých pecích.'}]},
    {typ:'quiz',cast:'Stroje',obr:'foto:linka|emo:⚙️',q:'Kdo dnes dělá většinu práce ve mlýně a v pekárně?',ok:'stroje',ne:['koně','mlynářovy děti'],proc:'Stroje – proto je dnes chleba v každém obchodě.'},
    {typ:'serie',cast:'Dřív, nebo dnes?',zadani:'Dřív, nebo dnes?',opts:['dřív','dnes'],fix:true,barvy:['#8a4b1f','#2f7fc1'],nahodne:true,konec:'Poznáš staré i nové!',items:[
      {q:'kombajn',ok:'dnes',proc:'Kombajn je dnešní stroj.'},{q:'cepy na mlácení',ok:'dřív',proc:'Cepy se používaly dřív.'},
      {q:'mlýnské kolo na vodu',ok:'dřív',proc:'Vodní kolo poháněla voda – dřív.'},{q:'pás, po kterém jedou stovky chlebů',ok:'dnes',proc:'Dnešní pekárna má pás.'},
      {q:'ruční mlýnek s klikou',ok:'dřív',proc:'Ruční mlýnek – dřív.'},{q:'hnětací stroj',ok:'dnes',proc:'Hnětací stroj – dnes.'},{q:'koně táhnou žací stroj',ok:'dřív',proc:'Koně pomáhali dřív.'}]}]},

  {id:'pekarna',sk:'uc',title:'V pekárně',desc:'Druhy pečiva a obsluha zákazníků',barva:'#e67e22',ik:'pekarna',pecivo:'houska',kroky:()=>[
    {typ:'serie',cast:'Druhy pečiva',zadani:'Co je to za pečivo?',pod:'Úkol z učebnice: vyjmenuj další druhy pečiva.',konec:'Znáš pečivo jako pekařka!',
      items:shuffle(PECIVO).slice(0,8).map(p=>({q:'Co je to?',obr:'pec:'+p,ok:K.PEC_JM[p],opts:[K.PEC_JM[p],...shuffle(PECIVO.filter(x=>x!==p)).slice(0,2).map(x=>K.PEC_JM[x])],proc:PEC_POPIS[p]}))},
    {typ:'obchod',cast:'Prodávej',zadani:'Prodávej v pekárně',pod:'Dej zákazníkovi do tašky přesně to, co chce, a podej mu ji.',konec:'Všichni zákazníci odcházejí spokojení!',
      zbozi:['rohlik','houska','veka','chleb','kolac','preclik','loupak','vanocka'],zakaznici:[
      {kdo:'👵',text:'Dobrý den, prosím dva rohlíky a jednu housku.',chce:{rohlik:2,houska:1}},
      {kdo:'👨',text:'Dobrý den, jeden chleba a tři preclíky, prosím.',chce:{chleb:1,preclik:3}},
      {kdo:'👧',text:'Ahoj! Já bych chtěla dva loupáky a jeden koláč.',chce:{loupak:2,kolac:1}},
      {kdo:'👴',text:'Prosím vás, jednu veku, čtyři rohlíky a jednu vánočku.',chce:{veka:1,rohlik:4,vanocka:1}}]},
    {typ:'kosiky',cast:'Slané a sladké',zadani:'Běžné, nebo sladké pečivo?',pod:'Ťukni na správný košík.',konec:'Rohlíky a housky ke svačině, koláče a vánočka na mlsání!',
      kose:[{id:'bez',t:'Běžné pečivo',pod:'k snídani a ke svačině',barva:'#8a4b1f'},{id:'sla',t:'Sladké pečivo',pod:'na mlsání',barva:'#d94a3a'}],
      items:[['rohlik','bez'],['houska','bez'],['veka','bez'],['bageta','bez'],['dalamanek','bez'],['preclik','bez'],['vanocka','sla'],['kolac','sla'],['loupak','sla']].map(([p,k])=>({obr:'pec:'+p,t:K.PEC_JM[p],kos:k,proc:PEC_POPIS[p]}))}]},

  {id:'etiketa',sk:'uc',title:'Co je v chlebu?',desc:'Přečti si složení na obalu chleba',barva:'#27ae60',ik:'etiketa',pecivo:'chleb',kroky:()=>[
    {typ:'quiz',cast:'Složení',text:'Na obalu baleného chleba je napsané <b>složení</b> – z čeho je chleba upečený. Nejvíc je v chlebu toho, co je ve složení napsané <b>první</b>.',obr:'pec:chleb',
      q:'Jak se jmenuje seznam toho, z čeho je chleba?',ok:'složení',ne:['cena','návod'],proc:'Složení – tam najdeš mouku i další přísady.'},
    {typ:'etiketa',cast:'Kmínový chléb',nazev:'Chléb kmínový',pod:'pšenično-žitný chléb',pec:'chleb',hmotnost:'500 g',
      slozeni:[{t:'pšeničná mouka',typ:'mouka'},{t:'žitná mouka',typ:'mouka'},{t:'voda',typ:'prisada'},{t:'žitný kvásek',typ:'prisada'},{t:'sůl',typ:'prisada'},{t:'kmín',typ:'prisada'}],
      faze:[{q:'Z jaké mouky je chleba upečený?',pod:'Ťukni na všechny druhy mouky ve složení.',typ:'mouka',cls:'ok',hotovo:'Je z pšeničné a žitné mouky. A co dalšího v něm je?',zle:'To není mouka. Hledej slovo „mouka“.'},
        {q:'Jaké další přísady obsahuje?',pod:'Ťukni na všechno ostatní ve složení.',typ:'prisada',cls:'ok2',zle:'Mouku už máš – teď hledej ostatní přísady.'}],
      konec:'Chleba je z pšeničné a žitné mouky. Další přísady: voda, kvásek, sůl a kmín.'},
    {typ:'etiketa',cast:'Chléb se semínky',nazev:'Celozrnný chléb',pod:'se semínky',pec:'dalamanek',hmotnost:'400 g',
      slozeni:[{t:'celozrnná pšeničná mouka',typ:'mouka'},{t:'voda',typ:'prisada'},{t:'žitná mouka',typ:'mouka'},{t:'slunečnicová semínka',typ:'prisada'},{t:'lněné semínko',typ:'prisada'},{t:'kvásek',typ:'prisada'},{t:'sůl',typ:'prisada'}],
      faze:[{q:'Z jaké mouky je tenhle chleba?',pod:'Ťukni na všechny druhy mouky.',typ:'mouka',cls:'ok',hotovo:'Celozrnná pšeničná a žitná mouka. A další přísady?',zle:'To není mouka.'},
        {q:'Jaké další přísady obsahuje?',pod:'Ťukni na všechno ostatní.',typ:'prisada',cls:'ok2',zle:'Mouku už máš – hledej ostatní přísady.'}],
      konec:'Tenhle chleba má navíc semínka – slunečnicová a lněná.'},
    {typ:'tip',cast:'Doma',emo:'🛒',nadpis:'Úkol z učebnice: najdi to doma',html:'<p>Podívej se doma nebo v obchodě na <b>balený chleba</b> a najdi na obalu <b>složení</b>.</p><ol><li>Z jaké <b>mouky</b> je upečený?</li><li>Jaké <b>další přísady</b> obsahuje?</li></ol><p>Zkus najít i chleba se semínky nebo s kmínem!</p>',konec:'Až budeš v obchodě, zahraj si na detektiva!'}]},

  {id:'pexeso',sk:'zab',title:'Pekařské pexeso',desc:'Najdi dvojice: obrázek a jeho jméno',barva:'#e3a92b',ik:'pexeso',pecivo:'loupak',kroky:()=>[
    {typ:'pexeso',cast:'Pexeso',zadani:'Pekařské pexeso',pod:'Najdi dvojice: obrázek a jeho jméno.',pary:[
      ...['rohlik','houska','vanocka','preclik'].map(p=>({id:p,obr:'pec:'+p,t:K.PEC_JM[p]})),
      ...['dize','osatka','lopata','kvasek'].map(p=>({id:p,obr:'ik:'+p,t:K.IK_JM[p]}))]}]},
  {id:'chytej',sk:'zab',title:'Chytej suroviny',desc:'Chytej, co patří do chleba – ponožku ne!',barva:'#2f7fc1',ik:'chytej',pecivo:'rohlik',kroky:()=>[
    {typ:'chytej',cast:'Chytačka',zadani:'Chytej suroviny do chleba',pod:'Ťukni na všechno, co patří do chleba. Ponožky a kečup nech padat!',cil:10,konec:'Díže je plná – z toho bude dobrý chleba!',
      dobre:[['mouka','Mouka – základ chleba!','ik:psenicna'],['voda','Voda – ano!','ik:voda'],['sůl','Sůl – ano!','ik:sul'],['kmín','Kmín – ano!','ik:kmin'],['kvásek','Kvásek – ano!','ik:kvasek'],['žitná mouka','Žitná mouka – ano!','ik:zitna']],
      spatne:[['ponožka','Ponožka do chleba nepatří! 😄','🧦'],['kečup','Kečup do chleba nepatří.','🥫'],['hřebík','Hřebík? Au!','🔩'],['bonbon','Bonbon do chleba nepatří.','🍬'],['mýdlo','Mýdlo? Fuj!','🧼']]}]},
  {id:'plakat',sk:'zab',title:'Plakát pekárny',desc:'Vyber pečivo na vlastní plakát',barva:'#c0392b',ik:'plakat',pecivo:'kolac',kroky:()=>[
    {typ:'plakat',cast:'Plakát',zadani:'Udělej plakát pekárny',pod:'Úkol z učebnice: obrázkový plakát pekárenských výrobků.',nadpis:'Naše pekárna',pecivo:PECIVO,konec:'Krásný plakát! Můžeš ho nakreslit i na papír do školy.'}]},

  {id:'zkouseni',sk:'zk',title:'Zkoušení u tabule',desc:'Otázky z učebnice – odpovídej nahlas',barva:'#2f4a3a',ik:'zkouseni',pecivo:'vanocka',kroky:()=>[{typ:'zkouseni',cast:'Zkoušení u tabule',n:8}]},
  {id:'test',sk:'zk',title:'Písemka',desc:'Doplň, co chybí – a dostaneš známku',barva:'#d94a3a',ik:'test',pecivo:'preclik',kroky:()=>[
    {typ:'test',cast:'Písemka',zahlavi:'Prvouka · Příběh chleba',casti:()=>[
      {nadpis:'Doplň příběh chleba',sloty:[
        S('V létě dozrály obilné klasy žita a ','pšenice','.',['pšenice','kukuřice','rýže'],'V létě dozrály klasy žita a pšenice.'),
        S('Hospodář vymlátí z klasů ','zrna',' a odveze je do mlýna.',['zrna','listy','kořeny'],'Hospodář vymlátí z klasů zrna.'),
        S('Ve mlýně mlynář umele ze zrní ','mouku','.',['mouku','těsto','chleba'],'Mlynář umele ze zrní mouku.'),
        S('Mouka v pytlích putuje do ','pekárny','.',['pekárny','mlýna','lesa'],'Mouka putuje do pekárny.'),
        S('Pekař smíchá mouku s vodou, solí, kmínem a ','kváskem','.',['kváskem','cukrem','mlékem'],'Do těsta patří i kvásek.'),
        S('Těsto v klidu a v ','teple',' vykyne.',['teple','zimě','lednici'],'Těsto kyne v klidu a v teple.'),
        S('Bochníky pekař uloží na další vykynutí do ','ošatky','.',['ošatky','pytle','mlýna'],'Bochníky kynou v ošatce.'),
        S('Ve vyhřáté ','peci',' bochníky chleba upeče.',['peci','díži','ošatce'],'Chleba se peče ve vyhřáté peci.')]},
      {nadpis:'Kdo to dělá?',sloty:[
        S('Sklízí obilí a mlátí zrna: ','hospodář','',['hospodář','mlynář','pekař'],'Obilí sklízí hospodář.'),
        S('Mele mouku: ','mlynář','',['hospodář','mlynář','pekař'],'Mouku mele mlynář.'),
        S('Peče chleba: ','pekař','',['hospodář','mlynář','pekař'],'Chleba peče pekař.')]},
      {nadpis:'Surovina, nebo náčiní?',sloty:[SN('mouka','surovina'),SN('ošatka','náčiní'),SN('kmín','surovina'),SN('díže','náčiní'),SN('kvásek','surovina'),SN('lopata','náčiní')]},
      {nadpis:'Doplň',sloty:[
        S('Mouku zkoumám zrakem, hmatem, čichem a ','sluchem','.',['sluchem','kolenem','vlasy'],'Mouku zkoumám i sluchem – zatřesu s ní v krabičce.'),
        S('Pekaři začínají zadělávat těsto kolem ','tří',' hodin ráno.',['tří','deseti','dvanácti'],'Pekaři začínají kolem tří hodin ráno.'),
        S('Dnes většinu práce ve mlýně a v pekárně zastanou ','stroje','.',['stroje','koně','děti'],'Dnes pracují hlavně stroje.'),
        S('Na obalu chleba hledám ','složení',' – z čeho je upečený.',['složení','cenu','návod'],'Ve složení je, z čeho je chleba.'),
        S('Těsto s kváskem kyne, protože kvasinky dělají ','bublinky','.',['bublinky','díry do stolu','hluk'],'Kvasinky dělají bublinky.')]}]}]},

  {id:'zajimavosti',sk:'navic',title:'Zajímavosti navíc',desc:'Přísloví, placky, chléb a sůl…',barva:'#b9801a',ik:'zajimavosti',pecivo:'vanocka',kroky:()=>[
    {typ:'fakta',cast:'Zajímavosti',zadani:'Zajímavosti o chlebu',pod:'Ťukni na kartičku a otoč ji.',konec:'Teď víš o chlebu víc než kdokoli ve třídě!',karty:[
      ['Kdo dřív přijde, ten dřív mele','Tohle přísloví je ze mlýna! Lidé dřív vozili obilí do mlýna a čekali, až na ně přijde řada. Kdo přišel první, tomu mlynář mlel první.','⏳','vodni_mlyn'],
      ['Bez práce nejsou koláče','Přísloví znamená: když chceš něco dobrého, musíš pro to něco udělat. Jako pekař, který vstává ve tři ráno!','🥧'],
      ['Chléb a sůl','Když k nám přijde vzácná návštěva, může dostat na uvítanou <b>chléb a sůl</b>. Znamená to: jsi u nás vítaný a hlad mít nebudeš.','🍞','chleb'],
      ['Nejstarší chleba','Lidé pekli placky z rozdrcených zrn už před více než <b>14 000 lety</b> – dřív, než začali obilí pěstovat na polích!','🏺'],
      ['Proč má chleba kůrku?','V horké peci povrch bochníku zezlátne a ztvrdne – vznikne křupavá <b>kůrka</b>. Uvnitř zůstane měkká <b>střída</b>.','🔥'],
      ['Patka','První a poslední kousek bochníku se jmenuje <b>patka</b>. Je na ní nejvíc kůrky – někdo ji miluje, někdo ne. A ty?','🔪'],
      ['To je voda na můj mlýn','Když se někomu něco hodí, říká: „To je voda na můj mlýn.“ Voda mlýnu přece pomáhá – točí kolem!','💧'],
      ['Jde to jako teplé rohlíky','Když se něco výborně prodává, říká se, že to jde <b>jako teplé rohlíky</b>. Čerstvé rohlíky chce totiž každý!','🥐','rohlik'],
      ['Větrný mlýn','Mlýny nepohání jen voda. <b>Větrný mlýn</b> má velké lopatky a točí je vítr. Pár jich u nás ještě stojí – jsou krásné na výlet.','🌬️'],
      ['Upeč chlebové placky','Úkol z učebnice! Smíchej 250 g mouky, špetku soli a asi 150 ml vlažné vody. Vypracuj těsto, rozděl ho na 6 kuliček a rozválej je. Placky opeč na suché pánvi z obou stran dozlatova – <b>u plotny vždycky s dospělým!</b>','🫓']]}]}
];

/* ---------- tahák ---------- */
function renderTahak(){
  $('#tahakC').innerHTML=`<button class="zavri" id="tahakX" aria-label="Zavřít">✕</button><h2>Tahák – příběh chleba</h2>
    <h3>Od zrnka ke chlebu</h3><ol class="kroky5">
      <li><b>Pole:</b> v létě dozrají klasy <b>žita a pšenice</b>. Žací stroj obilí sklidí, <b>hospodář</b> vymlátí zrna a odveze je do mlýna.</li>
      <li><b>Mlýn:</b> <b>mlynář</b> umele ze zrní <b>mouku</b> různé hrubosti. Mouka jde v pytlích do pekárny.</li>
      <li><b>Pekárna:</b> <b>pekař</b> smíchá pšeničnou a žitnou mouku s vodou, solí, kmínem a kváskem, vypracuje <b>těsto</b>. Těsto v klidu a v teple <b>vykyne</b>.</li>
      <li>Z těsta vypracuje <b>bochníky</b> a uloží je do <b>ošatek</b>, aby ještě vykynuly.</li>
      <li>Ve vyhřáté <b>peci</b> bochníky upeče.</li></ol>
    <h3>Suroviny a náčiní</h3><table class="vs"><tr><td>suroviny</td><td>pšeničná a žitná mouka, voda, sůl, kmín, kvásek</td></tr><tr><td>náčiní</td><td>díže, vařečka (míchadlo), ošatka, pec, lopata, váha</td></tr></table>
    <h3>Mouka</h3><table class="vs"><tr><td>hrubost</td><td>hladká (nejjemnější) – polohrubá – hrubá</td></tr><tr><td>smysly</td><td><b>zrak</b> (barva), <b>hmat</b> (jemná/zrnitá), <b>čich</b> (vůně), <b>sluch</b> (zatřesu s ní v uzavřené nádobě)</td></tr><tr><td>žitná</td><td>tmavší než pšeničná</td></tr></table>
    <h3>Kvásek</h3><p class="pozn" style="color:var(--ink);font-size:17px;margin-top:0">Kašička z mouky a vody s maličkými <b>kvasinkami</b>. Dělají bublinky – těsto <b>kyne</b>. Krmí se moukou a vodou.</p>
    <h3>Dřív a dnes</h3><table class="vs"><tr><td>dřív</td><td>kosa, žací stroj s koňmi, cepy, vodní mlýn, ruční mlýnek (30 minut na jeden chleba), hnětení rukama, pec a lopata</td></tr><tr><td>dnes</td><td>většinu práce dělají <b>stroje</b>: kombajn, moderní mlýn, hnětací stroj, pás a velká pec</td></tr></table>
    <h3>Pečivo</h3><p class="pozn" style="color:var(--ink);font-size:17px;margin-top:0">rohlík, houska, veka, bageta, chléb, dalamánek, preclík, loupák, koláč, vánočka…</p>
    <h3>Ještě si pamatuj</h3><table class="vs"><tr><td>3 hodiny ráno</td><td>pekaři začínají zadělávat těsto, aby bylo ráno čerstvé a křupavé pečivo</td></tr><tr><td>obal chleba</td><td>ve <b>složení</b> najdeš, z jaké mouky je a jaké další přísady obsahuje</td></tr></table>
    <p class="pozn">Podle Zorčiny učebnice prvouky – Řemesla a obchod, Příběh chleba (str. 12–13).</p>`;
  $('#tahakX').addEventListener('click',()=>{ $('#tahak').hidden=true; });
}

/* ---------- texty k nahrání (generátor nahrávek) ---------- */
/* vrací [klíč, text k přečtení]: klíč = text bez značek (podle něj se počítá jméno souboru), text = se zachovanými pauzami mezi body seznamu */
function hlasy(){ const out=new Map(), pridej=h=>out.set(bezTagu(h),h.replace(/<\/(li|p|h3)>/g,'. ').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').replace(/\.\s*\./g,'.').trim());
  EX.forEach(e=>e.kroky().forEach(k=>{ if(k.text) pridej(k.text); if(k.typ==='tip') pridej(k.html); if(k.typ==='obchod') k.zakaznici.forEach(z=>pridej(z.text)); }));
  ZKOUSENI.forEach(q=>pridej(q[0])); return [...out]; }

/* ---------- test: ?test&demo=… ukáže konkrétní obrazovku ---------- */
function testy(){ const demo=new URLSearchParams(location.search).get('demo');
  if(demo){ const s=document.createElement('style'); s.textContent='*,*::before,*::after{animation-duration:0s!important;animation-delay:0s!important;transition:none!important}'; document.head.appendChild(s); }
  const ix=id=>EX.findIndex(e=>e.id===id), jdi=(id,i)=>{ startEx(ix(id)); if(i){ st.i=i; renderKrok(); } };
  window.__chl={st:()=>st,startEx,dalsi,finale,renderKrok,R,EX,jdi,hlasy,ZKOUSENI};
  setTimeout(()=>{
    const m=/^([a-z]+?)(\d+)?$/.exec(demo||''); if(m&&ix(m[1])>=0) jdi(m[1],m[2]?+m[2]:0);
    if(demo==='tahak') $('#tahak').hidden=false;
    if(demo==='galerie') $('#galerie').hidden=false;
    if(demo==='finale'){ jdi('pribeh'); st.done=true; finale(); }
    if(demo==='domov'){ EX.slice(0,6).forEach(e=>store.hv[e.id]=3); store.zn.test=1; renderHome(); }
  },300);
}
