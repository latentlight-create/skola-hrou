/* Pes – parametrický SVG pes pro stránku „Lada + Zorka = Psi“.
   Z jednoho modelu je jezevčík, čivava, husky, pudl, doga… (TVARY = plemena),
   barvy a vzory srsti, typy srsti, uši, ocasy, nálady, pózy (stojí, sedí, leží, úklona, krčí se)
   a chody (krok, klus, cval, trysk). Kouká doprava, viewBox 0 0 420 310, zem y = 300.
   API je stejné jako u koně (kun.js): Pes.vytvor(o) → {el, chod, krok, nohy, kohoutek, stav, onDopad}. */
(function(){
'use strict';
const NS='http://www.w3.org/2000/svg', ZEM=300, VB='0 0 420 310', RAD=Math.PI/180;
let UID=0;

/* ---------- barvy ---------- */
function rgb(h){h=String(h).replace('#','');if(h.length===3)h=h.replace(/./g,'$&$&');const n=parseInt(h,16);return[n>>16&255,n>>8&255,n&255];}
function hex(a){return'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');}
function mix(a,b,t){const A=rgb(a),B=rgb(b);return hex(A.map((v,i)=>v+(B[i]-v)*t));}
const tmav=(c,t)=>mix(c,'#000000',t), svet=(c,t)=>mix(c,'#ffffff',t);
const jas=c=>{const[r,g,b]=rgb(c);return(r*299+g*587+b*114)/1000;};

const BARVY={
  cerna:     {jmeno:'Černá',srst:'#262220',lesk:.1},
  cokoladova:{jmeno:'Čokoládová',srst:'#5e3621'},
  zluta:     {jmeno:'Žlutá',srst:'#e2bf86'},
  zlata:     {jmeno:'Zlatá',srst:'#d6973f'},
  cervena:   {jmeno:'Ryzá (červená)',srst:'#b3602a'},
  plava:     {jmeno:'Plavá',srst:'#d8b07a'},
  seda:      {jmeno:'Šedá',srst:'#83868d'},
  bila:      {jmeno:'Bílá',srst:'#f5f3ee'},
  kremova:   {jmeno:'Krémová',srst:'#eedcb9'},
  modra:     {jmeno:'Modrošedá',srst:'#6b7584'},
  vlci:      {jmeno:'Vlčí šedá',srst:'#8a8073'}
};
const BILA='#f7f5f0';

/* ---------- plemena (tvar + barvy) ---------- */
const ZAKLAD={nohy:1,delka:1,hrud:1,tuck:.25,krk:1,krkUhel:52,lebka:1,cumak:1,cumakH:1,nos:1,oci:1,usi:'klopene',ucho:1,
  ocas:'rovny',ocasD:1,srst:'kratka',hustota:1,barva:'zluta',vzor:'',druha:'#c98a46',kost:1,jazyk:'#e8798a',okoBarva:'#3b2414'};
const TVARY={
  labrador:{barva:'zluta'},
  retrivr:{barva:'zlata',srst:'dlouha',ocas:'prapor'},
  ovcak:{nohy:1.02,delka:1.12,tuck:.3,cumak:1.2,cumakH:.95,usi:'vztycene',ucho:1.25,ocas:'prapor',barva:{srst:'#c4853a'},vzor:'sedlo',krkUhel:42},
  husky:{usi:'vztycene',ucho:.95,ocas:'srp',srst:'hunata',barva:'seda',vzor:'husky',okoBarva:'#5aa9e6',cumak:1.05},
  jezevcik:{nohy:.42,delka:1.4,hrud:1.12,tuck:.1,krk:.9,cumak:1.25,cumakH:.85,usi:'dlouhe',ucho:.75,ocas:'tenky',barva:'cervena'},
  civava:{nohy:.75,delka:.72,hrud:.82,tuck:.3,krk:.85,lebka:1.3,cumak:.45,cumakH:.8,usi:'vztycene',ucho:1.55,ocas:'srp',ocasD:.7,barva:'plava',oci:1.5,kost:.75},
  pudl:{nohy:1.1,delka:.92,tuck:.35,krk:1.25,krkUhel:60,cumak:1.25,cumakH:.85,usi:'dlouhe',ucho:1,ocas:'nahoru',srst:'kudrnata',barva:'cerna'},
  dalmatin:{nohy:1.05,delka:1.02,tuck:.35,usi:'klopene',ocas:'tenky',barva:'bila',vzor:'skvrny'},
  bigl:{nohy:.82,delka:.95,usi:'dlouhe',ucho:.85,ocas:'nahoru',vzor:'tricolor',barva:{srst:'#c98a46'}},
  kolie:{srst:'dlouha',usi:'polo',ocas:'prapor',barva:'cerna',vzor:'bila_prsa',cumak:1.05},
  mops:{nohy:.7,delka:.82,hrud:1.12,tuck:0,krk:.65,krkUhel:40,lebka:1.15,cumak:.22,cumakH:1,usi:'ruzove',ucho:.9,ocas:'vrtulka',barva:'plava',vzor:'maska',oci:1.45,kost:1.15},
  buldocek:{nohy:.72,delka:.85,hrud:1.15,tuck:.15,krk:.7,krkUhel:42,lebka:1.15,cumak:.28,cumakH:1.1,usi:'netopyri',ucho:1.2,ocas:'pahyl',barva:{srst:'#4b3b2f'},vzor:'zihani',oci:1.35,kost:1.2},
  corgi:{nohy:.45,delka:1.2,hrud:1.05,tuck:.1,usi:'vztycene',ucho:1.35,ocas:'pahyl',srst:'hunata',hustota:.5,barva:{srst:'#cf7a32'},vzor:'bila_prsa',cumak:.95},
  jackrussell:{nohy:.85,delka:.95,usi:'klopene',ucho:.7,ocas:'nahoru',ocasD:.7,barva:'bila',vzor:'strakaty',druha:'#b8743a'},
  bernsky:{delka:1.05,hrud:1.15,srst:'dlouha',usi:'klopene',ocas:'prapor',barva:'cerna',vzor:'bernsky',druha:'#b0602a',kost:1.2},
  doga:{nohy:1.3,delka:1.05,hrud:1.1,tuck:.35,krk:1.25,cumak:1.3,cumakH:1.25,usi:'klopene',ocas:'tenky',barva:'plava',vzor:'maska',kost:1.3},
  chrt:{nohy:1.3,delka:1.05,hrud:1.15,tuck:.85,krk:1.3,krkUhel:45,lebka:.8,cumak:1.4,cumakH:.7,usi:'ruzove',ocas:'tenky',ocasD:1.2,barva:'bila',vzor:'fleky',druha:'#b07a48',kost:.85},
  vlkodav:{nohy:1.3,hrud:1.1,tuck:.6,krk:1.2,cumak:1.25,usi:'ruzove',ocas:'tenky',srst:'drsna',barva:'seda',kost:1.2},
  shiba:{nohy:.9,usi:'vztycene',ucho:.95,ocas:'srp',barva:{srst:'#cf7f36'},vzor:'bila_prsa',srst:'hunata',hustota:.5},
  samojed:{usi:'vztycene',ucho:.8,ocas:'srp',srst:'hunata',hustota:1.3,barva:'bila',huba:'otevrena'},
  vlcak:{nohy:1.1,delka:1.12,tuck:.4,cumak:1.2,usi:'vztycene',ucho:.9,ocas:'prapor',srst:'hunata',hustota:.5,barva:'vlci',vzor:'vlk',okoBarva:'#c99a3a'},
  vlk:{nohy:1.1,delka:1.12,tuck:.4,cumak:1.2,usi:'vztycene',ucho:.85,ocas:'prapor',srst:'hunata',hustota:.6,barva:'vlci',vzor:'vlk',okoBarva:'#c99a3a'},
  fousek:{nohy:1.05,srst:'drsna',usi:'klopene',ocas:'rovny',barva:{srst:'#8e8173'},vzor:'fleky',druha:'#5b3a22'},
  chodsky:{srst:'dlouha',usi:'vztycene',ucho:1.05,ocas:'prapor',barva:'cerna',vzor:'paleni'},
  krysarik:{nohy:.85,delka:.8,lebka:1.15,cumak:.7,usi:'vztycene',ucho:1.35,ocas:'tenky',ocasD:.7,barva:'cerna',vzor:'paleni',oci:1.3,kost:.8},
  terier:{nohy:.58,delka:1.2,srst:'drsna',usi:'klopene',ucho:.9,ocas:'rovny',barva:{srst:'#8b939e'}},
  yorksir:{nohy:.6,delka:.85,lebka:1.1,cumak:.65,usi:'vztycene',ucho:1.1,srst:'hedvabna',ocas:'nahoru',barva:{srst:'#5b6577'},vzor:'paleni',druha:'#c99456'},
  bernardyn:{nohy:1.02,delka:1.1,hrud:1.25,krk:.9,lebka:1.25,cumak:.9,cumakH:1.35,usi:'klopene',ocas:'prapor',barva:'bila',vzor:'bernardyn',druha:'#a8582a',kost:1.3},
  kokr:{nohy:.85,srst:'dlouha',usi:'dlouhe',ucho:1.15,ocas:'pahyl',barva:'zlata'},
  basset:{nohy:.42,delka:1.3,hrud:1.25,cumak:1.25,cumakH:1.25,usi:'dlouhe',ucho:1.6,ocas:'nahoru',vzor:'tricolor',barva:{srst:'#c98a46'},kost:1.25},
  malamut:{nohy:1.02,hrud:1.15,usi:'vztycene',ucho:.85,ocas:'srp',srst:'hunata',barva:{srst:'#4e4a48'},vzor:'husky',kost:1.2,okoBarva:'#5b3a1e'},
  bloodhound:{cumak:1.3,cumakH:1.3,usi:'dlouhe',ucho:1.5,ocas:'tenky',barva:{srst:'#a85a2c'},vzor:'sedlo'},
  basenji:{usi:'vztycene',ucho:1.05,ocas:'vrtulka',barva:{srst:'#b8662e'},vzor:'bila_prsa',tuck:.4},
  chowchow:{nohy:.85,hrud:1.15,krk:.7,usi:'vztycene',ucho:.6,ocas:'srp',srst:'hunata',hustota:1.5,barva:{srst:'#c5772e'},jazyk:'#3c3f8a',cumak:.75,cumakH:1.1},
  novofundland:{delka:1.1,hrud:1.25,srst:'dlouha',usi:'klopene',ocas:'prapor',barva:'cerna',kost:1.3,lebka:1.15},
  akita:{usi:'vztycene',ucho:.8,ocas:'srp',srst:'hunata',hustota:.6,barva:{srst:'#c9844a'},vzor:'bila_prsa',kost:1.15},
  dingo:{usi:'vztycene',ocas:'prapor',barva:{srst:'#cf9a55'},vzor:'bila_prsa',tuck:.4},
  stene:{nohy:.75,delka:.78,hrud:.95,tuck:.05,krk:.75,lebka:1.35,cumak:.6,cumakH:.9,usi:'klopene',ucho:1.1,ocas:'rovny',ocasD:.6,oci:1.4,kost:1.1}
};

/* ---------- matice ---------- */
const I=[1,0,0,1,0,0];
function mul(A,B){return[A[0]*B[0]+A[2]*B[1],A[1]*B[0]+A[3]*B[1],A[0]*B[2]+A[2]*B[3],A[1]*B[2]+A[3]*B[3],A[0]*B[4]+A[2]*B[5]+A[4],A[1]*B[4]+A[3]*B[5]+A[5]];}
const T=(x,y)=>[1,0,0,1,x,y];
function R(deg,cx,cy){const c=Math.cos(deg*RAD),s=Math.sin(deg*RAD);return mul(T(cx,cy),mul([c,s,-s,c,0,0],T(-cx,-cy)));}
const ap=(M,p)=>[M[0]*p[0]+M[2]*p[1]+M[4],M[1]*p[0]+M[3]*p[1]+M[5]];
const mstr=M=>'matrix('+M.map(v=>+v.toFixed(4)).join(' ')+')';

/* ---------- cesty ---------- */
const f1=v=>+v.toFixed(1);
const P2=p=>f1(p[0])+' '+f1(p[1]);
function cr(pts,closed){
  const n=pts.length; if(n<2) return '';
  let d='M'+P2(pts[0]);
  const P=i=>closed?pts[(i+n)%n]:pts[Math.max(0,Math.min(n-1,i))];
  const last=closed?n:n-1;
  for(let i=0;i<last;i++){const p0=P(i-1),p1=P(i),p2=P(i+1),p3=P(i+2);
    d+=' C'+f1(p1[0]+(p2[0]-p0[0])/6)+' '+f1(p1[1]+(p2[1]-p0[1])/6)+' '+f1(p2[0]-(p3[0]-p1[0])/6)+' '+f1(p2[1]-(p3[1]-p1[1])/6)+' '+P2(p2);}
  return d+(closed?'Z':'');
}
function crBody(pts,closed,kolik){ /* body na Catmull-Rom křivce */
  const n=pts.length,out=[];const P=i=>closed?pts[(i+n)%n]:pts[Math.max(0,Math.min(n-1,i))];
  const last=closed?n:n-1;
  for(let i=0;i<last;i++){const p0=P(i-1),p1=P(i),p2=P(i+1),p3=P(i+2);
    const b1=[p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6],b2=[p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6];
    for(let j=0;j<kolik;j++){const t=j/kolik,u=1-t;out.push([u*u*u*p1[0]+3*u*u*t*b1[0]+3*u*t*t*b2[0]+t*t*t*p2[0],u*u*u*p1[1]+3*u*u*t*b1[1]+3*u*t*t*b2[1]+t*t*t*p2[1],i+t]);}}
  return out;
}
function kapsle(A,B,wa,wb){
  const dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,ra=wa/2,rb=wb/2;
  return 'M'+f1(A[0]+nx*ra)+' '+f1(A[1]+ny*ra)+'L'+f1(B[0]+nx*rb)+' '+f1(B[1]+ny*rb)
   +'A'+f1(rb)+' '+f1(rb)+' 0 0 0 '+f1(B[0]-nx*rb)+' '+f1(B[1]-ny*rb)
   +'L'+f1(A[0]-nx*ra)+' '+f1(A[1]-ny*ra)+'A'+f1(ra)+' '+f1(ra)+' 0 0 0 '+f1(A[0]+nx*ra)+' '+f1(A[1]+ny*ra)+'Z';
}
function rnd(seed){let a=seed>>>0||1;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function blob(cx,cy,r,k,rand,ry){const pts=[],n=9;ry=ry||r;for(let i=0;i<n;i++){const a=i/n*Math.PI*2,q=1-k/2+rand()*k;pts.push([cx+Math.cos(a)*r*q,cy+Math.sin(a)*ry*q]);}return cr(pts,true);}
function ik(root,cil,L1,L2,predni){
  let dx=cil[0]-root[0],dy=cil[1]-root[1],d=Math.hypot(dx,dy);
  d=Math.max(Math.abs(L1-L2)+1,Math.min(L1+L2-.01,d));
  const a=Math.atan2(dx,dy), b=Math.acos(Math.max(-1,Math.min(1,(L1*L1+d*d-L2*L2)/(2*L1*d))));
  const u=predni?a+b:a-b, J=[root[0]+Math.sin(u)*L1,root[1]+Math.cos(u)*L1];
  const v=Math.atan2(cil[0]-J[0],cil[1]-J[1]);
  return{J,F:[J[0]+Math.sin(v)*L2,J[1]+Math.cos(v)*L2],u,v};
}
/* obrys s chlupy: kudrnatý (kolečka) nebo huňatý (chomáčky) */
function chlupObrys(pts,typ,r,rand,maska){
  let d='';const S=crBody(pts,true,10);
  for(let i=0;i<S.length;i+=typ==='kudrnata'?2:3){
    const p=S[i],q=S[(i+1)%S.length];if(maska&&!maska(p)) continue;
    const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy)||1,nx=dy/l,ny=-dx/l; /* ven (obrys je po směru hodin) */
    if(typ==='kudrnata'||typ==='hunata'){ const rr=r*(.8+rand()*.4); const o2=typ==='hunata'?.15:.3; d+=`M${f1(p[0]+nx*rr*o2-rr)} ${f1(p[1]+ny*rr*o2)}a${f1(rr)} ${f1(rr)} 0 1 0 ${f1(rr*2)} 0a${f1(rr)} ${f1(rr)} 0 1 0 ${f1(-rr*2)} 0Z`; }
  }
  return d;
}

/* ---------- chody ---------- */
const CHODY={
  stuj: {T:1,d:1,off:{LH:0,LF:0,RH:0,RF:0},S:0,h:[0,0]},
  krok: {jmeno:'Krok', T:.8, d:.62,off:{LH:0,LF:.25,RH:.5,RF:.75},S:40,h:[18,15],ohyb:[55,45],kyv:[2,2.5],dobu:4,kmh:'5 km/h',ocas:8},
  klus: {jmeno:'Klus', T:.5, d:.42,off:{LH:0,RF:0,RH:.5,LF:.5},  S:50,h:[26,22],ohyb:[75,62],kyv:[2,1.5],dobu:2,kmh:'12 km/h',ocas:10},
  cval: {jmeno:'Cval', T:.44,d:.34,off:{LH:0,RH:.18,LF:.18,RF:.36},S:58,h:[30,26],ohyb:[85,72],kyv:[1,4],dobu:3,kmh:'25 km/h',ocas:4},
  trysk:{jmeno:'Trysk',T:.34,d:.25,off:{LH:0,RH:.08,RF:.3,LF:.38},S:70,h:[34,30],ohyb:[95,82],kyv:[1,5],dobu:4,kmh:'chrt až 70 km/h',ocas:-6}
};

/* =================================================================== */
function vytvor(o0){
  o0=o0||{};
  const tv=Object.assign({},ZAKLAD,TVARY[o0.plemeno]||{});
  const o=Object.assign({usi_n:'',ocas_n:'',huba:'',oko:'',poza:'stoji',hlava:'',seed:7,stin:true,obojek:false,postroj:false,snih:false,bahno:0},tv,o0);
  if(o0.barva===undefined&&tv.barva!==undefined) o.barva=tv.barva;
  const id='p'+(++UID), rand=rnd(o.seed);
  let B=typeof o.barva==='string'?Object.assign({},BARVY[o.barva]||BARVY.zluta):Object.assign({},BARVY.zluta,o.barva);
  const vz=o.vzor, druha=o.druha;
  /* základní barva těla podle vzoru */
  let srst=B.srst;
  if(vz==='tricolor') srst=B.srst;                   /* plavá s černým sedlem a bílou */
  if(vz==='husky') srst=BILA;                         /* bílý podklad, tmavý vršek */
  if(vz==='strakaty'||vz==='bernardyn'||vz==='skvrny') srst=BILA;
  const tmavy=B.srst;                                 /* hlavní tmavá barva vzoru */
  const daleko=c=>tmav(c,.2);

  /* ---------- geometrie ---------- */
  function geom(k,xc){
    const LEG=92*o.nohy*k, BL=200*o.delka*k, CD=76*o.hrud*k, t=o.tuck, L=o.lebka*k;
    const yE=ZEM-LEG, yCB=yE+7*k, yW=yCB-CD, xF=xc+BL/2, xR=xc-BL/2;
    const g={k,LEG,BL,CD,yCB,yW,xF,xR,xc};
    g.W=[xF-.17*BL,yW]; g.D=[xR+.02*BL,yW+.12*CD];
    g.torso=[g.W,[xc+.05*BL,yW+3*k],[xR+.26*BL,yW+2*k],[xR+.1*BL,yW+5*k],g.D,[xR-.035*BL,yW+.38*CD],[xR+.015*BL,yW+.8*CD],
      [xR+.17*BL,yW+CD*(1-.25*t)],[xR+.32*BL,yCB-CD*(.2+.42*t)],[xc+.1*BL,yCB-CD*(.05+.14*t)],[xF-.24*BL,yCB+4*k],[xF-.06*BL,yCB-.17*CD],
      [xF+.025*BL,yW+.48*CD],[xF-.04*BL,yW+.1*CD]];
    g.zadek=[xR+.04*BL,yW+.85*CD];
    /* krk a hlava */
    const NL=40*o.krk*k, a=o.krkUhel*RAD;
    g.Nt=[xF-.19*BL,yW+2*k]; g.Nb=[xF-.01*BL,yW+.6*CD];
    g.Pl=[g.Nt[0]+Math.cos(a)*NL+20*k,g.Nt[1]-Math.sin(a)*NL];
    g.Hc=[g.Pl[0]+14*L,g.Pl[1]+10*L]; g.rx=34*L; g.ry=29*L;
    g.M=37*o.cumak*k; g.mh=21*o.cumakH*k*Math.max(.85,Math.sqrt(o.lebka));
    g.mx0=g.Hc[0]+g.rx*.45; g.fx=g.mx0+g.M; g.yMt=g.Hc[1]-g.ry*.05-g.mh*.15; g.yMb=g.yMt+g.mh*1.2;
    g.Tt=[g.Hc[0]-g.rx*.15,g.Hc[1]+g.ry*.85];
    /* nohy */
    const pawH=(6+.05*LEG)*o.kost*Math.min(1.2,k+.2);
    g.pawH=pawH;
    const rF=[xF-.2*BL,yCB-14*k], rH=[xR+.2*BL,yCB-.2*CD];
    const dF=(ZEM-pawH)-rF[1], dH=(ZEM-pawH)-rH[1];
    const wk=Math.sqrt(k)*o.kost*Math.max(.75,Math.min(1.25,Math.sqrt(o.nohy)));
    g.nohy={
      LF:{koren0:rF,L:[dF*1.03*.72,dF*1.03*.28],W:[19*wk,12.5*wk,11.5*wk,10.5*wk],dx:2*k,predni:true,blizko:true},
      RF:{koren0:[rF[0]+11*k,rF[1]-3*k],L:[dF*1.03*.72,dF*1.03*.28],W:[19*wk,12.5*wk,11.5*wk,10.5*wk],dx:6*k,predni:true,blizko:false},
      LH:{koren0:rH,L:[dH*1.07*.6,dH*1.07*.4],W:[25*wk,12.5*wk,11.5*wk,10.5*wk],dx:-.07*BL,predni:false,blizko:true},
      RH:{koren0:[rH[0]+11*k,rH[1]-3*k],L:[dH*1.07*.6,dH*1.07*.4],W:[25*wk,12.5*wk,11.5*wk,10.5*wk],dx:-.05*BL,predni:false,blizko:false}
    };
    /* rozsah kvůli umístění */
    const ou=o.ucho*L, ocasL=(o.ocas==='tenky'?62:o.ocas==='pahyl'?8:o.ocas==='vrtulka'?14:44)*o.ocasD*k;
    g.xmin=Math.min(xR-(o.ocas==='srp'||o.ocas==='vrtulka'||o.ocas==='nahoru'?.2*ocasL:.7*ocasL),xR)-6*k;
    g.xmax=Math.max(g.fx+3*k,xF+4*k);
    g.ymin=Math.min(g.Hc[1]-g.ry-(o.usi==='vztycene'||o.usi==='netopyri'||o.usi==='polo'?32*ou:4*k),yW-(o.ocas==='srp'||o.ocas==='nahoru'?.8*ocasL:0));
    return g;
  }
  let g=geom(1,200);
  const k0=Math.min(1,404/(g.xmax-g.xmin),288/(ZEM-g.ymin));
  g=geom(k0,200); const posX=210-(g.xmin+g.xmax)/2; g=geom(k0,200+posX);
  const k=g.k;

  /* svislé dorovnání (nohy lehce pokrčené) */
  const nF=g.nohy.LF, posun=(ZEM-g.pawH)-(nF.L[0]+nF.L[1])*.975-nF.koren0[1];
  for(const n in g.nohy){ g.nohy[n].koren0=[g.nohy[n].koren0[0],g.nohy[n].koren0[1]+posun]; }
  const Mbody=T(0,posun);

  /* ---------- defs ---------- */
  const torsoD=cr(g.torso,true);
  const lebkaD=`M${P2([g.Hc[0]-g.rx,g.Hc[1]])}A${f1(g.rx)} ${f1(g.ry)} 0 1 0 ${P2([g.Hc[0]+g.rx,g.Hc[1]])}A${f1(g.rx)} ${f1(g.ry)} 0 1 0 ${P2([g.Hc[0]-g.rx,g.Hc[1]])}Z`;
  const r1=Math.min(g.mh*.55,8*k+g.M*.15), r2=Math.min(g.mh*.5,6*k+g.M*.1);
  const cumakD=`M${P2([g.Hc[0]+g.rx*.05,g.yMt+2*k])}L${P2([g.fx-r1,g.yMt])}Q${P2([g.fx,g.yMt])} ${P2([g.fx,g.yMt+r1])}L${P2([g.fx,g.yMb-r2])}Q${P2([g.fx,g.yMb])} ${P2([g.fx-r2,g.yMb])}L${P2([g.Hc[0]+g.rx*.2,g.yMb+2*k])}Z`;
  const brada=`M${P2([g.fx-4*k,g.yMb-1])}Q${P2([g.fx-g.M*.4,g.yMb+g.mh*.38])} ${P2([g.Hc[0]+g.rx*.15,g.Hc[1]+g.ry*.62])}L${P2([g.Hc[0],g.Hc[1]])}Z`;
  const krkPts=[g.Nt,[(g.Nt[0]+g.Pl[0])/2-4*k,(g.Nt[1]+g.Pl[1])/2],[g.Pl[0]-6*k,g.Pl[1]+2*k],[g.Hc[0]-g.rx*.3,g.Hc[1]-g.ry*.1],g.Tt,[(g.Tt[0]+g.Nb[0])/2+4*k,(g.Tt[1]+g.Nb[1])/2+4*k],g.Nb,[g.Nb[0]-.12*g.BL,g.Nb[1]+.15*g.CD],[g.Nt[0]-.1*g.BL,g.Nt[1]+.3*g.CD]];
  const krkD=cr(krkPts,true);
  let defs=`<clipPath id="${id}ct"><path d="${torsoD}"/></clipPath><clipPath id="${id}ch"><path d="${krkD}"/><path d="${lebkaD}"/><path d="${cumakD}"/><path d="${brada}"/></clipPath>`;
  defs+=`<linearGradient id="${id}gs" gradientUnits="userSpaceOnUse" x1="0" y1="${f1(g.yW-30*k)}" x2="0" y2="${f1(g.yCB+10*k)}"><stop offset="0" stop-color="#fff" stop-opacity="${.1+(B.lesk||0)*.5}"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient>`;

  /* ---------- trup ---------- */
  let trupNad='';
  const kp=(x,y)=>[g.xR+x*g.BL,g.yW+y*g.CD]; /* poměrné souřadnice v trupu */
  if(vz==='sedlo'||vz==='tricolor'||vz==='bernsky') {
    const c=vz==='bernsky'?tmavy:'#211c19';
    if(vz==='bernsky'){ trupNad+=''; }
    else trupNad+=`<path d="${cr([kp(.84,-.2),kp(.8,.25),kp(.6,.5),kp(.35,.55),kp(.12,.45),kp(-.05,.2),kp(.05,-.2),kp(.5,-.25)],true)}" fill="${c}" opacity=".93"/>`;
  }
  if(vz==='bernsky'){ /* černé tělo, bílá hruď, pálení */ }
  if(vz==='husky'){ trupNad+=`<path d="${cr([kp(1.05,-.2),kp(1,.3),kp(.75,.42),kp(.45,.46),kp(.15,.48),kp(-.06,.35),kp(-.05,-.2),kp(.5,-.25)],true)}" fill="${tmavy}"/>`; }
  if(vz==='vlk'){ trupNad+=`<path d="${cr([kp(1,-.2),kp(.95,.25),kp(.6,.4),kp(.25,.42),kp(-.05,.3),kp(0,-.2)],true)}" fill="${tmav(tmavy,.25)}" opacity=".7"/><path d="${cr([kp(.3,1.05),kp(.55,.8),kp(.85,.88),kp(1.1,.75),kp(1.1,1.2),kp(.3,1.2)],true)}" fill="${svet(tmavy,.55)}" opacity=".9"/>`; }
  if(vz==='bila_prsa'||vz==='bernsky'||vz==='tricolor'||vz==='strakaty'||vz==='husky'){
    trupNad+=`<path d="${cr([kp(1.08,.25),kp(1.02,.75),kp(.86,1.05),kp(.6,1.1),kp(.62,.95),kp(.8,.82),kp(.9,.5)],true)}" fill="${BILA}"/>`;
    if(vz==='tricolor'||vz==='husky') trupNad+=`<path d="${cr([kp(.2,1.1),kp(.4,.88),kp(.7,.92),kp(.9,1.05),kp(.5,1.2)],true)}" fill="${BILA}"/>`;
  }
  if(vz==='strakaty'){ trupNad+=`<path d="${blob(...kp(.08,.25),.12*g.BL,.4,rand,.25*g.CD)}" fill="${druha}"/>`; }
  if(vz==='bernardyn'){ trupNad+=`<path d="${cr([kp(.82,-.2),kp(.78,.45),kp(.55,.62),kp(.3,.66),kp(.06,.5),kp(-.05,.1),kp(.2,-.2)],true)}" fill="${druha}"/>`; }
  if(vz==='fleky'){ for(let i=0;i<5;i++){ const p=kp(.1+rand()*.75,.1+rand()*.55); trupNad+=`<path d="${blob(p[0],p[1],(.1+rand()*.08)*g.BL,.5,rand,(.18+rand()*.1)*g.CD)}" fill="${druha}"/>`; } if(o.srst==='drsna') for(let i=0;i<70;i++){const p=kp(rand()*1.05,rand()*1.05);trupNad+=`<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${f1(1.5*k)}" fill="#fff" opacity=".35"/>`;} }
  if(vz==='skvrny'){ for(let i=0;i<46;i++){ const p=kp(-.05+rand()*1.12,-.05+rand()*1.05); trupNad+=`<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${f1((3+rand()*4)*k)}" fill="#1f1b19"/>`; } }
  if(vz==='merle'){ for(let i=0;i<9;i++){ const p=kp(rand(),rand()*.9); trupNad+=`<path d="${blob(p[0],p[1],(.05+rand()*.07)*g.BL,.8,rand)}" fill="#26211f"/>`; } }
  if(vz==='zihani'){ for(let i=0;i<16;i++){ const x=g.xR+(i/16)*g.BL*1.05; trupNad+=`<path d="M${f1(x)} ${f1(g.yW-5)} q${f1(4*k)} ${f1(g.CD*.3)} ${f1(-2*k)} ${f1(g.CD*.6)} t${f1(3*k)} ${f1(g.CD*.6)}" fill="none" stroke="${tmav(tmavy,.4)}" stroke-width="${f1(2.2*k)}" stroke-linecap="round" opacity=".45"/>`; } }
  if(vz==='paleni'){ trupNad+=`<ellipse cx="${f1(g.xF-.06*g.BL)}" cy="${f1(g.yW+.62*g.CD)}" rx="${f1(.06*g.BL)}" ry="${f1(.14*g.CD)}" fill="${druha}"/>`; }
  if(o.bahno){ const r3=rnd(o.seed+9); for(let i=0;i<12*o.bahno;i++){const p=kp(r3(),.2+r3()*.8); trupNad+=`<path d="${blob(p[0],p[1],(4+r3()*10)*k,.7,r3)}" fill="#6b4a2b" opacity=".85"/>`;} }
  trupNad+=`<rect x="0" y="0" width="420" height="310" fill="url(#${id}gs)"/>`;

  /* srst – chlupy na obrysu, třásně */
  let chlupyZa='', chlupyPred='';
  const cTrup=srst, rch=5*k*o.hustota;
  if(o.srst==='kudrnata') chlupyZa+=`<path d="${chlupObrys(g.torso,'kudrnata',6.5*k,rand)}" fill="${cTrup}"/>`;
  if(o.srst==='hunata'){
    const horni=vz==='husky'?tmavy:cTrup, dolni=vz==='husky'||vz==='bila_prsa'?BILA:(vz==='vlk'?svet(tmavy,.55):cTrup);
    const vse=o.hustota>=1.2, r0=(3.5+3*o.hustota)*k;
    const kde=p=>vse||p[0]>g.xF-.16*g.BL||(p[0]<g.xR+.1*g.BL&&p[1]>g.yW+.35*g.CD);
    chlupyZa+=`<path d="${chlupObrys(g.torso,'hunata',r0,rand,p=>kde(p)&&p[1]<g.yW+.5*g.CD)}" fill="${horni}"/>`;
    chlupyZa+=`<path d="${chlupObrys(g.torso,'hunata',r0,rand,p=>kde(p)&&p[1]>=g.yW+.5*g.CD)}" fill="${dolni}"/>`;
  }
  if(o.srst==='drsna') chlupyZa+=`<path d="${chlupObrys(g.torso,'hunata',2.6*k,rand,p=>rand()<.6)}" fill="${cTrup}"/>`;
  if(o.srst==='dlouha'||o.srst==='hedvabna'){
    const dl=o.srst==='hedvabna'?(ZEM-g.yCB)*.75:16*k;
    const pts=[];const z=g.xR+.08*g.BL,kn=g.xF-.12*g.BL;
    for(let i=0;i<=10;i++){const x=z+(kn-z)*i/10;pts.push([x,g.yCB-g.CD*(.1+.25*o.tuck*(1-i/10))+(i%2?dl:dl*.75)*(o.srst==='hedvabna'?1:(.6+.4*Math.sin(i/10*Math.PI)))]);}
    const fr=[[z,g.yCB-g.CD*.4],...pts,[kn,g.yCB-g.CD*.3]];
    const barvaFr=vz==='tricolor'||vz==='bernsky'||vz==='bila_prsa'?BILA:cTrup;
    chlupyZa+=`<path d="${cr(fr,true)}" fill="${barvaFr}"/>`;
    chlupyZa+=`<path d="${cr([[g.xF-.08*g.BL,g.yW+.4*g.CD],[g.xF+6*k,g.yW+.7*g.CD],[g.xF-2*k,g.yCB+8*k],[g.xF-.14*g.BL,g.yCB+4*k]],true)}" fill="${vz==='bila_prsa'||vz==='bernsky'||vz==='tricolor'?BILA:cTrup}"/>`;
  }
  /* sníh na hřbetě */
  const snihD=o.snih?`<path d="${cr([[g.W[0]+6*k,g.yW-1],[g.xc,g.yW-3*k],[g.xR+.15*g.BL,g.yW-1],[g.xR+.05*g.BL,g.yW+8*k],[g.xR+.2*g.BL,g.yW+6*k],[g.xc,g.yW+7*k],[g.W[0],g.yW+5*k]],true)}" fill="#fff"/>`:'';
  /* postroj / obojek se kreslí na krk a trup */
  const postroj=o.postroj?`<path d="M${P2(kp(.78,-.02))}C${P2(kp(.82,.4))} ${P2(kp(.8,.75))} ${P2(kp(.74,1.02))}" fill="none" stroke="#d93a3a" stroke-width="${f1(7*k)}" stroke-linecap="round"/><path d="M${P2(kp(.78,.02))}L${P2(kp(.05,.04))}" stroke="#d93a3a" stroke-width="${f1(6*k)}" stroke-linecap="round"/>`:'';
  const trupG=`<g class="trup">${chlupyZa}<path d="${torsoD}" fill="${cTrup}"/><g clip-path="url(#${id}ct)">${trupNad}</g>${chlupyPred}${postroj}${snihD}</g>`;

  /* ---------- krk a hlava ---------- */
  const cHlava=vz==='husky'?BILA:srst;
  let hlNad='';
  const H=(x,y)=>[g.Hc[0]+x*g.rx,g.Hc[1]+y*g.ry];
  if(vz==='husky'){ /* tmavá čepice, bílá maska */
    hlNad+=`<path d="${cr([H(-1.3,-1.2),H(.6,-1.3),H(.75,-.55),H(.42,-.42),H(.1,-.65),H(-.1,-.15),H(-.6,.2),[g.Nb[0]-10*k,g.Nb[1]-g.CD*.4],[g.Nt[0]-10*k,g.Nt[1]-4*k]],true)}" fill="${tmavy}"/>`;
  }
  if(vz==='vlk'){ hlNad+=`<path d="${cr([H(-1.2,-1.2),H(.8,-1.2),H(.7,-.4),H(.2,-.5),H(-.3,0),[g.Nt[0],g.Nt[1]+10*k]],true)}" fill="${tmav(tmavy,.2)}" opacity=".6"/><path d="${cr([H(.2,.1),[g.fx,g.yMb-2],[g.fx-g.M*.3,g.yMb+6*k],H(-.2,.9),H(-.4,.4)],true)}" fill="${svet(tmavy,.6)}"/>`; }
  if(vz==='sedlo'||vz==='maska'||vz==='bernardyn'){
    const mc=vz==='bernardyn'?druha:'#24201d';
    defs+=`<linearGradient id="${id}gm" gradientUnits="userSpaceOnUse" x1="${f1(g.Hc[0])}" y1="0" x2="${f1(g.fx)}" y2="0"><stop offset="0" stop-color="${mc}" stop-opacity="0"/><stop offset="${o.cumak<.5?.2:.45}" stop-color="${mc}" stop-opacity=".9"/><stop offset="1" stop-color="${mc}" stop-opacity=".95"/></linearGradient>`;
    hlNad+=`<path d="${cr([[g.fx+2,g.yMt-4],[g.fx+2,g.yMb+4],[g.mx0-2*k,g.yMb+6*k],H(.2,.2),H(.5,-.5),[g.mx0+g.M*.3,g.yMt-4]],true)}" fill="url(#${id}gm)"/>`;
    if(vz==='bernardyn') hlNad+=`<path d="${cr([H(-1.2,-1.2),H(.9,-1.2),H(.55,-.15),H(.1,-.3),H(-.6,.3)],true)}" fill="${druha}"/><path d="${cr([H(.1,-1.1),H(.5,-1.1),[g.fx-g.M*.2,g.yMt+1],[g.fx-g.M*.6,g.yMt+3]],true)}" fill="${BILA}"/>`; }
  if(vz==='tricolor'||vz==='bila_prsa'||vz==='bernsky'||vz==='strakaty'){
    if(vz!=='strakaty') hlNad+=`<path d="${cr([H(.15,-1.1),H(.42,-1.05),[g.fx-g.M*.25,g.yMt+1],[g.fx-2*k,g.yMt+g.mh*.4],[g.fx-2*k,g.yMb+4*k],[g.mx0,g.yMb+6*k],H(.25,-.2)],true)}" fill="${BILA}"/>`;
    hlNad+=`<path d="${cr([g.Tt,[g.Tt[0]+14*k,g.Tt[1]-4*k],[g.Nb[0]+6*k,g.Nb[1]+6*k],[g.Nb[0]-14*k,g.Nb[1]]],true)}" fill="${BILA}"/>`;
    if(vz==='strakaty') hlNad+=`<path d="${cr([H(-1.3,-1.2),H(.7,-1.3),H(.6,-.1),H(0,.2),H(-.8,.4)],true)}" fill="${druha}"/>`;
    if(vz==='bila_prsa'&&o.srst==='dlouha') hlNad+=`<path d="${cr([[g.Nt[0]-4*k,g.Nt[1]+4*k],[g.Pl[0],g.Pl[1]+g.ry*.9],[g.Tt[0]+4*k,g.Tt[1]],[g.Nb[0],g.Nb[1]]],true)}" fill="${BILA}"/>`;
  }
  if(vz==='paleni'||vz==='bernsky'){ hlNad+=`<path d="${cr([[g.mx0-2*k,g.yMt+g.mh*.45],[g.fx-3*k,g.yMt+g.mh*.5],[g.fx-3*k,g.yMb+2*k],[g.mx0,g.yMb+6*k],H(-.1,.7),H(0,.3)],true)}" fill="${druha}"/>`;
    hlNad+=`<ellipse cx="${f1(g.Hc[0]+g.rx*.35)}" cy="${f1(g.Hc[1]-g.ry*.5)}" rx="${f1(4*k*o.lebka)}" ry="${f1(3*k*o.lebka)}" fill="${druha}"/>`;
    if(vz==='bernsky') hlNad+=`<path d="${cr([H(.15,-1.1),H(.4,-1.05),[g.fx-g.M*.3,g.yMt+1],[g.fx-g.M*.5,g.yMt+3*k]],true)}" fill="${BILA}"/>`; }
  if(vz==='tricolor'){ /* hlava plavá – už je */ }
  if(vz==='skvrny'){ for(let i=0;i<12;i++){ const p=[g.Nt[0]+rand()*(g.fx-g.Nt[0]),g.Hc[1]-g.ry+rand()*(g.Nb[1]-g.Hc[1]+g.ry)]; hlNad+=`<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${f1((2.2+rand()*3)*k)}" fill="#1f1b19"/>`; } }
  if(vz==='zihani'){ for(let i=0;i<6;i++){ const x=g.Nt[0]+i*12*k; hlNad+=`<path d="M${f1(x)} ${f1(g.Nt[1]-10*k)} q${f1(4*k)} ${f1(14*k)} 0 ${f1(30*k)}" stroke="${tmav(tmavy,.45)}" stroke-width="${f1(3*k)}" fill="none" opacity=".7"/>`; } }
  if(vz==='fleky'){ hlNad+=`<path d="${cr([H(-1.3,-1.2),H(.8,-1.3),[g.fx-g.M*.3,g.yMt-2],[g.fx,g.yMb],H(.1,.8),H(-.9,.6)],true)}" fill="${druha}"/>`; }
  hlNad+=`<rect x="0" y="0" width="420" height="310" fill="url(#${id}gs)"/>`;

  /* oko, nos, huba */
  const OX=g.Hc[0]+g.rx*.42, OY=g.Hc[1]-g.ry*.15, orr=4.6*k*Math.sqrt(o.lebka)*o.oci;
  let oko;
  if(o.oko==='zavrene') oko=`<path d="M${f1(OX-orr*1.2)} ${f1(OY)} Q${f1(OX)} ${f1(OY+orr*.9)} ${f1(OX+orr*1.2)} ${f1(OY)}" fill="none" stroke="#1d130d" stroke-width="${f1(1.8*k)}" stroke-linecap="round"/>`;
  else { oko=`<circle cx="${f1(OX)}" cy="${f1(OY)}" r="${f1(orr*1.12)}" fill="${o.oko==='vydesene'?'#fff':tmav(cHlava,.35)}"/><circle cx="${f1(OX+orr*.1)}" cy="${f1(OY)}" r="${f1(orr)}" fill="${o.okoBarva}"/><circle cx="${f1(OX+orr*.15)}" cy="${f1(OY)}" r="${f1(orr*.55)}" fill="#120b07"/><circle cx="${f1(OX+orr*.45)}" cy="${f1(OY-orr*.4)}" r="${f1(orr*.35)}" fill="#fff"/>`;
    if(o.oko==='pul') oko+=`<path d="M${f1(OX-orr*1.3)} ${f1(OY-orr*1.3)}L${f1(OX+orr*1.3)} ${f1(OY-orr*1.3)}L${f1(OX+orr*1.3)} ${f1(OY+orr*.05)}Q${f1(OX)} ${f1(OY+orr*.4)} ${f1(OX-orr*1.3)} ${f1(OY)}Z" fill="${cHlava}"/>`;
  }
  const nsx=g.fx-4.5*k*o.nos, nsy=g.yMt+4*k;
  const nos=`<path d="M${f1(nsx-6*k*o.nos)} ${f1(nsy-2*k)}Q${f1(nsx)} ${f1(nsy-6*k*o.nos)} ${f1(g.fx+2*k)} ${f1(nsy-1*k)}Q${f1(g.fx+2*k)} ${f1(nsy+5*k*o.nos)} ${f1(nsx-2*k)} ${f1(nsy+4.5*k*o.nos)}Q${f1(nsx-7*k*o.nos)} ${f1(nsy+3*k)} ${f1(nsx-6*k*o.nos)} ${f1(nsy-2*k)}Z" fill="#1c1715"/><ellipse cx="${f1(nsx)}" cy="${f1(nsy-1.5*k)}" rx="${f1(2*k)}" ry="${f1(1.2*k)}" fill="#fff" opacity=".35"/>`;
  let huba='';
  const hx=g.mx0+g.M*.05;
  if(o.huba==='otevrena'){
    huba=`<path d="M${f1(g.fx-3*k)} ${f1(g.yMb-2*k)}Q${f1((g.fx+hx)/2)} ${f1(g.yMb+9*k)} ${f1(hx-4*k)} ${f1(g.yMb-2*k)}" fill="#5a1f22"/>`
        +`<path d="M${f1(g.fx-g.M*.35-3*k)} ${f1(g.yMb+2*k)}q${f1(-2*k)} ${f1(14*k)} ${f1(5*k)} ${f1(17*k)}q${f1(8*k)} ${f1(2*k)} ${f1(7*k)} ${f1(-12*k)}Z" fill="${o.jazyk}"/>`
        +`<path d="M${f1(g.fx-2*k)} ${f1(g.yMb-2*k)}Q${f1((g.fx+hx)/2)} ${f1(g.yMb+1*k)} ${f1(hx-6*k)} ${f1(g.yMb-5*k)}" fill="none" stroke="#1d130d" stroke-width="${f1(1.6*k)}" stroke-linecap="round"/>`;
  } else if(o.huba==='zuby'){
    huba=`<path d="M${f1(g.fx-2*k)} ${f1(g.yMb-3*k)}L${f1(hx)} ${f1(g.yMb-3*k)}L${f1(hx)} ${f1(g.yMb+3*k)}L${f1(g.fx-2*k)} ${f1(g.yMb+3*k)}Z" fill="#fff"/><path d="M${f1(g.fx-2*k)} ${f1(g.yMb)}L${f1(hx)} ${f1(g.yMb)}" stroke="#7a2a2a" stroke-width="${f1(1.2*k)}"/><path d="M${f1(g.fx-g.M*.5)} ${f1(g.yMt+2*k)}q${f1(3*k)} ${f1(-3*k)} ${f1(6*k)} 0 M${f1(g.fx-g.M*.7)} ${f1(g.yMt+3*k)}q${f1(3*k)} ${f1(-3*k)} ${f1(6*k)} 0" stroke="${tmav(cHlava,.4)}" stroke-width="${f1(1.4*k)}" fill="none"/>`;
  } else {
    huba=`<path d="M${f1(g.fx-3*k)} ${f1(g.yMb-2*k)}Q${f1((g.fx+hx)/2)} ${f1(g.yMb+1*k)} ${f1(hx-4*k)} ${f1(g.yMb-4*k)}" fill="none" stroke="#1d130d" stroke-width="${f1(1.5*k)}" stroke-linecap="round" opacity=".7"/>`;
  }
  /* vousy a obočí (drsná srst) */
  let vousy='';
  if(o.srst==='drsna'||o.plemeno==='terier'){
    vousy=`<path d="${cr([[g.fx+2*k,g.yMb-g.mh*.4],[g.fx+3*k,g.yMb+10*k],[g.fx-g.M*.5,g.yMb+14*k],[g.mx0,g.yMb+6*k],[g.mx0+4*k,g.yMb-2*k]],true)}" fill="${vz==='paleni'?druha:svet(srst,.08)}"/><path d="M${f1(OX-orr*1.6)} ${f1(OY-orr*1.4)}q${f1(orr*2)} ${f1(-orr*1.6)} ${f1(orr*4)} ${f1(orr*.4)}" stroke="${svet(srst,.12)}" stroke-width="${f1(3*k)}" stroke-linecap="round" fill="none"/>`;
  }
  /* uši */
  const ou=o.ucho*g.k*o.lebka*1.12, Ea=H(-.25,-.72);
  const usiUhel={vpred:10,vzad:-40,normal:0,'':0}[o.usi_n]??0;
  function ucho(dx,dy,c,vnitrek){
    const u=ou, x=Ea[0]+dx, y=Ea[1]+dy; let d,dIn='';
    switch(o.usi){
      case 'vztycene': d=`M${f1(x-10*u)} ${f1(y+6*u)}Q${f1(x-9*u)} ${f1(y-14*u)} ${f1(x+1*u)} ${f1(y-30*u)}Q${f1(x+10*u)} ${f1(y-12*u)} ${f1(x+11*u)} ${f1(y+5*u)}Z`;
        dIn=`M${f1(x-5*u)} ${f1(y+3*u)}Q${f1(x-4*u)} ${f1(y-11*u)} ${f1(x+1*u)} ${f1(y-22*u)}Q${f1(x+6*u)} ${f1(y-9*u)} ${f1(x+6*u)} ${f1(y+3*u)}Z`; break;
      case 'netopyri': d=`M${f1(x-11*u)} ${f1(y+6*u)}Q${f1(x-16*u)} ${f1(y-26*u)} ${f1(x)} ${f1(y-28*u)}Q${f1(x+14*u)} ${f1(y-24*u)} ${f1(x+11*u)} ${f1(y+5*u)}Z`;
        dIn=`M${f1(x-6*u)} ${f1(y+3*u)}Q${f1(x-9*u)} ${f1(y-18*u)} ${f1(x)} ${f1(y-20*u)}Q${f1(x+8*u)} ${f1(y-17*u)} ${f1(x+6*u)} ${f1(y+3*u)}Z`; break;
      case 'polo': d=`M${f1(x-10*u)} ${f1(y+6*u)}Q${f1(x-8*u)} ${f1(y-12*u)} ${f1(x+1*u)} ${f1(y-22*u)}Q${f1(x+10*u)} ${f1(y-26*u)} ${f1(x+14*u)} ${f1(y-14*u)}Q${f1(x+8*u)} ${f1(y-12*u)} ${f1(x+11*u)} ${f1(y+5*u)}Z`; break;
      case 'ruzove': d=`M${f1(x-2*u)} ${f1(y+4*u)}Q${f1(x-8*u)} ${f1(y-8*u)} ${f1(x-22*u)} ${f1(y-2*u)}Q${f1(x-12*u)} ${f1(y+2*u)} ${f1(x+8*u)} ${f1(y+6*u)}Z`; break;
      case 'dlouhe': d=`M${f1(x-6*u)} ${f1(y)}Q${f1(x-14*u)} ${f1(y+30*u)} ${f1(x-6*u)} ${f1(y+58*u)}Q${f1(x+6*u)} ${f1(y+66*u)} ${f1(x+12*u)} ${f1(y+52*u)}Q${f1(x+14*u)} ${f1(y+22*u)} ${f1(x+10*u)} ${f1(y-2*u)}Z`;
        if(o.srst==='dlouha'||o.srst==='kudrnata') d=`M${f1(x-7*u)} ${f1(y)}Q${f1(x-18*u)} ${f1(y+34*u)} ${f1(x-10*u)} ${f1(y+64*u)}Q${f1(x)} ${f1(y+72*u)} ${f1(x+16*u)} ${f1(y+60*u)}Q${f1(x+18*u)} ${f1(y+26*u)} ${f1(x+11*u)} ${f1(y-2*u)}Z`; break;
      default: /* klopené */ d=`M${f1(x-6*u)} ${f1(y-2*u)}Q${f1(x+4*u)} ${f1(y-8*u)} ${f1(x+12*u)} ${f1(y-1*u)}Q${f1(x+12*u)} ${f1(y+18*u)} ${f1(x+3*u)} ${f1(y+28*u)}Q${f1(x-8*u)} ${f1(y+22*u)} ${f1(x-6*u)} ${f1(y-2*u)}Z`;
    }
    const u2=(o.usi==='vztycene'||o.usi==='netopyri'||o.usi==='polo')?usiUhel:usiUhel*.3;
    return `<g transform="rotate(${u2} ${f1(x)} ${f1(y+4*u)})"><path d="${d}" fill="${c}"/>${dIn&&vnitrek?`<path d="${dIn}" fill="${vnitrek}" opacity=".85"/>`:''}${o.srst==='kudrnata'&&o.usi==='dlouhe'?`<path d="${chlupObrys([[x-7*u,y],[x-14*u,y+34*u],[x-6*u,y+64*u],[x+14*u,y+56*u],[x+12*u,y]],'kudrnata',5*k,rand)}" fill="${c}"/>`:''}</g>`;
  }
  const barvaUcha=vz==='husky'||vz==='sedlo'||vz==='maska'||vz==='vlk'?(vz==='maska'||vz==='sedlo'?'#24201d':tmavy):(vz==='bernardyn'||vz==='strakaty'||vz==='fleky'?druha:(vz==='skvrny'?'#2a2421':srst));
  const vnitrekUcha=vz==='husky'||vz==='vlk'?BILA:svet(barvaUcha,.25);
  const uchoD=ucho(-6*k,-2*k,daleko(barvaUcha),null), uchoB=ucho(0,0,barvaUcha,vnitrekUcha);
  const krkBarva=srst;
  /* límec chlupů */
  let limec='';
  if(o.srst==='hunata') limec=`<path d="${chlupObrys(krkPts.slice(0,7),'hunata',7*k*o.hustota+2*k,rand)}" fill="${vz==='husky'?tmavy:srst}"/>`;
  if(o.srst==='kudrnata') limec=`<path d="${chlupObrys(krkPts,'kudrnata',6.5*k,rand)}" fill="${srst}"/><path d="${chlupObrys([H(-.9,-.6),H(-.3,-1.25),H(.4,-1.1),H(.3,-.7),H(-.5,-.5)],'kudrnata',7*k,rand)}" fill="${srst}"/>`;
  const obojek=o.obojek?`<path d="M${P2([g.Nt[0]+10*k,g.Nt[1]-14*k])}Q${P2([g.Nt[0]+30*k,g.Nb[1]-10*k])} ${P2([g.Nb[0]+4*k,g.Nb[1]-g.CD*.12])}" fill="none" stroke="#e0454d" stroke-width="${f1(7*k)}" stroke-linecap="round"/><circle cx="${f1(g.Nb[0]+4*k)}" cy="${f1(g.Nb[1]-g.CD*.12+7*k)}" r="${f1(5*k)}" fill="#f2b632"/>`:'';
  const hlavaG=`<g class="krk">${uchoD}${limec}<path d="${krkD}" fill="${krkBarva}"/><path d="${brada}" fill="${cHlava}"/><path d="${lebkaD}" fill="${cHlava}"/><path d="${cumakD}" fill="${cHlava}"/><g clip-path="url(#${id}ch)">${hlNad}</g>${vousy}${oko}${nos}${huba}${uchoB}${obojek}</g>`;

  /* ---------- ocas ---------- */
  const oc=o.ocas, oL=o.ocasD*k;
  const OCASY={
    rovny:{s:[[0,0],[-14,6],[-28,16],[-40,30],[-46,44]],w:[13,11,9,6,3]},
    prapor:{s:[[0,0],[-14,6],[-28,16],[-40,30],[-46,44]],w:[13,11,9,6,3]},
    tenky:{s:[[0,0],[-14,9],[-24,26],[-28,46],[-26,62]],w:[8,6,4.5,3,1.6]},
    nahoru:{s:[[0,0],[-8,-12],[-12,-26],[-11,-38]],w:[10,8,6,3]},
    srp:{s:[[0,0],[-8,-14],[-4,-30],[10,-38],[24,-34]],w:[14,14,13,11,6]},
    vrtulka:{s:[[0,0],[-7,-8],[-2,-17],[8,-15],[9,-7],[2,-6]],w:[10,10,9,8,7,5]},
    pahyl:{s:[[0,0],[-7,-1],[-10,-2]],w:[11,10,8]}
  };
  const OD=OCASY[oc]||OCASY.rovny;
  let s=OD.s.map(p=>[p[0]*oL,p[1]*oL]), ww=OD.w.map(v=>v*k*Math.sqrt(o.kost));
  if(o.srst==='hunata'){ ww=ww.map(v=>v*(1.6+.5*o.hustota)); }
  if(oc==='prapor'&&(o.srst==='dlouha'||o.srst==='hedvabna')) ww=ww.map((v,i)=>v*(1+.9*Math.sin(i/(ww.length-1)*Math.PI)+.2));
  if(o.srst==='kudrnata'&&oc==='nahoru'){ ww=ww.map((v,i)=>i===ww.length-1?16*k:v); }
  const Lp=[],Pp=[];
  s.forEach((p,i)=>{const q=s[Math.min(i+1,s.length-1)],r=s[Math.max(i-1,0)];const dx=q[0]-r[0],dy=q[1]-r[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;Lp.push([p[0]+nx*ww[i]/2,p[1]+ny*ww[i]/2]);Pp.push([p[0]-nx*ww[i]/2,p[1]-ny*ww[i]/2]);});
  let ocasD=cr(Lp.concat([[s[s.length-1][0]+(s[s.length-1][0]-s[s.length-2][0])*.25,s[s.length-1][1]+(s[s.length-1][1]-s[s.length-2][1])*.25]]).concat(Pp.reverse()),true);
  let ocasExtra='';
  if(o.srst==='hunata') ocasExtra=`<path d="${chlupObrys(Lp.concat(Pp),'hunata',4*k*o.hustota+2*k,rand)}" fill="${vz==='husky'?tmavy:srst}"/>`;
  if(o.srst==='kudrnata'&&oc==='nahoru'){ const e=s[s.length-1]; ocasExtra+=`<circle cx="${f1(e[0])}" cy="${f1(e[1])}" r="${f1(11*k)}" fill="${srst}"/><path d="${chlupObrys([[e[0]-10*k,e[1]],[e[0],e[1]-10*k],[e[0]+10*k,e[1]],[e[0],e[1]+10*k]],'kudrnata',5*k,rand)}" fill="${srst}"/>`; }
  const ocasBarva=vz==='husky'?tmavy:(vz==='strakaty'?druha:(vz==='bernardyn'?druha:srst));
  const spicka=(vz==='tricolor'||vz==='bernsky'||vz==='bila_prsa')&&oc!=='pahyl'?(()=>{const e=s[s.length-1],p=s[s.length-2];return `<path d="${kapsle([p[0]+(e[0]-p[0])*.2,p[1]+(e[1]-p[1])*.2],[e[0]+(e[0]-p[0])*.3,e[1]+(e[1]-p[1])*.3],ww[ww.length-2]*1.05,ww[ww.length-1]*1.4)}" fill="${BILA}"/>`;})():'';
  const ocasG=`<g class="ocas">${ocasExtra}<path d="${ocasD}" fill="${ocasBarva}"/>${spicka}</g>`;

  /* stín */
  const stin=o.stin?`<ellipse class="stin" cx="${f1(g.xc)}" cy="${ZEM+1}" rx="${f1(g.BL*.62)}" ry="${f1(6*k)}" fill="#000" opacity=".14"/>`:'';

  const svg=document.createElementNS(NS,'svg');
  svg.setAttribute('viewBox',VB); svg.setAttribute('class','kun pes');
  svg.innerHTML=`<defs>${defs}</defs>${stin}<g class="nD"></g><g class="telo"><g class="ocasG">${ocasG}</g>${trupG}<g class="krkG">${hlavaG}</g></g><g class="nB"></g>`;

  /* ---------- nohy ---------- */
  const nD=svg.querySelector('.nD'), nB=svg.querySelector('.nB');
  const poradi=['RH','RF','LH','LF'], prvky={};
  function barvyNohy(n){ /* [horní, dolní, tlapka] */
    const zadni=n[1]==='H';
    switch(vz){
      case 'paleni': return[tmavy,druha,druha];
      case 'tricolor': return[BILA,BILA,BILA];
      case 'bernsky': return[tmavy,druha,BILA];
      case 'bila_prsa': return[srst,BILA,BILA];
      case 'husky': return[BILA,BILA,BILA];
      case 'strakaty': case 'bernardyn': return[BILA,BILA,BILA];
      case 'sedlo': return[srst,srst,srst];
      case 'vlk': return[srst,svet(tmavy,.3),svet(tmavy,.35)];
      case 'fleky': return[srst,srst,srst];
      case 'skvrny': return[BILA,BILA,BILA];
      default: return[srst,srst,srst];
    }
  }
  for(const n of poradi){
    const N=g.nohy[n], gEl=document.createElementNS(NS,'g');
    const tm=c=>N.blizko?c:daleko(c);
    const [ch,cd,ct]=barvyNohy(n).map(tm);
    const gid=id+'g'+n, prechod=ch!==cd;
    if(prechod){ const lg=document.createElementNS(NS,'linearGradient'); lg.setAttribute('id',gid); lg.setAttribute('gradientUnits','userSpaceOnUse'); lg.innerHTML=`<stop offset="0" stop-color="${ch}"/><stop offset=".6" stop-color="${ch}"/><stop offset="1" stop-color="${cd}"/>`; svg.querySelector('defs').appendChild(lg); }
    const peri=(o.srst==='dlouha'||o.srst==='hedvabna'||o.srst==='hunata')&&true;
    gEl.innerHTML=(peri?`<path class="f" fill="${tm(o.srst==='hunata'&&vz==='husky'?BILA:(vz==='bila_prsa'||vz==='bernsky'?cd:ch))}"/>`:'')
      +`<path class="a" fill="${prechod?'url(#'+gid+')':ch}"/><path class="b" fill="${cd}"/><path class="k" fill="${ct}"/>`
      +(vz==='skvrny'?`<circle class="s1" r="${f1(2.6*k)}" fill="#1f1b19"/><circle class="s2" r="${f1(2.2*k)}" fill="#1f1b19"/>`:'')
      +(vz==='zihani'?`<path class="z" fill="none" stroke="${tmav(tmavy,.45)}" stroke-width="${f1(2.5*k)}" stroke-linecap="round" opacity=".7"/>`:'')
      +(o.srst==='kudrnata'?`<circle class="pom" fill="${ct}"/>`:'')
      +`<path class="t" fill="none" stroke="${tmav(ct,.35)}" stroke-width="${f1(1.1*k)}" stroke-linecap="round" opacity=".6"/>`;
    (N.blizko?nB:nD).appendChild(gEl);
    prvky[n]={grad:prechod?svg.querySelector('#'+gid):null,a:gEl.querySelector('.a'),b:gEl.querySelector('.b'),k:gEl.querySelector('.k'),f:gEl.querySelector('.f'),t:gEl.querySelector('.t'),s1:gEl.querySelector('.s1'),s2:gEl.querySelector('.s2'),z:gEl.querySelector('.z'),pom:gEl.querySelector('.pom')};
  }
  const telo=svg.querySelector('.telo'), krkEl=svg.querySelector('.krkG'), ocasEl=svg.querySelector('.ocasG');

  function noha(n,cil,flex){
    const N=g.nohy[n],e=prvky[n],root=N.root;
    const r=ik(root,cil,N.L[0],N.L[1],N.predni);
    const J=r.J,F=r.F; N.J=J; N.F=F; N.C=F;
    const W=N.W;
    e.a.setAttribute('d',kapsle(root,J,W[0],W[1]));
    if(e.grad){ e.grad.setAttribute('x1',f1(root[0]));e.grad.setAttribute('y1',f1(root[1]));e.grad.setAttribute('x2',f1(J[0]));e.grad.setAttribute('y2',f1(J[1])); }
    e.b.setAttribute('d',kapsle(J,F,W[2],W[3]));
    /* tlapka: oválek dopředu, při švihu se sklopí */
    const pl=(13+.06*g.LEG/g.k)*g.k*o.kost*(o.srst==='kudrnata'?1.1:1), ph=W[3]*1.05;
    const a=-flex*.8;            /* sklopení tlapky */
    const ca=Math.cos(a),sa=Math.sin(a),P=(x,y)=>[F[0]+x*ca-y*sa,F[1]+x*sa+y*ca];
    e.k.setAttribute('d',`M${P2(P(-ph*.6,-ph*.5))}Q${P2(P(pl*.5,-ph*.9))} ${P2(P(pl,ph*.25))}Q${P2(P(pl*.95,ph*.95))} ${P2(P(pl*.3,ph*.9))}L${P2(P(-ph*.55,ph*.9))}Q${P2(P(-ph*.9,ph*.2))} ${P2(P(-ph*.6,-ph*.5))}Z`);
    e.t.setAttribute('d',`M${P2(P(pl*.45,ph*.1))}L${P2(P(pl*.55,ph*.85))}M${P2(P(pl*.72,ph*.05))}L${P2(P(pl*.8,ph*.8))}`);
    if(e.f){ /* třásně za nohou */
      const len=(o.srst==='hunata'?7:12)*g.k, dx=J[0]-root[0],dy=J[1]-root[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,s=N.predni?1:-1;
      const zad=[-nx*s,-ny*s]; /* za nohou = dozadu */
      const pA=[root[0]+dx*.15,root[1]+dy*.15],pB=[root[0]+dx*.95,root[1]+dy*.95];
      e.f.setAttribute('d',cr([[pA[0],pA[1]],[pA[0]+zad[0]*len*.6+dx*.1,pA[1]+zad[1]*len*.6+dy*.1],[ (pA[0]+pB[0])/2+zad[0]*len,(pA[1]+pB[1])/2+zad[1]*len],[pB[0]+zad[0]*len*.7,pB[1]+zad[1]*len*.7+len*.3],[pB[0],pB[1]]],true));
    }
    if(e.s1){ e.s1.setAttribute('cx',f1(root[0]+(J[0]-root[0])*.4+2));e.s1.setAttribute('cy',f1(root[1]+(J[1]-root[1])*.4));e.s2.setAttribute('cx',f1(J[0]+(F[0]-J[0])*.3-2));e.s2.setAttribute('cy',f1(J[1]+(F[1]-J[1])*.5)); }
    if(e.z){ const q=t2=>[root[0]+(J[0]-root[0])*t2,root[1]+(J[1]-root[1])*t2]; const a1=q(.3),a2=q(.6),a3=q(.85); e.z.setAttribute('d',`M${P2([a1[0]-4*g.k,a1[1]])}l${f1(8*g.k)} ${f1(3*g.k)}M${P2([a2[0]-4*g.k,a2[1]])}l${f1(8*g.k)} ${f1(3*g.k)}M${P2([a3[0]-4*g.k,a3[1]])}l${f1(8*g.k)} ${f1(3*g.k)}`); }
    if(e.pom){ e.pom.setAttribute('cx',f1(F[0]+3*g.k));e.pom.setAttribute('cy',f1(F[1]-2*g.k));e.pom.setAttribute('r',f1(W[3]*1.05)); }
  }

  /* ---------- stav, pózy, animace ---------- */
  const st={chod:'stuj',p:0,rych:1,yF:0,yH:0,init:false,cas:0};
  const zvuky={};
  const KRK=g.Nt;
  function pozaMatice(){
    /* vrací [matice těla (bez posunu), cíle nohou {n:[x,y,flex]}, úhel hlavy, úhel ocasu] */
    const pz=o.poza, pawY=ZEM-g.pawH;
    const base=n=>{const N=g.nohy[n];return[N.koren0[0]+N.dx,pawY,0];};
    if(pz==='sedi'){
      const piv=[g.zadek[0],g.zadek[1]+posun];
      const rF=g.nohy.LF.koren0, need=pawY-(g.nohy.LF.L[0]+g.nohy.LF.L[1])*.97;
      let best=-25;
      for(let th=0;th>=-70;th-=1){ const M=mul(T(0,(ZEM-3)-piv[1]),R(th,piv[0],piv[1])); if(ap(M,rF)[1]<=need){best=th;break;} best=th; }
      const M=mul(T(0,(ZEM-3)-piv[1]),R(best,piv[0],piv[1]));
      const cile={};
      for(const n of poradi){ const N=g.nohy[n], r=ap(M,N.koren0);
        cile[n]=N.predni?[r[0]+3*k,pawY,0]:[r[0]+.22*g.BL,pawY,0]; }
      return[M,cile,-best*.75,-best-25];
    }
    if(pz==='lezi'){
      const dy=(ZEM-2)-(g.yCB+posun);
      const M=T(0,dy), cile={};
      for(const n of poradi){ const N=g.nohy[n],r=ap(M,N.koren0); cile[n]=N.predni?[r[0]+(N.L[0]+N.L[1])*.88,pawY,0]:[r[0]+.24*g.BL,pawY,0]; }
      return[M,cile,o.hlava==='dole'?28:0,-30];
    }
    if(pz==='ukloni'){
      const piv=g.nohy.LH.koren0, rF=g.nohy.LF.koren0;
      const th=Math.atan2((ZEM-24*k)-rF[1],rF[0]-piv[0])/RAD;
      const M=R(th,piv[0],piv[1]), cile={};
      for(const n of poradi){ const N=g.nohy[n],r=ap(M,N.koren0); cile[n]=N.predni?[r[0]+(N.L[0]+N.L[1])*.85,pawY,0]:base(n); }
      return[M,cile,-th*1.1,30];
    }
    if(pz==='krci'){
      const M=T(0,g.LEG*.22), cile={};
      for(const n of poradi) cile[n]=base(n);
      return[M,cile,14,-75];
    }
    return null;
  }
  const pozaStat=o.poza&&o.poza!=='stoji'?pozaMatice():null;

  function krok(dt){
    const ch=CHODY[st.chod]||CHODY.stuj; st.cas+=dt;
    const stoji=st.chod==='stuj';
    if(!stoji) st.p=(st.p+dt*st.rych/ch.T)%1;
    const pawY=ZEM-g.pawH;
    let Ma=I, cile={}, hlavaU=0, ocasU=0;
    if(stoji&&pozaStat){ [Ma,cile,hlavaU,ocasU]=pozaStat; }
    else {
      let cilF=null,cilH=null;
      for(const n of poradi){
        const N=g.nohy[n], baseX=N.koren0[0]+N.dx;
        let fx=baseX,fy=pawY,flex=0,stance=true;
        if(!stoji){
          const pl=(st.p-ch.off[n]+1)%1, S=ch.S*(N.L[0]+N.L[1])/100;
          if(pl<ch.d){ fx=baseX+S/2-S*(pl/ch.d); }
          else { stance=false; const s2=(pl-ch.d)/(1-ch.d), e2=s2*s2*(3-2*s2);
            fx=baseX-S/2+S*e2+(N.predni?Math.sin(Math.PI*s2)*S*.15:-Math.sin(Math.PI*s2)*S*.08);
            fy=pawY-(N.predni?ch.h[0]:ch.h[1])*(g.LEG/92)*Math.pow(Math.sin(Math.PI*Math.min(1,s2*1.08)),.85);
            flex=((N.predni?ch.ohyb[0]:ch.ohyb[1])*RAD)*Math.sin(Math.PI*Math.pow(s2,.8)); }
          const prev=zvuky[n],nyni=pl<ch.d; if(nyni&&prev===false&&api.onDopad) api.onDopad(n,fx); zvuky[n]=nyni;
        }
        cile[n]=[fx,fy,flex];
        if(stance){ const dx=fx-N.koren0[0],reach=(N.L[0]+N.L[1])*.985; const need=fy-Math.sqrt(Math.max(1,reach*reach-dx*dx))-N.koren0[1]+1.2;
          if(N.predni) cilF=cilF===null?need:Math.max(cilF,need); else cilH=cilH===null?need:Math.max(cilH,need); }
      }
      if(!st.init){ st.yF=cilF??0; st.yH=cilH??0; st.init=true; }
      const k1=1-Math.exp(-dt*30),k2=1-Math.exp(-dt*6), vz2=stoji?0:-(ch.kyv?ch.kyv[1]:0)*g.k;
      st.yF+=((cilF!==null?cilF:st.yF+vz2*.6)-st.yF)*(cilF!==null?k1:k2);
      st.yH+=((cilH!==null?cilH:st.yH+vz2*.6)-st.yH)*(cilH!==null?k1:k2);
      if(stoji){ st.yF=cilF??st.yF; st.yH=cilH??st.yH; }
      const xF=g.nohy.LF.koren0[0],xH=g.nohy.LH.koren0[0],xm=(xF+xH)/2,ym=(g.nohy.LF.koren0[1]+g.nohy.LH.koren0[1])/2;
      const uhel=Math.atan2(st.yF-st.yH,xF-xH)/RAD;
      Ma=mul(T(0,(st.yF+st.yH)/2),R(uhel,xm,ym)); st.uhel=uhel;
      if(!stoji){ const kv=ch.kyv||[2,2]; hlavaU=kv[1]*Math.sin(2*Math.PI*(st.p*kv[0]+.1)); ocasU=ch.ocas||0; }
    }
    st.Ma=Ma;
    telo.setAttribute('transform',mstr(mul(Ma,Mbody)));
    const hl=hlavaU+(o.hlava==='dole'&&o.poza!=='lezi'?30:o.hlava==='nahoru'?-12:0)+(stoji&&!pozaStat?Math.sin(st.cas*1.6)*.6:0);
    krkEl.setAttribute('transform',mstr(R(hl,KRK[0],KRK[1])));
    let ou2=ocasU+({nahoru:35,dole:-25,mezi_nohy:-80,vrti:20,'':0}[o.ocas_n]||0);
    if(o.ocas_n==='vrti') ou2+=Math.sin(st.cas*14)*22;
    else if(!stoji) ou2+=Math.sin(2*Math.PI*st.p*2)*4;
    ocasEl.setAttribute('transform',mstr(mul(T(g.D[0],g.D[1]),R(ou2,0,0))));
    for(const n of poradi){ const N=g.nohy[n]; N.root=ap(Ma,N.koren0); }
    for(const n of poradi){ const c=cile[n]; noha(n,[c[0],c[1]],c[2]); }
  }

  const api={
    el:svg, opts:o, stav:st, nohy:g.nohy, geom:g,
    kohoutek:ap(Mbody,g.W)[1],
    bod:p=>ap(mul(st.Ma||I,Mbody),p),
    chod(name){ if(name!==st.chod){ st.chod=name; for(const n in zvuky) zvuky[n]=undefined; } return api; },
    rychlost(r){ st.rych=r; return api; },
    krok(dt){ krok(dt); return api; },
    get chodi(){ return st.chod!=='stuj'; }
  };
  krok(0);
  return api;
}

/* ---------- společná smyčka ---------- */
const bezi=new Set(); let raf=0,last=0;
function smycka(t){
  const dt=Math.min(.05,(t-(last||t))/1000); last=t;
  for(const k of bezi){ if(!k.el.isConnected){ bezi.delete(k); continue; } k.krok(dt); }
  raf=bezi.size?requestAnimationFrame(smycka):0; if(!raf) last=0;
}
function animuj(k){ bezi.add(k); if(!raf) raf=requestAnimationFrame(smycka); return k; }
function zastav(k){ bezi.delete(k); }

window.Pes={vytvor,animuj,zastav,BARVY,TVARY,CHODY,mix,tmav,svet,jas};
})();
