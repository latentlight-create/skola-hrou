/* Příběh chleba – typy úloh. Každá úloha dostane krok k a kartu c; když je hotovo, zavolá hotovo(). */
'use strict';
const O2='#3b2716';
const obrazky=()=>typeof OBRAZY!=='undefined'?OBRAZY:{};
/* obrázek podle zápisu 'foto:klíč|ik:klíč|pec:klíč|skl:klíč|scena:3|emo:🥕' – vezme první, který existuje */
function obrHTML(spec,trida='vObr'){ if(!spec) return '';
  for(const s of spec.split('|')){ const i=s.indexOf(':'), t=s.slice(0,i), key=s.slice(i+1);
    if(t==='foto'&&obrazky()[key]) return trida==='raw'?`<img src="${obrazky()[key].th}" alt="">`:`<div class="${trida}">${fotoHTML(key)}<small>${esc(obrazky()[key].t)}</small></div>`;
    const svg=t==='ik'&&K.I[key]?K.ik(key):t==='pec'&&K.P[key]?K.pecivo(key):t==='skl'?K.sklenice(key):t==='scena'?K.scena[key](true):t==='mys'?K.mys(key||'ok'):t==='emo'?`<span class="emo">${key}</span>`:'';
    if(svg) return trida==='raw'?svg:`<div class="${trida==='vObr'?'vKr':trida}">${svg}</div>`; }
  return ''; }
function moznosti(c,sel,k,okText){ c.querySelectorAll(sel).forEach(b=>b.addEventListener('click',()=>{ if(st.done||b.disabled) return;
  if(b.textContent===okText){ c.querySelectorAll(sel).forEach(x=>{ x.disabled=true; if(x===b) x.classList.add('spravne'); }); jiskry(b,12); hotovo(k.proc?esc(k.proc):''); }
  else { b.disabled=true; shake(b); chyba(k.zle&&k.zle[b.textContent]?esc(k.zle[b.textContent]):k.text?'Ještě ne. Přečti si to ještě jednou.':'Ještě ne. Zkus jinou odpověď.'); } })); }
const optsHTML=(opts)=>`<div class="opts${opts.some(o=>o.length>24)?' jeden':''}" style="--n:${opts.length}">${opts.map(o=>`<button class="opt">${esc(o)}</button>`).join('')}</div>`;

/* ---------- výklad + otázka ---------- */
R.quiz=(k,c)=>{
  const opts=shuffle([k.ok,...k.ne]);
  const info=k.text?`<div class="vyklad">${obrHTML(k.obr)}<div><p>${k.text}</p><div style="margin-top:8px">${POSLECH(k.text)}</div></div></div>`:'';
  c.innerHTML=`${info}<div class="ukol otq"><small>${k.text?'Přečti si to a odpověz':'Vyber správnou odpověď'}</small>${esc(k.q)}</div>${!k.text&&k.obr?`<div class="srObr">${obrHTML(k.obr,'raw')}</div>`:''}${optsHTML(opts)}${FOOT}`;
  moznosti(c,'.opt',k,k.ok);
};

/* ---------- komiks: příběh chleba ---------- */
R.pribeh=(k,c)=>{
  const opts=shuffle([k.ok,...k.ne]);
  c.innerHTML=`<div class="panel"><span class="cislo">${k.n}</span>${K.scena[k.n]()}</div>
    <div class="pText"><p>${k.text}</p>${POSLECH(k.text)}</div>
    <div class="ukol otq"><small>Otázka k obrázku</small>${esc(k.q)}</div>${optsHTML(opts)}${FOOT}`;
  if(k.n===1){ const kone=K.osadKone(c.querySelector('.panel svg'),!DEMO); cleanupFn=()=>kone.forEach(x=>Kun.zastav(x)); }
  moznosti(c,'.opt',k,k.ok);
};

/* ---------- série rychlých otázek ---------- */
R.serie=(k,c)=>{
  const items=k.nahodne?shuffle(k.items):k.items, N=items.length, ja=st; let i=0, lock=false;
  c.innerHTML=`<div class="ukol">${k.zadani}${k.pod?`<small>${k.pod}</small>`:''}</div>
    <div class="srTop"><span class="pocit" id="srN"></span><div class="srBar"><i id="srBar"></i></div></div>
    <div class="srQ" id="srQ"></div><div id="srO"></div>${FOOT}`;
  const BARVY=['#2f7fc1','#8a4b1f','#4f9a34','#c0392b'];
  const ukaz=()=>{ const it=items[i]; lock=false;
    const Q=$('#srQ'); Q.innerHTML=`${it.obr?`<div class="srObr">${obrHTML(it.obr,'raw')}</div>`:''}<span>${esc(it.q)}</span>`; Q.classList.toggle('dlouha',it.q.length>30);
    Q.classList.remove('pop'); void Q.offsetWidth; Q.classList.add('pop');
    $('#srN').textContent=`${i+1} / ${N}`; $('#srBar').style.width=(i/N*100)+'%';
    const opts=k.fix?(it.opts||k.opts):shuffle(it.opts||k.opts), dl=opts.some(o=>o.length>20);
    $('#srO').innerHTML=`<div class="srOpts${dl?' dlouhe':''}">${opts.map((o,j)=>`<button class="sro" data-o="${esc(o)}" style="--k:${(k.barvy||BARVY)[j%4]}">${esc(o)}</button>`).join('')}</div>`;
    $$('#srO button').forEach(b=>b.addEventListener('click',()=>{ if(st!==ja||st.done||lock||b.disabled) return; const o=b.dataset.o;
      if(o===it.ok){ lock=true; b.classList.add('spravne'); jiskry(b,8); Snd.ok(); fb('✓ '+esc(it.proc||''),'good'); i++; $('#srBar').style.width=(i/N*100)+'%';
        setTimeout(()=>{ if(!ziva(ja,k)) return; if(i>=N) hotovo(esc(k.konec||'Celá série je hotová!')); else { fb(''); ukaz(); } },1100); }
      else { b.disabled=true; shake(b); chyba('Ještě ne – '+esc(it.proc||'zkus to znovu.')); } })); };
  ukaz();
};

/* ---------- seřaď obrázky ---------- */
R.poradi=(k,c)=>{
  let dal=1; const N=k.items.length;
  c.innerHTML=`<div class="ukol">${k.zadani}<small>${k.pod}</small></div>
    <div class="porGrid">${shuffle(k.items).map(it=>`<button class="porK" data-n="${it.n}">${it.obr?obrHTML(it.obr,'raw'):K.scena[it.n](true)}<span>${esc(it.t)}</span></button>`).join('')}</div>${FOOT}`;
  fb(`Co bylo <b>první</b>? Ťukni na obrázek.`);
  c.querySelectorAll('.porK').forEach(b=>b.addEventListener('click',()=>{ if(st.done||b.classList.contains('hot')) return; const n=+b.dataset.n;
    if(n===dal){ b.classList.add('hot'); b.insertAdjacentHTML('beforeend',`<span class="pc">${dal}</span>`); Snd.ok(); jiskry(b,8); dal++;
      if(dal>N) hotovo(esc(k.konec)); else fb(`✓ Správně! A co přišlo jako <b>${dal}.</b>?`,'good'); }
    else { shake(b); chyba(`To přijde až později. Co se děje jako <b>${dal}.</b>?`); } }));
};

/* ---------- košíky: roztřiď věci ---------- */
R.kosiky=(k,c)=>{
  const items=shuffle(k.items), N=items.length, ja=st; let i=0, lock=false;
  c.innerHTML=`<div class="ukol">${k.zadani}${k.pod?`<small>${k.pod}</small>`:''}</div>
    <div class="srTop"><span class="pocit" id="srN"></span><div class="srBar"><i id="srBar"></i></div></div>
    <div class="kosItem" id="kItem"></div>
    <div class="kosiky" style="--n:${k.kose.length}">${k.kose.map(s=>`<button class="kos" data-k="${s.id}" style="--k:${s.barva}"><b>${s.t}</b><small>${s.pod||''}</small><span class="vKosi"></span></button>`).join('')}</div>${FOOT}`;
  const ukaz=()=>{ const it=items[i]; lock=false; const e=$('#kItem');
    e.innerHTML=`${obrHTML(it.obr,'raw')}<b>${esc(it.t)}</b>`; e.classList.remove('pop'); void e.offsetWidth; e.classList.add('pop');
    $('#srN').textContent=`${i+1} / ${N}`; $('#srBar').style.width=(i/N*100)+'%'; };
  c.querySelectorAll('.kos').forEach(b=>b.addEventListener('click',()=>{ if(!ziva(ja,k)||lock) return; const it=items[i];
    if(b.dataset.k===it.kos){ lock=true; Snd.ok(); jiskry(b,8); b.querySelector('.vKosi').insertAdjacentHTML('beforeend',`<span>${obrHTML(it.obr,'raw')}</span>`); fb('✓ '+esc(it.proc||`${it.t} – ano!`),'good'); i++; $('#srBar').style.width=(i/N*100)+'%';
      setTimeout(()=>{ if(!ziva(ja,k)) return; if(i>=N) hotovo(esc(k.konec)); else { fb(''); ukaz(); } },900); }
    else { shake(b); chyba(esc(it.proc||'Patří to jinam.')); } }));
  ukaz();
};

