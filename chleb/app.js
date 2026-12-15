/* Příběh chleba – motor stránky (stav, domov, kroky, odměny, finále). Úlohy jsou v hry.js, obsah v data.js. */
'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const TEST=/[?&]test\b/.test(location.search), DEMO=TEST&&/[?&]demo=/.test(location.search);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const bezTagu=t=>String(t).replace(/<[^>]+>/g,'');

/* ---------- zvuky ---------- */
const Snd={ctx:null,muted:false,
  init(){ if(!this.ctx){ try{ this.ctx=new (window.AudioContext||window.webkitAudioContext)(); }catch(e){} } if(this.ctx&&this.ctx.state==='suspended') this.ctx.resume().catch(()=>{}); },
  tone(f,dur,o={}){ if(!this.ctx||this.muted) return; const c=this.ctx,t=c.currentTime+(o.at||0),os=c.createOscillator(),g=c.createGain(); os.type=o.type||'sine'; os.frequency.setValueAtTime(f,t); if(o.slide) os.frequency.exponentialRampToValueAtTime(o.slide,t+dur); g.gain.setValueAtTime(0.0001,t); g.gain.linearRampToValueAtTime(o.vol||0.12,t+0.012); g.gain.exponentialRampToValueAtTime(0.0001,t+dur); os.connect(g).connect(c.destination); os.start(t); os.stop(t+dur+0.05); },
  noise(dur,o={}){ if(!this.ctx||this.muted) return; const c=this.ctx,n=Math.floor(c.sampleRate*dur),b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0); const tvar=o.tvar||(i=>Math.pow(1-i/n,1.5)); for(let i=0;i<n;i++) d[i]=(Math.random()*2-1)*tvar(i,n); const s=c.createBufferSource(); s.buffer=b; const f=c.createBiquadFilter(); f.type=o.type||'highpass'; f.frequency.value=o.f||1800; if(o.q) f.Q.value=o.q; const g=c.createGain(); g.gain.value=o.vol||.15; s.connect(f).connect(g).connect(c.destination); s.start(c.currentTime+(o.at||0)); },
  tick(){ this.tone(880,.06,{type:'triangle',vol:.08}); },
  ok(){ this.tone(660,.09,{type:'triangle',vol:.1}); this.tone(990,.16,{type:'triangle',vol:.08,at:.07}); },
  ding(){ [[784,0],[988,.08],[1319,.16]].forEach(([f,d])=>this.tone(f,.24,{type:'triangle',vol:.09,at:d})); },
  buzz(){ this.tone(220,.18,{type:'square',vol:.035,slide:150}); },
  fanfare(){ [[523,0],[659,.12],[784,.24],[1047,.36],[784,.52],[1047,.64]].forEach(([f,d])=>this.tone(f,.3,{type:'triangle',vol:.09,at:d})); },
  pop(){ this.tone(140,.25,{vol:.07,slide:60}); this.noise(.22,{type:'lowpass',f:1300,vol:.09}); },
  pero(){ this.noise(.07,{f:3200,vol:.1}); this.noise(.09,{f:2600,vol:.08,at:.08}); },
  zvonek(){ [[1568,0],[1319,.16],[1568,.32],[1319,.48]].forEach(([f,d])=>this.tone(f,.22,{type:'triangle',vol:.07,at:d})); },
  zrnka(){ for(let i=0;i<6;i++) this.noise(.03,{type:'bandpass',f:2500+Math.random()*2000,vol:.12,at:i*.035+Math.random()*.02}); },
  bouch(){ this.tone(110,.16,{vol:.12,slide:60}); this.noise(.12,{type:'lowpass',f:700,vol:.12}); },
  zbluk(){ this.tone(300,.12,{vol:.08,slide:700}); },
  voda(){ this.noise(.6,{type:'bandpass',f:900,q:.8,vol:.08,tvar:(i,n)=>Math.sin(Math.PI*i/n)}); },
  /* zatřesení krabičkou s moukou: hrubá chrastí, hladká tiše šustí */
  tres(typ){ const H={hladka:[5200,.025,.5],psenicna:[5200,.025,.5],polohruba:[3600,.05,1],zitna:[4400,.035,.7],celozrnna:[2800,.06,1.2],hruba:[2400,.09,1.6]}[typ]||[3000,.05,1];
    for(let k=0;k<6;k++) this.noise(.12,{type:'bandpass',f:H[0],q:H[2],vol:H[1]*2.2,at:k*.16,tvar:(i,n)=>Math.random()<.35?Math.sin(Math.PI*i/n):Math.sin(Math.PI*i/n)*.2}); },
  cink(){ [[2093,0],[2637,.06]].forEach(([f,d])=>this.tone(f,.3,{type:'sine',vol:.06,at:d})); }
};
document.addEventListener('pointerdown',()=>Snd.init(),{passive:true});

