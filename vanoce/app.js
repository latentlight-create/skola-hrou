/* Úvod, spouštění her, pozvánka pro dárek a skryté nastavení. Stav žije jen v tomhle zařízení (localStorage). */
'use strict';
{ const {mich,div,btn}=H, $=s=>document.querySelector(s), KL='vanoce-darky-2026-b';
const LIDE={Z:{j:'Zorka',c:'#d8202f',m:'#ffe9a8',t:'#fff',n:10,hry:['konik','strom','pexeso','snehulak','rozdily','bludiste','vlocky','jesle'],uceni:['iy','nasob','deleni','scitani','ulohy','hodiny','rady','porovnej','vetrelec','pribuzna','bytbit']},
  L:{j:'Lada',c:'#f2b632',m:'#c8202f',t:'#0b2f55',n:10,hry:['sifra','husky','koleda','zmizelo','vez','detektiv','skorapky','sudoku','svetla','kviz','osmismerka','presmycky'],uceni:['rovnice','plemena','shoda','zlomky','mesta','anglicky','sever']},
  M:{j:'Máma',c:'#2c9a5f',m:'#fff',t:'#fff',n:5,hry:['holkyM','tanec','cukrovi','kolecko','pantomimaM']},
  T:{j:'Táta',c:'#2b6cb8',m:'#fff',t:'#fff',n:5,hry:['zpev','pantomimaT','poslepu','kapr','holkyT']}}, KDO=Object.keys(LIDE);
/* předvádění vybraná v nastavení (čísla 1–10 podle pořadí v hry-zive.js) */
const VYBER={Z:[1,3,4,6,8],L:[1,2,3,4,8],M:[1,2,5,6,7],T:[1,2,3,5,7]}, vychozi=()=>Object.fromEntries(KDO.map(k=>[k,VYBER[k].map(i=>'p'+k+i)]));
const vse=(k,z=S.zive[k])=>[...LIDE[k].hry,...(LIDE[k].uceni||[]),...z];
const novy=()=>({pocet:Object.fromEntries(KDO.map(k=>[k,LIDE[k].n])),vydano:[],zive:vychozi(),ukaz:null,galerie:[]});
let S=novy(); try{ const u=JSON.parse(localStorage.getItem(KL)); if(u&&u.pocet){ S=Object.assign(novy(),u); } }catch(e){}
const uloz=()=>{ try{ localStorage.setItem(KL,JSON.stringify(S)); return true; }catch(e){ return false; } };
/* co už dotyčný splnil; když splní úplně všechno, nabídka se zase otevře */
const pouzite=k=>{ const b=new Set(S.vydano.filter(v=>v.kdo===k).map(v=>v.hra)); return vse(k).every(i=>b.has(i))?new Set():b; };
const dano=k=>S.vydano.filter(v=>v.kdo===k).length, zbyva=k=>S.pocet[k]-dano(k), vseHotovo=()=>KDO.every(k=>zbyva(k)<=0);
/* kdo je na řadě: kdo má zatím nejmenší podíl svých dárků, ale ne dvakrát po sobě */
const naRade=()=>{ const po=S.vydano.at(-1)?.kdo, a=KDO.filter(k=>zbyva(k)>0), b=a.length>1?a.filter(k=>k!==po):a; return b.sort((x,y)=>dano(x)/S.pocet[x]-dano(y)/S.pocet[y])[0]; };

/* ---------- úvod ---------- */
$('#scena').innerHTML=V.obloha(); const sobi=V.sprezeni($('#scena .vScena'));
const darekSVG=(k,otevreny)=>{ const o=LIDE[k]; return `<svg viewBox="-10 -54 180 208">${otevreny?`<rect x="0" y="36" width="160" height="112" rx="6" fill="${o.c}"/><rect x="0" y="36" width="160" height="16" fill="#000" opacity=".28"/>${V.hvezda5(80,12,34)}<g transform="rotate(-27 -8 36)"><rect x="-8" y="12" width="176" height="25" rx="6" fill="${o.c}"/><rect x="-8" y="31" width="176" height="6" fill="#000" opacity=".18"/></g>`:`${V.darek(0,20,160,128,o.c,o.m)}<path d="M-8 26 Q10 8 38 15 T92 13 T140 16 T168 26 Q150 34 128 27 T78 28 T30 28 T-8 26Z" fill="#fff"/>`}<rect x="12" y="66" width="136" height="60" rx="13" fill="#fff"/><text x="80" y="109" text-anchor="middle" font-family="Berkshire Swash,cursive" font-size="42" fill="#a3121f">${o.j}</text></svg>`; };
const domu=()=>{ $('#hra').hidden=true; $('#domu').hidden=false; zavri(); const r=naRade();
  $('#nadpis').textContent=vseHotovo()?'Veselé Vánoce!':r?`Na řadě je ${LIDE[r].j}`:'Kdo si jde pro dárek?';
  $('#darky').innerHTML=''; for(const k of KDO){ const hot=zbyva(k)<=0; const b=btn($('#darky'),'dar'+(k===r?' rada':''),darekSVG(k,hot),()=>klepni(k)); b.dataset.k=k; b.setAttribute('aria-label',LIDE[k].j); }
  if(vseHotovo()&&S.galerie.length){ const b=btn($('#darky'),'tl','Prohlédnout obrázky',galerie); b.style.gridColumn='1/-1'; b.style.justifySelf='center'; }
  sobi.forEach(k=>Kun.animuj(k)); snezi=true; requestAnimationFrame(snih); };
const klepni=k=>{ Zvuk.klik(); posun=0; if(zbyva(k)>0) return nabidka(k); const t=div(div(otevri(),'karta'),'tx',`<h2>${LIDE[k].j}</h2><p>Tady už je hotovo. Zbyl pod stromečkem ještě nějaký dárek?</p>`), r=div(t,'rad'); btn(r,'tl','Ano, hrajeme dál',()=>{ Zvuk.klik(); nabidka(k); }); btn(r,'tl b','Zpět',()=>{ Zvuk.klik(); domu(); }); };
/* hry, předvádění a učivo rovnoměrně promíchané; pořadí je pokaždé stejné, aby se v něm dalo hledat */
const los=t=>{ let h=2166136261; for(const c of t+'vanoce') h=Math.imul(h^c.charCodeAt(0),16777619); return ((h^h>>>15)>>>0)/4294967296; };
const michane=k=>[LIDE[k].hry,ZIVE[k].filter(i=>S.zive[k].includes(i)),LIDE[k].uceni||[]].flatMap(g=>[...g].sort((x,y)=>los(x)-los(y)).map((id,i)=>[id,(i+.15+los(id+'x')*.7)/g.length])).sort((x,y)=>x[1]-y[1]).map(x=>x[0]);
/* nabídka aktivit; splněné jsou označené a znovu už vybrat nejdou */
let posun=0; const nabidka=k=>{ const J=LIDE[k], b=pouzite(k), n=div(otevri(),'nab'); O.classList.add('plne'); n.style.setProperty('--c',J.c); n.style.setProperty('--t',J.t); const h=div(n,'nabh'); const z=btn(h,'zpet','<svg viewBox="0 0 24 24"><path d="M15 4 L7 12 L15 20" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>',()=>{ Zvuk.klik(); domu(); }); z.setAttribute('aria-label','Zpět'); div(h,'','<h2></h2>').firstChild.textContent=`${{Z:'Zorko',L:'Lado',M:'Mámo',T:'Táto'}[k]}, co si vybereš?`; const te=div(n,'nabt');
  const vyb=michane(k), m=div(te,'mriz'+(vyb.length<13?' malo':'')); for(const id of vyb){ const je=b.has(id), q=btn(m,'dl'+(je?' pouz':''),`<svg viewBox="0 0 320 190">${OBR[HRY[id].obr]()}</svg><b>${HRY[id].jmeno}</b>${je?'<i><svg viewBox="0 0 40 40"><path d="M9 21 L17 29 L32 11" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>Splněno</i>':''}`,()=>{ if(je) return; Zvuk.klik(); posun=te.scrollTop; karta(k,id); }); dopln(q); q.dataset.id=id; q.disabled=je; } te.scrollTop=posun; };
let snezi=false; const C=$('#snih'), cx=C.getContext('2d'), VL=Array.from({length:90},()=>({x:Math.random(),y:Math.random(),r:1+Math.random()*2.6,v:.03+Math.random()*.05,f:Math.random()*6})); let pt=0;
const rozmer=()=>{ C.width=innerWidth; C.height=innerHeight; }; rozmer(); addEventListener('resize',rozmer);
const snih=t=>{ const W=C.width,h=C.height,d=Math.min(.05,(t-pt)/1000); if(t===pt) return; pt=t; cx.clearRect(0,0,W,h); cx.fillStyle='#fff'; for(const s of VL){ s.y+=s.v*d; if(s.y>1.02){ s.y=-.02; s.x=Math.random(); } cx.globalAlpha=.35+s.r/5; cx.beginPath(); cx.arc((s.x+Math.sin(t/2500+s.f)*.012)*W,s.y*h,s.r,0,7); cx.fill(); } if(snezi) requestAnimationFrame(snih); };

/* ---------- okna ---------- */
const O=$('#okno'); const zavri=()=>{ O.hidden=true; O.innerHTML=''; O.onclick=null; }; const otevri=()=>{ O.innerHTML=''; O.classList.remove('plne'); O.hidden=false; O.scrollTop=0; return O; };
const hlaska=(n,t,a='Dobře',fn)=>{ const k=div(div(otevri(),'karta'),'tx',`<h2>${n}</h2><p>${t}</p>`); btn(k,'tl',a,()=>{ Zvuk.klik(); zavri(); fn&&fn(); }); };
const karta=(k,id,zk)=>{ const h=HRY[id], ka=div(otevri(),'karta',`<svg class="ob" viewBox="0 0 320 190">${OBR[h.obr]()}</svg>`); dopln(ka); const tx=div(ka,'tx',`<h2>${h.jmeno}</h2><p>${h.jak}</p>`), r=div(tx,'rad');
  btn(r,'tl','Jdu na to',()=>{ Zvuk.klik(); hraj(k,id,zk); }).id='start';
  btn(r,'tl b',zk?'Zpět':'Vybrat jinou',()=>{ Zvuk.klik(); zk?nastaveni():nabidka(k); }); };
const dopln=r=>{ const k=r.querySelector('#KUN'); if(k){ const z=Kun.vytvor({barva:'ryzak',seed:4,stin:false,uzdecka:true}); z.chod('cval'); z.krok(.16); k.removeAttribute('id'); H.zvire(k,z,136,158,140); }
  const p=r.querySelector('#PES'); if(p){ p.removeAttribute('id'); [128,206].forEach((x,i)=>{ const z=Pes.vytvor({plemeno:'husky',seed:x,stin:false}); z.chod('cval'); z.krok(.1+i*.09); H.zvire(p,z,x,157,108); }); } };

/* ---------- hra ---------- */
let A=null; const ukonci=()=>{ if(!A) return; A.ziva=false; A.uklid.forEach(f=>f()); A=null; window.__hra=null; };
const hraj=(k,id,zk)=>{ ukonci(); zavri(); sobi.forEach(s=>Kun.zastav(s)); snezi=false; $('#domu').hidden=true; const R=$('#hra'); R.hidden=false; R.innerHTML=''; const h=HRY[id];
  const hl=div(R,'hlavicka'); const zp=btn(hl,'zpet','<svg viewBox="0 0 24 24"><path d="M15 4 L7 12 L15 20" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>',()=>{ Zvuk.klik(); ukonci(); domu(); zk?nastaveni():nabidka(k); }); zp.setAttribute('aria-label','Zpět');
  const uk=div(hl,'ukol'), tec=div(hl,'tecky'), pl=div(R,'plocha'); let pom=null, pb=null;
  const a=A={ziva:true,uklid:[],kdo:k,jm:LIDE[k].j,id,el:pl,zk,
    svg(w,h2,html=''){ const s=document.createElementNS(H.NS,'svg'); s.setAttribute('viewBox',`0 0 ${w} ${h2}`); s.setAttribute('class','pl'); s.innerHTML=html; pl.appendChild(s); return s; },
    cas(fn,ms){ const t=setTimeout(()=>{ if(a.ziva) fn(); },ms); a.uklid.push(()=>clearTimeout(t)); return t; },
    cek:ms=>new Promise(r=>a.cas(r,ms)),
    smycka(fn){ let p=performance.now(), r, konec=false; const k2=t=>{ if(!a.ziva||konec) return; const d=Math.min(.05,Math.max(0,(t-p)/1000)); p=t; fn(d,t/1000); r=requestAnimationFrame(k2); }; r=requestAnimationFrame(k2); const st=()=>{ konec=true; cancelAnimationFrame(r); }; a.uklid.push(st); return st; },
    na(c,t,fn,o){ c.addEventListener(t,fn,o); a.uklid.push(()=>c.removeEventListener(t,fn,o)); },
    hudba(...x){ a._h?.stop(); a._h=Zvuk.hraj(...x); a.uklid.push(()=>a._h?.stop()); return a._h; }, ticho(){ a._h?.stop(); a._h=null; },
    rekni(t){ uk.textContent=t; },
    /* časomíra: po vypršení zavolá konec() */
    odpocet(sek,konec){ a._c?.(); const b=div(R,'cas','<i></i><b></b>'); hl.after(b); let z=sek,ps=-1; const st=a.smycka(d=>{ if(a.konec) return stop(); z-=d; const c=Math.max(0,Math.ceil(z)); b.firstChild.style.transform=`scaleX(${Math.max(0,z/sek)})`; if(c!==ps){ ps=c; b.lastChild.textContent=c; b.classList.toggle('spech',c<=5); if(c<=5&&c>0) Zvuk.ton(c<=2?1100:880,0,.09,.13,'triangle'); } if(z<=0){ stop(); konec(); } }); const stop=()=>{ st(); b.remove(); a._c=null; }; a._c=stop; return {stop,uber(x){ z-=x; b.classList.remove('tres'); void b.offsetWidth; b.classList.add('tres'); }}; },
    async start321(t){ const o=div(pl,'tri',`<p>${t}</p><b class="sw"></b>`); for(const c of [3,2,1]){ o.lastChild.textContent=c; Zvuk.ton(440,0,.15,.14,'triangle'); await a.cek(650); } Zvuk.ton(880,0,.3,.16,'triangle'); o.remove(); },
    postup(i,n){ tec.innerHTML=Array.from({length:n},(_,j)=>`<i class="${j<i?'je':''}"></i>`).join(''); },
    pomoc(fn,po=35){ pom=fn; a.cas(()=>a.nabidni(),po*1000); },
    nabidni(){ if(pom&&!pb&&a.ziva&&!a.konec) pb=btn(hl,'pomoz','Pomoz mi',()=>{ Zvuk.klik(); if(!a.konec) pom(); }); },
    obrazek(d){ if(zk) return; S.galerie.push({kdo:k,d}); if(!uloz()){ S.galerie.pop(); uloz(); } },
    hotovo(t='Hotovo!'){ if(a.konec||!a.ziva) return; a.konec=true; pb?.remove(); a.rekni(t); Zvuk.hotovo(); a.cas(()=>odhal(k,id,zk),1500); }};
  window.__hra=a; a.rekni(h.ukol||h.jak); h.start(a); a.pomocFn=()=>pom&&pom(); };

/* ---------- pozvánka pro dárek ---------- */
const odhal=(k,id,zk)=>{ if(!zk){ S.vydano.push({kdo:k,hra:id}); S.ukaz={kdo:k}; uloz(); } ukonci(); $('#hra').hidden=true; $('#domu').hidden=false; $('#darky').innerHTML=''; $('#nadpis').textContent=''; cedule(k,zk); };
const cedule=(k,zk)=>{ const o=otevri(), J=LIDE[k]; const kf=div(o,'konf'); kf.innerHTML=Array.from({length:34},(_,i)=>`<svg viewBox="-32 -32 64 64" width="${18+i%4*7}" style="left:${H.cis(0,100)}%;--dx:${H.cis(-120,120)}px;animation-duration:${3.4+i%7*.5}s;animation-delay:${-i*.19}s">${i%3?V.hvezda5(0,0,28,['#ffd25e','#fff','#ff8f9a'][i%3],'none'):K.vec('vlocka').replace(/#4bb4f0/g,'#fff')}</svg>`).join('');
  const w=div(o,'odhal'); w.innerHTML=`<svg class="cedule" viewBox="0 0 300 360" id="cislo" role="img" aria-label="${J.j}, vyber si dárek pod stromečkem"><path d="M150 0 C130 26 172 34 150 62" fill="none" stroke="#d8202f" stroke-width="7"/><path d="M40 118 L98 54 H202 L260 118 V340 Q260 352 248 352 H52 Q40 352 40 340Z" fill="#fff8e6" stroke="#e7b23a" stroke-width="7" stroke-linejoin="round"/><circle cx="150" cy="80" r="13" fill="#0b4a80" stroke="#e7b23a" stroke-width="5"/><text x="150" y="146" text-anchor="middle" font-family="Berkshire Swash,cursive" font-size="44" fill="#d8202f">${J.j}</text><g class="skace">${V.darek(104,186,92,78,J.c,J.m)}</g><g font-family="Baloo 2,Arial" font-weight="800" text-anchor="middle" fill="#0b2f55"><text x="150" y="300" font-size="26">${zk?'Jen nanečisto':'Vyber si dárek'}</text><text x="150" y="328" font-size="22">${zk?'nic se nezapsalo':'pod stromečkem!'}</text></g></svg>`;
  btn(w,'tl',zk?'Zpět do nastavení':'Mám ho, další!',()=>{ Zvuk.klik(); if(zk){ domu(); nastaveni(); return; } S.ukaz=null; uloz(); domu(); if(vseHotovo()) Zvuk.fanfara(); }).id='dalsi'; Zvuk.fanfara(); };
const galerie=()=>{ const n=div(otevri(),'nast','<h2>Kreslené poslepu</h2>'), q=div(n,'gal'); S.galerie.forEach(x=>{ const i=new Image(); i.src=x.d; i.alt=LIDE[x.kdo].j; q.appendChild(i); }); btn(n,'tl','Zavřít',domu); };

/* ---------- nastavení ---------- */
const nastaveni=()=>{ const sc=O.querySelector('.nast')?.scrollTop||0, n=div(otevri(),'nast'); n.innerHTML='<h2>Nastavení</h2><p>Kolik dárků má kdo pod stromečkem? Podle toho aplikace napovídá, kdo je na řadě, a pozná konec. Nikde jinde se to neukazuje.</p>';
  const kd=div(n,'kdo'); for(const k of KDO){ const w=div(kd,'krok',`<b>${LIDE[k].j}</b><span>${S.pocet[k]}</span><small>splněno ${dano(k)}</small>`); w.style.background=LIDE[k].c; w.style.color=LIDE[k].t; for(const [z,d] of [['−',-1],['+',1]]){ const b=btn(w,'',z,()=>{ Zvuk.klik(); S.pocet[k]=Math.max(0,Math.min(40,S.pocet[k]+d)); uloz(); nastaveni(); }); b.setAttribute('aria-label',`${LIDE[k].j} ${d>0?'přidat':'ubrat'}`); } }
  div(n,'','<h3>Co se bude předvádět naživo</h3><p>Ťuknutím přidáš nebo ubereš. Vybrané se ukážou v nabídce toho, komu patří.</p>'); for(const k of KDO){ const h=document.createElement('h4'); h.textContent=`${LIDE[k].j}: vybráno ${S.zive[k].length}`; n.appendChild(h); const v=div(n,'vyb'); v.style.setProperty('--c',LIDE[k].c); v.style.setProperty('--t',LIDE[k].t); ZIVE[k].forEach((id,i)=>{ const je=S.zive[k].includes(id), b=btn(v,je?'je':'',`<i>${je?'✓':''}</i>${i+1}. ${HRY[id].jmeno}`,()=>{ Zvuk.klik(); S.zive[k]=je?S.zive[k].filter(x=>x!==id):[...S.zive[k],id]; uloz(); nastaveni(); }); b.dataset.id=id; b.setAttribute('aria-pressed',je); }); }
  const r=div(n,'rad'); btn(r,'tl z','Hotovo',()=>domu()).id='hotovoN';
  if(S.vydano.length){ btn(r,'tl b',`Vrátit poslední (${LIDE[S.vydano.at(-1).kdo].j})`,()=>{ S.vydano.pop(); S.ukaz=null; uloz(); nastaveni(); }); let jist=false; const z=btn(r,'tl b','Začít od začátku',()=>{ if(!jist){ jist=true; z.textContent='Opravdu? Ťukni znovu'; z.style.background='#ffd25e'; return; } const p=S.pocet,z=S.zive; S=novy(); S.pocet=p; S.zive=z; uloz(); nastaveni(); }); z.id='odzacatku'; }
  div(n,'','<h3>Vyzkoušet nanečisto</h3><p>Nikam se to nezapíše.</p>'); for(const k of KDO){ const q=div(n,'zkus'); vse(k,ZIVE[k]).forEach(id=>{ const b=btn(q,'',HRY[id].jmeno,()=>karta(k,id,true)); b.style.boxShadow=`inset 0 0 0 3px ${LIDE[k].c}`; }); }
  n.scrollTop=sc; };
/* hvězda: podržet 3 s. V úvodu nastavení, ve hře možnost dát číslo rovnou. */
{ const h=$('#hvezda'); let t=0; const pust=()=>{ clearTimeout(t); h.classList.remove('drzi'); };
  h.addEventListener('pointerdown',e=>{ e.preventDefault(); if(!$('#okno').hidden) return; h.classList.add('drzi'); t=setTimeout(()=>{ pust(); if(A&&!A.konec){ const a=A, k=div(div(otevri(),'karta'),'tx','<h2>Pro rodiče</h2><p>Přeskočit hru a rovnou jít pro dárek?</p>'); btn(k,'tl','Přeskočit hru',()=>{ zavri(); a.hotovo('Hotovo!'); }).id='rovnou'; btn(k,'tl b','Pokračovat ve hře',zavri); btn(k,'tl b','Zpět na úvod',()=>{ ukonci(); domu(); }); } else if(!A) nastaveni(); },3000); });
  for(const x of ['pointerup','pointercancel','pointerleave']) h.addEventListener(x,pust); h.addEventListener('contextmenu',e=>e.preventDefault()); }
document.addEventListener('dblclick',e=>e.preventDefault()); document.addEventListener('gesturestart',e=>e.preventDefault());
/* ať iPad při rozdávání neusne */
let bdi=null; const vzhuru=async()=>{ if(bdi||document.hidden||!navigator.wakeLock) return; try{ bdi=await navigator.wakeLock.request('screen'); bdi.addEventListener('release',()=>bdi=null); }catch(e){} }; addEventListener('pointerup',vzhuru,{passive:true}); document.addEventListener('visibilitychange',vzhuru);
window.__app={vse,S:()=>S,hraj,karta,LIDE,domu,nastaveni,naRade};
domu(); if(S.ukaz) cedule(S.ukaz.kdo);
}