/* ---------- najdi ve scéně ---------- */
R.najdi=(k,c)=>{
  const items=shuffle(k.items), N=items.length, ja=st; let i=0, lock=false;
  c.innerHTML=`<div class="ukol">${k.zadani}<small>${k.pod}</small></div>
    <div class="hledej">Najdi: <span class="co" id="nCo"></span><span class="pocet" id="nN"></span></div>
    <div class="najdiW">${K[k.svg]()}</div><div class="popisky" id="pop"></div>${FOOT}`;
  const ukaz=()=>{ lock=false; $('#nCo').textContent=items[i].t; $('#nN').textContent=`${i+1} / ${N}`; };
  c.querySelector('.najdiW svg').addEventListener('click',e=>{ const g=e.target.closest('.hs'); if(!g||!ziva(ja,k)||lock) return; const w=g.dataset.w, it=items[i];
    if(w===it.w){ lock=true; g.classList.add('nalez'); Snd.ok(); jiskry(g,10); $('#pop').insertAdjacentHTML('beforeend',`<span>✓ ${esc(it.t)}</span>`); fb('✓ '+esc(it.proc),'good'); i++;
      setTimeout(()=>{ if(!ziva(ja,k)) return; if(i>=N) hotovo(esc(k.konec)); else { fb(''); ukaz(); } },1000); }
    else if(!g.classList.contains('nalez')){ g.classList.add('zle'); setTimeout(()=>g.classList.remove('zle'),700); const j=k.jm[w]; chyba(j?`To je ${esc(j)}. Hledej <b>${esc(it.t)}</b>.`:`Tady ${esc(it.t)} není.`); } });
  ukaz();
};

/* ---------- vymlať zrna z klasů ---------- */
R.mlat=(k,c)=>{
  const POS=[[110,250],[230,270],[350,245],[470,268],[590,250]], NUT=3; const tuk=POS.map(()=>0); let zrn=0, ja=st;
  const klas=(j,n)=>{ const [x,y]=POS[j]; const plne=NUT-n; return `<g class="klasG" data-j="${j}" transform="translate(${x} ${y}) rotate(-70)" style="cursor:pointer">
      <rect x="-20" y="-110" width="40" height="190" fill="transparent"/>
      <path d="M0 80 L0 -40" stroke="#c49a3a" stroke-width="5" stroke-linecap="round"/>
      ${Array.from({length:7},(_,i)=>{ const vid=i<plne*2.4; return `<ellipse cx="-7" cy="${-46-i*10}" rx="7" ry="10" fill="${vid?'#eab94f':'#f3e3b0'}" stroke="${vid?'#a87418':'#d8c48a'}" stroke-width="1.6" transform="rotate(-22 -7 ${-46-i*10})"/><ellipse cx="7" cy="${-41-i*10}" rx="7" ry="10" fill="${vid?'#eab94f':'#f3e3b0'}" stroke="${vid?'#a87418':'#d8c48a'}" stroke-width="1.6" transform="rotate(22 7 ${-41-i*10})"/>`; }).join('')}</g>`; };
  c.innerHTML=`<div class="ukol">${k.zadani}<small>${k.pod}</small></div>
    <div class="hra"><svg viewBox="0 0 700 400" id="mlatSvg"><rect width="700" height="400" fill="#e9d3a4"/><g stroke="#cdb27a" stroke-width="3">${Array.from({length:8},(_,i)=>`<path d="M0 ${60+i*46} L700 ${48+i*46}"/>`).join('')}</g>
      <g id="hromada" transform="translate(590 360)"></g><g id="klasy">${POS.map((_,j)=>klas(j,0)).join('')}</g>
      <g id="cep" transform="translate(350 120)" style="pointer-events:none"><svg x="-60" y="-50" width="150" height="120" viewBox="0 0 100 80">${K.I.cepy()}</svg></g></svg></div>
    <div class="stav"><span id="mN">Zrníček: 0</span></div><div class="ovladani" id="mOv"></div>${FOOT}`;
  const svg=$('#mlatSvg'), hrom=$('#hromada'), cep=$('#cep');
  const pridejZrna=(x,y,n)=>{ for(let q=0;q<n;q++){ const e=document.createElementNS('http://www.w3.org/2000/svg','ellipse'); const tx=(Math.random()-.5)*90, ty=-(Math.random()*40); e.setAttribute('cx',r(tx)); e.setAttribute('cy',r(ty-zrn*.18)); e.setAttribute('rx','5'); e.setAttribute('ry','3.5'); e.setAttribute('fill','#e0aa48'); e.setAttribute('stroke','#9a6a1a'); e.setAttribute('stroke-width','1'); hrom.appendChild(e);
      if(e.animate) e.animate([{transform:`translate(${x-590-tx}px,${y-360-ty}px)`},{transform:'translate(0,0)'}],{duration:500+Math.random()*300,easing:'cubic-bezier(.3,.6,.4,1)'}); } };
  const r=v=>Math.round(v*10)/10;
  svg.addEventListener('pointerdown',e=>{ const g=e.target.closest('.klasG'); if(!g||!ziva(ja,k)) return; e.preventDefault(); const j=+g.dataset.j; if(tuk[j]>=NUT){ fb('Tenhle klas už je prázdný – zbyla jen sláma. Mlať jiný!'); return; }
    tuk[j]++; const [x,y]=POS[j]; cep.setAttribute('transform',`translate(${x+20} ${y-110})`); if(cep.animate) cep.animate([{transform:`translate(${x+20}px,${y-150}px) rotate(-20deg)`},{transform:`translate(${x+20}px,${y-110}px) rotate(0)`}],{duration:180});
    Snd.bouch(); setTimeout(()=>Snd.zrnka(),80); const nove=8; zrn+=nove; pridejZrna(x,y-60,nove); g.outerHTML=klas(j,tuk[j]); $('#mN').textContent=`Zrníček: ${zrn}`;
    const zbyva=tuk.reduce((a,t)=>a+(NUT-t),0);
    if(zbyva===0){ fb('Všechny klasy jsou vymlácené! Zbyla jen <b>sláma</b> a hromádka zrní.','good'); $('#mOv').innerHTML=`<button class="velka" id="doPytle">Nasyp zrní do pytle a vez ho do mlýna</button>`;
      $('#doPytle').addEventListener('click',()=>{ if(!ziva(ja,k)) return; Snd.zrnka(); hrom.innerHTML=`<svg x="-60" y="-100" width="120" height="96" viewBox="0 0 100 80">${K.I.psenicna().replace('MOUKA','ZRNÍ')}</svg>`; $('#mOv').innerHTML=''; hotovo(esc(k.konec)); }); }
    else fb(`Bum! Ze klasu vypadala zrnka. Ještě ${zbyva}× mlátit.`); });
};