/* ---------- ikony ---------- */
function ikona(x){ if(typeof x==='string'&&x.startsWith('i:')){ const [n,f]=x.slice(2).split('|'); return `<i data-lucide="${n}" class="lic">${f||''}</i>`; } return x||''; }
function ikony(){ try{ if(window.lucide) lucide.createIcons(); }catch(e){} }

/* ---------- nahrané hlasy (hlas/<hash>.m4a), hlas prohlížeče jen jako záloha ---------- */
const hlasHash=s=>{ let x=5381; for(const ch of s) x=((x*33)^ch.codePointAt(0))>>>0; return x.toString(36); };
let hlasA=null, hlasBtn=null;
function hlasStop(){ if(hlasA){ hlasA.onerror=null; hlasA.onended=null; hlasA.pause(); hlasA=null; } if(hlasBtn){ hlasBtn.classList.remove('hraje'); hlasBtn=null; } try{ if(window.speechSynthesis) speechSynthesis.cancel(); }catch(e){} }
function precti(t,btn){ t=bezTagu(t); hlasStop(); let zaloha=false; if(btn){ hlasBtn=btn; btn.classList.add('hraje'); }
  const konec=()=>{ if(hlasBtn) hlasBtn.classList.remove('hraje'); };
  const tts=()=>{ if(zaloha||hlasA!==a) return; zaloha=true; hlasA=null; try{ const u=new SpeechSynthesisUtterance(t); u.lang='cs-CZ'; u.rate=.92; u.onend=konec; speechSynthesis.speak(u); }catch(e){ konec(); } };
  const a=new Audio('hlas/'+hlasHash(t)+'.m4a'); hlasA=a; a.onerror=tts; a.onended=konec;
  try{ const p=a.play(); if(p&&p.catch) p.catch(e=>{ if(e&&e.name!=='AbortError') tts(); }); }catch(e){ tts(); } }
const POSLECH=t=>`<button class="posl" data-cti="${esc(bezTagu(t))}">${ikona('i:volume-2|🔊')} Poslechni si</button>`;
document.addEventListener('click',e=>{ const b=e.target.closest('[data-cti]'); if(b){ Snd.tick(); precti(b.dataset.cti,b); } });

/* ---------- odměny ---------- */
const POCHVALY=['Výborně!','Správně!','Paráda!','Super!','Skvěle!','Tak je to!','Bravo!','Jupí!'];
const ZN_SVG=z=>`<svg viewBox="0 0 60 60" aria-hidden="true"><ellipse class="kruh" cx="30" cy="31" rx="24" ry="22"/><text x="30" y="45" text-anchor="middle" class="zn">${z}</text></svg>`;
function odmena(){ const f=$('#fb'); if(!f) return; f.insertAdjacentHTML('afterbegin',K.mysMala('radost'));
  const tx=f.querySelector('.fbt'); if(tx) tx.insertAdjacentHTML('afterbegin',`<b class="chvala">${pick(POCHVALY)}</b> `); Snd.zrnka(); }
