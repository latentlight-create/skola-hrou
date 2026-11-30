/* Tea + Zorka = koně – hry. Registruje se do __app.HRY_IMPL a nakonec spustí router. */
(function(){
'use strict';
const A=window.__app, {h,$,$$,Snd,esc,md,zamichej,vyber,kun,store,uloz,poUklidu,oslava,udelRozetu,kvizMotor}=A;
const I=A.HRY_IMPL, app=$('#app');
const podkova=`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M24 18 C8 48 14 86 50 88 C86 86 92 48 76 18 L62 22 C72 48 70 72 50 74 C30 72 28 48 38 22Z" fill="#fff"/><g fill="#1f7f96"><circle cx="24" cy="34" r="3"/><circle cx="20" cy="50" r="3"/><circle cx="24" cy="66" r="3"/><circle cx="76" cy="34" r="3"/><circle cx="80" cy="50" r="3"/><circle cx="76" cy="66" r="3"/></g></svg>`;
function hlava(g,extra){ return `<div class="hraHlava"><h1>${g.em} ${esc(g.nazev)}</h1>${extra||''}</div>`; }
function prepinace(el,volby,akt,fn){ el.innerHTML=''; volby.forEach(([v,n])=>{const t=h(`<button class="tl${v===akt?' on':''}">${n}</button>`);t.onclick=()=>{$$('.tl',el).forEach(x=>x.classList.remove('on'));t.classList.add('on');Snd.cvak();fn(v);};el.appendChild(t);}); }

/* =================================================================== */
/* PEXESO */
const PEX_KONE=[{barva:'palomino',typ:'island'},{barva:'hnedak',odznak:'hvezda'},{barva:'vranik',typ:'tahoun',ponozky:[2,2,2,2],odznak:'lysina'},{barva:'belous'},
  {barva:'hnedak',vzor:'strakac',ponozky:[2,2,2,2]},{barva:'vranik',vzor:'tygr'},{barva:'ryzakSvetly',typ:'hribe'},{barva:'prevalsky',typ:'prevalsky'},
  {barva:'grosak'},{barva:'plavak',typ:'island'},{barva:'ryzak',odznak:'lysina',ponozky:[1,1,0,0]},{barva:'kremovy'}];
const PEX_PLEMENA=['island','arab','plnokrevnik','kladruby','fris','shire','shetland','falabella','lipican','haflinger','achal','prevalsky','fjord','appaloosa','knabstrup'];
I.pexeso=function(g){
  const nas={hraci:2,druh:'kone',pary:8};
  const w=h(`<div class="hra">${hlava(g)}<div class="panel nast">
      <h3 style="margin:0 0 6px;font-family:var(--head)">Kdo hraje?</h3><div class="tlacitka hr" style="justify-content:flex-start"></div>
      <div class="jmena" style="display:flex;gap:10px;flex-wrap:wrap;margin-top:8px"></div>
      <h3 style="margin:14px 0 6px;font-family:var(--head)">Jaké kartičky?</h3><div class="tlacitka dr" style="justify-content:flex-start"></div>
      <h3 style="margin:14px 0 6px;font-family:var(--head)">Kolik párů?</h3><div class="tlacitka pa" style="justify-content:flex-start"></div>
      <p style="margin:16px 0 0"><button class="velkeTl start">Začít hru ▶</button></p></div><div class="hraPole"></div></div>`);
  app.appendChild(w);
  const jm=$('.jmena',w);
  function kresliJmena(){ jm.innerHTML=nas.hraci===2?store.jmena.map((n,i)=>`<label class="hrac" style="border-color:${i?'#3f8fd2':'#e05a9a'}">${i?'🔵':'🔴'} <input value="${esc(n)}" maxlength="12" data-i="${i}" aria-label="Jméno hráče ${i+1}"></label>`).join(''):''; $$('input',jm).forEach(inp=>inp.oninput=()=>{store.jmena[+inp.dataset.i]=inp.value||(inp.dataset.i==='0'?'Tea':'Zorka');uloz();}); }
  prepinace($('.hr',w),[[1,'🙋 Hraju sama'],[2,'👭 Tea a Zorka proti sobě']],nas.hraci,v=>{nas.hraci=v;kresliJmena();});
  prepinace($('.dr',w),[['kone','🐴 Stejní koně'],['barvy','🎨 Kůň + barva'],['plemena','📸 Fotka + plemeno']],nas.druh,v=>nas.druh=v);
  prepinace($('.pa',w),[[6,'6 párů'],[8,'8 párů'],[10,'10 párů']],nas.pary,v=>nas.pary=v);
  kresliJmena();
  $('.start',w).onclick=()=>{ $('.nast',w).hidden=true; hraj(); };
  function hraj(){
    const pole=$('.hraPole',w); pole.innerHTML='';
    const n=nas.pary; let karty=[];
    if(nas.druh==='kone'){ vyber(PEX_KONE,n).forEach((o,i)=>{karty.push({p:i,kun:o});karty.push({p:i,kun:o});}); }
    else if(nas.druh==='barvy'){ vyber(BARVY_INFO,n).forEach((b,i)=>{karty.push({p:i,kun:b.o});karty.push({p:i,txt:b.jmeno||Kun.BARVY[b.o.barva].jmeno});}); }
    else { vyber(PEX_PLEMENA,n).forEach((id,i)=>{const p=PLEMENA.find(x=>x.id===id);karty.push({p:i,foto:p.foto});karty.push({p:i,txt:p.jmeno});}); }
    karty=zamichej(karty);
    const skore=[0,0]; let na=0, tahy=0, otoc=[], zamek=false, nalezeno=0;
    const top=h(`<div class="panel" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px"><div class="skore"></div><span style="flex:1"></span><button class="tl znovu">🔁 Nová hra</button></div>`);
    pole.appendChild(top);
    $('.znovu',top).onclick=()=>{ $('.nast',w).hidden=false; pole.innerHTML=''; };
    function kresliSkore(){ $('.skore',top).innerHTML=nas.hraci===2?store.jmena.map((nm,i)=>`<div class="hrac${na===i?' na':''}" style="${na===i?`border-color:${i?'#3f8fd2':'#e05a9a'}`:''}">${i?'🔵':'🔴'} ${esc(nm)}: ${skore[i]}</div>`).join('')+`<b style="margin-left:6px">${esc(store.jmena[na])} je na tahu</b>`:`<div class="hrac na">🙋 Tahy: ${tahy}</div><div class="hrac">Páry: ${nalezeno}/${n}</div>`; }
    kresliSkore();
    const cols=karty.length<=12?4:karty.length<=16?4:5;
    const rows=Math.ceil(karty.length/cols);
    const grid=h(`<div class="pex" style="grid-template-columns:repeat(${cols},minmax(0,1fr));max-width:min(100%,calc((100vh - 250px) * ${(cols/rows*1.25).toFixed(3)}));margin:0 auto"></div>`); pole.appendChild(grid);
    karty.forEach((c,i)=>{
      const k=h(`<button class="karta" aria-label="Kartička ${i+1}"><div class="zad">${podkova}</div><div class="lic"></div></button>`);
      const lic=$('.lic',k);
      if(c.kun) lic.appendChild(kun(Object.assign({seed:c.p+5,stin:false},c.kun)));
      else if(c.foto) lic.innerHTML=`<img src="${esc(FOTO[c.foto].m)}" alt="" loading="lazy">`;
      else lic.innerHTML=`<span class="jm">${esc(c.txt)}</span>`;
      k.onclick=()=>klik(k,c);
      grid.appendChild(k);
    });
    function klik(el,c){
      if(zamek||el.classList.contains('otoc')) return;
      el.classList.add('otoc'); Snd.cvak(); otoc.push([el,c]);
      if(otoc.length<2) return;
      tahy++; const [[e1,c1],[e2,c2]]=otoc; otoc=[];
      if(c1.p===c2.p){ setTimeout(()=>{e1.classList.add('par');e2.classList.add('par');Snd.dobre();},300); skore[na]++; nalezeno++; kresliSkore();
        if(nalezeno===n) setTimeout(konec,900); }
      else { zamek=true; setTimeout(()=>{e1.classList.remove('otoc');e2.classList.remove('otoc');zamek=false;if(nas.hraci===2){na=1-na;}kresliSkore();},1150); kresliSkore(); }
    }
    function konec(){
      let txt;
      if(nas.hraci===2){ txt=skore[0]===skore[1]?'Remíza! Obě jste stejně šikovné.':`🏆 Vítězí ${store.jmena[skore[0]>skore[1]?0:1]}! (${Math.max(...skore)} : ${Math.min(...skore)})`; }
      else txt=`Hotovo za ${tahy} tahů!`;
      const nova=udelRozetu('pexeso');
      top.insertAdjacentHTML('afterend',`<div class="panel" style="text-align:center;margin-bottom:12px;border:3px solid var(--c)"><b style="font-family:var(--head);font-size:30px">${esc(txt)}</b></div>`);
      oslava(nova?'Nová rozeta za pexeso! 🎀':txt);
    }
  }
};

/* =================================================================== */
/* VELKÝ KVÍZ a poznávačky */
I.kviz=function(g){
  const vse=[]; KAPITOLY.forEach(k=>k.kviz.forEach(q=>vse.push(q)));
  kvizMotor({nazev:'Velký koňský kvíz',barva:g.barva,otazky:vyber(vse,15),prah:12,idRozety:'kviz',znak:'★',konec:['‹ Domů','#/']});
};
const POZNEJ=['island','arab','plnokrevnik','kladruby','fris','shire','shetland','falabella','lipican','haflinger','achal','prevalsky','fjord','mustang','appaloosa','knabstrup','hucul'];
I.poznej=function(g){
  const pool=POZNEJ.map(id=>PLEMENA.find(p=>p.id===id));
  const otazky=vyber(pool,10).map(p=>({q:'Které plemeno je na fotce?',foto:p.foto,a:[p.jmeno,...vyber(pool.filter(x=>x!==p),3).map(x=>x.jmeno)],proc:p.super}));
  kvizMotor({nazev:'Poznej plemeno',barva:g.barva,otazky,prah:8,idRozety:'poznej',znak:'★',konec:['‹ Domů','#/']});
};
I.barvy=function(g){
  const jm=b=>b.jmeno||Kun.BARVY[b.o.barva].jmeno;
  const otazky=vyber(BARVY_INFO,10).map((b,i)=>({q:'Jakou barvu má tento kůň?',kun:Object.assign({seed:i*7+3},b.o,{typ:Math.random()<.3?'island':(b.o.typ||'kun')}),a:[jm(b),...vyber(BARVY_INFO.filter(x=>x!==b),3).map(jm)],proc:bez(b.p)}));
  kvizMotor({nazev:'Jakou má barvu?',barva:g.barva,otazky,prah:8,idRozety:'barvy',znak:'★',konec:['‹ Domů','#/']});
};
const bez=s=>String(s).replace(/\*\*/g,'');
I.nalada=function(g){
  const barvy=['hnedak','palomino','vranik','belous','ryzak','grosak'];
  const kola=zamichej(NALADY.concat(NALADY));
  const otazky=kola.map((n,i)=>({q:'Co ti teď kůň říká?',kun:Object.assign({},n.o,{barva:barvy[i%barvy.length],seed:i+1}),a:[n.jmeno,...NALADY.filter(x=>x!==n).map(x=>x.jmeno)],proc:bez(n.p)+' '+n.rada}));
  kvizMotor({nazev:'Co ti kůň říká?',barva:g.barva,otazky,prah:7,idRozety:'nalada',znak:'★',konec:['‹ Domů','#/']});
};

/* =================================================================== */
/* MALÍŘ */
const JMENA=['Bára','Šemík','Hvězdička','Blesk','Sněhurka','Karamel','Uhlík','Skořice','Luna','Saga','Freyja','Mrkvička','Vločka','Bouřka','Jiskra','Oříšek','Hekla','Sóley','Kometa','Perla','Toffee','Puntík','Fanda','Máta','Ronja','Polárka','Medvídek','Vánek','Duha','Fríďa'];
I.malir=function(g){
  const o={typ:'kun',barva:'palomino',vzor:'',odznak:'hvezda',ponozky:[0,0,0,0],sedlo:false,uzdecka:false,snih:false,usi:'vpred',oko:'',jmeno:''};
  const w=h(`<div class="hra">${hlava(g)}<div class="malir"><div class="platno"><div class="jmeno"></div><div class="obr"></div><div class="tlacitka chod" style="padding:6px 0 4px"></div></div>
    <div class="panel volby">
      <h3>Jméno</h3><div style="display:flex;gap:8px"><input type="text" maxlength="16" placeholder="Jak se bude jmenovat?"><button class="tl kostka" title="Vymysli jméno">🎲</button></div>
      <h3>Jaký kůň</h3><div class="tlacitka typ"></div>
      <h3>Barva</h3><div class="barvicky"></div>
      <h3>Vzor</h3><div class="tlacitka vzor"></div>
      <h3>Odznak na hlavě</h3><div class="tlacitka odz"></div>
      <h3>Nohy</h3><div class="tlacitka noh"></div>
      <h3>Nálada</h3><div class="tlacitka nal"></div>
      <h3>Navíc</h3><div class="tlacitka dop"></div>
      <div class="tlacitka" style="margin-top:16px"><button class="velkeTl nahoda" style="font-size:20px;min-height:54px">🎲 Náhodný kůň</button><button class="velkeTl ulozit" style="font-size:20px;min-height:54px">💾 Do stáje</button></div>
    </div></div>
    <div class="sekce"><h2>🏠 Moje stáj</h2><small class="pocet"></small></div><div class="staj"></div></div>`);
  app.appendChild(w);
  let akt=null, chod='stuj';
  function kresli(){
    if(akt) Kun.zastav(akt);
    const ob=$('.obr',w); ob.innerHTML='';
    akt=Kun.vytvor(Object.assign({seed:3},o)); ob.appendChild(akt.el);
    if(chod!=='stuj'){ akt.chod(chod); Kun.animuj(akt); }
    $('.jmeno',w).textContent=o.jmeno||' ';
  }
  poUklidu(()=>{ if(akt) Kun.zastav(akt); });
  const inp=$('input',w); inp.oninput=()=>{o.jmeno=inp.value;$('.jmeno',w).textContent=o.jmeno||' ';};
  $('.kostka',w).onclick=()=>{o.jmeno=JMENA[Math.random()*JMENA.length|0];inp.value=o.jmeno;Snd.cvak();kresli();};
  const sady={
    typ:[['kun','🐴 Kůň'],['island','❄️ Islanďan'],['tahoun','💪 Tahoun'],['hribe','🍼 Hříbě'],['prevalsky','🌾 Divoký']],
    vzor:[['','bez vzoru'],['strakac','strakáč'],['tygr','tygr (puntíky)'],['deka','deka']],
    odz:[['','nic'],['hvezda','⭐ hvězda'],['lysina','lysina'],['hvezdaLysina','hvězda + lysina'],['nos','bílý nos']],
    noh:[['0','žádné'],['1','ponožky'],['2','punčochy'],['3','jen vzadu'],['4','jen vpředu']],
    nal:[['vpred','😊 veselý'],['ospale','😴 ospalý'],['vzad','😠 naštvaný'],['nastrazene','😲 vyděšený']],
  };
  const NOHY={'0':[0,0,0,0],'1':[1,1,1,1],'2':[2,2,2,2],'3':[0,0,2,2],'4':[2,2,0,0]};
  function vazby(){
    prepinace($('.typ',w),sady.typ,o.typ,v=>{o.typ=v;kresli();});
    prepinace($('.vzor',w),sady.vzor,o.vzor,v=>{o.vzor=v;kresli();});
    prepinace($('.odz',w),sady.odz,o.odznak,v=>{o.odznak=v;kresli();});
    prepinace($('.noh',w),sady.noh,Object.keys(NOHY).find(k=>NOHY[k].join()===o.ponozky.join())||'0',v=>{o.ponozky=NOHY[v];kresli();});
    prepinace($('.nal',w),sady.nal,o.usi,v=>{o.usi=v;o.oko=v==='ospale'?'pul':v==='nastrazene'?'vydesene':'';o.ocas=v==='vzad'?'mava':v==='nastrazene'?'nahoru':'';o.noha=v==='ospale'?'odpociva':'';kresli();if(v==='vzad'&&chod==='stuj'){Kun.animuj(akt);}});
    const dop=$('.dop',w); dop.innerHTML='';
    [['sedlo','🪑 sedlo'],['uzdecka','🔗 uzdečka'],['snih','❄️ sníh na hřbetě']].forEach(([k,n])=>{const t=h(`<button class="tl${o[k]?' on':''}">${n}</button>`);t.onclick=()=>{o[k]=!o[k];t.classList.toggle('on',o[k]);Snd.cvak();kresli();};dop.appendChild(t);});
    const bv=$('.barvicky',w); bv.innerHTML='';
    ['hnedak','tmavyHnedak','ryzak','ryzakSvetly','vranik','belous','grosak','palomino','plavak','mysak','kremovy','zlaty','fjord','prevalsky'].forEach(k=>{const B=Kun.BARVY[k];
      const t=h(`<button class="${o.barva===k?'on':''}" title="${esc(B.jmeno)}" aria-label="${esc(B.jmeno)}" style="background:linear-gradient(135deg,${B.srst} 58%,${B.hriva} 58%)"></button>`);
      t.onclick=()=>{o.barva=k;$$('button',bv).forEach(x=>x.classList.remove('on'));t.classList.add('on');Snd.cvak();kresli();};bv.appendChild(t);});
  }
  prepinace($('.chod',w),[['stuj','✋ Stůj'],['krok','Krok'],['klus','Klus'],['cval','Cval']],'stuj',v=>{chod=v;kresli();});
  $('.nahoda',w).onclick=()=>{
    const r=a=>a[Math.random()*a.length|0];
    o.typ=r(['kun','kun','island','island','tahoun','hribe']); o.barva=r(Object.keys(Kun.BARVY).filter(k=>k!=='hribeBile'));
    o.vzor=Math.random()<.3?r(['strakac','tygr','deka']):''; o.odznak=r(['','hvezda','lysina','hvezdaLysina','nos']); o.ponozky=r(Object.values(NOHY));
    o.jmeno=r(JMENA); inp.value=o.jmeno; vazby(); kresli(); Snd.cvak();
  };
  $('.ulozit',w).onclick=()=>{
    if(!o.jmeno){ o.jmeno=JMENA[Math.random()*JMENA.length|0]; inp.value=o.jmeno; }
    const kopie=JSON.parse(JSON.stringify(o)); kopie.seed=Math.random()*1000|0; store.staj.push(kopie); if(store.staj.length>40) store.staj.shift(); uloz();
    const nova=udelRozetu('malir'); kresliStaj(); Snd.fanfara();
    A.oslava&&nova?oslava('Nová rozeta: malířka koní! 🎀'):(()=>{const t=h(`<div class="toast">${esc(o.jmeno)} je ve stáji! 🏠</div>`);document.body.appendChild(t);setTimeout(()=>t.remove(),2700);})();
  };
  function kresliStaj(){
    const s=$('.staj',w); s.innerHTML=''; $('.pocet',w).textContent=store.staj.length?store.staj.length+' koní':'Zatím prázdná – namaluj koně a ulož ho.';
    store.staj.slice().reverse().forEach((q,ri)=>{const i=store.staj.length-1-ri;const b=h(`<div class="box" style="position:relative"><button class="tl" style="position:absolute;right:4px;top:4px;min-height:34px;padding:0 10px;font-size:14px" aria-label="Pustit ze stáje">✕</button></div>`);
      b.appendChild(kun(Object.assign({},q,{stin:true}))); b.insertAdjacentHTML('beforeend',esc(q.jmeno||''));
      $('button',b).onclick=()=>{ if(confirm(`Opravdu pustit ${q.jmeno||'koně'} ze stáje?`)){ store.staj.splice(i,1); uloz(); kresliStaj(); } };
      b.onclick=e=>{ if(e.target.closest('button')) return; Object.assign(o,JSON.parse(JSON.stringify(q))); inp.value=o.jmeno||''; vazby(); kresli(); window.scrollTo({top:0,behavior:'smooth'}); };
      s.appendChild(b);});
  }
  vazby(); kresli(); kresliStaj();
};

/* =================================================================== */
/* PARKUR VE SNĚHU */
I.parkur=function(g){
  const W=1000,HH=400,ZEM=340;
  const w=h(`<div class="hra">${hlava(g,`<div class="hrac">🏆 Rekord: <b class="rek">${store.parkur||0}</b></div>`)}
    <div class="drahaWrap"><canvas width="${W}" height="${HH}"></canvas><div class="kunHra"></div><div class="overlay"><div><b>Parkur ve sněhu</b><p style="font-weight:800">Klepni kamkoli (nebo zmáčkni mezerník) a kůň skočí.<br>Přeskoč ploty, balíky slámy i sněhuláky. Sbírej mrkve 🥕 a jablka 🍎.</p><button class="velkeTl start">Start ▶</button></div></div></div>
    <p style="text-align:center;font-weight:800;color:var(--muted)">Za 15 bodů dostaneš rozetu.</p></div>`);
  app.appendChild(w);
  const wrap=$('.drahaWrap',w), cv=$('canvas',w), ctx=cv.getContext('2d'), ov=$('.overlay',w), kh=$('.kunHra',w);
  const KX=80,KW=220,KH=KW*310/420;
  kh.style.left=(KX/W*100)+'%'; kh.style.width=(KW/W*100)+'%'; kh.style.top=((ZEM-300/310*KH)/HH*100)+'%';
  const k=Kun.vytvor({barva:'palomino',typ:'island',seed:4,stin:true}); kh.appendChild(k.el); k.krok(0);
  let hraje=false,y=0,vy=0,rych=360,pos=0,body=0,zivoty=3,prek=[],veci=[],dalsi=1.2,blik=0,raf=0,last=0,vlocky=[];
  for(let i=0;i<60;i++) vlocky.push({x:Math.random()*W,y:Math.random()*HH,r:1+Math.random()*2.6,v:30+Math.random()*40});
  const TYPY=[{t:'plot',w:28,h:62},{t:'slama',w:64,h:44},{t:'snehulak',w:46,h:82},{t:'kmen',w:78,h:32},{t:'plot2',w:28,h:74}];
  function reset(){ y=0;vy=0;rych=360;pos=0;body=0;zivoty=3;prek=[];veci=[];dalsi=1;blik=0; }
  function skok(){ if(!hraje) return; if(y<=0.5){ vy=830; Snd.ton(420,.12,'triangle',.08); } }
  function start(){ reset(); hraje=true; ov.hidden=true; k.chod('cval'); Kun.animuj(k); last=0; cancelAnimationFrame(raf); raf=requestAnimationFrame(smycka); }
  function konec(){
    hraje=false; k.chod('stuj'); const rek=body>(store.parkur||0); if(rek){store.parkur=body;uloz();$('.rek',w).textContent=body;}
    const nova=body>=15?udelRozetu('parkur',body):false;
    ov.hidden=false; ov.innerHTML=`<div><b>${body} ${body===1?'bod':body<5?'body':'bodů'}${rek?' – nový rekord! 🏆':''}</b><p style="font-weight:800">${body>=15?'Skvělá jízda!':'Na rozetu potřebuješ 15 bodů.'}</p><button class="velkeTl start">Znovu ▶</button></div>`;
    $('.start',ov).onclick=e=>{e.stopPropagation();start();};
    if(nova) oslava('Nová rozeta za parkur! 🎀');
  }
  $('.start',ov).onclick=e=>{e.stopPropagation();Snd.init();start();};
  wrap.addEventListener('pointerdown',e=>{ if(e.target.closest('button')) return; Snd.init(); skok(); });
  const klav=e=>{ if(e.code==='Space'||e.code==='ArrowUp'){ e.preventDefault(); if(!hraje&&!ov.hidden){start();} else skok(); } };
  addEventListener('keydown',klav);
  function kresliPrek(p){
    const x=p.x,t=p.t; ctx.save();
    if(p.shozena){ ctx.translate(x+p.w/2,ZEM); ctx.rotate(p.rot); ctx.translate(-x-p.w/2,-ZEM); ctx.globalAlpha=.6; }
    if(t==='plot'||t==='plot2'){ ctx.fillStyle='#8a5a32'; ctx.fillRect(x,ZEM-p.h,7,p.h); ctx.fillRect(x+p.w-7,ZEM-p.h,7,p.h);
      for(let i=0;i<(t==='plot2'?3:2);i++){ const yy=ZEM-p.h+8+i*20; for(let j=0;j<4;j++){ ctx.fillStyle=j%2?'#fff':'#e0454d'; ctx.fillRect(x-14+j*(p.w+28)/4,yy,(p.w+28)/4,8);} } }
    else if(t==='slama'){ ctx.fillStyle='#e8c25a'; ctx.beginPath(); ctx.roundRect(x,ZEM-p.h,p.w,p.h,8); ctx.fill(); ctx.strokeStyle='#c49a2e'; ctx.lineWidth=3; for(let i=1;i<4;i++){ctx.beginPath();ctx.moveTo(x+4,ZEM-p.h+i*p.h/4);ctx.lineTo(x+p.w-4,ZEM-p.h+i*p.h/4);ctx.stroke();} ctx.fillStyle='#fff'; ctx.fillRect(x+2,ZEM-p.h-4,p.w-4,6); }
    else if(t==='snehulak'){ ctx.fillStyle='#fff'; ctx.strokeStyle='#cfe0ee'; ctx.lineWidth=2; [[23,ZEM-20,20],[23,ZEM-50,15],[23,ZEM-72,11]].forEach(([cx,cy,r])=>{ctx.beginPath();ctx.arc(x+cx,cy,r,0,6.283);ctx.fill();ctx.stroke();});
      ctx.fillStyle='#f08a24'; ctx.beginPath(); ctx.moveTo(x+26,ZEM-72); ctx.lineTo(x+40,ZEM-70); ctx.lineTo(x+26,ZEM-68); ctx.fill(); ctx.fillStyle='#222'; ctx.fillRect(x+12,ZEM-90,22,6); ctx.fillRect(x+16,ZEM-102,14,12); ctx.beginPath(); ctx.arc(x+20,ZEM-75,1.8,0,6.283); ctx.arc(x+28,ZEM-75,1.8,0,6.283); ctx.fill(); }
    else { ctx.fillStyle='#7a5232'; ctx.beginPath(); ctx.roundRect(x,ZEM-p.h,p.w,p.h,14); ctx.fill(); ctx.fillStyle='#c79a66'; ctx.beginPath(); ctx.ellipse(x+p.w-10,ZEM-p.h/2,9,p.h/2-2,0,0,6.283); ctx.fill(); ctx.fillStyle='#fff'; ctx.fillRect(x+6,ZEM-p.h-4,p.w-20,6); }
    ctx.restore();
  }
  function smycka(t){
    const dt=Math.min(.04,(t-(last||t))/1000); last=t;
    if(hraje){
      rych=Math.min(660,360+body*9); pos+=rych*dt;
      vy-=2100*dt; y=Math.max(0,y+vy*dt); if(y===0&&vy<0) vy=0;
      dalsi-=dt; if(dalsi<=0){ const T=TYPY[Math.random()*TYPY.length|0]; prek.push(Object.assign({x:W+20},T)); if(Math.random()<.55) veci.push({x:W+20+T.w/2+(Math.random()<.5?0:-140),y:Math.random()<.5?ZEM-40:ZEM-170,e:Math.random()<.6?'🥕':'🍎'}); dalsi=Math.max(.9,1.05+Math.random()*1.1-body*.012)*(380/rych)*1.15+.35; }
      for(const p of prek){ p.x-=rych*dt; if(p.shozena){p.rot=Math.min(1.4,(p.rot||0)+dt*4);}
        if(!p.hotovo&&!p.shozena&&p.x<KX+190&&p.x+p.w>KX+70){ if(y<p.h-8){ p.shozena=true;p.rot=0;zivoty--;blik=1;Snd.spatne(); if(zivoty<=0){konec();} } }
        if(!p.hotovo&&p.x+p.w<KX+70){ p.hotovo=true; if(!p.shozena){ body++; Snd.dobre(); } } }
      prek=prek.filter(p=>p.x>-120);
      for(const v of veci){ v.x-=rych*dt; const hx=KX+170, hy=ZEM-y-90; if(!v.snedeno&&Math.abs(v.x-hx)<60&&Math.abs(v.y-hy)<70){ v.snedeno=true; body++; Snd.mnam(); } }
      veci=veci.filter(v=>v.x>-40&&!v.snedeno);
      blik=Math.max(0,blik-dt*1.5);
    }
    /* kreslení */
    ctx.clearRect(0,0,W,HH);
    ctx.fillStyle='#c9dcec'; ctx.beginPath(); ctx.moveTo(0,250); for(let x=0;x<=W;x+=50){ const X=x-(pos*.1)%100; ctx.lineTo(x, 230+Math.sin((x+pos*.1)/90)*26+Math.sin((x+pos*.1)/37)*10); } ctx.lineTo(W,HH); ctx.lineTo(0,HH); ctx.fill();
    ctx.fillStyle='#e6f0f8'; ctx.beginPath(); ctx.moveTo(0,300); for(let x=0;x<=W;x+=40){ ctx.lineTo(x,292+Math.sin((x+pos*.35)/120)*12); } ctx.lineTo(W,HH); ctx.lineTo(0,HH); ctx.fill();
    ctx.fillStyle='#fff'; ctx.fillRect(0,ZEM,W,HH-ZEM); ctx.fillStyle='#dbe8f3'; ctx.fillRect(0,ZEM,W,3);
    for(let x=-(pos%160);x<W;x+=160){ ctx.fillStyle='rgba(150,175,200,.35)'; ctx.beginPath(); ctx.ellipse(x,ZEM+22,14,3,0,0,6.283); ctx.fill(); }
    prek.forEach(kresliPrek);
    ctx.font='44px serif'; ctx.textAlign='center'; ctx.textBaseline='middle'; veci.forEach(v=>ctx.fillText(v.e,v.x,v.y));
    ctx.fillStyle='#fff'; for(const v of vlocky){ v.y+=v.v*dt; v.x-=rych*dt*.05*(hraje?1:0); if(v.y>HH){v.y=-4;v.x=Math.random()*W;} if(v.x<0)v.x+=W; ctx.globalAlpha=.85; ctx.beginPath(); ctx.arc(v.x,v.y,v.r,0,6.283); ctx.fill(); } ctx.globalAlpha=1;
    ctx.font='bold 34px "Baloo 2",sans-serif'; ctx.textAlign='left'; ctx.fillStyle='#1d2944'; ctx.fillText('⭐ '+body,18,34); ctx.textAlign='right'; ctx.fillText('❤️'.repeat(Math.max(0,zivoty))+'🤍'.repeat(3-Math.max(0,zivoty)),W-18,34);
    const px=wrap.clientHeight/HH; const nak=vy>0?-8:y>0?7:0;
    kh.style.transform=`translateY(${(-y*px).toFixed(1)}px) rotate(${nak}deg)`; kh.style.opacity=blik>0&&Math.floor(blik*12)%2?'.35':'1';
    raf=requestAnimationFrame(smycka);
  }
  raf=requestAnimationFrame(smycka);
  poUklidu(()=>{cancelAnimationFrame(raf);removeEventListener('keydown',klav);Kun.zastav(k);});
  if(A.TEST) window.__parkur={get body(){return body;},get zivoty(){return zivoty;},start,skok};
};

/* =================================================================== */
/* NAKRM KONĚ */
I.nakrm=function(g){
  const w=h(`<div class="hra">${hlava(g,'<div class="hrac skore">0 / 0</div>')}<div class="krmeni"><div class="panel kunBox" style="padding:6px"></div><div class="polozka"></div></div></div>`);
  app.appendChild(w);
  const kola=zamichej(vyber(KRMENI.filter(x=>x.ok),6).concat(vyber(KRMENI.filter(x=>!x.ok),6)));
  let i=0,body=0,akt=null;
  function kunNalada(o){ if(akt) Kun.zastav(akt); const b=$('.kunBox',w); b.innerHTML=''; akt=Kun.vytvor(Object.assign({barva:'hnedak',odznak:'hvezda',seed:6},o)); b.appendChild(akt.el); if(o.ocas==='mava'||o.hlava==='pase'){ akt.krok(0); Kun.animuj(akt);} }
  poUklidu(()=>{ if(akt) Kun.zastav(akt); });
  function kolo(){
    const q=kola[i]; kunNalada({usi:'vpred'});
    $('.skore',w).textContent=`${body} / ${i}`;
    const p=$('.polozka',w);
    p.innerHTML=`<div style="font-weight:800;color:var(--muted)">${i+1}. z ${kola.length}</div><div class="ik">${q.ik}</div><b>${esc(q.jmeno)}</b><div class="tlacitka"><button class="tl ano" style="background:#e3f6ea">🐴 Dát koni</button><button class="tl ne" style="background:#fde8e8">🚫 Nedávat</button></div><div class="vysl"></div>`;
    $('.ano',p).onclick=()=>odpoved(true); $('.ne',p).onclick=()=>odpoved(false);
  }
  function odpoved(dat){
    const q=kola[i], p=$('.polozka',w), dobre=dat===q.ok;
    if(dobre) body++;
    $$('.tl',p).forEach(t=>t.disabled=true);
    let txt;
    if(dat&&q.ok){ Snd.mnam(); kunNalada({usi:'vpred',hlava:'pase'}); txt='✅ '+q.p; }
    else if(dat&&!q.ok){ Snd.spatne(); kunNalada({usi:'vzad',oko:'vydesene',ocas:'mava'}); txt='❌ Ouvej! '+q.p; }
    else if(!dat&&q.ok){ Snd.spatne(); kunNalada({usi:'stranou',oko:'pul'}); txt='😕 Škoda, tohle by si dal rád. '+q.p; }
    else { Snd.dobre(); kunNalada({usi:'vpred'}); txt='✅ Správně, tohle mu nedávej! '+q.p; }
    $('.vysl',p).innerHTML=`<div class="proc" style="background:${dobre?'#e8f7ee':'#fdecec'}">${esc(txt)}</div><p style="margin:10px 0 0"><button class="velkeTl dalsi" style="font-size:22px;min-height:56px">${i<kola.length-1?'Další ›':'Výsledek ›'}</button></p>`;
    $('.dalsi',p).onclick=()=>{ i++; i<kola.length?kolo():konec(); };
    $('.skore',w).textContent=`${body} / ${i+1}`;
  }
  function konec(){
    const ok=body>=10, nova=ok?udelRozetu('nakrm',body):false;
    kunNalada({usi:'vpred',ocas:''});
    $('.polozka',w).innerHTML=`<div class="ik">${ok?'🎀':'🐴'}</div><b>${body} z ${kola.length}</b><p style="font-weight:800">${ok?'Kůň je spokojený a nic ho nebolí!':'Na rozetu potřebuješ aspoň 10 správně.'}</p><button class="velkeTl znovu">🔁 Znovu</button>`;
    $('.znovu',w).onclick=()=>{ A.route(); };
    if(ok) oslava(nova?'Nová rozeta za krmení! 🎀':'Výborně!');
  }
  kolo();
};

/* =================================================================== */
/* VYČISTI KONĚ */
I.vycisti=function(g){
  const w=h(`<div class="hra">${hlava(g)}<div class="panel" style="text-align:center"><b class="ukol" style="font-family:var(--head);font-size:26px">1. Hřbílkem dolů bláto</b><p class="napoveda" style="margin:2px 0 8px;font-weight:800;color:var(--muted)">Drhni prstem po koni, dokud není čistý.</p>
    <div class="cisteni"><canvas width="840" height="620"></canvas></div><div class="ukazatel"><i></i></div>
    <div class="nastroje"><span class="tl on n1">🟠 Hřbílko</span><span class="tl n2">🧹 Kartáč</span><span class="tl n3">🪝 Kopytní háček</span></div></div></div>`);
  app.appendChild(w);
  const box=$('.cisteni',w), cv=$('canvas',box), ctx=cv.getContext('2d');
  let kk=Kun.vytvor({barva:'hnedak',odznak:'hvezda',ponozky:[1,0,0,1],seed:7,usi:'stranou'});
  box.prepend(kk.el);
  const maska=document.createElement('canvas'); maska.width=840; maska.height=620; const mctx=maska.getContext('2d');
  let faze=1, celkem=1, hotovo=false;
  const kl=kk.el.cloneNode(true); kl.setAttribute('width','840'); kl.setAttribute('height','620'); kl.setAttribute('xmlns','http://www.w3.org/2000/svg');
  const img=new Image();
  img.onload=()=>{ mctx.drawImage(img,0,0,840,620); vrstva(1); };
  img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(kl));
  function vrstva(f){
    ctx.globalCompositeOperation='source-over'; ctx.clearRect(0,0,840,620);
    const r=Math.random;
    if(f===1){ for(let i=0;i<70;i++){ const x=160+r()*560,y=160+r()*440; ctx.fillStyle=['#6b4a2b','#7d5733','#5a3d22'][i%3]; ctx.beginPath(); ctx.ellipse(x,y,30+r()*50,22+r()*36,r()*3,0,6.283); ctx.fill(); }
      for(let i=0;i<120;i++){ ctx.fillStyle='rgba(60,38,20,.6)'; ctx.beginPath(); ctx.arc(160+r()*560,160+r()*440,3+r()*7,0,6.283); ctx.fill(); } }
    else { for(let i=0;i<2400;i++){ ctx.fillStyle=`rgba(235,222,196,${.5+r()*.5})`; ctx.fillRect(140+r()*600,120+r()*480,3+r()*5,3+r()*5); } ctx.fillStyle='rgba(235,222,196,.55)'; ctx.fillRect(140,120,600,480); }
    ctx.globalCompositeOperation='destination-in'; ctx.drawImage(maska,0,0);
    ctx.globalCompositeOperation='destination-out';
    celkem=pocitej()||1; ukazatel();
  }
  function pocitej(){ const d=ctx.getImageData(0,0,840,620).data; let n=0; for(let i=3;i<d.length;i+=32) if(d[i]>40) n++; return n; }
  function ukazatel(){ const zbyva=pocitej(); const proc=Math.round((1-zbyva/celkem)*100); $('.ukazatel i',w).style.width=Math.max(0,proc)+'%'; return proc; }
  let tah=false, lp=null, kontrola=0;
  const bodC=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*840,(e.clientY-r.top)/r.height*620];};
  function drhni(p){ ctx.beginPath(); ctx.arc(p[0],p[1],faze===1?44:52,0,6.283); ctx.fill(); if(lp){ ctx.lineWidth=faze===1?88:104; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(lp[0],lp[1]); ctx.lineTo(p[0],p[1]); ctx.stroke(); } lp=p; }
  cv.addEventListener('pointerdown',e=>{ if(faze>2||hotovo) return; tah=true; lp=null; cv.setPointerCapture(e.pointerId); drhni(bodC(e)); Snd.init(); });
  cv.addEventListener('pointermove',e=>{ if(!tah) return; drhni(bodC(e)); const t=performance.now(); if(t-kontrola>260){ kontrola=t; Snd.ton(140+Math.random()*60,.05,'sawtooth',.025); const p=ukazatel(); if(p>=93) dalsiFaze(); } });
  const konecTahu=()=>{ if(!tah) return; tah=false; lp=null; const p=ukazatel(); if(p>=93) dalsiFaze(); };
  cv.addEventListener('pointerup',konecTahu); cv.addEventListener('pointercancel',konecTahu);
  function dalsiFaze(){
    if(faze===1){ faze=2; Snd.dobre(); $('.n1',w).classList.remove('on'); $('.n2',w).classList.add('on'); $('.ukol',w).textContent='2. Kartáčem smeť prach'; $('.napoveda',w).textContent='Teď je kůň zaprášený. Kartáčuj po srsti.'; vrstva(2); }
    else if(faze===2){ faze=3; Snd.dobre(); ctx.clearRect(0,0,840,620); $('.n2',w).classList.remove('on'); $('.n3',w).classList.add('on'); $('.ukol',w).textContent='3. Vyčisti všechna čtyři kopyta'; $('.napoveda',w).textContent='Klepni na každé kopyto a vydloubni z něj kamínky.'; $('.ukazatel i',w).style.width='0%'; kopyta(); }
  }
  function kopyta(){
    let zbyva=4;
    ['LF','RF','LH','RH'].forEach(n=>{ const c=kk.nohy[n].C; const b=h(`<button class="kopytoCil" aria-label="Kopyto">🪨</button>`); b.style.left=((c[0]+2)/420*100)+'%'; b.style.top=((c[1]+7)/310*100)+'%'; box.appendChild(b);
      b.onclick=()=>{ b.disabled=true; b.textContent='✨'; b.style.animation='none'; b.style.borderStyle='solid'; b.style.borderColor='#2fa865'; Snd.cvak(); Snd.dobre(); zbyva--; $('.ukazatel i',w).style.width=((4-zbyva)*25)+'%'; if(zbyva===0) setTimeout(konec,500); }; });
  }
  function konec(){
    hotovo=true; $$('.kopytoCil',box).forEach(b=>b.remove());
    const novy=Kun.vytvor({barva:'hnedak',odznak:'hvezda',ponozky:[1,0,0,1],seed:7,usi:'vpred'}); kk.el.replaceWith(novy.el); kk=novy;
    $('.ukol',w).textContent='Hotovo! Kůň se leskne ✨'; $('.napoveda',w).textContent='Teď je čistý, spokojený a může jít na vyjížďku.';
    for(let i=0;i<14;i++){ const s=h(`<span style="position:absolute;font-size:30px;left:${20+Math.random()*60}%;top:${20+Math.random()*50}%">✨</span>`); box.appendChild(s); s.animate([{opacity:0,transform:'scale(.3)'},{opacity:1,transform:'scale(1.2)'},{opacity:0,transform:'scale(.6)'}],{duration:1400,delay:i*90,fill:'forwards'}); }
    const nova=udelRozetu('vycisti'); oslava(nova?'Nová rozeta za čištění! 🎀':'Kůň je čistý!');
    $('.nastroje',w).innerHTML='<button class="velkeTl znovu">🔁 Znovu</button>'; $('.znovu',w).onclick=()=>A.route();
  }
};