/* ---------- vodní mlýn v řezu ---------- */
R.mlyn=(k,c)=>{
  let faze=0, ja=st, t0=0, raf=0; cleanupFn=()=>cancelAnimationFrame(raf);
  c.innerHTML=`<div class="ukol">${k.zadani}<small>${k.pod}</small></div>
    <div class="hra"><svg viewBox="0 0 760 420" id="mSvg">
      <rect width="760" height="420" fill="#cfe8f7"/><rect x="330" y="40" width="430" height="380" fill="#f3e2c0" stroke="${O2}" stroke-width="3"/>
      <path d="M330 40 L545 -10 L760 40" fill="#b5462e" stroke="${O2}" stroke-width="3"/>
      <rect y="360" width="330" height="60" fill="#4fa3dc"/>
      <path d="M0 52 L220 76 L220 92 L0 68Z" fill="#8a5a2e" stroke="${O2}" stroke-width="3"/>
      <path id="mVoda" d="M0 58 L214 82" stroke="#4fa3dc" stroke-width="8" opacity="0"/>
      <g id="stavidlo"><rect x="196" y="40" width="16" height="56" fill="#6b3f1f" stroke="${O2}" stroke-width="2.4"/><rect x="188" y="34" width="32" height="10" rx="3" fill="#a87442" stroke="${O2}" stroke-width="2"/></g>
      <path id="mPad" d="M214 92 C222 120 220 140 220 170" fill="none" stroke="#6fb8e8" stroke-width="16" opacity="0" class="tece"/>
      <g transform="translate(220 230)"><g id="mKolo">${(()=>{ const r=120; return `<circle r="${r}" fill="none" stroke="${O2}" stroke-width="14"/><circle r="${r}" fill="none" stroke="#8a5a2e" stroke-width="9"/>${Array.from({length:8},(_,i)=>`<path d="M0 0 L0 ${-r}" stroke="${O2}" stroke-width="9" transform="rotate(${i*45})"/><path d="M0 0 L0 ${-r}" stroke="#a87442" stroke-width="5" transform="rotate(${i*45})"/>`).join('')}${Array.from({length:16},(_,i)=>`<rect x="-8" y="${-r-12}" width="16" height="22" fill="#9c6a38" stroke="${O2}" stroke-width="2" transform="rotate(${i*22.5})"/>`).join('')}<circle r="18" fill="#5a4a3a" stroke="${O2}" stroke-width="3"/>`; })()}</g></g>
      <path d="M220 230 L520 230" stroke="${O2}" stroke-width="10"/><path d="M220 230 L520 230" stroke="#7f8c8d" stroke-width="6"/>
      <g transform="translate(560 90)"><path d="M-60 0 L60 0 L18 60 L-18 60Z" fill="#c99858" stroke="${O2}" stroke-width="3" stroke-linejoin="round"/><path id="mZrni" d="M-56 4 L56 4 L18 58 L-18 58Z" fill="#e0aa48" opacity="0"/><text x="0" y="-10" text-anchor="middle" font-family="Nunito,Arial,sans-serif" font-weight="900" font-size="18" fill="${O2}">násypka</text></g>
      <path d="M560 150 L560 186" stroke="#e0aa48" stroke-width="10" id="mTokZ" opacity="0" class="tece"/>
      <g transform="translate(560 214)"><rect x="-90" y="-28" width="180" height="26" rx="6" fill="#a8a29a" stroke="${O2}" stroke-width="3"/><g id="mKamen"><rect x="-90" y="2" width="180" height="26" rx="6" fill="#bdb6ab" stroke="${O2}" stroke-width="3"/><path id="mRyha" d="M-80 15 L-40 15" stroke="#8a8378" stroke-width="4"/></g><text x="0" y="56" text-anchor="middle" font-family="Nunito,Arial,sans-serif" font-weight="900" font-size="17" fill="${O2}">mlýnské kameny</text></g>
      <path d="M560 244 L560 300" stroke="#fbf8f1" stroke-width="12" id="mTokM" opacity="0" class="tece"/>
      <g transform="translate(560 380)"><path d="M-50 0 C-58 -40 -54 -70 -40 -84 L40 -84 C54 -70 58 -40 50 0Z" fill="#f4ecda" stroke="${O2}" stroke-width="3"/><clipPath id="mPytelClip"><path d="M-50 0 C-58 -40 -54 -70 -40 -84 L40 -84 C54 -70 58 -40 50 0Z"/></clipPath><rect id="mPlneni" x="-60" y="0" width="120" height="0" fill="#fffdf7" clip-path="url(#mPytelClip)"/><path d="M-50 0 C-58 -40 -54 -70 -40 -84 L40 -84 C54 -70 58 -40 50 0Z" fill="none" stroke="${O2}" stroke-width="3"/><text x="0" y="-30" text-anchor="middle" font-family="Nunito,Arial,sans-serif" font-weight="900" font-size="16" fill="#8a6a42">MOUKA</text></g>
    </svg></div>
    <div class="ovladani" id="mOv"></div>${FOOT}`;
  const ov=$('#mOv'), kolo=$('#mKolo'), kamen=$('#mKamen');
  const krokUI=()=>{ if(faze===0){ ov.innerHTML=`<button class="velka" id="mB">1. Nasyp zrní do násypky</button>`; fb('Mlynář nejdřív nasype <b>zrní</b> nahoru do násypky.'); }
    else if(faze===1){ ov.innerHTML=`<button class="velka modra" id="mB">2. Zvedni stavidlo – pusť vodu na kolo</button>`; fb('Zrní je v násypce. Teď pusť <b>vodu</b> – ta mlýn pohání!'); }
    $('#mB').addEventListener('click',akce); };
  const akce=()=>{ if(!ziva(ja,k)) return;
    if(faze===0){ faze=1; Snd.zrnka(); $('#mZrni').setAttribute('opacity','1'); krokUI(); return; }
    if(faze===1){ faze=2; ov.innerHTML=''; Snd.voda(); $('#stavidlo').setAttribute('transform','translate(0 -30)'); $('#mVoda').setAttribute('opacity','1'); $('#mPad').setAttribute('opacity','.9'); $('#mTokZ').setAttribute('opacity','1'); $('#mTokM').setAttribute('opacity','1');
      fb('Voda točí mlýnským <b>kolem</b>, kolo otáčí <b>mlýnským kamenem</b> a kameny drtí zrno na <b>mouku</b>…'); t0=performance.now(); raf=requestAnimationFrame(tik); } };
  const tik=t=>{ if(!ziva(ja,k)) return; const s=(t-t0)/1000, p=Math.min(1,s/(DEMO?0.01:4.5));
    kolo.setAttribute('transform',`rotate(${s*60})`); $('#mRyha').setAttribute('d',`M${-80+((s*120)%160)} 15 L${-40+((s*120)%160)} 15`);
    $('#mPlneni').setAttribute('y',String(-84*p)); $('#mPlneni').setAttribute('height',String(84*p)); if(Math.random()<.05) Snd.zrnka();
    if(p>=1){ ['mTokZ','mTokM'].forEach(id=>$('#'+id).setAttribute('opacity','0')); hotovo(esc(k.konec)); return; }
    raf=requestAnimationFrame(tik); };
  krokUI();
};

/* ---------- seřaď mouky podle hrubosti ---------- */
R.hrubost=(k,c)=>{
  const PORADI=['hladka','polohruba','hruba']; let dal=0;
  c.innerHTML=`<div class="ukol">${k.zadani}<small>${k.pod}</small></div>
    <div class="hrubost">${shuffle(PORADI).map(t=>`<button class="sklen" data-t="${t}">${K.sklenice(t)}<b>${K.MOUKY[t].jm}</b><span class="lupaT">pod lupou</span></button>`).join('')}</div>${FOOT}`;
  fb('Která mouka je <b>nejjemnější</b>? Podívej se do lupy.');
  c.querySelectorAll('.sklen').forEach(b=>b.addEventListener('click',()=>{ if(st.done||b.classList.contains('hot')) return;
    if(b.dataset.t===PORADI[dal]){ b.classList.add('hot'); b.insertAdjacentHTML('beforeend',`<span class="pc">${dal+1}</span>`); Snd.ok(); jiskry(b,8); dal++;
      if(dal>=3) hotovo(esc(k.konec)); else fb(dal===1?'✓ Hladká mouka je jemná jako pudr. A která je další?':'✓ Polohrubá je mezi nimi. A nakonec?','good'); }
    else { shake(b); chyba(dal===0?'Ta má ještě větší zrníčka. Hledej mouku jemnou jako pudr.':'Ještě ne – podívej se do lupy, kde jsou zrníčka menší.'); } }));
};

/* ---------- laboratoř: zkoumej mouku smysly ---------- */
R.smysly=(k,c)=>{
  const SM=[['zrak','👀','zrakem'],['hmat','✋','hmatem'],['cich','👃','čichem'],['sluch','👂','sluchem']], MK=['psenicna','zitna','hruba'];
  const ot=new Set();
  c.innerHTML=`<div class="ukol">${k.zadani}<small>${k.pod}</small></div>
    <div class="lab"><span></span>${MK.map(m=>`<div class="hl" data-m="${m}">${K.sklenice(m==='hruba'?'hruba':m,false)}<span>${SMYSLY_JM[m]}</span></div>`).join('')}
      ${SM.map(([s,e,t])=>`<div class="sm"><span class="e">${e}</span>${t}</div>${MK.map(m=>`<button class="bunka" data-s="${s}" data-m="${m}"><span class="q">?</span></button>`).join('')}`).join('')}</div>${FOOT}`;
  fb('Ťukni na otazníky – vyzkoušej každou mouku všemi smysly.');
  c.querySelectorAll('.bunka').forEach(b=>b.addEventListener('click',()=>{ if(st.done) return; const s=b.dataset.s, m=b.dataset.m, id=s+m;
    if(s==='sluch'){ Snd.tres(m); const h=c.querySelector(`.hl[data-m="${m}"] svg`); h.classList.remove('zatres'); void h.getBoundingClientRect(); h.classList.add('zatres'); } else Snd.tick();
    b.classList.add('ot'); b.innerHTML=esc(SMYSLY[m][s]); ot.add(id);
    if(ot.size>=12) hotovo(esc(k.konec)); else fb(`Vyzkoušeno ${ot.size} z 12.`); }));
};

/* ---------- zadělej těsto v díži ---------- */
R.diz=(k,c)=>{
  const vse=shuffle([...k.dobre.map(d=>({...d,ok:1})),...k.spatne.map(d=>({...d,ok:0}))]), N=k.dobre.length; let n=0;
  c.innerHTML=`<div class="ukol">${k.zadani}<small>${k.pod}</small></div>
    <div class="hra" style="background:#f3e2c0"><svg viewBox="0 0 600 300" id="dSvg"><rect width="600" height="300" fill="#f3e2c0"/><rect y="240" width="600" height="60" fill="#b98a58"/>
      <g transform="translate(300 286)"><path d="M-130 -170 L130 -170 L112 0 L-112 0Z" fill="#b07a44" stroke="${O2}" stroke-width="3" stroke-linejoin="round"/><g stroke="#7d5128" stroke-width="2.6">${[-80,-40,0,40,80].map(x=>`<path d="M${x} -168 L${x*.87} -2"/>`).join('')}</g><path d="M-128 -140 L128 -140 M-116 -40 L116 -40" stroke="#4a4f55" stroke-width="9"/>
      <ellipse cx="0" cy="-170" rx="130" ry="18" fill="#6b4a2a" stroke="${O2}" stroke-width="3"/><g id="dObsah"></g></g></svg></div>
    <div class="stav"><span id="dN">V díži: 0 z ${N}</span></div>
    <div class="suroviny">${vse.map((d,j)=>`<button class="sur" data-j="${j}">${d.ik?K.ik(d.ik):`<span class="emo">${d.emo}</span>`}${esc(d.t)}</button>`).join('')}</div>${FOOT}`;
  const obsah=$('#dObsah'), BARVY={psenicna:'#fbf8f1',zitna:'#cdbb9c',voda:'#8cc8ee',sul:'#ffffff',kmin:'#6b4a2a',kvasek:'#e8d6b0'};
  c.querySelectorAll('.sur').forEach(b=>b.addEventListener('click',()=>{ if(st.done||b.disabled) return; const d=vse[+b.dataset.j];
    if(d.ok){ b.classList.add('pryc'); n++; Snd.zbluk(); jiskry(b,8); $('#dN').textContent=`V díži: ${n} z ${N}`;
      obsah.insertAdjacentHTML('beforeend',`<ellipse cx="${(Math.random()-.5)*120}" cy="${-170+Math.random()*6}" rx="${30+Math.random()*30}" ry="9" fill="${BARVY[d.ik]||'#f6ecd8'}" opacity=".95"/>`);
      fb('✓ '+esc(d.proc),'good');
      if(n>=N){ obsah.innerHTML=`<path d="M-126 -168 C-110 -214 110 -214 126 -168Z" fill="#efe3c8" stroke="${O2}" stroke-width="3"/><g fill="#6b4a2a">${Array.from({length:14},(_,i)=>`<ellipse cx="${-90+i*13}" cy="${-180-(i%3)*6}" rx="3" ry="1.2"/>`).join('')}</g>`; hotovo(esc(k.konec)); } }
    else { b.disabled=true; shake(b); chyba(esc(d.proc)); } }));
};