function jiskry(el,n=10){ const r=el.getBoundingClientRect(), x=r.left+r.width/2, y=r.top+r.height/2, fx=$('#fx'); const B=['#e3a92b','#4f9a34','#d94a3a','#f6d27a','#8a4b1f','#2f7fc1'];
  for(let i=0;i<n;i++){ const s=document.createElement('i'); s.className='jiskra'+(i%2?' zrno':''); s.style.background=B[i%B.length]; s.style.left=(x-5)+'px'; s.style.top=(y-5)+'px'; fx.appendChild(s);
    const a=Math.random()*Math.PI*2, d=40+Math.random()*60;
    if(s.animate) s.animate([{transform:'translate(0,0) scale(1) rotate(0)',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d}px) scale(.3) rotate(${Math.random()*360}deg)`,opacity:0}],{duration:600+Math.random()*250,easing:'cubic-bezier(.2,.7,.4,1)',fill:'forwards'});
    setTimeout(()=>s.remove(),900); } }
function shake(el){ el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }
const FW={cv:null,cx:null,raf:0,end:0,rk:[],pt:[],W:0,H:0,
  start(ms){ this.cv=$('#fw'); this.cx=this.cv.getContext('2d'); this.cv.hidden=false; this.fit(); this.end=performance.now()+ms; if(!this.raf) this.raf=requestAnimationFrame(t=>this.loop(t)); },
  fit(){ if(!this.cv) return; const d=Math.min(2,window.devicePixelRatio||1); this.W=innerWidth; this.H=innerHeight; this.cv.width=this.W*d; this.cv.height=this.H*d; this.cx.setTransform(d,0,0,d,0,0); },
  stop(){ this.end=0; this.rk=[]; this.pt=[]; },
  loop(t){ const c=this.cx,W=this.W,H=this.H;
    if(t<this.end&&Math.random()<.065) this.rk.push({x:W*(.12+Math.random()*.76),y:H,vx:(Math.random()-.5)*1.6,vy:-(H*.012+Math.random()*H*.006),h:pick([45,30,120,200,350])});
    c.clearRect(0,0,W,H);
    for(const r of this.rk){ r.x+=r.vx; r.y+=r.vy; r.vy+=H*.00018; c.fillStyle=`hsl(${r.h},90%,58%)`; c.beginPath(); c.arc(r.x,r.y,3.2,0,7); c.fill(); if(r.vy>=-1){ r.dead=1; this.boom(r); } }
    this.rk=this.rk.filter(r=>!r.dead);
    c.lineWidth=3.6; c.lineCap='round';
    for(const p of this.pt){ const px=p.x,py=p.y; p.x+=p.vx; p.y+=p.vy; p.vx*=.985; p.vy=p.vy*.985+.06; p.a-=p.d; c.strokeStyle=`hsla(${p.h},90%,${p.l}%,${Math.max(0,p.a)})`; c.beginPath(); c.moveTo(px,py); c.lineTo(p.x,p.y); c.stroke(); }
    this.pt=this.pt.filter(p=>p.a>0);
    if(t<this.end||this.rk.length||this.pt.length) this.raf=requestAnimationFrame(t2=>this.loop(t2)); else { this.raf=0; c.clearRect(0,0,W,H); this.cv.hidden=true; } },
  boom(r){ const n=48+Math.floor(Math.random()*26), sp=2.2+Math.random()*2.6, h2=(r.h+40+Math.random()*90)%360;
    for(let i=0;i<n;i++){ const a=Math.PI*2*i/n, s=sp*(.55+Math.random()*.6); this.pt.push({x:r.x,y:r.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,a:1,d:.011+Math.random()*.01,h:i%3?r.h:h2,l:48+Math.random()*16}); }
    Snd.pop(); }
};

/* ---------- fotky z Wikimedia Commons ---------- */
const WM='https://upload.wikimedia.org/wikipedia/commons/';
const wm=(cesta,o={})=>{ const f=cesta.split('/').pop(); const orig=`${WM}${cesta}`; return {th:o.mala?orig:`${WM}thumb/${cesta}/500px-${f}`, big:o.mala||o.stredni?orig:`${WM}thumb/${cesta}/960px-${f}`}; };
function fotoHTML(key,cls){ const o=(window.OBRAZY||{})[key]; if(!o) return ''; return `<button class="foto ${cls||''}" data-foto="${key}" aria-label="Zvětšit: ${esc(o.t)}"><img src="${o.th}" alt="${esc(o.t)}" loading="lazy"${o.pos?` style="object-position:${o.pos}"`:''}><span class="lupa">${ikona('i:zoom-in|🔍')}</span></button>`; }
function ukazFoto(key){ const o=OBRAZY[key]; if(!o) return; const img=$('#lbImg'); img.src=o.big; img.alt=o.t; $('#lbCap').innerHTML=`<b>${esc(o.t)}</b><span>${esc(o.p)}</span><small>${esc(o.k)}</small>`; $('#lightbox').hidden=false; }
document.addEventListener('click',e=>{ const f=e.target.closest('[data-foto]'); if(f){ e.stopPropagation(); Snd.tick(); ukazFoto(f.dataset.foto); } },true);
function renderGalerie(){ $('#galGrid').innerHTML=Object.entries(OBRAZY).map(([k,o])=>`<figure class="gal">${fotoHTML(k)}<figcaption>${esc(o.t)}</figcaption></figure>`).join(''); }

/* ---------- stav ---------- */
const KEY='chleb-v1';
let store={hv:{},zn:{},muted:false,nove:null};
function load(){ try{ const s=JSON.parse(localStorage.getItem(KEY)||'null'); if(s&&typeof s==='object') store=Object.assign(store,s); }catch(e){} if(!store.hv||typeof store.hv!=='object') store.hv={}; if(!store.zn||typeof store.zn!=='object') store.zn={}; Snd.muted=!!store.muted; }
function save(){ try{ localStorage.setItem(KEY,JSON.stringify(store)); }catch(e){} }
let st=null, cleanupFn=null;
function cleanup(){ if(cleanupFn){ const f=cleanupFn; cleanupFn=null; f(); } hlasStop(); }
function updateHvezdy(){ $('#hvezdy').textContent=EX.reduce((a,e)=>a+(+store.hv[e.id]||0),0); }
function updateMute(){ $('#mute').innerHTML=ikona(store.muted?'i:volume-x|🔇':'i:volume-2|🔊'); ikony(); }
function show(id){ cleanup(); $('#home').hidden=id!=='home'; $('#ex').hidden=id!=='ex'; $('#back').hidden=id==='home'; window.scrollTo(0,0); }
const FOOT='<div class="fb" id="fb"></div><div class="nav" id="nav"></div>';
function fb(t,cls){ const f=$('#fb'); if(!f) return; f.innerHTML=t?`<span class="fbt">${t}</span>`:''; f.className='fb '+(cls||''); }

function renderHome(){
  st=null; $('#h1').textContent='Příběh chleba'; $('#sub').textContent='Prvouka · Řemesla a obchod · od zrnka až na stůl';
  const hlavni=EX.filter(e=>e.sk!=='navic'), hotovo=hlavni.filter(e=>store.hv[e.id]).length, vse=hotovo===hlavni.length;
  const nove=store.nove; store.nove=null; save();
  let posl=null, karty='';
  EX.forEach((e,i)=>{ if(e.sk!==posl){ posl=e.sk; const S=SKUPINY[e.sk]; karty+=`${karty?'</div>':''}<div class="skup">${ikona(S[1])} ${S[0]}</div><div class="karty">`; }
    const h=store.hv[e.id]||0, zn=store.zn[e.id];
    karty+=`<button class="exCard${h&&!zn?' hotove':''}" data-i="${i}" style="--c:${e.barva}">${zn?`<span class="zn" title="Nejlepší známka">${zn}</span>`:''}<span class="num">${i+1}</span><span class="mini">${K.ikOddil(e.ik)}</span><span class="tx"><b>${e.title}</b><small>${e.desc}</small><span class="hv">${'★'.repeat(h)}<span class="off">${'★'.repeat(3-h)}</span></span></span></button>`; });
  karty+='</div>';
  $('#home').innerHTML=`<div class="titul"><div class="mys">${K.mys('ok')}</div><div><h2>Příběh <span>chleba</span></h2>
      <p>Ahoj, já jsem myška <b>Zrnka</b> a bydlím ve mlýně. Ukážu ti, jak se z malého zrnka stane voňavý chleba – na poli, ve mlýně i v pekárně. Za každý oddíl upečeš jedno pečivo do výlohy! <span class="ruka">Zorko, jdeme na to!</span></p></div>
      <svg class="klasy" viewBox="0 0 100 80">${K.I.klas()}</svg></div>
    <div class="vyloha"><div class="vT"><span>Zorčina pekárna</span><small>upečeno ${hotovo} z ${hlavni.length}</small></div>
      <div class="police">${hlavni.map(e=>{ const ma=!!store.hv[e.id]; return `<div class="mistko${ma?'':' prazdne'}${nove===e.id?' nove':''}"><span class="pk">${K.pecivo(e.pecivo)}</span><small>${ma?K.PEC_JM[e.pecivo]:''}</small></div>`; }).join('')}</div></div>
    ${karty}
    ${vse?'<div class="banner">Výloha je plná – jsi opravdová pekařka!</div>':''}
    <div class="homeBtns"><button class="tipB" id="tipTahak">${ikona('i:book-open|📖')} Tahák – všechno důležité na jednom místě</button><button class="tipB" id="tipGal">${ikona('i:images|🖼️')} Skutečné fotky</button></div>`;
  updateHvezdy(); show('home'); ikony();
  if(nove){ const el=$('.mistko.nove'); if(el) setTimeout(()=>{ jiskry(el,14); Snd.cink(); },500); }
}
function startEx(i){ zavriFinale(); const ex=EX[i]; st={idx:i,ex,kroky:ex.kroky(),i:0,chyby:0,ck:0,done:false,perf:[]}; $('#h1').textContent=ex.title; show('ex'); renderKrok(); }
function renderKrok(){ cleanup(); const k=st.kroky[st.i]; st.done=false; st.ck=0; $('#sub').textContent=k.cast||st.ex.title; renderDots();
  const c=$('#card'); c.className='card typ-'+k.typ; c.innerHTML=''; R[k.typ](k,c); ikony(); void c.offsetWidth; c.classList.add('vjezd'); window.scrollTo(0,0); }
function renderDots(){ $('#dots').innerHTML=st.kroky.map((k,i)=>`<i class="${i<st.i||(i===st.i&&st.done)?(st.perf[i]?'ok':'done'):i===st.i?'cur':''}"></i>`).join(''); $('#pocet').textContent=`${st.i+1} / ${st.kroky.length}`; }
function chyba(msg){ st.chyby++; st.ck++; Snd.buzz(); fb(msg,'bad'); const f=$('#fb'); if(f) f.insertAdjacentHTML('afterbegin',K.mysMala('smutek')); }
function hotovo(msg,opt={}){ if(!st||st.done) return; st.done=true; st.perf[st.i]=st.ck===0; if(!opt.tichy) Snd.ding(); if(msg) fb(msg,opt.cls||'good'); if(!opt.bezOdmeny) odmena(); renderDots();
  const last=st.i===st.kroky.length-1; $('#nav').innerHTML=`<button class="dalsi" id="dalsiB">${last?'Hotovo!':'Další →'}</button>`; $('#dalsiB').addEventListener('click',dalsi); }
function dalsi(){ if(!st||!st.done) return; if(st.i>=st.kroky.length-1) finale(); else { st.i++; renderKrok(); } }
const ziva=(ja,k)=>st===ja&&!st.done&&st.kroky[st.i]===k;

/* ---------- známka ---------- */
function znamka(ch,n){ const p=(n-ch)/n; return p>=.9?1:p>=.75?2:p>=.5?3:p>=.25?4:5; }
const ZN_SLOVY={1:'výborně',2:'chvalitebně',3:'dobře',4:'dostatečně',5:'nedostatečně'};

/* ---------- finále: pekárna ---------- */
function finale(){
  cleanup(); const ex=st.ex, ch=st.chyby, idx=st.idx; let h=ch<=1?3:ch<=4?2:1; if(st.hvOverride) h=st.hvOverride;
  const prvne=!store.hv[ex.id];
  store.hv[ex.id]=Math.max(store.hv[ex.id]||0,h); if(st.znamka) store.zn[ex.id]=Math.min(store.zn[ex.id]||5,st.znamka); if(prvne&&ex.sk!=='navic') store.nove=ex.id; save(); updateHvezdy();
  const dalsiEx=EX[idx+1];
  const kom=st.komentar||(h===3?(ch===0?'Bez jediné chyby!':'Výborně, Zorko!'):h===2?'Moc pěkné – jen pár chybiček.':'Dobrá práce! Zkus to klidně ještě jednou.');
  const pec=ex.pecivo;
  $('#finale').innerHTML=`<div class="fcard"><div class="fMys mysSkok">${K.mys('radost')}</div>
    <h2>${ex.sk==='navic'?'Hotovo!':'Upečeno!'}</h2><p class="fsub">${esc(ex.title)}${st.vysledek?` · ${esc(st.vysledek)}`:''}</p>
    ${ex.sk==='navic'?'':`<div class="odmenaP"><span class="pk">${K.pecivo(pec)}</span><div><b>${K.PEC_JM[pec][0].toUpperCase()+K.PEC_JM[pec].slice(1)}</b><small>${prvne?'jde do tvojí výlohy!':'už ve výloze máš – a voní!'}</small></div></div>`}
    <div class="fhv">${[0,1,2].map(i=>`<span class="${i<h?'on':''}" style="animation-delay:${.3+i*.3}s">★</span>`).join('')}</div>
    ${st.znamka?`<div class="fzn"><span class="velkaZn">${ZN_SVG(st.znamka)}</span> Známka ${st.znamka} – ${ZN_SLOVY[st.znamka]}</div>`:''}
    <p class="fch">${kom}</p>
    <div class="fbtns">${dalsiEx?`<button class="dalsi" data-f="next">Další oddíl →</button>`:''}<button class="sek" data-f="again">Znovu</button><button class="sek" data-f="home">Do pekárny</button></div></div>`;
  $('#finale').hidden=false; Snd.fanfare(); if(h>=2) FW.start(4200);
}
function zavriFinale(){ if($('#finale').hidden) return; $('#finale').hidden=true; FW.stop(); }
$('#finale').addEventListener('click',e=>{ const b=e.target.closest('[data-f]'); if(!b) return; const f=b.dataset.f, idx=st?st.idx:0;
  zavriFinale(); if(f==='next') startEx(idx+1); else if(f==='again') startEx(idx); else renderHome(); });

/* ---------- start ---------- */
const R={};
function start(){
  $('#home').addEventListener('click',e=>{ const b=e.target.closest('.exCard'); if(b) startEx(+b.dataset.i); if(e.target.closest('#tipTahak')) $('#tahak').hidden=false; if(e.target.closest('#tipGal')) $('#galerie').hidden=false; });
  $('#back').addEventListener('click',()=>{ zavriFinale(); renderHome(); });
  $('#mute').addEventListener('click',()=>{ store.muted=!store.muted; Snd.muted=store.muted; save(); updateMute(); if(!store.muted){ Snd.init(); Snd.ok(); } });
  $('#tahakB').addEventListener('click',()=>{ $('#tahak').hidden=false; });
  $('#tahak').addEventListener('click',e=>{ if(e.target.id==='tahak') $('#tahak').hidden=true; });
  $('#galB').addEventListener('click',()=>{ $('#galerie').hidden=false; });
  $('#galX').addEventListener('click',()=>{ $('#galerie').hidden=true; });
  $('#galerie').addEventListener('click',e=>{ if(e.target.id==='galerie') $('#galerie').hidden=true; });
  $('#lbX').addEventListener('click',()=>{ $('#lightbox').hidden=true; });
  $('#lightbox').addEventListener('click',e=>{ if(e.target.id==='lightbox') $('#lightbox').hidden=true; });
  let rT=0; addEventListener('resize',()=>{ clearTimeout(rT); rT=setTimeout(()=>{ if(FW.raf) FW.fit(); },150); });
  load(); updateMute(); renderTahak(); renderGalerie(); renderHome();
  addEventListener('load',ikony);
  if(TEST) testy();
}
