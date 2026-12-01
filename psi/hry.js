/* Lada + Zorka = Psi – hry. Registruje se do __app.HRY_IMPL a nakonec spustí router. */
(function(){
'use strict';
const A=window.__app, {h,$,$$,Snd,esc,md,zamichej,vyber,kun,store,uloz,poUklidu,oslava,udelRozetu,kvizMotor}=A;
const Kun=window.Pes, I=A.HRY_IMPL, app=$('#app');
const tlapka=`<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="#fff"><ellipse cx="50" cy="64" rx="22" ry="18"/><ellipse cx="26" cy="40" rx="9" ry="12" transform="rotate(-20 26 40)"/><ellipse cx="42" cy="26" rx="9" ry="12" transform="rotate(-6 42 26)"/><ellipse cx="58" cy="26" rx="9" ry="12" transform="rotate(6 58 26)"/><ellipse cx="74" cy="40" rx="9" ry="12" transform="rotate(20 74 40)"/></g></svg>`;
function hlava(g,extra){ return `<div class="hraHlava"><h1>${g.em} ${esc(g.nazev)}</h1>${extra||''}</div>`; }
function prepinace(el,volby,akt,fn){ el.innerHTML=''; volby.forEach(([v,n])=>{const t=h(`<button class="tl${v===akt?' on':''}">${n}</button>`);t.onclick=()=>{$$('.tl',el).forEach(x=>x.classList.remove('on'));t.classList.add('on');Snd.cvak();fn(v);};el.appendChild(t);}); }
const bez=s=>String(s).replace(/\*\*/g,'');
const jmenoPlemene=id=>(PLEMENA.find(p=>p.id===id)||{}).jmeno||id;

/* =================================================================== */
/* PEXESO */
const PEX_PSI=['labrador','husky','jezevcik','civava','pudl','dalmatin','bigl','kolie','mops','corgi','bernsky','chrt','samojed','jackrussell','ovcak','basset'];
const PEX_FOTO=['labrador','husky','jezevcik','civava','pudl','dalmatin','bigl','kolie','mops','corgi','bernsky','chrt','samojed','shiba','bernardyn','vlcak','basset','yorksir'];
I.pexeso=function(g){
  const nas={hraci:2,druh:'psi',pary:8};
  const w=h(`<div class="hra">${hlava(g)}<div class="panel nast">
      <h3 style="margin:0 0 6px;font-family:var(--head)">Kdo hraje?</h3><div class="tlacitka hr" style="justify-content:flex-start"></div>
      <div class="jmena" style="display:flex;gap:10px;flex-wrap:wrap;margin-top:8px"></div>
      <h3 style="margin:14px 0 6px;font-family:var(--head)">Jaké kartičky?</h3><div class="tlacitka dr" style="justify-content:flex-start"></div>
      <h3 style="margin:14px 0 6px;font-family:var(--head)">Kolik párů?</h3><div class="tlacitka pa" style="justify-content:flex-start"></div>
      <p style="margin:16px 0 0"><button class="velkeTl start">Začít hru ▶</button></p></div><div class="hraPole"></div></div>`);
  app.appendChild(w);
  const jm=$('.jmena',w);
  function kresliJmena(){ jm.innerHTML=nas.hraci===2?store.jmena.map((n,i)=>`<label class="hrac" style="border-color:${i?'#3f8fd2':'#e05a9a'}">${i?'🔵':'🔴'} <input value="${esc(n)}" maxlength="12" data-i="${i}" aria-label="Jméno hráče ${i+1}"></label>`).join(''):''; $$('input',jm).forEach(inp=>inp.oninput=()=>{store.jmena[+inp.dataset.i]=inp.value||(inp.dataset.i==='0'?'Lada':'Zorka');uloz();}); }
  prepinace($('.hr',w),[[1,'🙋 Hraju sama'],[2,'👭 Lada a Zorka proti sobě']],nas.hraci,v=>{nas.hraci=v;kresliJmena();});
  prepinace($('.dr',w),[['psi','🐶 Stejní psi'],['jmena','🏷️ Pes + plemeno'],['fotky','📸 Fotka + plemeno']],nas.druh,v=>nas.druh=v);
  prepinace($('.pa',w),[[6,'6 párů'],[8,'8 párů'],[10,'10 párů']],nas.pary,v=>nas.pary=v);
  kresliJmena();
  $('.start',w).onclick=()=>{ $('.nast',w).hidden=true; hraj(); };
  function hraj(){
    const pole=$('.hraPole',w); pole.innerHTML='';
    const n=nas.pary; let karty=[];
    if(nas.druh==='psi') vyber(PEX_PSI,n).forEach((p,i)=>{karty.push({p:i,kun:{plemeno:p}});karty.push({p:i,kun:{plemeno:p}});});
    else if(nas.druh==='jmena') vyber(PEX_PSI,n).forEach((p,i)=>{karty.push({p:i,kun:{plemeno:p}});karty.push({p:i,txt:jmenoPlemene(p)});});
    else vyber(PEX_FOTO,n).forEach((id,i)=>{const p=PLEMENA.find(x=>x.id===id);karty.push({p:i,foto:p.foto});karty.push({p:i,txt:p.jmeno});});
    karty=zamichej(karty);
    const skore=[0,0]; let na=0, tahy=0, otoc=[], zamek=false, nalezeno=0;
    const top=h(`<div class="panel" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px"><div class="skore"></div><span style="flex:1"></span><button class="tl znovu">🔁 Nová hra</button></div>`);
    pole.appendChild(top);
    $('.znovu',top).onclick=()=>{ $('.nast',w).hidden=false; pole.innerHTML=''; };
    function kresliSkore(){ $('.skore',top).innerHTML=nas.hraci===2?store.jmena.map((nm,i)=>`<div class="hrac${na===i?' na':''}" style="${na===i?`border-color:${i?'#3f8fd2':'#e05a9a'}`:''}">${i?'🔵':'🔴'} ${esc(nm)}: ${skore[i]}</div>`).join('')+`<b style="margin-left:6px">${esc(store.jmena[na])} je na tahu</b>`:`<div class="hrac na">🙋 Tahy: ${tahy}</div><div class="hrac">Páry: ${nalezeno}/${n}</div>`; }
    kresliSkore();
    const cols=karty.length<=16?4:5, rows=Math.ceil(karty.length/cols);
    const grid=h(`<div class="pex" style="grid-template-columns:repeat(${cols},minmax(0,1fr));max-width:min(100%,calc((100vh - 250px) * ${(cols/rows*1.25).toFixed(3)}));margin:0 auto"></div>`); pole.appendChild(grid);
    karty.forEach((c,i)=>{
      const k=h(`<button class="karta" aria-label="Kartička ${i+1}"><div class="zad">${tlapka}</div><div class="lic"></div></button>`);
      const lic=$('.lic',k);
      if(c.kun) lic.appendChild(kun(Object.assign({seed:c.p+5,stin:false},c.kun)));
      else if(c.foto) lic.innerHTML=`<img src="${esc(FOTO[c.foto].m)}" alt="" loading="lazy">`;
      else lic.innerHTML=`<span class="jm">${esc(c.txt)}</span>`;
      k.onclick=()=>klik(k,c); grid.appendChild(k);
    });
    function klik(el,c){
      if(zamek||el.classList.contains('otoc')) return;
      el.classList.add('otoc'); Snd.cvak(); otoc.push([el,c]);
      if(otoc.length<2) return;
      tahy++; const [[e1,c1],[e2,c2]]=otoc; otoc=[];
      if(c1.p===c2.p){ setTimeout(()=>{e1.classList.add('par');e2.classList.add('par');Snd.dobre();},300); skore[na]++; nalezeno++; kresliSkore(); if(nalezeno===n) setTimeout(konec,900); }
      else { zamek=true; setTimeout(()=>{e1.classList.remove('otoc');e2.classList.remove('otoc');zamek=false;if(nas.hraci===2){na=1-na;}kresliSkore();},1150); kresliSkore(); }
    }
    function konec(){
      const txt=nas.hraci===2?(skore[0]===skore[1]?'Remíza! Obě jste stejně šikovné.':`🏆 Vítězí ${store.jmena[skore[0]>skore[1]?0:1]}! (${Math.max(...skore)} : ${Math.min(...skore)})`):`Hotovo za ${tahy} tahů!`;
      const nova=udelRozetu('pexeso');
      top.insertAdjacentHTML('afterend',`<div class="panel" style="text-align:center;margin-bottom:12px;border:3px solid var(--c)"><b style="font-family:var(--head);font-size:30px">${esc(txt)}</b></div>`);
      oslava(nova?'Nová rozeta za pexeso! 🎀':txt);
    }
  }
};

/* =================================================================== */
/* KVÍZY */
I.kviz=g=>{ const vse=[]; KAPITOLY.forEach(k=>k.kviz.forEach(q=>vse.push(q))); kvizMotor({nazev:'Velký psí kvíz',barva:g.barva,otazky:vyber(vse,15),prah:12,idRozety:'kviz',znak:'★',konec:['‹ Domů','#/']}); };
I.poznej=g=>{
  const pool=PLEMENA.filter(p=>p.foto&&FOTO[p.foto]);
  const otazky=vyber(pool,10).map(p=>({q:'Které plemeno je na fotce?',foto:p.foto,a:[p.jmeno,...vyber(pool.filter(x=>x!==p),3).map(x=>x.jmeno)],proc:p.super}));
  kvizMotor({nazev:'Poznej plemeno',barva:g.barva,otazky,prah:8,idRozety:'poznej',znak:'★',konec:['‹ Domů','#/']});
};
I.barvy=g=>{
  const b1=vyber(BARVY_INFO,6).map((b,i)=>({q:'Jak se říká téhle barvě nebo vzoru?',kun:Object.assign({seed:i*7+3},b.o),a:[b.jmeno,...vyber(BARVY_INFO.filter(x=>x!==b),3).map(x=>x.jmeno)],proc:bez(b.p)}));
  const b2=vyber(SRST_INFO,4).map((b,i)=>({q:'Jakou srst má tento pes?',kun:Object.assign({seed:i*5+1},b.o),a:[b.jmeno.toLowerCase(),...vyber(SRST_INFO.filter(x=>x!==b),2).map(x=>x.jmeno.toLowerCase())],proc:bez(b.p)}));
  kvizMotor({nazev:'Jaká je to srst?',barva:g.barva,otazky:zamichej(b1.concat(b2)),prah:8,idRozety:'barvy',znak:'★',konec:['‹ Domů','#/']});
};
I.nalada=g=>{
  const psi=['labrador','bigl','husky','retrivr','dalmatin','kolie'];
  const kola=zamichej(NALADY.concat(NALADY));
  const otazky=kola.map((n,i)=>({q:'Co ti teď pes říká?',kun:Object.assign({},n.o,{plemeno:psi[i%psi.length],seed:i+1}),a:[n.jmeno,...vyber(NALADY.filter(x=>x!==n),3).map(x=>x.jmeno)],proc:bez(n.p)+' '+n.rada}));
  kvizMotor({nazev:'Co ti pes říká?',barva:g.barva,otazky,prah:8,idRozety:'nalada',znak:'★',konec:['‹ Domů','#/']});
};
I.strom=g=>{ kvizMotor({nazev:'Co uděláš? Bezpečně se psem',barva:g.barva,otazky:zamichej(SITUACE),prah:8,idRozety:'strom',znak:'🌳',konec:['‹ Domů','#/']}); };

/* =================================================================== */
/* MALÍŘ PSŮ */
const JMENA=['Alík','Punťa','Rex','Bety','Žeryk','Ťapka','Fifinka','Bára','Max','Rocky','Luna','Bobík','Čokl','Flíček','Sněhulka','Hafík','Pírko','Bonnie','Kuba','Mína','Balto','Togo','Lassie','Šmudla','Kometa','Fousek','Jonatán','Bruno','Daisy','Cvrček'];
const TVAR_VOLBY=[['labrador','Labrador'],['husky','Husky'],['jezevcik','Jezevčík'],['civava','Čivava'],['pudl','Pudl'],['corgi','Corgi'],['chrt','Chrt'],['mops','Mops'],['bernsky','Bernský salašník'],['ovcak','Ovčák'],['samojed','Samojed'],['dalmatin','Dalmatin'],['bigl','Bígl'],['stene','Štěňátko']];
I.malir=function(g){
  const o={plemeno:'labrador',jmeno:'',poza:'stoji',huba:'otevrena',ocas_n:'vrti',oko:'',obojek:true,postroj:false,snih:false};
  const w=h(`<div class="hra">${hlava(g)}<div class="malir"><div class="platno"><div class="jmeno"></div><div class="obr"></div><div class="tlacitka chod" style="padding:6px 0 4px"></div></div>
    <div class="panel volby">
      <h3>Jméno</h3><div style="display:flex;gap:8px"><input type="text" maxlength="16" placeholder="Jak se bude jmenovat?"><button class="tl kostka" title="Vymysli jméno">🎲</button></div>
      <h3>Jaký pes</h3><div class="tlacitka tvar"></div>
      <h3>Barva</h3><div class="barvicky"></div>
      <h3>Vzor</h3><div class="tlacitka vzor"></div>
      <h3>Uši</h3><div class="tlacitka usi"></div>
      <h3>Ocas</h3><div class="tlacitka ocas"></div>
      <h3>Srst</h3><div class="tlacitka srst"></div>
      <h3>Co dělá</h3><div class="tlacitka poza"></div>
      <h3>Nálada</h3><div class="tlacitka nal"></div>
      <h3>Navíc</h3><div class="tlacitka dop"></div>
      <div class="tlacitka" style="margin-top:16px"><button class="velkeTl nahoda" style="font-size:20px;min-height:54px">🎲 Náhodný pes</button><button class="velkeTl ulozit" style="font-size:20px;min-height:54px">💾 Do boudy</button></div>
    </div></div>
    <div class="sekce"><h2>🏠 Moje psí bouda</h2><small class="pocet"></small></div><div class="staj"></div></div>`);
  app.appendChild(w);
  let akt=null, chod='stuj';
  function kresli(){
    if(akt) Kun.zastav(akt);
    const ob=$('.obr',w); ob.innerHTML='';
    akt=Kun.vytvor(Object.assign({seed:3},o)); ob.appendChild(akt.el);
    if(chod!=='stuj'&&o.poza==='stoji'){ akt.chod(chod); Kun.animuj(akt); } else if(o.ocas_n==='vrti') Kun.animuj(akt);
    $('.jmeno',w).textContent=o.jmeno||' ';
  }
  poUklidu(()=>{ if(akt) Kun.zastav(akt); });
  const inp=$('input',w); inp.oninput=()=>{o.jmeno=inp.value;$('.jmeno',w).textContent=o.jmeno||' ';};
  $('.kostka',w).onclick=()=>{o.jmeno=JMENA[Math.random()*JMENA.length|0];inp.value=o.jmeno;Snd.cvak();kresli();};
  const vyhod=(...k)=>k.forEach(x=>delete o[x]);
  function vazby(){
    prepinace($('.tvar',w),TVAR_VOLBY,o.plemeno,v=>{o.plemeno=v;vyhod('barva','vzor','usi','ocas','srst','hustota');vazby();kresli();});
    prepinace($('.vzor',w),[['','jednobarevný'],['paleni','s pálením'],['tricolor','trikolóra'],['bila_prsa','bílá hruď'],['skvrny','puntíky'],['merle','merle'],['zihani','žíhaný'],['maska','maska'],['husky','husky'],['strakaty','strakatý'],['bernsky','bernský']],o.vzor??(Kun.TVARY[o.plemeno]||{}).vzor??'',v=>{o.vzor=v;kresli();});
    prepinace($('.usi',w),[['vztycene','vztyčené'],['klopene','klopené'],['dlouhe','dlouhé'],['polo','polovztyčené'],['ruzove','přeložené'],['netopyri','netopýří']],o.usi??(Kun.TVARY[o.plemeno]||{}).usi??'klopene',v=>{o.usi=v;kresli();});
    prepinace($('.ocas',w),[['rovny','rovný'],['prapor','praporec'],['srp','stočený'],['vrtulka','vrtulka'],['nahoru','nahoru'],['tenky','tenký'],['pahyl','pahýlek']],o.ocas??(Kun.TVARY[o.plemeno]||{}).ocas??'rovny',v=>{o.ocas=v;kresli();});
    prepinace($('.srst',w),[['kratka','krátká'],['dlouha','dlouhá'],['hunata','huňatá'],['kudrnata','kudrnatá'],['drsna','drsná']],o.srst??(Kun.TVARY[o.plemeno]||{}).srst??'kratka',v=>{o.srst=v;kresli();});
    prepinace($('.poza',w),[['stoji','🐕 stojí'],['sedi','🪑 sedí'],['lezi','🛏️ leží'],['ukloni','🎾 hraje si']],o.poza,v=>{o.poza=v;kresli();});
    prepinace($('.nal',w),[['vesely','😊 veselý'],['klidny','😐 klidný'],['ospaly','😴 spí'],['zly','😠 vrčí'],['strach','😨 bojí se']],o._nal||'vesely',v=>{o._nal=v;
      Object.assign(o,{huba:'',ocas_n:'',oko:'',usi_n:'',hlava:''});
      if(v==='vesely') Object.assign(o,{huba:'otevrena',ocas_n:'vrti'}); if(v==='ospaly') Object.assign(o,{oko:'zavrene',hlava:'dole',poza:'lezi'});
      if(v==='zly') Object.assign(o,{huba:'zuby',usi_n:'vpred',ocas_n:'nahoru'}); if(v==='strach') Object.assign(o,{usi_n:'vzad',ocas_n:'mezi_nohy',poza:'krci'});
      if(v!=='ospaly'&&v!=='strach'&&(o.poza==='krci')) o.poza='stoji'; vazby(); kresli();});
    const dop=$('.dop',w); dop.innerHTML='';
    [['obojek','🔴 obojek'],['postroj','🦺 postroj'],['snih','❄️ sníh na hřbetě']].forEach(([k,n])=>{const t=h(`<button class="tl${o[k]?' on':''}">${n}</button>`);t.onclick=()=>{o[k]=!o[k];t.classList.toggle('on',o[k]);Snd.cvak();kresli();};dop.appendChild(t);});
    const bv=$('.barvicky',w); bv.innerHTML='';
    Object.entries(Kun.BARVY).forEach(([k,B])=>{
      const t=h(`<button class="${o.barva===k?'on':''}" title="${esc(B.jmeno)}" aria-label="${esc(B.jmeno)}" style="background:${B.srst}"></button>`);
      t.onclick=()=>{o.barva=k;$$('button',bv).forEach(x=>x.classList.remove('on'));t.classList.add('on');Snd.cvak();kresli();};bv.appendChild(t);});
  }
  prepinace($('.chod',w),[['stuj','✋ Stůj'],['krok','Krok'],['klus','Klus'],['cval','Cval']],'stuj',v=>{chod=v;if(v!=='stuj'&&o.poza!=='stoji'){o.poza='stoji';vazby();}kresli();});
  $('.nahoda',w).onclick=()=>{
    const r=a=>a[Math.random()*a.length|0];
    o.plemeno=r(TVAR_VOLBY)[0]; vyhod('barva','vzor','usi','ocas','srst','hustota');
    if(Math.random()<.5) o.barva=r(Object.keys(Kun.BARVY));
    if(Math.random()<.3) o.vzor=r(['','paleni','bila_prsa','skvrny','merle','strakaty']);
    o.jmeno=r(JMENA); inp.value=o.jmeno; vazby(); kresli(); Snd.cvak();
  };
  $('.ulozit',w).onclick=()=>{
    if(!o.jmeno){ o.jmeno=JMENA[Math.random()*JMENA.length|0]; inp.value=o.jmeno; }
    const kopie=JSON.parse(JSON.stringify(o)); kopie.seed=Math.random()*1000|0; store.staj.push(kopie); if(store.staj.length>40) store.staj.shift(); uloz();
    const nova=udelRozetu('malir'); kresliStaj();
    if(nova) oslava('Nová rozeta: malířka psů! 🎀'); else { Snd.fanfara(); const t=h(`<div class="toast">${esc(o.jmeno)} je v boudě! 🏠</div>`); document.body.appendChild(t); setTimeout(()=>t.remove(),2700); }
  };
  function kresliStaj(){
    const s=$('.staj',w); s.innerHTML=''; $('.pocet',w).textContent=store.staj.length?store.staj.length+' psů':'Zatím prázdná – namaluj psa a ulož ho.';
    store.staj.slice().reverse().forEach((q,ri)=>{const i=store.staj.length-1-ri;const b=h(`<div class="box" style="position:relative"><button class="tl" style="position:absolute;right:4px;top:4px;min-height:34px;padding:0 10px;font-size:14px" aria-label="Pustit z boudy">✕</button></div>`);
      b.appendChild(kun(Object.assign({},q,{stin:true}))); b.insertAdjacentHTML('beforeend',esc(q.jmeno||''));
      $('button',b).onclick=()=>{ if(confirm(`Opravdu pustit ${q.jmeno||'psa'} z boudy?`)){ store.staj.splice(i,1); uloz(); kresliStaj(); } };
      b.onclick=e=>{ if(e.target.closest('button')) return; Object.keys(o).forEach(k=>delete o[k]); Object.assign(o,JSON.parse(JSON.stringify(q))); inp.value=o.jmeno||''; vazby(); kresli(); window.scrollTo({top:0,behavior:'smooth'}); };
      s.appendChild(b);});
  }
  vazby(); kresli(); kresliStaj();
};

/* =================================================================== */
/* AGILITY VE SNĚHU */
I.agility=function(g){
  const W=1000,HH=400,ZEM=340;
  const w=h(`<div class="hra">${hlava(g,`<div class="hrac">🏆 Rekord: <b class="rek">${store.parkur||0}</b></div>`)}
    <div class="drahaWrap"><canvas width="${W}" height="${HH}"></canvas><div class="kunHra"></div><div class="overlay"><div><b>Agility ve sněhu</b><p style="font-weight:800">Klepni kamkoli (nebo zmáčkni mezerník) a pes skočí.<br>Přeskoč překážky, balíky slámy i sněhuláky. Sbírej kostičky 🦴 a míčky 🎾.</p><div class="tlacitka vyberPsa" style="margin-bottom:12px"></div><button class="velkeTl start">Start ▶</button></div></div></div>
    <p style="text-align:center;font-weight:800;color:var(--muted)">Za 15 bodů dostaneš rozetu.</p></div>`);
  app.appendChild(w);
  const wrap=$('.drahaWrap',w), cv=$('canvas',w), ctx=cv.getContext('2d'), ov=$('.overlay',w), kh=$('.kunHra',w);
  const KX=90,KW=200,KH=KW*310/420;
  kh.style.left=(KX/W*100)+'%'; kh.style.width=(KW/W*100)+'%'; kh.style.top=((ZEM-300/310*KH)/HH*100)+'%';
  let k=null, plemeno='kolie';
  function pes(p){ plemeno=p; if(k){Kun.zastav(k);k.el.remove();} k=Kun.vytvor({plemeno:p,seed:4,stin:true,huba:'otevrena'}); kh.appendChild(k.el); k.krok(0); }
  pes('kolie');
  prepinace($('.vyberPsa',w),[['kolie','Border kolie'],['husky','Husky'],['jackrussell','Jack russell'],['corgi','Corgi']],'kolie',pes);
  let hraje=false,y=0,vy=0,rych=360,pos=0,body=0,zivoty=3,prek=[],veci=[],dalsi=1.2,blik=0,raf=0,last=0,vlocky=[];
  for(let i=0;i<60;i++) vlocky.push({x:Math.random()*W,y:Math.random()*HH,r:1+Math.random()*2.6,v:30+Math.random()*40});
  const TYPY=[{t:'skok',w:24,h:58},{t:'slama',w:64,h:42},{t:'snehulak',w:46,h:80},{t:'kmen',w:78,h:30},{t:'skok2',w:24,h:70}];
  function reset(){ y=0;vy=0;rych=360;pos=0;body=0;zivoty=3;prek=[];veci=[];dalsi=1;blik=0; }
  function skok(){ if(!hraje) return; if(y<=0.5){ vy=830; Snd.ton(520,.1,'triangle',.08); } }
  function start(){ reset(); hraje=true; ov.hidden=true; k.chod('cval'); Kun.animuj(k); last=0; cancelAnimationFrame(raf); raf=requestAnimationFrame(smycka); }
  function konec(){
    hraje=false; k.chod('stuj'); const rek=body>(store.parkur||0); if(rek){store.parkur=body;uloz();$('.rek',w).textContent=body;}
    const nova=body>=15?udelRozetu('agility',body):false;
    ov.hidden=false; ov.innerHTML=`<div><b>${body} ${body===1?'bod':body<5?'body':'bodů'}${rek?' – nový rekord! 🏆':''}</b><p style="font-weight:800">${body>=15?'Skvělý běh!':'Na rozetu potřebuješ 15 bodů.'}</p><button class="velkeTl start">Znovu ▶</button></div>`;
    $('.start',ov).onclick=e=>{e.stopPropagation();start();};
    if(nova) oslava('Nová rozeta za agility! 🎀');
  }
  $('.start',ov).onclick=e=>{e.stopPropagation();Snd.init();start();};
  wrap.addEventListener('pointerdown',e=>{ if(e.target.closest('button')) return; Snd.init(); skok(); });
  const klav=e=>{ if(e.code==='Space'||e.code==='ArrowUp'){ e.preventDefault(); if(!hraje&&!ov.hidden){start();} else skok(); } };
  addEventListener('keydown',klav);
  function kresliPrek(p){
    const x=p.x,t=p.t; ctx.save();
    if(p.shozena){ ctx.translate(x+p.w/2,ZEM); ctx.rotate(p.rot); ctx.translate(-x-p.w/2,-ZEM); ctx.globalAlpha=.6; }
    if(t==='skok'||t==='skok2'){ ctx.fillStyle='#2f7fe0'; ctx.fillRect(x,ZEM-p.h-6,6,p.h+6); ctx.fillRect(x+p.w+30,ZEM-p.h-6,6,p.h+6);
      for(let j=0;j<5;j++){ ctx.fillStyle=j%2?'#fff':'#f2b632'; ctx.fillRect(x+j*(p.w+36)/5,ZEM-p.h,(p.w+36)/5,7); } ctx.fillStyle='#e0454d'; ctx.fillRect(x+3,ZEM-p.h-14,2,10); }
    else if(t==='slama'){ ctx.fillStyle='#e8c25a'; ctx.beginPath(); ctx.roundRect(x,ZEM-p.h,p.w,p.h,8); ctx.fill(); ctx.strokeStyle='#c49a2e'; ctx.lineWidth=3; for(let i=1;i<4;i++){ctx.beginPath();ctx.moveTo(x+4,ZEM-p.h+i*p.h/4);ctx.lineTo(x+p.w-4,ZEM-p.h+i*p.h/4);ctx.stroke();} ctx.fillStyle='#fff'; ctx.fillRect(x+2,ZEM-p.h-4,p.w-4,6); }
    else if(t==='snehulak'){ ctx.fillStyle='#fff'; ctx.strokeStyle='#cfe0ee'; ctx.lineWidth=2; [[23,ZEM-20,20],[23,ZEM-50,15],[23,ZEM-70,11]].forEach(([cx,cy,r])=>{ctx.beginPath();ctx.arc(x+cx,cy,r,0,6.283);ctx.fill();ctx.stroke();});
      ctx.fillStyle='#f08a24'; ctx.beginPath(); ctx.moveTo(x+26,ZEM-70); ctx.lineTo(x+40,ZEM-68); ctx.lineTo(x+26,ZEM-66); ctx.fill(); ctx.fillStyle='#222'; ctx.fillRect(x+12,ZEM-88,22,6); ctx.fillRect(x+16,ZEM-100,14,12); }
    else { ctx.fillStyle='#7a5232'; ctx.beginPath(); ctx.roundRect(x,ZEM-p.h,p.w,p.h,14); ctx.fill(); ctx.fillStyle='#c79a66'; ctx.beginPath(); ctx.ellipse(x+p.w-10,ZEM-p.h/2,9,p.h/2-2,0,0,6.283); ctx.fill(); ctx.fillStyle='#fff'; ctx.fillRect(x+6,ZEM-p.h-4,p.w-20,6); }
    ctx.restore();
  }
  function smycka(t){
    const dt=Math.min(.04,(t-(last||t))/1000); last=t;
    if(hraje){
      rych=Math.min(660,360+body*9); pos+=rych*dt;
      vy-=2100*dt; y=Math.max(0,y+vy*dt); if(y===0&&vy<0) vy=0;
      dalsi-=dt; if(dalsi<=0){ const T=TYPY[Math.random()*TYPY.length|0]; prek.push(Object.assign({x:W+20},T)); if(Math.random()<.55) veci.push({x:W+20+T.w/2+(Math.random()<.5?0:-140),y:Math.random()<.5?ZEM-36:ZEM-160,e:Math.random()<.6?'🦴':'🎾'}); dalsi=Math.max(.9,1.05+Math.random()*1.1-body*.012)*(380/rych)*1.15+.35; }
      for(const p of prek){ p.x-=rych*dt; if(p.shozena){p.rot=Math.min(1.4,(p.rot||0)+dt*4);}
        if(!p.hotovo&&!p.shozena&&p.x<KX+170&&p.x+p.w>KX+60){ if(y<p.h-8){ p.shozena=true;p.rot=0;zivoty--;blik=1;Snd.spatne(); if(zivoty<=0){konec();} } }
        if(!p.hotovo&&p.x+p.w<KX+60){ p.hotovo=true; if(!p.shozena){ body++; Snd.dobre(); } } }
      prek=prek.filter(p=>p.x>-120);
      for(const v of veci){ v.x-=rych*dt; const hx=KX+160, hy=ZEM-y-80; if(!v.snedeno&&Math.abs(v.x-hx)<60&&Math.abs(v.y-hy)<70){ v.snedeno=true; body++; Snd.mnam(); } }
      veci=veci.filter(v=>v.x>-40&&!v.snedeno);
      blik=Math.max(0,blik-dt*1.5);
    }
    ctx.clearRect(0,0,W,HH);
    ctx.fillStyle='#c9dcec'; ctx.beginPath(); ctx.moveTo(0,250); for(let x=0;x<=W;x+=50) ctx.lineTo(x,230+Math.sin((x+pos*.1)/90)*26+Math.sin((x+pos*.1)/37)*10); ctx.lineTo(W,HH); ctx.lineTo(0,HH); ctx.fill();
    ctx.fillStyle='#e6f0f8'; ctx.beginPath(); ctx.moveTo(0,300); for(let x=0;x<=W;x+=40) ctx.lineTo(x,292+Math.sin((x+pos*.35)/120)*12); ctx.lineTo(W,HH); ctx.lineTo(0,HH); ctx.fill();
    ctx.fillStyle='#fff'; ctx.fillRect(0,ZEM,W,HH-ZEM); ctx.fillStyle='#dbe8f3'; ctx.fillRect(0,ZEM,W,3);
    for(let x=-(pos%160);x<W;x+=160){ ctx.fillStyle='rgba(150,175,200,.35)'; ctx.beginPath(); ctx.ellipse(x,ZEM+22,14,3,0,0,6.283); ctx.fill(); }
    prek.forEach(kresliPrek);
    ctx.font='44px serif'; ctx.textAlign='center'; ctx.textBaseline='middle'; veci.forEach(v=>ctx.fillText(v.e,v.x,v.y));
    ctx.fillStyle='#fff'; for(const v of vlocky){ v.y+=v.v*dt; v.x-=rych*dt*.05*(hraje?1:0); if(v.y>HH){v.y=-4;v.x=Math.random()*W;} if(v.x<0)v.x+=W; ctx.globalAlpha=.85; ctx.beginPath(); ctx.arc(v.x,v.y,v.r,0,6.283); ctx.fill(); } ctx.globalAlpha=1;
    ctx.font='bold 34px "Baloo 2",sans-serif'; ctx.textAlign='left'; ctx.fillStyle='#1d2944'; ctx.fillText('⭐ '+body,18,34); ctx.textAlign='right'; ctx.fillText('❤️'.repeat(Math.max(0,zivoty))+'🤍'.repeat(3-Math.max(0,zivoty)),W-18,34);
    const px=wrap.clientHeight/HH, nak=vy>0?-8:y>0?7:0;
    kh.style.transform=`translateY(${(-y*px).toFixed(1)}px) rotate(${nak}deg)`; kh.style.opacity=blik>0&&Math.floor(blik*12)%2?'.35':'1';
    raf=requestAnimationFrame(smycka);
  }
  raf=requestAnimationFrame(smycka);
  poUklidu(()=>{cancelAnimationFrame(raf);removeEventListener('keydown',klav);if(k)Kun.zastav(k);});
  if(A.TEST) window.__agility={get body(){return body;},get zivoty(){return zivoty;},start,skok};
};

/* =================================================================== */
/* NAJDI PAMLSEK (čich) */
I.najdi=function(g){
  const C=4,R=3,KOL=5,POKUSY=4;
  const w=h(`<div class="hra">${hlava(g,'<div class="hrac skore"></div>')}
    <div class="panel"><p style="margin:0 0 8px;font-weight:800">Pod jednou hromádkou sněhu je schovaný piškot 🍪. Klepni na hromádku – pes čichne a řekne ti, jestli je piškot blízko. Máš ${POKUSY} pokusy.</p>
    <div class="najdi"><div class="pesNos"></div><div class="mrizka"></div></div><div class="bublina"><b>Čichej!</b>Klepni na hromádku.</div></div></div>`);
  app.appendChild(w);
  const mr=$('.mrizka',w), bub=$('.bublina',w), sk=$('.skore',w);
  let kolo=0, nasel=0, cil=0, pokusy=0, hotovo=false, akt=null;
  function pes(o){ if(akt) Kun.zastav(akt); const b=$('.pesNos',w); b.innerHTML=''; akt=Kun.vytvor(Object.assign({plemeno:'bigl',seed:3},o)); b.appendChild(akt.el); if(o.ocas_n==='vrti') Kun.animuj(akt); }
  poUklidu(()=>{ if(akt) Kun.zastav(akt); });
  function noveKolo(){
    kolo++; pokusy=0; hotovo=false; cil=Math.random()*C*R|0; mr.innerHTML='';
    sk.textContent=`Kolo ${kolo}/${KOL} · nalezeno ${nasel}`;
    pes({hlava:'dole'});
    for(let i=0;i<C*R;i++){ const b=h(`<button class="hrom" aria-label="Hromádka sněhu"><svg viewBox="0 0 100 70"><path d="M6 66 Q10 30 34 26 Q44 6 62 16 Q86 14 94 66Z" fill="#fff" stroke="#cfe0ee" stroke-width="3"/><circle cx="40" cy="36" r="4" fill="#e6f0f8"/></svg></button>`); b.onclick=()=>klik(i,b); mr.appendChild(b); }
    bub.innerHTML='<b>Čichej!</b>Klepni na hromádku.';
  }
  function klik(i,b){
    if(hotovo||b.disabled) return; b.disabled=true; pokusy++;
    [0,.1,.2].forEach(d=>Snd.ton(900+Math.random()*300,.05,'triangle',.05,d));
    if(i===cil){ hotovo=true; nasel++; b.innerHTML='<span style="font-size:44px">🍪</span>'; Snd.mnam(); Snd.dobre(); pes({huba:'otevrena',ocas_n:'vrti'}); bub.innerHTML=`<b>🎉 Našla jsi ho na ${pokusy}. pokus!</b>Pes je nadšený. Mňam!`; return dalsi(); }
    const dx=Math.abs(i%C-cil%C), dy=Math.abs((i/C|0)-(cil/C|0)), d=Math.max(dx,dy);
    b.innerHTML='<span style="font-size:30px;opacity:.5">🕳️</span>';
    const t=d<=1?['🔥 Horko!','Piškot je hned vedle! Pes vrtí ocasem.']:d===2?['🙂 Teplo','Pes něco cítí. Jsi blízko.']:['🥶 Zima','Tady nic. Pes čichá jinam.'];
    pes(d<=1?{hlava:'dole',ocas_n:'vrti'}:{hlava:'dole'});
    if(pokusy>=POKUSY){ hotovo=true; const p=mr.children[cil]; p.innerHTML='<span style="font-size:44px">🍪</span>'; bub.innerHTML=`<b>${t[0]} – a pokusy došly.</b>Piškot byl tady. Pes ho zbaští sám 😄`; Snd.spatne(); return dalsi(); }
    bub.innerHTML=`<b>${t[0]}</b>${t[1]} Zbývá ${POKUSY-pokusy} ${POKUSY-pokusy===1?'pokus':'pokusy'}.`;
  }
  function dalsi(){
    sk.textContent=`Kolo ${kolo}/${KOL} · nalezeno ${nasel}`;
    const tl=h(`<p style="text-align:center;margin:10px 0 0"><button class="velkeTl">${kolo<KOL?'Další kolo ›':'Výsledek ›'}</button></p>`); bub.appendChild(tl);
    $('button',tl).onclick=()=>{ if(kolo<KOL) noveKolo(); else konec(); };
  }
  function konec(){
    const ok=nasel>=4, nova=ok?udelRozetu('najdi',nasel):false;
    mr.innerHTML=''; pes({huba:'otevrena',ocas_n:'vrti',poza:'sedi'});
    bub.innerHTML=`<b>${nasel} z ${KOL} piškotů!</b>${ok?'Máš čumák jako pes!':'Na rozetu potřebuješ najít aspoň 4.'}<p style="margin:10px 0 0"><button class="velkeTl znovu">🔁 Znovu</button></p>`;
    $('.znovu',bub).onclick=()=>A.route();
    if(ok) oslava(nova?'Nová rozeta: psí čumák! 🎀':'Výborně!');
  }
  noveKolo();
};

/* =================================================================== */
/* NAKRM PSA */
I.nakrm=function(g){
  const w=h(`<div class="hra">${hlava(g,'<div class="hrac skore">0 / 0</div>')}<div class="krmeni"><div class="panel kunBox" style="padding:6px"></div><div class="polozka"></div></div></div>`);
  app.appendChild(w);
  const kola=zamichej(vyber(KRMENI.filter(x=>x.ok),6).concat(vyber(KRMENI.filter(x=>!x.ok),6)));
  let i=0,body=0,akt=null;
  function pes(o){ if(akt) Kun.zastav(akt); const b=$('.kunBox',w); b.innerHTML=''; akt=Kun.vytvor(Object.assign({plemeno:'retrivr',seed:6},o)); b.appendChild(akt.el); if(o.ocas_n==='vrti'){ akt.krok(0); Kun.animuj(akt);} }
  poUklidu(()=>{ if(akt) Kun.zastav(akt); });
  function kolo(){
    const q=kola[i]; pes({poza:'sedi',huba:'otevrena'});
    $('.skore',w).textContent=`${body} / ${i}`;
    const p=$('.polozka',w);
    p.innerHTML=`<div style="font-weight:800;color:var(--muted)">${i+1}. z ${kola.length}</div><div class="ik">${q.ik}</div><b>${esc(q.jmeno)}</b><div class="tlacitka"><button class="tl ano" style="background:#e3f6ea">🐶 Dát psovi</button><button class="tl ne" style="background:#fde8e8">🚫 Nedávat</button></div><div class="vysl"></div>`;
    $('.ano',p).onclick=()=>odpoved(true); $('.ne',p).onclick=()=>odpoved(false);
  }
  function odpoved(dat){
    const q=kola[i], p=$('.polozka',w), dobre=dat===q.ok; if(dobre) body++;
    $$('.tl',p).forEach(t=>t.disabled=true);
    let txt;
    if(dat&&q.ok){ Snd.mnam(); pes({huba:'otevrena',ocas_n:'vrti'}); txt='✅ '+q.p; }
    else if(dat&&!q.ok){ Snd.spatne(); pes({poza:'krci',usi_n:'vzad',ocas_n:'mezi_nohy'}); txt='❌ Ouvej! '+q.p; }
    else if(!dat&&q.ok){ Snd.spatne(); pes({poza:'lezi',oko:'pul'}); txt='😕 Škoda, tohle by si dal rád. '+q.p; }
    else { Snd.dobre(); pes({poza:'sedi',ocas_n:'vrti'}); txt='✅ Správně, tohle mu nedávej! '+q.p; }
    $('.vysl',p).innerHTML=`<div class="proc" style="background:${dobre?'#e8f7ee':'#fdecec'}">${esc(txt)}</div><p style="margin:10px 0 0"><button class="velkeTl dalsi" style="font-size:22px;min-height:56px">${i<kola.length-1?'Další ›':'Výsledek ›'}</button></p>`;
    $('.dalsi',p).onclick=()=>{ i++; i<kola.length?kolo():konec(); };
    $('.skore',w).textContent=`${body} / ${i+1}`;
  }
  function konec(){
    const ok=body>=10, nova=ok?udelRozetu('nakrm',body):false;
    pes({huba:'otevrena',ocas_n:'vrti'});
    $('.polozka',w).innerHTML=`<div class="ik">${ok?'🎀':'🐶'}</div><b>${body} z ${kola.length}</b><p style="font-weight:800">${ok?'Pes je spokojený a nic ho nebolí!':'Na rozetu potřebuješ aspoň 10 správně.'}</p><button class="velkeTl znovu">🔁 Znovu</button>`;
    $('.znovu',w).onclick=()=>A.route();
    if(ok) oslava(nova?'Nová rozeta za krmení! 🎀':'Výborně!');
  }
  kolo();
};

/* =================================================================== */
/* VYKOUPEJ PSA */
I.vykoupej=function(g){
  const w=h(`<div class="hra">${hlava(g)}<div class="panel" style="text-align:center"><b class="ukol" style="font-family:var(--head);font-size:26px">1. Šamponem dolů bláto</b><p class="napoveda" style="margin:2px 0 8px;font-weight:800;color:var(--muted)">Drhni prstem po psovi, dokud není čistý.</p>
    <div class="cisteni"><canvas width="840" height="620"></canvas></div><div class="ukazatel"><i></i></div>
    <div class="nastroje"><span class="tl on n1">🧴 Šampon</span><span class="tl n2">🧺 Ručník</span><span class="tl n3">🪮 Hřeben</span></div></div></div>`);
  app.appendChild(w);
  const box=$('.cisteni',w), cv=$('canvas',box), ctx=cv.getContext('2d');
  let kk=Kun.vytvor({plemeno:'retrivr',seed:7,poza:'stoji',usi_n:'vzad'});
  box.prepend(kk.el);
  const maska=document.createElement('canvas'); maska.width=840; maska.height=620; const mctx=maska.getContext('2d');
  let faze=1, celkem=1, hotovo=false;
  const kl=kk.el.cloneNode(true); kl.setAttribute('width','840'); kl.setAttribute('height','620'); kl.setAttribute('xmlns','http://www.w3.org/2000/svg');
  const img=new Image(); img.onload=()=>{ mctx.drawImage(img,0,0,840,620); vrstva(1); };
  img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(kl));
  function vrstva(f){
    ctx.globalCompositeOperation='source-over'; ctx.clearRect(0,0,840,620); const r=Math.random;
    if(f===1){ for(let i=0;i<70;i++){ ctx.fillStyle=['#6b4a2b','#7d5733','#5a3d22'][i%3]; ctx.beginPath(); ctx.ellipse(140+r()*600,140+r()*460,30+r()*50,22+r()*36,r()*3,0,6.283); ctx.fill(); }
      for(let i=0;i<120;i++){ ctx.fillStyle='rgba(60,38,20,.6)'; ctx.beginPath(); ctx.arc(140+r()*600,140+r()*460,3+r()*7,0,6.283); ctx.fill(); } }
    else { for(let i=0;i<260;i++){ const x=120+r()*640,y=120+r()*480,s=4+r()*7; ctx.fillStyle=`rgba(90,170,235,${.6+r()*.35})`; ctx.beginPath(); ctx.moveTo(x,y-s*1.4); ctx.quadraticCurveTo(x+s,y,x,y+s); ctx.quadraticCurveTo(x-s,y,x,y-s*1.4); ctx.fill(); } ctx.fillStyle='rgba(120,180,230,.28)'; ctx.fillRect(120,120,640,480); }
    ctx.globalCompositeOperation='destination-in'; ctx.drawImage(maska,0,0); ctx.globalCompositeOperation='destination-out';
    celkem=pocitej()||1; ukazatel();
  }
  function pocitej(){ const d=ctx.getImageData(0,0,840,620).data; let n=0; for(let i=3;i<d.length;i+=32) if(d[i]>40) n++; return n; }
  function ukazatel(){ const proc=Math.round((1-pocitej()/celkem)*100); $('.ukazatel i',w).style.width=Math.max(0,proc)+'%'; return proc; }
  let tah=false, lp=null, kontrola=0;
  const bodC=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*840,(e.clientY-r.top)/r.height*620];};
  function drhni(p){ ctx.beginPath(); ctx.arc(p[0],p[1],48,0,6.283); ctx.fill(); if(lp){ ctx.lineWidth=96; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(lp[0],lp[1]); ctx.lineTo(p[0],p[1]); ctx.stroke(); } lp=p;
    if(faze===1&&Math.random()<.3){ const b=h(`<span class="bublinka" style="left:${p[0]/8.4}%;top:${p[1]/6.2}%"></span>`); box.appendChild(b); setTimeout(()=>b.remove(),900); } }
  cv.addEventListener('pointerdown',e=>{ if(faze>2||hotovo) return; tah=true; lp=null; cv.setPointerCapture(e.pointerId); drhni(bodC(e)); Snd.init(); });
  cv.addEventListener('pointermove',e=>{ if(!tah) return; drhni(bodC(e)); const t=performance.now(); if(t-kontrola>260){ kontrola=t; Snd.ton(faze===1?300+Math.random()*80:160,.05,faze===1?'sine':'sawtooth',.03); if(ukazatel()>=93) dalsiFaze(); } });
  const konecTahu=()=>{ if(!tah) return; tah=false; lp=null; if(ukazatel()>=93) dalsiFaze(); };
  cv.addEventListener('pointerup',konecTahu); cv.addEventListener('pointercancel',konecTahu);
  function dalsiFaze(){
    if(faze===1){ faze=2; Snd.dobre(); $('.n1',w).classList.remove('on'); $('.n2',w).classList.add('on'); $('.ukol',w).textContent='2. Ručníkem vysuš kapky'; $('.napoveda',w).textContent='Pes je mokrý. Utírej, dokud nezmizí všechny kapky.'; vrstva(2); }
    else if(faze===2){ faze=3; Snd.dobre(); ctx.clearRect(0,0,840,620); $('.n2',w).classList.remove('on'); $('.n3',w).classList.add('on'); $('.ukol',w).textContent='3. Rozčeš zacuchané chlupy'; $('.napoveda',w).textContent='Klepni na každý chuchvalec chlupů a rozčeš ho.'; $('.ukazatel i',w).style.width='0%'; chuchvalce(); }
  }
  function chuchvalce(){
    const G=kk.geom, B=kk.bod; let zbyva=4;
    [[G.xR+.15*G.BL,G.yW+.4*G.CD],[G.xc,G.yCB],[G.xF-.05*G.BL,G.yW+.55*G.CD],[G.D[0]-20*G.k,G.D[1]+18*G.k]].map(B).forEach(c=>{ const b=h(`<button class="kopytoCil" aria-label="Chuchvalec">🌀</button>`); b.style.left=(c[0]/420*100)+'%'; b.style.top=(c[1]/310*100)+'%'; box.appendChild(b);
      b.onclick=()=>{ b.disabled=true; b.textContent='✨'; b.style.animation='none'; b.style.borderStyle='solid'; b.style.borderColor='#2fa865'; Snd.cvak(); Snd.dobre(); zbyva--; $('.ukazatel i',w).style.width=((4-zbyva)*25)+'%'; if(zbyva===0) setTimeout(konec,500); }; });
  }
  function konec(){
    hotovo=true; $$('.kopytoCil',box).forEach(b=>b.remove());
    const novy=Kun.vytvor({plemeno:'retrivr',seed:7,huba:'otevrena',ocas_n:'vrti',obojek:true}); kk.el.replaceWith(novy.el); kk=novy; Kun.animuj(novy);
    novy.el.animate([{transform:'rotate(0)'},{transform:'rotate(-4deg)'},{transform:'rotate(4deg)'},{transform:'rotate(-3deg)'},{transform:'rotate(0)'}],{duration:700,iterations:2});
    $('.ukol',w).textContent='Hotovo! Pes je čistý a voňavý ✨'; $('.napoveda',w).textContent='Pořádně se otřepal – a teď by si dal pamlsek.';
    for(let i=0;i<14;i++){ const s=h(`<span style="position:absolute;font-size:30px;left:${20+Math.random()*60}%;top:${20+Math.random()*50}%">✨</span>`); box.appendChild(s); s.animate([{opacity:0,transform:'scale(.3)'},{opacity:1,transform:'scale(1.2)'},{opacity:0,transform:'scale(.6)'}],{duration:1400,delay:i*90,fill:'forwards'}); }
    const nova=udelRozetu('vykoupej'); oslava(nova?'Nová rozeta za koupání! 🎀':'Pes je čistý!');
    $('.nastroje',w).innerHTML='<button class="velkeTl znovu">🔁 Znovu</button>'; $('.znovu',w).onclick=()=>A.route();
  }
  poUklidu(()=>Kun.zastav(kk));
};