/* ---------- hnětení ---------- */
R.hnet=(k,c)=>{
  const CIL=12; let n=0, ja=st;
  c.innerHTML=`<div class="ukol">${k.zadani}<small>${k.pod}</small></div>
    <div class="hra" style="background:#d9a86a"><svg viewBox="0 0 600 300" id="hSvg"><rect width="600" height="300" fill="#d9a86a"/><g fill="#fff" opacity=".4">${[[120,60],[460,80],[200,250],[420,240]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="40" ry="8"/>`).join('')}</g>
      <g transform="translate(300 250)"><path id="hTesto" d="" fill="#f6ecd8" stroke="${O2}" stroke-width="4"/></g>
      <g id="hRuce"><circle cx="250" cy="130" r="26" fill="#f1c39b" stroke="${O2}" stroke-width="3"/><circle cx="350" cy="130" r="26" fill="#f1c39b" stroke="${O2}" stroke-width="3"/></g></svg></div>
    <div class="srTop" style="margin-top:12px"><span class="pocit" id="hN">0 / ${CIL}</span><div class="srBar"><i id="hBar"></i></div></div>${FOOT}`;
  const testo=$('#hTesto');
  const tvar=()=>{ const hl=n/CIL, h=110+hl*10, w=170-hl*20; const hrb=(1-hl)*22; let d=`M${-w} 0 `;
    for(let i=0;i<=8;i++){ const x=-w+i*(2*w/8), y=-h*Math.sin(Math.PI*i/8)-(i%2?hrb:-hrb*.3); d+=`L${x.toFixed(1)} ${y.toFixed(1)} `; } d+='Z'; testo.setAttribute('d',d); testo.setAttribute('stroke-linejoin',hl>.6?'round':'miter'); };
  tvar(); fb('Ťukej a hněť těsto, dokud nebude hladké a pružné.');
  $('#hSvg').addEventListener('pointerdown',e=>{ e.preventDefault(); if(!ziva(ja,k)||n>=CIL) return; n++; Snd.bouch(); tvar();
    const r=$('#hRuce'); if(r.animate) r.animate([{transform:'translateY(0)'},{transform:'translateY(40px)'},{transform:'translateY(0)'}],{duration:260});
    if(testo.animate) testo.animate([{transform:'scale(1,1)'},{transform:'scale(1.08,.88)'},{transform:'scale(1,1)'}],{duration:260});
    $('#hN').textContent=`${n} / ${CIL}`; $('#hBar').style.width=(n/CIL*100)+'%';
    if(n>=CIL){ testo.setAttribute('d','M-150 0 C-160 -90 -60 -128 0 -126 C60 -128 160 -90 150 0Z'); hotovo(esc(k.konec)); } });
};

/* ---------- kynutí ---------- */
R.kyne=(k,c)=>{
  const opts=shuffle(k.mista); let ja=st;
  c.innerHTML=`<div class="ukol">${k.zadani}<small>${k.pod}</small></div>
    <div class="hra" style="background:#f3e2c0"><svg viewBox="0 0 600 260" id="kSvg"><rect width="600" height="260" fill="#f3e2c0"/><rect y="210" width="600" height="50" fill="#b98a58"/>
      <g transform="translate(300 212)"><path d="M-120 -70 L120 -70 L96 0 L-96 0Z" fill="#c9a56a" stroke="${O2}" stroke-width="3"/><g id="kTesto"><path d="M-116 -70 C-110 -110 110 -110 116 -70Z" fill="#f6ecd8" stroke="${O2}" stroke-width="3"/></g><path id="kUterka" d="M-130 -74 C-100 -96 100 -96 130 -74 L120 -50 L-120 -50Z" fill="#e05a4a" stroke="${O2}" stroke-width="2.4" opacity="0"/></g>
      <g transform="translate(500 70)"><circle r="40" fill="#fff" stroke="${O2}" stroke-width="4"/><path id="kRuc" d="M0 0 L0 -30" stroke="${O2}" stroke-width="5" stroke-linecap="round"/><path d="M0 0 L18 0" stroke="${O2}" stroke-width="6" stroke-linecap="round"/><circle r="4" fill="#d94a3a"/></g></svg></div>
    <div class="ukol otq" style="margin-top:12px"><small>Vyber</small>${esc(k.q)}</div><div class="opts jeden">${opts.map(o=>`<button class="opt">${esc(o[0])}</button>`).join('')}</div>${FOOT}`;
  c.querySelectorAll('.opt').forEach(b=>b.addEventListener('click',()=>{ if(st.done||b.disabled) return; const o=opts.find(x=>x[0]===b.textContent);
    if(o[1]){ c.querySelectorAll('.opt').forEach(x=>{ x.disabled=true; if(x===b) x.classList.add('spravne'); }); Snd.ok(); $('#kUterka').setAttribute('opacity','1');
      const t=$('#kTesto'), ruc=$('#kRuc'); let t0=performance.now(); const dur=DEMO?1:2600;
      const tik=tt=>{ if(!ziva(ja,k)) return; const p=Math.min(1,(tt-t0)/dur); t.setAttribute('transform',`translate(0 ${-30*p}) scale(${1+.12*p} ${1+.9*p})`); $('#kUterka').setAttribute('transform',`translate(0 ${-58*p})`); ruc.setAttribute('transform',`rotate(${p*720})`);
        if(p<1) requestAnimationFrame(tik); else hotovo(esc(o[2])); };
      requestAnimationFrame(tik); fb('Těsto odpočívá a <b>kyne</b>…'); }
    else { b.disabled=true; shake(b); chyba(esc(o[2])); } }));
};

/* ---------- bochníky do ošatek ---------- */
R.bochniky=(k,c)=>{
  const N=4; let n=0, ja=st;
  const os=j=>{ const x=90+j*140; return `<g transform="translate(${x} 250)"><path d="M-56 0 C-56 30 -30 42 0 42 C30 42 56 30 56 0Z" fill="#d9a55a" stroke="${O2}" stroke-width="3"/><g fill="none" stroke="#a8742e" stroke-width="2.4">${[10,22,32].map(y=>`<path d="M${-52+y*.5} ${y} Q0 ${y+8} ${52-y*.5} ${y}"/>`).join('')}</g><ellipse rx="56" ry="11" fill="#e9bf78" stroke="${O2}" stroke-width="3"/><g id="bo${j}"></g></g>`; };
  c.innerHTML=`<div class="ukol">${k.zadani}<small>${k.pod}</small></div>
    <div class="hra" style="background:#f3e2c0"><svg viewBox="0 0 600 320" id="bSvg"><rect width="600" height="320" fill="#f3e2c0"/><rect y="200" width="600" height="120" fill="#c08a52"/><path d="M0 200 L600 200" stroke="${O2}" stroke-width="3"/>
      <g id="bTesto" transform="translate(300 150)" style="cursor:pointer"><path id="bTestoP" d="M-150 30 C-160 -60 -60 -98 0 -96 C60 -98 160 -60 150 30Z" fill="#f6ecd8" stroke="${O2}" stroke-width="4"/><text x="0" y="-20" text-anchor="middle" font-family="Nunito,Arial,sans-serif" font-weight="900" font-size="22" fill="#b9a27a">ťukni na těsto</text></g>
      ${Array.from({length:N},(_,j)=>os(j)).join('')}</svg></div>
    <div class="stav"><span id="bN">Bochníků v ošatkách: 0 z ${N}</span></div>${FOOT}`;
  $('#bTesto').addEventListener('click',()=>{ if(!ziva(ja,k)||n>=N) return; const j=n++; Snd.bouch();
    const s=1-n*.18; $('#bTestoP').setAttribute('transform',`scale(${s})`);
    const g=$('#bo'+j); g.innerHTML=`<path d="M-42 0 C-44 -40 44 -40 42 0Z" fill="#f2e6cc" stroke="${O2}" stroke-width="3"/><path d="M-20 -22 Q0 -30 20 -22" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
    if(g.animate) g.animate([{transform:`translate(${300-(90+j*140)}px,-110px) scale(.6)`},{transform:'translate(0,0) scale(1)'}],{duration:450,easing:'cubic-bezier(.3,1.4,.5,1)'});
    jiskry(g,6); $('#bN').textContent=`Bochníků v ošatkách: ${n} z ${N}`;
    if(n>=N){ $('#bTesto').style.display='none'; hotovo(esc(k.konec)); } else fb(`Bochník ${n} je v ošatce. Ťukni na těsto znovu.`,'good'); });
  fb('Ťukni na těsto – pekař z něj vytvaruje bochník a dá ho do ošatky.');
};

