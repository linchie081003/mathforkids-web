/* Tampilan: beranda, penjelasan, latihan, hasil, riwayat. */
/* ---------- tampilan ---------- */
function render(){
  document.documentElement.dataset.level = S.level;
  document.documentElement.dataset.screen = S.screen;
  stopAnim();
  const app=$('#app');
  app.innerHTML = ({home:homeView, learn:learnView, play:playView, result:resultView, history:historyView, calc:()=>calcView()})[S.screen]();
  const f = app.querySelector('[data-focus]'); if(f) f.focus({preventScroll:true});
  updateTotal();
  if(S.screen==='learn') initAnim();
}
function modeSwitch(){
  return `<div class="levels two" role="group" aria-label="Mode">
    <button class="level" data-act="mode" data-id="age" aria-pressed="${S.mode==='age'}"><b>${UI.modeAge[1]}</b><span>${UI.modeAgeSub[1]}</span></button>
    <button class="level" data-act="mode" data-id="cam" aria-pressed="${S.mode==='cam'}"><b>Cambridge</b><span>Primary · Secondary · IGCSE</span></button></div>`;
}
function topicBtn(t){ const n=starsFor(topicBest(t.id)); return `<button class="topic${n===3?' done':''}" data-act="open" data-id="${t.id}"${n===3?` aria-label="${tx(t.name)} (${u('mastered')})"`:''}>
        <span class="tile${tileCls(t.sym)}" aria-hidden="true">${t.sym}</span>${HB.levels[t.id]?lvlChip(HB.levels[t.id]):''}<span class="nm">${tx(t.name)}</span><span class="ds">${tx(t.desc)}</span>
        ${starStr(n)}</button>`; }
/* Level adaptif per topik (1–6). Tiap level menentukan campuran tingkat soal dalam satu latihan
   (jumlah per 20 soal: beginner, intermediate, advanced, expert). Soal diurutkan dari mudah ke sulit.
   Backend menaikkan level jika hasil ≥85% dan menurunkan jika <50%. */
const LEVEL_MAX = 6, LEVEL_UP = 85, LEVEL_DOWN = 50;
const LEVEL_MIX = {1:[12,6,2,0], 2:[6,8,6,0], 3:[3,7,10,0], 4:[0,5,15,0], 5:[0,2,12,6], 6:[0,0,8,12]};
const topicLevel = id => HB.levels[id] || HB.levelStart || 2;
function levelCounts(level, total=S.total){
  const mix=LEVEL_MIX[level]||LEVEL_MIX[2], c=mix.map(x=>Math.round(x*total/20));
  c[c.indexOf(Math.max(...c))] += total - c.reduce((a,b)=>a+b,0);   // pastikan jumlahnya pas
  return c;
}
const buildPlan = (level, total=S.total) => levelCounts(level,total).flatMap((n,i)=>Array(n).fill(DIFFS[i]));
/* Skor terbaik topik = tertinggi dari semua catatan (termasuk catatan lama per tingkat). */
const topicBest = id => Object.keys(best).filter(k=>k.startsWith(id+'_s@')).reduce((m,k)=>Math.max(m,best[k]),0);
function heroBox(L, size){
  const n=L.topics.map(t=>starsFor(topicBest(t.id))), got=n.reduce((a,b)=>a+b,0), max=L.topics.length*3, done=n.filter(x=>x===3).length;
  return `<section class="hero"><div class="hero-mascot">${mascot(S.level,'hi',size)}</div>
    <div class="hero-txt"><h1>${L.hi}</h1><p>${L.sub}</p>
      <div class="hero-stats"><div class="hbar" role="progressbar" aria-valuemin="0" aria-valuemax="${max}" aria-valuenow="${got}" aria-label="★"><i style="width:${max?Math.round(100*got/max):0}%"></i></div>
        <span><b>★ ${got}</b>/${max} · ${done} ${u('mastered')}</span></div></div></section>`;
}
function panel(levelsHtml, levelLabel){
  return `<section class="panel">
    <div class="prow"><span class="plabel">${u('modeLbl')}</span>${modeSwitch()}</div>
    <div class="prow"><span class="plabel">${levelLabel}</span>${levelsHtml}</div></section>`;
}
/* simbol topik panjang (KPK, y=mx, P(A∩B)) diperkecil agar muat di ubinnya */
const tileCls = s => { const n=[...String(s)].length; return n>=5?' len5':n===4?' len4':n===3?' len3':''; };
const lvlChip = lv => `<span class="lvl" title="${u('lvlWord')} ${lv}/${LEVEL_MAX}">${u('lvlShort')} ${lv}</span>`;
const mixNote = () => { const lv=topicLevel(S.topicObj.id), c=levelCounts(lv);
  return `<div class="mixnote"><span class="mixhead">${lvlChip(lv)} ${u('mixNote').replace('{n}',S.total)}</span>
    <span class="mixrow">${DIFFS.map((d,i)=>c[i]?`<span class="dbadge d-${d}">${c[i]} ${u('d_'+d)}</span>`:'').filter(Boolean).join(' → ')}</span>
    <small>${u('lvlRule').replace('{up}',LEVEL_UP).replace('{down}',LEVEL_DOWN)}</small></div>`; };
