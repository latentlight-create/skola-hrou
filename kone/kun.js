/* Kůň – parametrický SVG kůň pro stránku „Tea + Zorka = koně“.
   Jeden model umí barvy, odznaky, vzory, typy (kůň, islanďan, tahoun, hříbě, Převalský),
   náladu (uši, oči, ocas) a chody (krok, klus, cval, trysk, tölt, mimochod).
   Kouká doprava, viewBox 0 0 420 310, zem je na y = 300. */
(function(){
'use strict';
const NS='http://www.w3.org/2000/svg';
const ZEM=300, VB='0 0 420 310';
const RAD=Math.PI/180;
let UID=0;

/* ---------- barvy ---------- */
function rgb(h){h=String(h).replace('#','');if(h.length===3)h=h.replace(/./g,'$&$&');const n=parseInt(h,16);return[n>>16&255,n>>8&255,n&255];}
function hex(a){return'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');}
function mix(a,b,t){const A=rgb(a),B=rgb(b);return hex(A.map((v,i)=>v+(B[i]-v)*t));}
const tmav=(c,t)=>mix(c,'#000000',t), svet=(c,t)=>mix(c,'#ffffff',t);

const BARVY={
  hnedak:     {jmeno:'Hnědák',srst:'#8e4b22',hriva:'#1b1310',nohy:'#22170f',kopyta:'#2b2724'},
  tmavyHnedak:{jmeno:'Tmavý hnědák',srst:'#4c2916',hriva:'#130d0a',nohy:'#1a120d',kopyta:'#2b2724'},
  ryzak:      {jmeno:'Ryzák',srst:'#b5571d',hriva:'#963f12',kopyta:'#4a3b30'},
  ryzakSvetly:{jmeno:'Ryzák se světlou hřívou',srst:'#ba671e',hriva:'#f3e0b2',kopyta:'#4a3b30'},
  vranik:     {jmeno:'Vraník',srst:'#2a2420',hriva:'#110e0c',kopyta:'#1f1d1b',lesk:.13},
  belous:     {jmeno:'Bělouš',srst:'#efefec',hriva:'#e0e0dc',nohy:'#dcdcd8',kopyta:'#5f5c59',chraps:'#a3a19e'},
  grosak:     {jmeno:'Grošák',srst:'#a2a7ad',grosy:'#e2e5e8',hriva:'#ececea',nohy:'#6c7177',kopyta:'#403e3d',chraps:'#5d6166'},
  palomino:   {jmeno:'Palomino',srst:'#e0ad52',hriva:'#fcf3dc',kopyta:'#6b5644'},
  plavak:     {jmeno:'Plavák',srst:'#d9b674',hriva:'#251c16',nohy:'#33271e',pruh:'#3d2d20',kopyta:'#2b2724',zebra:true},
  mysak:      {jmeno:'Myšák',srst:'#8b847a',hriva:'#24201c',nohy:'#2f2a25',pruh:'#2f2a25',kopyta:'#2b2724',zebra:true,hlava:'#5d5750'},
  kremovy:    {jmeno:'Krémový',srst:'#f4e9d0',hriva:'#fbf6ea',kopyta:'#d4bf9e',chraps:'#e6b8a6',oko:'#7fb0d6'},
  zlaty:      {jmeno:'Zlatý',srst:'#d39a3a',hriva:'#7b4a1b',nohy:'#3c2615',kopyta:'#2b2724',lesk:.32},
  fjord:      {jmeno:'Plavý fjord',srst:'#e6cf9c',hriva:'#f4ead4',pruh:'#3a2c20',hrivaStred:'#2a2018',nohy:'#cdb27f',kopyta:'#2b2724',zebra:true},
  prevalsky:  {jmeno:'Převalský',srst:'#c79858',hriva:'#24180f',nohy:'#24180f',pruh:'#4f341d',chraps:'#f1e3c6',bricho:'#ead3a6',kopyta:'#2b2724',zebra:true},
  hribeBile:  {jmeno:'Bílé',srst:'#f6f4f0',hriva:'#ffffff',kopyta:'#cbb89a'}
};

/* ---------- matice (a b c d e f jako v SVG) ---------- */
const I=[1,0,0,1,0,0];
function mul(A,B){return[A[0]*B[0]+A[2]*B[1],A[1]*B[0]+A[3]*B[1],A[0]*B[2]+A[2]*B[3],A[1]*B[2]+A[3]*B[3],A[0]*B[4]+A[2]*B[5]+A[4],A[1]*B[4]+A[3]*B[5]+A[5]];}
const T=(x,y)=>[1,0,0,1,x,y];
const S=(sx,sy,cx,cy)=>[sx,0,0,sy,cx-sx*cx,cy-sy*cy];
function R(deg,cx,cy){const c=Math.cos(deg*RAD),s=Math.sin(deg*RAD);return mul(T(cx,cy),mul([c,s,-s,c,0,0],T(-cx,-cy)));}
const ap=(M,p)=>[M[0]*p[0]+M[2]*p[1]+M[4],M[1]*p[0]+M[3]*p[1]+M[5]];
const mstr=M=>'matrix('+M.map(v=>+v.toFixed(4)).join(' ')+')';

/* ---------- pomůcky na cesty ---------- */
const f1=v=>+v.toFixed(1);
function cr(pts,closed){ /* Catmull-Rom → Bézier */
  const n=pts.length; if(n<2) return '';
  let d='M'+f1(pts[0][0])+' '+f1(pts[0][1]);
  const P=i=>closed?pts[(i+n)%n]:pts[Math.max(0,Math.min(n-1,i))];
  const last=closed?n:n-1;
  for(let i=0;i<last;i++){
    const p0=P(i-1),p1=P(i),p2=P(i+1),p3=P(i+2);
    d+=' C'+f1(p1[0]+(p2[0]-p0[0])/6)+' '+f1(p1[1]+(p2[1]-p0[1])/6)+' '+f1(p2[0]-(p3[0]-p1[0])/6)+' '+f1(p2[1]-(p3[1]-p1[1])/6)+' '+f1(p2[0])+' '+f1(p2[1]);
  }
  return d+(closed?'Z':'');
}
function bez(P,t){const u=1-t;return[u*u*u*P[0][0]+3*u*u*t*P[1][0]+3*u*t*t*P[2][0]+t*t*t*P[3][0],u*u*u*P[0][1]+3*u*u*t*P[1][1]+3*u*t*t*P[2][1]+t*t*t*P[3][1]];}
function bezN(P,t){const u=1-t;const dx=3*u*u*(P[1][0]-P[0][0])+6*u*t*(P[2][0]-P[1][0])+3*t*t*(P[3][0]-P[2][0]);const dy=3*u*u*(P[1][1]-P[0][1])+6*u*t*(P[2][1]-P[1][1])+3*t*t*(P[3][1]-P[2][1]);const l=Math.hypot(dx,dy)||1;return[dy/l,-dx/l];} /* normála doleva od směru */
function kapsle(A,B,wa,wb){ /* „trubka“ z A do B s kulatými konci */
  const dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,ra=wa/2,rb=wb/2;
  return 'M'+f1(A[0]+nx*ra)+' '+f1(A[1]+ny*ra)+'L'+f1(B[0]+nx*rb)+' '+f1(B[1]+ny*rb)
   +'A'+f1(rb)+' '+f1(rb)+' 0 0 1 '+f1(B[0]-nx*rb)+' '+f1(B[1]-ny*rb)
   +'L'+f1(A[0]-nx*ra)+' '+f1(A[1]-ny*ra)
   +'A'+f1(ra)+' '+f1(ra)+' 0 0 1 '+f1(A[0]+nx*ra)+' '+f1(A[1]+ny*ra)+'Z';
}
function rnd(seed){let a=seed>>>0||1;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function blob(cx,cy,r,k,rand,ry){ /* nepravidelná skvrna */
  const pts=[],n=9; ry=ry||r;
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2,q=1-k/2+rand()*k;pts.push([cx+Math.cos(a)*r*q,cy+Math.sin(a)*ry*q]);}
  return cr(pts,true);
}

/* ---------- základní kůň ---------- */
const TORSO='M248 92 C232 89 214 103 196 105 C176 107 160 97 140 93 C120 89 100 95 92 112 C84 130 86 156 99 177 C107 190 120 198 134 200 C146 202 152 196 160 192 C190 197 230 199 256 194 C270 197 284 194 290 185 C298 174 301 156 297 140 C291 120 274 97 248 92Z';
const KRK ='M234 114 C250 86 280 56 314 38 C322 33 330 30 337 32 C345 36 352 44 360 56 C370 72 379 87 386 97 C392 107 389 120 378 121 C372 121 368 117 361 117 C351 117 343 109 335 101 C328 93 320 93 314 99 C305 111 301 127 299 143 L280 152Z';
const HREBEN=[[238,104],[260,76],[290,47],[330,31]];   /* vrch krku (hříva) od kohoutku k týlu */
const OCAS_KOREN=[95,108];
const KRK_KLOUB=[252,114];                              /* kolem čeho kývá krk */
const NOHY={ /* kořen nohy, délky (předloktí/bérec, holeň, spěnka), šířky, odsazení kopyta */
  LF:{koren:[268,168],L:[58,49,20],W:[25,14,12.5,11.5,10.5],dx:3, predni:true, blizko:true},
  RF:{koren:[283,165],L:[58,49,20],W:[25,14,12.5,11.5,10.5],dx:7, predni:true, blizko:false},
  LH:{koren:[140,172],L:[62,48,20],W:[28,14,12.5,11.5,10.5],dx:-14,predni:false,blizko:true},
  RH:{koren:[154,168],L:[62,48,20],W:[28,14,12.5,11.5,10.5],dx:-6, predni:false,blizko:false}
};
const SPENKA=33*RAD; /* sklon spěnky od svislice */

const TYPY={
  kun:    {torso:I,krk:S(1.04,1.04,252,114),nohaL:1,nohaW:1,kopyto:1,hriva:{typ:'vlaje',delka:[14,20],objem:1},ofina:1,ocas:{delka:1,objem:1}},
  island: {torso:S(1.02,1.08,195,150),krk:mul(T(2,4),S(.92,.95,252,114)),nohaL:.88,nohaW:1.12,kopyto:1.02,
           hriva:{typ:'vlaje',delka:[24,34],objem:1.5,huste:true},ofina:1.9,ocas:{delka:1.12,objem:1.7},rousy:.5},
  tahoun: {torso:S(1.05,1.14,195,150),krk:mul(T(3,6),S(1.04,1.08,252,114)),nohaL:.96,nohaW:1.45,kopyto:1.35,
           hriva:{typ:'vlaje',delka:[16,24],objem:1.25},ofina:1.3,ocas:{delka:1.05,objem:1.4},rousy:1},
  hribe:  {torso:S(.74,.86,195,150),krk:mul(T(-15,6),S(.86,.86,252,114)),nohaL:.98,nohaW:.8,kopyto:.8,
           hriva:{typ:'kartac',delka:[8,10],objem:.8},ofina:.5,ocas:{delka:.55,objem:1.2,chmyri:true}},
  prevalsky:{torso:S(1,1.06,195,150),krk:mul(T(2,4),S(.98,1.04,252,114)),nohaL:.9,nohaW:1.1,kopyto:1,
           hriva:{typ:'kartac',delka:[12,15],objem:1},ofina:0,ocas:{delka:1,objem:1,oslik:true}}
};

/* ---------- inverzní kinematika (dva články) ---------- */
function ik(root,cil,L1,L2,predni){
  let dx=cil[0]-root[0],dy=cil[1]-root[1],d=Math.hypot(dx,dy);
  const max=L1+L2-.01,min=Math.abs(L1-L2)+1;
  d=Math.max(min,Math.min(max,d));
  const a=Math.atan2(dx,dy);                        /* úhel od svislice dolů, + dopředu */
  const b=Math.acos(Math.max(-1,Math.min(1,(L1*L1+d*d-L2*L2)/(2*L1*d))));
  const u=predni?a+b:a-b;                           /* přední koleno dopředu, hlezno dozadu */
  const J=[root[0]+Math.sin(u)*L1,root[1]+Math.cos(u)*L1];
  const v=Math.atan2(cil[0]-J[0],cil[1]-J[1]);
  const F=[J[0]+Math.sin(v)*L2,J[1]+Math.cos(v)*L2];
  return{J,F,u,v};
}

/* ---------- chody ---------- */
const CHODY={
  stuj:  {T:1,d:1,off:{LH:0,LF:0,RH:0,RF:0},S:0,h:0},
  krok:  {jmeno:'Krok', T:1.05,d:.62,off:{LH:0,LF:.25,RH:.5,RF:.75},S:58,h:[20,16],ohyb:[38,30],kyv:[2,3.2],ocas:4,  dobu:4, kmh:'6 km/h',otres:.3},
  klus:  {jmeno:'Klus', T:.68, d:.42,off:{LH:0,RF:0,RH:.5,LF:.5},  S:66,h:[30,24],ohyb:[60,46],kyv:[2,1.2],ocas:-8, dobu:2, kmh:'14 km/h',otres:1},
  cval:  {jmeno:'Cval', T:.62, d:.36,off:{LH:0,RH:.2,LF:.2,RF:.38},S:76,h:[34,28],ohyb:[70,56],kyv:[1,5],  ocas:-16,dobu:3, kmh:'25 km/h',otres:.85},
  trysk: {jmeno:'Trysk',T:.46, d:.27,off:{LH:0,RH:.1,LF:.32,RF:.42},S:88,h:[38,30],ohyb:[85,62],kyv:[1,6],  ocas:-26,dobu:4, kmh:'až 60 km/h',otres:1},
  tolt:  {jmeno:'Tölt', T:.56, d:.47,off:{LH:0,LF:.25,RH:.5,RF:.75},S:60,h:[44,22],ohyb:[88,40],kyv:[2,.6],ocas:-6, dobu:4, kmh:'až 30 km/h',hladce:true,hlavaNahoru:7,otres:.06},
  mimochod:{jmeno:'Mimochod',T:.5,d:.32,off:{LH:0,LF:.02,RH:.5,RF:.52},S:84,h:[30,26],ohyb:[60,50],kyv:[2,2],ocas:-20,dobu:2,kmh:'až 45 km/h',otres:.9}
};

/* =================================================================== */
function vytvor(o){
  o=Object.assign({barva:'hnedak',typ:'kun',vzor:'',odznak:'',ponozky:[0,0,0,0],usi:'vpred',oko:'',hlava:'',ocas:'',
                   seed:7,stin:true,sedlo:false,sklenice:false,snih:false,uzdecka:false,bahno:0},o||{});
  const id='k'+(++UID);
  const ty=TYPY[o.typ]||TYPY.kun;
  let B=typeof o.barva==='string'?(BARVY[o.barva]||BARVY.hnedak):Object.assign({},BARVY.hnedak,o.barva);
  B=Object.assign({},B);
  const tygr=o.vzor==='tygr', deka=o.vzor==='deka';
  const zaklad=tygr?'#f4f1ea':B.srst;
  const skvrnyBarva=tygr||deka?(o.barva==='vranik'?'#211c19':tmav(B.srst,.15)):null;
  const srst=zaklad, hriva=B.hriva, dolni=B.nohy||(tygr?svet(B.srst,.55):srst);
  const daleko=c=>tmav(c,.22);
  const rand=rnd(o.seed);

  /* typové transformace */
  const Mt=ty.torso;
  /* nohy pro tento typ */
  const nohy={};
  for(const k in NOHY){
    const n=NOHY[k];
    nohy[k]={koren0:ap(Mt,n.koren),L:n.L.map(v=>v*ty.nohaL),W:n.W.map(v=>v*ty.nohaW),dx:n.dx*ty.nohaL,predni:n.predni,blizko:n.blizko,
             kopH:11*Math.min(1.2,ty.kopyto),kopW:ty.kopyto};
  }
  /* svislý posun těla, aby stálo na zemi s lehce povolenými klouby */
  const nF=nohy.LF, fetY=ZEM-nF.kopH-Math.cos(SPENKA)*nF.L[2];
  const posun=fetY-(nF.L[0]+nF.L[1])*.975-nF.koren0[1];
  for(const k in nohy){ nohy[k].koren0=[nohy[k].koren0[0],nohy[k].koren0[1]+posun]; }
  const Mbody=T(0,posun);            /* tělo (bez animace) */

  /* ---------- defs ---------- */
  const torsoD=TORSO, krkD=KRK;
  let defs='';
  defs+=`<clipPath id="${id}ct"><path d="${torsoD}"/></clipPath>`;
  defs+=`<clipPath id="${id}ck"><path d="${krkD}"/></clipPath>`;
  defs+=`<linearGradient id="${id}gs" gradientUnits="userSpaceOnUse" x1="0" y1="30" x2="0" y2="215"><stop offset="0" stop-color="#fff" stop-opacity="${.1+(B.lesk||0)*.5}"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient>`;
  defs+=`<radialGradient id="${id}gl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity="${.12+(B.lesk||0)*.35}"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>`;

  /* ---------- trup ---------- */
  let trup=`<path d="${torsoD}" fill="${srst}"/>`;
  let trupNad='';
  if(B.bricho) trupNad+=`<ellipse cx="200" cy="203" rx="70" ry="20" fill="${B.bricho}" opacity=".9"/>`;
  if(B.grosy){ const r2=rnd(o.seed+3); for(let i=0;i<46;i++){const x=95+r2()*200,y=100+r2()*100; trupNad+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(4+r2()*5)}" fill="${B.grosy}" opacity="${f1(.55+r2()*.4)}"/>`;} }
  if(o.vzor==='strakac'){
    trupNad+=`<path d="M150 70 C170 100 160 140 182 160 C200 178 230 168 236 196 C238 214 210 230 170 226 C150 224 140 206 128 200 C110 190 118 150 126 120 C130 100 140 82 150 70Z" fill="#fbfaf7"/>`;
    trupNad+=`<path d="${blob(268,170,22,.5,rand,18)}" fill="#fbfaf7"/>`;
  }
  if(tygr){ for(let i=0;i<70;i++){const x=88+rand()*215,y=92+rand()*125; trupNad+=`<path d="${blob(x,y,2.5+rand()*4.5,.5,rand)}" fill="${skvrnyBarva}"/>`;} }
  if(deka){
    trupNad+=`<path d="M200 80 C190 120 178 140 170 160 C160 188 120 200 96 190 L80 80Z" fill="#f7f5f0"/>`;
    for(let i=0;i<22;i++){const x=95+rand()*90,y=96+rand()*90; if(x+ (y-90)*.4 > 190) continue; trupNad+=`<path d="${blob(x,y,3+rand()*4,.5,rand)}" fill="${skvrnyBarva}"/>`;}
  }
  if(B.pruh) trupNad+=`<path d="M252 94 C232 92 214 104 196 107 C176 109 160 99 140 96 C122 93 104 98 96 110" fill="none" stroke="${B.pruh}" stroke-width="4.5" stroke-linecap="round" opacity=".85"/>`;
  /* stínování: plec, kýta, břicho */
  trupNad+=`<path d="M262 104 C276 124 284 150 282 176" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" opacity=".06"/>`;
  trupNad+=`<path d="M150 150 C140 170 136 186 138 204" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" opacity=".06"/>`;
  trupNad+=`<ellipse cx="128" cy="128" rx="34" ry="30" fill="url(#${id}gl)"/>`;
  trupNad+=`<ellipse cx="268" cy="132" rx="24" ry="30" fill="url(#${id}gl)" opacity=".7"/>`;
  trupNad+=`<rect x="70" y="60" width="250" height="160" fill="url(#${id}gs)"/>`;
  if(o.bahno){ const r3=rnd(o.seed+9); for(let i=0;i<14*o.bahno;i++){const x=100+r3()*190,y=120+r3()*95; trupNad+=`<path d="${blob(x,y,5+r3()*12,.7,r3)}" fill="#6b4a2b" opacity=".85"/>`;} }
  const snihHrbet=o.snih?`<path d="M254 99 C246 90 236 92 228 94 C220 90 210 96 200 100 C190 98 180 103 170 97 C160 92 148 95 138 91 C126 87 112 92 100 101 C104 109 120 103 136 101 C154 105 174 110 196 110 C216 106 236 100 254 104Z" fill="#fff"/><path d="M150 96 C160 93 170 98 178 101" fill="none" stroke="#dbe9f5" stroke-width="2" stroke-linecap="round"/>`:'';
  const trupG=`<g transform="${mstr(Mt)}">${trup}<g clip-path="url(#${id}ct)">${trupNad}</g>${snihHrbet}</g>`;

  /* ---------- hlava a krk ---------- */
  const hlavaBarva=B.hlava||srst;
  let krk=`<path d="${krkD}" fill="${srst}"/>`;
  let krkNad='';
  if(B.hlava) krkNad+=`<path d="M330 20 C350 36 380 70 400 110 L360 140 C340 112 322 92 300 84Z" fill="${B.hlava}" opacity=".9"/>`;
  if(o.vzor==='strakac') krkNad+=`<path d="M250 70 C262 92 258 118 276 132 C290 142 300 150 296 160 L230 160 C226 130 236 96 250 70Z" fill="#fbfaf7"/>`;
  if(tygr){ for(let i=0;i<26;i++){const x=240+rand()*100,y=40+rand()*90; if(x>335&&y<60) continue; krkNad+=`<path d="${blob(x,y,2.2+rand()*3.6,.5,rand)}" fill="${skvrnyBarva}"/>`;} }
  if(B.chraps) krkNad+=`<path d="M374 96 C384 100 392 110 388 120 C380 124 368 120 362 114 C364 106 368 100 374 96Z" fill="${B.chraps}" opacity=".95"/>`;
  /* odznaky na hlavě */
  const bila='#fbfaf6';
  if(o.odznak==='hvezda'||o.odznak==='hvezdaLysina') krkNad+=`<path d="M352 43 L355 49 L362 50 L357 54 L358 61 L352 57.5 L346 61 L347 54 L342 50 L349 49Z" fill="${bila}"/>`;
  if(o.odznak==='lysina'||o.odznak==='hvezdaLysina') krkNad+=`<path d="M347 41 C356 46 364 56 371 70 C377 82 384 94 390 104 C393 112 392 119 386 121 C381 121 380 116 378 110 C372 96 364 80 356 66 C352 58 348 50 345 44Z" fill="${bila}"/>`;
  if(o.odznak==='nos') krkNad+=`<ellipse cx="385" cy="110" rx="7" ry="8" fill="${bila}"/>`;
  if(o.odznak==='hvezdaLysina'||o.odznak==='lysina') krkNad+=`<ellipse cx="384" cy="112" rx="6" ry="7" fill="${bila}"/>`;
  /* stín lícní kosti a hrdla */
  krkNad+=`<path d="M326 96 C330 82 344 76 356 84 C350 92 344 100 340 108 C334 104 328 100 326 96Z" fill="#000" opacity=".06"/>`;
  krkNad+=`<path d="M300 140 C304 118 312 102 322 96 C312 108 306 124 300 140Z" fill="#000" opacity=".08"/>`;
  krkNad+=`<rect x="220" y="0" width="200" height="170" fill="url(#${id}gs)"/>`;

  /* oko */
  const okoB=B.oko||'#2a1a10';
  let oko='';
  const OX=348,OY=60;
  if(o.oko==='zavrene'){
    oko=`<path d="M${OX-6} ${OY} Q${OX} ${OY+4} ${OX+6} ${OY+1}" fill="none" stroke="#1d130d" stroke-width="2" stroke-linecap="round"/>
         <path d="M${OX-4} ${OY+2.6} l-1.5 2.4 M${OX} ${OY+3.4} l0 2.6 M${OX+4} ${OY+2.6} l1.2 2.4" stroke="#1d130d" stroke-width="1.2" stroke-linecap="round"/>`;
  } else {
    const vyd=o.oko==='vydesene';
    oko=`<g transform="rotate(28 ${OX} ${OY})">`
       +(vyd?`<ellipse cx="${OX}" cy="${OY}" rx="7.6" ry="6" fill="#fff"/>`:'')
       +`<ellipse cx="${OX}" cy="${OY}" rx="7" ry="5.2" fill="${okoB}"/>`
       +`<ellipse cx="${OX+1}" cy="${OY}" rx="4" ry="3.4" fill="#120b07" opacity=".85"/>`
       +`<circle cx="${OX+2.4}" cy="${OY-1.8}" r="1.9" fill="#fff"/>`
       +`<circle cx="${OX-2}" cy="${OY+1.6}" r=".7" fill="#fff" opacity=".7"/>`
       +(o.oko==='pul'?`<path d="M${OX-7} ${OY-5} L${OX+7} ${OY-5} L${OX+7} ${OY+.6} Q${OX} ${OY+1.8} ${OX-7} ${OY+.4}Z" fill="${hlavaBarva}"/><path d="M${OX-6.5} ${OY+.4} Q${OX} ${OY+1.8} ${OX+6.5} ${OY+.6}" fill="none" stroke="#1d130d" stroke-width="1.3"/>`
                        :`<path d="M${OX-7} ${OY-3} Q${OX} ${OY-7.4} ${OX+7} ${OY-2.4}" fill="none" stroke="${tmav(hlavaBarva,.35)}" stroke-width="1.6" stroke-linecap="round"/>`)
       +`</g>`;
  }
  /* nozdra, huba */
  const nozdra=o.oko==='vydesene'?`<ellipse cx="381" cy="104" rx="3.6" ry="5" transform="rotate(30 381 104)" fill="#1d130d" opacity=".8"/>`
    :`<path d="M377 99 C382 100 385 104 384 109 C382 106 379 103 377 99Z" fill="#1d130d" opacity=".75"/>`;
  const huba=`<path d="M379 117 C374 115 370 114 366 115" fill="none" stroke="#1d130d" stroke-width="1.6" stroke-linecap="round" opacity=".55"/>`;

  /* uši */
  const usiU={vpred:14,stranou:-28,vzad:-62,nastrazene:4,ospale:-40}[o.usi]??14;
  const ucho=(dx,dy,c,u)=>`<g transform="translate(${dx} ${dy}) rotate(${u} 332 36)"><path d="M325 38 C322 26 326 15 333 6 C339 15 341 26 339 38Z" fill="${c}"/><path d="M328 34 C327 26 330 18 333 12 C336 19 337 27 336 34Z" fill="${tmav(c,.3)}" opacity=".55"/></g>`;
  const uchoDaleko=ucho(-9,3,daleko(hlavaBarva),usiU-6);
  const uchoBlizko=ucho(0,0,hlavaBarva,usiU);

  /* hříva */
  const H=ty.hriva;
  let hrivaD='';
  {
    const r4=rnd(o.seed+5);
    if(H.typ==='kartac'){
      const top=[],bot=[],n=18;
      for(let i=0;i<=n;i++){
        const t=i/n,p=bez(HREBEN,t),nn=bezN(HREBEN,t);
        const h=(H.delka[0]+(H.delka[1]-H.delka[0])*t)*(t<.06?t/.06:1)*(t>.95?(1-t)/.05:1);
        top.push([p[0]+nn[0]*h+(i%2?1.2:-1.2),p[1]+nn[1]*h]);
        bot.push([p[0]-nn[0]*4,p[1]-nn[1]*4]);
      }
      hrivaD=cr(top.concat(bot.reverse()),true);
    } else {
      /* pás podél hřebene + vlající prameny */
      const top=[],bot=[],n=14;
      for(let i=0;i<=n;i++){const t=i/n,p=bez(HREBEN,t),nn=bezN(HREBEN,t);top.push([p[0]+nn[0]*3,p[1]+nn[1]*3]);bot.push([p[0]-nn[0]*9,p[1]-nn[1]*9+2]);}
      hrivaD=cr(top.concat(bot.reverse()),true);
      const N=H.huste?12:9;
      for(let i=0;i<N;i++){
        const t0=Math.max(0,(i-.15)/N),t1=Math.min(1,(i+1.35)/N),tm=(t0+t1)/2;
        const p0=bez(HREBEN,t0),p1=bez(HREBEN,t1),pm=bez(HREBEN,tm),nn=bezN(HREBEN,tm);
        const dir=[-nn[1],nn[0]]; /* směr hřebene (k týlu) */
        const L=(H.delka[0]+(H.delka[1]-H.delka[0])*(1-tm))*H.objem*(.82+r4()*.36);
        const tip=[pm[0]-nn[0]*L-dir[0]*L*.32,pm[1]-nn[1]*L-dir[1]*L*.32+L*.12];
        const dn=[-nn[0],-nn[1]];
        const q0=[p0[0]+nn[0]*2,p0[1]+nn[1]*2],q1=[p1[0]+nn[0]*2,p1[1]+nn[1]*2];
        const a1=[q1[0]+dn[0]*L*.55,q1[1]+dn[1]*L*.55],b1=[tip[0]+dir[0]*3.2,tip[1]+dir[1]*3.2];
        const b2=[tip[0]-dir[0]*3.2,tip[1]-dir[1]*3.2],a2=[q0[0]+dn[0]*L*.35,q0[1]+dn[1]*L*.35];
        const P2=v=>f1(v[0])+' '+f1(v[1]);
        hrivaD+='M'+P2(q1)+'C'+P2(a1)+' '+P2(b1)+' '+P2(tip)+'C'+P2(b2)+' '+P2(a2)+' '+P2(q0)+'Z';
      }
    }
  }
  let hrivaSvg=`<path d="${hrivaD}" fill="${hriva}"/>`;
  if(B.hrivaStred) hrivaSvg+=`<path d="${cr([[242,100],[262,76],[292,48],[328,32]].map(p=>[p[0],p[1]-1]),false)}" fill="none" stroke="${B.hrivaStred}" stroke-width="4" stroke-linecap="round"/>`;
  if(H.typ!=='kartac') hrivaSvg+=`<path d="${cr([.12,.3,.5,.7,.88].map(t=>{const p=bez(HREBEN,t),nn=bezN(HREBEN,t);return[p[0]-nn[0]*6,p[1]-nn[1]*6];}),false)}" fill="none" stroke="${svet(hriva,.22)}" stroke-width="1.6" stroke-linecap="round" opacity=".5"/>`;
  /* ofina */
  let ofina='';
  if(ty.ofina>0){
    const k=ty.ofina;
    ofina=`<path d="M330 30 C338 31 346 36 350 ${44+6*k} C352 ${50+10*k} 351 ${56+12*k} 348 ${60+14*k} C345 ${52+10*k} 341 ${46+7*k} 336 ${44+4*k} C334 ${46+5*k} 330 ${48+5*k} 327 ${48+6*k} C329 42 329 36 330 30Z" fill="${hriva}"/>`;
  }

  /* uzdečka */
  const uzda=o.uzdecka?`<g fill="none" stroke="#5a3418" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M336 34 C340 50 344 78 352 106"/><path d="M352 106 C362 112 372 116 382 116"/><path d="M342 50 C352 46 360 50 362 56"/><path d="M370 112 C374 102 378 98 380 96"/></g><circle cx="372" cy="114" r="3.4" fill="#c9c9c9"/>`:'';

  const snihKrk=o.snih?`<path d="M326 28 C312 30 296 38 284 48 C274 56 262 70 252 84 C262 76 274 64 288 54 C300 46 314 38 328 34Z" fill="#fff"/><path d="M332 26 C336 24 340 26 342 30 C338 30 334 30 330 30Z" fill="#fff"/>`:'';
  const krkG=`<g class="krk">${uchoDaleko}${krk}<g clip-path="url(#${id}ck)">${krkNad}</g>${oko}${nozdra}${huba}${uzda}${hrivaSvg}${uchoBlizko}${ofina}${snihKrk}</g>`;

  /* ocas */
  const O=ty.ocas;
  let ocasD;
  {
    const len=150*O.delka, w=O.objem;
    const s=[[0,0],[-12,18],[-20,45],[-22,80],[-18,115],[-12,len]];
    const ww=[8,13,17,18,15,4].map(v=>v*w);
    if(O.oslik){ ww[1]=6;ww[2]=6;ww[3]=12*w;ww[4]=16*w; }
    const L=[],P=[];
    s.forEach((p,i)=>{const q=s[Math.min(i+1,s.length-1)],r=s[Math.max(i-1,0)];let dx=q[0]-r[0],dy=q[1]-r[1];const l=Math.hypot(dx,dy)||1;const nx=-dy/l,ny=dx/l;L.push([p[0]+nx*ww[i]/2,p[1]+ny*ww[i]/2]);P.push([p[0]-nx*ww[i]/2,p[1]-ny*ww[i]/2]);});
    const spicka=[[-14,len+8],[-8,len+2],[-4,len+10]];
    ocasD=cr(L.concat(O.chmyri?[]:spicka).concat(P.reverse()),true);
  }
  const ocasG=`<g class="ocas"><path d="${ocasD}" fill="${hriva}"/><path d="${ocasD}" fill="none" stroke="${tmav(hriva,.3)}" stroke-width="1" opacity=".3"/></g>`;

  /* sedlo, sklenice, sníh na hřbetě */
  let navrch='';
  if(o.sedlo||o.sklenice){
    navrch+=`<path d="M176 104 C190 106 214 104 232 96 C240 112 238 140 226 150 C210 154 190 154 176 150 C168 136 168 118 176 104Z" fill="#d9473f"/>`;
    navrch+=`<path d="M184 100 C198 104 216 102 228 94 C232 104 230 114 224 120 C210 124 196 124 186 120 C180 112 180 104 184 100Z" fill="#5b3418"/>`;
    navrch+=`<path d="M196 118 L198 168" stroke="#3a2614" stroke-width="3"/><rect x="190" y="166" width="16" height="7" rx="3" fill="#bdbdbd"/>`;
  }
  if(o.sklenice){
    navrch+=`<g class="sklenice"><path d="M194 52 L222 52 L218 98 L198 98Z" fill="#e8f6ff" opacity=".55" stroke="#9fc6dd" stroke-width="2"/>
      <g class="voda"><path class="hladina" d="M195.5 64 L220.5 64 L217.6 96 L198.4 96Z" fill="#5fb6ec" opacity=".85"/></g>
      <path d="M200 58 L201 92" stroke="#fff" stroke-width="2.5" opacity=".7" stroke-linecap="round"/></g>`;
  }
  /* stín */
  const stin=o.stin?`<ellipse class="stin" cx="205" cy="${ZEM+1}" rx="${f1(120*(o.typ==='hribe'?.75:1))}" ry="7" fill="#000" opacity=".14"/>`:'';

  const svg=document.createElementNS(NS,'svg');
  svg.setAttribute('viewBox',VB);
  svg.setAttribute('class','kun');
  svg.innerHTML=`<defs>${defs}</defs>${stin}<g class="nD"></g>
    <g class="telo"><g class="ocasG">${ocasG}</g>${trupG}<g class="krkG">${krkG}</g><g class="navrch">${navrch}</g></g>
    <g class="nB"></g>`;

  /* ---------- nohy: prvky ---------- */
  const nD=svg.querySelector('.nD'), nB=svg.querySelector('.nB');
  const poradi=['RH','RF','LH','LF'];
  const ponozky={LF:o.ponozky[0]|0,RF:o.ponozky[1]|0,LH:o.ponozky[2]|0,RH:o.ponozky[3]|0};
  const prvky={};
  for(const k of poradi){
    const n=nohy[k], g=document.createElementNS(NS,'g');
    const tm=c=>n.blizko?c:daleko(c);
    const pon=ponozky[k];
    const cHorni=tm(srst), cDolni=tm(pon===2?bila:dolni), cSpenka=tm(pon?bila:dolni);
    const cKop=tm(pon?'#d6c39f':B.kopyta);
    const gradId=id+'g'+k, prechod=cHorni!==cDolni;
    if(prechod){ const lg=document.createElementNS(NS,'linearGradient'); lg.setAttribute('id',gradId); lg.setAttribute('gradientUnits','userSpaceOnUse');
      lg.innerHTML=`<stop offset="0" stop-color="${cHorni}"/><stop offset="${pon===2?.5:.62}" stop-color="${cHorni}"/><stop offset="1" stop-color="${cDolni}"/>`; svg.querySelector('defs').appendChild(lg); }
    g.innerHTML=`<path class="a" fill="${prechod?'url(#'+gradId+')':cHorni}"/><circle class="kl" fill="${cDolni}"/><path class="b" fill="${cDolni}"/><circle class="sp" fill="${cSpenka}"/><path class="c" fill="${cSpenka}"/>`
      +(ty.rousy?`<path class="r" fill="${tm(pon?bila:(B.nohy?hriva:svet(dolni,.08)))}"/>`:'')
      +(B.zebra&&n.blizko?`<path class="z" fill="none" stroke="${tmav(dolni,.25)}" stroke-width="2.2" stroke-linecap="round" opacity=".6"/>`:'')
      +`<path class="k" fill="${cKop}"/>`
      +(tygr&&k[1]==='H'?'':'');
    (n.blizko?nB:nD).appendChild(g);
    prvky[k]={grad:prechod?svg.querySelector('#'+gradId):null,g,a:g.querySelector('.a'),kl:g.querySelector('.kl'),b:g.querySelector('.b'),sp:g.querySelector('.sp'),c:g.querySelector('.c'),k:g.querySelector('.k'),r:g.querySelector('.r'),z:g.querySelector('.z')};
  }
  /* bahno na nohách se nekreslí – stačí trup */

  const telo=svg.querySelector('.telo'), krkEl=svg.querySelector('.krkG'), ocasEl=svg.querySelector('.ocasG');
  const vodaEl=svg.querySelector('.voda'), hladEl=svg.querySelector('.hladina');

  /* ---------- stav animace ---------- */
  const st={chod:'stuj',p:0,rych:1,yF:0,yH:0,init:false,kapky:[],voda:0,vodaV:0,cas:0,pas:o.hlava==='pase'?1:0,
            hlavaCil:o.hlava==='pase'?1:0,odpocinek:o.noha==='odpociva'};
  const zvuky={};

  function noha(k,fet,swing,flex){
    const n=nohy[k],e=prvky[k];
    const root=n.root;
    const r=ik(root,fet,n.L[0],n.L[1],n.predni);
    const J=r.J,F=r.F;
    const aP=SPENKA-flex;                                   /* sklon spěnky */
    const C=[F[0]+Math.sin(aP)*n.L[2],F[1]+Math.cos(aP)*n.L[2]];
    const W=n.W;
    n.J=J; n.F=F; n.C=C;
    e.a.setAttribute('d',kapsle(root,J,W[0],W[1]));
    if(e.grad){ e.grad.setAttribute('x1',f1(root[0]));e.grad.setAttribute('y1',f1(root[1]));e.grad.setAttribute('x2',f1(J[0]));e.grad.setAttribute('y2',f1(J[1])); }
    e.kl.setAttribute('cx',f1(J[0]));e.kl.setAttribute('cy',f1(J[1]));e.kl.setAttribute('r',f1(W[1]*.5));
    e.b.setAttribute('d',kapsle(J,F,W[2],W[3]));
    e.sp.setAttribute('cx',f1(F[0]));e.sp.setAttribute('cy',f1(F[1]));e.sp.setAttribute('r',f1(W[3]*.66));
    e.c.setAttribute('d',kapsle(F,C,W[4],W[4]));
    /* kopyto – osa kopyta = spěnka pootočená zpět o SPENKA */
    const aK=aP-SPENKA*.92, sx=Math.sin(aK), cy=Math.cos(aK), nx=cy, ny=-sx;  /* nx,ny = dopředu kolmo */
    const kw=n.kopW, h=n.kopH;
    const p=(fx,fy)=>f1(C[0]+nx*fx+sx*fy)+' '+f1(C[1]+ny*fx+cy*fy);
    e.k.setAttribute('d','M'+p(-6*kw,-1.5)+'L'+p(5.5*kw,-1.5)+'L'+p(10*kw,h)+'Q'+p(1.5*kw,h+1.6)+' '+p(-7*kw,h)+'Z');
    if(e.r){
      const b1=[F[0]-6*W[3]/11,F[1]-14],b2=[C[0]-4,C[1]+3];
      e.r.setAttribute('d',cr([[J[0]-W[2]*.3,J[1]+12],[F[0]-W[3]*.9-4,F[1]+2],[b2[0]-8,b2[1]+n.kopH*.9],[b2[0]+12*kw,b2[1]+n.kopH*1.05],[C[0]+2,C[1]-2],[F[0],F[1]-6]],true));
    }
    if(e.z){
      const q=(t,w)=>{const x=J[0]+(F[0]-J[0])*t,y=J[1]+(F[1]-J[1])*t,dx=F[0]-J[0],dy=F[1]-J[1],l=Math.hypot(dx,dy);return'M'+f1(x+dy/l*w)+' '+f1(y-dx/l*w)+'L'+f1(x-dy/l*w)+' '+f1(y+dx/l*w);};
      const ra=root,ja=J; const q2=(t,w)=>{const x=ra[0]+(ja[0]-ra[0])*t,y=ra[1]+(ja[1]-ra[1])*t,dx=ja[0]-ra[0],dy=ja[1]-ra[1],l=Math.hypot(dx,dy);return'M'+f1(x+dy/l*w)+' '+f1(y-dx/l*w)+'L'+f1(x-dy/l*w)+' '+f1(y+dx/l*w);};
      e.z.setAttribute('d',q2(.62,5)+q2(.74,5.5)+q2(.86,6));
    }
    return C;
  }

  function krok(dt){
    const ch=CHODY[st.chod]||CHODY.stuj;
    st.cas+=dt;
    const stoji=st.chod==='stuj';
    if(!stoji) st.p=(st.p+dt*st.rych/ch.T)%1;
    /* cíle hlavy (pastva) */
    st.pas+=(st.hlavaCil-st.pas)*Math.min(1,dt*2.2);

    const kroky={};
    let cilF=null,cilH=null;
    const fetBase=k=>{const n=nohy[k];return ZEM-n.kopH-Math.cos(SPENKA)*n.L[2];};
    for(const k of poradi){
      const n=nohy[k];
      let fx,fy,flex=0,stance=true;
      const baseX=n.koren0[0]+n.dx-Math.sin(SPENKA)*n.L[2];
      if(stoji){
        fx=baseX; fy=fetBase(k);
        if(st.odpocinek&&k==='LH'){ fx=baseX+10; fy=fetBase(k)-7; flex=28*RAD; stance=false; }
      } else {
        const pl=(st.p-ch.off[k]+1)%1;
        const S=ch.S*(n.L[0]+n.L[1])/107;
        if(pl<ch.d){ const s=pl/ch.d; fx=baseX+S/2-S*s; fy=fetBase(k); }
        else {
          stance=false;
          const s=(pl-ch.d)/(1-ch.d), e=s*s*(3-2*s);
          const hh=(n.predni?ch.h[0]:ch.h[1])*ty.nohaL;
          fx=baseX-S/2+S*e + (n.predni?Math.sin(Math.PI*s)*S*.18:-Math.sin(Math.PI*s)*S*.1);
          fy=fetBase(k)-hh*Math.pow(Math.sin(Math.PI*Math.min(1,s*1.08)),.85);
          flex=((n.predni?ch.ohyb[0]:ch.ohyb[1])*RAD)*Math.sin(Math.PI*Math.pow(s,.8));
          fx-=Math.sin(flex)*n.L[2]*.5;
        }
        /* dopad kopyta */
        const prev=zvuky[k], nyni=pl<ch.d;
        if(nyni&&prev===false&&api.onDopad) api.onDopad(k,fx);
        zvuky[k]=nyni;
      }
      kroky[k]={fx,fy,flex,stance};
      if(stance){
        const dx=fx-n.koren0[0], reach=(n.L[0]+n.L[1])*.985;
        const need=fy-Math.sqrt(Math.max(1,reach*reach-dx*dx))-n.koren0[1]+1.2;
        if(n.predni) cilF=cilF===null?need:Math.max(cilF,need); else cilH=cilH===null?need:Math.max(cilH,need);
      }
    }
    const zakl=0;
    if(!st.init){ st.yF=cilF??zakl; st.yH=cilH??zakl; st.init=true; }
    const k1=1-Math.exp(-dt*30), k2=1-Math.exp(-dt*6);
    const vzlet=stoji?0:-(ch.kyv?ch.kyv[1]:0);
    st.yF+=((cilF!==null?cilF:st.yF+vzlet*.6)-st.yF)*(cilF!==null?k1:k2);
    st.yH+=((cilH!==null?cilH:st.yH+vzlet*.6)-st.yH)*(cilH!==null?k1:k2);
    if(stoji){ st.yF=cilF??st.yF; st.yH=cilH??st.yH; }
    /* hladký tölt: tělo skoro neposkakuje */
    let yF=st.yF,yH=st.yH;
    if(ch.hladce){ const m=(yF+yH)/2; yF=m+(yF-m)*.3; yH=m+(yH-m)*.3; }
    const xF=nohy.LF.koren0[0],xH=nohy.LH.koren0[0],xm=(xF+xH)/2,ym=(nohy.LF.koren0[1]+nohy.LH.koren0[1])/2;
    const uhel=Math.atan2(yF-yH,xF-xH)/RAD;
    const Ma=mul(T(0,(yF+yH)/2),R(uhel,xm,ym));
    st.Ma=Ma; st.dy=(yF+yH)/2; st.uhel=uhel;
    telo.setAttribute('transform',mstr(mul(Ma,Mbody)));
    /* krk: kývání + pastva */
    let kyv=0;
    if(!stoji){ const kv=ch.kyv||[2,2]; kyv=kv[1]*Math.sin(2*Math.PI*(st.p*kv[0]+.1)); }
    const nahoru=stoji?0:(ch.hlavaNahoru||0);
    const pase=st.pas*52;
    const dych=stoji?Math.sin(st.cas*1.4)*.6:0;
    krkEl.setAttribute('transform',mstr(mul(ty.krk,R(kyv+pase-nahoru+dych,KRK_KLOUB[0],KRK_KLOUB[1]))));
    /* ocas */
    let oc=(o.ocas==='nahoru'?40:o.ocas==='mava'?Math.sin(st.cas*5)*16:0)+(stoji?Math.sin(st.cas*.9)*2:(-ch.ocas+Math.sin(2*Math.PI*st.p*2)*3));
    ocasEl.setAttribute('transform',mstr(mul(ap0(Mt,OCAS_KOREN),R(oc,0,0))));
    /* nohy */
    const M=mul(Ma,I);
    for(const k of poradi){ const n=nohy[k]; n.root=ap(M,n.koren0); }
    for(const k of poradi){ const s=kroky[k]; noha(k,[s.fx,s.fy],!s.stance,s.flex); }
    /* voda ve sklenici: reaguje na zrychlení těla */
    if(vodaEl){
      /* hladina: podle chodu (tölt je hladký, klus drncá) */
      const otres=stoji?0:(ch.otres??.5);
      st.amp=(st.amp||0)+(otres-(st.amp||0))*Math.min(1,dt*4);
      st.voda=st.amp*Math.sin(2*Math.PI*(st.p*(ch.dobu||2)));
      const t=st.voda*9;
      hladEl.setAttribute('d',`M195.5 ${f1(64+t)} Q208 ${f1(64-t*.2+Math.abs(t)*.5)} 220.5 ${f1(64-t)} L217.6 96 L198.4 96Z`);
      st.slapnuti=Math.abs(st.voda);
      if(api.onVoda) api.onVoda(st.slapnuti);
    }
  }
  function ap0(M,p){const q=ap(M,p);return T(q[0],q[1]);}

  const api={
    el:svg, opts:o,
    chod(name){ if(name!==st.chod){ st.chod=name; for(const k in zvuky) zvuky[k]=undefined; } return api; },
    rychlost(r){ st.rych=r; return api; },
    pase(b){ st.hlavaCil=b?1:0; return api; },
    krok(dt){ krok(dt); return api; },
    stav:st, nohy,
    kohoutek:ap(mul(Mbody,Mt),[248,92])[1],
    get chodi(){ return st.chod!=='stuj'; }
  };
  krok(0);
  return api;
}

function inv(M){const d=M[0]*M[3]-M[1]*M[2];return[M[3]/d,-M[1]/d,-M[2]/d,M[0]/d,(M[2]*M[5]-M[3]*M[4])/d,(M[1]*M[4]-M[0]*M[5])/d];}

/* ---------- společná smyčka ---------- */
const bezi=new Set(); let raf=0,last=0;
function smycka(t){
  const dt=Math.min(.05,(t-(last||t))/1000); last=t;
  for(const k of bezi){ if(!k.el.isConnected){ bezi.delete(k); continue; } k.krok(dt); }
  raf=bezi.size?requestAnimationFrame(smycka):0; if(!raf) last=0;
}
function animuj(k){ bezi.add(k); if(!raf) raf=requestAnimationFrame(smycka); return k; }
function zastav(k){ bezi.delete(k); }

window.Kun={vytvor,animuj,zastav,BARVY,CHODY,TYPY,mix,tmav,svet};
})();