/* ---------- pec: vytáhni chleba včas ---------- */
R.pec=(k,c)=>{
  const CIL=k.cil||3, Z=[.44,.62], DUR=5200; let dobre=0, ja=st, t0=0, raf=0, beh=false, p=0;
  cleanupFn=()=>cancelAnimationFrame(raf);
  c.innerHTML=`<div class="ukol">${k.zadani}<small>${k.pod}</small></div>
    <div class="hra" style="background:#2b1a12"><svg viewBox="0 0 600 280"><rect width="600" height="280" fill="#7d9bb4"/><g stroke="#62819a" stroke-width="3">${Array.from({length:9},(_,r)=>`<path d="M0 ${r*34} L600 ${r*34}"/>`).join('')}</g>
      <path d="M110 260 L110 120 C110 30 490 30 490 120 L490 260Z" fill="#2b1a12" stroke="${O2}" stroke-width="5"/>
      <g transform="translate(300 262)"><path class="plamen" d="M-150 0 C-160 -30 -120 -40 -110 -70 C-96 -40 -80 -50 -76 -80 C-60 -50 -50 -40 -40 -70 C-30 -40 -20 -50 -12 -76 C0 -50 14 -44 20 -70 C34 -44 50 -40 60 -72 C70 -44 90 -40 100 -66 C114 -40 140 -30 150 0Z" fill="#f08a24" opacity=".85"/></g>
      <g transform="translate(300 214)"><path id="pChleb" d="M-80 30 C-84 -40 84 -40 80 30 C80 40 -80 40 -80 30Z" fill="#f3e2b6" stroke="${O2}" stroke-width="3.5"/><path d="M-36 -10 Q0 -22 36 -10" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/></g></svg></div>
    <div class="pecBar"><span class="zona" style="left:${Z[0]*100}%;width:${(Z[1]-Z[0])*100}%"></span><span class="ruc" id="pRuc" style="left:0%"></span></div>
    <div class="pecL"><span>syrový</span><span>zlatohnědý</span><span>spálený</span></div>
    <div class="ovladani"><button class="velka" id="pB">Dej chleba do pece</button></div>
    <div class="stav"><span id="pN">Upečeno: 0 z ${CIL}</span></div>${FOOT}`;
  const barva=x=>{ const S=[[0,[243,226,182]],[.3,[235,207,134]],[.5,[201,140,62]],[.62,[160,96,40]],[.8,[80,46,20]],[1,[30,18,8]]]; let i=0; while(i<S.length-2&&x>S[i+1][0]) i++; const [a,A]=S[i],[b,B]=S[i+1], t=Math.min(1,Math.max(0,(x-a)/(b-a))); return `rgb(${A.map((v,j)=>Math.round(v+(B[j]-v)*t)).join(',')})`; };
  const btn=$('#pB'), ruc=$('#pRuc'), chleb=$('#pChleb');
  const nastav=x=>{ p=x; ruc.style.left=(x*100)+'%'; chleb.setAttribute('fill',barva(x)); };
  const tik=t=>{ if(!ziva(ja,k)||!beh) return; const x=Math.min(1,(t-t0)/DUR); nastav(x); if(x>=1){ beh=false; vyhodnot(); return; } raf=requestAnimationFrame(tik); };
  const vyhodnot=()=>{ btn.textContent='Dej do pece další chleba';
    if(p>=Z[0]&&p<=Z[1]){ dobre++; Snd.ok(); jiskry(chleb,12); $('#pN').textContent=`Upečeno: ${dobre} z ${CIL}`; if(dobre>=CIL){ btn.disabled=true; hotovo(esc(k.konec)); return; } fb(`✓ Krásně zlatohnědý! Ještě ${CIL-dobre}.`,'good'); }
    else if(p<Z[0]) chyba('Moc brzy! Chleba je ještě bledý a uvnitř syrový.');
    else chyba('Ojej, připálený! Příště ho vytáhni dřív.'); };
  btn.addEventListener('click',()=>{ if(!ziva(ja,k)) return;
    if(!beh){ beh=true; nastav(0); fb('Peče se… Vytáhni ho, až bude <b>zlatohnědý</b> – ručička v zeleném okénku!'); btn.textContent='Vytáhni chleba lopatou!'; Snd.tick(); t0=performance.now(); raf=requestAnimationFrame(tik); }
    else { beh=false; cancelAnimationFrame(raf); vyhodnot(); } });
  window.__pec={p:()=>p,beh:()=>beh,Z};
};

/* ---------- hodiny ---------- */
R.hodiny=(k,c)=>{
  let H=k.start??9, M=k.startM??30; const ja=st;
  c.innerHTML=`${k.text?`<div class="vyklad">${obrHTML(k.obr)}<div><p>${k.text}</p></div></div>`:''}
    <div class="ukol">${k.zadani}<small>Malá ručička ukazuje hodiny, velká ručička minuty. Posouvej ručičky tlačítky, nebo je chyť prstem.</small></div>
    <div class="hodinyW"><svg viewBox="0 0 300 300" id="hSvg">
      <circle cx="150" cy="150" r="140" fill="#fff" stroke="${O2}" stroke-width="8"/><circle cx="150" cy="150" r="126" fill="none" stroke="#f0e2c4" stroke-width="2"/>
      ${Array.from({length:60},(_,i)=>`<path d="M150 ${i%5?18:16} L150 ${i%5?26:34}" stroke="${O2}" stroke-width="${i%5?2:4}" transform="rotate(${i*6} 150 150)"/>`).join('')}
      ${Array.from({length:12},(_,i)=>{ const a=(i+1)*30*Math.PI/180; return `<text x="${150+Math.sin(a)*100}" y="${150-Math.cos(a)*100+11}" text-anchor="middle" font-family="Baloo 2,Nunito,sans-serif" font-weight="800" font-size="32" fill="${O2}">${i+1}</text>`; }).join('')}
      <g class="ruc-m" id="rM"><path d="M150 150 L150 40" stroke="#2f7fc1" stroke-width="9" stroke-linecap="round"/><circle cx="150" cy="56" r="20" fill="transparent"/></g>
      <g class="ruc-h" id="rH"><path d="M150 150 L150 82" stroke="#d94a3a" stroke-width="13" stroke-linecap="round"/><circle cx="150" cy="92" r="22" fill="transparent"/></g>
      <circle cx="150" cy="150" r="10" fill="${O2}"/></svg>
      <div><div class="cilCas"><small>Nastav</small>${esc(k.cil)}</div>
        <div class="ovladani" style="flex-direction:column;align-items:stretch">
          <div style="display:flex;gap:8px;align-items:center;justify-content:center"><button class="sek" id="hM">◀</button><b style="color:#d94a3a;min-width:120px;text-align:center">malá ručička</b><button class="sek" id="hP">▶</button></div>
          <div style="display:flex;gap:8px;align-items:center;justify-content:center"><button class="sek" id="mM">◀</button><b style="color:#2f7fc1;min-width:120px;text-align:center">velká ručička</b><button class="sek" id="mP">▶</button></div>
          <button class="velka zel" id="hOk">Hotovo – zkontroluj!</button></div></div></div>${FOOT}`;
  const kresli=()=>{ $('#rH').setAttribute('transform',`rotate(${(H%12)*30+M*.5} 150 150)`); $('#rM').setAttribute('transform',`rotate(${M*6} 150 150)`); };
  const posun=(co,o)=>{ if(st.done) return; if(co==='h') H=(H+o+12)%12; else M=(M+o*5+60)%60; Snd.tick(); kresli(); };
  $('#hM').onclick=()=>posun('h',-1); $('#hP').onclick=()=>posun('h',1); $('#mM').onclick=()=>posun('m',-1); $('#mP').onclick=()=>posun('m',1);
  const svg=$('#hSvg'); let tah=null;
  const uhel=e=>{ const r=svg.getBoundingClientRect(), x=e.clientX-r.left-r.width/2, y=e.clientY-r.top-r.height/2; return (Math.atan2(x,-y)*180/Math.PI+360)%360; };
  svg.addEventListener('pointerdown',e=>{ const g=e.target.closest('#rH,#rM'); if(!g||st.done) return; tah=g.id; svg.setPointerCapture(e.pointerId); e.preventDefault(); });
  svg.addEventListener('pointermove',e=>{ if(!tah) return; const a=uhel(e); if(tah==='rM'){ const m=Math.round(a/30)%12*5; if(m!==M){ M=m; Snd.tick(); } } else { const h=Math.round((a-M*.5)/30); const h2=(h+12)%12; if(h2!==H%12){ H=h2; Snd.tick(); } } kresli(); });
  const pust=()=>{ tah=null; }; svg.addEventListener('pointerup',pust); svg.addEventListener('pointercancel',pust);
  $('#hOk').addEventListener('click',()=>{ if(!ziva(ja,k)) return; const okH=(H%12)===(k.h%12), okM=M===(k.m||0);
    if(okH&&okM){ Snd.ok(); jiskry(svg,14); hotovo(esc(k.konec)); }
    else chyba(!okM?'Velká ručička ještě nesedí. V celou hodinu ukazuje nahoru na 12.':`Malá ručička má ukazovat na číslo ${k.h%12||12}.`); });
  kresli(); window.__hod={nastav:(h,m)=>{ H=h; M=m; kresli(); }};
};

