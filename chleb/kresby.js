/* Příběh chleba – vlastní kresby (SVG).
   K.mys(nálada) = myška Zrnka, průvodkyně
   K.P[klíč] = pečivo (viewBox 0 0 100 70), K.I[klíč] = suroviny a náčiní (viewBox 0 0 100 80)
   K.scena[1..5] = obrázky k příběhu (viewBox 0 0 800 450), K.pekarna() = pekárna s věcmi k hledání */
(function(){
'use strict';
const O='#3b2716';            // obrys jako v komiksu
const KUZE='#f1c39b', KOSILE='#f8f3e8', VESTA='#7a2e28', KALHOTY='#4a3424';
const K={};
const r1=n=>Math.round(n*10)/10;

/* ---------- myška Zrnka ---------- */
K.mys=(n='ok')=>{
  const rad=n==='radost', sm=n==='smutek';
  const pusa=rad?`<path d="M51 70 Q60 82 69 70 Z" fill="#8a2f2f" stroke="${O}" stroke-width="2" stroke-linejoin="round"/><path d="M55 75 Q60 79 65 75" fill="#e2777a"/>`
    :sm?`<path d="M52 74 Q60 68 68 74" fill="none" stroke="${O}" stroke-width="2.4" stroke-linecap="round"/>`
    :`<path d="M52 70 Q60 77 68 70" fill="none" stroke="${O}" stroke-width="2.4" stroke-linecap="round"/>`;
  const oci=sm?`<path d="M46 53 Q51 50 56 54" fill="none" stroke="${O}" stroke-width="2.2" stroke-linecap="round"/><path d="M64 54 Q69 50 74 53" fill="none" stroke="${O}" stroke-width="2.2" stroke-linecap="round"/><circle cx="51" cy="58" r="3.4" fill="${O}"/><circle cx="69" cy="58" r="3.4" fill="${O}"/>`
    :rad?`<path d="M46 58 Q51 51 56 58" fill="none" stroke="${O}" stroke-width="3" stroke-linecap="round"/><path d="M64 58 Q69 51 74 58" fill="none" stroke="${O}" stroke-width="3" stroke-linecap="round"/>`
    :`<circle cx="51" cy="57" r="4" fill="${O}"/><circle cx="69" cy="57" r="4" fill="${O}"/><circle cx="52.4" cy="55.6" r="1.4" fill="#fff"/><circle cx="70.4" cy="55.6" r="1.4" fill="#fff"/>`;
  const klas=`<g transform="translate(92 70) rotate(${rad?-30:12})"><path d="M0 40 L0 -14" stroke="#c08a2a" stroke-width="2.6" stroke-linecap="round"/>${[0,1,2,3,4].map(i=>`<ellipse cx="-4" cy="${-14+i*6}" rx="3.4" ry="5" fill="#e8b64a" stroke="#a87418" stroke-width="1" transform="rotate(-25 -4 ${-14+i*6})"/><ellipse cx="4" cy="${-11+i*6}" rx="3.4" ry="5" fill="#e8b64a" stroke="#a87418" stroke-width="1" transform="rotate(25 4 ${-11+i*6})"/>`).join('')}<ellipse cx="0" cy="-19" rx="3" ry="5" fill="#e8b64a" stroke="#a87418" stroke-width="1"/></g>`;
  const ruceRad=`<path d="M38 92 Q26 78 24 64" fill="none" stroke="${O}" stroke-width="9" stroke-linecap="round"/><path d="M38 92 Q26 78 24 64" fill="none" stroke="#b3a596" stroke-width="5.5" stroke-linecap="round"/><circle cx="24" cy="63" r="5" fill="#f2b8b0" stroke="${O}" stroke-width="2"/>
    <path d="M82 92 Q94 78 96 64" fill="none" stroke="${O}" stroke-width="9" stroke-linecap="round"/><path d="M82 92 Q94 78 96 64" fill="none" stroke="#b3a596" stroke-width="5.5" stroke-linecap="round"/><circle cx="96" cy="63" r="5" fill="#f2b8b0" stroke="${O}" stroke-width="2"/>`;
  const ruce=`<path d="M38 94 Q34 104 42 108" fill="none" stroke="${O}" stroke-width="9" stroke-linecap="round"/><path d="M38 94 Q34 104 42 108" fill="none" stroke="#b3a596" stroke-width="5.5" stroke-linecap="round"/><circle cx="43" cy="108" r="5" fill="#f2b8b0" stroke="${O}" stroke-width="2"/>
    <path d="M82 94 Q92 100 92 108" fill="none" stroke="${O}" stroke-width="9" stroke-linecap="round"/><path d="M82 94 Q92 100 92 108" fill="none" stroke="#b3a596" stroke-width="5.5" stroke-linecap="round"/><circle cx="92" cy="107" r="5" fill="#f2b8b0" stroke="${O}" stroke-width="2"/>`;
  return `<svg viewBox="0 0 120 130" aria-hidden="true">
  <path d="M38 112 C16 120 6 102 16 92 C24 84 18 74 10 76" fill="none" stroke="${O}" stroke-width="6" stroke-linecap="round"/><path d="M38 112 C16 120 6 102 16 92 C24 84 18 74 10 76" fill="none" stroke="#e7a29a" stroke-width="3" stroke-linecap="round"/>
  <ellipse cx="47" cy="124" rx="10" ry="5" fill="#f2b8b0" stroke="${O}" stroke-width="2"/><ellipse cx="73" cy="124" rx="10" ry="5" fill="#f2b8b0" stroke="${O}" stroke-width="2"/>
  <ellipse cx="60" cy="101" rx="27" ry="23" fill="#b3a596" stroke="${O}" stroke-width="2.6"/>
  <ellipse cx="60" cy="106" rx="16" ry="14" fill="#efe6da"/>
  <path d="M44 86 Q60 96 76 86 L76 120 Q60 126 44 120Z" fill="#fff" stroke="${O}" stroke-width="2" opacity=".95"/>
  ${rad?ruceRad:ruce}
  ${rad?'':klas}
  <circle cx="35" cy="42" r="16" fill="#b3a596" stroke="${O}" stroke-width="2.6"/><circle cx="35" cy="42" r="9.5" fill="#f4b9b2"/>
  <circle cx="85" cy="42" r="16" fill="#b3a596" stroke="${O}" stroke-width="2.6"/><circle cx="85" cy="42" r="9.5" fill="#f4b9b2"/>
  <circle cx="60" cy="61" r="25" fill="#b3a596" stroke="${O}" stroke-width="2.6"/>
  <ellipse cx="60" cy="70" rx="14" ry="10" fill="#efe6da"/>
  <circle cx="44" cy="67" r="4.5" fill="#f2a59c" opacity=".7"/><circle cx="76" cy="67" r="4.5" fill="#f2a59c" opacity=".7"/>
  ${oci}
  <ellipse cx="60" cy="66" rx="4.6" ry="3.4" fill="#e2777a" stroke="${O}" stroke-width="1.6"/>
  ${pusa}
  <g stroke="${O}" stroke-width="1.2" stroke-linecap="round" opacity=".7"><path d="M47 67 L32 64"/><path d="M47 70 L31 72"/><path d="M73 67 L88 64"/><path d="M73 70 L89 72"/></g>
  <path d="M41 42 C33 30 42 17 51 23 C53 11 67 11 69 23 C78 17 87 30 79 42 Z" fill="#fff" stroke="${O}" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M41 39 Q60 46 79 39 L79 46 Q60 53 41 46Z" fill="#fff" stroke="${O}" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M52 26 Q54 32 52 37 M60 22 Q62 30 60 37 M68 26 Q70 32 68 37" fill="none" stroke="#d9d2c6" stroke-width="1.6" stroke-linecap="round"/>
  </svg>`;
};

/* ---------- pečivo (viewBox 0 0 100 70) ---------- */
const P={};
const kurkaG=(id,a,b)=>`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>`;
let gid=0; const G=()=>'g'+(++gid);
P.rohlik=()=>{ const g=G(); return `${kurkaG(g,'#e9b260','#b87334')}
  <path d="M7 50 C16 18 84 18 93 50 C86 55 78 47 50 42 C22 47 14 55 7 50Z" fill="url(#${g})" stroke="${O}" stroke-width="2.4" stroke-linejoin="round"/>
  <g fill="none" stroke="#9a5a22" stroke-width="2.2" stroke-linecap="round"><path d="M28 28 Q33 36 30 45"/><path d="M41 24 Q46 33 43 42"/><path d="M57 24 Q61 33 58 42"/><path d="M71 28 Q75 37 71 45"/></g>
  <path d="M24 34 Q40 24 60 25" fill="none" stroke="#f6d59a" stroke-width="3" stroke-linecap="round" opacity=".8"/>
  <g fill="#fff">${[[34,30],[48,28],[63,29],[52,35],[38,37],[67,36],[44,33]].map(([x,y])=>`<rect x="${x}" y="${y}" width="2.4" height="2" rx=".4"/>`).join('')}</g>`; };
P.houska=()=>{ const g=G(); return `${kurkaG(g,'#efbd6a','#bd7a38')}
  <ellipse cx="50" cy="40" rx="36" ry="25" fill="url(#${g})" stroke="${O}" stroke-width="2.4"/>
  <g fill="none" stroke="#9a5a22" stroke-width="2.4" stroke-linecap="round"><path d="M50 16 C40 26 60 32 50 42 C40 52 58 58 52 64"/><path d="M18 32 C30 30 34 44 48 40 C62 36 68 48 84 44"/><path d="M26 54 C34 46 30 36 40 30"/><path d="M74 26 C66 34 72 44 62 50"/></g>
  <path d="M28 26 Q40 18 56 18" fill="none" stroke="#f8dca6" stroke-width="3" stroke-linecap="round" opacity=".8"/>
  <g fill="#3a3346">${[[36,30],[58,26],[44,46],[64,44],[30,42],[70,36],[52,34]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.3"/>`).join('')}</g>`; };
P.veka=()=>{ const g=G(); return `${kurkaG(g,'#ecb466','#b5702f')}
  <path d="M6 40 C6 24 26 20 50 20 C74 20 94 24 94 40 C94 54 74 58 50 58 C26 58 6 54 6 40Z" fill="url(#${g})" stroke="${O}" stroke-width="2.4"/>
  <g fill="#f6d49a" stroke="#9a5a22" stroke-width="1.6">${[22,40,58,76].map(x=>`<path d="M${x-6} 34 Q${x} 28 ${x+8} 26 Q${x+4} 34 ${x-6} 40Z"/>`).join('')}</g>`; };
P.bageta=()=>{ const g=G(); return `${kurkaG(g,'#f0c47c','#c08040')}
  <path d="M3 42 C3 32 24 28 50 28 C76 28 97 32 97 42 C97 50 76 53 50 53 C24 53 3 50 3 42Z" fill="url(#${g})" stroke="${O}" stroke-width="2.4"/>
  <g fill="#fbe2b0" stroke="#9a5a22" stroke-width="1.5">${[14,30,46,62,78].map(x=>`<path d="M${x-4} 39 Q${x+2} 32 ${x+10} 32 Q${x+6} 38 ${x-4} 43Z"/>`).join('')}</g>`; };
P.chleb=()=>{ const g=G(); return `${kurkaG(g,'#a8682e','#6b3a17')}
  <path d="M8 46 C8 22 30 12 50 12 C70 12 92 22 92 46 C92 58 72 62 50 62 C28 62 8 58 8 46Z" fill="url(#${g})" stroke="${O}" stroke-width="2.4"/>
  <g fill="#fff" opacity=".55"><ellipse cx="40" cy="24" rx="14" ry="5"/><ellipse cx="64" cy="30" rx="12" ry="4"/><ellipse cx="30" cy="38" rx="9" ry="3"/></g>
  <g fill="none" stroke="#e8c48a" stroke-width="2.4" stroke-linecap="round"><path d="M30 26 Q38 36 34 48"/><path d="M48 22 Q56 34 52 48"/><path d="M66 26 Q74 36 70 48"/></g>
  <g fill="#3a2410">${[[24,46],[44,52],[60,44],[78,46],[36,40],[70,52]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="1.6" ry=".7" transform="rotate(30 ${x} ${y})"/>`).join('')}</g>`; };
P.vanocka=()=>{ const g=G(); return `${kurkaG(g,'#f2c06a','#c27a2c')}
  <path d="M6 50 C6 40 20 36 50 36 C80 36 94 40 94 50 C94 58 80 60 50 60 C20 60 6 58 6 50Z" fill="#c27a2c" stroke="${O}" stroke-width="2.2"/>
  ${[12,26,40,54,68,82].map((x,i)=>`<ellipse cx="${x+3}" cy="${i%2?44:48}" rx="10" ry="7.5" fill="url(#${g})" stroke="${O}" stroke-width="2" transform="rotate(${i%2?-28:28} ${x+3} ${i%2?44:48})"/>`).join('')}
  ${[18,32,46,60,74].map((x,i)=>`<ellipse cx="${x+3}" cy="31" rx="8" ry="6" fill="url(#${g})" stroke="${O}" stroke-width="2" transform="rotate(${i%2?28:-28} ${x+3} 31)"/>`).join('')}
  <g fill="#fff6e2" stroke="#c9a46a" stroke-width=".8">${[[24,28],[52,30],[70,27],[38,44],[66,46]].map(([x,y])=>`<path d="M${x} ${y} l5 -2 l-1 3z"/>`).join('')}</g>
  <g fill="#3b1d12">${[[30,50],[58,40],[80,49],[44,34]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.6"/>`).join('')}</g>`; };
P.kolac=()=>{ const g=G(); return `${kurkaG(g,'#f3c983','#c48a46')}
  <ellipse cx="50" cy="44" rx="40" ry="20" fill="#b9793a" stroke="${O}" stroke-width="2.2"/>
  <ellipse cx="50" cy="40" rx="40" ry="20" fill="url(#${g})" stroke="${O}" stroke-width="2.4"/>
  <ellipse cx="50" cy="39" rx="21" ry="10" fill="#4b2a4f" stroke="${O}" stroke-width="2"/>
  <ellipse cx="45" cy="36" rx="7" ry="3" fill="#6d4171"/>
  <g fill="#fff3d6">${[[22,36],[28,48],[76,38],[70,50],[34,28],[64,28],[50,54],[18,44],[82,44]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2"/>`).join('')}</g>`; };
P.preclik=()=>`<path d="M30 58 C10 52 10 24 30 18 C46 14 54 30 50 40 C46 50 34 52 30 44 M70 58 C90 52 90 24 70 18 C54 14 46 30 50 40 C54 50 66 52 70 44 M30 58 C40 62 60 62 70 58" fill="none" stroke="${O}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M30 58 C10 52 10 24 30 18 C46 14 54 30 50 40 C46 50 34 52 30 44 M70 58 C90 52 90 24 70 18 C54 14 46 30 50 40 C54 50 66 52 70 44 M30 58 C40 62 60 62 70 58" fill="none" stroke="#8b4a1c" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M22 26 C28 20 36 18 42 22 M78 26 C72 20 64 18 58 22" fill="none" stroke="#c07a3c" stroke-width="2.5" stroke-linecap="round"/>
  <g fill="#fff">${[[20,36],[28,20],[44,24],[56,24],[72,20],[80,36],[40,58],[60,58],[50,38],[24,48],[76,48]].map(([x,y])=>`<rect x="${x}" y="${y}" width="2.6" height="2.2" rx=".4"/>`).join('')}</g>`;
P.loupak=()=>{ const g=G(); return `${kurkaG(g,'#f6cd7e','#cf8b38')}
  ${[[16,48,9,-40],[28,38,11,-22],[50,32,14,0],[72,38,11,22],[84,48,9,40]].map(([x,y,r,a])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*1.25}" fill="url(#${g})" stroke="${O}" stroke-width="2.2" transform="rotate(${a} ${x} ${y})"/>`).join('')}
  <path d="M40 24 Q50 20 60 24" fill="none" stroke="#fff1cf" stroke-width="3" stroke-linecap="round"/>`; };
P.dalamanek=()=>{ const g=G(); return `${kurkaG(g,'#9c6230','#663512')}
  <ellipse cx="50" cy="40" rx="34" ry="23" fill="url(#${g})" stroke="${O}" stroke-width="2.4"/>
  <g fill="#fff" opacity=".6"><ellipse cx="44" cy="30" rx="16" ry="6"/><ellipse cx="62" cy="40" rx="10" ry="4"/></g>
  <g fill="none" stroke="#d8ad74" stroke-width="2" stroke-linecap="round"><path d="M32 30 L68 52"/><path d="M68 28 L32 52"/></g>
  <g fill="#2a170a">${[[30,42],[46,48],[58,32],[70,44],[40,36]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="1.7" ry=".7" transform="rotate(-30 ${x} ${y})"/>`).join('')}</g>`; };
K.P=P;
K.PEC_JM={rohlik:'rohlík',houska:'houska',veka:'veka',bageta:'bageta',chleb:'chléb',vanocka:'vánočka',kolac:'koláč',preclik:'preclík',loupak:'loupák',dalamanek:'dalamánek'};
K.pecivo=(k)=>`<svg viewBox="0 0 100 70" aria-hidden="true">${P[k]()}</svg>`;

/* ---------- suroviny a náčiní (viewBox 0 0 100 80) ---------- */
const I={};
const pytel=(barva,stitek,pruh)=>`<path d="M22 76 C14 60 16 34 24 22 L30 14 C36 18 44 18 50 16 C56 18 64 18 70 14 L76 22 C84 34 86 60 78 76 Z" fill="${barva}" stroke="${O}" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M30 14 C38 8 62 8 70 14 C62 20 38 20 30 14Z" fill="${barva}" stroke="${O}" stroke-width="2"/>
  <path d="M28 20 Q50 26 72 20" fill="none" stroke="#a88a5c" stroke-width="2.4"/>
  <rect x="30" y="40" width="40" height="22" rx="4" fill="#fffaf0" stroke="${O}" stroke-width="1.6"/>
  <rect x="30" y="40" width="40" height="6" rx="2" fill="${pruh}"/>
  <text x="50" y="58" text-anchor="middle" font-family="Nunito,Arial,sans-serif" font-weight="900" font-size="9" fill="${O}">${stitek}</text>`;
I.psenicna=()=>pytel('#f4ecda','MOUKA','#e3a92b');
I.zitna=()=>pytel('#ddd0b8','MOUKA','#8a6a4a');
I.voda=()=>`<path d="M30 22 L70 22 L74 30 C80 40 80 64 70 74 L30 74 C20 64 20 40 26 30 Z" fill="#dbeefa" stroke="${O}" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M27 40 C40 36 60 44 73 40 C76 52 75 64 70 72 L30 72 C24 64 23 52 27 40Z" fill="#6bb3e6"/>
  <path d="M70 26 C86 24 90 46 76 52" fill="none" stroke="${O}" stroke-width="5" stroke-linecap="round"/>
  <path d="M30 22 L22 14 L44 18" fill="#dbeefa" stroke="${O}" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M34 48 Q36 60 40 64" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>`;
I.sul=()=>`<path d="M14 50 Q50 40 86 50 L80 70 Q50 78 20 70Z" fill="#c9a26a" stroke="${O}" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M20 50 C30 30 70 30 80 50 Q50 44 20 50Z" fill="#fff" stroke="${O}" stroke-width="2"/>
  <g fill="#e6eef5" stroke="#9fb3c4" stroke-width=".8">${[[34,40],[44,36],[54,38],[62,42],[48,44],[40,46]].map(([x,y])=>`<rect x="${x}" y="${y}" width="4" height="4" transform="rotate(20 ${x} ${y})"/>`).join('')}</g>
  <path d="M24 58 Q50 64 76 58" fill="none" stroke="#a37a44" stroke-width="2"/>`;
I.kmin=()=>`<rect x="26" y="22" width="48" height="54" rx="8" fill="#eef6fb" stroke="${O}" stroke-width="2.4"/>
  <rect x="24" y="12" width="52" height="12" rx="4" fill="#b23a2e" stroke="${O}" stroke-width="2.2"/>
  <path d="M29 42 L71 42 L71 70 Q71 73 68 73 L32 73 Q29 73 29 70Z" fill="#8a6136"/>
  <g fill="#5a3a1a">${[[34,48],[42,52],[52,47],[60,53],[66,48],[38,60],[48,63],[58,60],[64,66],[40,68],[52,70]].map(([x,y],i)=>`<ellipse cx="${x}" cy="${y}" rx="3.4" ry="1.2" transform="rotate(${i*37} ${x} ${y})"/>`).join('')}</g>
  <rect x="34" y="28" width="32" height="10" rx="2" fill="#fff" stroke="${O}" stroke-width="1.2"/><text x="50" y="36" text-anchor="middle" font-family="Nunito,Arial,sans-serif" font-weight="900" font-size="7.5" fill="${O}">KMÍN</text>`;
I.kvasek=(bub=1)=>`<path d="M26 20 L74 20 L74 70 Q74 76 68 76 L32 76 Q26 76 26 70Z" fill="#eef6fb" stroke="${O}" stroke-width="2.4"/>
  <path d="M28 ${48-bub*8} Q50 ${42-bub*8} 72 ${48-bub*8} L72 70 Q72 74 68 74 L32 74 Q28 74 28 70Z" fill="#e8d6b0"/>
  <g fill="#fff" stroke="#c9b28a" stroke-width="1">${[[36,60,3],[48,66,2.4],[60,58,3.4],[66,68,2],[42,52,2],[56,50,2.6],[34,68,2]].slice(0,3+bub*2).map(([x,y,r])=>`<circle cx="${x}" cy="${y-(bub-1)*4}" r="${r}"/>`).join('')}</g>
  <path d="M22 20 C30 10 70 10 78 20 L74 26 C64 22 36 22 26 26Z" fill="#e05a4a" stroke="${O}" stroke-width="2"/>
  <g fill="#fff">${[30,42,54,66].map(x=>`<rect x="${x}" y="15" width="5" height="5"/>`).join('')}</g>
  <path d="M26 26 L74 26" stroke="${O}" stroke-width="2.2"/>`;
I.dize=()=>`<path d="M14 24 L86 24 L78 74 L22 74Z" fill="#b07a44" stroke="${O}" stroke-width="2.6" stroke-linejoin="round"/>
  <g stroke="#7d5128" stroke-width="2">${[28,40,52,64,74].map((x,i)=>`<path d="M${x} 25 L${x-(x-50)*0.14} 73"/>`).join('')}</g>
  <path d="M15 34 L85 34 M19 62 L81 62" stroke="#4a4f55" stroke-width="5"/>
  <path d="M14 24 C20 8 80 8 86 24 Q50 30 14 24Z" fill="#f6ecd8" stroke="${O}" stroke-width="2.2"/>
  <path d="M30 18 Q40 12 52 16" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
I.vareka=()=>`<path d="M16 72 L60 26" stroke="${O}" stroke-width="10" stroke-linecap="round"/><path d="M16 72 L60 26" stroke="#c99858" stroke-width="6" stroke-linecap="round"/>
  <path d="M56 30 C58 14 80 4 90 12 C96 22 86 42 70 42 C62 42 56 38 56 30Z" fill="#c99858" stroke="${O}" stroke-width="2.6"/>
  <path d="M66 20 Q76 14 84 18" fill="none" stroke="#e8c48a" stroke-width="3" stroke-linecap="round"/>`;
I.osatka=()=>`<path d="M8 36 C8 64 26 76 50 76 C74 76 92 64 92 36 Z" fill="#d9a55a" stroke="${O}" stroke-width="2.6" stroke-linejoin="round"/>
  <g fill="none" stroke="#a8742e" stroke-width="2.2">${[44,52,60,68].map(y=>`<path d="M${10+(y-36)*.5} ${y} Q50 ${y+8} ${90-(y-36)*.5} ${y}"/>`).join('')}</g>
  <ellipse cx="50" cy="36" rx="42" ry="12" fill="#e9bf78" stroke="${O}" stroke-width="2.4"/>
  <ellipse cx="50" cy="34" rx="31" ry="9" fill="#f4ead6" stroke="#b9a27a" stroke-width="1.6"/>
  <path d="M30 32 Q50 24 70 32" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
I.pec=()=>`<path d="M8 76 L8 36 C8 12 92 12 92 36 L92 76Z" fill="#c4643f" stroke="${O}" stroke-width="2.6" stroke-linejoin="round"/>
  <g stroke="#9c4a2c" stroke-width="1.6">${[30,44,58].map(y=>`<path d="M10 ${y} L90 ${y}"/>`).join('')}<path d="M30 22 L30 30 M70 22 L70 30 M20 36 L20 44 M50 36 L50 44 M80 36 L80 44 M34 50 L34 58 M66 50 L66 58"/></g>
  <path d="M28 76 L28 54 C28 38 72 38 72 54 L72 76Z" fill="#2b1a12" stroke="${O}" stroke-width="2.4"/>
  <path d="M38 76 C34 66 42 60 44 54 C48 62 52 58 52 50 C58 58 64 66 60 76Z" fill="#f08a24"/><path d="M44 76 C42 70 48 66 50 62 C54 68 56 72 54 76Z" fill="#ffd34d"/>`;
I.lopata=()=>`<path d="M6 70 L62 30" stroke="${O}" stroke-width="8" stroke-linecap="round"/><path d="M6 70 L62 30" stroke="#c99858" stroke-width="4.5" stroke-linecap="round"/>
  <path d="M58 26 L82 8 C90 4 98 14 94 20 L74 46 C70 50 62 48 58 42 C54 38 54 30 58 26Z" fill="#d8ac6a" stroke="${O}" stroke-width="2.6"/>
  <path d="M68 24 L84 12" stroke="#f0d09a" stroke-width="3" stroke-linecap="round"/>`;
I.vaha=()=>`<path d="M26 74 L30 46 L70 46 L74 74Z" fill="#c0392b" stroke="${O}" stroke-width="2.4" stroke-linejoin="round"/>
  <circle cx="50" cy="60" r="11" fill="#fff" stroke="${O}" stroke-width="2"/><path d="M50 60 L56 54" stroke="${O}" stroke-width="2" stroke-linecap="round"/>
  <path d="M46 46 L46 38 L54 38 L54 46" fill="#7f8c8d" stroke="${O}" stroke-width="2"/>
  <path d="M14 30 Q50 44 86 30 L82 38 Q50 50 18 38Z" fill="#bdc3c7" stroke="${O}" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M24 32 Q50 40 76 32" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>`;
I.noz=()=>`<path d="M8 50 L66 30 L70 40 L12 58Z" fill="#dfe6ea" stroke="${O}" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M14 54 l4 -2 l1 3 l4 -2 l1 3 l4 -2 l1 3 l4 -2 l1 3 l4 -2 l1 3 l4 -2" fill="none" stroke="#9aa5ab" stroke-width="1.4"/>
  <path d="M66 30 L94 22 L96 32 L70 40Z" fill="#7a4a24" stroke="${O}" stroke-width="2.4" stroke-linejoin="round"/><circle cx="78" cy="31" r="1.8" fill="#e8d2a8"/><circle cx="88" cy="28" r="1.8" fill="#e8d2a8"/>`;
I.klas=()=>`<path d="M50 78 L50 30" stroke="#b5862a" stroke-width="3" stroke-linecap="round"/>
  <path d="M50 64 C38 58 30 62 24 70" fill="none" stroke="#9bb04a" stroke-width="3" stroke-linecap="round"/>
  ${[0,1,2,3,4,5].map(i=>`<ellipse cx="44" cy="${18+i*7}" rx="5" ry="7" fill="#eab94f" stroke="#a87418" stroke-width="1.4" transform="rotate(-24 44 ${18+i*7})"/><ellipse cx="56" cy="${21+i*7}" rx="5" ry="7" fill="#eab94f" stroke="#a87418" stroke-width="1.4" transform="rotate(24 56 ${21+i*7})"/>`).join('')}
  <ellipse cx="50" cy="12" rx="4.4" ry="7" fill="#eab94f" stroke="#a87418" stroke-width="1.4"/>
  ${[0,1,2,3,4].map(i=>`<path d="M42 ${16+i*7} L30 ${2+i*7}" stroke="#c89a3a" stroke-width="1.2"/><path d="M58 ${19+i*7} L70 ${5+i*7}" stroke="#c89a3a" stroke-width="1.2"/>`).join('')}`;
I.zrna=()=>`${[[30,60],[42,56],[54,58],[66,62],[36,68],[50,66],[62,70],[44,48],[56,48],[50,40],[24,70],[74,70],[40,72],[56,74],[68,52],[32,52]].map(([x,y],i)=>`<ellipse cx="${x}" cy="${y}" rx="6.5" ry="4.6" fill="#e0aa48" stroke="#9a6a1a" stroke-width="1.4" transform="rotate(${i*31} ${x} ${y})"/>`).join('')}`;
I.mouka=()=>`<path d="M12 46 Q50 36 88 46 L80 70 Q50 80 20 70Z" fill="#7fa7c9" stroke="${O}" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M18 46 C26 20 74 20 82 46 Q50 40 18 46Z" fill="#fbf8f1" stroke="${O}" stroke-width="2"/>
  <path d="M34 34 Q46 28 58 32" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
I.testo=()=>`<path d="M14 64 C10 44 30 24 50 26 C72 24 92 44 86 64 Q50 74 14 64Z" fill="#f6ecd8" stroke="${O}" stroke-width="2.4"/>
  <path d="M30 42 Q42 32 58 36" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M40 56 Q52 52 66 58" fill="none" stroke="#e2d2b2" stroke-width="2" stroke-linecap="round"/>`;
I.cepy=()=>`<path d="M10 74 L54 30" stroke="${O}" stroke-width="8" stroke-linecap="round"/><path d="M10 74 L54 30" stroke="#c99858" stroke-width="4.5" stroke-linecap="round"/>
  <path d="M54 30 Q60 22 64 24" fill="none" stroke="#6b4a2a" stroke-width="3"/>
  <path d="M62 24 L90 14" stroke="${O}" stroke-width="10" stroke-linecap="round"/><path d="M62 24 L90 14" stroke="#b07a44" stroke-width="6.5" stroke-linecap="round"/>`;
I.mlynek=()=>`<path d="M30 76 L70 76 L66 60 L34 60Z" fill="#6b4a2a" stroke="${O}" stroke-width="2.2"/>
  <path d="M36 60 L36 44 Q50 38 64 44 L64 60Z" fill="#9aa5ab" stroke="${O}" stroke-width="2.2"/>
  <path d="M34 44 L28 18 L72 18 L66 44Z" fill="#c7d0d5" stroke="${O}" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M30 22 Q50 14 70 22" fill="#e0aa48" stroke="#9a6a1a" stroke-width="1.4"/>
  <path d="M64 50 L84 50 L84 34" fill="none" stroke="${O}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><rect x="80" y="26" width="8" height="12" rx="3" fill="#c0392b" stroke="${O}" stroke-width="1.6"/>`;
K.I=I;
K.ik=(k,vb='0 0 100 80')=>`<svg viewBox="${vb}" aria-hidden="true">${I[k]()}</svg>`;
K.IK_JM={psenicna:'pšeničná mouka',zitna:'žitná mouka',voda:'voda',sul:'sůl',kmin:'kmín',kvasek:'kvásek',dize:'díže',vareka:'vařečka',osatka:'ošatka',pec:'pec',lopata:'lopata',vaha:'váha',noz:'nůž',klas:'klas',zrna:'zrna',mouka:'mouka',testo:'těsto',cepy:'cep',mlynek:'ruční mlýnek'};

/* ---------- postavy ---------- */
const ruka=(pts,rukav=KOSILE)=>{ const d='M'+pts.map(p=>p.join(' ')).join(' L'); const k=pts[pts.length-1];
  return `<path d="${d}" fill="none" stroke="${O}" stroke-width="21" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${rukav}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${k[0]}" cy="${k[1]}" r="9.5" fill="${KUZE}" stroke="${O}" stroke-width="2.4"/>`; };
const hlavaPekare=()=>`<rect x="-8" y="-222" width="16" height="14" fill="${KUZE}" stroke="${O}" stroke-width="2"/>
  <circle cx="0" cy="-243" r="27" fill="${KUZE}" stroke="${O}" stroke-width="2.6"/>
  <circle cx="-26" cy="-242" r="6" fill="${KUZE}" stroke="${O}" stroke-width="2"/><circle cx="26" cy="-242" r="6" fill="${KUZE}" stroke="${O}" stroke-width="2"/>
  <circle cx="-15" cy="-234" r="5" fill="#ec9a8a" opacity=".6"/><circle cx="15" cy="-234" r="5" fill="#ec9a8a" opacity=".6"/>
  <circle cx="-9" cy="-248" r="3" fill="${O}"/><circle cx="9" cy="-248" r="3" fill="${O}"/>
  <path d="M-15 -255 Q-9 -258 -4 -255 M4 -255 Q9 -258 15 -255" fill="none" stroke="#6b3a1f" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M0 -246 Q4 -238 0 -236" fill="none" stroke="#c98a6a" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M-24 -226 C-26 -232 -18 -236 -12 -232 C-8 -230 -3 -232 0 -230 C3 -232 8 -230 12 -232 C18 -236 26 -232 24 -226 C20 -230 14 -226 8 -226 C4 -226 2 -227 0 -228 C-2 -227 -4 -226 -8 -226 C-14 -226 -20 -230 -24 -226Z" fill="#7a4022" stroke="${O}" stroke-width="1.8"/>
  <path d="M-30 -258 C-34 -280 34 -280 30 -258 Q0 -252 -30 -258Z" fill="#fbf8f2" stroke="${O}" stroke-width="2.4"/>
  <path d="M-32 -262 C-40 -290 10 -298 26 -282 C38 -276 36 -262 30 -260" fill="#fbf8f2" stroke="${O}" stroke-width="2.4"/>
  <circle cx="2" cy="-286" r="3" fill="#e6e0d6" stroke="${O}" stroke-width="1.4"/>`;
const telo=()=>`<path d="M-24 -122 L-22 -12 L-4 -12 L0 -100 L4 -12 L22 -12 L24 -122Z" fill="${KALHOTY}" stroke="${O}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M-25 -14 L-2 -14 L-2 0 L-30 0 Q-32 -8 -25 -14Z M25 -14 L2 -14 L2 0 L34 0 Q34 -8 25 -14Z" fill="#2b1d14" stroke="${O}" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M-34 -205 C-36 -180 -32 -140 -28 -118 L28 -118 C32 -140 36 -180 34 -205 Q0 -214 -34 -205Z" fill="${KOSILE}" stroke="${O}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M-32 -200 C-33 -176 -30 -142 -27 -120 L27 -120 C30 -142 33 -176 32 -200 L12 -204 L0 -170 L-12 -204Z" fill="${VESTA}" stroke="${O}" stroke-width="2.4" stroke-linejoin="round"/>
  <g fill="#e8c48a" stroke="${O}" stroke-width="1">${[-160,-146,-132].map(y=>`<circle cx="0" cy="${y}" r="2.6"/>`).join('')}</g>
  <path d="M-12 -206 L0 -196 L12 -206" fill="none" stroke="${O}" stroke-width="2"/>`;
K.pekar=(poza='hnete')=>{
  let zad='', pred='';
  if(poza==='micha'){ zad=ruka([[-28,-196],[8,-160],[66,-168]]); pred=ruka([[28,-196],[52,-140],[88,-122]]); }
  else if(poza==='lopata'){ zad=ruka([[-26,-196],[10,-168],[54,-152]]); pred=ruka([[28,-196],[64,-168],[104,-152]]); }
  else { zad=''; pred=`<g class="ruceH">${ruka([[-30,-196],[-54,-152],[-24,-116]])}${ruka([[30,-196],[54,-152],[24,-116]])}</g>`; }
  return `<ellipse cx="0" cy="0" rx="52" ry="8" fill="rgba(0,0,0,.18)"/>${zad}${telo()}${hlavaPekare()}${pred}`;
};
/* hospodář sedící na žacím stroji (počátek = sedadlo) */
K.hospodar=()=>`${ruka([[10,-58],[34,-38],[58,-40]],'#f4f0e4')}
  <path d="M-10 -6 L30 -6 L36 34 L22 36 L18 8 L-6 8Z" fill="#5a4630" stroke="${O}" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M20 34 L40 34 L40 42 L18 42Z" fill="#2b1d14" stroke="${O}" stroke-width="2"/>
  <path d="M-16 -2 C-18 -30 -10 -64 6 -70 C20 -66 26 -40 22 -2Z" fill="#f4f0e4" stroke="${O}" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M-14 -4 C-16 -30 -8 -60 0 -66 L10 -40 L16 -66 C22 -50 24 -30 20 -4Z" fill="#3e4a5a" stroke="${O}" stroke-width="2.2" stroke-linejoin="round"/>
  <circle cx="6" cy="-86" r="16" fill="${KUZE}" stroke="${O}" stroke-width="2.4"/>
  <circle cx="13" cy="-88" r="2.2" fill="${O}"/><path d="M14 -79 Q18 -78 20 -81" fill="none" stroke="${O}" stroke-width="1.8" stroke-linecap="round"/>
  <path d="M-20 -96 Q6 -104 32 -96 L28 -92 Q6 -98 -16 -92Z" fill="#6b4a2a" stroke="${O}" stroke-width="2.2"/>
  <path d="M-8 -96 C-8 -116 22 -116 20 -96Z" fill="#7d5a35" stroke="${O}" stroke-width="2.2"/>
  ${ruka([[0,-58],[26,-34],[58,-40]],'#f4f0e4')}`;

/* ---------- pozadí ---------- */
const nebe=(id,a='#bfe3f7',b='#eaf6fc')=>`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="800" height="450" fill="url(#${id})"/>`;
const slunce=(x,y,mini)=>`<g transform="translate(${x} ${y})"><g class="${mini?'':'otocit'}">${Array.from({length:12},(_,i)=>`<path d="M0 -58 L6 -44 L-6 -44Z" fill="#ffd34d" transform="rotate(${i*30})"/>`).join('')}</g><circle r="36" fill="#ffd34d" stroke="#f0a92a" stroke-width="3"/></g>`;
const mraky=(mini)=>`<g class="${mini?'':'mrak'}" fill="#fff" opacity=".9"><path d="M90 70 a22 22 0 0 1 40 -10 a26 26 0 0 1 46 6 a18 18 0 0 1 4 34 h-84 a16 16 0 0 1 -6 -30Z"/><path d="M420 50 a18 18 0 0 1 32 -8 a22 22 0 0 1 38 6 a14 14 0 0 1 2 26 h-66 a14 14 0 0 1 -6 -24Z"/></g>`;
const mlynKolo=(cx,cy,r,mini)=>`<g transform="translate(${cx} ${cy})"><g class="${mini?'':'otocit'}">
  <circle r="${r}" fill="none" stroke="${O}" stroke-width="16"/><circle r="${r}" fill="none" stroke="#8a5a2e" stroke-width="11"/>
  <circle r="${r*.62}" fill="none" stroke="${O}" stroke-width="10"/><circle r="${r*.62}" fill="none" stroke="#9c6a38" stroke-width="6"/>
  ${Array.from({length:8},(_,i)=>`<path d="M0 0 L0 ${-r}" stroke="${O}" stroke-width="10" transform="rotate(${i*45})"/><path d="M0 0 L0 ${-r}" stroke="#a87442" stroke-width="6" transform="rotate(${i*45})"/>`).join('')}
  ${Array.from({length:16},(_,i)=>`<rect x="-9" y="${-r-14}" width="18" height="26" fill="#9c6a38" stroke="${O}" stroke-width="2.4" transform="rotate(${i*22.5})"/>`).join('')}
  <circle r="${r*.16}" fill="#5a4a3a" stroke="${O}" stroke-width="3"/></g></g>`;

/* ---------- 1: žně na poli ---------- */
const scena={};
scena[1]=(mini)=>`<svg viewBox="0 0 800 450" aria-hidden="true">${nebe('n1'+(mini?'m':''))}
  ${slunce(690,80,mini)}${mraky(mini)}
  <path d="M0 230 C120 180 260 200 400 190 C540 180 680 200 800 180 L800 450 L0 450Z" fill="#9cc27a"/>
  <path d="M0 250 C160 225 320 238 480 232 C620 226 720 240 800 236 L800 450 L0 450Z" fill="#e7c15d"/>
  <path d="M0 300 C200 290 400 300 800 292 L800 450 L0 450Z" fill="#d8ad48"/>
  <g stroke="#c9963a" stroke-width="2" opacity=".7">${Array.from({length:26},(_,i)=>`<path d="M${i*32} ${312+i%3*6} l8 -14"/>`).join('')}</g>
  <path d="M0 330 L330 330 L360 450 L0 450Z" fill="#e8cc7e"/>
  <g stroke="#c9a456" stroke-width="2">${Array.from({length:30},(_,i)=>`<path d="M${(i*13)%330} ${340+(i*7)%100} l3 -8"/>`).join('')}</g>
  ${[[60,320],[150,340],[245,318]].map(([x,y])=>`<g transform="translate(${x} ${y})"><path d="M-22 0 L-8 -64 L8 -64 L22 0Z" fill="#e3b54e" stroke="${O}" stroke-width="2.4" stroke-linejoin="round"/><path d="M-16 -36 L16 -36" stroke="#a87418" stroke-width="5"/><path d="M-12 -64 C-24 -84 -4 -92 0 -80 C4 -92 24 -84 12 -64Z" fill="#eec564" stroke="${O}" stroke-width="2.2"/></g>`).join('')}
  <g>${Array.from({length:34},(_,i)=>{ const x=600+i%17*12, y=262+Math.floor(i/17)*40; return `<path d="M${x} ${y+60} L${x+2} ${y}" stroke="#b98a2a" stroke-width="2.4"/><ellipse cx="${x+2}" cy="${y-6}" rx="4.5" ry="11" fill="#eab94f" stroke="#a87418" stroke-width="1.4"/>`; }).join('')}</g>
  <g transform="translate(150 300)">
    <path d="M-20 0 L250 0 L262 18 L-10 18Z" fill="#8a6a42" stroke="${O}" stroke-width="2.6" stroke-linejoin="round"/>
    <g stroke="${O}" stroke-width="2">${Array.from({length:18},(_,i)=>`<path d="M${i*14} 18 l6 10 l6 -10" fill="#c7cdd2"/>`).join('')}</g>
    <path d="M40 0 L70 -70 M100 0 L80 -70 M70 -70 L150 -70 L160 0" fill="none" stroke="${O}" stroke-width="9" stroke-linecap="round"/><path d="M40 0 L70 -70 M100 0 L80 -70 M70 -70 L150 -70 L160 0" fill="none" stroke="#a87442" stroke-width="5" stroke-linecap="round"/>
    <g transform="translate(110 -78)"><g class="${mini?'':'otocitL'}">${[0,72,144,216,288].map(a=>`<g transform="rotate(${a})"><path d="M0 0 L0 -62" stroke="${O}" stroke-width="7"/><path d="M0 0 L0 -62" stroke="#c99858" stroke-width="4"/><path d="M-22 -62 L22 -62" stroke="${O}" stroke-width="8" stroke-linecap="round"/><path d="M-22 -62 L22 -62" stroke="#d8ac6a" stroke-width="4.5" stroke-linecap="round"/></g>`).join('')}<circle r="8" fill="#5a4a3a" stroke="${O}" stroke-width="2.4"/></g></g>
    <g transform="translate(30 6)"><g class="${mini?'':'otocit'}"><circle r="40" fill="none" stroke="${O}" stroke-width="9"/><circle r="40" fill="none" stroke="#7a5230" stroke-width="5"/>${Array.from({length:10},(_,i)=>`<path d="M0 0 L0 -40" stroke="#7a5230" stroke-width="3.5" transform="rotate(${i*36})"/>`).join('')}<circle r="7" fill="#3a2a1a"/></g></g>
    <path d="M10 -40 L-4 -40 L-4 -30 L14 -30Z" fill="#5a4a3a" stroke="${O}" stroke-width="2"/>
    <g transform="translate(4 -42)">${K.hospodar()}</g>
    <path d="M150 -18 L330 -40" stroke="${O}" stroke-width="7" stroke-linecap="round"/><path d="M150 -18 L330 -40" stroke="#a87442" stroke-width="4" stroke-linecap="round"/>
    <path d="M60 -30 C100 -60 150 -70 300 -80" fill="none" stroke="#5a3a20" stroke-width="3"/>
  </g>
  <g class="koneSlot" data-x="410" data-y="150" data-w="250"></g>
</svg>`;

/* ---------- 2: vodní mlýn ---------- */
scena[2]=(mini)=>`<svg viewBox="0 0 800 450" aria-hidden="true">${nebe('n2'+(mini?'m':''))}${mraky(mini)}
  <path d="M0 250 C140 230 300 250 460 240 C620 230 720 250 800 240 L800 450 L0 450Z" fill="#8cbf68"/>
  <g transform="translate(400 70)">
    <path d="M0 150 L380 150 L380 330 L0 330Z" fill="#cdbfa8" stroke="${O}" stroke-width="3"/>
    <g fill="none" stroke="#a8977a" stroke-width="2">${Array.from({length:6},(_,r)=>Array.from({length:8},(_,c)=>`<rect x="${c*48+(r%2)*24-10}" y="${152+r*30}" width="46" height="28" rx="3"/>`).join('')).join('')}</g>
    <path d="M-10 154 L390 154 L390 40 L-10 40Z" fill="#fbf4e4" stroke="${O}" stroke-width="3"/>
    <g stroke="#6b3f1f" stroke-width="9">${[30,110,190,270,350].map(x=>`<path d="M${x} 44 L${x} 150"/>`).join('')}<path d="M-6 96 L386 96"/>${[30,190].map(x=>`<path d="M${x} 50 L${x+80} 146 M${x+80} 50 L${x} 146"/>`).join('')}</g>
    <path d="M-30 44 L190 -40 L410 44Z" fill="#b5462e" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>
    <g stroke="#8c331f" stroke-width="2">${[0,1,2,3,4].map(i=>`<path d="M${-20+i*22} ${40-i*16} L${400-i*22} ${40-i*16}"/>`).join('')}</g>
    <rect x="232" y="104" width="56" height="44" fill="#9fd0ee" stroke="${O}" stroke-width="3"/><path d="M260 104 L260 148 M232 126 L288 126" stroke="${O}" stroke-width="3"/>
    <rect x="80" y="210" width="70" height="120" rx="6" fill="#6b3f1f" stroke="${O}" stroke-width="3"/><circle cx="136" cy="272" r="4" fill="#e8c48a"/>
  </g>
  <path d="M0 64 L300 96 L300 112 L0 82Z" fill="#8a5a2e" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M0 70 L300 102" stroke="#4fa3dc" stroke-width="9"/>
  ${mlynKolo(300,250,140,mini)}
  <path d="M292 104 C300 130 296 150 296 180" fill="none" stroke="#6fb8e8" stroke-width="18" class="${mini?'':'tece'}" opacity=".9"/>
  <path d="M0 410 C120 390 220 420 360 400 C420 392 460 404 480 420 L480 450 L0 450Z" fill="#4fa3dc"/>
  <path d="M30 420 Q60 412 90 420 M200 414 Q230 406 260 414" fill="none" stroke="#bfe3f7" stroke-width="4" stroke-linecap="round"/>
  <g transform="translate(470 330)">
    <path d="M0 0 L250 0 L240 60 L10 60Z" fill="#9c6a38" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M6 20 L244 20 M4 40 L246 40" stroke="#7a4f26" stroke-width="3"/>
    ${[[30,92],[240,92]].map(([x])=>`<g transform="translate(${x} 64)"><circle r="30" fill="none" stroke="${O}" stroke-width="8"/><circle r="30" fill="none" stroke="#7a5230" stroke-width="4.5"/>${Array.from({length:8},(_,i)=>`<path d="M0 0 L0 -30" stroke="#7a5230" stroke-width="3" transform="rotate(${i*45})"/>`).join('')}<circle r="5" fill="#3a2a1a"/></g>`).join('')}
    <path d="M-10 30 L-110 70" stroke="${O}" stroke-width="7" stroke-linecap="round"/><path d="M-10 30 L-110 70" stroke="#a87442" stroke-width="4" stroke-linecap="round"/>
    ${[[22,-6],[64,-10],[106,-6],[148,-10],[190,-6]].map(([x,y],i)=>`<g transform="translate(${x} ${y})"><path d="M-2 4 C-8 -24 -6 -52 4 -66 L12 -74 C18 -70 26 -70 32 -74 L40 -66 C50 -52 52 -24 46 4Z" fill="#f4ecda" stroke="${O}" stroke-width="2.4" stroke-linejoin="round"/><path d="M8 -70 Q22 -62 36 -70" fill="none" stroke="${O}" stroke-width="2"/><path d="M14 -76 L22 -86 L30 -76" fill="#f4ecda" stroke="${O}" stroke-width="2"/>${i%2?'':`<text x="22" y="-28" text-anchor="middle" font-family="Nunito,Arial,sans-serif" font-weight="900" font-size="11" fill="#8a6a42">MOUKA</text>`}</g>`).join('')}
  </g>
  ${mini?'':`<g fill="#3a7a2a">${[[60,350],[140,372],[240,360],[380,380]].map(([x,y])=>`<path d="M${x} ${y} l-6 -14 M${x} ${y} l0 -16 M${x} ${y} l6 -14" stroke="#3a7a2a" stroke-width="2.4"/>`).join('')}</g>`}
</svg>`;

/* ---------- 3: zadělávání v díži ---------- */
const pekarna=(id)=>`<rect width="800" height="450" fill="#f3e2c0"/><rect y="330" width="800" height="120" fill="#b98a58"/>
  <g stroke="#9c7044" stroke-width="2">${Array.from({length:9},(_,i)=>`<path d="M${i*100} 330 L${i*100-60} 450"/>`).join('')}</g>
  <path d="M0 330 L800 330" stroke="${O}" stroke-width="3"/>
  <rect x="0" y="0" width="800" height="24" fill="#d9bf92"/>`;
const regal=(x,y,w,rady,obsah)=>`<g transform="translate(${x} ${y})">${Array.from({length:rady},(_,r)=>`<g transform="translate(0 ${r*76})">${obsah(r)}<rect x="-6" y="52" width="${w+12}" height="12" fill="#8a5a2e" stroke="${O}" stroke-width="2.4"/></g>`).join('')}<rect x="-14" y="-20" width="12" height="${rady*76+24}" fill="#7a4a24" stroke="${O}" stroke-width="2.4"/><rect x="${w+2}" y="-20" width="12" height="${rady*76+24}" fill="#7a4a24" stroke="${O}" stroke-width="2.4"/></g>`;
const osatkaS=(x,y,s=1,bochnik=true)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 0 C-40 22 -22 30 0 30 C22 30 40 22 40 0Z" fill="#d9a55a" stroke="${O}" stroke-width="2.4"/><g fill="none" stroke="#a8742e" stroke-width="2">${[8,16,24].map(y2=>`<path d="M${-38+y2*.4} ${y2} Q0 ${y2+6} ${38-y2*.4} ${y2}"/>`).join('')}</g>${bochnik?`<path d="M-30 2 C-30 -20 30 -20 30 2Z" fill="#f2e6cc" stroke="${O}" stroke-width="2.2"/>`:''}<ellipse cx="0" cy="0" rx="40" ry="8" fill="none" stroke="${O}" stroke-width="2.4"/></g>`;
scena[3]=(mini)=>`<svg viewBox="0 0 800 450" aria-hidden="true">${pekarna('p3')}
  ${regal(40,60,250,3,r=>[50,140,230].map(x=>osatkaS(x,30,.95)).join(''))}
  <g transform="translate(640 330)">
    <path d="M-150 -86 L150 -86 L150 -70 L-150 -70Z" fill="#a8743e" stroke="${O}" stroke-width="2.6"/>
    <path d="M-136 -70 L-130 0 M136 -70 L130 0" stroke="${O}" stroke-width="10"/><path d="M-136 -70 L-130 0 M136 -70 L130 0" stroke="#8a5a2e" stroke-width="6"/>
    <svg x="-150" y="-176" width="100" height="80" viewBox="0 0 100 80">${I.psenicna()}</svg>
    <svg x="-70" y="-160" width="80" height="64" viewBox="0 0 100 80">${I.voda()}</svg>
    <svg x="4" y="-140" width="70" height="56" viewBox="0 0 100 80">${I.sul()}</svg>
    <svg x="66" y="-150" width="66" height="64" viewBox="0 0 100 80">${I.kvasek(2)}</svg>
  </g>
  <g transform="translate(380 410)">
    <path d="M-120 -170 L120 -170 L104 0 L-104 0Z" fill="#b07a44" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>
    <g stroke="#7d5128" stroke-width="2.6">${[-80,-40,0,40,80].map(x=>`<path d="M${x} -168 L${x*.87} -2"/>`).join('')}</g>
    <path d="M-118 -140 L118 -140 M-108 -40 L108 -40" stroke="#4a4f55" stroke-width="9"/>
    <path d="M-120 -170 C-100 -214 100 -214 120 -170 Q0 -158 -120 -170Z" fill="#f6ecd8" stroke="${O}" stroke-width="3"/>
    <path d="M-60 -190 Q-20 -204 30 -196" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
  </g>
  <g class="${mini?'':'michat'}"><g transform="translate(250 412)">${K.pekar('micha')}<path d="M52 -222 L150 -14" stroke="${O}" stroke-width="13" stroke-linecap="round"/><path d="M52 -222 L150 -14" stroke="#c99858" stroke-width="8" stroke-linecap="round"/>${ruka([[28,-196],[52,-140],[88,-122]])}</g></g>
  <path d="M260 238 C300 226 440 226 500 238" fill="none" stroke="#f6ecd8" stroke-width="0"/>
</svg>`;

/* ---------- 4: bochníky do ošatek ---------- */
scena[4]=(mini)=>`<svg viewBox="0 0 800 450" aria-hidden="true">${pekarna('p4')}
  ${regal(40,50,720,2,r=>[60,160,260,540,640].map(x=>osatkaS(x,30,.9)).join(''))}
  <g transform="translate(400 470)">${K.pekar('hnete')}</g>
  <path d="M60 330 L740 330 L740 352 L60 352Z" fill="#c08a52" stroke="${O}" stroke-width="3"/>
  <path d="M90 352 L96 450 M710 352 L704 450" stroke="${O}" stroke-width="14"/><path d="M90 352 L96 450 M710 352 L704 450" stroke="#8a5a2e" stroke-width="9"/>
  <path d="M60 330 L740 330 L700 300 L100 300Z" fill="#d9a86a" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>
  <g fill="#fff" opacity=".5">${[[300,314],[420,318],[520,310],[200,316]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="22" ry="4"/>`).join('')}</g>
  <g transform="translate(400 322)"><path class="${mini?'':'hnest'}" d="M-70 0 C-74 -40 -30 -58 0 -56 C34 -58 76 -40 70 0Z" fill="#f6ecd8" stroke="${O}" stroke-width="3"/></g>
  <g transform="translate(400 470)"><g class="${mini?'':'ruceH'}"><circle cx="-24" cy="-152" r="11" fill="${KUZE}" stroke="${O}" stroke-width="2.4"/><circle cx="24" cy="-152" r="11" fill="${KUZE}" stroke="${O}" stroke-width="2.4"/></g></g>
  ${osatkaS(170,312,1)}${osatkaS(630,312,1)}
  <g transform="translate(240 300)"><path d="M-30 0 C-30 -26 30 -26 30 0Z" fill="#f2e6cc" stroke="${O}" stroke-width="2.4"/></g>
  <g transform="translate(560 300)"><path d="M-30 0 C-30 -26 30 -26 30 0Z" fill="#f2e6cc" stroke="${O}" stroke-width="2.4"/></g>
</svg>`;

/* ---------- 5: pec ---------- */
scena[5]=(mini)=>`<svg viewBox="0 0 800 450" aria-hidden="true">${pekarna('p5')}
  <rect x="470" y="0" width="330" height="330" fill="#f5c96a"/>
  <g transform="translate(40 30)">
    <path d="M0 300 L0 0 L340 0 L340 300Z" fill="#7d9bb4" stroke="${O}" stroke-width="3"/>
    <g stroke="#62819a" stroke-width="3">${Array.from({length:9},(_,r)=>`<path d="M0 ${r*34} L340 ${r*34}"/>`).join('')}${Array.from({length:9},(_,r)=>Array.from({length:5},(_,c)=>`<path d="M${c*76+(r%2)*38} ${r*34} L${c*76+(r%2)*38} ${r*34+34}"/>`).join('')).join('')}</g>
    <path d="M60 230 L60 140 C60 70 280 70 280 140 L280 230Z" fill="#2b1a12" stroke="${O}" stroke-width="4"/>
    <path d="M50 236 L290 236 L290 252 L50 252Z" fill="#5a6f82" stroke="${O}" stroke-width="3"/>
    <g transform="translate(170 228)"><path class="${mini?'':'plamen'}" d="M-80 0 C-90 -40 -60 -60 -50 -90 C-36 -60 -20 -70 -16 -110 C4 -80 20 -60 26 -100 C40 -60 70 -50 80 0Z" fill="#f08a24"/><path class="${mini?'':'plamen b'}" d="M-50 0 C-54 -30 -30 -40 -24 -64 C-10 -44 6 -50 10 -76 C24 -48 44 -36 50 0Z" fill="#ffd34d"/></g>
    ${[[110,210],[170,206],[230,210]].map(([x,y])=>`<path d="M${x-28} ${y} C${x-28} ${y-26} ${x+28} ${y-26} ${x+28} ${y}Z" fill="#7a4520" stroke="${O}" stroke-width="2.4"/>`).join('')}
    <g transform="translate(90 268)">${Array.from({length:4},(_,r)=>Array.from({length:5-r%2},(_,c)=>`<circle cx="${c*34+(r%2)*17}" cy="${r*-1}" r="14" fill="#c08a52" stroke="${O}" stroke-width="2"/><circle cx="${c*34+(r%2)*17}" cy="${r*-1}" r="6" fill="none" stroke="#8a5a2e" stroke-width="2"/>`).join('')).join('')}</g>
  </g>
  <path d="M380 330 L800 330 L800 352 L380 352Z" fill="#c08a52" stroke="${O}" stroke-width="3"/>
  <g>${Array.from({length:8},(_,i)=>{ const x=420+(i%4)*92+(i>3?46:0), y=i>3?396:346; return `<g transform="translate(${x} ${y})"><path d="M-40 0 C-40 -30 40 -30 40 0 C40 8 -40 8 -40 0Z" fill="#7a4520" stroke="${O}" stroke-width="2.4"/><path d="M-20 -16 Q0 -24 20 -16" fill="none" stroke="#c58a50" stroke-width="3" stroke-linecap="round"/></g>`; }).join('')}</g>
  <g transform="translate(680 330) scale(-1 1)"><g class="${mini?'':'sazet'}">${K.pekar('lopata')}<path d="M40 -152 L290 -156" stroke="${O}" stroke-width="11" stroke-linecap="round"/><path d="M40 -152 L290 -156" stroke="#c99858" stroke-width="6" stroke-linecap="round"/><path d="M286 -168 L350 -166 C362 -166 362 -144 350 -144 L286 -144Z" fill="#d8ac6a" stroke="${O}" stroke-width="2.6"/><path d="M296 -166 C296 -190 346 -190 346 -166Z" fill="#f2e6cc" stroke="${O}" stroke-width="2.4"/>${ruka([[28,-196],[64,-168],[104,-152]])}</g></g>
</svg>`;
K.scena=scena;
K.SCENY_JM={1:'Žně na poli',2:'Ve mlýně',3:'Pekař zadělává',4:'Bochníky do ošatek',5:'Pečení v peci'};

/* koně do scény na poli (vlastní kreslený kůň z koňské encyklopedie) */
K.osadKone=(svg,animuj=true)=>{ if(!window.Kun) return []; const slot=svg.querySelector('.koneSlot'); if(!slot) return [];
  const x=+slot.dataset.x, y=+slot.dataset.y, w=+slot.dataset.w, h=w*310/420, out=[];
  [['tmavyHnedak',55,-12,.92],['hnedak',0,0,1]].forEach(([barva,dx,dy,s],i)=>{ const k=Kun.vytvor({barva,typ:'tahoun',seed:11+i,stin:i===1,odznak:i?'hvezda':'lysina',uzdecka:true});
    const el=k.el; el.setAttribute('x',x+dx); el.setAttribute('y',y+dy+(1-s)*h); el.setAttribute('width',w*s); el.setAttribute('height',h*s); el.removeAttribute('style'); slot.appendChild(el);
    k.chod('krok'); if(animuj) Kun.animuj(k); else k.krok(0); out.push(k); });
  slot.insertAdjacentHTML('beforeend',`<path d="M${x+40} ${y+120} L${x-20} ${y+136}" stroke="#3b2716" stroke-width="4"/><path d="M${x+30} ${y+150} L${x-60} ${y+176}" stroke="#3b2716" stroke-width="3"/>`);
  return out; };

/* ---------- pekárna s věcmi k hledání (viewBox 0 0 800 500) ---------- */
const POL={ // klíč: [x, y, šířka, výška, kresba]
  pec:[20,90,230,200,'pec'], lopata:[220,200,130,104,'lopata'], dize:[330,300,170,136,'dize'], vareka:[430,250,110,88,'vareka'],
  osatka:[600,94,120,96,'osatka'], vaha:[560,262,96,77,'vaha'], psenicna:[250,360,110,88,'psenicna'], zitna:[150,372,100,80,'zitna'],
  kvasek:[680,250,78,62,'kvasek'], sul:[660,312,80,64,'sul'], kmin:[740,300,56,64,'kmin'], noz:[520,320,96,77,'noz'], voda:[40,380,90,72,'voda'] };
K.POL=POL;
K.pekarna=()=>`<svg viewBox="0 0 800 500" aria-hidden="true">
  <rect width="800" height="500" fill="#f3e2c0"/><rect y="350" width="800" height="150" fill="#b98a58"/>
  <g stroke="#9c7044" stroke-width="2">${Array.from({length:10},(_,i)=>`<path d="M${i*100} 350 L${i*100-70} 500"/>`).join('')}</g><path d="M0 350 L800 350" stroke="${O}" stroke-width="3"/>
  <rect x="300" y="40" width="150" height="110" rx="6" fill="#bfe3f7" stroke="${O}" stroke-width="4"/><path d="M375 40 L375 150 M300 95 L450 95" stroke="${O}" stroke-width="4"/>
  <rect x="580" y="40" width="200" height="12" fill="#8a5a2e" stroke="${O}" stroke-width="2.4"/>
  <rect x="580" y="190" width="200" height="12" fill="#8a5a2e" stroke="${O}" stroke-width="2.4"/>
  ${osatkaS(640,170,.8)}${osatkaS(730,170,.8,false)}${osatkaS(620,30,.75)}${osatkaS(720,30,.75)}
  <path d="M520 360 L800 360 L800 372 L520 372Z" fill="#a8743e"/>
  <path d="M510 352 L800 352 L800 366 L510 366Z" fill="#c08a52" stroke="${O}" stroke-width="2.6"/>
  <path d="M530 366 L534 470 M780 366 L776 470" stroke="${O}" stroke-width="12"/><path d="M530 366 L534 470 M780 366 L776 470" stroke="#8a5a2e" stroke-width="7"/>
  <svg x="560" y="300" width="76" height="53" viewBox="0 0 100 70">${P.chleb()}</svg>
  ${Object.entries(POL).map(([k,[x,y,w,h,kr]])=>`<g class="hs" data-w="${k}"><svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 100 80">${I[kr]()}</svg><ellipse class="ring" cx="${x+w/2}" cy="${y+h/2}" rx="${w/2+8}" ry="${h/2+8}"/></g>`).join('')}
</svg>`;

/* ---------- rostlina obilí (viewBox 0 0 400 460) – hledání částí ---------- */
K.rostlina=()=>`<svg viewBox="0 0 400 460" aria-hidden="true">
  <rect width="400" height="340" fill="#dff1fb"/><rect y="340" width="400" height="120" fill="#8a5a36"/>
  <g fill="#6e4426">${Array.from({length:22},(_,i)=>`<circle cx="${(i*53)%400}" cy="${360+(i*37)%90}" r="${3+i%4}"/>`).join('')}</g>
  <g class="hs" data-w="koren"><g stroke="#e8d7b0" stroke-width="3.4" fill="none" stroke-linecap="round"><path d="M200 340 C196 370 180 390 170 420"/><path d="M200 340 C204 376 222 396 234 428"/><path d="M200 340 C198 380 200 410 196 446"/><path d="M190 372 C180 380 168 384 156 388"/><path d="M210 380 C222 388 236 390 248 392"/></g><ellipse class="ring" cx="200" cy="392" rx="70" ry="60"/></g>
  <g class="hs" data-w="steblo"><path d="M200 340 C198 260 202 200 200 130" stroke="#c49a3a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M196 300 L204 300 M196 236 L204 236 M197 176 L203 176" stroke="#8a6a1a" stroke-width="3"/><ellipse class="ring" cx="200" cy="250" rx="26" ry="70"/></g>
  <g class="hs" data-w="list"><path d="M200 300 C170 286 130 290 96 312 C130 296 168 298 200 306Z" fill="#8bb24a" stroke="#4f7a24" stroke-width="2"/><path d="M200 236 C232 220 280 222 312 240 C278 230 236 234 200 244Z" fill="#8bb24a" stroke="#4f7a24" stroke-width="2"/><ellipse class="ring" cx="150" cy="300" rx="62" ry="24"/><ellipse class="ring" cx="258" cy="234" rx="62" ry="22"/></g>
  <g class="hs" data-w="klas">${Array.from({length:7},(_,i)=>`<ellipse cx="190" cy="${48+i*12}" rx="8.5" ry="12" fill="#eab94f" stroke="#a87418" stroke-width="1.8" transform="rotate(-22 190 ${48+i*12})"/><ellipse cx="210" cy="${54+i*12}" rx="8.5" ry="12" fill="#eab94f" stroke="#a87418" stroke-width="1.8" transform="rotate(22 210 ${54+i*12})"/><path d="M186 ${44+i*12} L166 ${18+i*12}" stroke="#c89a3a" stroke-width="1.6"/><path d="M214 ${50+i*12} L234 ${24+i*12}" stroke="#c89a3a" stroke-width="1.6"/>`).join('')}<ellipse cx="200" cy="38" rx="7" ry="12" fill="#eab94f" stroke="#a87418" stroke-width="1.8"/><ellipse class="ring" cx="200" cy="86" rx="46" ry="74"/></g>
  <g class="hs" data-w="zrno"><circle cx="318" cy="96" r="58" fill="#fff8e6" stroke="${O}" stroke-width="3"/><path d="M268 120 L238 112" stroke="${O}" stroke-width="4" stroke-linecap="round"/><ellipse cx="318" cy="96" rx="22" ry="32" fill="#e0aa48" stroke="#9a6a1a" stroke-width="3"/><path d="M318 70 L318 122" stroke="#9a6a1a" stroke-width="3"/><text x="318" y="174" text-anchor="middle" font-family="Nunito,Arial,sans-serif" font-weight="800" font-size="16" fill="#7a6a58">pod lupou</text><ellipse class="ring" cx="318" cy="96" rx="64" ry="64"/></g>
</svg>`;

/* ---------- sklenice s moukou (viewBox 0 0 100 120) ---------- */
K.MOUKY={hladka:{jm:'hladká',barva:'#fbf8f1',zrn:0,r:0}, polohruba:{jm:'polohrubá',barva:'#f6efdc',zrn:22,r:1.6}, hruba:{jm:'hrubá',barva:'#f1e4c2',zrn:16,r:3.2},
  psenicna:{jm:'pšeničná',barva:'#fbf8f1',zrn:0,r:0}, zitna:{jm:'žitná',barva:'#cdbb9c',zrn:6,r:1.2}, celozrnna:{jm:'celozrnná',barva:'#e2cfa6',zrn:20,r:2.2,tecky:'#8a5a2e'}};
K.sklenice=(typ,lupa=true)=>{ const m=K.MOUKY[typ]; let s=7+typ.length;
  const rnd=()=>{ s=(s*9301+49297)%233280; return s/233280; };
  const zrnka=Array.from({length:m.zrn},()=>`<circle cx="${r1(56+rnd()*30)}" cy="${r1(30+rnd()*30)}" r="${r1(m.r*(0.8+rnd()*.6))}" fill="${m.tecky&&rnd()<.4?m.tecky:'#d9c08a'}"/>`).join('');
  return `<svg viewBox="0 0 100 120" aria-hidden="true">
  <path d="M18 44 L18 110 Q18 116 24 116 L76 116 Q82 116 82 110 L82 44Z" fill="#eaf5fb" stroke="${O}" stroke-width="2.4"/>
  <path d="M20 70 Q50 62 80 70 L80 110 Q80 114 76 114 L24 114 Q20 114 20 110Z" fill="${m.barva}" stroke="#d8c8a8" stroke-width="1.2"/>
  <rect x="14" y="36" width="72" height="10" rx="4" fill="#b23a2e" stroke="${O}" stroke-width="2"/>
  <path d="M26 52 L26 102" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>
  ${lupa?`<g><circle cx="71" cy="45" r="25" fill="${m.barva}" stroke="${O}" stroke-width="3"/><clipPath id="cl${typ}"><circle cx="71" cy="45" r="23"/></clipPath><g clip-path="url(#cl${typ})">${m.zrn?zrnka.replace(/cx="([\d.]+)" cy="([\d.]+)"/g,(_,x,y)=>`cx="${r1(+x)}" cy="${r1(+y)}"`):`<g fill="#fff">${Array.from({length:30},()=>`<circle cx="${r1(50+rnd()*44)}" cy="${r1(24+rnd()*44)}" r=".6"/>`).join('')}</g>`}</g><path d="M53 63 L42 76" stroke="${O}" stroke-width="5" stroke-linecap="round"/></g>`:''}
  </svg>`; };

/* ---------- myška do zpětné vazby ---------- */
K.mysMala=(n)=>`<span class="fbMys mysSkok">${K.mys(n)}</span>`;

/* ---------- ikonky oddílů ---------- */
K.ikOddil=(k)=>({
  pribeh:K.ik('klas'), seradit:`<svg viewBox="0 0 100 80"><g font-family="Baloo 2,Nunito,sans-serif" font-weight="800" font-size="34" fill="#4f9a34"><text x="8" y="40">1</text><text x="38" y="62">2</text><text x="68" y="40">3</text></g><path d="M22 46 L36 52 M54 52 L68 46" stroke="#3b2716" stroke-width="3" stroke-linecap="round"/></svg>`,
  pole:K.ik('klas'), mlyn:`<svg viewBox="0 0 300 300">${mlynKolo(150,150,110,true)}</svg>`, mouka:K.sklenice('zitna',true), suroviny:K.ik('dize'),
  kvasek:K.ik('kvasek'), pekar:K.ik('pec'), hodiny:`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="#fff" stroke="#3b2716" stroke-width="5"/><path d="M50 50 L50 18 M50 50 L72 50" stroke="#3b2716" stroke-width="6" stroke-linecap="round"/><circle cx="50" cy="50" r="5" fill="#d94a3a"/></svg>`,
  drivdnes:K.ik('mlynek'), pekarna:K.pecivo('rohlik'), etiketa:`<svg viewBox="0 0 100 80"><rect x="14" y="8" width="72" height="66" rx="8" fill="#fdf6e6" stroke="#3b2716" stroke-width="3"/><path d="M24 30 L76 30 M24 42 L70 42 M24 54 L64 54" stroke="#c9a56a" stroke-width="5" stroke-linecap="round"/><rect x="24" y="14" width="40" height="8" rx="3" fill="#8a4b1f"/></svg>`,
  pexeso:`<svg viewBox="0 0 100 80"><rect x="10" y="12" width="40" height="56" rx="8" fill="#e3a92b" stroke="#3b2716" stroke-width="3"/><rect x="50" y="8" width="40" height="56" rx="8" fill="#fff" stroke="#3b2716" stroke-width="3" transform="rotate(10 70 36)"/><svg x="52" y="20" width="38" height="28" viewBox="0 0 100 70">${P.houska()}</svg></svg>`,
  chytej:K.ik('psenicna'), plakat:K.pecivo('vanocka'), zkouseni:`<svg viewBox="0 0 100 80"><rect x="6" y="8" width="88" height="60" rx="4" fill="#2f4a3a" stroke="#9a6a3a" stroke-width="6"/><path d="M20 30 Q30 22 40 30 T60 30 M20 46 L70 46" stroke="#f4f1e6" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>`,
  test:`<svg viewBox="0 0 100 80"><rect x="18" y="4" width="64" height="74" rx="4" fill="#fff" stroke="#3b2716" stroke-width="3"/><path d="M28 22 L72 22 M28 36 L72 36 M28 50 L60 50" stroke="#9aa9c2" stroke-width="3"/><ellipse cx="66" cy="58" rx="14" ry="12" fill="none" stroke="#d94a3a" stroke-width="3.5"/><text x="66" y="66" text-anchor="middle" font-family="Caveat,cursive" font-weight="700" font-size="22" fill="#d94a3a">1</text></svg>`,
  zajimavosti:`<svg viewBox="0 0 100 80"><circle cx="50" cy="40" r="32" fill="#fff1cf" stroke="#3b2716" stroke-width="3"/><text x="50" y="56" text-anchor="middle" font-family="Baloo 2,Nunito,sans-serif" font-weight="800" font-size="46" fill="#b9801a">?</text></svg>`
}[k]||'');

window.K=K;
})();
