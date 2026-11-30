/* Alur latihan, tombol & keyboard, lalu menjalankan aplikasi. */
/* ---------- alur ---------- */
/* Soal yang sudah pernah dikerjakan pemain (per topik), dimuat dari server sekali per topik. */
function loadSeen(id){
  if(HB.seen[id]) return Promise.resolve(HB.seen[id]);
  HB.seen[id] = new Set();
  return HB.api(`/players/${HB.player.id}/seen/${encodeURIComponent(id)}`)
    .then(r=>{ r.sigs.forEach(s=>HB.seen[id].add(s)); return HB.seen[id]; }).catch(()=>HB.seen[id]);
}
function saveSeen(id, sigs){
  if(!sigs.length) return;
  sigs.forEach(s=>(HB.seen[id]||(HB.seen[id]=new Set())).add(s));
  HB.api(`/players/${HB.player.id}/seen`, {method:'POST', body:{topicId:id, sigs}}).catch(()=>{});
}
/* Buat soal baru: utamakan soal yang belum pernah dikerjakan; jangan ulang soal dalam latihan yang sama. */
function newQ(){
  const t=S.topicObj, seen=HB.seen[t.id]||new Set();
  S.qDiff = S.plan[S.i] || 'intermediate';
  let fresh=null, notInSession=null, any=null;
  for(let k=0; k<80 && !fresh; k++){
    const q=genQ(t, S.qDiff), sig=qSig(q);
    if(!any) any=[q,sig];
    if(S.sessionSigs.includes(sig)) continue;
    if(!seen.has(sig)) fresh=[q,sig]; else if(!notInSession) notInSession=[q,sig];
  }
  const [q,sig] = fresh || notInSession || any;
  if(!fresh) S.repeats++;
  S.gi=0; S.grev=[]; S.gtry=0; S.gmiss=0; S.gfresh=-1;   // status soal bersusun terpandu
  S.sessionSigs.push(sig); S.qRaw=q; S.q=resolveQ(q); S.input=''; S.attempts=0; S.phase='ask'; S.hintOn=false; setSay('ask');
}
/* Soal yang sudah dijawab dalam latihan ini (dipakai saat keluar di tengah atau selesai). */
const answeredSigs = () => S.sessionSigs.filter((s,i)=>S.results[i]!==undefined);
function openTopic(id){
  const t = getLevel().topics.find(x=>x.id===id); if(!t) return;
  loadSeen(t.id);
  S.topicObj=t; S.exRaw=genQ(t,'intermediate'); S.ex=resolveQ(S.exRaw); S.exStep=0; S.anim={frames:(SCENE_KEY[t.id]?SC[SCENE_KEY[t.id]]():genericScene(S.ex)),i:0,playing:false}; setSay('learn'); S.screen='learn'; render();
}
function start(id){
  const t = getLevel().topics.find(x=>x.id===id); if(!t) return;
  const go = () => { S.topicObj=t; S.i=0; S.score=0; S.results=[]; S.streak=0; S.screen='play'; S.startedAt=Date.now();
    S.plan=buildPlan(topicLevel(t.id)); S.sessionSigs=[]; S.repeats=0; S.levelRes=null; newQ(); render(); };
  if(HB.seen[t.id]) go(); else loadSeen(t.id).then(go);
}
function isRight(v){ const q=S.q; return q.choices ? String(v)===String(q.answer) : Math.abs(v-q.answer)<1e-6; }
/* Soal bersusun terpandu: setiap kotak diperiksa sendiri. Salah dua kali → kotak diisi otomatis (merah).
   Soal dihitung benar hanya jika semua kotak benar pada percobaan pertama. */
function guideSubmit(v){
  const slots=guidePlan(S.q.guide).slots, sl=slots[S.gi];
  S.gfresh=-1;
  if(Number(v)===sl.v){ S.gfresh=S.gi; S.gi++; S.gtry=0; S.input=''; S.hintOn=false; S.phase='ask'; setSay('ask'); tone([660]); }
  else { S.gmiss++; S.gtry++; S.streak=0; S.input=''; tone([260]);
    if(S.gtry>=2){ S.grev[S.gi]=true; S.gfresh=S.gi; S.gi++; S.gtry=0; S.phase='ask'; S.hintOn=false; }
    else { S.phase='retry'; setSay('retry'); } }
  if(S.gi>=slots.length){ const first=S.gmiss===0;
    if(first){ S.score++; S.streak++; } S.results[S.i]=first; S.phase=first?'right':'reveal'; setSay(first?'right':'reveal');
    if(first){ tone([660,880]); burst(16); } else tone([300,220]); }
  render();
}
function submit(v){
  if(S.phase==='right'||S.phase==='reveal') return;
  if(S.q && S.q.guide) return guideSubmit(v);
  if(isRight(v)){
    const first=S.attempts===0;
    if(first){ S.score++; S.streak++; } else S.streak=0;
    S.results[S.i]=first; S.phase='right'; setSay('right'); tone([660,880]); burst(first?16:8);
  } else if(S.attempts===0){
    S.attempts=1; S.phase='retry'; S.input=''; S.streak=0; setSay('retry'); tone([260]);
  } else { S.results[S.i]=false; S.phase='reveal'; setSay('reveal'); tone([300,220]); }
  render();
}
function next(){
  if(S.i+1>=S.total){
    const k=`${S.topicObj.id}_s@mixed`;
    const pct=pctOf(S.score,S.total);   // skor terbaik disimpan sebagai persen
    if(best[k]==null || pct>best[k]) best[k]=pct;
    const t=S.topicObj, repeats=S.repeats;
    saveSeen(t.id, S.sessionSigs.slice());
    HB.api(`/players/${HB.player.id}/sessions`, {method:'POST', body:{
      topicId:t.id, topicName:tx(t.name), mode:S.mode, level:S.mode==='cam'?S.camGroup:S.level, difficulty:'mixed',
      score:S.score, total:S.total, results:S.results.map(Boolean), durationS:Math.round((Date.now()-(S.startedAt||Date.now()))/1000)}})
      .then(r=>{ best[k]=Math.max(best[k]||0,r.best); HB.levels[t.id]=r.level;
        S.levelRes={prev:r.prevLevel, level:r.level, repeats}; updateTotal(); if(S.screen==='result') render(); })
      .catch(()=>{ S.levelRes={prev:topicLevel(t.id), level:topicLevel(t.id), repeats}; HB.toast(u('saveFail')); if(S.screen==='result') render(); });
    S.screen='result'; if(starsFor(pct)>=2){ burst(46); tone([523,659,784,1047],.14); } render(); return;
  }
  S.i++; newQ(); render();
}
function press(k){
  if(S.phase==='right'||S.phase==='reveal'||!S.q||S.q.choices) return;
  let s=S.input;
  if(/^\d$/.test(k)){ if(s.replace('-','').length<9){ s = (s==='0'?'':s==='-0'?'-':s)+k; } }
  else if(k==='neg' && S.q.neg){ s = s[0]==='-' ? s.slice(1) : '-'+s; }
  else if(k===',' && S.q.dec){ if(!s.includes(',')) s = (s===''||s==='-') ? s+'0,' : s+','; }
  else if(k==='del'){ s=s.slice(0,-1); }
  else return;
  S.input=s; render();
}
function checkInput(){ const s=S.input; if(s===''||s==='-') return; submit(Number(s.replace(',','.'))); }