/* ---------- ruční mlýnek: točení klikou ---------- */
R.mlynek=(k,c)=>{
  const CIL=10; let ot=0, uhelSum=0, posl=null, ja=st, a=0;
  c.innerHTML=`<div class="ukol">${k.zadani}<small>${k.pod}</small></div>
    <div class="hodinyW"><svg viewBox="0 0 320 300" id="mkSvg" style="width:min(340px,80vw)">
      <rect width="320" height="300" rx="20" fill="#f3e2c0"/><rect y="250" width="320" height="50" fill="#b98a58"/>
      <path d="M90 250 L190 250 L182 226 L98 226Z" fill="#6b4a2a" stroke="${O2}" stroke-width="3"/>
      <path d="M104 226 L104 160 Q140 146 176 160 L176 226Z" fill="#9aa5ab" stroke="${O2}" stroke-width="3"/>
      <path d="M100 160 L80 70 L200 70 L180 160Z" fill="#c7d0d5" stroke="${O2}" stroke-width="3" stroke-linejoin="round"/>
      <path id="mkZrni" d="M86 82 Q140 64 194 82 L180 150 L100 150Z" fill="#e0aa48"/>
      <path d="M60 258 Q140 274 220 258 L210 286 Q140 296 70 286Z" fill="#7fa7c9" stroke="${O2}" stroke-width="3"/>
      <ellipse id="mkMouka" cx="140" cy="262" rx="10" ry="3" fill="#fbf8f1"/>
      <g transform="translate(176 190)"><g id="mkKlika"><path d="M0 0 L70 0" stroke="${O2}" stroke-width="10" stroke-linecap="round"/><path d="M0 0 L70 0" stroke="#7f8c8d" stroke-width="6" stroke-linecap="round"/><rect x="62" y="-22" width="18" height="30" rx="7" fill="#c0392b" stroke="${O2}" stroke-width="3"/><circle cx="71" cy="0" r="36" fill="transparent"/></g><circle r="9" fill="${O2}"/></g></svg>
      <div style="text-align:center"><div class="cilCas"><small>Točíš už</small><span id="mkMin">0</span> minut</div><div class="digi" id="mkOt">0 / ${CIL}</div>
        <div class="ovladani"><button class="velka" id="mkB">Otoč klikou</button></div><p class="lupaT" style="max-width:240px">Jedno otočení = 3 minuty točení. Můžeš točit i prstem dokola.</p></div></div>${FOOT}`;
  const kresli=()=>{ $('#mkKlika').setAttribute('transform',`rotate(${a})`); const p=ot/CIL; $('#mkMouka').setAttribute('rx',String(10+p*60)); $('#mkMouka').setAttribute('ry',String(3+p*10)); $('#mkZrni').setAttribute('opacity',String(1-p*.85)); $('#mkMin').textContent=ot*3; $('#mkOt').textContent=`${ot} / ${CIL}`; };
  const otoceni=()=>{ if(!ziva(ja,k)) return; ot++; Snd.zrnka(); kresli(); if(ot>=CIL) hotovo(esc(k.konec)); else if(ot===5) fb('Polovina! Bolí tě už ruka? Ještě 5 otočení.'); };
  $('#mkB').addEventListener('click',()=>{ if(!ziva(ja,k)) return; const z=a; const an=$('#mkKlika'); a+=360; if(an.animate) an.animate([{transform:`rotate(${z}deg)`},{transform:`rotate(${a}deg)`}],{duration:500}); kresli(); otoceni(); });
  const svg=$('#mkSvg'); let tah=false;
  const ang=e=>{ const r=svg.getBoundingClientRect(), x=(e.clientX-r.left)/r.width*320-176, y=(e.clientY-r.top)/r.height*300-190; return Math.atan2(y,x)*180/Math.PI; };
  svg.addEventListener('pointerdown',e=>{ if(!e.target.closest('#mkKlika')||st.done) return; tah=true; posl=ang(e); svg.setPointerCapture(e.pointerId); e.preventDefault(); });
  svg.addEventListener('pointermove',e=>{ if(!tah) return; const u=ang(e); let d=u-posl; if(d>180) d-=360; if(d<-180) d+=360; posl=u; if(d>0){ uhelSum+=d; a+=d; kresli(); if(uhelSum>=360){ uhelSum-=360; otoceni(); } } });
  svg.addEventListener('pointerup',()=>{ tah=false; }); svg.addEventListener('pointercancel',()=>{ tah=false; });
  kresli(); fb('Toč klikou – zrní se mezi kameny mele na mouku.');
};

/* ---------- páry dřív – dnes ---------- */
R.pary=(k,c)=>{
  const L=shuffle(k.pary), P=shuffle(k.pary); let vyb=null, hot=0; const BAR=['#4f9a34','#2f7fc1','#d08a12','#c0392b','#8e44ad'];
  c.innerHTML=`<div class="ukol">${k.zadani}<small>${k.pod}</small></div>
    <div class="pary"><div class="sl"><h4>Dřív</h4>${L.map(p=>`<button class="parK" data-s="L" data-id="${p.id}"><span class="pi">${obrHTML(p.a.obr,'raw')}</span><span>${esc(p.a.t)}</span></button>`).join('')}</div>
      <div class="sl"><h4>Dnes</h4>${P.map(p=>`<button class="parK" data-s="P" data-id="${p.id}"><span class="pi">${obrHTML(p.b.obr,'raw')}</span><span>${esc(p.b.t)}</span></button>`).join('')}</div></div>${FOOT}`;
  fb('Ťukni na obrázek vlevo a pak na to, co ho nahradilo dnes.');
  c.querySelectorAll('.parK').forEach(b=>b.addEventListener('click',e=>{ if(e.target.closest('[data-foto]')) return; if(st.done||b.classList.contains('hot')) return;
    if(!vyb||vyb.dataset.s===b.dataset.s){ if(vyb) vyb.classList.remove('vyb'); vyb=b; b.classList.add('vyb'); Snd.tick(); return; }
    const a=vyb; vyb=null; a.classList.remove('vyb');
    if(a.dataset.id===b.dataset.id){ const col=BAR[hot%BAR.length]; hot++; [a,b].forEach(x=>{ x.classList.add('hot'); x.style.setProperty('--pc',col); x.insertAdjacentHTML('beforeend',`<span class="pc">${hot}</span>`); }); Snd.ok(); jiskry(b,8);
      const p=k.pary.find(x=>x.id===a.dataset.id); if(hot>=k.pary.length) hotovo(esc(k.konec)); else fb('✓ '+esc(p.proc),'good'); }
    else { shake(b); chyba('Tyhle dva k sobě nepatří. Co dělá stejnou práci?'); } }));
};

/* ---------- pekárna: obsluž zákazníky ---------- */
R.obchod=(k,c)=>{
  const ZB=k.zbozi; let i=0, taska=[], ja=st;
  c.innerHTML=`<div class="ukol">${k.zadani}<small>${k.pod}</small></div>
    <div class="obchod"><div class="zakaznik"><span class="zk" id="oZk"></span><div class="bublina" id="oB"></div></div>
      <div class="regal"><div class="police2">${ZB.map(z=>`<button class="zbozi" data-z="${z}">${K.pecivo(z)}${K.PEC_JM[z]}</button>`).join('')}</div></div>
      <div class="taska"><span class="tT">Taška:</span><div class="vTasce" id="oT"></div><button class="velka zel" id="oPodat">Podat zákazníkovi</button></div></div>
    <div class="stav"><span id="oN"></span></div>${FOOT}`;
  const tasku=()=>{ $('#oT').innerHTML=taska.length?taska.map((z,j)=>`<button data-j="${j}" aria-label="Vrátit ${K.PEC_JM[z]}">${K.pecivo(z)}</button>`).join(''):'<span class="lupaT">prázdná – ťukni na pečivo v regálu</span>'; };
  const ukaz=()=>{ const z=k.zakaznici[i]; $('#oZk').textContent=z.kdo; $('#oB').innerHTML=esc(z.text)+' '+POSLECH(z.text); taska=[]; tasku(); $('#oN').textContent=`Zákazník ${i+1} z ${k.zakaznici.length}`; ikony(); };
  c.querySelector('.police2').addEventListener('click',e=>{ const b=e.target.closest('.zbozi'); if(!b||!ziva(ja,k)) return; if(taska.length>=8){ fb('Taška je plná!'); return; } taska.push(b.dataset.z); Snd.tick(); tasku(); });
  $('#oT').addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b||!ziva(ja,k)) return; taska.splice(+b.dataset.j,1); Snd.tick(); tasku(); });
  $('#oPodat').addEventListener('click',()=>{ if(!ziva(ja,k)) return; const z=k.zakaznici[i], ma={}; taska.forEach(x=>ma[x]=(ma[x]||0)+1);
    const klice=new Set([...Object.keys(z.chce),...Object.keys(ma)]); const chyby=[];
    klice.forEach(x=>{ const ch=z.chce[x]||0, m=ma[x]||0; if(ch!==m) chyby.push(ch?`${K.PEC_JM[x]}: chce ${ch}, v tašce ${m}`:`${K.PEC_JM[x]} nechtěl`); });
    if(!chyby.length){ Snd.cink(); jiskry($('#oZk'),12); i++; if(i>=k.zakaznici.length){ $('#oPodat').disabled=true; hotovo(esc(k.konec)); } else { fb('✓ „Děkuju, na shledanou!“ Další zákazník…','good'); setTimeout(()=>{ if(ziva(ja,k)) ukaz(); },900); } }
    else chyba('Něco nesedí – '+esc(chyby.join(', '))+'. Oprav to (ťuknutím vrátíš pečivo z tašky).'); });
  ukaz();
};

/* ---------- etiketa: najdi ve složení ---------- */
R.etiketa=(k,c)=>{
  let f=0; const hot=new Set(), ja=st;
  c.innerHTML=`<div class="ukol" id="eQ"></div>
    <div class="obal"><div class="znacka">${K.pecivo(k.pec||'chleb')}<div><b>${esc(k.nazev)}</b><small>${esc(k.pod||'')}</small></div></div>
      <div class="slozeni"><span class="sT">Složení:</span>${k.slozeni.map((s,j)=>`<button class="slz" data-j="${j}">${esc(s.t)}</button>`).join(', ')}.</div>
      <div class="dalsiInfo"><span>Hmotnost: ${esc(k.hmotnost||'500 g')}</span><span>Minimální trvanlivost: 3 dny</span></div></div>${FOOT}`;
  const fazeUI=()=>{ const F=k.faze[f]; $('#eQ').innerHTML=`${esc(F.q)}<small>${esc(F.pod||'Ťukni na slova ve složení.')}</small>`; };
  c.querySelectorAll('.slz').forEach(b=>b.addEventListener('click',()=>{ if(!ziva(ja,k)) return; const j=+b.dataset.j, s=k.slozeni[j], F=k.faze[f];
    if(hot.has(j)){ Snd.tick(); return; }
    if(s.typ===F.typ){ hot.add(j); b.classList.add(F.cls||'ok'); Snd.ok(); jiskry(b,6);
      const zbyva=k.slozeni.filter((x,q)=>x.typ===F.typ&&!hot.has(q)).length;
      if(zbyva===0){ f++; if(f>=k.faze.length) hotovo(esc(k.konec)); else { fb('✓ '+esc(F.hotovo),'good'); fazeUI(); } }
      else fb(`✓ Ano! Ještě ${zbyva}.`,'good'); }
    else { shake(b); chyba(esc(F.zle||'To sem nepatří.')); } }));
  fazeUI();
};

