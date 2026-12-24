/* Vánoční noc: obloha, měsíc, les, sníh, saně se soby (sobi = kun.js s parohy) a drobné kresby. */
'use strict';
window.V=(()=>{
  const f=v=>Math.round(v*10)/10;
  const nah=s=>{ let a=s>>>0||1; return ()=>{ a=(a+0x6D2B79F5)|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; };
  const hvezda4=(x,y,r,o=1)=>`<path d="M${f(x)} ${f(y-r)} Q${f(x)} ${f(y)} ${f(x+r)} ${f(y)} Q${f(x)} ${f(y)} ${f(x)} ${f(y+r)} Q${f(x)} ${f(y)} ${f(x-r)} ${f(y)} Q${f(x)} ${f(y)} ${f(x)} ${f(y-r)}Z" fill="#fff" opacity="${o}"/>`;
  const hvezda5=(x,y,r,c='#ffd25e',s='#c98a12')=>`<path d="${Array.from({length:10},(_,i)=>{ const a=-Math.PI/2+i*Math.PI/5, q=i%2?r*.45:r; return (i?'L':'M')+f(x+Math.cos(a)*q)+' '+f(y+Math.sin(a)*q); }).join('')}Z" fill="${c}" stroke="${s}" stroke-width="${f(Math.max(1,r*.09))}" stroke-linejoin="round"/>`;
  /* jedle: s sněhem, nebo jen tmavý obrys (x,y = pata kmene, v = výška) */
  const jedle=(x,y,v,sn=true,c=sn?'#1d5b7a':'#06182c')=>{ const p=5; let o=`<rect x="${f(x-v*.035)}" y="${f(y-v*.12)}" width="${f(v*.07)}" height="${f(v*.12)}" fill="${sn?'#3b2a2a':c}"/>`;
    for(let i=0;i<p;i++){ const w=v*(.33-i*.056), yb=y-v*(.08+i*.165), h=v*.31, xs=[1,.66,.33,0,-.33,-.66,-1];
      const zub=xs.map((k,j)=>`L${f(x+w*k)} ${f(yb-(j%2?v*.045:0)+Math.abs(k)*v*.012)}`).join('');
      o+=`<path d="M${f(x)} ${f(yb-h)} Q${f(x+w*.32)} ${f(yb-h*.36)} ${f(x+w)} ${f(yb)}${zub} Q${f(x-w*.32)} ${f(yb-h*.36)} ${f(x)} ${f(yb-h)}Z" fill="${c}"/>`;
      if(sn) o+=`<path d="M${f(x)} ${f(yb-h)} Q${f(x+w*.32)} ${f(yb-h*.36)} ${f(x+w)} ${f(yb)} Q${f(x+w*.6)} ${f(yb-v*.035)} ${f(x+w*.42)} ${f(yb-v*.012)} Q${f(x+w*.2)} ${f(yb-v*.09)} ${f(x)} ${f(yb-v*.04)} Q${f(x-w*.3)} ${f(yb-v*.1)} ${f(x-w*.45)} ${f(yb-v*.03)} Q${f(x-w*.7)} ${f(yb-v*.05)} ${f(x-w)} ${f(yb)} Q${f(x-w*.32)} ${f(yb-h*.36)} ${f(x)} ${f(yb-h)}Z" fill="#f3faff"/><path d="M${f(x-w)} ${f(yb)} Q${f(x-w*.32)} ${f(yb-h*.36)} ${f(x)} ${f(yb-h)} Q${f(x-w*.1)} ${f(yb-h*.4)} ${f(x-w*.45)} ${f(yb-v*.03)} Q${f(x-w*.7)} ${f(yb-v*.05)} ${f(x-w)} ${f(yb)}Z" fill="#a9d3ef"/>`; }
    return o; };
  const les=(seed,x0,x1,y,v0,v1,krok,c)=>{ const r=nah(seed); let o=''; for(let x=x0;x<x1;x+=krok*(.6+r()*.7)) o+=jedle(x,y+r()*8,v0+r()*(v1-v0),false,c); return o; };
  const mesic=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r*1.5}" fill="url(#vZar)"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#vMes)"/><g fill="#c9d2da" opacity=".55" clip-path="url(#vMesC)">
      <path d="M${x-r*.7} ${y-r*.5} q${r*.25} ${-r*.3} ${r*.6} ${-r*.12} q${r*.2} ${r*.2} ${-r*.05} ${r*.38} q${-r*.3} ${r*.12} ${-r*.42} ${r*.02} q${-r*.22} ${-r*.08} ${-r*.13} ${-r*.28}Z"/>
      <path d="M${x+r*.2} ${y-r*.1} q${r*.35} ${-r*.2} ${r*.55} ${r*.1} q${r*.1} ${r*.35} ${-r*.2} ${r*.5} q${-r*.35} ${-r*.02} ${-r*.3} ${-r*.25} q${-r*.2} ${-r*.15} ${-r*.05} ${-r*.35}Z"/>
      <ellipse cx="${x-r*.35}" cy="${y+r*.5}" rx="${r*.24}" ry="${r*.13}"/><circle cx="${x+r*.12}" cy="${y-r*.62}" r="${r*.09}"/><circle cx="${x-r*.62}" cy="${y+r*.14}" r="${r*.07}"/></g>`;
  const defs=(mx,my,mr)=>`<defs><radialGradient id="vObl" gradientUnits="userSpaceOnUse" cx="${mx}" cy="${my}" r="820"><stop offset="0" stop-color="#2fb0f2"/><stop offset=".33" stop-color="#1583cc"/><stop offset=".62" stop-color="#0b4a80"/><stop offset="1" stop-color="#05203f"/></radialGradient>
      <radialGradient id="vZar"><stop offset=".6" stop-color="#8fd8ff" stop-opacity=".75"/><stop offset="1" stop-color="#8fd8ff" stop-opacity="0"/></radialGradient><radialGradient id="vMes" cx=".42" cy=".4"><stop offset="0" stop-color="#fff"/><stop offset=".8" stop-color="#e9eef2"/><stop offset="1" stop-color="#d5dee6"/></radialGradient><clipPath id="vMesC"><circle cx="${mx}" cy="${my}" r="${mr}"/></clipPath>
      <linearGradient id="vSn1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#9fcdeb"/></linearGradient><linearGradient id="vSn2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eaf6ff"/><stop offset="1" stop-color="#7fb8df"/></linearGradient></defs>`;
  const obloha=(o={})=>{ const mx=o.mx??600,my=o.my??270,mr=o.mr??175, r=nah(11); let h='';
    for(let i=0;i<120;i++) h+=`<circle cx="${f(r()*1200)}" cy="${f(r()*560)}" r="${f(.7+r()*1.5)}" fill="#fff" opacity="${f(.4+r()*.6)}"/>`;
    for(let i=0;i<9;i++) h+=hvezda4(60+r()*1080,30+r()*430,7+r()*8,.95);
    return `<svg class="vScena" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${defs(mx,my,mr)}<rect width="1200" height="800" fill="url(#vObl)"/>${h}${mesic(mx,my,mr)}<g class="vSlot"></g>
      ${les(3,-20,1230,640,90,190,38,'#0a2c4e')}${les(8,-20,1230,665,110,215,44,'#05172b')}
      <path d="M0 640 C160 590 300 600 440 632 C620 672 760 610 900 612 C1040 612 1120 640 1200 622 V800 H0Z" fill="url(#vSn2)"/>
      ${jedle(120,665,170)}${jedle(228,672,110)}${jedle(1085,650,185)}${jedle(985,662,115)}
      <path d="M0 700 C200 640 380 672 560 700 C760 730 960 660 1200 690 V800 H0Z" fill="url(#vSn1)"/>${jedle(40,745,150)}${jedle(1165,742,140)}</svg>`; };
  /* sob = koník s parohy */
  const PAROH=(dx,c)=>`<g transform="translate(${dx} 0)" fill="none" stroke="${c}" stroke-linecap="round" stroke-linejoin="round"><path d="M330 22 C318 -8 292 -22 286 -62 C284 -78 290 -92 302 -100" stroke-width="8"/><path d="M306 -14 C322 -22 334 -34 338 -52 M289 -44 C274 -50 264 -62 262 -78 M286 -66 C296 -72 306 -72 314 -80 M326 6 C342 0 354 -8 360 -22" stroke-width="6"/></g>`;
  const sob=(seed,o={})=>{ const k=Kun.vytvor(Object.assign({barva:{srst:'#a4693b',hriva:'#ead9bd',nohy:'#6d4326',kopyta:'#2d1c12'},typ:'prevalsky',seed,stin:false},o)); const s=k.el; s.style.overflow='visible';
    const krk=s.querySelector('.krkG'); krk.insertAdjacentHTML('afterbegin',PAROH(9,'#5a3a22')); krk.insertAdjacentHTML('beforeend',PAROH(0,'#7a5231'));
    const oc=s.querySelector('.ocasG'); if(oc) oc.innerHTML='<ellipse cx="74" cy="112" rx="13" ry="9" fill="#f4ead8" transform="rotate(-28 74 112)"/>';
    s.querySelector('.navrch').insertAdjacentHTML('beforeend','<path d="M262 92 C268 120 266 152 252 176" fill="none" stroke="#c8202f" stroke-width="9" stroke-linecap="round"/><circle cx="266" cy="150" r="7" fill="#ffd25e" stroke="#a86f0c" stroke-width="2"/>'); return k; };
  const darek=(x,y,w,h,c,m,b='')=>`<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${f(w*.04)}" fill="${c}"/><rect x="${f(x+w*.42)}" y="${y}" width="${f(w*.16)}" height="${h}" fill="${m}"/><rect x="${f(x-w*.05)}" y="${f(y-h*.04)}" width="${f(w*1.1)}" height="${f(h*.2)}" rx="${f(w*.04)}" fill="${c}"/><rect x="${f(x-w*.05)}" y="${f(y+h*.13)}" width="${f(w*1.1)}" height="${f(h*.035)}" fill="#000" opacity=".16"/><rect x="${f(x+w*.42)}" y="${f(y-h*.04)}" width="${f(w*.16)}" height="${f(h*.2)}" fill="${m}"/>
      <path d="M${f(x+w*.5)} ${f(y-h*.04)} C${f(x+w*.2)} ${f(y-h*.36)} ${f(x+w*.1)} ${f(y-h*.06)} ${f(x+w*.5)} ${f(y-h*.04)} C${f(x+w*.8)} ${f(y-h*.36)} ${f(x+w*.9)} ${f(y-h*.06)} ${f(x+w*.5)} ${f(y-h*.04)}Z" fill="${m}" stroke="#000" stroke-opacity=".14" stroke-width="${f(w*.015)}"/>${b}</g>`;
  const saneTelo=`<g><path d="M14 150 C-6 150 -8 126 8 124 M8 150 H214 C240 150 246 130 238 116" fill="none" stroke="#e7b23a" stroke-width="7" stroke-linecap="round"/><path d="M54 148 V122 M150 148 V122" stroke="#e7b23a" stroke-width="6"/>
      ${darek(66,24,44,50,'#2f9e5b','#ffe9a8')}${darek(112,38,38,38,'#f4f7fb','#c8202f')}${darek(148,16,46,58,'#ffd25e','#c8202f')}<path d="M92 72 C96 34 126 28 140 72Z" fill="#8a5a34"/>
      <path d="M20 40 C34 78 40 70 78 72 H168 C196 72 196 36 214 22 C226 14 240 22 236 40 C230 84 214 124 176 126 H62 C30 124 12 92 6 52 C4 38 16 32 20 40Z" fill="#c8202f"/><path d="M20 40 C34 78 40 70 78 72 H168 C196 72 196 36 214 22" fill="none" stroke="#ffd25e" stroke-width="6" stroke-linecap="round"/><path d="M46 98 C70 114 150 116 186 96" fill="none" stroke="#ffd25e" stroke-width="4" stroke-linecap="round"/></g>`;
  /* celé spřežení letí doleva; vloží se do .vSlot (souřadnice scény) */
  const sprezeni=(svg,o={})=>{ const slot=svg.querySelector('.vSlot'), n=o.n??4, sirka=112, kroky=104, koni=[]; const y0=o.y??255, x0=o.x??330;
    slot.innerHTML=`<g class="vLet"><g class="vOtez"></g></g>`; const g=slot.querySelector('.vOtez'); const NS='http://www.w3.org/2000/svg';
    const xs=i=>x0+i*kroky, ys=i=>y0+Math.pow(i-n/2,2)*2.2-i*3;
    let ot=''; for(let i=0;i<n-1;i++) ot+=`M${f(xs(i)+66)} ${f(ys(i)+46)} Q${f(xs(i)+100)} ${f(ys(i)+54)} ${f(xs(i+1)+36)} ${f(ys(i+1)+44)} `; const xS=xs(n)+18, yS=ys(n)-8; ot+=`M${f(xs(n-1)+66)} ${f(ys(n-1)+46)} Q${f(xS-14)} ${f(yS+58)} ${f(xS+14)} ${f(yS+48)}`;
    g.insertAdjacentHTML('beforeend',`<path d="${ot}" fill="none" stroke="#3a2415" stroke-width="2.4"/>`);
    for(let i=0;i<n;i++){ const k=sob(5+i*3); const w=document.createElementNS(NS,'g'); w.setAttribute('transform',`translate(${f(xs(i)+sirka)} ${f(ys(i))}) scale(-1 1)`); k.el.setAttribute('width',sirka); k.el.setAttribute('height',f(sirka*310/420)); w.appendChild(k.el); g.appendChild(w); koni.push(k); if(o.klid!==true){ k.chod('cval'); Kun.animuj(k); } else { k.chod('cval'); k.krok(.11*i+.05); } }
    const r=nah(5); let pr=''; for(let i=0;i<46;i++){ const t=i/46; pr+=hvezda4(xS+165+t*330+r()*22,yS+66+Math.sin(t*4)*34+(r()-.5)*(16+t*70),2.5+r()*4.5,f(1-t*.75)); }
    g.insertAdjacentHTML('beforeend',`<g transform="translate(${f(xS)} ${f(yS)}) scale(.62)">${saneTelo}</g><g class="vPrach">${pr}</g>`); return koni; };
  return {f,nah,hvezda4,hvezda5,jedle,les,mesic,obloha,sob,sprezeni,darek,saneTelo};
})();
