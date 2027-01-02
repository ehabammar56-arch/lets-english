import fs from 'fs';
function splitSents(t) {
  const out = []; let buf = ''; const q = '"\u201D\u2019\'';
  for (let i = 0; i < t.length; i++) {
    const c = t[i]; buf += c;
    if (c === '.' || c === '!' || c === '?') {
      let j = i + 1;
      while (j < t.length && q.includes(t[j])) { buf += t[j]; j++; }
      const prev = buf.slice(0, -1).split(/\s+/).pop().toLowerCase();
      const abbr = c === '.' && ['mr','mrs','dr','st'].includes(prev);
      if (!abbr && (j >= t.length || t[j] === ' ')) { out.push(buf.trim()); buf = ''; i = j - 1; }
    }
  }
  if (buf.trim()) out.push(buf.trim());
  return out;
}
const dir = process.argv[2] || 'data-src/carol';
const files = fs.readdirSync(dir).filter(f => /^ch\d+\.json$/.test(f)).sort((a,b)=>parseInt(a.slice(2))-parseInt(b.slice(2)));
let bad = 0;
for (const f of files) {
  const d = JSON.parse(fs.readFileSync(`${dir}/${f}`, 'utf8'));
  const paras = d.paras || (d.lines || []).map(l => l[0]);
  const words = paras.reduce((a,p)=>a+p.split(/\s+/).length,0);
  let sents = [];
  paras.forEach(p => sents = sents.concat(splitSents(p)));
  const tr = d.tr || {};
  const missing = sents.filter(s => !tr[s]);
  const extra = Object.keys(tr).filter(k => !sents.includes(k));
  const mins = Math.round(words / 137 * 60);
  const dur = String(Math.floor(mins/60)).padStart(2,'0') + ':' + String(mins%60).padStart(2,'0');
  const lo = parseInt(process.env.QMIN || '280', 10), hi = parseInt(process.env.QMAX || '330', 10);
  const okWords = words >= lo && words <= hi;
  const okTr = missing.length === 0;
  if (!okWords || !okTr) bad++;
  console.log(`${f} words=${words}${okWords?'':' OUT_OF_RANGE'} sents=${sents.length} tr=${Object.keys(tr).length} missing=${missing.length}${okTr?'':' !!'} extra=${extra.length} dur=${dur} q=${(d.questions||d.quiz||[]).length}`);
  missing.slice(0,3).forEach(m=>console.log('   MISSING:', m.slice(0,70)));
}
console.log(bad ? `FAIL ${bad}` : 'ALL PASS');
process.exit(bad?1:0);
