/* Tea + Zorka = koně – aplikace: navigace, kapitoly, widgety, kvízy a hry. */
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
const kun=(o)=>Kun.vytvor(o).el;

/* ---------- uložený stav ---------- */
const KEY='tea-zorka-kone-v1';
let store={rozety:{},staj:[],zvuk:true,snih:true,jmena:['Tea','Zorka'],parkur:0};
try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s&&typeof s==='object')store=Object.assign(store,s);}catch(e){}
if(!store.rozety||typeof store.rozety!=='object')store.rozety={};
if(!Array.isArray(store.staj))store.staj=[];
if(!Array.isArray(store.jmena)||store.jmena.length<2)store.jmena=['Tea','Zorka'];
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
  {id:'pexeso',nazev:'Koňské pexeso',em:'🃏',barva:'#2aa3b8',p:'Pro jednu nebo pro Teu a Zorku proti sobě.'},
  {id:'kviz',nazev:'Velký koňský kvíz',em:'🏆',barva:'#e0a91f',p:'15 otázek ze všech kapitol.'},
  {id:'malir',nazev:'Namaluj si koně',em:'🎨',barva:'#d85c9c',p:'Vyber barvu, odznaky, hřívu – a dej mu jméno.'},
  {id:'parkur',nazev:'Parkur ve sněhu',em:'🐎',barva:'#3f8fd2',p:'Skákej přes překážky a sbírej mrkve.'},
  {id:'nakrm',nazev:'Nakrm koně',em:'🥕',barva:'#4c9f50',p:'Co koni dát a co ne?'},
  {id:'vycisti',nazev:'Vyčisti koně',em:'🪮',barva:'#8a6b4f',p:'Bláto pryč, prach pryč, kopyta čistá.'},
  {id:'poznej',nazev:'Poznej plemeno',em:'📸',barva:'#7a5bd1',p:'Podle fotky.'},
  {id:'barvy',nazev:'Jakou má barvu?',em:'🖌️',barva:'#e07a3f',p:'Hnědák, ryzák, nebo vraník?'},
  {id:'nalada',nazev:'Co ti kůň říká?',em:'👂',barva:'#d1495b',p:'Poznej náladu podle uší a ocasu.'},
  {id:'dostihy',nazev:'Dostihy pro dva',em:'🏇',barva:'#b5543a',p:'Kdo rychleji ťuká, ten vyhraje.'}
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
  const barvy=['palomino','hnedak','belous','ryzak','vranik','grosak'];
  const k=Kun.vytvor({barva:barvy[Math.random()*barvy.length|0],typ:Math.random()<.5?'island':'kun',stin:false});
  k.chod('trysk'); Kun.animuj(k);
  const b=h('<div class="bezi"></div>'); b.appendChild(k.el); os.appendChild(b);
  const zn=['❄️','⭐','🥕','🐴','✨','🍎','❄️','💫'];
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
      <h1><span class="tz">Tea + Zorka</span> <span class="rov">=</span> koně</h1>
      <svg class="vlnka" viewBox="0 0 360 22" aria-hidden="true"><path d="M4 12 C30 -2 44 22 70 12 S110 0 136 12 S176 24 202 10 S242 -2 268 12 S318 22 356 8" fill="none" stroke="#b8471f" stroke-width="4" stroke-linecap="round"/></svg>
      <p class="podtitul">Velká koňská encyklopedie</p>
      <p class="autorky">Vymyslely Tea a Zorka · čti, koukej, hraj si · <a href="../psi/">🐶 psi</a></p>
      <div class="vybeh"><svg class="kopec" viewBox="0 0 1000 100" preserveAspectRatio="none"><path d="M0 40 C200 10 380 30 520 22 C700 12 860 30 1000 18 L1000 100 L0 100Z" fill="#fff"/><path d="M0 60 C220 44 420 58 620 50 C780 44 900 52 1000 48" fill="none" stroke="#dcebf6" stroke-width="3"/></svg></div>
    </section>
    <div class="sekce"><h2>📖 Kapitoly</h2><small>Přečti si kapitolu a pak zkus kvíz – za něj dostaneš rozetu.</small></div>
    <div class="dlazdice kap"></div>
    <div class="sekce"><h2>🎮 Hry</h2></div>
    <div class="dlazdice hry"></div>
    <div class="sekce"><h2>🎀 Moje rozety</h2><small class="pocetRoz"></small></div>
    <div class="rozety"></div>
    <div class="stajSekce"></div>
    <footer>Nápad a zadání: Tea a Zorka. Fotky z Wikimedia Commons – autoři a licence jsou u každé fotky.<br>Kreslení koně, texty a hry: pro Teu a Zorku, zima 2026. Sestra stránky: <a href="../psi/">Lada + Zorka = Psi</a>.</footer>
  </div>`);
  app.appendChild(hlavni);
  /* stádo ve výběhu */
  const vybeh=$('.vybeh',hlavni);
  const stado=[{barva:'palomino',typ:'island',chod:'tolt',v:.55},{barva:'hnedak',typ:'kun',chod:'cval',v:.9,odznak:'hvezda'},{barva:'grosak',typ:'island',chod:'cval',v:.8},{barva:'ryzakSvetly',typ:'hribe',chod:'klus',v:.6}];
  const bezci=stado.map((s,i)=>{const k=Kun.vytvor({barva:s.barva,typ:s.typ,odznak:s.odznak||'',seed:i+3});k.chod(s.chod);Kun.animuj(k);
    const d=h('<div class="kunB"></div>');d.appendChild(k.el);if(s.typ==='hribe')d.style.width='clamp(110px,17vw,160px)';d.style.zIndex=10-i;d.style.bottom=(4+i*3)+'%';vybeh.appendChild(d);
    return{d,k,x:.78-i*.24,v:s.v*(.9+Math.random()*.2)};});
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
  const KRATCE={kun:'Kůň',puvod:'Původ',telo:'Tělo',chody:'Chody',jidlo:'Jídlo',spanek:'Spánek',stado:'Stádo',barvy:'Barvy',plemena:'Plemena',island:'Islanďan',lide:'Lidé',staj:'Stáj'};
  KAPITOLY.forEach((k,i)=>{const m=maRozetu(k.id);n+=m;roz.insertAdjacentHTML('beforeend',`<div class="r${m?'':' ne'}">${rozetaSvg(k.barva,i+1)}${esc(KRATCE[k.id]||k.nazev)}</div>`);});
  HRY.forEach(g=>{const m=maRozetu(g.id);n+=m;roz.insertAdjacentHTML('beforeend',`<div class="r${m?'':' ne'}">${rozetaSvg(g.barva,'★')}${esc({pexeso:'Pexeso',kviz:'Velký kvíz',malir:'Malířka',parkur:'Parkur',nakrm:'Krmení',vycisti:'Čištění',poznej:'Plemena',barvy:'Barvy',nalada:'Řeč těla',dostihy:'Dostihy'}[g.id]||g.nazev)}</div>`);});
  $('.pocetRoz',hlavni).textContent=`${n} z ${KAPITOLY.length+HRY.length}`;
  if(store.staj.length){
    const s=$('.stajSekce',hlavni);
    s.appendChild(h(`<div class="sekce"><h2>🏠 Moje stáj</h2><small>Koně, které jste namalovaly.</small></div>`));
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
  stuj:{n:'Stojí',r:'',p:'Kůň stojí a odpočívá. Klepni na některý chod!'},
  krok:{n:'Krok',r:['1','2','3','4'],p:'Kopyta dopadají jedno po druhém – čtyři doby. Kůň má vždycky aspoň dvě nohy na zemi.'},
  klus:{n:'Klus',r:['1','2'],p:'Nohy jdou do křížku: levá přední s pravou zadní. Dvě doby – klap, klap. Mezi nimi kůň na chvilku vyskočí.'},
  cval:{n:'Cval',r:['1','2','3','🪽'],p:'Tři doby: nejdřív jedna zadní, pak druhá zadní s přední do křížku, nakonec poslední přední. A pak kůň letí!'},
  trysk:{n:'Trysk',r:['1','2','3','4','🪽'],p:'Nejrychlejší chod. Čtyři rychlé doby a dlouhý let, kdy má kůň nohy pod břichem.'},
  tolt:{n:'Tölt',r:['1','2','3','4'],p:'Islandský chod: nohy dopadají jako v kroku, jedna po druhé, ale rychle. Tělo se skoro nehoupe – jezdec sedí jako v křesle.'},
  mimochod:{n:'Mimochod (skeið)',r:['1','2','🪽'],p:'Obě nohy na stejné straně najednou: levá přední s levou zadní. Rychlý jako šíp!'}
};
function dobyChodu(ch){ /* skupiny nohou dopadajících zároveň */
  const c=Kun.CHODY[ch]; if(!c||ch==='stuj') return [];
  const legs=Object.entries(c.off).sort((a,b)=>a[1]-b[1]); const g=[];
  for(const [k,o] of legs){ const last=g[g.length-1]; if(last&&Math.abs(last.o-o)<.04) last.n.push(k); else g.push({o,n:[k]}); }
  return g;
}
function chodyWidget(b){
  const chody=b.chody||['krok','klus','cval','trysk'];
  const typ=b.typ||'kun', barva=b.barva||'vranik';
  const w=h(`<section class="wg"><h2>${esc(b.nadpis||'Vyzkoušej si chody')}</h2><p class="napoveda">${esc(b.napoveda||'Klepni na chod, poslouchej kopyta a sleduj nohy. Se zpomalením je to vidět líp!')}</p>
    <div class="tlacitka volbaChodu"></div>
    <div class="scena" style="aspect-ratio:420/310"><canvas></canvas></div>
    <div class="dobaPanel"><svg class="shora" viewBox="0 0 80 120" width="70" height="105" aria-label="Kopyta na zemi"><ellipse cx="40" cy="64" rx="18" ry="34" fill="#e7eef6"/><ellipse cx="40" cy="20" rx="8" ry="13" fill="#e7eef6"/><text x="40" y="12" text-anchor="middle" font-size="9" font-weight="800" fill="#8a9ab3">hlava</text>
      <circle data-n="LF" cx="27" cy="40" r="9"/><circle data-n="RF" cx="53" cy="40" r="9"/><circle data-n="LH" cx="27" cy="94" r="9"/><circle data-n="RH" cx="53" cy="94" r="9"/></svg>
      <div><div class="rytmus"></div><div style="text-align:center;font-weight:800;color:var(--muted);font-size:14px">modrá kopyta = na zemi</div></div>
      <label class="prepinac"><input type="checkbox" class="pomalu"> 🐢 Zpomalit</label></div>
    ${b.sklenice?'<div class="chodInfo" style="text-align:center"><b class="vylito">Vylito: 0 kapek</b></div>':''}
    <div class="chodInfo info"></div></section>`);
  const sc=$('.scena',w), cv=$('canvas',sc), ctx=cv.getContext('2d');
  const k=Kun.vytvor({barva,typ,sklenice:!!b.sklenice,stin:true,seed:5,odznak:b.odznak||''});
  sc.appendChild(k.el);
  const volba=$('.volbaChodu',w);
  ['stuj',...chody].forEach(c=>{const t=h(`<button class="tl" data-c="${c}">${c==='stuj'?'✋ Stůj':CHOD_TEXT[c].n.split(' ')[0]}</button>`);t.onclick=()=>{Snd.init();nastav(c);};volba.appendChild(t);});
  let chod='stuj',pos=0,stopy=[],vylito=0,cooldown=0,doby=[],svit={};
  const kruhy=$$('.shora circle',w), rytmus=$('.rytmus',w), info=$('.info',w), pomalu=$('.pomalu',w);
  function nastav(c){
    chod=c; k.chod(c); doby=dobyChodu(c);
    $$('.tl',volba).forEach(t=>t.classList.toggle('on',t.dataset.c===c));
    const T=CHOD_TEXT[c]; const ch=Kun.CHODY[c];
    info.innerHTML=`${ch&&ch.kmh?`<span class="rych">${esc(ch.kmh)}</span>`:''}<b>${esc(T.n)}</b><p style="margin:4px 0 0;font-weight:700">${esc(T.p)}</p>`;
    rytmus.innerHTML=(T.r||[]).map((x,i)=>`<span data-i="${i}">${x}</span>`).join(' · ');
  }
  nastav(b.start||'stuj');
  k.onDopad=(n,fx)=>{
    const blizko=n[0]==='L'; Snd.klap(blizko);
    const hx=fx+11+(n[1]==='F'?4:0);
    stopy.push({x:hx+pos,y:blizko?303:297,a:1,bl:blizko});
    if(stopy.length>40) stopy.shift();
    const gi=doby.findIndex(g=>g.n.includes(n));
    if(gi>=0){ svit[gi]=performance.now(); }
  };
  k.onVoda=lvl=>{
    if(lvl>.62&&cooldown<=0){ vylito+=1; cooldown=.25; const v=$('.vylito',w); if(v) v.textContent=`Vylito: ${vylito} ${vylito===1?'kapka':vylito<5?'kapky':'kapek'} 💦`; kapky.push({x:208,y:52,vx:(Math.random()-.5)*80,vy:-60-Math.random()*40,t:0}); }
  };
  const kapky=[];
  let last=0,raf=0,cw=0,chh=0,sk=1;
  function vel(){const r=sc.getBoundingClientRect();const d=Math.min(2,devicePixelRatio||1);cw=r.width;chh=r.height;cv.width=cw*d;cv.height=chh*d;sk=cw/420;ctx.setTransform(d*sk,0,0,d*sk,0,0);}
  vel(); const ro=new ResizeObserver(vel); ro.observe(sc);
  function smycka(t){
    const dt0=Math.min(.05,(t-(last||t))/1000); last=t;
    const r=pomalu.checked?.25:1; k.rychlost(r);
    k.krok(dt0);
    const ch=Kun.CHODY[chod];
    const L=k.nohy.LF.L[0]+k.nohy.LF.L[1];
    const v=(chod==='stuj'||!ch)?0:(ch.S*L/107)/(ch.d*ch.T)*r;
    pos+=v*dt0; cooldown-=dt0;
    /* kreslení */
    ctx.clearRect(0,0,420,310);
    ctx.fillStyle='#fdfeff'; ctx.fillRect(0,296,420,40);
    ctx.fillStyle='#e6f0f8'; ctx.fillRect(0,295,420,2);
    /* kolíky plotu pro dojem rychlosti */
    for(let x=-((pos*0.6)%140);x<440;x+=140){ ctx.fillStyle='#b98b5e'; ctx.fillRect(x,250,6,46); ctx.fillStyle='#fff'; ctx.fillRect(x-1,248,8,4); }
    ctx.fillStyle='rgba(185,139,94,.8)'; ctx.fillRect(-10,262,440,4);
    /* stopy */
    for(const s of stopy){ const x=s.x-pos; if(x<-20) continue; ctx.fillStyle=s.bl?'rgba(120,150,180,.45)':'rgba(120,150,180,.25)'; ctx.beginPath(); ctx.ellipse(x,s.y,7,2.6,0,0,6.283); ctx.fill(); }
    stopy=stopy.filter(s=>s.x-pos>-20);
    /* kapky vody */
    for(const d of kapky){ d.t+=dt0; d.vy+=300*dt0; d.x+=d.vx*dt0; d.y+=d.vy*dt0; ctx.fillStyle='#5fb6ec'; ctx.beginPath(); ctx.arc(d.x,d.y,3,0,6.283); ctx.fill(); }
    for(let i=kapky.length-1;i>=0;i--) if(kapky[i].y>300) kapky.splice(i,1);
    /* kopyta na zemi */
    const p=k.stav.p;
    let nekdo=false;
    for(const c of kruhy){ const n=c.dataset.n; let dole=true; if(ch&&chod!=='stuj'){ const pl=(p-ch.off[n]+1)%1; dole=pl<ch.d; } nekdo=nekdo||dole; c.setAttribute('fill',dole?'#2f7fe0':'#cfdae6'); }
    const now=performance.now();
    $$('span',rytmus).forEach((s,i)=>{ const isLet=s.textContent==='🪽'; s.classList.toggle('on',isLet?!nekdo:(now-(svit[i]||0)<160/r)); });
    raf=requestAnimationFrame(smycka);
  }
  raf=requestAnimationFrame(smycka);
  poUklidu(()=>{cancelAnimationFrame(raf);ro.disconnect();});
  if(TEST) window.__chody=k;
  return w;
}

const WIDGETY={
  chody:chodyWidget,
  tolt:b=>chodyWidget({chody:['krok','klus','cval','tolt','mimochod'],typ:'island',barva:'palomino',sklenice:true,start:'stuj',nadpis:'Sklenice na sedle',napoveda:'Zkus klus, pak tölt. Kdy se voda vylévá?'}),

  evoluce(){
    const w=h(`<section class="wg evo"><h2>Jak rostl koňský rod</h2><p class="napoveda">Klepni na obdobíčko. Vedle stojíš ty (130 cm).</p>
      <div class="lajna tlacitka"></div><div class="evoScena"><div class="pole"></div><div><div class="prsty"></div><p class="popis" style="font-weight:700;margin:8px 0 0"></p></div></div></section>`);
    const laj=$('.lajna',w), pole=$('.pole',w), prsty=$('.prsty',w), popis=$('.popis',w);
    const vzhled=[{typ:'hribe',barva:{srst:'#7d5a38',hriva:'#3f2b18',kopyta:'#3f2b18'}},{typ:'hribe',barva:{srst:'#8d6a42',hriva:'#433018'}},{typ:'prevalsky',barva:{srst:'#a07a48',hriva:'#3a2814',chraps:'#e8d6b0'}},{typ:'prevalsky',barva:'prevalsky'},{typ:'kun',barva:'hnedak'}];
    function noha(n){ /* schéma prstů */
      let s='<svg viewBox="0 0 90 110">';
      if(n===1){ s+='<rect x="38" y="6" width="14" height="66" rx="7" fill="#e9dcc4"/><rect x="36" y="70" width="18" height="16" rx="6" fill="#e9dcc4"/><path d="M28 88 L62 88 L68 106 L22 106Z" fill="#4a3a30"/>'; }
      else { const sp=n===4?16:20; for(let i=0;i<n;i++){ const x=45+(i-(n-1)/2)*sp, st=n===4&&i===0; const l=(i===Math.floor(n/2)||(n===4&&i===2))?92:72; s+=`<rect x="${x-6}" y="${st?30:6}" width="12" height="${st?l-30:l}" rx="6" fill="#e9dcc4"/><ellipse cx="${x}" cy="${(st?0:6)+l+4}" rx="8" ry="6" fill="#4a3a30"/>`; } }
      return s+'</svg>';
    }
    function ukaz(i){
      const e=EVOLUCE[i]; $$('.tl',laj).forEach((t,j)=>t.classList.toggle('on',i===j));
      pole.innerHTML='';
      const H=pole.clientHeight||240, Wp=pole.clientWidth||300, pxcm=Math.min((H-24)/170,(Wp-34)/383);
      /* dítě */
      const dite=`<svg viewBox="0 0 60 130" style="left:10px;height:${130*pxcm}px"><circle cx="30" cy="14" r="12" fill="#f3c9a5"/><path d="M14 10 C16 0 44 0 46 12 C40 6 22 6 14 10Z" fill="#7a4a2a"/><rect x="16" y="28" width="28" height="48" rx="12" fill="#e05a9a"/><rect x="18" y="74" width="10" height="54" rx="5" fill="#2f4c80"/><rect x="32" y="74" width="10" height="54" rx="5" fill="#2f4c80"/><rect x="6" y="32" width="9" height="40" rx="4.5" fill="#f3c9a5"/><rect x="45" y="32" width="9" height="40" rx="4.5" fill="#f3c9a5"/></svg>`;
      pole.insertAdjacentHTML('beforeend',dite);
      const kk=Kun.vytvor(Object.assign({stin:false,seed:i+2},vzhled[i]));
      const kh=300-kk.kohoutek; const vys=e.vyska*pxcm/kh*310;
      kk.el.style.height=vys+'px'; kk.el.style.width='auto'; kk.el.style.left=(22+60*pxcm)+'px';
      pole.appendChild(kk.el);
      pole.insertAdjacentHTML('beforeend',`<div style="position:absolute;left:12px;top:8px;font-weight:900;font-size:15px;color:#5a6884">${esc(e.kdy)}</div>`);
      prsty.innerHTML=`<figure>${noha(e.prsty[0])}přední noha: ${e.prsty[0]} ${e.prsty[0]===1?'prst':'prsty'}</figure>`;
      popis.innerHTML=`<b style="font-family:var(--head);font-size:24px">${esc(e.jmeno)}</b><br>${esc(e.p)} <span style="color:var(--muted)">(asi ${e.vyska} cm)</span>`;
    }
    EVOLUCE.forEach((e,i)=>{const t=h(`<button class="tl">${esc(e.jmeno.split(' ')[0])}</button>`);t.onclick=()=>ukaz(i);laj.appendChild(t);});
    requestAnimationFrame(()=>ukaz(0));
    return w;
  },

  anatomie(){
    const w=h(`<section class="wg"><h2>Koňské tělo</h2><p class="napoveda">Klepni na kolečka a dozvíš se, co je co.</p>
      <div class="tlacitka" style="justify-content:flex-start;margin-bottom:6px"><button class="tl on" data-m="u">👀 Prohlížet</button><button class="tl" data-m="z">🎯 Zkouška</button></div>
      <div class="anat"></div><div class="bublina"><b>Klepni na kolečko</b>Každé kolečko je jedna část koňského těla.</div></section>`);
    const an=$('.anat',w), bub=$('.bublina',w);
    const kk=Kun.vytvor({barva:'ryzak',odznak:'',seed:4}); an.appendChild(kk.el);
    const N=kk.nohy, poz=Object.assign({},...ANATOMIE.map(a=>({[a.k]:[a.x,a.y]})));
    poz.koleno=N.LF.J; poz.hlezno=N.LH.J; poz.spenka=[(N.LF.F[0]+N.LF.C[0])/2,(N.LF.F[1]+N.LF.C[1])/2]; poz.kopyto=[N.LF.C[0]+3,N.LF.C[1]+7];
    poz.kastanek=[N.LF.root[0]+(N.LF.J[0]-N.LF.root[0])*.72-2,N.LF.root[1]+(N.LF.J[1]-N.LF.root[1])*.72];
    let rezim='u', cil=null, body=0, kola=0;
    const bodyEl={};
    ANATOMIE.forEach((a,i)=>{const p=poz[a.k];const b=h(`<button class="bod" aria-label="${esc(a.jmeno)}">${i+1}</button>`);b.style.left=(p[0]/420*100)+'%';b.style.top=(p[1]/310*100)+'%';
      b.onclick=()=>klik(a,b);an.appendChild(b);bodyEl[a.k]=b;});
    function klik(a,b){
      if(rezim==='u'){ b.classList.add('videno'); bub.innerHTML=`<b>${esc(a.jmeno)}</b>${esc(a.p)}`; Snd.cvak(); rekniTiche(a.jmeno+'. '+a.p); return; }
      if(!cil) return;
      if(a.k===cil.k){ body++; Snd.dobre(); b.classList.add('videno'); bub.innerHTML=`<b>✅ Ano, to je ${esc(a.jmeno.toLowerCase())}!</b>${esc(a.p)}`; setTimeout(dalsi,1300); }
      else { Snd.spatne(); bub.innerHTML=`<b>Kdepak, tohle je ${esc(a.jmeno.toLowerCase())}.</b>Zkus to znovu – kde je <b>${esc(cil.jmeno.toLowerCase())}</b>?`; }
    }
    let poradi=[];
    function dalsi(){
      kola++; $$('.bod',an).forEach(b=>b.classList.remove('videno','cil'));
      if(kola>8){ bub.innerHTML=`<b>Hotovo! ${body} z 8 napoprvé i napodruhé 🎉</b>Výborně, znáš koňské tělo.`; if(body>=7) Snd.fanfara(); rezim='u'; prepni('u'); return; }
      cil=poradi[kola-1]; bub.innerHTML=`<b>Kde je ${esc(cil.jmeno.toLowerCase())}? (${kola}/8)</b>Klepni na správné kolečko.`;
    }
    function prepni(m){ rezim=m; $$('[data-m]',w).forEach(t=>t.classList.toggle('on',t.dataset.m===m));
      $$('.bod',an).forEach(b=>{b.classList.remove('videno');b.textContent=m==='z'?'?':b.textContent;});
      if(m==='z'){ poradi=vyber(ANATOMIE,8); kola=0; body=0; dalsi(); } else { ANATOMIE.forEach((a,i)=>bodyEl[a.k].textContent=i+1); bub.innerHTML='<b>Klepni na kolečko</b>Každé kolečko je jedna část koňského těla.'; }
    }
    $$('[data-m]',w).forEach(t=>t.onclick=()=>prepni(t.dataset.m));
    return w;
  },

  pohled(){
    const w=h(`<section class="wg pohled"><h2>Kde tě kůň vidí?</h2><p class="napoveda">Klepni kamkoli kolem koně – postavíš se tam.</p>
      <svg viewBox="-200 -200 400 400"></svg><div class="bublina"><b>Kůň shora</b>Žlutá = vidí jedním okem, zelená = vidí oběma očima, šedá = nevidí vůbec.</div></section>`);
    const s=$('svg',w), bub=$('.bublina',w);
    const arc=(a1,a2,r)=>{const p=a=>[Math.sin(a*Math.PI/180)*r,-Math.cos(a*Math.PI/180)*r];const[x1,y1]=p(a1),[x2,y2]=p(a2);return`M0 0 L${x1} ${y1} A${r} ${r} 0 ${(a2-a1)>180?1:0} 1 ${x2} ${y2}Z`;};
    s.innerHTML=`<circle r="195" fill="#f4f8fb"/>
      <path d="${arc(-170,170,190)}" fill="#ffe9a8"/>
      <path d="${arc(-32,32,190)}" fill="#b9e6b4"/>
      <path d="${arc(170,190,190)}" fill="#d5dbe2"/>
      <path d="M-5 -104 L5 -104 L17 -152 L-17 -152Z" fill="#d5dbe2"/>
      <g fill="#a0652f"><ellipse cx="0" cy="40" rx="30" ry="70"/><path d="M-14 -20 C-16 -50 -12 -70 -10 -82 L10 -82 C12 -70 16 -50 14 -20Z"/><ellipse cx="0" cy="-86" rx="12" ry="20"/><path d="M-9 -100 L-12 -114 L-4 -104Z M9 -100 L12 -114 L4 -104Z"/><path d="M-4 108 C-10 130 -6 150 0 160 C6 150 10 130 4 108Z" fill="#5a3418"/></g>
      <circle cx="-11" cy="-92" r="3" fill="#1d130d"/><circle cx="11" cy="-92" r="3" fill="#1d130d"/>
      <text x="0" y="-150" text-anchor="middle" font-size="16" font-weight="800" fill="#2f7a3a">oběma očima</text>
      <text x="-130" y="10" text-anchor="middle" font-size="15" font-weight="800" fill="#a07800">levým okem</text>
      <text x="130" y="10" text-anchor="middle" font-size="15" font-weight="800" fill="#a07800">pravým okem</text>
      <text x="0" y="186" text-anchor="middle" font-size="15" font-weight="800" fill="#6a7686">nevidí</text>
      <g class="ja" style="display:none"><circle r="16" fill="#e05a9a" stroke="#fff" stroke-width="4"/><text y="6" text-anchor="middle" font-size="18">🧒</text></g>`;
    s.addEventListener('pointerdown',e=>{
      const r=s.getBoundingClientRect(); const x=(e.clientX-r.left)/r.width*400-200, y=(e.clientY-r.top)/r.height*400-200;
      const d=Math.hypot(x,y); if(d>195) return;
      const ja=$('.ja',s); ja.style.display=''; ja.setAttribute('transform',`translate(${x} ${y})`);
      let a=Math.atan2(x,-y)*180/Math.PI;
      let txt;
      if(Math.abs(a)>170){ txt=['🙈 Slepé místo!','Kůň tě vůbec nevidí. Kdyby ses tu objevila potichu, mohl by se leknout a kopnout. Vždycky na koně mluv.']; Snd.spatne(); }
      else if(y<-100&&y>-152&&Math.abs(x)<5+(-104-y)*.26){ txt=['🙈 Přímo před nosem','Tady tě kůň nevidí. Proto pamlsek na dlani nehledá očima, ale pysky – a proto musíš mít prsty u sebe.']; Snd.spatne(); }
      else if(Math.abs(a)<=32&&y<-40){ txt=['👀 Vidí tě oběma očima','Tady tě vidí nejlíp a dokáže odhadnout, jak jsi daleko.']; Snd.dobre(); }
      else { txt=['👁️ Vidí tě jedním okem',`Kůň tě vidí ${x<0?'levým':'pravým'} okem. Vidí skoro kolem dokola, i když se pase.`]; Snd.cvak(); }
      bub.innerHTML=`<b>${txt[0]}</b>${txt[1]}`;
    });
    return w;
  },

  spanek(){
    const w=h(`<section class="wg"><h2>Noc ve výběhu</h2><p class="napoveda">Dva koně dřímají vestoje, jeden hlídá. Klepni na koně.</p>
      <div class="scena" style="aspect-ratio:16/8;background:linear-gradient(180deg,#0f1d3d,#28467a 70%,#3d5d8f)"></div><div class="bublina"><b>Pst!</b>Koně spí.</div></section>`);
    const sc=$('.scena',w), bub=$('.bublina',w);
    let hv=''; for(let i=0;i<40;i++) hv+=`<circle cx="${Math.random()*1600}" cy="${Math.random()*420}" r="${Math.random()*2.4+.6}" fill="#fff" opacity="${.4+Math.random()*.6}"/>`;
    sc.insertAdjacentHTML('beforeend',`<svg viewBox="0 0 1600 800" style="position:absolute;inset:0;width:100%;height:100%"><circle cx="1380" cy="120" r="56" fill="#fff6d6"/><circle cx="1404" cy="104" r="50" fill="#1b3060"/>${hv}<path d="M0 620 C300 590 600 610 900 600 C1200 590 1400 610 1600 600 L1600 800 L0 800Z" fill="#e8f0f8"/></svg>`);
    const kone=[{o:{barva:'grosak',oko:'zavrene',usi:'ospale',noha:'odpociva',hlava:''},x:2,s:46,t:'Dřímá vestoje. Zadní noha odpočívá na špičce kopyta.'},
                {o:{barva:'hnedak',oko:'',usi:'vpred'},x:36,s:40,t:'Hlídá! Uši nastražené, oči otevřené. Za chvíli se vystřídají.'},
                {o:{barva:'palomino',typ:'island',oko:'zavrene',usi:'ospale',noha:'odpociva'},x:64,s:38,t:'Islanďan spí vestoje. Má v nohách „zámek“, takže nespadne.'}];
    kone.forEach((q,i)=>{const kk=Kun.vytvor(Object.assign({seed:i+8,stin:true},q.o));const d=h(`<button style="position:absolute;left:${q.x}%;bottom:2%;width:${q.s}%;z-index:${3-i}" aria-label="kůň"></button>`);
      kk.el.style.width='100%';kk.el.style.display='block';d.appendChild(kk.el);
      if(q.o.oko==='zavrene'){ ['Z','z','Z'].forEach((z,j)=>d.insertAdjacentHTML('beforeend',`<span class="zz" style="left:72%;top:${4+j*2}%;font-size:${22+j*6}px;animation-delay:${j}s">${z}</span>`)); }
      d.onclick=()=>{bub.innerHTML=`<b>${i===1?'👀 Hlídač':'😴 Spáč'}</b>${esc(q.t)}`;Snd.cvak();};sc.appendChild(d);});
    return w;
  },

  rec(){
    const w=h(`<section class="wg"><h2>Koňská řeč těla</h2><p class="napoveda">Kůň mluví ušima, očima i ocasem. Vyber náladu.</p><div class="tlacitka volby"></div>
      <div class="rec"><div class="obr"></div><div class="popis"></div></div>
      <p style="text-align:center;margin:10px 0 0"><button class="tl hrat">🎮 Zahraj si „Co ti kůň říká?“</button></p></section>`);
    const vol=$('.volby',w), obr=$('.obr',w), pop=$('.popis',w);
    function ukaz(n){ $$('.tl',vol).forEach(t=>t.classList.toggle('on',t.dataset.k===n.k)); obr.innerHTML=''; const kk=Kun.vytvor(Object.assign({seed:3},n.o)); obr.appendChild(kk.el);
      if(n.o.ocas==='mava'){ kk.krok(0); Kun.animuj(kk); }
      pop.innerHTML=`<b class="rj">${esc(n.jmeno)}</b><p style="margin:4px 0;font-weight:700">${md(n.p)}</p><div class="rada">💡 ${esc(n.rada)}</div>`; }
    NALADY.forEach(n=>{const t=h(`<button class="tl" data-k="${n.k}">${esc(n.jmeno.split(' ')[0])}</button>`);t.onclick=()=>{Snd.cvak();ukaz(n);};vol.appendChild(t);});
    ukaz(NALADY[0]);
    $('.hrat',w).onclick=()=>location.hash='#/hra/nalada';
    return w;
  },

  barvy(){
    const w=h(`<section class="wg"><h2>Koňské barvy</h2><p class="napoveda">Klepni na koně a uvidíš ho zblízka.</p><div class="detail"><div class="obr"></div><div class="txt"></div></div><div class="galerie"></div></section>`);
    const gal=$('.galerie',w), obr=$('.obr',w), txt=$('.txt',w);
    function ukaz(b,el){ $$('.gk',gal).forEach(x=>x.classList.toggle('on',x===el)); obr.innerHTML=''; obr.appendChild(kun(Object.assign({seed:11},b.o)));
      const jm=b.jmeno||Kun.BARVY[b.o.barva].jmeno; txt.innerHTML=`<b class="dj">${esc(jm)}</b><p>${md(b.p)}</p>`; txt.appendChild(tlNahlas(jm+'. '+b.p)); }
    BARVY_INFO.forEach((b,i)=>{const jm=b.jmeno||Kun.BARVY[b.o.barva].jmeno;const d=h(`<button class="gk"><b>${esc(jm)}</b></button>`);d.prepend(kun(Object.assign({stin:false,seed:i+20},b.o)));d.onclick=()=>{Snd.cvak();ukaz(b,d);};gal.appendChild(d);if(i===0)ukaz(b,d);});
    return w;
  },

  odznaky(){
    const w=h(`<section class="wg"><h2>Vyzkoušej odznaky</h2><p class="napoveda">Přidej koni bílé značky.</p>
      <div class="tlacitka hl"><b style="align-self:center">Hlava:</b></div><div class="obr"></div><div class="tlacitka no"><b style="align-self:center">Nohy:</b></div></section>`);
    const o={barva:'ryzak',odznak:'hvezda',ponozky:[0,0,0,0]};
    const obr=$('.obr',w);
    const kresli=()=>{obr.innerHTML='';obr.appendChild(kun(Object.assign({seed:2},o)));};
    [['','žádný'],['hvezda','⭐ hvězda'],['lysina','lysina'],['hvezdaLysina','hvězda a lysina'],['nos','bílý nos']].forEach(([v,n])=>{const t=h(`<button class="tl${o.odznak===v?' on':''}">${n}</button>`);t.onclick=()=>{o.odznak=v;$$('.hl .tl',w).forEach(x=>x.classList.toggle('on',x===t));Snd.cvak();kresli();};$('.hl',w).appendChild(t);});
    [[[0,0,0,0],'žádné'],[[1,1,1,1],'ponožky'],[[2,2,2,2],'punčochy'],[[0,0,1,1],'ponožky jen vzadu'],[[2,0,0,1],'každá jinak']].forEach(([v,n],i)=>{const t=h(`<button class="tl${i===0?' on':''}">${n}</button>`);t.onclick=()=>{o.ponozky=v;$$('.no .tl',w).forEach(x=>x.classList.toggle('on',x===t));Snd.cvak();kresli();};$('.no',w).appendChild(t);});
    kresli(); return w;
  },

  velikost(){
    const rada=[{n:'Falabella',cm:76,o:{barva:'palomino',vzor:'tygr',typ:'kun'}},{n:'Shetlandský pony',cm:100,o:{barva:'tmavyHnedak',typ:'island'}},{n:'Islandský kůň',cm:138,o:{barva:'palomino',typ:'island'}},
      {n:'Arab',cm:150,o:{barva:'belous'}},{n:'Plnokrevník',cm:163,o:{barva:'hnedak',odznak:'hvezda'}},{n:'Kladrubák',cm:170,o:{barva:'belous',typ:'tahoun'}},{n:'Shire',cm:180,o:{barva:'vranik',typ:'tahoun',ponozky:[2,2,2,2],odznak:'lysina'}},{n:'Sampson (rekord)',cm:219,o:{barva:'hnedak',typ:'tahoun',ponozky:[2,2,2,2],odznak:'lysina'}}];
    const w=h(`<section class="wg"><h2>Kdo je největší?</h2><p class="napoveda">Výška koně se měří v kohoutku. Vyber koně a postav se vedle něj.</p>
      <div class="tlacitka vyb" style="margin-bottom:8px"></div><div class="metr"></div><p class="srov" style="font-weight:800;font-size:19px;text-align:center;margin:8px 0 0"></p>
      <div class="ditePanel">🧒 Já měřím: <input type="range" min="90" max="175" value="130"><b class="cm">130 cm</b></div></section>`);
    const m=$('.metr',w), rng=$('input',w), srov=$('.srov',w); let vyb=2;
    const dite=(cm,px)=>`<svg viewBox="0 0 60 130" style="position:absolute;bottom:0;left:44px;height:${cm*px}px;width:auto"><circle cx="30" cy="14" r="12" fill="#f3c9a5"/><path d="M14 10 C16 0 44 0 46 12 C40 6 22 6 14 10Z" fill="#7a4a2a"/><rect x="16" y="28" width="28" height="48" rx="12" fill="#e05a9a"/><rect x="18" y="74" width="10" height="54" rx="5" fill="#2f4c80"/><rect x="32" y="74" width="10" height="54" rx="5" fill="#2f4c80"/><rect x="6" y="32" width="9" height="40" rx="4.5" fill="#f3c9a5"/><rect x="45" y="32" width="9" height="40" rx="4.5" fill="#f3c9a5"/></svg>`;
    function kresli(){
      m.innerHTML=''; const H=m.clientHeight||300, W=m.clientWidth||520;
      const big=Kun.vytvor(Object.assign({stin:false},rada[rada.length-1].o)); const khB=300-big.kohoutek;
      const pxcm=Math.min((H-24)/272,(W-130)/(219*420/khB));
      for(let c=50;c<=200;c+=50) m.insertAdjacentHTML('beforeend',`<div class="cara" style="bottom:${c*pxcm}px">${c} cm</div>`);
      const ja=+rng.value, q=rada[vyb];
      m.insertAdjacentHTML('beforeend',dite(ja,pxcm));
      const kk=Kun.vytvor(Object.assign({stin:true,seed:vyb+30},q.o)); const kh=300-kk.kohoutek; const vys=q.cm*pxcm/kh*310;
      const x0=54+60/130*ja*pxcm;
      kk.el.style.cssText=`position:absolute;bottom:${-10/310*vys}px;left:${x0}px;height:${vys}px;width:auto;max-width:none`;
      m.appendChild(kk.el);
      m.insertAdjacentHTML('beforeend',`<div style="position:absolute;left:${x0}px;bottom:${q.cm*pxcm}px;width:${vys*420/310*0.62}px;border-top:3px solid #e0454d"></div><div style="position:absolute;left:${x0+6+vys*420/310*0.62}px;bottom:${q.cm*pxcm-12}px;font-weight:900;color:#e0454d;font-size:15px">${q.cm} cm</div>`);
      const roz=q.cm-ja;
      srov.innerHTML=`<b>${esc(q.n)}</b>: ${roz>0?`kohoutek je o <b>${roz} cm výš</b> než tvoje hlava.`:roz<0?`je o <b>${-roz} cm menší</b> než ty!`:'je přesně stejně velký jako ty!'}`;
    }
    rada.forEach((q,i)=>{const t=h(`<button class="tl${i===vyb?' on':''}">${esc(q.n)}</button>`);t.onclick=()=>{vyb=i;$$('.vyb .tl',w).forEach(x=>x.classList.toggle('on',x===t));Snd.cvak();kresli();};$('.vyb',w).appendChild(t);});
    rng.oninput=()=>{$('.cm',w).textContent=rng.value+' cm';kresli();};
    requestAnimationFrame(kresli); const ro=new ResizeObserver(()=>kresli()); ro.observe(m); poUklidu(()=>ro.disconnect());
    return w;
  },

  plemena(){
    const w=h(`<section class="wg"><h2>Galerie plemen</h2><p class="napoveda">Klepni na koně a dozvíš se víc.</p><div class="filtr"></div><div class="plGal"></div></section>`);
    const f=$('.filtr',w), g=$('.plGal',w);
    const FIL=[['vse','Všechna',()=>true],['cz','🇨🇿 Česká',p=>p.ceske],['male','Malí',p=>p.vyskaCm<146],['velci','Velcí',p=>p.vyskaCm>=160]];
    function ukaz(id){ $$('.tl',f).forEach(t=>t.classList.toggle('on',t.dataset.f===id)); g.innerHTML=''; const fn=FIL.find(x=>x[0]===id)[2];
      PLEMENA.filter(fn).forEach(p=>{const fo=FOTO[p.foto];const c=h(`<button class="pl"><img loading="lazy" src="${esc(fo?fo.m:'')}" alt="${esc(p.jmeno)}"><div class="t"><b>${esc(p.jmeno)}${p.ceske?'<span class="cz">CZ</span>':''}</b><small>${p.vlajka} ${esc(p.zeme)} · ${esc(p.vyska)}</small></div></button>`);c.onclick=()=>detailPlemene(p);g.appendChild(c);}); }
    FIL.forEach(([id,n])=>{const t=h(`<button class="tl" data-f="${id}">${n}</button>`);t.onclick=()=>ukaz(id);f.appendChild(t);});
    ukaz('vse'); return w;
  },

  snih(){
    const w=h(`<section class="wg"><h2>Sníh na hřbetě</h2><p class="napoveda">Islandský kůň v zimní srsti. Venku mrzne, ale jemu je teplo.</p>
      <div class="scena" style="aspect-ratio:420/310;background:linear-gradient(180deg,#c7dcee,#eef6fc 75%)"><canvas></canvas></div>
      <div class="cisla"><div class="c"><b class="cn">−10 °C</b><span>venku</span></div><div class="c"><b class="cn">38 °C</b><span>uvnitř koně</span></div><div class="c"><b class="cn">❄️ netaje</b><span>sníh na hřbetě – srst nepouští teplo ven</span></div></div></section>`);
    const sc=$('.scena',w), cv=$('canvas',sc), ctx=cv.getContext('2d');
    const kk=Kun.vytvor({barva:'hnedak',typ:'island',snih:true,usi:'stranou',seed:9}); sc.appendChild(kk.el);
    const vl=[];for(let i=0;i<70;i++)vl.push({x:Math.random()*420,y:Math.random()*310,r:1+Math.random()*2.5,v:20+Math.random()*30});
    let raf=0,last=0;
    function vel(){const r=sc.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);cv.width=r.width*d;cv.height=r.height*d;ctx.setTransform(d*r.width/420,0,0,d*r.width/420,0,0);}
    vel();const ro=new ResizeObserver(vel);ro.observe(sc);
    function s(t){const dt=Math.min(.05,(t-(last||t))/1000);last=t;ctx.clearRect(0,0,420,330);ctx.fillStyle='#fff';ctx.fillRect(0,296,420,40);
      for(const v of vl){v.y+=v.v*dt;v.x+=Math.sin(t/900+v.r)*.2;if(v.y>300){v.y=-5;v.x=Math.random()*420;}ctx.beginPath();ctx.arc(v.x,v.y,v.r,0,6.283);ctx.fill();}
      raf=requestAnimationFrame(s);}
    raf=requestAnimationFrame(s); poUklidu(()=>{cancelAnimationFrame(raf);ro.disconnect();});
    sc.style.position='relative'; cv.style.zIndex=3; cv.style.pointerEvents='none';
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
    if(q.kun){ const kk=Kun.vytvor(Object.assign({seed:i+1},q.kun)); obr.appendChild(kk.el); if(q.kun.ocas==='mava'){Kun.animuj(kk);} }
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
window.__app={route,store,HRY_IMPL,kvizMotor,oslava,udelRozetu,maRozetu,h,$,$$,Snd,esc,md,zamichej,vyber,kun,rozetaSvg,fotoHtml,poUklidu,rekni,tlNahlas,uloz,TEST};
})();
