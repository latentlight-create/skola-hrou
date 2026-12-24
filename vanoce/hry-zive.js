/* Živá předvádění: dotyčný něco opravdu udělá a ostatní se dívají. Pro každého deset, v nastavení se vybírá pět. */
'use strict';
{ const {vyber,jeden,div,btn}=H;
const S3=['kapr','ponožka','tučňák','traktor','babička','prskavka','závěj','vysavač','knedlík','velbloud','deštník','kouzelník','semafor','rohlíček','ledovec','trumpeta'], tri=()=>vyber(S3,3).join(', ');
const JAZ=['Strč prst skrz krk.','Nenaolejuje-li tě Julie, naolejuju tě já.','Od poklopu ku poklopu Kyklop kouli koulí.','Pan Kaplan v kapli plakal.','Kmotře Petře, nepřepepřete toho vepře.','Šel pštros s pštrosicí a pštrosáčaty.','Třistatřicettři stříbrných stříkaček.'];
/* n název, t zadání, p co je potřeba, d co dělají diváci, s vteřiny, v náhodné zadání, vn nadpis k němu, bez = bez hvězd */
const Z={
Z:[
 {n:'Koňský parkur',t:'Polož na zem tři polštáře. Oběhni místnost jako kůň krokem, klusem a cvalem, pak všechny tři přeskoč. Nakonec zařehtej a ukloň se.',p:'tři polštáře',d:'volají povely: krok, klus, cval!'},
 {n:'Předpověď počasí',t:'Jsi v televizi. Předpověz, jaké bude zítra počasí u nás doma. Musí v tom zaznít všechna tři slova.',s:45,v:tri,vn:'Tvoje slova',d:'hlídají, jestli zazněla všechna slova.'},
 {n:'Kdo to je?',t:'Zahraj někoho z rodiny: jak chodí, co pořád říká a jak se tváří. Jméno neprozraď.',d:'hádají, koho hraješ.'},
 {n:'Sněhulák se nesměje',t:'Stoupni si jako sněhulák. Třicet vteřin se nesmíš pohnout ani zasmát. Když se zasměješ, čas běží znovu.',s:30,d:'tě rozesmívají, ale nesmí se tě dotknout.'},
 {n:'Koleda třemi hlasy',t:'Zazpívej kousek Rolniček třikrát za sebou: jako myška, jako medvěd a jako robot.',d:'vyberou nejlepší hlas.'},
 {n:'Mandarinka na lžíci',t:'Obejdi místnost s mandarinkou na lžíci. Druhou ruku máš za zády. Když mandarinka spadne, začínáš znovu.',s:60,p:'lžíci a mandarinku',d:'stojí v cestě jako stromy a ty je obcházíš.'},
 {n:'Módní přehlídka',t:'Obleč se v předsíni do nejbláznivějšího zimního modelu, jaký najdeš, a projdi se jako na mole.',s:120,p:'čepice, šály a boty z předsíně',d:'tleskají do rytmu a jeden model komentuje.'},
 {n:'Sněhulák z táty',t:'Udělej z táty sněhuláka. Obal ho toaletním papírem, přidej šálu a čepici. Pozor, dál od svíček!',s:120,p:'roli toaletního papíru, šálu a čepici',d:'neradí a nakonec vás vyfotí.'},
 {n:'Kuchyňská kapela',t:'Najdi v kuchyni tři věci, na které se dá hrát, a zahraj na ně známou písničku.',p:'hrnec, vařečku a co tě napadne',d:'hádají, která písnička to je.'},
 {n:'Básnička zpaměti',t:'Postav se doprostřed, přednes básničku, kterou umíš zpaměti, a nakonec se ukloň.',d:'zatleskají a každý řekne, co se mu líbilo.'}],
L:[
 {n:'Štědrovečerní zprávy',t:'Vysíláš živě. Řekni, co se dnes doma stalo, přidej jednu senzaci a zakonči to sportem.',s:60,vn:'Senzace dne',v:()=>jeden(['Kapr v noci utekl z vany.','Stromeček se sám posunul o metr.','Neznámý pachatel snědl všechno cukroví.','V obýváku přistál zatoulaný sob.','Táta ztratil brýle, které měl na nose.']),d:'jeden z nich je reportér na místě a musí odpovídat.'},
 {n:'Teleshopping',t:'Prodej ostatním obyčejnou věc jako vynález roku. Řekni, co všechno umí a kolik stojí.',s:45,vn:'Prodáváš',v:()=>jeden(['jednu starou ponožku','vařečku','prázdnou roličku od papíru','kolíček na prádlo','struhadlo','jednu rukavici','sítko na čaj']),d:'přihazují, kdo dá víc.'},
 {n:'Zakázaná slova',t:'Odpovídej na otázky, ale nesmíš říct ano, ne ani Vánoce. Když ti to uklouzne, čas běží znovu.',s:45,d:'se ptají co nejrychleji jeden přes druhého.'},
 {n:'Dabing',t:'Máma a táta hrají scénku a jen otevírají pusu. Ty mluvíš za oba.',s:60,vn:'Scénka',v:()=>jeden(['Táta přivezl moc velký stromeček.','Máma našla prázdnou krabici od cukroví.','Nikdo neví, kam zmizel kapr.','Táta se učí péct vanilkové rohlíčky.','Máma a táta balí jeden dárek a dochází páska.']),d:'máma a táta hrají, Zorka řekne „stop“.'},
 {n:'Nauč nás tanec',t:'Vymysli sestavu ze čtyř pohybů. Jednou ji předveď a pak ji nauč ostatní.',hud:true,d:'ji nakonec zatančí všichni s tebou.'},
 {n:'Jazykolamy',t:'Řekni každý jazykolam třikrát rychle za sebou. Když se spleteš, začni ho znovu.',vn:'Tvoje jazykolamy',v:()=>vyber(JAZ,3).join('<br>'),d:'počítají a poslouchají, jestli tam není chyba.'},
 {n:'Příběh ze tří slov',t:'Vymysli na místě krátký vánoční příběh. Musí v něm být všechna tři slova.',s:60,v:tri,vn:'Tvoje slova',d:'tlesknou pokaždé, když některé slovo zazní.'},
 {n:'Cvičitelka huskyho',t:'Táta je mladý husky a nic neumí. Nauč ho tři povely a pak je předveďte jako na závodech.',s:120,p:'kousek cukroví jako odměnu',d:'jsou porota na závodech.'},
 {n:'Rapová koleda',t:'Vezmi koledu, kterou umíš zpaměti, a zarapuj první sloku.',beat:true,d:'dělají beatbox.'},
 {n:'Kniha na hlavě',t:'Projdi místnost s knihou na hlavě, v půlce zvedni ze země mandarinku a vrať se. Kniha nesmí spadnout.',p:'knihu a mandarinku',d:'tě rozptylují, ale nesmí se dotknout.'}],
M:[
 {n:'Dvě pravdy a jedna lež',t:'Řekni tři krátké příhody ze svého dětství. Dvě se opravdu staly, jednu si vymysli.',d:'hádají, která není pravda.'},
 {n:'Operní recept',t:'Zazpívej jako operní diva celý recept. Aspoň jeden tón musí být hodně vysoký.',vn:'Recept na',v:()=>jeden(['bramborový salát','vanilkové rohlíčky','smaženého kapra','vánočku','rybí polévku']),d:'volají bravo a chtějí přídavek.'},
 {n:'Kdo mi podává ruku?',t:'Zavaž si oči. Ostatní ti jeden po druhém podají ruku nebo nastaví nos. Poznej, kdo to je.',p:'šátek na oči',d:'ani nepípnou a klidně se vystřídají dvakrát.'},
 {n:'Mandarinka jednou rukou',t:'Oloupej mandarinku jen jednou rukou. Druhou máš celou dobu za zády.',s:60,p:'mandarinku',d:'to komentují jako fotbalové finále.'},
 {n:'Ráno před školou',t:'Zahraj, jak jedna z holek vstává do školy. Neříkej, která to je.',d:'hádají která. Holky pak smí předvést mámu.'},
 {n:'Telefon s Ježíškem',t:'Voláš Ježíškovi. Slyšíme jen tebe, on mluví potichu.',s:60,vn:'Proč voláš',v:()=>jeden(['Přišel ti dárek pro souseda.','Chceš vyměnit loňské ponožky.','Ježíšek zabloudil a ty ho naviguješ.','Chceš si objednat rovnou na příští rok.','Stěžuješ si, že zvonil moc potichu.']),d:'hádají, co říkal Ježíšek.'},
 {n:'Rozcvička po kapru',t:'Jsi trenérka v televizi. Veď rozcvičku a každému cviku dej vánoční jméno.',s:60,hud:true,d:'cvičí s tebou, bez výmluv.'},
 {n:'Balení čtyřma rukama',t:'Zabal s tátou knihu do papíru. Ty smíš použít jen pravou ruku, táta jen levou.',s:120,p:'knihu, balicí papír a lepicí pásku',d:'hlídají, jestli nikdo nešvindluje.'},
 {n:'Scéna z pohádky',t:'Zahraj slavnou scénu z vánoční pohádky. Mluvit smíš, ale název ani jména neříkej.',d:'hádají, která pohádka to je.'},
 {n:'Pochvala pro každého',t:'Řekni každému jednu věc, která se mu letos opravdu povedla.',bez:true,d:'jen poslouchají a neskáčou do řeči.'}],
T:[
 {n:'Vánoční barman',t:'Namíchej holkám nealko koktejl z toho, co je doma. Vymysli mu jméno a naservíruj ho jako v baru.',s:180,p:'skleničky a cokoli z ledničky',d:'ochutnávají.'},
 {n:'Labutí jezero',t:'Zatanči balet. Musí v něm být aspoň jedna otočka a jeden skok.',s:30,hud:true,d:'jsou publikum v Národním divadle.'},
 {n:'Sportovní komentátor',t:'Komentuj naživo jako hokejové finále to, co někdo z rodiny právě dělá.',s:60,vn:'Zápas',v:()=>jeden(['Zorka si zouvá a obouvá ponožku.','Lada loupe mandarinku.','Máma skládá ubrousek.','Zorka jí vanilkový rohlíček.','Lada si češe vlasy.']),d:'jeden to dělá, ostatní fandí.'},
 {n:'Kůň a jezdkyně',t:'Jsi kůň po čtyřech a Zorka je jezdkyně. Projdi místnost krokem i klusem, na povel zastav a zařehtej.',d:'Zorka dává povely, ostatní známkují.'},
 {n:'Tátův sváteční účes',t:'Holky ti udělají sváteční účes. Pak ho předveď jako na módní přehlídce.',s:120,p:'hřeben, gumičky a sponky',d:'Lada se Zorkou češou, máma fotí.'},
 {n:'Vlaštovka do krabice',t:'Slož papírovou vlaštovku a tref se s ní ze tří metrů do krabice. Máš pět pokusů.',p:'papír a prázdnou krabici',d:'počítají pokusy.'},
 {n:'Rozesměj nás',t:'Rozesměj celou rodinu. Vyprávěj vtipy, které holky ještě neznají.',s:90,d:'se snaží vydržet s vážnou tváří.'},
 {n:'Deset dřepů, deset slov',t:'Udělej deset dřepů a u každého řekni jiné vánoční slovo. Když se některé zopakuje, přidáš si dva.',d:'počítají a hlídají slova.'},
 {n:'Průšvih z dětství',t:'Vyprávěj průšvih ze svého dětství, který holky ještě neznají. I s tím, jak to dopadlo.',d:'smí položit tři otázky.'},
 {n:'Básník',t:'Slož na místě čtyři verše o dnešním dni. Použij oba rýmy.',s:120,vn:'Tvoje rýmy',v:()=>vyber(['sníh – smích','zvoní – voní','dárek – párek','svíčka – rybička','noc – moc','mák – tak'],2).join('<br>'),d:'zatleskají u každého rýmu.'}]};
const jakDlouho=s=>({90:'minuta a půl',120:'2 minuty',180:'3 minuty',60:'1 minuta'})[s]||`${s} vteřin`;
const IK={'Z': '🐴 🌦️ 🎭 ⛄ 🎤 🍊 🧣 🧻 🥁 📖', 'L': '📺 🧦 🤐 🎬 💃 👅 💡 🐕 🎧 📚', 'M': '🤥 🎶 🖐️ 🍊 ⏰ 📞 🏋️ 🎁 👠 💛', 'T': '🍹 🩰 🏒 🐎 💇 ✈️ 😂 🎄 🙈 🪶'};
/* jeviště s postavou v barvě toho, kdo předvádí */
const BAR={Z:['#d8202f','#7a4526'],L:['#2b6cb8','#e3b04b'],M:['#2c9a5f','#5a3420'],T:['#e0a21c','#4a3a2c']};
for(const k in BAR){ const [c,v]=BAR[k]; IK[k].split(' ').forEach((ik,i)=>OBR['p'+k+(i+1)]=()=>`<rect width="320" height="190" fill="#2a1030"/><path d="M160 -30 L78 172 H242Z" fill="#ffe9a8" opacity=".38"/><path d="M0 0 H74 Q58 96 20 190 H0Z M320 0 H246 Q262 96 300 190 H320Z" fill="#a3121f"/><path d="M22 0 Q26 90 6 190 M48 0 Q44 90 14 180 M298 0 Q294 90 314 190 M272 0 Q276 90 306 180" stroke="#7c0c17" stroke-width="5" fill="none"/><path d="M0 0 H320 V20 Q300 44 280 22 Q260 46 240 22 Q220 46 200 22 Q180 46 160 22 Q140 46 120 22 Q100 46 80 22 Q60 46 40 22 Q20 44 0 20Z" fill="#c8202f"/><path d="M0 160 H320 V190 H0Z" fill="#8a5122"/><ellipse cx="160" cy="166" rx="70" ry="9" fill="#ffe9a8" opacity=".6"/><g transform="translate(-48 0)"><path d="M150 130 L146 162 h-9 M170 130 L174 162 h9" stroke="#35485e" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M144 96 L112 66 M176 96 L208 66" stroke="${c}" stroke-width="11" stroke-linecap="round"/><path d="M142 90 H178 L184 138 H136Z" fill="${c}"/>${K.hlava(160,72,18,v)}${[[92,58],[228,52],[118,38],[206,86]].map(([x,y],i)=>V.hvezda5(x,y,9-i,'#ffd25e','none')).join('')}</g><text x="212" y="150" font-size="70" text-anchor="middle" style="font-family:'Apple Color Emoji',sans-serif">${ik}</text>`); }
window.ZIVE={}; for(const k in Z){ ZIVE[k]=Z[k].map((o,i)=>{ const id='p'+k+(i+1); HRY[id]={jmeno:o.n,obr:id,ziv:true,jak:o.t+(o.p?` Připrav si ${o.p}.`:''),ukol:o.n,start(a){
  const w=div(a.el,'ziv'), l=div(w,'list',o.t); if(o.v){ const q=div(w,'zad',`<small>${o.vn}</small><div></div>`), s=q.lastChild; s.innerHTML=o.v(); btn(q,'','Jiné',()=>{ Zvuk.klik(); const p=s.innerHTML; for(let i=0;i<9&&s.innerHTML===p;i++) s.innerHTML=o.v(); }); }
  div(w,'div',`${o.p?`<p><b>Připrav si:</b> ${o.p}</p>`:''}<p><b>Diváci</b> ${o.d}</p>`); const r=div(a.el,'rad'); r.classList.add('kz'); let T=null,hraje=false,st=null;
  if(o.s){ const b=btn(r,'tl z',`Spustit čas: ${jakDlouho(o.s)}`,()=>{ Zvuk.klik(); b.textContent='Čas od začátku'; a.rekni(o.n); T=a.odpocet(o.s,()=>{ Zvuk.fanfara(); a.rekni('Čas vypršel!'); }); }); b.id='cas'; }
  if(o.hud) { const b=btn(r,'tl b','Pustit hudbu',()=>{ hraje=!hraje; if(hraje){ const q=KOLEDY[jeden(Object.keys(KOLEDY))]; a.hudba(q.n+' '+q.n,{doba:q.d*.9,v:.22,bas:true}); } else a.ticho(); b.textContent=hraje?'Vypnout hudbu':'Pustit hudbu'; }); }
  if(o.beat){ let t=0,n=-1; const b=btn(r,'tl b','Pustit beat',()=>{ hraje=!hraje; b.textContent=hraje?'Vypnout beat':'Pustit beat'; if(!hraje) return st?.(); t=0; n=-1; st=a.smycka(d=>{ t+=d; const i=Math.floor(t/.163); if(i===n) return; n=i; const q=i%16; if([0,3,6,10].includes(q)){ Zvuk.ton(120,0,.16,.34,'sine'); Zvuk.ton(70,.02,.2,.34,'sine'); } if(q===4||q===12) Zvuk.sum(.15,.2,1800); if(q%2===0) Zvuk.sum(.04,.05,7000); }); }); }
  const h=btn(r,'tl','Předvedeno!',()=>{ T?.stop(); st?.(); a.ticho(); Zvuk.klik(); if(o.bez) return a.hotovo('Krásně řečeno!'); w.remove(); r.remove(); H.porota(a,'Diváci, kolik hvězd to bylo?'); }); h.id='predvedeno'; }}; return id; }); }
}
