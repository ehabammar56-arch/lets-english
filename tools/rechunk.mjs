/* Re-chunk an authored book into iStoria-sized chapters (~280-320 words).
   Sentences are never split. Two modes:
     --by=sentence  pack sentences in order (novels)
     --by=unit      pack whole paragraphs/fables in order (fable collections)
   Translations travel with their sentences (keyed by exact sentence text).
   usage: node tools/rechunk.mjs <src> <dst> [target] [sentence|unit] */
import fs from 'fs';
function splitSents(t){const out=[];let buf='';const q='"\u201D\u2019\'';
 for(let i=0;i<t.length;i++){const c=t[i];buf+=c;
  if(c==='.'||c==='!'||c==='?'){let j=i+1;while(j<t.length&&q.includes(t[j])){buf+=t[j];j++;}
   const prev=buf.slice(0,-1).split(/\s+/).pop().toLowerCase();
   const abbr=c==='.'&&['mr','mrs','dr','st'].includes(prev);
   if(!abbr&&(j>=t.length||t[j]===' ')){out.push(buf.trim());buf='';i=j-1;}}}
 if(buf.trim())out.push(buf.trim());return out;}
const wcount=s=>s.split(/\s+/).filter(Boolean).length;
const src=process.argv[2], dst=process.argv[3], target=parseInt(process.argv[4]||'300',10), mode=process.argv[5]||'sentence';
const files=fs.readdirSync(src).filter(f=>/^ch\d+\.json$/.test(f)).sort((a,b)=>parseInt(a.slice(2))-parseInt(b.slice(2)));
const chs=files.map(f=>JSON.parse(fs.readFileSync(`${src}/${f}`,'utf8')));
fs.mkdirSync(dst,{recursive:true});
for(const f of fs.readdirSync(dst)) fs.unlinkSync(`${dst}/${f}`);
let n=0; const report=[];
for(const ch of chs){
  const paras=ch.paras||(ch.lines||[]).map(l=>l[0]);
  const gists=ch.lines?ch.lines.map(l=>l[1]||''):paras.map(()=> '');
  const units=paras.map((p,i)=>({p,gist:gists[i]||'',words:wcount(p),sents:splitSents(p)}));
  const out=[]; let cur=[], curW=0;
  const push=()=>{ if(cur.length) out.push({units:cur}); cur=[]; curW=0; };
  if(mode==='unit'){
    for(const u of units){ if(curW>0 && curW+u.words>target+20) push(); cur.push(u); curW+=u.words; }
    push();
  } else {
    const flat=[]; units.forEach(u=>u.sents.forEach(s=>flat.push({s,gist:u.gist})));
    let acc=[], accW=0;
    for(const it of flat){
      const w=wcount(it.s);
      if(accW>0 && accW+w>target+15){ out.push({units:[{sentGroup:acc.slice()}]}); acc=[]; accW=0; }
      acc.push(it); accW+=w;
    }
    if(acc.length){ out.push({units:[{sentGroup:acc.slice()}]}); }
  }
  out.forEach((c,k)=>{
    n++;
    let lines, tr={};
    if(mode==='unit'){
      lines=c.units.map(u=>[u.p,u.gist]);
      c.units.forEach(u=>u.sents.forEach(s=>{ if(ch.tr&&ch.tr[s]) tr[s]=ch.tr[s]; }));
    } else {
      lines=[];
      c.units.forEach(u=>{
        const sg=u.sentGroup;
        for(let i=0;i<sg.length;i+=3){
          const grp=sg.slice(i,i+3);
          lines.push([grp.map(x=>x.s).join(' '), grp[0].gist||'']);
          grp.forEach(x=>{ if(ch.tr&&ch.tr[x.s]) tr[x.s]=ch.tr[x.s]; });
        }
      });
    }
    const multi=out.length>1;
    const obj={title:multi?`${ch.title} (${k+1})`:ch.title, titleEn:multi?`${ch.titleEn} (${k+1})`:ch.titleEn,
      lines, words:ch.words||{}, quiz:ch.quiz||ch.questions||[], tr};
    fs.writeFileSync(`${dst}/ch${n}.json`,JSON.stringify(obj,null,1));
    report.push({src:ch.titleEn,n,words:lines.reduce((a,l)=>a+wcount(l[0]),0),sents:Object.keys(tr).length});
  });
}
console.log(JSON.stringify(report));
