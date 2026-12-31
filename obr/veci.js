/* Věci do batohu, plátno 100 × 100. n = jméno, t = co se dozvíš po ťuknutí, kdo = komu padne do batohu. */
'use strict';
window.VECI=(()=>{ const {p,o,b,c,e,G,U,INK,S,kopr}=MA; const krab=b('M14 62 L50 78 L86 62 V26 L50 10 L14 26Z',U('drev2'),3)+b('M14 26 L50 42 L86 26 L50 10Z','#c89a68',3)+o('M50 42 V78',3);
const V={
 pirko:['Pírko','Měkké a lehké. Kdo je v ruce drží, hned přemýšlí, koho by polechtal.','Z',G('translate(50,80) rotate(24) scale(.62)',MA.pirko())],
 podkova:['Zvonící podkova','Od kováře Matěje. Stačí na ni ťuknout a zní jako zvon.','L',b('M22 82 V48 Q22 12 50 12 Q78 12 78 48 V82 H62 V48 Q62 28 50 28 Q38 28 38 48 V82Z',U('ocel'),3.4)+[[30,44],[30,62],[70,44],[70,62],[40,22],[60,22]].map(([x,y])=>c(x,y,3,INK)).join('')],
 med:['Sklenka medu','Med s mátou. Na bolavý krk není nic lepšího.','Z',b('M26 34 H74 V80 Q74 90 64 90 H36 Q26 90 26 80Z','#f0a830',3.2)+p('M56 36 H72 V80 Q72 88 62 88 H56Z','#a85a10','opacity=".4"')+b('M20 20 H80 V36 H20Z','#c23a34',3)+b('M34 50 H66 V72 H34Z','#fff8e4',2.4)+o('M42 58 H58 M42 65 H54',2.4,'#a85a10',1)],
 krabicka:['Složená krabička','Z papíru, kterému to vyšlo. Je prázdná a vejde se do ní deset kostek cukru.','L',krab],
 cukr:['Krabička s cukrem','Dvanáct kostek od paní Kyselky. Čistá síla pro hlavu.','Z',b('M14 62 L50 78 L86 62 V34 L50 50 L14 34Z',U('drev2'),3)+[[34,30],[54,26],[48,38],[66,34]].map(([x,y])=>G(`translate(${x},${y}) scale(.7)`,b('M-14 -4 L0 -12 L14 -4 L0 4Z','#fffdf6',3)+b('M-14 -4 L0 4 V20 L-14 12Z','#e8d4b8',3)+b('M14 -4 L0 4 V20 L14 12Z','#c8a884',3))).join('')+o('M50 50 V78',3)],
 bublina:['Bublina kyslíku','Čerstvě nadechnutá. Drží, dokud ji nepíchneš.','L',c(50,50,37,'rgba(150,214,246,.55)',S(3))+c(38,36,9,'#fff','opacity=".9"')+`<text x="50" y="66" text-anchor="middle" style="font:700 36px 'Barlow Condensed',sans-serif" fill="#12304a">O₂</text>`] };
return Object.fromEntries(Object.entries(V).map(([k,v])=>[k,{n:v[0],t:v[1],kdo:v[2],s:`<svg viewBox="-4 -4 108 108">${v[3]}</svg>`,g:v[3]}])); })();
