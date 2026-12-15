// Nahraje texty k poslechu (výklady, tipy, zákazníci, otázky ze zkoušení) stránky chleb/ hlasem Zuzana z macOS.
// Spuštění z kořene Zorka_skola (po změně textů):
//   mkdir -p /tmp/hlas && node src/chleb-hlas/gen.mjs chleb chleb/hlas /tmp/hlas src/chleb-hlas/pad.py
// Název souboru = hash textu bez značek (stejná funkce hlasHash je v app.js); chybí-li soubor, stránka použije hlas prohlížeče.
import fs from 'fs'; import vm from 'vm'; import {execFileSync} from 'child_process';
const [,, dir, outDir, tmp, pad]=process.argv;
const ctx={console,wm:p=>({th:p,big:p}),shuffle:a=>a.slice(),pick:a=>a[0],esc:s=>String(s),bezTagu:t=>String(t).replace(/<[^>]+>/g,''),document:{},$:()=>null};
ctx.window=ctx; vm.createContext(ctx);
for(const f of ['kresby.js','data.js']) vm.runInContext(fs.readFileSync(`${dir}/${f}`,'utf8'),ctx,{filename:f});
const texty=vm.runInContext('hlasy()',ctx);
const hash=s=>{ let x=5381; for(const ch of s) x=((x*33)^ch.codePointAt(0))>>>0; return x.toString(36); };
const vyslov=t=>t.replace(/\s+([.,?!:])/g,'$1').replace(/([?!:])\./g,'$1').replace(/2 lžíce/g,'dvě lžíce').replace(/(\d+) hodin/g,(m,n)=>({6:'šest',3:'tři'}[n]||n)+' hodin').replace(/30 minut/g,'třicet minut');
fs.mkdirSync(outDir,{recursive:true}); const chci=new Set();
for(const [klic,text] of texty){ const f=hash(klic), rec=vyslov(text); chci.add(f+'.m4a');
  if(fs.existsSync(`${outDir}/${f}.m4a`)) continue;
  execFileSync('say',['-v','Zuzana','-r','165','-o',`${tmp}/${f}.aiff`,rec]);
  execFileSync('afconvert',['-f','WAVE','-d','LEI16@22050',`${tmp}/${f}.aiff`,`${tmp}/${f}.wav`]);
  execFileSync('python3',['-I',pad,`${tmp}/${f}.wav`,`${tmp}/${f}p.wav`]);
  execFileSync('afconvert',['-f','m4af','-d','aac','-b','40000',`${tmp}/${f}p.wav`,`${outDir}/${f}.m4a`]);
  console.log(f, rec.slice(0,70)); }
for(const f of fs.readdirSync(outDir)) if(f.endsWith('.m4a')&&!chci.has(f)){ fs.unlinkSync(`${outDir}/${f}`); console.log('smazáno (už se nepoužívá):',f); }
console.log(texty.length,'nahrávek');