/* =================================================================== */
/* DOSTIHY PRO DVA */
I.dostihy=function(g){
  const w=h(`<div class="hra dostihy">${hlava(g)}<div class="drahaWrap" style="aspect-ratio:1000/430;background:linear-gradient(180deg,#bfe2f6,#eef8fd 40%,#fff 40%)"><div class="drahy"></div><div class="overlay"><div><b>Dostihy pro dva</b><p style="font-weight:800">Každá ťuká na své tlačítko co nejrychleji.<br>Čí kůň bude první v cíli?</p><button class="velkeTl start">Připravit, pozor… ▶</button></div></div></div>
    <div class="tlHraci"><button class="t0" style="background:#e05a9a"></button><button class="t1" style="background:#3f8fd2"></button></div></div>`);
  app.appendChild(w);
  const draha=$('.drahy',w), ov=$('.overlay',w);
  draha.innerHTML=`<svg viewBox="0 0 1000 430" style="position:absolute;inset:0;width:100%;height:100%"><rect x="0" y="172" width="1000" height="258" fill="#fff"/><path d="M0 300 L1000 300" stroke="#dbe8f3" stroke-width="3" stroke-dasharray="18 12"/><g transform="translate(900 0)"><rect x="0" y="172" width="14" height="258" fill="#1d2944"/>${Array.from({length:16},(_,i)=>`<rect x="${i%2?0:7}" y="${172+i*16}" width="7" height="16" fill="#fff"/>`).join('')}</g><text x="918" y="160" font-size="34" font-weight="800" font-family="Baloo 2,sans-serif" fill="#1d2944">🏁 cíl</text></svg>`;
  const barvy=[{barva:'palomino',typ:'island'},{barva:'vranik',odznak:'lysina',ponozky:[1,1,1,1]}];
  const hraci=[0,1].map(i=>{ const k=Kun.vytvor(Object.assign({seed:i+2},barvy[i])); k.krok(0); const d=h(`<div class="kunHra" style="width:19%;top:${i?63.5:34.5}%;left:0"></div>`); d.appendChild(k.el); draha.appendChild(d);
    d.insertAdjacentHTML('beforeend',`<div style="position:absolute;left:4%;top:-14%;background:${i?'#3f8fd2':'#e05a9a'};color:#fff;border-radius:999px;padding:0 10px;font-weight:900;font-size:clamp(12px,1.8vw,18px)" class="jm"></div>`); Kun.animuj(k); return{k,d,x:0,v:0}; });
  poUklidu(()=>hraci.forEach(p=>Kun.zastav(p.k)));
  function jmena(){ [0,1].forEach(i=>{ $('.t'+i,w).textContent=(i?'🔵 ':'🔴 ')+store.jmena[i]+' – ťukej!'; $('.jm',hraci[i].d).textContent=store.jmena[i]; }); }
  jmena();
  let bezi=false, raf=0, last=0;
  function start(){
    ov.innerHTML='<div><b class="odp" style="font-size:90px;background:none;box-shadow:none">3</b></div>'; ov.hidden=false;
    hraci.forEach(p=>{p.x=0;p.v=0;p.k.chod('stuj');}); poloha();
    let n=3; Snd.ton(500,.15,'square',.08);
    const tik=setInterval(()=>{ n--; if(n>0){ $('.odp',ov).textContent=n; Snd.ton(500,.15,'square',.08); } else { clearInterval(tik); ov.hidden=true; Snd.ton(900,.35,'square',.1); bezi=true; last=0; } },800);
    poUklidu(()=>clearInterval(tik));
  }
  function poloha(){ hraci.forEach(p=>p.d.style.left=(p.x*0.74)+'%'); }
  [0,1].forEach(i=>$('.t'+i,w).addEventListener('pointerdown',e=>{ e.preventDefault(); Snd.init(); if(!bezi) return; const p=hraci[i]; p.v=Math.min(42,p.v+5.2); Snd.ton(i?330:440,.04,'triangle',.05); }));
  function smycka(t){
    const dt=Math.min(.05,(t-(last||t))/1000); last=t;
    if(bezi){
      hraci.forEach(p=>{ p.v*=Math.exp(-dt*1.5); p.x+=p.v*dt; const ch=p.v<1.5?'stuj':p.v<10?'krok':p.v<22?'klus':p.v<32?'cval':'trysk'; if(p.k.stav.chod!==ch) p.k.chod(ch); });
      poloha();
      const vit=hraci.findIndex(p=>p.x>=100);
      if(vit>=0){ bezi=false; hraci.forEach(p=>p.k.chod('stuj')); const nova=udelRozetu('dostihy');
        ov.hidden=false; ov.innerHTML=`<div><b>🏆 Vítězí ${esc(store.jmena[vit])}!</b><p style="font-weight:800">Gratulujeme!</p><button class="velkeTl start">Znovu ▶</button></div>`; $('.start',ov).onclick=start; oslava(nova?'Nová rozeta za dostihy! 🎀':'🏆 '+store.jmena[vit]+'!'); }
    }
    raf=requestAnimationFrame(smycka);
  }
  raf=requestAnimationFrame(smycka); poUklidu(()=>cancelAnimationFrame(raf));
  $('.start',ov).onclick=()=>{Snd.init();start();};
};

A.route();
})();
