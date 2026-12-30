/* Věci do batohu, plátno 100 × 100. n = jméno, t = co se dozvíš po ťuknutí, kdo = komu padne do batohu. */
'use strict';
window.VECI=(()=>{ const {p,o,b,c,e,G,U,INK,S,kopr}=MA, luc=l=>G('translate(50,-6) scale(.98)',MA.lucerna(l).replace('class="houpa"','')), lah=b('M40 22 H60 V40 Q74 46 74 62 V84 Q74 92 66 92 H34 Q26 92 26 84 V62 Q26 46 40 40Z',U('sklo'),3,'#dff2ff')+p('M29 64 H71 V84 Q71 89 66 89 H34 Q29 89 29 84Z','#e2ad45','opacity=".9"')+b('M38 12 H62 V24 H38Z','#a8764a',2.6)+o('M33 60 Q33 52 41 47',4,'#fff',.8);
const V={
 lampa:['Hornická lampa','Prázdná. Chybí jí olej i plamen.','L',luc(0)],
 olej:['Bukvicový olej','Lisovaný z bukvic. Hoří čistě a nečadí.','Z',lah],
 lampaO:['Lampa s olejem','Olej v ní je, ale nehoří. Chce to někoho, kdo má oheň.','L',luc(0)+G('translate(62,58) scale(.42)',lah)],
 lampaH:['Hořící lampa','Svítí jasně. S tou už se dá jít pod zem.','L',luc(1)],
 nit:['Cívka niti','Krajkářská nit. Tenká jako vlas a pevná jako drát.','Z',b('M24 18 H76 L70 30 H30Z M24 82 H76 L70 70 H30Z',U('drev2'),2.8)+b('M30 30 H70 V70 H30Z','#fffdf4',2.8)+kopr(7,i=>o(`M30 ${34+i*5.4} L70 ${32+i*5.4}`,1.6,'#b7c0d8',1))+o('M70 44 Q92 48 84 70',2.4,'#fffdf4',1)],
 klika:['Klika od stavidla','Železná klika se čtyřhranným okem. Pasuje na čep stavidla.','L',G('rotate(-20 50 50)',o('M20 30 H58 V72',13,INK,1)+o('M20 30 H58 V72',7,'#8a93a8',1)+b('M10 20 H30 V40 H10Z',U('zelez'),2.8)+b('M48 68 H68 V94 H48Z',U('drev2'),2.8))],
 ozub:['Ozubené kolečko','Osm zubů. Hodinářce zbylo po dědečkovi, který stavěl stroje do dolů.','Z',G('translate(50,50) scale(.8)',MA.ozub(8,36))],
 krumpac:['Trpasličí krumpáč','Malý, ale ostrý. Trpaslíci ho chtějí zpátky do šichty.','L',G('rotate(-35 50 50)',b('M46 14 H54 V92 H46Z',U('drev2'),2.8)+b('M10 30 Q50 2 90 30 Q50 20 10 30Z',U('ocel'),3))] };
return Object.fromEntries(Object.entries(V).map(([k,v])=>[k,{n:v[0],t:v[1],kdo:v[2],s:`<svg viewBox="-4 -4 108 108">${v[3]}</svg>`,g:v[3]}])); })();
