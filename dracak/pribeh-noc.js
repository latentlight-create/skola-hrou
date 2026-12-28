/* Velký příběh: Kdo ukradl noc. Zápis jako v pribehy1.js, navíc:
   kap {c,n,t} = titulní list kapitoly (v = kam dál); hl + ok = hlavolam a co se stane po vyřešení;
   u voleb: pam zapamatuj si, stopa do zápisníku, cast nalezená část, jen = jde vybrat jednou, kdyz (p,h) podmínka, zabav / vrat batoh, ztrata zlaťáků.
   Text i cíl volby můžou být funkce (p = paměť, h = hra). Konec = konec, doslov = co bylo s ostatními. */
'use strict';
Object.assign(D.veci,{caj:'čaj na spaní',zalud:'zlatý žalud'});
{ const vic=(p,...k)=>k.some(x=>p[x]), banda=p=>vic(p,'bolehlava','respekt','pravda','banda','mlaskal'), smir=p=>vic(p,'julinka','precteny'), pomoc=p=>['pTrol','pBanda','pHoubov','pVrba','pKoza','pJulinka'].filter(k=>p[k]).length;
const X={n:'Kdo ukradl noc',p:'Velký příběh: pět kapitol, stopy a hlavolamy',k:'dub',velky:1,barvy:['#2b3a6b','#fff8e3','#c8641a'],start:'k1',cil:'Najdi tmu, hvězdy a měsíc a vrať lesu noc.',casti:{tma:'tma',hvezdy:'hvězdy',mesic:'měsíc'},hlavolamu:6,
stopy:{kapky:'Kapky tmy vedou na tři strany. Zloděj noc rozdělil na kusy a schoval je.',kolecko:'Na místě činu leželo malé ozubené kolečko. Voní po oleji.',tikani:'Dub Vševěd slyšel tu noc tikání.',ptak:'Sleduje tě plechový pták s klíčkem v zádech.',backora:'Zloděj chodí v bačkorách.',hodiny:'Všechny hodiny v Houbově se zastavily ve stejnou chvíli.',sklenice:'Malý trol si koupil obří sklenici od okurek. Bez okurek.',dopis:'Pošta pro dědu: „Věž nad lesem.“ Písmo je dětské.',trezor:'Loupežníci mají hvězdy v trezoru.',pan:'Tmu dal trolovi starý pán, který tikal a byl hrozně smutný.',kufr:'Hvězdy donesl loupežníkům pán s kufříkem. Broukal si ukolébavku.',kod:'Kód trezoru je to, co ukazují hodiny.',zitra:'Heslo do věže je ZÍTRA.',strevicek:'Hodiny zastavil dětský střevíček zastrčený mezi kola.',kalendar:'V kalendáři ve věži někdo začmáral zítřek.',listek:'Zítra má odplout loď a na ní malá Julinka.',obrazek:'Na obrázku je děda, holčička a měsíc. „Každý večer.“'},
s:{
/* ---------- 1. kapitola ---------- */
k1:{k:'dub',kap:{c:1,n:'Les, který neumí usnout',t:'Před sto hodinami zmizela z lesa noc. Nikdo neví kam. A zrovna teď přicházíš ty.'},v:[['Vejít do lesa','a1']]},
a1:{k:'les',h:['veverka'],t:'Slunce stojí na nebi a ani se nehne. Veverka na větvi zívne, zamotá se jí hlava a padá rovnou na tebe!',v:[
 ['Chytit ji','a2',{pam:'veverka',r:'Žuch, máš ji v náručí. „Díky. Já jsem Čilka,“ zívne. „Sto hodin jsem nespala. Včera jsem si spletla oříšek s kamenem. Třikrát.“ A zůstane ti sedět na rameni.'}],
 ['Uskočit','a2',{r:'Žuch do mechu. „No to teda díky,“ zabručí veverka Čilka a mávne tlapkou k velkému dubu. „Běž za ním. Já si tady jen na chvilku poležím.“'}],
 ['{Z} ji chytí','a2',{zv:'leta',pam:'veverka',r:'{Z} ji chňapne ve vzduchu a položí ti ji do dlaní. „Ještě jednou!“ zaprosí veverka Čilka. Od té chvíle jde s tebou.'}]]},
a2:{k:'dub',t:'Dubu Vševědovi padá listí po hrstech. „Noc někdo ukradl a rozdělil na tři kusy,“ zašeptá. „Na tmu, hvězdy a měsíc. Bez noci nepřijde zítřek. A bez zítřka les padne únavou.“',v:[
 ['Slíbit, že všechny tři najdeš','a3',{pam:'slib',dej:'zalud',r:'Dub se usměje, až mu zapraská kůra. „Slib je víc než meč,“ řekne a pustí ti do dlaně zlatý žalud. „Až bude nejhůř, zatřes s ním.“'}],
 ['Zeptat se, kdo to udělal','a3',{stopa:'tikani',r:'„Neviděl jsem ho,“ vzpomíná dub. „Jen jsem slyšel tikání. Tik, tak, tik, tak. A pak už bylo pořád světlo.“'}],
 ['Zeptat se, co z toho budeš mít','a3',{mince:4,r:'Dub chvíli mlčí. Pak mu z dutiny vypadnou čtyři zlaťáky a jedna smutná ponožka. „Stačí to?“ zeptá se tiše. Trochu se stydíš.'}]]},
a3:{k:'misto',t:p=>p.a3v?'Zapisuješ si to do zápisníku. Co prozkoumáš teď?':'Tady byla noc viděna naposled. Tráva je ještě studená a plná stop. Co prozkoumáš jako první?',v:[
 ['Černé kapky v trávě','a3',{jen:1,pam:'a3v',stopa:'kapky',r:'V kapkách svítí malinké hvězdy. To není inkoust, to je noc! A kapky vedou na tři různé strany. Zloděj musel být někdo hodně pečlivý.'}],
 ['Něco lesklého u pařezu','a3',{jen:1,pam:'a3v',stopa:'kolecko',r:'Malinké ozubené kolečko! Voní po oleji a je krásně vyleštěné. Takové se v lese samo neurodí.'}],
 ['Divný pták na větvi','a3',{jen:1,pam:'a3v',stopa:'ptak',r:'Pták je celý z plechu a v zádech má klíček. „Kuku,“ řekne, cvakne očima, jako když tě vyfotí, a odletí.'}],
 ['{Z} očichá trávu','a3',{jen:1,zv:'cich',pam:'a3v',stopa:'backora',mince:2,r:'{Z} vyčenichá dva zlaťáky a otisk bačkory. Bačkory! Kdo proboha chodí krást noc v bačkorách?'}],
 ['To stačí, jdu po stopách','a4',{kdyz:p=>p.a3v}]]},
a4:{k:'rozcesti',t:'Kapky vedou na tři strany. Vlevo je městečko Houbov, rovně řeka a vpravo houština s cedulí: „Zkratka! Úplně bezpečná! Podepsáni: ne loupežníci.“',v:[
 ['Do Houbova','a5'],['Rovně k řece','b0'],['Zkratkou přes houštinu','s1',{pam:'sklep'}],
 ['Zeptat se veverky','a4',{jen:1,kdyz:p=>p.veverka,r:'„V Houbově jim prý stojí hodiny,“ zívne Čilka. „A v houštině určitě nejsou loupežníci. Je to tam přece napsané.“ Pak se zamyslí. „Počkat.“'}]]},
a5:{k:'houbov',h:['starostka'],t:'V Houbově stojí kašna i hodiny. „Kdyby tekla voda, uvařím celému městečku čaj na spaní,“ kývá se starostka Bedla. „Jenže trubky někdo přeházel. Nejspíš já. Ze spaní.“',hl:'trubky',
 ok:['a6',{pam:'bedla',dej:'caj',r:'Voda vytryskne a celé Houbovo tleská klobouky. Bedla ti nalije termosku čaje na spaní. „Po jednom hrnku usne i slon. Po dvou i paní učitelka.“'}],v:[
 ['Uvařit čaj z rosy a bylinek','a6',{post:['carodejnice','bylinarka'],pam:'bedla',dej:'caj',r:'Kašnu nepotřebuješ. Nasbíráš rosu, meduňku a tři šustivé lístky. Půl městečka usne už z té vůně a Bedla ti nalije termosku na cestu.'}],
 ['Opravit to po svém','a6',{post:['selka','kovarka'],pam:'bedla',dej:'caj',r:'Dvakrát praštíš, jednou zatočíš a teče to. „Zlaté ruce!“ volá Bedla a dá ti termosku čaje na spaní.'}],
 ['Nechat kašnu být a ptát se dál','a6',{r:'Bedla mávne rukou a usne vestoje. Ještě ze spaní ale řekne: „Podívejte se na hodiny. To je to hlavní.“'}]]},
a6:{k:'houbov',h:['kukacka'],t:'Rozhlédneš se. Hodiny na věži, na hospodě i na zápěstí pana hřiba ukazují úplně stejný čas. A na střeše sedí plechový pták a zírá na tebe.',v:[
 ['Překreslit si hodiny do zápisníku','b0',{stopa:'hodiny',r:'Všechny se zastavily ve chvíli, kdy zmizela noc. Kdo umí zastavit všechny hodiny najednou?'}],
 ['Hodit po ptákovi botu','b0',{stopa:'ptak',r:'Trefa! Pták zaskřípe „kuku“, upustí šroubek a odletí směrem k věži na kopci. Botu sis pak musela jít vylovit do kašny.'}],
 ['Zeptat se na malého trola','b0',{stopa:'sklenice',r:'„Ten? Koupil si u nás největší sklenici od okurek,“ řekne prodavačka. „Ale okurky nechtěl. To mi přišlo divné. Kdo by nechtěl okurky?“'}]]},
/* průšvih: loupežnický sklep */
s1:{k:'houstina',h:['bolehlava','drat'],t:'Zkratka je opravdu krátká. Po deseti krocích tě chytí síť a visíš ze stromu jako hruška. „Ha!“ zaraduje se loupežnice Bolehlava. „Já věděla, že ta cedule zabere!“',v:[
 ['Slušně pozdravit','s2',{pam:'slusna',zabav:1,r:'„Dobrý den, máte to tu pěkné.“ Loupežníci se po sobě podívají. Takhle hezky na ně nikdo nemluvil od školky. Do sklepa musíš taky, ale dostaneš polštář.'}],
 ['Kousat a kopat','s2',{zabav:1,r:'Kousneš Dlouhého Dráta do nosu. Jenže loupežníci sto hodin nespali, a tak se všichni rozbrečí. Do sklepa musíš stejně, a bez polštáře.'}],
 ['Zaplatit, ať tě pustí',(p,h)=>h.kap===1?'b0':'c2',{cena:5,pam:'zaplat',r:'Bolehlava počítá zlaťáky a dvakrát u toho usne. „Zákazník je náš pán! Přijďte zas!“ volá za tebou a mává kapesníkem.'}]]},
s2:{k:'zalar',h:['postak'],t:'Sklep je plný ukradených budíků a ani jeden netiká. Batoh ti vzali. V rohu sedí pošťák Vrba. „Taky jste té ceduli věřila?“ povzdechne si. „A já mám u sebe tak důležitý dopis!“',v:[
 ['Nabídnout, že dopis doručíš','s3',{kdyz:p=>!p.dopis,pam:'dopis',stopa:'dopis',r:'Vrba ti podá zmačkanou obálku: „Pro dědu, Věž nad lesem.“ „Je od malé holky. Slíbil jsem jí, že dorazí včas,“ řekne a utře si oko čepicí.'}],
 ['Zeptat se, jak se dostat ven','s2',{jen:1,r:'„Mříž má starý zámek, hlídač Mlaskal má velký hlad a okénko je malé,“ počítá Vrba na prstech. „A já jsem na všechno moc velký pošťák.“'}],
 ['Začít hned utíkat','s3']]},
s3:{k:'zalar',h:['mlaskal'],t:'U mříže hlídá loupežník Mlaskal. Kouká na tebe hladově, jako na rohlík. Jak se odsud dostaneš?',do:'s4',moci:{
 kouzla:['Proměnit mříž v něco měkkého','Z mříže jsou pendreky! Projdeš skrz a jeden si vezmeš na cestu.'],rostliny:['Zavolat kořeny','Kořeny roztáhnou mříž, jako když někdo zívá. Proklouzneš ven.'],kamen:['Domluvit se zdí','Zeď udělá krok stranou. „Prosím, až po vás,“ zaskřípe zdvořile.'],myslenky:['Zjistit, kde je klíč','Mlaskal na klíč myslí, protože na něm sedí a tlačí ho. Poprosíš ho, ať si poposedne, a klíč je tvůj.'],zrcadlo:['Projít louží na podlaze','Ve sklepě kape. Vkročíš do louže pod oknem a vystoupíš z louže za dveřmi.'],nevid:['Zmizet','„Utekla!“ zařve Mlaskal, otevře mříž a běží tě hledat. Ty v klidu vyjdeš za ním.'],cas:['Zastavit čas','Mlaskal ztuhne s otevřenou pusou. Vezmeš mu od pasu klíč a místo něj tam pověsíš rohlík.'],pocasi:['Pustit dovnitř průvan','Průvan zaklapne jedny dveře a druhé otevře. Ta mříž patřila k těm druhým.']},v:[
 ['Vyprávět mu o svíčkové','s4',{r:'U brusinek mu ukápne slza. U šestého knedlíku otevře mříž a jde se podívat, jestli náhodou není v kuchyni.'}],
 ['Přidat se naoko k loupežníkům','s4',{kdyz:p=>!p.banda,pam:'banda',r:'„Chci být loupežnice!“ Bolehlava je dojatá. Dostaneš šátek, loupežnické jméno Bouřka a první úkol: do oběda nic neukrást.'}],
 ['{Z} přinese klíč','s4',{zv:'mala',r:'{Z} proleze mezi mřížemi, vyšplhá Mlaskalovi po noze a vrátí se s klíčem. A s kouskem klobásy.'}],
 ['Otevřít zámek vlásenkou','s4',{post:['zlodejka','piratka'],r:'Cvak. „To bylo tři vteřiny,“ hlesne pošťák. „Já tu sedím čtvrtý den.“'}]]},
s4:{k:'doupe',t:'Jsi venku! Na stole leží tvůj batoh a vedle něj klobása. Za dveřmi se hádají loupežníci: „Hvězdy jsou v trezoru a v trezoru zůstanou!“ Hvězdy! To je ono!',v:[
 ['Vzít batoh a zmizet',(p,h)=>h.kap===1?'b0':'c2',{vrat:1,stopa:'trezor',r:'Batoh je celý, jen o jednu svačinu lehčí. A ty teď víš, kde hledat hvězdy.'}],
 ['Přistrčit Mlaskalovi klobásu',(p,h)=>h.kap===1?'b0':'c2',{vrat:1,stopa:'trezor',pam:'mlaskal',r:'Vezmeš si batoh a klobásu posuneš až k mříži. S kytičkou. Loupežníci si pamatují málo věcí, ale kdo jim dal najíst, na toho nezapomenou.'}],
 ['Osvobodit i pošťáka',(p,h)=>h.kap===1?'b0':'c2',{vrat:1,stopa:'trezor',pam:'vrba',r:'Vrba běží jako o závod. „Kdybyste cokoli potřebovala doručit, klidně i sebe, zavolejte!“ volá a mizí mezi stromy.'}]]},
/* ---------- 2. kapitola ---------- */
b0:{k:'reka',kap:{c:2,n:'Trol, který se bojí tmy',t:'Kapky tmy vedou přes řeku. A za řekou někdo tiše popotahuje.'},v:[['Jít za tím zvukem','b1']]},
b1:{k:'reka',h:['brehari'],t:'Převozník usnul v rákosí. Na břehu čekají zvířata a hlávka zelí. „Do loďky se nás moc nevejde,“ řekne koza. „A s tím vlkem mě tu samotnou nenecháš! Ani zelí se mnou. Znám se.“',hl:'prevoz',
 ok:['b2',{pam:'koza',r:'Všichni jsou na druhém břehu a nikdo nikoho nesnědl. „Klobouk dolů,“ řekne koza. „Kdybys někdy potřebovala něco rozrazit rohama, stačí zavolat.“'}],do:'b2',moci:{
 kouzla:['Vyčarovat velkou loď','Z listu je loď jako pro krále. Všichni nastoupí a chovají se jako na plese.'],rostliny:['Položit přes řeku lekníny','Z vody vyrostou lekníny velké jako stoly. Přejdete po nich, jen zelí jde radši pomalu.'],kamen:['Postavit brod','Z řeky se vynoří kameny jeden za druhým. Vlk je přeskáče první a ani se neohlédne.'],myslenky:['Přečíst jim myšlenky','Vlk myslí na pudink, koza na vlka a zelí na nic. Domluvíš je, vezmete se za ruce a přebrodíte to spolu.'],zrcadlo:['Projít hladinou','Hladina je jako zrcadlo. Vkročíš na jednom břehu, vystoupíš na druhém a ani si nenamočíš boty.'],nevid:['Odplout neviditelná','Loďka jede zdánlivě sama. Vlk zezelená, koza zbledne a zelí je zelené pořád.'],cas:['Zastavit řeku','Vlny ztuhnou jako bublanina. Přejdeš po nich a na druhé straně řeku zase pustíš. Šplouch.'],pocasi:['Přivolat na minutku mráz','Řeka zamrzne a všichni po ní přeběhnou. Vlk dokonce s piruetou.']},v:[
 ['Přebrodit řeku pěšky','b2',{ztrata:2,r:'Voda ti sahá po kolena, pak po pás a pak ti přes hlavu přeleze rak. Na druhém břehu z tebe kape a řeka si nechala dva tvoje zlaťáky.'}],
 ['Přeplavat na {Zu}','b2',{zv:'jizda',r:'{Z} rozrazí vodu jako parník. Rybičky mávají a ty máš mokré jen podpatky.'}]]},
b2:{k:'trolidum',h:['trolmama'],t:'Před domkem sedí trolí máma a pláče, až se z toho dělá kaluž. „Můj Bubla je sto hodin zavřený ve sklepě,“ vzlyká. „Objímá nějakou sklenici a prý už nikdy nepůjde ven.“',v:[
 ['Utěšit ji','b3',{pam:'mama',r:'Sedneš si k ní a podáš jí lopuch místo kapesníku. Vysmrká se tak, že spadne plot. „Zkus to s ním. Ale ne silou, prosím tě,“ řekne.'}],
 ['Uvařit jí čaj na spaní','b3',{vec:'caj',ber:'caj',pam:'mama',r:'Máma si lokne a usne dřív, než dopije. Poprvé po sto hodinách. Přikryješ ji ubrusem a po špičkách jdeš do sklepa.'}],
 ['Proplížit se kolem ní','b3',{r:'Skoro se to povede. Pak šlápneš na hlídacího ježka. „Au,“ řekne ježek. „Au,“ řekneš ty. Trolí máma jen mávne rukou: „Běž, běž.“'}]]},
b3:{k:'sklep',h:['trol'],t:p=>p.ptala?'Bubla si utře nos o sklenici a kouká na tebe. Tma se v ní převaluje jako kočka v košíku.':'Malý trol Bubla objímá sklenici a v ní se převaluje celá tma. „Dal mi ji jeden pán,“ fňukne. „Prý když ji budu hlídat, nikdy už nebudu muset spát potmě.“',v:[
 ['Vyptat se na toho pána','b3',{jen:1,pam:'ptala',stopa:'pan',r:'„Byl starý, měl bačkory a v kapse mu tikalo,“ vzpomíná Bubla. „A byl smutnější než já. To jsem ještě neviděl.“'}],
 ['Zeptat se, proč se tmy bojí','b4',{r:'„Ve tmě není vidět, jestli tam někdo je,“ zašeptá Bubla. „A taky není vidět, jestli tam někdo není.“ To je vlastně pravda.'}],
 ['Vytrhnout mu sklenici','t1']]},
b4:{k:'sklep',h:['trol'],t:'Bubla kouká střídavě na tebe a na sklenici. Kdyby ti tmu dal sám, bylo by to nejlepší. Jak ho přesvědčíš?',v:[
 ['Slíbit mu světlo, které nezhasne','b5',{pam:'sliblampa',cast:'tma',r:'„Čestné slovo?“ „Čestné slovo.“ Bubla ti podá sklenici oběma rukama. Slib si zapíšeš do zápisníku. Na takové se nezapomíná.'}],
 ['Dát mu svoji lucernu','b5',{vec:'lucerna',ber:'lucerna',pam:'lampa',cast:'tma',r:'Bubla rozsvítí. Zhasne. Rozsvítí. „Teď rozhoduju já, kdy je tma!“ zajásá a sklenici ti podá.'}],
 ['Poslouchat s ním tmu','b5',{pam:'statecny',cast:'tma',r:'Zavřete oči. Slyšíte kapku, ježka a mámu, jak si venku brouká. „Ona tam je, i když ji nevidím,“ vydechne Bubla. A tmu ti dá.'}],
 ['Zahrát mu na flétnu','b5',{vec:'fletna',pam:'statecny',cast:'tma',r:'Hraješ a Bubla zjistí, že po tmě je hudba hlasitější. Zavře oči sám od sebe. Pak ti podá sklenici: „Půjč si ji. Já už ji slyším i bez ní.“'}],
 ['Zjistit, čeho se bojí nejvíc','b5',{moc:'myslenky',pam:'statecny',cast:'tma',r:'Nebojí se příšer. Bojí se, že ve tmě zůstane sám. Slíbíš mu, že na něj budeš z kopce mávat, i když to neuvidí. To mu stačí.'}]]},
t1:{k:'tma',t:'Sklenice ti vyklouzne, víčko odskočí a tma se rozlije po celém sklepě. Nevidíš si ani na nos. Někde brečí Bubla, někde cinká sklo a někde něco funí.',v:[
 ['Jít za brekem','t2',{pam:'omluva',r:'Nahmatáš malou trolí ruku a omluvíš se. „Já se bojím,“ řekne Bubla. „Já taky,“ přiznáš se. Ve dvou je to hned o půlku menší tma.'}],
 ['Jít za cinkáním','t2',{r:'Cink, máš sklenici! Taky polici, hrábě a kbelík. Kbelík hlavně, ten máš na noze.'}],
 ['Jít za funěním','t2',{r:'Funí hlídací ježek. „Jestli hledáte sklenici, je za vámi,“ zabručí. „Jestli hledáte mě, gratuluju.“'}]]},
t2:{k:'tma',h:['sklenice'],t:'Teď dostat tmu zpátky do sklenice! Už teče pode dveřmi a za chvilku bude v řece.',v:[
 ['Přilákat ji ještě větší tmou','b5',{cast:'tma',r:'Ucpeš i poslední škvírku světla a řekneš: „Tady je tma ještě tmavší.“ Tma je zvědavá, vklouzne do sklenice a cvak, víčko!'}],
 ['Poprosit Bublu, ať ji zavolá','b5',{kdyz:p=>p.omluva,pam:'statecny',cast:'tma',r:'„Tmo, domů!“ zavolá Bubla přísně jako jeho máma. A tma poslechne! Bubla vypadá, jako by o půl metru vyrostl. Sklenici ti podá sám.'}],
 ['Nabrat ji do pláště','b5',{vec:'plast',cast:'tma',r:'Mácháš pláštěm jako sítí na motýly. Tma je do něj zamotaná jako prádlo a ty ji vyždímáš zpátky do sklenice.'}],
 ['Zametat ji koštětem','b5',{cast:'tma',ztrata:1,r:'Zametáš tmu do sklenice a s ní i prach, pavouka a jeden svůj zlaťák. Pavouk je tam prý spokojený.'}]]},
b5:{k:'trolidum',h:['trolik'],t:'Máš tmu! Je těžší, než vypadá, a studí. Vtom se z lesa ozve rána. První strom padl únavou. Musíš si pospíšit.',v:[
 ['Zeptat se Bubly na hvězdy','c0',{stopa:'kufr',r:'„Ten pán šel potom k loupežníkům,“ vzpomene si Bubla. „V kufříku mu to cinkalo a svítilo. A broukal si u toho ukolébavku.“'}],
 ['Běžet podepřít ten strom','c0',{pam:'strom',mince:3,r:'Zapřeš se zády a strom se narovná. „Promiň, já si jen na vteřinku zdřímnul,“ zívne a vytřepe ti z koruny tři zlaťáky. Kapky dál vedou k loupežníkům.'}],
 ['{Z} obhlédne okolí','c0',{zv:'leta',stopa:'trezor',r:'{Z} se vrátí celá od sazí. Ve starém mlýně loupežníků něco svítí z komína. Stříbrně!'}]]},
/* ---------- 3. kapitola ---------- */
c0:{k:'houstina',kap:{c:3,n:'Loupežnický trezor',t:'Tma je v batohu. Hvězdy má banda loupežnice Bolehlavy. A pozor, loupežníci, kteří sto hodin nespali, jsou nevypočitatelní.'},v:[['Vydat se k doupěti','c1']]},
c1:{k:'houstina',t:p=>p.banda?'Stojíš před starým mlýnem, kde bydlí loupežníci. „Heslo, Bouřko!“ zavolá Dlouhý Drát z okna. Ty jsi přece jejich nová loupežnice!':'Starý mlýn, kde bydlí loupežníci, je hned za houštinou. Na cestě přibyla nová cedule: „Tudy určitě NE, nic tu nemáme!“ Jak se tam dostaneš?',v:[
 ['Říct heslo: „Klobása!“','c2',{kdyz:p=>p.banda,r:'„Správně!“ Heslo sice nikdo nikdy nevymyslel, ale klobása je u loupežníků vždycky správně.'}],
 ['Převléct se za loupežnici','c2',{kdyz:p=>!p.banda,pam:'banda',r:'Saze na tváře, šátek na nos a zlý pohled. „Jsem Bouřka, nová,“ zabručíš. Bolehlava tě obejme. „Konečně ženská do party!“'}],
 ['Vlézt dovnitř komínem','c2',{r:'Spadneš komínem rovnou do hrnce s kaší. Naštěstí byla studená. Naneštěstí byla včerejší. Loupežníci si myslí, že patříš k večeři.'}],
 ['Jít po té bezpečné zkratce','s1',{kdyz:p=>!p.sklep,pam:'sklep',r:'Cedule sice nově říká „vážně bezpečná“, ale je tam připsáno drobným písmem něco, co nestihneš dočíst.'}]]},
c2:{k:'doupe',h:['banda'],t:'Loupežníci sedí u stolu a hádají se, kdo víc nespal. „Já bez noci neusnu,“ kňourá Bolehlava a kruhy pod očima má až na bradě. Za ní stojí obrovský trezor. Jak se k němu dostaneš?',v:[
 ['Porozhlédnout se po doupěti','c2',{jen:1,stopa:'kod',r:'Na zdi visí hodiny. Stojí, jako všechny. Na trezoru je lístek: „Kód = co ukazujou hodiny. Stejně se nehnou. B.“ To je buď hloupé, nebo geniální.'}],
 ['Vytáhnout zpod lavice poštovní brašnu','c2',{jen:1,kdyz:p=>!p.dopis,pam:'dopis',stopa:'dopis',r:'V brašně je jediný dopis: „Pro dědu, Věž nad lesem.“ Písmo je dětské a v rohu je namalovaný měsíc. Tohle se musí doručit!'}],
 ['Zazpívat jim ukolébavku','c3',{pam:'spi',r:'Dlouhý Drát usne první, vsedě a se lžící v puse. Pak Mlaskal. Bolehlava se drží stolu. „Já… ne…spím,“ řekne a chrápe.'}],
 ['Nalít jim čaj na spaní','c3',{vec:'caj',ber:'caj',pam:'spi',r:'Každému jeden hrnek. Za minutu chrápe celý mlýn, i mlýnské kolo. Bolehlava si ve spánku cucá palec. Nikomu to neprozradíš.'}],
 ['Vyzvat Bolehlavu na souboj v nezívání','c3',{pam:'respekt',r:'Koukáte si do očí. Minuta. Dvě. Pak Bolehlava zívne tak, že spolkne mouchu. „Vyhrálas čestně,“ uzná. „Na trezor se podívat můžeš. Jestli ho otevřeš.“'}],
 ['Říct jim pravdu o lese','c3',{pam:'pravda',r:'„Bez noci nepřijde zítřek. Takže už nikdy nebude snídaně.“ Mlaskal vykřikne hrůzou. Bolehlava zbledne: „Tak si je vezmi! Jenže já… já hodiny neumím. Kód nevím.“'}],
 ['Rozdělit se s nimi o chleba','c3',{vec:'chleba',ber:'chleba',pam:'mlaskal',r:'Mlaskal ukousne, zavře oči a po tváři mu teče slza. „Tohle není ukradené,“ pozná hned. „To chutná jinak.“ K trezoru tě pustí bez řečí.'}]]},
c3:{k:'doupe',h:p=>p.spi?['trezor','spici']:['trezor'],t:'Trezor je větší než ty a má kolečka s čísly. Na dvířkách je lístek od Bolehlavy: „Kód = co ukazujou hodiny.“',hl:'kod',
 ok:['c4',{r:'Cvak, cvak, vrrr. Dvířka se otevřou a celý mlýn zalije stříbrné světlo. Hvězdy jsou ve sklenicích od marmelády a na každé je cedulka „NEŽRAT“.'}],do:'c4',moci:{
 kouzla:['Okouzlit zámek','Zašeptáš trezoru pohádku o otevřených dveřích. Dojme ho to a otevře se.'],rostliny:['Poslat dovnitř kořínek','Kořínek vleze škvírou do zámku, chvíli tam šátrá a cvak. Dokonce po sobě zamete.'],kamen:['Poručit železu','Železo je jen kámen, který chodil do školy. Poručíš mu a dvířka se otevřou.'],myslenky:['Přečíst trezoru myšlenky','Trezor si svůj kód pořád dokola opakuje, aby ho nezapomněl. Stačí poslouchat.'],zrcadlo:['Projít lesklými dvířky','Dvířka se lesknou jako zrcadlo. Vkročíš dovnitř a otevřeš si zevnitř.'],nevid:['Zneviditelnit dvířka','Dvířka jsou pořád tam, ale ne moc. Zámek nahmatáš zevnitř i poslepu.'],cas:['Zastavit čas','Čas stojí, ty ne. V klidu vyzkoušíš všechna čísla a nikdo nestihne ani mrknout.'],pocasi:['Nechat zámek zmrznout','Zámek zmrzne, křupne a dvířka se otevřou. Zevnitř se ozve tiché „brr“.']},v:[
 ['Zavolat kozu','c4',{kdyz:p=>p.koza,r:'Koza se rozběhne, skloní rohy a BUM. Dvířka odletí až do kuchyně. „Říkala jsem, stačí zavolat,“ řekne skromně.'}],
 ['Vzít to kladivem','c4',{vec:'kladivo',r:'Bum! Bum! Bum! Dvířka povolí. Teď už sice i sousedi vědí, co děláš, ale hvězdy svítí jako blázen.'}],
 ['Otevřít ho podle sluchu','c4',{post:['zlodejka','piratka'],r:'Přiložíš ucho, zavřeš oči a točíš. Cvak… cvak… cvak. Zámek ti sám řekne všechno, co potřebuješ.'}],
 ['Zkoušet všechna čísla po řadě','c4',{r:'Zkoušíš, zkoušíš a zkoušíš. Trvá to tak dlouho, že se Mlaskal stihne třikrát najíst a jednou zamilovat. Ale nakonec to cvakne!'}]]},
c4:{k:'doupe',h:['sklenicky'],t:'Jedna hvězda je falešná! Místo světla má uvnitř zvonek na poplach a je o chlup těžší než ostatní. Loupežníci nejsou tak hloupí, jak vypadají.',hl:'vahy',
 ok:['c7',{cast:'hvezdy',r:'Falešnou necháš ležet a ostatní sesypeš do batohu. Cinkají jako rolničky na saních. Poplach nikdo nespustil.'}],v:[
 ['Vzít všechny a utéct','c5',{cast:'hvezdy',r:'CRRRRR! Falešná hvězda zvoní tak, že poskakuje i mlýnské kolo. „ZLODĚJKA!“ zařve Bolehlava. Zrovna ona.'}],
 ['Zeptat se Bolehlavy','c7',{kdyz:p=>p.pravda||p.respekt,cast:'hvezdy',pam:'bolehlava',r:'„Tu falešnou jsem dělala sama,“ pochlubí se a vyndá ji z řady. „A až tu noc pověsíš, pozvi nás. Strašně rádi bychom se vyspali.“'}],
 ['{Z} pozná falešnou','c7',{zv:'cich',cast:'hvezdy',r:'Pravé hvězdy voní po mrazu. Jedna voní po klobáse. {Z} si před ni sedne a zavrčí. Jasná věc.'}],
 ['Poznat hvězdy podle jména','c7',{post:['princezna','hvezdarka'],cast:'hvezdy',r:'Tohle je Vega, tohle Severka, tohle Kapella… a tohle je zvonek od kola. Ten necháš ležet.'}]]},
c5:{k:'houstina',h:['banda'],t:'Utíkáš a za tebou dupou tři loupežníci. Před tebou je starý most, dutý strom a bažina s cedulí „Opravdu NE“. Rychle!',v:[
 ['Přes starý most','c7',{pam:'nastvani',r:'Most pod tebou drží, pod Drátem praská a pod Mlaskalem to vzdá. Žbluňk! Loupežníci plavou a nadávají bublinami.'}],
 ['Schovat se do dutého stromu','c7',{pam:'nastvani',r:'Loupežníci proběhnou kolem. Ve stromě už ale někdo je. „Obsazeno,“ zívne sova v županu a udělá ti místo.'}],
 ['Zastavit se a promluvit s Mlaskalem','c7',{kdyz:p=>p.mlaskal,r:'„Počkat, to je ta, co mi dala najíst!“ Mlaskal se postaví ostatním do cesty. „Jen přes moje břicho.“ A přes to se ještě nikdo nedostal.'}],
 ['Vycenit zuby a zavrčet','c7',{post:['jezdkyne','vlkodlacka'],pam:'respekt',r:'Loupežníci zabrzdí tak prudce, že do sebe narazí jako domino. „Hezké zuby,“ hlesne Bolehlava uznale. „Tak si ty hvězdy nech.“'}],
 ['Skočit do bažiny','c_bazina']]},
c_bazina:{k:'houstina',konec:'smrt',n:'Opravdu NE',t:'Na ceduli stálo „Opravdu NE“ a cedule měla pravdu. Bublá to, mlaská to a pak už jen bub. Naštěstí si kniha pamatuje, kde začala kapitola.'},
c7:{k:'kopec',t:p=>vic(p,'v1','v2','v3')?'Listuješ zápisníkem ještě jednou. Co mají všechny stopy společného? Kdo ukradl noc?':'Máš tmu i hvězdy! Zbývá měsíc. Z kopce vidíš, jak stromy jeden po druhém klesají k zemi. Otevřeš zápisník a přemýšlíš. Kdo ukradl noc?',v:[
 ['Loupežnice Bolehlava','c7',{jen:1,pam:'v1',r:'Bolehlava? Ta neumí ani hodiny, natož je zastavit. Hvězdy jí někdo donesl, aby je dobře zamkla. Přemýšlej dál.'}],
 ['Trolí máma','c7',{jen:1,pam:'v2',r:'Ta by dala všechno za to, aby se její Bubla vyspal. A nosí holínky, ne bačkory. Zkus to ještě jednou.'}],
 ['Starostka Bedla','c7',{jen:1,pam:'v3',r:'Bedla by neukradla ani oříšek. Usnula by s ním v ruce a našli by ji podle chrápání. Tudy cesta nevede.'}],
 ['Někdo, kdo rozumí hodinám','d0',{pam:'detektivka',r:'Tikání, kolečko, plechový pták a hodiny, které se zastavily všechny naráz. Každá stopa ukazuje na jedno místo: na hodinovou věž.'}]]},
/* ---------- 4. kapitola ---------- */
d0:{k:'vezhod',kap:{c:4,n:'Věž, kde se zastavil čas',t:'Dvě části noci neseš na zádech. Ta třetí svítí škvírou pod střechou hodinové věže.'},v:[['Vystoupat k věži','d1']]},
d1:{k:'vezhod',h:['kukacka'],t:'Dveře nemají kliku, jen pět podivných znaků a kolečka s písmeny. Nad nimi sedí plechový pták. „Kuku. Heslo. Kuku. Heslo.“',hl:'pismo',
 ok:['d2',{stopa:'zitra',r:'„Zítra,“ přečteš nahlas a dveře se otevřou. Zvláštní heslo pro někoho, kdo zítřek všem ukradl.'}],do:'d2',moci:{
 kouzla:['Odemknout kouzlem','Dveře se otevřou, zavřou a zase otevřou. Kouzla mají radost, když můžou vrzat.'],rostliny:['Vyrůst až k oknu','Pod nohama ti vyroste slunečnice a vyveze tě k oknu ve druhém patře. Ještě ti zamává.'],kamen:['Požádat zeď o schody','Z věže se vysunou kamenné schody. Nahoře je okno a v okně pelargonie.'],myslenky:['Přečíst myšlenky plechového ptáka','V ptačí hlavě to cvaká: „Heslo je zítra. Nesmím to říct. Heslo je zítra. Kuku.“ Děkuju, ptáku.'],zrcadlo:['Projít okenní tabulkou','V okně se leskne slunce. Stačí jeden krok a jsi uvnitř. Jen ti na hlavě zůstala záclona.'],nevid:['Počkat, až někdo vyjde','Dveře se pootevřou a vyjde konvička na zalévání. A bačkory. Proklouzneš dovnitř za jejich zády.'],cas:['Zastavit čas','Tady už čas stojí. Zastavíš ho ještě jednou, dveře se leknou, že je něco rozbité, a otevřou se.'],pocasi:['Zaklepat větrem','Vítr zaklepe tak slušně, že se dveře otevřou samy. Vychované dveře.']},v:[
 ['Natáhnout ptákovi klíček','d2',{pam:'kukacka',r:'Pták zavrní, načechrá plech a poprvé se na tebe podívá hezky. „Kuku. Kamarád,“ zaskřípe a otevře ti zevnitř.'}],
 ['Vylézt po římse k oknu','d2',{stopa:'backora',r:'Nekoukáš dolů, nekoukáš dolů, koukneš dolů. Už nikdy nekoukneš dolů. Okno je otevřené a nad kamny se suší bačkory.'}],
 ['Zavolat: „Pošta!“','d2',{kdyz:p=>p.dopis,r:'„Pošta?“ ozve se zevnitř překvapeně. Dveře se otevřou, ale nikdo za nimi není. Jen po schodech ťapou bačkory. Nahoru a pryč.'}],
 ['{Z} proleze pode dveřmi','d2',{zv:'mala',r:'{Z} se protáhne škvírou, uvnitř něco shodí, něco sní a pak otevře. V tomhle pořadí.'}]]},
d2:{k:'stroj',t:'Uvnitř stojí hodinový stroj velký jako kostel a ani se nehne. Nahoru jezdí plošina, kterou pohání voda. Na cedulce stojí: „Nalij přesně, kolik je třeba. Ani o kapku víc.“',hl:'voda',
 ok:['d3',{stopa:'strevicek',r:'Plošina zabublá a veze tě kolem kol velkých jako rybník. Cestou uvidíš, co hodiny zastavilo. Mezi koly je zaklíněný malý červený střevíček!'}],v:[
 ['Vyšplhat po ozubených kolech','d3',{stopa:'strevicek',r:'Lezeš po zubech jako po žebříku. Mezi dvěma největšími koly něco vězí. Dětský střevíček! Tak proto se hodiny zastavily.'}],
 ['Nalít tam všechnu vodu','d3',{r:'Moc vody! Plošina vystřelí jako zátka a ty zůstaneš viset za tričko na velkém háku. Nahoře jsi, to se musí nechat. Jen mokrá a vzhůru nohama.'}],
 ['Vytáhnout se na laně','d3',{vec:'lano',stopa:'strevicek',r:'Přehodíš lano přes nejvyšší trám a ruce tě pálí. V půlce cesty koukneš do kol a vidíš malý červený střevíček. Kdo ho tam dal?'}],
 ['{Z} tě vynese nahoru','d3',{zv:'leta',stopa:'strevicek',r:'Kroužíte mezi koly jako v kolotoči. {Z} si všimne první: mezi zuby stroje vězí malý červený střevíček!'}]]},
d3:{k:'pokojik',t:p=>p.d3v?'Je tu ticho a voní to tu po ovesné kaši. Co si prohlédneš ještě?':'Nahoře je útulný pokojík. Na malé posteli leží sbalený kufr. Tohle nevypadá jako doupě zloděje. Rozhlédni se, než půjdeš dál.',v:[
 ['Kalendář na stěně','d3',{jen:1,pam:'d3v',stopa:'kalendar',r:'Každý den je pečlivě odškrtnutý. Jen zítřek je začmáraný černou tužkou. Tak silně, až je v papíru díra.'}],
 ['Kufr na malé posteli','d3',{jen:1,pam:'d3v',stopa:'listek',r:'Nahoře leží lístek na loď: „Zítra ráno. Škola za sedmi moři. Jedna malá cestující, Julinka.“ V kufru jsou jen teplé ponožky. Dvacet párů.'}],
 ['Obrázek nad postelí','d3',{jen:1,pam:'d3v',stopa:'obrazek',r:'Děda, malá holčička a velký žlutý měsíc. Dole je křivě napsáno: „Já a děda. Každý večer.“'}],
 ['Vyjít nahoru k hodinám','d4',{kdyz:p=>p.d3v}]]},
d4:{k:'cifernik',h:['hodinar','klec'],t:'Za obrovským ciferníkem sedí starý hodinář v bačkorách. V kleci na kanárka mu svítí měsíc. Ani se neotočí. „Vím, proč jdeš,“ řekne. „Ale když se vrátí noc, přijde zítra. A zítra mi odjede Julinka.“',v:[
 ['„Vy jste nám ukradl zítřek!“','e0',{pam:'prisna',r:'„Já vím,“ zašeptá hodinář. „Hodiny se zastavily a já si řekl: ještě jeden večer. A pak ještě jeden. A pak už jsem to neuměl vrátit.“'}],
 ['Sednout si vedle něj','e0',{pam:'laskava',r:'Chvíli jen koukáte na les. „Vychoval jsem ji od miminka,“ řekne hodinář Vendelín. „Umím opravit každé hodiny na světě. Jen tohle opravit neumím.“'}],
 ['Zeptat se, kde je Julinka teď','e0',{pam:'kdeje',r:'„V přístavu. Sto hodin tam sedí na lavičce, protože loď odplouvá zítra,“ řekne hodinář. „A zítra pořád nejde.“ Nahlas to zní jinak, než si myslel.'}]]},
/* ---------- 5. kapitola ---------- */
e0:{k:'kopec',kap:{c:5,n:'Zítra',t:'Zloděj se našel. Teď jde o to, jestli pustí měsíc. Pod věží praskají stromy a dub Vševěd se drží už jen posledním kořenem.'},v:[['Vrátit se k hodináři','e1']]},
e1:{k:'cifernik',h:['hodinar','klec'],t:'Hodinář drží klec s měsícem oběma rukama a pod věží zase spadl strom. Co uděláš?',v:[
 ['Dát mu dopis','e3',{kdyz:p=>p.dopis,pam:'precteny',r:'Obálka se mu třese v prstech. „Dědo, nebojím se, že odjedu. Bojím se, že se nepřijdeš rozloučit. Tvoje Julinka.“ Hodinář dlouho mlčí. Pak si vyzuje bačkory a vezme si boty.'}],
 ['Dojít do přístavu pro Julinku','e2'],
 ['Vytrhnout mu klec','m1'],
 ['Říct mu, že ty večery nezmizí','e3',{pam:'slova',r:'„Ty večery vám nikdo nevezme. Ty už byly,“ řekneš. „A další budou, jen ne každý den.“ Hodinář si čistí brýle tak dlouho, až je čistý celý svět.'}],
 ['Zatřást zlatým žaludem','e3',{vec:'zalud',ber:'zalud',pam:'les',r:'Žalud zazvoní a celý les odpoví. Sovy, veverky, trolové, všichni naráz: „Prosíme!“ Hodinář se podívá z okna a poprvé vidí ty popadané stromy. „To jsem nechtěl,“ hlesne.'}],
 ['Udělat mu čaj s medem','e3',{vec:'med',ber:'med',pam:'laskava',r:'Pije a vypráví. O prvním zubu, o prvním kole, o prvním dni ve škole. Pak se odmlčí. „Ona nikdy nechtěla, abych ten čas zastavil,“ řekne. „To jen já.“'}],
 ['Zůstat s ním. Ať je pořád večer','e_vecer']]},
e2:{k:'nabrezi',h:['julinka'],t:p=>p.chce?'Julinka si utře nos do rukávu a kouká k věži. „Myslíš, že se na mě zlobí?“':'Julinka sedí na lavičce a má jen jeden střevíček. „Ten druhý jsem dala mezi kola,“ špitne. „Chtěla jsem, ať má děda co opravovat. Se mnou. Jako vždycky.“ Tak ten čas nezastavil on. Zastavila ho ona!',v:[
 ['Zeptat se jí, jestli chce odjet','e2',{jen:1,pam:'chce',r:'„Strašně moc,“ vydechne Julinka. „Učí se tam stavět hvězdné hodiny! Ale děda by byl smutný, a tak jsem řekla, že možná.“'}],
 ['Vzít ji za ruku a běžet k věži','e3',{pam:'julinka',r:'Děda a Julinka na sebe koukají a oba naráz řeknou: „Promiň.“ Pak se oba naráz rozbrečí a ty děláš, že si prohlížíš ozubená kola.'}],
 ['Vysadit ji na {Zu} a cválat','e3',{zv:'jizda',pam:'julinka',r:'{Z} letí ulicemi, až se Julinka směje nahlas. Do věže vběhne první. „Dědo!“ A víc už říkat nemusí.'}]]},
m1:{k:'cifernik',h:['hodinar','mesic'],t:'Klec praskne! Měsíc vyskočí, odrazí se ti od hlavy a kutálí se po ručičce hodin ven nad propast. Jestli spadne, rozbije se na tisíc malých měsíčků.',do:'e3',moci:{
 kouzla:['Přikouzlit měsíci provázek','Měsíc se zhoupne na provázku jako balonek. Přitáhneš si ho a pohladíš.'],rostliny:['Natáhnout břečťan','Břečťan na věži udělá houpačku a měsíc se v ní zhoupne. Sebereš ho jako vajíčko.'],kamen:['Zvednout římsu','Kamenná římsa se zvedne jako ohrádka. Měsíc do ní ťukne a zastaví se.'],myslenky:['Promluvit na měsíc v duchu','„Já chci jenom na nebe,“ myslí si měsíc. „Já vím,“ odpovíš. Otočí se a přikutálí se ti k nohám.'],zrcadlo:['Skočit do odrazu v ciferníku','Skočíš do skla ciferníku a vynoříš se přesně pod měsícem. Spadne ti rovnou do náruče.'],nevid:['Zneviditelnit propast','Měsíc propast nevidí, tak se jí nebojí. Zastaví se na kraji a počká na tebe.'],cas:['Zastavit čas','Měsíc visí ve vzduchu kousek za okrajem. Natáhneš se a sundáš ho.'],pocasi:['Fouknout proti němu','Vítr měsíc zastaví, otočí a přikutálí zpátky. Trochu se mu z toho točí hlava.']},v:[
 ['Podat ruku hodináři','e3',{pam:'spolu',r:'Hodinář tě chytí za kotníky a ty chytíš měsíc za ouško. Visíte tam oba a najednou se začnete smát. „Takhle jsme s Julinkou lezli pro míč,“ řekne.'}],
 ['Zavolat plechového ptáka','e3',{kdyz:p=>p.kukacka,r:'„Kuku!“ Pták vystartuje, chytí měsíc do zobáku a přistane ti na rameni. „Kamarád,“ zaskřípe spokojeně.'}],
 ['Nastavit plášť','e3',{vec:'plast',r:'Měsíc žuchne do pláště a nadskočí jako na trampolíně. Napodruhé v něm zůstane a spokojeně si povzdechne.'}],
 ['Skočit za ním (je to hodně vysoko)','e_skok']]},
e_skok:{k:'vezhod',h:['mesic'],konec:'smrt',n:'Hodně vysoko',t:'Bylo to hodně vysoko. Měsíc to přežil, je z měsíce. Kniha honem otočí stránky zpátky na začátek kapitoly a dělá, že nic neviděla.'},
e3:{k:'cifernik',h:['hodinar','mesic'],dost:'mesic',t:p=>smir(p)?'Hodinář otevře klec sám. Měsíc je teplý a voní po ovesné kaši. „Vezmi ho,“ řekne. Teď máš tmu, hvězdy i měsíc. Jenže hodinový stroj pořád stojí.':'Měsíc držíš v náručí a hodinář ti v tom nebrání. Máš tmu, hvězdy i měsíc. Jenže hodinový stroj pořád stojí.',v:[
 ['Vytáhnout z kol střevíček','e4',{r:'Cvak. Kola se zachvějí, protáhnou a řeknou tik. A pak, po sto hodinách, tak. Slunce se poprvé pohne.'}],
 ['Nechat to udělat hodináře','e4',{pam:'opravil',r:'Hodinář vytáhne střevíček, dlouho ho drží a pak ho schová do kapsy u srdce. Potom roztočí kola. Tik. Tak. Slunce se poprvé pohne.'}]]},
e4:{k:'cifernik',h:p=>p.pTrol?['trolik']:p.pBanda?['banda']:['hodinar','mesic'],t:p=>pomoc(p)?'Nebe se plní. Kdo ještě přijde na pomoc?':'Noc se musí na nebe pověsit ručně a sama to nezvládneš. Koho zavoláš na pomoc?',v:[
 ['Bublu, ať nese tmu','e4',{jen:1,pam:'pTrol',kdyz:p=>vic(p,'lampa','statecny','sliblampa'),r:'Malý trol, který se bál tmy, ji nese po žebříku až nahoru. „Já ji držím,“ hlásí pyšně. „A ona drží mě.“'}],
 ['Bolehlavu a její bandu','e4',{jen:1,pam:'pBanda',kdyz:p=>banda(p)&&!p.nastvani,r:'Loupežníci přinesou nejdelší žebřík v kraji. Ukradený. Ale poprvé v životě něco dávají, místo aby brali. Mlaskal u toho skoro nejí.'}],
 ['Celé Houbovo','e4',{jen:1,pam:'pHoubov',kdyz:p=>p.bedla,r:'Houby si stoupnou na klobouky a podávají si hvězdy z ruky do ruky. Bedla nahlas počítá a ani jednou neusne.'}],
 ['Pošťáka Vrbu','e4',{jen:1,pam:'pVrba',kdyz:p=>p.vrba,r:'Vrba roznáší hvězdy přesně na adresu. „Velký vůz, Malý vůz, Severka, tady mi to, prosím, podepište.“'}],
 ['Kozu, vlka i zelí','e4',{jen:1,pam:'pKoza',kdyz:p=>p.koza,r:'Vlk drží žebřík, koza leze a zelí fandí. Lepší partu tahle věž ještě neviděla.'}],
 ['Julinku s dědou','e4',{jen:1,pam:'pJulinka',kdyz:smir,r:'Julinka drží měsíc a děda drží Julinku. „Víc doleva,“ říká. „Ještě. Tak. Tady visel každý večer.“'}],
 ['Všechny, kdo v lese ještě stojí','e4',{jen:1,r:'Přiletí sovy, přiběhne veverka Čilka a dub Vševěd nastaví větev místo žebříku. Spát totiž chtějí úplně všichni.'}],
 ['Donést Bublovi hvězdu, která nezhasne','e4',{jen:1,pam:'splneno',kdyz:p=>p.sliblampa,r:'Ta nejmenší hvězda stejně nevěděla, kam patří. Bubla si ji pověsí nad postel a mlčky tě obejme. Slib je splněný.'}],
 ['Pověsit noc','e5',{r:p=>pomoc(p)>2?'Všichni zatáhnou naráz. Tma se rozvine, hvězdy zacinkají a měsíc si poposedne na svoje místo. Nikdo ani nedýchá.':'Zatáhneš ze všech sil. Tma se rozvine, hvězdy zacinkají a měsíc si poposedne na svoje místo.'}]]},
e5:{k:'lesnoc',h:['hodinar'],t:'Celý les vydechne. Pod věží to chrápe ve třech stech hlasech. Zbývá poslední věc. Co bude s hodinářem, který ukradl noc?',v:[
 ['Odpustit mu',p=>smir(p)&&pomoc(p)>=4?'e_parta':smir(p)?'e_zitra':'e_dobrou'],
 ['Ať to lesu odpracuje','e_ponocny'],['Zůstat u něj jako učednice','e_ucednice'],['Nechat si tajně jednu hvězdu','e_dira']]},
e_dobrou:{k:'lesnoc',h:['trolik'],konec:'dobry',n:'Dobrou noc, lese',t:'Hodinář se stydí a ty mu podáš ruku. Les spí tak tvrdě, že nikdo neslyší, jak ráno zapíská loď. Až na jednoho dědu, který běží v bačkorách na molo. Stihl to.'},
e_zitra:{k:'svitani',h:['hodinar','julinka'],konec:'tajny',n:'Zítra je taky den',t:'Ráno stojí děda s Julinkou na molu a oba mávají. Ona z lodi, on ze břehu. Pak si sáhne do kapsy. Je v ní červený střevíček a lísteček: „Hodiny jdou dobře. Přijedu v létě.“'},
e_parta:{k:'parta',h:['banda','trolik'],konec:'tajny',n:'Noc, kterou věšeli všichni',t:'Takovou noc svět ještě neviděl. Je trochu nakřivo, protože ji věšel trol, loupežníci, houby a koza. Ale je společná. A od té doby se o ni celý les stará společně.'},
e_ponocny:{k:'lesnoc',h:['hodinar'],konec:'dobry',n:'Ponocný Vendelín',t:'Hodinář teď každý večer obchází les s lucernou a volá: „Osm hodin, všechno spí!“ Říká to tak nahlas, že to není pravda. Ale nikomu to nevadí.'},
e_ucednice:{k:'stroj',h:['hodinar'],konec:'dobry',n:'Učednice času',t:'Naučíš se natahovat ráno, mazat poledne a potichu zavírat večer. Občas přidáš k neděli pět minut navíc. Nikdo na to nepřišel. Zatím.'},
e_dira:{k:'lesnoc',konec:'prusvih',n:'Dírka v nebi',t:'V nebi je po té hvězdě dírka a táhne jí dovnitř zima. Celý les má rýmu. Hvězda ti pod peřinou svítí do očí a nedá se vypnout. Takže nespíš. Už sto hodin.'},
e_vecer:{k:'cifernik',h:['hodinar'],konec:'prusvih',n:'Věčně za pět minut osm',t:'Hrajete karty, pijete čaj a pořád je za pět minut osm. Je to hezké. Podruhé taky. Potisící už méně. A Julinka na lavičce dojedla poslední rohlík.'}
},
doslov:p=>[
 ['veverka',p.veverka?'Čilka spala tři dny. Pak ti přinesla oříšek. Tentokrát opravdový.':'Veverka Čilka ti ten pád do mechu pořád připomíná. Ale směje se u toho.'],
 ['trolik',p.lampa?'Bubla si svítí tvojí lucernou a učí ježka zhasínat.':p.splneno?'Bubla má nad postelí nejmenší hvězdu. Slib jsi splnila.':p.sliblampa?'Bubla pořád čeká na světlo, které jsi mu slíbila. Nezlobí se. Jen čeká.':p.statecny?'Bubla chodí po tmě na procházky a drží mámu za ruku, aby se nebála.':'Bubla spí s hlavou pod peřinou. Tmu ti ještě úplně neodpustil.'],
 ['bolehlava',p.nastvani?'Loupežníci na tebe vyvěsili ceduli HLEDÁ SE. Obrázek se ti docela podobá.':banda(p)?'Bolehlava se vyspala a naučila se hodiny. Nový kód trezoru je 1234.':'Bolehlava si koupila budík. Poctivě. Prodavač omdlel.'],
 ['starostka',p.bedla?'V Houbově teče kašna a na trhu prodávají čaj s tvým jménem.':'Starostka Bedla kašnu nakonec opravila sama. Ze spaní.'],
 p.koza&&['koza','Vlk, koza a zelí si otevřeli převoznickou firmu. Zelí dělá pokladní.'],
 ['julinka',smir(p)?'Julinka staví hvězdné hodiny a dědovi píše každý týden. Každý dopis začíná: Dědo, představ si.':p.dopis?'V batohu ti zůstal dopis pro dědu. Doručíš ho zítra. Zítra už zase existuje.':'Julinka odplula. Její dopis dědu nakonec našel, jen o týden později.'] ].filter(Boolean)
};
window.PR={noc:X,...window.PR}; }