/* ---------- kvásek: krmení po dnech ---------- */
R.kvasek=(k,c)=>{
  const DNY=4; let den=1, mouka=false, voda=false, ja=st;
  c.innerHTML=`<div class="ukol">${k.zadani}<small>${k.pod}</small></div>
    <div class="kvasekW"><svg viewBox="-44 0 244 240" id="kvS"></svg>
      <div class="denik" id="kvD"></div></div>
    <div class="ovladani" id="kvO"></div>${FOOT}`;
  const kresli=(animuj)=>{ const hl=1+(den-1)*.28; const vys=60*hl, y0=215-vys;
    $('#kvS').innerHTML=`<path d="M40 40 L160 40 L160 220 Q160 230 150 230 L50 230 Q40 230 40 220Z" fill="#eef6fb" stroke="${O2}" stroke-width="4"/>
      <path d="M44 ${y0} Q100 ${y0-10} 156 ${y0} L156 220 Q156 226 150 226 L50 226 Q44 226 44 220Z" fill="#e8d6b0"/>
      <g>${Array.from({length:4+den*5},(_,i)=>{ const x=52+((i*37)%96), y=y0+10+((i*23)%Math.max(10,vys-20)), r=2+(i%3)*1.5; return `<circle class="${animuj?'bublinka':''}" style="animation-delay:${(i%7)*.3}s" cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#c9b28a" stroke-width="1"/>`; }).join('')}</g>
      <path d="M40 ${185} L28 ${185}" stroke="#d94a3a" stroke-width="4"/><text x="24" y="190" text-anchor="end" font-size="12" font-weight="900" fill="#d94a3a" font-family="Nunito,sans-serif">start</text>
      <rect x="30" y="26" width="140" height="18" rx="6" fill="#e05a4a" stroke="${O2}" stroke-width="3"/>`;
    $('#kvD').innerHTML=Array.from({length:DNY},(_,i)=>`<div class="den${i+1<den?' hot':i+1===den?' cur':''}"><i>${i+1<den?'✓':i+1}</i>${i+1}. den${i+1<den?' – nakrmeno':''}</div>`).join('');
    $('#kvO').innerHTML=den>DNY?'':`<button class="sur" id="kvM" ${mouka?'disabled':''}>${K.ik('psenicna')}lžíce mouky</button><button class="sur" id="kvV" ${voda?'disabled':''}>${K.ik('voda')}lžíce vody</button><button class="velka modra" id="kvN" ${mouka&&voda?'':'disabled'}>Počkej do zítra ☾</button>`;
    if(den<=DNY){ $('#kvM').onclick=()=>{ if(!ziva(ja,k)) return; mouka=true; Snd.zbluk(); kresli(); };
      $('#kvV').onclick=()=>{ if(!ziva(ja,k)) return; voda=true; Snd.zbluk(); kresli(); };
      $('#kvN').onclick=()=>{ if(!ziva(ja,k)||!mouka||!voda) return; den++; mouka=voda=false; Snd.ok(); kresli(true);
        if(den>DNY) hotovo(esc(k.konec)); else fb(k.dny[den-2]||'Kvásek trochu vyrostl.','good'); }; } };
  kresli(); fb('1. den: smíchej ve sklenici lžíci mouky a lžíci vody.');
};

/* ---------- pexeso ---------- */
R.pexeso=(k,c)=>{
  const karty=shuffle(k.pary.flatMap(p=>[{id:p.id,obr:p.obr},{id:p.id,t:p.t}])); let ot=[], pary=0, tahu=0, lock=false; if(TEST) window.__pex=karty;
  c.innerHTML=`<div class="ukol">${k.zadani}<small>${k.pod}</small></div>
    <div class="pex">${karty.map((x,j)=>`<button class="pk2" data-j="${j}" aria-label="kartička"><span class="rub">${K.ik('klas')}</span><span class="lic2">${x.obr?obrHTML(x.obr,'raw'):`<b>${esc(x.t)}</b>`}</span></button>`).join('')}</div>
    <div class="stav"><span id="pxN">Dvojic: 0 z ${k.pary.length}</span></div>${FOOT}`;
  c.querySelectorAll('.pk2').forEach(b=>b.addEventListener('click',()=>{ if(st.done||lock||b.classList.contains('ot')) return; b.classList.add('ot'); Snd.tick(); ot.push(b);
    if(ot.length===2){ tahu++; const [a,d]=ot; ot=[];
      if(karty[+a.dataset.j].id===karty[+d.dataset.j].id){ pary++; [a,d].forEach(x=>x.classList.add('par')); Snd.ok(); jiskry(d,8); $('#pxN').textContent=`Dvojic: ${pary} z ${k.pary.length}`;
        if(pary>=k.pary.length){ st.hvOverride=3; st.vysledek=`${tahu} tahů`; hotovo(`Všechny dvojice za ${tahu} tahů!`); } }
      else { lock=true; setTimeout(()=>{ a.classList.remove('ot'); d.classList.remove('ot'); lock=false; },850); } } }));
};

/* ---------- plakát pekárny ---------- */
R.plakat=(k,c)=>{
  const MIST=8; const plak=[];
  c.innerHTML=`<div class="ukol">${k.zadani}<small>${k.pod}</small></div>
    <div class="plakat"><h3>${esc(k.nadpis)}</h3><div class="pg" id="plG"></div></div>
    <div class="paleta" id="plP">${k.pecivo.map(z=>`<button data-z="${z}">${K.pecivo(z)}${K.PEC_JM[z]}</button>`).join('')}</div>${FOOT}`;
  const kresli=()=>{ $('#plG').innerHTML=Array.from({length:MIST},(_,i)=>plak[i]?`<button class="pm plne" data-i="${i}">${K.pecivo(plak[i])}<b>${K.PEC_JM[plak[i]]}</b></button>`:`<div class="pm"></div>`).join('');
    c.querySelectorAll('#plP button').forEach(b=>b.disabled=plak.includes(b.dataset.z)||plak.length>=MIST); };
  $('#plP').addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b||b.disabled||st.done) return; plak.push(b.dataset.z); Snd.ok(); kresli(); jiskry($('#plG').lastElementChild||b,6);
    if(plak.length>=MIST){ st.hvOverride=3; hotovo(esc(k.konec)); } else fb(`Na plakátu je ${plak.length} z ${MIST}. Ťuknutím na plakát věc zase sundáš.`); });
  $('#plG').addEventListener('click',e=>{ const b=e.target.closest('.pm.plne'); if(!b||st.done) return; plak.splice(+b.dataset.i,1); Snd.tick(); kresli(); });
  kresli(); fb('Vyber 8 druhů pečiva na plakát.');
};

/* ---------- tip na doma ---------- */
R.tip=(k,c)=>{
  c.innerHTML=`<div class="tipK"><span class="ik2">${k.emo}</span><div><h3>${esc(k.nadpis)}</h3>${k.html}<div style="margin-top:8px">${POSLECH(k.html)}</div></div></div>
    <div class="ovladani"><button class="velka zel" id="tipB">${esc(k.tlacitko||'Jasně, zkusím to!')}</button></div>${FOOT}`;
  $('#tipB').addEventListener('click',()=>{ if(st.done) return; $('#tipB').disabled=true; hotovo(esc(k.konec||'Až to doma zkusíš, pochlub se!')); });
};

/* ---------- chytačka ---------- */
R.chytej=(k,c)=>{
  const CIL=k.cil||10;
  c.innerHTML=`<div class="ukol">${k.zadani}<small>${k.pod}</small></div><div class="pocit" id="chN">0 / ${CIL}</div><div class="hriste" id="hr"></div>${FOOT}`;
  const hr=$('#hr'); let n=0, konec=false, raf=0, last=0, odSpawnu=99, items=[];
  cleanupFn=()=>{ konec=true; cancelAnimationFrame(raf); };
  const spawn=()=>{ const ok=Math.random()<.55, d=ok?pick(k.dobre):pick(k.spatne);
    const el=document.createElement('button'); el.className='pad'; el.dataset.ok=ok?1:0;
    el.innerHTML=`<span class="pe">${d[2].startsWith('ik:')?K.ik(d[2].slice(3)):d[2]}</span><span class="pl">${esc(d[0])}</span>`;
    hr.appendChild(el); const it={el,ok,d,x:Math.random()*Math.max(10,hr.clientWidth-el.offsetWidth),y:-el.offsetHeight-4,v:hr.clientHeight/(6.8-Math.min(2,n*.2))};
    el.style.transform=`translate(${it.x}px,${it.y}px)`; items.push(it);
    el.addEventListener('pointerdown',e=>{ e.preventDefault(); if(konec||it.hit) return; it.hit=true;
      if(it.ok){ n++; el.classList.add('chycen'); Snd.ok(); jiskry(el,8); $('#chN').textContent=`${n} / ${CIL}`; fb('✓ '+esc(d[1]),'good');
        if(n>=CIL){ konec=true; cancelAnimationFrame(raf); items.forEach(o=>{ if(!o.hit) o.el.classList.add('pryc'); }); setTimeout(()=>hotovo(esc(k.konec)),350); } }
      else { el.classList.add('spatne'); shake(hr); chyba(esc(d[1])); }
      setTimeout(()=>el.remove(),450); }); };
  const loop=t=>{ if(konec) return; const dt=Math.min(.05,last?(t-last)/1000:0); last=t; odSpawnu+=dt;
    if(odSpawnu>Math.max(.95,1.35-n*.03)){ odSpawnu=0; spawn(); }
    const H=hr.clientHeight;
    items=items.filter(it=>{ if(it.hit) return false; it.y+=it.v*dt; it.el.style.transform=`translate(${it.x}px,${it.y}px)`; if(it.y>H+10){ it.el.remove(); return false; } return true; });
    raf=requestAnimationFrame(loop); };
  raf=requestAnimationFrame(loop);
};

/* ---------- zkoušení u tabule ---------- */
R.zkouseni=(k,c)=>{
  const ja=st, otazky=shuffle(ZKOUSENI).slice(0,k.n), N=otazky.length; const fronta=otazky.map((q,j)=>({q,j,pokus:0})), body=[]; let hotove=0;
  const kresli=()=>{ const it=fronta[0], prvni=it.pokus===0; hlasStop();
    c.innerHTML=`<div class="ukol">Paní učitelka tě vyvolala k tabuli!<small>Odpověz nahlas celou větou (klidně mamince nebo tatínkovi). Pak se podívej na správnou odpověď a poctivě se ohodnoť.</small></div>
      <div class="srTop"><span class="pocit">${hotove} / ${N}</span><div class="srBar"><i style="width:${hotove/N*100}%"></i></div></div>
      <div class="tabule"><small>${prvni?`Otázka ${body.length+1} z ${N}`:'Ještě jednou – tohle si zopakuj'}</small><div class="zq">${esc(it.q[0])}</div><button class="mluv" data-cti="${esc(it.q[0])}">${ikona('i:volume-2|🔊')} Přečíst otázku</button></div>
      <div id="zOdp"><div class="zBtns"><button class="dalsi" id="zUkaz">Ukázat správnou odpověď</button></div></div>${FOOT}`;
    ikony();
    $('#zUkaz').addEventListener('click',()=>{ Snd.tick(); $('#zOdp').innerHTML=`<div class="zOdp">${it.q[1]}</div><div class="zBtns"><button class="zR u" data-r="1">Věděla jsem</button><button class="zR p" data-r=".5">Napůl</button><button class="zR n" data-r="0">Nevěděla jsem</button></div>`;
      $$('#zOdp .zR').forEach(b=>b.addEventListener('click',()=>{ if(!ziva(ja,k)) return; const r=+b.dataset.r; fronta.shift();
        if(prvni) body.push(r);
        if(r<1&&it.pokus<2){ fronta.push({...it,pokus:it.pokus+1}); Snd.tick(); } else { hotove++; Snd.ok(); }
        if(!fronta.length) konec(); else kresli(); })); });
  };
  const konec=()=>{ const s=body.reduce((a,b)=>a+b,0), p=s/N, z=p>=.9?1:p>=.75?2:p>=.5?3:p>=.25?4:5, sT=String(s).replace('.',',');
    st.znamka=z; st.hvOverride=z===1?3:z===2?2:1; st.chyby=Math.round(N-s); st.vysledek=`věděla jsem ${sT} z ${N}`;
    st.komentar=z===1?'Výborně – u tabule jako paní učitelka!':z===2?'Chvalitebně – skoro všechno!':'Zopakuj si tahák a zkus to znovu.';
    c.innerHTML=`<div class="ukol">Zkoušení je u konce</div><div class="vysledek"><span class="velkaZn">${ZN_SVG(z)}</span><div><h3>Věděla jsi ${sT} z ${N}</h3><p>Známka <b>${z}</b> – ${ZN_SLOVY[z]}.${s<N?' Co jsi nevěděla, sis hned zopakovala.':''}</p></div></div>${FOOT}`;
    Snd.zvonek(); hotovo(z<=2?'Paní učitelka je spokojená!':'Nevadí – teď už to víš líp. Zkus to klidně znovu.',{bezOdmeny:true,tichy:true,cls:z<=2?'good':'bad'}); };
  kresli();
};

/* ---------- písemka ---------- */
R.test=(k,c)=>{
  const S2=[]; let html='';
  k.casti().forEach((p,pi)=>{ html+=`<h4 class="tNad"><span class="tCis">${pi+1}</span><span>${p.nadpis}</span></h4>`;
    html+='<ol class="tRad">'+p.sloty.map(s=>{ const j=S2.length; S2.push(s); return `<li>${esc(s.pred||'')}<button class="tSlot" data-s="${j}">&nbsp;</button>${esc(s.po||'')}</li>`; }).join('')+'</ol>'; });
  const N=S2.length; let cur=0, odevzdano=false;
  c.innerHTML=`<div class="ukol">Písemka – jako ve škole<small>Ťukni na prázdné místo a vyber odpověď dole. Když se spleteš, ťukni na místo znovu a změň to.</small></div>
    <div class="papir"><div class="pHead"><span>${k.zahlavi}</span><span>Jméno: <span class="ruka">Zorka</span></span></div>${html}</div>
    <div class="banka" id="banka"></div>
    <div class="pStav"><span id="pN">Hotovo 0 z ${N}</span><button class="dalsi" id="odevzdat" hidden>Odevzdat písemku</button></div>
    <div id="pV"></div>${FOOT}`;
  S2.forEach((s,j)=>{ s.el=c.querySelector(`.tSlot[data-s="${j}"]`); s.v=null; });
  const oks=s=>[].concat(s.ok);
  const mark=()=>{ S2.forEach((s,j)=>s.el.classList.toggle('cur',j===cur));
    const b=$('#banka'); if(cur<0||odevzdano){ b.hidden=true; return; } b.hidden=false;
    b.innerHTML=`<span class="bT">Vyber, co patří do žlutého místa:</span><div class="chips">${S2[cur].opts.map(o=>`<button class="chip${S2[cur].v===o?' vybrano':''}" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div>`; };
  const stav=()=>{ const v=S2.filter(s=>s.v).length; $('#pN').textContent=v<N?`Hotovo ${v} z ${N}`:'Všechno vyplněné – zkontroluj si to a odevzdej.'; $('#odevzdat').hidden=v<N; };
  const zapis=(j,v)=>{ S2[j].v=v; S2[j].el.textContent=v; };
  S2.forEach((s,j)=>s.el.addEventListener('click',()=>{ if(odevzdano) return; cur=j; mark(); Snd.tick(); }));
  $('#banka').addEventListener('click',e=>{ const b=e.target.closest('.chip'); if(!b||odevzdano||cur<0) return; zapis(cur,b.dataset.v); Snd.tick();
    let nx=-1; for(let s=1;s<=N;s++){ const j=(cur+s)%N; if(!S2[j].v){ nx=j; break; } } cur=nx; mark(); stav();
    if(cur>=0&&!DEMO) S2[cur].el.scrollIntoView({behavior:'smooth',block:'center'}); });
  mark();
  $('#odevzdat').addEventListener('click',()=>{ if(odevzdano) return; odevzdano=true; cur=-1; mark(); $('#odevzdat').hidden=true; $('#pN').textContent='';
    const chyby=[]; S2.forEach((s,j)=>{ s.el.classList.remove('cur'); const dobre=oks(s).includes(s.v);
      if(dobre){ s.el.classList.add('spr'); return; }
      chyby.push(j); s.el.classList.add('spatne'); s.el.innerHTML=`<s>${esc(s.v)}</s><span class="opr">${esc(oks(s)[0])}</span>`; });
    const ch=chyby.length, z=znamka(ch,N); st.chyby=ch; st.ck=ch; st.znamka=z; st.hvOverride=z===1?3:z===2?2:1; st.vysledek=`chyb: ${ch} z ${N}`;
    $('#pV').innerHTML=`<div class="vysledek"><span class="velkaZn">${ZN_SVG(z)}</span><div><h3>${ch===0?'Bez jediné chyby!':`Chyb: ${ch} z ${N}`}</h3><p>Známka <b>${z}</b> – ${ZN_SLOVY[z]}.${ch?' Červeně je opravené, co mělo být jinak:':''}</p>${ch?`<ol class="pChyby">${chyby.map(j=>`<li>${esc(S2[j].proc)}</li>`).join('')}</ol>`:''}</div></div>`;
    Snd.zvonek(); Snd.pero();
    hotovo(ch===0?'Paráda – celá písemka bez jediné chyby!':z<=2?'Skoro bez chyb! Projdi si červené opravy.':'Projdi si červené opravy a tahák – a zkus to znovu.',{bezOdmeny:true,tichy:true,cls:z<=2?'good':'bad'});
    if(!DEMO) $('#pV').scrollIntoView({behavior:'smooth',block:'nearest'}); });
};

/* ---------- kartičky k otočení ---------- */
R.fakta=(k,c)=>{
  const N=k.karty.length, otevreno=new Set();
  c.innerHTML=`<div class="ukol">${k.zadani}<small>${k.pod}</small></div><div class="fakta">${k.karty.map(([q,a,emo,foto],j)=>{
      const img=foto&&obrazky()[foto]?`<img class="fkImg" src="${obrazky()[foto].th}" alt="">`:`<span class="fkIk">${emo}</span>`;
      return `<button class="fk" data-j="${j}">${img}<span class="fkQ">${esc(q)}</span><span class="fkTap">ťukni a otoč</span><span class="fkA">${a}</span></button>`; }).join('')}</div>${FOOT}`;
  fb(`Otočeno 0 z ${N}`);
  c.querySelectorAll('.fk').forEach(b=>b.addEventListener('click',()=>{ b.classList.toggle('otoc'); Snd.tick(); otevreno.add(b.dataset.j);
    if(st.done) return; if(otevreno.size>=N){ st.hvOverride=3; hotovo(esc(k.konec)); } else fb(`Otočeno ${otevreno.size} z ${N}`); }));
};