function levelBox(){
  const R=S.levelRes; if(!R) return `<p class="lvlbox wait">${u('saving')}</p>`;
  const k = R.level>R.prev ? 'up' : R.level<R.prev ? 'down' : R.level>=LEVEL_MAX ? 'max' : 'same';
  return `<div class="lvlbox ${k}" role="status"><b>${u('lvl_'+k).replace('{lv}',R.level)}</b>${k==='same'&&R.level<LEVEL_MAX?`<span>${u('lvlHowUp').replace('{up}',LEVEL_UP)}</span>`:''}${R.repeats?`<span>${u('repeatNote')}</span>`:''}</div>`;
}
function homeView(){
  const L=getLevel();
  if(S.mode==='cam'){
    const g=CAM.find(x=>x.id===S.camGroup), strands=[];
    g.topics.forEach(t=>{ const k=tx(t.strand); let o=strands.find(x=>x.k===k); if(!o){ o={k,t:[]}; strands.push(o); } o.t.push(t); });
    return `${heroBox(L,96)}
    ${panel(`<div class="levels" role="group" aria-label="${u('pickLevel')}">
      ${CAM.map(x=>`<button class="level" data-act="group" data-id="${x.id}" aria-pressed="${x.id===S.camGroup}"><b>${tx(x.name)}</b><span>${tx(x.sub)}</span></button>`).join('')}
    </div>`, u('pickLevel'))}
    ${calcBanner()}
    ${strands.map(o=>`<h2 class="strand">${o.k}</h2><div class="topics">${o.t.map(topicBtn).join('')}</div>`).join('')}
    <div class="how">${u('howto')}</div><div class="how small">${u('about')}</div>`;
  }
  return `
    ${heroBox(L, S.level==='kecil'?116:100)}
    ${panel(`<div class="levels" role="group" aria-label="Pilih tingkat">
      ${LEVELS.map(l=>`<button class="level" data-act="level" data-id="${l.id}" aria-pressed="${l.id===S.level}"><b>${l.name}</b><span>${l.age}</span></button>`).join('')}
    </div>`, u('ageLbl'))}
    ${calcBanner()}
    <h2 class="strand">${u('pickTopic')}</h2>
    <div class="topics">${L.topics.map(topicBtn).join('')}</div>
    <div class="how">${u('howto')}</div>`;
}
function exHtml(){
  const e=S.ex, total=e.steps.length, shown=Math.min(S.exStep,total), all=shown>=total;
  const ans = fmtAns(e.answer) + (e.unit?' '+e.unit:'');
  return `<span class="tag">${u('tryex')}</span>
        <div class="qtext ${e.big?'qbig':''}">${e.text}${e.ask?' '+e.ask.replace('?','').trim()+' ...':''}</div>
        ${e.vis?`<div class="vis">${e.vis}</div>`:''}
        ${e.steps.slice(0,shown).map((st,i)=>`<div class="st"><b>${u('step')} ${i+1}.</b> ${st}</div>`).join('')}
        ${all ? `<div class="fb good" role="status"><b class="t">${u('answerIs')} ${ans}</b></div>`
              : `<button class="btn" data-act="exnext">${shown===0?u('firststep'):u('nextstep')} (${shown + 1} ${u('of')} ${total})</button>`}`;
}
function learnView(){
  const t=S.topicObj, L=learnOf(t), own=!!SCENE_KEY[t.id];
  return `
    <div class="bar"><button class="back" data-act="home">${u('back')}</button></div>
    <section class="qcard">
      <div class="thead"><span class="tile${tileCls(t.sym)}" aria-hidden="true">${t.sym}</span>
        <div class="tt"><h2>${tx(t.name)}</h2><span>${tx(t.desc)}</span></div>${lvlChip(topicLevel(t.id))}</div>
      ${coach(S.level==='kecil'?84:72)}
      <div class="anim" aria-label="${u('animFor')} ${tx(t.name)}">
        <div class="stage" id="stage"></div>
        <div class="cap" id="cap" aria-live="polite"></div>
        <div class="adots" id="adots" aria-hidden="true"></div>
        <div class="row">
          <button class="btn" id="aprev" data-act="aprev">${u('prev')}</button>
          <button class="btn main" id="aplay" data-act="aplay">${u('pause')}</button>
          <button class="btn" id="anext" data-act="anext">${u('nxt')}</button>
        </div>
        <div class="row"><button class="btn voice" id="avoice" data-act="avoice" aria-pressed="false" hidden>🔈 ${u('listen')}</button></div>
      </div>
      <div class="sec what"><h3><span class="si" aria-hidden="true">💡</span>${u('what')}</h3><p>${L.idea}</p></div>
      ${L.how&&L.how.length?`<div class="sec steps"><h3><span class="si" aria-hidden="true">🪜</span>${u('how')}</h3><ol>${L.how.map(h=>`<li>${h}</li>`).join('')}</ol></div>`:''}
      ${L.tip?`<div class="sec tip"><h3><span class="si" aria-hidden="true">⭐</span>${u('remember')}</h3><p>${L.tip}</p></div>`:''}
      ${L.oops?`<div class="sec oops"><h3><span class="si" aria-hidden="true">⚠️</span>${u('careful')}</h3><p>${L.oops}</p></div>`:''}
      ${own?`<div class="ex" id="exbox">${exHtml()}</div>`:''}
      ${mixNote()}
      <div class="row"><button class="btn main" data-act="start" data-id="${t.id}">${u('startp')}</button></div>
    </section>`;
}
function disp(s){
  if(s==='') return '?';
  let sign=''; if(s[0]==='-'){ sign=MIN; s=s.slice(1); }
  const [i,d]=s.split(','); return sign+(i===''?'':fmt(Number(i)))+(d!==undefined?(EN()?'.':',')+d:'');
}
function progress(){
  const kids = S.level==='kecil';
  let h='';
  for(let i=0;i<S.total;i++){
    const st = S.results[i]===true?'ok' : S.results[i]===false?'no' : '';
    const now = i===S.i && S.phase==='ask' ? ' now' : '';
    h += kids ? `<span class="pst ${st}${now}">★</span>` : `<span class="seg ${st}${now}"></span>`;
  }
  return h;
}
function tipNote(){ const L=learnOf(S.topicObj); return L&&L.tip ? `<p class="note"><b>${u('remember')}:</b> ${L.tip}</p>` : ''; }
function playView(){
  const q=S.q, done=S.phase==='right'||S.phase==='reveal';
  const G=q.guide?guidePlan(q.guide):null, gs=G&&!done?G.slots[S.gi]:null;   // soal bersusun terpandu: kotak yang sedang diisi
  let input='';
  if(q.choices){
    const items=q.choices.map(c=>typeof c==='object'?c:{v:c,html:String(c)});
    const small = items.some(c=>String(c.v).length>3);
    input = `<div class="choices ${small?'small':''}">${items.map(c=>`<button class="choice" data-act="choice" data-v="${c.v}" ${done?'disabled':''}>${c.html}</button>`).join('')}</div>`;
  } else {
    const bad = S.input===''||S.input==='-';
    input = `${gs?`<div class="glabel" aria-live="polite"><span class="gstep">${u('boxStep')} ${S.gi+1}/${G.slots.length}</span>${gs.intro?`<span class="gintro">${gs.intro}</span>`:''}<b>${gs.label}</b></div>`:''}<div class="answer ${S.input===''?'ph':''}" aria-live="polite">${q.ask?q.ask.replace('?','').trim()+' ':''}<span>${disp(S.input)}</span>${q.unit?`<small>${q.unit}</small>`:''}</div>
      <div class="pad" role="group" aria-label="${u('keypad')}">
        ${[1,2,3,4,5,6,7,8,9].map(n=>`<button class="key" data-act="key" data-v="${n}" ${done?'disabled':''}>${n}</button>`).join('')}
        ${q.neg?`<button class="key" data-act="neg" ${done?'disabled':''} aria-label="Minus">${MIN}</button>`:'<span></span>'}
        <button class="key" data-act="key" data-v="0" ${done?'disabled':''}>0</button>
        ${q.dec?`<button class="key" data-act="comma" ${done?'disabled':''} aria-label="Decimal point">${EN()?'.':','}</button>`:'<span></span>'}
        <button class="key fn" data-act="del" ${done?'disabled':''}>${u('del')}</button>
        <button class="key fn go" data-act="check" style="grid-column:span 2" ${done||bad?'disabled':''}>${u('check')}</button>
      </div>`;
  }
  let fb='';
  if(S.phase==='right') fb = `<div class="fb good pop" role="status"><b class="t">${u('working')}</b><ol>${q.steps.map(s=>`<li>${s}</li>`).join('')}</ol>${tipNote()}${calcBtn(q)}</div>`;
  else if(S.phase==='reveal') fb = `<div class="fb bad pop" role="status"><b class="t">${u('answerIs')} ${fmtAns(q.answer)}${q.unit?' '+q.unit:''}. ${u('hereHow')}</b><ol>${q.steps.map(s=>`<li>${s}</li>`).join('')}</ol>${tipNote()}${calcBtn(q)}</div>`;
  else if(S.hintOn || S.phase==='retry') fb = `<div class="fb hint pop" role="status"><b class="t">${u('hint')}</b>${gs?gs.hint:q.hint}</div>`;
  return `
    <div class="bar">
      <button class="back" data-act="home">${u('exit')}</button>
      <div class="prog${S.total>12?' many':''}" role="progressbar" aria-label="Kemajuan" aria-valuemin="0" aria-valuemax="${S.total}" aria-valuenow="${S.results.length}">${progress()}</div>
      <span class="dbadge d-${S.qDiff}">${u('d_'+S.qDiff)}</span>
      <div class="count">${S.i+1}/${S.total}</div>
    </div>
    ${S.streak>=3?`<div class="row" style="margin-bottom:8px"><span class="streak" role="status">${u('streak')} ×${S.streak}</span></div>`:''}
    <section class="qcard play${done?' done':''}">
      <div class="qside">
        ${coach(S.level==='kecil'?84:68)}
        <div class="qtext ${q.big?'qbig':''}">${q.text}</div>
        ${(()=>{ /* soal bersusun: angka yang diketik langsung tertulis di baris jawaban */
          const shown = done ? String(q.answer) : String(S.input||'').replace(/^-/,'');
          const v = q.guide ? guideSvg(q.guide, {gi:S.gi, input:S.input, rev:S.grev, done, fresh:S.gfresh}) : q.stack ? stackSvg(q.stack.rows, q.stack.op, {ans:shown, done}) : q.ldiv ? longDivSvg(q.ldiv.n, q.ldiv.d, {ans:shown, done, qlen:String(q.answer).length}) : q.vis;
          return v ? `<div class="vis">${v}</div>` : ''; })()}
        ${fb}
      </div>
      <div class="aside">
        ${input}
        <div class="row">
          ${!done ? `<button class="btn" data-act="hint">${u('hint')}</button>` : ''}
          ${done ? `<button class="btn main" data-act="next" data-focus>${S.i+1>=S.total?u('results'):u('nextq')}</button>` : ''}
        </div>
      </div>
    </section>`;
}
function resultView(){
  const n=starsFor(pctOf(S.score,S.total)), t=S.topicObj;
  const msg = u('m'+n);
  return `
    <section class="qcard result">
      <div class="coach" style="justify-content:center">${mascot(S.level, n>=2?'happy':'hi', S.level==='kecil'?110:90)}</div>
      <h2>${tx(t.name)}</h2>
      <div class="bigstars" aria-label="${n} dari 3 bintang">${[1,2,3].map(i=>`<span class="${i<=n?'':'off'}">★</span>`).join('')}</div>
      <div class="score">${S.score} / ${S.total}</div>
      <p class="lead">${msg} ${u('scoreNote')}</p>
      ${levelBox()}
      <div class="row">
        <button class="btn main" data-act="start" data-id="${t.id}" data-focus>${u('again')}</button>
        <button class="btn" data-act="home">${u('other')}</button>
      </div>
    </section>`;
}

