/* Pomocné funkce a zvuky (vše se skládá přímo v prohlížeči, žádné nahrávky). */
'use strict';
window.H=(()=>{
  const NS='http://www.w3.org/2000/svg', R=Math.random;
  const mich=a=>{ a=[...a]; for(let i=a.length-1;i>0;i--){ const j=Math.floor(R()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
  const vyber=(a,n)=>mich(a).slice(0,n), jeden=a=>a[Math.floor(R()*a.length)], cis=(a,b)=>a+Math.floor(R()*(b-a+1));
  const bod=(svg,e)=>{ const m=svg.getScreenCTM().inverse(); return {x:e.clientX*m.a+e.clientY*m.c+m.e,y:e.clientX*m.b+e.clientY*m.d+m.f}; };
  const g=(rodic,html='',tr='',cl='')=>{ const n=document.createElementNS(NS,'g'); if(cl) n.setAttribute('class',cl); if(tr) n.setAttribute('transform',tr); n.innerHTML=html; rodic.appendChild(n); return n; };
  const poz=(n,x,y,s=1,r=0)=>n.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r}) scale(${s})`);
  const div=(rodic,cl='',html='')=>{ const n=document.createElement('div'); n.className=cl; n.innerHTML=html; rodic.appendChild(n); return n; };
  const btn=(rodic,cl,html,fn)=>{ const n=document.createElement('button'); n.type='button'; n.className=cl; n.innerHTML=html; if(fn) n.addEventListener('click',fn); rodic.appendChild(n); return n; };
  /* zvíře z kun.js / pes.js na místo ve scéně: nohy stojí na (x,y), šířka w, dívá se doprava */
  const zvire=(rodic,k,x,y,w,vlevo)=>{ const n=g(rodic,'',vlevo?`translate(${x+w} ${y-w*.714}) scale(-1 1)`:`translate(${x} ${y-w*.714})`); k.el.setAttribute('width',w); k.el.setAttribute('height',w*310/420); k.el.style.overflow='visible'; n.appendChild(k.el); return n; };
  return {NS,mich,vyber,jeden,cis,bod,g,poz,div,btn,zvire};
})();
window.Zvuk=(()=>{
  let c=null,out=null;
  const start=()=>{ const A=window.AudioContext||window.webkitAudioContext; if(!A) return null;
    if(!c){ try{ if(navigator.audioSession) navigator.audioSession.type='playback'; }catch(e){} c=new A(); out=c.createGain(); out.gain.value=.9; const k=c.createDynamicsCompressor(); out.connect(k); k.connect(c.destination); }
    if(c.state!=='running') c.resume().catch(()=>{}); return c; };
  for(const t of ['pointerup','touchend','click','keydown']) addEventListener(t,start,{capture:true,passive:true});
  document.addEventListener('visibilitychange',()=>{ if(!document.hidden&&c) start(); });
  const ton=(f,kdy=0,d=.4,v=.2,typ='sine',kam=out)=>{ if(!start()) return; kam=kam||out; const t=c.currentTime+.02+kdy, o=c.createOscillator(), q=c.createGain(); o.type=typ; o.frequency.value=f; q.gain.setValueAtTime(0,t); q.gain.linearRampToValueAtTime(v,t+.012); q.gain.exponentialRampToValueAtTime(.0006,t+d); o.connect(q); q.connect(kam); o.start(t); o.stop(t+d+.05); };
  const zvon=(f,kdy=0,d=1.4,v=.2,kam)=>[[1,1],[2,.45],[3,.2],[4.2,.1]].forEach(([n,a],i)=>ton(f*n,kdy,d/(1+i*.6),v*a,'sine',kam));
  const POL={C:0,D:2,E:4,F:5,G:7,A:9,B:11,H:11};
  const frek=n=>{ const m=/^([A-H])([#b]?)(\d)$/.exec(n); return 440*2**((POL[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)+12*(+m[3]+1)-69)/12); };
  /* melodie = "G4:1.5 A4:.5 R:1" ; vrací {ms, stop} */
  const hraj=(mel,o={})=>{ const {doba=.42,kolik=1e9,v=.2,bas=false}=o; if(!start()) return {ms:0,stop(){}}; const bus=c.createGain(); bus.connect(out); let t=0; const noty=mel.trim().split(/\s+/).slice(0,kolik);
    noty.forEach(n=>{ const [p,b]=n.split(':'), d=(b?+b:1)*doba; if(p!=='R'){ zvon(frek(p),t,Math.max(.7,d*1.5),v,bus); if(bas) ton(frek(p)/2,t,d*.95,v*.35,'triangle',bus); } t+=d; });
    return {ms:t*1000,stop(){ try{ bus.gain.setTargetAtTime(0,c.currentTime,.04); setTimeout(()=>bus.disconnect(),400); }catch(e){} }}; };
  const sum=(d=.25,v=.12,f=900)=>{ if(!start()) return; const n=Math.floor(c.sampleRate*d), b=c.createBuffer(1,n,c.sampleRate), x=b.getChannelData(0); for(let i=0;i<n;i++) x[i]=(Math.random()*2-1)*(1-i/n)**2; const s=c.createBufferSource(), l=c.createBiquadFilter(), q=c.createGain(); s.buffer=b; l.type='lowpass'; l.frequency.value=f; q.gain.value=v; s.connect(l); l.connect(q); q.connect(out); s.start(); };
  return {start,ton,zvon,frek,hraj,sum,
    klik:()=>ton(720,0,.07,.08,'triangle'), dobre:()=>{ zvon(784,0,.7,.16); zvon(1047,.1,.9,.16); }, spatne:()=>{ ton(233,0,.22,.13,'triangle'); ton(185,.13,.3,.13,'triangle'); },
    hotovo:()=>[523,659,784,1047].forEach((f,i)=>zvon(f,i*.11,1.1,.16)), fanfara:()=>hraj('G4:.5 G4:.5 G4:.5 C5:1.5 G4:.5 C5:.5 E5:1 C5:.5 E5:.5 G5:3',{doba:.3,v:.2,bas:true})};
})();
