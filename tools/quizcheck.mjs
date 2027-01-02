/* Quiz integrity check: per-book duplicate questions, question count per chapter,
   and the answer-index distribution after the app's shuffle.
   usage: node tools/quizcheck.mjs */
import fs from 'fs'; import vm from 'vm';
const ctx={window:{},console}; ctx.window.window=ctx.window; vm.createContext(ctx);
for(const f of ['dict.js','dict2.js','dict3.js','dict4.js','dict5.js','dict6.js','domains.js','classics.js','scenes.js','real.js','carol.js','aesop2.js','baldwin.js','prince.js','test.js']) vm.runInContext(fs.readFileSync('assets/data/'+f,'utf8'),ctx,{filename:f});
const S=ctx.window.HEKAYA_STORIES;
let dupTotal=0, qTotal=0, dist={0:0,1:0,2:0,3:0}, shortCh=0;
for(const st of S){
  const seen=new Map();
  let dup=0;
  st.chapters.forEach((c,ci)=>{
    (c.quiz||[]).forEach(q=>{
      qTotal++;
      const k=q.q.trim().toLowerCase();
      if(seen.has(k)) dup++; else seen.set(k,ci);
    });
    if((c.quiz||[]).length<4) shortCh++;
  });
  dupTotal+=dup;
  if(dup) console.log('DUP', st.id, dup);
  st.chapters.forEach((c,ci)=>(c.quiz||[]).forEach((q,qi)=>{
    if(!q.o||q.o.length<2) return;
    const correct=q.o[q.a], arr=q.o.slice(); let seed=7;
    const key=st.id+'|'+ci+'|'+qi+'|'+q.q;
    for(let i=0;i<key.length;i++) seed=(Math.imul(seed,31)+key.charCodeAt(i))|0;
    const rnd=()=>{seed^=seed<<13;seed|=0;seed^=seed>>>17;seed^=seed<<5;seed|=0;return (seed>>>0)/4294967296;};
    for(let j=arr.length-1;j>0;j--){const k=Math.floor(rnd()*(j+1));const t=arr[j];arr[j]=arr[k];arr[k]=t;}
    q.a=arr.indexOf(correct); dist[q.a]=(dist[q.a]||0)+1;
  }));
}
console.log('stories',S.length,'questions',qTotal,'duplicate questions',dupTotal,'chapters with <4 questions',shortCh);
console.log('answer index after shuffle',JSON.stringify(dist));