document.addEventListener('click', e=>{
  const b=e.target.closest('[data-act]'); if(!b) return;
  const a=b.dataset.act;
  if(a==='home'){ if(S.screen==='play' && S.topicObj) saveSeen(S.topicObj.id, answeredSigs()); S.screen='home'; setSay('hi'); render(); }
  else if(a==='history'){ openHistory(); }
  else if(a==='switch'){ HB.switchPlayer(); }
  else if(a==='mode'){ const m=b.dataset.id; if(m!==S.mode){ S.mode=m; S.level = m==='cam' ? CAM.find(x=>x.id===S.camGroup).theme : store.get('level','kecil'); store.set('mode',m); setSay('hi'); render(); } }
  else if(a==='group'){ S.camGroup=b.dataset.id; S.level=CAM.find(x=>x.id===S.camGroup).theme; store.set('cg',S.camGroup); setSay('hi'); render(); }
  else if(a==='lang'){ LANG = LANG==='en'?'id':'en'; store.set('lang',LANG); relang(); }
  else if(a==='level'){ S.level=b.dataset.id; store.set('level',S.level); setSay('hi'); render(); }
  else if(a==='open'){ openTopic(b.dataset.id); }
  else if(a==='start'){ start(b.dataset.id); }
  else if(a==='key'){ press(b.dataset.v); }
  else if(a==='neg'){ press('neg'); }
  else if(a==='comma'){ press(','); }
  else if(a==='del'){ press('del'); }
  else if(a==='check'){ checkInput(); }
  else if(a==='choice'){ const v=b.dataset.v; submit(S.q.choices.every(c=>typeof c!=='object'&&typeof c==='number') ? Number(v) : v); }
  else if(a==='hint'){ S.hintOn=true; setSay('hint'); render(); }
  else if(a==='next'){ next(); }
  else if(a==='exnext'){ S.exStep++; $('#exbox').innerHTML=exHtml(); const nb=$('#exbox [data-act=exnext]'); if(nb) nb.focus({preventScroll:true}); }
  else if(a==='aplay'||a==='aprev'||a==='anext'||a==='avoice'){ animControl(a); }
  else if(a==='size'){ sizeIdx=(sizeIdx+1)%SIZES.length; store.set('size',sizeIdx); applySize(); }
  else if(a==='sound'){ soundOn=!soundOn; store.set('sound',soundOn); updateTotal(); if(soundOn) tone([660]); }
});
document.addEventListener('keydown', e=>{
  if(S.screen!=='play' || !S.q || S.q.choices || e.ctrlKey || e.metaKey || e.altKey) return;
  if(S.phase==='right'||S.phase==='reveal'){ if(e.key==='Enter'){ e.preventDefault(); next(); } return; }
  if(/^[0-9]$/.test(e.key)) press(e.key);
  else if(e.key==='Backspace') press('del');
  else if(e.key==='-') press('neg');
  else if(e.key===','||e.key==='.') press(',');
  else if(e.key==='Enter'){ e.preventDefault(); checkInput(); }
});

function relang(){
  if(S.exRaw){ S.ex=resolveQ(S.exRaw); if(S.screen==='learn' && S.topicObj){ S.anim={frames:(SCENE_KEY[S.topicObj.id]?SC[SCENE_KEY[S.topicObj.id]]():genericScene(S.ex)),i:0,playing:false}; } }
  if(S.qRaw) S.q=resolveQ(S.qRaw);
  setSay(S.say); render();
}
if(store.get('mode','age')==='cam'){ S.mode='cam'; S.camGroup=store.get('cg','primary'); if(!CAM.find(x=>x.id===S.camGroup)) S.camGroup='primary'; S.level=CAM.find(x=>x.id===S.camGroup).theme; }
applySize(); setSay('hi'); render();
