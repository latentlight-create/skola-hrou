/* Úvod, spouštění her, čísla dárků a skryté nastavení. Stav žije jen v tomhle zařízení (localStorage). */
'use strict';
{ const {mich,div,btn}=H, $=s=>document.querySelector(s), KL='vanoce-darky-2026';
const LIDE={Z:{j:'Zorka',c:'#d8202f',m:'#ffe9a8',t:'#fff',n:10,hry:['konik','strom','pexeso','snehulak','rozdily','zvonky','bludiste','vlocky','jesle','iy']},
  L:{j:'Lada',c:'#f2b632',m:'#c8202f',t:'#0b2f55',n:10,hry:['sifra','husky','koleda','zmizelo','vez','detektiv','skorapky','sudoku','svetla','kviz','osmismerka','presmycky']},
  M:{j:'Máma',c:'#2c9a5f',m:'#fff',t:'#fff',n:5,hry:['holkyM','tanec','cukrovi','kolecko','pantomimaM']},
  T:{j:'Táta',c:'#2b6cb8',m:'#fff',t:'#fff',n:5,hry:['zpev','pantomimaT','poslepu','kapr','holkyT']}}, KDO=Object.keys(LIDE);
const novy=()=>({cisla:{Z:[],L:[],M:[],T:[]},vydano:[],fronta:Object.fromEntries(KDO.map(k=>[k,mich(LIDE[k].hry)])),ukaz:null,galerie:[],max:30});
let S=novy(); try{ const u=JSON.parse(localStorage.getItem(KL)); if(u&&u.cisla) S=Object.assign(novy(),u); }catch(e){}
const uloz=()=>{ try{ localStorage.setItem(KL,JSON.stringify(S)); return true; }catch(e){ return false; } };
const dano=k=>S.vydano.filter(v=>v.kdo===k), zbyva=k=>S.cisla[k].filter(c=>!S.vydano.some(v=>v.cislo===c)), nastaveno=()=>KDO.some(k=>S.cisla[k].length);
const vseHotovo=()=>nastaveno()&&KDO.every(k=>!zbyva(k).length);
/* kdo je na řadě: kdo má zatím nejmenší podíl svých dárků, ale ne dvakrát po sobě */
const naRade=()=>{ const po=S.vydano.at(-1)?.kdo; const a=KDO.filter(k=>zbyva(k).length); const b=a.length>1?a.filter(k=>k!==po):a; return b.sort((x,y)=>dano(x).length/S.cisla[x].length-dano(y).length/S.cisla[y].length)[0]; };

/* ---------- úvod ---------- */
$('#scena').innerHTML=V.obloha(); const sobi=V.sprezeni($('#scena .vScena'));
const darekSVG=(k,otevreny)=>{ const o=LIDE[k]; return `<svg viewBox="-10 -54 180 208">${otevreny?`<rect x="0" y="36" width="160" height="112" rx="6" fill="${o.c}"/><rect x="0" y="36" width="160" height="16" fill="#000" opacity=".28"/>${V.hvezda5(80,12,34)}<g transform="rotate(-27 -8 36)"><rect x="-8" y="12" width="176" height="25" rx="6" fill="${o.c}"/><rect x="-8" y="31" width="176" height="6" fill="#000" opacity=".18"/></g>`:`${V.darek(0,20,160,128,o.c,o.m)}<path d="M-8 26 Q10 8 38 15 T92 13 T140 16 T168 26 Q150 34 128 27 T78 28 T30 28 T-8 26Z" fill="#fff"/>`}<rect x="12" y="66" width="136" height="60" rx="13" fill="#fff"/><text x="80" y="109" text-anchor="middle" font-family="Berkshire Swash,cursive" font-size="42" fill="#a3121f">${o.j}</text></svg>`; };
const domu=()=>{ $('#hra').hidden=true; $('#domu').hidden=false; zavri(); const r=naRade();
  $('#nadpis').textContent=vseHotovo()?'Veselé Vánoce!':r?`Na řadě je ${LIDE[r].j}`:'Kdo si jde pro dárek?';
  $('#darky').innerHTML=''; for(const k of KDO){ const hot=S.cisla[k].length>0&&!zbyva(k).length; const b=btn($('#darky'),'dar'+(k===r?' rada':''),darekSVG(k,hot),()=>klepni(k)); b.dataset.k=k; b.setAttribute('aria-label',LIDE[k].j); }
  if(vseHotovo()&&S.galerie.length){ const b=btn($('#darky'),'tl','Prohlédnout obrázky',galerie); b.style.gridColumn='1/-1'; b.style.justifySelf='center'; }
  sobi.forEach(k=>Kun.animuj(k)); snezi=true; requestAnimationFrame(snih); };
const klepni=k=>{ Zvuk.klik(); if(!nastaveno()) return nastaveni(); if(!zbyva(k).length) return hlaska(LIDE[k].j,S.cisla[k].length?'Už má všechny dárky rozbalené. Veselé Vánoce!':'Zatím nemá zadaná žádná čísla. Podrž hvězdu vpravo nahoře a doplň je.'); karta(k,S.fronta[k][0]); };
let snezi=false; const C=$('#snih'), cx=C.getContext('2d'), VL=Array.from({length:90},()=>({x:Math.random(),y:Math.random(),r:1+Math.random()*2.6,v:.03+Math.random()*.05,f:Math.random()*6})); let pt=0;
const rozmer=()=>{ C.width=innerWidth; C.height=innerHeight; }; rozmer(); addEventListener('resize',rozmer);
const snih=t=>{ const W=C.width,h=C.height,d=Math.min(.05,(t-pt)/1000); if(t===pt) return; pt=t; cx.clearRect(0,0,W,h); cx.fillStyle='#fff'; for(const s of VL){ s.y+=s.v*d; if(s.y>1.02){ s.y=-.02; s.x=Math.random(); } cx.globalAlpha=.35+s.r/5; cx.beginPath(); cx.arc((s.x+Math.sin(t/2500+s.f)*.012)*W,s.y*h,s.r,0,7); cx.fill(); } if(snezi) requestAnimationFrame(snih); };

/* ---------- okna ---------- */
const O=$('#okno'); const zavri=()=>{ O.hidden=true; O.innerHTML=''; O.onclick=null; }; const otevri=()=>{ O.innerHTML=''; O.hidden=false; O.scrollTop=0; return O; };
const hlaska=(n,t,a='Dobře',fn)=>{ const k=div(div(otevri(),'karta'),'tx',`<h2>${n}</h2><p>${t}</p>`); btn(k,'tl',a,()=>{ Zvuk.klik(); zavri(); fn&&fn(); }); };
const karta=(k,id,zk)=>{ const h=HRY[id], ka=div(otevri(),'karta',`<svg class="ob" viewBox="0 0 320 190">${OBR[h.obr]()}</svg>`); dopln(ka); const tx=div(ka,'tx',`<h2>${h.jmeno}</h2><p>${h.jak}</p>`), r=div(tx,'rad');
  btn(r,'tl','Jdu na to',()=>{ Zvuk.klik(); hraj(k,id,zk); }).id='start';
  if(!zk&&(k==='Z'||k==='L')) btn(r,'tl b','Jiná hra',()=>{ Zvuk.klik(); const f=S.fronta[k]; f.push(f.shift()); uloz(); karta(k,f[0]); }); else btn(r,'tl b','Zpět',()=>{ Zvuk.klik(); zk?nastaveni():domu(); }); };
const dopln=r=>{ const k=r.querySelector('#KUN'); if(k){ const z=Kun.vytvor({barva:'ryzak',seed:4,stin:false,uzdecka:true}); z.chod('cval'); z.krok(.16); k.removeAttribute('id'); H.zvire(k,z,136,158,140); }
  const p=r.querySelector('#PES'); if(p){ p.removeAttribute('id'); [128,206].forEach((x,i)=>{ const z=Pes.vytvor({plemeno:'husky',seed:x,stin:false}); z.chod('cval'); z.krok(.1+i*.09); H.zvire(p,z,x,157,108); }); } };

/* ---------- hra ---------- */
let A=null; const ukonci=()=>{ if(!A) return; A.ziva=false; A.uklid.forEach(f=>f()); A=null; window.__hra=null; };
const hraj=(k,id,zk)=>{ ukonci(); zavri(); sobi.forEach(s=>Kun.zastav(s)); snezi=false; $('#domu').hidden=true; const R=$('#hra'); R.hidden=false; R.innerHTML=''; const h=HRY[id];
  const hl=div(R,'hlavicka'); const zp=btn(hl,'zpet','<svg viewBox="0 0 24 24"><path d="M15 4 L7 12 L15 20" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>',()=>{ Zvuk.klik(); ukonci(); zk?(domu(),nastaveni()):domu(); }); zp.setAttribute('aria-label','Zpět');
  const uk=div(hl,'ukol'), tec=div(hl,'tecky'), pl=div(R,'plocha'); let pom=null, pb=null;
  const a=A={ziva:true,uklid:[],kdo:k,jm:LIDE[k].j,id,el:pl,zk,
    svg(w,h2,html=''){ const s=document.createElementNS(H.NS,'svg'); s.setAttribute('viewBox',`0 0 ${w} ${h2}`); s.setAttribute('class','pl'); s.innerHTML=html; pl.appendChild(s); return s; },
    cas(fn,ms){ const t=setTimeout(()=>{ if(a.ziva) fn(); },ms); a.uklid.push(()=>clearTimeout(t)); return t; },
    cek:ms=>new Promise(r=>a.cas(r,ms)),
    smycka(fn){ let p=performance.now(), r, konec=false; const k2=t=>{ if(!a.ziva||konec) return; const d=Math.min(.05,Math.max(0,(t-p)/1000)); p=t; fn(d,t/1000); r=requestAnimationFrame(k2); }; r=requestAnimationFrame(k2); const st=()=>{ konec=true; cancelAnimationFrame(r); }; a.uklid.push(st); return st; },
    na(c,t,fn,o){ c.addEventListener(t,fn,o); a.uklid.push(()=>c.removeEventListener(t,fn,o)); },
    hudba(...x){ a._h?.stop(); a._h=Zvuk.hraj(...x); a.uklid.push(()=>a._h?.stop()); return a._h; }, ticho(){ a._h?.stop(); a._h=null; },
    rekni(t){ uk.textContent=t; },
    postup(i,n){ tec.innerHTML=Array.from({length:n},(_,j)=>`<i class="${j<i?'je':''}"></i>`).join(''); },
    pomoc(fn,po=35){ pom=fn; a.cas(()=>a.nabidni(),po*1000); },
    nabidni(){ if(pom&&!pb&&a.ziva&&!a.konec) pb=btn(hl,'pomoz','Pomoz mi',()=>{ Zvuk.klik(); if(!a.konec) pom(); }); },
    obrazek(d){ if(zk) return; S.galerie.push({kdo:k,d}); if(!uloz()){ S.galerie.pop(); uloz(); } },
    hotovo(t='Hotovo!'){ if(a.konec||!a.ziva) return; a.konec=true; pb?.remove(); a.rekni(t); Zvuk.hotovo(); a.cas(()=>odhal(k,id,zk),1500); }};
  window.__hra=a; a.rekni(h.ukol||h.jak); h.start(a); a.pomocFn=()=>pom&&pom(); };

/* ---------- číslo dárku ---------- */
const odhal=(k,id,zk)=>{ let c=null; if(!zk){ c=H.jeden(zbyva(k)); if(c!=null){ S.vydano.push({kdo:k,cislo:c,hra:id}); S.ukaz={kdo:k,cislo:c}; const f=S.fronta[k]; const i=f.indexOf(id); if(i>=0) f.push(...f.splice(i,1)); uloz(); } } ukonci(); $('#hra').hidden=true; $('#domu').hidden=false; $('#darky').innerHTML=''; $('#nadpis').textContent=''; cedule(k,c,zk); };
const cedule=(k,c,zk)=>{ const o=otevri(), J=LIDE[k]; const kf=div(o,'konf'); kf.innerHTML=Array.from({length:34},(_,i)=>`<svg viewBox="-32 -32 64 64" width="${18+i%4*7}" style="left:${H.cis(0,100)}%;--dx:${H.cis(-120,120)}px;animation-duration:${3.4+i%7*.5}s;animation-delay:${-i*.19}s">${i%3?V.hvezda5(0,0,28,['#ffd25e','#fff','#ff8f9a'][i%3],'none'):K.vec('vlocka').replace(/#4bb4f0/g,'#fff')}</svg>`).join('');
  const w=div(o,'odhal'); w.innerHTML=`<svg class="cedule" viewBox="0 0 300 360"><path d="M150 0 C130 26 172 34 150 62" fill="none" stroke="#d8202f" stroke-width="7"/><path d="M40 118 L98 54 H202 L260 118 V340 Q260 352 248 352 H52 Q40 352 40 340Z" fill="#fff8e6" stroke="#e7b23a" stroke-width="7" stroke-linejoin="round"/><circle cx="150" cy="80" r="13" fill="#0b4a80" stroke="#e7b23a" stroke-width="5"/><text x="150" y="148" text-anchor="middle" font-family="Berkshire Swash,cursive" font-size="38" fill="#0b2f55">${J.j}</text><text x="150" y="178" text-anchor="middle" font-family="Baloo 2,Arial" font-weight="700" font-size="21" fill="#0b2f55">${zk?'jen nanečisto':'dárek číslo'}</text><text x="150" y="304" text-anchor="middle" font-family="Berkshire Swash,cursive" font-size="138" fill="#d8202f" id="cislo">${zk?'?':c}</text></svg>`;
  btn(w,'tl',zk?'Zpět do nastavení':'Mám ho, další!',()=>{ Zvuk.klik(); if(zk){ domu(); nastaveni(); return; } S.ukaz=null; uloz(); domu(); if(vseHotovo()) Zvuk.fanfara(); }).id='dalsi'; Zvuk.fanfara(); };
const galerie=()=>{ const n=div(otevri(),'nast','<h2>Kreslené poslepu</h2>'), q=div(n,'gal'); S.galerie.forEach(x=>{ const i=new Image(); i.src=x.d; i.alt=LIDE[x.kdo].j; q.appendChild(i); }); btn(n,'tl','Zavřít',domu); };

/* ---------- nastavení ---------- */
let vyb='Z';
const nastaveni=()=>{ const sc=O.querySelector('.nast')?.scrollTop||0, n=div(otevri(),'nast'); n.innerHTML=`<h2>Která čísla jsou čí?</h2><p>Vyber člověka a ťukni na čísla jeho dárků. Druhým ťuknutím číslo zrušíš.</p>`;
  const kd=div(n,'kdo'); for(const k of KDO){ const b=btn(kd,k===vyb?'je':'',`${LIDE[k].j}<br><small>${S.cisla[k].length} ${S.cisla[k].length===1?'dárek':S.cisla[k].length>1&&S.cisla[k].length<5?'dárky':'dárků'}</small>`,()=>{ vyb=k; nastaveni(); }); b.style.setProperty('--c',LIDE[k].c); b.style.setProperty('--t',LIDE[k].t); }
  const ci=div(n,'cis'); for(let c=1;c<=S.max;c++){ const k=KDO.find(q=>S.cisla[q].includes(c)), d=S.vydano.some(v=>v.cislo===c); const b=btn(ci,d?'d':'',c,()=>{ if(d) return; Zvuk.klik(); if(k) S.cisla[k]=S.cisla[k].filter(x=>x!==c); if(k!==vyb) S.cisla[vyb].push(c); uloz(); nastaveni(); }); if(k){ b.style.background=LIDE[k].c; b.style.color=LIDE[k].t; } }
  const r=div(n,'rad'); btn(r,'tl z','Hotovo, začínáme',()=>{ if(!nastaveno()) return hlaska('Chybí čísla','Bez čísel by aplikace neměla co ukázat. Zadej je, nebo je nech rozdělit náhodně.','Zpět',nastaveni); domu(); }).id='hotovoN';
  if(!S.vydano.length){ btn(r,'tl b','Rozdělit náhodně',()=>{ const p=mich(Array.from({length:30},(_,i)=>i+1)); for(const k of KDO) S.cisla[k]=p.splice(0,LIDE[k].n).sort((a,b)=>a-b); uloz(); nastaveni(); }).id='nahodne'; }
  btn(r,'tl b',S.max<60?'Přidat další čísla':'Jen do 30',()=>{ S.max=S.max<60?S.max+10:30; uloz(); nastaveni(); });
  if(KDO.some(k=>S.cisla[k].length)){ div(n,'','<h3>Seznam pro popsání dárků</h3>'+KDO.filter(k=>S.cisla[k].length).map(k=>`<p><b>${LIDE[k].j}:</b> ${[...S.cisla[k]].sort((a,b)=>a-b).join(', ')}</p>`).join('')); }
  if(S.vydano.length){ div(n,'','<h3>Už rozdané</h3>'); const v=div(n,'vyd'); S.vydano.forEach(x=>{ const s=document.createElement('span'); s.textContent=`${LIDE[x.kdo].j} ${x.cislo}`; s.style.background=LIDE[x.kdo].c; s.style.color=LIDE[x.kdo].t; v.appendChild(s); });
    const q=div(n,'rad'); btn(q,'tl b','Vrátit poslední číslo',()=>{ S.vydano.pop(); S.ukaz=null; uloz(); nastaveni(); }); let jist=false; const z=btn(q,'tl b','Začít od začátku',()=>{ if(!jist){ jist=true; z.textContent='Opravdu? Ťukni znovu'; z.style.background='#ffd25e'; return; } S.vydano=[]; S.galerie=[]; S.ukaz=null; uloz(); nastaveni(); }); z.id='odzacatku'; }
  div(n,'','<h3>Vyzkoušet nanečisto</h3><p>Žádné číslo se neukáže ani neodečte.</p>'); for(const k of KDO){ const q=div(n,'zkus'); LIDE[k].hry.forEach(id=>{ const b=btn(q,'',HRY[id].jmeno,()=>karta(k,id,true)); b.style.boxShadow=`inset 0 0 0 3px ${LIDE[k].c}`; }); }
  n.scrollTop=sc; };
/* hvězda: podržet 3 s. V úvodu nastavení, ve hře možnost dát číslo rovnou. */
{ const h=$('#hvezda'); let t=0; const pust=()=>{ clearTimeout(t); h.classList.remove('drzi'); };
  h.addEventListener('pointerdown',e=>{ e.preventDefault(); if(!$('#okno').hidden) return; h.classList.add('drzi'); t=setTimeout(()=>{ pust(); if(A&&!A.konec){ const a=A, k=div(div(otevri(),'karta'),'tx','<h2>Pro rodiče</h2><p>Přeskočit hru a rovnou ukázat číslo?</p>'); btn(k,'tl','Dát číslo rovnou',()=>{ zavri(); a.hotovo('Hotovo!'); }).id='rovnou'; btn(k,'tl b','Pokračovat ve hře',zavri); btn(k,'tl b','Zpět na úvod',()=>{ ukonci(); domu(); }); } else if(!A) nastaveni(); },3000); });
  for(const x of ['pointerup','pointercancel','pointerleave']) h.addEventListener(x,pust); h.addEventListener('contextmenu',e=>e.preventDefault()); }
document.addEventListener('dblclick',e=>e.preventDefault()); document.addEventListener('gesturestart',e=>e.preventDefault());
/* ať iPad při rozdávání neusne */
let bdi=null; const vzhuru=async()=>{ if(bdi||document.hidden||!navigator.wakeLock) return; try{ bdi=await navigator.wakeLock.request('screen'); bdi.addEventListener('release',()=>bdi=null); }catch(e){} }; addEventListener('pointerup',vzhuru,{passive:true}); document.addEventListener('visibilitychange',vzhuru);
window.__app={S:()=>S,hraj,karta,LIDE,domu,nastaveni,naRade};
domu(); if(S.ukaz) cedule(S.ukaz.kdo,S.ukaz.cislo); else if(!nastaveno()) nastaveni();
}