/* ---------- riwayat (dari database) ---------- */
function historyView(){
  const H=S.hist, P=HB.player;
  const head = `<div class="bar"><button class="back" data-act="home">${u('back')}</button></div>
    <section class="hero hist-hero"><span class="avatar" style="--pc:${P.color}">${esc(P.name[0]||'?').toUpperCase()}</span>
      <div class="hero-txt"><h1>${esc(P.name)}</h1><p>${u('history')}</p>
        <button class="chip switch" data-act="switch">⇄ ${u('switchP')}</button></div></section>`;
  if(!H) return head+`<p class="lead">${u('loading')}</p>`;
  if(!H.stats.sessions) return head+`<div class="how">${u('noHist')}</div>`;
  const when = d => new Date(d).toLocaleString(EN()?'en-GB':'id-ID',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
  const pct = H.stats.questions ? Math.round(100*H.stats.correct/H.stats.questions) : 0;
  /* nama lama per tingkat (catatan sebelum tingkat campuran) tetap ditampilkan; 'mixed' tidak perlu label */
  const dTag = d => d && d!=='mixed' ? ` <span class="dbadge d-${esc(d)}">${u('d_'+d)}</span>` : '';
  const ring = `<svg class="ring" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26" fill="none" stroke="var(--track)" stroke-width="8"/>
    <circle cx="32" cy="32" r="26" fill="none" stroke="var(--good)" stroke-width="8" stroke-linecap="round" stroke-dasharray="${(163.4*pct/100).toFixed(1)} 163.4" transform="rotate(-90 32 32)"/>
    <text x="32" y="37" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="15" fill="var(--ink)">${pct}%</text></svg>`;
  return head+`
    <div class="statgrid">
      <div class="stat"><span class="si" aria-hidden="true">📚</span><b>${H.stats.sessions}</b><span>${u('hSessions')}</span></div>
      <div class="stat">${ring}<span>${u('hCorrect')}<br><small>${H.stats.correct}/${H.stats.questions}</small></span></div>
      <div class="stat"><span class="si" aria-hidden="true">📅</span><b>${H.stats.days}</b><span>${u('hDays')}</span></div>
    </div>
    <h2 class="strand">${u('hTopics')}</h2>
    <div class="hlist">${H.stats.topics.map(t=>`<div class="hrow topicrow"><span class="hn">${esc(t.topic_name||t.topic_id)}${dTag(t.difficulty)}</span>${starStr(starsFor(t.best_pct))}
      <span class="pbar" role="img" aria-label="${u('hBest')} ${t.best_pct}%"><i style="width:${t.best_pct}%"></i></span>
      <span class="hm">${t.topic_level?lvlChip(t.topic_level)+' ':''}${t.plays} ${u('hPlays')} · ${u('hBest')} ${t.best_pct}% · ${u('hAvg')} ${t.avg_pct}%</span></div>`).join('')}</div>
    <h2 class="strand">${u('hRecent')}</h2>
    <div class="hlist">${H.sessions.map(s=>`<div class="hrow"><span class="hn">${esc(s.topic_name||s.topic_id)}${dTag(s.difficulty)}</span>
      <b class="hs">${s.score}/${s.total}</b>
      <span class="hres">${s.results.map(x=>`<i class="${x?'ok':'no'}"></i>`).join('')}</span><span class="hm">${when(s.finished_at)}</span></div>`).join('')}</div>`;
}
async function openHistory(){
  S.screen='history'; S.hist=null; render();
  try{ const [stats,sessions]=await Promise.all([HB.api(`/players/${HB.player.id}/stats`), HB.api(`/players/${HB.player.id}/sessions?limit=30`)]);
    S.hist={stats,sessions}; if(S.screen==='history') render(); }
  catch(e){ HB.toast(e.message); }
}
