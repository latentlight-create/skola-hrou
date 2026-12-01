/* Lada + Zorka = Psi – aplikace: navigace, kapitoly, widgety, kvízy a hry (motor převzatý z koní). */
(function(){
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const app=$('#app');
const TEST=/[?&]test/.test(location.search);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const md=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
const bezMd=s=>String(s).replace(/\*\*/g,'');
const zamichej=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;};
const vyber=(a,n)=>zamichej(a).slice(0,n);
function h(html){const t=document.createElement('template');t.innerHTML=html.trim();return t.content.firstElementChild;}
const Kun=window.Pes;
const kun=(o)=>Kun.vytvor(o).el;

/* ---------- uložený stav ---------- */
const KEY='lada-zorka-psi-v1';
let store={rozety:{},staj:[],zvuk:true,snih:true,jmena:['Lada','Zorka'],parkur:0};
try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s&&typeof s==='object')store=Object.assign(store,s);}catch(e){}
if(!store.rozety||typeof store.rozety!=='object')store.rozety={};
if(!Array.isArray(store.staj))store.staj=[];
if(!Array.isArray(store.jmena)||store.jmena.length<2)store.jmena=['Lada','Zorka'];
function uloz(){try{localStorage.setItem(KEY,JSON.stringify(store));}catch(e){}}

/* ---------- zvuky (WebAudio) ---------- */
const Snd={ctx:null,
  init(){ if(this.ctx) return; try{ this.ctx=new (window.AudioContext||window.webkitAudioContext)(); }catch(e){} },
  ok(){ return store.zvuk&&this.ctx; },
  ton(f,d,typ='sine',hl=.18,kdy=0){ if(!this.ok()) return; const c=this.ctx,t=c.currentTime+kdy,o=c.createOscillator(),g=c.createGain();
    o.type=typ;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(hl,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+d);
    o.connect(g).connect(c.destination);o.start(t);o.stop(t+d+.02); },
  klap(blizko=true){ if(!this.ok()) return; const c=this.ctx,t=c.currentTime;
    const n=c.createBufferSource(),b=c.createBuffer(1,c.sampleRate*.06,c.sampleRate),d=b.getChannelData(0);
    for(let i=0;i<d.length;i++) d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,5);
    n.buffer=b;const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=(blizko?1100:850)+Math.random()*260;f.Q.value=2.2;
    const g=c.createGain();g.gain.value=blizko?.9:.5;n.connect(f).connect(g).connect(c.destination);n.start(t);
    this.ton(blizko?190:160,.07,'triangle',blizko?.12:.07); },
  dobre(){ this.ton(660,.14,'sine',.16);this.ton(990,.22,'sine',.14,.09); },
  spatne(){ this.ton(220,.22,'square',.06);this.ton(180,.28,'square',.05,.1); },
  cvak(){ this.ton(520,.05,'triangle',.08); },
  fanfara(){ [523,659,784,1047].forEach((f,i)=>this.ton(f,.28,'triangle',.13,i*.12)); this.ton(1319,.5,'sine',.1,.5); },
  mnam(){ [0,.12,.24].forEach(k=>this.ton(300+Math.random()*80,.06,'triangle',.1,k)); }
};
document.addEventListener('pointerdown',()=>Snd.init(),{once:false,passive:true});

/* ---------- předčítání ---------- */
let csHlas=null;
function najdiHlas(){try{const v=speechSynthesis.getVoices();csHlas=v.find(x=>/^cs([-_]|$)/i.test(x.lang))||null;}catch(e){}}
if('speechSynthesis' in window){najdiHlas();try{speechSynthesis.addEventListener('voiceschanged',najdiHlas);}catch(e){}}
let mluviTl=null;
function rekni(text,tl){
  if(!('speechSynthesis' in window)) return;
  try{
    if(mluviTl){ mluviTl.classList.remove('mluvi'); }
    if(speechSynthesis.speaking&&mluviTl===tl){ speechSynthesis.cancel(); mluviTl=null; return; }
    speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(bezMd(text));u.lang='cs-CZ';if(csHlas)u.voice=csHlas;u.rate=.92;
    u.onend=u.onerror=()=>{ if(tl) tl.classList.remove('mluvi'); if(mluviTl===tl) mluviTl=null; };
    mluviTl=tl||null; if(tl) tl.classList.add('mluvi');
    speechSynthesis.speak(u);
  }catch(e){}
}
const tlNahlas=text=>{const b=h(`<button class="nahlas" aria-label="Přečti nahlas">🔊 Přečti</button>`);b.addEventListener('click',()=>rekni(text,b));return b;};
function ticho(){ try{ if('speechSynthesis' in window) speechSynthesis.cancel(); }catch(e){} mluviTl=null; }

/* ---------- toast ---------- */
function toast(t){ const d=h(`<div class="toast">${esc(t)}</div>`); document.body.appendChild(d); setTimeout(()=>d.remove(),2700); }

/* ---------- hory v pozadí ---------- */
$('#hory').innerHTML=`<svg viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax slice">
 <path d="M0 170 L90 120 L150 140 L240 70 L300 105 L360 85 L450 140 L520 95 L600 30 L680 100 L740 80 L820 130 L900 60 L980 115 L1060 90 L1130 125 L1200 100 L1200 300 L0 300Z" fill="#c9dcec"/>
 <path d="M240 70 L272 88 L262 92 L250 86 L238 94 L222 82Z M600 30 L638 64 L622 62 L610 70 L596 58 L580 66 L570 56Z M900 60 L936 84 L920 86 L908 80 L894 90 L880 80Z" fill="#fff"/>
 <path d="M0 210 C120 180 220 200 330 185 C460 168 560 205 700 190 C820 178 930 196 1040 182 C1110 174 1160 180 1200 176 L1200 300 L0 300Z" fill="#e3eef7"/>
 <path d="M0 250 C160 228 300 246 460 236 C620 226 760 250 920 240 C1040 232 1130 238 1200 234 L1200 300 L0 300Z" fill="#fff"/>
</svg>`;