/* =================================================================== */
/* SPŘEŽENÍ PRO DVA */
I.sprezeni=function(g){
  const w=h(`<div class="hra dostihy">${hlava(g)}<div class="drahaWrap" style="aspect-ratio:1000/460;background:linear-gradient(180deg,#bfe2f6,#eef8fd 34%,#fff 34%)"><div class="drahy"></div><div class="overlay"><div><b>Spřežení pro dva</b><p style="font-weight:800">Každá ťuká na své tlačítko co nejrychleji – „Hike, hike!“<br>Čí psi dovezou saně dřív do cíle?</p><button class="velkeTl start">Připravit, pozor… ▶</button></div></div></div>
    <div class="tlHraci"><button class="t0" style="background:#e05a9a"></button><button class="t1" style="background:#3f8fd2"></button></div></div>`);
  app.appendChild(w);
  const draha=$('.drahy',w), ov=$('.overlay',w);
  draha.innerHTML=`<svg viewBox="0 0 1000 460" style="position:absolute;inset:0;width:100%;height:100%"><path d="M0 300 L1000 300" stroke="#dbe8f3" stroke-width="3" stroke-dasharray="18 12"/><g transform="translate(920 0)"><rect x="0" y="156" width="14" height="304" fill="#1d2944"/>${Array.from({length:19},(_,i)=>`<rect x="${i%2?0:7}" y="${156+i*16}" width="7" height="16" fill="#fff"/>`).join('')}</g><text x="900" y="146" font-size="34" font-weight="800" font-family="Baloo 2,sans-serif" fill="#1d2944">🏁 cíl</text></svg>`;
  const sane=c=>`<svg viewBox="0 0 120 110" class="san"><path d="M4 100 L110 100 Q118 100 118 90" stroke="#7a4a2a" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="20" y="66" width="76" height="16" rx="5" fill="${c}"/><path d="M22 82 L28 100 M90 82 L86 100" stroke="#7a4a2a" stroke-width="4"/><rect x="26" y="24" width="22" height="40" rx="9" fill="#1d2944"/><circle cx="37" cy="16" r="10" fill="#f3c9a5"/><path d="M26 14 Q37 -2 48 14Z" fill="${c}"/></svg>`;
  const tymy=[{o:{plemeno:'husky',postroj:true},b:'#e05a9a'},{o:{plemeno:'malamut',postroj:true},b:'#3f8fd2'}];
  const hraci=tymy.map((t,i)=>{
    const d=h(`<div class="tym" style="top:${i?58:28}%"></div>`); d.innerHTML=sane(t.b); const psi=[0,1].map(j=>{const k=Kun.vytvor(Object.assign({seed:i*3+j+2},t.o)); k.krok(0); const e=h('<div class="pesTym"></div>'); e.appendChild(k.el); d.appendChild(e); Kun.animuj(k); k.stav.p=j*.3; return k;});
    d.insertAdjacentHTML('beforeend',`<div class="jm" style="background:${t.b}"></div>`); draha.appendChild(d); return{d,psi,x:0,v:0};});
  poUklidu(()=>hraci.forEach(p=>p.psi.forEach(k=>Kun.zastav(k))));
  function jmena(){ [0,1].forEach(i=>{ $('.t'+i,w).textContent=(i?'🔵 ':'🔴 ')+store.jmena[i]+' – Hike!'; $('.jm',hraci[i].d).textContent=store.jmena[i]; }); }
  jmena();
  let bezi=false, raf=0, last=0;
  function start(){
    ov.innerHTML='<div><b class="odp" style="font-size:90px;background:none;box-shadow:none">3</b></div>'; ov.hidden=false;
    hraci.forEach(p=>{p.x=0;p.v=0;p.psi.forEach(k=>k.chod('stuj'));}); poloha();
    let n=3; Snd.ton(500,.15,'square',.08);
    const tik=setInterval(()=>{ n--; if(n>0){ $('.odp',ov).textContent=n; Snd.ton(500,.15,'square',.08); } else { clearInterval(tik); ov.hidden=true; Snd.ton(900,.35,'square',.1); bezi=true; last=0; } },800);
    poUklidu(()=>clearInterval(tik));
  }
  function poloha(){ hraci.forEach(p=>p.d.style.left=(p.x*0.66)+'%'); }
  [0,1].forEach(i=>$('.t'+i,w).addEventListener('pointerdown',e=>{ e.preventDefault(); Snd.init(); if(!bezi) return; const p=hraci[i]; p.v=Math.min(40,p.v+5); Snd.ton(i?330:440,.04,'triangle',.05); }));
  function smycka(t){
    const dt=Math.min(.05,(t-(last||t))/1000); last=t;
    if(bezi){
      hraci.forEach(p=>{ p.v*=Math.exp(-dt*1.5); p.x+=p.v*dt; const ch=p.v<1.5?'stuj':p.v<12?'krok':p.v<26?'klus':'cval'; p.psi.forEach(k=>{ if(k.stav.chod!==ch) k.chod(ch); }); });
      poloha();
      const vit=hraci.findIndex(p=>p.x>=100);
      if(vit>=0){ bezi=false; hraci.forEach(p=>p.psi.forEach(k=>k.chod('stuj'))); const nova=udelRozetu('sprezeni');
        ov.hidden=false; ov.innerHTML=`<div><b>🏆 Vítězí ${esc(store.jmena[vit])}!</b><p style="font-weight:800">Whoa! Psi dostanou pamlsek.</p><button class="velkeTl start">Znovu ▶</button></div>`; $('.start',ov).onclick=start; oslava(nova?'Nová rozeta za spřežení! 🎀':'🏆 '+store.jmena[vit]+'!'); }
    }
    raf=requestAnimationFrame(smycka);
  }
  raf=requestAnimationFrame(smycka); poUklidu(()=>cancelAnimationFrame(raf));
  $('.start',ov).onclick=()=>{Snd.init();start();};
};

A.route();
})();