/* ---------- sněžení ---------- */
const Snih=(function(){
  const cv=$('#snih'),ctx=cv.getContext('2d');let W=0,H=0,dpr=1,vlocky=[],raf=0,zap=store.snih;
  function vel(){dpr=Math.min(2,window.devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
    const n=Math.round(Math.min(150,W*H/9000));while(vlocky.length<n)vlocky.push(nova(true));vlocky.length=n;}
  function nova(kdekoli){const r=Math.random();return{x:Math.random()*W,y:kdekoli?Math.random()*H:-10,r:1.2+r*r*3.6,vy:18+r*38,f:Math.random()*6.28,a:.55+Math.random()*.45};}
  let last=0;
  function krok(t){const dt=Math.min(.05,(t-(last||t))/1000);last=t;ctx.clearRect(0,0,W,H);ctx.fillStyle='#fff';
    for(const v of vlocky){v.y+=v.vy*dt;v.f+=dt*.8;v.x+=Math.sin(v.f)*12*dt;if(v.y>H+8){Object.assign(v,nova(false));}
      ctx.globalAlpha=v.a;ctx.beginPath();ctx.arc(v.x,v.y,v.r,0,6.283);ctx.fill();}
    ctx.globalAlpha=1;raf=requestAnimationFrame(krok);}
  function start(){if(raf||!zap)return;cv.hidden=false;last=0;raf=requestAnimationFrame(krok);}
  function stop(){cancelAnimationFrame(raf);raf=0;ctx.clearRect(0,0,W,H);}
  addEventListener('resize',vel);vel();
  document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
  return{start,stop,prepni(){zap=!zap;store.snih=zap;uloz();zap?start():(stop(),cv.hidden=true);return zap;},get zap(){return zap;}};
})();
Snih.start();
function tlacitkaLista(){ $('#tlSnih').classList.toggle('vyp',!Snih.zap); $('#tlZvuk').classList.toggle('vyp',!store.zvuk); $('#tlZvuk').textContent=store.zvuk?'🔊':'🔈'; }
$('#tlSnih').addEventListener('click',()=>{Snih.prepni();tlacitkaLista();});
$('#tlZvuk').addEventListener('click',()=>{store.zvuk=!store.zvuk;uloz();tlacitkaLista();if(store.zvuk){Snd.init();Snd.cvak();}else ticho();});
tlacitkaLista();
let zpetCil=null;

/* ---------- rozety ---------- */
function rozetaSvg(barva,znak,velka){
  let lup='';for(let i=0;i<16;i++){const a=i/16*360;lup+=`<ellipse cx="50" cy="20" rx="9" ry="17" transform="rotate(${a} 50 44)" fill="${i%2?barva:Kun.svet(barva,.35)}"/>`;}
  return `<svg viewBox="0 0 100 120" class="${velka?'rozeta':''}" aria-hidden="true"><path d="M36 64 L26 116 L38 106 L46 118 L50 70Z" fill="${Kun.tmav(barva,.15)}"/><path d="M64 64 L74 116 L62 106 L54 118 L50 70Z" fill="${Kun.tmav(barva,.25)}"/>${lup}<circle cx="50" cy="44" r="22" fill="#fff"/><circle cx="50" cy="44" r="18" fill="${Kun.svet(barva,.82)}" stroke="${barva}" stroke-width="2"/><text x="50" y="52" text-anchor="middle" font-size="22" font-family="Baloo 2,Nunito,sans-serif" font-weight="800" fill="${Kun.tmav(barva,.35)}">${znak}</text></svg>`;
}
const HRY=[
  {id:'pexeso',nazev:'Psí pexeso',em:'🃏',barva:'#2aa3b8',p:'Pro jednu nebo pro Ladu a Zorku proti sobě.'},
  {id:'kviz',nazev:'Velký psí kvíz',em:'🏆',barva:'#e0a91f',p:'15 otázek ze všech kapitol.'},
  {id:'malir',nazev:'Namaluj si psa',em:'🎨',barva:'#d85c9c',p:'Vyber tvar, barvu, uši, ocas – a dej mu jméno.'},
  {id:'agility',nazev:'Agility ve sněhu',em:'🐕',barva:'#3f8fd2',p:'Skákej přes překážky a sbírej kostičky.'},
  {id:'najdi',nazev:'Najdi pamlsek',em:'👃',barva:'#7a5bd1',p:'Čichej jako pes – kde je schovaný piškot?'},
  {id:'nakrm',nazev:'Nakrm psa',em:'🦴',barva:'#4c9f50',p:'Co psovi dát a co ne?'},
  {id:'vykoupej',nazev:'Vykoupej psa',em:'🛁',barva:'#8a6b4f',p:'Bláto pryč, osušit, učesat.'},
  {id:'strom',nazev:'Co uděláš?',em:'🌳',barva:'#2fa865',p:'Bezpečně se psem – vyber správnou odpověď.'},
  {id:'poznej',nazev:'Poznej plemeno',em:'📸',barva:'#b5612a',p:'Podle fotky.'},
  {id:'barvy',nazev:'Jaká je to srst?',em:'🖌️',barva:'#e07a3f',p:'Puntíky, pálení, nebo žíhání?'},
  {id:'nalada',nazev:'Co ti pes říká?',em:'👂',barva:'#d1495b',p:'Poznej náladu podle ocasu a uší.'},
  {id:'sprezeni',nazev:'Spřežení pro dva',em:'🛷',barva:'#5b5fc7',p:'Čí husky dojedou dřív?'}
];
function maRozetu(id){ return store.rozety[id]!==undefined&&store.rozety[id]!==false; }
function udelRozetu(id,hodnota){
  const nova=!maRozetu(id); store.rozety[id]=hodnota===undefined?true:Math.max(+store.rozety[id]||0,hodnota); uloz();
  return nova;
}

/* ---------- oslava ---------- */
function oslava(text){
  Snd.fanfara();
  const os=$('#oslava'); os.innerHTML='';
  const psi=['labrador','husky','bigl','corgi','dalmatin','retrivr','jackrussell','kolie'];
  const k=Kun.vytvor({plemeno:psi[Math.random()*psi.length|0],huba:'otevrena',stin:false});
  k.chod('trysk'); Kun.animuj(k);
  const b=h('<div class="bezi"></div>'); b.appendChild(k.el); os.appendChild(b);
  const zn=['❄️','⭐','🦴','🐾','✨','🎾','❄️','💫'];
  for(let i=0;i<34;i++){const v=h(`<div class="vlocka">${zn[i%zn.length]}</div>`);v.style.left=(Math.random()*100)+'vw';v.style.top='-40px';os.appendChild(v);
    const d=2200+Math.random()*1800,x=(Math.random()-.5)*160;v.animate([{transform:'translate(0,0) rotate(0)'},{transform:`translate(${x}px,${innerHeight+80}px) rotate(${Math.random()*720-360}deg)`}],{duration:d,delay:Math.random()*700,easing:'ease-in',fill:'forwards'});}
  b.animate([{transform:'translateX(0)'},{transform:`translateX(${innerWidth*1.6}px)`}],{duration:2600,easing:'linear',fill:'forwards'});
  if(text) toast(text);
  setTimeout(()=>{ Kun.zastav(k); os.innerHTML=''; },4200);
}

/* ---------- fotky ---------- */
function fotoHtml(key,popis,trida){
  const f=FOTO[key]; if(!f) return '';
  const src=f.w>=900?f.src:f.src;
  return `<figure class="blok foto ${trida||''}"><img loading="lazy" src="${esc(src)}" alt="${esc(popis||'')}" referrerpolicy="no-referrer"><figcaption>${md(popis||'')}<span class="kredit">Foto: ${esc(f.a)}, ${esc(f.l)}, <a href="${esc(f.u)}" target="_blank" rel="noopener">Wikimedia Commons</a></span></figcaption></figure>`;
}
const kredit=key=>{const f=FOTO[key];return f?`<span class="kredit">Foto: ${esc(f.a)}, ${esc(f.l)}, <a href="${esc(f.u)}" target="_blank" rel="noopener">Wikimedia Commons</a></span>`:'';};

/* =================================================================== */
/* ROUTER */
let uklid=[];
function poUklidu(fn){ uklid.push(fn); }
function route(){
  uklid.forEach(f=>{try{f();}catch(e){}}); uklid=[];
  ticho();
  const hs=location.hash.replace(/^#\/?/,'').split('/');
  const [a,b]=hs;
  document.body.classList.remove('noc');
  $('#zpet').hidden=!a;
  zpetCil=null;
  app.innerHTML='';
  if(a==='k'&&KAPITOLY.find(k=>k.id===b)){ zpetCil='#/'; kapitola(KAPITOLY.find(k=>k.id===b)); }
  else if(a==='kviz'&&KAPITOLY.find(k=>k.id===b)){ zpetCil='#/k/'+b; kvizKapitoly(KAPITOLY.find(k=>k.id===b)); }
  else if(a==='hra'&&HRY.find(x=>x.id===b)){ zpetCil='#/'; hra(b); }
  else domov();
  window.scrollTo({top:0,left:0,behavior:'instant'});
}
addEventListener('hashchange',route);
$('#zpet').onclick=()=>{ location.hash=zpetCil||'#/'; };

/* =================================================================== */
/* DOMOV */
function domov(){
  const hlavni=h(`<div>
    <section class="hero">
      <h1><span class="tz">Lada + Zorka</span> <span class="rov">=</span> Psi</h1>
      <svg class="vlnka" viewBox="0 0 360 22" aria-hidden="true"><path d="M4 12 C30 -2 44 22 70 12 S110 0 136 12 S176 24 202 10 S242 -2 268 12 S318 22 356 8" fill="none" stroke="#b8471f" stroke-width="4" stroke-linecap="round"/></svg>
      <p class="podtitul">Velká psí encyklopedie</p>
      <p class="autorky">Pro Ladu a Zorku · čti, koukej, hraj si · <a href="../kone/">🐴 koně</a></p>
      <div class="vybeh"><svg class="kopec" viewBox="0 0 1000 100" preserveAspectRatio="none"><path d="M0 40 C200 10 380 30 520 22 C700 12 860 30 1000 18 L1000 100 L0 100Z" fill="#fff"/><path d="M0 60 C220 44 420 58 620 50 C780 44 900 52 1000 48" fill="none" stroke="#dcebf6" stroke-width="3"/></svg></div>
    </section>
    <div class="sekce"><h2>📖 Kapitoly</h2><small>Přečti si kapitolu a pak zkus kvíz – za něj dostaneš rozetu.</small></div>
    <div class="dlazdice kap"></div>
    <div class="sekce"><h2>🎮 Hry</h2></div>
    <div class="dlazdice hry"></div>
    <div class="sekce"><h2>🎀 Moje rozety</h2><small class="pocetRoz"></small></div>
    <div class="rozety"></div>
    <div class="stajSekce"></div>
    <footer>Pro Ladu a Zorku. Fotky z Wikimedia Commons – autoři a licence jsou u každé fotky.<br>Kreslení psů, texty a hry: zima 2026. Sestra stránky: <a href="../kone/">Tea + Zorka = koně</a>.</footer>
  </div>`);
  app.appendChild(hlavni);
  /* stádo ve výběhu */
  const vybeh=$('.vybeh',hlavni);
  const stado=[{plemeno:'husky',chod:'klus',v:.8,s:1},{plemeno:'jezevcik',chod:'klus',v:.55,s:.75},{plemeno:'labrador',chod:'cval',v:.9,s:1,huba:'otevrena'},{plemeno:'corgi',chod:'klus',v:.6,s:.7},{plemeno:'dalmatin',chod:'cval',v:.85,s:1}];
  const bezci=stado.map((s,i)=>{const k=Kun.vytvor({plemeno:s.plemeno,huba:s.huba||'',seed:i+3});k.chod(s.chod);Kun.animuj(k);
    const d=h('<div class="kunB"></div>');d.appendChild(k.el);d.style.width=`clamp(${110*s.s}px,${20*s.s}vw,${200*s.s}px)`;d.style.zIndex=10-i;d.style.bottom=(4+i*2.5)+'%';vybeh.appendChild(d);
    return{d,k,x:.8-i*.2,v:s.v*(.9+Math.random()*.2)};});
  let last=0,raf=0;
  function beh(t){const dt=Math.min(.05,(t-(last||t))/1000);last=t;const W=vybeh.clientWidth;
    for(const b of bezci){b.x+=b.v*dt*.18;if(b.x>1.15){b.x=-0.3-Math.random()*.35;}b.d.style.transform=`translateX(${(b.x*W).toFixed(1)}px)`;}
    raf=requestAnimationFrame(beh);}
  beh(0); raf=requestAnimationFrame(beh); poUklidu(()=>{cancelAnimationFrame(raf);bezci.forEach(b=>Kun.zastav(b.k));});

  const kap=$('.kap',hlavni);
  KAPITOLY.forEach((k,i)=>{
    const d=h(`<button class="dl${k.specialni?' spec':''}" style="--c:${k.barva}"><div class="obr"><span class="cislo">${i+1}</span></div><div class="txt"><b>${k.ikona} ${esc(k.nazev)}</b><small>${esc(k.uvod)}</small></div></button>`);
    $('.obr',d).appendChild(kun(Object.assign({stin:false,seed:i+1},k.kun)));
    if(maRozetu(k.id)) $('.obr',d).insertAdjacentHTML('beforeend',`<div class="roz">${rozetaSvg(k.barva,i+1)}</div>`);
    d.onclick=()=>{location.hash='#/k/'+k.id;};
    kap.appendChild(d);
  });
  const hry=$('.hry',hlavni);
  HRY.forEach(g=>{
    const d=h(`<button class="dl" style="--c:${g.barva}"><div class="obr"><span class="em">${g.em}</span></div><div class="txt"><b>${esc(g.nazev)}</b><small>${esc(g.p)}</small></div></button>`);
    if(maRozetu(g.id)) $('.obr',d).insertAdjacentHTML('beforeend',`<div class="roz">${rozetaSvg(g.barva,'★')}</div>`);
    d.onclick=()=>{location.hash='#/hra/'+g.id;};
    hry.appendChild(d);
  });
  const roz=$('.rozety',hlavni); let n=0;
  const KRATCE={pes:'Pes',puvod:'Z vlka',telo:'Tělo',chody:'Chody',jidlo:'Jídlo',spanek:'Spánek',rec:'Řeč',stenata:'Štěňata',srst:'Srst',plemena:'Plemena',sever:'Husky',hrdinove:'Hrdinové',pece:'Péče'};
  KAPITOLY.forEach((k,i)=>{const m=maRozetu(k.id);n+=m;roz.insertAdjacentHTML('beforeend',`<div class="r${m?'':' ne'}">${rozetaSvg(k.barva,i+1)}${esc(KRATCE[k.id]||k.nazev)}</div>`);});
  HRY.forEach(g=>{const m=maRozetu(g.id);n+=m;roz.insertAdjacentHTML('beforeend',`<div class="r${m?'':' ne'}">${rozetaSvg(g.barva,'★')}${esc({pexeso:'Pexeso',kviz:'Velký kvíz',malir:'Malířka',agility:'Agility',najdi:'Čumák',nakrm:'Krmení',vykoupej:'Koupel',strom:'Bezpečí',poznej:'Plemena',barvy:'Srst',nalada:'Řeč těla',sprezeni:'Spřežení'}[g.id]||g.nazev)}</div>`);});
  $('.pocetRoz',hlavni).textContent=`${n} z ${KAPITOLY.length+HRY.length}`;
  if(store.staj.length){
    const s=$('.stajSekce',hlavni);
    s.appendChild(h(`<div class="sekce"><h2>🏠 Moje psí bouda</h2><small>Psi, které jste namalovaly.</small></div>`));
    const g=h('<div class="staj"></div>');
    store.staj.slice(-12).reverse().forEach(o=>{const b=h(`<div class="box"></div>`);b.appendChild(kun(Object.assign({},o,{stin:true})));b.insertAdjacentHTML('beforeend',esc(o.jmeno||'Bez jména'));g.appendChild(b);});
    s.appendChild(g);
  }
}

/* =================================================================== */
/* KAPITOLA */
function kapitola(k){
  const i=KAPITOLY.indexOf(k);
  document.documentElement.style.setProperty('--c',k.barva);
  const wrap=h(`<div style="--c:${k.barva}"></div>`);
  const hl=h(`<header class="kHlava"><div><div class="ik">${k.ikona} <small style="font-weight:900;color:var(--muted);font-size:16px">Kapitola ${i+1} z ${KAPITOLY.length}</small></div><h1>${esc(k.nazev)}</h1><p>${md(k.uvod)}</p></div><div class="obr"></div></header>`);
  $('.obr',hl).appendChild(kun(Object.assign({stin:true,seed:i+1},k.kun)));
  const t=tlNahlas(k.uvod); t.classList.add('nahlas'); $('div',hl).appendChild(t);
  wrap.appendChild(hl);
  const obs=h('<div class="obsah"></div>'); wrap.appendChild(obs);
  for(const b of k.bloky) obs.appendChild(blok(b,k));
  /* pozvánka na kvíz */
  const hotovo=maRozetu(k.id);
  const pz=h(`<section class="blok kvizPozv"><h2 style="justify-content:center">🎀 Kvíz: ${esc(k.nazev)}</h2><p>${k.kviz.length} otázek. ${hotovo?'Rozetu už máš – ale zkusit to můžeš znovu!':'Když odpovíš skoro na všechno správně, dostaneš rozetu.'}</p><button class="velkeTl">Spustit kvíz ▶</button></section>`);
  if(hotovo) $('h2',pz).insertAdjacentHTML('afterbegin',`<span style="width:44px;display:inline-block">${rozetaSvg(k.barva,i+1)}</span>`);
  $('button',pz).onclick=()=>{location.hash='#/kviz/'+k.id;};
  obs.appendChild(pz);
  const nav=h('<nav class="dalsiKap"></nav>');
  if(i>0){const p=KAPITOLY[i-1];const b=h(`<button><small>‹ Předchozí kapitola</small><b>${p.ikona} ${esc(p.nazev)}</b></button>`);b.onclick=()=>location.hash='#/k/'+p.id;nav.appendChild(b);}
  if(i<KAPITOLY.length-1){const p=KAPITOLY[i+1];const b=h(`<button style="text-align:right"><small>Další kapitola ›</small><b>${p.ikona} ${esc(p.nazev)}</b></button>`);b.onclick=()=>location.hash='#/k/'+p.id;nav.appendChild(b);}
  obs.appendChild(nav);
  app.appendChild(wrap);
}

function blok(b,k){
  switch(b.t){
    case 'text':{
      const ps=Array.isArray(b.p)?b.p:[b.p];
      const s=h(`<section class="blok">${b.h?`<h2>${esc(b.h)}</h2>`:''}${ps.map(p=>`<p>${md(p)}</p>`).join('')}</section>`);
      const t=tlNahlas((b.h?b.h+'. ':'')+ps.join(' '));
      if(b.h) $('h2',s).appendChild(t); else s.prepend(t);
      return s;}
    case 'foto': return h(fotoHtml(b.f,b.p,b.mala?'mala':''));
    case 'fotky':{const s=h('<div class="fotky"></div>');b.a.forEach(([f,p])=>s.appendChild(h(fotoHtml(f,p))));return s;}
    case 'vis':{
      const s=h(`<aside class="blok vis">${b.f&&FOTO[b.f]?`<img class="vf" src="${esc(FOTO[b.f].m)}" alt="" loading="lazy">`:''}<span class="vh">Víš, že…?</span><p>${md(b.p)}</p>${b.f?kredit(b.f):''}</aside>`);
      return s;}
    case 'cisla':return h(`<section class="blok">${b.h?`<h2>${esc(b.h)}</h2>`:''}<div class="cisla">${b.a.map(([c,p])=>`<div class="c"><b class="cn">${esc(c)}</b><span>${md(p)}</span></div>`).join('')}</div></section>`);
    case 'karty':return h(`<section class="blok">${b.h?`<h2>${esc(b.h)}</h2>`:''}<div class="karty${b.zle?' zle':''}">${b.a.map(([e,n,p])=>`<div class="kt"><div class="e">${e}</div><b class="kn">${esc(n)}</b><span>${md(p)}</span></div>`).join('')}</div></section>`);
    case 'slovnik':return h(`<section class="blok">${b.h?`<h2>${esc(b.h)}</h2>`:''}<dl class="slovnik">${b.a.map(([s,v])=>`<dt>${esc(s)}</dt><dd>${md(v)}</dd>`).join('')}</dl></section>`);
    case 'kun':{const s=h(`<section class="blok kunBlok"><p>${md(b.p||'')}</p></section>`);s.prepend(kun(b.o));return s;}
    case 'widget':return (WIDGETY[b.w]||(()=>h('<div></div>')))(b,k);
  }
  return h('<div></div>');
}

/* =================================================================== */
/* WIDGETY */
const CHOD_TEXT={
  stuj:{n:'Stojí',r:'',p:'Pes stojí a čeká. Klepni na některý chod!'},
  krok:{n:'Krok',r:['1','2','3','4'],p:'Tlapky došlapují jedna po druhé – čtyři doby. Pes má vždycky aspoň dvě nohy na zemi a stihne si u toho všechno očichat.'},
  klus:{n:'Klus',r:['1','2'],p:'Nohy jdou do křížku: levá přední s pravou zadní. Vytrvalý chod – v klusu táhnou husky saně celý den.'},
  cval:{n:'Cval',r:['1','2','3','🪽'],p:'Rychlý houpavý běh na tři doby. Pak má pes na chvilku všechny nohy ve vzduchu.'},
  trysk:{n:'Trysk',r:['1','2','3','4','🪽'],p:'Plná rychlost! Pes se natahuje a skrčuje jako pružina a dlouhé chvíle letí vzduchem.'}
};
function dobyChodu(ch){
  const c=Kun.CHODY[ch]; if(!c||ch==='stuj') return [];
  const legs=Object.entries(c.off).sort((a,b)=>a[1]-b[1]); const g=[];
  for(const [k,o] of legs){ const last=g[g.length-1]; if(last&&Math.abs(last.o-o)<.04) last.n.push(k); else g.push({o,n:[k]}); }
  return g;
}
function chodyWidget(b){
  const chody=['krok','klus','cval','trysk'];
  const PSI=[['husky','❄️ Husky'],['chrt','🚀 Chrt'],['jezevcik','🌭 Jezevčík'],['corgi','👑 Corgi']];
  const w=h(`<section class="wg"><h2>Vyzkoušej si chody</h2><p class="napoveda">Vyber psa a chod. Poslouchej tlapky a sleduj nohy. Se zpomalením je to vidět líp!</p>
    <div class="tlacitka volbaPsa" style="margin-bottom:8px"></div><div class="tlacitka volbaChodu"></div>
    <div class="scena" style="aspect-ratio:420/310"><canvas></canvas></div>
    <div class="dobaPanel"><svg class="shora" viewBox="0 0 80 120" width="70" height="105" aria-label="Tlapky na zemi"><ellipse cx="40" cy="64" rx="18" ry="34" fill="#e7eef6"/><ellipse cx="40" cy="20" rx="9" ry="13" fill="#e7eef6"/><text x="40" y="12" text-anchor="middle" font-size="9" font-weight="800" fill="#8a9ab3">hlava</text>
      <circle data-n="LF" cx="27" cy="40" r="9"/><circle data-n="RF" cx="53" cy="40" r="9"/><circle data-n="LH" cx="27" cy="94" r="9"/><circle data-n="RH" cx="53" cy="94" r="9"/></svg>
      <div><div class="rytmus"></div><div style="text-align:center;font-weight:800;color:var(--muted);font-size:14px">modré tlapky = na zemi</div></div>
      <label class="prepinac"><input type="checkbox" class="pomalu"> 🐢 Zpomalit</label></div>
    <div class="chodInfo info"></div></section>`);
  const sc=$('.scena',w), cv=$('canvas',sc), ctx=cv.getContext('2d');
  let k=null, plemeno='husky';
  const volba=$('.volbaChodu',w), vPsa=$('.volbaPsa',w);
  let chod='stuj',pos=0,stopy=[],doby=[],svit={};
  const kruhy=$$('.shora circle',w), rytmus=$('.rytmus',w), info=$('.info',w), pomalu=$('.pomalu',w);
  function novyPes(p){ plemeno=p; if(k) k.el.remove(); k=Kun.vytvor({plemeno:p,stin:true,seed:5}); sc.appendChild(k.el); k.chod(chod);
    k.onDopad=(n,fx)=>{ const bl=n[0]==='L'; Snd.klap(bl); stopy.push({x:fx+6+pos,y:bl?303:297,bl}); if(stopy.length>40) stopy.shift(); const gi=doby.findIndex(g=>g.n.includes(n)); if(gi>=0) svit[gi]=performance.now(); };
    $$('.tl',vPsa).forEach(t=>t.classList.toggle('on',t.dataset.p===p)); if(TEST) window.__chody=k; }
  PSI.forEach(([p,n])=>{const t=h(`<button class="tl" data-p="${p}">${n}</button>`);t.onclick=()=>{Snd.init();novyPes(p);};vPsa.appendChild(t);});
  ['stuj',...chody].forEach(c=>{const t=h(`<button class="tl" data-c="${c}">${c==='stuj'?'✋ Stůj':CHOD_TEXT[c].n}</button>`);t.onclick=()=>{Snd.init();nastav(c);};volba.appendChild(t);});
  function nastav(c){
    chod=c; k.chod(c); doby=dobyChodu(c);
    $$('.tl',volba).forEach(t=>t.classList.toggle('on',t.dataset.c===c));
    const T=CHOD_TEXT[c], ch=Kun.CHODY[c];
    info.innerHTML=`${ch&&ch.kmh?`<span class="rych">${esc(ch.kmh)}</span>`:''}<b>${esc(T.n)}</b><p style="margin:4px 0 0;font-weight:700">${esc(T.p)}</p>`;
    rytmus.innerHTML=(T.r||[]).map((x,i)=>`<span data-i="${i}">${x}</span>`).join(' · ');
  }
  novyPes('husky'); nastav('stuj');
  let last=0,raf=0;
  function vel(){const r=sc.getBoundingClientRect();const d=Math.min(2,devicePixelRatio||1);cv.width=r.width*d;cv.height=r.height*d;ctx.setTransform(d*r.width/420,0,0,d*r.width/420,0,0);}
  vel(); const ro=new ResizeObserver(vel); ro.observe(sc);
  function smycka(t){
    const dt0=Math.min(.05,(t-(last||t))/1000); last=t;
    const r=pomalu.checked?.25:1; k.rychlost(r); k.krok(dt0);
    const ch=Kun.CHODY[chod], L=k.nohy.LF.L[0]+k.nohy.LF.L[1];
    const v=(chod==='stuj'||!ch)?0:(ch.S*L/100)/(ch.d*ch.T)*r;
    pos+=v*dt0;
    ctx.clearRect(0,0,420,330);
    ctx.fillStyle='#fdfeff'; ctx.fillRect(0,296,420,40); ctx.fillStyle='#e6f0f8'; ctx.fillRect(0,295,420,2);
    for(let x=-((pos*0.6)%160);x<440;x+=160){ ctx.fillStyle='#2f6b45'; ctx.beginPath(); ctx.moveTo(x,292); ctx.lineTo(x+16,240); ctx.lineTo(x+32,292); ctx.fill(); ctx.fillStyle='#fff'; ctx.beginPath(); ctx.moveTo(x+8,262); ctx.lineTo(x+16,240); ctx.lineTo(x+24,262); ctx.fill(); }
    for(const s of stopy){ const x=s.x-pos; if(x<-20) continue; ctx.fillStyle=s.bl?'rgba(120,150,180,.5)':'rgba(120,150,180,.28)'; for(const [dx,dy,rr] of [[0,0,3.2],[-4,-3,1.4],[0,-4,1.4],[4,-3,1.4]]){ ctx.beginPath(); ctx.arc(x+dx,s.y+dy,rr,0,6.283); ctx.fill(); } }
    stopy=stopy.filter(s=>s.x-pos>-20);
    const p=k.stav.p; let nekdo=false;
    for(const c of kruhy){ const n=c.dataset.n; let dole=true; if(ch&&chod!=='stuj'){ dole=((p-ch.off[n]+1)%1)<ch.d; } nekdo=nekdo||dole; c.setAttribute('fill',dole?'#2f7fe0':'#cfdae6'); }
    const now=performance.now();
    $$('span',rytmus).forEach((s,i)=>{ const isLet=s.textContent==='🪽'; s.classList.toggle('on',isLet?!nekdo:(now-(svit[i]||0)<160/r)); });
    raf=requestAnimationFrame(smycka);
  }
  raf=requestAnimationFrame(smycka);
  poUklidu(()=>{cancelAnimationFrame(raf);ro.disconnect();});
  return w;
}
function galerie(seznam,nadpis,napoveda){
  const w=h(`<section class="wg"><h2>${esc(nadpis)}</h2><p class="napoveda">${esc(napoveda)}</p><div class="detail"><div class="obr"></div><div class="txt"></div></div><div class="galerie"></div></section>`);
  const gal=$('.galerie',w), obr=$('.obr',w), txt=$('.txt',w);
  function ukaz(b,el){ $$('.gk',gal).forEach(x=>x.classList.toggle('on',x===el)); obr.innerHTML=''; obr.appendChild(kun(Object.assign({seed:11},b.o)));
    txt.innerHTML=`<b class="dj">${esc(b.jmeno)}</b><p>${md(b.p)}</p>`; txt.appendChild(tlNahlas(b.jmeno+'. '+b.p)); }
  seznam.forEach((b,i)=>{const d=h(`<button class="gk"><b>${esc(b.jmeno)}</b></button>`);d.prepend(kun(Object.assign({stin:false,seed:i+20},b.o)));d.onclick=()=>{Snd.cvak();ukaz(b,d);};gal.appendChild(d);if(i===0)ukaz(b,d);});
  return w;
}
const DITE_SVG=(cm,px,styl)=>`<svg viewBox="0 0 60 130" style="${styl||''};height:${cm*px}px;width:auto"><circle cx="30" cy="14" r="12" fill="#f3c9a5"/><path d="M14 10 C16 0 44 0 46 12 C40 6 22 6 14 10Z" fill="#7a4a2a"/><rect x="16" y="28" width="28" height="48" rx="12" fill="#e05a9a"/><rect x="18" y="74" width="10" height="54" rx="5" fill="#2f4c80"/><rect x="32" y="74" width="10" height="54" rx="5" fill="#2f4c80"/><rect x="6" y="32" width="9" height="40" rx="4.5" fill="#f3c9a5"/><rect x="45" y="32" width="9" height="40" rx="4.5" fill="#f3c9a5"/></svg>`;

const WIDGETY={
  chody:chodyWidget,

  zvlka(){
    const w=h(`<section class="wg"><h2>Z vlka pes</h2><p class="napoveda">Klepni na obdobíčko a podívej se, jak se psi měnili.</p><div class="tlacitka lajna"></div>
      <div class="detail" style="margin-top:10px"><div class="obr"></div><div class="txt"></div></div></section>`);
    const laj=$('.lajna',w), obr=$('.obr',w), txt=$('.txt',w);
    function ukaz(i){ const e=ZVLKA[i]; $$('.tl',laj).forEach((t,j)=>t.classList.toggle('on',i===j)); obr.innerHTML=''; obr.appendChild(kun(Object.assign({seed:i+3},e.o)));
      txt.innerHTML=`<small style="font-weight:900;color:var(--muted)">${esc(e.kdy)}</small><b class="dj">${esc(e.jmeno)}</b><p>${md(e.p)}</p>`; }
    ZVLKA.forEach((e,i)=>{const t=h(`<button class="tl">${i+1}. ${esc(e.jmeno)}</button>`);t.onclick=()=>{Snd.cvak();ukaz(i);};laj.appendChild(t);});
    ukaz(0); return w;
  },

  anatomie(){
    const w=h(`<section class="wg"><h2>Psí tělo</h2><p class="napoveda">Klepni na kolečka a dozvíš se, co je co.</p>
      <div class="tlacitka" style="justify-content:flex-start;margin-bottom:6px"><button class="tl on" data-m="u">👀 Prohlížet</button><button class="tl" data-m="z">🎯 Zkouška</button></div>
      <div class="anat"></div><div class="bublina"><b>Klepni na kolečko</b>Každé kolečko je jedna část psího těla.</div></section>`);
    const an=$('.anat',w), bub=$('.bublina',w);
    const kk=Kun.vytvor({plemeno:'labrador',seed:4,huba:'otevrena'}); an.appendChild(kk.el);
    const G=kk.geom, B=kk.bod, N=kk.nohy, k=G.k;
    const poz={nos:B([G.fx-4*k,G.yMt+4*k]),fousky:B([G.fx-G.M*.4,G.yMt+G.mh*.65]),oko:B([G.Hc[0]+G.rx*.42,G.Hc[1]-G.ry*.15]),ucho:B([G.Hc[0]-G.rx*.15,G.Hc[1]-G.ry*.2]),
      zuby:B([G.fx-G.M*.25,G.yMb+3*k]),krk:B([(G.Nt[0]+G.Nb[0])/2+8*k,(G.Nt[1]+G.Nb[1])/2-6*k]),kohoutek:B(G.W),hrbet:B([G.xc,G.yW+6*k]),ocas:B([G.D[0]-28*k,G.D[1]+22*k]),
      hrud:B([G.xF-.04*G.BL,G.yW+.62*G.CD]),bricho:B([G.xc+.08*G.BL,G.yCB-.12*G.CD]),stehno:B([G.xR+.1*G.BL,G.yW+.55*G.CD]),hlezno:N.LH.J,tlapka:[N.LF.F[0]+6*k,N.LF.F[1]+2*k],drapky:[N.RF.F[0]+16*k,N.RF.F[1]+7*k]};
    let rezim='u', cil=null, body=0, kola=0, poradi=[]; const el={};
    ANATOMIE.forEach((a,i)=>{const p=poz[a.k]||[210,150];const b=h(`<button class="bod" aria-label="${esc(a.jmeno)}">${i+1}</button>`);b.style.left=(p[0]/420*100)+'%';b.style.top=(p[1]/310*100)+'%';b.onclick=()=>klik(a,b);an.appendChild(b);el[a.k]=b;});
    function klik(a,b){
      if(rezim==='u'){ b.classList.add('videno'); bub.innerHTML=`<b>${esc(a.jmeno)}</b>${esc(a.p)}`; Snd.cvak(); rekniTiche(a.jmeno+'. '+a.p); return; }
      if(!cil) return;
      if(a.k===cil.k){ body++; Snd.dobre(); b.classList.add('videno'); bub.innerHTML=`<b>✅ Ano, tohle je ${esc(a.jmeno.toLowerCase())}!</b>${esc(a.p)}`; setTimeout(dalsi,1300); }
      else { Snd.spatne(); bub.innerHTML=`<b>Kdepak, tohle je ${esc(a.jmeno.toLowerCase())}.</b>Zkus to znovu – kde je <b>${esc(cil.jmeno.toLowerCase())}</b>?`; }
    }
    function dalsi(){ kola++; $$('.bod',an).forEach(b=>b.classList.remove('videno'));
      if(kola>8){ bub.innerHTML=`<b>Hotovo! 🎉</b>Výborně, znáš psí tělo.`; Snd.fanfara(); prepni('u'); return; }
      cil=poradi[kola-1]; bub.innerHTML=`<b>Kde je ${esc(cil.jmeno.toLowerCase())}? (${kola}/8)</b>Klepni na správné kolečko.`; }
    function prepni(m){ rezim=m; $$('[data-m]',w).forEach(t=>t.classList.toggle('on',t.dataset.m===m)); $$('.bod',an).forEach(b=>b.classList.remove('videno'));
      if(m==='z'){ ANATOMIE.forEach(a=>el[a.k].textContent='?'); poradi=vyber(ANATOMIE,8); kola=0; body=0; dalsi(); } else ANATOMIE.forEach((a,i)=>el[a.k].textContent=i+1); }
    $$('[data-m]',w).forEach(t=>t.onclick=()=>prepni(t.dataset.m));
    return w;
  },

  cich(){
    const rada=[['Člověk',5,null],['Jezevčík',125,'jezevcik'],['Německý ovčák',225,'ovcak'],['Bígl',225,'bigl'],['Bladhaund',300,'bloodhound']];
    const VUNE=['Před hodinou tu šla kočka. 🐈','Soused měl k obědu klobásu. 🌭','Tady čůral Alík z vedlejšího domu. 🐕','V kapse máš piškot! 🍪','Za rohem je pekárna. 🥐','Ve sněhu je schovaná myš. 🐭','Na tvé botě je bláto z parku. 👟','Tvoje kamarádka tu byla včera. 👧'];
    const w=h(`<section class="wg"><h2>Kolik čichových buněk?</h2><p class="napoveda">Čím delší sloupec, tím lepší nos.</p><div class="sloupce"></div>
      <div class="cichni"><button class="velkeTl" style="font-size:22px;min-height:56px">👃 Čichni jako pes!</button><p class="vune"></p></div></section>`);
    const sl=$('.sloupce',w);
    rada.forEach(([n,m,p])=>{const r=h(`<div class="sl"><div class="ik"></div><div class="lab"><b>${esc(n)}</b><div class="tr"><i style="--w:${m/300*100}%"></i></div></div><b class="cis">${m} mil.</b></div>`);
      if(p) $('.ik',r).appendChild(kun({plemeno:p,stin:false})); else $('.ik',r).textContent='🧒'; sl.appendChild(r);});
    requestAnimationFrame(()=>w.classList.add('roste'));
    $('.cichni button',w).onclick=()=>{ Snd.init(); [0,.1,.2].forEach(d=>Snd.ton(900+Math.random()*300,.05,'triangle',.05,d)); $('.vune',w).textContent=VUNE[Math.random()*VUNE.length|0]; };
    return w;
  },

  vidi(){
    const w=h(`<section class="wg"><h2>Jak vidí pes?</h2><p class="napoveda">Přepni a podívej se na zahradu psíma očima.</p>
      <div class="tlacitka"><button class="tl on" data-v="ja">👧 Jak to vidím já</button><button class="tl" data-v="pes">🐶 Jak to vidí pes</button></div>
      <div class="vidiBox"></div><div class="bublina"><b>Kde je míček?</b>Červený míček v zelené trávě pes skoro nevidí – splývá mu. Modrou a žlutou hračku najde hned!</div></section>`);
    const box=$('.vidiBox',w);
    box.innerHTML=`<svg viewBox="0 0 600 300"><defs><filter id="psiOci"><feColorMatrix type="matrix" values="0.367 0.861 -0.228 0 0  0.280 0.673 0.047 0 0  -0.012 0.043 0.969 0 0  0 0 0 1 0"/><feGaussianBlur stdDeviation="1.2"/></filter></defs>
      <g class="sc"><rect width="600" height="300" fill="#8fd0f5"/><circle cx="520" cy="60" r="34" fill="#ffd93b"/><rect y="170" width="600" height="130" fill="#4caf50"/>
      <path d="M0 170 Q150 150 300 170 T600 165 L600 300 L0 300Z" fill="#5cbf5f"/>
      <rect x="40" y="90" width="16" height="90" fill="#7a4a2a"/><circle cx="48" cy="80" r="44" fill="#2e8b3e"/><circle cx="30" cy="70" r="7" fill="#e53935"/><circle cx="62" cy="92" r="7" fill="#e53935"/><circle cx="50" cy="56" r="7" fill="#e53935"/>
      <g transform="translate(150 150)"><path d="M0 0 C-10 -24 10 -34 20 -14 C30 -34 50 -24 40 0 C30 18 10 18 0 0Z" fill="#e91e63"/><rect x="18" y="8" width="4" height="30" fill="#2e7d32"/></g>
      <circle cx="260" cy="236" r="18" fill="#e53935"/><path d="M246 228 Q260 222 274 230" stroke="#fff" stroke-width="3" fill="none"/>
      <circle cx="360" cy="246" r="18" fill="#1e63d6"/><path d="M346 238 Q360 232 374 240" stroke="#fff" stroke-width="3" fill="none"/>
      <circle cx="450" cy="240" r="18" fill="#ffd400"/><path d="M436 232 Q450 226 464 234" stroke="#fff" stroke-width="3" fill="none"/>
      <path d="M520 262 l40 -20 l-6 22Z" fill="#ff8a00"/><text x="260" y="290" text-anchor="middle" font-size="16" font-weight="800" fill="#1d2944">červený</text><text x="360" y="292" text-anchor="middle" font-size="16" font-weight="800" fill="#1d2944">modrý</text><text x="450" y="290" text-anchor="middle" font-size="16" font-weight="800" fill="#1d2944">žlutý</text></g></svg>`;
    const sc=$('.sc',box);
    $$('[data-v]',w).forEach(t=>t.onclick=()=>{ $$('[data-v]',w).forEach(x=>x.classList.toggle('on',x===t)); sc.setAttribute('filter',t.dataset.v==='pes'?'url(#psiOci)':''); Snd.cvak(); });
    return w;
  },

  spanek(){
    const w=h(`<section class="wg"><h2>Noc v pelíšku</h2><p class="napoveda">Psi spí. Klepni na ně.</p>
      <div class="scena" style="aspect-ratio:16/8;background:linear-gradient(180deg,#14234a,#2c4a80 70%,#3d5d8f)"></div><div class="bublina"><b>Pst!</b>Psi spí.</div></section>`);
    const sc=$('.scena',w), bub=$('.bublina',w);
    let hv=''; for(let i=0;i<40;i++) hv+=`<circle cx="${Math.random()*1600}" cy="${Math.random()*380}" r="${Math.random()*2.4+.6}" fill="#fff" opacity="${.4+Math.random()*.6}"/>`;
    sc.insertAdjacentHTML('beforeend',`<svg viewBox="0 0 1600 800" style="position:absolute;inset:0;width:100%;height:100%"><circle cx="1380" cy="120" r="56" fill="#fff6d6"/><circle cx="1404" cy="104" r="50" fill="#1b3060"/>${hv}<path d="M0 620 C300 590 600 610 900 600 C1200 590 1400 610 1600 600 L1600 800 L0 800Z" fill="#e8f0f8"/><ellipse cx="420" cy="690" rx="330" ry="46" fill="#c94f4f" opacity=".85"/></svg>`);
    const psi=[{o:{plemeno:'labrador',barva:'cokoladova',poza:'lezi',oko:'zavrene',hlava:'dole'},x:2,s:44,t:'Labrador tvrdě spí. Možná se mu zdá o míčku – občas zacuká tlapkou.',sen:'🎾'},
               {o:{plemeno:'husky',poza:'lezi',oko:'zavrene',hlava:'dole',snih:true},x:42,s:36,t:'Husky spí klidně i venku ve sněhu. Hustý kožich ho zahřeje.',sen:'❄️'},
               {o:{plemeno:'stene',barva:'zlata',poza:'lezi',oko:'zavrene',hlava:'dole'},x:72,s:26,t:'Štěně spí až 20 hodin denně. Ve spánku roste!',sen:'🍼'}];
    psi.forEach((q,i)=>{const kk=Kun.vytvor(Object.assign({seed:i+8,stin:true},q.o));const d=h(`<button style="position:absolute;left:${q.x}%;bottom:3%;width:${q.s}%;z-index:${3-i}" aria-label="pes"></button>`);
      kk.el.style.width='100%';kk.el.style.display='block';d.appendChild(kk.el);
      ['Z','z','Z'].forEach((z,j)=>d.insertAdjacentHTML('beforeend',`<span class="zz" style="left:70%;top:${18+j*2}%;font-size:${20+j*6}px;animation-delay:${j}s">${z}</span>`));
      d.insertAdjacentHTML('beforeend',`<span class="sen">${q.sen}</span>`);
      d.onclick=()=>{bub.innerHTML=`<b>😴 Spáč</b>${esc(q.t)}`;Snd.cvak();};sc.appendChild(d);});
    return w;
  },

  rec(){
    const w=h(`<section class="wg"><h2>Co ti pes říká?</h2><p class="napoveda">Vyber náladu a podívej se na ocas, uši i tlamu.</p><div class="tlacitka volby"></div>
      <div class="rec"><div class="obr"></div><div class="popis"></div></div>
      <p style="text-align:center;margin:10px 0 0"><button class="tl hrat">🎮 Zahraj si „Co ti pes říká?“</button></p></section>`);
    const vol=$('.volby',w), obr=$('.obr',w), pop=$('.popis',w); let akt=null;
    function ukaz(n){ $$('.tl',vol).forEach(t=>t.classList.toggle('on',t.dataset.k===n.k)); if(akt) Kun.zastav(akt); obr.innerHTML=''; akt=Kun.vytvor(Object.assign({seed:3},n.o)); obr.appendChild(akt.el);
      if(n.o.ocas_n==='vrti') Kun.animuj(akt);
      pop.innerHTML=`<b class="rj">${esc(n.jmeno)}</b><p style="margin:4px 0;font-weight:700">${md(n.p)}</p><div class="rada">💡 ${esc(n.rada)}</div>`; }
    NALADY.forEach(n=>{const t=h(`<button class="tl" data-k="${n.k}">${esc(n.jmeno)}</button>`);t.onclick=()=>{Snd.cvak();ukaz(n);};vol.appendChild(t);});
    ukaz(NALADY[0]); poUklidu(()=>{if(akt)Kun.zastav(akt);});
    $('.hrat',w).onclick=()=>location.hash='#/hra/nalada';
    return w;
  },

  barvy:()=>galerie(BARVY_INFO,'Psí barvy a vzory','Klepni na psa a uvidíš ho zblízka.'),
  srst:()=>galerie(SRST_INFO,'Druhy srsti','Krátká, dlouhá, huňatá, kudrnatá… klepni a porovnej.'),

  velikost(){
    const rada=[{n:'Čivava',cm:18,o:{plemeno:'civava'}},{n:'Jezevčík',cm:23,o:{plemeno:'jezevcik'}},{n:'Bígl',cm:37,o:{plemeno:'bigl'}},{n:'Labrador',cm:56,o:{plemeno:'labrador'}},
      {n:'Německý ovčák',cm:62,o:{plemeno:'ovcak'}},{n:'Doga',cm:80,o:{plemeno:'doga'}},{n:'Irský vlkodav',cm:85,o:{plemeno:'vlkodav'}},{n:'Zeus (rekord)',cm:112,o:{plemeno:'doga',barva:'cerna',vzor:''}}];
    const w=h(`<section class="wg"><h2>Kdo je největší?</h2><p class="napoveda">Výška psa se měří v kohoutku. Vyber psa a postav se vedle něj.</p>
      <div class="tlacitka vyb" style="margin-bottom:8px"></div><div class="metr"></div><p class="srov" style="font-weight:800;font-size:19px;text-align:center;margin:8px 0 0"></p>
      <div class="ditePanel">🧒 Já měřím: <input type="range" min="90" max="175" value="130"><b class="cm">130 cm</b></div></section>`);
    const m=$('.metr',w), rng=$('input',w), srov=$('.srov',w); let vyb=3;
    function kresli(){
      m.innerHTML=''; const H=m.clientHeight||300, W=m.clientWidth||520, ja=+rng.value, q=rada[vyb];
      const pxcm=Math.min((H-24)/Math.max(ja*1.05,180),(W-140)/ (q.cm*3.2));
      for(let c=50;c<=200;c+=50) if(c*pxcm<H-20) m.insertAdjacentHTML('beforeend',`<div class="cara" style="bottom:${c*pxcm}px">${c} cm</div>`);
      m.insertAdjacentHTML('beforeend',DITE_SVG(ja,pxcm,'position:absolute;bottom:0;left:44px'));
      const kk=Kun.vytvor(Object.assign({stin:true,seed:vyb+30},q.o)); const kh=300-kk.kohoutek; const vys=q.cm*pxcm/kh*310;
      const x0=60+60/130*ja*pxcm;
      kk.el.style.cssText=`position:absolute;bottom:${-10/310*vys}px;left:${x0}px;height:${vys}px;width:auto;max-width:none`;
      m.appendChild(kk.el);
      m.insertAdjacentHTML('beforeend',`<div style="position:absolute;left:${x0}px;bottom:${q.cm*pxcm}px;width:${vys*420/310*0.62}px;border-top:3px solid #e0454d"></div><div style="position:absolute;left:${x0+6+vys*420/310*0.62}px;bottom:${q.cm*pxcm-12}px;font-weight:900;color:#e0454d;font-size:15px">${q.cm} cm</div>`);
      const roz=ja-q.cm;
      srov.innerHTML=`<b>${esc(q.n)}</b>: ${roz>0?`ty jsi o <b>${roz} cm vyšší</b> než jeho kohoutek.`:roz<0?`jeho kohoutek je o <b>${-roz} cm výš</b> než tvoje hlava!`:'je přesně stejně velký jako ty!'}`;
    }
    rada.forEach((q,i)=>{const t=h(`<button class="tl${i===vyb?' on':''}">${esc(q.n)}</button>`);t.onclick=()=>{vyb=i;$$('.vyb .tl',w).forEach(x=>x.classList.toggle('on',x===t));Snd.cvak();kresli();};$('.vyb',w).appendChild(t);});
    rng.oninput=()=>{$('.cm',w).textContent=rng.value+' cm';kresli();};
    requestAnimationFrame(kresli); const ro=new ResizeObserver(()=>kresli()); ro.observe(m); poUklidu(()=>ro.disconnect());
    return w;
  },

  plemena(){
    const w=h(`<section class="wg"><h2>Galerie plemen</h2><p class="napoveda">Klepni na psa a dozvíš se víc.</p><div class="filtr"></div><div class="plGal"></div></section>`);
    const f=$('.filtr',w), g=$('.plGal',w);
    const FIL=[['vse','Všechna',()=>true],['cz','🇨🇿 Česká',p=>p.ceske],['male','Malí',p=>p.vyskaCm<42],['velci','Velcí',p=>p.vyskaCm>=60],['sever','❄️ Severští',p=>p.skupina==='sever']];
    function ukaz(id){ $$('.tl',f).forEach(t=>t.classList.toggle('on',t.dataset.f===id)); g.innerHTML=''; const fn=FIL.find(x=>x[0]===id)[2];
      PLEMENA.filter(fn).forEach(p=>{const fo=FOTO[p.foto];const c=h(`<button class="pl"><img loading="lazy" src="${esc(fo?fo.m:'')}" alt="${esc(p.jmeno)}"><div class="t"><b>${esc(p.jmeno)}${p.ceske?'<span class="cz">CZ</span>':''}</b><small>${p.vlajka} ${esc(p.zeme)} · ${esc(p.vyska)}</small></div></button>`);c.onclick=()=>detailPlemene(p);g.appendChild(c);}); }
    FIL.forEach(([id,n])=>{const t=h(`<button class="tl" data-f="${id}">${n}</button>`);t.onclick=()=>ukaz(id);f.appendChild(t);});
    ukaz('vse'); return w;
  },

  sprezeni(){
    const w=h(`<section class="wg"><h2>Řiď psí spřežení!</h2><p class="napoveda">Jsi mašér. Psi poslouchají povely – vyzkoušej je.</p>
      <div class="sprez"><canvas></canvas></div>
      <div class="tlacitka povely"><button class="tl" data-p="hike">🟢 Hike! (jeď)</button><button class="tl" data-p="haw">⬅️ Haw! (doleva)</button><button class="tl" data-p="gee">➡️ Gee! (doprava)</button><button class="tl" data-p="whoa">🛑 Whoa! (stůj)</button></div>
      <div class="chodInfo stav"><b>Psi čekají.</b> Zavolej „Hike!“ a spřežení se rozjede.</div></section>`);
    const box=$('.sprez',w), cv=$('canvas',box), ctx=cv.getContext('2d');
    const W=1000,HH=400,ZEMp=350;
    const psiO=[{plemeno:'husky',postroj:true},{plemeno:'husky',postroj:true,barva:{srst:'#5a4a44'}},{plemeno:'malamut',postroj:true},{plemeno:'husky',postroj:true,barva:'cerna'}];
    const sirka=180, vyska=sirka*310/420;
    const psi=psiO.map((o,i)=>{const k=Kun.vytvor(Object.assign({seed:i+4,stin:true},o)); const d=h('<div class="pesSp"></div>'); d.appendChild(k.el);
      const x=360+i*150; d.style.left=(x/W*100)+'%'; d.style.width=(sirka/W*100)+'%'; d.style.top=((ZEMp-300/310*vyska)/HH*100)+'%'; box.appendChild(d); k.krok(0); Kun.animuj(k); k.stav.p=i*.21; return{k,d,x};});
    box.insertAdjacentHTML('beforeend',`<svg class="sane" viewBox="0 0 220 200" style="left:${120/W*100}%;width:${230/W*100}%;top:${(ZEMp-190)/HH*100}%"><path d="M10 168 L200 168 Q214 168 214 154" stroke="#7a4a2a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M40 168 L52 120 M170 168 L160 120" stroke="#7a4a2a" stroke-width="6"/><rect x="40" y="106" width="134" height="22" rx="6" fill="#b5543a"/><path d="M40 106 L28 60" stroke="#5a3418" stroke-width="7" stroke-linecap="round"/>
      <g><rect x="44" y="40" width="34" height="56" rx="14" fill="#2a6fd6"/><circle cx="62" cy="26" r="16" fill="#f3c9a5"/><path d="M44 22 Q62 -4 80 22Z" fill="#e0454d"/><circle cx="62" cy="8" r="6" fill="#fff"/><path d="M50 96 L46 140 M72 96 L80 140" stroke="#1d2944" stroke-width="10" stroke-linecap="round"/><path d="M48 56 L30 64" stroke="#2a6fd6" stroke-width="9" stroke-linecap="round"/></g></svg>`);
    const sane=$('.sane',box);
    let rych=0, cil=0, pos=0, raf=0, last=0, smer=0, vlocky=[];
    for(let i=0;i<70;i++) vlocky.push({x:Math.random()*W,y:Math.random()*HH,r:1+Math.random()*2.5,v:30+Math.random()*40});
    function vel(){const r=box.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);cv.width=r.width*d;cv.height=r.height*d;ctx.setTransform(d*r.width/W,0,0,d*r.width/W,0,0);}
    vel(); const ro=new ResizeObserver(vel); ro.observe(box);
    const stav=$('.stav',w);
    function povel(p){
      Snd.init(); rekniTiche({hike:'Hike!',haw:'Haw!',gee:'Gee!',whoa:'Whoa!'}[p]);
      if(p==='hike'){ cil=cil===0?1:2; stav.innerHTML=cil===1?'<b>Klusem vpřed!</b> Psi běží vytrvalým klusem. Zavolej „Hike!“ ještě jednou a zrychlí do cvalu.':'<b>Cvalem!</b> Psi letí sněhem. Pozor, ať se neunaví!'; }
      if(p==='whoa'){ cil=0; stav.innerHTML='<b>Whoa – stát!</b> Mašér šlápne na brzdu a psi zastaví.'; }
      if(p==='gee'||p==='haw'){ smer=p==='gee'?1:-1; stav.innerHTML=`<b>${p==='gee'?'Gee – doprava!':'Haw – doleva!'}</b> Vůdčí pes zahne ${p==='gee'?'doprava':'doleva'} a ostatní ho následují.`; setTimeout(()=>smer=0,1600); }
      psi.forEach(q=>q.k.chod(cil===0?'stuj':cil===1?'klus':'cval'));
    }
    $$('[data-p]',w).forEach(t=>t.onclick=()=>povel(t.dataset.p));
    function s(t){
      const dt=Math.min(.05,(t-(last||t))/1000); last=t;
      rych+=((cil===0?0:cil===1?260:520)-rych)*Math.min(1,dt*2); pos+=rych*dt;
      ctx.clearRect(0,0,W,HH);
      ctx.fillStyle='#c9dcec'; ctx.beginPath(); ctx.moveTo(0,260); for(let x=0;x<=W;x+=50) ctx.lineTo(x,236+Math.sin((x+pos*.1)/90)*24); ctx.lineTo(W,HH); ctx.lineTo(0,HH); ctx.fill();
      for(let x=-((pos*.4)%220);x<W+40;x+=220){ ctx.fillStyle='#2f6b45'; ctx.beginPath(); ctx.moveTo(x,300); ctx.lineTo(x+30,200); ctx.lineTo(x+60,300); ctx.fill(); ctx.fillStyle='#fff'; ctx.beginPath(); ctx.moveTo(x+16,246); ctx.lineTo(x+30,200); ctx.lineTo(x+44,246); ctx.fill(); }
      ctx.fillStyle='#fff'; ctx.fillRect(0,ZEMp-6,W,HH); ctx.fillStyle='#dbe8f3'; ctx.fillRect(0,ZEMp-6,W,3);
      for(let x=-(pos%90);x<W;x+=90){ ctx.fillStyle='rgba(150,175,200,.35)'; ctx.fillRect(x,ZEMp+14,40,3); }
      /* lano */
      const ly=ZEMp-vyska*.55; ctx.strokeStyle='#d93a3a'; ctx.lineWidth=5; ctx.beginPath(); ctx.moveTo(330,ZEMp-32); ctx.lineTo(psi[psi.length-1].x+sirka*.7,ly); ctx.stroke();
      ctx.fillStyle='#fff'; for(const v of vlocky){ v.y+=v.v*dt; v.x-=rych*dt*.3; if(v.y>HH){v.y=-4;v.x=Math.random()*W;} if(v.x<0)v.x+=W; ctx.globalAlpha=.85; ctx.beginPath(); ctx.arc(v.x,v.y,v.r,0,6.283); ctx.fill(); } ctx.globalAlpha=1;
      sane.style.transform=`rotate(${smer*-3+(rych>10?Math.sin(t/120)*.8:0)}deg)`;
      raf=requestAnimationFrame(s);
    }
    raf=requestAnimationFrame(s);
    poUklidu(()=>{cancelAnimationFrame(raf);ro.disconnect();psi.forEach(q=>Kun.zastav(q.k));});
    return w;
  },

  hraOdkaz(b){
    const g=HRY.find(x=>x.id===b.hra);
    const w=h(`<section class="blok" style="display:flex;align-items:center;gap:14px;border:3px solid ${g.barva}"><span style="font-size:52px">${g.em}</span><div style="flex:1"><b style="font-family:var(--head);font-size:24px;display:block">Hra: ${esc(g.nazev)}</b><span style="font-weight:700;color:var(--muted)">${esc(g.p)}</span></div><button class="velkeTl" style="--c:${g.barva};font-size:20px;min-height:54px">Hrát ▶</button></section>`);
    $('button',w).onclick=()=>location.hash='#/hra/'+g.id;
    return w;
  }
};

function rekniTiche(t){ if(store.zvuk) rekni(t,null); }

function detailPlemene(p){
  const fo=FOTO[p.foto];
  const m=$('#modal'); m.hidden=false;
  m.innerHTML=`<div class="okno" role="dialog" aria-label="${esc(p.jmeno)}"><button class="zavri" aria-label="Zavřít">✕</button>${fo?`<img src="${esc(fo.src)}" alt="${esc(p.jmeno)}">`:''}<div class="in"><h2>${esc(p.jmeno)}</h2><div class="meta"><span>${p.vlajka} ${esc(p.zeme)}</span><span>📏 ${esc(p.vyska)}</span>${p.ceske?'<span>🇨🇿 české plemeno</span>':''}</div><div class="super">⭐ ${esc(p.super)}</div><p style="font-weight:700;font-size:19px">${esc(p.p)}</p>${fo?kredit(p.foto):''}</div></div>`;
  const zav=()=>{m.hidden=true;m.innerHTML='';ticho();};
  $('.zavri',m).onclick=zav; m.onclick=e=>{if(e.target===m)zav();};
  $('.in',m).insertBefore(tlNahlas(p.jmeno+'. '+p.super+' '+p.p),$('.in p',m));
  poUklidu(zav);
}

/* =================================================================== */
/* KVÍZ – společný motor */
function kvizMotor({nazev,barva,otazky,prah,idRozety,znak,konec}){
  document.documentElement.style.setProperty('--c',barva);
  const w=h(`<div class="kviz" style="--c:${barva}"><div class="hraHlava"><h1>${esc(nazev)}</h1></div><div class="kvizKarta"></div></div>`);
  app.appendChild(w);
  const karta=$('.kvizKarta',w);
  const vysl=otazky.map(()=>null);
  let i=0;
  function otazka(){
    const q=otazky[i];
    const odp=zamichej(q.a.map((t,j)=>({t,ok:j===0})));
    karta.innerHTML=`<div class="tecky">${otazky.map((_,j)=>`<i class="${vysl[j]===true?'ok':vysl[j]===false?'zle':j===i?'ted':''}"></i>`).join('')}</div>
      <div class="kvizObr"></div><div class="otazka">${esc(q.q)}</div><div class="odpovedi"></div>`;
    const obr=$('.kvizObr',karta);
    if(q.kun){ const kk=Kun.vytvor(Object.assign({seed:i+1},q.kun)); obr.appendChild(kk.el); if(q.kun.ocas_n==='vrti'){Kun.animuj(kk);} }
    else if(q.foto&&FOTO[q.foto]){ obr.innerHTML=`<img src="${esc(FOTO[q.foto].m)}" alt="">`; }
    else obr.remove();
    const box=$('.odpovedi',karta);
    const otTl=tlNahlas(q.q+' '+odp.map(o=>o.t).join(', nebo ')+'?'); otTl.style.margin='0 auto 10px'; otTl.style.display='flex'; box.before(otTl);
    let prvni=true;
    odp.forEach(o=>{const b=h(`<button class="odp">${esc(o.t)}</button>`);b.onclick=()=>{
      if(b.disabled) return;
      if(o.ok){ b.classList.add('ok'); Snd.dobre(); if(vysl[i]===null) vysl[i]=prvni; $$('.odp',box).forEach(x=>x.disabled=true);
        box.insertAdjacentHTML('afterend',`<div class="proc">${prvni?'✅ Správně!':'👍 Teď už ano.'} ${esc(q.proc||'')}</div><p style="text-align:center;margin:12px 0 0"><button class="velkeTl dalsi">${i<otazky.length-1?'Další ›':'Výsledek ›'}</button></p>`);
        $('.dalsi',karta).onclick=()=>{ i++; i<otazky.length?otazka():hotovo(); };
        $('.dalsi',karta).focus({preventScroll:true});
      } else { b.classList.add('zle'); b.disabled=true; Snd.spatne(); prvni=false; if(vysl[i]===null) vysl[i]=false; }
    };box.appendChild(b);});
  }
  function hotovo(){
    const ok=vysl.filter(x=>x===true).length, n=otazky.length;
    const prosel=ok>=prah;
    const nova=prosel&&idRozety?udelRozetu(idRozety,ok):false;
    karta.innerHTML=`<div class="vysledek"><div class="tecky">${vysl.map(v=>`<i class="${v?'ok':'zle'}"></i>`).join('')}</div>
      ${prosel?rozetaSvg(barva,znak||'★',true):'<div style="font-size:90px">🐴</div>'}
      <div class="velka">${ok} z ${n}</div><p style="font-weight:800;font-size:20px">${prosel?(nova?'Hurá, nová rozeta! 🎀':'Výborně! Rozetu už máš.'):'Skoro! Na rozetu potřebuješ '+prah+' správně napoprvé. Zkus to znovu.'}</p>
      <div class="tlacitka"><button class="velkeTl znovu">🔁 Znovu</button>${konec?`<button class="velkeTl bile zpet2">${esc(konec[0])}</button>`:''}</div></div>`;
    $('.znovu',karta).onclick=()=>{ for(let j=0;j<n;j++) vysl[j]=null; i=0; otazky.sort(()=>Math.random()-.5); otazka(); };
    if(konec) $('.zpet2',karta).onclick=()=>location.hash=konec[1];
    if(prosel) oslava(nova?'Nová rozeta! 🎀':'Skvělá práce!');
  }
  otazka();
  if(TEST) window.__kviz={vysl,get i(){return i;}};
}
function kvizKapitoly(k){
  const i=KAPITOLY.indexOf(k);
  kvizMotor({nazev:'Kvíz: '+k.nazev,barva:k.barva,otazky:zamichej(k.kviz),prah:Math.max(1,k.kviz.length-1),idRozety:k.id,znak:i+1,konec:['‹ Zpět do kapitoly','#/k/'+k.id]});
}

/* =================================================================== */
/* HRY */
function hra(id){
  const g=HRY.find(x=>x.id===id);
  document.documentElement.style.setProperty('--c',g.barva);
  (HRY_IMPL[id]||(()=>{}))(g);
}
const HRY_IMPL={};
window.__app={Kun,route,store,HRY_IMPL,kvizMotor,oslava,udelRozetu,maRozetu,h,$,$$,Snd,esc,md,zamichej,vyber,kun,rozetaSvg,fotoHtml,poUklidu,rekni,tlNahlas,uloz,TEST};
})();
